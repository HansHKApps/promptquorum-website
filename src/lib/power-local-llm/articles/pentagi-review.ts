// PentAGI review
// Slug: pentagi-review
// Sources read 2026-12-25 (no hands-on testing): https://pentagi.com, https://github.com/vxcontrol/pentagi, https://github.com/vxcontrol/pentagi/blob/main/EULA.md, https://pentagi.com/privacy/, https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0, https://github.com/vxcontrol/pentagi/issues/477
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://pentagi.com",
    "nugget": {
      "angle": "update checks send an installation summary",
      "fact": "The PentAGI privacy policy says the server reports its version, platform and a summary of configuration and usage within two minutes of starting and then every three hours, with no flow content; UPDATE_CHECK_INTERVAL=0 turns off the server checks but not the installer checks.",
      "sourceUrl": "https://pentagi.com/privacy/",
      "readDate": "2026-12-25"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "PentAGI Review: Its Update Check Sends a Usage Summary",
    "seoTitle": "PentAGI Review: Its Update Check Sends a Usage Summary",
    "intro": "[PentAGI](https://pentagi.com) is a self-hosted system in which a team of AI agents carries out penetration tests from a web interface, published under the MIT licence. It is for systems you own or have explicit written permission to test. This review is based on the official site, the repository and the licence texts; PromptQuorum has not installed or tested PentAGI.",
    "metaDescription": "PentAGI review: self-hosted AI penetration testing with Ollama or vLLM. Context size needed for local models, what update checks send and who may use it.",
    "twitterDescription": "PentAGI is a self-hosted AI agent platform for authorised testing. What local models need and what its update check reports.",
    "audience": "Security staff and administrators who want to host an agent platform themselves and plan to use local models.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pentagi review",
    "targetKeywords": [
      "pentagi review",
      "pentagi ollama",
      "pentagi install",
      "pentagi local llm",
      "pentagi requirements",
      "vxcontrol pentagi",
      "self-hosted ai pentest"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGI is a self-hosted web platform that runs AI agents for authorised penetration testing inside Docker.** **It can use local models, but the maker asks for a far larger context than Ollama’s defaults.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can PentAGI run with local models?",
        "answer": "Yes. The [README](https://github.com/vxcontrol/pentagi) documents Ollama and vLLM. It says models need larger context windows than default Ollama settings and describes custom models with 110K context.",
        "bullets": [
          "Needs Docker and Docker Compose, or Podman.",
          "The platform minimum excludes the model itself.",
          "Only for authorised testing."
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
        "label": "Before You Install PentAGI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is PentAGI?",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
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
            "text": "PentAGI takes a target and a goal in plain language, lets several AI agents plan and run the test in a container, and writes a report."
          },
          {
            "type": "plain-terms",
            "text": "It is a small security team in software that you host yourself: you say what you are allowed to test and it works through the steps."
          }
        ],
        "items": [
          "Hosting: your own server with Docker; web console included.",
          "Models: cloud providers, your own compatible gateway, or local Ollama and vLLM.",
          "Licence: MIT code plus an end user agreement; a paid Enterprise edition exists.",
          "Version: 2.3.0 of 8 December 2026, the latest upstream update.",
          "Data: flow content stays local unless a cloud feature or provider receives it; update checks report a summary."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested PentAGI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install PentAGI",
        "content": "**Check the update setting, Docker access and your model’s context first.**",
        "items": [
          "What the landing page does not lead with: the [privacy policy](https://pentagi.com/privacy/) says the server sends version, platform and a summary of settings and usage every three hours. `UPDATE_CHECK_INTERVAL=0` stops the server checks, not the installer’s.",
          "Local models: the [README](https://github.com/vxcontrol/pentagi) names a 110K context size and gives a 32B example that needs about 71 GB of video memory.",
          "Small models: the maker calls execution monitoring and task planning essential below 32B parameters, at two to three times the tokens and time.",
          "Be careful: access to the Docker socket is close to root access on the host. The README recommends a separate worker machine for agent containers.",
          "Alternatives: [Strix](/power-local-llm/strix-review) for a command-line tool, or [garak](/power-local-llm/garak-review) if the target is a language model."
        ],
        "note": "Read on 25 December 2026. Figures on model needs are the maker’s."
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "What Is PentAGI?",
        "content": [
          "**PentAGI is developed by VXControl, a company in Dubai, as a multi-agent system for authorised penetration testing.** According to the README, you describe a target and a goal, agents plan and execute steps with more than 20 security tools in an isolated Docker container, and a report is produced. These are the maker’s statements.",
          "Results and earlier approaches are stored in PostgreSQL with vector search, and an optional knowledge graph links hosts and findings. REST and GraphQL interfaces allow automation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The open-source edition is free; you supply the server and the model.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "[pentagi.com](https://pentagi.com) installer for Linux, macOS, Windows (Docker Compose)"
          },
          {
            "Item": "Website",
            "Details": "[pentagi.com](https://pentagi.com)"
          },
          {
            "Item": "Source code",
            "Details": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "Item": "Version",
            "Details": "[2.3.0, 8 December 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "Item": "Last update",
            "Details": "8 December 2026 (release)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "The documented minimum is 2 vCPU, 4 GB RAM and 20 GB of free disk, plus internet access for images and updates. The README also notes that macOS may flag a downloaded installer as malware and says to use only official links; the maintainers report no detections in their checks."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Agent roles.** Separate agents for research, coding, installation and testing.",
          "**Sandbox.** Commands run in containers, not on the host.",
          "**Memory.** Stored results can be searched by later runs.",
          "**Limits.** Turn limits and repeat detection stop stuck agents.",
          "**Reports.** Web view with Markdown and PDF download."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Data of your runs stays in your installation unless you send it on.** The privacy policy says prompts and results go to the AI providers and search engines you configure, and to PentAGI Cloud only for features that use it. With a local model and no such services, the model traffic stays on your network.",
          "The [End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), version 1.0 of 2 December 2026, applies on top of the MIT licence to the Docker images and web interface. It allows use only for lawful penetration testing with permission and places responsibility for agent actions on the user."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Security teams** that want to host the platform on their own servers.",
          "**Researchers** with written permission for the targets they test.",
          "**Operators with a strong GPU or a cloud model,** given the context requirement."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**User report.** [Issue 477](https://github.com/vxcontrol/pentagi/issues/477), open when read, says agents on local Ollama returned tool calls as plain text so the run stalled.",
          "**No guarantee.** A finished report does not show that a system is secure.",
          "**Not a simulation product.** The README says it is not a breach and attack simulation tool with predefined campaigns.",
          "**No testing.** PromptQuorum ran no flow, so result quality and speed are not assessed."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Strix](/power-local-llm/strix-review)",
            "Platforms": "macOS / Windows / Linux + Docker",
            "License": "Apache-2.0",
            "Key difference": "Command-line tool for testing applications, lighter to set up"
          },
          {
            "App": "[garak](/power-local-llm/garak-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Tests a language model for weaknesses rather than a system"
          }
        ],
        "note": "These tools differ in scope; none was tested against PentAGI."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is PentAGI free?",
            "a": "The open-source edition under MIT is free. PentAGI Enterprise is proprietary; the release notes mention a free key for personal, non-commercial evaluation."
          },
          {
            "q": "Does PentAGI need the internet?",
            "a": "The README lists internet access for images and updates. It also describes air-gapped use with local inference as a goal of its supervision features."
          },
          {
            "q": "Who is behind PentAGI?",
            "a": "VXControl L.L.C-FZ, a company registered in the Meydan Free Zone in Dubai, per the privacy policy and terms."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PentAGI suits teams that want a full self-hosted platform and can operate Docker safely. Plan model hardware around the context requirement, decide on update checks before first start and test only with written permission."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[PentAGI website](https://pentagi.com) — official site, read 25 December 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: requirements, installation and local models",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — acceptable use and data statements",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — data handling and update checks",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — current version, 8 December 2026",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — user report on local Ollama tool calls"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Strix Review](/power-local-llm/strix-review) — a command-line agent tool for application testing.",
          "[garak Review](/power-local-llm/garak-review) — a scanner for testing language models.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "PentAGI Review: Its Update Check Sends a Usage Summary",
      "description": "PentAGI review: self-hosted AI penetration testing with Ollama or vLLM. Context size needed for local models, what update checks send and who may use it.",
      "url": "https://www.promptquorum.com/power-local-llm/pentagi-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "PentAGI",
          "url": "https://pentagi.com"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/pentagi-review"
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
          "name": "PentAGI Review",
          "item": "https://www.promptquorum.com/power-local-llm/pentagi-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "PentAGI Rezension: Update-Check meldet Nutzungsdaten",
    "seoTitle": "PentAGI Rezension: Update-Check meldet Nutzungsdaten",
    "intro": "[PentAGI](https://pentagi.com) ist ein selbst gehostetes System, in dem ein Team von KI-Agenten über eine Weboberfläche Penetrationstests durchführt; der Code steht unter der MIT-Lizenz. Es ist für Systeme gedacht, die Ihnen gehören oder für die eine ausdrückliche schriftliche Erlaubnis vorliegt. Diese Rezension stützt sich auf die offizielle Website, das Repository und die Lizenztexte; PromptQuorum hat PentAGI weder installiert noch getestet.",
    "metaDescription": "PentAGI Rezension: selbst gehostete KI-Penetrationstests mit Ollama oder vLLM. Nötiger Kontext für lokale Modelle, Inhalt der Update-Checks, Nutzung.",
    "twitterDescription": "PentAGI ist eine selbst gehostete Agentenplattform für genehmigte Tests. Was lokale Modelle brauchen und was der Update-Check meldet.",
    "audience": "Sicherheitsverantwortliche und Administratoren, die eine Agentenplattform selbst betreiben und lokale Modelle nutzen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pentagi rezension",
    "targetKeywords": [
      "pentagi rezension",
      "pentagi ollama",
      "pentagi installieren",
      "pentagi lokales llm",
      "pentagi anforderungen",
      "vxcontrol pentagi",
      "ki pentest selbst hosten"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGI ist eine selbst gehostete Web-Plattform, die KI-Agenten für genehmigte Penetrationstests in Docker ausführt.** **Lokale Modelle sind möglich, doch der Hersteller verlangt deutlich mehr Kontext als die Ollama-Voreinstellung.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft PentAGI mit lokalen Modellen?",
        "answer": "Ja. Das [README](https://github.com/vxcontrol/pentagi) dokumentiert Ollama und vLLM. Demnach brauchen die Modelle größere Kontextfenster als bei Ollama voreingestellt; beschrieben werden eigene Modelle mit 110K Kontext.",
        "bullets": [
          "Benötigt Docker mit Docker Compose oder Podman.",
          "Die Mindestanforderungen enthalten das Modell nicht.",
          "Nur für genehmigte Tests."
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
        "label": "Vor der Installation von PentAGI",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist PentAGI?",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "PentAGI nimmt Ziel und Auftrag in Alltagssprache entgegen, lässt mehrere KI-Agenten den Test in einem Container planen und ausführen und erstellt einen Bericht."
          },
          {
            "type": "plain-terms",
            "text": "Es ist eine kleine Sicherheitsabteilung als Software, die Sie selbst betreiben: Sie nennen, was Sie testen dürfen, und sie arbeitet die Schritte ab."
          }
        ],
        "items": [
          "Betrieb: eigener Server mit Docker; Webkonsole inbegriffen.",
          "Modelle: Cloud-Anbieter, eigener kompatibler Gateway oder lokal Ollama und vLLM.",
          "Lizenz: MIT-Code plus Endnutzervereinbarung; dazu eine kostenpflichtige Enterprise-Edition.",
          "Version: 2.3.0 vom 8. Dezember 2026, das letzte Update des Projekts.",
          "Daten: Inhalte bleiben lokal, sofern kein Cloud-Dienst oder Anbieter sie erhält; Update-Checks melden eine Zusammenfassung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat PentAGI weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von PentAGI",
        "content": "**Prüfen Sie zuerst Update-Einstellung, Docker-Zugriff und den Kontext Ihres Modells.**",
        "items": [
          "Was die Startseite nicht in den Vordergrund stellt: Laut [Datenschutzerklärung](https://pentagi.com/privacy/) sendet der Server alle drei Stunden Version, Plattform und eine Zusammenfassung von Einstellungen und Nutzung. `UPDATE_CHECK_INTERVAL=0` stoppt die Server-Checks, nicht die des Installers.",
          "Lokale Modelle: Das [README](https://github.com/vxcontrol/pentagi) nennt 110K Kontext und zeigt ein 32B-Beispiel mit rund 71 GB Grafikspeicher.",
          "Kleine Modelle: Unter 32B Parametern nennt der Hersteller Ausführungsüberwachung und Aufgabenplanung unverzichtbar, bei zwei- bis dreifachem Token- und Zeitbedarf.",
          "Vorsicht: Zugriff auf den Docker-Socket kommt Root-Rechten auf dem Host nahe. Das README empfiehlt eine separate Worker-Maschine für Agenten-Container.",
          "Alternativen: [Strix](/de/power-local-llm/strix-review) als Kommandozeilenwerkzeug oder [garak](/de/power-local-llm/garak-review), wenn das Ziel ein Sprachmodell ist."
        ],
        "note": "Gelesen am 25. Dezember 2026. Angaben zum Modellbedarf stammen vom Hersteller."
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "Was ist PentAGI?",
        "content": [
          "**PentAGI wird von VXControl, einem Unternehmen in Dubai, als Multi-Agenten-System für genehmigte Penetrationstests entwickelt.** Laut README beschreiben Sie Ziel und Auftrag, die Agenten planen und führen Schritte mit über 20 Sicherheitswerkzeugen in einem isolierten Docker-Container aus und erstellen einen Bericht. Das sind Herstellerangaben.",
          "Ergebnisse und frühere Vorgehensweisen liegen in PostgreSQL mit Vektorsuche, ein optionaler Wissensgraph verknüpft Hosts und Funde. REST und GraphQL erlauben Automatisierung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Open-Source-Edition ist kostenlos; Server und Modell stellen Sie selbst.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Details": "Installer von [pentagi.com](https://pentagi.com) für Linux, macOS, Windows (Docker Compose)"
          },
          {
            "Punkt": "Website",
            "Details": "[pentagi.com](https://pentagi.com)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "Punkt": "Version",
            "Details": "[2.3.0, 8. Dezember 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "Punkt": "Letztes Update",
            "Details": "8. Dezember 2026 (Release)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "Dokumentiertes Minimum sind 2 vCPU, 4 GB RAM und 20 GB freier Speicher, dazu Internet für Images und Updates. Das README weist außerdem darauf hin, dass macOS einen Installer als Schadsoftware melden kann, und rät zu offiziellen Links; die Betreuer berichten, in ihren Prüfungen nichts gefunden zu haben."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "items": [
          "**Agentenrollen.** Eigene Agenten für Recherche, Programmierung, Installation und Tests.",
          "**Sandbox.** Befehle laufen in Containern, nicht auf dem Host.",
          "**Gedächtnis.** Gespeicherte Ergebnisse sind in späteren Läufen durchsuchbar.",
          "**Grenzen.** Rundenlimits und Wiederholungserkennung stoppen festhängende Agenten.",
          "**Berichte.** Webansicht mit Download als Markdown und PDF."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Daten Ihrer Läufe bleiben in Ihrer Installation, solange Sie sie nicht weitergeben.** Laut Datenschutzerklärung gehen Prompts und Ergebnisse an die konfigurierten KI-Anbieter und Suchdienste und an PentAGI Cloud nur bei Funktionen, die sie nutzen. Mit lokalem Modell und ohne solche Dienste bleibt der Modellverkehr in Ihrem Netz.",
          "Die [Endnutzervereinbarung](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), Version 1.0 vom 2. Dezember 2026, gilt für Docker-Images und Weboberfläche zusätzlich zur MIT-Lizenz. Sie erlaubt nur rechtmäßige, genehmigte Penetrationstests und weist die Verantwortung für Aktionen der Agenten dem Nutzer zu."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Sicherheitsteams,** die die Plattform auf eigenen Servern betreiben wollen.",
          "**Forschende** mit schriftlicher Erlaubnis für ihre Testziele.",
          "**Betreiber mit starker GPU oder Cloud-Modell,** wegen des Kontextbedarfs."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Nutzerbericht.** Laut [Issue 477](https://github.com/vxcontrol/pentagi/issues/477), beim Lesen offen, gaben Agenten mit lokalem Ollama Werkzeugaufrufe als Klartext zurück, sodass der Lauf stockte.",
          "**Keine Garantie.** Ein fertiger Bericht belegt nicht, dass ein System sicher ist.",
          "**Kein Simulationsprodukt.** Laut README ist es kein Breach-and-Attack-Simulation-Werkzeug mit vordefinierten Kampagnen.",
          "**Nicht getestet.** PromptQuorum hat keinen Lauf ausgeführt; Qualität und Tempo sind nicht bewertet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Strix](/de/power-local-llm/strix-review)",
            "Plattformen": "macOS / Windows / Linux + Docker",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Kommandozeilenwerkzeug für Anwendungstests, einfacher einzurichten"
          },
          {
            "App": "[garak](/de/power-local-llm/garak-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Prüft ein Sprachmodell auf Schwächen statt ein System"
          }
        ],
        "note": "Die Werkzeuge haben unterschiedliche Aufgaben; keines wurde gegen PentAGI getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist PentAGI kostenlos?",
            "a": "Die Open-Source-Edition unter MIT ist kostenlos. PentAGI Enterprise ist proprietär; die Release-Notizen nennen einen kostenlosen Schlüssel zur privaten, nicht kommerziellen Erprobung."
          },
          {
            "q": "Braucht PentAGI Internet?",
            "a": "Das README nennt Internet für Images und Updates und beschreibt den abgeschotteten Betrieb mit lokalen Modellen als Ziel seiner Überwachungsfunktionen."
          },
          {
            "q": "Wer steht hinter PentAGI?",
            "a": "VXControl L.L.C-FZ, laut Datenschutzerklärung und Bedingungen in der Meydan Free Zone in Dubai registriert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "PentAGI passt zu Teams, die eine vollständige selbst gehostete Plattform wollen und Docker sicher betreiben können. Planen Sie die Modell-Hardware nach dem Kontextbedarf, entscheiden Sie vor dem ersten Start über Update-Checks und testen Sie nur mit schriftlicher Erlaubnis."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[PentAGI website](https://pentagi.com) — offizielle Website, gelesen am 25. Dezember 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: Anforderungen, Installation, lokale Modelle",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — zulässige Nutzung und Datenangaben",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — Datenverarbeitung und Update-Checks",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — aktuelle Version vom 8. Dezember 2026",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — Nutzerbericht zu Ollama-Werkzeugaufrufen"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Strix Rezension](/de/power-local-llm/strix-review) — Agentenwerkzeug für die Kommandozeile zum Testen von Anwendungen.",
          "[garak Rezension](/de/power-local-llm/garak-review) — Scanner zum Prüfen von Sprachmodellen.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — das vollständige Verzeichnis lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Avis PentAGI : des données d’usage sont envoyées",
    "seoTitle": "Avis PentAGI : des données d’usage sont envoyées",
    "intro": "[PentAGI](https://pentagi.com) est un système auto-hébergé dans lequel une équipe d’agents IA mène des tests d’intrusion depuis une interface web ; le code est sous licence MIT. Il est destiné aux systèmes qui vous appartiennent ou pour lesquels vous avez une autorisation écrite explicite. Cet avis repose sur le site officiel, le dépôt et les textes de licence ; PromptQuorum n’a ni installé ni testé PentAGI.",
    "metaDescription": "Avis PentAGI : tests d’intrusion IA auto-hébergés avec Ollama ou vLLM. Contexte requis en local, contenu des vérifications de mise à jour, usage.",
    "twitterDescription": "PentAGI est une plateforme d’agents auto-hébergée pour des tests autorisés. Exigences en local et contenu de la vérification de mise à jour.",
    "audience": "Responsables sécurité et administrateurs qui veulent héberger eux-mêmes une plateforme d’agents et utiliser des modèles locaux.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis pentagi",
    "targetKeywords": [
      "avis pentagi",
      "pentagi ollama",
      "installer pentagi",
      "pentagi llm local",
      "pentagi configuration requise",
      "vxcontrol pentagi",
      "pentest ia auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGI est une plateforme web auto-hébergée qui exécute des agents IA pour des tests d’intrusion autorisés, dans Docker.** **Les modèles locaux sont possibles, mais l’éditeur demande un contexte bien plus grand que les réglages par défaut d’Ollama.**",
    "quickAnswerTop": {
      "fr": {
        "question": "PentAGI fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui. Le [README](https://github.com/vxcontrol/pentagi) documente Ollama et vLLM. Il indique que les modèles ont besoin d’une fenêtre de contexte plus grande que celle d’Ollama par défaut et décrit des modèles personnalisés à 110K.",
        "bullets": [
          "Nécessite Docker avec Docker Compose, ou Podman.",
          "Le minimum de la plateforme n’inclut pas le modèle.",
          "Réservé aux tests autorisés."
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
        "label": "Avant d’installer PentAGI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que PentAGI ?",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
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
        "label": "Lectures associées",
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
            "text": "PentAGI reçoit une cible et un objectif en langage courant, fait planifier et exécuter le test par plusieurs agents IA dans un conteneur, puis rédige un rapport."
          },
          {
            "type": "plain-terms",
            "text": "C’est une petite équipe de sécurité logicielle que vous hébergez : vous indiquez ce que vous avez le droit de tester et elle déroule les étapes."
          }
        ],
        "items": [
          "Hébergement : votre propre serveur avec Docker ; console web incluse.",
          "Modèles : fournisseurs cloud, passerelle compatible, ou Ollama et vLLM en local.",
          "Licence : code MIT plus contrat d’utilisateur final ; une édition Enterprise payante existe.",
          "Version : 2.3.0 du 8 décembre 2026, dernière mise à jour du projet.",
          "Données : le contenu reste local sauf envoi à un service cloud ou fournisseur ; les vérifications de mise à jour transmettent un résumé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources listées ci-dessous, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé PentAGI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer PentAGI",
        "content": "**Vérifiez d’abord le réglage de mise à jour, l’accès Docker et le contexte de votre modèle.**",
        "items": [
          "Ce que la page d’accueil ne met pas en avant : la [politique de confidentialité](https://pentagi.com/privacy/) indique que le serveur envoie toutes les trois heures version, plateforme et résumé des réglages et de l’usage. `UPDATE_CHECK_INTERVAL=0` arrête les vérifications du serveur, pas celles de l’installateur.",
          "Modèles locaux : le [README](https://github.com/vxcontrol/pentagi) cite un contexte de 110K et un exemple 32B demandant environ 71 Go de mémoire vidéo.",
          "Petits modèles : sous 32B de paramètres, l’éditeur juge indispensables la surveillance d’exécution et la planification des tâches, pour deux à trois fois plus de jetons et de temps.",
          "Prudence : l’accès au socket Docker équivaut presque à un accès root à la machine. Le README recommande une machine worker séparée.",
          "Alternatives : [Strix](/fr/power-local-llm/strix-review) en ligne de commande, ou [garak](/fr/power-local-llm/garak-review) si la cible est un modèle de langage."
        ],
        "note": "Lu le 25 décembre 2026. Les chiffres sur les modèles viennent de l’éditeur."
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "Qu’est-ce que PentAGI ?",
        "content": [
          "**PentAGI est développé par VXControl, société de Dubaï, comme système multi-agents pour des tests d’intrusion autorisés.** Selon le README, vous décrivez cible et objectif, les agents planifient et exécutent les étapes avec plus de 20 outils de sécurité dans un conteneur Docker isolé, puis produisent un rapport. Ce sont les déclarations de l’éditeur.",
          "Les résultats et approches passées sont stockés dans PostgreSQL avec recherche vectorielle, et un graphe de connaissances optionnel relie hôtes et constats. Des interfaces REST et GraphQL permettent l’automatisation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’édition open source est gratuite ; vous fournissez le serveur et le modèle.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "Installateur [pentagi.com](https://pentagi.com) pour Linux, macOS, Windows (Docker Compose)"
          },
          {
            "Élément": "Site web",
            "Détails": "[pentagi.com](https://pentagi.com)"
          },
          {
            "Élément": "Code source",
            "Détails": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "Élément": "Version",
            "Détails": "[2.3.0, 8 décembre 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "8 décembre 2026 (publication)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "Le minimum documenté est de 2 vCPU, 4 Go de RAM et 20 Go d’espace libre, plus Internet pour les images et mises à jour. Le README signale aussi que macOS peut déclarer un installateur comme logiciel malveillant et demande d’utiliser les liens officiels ; les mainteneurs disent n’avoir rien détecté."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Rôles d’agents.** Agents distincts pour la recherche, le code, l’installation et le test.",
          "**Bac à sable.** Les commandes s’exécutent dans des conteneurs et non sur l’hôte.",
          "**Mémoire.** Les résultats enregistrés sont consultables par les analyses suivantes.",
          "**Limites.** Nombre de tours et détection de répétitions stoppent les agents bloqués.",
          "**Rapports.** Vue web avec téléchargement en Markdown et PDF."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les données de vos analyses restent dans votre installation sauf transmission de votre part.** Selon la politique de confidentialité, requêtes et résultats vont aux fournisseurs d’IA et moteurs de recherche que vous configurez, et à PentAGI Cloud seulement pour les fonctions qui l’utilisent. Avec un modèle local et sans ces services, le trafic du modèle reste sur votre réseau.",
          "Le [contrat d’utilisateur final](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), version 1.0 du 2 décembre 2026, s’ajoute à la licence MIT pour les images Docker et l’interface web. Il n’autorise que des tests d’intrusion licites et autorisés et laisse à l’utilisateur la responsabilité des actions des agents."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Équipes sécurité** voulant héberger la plateforme sur leurs serveurs.",
          "**Chercheurs** disposant d’une autorisation écrite pour leurs cibles.",
          "**Exploitants avec un GPU puissant ou un modèle cloud,** vu le contexte requis."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Retour d’utilisateur.** Le [ticket 477](https://github.com/vxcontrol/pentagi/issues/477), ouvert à la lecture, indique que des agents sous Ollama local renvoyaient les appels d’outils en texte brut, ce qui bloquait l’analyse.",
          "**Aucune garantie.** Un rapport terminé ne prouve pas qu’un système est sûr.",
          "**Pas un outil de simulation.** Le README dit qu’il ne s’agit pas d’un produit de simulation d’attaques à campagnes prédéfinies.",
          "**Non testé.** PromptQuorum n’a lancé aucune analyse ; qualité et vitesse ne sont pas évaluées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Strix](/fr/power-local-llm/strix-review)",
            "Plateformes": "macOS / Windows / Linux + Docker",
            "Licence": "Apache-2.0",
            "Différence principale": "Outil en ligne de commande pour tester des applications, plus simple à installer"
          },
          {
            "Application": "[garak](/fr/power-local-llm/garak-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Teste les faiblesses d’un modèle de langage et non d’un système"
          }
        ],
        "note": "Ces outils n’ont pas le même périmètre ; aucun n’a été comparé à PentAGI en test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "PentAGI est-il gratuit ?",
            "a": "L’édition open source sous MIT est gratuite. PentAGI Enterprise est propriétaire ; les notes de version mentionnent une clé gratuite pour une évaluation personnelle non commerciale."
          },
          {
            "q": "PentAGI a-t-il besoin d’Internet ?",
            "a": "Le README cite Internet pour les images et mises à jour et présente l’usage isolé avec modèles locaux comme un objectif de ses fonctions de supervision."
          },
          {
            "q": "Qui est derrière PentAGI ?",
            "a": "VXControl L.L.C-FZ, société enregistrée dans la Meydan Free Zone à Dubaï, selon la politique de confidentialité et les conditions."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PentAGI convient aux équipes qui veulent une plateforme complète auto-hébergée et savent exploiter Docker sans risque. Dimensionnez le matériel selon le contexte requis, réglez les vérifications de mise à jour avant le premier démarrage et ne testez qu’avec une autorisation écrite."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[PentAGI website](https://pentagi.com) — site officiel, lu le 25 décembre 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README : prérequis, installation, modèles locaux",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — usage autorisé et données",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — traitement des données et mises à jour",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — version actuelle du 8 décembre 2026",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — retour d’utilisateur sur Ollama local"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Strix](/fr/power-local-llm/strix-review) — un outil d’agents en ligne de commande pour tester des applications.",
          "[Avis sur garak](/fr/power-local-llm/garak-review) — un scanner pour tester des modèles de langage.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Reseña de PentAGI: su actualización envía un resumen",
    "seoTitle": "Reseña de PentAGI: su actualización envía un resumen",
    "intro": "[PentAGI](https://pentagi.com) es un sistema autoalojado en el que un equipo de agentes de IA realiza pruebas de penetración desde una interfaz web; el código usa la licencia MIT. Está pensado para sistemas propios o con permiso explícito por escrito. Esta reseña se basa en el sitio oficial, el repositorio y los textos de licencia; PromptQuorum no ha instalado ni probado PentAGI.",
    "metaDescription": "Reseña de PentAGI: pruebas de penetración con IA autoalojadas, con Ollama o vLLM. Contexto necesario en local, qué envía la comprobación y quién puede.",
    "twitterDescription": "PentAGI es una plataforma de agentes autoalojada para pruebas autorizadas. Qué piden los modelos locales y qué envía la actualización.",
    "audience": "Responsables de seguridad y administradores que quieren alojar una plataforma de agentes y usar modelos locales.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña pentagi",
    "targetKeywords": [
      "reseña pentagi",
      "pentagi ollama",
      "instalar pentagi",
      "pentagi llm local",
      "pentagi requisitos",
      "vxcontrol pentagi",
      "pentest ia autoalojado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGI es una plataforma web autoalojada que ejecuta agentes de IA para pruebas de penetración autorizadas dentro de Docker.** **Admite modelos locales, pero el fabricante pide mucho más contexto que el predeterminado de Ollama.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona PentAGI con modelos locales?",
        "answer": "Sí. El [README](https://github.com/vxcontrol/pentagi) documenta Ollama y vLLM. Indica que los modelos necesitan ventanas de contexto mayores que las predeterminadas de Ollama y describe modelos personalizados de 110K.",
        "bullets": [
          "Necesita Docker con Docker Compose, o Podman.",
          "El mínimo de la plataforma no incluye el modelo.",
          "Solo para pruebas autorizadas."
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
        "label": "Antes de instalar PentAGI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es PentAGI?",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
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
            "text": "PentAGI recibe un objetivo en lenguaje corriente, deja que varios agentes de IA planifiquen y ejecuten la prueba en un contenedor y redacta un informe."
          },
          {
            "type": "plain-terms",
            "text": "Es un pequeño equipo de seguridad en software que alojas tú: indicas lo que puedes probar y va ejecutando los pasos."
          }
        ],
        "items": [
          "Alojamiento: tu propio servidor con Docker; incluye consola web.",
          "Modelos: proveedores en la nube, una pasarela compatible u Ollama y vLLM en local.",
          "Licencia: código MIT más un acuerdo de usuario final; existe una edición Enterprise de pago.",
          "Versión: 2.3.0 del 8 de diciembre de 2026, la última actualización del proyecto.",
          "Datos: el contenido queda en local salvo envío a la nube o a un proveedor; las comprobaciones de actualización envían un resumen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las fuentes citadas abajo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado PentAGI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar PentAGI",
        "content": "**Comprueba antes el ajuste de actualización, el acceso a Docker y el contexto de tu modelo.**",
        "items": [
          "Lo que la portada no destaca: la [política de privacidad](https://pentagi.com/privacy/) dice que el servidor envía cada tres horas versión, plataforma y un resumen de ajustes y uso. `UPDATE_CHECK_INTERVAL=0` detiene las del servidor, no las del instalador.",
          "Modelos locales: el [README](https://github.com/vxcontrol/pentagi) cita un contexto de 110K y un ejemplo de 32B que necesita unos 71 GB de memoria de vídeo.",
          "Modelos pequeños: por debajo de 32B parámetros el fabricante considera esenciales la supervisión de ejecución y la planificación, a cambio de dos o tres veces más tokens y tiempo.",
          "Cuidado: el acceso al socket de Docker equivale casi a ser root en la máquina. El README recomienda una máquina worker aparte.",
          "Alternativas: [Strix](/es/power-local-llm/strix-review) como herramienta de terminal, o [garak](/es/power-local-llm/garak-review) si el objetivo es un modelo de lenguaje."
        ],
        "note": "Leído el 25 de diciembre de 2026. Las cifras sobre modelos son del fabricante."
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "¿Qué es PentAGI?",
        "content": [
          "**PentAGI lo desarrolla VXControl, una empresa de Dubái, como sistema multiagente para pruebas de penetración autorizadas.** Según el README, describes el objetivo, los agentes planifican y ejecutan pasos con más de 20 herramientas de seguridad en un contenedor Docker aislado y generan un informe. Son afirmaciones del fabricante.",
          "Los resultados y enfoques anteriores se guardan en PostgreSQL con búsqueda vectorial y un grafo de conocimiento opcional enlaza equipos y hallazgos. Las interfaces REST y GraphQL permiten automatizar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La edición de código abierto es gratuita; tú pones el servidor y el modelo.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "Instalador de [pentagi.com](https://pentagi.com) para Linux, macOS y Windows (Docker Compose)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[pentagi.com](https://pentagi.com)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "Elemento": "Versión",
            "Detalles": "[2.3.0, 8 de diciembre de 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "Elemento": "Última actualización",
            "Detalles": "8 de diciembre de 2026 (versión)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "El mínimo documentado es de 2 vCPU, 4 GB de RAM y 20 GB libres, además de Internet para imágenes y actualizaciones. El README advierte también de que macOS puede marcar un instalador como malware y pide usar solo enlaces oficiales; los responsables dicen no haber detectado nada."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Roles de agentes.** Agentes distintos para investigar, programar, instalar y probar.",
          "**Entorno aislado.** Los comandos se ejecutan en contenedores, no en el equipo anfitrión.",
          "**Memoria.** Los resultados guardados se pueden consultar en ejecuciones posteriores.",
          "**Límites.** Topes de turnos y detección de repeticiones frenan agentes atascados.",
          "**Informes.** Vista web con descarga en Markdown y PDF."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los datos de tus ejecuciones se quedan en tu instalación salvo que los envíes.** Según la política de privacidad, las peticiones y resultados van a los proveedores de IA y buscadores que configures, y a PentAGI Cloud solo en las funciones que lo usan. Con un modelo local y sin esos servicios, el tráfico del modelo queda en tu red.",
          "El [acuerdo de usuario final](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), versión 1.0 del 2 de diciembre de 2026, se suma a la licencia MIT en las imágenes Docker y la interfaz web. Solo permite pruebas de penetración lícitas y autorizadas y hace responsable al usuario de las acciones de los agentes."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos de seguridad** que quieran alojar la plataforma en sus servidores.",
          "**Investigadores** con permiso escrito para sus objetivos.",
          "**Operadores con una GPU potente o un modelo en la nube,** por el contexto exigido."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Informe de usuario.** La [incidencia 477](https://github.com/vxcontrol/pentagi/issues/477), abierta al leerla, dice que los agentes con Ollama local devolvían las llamadas a herramientas como texto y la ejecución se atascaba.",
          "**Sin garantías.** Un informe terminado no demuestra que un sistema sea seguro.",
          "**No es un simulador.** El README aclara que no es un producto de simulación de ataques con campañas predefinidas.",
          "**Sin pruebas.** PromptQuorum no ejecutó ningún flujo; calidad y velocidad no se han evaluado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Strix](/es/power-local-llm/strix-review)",
            "Plataformas": "macOS / Windows / Linux + Docker",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Herramienta de terminal para probar aplicaciones, más fácil de instalar"
          },
          {
            "Aplicación": "[garak](/es/power-local-llm/garak-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Prueba las debilidades de un modelo de lenguaje, no de un sistema"
          }
        ],
        "note": "Estas herramientas tienen alcances distintos; ninguna se probó frente a PentAGI."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿PentAGI es gratis?",
            "a": "La edición de código abierto bajo MIT es gratuita. PentAGI Enterprise es propietaria; las notas de versión mencionan una clave gratuita para evaluación personal no comercial."
          },
          {
            "q": "¿Necesita PentAGI Internet?",
            "a": "El README cita Internet para imágenes y actualizaciones y presenta el uso aislado con modelos locales como objetivo de sus funciones de supervisión."
          },
          {
            "q": "¿Quién está detrás de PentAGI?",
            "a": "VXControl L.L.C-FZ, registrada en la Meydan Free Zone de Dubái, según la política de privacidad y los términos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "PentAGI encaja en equipos que quieren una plataforma completa autoalojada y saben manejar Docker con seguridad. Dimensiona el hardware según el contexto exigido, decide las comprobaciones de actualización antes del primer arranque y prueba solo con permiso escrito."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[PentAGI website](https://pentagi.com) — sitio oficial, leído el 25 de diciembre de 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: requisitos, instalación y modelos locales",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — uso permitido y datos",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — tratamiento de datos y actualizaciones",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — versión actual del 8 de diciembre de 2026",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — informe de usuario sobre Ollama local"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Strix](/es/power-local-llm/strix-review) — una herramienta de agentes de terminal para probar aplicaciones.",
          "[Reseña de garak](/es/power-local-llm/garak-review) — un escáner para probar modelos de lenguaje.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Análise do PentAGI: a atualização envia um resumo",
    "seoTitle": "Análise do PentAGI: a atualização envia um resumo",
    "intro": "O [PentAGI](https://pentagi.com) é um sistema auto-hospedado em que uma equipe de agentes de IA faz testes de intrusão por uma interface web; o código usa a licença MIT. Destina-se a sistemas seus ou com autorização explícita por escrito. Esta análise se baseia no site oficial, no repositório e nos textos de licença; a PromptQuorum não instalou nem testou o PentAGI.",
    "metaDescription": "Análise do PentAGI: testes de intrusão com IA auto-hospedados, com Ollama ou vLLM. Contexto necessário localmente, o que a checagem envia e quem usa.",
    "twitterDescription": "O PentAGI é uma plataforma de agentes auto-hospedada para testes autorizados. O que modelos locais exigem e o que a checagem envia.",
    "audience": "Equipes de segurança e administradores que querem hospedar uma plataforma de agentes e usar modelos locais.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise pentagi",
    "targetKeywords": [
      "análise pentagi",
      "pentagi ollama",
      "instalar pentagi",
      "pentagi llm local",
      "pentagi requisitos",
      "vxcontrol pentagi",
      "pentest ia auto-hospedado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O PentAGI é uma plataforma web auto-hospedada que executa agentes de IA para testes de intrusão autorizados dentro do Docker.** **Ele aceita modelos locais, mas o fabricante pede muito mais contexto que o padrão do Ollama.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O PentAGI funciona com modelos locais?",
        "answer": "Sim. O [README](https://github.com/vxcontrol/pentagi) documenta Ollama e vLLM. Ele diz que os modelos precisam de janelas de contexto maiores que o padrão do Ollama e descreve modelos personalizados com 110K.",
        "bullets": [
          "Exige Docker com Docker Compose ou Podman.",
          "O mínimo da plataforma não inclui o modelo.",
          "Apenas para testes autorizados."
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
        "label": "Antes de instalar o PentAGI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o PentAGI?",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e o que não verificamos",
        "anchor": "limits"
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
            "text": "O PentAGI recebe um alvo e um objetivo em linguagem comum, deixa vários agentes de IA planejarem e executarem o teste em um contêiner e gera um relatório."
          },
          {
            "type": "plain-terms",
            "text": "É uma pequena equipe de segurança em software que você hospeda: você diz o que pode testar e ela executa os passos."
          }
        ],
        "items": [
          "Hospedagem: seu próprio servidor com Docker; console web incluído.",
          "Modelos: provedores na nuvem, um gateway compatível ou Ollama e vLLM locais.",
          "Licença: código MIT mais um contrato de usuário final; há uma edição Enterprise paga.",
          "Versão: 2.3.0 de 8 de dezembro de 2026, a última atualização do projeto.",
          "Dados: o conteúdo fica local, salvo envio à nuvem ou a um provedor; as checagens de atualização enviam um resumo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o PentAGI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o PentAGI",
        "content": "**Confira antes o ajuste de atualização, o acesso ao Docker e o contexto do seu modelo.**",
        "items": [
          "O que a página inicial não destaca: a [política de privacidade](https://pentagi.com/privacy/) diz que o servidor envia a cada três horas versão, plataforma e um resumo de configurações e uso. `UPDATE_CHECK_INTERVAL=0` para as checagens do servidor, não as do instalador.",
          "Modelos locais: o [README](https://github.com/vxcontrol/pentagi) cita contexto de 110K e um exemplo de 32B que exige cerca de 71 GB de memória de vídeo.",
          "Modelos pequenos: abaixo de 32B de parâmetros, o fabricante considera essenciais o monitoramento de execução e o planejamento de tarefas, com duas a três vezes mais tokens e tempo.",
          "Cuidado: o acesso ao socket do Docker equivale quase a acesso root na máquina. O README recomenda uma máquina worker separada.",
          "Alternativas: [Strix](/pt/power-local-llm/strix-review) como ferramenta de terminal, ou [garak](/pt/power-local-llm/garak-review) se o alvo for um modelo de linguagem."
        ],
        "note": "Lido em 25 de dezembro de 2026. Os números sobre modelos são do fabricante."
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "O que é o PentAGI?",
        "content": [
          "**O PentAGI é desenvolvido pela VXControl, empresa de Dubai, como sistema multiagente para testes de intrusão autorizados.** Segundo o README, você descreve o alvo e o objetivo, os agentes planejam e executam os passos com mais de 20 ferramentas de segurança em um contêiner Docker isolado e geram um relatório. São afirmações do fabricante.",
          "Resultados e abordagens anteriores ficam em PostgreSQL com busca vetorial, e um grafo de conhecimento opcional liga máquinas e achados. Interfaces REST e GraphQL permitem automação."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A edição open source é gratuita; você fornece o servidor e o modelo.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "Instalador de [pentagi.com](https://pentagi.com) para Linux, macOS e Windows (Docker Compose)"
          },
          {
            "Item": "Site",
            "Detalhes": "[pentagi.com](https://pentagi.com)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "Item": "Versão",
            "Detalhes": "[2.3.0, 8 de dezembro de 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "Item": "Última atualização",
            "Detalhes": "8 de dezembro de 2026 (versão)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "O mínimo documentado é de 2 vCPU, 4 GB de RAM e 20 GB livres, além de internet para imagens e atualizações. O README também avisa que o macOS pode marcar um instalador como malware e pede o uso de links oficiais; os mantenedores dizem não ter detectado nada."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Papéis de agentes.** Agentes separados para pesquisa, código, instalação e teste.",
          "**Sandbox.** Os comandos rodam em contêineres, não no host.",
          "**Memória.** Resultados salvos podem ser consultados em execuções futuras.",
          "**Limites.** Teto de turnos e detecção de repetição param agentes travados.",
          "**Relatórios.** Visão web com download em Markdown e PDF."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os dados das execuções ficam na sua instalação, a menos que você os envie.** Segundo a política de privacidade, prompts e resultados vão para os provedores de IA e buscadores que você configurar, e para o PentAGI Cloud só nos recursos que o usam. Com modelo local e sem esses serviços, o tráfego do modelo fica na sua rede.",
          "O [contrato de usuário final](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), versão 1.0 de 2 de dezembro de 2026, soma-se à licença MIT nas imagens Docker e na interface web. Ele só permite testes de intrusão lícitos e autorizados e responsabiliza o usuário pelas ações dos agentes."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Times de segurança** que querem hospedar a plataforma nos próprios servidores.",
          "**Pesquisadores** com autorização escrita para seus alvos.",
          "**Operadores com GPU forte ou modelo na nuvem,** por causa do contexto exigido."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Relato de usuário.** A [issue 477](https://github.com/vxcontrol/pentagi/issues/477), aberta na leitura, diz que agentes com Ollama local devolviam chamadas de ferramentas como texto e a execução travava.",
          "**Sem garantia.** Um relatório concluído não prova que um sistema é seguro.",
          "**Não é simulador.** O README diz que não é um produto de simulação de ataques com campanhas predefinidas.",
          "**Sem testes.** A PromptQuorum não executou nenhum fluxo; qualidade e velocidade não foram avaliadas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Strix](/pt/power-local-llm/strix-review)",
            "Plataformas": "macOS / Windows / Linux + Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Ferramenta de terminal para testar aplicações, mais simples de instalar"
          },
          {
            "Aplicativo": "[garak](/pt/power-local-llm/garak-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Testa fraquezas de um modelo de linguagem, não de um sistema"
          }
        ],
        "note": "As ferramentas têm escopos diferentes; nenhuma foi testada contra o PentAGI."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O PentAGI é gratuito?",
            "a": "A edição open source sob MIT é gratuita. O PentAGI Enterprise é proprietário; as notas da versão citam uma chave grátis para avaliação pessoal não comercial."
          },
          {
            "q": "O PentAGI precisa de internet?",
            "a": "O README cita internet para imagens e atualizações e apresenta o uso isolado com modelos locais como objetivo de suas funções de supervisão."
          },
          {
            "q": "Quem está por trás do PentAGI?",
            "a": "A VXControl L.L.C-FZ, registrada na Meydan Free Zone de Dubai, conforme a política de privacidade e os termos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O PentAGI serve a equipes que querem uma plataforma completa auto-hospedada e sabem operar o Docker com segurança. Dimensione o hardware pelo contexto exigido, decida as checagens de atualização antes da primeira partida e teste somente com autorização escrita."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[PentAGI website](https://pentagi.com) — site oficial, lido em 25 de dezembro de 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: requisitos, instalação e modelos locais",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — uso permitido e dados",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — tratamento de dados e atualizações",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — versão atual de 8 de dezembro de 2026",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — relato de usuário sobre Ollama local"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Strix](/pt/power-local-llm/strix-review) — ferramenta de agentes no terminal para testar aplicações.",
          "[Análise do garak](/pt/power-local-llm/garak-review) — scanner para testar modelos de linguagem.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "PentAGIレビュー：更新確認が利用概要を送る",
    "seoTitle": "PentAGIレビュー：更新確認が利用概要を送る",
    "intro": "[PentAGI](https://pentagi.com)は、AIエージェントのチームがWeb画面からペネトレーションテストを行う自前ホスト型のシステムで、コードはMITライセンスです。自分が所有するシステムか、書面で明確な許可を得たシステム向けです。このレビューは公式サイト、リポジトリ、ライセンス文書に基づくもので、PromptQuorumはPentAGIのインストールもテストもしていません。",
    "metaDescription": "PentAGIレビュー：OllamaやvLLMも使える自前ホスト型のAI侵入テスト基盤。ローカル利用に必要なコンテキスト長、更新確認の送信内容、利用条件を整理します。",
    "twitterDescription": "PentAGIは許可されたテスト向けの自前ホスト型エージェント基盤。ローカルモデルの条件と更新確認の送信内容。",
    "audience": "エージェント基盤を自社で運用し、ローカルモデルを使いたいセキュリティ担当者と管理者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pentagi レビュー",
    "targetKeywords": [
      "pentagi レビュー",
      "pentagi ollama",
      "pentagi インストール",
      "pentagi ローカルLLM",
      "pentagi 要件",
      "vxcontrol pentagi",
      "AI ペンテスト 自前ホスト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGIは、許可されたペネトレーションテストのためのAIエージェントをDocker内で動かす自前ホスト型Web基盤です。** **ローカルモデルも使えますが、開発元はOllamaの初期設定よりはるかに長いコンテキストを求めています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "PentAGIはローカルモデルで動きますか？",
        "answer": "はい。[README](https://github.com/vxcontrol/pentagi)はOllamaとvLLMを説明しています。モデルにはOllamaの初期設定より大きなコンテキストが必要で、110Kの独自モデルの例が示されています。",
        "bullets": [
          "DockerとDocker Compose、またはPodmanが必要です。",
          "基盤の最小要件にモデルは含まれません。",
          "許可されたテスト専用です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "PentAGIをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "PentAGIとは",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "限界と確認できなかった点",
        "anchor": "limits"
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
            "text": "PentAGIは対象と目的を自然な言葉で受け取り、複数のAIエージェントがコンテナ内でテストを計画・実行してレポートを作ります。"
          },
          {
            "type": "plain-terms",
            "text": "自分で運用する小さなセキュリティチームのソフト版で、テストしてよい対象を伝えると手順を進めます。"
          }
        ],
        "items": [
          "運用：Dockerを使う自前サーバー。Webコンソール付き。",
          "モデル：クラウド事業者、互換ゲートウェイ、ローカルのOllamaやvLLM。",
          "ライセンス：コードはMITに加えてエンドユーザー契約。有料のEnterprise版があります。",
          "バージョン：2.3.0（2026年12月8日）。これが最新の更新です。",
          "データ：クラウドや事業者に送らない限り内容は手元に残ります。更新確認は概要を送ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは下記の情報源（2026年12月25日確認）に基づきます。PromptQuorumはPentAGIをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PentAGIをインストールする前に",
        "content": "**先に更新設定、Dockerへのアクセス、モデルのコンテキスト長を確認してください。**",
        "items": [
          "トップページが前面に出していない点：[プライバシーポリシー](https://pentagi.com/privacy/)によると、サーバーは3時間ごとにバージョン、環境、設定と利用状況の概要を送ります。`UPDATE_CHECK_INTERVAL=0`はサーバー分を止めますが、インストーラー分は止めません。",
          "ローカルモデル：[README](https://github.com/vxcontrol/pentagi)は110Kのコンテキストを挙げ、32Bモデルの例では約71GBのVRAMが必要としています。",
          "小型モデル：32B未満では実行監視とタスク計画が不可欠と開発元は述べ、トークンと時間は2〜3倍になるとしています。",
          "注意：Dockerソケットへのアクセスはホストのroot権限に近い力を持ちます。READMEは別のワーカーマシンを推奨しています。",
          "代替：端末で使うなら[Strix](/ja/power-local-llm/strix-review)、対象が言語モデルなら[garak](/ja/power-local-llm/garak-review)です。"
        ],
        "note": "2026年12月25日に確認。モデル要件の数値は開発元のものです。"
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "PentAGIとは",
        "content": [
          "**PentAGIは、ドバイの企業VXControlが開発する、許可されたペネトレーションテスト向けのマルチエージェントシステムです。** READMEによれば、対象と目的を伝えると、エージェントが隔離されたDockerコンテナで20以上のセキュリティツールを使って手順を実行し、レポートを作ります。これは開発元の説明です。",
          "結果や過去の手法はPostgreSQLにベクトル検索付きで保存され、任意の知識グラフがホストと発見を結びます。RESTとGraphQLで自動化できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**オープンソース版は無料で、サーバーとモデルは自分で用意します。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "[pentagi.com](https://pentagi.com)のインストーラー（Linux、macOS、Windows、Docker Compose）"
          },
          {
            "項目": "公式サイト",
            "内容": "[pentagi.com](https://pentagi.com)"
          },
          {
            "項目": "ソースコード",
            "内容": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "項目": "バージョン",
            "内容": "[2.3.0（2026年12月8日）](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月8日（リリース）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "文書上の最小要件は2 vCPU、RAM 4GB、空き容量20GBで、イメージと更新のためのインターネット接続も必要です。READMEは、macOSがインストーラーをマルウェアと判定することがあるとして公式リンクの利用を求め、メンテナーは自らの確認では検出がなかったとしています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**エージェントの役割。** 調査、コード、導入、テストを別々のエージェントが担当します。",
          "**サンドボックス。** コマンドはホストではなくコンテナで実行されます。",
          "**記憶。** 保存した結果を後の実行で検索できます。",
          "**上限。** ターン数の上限と反復検出で停滞を止めます。",
          "**レポート。** Web表示とMarkdown・PDFのダウンロードに対応します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**実行データは、送らない限り自分の環境に残ります。** プライバシーポリシーによれば、プロンプトと結果は設定したAI事業者や検索サービスに送られ、PentAGI Cloudにはその機能を使う場合のみ送られます。ローカルモデルでこれらを使わなければ、モデルの通信はネットワーク内にとどまります。",
          "[エンドユーザー契約](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)（2026年12月2日付の1.0版）は、DockerイメージとWeb画面についてMITに加えて適用されます。許可を得た適法なペネトレーションテストのみを認め、エージェントの行為の責任は利用者にあるとしています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**自社サーバーで基盤を運用したいセキュリティチーム。**",
          "**対象について書面の許可を持つ研究者。**",
          "**必要なコンテキストを考え、強力なGPUかクラウドモデルを使える運用者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限界と確認できなかった点",
        "items": [
          "**利用者の報告。** 確認時点で未解決の[issue 477](https://github.com/vxcontrol/pentagi/issues/477)は、ローカルOllamaのエージェントがツール呼び出しを本文として返し、実行が止まったとしています。",
          "**保証ではありません。** レポートができても安全とは言えません。",
          "**シミュレーション製品ではありません。** READMEは、定義済みの攻撃シナリオを持つ侵害シミュレーションではないと述べています。",
          "**未テスト。** PromptQuorumは実行しておらず、品質と速度は評価していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Strix](/ja/power-local-llm/strix-review)",
            "対応OS": "macOS / Windows / Linux + Docker",
            "ライセンス": "Apache-2.0",
            "主な違い": "アプリ検査用の端末ツールで、導入がより簡単"
          },
          {
            "アプリ": "[garak](/ja/power-local-llm/garak-review)",
            "対応OS": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "システムではなく言語モデルの弱点を検査"
          }
        ],
        "note": "用途が異なり、いずれもPentAGIと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PentAGIは無料ですか？",
            "a": "MITのオープンソース版は無料です。PentAGI Enterpriseは商用ソフトで、リリースノートは個人の非商用評価向け無料キーに触れています。"
          },
          {
            "q": "インターネットは必要ですか？",
            "a": "READMEはイメージと更新のための接続を挙げ、ローカルモデルによる隔離環境での利用を監視機能の狙いとして説明しています。"
          },
          {
            "q": "運営元はどこですか？",
            "a": "プライバシーポリシーと規約によれば、ドバイのMeydan Free Zoneに登記されたVXControl L.L.C-FZです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "自前ホストの本格的な基盤を求め、Dockerを安全に運用できるチームに向きます。必要なコンテキストに合わせてハードを決め、初回起動前に更新確認の扱いを決め、書面の許可がある対象だけをテストしてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[PentAGI website](https://pentagi.com) — 公式サイト、2026年12月25日確認",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README：要件、導入、ローカルモデル",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — 許可される利用とデータの記述",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — データの扱いと更新確認",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — 現行版（2026年12月8日）",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — ローカルOllamaに関する利用者報告"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Strixレビュー](/ja/power-local-llm/strix-review) — アプリ検査用の端末エージェントツール。",
          "[garakレビュー](/ja/power-local-llm/garak-review) — 言語モデルを検査するスキャナー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合一覧。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "PentAGI 评测：更新检查会向厂商发送使用概况",
    "seoTitle": "PentAGI 评测：更新检查会向厂商发送使用概况",
    "intro": "[PentAGI](https://pentagi.com) 是一套自托管系统，由一组 AI 智能体通过 Web 界面执行渗透测试，代码采用 MIT 许可。它适用于你自己拥有或已获得明确书面授权的系统。本评测依据官网、代码仓库和许可文本撰写，PromptQuorum 未安装也未测试 PentAGI。",
    "metaDescription": "PentAGI 评测：可接 Ollama 或 vLLM 的自托管 AI 渗透测试平台。整理本地模型所需上下文长度、更新检查发送的内容、许可条件与授权使用要求。",
    "twitterDescription": "PentAGI 是面向授权测试的自托管智能体平台。本地模型需要什么、更新检查发送什么。",
    "audience": "想自行部署智能体平台并使用本地模型的安全人员和管理员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pentagi 评测",
    "targetKeywords": [
      "pentagi 评测",
      "pentagi ollama",
      "pentagi 安装",
      "pentagi 本地模型",
      "pentagi 配置要求",
      "vxcontrol pentagi",
      "自托管 AI 渗透测试"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGI 是一个自托管 Web 平台，在 Docker 中运行用于授权渗透测试的 AI 智能体。** **它支持本地模型，但厂商要求的上下文远大于 Ollama 的默认值。**",
    "quickAnswerTop": {
      "zh": {
        "question": "PentAGI 能用本地模型吗？",
        "answer": "可以。[README](https://github.com/vxcontrol/pentagi) 介绍了 Ollama 和 vLLM，并说明模型需要比 Ollama 默认值更大的上下文窗口，还给出了 110K 上下文的自定义模型示例。",
        "bullets": [
          "需要 Docker 和 Docker Compose，或 Podman。",
          "平台最低配置不包含模型本身。",
          "仅限授权测试。"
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
        "label": "安装 PentAGI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 PentAGI？",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "如何获取",
        "anchor": "get-it"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未能核实的内容",
        "anchor": "limits"
      },
      {
        "label": "同类工具与替代方案",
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
        "label": "资料来源",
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
            "text": "PentAGI 接收用自然语言描述的目标，由多个 AI 智能体在容器中规划并执行测试，最后生成报告。"
          },
          {
            "type": "plain-terms",
            "text": "它像一个由你自行部署的小型软件安全团队：你说明可以测试什么，它按步骤完成。"
          }
        ],
        "items": [
          "部署：自有服务器加 Docker，附带 Web 控制台。",
          "模型：云端服务商、兼容网关，或本地 Ollama 和 vLLM。",
          "许可：代码为 MIT，另有最终用户协议；设有付费企业版。",
          "版本：2.3.0（2026年12月8日），为项目最近一次更新。",
          "数据：除非发送给云端或服务商，内容留在本地；更新检查会发送概况。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据下列资料（2026年12月25日查阅）。PromptQuorum 未安装也未测试 PentAGI。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 PentAGI 之前",
        "content": "**请先确认更新检查设置、Docker 访问权限和模型上下文。**",
        "items": [
          "首页没有重点说明的内容：[隐私政策](https://pentagi.com/privacy/)称服务器每三小时发送版本、平台及设置和使用情况的概况。`UPDATE_CHECK_INTERVAL=0` 可停止服务器端检查，但不影响安装程序的检查。",
          "本地模型：[README](https://github.com/vxcontrol/pentagi) 提到 110K 上下文，并举出约需 71 GB 显存的 32B 模型示例。",
          "小模型：厂商称参数量低于 32B 时必须启用执行监控和任务规划，令牌和时间消耗为两到三倍。",
          "注意：访问 Docker 套接字几乎等同于拥有主机 root 权限。README 建议使用单独的工作节点。",
          "替代方案：想用命令行工具可看 [Strix](/zh/power-local-llm/strix-review)；测试对象是语言模型可看 [garak](/zh/power-local-llm/garak-review)。"
        ],
        "note": "2026年12月25日查阅。模型需求数据来自厂商。"
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "什么是 PentAGI？",
        "content": [
          "**PentAGI 由迪拜公司 VXControl 开发，是面向授权渗透测试的多智能体系统。** README 称，你描述目标后，智能体在隔离的 Docker 容器中使用20多种安全工具规划并执行步骤，再生成报告。这是厂商说法。",
          "结果和以往做法存入带向量检索的 PostgreSQL，可选的知识图谱关联主机与发现。REST 和 GraphQL 接口支持自动化。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取",
        "content": [
          "**开源版免费，服务器和模型需自行提供。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "[pentagi.com](https://pentagi.com) 安装程序（Linux、macOS、Windows，Docker Compose）"
          },
          {
            "项目": "官网",
            "说明": "[pentagi.com](https://pentagi.com)"
          },
          {
            "项目": "源代码",
            "说明": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "项目": "版本",
            "说明": "[2.3.0（2026年12月8日）](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月8日（发布版本）"
          },
          {
            "项目": "隐私政策",
            "说明": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "文档列出的最低配置为 2 vCPU、4 GB 内存和 20 GB 可用磁盘，另需联网下载镜像和更新。README 还提示 macOS 可能把安装程序标记为恶意软件，应只用官方链接；维护者称其检查未发现问题。"
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "items": [
          "**智能体分工。** 研究、编码、安装和测试由不同智能体负责。",
          "**沙箱。** 命令在容器中而非主机上执行。",
          "**记忆。** 保存的结果可供之后的运行检索。",
          "**上限。** 轮次上限和重复检测会终止卡住的智能体。",
          "**报告。** 支持网页查看及 Markdown、PDF 下载。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**除非你主动发送，运行数据保留在自己的部署中。** 隐私政策称，提示词和结果会发给你配置的 AI 服务商和搜索引擎，只有使用相关功能时才发给 PentAGI Cloud。使用本地模型且不接这些服务时，模型流量留在你的网络内。",
          "[最终用户协议](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)（2026年12月2日的1.0版）对 Docker 镜像和 Web 界面在 MIT 之外另行适用，只允许合法且获授权的渗透测试，并由用户对智能体行为负责。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**希望在自有服务器上部署平台的安全团队。**",
          "**持有测试目标书面授权的研究人员。**",
          "**考虑上下文需求、拥有强 GPU 或云端模型的运维者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**用户反馈。** 查阅时未关闭的 [issue 477](https://github.com/vxcontrol/pentagi/issues/477) 称，本地 Ollama 上的智能体以普通文本返回工具调用，导致运行停滞。",
          "**不是保证。** 生成报告并不代表系统安全。",
          "**不是模拟产品。** README 称它并非带预设攻击活动的入侵与攻击模拟工具。",
          "**未测试。** PromptQuorum 未运行任何任务，质量和速度未作评估。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Strix](/zh/power-local-llm/strix-review)",
            "平台": "macOS / Windows / Linux + Docker",
            "许可证": "Apache-2.0",
            "主要区别": "用于应用测试的命令行工具，安装更简单"
          },
          {
            "应用": "[garak](/zh/power-local-llm/garak-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "检测语言模型的弱点，而非系统"
          }
        ],
        "note": "这些工具定位不同，均未与 PentAGI 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "PentAGI 免费吗？",
            "a": "MIT 开源版免费。PentAGI Enterprise 为专有软件，发布说明提到个人非商业评估可申请免费密钥。"
          },
          {
            "q": "PentAGI 需要联网吗？",
            "a": "README 列出下载镜像和更新需要联网，并把借助本地模型在隔离环境中使用作为其监督功能的目标。"
          },
          {
            "q": "PentAGI 背后是谁？",
            "a": "隐私政策和条款写明为 VXControl L.L.C-FZ，注册于迪拜 Meydan 自由区。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "PentAGI 适合想要完整自托管平台、并能安全运维 Docker 的团队。请按上下文需求规划硬件，首次启动前决定是否关闭更新检查，且只在获得书面授权时测试。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[PentAGI website](https://pentagi.com) — 官网，2026年12月25日查阅",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README：配置要求、安装和本地模型",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — 许可使用范围与数据说明",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — 数据处理与更新检查",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — 当前版本，2026年12月8日",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — 关于本地 Ollama 的用户反馈"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Strix 评测](/zh/power-local-llm/strix-review) — 用于应用测试的命令行智能体工具。",
          "[garak 评测](/zh/power-local-llm/garak-review) — 用于测试语言模型的扫描器。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة PentAGI: فحص التحديث يرسل ملخص استخدام للمطور",
    "seoTitle": "مراجعة PentAGI: فحص التحديث يرسل ملخص استخدام للمطور",
    "intro": "[PentAGI](https://pentagi.com) نظام تستضيفه بنفسك ينفّذ فيه فريق من وكلاء الذكاء الاصطناعي اختبارات اختراق من واجهة ويب، وشيفرته برخصة MIT. وهو مخصص لأنظمة تملكها أو لديك إذن كتابي صريح باختبارها. تعتمد هذه المراجعة على الموقع الرسمي والمستودع ونصوص الترخيص، ولم تقم PromptQuorum بتثبيت PentAGI أو اختباره.",
    "metaDescription": "مراجعة PentAGI: اختبار اختراق بالذكاء الاصطناعي تستضيفه بنفسك مع Ollama أو vLLM. السياق المطلوب محليا وما يرسله فحص التحديث ومن يحق له.",
    "twitterDescription": "منصة وكلاء تستضيفها بنفسك للاختبارات المصرّح بها. متطلبات النماذج المحلية وما يرسله فحص التحديث.",
    "audience": "مسؤولو الأمن والمديرون الذين يريدون استضافة منصة وكلاء واستخدام نماذج محلية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة pentagi",
    "targetKeywords": [
      "مراجعة pentagi",
      "pentagi ollama",
      "تثبيت pentagi",
      "pentagi نموذج محلي",
      "pentagi المتطلبات",
      "vxcontrol pentagi",
      "اختبار اختراق ذاتي الاستضافة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGI منصة ويب تستضيفها بنفسك تشغّل وكلاء ذكاء اصطناعي لاختبارات اختراق مصرّح بها داخل Docker.** **تدعم النماذج المحلية، لكن المطوّر يطلب سياقا أكبر بكثير من إعدادات Ollama الافتراضية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تعمل PentAGI مع نماذج محلية؟",
        "answer": "نعم. يوثّق ملف [README](https://github.com/vxcontrol/pentagi) استخدام Ollama وvLLM، ويقول إن النماذج تحتاج نافذة سياق أكبر من افتراضي Ollama ويصف نماذج مخصصة بسياق 110K.",
        "bullets": [
          "تحتاج Docker مع Docker Compose أو Podman.",
          "الحد الأدنى للمنصة لا يشمل النموذج.",
          "للاختبارات المصرّح بها فقط."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت PentAGI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو PentAGI؟",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتمكن من التحقق منه",
        "anchor": "limits"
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
            "text": "تستقبل PentAGI هدفا بلغة عادية، وتترك عدة وكلاء يخططون للاختبار وينفذونه داخل حاوية ثم تكتب تقريرا."
          },
          {
            "type": "plain-terms",
            "text": "فريق أمني صغير على هيئة برنامج تستضيفه بنفسك: تحدد ما يُسمح لك باختباره فينفّذ الخطوات."
          }
        ],
        "items": [
          "الاستضافة: خادمك الخاص مع Docker، وتشمل لوحة ويب.",
          "النماذج: مزودون سحابيون أو بوابة متوافقة أو Ollama وvLLM محليا.",
          "الرخصة: شيفرة MIT مع اتفاقية مستخدم نهائي، وتوجد نسخة Enterprise مدفوعة.",
          "الإصدار: 2.3.0 بتاريخ 8 ديسمبر 2026، وهو آخر تحديث للمشروع.",
          "البيانات: يبقى المحتوى محليا ما لم يُرسل إلى السحابة أو مزود، وفحوص التحديث ترسل ملخصا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر أدناه، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة PentAGI ولم تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت PentAGI",
        "content": "**تحقّق أولا من إعداد التحديث وصلاحية Docker وسياق النموذج.**",
        "items": [
          "ما لا تبرزه الصفحة الرئيسية: تقول [سياسة الخصوصية](https://pentagi.com/privacy/) إن الخادم يرسل كل ثلاث ساعات الإصدار والمنصة وملخص الإعدادات والاستخدام. `UPDATE_CHECK_INTERVAL=0` يوقف فحوص الخادم لا فحوص المثبّت.",
          "النماذج المحلية: يذكر [README](https://github.com/vxcontrol/pentagi) سياقا بحجم 110K ومثالا لنموذج 32B يحتاج نحو 71 GB من ذاكرة الرسوميات.",
          "النماذج الصغيرة: دون 32B من المعاملات يعدّ المطوّر مراقبة التنفيذ وتخطيط المهام ضروريين، مع ضعفين إلى ثلاثة أضعاف الرموز والوقت.",
          "تنبيه: الوصول إلى مقبس Docker يقارب صلاحيات الجذر على الجهاز. يوصي README بجهاز عامل منفصل.",
          "البدائل: [Strix](/ar/power-local-llm/strix-review) كأداة طرفية، أو [garak](/ar/power-local-llm/garak-review) إذا كان الهدف نموذجا لغويا."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. أرقام متطلبات النماذج من المطوّر."
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "ما هو PentAGI؟",
        "content": [
          "**تطوّر PentAGI شركة VXControl في دبي بوصفها نظاما متعدد الوكلاء لاختبارات اختراق مصرّح بها.** وفق README تصف الهدف فيخطط الوكلاء وينفذون الخطوات بأكثر من 20 أداة أمنية داخل حاوية Docker معزولة ثم يصدرون تقريرا. هذه أقوال المطوّر.",
          "تُحفظ النتائج والأساليب السابقة في PostgreSQL مع بحث متجهي، ويربط رسم معرفي اختياري الأجهزة بالنتائج. وتتيح واجهتا REST وGraphQL الأتمتة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**النسخة مفتوحة المصدر مجانية، وأنت توفّر الخادم والنموذج.**"
        ],
        "columns": [
          "العنصر",
          "التفاصيل"
        ],
        "rows": [
          {
            "العنصر": "التثبيت",
            "التفاصيل": "مثبّت [pentagi.com](https://pentagi.com) لأنظمة Linux وmacOS وWindows (Docker Compose)"
          },
          {
            "العنصر": "الموقع الرسمي",
            "التفاصيل": "[pentagi.com](https://pentagi.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "التفاصيل": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "العنصر": "الإصدار",
            "التفاصيل": "[2.3.0، 8 ديسمبر 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "العنصر": "آخر تحديث",
            "التفاصيل": "8 ديسمبر 2026 (إصدار)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "التفاصيل": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "الحد الأدنى الموثّق 2 vCPU وذاكرة 4 GB ومساحة 20 GB، إضافة إلى اتصال لتنزيل الصور والتحديثات. ويشير README إلى أن macOS قد يصنّف المثبّت برنامجا ضارا ويطلب استخدام الروابط الرسمية، ويقول القائمون على المشروع إن فحوصهم لم ترصد شيئا."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "items": [
          "**أدوار الوكلاء.** وكلاء منفصلون للبحث والبرمجة والتثبيت والاختبار.",
          "**بيئة معزولة.** تُنفَّذ الأوامر في حاويات لا على الجهاز المضيف.",
          "**الذاكرة.** يمكن للتشغيلات اللاحقة البحث في النتائج المحفوظة.",
          "**الحدود.** حد للجولات وكشف للتكرار يوقفان الوكلاء العالقين.",
          "**التقارير.** عرض على الويب وتنزيل بصيغتي Markdown وPDF."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تبقى بيانات تشغيلك داخل تثبيتك ما لم ترسلها.** تقول سياسة الخصوصية إن المطالبات والنتائج تذهب إلى مزودي الذكاء الاصطناعي ومحركات البحث التي تضبطها، وإلى PentAGI Cloud فقط في الميزات التي تستخدمها. ومع نموذج محلي دون تلك الخدمات تبقى حركة النموذج داخل شبكتك.",
          "تسري [اتفاقية المستخدم النهائي](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)، الإصدار 1.0 بتاريخ 2 ديسمبر 2026، على صور Docker وواجهة الويب إضافة إلى رخصة MIT. ولا تسمح إلا باختبارات اختراق قانونية ومصرّح بها وتحمّل المستخدم مسؤولية أفعال الوكلاء."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق الأمن** التي تريد استضافة المنصة على خوادمها.",
          "**الباحثون** الحاصلون على إذن كتابي لأهدافهم.",
          "**المشغّلون ذوو وحدة رسوميات قوية أو نموذج سحابي،** بسبب متطلب السياق."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**بلاغ مستخدم.** تقول [المشكلة 477](https://github.com/vxcontrol/pentagi/issues/477)، وكانت مفتوحة عند القراءة، إن الوكلاء على Ollama المحلي أعادوا استدعاءات الأدوات كنص فتوقف التشغيل.",
          "**لا ضمان.** اكتمال التقرير لا يثبت أن النظام آمن.",
          "**ليست منتج محاكاة.** يذكر README أنها ليست أداة محاكاة اختراق بحملات محددة مسبقا.",
          "**لم تُختبر.** لم تشغّل PromptQuorum أي مهمة، فالجودة والسرعة غير مقيّمتين."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Strix](/ar/power-local-llm/strix-review)",
            "المنصات": "macOS / Windows / Linux + Docker",
            "الرخصة": "Apache-2.0",
            "الفرق الرئيسي": "أداة طرفية لاختبار التطبيقات أسهل في الإعداد"
          },
          {
            "التطبيق": "[garak](/ar/power-local-llm/garak-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الرئيسي": "يفحص ضعف نموذج لغوي لا نظام"
          }
        ],
        "note": "تختلف هذه الأدوات في النطاق ولم يُختبر أي منها مقابل PentAGI."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل PentAGI مجانية؟",
            "a": "النسخة مفتوحة المصدر برخصة MIT مجانية. نسخة Enterprise مملوكة، وتذكر ملاحظات الإصدار مفتاحا مجانيا للتقييم الشخصي غير التجاري."
          },
          {
            "q": "هل تحتاج PentAGI إلى الإنترنت؟",
            "a": "يذكر README الاتصال لتنزيل الصور والتحديثات، ويعرض الاستخدام المعزول بنماذج محلية هدفا لميزات الإشراف."
          },
          {
            "q": "من يقف وراء PentAGI؟",
            "a": "شركة VXControl L.L.C-FZ المسجلة في منطقة ميدان الحرة بدبي وفق سياسة الخصوصية والشروط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب PentAGI الفرق التي تريد منصة كاملة تستضيفها بنفسها وتستطيع تشغيل Docker بأمان. خطط للعتاد وفق السياق المطلوب، وقرر أمر فحوص التحديث قبل أول تشغيل، ولا تختبر إلا بإذن كتابي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[PentAGI website](https://pentagi.com) — الموقع الرسمي، قُرئ في 25 ديسمبر 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: المتطلبات والتثبيت والنماذج المحلية",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — الاستخدام المسموح وبيانات الخصوصية",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — معالجة البيانات وفحوص التحديث",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — الإصدار الحالي بتاريخ 8 ديسمبر 2026",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — بلاغ مستخدم عن Ollama المحلي"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Strix](/ar/power-local-llm/strix-review) — أداة وكلاء طرفية لاختبار التطبيقات.",
          "[مراجعة garak](/ar/power-local-llm/garak-review) — أداة لفحص النماذج اللغوية.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "PentAGI 리뷰: 업데이트 확인이 요약을 전송",
    "seoTitle": "PentAGI 리뷰: 업데이트 확인이 요약을 전송",
    "intro": "[PentAGI](https://pentagi.com)는 AI 에이전트 팀이 웹 화면에서 침투 테스트를 수행하는 자체 호스팅 시스템이며 코드는 MIT 라이선스입니다. 본인 소유이거나 명시적인 서면 허가를 받은 시스템을 대상으로 합니다. 이 리뷰는 공식 사이트, 저장소, 라이선스 문서를 바탕으로 하며 PromptQuorum은 PentAGI를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "PentAGI 리뷰: Ollama나 vLLM을 연결하는 자체 호스팅 AI 침투 테스트 플랫폼. 로컬 모델의 컨텍스트, 업데이트 확인 전송 내용, 사용 조건.",
    "twitterDescription": "PentAGI는 허가된 테스트용 자체 호스팅 에이전트 플랫폼입니다. 로컬 모델 조건과 업데이트 확인 내용을 정리합니다.",
    "audience": "에이전트 플랫폼을 직접 운영하며 로컬 모델을 쓰려는 보안 담당자와 관리자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pentagi 리뷰",
    "targetKeywords": [
      "pentagi 리뷰",
      "pentagi ollama",
      "pentagi 설치",
      "pentagi 로컬 LLM",
      "pentagi 사양",
      "vxcontrol pentagi",
      "자체 호스팅 AI 침투 테스트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PentAGI는 허가된 침투 테스트용 AI 에이전트를 Docker 안에서 실행하는 자체 호스팅 웹 플랫폼입니다.** **로컬 모델도 지원하지만 개발사는 Ollama 기본값보다 훨씬 긴 컨텍스트를 요구합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "PentAGI는 로컬 모델로 작동합니까?",
        "answer": "그렇습니다. [README](https://github.com/vxcontrol/pentagi)는 Ollama와 vLLM을 설명합니다. 모델에는 Ollama 기본값보다 큰 컨텍스트 창이 필요하다며 110K 컨텍스트 맞춤 모델 예시를 제시합니다.",
        "bullets": [
          "Docker와 Docker Compose 또는 Podman이 필요합니다.",
          "플랫폼 최소 사양에는 모델이 포함되지 않습니다.",
          "허가된 테스트 전용입니다."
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
        "label": "PentAGI 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "PentAGI 소개",
        "anchor": "what-is-pentagi"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에서 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 맞습니다",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 사항",
        "anchor": "limits"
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
            "text": "PentAGI는 일상 언어로 대상과 목표를 받아 여러 AI 에이전트가 컨테이너에서 테스트를 계획·실행하고 보고서를 만듭니다."
          },
          {
            "type": "plain-terms",
            "text": "직접 운영하는 소프트웨어 보안팀과 같아서, 테스트해도 되는 대상을 알려 주면 단계를 수행합니다."
          }
        ],
        "items": [
          "운영: Docker를 쓰는 자체 서버이며 웹 콘솔이 포함됩니다.",
          "모델: 클라우드 제공업체, 호환 게이트웨이, 로컬 Ollama와 vLLM.",
          "라이선스: MIT 코드에 최종 사용자 계약이 더해지며 유료 Enterprise 판이 있습니다.",
          "버전: 2.3.0(2026년 12월 8일)이며 프로젝트의 최근 업데이트입니다.",
          "데이터: 클라우드나 제공업체로 보내지 않으면 로컬에 남고, 업데이트 확인은 요약을 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처(2026년 12월 25일 확인)를 바탕으로 합니다. PromptQuorum은 PentAGI를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PentAGI 설치 전에",
        "content": "**먼저 업데이트 설정, Docker 접근 권한, 모델 컨텍스트를 확인하십시오.**",
        "items": [
          "첫 화면이 내세우지 않는 점: [개인정보 처리방침](https://pentagi.com/privacy/)은 서버가 3시간마다 버전, 플랫폼, 설정·사용 요약을 보낸다고 합니다. `UPDATE_CHECK_INTERVAL=0`은 서버 확인만 끄며 설치 프로그램 확인은 끄지 않습니다.",
          "로컬 모델: [README](https://github.com/vxcontrol/pentagi)는 110K 컨텍스트를 언급하고 약 71 GB의 비디오 메모리가 필요한 32B 예시를 듭니다.",
          "소형 모델: 32B 미만에서는 실행 감시와 작업 계획이 필수라고 개발사는 말하며 토큰과 시간이 2~3배 듭니다.",
          "주의: Docker 소켓 접근은 호스트의 root 권한에 가깝습니다. README는 별도 워커 장비를 권장합니다.",
          "대안: 명령줄 도구는 [Strix](/ko/power-local-llm/strix-review), 대상이 언어 모델이면 [garak](/ko/power-local-llm/garak-review)입니다."
        ],
        "note": "2026년 12월 25일 확인. 모델 요구 수치는 개발사 자료입니다."
      },
      "overview": {
        "id": "what-is-pentagi",
        "title": "PentAGI 소개",
        "content": [
          "**PentAGI는 두바이의 VXControl이 개발하는, 허가된 침투 테스트용 다중 에이전트 시스템입니다.** README에 따르면 대상과 목표를 설명하면 에이전트가 격리된 Docker 컨테이너에서 20개 이상의 보안 도구로 단계를 계획·실행하고 보고서를 만듭니다. 개발사의 설명입니다.",
          "결과와 이전 접근은 벡터 검색이 되는 PostgreSQL에 저장되고, 선택형 지식 그래프가 호스트와 발견을 연결합니다. REST와 GraphQL로 자동화할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**오픈소스 판은 무료이며 서버와 모델은 직접 준비합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "[pentagi.com](https://pentagi.com) 설치 프로그램(Linux, macOS, Windows, Docker Compose)"
          },
          {
            "항목": "웹사이트",
            "내용": "[pentagi.com](https://pentagi.com)"
          },
          {
            "항목": "소스 코드",
            "내용": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "항목": "버전",
            "내용": "[2.3.0, 2026년 12월 8일](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 8일(릴리스)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        "note": "문서의 최소 사양은 2 vCPU, RAM 4 GB, 여유 디스크 20 GB이며 이미지와 업데이트용 인터넷이 필요합니다. README는 macOS가 설치 파일을 악성코드로 표시할 수 있다며 공식 링크만 쓰라고 하고, 관리자들은 자체 점검에서 탐지된 것이 없다고 밝혔습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인한 기능",
        "items": [
          "**에이전트 역할.** 조사, 코딩, 설치, 테스트를 각각의 에이전트가 맡습니다.",
          "**샌드박스.** 명령은 호스트가 아닌 컨테이너에서 실행됩니다.",
          "**메모리.** 저장된 결과를 이후 실행에서 검색할 수 있습니다.",
          "**제한.** 턴 제한과 반복 감지가 멈춘 에이전트를 끝냅니다.",
          "**보고서.** 웹 화면과 Markdown·PDF 내려받기를 지원합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**실행 데이터는 보내지 않는 한 내 설치 환경에 남습니다.** 처리방침에 따르면 프롬프트와 결과는 설정한 AI 제공업체와 검색 서비스로 가며, PentAGI Cloud로는 해당 기능을 쓸 때만 갑니다. 로컬 모델을 쓰고 이런 서비스를 쓰지 않으면 모델 통신은 내 네트워크에 머뭅니다.",
          "[최종 사용자 계약](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)(2026년 12월 2일자 1.0판)은 Docker 이미지와 웹 화면에 MIT와 함께 적용됩니다. 합법적이고 허가된 침투 테스트만 허용하며 에이전트 행위의 책임은 사용자에게 있습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "**자체 서버에서 플랫폼을 운영하려는 보안팀.**",
          "**대상에 대한 서면 허가를 가진 연구자.**",
          "**컨텍스트 요구를 감안해 강력한 GPU나 클라우드 모델을 쓸 수 있는 운영자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 사항",
        "items": [
          "**사용자 보고.** 확인 시점에 열려 있던 [issue 477](https://github.com/vxcontrol/pentagi/issues/477)은 로컬 Ollama의 에이전트가 도구 호출을 일반 텍스트로 반환해 실행이 멈췄다고 합니다.",
          "**보증이 아닙니다.** 보고서가 나왔다고 시스템이 안전한 것은 아닙니다.",
          "**시뮬레이션 제품이 아닙니다.** README는 미리 정의된 공격 캠페인이 있는 침해 시뮬레이션 도구가 아니라고 합니다.",
          "**테스트하지 않음.** PromptQuorum은 실행해 보지 않았으며 품질과 속도는 평가하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Strix](/ko/power-local-llm/strix-review)",
            "플랫폼": "macOS / Windows / Linux + Docker",
            "라이선스": "Apache-2.0",
            "주요 차이": "애플리케이션 점검용 명령줄 도구로 설치가 더 간단함"
          },
          {
            "앱": "[garak](/ko/power-local-llm/garak-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "시스템이 아닌 언어 모델의 약점을 점검"
          }
        ],
        "note": "도구마다 범위가 다르며 PentAGI와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "PentAGI는 무료입니까?",
            "a": "MIT 오픈소스 판은 무료입니다. PentAGI Enterprise는 독점 소프트웨어이며 릴리스 노트는 개인 비상업 평가용 무료 키를 언급합니다."
          },
          {
            "q": "인터넷이 필요합니까?",
            "a": "README는 이미지와 업데이트용 연결을 언급하며, 로컬 모델을 이용한 격리 환경 사용을 감독 기능의 목표로 설명합니다."
          },
          {
            "q": "PentAGI는 누가 만듭니까?",
            "a": "처리방침과 약관에 따르면 두바이 Meydan Free Zone에 등록된 VXControl L.L.C-FZ입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "완전한 자체 호스팅 플랫폼을 원하고 Docker를 안전하게 운영할 수 있는 팀에 맞습니다. 컨텍스트 요구에 맞춰 하드웨어를 계획하고, 첫 실행 전에 업데이트 확인 여부를 정하고, 서면 허가가 있는 대상만 테스트하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[PentAGI website](https://pentagi.com) — 공식 사이트, 2026년 12월 25일 확인",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: 사양, 설치, 로컬 모델",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — 허용 사용과 데이터 관련 조항",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — 데이터 처리와 업데이트 확인",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — 현재 버전, 2026년 12월 8일",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — 로컬 Ollama 사용자 보고"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Strix 리뷰](/ko/power-local-llm/strix-review) — 애플리케이션 점검용 명령줄 에이전트 도구.",
          "[garak 리뷰](/ko/power-local-llm/garak-review) — 언어 모델을 점검하는 스캐너.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
