// Usertour Review: self-hosted user onboarding, what needs a license, AI translation and MCP
// Slug: usertour-review
// Companion to: tooljet-review, budibase-review, nocobase-review (no onboarding tool is reviewed yet)
// Sources (all read 2026-12-25, no hands-on testing): usertour.io (home, pricing, terms), docs.usertour.io (self-hosting, env, MCP,
// business-enterprise), github.com/usertour/usertour (README, LICENSE, LICENSE.enterprise, release v0.9.10, AI and translation services, issue 241).
// Only US-dollar prices are vendor-billed cloud plans: de/fr/es/ja/pt/ko carry the canonical fallback note. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://www.usertour.io",
    "nugget": {
      "angle": "what still needs a paid license when self-hosted",
      "fact": "Self-hosted Community Edition is MIT and free, but removing Usertour branding, SSO, audit log and two-factor authentication need a Business or Enterprise license.",
      "sourceUrl": "https://docs.usertour.io/open-source/business-enterprise",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-en.webp",
    "title": "Usertour Self-Hosted: What Still Needs a Paid License",
    "seoTitle": "Usertour Self-Hosted: What Still Needs a License",
    "intro": "Usertour is an open-source platform for building product tours, checklists and surveys inside a web app, which you can use as a hosted service or run on your own server. This review is based on [usertour.io](https://www.usertour.io), the official documentation and the [repository](https://github.com/usertour/usertour), read on 25 December 2026. PromptQuorum has not installed or tested Usertour.",
    "metaDescription": "Self-hosted Usertour is free and MIT-licensed, but removing its branding or adding SSO needs a license. What the AI features send, and to whom.",
    "twitterDescription": "Self-hosted Usertour is free and MIT-licensed, but removing its branding or adding SSO needs a license. What the AI features send, and to whom.",
    "audience": "Product and engineering teams who want in-app onboarding on their own infrastructure and need to know what the free edition covers, how the AI features connect and what to secure first.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Usertour review",
    "targetKeywords": [
      "Usertour review",
      "usertour self hosted",
      "usertour license",
      "usertour pricing",
      "open source product tour",
      "usertour ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Usertour (version 0.9.10, released 25 December 2026) lets you build in-app onboarding and host it yourself.** **The free Community Edition keeps the Usertour branding: removing it, and adding SSO, audit log or two-factor login, needs a paid license.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Usertour use a local AI model?",
        "answer": "Possibly, but the documentation does not promise it. A self-hosted instance can point its AI translation at any OpenAI-compatible address; no local model server is named there, and we have not tested one.",
        "bullets": [
          "AI translation is off until a provider is configured.",
          "An MCP server lets coding assistants build and publish tours.",
          "The cloud version is a separate, hosted option."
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
        "label": "Before You Install Usertour",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Usertour?",
        "anchor": "what-is-usertour"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "AI Features and Local Models",
        "anchor": "local-ai"
      },
      {
        "label": "Pricing and License",
        "anchor": "pricing"
      },
      {
        "label": "Limits and Open Points",
        "anchor": "limits"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Related Tools",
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
            "text": "Usertour is a builder for the pop-ups, step-by-step guides and surveys that explain a web application to its users."
          },
          {
            "type": "plain-terms",
            "text": "You add a small script to your app, design the guidance in a visual editor and decide who sees it; the server can be Usertour’s or yours."
          }
        ],
        "items": [
          "Content types: flows (tours), checklists, launchers, banners, surveys and a resource center.",
          "License: Community code is MIT; enterprise code in the same repository has its own license.",
          "Maker: Usertour Inc., with terms governed by Colorado law.",
          "Activity: release 0.9.10 adds project deletion and local file storage for self-hosted installs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Product statements here come from Usertour’s own pages and source code. PromptQuorum has not run the software."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Usertour",
        "content": "**The quick Docker Compose setup is meant for trying it, not for production.**",
        "items": [
          "Production: the [self-hosting guide](https://docs.usertour.io/open-source/self-hosting/) advises separate Redis and PostgreSQL services plus the published Docker image.",
          "Secrets: the [compose file](https://github.com/usertour/usertour/blob/main/docker-compose.yml) sets the database password to \"postgres\" and [.env.example](https://github.com/usertour/usertour/blob/main/.env.example) sets JWT_SECRET=test. Change both.",
          "License line: code in enterprise directories may be used in production only with a subscription, per [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise).",
          "User report: an [open issue](https://github.com/usertour/usertour/issues/241) from November 2025 describes a flow not running on Safari 17.7.",
          "Alternative for a different job: if you need internal tools rather than onboarding, look at [ToolJet](/power-local-llm/tooljet-review)."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "What Is Usertour?",
        "content": [
          "**Usertour is a user-onboarding platform that competes with hosted services such as Appcues and Userflow, according to its README.** A visual builder creates the content, targeting rules pick the audience, and analytics show views and completion.",
          "It offers multiple environments such as staging and production, version history, custom themes, localization and integrations including webhooks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**You can sign up for the cloud or run version 0.9.10 with Docker.**",
        "columns": [
          "Option",
          "Link"
        ],
        "rows": [
          {
            "Option": "Cloud and website",
            "Link": "[usertour.io](https://www.usertour.io)"
          },
          {
            "Option": "Self-hosted",
            "Link": "[Docker guide](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "Option": "Source code",
            "Link": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "Option": "Privacy policy",
            "Link": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "Option": "Terms of Service",
            "Link": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "Self-hosting needs Docker and Docker Compose. The Compose file builds the app from source and serves it on port 8011."
      },
      "localAi": {
        "id": "local-ai",
        "title": "AI Features and Local Models",
        "content": "**There are two AI features, and both depend on a model you choose.**",
        "items": [
          "**AI translation.** Self-hosted instances set the provider in [environment variables](https://docs.usertour.io/open-source/env): Anthropic (the default, with a Claude model), an OpenAI-compatible base URL with an optional key, or AWS Bedrock. The text of your tours goes to that provider.",
          "**Local model route.** An OpenAI-compatible base URL could point at a server on your own hardware. The [source code](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts) requires it to support structured outputs.",
          "**MCP server (beta).** Assistants such as Claude Code, Cursor or Codex connect to the [MCP endpoint](https://docs.usertour.io/api-reference-v2/mcp) of your instance and can create and publish content. What the assistant sends to its own model is governed by that assistant.",
          "**On the cloud.** The [code](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts) allows AI translation on paid plans only."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing and License",
        "content": "**The Community Edition costs nothing to self-host, including in production.**",
        "columns": [
          "Plan",
          "Monthly price"
        ],
        "rows": [
          {
            "Plan": "Cloud Hobby",
            "Monthly price": "$0: 5,000 sessions, 1 member"
          },
          {
            "Plan": "Cloud Starter",
            "Monthly price": "$59: 50,000 sessions, 3 members"
          },
          {
            "Plan": "Cloud Growth",
            "Monthly price": "$119: 100,000 sessions, 10 members"
          },
          {
            "Plan": "Cloud Business",
            "Monthly price": "$249: 200,000 sessions, unlimited members"
          },
          {
            "Plan": "Self-hosted Community",
            "Monthly price": "$0, MIT license"
          },
          {
            "Plan": "Self-hosted Business / Enterprise",
            "Monthly price": "Price not published"
          }
        ],
        "note": "Cloud prices from the [pricing page](https://www.usertour.io/pricing), billed by Usertour in US dollars. Yearly billing is advertised with two months free."
      },
      "limits": {
        "id": "limits",
        "title": "Limits and Open Points",
        "items": [
          "**Hardware.** No server sizing is published.",
          "**Telemetry.** OpenTelemetry stays off until you set an endpoint; PostHog analytics keys are optional.",
          "**Self-hosted paid price.** We found no public figure.",
          "**AI quality.** Translation results with any model, local or not, are untested by us."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "Teams that want onboarding data on their own servers and can run Docker services.",
          "Products where a visible Usertour badge is acceptable on the free edition.",
          "Not for people who want a desktop app or a fully offline setup out of the box."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Related Tools",
        "itemHeadings": true,
        "columns": [
          "Tool",
          "What it does instead"
        ],
        "rows": [
          {
            "Tool": "[ToolJet](/power-local-llm/tooljet-review)",
            "What it does instead": "Builds internal tools; its docs name cloud AI only"
          },
          {
            "Tool": "[Budibase](/power-local-llm/budibase-review)",
            "What it does instead": "Builds internal apps and agents with OpenAI-compatible endpoints"
          },
          {
            "Tool": "[NocoBase](/power-local-llm/nocobase-review)",
            "What it does instead": "No-code business apps that can use Ollama"
          }
        ],
        "note": "Our directory has no other onboarding tool yet; these are self-hosted builders with a different job."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does a self-hosted install limit team members?",
            "a": "The current code skips the member limit outside cloud mode. An open user report from October 2026 on GitHub still describes an upgrade message when adding members. ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "Do end users count toward cloud pricing?",
            "a": "The pricing page lists end users as unlimited and meters sessions instead."
          },
          {
            "q": "Which web apps can use it?",
            "a": "The README says any app that runs in a browser, including multi-page sites."
          },
          {
            "q": "Is there a ready deployment besides Docker Compose?",
            "a": "The README and docs also point to Railway and Coolify deployments."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Choose Usertour if you want product tours under your own control and have someone to run the server. Stay with the cloud plan, or look elsewhere, if you cannot maintain PostgreSQL and Redis. Treat local-model translation as something to test, not as a documented feature."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Usertour repository](https://github.com/usertour/usertour) — README, licenses, compose file and source.",
          "[Release v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 25 December 2026.",
          "[Self-hosting guide](https://docs.usertour.io/open-source/self-hosting/) and [environment variables](https://docs.usertour.io/open-source/env).",
          "[Business and Enterprise licensing](https://docs.usertour.io/open-source/business-enterprise)",
          "[Pricing](https://www.usertour.io/pricing), [Terms](https://www.usertour.io/terms) — read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ToolJet Review](/power-local-llm/tooljet-review)",
          "[Budibase Review](/power-local-llm/budibase-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Usertour Self-Hosted: What Still Needs a Paid License",
      "description": "Self-hosted Usertour is free and MIT-licensed, but removing its branding or adding SSO needs a license. What the AI features send, and to whom.",
      "url": "https://www.promptquorum.com/power-local-llm/usertour-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Product teams evaluating a self-hosted user-onboarding platform"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Usertour"
        },
        {
          "@type": "Thing",
          "name": "User onboarding"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/usertour-review"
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
          "name": "Usertour Review",
          "item": "https://www.promptquorum.com/power-local-llm/usertour-review"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-de.webp",
    "title": "Usertour selbst hosten: Was eine Lizenz kostet",
    "seoTitle": "Usertour selbst hosten: Wofür es eine Lizenz braucht",
    "intro": "Usertour ist eine Open-Source-Plattform für Produkttouren, Checklisten und Umfragen in Web-Apps, nutzbar als gehosteter Dienst oder auf dem eigenen Server. Grundlage dieser Rezension sind [usertour.io](https://www.usertour.io), die offizielle Dokumentation und das [Repository](https://github.com/usertour/usertour), gelesen am 25. Dezember 2026. PromptQuorum hat Usertour weder installiert noch getestet.",
    "metaDescription": "Usertour selbst gehostet ist gratis (MIT), doch Branding entfernen oder SSO erfordert eine Lizenz. Was die KI-Funktionen senden und an wen sie senden.",
    "twitterDescription": "Usertour selbst gehostet ist gratis (MIT), doch Branding entfernen oder SSO erfordert eine Lizenz. Was die KI-Funktionen senden und an wen sie senden.",
    "audience": "Produkt- und Entwicklungsteams, die Onboarding auf eigener Infrastruktur wollen und wissen müssen, was die kostenlose Edition abdeckt, wie die KI-Funktionen angebunden werden und was zuerst abzusichern ist.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Usertour Rezension",
    "targetKeywords": [
      "Usertour Rezension",
      "usertour selbst hosten",
      "usertour lizenz",
      "usertour preise",
      "open source produkttour",
      "usertour ki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit Usertour (Version 0.9.10, veröffentlicht am 25. Dezember 2026) bauen Sie In-App-Onboarding und hosten es selbst.** **Die kostenlose Community Edition behält das Usertour-Branding: Es zu entfernen oder SSO, Audit-Log bzw. Zwei-Faktor-Anmeldung zu nutzen, erfordert eine bezahlte Lizenz.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Usertour ein lokales KI-Modell nutzen?",
        "answer": "Möglicherweise, die Dokumentation sagt es aber nicht zu. Eine selbst gehostete Instanz kann die KI-Übersetzung auf jede OpenAI-kompatible Adresse richten; ein lokaler Modellserver wird dort nicht genannt, und wir haben keinen getestet.",
        "bullets": [
          "Die KI-Übersetzung ist aus, bis ein Anbieter eingerichtet ist.",
          "Über einen MCP-Server können Coding-Assistenten Touren erstellen und veröffentlichen.",
          "Die Cloud-Version ist eine eigene, gehostete Option."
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
        "label": "Bevor Sie Usertour installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Usertour?",
        "anchor": "what-is-usertour"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "KI-Funktionen und lokale Modelle",
        "anchor": "local-ai"
      },
      {
        "label": "Preise und Lizenz",
        "anchor": "pricing"
      },
      {
        "label": "Grenzen und offene Punkte",
        "anchor": "limits"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Verwandte Werkzeuge",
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
            "text": "Usertour ist ein Baukasten für die Pop-ups, Schritt-für-Schritt-Anleitungen und Umfragen, die Nutzern eine Web-Anwendung erklären."
          },
          {
            "type": "plain-terms",
            "text": "Sie binden ein kleines Skript in Ihre App ein, gestalten die Hilfen in einem visuellen Editor und legen fest, wer sie sieht; der Server ist von Usertour oder Ihr eigener."
          }
        ],
        "items": [
          "Inhaltstypen: Flows (Touren), Checklisten, Launcher, Banner, Umfragen und ein Hilfecenter.",
          "Lizenz: Community-Code steht unter MIT; Enterprise-Code im selben Repository hat eine eigene Lizenz.",
          "Hersteller: Usertour Inc., Bedingungen nach dem Recht von Colorado.",
          "Aktivität: Version 0.9.10 bringt Projektlöschung und lokale Dateiablage für selbst gehostete Installationen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Produktangaben stammen von den Seiten und dem Quellcode von Usertour. PromptQuorum hat die Software nicht ausgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Usertour installieren",
        "content": "**Das schnelle Docker-Compose-Setup ist zum Ausprobieren gedacht, nicht für den Produktivbetrieb.**",
        "items": [
          "Produktion: Die [Self-Hosting-Anleitung](https://docs.usertour.io/open-source/self-hosting/) rät zu getrennten Redis- und PostgreSQL-Diensten und dem veröffentlichten Docker-Image.",
          "Geheimnisse: Die [Compose-Datei](https://github.com/usertour/usertour/blob/main/docker-compose.yml) setzt das Datenbankpasswort „postgres“, die [.env.example](https://github.com/usertour/usertour/blob/main/.env.example) JWT_SECRET=test. Ändern Sie beides.",
          "Lizenzgrenze: Code in Enterprise-Verzeichnissen darf laut [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise) nur mit Abonnement produktiv genutzt werden.",
          "Nutzerbericht: Ein [offenes Issue](https://github.com/usertour/usertour/issues/241) vom November 2025 beschreibt einen Flow, der unter Safari 17.7 nicht läuft.",
          "Alternative für einen anderen Zweck: Wer interne Werkzeuge statt Onboarding braucht, sieht sich [ToolJet](/de/power-local-llm/tooljet-review) an."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "Was ist Usertour?",
        "content": [
          "**Usertour ist eine Onboarding-Plattform, die laut README mit gehosteten Diensten wie Appcues und Userflow konkurriert.** Ein visueller Editor erstellt die Inhalte, Zielregeln wählen das Publikum, Auswertungen zeigen Aufrufe und Abschlüsse.",
          "Dazu kommen mehrere Umgebungen wie Staging und Produktion, Versionsverlauf, eigene Designs, Lokalisierung und Integrationen einschließlich Webhooks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": "**Sie können sich in der Cloud anmelden oder Version 0.9.10 mit Docker betreiben.**",
        "columns": [
          "Option",
          "Link"
        ],
        "rows": [
          {
            "Option": "Cloud und Website",
            "Link": "[usertour.io](https://www.usertour.io)"
          },
          {
            "Option": "Selbst gehostet",
            "Link": "[Docker-Anleitung](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "Option": "Quellcode",
            "Link": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Link": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "Option": "Nutzungsbedingungen",
            "Link": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "Self-Hosting braucht Docker und Docker Compose. Die Compose-Datei baut die App aus dem Quellcode und stellt sie auf Port 8011 bereit."
      },
      "localAi": {
        "id": "local-ai",
        "title": "KI-Funktionen und lokale Modelle",
        "content": "**Es gibt zwei KI-Funktionen, und beide hängen von einem Modell ab, das Sie wählen.**",
        "items": [
          "**KI-Übersetzung.** Selbst gehostete Instanzen legen den Anbieter in [Umgebungsvariablen](https://docs.usertour.io/open-source/env) fest: Anthropic (Standard, mit einem Claude-Modell), eine OpenAI-kompatible Basis-URL mit optionalem Schlüssel oder AWS Bedrock. Der Text Ihrer Touren geht an diesen Anbieter.",
          "**Weg zum lokalen Modell.** Die OpenAI-kompatible Basis-URL könnte auf einen Server auf eigener Hardware zeigen. Laut [Quellcode](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts) muss er strukturierte Ausgaben unterstützen.",
          "**MCP-Server (Beta).** Assistenten wie Claude Code, Cursor oder Codex verbinden sich mit dem [MCP-Endpunkt](https://docs.usertour.io/api-reference-v2/mcp) Ihrer Instanz und können Inhalte anlegen und veröffentlichen. Was der Assistent an sein Modell sendet, regelt der Assistent.",
          "**In der Cloud.** Laut [Code](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts) gibt es KI-Übersetzung nur in Bezahltarifen."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise und Lizenz",
        "content": "**Die Community Edition selbst zu hosten kostet nichts, auch produktiv.**",
        "columns": [
          "Tarif",
          "Monatspreis"
        ],
        "rows": [
          {
            "Tarif": "Cloud Hobby",
            "Monatspreis": "0 $: 5.000 Sessions, 1 Mitglied"
          },
          {
            "Tarif": "Cloud Starter",
            "Monatspreis": "59 $: 50.000 Sessions, 3 Mitglieder"
          },
          {
            "Tarif": "Cloud Growth",
            "Monatspreis": "119 $: 100.000 Sessions, 10 Mitglieder"
          },
          {
            "Tarif": "Cloud Business",
            "Monatspreis": "249 $: 200.000 Sessions, unbegrenzt Mitglieder"
          },
          {
            "Tarif": "Selbst gehostet Community",
            "Monatspreis": "0 $, MIT-Lizenz"
          },
          {
            "Tarif": "Selbst gehostet Business / Enterprise",
            "Monatspreis": "Preis nicht veröffentlicht"
          }
        ],
        "note": "Cloud-Preise laut [Preisseite](https://www.usertour.io/pricing), von Usertour in US-Dollar abgerechnet; bei Jahreszahlung werden zwei Monate gratis beworben. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "limits": {
        "id": "limits",
        "title": "Grenzen und offene Punkte",
        "items": [
          "**Hardware.** Eine Serverdimensionierung wird nicht veröffentlicht.",
          "**Telemetrie.** OpenTelemetry bleibt aus, bis Sie einen Endpunkt setzen; PostHog-Schlüssel sind optional.",
          "**Preis für bezahltes Self-Hosting.** Keine öffentliche Zahl gefunden.",
          "**KI-Qualität.** Übersetzungen mit irgendeinem Modell, lokal oder nicht, haben wir nicht getestet."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "Teams, die Onboarding-Daten auf eigenen Servern halten wollen und Docker-Dienste betreiben können.",
          "Produkte, bei denen ein sichtbares Usertour-Zeichen in der Gratisversion akzeptabel ist.",
          "Nicht für alle, die eine Desktop-App oder einen sofort vollständig offline laufenden Betrieb erwarten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Verwandte Werkzeuge",
        "itemHeadings": true,
        "columns": [
          "Werkzeug",
          "Stattdessen"
        ],
        "rows": [
          {
            "Werkzeug": "[ToolJet](/de/power-local-llm/tooljet-review)",
            "Stattdessen": "Interne Werkzeuge; Doku nennt nur Cloud-KI"
          },
          {
            "Werkzeug": "[Budibase](/de/power-local-llm/budibase-review)",
            "Stattdessen": "Baut interne Apps und Agenten mit OpenAI-kompatiblen Endpunkten"
          },
          {
            "Werkzeug": "[NocoBase](/de/power-local-llm/nocobase-review)",
            "Stattdessen": "No-Code-Geschäftsanwendungen, die Ollama nutzen können"
          }
        ],
        "note": "Unser Verzeichnis hat noch kein weiteres Onboarding-Werkzeug; dies sind selbst gehostete Baukästen mit anderem Zweck."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Begrenzt eine selbst gehostete Installation die Teammitglieder?",
            "a": "Der aktuelle Code überspringt die Mitgliedergrenze außerhalb des Cloud-Modus. Eine offene GitHub-Meldung vom Oktober 2026 beschreibt dennoch eine Upgrade-Aufforderung beim Hinzufügen. ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "Zählen Endnutzer für den Cloud-Preis?",
            "a": "Die Preisseite nennt Endnutzer als unbegrenzt und misst stattdessen Sessions."
          },
          {
            "q": "Welche Web-Apps können es nutzen?",
            "a": "Laut README jede App, die im Browser läuft, auch mehrseitige Websites."
          },
          {
            "q": "Gibt es neben Docker Compose fertige Deployments?",
            "a": "README und Doku verweisen auch auf Deployments mit Railway und Coolify."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Wählen Sie Usertour, wenn Produkttouren unter eigener Kontrolle laufen sollen und jemand den Server betreut. Bleiben Sie beim Cloud-Tarif oder suchen Sie weiter, wenn Sie PostgreSQL und Redis nicht pflegen können. Übersetzung mit lokalem Modell sollten Sie testen; dokumentiert ist sie nicht."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Usertour-Repository](https://github.com/usertour/usertour) — README, Lizenzen, Compose-Datei und Quellcode.",
          "[Release v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 25. Dezember 2026.",
          "[Self-Hosting-Anleitung](https://docs.usertour.io/open-source/self-hosting/) und [Umgebungsvariablen](https://docs.usertour.io/open-source/env).",
          "[Business- und Enterprise-Lizenzen](https://docs.usertour.io/open-source/business-enterprise)",
          "[Preise](https://www.usertour.io/pricing), [Bedingungen](https://www.usertour.io/terms) — gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[ToolJet-Rezension](/de/power-local-llm/tooljet-review)",
          "[Budibase-Rezension](/de/power-local-llm/budibase-review)",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-es.webp",
    "title": "Usertour autoalojado: qué sigue requiriendo licencia",
    "seoTitle": "Usertour autoalojado: qué requiere licencia de pago",
    "intro": "Usertour es una plataforma de código abierto para crear recorridos de producto, listas de tareas y encuestas dentro de una aplicación web, como servicio alojado o en tu propio servidor. Esta reseña se basa en [usertour.io](https://www.usertour.io), la documentación oficial y el [repositorio](https://github.com/usertour/usertour), consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Usertour.",
    "metaDescription": "Usertour autoalojado es gratis (MIT), pero quitar su marca o añadir SSO requiere licencia. Qué envían las funciones de IA y a quién lo envían.",
    "twitterDescription": "Usertour autoalojado es gratis (MIT), pero quitar su marca o añadir SSO requiere licencia. Qué envían las funciones de IA y a quién lo envían.",
    "audience": "Equipos de producto e ingeniería que quieren onboarding en su propia infraestructura y necesitan saber qué cubre la edición gratuita, cómo se conectan las funciones de IA y qué proteger primero.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Usertour",
    "targetKeywords": [
      "reseña de Usertour",
      "usertour autoalojado",
      "licencia usertour",
      "precios usertour",
      "recorrido de producto código abierto",
      "usertour ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con Usertour (versión 0.9.10, publicada el 25 de diciembre de 2026) creas onboarding dentro de la app y lo alojas tú.** **La Community Edition gratuita conserva la marca Usertour: quitarla, o añadir SSO, registro de auditoría o verificación en dos pasos, requiere licencia de pago.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Usertour usar un modelo de IA local?",
        "answer": "Posiblemente, pero la documentación no lo promete. Una instancia autoalojada puede apuntar su traducción por IA a cualquier dirección compatible con OpenAI; allí no se nombra ningún servidor de modelos local y no hemos probado ninguno.",
        "bullets": [
          "La traducción por IA está desactivada hasta configurar un proveedor.",
          "Un servidor MCP permite que asistentes de código creen y publiquen recorridos.",
          "La versión en la nube es una opción alojada aparte."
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
        "label": "Antes de instalar Usertour",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Usertour?",
        "anchor": "what-is-usertour"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones de IA y modelos locales",
        "anchor": "local-ai"
      },
      {
        "label": "Precios y licencia",
        "anchor": "pricing"
      },
      {
        "label": "Límites y puntos abiertos",
        "anchor": "limits"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Herramientas relacionadas",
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
            "text": "Usertour es un creador de ventanas emergentes, guías paso a paso y encuestas que explican una aplicación web a sus usuarios."
          },
          {
            "type": "plain-terms",
            "text": "Añades un pequeño script a tu app, diseñas la ayuda en un editor visual y decides quién la ve; el servidor puede ser de Usertour o tuyo."
          }
        ],
        "items": [
          "Tipos de contenido: flujos (recorridos), listas de tareas, lanzadores, banners, encuestas y un centro de recursos.",
          "Licencia: el código Community es MIT; el código empresarial del mismo repositorio tiene su propia licencia.",
          "Fabricante: Usertour Inc., con términos sujetos a las leyes de Colorado.",
          "Actividad: la versión 0.9.10 añade el borrado de proyectos y almacenamiento local de archivos en instalaciones propias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las afirmaciones sobre el producto proceden de las páginas y el código de Usertour. PromptQuorum no ha ejecutado el software."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Usertour",
        "content": "**La instalación rápida con Docker Compose sirve para probar, no para producción.**",
        "items": [
          "Producción: la [guía de autoalojamiento](https://docs.usertour.io/open-source/self-hosting/) aconseja servicios Redis y PostgreSQL separados y la imagen Docker publicada.",
          "Secretos: el [archivo compose](https://github.com/usertour/usertour/blob/main/docker-compose.yml) fija la contraseña de la base de datos en \"postgres\" y [.env.example](https://github.com/usertour/usertour/blob/main/.env.example) fija JWT_SECRET=test. Cambia ambos.",
          "Límite de licencia: según [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise), el código de los directorios empresariales solo puede usarse en producción con suscripción.",
          "Informe de usuario: una [incidencia abierta](https://github.com/usertour/usertour/issues/241) de noviembre de 2025 describe un flujo que no funciona en Safari 17.7.",
          "Alternativa para otra tarea: si necesitas herramientas internas en lugar de onboarding, mira [ToolJet](/es/power-local-llm/tooljet-review)."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "¿Qué es Usertour?",
        "content": [
          "**Usertour es una plataforma de onboarding que, según su README, compite con servicios alojados como Appcues y Userflow.** Un editor visual crea el contenido, las reglas de segmentación eligen al público y las analíticas muestran vistas y finalizaciones.",
          "Incluye varios entornos como pruebas y producción, historial de versiones, temas propios, localización e integraciones, incluidos webhooks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Puedes registrarte en la nube o ejecutar la versión 0.9.10 con Docker.**",
        "columns": [
          "Opción",
          "Enlace"
        ],
        "rows": [
          {
            "Opción": "Nube y sitio web",
            "Enlace": "[usertour.io](https://www.usertour.io)"
          },
          {
            "Opción": "Autoalojado",
            "Enlace": "[guía de Docker](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "Opción": "Código fuente",
            "Enlace": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "Opción": "Política de privacidad",
            "Enlace": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "Opción": "Términos del servicio",
            "Enlace": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "El autoalojamiento requiere Docker y Docker Compose. El archivo Compose compila la app desde el código y la sirve en el puerto 8011."
      },
      "localAi": {
        "id": "local-ai",
        "title": "Funciones de IA y modelos locales",
        "content": "**Hay dos funciones de IA y ambas dependen del modelo que elijas.**",
        "items": [
          "**Traducción por IA.** Las instancias propias fijan el proveedor en [variables de entorno](https://docs.usertour.io/open-source/env): Anthropic (por defecto, con un modelo Claude), una URL base compatible con OpenAI con clave opcional, o AWS Bedrock. El texto de tus recorridos va a ese proveedor.",
          "**Vía a un modelo local.** Esa URL base podría apuntar a un servidor en tu propio hardware. Según el [código fuente](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts), debe admitir salidas estructuradas.",
          "**Servidor MCP (beta).** Asistentes como Claude Code, Cursor o Codex se conectan al [punto MCP](https://docs.usertour.io/api-reference-v2/mcp) de tu instancia y pueden crear y publicar contenido. Lo que el asistente envía a su modelo lo decide ese asistente.",
          "**En la nube.** Según el [código](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts), la traducción por IA solo está en planes de pago."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precios y licencia",
        "content": "**Autoalojar la Community Edition no cuesta nada, también en producción.**",
        "columns": [
          "Plan",
          "Precio mensual"
        ],
        "rows": [
          {
            "Plan": "Cloud Hobby",
            "Precio mensual": "0 $: 5.000 sesiones, 1 miembro"
          },
          {
            "Plan": "Cloud Starter",
            "Precio mensual": "59 $: 50.000 sesiones, 3 miembros"
          },
          {
            "Plan": "Cloud Growth",
            "Precio mensual": "119 $: 100.000 sesiones, 10 miembros"
          },
          {
            "Plan": "Cloud Business",
            "Precio mensual": "249 $: 200.000 sesiones, miembros ilimitados"
          },
          {
            "Plan": "Community autoalojada",
            "Precio mensual": "0 $, licencia MIT"
          },
          {
            "Plan": "Business / Enterprise autoalojada",
            "Precio mensual": "Precio no publicado"
          }
        ],
        "note": "Precios de la nube según la [página de precios](https://www.usertour.io/pricing), facturados por Usertour en dólares; con pago anual se anuncian dos meses gratis. Los precios en tu país pueden variar según impuestos locales."
      },
      "limits": {
        "id": "limits",
        "title": "Límites y puntos abiertos",
        "items": [
          "**Hardware.** No se publica ningún dimensionamiento de servidor.",
          "**Telemetría.** OpenTelemetry está desactivado hasta que definas un destino; las claves de PostHog son opcionales.",
          "**Precio autoalojado de pago.** No encontramos cifra pública.",
          "**Calidad de la IA.** No hemos probado traducciones con ningún modelo, local o no."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "Equipos que quieren los datos de onboarding en sus servidores y pueden mantener servicios Docker.",
          "Productos donde es aceptable un distintivo visible de Usertour en la edición gratuita.",
          "No para quien busque una app de escritorio o un funcionamiento totalmente sin conexión desde el primer momento."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Herramientas relacionadas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Qué hace en su lugar"
        ],
        "rows": [
          {
            "Herramienta": "[ToolJet](/es/power-local-llm/tooljet-review)",
            "Qué hace en su lugar": "Herramientas internas; su documentación solo cita IA en la nube"
          },
          {
            "Herramienta": "[Budibase](/es/power-local-llm/budibase-review)",
            "Qué hace en su lugar": "Crea apps y agentes internos con puntos compatibles con OpenAI"
          },
          {
            "Herramienta": "[NocoBase](/es/power-local-llm/nocobase-review)",
            "Qué hace en su lugar": "Apps de negocio sin código que pueden usar Ollama"
          }
        ],
        "note": "Nuestro directorio aún no tiene otra herramienta de onboarding; estas son plataformas autoalojadas con otra finalidad."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Una instalación propia limita los miembros del equipo?",
            "a": "El código actual omite el límite de miembros fuera del modo nube. Un informe abierto de octubre de 2026 en GitHub describe aun así un aviso de cambiar de plan al añadir miembros. ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "¿Los usuarios finales cuentan en el precio de la nube?",
            "a": "La página de precios los da como ilimitados y mide sesiones."
          },
          {
            "q": "¿Qué aplicaciones web pueden usarlo?",
            "a": "Según el README, cualquier app que funcione en un navegador, incluidas las de varias páginas."
          },
          {
            "q": "¿Hay despliegues listos además de Docker Compose?",
            "a": "El README y la documentación remiten también a Railway y Coolify."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Elige Usertour si quieres recorridos de producto bajo tu control y alguien puede mantener el servidor. Quédate en el plan en la nube o busca otra cosa si no puedes cuidar PostgreSQL y Redis. Trata la traducción con modelo local como algo por probar, no como función documentada."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de Usertour](https://github.com/usertour/usertour) — README, licencias, archivo compose y código.",
          "[Versión v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 25 de diciembre de 2026.",
          "[Guía de autoalojamiento](https://docs.usertour.io/open-source/self-hosting/) y [variables de entorno](https://docs.usertour.io/open-source/env).",
          "[Licencias Business y Enterprise](https://docs.usertour.io/open-source/business-enterprise)",
          "[Precios](https://www.usertour.io/pricing), [términos](https://www.usertour.io/terms) — consultados el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ToolJet](/es/power-local-llm/tooljet-review)",
          "[Reseña de Budibase](/es/power-local-llm/budibase-review)",
          "[Directorio de software de IA local](/es/directory)"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-fr.webp",
    "title": "Usertour auto-hébergé : ce qui exige encore une licence",
    "seoTitle": "Usertour auto-hébergé : quand faut-il une licence ?",
    "intro": "Usertour est une plateforme open source pour créer des visites guidées, des listes de tâches et des sondages dans une application web, en service hébergé ou sur votre serveur. Cet avis s’appuie sur [usertour.io](https://www.usertour.io), la documentation officielle et le [dépôt](https://github.com/usertour/usertour), consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Usertour.",
    "metaDescription": "Usertour auto-hébergé est gratuit (MIT), mais retirer sa marque ou ajouter le SSO exige une licence. Ce que les fonctions d’IA envoient, et à qui.",
    "twitterDescription": "Usertour auto-hébergé est gratuit (MIT), mais retirer sa marque ou ajouter le SSO exige une licence. Ce que les fonctions d’IA envoient, et à qui.",
    "audience": "Les équipes produit et technique qui veulent un onboarding sur leur infrastructure et doivent savoir ce que couvre l’édition gratuite, comment brancher l’IA et quoi sécuriser en premier.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Usertour",
    "targetKeywords": [
      "avis Usertour",
      "usertour auto-hébergé",
      "licence usertour",
      "tarifs usertour",
      "visite produit open source",
      "usertour ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Avec Usertour (version 0.9.10, publiée le 25 décembre 2026), vous créez un onboarding dans l’application et l’hébergez vous-même.** **La Community Edition gratuite conserve la marque Usertour : la retirer, ou ajouter SSO, journal d’audit ou double authentification, exige une licence payante.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Usertour peut-il utiliser un modèle d’IA local ?",
        "answer": "Peut-être, mais la documentation ne le promet pas. Une instance auto-hébergée peut diriger sa traduction par IA vers toute adresse compatible OpenAI ; aucun serveur de modèles local n’y est cité et nous n’en avons testé aucun.",
        "bullets": [
          "La traduction par IA reste désactivée tant qu’aucun fournisseur n’est configuré.",
          "Un serveur MCP permet à des assistants de code de créer et publier des visites.",
          "La version cloud est une option hébergée distincte."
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
        "label": "Avant d’installer Usertour",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’Usertour ?",
        "anchor": "what-is-usertour"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions d’IA et modèles locaux",
        "anchor": "local-ai"
      },
      {
        "label": "Tarifs et licence",
        "anchor": "pricing"
      },
      {
        "label": "Limites et points ouverts",
        "anchor": "limits"
      },
      {
        "label": "À qui cela convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Outils voisins",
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
            "text": "Usertour sert à créer les fenêtres, guides pas à pas et sondages qui expliquent une application web à ses utilisateurs."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez un petit script à votre application, concevez l’aide dans un éditeur visuel et choisissez qui la voit ; le serveur est celui d’Usertour ou le vôtre."
          }
        ],
        "items": [
          "Types de contenu : parcours guidés, listes de tâches, lanceurs, bannières, sondages et centre de ressources.",
          "Licence : le code Community est sous MIT ; le code entreprise du même dépôt a sa propre licence.",
          "Éditeur : Usertour Inc., conditions régies par le droit du Colorado.",
          "Activité : la version 0.9.10 ajoute la suppression de projet et le stockage local de fichiers en auto-hébergement."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les affirmations sur le produit viennent des pages et du code d’Usertour. PromptQuorum n’a pas exécuté le logiciel."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Usertour",
        "content": "**L’installation rapide par Docker Compose sert à essayer, pas à la production.**",
        "items": [
          "Production : le [guide d’auto-hébergement](https://docs.usertour.io/open-source/self-hosting/) conseille des services Redis et PostgreSQL séparés et l’image Docker publiée.",
          "Secrets : le [fichier compose](https://github.com/usertour/usertour/blob/main/docker-compose.yml) fixe le mot de passe de la base à « postgres » et [.env.example](https://github.com/usertour/usertour/blob/main/.env.example) fixe JWT_SECRET=test. Changez les deux.",
          "Limite de licence : selon [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise), le code des dossiers entreprise ne s’utilise en production qu’avec un abonnement.",
          "Signalement d’utilisateur : un [ticket ouvert](https://github.com/usertour/usertour/issues/241) de novembre 2025 décrit un parcours qui ne fonctionne pas sous Safari 17.7.",
          "Alternative pour un autre besoin : pour des outils internes plutôt que de l’onboarding, voyez [ToolJet](/fr/power-local-llm/tooljet-review)."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "Qu’est-ce qu’Usertour ?",
        "content": [
          "**Usertour est une plateforme d’onboarding qui, selon son README, concurrence des services hébergés comme Appcues et Userflow.** Un éditeur visuel crée le contenu, des règles de ciblage choisissent le public et les statistiques montrent vues et achèvements.",
          "S’ajoutent plusieurs environnements (préproduction, production), l’historique des versions, des thèmes personnalisés, la localisation et des intégrations, dont les webhooks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**Vous pouvez vous inscrire au cloud ou exécuter la version 0.9.10 avec Docker.**",
        "columns": [
          "Option",
          "Lien"
        ],
        "rows": [
          {
            "Option": "Cloud et site web",
            "Lien": "[usertour.io](https://www.usertour.io)"
          },
          {
            "Option": "Auto-hébergé",
            "Lien": "[guide Docker](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "Option": "Code source",
            "Lien": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "Option": "Politique de confidentialité",
            "Lien": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "Option": "Conditions d’utilisation",
            "Lien": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "L’auto-hébergement demande Docker et Docker Compose. Le fichier Compose compile l’application depuis les sources et la sert sur le port 8011."
      },
      "localAi": {
        "id": "local-ai",
        "title": "Fonctions d’IA et modèles locaux",
        "content": "**Il y a deux fonctions d’IA, et les deux dépendent du modèle choisi.**",
        "items": [
          "**Traduction par IA.** Les instances auto-hébergées fixent le fournisseur dans des [variables d’environnement](https://docs.usertour.io/open-source/env) : Anthropic (par défaut, avec un modèle Claude), une URL de base compatible OpenAI avec clé facultative, ou AWS Bedrock. Le texte de vos visites part vers ce fournisseur.",
          "**Voie vers un modèle local.** Cette URL pourrait viser un serveur sur votre matériel. D’après le [code source](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts), il doit gérer les sorties structurées.",
          "**Serveur MCP (bêta).** Des assistants comme Claude Code, Cursor ou Codex se connectent au [point MCP](https://docs.usertour.io/api-reference-v2/mcp) de votre instance et peuvent créer et publier du contenu. Ce que l’assistant envoie à son modèle dépend de lui.",
          "**Dans le cloud.** Selon le [code](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts), la traduction par IA est réservée aux offres payantes."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarifs et licence",
        "content": "**Auto-héberger la Community Edition ne coûte rien, production comprise.**",
        "columns": [
          "Offre",
          "Prix mensuel"
        ],
        "rows": [
          {
            "Offre": "Cloud Hobby",
            "Prix mensuel": "0 $ : 5 000 sessions, 1 membre"
          },
          {
            "Offre": "Cloud Starter",
            "Prix mensuel": "59 $ : 50 000 sessions, 3 membres"
          },
          {
            "Offre": "Cloud Growth",
            "Prix mensuel": "119 $ : 100 000 sessions, 10 membres"
          },
          {
            "Offre": "Cloud Business",
            "Prix mensuel": "249 $ : 200 000 sessions, membres illimités"
          },
          {
            "Offre": "Community auto-hébergée",
            "Prix mensuel": "0 $, licence MIT"
          },
          {
            "Offre": "Business / Enterprise auto-hébergée",
            "Prix mensuel": "Prix non publié"
          }
        ],
        "note": "Tarifs cloud d’après la [page des prix](https://www.usertour.io/pricing), facturés en dollars par Usertour ; deux mois offerts annoncés en paiement annuel. Prix en dollars US ; les prix en France peuvent varier."
      },
      "limits": {
        "id": "limits",
        "title": "Limites et points ouverts",
        "items": [
          "**Matériel.** Aucun dimensionnement de serveur n’est publié.",
          "**Télémétrie.** OpenTelemetry reste désactivé tant qu’aucune destination n’est définie ; les clés PostHog sont facultatives.",
          "**Prix de l’auto-hébergement payant.** Aucun chiffre public trouvé.",
          "**Qualité de l’IA.** Nous n’avons testé aucune traduction, avec un modèle local ou non."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "Aux équipes qui veulent garder les données d’onboarding sur leurs serveurs et savent exploiter des services Docker.",
          "Aux produits où un badge Usertour visible est acceptable en édition gratuite.",
          "Pas à ceux qui attendent une application de bureau ou un fonctionnement entièrement hors ligne d’emblée."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Outils voisins",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Ce qu’il fait à la place"
        ],
        "rows": [
          {
            "Outil": "[ToolJet](/fr/power-local-llm/tooljet-review)",
            "Ce qu’il fait à la place": "Outils internes ; sa doc ne cite que des IA cloud"
          },
          {
            "Outil": "[Budibase](/fr/power-local-llm/budibase-review)",
            "Ce qu’il fait à la place": "Applications et agents internes, API compatibles OpenAI"
          },
          {
            "Outil": "[NocoBase](/fr/power-local-llm/nocobase-review)",
            "Ce qu’il fait à la place": "Applications métier no-code pouvant utiliser Ollama"
          }
        ],
        "note": "Notre annuaire n’a pas encore d’autre outil d’onboarding ; ceux-ci sont des plateformes auto-hébergées à un autre usage."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Une installation auto-hébergée limite-t-elle les membres ?",
            "a": "Le code actuel ignore la limite de membres hors mode cloud. Un ticket GitHub ouvert d’octobre 2026 décrit pourtant un message invitant à changer d’offre lors d’un ajout. ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "Les utilisateurs finaux comptent-ils dans le prix cloud ?",
            "a": "La page des prix les annonce illimités et compte les sessions."
          },
          {
            "q": "Quelles applications web peuvent l’utiliser ?",
            "a": "Selon le README, toute application exécutée dans un navigateur, y compris multipage."
          },
          {
            "q": "Existe-t-il d’autres déploiements prêts que Docker Compose ?",
            "a": "Le README et la documentation renvoient aussi à Railway et Coolify."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Choisissez Usertour si vous voulez des visites guidées sous votre contrôle et quelqu’un pour exploiter le serveur. Restez au cloud ou cherchez ailleurs si vous ne pouvez pas entretenir PostgreSQL et Redis. La traduction avec un modèle local est à essayer, pas une fonction documentée."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt Usertour](https://github.com/usertour/usertour) — README, licences, fichier compose et code.",
          "[Version v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 25 décembre 2026.",
          "[Guide d’auto-hébergement](https://docs.usertour.io/open-source/self-hosting/) et [variables d’environnement](https://docs.usertour.io/open-source/env).",
          "[Licences Business et Enterprise](https://docs.usertour.io/open-source/business-enterprise)",
          "[Tarifs](https://www.usertour.io/pricing), [conditions](https://www.usertour.io/terms) — consultés le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur ToolJet](/fr/power-local-llm/tooljet-review)",
          "[Avis sur Budibase](/fr/power-local-llm/budibase-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-ja.webp",
    "title": "Usertourの自社ホストで有償ライセンスが必要な機能",
    "seoTitle": "Usertour自社ホストでライセンスが要る機能",
    "intro": "Usertourは、Webアプリ内のプロダクトツアー、チェックリスト、アンケートを作るオープンソース基盤で、ホスト版と自社サーバー版があります。本レビューは2026年12月25日に確認した[usertour.io](https://www.usertour.io)、公式文書、[リポジトリ](https://github.com/usertour/usertour)にもとづきます。PromptQuorumはUsertourをインストールもテストもしていません。",
    "metaDescription": "Usertourの自社ホスト版はMITライセンスで無料ですが、ブランド表示の削除やSSOには有償ライセンスが必要です。AI機能の送信先とローカルモデルの扱いも解説します。",
    "twitterDescription": "Usertourの自社ホスト版はMITライセンスで無料ですが、ブランド表示の削除やSSOには有償ライセンスが必要です。AI機能の送信先とローカルモデルの扱いも解説します。",
    "audience": "自社の基盤でオンボーディングを運用したい製品・開発チームで、無料版の範囲、AI機能の接続方法、最初に守るべき点を知りたい人向けです。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Usertour レビュー",
    "targetKeywords": [
      "Usertour レビュー",
      "usertour セルフホスト",
      "usertour ライセンス",
      "usertour 料金",
      "オープンソース プロダクトツアー",
      "usertour ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Usertour（バージョン0.9.10、2026年12月25日公開）は、アプリ内オンボーディングを作り、自社でホストできます。** **無料のCommunity EditionはUsertourの表示が残ります。削除やSSO、監査ログ、二要素認証には有償ライセンスが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Usertourはローカルモデルを使えますか？",
        "answer": "可能性はありますが、文書では保証されていません。自社ホスト版はAI翻訳の接続先にOpenAI互換のアドレスを指定できます。文書にローカルのモデルサーバー名はなく、当方も試していません。",
        "bullets": [
          "AI翻訳はプロバイダーを設定するまで無効です。",
          "MCPサーバーを使うと、コーディングアシスタントがツアーを作成・公開できます。",
          "クラウド版は別のホスト型の選択肢です。"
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
        "label": "Usertourを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Usertourとは",
        "anchor": "what-is-usertour"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "AI機能とローカルモデル",
        "anchor": "local-ai"
      },
      {
        "label": "料金とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "制限と未確認の点",
        "anchor": "limits"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "関連ツール",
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
            "text": "Usertourは、Webアプリの使い方を利用者に示すポップアップや手順ガイド、アンケートを作るツールです。"
          },
          {
            "type": "plain-terms",
            "text": "小さなスクリプトをアプリに追加し、ビジュアルエディタで作成して表示対象を決めます。サーバーはUsertourのものでも自社のものでもかまいません。"
          }
        ],
        "items": [
          "コンテンツ：フロー（ツアー）、チェックリスト、ランチャー、バナー、アンケート、リソースセンター。",
          "ライセンス：Community部分はMIT。同じリポジトリのエンタープライズ部分は別ライセンスです。",
          "提供元：Usertour Inc.。利用規約はコロラド州法に準拠します。",
          "更新：0.9.10でプロジェクト削除と、自社ホスト向けのローカルファイル保存が加わりました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "製品に関する記述はUsertourのページとソースコードにもとづきます。PromptQuorumはソフトを実行していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Usertourを導入する前に",
        "content": "**手軽なDocker Compose構成は試用向けで、本番向けではありません。**",
        "items": [
          "本番環境：[セルフホストの手引き](https://docs.usertour.io/open-source/self-hosting/)は、RedisとPostgreSQLを分離し、公開Dockerイメージを使うよう勧めています。",
          "秘密情報：[composeファイル](https://github.com/usertour/usertour/blob/main/docker-compose.yml)のDBパスワードは「postgres」、[.env.example](https://github.com/usertour/usertour/blob/main/.env.example)はJWT_SECRET=testです。両方変更してください。",
          "ライセンスの線引き：[LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise)によると、enterpriseディレクトリのコードは本番では契約が必要です。",
          "利用者の報告：2025年11月の[未解決の課題](https://github.com/usertour/usertour/issues/241)では、Safari 17.7でフローが動かないとされています。",
          "用途が違う場合：オンボーディングではなく社内ツールが必要なら[ToolJet](/ja/power-local-llm/tooljet-review)も検討してください。"
        ],
        "note": "2026年12月25日に確認しました。"
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "Usertourとは",
        "content": [
          "**Usertourは、READMEによるとAppcuesやUserflowのようなホスト型サービスの代替となるオンボーディング基盤です。** ビジュアルエディタで作成し、条件で対象者を選び、分析で閲覧数と完了数を確認します。",
          "ステージングと本番などの複数環境、版の履歴、独自テーマ、多言語化、Webhookを含む連携機能があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**クラウドに登録するか、バージョン0.9.10をDockerで動かします。**",
        "columns": [
          "選択肢",
          "リンク"
        ],
        "rows": [
          {
            "選択肢": "クラウドと公式サイト",
            "リンク": "[usertour.io](https://www.usertour.io)"
          },
          {
            "選択肢": "自社ホスト",
            "リンク": "[Dockerの手引き](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "選択肢": "ソースコード",
            "リンク": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "選択肢": "プライバシーポリシー",
            "リンク": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "選択肢": "利用規約",
            "リンク": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "自社ホストにはDockerとDocker Composeが必要です。Composeファイルはソースからアプリをビルドし、8011番ポートで公開します。"
      },
      "localAi": {
        "id": "local-ai",
        "title": "AI機能とローカルモデル",
        "content": "**AI機能は2つあり、どちらも利用者が選ぶモデルに依存します。**",
        "items": [
          "**AI翻訳。**自社ホストでは[環境変数](https://docs.usertour.io/open-source/env)で提供元を指定します。Anthropic（既定、Claudeモデル）、OpenAI互換のベースURL（キーは任意）、AWS Bedrockです。ツアーの文章はその提供元に送られます。",
          "**ローカルモデルの経路。**ベースURLは自社機材のサーバーを指すこともできます。[ソースコード](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts)上、構造化出力への対応が必要です。",
          "**MCPサーバー（ベータ）。**Claude Code、Cursor、Codexなどが[MCPエンドポイント](https://docs.usertour.io/api-reference-v2/mcp)に接続し、コンテンツを作成・公開できます。アシスタントがモデルに送る内容はそのアシスタント次第です。",
          "**クラウドの場合。**[コード](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts)上、AI翻訳は有料プランのみです。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "料金とライセンス",
        "content": "**Community Editionの自社ホストは、本番利用でも無料です。**",
        "columns": [
          "プラン",
          "月額"
        ],
        "rows": [
          {
            "プラン": "Cloud Hobby",
            "月額": "$0：5,000セッション、1名"
          },
          {
            "プラン": "Cloud Starter",
            "月額": "$59：50,000セッション、3名"
          },
          {
            "プラン": "Cloud Growth",
            "月額": "$119：100,000セッション、10名"
          },
          {
            "プラン": "Cloud Business",
            "月額": "$249：200,000セッション、人数無制限"
          },
          {
            "プラン": "自社ホスト Community",
            "月額": "$0、MITライセンス"
          },
          {
            "プラン": "自社ホスト Business／Enterprise",
            "月額": "料金は非公開"
          }
        ],
        "note": "クラウド料金は[料金ページ](https://www.usertour.io/pricing)によるもので、Usertourが米ドルで請求します。年払いは2か月分無料と案内されています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "limits": {
        "id": "limits",
        "title": "制限と未確認の点",
        "items": [
          "**サーバー要件。**推奨スペックは公開されていません。",
          "**テレメトリー。**OpenTelemetryは送信先を設定するまで無効で、PostHogのキーは任意です。",
          "**有償の自社ホスト料金。**公開価格は見つかりませんでした。",
          "**AIの品質。**ローカルかどうかを問わず、翻訳結果は検証していません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "オンボーディングのデータを自社サーバーに置き、Dockerのサービスを運用できるチーム。",
          "無料版でUsertourの表示が見えても問題ない製品。",
          "デスクトップアプリや、最初から完全オフラインの構成を期待する人には不向きです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "関連ツール",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "代わりにできること"
        ],
        "rows": [
          {
            "ツール": "[ToolJet](/ja/power-local-llm/tooljet-review)",
            "代わりにできること": "社内ツールを作成。文書に載るAIはクラウドのみ"
          },
          {
            "ツール": "[Budibase](/ja/power-local-llm/budibase-review)",
            "代わりにできること": "OpenAI互換の接続先を使う社内アプリとエージェント"
          },
          {
            "ツール": "[NocoBase](/ja/power-local-llm/nocobase-review)",
            "代わりにできること": "Ollamaを使えるノーコード業務アプリ"
          }
        ],
        "note": "当ディレクトリにはほかのオンボーディングツールはまだなく、これらは用途の異なる自社ホスト型の開発基盤です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "自社ホストではメンバー数に上限がありますか？",
            "a": "現在のコードはクラウド以外では人数制限を適用しません。ただしGitHubには、メンバー追加時にプラン変更を促されるという2026年10月の未解決の報告があります。 ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "エンドユーザー数はクラウド料金に影響しますか？",
            "a": "料金ページではエンドユーザーは無制限で、セッション数で計算されます。"
          },
          {
            "q": "どんなWebアプリで使えますか？",
            "a": "READMEによると、ブラウザで動くアプリなら複数ページ構成でも使えます。"
          },
          {
            "q": "Docker Compose以外の導入手段はありますか？",
            "a": "READMEと文書ではRailwayやCoolifyでの導入も案内されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "プロダクトツアーを自分たちで管理し、サーバー運用の担当者がいるならUsertourは有力です。PostgreSQLとRedisを維持できないなら、クラウドプランか別の手段を選んでください。ローカルモデル翻訳は文書化された機能ではなく、試して確かめる対象です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Usertourリポジトリ](https://github.com/usertour/usertour) — README、ライセンス、compose、ソース。",
          "[リリースv0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 2026年12月25日。",
          "[セルフホストの手引き](https://docs.usertour.io/open-source/self-hosting/)と[環境変数](https://docs.usertour.io/open-source/env)。",
          "[Business／Enterpriseライセンス](https://docs.usertour.io/open-source/business-enterprise)",
          "[料金](https://www.usertour.io/pricing)、[利用規約](https://www.usertour.io/terms) — 2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ToolJetレビュー](/ja/power-local-llm/tooljet-review)",
          "[Budibaseレビュー](/ja/power-local-llm/budibase-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-pt.webp",
    "title": "Usertour auto-hospedado: o que ainda exige licença",
    "seoTitle": "Usertour auto-hospedado: o que ainda exige licença",
    "intro": "O Usertour é uma plataforma open source para criar tours de produto, checklists e pesquisas dentro de um app web, como serviço hospedado ou no seu próprio servidor. Esta análise se baseia em [usertour.io](https://www.usertour.io), na documentação oficial e no [repositório](https://github.com/usertour/usertour), lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Usertour.",
    "metaDescription": "O Usertour auto-hospedado é grátis (MIT), mas remover a marca ou usar SSO exige licença. O que os recursos de IA enviam e para qual provedor.",
    "twitterDescription": "O Usertour auto-hospedado é grátis (MIT), mas remover a marca ou usar SSO exige licença. O que os recursos de IA enviam e para qual provedor.",
    "audience": "Times de produto e engenharia que querem onboarding na própria infraestrutura e precisam saber o que a edição grátis cobre, como conectar a IA e o que proteger primeiro.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Usertour",
    "targetKeywords": [
      "análise do Usertour",
      "usertour auto-hospedado",
      "licença usertour",
      "preços usertour",
      "tour de produto open source",
      "usertour ia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o Usertour (versão 0.9.10, lançada em 25 de dezembro de 2026), você cria onboarding dentro do app e o hospeda.** **A Community Edition gratuita mantém a marca Usertour: removê-la, ou ter SSO, log de auditoria ou login em duas etapas, exige licença paga.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Usertour pode usar um modelo de IA local?",
        "answer": "Talvez, mas a documentação não garante. Uma instância própria pode apontar a tradução por IA para qualquer endereço compatível com OpenAI; nenhum servidor de modelos local é citado ali, e não testamos nenhum.",
        "bullets": [
          "A tradução por IA fica desligada até um provedor ser configurado.",
          "Um servidor MCP permite que assistentes de código criem e publiquem tours.",
          "A versão em nuvem é uma opção hospedada à parte."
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
        "label": "Antes de instalar o Usertour",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Usertour?",
        "anchor": "what-is-usertour"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos de IA e modelos locais",
        "anchor": "local-ai"
      },
      {
        "label": "Preços e licença",
        "anchor": "pricing"
      },
      {
        "label": "Limites e pontos em aberto",
        "anchor": "limits"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Ferramentas relacionadas",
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
            "text": "O Usertour cria as janelas, guias passo a passo e pesquisas que explicam um app web aos usuários."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona um pequeno script ao app, monta a ajuda num editor visual e decide quem a vê; o servidor é do Usertour ou seu."
          }
        ],
        "items": [
          "Tipos de conteúdo: fluxos (tours), checklists, lançadores, banners, pesquisas e central de recursos.",
          "Licença: o código Community é MIT; o código corporativo do mesmo repositório tem licença própria.",
          "Fabricante: Usertour Inc., com termos regidos pela lei do Colorado.",
          "Atividade: a versão 0.9.10 adiciona exclusão de projetos e armazenamento local de arquivos em instalações próprias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "As afirmações sobre o produto vêm das páginas e do código do Usertour. A PromptQuorum não executou o software."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Usertour",
        "content": "**A instalação rápida com Docker Compose é para experimentar, não para produção.**",
        "items": [
          "Produção: o [guia de auto-hospedagem](https://docs.usertour.io/open-source/self-hosting/) recomenda Redis e PostgreSQL separados e a imagem Docker publicada.",
          "Segredos: o [arquivo compose](https://github.com/usertour/usertour/blob/main/docker-compose.yml) define a senha do banco como \"postgres\" e o [.env.example](https://github.com/usertour/usertour/blob/main/.env.example) define JWT_SECRET=test. Troque os dois.",
          "Limite de licença: segundo a [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise), o código das pastas corporativas só pode rodar em produção com assinatura.",
          "Relato de usuário: uma [issue aberta](https://github.com/usertour/usertour/issues/241) de novembro de 2025 descreve um fluxo que não roda no Safari 17.7.",
          "Alternativa para outra tarefa: se você precisa de ferramentas internas em vez de onboarding, veja o [ToolJet](/pt/power-local-llm/tooljet-review)."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "O que é o Usertour?",
        "content": [
          "**O Usertour é uma plataforma de onboarding que, segundo o README, concorre com serviços hospedados como Appcues e Userflow.** Um editor visual cria o conteúdo, regras de segmentação escolhem o público e a análise mostra visualizações e conclusões.",
          "Há ainda vários ambientes, como homologação e produção, histórico de versões, temas próprios, localização e integrações, inclusive webhooks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Você pode se cadastrar na nuvem ou rodar a versão 0.9.10 com Docker.**",
        "columns": [
          "Opção",
          "Link"
        ],
        "rows": [
          {
            "Opção": "Nuvem e site",
            "Link": "[usertour.io](https://www.usertour.io)"
          },
          {
            "Opção": "Auto-hospedado",
            "Link": "[guia do Docker](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "Opção": "Código-fonte",
            "Link": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "Opção": "Política de privacidade",
            "Link": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "Opção": "Termos de serviço",
            "Link": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "A auto-hospedagem exige Docker e Docker Compose. O arquivo Compose compila o app a partir do código e o serve na porta 8011."
      },
      "localAi": {
        "id": "local-ai",
        "title": "Recursos de IA e modelos locais",
        "content": "**Há dois recursos de IA, e ambos dependem do modelo que você escolher.**",
        "items": [
          "**Tradução por IA.** Instâncias próprias definem o provedor em [variáveis de ambiente](https://docs.usertour.io/open-source/env): Anthropic (padrão, com um modelo Claude), uma URL base compatível com OpenAI com chave opcional, ou AWS Bedrock. O texto dos seus tours vai para esse provedor.",
          "**Caminho para modelo local.** Essa URL base poderia apontar para um servidor no seu hardware. Segundo o [código-fonte](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts), ele precisa suportar saídas estruturadas.",
          "**Servidor MCP (beta).** Assistentes como Claude Code, Cursor ou Codex se conectam ao [endpoint MCP](https://docs.usertour.io/api-reference-v2/mcp) da sua instância e podem criar e publicar conteúdo. O que o assistente envia ao modelo dele é decidido por ele.",
          "**Na nuvem.** Segundo o [código](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts), a tradução por IA só existe nos planos pagos."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preços e licença",
        "content": "**Auto-hospedar a Community Edition não custa nada, inclusive em produção.**",
        "columns": [
          "Plano",
          "Preço mensal"
        ],
        "rows": [
          {
            "Plano": "Cloud Hobby",
            "Preço mensal": "$0: 5.000 sessões, 1 membro"
          },
          {
            "Plano": "Cloud Starter",
            "Preço mensal": "$59: 50.000 sessões, 3 membros"
          },
          {
            "Plano": "Cloud Growth",
            "Preço mensal": "$119: 100.000 sessões, 10 membros"
          },
          {
            "Plano": "Cloud Business",
            "Preço mensal": "$249: 200.000 sessões, membros ilimitados"
          },
          {
            "Plano": "Community auto-hospedada",
            "Preço mensal": "$0, licença MIT"
          },
          {
            "Plano": "Business / Enterprise auto-hospedada",
            "Preço mensal": "Preço não publicado"
          }
        ],
        "note": "Preços da nuvem conforme a [página de preços](https://www.usertour.io/pricing), cobrados em dólar pelo Usertour; no plano anual são anunciados dois meses grátis. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "limits": {
        "id": "limits",
        "title": "Limites e pontos em aberto",
        "items": [
          "**Hardware.** Não há dimensionamento de servidor publicado.",
          "**Telemetria.** O OpenTelemetry fica desligado até você definir um destino; as chaves do PostHog são opcionais.",
          "**Preço da auto-hospedagem paga.** Não achamos valor público.",
          "**Qualidade da IA.** Não testamos traduções com nenhum modelo, local ou não."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "Times que querem os dados de onboarding nos próprios servidores e conseguem operar serviços Docker.",
          "Produtos em que um selo visível do Usertour é aceitável na edição grátis.",
          "Não serve a quem espera um app de desktop ou funcionamento totalmente offline de imediato."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Ferramentas relacionadas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "O que faz no lugar"
        ],
        "rows": [
          {
            "Ferramenta": "[ToolJet](/pt/power-local-llm/tooljet-review)",
            "O que faz no lugar": "Ferramentas internas; a documentação só cita IA em nuvem"
          },
          {
            "Ferramenta": "[Budibase](/pt/power-local-llm/budibase-review)",
            "O que faz no lugar": "Apps e agentes internos com endpoints compatíveis com OpenAI"
          },
          {
            "Ferramenta": "[NocoBase](/pt/power-local-llm/nocobase-review)",
            "O que faz no lugar": "Apps de negócio sem código que podem usar Ollama"
          }
        ],
        "note": "Nosso diretório ainda não tem outra ferramenta de onboarding; estas são plataformas auto-hospedadas com outra finalidade."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "A instalação própria limita membros da equipe?",
            "a": "O código atual ignora o limite de membros fora do modo nuvem. Um relato aberto no GitHub, de outubro de 2026, ainda descreve um aviso para mudar de plano ao adicionar membros. ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "Usuários finais contam no preço da nuvem?",
            "a": "A página de preços os lista como ilimitados e mede sessões."
          },
          {
            "q": "Quais apps web podem usar?",
            "a": "Segundo o README, qualquer app que rode no navegador, inclusive de várias páginas."
          },
          {
            "q": "Há implantações prontas além do Docker Compose?",
            "a": "O README e a documentação também indicam Railway e Coolify."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Escolha o Usertour se quer tours de produto sob seu controle e tem quem cuide do servidor. Fique no plano em nuvem ou procure outra opção se não consegue manter PostgreSQL e Redis. Trate a tradução com modelo local como algo a testar, não como recurso documentado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do Usertour](https://github.com/usertour/usertour) — README, licenças, arquivo compose e código.",
          "[Versão v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 25 de dezembro de 2026.",
          "[Guia de auto-hospedagem](https://docs.usertour.io/open-source/self-hosting/) e [variáveis de ambiente](https://docs.usertour.io/open-source/env).",
          "[Licenças Business e Enterprise](https://docs.usertour.io/open-source/business-enterprise)",
          "[Preços](https://www.usertour.io/pricing), [termos](https://www.usertour.io/terms) — lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do ToolJet](/pt/power-local-llm/tooljet-review)",
          "[Análise do Budibase](/pt/power-local-llm/budibase-review)",
          "[Diretório de software de IA local](/pt/directory)"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-ar.webp",
    "title": "استضافة Usertour ذاتيًا: ما يتطلب رخصة مدفوعة",
    "seoTitle": "استضافة Usertour ذاتيًا: ما الذي يتطلب رخصة مدفوعة",
    "intro": "Usertour منصة مفتوحة المصدر لإنشاء جولات المنتج وقوائم المهام والاستبيانات داخل تطبيقات الويب، كخدمة مستضافة أو على خادمك. تستند هذه المراجعة إلى [usertour.io](https://www.usertour.io) والوثائق الرسمية و[المستودع](https://github.com/usertour/usertour)، التي اطّلعنا عليها في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Usertour أو اختباره.",
    "metaDescription": "نسخة Usertour المستضافة ذاتيًا مجانية (MIT)، لكن إزالة العلامة أو إضافة SSO تتطلب رخصة. ما الذي ترسله ميزات الذكاء الاصطناعي ولمن.",
    "twitterDescription": "نسخة Usertour المستضافة ذاتيًا مجانية (MIT)، لكن إزالة العلامة أو إضافة SSO تتطلب رخصة. ما الذي ترسله ميزات الذكاء الاصطناعي ولمن.",
    "audience": "فرق المنتج والهندسة التي تريد إعداد المستخدمين على بنيتها الخاصة وتحتاج إلى معرفة حدود النسخة المجانية وطريقة ربط الذكاء الاصطناعي وما يجب تأمينه أولًا.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Usertour",
    "targetKeywords": [
      "مراجعة Usertour",
      "استضافة usertour ذاتيا",
      "رخصة usertour",
      "أسعار usertour",
      "جولة منتج مفتوحة المصدر",
      "usertour ذكاء اصطناعي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح Usertour (الإصدار 0.9.10 الصادر في 25 ديسمبر 2026) بناء إعداد المستخدمين داخل التطبيق واستضافته بنفسك.** **تحتفظ نسخة Community المجانية بعلامة Usertour: إزالتها أو إضافة SSO أو سجل التدقيق أو التحقق بخطوتين تتطلب رخصة مدفوعة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Usertour استخدام نموذج ذكاء اصطناعي محلي؟",
        "answer": "ربما، لكن الوثائق لا تعد بذلك. يمكن للنسخة المستضافة ذاتيًا توجيه الترجمة الآلية إلى أي عنوان متوافق مع OpenAI، ولا تذكر الوثائق أي خادم نماذج محلي ولم نختبر أيًا منها.",
        "bullets": [
          "تبقى الترجمة بالذكاء الاصطناعي معطلة حتى يُضبط مزوّد.",
          "يتيح خادم MCP لمساعدي البرمجة إنشاء الجولات ونشرها.",
          "النسخة السحابية خيار مستضاف منفصل."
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
        "label": "قبل تثبيت Usertour",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Usertour؟",
        "anchor": "what-is-usertour"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات الذكاء الاصطناعي والنماذج المحلية",
        "anchor": "local-ai"
      },
      {
        "label": "الأسعار والرخصة",
        "anchor": "pricing"
      },
      {
        "label": "القيود والنقاط المفتوحة",
        "anchor": "limits"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "أدوات ذات صلة",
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
            "text": "Usertour أداة لبناء النوافذ المنبثقة والأدلة خطوة بخطوة والاستبيانات التي تشرح تطبيق الويب لمستخدميه."
          },
          {
            "type": "plain-terms",
            "text": "تضيف نصًا برمجيًا صغيرًا إلى تطبيقك، وتصمم المساعدة في محرر مرئي، وتحدد من يراها؛ والخادم إما خادم Usertour أو خادمك."
          }
        ],
        "items": [
          "أنواع المحتوى: المسارات (الجولات) وقوائم المهام وأزرار الإطلاق والشرائط والاستبيانات ومركز الموارد.",
          "الرخصة: شيفرة Community برخصة MIT، وشيفرة المؤسسات في المستودع نفسه برخصة خاصة.",
          "الشركة: Usertour Inc.، وتخضع الشروط لقانون ولاية كولورادو.",
          "النشاط: يضيف الإصدار 0.9.10 حذف المشاريع وتخزين الملفات محليًا في التثبيتات الذاتية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "المعلومات عن المنتج مأخوذة من صفحات Usertour وشيفرته. لم تشغّل PromptQuorum البرنامج."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Usertour",
        "content": "**إعداد Docker Compose السريع مخصص للتجربة لا للإنتاج.**",
        "items": [
          "الإنتاج: ينصح [دليل الاستضافة الذاتية](https://docs.usertour.io/open-source/self-hosting/) بخدمتي Redis وPostgreSQL منفصلتين وبصورة Docker المنشورة.",
          "الأسرار: يضبط [ملف compose](https://github.com/usertour/usertour/blob/main/docker-compose.yml) كلمة مرور قاعدة البيانات على \"postgres\"، ويضبط [‎.env.example](https://github.com/usertour/usertour/blob/main/.env.example) القيمة JWT_SECRET=test. غيّر الاثنين.",
          "حدود الرخصة: وفق [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise)، لا تُستخدم شيفرة مجلدات المؤسسات في الإنتاج إلا باشتراك.",
          "بلاغ مستخدم: تصف [مشكلة مفتوحة](https://github.com/usertour/usertour/issues/241) من نوفمبر 2025 مسارًا لا يعمل على Safari 17.7.",
          "بديل لمهمة مختلفة: إذا كنت تحتاج أدوات داخلية بدلًا من إعداد المستخدمين فانظر [ToolJet](/ar/power-local-llm/tooljet-review)."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "ما هو Usertour؟",
        "content": [
          "**Usertour منصة لإعداد المستخدمين تنافس، وفق ملف README، خدمات مستضافة مثل Appcues وUserflow.** ينشئ المحررُ المرئي المحتوى، وتختار قواعد الاستهداف الجمهور، وتعرض التحليلات المشاهدات والإكمال.",
          "ويتضمن بيئات متعددة مثل الاختبار والإنتاج، وسجل الإصدارات، وسمات مخصصة، وتعدد اللغات، وتكاملات منها Webhooks."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**يمكنك التسجيل في السحابة أو تشغيل الإصدار 0.9.10 عبر Docker.**",
        "columns": [
          "الخيار",
          "الرابط"
        ],
        "rows": [
          {
            "الخيار": "السحابة والموقع",
            "الرابط": "[usertour.io](https://www.usertour.io)"
          },
          {
            "الخيار": "استضافة ذاتية",
            "الرابط": "[دليل Docker](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "الرابط": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "الرابط": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "الخيار": "شروط الخدمة",
            "الرابط": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "تتطلب الاستضافة الذاتية Docker وDocker Compose. يبني ملف Compose التطبيق من المصدر ويقدمه على المنفذ 8011."
      },
      "localAi": {
        "id": "local-ai",
        "title": "ميزات الذكاء الاصطناعي والنماذج المحلية",
        "content": "**هناك ميزتان للذكاء الاصطناعي، وكلتاهما تعتمد على النموذج الذي تختاره.**",
        "items": [
          "**الترجمة بالذكاء الاصطناعي.** تحدد النسخ الذاتية المزوّد عبر [متغيرات البيئة](https://docs.usertour.io/open-source/env): Anthropic (الافتراضي، بنموذج Claude) أو عنوان أساسي متوافق مع OpenAI بمفتاح اختياري أو AWS Bedrock. ويُرسل نص جولاتك إلى ذلك المزوّد.",
          "**طريق النموذج المحلي.** يمكن للعنوان الأساسي أن يشير إلى خادم على عتادك. وتشترط [الشيفرة](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts) دعم المخرجات المنظمة.",
          "**خادم MCP (تجريبي).** يتصل مساعدون مثل Claude Code وCursor وCodex بـ[نقطة MCP](https://docs.usertour.io/api-reference-v2/mcp) في نسختك ويمكنهم إنشاء المحتوى ونشره. وما يرسله المساعد إلى نموذجه يقرره هو.",
          "**في السحابة.** وفق [الشيفرة](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts)، الترجمة بالذكاء الاصطناعي للخطط المدفوعة فقط."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "الأسعار والرخصة",
        "content": "**استضافة نسخة Community ذاتيًا مجانية، حتى في الإنتاج.**",
        "columns": [
          "الخطة",
          "السعر الشهري"
        ],
        "rows": [
          {
            "الخطة": "Cloud Hobby",
            "السعر الشهري": "$0: ‏5,000 جلسة وعضو واحد"
          },
          {
            "الخطة": "Cloud Starter",
            "السعر الشهري": "$59: ‏50,000 جلسة و3 أعضاء"
          },
          {
            "الخطة": "Cloud Growth",
            "السعر الشهري": "$119: ‏100,000 جلسة و10 أعضاء"
          },
          {
            "الخطة": "Cloud Business",
            "السعر الشهري": "$249: ‏200,000 جلسة وأعضاء بلا حد"
          },
          {
            "الخطة": "Community ذاتية",
            "السعر الشهري": "$0 برخصة MIT"
          },
          {
            "الخطة": "Business / Enterprise ذاتية",
            "السعر الشهري": "السعر غير منشور"
          }
        ],
        "note": "أسعار السحابة من [صفحة الأسعار](https://www.usertour.io/pricing) وتحصّلها Usertour بالدولار، ويُعلن عن شهرين مجانيين عند الدفع السنوي."
      },
      "limits": {
        "id": "limits",
        "title": "القيود والنقاط المفتوحة",
        "items": [
          "**العتاد.** لا توجد مواصفات منشورة للخادم.",
          "**القياس عن بُعد.** يبقى OpenTelemetry معطلًا حتى تحدد وجهة، ومفاتيح PostHog اختيارية.",
          "**سعر الاستضافة الذاتية المدفوعة.** لم نعثر على رقم معلن.",
          "**جودة الذكاء الاصطناعي.** لم نختبر الترجمة مع أي نموذج محلي أو غيره."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "للفرق التي تريد بقاء بيانات الإعداد على خوادمها وتستطيع تشغيل خدمات Docker.",
          "للمنتجات التي تقبل ظهور علامة Usertour في النسخة المجانية.",
          "لا يناسب من يتوقع تطبيق سطح مكتب أو تشغيلًا دون اتصال بالكامل منذ البداية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "أدوات ذات صلة",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "ما تفعله بدلًا من ذلك"
        ],
        "rows": [
          {
            "الأداة": "[ToolJet](/ar/power-local-llm/tooljet-review)",
            "ما تفعله بدلًا من ذلك": "أدوات داخلية، ووثائقها تذكر ذكاءً سحابيًا فقط"
          },
          {
            "الأداة": "[Budibase](/ar/power-local-llm/budibase-review)",
            "ما تفعله بدلًا من ذلك": "تطبيقات ووكلاء داخليون بنقاط متوافقة مع OpenAI"
          },
          {
            "الأداة": "[NocoBase](/ar/power-local-llm/nocobase-review)",
            "ما تفعله بدلًا من ذلك": "تطبيقات أعمال دون برمجة يمكنها استخدام Ollama"
          }
        ],
        "note": "لا يضم دليلنا أداة إعداد مستخدمين أخرى بعد، وهذه منصات ذاتية الاستضافة لغرض مختلف."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تحد النسخة الذاتية من عدد أعضاء الفريق؟",
            "a": "تتجاوز الشيفرة الحالية حد الأعضاء خارج وضع السحابة. لكن يوجد على GitHub بلاغ مفتوح من أكتوبر 2026 يصف رسالة تطلب ترقية الخطة عند إضافة أعضاء. ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "هل يدخل المستخدمون النهائيون في سعر السحابة؟",
            "a": "تذكر صفحة الأسعار أن عددهم غير محدود وأن القياس بالجلسات."
          },
          {
            "q": "ما تطبيقات الويب التي يمكنها استخدامه؟",
            "a": "وفق README، أي تطبيق يعمل في المتصفح، ومنها المواقع متعددة الصفحات."
          },
          {
            "q": "هل توجد طرق نشر جاهزة غير Docker Compose؟",
            "a": "يشير README والوثائق أيضًا إلى النشر عبر Railway وCoolify."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "اختر Usertour إذا أردت جولات منتج تحت سيطرتك ولديك من يشغّل الخادم. ابقَ على الخطة السحابية أو ابحث عن غيره إن لم تستطع صيانة PostgreSQL وRedis. وتعامل مع الترجمة بنموذج محلي كأمر يحتاج تجربة لا كميزة موثقة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Usertour](https://github.com/usertour/usertour) — ملف README والرخص وملف compose والشيفرة.",
          "[الإصدار v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 25 ديسمبر 2026.",
          "[دليل الاستضافة الذاتية](https://docs.usertour.io/open-source/self-hosting/) و[متغيرات البيئة](https://docs.usertour.io/open-source/env).",
          "[رخص Business وEnterprise](https://docs.usertour.io/open-source/business-enterprise)",
          "[الأسعار](https://www.usertour.io/pricing) و[الشروط](https://www.usertour.io/terms) — 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ToolJet](/ar/power-local-llm/tooljet-review)",
          "[مراجعة Budibase](/ar/power-local-llm/budibase-review)",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-zh.webp",
    "title": "自托管 Usertour：哪些功能仍需付费许可",
    "seoTitle": "自托管 Usertour：哪些功能仍需付费许可证",
    "intro": "Usertour 是一个开源平台，用于在网页应用中制作产品引导、清单和问卷，可用托管服务，也可部署在自己的服务器上。本评测依据 [usertour.io](https://www.usertour.io)、官方文档和[代码仓库](https://github.com/usertour/usertour)，查阅日期为2026年12月25日。PromptQuorum 未安装或测试 Usertour。",
    "metaDescription": "自托管 Usertour 社区版采用 MIT 许可、免费使用，但去除品牌标识或启用单点登录需购买许可。本文说明 AI 功能把数据发往哪里、能否接本地模型。",
    "twitterDescription": "自托管 Usertour 社区版采用 MIT 许可、免费使用，但去除品牌标识或启用单点登录需购买许可。本文说明 AI 功能把数据发往哪里、能否接本地模型。",
    "audience": "想在自己的基础设施上做用户引导、需要了解免费版范围、AI 功能接入方式以及首要安全事项的产品与研发团队。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Usertour 评测",
    "targetKeywords": [
      "Usertour 评测",
      "usertour 自托管",
      "usertour 许可",
      "usertour 价格",
      "开源产品引导",
      "usertour ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Usertour（版本 0.9.10，2026年12月25日发布）可用来制作应用内引导并自行托管。** **免费的社区版保留 Usertour 标识：去除标识，或启用单点登录、审计日志、两步验证，需要付费许可。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Usertour 能用本地 AI 模型吗？",
        "answer": "有可能，但文档没有承诺。自托管实例可把 AI 翻译指向任意 OpenAI 兼容地址；文档未列出任何本地模型服务器，我们也没有测试。",
        "bullets": [
          "配置服务商之前，AI 翻译处于关闭状态。",
          "MCP 服务器可让编程助手创建并发布引导内容。",
          "云端版本是另一种托管选择。"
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
        "label": "安装 Usertour 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Usertour 是什么",
        "anchor": "what-is-usertour"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "AI 功能与本地模型",
        "anchor": "local-ai"
      },
      {
        "label": "价格与许可",
        "anchor": "pricing"
      },
      {
        "label": "限制与待确认事项",
        "anchor": "limits"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "相关工具",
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
            "text": "Usertour 用于制作向用户解释网页应用的弹窗、分步引导和问卷。"
          },
          {
            "type": "plain-terms",
            "text": "在应用中加入一小段脚本，用可视化编辑器设计内容并决定展示给谁；服务器可用 Usertour 的，也可用自己的。"
          }
        ],
        "items": [
          "内容类型：流程（导览）、清单、启动器、横幅、问卷和资源中心。",
          "许可证：社区部分为 MIT；同一仓库中的企业代码另有许可。",
          "开发商：Usertour Inc.，服务条款适用科罗拉多州法律。",
          "更新动态：0.9.10 新增项目删除，以及自托管的本地文件存储。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "产品相关说法来自 Usertour 的页面与源代码。PromptQuorum 没有运行该软件。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Usertour 之前",
        "content": "**快速的 Docker Compose 部署适合试用，不适合生产环境。**",
        "items": [
          "生产环境：[自托管指南](https://docs.usertour.io/open-source/self-hosting/)建议使用独立的 Redis 和 PostgreSQL 服务以及官方发布的 Docker 镜像。",
          "密钥：[compose 文件](https://github.com/usertour/usertour/blob/main/docker-compose.yml)把数据库密码设为“postgres”，[.env.example](https://github.com/usertour/usertour/blob/main/.env.example)设 JWT_SECRET=test，两者都应更换。",
          "许可界限：据 [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise)，企业目录中的代码用于生产须有订阅。",
          "用户报告：一个2025年11月的[未关闭问题](https://github.com/usertour/usertour/issues/241)称流程在 Safari 17.7 上无法运行。",
          "需求不同时：如果要的是内部工具而非用户引导，可看 [ToolJet](/zh/power-local-llm/tooljet-review)。"
        ],
        "note": "查阅日期：2026年12月25日。"
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "Usertour 是什么",
        "content": [
          "**Usertour 是一个用户引导平台，README 称其可替代 Appcues、Userflow 等托管服务。** 可视化编辑器制作内容，定向规则选择受众，数据分析展示浏览与完成情况。",
          "此外还支持预发布与生产等多环境、版本历史、自定义主题、多语言以及包括 Webhook 在内的集成。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**可以注册云服务，或用 Docker 运行 0.9.10 版。**",
        "columns": [
          "方式",
          "链接"
        ],
        "rows": [
          {
            "方式": "云服务与官网",
            "链接": "[usertour.io](https://www.usertour.io)"
          },
          {
            "方式": "自托管",
            "链接": "[Docker 指南](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "方式": "源代码",
            "链接": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "方式": "隐私政策",
            "链接": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "方式": "服务条款",
            "链接": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "自托管需要 Docker 和 Docker Compose。Compose 文件从源代码构建应用，并在 8011 端口提供服务。"
      },
      "localAi": {
        "id": "local-ai",
        "title": "AI 功能与本地模型",
        "content": "**AI 功能有两项，都取决于你选用的模型。**",
        "items": [
          "**AI 翻译。**自托管实例在[环境变量](https://docs.usertour.io/open-source/env)中指定服务商：Anthropic（默认，使用 Claude 模型）、OpenAI 兼容基础地址（密钥可选）或 AWS Bedrock。引导内容的文字会发送给该服务商。",
          "**接本地模型的途径。**该基础地址可以指向自己硬件上的服务器。[源代码](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts)要求其支持结构化输出。",
          "**MCP 服务器（测试版）。**Claude Code、Cursor、Codex 等助手连接实例的 [MCP 端点](https://docs.usertour.io/api-reference-v2/mcp)即可创建并发布内容。助手向其模型发送什么由助手决定。",
          "**云端情形。**据[代码](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts)，AI 翻译仅限付费套餐。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可",
        "content": "**自托管社区版免费，用于生产环境也一样。**",
        "columns": [
          "套餐",
          "月费"
        ],
        "rows": [
          {
            "套餐": "云端 Hobby",
            "月费": "$0：5,000 次会话，1 人"
          },
          {
            "套餐": "云端 Starter",
            "月费": "$59：50,000 次会话，3 人"
          },
          {
            "套餐": "云端 Growth",
            "月费": "$119：100,000 次会话，10 人"
          },
          {
            "套餐": "云端 Business",
            "月费": "$249：200,000 次会话，不限人数"
          },
          {
            "套餐": "自托管社区版",
            "月费": "$0，MIT 许可"
          },
          {
            "套餐": "自托管 Business / Enterprise",
            "月费": "价格未公开"
          }
        ],
        "note": "云端价格来自[价格页面](https://www.usertour.io/pricing)，由 Usertour 以美元收取；官方宣传年付可免两个月。"
      },
      "limits": {
        "id": "limits",
        "title": "限制与待确认事项",
        "items": [
          "**硬件。**未公布服务器配置要求。",
          "**遥测。**设置接收端之前 OpenTelemetry 处于关闭状态；PostHog 密钥为可选项。",
          "**付费自托管价格。**未找到公开报价。",
          "**AI 质量。**无论是否本地模型，我们都未测试翻译效果。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "希望引导数据留在自己服务器、并能运维 Docker 服务的团队。",
          "免费版中可接受显示 Usertour 标识的产品。",
          "不适合期待桌面应用或开箱即全离线运行的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "相关工具",
        "itemHeadings": true,
        "columns": [
          "工具",
          "替代用途"
        ],
        "rows": [
          {
            "工具": "[ToolJet](/zh/power-local-llm/tooljet-review)",
            "替代用途": "搭建内部工具，文档只列出云端 AI"
          },
          {
            "工具": "[Budibase](/zh/power-local-llm/budibase-review)",
            "替代用途": "内部应用与代理，支持 OpenAI 兼容端点"
          },
          {
            "工具": "[NocoBase](/zh/power-local-llm/nocobase-review)",
            "替代用途": "可用 Ollama 的无代码业务应用"
          }
        ],
        "note": "本目录暂无其他用户引导工具；以上是用途不同的自托管开发平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "自托管会限制团队人数吗？",
            "a": "当前代码在非云端模式下不执行人数限制。但 GitHub 上有一条2026年10月的未关闭报告，称添加成员时仍提示升级套餐。 ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "最终用户数影响云端价格吗？",
            "a": "价格页面将最终用户列为不限量，按会话计量。"
          },
          {
            "q": "哪些网页应用可以使用？",
            "a": "README 称凡在浏览器中运行的应用均可，包括多页面网站。"
          },
          {
            "q": "除 Docker Compose 外还有现成部署方式吗？",
            "a": "README 和文档还提到 Railway 与 Coolify 部署。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想自己掌控产品引导，且有人维护服务器，可以选 Usertour。若无力维护 PostgreSQL 和 Redis，请用云套餐或另寻方案。用本地模型翻译应视为需要自行验证的做法，而非有文档支持的功能。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Usertour 仓库](https://github.com/usertour/usertour) — README、许可证、compose 文件与源代码。",
          "[版本 v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 2026年12月25日。",
          "[自托管指南](https://docs.usertour.io/open-source/self-hosting/)与[环境变量](https://docs.usertour.io/open-source/env)。",
          "[Business 与 Enterprise 许可](https://docs.usertour.io/open-source/business-enterprise)",
          "[价格](https://www.usertour.io/pricing)、[条款](https://www.usertour.io/terms) — 2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ToolJet 评测](/zh/power-local-llm/tooljet-review)",
          "[Budibase 评测](/zh/power-local-llm/budibase-review)",
          "[本地 AI 软件目录](/zh/directory)"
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
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/usertour-review-hero-ko.webp",
    "title": "Usertour 셀프 호스팅: 유료 라이선스가 필요한 것",
    "seoTitle": "Usertour 셀프 호스팅에 라이선스가 필요한 기능",
    "intro": "Usertour는 웹 애플리케이션 안에서 제품 투어, 체크리스트, 설문을 만드는 오픈소스 플랫폼으로, 호스팅 서비스나 자체 서버로 사용할 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 [usertour.io](https://www.usertour.io), 공식 문서, [저장소](https://github.com/usertour/usertour)를 근거로 합니다. PromptQuorum은 Usertour를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "셀프 호스팅 Usertour는 MIT 라이선스로 무료지만 브랜드 제거나 SSO에는 유료 라이선스가 필요합니다. AI 기능의 전송 대상과 로컬 모델 사용을 정리했습니다.",
    "twitterDescription": "셀프 호스팅 Usertour는 MIT 라이선스로 무료지만 브랜드 제거나 SSO에는 유료 라이선스가 필요합니다. AI 기능의 전송 대상과 로컬 모델 사용을 정리했습니다.",
    "audience": "자체 인프라에서 온보딩을 운영하려 하며 무료판의 범위, AI 기능 연결 방식, 먼저 보호해야 할 항목을 알아야 하는 제품·개발 팀을 위한 글입니다.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Usertour 리뷰",
    "targetKeywords": [
      "Usertour 리뷰",
      "usertour 셀프 호스팅",
      "usertour 라이선스",
      "usertour 가격",
      "오픈소스 제품 투어",
      "usertour ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Usertour(버전 0.9.10, 2026년 12월 25일 출시)로 앱 내 온보딩을 만들고 직접 호스팅할 수 있습니다.** **무료 Community Edition에는 Usertour 브랜드 표시가 남습니다. 제거하거나 SSO, 감사 로그, 2단계 인증을 쓰려면 유료 라이선스가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Usertour에서 로컬 AI 모델을 쓸 수 있습니까?",
        "answer": "가능할 수 있지만 문서가 보장하지는 않습니다. 셀프 호스팅 인스턴스는 AI 번역을 OpenAI 호환 주소로 지정할 수 있습니다. 문서에는 로컬 모델 서버가 언급되어 있지 않으며 직접 시험하지도 않았습니다.",
        "bullets": [
          "제공자를 설정하기 전에는 AI 번역이 꺼져 있습니다.",
          "MCP 서버로 코딩 어시스턴트가 투어를 만들고 게시할 수 있습니다.",
          "클라우드 버전은 별도의 호스팅 선택지입니다."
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
        "label": "Usertour를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Usertour란 무엇입니까",
        "anchor": "what-is-usertour"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "AI 기능과 로컬 모델",
        "anchor": "local-ai"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "pricing"
      },
      {
        "label": "한계와 남은 질문",
        "anchor": "limits"
      },
      {
        "label": "어떤 팀에 맞습니까",
        "anchor": "who-should-use"
      },
      {
        "label": "관련 도구",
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
            "text": "Usertour는 웹 앱 사용법을 안내하는 팝업, 단계별 가이드, 설문을 만드는 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱에 작은 스크립트를 추가하고 시각 편집기에서 안내를 만든 뒤 누가 볼지 정합니다. 서버는 Usertour 것이든 직접 운영하는 것이든 됩니다."
          }
        ],
        "items": [
          "콘텐츠 유형: 플로(투어), 체크리스트, 런처, 배너, 설문, 리소스 센터.",
          "라이선스: Community 코드는 MIT이며, 같은 저장소의 엔터프라이즈 코드는 별도 라이선스입니다.",
          "제작사: Usertour Inc., 약관은 콜로라도주 법을 따릅니다.",
          "최근 변화: 0.9.10에서 프로젝트 삭제와 셀프 호스팅용 로컬 파일 저장이 추가되었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "제품에 관한 설명은 Usertour의 페이지와 소스 코드에서 가져온 것입니다. PromptQuorum은 소프트웨어를 실행하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Usertour를 설치하기 전에",
        "content": "**간단한 Docker Compose 구성은 체험용이며 운영용이 아닙니다.**",
        "items": [
          "운영 환경: [셀프 호스팅 안내](https://docs.usertour.io/open-source/self-hosting/)는 Redis와 PostgreSQL을 분리하고 공개 Docker 이미지를 쓰라고 권장합니다.",
          "비밀 값: [compose 파일](https://github.com/usertour/usertour/blob/main/docker-compose.yml)의 DB 비밀번호는 \"postgres\"이고 [.env.example](https://github.com/usertour/usertour/blob/main/.env.example)은 JWT_SECRET=test입니다. 둘 다 바꾸십시오.",
          "라이선스 경계: [LICENSE.enterprise](https://github.com/usertour/usertour/blob/main/LICENSE.enterprise)에 따라 enterprise 디렉터리 코드는 구독이 있어야 운영에 쓸 수 있습니다.",
          "사용자 보고: 2025년 11월의 [열린 이슈](https://github.com/usertour/usertour/issues/241)는 Safari 17.7에서 플로가 작동하지 않는다고 설명합니다.",
          "용도가 다르다면: 온보딩이 아니라 사내 도구가 필요하면 [ToolJet](/ko/power-local-llm/tooljet-review)을 살펴보십시오."
        ],
        "note": "2026년 12월 25일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-usertour",
        "title": "Usertour란 무엇입니까",
        "content": [
          "**Usertour는 README에 따르면 Appcues, Userflow 같은 호스팅 서비스와 경쟁하는 온보딩 플랫폼입니다.** 시각 편집기로 콘텐츠를 만들고, 타기팅 규칙으로 대상을 고르며, 분석에서 조회와 완료를 확인합니다.",
          "스테이징과 운영 등 여러 환경, 버전 기록, 사용자 테마, 다국어, 웹훅을 포함한 연동 기능도 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**클라우드에 가입하거나 버전 0.9.10을 Docker로 실행합니다.**",
        "columns": [
          "선택지",
          "링크"
        ],
        "rows": [
          {
            "선택지": "클라우드 및 웹사이트",
            "링크": "[usertour.io](https://www.usertour.io)"
          },
          {
            "선택지": "셀프 호스팅",
            "링크": "[Docker 안내](https://docs.usertour.io/open-source/self-hosting/)"
          },
          {
            "선택지": "소스 코드",
            "링크": "[github.com/usertour/usertour](https://github.com/usertour/usertour)"
          },
          {
            "선택지": "개인정보처리방침",
            "링크": "[usertour.io/privacy](https://www.usertour.io/privacy)"
          },
          {
            "선택지": "서비스 약관",
            "링크": "[usertour.io/terms](https://www.usertour.io/terms)"
          }
        ],
        "note": "셀프 호스팅에는 Docker와 Docker Compose가 필요합니다. Compose 파일은 소스에서 앱을 빌드해 8011 포트로 제공합니다."
      },
      "localAi": {
        "id": "local-ai",
        "title": "AI 기능과 로컬 모델",
        "content": "**AI 기능은 두 가지이며 모두 직접 고른 모델에 의존합니다.**",
        "items": [
          "**AI 번역.** 셀프 호스팅에서는 [환경 변수](https://docs.usertour.io/open-source/env)로 제공자를 정합니다. Anthropic(기본값, Claude 모델), 키가 선택인 OpenAI 호환 기본 URL, AWS Bedrock입니다. 투어 문구가 그 제공자로 전송됩니다.",
          "**로컬 모델 경로.** 기본 URL은 자체 장비의 서버를 가리킬 수 있습니다. [소스 코드](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/ai/services/ai.service.ts)상 구조화 출력을 지원해야 합니다.",
          "**MCP 서버(베타).** Claude Code, Cursor, Codex 같은 어시스턴트가 인스턴스의 [MCP 엔드포인트](https://docs.usertour.io/api-reference-v2/mcp)에 연결해 콘텐츠를 만들고 게시할 수 있습니다. 어시스턴트가 모델에 보내는 내용은 어시스턴트가 결정합니다.",
          "**클라우드.** [코드](https://github.com/usertour/usertour/blob/main/apps/server/src/modules/localizations/services/machine-translation.service.ts)상 AI 번역은 유료 요금제에서만 제공됩니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": "**Community Edition 셀프 호스팅은 운영 환경에서도 무료입니다.**",
        "columns": [
          "요금제",
          "월 요금"
        ],
        "rows": [
          {
            "요금제": "Cloud Hobby",
            "월 요금": "$0: 세션 5,000건, 1명"
          },
          {
            "요금제": "Cloud Starter",
            "월 요금": "$59: 세션 50,000건, 3명"
          },
          {
            "요금제": "Cloud Growth",
            "월 요금": "$119: 세션 100,000건, 10명"
          },
          {
            "요금제": "Cloud Business",
            "월 요금": "$249: 세션 200,000건, 인원 무제한"
          },
          {
            "요금제": "셀프 호스팅 Community",
            "월 요금": "$0, MIT 라이선스"
          },
          {
            "요금제": "셀프 호스팅 Business / Enterprise",
            "월 요금": "가격 비공개"
          }
        ],
        "note": "클라우드 가격은 [가격 페이지](https://www.usertour.io/pricing) 기준이며 Usertour가 미국 달러로 청구합니다. 연간 결제 시 2개월 무료라고 안내합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "limits": {
        "id": "limits",
        "title": "한계와 남은 질문",
        "items": [
          "**하드웨어.** 서버 사양 기준이 공개되어 있지 않습니다.",
          "**원격 측정.** 수집 대상을 설정하기 전에는 OpenTelemetry가 꺼져 있고 PostHog 키는 선택 사항입니다.",
          "**유료 셀프 호스팅 가격.** 공개된 금액을 찾지 못했습니다.",
          "**AI 품질.** 로컬이든 아니든 번역 결과는 시험하지 않았습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "어떤 팀에 맞습니까",
        "items": [
          "온보딩 데이터를 자체 서버에 두고 Docker 서비스를 운영할 수 있는 팀.",
          "무료판에서 Usertour 표시가 보여도 괜찮은 제품.",
          "데스크톱 앱이나 처음부터 완전한 오프라인 구성을 기대하는 사람에게는 맞지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "관련 도구",
        "itemHeadings": true,
        "columns": [
          "도구",
          "대신 하는 일"
        ],
        "rows": [
          {
            "도구": "[ToolJet](/ko/power-local-llm/tooljet-review)",
            "대신 하는 일": "사내 도구 제작, 문서상 AI는 클라우드만"
          },
          {
            "도구": "[Budibase](/ko/power-local-llm/budibase-review)",
            "대신 하는 일": "OpenAI 호환 엔드포인트를 쓰는 사내 앱과 에이전트"
          },
          {
            "도구": "[NocoBase](/ko/power-local-llm/nocobase-review)",
            "대신 하는 일": "Ollama를 쓸 수 있는 노코드 업무 앱"
          }
        ],
        "note": "디렉터리에는 아직 다른 온보딩 도구가 없으며, 이들은 용도가 다른 셀프 호스팅 빌더입니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "셀프 호스팅에서도 팀원 수가 제한됩니까?",
            "a": "현재 코드는 클라우드 모드가 아니면 인원 제한을 적용하지 않습니다. 다만 GitHub에는 팀원을 추가할 때 업그레이드 안내가 뜬다는 2026년 10월의 미해결 보고가 있습니다. ([#583](https://github.com/usertour/usertour/issues/583))"
          },
          {
            "q": "최종 사용자 수가 클라우드 가격에 영향을 줍니까?",
            "a": "가격 페이지는 최종 사용자를 무제한으로 표시하고 세션 수로 계산합니다."
          },
          {
            "q": "어떤 웹 앱에서 사용할 수 있습니까?",
            "a": "README에 따르면 브라우저에서 동작하는 앱이면 여러 페이지 구성도 됩니다."
          },
          {
            "q": "Docker Compose 외에 준비된 배포 방법이 있습니까?",
            "a": "README와 문서는 Railway와 Coolify 배포도 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "제품 투어를 직접 통제하고 싶고 서버를 운영할 사람이 있다면 Usertour를 선택할 만합니다. PostgreSQL과 Redis를 관리하기 어렵다면 클라우드 요금제나 다른 방법을 고려하십시오. 로컬 모델 번역은 문서화된 기능이 아니라 직접 확인해야 할 사항입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Usertour 저장소](https://github.com/usertour/usertour) — README, 라이선스, compose 파일, 소스.",
          "[릴리스 v0.9.10](https://github.com/usertour/usertour/releases/tag/v0.9.10) — 2026년 12월 25일.",
          "[셀프 호스팅 안내](https://docs.usertour.io/open-source/self-hosting/)와 [환경 변수](https://docs.usertour.io/open-source/env).",
          "[Business·Enterprise 라이선스](https://docs.usertour.io/open-source/business-enterprise)",
          "[가격](https://www.usertour.io/pricing), [약관](https://www.usertour.io/terms) — 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ToolJet 리뷰](/ko/power-local-llm/tooljet-review)",
          "[Budibase 리뷰](/ko/power-local-llm/budibase-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
