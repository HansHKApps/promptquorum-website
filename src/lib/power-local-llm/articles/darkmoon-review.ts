// Darkmoon Review (darkmoon). Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/darkmoon.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-en.webp",
    "title": "Darkmoon Review: AI Penetration Testing With Local Models",
    "seoTitle": "Darkmoon Review: AI Penetration Testing With Local Models",
    "intro": "Darkmoon is an open-source tool from ASC-IT in Toulouse that uses AI agents to carry out penetration tests on systems you are authorised to test. The latest release is [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), dated 20 November 2026, and the code was last updated on 29 December 2026. This review rests on the [repository](https://github.com/ASCIT31/Dark-Moon) and the [documentation](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), read on 2 January 2027; PromptQuorum has not installed or run it.",
    "metaDescription": "Darkmoon review: open-source AI penetration testing for authorised targets, with local models via Ollama or llama.cpp. Hardware needs and safety limits.",
    "twitterDescription": "Darkmoon: agent-based penetration testing for authorised targets, local models possible.",
    "audience": "Security professionals who test systems with written permission.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Darkmoon Review",
    "targetKeywords": [
      "Darkmoon review",
      "Darkmoon pentest",
      "AI penetration testing",
      "local LLM pentest",
      "open source pentest agent",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**Darkmoon runs security agents against a target you are allowed to test and records each finding with its command and output.** **A local model can keep target data on your side.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Darkmoon run on a local model?",
        "answer": "Yes, with Ollama, llama.cpp or an OpenAI-style address, but the maker says small models do not complete an assessment.",
        "bullets": [
          "Command-line tool that runs in Docker.",
          "The maker counts 50 specialist agents.",
          "Every finding comes with the exact command and raw output.",
          "A paid Pro edition adds a web dashboard."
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
        "label": "Before You Install Darkmoon",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Darkmoon?",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "Darkmoon is a self-hosted tool that automates penetration testing with AI agents."
          },
          {
            "type": "plain-terms",
            "text": "It tries to find weaknesses in your own systems and shows the evidence for a person to check."
          }
        ],
        "items": [
          "Licence: Community edition under AGPL-3.0; Pro is listed at EUR 149 per month, billed annually.",
          "Local models: the maker names Qwen3-Coder-30B on one 24 GB GPU as the efficient option.",
          "Reference setup: the maker tunes the tool around cloud Claude Opus models.",
          "Evidence: the maker publishes its own benchmark runs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, documentation and site. Nothing was installed, run or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Darkmoon",
        "content": "**Only test systems you have permission to test.**",
        "items": [
          "Permission: unauthorised testing is illegal in many countries; get written authorisation and a defined scope first.",
          "Host access: the default [compose file](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml) mounts the Docker socket and uses host networking; the maker advises a dedicated machine or virtual machine.",
          "Cloud models: the Privacy Gateway masks values it recognises, so the maker says it reduces exposure without guaranteeing it.",
          "Small models: the documentation says 7B and 13B models do not finish a campaign.",
          "Findings: exploitation is asserted by the agent, so a human must review each result."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "What Is Darkmoon?",
        "content": [
          "**The model plans, a controlled interface executes.** The maker routes every action through a logged MCP layer into a Docker toolbox.",
          "The Community edition is a command-line tool; the maker publishes its own benchmark runs and states their limits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Installation builds a Docker stack from the repository.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Requirements",
            "Details": "Docker, Docker Compose, Git"
          },
          {
            "Item": "Model",
            "Details": "Cloud API key or local model server"
          },
          {
            "Item": "Install",
            "Details": "Clone the repository, run `./install.sh`"
          },
          {
            "Item": "Downloads",
            "Details": "[release 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "Item": "Website",
            "Details": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "Item": "Source code",
            "Details": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux is the natural host; the documentation also covers Windows through WSL 2."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the maker’s description; none has been tested here.**",
        "items": [
          "**Scope of agents:** web, API, cloud, Active Directory, Kubernetes, CI/CD and LLM endpoints.",
          "**Reports:** local Markdown reports with findings and stated limitations.",
          "**Attack paths:** marked as possible until the tool’s records support them.",
          "**Integrations:** GitHub Actions, GitLab CI, Jenkins and code editors.",
          "**Pro only:** web dashboard and reviewed fix pull requests."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a local model, target data can stay on your machine.** With a cloud model, masked text is sent to the provider you choose.",
          "The maker says masking depends on recognising a value’s format, so unusual secrets may pass through."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic or audited the code."
          }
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
            "App": "[Strix](/power-local-llm/strix-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free CLI, paid cloud",
            "Key difference": "Agents that test applications"
          },
          {
            "App": "[PentAGI](/power-local-llm/pentagi-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free with EULA terms, paid edition",
            "Key difference": "Self-hosted pentest agents with web interface"
          },
          {
            "App": "[HolmesGPT](/power-local-llm/holmesgpt-review)",
            "Platforms": "macOS, Linux, Windows",
            "Price / license": "Free, Apache 2.0",
            "Key difference": "Incident investigation, not penetration testing"
          }
        ],
        "note": "Compare scope, licence and safety design. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Darkmoon free?",
            "a": "The Community edition is; Pro and managed services are paid."
          },
          {
            "q": "Which licence applies?",
            "a": "AGPL-3.0 since version 1.7.0, GPL-3.0 before."
          },
          {
            "q": "Can it replace a human tester?",
            "a": "No, its findings need human review and it has no independent benchmark."
          },
          {
            "q": "How much hardware do local models need?",
            "a": "The maker lists roughly 16 to 24 GB of VRAM and 32 to 64 GB of RAM for its 30B option."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Darkmoon is a tool for security staff with a clear mandate who can isolate it on its own machine. Treat each finding as a lead to verify."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/ASCIT31/Dark-Moon), read 2 January 2027.",
          "[Release page](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), read 2 January 2027.",
          "[Documentation](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), read 2 January 2027.",
          "[Compose file](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), read 2 January 2027.",
          "[Official site](https://dark-moon.org), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Strix Review](/power-local-llm/strix-review)",
          "[PentAGI Review](/power-local-llm/pentagi-review)",
          "[HolmesGPT Review](/power-local-llm/holmesgpt-review)",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Darkmoon Review: AI Penetration Testing With Local Models",
      "description": "Darkmoon review: open-source AI penetration testing for authorised targets, with local models via Ollama or llama.cpp. Hardware needs and safety limits.",
      "url": "https://www.promptquorum.com/power-local-llm/darkmoon-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Security professionals who test systems with written permission."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Darkmoon"
        },
        {
          "@type": "Thing",
          "name": "Penetration testing"
        },
        {
          "@type": "Thing",
          "name": "Security agents"
        },
        {
          "@type": "Thing",
          "name": "Local LLM"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/darkmoon-review"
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
          "name": "Darkmoon Review",
          "item": "https://www.promptquorum.com/power-local-llm/darkmoon-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-de.webp",
    "title": "Darkmoon Test: KI-Penetrationstests mit lokalen Modellen",
    "seoTitle": "Darkmoon: KI-Penetrationstests mit lokalen Modellen",
    "intro": "Darkmoon ist ein Open-Source-Werkzeug von ASC-IT aus Toulouse, das mit KI-Agenten Penetrationstests an Systemen durchführt, für die Sie eine Erlaubnis haben. Die neueste Version ist [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0) vom 20. November 2026, der Code wurde zuletzt am 29. Dezember 2026 geändert. Grundlage sind das [Repository](https://github.com/ASCIT31/Dark-Moon) und die [Dokumentation](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), gelesen am 2. Januar 2027; PromptQuorum hat das Werkzeug weder installiert noch ausgeführt.",
    "metaDescription": "Darkmoon im Überblick: Open-Source-KI-Penetrationstests für autorisierte Ziele, mit lokalen Modellen per Ollama oder llama.cpp. Hardware und Grenzen.",
    "twitterDescription": "Darkmoon: agentenbasierte Penetrationstests für autorisierte Ziele.",
    "audience": "Sicherheitsfachleute, die mit schriftlicher Erlaubnis testen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Darkmoon im Test-Überblick",
    "targetKeywords": [
      "Darkmoon Test",
      "Darkmoon Pentest",
      "KI Penetrationstest",
      "Pentest lokales LLM",
      "Open Source Pentest Agent",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**Darkmoon setzt Sicherheitsagenten auf ein Ziel an, das Sie testen dürfen, und dokumentiert jeden Fund mit Befehl und Ausgabe.** **Mit lokalem Modell können Zieldaten bei Ihnen bleiben.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Darkmoon mit einem lokalen Modell?",
        "answer": "Ja, mit Ollama, llama.cpp oder einer Adresse im OpenAI-Stil; kleine Modelle schließen laut Hersteller aber keine Prüfung ab.",
        "bullets": [
          "Kommandozeilenwerkzeug in Docker.",
          "Der Hersteller zählt 50 spezialisierte Agenten.",
          "Jeder Fund kommt mit exaktem Befehl und Rohausgabe.",
          "Eine kostenpflichtige Pro-Edition bringt ein Web-Dashboard."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Darkmoon",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Darkmoon?",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "Darkmoon ist ein selbst gehostetes Werkzeug, das Penetrationstests mit KI-Agenten automatisiert."
          },
          {
            "type": "plain-terms",
            "text": "Es sucht Schwachstellen in Ihren eigenen Systemen und zeigt Belege zur Prüfung durch Menschen."
          }
        ],
        "items": [
          "Lizenz: Community-Edition unter AGPL-3.0; Pro ist mit 149 EUR pro Monat bei jährlicher Zahlung gelistet.",
          "Lokale Modelle: Als effiziente Wahl nennt der Hersteller Qwen3-Coder-30B auf einer 24-GB-GPU.",
          "Referenz: Das Werkzeug ist laut Hersteller auf Claude-Opus-Cloudmodelle abgestimmt.",
          "Belege: Der Hersteller veröffentlicht eigene Benchmarkläufe."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Repository, Dokumentation und Website. Nichts wurde installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Darkmoon",
        "content": "**Testen Sie nur Systeme, für die Sie eine Erlaubnis haben.**",
        "items": [
          "Erlaubnis: Unbefugtes Testen ist in vielen Ländern strafbar; holen Sie zuerst schriftliche Freigabe mit festem Umfang ein.",
          "Host-Zugriff: Die [Compose-Datei](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml) bindet standardmäßig den Docker-Socket ein und nutzt Host-Netzwerk; der Hersteller rät zu einem eigenen Rechner oder einer VM.",
          "Cloud-Modelle: Das Privacy Gateway maskiert erkannte Werte; laut Hersteller verringert das die Offenlegung, garantiert sie aber nicht.",
          "Kleine Modelle: Laut Dokumentation beenden 7B- und 13B-Modelle keine Kampagne.",
          "Funde: Die Ausnutzung behauptet der Agent, ein Mensch muss jedes Ergebnis prüfen."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "Was ist Darkmoon?",
        "content": [
          "**Das Modell plant, eine kontrollierte Schnittstelle führt aus.** Laut Hersteller läuft jede Aktion über eine protokollierte MCP-Schicht in eine Docker-Toolbox.",
          "Die Community-Edition ist ein Kommandozeilenwerkzeug; der Hersteller veröffentlicht eigene Benchmarkläufe samt Einschränkungen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Die Installation baut aus dem Repository einen Docker-Stack.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Voraussetzungen",
            "Details": "Docker, Docker Compose, Git"
          },
          {
            "Punkt": "Modell",
            "Details": "Cloud-API-Schlüssel oder lokaler Server"
          },
          {
            "Punkt": "Installation",
            "Details": "Repository klonen, `./install.sh` starten"
          },
          {
            "Punkt": "Downloads",
            "Details": "[Release 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "Punkt": "Website",
            "Details": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux ist der natürliche Host; die Dokumentation beschreibt auch Windows mit WSL 2."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Herstellerbeschreibung; keine wurde hier getestet.**",
        "items": [
          "**Agentenbereiche:** Web, API, Cloud, Active Directory, Kubernetes, CI/CD und LLM-Endpunkte.",
          "**Berichte:** lokale Markdown-Berichte mit Funden und genannten Grenzen.",
          "**Angriffspfade:** gelten als möglich, bis eigene Aufzeichnungen sie stützen.",
          "**Integrationen:** GitHub Actions, GitLab CI, Jenkins und Code-Editoren.",
          "**Nur Pro:** Web-Dashboard und geprüfte Fix-Pull-Requests."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit lokalem Modell können Zieldaten auf Ihrem Rechner bleiben.** Bei einem Cloud-Modell geht maskierter Text an den gewählten Anbieter.",
          "Laut Hersteller hängt die Maskierung vom erkannten Format ab, ungewöhnliche Geheimnisse können durchrutschen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Strix](/de/power-local-llm/strix-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "CLI kostenlos, Cloud bezahlt",
            "Hauptunterschied": "Agenten, die Anwendungen testen"
          },
          {
            "App": "[PentAGI](/de/power-local-llm/pentagi-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos mit EULA, Bezahledition",
            "Hauptunterschied": "Selbst gehostete Pentest-Agenten mit Web-UI"
          },
          {
            "App": "[HolmesGPT](/de/power-local-llm/holmesgpt-review)",
            "Plattformen": "macOS, Linux, Windows",
            "Preis / Lizenz": "Kostenlos, Apache 2.0",
            "Hauptunterschied": "Incident-Analyse, keine Penetrationstests"
          }
        ],
        "note": "Vergleichen Sie Umfang, Lizenz und Sicherheitsdesign. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Darkmoon kostenlos?",
            "a": "Die Community-Edition ja; Pro und betreute Dienste kosten Geld."
          },
          {
            "q": "Welche Lizenz gilt?",
            "a": "AGPL-3.0 seit Version 1.7.0, davor GPL-3.0."
          },
          {
            "q": "Ersetzt es menschliche Tester?",
            "a": "Nein, Funde brauchen menschliche Prüfung, und es gibt keinen unabhängigen Benchmark."
          },
          {
            "q": "Welche Hardware brauchen lokale Modelle?",
            "a": "Für die 30B-Variante nennt der Hersteller etwa 16 bis 24 GB VRAM und 32 bis 64 GB RAM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Darkmoon ist ein Werkzeug für Sicherheitsteams mit klarem Auftrag, die es auf einem eigenen Rechner isolieren können. Behandeln Sie jeden Fund als Hinweis, den Sie nachprüfen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/ASCIT31/Dark-Moon), gelesen am 2. Januar 2027.",
          "[Release-Seite](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), gelesen am 2. Januar 2027.",
          "[Dokumentation](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), gelesen am 2. Januar 2027.",
          "[Compose-Datei](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://dark-moon.org), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Strix im Test-Überblick](/de/power-local-llm/strix-review)",
          "[PentAGI im Test-Überblick](/de/power-local-llm/pentagi-review)",
          "[HolmesGPT im Test-Überblick](/de/power-local-llm/holmesgpt-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-fr.webp",
    "title": "Darkmoon : tests d’intrusion par IA avec des modèles locaux",
    "seoTitle": "Darkmoon : tests d’intrusion IA et modèles locaux",
    "intro": "Darkmoon est un outil open source d’ASC-IT, à Toulouse, qui utilise des agents IA pour mener des tests d’intrusion sur des systèmes que vous êtes autorisé à tester. La dernière version est la [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0) du 20 novembre 2026, et le code a été mis à jour le 29 décembre 2026. Cette présentation s’appuie sur le [dépôt](https://github.com/ASCIT31/Dark-Moon) et la [documentation](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), consultés le 2 janvier 2027 ; PromptQuorum ne l’a ni installé ni exécuté.",
    "metaDescription": "Darkmoon : tests d’intrusion IA open source sur cibles autorisées, avec modèles locaux via Ollama ou llama.cpp. Matériel requis et limites de sécurité.",
    "twitterDescription": "Darkmoon : tests d’intrusion autorisés par agents IA, modèles locaux possibles.",
    "audience": "Professionnels de la sécurité qui testent avec une autorisation écrite.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Darkmoon",
    "targetKeywords": [
      "Darkmoon avis",
      "Darkmoon pentest",
      "test d’intrusion IA",
      "pentest LLM local",
      "agent de pentest open source",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**Darkmoon lance des agents de sécurité sur une cible que vous avez le droit de tester et consigne chaque constat avec sa commande.** **Avec un modèle local, les données peuvent rester chez vous.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Darkmoon fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, avec Ollama, llama.cpp ou une adresse de type OpenAI ; selon l’éditeur, les petits modèles ne terminent pas une évaluation.",
        "bullets": [
          "Outil en ligne de commande dans Docker.",
          "L’éditeur annonce 50 agents spécialisés.",
          "Chaque constat est fourni avec la commande et la sortie brute.",
          "Une édition Pro payante ajoute un tableau de bord web."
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
        "label": "Avant d’installer Darkmoon",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Darkmoon ?",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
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
            "text": "Darkmoon est un outil auto-hébergé qui automatise les tests d’intrusion avec des agents IA."
          },
          {
            "type": "plain-terms",
            "text": "Il cherche des failles dans vos propres systèmes et montre les preuves à vérifier par une personne."
          }
        ],
        "items": [
          "Licence : édition Community sous AGPL-3.0 ; Pro affichée à 149 EUR par mois, facturée à l’année.",
          "Modèles locaux : l’éditeur cite Qwen3-Coder-30B sur un GPU de 24 Go comme option efficace.",
          "Référence : l’outil est réglé sur les modèles cloud Claude Opus, selon l’éditeur.",
          "Preuves : l’éditeur publie ses propres essais comparatifs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la documentation et le site. Rien n’a été installé, exécuté ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Darkmoon",
        "content": "**Ne testez que des systèmes pour lesquels vous avez une autorisation.**",
        "items": [
          "Autorisation : les tests non autorisés sont illégaux dans de nombreux pays ; obtenez d’abord un accord écrit avec un périmètre.",
          "Accès à l’hôte : le [fichier compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml) monte par défaut le socket Docker et utilise le réseau de l’hôte ; l’éditeur conseille une machine ou une VM dédiée.",
          "Modèles cloud : la passerelle de confidentialité masque les valeurs reconnues ; selon l’éditeur, elle réduit l’exposition sans la garantir.",
          "Petits modèles : d’après la documentation, les modèles 7B et 13B ne terminent pas une campagne.",
          "Constats : l’exploitation est affirmée par l’agent, une personne doit vérifier chaque résultat."
        ],
        "note": "Consulté le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "Qu’est-ce que Darkmoon ?",
        "content": [
          "**Le modèle planifie, une interface contrôlée exécute.** Selon l’éditeur, chaque action passe par une couche MCP journalisée vers une boîte à outils Docker.",
          "L’édition Community est un outil en ligne de commande ; l’éditeur publie ses propres essais et leurs limites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**L’installation construit une pile Docker depuis le dépôt.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Prérequis",
            "Détails": "Docker, Docker Compose, Git"
          },
          {
            "Élément": "Modèle",
            "Détails": "Clé d’API cloud ou serveur local"
          },
          {
            "Élément": "Installation",
            "Détails": "Cloner le dépôt, lancer `./install.sh`"
          },
          {
            "Élément": "Téléchargements",
            "Détails": "[version 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "Élément": "Site",
            "Détails": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "Élément": "Code source",
            "Détails": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux est l’hôte naturel ; la documentation couvre aussi Windows avec WSL 2."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la description de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Domaines des agents :** web, API, cloud, Active Directory, Kubernetes, CI/CD et points d’accès LLM.",
          "**Rapports :** rapports Markdown locaux avec constats et limites.",
          "**Chemins d’attaque :** jugés possibles tant que les traces de l’outil ne les étayent pas.",
          "**Intégrations :** GitHub Actions, GitLab CI, Jenkins et éditeurs de code.",
          "**Pro seulement :** tableau de bord web et pull requests de correction relues."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un modèle local, les données de la cible peuvent rester sur votre machine.** Avec un modèle cloud, un texte masqué part chez le fournisseur choisi.",
          "Selon l’éditeur, le masquage dépend de la reconnaissance du format ; des secrets inhabituels peuvent passer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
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
            "Application": "[Strix](/fr/power-local-llm/strix-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "CLI gratuite, cloud payant",
            "Différence principale": "Agents qui testent des applications"
          },
          {
            "Application": "[PentAGI](/fr/power-local-llm/pentagi-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit avec EULA, édition payante",
            "Différence principale": "Agents de pentest auto-hébergés avec interface web"
          },
          {
            "Application": "[HolmesGPT](/fr/power-local-llm/holmesgpt-review)",
            "Plateformes": "macOS, Linux, Windows",
            "Prix / licence": "Gratuit, Apache 2.0",
            "Différence principale": "Analyse d’incidents, pas de pentest"
          }
        ],
        "note": "Comparez périmètre, licence et conception de sécurité. Ces outils n’ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Darkmoon est-il gratuit ?",
            "a": "L’édition Community oui ; Pro et les services managés sont payants."
          },
          {
            "q": "Quelle licence s’applique ?",
            "a": "AGPL-3.0 depuis la version 1.7.0, GPL-3.0 auparavant."
          },
          {
            "q": "Remplace-t-il un testeur humain ?",
            "a": "Non, les constats exigent une relecture humaine et il n’y a pas de benchmark indépendant."
          },
          {
            "q": "Quel matériel pour les modèles locaux ?",
            "a": "Pour l’option 30B, l’éditeur indique environ 16 à 24 Go de VRAM et 32 à 64 Go de RAM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Darkmoon s’adresse aux équipes de sécurité mandatées, capables de l’isoler sur une machine dédiée. Traitez chaque constat comme une piste à vérifier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/ASCIT31/Dark-Moon), consulté le 2 janvier 2027.",
          "[Page de version](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), consulté le 2 janvier 2027.",
          "[Documentation](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), consulté le 2 janvier 2027.",
          "[Fichier Compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), consulté le 2 janvier 2027.",
          "[Site officiel](https://dark-moon.org), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Strix](/fr/power-local-llm/strix-review)",
          "[Présentation de PentAGI](/fr/power-local-llm/pentagi-review)",
          "[Présentation de HolmesGPT](/fr/power-local-llm/holmesgpt-review)",
          "[Répertoire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-es.webp",
    "title": "Darkmoon: pruebas de intrusión con IA y modelos locales",
    "seoTitle": "Darkmoon: pruebas de intrusión con IA y modelos locales",
    "intro": "Darkmoon es una herramienta de código abierto de ASC-IT, en Toulouse, que usa agentes de IA para hacer pruebas de intrusión en sistemas que tienes autorización para probar. La última versión es la [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), del 20 de noviembre de 2026, y el código se actualizó por última vez el 29 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/ASCIT31/Dark-Moon) y la [documentación](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), consultados el 2 de enero de 2027; PromptQuorum no la ha instalado ni ejecutado.",
    "metaDescription": "Darkmoon: pruebas de intrusión con IA de código abierto para objetivos autorizados, con modelos locales vía Ollama o llama.cpp. Hardware y límites.",
    "twitterDescription": "Darkmoon: pruebas de intrusión autorizadas con agentes, también con modelo local.",
    "audience": "Profesionales de seguridad que prueban con permiso por escrito.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de Darkmoon",
    "targetKeywords": [
      "Darkmoon análisis",
      "Darkmoon pentest",
      "pruebas de intrusión IA",
      "pentest con LLM local",
      "agente pentest código abierto",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**Darkmoon lanza agentes de seguridad contra un objetivo que puedes probar y registra cada hallazgo con su comando y salida.** **Con un modelo local, los datos pueden quedarse contigo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Darkmoon con un modelo local?",
        "answer": "Sí, con Ollama, llama.cpp o una dirección tipo OpenAI; según el fabricante, los modelos pequeños no completan una evaluación.",
        "bullets": [
          "Herramienta de línea de comandos en Docker.",
          "El fabricante cuenta 50 agentes especializados.",
          "Cada hallazgo incluye el comando exacto y la salida original.",
          "Una edición Pro de pago añade un panel web."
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
        "label": "Antes de instalar Darkmoon",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Darkmoon?",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "Darkmoon es una herramienta autoalojada que automatiza pruebas de intrusión con agentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Busca debilidades en tus propios sistemas y muestra las pruebas para que una persona las revise."
          }
        ],
        "items": [
          "Licencia: edición Community con AGPL-3.0; Pro figura a 149 EUR al mes con pago anual.",
          "Modelos locales: como opción eficiente el fabricante cita Qwen3-Coder-30B en una GPU de 24 GB.",
          "Referencia: según el fabricante, está ajustada a los modelos en la nube Claude Opus.",
          "Evidencia: el fabricante publica sus propias pruebas de referencia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y la web. No se instaló, ejecutó ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Darkmoon",
        "content": "**Prueba solo sistemas para los que tengas permiso.**",
        "items": [
          "Permiso: probar sin autorización es delito en muchos países; consigue antes un consentimiento escrito con alcance definido.",
          "Acceso al host: el [archivo compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml) monta por defecto el socket de Docker y usa la red del host; el fabricante aconseja una máquina o VM dedicada.",
          "Modelos en la nube: la pasarela de privacidad oculta los valores que reconoce; según el fabricante reduce la exposición sin garantizarla.",
          "Modelos pequeños: según la documentación, los de 7B y 13B no terminan una campaña.",
          "Hallazgos: la explotación la afirma el agente, así que una persona debe revisar cada resultado."
        ],
        "note": "Consultado el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "¿Qué es Darkmoon?",
        "content": [
          "**El modelo planifica y una interfaz controlada ejecuta.** Según el fabricante, cada acción pasa por una capa MCP registrada hacia una caja de herramientas Docker.",
          "La edición Community es una herramienta de terminal; el fabricante publica sus propias pruebas y sus límites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**La instalación construye una pila Docker desde el repositorio.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Requisitos",
            "Detalles": "Docker, Docker Compose, Git"
          },
          {
            "Elemento": "Modelo",
            "Detalles": "Clave de API en la nube o servidor local"
          },
          {
            "Elemento": "Instalación",
            "Detalles": "Clonar el repositorio y `./install.sh`"
          },
          {
            "Elemento": "Descargas",
            "Detalles": "[versión 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "Elemento": "Web",
            "Detalles": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux es el host natural; la documentación también cubre Windows con WSL 2."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la descripción del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Ámbito de los agentes:** web, API, nube, Active Directory, Kubernetes, CI/CD y endpoints LLM.",
          "**Informes:** informes Markdown locales con hallazgos y limitaciones.",
          "**Rutas de ataque:** se marcan como posibles hasta que los registros las respaldan.",
          "**Integraciones:** GitHub Actions, GitLab CI, Jenkins y editores de código.",
          "**Solo Pro:** panel web y pull requests de corrección revisadas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un modelo local, los datos del objetivo pueden quedarse en tu equipo.** Con un modelo en la nube, se envía texto enmascarado al proveedor elegido.",
          "El fabricante explica que el enmascarado depende de reconocer el formato, así que secretos inusuales pueden pasar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Strix](/es/power-local-llm/strix-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "CLI gratis, nube de pago",
            "Diferencia principal": "Agentes que prueban aplicaciones"
          },
          {
            "App": "[PentAGI](/es/power-local-llm/pentagi-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis con EULA, edición de pago",
            "Diferencia principal": "Agentes de pentest autoalojados con web"
          },
          {
            "App": "[HolmesGPT](/es/power-local-llm/holmesgpt-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Precio / licencia": "Gratis, Apache 2.0",
            "Diferencia principal": "Investiga incidentes, no hace pentest"
          }
        ],
        "note": "Compara alcance, licencia y diseño de seguridad. No se han probado estas herramientas entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Darkmoon?",
            "a": "La edición Community sí; Pro y los servicios gestionados se pagan."
          },
          {
            "q": "¿Qué licencia tiene?",
            "a": "AGPL-3.0 desde la versión 1.7.0, antes GPL-3.0."
          },
          {
            "q": "¿Sustituye a un auditor humano?",
            "a": "No, los hallazgos requieren revisión humana y no hay benchmark independiente."
          },
          {
            "q": "¿Qué hardware piden los modelos locales?",
            "a": "Para la opción de 30B el fabricante indica unos 16 a 24 GB de VRAM y 32 a 64 GB de RAM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Darkmoon es para equipos de seguridad con un encargo claro que puedan aislarla en una máquina propia. Trata cada hallazgo como una pista que hay que verificar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/ASCIT31/Dark-Moon), consultado el 2 de enero de 2027.",
          "[Página de la versión](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), consultado el 2 de enero de 2027.",
          "[Documentación](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), consultado el 2 de enero de 2027.",
          "[Archivo Compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), consultado el 2 de enero de 2027.",
          "[Sitio oficial](https://dark-moon.org), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Strix](/es/power-local-llm/strix-review)",
          "[Análisis de PentAGI](/es/power-local-llm/pentagi-review)",
          "[Análisis de HolmesGPT](/es/power-local-llm/holmesgpt-review)",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-pt.webp",
    "title": "Darkmoon: testes de intrusão com IA e modelos locais",
    "seoTitle": "Darkmoon: testes de intrusão com IA e modelos locais",
    "intro": "O Darkmoon é uma ferramenta de código aberto da ASC-IT, de Toulouse, que usa agentes de IA para fazer testes de intrusão em sistemas que você tem autorização para testar. A versão mais recente é a [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), de 20 de novembro de 2026, e o código foi atualizado pela última vez em 29 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/ASCIT31/Dark-Moon) e na [documentação](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), consultados em 2 de janeiro de 2027; a PromptQuorum não o instalou nem executou.",
    "metaDescription": "Darkmoon: testes de intrusão com IA de código aberto em alvos autorizados, com modelos locais via Ollama ou llama.cpp. Hardware e limites de segurança.",
    "twitterDescription": "Darkmoon: testes de intrusão autorizados com agentes, inclusive com modelo local.",
    "audience": "Profissionais de segurança que testam com permissão por escrito.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Darkmoon",
    "targetKeywords": [
      "Darkmoon análise",
      "Darkmoon pentest",
      "teste de intrusão com IA",
      "pentest com LLM local",
      "agente de pentest open source",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**O Darkmoon lança agentes de segurança contra um alvo que você pode testar e registra cada achado com comando e saída.** **Com modelo local, os dados podem ficar com você.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Darkmoon funciona com modelo local?",
        "answer": "Sim, com Ollama, llama.cpp ou um endereço no padrão OpenAI; segundo o fabricante, modelos pequenos não concluem uma avaliação.",
        "bullets": [
          "Ferramenta de linha de comando em Docker.",
          "O fabricante conta 50 agentes especializados.",
          "Cada achado vem com o comando exato e a saída bruta.",
          "Uma edição Pro paga acrescenta um painel web."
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
        "label": "Antes de instalar o Darkmoon",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Darkmoon?",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Funções",
        "anchor": "key-features"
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
            "text": "O Darkmoon é uma ferramenta auto-hospedada que automatiza testes de intrusão com agentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Ele procura falhas nos seus próprios sistemas e mostra as evidências para uma pessoa conferir."
          }
        ],
        "items": [
          "Licença: edição Community sob AGPL-3.0; a Pro aparece a 149 EUR por mês, cobrada anualmente.",
          "Modelos locais: como opção eficiente, o fabricante cita o Qwen3-Coder-30B em uma GPU de 24 GB.",
          "Referência: segundo o fabricante, é ajustado para os modelos em nuvem Claude Opus.",
          "Evidência: o fabricante publica os próprios testes de referência."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na documentação e no site. Nada foi instalado, executado ou medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Darkmoon",
        "content": "**Teste apenas sistemas para os quais você tem permissão.**",
        "items": [
          "Permissão: testar sem autorização é crime em muitos países; obtenha antes autorização escrita com escopo definido.",
          "Acesso ao host: o [arquivo compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml) monta por padrão o socket do Docker e usa a rede do host; o fabricante recomenda uma máquina ou VM dedicada.",
          "Modelos em nuvem: o gateway de privacidade oculta os valores reconhecidos; segundo o fabricante, reduz a exposição sem garanti-la.",
          "Modelos pequenos: segundo a documentação, os de 7B e 13B não terminam uma campanha.",
          "Achados: a exploração é afirmada pelo agente, por isso uma pessoa deve revisar cada resultado."
        ],
        "note": "Consultado em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "O que é o Darkmoon?",
        "content": [
          "**O modelo planeja e uma interface controlada executa.** Segundo o fabricante, cada ação passa por uma camada MCP registrada até uma caixa de ferramentas em Docker.",
          "A edição Community é uma ferramenta de terminal; o fabricante publica os próprios testes e seus limites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**A instalação monta uma pilha Docker a partir do repositório.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Requisitos",
            "Detalhes": "Docker, Docker Compose, Git"
          },
          {
            "Item": "Modelo",
            "Detalhes": "Chave de API em nuvem ou servidor local"
          },
          {
            "Item": "Instalação",
            "Detalhes": "Clonar o repositório e `./install.sh`"
          },
          {
            "Item": "Downloads",
            "Detalhes": "[versão 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "Item": "Site",
            "Detalhes": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux é o host natural; a documentação também cobre Windows com WSL 2."
      },
      "features": {
        "id": "key-features",
        "title": "Funções",
        "content": "**Estas funções vêm da descrição do fabricante; nenhuma foi testada aqui.**",
        "items": [
          "**Alcance dos agentes:** web, API, nuvem, Active Directory, Kubernetes, CI/CD e endpoints de LLM.",
          "**Relatórios:** relatórios Markdown locais com achados e limitações.",
          "**Caminhos de ataque:** marcados como possíveis até que os registros os sustentem.",
          "**Integrações:** GitHub Actions, GitLab CI, Jenkins e editores de código.",
          "**Só na Pro:** painel web e pull requests de correção revisados."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com modelo local, os dados do alvo podem ficar na sua máquina.** Com modelo em nuvem, segue texto mascarado para o provedor escolhido.",
          "O fabricante explica que o mascaramento depende de reconhecer o formato, então segredos incomuns podem passar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Strix](/pt/power-local-llm/strix-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "CLI grátis, nuvem paga",
            "Principal diferença": "Agentes que testam aplicações"
          },
          {
            "App": "[PentAGI](/pt/power-local-llm/pentagi-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis com EULA, edição paga",
            "Principal diferença": "Agentes de pentest auto-hospedados com web"
          },
          {
            "App": "[HolmesGPT](/pt/power-local-llm/holmesgpt-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Preço / licença": "Grátis, Apache 2.0",
            "Principal diferença": "Investiga incidentes, não faz pentest"
          }
        ],
        "note": "Compare escopo, licença e desenho de segurança. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Darkmoon é gratuito?",
            "a": "A edição Community sim; a Pro e os serviços gerenciados são pagos."
          },
          {
            "q": "Qual é a licença?",
            "a": "AGPL-3.0 desde a versão 1.7.0, antes GPL-3.0."
          },
          {
            "q": "Substitui um testador humano?",
            "a": "Não, os achados exigem revisão humana e não há benchmark independente."
          },
          {
            "q": "Que hardware os modelos locais pedem?",
            "a": "Para a opção de 30B, o fabricante indica cerca de 16 a 24 GB de VRAM e 32 a 64 GB de RAM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Darkmoon é para equipes de segurança com mandato claro que possam isolá-lo em uma máquina própria. Trate cada achado como uma pista a verificar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/ASCIT31/Dark-Moon), consultado em 2 de janeiro de 2027.",
          "[Página da versão](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), consultado em 2 de janeiro de 2027.",
          "[Documentação](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), consultado em 2 de janeiro de 2027.",
          "[Arquivo Compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), consultado em 2 de janeiro de 2027.",
          "[Site oficial](https://dark-moon.org), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Strix](/pt/power-local-llm/strix-review)",
          "[Análise do PentAGI](/pt/power-local-llm/pentagi-review)",
          "[Análise do HolmesGPT](/pt/power-local-llm/holmesgpt-review)",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-ja.webp",
    "title": "Darkmoonレビュー：ローカルモデルでAI侵入テスト",
    "seoTitle": "Darkmoonレビュー：ローカルモデルでAI侵入テスト",
    "intro": "Darkmoonはトゥールーズの ASC-IT が公開するオープンソースのツールで、テストの許可を得たシステムに対してAIエージェントが侵入テストを行います。最新版は2026年11月20日公開の[1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)で、コードの最終更新は2026年12月29日です。本記事は2027年1月2日に確認した[リポジトリ](https://github.com/ASCIT31/Dark-Moon)と[ドキュメント](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md)に基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "Darkmoonは許可を得た対象向けのオープンソースAI侵入テストツール。OllamaやLlama.cppのローカルモデルに対応。必要な機材と安全上の制限を解説します。",
    "twitterDescription": "Darkmoon：許可済みの対象向けAI侵入テスト。ローカルモデルも可。",
    "audience": "書面の許可を得てテストするセキュリティ担当者。",
    "readTime": "約5分で読めます",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Darkmoonレビュー",
    "targetKeywords": [
      "Darkmoon レビュー",
      "Darkmoon ペンテスト",
      "AI 侵入テスト",
      "ローカルLLM ペンテスト",
      "オープンソース ペンテスト",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**Darkmoonは、テストを許可された対象にセキュリティエージェントを走らせ、発見ごとにコマンドと出力を残します。** **ローカルモデルなら対象のデータを手元に置けます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Darkmoonはローカルモデルで動きますか",
        "answer": "Ollama、llama.cpp、OpenAI形式のアドレスで動きます。ただし開発元は小型モデルでは診断を完了できないとしています。",
        "bullets": [
          "Dockerで動くコマンドラインツール。",
          "開発元は専門エージェントを50個としています。",
          "発見には実行コマンドと生の出力が付きます。",
          "有料のPro版はWebダッシュボードを追加します。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Darkmoonを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Darkmoonとは",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
        "label": "まとめ",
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
            "text": "DarkmoonはAIエージェントで侵入テストを自動化する自己ホスト型ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "自分のシステムの弱点を探し、人が確認できる証拠を示します。"
          }
        ],
        "items": [
          "ライセンス：Community版はAGPL-3.0。Proは年払いで月149ユーロと掲載されています。",
          "ローカルモデル：効率的な選択肢として24GBのGPU1枚でのQwen3-Coder-30Bを挙げています。",
          "基準構成：開発元はクラウドのClaude Opus向けに調整しているとしています。",
          "根拠：開発元は自社のベンチマーク結果を公開しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、ドキュメント、公式サイトに基づきます。インストール、実行、計測はしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Darkmoonを導入する前に",
        "content": "**テストしてよいと許可された対象だけを扱ってください。**",
        "items": [
          "許可：多くの国で無断のテストは違法です。事前に範囲を決めた書面の許可を取ってください。",
          "ホスト権限：既定の[composeファイル](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml)はDockerソケットをマウントしホストネットワークを使います。開発元は専用マシンかVMを勧めています。",
          "クラウドモデル：プライバシーゲートウェイは認識した値を隠しますが、露出を減らすもので保証ではないと開発元は述べています。",
          "小型モデル：ドキュメントは7B・13Bではキャンペーンが完了しないとしています。",
          "発見内容：悪用の成否はエージェントの主張なので、人が一件ずつ確認してください。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "Darkmoonとは",
        "content": [
          "**モデルが計画し、管理されたインターフェースが実行します。** 開発元によれば、全操作は記録されるMCP層を通ってDockerのツール群に渡ります。",
          "Community版はCLIツールで、開発元は自社の検証結果とその限界を公開しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**インストールはリポジトリからDockerの構成を組み立てます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "必要なもの",
            "内容": "Docker、Docker Compose、Git"
          },
          {
            "項目": "モデル",
            "内容": "クラウドAPIキーかローカルサーバー"
          },
          {
            "項目": "導入",
            "内容": "リポジトリを取得し`./install.sh`"
          },
          {
            "項目": "ダウンロード",
            "内容": "[リリース1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "項目": "公式サイト",
            "内容": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "項目": "ソースコード",
            "内容": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linuxが基本のホストです。ドキュメントはWSL 2のWindowsも扱います。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下は開発元の説明に基づく機能で、本記事では動作を確認していません。**",
        "items": [
          "**対象領域：** Web、API、クラウド、Active Directory、Kubernetes、CI/CD、LLMエンドポイント。",
          "**レポート：** 発見と制限事項を記したローカルのMarkdown。",
          "**攻撃経路：** 記録で裏付けるまでは「可能性」と表示。",
          "**連携：** GitHub Actions、GitLab CI、Jenkins、各種エディタ。",
          "**Proのみ：** Webダッシュボードと確認付きの修正プルリクエスト。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルモデルなら対象データを手元に置けます。** クラウドモデルではマスキングした文章が選んだ事業者に送られます。",
          "マスキングは形式の認識に頼るため、珍しい形の秘密情報はすり抜ける可能性があると開発元は述べています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容の調査やコード監査をしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Strix](/ja/power-local-llm/strix-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "CLI無料、クラウド有料",
            "主な違い": "アプリを検査するエージェント"
          },
          {
            "アプリ": "[PentAGI](/ja/power-local-llm/pentagi-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "EULA付き無料、有料版",
            "主な違い": "Web画面付き自己ホスト型ペンテスト"
          },
          {
            "アプリ": "[HolmesGPT](/ja/power-local-llm/holmesgpt-review)",
            "対応環境": "macOS、Linux、Windows",
            "価格／ライセンス": "無料、Apache 2.0",
            "主な違い": "障害調査用で侵入テストではない"
          }
        ],
        "note": "対象範囲、ライセンス、安全設計を比べてください。各ツールの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Darkmoonは無料ですか",
            "a": "Community版は無料です。Proと運用サービスは有料です。"
          },
          {
            "q": "ライセンスは何ですか",
            "a": "バージョン1.7.0からAGPL-3.0で、それ以前はGPL-3.0です。"
          },
          {
            "q": "人間のテスターの代わりになりますか",
            "a": "なりません。発見には人の確認が必要で、独立ベンチマークもありません。"
          },
          {
            "q": "ローカルモデルの必要スペックは",
            "a": "30B版について開発元はVRAM約16～24GB、RAM32～64GBを示しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Darkmoonは、明確な依頼を受け、専用マシンに隔離して使えるセキュリティ担当者向けです。発見は必ず自分で検証してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/ASCIT31/Dark-Moon), 2027年1月2日閲覧。",
          "[リリースページ](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), 2027年1月2日閲覧。",
          "[ドキュメント](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), 2027年1月2日閲覧。",
          "[Composeファイル](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), 2027年1月2日閲覧。",
          "[公式サイト](https://dark-moon.org), 2027年1月2日閲覧。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Strixレビュー](/ja/power-local-llm/strix-review)",
          "[PentAGIレビュー](/ja/power-local-llm/pentagi-review)",
          "[HolmesGPTレビュー](/ja/power-local-llm/holmesgpt-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory): 全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-zh.webp",
    "title": "Darkmoon 评测：用本地模型进行 AI 渗透测试",
    "seoTitle": "Darkmoon 评测：用本地模型进行 AI 渗透测试",
    "intro": "Darkmoon 是图卢兹 ASC-IT 公司的开源工具，使用 AI 智能体对您获得授权的系统进行渗透测试。最新版本为 2026年11月20日发布的 [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)，代码最后更新于 2026年12月29日。本文依据 2027年1月2日查阅的[代码仓库](https://github.com/ASCIT31/Dark-Moon)和[文档](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md)；PromptQuorum 未安装或运行该工具。",
    "metaDescription": "Darkmoon 是面向授权目标的开源 AI 渗透测试工具，可通过 Ollama 或 llama.cpp 使用本地模型。本文说明硬件要求、授权前提、默认权限和开发方公布的局限。",
    "twitterDescription": "Darkmoon：面向授权目标的 AI 渗透测试，可用本地模型。",
    "audience": "持书面授权开展测试的安全人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Darkmoon 评测",
    "targetKeywords": [
      "Darkmoon 评测",
      "Darkmoon 渗透测试",
      "AI 渗透测试",
      "本地大模型渗透测试",
      "开源渗透测试智能体",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**Darkmoon 让安全智能体对您有权测试的目标开展评估，每项发现都附命令与输出。** **使用本地模型时，目标数据可以留在本地。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Darkmoon 能用本地模型吗",
        "answer": "可以，支持 Ollama、llama.cpp 或 OpenAI 格式的地址；但开发方称小模型无法完成评估。",
        "bullets": [
          "运行在 Docker 中的命令行工具。",
          "开发方称内置 50 个专业智能体。",
          "每项发现附带确切命令和原始输出。",
          "付费 Pro 版增加网页控制台。"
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
        "label": "安装 Darkmoon 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Darkmoon 是什么",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
            "text": "Darkmoon 是自托管工具，用 AI 智能体自动执行渗透测试。"
          },
          {
            "type": "plain-terms",
            "text": "它查找自有系统中的弱点，并给出供人核查的证据。"
          }
        ],
        "items": [
          "许可证：社区版采用 AGPL-3.0；Pro 标价每月 149 欧元，按年计费。",
          "本地模型：开发方把单张 24 GB 显卡运行 Qwen3-Coder-30B 列为高效选项。",
          "参考配置：开发方称工具针对云端 Claude Opus 模型调校。",
          "证据：开发方公开了自己的基准测试记录。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、文档和官网。未做安装、运行或测量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Darkmoon 之前",
        "content": "**只测试您获得授权的系统。**",
        "items": [
          "授权：在许多国家，未经许可的测试属于违法行为，请先取得载明范围的书面授权。",
          "主机权限：默认的 [compose 文件](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml)挂载 Docker 套接字并使用主机网络，开发方建议使用专用机器或虚拟机。",
          "云端模型：隐私网关会遮盖识别出的信息，开发方称它只能降低暴露，不能保证。",
          "小模型：文档称 7B 和 13B 模型无法完成整套流程。",
          "结果：利用是否成功由智能体判断，每一项都需人工复核。"
        ],
        "note": "查阅日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "Darkmoon 是什么",
        "content": [
          "**模型负责规划，受控接口负责执行。** 开发方称所有操作经由有日志的 MCP 层进入 Docker 工具箱。",
          "社区版是命令行工具；开发方公开了自己的测试记录及其局限。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**安装过程从仓库构建一套 Docker 服务。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "前提",
            "说明": "Docker、Docker Compose、Git"
          },
          {
            "项目": "模型",
            "说明": "云端 API 密钥或本地服务器"
          },
          {
            "项目": "安装",
            "说明": "克隆仓库后运行 `./install.sh`"
          },
          {
            "项目": "下载",
            "说明": "[版本 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "项目": "官网",
            "说明": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "项目": "源代码",
            "说明": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux 是首选主机；文档也说明了 Windows 加 WSL 2 的用法。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自开发方描述，本文未做测试。**",
        "items": [
          "**覆盖范围：** Web、API、云、Active Directory、Kubernetes、CI/CD 和大模型接口。",
          "**报告：** 本地 Markdown 报告，列出发现与局限。",
          "**攻击路径：** 在工具记录支持之前仅标为可能。",
          "**集成：** GitHub Actions、GitLab CI、Jenkins 和代码编辑器。",
          "**仅 Pro：** 网页控制台和经审查的修复拉取请求。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**使用本地模型时，目标数据可留在本机。** 使用云端模型时，遮盖后的文本会发送给所选服务商。",
          "开发方说明遮盖依赖对格式的识别，少见的密钥形式可能漏过。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Strix](/zh/power-local-llm/strix-review)",
            "平台": "macOS、Windows、Linux",
            "价格/许可证": "命令行免费，云服务付费",
            "主要区别": "测试应用的智能体"
          },
          {
            "应用": "[PentAGI](/zh/power-local-llm/pentagi-review)",
            "平台": "macOS、Windows、Linux",
            "价格/许可证": "免费附 EULA，另有付费版",
            "主要区别": "带网页界面的自托管渗透智能体"
          },
          {
            "应用": "[HolmesGPT](/zh/power-local-llm/holmesgpt-review)",
            "平台": "macOS、Linux、Windows",
            "价格/许可证": "免费，Apache 2.0",
            "主要区别": "用于故障排查而非渗透测试"
          }
        ],
        "note": "请比较覆盖范围、许可证和安全设计。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Darkmoon 免费吗",
            "a": "社区版免费；Pro 版和托管服务收费。"
          },
          {
            "q": "适用什么许可证",
            "a": "1.7.0 版起为 AGPL-3.0，此前为 GPL-3.0。"
          },
          {
            "q": "能替代人工测试吗",
            "a": "不能，结果需人工复核，且没有独立基准测试。"
          },
          {
            "q": "本地模型需要什么硬件",
            "a": "对 30B 方案，开发方列出约 16 至 24 GB 显存和 32 至 64 GB 内存。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Darkmoon 适合任务授权明确、能把它隔离在专用机器上的安全人员。每项发现都应自行验证。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/ASCIT31/Dark-Moon), 2027年1月2日查阅。",
          "[版本发布页](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), 2027年1月2日查阅。",
          "[文档](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), 2027年1月2日查阅。",
          "[Compose 文件](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), 2027年1月2日查阅。",
          "[官方网站](https://dark-moon.org), 2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Strix 评测](/zh/power-local-llm/strix-review)",
          "[PentAGI 评测](/zh/power-local-llm/pentagi-review)",
          "[HolmesGPT 评测](/zh/power-local-llm/holmesgpt-review)",
          "[本地AI软件目录](/zh/directory): 完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-ar.webp",
    "title": "مراجعة Darkmoon: اختبار اختراق بالذكاء الاصطناعي بنماذج محلية",
    "seoTitle": "Darkmoon: اختبار اختراق بالذكاء الاصطناعي محلياً",
    "intro": "Darkmoon أداة مفتوحة المصدر من ASC-IT في تولوز تستخدم وكلاء ذكاء اصطناعي لإجراء اختبارات اختراق على أنظمة لديك تصريح باختبارها. أحدث إصدار هو [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0) بتاريخ 20 نوفمبر 2026، وآخر تحديث للشيفرة في 29 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/ASCIT31/Dark-Moon) و[التوثيق](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md) المطّلع عليهما في 2 يناير 2027، ولم تثبّت PromptQuorum الأداة ولم تشغّلها.",
    "metaDescription": "Darkmoon أداة مفتوحة المصدر لاختبار الاختراق بالذكاء الاصطناعي على أهداف مصرّح بها، مع نماذج محلية عبر Ollama وحدود الأمان.",
    "twitterDescription": "Darkmoon: اختبار اختراق مصرّح به بوكلاء، مع نماذج محلية.",
    "audience": "مختصو الأمن الذين يختبرون بتصريح خطي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Darkmoon",
    "targetKeywords": [
      "مراجعة Darkmoon",
      "اختبار اختراق بالذكاء الاصطناعي",
      "pentest محلي",
      "وكلاء اختبار الاختراق",
      "Darkmoon Ollama",
      "أداة مفتوحة المصدر"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**يطلق Darkmoon وكلاء أمنيين على هدف يحق لك اختباره ويوثّق كل نتيجة بأمرها ومخرجاتها.** **ومع نموذج محلي يمكن أن تبقى بيانات الهدف لديك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Darkmoon بنموذج محلي؟",
        "answer": "نعم عبر Ollama أو llama.cpp أو عنوان بصيغة OpenAI، لكن الشركة تقول إن النماذج الصغيرة لا تُكمل التقييم.",
        "bullets": [
          "أداة سطر أوامر تعمل في Docker.",
          "تذكر الشركة 50 وكيلاً متخصصاً.",
          "تُرفق كل نتيجة بالأمر الدقيق والمخرجات الخام.",
          "إصدار Pro المدفوع يضيف لوحة ويب."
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
        "label": "قبل تثبيت Darkmoon",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Darkmoon؟",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
            "text": "Darkmoon أداة ذاتية الاستضافة تؤتمت اختبار الاختراق بوكلاء ذكاء اصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تبحث عن ثغرات في أنظمتك وتعرض الأدلة ليتحقق منها إنسان."
          }
        ],
        "items": [
          "الترخيص: الإصدار المجتمعي برخصة AGPL-3.0، وسعر Pro المعلن 149 يورو شهرياً تُدفع سنوياً.",
          "النماذج المحلية: تذكر الشركة Qwen3-Coder-30B على بطاقة 24 جيجابايت خياراً فعالاً.",
          "الإعداد المرجعي: تقول الشركة إن الأداة مضبوطة على نماذج Claude Opus السحابية.",
          "الأدلة: تنشر الشركة نتائج قياساتها المرجعية الخاصة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى المستودع والتوثيق والموقع. لم يُثبَّت أو يُشغَّل أو يُقَس شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Darkmoon",
        "content": "**لا تختبر إلا أنظمة لديك تصريح باختبارها.**",
        "items": [
          "التصريح: الاختبار دون إذن مخالف للقانون في كثير من الدول، فاحصل أولاً على موافقة خطية بنطاق محدد.",
          "صلاحيات المضيف: يربط [ملف compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml) الافتراضي مقبس Docker ويستخدم شبكة المضيف، وتنصح الشركة بجهاز أو آلة افتراضية مخصصة.",
          "النماذج السحابية: تحجب بوابة الخصوصية القيم التي تتعرف عليها، وتقول الشركة إنها تقلل الانكشاف ولا تضمنه.",
          "النماذج الصغيرة: يذكر التوثيق أن نماذج 7B و13B لا تُنهي الحملة.",
          "النتائج: الاستغلال يقرره الوكيل، فيجب أن يراجع إنسان كل نتيجة."
        ],
        "note": "اطُّلع عليها في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "ما هو Darkmoon؟",
        "content": [
          "**النموذج يخطط وواجهة خاضعة للرقابة تنفّذ.** تقول الشركة إن كل إجراء يمر عبر طبقة MCP مسجَّلة إلى صندوق أدوات Docker.",
          "الإصدار المجتمعي أداة سطر أوامر، وتنشر الشركة تجاربها وحدودها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**يبني التثبيت حزمة Docker من المستودع.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "المتطلبات",
            "التفاصيل": "Docker وDocker Compose وGit"
          },
          {
            "البند": "النموذج",
            "التفاصيل": "مفتاح API سحابي أو خادم محلي"
          },
          {
            "البند": "التثبيت",
            "التفاصيل": "استنساخ المستودع ثم `./install.sh`"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[الإصدار 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "البند": "الشيفرة",
            "التفاصيل": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux هو المضيف الطبيعي، ويغطي التوثيق Windows مع WSL 2 أيضاً."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من وصف الشركة ولم يُختبر أي منها هنا.**",
        "items": [
          "**نطاق الوكلاء:** الويب وAPI والسحابة وActive Directory وKubernetes وCI/CD ونقاط النماذج اللغوية.",
          "**التقارير:** تقارير Markdown محلية تذكر النتائج والقيود.",
          "**مسارات الهجوم:** تُعدّ محتملة إلى أن تدعمها سجلات الأداة.",
          "**التكاملات:** GitHub Actions وGitLab CI وJenkins ومحررات الشيفرة.",
          "**في Pro فقط:** لوحة ويب وطلبات دمج للإصلاح تخضع للمراجعة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**مع نموذج محلي يمكن أن تبقى بيانات الهدف على جهازك.** ومع نموذج سحابي يُرسل نص محجوب إلى المزود المختار.",
          "تقول الشركة إن الحجب يعتمد على التعرف على الصيغة، فقد تمرّ أسرار غير معتادة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تدقّق الشيفرة."
          }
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
            "التطبيق": "[Strix](/ar/power-local-llm/strix-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "CLI مجاني وسحابة مدفوعة",
            "الفرق الأساسي": "وكلاء يختبرون التطبيقات"
          },
          {
            "التطبيق": "[PentAGI](/ar/power-local-llm/pentagi-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني بشروط EULA وإصدار مدفوع",
            "الفرق الأساسي": "وكلاء اختراق ذاتيو الاستضافة بواجهة ويب"
          },
          {
            "التطبيق": "[HolmesGPT](/ar/power-local-llm/holmesgpt-review)",
            "المنصات": "macOS وLinux وWindows",
            "السعر / الترخيص": "مجاني، Apache 2.0",
            "الفرق الأساسي": "للتحقيق في الأعطال لا للاختراق"
          }
        ],
        "note": "قارن النطاق والترخيص وتصميم الأمان. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Darkmoon مجاني؟",
            "a": "الإصدار المجتمعي مجاني، أما Pro والخدمات المُدارة فمدفوعة."
          },
          {
            "q": "ما الترخيص؟",
            "a": "AGPL-3.0 منذ الإصدار 1.7.0، وكان GPL-3.0 قبل ذلك."
          },
          {
            "q": "هل يغني عن مختبر بشري؟",
            "a": "لا، فالنتائج تحتاج إلى مراجعة بشرية ولا قياس مستقلاً."
          },
          {
            "q": "ما العتاد للنماذج المحلية؟",
            "a": "لخيار 30B تذكر الشركة نحو 16 إلى 24 جيجابايت VRAM و32 إلى 64 جيجابايت ذاكرة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Darkmoon موجّه لفرق أمن مكلفة رسمياً تستطيع عزله على جهاز خاص. عامل كل نتيجة على أنها خيط يجب التحقق منه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/ASCIT31/Dark-Moon), اطُّلع عليه في 2 يناير 2027.",
          "[صفحة الإصدار](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), اطُّلع عليه في 2 يناير 2027.",
          "[ملف Compose](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي](https://dark-moon.org), اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Strix](/ar/power-local-llm/strix-review)",
          "[مراجعة PentAGI](/ar/power-local-llm/pentagi-review)",
          "[مراجعة HolmesGPT](/ar/power-local-llm/holmesgpt-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dark-moon.org",
    "nugget": {
      "angle": "authorised penetration testing that can run on a local model",
      "fact": "Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them.",
      "sourceUrl": "https://github.com/ASCIT31/Dark-Moon",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/darkmoon-review-hero-ko.webp",
    "title": "Darkmoon 리뷰: 로컬 모델로 하는 AI 침투 테스트",
    "seoTitle": "Darkmoon 리뷰: 로컬 모델로 하는 AI 침투 테스트",
    "intro": "Darkmoon은 툴루즈의 ASC-IT가 만든 오픈 소스 도구로, 테스트 허가를 받은 시스템에 AI 에이전트가 침투 테스트를 수행합니다. 최신 버전은 2026년 11월 20일의 [1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)이며 코드는 2026년 12월 29일에 마지막으로 갱신되었습니다. 이 글은 2027년 1월 2일에 확인한 [저장소](https://github.com/ASCIT31/Dark-Moon)와 [문서](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md)를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Darkmoon은 허가된 대상을 위한 오픈 소스 AI 침투 테스트 도구입니다. Ollama와 llama.cpp 로컬 모델을 지원합니다. 필요한 장비와 안전 한계를 정리했습니다.",
    "twitterDescription": "Darkmoon: 허가된 대상의 AI 침투 테스트, 로컬 모델 가능.",
    "audience": "서면 허가를 받고 테스트하는 보안 담당자.",
    "readTime": "읽는 시간 5분",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Darkmoon 리뷰",
    "targetKeywords": [
      "Darkmoon 리뷰",
      "Darkmoon 펜테스트",
      "AI 침투 테스트",
      "로컬 LLM 펜테스트",
      "오픈 소스 펜테스트 에이전트",
      "Darkmoon Ollama"
    ],
    "current_models_mentioned": [
      "Qwen3-Coder-30B-A3B"
    ],
    "current_hardware_mentioned": [
      "24 GB GPU"
    ],
    "leadAnswerBlock": "**Darkmoon은 테스트 권한이 있는 대상에 보안 에이전트를 실행하고 발견마다 명령과 출력을 남깁니다.** **로컬 모델을 쓰면 대상 데이터를 내 쪽에 둘 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Darkmoon은 로컬 모델로 동작하나요",
        "answer": "Ollama, llama.cpp, OpenAI 형식 주소로 동작합니다. 다만 개발사는 작은 모델로는 평가를 끝낼 수 없다고 합니다.",
        "bullets": [
          "Docker에서 실행하는 명령줄 도구.",
          "개발사는 전문 에이전트 50개라고 밝힙니다.",
          "발견마다 정확한 명령과 원본 출력 제공.",
          "유료 Pro 판은 웹 대시보드를 추가합니다."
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
        "label": "Darkmoon 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Darkmoon란",
        "anchor": "what-is-darkmoon"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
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
            "text": "Darkmoon은 AI 에이전트로 침투 테스트를 자동화하는 셀프 호스팅 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 시스템의 약점을 찾아 사람이 확인할 증거를 보여줍니다."
          }
        ],
        "items": [
          "라이선스: Community 판은 AGPL-3.0. Pro는 연간 결제 기준 월 149유로로 표시됩니다.",
          "로컬 모델: 개발사는 24GB GPU 한 장의 Qwen3-Coder-30B를 효율적인 선택으로 꼽습니다.",
          "기준 구성: 개발사는 클라우드 Claude Opus에 맞춰 조정했다고 합니다.",
          "근거: 개발사는 자체 벤치마크 결과를 공개합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 문서, 공식 사이트를 바탕으로 했습니다. 설치, 실행, 측정은 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Darkmoon 설치 전 확인",
        "content": "**허가를 받은 시스템만 테스트하세요.**",
        "items": [
          "허가: 여러 나라에서 무단 테스트는 불법입니다. 먼저 범위를 정한 서면 허가를 받으세요.",
          "호스트 권한: 기본 [compose 파일](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml)은 Docker 소켓을 마운트하고 호스트 네트워크를 사용합니다. 개발사는 전용 장비나 VM을 권합니다.",
          "클라우드 모델: 프라이버시 게이트웨이는 인식한 값을 가리며, 개발사는 노출을 줄일 뿐 보장하지는 않는다고 설명합니다.",
          "작은 모델: 문서에 따르면 7B·13B 모델은 캠페인을 끝내지 못합니다.",
          "결과: 공격 성공 여부는 에이전트의 판단이므로 사람이 하나씩 검토해야 합니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-darkmoon",
        "title": "Darkmoon란",
        "content": [
          "**모델이 계획하고 통제된 인터페이스가 실행합니다.** 개발사에 따르면 모든 동작은 기록되는 MCP 계층을 거쳐 Docker 도구 상자로 전달됩니다.",
          "Community 판은 명령줄 도구이며 개발사는 자체 시험 기록과 한계를 공개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**설치하면 저장소에서 Docker 스택을 빌드합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "필요 항목",
            "내용": "Docker, Docker Compose, Git"
          },
          {
            "항목": "모델",
            "내용": "클라우드 API 키 또는 로컬 서버"
          },
          {
            "항목": "설치",
            "내용": "저장소 복제 후 `./install.sh`"
          },
          {
            "항목": "다운로드",
            "내용": "[릴리스 1.7.0](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0)"
          },
          {
            "항목": "웹사이트",
            "내용": "[dark-moon.org](https://dark-moon.org)"
          },
          {
            "항목": "소스 코드",
            "내용": "[ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon)"
          }
        ],
        "note": "Linux가 기본 호스트이며 문서는 WSL 2를 쓰는 Windows도 다룹니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**다음 기능은 개발사 설명에 따른 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**에이전트 범위:** 웹, API, 클라우드, Active Directory, Kubernetes, CI/CD, LLM 엔드포인트.",
          "**보고서:** 발견과 한계를 적은 로컬 Markdown 보고서.",
          "**공격 경로:** 기록이 뒷받침하기 전까지는 가능성으로 표시.",
          "**연동:** GitHub Actions, GitLab CI, Jenkins, 코드 편집기.",
          "**Pro 전용:** 웹 대시보드와 검토를 거치는 수정 풀 리퀘스트."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 모델을 쓰면 대상 데이터를 내 컴퓨터에 둘 수 있습니다.** 클라우드 모델에는 가려진 텍스트가 선택한 업체로 전송됩니다.",
          "개발사는 가리기가 형식 인식에 의존해 드문 형태의 비밀 값은 통과할 수 있다고 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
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
            "앱": "[Strix](/ko/power-local-llm/strix-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "CLI 무료, 클라우드 유료",
            "주요 차이": "애플리케이션을 검사하는 에이전트"
          },
          {
            "앱": "[PentAGI](/ko/power-local-llm/pentagi-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "EULA 조건 무료, 유료판",
            "주요 차이": "웹 화면이 있는 셀프 호스팅 펜테스트"
          },
          {
            "앱": "[HolmesGPT](/ko/power-local-llm/holmesgpt-review)",
            "플랫폼": "macOS, Linux, Windows",
            "가격 / 라이선스": "무료, Apache 2.0",
            "주요 차이": "장애 조사용이며 침투 테스트가 아님"
          }
        ],
        "note": "범위, 라이선스, 안전 설계를 비교하세요. 도구끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Darkmoon은 무료인가요",
            "a": "Community 판은 무료이고 Pro와 관리형 서비스는 유료입니다."
          },
          {
            "q": "어떤 라이선스인가요",
            "a": "1.7.0부터 AGPL-3.0이며 이전에는 GPL-3.0이었습니다."
          },
          {
            "q": "사람 테스터를 대신하나요",
            "a": "아니요. 결과는 사람이 검토해야 하며 독립 벤치마크도 없습니다."
          },
          {
            "q": "로컬 모델에 필요한 장비는",
            "a": "30B 선택에 대해 개발사는 VRAM 약 16~24GB, RAM 32~64GB를 제시합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Darkmoon은 명확한 위임을 받고 전용 장비에 격리해 쓸 수 있는 보안 담당자에게 맞습니다. 발견은 반드시 직접 검증하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/ASCIT31/Dark-Moon), 2027년 1월 2일 확인.",
          "[릴리스 페이지](https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0), 2027년 1월 2일 확인.",
          "[문서](https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md), 2027년 1월 2일 확인.",
          "[Compose 파일](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml), 2027년 1월 2일 확인.",
          "[공식 사이트](https://dark-moon.org), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Strix 리뷰](/ko/power-local-llm/strix-review)",
          "[PentAGI 리뷰](/ko/power-local-llm/pentagi-review)",
          "[HolmesGPT 리뷰](/ko/power-local-llm/holmesgpt-review)",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
