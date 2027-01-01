// Open Assistant Review: self-hosted assistant for email, calendar, files and messaging
// Slug: open-assistant-review
// Sources (read 2026-12-25 and 2027-01-01, no hands-on testing): github.com/open-assistant-org/open-assistant (README, LICENSE, install.sh, docker-compose.yml, docs, releases v1.8.3),
// docs.open-assistant.org, open-assistant.org (home, privacy-policy, tos). Not the LAION project Open-Assistant. Fact file: docs/name-search-facts/open-assistant.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://open-assistant.org",
    nugget: {
      angle: "one-container agent for your mail, calendar and files that can run offline",
      fact: "Per the maker, Open Assistant is a single-user agent that acts on mail, calendar and files from one Docker container and can run fully offline with Ollama or vLLM.",
      sourceUrl: "https://github.com/open-assistant-org/open-assistant",
      readDate: "2027-01-01"
    },
    title: "Open Assistant Review: Self-Hosted Agent for Mail, Files",
    seoTitle: "Open Assistant Review: Self-Hosted Agent for Mail, Files",
    intro: "Open Assistant is a self-hosted assistant that connects a language model to your email, calendar, files, notes and messaging, and acts on them from one Docker container. The latest release is [v1.8.3 of 31 December 2026](https://github.com/open-assistant-org/open-assistant/releases). This review uses the repository, documentation and website, checked on 1 January 2027.",
    metaDescription: "Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files, running in one Docker container with local models.",
    twitterDescription: "Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files, running in one Docker container with local models.",
    audience: "People who want a self-hosted assistant for email, calendar and files and need to know how to protect it, which models run locally and what the licence allows.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant review",
    targetKeywords: [
      "open assistant review",
      "open assistant self hosted",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant license"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Open Assistant works in your mail, calendar and files from one Docker container on your own machine or server.** **It is built for one person, and per the maker it can run fully offline with local models through Ollama or vLLM.**",
    quickAnswerTop: {
      en: {
        question: "Can Open Assistant run with a local model?",
        answer: "Yes. Open Assistant puts an agent for mail and files in one Docker container that you host and that can use local models. The [provider guide](https://docs.open-assistant.org/integrations/llm-providers/) covers Ollama and vLLM besides several cloud services. With a cloud provider, your requests and the content they carry go to that provider.",
        bullets: [
          "One Docker container with a web interface on port 8080.",
          "The maker lists 10 built-in agents and more than 165 tools.",
          "WhatsApp and Slack can be used to message the assistant."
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
        label: "What Is Open Assistant?",
        anchor: "what-is-open-assistant"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Open Assistant",
        anchor: "setup"
      },
      {
        label: "Hardware for Local Models",
        anchor: "hardware"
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
        label: "Features and Local Models",
        anchor: "how-it-works"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who It Suits and Who Should Skip It",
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
            text: "Open Assistant is a self-hosted program that lets a language model read and act in your email, calendar, files and notes."
          },
          {
            type: "plain-terms",
            text: "You run it on your own machine or server, connect your accounts one by one and tell it in plain language what to do."
          }
        ],
        items: [
          "Protection: add your own sign-in layer before the server is reachable by others.",
          "Licence: BUSL-1.1, free for personal non-commercial, research and educational use; it is not an open-source licence in the usual sense.",
          "Maturity: the package metadata labels the project alpha.",
          "Name: this is not the LAION project Open-Assistant."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, documentation and website, checked on 1 January 2027. PromptQuorum has not installed, run or benchmarked Open Assistant."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Open Assistant",
        content: "**This program holds access to your accounts, so decide who can reach it first.**",
        items: [
          "The project states that [the settings and browser APIs have no authentication of their own](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) and says to keep the server off the open internet. The Docker Compose file publishes port 8080.",
          "The install script asks for OpenRouter, Anthropic, Groq, Mistral or a custom endpoint and requires an API key in every case, including the custom one. Ollama and vLLM are chosen later in Settings.",
          "Voice-note transcription uses the [Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), which needs an OpenAI key or another compatible endpoint.",
          "The [WhatsApp bridge is unofficial](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); the guide warns that WhatsApp may block accounts that break its terms.",
          "Commercial use is ruled out by the [licence file](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE); the website says it needs a separate agreement."
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "What Is Open Assistant?",
        content: [
          "**A coordinator agent reads your request and hands it to specialist agents for research, communication, writing, files, planning and browsing.** You can create your own agents, move tools between them by drag and drop and add remote MCP servers.",
          "The integrations named by the project include Gmail and Outlook, Google and Outlook calendars, OneDrive and Nextcloud, Notion and OneNote, Microsoft To Do, WhatsApp and Slack, Brave Search and a Playwright browser. It is written in Python with FastAPI and SQLite. A separate, older project by LAION is also called Open-Assistant; its [repository](https://github.com/LAION-AI/Open-Assistant) was last pushed to in August 2024."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**You need Docker; the maker offers an install script, a ready-made image and a source build.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Install script (Linux, macOS)",
            "How to get it": "One command from the [README](https://github.com/open-assistant-org/open-assistant#-quick-start)"
          },
          {
            Option: "Docker image",
            "How to get it": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            Option: "Source build",
            "How to get it": "git clone, then docker-compose up"
          },
          {
            Option: "Website",
            "How to get it": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            Option: "Documentation",
            "How to get it": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Privacy policy](https://open-assistant.org/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "On macOS the script stops if Docker is missing. The project needs a terminal; no desktop installer is offered. Windows is not mentioned by the install script."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Open Assistant",
        numberedItems: [
          "Install Docker (on macOS, Docker Desktop).",
          "Run the install script from the [README](https://github.com/open-assistant-org/open-assistant#-quick-start), or use the Docker image or a source build.",
          "Answer the prompts for the application URL and a provider with its API key.",
          "Open the web interface on port 8080 and, behind your own sign-in layer, open Settings.",
          "For a local model, set the provider to Ollama or vLLM under Settings.",
          "Connect accounts one by one, starting with a test account, and back up `.env` together with the `data/` folder."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware for Local Models",
        columns: [
          "Model size",
          "RAM the guide names"
        ],
        rows: [
          {
            "Model size": "7–8B",
            "RAM the guide names": "8 GB minimum"
          },
          {
            "Model size": "13B",
            "RAM the guide names": "16 GB minimum"
          },
          {
            "Model size": "70B",
            "RAM the guide names": "64 GB minimum"
          }
        ],
        note: "Source: the project’s [provider guide](https://docs.open-assistant.org/integrations/llm-providers/). Ollama uses a GPU when one is available; vLLM typically needs a CUDA GPU."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Provider",
          "Address in Settings",
          "Notes"
        ],
        rows: [
          {
            Provider: "Ollama",
            "Address in Settings": "`http://localhost:11434/v1`",
            Notes: "No API key; CPU or GPU"
          },
          {
            Provider: "vLLM",
            "Address in Settings": "`http://localhost:8000/v1`",
            Notes: "Key only if vLLM was started with one; model name must match"
          }
        ],
        note: "Choose Ollama for the quickest setup and vLLM for heavier GPU serving, per the guide."
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "Examples from the README:"
        ],
        items: [
          "Find that invoice from March.",
          "Book lunch with Sarah on Thursday.",
          "Summarize what happened while you were asleep.",
          "**Scheduled tasks.** One-off and recurring tasks run in the background.",
          "**Fresh thread.** Type `/clear` when you switch topics."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Features and Local Models",
        content: [
          "**The feature list comes from the maker.**"
        ],
        items: [
          "**Tool control.** Each tool can be assigned to an agent or removed from all of them.",
          "**Scheduled work.** One-off and recurring tasks run in the background, and a nightly job maintains the memory.",
          "**Artifacts.** Web pages, dashboards and documents are saved as HTML files you can reopen.",
          "**Local models.** The guide gives `http://localhost:11434/v1` for Ollama and `http://localhost:8000/v1` for vLLM. From inside a container, localhost usually means the container itself, so you may need the address of your host.",
          "**Extra model roles.** With Ollama or vLLM, the separate media, worker and writer model settings are ignored and the main model is used."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The [privacy policy](https://open-assistant.org/privacy-policy) says the software itself collects no data and sends no telemetry to the project.** It also says that data from connected Google services may be sent to the language model provider you choose.",
          "The README says credentials and tokens are encrypted at rest. Saved browser logins are stored encrypted and, according to the documentation, are never shown to the model.",
          "Version 1.8.3 adds an optional, paid [connection to the Open Assistant Platform](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md) that is off until you enter a code. It dials out only, and model, keys and database stay on your server; messages opened on the platform pass through its servers, and team members who can chat with the assistant can use the tools it has."
        ],
        callouts: [
          {
            type: "note",
            text: "These are statements by the project, not audit results. The README line “your data never leaves your machine” describes self-hosted storage; content you send to a cloud model or connected service does leave it."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Publishing port 8080.** The security notes say to keep the server behind a reverse proxy, VPN or single sign-on.",
          "**Using localhost from inside the container.** It usually points at the container itself, so use the address of the host running your model.",
          "**Changing `ENCRYPTION_KEY`.** The install guide says stored credentials then cannot be read and you must sign in to every service again.",
          "**Expecting separate worker or media models with local providers.** With Ollama or vLLM the main model is used.",
          "**Model name mismatch with vLLM.** It only answers for the model it was started with."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Who It Suits and Who Should Skip It",
        items: [
          "**Suits:** one person who is comfortable with Docker and can put a sign-in layer in front of it.",
          "**Suits:** users who want the assistant to act in mail and calendar, and will test with limited accounts first.",
          "**Skip:** teams, because the README describes it as single-user by design.",
          "**Skip:** commercial use without a separate agreement.",
          "**Skip:** anyone who wants a double-click desktop app."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Choose it when"
        ],
        rows: [
          {
            App: "[Leon AI](/power-local-llm/leon-ai-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Choose it when": "you want a permissive licence"
          },
          {
            App: "[Khoj](/power-local-llm/khoj-ai-second-brain-review)",
            Platforms: "Mac, Windows, Linux, web",
            License: "AGPL-3.0",
            "Choose it when": "your notes and documents matter most"
          },
          {
            App: "[Odysseus](/power-local-llm/odysseus-review)",
            Platforms: "Mac, Windows, Linux",
            License: "AGPL-3.0",
            "Choose it when": "you want a chat and research workspace"
          }
        ],
        note: "Check licence and platforms on each project page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Open Assistant free?",
            a: "The website states no platform fee for personal non-commercial use; a cloud model is billed by its provider."
          },
          {
            q: "Is it open source?",
            a: "The code is public under BUSL-1.1. The licence file says it converts to GPL-3.0 or later after a change date of four years."
          },
          {
            q: "How do I update it?",
            a: "The project ships update.sh, which pulls the new image and replaces the container while keeping the mounted data."
          },
          {
            q: "Is there a hosted version?",
            a: "Yes. The maker runs the Open Assistant Platform with managed assistants and an outbound connection for self-hosted ones; the website lists €4.99 per assistant per month including VAT."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Open Assistant is an ambitious, fast-moving single-container assistant with local model support. Treat access protection as your job, start with test accounts and read the licence before any work use."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Repository and README](https://github.com/open-assistant-org/open-assistant), checked 1 January 2027.",
          "[Releases](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3 dated 31 December 2026.",
          "[Session security notes](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — authentication statement.",
          "[LLM provider guide](https://docs.open-assistant.org/integrations/llm-providers/) — local providers and model memory figures.",
          "[Install and update guide](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md).",
          "[Platform connection guide](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md).",
          "[Privacy policy](https://open-assistant.org/privacy-policy) and [licence](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Leon AI](/power-local-llm/leon-ai-review) — a permissively licensed personal assistant framework.",
          "[Khoj](/power-local-llm/khoj-ai-second-brain-review) — a second brain for notes and documents.",
          "[Odysseus](/power-local-llm/odysseus-review) — a self-hosted AI workspace.",
          "[Local AI Directory](/directory) — more local AI apps."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Open Assistant Review: Self-Hosted Agent for Mail, Files",
      description: "Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files, running in one Docker container with local models.",
      url: "https://www.promptquorum.com/power-local-llm/open-assistant-review",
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
      proficiencyLevel: "Expert",
      audience: {
        "@type": "Audience",
        audienceType: "People evaluating a self-hosted assistant that acts on email, calendar and files"
      },
      about: [
        {
          "@type": "Thing",
          name: "Open Assistant"
        },
        {
          "@type": "Thing",
          name: "Self-hosted AI assistant"
        },
        {
          "@type": "Thing",
          name: "Docker"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/open-assistant-review"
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
          name: "Open Assistant Review",
          item: "https://www.promptquorum.com/power-local-llm/open-assistant-review"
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
    theme: "Local AI Agents & Tool Use",
    title: "Open Assistant Rezension: Agent für Mail und Dateien",
    seoTitle: "Open Assistant Rezension: Agent für Mail und Dateien",
    intro: "Open Assistant ist ein selbst gehosteter Assistent, der ein Sprachmodell mit E-Mail, Kalender, Dateien, Notizen und Messengern verbindet und darin aus einem Docker-Container heraus handelt. Die neueste Version ist [v1.8.3 vom 31. Dezember 2026](https://github.com/open-assistant-org/open-assistant/releases). Diese Rezension stützt sich auf Repository, Dokumentation und Website, geprüft am 1. Januar 2027.",
    metaDescription: "Open Assistant ist ein selbst gehosteter Einzelnutzer-Agent für Ihre Mails, Ihren Kalender und Ihre Dateien, in Docker, mit lokalen Modellen.",
    twitterDescription: "Open Assistant ist ein selbst gehosteter Einzelnutzer-Agent für Ihre Mails, Ihren Kalender und Ihre Dateien, in Docker, mit lokalen Modellen.",
    audience: "Wer einen selbst gehosteten Assistenten für E-Mail, Kalender und Dateien möchte und wissen muss, wie man ihn absichert und was die Lizenz erlaubt.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant Test",
    targetKeywords: [
      "open assistant test",
      "open assistant selbst hosten",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant lizenz"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Open Assistant arbeitet mit Ihrer Mail, Ihrem Kalender und Ihren Dateien aus einem einzigen Docker-Container auf eigenem Rechner oder Server.** **Er ist für eine Person gebaut und läuft laut Anbieter mit lokalen Modellen über Ollama oder vLLM komplett offline.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Open Assistant mit einem lokalen Modell?",
        answer: "Ja. Open Assistant ist ein selbst gehosteter Agent für Mail und Dateien in einem Docker-Container, der lokale Modelle nutzen kann. Die [Anbieter-Anleitung](https://docs.open-assistant.org/integrations/llm-providers/) beschreibt neben mehreren Cloud-Diensten auch Ollama und vLLM. Bei einem Cloud-Anbieter gehen Ihre Anfragen samt Inhalt an diesen Anbieter.",
        bullets: [
          "Ein Docker-Container mit Weboberfläche auf Port 8080.",
          "Der Hersteller nennt 10 eingebaute Agenten und über 165 Werkzeuge.",
          "Der Assistent lässt sich auch per WhatsApp und Slack ansprechen."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Open Assistant?",
        anchor: "what-is-open-assistant"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Open Assistant einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware für lokale Modelle",
        anchor: "hardware"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Funktionen und lokale Modelle",
        anchor: "how-it-works"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen geeignet und für wen nicht",
        anchor: "who-should-use"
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
            text: "Open Assistant ist ein selbst gehostetes Programm, mit dem ein Sprachmodell in E-Mail, Kalender, Dateien und Notizen lesen und handeln kann."
          },
          {
            type: "plain-terms",
            text: "Sie betreiben es auf eigenem Rechner oder Server, verbinden Konten einzeln und geben Aufträge in normaler Sprache."
          }
        ],
        items: [
          "Schutz: Setzen Sie eine eigene Anmeldung davor, bevor andere den Server erreichen.",
          "Lizenz: BUSL-1.1, kostenlos für private nichtkommerzielle, Forschungs- und Bildungszwecke; keine Open-Source-Lizenz im üblichen Sinn.",
          "Reifegrad: Die Paket-Metadaten stufen das Projekt als Alpha ein.",
          "Name: Nicht das LAION-Projekt Open-Assistant."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, Dokumentation und Website, geprüft am 1. Januar 2027. PromptQuorum hat Open Assistant weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Open Assistant installieren",
        content: "**Das Programm hält Zugänge zu Ihren Konten; klären Sie zuerst, wer es erreichen kann.**",
        items: [
          "Das Projekt hält fest, dass [Settings- und Browser-API keine eigene Authentifizierung haben](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md), und rät, den Server nicht offen ins Internet zu stellen. Die Compose-Datei veröffentlicht Port 8080.",
          "Das Installationsskript fragt nach OpenRouter, Anthropic, Groq, Mistral oder einem eigenen Endpunkt und verlangt immer einen API-Schlüssel, auch beim eigenen. Ollama und vLLM wählen Sie danach in den Einstellungen.",
          "Sprachnotizen werden über die [Whisper-API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md) transkribiert; dafür braucht es einen OpenAI-Schlüssel oder einen kompatiblen Endpunkt.",
          "Die [WhatsApp-Brücke ist inoffiziell](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); die Anleitung warnt, dass WhatsApp Konten bei Verstößen gegen die Bedingungen sperren kann.",
          "Kommerzielle Nutzung schließt die [Lizenzdatei](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE) aus; laut Website ist dafür eine gesonderte Vereinbarung nötig."
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "Was ist Open Assistant?",
        content: [
          "**Ein Koordinator-Agent verteilt Ihre Anfrage an Spezialagenten für Recherche, Kommunikation, Schreiben, Dateien, Planung und Browsen.** Eigene Agenten, Werkzeugzuordnung per Drag-and-drop und entfernte MCP-Server sind möglich.",
          "Genannt werden unter anderem Gmail und Outlook, Google- und Outlook-Kalender, OneDrive und Nextcloud, Notion und OneNote, Microsoft To Do, WhatsApp und Slack, Brave Search und ein Playwright-Browser. Technik: Python, FastAPI, SQLite. Ein älteres, anderes Projekt von LAION heißt ebenfalls Open-Assistant; in dessen [Repository](https://github.com/LAION-AI/Open-Assistant) wurde zuletzt im August 2024 gepusht."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Sie brauchen Docker; angeboten werden Installationsskript, fertiges Image und Selbstbau.**"
        ],
        columns: [
          "Weg",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Weg: "Skript (Linux, macOS)",
            "So erhalten Sie es": "Ein Befehl aus der [README](https://github.com/open-assistant-org/open-assistant#-quick-start)"
          },
          {
            Weg: "Docker-Image",
            "So erhalten Sie es": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            Weg: "Selbstbau",
            "So erhalten Sie es": "git clone, dann docker-compose up"
          },
          {
            Weg: "Website",
            "So erhalten Sie es": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            Weg: "Dokumentation",
            "So erhalten Sie es": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            Weg: "Datenschutz",
            "So erhalten Sie es": "[Datenschutzerklärung](https://open-assistant.org/privacy-policy)"
          },
          {
            Weg: "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "Unter macOS bricht das Skript ohne Docker ab. Ein Terminal ist nötig, einen Desktop-Installer gibt es nicht. Windows erwähnt das Skript nicht."
      },
      setup: {
        id: "setup",
        title: "Open Assistant einrichten",
        numberedItems: [
          "Docker installieren (auf macOS Docker Desktop).",
          "Das Installationsskript aus dem [README](https://github.com/open-assistant-org/open-assistant#-quick-start) ausführen oder das Docker-Image bzw. den Quellcode nutzen.",
          "Die Fragen zur Anwendungs-URL und zu einem Anbieter samt API-Schlüssel beantworten.",
          "Die Weboberfläche auf Port 8080 öffnen und, hinter eigener Anmeldung, zu den Einstellungen gehen.",
          "Für ein lokales Modell dort Ollama oder vLLM als Anbieter wählen.",
          "Konten einzeln verbinden, zuerst ein Testkonto, und `.env` zusammen mit dem Ordner `data/` sichern."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware für lokale Modelle",
        columns: [
          "Modellgröße",
          "RAM laut Anleitung"
        ],
        rows: [
          {
            "Modellgröße": "7–8B",
            "RAM laut Anleitung": "mindestens 8 GB"
          },
          {
            "Modellgröße": "13B",
            "RAM laut Anleitung": "mindestens 16 GB"
          },
          {
            "Modellgröße": "70B",
            "RAM laut Anleitung": "mindestens 64 GB"
          }
        ],
        note: "Quelle: die [Anbieter-Anleitung](https://docs.open-assistant.org/integrations/llm-providers/) des Projekts. Ollama nutzt eine GPU, wenn vorhanden; vLLM braucht meist eine CUDA-GPU."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        columns: [
          "Anbieter",
          "Adresse in den Einstellungen",
          "Hinweise"
        ],
        rows: [
          {
            Anbieter: "Ollama",
            "Adresse in den Einstellungen": "`http://localhost:11434/v1`",
            Hinweise: "Kein API-Schlüssel; CPU oder GPU"
          },
          {
            Anbieter: "vLLM",
            "Adresse in den Einstellungen": "`http://localhost:8000/v1`",
            Hinweise: "Schlüssel nur, wenn vLLM damit gestartet wurde; Modellname muss passen"
          }
        ],
        note: "Laut Anleitung Ollama für den schnellsten Einstieg, vLLM für stärkeres GPU-Serving."
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "Beispiele aus dem README:"
        ],
        items: [
          "Finde die Rechnung vom März.",
          "Buche am Donnerstag ein Mittagessen mit Sarah.",
          "Fasse zusammen, was passiert ist, während du geschlafen hast.",
          "**Geplante Aufgaben.** Einmalige und wiederkehrende Aufgaben laufen im Hintergrund.",
          "**Neuer Faden.** Beim Themenwechsel `/clear` eingeben."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Funktionen und lokale Modelle",
        content: [
          "**Die Funktionsliste stammt vom Anbieter.**"
        ],
        items: [
          "**Werkzeugkontrolle.** Jedes Werkzeug lässt sich einem Agenten zuweisen oder allen entziehen.",
          "**Geplante Aufgaben.** Einmalige und wiederkehrende Aufgaben laufen im Hintergrund; ein nächtlicher Job pflegt das Gedächtnis.",
          "**Artefakte.** Webseiten, Dashboards und Dokumente werden als HTML-Dateien gespeichert.",
          "**Lokale Modelle.** Die Anleitung nennt `http://localhost:11434/v1` für Ollama und `http://localhost:8000/v1` für vLLM. Aus einem Container heraus meint localhost meist den Container selbst; eventuell brauchen Sie die Adresse des Hosts.",
          "**Zusatzmodelle.** Bei Ollama oder vLLM werden getrennte Medien-, Worker- und Schreibmodelle ignoriert."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzerklärung](https://open-assistant.org/privacy-policy) erhebt die Software selbst keine Daten und sendet keine Telemetrie an das Projekt.** Dort steht auch, dass Daten aus verbundenen Google-Diensten an den gewählten Modellanbieter gehen können.",
          "Zugangsdaten und Tokens werden laut README verschlüsselt gespeichert. Gespeicherte Browser-Logins sieht das Modell laut Dokumentation nie.",
          "Version 1.8.3 ergänzt eine optionale, kostenpflichtige [Verbindung zur Open Assistant Platform](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md), die aus bleibt, bis Sie einen Code eingeben. Sie baut nur ausgehend auf, Modell, Schlüssel und Datenbank bleiben auf Ihrem Server; auf der Plattform geöffnete Nachrichten laufen über deren Server, und Teammitglieder, die mit dem Assistenten chatten dürfen, können seine Werkzeuge nutzen."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Projekts, kein Prüfergebnis. Der README-Satz, Daten verließen den Rechner nie, beschreibt die Speicherung im Eigenbetrieb; Inhalte an Cloud-Modelle oder verbundene Dienste verlassen ihn."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Port 8080 veröffentlichen.** Laut Sicherheitshinweisen gehört der Server hinter Reverse Proxy, VPN oder Single Sign-on.",
          "**localhost aus dem Container nutzen.** Das meint meist den Container selbst; nehmen Sie die Adresse des Rechners mit dem Modell.",
          "**`ENCRYPTION_KEY` ändern.** Laut Installationsanleitung sind gespeicherte Zugangsdaten dann nicht lesbar, und Sie müssen sich überall neu anmelden.",
          "**Eigene Worker- oder Media-Modelle bei lokalen Anbietern erwarten.** Mit Ollama oder vLLM wird das Hauptmodell genutzt.",
          "**Falscher Modellname bei vLLM.** Es antwortet nur für das Modell, mit dem es gestartet wurde."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Für wen geeignet und für wen nicht",
        items: [
          "**Geeignet:** eine Person mit Docker-Erfahrung, die eine Anmeldung davorschalten kann.",
          "**Geeignet:** wer den Assistenten in E-Mail und Kalender handeln lassen will und zuerst mit begrenzten Konten testet.",
          "**Nicht:** Teams, denn laut README ist er für eine Person gebaut.",
          "**Nicht:** kommerzielle Nutzung ohne Zusatzvereinbarung.",
          "**Nicht:** wer eine Desktop-App zum Doppelklicken sucht."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Wählen, wenn"
        ],
        rows: [
          {
            App: "[Leon AI](/de/power-local-llm/leon-ai-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            "Wählen, wenn": "eine freizügige Lizenz zählt"
          },
          {
            App: "[Khoj](/de/power-local-llm/khoj-ai-second-brain-review)",
            Plattformen: "Mac, Windows, Linux, Web",
            Lizenz: "AGPL-3.0",
            "Wählen, wenn": "Notizen und Dokumente zählen"
          },
          {
            App: "[Odysseus](/de/power-local-llm/odysseus-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "AGPL-3.0",
            "Wählen, wenn": "Chat- und Recherche-Workspace"
          }
        ],
        note: "Lizenz und Plattformen auf der jeweiligen Projektseite prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Open Assistant kostenlos?",
            a: "Die Website nennt für private nichtkommerzielle Nutzung keine Plattformgebühr; ein Cloud-Modell rechnet sein Anbieter ab."
          },
          {
            q: "Ist es Open Source?",
            a: "Der Code ist unter BUSL-1.1 öffentlich. Laut Lizenzdatei wird daraus nach einer Frist von vier Jahren GPL-3.0 oder neuer."
          },
          {
            q: "Wie aktualisiere ich?",
            a: "Das Skript update.sh zieht das neue Image und ersetzt den Container; die eingebundenen Daten bleiben."
          },
          {
            q: "Gibt es eine gehostete Version?",
            a: "Ja. Der Anbieter betreibt die Open Assistant Platform mit verwalteten Assistenten und einer ausgehenden Verbindung für selbst gehostete; die Website nennt 4,99 € pro Assistent und Monat inklusive MwSt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Open Assistant ist ein ehrgeiziger, schnell weiterentwickelter Assistent in einem Container mit Unterstützung lokaler Modelle. Den Zugriffsschutz müssen Sie selbst übernehmen; testen Sie mit Testkonten und lesen Sie vor beruflicher Nutzung die Lizenz."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Repository und README](https://github.com/open-assistant-org/open-assistant), geprüft am 1. Januar 2027.",
          "[Releases](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3 vom 31. Dezember 2026.",
          "[Sicherheitshinweise zu Sitzungen](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — Aussage zur Authentifizierung.",
          "[Anleitung zu LLM-Anbietern](https://docs.open-assistant.org/integrations/llm-providers/) — lokale Anbieter und Speicherangaben.",
          "[Installations- und Update-Anleitung](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md).",
          "[Anleitung zur Plattform-Verbindung](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md).",
          "[Datenschutzerklärung](https://open-assistant.org/privacy-policy) und [Lizenz](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Leon AI](/de/power-local-llm/leon-ai-review) — Assistenten-Framework mit freizügiger Lizenz.",
          "[Khoj](/de/power-local-llm/khoj-ai-second-brain-review) — Zweites Gehirn für Notizen und Dokumente.",
          "[Odysseus](/de/power-local-llm/odysseus-review) — selbst gehosteter KI-Workspace.",
          "[Local AI Directory](/de/directory) — weitere Apps für lokale KI."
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
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de Open Assistant: agente propio para correo",
    seoTitle: "Reseña de Open Assistant: agente propio para correo",
    intro: "Open Assistant es un asistente autoalojado que conecta un modelo de lenguaje con tu correo, calendario, archivos, notas y mensajería, y actúa en ellos desde un contenedor Docker. La última versión es la [v1.8.3 del 31 de diciembre de 2026](https://github.com/open-assistant-org/open-assistant/releases). Esta reseña se basa en el repositorio, la documentación y la web, consultados el 1 de enero de 2027.",
    metaDescription: "Open Assistant es un agente autoalojado de un solo usuario que actúa sobre tu correo, calendario y archivos, en un contenedor Docker, con modelos locales.",
    twitterDescription: "Open Assistant es un agente autoalojado de un solo usuario que actúa sobre tu correo, calendario y archivos, en un contenedor Docker, con modelos locales.",
    audience: "Quien quiere un asistente autoalojado para correo, calendario y archivos y necesita saber cómo protegerlo, qué modelos son locales y qué permite la licencia.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant reseña",
    targetKeywords: [
      "open assistant reseña",
      "open assistant autoalojado",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant licencia"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Open Assistant trabaja en tu correo, calendario y archivos desde un único contenedor Docker en tu equipo o servidor.** **Está pensado para una persona y, según su creador, puede funcionar totalmente sin conexión con modelos locales mediante Ollama o vLLM.**",
    quickAnswerTop: {
      es: {
        question: "¿Open Assistant funciona con un modelo local?",
        answer: "Sí. Open Assistant es un agente para correo y archivos en un solo contenedor Docker que alojas tú y que puede usar modelos locales. La [guía de proveedores](https://docs.open-assistant.org/integrations/llm-providers/) incluye Ollama y vLLM además de varios servicios en la nube. Con un proveedor en la nube, tus peticiones y su contenido van a ese proveedor.",
        bullets: [
          "Un contenedor Docker con interfaz web en el puerto 8080.",
          "El creador anuncia 10 agentes integrados y más de 165 herramientas.",
          "También se le puede escribir por WhatsApp y Slack."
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
        label: "¿Qué es Open Assistant?",
        anchor: "what-is-open-assistant"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Open Assistant",
        anchor: "setup"
      },
      {
        label: "Hardware para modelos locales",
        anchor: "hardware"
      },
      {
        label: "Modelos locales compatibles",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones y modelos locales",
        anchor: "how-it-works"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién sí y para quién no",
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
            text: "Open Assistant es un programa autoalojado que permite a un modelo de lenguaje leer y actuar en tu correo, calendario, archivos y notas."
          },
          {
            type: "plain-terms",
            text: "Lo ejecutas en tu equipo o servidor, conectas tus cuentas una a una y le pides cosas en lenguaje normal."
          }
        ],
        items: [
          "Protección: añade tu propio control de acceso antes de que otros puedan llegar al servidor.",
          "Licencia: BUSL-1.1, gratis para uso personal no comercial, investigación y educación; no es una licencia de código abierto en sentido habitual.",
          "Madurez: los metadatos del paquete lo califican de alfa.",
          "Nombre: no es el proyecto Open-Assistant de LAION."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, la documentación y la web, consultados el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni medido Open Assistant."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Open Assistant",
        content: "**Este programa guarda acceso a tus cuentas: decide primero quién puede llegar a él.**",
        items: [
          "El proyecto indica que [las API de ajustes y del navegador no tienen autenticación propia](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) y pide no exponer el servidor a internet. El archivo Compose publica el puerto 8080.",
          "El instalador pregunta por OpenRouter, Anthropic, Groq, Mistral o un punto de acceso propio y exige una clave API en todos los casos, también en el propio. Ollama y vLLM se eligen después en Ajustes.",
          "La transcripción de notas de voz usa la [API de Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), que requiere una clave de OpenAI u otro punto compatible.",
          "El [puente de WhatsApp no es oficial](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); la guía avisa de que WhatsApp puede bloquear cuentas que incumplan sus condiciones.",
          "El uso comercial queda excluido por el [archivo de licencia](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE); según la web, requiere un acuerdo aparte."
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "¿Qué es Open Assistant?",
        content: [
          "**Un agente coordinador reparte tu petición entre agentes especialistas de investigación, comunicación, redacción, archivos, planificación y navegación.** Puedes crear agentes, mover herramientas arrastrando y añadir servidores MCP remotos.",
          "Entre las integraciones figuran Gmail y Outlook, los calendarios de Google y Outlook, OneDrive y Nextcloud, Notion y OneNote, Microsoft To Do, WhatsApp y Slack, Brave Search y un navegador Playwright. Usa Python, FastAPI y SQLite. Existe un proyecto anterior y distinto de LAION con el mismo nombre; su [repositorio](https://github.com/LAION-AI/Open-Assistant) recibió su último envío en agosto de 2024."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**Necesitas Docker; hay script de instalación, imagen lista y compilación desde el código.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Script (Linux, macOS)",
            "Cómo obtenerlo": "Un comando del [README](https://github.com/open-assistant-org/open-assistant#-quick-start)"
          },
          {
            "Opción": "Imagen Docker",
            "Cómo obtenerlo": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            "Opción": "Desde el código",
            "Cómo obtenerlo": "git clone y docker-compose up"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[Política de privacidad](https://open-assistant.org/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "En macOS el script se detiene si falta Docker. Requiere terminal y no hay instalador de escritorio. El script no menciona Windows."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Open Assistant",
        numberedItems: [
          "Instala Docker (en macOS, Docker Desktop).",
          "Ejecuta el script del [README](https://github.com/open-assistant-org/open-assistant#-quick-start), o usa la imagen Docker o el código fuente.",
          "Responde las preguntas sobre la URL de la aplicación y el proveedor con su clave API.",
          "Abre la interfaz web en el puerto 8080 y, tras tu propio inicio de sesión, entra en Settings.",
          "Para un modelo local, elige Ollama o vLLM como proveedor.",
          "Conecta las cuentas una a una, primero una de prueba, y guarda copia de `.env` junto con la carpeta `data/`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware para modelos locales",
        columns: [
          "Tamaño del modelo",
          "RAM que indica la guía"
        ],
        rows: [
          {
            "Tamaño del modelo": "7–8B",
            "RAM que indica la guía": "8 GB mínimo"
          },
          {
            "Tamaño del modelo": "13B",
            "RAM que indica la guía": "16 GB mínimo"
          },
          {
            "Tamaño del modelo": "70B",
            "RAM que indica la guía": "64 GB mínimo"
          }
        ],
        note: "Fuente: la [guía de proveedores](https://docs.open-assistant.org/integrations/llm-providers/) del proyecto. Ollama usa la GPU si la hay; vLLM suele requerir una GPU CUDA."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales compatibles",
        columns: [
          "Proveedor",
          "Dirección en los ajustes",
          "Notas"
        ],
        rows: [
          {
            Proveedor: "Ollama",
            "Dirección en los ajustes": "`http://localhost:11434/v1`",
            Notas: "Sin clave API; CPU o GPU"
          },
          {
            Proveedor: "vLLM",
            "Dirección en los ajustes": "`http://localhost:8000/v1`",
            Notas: "Clave solo si vLLM se inició con una; el nombre del modelo debe coincidir"
          }
        ],
        note: "Según la guía, Ollama para empezar rápido y vLLM para servir con GPU a mayor escala."
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "Ejemplos del README:"
        ],
        items: [
          "Busca la factura de marzo.",
          "Reserva una comida con Sarah el jueves.",
          "Resume lo que pasó mientras dormías.",
          "**Tareas programadas.** Las tareas puntuales y periódicas se ejecutan en segundo plano.",
          "**Hilo nuevo.** Escribe `/clear` al cambiar de tema."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Funciones y modelos locales",
        content: [
          "**La lista de funciones procede del creador.**"
        ],
        items: [
          "**Control de herramientas.** Cada herramienta se asigna a un agente o se retira de todos.",
          "**Tareas programadas.** Tareas puntuales y periódicas en segundo plano; un proceso nocturno mantiene la memoria.",
          "**Artefactos.** Páginas, paneles y documentos se guardan como archivos HTML.",
          "**Modelos locales.** La guía da `http://localhost:11434/v1` para Ollama y `http://localhost:8000/v1` para vLLM. Desde un contenedor, localhost suele ser el propio contenedor; quizá necesites la dirección del anfitrión.",
          "**Modelos auxiliares.** Con Ollama o vLLM se ignoran los modelos separados de medios, tareas y redacción."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [política de privacidad](https://open-assistant.org/privacy-policy) dice que el programa no recoge datos ni envía telemetría al proyecto.** También señala que los datos de servicios de Google conectados pueden enviarse al proveedor de modelo que elijas.",
          "Según el README, credenciales y tokens se guardan cifrados. Según la documentación, los inicios de sesión guardados del navegador nunca se muestran al modelo.",
          "La versión 1.8.3 añade una [conexión con Open Assistant Platform](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md), opcional y de pago, que está apagada hasta que introduces un código. Solo abre conexiones salientes; el modelo, las claves y la base de datos siguen en tu servidor, pero los mensajes abiertos en la plataforma pasan por sus servidores y los miembros del equipo que puedan chatear con el asistente pueden usar sus herramientas."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del proyecto, no una auditoría. La frase del README de que tus datos nunca salen de tu equipo describe el almacenamiento propio; lo que envías a un modelo en la nube o a un servicio conectado sí sale."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Publicar el puerto 8080.** Las notas de seguridad piden un proxy inverso, VPN o inicio de sesión único delante del servidor.",
          "**Usar localhost desde el contenedor.** Suele apuntar al propio contenedor; usa la dirección del equipo que ejecuta el modelo.",
          "**Cambiar `ENCRYPTION_KEY`.** Según la guía, las credenciales guardadas dejan de leerse y hay que volver a conectar todo.",
          "**Esperar modelos aparte (worker, media) en local.** Con Ollama o vLLM se usa el modelo principal.",
          "**Nombre de modelo distinto en vLLM.** Solo responde al modelo con el que se inició."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Para quién sí y para quién no",
        items: [
          "**Sí:** una persona con soltura en Docker que pueda poner un acceso delante.",
          "**Sí:** quien quiera que actúe en correo y agenda y pruebe antes con cuentas limitadas.",
          "**No:** equipos, porque el README lo describe para un solo usuario.",
          "**No:** uso comercial sin acuerdo aparte.",
          "**No:** quien busque una app de escritorio de doble clic."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Elígela si"
        ],
        rows: [
          {
            App: "[Leon AI](/es/power-local-llm/leon-ai-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Elígela si": "quieres licencia permisiva"
          },
          {
            App: "[Khoj](/es/power-local-llm/khoj-ai-second-brain-review)",
            Plataformas: "Mac, Windows, Linux, web",
            Licencia: "AGPL-3.0",
            "Elígela si": "priman notas y documentos"
          },
          {
            App: "[Odysseus](/es/power-local-llm/odysseus-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "AGPL-3.0",
            "Elígela si": "buscas chat e investigación"
          }
        ],
        note: "Comprueba la licencia y las plataformas en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Open Assistant es gratis?",
            a: "La web indica que no hay cuota de plataforma para uso personal no comercial; un modelo en la nube lo factura su proveedor."
          },
          {
            q: "¿Es de código abierto?",
            a: "El código es público bajo BUSL-1.1. La licencia dice que pasa a GPL-3.0 o posterior tras un plazo de cuatro años."
          },
          {
            q: "¿Cómo se actualiza?",
            a: "Con update.sh, que descarga la imagen nueva y sustituye el contenedor conservando los datos montados."
          },
          {
            q: "¿Hay versión alojada?",
            a: "Sí. El creador ofrece Open Assistant Platform con asistentes gestionados y una conexión saliente para los autoalojados; la web indica 4,99 € por asistente y mes con IVA incluido."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Open Assistant es un asistente ambicioso, de desarrollo rápido, en un solo contenedor y compatible con modelos locales. La protección del acceso corre de tu cuenta: empieza con cuentas de prueba y lee la licencia antes de usarlo en el trabajo."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README](https://github.com/open-assistant-org/open-assistant), consultados el 1 de enero de 2027.",
          "[Versiones](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3 del 31 de diciembre de 2026.",
          "[Notas de seguridad de sesiones](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — declaración sobre autenticación.",
          "[Guía de proveedores LLM](https://docs.open-assistant.org/integrations/llm-providers/) — proveedores locales y memoria.",
          "[Guía de instalación y actualización](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md).",
          "[Guía de conexión con la plataforma](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md).",
          "[Política de privacidad](https://open-assistant.org/privacy-policy) y [licencia](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Leon AI](/es/power-local-llm/leon-ai-review) — marco de asistente con licencia permisiva.",
          "[Khoj](/es/power-local-llm/khoj-ai-second-brain-review) — segundo cerebro para notas y documentos.",
          "[Odysseus](/es/power-local-llm/odysseus-review) — espacio de IA autoalojado.",
          "[Local AI Directory](/es/directory) — más apps de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "Avis Open Assistant : agent auto-hébergé, mails, fichiers",
    seoTitle: "Avis Open Assistant : agent auto-hébergé, mails, fichiers",
    intro: "Open Assistant est un assistant auto-hébergé qui relie un modèle de langage à vos e-mails, agenda, fichiers, notes et messageries, et y agit depuis un seul conteneur Docker. La dernière version est la [v1.8.3 du 31 décembre 2026](https://github.com/open-assistant-org/open-assistant/releases). Cet avis s’appuie sur le dépôt, la documentation et le site, consultés le 1er janvier 2027.",
    metaDescription: "Open Assistant est un agent auto-hébergé mono-utilisateur qui agit sur vos mails, agenda et fichiers, dans un seul conteneur Docker, avec modèles locaux.",
    twitterDescription: "Open Assistant est un agent auto-hébergé mono-utilisateur qui agit sur vos mails, agenda et fichiers, dans un seul conteneur Docker, avec modèles locaux.",
    audience: "Ceux qui veulent un assistant auto-hébergé pour e-mails, agenda et fichiers et doivent savoir comment le protéger et ce que permet la licence.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant avis",
    targetKeywords: [
      "open assistant avis",
      "open assistant auto-hébergé",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant licence"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Open Assistant agit dans vos e-mails, votre agenda et vos fichiers depuis un seul conteneur Docker sur votre machine ou serveur.** **Il est conçu pour une personne et, selon l’éditeur, fonctionne entièrement hors ligne avec des modèles locaux via Ollama ou vLLM.**",
    quickAnswerTop: {
      fr: {
        question: "Open Assistant fonctionne-t-il avec un modèle local ?",
        answer: "Oui. Open Assistant réunit un agent pour mails et fichiers dans un conteneur Docker que vous hébergez, capable d’utiliser des modèles locaux. Le [guide des fournisseurs](https://docs.open-assistant.org/integrations/llm-providers/) couvre Ollama et vLLM en plus de plusieurs services cloud. Avec un fournisseur cloud, vos requêtes et leur contenu lui sont transmis.",
        bullets: [
          "Un conteneur Docker avec interface web sur le port 8080.",
          "L’éditeur annonce 10 agents intégrés et plus de 165 outils.",
          "On peut aussi lui écrire par WhatsApp et Slack."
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
        label: "Qu’est-ce qu’Open Assistant ?",
        anchor: "what-is-open-assistant"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Open Assistant",
        anchor: "setup"
      },
      {
        label: "Matériel pour les modèles locaux",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions et modèles locaux",
        anchor: "how-it-works"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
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
            text: "Open Assistant est un programme auto-hébergé qui laisse un modèle de langage lire et agir dans vos e-mails, votre agenda, vos fichiers et vos notes."
          },
          {
            type: "plain-terms",
            text: "Vous l’exécutez sur votre machine ou serveur, connectez vos comptes un par un et lui demandez en langage courant."
          }
        ],
        items: [
          "Protection : ajoutez votre propre contrôle d’accès avant que d’autres puissent atteindre le serveur.",
          "Licence : BUSL-1.1, gratuit pour un usage personnel non commercial, la recherche et l’enseignement ; ce n’est pas une licence open source au sens habituel.",
          "Maturité : les métadonnées du paquet le classent en alpha.",
          "Nom : ce n’est pas le projet Open-Assistant de LAION."
        ],
        callouts: [
          {
            type: "note",
            text: "Sources : dépôt, documentation et site, consultés le 1er janvier 2027. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Open Assistant."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Open Assistant",
        content: "**Ce programme détient l’accès à vos comptes : décidez d’abord qui peut l’atteindre.**",
        items: [
          "Le projet précise que [les API de réglages et de navigateur n’ont pas d’authentification propre](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) et demande de ne pas exposer le serveur à internet. Le fichier Compose publie le port 8080.",
          "Le script d’installation propose OpenRouter, Anthropic, Groq, Mistral ou un point d’accès personnalisé et exige une clé API dans tous les cas, y compris personnalisé. Ollama et vLLM se choisissent ensuite dans les réglages.",
          "La transcription des messages vocaux passe par l’[API Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), qui demande une clé OpenAI ou un autre point compatible.",
          "La [passerelle WhatsApp est non officielle](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md) ; le guide avertit que WhatsApp peut bloquer des comptes qui enfreignent ses conditions.",
          "L’usage commercial est exclu par le [fichier de licence](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE) ; le site indique qu’il faut un accord séparé."
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "Qu’est-ce qu’Open Assistant ?",
        content: [
          "**Un agent coordinateur confie votre demande à des agents spécialisés : recherche, communication, rédaction, fichiers, planification et navigation.** Vous pouvez créer des agents, déplacer les outils par glisser-déposer et ajouter des serveurs MCP distants.",
          "Les intégrations citées : Gmail et Outlook, agendas Google et Outlook, OneDrive et Nextcloud, Notion et OneNote, Microsoft To Do, WhatsApp et Slack, Brave Search et un navigateur Playwright. Le tout en Python, FastAPI et SQLite. Un projet plus ancien et distinct de LAION porte le même nom ; son [dépôt](https://github.com/LAION-AI/Open-Assistant) a reçu son dernier envoi en août 2024."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Docker est nécessaire ; il existe un script, une image prête et une compilation depuis les sources.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Script (Linux, macOS)",
            "Comment l’obtenir": "Une commande du [README](https://github.com/open-assistant-org/open-assistant#-quick-start)"
          },
          {
            Option: "Image Docker",
            "Comment l’obtenir": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            Option: "Depuis les sources",
            "Comment l’obtenir": "git clone puis docker-compose up"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            Option: "Documentation",
            "Comment l’obtenir": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité](https://open-assistant.org/privacy-policy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "Sous macOS, le script s’arrête sans Docker. Un terminal est requis, sans installateur de bureau. Le script ne mentionne pas Windows."
      },
      setup: {
        id: "setup",
        title: "Installer Open Assistant",
        numberedItems: [
          "Installer Docker (Docker Desktop sur macOS).",
          "Lancer le script d’installation du [README](https://github.com/open-assistant-org/open-assistant#-quick-start), ou utiliser l’image Docker ou le code source.",
          "Répondre aux questions sur l’URL de l’application et le fournisseur avec sa clé API.",
          "Ouvrir l’interface web sur le port 8080 et, derrière votre propre connexion, aller dans Settings.",
          "Pour un modèle local, choisir Ollama ou vLLM comme fournisseur.",
          "Connecter les comptes un par un, d’abord un compte de test, et sauvegarder `.env` avec le dossier `data/`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Matériel pour les modèles locaux",
        columns: [
          "Taille du modèle",
          "RAM indiquée par le guide"
        ],
        rows: [
          {
            "Taille du modèle": "7–8B",
            "RAM indiquée par le guide": "8 Go minimum"
          },
          {
            "Taille du modèle": "13B",
            "RAM indiquée par le guide": "16 Go minimum"
          },
          {
            "Taille du modèle": "70B",
            "RAM indiquée par le guide": "64 Go minimum"
          }
        ],
        note: "Source : le [guide des fournisseurs](https://docs.open-assistant.org/integrations/llm-providers/) du projet. Ollama utilise le GPU s’il y en a un ; vLLM exige en général un GPU CUDA."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        columns: [
          "Fournisseur",
          "Adresse dans les réglages",
          "Remarques"
        ],
        rows: [
          {
            Fournisseur: "Ollama",
            "Adresse dans les réglages": "`http://localhost:11434/v1`",
            Remarques: "Sans clé API ; CPU ou GPU"
          },
          {
            Fournisseur: "vLLM",
            "Adresse dans les réglages": "`http://localhost:8000/v1`",
            Remarques: "Clé seulement si vLLM a été lancé avec ; le nom du modèle doit correspondre"
          }
        ],
        note: "Selon le guide, Ollama pour démarrer vite, vLLM pour un service GPU plus lourd."
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "Exemples du README :"
        ],
        items: [
          "Retrouve la facture de mars.",
          "Réserve un déjeuner avec Sarah jeudi.",
          "Résume ce qui s’est passé pendant ton sommeil.",
          "**Tâches planifiées.** Les tâches ponctuelles et récurrentes tournent en arrière-plan.",
          "**Nouveau fil.** Tapez `/clear` en changeant de sujet."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Fonctions et modèles locaux",
        content: [
          "**La liste des fonctions vient de l’éditeur.**"
        ],
        items: [
          "**Contrôle des outils.** Chaque outil s’attribue à un agent ou se retire de tous.",
          "**Tâches planifiées.** Tâches ponctuelles et récurrentes en arrière-plan ; un traitement nocturne entretient la mémoire.",
          "**Artefacts.** Pages, tableaux de bord et documents enregistrés en fichiers HTML.",
          "**Modèles locaux.** Le guide donne `http://localhost:11434/v1` pour Ollama et `http://localhost:8000/v1` pour vLLM. Depuis un conteneur, localhost désigne généralement le conteneur ; il faut parfois l’adresse de l’hôte.",
          "**Modèles annexes.** Avec Ollama ou vLLM, les modèles séparés pour médias, tâches et rédaction sont ignorés."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La [politique de confidentialité](https://open-assistant.org/privacy-policy) indique que le logiciel ne collecte pas de données et n’envoie aucune télémétrie au projet.** Elle précise que les données des services Google connectés peuvent être envoyées au fournisseur de modèle choisi.",
          "Selon le README, identifiants et jetons sont chiffrés au repos. Selon la documentation, les connexions enregistrées du navigateur ne sont jamais montrées au modèle.",
          "La version 1.8.3 ajoute une [connexion à Open Assistant Platform](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md), facultative et payante, inactive tant que vous ne saisissez pas de code. Elle n’est que sortante ; modèle, clés et base restent sur votre serveur, mais les messages ouverts sur la plateforme passent par ses serveurs, et les membres de l’équipe autorisés à discuter avec l’assistant peuvent utiliser ses outils."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations du projet, pas un audit. La phrase du README selon laquelle vos données ne quittent jamais votre machine décrit le stockage auto-hébergé ; ce que vous envoyez à un modèle cloud ou à un service connecté en sort."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Exposer le port 8080.** Les notes de sécurité demandent un proxy inverse, un VPN ou une authentification unique devant le serveur.",
          "**Utiliser localhost depuis le conteneur.** Cela désigne en général le conteneur lui-même ; prenez l’adresse de la machine qui héberge le modèle.",
          "**Changer `ENCRYPTION_KEY`.** Selon le guide, les identifiants enregistrés deviennent illisibles et il faut tout reconnecter.",
          "**Attendre des modèles dédiés (worker, média) en local.** Avec Ollama ou vLLM, le modèle principal est utilisé.",
          "**Nom de modèle différent avec vLLM.** Il ne répond que pour le modèle avec lequel il a été lancé."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Pour qui, et pour qui non",
        items: [
          "**Oui :** une personne à l’aise avec Docker, capable de placer une connexion devant.",
          "**Oui :** ceux qui veulent le laisser agir sur e-mails et agenda après un essai avec des comptes limités.",
          "**Non :** les équipes, le README le décrivant pour un seul utilisateur.",
          "**Non :** un usage commercial sans accord séparé.",
          "**Non :** ceux qui cherchent une application de bureau en un double-clic."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "App",
          "Plateformes",
          "Licence",
          "À choisir si"
        ],
        rows: [
          {
            App: "[Leon AI](/fr/power-local-llm/leon-ai-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "À choisir si": "licence permissive voulue"
          },
          {
            App: "[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review)",
            Plateformes: "Mac, Windows, Linux, web",
            Licence: "AGPL-3.0",
            "À choisir si": "notes et documents d’abord"
          },
          {
            App: "[Odysseus](/fr/power-local-llm/odysseus-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "AGPL-3.0",
            "À choisir si": "espace de chat et recherche"
          }
        ],
        note: "Vérifiez licence et plateformes sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Open Assistant est-il gratuit ?",
            a: "Le site annonce zéro frais de plateforme en usage personnel non commercial ; un modèle cloud est facturé par son fournisseur."
          },
          {
            q: "Est-il open source ?",
            a: "Le code est public sous BUSL-1.1. La licence prévoit un passage à GPL-3.0 ou ultérieure après un délai de quatre ans."
          },
          {
            q: "Comment le mettre à jour ?",
            a: "Avec update.sh, qui récupère la nouvelle image et remplace le conteneur en gardant les données montées."
          },
          {
            q: "Existe-t-il une version hébergée ?",
            a: "Oui. L’éditeur exploite Open Assistant Platform avec des assistants gérés et une connexion sortante pour les assistants auto-hébergés ; le site indique 4,99 € par assistant et par mois, TVA comprise."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Open Assistant est un assistant ambitieux, au développement rapide, en un seul conteneur et compatible avec des modèles locaux. La protection de l’accès vous revient : commencez avec des comptes de test et lisez la licence avant tout usage professionnel."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README](https://github.com/open-assistant-org/open-assistant), consultés le 1er janvier 2027.",
          "[Versions](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3 du 31 décembre 2026.",
          "[Notes de sécurité des sessions](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — déclaration sur l’authentification.",
          "[Guide des fournisseurs LLM](https://docs.open-assistant.org/integrations/llm-providers/) — fournisseurs locaux et mémoire.",
          "[Guide d’installation et de mise à jour](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md).",
          "[Guide de connexion à la plateforme](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md).",
          "[Politique de confidentialité](https://open-assistant.org/privacy-policy) et [licence](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Leon AI](/fr/power-local-llm/leon-ai-review) — framework d’assistant sous licence permissive.",
          "[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review) — second cerveau pour notes et documents.",
          "[Odysseus](/fr/power-local-llm/odysseus-review) — espace d’IA auto-hébergé.",
          "[Local AI Directory](/fr/directory) — d’autres applications d’IA locale."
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
    theme: "Local AI Agents & Tool Use",
    title: "Análise do Open Assistant: agente para e-mail e arquivos",
    seoTitle: "Análise do Open Assistant: agente para e-mail e arquivos",
    intro: "O Open Assistant é um assistente auto-hospedado que liga um modelo de linguagem ao seu e-mail, agenda, arquivos, notas e mensageiros, e age neles a partir de um contêiner Docker. A versão mais recente é a [v1.8.3 de 31 de dezembro de 2026](https://github.com/open-assistant-org/open-assistant/releases). Esta análise usa o repositório, a documentação e o site, consultados em 1º de janeiro de 2027.",
    metaDescription: "Open Assistant é um agente auto-hospedado de usuário único que age sobre seu e-mail, agenda e arquivos, em um único contêiner Docker, com modelos locais.",
    twitterDescription: "Open Assistant é um agente auto-hospedado de usuário único que age sobre seu e-mail, agenda e arquivos, em um único contêiner Docker, com modelos locais.",
    audience: "Quem quer um assistente auto-hospedado para e-mail, agenda e arquivos e precisa saber como protegê-lo e o que a licença permite.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant análise",
    targetKeywords: [
      "open assistant análise",
      "open assistant auto-hospedado",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant licença"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Open Assistant trabalha no seu e-mail, agenda e arquivos a partir de um único contêiner Docker na sua máquina ou servidor.** **É feito para uma pessoa e, segundo o criador, pode rodar totalmente offline com modelos locais via Ollama ou vLLM.**",
    quickAnswerTop: {
      pt: {
        question: "O Open Assistant funciona com um modelo local?",
        answer: "Sim. O Open Assistant é um agente para e-mail e arquivos em um só contêiner Docker, hospedado por você, que pode usar modelos locais. O [guia de provedores](https://docs.open-assistant.org/integrations/llm-providers/) inclui Ollama e vLLM, além de vários serviços em nuvem. Com um provedor em nuvem, seus pedidos e o conteúdo vão para ele.",
        bullets: [
          "Um contêiner Docker com interface web na porta 8080.",
          "O criador informa 10 agentes internos e mais de 165 ferramentas.",
          "Também dá para conversar por WhatsApp e Slack."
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
        label: "O que é o Open Assistant?",
        anchor: "what-is-open-assistant"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Open Assistant",
        anchor: "setup"
      },
      {
        label: "Hardware para modelos locais",
        anchor: "hardware"
      },
      {
        label: "Modelos locais compatíveis",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Recursos e modelos locais",
        anchor: "how-it-works"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
        label: "Leituras relacionadas",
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
            text: "O Open Assistant é um programa auto-hospedado que permite a um modelo de linguagem ler e agir no seu e-mail, agenda, arquivos e notas."
          },
          {
            type: "plain-terms",
            text: "Você o executa no seu computador ou servidor, conecta as contas uma a uma e pede em linguagem comum."
          }
        ],
        items: [
          "Proteção: adicione seu próprio login antes que outras pessoas alcancem o servidor.",
          "Licença: BUSL-1.1, grátis para uso pessoal não comercial, pesquisa e ensino; não é uma licença de código aberto no sentido usual.",
          "Maturidade: os metadados do pacote o classificam como alfa.",
          "Nome: não é o projeto Open-Assistant da LAION."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório, na documentação e no site, consultados em 1º de janeiro de 2027. A PromptQuorum não instalou, executou nem mediu o Open Assistant."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Open Assistant",
        content: "**Este programa guarda acesso às suas contas: decida primeiro quem pode alcançá-lo.**",
        items: [
          "O projeto informa que [as APIs de ajustes e de navegador não têm autenticação própria](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) e pede para não expor o servidor à internet. O arquivo Compose publica a porta 8080.",
          "O instalador pergunta por OpenRouter, Anthropic, Groq, Mistral ou um endpoint próprio e exige uma chave de API em todos os casos, inclusive no próprio. Ollama e vLLM são escolhidos depois nos Ajustes.",
          "A transcrição de áudios usa a [API Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), que pede uma chave da OpenAI ou outro endpoint compatível.",
          "A [ponte do WhatsApp não é oficial](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); o guia avisa que o WhatsApp pode bloquear contas que violem os termos.",
          "O uso comercial é vetado pelo [arquivo de licença](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE); segundo o site, exige acordo à parte."
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "O que é o Open Assistant?",
        content: [
          "**Um agente coordenador distribui seu pedido entre agentes especialistas em pesquisa, comunicação, redação, arquivos, planejamento e navegação.** Dá para criar agentes, mover ferramentas arrastando e adicionar servidores MCP remotos.",
          "As integrações citadas incluem Gmail e Outlook, agendas do Google e do Outlook, OneDrive e Nextcloud, Notion e OneNote, Microsoft To Do, WhatsApp e Slack, Brave Search e um navegador Playwright. É feito em Python, FastAPI e SQLite. Há um projeto mais antigo e diferente da LAION com o mesmo nome; o [repositório](https://github.com/LAION-AI/Open-Assistant) dele recebeu o último envio em agosto de 2024."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**Você precisa de Docker; há script de instalação, imagem pronta e compilação do código.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Script (Linux, macOS)",
            "Como obter": "Um comando do [README](https://github.com/open-assistant-org/open-assistant#-quick-start)"
          },
          {
            "Opção": "Imagem Docker",
            "Como obter": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            "Opção": "Do código-fonte",
            "Como obter": "git clone e docker-compose up"
          },
          {
            "Opção": "Site",
            "Como obter": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política de privacidade](https://open-assistant.org/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "No macOS o script para se não houver Docker. É preciso usar o terminal e não há instalador de desktop. O script não cita o Windows."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Open Assistant",
        numberedItems: [
          "Instale o Docker (no macOS, Docker Desktop).",
          "Rode o script do [README](https://github.com/open-assistant-org/open-assistant#-quick-start), ou use a imagem Docker ou o código-fonte.",
          "Responda sobre a URL da aplicação e o provedor com a chave de API.",
          "Abra a interface web na porta 8080 e, atrás do seu próprio login, entre em Settings.",
          "Para um modelo local, escolha Ollama ou vLLM como provedor.",
          "Conecte as contas uma a uma, primeiro uma de teste, e faça backup do `.env` junto com a pasta `data/`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware para modelos locais",
        columns: [
          "Tamanho do modelo",
          "RAM indicada pelo guia"
        ],
        rows: [
          {
            "Tamanho do modelo": "7–8B",
            "RAM indicada pelo guia": "8 GB no mínimo"
          },
          {
            "Tamanho do modelo": "13B",
            "RAM indicada pelo guia": "16 GB no mínimo"
          },
          {
            "Tamanho do modelo": "70B",
            "RAM indicada pelo guia": "64 GB no mínimo"
          }
        ],
        note: "Fonte: o [guia de provedores](https://docs.open-assistant.org/integrations/llm-providers/) do projeto. O Ollama usa GPU quando há; o vLLM costuma exigir uma GPU CUDA."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais compatíveis",
        columns: [
          "Provedor",
          "Endereço nas configurações",
          "Observações"
        ],
        rows: [
          {
            Provedor: "Ollama",
            "Endereço nas configurações": "`http://localhost:11434/v1`",
            "Observações": "Sem chave de API; CPU ou GPU"
          },
          {
            Provedor: "vLLM",
            "Endereço nas configurações": "`http://localhost:8000/v1`",
            "Observações": "Chave só se o vLLM foi iniciado com uma; o nome do modelo precisa bater"
          }
        ],
        note: "Segundo o guia, Ollama para começar rápido e vLLM para servir com GPU em maior escala."
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "Exemplos do README:"
        ],
        items: [
          "Encontre a fatura de março.",
          "Marque um almoço com a Sarah na quinta.",
          "Resuma o que aconteceu enquanto você dormia.",
          "**Tarefas agendadas.** Tarefas avulsas e recorrentes rodam em segundo plano.",
          "**Nova conversa.** Digite `/clear` ao mudar de assunto."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Recursos e modelos locais",
        content: [
          "**A lista de recursos vem do criador.**"
        ],
        items: [
          "**Controle de ferramentas.** Cada ferramenta é atribuída a um agente ou retirada de todos.",
          "**Tarefas agendadas.** Tarefas únicas e recorrentes em segundo plano; uma rotina noturna cuida da memória.",
          "**Artefatos.** Páginas, painéis e documentos ficam salvos como arquivos HTML.",
          "**Modelos locais.** O guia indica `http://localhost:11434/v1` para o Ollama e `http://localhost:8000/v1` para o vLLM. De dentro de um contêiner, localhost costuma ser o próprio contêiner; talvez seja preciso o endereço do host.",
          "**Modelos auxiliares.** Com Ollama ou vLLM, os modelos separados de mídia, tarefas e redação são ignorados."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A [política de privacidade](https://open-assistant.org/privacy-policy) diz que o software não coleta dados nem envia telemetria ao projeto.** Diz também que dados de serviços Google conectados podem ir ao provedor de modelo escolhido.",
          "Segundo o README, credenciais e tokens são criptografados em repouso. Segundo a documentação, os logins de navegador salvos nunca são mostrados ao modelo.",
          "A versão 1.8.3 adiciona uma [conexão com a Open Assistant Platform](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md), opcional e paga, desligada até você digitar um código. Ela só faz conexões de saída; modelo, chaves e banco ficam no seu servidor, mas mensagens abertas na plataforma passam pelos servidores dela, e membros da equipe que possam conversar com o assistente podem usar suas ferramentas."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do projeto, não auditoria. A frase do README de que seus dados nunca saem da sua máquina descreve o armazenamento próprio; o que você envia a um modelo em nuvem ou a um serviço conectado sai dela."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Publicar a porta 8080.** As notas de segurança pedem proxy reverso, VPN ou login único na frente do servidor.",
          "**Usar localhost de dentro do contêiner.** Normalmente aponta para o próprio contêiner; use o endereço da máquina que roda o modelo.",
          "**Mudar a `ENCRYPTION_KEY`.** Segundo o guia, as credenciais salvas deixam de ser lidas e é preciso reconectar tudo.",
          "**Esperar modelos separados (worker, mídia) no local.** Com Ollama ou vLLM usa-se o modelo principal.",
          "**Nome de modelo diferente no vLLM.** Ele só responde pelo modelo com que foi iniciado."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Para quem serve e para quem não",
        items: [
          "**Serve:** uma pessoa à vontade com Docker que consiga colocar um login na frente.",
          "**Serve:** quem quer que ele aja em e-mail e agenda e testa antes com contas limitadas.",
          "**Não:** equipes, pois o README o descreve como de usuário único.",
          "**Não:** uso comercial sem acordo à parte.",
          "**Não:** quem procura um app de desktop de dois cliques."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Escolha se"
        ],
        rows: [
          {
            App: "[Leon AI](/pt/power-local-llm/leon-ai-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Escolha se": "quer licença permissiva"
          },
          {
            App: "[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review)",
            Plataformas: "Mac, Windows, Linux, web",
            "Licença": "AGPL-3.0",
            "Escolha se": "notas e documentos pesam"
          },
          {
            App: "[Odysseus](/pt/power-local-llm/odysseus-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "AGPL-3.0",
            "Escolha se": "quer chat e pesquisa"
          }
        ],
        note: "Confira licença e plataformas na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Open Assistant é grátis?",
            a: "O site informa zero taxa de plataforma no uso pessoal não comercial; um modelo em nuvem é cobrado pelo provedor."
          },
          {
            q: "É código aberto?",
            a: "O código é público sob BUSL-1.1. A licença diz que passa a GPL-3.0 ou posterior após quatro anos."
          },
          {
            q: "Como atualizar?",
            a: "Com update.sh, que baixa a nova imagem e troca o contêiner mantendo os dados montados."
          },
          {
            q: "Existe versão hospedada?",
            a: "Sim. O criador oferece a Open Assistant Platform com assistentes gerenciados e uma conexão de saída para os auto-hospedados; o site informa 4,99 € por assistente por mês, com IVA incluído."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Open Assistant é um assistente ambicioso, de desenvolvimento rápido, em um único contêiner e compatível com modelos locais. Proteger o acesso é tarefa sua: comece com contas de teste e leia a licença antes de usar no trabalho."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README](https://github.com/open-assistant-org/open-assistant), consultados em 1º de janeiro de 2027.",
          "[Versões](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3 de 31 de dezembro de 2026.",
          "[Notas de segurança de sessões](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — declaração sobre autenticação.",
          "[Guia de provedores de LLM](https://docs.open-assistant.org/integrations/llm-providers/) — provedores locais e memória.",
          "[Guia de instalação e atualização](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md).",
          "[Guia de conexão com a plataforma](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md).",
          "[Política de privacidade](https://open-assistant.org/privacy-policy) e [licença](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Leon AI](/pt/power-local-llm/leon-ai-review) — framework de assistente com licença permissiva.",
          "[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review) — segundo cérebro para notas e documentos.",
          "[Odysseus](/pt/power-local-llm/odysseus-review) — workspace de IA auto-hospedado.",
          "[Local AI Directory](/pt/directory) — mais apps de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "Open Assistantレビュー：自前AI秘書",
    seoTitle: "Open Assistantレビュー：自前AI秘書",
    intro: "Open Assistantは自前ホスト型のアシスタントです。言語モデルをメール、カレンダー、ファイル、ノート、メッセージングにつなぎ、1つのDockerコンテナから操作します。最新版は[2026年12月31日のv1.8.3](https://github.com/open-assistant-org/open-assistant/releases)です。このレビューはリポジトリ、ドキュメント、ウェブサイト（2027年1月1日確認）に基づきます。",
    metaDescription: "Open Assistantは、メール、カレンダー、ファイルを扱える1ユーザー向けの自前運用エージェントで、1つのDockerコンテナで動き、ローカルモデルも使えます。",
    twitterDescription: "Open Assistantは、メール、カレンダー、ファイルを扱える1ユーザー向けの自前運用エージェントで、1つのDockerコンテナで動き、ローカルモデルも使えます。",
    audience: "メールや予定、ファイルを扱うセルフホスト型アシスタントを検討し、保護方法とライセンスを知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant レビュー",
    targetKeywords: [
      "open assistant レビュー",
      "open assistant セルフホスト",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant ライセンス"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Open Assistantは、自分のPCやサーバーの1つのDockerコンテナから、メール、カレンダー、ファイルを操作します。** **1人用で、開発元によるとOllamaやvLLMのローカルモデルで完全にオフラインでも動かせます。**",
    quickAnswerTop: {
      ja: {
        question: "Open Assistantはローカルモデルで動きますか？",
        answer: "はい。Open Assistantは、自分でホストするDockerコンテナ1つで動くメール・ファイル向けエージェントで、ローカルモデルも使えます。[プロバイダーガイド](https://docs.open-assistant.org/integrations/llm-providers/)には複数のクラウドサービスに加え、OllamaとvLLMが載っています。クラウドを使う場合、依頼とその内容は事業者に送られます。",
        bullets: [
          "ポート8080のWeb画面を持つDockerコンテナ1つ。",
          "開発側は内蔵エージェント10種と165超のツールを掲げています。",
          "WhatsAppやSlackからも話しかけられます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる答え",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Open Assistantとは",
        anchor: "what-is-open-assistant"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Open Assistantの導入手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデルに必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "対応するローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "機能とローカルモデル",
        anchor: "how-it-works"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人、向かない人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替",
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
            text: "Open Assistantは、言語モデルがメール、カレンダー、ファイル、ノートを読み取り操作できるようにするセルフホスト型ソフトです。"
          },
          {
            type: "plain-terms",
            text: "自分のPCかサーバーで動かし、アカウントを1つずつ接続して、普段の言葉で依頼します。"
          }
        ],
        items: [
          "保護：他人が届く場所に置く前に、自分で認証の層を追加してください。",
          "ライセンス：BUSL-1.1。個人の非商用、研究、教育は無料で、一般的な意味のオープンソースではありません。",
          "成熟度：パッケージ情報ではアルファ版の扱いです。",
          "名称：LAIONのOpen-Assistantとは別物です。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、ドキュメント、ウェブサイトに基づきます（2027年1月1日確認）。PromptQuorumはOpen Assistantをインストールも実行も計測もしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に確認すること",
        content: "**このソフトはアカウントへの権限を持ちます。まず誰がアクセスできるかを決めてください。**",
        items: [
          "開発側は[設定APIとブラウザーAPIに独自の認証がない](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)と明記し、インターネットに公開しないよう求めています。Composeファイルはポート8080を公開します。",
          "インストールスクリプトはOpenRouter、Anthropic、Groq、Mistral、独自エンドポイントから選ばせ、独自の場合でもAPIキーを必須にします。OllamaとvLLMは導入後に設定画面で選びます。",
          "音声メモの文字起こしは[Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md)を使い、OpenAIキーか互換エンドポイントが必要です。",
          "[WhatsApp連携は非公式](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)です。規約違反でアカウントが停止される可能性があるとガイドが警告しています。",
          "商用利用は[ライセンス](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)で認められていません。サイトによると別契約が必要です。"
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "Open Assistantとは",
        content: [
          "**コーディネーターが依頼を、調査、連絡、執筆、ファイル、計画、ブラウジングの専門エージェントに振り分けます。** 独自エージェントの作成、ドラッグ操作でのツール割り当て、リモートMCPサーバーの追加ができます。",
          "連携先はGmailとOutlook、GoogleとOutlookの予定表、OneDriveとNextcloud、NotionとOneNote、Microsoft To Do、WhatsAppとSlack、Brave Search、Playwrightブラウザーなどです。Python、FastAPI、SQLiteで作られています。LAIONの同名プロジェクトは別物で、その[リポジトリ](https://github.com/LAION-AI/Open-Assistant)の最終プッシュは2024年8月です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Dockerが必要です。スクリプト、配布イメージ、ソースからの構築が選べます。**"
        ],
        columns: [
          "方法",
          "入手手順"
        ],
        rows: [
          {
            "方法": "スクリプト(Linux/macOS)",
            "入手手順": "[README](https://github.com/open-assistant-org/open-assistant#-quick-start)の1コマンド"
          },
          {
            "方法": "Dockerイメージ",
            "入手手順": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            "方法": "ソースから構築",
            "入手手順": "git clone後にdocker-compose up"
          },
          {
            "方法": "公式サイト",
            "入手手順": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            "方法": "ドキュメント",
            "入手手順": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            "方法": "プライバシー",
            "入手手順": "[プライバシーポリシー](https://open-assistant.org/privacy-policy)"
          },
          {
            "方法": "ソースコード",
            "入手手順": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "macOSではDockerがないとスクリプトが停止します。ターミナル操作が必要で、デスクトップ用インストーラーはありません。スクリプトにWindowsの記載はありません。"
      },
      setup: {
        id: "setup",
        title: "Open Assistantの導入手順",
        numberedItems: [
          "Dockerを入れます（macOSはDocker Desktop）。",
          "[README](https://github.com/open-assistant-org/open-assistant#-quick-start)のインストールスクリプトを実行するか、Dockerイメージやソースから起動します。",
          "アプリのURLと、モデル提供元およびそのAPIキーを入力します。",
          "ポート8080のWeb画面を開き、自分の認証の後ろでSettingsに進みます。",
          "ローカルモデルを使う場合は提供元をOllamaかvLLMにします。",
          "アカウントは1つずつ、まずテスト用から接続し、`.env`と`data/`フォルダをまとめてバックアップします。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ローカルモデルに必要なハードウェア",
        columns: [
          "モデルの規模",
          "ガイドが示すRAM"
        ],
        rows: [
          {
            "モデルの規模": "7〜8B",
            "ガイドが示すRAM": "8 GB以上"
          },
          {
            "モデルの規模": "13B",
            "ガイドが示すRAM": "16 GB以上"
          },
          {
            "モデルの規模": "70B",
            "ガイドが示すRAM": "64 GB以上"
          }
        ],
        note: "出典：プロジェクトの[プロバイダーガイド](https://docs.open-assistant.org/integrations/llm-providers/)。OllamaはGPUがあれば使います。vLLMは通常CUDA対応GPUが必要です。"
      },
      localModels: {
        id: "local-models",
        title: "対応するローカルモデル",
        columns: [
          "提供元",
          "設定するアドレス",
          "備考"
        ],
        rows: [
          {
            "提供元": "Ollama",
            "設定するアドレス": "`http://localhost:11434/v1`",
            "備考": "APIキー不要。CPUまたはGPU"
          },
          {
            "提供元": "vLLM",
            "設定するアドレス": "`http://localhost:8000/v1`",
            "備考": "キー指定で起動した場合のみ必要。モデル名を一致させる"
          }
        ],
        note: "ガイドは、手軽さならOllama、GPUでの本格運用ならvLLMとしています。"
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: [
          "READMEの例："
        ],
        items: [
          "「3月の請求書を探して」",
          "「木曜にサラとのランチを予約して」",
          "「寝ている間に起きたことをまとめて」",
          "**定期タスク。** 一度きりや繰り返しのタスクは裏で実行されます。",
          "**話題の切り替え。** 話題を変えるときは`/clear`と入力します。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "機能とローカルモデル",
        content: [
          "**機能一覧は開発元の説明です。**"
        ],
        items: [
          "**ツール管理。** ツールごとにエージェントへの割り当てや解除ができます。",
          "**予約タスク。** 単発と定期の作業が裏で動き、夜間処理が記憶を整えます。",
          "**成果物。** Webページ、ダッシュボード、文書をHTMLとして保存します。",
          "**ローカルモデル。** Ollamaは`http://localhost:11434/v1`、vLLMは`http://localhost:8000/v1`が案内されています。コンテナ内のlocalhostは通常コンテナ自身を指すため、ホストのアドレスが必要な場合があります。",
          "**補助モデル。** OllamaやvLLMでは、メディア・作業・執筆用の別モデル設定は無視されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーポリシー](https://open-assistant.org/privacy-policy)は、ソフト自体はデータを収集せず、プロジェクトへのテレメトリもないとしています。** 一方、接続したGoogleサービスのデータは選んだモデル事業者へ送られる場合があると記しています。",
          "READMEによると認証情報とトークンは暗号化して保存されます。ドキュメントによると、保存したブラウザーのログイン情報はモデルに表示されません。",
          "バージョン1.8.3で、任意で有料の[Open Assistant Platformへの接続](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md)が加わりました。コードを入力するまで無効です。接続は外向きのみで、モデル、キー、データベースは自分のサーバーに残ります。ただしプラットフォームで開いたメッセージはそのサーバーを経由し、アシスタントとチャットできるチームのメンバーはそのツールを使えます。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはプロジェクト側の説明で、監査結果ではありません。READMEの「データは端末から出ない」という表現は自前運用の保存先を指します。クラウドモデルや接続サービスに送る内容は端末の外に出ます。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ポート8080を公開する。** セキュリティ説明は、リバースプロキシ、VPN、SSOの内側に置くよう求めています。",
          "**コンテナ内からlocalhostを使う。** 多くの場合コンテナ自身を指すので、モデルを動かすホストのアドレスを使います。",
          "**`ENCRYPTION_KEY`を変える。** 保存した認証情報が読めなくなり、すべて再接続が必要だとガイドは述べています。",
          "**ローカルで別のworkerやmediaモデルを期待する。** OllamaやvLLMではメインモデルが使われます。",
          "**vLLMのモデル名が不一致。** 起動時のモデルにしか応答しません。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "向いている人、向かない人",
        items: [
          "**向く：** Dockerに慣れていて、手前に認証を置ける個人。",
          "**向く：** 権限を絞ったアカウントで試してから、メールや予定を任せたい人。",
          "**向かない：** READMEが1人用と説明しているため、チーム利用。",
          "**向かない：** 別契約のない商用利用。",
          "**向かない：** ダブルクリックで使うデスクトップアプリを求める人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "選ぶ場面"
        ],
        rows: [
          {
            "アプリ": "[Leon AI](/ja/power-local-llm/leon-ai-review)",
            "対応環境": "Mac・Windows・Linux",
            "ライセンス": "MIT",
            "選ぶ場面": "緩いライセンスが必要"
          },
          {
            "アプリ": "[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)",
            "対応環境": "Mac・Windows・Linux・Web",
            "ライセンス": "AGPL-3.0",
            "選ぶ場面": "ノートと文書が中心"
          },
          {
            "アプリ": "[Odysseus](/ja/power-local-llm/odysseus-review)",
            "対応環境": "Mac・Windows・Linux",
            "ライセンス": "AGPL-3.0",
            "選ぶ場面": "チャットと調査の場が必要"
          }
        ],
        note: "ライセンスと対応環境は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Open Assistantは無料ですか？",
            a: "サイトは個人の非商用利用にプラットフォーム料金はないとしています。クラウドモデルは事業者の請求です。"
          },
          {
            q: "オープンソースですか？",
            a: "コードはBUSL-1.1で公開されています。ライセンスは4年の期限後にGPL-3.0以降へ移ると定めています。"
          },
          {
            q: "更新方法は？",
            a: "update.shが新しいイメージを取得してコンテナを入れ替え、マウントしたデータは残ります。"
          },
          {
            q: "ホスティング版はありますか？",
            a: "あります。開発元はOpen Assistant Platformを運営し、マネージド型と、自前ホストを外向き接続でつなぐ方式を提供しています。ウェブサイトの表示はアシスタント1つにつき月€4.99（税込）です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Open Assistantは開発が速く、ローカルモデルにも対応する意欲的な1コンテナ型アシスタントです。アクセス保護は利用者の責任です。テスト用アカウントで始め、業務利用の前にライセンスを読んでください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[リポジトリとREADME](https://github.com/open-assistant-org/open-assistant)（2027年1月1日確認）",
          "[リリース](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3（2026年12月31日）",
          "[セッションのセキュリティ説明](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — 認証に関する記述",
          "[LLMプロバイダーの手引き](https://docs.open-assistant.org/integrations/llm-providers/) — ローカル環境とメモリの目安",
          "[インストール・更新ガイド](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md)",
          "[プラットフォーム接続ガイド](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md)",
          "[プライバシーポリシー](https://open-assistant.org/privacy-policy)と[ライセンス](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Leon AI](/ja/power-local-llm/leon-ai-review) — 緩いライセンスのアシスタント基盤。",
          "[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review) — ノートと文書の第二の脳。",
          "[Odysseus](/ja/power-local-llm/odysseus-review) — セルフホストのAIワークスペース。",
          "[Local AI Directory](/ja/directory) — ほかのローカルAIアプリ。"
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
    theme: "Local AI Agents & Tool Use",
    title: "Open Assistant 评测：自托管邮件代理",
    seoTitle: "Open Assistant 评测：自托管邮件代理",
    intro: "Open Assistant 是一款自托管助手，把语言模型接到邮件、日历、文件、笔记和即时通讯上，并在一个 Docker 容器中代你操作。最新版本是 [2026 年 12 月 31 日的 v1.8.3](https://github.com/open-assistant-org/open-assistant/releases)。本评测依据仓库、文档和网站，2027 年 1 月 1 日查阅。",
    metaDescription: "Open Assistant 是单用户自托管代理，可处理你的邮件、日历和文件，在一个 Docker 容器中运行，据开发方称可用本地模型离线工作。",
    twitterDescription: "Open Assistant 是单用户自托管代理，可处理你的邮件、日历和文件，在一个 Docker 容器中运行，据开发方称可用本地模型离线工作。",
    audience: "想用自托管助手处理邮件、日历和文件，并需要了解如何加以保护、哪些模型可本地运行的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant 评测",
    targetKeywords: [
      "open assistant 评测",
      "open assistant 自托管",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant 许可证"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Open Assistant 在你自己的电脑或服务器上，从一个 Docker 容器中处理你的邮件、日历和文件。** **它为单人使用而设计，据开发方称，可通过 Ollama 或 vLLM 用本地模型完全离线运行。**",
    quickAnswerTop: {
      zh: {
        question: "Open Assistant 能用本地模型吗？",
        answer: "可以。Open Assistant 是装在一个自托管 Docker 容器里的邮件与文件代理，可使用本地模型。[模型提供方指南](https://docs.open-assistant.org/integrations/llm-providers/)除多家云服务外还包括 Ollama 和 vLLM。使用云端提供方时，请求及其内容会发送给对方。",
        bullets: [
          "单个 Docker 容器，Web 界面在 8080 端口。",
          "开发方称内置 10 个代理、超过 165 个工具。",
          "也可以通过 WhatsApp 和 Slack 向它发消息。"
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
        label: "Open Assistant 是什么？",
        anchor: "what-is-open-assistant"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Open Assistant 安装步骤",
        anchor: "setup"
      },
      {
        label: "本地模型所需硬件",
        anchor: "hardware"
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
        label: "功能与本地模型",
        anchor: "how-it-works"
      },
      {
        label: "数据去向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合与不适合的人",
        anchor: "who-should-use"
      },
      {
        label: "同类与替代",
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
            text: "Open Assistant 是一款自托管程序，让语言模型读取并操作你的邮件、日历、文件和笔记。"
          },
          {
            type: "plain-terms",
            text: "在自己的电脑或服务器上运行，逐个连接账号，用日常语言下达任务。"
          }
        ],
        items: [
          "防护：在他人能访问到服务器之前，自行加一层登录验证。",
          "许可：BUSL-1.1，个人非商业、研究和教育用途免费，并非通常意义上的开源许可。",
          "成熟度：软件包信息将项目标为 Alpha 阶段。",
          "名称：它与 LAION 的 Open-Assistant 不是同一项目。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据仓库、文档和网站，2027 年 1 月 1 日查阅。PromptQuorum 未安装、运行或测量过 Open Assistant。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        content: "**这个程序掌握你账号的访问权限，先决定谁能连到它。**",
        items: [
          "项目写明[设置接口和浏览器接口没有自带身份验证](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)，并要求不要把服务器暴露在公网。Compose 文件会发布 8080 端口。",
          "安装脚本让你选择 OpenRouter、Anthropic、Groq、Mistral 或自定义端点，任何一种都要求填写 API 密钥，自定义端点也不例外。Ollama 和 vLLM 需安装后在设置中选择。",
          "语音消息转写使用 [Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md)，需要 OpenAI 密钥或兼容端点。",
          "[WhatsApp 桥接并非官方接口](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)，指南提醒违反其条款的账号可能被封。",
          "[许可证文件](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)不允许商业使用；官网称商用需另行签约。"
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "Open Assistant 是什么？",
        content: [
          "**协调代理会把你的请求分派给研究、沟通、写作、文件、规划和浏览等专门代理。** 你可以创建代理、拖拽分配工具，并添加远程 MCP 服务器。",
          "项目列出的集成包括 Gmail 和 Outlook、Google 与 Outlook 日历、OneDrive 和 Nextcloud、Notion 和 OneNote、Microsoft To Do、WhatsApp 和 Slack、Brave Search 以及 Playwright 浏览器。技术栈为 Python、FastAPI 和 SQLite。LAION 另有一个更早的同名项目，其[仓库](https://github.com/LAION-AI/Open-Assistant)最后一次推送是在 2024 年 8 月。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**需要 Docker；提供安装脚本、现成镜像和源码构建三种方式。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "安装脚本(Linux/macOS)",
            "获取方法": "[README](https://github.com/open-assistant-org/open-assistant#-quick-start) 中的一条命令"
          },
          {
            "方式": "Docker 镜像",
            "获取方法": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            "方式": "源码构建",
            "获取方法": "git clone 后执行 docker-compose up"
          },
          {
            "方式": "官网",
            "获取方法": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            "方式": "文档",
            "获取方法": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            "方式": "隐私政策",
            "获取方法": "[隐私政策](https://open-assistant.org/privacy-policy)"
          },
          {
            "方式": "源代码",
            "获取方法": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "在 macOS 上若没有 Docker，脚本会退出。需要使用终端，没有桌面安装包。脚本未提及 Windows。"
      },
      setup: {
        id: "setup",
        title: "Open Assistant 安装步骤",
        numberedItems: [
          "安装 Docker（macOS 用 Docker Desktop）。",
          "运行 [README](https://github.com/open-assistant-org/open-assistant#-quick-start) 中的安装脚本，或使用 Docker 镜像、源码构建。",
          "按提示填写应用 URL 以及模型提供方和 API 密钥。",
          "打开 8080 端口的网页界面，并在你自己的登录保护后进入 Settings。",
          "使用本地模型时，把提供方设为 Ollama 或 vLLM。",
          "逐个连接账户，先用测试账户，并把 `.env` 和 `data/` 文件夹一起备份。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "本地模型所需硬件",
        columns: [
          "模型规模",
          "指南给出的内存"
        ],
        rows: [
          {
            "模型规模": "7–8B",
            "指南给出的内存": "至少 8 GB"
          },
          {
            "模型规模": "13B",
            "指南给出的内存": "至少 16 GB"
          },
          {
            "模型规模": "70B",
            "指南给出的内存": "至少 64 GB"
          }
        ],
        note: "来源：项目的[提供方指南](https://docs.open-assistant.org/integrations/llm-providers/)。有 GPU 时 Ollama 会使用它；vLLM 通常需要 CUDA GPU。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "提供方",
          "设置中的地址",
          "说明"
        ],
        rows: [
          {
            "提供方": "Ollama",
            "设置中的地址": "`http://localhost:11434/v1`",
            "说明": "无需 API 密钥；CPU 或 GPU"
          },
          {
            "提供方": "vLLM",
            "设置中的地址": "`http://localhost:8000/v1`",
            "说明": "仅当 vLLM 启动时设了密钥才需要；模型名须一致"
          }
        ],
        note: "指南建议：想快速上手用 Ollama，GPU 上的较大规模服务用 vLLM。"
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "README 中的例子："
        ],
        items: [
          "“找出三月份的那张发票。”",
          "“周四帮我约 Sarah 吃午饭。”",
          "“总结我睡觉时发生了什么。”",
          "**定时任务。** 一次性和周期性任务在后台运行。",
          "**新对话。** 换话题时输入 `/clear`。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "功能与本地模型",
        content: [
          "**功能列表来自开发方。**"
        ],
        items: [
          "**工具控制。** 每个工具可分配给某个代理，或从全部代理中移除。",
          "**定时任务。** 一次性和周期任务在后台运行，夜间任务维护记忆。",
          "**成果文件。** 网页、仪表盘和文档保存为 HTML 文件。",
          "**本地模型。** 指南给出 Ollama 的 `http://localhost:11434/v1` 和 vLLM 的 `http://localhost:8000/v1`。容器内的 localhost 通常指容器本身，可能需要填写宿主机地址。",
          "**辅助模型。** 使用 Ollama 或 vLLM 时，单独的媒体、后台和写作模型设置会被忽略。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据去向与隐私",
        content: [
          "**[隐私政策](https://open-assistant.org/privacy-policy)称软件本身不收集数据，也不向项目发送遥测。** 同时写明，已连接的 Google 服务数据可能发送给你选择的模型提供方。",
          "README 称凭据和令牌加密存储。文档称保存的浏览器登录信息不会展示给模型。",
          "1.8.3 版新增可选且收费的 [Open Assistant Platform 连接](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md)，输入代码前保持关闭。它只发起对外连接，模型、密钥和数据库仍在你的服务器上；但在平台上打开的消息会经过其服务器，能与助手对话的团队成员也能使用它拥有的工具。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为项目方声明，并非审计结论。README 中“数据从不离开你的机器”指的是自托管存储；发送给云端模型或已连接服务的内容会离开本机。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**公开 8080 端口。** 安全说明要求把服务器放在反向代理、VPN 或单点登录之后。",
          "**在容器内使用 localhost。** 它通常指容器本身，应使用运行模型的主机地址。",
          "**更改 `ENCRYPTION_KEY`。** 指南称已保存的凭据将无法读取，需要全部重新连接。",
          "**指望本地模式使用单独的 worker 或 media 模型。** 使用 Ollama 或 vLLM 时只用主模型。",
          "**vLLM 模型名不一致。** 它只响应启动时指定的模型。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "适合与不适合的人",
        items: [
          "**适合：** 熟悉 Docker、能在前面加登录验证的个人。",
          "**适合：** 愿意先用权限受限的账号试用，再让它处理邮件和日程的人。",
          "**不适合：** 团队，README 说明它为单用户设计。",
          "**不适合：** 未另行签约的商业使用。",
          "**不适合：** 想要双击即用桌面应用的人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代",
        columns: [
          "应用",
          "平台",
          "许可证",
          "适用场景"
        ],
        rows: [
          {
            "应用": "[Leon AI](/zh/power-local-llm/leon-ai-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "MIT",
            "适用场景": "需要宽松许可"
          },
          {
            "应用": "[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)",
            "平台": "Mac、Windows、Linux、网页",
            "许可证": "AGPL-3.0",
            "适用场景": "以笔记和文档为主"
          },
          {
            "应用": "[Odysseus](/zh/power-local-llm/odysseus-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "AGPL-3.0",
            "适用场景": "需要聊天与研究空间"
          }
        ],
        note: "请在各项目页面核对许可和支持平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Open Assistant 免费吗？",
            a: "官网称个人非商业使用不收平台费；云端模型费用由提供方收取。"
          },
          {
            q: "它是开源的吗？",
            a: "代码以 BUSL-1.1 公开。许可证规定四年期限后转为 GPL-3.0 或更高版本。"
          },
          {
            q: "如何更新？",
            a: "运行 update.sh，它会拉取新镜像并替换容器，挂载的数据保留。"
          },
          {
            q: "有托管版吗？",
            a: "有。开发方运营 Open Assistant Platform，提供托管助手，也支持自托管实例通过对外连接接入；网站标价为每个助手每月 4.99 欧元（含增值税）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Open Assistant 是一款开发节奏快、支持本地模型的单容器助手。访问防护要靠你自己：先用测试账号，工作中使用前务必阅读许可证。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[仓库和 README](https://github.com/open-assistant-org/open-assistant)，2027 年 1 月 1 日查阅。",
          "[发布记录](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3，2026 年 12 月 31 日。",
          "[会话安全说明](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — 关于身份验证的声明。",
          "[LLM 提供方指南](https://docs.open-assistant.org/integrations/llm-providers/) — 本地提供方和内存参考。",
          "[安装与更新指南](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md)。",
          "[平台连接指南](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md)。",
          "[隐私政策](https://open-assistant.org/privacy-policy)和[许可证](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Leon AI](/zh/power-local-llm/leon-ai-review) — 宽松许可的助手框架。",
          "[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review) — 面向笔记与文档的第二大脑。",
          "[Odysseus](/zh/power-local-llm/odysseus-review) — 自托管 AI 工作区。",
          "[Local AI Directory](/zh/directory) — 更多本地 AI 应用。"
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة Open Assistant: وكيل ذاتي للبريد والملفات",
    seoTitle: "مراجعة Open Assistant: وكيل ذاتي للبريد والملفات",
    intro: "Open Assistant مساعد تستضيفه بنفسك يربط نموذجا لغويا ببريدك وتقويمك وملفاتك وملاحظاتك وتطبيقات المراسلة، ويتصرف فيها من حاوية Docker واحدة. أحدث إصدار هو [v1.8.3 بتاريخ 31 ديسمبر 2026](https://github.com/open-assistant-org/open-assistant/releases). تعتمد هذه المراجعة على المستودع والتوثيق والموقع، وقد رُوجعت في 1 يناير 2027.",
    metaDescription: "Open Assistant وكيل ذاتي الاستضافة لمستخدم واحد يعمل على بريدك وتقويمك وملفاتك داخل حاوية Docker واحدة، ويدعم النماذج المحلية.",
    twitterDescription: "Open Assistant وكيل ذاتي الاستضافة لمستخدم واحد يعمل على بريدك وتقويمك وملفاتك داخل حاوية Docker واحدة، ويدعم النماذج المحلية.",
    audience: "من يريد مساعدًا ذاتي الاستضافة للبريد والتقويم والملفات ويحتاج إلى معرفة كيفية حمايته وما يسمح به الترخيص.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Open Assistant",
    targetKeywords: [
      "مراجعة open assistant",
      "open assistant استضافة ذاتية",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "ترخيص open assistant"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يعمل Open Assistant على بريدك وتقويمك وملفاتك من حاوية Docker واحدة على جهازك أو خادمك.** **وهو مصمم لشخص واحد، ويمكنه بحسب المطوّر العمل دون اتصال تماما بنماذج محلية عبر Ollama أو vLLM.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Open Assistant مع نموذج محلي؟",
        answer: "نعم. Open Assistant وكيل للبريد والملفات في حاوية Docker واحدة تستضيفها بنفسك ويمكنه استخدام النماذج المحلية. يشمل [دليل مزودي النماذج](https://docs.open-assistant.org/integrations/llm-providers/) كلًا من Ollama وvLLM إضافة إلى عدة خدمات سحابية. مع مزود سحابي تُرسل طلباتك ومحتواها إليه.",
        bullets: [
          "حاوية Docker واحدة بواجهة ويب على المنفذ 8080.",
          "يذكر المطوّر 10 وكلاء مدمجين وأكثر من 165 أداة.",
          "يمكن مراسلته أيضًا عبر WhatsApp وSlack."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Open Assistant؟",
        anchor: "what-is-open-assistant"
      },
      {
        label: "طريقة الحصول",
        anchor: "get-it"
      },
      {
        label: "إعداد Open Assistant",
        anchor: "setup"
      },
      {
        label: "العتاد للنماذج المحلية",
        anchor: "hardware"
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
        label: "الميزات والنماذج المحلية",
        anchor: "how-it-works"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
        label: "الحكم",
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
            text: "Open Assistant برنامج ذاتي الاستضافة يتيح لنموذج لغوي القراءة والتصرف في بريدك وتقويمك وملفاتك وملاحظاتك."
          },
          {
            type: "plain-terms",
            text: "تشغّله على جهازك أو خادمك، وتربط حساباتك واحدًا تلو الآخر، ثم تطلب منه بلغة عادية."
          }
        ],
        items: [
          "الحماية: أضف طبقة تسجيل دخول خاصة بك قبل أن يصل غيرك إلى الخادم.",
          "الترخيص: BUSL-1.1، مجاني للاستخدام الشخصي غير التجاري والبحث والتعليم، وليس ترخيصًا مفتوح المصدر بالمعنى المعتاد.",
          "النضج: تصنّفه بيانات الحزمة كإصدار ألفا.",
          "الاسم: ليس مشروع Open-Assistant التابع لـ LAION."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادا إلى المستودع والتوثيق والموقع، بتاريخ 1 يناير 2027. لم تثبّت PromptQuorum تطبيق Open Assistant ولم تشغّله ولم تقسه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Open Assistant",
        content: "**يحتفظ هذا البرنامج بصلاحية الوصول إلى حساباتك، فقرّر أولًا من يستطيع الوصول إليه.**",
        items: [
          "يذكر المشروع أن [واجهتي الإعدادات والمتصفح بلا مصادقة خاصة](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) ويطلب عدم كشف الخادم للإنترنت. ينشر ملف Compose المنفذ 8080.",
          "يطلب سكربت التثبيت اختيار OpenRouter أو Anthropic أو Groq أو Mistral أو نقطة وصول مخصصة، ويشترط مفتاح API في كل الحالات حتى المخصصة. يُختار Ollama وvLLM لاحقًا من الإعدادات.",
          "يستخدم تحويل الرسائل الصوتية إلى نص [واجهة Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md) التي تتطلب مفتاح OpenAI أو نقطة وصول متوافقة.",
          "[جسر WhatsApp غير رسمي](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)، ويحذّر الدليل من أن WhatsApp قد يحظر الحسابات المخالفة لشروطه.",
          "يستبعد [ملف الترخيص](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE) الاستخدام التجاري، ويقول الموقع إنه يتطلب اتفاقًا منفصلًا."
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "ما هو Open Assistant؟",
        content: [
          "**يوزّع وكيل منسّق طلبك على وكلاء متخصصين في البحث والتواصل والكتابة والملفات والتخطيط والتصفح.** يمكنك إنشاء وكلاء ونقل الأدوات بالسحب والإفلات وإضافة خوادم MCP بعيدة.",
          "تشمل التكاملات المذكورة Gmail وOutlook وتقويمي Google وOutlook وOneDrive وNextcloud وNotion وOneNote وMicrosoft To Do وWhatsApp وSlack وBrave Search ومتصفح Playwright. مبني بلغة Python مع FastAPI وSQLite. ثمة مشروع أقدم ومختلف لـ LAION بالاسم نفسه، وكان آخر دفع إلى [مستودعه](https://github.com/LAION-AI/Open-Assistant) في أغسطس 2024."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول",
        content: [
          "**تحتاج إلى Docker، وتتوفر سكربت تثبيت وصورة جاهزة وبناء من المصدر.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "سكربت (Linux وmacOS)",
            "طريقة الحصول": "أمر واحد من [README](https://github.com/open-assistant-org/open-assistant#-quick-start)"
          },
          {
            "الخيار": "صورة Docker",
            "طريقة الحصول": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            "الخيار": "من المصدر",
            "طريقة الحصول": "git clone ثم docker-compose up"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            "الخيار": "الوثائق",
            "طريقة الحصول": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[سياسة الخصوصية](https://open-assistant.org/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "يتوقف السكربت على macOS إن غاب Docker. يلزم استخدام الطرفية ولا يوجد مثبّت لسطح المكتب. لا يذكر السكربت Windows."
      },
      setup: {
        id: "setup",
        title: "إعداد Open Assistant",
        numberedItems: [
          "ثبّت Docker (على macOS استخدم Docker Desktop).",
          "شغّل سكربت التثبيت من [README](https://github.com/open-assistant-org/open-assistant#-quick-start)، أو استخدم صورة Docker أو الشيفرة المصدرية.",
          "أجب عن عنوان التطبيق ومزوّد النموذج ومفتاح API.",
          "افتح واجهة الويب على المنفذ 8080 ومن خلف تسجيل دخولك ادخل إلى Settings.",
          "للنموذج المحلي اختر Ollama أو vLLM مزوّدا.",
          "اربط الحسابات واحدا تلو الآخر، وابدأ بحساب تجريبي، واحفظ نسخة من `.env` مع مجلد `data/`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "العتاد للنماذج المحلية",
        columns: [
          "حجم النموذج",
          "الذاكرة التي يذكرها الدليل"
        ],
        rows: [
          {
            "حجم النموذج": "7–8B",
            "الذاكرة التي يذكرها الدليل": "8 GB على الأقل"
          },
          {
            "حجم النموذج": "13B",
            "الذاكرة التي يذكرها الدليل": "16 GB على الأقل"
          },
          {
            "حجم النموذج": "70B",
            "الذاكرة التي يذكرها الدليل": "64 GB على الأقل"
          }
        ],
        note: "المصدر: [دليل المزوّدين](https://docs.open-assistant.org/integrations/llm-providers/) الخاص بالمشروع. يستخدم Ollama المعالج الرسومي إن وُجد، ويحتاج vLLM عادة إلى GPU يدعم CUDA."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "المزوّد",
          "العنوان في الإعدادات",
          "ملاحظات"
        ],
        rows: [
          {
            "المزوّد": "Ollama",
            "العنوان في الإعدادات": "`http://localhost:11434/v1`",
            "ملاحظات": "دون مفتاح API؛ CPU أو GPU"
          },
          {
            "المزوّد": "vLLM",
            "العنوان في الإعدادات": "`http://localhost:8000/v1`",
            "ملاحظات": "يلزم مفتاح فقط إذا شُغّل vLLM بمفتاح؛ ويجب تطابق اسم النموذج"
          }
        ],
        note: "بحسب الدليل: Ollama للبدء السريع وvLLM للخدمة على GPU بحجم أكبر."
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "أمثلة من README:"
        ],
        items: [
          "«ابحث عن فاتورة مارس.»",
          "«احجز غداء مع سارة يوم الخميس.»",
          "«لخّص ما حدث وأنت نائم.»",
          "**المهام المجدولة.** تعمل المهام المنفردة والمتكررة في الخلفية.",
          "**محادثة جديدة.** اكتب `/clear` عند تغيير الموضوع."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "الميزات والنماذج المحلية",
        content: [
          "**قائمة الميزات من المطوّر.**"
        ],
        items: [
          "**التحكم بالأدوات.** تُسنَد كل أداة إلى وكيل أو تُسحب من الجميع.",
          "**مهام مجدولة.** مهام لمرة واحدة ومتكررة في الخلفية، ومهمة ليلية تصون الذاكرة.",
          "**المخرجات.** تُحفظ صفحات الويب ولوحات المعلومات والمستندات كملفات HTML.",
          "**النماذج المحلية.** يعطي الدليل `http://localhost:11434/v1` لـ Ollama و`http://localhost:8000/v1` لـ vLLM. من داخل الحاوية يعني localhost عادة الحاوية نفسها، فقد تحتاج إلى عنوان المضيف.",
          "**النماذج المساعدة.** مع Ollama أو vLLM تُتجاهل إعدادات نماذج الوسائط والمهام والكتابة المنفصلة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول [سياسة الخصوصية](https://open-assistant.org/privacy-policy) إن البرنامج نفسه لا يجمع بيانات ولا يرسل قياسات إلى المشروع.** وتذكر أيضًا أن بيانات خدمات Google المتصلة قد تُرسل إلى مزود النموذج الذي تختاره.",
          "وفق README تُخزَّن بيانات الاعتماد والرموز مشفّرة. ووفق الوثائق لا تُعرض بيانات تسجيل الدخول المحفوظة في المتصفح على النموذج.",
          "يضيف الإصدار 1.8.3 [اتصالا بمنصة Open Assistant Platform](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md) اختياريا ومدفوعا يبقى متوقفا حتى تدخل رمزا. وهو اتصال صادر فقط، ويبقى النموذج والمفاتيح وقاعدة البيانات على خادمك؛ لكن الرسائل المفتوحة على المنصة تمر بخوادمها، ويمكن لأعضاء الفريق الذين يستطيعون محادثة المساعد استخدام أدواته."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المشروع وليست نتيجة تدقيق. عبارة README إن بياناتك لا تغادر جهازك تصف التخزين المستضاف ذاتيًا؛ أما ما ترسله إلى نموذج سحابي أو خدمة متصلة فيغادره."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**نشر المنفذ 8080.** تطلب ملاحظات الأمان وضع الخادم خلف وكيل عكسي أو VPN أو تسجيل دخول موحّد.",
          "**استخدام localhost من داخل الحاوية.** يشير غالبا إلى الحاوية نفسها؛ استخدم عنوان الجهاز الذي يشغّل النموذج.",
          "**تغيير `ENCRYPTION_KEY`.** يذكر الدليل أن بيانات الاعتماد المحفوظة تصبح غير مقروءة ويجب إعادة ربط كل شيء.",
          "**انتظار نماذج مستقلة (worker أو media) محليا.** مع Ollama أو vLLM يُستخدم النموذج الرئيسي.",
          "**اسم نموذج غير مطابق في vLLM.** لا يجيب إلا عن النموذج الذي شُغّل به."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "لمن يناسب ولمن لا يناسب",
        items: [
          "**يناسب:** شخصًا واحدًا متمكنًا من Docker ويستطيع وضع تسجيل دخول أمامه.",
          "**يناسب:** من يريد أن يتصرف في البريد والمواعيد بعد تجربته بحسابات محدودة.",
          "**لا يناسب:** الفرق، إذ يصفه README بأنه لمستخدم واحد.",
          "**لا يناسب:** الاستخدام التجاري دون اتفاق منفصل.",
          "**لا يناسب:** من يريد تطبيق سطح مكتب بنقرة مزدوجة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "اختره إذا"
        ],
        rows: [
          {
            "التطبيق": "[Leon AI](/ar/power-local-llm/leon-ai-review)",
            "المنصات": "Mac وWindows وLinux",
            "الترخيص": "MIT",
            "اختره إذا": "أردت ترخيصًا متساهلًا"
          },
          {
            "التطبيق": "[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)",
            "المنصات": "Mac وWindows وLinux والويب",
            "الترخيص": "AGPL-3.0",
            "اختره إذا": "كانت الملاحظات أولويتك"
          },
          {
            "التطبيق": "[Odysseus](/ar/power-local-llm/odysseus-review)",
            "المنصات": "Mac وWindows وLinux",
            "الترخيص": "AGPL-3.0",
            "اختره إذا": "أردت مساحة دردشة وبحث"
          }
        ],
        note: "تحقق من الترخيص والمنصات في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Open Assistant مجاني؟",
            a: "يذكر الموقع أنه لا رسوم منصة للاستخدام الشخصي غير التجاري، ويُحاسب مزود النموذج السحابي على نموذجه."
          },
          {
            q: "هل هو مفتوح المصدر؟",
            a: "الشيفرة منشورة بترخيص BUSL-1.1، وينص الترخيص على التحول إلى GPL-3.0 أو أحدث بعد أربع سنوات."
          },
          {
            q: "كيف أحدّثه؟",
            a: "بواسطة update.sh الذي يسحب الصورة الجديدة ويستبدل الحاوية مع بقاء البيانات المثبتة."
          },
          {
            q: "هل توجد نسخة مستضافة؟",
            a: "نعم. يشغّل المطوّر منصة Open Assistant Platform بمساعدين مُدارين واتصال صادر للمستضافين ذاتيا؛ ويذكر الموقع 4.99 يورو لكل مساعد شهريا شاملة ضريبة القيمة المضافة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "Open Assistant مساعد طموح سريع التطور في حاوية واحدة ويدعم النماذج المحلية. حماية الوصول مسؤوليتك: ابدأ بحسابات تجريبية واقرأ الترخيص قبل أي استخدام في العمل."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[المستودع وREADME](https://github.com/open-assistant-org/open-assistant)، بتاريخ 1 يناير 2027.",
          "[الإصدارات](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3 بتاريخ 31 ديسمبر 2026.",
          "[ملاحظات أمان الجلسات](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — بيان المصادقة.",
          "[دليل مزوّدي LLM](https://docs.open-assistant.org/integrations/llm-providers/) — المزوّدون المحليون والذاكرة.",
          "[دليل التثبيت والتحديث](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md).",
          "[دليل الاتصال بالمنصة](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md).",
          "[سياسة الخصوصية](https://open-assistant.org/privacy-policy) و[الترخيص](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Leon AI](/ar/power-local-llm/leon-ai-review) — إطار مساعد شخصي بترخيص متساهل.",
          "[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) — دماغ ثانٍ للملاحظات والمستندات.",
          "[Odysseus](/ar/power-local-llm/odysseus-review) — مساحة عمل ذكاء اصطناعي ذاتية الاستضافة.",
          "[Local AI Directory](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي."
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
    theme: "Local AI Agents & Tool Use",
    title: "Open Assistant 리뷰: 자체 호스팅 메일 에이전트",
    seoTitle: "Open Assistant 리뷰: 자체 호스팅 메일 에이전트",
    intro: "Open Assistant는 언어 모델을 이메일, 캘린더, 파일, 노트, 메신저에 연결해 Docker 컨테이너 하나에서 작업하는 자체 호스팅 어시스턴트입니다. 최신 버전은 [2026년 12월 31일의 v1.8.3](https://github.com/open-assistant-org/open-assistant/releases)입니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 하며 2027년 1월 1일에 확인했습니다.",
    metaDescription: "Open Assistant는 메일, 캘린더, 파일을 다루는 1인용 자체 호스팅 에이전트로, Docker 컨테이너 하나에서 실행되며 로컬 모델을 쓸 수 있습니다.",
    twitterDescription: "Open Assistant는 메일, 캘린더, 파일을 다루는 1인용 자체 호스팅 에이전트로, Docker 컨테이너 하나에서 실행되며 로컬 모델을 쓸 수 있습니다.",
    audience: "이메일, 일정, 파일을 다루는 자체 호스팅 비서를 검토하며 보호 방법과 라이선스를 알고 싶은 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Open Assistant 리뷰",
    targetKeywords: [
      "open assistant 리뷰",
      "open assistant 자체 호스팅",
      "open-assistant github",
      "open assistant docker",
      "open assistant ollama",
      "open assistant 라이선스"
    ],
    current_models_mentioned: [
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Open Assistant는 내 컴퓨터나 서버의 Docker 컨테이너 하나에서 메일, 캘린더, 파일을 다룹니다.** **한 사람용으로 설계되었으며, 개발자에 따르면 Ollama나 vLLM의 로컬 모델로 완전히 오프라인에서도 실행할 수 있습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Open Assistant를 로컬 모델로 쓸 수 있습니까?",
        answer: "가능합니다. Open Assistant는 직접 호스팅하는 Docker 컨테이너 하나로 동작하는 메일·파일 에이전트이며 로컬 모델을 쓸 수 있습니다. [모델 제공자 안내](https://docs.open-assistant.org/integrations/llm-providers/)에는 여러 클라우드 서비스와 함께 Ollama와 vLLM이 있습니다. 클라우드 제공자를 쓰면 요청과 그 내용이 해당 업체로 전송됩니다.",
        bullets: [
          "8080 포트에서 웹 화면을 제공하는 Docker 컨테이너 하나입니다.",
          "개발 측은 기본 에이전트 10개와 165개 이상의 도구를 소개합니다.",
          "WhatsApp과 Slack으로도 말을 걸 수 있습니다."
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
        label: "Open Assistant란 무엇입니까?",
        anchor: "what-is-open-assistant"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Open Assistant 설치 방법",
        anchor: "setup"
      },
      {
        label: "로컬 모델용 하드웨어",
        anchor: "hardware"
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
        label: "기능과 로컬 모델",
        anchor: "how-it-works"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사람과 그렇지 않은 사람",
        anchor: "who-should-use"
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
        label: "함께 읽기",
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
            text: "Open Assistant는 언어 모델이 이메일, 캘린더, 파일, 노트를 읽고 조작하도록 해 주는 자체 호스팅 프로그램입니다."
          },
          {
            type: "plain-terms",
            text: "내 PC나 서버에서 실행하고 계정을 하나씩 연결한 뒤 평소 말로 지시합니다."
          }
        ],
        items: [
          "보호: 다른 사람이 접근하기 전에 별도의 로그인 계층을 추가하십시오.",
          "라이선스: BUSL-1.1. 개인 비상업, 연구, 교육 용도는 무료이며 일반적인 의미의 오픈소스는 아닙니다.",
          "성숙도: 패키지 정보상 알파 단계입니다.",
          "이름: LAION의 Open-Assistant와는 다른 프로젝트입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, 문서, 웹사이트를 바탕으로 2027년 1월 1일에 확인했습니다. PromptQuorum은 Open Assistant를 설치하거나 실행하거나 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        content: "**이 프로그램은 계정 접근 권한을 보관하므로 누가 접속할 수 있는지부터 정하십시오.**",
        items: [
          "프로젝트는 [설정 API와 브라우저 API에 자체 인증이 없다](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)고 밝히며 인터넷에 공개하지 말라고 안내합니다. Compose 파일은 8080 포트를 게시합니다.",
          "설치 스크립트는 OpenRouter, Anthropic, Groq, Mistral, 사용자 지정 엔드포인트 중에서 고르게 하며 사용자 지정도 API 키를 요구합니다. Ollama와 vLLM은 설치 후 설정에서 선택합니다.",
          "음성 메시지 전사는 [Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md)를 사용하며 OpenAI 키나 호환 엔드포인트가 필요합니다.",
          "[WhatsApp 연동은 비공식](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)이며, 약관을 어기면 계정이 차단될 수 있다고 안내서가 경고합니다.",
          "상업적 이용은 [라이선스 파일](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)에서 허용하지 않으며, 사이트는 별도 계약이 필요하다고 밝힙니다."
        ]
      },
      overview: {
        id: "what-is-open-assistant",
        title: "Open Assistant란 무엇입니까?",
        content: [
          "**조정 에이전트가 요청을 조사, 연락, 글쓰기, 파일, 계획, 브라우징 담당 에이전트에게 나눕니다.** 에이전트를 만들고 도구를 끌어다 배정하며 원격 MCP 서버를 추가할 수 있습니다.",
          "연동 대상에는 Gmail과 Outlook, Google·Outlook 캘린더, OneDrive와 Nextcloud, Notion과 OneNote, Microsoft To Do, WhatsApp과 Slack, Brave Search, Playwright 브라우저가 있습니다. Python, FastAPI, SQLite로 만들었습니다. LAION의 동명 프로젝트는 별개이며 그 [저장소](https://github.com/LAION-AI/Open-Assistant)의 마지막 푸시는 2024년 8월입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Docker가 필요하며 설치 스크립트, 배포 이미지, 소스 빌드를 제공합니다.**"
        ],
        columns: [
          "방법",
          "받는 법"
        ],
        rows: [
          {
            "방법": "스크립트(Linux/macOS)",
            "받는 법": "[README](https://github.com/open-assistant-org/open-assistant#-quick-start)의 명령 한 줄"
          },
          {
            "방법": "Docker 이미지",
            "받는 법": "ghcr.io/open-assistant-org/open-assistant"
          },
          {
            "방법": "소스 빌드",
            "받는 법": "git clone 후 docker-compose up"
          },
          {
            "방법": "웹사이트",
            "받는 법": "[open-assistant.org](https://open-assistant.org)"
          },
          {
            "방법": "문서",
            "받는 법": "[docs.open-assistant.org](https://docs.open-assistant.org)"
          },
          {
            "방법": "개인정보",
            "받는 법": "[개인정보 처리방침](https://open-assistant.org/privacy-policy)"
          },
          {
            "방법": "소스 코드",
            "받는 법": "[GitHub](https://github.com/open-assistant-org/open-assistant)"
          }
        ],
        note: "macOS에서는 Docker가 없으면 스크립트가 중단됩니다. 터미널이 필요하며 데스크톱 설치 파일은 없습니다. 스크립트에 Windows 언급은 없습니다."
      },
      setup: {
        id: "setup",
        title: "Open Assistant 설치 방법",
        numberedItems: [
          "Docker를 설치합니다(macOS는 Docker Desktop).",
          "[README](https://github.com/open-assistant-org/open-assistant#-quick-start)의 설치 스크립트를 실행하거나 Docker 이미지 또는 소스 빌드를 사용합니다.",
          "애플리케이션 URL, 제공자, API 키를 입력합니다.",
          "8080 포트의 웹 화면을 열고 자체 로그인 뒤에서 Settings로 이동합니다.",
          "로컬 모델은 제공자를 Ollama 또는 vLLM으로 설정합니다.",
          "계정은 테스트 계정부터 하나씩 연결하고 `.env`와 `data/` 폴더를 함께 백업합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "로컬 모델용 하드웨어",
        columns: [
          "모델 크기",
          "안내서의 RAM"
        ],
        rows: [
          {
            "모델 크기": "7–8B",
            "안내서의 RAM": "최소 8 GB"
          },
          {
            "모델 크기": "13B",
            "안내서의 RAM": "최소 16 GB"
          },
          {
            "모델 크기": "70B",
            "안내서의 RAM": "최소 64 GB"
          }
        ],
        note: "출처: 프로젝트의 [제공자 안내](https://docs.open-assistant.org/integrations/llm-providers/). Ollama는 GPU가 있으면 사용하며 vLLM은 보통 CUDA GPU가 필요합니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "제공자",
          "설정 주소",
          "비고"
        ],
        rows: [
          {
            "제공자": "Ollama",
            "설정 주소": "`http://localhost:11434/v1`",
            "비고": "API 키 불필요, CPU 또는 GPU"
          },
          {
            "제공자": "vLLM",
            "설정 주소": "`http://localhost:8000/v1`",
            "비고": "키로 시작한 경우에만 필요, 모델 이름 일치 필요"
          }
        ],
        note: "안내서는 빠른 시작에는 Ollama, 본격적인 GPU 서빙에는 vLLM을 권합니다."
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "README의 예시:"
        ],
        items: [
          "\"3월 청구서를 찾아 줘.\"",
          "\"목요일에 Sarah와 점심을 예약해 줘.\"",
          "\"자는 동안 있었던 일을 요약해 줘.\"",
          "**예약 작업.** 일회성·반복 작업이 백그라운드에서 실행됩니다.",
          "**새 대화.** 주제를 바꿀 때 `/clear`를 입력합니다."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "기능과 로컬 모델",
        content: [
          "**기능 목록은 개발자 설명입니다.**"
        ],
        items: [
          "**도구 관리.** 도구마다 에이전트에 배정하거나 모두에서 뺄 수 있습니다.",
          "**예약 작업.** 일회성·반복 작업이 뒤에서 실행되고 야간 작업이 기억을 정리합니다.",
          "**산출물.** 웹 페이지, 대시보드, 문서를 HTML 파일로 저장합니다.",
          "**로컬 모델.** 안내서는 Ollama에 `http://localhost:11434/v1`, vLLM에 `http://localhost:8000/v1`을 제시합니다. 컨테이너 안의 localhost는 보통 컨테이너 자신이므로 호스트 주소가 필요할 수 있습니다.",
          "**보조 모델.** Ollama나 vLLM에서는 별도의 미디어·작업·작성 모델 설정이 무시됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 처리방침](https://open-assistant.org/privacy-policy)은 소프트웨어 자체가 데이터를 수집하지 않고 프로젝트로 원격 측정을 보내지 않는다고 밝힙니다.** 연결한 Google 서비스의 데이터는 선택한 모델 업체로 전송될 수 있다고도 적습니다.",
          "README에 따르면 자격 증명과 토큰은 암호화해 저장합니다. 문서에 따르면 저장된 브라우저 로그인은 모델에 표시되지 않습니다.",
          "1.8.3 버전에는 선택형 유료 [Open Assistant Platform 연결](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md)이 추가되었으며 코드를 입력하기 전까지 꺼져 있습니다. 연결은 밖으로만 나가며 모델, 키, 데이터베이스는 내 서버에 남습니다. 다만 플랫폼에서 연 메시지는 플랫폼 서버를 거치며, 어시스턴트와 대화할 수 있는 팀원은 그 도구를 쓸 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 프로젝트의 설명이며 감사 결과가 아닙니다. README의 ‘데이터는 내 기기를 떠나지 않는다’는 표현은 자체 호스팅 저장을 가리킵니다. 클라우드 모델이나 연결 서비스로 보내는 내용은 기기를 벗어납니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**8080 포트 공개.** 보안 안내는 서버를 리버스 프록시, VPN, SSO 뒤에 두라고 합니다.",
          "**컨테이너 안에서 localhost 사용.** 대개 컨테이너 자신을 가리키므로 모델을 실행하는 호스트 주소를 씁니다.",
          "**`ENCRYPTION_KEY` 변경.** 안내에 따르면 저장된 자격 증명을 읽을 수 없어 모두 다시 연결해야 합니다.",
          "**로컬에서 별도 worker·media 모델 기대.** Ollama나 vLLM에서는 주 모델이 사용됩니다.",
          "**vLLM 모델 이름 불일치.** 시작할 때 지정한 모델에만 응답합니다."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "적합한 사람과 그렇지 않은 사람",
        items: [
          "**적합:** Docker에 익숙하고 앞단에 로그인을 둘 수 있는 개인.",
          "**적합:** 권한을 제한한 계정으로 먼저 시험한 뒤 메일과 일정을 맡기려는 사람.",
          "**부적합:** README가 1인용으로 설명하므로 팀 사용.",
          "**부적합:** 별도 계약 없는 상업적 이용.",
          "**부적합:** 두 번 클릭으로 쓰는 데스크톱 앱을 원하는 사람."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "이럴 때 선택"
        ],
        rows: [
          {
            "앱": "[Leon AI](/ko/power-local-llm/leon-ai-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "이럴 때 선택": "관대한 라이선스가 필요"
          },
          {
            "앱": "[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "라이선스": "AGPL-3.0",
            "이럴 때 선택": "노트와 문서가 중심"
          },
          {
            "앱": "[Odysseus](/ko/power-local-llm/odysseus-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "AGPL-3.0",
            "이럴 때 선택": "채팅·조사 공간이 필요"
          }
        ],
        note: "각 프로젝트 페이지에서 라이선스와 플랫폼을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Open Assistant는 무료입니까?",
            a: "사이트는 개인 비상업 용도에 플랫폼 요금이 없다고 밝힙니다. 클라우드 모델은 해당 업체가 청구합니다."
          },
          {
            q: "오픈소스입니까?",
            a: "코드는 BUSL-1.1로 공개되어 있습니다. 라이선스는 4년 기한 뒤 GPL-3.0 이상으로 전환된다고 정합니다."
          },
          {
            q: "업데이트는 어떻게 합니까?",
            a: "update.sh가 새 이미지를 받아 컨테이너를 교체하며 마운트한 데이터는 남습니다."
          },
          {
            q: "호스팅 버전이 있습니까?",
            a: "있습니다. 개발자는 관리형 어시스턴트와 자체 호스팅용 외부 연결을 제공하는 Open Assistant Platform을 운영하며, 웹사이트에는 어시스턴트당 월 €4.99(부가세 포함)로 표시됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Open Assistant는 개발 속도가 빠르고 로컬 모델을 지원하는 단일 컨테이너 비서입니다. 접근 보호는 사용자의 몫이므로 시험용 계정으로 시작하고 업무에 쓰기 전에 라이선스를 읽으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[저장소와 README](https://github.com/open-assistant-org/open-assistant), 2027년 1월 1일 확인.",
          "[릴리스](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.3, 2026년 12월 31일.",
          "[세션 보안 안내](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — 인증에 관한 설명.",
          "[LLM 제공자 안내](https://docs.open-assistant.org/integrations/llm-providers/) — 로컬 제공자와 메모리 기준.",
          "[설치 및 업데이트 안내](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/install-and-update.md).",
          "[플랫폼 연결 안내](https://github.com/open-assistant-org/open-assistant/blob/main/docs/setup/open-assistant-platform.md).",
          "[개인정보 처리방침](https://open-assistant.org/privacy-policy)과 [라이선스](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Leon AI](/ko/power-local-llm/leon-ai-review) — 라이선스가 관대한 비서 프레임워크.",
          "[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review) — 노트와 문서를 위한 두 번째 두뇌.",
          "[Odysseus](/ko/power-local-llm/odysseus-review) — 자체 호스팅 AI 작업 공간.",
          "[Local AI Directory](/ko/directory) — 더 많은 로컬 AI 앱."
        ]
      }
    }
  }
}
