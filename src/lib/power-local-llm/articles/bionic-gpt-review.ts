// Bionic Review
// Slug: bionic-gpt-review
// Companion to: open-webui-review, anythingllm-review, onyx-review
// Sources read 2026-12-25 (no hands-on testing): repository, bionic-gpt.com, docs.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "originalSource": "https://bionic-gpt.com",
    "nugget": {
      "angle": "agents that work with your data and systems on infrastructure you control",
      "fact": "Bionic gives the model a run_bash tool and a virtual filesystem of memory, attachments, datasets and skills, and can be deployed on-premise, in private cloud or air-gapped, per the project README.",
      "sourceUrl": "https://github.com/bionic-gpt/bionic-gpt#readme",
      "readDate": "2027-01-01"
    },
    "title": "Bionic GPT Review: Self-Hosted AI Agents for Teams",
    "seoTitle": "Bionic GPT Review: Self-Hosted AI Agents for Teams",
    "intro": "[Bionic](https://bionic-gpt.com), also called Bionic GPT, is an open-source agent platform for internal teams that you host yourself. This review covers version 1.13.8 and is based on the repository and the documentation, read on 1 January 2027.",
    "metaDescription": "Bionic GPT is an open-source, self-hosted AI agent workspace for teams, with local or hosted models. Docker Compose setup, Ollama and alternatives.",
    "twitterDescription": "Bionic GPT is an open-source, self-hosted AI agent workspace for teams, with local or hosted models. Docker Compose setup, Ollama and alternatives.",
    "audience": "Internal platform and IT teams comparing self-hosted agent workspaces.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Bionic GPT review",
    "targetKeywords": [
      "Bionic GPT review",
      "bionic gpt",
      "bionic self hosted",
      "bionic gpt docker",
      "bionic agent platform",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPT is an open-source workspace where AI agents work with your team’s documents, tools and local or hosted models on infrastructure you control.** **It is Apache 2.0 licensed, and the project says it can run on-premise, in a private cloud or air-gapped.**",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Bionic GPT?",
        "answer": "Because it gives the agent your datasets, skills and business integrations through one virtual filesystem and runs code in a sandbox, on your own infrastructure, according to the project. It lists local, private and hosted models, and its documentation explains how to connect Ollama.",
        "bullets": [
          "Apache 2.0 licence.",
          "Trial via Docker Compose.",
          "Production installs use Kubernetes."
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
        "label": "Before You Install Bionic",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Bionic?",
        "anchor": "what-is-bionic"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up Bionic GPT",
        "anchor": "setup"
      },
      {
        "label": "Features in the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Who Should Use It",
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
            "text": "Bionic is server software that gives a team a web workspace for AI agents, document search and tool integrations."
          },
          {
            "type": "plain-terms",
            "text": "It is a self-hosted chat-and-task tool for companies: you add models and documents, and the agent can use them."
          }
        ],
        "items": [
          "Maintenance: version 1.13.8 was released on 17 November 2026 and the newest commit is dated 16 December 2026, so no stale-project warning applies.",
          "Scope: agent workspace, document search, integrations, teams and permissions.",
          "Licence: Apache 2.0; paid support and deployment help are offered.",
          "Operator: Bionic, with a London address in its privacy policy."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository and documentation; Bionic was not hands-on tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Bionic",
        "content": "**The easy install is a demo setup.**",
        "items": [
          "**Not for production.** The [documentation](https://bionic-gpt.com/docs/running-locally/docker-compose/) says to use Docker Compose only for proofs of concept.",
          "**Login.** The [compose file](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml) sets a fixed login token and says not to expose the setup to the internet.",
          "**Encryption at rest.** The [guide](https://bionic-gpt.com/docs/guides/encryption-at-rest/) calls it alpha, and says data cannot be recovered if the key is lost.",
          "**Agent powers.** The README says the model gets a command tool in a sandbox and access to connected systems. Grant integrations narrowly.",
          "**Alternatives.** For a single user or a simpler chat interface, see the table below."
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "What Is Bionic?",
        "content": [
          "**Bionic puts chat history, models, datasets, integrations, skills and permissions in one web application.** The project is written in Rust and describes itself as a harness for internal teams.",
          "The README presents a virtual filesystem through which the agent finds memory, attachments, datasets and skills."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Start a trial with one compose file; plan Kubernetes for real use.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Trial",
            "Details": "Download `docker-compose.yml` from the release and run `docker-compose up`"
          },
          {
            "Option": "Production",
            "Details": "Kubernetes, then the [Stack CLI install](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "Option": "Price",
            "Details": "Open source; [paid help](https://bionic-gpt.com/go-bionic/) has no public price"
          },
          {
            "Option": "Website",
            "Details": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "Option": "Documentation",
            "Details": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub repository](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "Check the current release page before copying a download command."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**You need Docker for a trial and a model to connect.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Trial",
            "What the sources say": "Docker; web interface at localhost:3000"
          },
          {
            "Item": "Images",
            "What the sources say": "The compose file pins linux/amd64 images"
          },
          {
            "Item": "Production",
            "What the sources say": "A Kubernetes cluster such as K3s, EKS or GKE"
          },
          {
            "Item": "Models",
            "What the sources say": "Local, private or hosted; [Ollama guide](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Bionic GPT",
        "numberedItems": [
          "**Install Docker** on the machine you will try it on.",
          "**Download the compose file** with `curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml` ([documentation](https://bionic-gpt.com/docs/running-locally/docker-compose/)).",
          "**Start it** with `docker-compose up` and open http://localhost:3000. Keep the machine closed to the internet.",
          "**Connect Ollama:** make Ollama listen on 0.0.0.0 on a trusted network, then change the model URL from `http://llm-api` to your host name on the models screen ([guide](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**For real use,** set up Kubernetes, then run `stack init` and `stack deploy` as described in the [installation guide](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Sources",
        "content": [
          "**Listed by the project.**"
        ],
        "items": [
          "**Document search** over your own datasets.",
          "**Integrations and skills** that connect business systems.",
          "**Sandboxed code and command execution.**",
          "**Teams, single sign-on, permissions, audit and usage controls.**",
          "**API** with keys for chat completions and models."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Morning briefing** from inbox, calendar and business systems, one of the examples on the [website](https://bionic-gpt.com).",
          "**Inbox triage:** sort routine messages, draft replies and record follow-ups in a connected system.",
          "**Research prospects** from a market or customer profile.",
          "**Recurring reports,** for example a weekly sales summary that runs without another chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Putting the trial on the internet.** The compose file says not to, and that it is not a production configuration.",
          "**Leaving the model URL unchanged.** Inside Docker or K3s, Bionic cannot reach an Ollama that listens only on localhost ([guide](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Losing the encryption key.** Encryption at rest is in alpha, and data cannot be recovered without the key ([guide](https://bionic-gpt.com/docs/guides/encryption-at-rest/)).",
          "**Expecting text from every connector file.** An open user report says PDFs downloaded through a connector reach the agent only as base64 ([#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Platform teams** building internal assistants on their own infrastructure.",
          "**Organisations** that want team permissions and audit trails.",
          "**Not for** someone who only wants a desktop chat app."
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
            "App": "[Open WebUI](/local-llms/open-webui-review)",
            "Platforms": "Mac, Windows, Linux, Web",
            "Price / license": "Free / source-available",
            "Key difference": "General chat interface, branding clause in its licence"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Platforms": "Mac, Windows, Linux, Web",
            "Price / license": "Free / MIT",
            "Key difference": "Document chat with a desktop app"
          },
          {
            "App": "[Onyx](/power-local-llm/onyx-review)",
            "Platforms": "Web, Linux",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Company search with connectors, enterprise edition"
          }
        ],
        "note": "Compare current licence terms on each project’s page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Bionic free?",
            "a": "The code is Apache 2.0. The project also offers paid support and deployment help, without a public price on the pages read."
          },
          {
            "q": "Can I put the Docker Compose trial on a public server?",
            "a": "The compose file says not to expose it to the internet and calls it a non-production example."
          },
          {
            "q": "Does it run air-gapped?",
            "a": "The project says deployment in air-gapped environments is possible."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Bionic suits platform teams that want an agent workspace they host under a permissive licence. Use the compose file to look around on a closed machine, then plan a proper Kubernetes install with real sign-in, narrow integration rights and your own checks of encryption. Single users will find a simpler chat app easier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Bionic repository](https://github.com/bionic-gpt/bionic-gpt): README, licence, compose file and releases, read 1 January 2027.",
          "[Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/), [encryption](https://bionic-gpt.com/docs/guides/encryption-at-rest/) and [installation](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/) documentation, read 1 January 2027.",
          "[Website](https://bionic-gpt.com) and [privacy policy](https://bionic-gpt.com/privacy/), read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Open WebUI Review](/local-llms/open-webui-review)",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review)",
          "[Onyx Review](/power-local-llm/onyx-review)",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Bionic GPT Review: Self-Hosted AI Agents for Teams",
      "description": "Bionic GPT is an open-source, self-hosted AI agent workspace for teams, with local or hosted models. Docker Compose setup, Ollama and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/bionic-gpt-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Platform teams evaluating a self-hosted agent workspace"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Bionic"
        },
        {
          "@type": "Thing",
          "name": "Bionic GPT"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/bionic-gpt-review"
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
          "name": "Bionic Review",
          "item": "https://www.promptquorum.com/power-local-llm/bionic-gpt-review"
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
    "theme": "RAG & Document Chat",
    "title": "Bionic GPT Review: KI-Agenten für Teams selbst hosten",
    "seoTitle": "Bionic GPT Review: KI-Agenten für Teams selbst hosten",
    "intro": "[Bionic](https://bionic-gpt.com), auch Bionic GPT genannt, ist eine quelloffene Agentenplattform für interne Teams, die Sie selbst hosten. Diese Übersicht behandelt Version 1.13.8 und stützt sich auf Repository und Dokumentation, gelesen am 1. Januar 2027.",
    "metaDescription": "Bionic GPT ist eine quelloffene Agentenplattform für Teams zum Selbsthosten, mit lokalen oder gehosteten Modellen. Docker Compose, Ollama und Alternativen.",
    "twitterDescription": "Bionic GPT ist eine quelloffene Agentenplattform für Teams zum Selbsthosten, mit lokalen oder gehosteten Modellen. Docker Compose, Ollama und Alternativen.",
    "audience": "Interne Plattform- und IT-Teams, die selbst gehostete Agenten-Arbeitsbereiche vergleichen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Bionic GPT Review",
    "targetKeywords": [
      "Bionic GPT Review",
      "bionic gpt",
      "bionic selbst hosten",
      "bionic gpt docker",
      "bionic agentenplattform",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPT ist ein quelloffener Arbeitsplatz, in dem KI-Agenten mit den Dokumenten, Werkzeugen und lokalen oder gehosteten Modellen Ihres Teams arbeiten, auf eigener Infrastruktur.** **Die Lizenz ist Apache 2.0, und laut Projekt läuft es on-premise, in der Private Cloud oder abgeschottet.**",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Bionic GPT ausprobieren?",
        "answer": "Weil der Agent laut Projekt Ihre Datensätze, Skills und Geschäftsanbindungen über ein virtuelles Dateisystem erreicht und Code in einer Sandbox ausführt, auf eigener Infrastruktur. Genannt werden lokale, private und gehostete Modelle; die Dokumentation erklärt die Anbindung von Ollama.",
        "bullets": [
          "Lizenz Apache 2.0.",
          "Test per Docker Compose.",
          "Produktivinstallationen laufen auf Kubernetes."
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
        "label": "Bevor Sie Bionic installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Bionic?",
        "anchor": "what-is-bionic"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Bionic GPT einrichten",
        "anchor": "setup"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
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
            "text": "Bionic ist Serversoftware, die einem Team einen Web-Arbeitsbereich für KI-Agenten, Dokumentensuche und Werkzeuganbindungen gibt."
          },
          {
            "type": "plain-terms",
            "text": "Ein selbst gehostetes Chat- und Aufgabenwerkzeug für Firmen: Sie fügen Modelle und Dokumente hinzu, der Agent nutzt sie."
          }
        ],
        "items": [
          "Pflege: Version 1.13.8 erschien am 17. November 2026, der neueste Commit ist vom 16. Dezember 2026; eine Veraltet-Warnung gilt nicht.",
          "Umfang: Agenten-Arbeitsbereich, Dokumentensuche, Integrationen, Teams und Rechte.",
          "Lizenz: Apache 2.0; bezahlter Support und Einrichtungshilfe werden angeboten.",
          "Betreiber: Bionic, laut Datenschutzerklärung mit Adresse in London."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository und Dokumentation; Bionic wurde nicht praktisch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Bionic installieren",
        "content": "**Die einfache Installation ist ein Demo-Setup.**",
        "items": [
          "**Nicht für den Betrieb.** Laut [Dokumentation](https://bionic-gpt.com/docs/running-locally/docker-compose/) ist Docker Compose nur für Machbarkeitstests.",
          "**Anmeldung.** Die [Compose-Datei](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml) setzt ein festes Login-Token und warnt davor, das Setup ins Internet zu stellen.",
          "**Verschlüsselung ruhender Daten.** Die [Anleitung](https://bionic-gpt.com/docs/guides/encryption-at-rest/) nennt sie Alpha; ohne Schlüssel sind die Daten nicht wiederherstellbar.",
          "**Rechte des Agenten.** Laut README erhält das Modell ein Befehlswerkzeug in einer Sandbox und Zugriff auf angebundene Systeme. Vergeben Sie Integrationen sparsam.",
          "**Alternativen.** Für Einzelnutzer oder eine schlichtere Chat-Oberfläche siehe die Tabelle unten."
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "Was ist Bionic?",
        "content": [
          "**Bionic vereint Chatverlauf, Modelle, Datensätze, Integrationen, Skills und Rechte in einer Webanwendung.** Das Projekt ist in Rust geschrieben und nennt sich Harness für interne Teams.",
          "Die README beschreibt ein virtuelles Dateisystem, über das der Agent Gedächtnis, Anhänge, Datensätze und Skills findet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Zum Test genügt eine Compose-Datei; für den Betrieb planen Sie Kubernetes ein.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Test",
            "Details": "`docker-compose.yml` aus dem Release laden und `docker-compose up` ausführen"
          },
          {
            "Option": "Betrieb",
            "Details": "Kubernetes, dann die [Installation mit Stack CLI](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "Option": "Preis",
            "Details": "Quelloffen; für [bezahlte Hilfe](https://bionic-gpt.com/go-bionic/) kein öffentlicher Preis"
          },
          {
            "Option": "Website",
            "Details": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "Option": "Dokumentation",
            "Details": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub-Repository](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "Prüfen Sie die aktuelle Release-Seite, bevor Sie einen Download-Befehl übernehmen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Sie brauchen Docker für den Test und ein anzubindendes Modell.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Test",
            "Laut Quellen": "Docker; Weboberfläche unter localhost:3000"
          },
          {
            "Punkt": "Images",
            "Laut Quellen": "Die Compose-Datei legt linux/amd64 fest"
          },
          {
            "Punkt": "Betrieb",
            "Laut Quellen": "Kubernetes-Cluster wie K3s, EKS oder GKE"
          },
          {
            "Punkt": "Modelle",
            "Laut Quellen": "Lokal, privat oder gehostet; [Ollama-Anleitung](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Bionic GPT einrichten",
        "numberedItems": [
          "**Docker installieren** auf dem Testrechner.",
          "**Compose-Datei laden** mit `curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml` ([Dokumentation](https://bionic-gpt.com/docs/running-locally/docker-compose/)).",
          "**Starten** mit `docker-compose up` und http://localhost:3000 öffnen. Den Rechner nicht ins Internet stellen.",
          "**Ollama anbinden:** Ollama in einem vertrauenswürdigen Netz auf 0.0.0.0 lauschen lassen und im Modellbildschirm die URL von `http://llm-api` auf den Hostnamen ändern ([Anleitung](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Für den echten Betrieb** Kubernetes einrichten und dann `stack init` und `stack deploy` wie in der [Installationsanleitung](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/) ausführen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Vom Projekt genannt.**"
        ],
        "items": [
          "**Dokumentensuche** über eigene Datensätze.",
          "**Integrationen und Skills** zur Anbindung von Firmensystemen.",
          "**Code- und Befehlsausführung in einer Sandbox.**",
          "**Teams, Single Sign-on, Rechte, Audit und Nutzungsgrenzen.**",
          "**API** mit Schlüsseln für Chat-Anfragen und Modelle."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Morgenbriefing** aus Postfach, Kalender und Geschäftssystemen, eines der Beispiele auf der [Website](https://bionic-gpt.com).",
          "**Postfach sichten:** Routine sortieren, Antworten entwerfen, Folgeschritte in einem angebundenen System festhalten.",
          "**Interessenten recherchieren** anhand eines Markt- oder Kundenprofils.",
          "**Wiederkehrende Berichte,** etwa eine wöchentliche Vertriebsübersicht ohne neuen Chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Den Testaufbau ins Internet stellen.** Die Compose-Datei rät ab und nennt sich keine Produktivkonfiguration.",
          "**Die Modell-URL nicht ändern.** Aus Docker oder K3s erreicht Bionic ein Ollama, das nur auf localhost lauscht, nicht ([Anleitung](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Den Schlüssel verlieren.** Die Verschlüsselung ruhender Daten ist Alpha; ohne Schlüssel sind die Daten nicht wiederherstellbar ([Anleitung](https://bionic-gpt.com/docs/guides/encryption-at-rest/)).",
          "**Aus jeder Connector-Datei Text erwarten.** Ein offener Nutzerbericht sagt, dass per Connector geladene PDFs den Agenten nur als Base64 erreichen ([#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Plattformteams**, die interne Assistenten auf eigener Infrastruktur bauen.",
          "**Organisationen**, die Teamrechte und Prüfprotokolle wollen.",
          "**Nicht geeignet** für alle, die nur eine Desktop-Chat-App suchen."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Open WebUI](/de/local-llms/open-webui-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Kostenlos / Quellcode einsehbar",
            "Hauptunterschied": "Allgemeine Chat-Oberfläche, Markenklausel in der Lizenz"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Dokumenten-Chat mit Desktop-App"
          },
          {
            "App": "[Onyx](/de/power-local-llm/onyx-review)",
            "Plattformen": "Web, Linux",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Hauptunterschied": "Firmensuche mit Konnektoren, Enterprise-Edition"
          }
        ],
        "note": "Vergleichen Sie die aktuellen Lizenzen auf den Projektseiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Bionic kostenlos?",
            "a": "Der Code steht unter Apache 2.0. Daneben gibt es bezahlten Support und Einrichtungshilfe, ohne öffentlichen Preis auf den gelesenen Seiten."
          },
          {
            "q": "Darf der Compose-Test auf einen öffentlichen Server?",
            "a": "Die Compose-Datei sagt, man solle ihn nicht ins Internet stellen, und nennt ihn ein Beispiel, das nicht für den Betrieb gedacht ist."
          },
          {
            "q": "Läuft es ohne Internetverbindung?",
            "a": "Laut Projekt ist ein abgeschotteter Betrieb möglich."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Bionic passt zu Plattformteams, die einen Agenten-Arbeitsbereich unter freizügiger Lizenz selbst hosten wollen. Schauen Sie sich die Compose-Variante auf einem abgeschotteten Rechner an und planen Sie dann eine richtige Kubernetes-Installation mit echter Anmeldung, engen Integrationsrechten und eigener Prüfung der Verschlüsselung. Einzelnutzer kommen mit einer schlichten Chat-App leichter zurecht."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Bionic-Repository](https://github.com/bionic-gpt/bionic-gpt): README, Lizenz, Compose-Datei und Releases, gelesen am 1. Januar 2027.",
          "Dokumentation zu [Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/), [Verschlüsselung](https://bionic-gpt.com/docs/guides/encryption-at-rest/) und [Installation](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/), gelesen am 1. Januar 2027.",
          "[Website](https://bionic-gpt.com) und [Datenschutzerklärung](https://bionic-gpt.com/privacy/), gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Open WebUI Review](/de/local-llms/open-webui-review)",
          "[AnythingLLM Review](/de/power-local-llm/anythingllm-review)",
          "[Onyx Review](/de/power-local-llm/onyx-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    "theme": "RAG & Document Chat",
    "title": "Bionic GPT Review : agents IA auto-hébergés en équipe",
    "seoTitle": "Bionic GPT Review : agents IA auto-hébergés en équipe",
    "intro": "[Bionic](https://bionic-gpt.com), aussi appelé Bionic GPT, est une plateforme d’agents open source pour équipes internes, à héberger soi-même. Cette présentation porte sur la version 1.13.8 et s’appuie sur le dépôt et la documentation, consultés le 1er janvier 2027.",
    "metaDescription": "Bionic GPT est un espace d’agents IA open source à héberger soi-même, avec modèles locaux ou distants. Docker Compose, Ollama, limites et alternatives.",
    "twitterDescription": "Bionic GPT est un espace d’agents IA open source à héberger soi-même, avec modèles locaux ou distants. Docker Compose, Ollama, limites et alternatives.",
    "audience": "Équipes plateforme et informatiques comparant des espaces d’agents auto-hébergés.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Bionic GPT",
    "targetKeywords": [
      "avis Bionic GPT",
      "bionic gpt",
      "bionic auto-hébergé",
      "bionic gpt docker",
      "plateforme d’agents bionic",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPT est un espace de travail open source où des agents IA exploitent les documents, les outils et les modèles locaux ou distants de votre équipe, sur votre infrastructure.** **La licence est Apache 2.0 et, selon le projet, il fonctionne sur site, en cloud privé ou en environnement isolé.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Bionic GPT ?",
        "answer": "Parce que, selon le projet, l’agent accède à vos jeux de données, skills et intégrations par un système de fichiers virtuel et exécute le code dans un bac à sable, sur votre infrastructure. Il cite des modèles locaux, privés et hébergés, et sa documentation explique comment brancher Ollama.",
        "bullets": [
          "Licence Apache 2.0.",
          "Essai avec Docker Compose.",
          "La production passe par Kubernetes."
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
        "label": "Avant d’installer Bionic",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Bionic ?",
        "anchor": "what-is-bionic"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Installer Bionic GPT",
        "anchor": "setup"
      },
      {
        "label": "Fonctions selon les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "À qui il convient",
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
            "text": "Bionic est un logiciel serveur offrant à une équipe un espace web pour agents d’IA, recherche documentaire et intégrations."
          },
          {
            "type": "plain-terms",
            "text": "Un outil de discussion et de tâches à héberger en entreprise : vous ajoutez modèles et documents, l’agent les utilise."
          }
        ],
        "items": [
          "Maintenance : la version 1.13.8 date du 17 novembre 2026 et le dernier commit du 16 décembre 2026 ; aucun avertissement d’inactivité.",
          "Périmètre : espace d’agents, recherche documentaire, intégrations, équipes et droits.",
          "Licence : Apache 2.0 ; support payant et aide au déploiement proposés.",
          "Exploitant : Bionic, avec une adresse à Londres dans sa politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt et la documentation ; Bionic n’a pas été essayé en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Bionic",
        "content": "**L’installation facile est un montage de démonstration.**",
        "items": [
          "**Pas pour la production.** La [documentation](https://bionic-gpt.com/docs/running-locally/docker-compose/) réserve Docker Compose aux preuves de concept.",
          "**Connexion.** Le [fichier compose](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml) fixe un jeton de connexion et demande de ne pas exposer l’ensemble sur internet.",
          "**Chiffrement au repos.** Le [guide](https://bionic-gpt.com/docs/guides/encryption-at-rest/) le dit en alpha ; sans la clé, les données sont irrécupérables.",
          "**Pouvoirs de l’agent.** Selon le README, le modèle dispose d’un outil de commandes en bac à sable et d’accès aux systèmes reliés. Accordez les intégrations avec parcimonie.",
          "**Alternatives.** Pour un seul utilisateur ou une interface plus simple, voir le tableau."
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "Qu’est-ce que Bionic ?",
        "content": [
          "**Bionic réunit historique, modèles, jeux de données, intégrations, compétences et droits dans une application web.** Le projet est écrit en Rust et se présente comme un harnais pour équipes internes.",
          "Le README décrit un système de fichiers virtuel par lequel l’agent trouve mémoire, pièces jointes, données et compétences."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Un fichier compose suffit pour essayer ; prévoyez Kubernetes pour l’usage réel.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Essai",
            "Détails": "Télécharger `docker-compose.yml` depuis la version et lancer `docker-compose up`"
          },
          {
            "Option": "Production",
            "Détails": "Kubernetes, puis [installation avec Stack CLI](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "Option": "Prix",
            "Détails": "Open source ; l’[aide payante](https://bionic-gpt.com/go-bionic/) sans prix public"
          },
          {
            "Option": "Site",
            "Détails": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "Option": "Documentation",
            "Détails": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "Option": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "Vérifiez la page de la version actuelle avant de copier une commande."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Il faut Docker pour l’essai et un modèle à connecter.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Essai",
            "Selon les sources": "Docker ; interface web sur localhost:3000"
          },
          {
            "Élément": "Images",
            "Selon les sources": "Le fichier compose impose linux/amd64"
          },
          {
            "Élément": "Production",
            "Selon les sources": "Cluster Kubernetes tel que K3s, EKS ou GKE"
          },
          {
            "Élément": "Modèles",
            "Selon les sources": "Locaux, privés ou hébergés ; [guide Ollama](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Bionic GPT",
        "numberedItems": [
          "**Installez Docker** sur la machine d’essai.",
          "**Téléchargez le fichier compose** avec `curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml` ([documentation](https://bionic-gpt.com/docs/running-locally/docker-compose/)).",
          "**Démarrez** avec `docker-compose up` et ouvrez http://localhost:3000. N’exposez pas la machine à Internet.",
          "**Branchez Ollama :** faites-le écouter sur 0.0.0.0 dans un réseau de confiance, puis remplacez l’URL `http://llm-api` par le nom de l’hôte dans l’écran des modèles ([guide](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Pour un usage réel,** installez Kubernetes, puis lancez `stack init` et `stack deploy` comme l’indique le [guide d’installation](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon les sources",
        "content": [
          "**Annoncé par le projet.**"
        ],
        "items": [
          "**Recherche documentaire** dans vos données.",
          "**Intégrations et compétences** reliant les systèmes métier.",
          "**Exécution de code et de commandes en bac à sable.**",
          "**Équipes, SSO, droits, audit et contrôle d’usage.**",
          "**API** à clés pour les modèles et les complétions."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Point du matin** à partir de la messagerie, de l’agenda et des outils métier, un des exemples du [site](https://bionic-gpt.com).",
          "**Tri de la boîte de réception :** classer le courant, préparer des réponses, consigner les suites dans un système connecté.",
          "**Recherche de prospects** à partir d’un profil de marché ou de client.",
          "**Rapports récurrents,** par exemple un point des ventes hebdomadaire sans nouvelle conversation."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Exposer l’essai à Internet.** Le fichier compose le déconseille et se dit non destiné à la production.",
          "**Laisser l’URL du modèle d’origine.** Depuis Docker ou K3s, Bionic n’atteint pas un Ollama qui n’écoute que sur localhost ([guide](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Perdre la clé de chiffrement.** Le chiffrement au repos est en alpha et les données sont irrécupérables sans la clé ([guide](https://bionic-gpt.com/docs/guides/encryption-at-rest/)).",
          "**Attendre du texte de chaque fichier de connecteur.** Un signalement ouvert indique que des PDF téléchargés via un connecteur n’arrivent à l’agent qu’en base64 ([#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Équipes plateforme** créant des assistants internes sur leur infrastructure.",
          "**Organisations** voulant droits d’équipe et journaux d’audit.",
          "**Pas adapté** à qui veut seulement une application de bureau."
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
            "Application": "[Open WebUI](/fr/local-llms/open-webui-review)",
            "Plateformes": "Mac, Windows, Linux, Web",
            "Prix / licence": "Gratuit / code consultable",
            "Différence clé": "Interface de chat générale, clause de marque dans la licence"
          },
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "Plateformes": "Mac, Windows, Linux, Web",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Chat documentaire avec application de bureau"
          },
          {
            "Application": "[Onyx](/fr/power-local-llm/onyx-review)",
            "Plateformes": "Web, Linux",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence clé": "Recherche d’entreprise avec connecteurs, édition entreprise"
          }
        ],
        "note": "Comparez les licences actuelles sur chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Bionic est-il gratuit ?",
            "a": "Le code est sous Apache 2.0. Un support payant et une aide au déploiement existent, sans prix public sur les pages consultées."
          },
          {
            "q": "Puis-je mettre l’essai compose sur un serveur public ?",
            "a": "Le fichier compose demande de ne pas l’exposer sur internet et le présente comme un exemple hors production."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Le projet dit qu’un déploiement isolé est possible."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Bionic convient aux équipes plateforme qui veulent héberger un espace d’agents sous licence permissive. Découvrez-le avec compose sur une machine fermée, puis préparez une vraie installation Kubernetes avec authentification réelle, droits d’intégration limités et vérification du chiffrement. Un utilisateur seul préférera une application de chat plus simple."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt Bionic](https://github.com/bionic-gpt/bionic-gpt) : README, licence, fichier compose et versions, consultés le 1er janvier 2027.",
          "Documentation [Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/), [chiffrement](https://bionic-gpt.com/docs/guides/encryption-at-rest/) et [installation](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/), consultée le 1er janvier 2027.",
          "[Site](https://bionic-gpt.com) et [politique de confidentialité](https://bionic-gpt.com/privacy/), consultés le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Open WebUI Review](/fr/local-llms/open-webui-review)",
          "[AnythingLLM Review](/fr/power-local-llm/anythingllm-review)",
          "[Onyx Review](/fr/power-local-llm/onyx-review)",
          "[Répertoire des logiciels LLM locaux](/fr/directory)"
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
    "theme": "RAG & Document Chat",
    "title": "Bionic GPT Review: agentes de IA autoalojados para equipos",
    "seoTitle": "Bionic GPT Review: agentes de IA autoalojados para equipos",
    "intro": "[Bionic](https://bionic-gpt.com), también llamado Bionic GPT, es una plataforma de agentes de código abierto para equipos internos que alojas tú. Este análisis cubre la versión 1.13.8 y se basa en el repositorio y la documentación, leídos el 1 de enero de 2027.",
    "metaDescription": "Bionic GPT es un espacio de agentes de IA de código abierto que alojas tú, con modelos locales o remotos. Docker Compose, Ollama, límites y alternativas.",
    "twitterDescription": "Bionic GPT es un espacio de agentes de IA de código abierto que alojas tú, con modelos locales o remotos. Docker Compose, Ollama, límites y alternativas.",
    "audience": "Equipos de plataforma y TI que comparan espacios de agentes autoalojados.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis Bionic GPT",
    "targetKeywords": [
      "análisis Bionic GPT",
      "bionic gpt",
      "bionic autoalojado",
      "bionic gpt docker",
      "plataforma de agentes bionic",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPT es un espacio de trabajo de código abierto donde agentes de IA usan los documentos, herramientas y modelos locales o remotos de tu equipo, en tu propia infraestructura.** **La licencia es Apache 2.0 y, según el proyecto, funciona en local, en nube privada o en entornos aislados.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Bionic GPT?",
        "answer": "Porque, según el proyecto, el agente accede a tus datos, skills e integraciones mediante un sistema de archivos virtual y ejecuta código en un sandbox, en tu infraestructura. Cita modelos locales, privados y alojados, y su documentación explica cómo conectar Ollama.",
        "bullets": [
          "Licencia Apache 2.0.",
          "Prueba con Docker Compose.",
          "En producción se usa Kubernetes."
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
        "label": "Antes de instalar Bionic",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Bionic?",
        "anchor": "what-is-bionic"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo instalar Bionic GPT",
        "anchor": "setup"
      },
      {
        "label": "Funciones según las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quién es",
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
            "text": "Bionic es un software de servidor que da a un equipo un espacio web para agentes de IA, búsqueda documental e integraciones."
          },
          {
            "type": "plain-terms",
            "text": "Una herramienta de chat y tareas para empresas que alojas tú: añades modelos y documentos y el agente los usa."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.13.8 salió el 17 de noviembre de 2026 y el commit más reciente es del 16 de diciembre de 2026; no hay aviso de inactividad.",
          "Alcance: espacio de agentes, búsqueda documental, integraciones, equipos y permisos.",
          "Licencia: Apache 2.0; se ofrece soporte de pago y ayuda para desplegar.",
          "Operador: Bionic, con dirección en Londres según su política de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio y la documentación; no se ha probado Bionic de forma práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Bionic",
        "content": "**La instalación fácil es un montaje de demostración.**",
        "items": [
          "**No es para producción.** La [documentación](https://bionic-gpt.com/docs/running-locally/docker-compose/) limita Docker Compose a pruebas de concepto.",
          "**Inicio de sesión.** El [archivo compose](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml) fija un token de acceso y pide no exponer el montaje a internet.",
          "**Cifrado en reposo.** La [guía](https://bionic-gpt.com/docs/guides/encryption-at-rest/) lo califica de alfa; sin la clave no se recuperan los datos.",
          "**Poderes del agente.** Según el README, el modelo tiene una herramienta de comandos en un entorno aislado y acceso a sistemas conectados. Concede integraciones con moderación.",
          "**Alternativas.** Para un solo usuario o una interfaz más sencilla, mira la tabla."
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "¿Qué es Bionic?",
        "content": [
          "**Bionic reúne historial, modelos, conjuntos de datos, integraciones, habilidades y permisos en una aplicación web.** El proyecto está escrito en Rust y se presenta como un arnés para equipos internos.",
          "El README describe un sistema de archivos virtual con el que el agente encuentra memoria, adjuntos, datos y habilidades."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Para probar basta un archivo compose; para uso real planifica Kubernetes.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Prueba",
            "Detalles": "Descarga `docker-compose.yml` de la versión y ejecuta `docker-compose up`"
          },
          {
            "Opción": "Producción",
            "Detalles": "Kubernetes y después la [instalación con Stack CLI](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "Opción": "Precio",
            "Detalles": "Código abierto; la [ayuda de pago](https://bionic-gpt.com/go-bionic/) sin precio público"
          },
          {
            "Opción": "Web",
            "Detalles": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "Opción": "Documentación",
            "Detalles": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[Repositorio en GitHub](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "Comprueba la página de la versión actual antes de copiar un comando."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Necesitas Docker para la prueba y un modelo que conectar.**"
        ],
        "columns": [
          "Elemento",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Prueba",
            "Según las fuentes": "Docker; interfaz web en localhost:3000"
          },
          {
            "Elemento": "Imágenes",
            "Según las fuentes": "El archivo compose fija linux/amd64"
          },
          {
            "Elemento": "Producción",
            "Según las fuentes": "Un clúster Kubernetes como K3s, EKS o GKE"
          },
          {
            "Elemento": "Modelos",
            "Según las fuentes": "Locales, privados o alojados; [guía de Ollama](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Bionic GPT",
        "numberedItems": [
          "**Instala Docker** en el equipo de prueba.",
          "**Descarga el archivo compose** con `curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml` ([documentación](https://bionic-gpt.com/docs/running-locally/docker-compose/)).",
          "**Arráncalo** con `docker-compose up` y abre http://localhost:3000. No expongas el equipo a internet.",
          "**Conecta Ollama:** haz que escuche en 0.0.0.0 en una red de confianza y cambia la URL `http://llm-api` por el nombre del host en la pantalla de modelos ([guía](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Para uso real,** prepara Kubernetes y ejecuta `stack init` y `stack deploy` según la [guía de instalación](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según las fuentes",
        "content": [
          "**Anunciado por el proyecto.**"
        ],
        "items": [
          "**Búsqueda documental** en tus propios datos.",
          "**Integraciones y habilidades** que conectan sistemas de la empresa.",
          "**Ejecución de código y comandos en un entorno aislado.**",
          "**Equipos, inicio de sesión único, permisos, auditoría y control de uso.**",
          "**API** con claves para modelos y respuestas de chat."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Resumen matinal** a partir del correo, el calendario y los sistemas de la empresa, uno de los ejemplos del [sitio](https://bionic-gpt.com).",
          "**Triaje del correo:** separar lo rutinario, redactar respuestas y anotar el seguimiento en un sistema conectado.",
          "**Buscar clientes potenciales** a partir de un perfil de mercado o de cliente.",
          "**Informes recurrentes,** por ejemplo un resumen semanal de ventas sin abrir otro chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Exponer la prueba a internet.** El archivo compose lo desaconseja y dice no ser una configuración de producción.",
          "**No cambiar la URL del modelo.** Desde Docker o K3s, Bionic no llega a un Ollama que solo escucha en localhost ([guía](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Perder la clave de cifrado.** El cifrado en reposo está en alfa y sin la clave los datos no se recuperan ([guía](https://bionic-gpt.com/docs/guides/encryption-at-rest/)).",
          "**Esperar texto de cualquier archivo de un conector.** Un informe de usuario abierto indica que los PDF descargados por un conector llegan al agente solo en base64 ([#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos de plataforma** que crean asistentes internos en su infraestructura.",
          "**Organizaciones** que quieren permisos por equipo y registros de auditoría.",
          "**No es para** quien solo quiere una app de chat de escritorio."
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
            "App": "[Open WebUI](/es/local-llms/open-webui-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Precio / licencia": "Gratis / código visible",
            "Diferencia clave": "Interfaz de chat general, cláusula de marca en la licencia"
          },
          {
            "App": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Chat con documentos y app de escritorio"
          },
          {
            "App": "[Onyx](/es/power-local-llm/onyx-review)",
            "Plataformas": "Web, Linux",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia clave": "Búsqueda empresarial con conectores, edición empresarial"
          }
        ],
        "note": "Compara las licencias actuales en cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Bionic es gratis?",
            "a": "El código es Apache 2.0. Hay soporte de pago y ayuda de despliegue, sin precio público en las páginas leídas."
          },
          {
            "q": "¿Puedo poner la prueba compose en un servidor público?",
            "a": "El archivo compose pide no exponerlo a internet y lo describe como un ejemplo que no es de producción."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "El proyecto dice que puede desplegarse en entornos aislados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Bionic encaja con equipos de plataforma que quieren alojar un espacio de agentes con licencia permisiva. Explóralo con compose en una máquina cerrada y después planifica una instalación de Kubernetes con autenticación real, permisos de integración limitados y tu propia revisión del cifrado. Un usuario solo irá mejor con una app de chat sencilla."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de Bionic](https://github.com/bionic-gpt/bionic-gpt): README, licencia, archivo compose y versiones, leídos el 1 de enero de 2027.",
          "Documentación de [Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/), [cifrado](https://bionic-gpt.com/docs/guides/encryption-at-rest/) e [instalación](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/), leída el 1 de enero de 2027.",
          "[Web](https://bionic-gpt.com) y [política de privacidad](https://bionic-gpt.com/privacy/), leídas el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Open WebUI Review](/es/local-llms/open-webui-review)",
          "[AnythingLLM Review](/es/power-local-llm/anythingllm-review)",
          "[Onyx Review](/es/power-local-llm/onyx-review)",
          "[Directorio de software LLM local](/es/directory)"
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
    "theme": "RAG & Document Chat",
    "title": "Bionic GPT Review: agentes de IA hospedados por sua equipe",
    "seoTitle": "Bionic GPT Review: agentes de IA hospedados por sua equipe",
    "intro": "[Bionic](https://bionic-gpt.com), também chamado Bionic GPT, é uma plataforma de agentes de código aberto para equipes internas, que você mesmo hospeda. Esta análise cobre a versão 1.13.8 e se baseia no repositório e na documentação, lidos em 1º de janeiro de 2027.",
    "metaDescription": "O Bionic GPT é um espaço de agentes de IA de código aberto que você hospeda, com modelos locais ou remotos. Docker Compose, Ollama, limites e alternativas.",
    "twitterDescription": "O Bionic GPT é um espaço de agentes de IA de código aberto que você hospeda, com modelos locais ou remotos. Docker Compose, Ollama, limites e alternativas.",
    "audience": "Equipes de plataforma e TI que comparam ambientes de agentes auto-hospedados.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Bionic GPT",
    "targetKeywords": [
      "análise Bionic GPT",
      "bionic gpt",
      "bionic auto-hospedado",
      "bionic gpt docker",
      "plataforma de agentes bionic",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Bionic GPT é um ambiente de código aberto em que agentes de IA usam os documentos, ferramentas e modelos locais ou remotos da sua equipe, na sua própria infraestrutura.** **A licença é Apache 2.0 e, segundo o projeto, ele roda on-premise, em nuvem privada ou isolado.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Bionic GPT?",
        "answer": "Porque, segundo o projeto, o agente acessa seus dados, skills e integrações por um sistema de arquivos virtual e executa código em sandbox, na sua infraestrutura. Cita modelos locais, privados e hospedados, e a documentação explica como conectar o Ollama.",
        "bullets": [
          "Licença Apache 2.0.",
          "Teste com Docker Compose.",
          "Em produção usa-se Kubernetes."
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
        "label": "Antes de instalar o Bionic",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Bionic?",
        "anchor": "what-is-bionic"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como instalar o Bionic GPT",
        "anchor": "setup"
      },
      {
        "label": "Recursos segundo as fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quem serve",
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
        "label": "Veredicto",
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
            "text": "O Bionic é um software de servidor que dá a uma equipe um espaço web para agentes de IA, busca em documentos e integrações."
          },
          {
            "type": "plain-terms",
            "text": "Uma ferramenta de chat e tarefas para empresas que você hospeda: você adiciona modelos e documentos e o agente os usa."
          }
        ],
        "items": [
          "Manutenção: a versão 1.13.8 saiu em 17 de novembro de 2026 e o commit mais recente é de 16 de dezembro de 2026; não há aviso de projeto parado.",
          "Escopo: espaço de agentes, busca em documentos, integrações, equipes e permissões.",
          "Licença: Apache 2.0; há suporte pago e ajuda na implantação.",
          "Operador: Bionic, com endereço em Londres na política de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório e na documentação; o Bionic não foi testado na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Bionic",
        "content": "**A instalação fácil é um ambiente de demonstração.**",
        "items": [
          "**Não é para produção.** A [documentação](https://bionic-gpt.com/docs/running-locally/docker-compose/) restringe o Docker Compose a provas de conceito.",
          "**Login.** O [arquivo compose](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml) define um token de acesso fixo e pede para não expor o ambiente à internet.",
          "**Criptografia em repouso.** O [guia](https://bionic-gpt.com/docs/guides/encryption-at-rest/) a classifica como alfa; sem a chave, os dados não se recuperam.",
          "**Poderes do agente.** Segundo o README, o modelo tem uma ferramenta de comandos em sandbox e acesso a sistemas conectados. Conceda integrações com parcimônia.",
          "**Alternativas.** Para um único usuário ou uma interface mais simples, veja a tabela."
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "O que é o Bionic?",
        "content": [
          "**O Bionic reúne histórico, modelos, bases de dados, integrações, habilidades e permissões em um aplicativo web.** O projeto é escrito em Rust e se apresenta como um arnês para equipes internas.",
          "O README descreve um sistema de arquivos virtual pelo qual o agente encontra memória, anexos, dados e habilidades."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Para testar basta um arquivo compose; para uso real, planeje Kubernetes.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Teste",
            "Detalhes": "Baixe o `docker-compose.yml` do release e rode `docker-compose up`"
          },
          {
            "Opção": "Produção",
            "Detalhes": "Kubernetes e depois a [instalação com Stack CLI](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Código aberto; a [ajuda paga](https://bionic-gpt.com/go-bionic/) não tem preço público"
          },
          {
            "Opção": "Site",
            "Detalhes": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "Opção": "Documentação",
            "Detalhes": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "Confira a página da versão atual antes de copiar um comando."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Você precisa de Docker para o teste e de um modelo para conectar.**"
        ],
        "columns": [
          "Item",
          "Segundo as fontes"
        ],
        "rows": [
          {
            "Item": "Teste",
            "Segundo as fontes": "Docker; interface web em localhost:3000"
          },
          {
            "Item": "Imagens",
            "Segundo as fontes": "O arquivo compose fixa linux/amd64"
          },
          {
            "Item": "Produção",
            "Segundo as fontes": "Um cluster Kubernetes como K3s, EKS ou GKE"
          },
          {
            "Item": "Modelos",
            "Segundo as fontes": "Locais, privados ou hospedados; [guia do Ollama](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Bionic GPT",
        "numberedItems": [
          "**Instale o Docker** na máquina de teste.",
          "**Baixe o arquivo compose** com `curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml` ([documentação](https://bionic-gpt.com/docs/running-locally/docker-compose/)).",
          "**Inicie** com `docker-compose up` e abra http://localhost:3000. Não exponha a máquina à internet.",
          "**Conecte o Ollama:** faça-o escutar em 0.0.0.0 numa rede confiável e troque a URL `http://llm-api` pelo nome do host na tela de modelos ([guia](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Para uso real,** prepare o Kubernetes e rode `stack init` e `stack deploy` conforme o [guia de instalação](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo as fontes",
        "content": [
          "**Anunciado pelo projeto.**"
        ],
        "items": [
          "**Busca em documentos** nas suas próprias bases.",
          "**Integrações e habilidades** que conectam sistemas da empresa.",
          "**Execução de código e comandos em sandbox.**",
          "**Equipes, login único, permissões, auditoria e controle de uso.**",
          "**API** com chaves para modelos e respostas de chat."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Resumo da manhã** a partir do e-mail, da agenda e dos sistemas da empresa, um dos exemplos do [site](https://bionic-gpt.com).",
          "**Triagem de e-mail:** separar a rotina, rascunhar respostas e registrar o acompanhamento num sistema conectado.",
          "**Pesquisar clientes em potencial** a partir de um perfil de mercado ou de cliente.",
          "**Relatórios recorrentes,** por exemplo um resumo semanal de vendas sem outro chat."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Expor o teste à internet.** O arquivo compose desaconselha e diz não ser configuração de produção.",
          "**Não trocar a URL do modelo.** De dentro do Docker ou K3s, o Bionic não alcança um Ollama que só escuta em localhost ([guia](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**Perder a chave de criptografia.** A criptografia em repouso está em alfa e sem a chave os dados não são recuperados ([guia](https://bionic-gpt.com/docs/guides/encryption-at-rest/)).",
          "**Esperar texto de todo arquivo de conector.** Um relato de usuário em aberto diz que PDFs baixados por um conector chegam ao agente só em base64 ([#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Equipes de plataforma** que criam assistentes internos na própria infraestrutura.",
          "**Organizações** que querem permissões por equipe e trilhas de auditoria.",
          "**Não serve** para quem só quer um app de chat no desktop."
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
            "App": "[Open WebUI](/pt/local-llms/open-webui-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Preço / licença": "Grátis / código visível",
            "Diferença principal": "Interface de chat geral, cláusula de marca na licença"
          },
          {
            "App": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Chat com documentos e app de desktop"
          },
          {
            "App": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Plataformas": "Web, Linux",
            "Preço / licença": "Freemium / núcleo MIT",
            "Diferença principal": "Busca corporativa com conectores, edição empresarial"
          }
        ],
        "note": "Compare as licenças atuais em cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Bionic é gratuito?",
            "a": "O código é Apache 2.0. Há suporte pago e ajuda na implantação, sem preço público nas páginas lidas."
          },
          {
            "q": "Posso colocar o teste compose em um servidor público?",
            "a": "O arquivo compose pede para não expô-lo à internet e o descreve como exemplo que não é de produção."
          },
          {
            "q": "Funciona sem internet?",
            "a": "O projeto diz que é possível implantar em ambientes isolados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Bionic serve a equipes de plataforma que querem hospedar um ambiente de agentes com licença permissiva. Explore com compose em uma máquina fechada e depois planeje uma instalação em Kubernetes com autenticação real, permissões de integração restritas e sua própria verificação da criptografia. Um usuário sozinho se dará melhor com um app de chat simples."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do Bionic](https://github.com/bionic-gpt/bionic-gpt): README, licença, arquivo compose e releases, lidos em 1º de janeiro de 2027.",
          "Documentação de [Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/), [criptografia](https://bionic-gpt.com/docs/guides/encryption-at-rest/) e [instalação](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/), lida em 1º de janeiro de 2027.",
          "[Site](https://bionic-gpt.com) e [política de privacidade](https://bionic-gpt.com/privacy/), lidos em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Open WebUI Review](/pt/local-llms/open-webui-review)",
          "[AnythingLLM Review](/pt/power-local-llm/anythingllm-review)",
          "[Onyx Review](/pt/power-local-llm/onyx-review)",
          "[Diretório de software de LLM local](/pt/directory)"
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
    "theme": "RAG & Document Chat",
    "title": "Bionic GPTレビュー：自前で動かすAIエージェント",
    "seoTitle": "Bionic GPTレビュー：自前で動かすAIエージェント",
    "intro": "[Bionic](https://bionic-gpt.com)（Bionic GPT）は、社内チーム向けに自前でホストするオープンソースのエージェント基盤です。本記事はバージョン1.13.8を対象に、2027年1月1日に確認したリポジトリとドキュメントに基づきます。",
    "metaDescription": "Bionic GPTはチーム向けの自前ホスト型AIエージェント基盤。Docker Composeでの試用、Ollama接続、注意点と代替を解説。",
    "twitterDescription": "Bionic GPTはチーム向けの自前ホスト型AIエージェント基盤。Docker Composeでの試用、Ollama接続、注意点と代替を解説。",
    "audience": "自前運用のエージェント環境を比較している社内の基盤担当やIT部門。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Bionic GPT レビュー",
    "targetKeywords": [
      "Bionic GPT レビュー",
      "bionic gpt",
      "bionic セルフホスト",
      "bionic gpt docker",
      "bionic エージェント基盤",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPTは、AIエージェントがチームの文書やツール、ローカルまたはホスト型のモデルを使って作業する、自前ホストのオープンソース基盤です。** **ライセンスはApache 2.0で、開発側はオンプレミス、プライベートクラウド、閉域環境で動かせるとしています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Bionic GPTを試す理由は？",
        "answer": "開発側によると、エージェントは仮想ファイルシステム経由でデータセット、スキル、業務システム連携にアクセスし、コードをサンドボックスで実行します。すべて自前の基盤上です。ローカル、プライベート、ホスト型のモデルを挙げ、Ollamaの接続手順もあります。",
        "bullets": [
          "ライセンスはApache 2.0。",
          "試用はDocker Compose。",
          "本番はKubernetesで構築します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Bionicをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Bionicとは",
        "anchor": "what-is-bionic"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "Bionic GPTの導入手順",
        "anchor": "setup"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "よくあるミス",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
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
        "label": "情報源",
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
            "text": "Bionicは、チームにAIエージェント、文書検索、外部連携のWeb画面を提供するサーバーソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "会社で自前運用するチャット兼作業ツールで、モデルと文書を追加するとエージェントがそれを使います。"
          }
        ],
        "items": [
          "保守状況：1.13.8は2026年11月17日公開、最新コミットは2026年12月16日で、停滞警告は該当しません。",
          "範囲：エージェント画面、文書検索、連携、チームと権限。",
          "ライセンス：Apache 2.0。有料サポートと導入支援もあります。",
          "運営：Bionic。プライバシーポリシーにロンドンの住所が記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリとドキュメントに基づきます。Bionicは実機で検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bionicをインストールする前に",
        "content": "**手軽な導入方法はデモ用の構成です。**",
        "items": [
          "**本番向けではありません。** [ドキュメント](https://bionic-gpt.com/docs/running-locally/docker-compose/)はDocker Composeを概念実証専用としています。",
          "**ログイン。** [composeファイル](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml)は固定のログイントークンを設定し、インターネットに公開しないよう注意しています。",
          "**保存データの暗号化。** [ガイド](https://bionic-gpt.com/docs/guides/encryption-at-rest/)はアルファ版とし、鍵を失うと復元できないとしています。",
          "**エージェントの権限。** READMEによると、モデルはサンドボックス内のコマンドツールと連携先へのアクセスを持ちます。連携は最小限にしてください。",
          "**代替案。** 個人利用や簡単な画面が欲しい場合は下の表を参照。"
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "Bionicとは",
        "content": [
          "**Bionicは会話履歴、モデル、データセット、連携、スキル、権限を一つのWebアプリにまとめます。** Rust製で、社内チーム向けのハーネスと説明されています。",
          "READMEには、エージェントがメモリー、添付、データ、スキルを見つける仮想ファイルシステムが紹介されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**試用はcomposeファイル一つ、実運用はKubernetesを計画してください。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "試用",
            "内容": "リリースの`docker-compose.yml`を取得し`docker-compose up`"
          },
          {
            "項目": "本番",
            "内容": "Kubernetesと[Stack CLIでの導入](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "項目": "料金",
            "内容": "オープンソース。[有料支援](https://bionic-gpt.com/go-bionic/)の価格は非公開"
          },
          {
            "項目": "公式サイト",
            "内容": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "項目": "ドキュメント",
            "内容": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "コマンドを使う前に最新のリリースページを確認してください。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**試用にはDockerと、接続するモデルが必要です。**"
        ],
        "columns": [
          "要件",
          "情報源の記載"
        ],
        "rows": [
          {
            "要件": "試用",
            "情報源の記載": "Docker。画面はlocalhost:3000"
          },
          {
            "要件": "イメージ",
            "情報源の記載": "composeファイルはlinux/amd64を指定"
          },
          {
            "要件": "本番",
            "情報源の記載": "K3s、EKS、GKEなどのKubernetes"
          },
          {
            "要件": "モデル",
            "情報源の記載": "ローカル、プライベート、ホスト型。[Ollama手順](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Bionic GPTの導入手順",
        "numberedItems": [
          "**試用するマシンに**Dockerをインストールします。",
          "**compose ファイルを取得します：**`curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml`（[ドキュメント](https://bionic-gpt.com/docs/running-locally/docker-compose/)）。",
          "**`docker-compose up`で起動し、**http://localhost:3000を開きます。インターネットには公開しないでください。",
          "**Ollamaを接続：**信頼できるネットワークで0.0.0.0で待ち受けるようにし、モデル画面のURLを`http://llm-api`からホスト名に変更します（[手順](https://bionic-gpt.com/docs/running-locally/ollama/)）。",
          "**本番利用は**Kubernetesを用意し、[インストールガイド](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)どおり`stack init`と`stack deploy`を実行します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**開発側の記載です。**"
        ],
        "items": [
          "**文書検索**：自分のデータセットを対象にできます。",
          "**連携とスキル**：業務システムと接続。",
          "**サンドボックス内のコードとコマンド実行。**",
          "**チーム、SSO、権限、監査、利用制限。**",
          "**APIキー**でモデル一覧やチャット応答を利用。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**朝のブリーフィング：**メール、予定、業務システムからまとめます（[公式サイト](https://bionic-gpt.com)の例）。",
          "**メールの仕分け：**定型を整理し、返信案を作り、連携先に記録します。",
          "**見込み客の調査：**市場や顧客像を指定して調べます。",
          "**定期レポート：**週次の営業まとめなどを自動で作ります。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるミス",
        "items": [
          "**試用環境をインターネットに公開する。**composeファイルは公開しないよう求め、本番向けではないとしています。",
          "**モデルのURLを変えない。**DockerやK3s内からは、localhostだけで待ち受けるOllamaに届きません（[手順](https://bionic-gpt.com/docs/running-locally/ollama/)）。",
          "**暗号鍵を失う。**保存時暗号化はアルファ版で、鍵がないとデータは復元できません（[ガイド](https://bionic-gpt.com/docs/guides/encryption-at-rest/)）。",
          "**コネクタの全ファイルがテキスト化されると思う。**未解決の利用者報告では、コネクタ経由のPDFはbase64のままエージェントに渡ります（[#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082)）。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**基盤チーム**：自社環境で社内アシスタントを作る場合。",
          "**組織**：チーム権限と監査記録が必要な場合。",
          "**不向き**：デスクトップのチャットアプリだけ欲しい方。"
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
            "アプリ": "[Open WebUI](/ja/local-llms/open-webui-review)",
            "対応環境": "Mac, Windows, Linux, Web",
            "価格 / ライセンス": "無料 / ソース公開",
            "主な違い": "汎用チャット画面。ライセンスにブランド条項"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応環境": "Mac, Windows, Linux, Web",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "文書チャットとデスクトップアプリ"
          },
          {
            "アプリ": "[Onyx](/ja/power-local-llm/onyx-review)",
            "対応環境": "Web, Linux",
            "価格 / ライセンス": "フリーミアム / 本体MIT",
            "主な違い": "コネクター付き社内検索。企業版あり"
          }
        ],
        "note": "最新のライセンスは各プロジェクトで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Bionicは無料ですか？",
            "a": "コードはApache 2.0です。有料のサポートと導入支援もありますが、確認したページに公開価格はありません。"
          },
          {
            "q": "compose試用版を公開サーバーに置けますか？",
            "a": "composeファイルは公開しないよう指示し、本番用ではない例だと明記しています。"
          },
          {
            "q": "オフラインで動きますか？",
            "a": "開発側は閉域環境への配置が可能としています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "緩いライセンスのエージェント環境を自社で運用したい基盤チームに向きます。まず閉じた端末でcompose版を確認し、実運用は正式な認証、限定した連携権限、暗号化の自社確認を備えたKubernetes構成にしてください。個人利用なら簡単なチャットアプリが扱いやすいでしょう。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Bionicリポジトリ](https://github.com/bionic-gpt/bionic-gpt)：README、ライセンス、composeファイル、リリース（2027年1月1日確認）。",
          "[Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/)、[暗号化](https://bionic-gpt.com/docs/guides/encryption-at-rest/)、[導入](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)の各ドキュメント（2027年1月1日確認）。",
          "[公式サイト](https://bionic-gpt.com)と[プライバシーポリシー](https://bionic-gpt.com/privacy/)（2027年1月1日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Open WebUI Review](/ja/local-llms/open-webui-review)",
          "[AnythingLLM Review](/ja/power-local-llm/anythingllm-review)",
          "[Onyx Review](/ja/power-local-llm/onyx-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    "theme": "RAG & Document Chat",
    "title": "Bionic GPT 评测：团队可自行托管的 AI 智能体",
    "seoTitle": "Bionic GPT 评测：团队可自行托管的 AI 智能体",
    "intro": "[Bionic](https://bionic-gpt.com)（又称 Bionic GPT）是面向内部团队、需自行托管的开源智能体平台。本文针对 1.13.8 版本，依据 2027年1月1日 查阅的代码仓库与文档撰写。",
    "metaDescription": "Bionic GPT 是团队自行托管的开源 AI 智能体平台。本文介绍 Docker Compose 试用、连接 Ollama、限制与替代品。",
    "twitterDescription": "Bionic GPT 是团队自行托管的开源 AI 智能体平台。本文介绍 Docker Compose 试用、连接 Ollama、限制与替代品。",
    "audience": "正在比较自托管智能体工作台的内部平台与 IT 团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Bionic GPT 评测",
    "targetKeywords": [
      "Bionic GPT 评测",
      "bionic gpt",
      "bionic 自托管",
      "bionic gpt docker",
      "bionic 智能体平台",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPT 是一个开源工作区，AI 智能体可在你自己的基础设施上使用团队的文档、工具以及本地或托管模型。** **采用 Apache 2.0 许可证；项目称可部署在本地机房、私有云或隔离网络中。**",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 Bionic GPT？",
        "answer": "项目称，智能体通过一个虚拟文件系统访问你的数据集、技能和业务系统集成，并在沙箱中运行代码，全部位于你自己的基础设施上。支持本地、私有和托管模型，文档说明了如何连接 Ollama。",
        "bullets": [
          "Apache 2.0 许可证。",
          "用 Docker Compose 试用。",
          "生产环境部署在 Kubernetes 上。"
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
        "label": "安装 Bionic 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Bionic 是什么？",
        "anchor": "what-is-bionic"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "Bionic GPT 上手步骤",
        "anchor": "setup"
      },
      {
        "label": "来源中列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类与替代工具",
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
            "text": "Bionic 是一种服务器软件，为团队提供用于 AI 智能体、文档检索和工具集成的网页工作台。"
          },
          {
            "type": "plain-terms",
            "text": "公司自行托管的聊天与任务工具：添加模型和文档后，智能体即可使用。"
          }
        ],
        "items": [
          "维护情况：1.13.8 版发布于 2026年11月17日，最新提交为 2026年12月16日，不适用停滞警告。",
          "范围：智能体工作台、文档检索、集成、团队与权限。",
          "许可证：Apache 2.0；另提供付费支持和部署协助。",
          "运营方：Bionic，隐私政策中列有伦敦地址。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库与文档撰写；未对 Bionic 进行实际测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Bionic 之前",
        "content": "**简易安装方式只是演示配置。**",
        "items": [
          "**不适合生产。** [文档](https://bionic-gpt.com/docs/running-locally/docker-compose/)说明 Docker Compose 仅用于概念验证。",
          "**登录。** [compose 文件](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml)设置了固定登录令牌，并要求不要将其暴露到互联网。",
          "**静态加密。** [指南](https://bionic-gpt.com/docs/guides/encryption-at-rest/)称该功能处于 alpha 阶段，密钥丢失后数据无法恢复。",
          "**智能体权限。** README 称模型可在沙箱中使用命令工具并访问已连接的系统。请谨慎授予集成权限。",
          "**替代方案。** 单人使用或想要更简单的界面，见下表。"
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "Bionic 是什么？",
        "content": [
          "**Bionic 把对话历史、模型、数据集、集成、技能和权限放在一个网页应用中。** 项目用 Rust 编写，自称是面向内部团队的运行框架。",
          "README 介绍了一个虚拟文件系统，智能体借此查找记忆、附件、数据集和技能。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**试用只需一个 compose 文件；正式使用请规划 Kubernetes。**"
        ],
        "columns": [
          "选项",
          "说明"
        ],
        "rows": [
          {
            "选项": "试用",
            "说明": "从发布页下载 `docker-compose.yml` 并运行 `docker-compose up`"
          },
          {
            "选项": "生产",
            "说明": "先建 Kubernetes，再用 [Stack CLI 安装](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "选项": "价格",
            "说明": "开源；[付费协助](https://bionic-gpt.com/go-bionic/)未公开价格"
          },
          {
            "选项": "官网",
            "说明": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "选项": "文档",
            "说明": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "选项": "源代码",
            "说明": "[GitHub 仓库](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "复制下载命令前请查看最新发布页。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**试用需要 Docker，并需接入一个模型。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "试用",
            "来源说明": "Docker；网页界面在 localhost:3000"
          },
          {
            "项目": "镜像",
            "来源说明": "compose 文件固定使用 linux/amd64"
          },
          {
            "项目": "生产",
            "来源说明": "K3s、EKS 或 GKE 等 Kubernetes 集群"
          },
          {
            "项目": "模型",
            "来源说明": "本地、私有或托管；见 [Ollama 指南](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Bionic GPT 上手步骤",
        "numberedItems": [
          "**在试用机器上安装 Docker。**",
          "**下载 compose 文件：**`curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml`（[文档](https://bionic-gpt.com/docs/running-locally/docker-compose/)）。",
          "**运行 `docker-compose up`** 并打开 http://localhost:3000，不要把该机器暴露到互联网。",
          "**连接 Ollama：**在可信网络内让其监听 0.0.0.0，然后在模型界面把 `http://llm-api` 改成主机名（[指南](https://bionic-gpt.com/docs/running-locally/ollama/)）。",
          "**正式使用**需先准备 Kubernetes，再按[安装指南](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)运行 `stack init` 和 `stack deploy`。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源中列出的功能",
        "content": [
          "**项目列出的功能。**"
        ],
        "items": [
          "**文档检索**：面向自有数据集。",
          "**集成与技能**：连接业务系统。",
          "**沙箱内执行代码和命令。**",
          "**团队、单点登录、权限、审计与用量控制。**",
          "**API**：使用密钥访问模型和对话补全。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**晨间简报：**汇总邮件、日历和业务系统，这是[官网](https://bionic-gpt.com)给出的示例之一。",
          "**邮件分拣：**整理常规邮件、起草回复，并在已连接系统中记录后续事项。",
          "**潜在客户调研：**按市场或客户画像进行研究。",
          "**周期性报告：**例如每周销售汇总，无需另开对话。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**把试用环境暴露到互联网。**compose 文件明确要求不要这样做，并说明它不是生产配置。",
          "**不修改模型地址。**在 Docker 或 K3s 内部，Bionic 访问不到只监听 localhost 的 Ollama（[指南](https://bionic-gpt.com/docs/running-locally/ollama/)）。",
          "**丢失加密密钥。**静态加密仍是 alpha 版，没有密钥数据无法恢复（[指南](https://bionic-gpt.com/docs/guides/encryption-at-rest/)）。",
          "**以为连接器文件都能提取文字。**一条未关闭的用户报告称，经连接器下载的 PDF 只以 base64 交给智能体（[#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082)）。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**平台团队**：在自有基础设施上搭建内部助手。",
          "**组织机构**：需要团队权限和审计记录。",
          "**不适合**：只想要桌面聊天应用的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Open WebUI](/zh/local-llms/open-webui-review)",
            "平台": "Mac, Windows, Linux, Web",
            "价格 / 许可": "免费 / 源码可见",
            "主要区别": "通用聊天界面，许可证含品牌条款"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "Mac, Windows, Linux, Web",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "文档对话，附桌面应用"
          },
          {
            "应用": "[Onyx](/zh/power-local-llm/onyx-review)",
            "平台": "Web, Linux",
            "价格 / 许可": "免费增值 / 核心 MIT",
            "主要区别": "带连接器的企业搜索，另有企业版"
          }
        ],
        "note": "请在各项目页面核对当前许可证。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Bionic 免费吗？",
            "a": "代码采用 Apache 2.0。另有付费支持和部署协助，所查页面未公开价格。"
          },
          {
            "q": "compose 试用版能放在公网服务器上吗？",
            "a": "compose 文件要求不要暴露到互联网，并注明它不是生产配置。"
          },
          {
            "q": "能离线运行吗？",
            "a": "项目称可部署在隔离网络中。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "想在宽松许可下自行运行智能体工作台的平台团队适合考虑 Bionic。先在封闭机器上用 compose 体验，再规划带真实登录、最小集成权限并自行核查加密的 Kubernetes 正式部署。单人使用时，简单的聊天应用更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Bionic 仓库](https://github.com/bionic-gpt/bionic-gpt)：README、许可证、compose 文件和发布记录，查阅于 2027年1月1日。",
          "[Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/)、[加密](https://bionic-gpt.com/docs/guides/encryption-at-rest/)和[安装](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)文档，查阅于 2027年1月1日。",
          "[官网](https://bionic-gpt.com)和[隐私政策](https://bionic-gpt.com/privacy/)，查阅于 2027年1月1日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Open WebUI Review](/zh/local-llms/open-webui-review)",
          "[AnythingLLM Review](/zh/power-local-llm/anythingllm-review)",
          "[Onyx Review](/zh/power-local-llm/onyx-review)",
          "[本地 LLM 软件目录](/zh/directory)"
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
    "theme": "RAG & Document Chat",
    "title": "مراجعة Bionic GPT: وكلاء ذكاء اصطناعي تستضيفهم بنفسك",
    "seoTitle": "مراجعة Bionic GPT: وكلاء ذكاء اصطناعي تستضيفهم بنفسك",
    "intro": "[Bionic](https://bionic-gpt.com)، المعروف أيضاً باسم Bionic GPT، منصة وكلاء مفتوحة المصدر للفرق الداخلية تستضيفها بنفسك. تتناول هذه المراجعة الإصدار 1.13.8 وتستند إلى المستودع والوثائق كما قُرئت في 1 يناير 2027.",
    "metaDescription": "Bionic GPT منصة مفتوحة المصدر لوكلاء الذكاء الاصطناعي تستضيفها فرق العمل بنماذج محلية أو مستضافة. Docker Compose وOllama والقيود والبدائل.",
    "twitterDescription": "Bionic GPT منصة مفتوحة المصدر لوكلاء الذكاء الاصطناعي تستضيفها فرق العمل بنماذج محلية أو مستضافة. Docker Compose وOllama والقيود والبدائل.",
    "audience": "فرق المنصات وتقنية المعلومات التي تقارن بيئات الوكلاء المستضافة ذاتياً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Bionic GPT",
    "targetKeywords": [
      "مراجعة Bionic GPT",
      "bionic gpt",
      "bionic استضافة ذاتية",
      "bionic gpt docker",
      "منصة وكلاء bionic",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPT مساحة عمل مفتوحة المصدر يعمل فيها وكلاء الذكاء الاصطناعي على مستندات فريقك وأدواته ونماذج محلية أو مستضافة على بنية تحتية تتحكم فيها.** **ترخيصه Apache 2.0، ويقول المشروع إنه يعمل داخل المؤسسة أو في سحابة خاصة أو في بيئة معزولة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Bionic GPT؟",
        "answer": "لأن الوكيل، بحسب المشروع، يصل إلى مجموعات بياناتك ومهاراتك وتكاملات أنظمة العمل عبر نظام ملفات افتراضي ويشغّل الشيفرة في بيئة معزولة على بنيتك التحتية. ويذكر نماذج محلية وخاصة ومستضافة، وتشرح وثائقه ربط Ollama.",
        "bullets": [
          "ترخيص Apache 2.0.",
          "التجربة عبر Docker Compose.",
          "الإنتاج على Kubernetes."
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
        "label": "قبل تثبيت Bionic",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Bionic؟",
        "anchor": "what-is-bionic"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "طريقة إعداد Bionic GPT",
        "anchor": "setup"
      },
      {
        "label": "المزايا الواردة في المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "لمن يناسب",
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
            "text": "Bionic برنامج خادم يمنح الفريق واجهة ويب لوكلاء الذكاء الاصطناعي والبحث في المستندات وربط الأدوات."
          },
          {
            "type": "plain-terms",
            "text": "أداة محادثة ومهام تستضيفها الشركة: تضيف النماذج والمستندات فيستخدمها الوكيل."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.13.8 في 17 نوفمبر 2026 وأحدث التزام بتاريخ 16 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "النطاق: مساحة وكلاء وبحث في المستندات وتكاملات وفرق وصلاحيات.",
          "الترخيص: Apache 2.0، مع دعم مدفوع ومساعدة في النشر.",
          "المشغّل: Bionic، وتذكر سياسة الخصوصية عنواناً في لندن."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى المستودع والوثائق؛ ولم يُختبر Bionic عملياً."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Bionic",
        "content": "**التثبيت السهل إعداد تجريبي.**",
        "items": [
          "**ليس للإنتاج.** تقصر [الوثائق](https://bionic-gpt.com/docs/running-locally/docker-compose/) استخدام Docker Compose على إثبات المفهوم.",
          "**تسجيل الدخول.** يضبط [ملف compose](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml) رمز دخول ثابتاً ويطلب عدم كشف الإعداد على الإنترنت.",
          "**تشفير البيانات المخزنة.** يصفه [الدليل](https://bionic-gpt.com/docs/guides/encryption-at-rest/) بأنه تجريبي، ولا يمكن استرجاع البيانات إذا ضاع المفتاح.",
          "**صلاحيات الوكيل.** بحسب README يحصل النموذج على أداة أوامر داخل بيئة معزولة ووصول إلى الأنظمة المربوطة. امنح التكاملات باعتدال.",
          "**البدائل.** للمستخدم الواحد أو الواجهة الأبسط انظر الجدول."
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "ما هو Bionic؟",
        "content": [
          "**يجمع Bionic سجل المحادثات والنماذج ومجموعات البيانات والتكاملات والمهارات والصلاحيات في تطبيق ويب واحد.** المشروع مكتوب بلغة Rust ويصف نفسه بأنه إطار للفرق الداخلية.",
          "يعرض README نظام ملفات افتراضياً يجد الوكيل عبره الذاكرة والمرفقات والبيانات والمهارات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يكفي ملف compose للتجربة، أما الاستخدام الفعلي فخطط له على Kubernetes.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "تجربة",
            "التفاصيل": "نزّل `docker-compose.yml` من الإصدار وشغّل `docker-compose up`"
          },
          {
            "الخيار": "إنتاج",
            "التفاصيل": "Kubernetes ثم [التثبيت عبر Stack CLI](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "مفتوح المصدر؛ ولا سعر معلن [للمساعدة المدفوعة](https://bionic-gpt.com/go-bionic/)"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "الخيار": "الوثائق",
            "التفاصيل": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "الخيار": "الشيفرة",
            "التفاصيل": "[مستودع GitHub](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "راجع صفحة الإصدار الحالي قبل نسخ أي أمر تنزيل."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تحتاج إلى Docker للتجربة وإلى نموذج لربطه.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "تجربة",
            "ما تقوله المصادر": "Docker؛ الواجهة على localhost:3000"
          },
          {
            "البند": "الصور",
            "ما تقوله المصادر": "يحدد ملف compose معمارية linux/amd64"
          },
          {
            "البند": "إنتاج",
            "ما تقوله المصادر": "عنقود Kubernetes مثل K3s أو EKS أو GKE"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "محلية أو خاصة أو مستضافة؛ [دليل Ollama](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Bionic GPT",
        "numberedItems": [
          "**ثبّت Docker** على جهاز التجربة.",
          "**نزّل ملف compose** بالأمر `curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml` ([الوثائق](https://bionic-gpt.com/docs/running-locally/docker-compose/)).",
          "**شغّله** بالأمر `docker-compose up` ثم افتح http://localhost:3000، ولا تعرّض الجهاز للإنترنت.",
          "**اربط Ollama:** اجعله يستمع على 0.0.0.0 في شبكة موثوقة، ثم غيّر العنوان `http://llm-api` في شاشة النماذج إلى اسم المضيف ([الدليل](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**للاستخدام الفعلي** جهّز Kubernetes ثم شغّل `stack init` و`stack deploy` كما في [دليل التثبيت](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "المزايا الواردة في المصادر",
        "content": [
          "**يعلنها المشروع.**"
        ],
        "items": [
          "**بحث في المستندات** ضمن بياناتك.",
          "**تكاملات ومهارات** تربط أنظمة العمل.",
          "**تنفيذ الشيفرة والأوامر داخل بيئة معزولة.**",
          "**الفرق والدخول الموحد والصلاحيات والتدقيق وضبط الاستخدام.**",
          "**واجهة برمجية** بمفاتيح للنماذج وإكمال المحادثة."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**ملخص صباحي** من البريد والتقويم وأنظمة العمل، وهو أحد أمثلة [الموقع](https://bionic-gpt.com).",
          "**فرز البريد:** تنظيم الرسائل المعتادة وصياغة الردود وتسجيل المتابعة في نظام متصل.",
          "**البحث عن عملاء محتملين** وفق ملف للسوق أو العميل.",
          "**تقارير دورية،** مثل ملخص مبيعات أسبوعي دون محادثة جديدة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**نشر بيئة التجربة على الإنترنت.** يطلب ملف compose عدم ذلك ويقول إنه ليس إعداداً للإنتاج.",
          "**ترك عنوان النموذج كما هو.** من داخل Docker أو K3s لا يصل Bionic إلى Ollama الذي يستمع على localhost فقط ([الدليل](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**ضياع مفتاح التشفير.** تشفير البيانات المخزنة في مرحلة ألفا، ولا يمكن استرجاعها دون المفتاح ([الدليل](https://bionic-gpt.com/docs/guides/encryption-at-rest/)).",
          "**توقّع استخراج النص من كل ملف عبر الموصّل.** يفيد بلاغ مستخدم مفتوح بأن ملفات PDF المنزّلة عبر موصّل تصل إلى الوكيل بصيغة base64 فقط ([#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق المنصات** التي تبني مساعدين داخليين على بنيتها.",
          "**المؤسسات** التي تريد صلاحيات للفرق وسجلات تدقيق.",
          "**لا يناسب** من يريد تطبيق محادثة مكتبياً فقط."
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
            "التطبيق": "[Open WebUI](/ar/local-llms/open-webui-review)",
            "المنصات": "Mac, Windows, Linux, Web",
            "السعر / الترخيص": "مجاني / المصدر متاح",
            "الفرق الأساسي": "واجهة محادثة عامة مع شرط للعلامة التجارية في الترخيص"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "المنصات": "Mac, Windows, Linux, Web",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محادثة المستندات مع تطبيق مكتبي"
          },
          {
            "التطبيق": "[Onyx](/ar/power-local-llm/onyx-review)",
            "المنصات": "Web, Linux",
            "السعر / الترخيص": "فريميوم / النواة MIT",
            "الفرق الأساسي": "بحث مؤسسي مع موصلات ونسخة للمؤسسات"
          }
        ],
        "note": "قارن التراخيص الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Bionic مجاني؟",
            "a": "الشيفرة بترخيص Apache 2.0. ويوجد دعم مدفوع ومساعدة في النشر دون سعر معلن في الصفحات المقروءة."
          },
          {
            "q": "هل أضع تجربة compose على خادم عام؟",
            "a": "يطلب ملف compose عدم كشفه على الإنترنت ويصفه بأنه مثال غير مخصص للإنتاج."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "يقول المشروع إن النشر في بيئة معزولة ممكن."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Bionic فرق المنصات التي تريد استضافة مساحة وكلاء بترخيص متساهل. استكشفه عبر compose على جهاز مغلق ثم خطط لتثبيت حقيقي على Kubernetes مع تسجيل دخول فعلي وصلاحيات تكامل محدودة وفحصك الخاص للتشفير. أما المستخدم الواحد فسيجد تطبيق محادثة بسيطاً أسهل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Bionic](https://github.com/bionic-gpt/bionic-gpt): README والترخيص وملف compose والإصدارات، قُرئت في 1 يناير 2027.",
          "وثائق [Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/) و[التشفير](https://bionic-gpt.com/docs/guides/encryption-at-rest/) و[التثبيت](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)، قُرئت في 1 يناير 2027.",
          "[الموقع](https://bionic-gpt.com) و[سياسة الخصوصية](https://bionic-gpt.com/privacy/)، قُرئا في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Open WebUI Review](/ar/local-llms/open-webui-review)",
          "[AnythingLLM Review](/ar/power-local-llm/anythingllm-review)",
          "[Onyx Review](/ar/power-local-llm/onyx-review)",
          "[دليل برامج LLM المحلية](/ar/directory)"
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
    "theme": "RAG & Document Chat",
    "title": "Bionic GPT 리뷰: 팀이 직접 호스팅하는 AI 에이전트",
    "seoTitle": "Bionic GPT 리뷰: 팀이 직접 호스팅하는 AI 에이전트",
    "intro": "[Bionic](https://bionic-gpt.com)(Bionic GPT)은 내부 팀이 직접 호스팅하는 오픈소스 에이전트 플랫폼입니다. 이 글은 버전 1.13.8을 대상으로 2027년 1월 1일에 확인한 저장소와 문서를 바탕으로 합니다.",
    "metaDescription": "Bionic GPT는 팀이 직접 호스팅하는 오픈소스 AI 에이전트 플랫폼입니다. Docker Compose 체험, Ollama 연결, 주의점과 대안을 정리했습니다.",
    "twitterDescription": "Bionic GPT는 팀이 직접 호스팅하는 오픈소스 AI 에이전트 플랫폼입니다. Docker Compose 체험, Ollama 연결, 주의점과 대안을 정리했습니다.",
    "audience": "직접 호스팅하는 에이전트 작업 공간을 비교하는 내부 플랫폼 및 IT 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Bionic GPT 리뷰",
    "targetKeywords": [
      "Bionic GPT 리뷰",
      "bionic gpt",
      "bionic 자체 호스팅",
      "bionic gpt docker",
      "bionic 에이전트 플랫폼",
      "bionic gpt ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Bionic GPT는 AI 에이전트가 팀의 문서와 도구, 로컬 또는 호스팅 모델을 직접 운영하는 인프라에서 다루는 오픈소스 작업 공간입니다.** **라이선스는 Apache 2.0이며, 프로젝트는 온프레미스, 프라이빗 클라우드, 폐쇄망에서 실행할 수 있다고 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Bionic GPT를 써 볼 이유는?",
        "answer": "프로젝트에 따르면 에이전트는 가상 파일 시스템을 통해 데이터셋, 스킬, 업무 시스템 연동에 접근하고 샌드박스에서 코드를 실행하며, 모두 자체 인프라에서 이루어집니다. 로컬, 사설, 호스팅 모델을 지원하고 Ollama 연결 방법도 문서에 있습니다.",
        "bullets": [
          "Apache 2.0 라이선스.",
          "Docker Compose로 체험.",
          "운영 환경은 Kubernetes에 설치합니다."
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
        "label": "Bionic 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Bionic란?",
        "anchor": "what-is-bionic"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "Bionic GPT 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "출처에 나온 기능",
        "anchor": "key-features"
      },
      {
        "label": "활용 예시",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
            "text": "Bionic은 팀에 AI 에이전트, 문서 검색, 도구 연동용 웹 작업 공간을 제공하는 서버 소프트웨어입니다."
          },
          {
            "type": "plain-terms",
            "text": "회사가 직접 운영하는 채팅 겸 작업 도구로, 모델과 문서를 추가하면 에이전트가 활용합니다."
          }
        ],
        "items": [
          "유지 관리: 1.13.8은 2026년 11월 17일에 출시되었고 최신 커밋은 2026년 12월 16일이므로 방치 경고 대상이 아닙니다.",
          "범위: 에이전트 작업 공간, 문서 검색, 연동, 팀과 권한.",
          "라이선스: Apache 2.0. 유료 지원과 배포 지원도 제공합니다.",
          "운영자: Bionic. 개인정보 처리방침에 런던 주소가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소와 문서를 바탕으로 하며, Bionic을 직접 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bionic 설치 전에",
        "content": "**간편 설치는 데모용 구성입니다.**",
        "items": [
          "**운영용이 아닙니다.** [문서](https://bionic-gpt.com/docs/running-locally/docker-compose/)는 Docker Compose를 개념 검증용으로만 안내합니다.",
          "**로그인.** [compose 파일](https://github.com/bionic-gpt/bionic-gpt/blob/main/infra-as-code/docker-compose.yml)은 고정 로그인 토큰을 설정하며 인터넷에 노출하지 말라고 안내합니다.",
          "**저장 데이터 암호화.** [가이드](https://bionic-gpt.com/docs/guides/encryption-at-rest/)는 알파 단계라고 하며 키를 잃으면 복구할 수 없습니다.",
          "**에이전트 권한.** README에 따르면 모델은 샌드박스의 명령 도구와 연결된 시스템에 접근합니다. 연동 권한은 최소한으로 주십시오.",
          "**대안.** 개인 사용이나 더 단순한 화면이 필요하면 아래 표를 참고하십시오."
        ]
      },
      "overview": {
        "id": "what-is-bionic",
        "title": "Bionic란?",
        "content": [
          "**Bionic은 대화 기록, 모델, 데이터세트, 연동, 스킬, 권한을 하나의 웹 앱에 모읍니다.** Rust로 작성되었고 내부 팀용 하네스라고 소개합니다.",
          "README는 에이전트가 메모리, 첨부, 데이터, 스킬을 찾는 가상 파일 시스템을 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**체험은 compose 파일 하나로, 실제 사용은 Kubernetes를 계획하십시오.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "체험",
            "내용": "릴리스의 `docker-compose.yml`을 받아 `docker-compose up` 실행"
          },
          {
            "항목": "운영",
            "내용": "Kubernetes 후 [Stack CLI 설치](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)"
          },
          {
            "항목": "가격",
            "내용": "오픈소스. [유료 지원](https://bionic-gpt.com/go-bionic/) 가격은 비공개"
          },
          {
            "항목": "웹사이트",
            "내용": "[bionic-gpt.com](https://bionic-gpt.com)"
          },
          {
            "항목": "문서",
            "내용": "[bionic-gpt.com/docs](https://bionic-gpt.com/docs)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/bionic-gpt/bionic-gpt)"
          }
        ],
        "note": "다운로드 명령을 복사하기 전에 최신 릴리스 페이지를 확인하십시오."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**체험에는 Docker와 연결할 모델이 필요합니다.**"
        ],
        "columns": [
          "요건",
          "출처 설명"
        ],
        "rows": [
          {
            "요건": "체험",
            "출처 설명": "Docker. 웹 화면은 localhost:3000"
          },
          {
            "요건": "이미지",
            "출처 설명": "compose 파일이 linux/amd64로 고정"
          },
          {
            "요건": "운영",
            "출처 설명": "K3s, EKS, GKE 같은 Kubernetes 클러스터"
          },
          {
            "요건": "모델",
            "출처 설명": "로컬, 사설, 호스팅. [Ollama 가이드](https://bionic-gpt.com/docs/running-locally/ollama/)"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Bionic GPT 설치 방법",
        "numberedItems": [
          "**시험용 컴퓨터에** Docker를 설치합니다.",
          "**compose 파일을 받습니다:** `curl -fLO https://github.com/bionic-gpt/bionic-gpt/releases/download/v1.13.8/docker-compose.yml` ([문서](https://bionic-gpt.com/docs/running-locally/docker-compose/)).",
          "**`docker-compose up`로 실행한 뒤** http://localhost:3000을 엽니다. 인터넷에 노출하지 마십시오.",
          "**Ollama 연결:** 신뢰할 수 있는 네트워크에서 0.0.0.0으로 수신하게 하고, 모델 화면의 `http://llm-api`를 호스트 이름으로 바꿉니다([안내](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**실제 운영은** Kubernetes를 준비한 뒤 [설치 안내](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/)대로 `stack init`과 `stack deploy`를 실행합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처에 나온 기능",
        "content": [
          "**프로젝트가 안내하는 기능입니다.**"
        ],
        "items": [
          "**문서 검색**: 자체 데이터세트 대상.",
          "**연동과 스킬**: 업무 시스템 연결.",
          "**샌드박스 안의 코드 및 명령 실행.**",
          "**팀, SSO, 권한, 감사, 사용량 관리.**",
          "**API 키**로 모델 목록과 채팅 응답 사용."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "활용 예시",
        "items": [
          "**아침 브리핑:** 메일, 일정, 업무 시스템을 모아 정리합니다([공식 사이트](https://bionic-gpt.com) 예시).",
          "**받은편지함 분류:** 일상 메일을 정리하고 답장 초안을 만들며 연동 시스템에 후속 작업을 기록합니다.",
          "**잠재 고객 조사:** 시장이나 고객 프로필을 기준으로 조사합니다.",
          "**정기 보고서:** 주간 영업 요약처럼 반복 작업을 자동으로 만듭니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**체험 환경을 인터넷에 공개하기.** compose 파일은 그렇게 하지 말라고 하며 운영용 설정이 아니라고 밝힙니다.",
          "**모델 주소를 그대로 두기.** Docker나 K3s 안에서는 localhost에서만 수신하는 Ollama에 Bionic이 연결하지 못합니다([안내](https://bionic-gpt.com/docs/running-locally/ollama/)).",
          "**암호화 키를 잃어버리기.** 저장 데이터 암호화는 알파 단계이며 키가 없으면 복구할 수 없습니다([안내](https://bionic-gpt.com/docs/guides/encryption-at-rest/)).",
          "**커넥터 파일에서 항상 텍스트가 추출된다고 생각하기.** 열린 사용자 보고에 따르면 커넥터로 받은 PDF는 base64 상태로만 에이전트에 전달됩니다([#1082](https://github.com/bionic-gpt/bionic-gpt/issues/1082))."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**플랫폼 팀**: 자체 인프라에서 내부 도우미를 만드는 경우.",
          "**조직**: 팀 권한과 감사 기록이 필요한 경우.",
          "**부적합**: 데스크톱 채팅 앱만 원하는 분."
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Open WebUI](/ko/local-llms/open-webui-review)",
            "플랫폼": "Mac, Windows, Linux, Web",
            "가격 / 라이선스": "무료 / 소스 공개",
            "핵심 차이": "범용 채팅 화면, 라이선스에 브랜드 조항"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "플랫폼": "Mac, Windows, Linux, Web",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "문서 채팅과 데스크톱 앱"
          },
          {
            "앱": "[Onyx](/ko/power-local-llm/onyx-review)",
            "플랫폼": "Web, Linux",
            "가격 / 라이선스": "부분 유료 / 핵심 MIT",
            "핵심 차이": "커넥터가 있는 사내 검색, 기업용 버전"
          }
        ],
        "note": "최신 라이선스는 각 프로젝트에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Bionic은 무료입니까?",
            "a": "코드는 Apache 2.0입니다. 유료 지원과 배포 지원도 있으나 확인한 페이지에 공개 가격은 없습니다."
          },
          {
            "q": "compose 체험판을 공개 서버에 올려도 됩니까?",
            "a": "compose 파일은 인터넷에 노출하지 말라고 하며 운영용이 아닌 예시라고 밝힙니다."
          },
          {
            "q": "오프라인에서 작동합니까?",
            "a": "프로젝트는 폐쇄망 배포가 가능하다고 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "관대한 라이선스의 에이전트 작업 공간을 직접 운영하려는 플랫폼 팀에 맞습니다. 먼저 외부와 차단된 컴퓨터에서 compose로 살펴본 뒤, 실제 로그인과 제한된 연동 권한, 자체 암호화 점검을 갖춘 Kubernetes 설치를 계획하십시오. 혼자 쓴다면 단순한 채팅 앱이 편합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Bionic 저장소](https://github.com/bionic-gpt/bionic-gpt): README, 라이선스, compose 파일, 릴리스 (2027년 1월 1일 확인).",
          "[Docker Compose](https://bionic-gpt.com/docs/running-locally/docker-compose/), [암호화](https://bionic-gpt.com/docs/guides/encryption-at-rest/), [설치](https://bionic-gpt.com/docs/private-cloud/installation-prerequisite/) 문서 (2027년 1월 1일 확인).",
          "[웹사이트](https://bionic-gpt.com)와 [개인정보 처리방침](https://bionic-gpt.com/privacy/) (2027년 1월 1일 확인)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Open WebUI Review](/ko/local-llms/open-webui-review)",
          "[AnythingLLM Review](/ko/power-local-llm/anythingllm-review)",
          "[Onyx Review](/ko/power-local-llm/onyx-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
