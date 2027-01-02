// RagLeap Core Review
// Slug: ragleap-core-review
// Facts read 2027-01-02 from github.com/ragleap/ragleap-core (README, install.sh, SECURITY.md, security advisories, release v0.14.13) and ragleap.com. Not hands-on tested.
// Stale-project warning is OFF (release 2027-01-02). No HQ flag (no country found). All product claims are attributed to the project.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://github.com/ragleap/ragleap-core",
    "nugget": {
      "angle": "role-based assistants whose outgoing actions wait for the owner's approval",
      "fact": "The README says an approval is bound to the exact action and that autonomy is off by default.",
      "sourceUrl": "https://github.com/ragleap/ragleap-core",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-en.webp",
    "title": "RagLeap Core Review: Self-Hosted AI Staff With a Built-In Approval Step",
    "seoTitle": "RagLeap Core Review: Self-Hosted AI Staff With Approvals",
    "intro": "RagLeap Core is open-source server software that answers from your own documents and offers role-based AI assistants that can propose actions. By the project’s account, you approve those actions before they run. This review covers installation, local models, data flow, price and limits.",
    "metaDescription": "RagLeap Core is MIT-licensed, self-hosted software for document answers and role-based AI assistants with an approval step, and it can use Ollama.",
    "twitterDescription": "RagLeap Core review: self-hosted AI assistants that ask before acting, with a local Ollama option. Not hands-on tested.",
    "audience": "Technically confident owners and developers who can run Docker on their own server and want to control what an assistant may do.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core review",
    "targetKeywords": [
      "ragleap core review",
      "ragleap",
      "self-hosted ai employees",
      "ai agents with approval",
      "self-hosted rag ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Core is software you host yourself that answers questions from your documents and lets role-based AI assistants propose actions for your approval.** It is open source under the MIT licence and can run with Ollama. This review rests on the repository and website; we did not install or test it.",
    "quickAnswerTop": {
      "en": {
        "question": "Does RagLeap Core act without asking?",
        "answer": "Not in its default setting. The README says autonomy is off by default, that a semi mode asks you to approve each action, and that a full mode is an opt-in.",
        "bullets": [
          "MIT licence with no licence key, according to the project.",
          "One-command installer that needs Docker.",
          "Local chat and embeddings through Ollama, if you choose that option."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-it-does"
      },
      {
        "label": "Data and Limits",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core is a self-hosted, MIT-licensed system for document answers and approval-gated AI assistants."
          },
          {
            "type": "plain-terms",
            "text": "It reads your files, answers with references and can prepare actions such as a message, which you approve first."
          }
        ],
        "items": [
          "The project lists 50 role-based assistants, from support to finance.",
          "Actions include email, Slack, webhooks, HubSpot records and calendar events, each set up by you.",
          "Chat can be reached through WhatsApp, Telegram, Discord or voice calls once configured.",
          "Release 0.14.13 appeared on 2 January 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get RagLeap Core",
        "content": [
          "**Run the install script from the repository, or clone it and start it with Docker Compose.** The script asks which AI to use; pick the local Ollama option if your text should stay on your server."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://ragleap.com)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/ragleap/ragleap-core)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "Read the script before piping it into your shell. The maintainer says the Windows installer has run on two machines and that macOS and Linux desktops are not yet verified."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Choose the AI provider deliberately:** the default setup uses a cloud model, and text then goes to that provider. The local option uses Ollama for chat and embeddings.",
          "**Run a current version:** a published advisory says the voice server in versions up to 0.12.0 had no sign-in; it was fixed in 0.12.1.",
          "**Keep approval on:** review each proposed action, especially before using the full autonomy mode.",
          "**Early project:** the repository dates from July 2026 and marks several modules as pre-alpha, experimental or planned.",
          "**Not advice:** roles for HR, finance, legal or healthcare intake do not replace a qualified person. Check answers before acting on them."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "RagLeap Core"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "RagLeap Core": "0.14.13"
          },
          {
            "Attribute": "Last updated",
            "RagLeap Core": "2 January 2027 (release)"
          },
          {
            "Attribute": "Licence",
            "RagLeap Core": "MIT"
          },
          {
            "Attribute": "Platforms",
            "RagLeap Core": "Docker on Linux, macOS or Windows"
          },
          {
            "Attribute": "AI models",
            "RagLeap Core": "Ollama, or cloud providers with your own key"
          },
          {
            "Attribute": "Price",
            "RagLeap Core": "Free; provider fees if you use a cloud model"
          },
          {
            "Attribute": "Interface",
            "RagLeap Core": "Web dashboard, chat channels and REST API"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What RagLeap Core Does",
        "content": [
          "**You upload documents and ask questions, and the answers reference the source file.** The project lists 28 file types and hybrid search.",
          "Role-based assistants can propose actions, which wait in an approvals inbox. An audit log records them.",
          "Optional parts include scheduled check-ins, a sandbox for code and an MCP client with an allowlist. The dashboard has no chat screen yet."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Data and Limits",
        "content": [
          "**Documents and the database stay on your server; what leaves it depends on the AI providers and channels you configure.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "With Ollama for both chat and embeddings, the project says document text stays on your server.",
          "Messaging channels and connected services receive whatever you send through them.",
          "The website’s privacy page covers the websites only, not the software you host. We found no company country stated."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Core vs. Alternatives",
        "content": [
          "These are other self-hosted ways to build on your documents."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "RagLeap Core",
            "Pick it when": "You want role-based assistants whose actions wait for approval",
            "Price": "Free; provider fees if cloud"
          },
          {
            "Tool": "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Pick it when": "You want to build workflows visually",
            "Price": "Free to self-host; paid cloud"
          },
          {
            "Tool": "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)",
            "Pick it when": "You want to focus on reading complex documents",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is RagLeap Core free?",
            "a": "Yes. It is MIT-licensed and needs no licence key. A cloud AI provider, phone or messaging service may charge you."
          },
          {
            "q": "Is there a hosted version?",
            "a": "The README says no RagLeap-managed cloud service is planned; you run it yourself."
          },
          {
            "q": "Can several companies share one installation?",
            "a": "Not today. The README describes one document set per deployment and plans multi-tenant use without a date."
          },
          {
            "q": "What do I need to install it?",
            "a": "Docker, and for the local option a working Ollama setup; the script can run one in a container."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "RagLeap Core suits people who want to host document answers and action proposals themselves and keep an approval step.",
          "Weigh that it is a young project with a wide scope, and try it with non-sensitive data first."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — features, status and limits",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — installer",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — local setup defaults",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — voice channel advisory, fixed",
          "[RagLeap](https://ragleap.com) — project website",
          "[Website privacy page](https://ragleap.com/privacy.html) — what the privacy page covers"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Dify Review](/power-local-llm/dify-ai-workflow-builder-review) — visual builder for AI apps",
          "[RAGFlow Review](/power-local-llm/ragflow-document-understanding-rag-review) — document-focused retrieval",
          "[Local AI App Directory](/directory) — more local AI tools"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-de.webp",
    "title": "RagLeap Core im Test: selbst gehostete KI-Helfer mit Freigabeschritt",
    "seoTitle": "RagLeap Core Test: KI-Helfer mit Freigabe selbst hosten",
    "intro": "RagLeap Core ist quelloffene Serversoftware, die aus Ihren eigenen Dokumenten antwortet und KI-Assistenten mit festen Rollen bietet, die Aktionen vorschlagen. Laut Projekt geben Sie diese Aktionen frei, bevor sie laufen. Installation, lokale Modelle, Datenfluss, Preis und Grenzen im Überblick.",
    "metaDescription": "RagLeap Core ist MIT-lizenzierte Software zum Selbsthosten für Dokumentantworten und KI-Helfer mit Freigabeschritt, auf Wunsch mit lokalem Ollama.",
    "twitterDescription": "RagLeap Core im Test: selbst gehostete KI-Helfer, die vor dem Handeln fragen, mit lokaler Ollama-Option. Ohne Praxistest.",
    "audience": "Für technisch versierte Inhaber und Entwickler, die Docker auf eigenem Server betreiben und festlegen wollen, was ein Assistent darf.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core test",
    "targetKeywords": [
      "ragleap core test",
      "ragleap",
      "ki mitarbeiter selbst hosten",
      "ki agenten mit freigabe",
      "rag selbst hosten ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Core ist Software zum Selbsthosten, die Fragen aus Ihren Dokumenten beantwortet und KI-Assistenten Aktionen zur Freigabe vorschlagen lässt.** Sie ist unter der MIT-Lizenz quelloffen und läuft auch mit Ollama. Dieser Test beruht auf Repository und Website; wir haben sie weder installiert noch erprobt.",
    "quickAnswerTop": {
      "de": {
        "question": "Handelt RagLeap Core ohne Rückfrage?",
        "answer": "In der Grundeinstellung nicht. Laut README ist die Autonomie standardmäßig aus, im Modus „semi“ geben Sie jede Aktion frei, und „full“ muss man ausdrücklich einschalten.",
        "bullets": [
          "MIT-Lizenz ohne Lizenzschlüssel, laut Projekt.",
          "Installation mit einem Befehl; Docker ist nötig.",
          "Chat und Embeddings lokal über Ollama, wenn Sie diese Option wählen."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-it-does"
      },
      {
        "label": "Daten und Grenzen",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core ist ein selbst gehostetes, MIT-lizenziertes System für Dokumentantworten und KI-Assistenten mit Freigabe."
          },
          {
            "type": "plain-terms",
            "text": "Es liest Ihre Dateien, antwortet mit Quellenbezug und bereitet Aktionen wie eine Nachricht vor, die Sie erst freigeben."
          }
        ],
        "items": [
          "Das Projekt nennt 50 Rollen-Assistenten, vom Support bis zur Finanzabteilung.",
          "Möglich sind E-Mail, Slack, Webhooks, HubSpot-Einträge und Kalendertermine, jeweils von Ihnen eingerichtet.",
          "Nach Einrichtung ist der Chat über WhatsApp, Telegram, Discord oder Sprachanrufe erreichbar.",
          "Version 0.14.13 erschien am 2. Januar 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "RagLeap Core herunterladen",
        "content": [
          "**Starten Sie das Installationsskript aus dem Repository oder klonen Sie es und starten Sie es mit Docker Compose.** Das Skript fragt nach der KI; wählen Sie die lokale Ollama-Option, wenn Texte auf Ihrem Server bleiben sollen."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://ragleap.com)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode](https://github.com/ragleap/ragleap-core)"
          },
          {
            "Eintrag": "Installationsanleitung",
            "Link": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "Lesen Sie das Skript, bevor Sie es an die Shell weiterreichen. Laut Maintainer lief der Windows-Installer auf zwei Rechnern; macOS- und Linux-Desktops sind noch nicht geprüft."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**KI-Anbieter bewusst wählen:** Die Grundeinrichtung nutzt ein Cloud-Modell, Texte gehen dann an diesen Anbieter. Die lokale Option nutzt Ollama für Chat und Embeddings.",
          "**Aktuelle Version betreiben:** Laut veröffentlichtem Sicherheitshinweis hatte der Sprachserver bis Version 0.12.0 keine Anmeldung; behoben in 0.12.1.",
          "**Freigabe eingeschaltet lassen:** Prüfen Sie jede vorgeschlagene Aktion, besonders bevor Sie den Vollautonomie-Modus nutzen.",
          "**Frühes Projekt:** Das Repository stammt vom Juli 2026 und führt mehrere Module als Pre-Alpha, experimentell oder geplant.",
          "**Keine Beratung:** Rollen für Personal, Finanzen, Recht oder Patientenaufnahme ersetzen keine Fachperson. Prüfen Sie Antworten, bevor Sie danach handeln."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "RagLeap Core"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "RagLeap Core": "0.14.13"
          },
          {
            "Merkmal": "Letzte Aktualisierung",
            "RagLeap Core": "2. Januar 2027 (Release)"
          },
          {
            "Merkmal": "Lizenz",
            "RagLeap Core": "MIT"
          },
          {
            "Merkmal": "Plattformen",
            "RagLeap Core": "Docker unter Linux, macOS oder Windows"
          },
          {
            "Merkmal": "KI-Modelle",
            "RagLeap Core": "Ollama oder Cloud-Anbieter mit eigenem Schlüssel"
          },
          {
            "Merkmal": "Preis",
            "RagLeap Core": "Kostenlos; Anbietergebühren bei Cloud-Modellen"
          },
          {
            "Merkmal": "Oberfläche",
            "RagLeap Core": "Web-Dashboard, Chatkanäle und REST-API"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was RagLeap Core kann",
        "content": [
          "**Sie laden Dokumente hoch und stellen Fragen; die Antworten verweisen auf die Quelldatei.** Das Projekt nennt 28 Dateitypen und eine hybride Suche.",
          "Rollen-Assistenten können Aktionen vorschlagen, die in einem Freigabe-Eingang warten. Ein Audit-Protokoll hält sie fest.",
          "Optional sind geplante Check-ins, eine Sandbox für Code und ein MCP-Client mit Positivliste. Das Dashboard hat noch keinen Chatbildschirm."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Daten und Grenzen",
        "content": [
          "**Dokumente und Datenbank bleiben auf Ihrem Server; was ihn verlässt, hängt von den eingerichteten KI-Anbietern und Kanälen ab.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Mit Ollama für Chat und Embeddings bleibt der Dokumententext laut Projekt auf Ihrem Server.",
          "Messenger-Kanäle und angebundene Dienste erhalten, was Sie darüber senden.",
          "Die Datenschutzseite gilt nur für die Websites, nicht für die selbst betriebene Software. Eine Landesangabe zum Unternehmen fanden wir nicht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Core und Alternativen",
        "content": [
          "Weitere Wege, selbst gehostet auf eigenen Dokumenten aufzubauen."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "RagLeap Core",
            "Passt, wenn": "Sie Rollen-Assistenten wollen, deren Aktionen auf Freigabe warten",
            "Preis": "Kostenlos; Anbietergebühren bei Cloud"
          },
          {
            "Werkzeug": "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Passt, wenn": "Sie Abläufe visuell bauen wollen",
            "Preis": "Selbst betrieben kostenlos; Cloud kostenpflichtig"
          },
          {
            "Werkzeug": "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review)",
            "Passt, wenn": "Sie vor allem komplexe Dokumente auslesen wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist RagLeap Core kostenlos?",
            "a": "Ja. Es ist MIT-lizenziert und braucht keinen Lizenzschlüssel. Cloud-KI, Telefonie oder Messenger-Dienste können Gebühren verlangen."
          },
          {
            "q": "Gibt es eine gehostete Version?",
            "a": "Laut README ist kein von RagLeap betriebener Cloud-Dienst geplant; Sie betreiben die Software selbst."
          },
          {
            "q": "Können mehrere Firmen eine Installation teilen?",
            "a": "Derzeit nicht. Die README beschreibt einen Dokumentbestand je Installation und plant Mandantenfähigkeit ohne Termin."
          },
          {
            "q": "Was brauche ich zur Installation?",
            "a": "Docker und für die lokale Option ein funktionierendes Ollama; das Skript kann es in einem Container starten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "RagLeap Core passt zu Menschen, die Dokumentantworten und Aktionsvorschläge selbst hosten und einen Freigabeschritt behalten wollen.",
          "Bedenken Sie: ein junges Projekt mit breitem Anspruch. Probieren Sie es zuerst mit unkritischen Daten."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — Funktionen, Status und Grenzen",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — Installationsdatei",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — Voreinstellungen für lokalen Betrieb",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — behobener Hinweis zum Sprachkanal",
          "[RagLeap](https://ragleap.com) — Projektwebsite",
          "[Website privacy page](https://ragleap.com/privacy.html) — Geltungsbereich der Datenschutzseite"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Dify Review](/de/power-local-llm/dify-ai-workflow-builder-review) — visueller Baukasten für KI-Apps",
          "[RAGFlow Review](/de/power-local-llm/ragflow-document-understanding-rag-review) — dokumentenzentrierte Suche",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-es.webp",
    "title": "RagLeap Core: asistentes de IA autoalojados que piden tu aprobación",
    "seoTitle": "Reseña de RagLeap Core: agentes de IA con aprobación",
    "intro": "RagLeap Core es un software de servidor de código abierto que responde a partir de tus documentos y ofrece asistentes de IA por funciones que pueden proponer acciones. Según el proyecto, tú las apruebas antes de que se ejecuten. Vemos instalación, modelos locales, datos, precio y límites.",
    "metaDescription": "RagLeap Core es software autoalojado con licencia MIT para respuestas sobre documentos y asistentes de IA con aprobación, y puede usar Ollama.",
    "twitterDescription": "Reseña de RagLeap Core: asistentes de IA autoalojados que preguntan antes de actuar, con opción local de Ollama. Sin pruebas prácticas.",
    "audience": "Responsables y desarrolladores con soltura técnica que puedan ejecutar Docker en su servidor y quieran controlar qué puede hacer un asistente.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core reseña",
    "targetKeywords": [
      "ragleap core reseña",
      "ragleap",
      "empleados de ia autoalojados",
      "agentes de ia con aprobación",
      "rag autoalojado ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Core es un software que alojas tú mismo, responde preguntas a partir de tus documentos y deja que asistentes de IA propongan acciones para que las apruebes.** Es de código abierto con licencia MIT y puede funcionar con Ollama. La reseña se basa en el repositorio y la web; no lo hemos instalado ni probado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿RagLeap Core actúa sin preguntar?",
        "answer": "No en su configuración predeterminada. El README indica que la autonomía está desactivada, que el modo «semi» pide aprobar cada acción y que el modo «full» hay que activarlo.",
        "bullets": [
          "Licencia MIT sin clave de licencia, según el proyecto.",
          "Instalador de un solo comando que necesita Docker.",
          "Chat y vectorización locales con Ollama, si eliges esa opción."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-it-does"
      },
      {
        "label": "Datos y límites",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core es un sistema autoalojado con licencia MIT para responder sobre documentos y usar asistentes de IA con aprobación."
          },
          {
            "type": "plain-terms",
            "text": "Lee tus archivos, responde citando la fuente y prepara acciones, como un mensaje, que tú apruebas primero."
          }
        ],
        "items": [
          "El proyecto enumera 50 asistentes por funciones, de atención al cliente a finanzas.",
          "Entre las acciones hay correo, Slack, webhooks, registros de HubSpot y eventos de calendario, que configuras tú.",
          "Una vez configurado, se puede chatear por WhatsApp, Telegram, Discord o llamadas de voz.",
          "La versión 0.14.13 salió el 2 de enero de 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar RagLeap Core",
        "content": [
          "**Ejecuta el script de instalación del repositorio o clónalo y arráncalo con Docker Compose.** El script pregunta qué IA usar; elige la opción local de Ollama si el texto debe quedarse en tu servidor."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://ragleap.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/ragleap/ragleap-core)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "Lee el script antes de pasarlo a tu terminal. El mantenedor dice que el instalador de Windows se ha ejecutado en dos equipos y que los escritorios macOS y Linux aún no están verificados."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Elige el proveedor de IA con cuidado:** la configuración predeterminada usa un modelo en la nube y el texto va a ese proveedor. La opción local usa Ollama para chat y vectores.",
          "**Usa una versión actual:** un aviso publicado indica que el servidor de voz hasta la versión 0.12.0 no tenía autenticación; se corrigió en la 0.12.1.",
          "**Mantén la aprobación:** revisa cada acción propuesta, sobre todo antes de usar la autonomía completa.",
          "**Proyecto temprano:** el repositorio es de julio de 2026 y marca varios módulos como prealfa, experimentales o previstos.",
          "**No es asesoramiento:** los roles de recursos humanos, finanzas, legal o admisión sanitaria no sustituyen a un profesional. Comprueba las respuestas antes de actuar."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "RagLeap Core"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "RagLeap Core": "0.14.13"
          },
          {
            "Característica": "Última actualización",
            "RagLeap Core": "2 de enero de 2027 (versión)"
          },
          {
            "Característica": "Licencia",
            "RagLeap Core": "MIT"
          },
          {
            "Característica": "Plataformas",
            "RagLeap Core": "Docker en Linux, macOS o Windows"
          },
          {
            "Característica": "Modelos de IA",
            "RagLeap Core": "Ollama o proveedores en la nube con tu clave"
          },
          {
            "Característica": "Precio",
            "RagLeap Core": "Gratis; costes del proveedor si usas la nube"
          },
          {
            "Característica": "Interfaz",
            "RagLeap Core": "Panel web, canales de chat y API REST"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace RagLeap Core",
        "content": [
          "**Subes documentos y haces preguntas, y las respuestas remiten al archivo de origen.** El proyecto enumera 28 tipos de archivo y búsqueda híbrida.",
          "Los asistentes proponen acciones que esperan en una bandeja de aprobaciones. Un registro de auditoría las anota.",
          "Como opciones hay revisiones programadas, un entorno aislado para código y un cliente MCP con lista permitida. El panel aún no tiene pantalla de chat."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Datos y límites",
        "content": [
          "**Los documentos y la base de datos quedan en tu servidor; lo que sale depende de los proveedores de IA y canales que configures.** PromptQuorum no analizó el tráfico de red."
        ],
        "items": [
          "Con Ollama para chat y vectores, el proyecto dice que el texto de los documentos se queda en tu servidor.",
          "Los canales de mensajería y los servicios conectados reciben lo que envíes por ellos.",
          "La página de privacidad cubre solo los sitios web, no el software que alojas. No hallamos el país de la empresa."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Core y alternativas",
        "content": [
          "Otras formas autoalojadas de trabajar sobre tus documentos."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "RagLeap Core",
            "Elígela si": "Quieres asistentes por funciones cuyas acciones esperen aprobación",
            "Precio": "Gratis; costes si es en la nube"
          },
          {
            "Herramienta": "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Elígela si": "Quieres construir flujos de forma visual",
            "Precio": "Gratis en tu servidor; nube de pago"
          },
          {
            "Herramienta": "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)",
            "Elígela si": "Quieres centrarte en leer documentos complejos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿RagLeap Core es gratis?",
            "a": "Sí. Tiene licencia MIT y no pide clave. Un proveedor de IA en la nube, la telefonía o la mensajería pueden cobrarte."
          },
          {
            "q": "¿Existe una versión alojada?",
            "a": "El README dice que no hay previsto un servicio en la nube gestionado por RagLeap; lo ejecutas tú."
          },
          {
            "q": "¿Pueden varias empresas compartir una instalación?",
            "a": "Hoy no. El README describe un conjunto de documentos por despliegue y prevé el uso multiempresa sin fecha."
          },
          {
            "q": "¿Qué necesito para instalarlo?",
            "a": "Docker y, para la opción local, Ollama en funcionamiento; el script puede arrancarlo en un contenedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "RagLeap Core encaja con quien quiere alojar respuestas sobre documentos y propuestas de acciones, con un paso de aprobación.",
          "Valora que es un proyecto joven de gran alcance y pruébalo primero con datos no sensibles."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — funciones, estado y límites",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — instalador",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — valores para uso local",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — aviso del canal de voz, corregido",
          "[RagLeap](https://ragleap.com) — web del proyecto",
          "[Website privacy page](https://ragleap.com/privacy.html) — alcance de la página de privacidad"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Dify Review](/es/power-local-llm/dify-ai-workflow-builder-review) — creador visual de apps de IA",
          "[RAGFlow Review](/es/power-local-llm/ragflow-document-understanding-rag-review) — recuperación centrada en documentos",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-fr.webp",
    "title": "RagLeap Core : des assistants IA auto-hébergés avec votre accord",
    "seoTitle": "Avis RagLeap Core : agents IA avec validation préalable",
    "intro": "RagLeap Core est un logiciel serveur open source qui répond à partir de vos documents et propose des assistants IA par métier capables de suggérer des actions. Selon le projet, vous les validez avant exécution. Installation, modèles locaux, données, prix et limites sont passés en revue.",
    "metaDescription": "RagLeap Core est un logiciel auto-hébergé sous licence MIT : réponses sur vos documents, assistants IA avec validation et option Ollama en local.",
    "twitterDescription": "Avis RagLeap Core : assistants IA auto-hébergés qui demandent avant d’agir, avec option locale Ollama. Sans test pratique.",
    "audience": "Aux dirigeants et développeurs à l’aise techniquement, capables d’exécuter Docker sur leur serveur et voulant contrôler ce que peut faire un assistant.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core avis",
    "targetKeywords": [
      "ragleap core avis",
      "ragleap",
      "employés ia auto-hébergés",
      "agents ia avec validation",
      "rag auto-hébergé ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Core est un logiciel que vous hébergez, qui répond à partir de vos documents et laisse des assistants IA proposer des actions à valider.** Il est open source sous licence MIT et peut fonctionner avec Ollama. Cet avis repose sur le dépôt et le site ; nous ne l’avons ni installé ni testé.",
    "quickAnswerTop": {
      "fr": {
        "question": "RagLeap Core agit-il sans demander ?",
        "answer": "Pas avec ses réglages par défaut. Selon le README, l’autonomie est désactivée, le mode « semi » demande votre accord pour chaque action et le mode « full » doit être activé.",
        "bullets": [
          "Licence MIT sans clé de licence, selon le projet.",
          "Installation en une commande, Docker requis.",
          "Discussion et vectorisation locales via Ollama, si vous choisissez cette option."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-it-does"
      },
      {
        "label": "Données et limites",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core est un système auto-hébergé sous licence MIT pour interroger des documents et utiliser des assistants IA soumis à validation."
          },
          {
            "type": "plain-terms",
            "text": "Il lit vos fichiers, répond en citant la source et prépare des actions, comme un message, que vous validez d’abord."
          }
        ],
        "items": [
          "Le projet annonce 50 assistants par métier, du support à la finance.",
          "Les actions comprennent e-mail, Slack, webhooks, fiches HubSpot et événements d’agenda, que vous configurez.",
          "Une fois réglé, on discute via WhatsApp, Telegram, Discord ou appels vocaux.",
          "La version 0.14.13 est parue le 2 janvier 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger RagLeap Core",
        "content": [
          "**Lancez le script d’installation du dépôt, ou clonez-le et démarrez-le avec Docker Compose.** Le script demande quelle IA utiliser ; prenez l’option locale Ollama si le texte doit rester sur votre serveur."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://ragleap.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/ragleap/ragleap-core)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "Lisez le script avant de le transmettre à votre shell. Le mainteneur indique que l’installateur Windows a tourné sur deux machines et que les postes macOS et Linux ne sont pas encore vérifiés."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Choisissez le fournisseur d’IA :** le réglage par défaut utilise un modèle cloud et le texte part chez ce fournisseur. L’option locale emploie Ollama pour la discussion et les vecteurs.",
          "**Gardez une version à jour :** un avis publié indique que le serveur vocal, jusqu’à la version 0.12.0, n’avait pas d’authentification ; corrigé en 0.12.1.",
          "**Conservez la validation :** relisez chaque action proposée, surtout avant d’utiliser l’autonomie complète.",
          "**Projet récent :** le dépôt date de juillet 2026 et classe plusieurs modules en pré-alpha, expérimental ou prévu.",
          "**Pas un conseil :** les rôles RH, finance, juridique ou accueil santé ne remplacent pas un professionnel. Vérifiez les réponses avant d’agir."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "RagLeap Core"
        ],
        "rows": [
          {
            "Critère": "Version",
            "RagLeap Core": "0.14.13"
          },
          {
            "Critère": "Dernière mise à jour",
            "RagLeap Core": "2 janvier 2027 (version)"
          },
          {
            "Critère": "Licence",
            "RagLeap Core": "MIT"
          },
          {
            "Critère": "Plateformes",
            "RagLeap Core": "Docker sous Linux, macOS ou Windows"
          },
          {
            "Critère": "Modèles d’IA",
            "RagLeap Core": "Ollama ou fournisseurs cloud avec votre clé"
          },
          {
            "Critère": "Prix",
            "RagLeap Core": "Gratuit ; frais du fournisseur en cas de cloud"
          },
          {
            "Critère": "Interface",
            "RagLeap Core": "Tableau de bord web, canaux de discussion et API REST"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait RagLeap Core",
        "content": [
          "**Vous déposez des documents et posez des questions ; les réponses renvoient au fichier source.** Le projet cite 28 types de fichiers et une recherche hybride.",
          "Les assistants proposent des actions qui attendent dans une file de validation. Un journal d’audit les consigne.",
          "En option : relances planifiées, bac à sable pour le code et client MCP avec liste autorisée. Le tableau de bord n’a pas encore d’écran de discussion."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Données et limites",
        "content": [
          "**Documents et base restent sur votre serveur ; ce qui en sort dépend des fournisseurs d’IA et canaux que vous configurez.** PromptQuorum n’a pas analysé le trafic réseau."
        ],
        "items": [
          "Avec Ollama pour la discussion et les vecteurs, le projet indique que le texte des documents reste sur votre serveur.",
          "Les messageries et services connectés reçoivent ce que vous y envoyez.",
          "La page de confidentialité ne couvre que les sites web, pas le logiciel hébergé par vous. Nous n’avons trouvé aucun pays indiqué pour l’éditeur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Core et ses alternatives",
        "content": [
          "D’autres façons auto-hébergées d’exploiter vos documents."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "RagLeap Core",
            "À choisir si": "Vous voulez des assistants par métier dont les actions attendent votre accord",
            "Prix": "Gratuit ; frais si cloud"
          },
          {
            "Outil": "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "À choisir si": "Vous voulez construire des flux visuellement",
            "Prix": "Gratuit chez vous ; cloud payant"
          },
          {
            "Outil": "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)",
            "À choisir si": "Vous voulez surtout lire des documents complexes",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "RagLeap Core est-il gratuit ?",
            "a": "Oui. Sous licence MIT, sans clé. Un fournisseur d’IA cloud, la téléphonie ou une messagerie peuvent vous facturer."
          },
          {
            "q": "Existe-t-il une version hébergée ?",
            "a": "Selon le README, aucun service cloud géré par RagLeap n’est prévu ; vous l’exécutez vous-même."
          },
          {
            "q": "Plusieurs entreprises peuvent-elles partager une installation ?",
            "a": "Pas aujourd’hui. Le README décrit un corpus par déploiement et prévoit le multi-locataire sans date."
          },
          {
            "q": "Que faut-il pour l’installer ?",
            "a": "Docker et, pour l’option locale, un Ollama fonctionnel ; le script peut le lancer en conteneur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "RagLeap Core convient à qui veut héberger réponses documentaires et propositions d’actions, avec une étape de validation.",
          "Tenez compte de sa jeunesse et de son large périmètre, et essayez-le d’abord avec des données non sensibles."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — fonctions, état et limites",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — installateur",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — réglages locaux par défaut",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — avis sur le canal vocal, corrigé",
          "[RagLeap](https://ragleap.com) — site du projet",
          "[Website privacy page](https://ragleap.com/privacy.html) — portée de la page de confidentialité"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Dify Review](/fr/power-local-llm/dify-ai-workflow-builder-review) — créateur visuel d’applications IA",
          "[RAGFlow Review](/fr/power-local-llm/ragflow-document-understanding-rag-review) — recherche centrée sur les documents",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-ja.webp",
    "title": "RagLeap Coreレビュー：承認してから動くセルフホスト型AI",
    "seoTitle": "RagLeap Coreレビュー：承認制のセルフホストAI",
    "intro": "RagLeap Coreは、自分の文書をもとに回答し、役割を持つAIアシスタントが操作を提案するオープンソースのサーバーソフトです。プロジェクトによると、操作は承認してから実行されます。導入、ローカルモデル、データの流れ、価格、制限を紹介します。",
    "metaDescription": "RagLeap CoreはMITライセンスのセルフホスト型ソフトです。文書への回答と承認制のAIアシスタントを備え、Ollamaも使えます。制限も解説します。",
    "twitterDescription": "RagLeap Coreレビュー：実行前に確認するセルフホスト型AIアシスタント。Ollamaのローカル構成も可能。実機テストはしていません。",
    "audience": "自分のサーバーでDockerを運用でき、アシスタントに何を許すかを管理したい技術に慣れた事業者や開発者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core レビュー",
    "targetKeywords": [
      "ragleap core レビュー",
      "ragleap",
      "セルフホスト ai社員",
      "承認制 aiエージェント",
      "セルフホスト rag ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Coreは、自分でホストして文書をもとに回答させ、AIアシスタントの提案する操作を承認して使うソフトです。** MITライセンスのオープンソースで、Ollamaでも動きます。本レビューはリポジトリと公式サイトに基づくもので、導入やテストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "RagLeap Coreは確認なしに操作しますか？",
        "answer": "初期設定ではしません。READMEによると自律動作は初期状態でオフ、semiモードは操作ごとに承認を求め、fullモードは自分で有効にする必要があります。",
        "bullets": [
          "プロジェクトによると、MITライセンスでライセンスキーは不要です。",
          "コマンド1つで導入できますが、Dockerが必要です。",
          "選択すれば、チャットと埋め込みをOllamaでローカル実行できます。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入前に確認",
        "anchor": "before-you-install"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-it-does"
      },
      {
        "label": "データと制限",
        "anchor": "data-and-limits"
      },
      {
        "label": "代替ツール",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Coreは、文書への回答と承認制のAIアシスタントを備えた、MITライセンスのセルフホスト型システムです。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルを読み、出典を示して回答し、メッセージ送信などの操作は承認してから実行します。"
          }
        ],
        "items": [
          "サポートから財務まで、役割を持つ50のアシスタントがあるとされています。",
          "メール、Slack、Webhook、HubSpotの記録、予定の登録などを、自分で設定して使います。",
          "設定すればWhatsApp、Telegram、Discord、音声通話からも利用できます。",
          "バージョン0.14.13は2027年1月2日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "RagLeap Coreの入手",
        "content": [
          "**リポジトリのインストールスクリプトを実行するか、クローンしてDocker Composeで起動します。** スクリプトは使うAIを尋ねます。文章をサーバー内にとどめたい場合はローカルのOllamaを選びます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://ragleap.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/ragleap/ragleap-core)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "シェルに渡す前にスクリプトを読んでください。開発者によるとWindows版インストーラーの実行実績は2台で、macOSとLinuxのデスクトップは未検証です。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "導入前に確認",
        "items": [
          "**AIの提供元を意識して選ぶ：** 初期構成はクラウドモデルで、文章はその事業者に送られます。ローカル構成はチャットと埋め込みにOllamaを使います。",
          "**最新版を使う：** 公開されたアドバイザリによると、0.12.0までの音声サーバーには認証がなく、0.12.1で修正されました。",
          "**承認を有効のままに：** 提案された操作は毎回確認し、完全自律モードの前には特に注意してください。",
          "**初期段階のプロジェクト：** リポジトリは2026年7月開設で、複数のモジュールがプレアルファ、実験的、計画中とされています。",
          "**助言ではありません：** 人事、財務、法務、医療受付の役割は専門家の代わりになりません。回答を確認してから行動してください。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "RagLeap Core"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "RagLeap Core": "0.14.13"
          },
          {
            "項目": "最終更新",
            "RagLeap Core": "2027年1月2日（リリース）"
          },
          {
            "項目": "ライセンス",
            "RagLeap Core": "MIT"
          },
          {
            "項目": "対応環境",
            "RagLeap Core": "Linux、macOS、WindowsのDocker"
          },
          {
            "項目": "AIモデル",
            "RagLeap Core": "Ollama、または自分のキーを使うクラウド事業者"
          },
          {
            "項目": "価格",
            "RagLeap Core": "無料。クラウド利用時は事業者の料金"
          },
          {
            "項目": "操作画面",
            "RagLeap Core": "ウェブ管理画面、チャット連携、REST API"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "RagLeap Coreでできること",
        "content": [
          "**文書をアップロードして質問すると、出典ファイルを示した回答が返ります。** 28のファイル形式とハイブリッド検索に対応するとされています。",
          "役割を持つアシスタントが操作を提案し、承認待ちの一覧に入ります。操作は監査ログに記録されます。",
          "任意で定期実行、コード用サンドボックス、許可リスト付きMCPクライアントがあります。管理画面にはまだチャット欄がありません。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "データと制限",
        "content": [
          "**文書とデータベースは自分のサーバーに置かれ、外に出る内容は設定したAI事業者と連携先で決まります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "チャットと埋め込みの両方にOllamaを使うと、文書の文章はサーバー内にとどまるとされています。",
          "メッセージ連携や接続サービスには、そこから送った内容が渡ります。",
          "公式サイトのプライバシーページはウェブサイトのみが対象で、自分で運用するソフトは対象外です。運営国の記載は見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Coreと代替ツール",
        "content": [
          "文書を活用するほかのセルフホスト手段です。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "RagLeap Core",
            "向いている場合": "承認してから動く役割別アシスタントが欲しい",
            "価格": "無料。クラウドは事業者料金"
          },
          {
            "ツール": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "向いている場合": "ワークフローを画面上で組みたい",
            "価格": "自己運用は無料、クラウドは有料"
          },
          {
            "ツール": "[RAGFlow](/ja/power-local-llm/ragflow-document-understanding-rag-review)",
            "向いている場合": "複雑な文書の読み取りを重視したい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "RagLeap Coreは無料ですか？",
            "a": "無料です。MITライセンスでキーは不要です。クラウドAI、電話、メッセージサービスの料金がかかる場合があります。"
          },
          {
            "q": "ホスト版はありますか？",
            "a": "READMEによると、RagLeapが運営するクラウドサービスの予定はなく、自分で運用します。"
          },
          {
            "q": "複数の会社で1つの環境を共有できますか？",
            "a": "現在はできません。READMEは環境ごとに1つの文書群とし、マルチテナントは時期未定としています。"
          },
          {
            "q": "導入には何が必要ですか？",
            "a": "Dockerと、ローカル構成では動作するOllamaです。スクリプトがコンテナで起動することもできます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "RagLeap Coreは、文書への回答と操作提案を自分で運用し、承認の手順を残したい人に向いています。",
          "機能の幅が広い新しいプロジェクトなので、まずは機密でないデータで試してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — 機能、状況、制限",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — インストーラー",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — ローカル構成の初期値",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — 音声機能の修正済みアドバイザリ",
          "[RagLeap](https://ragleap.com) — 公式サイト",
          "[Website privacy page](https://ragleap.com/privacy.html) — プライバシーページの対象範囲"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Dify Review](/ja/power-local-llm/dify-ai-workflow-builder-review) — 画面で組むAIアプリ開発",
          "[RAGFlow Review](/ja/power-local-llm/ragflow-document-understanding-rag-review) — 文書重視の検索",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-pt.webp",
    "title": "RagLeap Core: assistentes de IA auto-hospedados que pedem aprovação",
    "seoTitle": "Análise do RagLeap Core: agentes de IA com aprovação",
    "intro": "O RagLeap Core é um software de servidor de código aberto que responde com base nos seus documentos e oferece assistentes de IA por função que propõem ações. Segundo o projeto, você as aprova antes da execução. Veja instalação, modelos locais, dados, preço e limites.",
    "metaDescription": "RagLeap Core é um software auto-hospedado sob licença MIT para respostas sobre documentos e assistentes de IA com aprovação, e pode usar Ollama.",
    "twitterDescription": "Análise do RagLeap Core: assistentes de IA auto-hospedados que perguntam antes de agir, com opção local Ollama. Sem teste prático.",
    "audience": "Donos de negócio e desenvolvedores com boa base técnica, capazes de rodar Docker no próprio servidor e que querem controlar o que um assistente faz.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core análise",
    "targetKeywords": [
      "ragleap core análise",
      "ragleap",
      "funcionários de ia auto-hospedados",
      "agentes de ia com aprovação",
      "rag auto-hospedado ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O RagLeap Core é um software que você mesmo hospeda, responde com base nos seus documentos e deixa assistentes de IA proporem ações para aprovação.** É de código aberto sob licença MIT e pode rodar com Ollama. Esta análise se baseia no repositório e no site; não o instalamos nem testamos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O RagLeap Core age sem perguntar?",
        "answer": "Não na configuração padrão. O README diz que a autonomia vem desligada, que o modo “semi” pede aprovação de cada ação e que o modo “full” precisa ser ativado.",
        "bullets": [
          "Licença MIT sem chave de licença, segundo o projeto.",
          "Instalador de um comando, que exige Docker.",
          "Chat e vetorização locais pelo Ollama, se você escolher essa opção."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-it-does"
      },
      {
        "label": "Dados e limites",
        "anchor": "data-and-limits"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core é um sistema auto-hospedado sob licença MIT para respostas sobre documentos e assistentes de IA com aprovação."
          },
          {
            "type": "plain-terms",
            "text": "Ele lê seus arquivos, responde citando a fonte e prepara ações, como uma mensagem, que você aprova antes."
          }
        ],
        "items": [
          "O projeto lista 50 assistentes por função, do suporte às finanças.",
          "As ações incluem e-mail, Slack, webhooks, registros do HubSpot e eventos de agenda, configurados por você.",
          "Depois de configurado, dá para conversar por WhatsApp, Telegram, Discord ou chamadas de voz.",
          "A versão 0.14.13 saiu em 2 de janeiro de 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o RagLeap Core",
        "content": [
          "**Execute o script de instalação do repositório ou clone-o e inicie com Docker Compose.** O script pergunta qual IA usar; escolha a opção local com Ollama se o texto deve ficar no seu servidor."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://ragleap.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/ragleap/ragleap-core)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "Leia o script antes de enviá-lo ao terminal. O mantenedor diz que o instalador do Windows rodou em duas máquinas e que desktops macOS e Linux ainda não foram verificados."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Escolha o provedor de IA com atenção:** a configuração padrão usa um modelo na nuvem e o texto vai para esse provedor. A opção local usa Ollama para chat e vetores.",
          "**Use uma versão atual:** um aviso publicado diz que o servidor de voz até a versão 0.12.0 não tinha autenticação; foi corrigido na 0.12.1.",
          "**Mantenha a aprovação:** revise cada ação proposta, principalmente antes de usar a autonomia total.",
          "**Projeto inicial:** o repositório é de julho de 2026 e marca vários módulos como pré-alfa, experimentais ou planejados.",
          "**Não é consultoria:** funções de RH, finanças, jurídico ou triagem de saúde não substituem um profissional. Confira as respostas antes de agir."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Item",
          "RagLeap Core"
        ],
        "rows": [
          {
            "Item": "Versão",
            "RagLeap Core": "0.14.13"
          },
          {
            "Item": "Última atualização",
            "RagLeap Core": "2 de janeiro de 2027 (versão)"
          },
          {
            "Item": "Licença",
            "RagLeap Core": "MIT"
          },
          {
            "Item": "Plataformas",
            "RagLeap Core": "Docker no Linux, macOS ou Windows"
          },
          {
            "Item": "Modelos de IA",
            "RagLeap Core": "Ollama ou provedores em nuvem com sua chave"
          },
          {
            "Item": "Preço",
            "RagLeap Core": "Grátis; taxas do provedor se usar a nuvem"
          },
          {
            "Item": "Interface",
            "RagLeap Core": "Painel web, canais de chat e API REST"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o RagLeap Core faz",
        "content": [
          "**Você envia documentos e faz perguntas, e as respostas apontam o arquivo de origem.** O projeto lista 28 tipos de arquivo e busca híbrida.",
          "Os assistentes propõem ações que esperam numa caixa de aprovações. Um log de auditoria as registra.",
          "Há opções de verificações agendadas, ambiente isolado para código e cliente MCP com lista permitida. O painel ainda não tem tela de chat."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Dados e limites",
        "content": [
          "**Documentos e banco de dados ficam no seu servidor; o que sai depende dos provedores de IA e canais que você configurar.** A PromptQuorum não analisou o tráfego de rede."
        ],
        "items": [
          "Com Ollama para chat e vetores, o projeto diz que o texto dos documentos fica no seu servidor.",
          "Canais de mensagem e serviços conectados recebem o que você enviar por eles.",
          "A página de privacidade cobre apenas os sites, não o software que você hospeda. Não encontramos o país da empresa."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Core e alternativas",
        "content": [
          "Outras formas auto-hospedadas de trabalhar com seus documentos."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "RagLeap Core",
            "Escolha se": "Você quer assistentes por função cujas ações aguardam aprovação",
            "Preço": "Grátis; taxas se for na nuvem"
          },
          {
            "Ferramenta": "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Escolha se": "Você quer montar fluxos visualmente",
            "Preço": "Grátis no seu servidor; nuvem paga"
          },
          {
            "Ferramenta": "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)",
            "Escolha se": "Você quer focar na leitura de documentos complexos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O RagLeap Core é gratuito?",
            "a": "Sim. Tem licença MIT e não exige chave. Um provedor de IA em nuvem, telefonia ou mensageria pode cobrar."
          },
          {
            "q": "Existe versão hospedada?",
            "a": "O README diz que não há serviço em nuvem gerido pela RagLeap previsto; você mesmo o opera."
          },
          {
            "q": "Várias empresas podem dividir uma instalação?",
            "a": "Hoje não. O README descreve um conjunto de documentos por implantação e prevê multi-inquilino sem data."
          },
          {
            "q": "Do que preciso para instalar?",
            "a": "Docker e, na opção local, um Ollama funcionando; o script pode iniciá-lo em um contêiner."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O RagLeap Core serve a quem quer hospedar respostas sobre documentos e propostas de ação, mantendo uma etapa de aprovação.",
          "Pese que é um projeto novo de escopo amplo e experimente primeiro com dados não sensíveis."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — recursos, status e limites",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — instalador",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — padrões do modo local",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — aviso do canal de voz, corrigido",
          "[RagLeap](https://ragleap.com) — site do projeto",
          "[Website privacy page](https://ragleap.com/privacy.html) — alcance da página de privacidade"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Dify Review](/pt/power-local-llm/dify-ai-workflow-builder-review) — criador visual de apps de IA",
          "[RAGFlow Review](/pt/power-local-llm/ragflow-document-understanding-rag-review) — busca focada em documentos",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-ar.webp",
    "title": "مراجعة RagLeap Core: مساعدو ذكاء تستضيفهم وينتظرون موافقتك",
    "seoTitle": "مراجعة RagLeap Core: مساعدو ذكاء بموافقة مسبقة منك",
    "intro": "RagLeap Core برنامج خادم مفتوح المصدر يجيب من مستنداتك ويقدّم مساعدين أذكياء حسب الدور يقترحون إجراءات. ووفق المشروع توافق عليها قبل تنفيذها. نتناول التثبيت والنماذج المحلية وتدفق البيانات والسعر والقيود.",
    "metaDescription": "RagLeap Core برنامج برخصة MIT تستضيفه بنفسك للإجابة من المستندات ومساعدين أذكياء بخطوة موافقة، مع خيار Ollama المحلي.",
    "twitterDescription": "مراجعة RagLeap Core: مساعدو ذكاء مستضافون ذاتيًا يسألون قبل التنفيذ، مع خيار Ollama المحلي. دون اختبار عملي.",
    "audience": "لأصحاب الأعمال والمطورين المتمكنين تقنيًا الذين يشغّلون Docker على خادمهم ويريدون التحكم فيما يُسمح للمساعد بفعله.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة RagLeap Core",
    "targetKeywords": [
      "مراجعة RagLeap Core",
      "RagLeap",
      "موظفو ذكاء اصطناعي مستضافون ذاتيًا",
      "وكلاء ذكاء بموافقة",
      "RAG ذاتي الاستضافة Ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Core برنامج تستضيفه بنفسك يجيب من مستنداتك ويترك لمساعدين أذكياء اقتراح إجراءات تنتظر موافقتك.** وهو مفتوح المصدر برخصة MIT ويمكنه العمل مع Ollama. تستند المراجعة إلى المستودع والموقع، ولم نثبّته أو نجرّبه.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل ينفّذ RagLeap Core إجراءات دون سؤال؟",
        "answer": "ليس في الإعداد الافتراضي. يقول README إن الاستقلالية معطّلة افتراضيًا، وإن وضع semi يطلب موافقتك على كل إجراء، وإن وضع full يجب تفعيله صراحة.",
        "bullets": [
          "رخصة MIT دون مفتاح ترخيص، وفق المشروع.",
          "مثبّت بأمر واحد ويحتاج إلى Docker.",
          "محادثة وتضمين محليان عبر Ollama إن اخترت هذا الخيار."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-it-does"
      },
      {
        "label": "البيانات والقيود",
        "anchor": "data-and-limits"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core نظام تستضيفه بنفسك برخصة MIT للإجابة من المستندات ومساعدين أذكياء بخطوة موافقة."
          },
          {
            "type": "plain-terms",
            "text": "يقرأ ملفاتك ويجيب مع الإشارة إلى المصدر ويُعدّ إجراءات مثل رسالة توافق عليها أولًا."
          }
        ],
        "items": [
          "يذكر المشروع 50 مساعدًا حسب الدور، من الدعم إلى المالية.",
          "تشمل الإجراءات البريد وSlack وwebhooks وسجلات HubSpot ومواعيد التقويم، وأنت من يضبطها.",
          "بعد الإعداد تمكن المحادثة عبر WhatsApp أو Telegram أو Discord أو المكالمات الصوتية.",
          "صدر الإصدار 0.14.13 في 2 يناير 2027."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على RagLeap Core",
        "content": [
          "**شغّل سكربت التثبيت من المستودع، أو انسخه وابدأه بـ Docker Compose.** يسألك السكربت عن الذكاء المستخدم؛ اختر خيار Ollama المحلي إن أردت بقاء النص على خادمك."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[الموقع](https://ragleap.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/ragleap/ragleap-core)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "اقرأ السكربت قبل تمريره إلى الطرفية. يقول المشرف إن مثبّت Windows شُغّل على جهازين وإن أجهزة macOS وLinux المكتبية لم تُتحقق بعد."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**اختر مزوّد الذكاء بوعي:** يستخدم الإعداد الافتراضي نموذجًا سحابيًا فيذهب النص إلى ذلك المزوّد. ويستخدم الخيار المحلي Ollama للمحادثة والتضمين.",
          "**استخدم إصدارًا حديثًا:** يفيد تنبيه أمني منشور بأن خادم الصوت حتى الإصدار 0.12.0 لم يكن فيه تسجيل دخول، وأُصلح في 0.12.1.",
          "**أبقِ الموافقة مفعّلة:** راجع كل إجراء مقترح، خاصة قبل استخدام وضع الاستقلالية الكاملة.",
          "**مشروع في بدايته:** يعود المستودع إلى يوليو 2026 ويصنّف عدة وحدات بأنها ما قبل ألفا أو تجريبية أو مخططة.",
          "**ليست استشارة:** أدوار الموارد البشرية والمالية والقانون واستقبال المرضى لا تحل محل المختص. تحقّق من الإجابات قبل التصرف."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "RagLeap Core"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "RagLeap Core": "0.14.13"
          },
          {
            "الخاصية": "آخر تحديث",
            "RagLeap Core": "2 يناير 2027 (إصدار)"
          },
          {
            "الخاصية": "الرخصة",
            "RagLeap Core": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "RagLeap Core": "Docker على Linux أو macOS أو Windows"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي",
            "RagLeap Core": "Ollama أو مزوّدون سحابيون بمفتاحك"
          },
          {
            "الخاصية": "السعر",
            "RagLeap Core": "مجاني؛ رسوم المزوّد عند استخدام السحابة"
          },
          {
            "الخاصية": "الواجهة",
            "RagLeap Core": "لوحة ويب وقنوات محادثة وواجهة REST"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل RagLeap Core",
        "content": [
          "**ترفع المستندات وتطرح الأسئلة، وتشير الإجابات إلى الملف المصدر.** يذكر المشروع 28 نوع ملف وبحثًا هجينًا.",
          "يقترح المساعدون إجراءات تنتظر في صندوق الموافقات، ويسجلها سجل تدقيق.",
          "وتوجد اختياريًا مهام مجدولة وبيئة معزولة للشيفرة وعميل MCP بقائمة مسموحة. ولا تملك اللوحة شاشة محادثة بعد."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "البيانات والقيود",
        "content": [
          "**تبقى المستندات وقاعدة البيانات على خادمك، وما يغادره يتوقف على مزوّدي الذكاء والقنوات التي تضبطها.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "عند استخدام Ollama للمحادثة والتضمين يقول المشروع إن نص المستندات يبقى على خادمك.",
          "تستقبل قنوات المراسلة والخدمات المتصلة ما ترسله عبرها.",
          "صفحة الخصوصية تخص المواقع فقط، لا البرنامج الذي تستضيفه. ولم نجد بلدًا مذكورًا للجهة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "‏RagLeap Core وبدائله",
        "content": [
          "طرق أخرى مستضافة ذاتيًا للعمل على مستنداتك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "RagLeap Core",
            "اخترها إذا": "تريد مساعدين حسب الدور تنتظر إجراءاتهم الموافقة",
            "السعر": "مجاني؛ رسوم عند السحابة"
          },
          {
            "الأداة": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "اخترها إذا": "تريد بناء مسارات العمل بصريًا",
            "السعر": "مجاني على خادمك؛ السحابة مدفوعة"
          },
          {
            "الأداة": "[RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review)",
            "اخترها إذا": "تريد التركيز على قراءة المستندات المعقدة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل RagLeap Core مجاني؟",
            "a": "نعم، برخصة MIT ودون مفتاح. قد يفرض مزوّد سحابي أو خدمة هاتف أو مراسلة رسومًا."
          },
          {
            "q": "هل توجد نسخة مستضافة؟",
            "a": "يقول README إنه لا توجد خدمة سحابية تديرها RagLeap في الخطة؛ أنت تشغّله."
          },
          {
            "q": "هل تتشارك عدة شركات تثبيتًا واحدًا؟",
            "a": "ليس حاليًا. يصف README مجموعة مستندات واحدة لكل نشر ويخطط لتعدد المستأجرين دون موعد."
          },
          {
            "q": "ماذا أحتاج للتثبيت؟",
            "a": "Docker، وللخيار المحلي Ollama يعمل؛ ويمكن للسكربت تشغيله في حاوية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب RagLeap Core من يريد استضافة الإجابة من المستندات واقتراح الإجراءات بنفسه مع خطوة موافقة.",
          "ضع في الحسبان أنه مشروع حديث واسع النطاق، وجرّبه أولًا ببيانات غير حساسة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — الميزات والحالة والقيود",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — المثبّت",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — إعدادات التشغيل المحلي",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — تنبيه القناة الصوتية، وقد أُصلح",
          "[RagLeap](https://ragleap.com) — موقع المشروع",
          "[Website privacy page](https://ragleap.com/privacy.html) — نطاق صفحة الخصوصية"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Dify Review](/ar/power-local-llm/dify-ai-workflow-builder-review) — أداة بصرية لبناء تطبيقات الذكاء",
          "[RAGFlow Review](/ar/power-local-llm/ragflow-document-understanding-rag-review) — استرجاع يركز على المستندات",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلية"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-zh.webp",
    "title": "RagLeap Core 评测：先经你批准再行动的自托管 AI 助手",
    "seoTitle": "RagLeap Core 评测：需批准的自托管 AI 助手",
    "intro": "RagLeap Core 是开源服务器软件，能依据你的文档作答，并提供可提出操作建议的角色型 AI 助手。据项目介绍，这些操作经你批准后才执行。本评测介绍安装、本地模型、数据流向、价格和限制。",
    "metaDescription": "RagLeap Core 是 MIT 许可的自托管软件，可依据文档作答，提供需经批准的 AI 助手，并支持 Ollama 本地运行。附安装与限制说明。",
    "twitterDescription": "RagLeap Core 评测：执行前先询问的自托管 AI 助手，可选 Ollama 本地运行。未做实机测试。",
    "audience": "适合能在自己服务器上运行 Docker、并希望掌控助手权限的技术型经营者和开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core 评测",
    "targetKeywords": [
      "ragleap core 评测",
      "ragleap",
      "自托管 ai 员工",
      "需审批的 ai 智能体",
      "自托管 rag ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Core 是自行托管的软件，可依据你的文档回答问题，并让 AI 助手提出等待你批准的操作。** 它以 MIT 许可开源，可配合 Ollama 运行。本评测依据代码仓库和官网，未安装或测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "RagLeap Core 会不经询问就行动吗？",
        "answer": "默认设置下不会。据 README，自主模式默认关闭，semi 模式要求你批准每个操作，full 模式需主动开启。",
        "bullets": [
          "项目称采用 MIT 许可，无需许可密钥。",
          "一条命令即可安装，需要 Docker。",
          "如选择该选项，对话和向量化可通过 Ollama 在本地完成。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-it-does"
      },
      {
        "label": "数据与限制",
        "anchor": "data-and-limits"
      },
      {
        "label": "替代工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core 是 MIT 许可的自托管系统，提供文档问答和需批准的 AI 助手。"
          },
          {
            "type": "plain-terms",
            "text": "它读取你的文件，注明出处作答，并准备发消息等操作，由你先批准。"
          }
        ],
        "items": [
          "项目列出50个角色型助手，涵盖客服到财务。",
          "操作包括邮件、Slack、webhook、HubSpot 记录和日历事件，均由你配置。",
          "配置后可通过 WhatsApp、Telegram、Discord 或语音通话对话。",
          "0.14.13 版于2027年1月2日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 RagLeap Core",
        "content": [
          "**运行仓库中的安装脚本，或克隆后用 Docker Compose 启动。** 脚本会询问使用哪种 AI；若希望文本留在自己服务器上，请选择本地 Ollama。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[官方网站](https://ragleap.com)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/ragleap/ragleap-core)"
          },
          {
            "项目": "安装指南",
            "链接": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "请先阅读脚本再交给终端执行。维护者称 Windows 安装脚本在两台机器上运行过，macOS 和 Linux 桌面尚未验证。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**谨慎选择 AI 提供方：** 默认配置使用云端模型，文本会发给该服务商。本地选项用 Ollama 处理对话和向量。",
          "**使用新版本：** 已公布的安全公告称，0.12.0 及更早版本的语音服务器没有身份验证，已在 0.12.1 修复。",
          "**保持审批开启：** 逐一核对建议的操作，启用完全自主模式前尤其要谨慎。",
          "**项目尚处早期：** 仓库创建于2026年7月，多个模块标为预览版、实验性或计划中。",
          "**不构成专业意见：** 人事、财务、法务或就诊登记角色不能替代专业人员。行动前请核对回答。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "RagLeap Core"
        ],
        "rows": [
          {
            "项目": "版本",
            "RagLeap Core": "0.14.13"
          },
          {
            "项目": "最近更新",
            "RagLeap Core": "2027年1月2日（版本发布）"
          },
          {
            "项目": "许可证",
            "RagLeap Core": "MIT"
          },
          {
            "项目": "支持平台",
            "RagLeap Core": "Linux、macOS 或 Windows 上的 Docker"
          },
          {
            "项目": "AI 模型",
            "RagLeap Core": "Ollama，或使用自有密钥的云服务商"
          },
          {
            "项目": "价格",
            "RagLeap Core": "免费；使用云端模型需付服务商费用"
          },
          {
            "项目": "操作界面",
            "RagLeap Core": "网页面板、聊天渠道和 REST API"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "RagLeap Core 能做什么",
        "content": [
          "**上传文档并提问，回答会标注来源文件。** 项目称支持28种文件类型和混合检索。",
          "角色型助手提出的操作会进入待审批列表，并记入审计日志。",
          "可选功能包括定时任务、代码沙箱和带白名单的 MCP 客户端。面板暂无聊天界面。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "数据与限制",
        "content": [
          "**文档和数据库保留在你的服务器上；哪些内容外发取决于你配置的 AI 提供方和渠道。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "对话和向量化都使用 Ollama 时，项目称文档文本留在你的服务器上。",
          "消息渠道和接入的服务会收到你经由它们发送的内容。",
          "官网隐私页面只涵盖网站，不涵盖你自行托管的软件。我们未找到运营方所在国家的说明。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Core 与替代工具",
        "content": [
          "以下是基于文档的其他自托管方案。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "RagLeap Core",
            "适合场景": "需要操作经审批的角色型助手",
            "价格": "免费；用云端需付费"
          },
          {
            "工具": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "适合场景": "想以可视化方式搭建工作流",
            "价格": "自行托管免费；云端收费"
          },
          {
            "工具": "[RAGFlow](/zh/power-local-llm/ragflow-document-understanding-rag-review)",
            "适合场景": "重点是读懂复杂文档",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "RagLeap Core 免费吗？",
            "a": "免费。MIT 许可，无需密钥。云端 AI、电话或消息服务可能另行收费。"
          },
          {
            "q": "有托管版吗？",
            "a": "README 称没有推出 RagLeap 托管云服务的计划，需自行运行。"
          },
          {
            "q": "多家公司能共用一套部署吗？",
            "a": "目前不能。README 称每个部署一套文档，多租户功能已列入计划但无时间表。"
          },
          {
            "q": "安装需要什么？",
            "a": "需要 Docker；本地选项还需可用的 Ollama，脚本可在容器中启动它。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "RagLeap Core 适合想自行托管文档问答和操作建议、并保留审批环节的人。",
          "这是一个范围很广的新项目，建议先用非敏感数据试用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — 功能、状态与限制",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — 安装脚本",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — 本地运行默认值",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — 语音渠道安全公告（已修复）",
          "[RagLeap](https://ragleap.com) — 项目网站",
          "[Website privacy page](https://ragleap.com/privacy.html) — 隐私页面的适用范围"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Dify Review](/zh/power-local-llm/dify-ai-workflow-builder-review) — 可视化 AI 应用搭建",
          "[RAGFlow Review](/zh/power-local-llm/ragflow-document-understanding-rag-review) — 侧重文档的检索",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/ragleap-core-review-hero-ko.webp",
    "title": "RagLeap Core 리뷰: 승인 후 실행하는 셀프 호스팅 AI 도우미",
    "seoTitle": "RagLeap Core 리뷰: 승인형 셀프 호스팅 AI",
    "intro": "RagLeap Core는 사용자의 문서로 답하고, 역할별 AI 도우미가 작업을 제안하는 오픈소스 서버 소프트웨어입니다. 프로젝트에 따르면 작업은 승인 후에 실행됩니다. 설치, 로컬 모델, 데이터 흐름, 가격, 한계를 다룹니다.",
    "metaDescription": "RagLeap Core는 MIT 라이선스의 셀프 호스팅 소프트웨어로, 문서 기반 답변과 승인형 AI 도우미를 제공하며 Ollama도 지원합니다.",
    "twitterDescription": "RagLeap Core 리뷰: 실행 전에 묻는 셀프 호스팅 AI 도우미, Ollama 로컬 옵션 지원. 직접 테스트하지 않았습니다.",
    "audience": "자체 서버에서 Docker를 운영할 수 있고 도우미의 권한을 직접 관리하려는 사업자와 개발자에게 적합합니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ragleap core 리뷰",
    "targetKeywords": [
      "ragleap core 리뷰",
      "ragleap",
      "셀프 호스팅 ai 직원",
      "승인형 ai 에이전트",
      "셀프 호스팅 rag ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RagLeap Core는 직접 호스팅하여 문서로 답을 얻고, AI 도우미가 제안한 작업을 승인해 사용하는 소프트웨어입니다.** MIT 라이선스 오픈소스이며 Ollama로도 작동합니다. 이 리뷰는 저장소와 웹사이트에 근거하며 설치하거나 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "RagLeap Core는 묻지 않고 작업합니까?",
        "answer": "기본 설정에서는 그렇지 않습니다. README에 따르면 자율 모드는 기본적으로 꺼져 있고, semi 모드는 작업마다 승인을 요청하며, full 모드는 직접 켜야 합니다.",
        "bullets": [
          "프로젝트에 따르면 MIT 라이선스이며 라이선스 키가 필요 없습니다.",
          "명령 하나로 설치하며 Docker가 필요합니다.",
          "선택하면 대화와 임베딩을 Ollama로 로컬에서 처리합니다."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치하기",
        "anchor": "get-it"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-it-does"
      },
      {
        "label": "데이터와 한계",
        "anchor": "data-and-limits"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RagLeap Core는 문서 답변과 승인형 AI 도우미를 제공하는 MIT 라이선스 셀프 호스팅 시스템입니다."
          },
          {
            "type": "plain-terms",
            "text": "파일을 읽고 출처를 밝혀 답하며, 메시지 발송 같은 작업은 먼저 승인을 받습니다."
          }
        ],
        "items": [
          "지원부터 재무까지 50개의 역할별 도우미가 있다고 합니다.",
          "이메일, Slack, 웹훅, HubSpot 기록, 일정 등록 같은 작업을 직접 설정해 씁니다.",
          "설정하면 WhatsApp, Telegram, Discord, 음성 통화로도 대화합니다.",
          "0.14.13 버전은 2027년 1월 2일에 공개되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "RagLeap Core 설치하기",
        "content": [
          "**저장소의 설치 스크립트를 실행하거나 복제한 뒤 Docker Compose로 시작합니다.** 스크립트가 사용할 AI를 묻습니다. 텍스트를 서버에 두려면 로컬 Ollama를 선택하십시오."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://ragleap.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/ragleap/ragleap-core)"
          },
          {
            "항목": "설치 안내",
            "링크": "[Quickstart](https://github.com/ragleap/ragleap-core#quickstart)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://ragleap.com/privacy.html)"
          }
        ],
        "note": "셸에 넘기기 전에 스크립트를 읽어 보십시오. 관리자에 따르면 Windows 설치 프로그램은 두 대의 PC에서 실행되었고 macOS·Linux 데스크톱은 아직 검증되지 않았습니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**AI 제공자를 신중히 선택하십시오:** 기본 구성은 클라우드 모델을 사용하므로 텍스트가 해당 업체로 전송됩니다. 로컬 옵션은 대화와 임베딩에 Ollama를 씁니다.",
          "**최신 버전을 사용하십시오:** 공개된 보안 권고에 따르면 0.12.0 이하의 음성 서버에는 인증이 없었으며 0.12.1에서 수정되었습니다.",
          "**승인을 켜 두십시오:** 제안된 작업을 매번 확인하고, 완전 자율 모드를 쓰기 전에는 특히 주의하십시오.",
          "**초기 단계 프로젝트:** 저장소는 2026년 7월에 만들어졌고 여러 모듈이 프리알파, 실험, 계획 상태입니다.",
          "**자문이 아닙니다:** 인사, 재무, 법무, 진료 접수 역할은 전문가를 대신하지 않습니다. 행동 전에 답변을 확인하십시오."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "RagLeap Core"
        ],
        "rows": [
          {
            "항목": "버전",
            "RagLeap Core": "0.14.13"
          },
          {
            "항목": "최근 업데이트",
            "RagLeap Core": "2027년 1월 2일(릴리스)"
          },
          {
            "항목": "라이선스",
            "RagLeap Core": "MIT"
          },
          {
            "항목": "플랫폼",
            "RagLeap Core": "Linux, macOS, Windows의 Docker"
          },
          {
            "항목": "AI 모델",
            "RagLeap Core": "Ollama 또는 자체 키를 쓰는 클라우드 업체"
          },
          {
            "항목": "가격",
            "RagLeap Core": "무료, 클라우드 사용 시 업체 요금"
          },
          {
            "항목": "인터페이스",
            "RagLeap Core": "웹 대시보드, 채팅 채널, REST API"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "RagLeap Core가 하는 일",
        "content": [
          "**문서를 올리고 질문하면 출처 파일을 밝힌 답변을 받습니다.** 28개 파일 형식과 하이브리드 검색을 지원한다고 합니다.",
          "역할별 도우미가 제안한 작업은 승인 대기함에 쌓이며 감사 로그에 기록됩니다.",
          "선택 기능으로 예약 작업, 코드 샌드박스, 허용 목록 기반 MCP 클라이언트가 있습니다. 대시보드에는 아직 채팅 화면이 없습니다."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "데이터와 한계",
        "content": [
          "**문서와 데이터베이스는 사용자 서버에 남으며, 외부로 나가는 내용은 설정한 AI 업체와 채널에 달려 있습니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "대화와 임베딩에 모두 Ollama를 쓰면 문서 텍스트가 서버에 남는다고 합니다.",
          "메신저 채널과 연결된 서비스는 그곳으로 보낸 내용을 받습니다.",
          "웹사이트의 개인정보 페이지는 웹사이트에만 적용되며 직접 운영하는 소프트웨어는 대상이 아닙니다. 운영 국가 표기는 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "RagLeap Core와 대안",
        "content": [
          "문서를 활용하는 다른 셀프 호스팅 방법입니다."
        ],
        "columns": [
          "도구",
          "선택 기준",
          "가격"
        ],
        "rows": [
          {
            "도구": "RagLeap Core",
            "선택 기준": "작업이 승인을 기다리는 역할별 도우미를 원하는 경우",
            "가격": "무료, 클라우드 사용 시 요금"
          },
          {
            "도구": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "선택 기준": "워크플로를 시각적으로 만들려는 경우",
            "가격": "직접 운영 무료, 클라우드 유료"
          },
          {
            "도구": "[RAGFlow](/ko/power-local-llm/ragflow-document-understanding-rag-review)",
            "선택 기준": "복잡한 문서 읽기에 집중하려는 경우",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "RagLeap Core는 무료입니까?",
            "a": "무료입니다. MIT 라이선스이며 키가 필요 없습니다. 클라우드 AI, 전화, 메신저 서비스는 요금이 들 수 있습니다."
          },
          {
            "q": "호스팅 버전이 있습니까?",
            "a": "README에 따르면 RagLeap이 운영하는 클라우드 서비스는 계획이 없으며 직접 운영합니다."
          },
          {
            "q": "여러 회사가 한 설치를 함께 쓸 수 있습니까?",
            "a": "현재는 불가합니다. README는 배포당 문서 집합 하나를 설명하며 멀티테넌트는 일정 없이 계획 중입니다."
          },
          {
            "q": "설치에 무엇이 필요합니까?",
            "a": "Docker가 필요하고, 로컬 옵션에는 작동하는 Ollama가 필요합니다. 스크립트가 컨테이너로 실행할 수도 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "RagLeap Core는 문서 답변과 작업 제안을 직접 호스팅하며 승인 단계를 두려는 사람에게 적합합니다.",
          "범위가 넓은 신생 프로젝트이므로 민감하지 않은 데이터로 먼저 써 보십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/ragleap/ragleap-core) — 기능, 상태, 한계",
          "[Release v0.14.13](https://github.com/ragleap/ragleap-core/releases/tag/v0.14.13) — 설치 스크립트",
          "[Install script](https://github.com/ragleap/ragleap-core/blob/main/install.sh) — 로컬 실행 기본값",
          "[Security advisory](https://github.com/ragleap/ragleap-core/security/advisories/GHSA-fg9g-772q-rr9c) — 음성 채널 권고(수정됨)",
          "[RagLeap](https://ragleap.com) — 프로젝트 웹사이트",
          "[Website privacy page](https://ragleap.com/privacy.html) — 개인정보 페이지의 적용 범위"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Dify Review](/ko/power-local-llm/dify-ai-workflow-builder-review) — 시각적 AI 앱 제작 도구",
          "[RAGFlow Review](/ko/power-local-llm/ragflow-document-understanding-rag-review) — 문서 중심 검색",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  },
}
