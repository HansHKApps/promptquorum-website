// Kodus Review: open-source AI reviewer for pull requests (kodustech/kodus-ai)
// Slug: kodus-review. Companion to: pr-agent-review, openqodex-review
// Sources (read 2026-12-25, no hands-on testing): kodus.io (home, pricing, privacy, terms), docs.kodus.io (pricing, BYOK, BYOK
// troubleshooting, providers, installation, telemetry, data usage, CLI), GitHub README, license.md, license_ee.md, releases, commits.
// USD prices are vendor-billed SaaS plans (kodus.io/pricing, read 2026-12-25). No founder badge.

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
    "theme": "Coding Assistants",
    "originalSource": "https://kodus.io",
    "nugget": {
      "angle": "in-app model setup rejects local addresses",
      "fact": "The AI providers page in Kodus accepts only an https URL that resolves to a public address; a model on a private network has to be set with environment variables on a self-hosted install.",
      "sourceUrl": "https://docs.kodus.io/en/how_to_use/byok/troubleshooting",
      "readDate": "2026-12-25"
    },
    "title": "Kodus: The In-App Model Setup Rejects a Local Address",
    "seoTitle": "Kodus: The In-App Model Setup Rejects a Local Address",
    "intro": "Kodus is an AI code reviewer for pull requests from Kodus LLC, with an AGPL-3.0 core. You can use the hosted service or run it on your own server with a model you choose.",
    "metaDescription": "Kodus review: open-source AI reviewer for pull requests. A local model on a private network is set in the server file, not in the app. Read first.",
    "twitterDescription": "Kodus review: open-source AI reviewer for pull requests. A local model on a private network is set in the server file, not in the app. Read first.",
    "audience": "Developers and team leads who want automated pull request review and need to know what it takes to keep it on their own hardware.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus review",
      "self-hosted ai code review",
      "kodus ollama",
      "open source coderabbit alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Kodus reviews pull requests with a model you connect, either in its cloud or on a server you run.** **To use a model on your own network, you have to self-host and set it in environment variables, because the in-app form accepts only public https addresses.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Kodus run with a local model?",
        "answer": "Yes, on a self-hosted install. The documentation names Ollama and vLLM through the OpenAI-compatible provider. The AI providers page rejects localhost and private network addresses, so a local endpoint goes into the server settings.",
        "bullets": [
          "Release 2.2.30, published 24 December 2026.",
          "Self-hosting needs Docker, 2 CPU cores, 8 GB RAM and 60 GB of disk.",
          "Community edition is free; Teams is a cloud plan."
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
        "label": "Before You Install Kodus",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Kodus?",
        "anchor": "what-is-kodus"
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
            "text": "Kodus is an AI reviewer that comments on pull requests and can be run on your own server."
          },
          {
            "type": "plain-terms",
            "text": "When a developer opens a change, an AI model reads it and leaves review comments."
          }
        ],
        "items": [
          "Maintenance: release 2.2.30 and the latest commits are dated 24 December 2026, so no stale-project warning applies.",
          "You bring the model and pay the provider yourself, or run one on your own hardware.",
          "Free self-hosted limits include 10 active review rules and 3 plugins per run.",
          "Maker: Kodus LLC, registered in Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the website, documentation and repository, read on 25 December 2026. PromptQuorum has not installed or tested Kodus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Kodus",
        "content": "**Decide first whether your code and model calls have to stay on your own network.**",
        "items": [
          "Local model: the [documentation](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) says the in-app form needs a public https URL. For a private endpoint, set `API_LLM_PROVIDER=openai_compatible`, the base URL, model ID and a key in `.env`; that sets one model for the whole instance.",
          "Override: a model connected in the app takes precedence over the one in `.env`, so check both.",
          "Webhooks: the [installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) requires at least one Git webhook URL that starts with https://.",
          "Telemetry: a self-hosted instance sends [one anonymous heartbeat a day](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry). Set `KODUS_TELEMETRY_DISABLED=true` to stop it.",
          "Licence: the core is AGPL-3.0, but files in `ee/` folders or with `.ee.` in the name have their own [Enterprise licence](https://github.com/kodustech/kodus-ai/blob/main/license.md)."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "What Is Kodus?",
        "content": [
          "**Kodus is a review service that sits between your Git host and a language model.** The README lists GitHub, GitLab, Bitbucket, Azure DevOps and Forgejo.",
          "Its reviewer, Kody, comments on pull requests and follows rules you write in plain language. A command line tool can review a working tree or branch before you push."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**Choose the hosted service or install the server with Docker Compose or Helm.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Self-host",
            "Details": "Free Community edition ([guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm))"
          },
          {
            "Option": "Cloud",
            "Details": "Free plan, or Teams with extra features"
          },
          {
            "Option": "CLI",
            "Details": "`npm install -g @kodus/cli`"
          },
          {
            "Option": "Price",
            "Details": "Free; Teams $10 per developer a month, or $8 billed yearly ([pricing](https://kodus.io/pricing/))"
          },
          {
            "Option": "Website",
            "Details": "[kodus.io](https://kodus.io)"
          },
          {
            "Option": "Source",
            "Details": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "Model token costs are billed by your provider on top. Teams is offered only as a cloud plan; Enterprise can be self-hosted with a licence key."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the README and documentation; none was run here.**"
        ],
        "items": [
          "**Pull request review.** Comments with severity on five Git platforms.",
          "**Own rules.** Plain-language review rules, with up to 10 active on the free plan.",
          "**Model choice.** OpenAI, Anthropic, Google and OpenAI- or Anthropic-compatible endpoints, with a fallback model.",
          "**Command line.** `kodus review` for local changes and CI, connected to Kodus Cloud or your own instance.",
          "**Issue tracking.** Unimplemented suggestions from closed pull requests can be tracked."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the documentation, a self-hosted install with a local model runs reviews on your own machines. It still sends a daily heartbeat, talks to your Git host and uses any optional outside services you configure.** The maker says it does not train models on your code.",
          "With a commercial model, the diff and needed context go to that provider under your contract with it. In Kodus Cloud your data is also processed by Kodus; its terms mention processing in the United States."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements; PromptQuorum has not inspected network traffic or the code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[PR-Agent](/power-local-llm/pr-agent-review)",
            "Platforms": "Linux, self-hosted",
            "License": "MIT",
            "Key difference": "Community-run tool; GitHub Action, CLI or server"
          },
          {
            "Tool": "[OpenQodex](/power-local-llm/openqodex-review)",
            "Platforms": "macOS, Linux",
            "License": "Apache-2.0",
            "Key difference": "Checks your change on your own machine before a push"
          }
        ],
        "note": "Neither was tested against Kodus."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Kodus free?",
            "a": "The Community edition is free to self-host with your own model. Paid plans add features such as custom agents and linked repositories."
          },
          {
            "q": "Does the free plan limit the number of reviews?",
            "a": "The documentation says pull request reviews and members are unlimited on every plan. A review is skipped above 2,000 reviewable files."
          },
          {
            "q": "What hardware does the server need?",
            "a": "The README gives a virtual machine with at least 2 CPU cores, 8 GB RAM and 60 GB free disk. A local model needs its own capacity on top."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kodus fits teams that want review comments inside their Git host and are ready to run a multi-service server. If the model must stay private, plan on the environment-variable setup and check the free-plan limits before you commit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://kodus.io) — project site",
          "[Pricing](https://kodus.io/pricing/) — plans and prices",
          "[README](https://github.com/kodustech/kodus-ai) — features and requirements",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — private network rule",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — environment variables",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — what each plan unlocks",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — heartbeat and opt-out",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL and Enterprise code",
          "[Privacy policy](https://kodus.io/privacy-policy/) — company and data handling",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — current release"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PR-Agent](/power-local-llm/pr-agent-review) — community AI review for pull requests.",
          "[OpenQodex](/power-local-llm/openqodex-review) — review changes before a push.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Kodus: The In-App Model Setup Rejects a Local Address",
      "description": "Kodus review: open-source AI reviewer for pull requests. A local model on a private network is set in the server file, not in the app. Read first.",
      "url": "https://www.promptquorum.com/power-local-llm/kodus-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Kodus"
        },
        {
          "@type": "Thing",
          "name": "AI code review"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted software"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kodus-review"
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
          "name": "Kodus Review",
          "item": "https://www.promptquorum.com/power-local-llm/kodus-review"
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
    "theme": "Coding Assistants",
    "title": "Kodus: Das App-Formular lehnt lokale Adressen ab",
    "seoTitle": "Kodus: Das App-Formular lehnt lokale Adressen ab",
    "intro": "Kodus ist ein KI-Code-Reviewer für Pull Requests von Kodus LLC mit einem Kern unter AGPL-3.0. Sie können den gehosteten Dienst nutzen oder ihn auf eigenem Server mit einem Modell Ihrer Wahl betreiben.",
    "metaDescription": "Kodus im Test: quelloffener KI-Reviewer für Pull Requests. Ein Modell im privaten Netz wird in der Serverdatei eingetragen, nicht in der App.",
    "twitterDescription": "Kodus im Test: quelloffener KI-Reviewer für Pull Requests. Ein Modell im privaten Netz wird in der Serverdatei eingetragen, nicht in der App.",
    "audience": "Entwickler und Teamleitungen, die Pull Requests automatisch prüfen lassen wollen und wissen müssen, was der Betrieb auf eigener Hardware verlangt.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus test",
      "ki code review selbst hosten",
      "kodus ollama",
      "coderabbit alternative open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Kodus prüft Pull Requests mit einem Modell, das Sie anbinden, entweder in der Cloud von Kodus oder auf Ihrem Server.** **Für ein Modell im eigenen Netz müssen Sie selbst hosten und es in Umgebungsvariablen eintragen, denn das Formular in der App nimmt nur öffentliche https-Adressen an.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Kodus mit einem lokalen Modell?",
        "answer": "Ja, bei eigener Installation. Die Dokumentation nennt Ollama und vLLM über den OpenAI-kompatiblen Anbieter. Die Seite für KI-Anbieter lehnt localhost und private Netzadressen ab, daher gehört ein lokaler Endpunkt in die Servereinstellungen.",
        "bullets": [
          "Version 2.2.30, veröffentlicht am 24. Dezember 2026.",
          "Eigener Betrieb braucht Docker, 2 CPU-Kerne, 8 GB RAM und 60 GB Speicherplatz.",
          "Die Community-Edition ist kostenlos; Teams ist ein Cloud-Tarif."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Kodus",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Kodus?",
        "anchor": "what-is-kodus"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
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
            "text": "Kodus ist ein KI-Reviewer, der Pull Requests kommentiert und auf eigenem Server laufen kann."
          },
          {
            "type": "plain-terms",
            "text": "Öffnet ein Entwickler eine Änderung, liest ein KI-Modell sie und hinterlässt Anmerkungen."
          }
        ],
        "items": [
          "Pflege: Version 2.2.30 und die neuesten Commits stammen vom 24. Dezember 2026, daher gilt keine Warnung wegen Stillstand.",
          "Sie bringen das Modell mit und zahlen den Anbieter selbst, oder betreiben eines auf eigener Hardware.",
          "Zu den Grenzen der freien Selbsthosting-Version zählen 10 aktive Review-Regeln und 3 Plugins je Lauf.",
          "Anbieter: Kodus LLC, registriert in Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Test beruht auf Website, Dokumentation und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat Kodus weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Kodus",
        "content": "**Klären Sie zuerst, ob Code und Modellaufrufe in Ihrem Netz bleiben müssen.**",
        "items": [
          "Lokales Modell: Laut [Dokumentation](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) braucht das Formular in der App eine öffentliche https-URL. Für einen privaten Endpunkt tragen Sie `API_LLM_PROVIDER=openai_compatible`, Basis-URL, Modell-ID und einen Schlüssel in `.env` ein; das legt ein Modell für die ganze Instanz fest.",
          "Vorrang: Ein in der App verbundenes Modell überschreibt das aus `.env`, prüfen Sie also beide Stellen.",
          "Webhooks: Die [Installationsanleitung](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) verlangt mindestens eine Git-Webhook-URL, die mit https:// beginnt.",
          "Telemetrie: Eine eigene Instanz sendet [einmal täglich ein anonymes Lebenszeichen](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry). Mit `KODUS_TELEMETRY_DISABLED=true` schalten Sie es ab.",
          "Lizenz: Der Kern steht unter AGPL-3.0, Dateien in `ee/`-Ordnern oder mit `.ee.` im Namen haben eine eigene [Enterprise-Lizenz](https://github.com/kodustech/kodus-ai/blob/main/license.md)."
        ],
        "note": "Alle Angaben oben stammen von den unter Quellen genannten Seiten."
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "Was ist Kodus?",
        "content": [
          "**Kodus ist ein Review-Dienst zwischen Ihrer Git-Plattform und einem Sprachmodell.** Das README nennt GitHub, GitLab, Bitbucket, Azure DevOps und Forgejo.",
          "Der Reviewer Kody kommentiert Pull Requests und folgt Regeln, die Sie in normaler Sprache schreiben. Ein Kommandozeilenwerkzeug kann Arbeitsstand oder Branch vor dem Push prüfen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Wählen Sie den gehosteten Dienst oder installieren Sie den Server mit Docker Compose oder Helm.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Selbst hosten",
            "Details": "Kostenlose Community-Edition ([Anleitung](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm))"
          },
          {
            "Option": "Cloud",
            "Details": "Gratis-Tarif oder Teams mit mehr Funktionen"
          },
          {
            "Option": "CLI",
            "Details": "`npm install -g @kodus/cli`"
          },
          {
            "Option": "Preis",
            "Details": "Kostenlos; Teams 10 $ je Entwickler und Monat, jährlich abgerechnet 8 $ ([Preise](https://kodus.io/pricing/))"
          },
          {
            "Option": "Website",
            "Details": "[kodus.io](https://kodus.io)"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "Token-Kosten des Modells rechnet Ihr Anbieter zusätzlich ab. Teams gibt es nur als Cloud-Tarif; Enterprise lässt sich mit Lizenzschlüssel selbst hosten. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Diese Punkte stammen aus README und Dokumentation; keiner wurde hier ausgeführt.**"
        ],
        "items": [
          "**Pull-Request-Review.** Kommentare mit Schweregrad auf fünf Git-Plattformen.",
          "**Eigene Regeln.** Review-Regeln in normaler Sprache, im Gratis-Tarif bis zu 10 aktive.",
          "**Modellwahl.** OpenAI, Anthropic, Google sowie OpenAI- oder Anthropic-kompatible Endpunkte mit Ausweichmodell.",
          "**Kommandozeile.** `kodus review` für lokale Änderungen und CI, verbunden mit Kodus Cloud oder eigener Instanz.",
          "**Offene Punkte.** Nicht umgesetzte Vorschläge aus geschlossenen Pull Requests lassen sich verfolgen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Dokumentation läuft das Review bei eigener Installation mit lokalem Modell auf Ihren Rechnern. Es gibt weiterhin das tägliche Lebenszeichen, die Verbindung zur Git-Plattform und die optionalen externen Dienste, die Sie einrichten.** Der Anbieter erklärt, mit Ihrem Code keine Modelle zu trainieren.",
          "Bei einem kommerziellen Modell gehen Diff und nötiger Kontext an diesen Anbieter, unter Ihrem Vertrag mit ihm. In der Kodus Cloud verarbeitet auch Kodus Ihre Daten; die Bedingungen nennen Verarbeitung in den USA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters; PromptQuorum hat weder Datenverkehr noch Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[PR-Agent](/de/power-local-llm/pr-agent-review)",
            "Plattformen": "Linux, self-hosted",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Von der Community gepflegt; GitHub Action, CLI oder Server"
          },
          {
            "Tool": "[OpenQodex](/de/power-local-llm/openqodex-review)",
            "Plattformen": "macOS, Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Prüft Ihre Änderung vor dem Push auf dem eigenen Rechner"
          }
        ],
        "note": "Keines davon wurde gegen Kodus getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Kodus kostenlos?",
            "a": "Die Community-Edition lässt sich kostenlos mit eigenem Modell selbst hosten. Bezahlte Tarife ergänzen Funktionen wie eigene Agenten und verknüpfte Repositories."
          },
          {
            "q": "Begrenzt der Gratis-Tarif die Zahl der Reviews?",
            "a": "Laut Dokumentation sind Reviews und Mitglieder in jedem Tarif unbegrenzt. Ab mehr als 2.000 prüfbaren Dateien wird ein Review übersprungen."
          },
          {
            "q": "Welche Hardware braucht der Server?",
            "a": "Das README nennt eine virtuelle Maschine mit mindestens 2 CPU-Kernen, 8 GB RAM und 60 GB freiem Speicher. Ein lokales Modell braucht zusätzliche Kapazität."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Kodus passt zu Teams, die Anmerkungen direkt in ihrer Git-Plattform wollen und einen Server aus mehreren Diensten betreiben können. Muss das Modell privat bleiben, planen Sie die Einrichtung über Umgebungsvariablen ein und prüfen Sie vorher die Grenzen des Gratis-Tarifs."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://kodus.io) — Projektseite",
          "[Pricing](https://kodus.io/pricing/) — Tarife und Preise",
          "[README](https://github.com/kodustech/kodus-ai) — Funktionen und Anforderungen",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — Regel zu privaten Netzen",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — Umgebungsvariablen",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — Umfang der Tarife",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — Lebenszeichen und Abschalten",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL und Enterprise-Code",
          "[Privacy policy](https://kodus.io/privacy-policy/) — Firma und Datenverarbeitung",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — aktuelle Version"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[PR-Agent](/de/power-local-llm/pr-agent-review) — KI-Review für Pull Requests aus der Community.",
          "[OpenQodex](/de/power-local-llm/openqodex-review) — Änderungen vor dem Push prüfen.",
          "[Verzeichnis für lokale-KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    "theme": "Coding Assistants",
    "title": "Kodus : le formulaire refuse les adresses locales",
    "seoTitle": "Kodus : le formulaire refuse les adresses locales",
    "intro": "Kodus est un relecteur de code par IA pour les pull requests, édité par Kodus LLC, avec un cœur sous AGPL-3.0. Vous pouvez utiliser le service hébergé ou l’installer sur votre serveur avec le modèle de votre choix.",
    "metaDescription": "Avis sur Kodus : relecteur IA libre pour les pull requests. Un modèle sur réseau privé se déclare dans le fichier du serveur, pas dans l’appli.",
    "twitterDescription": "Avis sur Kodus : relecteur IA libre pour les pull requests. Un modèle sur réseau privé se déclare dans le fichier du serveur, pas dans l’appli.",
    "audience": "Développeurs et responsables d’équipe qui veulent une relecture automatique des pull requests et doivent savoir ce qu’exige un fonctionnement sur leur propre matériel.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus avis",
      "relecture de code ia auto-hébergée",
      "kodus ollama",
      "alternative open source coderabbit"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Kodus relit les pull requests avec un modèle que vous connectez, dans son cloud ou sur un serveur que vous gérez.** **Pour un modèle sur votre réseau, il faut l’auto-hébergement et des variables d’environnement, car le formulaire de l’application n’accepte que des adresses https publiques.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Kodus fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, sur une installation auto-hébergée. La documentation cite Ollama et vLLM via le fournisseur compatible OpenAI. La page des fournisseurs d’IA refuse localhost et les adresses privées : un point d’accès local se déclare dans la configuration du serveur.",
        "bullets": [
          "Version 2.2.30, publiée le 24 décembre 2026.",
          "L’auto-hébergement demande Docker, 2 cœurs, 8 Go de RAM et 60 Go de disque.",
          "L’édition Community est gratuite ; Teams est une offre cloud."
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
        "label": "Avant d’installer Kodus",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Kodus ?",
        "anchor": "what-is-kodus"
      },
      {
        "label": "Obtenir",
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
            "text": "Kodus est un relecteur IA qui commente les pull requests et peut tourner sur votre serveur."
          },
          {
            "type": "plain-terms",
            "text": "Quand un développeur ouvre une modification, un modèle d’IA la lit et laisse des remarques."
          }
        ],
        "items": [
          "Maintenance : la version 2.2.30 et les derniers commits datent du 24 décembre 2026, aucune alerte d’abandon ne s’applique.",
          "Vous apportez le modèle et payez le fournisseur, ou vous en faites tourner un chez vous.",
          "Les limites de la version gratuite auto-hébergée incluent 10 règles actives et 3 extensions par exécution.",
          "Éditeur : Kodus LLC, immatriculée dans le Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le site, la documentation et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Kodus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Kodus",
        "content": "**Décidez d’abord si le code et les appels au modèle doivent rester sur votre réseau.**",
        "items": [
          "Modèle local : selon la [documentation](https://docs.kodus.io/en/how_to_use/byok/troubleshooting), le formulaire exige une URL https publique. Pour un point d’accès privé, indiquez `API_LLM_PROVIDER=openai_compatible`, l’URL de base, l’identifiant du modèle et une clé dans `.env` ; cela fixe un modèle pour toute l’instance.",
          "Priorité : un modèle connecté dans l’application remplace celui de `.env` ; vérifiez les deux.",
          "Webhooks : le [guide d’installation](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) impose au moins une URL de webhook Git commençant par https://.",
          "Télémétrie : une instance auto-hébergée envoie [un signal anonyme par jour](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry). `KODUS_TELEMETRY_DISABLED=true` le coupe.",
          "Licence : le cœur est sous AGPL-3.0, mais les fichiers des dossiers `ee/` ou contenant `.ee.` ont leur propre [licence Enterprise](https://github.com/kodustech/kodus-ai/blob/main/license.md)."
        ],
        "note": "Toutes les affirmations ci-dessus viennent des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "Qu’est-ce que Kodus ?",
        "content": [
          "**Kodus est un service de relecture placé entre votre forge Git et un modèle de langage.** Le README cite GitHub, GitLab, Bitbucket, Azure DevOps et Forgejo.",
          "Son relecteur, Kody, commente les pull requests et suit des règles écrites en langage courant. Un outil en ligne de commande peut relire une copie de travail ou une branche avant le push."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Obtenir",
        "content": [
          "**Choisissez le service hébergé ou installez le serveur avec Docker Compose ou Helm.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Auto-hébergé",
            "Détails": "Édition Community gratuite ([guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm))"
          },
          {
            "Option": "Cloud",
            "Détails": "Offre gratuite, ou Teams avec plus de fonctions"
          },
          {
            "Option": "CLI",
            "Détails": "`npm install -g @kodus/cli`"
          },
          {
            "Option": "Prix",
            "Détails": "Gratuit ; Teams 10 $ par développeur et par mois, 8 $ en annuel ([tarifs](https://kodus.io/pricing/))"
          },
          {
            "Option": "Site",
            "Détails": "[kodus.io](https://kodus.io)"
          },
          {
            "Option": "Code",
            "Détails": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "Les tokens du modèle sont facturés en plus par votre fournisseur. Teams n’existe qu’en cloud ; Enterprise peut être auto-hébergée avec une clé de licence. Prix en dollars US ; les prix en France peuvent varier."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README et de la documentation ; aucun n’a été exécuté ici.**"
        ],
        "items": [
          "**Relecture de pull requests.** Commentaires avec gravité sur cinq forges Git.",
          "**Vos règles.** Règles en langage courant, 10 actives au maximum en gratuit.",
          "**Choix du modèle.** OpenAI, Anthropic, Google et points d’accès compatibles OpenAI ou Anthropic, avec modèle de secours.",
          "**Ligne de commande.** `kodus review` pour les changements locaux et la CI, relié à Kodus Cloud ou à votre instance.",
          "**Suivi.** Les suggestions non appliquées de pull requests fermées peuvent être suivies."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la documentation, une installation auto-hébergée avec un modèle local fait tourner la relecture sur vos machines. Elle envoie toujours un signal quotidien, échange avec votre forge Git et utilise les services externes facultatifs que vous configurez.** L’éditeur déclare ne pas entraîner de modèles sur votre code.",
          "Avec un modèle commercial, le diff et le contexte utile partent chez ce fournisseur, selon votre contrat avec lui. Dans Kodus Cloud, Kodus traite aussi vos données ; ses conditions mentionnent un traitement aux États-Unis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur ; PromptQuorum n’a inspecté ni le trafic ni le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[PR-Agent](/fr/power-local-llm/pr-agent-review)",
            "Plateformes": "Linux, self-hosted",
            "Licence": "MIT",
            "Différence principale": "Outil communautaire ; GitHub Action, CLI ou serveur"
          },
          {
            "Outil": "[OpenQodex](/fr/power-local-llm/openqodex-review)",
            "Plateformes": "macOS, Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Contrôle vos changements sur votre machine avant le push"
          }
        ],
        "note": "Aucun n’a été testé face à Kodus."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Kodus est-il gratuit ?",
            "a": "L’édition Community s’auto-héberge gratuitement avec votre modèle. Les offres payantes ajoutent des fonctions comme les agents personnalisés et les dépôts liés."
          },
          {
            "q": "L’offre gratuite limite-t-elle le nombre de relectures ?",
            "a": "Selon la documentation, relectures et membres sont illimités dans toutes les offres. Au-delà de 2 000 fichiers à relire, la relecture est ignorée."
          },
          {
            "q": "Quel matériel pour le serveur ?",
            "a": "Le README indique une machine virtuelle avec au moins 2 cœurs, 8 Go de RAM et 60 Go de disque libre. Un modèle local demande sa propre capacité."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kodus convient aux équipes qui veulent des remarques dans leur forge Git et peuvent gérer un serveur à plusieurs services. Si le modèle doit rester privé, prévoyez la configuration par variables d’environnement et vérifiez les limites gratuites avant de vous engager."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://kodus.io) — site du projet",
          "[Pricing](https://kodus.io/pricing/) — offres et prix",
          "[README](https://github.com/kodustech/kodus-ai) — fonctions et prérequis",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — règle sur les réseaux privés",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — variables d’environnement",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — contenu des offres",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — signal et désactivation",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL et code Enterprise",
          "[Privacy policy](https://kodus.io/privacy-policy/) — société et données",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — version actuelle"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[PR-Agent](/fr/power-local-llm/pr-agent-review) — relecture IA communautaire des pull requests.",
          "[OpenQodex](/fr/power-local-llm/openqodex-review) — vérifier les changements avant le push.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Coding Assistants",
    "title": "Kodus: el formulario rechaza las direcciones locales",
    "seoTitle": "Kodus: el formulario rechaza las direcciones locales",
    "intro": "Kodus es un revisor de código con IA para pull requests, de Kodus LLC, con un núcleo AGPL-3.0. Puedes usar el servicio alojado o instalarlo en tu servidor con el modelo que elijas.",
    "metaDescription": "Análisis de Kodus: revisor de pull requests con IA y código abierto. Un modelo en red privada se configura en el servidor, no en la aplicación.",
    "twitterDescription": "Análisis de Kodus: revisor de pull requests con IA y código abierto. Un modelo en red privada se configura en el servidor, no en la aplicación.",
    "audience": "Desarrolladores y responsables de equipo que quieren revisión automática de pull requests y necesitan saber qué exige ejecutarla en su propio hardware.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus análisis",
      "revisión de código con ia autoalojada",
      "kodus ollama",
      "alternativa a coderabbit de código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Kodus revisa pull requests con un modelo que tú conectas, en su nube o en un servidor propio.** **Para usar un modelo de tu red hay que autoalojar y definirlo con variables de entorno, porque el formulario de la aplicación solo admite direcciones https públicas.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Kodus con un modelo local?",
        "answer": "Sí, en una instalación autoalojada. La documentación cita Ollama y vLLM mediante el proveedor compatible con OpenAI. La página de proveedores de IA rechaza localhost y las redes privadas, así que un punto de acceso local va en la configuración del servidor.",
        "bullets": [
          "Versión 2.2.30, publicada el 24 de diciembre de 2026.",
          "Autoalojar requiere Docker, 2 núcleos, 8 GB de RAM y 60 GB de disco.",
          "La edición Community es gratuita; Teams es un plan en la nube."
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
        "label": "Antes de instalar Kodus",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Kodus?",
        "anchor": "what-is-kodus"
      },
      {
        "label": "Cómo obtenerlo",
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
            "text": "Kodus es un revisor con IA que comenta pull requests y puede ejecutarse en tu servidor."
          },
          {
            "type": "plain-terms",
            "text": "Cuando alguien abre un cambio, un modelo de IA lo lee y deja comentarios."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.2.30 y los últimos commits son del 24 de diciembre de 2026, así que no hay aviso de abandono.",
          "Tú pones el modelo y pagas al proveedor, o ejecutas uno en tu hardware.",
          "Los límites de la versión gratuita autoalojada incluyen 10 reglas activas y 3 plugins por ejecución.",
          "Empresa: Kodus LLC, registrada en Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en la web, la documentación y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Kodus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Kodus",
        "content": "**Decide primero si el código y las llamadas al modelo deben quedarse en tu red.**",
        "items": [
          "Modelo local: según la [documentación](https://docs.kodus.io/en/how_to_use/byok/troubleshooting), el formulario exige una URL https pública. Para un punto de acceso privado, indica `API_LLM_PROVIDER=openai_compatible`, la URL base, el ID del modelo y una clave en `.env`; eso fija un modelo para toda la instancia.",
          "Prioridad: un modelo conectado en la aplicación sustituye al de `.env`, así que revisa ambos.",
          "Webhooks: la [guía de instalación](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) exige al menos una URL de webhook de Git que empiece por https://.",
          "Telemetría: una instancia propia envía [una señal anónima al día](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry). `KODUS_TELEMETRY_DISABLED=true` la desactiva.",
          "Licencia: el núcleo es AGPL-3.0, pero los archivos en carpetas `ee/` o con `.ee.` en el nombre tienen su propia [licencia Enterprise](https://github.com/kodustech/kodus-ai/blob/main/license.md)."
        ],
        "note": "Todo lo anterior procede de las páginas citadas en las fuentes."
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "¿Qué es Kodus?",
        "content": [
          "**Kodus es un servicio de revisión entre tu plataforma Git y un modelo de lenguaje.** El README cita GitHub, GitLab, Bitbucket, Azure DevOps y Forgejo.",
          "Su revisor, Kody, comenta los pull requests y sigue reglas escritas en lenguaje corriente. Una herramienta de línea de comandos puede revisar una copia de trabajo o una rama antes del push."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo obtenerlo",
        "content": [
          "**Elige el servicio alojado o instala el servidor con Docker Compose o Helm.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Autoalojado",
            "Detalles": "Edición Community gratuita ([guía](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm))"
          },
          {
            "Opción": "Nube",
            "Detalles": "Plan gratuito, o Teams con más funciones"
          },
          {
            "Opción": "CLI",
            "Detalles": "`npm install -g @kodus/cli`"
          },
          {
            "Opción": "Precio",
            "Detalles": "Gratis; Teams 10 $ por desarrollador al mes, 8 $ con pago anual ([precios](https://kodus.io/pricing/))"
          },
          {
            "Opción": "Web",
            "Detalles": "[kodus.io](https://kodus.io)"
          },
          {
            "Opción": "Código",
            "Detalles": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "Tu proveedor cobra aparte los tokens del modelo. Teams solo existe en la nube; Enterprise puede autoalojarse con una clave de licencia. Los precios en tu país pueden variar según impuestos locales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos proceden del README y la documentación; aquí no se ejecutó ninguno.**"
        ],
        "items": [
          "**Revisión de pull requests.** Comentarios con gravedad en cinco plataformas Git.",
          "**Reglas propias.** Reglas en lenguaje corriente, hasta 10 activas en el plan gratuito.",
          "**Elección de modelo.** OpenAI, Anthropic, Google y puntos compatibles con OpenAI o Anthropic, con modelo de respaldo.",
          "**Línea de comandos.** `kodus review` para cambios locales y CI, conectado a Kodus Cloud o a tu instancia.",
          "**Seguimiento.** Las sugerencias sin aplicar de pull requests cerrados se pueden seguir."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la documentación, una instalación propia con un modelo local ejecuta la revisión en tus máquinas. Aun así envía una señal diaria, se comunica con tu plataforma Git y usa los servicios externos opcionales que configures.** La empresa afirma que no entrena modelos con tu código.",
          "Con un modelo comercial, el diff y el contexto necesario van a ese proveedor, según tu contrato con él. En Kodus Cloud, Kodus también trata tus datos; sus condiciones mencionan el tratamiento en Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones de la empresa; PromptQuorum no ha inspeccionado el tráfico ni el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[PR-Agent](/es/power-local-llm/pr-agent-review)",
            "Plataformas": "Linux, self-hosted",
            "Licencia": "MIT",
            "Diferencia principal": "Herramienta comunitaria; GitHub Action, CLI o servidor"
          },
          {
            "Herramienta": "[OpenQodex](/es/power-local-llm/openqodex-review)",
            "Plataformas": "macOS, Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Revisa tu cambio en tu propio equipo antes del push"
          }
        ],
        "note": "Ninguna se probó frente a Kodus."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Kodus?",
            "a": "La edición Community se autoaloja gratis con tu propio modelo. Los planes de pago añaden funciones como agentes personalizados y repositorios vinculados."
          },
          {
            "q": "¿El plan gratuito limita las revisiones?",
            "a": "Según la documentación, revisiones y miembros son ilimitados en todos los planes. Con más de 2.000 archivos revisables, la revisión se omite."
          },
          {
            "q": "¿Qué hardware necesita el servidor?",
            "a": "El README indica una máquina virtual con al menos 2 núcleos, 8 GB de RAM y 60 GB de disco libre. Un modelo local necesita su propia capacidad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Kodus encaja en equipos que quieren comentarios dentro de su plataforma Git y pueden mantener un servidor de varios servicios. Si el modelo debe ser privado, cuenta con la configuración por variables de entorno y revisa los límites gratuitos antes de decidir."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Website](https://kodus.io) — sitio del proyecto",
          "[Pricing](https://kodus.io/pricing/) — planes y precios",
          "[README](https://github.com/kodustech/kodus-ai) — funciones y requisitos",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — regla de redes privadas",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — variables de entorno",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — qué incluye cada plan",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — señal y desactivación",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL y código Enterprise",
          "[Privacy policy](https://kodus.io/privacy-policy/) — empresa y datos",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — versión actual"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[PR-Agent](/es/power-local-llm/pr-agent-review) — revisión con IA comunitaria de pull requests.",
          "[OpenQodex](/es/power-local-llm/openqodex-review) — revisar cambios antes del push.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Coding Assistants",
    "title": "Kodus: o formulário do app recusa endereços locais",
    "seoTitle": "Kodus: o formulário do app recusa endereços locais",
    "intro": "O Kodus é um revisor de código com IA para pull requests, da Kodus LLC, com núcleo sob AGPL-3.0. Você pode usar o serviço hospedado ou instalar no seu servidor com o modelo que escolher.",
    "metaDescription": "Análise do Kodus: revisor de pull requests com IA e código aberto. Um modelo em rede privada é definido no servidor, e não dentro do aplicativo.",
    "twitterDescription": "Análise do Kodus: revisor de pull requests com IA e código aberto. Um modelo em rede privada é definido no servidor, e não dentro do aplicativo.",
    "audience": "Desenvolvedores e líderes de equipe que querem revisão automática de pull requests e precisam saber o que é preciso para rodar no próprio hardware.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus análise",
      "revisão de código com ia auto-hospedada",
      "kodus ollama",
      "alternativa open source ao coderabbit"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**O Kodus revisa pull requests com um modelo que você conecta, na nuvem dele ou em um servidor seu.** **Para usar um modelo da sua rede é preciso auto-hospedar e defini-lo em variáveis de ambiente, porque o formulário do aplicativo só aceita endereços https públicos.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Kodus funciona com um modelo local?",
        "answer": "Sim, em uma instalação própria. A documentação cita Ollama e vLLM pelo provedor compatível com a OpenAI. A página de provedores de IA recusa localhost e endereços de rede privada, então um endpoint local vai nas configurações do servidor.",
        "bullets": [
          "Versão 2.2.30, publicada em 24 de dezembro de 2026.",
          "A auto-hospedagem pede Docker, 2 núcleos, 8 GB de RAM e 60 GB de disco.",
          "A edição Community é gratuita; o Teams é um plano em nuvem."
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
        "label": "Antes de instalar o Kodus",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Kodus?",
        "anchor": "what-is-kodus"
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
            "text": "O Kodus é um revisor com IA que comenta pull requests e pode rodar no seu servidor."
          },
          {
            "type": "plain-terms",
            "text": "Quando alguém abre uma alteração, um modelo de IA lê e deixa comentários."
          }
        ],
        "items": [
          "Manutenção: a versão 2.2.30 e os últimos commits são de 24 de dezembro de 2026, então não há aviso de abandono.",
          "Você traz o modelo e paga o provedor, ou roda um no seu hardware.",
          "Os limites da versão gratuita auto-hospedada incluem 10 regras ativas e 3 plugins por execução.",
          "Empresa: Kodus LLC, registrada em Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, na documentação e no repositório, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Kodus."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Kodus",
        "content": "**Decida primeiro se o código e as chamadas ao modelo precisam ficar na sua rede.**",
        "items": [
          "Modelo local: segundo a [documentação](https://docs.kodus.io/en/how_to_use/byok/troubleshooting), o formulário exige uma URL https pública. Para um endpoint privado, informe `API_LLM_PROVIDER=openai_compatible`, a URL base, o ID do modelo e uma chave no `.env`; isso define um modelo para toda a instância.",
          "Prioridade: um modelo conectado no aplicativo substitui o do `.env`, então confira os dois.",
          "Webhooks: o [guia de instalação](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) exige ao menos uma URL de webhook Git que comece com https://.",
          "Telemetria: uma instância própria envia [um sinal anônimo por dia](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry). `KODUS_TELEMETRY_DISABLED=true` desliga.",
          "Licença: o núcleo é AGPL-3.0, mas arquivos em pastas `ee/` ou com `.ee.` no nome têm a própria [licença Enterprise](https://github.com/kodustech/kodus-ai/blob/main/license.md)."
        ],
        "note": "Tudo acima vem das páginas listadas nas fontes."
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "O que é o Kodus?",
        "content": [
          "**O Kodus é um serviço de revisão entre a sua plataforma Git e um modelo de linguagem.** O README cita GitHub, GitLab, Bitbucket, Azure DevOps e Forgejo.",
          "O revisor, chamado Kody, comenta pull requests e segue regras escritas em linguagem comum. Uma ferramenta de linha de comando revisa a cópia de trabalho ou um branch antes do push."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**Escolha o serviço hospedado ou instale o servidor com Docker Compose ou Helm.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Auto-hospedado",
            "Detalhes": "Edição Community gratuita ([guia](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm))"
          },
          {
            "Opção": "Nuvem",
            "Detalhes": "Plano gratuito, ou Teams com mais recursos"
          },
          {
            "Opção": "CLI",
            "Detalhes": "`npm install -g @kodus/cli`"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Grátis; Teams US$ 10 por desenvolvedor ao mês, US$ 8 no anual ([preços](https://kodus.io/pricing/))"
          },
          {
            "Opção": "Site",
            "Detalhes": "[kodus.io](https://kodus.io)"
          },
          {
            "Opção": "Código",
            "Detalhes": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "Os tokens do modelo são cobrados à parte pelo seu provedor. O Teams existe só em nuvem; o Enterprise pode ser auto-hospedado com chave de licença. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes pontos vêm do README e da documentação; nenhum foi executado aqui.**"
        ],
        "items": [
          "**Revisão de pull requests.** Comentários com gravidade em cinco plataformas Git.",
          "**Regras próprias.** Regras em linguagem comum, até 10 ativas no plano gratuito.",
          "**Escolha do modelo.** OpenAI, Anthropic, Google e endpoints compatíveis com OpenAI ou Anthropic, com modelo reserva.",
          "**Linha de comando.** `kodus review` para alterações locais e CI, ligado ao Kodus Cloud ou à sua instância.",
          "**Acompanhamento.** Sugestões não aplicadas de pull requests fechados podem ser acompanhadas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a documentação, uma instalação própria com modelo local roda a revisão nas suas máquinas. Ela ainda envia um sinal diário, conversa com a plataforma Git e usa os serviços externos opcionais que você configurar.** A empresa afirma que não treina modelos com o seu código.",
          "Com um modelo comercial, o diff e o contexto necessário vão para esse provedor, conforme o seu contrato com ele. No Kodus Cloud, a Kodus também trata seus dados; os termos mencionam processamento nos Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações da empresa; a PromptQuorum não inspecionou o tráfego nem o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[PR-Agent](/pt/power-local-llm/pr-agent-review)",
            "Plataformas": "Linux, self-hosted",
            "Licença": "MIT",
            "Principal diferença": "Ferramenta comunitária; GitHub Action, CLI ou servidor"
          },
          {
            "Ferramenta": "[OpenQodex](/pt/power-local-llm/openqodex-review)",
            "Plataformas": "macOS, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Confere a alteração na sua máquina antes do push"
          }
        ],
        "note": "Nenhuma foi testada contra o Kodus."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Kodus é gratuito?",
            "a": "A edição Community pode ser auto-hospedada de graça com o seu modelo. Os planos pagos acrescentam recursos como agentes personalizados e repositórios vinculados."
          },
          {
            "q": "O plano gratuito limita as revisões?",
            "a": "Segundo a documentação, revisões e membros são ilimitados em todos os planos. Acima de 2.000 arquivos revisáveis, a revisão é pulada."
          },
          {
            "q": "Que hardware o servidor precisa?",
            "a": "O README indica uma máquina virtual com ao menos 2 núcleos, 8 GB de RAM e 60 GB de disco livre. Um modelo local precisa de capacidade própria."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Kodus serve a equipes que querem comentários dentro da plataforma Git e conseguem manter um servidor com vários serviços. Se o modelo precisa ser privado, conte com a configuração por variáveis de ambiente e confira os limites gratuitos antes de decidir."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Website](https://kodus.io) — site do projeto",
          "[Pricing](https://kodus.io/pricing/) — planos e preços",
          "[README](https://github.com/kodustech/kodus-ai) — recursos e requisitos",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — regra de redes privadas",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — variáveis de ambiente",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — o que cada plano libera",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — sinal e desativação",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL e código Enterprise",
          "[Privacy policy](https://kodus.io/privacy-policy/) — empresa e dados",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — versão atual"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[PR-Agent](/pt/power-local-llm/pr-agent-review) — revisão com IA comunitária para pull requests.",
          "[OpenQodex](/pt/power-local-llm/openqodex-review) — conferir alterações antes do push.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Coding Assistants",
    "title": "Kodus：アプリ内設定はローカル接続先を受け付けない",
    "seoTitle": "Kodus：アプリ内設定はローカル接続先を受け付けない",
    "intro": "KodusはKodus LLCのプルリクエスト向けAIコードレビューツールで、中核部分はAGPL-3.0です。ホスト版を使うことも、自分のサーバーで好きなモデルと動かすこともできます。",
    "metaDescription": "Kodusレビュー：プルリクエスト向けのオープンソースAIレビュー。プライベートネットワーク上のモデルは画面ではなくサーバーの環境変数で設定します。",
    "twitterDescription": "Kodusレビュー：プルリクエスト向けのオープンソースAIレビュー。プライベートネットワーク上のモデルは画面ではなくサーバーの環境変数で設定します。",
    "audience": "プルリクエストのレビューを自動化したく、自分の機材で動かすために何が必要かを知りたい開発者やチームリーダー向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus レビュー",
      "aiコードレビュー セルフホスト",
      "kodus ollama",
      "coderabbit 代替 オープンソース"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Kodusは、接続したモデルでプルリクエストをレビューします。提供元のクラウドでも自分のサーバーでも使えます。** **自分のネットワーク内のモデルを使うには、自前で運用して環境変数に設定する必要があります。アプリ内の入力欄は公開されたhttpsアドレスしか受け付けないためです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Kodusはローカルモデルで動きますか？",
        "answer": "自前で運用する場合は動きます。資料はOpenAI互換プロバイダー経由のOllamaとvLLMを挙げています。AIプロバイダー画面はlocalhostやプライベートアドレスを拒否するため、ローカルの接続先はサーバー設定に書きます。",
        "bullets": [
          "バージョン2.2.30、2026年12月24日公開。",
          "自前運用にはDocker、CPU 2コア、RAM 8GB、ディスク60GBが必要です。",
          "Community版は無料で、Teamsはクラウド専用プランです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Kodusをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Kodusとは",
        "anchor": "what-is-kodus"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "資料で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合・代替ツール",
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
            "text": "Kodusはプルリクエストにコメントし、自分のサーバーでも動くAIレビューツールです。"
          },
          {
            "type": "plain-terms",
            "text": "開発者が変更を出すと、AIモデルが読んで指摘を残します。"
          }
        ],
        "items": [
          "保守状況：バージョン2.2.30と最新コミットは2026年12月24日付で、放置の警告は当てはまりません。",
          "モデルは自分で用意し、提供元に直接支払うか、自分の機材で動かします。",
          "無料の自前運用版には、有効なレビュールール10件、1回あたりプラグイン3個などの上限があります。",
          "提供元：Kodus LLC（デラウェア州登録）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に確認した公式サイト、ドキュメント、リポジトリに基づきます。PromptQuorumはKodusをインストールも試用もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kodusをインストールする前に",
        "content": "**まず、コードとモデル呼び出しを自社ネットワーク内に留める必要があるかを決めてください。**",
        "items": [
          "ローカルモデル：[ドキュメント](https://docs.kodus.io/en/how_to_use/byok/troubleshooting)によると、アプリ内の入力欄には公開httpsのURLが必要です。非公開の接続先は、`.env`に`API_LLM_PROVIDER=openai_compatible`、ベースURL、モデルID、キーを設定します。この方法ではインスタンス全体で1モデルです。",
          "優先順位：アプリ内で接続したモデルは`.env`の設定より優先されるため、両方を確認してください。",
          "Webhook：[インストール手順](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm)では、https://で始まるGitのWebhook URLが最低1つ必要です。",
          "テレメトリー：自前運用のインスタンスは[1日1回の匿名通信](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry)を送ります。`KODUS_TELEMETRY_DISABLED=true`で停止できます。",
          "ライセンス：中核はAGPL-3.0ですが、`ee/`フォルダーや名前に`.ee.`を含むファイルは独自の[Enterpriseライセンス](https://github.com/kodustech/kodus-ai/blob/main/license.md)です。"
        ],
        "note": "上記はすべて出典に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "Kodusとは",
        "content": [
          "**Kodusは、Gitホスティングと言語モデルの間に置くレビューサービスです。** READMEはGitHub、GitLab、Bitbucket、Azure DevOps、Forgejoを挙げています。",
          "レビュー担当のKodyがプルリクエストにコメントし、普通の文章で書いたルールに従います。CLIを使えば、push前に作業ツリーやブランチをレビューできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**ホスト版を選ぶか、Docker ComposeまたはHelmでサーバーを導入します。**"
        ],
        "columns": [
          "項目",
          "詳細"
        ],
        "rows": [
          {
            "項目": "自前運用",
            "詳細": "無料のCommunity版（[手順](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm)）"
          },
          {
            "項目": "クラウド",
            "詳細": "無料プラン、または機能を増やすTeams"
          },
          {
            "項目": "CLI",
            "詳細": "`npm install -g @kodus/cli`"
          },
          {
            "項目": "価格",
            "詳細": "無料。Teamsは開発者1人月10ドル、年払いは8ドル（[料金](https://kodus.io/pricing/)）"
          },
          {
            "項目": "公式サイト",
            "詳細": "[kodus.io](https://kodus.io)"
          },
          {
            "項目": "ソース",
            "詳細": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "モデルのトークン料金は別途、提供元から請求されます。Teamsはクラウドのみで、Enterpriseはライセンスキーで自前運用できます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。[日本語版README](https://github.com/kodustech/kodus-ai/blob/main/README.ja.md)もあります。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できた機能",
        "content": [
          "**以下はREADMEとドキュメントの記載で、こちらでは実行していません。**"
        ],
        "items": [
          "**プルリクエストレビュー。** 5つのGitサービスで重要度付きのコメント。",
          "**独自ルール。** 普通の文章で書くルール。無料プランは有効10件まで。",
          "**モデル選択。** OpenAI、Anthropic、Google、OpenAI互換やAnthropic互換の接続先。予備モデルも指定可能。",
          "**コマンドライン。** `kodus review`でローカル変更やCIを確認。Kodus Cloudか自前のインスタンスに接続します。",
          "**課題の追跡。** 閉じたプルリクエストの未対応の提案を追えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ドキュメントによると、自前運用でローカルモデルを使う場合、レビューは自分の機器で動きます。それでも1日1回の通信、Gitサービスとのやり取り、設定した任意の外部サービスの利用はあります。** 提供元は、利用者のコードでモデルを学習しないとしています。",
          "商用モデルを使う場合、差分と必要な文脈は、利用者と提供元の契約のもとで送られます。Kodus CloudではKodusもデータを処理し、利用規約は米国での処理に触れています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の説明です。PromptQuorumは通信内容もコードも調べていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[PR-Agent](/ja/power-local-llm/pr-agent-review)",
            "対応環境": "Linux, self-hosted",
            "ライセンス": "MIT",
            "主な違い": "コミュニティ製。GitHub Action、CLI、サーバーで動作"
          },
          {
            "ツール": "[OpenQodex](/ja/power-local-llm/openqodex-review)",
            "対応環境": "macOS, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "push前に手元の機器で変更を確認"
          }
        ],
        "note": "いずれもKodusとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Kodusは無料ですか？",
            "a": "Community版は自分のモデルを使い無料で自前運用できます。有料プランはカスタムエージェントやリポジトリ連携などを追加します。"
          },
          {
            "q": "無料プランにレビュー回数の上限はありますか？",
            "a": "資料では、全プランでレビュー数とメンバー数は無制限です。対象ファイルが2,000を超えるレビューはスキップされます。"
          },
          {
            "q": "サーバーに必要な性能は？",
            "a": "READMEはCPU 2コア、RAM 8GB、空き60GB以上の仮想マシンを示しています。ローカルモデルには別に性能が必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Kodusは、Gitサービス上で指摘を受けたく、複数サービス構成のサーバーを運用できるチームに向きます。モデルを非公開に保つなら環境変数での設定を前提にし、導入前に無料プランの上限を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Website](https://kodus.io) — 公式サイト",
          "[Pricing](https://kodus.io/pricing/) — プランと料金",
          "[README](https://github.com/kodustech/kodus-ai) — 機能と要件",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — プライベート網の扱い",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — 環境変数",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — プランごとの機能",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — 通信内容と停止方法",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPLとEnterpriseコード",
          "[Privacy policy](https://kodus.io/privacy-policy/) — 会社情報とデータ処理",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — 現行版"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PR-Agent](/ja/power-local-llm/pr-agent-review) — コミュニティ製のPR向けAIレビュー。",
          "[OpenQodex](/ja/power-local-llm/openqodex-review) — push前に変更を確認。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "theme": "Coding Assistants",
    "title": "Kodus 评测：应用内的模型设置不接受本地内网地址",
    "seoTitle": "Kodus 评测：应用内的模型设置不接受本地内网地址",
    "intro": "Kodus 是 Kodus LLC 推出的拉取请求 AI 代码评审工具，核心部分采用 AGPL-3.0。可以使用托管服务，也可以在自己的服务器上搭配所选模型运行。",
    "metaDescription": "Kodus 评测：开源 AI 拉取请求评审工具。私有网络中的模型须在服务器环境变量中配置，不能在应用界面里填写。安装前请先了解免费版的限制与遥测。",
    "twitterDescription": "Kodus 评测：开源 AI 拉取请求评审工具。私有网络中的模型须在服务器环境变量中配置，不能在应用界面里填写。安装前请先了解免费版的限制与遥测。",
    "audience": "希望自动评审拉取请求、并想知道在自有硬件上运行需要什么条件的开发者和团队负责人。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus 评测",
      "自托管 ai 代码评审",
      "kodus ollama",
      "coderabbit 开源替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Kodus 使用你接入的模型评审拉取请求，可用其云服务，也可部署在自己的服务器上。** **要使用自有网络中的模型，必须自托管并在环境变量中设置，因为应用内表单只接受公网 https 地址。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Kodus 能用本地模型吗？",
        "answer": "自托管时可以。文档列出可通过 OpenAI 兼容提供方接入 Ollama 和 vLLM。AI 提供方页面会拒绝 localhost 和内网地址，因此本地接口要写在服务器配置里。",
        "bullets": [
          "版本 2.2.30，2026年12月24日发布。",
          "自托管需要 Docker、2 个 CPU 核心、8 GB 内存和 60 GB 磁盘。",
          "Community 版免费；Teams 是云端套餐。"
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
        "label": "安装 Kodus 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Kodus 是什么？",
        "anchor": "what-is-kodus"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料确认的功能",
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
            "text": "Kodus 是会在拉取请求上写评论、并可部署在自有服务器的 AI 评审工具。"
          },
          {
            "type": "plain-terms",
            "text": "开发者提交改动后，AI 模型阅读并给出意见。"
          }
        ],
        "items": [
          "维护情况：版本 2.2.30 和最新提交均为 2026年12月24日，不适用停更警告。",
          "模型由你提供并直接向服务商付费，或在自己的硬件上运行。",
          "免费自托管版的限制包括最多 10 条启用的评审规则、每次最多 3 个插件。",
          "开发方：Kodus LLC，注册于特拉华州。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 2026年12月25日查阅的官网、文档和代码仓库。PromptQuorum 未安装或测试 Kodus。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Kodus 之前",
        "content": "**先确定代码和模型调用是否必须留在自己的网络内。**",
        "items": [
          "本地模型：据[文档](https://docs.kodus.io/en/how_to_use/byok/troubleshooting)，应用内表单要求公网 https 地址。若接口在内网，请在 `.env` 中设置 `API_LLM_PROVIDER=openai_compatible`、基础地址、模型 ID 和密钥；这样整个实例只用一个模型。",
          "优先级：在应用内连接的模型会覆盖 `.env` 中的设置，两处都要检查。",
          "Webhook：[安装指南](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm)要求至少一个以 https:// 开头的 Git webhook 地址。",
          "遥测：自托管实例[每天发送一次匿名心跳](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry)。设置 `KODUS_TELEMETRY_DISABLED=true` 可关闭。",
          "许可：核心为 AGPL-3.0，但 `ee/` 目录中或文件名含 `.ee.` 的文件适用单独的[企业许可](https://github.com/kodustech/kodus-ai/blob/main/license.md)。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "Kodus 是什么？",
        "content": [
          "**Kodus 是位于 Git 平台和语言模型之间的评审服务。** README 列出 GitHub、GitLab、Bitbucket、Azure DevOps 和 Forgejo。",
          "评审助手 Kody 在拉取请求上评论，并遵循你用日常语言写的规则。命令行工具可在 push 之前评审工作区或分支。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**选择托管服务，或用 Docker Compose 或 Helm 安装服务器。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "自托管",
            "说明": "免费的 Community 版（[指南](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm)）"
          },
          {
            "项目": "云端",
            "说明": "免费套餐，或功能更多的 Teams"
          },
          {
            "项目": "CLI",
            "说明": "`npm install -g @kodus/cli`"
          },
          {
            "项目": "价格",
            "说明": "免费；Teams 每位开发者每月 10 美元，年付 8 美元（[价格](https://kodus.io/pricing/)）"
          },
          {
            "项目": "官网",
            "说明": "[kodus.io](https://kodus.io)"
          },
          {
            "项目": "源码",
            "说明": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "模型的 token 费用由服务商另行收取。Teams 仅提供云端版；Enterprise 可凭许可密钥自托管。另有[中文版 README](https://github.com/kodustech/kodus-ai/blob/main/README.zh-CN.md)。"
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**以下内容来自 README 和文档，本站未实际运行。**"
        ],
        "items": [
          "**拉取请求评审。** 在五个 Git 平台上给出带严重级别的评论。",
          "**自定义规则。** 用日常语言编写，免费版最多启用 10 条。",
          "**模型选择。** OpenAI、Anthropic、Google，以及 OpenAI 或 Anthropic 兼容接口，可设备用模型。",
          "**命令行。** `kodus review` 检查本地改动和 CI，连接 Kodus Cloud 或自有实例。",
          "**问题跟踪。** 已关闭拉取请求中未落实的建议可继续跟踪。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据文档，自托管并使用本地模型时，评审在你自己的机器上运行；但仍会发送每日心跳、与 Git 平台通信，并使用你配置的可选外部服务。** 开发方称不会用你的代码训练模型。",
          "使用商业模型时，diff 和必要上下文会按你与该服务商的协议发送给它。使用 Kodus Cloud 时 Kodus 也会处理数据，其条款提到在美国处理。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说法；PromptQuorum 未检查网络流量或代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[PR-Agent](/zh/power-local-llm/pr-agent-review)",
            "平台": "Linux, self-hosted",
            "许可证": "MIT",
            "主要区别": "社区维护的工具，可作 GitHub Action、CLI 或服务器"
          },
          {
            "工具": "[OpenQodex](/zh/power-local-llm/openqodex-review)",
            "平台": "macOS, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "在 push 之前于本机检查改动"
          }
        ],
        "note": "两者均未与 Kodus 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Kodus 免费吗？",
            "a": "Community 版可用自己的模型免费自托管。付费套餐增加自定义代理、关联仓库等功能。"
          },
          {
            "q": "免费套餐限制评审次数吗？",
            "a": "文档称所有套餐的评审次数和成员数都不限。可评审文件超过 2,000 个时会跳过该次评审。"
          },
          {
            "q": "服务器需要什么配置？",
            "a": "README 给出的要求是至少 2 个 CPU 核心、8 GB 内存和 60 GB 可用磁盘的虚拟机。本地模型还需另外的算力。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Kodus 适合希望在 Git 平台内收到意见、并能运维多服务服务器的团队。若模型必须保持私有，请按环境变量方式部署，并在投入前核对免费版限制。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Website](https://kodus.io) — 项目官网",
          "[Pricing](https://kodus.io/pricing/) — 套餐与价格",
          "[README](https://github.com/kodustech/kodus-ai) — 功能与要求",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — 内网地址规则",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — 环境变量",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — 各套餐功能",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — 心跳内容与关闭",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL 与企业代码",
          "[Privacy policy](https://kodus.io/privacy-policy/) — 公司与数据处理",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — 当前版本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PR-Agent](/zh/power-local-llm/pr-agent-review) — 社区维护的拉取请求 AI 评审。",
          "[OpenQodex](/zh/power-local-llm/openqodex-review) — push 之前检查改动。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    "theme": "Coding Assistants",
    "title": "Kodus: نموذج الإعداد في التطبيق يرفض العناوين المحلية",
    "seoTitle": "Kodus: نموذج الإعداد في التطبيق يرفض العناوين المحلية",
    "intro": "Kodus أداة من Kodus LLC لمراجعة طلبات السحب بالذكاء الاصطناعي، ونواتها برخصة AGPL-3.0. يمكنك استخدام الخدمة المستضافة أو تشغيلها على خادمك مع النموذج الذي تختاره.",
    "metaDescription": "مراجعة Kodus: مراجع طلبات السحب مفتوح المصدر. النموذج على شبكة خاصة يُضبط في ملف الخادم لا داخل التطبيق، فتحقق من ذلك قبل التثبيت.",
    "twitterDescription": "مراجعة Kodus: مراجع طلبات السحب مفتوح المصدر. النموذج على شبكة خاصة يُضبط في ملف الخادم لا داخل التطبيق، فتحقق من ذلك قبل التثبيت.",
    "audience": "المطورون وقادة الفرق الذين يريدون مراجعة آلية لطلبات السحب ويحتاجون إلى معرفة ما يلزم لتشغيلها على أجهزتهم.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "مراجعة kodus",
      "مراجعة الشيفرة بالذكاء الاصطناعي باستضافة ذاتية",
      "kodus ollama",
      "بديل coderabbit مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**يراجع Kodus طلبات السحب بنموذج تربطه أنت، في سحابته أو على خادم تديره.** **ولاستخدام نموذج داخل شبكتك يلزم أن تستضيفه بنفسك وتضبطه بمتغيرات البيئة، لأن نموذج الإدخال في التطبيق لا يقبل إلا عناوين https عامة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Kodus مع نموذج محلي؟",
        "answer": "نعم، عند الاستضافة الذاتية. تذكر الوثائق Ollama وvLLM عبر المزوّد المتوافق مع OpenAI. وترفض صفحة مزوّدي الذكاء الاصطناعي localhost وعناوين الشبكات الخاصة، لذا يُكتب العنوان المحلي في إعدادات الخادم.",
        "bullets": [
          "الإصدار 2.2.30، نُشر في 24 ديسمبر 2026.",
          "تتطلب الاستضافة الذاتية Docker ونواتين و8 GB من الذاكرة و60 GB من القرص.",
          "إصدار Community مجاني، وخطة Teams سحابية."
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
        "label": "قبل تثبيت Kodus",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Kodus؟",
        "anchor": "what-is-kodus"
      },
      {
        "label": "الحصول عليه",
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
            "text": "Kodus مراجع بالذكاء الاصطناعي يعلّق على طلبات السحب ويمكن تشغيله على خادمك."
          },
          {
            "type": "plain-terms",
            "text": "حين يفتح مطوّر تغييرًا، يقرؤه نموذج ذكاء اصطناعي ويترك ملاحظات."
          }
        ],
        "items": [
          "الصيانة: الإصدار 2.2.30 وأحدث التعديلات بتاريخ 24 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "تأتي أنت بالنموذج وتدفع لمزوّده، أو تشغّل نموذجًا على أجهزتك.",
          "من حدود النسخة المجانية المستضافة ذاتيًا 10 قواعد مراجعة مفعّلة و3 إضافات في كل تشغيل.",
          "الشركة: Kodus LLC المسجلة في ديلاوير."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على الموقع والوثائق والمستودع كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Kodus ولم تختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Kodus",
        "content": "**حدّد أولًا هل يجب أن تبقى الشيفرة واستدعاءات النموذج داخل شبكتك.**",
        "items": [
          "النموذج المحلي: تقول [الوثائق](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) إن نموذج الإدخال يتطلب عنوان https عامًا. للعنوان الخاص اضبط في `.env` القيمة `API_LLM_PROVIDER=openai_compatible` والعنوان الأساسي ومعرّف النموذج ومفتاحًا، فيُعتمد نموذج واحد للنظام كله.",
          "الأولوية: النموذج المربوط داخل التطبيق يتقدّم على المضبوط في `.env`، فراجع الموضعين.",
          "الويب هوك: يشترط [دليل التثبيت](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) عنوان ويب هوك واحدًا على الأقل يبدأ بـ https://.",
          "القياس عن بُعد: ترسل النسخة المستضافة ذاتيًا [إشارة مجهولة مرة يوميًا](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry). ويوقفها `KODUS_TELEMETRY_DISABLED=true`.",
          "الترخيص: النواة برخصة AGPL-3.0، أما الملفات في مجلدات `ee/` أو التي يحوي اسمها `.ee.` فلها [رخصة Enterprise](https://github.com/kodustech/kodus-ai/blob/main/license.md) خاصة."
        ],
        "note": "كل ما سبق مأخوذ من الصفحات المذكورة في المصادر."
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "ما هو Kodus؟",
        "content": [
          "**Kodus خدمة مراجعة تقع بين منصة Git لديك ونموذج لغوي.** ويذكر ملف README منصات GitHub وGitLab وBitbucket وAzure DevOps وForgejo.",
          "يعلّق المراجع Kody على طلبات السحب ويتبع قواعد تكتبها بلغة عادية. وتستطيع أداة سطر الأوامر مراجعة نسخة العمل أو فرع قبل الدفع."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "الحصول عليه",
        "content": [
          "**اختر الخدمة المستضافة أو ثبّت الخادم عبر Docker Compose أو Helm.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "استضافة ذاتية",
            "التفاصيل": "إصدار Community المجاني ([الدليل](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm))"
          },
          {
            "الخيار": "السحابة",
            "التفاصيل": "خطة مجانية، أو Teams بميزات أكثر"
          },
          {
            "الخيار": "CLI",
            "التفاصيل": "`npm install -g @kodus/cli`"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "مجاني؛ وخطة Teams بـ 10 دولارات للمطور شهريًا أو 8 عند الدفع سنويًا ([الأسعار](https://kodus.io/pricing/))"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[kodus.io](https://kodus.io)"
          },
          {
            "الخيار": "المصدر",
            "التفاصيل": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "يحاسبك مزوّد النموذج على الرموز بشكل منفصل. خطة Teams سحابية فقط، ويمكن استضافة Enterprise ذاتيًا بمفتاح ترخيص."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه النقاط من README والوثائق، ولم يُشغَّل أي منها هنا.**"
        ],
        "items": [
          "**مراجعة طلبات السحب.** تعليقات مصنّفة حسب الخطورة على خمس منصات Git.",
          "**قواعدك.** قواعد بلغة عادية، وحتى 10 مفعّلة في الخطة المجانية.",
          "**اختيار النموذج.** OpenAI وAnthropic وGoogle وعناوين متوافقة مع OpenAI أو Anthropic، مع نموذج احتياطي.",
          "**سطر الأوامر.** `kodus review` للتغييرات المحلية وCI، متصلًا بـ Kodus Cloud أو بنظامك.",
          "**المتابعة.** يمكن تتبّع الاقتراحات غير المنفّذة من طلبات السحب المغلقة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق الوثائق، تجري المراجعة على أجهزتك عند الاستضافة الذاتية مع نموذج محلي، مع بقاء الإشارة اليومية والاتصال بمنصة Git وأي خدمات خارجية اختيارية تضبطها.** وتقول الشركة إنها لا تدرّب نماذج على شيفرتك.",
          "مع نموذج تجاري يُرسل الفرق والسياق اللازم إلى ذلك المزوّد وفق عقدك معه. وفي Kodus Cloud تعالج Kodus بياناتك أيضًا، وتشير شروطها إلى المعالجة في الولايات المتحدة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال الشركة؛ ولم تفحص PromptQuorum حركة الشبكة ولا الشيفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[PR-Agent](/ar/power-local-llm/pr-agent-review)",
            "المنصات": "Linux, self-hosted",
            "الترخيص": "MIT",
            "الفرق الأساسي": "أداة يصونها المجتمع؛ GitHub Action أو CLI أو خادم"
          },
          {
            "الأداة": "[OpenQodex](/ar/power-local-llm/openqodex-review)",
            "المنصات": "macOS, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "تفحص تغييرك على جهازك قبل الدفع"
          }
        ],
        "note": "لم يُختبر أي منهما في مقابل Kodus."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Kodus مجاني؟",
            "a": "يمكن استضافة إصدار Community مجانًا بنموذجك. وتضيف الخطط المدفوعة ميزات مثل الوكلاء المخصصين والمستودعات المرتبطة."
          },
          {
            "q": "هل تقيّد الخطة المجانية عدد المراجعات؟",
            "a": "تقول الوثائق إن المراجعات والأعضاء بلا حد في كل الخطط. وتُتخطى المراجعة إذا زادت الملفات القابلة للمراجعة على 2000."
          },
          {
            "q": "ما العتاد الذي يحتاجه الخادم؟",
            "a": "يذكر README جهازًا افتراضيًا بنواتين على الأقل و8 GB من الذاكرة و60 GB من القرص الحر. ويحتاج النموذج المحلي إلى قدرة إضافية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Kodus الفرق التي تريد الملاحظات داخل منصة Git وتستطيع تشغيل خادم متعدد الخدمات. وإذا وجب أن يبقى النموذج خاصًا فخطط للإعداد بمتغيرات البيئة، وراجع حدود الخطة المجانية قبل الالتزام."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Website](https://kodus.io) — موقع المشروع",
          "[Pricing](https://kodus.io/pricing/) — الخطط والأسعار",
          "[README](https://github.com/kodustech/kodus-ai) — الميزات والمتطلبات",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — قاعدة الشبكات الخاصة",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — متغيرات البيئة",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — محتوى كل خطة",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — الإشارة وإيقافها",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL وشيفرة Enterprise",
          "[Privacy policy](https://kodus.io/privacy-policy/) — الشركة ومعالجة البيانات",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — الإصدار الحالي"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[PR-Agent](/ar/power-local-llm/pr-agent-review) — مراجعة مجتمعية بالذكاء الاصطناعي لطلبات السحب.",
          "[OpenQodex](/ar/power-local-llm/openqodex-review) — فحص التغييرات قبل الدفع.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Coding Assistants",
    "title": "Kodus: 앱 안 설정은 로컬 모델 주소를 거부합니다",
    "seoTitle": "Kodus: 앱 안 설정은 로컬 모델 주소를 거부합니다",
    "intro": "Kodus는 Kodus LLC의 풀 리퀘스트용 AI 코드 리뷰 도구로, 핵심은 AGPL-3.0입니다. 호스팅 서비스를 쓰거나 원하는 모델과 함께 자체 서버에서 실행할 수 있습니다.",
    "metaDescription": "Kodus 리뷰: 오픈소스 AI 풀 리퀘스트 리뷰 도구. 사설망의 모델은 앱 화면이 아니라 서버 환경 변수로 설정해야 합니다. 설치 전에 제한도 확인하세요.",
    "twitterDescription": "Kodus 리뷰: 오픈소스 AI 풀 리퀘스트 리뷰 도구. 사설망의 모델은 앱 화면이 아니라 서버 환경 변수로 설정해야 합니다. 설치 전에 제한도 확인하세요.",
    "audience": "풀 리퀘스트 리뷰를 자동화하려 하며, 자체 장비에서 돌리려면 무엇이 필요한지 알아야 하는 개발자와 팀 리더를 위한 글입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kodus",
    "targetKeywords": [
      "kodus",
      "kodus 리뷰",
      "셀프호스팅 ai 코드 리뷰",
      "kodus ollama",
      "coderabbit 오픈소스 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux",
      "8 GB RAM"
    ],
    "leadAnswerBlock": "**Kodus는 연결한 모델로 풀 리퀘스트를 검토하며, 제공사 클라우드나 직접 운영하는 서버에서 쓸 수 있습니다.** **내부망의 모델을 쓰려면 직접 호스팅하고 환경 변수에 설정해야 합니다. 앱 안의 입력란은 공개 https 주소만 받기 때문입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Kodus는 로컬 모델로 동작합니까?",
        "answer": "자체 호스팅에서는 동작합니다. 문서는 OpenAI 호환 제공자를 통한 Ollama와 vLLM을 언급합니다. AI 제공자 화면은 localhost와 사설망 주소를 거부하므로 로컬 엔드포인트는 서버 설정에 넣습니다.",
        "bullets": [
          "버전 2.2.30, 2026년 12월 24일 공개.",
          "자체 호스팅에는 Docker, CPU 2코어, RAM 8GB, 디스크 60GB가 필요합니다.",
          "Community 판은 무료이며 Teams는 클라우드 요금제입니다."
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
        "label": "Kodus 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Kodus란?",
        "anchor": "what-is-kodus"
      },
      {
        "label": "다운로드 및 설치",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "Kodus는 풀 리퀘스트에 의견을 남기며 자체 서버에서도 실행할 수 있는 AI 리뷰 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "개발자가 변경을 올리면 AI 모델이 읽고 지적 사항을 남깁니다."
          }
        ],
        "items": [
          "유지 관리: 버전 2.2.30과 최신 커밋이 2026년 12월 24일이므로 방치 경고는 해당하지 않습니다.",
          "모델은 직접 준비해 제공사에 지불하거나 자체 장비에서 실행합니다.",
          "무료 자체 호스팅에는 활성 리뷰 규칙 10개, 실행당 플러그인 3개 등의 제한이 있습니다.",
          "제작사: 델라웨어에 등록된 Kodus LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 웹사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 Kodus를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kodus 설치 전에",
        "content": "**먼저 코드와 모델 호출이 내부망에 남아야 하는지 정하십시오.**",
        "items": [
          "로컬 모델: [문서](https://docs.kodus.io/en/how_to_use/byok/troubleshooting)에 따르면 앱 안 입력란에는 공개 https URL이 필요합니다. 비공개 엔드포인트는 `.env`에 `API_LLM_PROVIDER=openai_compatible`, 기본 URL, 모델 ID, 키를 넣습니다. 이 경우 인스턴스 전체가 모델 하나를 씁니다.",
          "우선순위: 앱에서 연결한 모델이 `.env` 설정보다 우선하므로 두 곳을 모두 확인하십시오.",
          "웹훅: [설치 안내](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm)는 https://로 시작하는 Git 웹훅 URL을 최소 하나 요구합니다.",
          "원격 측정: 자체 호스팅 인스턴스는 [하루 한 번 익명 신호](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry)를 보냅니다. `KODUS_TELEMETRY_DISABLED=true`로 끌 수 있습니다.",
          "라이선스: 핵심은 AGPL-3.0이지만 `ee/` 폴더의 파일이나 이름에 `.ee.`가 들어간 파일은 별도의 [Enterprise 라이선스](https://github.com/kodustech/kodus-ai/blob/main/license.md)를 따릅니다."
        ],
        "note": "위 내용은 모두 출처에 적은 페이지에서 가져왔습니다."
      },
      "overview": {
        "id": "what-is-kodus",
        "title": "Kodus란?",
        "content": [
          "**Kodus는 Git 호스팅과 언어 모델 사이에 놓이는 리뷰 서비스입니다.** README는 GitHub, GitLab, Bitbucket, Azure DevOps, Forgejo를 언급합니다.",
          "리뷰 담당 Kody가 풀 리퀘스트에 의견을 달고, 일상 언어로 쓴 규칙을 따릅니다. 명령줄 도구로는 push 전에 작업 트리나 브랜치를 검토할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "다운로드 및 설치",
        "content": [
          "**호스팅 서비스를 고르거나 Docker Compose 또는 Helm으로 서버를 설치합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "자체 호스팅",
            "내용": "무료 Community 판([안내](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm))"
          },
          {
            "항목": "클라우드",
            "내용": "무료 요금제 또는 기능이 더 많은 Teams"
          },
          {
            "항목": "CLI",
            "내용": "`npm install -g @kodus/cli`"
          },
          {
            "항목": "가격",
            "내용": "무료. Teams는 개발자 1명당 월 10달러, 연 결제는 8달러([요금](https://kodus.io/pricing/))"
          },
          {
            "항목": "웹사이트",
            "내용": "[kodus.io](https://kodus.io)"
          },
          {
            "항목": "소스",
            "내용": "[GitHub](https://github.com/kodustech/kodus-ai)"
          }
        ],
        "note": "모델 토큰 비용은 제공사가 별도로 청구합니다. Teams는 클라우드 전용이며, Enterprise는 라이선스 키로 자체 호스팅할 수 있습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인한 기능",
        "content": [
          "**아래는 README와 문서에 있는 내용이며 여기서 실행하지는 않았습니다.**"
        ],
        "items": [
          "**풀 리퀘스트 리뷰.** 다섯 개 Git 플랫폼에서 심각도가 표시된 의견.",
          "**자체 규칙.** 일상 언어로 쓰며 무료 요금제는 활성 10개까지.",
          "**모델 선택.** OpenAI, Anthropic, Google 및 OpenAI 또는 Anthropic 호환 엔드포인트, 대체 모델 지정 가능.",
          "**명령줄.** `kodus review`로 로컬 변경과 CI를 검토하며 Kodus Cloud나 자체 인스턴스에 연결합니다.",
          "**후속 관리.** 닫힌 풀 리퀘스트의 미반영 제안을 추적할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**문서에 따르면 자체 호스팅에 로컬 모델을 쓰면 리뷰가 자체 장비에서 실행됩니다. 다만 하루 한 번의 신호, Git 플랫폼과의 통신, 설정한 선택적 외부 서비스 사용은 남습니다.** 제작사는 사용자의 코드로 모델을 학습하지 않는다고 밝힙니다.",
          "상용 모델을 쓰면 diff와 필요한 문맥이 사용자와 제공사의 계약에 따라 전송됩니다. Kodus Cloud에서는 Kodus도 데이터를 처리하며, 약관은 미국에서의 처리를 언급합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사의 설명이며 PromptQuorum은 네트워크 트래픽이나 코드를 점검하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[PR-Agent](/ko/power-local-llm/pr-agent-review)",
            "플랫폼": "Linux, self-hosted",
            "라이선스": "MIT",
            "주요 차이": "커뮤니티 도구. GitHub Action, CLI, 서버로 실행"
          },
          {
            "도구": "[OpenQodex](/ko/power-local-llm/openqodex-review)",
            "플랫폼": "macOS, Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "push 전에 내 컴퓨터에서 변경을 검사"
          }
        ],
        "note": "두 도구 모두 Kodus와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Kodus는 무료입니까?",
            "a": "Community 판은 자체 모델로 무료 자체 호스팅이 가능합니다. 유료 요금제는 맞춤 에이전트, 연결 저장소 같은 기능을 더합니다."
          },
          {
            "q": "무료 요금제에 리뷰 횟수 제한이 있습니까?",
            "a": "문서에 따르면 모든 요금제에서 리뷰와 구성원 수는 무제한입니다. 검토 대상 파일이 2,000개를 넘으면 그 리뷰는 건너뜁니다."
          },
          {
            "q": "서버에는 어떤 사양이 필요합니까?",
            "a": "README는 CPU 2코어, RAM 8GB, 여유 디스크 60GB 이상의 가상 머신을 제시합니다. 로컬 모델에는 추가 성능이 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Kodus는 Git 플랫폼 안에서 지적을 받고 싶고 여러 서비스로 된 서버를 운영할 수 있는 팀에 맞습니다. 모델을 비공개로 유지해야 한다면 환경 변수 설정을 전제로 하고, 도입 전에 무료 요금제의 제한을 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Website](https://kodus.io) — 프로젝트 사이트",
          "[Pricing](https://kodus.io/pricing/) — 요금제와 가격",
          "[README](https://github.com/kodustech/kodus-ai) — 기능과 요구 사항",
          "[Local model FAQ](https://docs.kodus.io/en/how_to_use/byok/troubleshooting) — 사설망 규칙",
          "[Installation guide](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm) — 환경 변수",
          "[Plans and licenses](https://docs.kodus.io/en/how_to_use/pricing) — 요금제별 기능",
          "[Telemetry](https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry) — 신호 내용과 끄기",
          "[License](https://github.com/kodustech/kodus-ai/blob/main/license.md) — AGPL과 Enterprise 코드",
          "[Privacy policy](https://kodus.io/privacy-policy/) — 회사와 데이터 처리",
          "[Release 2.2.30](https://github.com/kodustech/kodus-ai/releases/tag/2.2.30) — 현재 버전"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PR-Agent](/ko/power-local-llm/pr-agent-review) — 커뮤니티가 관리하는 PR AI 리뷰.",
          "[OpenQodex](/ko/power-local-llm/openqodex-review) — push 전에 변경 검토.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
