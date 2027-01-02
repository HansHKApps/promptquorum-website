// AgentField Review: open-source framework and control plane for AI agents
// Slug: agentfield-review
// Sources (read 2027-01-02, no hands-on testing): agentfield.ai (site, llms.txt, pricing.md, privacy, terms, local-model guide), GitHub repository, releases, telemetry docs.
// Fact file: docs/name-search-facts/agentfield.md
import { authorPerson } from '@/lib/author'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://agentfield.ai",
    "nugget": {
      "angle": "each agent gets its own identity and a signed record of its calls",
      "fact": "The maker says every agent gets its own identity and a signed record of every call, in the open-source control plane.",
      "sourceUrl": "https://github.com/Agent-Field/agentfield",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-en.webp",
    "title": "AgentField Review: AI Agents as Services With Signed Records",
    "seoTitle": "AgentField Review: AI Agents as Services, Signed",
    "intro": "AgentField is an open-source framework and control plane that runs AI agents written in Python, Go or TypeScript as APIs other software can call. The current stable version is 0.1.147, released on November 27, 2026; the latest update is dated December 21, 2026. This review rests on the [project site](https://agentfield.ai) and the [repository](https://github.com/Agent-Field/agentfield); PromptQuorum has not installed or run it.",
    "metaDescription": "AgentField runs AI agents as APIs with queues, approvals and signed call records. Apache-2.0, self-hosted, and the maker says a laptop is enough.",
    "twitterDescription": "AgentField runs AI agents as APIs with queues, approvals and signed call records. Apache-2.0, self-hosted, and the maker says a laptop is enough.",
    "audience": "Developers who want other services to call their AI agents.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentField Review",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AgentField turns agent code into an API with queues, retries, human approval and a signed record of every call, according to the maker.** It is Apache-2.0 and self-hosted.",
    "quickAnswerTop": {
      "en": {
        "question": "How can you run your own AI agents as a service?",
        "answer": "You write a function in Python, Go or TypeScript, and the AgentField control plane exposes it as a REST endpoint.",
        "bullets": [
          "The maker says a laptop is enough to start.",
          "Model keys and model costs are your own.",
          "SDKs cover Python, Go and TypeScript."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install AgentField",
        "anchor": "before-you-install"
      },
      {
        "label": "What AgentField Does",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
      },
      {
        "label": "Privacy and Network Use",
        "anchor": "privacy"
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
            "text": "AgentField is a free Apache-2.0 control plane and SDK set for running AI agents as backend services."
          },
          {
            "type": "plain-terms",
            "text": "Your agent becomes a web service that other programs can call, and you can look up later what it did."
          }
        ],
        "items": [
          "Maker: AgentField; the site footer names Toronto.",
          "Stable version 0.1.147; latest update December 21, 2026.",
          "Free; the maker lists no paid tier.",
          starsFor('en')('agentfield') + " GitHub stars."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 2, 2027. PromptQuorum has not installed, run or tested AgentField."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install AgentField",
        "content": "**Check telemetry, the install script and what counts as local.**",
        "items": [
          "Anonymous usage telemetry is on by default; `AGENTFIELD_TELEMETRY_ENABLED=false` switches it off, and the CodeAF coding tool has its own setting, `CODEAF_TELEMETRY=off`.",
          "The install script also adds the CodeAF coding harness unless you pass `--no-codeaf`.",
          "A cloud model receives your prompts; for local runs, point the agent at a local model server.",
          "The maker does not state whether the desktop installers are signed."
        ],
        "note": "Read on January 2, 2027; PromptQuorum has not installed or tested AgentField."
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "What AgentField Does",
        "content": [
          "**AgentField covers running agents in production: endpoints, queues, memory, identity and audit records.**",
          "One agent can call another through the control plane, and a run can pause until a person approves it."
        ],
        "items": [
          "**SDKs:** Python, Go and TypeScript.",
          "**Harnesses:** CodeAF by default; Claude Code, Codex and others can be used.",
          "**Observability:** run graphs, Prometheus metrics and structured logs.",
          "**Identity:** a decentralised identifier per agent and verifiable records of each execution."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install with one script, a desktop installer or Docker.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Desktop installer",
            "How to get it": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "Option": "Install script",
            "How to get it": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "Option": "Docker (control plane)",
            "How to get it": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "Option": "Python SDK",
            "How to get it": "`pip install agentfield`"
          },
          {
            "Option": "Source",
            "How to get it": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "Option": "Website",
            "How to get it": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "Releases also carry release candidates; 0.1.147 is the latest stable release on the read date."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**AgentField itself costs nothing.**"
        ],
        "items": [
          "The maker states one free tier with no paid or enterprise tier for AgentField.",
          "You pay your own compute and any model provider you connect.",
          "GovernAF, listed on the same site, is a separate enterprise product."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The software runs on your own infrastructure, with telemetry on by default.**"
        ],
        "items": [
          "The [privacy policy](https://agentfield.ai/legal/privacy) says telemetry carries no prompts, inputs, outputs, logs or API keys.",
          "The maker says CodeAF sends code only to the model you connect, local Ollama included.",
          "The control plane uses a hosted endpoint on agentfield.ai for telemetry.",
          "Check your employer’s rules before you send source code to a cloud model."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who need agents to be callable, retried and traced like other backend services.**",
          "**Teams that need approval steps and audit records.**",
          "**Not for people who want a no-code builder or a single model call.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**Other agent frameworks in the directory.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[Agno](/power-local-llm/agno-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Python framework for agents and teams"
          },
          {
            "App": "[AutoGen](/power-local-llm/autogen-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Multi-agent conversation framework"
          },
          {
            "App": "[CrewAI](/power-local-llm/crewai-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Role-based agent teams"
          },
          {
            "App": "AgentField",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Runs agents as services with audit records"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is AgentField free?",
            "a": "Yes. The maker says there is no paid tier, and the licence is Apache-2.0."
          },
          {
            "q": "Can it use a local model?",
            "a": "The maker says its CodeAF harness connects to Ollama without a key, and LM Studio, vLLM and llama.cpp as OpenAI-compatible servers."
          },
          {
            "q": "Do I have to keep telemetry on?",
            "a": "No. Set the two environment variables named under Before You Install."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AgentField is worth a look if your agents need to behave like services with approvals and records. It is code-first, so plan on writing Python, Go or TypeScript. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[AgentField site](https://agentfield.ai), read January 2, 2027.",
          "[GitHub](https://github.com/Agent-Field/agentfield), read January 2, 2027.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), read January 2, 2027.",
          "[llms.txt](https://agentfield.ai/llms.txt), read January 2, 2027.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), read January 2, 2027.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), read January 2, 2027.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), read January 2, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Agno](/power-local-llm/agno-review)",
          "[AutoGen](/power-local-llm/autogen-review)",
          "[Best local AI agents](/power-local-llm/best-local-ai-agents)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "AgentField Review: AI Agents as Services With Signed Records",
      "description": "AgentField runs AI agents as APIs with queues, approvals and signed call records. Apache-2.0, self-hosted, and the maker says a laptop is enough.",
      "url": "https://www.promptquorum.com/power-local-llm/agentfield-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "AgentField"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "Agent orchestration"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/agentfield-review"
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
          "name": "AgentField Review",
          "item": "https://www.promptquorum.com/power-local-llm/agentfield-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-de.webp",
    "title": "AgentField: KI-Agenten als Dienste mit signierten Protokollen",
    "seoTitle": "AgentField: KI-Agenten als Dienste mit Protokoll",
    "intro": "AgentField ist ein quelloffenes Framework mit Steuerschicht, das in Python, Go oder TypeScript geschriebene KI-Agenten als APIs betreibt, die andere Software aufrufen kann. Die aktuelle stabile Version ist 0.1.147 vom 27. November 2026; das jüngste Update datiert vom 21. Dezember 2026. Grundlage sind die [Projektseite](https://agentfield.ai) und das [Repository](https://github.com/Agent-Field/agentfield); PromptQuorum hat die Software weder installiert noch ausgeführt.",
    "metaDescription": "AgentField betreibt KI-Agenten als APIs mit Warteschlangen, Freigaben und signierten Aufrufprotokollen. Apache-2.0, selbst gehostet, laptoptauglich.",
    "twitterDescription": "AgentField betreibt KI-Agenten als APIs mit Warteschlangen, Freigaben und signierten Aufrufprotokollen. Apache-2.0, selbst gehostet, laptoptauglich.",
    "audience": "Entwickler, deren KI-Agenten von anderen Diensten aufgerufen werden sollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentField im Test-Überblick",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AgentField macht aus Agenten-Code eine API mit Warteschlangen, Wiederholungen, menschlicher Freigabe und signiertem Protokoll jedes Aufrufs, so der Hersteller.** Lizenz: Apache-2.0, selbst gehostet.",
    "quickAnswerTop": {
      "de": {
        "question": "Wie betreiben Sie eigene KI-Agenten als Dienst?",
        "answer": "Sie schreiben eine Funktion in Python, Go oder TypeScript, und die Steuerschicht stellt sie als REST-Endpunkt bereit.",
        "bullets": [
          "Laut Hersteller genügt zum Start ein Laptop.",
          "Modellschlüssel und Modellkosten sind Ihre eigenen.",
          "SDKs gibt es für Python, Go und TypeScript."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von AgentField",
        "anchor": "before-you-install"
      },
      {
        "label": "Was AgentField macht",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenschutz und Netzwerkzugriffe",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "AgentField ist eine kostenlose Steuerschicht samt SDKs unter Apache-2.0, um KI-Agenten als Backend-Dienste zu betreiben."
          },
          {
            "type": "plain-terms",
            "text": "Aus Ihrem Agenten wird ein Webdienst, den andere Programme aufrufen, und Sie können später nachsehen, was er getan hat."
          }
        ],
        "items": [
          "Anbieter: AgentField; die Fußzeile der Website nennt Toronto.",
          "Stabile Version 0.1.147; letztes Update 21. Dezember 2026.",
          "Kostenlos; der Hersteller nennt keine Bezahlstufe.",
          starsFor('de')('agentfield') + " GitHub-Sterne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 2. Januar 2027. PromptQuorum hat AgentField weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von AgentField",
        "content": "**Prüfen Sie Telemetrie, Installationsskript und was wirklich lokal bleibt.**",
        "items": [
          "Anonyme Nutzungstelemetrie ist ab Werk aktiv; `AGENTFIELD_TELEMETRY_ENABLED=false` schaltet sie ab, das Coding-Werkzeug CodeAF hat mit `CODEAF_TELEMETRY=off` eine eigene Einstellung.",
          "Das Installationsskript richtet auch den Coding-Harness CodeAF ein, außer Sie übergeben `--no-codeaf`.",
          "Ein Cloud-Modell erhält Ihre Prompts; für lokale Läufe richten Sie den Agenten auf einen lokalen Modellserver.",
          "Ob die Desktop-Installer signiert sind, gibt der Hersteller nicht an."
        ],
        "note": "Gelesen am 2. Januar 2027; PromptQuorum hat AgentField nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "Was AgentField macht",
        "content": [
          "**AgentField deckt den Betrieb ab: Endpunkte, Warteschlangen, Speicher, Identität und Prüfprotokolle.**",
          "Agenten rufen sich über die Steuerschicht gegenseitig auf, und ein Lauf kann bis zur Freigabe durch einen Menschen pausieren."
        ],
        "items": [
          "**SDKs:** Python, Go und TypeScript.",
          "**Harnesses:** standardmäßig CodeAF; Claude Code, Codex und weitere sind nutzbar.",
          "**Beobachtbarkeit:** Ablaufgraphen, Prometheus-Metriken und strukturierte Logs.",
          "**Identität:** dezentraler Bezeichner je Agent und überprüfbare Nachweise je Ausführung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Installation per Skript, Desktop-Installer oder Docker.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "Desktop-Installer",
            "So bekommen Sie sie": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "Variante": "Installationsskript",
            "So bekommen Sie sie": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "Variante": "Docker (Steuerschicht)",
            "So bekommen Sie sie": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "Variante": "Python-SDK",
            "So bekommen Sie sie": "`pip install agentfield`"
          },
          {
            "Variante": "Quellcode",
            "So bekommen Sie sie": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "Unter den Releases liegen auch Vorabversionen; 0.1.147 ist am Lesetag die neueste stabile Version."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**AgentField selbst kostet nichts.**"
        ],
        "items": [
          "Der Hersteller nennt eine einzige kostenlose Stufe ohne Bezahl- oder Enterprise-Tarif für AgentField.",
          "Rechenleistung und angebundene Modellanbieter zahlen Sie selbst.",
          "GovernAF auf derselben Website ist ein separates Enterprise-Produkt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Die Software läuft auf Ihrer Infrastruktur, die Telemetrie ist ab Werk aktiv.**"
        ],
        "items": [
          "Laut [Datenschutzerklärung](https://agentfield.ai/legal/privacy) enthält die Telemetrie keine Prompts, Eingaben, Ausgaben, Logs oder API-Schlüssel.",
          "Laut Hersteller sendet CodeAF Code nur an das angebundene Modell, auch ein lokales Ollama.",
          "Für die Telemetrie nutzt die Steuerschicht einen Endpunkt auf agentfield.ai.",
          "Prüfen Sie die Vorgaben Ihres Arbeitgebers, bevor Sie Quellcode an ein Cloud-Modell senden."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Für Entwickler, deren Agenten wie andere Backend-Dienste aufrufbar, wiederholbar und nachvollziehbar sein sollen.**",
          "**Für Teams, die Freigabeschritte und Prüfprotokolle brauchen.**",
          "**Nicht für alle, die einen No-Code-Baukasten oder nur einen einzelnen Modellaufruf wollen.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Weitere Agenten-Frameworks im Verzeichnis.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[Agno](/de/power-local-llm/agno-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Python-Framework für Agenten und Teams"
          },
          {
            "App": "[AutoGen](/de/power-local-llm/autogen-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Framework für Multi-Agenten-Dialoge"
          },
          {
            "App": "[CrewAI](/de/power-local-llm/crewai-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Rollenbasierte Agententeams"
          },
          {
            "App": "AgentField",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Betreibt Agenten als Dienste mit Protokoll"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist AgentField kostenlos?",
            "a": "Ja. Laut Hersteller gibt es keine Bezahlstufe, die Lizenz ist Apache-2.0."
          },
          {
            "q": "Geht ein lokales Modell?",
            "a": "Laut Hersteller verbindet sich der CodeAF-Harness ohne Schlüssel mit Ollama sowie mit LM Studio, vLLM und llama.cpp als OpenAI-kompatiblen Servern."
          },
          {
            "q": "Muss die Telemetrie an bleiben?",
            "a": "Nein. Setzen Sie die beiden Umgebungsvariablen aus dem Abschnitt vor der Installation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "AgentField lohnt einen Blick, wenn Ihre Agenten sich wie Dienste mit Freigaben und Protokollen verhalten sollen. Der Ansatz ist code-zentriert, Python, Go oder TypeScript gehören dazu. PromptQuorum hat es nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[AgentField-Website](https://agentfield.ai), gelesen am 2. Januar 2027.",
          "[GitHub](https://github.com/Agent-Field/agentfield), gelesen am 2. Januar 2027.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), gelesen am 2. Januar 2027.",
          "[llms.txt](https://agentfield.ai/llms.txt), gelesen am 2. Januar 2027.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), gelesen am 2. Januar 2027.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), gelesen am 2. Januar 2027.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Agno](/de/power-local-llm/agno-review)",
          "[AutoGen](/de/power-local-llm/autogen-review)",
          "[Die besten lokalen KI-Agenten](/de/power-local-llm/best-local-ai-agents)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-fr.webp",
    "title": "AgentField : des agents IA en services avec traces signées",
    "seoTitle": "AgentField : agents IA en services, traces signées",
    "intro": "AgentField est un framework open source avec plan de contrôle qui exécute des agents IA écrits en Python, Go ou TypeScript sous forme d’API appelables par d’autres logiciels. La version stable actuelle est la 0.1.147 du 27 novembre 2026 ; la dernière mise à jour date du 21 décembre 2026. Cette présentation s’appuie sur le [site du projet](https://agentfield.ai) et le [dépôt](https://github.com/Agent-Field/agentfield) ; PromptQuorum n’a ni installé ni lancé le logiciel.",
    "metaDescription": "AgentField exécute des agents IA en API avec files d’attente, validations et traces signées. Apache-2.0, auto-hébergé ; un portable peut suffire.",
    "twitterDescription": "AgentField exécute des agents IA en API avec files d’attente, validations et traces signées. Apache-2.0, auto-hébergé ; un portable peut suffire.",
    "audience": "Développeurs dont les agents IA doivent être appelés par d’autres services.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentField Review",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AgentField transforme le code d’un agent en API avec files d’attente, reprises, validation humaine et trace signée de chaque appel, selon l’éditeur.** Licence Apache-2.0, auto-hébergé.",
    "quickAnswerTop": {
      "fr": {
        "question": "Comment exécuter ses propres agents IA comme un service ?",
        "answer": "Vous écrivez une fonction en Python, Go ou TypeScript et le plan de contrôle l’expose en point d’accès REST.",
        "bullets": [
          "Selon l’éditeur, un ordinateur portable suffit pour commencer.",
          "Les clés et les coûts des modèles sont les vôtres.",
          "Des SDK existent pour Python, Go et TypeScript."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer AgentField",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait AgentField",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
            "text": "AgentField est un plan de contrôle gratuit sous Apache-2.0, avec SDK, pour exécuter des agents IA comme services backend."
          },
          {
            "type": "plain-terms",
            "text": "Votre agent devient un service web que d’autres programmes appellent, et vous pouvez vérifier ensuite ce qu’il a fait."
          }
        ],
        "items": [
          "Éditeur : AgentField ; le pied de page du site indique Toronto.",
          "Version stable 0.1.147 ; dernière mise à jour le 21 décembre 2026.",
          "Gratuit ; l’éditeur n’annonce aucune offre payante.",
          starsFor('fr')('agentfield') + " étoiles GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 2 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé AgentField."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer AgentField",
        "content": "**Vérifiez la télémétrie, le script d’installation et ce qui reste local.**",
        "items": [
          "La télémétrie d’usage anonyme est activée par défaut ; `AGENTFIELD_TELEMETRY_ENABLED=false` la coupe, et l’outil CodeAF a son propre réglage, `CODEAF_TELEMETRY=off`.",
          "Le script d’installation ajoute aussi le harnais de code CodeAF, sauf avec `--no-codeaf`.",
          "Un modèle cloud reçoit vos prompts ; pour rester en local, dirigez l’agent vers un serveur de modèles local.",
          "L’éditeur n’indique pas si les installateurs de bureau sont signés."
        ],
        "note": "Consulté le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé AgentField."
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "Ce que fait AgentField",
        "content": [
          "**AgentField couvre l’exploitation : points d’accès, files d’attente, mémoire, identité et traces d’audit.**",
          "Les agents s’appellent entre eux via le plan de contrôle, et une exécution peut attendre la validation d’une personne."
        ],
        "items": [
          "**SDK :** Python, Go et TypeScript.",
          "**Harnais :** CodeAF par défaut ; Claude Code, Codex et d’autres sont utilisables.",
          "**Observabilité :** graphes d’exécution, métriques Prometheus et journaux structurés.",
          "**Identité :** un identifiant décentralisé par agent et des preuves vérifiables par exécution."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Installation par script, installateur de bureau ou Docker.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installateur de bureau",
            "Comment l’obtenir": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "Option": "Script d’installation",
            "Comment l’obtenir": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "Option": "Docker (plan de contrôle)",
            "Comment l’obtenir": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "Option": "SDK Python",
            "Comment l’obtenir": "`pip install agentfield`"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "Les publications comptent aussi des versions candidates ; la 0.1.147 est la dernière version stable à la date de consultation."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**AgentField lui-même est gratuit.**"
        ],
        "items": [
          "L’éditeur indique une seule offre gratuite, sans palier payant ni entreprise, pour AgentField.",
          "Le calcul et le fournisseur de modèles choisi restent à votre charge.",
          "GovernAF, présenté sur le même site, est un produit d’entreprise distinct."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**Le logiciel tourne sur votre infrastructure, avec la télémétrie activée par défaut.**"
        ],
        "items": [
          "La [politique de confidentialité](https://agentfield.ai/legal/privacy) indique que la télémétrie ne contient ni prompts, ni entrées, ni sorties, ni journaux, ni clés API.",
          "Selon l’éditeur, CodeAF n’envoie le code qu’au modèle connecté, Ollama local compris.",
          "La télémétrie du plan de contrôle part vers un point d’accès sur agentfield.ai.",
          "Vérifiez les règles de votre employeur avant d’envoyer du code à un modèle cloud."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Les développeurs qui veulent des agents appelables, relancés et tracés comme d’autres services backend.**",
          "**Les équipes qui ont besoin de validations et de traces d’audit.**",
          "**Pas pour qui cherche un outil sans code ou un simple appel de modèle.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**D’autres frameworks d’agents de l’annuaire.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[Agno](/fr/power-local-llm/agno-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Framework Python pour agents et équipes"
          },
          {
            "Application": "[AutoGen](/fr/power-local-llm/autogen-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Framework de conversations multi-agents"
          },
          {
            "Application": "[CrewAI](/fr/power-local-llm/crewai-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Équipes d’agents par rôles"
          },
          {
            "Application": "AgentField",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Agents en services avec traces d’audit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AgentField est-il gratuit ?",
            "a": "Oui. Selon l’éditeur il n’existe pas d’offre payante, et la licence est Apache-2.0."
          },
          {
            "q": "Peut-on utiliser un modèle local ?",
            "a": "Selon l’éditeur, le harnais CodeAF se connecte à Ollama sans clé, ainsi qu’à LM Studio, vLLM et llama.cpp comme serveurs compatibles OpenAI."
          },
          {
            "q": "La télémétrie est-elle obligatoire ?",
            "a": "Non. Définissez les deux variables d’environnement citées avant l’installation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AgentField mérite un essai si vos agents doivent se comporter comme des services avec validations et traces. L’approche est orientée code : prévoyez Python, Go ou TypeScript. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’AgentField](https://agentfield.ai), consulté le 2 janvier 2027.",
          "[GitHub](https://github.com/Agent-Field/agentfield), consulté le 2 janvier 2027.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), consulté le 2 janvier 2027.",
          "[llms.txt](https://agentfield.ai/llms.txt), consulté le 2 janvier 2027.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), consulté le 2 janvier 2027.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), consulté le 2 janvier 2027.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Agno](/fr/power-local-llm/agno-review)",
          "[AutoGen](/fr/power-local-llm/autogen-review)",
          "[Les meilleurs agents IA locaux](/fr/power-local-llm/best-local-ai-agents)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-es.webp",
    "title": "AgentField: agentes de IA como servicios con registros firmados",
    "seoTitle": "AgentField: agentes de IA como servicios firmados",
    "intro": "AgentField es un framework de código abierto con plano de control que ejecuta agentes de IA escritos en Python, Go o TypeScript como API que otro software puede llamar. La versión estable actual es la 0.1.147 del 27 de noviembre de 2026; la última actualización es del 21 de diciembre de 2026. Esta reseña se basa en el [sitio del proyecto](https://agentfield.ai) y el [repositorio](https://github.com/Agent-Field/agentfield); PromptQuorum no lo ha instalado ni ejecutado.",
    "metaDescription": "AgentField ejecuta agentes de IA como API con colas, aprobaciones y registros firmados. Apache-2.0, autoalojado, y basta un portátil para empezar.",
    "twitterDescription": "AgentField ejecuta agentes de IA como API con colas, aprobaciones y registros firmados. Apache-2.0, autoalojado, y basta un portátil para empezar.",
    "audience": "Desarrolladores que quieren que otros servicios llamen a sus agentes de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentField Review",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AgentField convierte el código de un agente en una API con colas, reintentos, aprobación humana y registro firmado de cada llamada, según el desarrollador.** Licencia Apache-2.0, autoalojado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cómo ejecutar tus propios agentes de IA como servicio?",
        "answer": "Escribes una función en Python, Go o TypeScript y el plano de control la expone como punto de acceso REST.",
        "bullets": [
          "Según el desarrollador, basta un portátil para empezar.",
          "Las claves y los costes del modelo son tuyos.",
          "Hay SDK para Python, Go y TypeScript."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar AgentField",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace AgentField",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
            "text": "AgentField es un plano de control gratuito bajo Apache-2.0, con SDK, para ejecutar agentes de IA como servicios de backend."
          },
          {
            "type": "plain-terms",
            "text": "Tu agente pasa a ser un servicio web que otros programas llaman, y después puedes consultar qué hizo."
          }
        ],
        "items": [
          "Autor: AgentField; el pie de la web indica Toronto.",
          "Versión estable 0.1.147; última actualización el 21 de diciembre de 2026.",
          "Gratis; el desarrollador no anuncia ningún plan de pago.",
          starsFor('es')('agentfield') + " estrellas en GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 2 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado AgentField."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar AgentField",
        "content": "**Revisa la telemetría, el script de instalación y qué se queda en local.**",
        "items": [
          "La telemetría anónima de uso viene activada; `AGENTFIELD_TELEMETRY_ENABLED=false` la apaga, y la herramienta CodeAF tiene su propio ajuste, `CODEAF_TELEMETRY=off`.",
          "El script de instalación añade también el entorno de programación CodeAF salvo que uses `--no-codeaf`.",
          "Un modelo en la nube recibe tus prompts; para trabajar en local, apunta el agente a un servidor de modelos local.",
          "El desarrollador no indica si los instaladores de escritorio están firmados."
        ],
        "note": "Consultado el 2 de enero de 2027; PromptQuorum no ha instalado ni probado AgentField."
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "Qué hace AgentField",
        "content": [
          "**AgentField cubre la puesta en producción: puntos de acceso, colas, memoria, identidad y registros de auditoría.**",
          "Un agente puede llamar a otro a través del plano de control, y una ejecución puede esperar la aprobación de una persona."
        ],
        "items": [
          "**SDK:** Python, Go y TypeScript.",
          "**Entornos de código:** CodeAF por defecto; también Claude Code, Codex y otros.",
          "**Observabilidad:** grafos de ejecución, métricas Prometheus y registros estructurados.",
          "**Identidad:** un identificador descentralizado por agente y pruebas verificables de cada ejecución."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Se instala con un script, un instalador de escritorio o Docker.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "Instalador de escritorio",
            "Cómo obtenerla": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "Opción": "Script de instalación",
            "Cómo obtenerla": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "Opción": "Docker (plano de control)",
            "Cómo obtenerla": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "Opción": "SDK de Python",
            "Cómo obtenerla": "`pip install agentfield`"
          },
          {
            "Opción": "Código",
            "Cómo obtenerla": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "Las publicaciones incluyen versiones candidatas; la 0.1.147 es la última estable en la fecha de consulta."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**AgentField en sí no cuesta nada.**"
        ],
        "items": [
          "El desarrollador indica un único nivel gratuito, sin plan de pago ni empresarial para AgentField.",
          "Pagas tu propio cómputo y el proveedor de modelos que conectes.",
          "GovernAF, presente en la misma web, es un producto empresarial aparte."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**El software funciona en tu infraestructura, con la telemetría activada de serie.**"
        ],
        "items": [
          "La [política de privacidad](https://agentfield.ai/legal/privacy) dice que la telemetría no incluye prompts, entradas, salidas, registros ni claves de API.",
          "Según el desarrollador, CodeAF solo envía código al modelo que conectes, incluido un Ollama local.",
          "La telemetría del plano de control va a un punto de acceso en agentfield.ai.",
          "Revisa las normas de tu empresa antes de enviar código a un modelo en la nube."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que necesitan agentes invocables, reintentables y trazables como otros servicios.**",
          "**Equipos que requieren aprobaciones y registros de auditoría.**",
          "**No es para quien busca un constructor sin código o una sola llamada a un modelo.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Otros frameworks de agentes del directorio.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[Agno](/es/power-local-llm/agno-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Framework Python para agentes y equipos"
          },
          {
            "App": "[AutoGen](/es/power-local-llm/autogen-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Framework de conversación multiagente"
          },
          {
            "App": "[CrewAI](/es/power-local-llm/crewai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Equipos de agentes por roles"
          },
          {
            "App": "AgentField",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Agentes como servicios con auditoría"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AgentField es gratis?",
            "a": "Sí. Según el desarrollador no hay plan de pago y la licencia es Apache-2.0."
          },
          {
            "q": "¿Puede usar un modelo local?",
            "a": "Según el desarrollador, CodeAF se conecta a Ollama sin clave, y a LM Studio, vLLM y llama.cpp como servidores compatibles con OpenAI."
          },
          {
            "q": "¿Hay que dejar la telemetría activada?",
            "a": "No. Define las dos variables de entorno citadas antes de instalar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "AgentField merece atención si tus agentes deben comportarse como servicios con aprobaciones y registros. Es un enfoque de código, así que cuenta con Python, Go o TypeScript. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de AgentField](https://agentfield.ai), consultado el 2 de enero de 2027.",
          "[GitHub](https://github.com/Agent-Field/agentfield), consultado el 2 de enero de 2027.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), consultado el 2 de enero de 2027.",
          "[llms.txt](https://agentfield.ai/llms.txt), consultado el 2 de enero de 2027.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), consultado el 2 de enero de 2027.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), consultado el 2 de enero de 2027.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Agno](/es/power-local-llm/agno-review)",
          "[AutoGen](/es/power-local-llm/autogen-review)",
          "[Los mejores agentes de IA locales](/es/power-local-llm/best-local-ai-agents)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-pt.webp",
    "title": "AgentField: agentes de IA como serviços com registros assinados",
    "seoTitle": "AgentField: agentes de IA como serviços assinados",
    "intro": "AgentField é um framework open source com plano de controle que roda agentes de IA escritos em Python, Go ou TypeScript como APIs que outros programas podem chamar. A versão estável atual é a 0.1.147, de 27 de novembro de 2026; a última atualização é de 21 de dezembro de 2026. Esta análise se baseia no [site do projeto](https://agentfield.ai) e no [repositório](https://github.com/Agent-Field/agentfield); o PromptQuorum não instalou nem executou o software.",
    "metaDescription": "O AgentField roda agentes de IA como APIs com filas, aprovações e registros assinados. Apache-2.0, auto-hospedado, e um notebook já é suficiente.",
    "twitterDescription": "O AgentField roda agentes de IA como APIs com filas, aprovações e registros assinados. Apache-2.0, auto-hospedado, e um notebook já é suficiente.",
    "audience": "Desenvolvedores que querem que outros serviços chamem seus agentes de IA.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentField Review",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O AgentField transforma o código de um agente em uma API com filas, novas tentativas, aprovação humana e registro assinado de cada chamada, segundo o desenvolvedor.** Licença Apache-2.0, auto-hospedado.",
    "quickAnswerTop": {
      "pt": {
        "question": "Como rodar seus próprios agentes de IA como serviço?",
        "answer": "Você escreve uma função em Python, Go ou TypeScript e o plano de controle a expõe como endpoint REST.",
        "bullets": [
          "Segundo o desenvolvedor, um notebook basta para começar.",
          "Chaves e custos de modelo são seus.",
          "Há SDKs para Python, Go e TypeScript."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o AgentField",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o AgentField faz",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
        "label": "Leia também",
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
            "text": "O AgentField é um plano de controle gratuito sob Apache-2.0, com SDKs, para rodar agentes de IA como serviços de backend."
          },
          {
            "type": "plain-terms",
            "text": "Seu agente vira um serviço web que outros programas chamam, e depois você confere o que ele fez."
          }
        ],
        "items": [
          "Autor: AgentField; o rodapé do site cita Toronto.",
          "Versão estável 0.1.147; última atualização em 21 de dezembro de 2026.",
          "Gratuito; o desenvolvedor não anuncia plano pago.",
          starsFor('pt')('agentfield') + " estrelas no GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 2 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o AgentField."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o AgentField",
        "content": "**Confira a telemetria, o script de instalação e o que fica local.**",
        "items": [
          "A telemetria anônima de uso vem ligada; `AGENTFIELD_TELEMETRY_ENABLED=false` a desliga, e a ferramenta CodeAF tem ajuste próprio, `CODEAF_TELEMETRY=off`.",
          "O script de instalação também adiciona o ambiente de código CodeAF, a menos que você use `--no-codeaf`.",
          "Um modelo em nuvem recebe seus prompts; para rodar local, aponte o agente para um servidor de modelos local.",
          "O desenvolvedor não informa se os instaladores de desktop são assinados."
        ],
        "note": "Lido em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou o AgentField."
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "O que o AgentField faz",
        "content": [
          "**O AgentField cuida da operação: endpoints, filas, memória, identidade e registros de auditoria.**",
          "Um agente pode chamar outro pelo plano de controle, e uma execução pode aguardar a aprovação de uma pessoa."
        ],
        "items": [
          "**SDKs:** Python, Go e TypeScript.",
          "**Ambientes de código:** CodeAF por padrão; também Claude Code, Codex e outros.",
          "**Observabilidade:** grafos de execução, métricas Prometheus e logs estruturados.",
          "**Identidade:** um identificador descentralizado por agente e provas verificáveis de cada execução."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Instale por script, instalador de desktop ou Docker.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalador de desktop",
            "Como obter": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "Opção": "Script de instalação",
            "Como obter": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "Opção": "Docker (plano de controle)",
            "Como obter": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "Opção": "SDK Python",
            "Como obter": "`pip install agentfield`"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "As publicações incluem versões candidatas; a 0.1.147 é a última estável na data de leitura."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**O AgentField em si não custa nada.**"
        ],
        "items": [
          "O desenvolvedor informa um único nível gratuito, sem plano pago nem empresarial para o AgentField.",
          "Você paga sua própria computação e o provedor de modelos que conectar.",
          "O GovernAF, no mesmo site, é um produto empresarial separado."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**O software roda na sua infraestrutura, com telemetria ligada por padrão.**"
        ],
        "items": [
          "A [política de privacidade](https://agentfield.ai/legal/privacy) diz que a telemetria não leva prompts, entradas, saídas, logs nem chaves de API.",
          "Segundo o desenvolvedor, o CodeAF só envia código ao modelo conectado, inclusive um Ollama local.",
          "A telemetria do plano de controle vai para um endpoint em agentfield.ai.",
          "Confira as regras da sua empresa antes de enviar código a um modelo em nuvem."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores que precisam de agentes chamáveis, com novas tentativas e rastreio como outros serviços.**",
          "**Equipes que exigem aprovações e registros de auditoria.**",
          "**Não é para quem quer um construtor sem código ou uma única chamada de modelo.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Outros frameworks de agentes no diretório.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[Agno](/pt/power-local-llm/agno-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Framework Python para agentes e equipes"
          },
          {
            "App": "[AutoGen](/pt/power-local-llm/autogen-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Framework de conversa multiagente"
          },
          {
            "App": "[CrewAI](/pt/power-local-llm/crewai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Equipes de agentes por papéis"
          },
          {
            "App": "AgentField",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Agentes como serviços com auditoria"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AgentField é gratuito?",
            "a": "Sim. Segundo o desenvolvedor não há plano pago e a licença é Apache-2.0."
          },
          {
            "q": "Dá para usar um modelo local?",
            "a": "Segundo o desenvolvedor, o CodeAF se conecta ao Ollama sem chave, e a LM Studio, vLLM e llama.cpp como servidores compatíveis com OpenAI."
          },
          {
            "q": "A telemetria é obrigatória?",
            "a": "Não. Defina as duas variáveis de ambiente citadas antes de instalar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale conhecer o AgentField se seus agentes precisam se comportar como serviços com aprovações e registros. A abordagem é baseada em código, então conte com Python, Go ou TypeScript. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do AgentField](https://agentfield.ai), lido em 2 de janeiro de 2027.",
          "[GitHub](https://github.com/Agent-Field/agentfield), lido em 2 de janeiro de 2027.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), lido em 2 de janeiro de 2027.",
          "[llms.txt](https://agentfield.ai/llms.txt), lido em 2 de janeiro de 2027.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), lido em 2 de janeiro de 2027.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), lido em 2 de janeiro de 2027.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Agno](/pt/power-local-llm/agno-review)",
          "[AutoGen](/pt/power-local-llm/autogen-review)",
          "[Os melhores agentes de IA locais](/pt/power-local-llm/best-local-ai-agents)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-ja.webp",
    "title": "AgentField：署名付きの記録を残すAIエージェント実行基盤",
    "seoTitle": "AgentField：署名記録を残すAIエージェント基盤",
    "intro": "AgentFieldは、Python・Go・TypeScriptで書いたAIエージェントを、他のソフトから呼び出せるAPIとして動かすオープンソースのフレームワーク兼制御基盤です。現行の安定版は2026年11月27日公開の0.1.147で、最新の更新は2026年12月21日付です。本記事は[公式サイト](https://agentfield.ai)と[リポジトリ](https://github.com/Agent-Field/agentfield)に基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "AgentFieldはAIエージェントをAPIとして実行し、キュー、人の承認、呼び出しごとの署名付き記録を備えます。Apache-2.0で自前運用でき、開発元はノートPCでも始められるとしています。",
    "twitterDescription": "AgentFieldはAIエージェントをAPIとして実行し、キュー、人の承認、呼び出しごとの署名付き記録を備えます。Apache-2.0で自前運用でき、開発元はノートPCでも始められるとしています。",
    "audience": "自作のAIエージェントを他のサービスから呼び出したい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentFieldレビュー",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**開発元によると、AgentFieldはエージェントのコードを、キュー・再試行・人の承認・全呼び出しの署名付き記録を持つAPIに変えます。** Apache-2.0で、自分の環境で運用します。",
    "quickAnswerTop": {
      "ja": {
        "question": "自作のAIエージェントをサービスとして動かすには？",
        "answer": "Python・Go・TypeScriptで関数を書くと、制御基盤がRESTの窓口として公開します。",
        "bullets": [
          "開発元はノートPCで始められるとしています。",
          "モデルのキーと費用は利用者負担です。",
          "SDKはPython、Go、TypeScriptに対応します。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "AgentFieldを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "AgentFieldでできること",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "料金とライセンス",
        "anchor": "price"
      },
      {
        "label": "プライバシーと通信",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "ほかの選択肢",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
        "anchor": "verdict"
      },
      {
        "label": "参照元",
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
            "text": "AgentFieldは、AIエージェントをバックエンドサービスとして動かすための、無料でApache-2.0の制御基盤とSDKです。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントが他のプログラムから呼べるWebサービスになり、後で何をしたか確認できます。"
          }
        ],
        "items": [
          "提供元はAgentFieldで、サイト下部にはトロントと記載されています。",
          "安定版0.1.147、最新更新は2026年12月21日。",
          "無料で、開発元は有料プランを案内していません。",
          "GitHubスターは" + starsFor('ja')('agentfield') + "です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月2日確認）に基づきます。PromptQuorumはAgentFieldをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AgentFieldを入れる前に",
        "content": "**テレメトリ、導入スクリプト、何が手元に残るかを確認してください。**",
        "items": [
          "匿名の利用テレメトリは初期設定でオンです。`AGENTFIELD_TELEMETRY_ENABLED=false`で停止でき、コーディングツールCodeAFは別に`CODEAF_TELEMETRY=off`があります。",
          "導入スクリプトは`--no-codeaf`を付けない限り、コーディング用のCodeAFも追加します。",
          "クラウドモデルを使うとプロンプトが送られます。手元で完結させるにはローカルのモデルサーバーを指定します。",
          "デスクトップ用インストーラーの署名の有無を、開発元は示していません。"
        ],
        "note": "2027年1月2日確認。PromptQuorumはAgentFieldをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "AgentFieldでできること",
        "content": [
          "**AgentFieldは本番運用の部分を担います。APIの窓口、キュー、メモリ、ID、監査記録です。**",
          "エージェント同士は制御基盤を介して呼び合え、人の承認があるまで実行を止められます。"
        ],
        "items": [
          "**SDK：** Python、Go、TypeScript。",
          "**ハーネス：** 既定はCodeAF。Claude CodeやCodexなども使えます。",
          "**可観測性：** 実行グラフ、Prometheusメトリクス、構造化ログ。",
          "**ID：** エージェントごとの分散型識別子と、実行ごとの検証可能な記録。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**スクリプト、デスクトップ用インストーラー、Dockerのいずれかで導入します。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "デスクトップ用インストーラー",
            "方法": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "入手先": "導入スクリプト",
            "方法": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "入手先": "Docker（制御基盤）",
            "方法": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "入手先": "Python SDK",
            "方法": "`pip install agentfield`"
          },
          {
            "入手先": "ソース",
            "方法": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "入手先": "公式サイト",
            "方法": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "リリースには候補版も含まれます。確認日時点の最新安定版は0.1.147です。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**AgentField本体は無料です。**"
        ],
        "items": [
          "開発元は、AgentFieldには有料やエンタープライズの区分がない無料の1プランだと説明しています。",
          "計算資源と接続するモデル提供元の費用は自己負担です。",
          "同じサイトのGovernAFは別の企業向け製品です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**ソフトは自分の環境で動きますが、テレメトリは初期設定でオンです。**"
        ],
        "items": [
          "[プライバシーポリシー](https://agentfield.ai/legal/privacy)によると、テレメトリにプロンプト、入力、出力、ログ、APIキーは含まれません。",
          "開発元によると、CodeAFはコードを接続先のモデル（ローカルのOllamaを含む）にだけ送ります。",
          "制御基盤のテレメトリはagentfield.ai上の受け口に送られます。",
          "ソースコードをクラウドモデルに送る前に、勤務先の規則を確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**エージェントを他のバックエンドと同じように呼び出し、再試行し、追跡したい開発者。**",
          "**承認手順と監査記録が必要なチーム。**",
          "**ノーコード構築や単発のモデル呼び出しだけが目的の人には不向きです。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**一覧にある他のエージェントフレームワークです。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[Agno](/ja/power-local-llm/agno-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "エージェントとチーム向けPythonフレームワーク"
          },
          {
            "アプリ": "[AutoGen](/ja/power-local-llm/autogen-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "複数エージェントの対話フレームワーク"
          },
          {
            "アプリ": "[CrewAI](/ja/power-local-llm/crewai-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "役割分担型のエージェントチーム"
          },
          {
            "アプリ": "AgentField",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "監査記録付きでエージェントをサービス化"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AgentFieldは無料ですか？",
            "a": "はい。開発元によると有料プランはなく、ライセンスはApache-2.0です。"
          },
          {
            "q": "ローカルモデルは使えますか？",
            "a": "開発元によると、CodeAFはキーなしでOllamaに接続でき、LM Studio、vLLM、llama.cppはOpenAI互換サーバーとして使えます。"
          },
          {
            "q": "テレメトリは必須ですか？",
            "a": "いいえ。「入れる前に」に挙げた2つの環境変数を設定してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "承認と記録を備えたサービスとしてエージェントを動かしたいなら検討に値します。コード中心のため、Python・Go・TypeScriptを書く前提です。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[AgentField公式サイト](https://agentfield.ai), 2027年1月2日確認.",
          "[GitHub](https://github.com/Agent-Field/agentfield), 2027年1月2日確認.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), 2027年1月2日確認.",
          "[llms.txt](https://agentfield.ai/llms.txt), 2027年1月2日確認.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), 2027年1月2日確認.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), 2027年1月2日確認.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), 2027年1月2日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Agno](/ja/power-local-llm/agno-review)",
          "[AutoGen](/ja/power-local-llm/autogen-review)",
          "[ローカルAIエージェントのおすすめ](/ja/power-local-llm/best-local-ai-agents)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-zh.webp",
    "title": "AgentField：带签名调用记录的 AI 智能体服务框架",
    "seoTitle": "AgentField：带签名记录的 AI 智能体服务框架",
    "intro": "AgentField 是一个开源框架与控制平面，可把用 Python、Go 或 TypeScript 编写的 AI 智能体作为 API 运行，供其他软件调用。当前稳定版为 2026年11月27日发布的 0.1.147，最近一次更新是 2026年12月21日。本文依据[项目官网](https://agentfield.ai)和[代码仓库](https://github.com/Agent-Field/agentfield)撰写，PromptQuorum 未安装或运行该软件。",
    "metaDescription": "AgentField 把 AI 智能体作为 API 运行，提供队列、人工审批和每次调用的签名记录。Apache-2.0，可自行部署，开发者称一台笔记本即可起步。",
    "twitterDescription": "AgentField 把 AI 智能体作为 API 运行，提供队列、人工审批和每次调用的签名记录。Apache-2.0，可自行部署，开发者称一台笔记本即可起步。",
    "audience": "希望让其他服务调用自己 AI 智能体的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentField 评测",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据开发者介绍，AgentField 把智能体代码变成带队列、重试、人工审批和每次调用签名记录的 API。** 采用 Apache-2.0，自行部署。",
    "quickAnswerTop": {
      "zh": {
        "question": "如何把自己的 AI 智能体作为服务运行？",
        "answer": "用 Python、Go 或 TypeScript 写一个函数，控制平面会把它开放为 REST 接口。",
        "bullets": [
          "开发者称一台笔记本即可起步。",
          "模型密钥和费用由你自己承担。",
          "提供 Python、Go 和 TypeScript 的 SDK。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 AgentField 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "AgentField 能做什么",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
      },
      {
        "label": "隐私与联网",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类替代",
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
        "label": "延伸阅读",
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
            "text": "AgentField 是一套免费的 Apache-2.0 控制平面与 SDK，用于把 AI 智能体作为后端服务运行。"
          },
          {
            "type": "plain-terms",
            "text": "你的智能体变成其他程序可以调用的网络服务，事后还能查它做过什么。"
          }
        ],
        "items": [
          "开发方：AgentField；网站页脚标注多伦多。",
          "稳定版 0.1.147；最近更新为 2026年12月21日。",
          "免费；开发者未列出付费档位。",
          "GitHub 星标 " + starsFor('zh')('agentfield') + "。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月2日查阅）。PromptQuorum 未安装、运行或测试 AgentField。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 AgentField 之前",
        "content": "**请先确认遥测、安装脚本以及哪些内容留在本地。**",
        "items": [
          "匿名使用遥测默认开启；`AGENTFIELD_TELEMETRY_ENABLED=false` 可关闭，编程工具 CodeAF 另有设置 `CODEAF_TELEMETRY=off`。",
          "安装脚本还会加装 CodeAF 编程工具，除非传入 `--no-codeaf`。",
          "使用云端模型时提示词会发给该模型；要本地运行，请指向本地模型服务器。",
          "开发者未说明桌面安装包是否带签名。"
        ],
        "note": "2027年1月2日查阅；PromptQuorum 未安装或测试 AgentField。"
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "AgentField 能做什么",
        "content": [
          "**AgentField 负责上线运行这一层：接口、队列、记忆、身份和审计记录。**",
          "智能体可经控制平面相互调用，运行也可暂停等待人工批准。"
        ],
        "items": [
          "**SDK：** Python、Go、TypeScript。",
          "**编程工具：** 默认 CodeAF，也可用 Claude Code、Codex 等。",
          "**可观测性：** 运行图、Prometheus 指标和结构化日志。",
          "**身份：** 每个智能体一个去中心化标识，每次执行有可验证记录。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可用脚本、桌面安装包或 Docker 安装。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "桌面安装包",
            "获取途径": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "方式": "安装脚本",
            "获取途径": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "方式": "Docker（控制平面）",
            "获取途径": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "方式": "Python SDK",
            "获取途径": "`pip install agentfield`"
          },
          {
            "方式": "源码",
            "获取途径": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "方式": "官方网站",
            "获取途径": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "发布页也包含候选版本；查阅时最新稳定版为 0.1.147。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**AgentField 本身免费。**"
        ],
        "items": [
          "开发者称 AgentField 只有一个免费档，没有付费或企业档。",
          "算力和所接入的模型服务费用由你支付。",
          "同一网站上的 GovernAF 是另一款企业产品。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**软件运行在你自己的基础设施上，遥测默认开启。**"
        ],
        "items": [
          "[隐私政策](https://agentfield.ai/legal/privacy)称遥测不含提示词、输入、输出、日志或 API 密钥。",
          "开发者称 CodeAF 只把代码发给你接入的模型，包括本地 Ollama。",
          "控制平面的遥测发往 agentfield.ai 上的接收端。",
          "把源代码发给云端模型前，请先确认公司规定。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**需要像其他后端服务一样调用、重试和追踪智能体的开发者。**",
          "**需要审批步骤和审计记录的团队。**",
          "**不适合想要零代码搭建或只做单次模型调用的人。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**目录中的其他智能体框架。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[Agno](/zh/power-local-llm/agno-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "面向智能体与团队的 Python 框架"
          },
          {
            "应用": "[AutoGen](/zh/power-local-llm/autogen-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "多智能体对话框架"
          },
          {
            "应用": "[CrewAI](/zh/power-local-llm/crewai-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "按角色分工的智能体团队"
          },
          {
            "应用": "AgentField",
            "平台": "Windows, macOS, Linux",
            "主要用途": "以服务方式运行智能体并留审计记录"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AgentField 免费吗？",
            "a": "免费。开发者称没有付费档，许可证为 Apache-2.0。"
          },
          {
            "q": "能用本地模型吗？",
            "a": "开发者称 CodeAF 无需密钥即可连接 Ollama，LM Studio、vLLM 和 llama.cpp 可作为 OpenAI 兼容服务器使用。"
          },
          {
            "q": "必须开着遥测吗？",
            "a": "不必。按“安装之前”一节设置两个环境变量即可。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你的智能体需要像带审批和记录的服务那样运行，AgentField 值得考虑。它以代码为中心，需要编写 Python、Go 或 TypeScript。PromptQuorum 未做测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[AgentField 网站](https://agentfield.ai), 2027年1月2日查阅.",
          "[GitHub](https://github.com/Agent-Field/agentfield), 2027年1月2日查阅.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), 2027年1月2日查阅.",
          "[llms.txt](https://agentfield.ai/llms.txt), 2027年1月2日查阅.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), 2027年1月2日查阅.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), 2027年1月2日查阅.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), 2027年1月2日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Agno](/zh/power-local-llm/agno-review)",
          "[AutoGen](/zh/power-local-llm/autogen-review)",
          "[最佳本地 AI 智能体](/zh/power-local-llm/best-local-ai-agents)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-ar.webp",
    "title": "AgentField: وكلاء ذكاء اصطناعي كخدمات مع سجلات موقّعة",
    "seoTitle": "AgentField: وكلاء الذكاء الاصطناعي بسجلات موقّعة",
    "intro": "AgentField إطار عمل مفتوح المصدر مع طبقة تحكم يشغّل وكلاء الذكاء الاصطناعي المكتوبين بلغة Python أو Go أو TypeScript كواجهات API تستدعيها برامج أخرى. الإصدار المستقر الحالي 0.1.147 بتاريخ 27 نوفمبر 2026، وأحدث تحديث بتاريخ 21 ديسمبر 2026. تستند هذه المراجعة إلى [موقع المشروع](https://agentfield.ai) و[المستودع](https://github.com/Agent-Field/agentfield)؛ لم يثبّت PromptQuorum البرنامج ولم يشغّله.",
    "metaDescription": "يشغّل AgentField وكلاء الذكاء الاصطناعي كواجهات API مع طوابير وموافقات وسجلات موقّعة. رخصة Apache-2.0 واستضافة ذاتية، ويكفي حاسوب محمول.",
    "twitterDescription": "يشغّل AgentField وكلاء الذكاء الاصطناعي كواجهات API مع طوابير وموافقات وسجلات موقّعة. رخصة Apache-2.0 واستضافة ذاتية، ويكفي حاسوب محمول.",
    "audience": "المطوّرون الذين يريدون أن تستدعي خدمات أخرى وكلاءهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة AgentField",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحوّل AgentField، بحسب المطوّر، شيفرة الوكيل إلى واجهة API مع طوابير وإعادة محاولة وموافقة بشرية وسجل موقّع لكل استدعاء.** الرخصة Apache-2.0 والاستضافة ذاتية.",
    "quickAnswerTop": {
      "ar": {
        "question": "كيف تشغّل وكلاءك للذكاء الاصطناعي كخدمة؟",
        "answer": "تكتب دالة بلغة Python أو Go أو TypeScript فتعرضها طبقة التحكم كنقطة وصول REST.",
        "bullets": [
          "بحسب المطوّر يكفي حاسوب محمول للبدء.",
          "مفاتيح النماذج وتكاليفها عليك.",
          "تتوفر حزم SDK للغات Python وGo وTypeScript."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت AgentField",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل AgentField",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
      },
      {
        "label": "الخصوصية والاتصال بالشبكة",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "البدائل",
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
        "label": "مقالات ذات صلة",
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
            "text": "AgentField طبقة تحكم مجانية برخصة Apache-2.0 مع حزم تطوير لتشغيل وكلاء الذكاء الاصطناعي كخدمات خلفية."
          },
          {
            "type": "plain-terms",
            "text": "يصبح وكيلك خدمة ويب تستدعيها البرامج الأخرى، ويمكنك لاحقًا معرفة ما فعله."
          }
        ],
        "items": [
          "المطوّر: AgentField؛ ويذكر تذييل الموقع تورنتو.",
          "الإصدار المستقر 0.1.147؛ آخر تحديث 21 ديسمبر 2026.",
          "مجاني؛ لا يذكر المطوّر أي خطة مدفوعة.",
          "نجوم GitHub: " + starsFor('ar')('agentfield') + "."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 2 يناير 2027. لم يثبّت PromptQuorum تطبيق AgentField ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت AgentField",
        "content": "**تحقق من القياس عن بُعد وسكربت التثبيت وما يبقى على جهازك.**",
        "items": [
          "قياس الاستخدام المجهول مفعّل افتراضيًا؛ يوقفه `AGENTFIELD_TELEMETRY_ENABLED=false`، ولأداة CodeAF إعداد خاص `CODEAF_TELEMETRY=off`.",
          "يضيف سكربت التثبيت أداة البرمجة CodeAF أيضًا ما لم تمرّر `--no-codeaf`.",
          "النموذج السحابي يستقبل مطالباتك؛ للتشغيل المحلي وجّه الوكيل إلى خادم نماذج محلي.",
          "لا يذكر المطوّر إن كانت مثبّتات سطح المكتب موقّعة."
        ],
        "note": "قُرئ في 2 يناير 2027؛ لم يثبّت PromptQuorum تطبيق AgentField ولم يختبره."
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "ماذا يفعل AgentField",
        "content": [
          "**يغطي AgentField التشغيل الفعلي: نقاط الوصول والطوابير والذاكرة والهوية وسجلات التدقيق.**",
          "يستدعي الوكلاء بعضهم عبر طبقة التحكم، ويمكن إيقاف التنفيذ حتى يوافق شخص."
        ],
        "items": [
          "**حزم التطوير:** Python وGo وTypeScript.",
          "**أدوات البرمجة:** CodeAF افتراضيًا، ويمكن استخدام Claude Code وCodex وغيرهما.",
          "**المراقبة:** مخططات التنفيذ ومقاييس Prometheus وسجلات منظمة.",
          "**الهوية:** معرّف لامركزي لكل وكيل وسجلات قابلة للتحقق لكل تنفيذ."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**التثبيت بسكربت أو مثبّت سطح المكتب أو Docker.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "مثبّت سطح المكتب",
            "طريقة الحصول عليه": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "الخيار": "سكربت التثبيت",
            "طريقة الحصول عليه": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "الخيار": "Docker (طبقة التحكم)",
            "طريقة الحصول عليه": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "الخيار": "حزمة Python",
            "طريقة الحصول عليه": "`pip install agentfield`"
          },
          {
            "الخيار": "المصدر",
            "طريقة الحصول عليه": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "تضم الإصدارات أيضًا نسخًا مرشحة؛ 0.1.147 هو أحدث إصدار مستقر يوم الاطلاع."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**برنامج AgentField نفسه مجاني.**"
        ],
        "items": [
          "يذكر المطوّر مستوى مجانيًا واحدًا دون خطة مدفوعة أو خطة للمؤسسات لبرنامج AgentField.",
          "تدفع تكلفة الحوسبة ومزوّد النماذج الذي تربطه.",
          "منتج GovernAF المعروض في الموقع نفسه منتج مؤسسي منفصل."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**يعمل البرنامج على بنيتك التحتية، والقياس عن بُعد مفعّل افتراضيًا.**"
        ],
        "items": [
          "تقول [سياسة الخصوصية](https://agentfield.ai/legal/privacy) إن القياس لا يتضمن مطالبات أو مدخلات أو مخرجات أو سجلات أو مفاتيح API.",
          "بحسب المطوّر لا ترسل CodeAF الشيفرة إلا إلى النموذج الذي تربطه، بما فيه Ollama المحلي.",
          "يُرسل قياس طبقة التحكم إلى نقطة استقبال على agentfield.ai.",
          "راجع قواعد جهة عملك قبل إرسال الشيفرة إلى نموذج سحابي."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطوّرون يحتاجون وكلاء يُستدعون ويُعاد تشغيلهم ويُتتبّعون كبقية الخدمات.**",
          "**فرق تحتاج إلى خطوات موافقة وسجلات تدقيق.**",
          "**لا يناسب من يريد أداة بلا برمجة أو استدعاء نموذج واحدًا.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**أطر وكلاء أخرى في الدليل.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[Agno](/ar/power-local-llm/agno-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "إطار Python للوكلاء والفرق"
          },
          {
            "التطبيق": "[AutoGen](/ar/power-local-llm/autogen-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "إطار محادثة متعددة الوكلاء"
          },
          {
            "التطبيق": "[CrewAI](/ar/power-local-llm/crewai-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "فرق وكلاء بأدوار محددة"
          },
          {
            "التطبيق": "AgentField",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "تشغيل الوكلاء كخدمات مع سجلات تدقيق"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل AgentField مجاني؟",
            "a": "نعم. بحسب المطوّر لا توجد خطة مدفوعة، والرخصة Apache-2.0."
          },
          {
            "q": "هل يعمل مع نموذج محلي؟",
            "a": "بحسب المطوّر تتصل CodeAF بـ Ollama دون مفتاح، وبـ LM Studio وvLLM وllama.cpp كخوادم متوافقة مع OpenAI."
          },
          {
            "q": "هل يجب إبقاء القياس مفعّلًا؟",
            "a": "لا. اضبط متغيّري البيئة المذكورين في قسم ما قبل التثبيت."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق AgentField النظر إذا أردت أن يتصرف وكلاؤك كخدمات ذات موافقات وسجلات. نهجه برمجي، فتوقّع كتابة Python أو Go أو TypeScript. لم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع AgentField](https://agentfield.ai), قُرئ في 2 يناير 2027.",
          "[GitHub](https://github.com/Agent-Field/agentfield), قُرئ في 2 يناير 2027.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), قُرئ في 2 يناير 2027.",
          "[llms.txt](https://agentfield.ai/llms.txt), قُرئ في 2 يناير 2027.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), قُرئ في 2 يناير 2027.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), قُرئ في 2 يناير 2027.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[Agno](/ar/power-local-llm/agno-review)",
          "[AutoGen](/ar/power-local-llm/autogen-review)",
          "[أفضل وكلاء الذكاء الاصطناعي المحليين](/ar/power-local-llm/best-local-ai-agents)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://agentfield.ai",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/agentfield-review-hero-ko.webp",
    "title": "AgentField: 서명된 기록을 남기는 AI 에이전트 서비스 플랫폼",
    "seoTitle": "AgentField: 서명 기록을 남기는 AI 에이전트 플랫폼",
    "intro": "AgentField는 Python, Go, TypeScript로 작성한 AI 에이전트를 다른 소프트웨어가 호출할 수 있는 API로 실행하는 오픈소스 프레임워크 겸 컨트롤 플레인입니다. 현재 안정 버전은 2026년 11월 27일의 0.1.147이며, 최근 업데이트는 2026년 12월 21일입니다. 이 글은 [프로젝트 사이트](https://agentfield.ai)와 [저장소](https://github.com/Agent-Field/agentfield)를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.",
    "metaDescription": "AgentField는 AI 에이전트를 API로 실행하며 대기열, 사람의 승인, 호출별 서명 기록을 제공합니다. Apache-2.0 자체 호스팅이며 개발사는 노트북으로도 충분하다고 합니다.",
    "twitterDescription": "AgentField는 AI 에이전트를 API로 실행하며 대기열, 사람의 승인, 호출별 서명 기록을 제공합니다. Apache-2.0 자체 호스팅이며 개발사는 노트북으로도 충분하다고 합니다.",
    "audience": "자신의 AI 에이전트를 다른 서비스에서 호출하려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "AgentField 리뷰",
    "targetKeywords": [
      "agentfield",
      "agentfield review",
      "ai agent control plane",
      "self-hosted ai agent platform",
      "agentfield ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**개발사에 따르면 AgentField는 에이전트 코드를 대기열, 재시도, 사람의 승인, 호출별 서명 기록을 갖춘 API로 바꿉니다.** Apache-2.0이며 직접 호스팅합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "직접 만든 AI 에이전트를 서비스로 실행하려면?",
        "answer": "Python, Go, TypeScript로 함수를 작성하면 컨트롤 플레인이 REST 엔드포인트로 공개합니다.",
        "bullets": [
          "개발사는 노트북으로 시작할 수 있다고 합니다.",
          "모델 키와 비용은 사용자 부담입니다.",
          "SDK는 Python, Go, TypeScript를 지원합니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "AgentField 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "AgentField의 기능",
        "anchor": "what-is-agentfield"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "개인정보와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안 비교",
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
        "label": "함께 읽기",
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
            "text": "AgentField는 AI 에이전트를 백엔드 서비스로 실행하는 무료 Apache-2.0 컨트롤 플레인과 SDK입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트가 다른 프로그램이 호출하는 웹 서비스가 되고, 나중에 무엇을 했는지 확인할 수 있습니다."
          }
        ],
        "items": [
          "개발사는 AgentField이며 사이트 하단에 토론토가 적혀 있습니다.",
          "안정 버전 0.1.147, 최근 업데이트 2026년 12월 21일.",
          "무료이며 개발사가 안내하는 유료 요금제는 없습니다.",
          "GitHub 스타 " + starsFor('ko')('agentfield') + "개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 2일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 AgentField을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AgentField 설치 전 확인 사항",
        "content": "**원격 측정, 설치 스크립트, 무엇이 로컬에 남는지 확인하세요.**",
        "items": [
          "익명 사용 원격 측정은 기본으로 켜져 있습니다. `AGENTFIELD_TELEMETRY_ENABLED=false`로 끄며, 코딩 도구 CodeAF는 `CODEAF_TELEMETRY=off` 설정이 따로 있습니다.",
          "설치 스크립트는 `--no-codeaf`를 주지 않으면 코딩 도구 CodeAF도 함께 설치합니다.",
          "클라우드 모델을 쓰면 프롬프트가 전송됩니다. 로컬로 돌리려면 로컬 모델 서버를 지정하세요.",
          "데스크톱 설치 파일의 서명 여부를 개발사는 밝히지 않았습니다."
        ],
        "note": "2027년 1월 2일 확인. PromptQuorum은 AgentField을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-agentfield",
        "title": "AgentField의 기능",
        "content": [
          "**AgentField는 운영 단계를 맡습니다. 엔드포인트, 대기열, 메모리, 신원, 감사 기록입니다.**",
          "에이전트는 컨트롤 플레인을 통해 서로 호출하며, 사람이 승인할 때까지 실행을 멈출 수 있습니다."
        ],
        "items": [
          "**SDK:** Python, Go, TypeScript.",
          "**코딩 하네스:** 기본은 CodeAF이며 Claude Code, Codex 등도 사용할 수 있습니다.",
          "**관측성:** 실행 그래프, Prometheus 지표, 구조화 로그.",
          "**신원:** 에이전트별 분산 식별자와 실행별 검증 가능한 기록."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**스크립트, 데스크톱 설치 파일, Docker로 설치합니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "데스크톱 설치 파일",
            "받는 곳": "DMG (Apple silicon) / EXE, [0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)"
          },
          {
            "방법": "설치 스크립트",
            "받는 곳": "`curl -fsSL https://agentfield.ai/install.sh | bash`"
          },
          {
            "방법": "Docker (컨트롤 플레인)",
            "받는 곳": "`docker run -p 8080:8080 agentfield/control-plane:latest`"
          },
          {
            "방법": "Python SDK",
            "받는 곳": "`pip install agentfield`"
          },
          {
            "방법": "소스",
            "받는 곳": "[GitHub](https://github.com/Agent-Field/agentfield), Apache-2.0"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[agentfield.ai](https://agentfield.ai)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[agentfield.ai/legal/privacy](https://agentfield.ai/legal/privacy)"
          }
        ],
        "note": "릴리스에는 후보 버전도 있으며, 확인일 기준 최신 안정 버전은 0.1.147입니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**AgentField 자체는 무료입니다.**"
        ],
        "items": [
          "개발사는 AgentField에 유료나 기업용 등급 없이 무료 등급 하나만 있다고 밝힙니다.",
          "컴퓨팅 비용과 연결한 모델 제공업체 비용은 직접 부담합니다.",
          "같은 사이트의 GovernAF는 별도의 기업용 제품입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**소프트웨어는 내 인프라에서 돌아가며 원격 측정은 기본으로 켜져 있습니다.**"
        ],
        "items": [
          "[개인정보 처리방침](https://agentfield.ai/legal/privacy)에 따르면 원격 측정에는 프롬프트, 입력, 출력, 로그, API 키가 포함되지 않습니다.",
          "개발사에 따르면 CodeAF는 코드를 로컬 Ollama를 포함해 연결한 모델에만 보냅니다.",
          "컨트롤 플레인의 원격 측정은 agentfield.ai의 수신 지점으로 전송됩니다.",
          "소스 코드를 클라우드 모델에 보내기 전에 회사 규정을 확인하세요."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**에이전트를 다른 백엔드 서비스처럼 호출, 재시도, 추적해야 하는 개발자.**",
          "**승인 절차와 감사 기록이 필요한 팀.**",
          "**노코드 빌더나 단순 모델 호출만 원하는 사람에게는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**디렉터리의 다른 에이전트 프레임워크입니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[Agno](/ko/power-local-llm/agno-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "에이전트와 팀을 위한 Python 프레임워크"
          },
          {
            "앱": "[AutoGen](/ko/power-local-llm/autogen-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "다중 에이전트 대화 프레임워크"
          },
          {
            "앱": "[CrewAI](/ko/power-local-llm/crewai-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "역할 기반 에이전트 팀"
          },
          {
            "앱": "AgentField",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "감사 기록과 함께 에이전트를 서비스로 실행"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AgentField는 무료인가요?",
            "a": "네. 개발사에 따르면 유료 요금제는 없으며 라이선스는 Apache-2.0입니다."
          },
          {
            "q": "로컬 모델을 쓸 수 있나요?",
            "a": "개발사에 따르면 CodeAF는 키 없이 Ollama에 연결하고 LM Studio, vLLM, llama.cpp는 OpenAI 호환 서버로 연결합니다."
          },
          {
            "q": "원격 측정을 꼭 켜야 하나요?",
            "a": "아니요. 설치 전 확인 사항의 환경 변수 두 개를 설정하면 됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "에이전트가 승인과 기록을 갖춘 서비스처럼 동작해야 한다면 살펴볼 만합니다. 코드 중심이라 Python, Go, TypeScript 작성이 필요합니다. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[AgentField 사이트](https://agentfield.ai), 2027년 1월 2일 확인.",
          "[GitHub](https://github.com/Agent-Field/agentfield), 2027년 1월 2일 확인.",
          "[GitHub release 0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147), 2027년 1월 2일 확인.",
          "[llms.txt](https://agentfield.ai/llms.txt), 2027년 1월 2일 확인.",
          "[Pricing (pricing.md)](https://agentfield.ai/pricing.md), 2027년 1월 2일 확인.",
          "[Privacy Policy](https://agentfield.ai/legal/privacy), 2027년 1월 2일 확인.",
          "[CodeAF and local models (AgentField guide)](https://agentfield.ai/guides/best-coding-agent-for-local-llm), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Agno](/ko/power-local-llm/agno-review)",
          "[AutoGen](/ko/power-local-llm/autogen-review)",
          "[최고의 로컬 AI 에이전트](/ko/power-local-llm/best-local-ai-agents)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
