// llm-fw Review: local prompt-injection firewall for LLM API traffic
// Slug: llm-fw-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/PIsberg/llm-fw (README, LICENSE.md, docs/BENCHMARK.md, THREAT-MODEL.md,
// guides, releases v0.9.11, SECURITY.md), deversity.se/llmfw, deversity.se privacy and terms. Fact file: docs/name-search-facts/llm-fw.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://deversity.se/llmfw/",
    "nugget": {
      "angle": "the 100% score comes from its own tuned test set",
      "fact": "The project's benchmark page says the 100% corpus was authored and tuned alongside the detectors; on a separate jailbreak set the default stages blocked 60.0%.",
      "sourceUrl": "https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "llm-fw Review: The 100% Score Is From Its Own Test Set",
    "seoTitle": "llm-fw Review: The 100% Score Is From Its Own Test Set",
    "intro": "llm-fw is a firewall that runs on your machine and checks requests to language model APIs for prompt injection and leaked secrets. Its maker is Deversity AB in Sweden, and the latest release is [v0.9.11 of 23 December 2026](https://github.com/PIsberg/llm-fw/releases). This review is based on the repository and product page, checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "llm-fw screens for prompt injection locally, but its 100% score comes from a tuned test set; a separate set gave 60%. Licence, root CA and setup checked.",
    "twitterDescription": "llm-fw review: a local prompt-injection firewall. What its own benchmark says beyond the headline score.",
    "audience": "Developers who want to filter LLM traffic on their own machine and need to know the detection limits, the certificate it installs and the licence terms.",
    "readTime": "6 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-fw review",
    "targetKeywords": [
      "llm-fw review",
      "llm-fw github",
      "llm firewall local",
      "prompt injection firewall",
      "llm-fw benchmark",
      "llm-fw license"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fw is a local proxy that inspects LLM API requests and refuses the ones it flags as prompt injection.** **The maker's headline score of 100% comes from a test set tuned together with the rules; on separate data the default setup catches less.**",
    "quickAnswerTop": {
      "en": {
        "question": "How well does llm-fw detect prompt injection?",
        "answer": "It depends on the data. The [benchmark page](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) reports 60.0% for the default stages on a separate jailbreak set and 28.3% on a multilingual set, measured 11 November 2026 with an earlier ruleset. The product page also reports 95% on 1,071 InjecAgent tool-output cases.",
        "bullets": [
          "The same jailbreak set reached 73.4% with the opt-in classifier in its default mode.",
          "Free for noncommercial use; company use needs a paid licence.",
          "Runs with Node.js 22 or newer on Windows, macOS and Linux."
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
        "label": "Before You Install llm-fw",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is llm-fw?",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features and How It Blocks",
        "anchor": "how-it-works"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who It Suits and Who Should Skip It",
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
            "text": "llm-fw is a proxy on your own computer that screens what your AI tools send to model providers."
          },
          {
            "type": "plain-terms",
            "text": "Point your tools at it, and it checks each request before it leaves; clean ones are passed on to the provider you already use."
          }
        ],
        "items": [
          "Scope: it screens traffic; it does not sandbox an agent or decide which tools it may run.",
          "Trust: setup adds its own certificate authority to your operating system.",
          "Licence: PolyForm Noncommercial 1.0.0, so it is not open source.",
          "Release: version 0.9.11 is dated 23 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, documentation and product page, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked llm-fw."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install llm-fw",
        "content": "**Setup changes how your whole machine trusts encrypted connections, so read these points first.**",
        "items": [
          "The [threat model](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) says the local certificate authority has no name constraints: whoever reads its key can intercept every TLS connection the machine makes.",
          "Setup sets `HTTPS_PROXY`, `NO_PROXY` and `NODE_EXTRA_CA_CERTS`, edits IDE proxy settings and, with admin rights, redirects traffic at system level. `llm-fw uninstall` is documented to reverse it.",
          "Some paths let traffic through: the [configuration guide](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md) lists an unreachable judge as skipped and unreadable images as forwarded with a warning by default.",
          "Start with `llm-fw start --observe`, which records what would be blocked without refusing anything.",
          "The [product page](https://deversity.se/llmfw/) lists yearly tiers from €450 for 1 to 9 developers, and also says commercial licences are not being sold at the moment. Ask the maker before company use."
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "What Is llm-fw?",
        "content": [
          "**It sits between a tool and the model API, reads each request and answers with HTTP 422 when it blocks a prompt.** A flagged tool result is replaced with a notice so that an agent session can continue. Besides the forward proxy, the [README](https://github.com/PIsberg/llm-fw) describes a system-level redirect for programs that ignore proxy settings and a gateway mode where the client changes its base URL.",
          "Traffic still goes to whichever provider you use; llm-fw adds a check in front of it. It also parses other OpenAI-compatible endpoints, such as LM Studio, vLLM or LocalAI, once their host is added to the settings."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The package comes from npm and is controlled from a terminal, with a web dashboard on port 7731.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "npm",
            "How to get it": "`npm install -g llm-fw`, then `llm-fw setup` and `llm-fw start`"
          },
          {
            "Option": "Install script",
            "How to get it": "macOS, Linux and Windows scripts in the [README](https://github.com/PIsberg/llm-fw#installation)"
          },
          {
            "Option": "Website",
            "How to get it": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy notice](https://deversity.se/privacy.html) for the website and purchases"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "Needs Node.js 22 or newer. The README names Windows 11, macOS 13 or newer and Ubuntu 22 or newer as supported."
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "Features and How It Blocks",
        "content": [
          "**The checks below are described by the project; none has been tested here.**"
        ],
        "items": [
          "**Three stages.** Weighted phrase rules run first, then a local multilingual embedding model; a local Ollama judge or a classifier can be switched on.",
          "**Secret scanning.** Patterns for API keys, private keys and card numbers redact matches before a request leaves.",
          "**Loop and budget limits.** A circuit breaker targets agents that resend near-identical requests.",
          "**MCP tools.** Tool definitions, calls and results are screened.",
          "**Dashboard.** Blocked requests are listed with the stage that caught them, and false positives can be marked."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Inspection runs on your machine: the maker says it makes no cloud calls of its own for detection and sends no telemetry.** The first start downloads the embedding model from Hugging Face, and an update check asks the npm registry, which can be switched off.",
          "The requests you were already sending still reach your provider. The dashboard keeps matched text in memory; whole payloads are written to the audit log only if you turn that on, per the [threat model](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are statements by the project, not audit results."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who It Suits and Who Should Skip It",
        "items": [
          "**Suits:** an individual developer who runs agents with tools and wants a local record of what gets blocked.",
          "**Suits:** research, teaching and other noncommercial work that the licence covers.",
          "**Skip:** as your only defence, because the project itself calls detection probabilistic.",
          "**Skip:** if you cannot accept a local root certificate.",
          "**Skip:** commercial work without a licence."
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
          "Choose it when"
        ],
        "rows": [
          {
            "App": "[Plano](/power-local-llm/plano-review)",
            "Platforms": "Linux",
            "License": "Apache-2.0",
            "Choose it when": "you want an agent proxy with routing and guardrails"
          },
          {
            "App": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "MIT",
            "Choose it when": "you need one gateway for many provider APIs"
          },
          {
            "App": "[ClawRouter](/power-local-llm/clawrouter-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "MIT",
            "Choose it when": "you mainly want local routing decisions"
          }
        ],
        "note": "These are gateways and routers, not dedicated injection firewalls; none was compared hands-on."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does it work with a local model?",
            "a": "The optional judge uses a model in Ollama. The traffic it screens can go to a cloud provider or to a local server whose host you add."
          },
          {
            "q": "Does the paid licence add features?",
            "a": "The maker says no: it grants commercial use and priority support."
          },
          {
            "q": "How do I remove it?",
            "a": "Run `llm-fw uninstall` from the same account; the client setup guide lists what it reverses."
          },
          {
            "q": "Where do I report a security problem?",
            "a": "The [security policy](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md) asks for a private report on GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llm-fw is an actively developed, thoroughly documented local filter that publishes its own weak results. Run it in observe mode first, treat it as one layer and check the licence before work use."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/PIsberg/llm-fw), checked 25 December 2026.",
          "[Releases](https://github.com/PIsberg/llm-fw/releases) — v0.9.11 dated 23 December 2026.",
          "[Generalization benchmark](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) and [threat model](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md).",
          "[Product page](https://deversity.se/llmfw/) — licence tiers.",
          "[Privacy notice](https://deversity.se/privacy.html) and [terms](https://deversity.se/terms.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Plano](/power-local-llm/plano-review) — an agent proxy with guardrails.",
          "[LiteLLM](/power-local-llm/litellm-review) — a gateway for many model APIs.",
          "[ClawRouter](/power-local-llm/clawrouter-review) — a self-hosted model router.",
          "[Local AI Directory](/directory) — more local AI apps."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "llm-fw Review: The 100% Score Is From Its Own Test Set",
      "description": "llm-fw screens for prompt injection locally, but its 100% score comes from a tuned test set; a separate set gave 60%. Licence, root CA and setup checked.",
      "url": "https://www.promptquorum.com/power-local-llm/llm-fw-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "about": [
        {
          "@type": "Thing",
          "name": "llm-fw"
        },
        {
          "@type": "Thing",
          "name": "Prompt injection"
        },
        {
          "@type": "Thing",
          "name": "LLM firewall"
        },
        {
          "@type": "Thing",
          "name": "Deversity"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/llm-fw-review"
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
          "name": "llm-fw Review",
          "item": "https://www.promptquorum.com/power-local-llm/llm-fw-review"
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
    "title": "llm-fw im Test: 100 % nur auf dem eigenen Testsatz",
    "seoTitle": "llm-fw im Test: 100 % nur auf dem eigenen Testsatz",
    "intro": "llm-fw ist eine Firewall, die auf Ihrem Rechner läuft und Anfragen an Sprachmodell-APIs auf Prompt Injection und preisgegebene Geheimnisse prüft. Hersteller ist die Deversity AB in Schweden, die neueste Version ist [v0.9.11 vom 23. Dezember 2026](https://github.com/PIsberg/llm-fw/releases). Grundlage sind Repository und Produktseite, geprüft am 25. Dezember 2026; PromptQuorum hat llm-fw weder installiert noch getestet.",
    "metaDescription": "llm-fw prüft lokal auf Prompt Injection, doch die 100 % stammen vom abgestimmten Testsatz; ein separater ergab 60 %. Lizenz, Root-CA und Setup.",
    "twitterDescription": "llm-fw im Test: lokale Firewall gegen Prompt Injection. Was der eigene Benchmark jenseits der Schlagzeile zeigt.",
    "audience": "Entwickler, die LLM-Verkehr auf dem eigenen Rechner filtern wollen und Erkennungsgrenzen, Zertifikat und Lizenz kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-fw Test",
    "targetKeywords": [
      "llm-fw test",
      "llm-fw github",
      "lokale llm firewall",
      "prompt injection firewall",
      "llm-fw benchmark",
      "llm-fw lizenz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fw ist ein lokaler Proxy, der Anfragen an LLM-APIs prüft und als Prompt Injection erkannte abweist.** **Die vom Hersteller hervorgehobenen 100 % stammen von einem Testsatz, der zusammen mit den Regeln abgestimmt wurde; auf anderen Daten erkennt die Standardeinstellung weniger.**",
    "quickAnswerTop": {
      "de": {
        "question": "Wie gut erkennt llm-fw Prompt Injection?",
        "answer": "Das hängt von den Daten ab. Die [Benchmark-Seite](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) nennt für die Standardstufen 60,0 % auf einem separaten Jailbreak-Satz und 28,3 % auf einem mehrsprachigen Satz, gemessen am 11. November 2026 mit einem älteren Regelstand. Die Produktseite nennt zudem 95 % bei 1.071 InjecAgent-Fällen mit Werkzeugausgaben.",
        "bullets": [
          "Derselbe Jailbreak-Satz erreichte mit dem optionalen Klassifikator im Standardmodus 73,4 %.",
          "Für nicht kommerzielle Nutzung kostenlos; Firmennutzung braucht eine bezahlte Lizenz.",
          "Läuft mit Node.js 22 oder neuer unter Windows, macOS und Linux."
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
        "label": "Bevor Sie llm-fw installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist llm-fw?",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen und Blockierlogik",
        "anchor": "how-it-works"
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
            "text": "llm-fw ist ein Proxy auf Ihrem Computer, der prüft, was Ihre KI-Werkzeuge an Modellanbieter senden."
          },
          {
            "type": "plain-terms",
            "text": "Sie richten Ihre Werkzeuge darauf aus; jede Anfrage wird vor dem Versand geprüft, unauffällige gehen an Ihren bisherigen Anbieter weiter."
          }
        ],
        "items": [
          "Umfang: Es filtert Datenverkehr, sperrt aber keinen Agenten ein und bestimmt nicht, welche Werkzeuge er nutzen darf.",
          "Vertrauen: Die Einrichtung fügt Ihrem Betriebssystem eine eigene Zertifizierungsstelle hinzu.",
          "Lizenz: PolyForm Noncommercial 1.0.0, also nicht Open Source.",
          "Release: Version 0.9.11 ist vom 23. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Produktseite, geprüft am 25. Dezember 2026. PromptQuorum hat llm-fw weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie llm-fw installieren",
        "content": "**Die Einrichtung ändert, wie Ihr ganzer Rechner verschlüsselten Verbindungen vertraut. Lesen Sie zuerst diese Punkte.**",
        "items": [
          "Laut [Bedrohungsmodell](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) hat die lokale Zertifizierungsstelle keine Namensbeschränkungen: Wer ihren Schlüssel lesen kann, kann jede TLS-Verbindung des Rechners abfangen.",
          "Die Einrichtung setzt `HTTPS_PROXY`, `NO_PROXY` und `NODE_EXTRA_CA_CERTS`, ändert Proxy-Einstellungen der IDE und leitet mit Adminrechten Verkehr auf Systemebene um. `llm-fw uninstall` soll das laut Dokumentation zurücknehmen.",
          "Manche Wege lassen Verkehr durch: Laut [Konfigurationsanleitung](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md) wird ein nicht erreichbarer Judge übersprungen, und nicht lesbare Bilder werden standardmäßig mit Warnung weitergeleitet.",
          "Beginnen Sie mit `llm-fw start --observe`: Es protokolliert, was blockiert würde, ohne etwas abzuweisen.",
          "Die [Produktseite](https://deversity.se/llmfw/) nennt Jahresstufen ab 450 € für 1 bis 9 Entwickler und schreibt zugleich, dass kommerzielle Lizenzen derzeit nicht verkauft werden. Fragen Sie vor dem Firmeneinsatz beim Hersteller nach."
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "Was ist llm-fw?",
        "content": [
          "**llm-fw sitzt zwischen Werkzeug und Modell-API, liest jede Anfrage und antwortet beim Blockieren mit HTTP 422.** Ein auffälliges Werkzeugergebnis wird durch einen Hinweis ersetzt, damit die Agentensitzung weiterlaufen kann. Neben dem Forward-Proxy beschreibt die [README](https://github.com/PIsberg/llm-fw) eine Umleitung auf Systemebene für Programme ohne Proxy-Unterstützung und einen Gateway-Modus, bei dem der Client seine Basis-URL ändert.",
          "Der Verkehr geht weiterhin an Ihren Anbieter; llm-fw setzt eine Prüfung davor. Auch andere OpenAI-kompatible Endpunkte wie LM Studio, vLLM oder LocalAI werden gelesen, sobald ihr Host eingetragen ist."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Das Paket kommt aus npm und wird im Terminal gesteuert, mit einem Web-Dashboard auf Port 7731.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "npm",
            "Bezug": "`npm install -g llm-fw`, danach `llm-fw setup` und `llm-fw start`"
          },
          {
            "Option": "Installationsskript",
            "Bezug": "Skripte für macOS, Linux und Windows in der [README](https://github.com/PIsberg/llm-fw#installation)"
          },
          {
            "Option": "Website",
            "Bezug": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[Datenschutzhinweis](https://deversity.se/privacy.html) zu Website und Käufen"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "Benötigt Node.js 22 oder neuer. Die README nennt Windows 11, macOS 13 oder neuer und Ubuntu 22 oder neuer als unterstützt."
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "Funktionen und Blockierlogik",
        "content": [
          "**Die folgenden Prüfungen beschreibt das Projekt; keine wurde hier getestet.**"
        ],
        "items": [
          "**Drei Stufen.** Zuerst gewichtete Phrasenregeln, dann ein lokales mehrsprachiges Embedding-Modell; ein lokaler Ollama-Judge oder ein Klassifikator sind zuschaltbar.",
          "**Suche nach Geheimnissen.** Muster für API-Schlüssel, private Schlüssel und Kartennummern schwärzen Treffer vor dem Versand.",
          "**Schleifen- und Budgetgrenzen.** Ein Schutzschalter zielt auf Agenten, die fast gleiche Anfragen wiederholen.",
          "**MCP-Werkzeuge.** Werkzeugdefinitionen, Aufrufe und Ergebnisse werden geprüft.",
          "**Dashboard.** Blockierte Anfragen erscheinen mit der auslösenden Stufe; Fehlalarme lassen sich markieren."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Prüfung läuft auf Ihrem Rechner: Laut Hersteller gibt es für die Erkennung keine eigenen Cloud-Aufrufe und keine Telemetrie.** Beim ersten Start wird das Embedding-Modell von Hugging Face geladen, und eine abschaltbare Update-Prüfung fragt die npm-Registry.",
          "Ihre ohnehin gesendeten Anfragen erreichen weiterhin den Anbieter. Das Dashboard hält Fundstellen im Speicher; ganze Inhalte landen laut [Bedrohungsmodell](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) nur dann im Audit-Log, wenn Sie das einschalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Projekts, keine Prüfergebnisse."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt:** für einzelne Entwickler, die Agenten mit Werkzeugen nutzen und lokal sehen wollen, was blockiert wird.",
          "**Passt:** für Forschung, Lehre und andere nicht kommerzielle Arbeit im Rahmen der Lizenz.",
          "**Passt nicht:** als einzige Schutzschicht, denn das Projekt selbst nennt die Erkennung probabilistisch.",
          "**Passt nicht:** wenn Sie kein lokales Root-Zertifikat akzeptieren.",
          "**Passt nicht:** für kommerzielle Arbeit ohne Lizenz."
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
          "Sinnvoll, wenn"
        ],
        "rows": [
          {
            "App": "[Plano](/de/power-local-llm/plano-review)",
            "Plattformen": "Linux",
            "Lizenz": "Apache-2.0",
            "Sinnvoll, wenn": "Sie einen Agenten-Proxy mit Routing und Guardrails wollen"
          },
          {
            "App": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "MIT",
            "Sinnvoll, wenn": "Sie ein Gateway für viele Anbieter-APIs brauchen"
          },
          {
            "App": "[ClawRouter](/de/power-local-llm/clawrouter-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "MIT",
            "Sinnvoll, wenn": "es Ihnen vor allem um lokales Routing geht"
          }
        ],
        "note": "Dies sind Gateways und Router, keine spezialisierten Injection-Firewalls; keine wurde praktisch verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert es mit einem lokalen Modell?",
            "a": "Der optionale Judge nutzt ein Modell in Ollama. Der geprüfte Verkehr kann an einen Cloud-Anbieter oder an einen lokalen Server gehen, dessen Host Sie eintragen."
          },
          {
            "q": "Bringt die Bezahllizenz mehr Funktionen?",
            "a": "Laut Hersteller nein: Sie erlaubt die kommerzielle Nutzung und bietet bevorzugten Support."
          },
          {
            "q": "Wie entferne ich es?",
            "a": "Führen Sie `llm-fw uninstall` mit demselben Konto aus; die Client-Anleitung listet, was zurückgenommen wird."
          },
          {
            "q": "Wo melde ich eine Sicherheitslücke?",
            "a": "Die [Sicherheitsrichtlinie](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md) bittet um eine private Meldung auf GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "llm-fw ist ein aktiv entwickelter, ausführlich dokumentierter lokaler Filter, der auch seine schwachen Werte veröffentlicht. Starten Sie im Beobachtungsmodus, sehen Sie ihn als eine Schicht und klären Sie die Lizenz vor dem Arbeitseinsatz."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/PIsberg/llm-fw), geprüft am 25. Dezember 2026.",
          "[Releases](https://github.com/PIsberg/llm-fw/releases) — v0.9.11 vom 23. Dezember 2026.",
          "[Generalisierungs-Benchmark](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) und [Bedrohungsmodell](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md).",
          "[Produktseite](https://deversity.se/llmfw/) — Lizenzstufen.",
          "[Datenschutzhinweis](https://deversity.se/privacy.html) und [Bedingungen](https://deversity.se/terms.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Plano](/de/power-local-llm/plano-review) — ein Agenten-Proxy mit Guardrails.",
          "[LiteLLM](/de/power-local-llm/litellm-review) — ein Gateway für viele Modell-APIs.",
          "[ClawRouter](/de/power-local-llm/clawrouter-review) — ein selbst gehosteter Modell-Router.",
          "[Local-AI-Verzeichnis](/de/directory) — weitere lokale KI-Apps."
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
    "title": "llm-fw: el 100 % sale de su propio conjunto de pruebas",
    "seoTitle": "llm-fw: el 100 % sale de su propio conjunto de pruebas",
    "intro": "llm-fw es un cortafuegos que se ejecuta en tu equipo y revisa las peticiones a las API de modelos de lenguaje en busca de inyección de prompts y secretos filtrados. Lo desarrolla Deversity AB, en Suecia, y la versión más reciente es la [v0.9.11 del 23 de diciembre de 2026](https://github.com/PIsberg/llm-fw/releases). Este análisis se basa en el repositorio y la página del producto, consultados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "llm-fw filtra inyecciones en local, pero su 100 % sale de un conjunto ajustado; otro aparte dio un 60 %. Licencia, certificado raíz y configuración.",
    "twitterDescription": "Análisis de llm-fw: cortafuegos local contra la inyección de prompts y lo que dice su propio benchmark.",
    "audience": "Desarrolladores que quieren filtrar el tráfico de LLM en su equipo y necesitan conocer los límites de detección, el certificado que instala y la licencia.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de llm-fw",
    "targetKeywords": [
      "llm-fw análisis",
      "llm-fw github",
      "cortafuegos llm local",
      "firewall inyección de prompts",
      "llm-fw benchmark",
      "llm-fw licencia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fw es un proxy local que inspecciona las peticiones a API de LLM y rechaza las que identifica como inyección de prompts.** **El 100 % que destaca el fabricante procede de un conjunto de pruebas ajustado junto con las reglas; con otros datos, la configuración por defecto detecta menos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué tal detecta llm-fw la inyección de prompts?",
        "answer": "Depende de los datos. La [página de benchmark](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) indica un 60,0 % para las etapas por defecto en un conjunto de jailbreaks aparte y un 28,3 % en uno multilingüe, medidos el 11 de noviembre de 2026 con reglas anteriores. La página del producto indica además un 95 % en 1.071 casos de InjecAgent con salidas de herramientas.",
        "bullets": [
          "El mismo conjunto de jailbreaks llegó al 73,4 % con el clasificador opcional en su modo por defecto.",
          "Gratis para uso no comercial; en empresas hace falta licencia de pago.",
          "Funciona con Node.js 22 o posterior en Windows, macOS y Linux."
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
        "label": "Antes de instalar llm-fw",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es llm-fw?",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones y cómo bloquea",
        "anchor": "how-it-works"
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
            "text": "llm-fw es un proxy en tu propio ordenador que revisa lo que tus herramientas de IA envían a los proveedores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Apuntas tus herramientas hacia él y cada petición se revisa antes de salir; las limpias siguen hasta el proveedor que ya usas."
          }
        ],
        "items": [
          "Alcance: filtra el tráfico, pero no aísla a un agente ni decide qué herramientas puede usar.",
          "Confianza: la configuración añade su propia autoridad de certificación a tu sistema operativo.",
          "Licencia: PolyForm Noncommercial 1.0.0, así que no es código abierto.",
          "Versión: la 0.9.11 está fechada el 23 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y la página del producto, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido llm-fw."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar llm-fw",
        "content": "**La configuración cambia cómo confía todo tu equipo en las conexiones cifradas; lee antes estos puntos.**",
        "items": [
          "El [modelo de amenazas](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) dice que la autoridad de certificación local no tiene restricciones de nombres: quien lea su clave puede interceptar cualquier conexión TLS del equipo.",
          "La configuración define `HTTPS_PROXY`, `NO_PROXY` y `NODE_EXTRA_CA_CERTS`, cambia el proxy del IDE y, con permisos de administrador, redirige tráfico a nivel de sistema. Según la documentación, `llm-fw uninstall` lo revierte.",
          "Algunas vías dejan pasar el tráfico: la [guía de configuración](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md) indica que un juez inaccesible se omite y que las imágenes ilegibles se reenvían por defecto con un aviso.",
          "Empieza con `llm-fw start --observe`, que registra lo que se bloquearía sin rechazar nada.",
          "La [página del producto](https://deversity.se/llmfw/) lista tarifas anuales desde 450 € para 1 a 9 desarrolladores y, a la vez, dice que ahora no se venden licencias comerciales. Pregunta al fabricante antes de usarlo en una empresa."
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "¿Qué es llm-fw?",
        "content": [
          "**Se coloca entre una herramienta y la API del modelo, lee cada petición y responde con HTTP 422 cuando bloquea.** Un resultado de herramienta sospechoso se sustituye por un aviso para que la sesión del agente continúe. Además del proxy de reenvío, el [README](https://github.com/PIsberg/llm-fw) describe una redirección a nivel de sistema para programas que ignoran el proxy y un modo gateway en el que el cliente cambia su URL base.",
          "El tráfico sigue yendo a tu proveedor; llm-fw añade una revisión delante. También interpreta otros endpoints compatibles con OpenAI, como LM Studio, vLLM o LocalAI, cuando añades su host."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**El paquete se instala desde npm y se maneja desde la terminal, con un panel web en el puerto 7731.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "npm",
            "Cómo conseguirlo": "`npm install -g llm-fw`, después `llm-fw setup` y `llm-fw start`"
          },
          {
            "Opción": "Script de instalación",
            "Cómo conseguirlo": "Scripts para macOS, Linux y Windows en el [README](https://github.com/PIsberg/llm-fw#installation)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Aviso de privacidad](https://deversity.se/privacy.html) sobre la web y las compras"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "Requiere Node.js 22 o posterior. El README cita como compatibles Windows 11, macOS 13 o posterior y Ubuntu 22 o posterior."
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "Funciones y cómo bloquea",
        "content": [
          "**El proyecto describe las comprobaciones siguientes; aquí no se ha probado ninguna.**"
        ],
        "items": [
          "**Tres etapas.** Primero reglas de frases ponderadas, después un modelo local de embeddings multilingüe; se puede activar un juez local en Ollama o un clasificador.",
          "**Búsqueda de secretos.** Patrones de claves de API, claves privadas y tarjetas ocultan las coincidencias antes de enviar.",
          "**Límites de bucle y presupuesto.** Un disyuntor apunta a agentes que repiten peticiones casi iguales.",
          "**Herramientas MCP.** Se revisan definiciones, llamadas y resultados.",
          "**Panel.** Las peticiones bloqueadas aparecen con la etapa que las detuvo y se pueden marcar falsos positivos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La inspección se hace en tu equipo: según el fabricante, la detección no hace llamadas propias a la nube ni envía telemetría.** El primer arranque descarga el modelo de embeddings de Hugging Face y una comprobación de actualizaciones, desactivable, consulta el registro npm.",
          "Las peticiones que ya enviabas siguen llegando a tu proveedor. El panel guarda en memoria el texto detectado; según el [modelo de amenazas](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md), el contenido completo solo va al registro de auditoría si lo activas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto, no resultados de una auditoría."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Sirve:** a un desarrollador que usa agentes con herramientas y quiere un registro local de lo bloqueado.",
          "**Sirve:** para investigación, docencia y otros trabajos no comerciales que cubre la licencia.",
          "**No sirve:** como única defensa, porque el propio proyecto llama probabilística a la detección.",
          "**No sirve:** si no aceptas un certificado raíz local.",
          "**No sirve:** para trabajo comercial sin licencia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Elígelo si"
        ],
        "rows": [
          {
            "App": "[Plano](/es/power-local-llm/plano-review)",
            "Plataformas": "Linux",
            "Licencia": "Apache-2.0",
            "Elígelo si": "quieres un proxy de agentes con enrutado y guardrails"
          },
          {
            "App": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "MIT",
            "Elígelo si": "necesitas un gateway para muchas API de proveedores"
          },
          {
            "App": "[ClawRouter](/es/power-local-llm/clawrouter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "MIT",
            "Elígelo si": "te interesa sobre todo el enrutado local"
          }
        ],
        "note": "Son gateways y routers, no cortafuegos específicos contra inyección; no se han comparado en la práctica."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona con un modelo local?",
            "a": "El juez opcional usa un modelo en Ollama. El tráfico revisado puede ir a un proveedor en la nube o a un servidor local cuyo host añadas."
          },
          {
            "q": "¿La licencia de pago añade funciones?",
            "a": "El fabricante dice que no: autoriza el uso comercial y da soporte prioritario."
          },
          {
            "q": "¿Cómo lo elimino?",
            "a": "Ejecuta `llm-fw uninstall` con la misma cuenta; la guía del cliente enumera lo que revierte."
          },
          {
            "q": "¿Dónde informo de un fallo de seguridad?",
            "a": "La [política de seguridad](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md) pide un informe privado en GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "llm-fw es un filtro local en desarrollo activo, documentado con mucho detalle y que publica también sus cifras flojas. Úsalo primero en modo observación, trátalo como una capa más y revisa la licencia antes de usarlo en el trabajo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/PIsberg/llm-fw), consultados el 25 de diciembre de 2026.",
          "[Versiones](https://github.com/PIsberg/llm-fw/releases) — v0.9.11 del 23 de diciembre de 2026.",
          "[Benchmark de generalización](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) y [modelo de amenazas](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md).",
          "[Página del producto](https://deversity.se/llmfw/) — tarifas de licencia.",
          "[Aviso de privacidad](https://deversity.se/privacy.html) y [términos](https://deversity.se/terms.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Plano](/es/power-local-llm/plano-review) — un proxy de agentes con guardrails.",
          "[LiteLLM](/es/power-local-llm/litellm-review) — un gateway para muchas API de modelos.",
          "[ClawRouter](/es/power-local-llm/clawrouter-review) — un router de modelos autoalojado.",
          "[Directorio de IA local](/es/directory) — más aplicaciones de IA local."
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
    "title": "llm-fw : les 100 % viennent de son propre jeu de test",
    "seoTitle": "llm-fw : les 100 % viennent de son propre jeu de test",
    "intro": "llm-fw est un pare-feu qui tourne sur votre machine et contrôle les requêtes envoyées aux API de modèles de langage, à la recherche d’injections de prompt et de secrets divulgués. Son éditeur est Deversity AB, en Suède, et la dernière version est la [v0.9.11 du 23 décembre 2026](https://github.com/PIsberg/llm-fw/releases). Cet avis s’appuie sur le dépôt et la page produit, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "llm-fw filtre les injections en local, mais ses 100 % viennent d’un jeu ajusté ; un jeu séparé donne 60 %. Licence, certificat racine, installation.",
    "twitterDescription": "Avis llm-fw : pare-feu local contre l’injection de prompt et ce que dit son propre banc d’essai.",
    "audience": "Développeurs qui veulent filtrer le trafic LLM sur leur machine et doivent connaître les limites de détection, le certificat installé et la licence.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "avis llm-fw",
    "targetKeywords": [
      "llm-fw avis",
      "llm-fw github",
      "pare-feu llm local",
      "pare-feu injection de prompt",
      "llm-fw benchmark",
      "llm-fw licence"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fw est un proxy local qui inspecte les requêtes vers les API de LLM et refuse celles qu’il signale comme injection de prompt.** **Les 100 % mis en avant proviennent d’un jeu de test ajusté en même temps que les règles ; sur d’autres données, la configuration par défaut détecte moins.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Quelle est la qualité de détection de llm-fw ?",
        "answer": "Cela dépend des données. La [page de banc d’essai](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) indique 60,0 % pour les étapes par défaut sur un jeu de jailbreaks séparé et 28,3 % sur un jeu multilingue, mesurés le 11 novembre 2026 avec des règles plus anciennes. La page produit indique aussi 95 % sur 1 071 cas InjecAgent de sorties d’outils.",
        "bullets": [
          "Le même jeu de jailbreaks a atteint 73,4 % avec le classifieur optionnel dans son mode par défaut.",
          "Gratuit hors usage commercial ; en entreprise, une licence payante est requise.",
          "Fonctionne avec Node.js 22 ou plus récent sous Windows, macOS et Linux."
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
        "label": "Avant d’installer llm-fw",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que llm-fw ?",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions et mode de blocage",
        "anchor": "how-it-works"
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
            "text": "llm-fw est un proxy sur votre ordinateur qui filtre ce que vos outils d’IA envoient aux fournisseurs de modèles."
          },
          {
            "type": "plain-terms",
            "text": "Vous y dirigez vos outils ; chaque requête est vérifiée avant de partir et les requêtes saines rejoignent votre fournisseur habituel."
          }
        ],
        "items": [
          "Périmètre : il filtre le trafic, mais n’isole pas un agent et ne choisit pas les outils qu’il peut lancer.",
          "Confiance : l’installation ajoute sa propre autorité de certification à votre système.",
          "Licence : PolyForm Noncommercial 1.0.0, ce n’est donc pas de l’open source.",
          "Version : la 0.9.11 date du 23 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Avis fondé sur le dépôt, la documentation et la page produit, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré llm-fw."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer llm-fw",
        "content": "**L’installation modifie la confiance accordée par toute la machine aux connexions chiffrées ; lisez d’abord ces points.**",
        "items": [
          "Le [modèle de menaces](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) indique que l’autorité de certification locale n’a aucune contrainte de nom : quiconque lit sa clé peut intercepter toute connexion TLS de la machine.",
          "L’installation définit `HTTPS_PROXY`, `NO_PROXY` et `NODE_EXTRA_CA_CERTS`, modifie le proxy de l’IDE et, avec les droits d’administrateur, redirige le trafic au niveau du système. D’après la documentation, `llm-fw uninstall` annule ces changements.",
          "Certains chemins laissent passer le trafic : selon le [guide de configuration](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md), un juge injoignable est ignoré et les images illisibles sont transmises par défaut avec un avertissement.",
          "Commencez avec `llm-fw start --observe`, qui enregistre ce qui serait bloqué sans rien refuser.",
          "La [page produit](https://deversity.se/llmfw/) affiche des paliers annuels à partir de 450 € pour 1 à 9 développeurs, tout en précisant que les licences commerciales ne sont pas vendues pour le moment. Interrogez l’éditeur avant tout usage en entreprise."
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "Qu’est-ce que llm-fw ?",
        "content": [
          "**Il se place entre un outil et l’API du modèle, lit chaque requête et répond par un HTTP 422 quand il bloque.** Un résultat d’outil signalé est remplacé par une notice pour que la session de l’agent continue. Outre le proxy direct, le [README](https://github.com/PIsberg/llm-fw) décrit une redirection au niveau système pour les programmes qui ignorent le proxy et un mode passerelle où le client change son URL de base.",
          "Le trafic va toujours chez votre fournisseur ; llm-fw ajoute un contrôle devant. Il lit aussi d’autres points d’accès compatibles OpenAI, comme LM Studio, vLLM ou LocalAI, une fois leur hôte ajouté."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Le paquet vient de npm et se pilote au terminal, avec un tableau de bord web sur le port 7731.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "npm",
            "Comment l’obtenir": "`npm install -g llm-fw`, puis `llm-fw setup` et `llm-fw start`"
          },
          {
            "Option": "Script d’installation",
            "Comment l’obtenir": "Scripts macOS, Linux et Windows dans le [README](https://github.com/PIsberg/llm-fw#installation)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Avis de confidentialité](https://deversity.se/privacy.html) pour le site et les achats"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "Nécessite Node.js 22 ou plus récent. Le README cite Windows 11, macOS 13 ou plus récent et Ubuntu 22 ou plus récent."
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "Fonctions et mode de blocage",
        "content": [
          "**Les contrôles ci-dessous sont décrits par le projet ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Trois étapes.** D’abord des règles de phrases pondérées, puis un modèle local d’embeddings multilingue ; un juge Ollama local ou un classifieur peuvent être activés.",
          "**Recherche de secrets.** Des motifs de clés API, clés privées et numéros de carte masquent les correspondances avant l’envoi.",
          "**Limites de boucle et de budget.** Un coupe-circuit vise les agents qui renvoient des requêtes presque identiques.",
          "**Outils MCP.** Définitions, appels et résultats d’outils sont filtrés.",
          "**Tableau de bord.** Les requêtes bloquées apparaissent avec l’étape responsable et les faux positifs peuvent être marqués."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’inspection se fait sur votre machine : selon l’éditeur, la détection ne fait aucun appel cloud propre et n’envoie pas de télémétrie.** Au premier démarrage, le modèle d’embeddings est téléchargé depuis Hugging Face, et une vérification de mise à jour, désactivable, interroge le registre npm.",
          "Les requêtes que vous envoyiez déjà atteignent toujours votre fournisseur. Le tableau de bord garde en mémoire le texte détecté ; d’après le [modèle de menaces](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md), les contenus complets ne vont dans le journal d’audit que si vous l’activez."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit de déclarations du projet, pas de résultats d’audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui non",
        "items": [
          "**Convient :** au développeur qui utilise des agents avec outils et veut une trace locale de ce qui est bloqué.",
          "**Convient :** à la recherche, à l’enseignement et aux autres travaux non commerciaux couverts par la licence.",
          "**À éviter :** comme seule défense, puisque le projet qualifie lui-même la détection de probabiliste.",
          "**À éviter :** si vous refusez un certificat racine local.",
          "**À éviter :** pour un usage commercial sans licence."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Licence",
          "À choisir si"
        ],
        "rows": [
          {
            "App": "[Plano](/fr/power-local-llm/plano-review)",
            "Plateformes": "Linux",
            "Licence": "Apache-2.0",
            "À choisir si": "vous voulez un proxy d’agents avec routage et garde-fous"
          },
          {
            "App": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "MIT",
            "À choisir si": "il vous faut une passerelle pour de nombreuses API"
          },
          {
            "App": "[ClawRouter](/fr/power-local-llm/clawrouter-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "MIT",
            "À choisir si": "vous cherchez surtout un routage local"
          }
        ],
        "note": "Ce sont des passerelles et des routeurs, pas des pare-feu dédiés à l’injection ; aucun n’a été comparé en pratique."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Fonctionne-t-il avec un modèle local ?",
            "a": "Le juge optionnel utilise un modèle dans Ollama. Le trafic filtré peut aller vers un fournisseur cloud ou un serveur local dont vous ajoutez l’hôte."
          },
          {
            "q": "La licence payante ajoute-t-elle des fonctions ?",
            "a": "L’éditeur dit que non : elle autorise l’usage commercial et ouvre un support prioritaire."
          },
          {
            "q": "Comment le désinstaller ?",
            "a": "Lancez `llm-fw uninstall` avec le même compte ; le guide client liste ce qui est annulé."
          },
          {
            "q": "Où signaler une faille ?",
            "a": "La [politique de sécurité](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md) demande un signalement privé sur GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llm-fw est un filtre local activement développé, documenté en détail et qui publie aussi ses résultats faibles. Lancez-le d’abord en observation, considérez-le comme une couche parmi d’autres et vérifiez la licence avant un usage professionnel."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/PIsberg/llm-fw), consultés le 25 décembre 2026.",
          "[Versions](https://github.com/PIsberg/llm-fw/releases) — v0.9.11 du 23 décembre 2026.",
          "[Banc d’essai de généralisation](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) et [modèle de menaces](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md).",
          "[Page produit](https://deversity.se/llmfw/) — paliers de licence.",
          "[Avis de confidentialité](https://deversity.se/privacy.html) et [conditions](https://deversity.se/terms.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Plano](/fr/power-local-llm/plano-review) — un proxy d’agents avec garde-fous.",
          "[LiteLLM](/fr/power-local-llm/litellm-review) — une passerelle pour de nombreuses API.",
          "[ClawRouter](/fr/power-local-llm/clawrouter-review) — un routeur de modèles auto-hébergé.",
          "[Annuaire d’IA locale](/fr/directory) — d’autres applications d’IA locale."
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
    "title": "llm-fw: os 100% vêm do próprio conjunto de testes",
    "seoTitle": "llm-fw: os 100% vêm do próprio conjunto de testes",
    "intro": "O llm-fw é um firewall que roda na sua máquina e verifica as requisições a APIs de modelos de linguagem em busca de injeção de prompt e segredos vazados. Quem o desenvolve é a Deversity AB, da Suécia, e a versão mais recente é a [v0.9.11 de 23 de dezembro de 2026](https://github.com/PIsberg/llm-fw/releases). Esta análise se baseia no repositório e na página do produto, consultados em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "O llm-fw filtra injeções no seu PC, mas os 100% vêm de um conjunto ajustado; outro separado deu 60%. Veja licença, certificado raiz e instalação.",
    "twitterDescription": "Análise do llm-fw: firewall local contra injeção de prompt e o que diz o próprio benchmark.",
    "audience": "Desenvolvedores que querem filtrar o tráfego de LLM na própria máquina e precisam conhecer os limites de detecção, o certificado instalado e a licença.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do llm-fw",
    "targetKeywords": [
      "llm-fw análise",
      "llm-fw github",
      "firewall llm local",
      "firewall injeção de prompt",
      "llm-fw benchmark",
      "llm-fw licença"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O llm-fw é um proxy local que inspeciona requisições a APIs de LLM e recusa as que classifica como injeção de prompt.** **Os 100% que o fabricante destaca vêm de um conjunto de testes ajustado junto com as regras; em outros dados, a configuração padrão detecta menos.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Quão bem o llm-fw detecta injeção de prompt?",
        "answer": "Depende dos dados. A [página de benchmark](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) informa 60,0% para as etapas padrão em um conjunto de jailbreaks separado e 28,3% em um multilíngue, medidos em 11 de novembro de 2026 com regras anteriores. A página do produto informa ainda 95% em 1.071 casos InjecAgent de saídas de ferramentas.",
        "bullets": [
          "O mesmo conjunto de jailbreaks chegou a 73,4% com o classificador opcional no modo padrão.",
          "Grátis para uso não comercial; em empresas é preciso licença paga.",
          "Roda com Node.js 22 ou mais novo no Windows, macOS e Linux."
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
        "label": "Antes de instalar o llm-fw",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o llm-fw?",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos e como bloqueia",
        "anchor": "how-it-works"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve e para quem não serve",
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
            "text": "O llm-fw é um proxy no seu computador que examina o que suas ferramentas de IA enviam aos provedores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Você aponta as ferramentas para ele e cada requisição é verificada antes de sair; as limpas seguem para o provedor que você já usa."
          }
        ],
        "items": [
          "Alcance: ele filtra tráfego, mas não isola um agente nem decide quais ferramentas ele pode executar.",
          "Confiança: a instalação adiciona uma autoridade certificadora própria ao seu sistema.",
          "Licença: PolyForm Noncommercial 1.0.0, portanto não é código aberto.",
          "Versão: a 0.9.11 é de 23 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na documentação e na página do produto, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o llm-fw."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o llm-fw",
        "content": "**A instalação muda a forma como a máquina inteira confia em conexões criptografadas; leia estes pontos antes.**",
        "items": [
          "O [modelo de ameaças](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) diz que a autoridade certificadora local não tem restrições de nome: quem ler a chave dela pode interceptar qualquer conexão TLS da máquina.",
          "A instalação define `HTTPS_PROXY`, `NO_PROXY` e `NODE_EXTRA_CA_CERTS`, altera o proxy do IDE e, com direitos de administrador, redireciona tráfego no nível do sistema. Segundo a documentação, `llm-fw uninstall` desfaz isso.",
          "Alguns caminhos deixam o tráfego passar: o [guia de configuração](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md) informa que um juiz inacessível é ignorado e que imagens ilegíveis são encaminhadas com aviso por padrão.",
          "Comece com `llm-fw start --observe`, que registra o que seria bloqueado sem recusar nada.",
          "A [página do produto](https://deversity.se/llmfw/) lista faixas anuais a partir de € 450 para 1 a 9 desenvolvedores e também diz que licenças comerciais não estão à venda no momento. Consulte o fabricante antes de usar em uma empresa."
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "O que é o llm-fw?",
        "content": [
          "**Ele fica entre a ferramenta e a API do modelo, lê cada requisição e responde com HTTP 422 quando bloqueia.** Um resultado de ferramenta suspeito é trocado por um aviso para a sessão do agente continuar. Além do proxy de encaminhamento, o [README](https://github.com/PIsberg/llm-fw) descreve um redirecionamento no sistema para programas que ignoram proxy e um modo gateway em que o cliente muda a URL base.",
          "O tráfego continua indo ao seu provedor; o llm-fw acrescenta uma checagem antes. Ele também interpreta outros endpoints compatíveis com OpenAI, como LM Studio, vLLM ou LocalAI, depois que o host é adicionado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O pacote vem do npm e é controlado pelo terminal, com um painel web na porta 7731.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "npm",
            "Como obter": "`npm install -g llm-fw`, depois `llm-fw setup` e `llm-fw start`"
          },
          {
            "Opção": "Script de instalação",
            "Como obter": "Scripts para macOS, Linux e Windows no [README](https://github.com/PIsberg/llm-fw#installation)"
          },
          {
            "Opção": "Site",
            "Como obter": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Aviso de privacidade](https://deversity.se/privacy.html) sobre o site e as compras"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "Requer Node.js 22 ou mais novo. O README cita como suportados Windows 11, macOS 13 ou mais novo e Ubuntu 22 ou mais novo."
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "Recursos e como bloqueia",
        "content": [
          "**As verificações abaixo são descritas pelo projeto; nenhuma foi testada aqui.**"
        ],
        "items": [
          "**Três etapas.** Primeiro regras de frases ponderadas, depois um modelo local de embeddings multilíngue; um juiz local no Ollama ou um classificador podem ser ligados.",
          "**Busca por segredos.** Padrões de chaves de API, chaves privadas e cartões ocultam os achados antes do envio.",
          "**Limites de loop e orçamento.** Um disjuntor mira agentes que repetem requisições quase idênticas.",
          "**Ferramentas MCP.** Definições, chamadas e resultados de ferramentas são examinados.",
          "**Painel.** Requisições bloqueadas aparecem com a etapa que as pegou, e falsos positivos podem ser marcados."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A inspeção acontece na sua máquina: segundo o fabricante, a detecção não faz chamadas próprias à nuvem nem envia telemetria.** A primeira execução baixa o modelo de embeddings do Hugging Face, e uma checagem de atualização, que pode ser desligada, consulta o registro npm.",
          "As requisições que você já enviava continuam chegando ao provedor. O painel guarda na memória o trecho detectado; segundo o [modelo de ameaças](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md), o conteúdo completo só vai para o log de auditoria se você ativar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto, não resultados de auditoria."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não serve",
        "items": [
          "**Serve:** para quem desenvolve sozinho, usa agentes com ferramentas e quer um registro local do que foi bloqueado.",
          "**Serve:** para pesquisa, ensino e outros trabalhos não comerciais cobertos pela licença.",
          "**Não serve:** como única defesa, já que o próprio projeto chama a detecção de probabilística.",
          "**Não serve:** se você não aceita um certificado raiz local.",
          "**Não serve:** para trabalho comercial sem licença."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Escolha se"
        ],
        "rows": [
          {
            "App": "[Plano](/pt/power-local-llm/plano-review)",
            "Plataformas": "Linux",
            "Licença": "Apache-2.0",
            "Escolha se": "quer um proxy de agentes com roteamento e guardrails"
          },
          {
            "App": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "MIT",
            "Escolha se": "precisa de um gateway para várias APIs de provedores"
          },
          {
            "App": "[ClawRouter](/pt/power-local-llm/clawrouter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "MIT",
            "Escolha se": "quer principalmente roteamento local"
          }
        ],
        "note": "São gateways e roteadores, não firewalls dedicados a injeção; nenhum foi comparado na prática."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Funciona com um modelo local?",
            "a": "O juiz opcional usa um modelo no Ollama. O tráfego examinado pode ir a um provedor na nuvem ou a um servidor local cujo host você adicionar."
          },
          {
            "q": "A licença paga traz mais recursos?",
            "a": "O fabricante diz que não: ela autoriza o uso comercial e dá suporte prioritário."
          },
          {
            "q": "Como remover?",
            "a": "Execute `llm-fw uninstall` na mesma conta; o guia do cliente lista o que é desfeito."
          },
          {
            "q": "Onde relatar uma falha de segurança?",
            "a": "A [política de segurança](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md) pede um relato privado no GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O llm-fw é um filtro local em desenvolvimento ativo, documentado em detalhe e que publica também os números fracos. Rode primeiro em modo de observação, trate-o como uma camada e confira a licença antes de usar no trabalho."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/PIsberg/llm-fw), consultados em 25 de dezembro de 2026.",
          "[Versões](https://github.com/PIsberg/llm-fw/releases) — v0.9.11 de 23 de dezembro de 2026.",
          "[Benchmark de generalização](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) e [modelo de ameaças](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md).",
          "[Página do produto](https://deversity.se/llmfw/) — faixas de licença.",
          "[Aviso de privacidade](https://deversity.se/privacy.html) e [termos](https://deversity.se/terms.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Plano](/pt/power-local-llm/plano-review) — um proxy de agentes com guardrails.",
          "[LiteLLM](/pt/power-local-llm/litellm-review) — um gateway para várias APIs de modelos.",
          "[ClawRouter](/pt/power-local-llm/clawrouter-review) — um roteador de modelos auto-hospedado.",
          "[Diretório de IA local](/pt/directory) — mais apps de IA local."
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
    "title": "llm-fwレビュー：100%は自前テストでの数値",
    "seoTitle": "llm-fwレビュー：100%は自前テストでの数値",
    "intro": "llm-fwは自分のマシンで動くファイアウォールで、言語モデルAPIへのリクエストにプロンプトインジェクションや機密情報の漏れがないかを調べます。開発元はスウェーデンのDeversity ABで、最新版は[2026年12月23日のv0.9.11](https://github.com/PIsberg/llm-fw/releases)です。このレビューは2026年12月25日に確認したリポジトリと製品ページに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "llm-fwはローカルでインジェクションを点検しますが、100%は調整済みテストの値で、別データでは60%です。ライセンスとルート証明書も確認。",
    "twitterDescription": "llm-fwレビュー：ローカルで動くプロンプトインジェクション対策と、自前ベンチマークが示す数字。",
    "audience": "自分のマシンでLLM通信をフィルタしたい開発者向け。検出の限界、追加される証明書、ライセンス条件を整理します。",
    "readTime": "6分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-fw レビュー",
    "targetKeywords": [
      "llm-fw レビュー",
      "llm-fw github",
      "LLM ファイアウォール ローカル",
      "プロンプトインジェクション対策",
      "llm-fw ベンチマーク",
      "llm-fw ライセンス"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fwはLLM APIへのリクエストを調べ、プロンプトインジェクションと判定したものを拒否するローカルプロキシです。** **開発元が掲げる100%は、ルールと一緒に調整されたテストデータでの値で、別のデータでは標準設定の検出率は下がります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "llm-fwの検出性能はどの程度ですか？",
        "answer": "データ次第です。[ベンチマークのページ](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md)では、標準の段階は別の脱獄（jailbreak）データで60.0%、多言語データで28.3%です（2026年11月11日、以前のルールで測定）。製品ページはツール出力のInjecAgent 1,071件で95%とも報告しています。",
        "bullets": [
          "同じ脱獄データは、任意の分類器を標準モードで使うと73.4%でした。",
          "非営利は無料で、企業での利用には有料ライセンスが必要です。",
          "Node.js 22以降で、Windows・macOS・Linuxに対応します。"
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
        "label": "llm-fwをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "llm-fwとは",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能とブロックの仕組み",
        "anchor": "how-it-works"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人・向いていない人",
        "anchor": "who-should-use"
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
            "text": "llm-fwは、AIツールがモデル事業者へ送る内容を手元のコンピューターで点検するプロキシです。"
          },
          {
            "type": "plain-terms",
            "text": "ツールの通信先をllm-fwにすると、送信前に1件ずつ確認し、問題のないものだけを利用中の事業者へ送ります。"
          }
        ],
        "items": [
          "範囲：通信を点検するもので、エージェントを隔離したり使えるツールを決めたりはしません。",
          "信頼：セットアップでOSに独自の認証局が追加されます。",
          "ライセンス：PolyForm Noncommercial 1.0.0で、オープンソースではありません。",
          "版：0.9.11は2026年12月23日付です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認したリポジトリ、ドキュメント、製品ページに基づきます。PromptQuorumはllm-fwをインストール・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "llm-fwをインストールする前に",
        "content": "**セットアップはマシン全体の暗号化通信の信頼設定を変えるため、先に次の点を確認してください。**",
        "items": [
          "[脅威モデル](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)によると、ローカル認証局には名前の制約がなく、鍵を読める人はこのマシンのあらゆるTLS通信を傍受できます。",
          "セットアップは`HTTPS_PROXY`、`NO_PROXY`、`NODE_EXTRA_CA_CERTS`を設定し、IDEのプロキシ設定を書き換え、管理者権限ではシステムレベルで通信を転送します。`llm-fw uninstall`で元に戻せるとされています。",
          "通してしまう経路もあります。[設定ガイド](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md)では、到達できない判定モデルは飛ばされ、読めない画像は既定で警告付きのまま転送されます。",
          "まず`llm-fw start --observe`で始めると、拒否せずに「ブロックするはずの内容」を記録できます。",
          "[製品ページ](https://deversity.se/llmfw/)は1〜9人の開発者向けに年間450€からの料金を載せつつ、商用ライセンスは現在販売していないとも記しています。業務利用の前に開発元へ確認してください。"
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "llm-fwとは",
        "content": [
          "**ツールとモデルAPIの間に入り、各リクエストを読み、ブロック時はHTTP 422を返します。** 疑わしいツール結果は通知文に置き換えられ、エージェントの作業は続きます。[README](https://github.com/PIsberg/llm-fw)には、転送型プロキシのほか、プロキシ設定を無視するプログラム向けのシステムレベル転送と、クライアント側でベースURLを変えるゲートウェイモードもあります。",
          "通信先は利用中の事業者のままで、手前に点検が加わります。LM Studio、vLLM、LocalAIなどのOpenAI互換エンドポイントも、ホストを登録すれば読み取ります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**npmから入れてターミナルで操作し、7731番ポートのWebダッシュボードを使います。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "npm",
            "入手先": "`npm install -g llm-fw`の後、`llm-fw setup`と`llm-fw start`"
          },
          {
            "項目": "インストールスクリプト",
            "入手先": "[README](https://github.com/PIsberg/llm-fw#installation)にmacOS・Linux・Windows用があります"
          },
          {
            "項目": "公式サイト",
            "入手先": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "サイトと購入に関する[プライバシー通知](https://deversity.se/privacy.html)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "Node.js 22以降が必要です。READMEはWindows 11、macOS 13以降、Ubuntu 22以降を対応環境としています。"
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "機能とブロックの仕組み",
        "content": [
          "**以下は開発プロジェクトの説明で、ここではテストしていません。**"
        ],
        "items": [
          "**3段階の判定。** 重み付けしたフレーズ規則の後、ローカルの多言語埋め込みモデルを使います。Ollamaの判定モデルや分類器も追加できます。",
          "**機密情報の検出。** APIキー、秘密鍵、カード番号のパターンを送信前に伏せます。",
          "**ループと予算の制限。** ほぼ同じリクエストを繰り返すエージェントを遮断する仕組みです。",
          "**MCPツール。** ツール定義、呼び出し、結果を点検します。",
          "**ダッシュボード。** ブロックした通信と判定した段階を表示し、誤検知を登録できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**点検は手元のマシンで行われ、開発元は検出のための独自のクラウド通信もテレメトリーもないとしています。** 初回起動時に埋め込みモデルをHugging Faceから取得し、無効化できる更新確認がnpmレジストリに問い合わせます。",
          "もともと送っていたリクエストは引き続き事業者に届きます。ダッシュボードは該当箇所をメモリに保持し、[脅威モデル](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)によると本文全体が監査ログに残るのは有効にした場合だけです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発プロジェクトの説明で、監査結果ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向いていない人",
        "items": [
          "**向いている：** ツール付きエージェントを使い、何が止まったかを手元に残したい個人開発者。",
          "**向いている：** ライセンスの範囲内の研究・教育などの非営利用途。",
          "**不向き：** 唯一の防御にすること。プロジェクト自身が検出は確率的だとしています。",
          "**不向き：** ローカルのルート証明書を受け入れられない環境。",
          "**不向き：** ライセンスのない商用利用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応OS",
          "ライセンス",
          "選ぶ場面"
        ],
        "rows": [
          {
            "アプリ": "[Plano](/ja/power-local-llm/plano-review)",
            "対応OS": "Linux",
            "ライセンス": "Apache-2.0",
            "選ぶ場面": "ルーティングとガードレール付きのエージェント用プロキシが欲しい"
          },
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "MIT",
            "選ぶ場面": "多数の事業者APIをまとめるゲートウェイが必要"
          },
          {
            "アプリ": "[ClawRouter](/ja/power-local-llm/clawrouter-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "MIT",
            "選ぶ場面": "主にローカルでのルーティングが目的"
          }
        ],
        "note": "いずれもゲートウェイやルーターで、インジェクション専用の防御ではありません。実機比較はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ローカルモデルでも使えますか？",
            "a": "任意の判定モデルはOllamaで動きます。点検対象の通信先はクラウドでも、ホストを登録したローカルサーバーでも構いません。"
          },
          {
            "q": "有料ライセンスで機能は増えますか？",
            "a": "開発元は増えないとしています。商用利用の権利と優先サポートが付きます。"
          },
          {
            "q": "削除するには？",
            "a": "同じアカウントで`llm-fw uninstall`を実行します。元に戻す内容はクライアント設定ガイドにあります。"
          },
          {
            "q": "脆弱性の報告先は？",
            "a": "[セキュリティポリシー](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md)はGitHubでの非公開報告を求めています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "llm-fwは開発が活発で、弱い数値まで公開し、文書が詳しいローカルフィルタです。まず観察モードで試し、防御の一層として扱い、業務利用の前にライセンスを確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/PIsberg/llm-fw)（2026年12月25日確認）",
          "[リリース](https://github.com/PIsberg/llm-fw/releases) — 2026年12月23日のv0.9.11",
          "[汎化ベンチマーク](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md)と[脅威モデル](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)",
          "[製品ページ](https://deversity.se/llmfw/) — ライセンス料金",
          "[プライバシー通知](https://deversity.se/privacy.html)と[利用規約](https://deversity.se/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Plano](/ja/power-local-llm/plano-review) — ガードレールを備えたエージェント用プロキシ。",
          "[LiteLLM](/ja/power-local-llm/litellm-review) — 多数のモデルAPIに対応するゲートウェイ。",
          "[ClawRouter](/ja/power-local-llm/clawrouter-review) — セルフホスト型のモデルルーター。",
          "[ローカルAIディレクトリ](/ja/directory) — その他のローカルAIアプリ。"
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
    "title": "llm-fw 评测：100% 分数仅来自自家测试集",
    "seoTitle": "llm-fw 评测：100% 分数仅来自自家测试集",
    "intro": "llm-fw 是运行在你本机的防火墙，检查发往大语言模型 API 的请求中是否存在提示词注入和密钥泄露。开发方是瑞典的 Deversity AB，最新版本为[2026年12月23日发布的 v0.9.11](https://github.com/PIsberg/llm-fw/releases)。本评测依据2026年12月25日查阅的代码仓库和产品页面；PromptQuorum 未安装或测试过它。",
    "metaDescription": "llm-fw 在本地检查提示词注入，但 100% 来自调优过的测试集，独立数据集上默认配置为 60%。本文同时说明许可证限制、根证书风险、安装与卸载方式。",
    "twitterDescription": "llm-fw 评测：本地提示词注入防火墙，以及它自己的基准测试说明了什么。",
    "audience": "想在本机过滤 LLM 流量、需要了解检测局限、会安装的证书和许可条款的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-fw 评测",
    "targetKeywords": [
      "llm-fw 评测",
      "llm-fw github",
      "本地 LLM 防火墙",
      "提示词注入防火墙",
      "llm-fw 基准测试",
      "llm-fw 许可证"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fw 是一个本地代理，检查发往 LLM API 的请求，拒绝被判定为提示词注入的请求。** **开发方突出展示的 100% 来自与规则一起调优的测试集；换成其他数据，默认配置的检出率更低。**",
    "quickAnswerTop": {
      "zh": {
        "question": "llm-fw 的检测效果如何？",
        "answer": "取决于数据。[基准测试页面](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md)显示：默认检测阶段在独立的越狱数据集上为 60.0%，在多语言数据集上为 28.3%（2026年11月11日以较早规则测得）。产品页面另称在 1,071 个 InjecAgent 工具输出用例上为 95%。",
        "bullets": [
          "同一越狱数据集，启用可选分类器的默认模式后为 73.4%。",
          "非商业使用免费，公司使用需要付费许可。",
          "需 Node.js 22 或更新版本，支持 Windows、macOS 和 Linux。"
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
        "label": "安装 llm-fw 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "llm-fw 是什么？",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能与拦截方式",
        "anchor": "how-it-works"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁、不适合谁",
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
            "text": "llm-fw 是装在自己电脑上的代理，用来检查 AI 工具发给模型服务商的内容。"
          },
          {
            "type": "plain-terms",
            "text": "把工具指向它，每个请求在发出前先检查，正常请求照常发给你原来使用的服务商。"
          }
        ],
        "items": [
          "范围：它过滤流量，但不为智能体提供沙箱，也不决定其可运行哪些工具。",
          "信任：安装过程会向操作系统加入它自己的证书颁发机构。",
          "许可证：PolyForm Noncommercial 1.0.0，因此不是开源软件。",
          "版本：0.9.11 发布于 2026年12月23日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据2026年12月25日查阅的代码仓库、文档和产品页面。PromptQuorum 未安装、运行或测量过 llm-fw。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 llm-fw 之前",
        "content": "**安装会改变整台机器对加密连接的信任方式，请先看以下几点。**",
        "items": [
          "[威胁模型](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)说明本地证书颁发机构没有名称限制：能读到其私钥的人可以截获本机的任何 TLS 连接。",
          "安装会设置 `HTTPS_PROXY`、`NO_PROXY` 和 `NODE_EXTRA_CA_CERTS`，修改 IDE 代理设置，并在有管理员权限时在系统层面转发流量。文档称 `llm-fw uninstall` 可撤销。",
          "部分路径会放行：[配置指南](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md)列明，无法连接的裁判模型会被跳过，无法读取的图片默认带警告转发。",
          "建议先用 `llm-fw start --observe`，只记录本应拦截的内容而不拒绝任何请求。",
          "[产品页面](https://deversity.se/llmfw/)列出 1 至 9 名开发者每年 450 € 起的价格，同时又写明目前不出售商业许可。公司使用前请先咨询开发方。"
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "llm-fw 是什么？",
        "content": [
          "**它位于工具与模型 API 之间，读取每个请求，拦截时返回 HTTP 422。** 可疑的工具返回内容会被替换为提示信息，使智能体会话得以继续。除正向代理外，[README](https://github.com/PIsberg/llm-fw) 还介绍了针对忽略代理设置程序的系统级重定向，以及由客户端修改基础 URL 的网关模式。",
          "流量仍发往你使用的服务商，llm-fw 只是在前面加一道检查。添加主机名后，它也能解析 LM Studio、vLLM、LocalAI 等其他 OpenAI 兼容端点。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过 npm 安装、在终端中操作，并在 7731 端口提供网页控制台。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
          {
            "项目": "npm",
            "获取途径": "`npm install -g llm-fw`，然后 `llm-fw setup` 和 `llm-fw start`"
          },
          {
            "项目": "安装脚本",
            "获取途径": "[README](https://github.com/PIsberg/llm-fw#installation) 提供 macOS、Linux、Windows 脚本"
          },
          {
            "项目": "官网",
            "获取途径": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "针对网站与购买的[隐私声明](https://deversity.se/privacy.html)"
          },
          {
            "项目": "源代码",
            "获取途径": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "需要 Node.js 22 或更新版本。README 列出支持 Windows 11、macOS 13 及以上和 Ubuntu 22 及以上。"
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "功能与拦截方式",
        "content": [
          "**以下检查由项目方描述，本站未做任何测试。**"
        ],
        "items": [
          "**三个阶段。** 先运行加权短语规则，再用本地多语言嵌入模型；可开启 Ollama 本地裁判模型或分类器。",
          "**密钥扫描。** 按 API 密钥、私钥和银行卡号等模式，在发出前遮蔽匹配内容。",
          "**循环与预算限制。** 熔断机制针对反复发送近似请求的智能体。",
          "**MCP 工具。** 检查工具定义、调用和返回结果。",
          "**控制台。** 列出被拦截请求及触发阶段，并可标记误报。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**检查在本机完成：开发方称检测过程不主动调用云端，也不发送遥测数据。** 首次启动会从 Hugging Face 下载嵌入模型，可关闭的更新检查会访问 npm 注册表。",
          "你原本发送的请求仍会到达服务商。控制台在内存中保留匹配文本；按[威胁模型](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)，只有主动开启时完整内容才写入审计日志。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是项目方的说明，并非审计结果。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁、不适合谁",
        "items": [
          "**适合：** 运行带工具的智能体、希望在本地保留拦截记录的个人开发者。",
          "**适合：** 许可范围内的研究、教学等非商业用途。",
          "**不适合：** 作为唯一防线，项目自身也称检测是概率性的。",
          "**不适合：** 无法接受本地根证书的环境。",
          "**不适合：** 无许可的商业使用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "何时选择"
        ],
        "rows": [
          {
            "应用": "[Plano](/zh/power-local-llm/plano-review)",
            "平台": "Linux",
            "许可证": "Apache-2.0",
            "何时选择": "需要带路由和护栏的智能体代理"
          },
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "MIT",
            "何时选择": "需要对接多家服务商 API 的网关"
          },
          {
            "应用": "[ClawRouter](/zh/power-local-llm/clawrouter-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "MIT",
            "何时选择": "主要想在本地做路由决策"
          }
        ],
        "note": "这些是网关和路由器，并非专门的注入防火墙；未做实机对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能配合本地模型吗？",
            "a": "可选的裁判模型在 Ollama 中运行。被检查的流量可以发往云服务商，也可以发往你添加了主机名的本地服务器。"
          },
          {
            "q": "付费许可有更多功能吗？",
            "a": "开发方称没有：它授予商业使用权和优先支持。"
          },
          {
            "q": "如何卸载？",
            "a": "用同一账户执行 `llm-fw uninstall`，客户端配置指南列出了撤销内容。"
          },
          {
            "q": "安全问题向哪里报告？",
            "a": "[安全政策](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md)要求在 GitHub 上私下报告。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "llm-fw 是一个开发活跃、文档详细、连薄弱数据也公开的本地过滤器。先以观察模式运行，把它当作防护层之一，并在用于工作前确认许可。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/PIsberg/llm-fw)，2026年12月25日查阅。",
          "[版本发布](https://github.com/PIsberg/llm-fw/releases) — v0.9.11，2026年12月23日。",
          "[泛化基准测试](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md)与[威胁模型](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)。",
          "[产品页面](https://deversity.se/llmfw/) — 许可价格档位。",
          "[隐私声明](https://deversity.se/privacy.html)与[条款](https://deversity.se/terms.html)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Plano](/zh/power-local-llm/plano-review) — 带护栏的智能体代理。",
          "[LiteLLM](/zh/power-local-llm/litellm-review) — 对接多家模型 API 的网关。",
          "[ClawRouter](/zh/power-local-llm/clawrouter-review) — 自托管的模型路由器。",
          "[本地 AI 目录](/zh/directory) — 更多本地 AI 应用。"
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
    "title": "مراجعة llm-fw: نسبة 100% من مجموعة اختباره الخاصة",
    "seoTitle": "مراجعة llm-fw: نسبة 100% من مجموعة اختباره الخاصة",
    "intro": "llm-fw جدار حماية يعمل على جهازك ويفحص الطلبات المرسلة إلى واجهات نماذج اللغة بحثًا عن حقن الأوامر وتسرب الأسرار. تطوره شركة Deversity AB في السويد، وأحدث إصدار هو [v0.9.11 بتاريخ 23 ديسمبر 2026](https://github.com/PIsberg/llm-fw/releases). تستند هذه المراجعة إلى المستودع وصفحة المنتج كما اطُّلع عليهما في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.",
    "metaDescription": "يفحص llm-fw حقن الأوامر محليًا، لكن نسبة 100% من مجموعة اختبار مضبوطة، ومجموعة منفصلة أعطت 60%. الترخيص والشهادة الجذرية والإعداد.",
    "twitterDescription": "مراجعة llm-fw: جدار محلي ضد حقن الأوامر وما تقوله قياساته الخاصة.",
    "audience": "المطورون الذين يريدون ترشيح حركة LLM على أجهزتهم ويحتاجون إلى معرفة حدود الكشف والشهادة المثبتة وشروط الترخيص.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة llm-fw",
    "targetKeywords": [
      "مراجعة llm-fw",
      "llm-fw github",
      "جدار حماية LLM محلي",
      "الحماية من حقن الأوامر",
      "llm-fw benchmark",
      "ترخيص llm-fw"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fw وكيل محلي يفحص الطلبات إلى واجهات LLM ويرفض ما يصنفه حقنًا للأوامر.** **نسبة 100% التي يبرزها المطور تأتي من مجموعة اختبار ضُبطت مع القواعد نفسها؛ وعلى بيانات أخرى يكتشف الإعداد الافتراضي أقل من ذلك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ما مدى قدرة llm-fw على كشف حقن الأوامر؟",
        "answer": "يعتمد على البيانات. تذكر [صفحة القياس](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) أن المراحل الافتراضية حققت 60.0% على مجموعة محاولات كسر قيود منفصلة و28.3% على مجموعة متعددة اللغات، وقيست في 11 نوفمبر 2026 بقواعد أقدم. وتذكر صفحة المنتج أيضًا 95% على 1,071 حالة InjecAgent من مخرجات الأدوات.",
        "bullets": [
          "بلغت المجموعة نفسها 73.4% مع المصنِّف الاختياري في وضعه الافتراضي.",
          "مجاني للاستخدام غير التجاري؛ واستخدام الشركات يتطلب ترخيصًا مدفوعًا.",
          "يعمل مع Node.js 22 أو أحدث على Windows وmacOS وLinux."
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
        "label": "قبل تثبيت llm-fw",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو llm-fw؟",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المزايا وطريقة الحظر",
        "anchor": "how-it-works"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "llm-fw وكيل على حاسوبك يفحص ما ترسله أدوات الذكاء الاصطناعي إلى مزودي النماذج."
          },
          {
            "type": "plain-terms",
            "text": "توجّه أدواتك إليه فيتحقق من كل طلب قبل خروجه، وتمر الطلبات السليمة إلى المزود الذي تستخدمه أصلًا."
          }
        ],
        "items": [
          "النطاق: يرشّح الحركة لكنه لا يعزل الوكيل ولا يقرر الأدوات التي يشغلها.",
          "الثقة: يضيف الإعداد سلطة شهادات خاصة به إلى نظام التشغيل.",
          "الترخيص: PolyForm Noncommercial 1.0.0، فهو ليس مفتوح المصدر.",
          "الإصدار: 0.9.11 مؤرخ في 23 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند إلى المستودع والتوثيق وصفحة المنتج كما اطُّلع عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum llm-fw ولم تشغّله ولم تقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت llm-fw",
        "content": "**يغيّر الإعداد طريقة ثقة الجهاز كله بالاتصالات المشفرة، فاقرأ هذه النقاط أولًا.**",
        "items": [
          "يذكر [نموذج التهديدات](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) أن سلطة الشهادات المحلية بلا قيود أسماء: من يقرأ مفتاحها يستطيع اعتراض أي اتصال TLS على الجهاز.",
          "يضبط الإعداد `HTTPS_PROXY` و`NO_PROXY` و`NODE_EXTRA_CA_CERTS`، ويعدّل إعدادات الوكيل في بيئة التطوير، ويحوّل الحركة على مستوى النظام عند توفر صلاحيات المدير. وبحسب التوثيق يعكس `llm-fw uninstall` ذلك.",
          "بعض المسارات تمرر الحركة: يذكر [دليل الإعداد](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md) أن النموذج الحَكَم غير المتاح يُتجاوز، وأن الصور غير المقروءة تُمرَّر مع تحذير افتراضيًا.",
          "ابدأ بالأمر `llm-fw start --observe` الذي يسجل ما كان سيُحظر دون رفض أي طلب.",
          "تعرض [صفحة المنتج](https://deversity.se/llmfw/) فئات سنوية تبدأ من 450 € لعدد 1 إلى 9 مطورين، وتقول أيضًا إن التراخيص التجارية لا تُباع حاليًا. اسأل المطور قبل الاستخدام في شركة."
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "ما هو llm-fw؟",
        "content": [
          "**يقف بين الأداة وواجهة النموذج، ويقرأ كل طلب، ويرد بـ HTTP 422 عند الحظر.** تُستبدل نتيجة الأداة المشبوهة بإشعار لتستمر جلسة الوكيل. وإلى جانب الوكيل الأمامي يصف [ملف README](https://github.com/PIsberg/llm-fw) تحويلًا على مستوى النظام للبرامج التي تتجاهل إعدادات الوكيل، ووضع بوابة يغيّر فيه العميل عنوانه الأساسي.",
          "تبقى الحركة متجهة إلى مزودك، ويضيف llm-fw فحصًا قبلها. كما يقرأ نقاطًا أخرى متوافقة مع OpenAI مثل LM Studio وvLLM وLocalAI بعد إضافة اسم المضيف."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**تأتي الحزمة من npm وتُدار من الطرفية، مع لوحة ويب على المنفذ 7731.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "npm",
            "كيفية الحصول عليه": "`npm install -g llm-fw` ثم `llm-fw setup` و`llm-fw start`"
          },
          {
            "الخيار": "سكربت التثبيت",
            "كيفية الحصول عليه": "سكربتات macOS وLinux وWindows في [README](https://github.com/PIsberg/llm-fw#installation)"
          },
          {
            "الخيار": "الموقع الإلكتروني",
            "كيفية الحصول عليه": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[إشعار الخصوصية](https://deversity.se/privacy.html) للموقع والمشتريات"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "يتطلب Node.js 22 أو أحدث. يذكر README دعم Windows 11 وmacOS 13 أو أحدث وUbuntu 22 أو أحدث."
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "المزايا وطريقة الحظر",
        "content": [
          "**الفحوص التالية كما يصفها المشروع، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**ثلاث مراحل.** قواعد عبارات موزونة أولًا، ثم نموذج تضمين محلي متعدد اللغات، ويمكن تفعيل حَكَم محلي في Ollama أو مصنِّف.",
          "**فحص الأسرار.** أنماط لمفاتيح API والمفاتيح الخاصة وأرقام البطاقات تحجب المطابقات قبل الإرسال.",
          "**حدود التكرار والميزانية.** قاطع يستهدف الوكلاء الذين يعيدون طلبات شبه متطابقة.",
          "**أدوات MCP.** تُفحص تعريفات الأدوات واستدعاءاتها ونتائجها.",
          "**لوحة المتابعة.** تظهر الطلبات المحظورة مع المرحلة التي أوقفتها، ويمكن تعليم الإنذارات الكاذبة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يجري الفحص على جهازك: يقول المطور إن الكشف لا يجري اتصالات سحابية خاصة به ولا يرسل بيانات قياس.** عند أول تشغيل يُنزَّل نموذج التضمين من Hugging Face، ويستعلم فحص التحديث القابل للتعطيل من سجل npm.",
          "تظل الطلبات التي كنت ترسلها تصل إلى مزودك. تحتفظ اللوحة بالنص المطابق في الذاكرة، وبحسب [نموذج التهديدات](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md) لا يُكتب المحتوى كاملًا في سجل التدقيق إلا إذا فعّلت ذلك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع وليست نتائج تدقيق."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**يناسب:** مطورًا فرديًا يشغّل وكلاء بأدوات ويريد سجلًا محليًا بما حُظر.",
          "**يناسب:** البحث والتعليم وغيرهما من الأعمال غير التجارية التي يشملها الترخيص.",
          "**لا يناسب:** أن يكون الدفاع الوحيد، فالمشروع نفسه يصف الكشف بأنه احتمالي.",
          "**لا يناسب:** من لا يقبل شهادة جذرية محلية.",
          "**لا يناسب:** العمل التجاري دون ترخيص."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "اختره عندما"
        ],
        "rows": [
          {
            "التطبيق": "[Plano](/ar/power-local-llm/plano-review)",
            "المنصات": "Linux",
            "الترخيص": "Apache-2.0",
            "اختره عندما": "تريد وكيلًا للوكلاء مع توجيه وضوابط"
          },
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "MIT",
            "اختره عندما": "تحتاج بوابة واحدة لواجهات مزودين كثيرين"
          },
          {
            "التطبيق": "[ClawRouter](/ar/power-local-llm/clawrouter-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "MIT",
            "اختره عندما": "يهمك التوجيه المحلي أساسًا"
          }
        ],
        "note": "هذه بوابات وموجِّهات وليست جدرانًا متخصصة ضد الحقن، ولم تُقارن عمليًا."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل مع نموذج محلي؟",
            "a": "يستخدم الحَكَم الاختياري نموذجًا في Ollama. ويمكن أن تتجه الحركة المفحوصة إلى مزود سحابي أو خادم محلي تضيف اسمه."
          },
          {
            "q": "هل يضيف الترخيص المدفوع مزايا؟",
            "a": "يقول المطور لا: إنه يمنح حق الاستخدام التجاري ودعمًا ذا أولوية."
          },
          {
            "q": "كيف أزيله؟",
            "a": "شغّل `llm-fw uninstall` بالحساب نفسه، ويسرد دليل العميل ما يعكسه."
          },
          {
            "q": "أين أبلغ عن ثغرة أمنية؟",
            "a": "تطلب [سياسة الأمان](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md) بلاغًا خاصًا على GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "llm-fw مرشّح محلي يُطوَّر بنشاط، وتوثيقه مفصل وينشر نتائجه الضعيفة أيضًا. شغّله أولًا في وضع المراقبة، واعتبره طبقة من طبقات الحماية، وتحقق من الترخيص قبل استخدامه في العمل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وREADME](https://github.com/PIsberg/llm-fw)، اطُّلع عليهما في 25 ديسمبر 2026.",
          "[الإصدارات](https://github.com/PIsberg/llm-fw/releases) — v0.9.11 بتاريخ 23 ديسمبر 2026.",
          "[قياس التعميم](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md) و[نموذج التهديدات](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md).",
          "[صفحة المنتج](https://deversity.se/llmfw/) — فئات الترخيص.",
          "[إشعار الخصوصية](https://deversity.se/privacy.html) و[الشروط](https://deversity.se/terms.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Plano](/ar/power-local-llm/plano-review) — وكيل للوكلاء مع ضوابط.",
          "[LiteLLM](/ar/power-local-llm/litellm-review) — بوابة لواجهات نماذج كثيرة.",
          "[ClawRouter](/ar/power-local-llm/clawrouter-review) — موجّه نماذج ذاتي الاستضافة.",
          "[دليل الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي."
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
    "title": "llm-fw 리뷰: 100%는 자체 테스트 세트의 수치",
    "seoTitle": "llm-fw 리뷰: 100%는 자체 테스트 세트의 수치",
    "intro": "llm-fw는 내 컴퓨터에서 실행되는 방화벽으로, 언어 모델 API로 보내는 요청에 프롬프트 인젝션이나 비밀정보 유출이 있는지 검사합니다. 개발사는 스웨덴의 Deversity AB이며, 최신 버전은 [2026년 12월 23일의 v0.9.11](https://github.com/PIsberg/llm-fw/releases)입니다. 이 리뷰는 2026년 12월 25일에 확인한 저장소와 제품 페이지를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "llm-fw는 로컬에서 인젝션을 검사하지만 100%는 조정된 테스트 세트의 수치이며, 별도 데이터에서는 60%입니다. 라이선스와 루트 인증서를 확인합니다.",
    "twitterDescription": "llm-fw 리뷰: 로컬 프롬프트 인젝션 방화벽과 자체 벤치마크가 말해 주는 것.",
    "audience": "내 컴퓨터에서 LLM 트래픽을 걸러내려 하며 탐지 한계, 설치되는 인증서, 라이선스 조건을 알아야 하는 개발자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-fw 리뷰",
    "targetKeywords": [
      "llm-fw 리뷰",
      "llm-fw github",
      "로컬 LLM 방화벽",
      "프롬프트 인젝션 방화벽",
      "llm-fw 벤치마크",
      "llm-fw 라이선스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**llm-fw는 LLM API 요청을 검사해 프롬프트 인젝션으로 판단한 요청을 거부하는 로컬 프록시입니다.** **개발사가 내세우는 100%는 규칙과 함께 조정된 테스트 세트에서 나온 값이며, 다른 데이터에서는 기본 설정의 탐지율이 더 낮습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "llm-fw의 탐지 성능은 어느 정도입니까?",
        "answer": "데이터에 따라 다릅니다. [벤치마크 페이지](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md)에 따르면 기본 단계는 별도의 탈옥(jailbreak) 세트에서 60.0%, 다국어 세트에서 28.3%였습니다. 2026년 11월 11일에 이전 규칙으로 측정한 값입니다. 제품 페이지는 도구 출력 InjecAgent 1,071건에서 95%라고도 밝힙니다.",
        "bullets": [
          "같은 탈옥 세트는 선택형 분류기를 기본 모드로 켜면 73.4%였습니다.",
          "비상업적 사용은 무료이며 회사에서 쓰려면 유료 라이선스가 필요합니다.",
          "Node.js 22 이상에서 Windows, macOS, Linux를 지원합니다."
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
        "label": "llm-fw 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "llm-fw란?",
        "anchor": "what-is-llm-fw"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능과 차단 방식",
        "anchor": "how-it-works"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "맞는 사람과 맞지 않는 사람",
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
            "text": "llm-fw는 AI 도구가 모델 제공업체로 보내는 내용을 내 컴퓨터에서 점검하는 프록시입니다."
          },
          {
            "type": "plain-terms",
            "text": "도구의 연결을 llm-fw로 지정하면 요청이 나가기 전에 확인하고, 문제없는 요청은 원래 쓰던 제공업체로 전달합니다."
          }
        ],
        "items": [
          "범위: 트래픽을 걸러낼 뿐, 에이전트를 격리하거나 실행할 도구를 정하지는 않습니다.",
          "신뢰: 설정 과정에서 운영체제에 자체 인증 기관이 추가됩니다.",
          "라이선스: PolyForm Noncommercial 1.0.0이므로 오픈소스가 아닙니다.",
          "버전: 0.9.11은 2026년 12월 23일 자입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 저장소, 문서, 제품 페이지를 바탕으로 합니다. PromptQuorum은 llm-fw를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "llm-fw 설치 전에 확인할 점",
        "content": "**설정은 컴퓨터 전체가 암호화 연결을 신뢰하는 방식을 바꾸므로 먼저 다음 내용을 확인하시기 바랍니다.**",
        "items": [
          "[위협 모델](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)에 따르면 로컬 인증 기관에는 이름 제한이 없어, 그 키를 읽을 수 있는 사람은 이 컴퓨터의 모든 TLS 연결을 가로챌 수 있습니다.",
          "설정은 `HTTPS_PROXY`, `NO_PROXY`, `NODE_EXTRA_CA_CERTS`를 지정하고 IDE 프록시 설정을 수정하며, 관리자 권한이 있으면 시스템 수준에서 트래픽을 우회시킵니다. 문서상 `llm-fw uninstall`로 되돌립니다.",
          "통과되는 경로도 있습니다. [설정 가이드](https://github.com/PIsberg/llm-fw/blob/main/docs/guides/configuration.md)에 따르면 연결할 수 없는 판정 모델은 건너뛰고, 읽을 수 없는 이미지는 기본적으로 경고와 함께 전달됩니다.",
          "먼저 `llm-fw start --observe`로 시작하면 아무것도 거부하지 않고 차단 대상만 기록합니다.",
          "[제품 페이지](https://deversity.se/llmfw/)는 개발자 1~9명 기준 연 450 €부터의 요금을 안내하면서도, 현재 상업용 라이선스를 판매하지 않는다고 적고 있습니다. 회사에서 쓰기 전에 개발사에 문의하시기 바랍니다."
        ]
      },
      "overview": {
        "id": "what-is-llm-fw",
        "title": "llm-fw란?",
        "content": [
          "**도구와 모델 API 사이에서 요청을 하나씩 읽고, 차단할 때는 HTTP 422로 응답합니다.** 의심스러운 도구 결과는 안내문으로 바꿔 에이전트 작업이 이어지게 합니다. [README](https://github.com/PIsberg/llm-fw)는 전달 프록시 외에 프록시 설정을 무시하는 프로그램을 위한 시스템 수준 우회와, 클라이언트가 기본 URL을 바꾸는 게이트웨이 모드도 설명합니다.",
          "트래픽은 여전히 쓰던 제공업체로 가며 그 앞에 검사가 추가됩니다. 호스트를 등록하면 LM Studio, vLLM, LocalAI 같은 다른 OpenAI 호환 엔드포인트도 해석합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**npm으로 설치해 터미널에서 다루며, 7731 포트의 웹 대시보드를 제공합니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
          {
            "항목": "npm",
            "받는 곳": "`npm install -g llm-fw` 후 `llm-fw setup`, `llm-fw start`"
          },
          {
            "항목": "설치 스크립트",
            "받는 곳": "[README](https://github.com/PIsberg/llm-fw#installation)에 macOS, Linux, Windows용 제공"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[deversity.se/llmfw](https://deversity.se/llmfw/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳": "웹사이트와 구매에 관한 [개인정보 고지](https://deversity.se/privacy.html)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/PIsberg/llm-fw)"
          }
        ],
        "note": "Node.js 22 이상이 필요합니다. README는 Windows 11, macOS 13 이상, Ubuntu 22 이상을 지원 환경으로 안내합니다."
      },
      "howItWorks": {
        "id": "how-it-works",
        "title": "기능과 차단 방식",
        "content": [
          "**아래 검사는 프로젝트의 설명이며, 여기서 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**3단계 판정.** 가중치를 둔 문구 규칙을 먼저 적용하고 로컬 다국어 임베딩 모델을 사용합니다. Ollama 판정 모델이나 분류기를 추가할 수 있습니다.",
          "**비밀정보 검사.** API 키, 개인 키, 카드 번호 패턴을 전송 전에 가립니다.",
          "**반복·예산 제한.** 거의 같은 요청을 반복 전송하는 에이전트를 겨냥한 차단 장치입니다.",
          "**MCP 도구.** 도구 정의, 호출, 결과를 검사합니다.",
          "**대시보드.** 차단된 요청과 판정 단계를 보여 주며 오탐을 표시할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**검사는 내 컴퓨터에서 이루어지며, 개발사는 탐지를 위한 자체 클라우드 호출도 원격 측정도 없다고 밝힙니다.** 첫 실행 때 Hugging Face에서 임베딩 모델을 내려받고, 끌 수 있는 업데이트 확인이 npm 레지스트리에 요청합니다.",
          "원래 보내던 요청은 계속 제공업체에 전달됩니다. 대시보드는 일치한 문구를 메모리에 보관하며, [위협 모델](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md)에 따르면 전체 내용은 직접 켠 경우에만 감사 로그에 남습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "맞는 사람과 맞지 않는 사람",
        "items": [
          "**맞습니다:** 도구를 쓰는 에이전트를 돌리며 무엇이 차단됐는지 로컬에 남기려는 개인 개발자.",
          "**맞습니다:** 라이선스가 허용하는 연구, 교육 등 비상업적 작업.",
          "**맞지 않습니다:** 유일한 방어 수단. 프로젝트 스스로 탐지가 확률적이라고 밝힙니다.",
          "**맞지 않습니다:** 로컬 루트 인증서를 허용할 수 없는 환경.",
          "**맞지 않습니다:** 라이선스 없는 상업적 사용."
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
          "이럴 때 선택"
        ],
        "rows": [
          {
            "앱": "[Plano](/ko/power-local-llm/plano-review)",
            "플랫폼": "Linux",
            "라이선스": "Apache-2.0",
            "이럴 때 선택": "라우팅과 가드레일이 있는 에이전트 프록시를 원할 때"
          },
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "이럴 때 선택": "여러 제공업체 API를 묶는 게이트웨이가 필요할 때"
          },
          {
            "앱": "[ClawRouter](/ko/power-local-llm/clawrouter-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "이럴 때 선택": "주로 로컬 라우팅이 목적일 때"
          }
        ],
        "note": "모두 게이트웨이나 라우터이며 인젝션 전용 방화벽은 아닙니다. 실제 비교는 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "로컬 모델과 함께 쓸 수 있습니까?",
            "a": "선택형 판정 모델은 Ollama에서 동작합니다. 검사 대상 트래픽은 클라우드 제공업체나 호스트를 등록한 로컬 서버로 보낼 수 있습니다."
          },
          {
            "q": "유료 라이선스에 기능이 더 있습니까?",
            "a": "개발사는 없다고 밝힙니다. 상업적 사용 권한과 우선 지원이 제공됩니다."
          },
          {
            "q": "어떻게 제거합니까?",
            "a": "같은 계정에서 `llm-fw uninstall`을 실행합니다. 되돌리는 항목은 클라이언트 설정 가이드에 있습니다."
          },
          {
            "q": "보안 문제는 어디에 알립니까?",
            "a": "[보안 정책](https://github.com/PIsberg/llm-fw/blob/main/SECURITY.md)은 GitHub 비공개 제보를 요청합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "llm-fw는 개발이 활발하고 문서가 상세하며 약한 수치까지 공개하는 로컬 필터입니다. 먼저 관찰 모드로 실행하고, 여러 방어층 중 하나로 여기며, 업무에 쓰기 전에 라이선스를 확인하시기 바랍니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/PIsberg/llm-fw), 2026년 12월 25일 확인.",
          "[릴리스](https://github.com/PIsberg/llm-fw/releases) — 2026년 12월 23일의 v0.9.11.",
          "[일반화 벤치마크](https://github.com/PIsberg/llm-fw/blob/main/docs/BENCHMARK.md)와 [위협 모델](https://github.com/PIsberg/llm-fw/blob/main/docs/THREAT-MODEL.md).",
          "[제품 페이지](https://deversity.se/llmfw/) — 라이선스 요금.",
          "[개인정보 고지](https://deversity.se/privacy.html)와 [약관](https://deversity.se/terms.html)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Plano](/ko/power-local-llm/plano-review) — 가드레일이 있는 에이전트 프록시입니다.",
          "[LiteLLM](/ko/power-local-llm/litellm-review) — 여러 모델 API를 위한 게이트웨이입니다.",
          "[ClawRouter](/ko/power-local-llm/clawrouter-review) — 자체 호스팅 모델 라우터입니다.",
          "[로컬 AI 디렉터리](/ko/directory) — 더 많은 로컬 AI 앱."
        ]
      }
    }
  },
}
