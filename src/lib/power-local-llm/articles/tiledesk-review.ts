// Tiledesk Review: Beta Docker Compose and a Default Admin Login
// Slug: tiledesk-review
// Companion to: chatwoot-review, chattermate-review, typebot-review, flowise-ai-visual-workflow-builder-review
// Sources (all read 2026-12-25, no hands-on testing): tiledesk.com (home, install, pricing, privacy, terms), Tiledesk/tiledesk
// (README, LICENSE, Compose guide and file), Tiledesk/tiledesk-dashboard and design-studio, developer.tiledesk.com (hardware),
// npm @tiledesk/tiledesk-server 3.9.0. Cloud prices are billed by the vendor in EUR; no store or hardware prices.
// No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://tiledesk.com",
    nugget: {
      angle: "human handover built in",
      fact: "Tiledesk's website says AI agents are built with humans in the loop, with a visual design studio, channels such as web and WhatsApp and handover to a person.",
      sourceUrl: "https://tiledesk.com",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Tiledesk Review: AI Chat Agents With Human Handover",
    seoTitle: "Tiledesk Review: AI Chat Agents With Human Handover",
    intro: "Tiledesk is a platform for AI agents and live chat from Tiledesk S.r.l. in Italy. You can use the company's cloud or host it yourself. This review draws on the website, developer documentation and npm package, read on 1 January 2027; details from the GitHub files were read on 25 December 2026.",
    metaDescription: "Tiledesk pairs a visual AI agent builder with human handover on web and WhatsApp. The maker says on-premises setups can use Llama or Mistral models.",
    twitterDescription: "Tiledesk review: AI agents and human staff in one system, cloud or self-hosted, with open models according to the maker.",
    audience: "Teams that want a customer-chat agent on their own server and need to know what the default setup does before they expose it.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Tiledesk review",
    targetKeywords: [
      "tiledesk review",
      "tiledesk self-hosted",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk community edition",
      "tiledesk alternative",
      "tiledesk license"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**Tiledesk's strength is that AI agents and your staff work in one system: a visual flow builder, a live chat inbox and handover to a person, on web, WhatsApp, voice and email.** The maker says on-premises deployments can use open models such as Llama or Mistral; the self-hosting file pointed at OpenAI until changed.",
    quickAnswerTop: {
      en: {
        question: "Can Tiledesk run with local models?",
        answer: "Yes, according to Tiledesk: its website says on-premises deployments can connect open models such as Llama and Mistral, and its Compose guide (read 25 December 2026) showed an Ollama field under Settings, Integrations. Its strength is that AI agent and staff share one chat, with handover to a person.",
        bullets: [
          "You run the model server yourself.",
          "The cloud trial runs 14 days without a credit card, per the pricing page.",
          "The GitHub repositories for self-hosting returned \"not found\" on 1 January 2027."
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
        label: "Before You Install Tiledesk",
        anchor: "before-you-install"
      },
      {
        label: "What Is Tiledesk?",
        anchor: "what-is-tiledesk"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Getting Started With Tiledesk",
        anchor: "getting-started"
      },
      {
        label: "Local Models and Hardware",
        anchor: "local-models"
      },
      {
        label: "What You Can Use Tiledesk For",
        anchor: "usage"
      },
      {
        label: "Common Mistakes With Tiledesk",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
            text: "Tiledesk is an AI agent and live chat platform that you can use in the cloud or host yourself."
          },
          {
            type: "plain-terms",
            text: "It is a support chat system with a drag-and-drop bot builder. You run many services on a server, then tell it which AI model to use."
          }
        ],
        items: [
          "Maintenance: server package 3.9.1 published on npm on 28 December 2026.",
          "Licences: the server package 3.9.1 declares AGPL-3.0 in package.json but ships an MIT LICENSE file, so confirm which applies. Deployment files, dashboard and Design Studio carried MIT licences when read on 25 December 2026.",
          "Cost: the server package on npm can be downloaded without a fee; the cloud Pro plan is €149 per month, or €124 per month billed yearly.",
          "Maker: Tiledesk S.r.l., Soleto (Lecce), Italy."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed, run or benchmarked Tiledesk. Statements below come from the maker's own pages and files; read dates are given."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Tiledesk",
        content: "**Get the current install files from Tiledesk before you plan a self-hosted rollout, and treat its quick-start as a trial setup.**",
        items: [
          "Repositories: on 1 January 2027 the Tiledesk deployment, dashboard and Design Studio repositories on GitHub returned \"not found\", and the organisation page listed no public repositories. The [installation docs](https://developer.tiledesk.com/installation/installation.md) still link there. Ask Tiledesk where to get the files.",
          "Beta and default login: the Compose guide labels the Community configuration beta and gives a default admin account (admin@tiledesk.com, password superadmin). Change it before anyone else can reach the server.",
          "Version gap: the Compose file, as read on 25 December 2026, pinned server image 2.13.23-op1, while [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) lists server 3.9.1. Check the image tags before you deploy.",
          "Cloud defaults: the file sets the OpenAI endpoint, and the guide describes custom embeddings as an optional replacement for OpenAI's default ones. Set both if content must stay on your server.",
          "Plan tags: the dashboard source marks the Ollama and vLLM integrations as Pro. We could not check whether that limits a self-hosted install.",
          "Alternatives: [Chatwoot](/power-local-llm/chatwoot-review) for a support desk first, [ChatterMate](/power-local-llm/chattermate-review) for an AI-first support widget."
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "What Is Tiledesk?",
        content: [
          "**Tiledesk combines a live chat inbox with a builder for AI agents.** Its website describes visual conversation design, a knowledge base the agent answers from, channels including web, WhatsApp, voice and email, MCP tools and handover to a human.",
          "The parts are separate projects. The Design Studio, the flow builder, says it cannot run on its own and needs a Tiledesk environment with a login."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Use the cloud, or self-host in a terminal with Docker or Helm once Tiledesk gives you the files.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Self-host",
            "How to get it": "[Install docs](https://developer.tiledesk.com/installation/installation.md); their GitHub files are unreachable"
          },
          {
            Option: "Cloud",
            "How to get it": "[Plans](https://tiledesk.com/chatbot-features-pricing/): 14-day trial, then Pro, Business or Enterprise"
          },
          {
            Option: "Website",
            "How to get it": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[tiledesk.com privacy policy](https://tiledesk.com/privacy-html/)"
          },
          {
            Option: "Version",
            "How to get it": "Server package 3.9.1 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))"
          },
          {
            Option: "Last update",
            "How to get it": "28 December 2026 (npm release)"
          }
        ],
        note: "Plan prices are billed by Tiledesk in euros and were read on 1 January 2027."
      },
      setup: {
        id: "getting-started",
        title: "Getting Started With Tiledesk",
        content: "**The cloud trial is the quickest start: 14 days, no credit card.**",
        numberedItems: [
          "Register at [tiledesk.com](https://tiledesk.com) for the 14-day trial.",
          "Design the conversation in the visual builder.",
          "Connect your knowledge: documents, a knowledge base or other data sources.",
          "Publish the agent on your channel, such as web, WhatsApp or voice.",
          "To self-host, get the files from Tiledesk, follow the [installation docs](https://developer.tiledesk.com/installation/installation.md) and add your model server under Settings, Integrations."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Models and Hardware",
        content: [
          "**Add your Ollama server under Settings, Integrations; the form takes a server URL, an optional API key and your model list.** This is from the Compose guide as read on 25 December 2026, which put the dashboard on port 8081.",
          "Tiledesk's website also says on-premises deployments can use local vector storage such as Qdrant."
        ],
        items: [
          "The developer documentation's [hardware page](https://developer.tiledesk.com/installation/hardware.md) recommends at least two servers, one for the application and one for MongoDB.",
          "For testing it names an AWS t2.small or similar, and for production a c4.large.",
          "For hosting a large model such as LLaMA 3 yourself it lists a GPU with 40 GB of memory or more and 128 GB of RAM or more. Smaller models need less; the page gives no figures for them."
        ],
        note: "The hardware figures are the vendor's guidance."
      },
      usage: {
        id: "usage",
        title: "What You Can Use Tiledesk For",
        content: "**Tiledesk lists these uses on its website.**",
        items: [
          "Customer support where a person takes over from the AI agent.",
          "Lead qualification and routing.",
          "Appointment booking through web, WhatsApp or voice, linked to a calendar.",
          "Reading and processing incoming emails."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes With Tiledesk",
        content: "**Most of the risk sits in the default self-hosting setup.**",
        items: [
          "Leaving the default admin account from the Compose guide unchanged (guide read 25 December 2026).",
          "Skipping RabbitMQ and Redis: the [hardware page](https://developer.tiledesk.com/installation/hardware.md) says both must be installed before Tiledesk.",
          "Using the Helm guide unchanged in production: [it is labelled beta](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) and warns that the nightly Docker images can contain bugs.",
          "Assuming self-hosted means local: the Compose file pointed at OpenAI by default."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**For a fully self-hosted setup, the [privacy policy](https://tiledesk.com/privacy-html/) says Tiledesk may not receive or have access to the conversation data stored there.** You are then responsible for that data.",
          "For the cloud service, the same policy lists OpenAI Ireland for AI functions where OpenAI-backed features are used, and says some providers or integrations you choose can move data outside the European Economic Area. Channels such as WhatsApp always involve their own provider."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Chatwoot](/power-local-llm/chatwoot-review)",
            Platforms: "Self-hosted, web",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Support desk first; its AI agent is paid"
          },
          {
            App: "[ChatterMate](/power-local-llm/chattermate-review)",
            Platforms: "Self-hosted, web",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "AI-first widget and inbox with local model support"
          },
          {
            App: "[Typebot](/power-local-llm/typebot-review)",
            Platforms: "Self-hosted, web",
            "Price / license": "Freemium / FSL",
            "Key difference": "Flow-based chatbots and forms, source-available"
          },
          {
            App: "[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            Platforms: "Web",
            "Price / license": "Freemium / Apache 2.0",
            "Key difference": "LLM flow builder, not a support inbox"
          }
        ],
        note: "Check each project's current terms before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Tiledesk really open source?",
            a: "The server package on npm declares AGPL-3.0 but ships an MIT LICENSE file, so confirm which applies. The deployment repository, dashboard and Design Studio carried MIT licences on 25 December 2026 and were not publicly reachable on 1 January 2027. Some Docker images are reserved for Enterprise customers."
          },
          {
            q: "Can I offer Tiledesk to my own clients under my brand?",
            a: "Tiledesk sells a white-label option. If you run the server package yourself instead, have someone qualified confirm the server licence and its duties; this is not legal advice."
          },
          {
            q: "Do I need Kubernetes?",
            a: "No. Docker Compose is documented for trying it out; the project offers Helm charts for Kubernetes and says they should not be used as they are in production."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Tiledesk is worth a look if you want human handover, several channels and a visual agent builder in one system. Start with the cloud trial. For self-hosting, first confirm where to get the current files, and have someone who can run and secure a multi-service stack. It is not a single laptop app, and a local-only setup needs changed defaults."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Tiledesk website](https://tiledesk.com), [pricing](https://tiledesk.com/chatbot-features-pricing/) and [privacy policy](https://tiledesk.com/privacy-html/), read 1 January 2027.",
          "[Installation docs](https://developer.tiledesk.com/installation/installation.md), [Helm guide](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) and [hardware page](https://developer.tiledesk.com/installation/hardware.md), read 1 January 2027.",
          "[Server package on npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server), version 3.9.1, read 1 January 2027.",
          "Compose guide, Compose file, dashboard integration list and Design Studio README from GitHub, read 25 December 2026; the repositories were not publicly reachable on 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Chatwoot Review](/power-local-llm/chatwoot-review), a self-hosted support desk.",
          "[ChatterMate Review](/power-local-llm/chattermate-review), an AI support widget with local models.",
          "[Typebot Review](/power-local-llm/typebot-review), a flow-based chatbot builder.",
          "[Local LLM Software Directory](/directory), the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Tiledesk Review: AI Chat Agents With Human Handover",
      description: "Tiledesk pairs a visual AI agent builder with human handover on web and WhatsApp. The maker says on-premises setups can use Llama or Mistral models.",
      url: "https://www.promptquorum.com/power-local-llm/tiledesk-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Teams evaluating a self-hosted AI customer support platform"
      },
      about: [
        {
          "@type": "Thing",
          name: "Tiledesk"
        },
        {
          "@type": "Thing",
          name: "Self-hosted live chat"
        },
        {
          "@type": "Thing",
          name: "AI agents"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tiledesk-review"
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
          name: "Tiledesk Review",
          item: "https://www.promptquorum.com/power-local-llm/tiledesk-review"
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
    title: "Tiledesk Review: KI-Chat mit Übergabe an Ihr Team",
    seoTitle: "Tiledesk Review: KI-Chat mit Übergabe an Ihr Team",
    intro: "Tiledesk ist eine Plattform für KI-Agenten und Live-Chat der Tiledesk S.r.l. aus Italien. Sie nutzen die Cloud des Unternehmens oder hosten selbst. Grundlage dieser Rezension sind Website, Entwicklerdokumentation und npm-Paket, gelesen am 1. Januar 2027; Angaben aus den GitHub-Dateien stammen vom 25. Dezember 2026.",
    metaDescription: "Tiledesk verbindet einen visuellen Builder für KI-Agenten mit Übergabe an Menschen. Laut Anbieter nutzt eine eigene Installation Llama oder Mistral.",
    twitterDescription: "Tiledesk Review: KI-Agenten und Mitarbeitende in einem System, Cloud oder selbst gehostet, laut Anbieter auch mit offenen Modellen.",
    audience: "Teams, die einen Kundenchat-Agenten auf eigenem Server betreiben wollen und vorher wissen müssen, was die Standardkonfiguration tut.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Tiledesk Rezension",
    targetKeywords: [
      "tiledesk rezension",
      "tiledesk selbst hosten",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk community edition",
      "tiledesk alternative",
      "tiledesk lizenz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**Die Stärke von Tiledesk: KI-Agenten und Ihr Team arbeiten in einem System mit visuellem Flow-Builder, Live-Chat-Postfach und Übergabe an einen Menschen, im Web, per WhatsApp, Telefon und E-Mail.** Laut Anbieter können Installationen auf eigener Infrastruktur offene Modelle wie Llama oder Mistral nutzen; die Selbsthosting-Datei zeigte ohne Änderung auf OpenAI.",
    quickAnswerTop: {
      de: {
        question: "Läuft Tiledesk mit lokalen Modellen?",
        answer: "Laut Tiledesk ja: Die Website nennt für Installationen auf eigener Infrastruktur offene Modelle wie Llama und Mistral, und die Compose-Anleitung (gelesen am 25. Dezember 2026) zeigte ein Ollama-Feld unter Einstellungen, Integrationen. Die Stärke: KI-Agent und Team teilen sich einen Chat mit Übergabe an einen Menschen.",
        bullets: [
          "Den Modellserver betreiben Sie selbst.",
          "Der Cloud-Test läuft laut Preisseite 14 Tage ohne Kreditkarte.",
          "Die GitHub-Repositorys zum Selbsthosting meldeten am 1. Januar 2027 „not found“."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Tiledesk",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Tiledesk?",
        anchor: "what-is-tiledesk"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "Erste Schritte mit Tiledesk",
        anchor: "getting-started"
      },
      {
        label: "Lokale Modelle und Hardware",
        anchor: "local-models"
      },
      {
        label: "Wofür Sie Tiledesk nutzen können",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler mit Tiledesk",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Wettbewerber und Alternativen",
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
            text: "Tiledesk ist eine Plattform für KI-Agenten und Live-Chat, die Sie in der Cloud nutzen oder selbst hosten können."
          },
          {
            type: "plain-terms",
            text: "Es ist ein Support-Chat mit Baukasten für Bots. Sie betreiben mehrere Dienste auf einem Server und legen dann fest, welches KI-Modell genutzt wird."
          }
        ],
        items: [
          "Pflege: Server-Paket 3.9.1 am 28. Dezember 2026 auf npm veröffentlicht.",
          "Lizenzen: Das Server-Paket 3.9.1 nennt in package.json AGPL-3.0, liefert aber eine MIT-LICENSE-Datei mit; klären Sie, was gilt. Deployment-Dateien, Dashboard und Design Studio standen beim Lesen am 25. Dezember 2026 unter MIT.",
          "Kosten: Das Server-Paket auf npm ist ohne Gebühr herunterladbar; Cloud-Tarif Pro 149 € pro Monat, bei jährlicher Zahlung 124 € pro Monat.",
          "Anbieter: Tiledesk S.r.l., Soleto (Lecce), Italien."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Tiledesk nicht installiert, betrieben oder gemessen. Die Angaben stammen aus Seiten und Dateien des Anbieters; das Lesedatum steht dabei."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Tiledesk",
        content: "**Holen Sie die aktuellen Installationsdateien bei Tiledesk ein, bevor Sie Selbsthosting planen, und behandeln Sie den Schnellstart als Testaufbau.**",
        items: [
          "Repositorys: Am 1. Januar 2027 meldeten die GitHub-Repositorys von Tiledesk für Deployment, Dashboard und Design Studio „not found“, und die Organisationsseite führte keine öffentlichen Repositorys. Die [Installationsdoku](https://developer.tiledesk.com/installation/installation.md) verlinkt weiterhin dorthin. Fragen Sie Tiledesk, wo Sie die Dateien erhalten.",
          "Beta und Standard-Login: Die Compose-Anleitung bezeichnet die Community-Konfiguration als Beta und nennt ein Standard-Adminkonto (admin@tiledesk.com, Passwort superadmin). Ändern Sie es, bevor andere den Server erreichen.",
          "Versionsabstand: Die Compose-Datei fixierte beim Lesen am 25. Dezember 2026 das Server-Image 2.13.23-op1, während [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) Server 3.9.1 listet. Prüfen Sie die Image-Tags vor dem Einsatz.",
          "Cloud-Voreinstellungen: Die Datei setzt den OpenAI-Endpunkt, und die Anleitung beschreibt eigene Embeddings als optionalen Ersatz für die Standard-Embeddings von OpenAI. Stellen Sie beides um, wenn Inhalte auf Ihrem Server bleiben müssen.",
          "Tarifmarken: Der Quellcode des Dashboards kennzeichnet die Ollama- und vLLM-Integration als Pro. Ob das eine Eigeninstallation einschränkt, konnten wir nicht prüfen.",
          "Alternativen: [Chatwoot](/de/power-local-llm/chatwoot-review) als Support-Desk, [ChatterMate](/de/power-local-llm/chattermate-review) als KI-orientiertes Support-Widget."
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "Was ist Tiledesk?",
        content: [
          "**Tiledesk verbindet ein Live-Chat-Postfach mit einem Baukasten für KI-Agenten.** Die Website beschreibt visuelles Gesprächsdesign, eine Wissensdatenbank als Antwortquelle, Kanäle wie Web, WhatsApp, Sprache und E-Mail, MCP-Werkzeuge und die Übergabe an Menschen.",
          "Die Teile sind getrennte Projekte. Das Design Studio, der Flow-Builder, läuft laut eigener Beschreibung nicht allein und braucht eine Tiledesk-Umgebung mit Anmeldung."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**Cloud nutzen oder selbst im Terminal mit Docker oder Helm hosten, sobald Sie die Dateien von Tiledesk haben.**"
        ],
        columns: [
          "Option",
          "So geht es"
        ],
        rows: [
          {
            Option: "Selbst hosten",
            "So geht es": "[Installationsdoku](https://developer.tiledesk.com/installation/installation.md); GitHub-Dateien nicht erreichbar"
          },
          {
            Option: "Cloud",
            "So geht es": "[Tarife](https://tiledesk.com/chatbot-features-pricing/): 14 Tage Test, dann Pro, Business oder Enterprise"
          },
          {
            Option: "Website",
            "So geht es": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            Option: "Datenschutz",
            "So geht es": "[Datenschutzerklärung von Tiledesk](https://tiledesk.com/privacy-html/)"
          },
          {
            Option: "Version",
            "So geht es": "Server-Paket 3.9.1 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))"
          },
          {
            Option: "Letztes Update",
            "So geht es": "28. Dezember 2026 (npm-Release)"
          }
        ],
        note: "Die Tarifpreise rechnet Tiledesk in Euro ab; gelesen am 1. Januar 2027."
      },
      setup: {
        id: "getting-started",
        title: "Erste Schritte mit Tiledesk",
        content: "**Am schnellsten starten Sie mit dem Cloud-Test: 14 Tage, ohne Kreditkarte.**",
        numberedItems: [
          "Registrieren Sie sich auf [tiledesk.com](https://tiledesk.com) für den 14-Tage-Test.",
          "Entwerfen Sie den Gesprächsablauf im visuellen Builder.",
          "Binden Sie Ihr Wissen an: Dokumente, Wissensdatenbank oder andere Datenquellen.",
          "Veröffentlichen Sie den Agenten auf Ihrem Kanal, etwa Web, WhatsApp oder Telefon.",
          "Fürs Selbsthosting: Dateien bei Tiledesk einholen, der [Installationsdoku](https://developer.tiledesk.com/installation/installation.md) folgen und unter Einstellungen, Integrationen Ihren Modellserver eintragen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle und Hardware",
        content: [
          "**Tragen Sie Ihren Ollama-Server unter Einstellungen, Integrationen ein; das Formular verlangt Server-URL, optional einen API-Schlüssel und Ihre Modellliste.** Das stammt aus der Compose-Anleitung, gelesen am 25. Dezember 2026, die das Dashboard auf Port 8081 legte.",
          "Die Website nennt für Installationen auf eigener Infrastruktur außerdem lokale Vektorspeicher wie Qdrant."
        ],
        items: [
          "Die [Hardware-Seite](https://developer.tiledesk.com/installation/hardware.md) der Entwicklerdokumentation empfiehlt mindestens zwei Server, einen für die Anwendung und einen für MongoDB.",
          "Für Tests nennt sie eine AWS t2.small oder vergleichbar, für den Produktivbetrieb eine c4.large.",
          "Um ein großes Modell wie LLaMA 3 selbst zu hosten, nennt sie eine GPU ab 40 GB Speicher und mindestens 128 GB RAM. Kleinere Modelle brauchen weniger; dafür nennt die Seite keine Zahlen."
        ],
        note: "Die Hardwarewerte sind Empfehlungen des Anbieters."
      },
      usage: {
        id: "usage",
        title: "Wofür Sie Tiledesk nutzen können",
        content: "**Diese Einsätze nennt Tiledesk auf seiner Website.**",
        items: [
          "Kundenservice, bei dem ein Mensch vom KI-Agenten übernimmt.",
          "Leads qualifizieren und weiterleiten.",
          "Terminbuchung per Web, WhatsApp oder Telefon mit Kalenderanbindung.",
          "Eingehende E-Mails lesen und verarbeiten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler mit Tiledesk",
        content: "**Das größte Risiko liegt im Standardaufbau beim Selbsthosting.**",
        items: [
          "Das Standard-Adminkonto aus der Compose-Anleitung unverändert lassen (gelesen am 25. Dezember 2026).",
          "RabbitMQ und Redis auslassen: Laut [Hardware-Seite](https://developer.tiledesk.com/installation/hardware.md) müssen beide vor Tiledesk installiert sein.",
          "Die Helm-Anleitung unverändert produktiv nutzen: [Sie ist als Beta markiert](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) und warnt, dass die Nightly-Docker-Images Fehler enthalten können.",
          "Selbst gehostet mit lokal gleichsetzen: Die Compose-Datei zeigte in der Voreinstellung auf OpenAI."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Bei vollständigem Selbsthosting erhält Tiledesk laut [Datenschutzerklärung](https://tiledesk.com/privacy-html/) die dort gespeicherten Gesprächsdaten möglicherweise gar nicht und hat keinen Zugriff darauf.** Verantwortlich für diese Daten sind dann Sie.",
          "Für den Cloud-Dienst nennt dieselbe Erklärung OpenAI Ireland für KI-Funktionen, soweit OpenAI-basierte Funktionen genutzt werden, und weist darauf hin, dass gewählte Anbieter oder Integrationen Daten außerhalb des Europäischen Wirtschaftsraums bringen können. Kanäle wie WhatsApp beziehen immer deren Anbieter ein."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Chatwoot](/de/power-local-llm/chatwoot-review)",
            Plattformen: "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Vor allem Support-Desk; KI-Agent kostenpflichtig"
          },
          {
            App: "[ChatterMate](/de/power-local-llm/chattermate-review)",
            Plattformen: "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Wichtigster Unterschied": "KI-Widget und Postfach mit lokalen Modellen"
          },
          {
            App: "[Typebot](/de/power-local-llm/typebot-review)",
            Plattformen: "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / FSL",
            "Wichtigster Unterschied": "Flow-basierte Chatbots und Formulare, source-available"
          },
          {
            App: "[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            Plattformen: "Web",
            "Preis / Lizenz": "Freemium / Apache 2.0",
            "Wichtigster Unterschied": "Baukasten für LLM-Flows, kein Support-Postfach"
          }
        ],
        note: "Prüfen Sie vor der Wahl die aktuellen Bedingungen jedes Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Tiledesk wirklich Open Source?",
            a: "Das Server-Paket auf npm nennt AGPL-3.0, liefert aber eine MIT-LICENSE-Datei mit; klären Sie, was gilt. Deployment-Repository, Dashboard und Design Studio standen am 25. Dezember 2026 unter MIT und waren am 1. Januar 2027 nicht öffentlich erreichbar. Einige Docker-Images sind Enterprise-Kunden vorbehalten."
          },
          {
            q: "Kann ich Tiledesk unter eigener Marke an Kunden anbieten?",
            a: "Tiledesk verkauft eine White-Label-Option. Wenn Sie stattdessen das Server-Paket selbst betreiben, lassen Sie Lizenz und Pflichten des Servers fachkundig prüfen; dies ist keine Rechtsberatung."
          },
          {
            q: "Brauche ich Kubernetes?",
            a: "Nein. Zum Ausprobieren ist Docker Compose dokumentiert; für Kubernetes gibt es Helm-Charts, die laut Projekt nicht unverändert produktiv genutzt werden sollten."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Tiledesk lohnt einen Blick, wenn Sie Übergabe an Menschen, mehrere Kanäle und einen visuellen Agenten-Builder in einem System wollen. Beginnen Sie mit dem Cloud-Test. Fürs Selbsthosting klären Sie zuerst, wo Sie die aktuellen Dateien erhalten, und brauchen jemanden, der einen Stack aus mehreren Diensten betreiben und absichern kann. Es ist keine einzelne Laptop-App, und rein lokal läuft es erst mit geänderten Voreinstellungen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website](https://tiledesk.com), [Preise](https://tiledesk.com/chatbot-features-pricing/) und [Datenschutzerklärung](https://tiledesk.com/privacy-html/) von Tiledesk, gelesen am 1. Januar 2027.",
          "[Installationsdoku](https://developer.tiledesk.com/installation/installation.md), [Helm-Anleitung](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) und [Hardware-Seite](https://developer.tiledesk.com/installation/hardware.md), gelesen am 1. Januar 2027.",
          "[Server-Paket auf npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server), Version 3.9.1, gelesen am 1. Januar 2027.",
          "Compose-Anleitung, Compose-Datei, Integrationsliste des Dashboards und README des Design Studio von GitHub, gelesen am 25. Dezember 2026; am 1. Januar 2027 waren die Repositorys nicht öffentlich erreichbar."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Chatwoot im Überblick](/de/power-local-llm/chatwoot-review), ein selbst gehosteter Support-Desk.",
          "[ChatterMate im Überblick](/de/power-local-llm/chattermate-review), ein KI-Support-Widget mit lokalen Modellen.",
          "[Typebot im Überblick](/de/power-local-llm/typebot-review), ein Flow-basierter Chatbot-Baukasten.",
          "[Verzeichnis für lokale LLM-Software](/de/directory), der ganze Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña de Tiledesk: chat de IA con relevo humano",
    seoTitle: "Reseña de Tiledesk: chat de IA con relevo humano",
    intro: "Tiledesk es una plataforma de agentes de IA y chat en vivo de Tiledesk S.r.l., en Italia. Puedes usar su nube o alojarla tú. Esta reseña se basa en la web, la documentación para desarrolladores y el paquete npm, leídos el 1 de enero de 2027; los datos de los archivos de GitHub se leyeron el 25 de diciembre de 2026.",
    metaDescription: "Tiledesk une un editor visual de agentes de IA con el relevo a una persona en web y WhatsApp. Según la empresa, en servidor propio usa Llama o Mistral.",
    twitterDescription: "Reseña de Tiledesk: agentes de IA y equipo humano en un sistema, en la nube o autoalojado, con modelos abiertos según la empresa.",
    audience: "Equipos que quieren un agente de atención al cliente en su propio servidor y necesitan saber qué hace la configuración por defecto antes de publicarla.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Tiledesk",
    targetKeywords: [
      "tiledesk reseña",
      "tiledesk autoalojado",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk edición comunitaria",
      "alternativa a tiledesk",
      "licencia de tiledesk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**El punto fuerte de Tiledesk: los agentes de IA y tu equipo trabajan en un mismo sistema, con editor visual de flujos, bandeja de chat en vivo y relevo a una persona, en web, WhatsApp, voz y correo.** Según la empresa, las instalaciones propias pueden usar modelos abiertos como Llama o Mistral; el archivo de autoalojamiento apuntaba a OpenAI mientras no se cambiara.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Tiledesk funcionar con modelos locales?",
        answer: "Sí, según Tiledesk: su web indica que las instalaciones en infraestructura propia pueden conectar modelos abiertos como Llama y Mistral, y la guía de Compose (leída el 25 de diciembre de 2026) mostraba un campo de Ollama en Ajustes, Integraciones. Su punto fuerte es que el agente de IA y tu equipo comparten el chat, con relevo a una persona.",
        bullets: [
          "El servidor de modelos lo pones tú.",
          "La prueba en la nube dura 14 días sin tarjeta, según la página de precios.",
          "Los repositorios de GitHub para autoalojar respondían «not found» el 1 de enero de 2027."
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
        label: "Antes de instalar Tiledesk",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Tiledesk?",
        anchor: "what-is-tiledesk"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Primeros pasos con Tiledesk",
        anchor: "getting-started"
      },
      {
        label: "Modelos locales y hardware",
        anchor: "local-models"
      },
      {
        label: "Para qué puedes usar Tiledesk",
        anchor: "usage"
      },
      {
        label: "Errores comunes con Tiledesk",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
            text: "Tiledesk es una plataforma de agentes de IA y chat en vivo que puedes usar en la nube o alojar tú mismo."
          },
          {
            type: "plain-terms",
            text: "Es un chat de soporte con un constructor de bots. Ejecutas varios servicios en un servidor y después indicas qué modelo de IA usar."
          }
        ],
        items: [
          "Mantenimiento: paquete del servidor 3.9.1 publicado en npm el 28 de diciembre de 2026.",
          "Licencias: el paquete del servidor 3.9.1 declara AGPL-3.0 en package.json pero incluye un archivo LICENSE MIT; confirma cuál se aplica. Los archivos de despliegue, el panel y Design Studio tenían licencia MIT al leerlos el 25 de diciembre de 2026.",
          "Coste: el paquete de servidor en npm se descarga sin pago; el plan en la nube Pro cuesta 149 € al mes, o 124 € al mes con pago anual.",
          "Empresa: Tiledesk S.r.l., Soleto (Lecce), Italia."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado, ejecutado ni medido Tiledesk. Lo que sigue procede de las páginas y archivos de la empresa, con la fecha de lectura."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Tiledesk",
        content: "**Pide a Tiledesk los archivos de instalación actuales antes de planear el autoalojamiento y trata el inicio rápido como una prueba.**",
        items: [
          "Repositorios: el 1 de enero de 2027 los repositorios de despliegue, panel y Design Studio de Tiledesk en GitHub respondían «not found», y la página de la organización no mostraba repositorios públicos. La [documentación de instalación](https://developer.tiledesk.com/installation/installation.md) sigue enlazando allí. Pregunta a Tiledesk dónde obtener los archivos.",
          "Beta y acceso por defecto: la guía Compose califica la configuración comunitaria de beta e indica una cuenta de administrador por defecto (admin@tiledesk.com, contraseña superadmin). Cámbiala antes de que otros puedan llegar al servidor.",
          "Desfase de versión: el archivo Compose, leído el 25 de diciembre de 2026, fijaba la imagen del servidor 2.13.23-op1, mientras [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) lista el servidor 3.9.1. Revisa las etiquetas antes de desplegar.",
          "Valores en la nube: el archivo configura el endpoint de OpenAI y la guía describe los embeddings propios como sustituto opcional de los de OpenAI por defecto. Cambia ambos si el contenido debe quedarse en tu servidor.",
          "Etiquetas de plan: el código del panel marca las integraciones de Ollama y vLLM como Pro. No pudimos comprobar si eso limita una instalación propia.",
          "Alternativas: [Chatwoot](/es/power-local-llm/chatwoot-review) si buscas ante todo una mesa de soporte, [ChatterMate](/es/power-local-llm/chattermate-review) si quieres un widget centrado en IA."
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "¿Qué es Tiledesk?",
        content: [
          "**Tiledesk une una bandeja de chat en vivo con un constructor de agentes de IA.** Su web describe el diseño visual de conversaciones, una base de conocimiento de la que responde el agente, canales como web, WhatsApp, voz y correo, herramientas MCP y el paso a una persona.",
          "Las partes son proyectos distintos. El Design Studio, el editor de flujos, indica que no funciona por sí solo y necesita un entorno Tiledesk con sesión iniciada."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Usa la nube o aloja desde la terminal con Docker o Helm cuando Tiledesk te dé los archivos.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Autoalojado",
            "Cómo obtenerlo": "[Documentación](https://developer.tiledesk.com/installation/installation.md); archivos de GitHub inaccesibles"
          },
          {
            "Opción": "Nube",
            "Cómo obtenerlo": "[Planes](https://tiledesk.com/chatbot-features-pricing/): prueba de 14 días y luego Pro, Business o Enterprise"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[Política de privacidad de Tiledesk](https://tiledesk.com/privacy-html/)"
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "Paquete del servidor 3.9.1 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))"
          },
          {
            "Opción": "Última actualización",
            "Cómo obtenerlo": "28 de diciembre de 2026 (versión en npm)"
          }
        ],
        note: "Tiledesk cobra los planes en euros; precios leídos el 1 de enero de 2027."
      },
      setup: {
        id: "getting-started",
        title: "Primeros pasos con Tiledesk",
        content: "**La prueba en la nube es el inicio más rápido: 14 días, sin tarjeta.**",
        numberedItems: [
          "Regístrate en [tiledesk.com](https://tiledesk.com) para la prueba de 14 días.",
          "Diseña la conversación en el editor visual.",
          "Conecta tu conocimiento: documentos, una base de conocimiento u otras fuentes.",
          "Publica el agente en tu canal, como web, WhatsApp o voz.",
          "Para autoalojar, pide los archivos a Tiledesk, sigue la [documentación de instalación](https://developer.tiledesk.com/installation/installation.md) y añade tu servidor de modelos en Ajustes, Integraciones."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales y hardware",
        content: [
          "**Añade tu servidor Ollama en Ajustes, Integraciones; el formulario pide la URL, una clave API opcional y tu lista de modelos.** Esto procede de la guía de Compose leída el 25 de diciembre de 2026, que ponía el panel en el puerto 8081.",
          "La web de Tiledesk indica además que las instalaciones propias pueden usar almacenamiento vectorial local como Qdrant."
        ],
        items: [
          "La [página de hardware](https://developer.tiledesk.com/installation/hardware.md) de la documentación recomienda al menos dos servidores, uno para la aplicación y otro para MongoDB.",
          "Para pruebas cita una AWS t2.small o similar, y para producción una c4.large.",
          "Para alojar un modelo grande como LLaMA 3 indica una GPU con 40 GB de memoria o más y 128 GB de RAM o más. Los modelos pequeños necesitan menos; la página no da cifras."
        ],
        note: "Las cifras de hardware son orientaciones del fabricante."
      },
      usage: {
        id: "usage",
        title: "Para qué puedes usar Tiledesk",
        content: "**Estos son los usos que Tiledesk muestra en su web.**",
        items: [
          "Atención al cliente en la que una persona toma el relevo del agente de IA.",
          "Calificación y derivación de clientes potenciales.",
          "Reserva de citas por web, WhatsApp o voz, vinculada a un calendario.",
          "Lectura y procesamiento de correos entrantes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes con Tiledesk",
        content: "**La mayor parte del riesgo está en la configuración de autoalojamiento por defecto.**",
        items: [
          "Dejar sin cambiar la cuenta de administrador por defecto de la guía de Compose (leída el 25 de diciembre de 2026).",
          "Omitir RabbitMQ y Redis: la [página de hardware](https://developer.tiledesk.com/installation/hardware.md) indica que ambos deben instalarse antes que Tiledesk.",
          "Usar la guía de Helm sin cambios en producción: [está marcada como beta](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) y avisa de que las imágenes Docker nocturnas pueden tener errores.",
          "Suponer que autoalojado significa local: el archivo Compose apuntaba a OpenAI por defecto."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**En un despliegue totalmente propio, la [política de privacidad](https://tiledesk.com/privacy-html/) dice que Tiledesk puede no recibir ni tener acceso a los datos de conversación guardados allí.** La responsabilidad sobre esos datos es entonces tuya.",
          "Para el servicio en la nube, la misma política menciona a OpenAI Ireland para las funciones de IA cuando se usan funciones basadas en OpenAI, y avisa de que algunos proveedores o integraciones que elijas pueden llevar datos fuera del Espacio Económico Europeo. Canales como WhatsApp implican siempre a su propio proveedor."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Chatwoot](/es/power-local-llm/chatwoot-review)",
            Plataformas: "Autoalojado, web",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Ante todo mesa de soporte; el agente de IA es de pago"
          },
          {
            App: "[ChatterMate](/es/power-local-llm/chattermate-review)",
            Plataformas: "Autoalojado, web",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia principal": "Widget y bandeja centrados en IA, con modelos locales"
          },
          {
            App: "[Typebot](/es/power-local-llm/typebot-review)",
            Plataformas: "Autoalojado, web",
            "Precio / licencia": "Freemium / FSL",
            "Diferencia principal": "Chatbots y formularios por flujos, código disponible"
          },
          {
            App: "[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            Plataformas: "Web",
            "Precio / licencia": "Freemium / Apache 2.0",
            "Diferencia principal": "Constructor de flujos LLM, sin bandeja de soporte"
          }
        ],
        note: "Comprueba las condiciones actuales de cada proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es Tiledesk realmente de código abierto?",
            a: "El paquete del servidor en npm declara AGPL-3.0 pero incluye un archivo LICENSE MIT; confirma cuál se aplica. El repositorio de despliegue, el panel y Design Studio tenían licencia MIT el 25 de diciembre de 2026 y no eran accesibles el 1 de enero de 2027. Algunas imágenes Docker son solo para clientes Enterprise."
          },
          {
            q: "¿Puedo ofrecer Tiledesk a mis clientes con mi marca?",
            a: "Tiledesk vende una opción de marca blanca. Si prefieres ejecutar tú el paquete de servidor, consulta con un profesional la licencia del servidor y sus obligaciones; esto no es asesoramiento legal."
          },
          {
            q: "¿Necesito Kubernetes?",
            a: "No. Para probarlo está documentado Docker Compose; hay charts de Helm para Kubernetes que, según el proyecto, no deben usarse tal cual en producción."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Tiledesk merece atención si quieres relevo humano, varios canales y un editor visual de agentes en un mismo sistema. Empieza por la prueba en la nube. Para autoalojar, confirma primero dónde obtener los archivos actuales y cuenta con alguien capaz de operar y proteger varios servicios. No es una app de portátil, y solo es local si cambias la configuración por defecto."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web](https://tiledesk.com), [precios](https://tiledesk.com/chatbot-features-pricing/) y [política de privacidad](https://tiledesk.com/privacy-html/) de Tiledesk, leídos el 1 de enero de 2027.",
          "[Documentación de instalación](https://developer.tiledesk.com/installation/installation.md), [guía de Helm](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) y [página de hardware](https://developer.tiledesk.com/installation/hardware.md), leídas el 1 de enero de 2027.",
          "[Paquete del servidor en npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server), versión 3.9.1, leído el 1 de enero de 2027.",
          "Guía y archivo de Compose, lista de integraciones del panel y README de Design Studio en GitHub, leídos el 25 de diciembre de 2026; el 1 de enero de 2027 los repositorios no eran accesibles."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Chatwoot](/es/power-local-llm/chatwoot-review), mesa de soporte autoalojada.",
          "[Reseña de ChatterMate](/es/power-local-llm/chattermate-review), widget de soporte con IA y modelos locales.",
          "[Reseña de Typebot](/es/power-local-llm/typebot-review), constructor de chatbots por flujos.",
          "[Directorio de software LLM local](/es/directory), el catálogo completo de herramientas de IA local."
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
    title: "Avis Tiledesk : chat IA avec relais humain intégré",
    seoTitle: "Avis Tiledesk : chat IA avec relais humain intégré",
    intro: "Tiledesk est une plateforme d'agents IA et de chat en direct de Tiledesk S.r.l., en Italie. Vous utilisez son cloud ou l'hébergez vous-même. Cet avis s'appuie sur le site, la documentation développeur et le paquet npm, lus le 1 janvier 2027 ; les détails issus des fichiers GitHub ont été lus le 25 décembre 2026.",
    metaDescription: "Tiledesk réunit un éditeur visuel d'agents IA et le relais vers un humain, sur le web et WhatsApp. Selon l'éditeur, en local : Llama ou Mistral.",
    twitterDescription: "Avis Tiledesk : agents IA et équipe humaine dans un même système, cloud ou auto-hébergé, avec des modèles ouverts selon l'éditeur.",
    audience: "Équipes qui veulent un agent de relation client sur leur propre serveur et doivent savoir ce que fait la configuration par défaut avant de l'exposer.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Tiledesk",
    targetKeywords: [
      "tiledesk avis",
      "tiledesk auto-hébergé",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk édition communautaire",
      "alternative à tiledesk",
      "licence tiledesk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**L'atout de Tiledesk : agents IA et équipe travaillent dans un même système, avec éditeur visuel de flux, boîte de chat en direct et relais vers une personne, sur le web, WhatsApp, la voix et l'e-mail.** Selon l'éditeur, les installations sur site peuvent utiliser des modèles ouverts comme Llama ou Mistral ; le fichier d'auto-hébergement pointait vers OpenAI tant qu'il n'était pas modifié.",
    quickAnswerTop: {
      fr: {
        question: "Tiledesk fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui, selon Tiledesk : son site indique que les installations sur votre infrastructure peuvent connecter des modèles ouverts comme Llama et Mistral, et le guide Compose (lu le 25 décembre 2026) montrait un champ Ollama sous Paramètres, Intégrations. Son atout : l'agent IA et l'équipe partagent la conversation, avec relais vers un humain.",
        bullets: [
          "Le serveur de modèles reste à votre charge.",
          "L'essai cloud dure 14 jours sans carte bancaire, selon la page des tarifs.",
          "Les dépôts GitHub d'auto-hébergement répondaient « not found » le 1 janvier 2027."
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
        label: "Avant d'installer Tiledesk",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que Tiledesk ?",
        anchor: "what-is-tiledesk"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Bien démarrer avec Tiledesk",
        anchor: "getting-started"
      },
      {
        label: "Modèles locaux et matériel",
        anchor: "local-models"
      },
      {
        label: "À quoi sert Tiledesk",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes avec Tiledesk",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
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
            text: "Tiledesk est une plateforme d'agents IA et de chat en direct, utilisable dans le cloud ou auto-hébergée."
          },
          {
            type: "plain-terms",
            text: "C'est un chat d'assistance avec un atelier de création de bots. Vous lancez plusieurs services sur un serveur, puis vous indiquez le modèle d'IA à utiliser."
          }
        ],
        items: [
          "Maintenance : paquet serveur 3.9.1 publié sur npm le 28 décembre 2026.",
          "Licences : le paquet serveur 3.9.1 déclare AGPL-3.0 dans package.json mais fournit un fichier LICENSE MIT ; vérifiez laquelle s'applique. Les fichiers de déploiement, le tableau de bord et Design Studio étaient sous licence MIT à la lecture du 25 décembre 2026.",
          "Coût : le paquet serveur sur npm se télécharge gratuitement ; l'offre cloud Pro coûte 149 € par mois, ou 124 € par mois en paiement annuel.",
          "Éditeur : Tiledesk S.r.l., Soleto (Lecce), Italie."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a ni installé, ni exécuté, ni mesuré Tiledesk. Les informations viennent des pages et fichiers de l'éditeur, avec la date de lecture."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer Tiledesk",
        content: "**Demandez à Tiledesk les fichiers d'installation actuels avant de prévoir l'auto-hébergement, et traitez le démarrage rapide comme un essai.**",
        items: [
          "Dépôts : le 1 janvier 2027, les dépôts GitHub de déploiement, de tableau de bord et de Design Studio répondaient « not found », et la page de l'organisation ne listait aucun dépôt public. La [documentation d'installation](https://developer.tiledesk.com/installation/installation.md) y renvoie toujours. Demandez à Tiledesk où obtenir les fichiers.",
          "Bêta et accès par défaut : le guide Compose qualifie la configuration communautaire de bêta et donne un compte administrateur par défaut (admin@tiledesk.com, mot de passe superadmin). Changez-le avant que d'autres n'atteignent le serveur.",
          "Écart de version : le fichier Compose, lu le 25 décembre 2026, fixait l'image serveur 2.13.23-op1, alors que [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) liste le serveur 3.9.1. Vérifiez les tags avant de déployer.",
          "Réglages cloud : le fichier définit le point d'accès OpenAI, et le guide présente les embeddings personnalisés comme un remplacement facultatif de ceux d'OpenAI par défaut. Modifiez les deux si le contenu doit rester sur votre serveur.",
          "Mentions de forfait : le code du tableau de bord classe les intégrations Ollama et vLLM en Pro. Nous n'avons pas pu vérifier si cela limite une installation personnelle.",
          "Alternatives : [Chatwoot](/fr/power-local-llm/chatwoot-review) pour un support d'abord, [ChatterMate](/fr/power-local-llm/chattermate-review) pour un widget centré sur l'IA."
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "Qu'est-ce que Tiledesk ?",
        content: [
          "**Tiledesk associe une boîte de chat en direct à un atelier d'agents IA.** Son site décrit la conception visuelle des conversations, une base de connaissances d'où l'agent répond, des canaux comme le web, WhatsApp, la voix et l'e-mail, des outils MCP et le relais vers un humain.",
          "Les composants sont des projets distincts. Le Design Studio, l'éditeur de flux, indique ne pas fonctionner seul et nécessiter un environnement Tiledesk avec connexion."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Utilisez le cloud ou hébergez dans un terminal avec Docker ou Helm, une fois les fichiers obtenus auprès de Tiledesk.**"
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Auto-hébergé",
            "Comment l'obtenir": "[Documentation](https://developer.tiledesk.com/installation/installation.md) ; fichiers GitHub inaccessibles"
          },
          {
            Option: "Cloud",
            "Comment l'obtenir": "[Offres](https://tiledesk.com/chatbot-features-pricing/) : essai de 14 jours puis Pro, Business ou Enterprise"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            Option: "Confidentialité",
            "Comment l'obtenir": "[Politique de confidentialité de Tiledesk](https://tiledesk.com/privacy-html/)"
          },
          {
            Option: "Version",
            "Comment l'obtenir": "Paquet serveur 3.9.1 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))"
          },
          {
            Option: "Dernière mise à jour",
            "Comment l'obtenir": "28 décembre 2026 (version npm)"
          }
        ],
        note: "Tiledesk facture ses offres en euros ; prix lus le 1 janvier 2027."
      },
      setup: {
        id: "getting-started",
        title: "Bien démarrer avec Tiledesk",
        content: "**L'essai cloud est le départ le plus rapide : 14 jours, sans carte bancaire.**",
        numberedItems: [
          "Inscrivez-vous sur [tiledesk.com](https://tiledesk.com) pour l'essai de 14 jours.",
          "Concevez la conversation dans l'éditeur visuel.",
          "Connectez vos connaissances : documents, base de connaissances ou autres sources.",
          "Publiez l'agent sur votre canal : web, WhatsApp ou voix.",
          "Pour l'auto-hébergement, obtenez les fichiers auprès de Tiledesk, suivez la [documentation d'installation](https://developer.tiledesk.com/installation/installation.md) et ajoutez votre serveur de modèles sous Paramètres, Intégrations."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux et matériel",
        content: [
          "**Ajoutez votre serveur Ollama sous Paramètres, Intégrations ; le formulaire demande l'URL, une clé API facultative et la liste des modèles.** Cela vient du guide Compose lu le 25 décembre 2026, qui plaçait le tableau de bord sur le port 8081.",
          "Le site de Tiledesk indique aussi que les installations sur site peuvent utiliser un stockage vectoriel local comme Qdrant."
        ],
        items: [
          "La [page matériel](https://developer.tiledesk.com/installation/hardware.md) de la documentation recommande au moins deux serveurs, l'un pour l'application, l'autre pour MongoDB.",
          "Pour les tests, elle cite une AWS t2.small ou équivalent, et pour la production une c4.large.",
          "Pour héberger un grand modèle comme LLaMA 3, elle indique un GPU d'au moins 40 Go de mémoire et 128 Go de RAM ou plus. Les petits modèles demandent moins ; la page ne donne pas de chiffres."
        ],
        note: "Les chiffres matériels sont des recommandations de l'éditeur."
      },
      usage: {
        id: "usage",
        title: "À quoi sert Tiledesk",
        content: "**Voici les usages présentés sur le site de Tiledesk.**",
        items: [
          "Service client où une personne prend le relais de l'agent IA.",
          "Qualification et routage des prospects.",
          "Prise de rendez-vous par web, WhatsApp ou voix, reliée à un agenda.",
          "Lecture et traitement des e-mails entrants."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes avec Tiledesk",
        content: "**L'essentiel du risque se trouve dans la configuration d'auto-hébergement par défaut.**",
        items: [
          "Laisser tel quel le compte administrateur par défaut du guide Compose (lu le 25 décembre 2026).",
          "Oublier RabbitMQ et Redis : selon la [page matériel](https://developer.tiledesk.com/installation/hardware.md), les deux doivent être installés avant Tiledesk.",
          "Utiliser le guide Helm tel quel en production : [il est en bêta](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) et avertit que les images Docker nocturnes peuvent contenir des bugs.",
          "Croire qu'auto-hébergé signifie local : le fichier Compose pointait vers OpenAI par défaut."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Pour un déploiement entièrement auto-hébergé, la [politique de confidentialité](https://tiledesk.com/privacy-html/) indique que Tiledesk peut ne pas recevoir les données de conversation qui y sont stockées ni y avoir accès.** Vous en êtes alors responsable.",
          "Pour le service cloud, la même politique cite OpenAI Ireland pour les fonctions d'IA lorsque des fonctions reposant sur OpenAI sont utilisées, et signale que certains prestataires ou intégrations choisis peuvent transférer des données hors de l'Espace économique européen. Des canaux comme WhatsApp font toujours intervenir leur propre prestataire."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            App: "[Chatwoot](/fr/power-local-llm/chatwoot-review)",
            Plateformes: "Auto-hébergé, web",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "D'abord un support ; l'agent IA est payant"
          },
          {
            App: "[ChatterMate](/fr/power-local-llm/chattermate-review)",
            Plateformes: "Auto-hébergé, web",
            "Prix / licence": "Freemium / Apache-2.0",
            "Différence principale": "Widget et boîte centrés IA, avec modèles locaux"
          },
          {
            App: "[Typebot](/fr/power-local-llm/typebot-review)",
            Plateformes: "Auto-hébergé, web",
            "Prix / licence": "Freemium / FSL",
            "Différence principale": "Chatbots et formulaires par flux, source disponible"
          },
          {
            App: "[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            Plateformes: "Web",
            "Prix / licence": "Freemium / Apache 2.0",
            "Différence principale": "Créateur de flux LLM, sans boîte de support"
          }
        ],
        note: "Vérifiez les conditions actuelles de chaque projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Tiledesk est-il vraiment open source ?",
            a: "Le paquet serveur sur npm déclare AGPL-3.0 mais fournit un fichier LICENSE MIT ; vérifiez laquelle s'applique. Le dépôt de déploiement, le tableau de bord et Design Studio étaient sous licence MIT le 25 décembre 2026 et n'étaient plus accessibles le 1 janvier 2027. Certaines images Docker sont réservées aux clients Enterprise."
          },
          {
            q: "Puis-je proposer Tiledesk à mes clients sous ma marque ?",
            a: "Tiledesk vend une option en marque blanche. Si vous exploitez plutôt vous-même le paquet serveur, faites vérifier la licence du serveur et ses obligations par un professionnel ; ceci n'est pas un conseil juridique."
          },
          {
            q: "Faut-il Kubernetes ?",
            a: "Non. Docker Compose est documenté pour l'essayer ; des charts Helm existent pour Kubernetes et, selon le projet, ne doivent pas être utilisés tels quels en production."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Tiledesk mérite un coup d'œil si vous voulez le relais humain, plusieurs canaux et un éditeur visuel d'agents dans un même système. Commencez par l'essai cloud. Pour l'auto-hébergement, vérifiez d'abord où obtenir les fichiers actuels et prévoyez quelqu'un capable d'exploiter et de sécuriser plusieurs services. Ce n'est pas une application pour un seul portable, et il n'est local qu'après modification des réglages par défaut."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site](https://tiledesk.com), [tarifs](https://tiledesk.com/chatbot-features-pricing/) et [politique de confidentialité](https://tiledesk.com/privacy-html/) de Tiledesk, lus le 1 janvier 2027.",
          "[Documentation d'installation](https://developer.tiledesk.com/installation/installation.md), [guide Helm](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) et [page matériel](https://developer.tiledesk.com/installation/hardware.md), lus le 1 janvier 2027.",
          "[Paquet serveur sur npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server), version 3.9.1, lu le 1 janvier 2027.",
          "Guide et fichier Compose, liste des intégrations du tableau de bord et README de Design Studio sur GitHub, lus le 25 décembre 2026 ; les dépôts n'étaient plus accessibles le 1 janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Chatwoot](/fr/power-local-llm/chatwoot-review), support client auto-hébergé.",
          "[Avis ChatterMate](/fr/power-local-llm/chattermate-review), widget d'assistance IA avec modèles locaux.",
          "[Avis Typebot](/fr/power-local-llm/typebot-review), créateur de chatbots par flux.",
          "[Annuaire des logiciels LLM locaux](/fr/directory), le catalogue complet d'outils d'IA locale."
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
    title: "Tiledeskレビュー：有人対応に引き継げるAIチャット",
    seoTitle: "Tiledeskレビュー：有人対応に引き継げるAIチャット",
    intro: "Tiledeskは、イタリアのTiledesk S.r.l.が提供するAIエージェントとライブチャットの基盤です。同社のクラウドを使うか、自社で運用します。本レビューは2027年1月1日に確認した公式サイト、開発者向けドキュメント、npmパッケージに基づきます。GitHubのファイル由来の情報は2026年12月25日に確認したものです。",
    metaDescription: "Tiledeskはビジュアルな AIエージェント作成機能と、WebやWhatsAppでの有人への引き継ぎをまとめます。提供元によると、自社環境ではLlamaやMistralも使えます。",
    twitterDescription: "Tiledeskレビュー：AIエージェントと担当者が一つの仕組みで対応。クラウドか自社運用で、提供元によるとオープンモデルも利用できます。",
    audience: "自社サーバーで顧客対応エージェントを動かしたく、公開前に初期設定の内容を知りたいチーム向け。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Tiledesk レビュー",
    targetKeywords: [
      "tiledesk レビュー",
      "tiledesk セルフホスト",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk コミュニティ版",
      "tiledesk 代替",
      "tiledesk ライセンス"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**Tiledeskの強みは、AIエージェントと担当者が同じ仕組みで働くことです。ビジュアルなフロー作成、ライブチャットの受信箱、人への引き継ぎを、Web、WhatsApp、音声、メールで使えます。** 提供元によると、オンプレミス導入ではLlamaやMistralなどのオープンモデルを利用できます。セルフホスト用ファイルは変更するまでOpenAIを指していました。",
    quickAnswerTop: {
      ja: {
        question: "Tiledeskはローカルモデルで動きますか？",
        answer: "はい、Tiledeskによると可能です。公式サイトは自社インフラへの導入でLlamaやMistralなどのオープンモデルを接続できるとし、Composeガイド（2026年12月25日確認）には「設定」の「連携」にOllamaの項目がありました。強みは、AIエージェントと担当者が同じチャットを扱い、人に引き継げることです。",
        bullets: [
          "モデルサーバーは自分で用意します。",
          "料金ページによると、クラウドの試用は14日間でクレジットカード不要です。",
          "セルフホスト用のGitHubリポジトリは2027年1月1日時点で「not found」でした。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡潔な回答",
        anchor: "quick-answer"
      },
      {
        label: "Tiledeskを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Tiledeskとは",
        anchor: "what-is-tiledesk"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Tiledeskの始め方",
        anchor: "getting-started"
      },
      {
        label: "ローカルモデルとハードウェア",
        anchor: "local-models"
      },
      {
        label: "Tiledeskの使いどころ",
        anchor: "usage"
      },
      {
        label: "Tiledeskでよくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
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
        label: "まとめ",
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
            text: "TiledeskはAIエージェントとライブチャットの基盤で、クラウドでも自前運用でも使えます。"
          },
          {
            type: "plain-terms",
            text: "ボット作成ツール付きのサポートチャットです。サーバーで複数のサービスを動かし、使うAIモデルを指定します。"
          }
        ],
        items: [
          "保守状況：サーバーパッケージ3.9.1が2026年12月28日にnpmで公開されました。",
          "ライセンス：サーバーパッケージ3.9.1はpackage.jsonでAGPL-3.0を宣言していますが、LICENSEファイルはMITです。どちらが適用されるか確認してください。デプロイ用ファイル、ダッシュボード、Design Studioは2026年12月25日の確認時点でMITでした。",
          "費用：npmのサーバーパッケージは無料でダウンロードできます。クラウドのProは月149ユーロ、年払いなら月124ユーロです。",
          "提供元：Tiledesk S.r.l.（イタリア、レッチェ県ソレート）。",
          "日本向けの補足：ダッシュボードの連携一覧にはWhatsApp、Messenger、Telegram、SMSなどがありますが、LINEは見当たりませんでした。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはTiledeskを導入、実行、計測していません。以下は提供元のページとファイルに基づき、確認日を示しています。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Tiledeskを入れる前に",
        content: "**セルフホストを計画する前に最新のインストールファイルをTiledeskに確認し、クイックスタートは試用構成として扱ってください。**",
        items: [
          "リポジトリ：2027年1月1日時点で、GitHub上のデプロイ、ダッシュボード、Design Studioの各リポジトリは「not found」で、組織ページには公開リポジトリがありませんでした。[インストール手順](https://developer.tiledesk.com/installation/installation.md)は今もそこへリンクしています。ファイルの入手先はTiledeskに問い合わせてください。",
          "ベータと初期ログイン：Compose手順はコミュニティ構成をベータとし、初期管理者アカウント（admin@tiledesk.com、パスワードsuperadmin）を記載しています。他人がアクセスできる前に変更してください。",
          "バージョンの差：2026年12月25日に確認したComposeファイルはサーバーイメージ2.13.23-op1を固定していましたが、[npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)にはサーバー3.9.1があります。導入前にイメージのタグを確認してください。",
          "クラウド向けの初期値：ファイルはOpenAIのエンドポイントを設定し、手順では独自の埋め込みはOpenAI標準の代わりに任意で設定するものとされています。内容を自社サーバー内に留めるなら両方を変更します。",
          "プラン表示：ダッシュボードのコードはOllamaとvLLMの連携をProとしています。自前環境で制限されるかは確認できていません。",
          "代替候補：サポート窓口が主目的なら[Chatwoot](/ja/power-local-llm/chatwoot-review)、AI中心の窓口なら[ChatterMate](/ja/power-local-llm/chattermate-review)。"
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "Tiledeskとは",
        content: [
          "**Tiledeskは、ライブチャットの受信箱とAIエージェント作成ツールを組み合わせたものです。** 公式サイトでは、会話の視覚的な設計、回答の根拠となるナレッジベース、Web、WhatsApp、音声、メールなどのチャネル、MCPツール、有人への引き継ぎが説明されています。",
          "各部品は別々のプロジェクトです。フロービルダーのDesign Studioは単体では動かず、ログイン済みのTiledesk環境が必要だと明記されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**クラウドを使うか、Tiledeskからファイルを入手してからターミナルでDockerまたはHelmにより自社運用します。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "自前運用",
            "入手先": "[導入手順](https://developer.tiledesk.com/installation/installation.md)。GitHubのファイルは閲覧不可"
          },
          {
            "方法": "クラウド",
            "入手先": "[料金プラン](https://tiledesk.com/chatbot-features-pricing/)：14日間の試用後、Pro、Business、Enterprise"
          },
          {
            "方法": "公式サイト",
            "入手先": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            "方法": "プライバシー",
            "入手先": "[Tiledeskのプライバシーポリシー](https://tiledesk.com/privacy-html/)"
          },
          {
            "方法": "バージョン",
            "入手先": "サーバーパッケージ3.9.1（[npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)）"
          },
          {
            "方法": "最終更新",
            "入手先": "2026年12月28日（npmリリース）"
          }
        ],
        note: "プランはTiledeskがユーロ建てで請求します。2027年1月1日確認。"
      },
      setup: {
        id: "getting-started",
        title: "Tiledeskの始め方",
        content: "**最も早い方法はクラウド試用です。14日間、クレジットカード不要です。**",
        numberedItems: [
          "[tiledesk.com](https://tiledesk.com)で14日間の試用に登録します。",
          "ビジュアルエディターで会話を設計します。",
          "文書やナレッジベースなどの情報源を接続します。",
          "Web、WhatsApp、音声などのチャネルにエージェントを公開します。",
          "自社運用する場合は、Tiledeskからファイルを入手し、[インストール手順](https://developer.tiledesk.com/installation/installation.md)に従い、「設定」の「連携」でモデルサーバーを追加します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルとハードウェア",
        content: [
          "**「設定」の「連携」でOllamaサーバーを追加します。入力欄はサーバーURL、任意のAPIキー、モデル一覧です。** これは2026年12月25日に確認したComposeガイドの内容で、ダッシュボードはポート8081でした。",
          "公式サイトは、オンプレミス導入でQdrantなどのローカルなベクトル保存も使えるとしています。"
        ],
        items: [
          "開発者向け文書の[ハードウェアページ](https://developer.tiledesk.com/installation/hardware.md)は、アプリ用とMongoDB用の最低2台のサーバーを勧めています。",
          "試験にはAWSのt2.small相当、本番にはc4.largeを挙げています。",
          "LLaMA 3のような大きなモデルを自分で動かす場合は、40GB以上のGPUメモリと128GB以上のRAMとしています。小さいモデルはより少なくて済みますが、数値の記載はありません。"
        ],
        note: "ハードウェアの数値は提供元の目安です。"
      },
      usage: {
        id: "usage",
        title: "Tiledeskの使いどころ",
        content: "**公式サイトが挙げている用途は次のとおりです。**",
        items: [
          "AIエージェントから担当者が引き継ぐカスタマーサポート。",
          "見込み客の選別と振り分け。",
          "カレンダーと連携した、Web、WhatsApp、音声での予約受付。",
          "受信メールの読み取りと処理。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Tiledeskでよくある失敗",
        content: "**リスクの多くはセルフホストの初期構成にあります。**",
        items: [
          "Composeガイドの初期管理者アカウントを変更しないまま使うこと（2026年12月25日確認）。",
          "RabbitMQとRedisを省くこと。[ハードウェアのページ](https://developer.tiledesk.com/installation/hardware.md)では、どちらもTiledeskより先に導入する必要があります。",
          "Helmガイドをそのまま本番で使うこと。[同ガイドはベータ版](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md)で、夜間ビルドのDockerイメージに不具合がありうると注意しています。",
          "自社運用ならローカルだと考えること。Composeファイルは初期設定でOpenAIを指していました。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**完全な自前運用の場合、[プライバシーポリシー](https://tiledesk.com/privacy-html/)は、そこに保存された会話データをTiledeskが受け取らない、またはアクセスできない場合があると述べています。** そのデータの責任は運用者にあります。",
          "クラウドでは、同じポリシーがOpenAIベースの機能を使う場合のAI処理先としてOpenAI Irelandを挙げ、選んだ事業者や連携によりデータが欧州経済領域の外に移ることがあるとしています。WhatsAppなどのチャネルは常にその事業者を経由します。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Chatwoot](/ja/power-local-llm/chatwoot-review)",
            "対応環境": "自前運用、Web",
            "価格／ライセンス": "フリーミアム／MITコア",
            "主な違い": "サポート窓口中心でAIエージェントは有料"
          },
          {
            "アプリ": "[ChatterMate](/ja/power-local-llm/chattermate-review)",
            "対応環境": "自前運用、Web",
            "価格／ライセンス": "フリーミアム／Apache-2.0",
            "主な違い": "AI中心の窓口でローカルモデル対応"
          },
          {
            "アプリ": "[Typebot](/ja/power-local-llm/typebot-review)",
            "対応環境": "自前運用、Web",
            "価格／ライセンス": "フリーミアム／FSL",
            "主な違い": "フロー型のチャットボットとフォーム"
          },
          {
            "アプリ": "[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "対応環境": "Web",
            "価格／ライセンス": "フリーミアム／Apache 2.0",
            "主な違い": "LLMフロー作成向けで受信箱はなし"
          }
        ],
        note: "選ぶ前に各プロジェクトの最新の条件を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Tiledeskは本当にオープンソースですか？",
            a: "npmのサーバーパッケージはAGPL-3.0を宣言していますが、LICENSEファイルはMITです。どちらが適用されるか確認してください。デプロイ用リポジトリ、ダッシュボード、Design Studioは2026年12月25日時点でMITで、2027年1月1日には公開状態で閲覧できませんでした。一部のDockerイメージはEnterprise顧客向けです。"
          },
          {
            q: "自社ブランドで顧客に提供できますか？",
            a: "Tiledeskはホワイトラベルを販売しています。サーバーパッケージを自分で運用する場合は、サーバーのライセンスと義務を専門家に確認してください。本記事は法的助言ではありません。"
          },
          {
            q: "Kubernetesは必須ですか？",
            a: "いいえ。試すにはDocker Composeの手順があります。Kubernetes向けのHelmチャートは、そのまま本番で使わないようプロジェクトが注意しています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "有人への引き継ぎ、複数チャネル、ビジュアルなエージェント作成を一つにまとめたいならTiledeskは検討に値します。まずクラウド試用から始めてください。セルフホストでは、最新ファイルの入手先を先に確認し、複数サービスの運用と保護ができる担当者が必要です。ノートPC向けの単体アプリではなく、ローカル完結には初期設定の変更が必要です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "Tiledeskの[公式サイト](https://tiledesk.com)、[料金](https://tiledesk.com/chatbot-features-pricing/)、[プライバシーポリシー](https://tiledesk.com/privacy-html/)（2027年1月1日確認）。",
          "[インストール手順](https://developer.tiledesk.com/installation/installation.md)、[Helmガイド](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md)、[ハードウェアのページ](https://developer.tiledesk.com/installation/hardware.md)（2027年1月1日確認）。",
          "[npmのサーバーパッケージ](https://www.npmjs.com/package/@tiledesk/tiledesk-server)、バージョン3.9.1（2027年1月1日確認）。",
          "GitHubのComposeガイド、Composeファイル、ダッシュボードの連携一覧、Design StudioのREADME（2026年12月25日確認。2027年1月1日には閲覧できませんでした）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Chatwootレビュー](/ja/power-local-llm/chatwoot-review)：自前運用のサポート窓口。",
          "[ChatterMateレビュー](/ja/power-local-llm/chattermate-review)：ローカルモデル対応のAIサポート窓口。",
          "[Typebotレビュー](/ja/power-local-llm/typebot-review)：フロー型チャットボット作成。",
          "[ローカルLLMソフト一覧](/ja/directory)：ローカルAIツールの総合カタログ。"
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
    title: "Análise do Tiledesk: chat de IA com repasse humano",
    seoTitle: "Análise do Tiledesk: chat de IA com repasse humano",
    intro: "O Tiledesk é uma plataforma de agentes de IA e chat ao vivo da Tiledesk S.r.l., da Itália. Você usa a nuvem da empresa ou hospeda por conta própria. Esta análise se baseia no site, na documentação para desenvolvedores e no pacote npm, lidos em 1º de janeiro de 2027; os dados dos arquivos do GitHub são de 25 de dezembro de 2026.",
    metaDescription: "O Tiledesk une um editor visual de agentes de IA ao repasse para uma pessoa, na web e no WhatsApp. Segundo a empresa, local usa Llama ou Mistral.",
    twitterDescription: "Análise do Tiledesk: agentes de IA e equipe no mesmo sistema, na nuvem ou auto-hospedado, com modelos abertos segundo a empresa.",
    audience: "Equipes que querem um agente de atendimento no próprio servidor e precisam saber o que a configuração padrão faz antes de expô-la.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Tiledesk",
    targetKeywords: [
      "tiledesk análise",
      "tiledesk self-hosted",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk edição comunidade",
      "alternativa ao tiledesk",
      "licença do tiledesk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**O ponto forte do Tiledesk: agentes de IA e sua equipe trabalham no mesmo sistema, com editor visual de fluxos, caixa de chat ao vivo e repasse para uma pessoa, na web, WhatsApp, voz e e-mail.** Segundo a empresa, instalações próprias podem usar modelos abertos como Llama ou Mistral; o arquivo de auto-hospedagem apontava para a OpenAI enquanto não fosse alterado.",
    quickAnswerTop: {
      pt: {
        question: "O Tiledesk funciona com modelos locais?",
        answer: "Sim, segundo o Tiledesk: o site diz que instalações em infraestrutura própria podem conectar modelos abertos como Llama e Mistral, e o guia do Compose (lido em 25 de dezembro de 2026) mostrava um campo Ollama em Configurações, Integrações. O ponto forte é que o agente de IA e a equipe dividem o mesmo chat, com repasse para uma pessoa.",
        bullets: [
          "O servidor de modelos fica por sua conta.",
          "O teste na nuvem dura 14 dias sem cartão, segundo a página de preços.",
          "Os repositórios do GitHub para auto-hospedagem respondiam \"not found\" em 1º de janeiro de 2027."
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
        label: "Antes de instalar o Tiledesk",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Tiledesk?",
        anchor: "what-is-tiledesk"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Primeiros passos com o Tiledesk",
        anchor: "getting-started"
      },
      {
        label: "Modelos locais e hardware",
        anchor: "local-models"
      },
      {
        label: "Para que usar o Tiledesk",
        anchor: "usage"
      },
      {
        label: "Erros comuns com o Tiledesk",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
            text: "O Tiledesk é uma plataforma de agentes de IA e chat ao vivo que você pode usar na nuvem ou hospedar."
          },
          {
            type: "plain-terms",
            text: "É um chat de suporte com um construtor de bots. Você sobe vários serviços em um servidor e depois indica qual modelo de IA usar."
          }
        ],
        items: [
          "Manutenção: pacote do servidor 3.9.1 publicado no npm em 28 de dezembro de 2026.",
          "Licenças: o pacote do servidor 3.9.1 declara AGPL-3.0 no package.json, mas traz um arquivo LICENSE MIT; confirme qual vale. Arquivos de implantação, painel e Design Studio tinham licença MIT na leitura de 25 de dezembro de 2026.",
          "Custo: o pacote do servidor no npm pode ser baixado sem pagar; o plano em nuvem Pro custa 149 € por mês, ou 124 € por mês no pagamento anual.",
          "Empresa: Tiledesk S.r.l., Soleto (Lecce), Itália."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não instalou, executou nem mediu o Tiledesk. As informações vêm de páginas e arquivos da empresa, com a data de leitura."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Tiledesk",
        content: "**Peça ao Tiledesk os arquivos de instalação atuais antes de planejar a auto-hospedagem e trate o início rápido como um teste.**",
        items: [
          "Repositórios: em 1º de janeiro de 2027, os repositórios de implantação, painel e Design Studio do Tiledesk no GitHub respondiam \"not found\", e a página da organização não listava repositórios públicos. A [documentação de instalação](https://developer.tiledesk.com/installation/installation.md) continua apontando para lá. Pergunte ao Tiledesk onde obter os arquivos.",
          "Beta e login padrão: o guia Compose classifica a configuração comunitária como beta e informa uma conta de administrador padrão (admin@tiledesk.com, senha superadmin). Troque antes que outras pessoas alcancem o servidor.",
          "Diferença de versão: o arquivo Compose, lido em 25 de dezembro de 2026, fixava a imagem do servidor 2.13.23-op1, enquanto o [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) lista o servidor 3.9.1. Confira as tags antes de implantar.",
          "Padrões em nuvem: o arquivo define o endpoint da OpenAI, e o guia trata embeddings próprios como substituto opcional dos padrões da OpenAI. Ajuste os dois se o conteúdo precisa ficar no seu servidor.",
          "Marcação de plano: o código do painel marca as integrações Ollama e vLLM como Pro. Não conseguimos checar se isso limita uma instalação própria.",
          "Alternativas: [Chatwoot](/pt/power-local-llm/chatwoot-review) se o foco é o help desk, [ChatterMate](/pt/power-local-llm/chattermate-review) se quer um widget voltado para IA."
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "O que é o Tiledesk?",
        content: [
          "**O Tiledesk junta uma caixa de chat ao vivo a um construtor de agentes de IA.** O site descreve o desenho visual de conversas, uma base de conhecimento de onde o agente responde, canais como web, WhatsApp, voz e e-mail, ferramentas MCP e a passagem para um humano.",
          "As partes são projetos separados. O Design Studio, o editor de fluxos, informa que não roda sozinho e precisa de um ambiente Tiledesk com login."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Use a nuvem ou hospede pelo terminal com Docker ou Helm depois de obter os arquivos com a Tiledesk.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Self-hosted",
            "Como obter": "[Documentação](https://developer.tiledesk.com/installation/installation.md); arquivos no GitHub inacessíveis"
          },
          {
            "Opção": "Nuvem",
            "Como obter": "[Planos](https://tiledesk.com/chatbot-features-pricing/): teste de 14 dias e depois Pro, Business ou Enterprise"
          },
          {
            "Opção": "Site",
            "Como obter": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política de privacidade do Tiledesk](https://tiledesk.com/privacy-html/)"
          },
          {
            "Opção": "Versão",
            "Como obter": "Pacote do servidor 3.9.1 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))"
          },
          {
            "Opção": "Última atualização",
            "Como obter": "28 de dezembro de 2026 (versão no npm)"
          }
        ],
        note: "O Tiledesk cobra os planos em euros; preços lidos em 1º de janeiro de 2027."
      },
      setup: {
        id: "getting-started",
        title: "Primeiros passos com o Tiledesk",
        content: "**O teste na nuvem é o começo mais rápido: 14 dias, sem cartão.**",
        numberedItems: [
          "Cadastre-se em [tiledesk.com](https://tiledesk.com) para o teste de 14 dias.",
          "Desenhe a conversa no editor visual.",
          "Conecte seu conhecimento: documentos, base de conhecimento ou outras fontes.",
          "Publique o agente no seu canal, como web, WhatsApp ou voz.",
          "Para auto-hospedar, obtenha os arquivos com o Tiledesk, siga a [documentação de instalação](https://developer.tiledesk.com/installation/installation.md) e adicione seu servidor de modelos em Configurações, Integrações."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais e hardware",
        content: [
          "**Adicione seu servidor Ollama em Configurações, Integrações; o formulário pede a URL, uma chave de API opcional e a lista de modelos.** Isso vem do guia do Compose lido em 25 de dezembro de 2026, que colocava o painel na porta 8081.",
          "O site do Tiledesk também diz que instalações próprias podem usar armazenamento vetorial local, como o Qdrant."
        ],
        items: [
          "A [página de hardware](https://developer.tiledesk.com/installation/hardware.md) da documentação recomenda pelo menos dois servidores, um para a aplicação e outro para o MongoDB.",
          "Para testes cita uma AWS t2.small ou similar, e para produção uma c4.large.",
          "Para hospedar um modelo grande como o LLaMA 3, indica GPU com 40 GB de memória ou mais e 128 GB de RAM ou mais. Modelos menores pedem menos; a página não traz números."
        ],
        note: "Os números de hardware são orientações do fabricante."
      },
      usage: {
        id: "usage",
        title: "Para que usar o Tiledesk",
        content: "**Estes são os usos que o Tiledesk apresenta no site.**",
        items: [
          "Atendimento ao cliente em que uma pessoa assume no lugar do agente de IA.",
          "Qualificação e encaminhamento de leads.",
          "Agendamento por web, WhatsApp ou voz, ligado a um calendário.",
          "Leitura e processamento de e-mails recebidos."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns com o Tiledesk",
        content: "**A maior parte do risco está na configuração padrão de auto-hospedagem.**",
        items: [
          "Deixar a conta de administrador padrão do guia do Compose sem alteração (guia lido em 25 de dezembro de 2026).",
          "Pular RabbitMQ e Redis: a [página de hardware](https://developer.tiledesk.com/installation/hardware.md) diz que os dois precisam ser instalados antes do Tiledesk.",
          "Usar o guia do Helm sem mudanças em produção: [ele está marcado como beta](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) e avisa que as imagens Docker noturnas podem ter bugs.",
          "Achar que auto-hospedado é o mesmo que local: o arquivo Compose apontava para a OpenAI por padrão."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Em uma implantação totalmente própria, a [política de privacidade](https://tiledesk.com/privacy-html/) diz que a Tiledesk pode não receber nem ter acesso aos dados de conversa armazenados ali.** A responsabilidade por esses dados é sua.",
          "No serviço em nuvem, a mesma política cita a OpenAI Ireland para as funções de IA quando recursos baseados na OpenAI são usados, e avisa que alguns provedores ou integrações escolhidos podem levar dados para fora do Espaço Econômico Europeu. Canais como o WhatsApp sempre envolvem o próprio provedor."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Chatwoot](/pt/power-local-llm/chatwoot-review)",
            Plataformas: "Self-hosted, web",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Antes de tudo help desk; o agente de IA é pago"
          },
          {
            App: "[ChatterMate](/pt/power-local-llm/chattermate-review)",
            Plataformas: "Self-hosted, web",
            "Preço / licença": "Freemium / Apache-2.0",
            "Principal diferença": "Widget e caixa focados em IA, com modelos locais"
          },
          {
            App: "[Typebot](/pt/power-local-llm/typebot-review)",
            Plataformas: "Self-hosted, web",
            "Preço / licença": "Freemium / FSL",
            "Principal diferença": "Chatbots e formulários em fluxos, código disponível"
          },
          {
            App: "[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            Plataformas: "Web",
            "Preço / licença": "Freemium / Apache 2.0",
            "Principal diferença": "Construtor de fluxos LLM, sem caixa de suporte"
          }
        ],
        note: "Confira os termos atuais de cada projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Tiledesk é mesmo open source?",
            a: "O pacote do servidor no npm declara AGPL-3.0, mas traz um arquivo LICENSE MIT; confirme qual vale. O repositório de implantação, o painel e o Design Studio tinham licença MIT em 25 de dezembro de 2026 e não estavam acessíveis em 1º de janeiro de 2027. Algumas imagens Docker são exclusivas de clientes Enterprise."
          },
          {
            q: "Posso oferecer o Tiledesk a clientes com minha marca?",
            a: "A Tiledesk vende uma opção white label. Se rodar você mesmo o pacote do servidor, peça a um profissional que avalie a licença do servidor e suas obrigações; isto não é aconselhamento jurídico."
          },
          {
            q: "Preciso de Kubernetes?",
            a: "Não. Para experimentar há o Docker Compose documentado; existem charts Helm para Kubernetes que, segundo o projeto, não devem ser usados como estão em produção."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Vale olhar o Tiledesk se você quer repasse para pessoas, vários canais e um editor visual de agentes no mesmo sistema. Comece pelo teste na nuvem. Para auto-hospedar, confirme primeiro onde obter os arquivos atuais e tenha alguém capaz de operar e proteger vários serviços. Não é um app de notebook, e só fica local depois de mudar as configurações padrão."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site](https://tiledesk.com), [preços](https://tiledesk.com/chatbot-features-pricing/) e [política de privacidade](https://tiledesk.com/privacy-html/) do Tiledesk, lidos em 1º de janeiro de 2027.",
          "[Documentação de instalação](https://developer.tiledesk.com/installation/installation.md), [guia do Helm](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) e [página de hardware](https://developer.tiledesk.com/installation/hardware.md), lidos em 1º de janeiro de 2027.",
          "[Pacote do servidor no npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server), versão 3.9.1, lido em 1º de janeiro de 2027.",
          "Guia e arquivo do Compose, lista de integrações do painel e README do Design Studio no GitHub, lidos em 25 de dezembro de 2026; os repositórios não estavam acessíveis em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Chatwoot](/pt/power-local-llm/chatwoot-review), help desk self-hosted.",
          "[Análise do ChatterMate](/pt/power-local-llm/chattermate-review), widget de suporte com IA e modelos locais.",
          "[Análise do Typebot](/pt/power-local-llm/typebot-review), construtor de chatbots em fluxos.",
          "[Diretório de software para LLM local](/pt/directory), o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Tiledesk: دردشة ذكية مع تحويل إلى موظف",
    seoTitle: "مراجعة Tiledesk: دردشة ذكية مع تحويل إلى موظف",
    intro: "Tiledesk منصة لوكلاء الذكاء الاصطناعي والدردشة المباشرة من شركة Tiledesk S.r.l. في إيطاليا. يمكنك استخدام سحابة الشركة أو استضافتها بنفسك. تستند هذه المراجعة إلى الموقع ووثائق المطورين وحزمة npm، وقد قُرئت في 1 يناير 2027؛ أما تفاصيل ملفات GitHub فقُرئت في 25 ديسمبر 2026.",
    metaDescription: "يجمع Tiledesk بين محرر مرئي لوكلاء الذكاء الاصطناعي والتحويل إلى موظف عبر الويب وWhatsApp. وتقول الشركة إن التثبيت المحلي يدعم Llama أو Mistral.",
    twitterDescription: "مراجعة Tiledesk: وكلاء ذكاء اصطناعي وموظفون في نظام واحد، سحابيًا أو باستضافة ذاتية، مع نماذج مفتوحة بحسب الشركة.",
    audience: "فرق تريد وكيلًا لدعم العملاء على خادمها الخاص وتحتاج إلى معرفة ما يفعله الإعداد الافتراضي قبل إتاحته.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Tiledesk",
    targetKeywords: [
      "مراجعة Tiledesk",
      "Tiledesk استضافة ذاتية",
      "Tiledesk docker compose",
      "Tiledesk ollama",
      "Tiledesk النسخة المجتمعية",
      "بديل Tiledesk",
      "ترخيص Tiledesk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**قوة Tiledesk أن وكلاء الذكاء الاصطناعي وفريقك يعملون في نظام واحد: محرر مرئي للتدفقات وصندوق دردشة مباشرة وتحويل إلى شخص، عبر الويب وWhatsApp والصوت والبريد.** وتقول الشركة إن التثبيت على خوادمك يمكنه استخدام نماذج مفتوحة مثل Llama أو Mistral؛ وكان ملف الاستضافة الذاتية يشير إلى OpenAI ما لم يُعدَّل.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Tiledesk مع النماذج المحلية؟",
        answer: "نعم، بحسب Tiledesk: يذكر موقعه أن التثبيت على بنيتك الخاصة يمكنه ربط نماذج مفتوحة مثل Llama وMistral، وأظهر دليل Compose (قُرئ في 25 ديسمبر 2026) حقلًا لـ Ollama ضمن الإعدادات ثم التكاملات. ونقطة قوته أن الوكيل الذكي والفريق يتشاركان المحادثة مع التحويل إلى شخص.",
        bullets: [
          "تشغيل خادم النماذج مسؤوليتك.",
          "تمتد التجربة السحابية 14 يومًا دون بطاقة ائتمان بحسب صفحة الأسعار.",
          "أعادت مستودعات GitHub الخاصة بالاستضافة الذاتية \"not found\" في 1 يناير 2027."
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
        label: "قبل تثبيت Tiledesk",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Tiledesk؟",
        anchor: "what-is-tiledesk"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "البدء مع Tiledesk",
        anchor: "getting-started"
      },
      {
        label: "النماذج المحلية والعتاد",
        anchor: "local-models"
      },
      {
        label: "فيمَ تستخدم Tiledesk",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة مع Tiledesk",
        anchor: "common-mistakes"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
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
        label: "الخلاصة",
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
            text: "Tiledesk منصة لوكلاء الذكاء الاصطناعي والدردشة المباشرة يمكنك استخدامها سحابيًا أو استضافتها بنفسك."
          },
          {
            type: "plain-terms",
            text: "هي دردشة دعم مع أداة لبناء الروبوتات. تشغّل عدة خدمات على خادم ثم تحدد نموذج الذكاء الاصطناعي المستخدم."
          }
        ],
        items: [
          "الصيانة: نُشرت حزمة الخادم 3.9.1 على npm في 28 ديسمبر 2026.",
          "التراخيص: تعلن حزمة الخادم 3.9.1 ترخيص AGPL-3.0 في package.json لكنها تتضمن ملف LICENSE بترخيص MIT، فتأكد من الساري. وكانت ملفات النشر ولوحة التحكم وDesign Studio بترخيص MIT عند قراءتها في 25 ديسمبر 2026.",
          "التكلفة: يمكن تنزيل حزمة الخادم من npm دون رسوم، وخطة Pro السحابية بسعر 149 يورو شهريًا، أو 124 يورو شهريًا عند الدفع سنويًا.",
          "الشركة: Tiledesk S.r.l. في سوليتو (ليتشي)، إيطاليا."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يقم PromptQuorum بتثبيت Tiledesk أو تشغيله أو قياسه. المعلومات التالية من صفحات الشركة وملفاتها مع تاريخ قراءتها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Tiledesk",
        content: "**اطلب من Tiledesk ملفات التثبيت الحالية قبل التخطيط للاستضافة الذاتية، وتعامل مع البدء السريع على أنه إعداد تجريبي.**",
        items: [
          "المستودعات: في 1 يناير 2027 أعادت مستودعات النشر ولوحة التحكم وDesign Studio على GitHub رسالة \"not found\"، ولم تعرض صفحة المؤسسة أي مستودعات عامة. ولا تزال [وثائق التثبيت](https://developer.tiledesk.com/installation/installation.md) تربط إليها. اسأل Tiledesk من أين تحصل على الملفات.",
          "تجريبي وحساب افتراضي: يصف دليل Compose الإعداد المجتمعي بأنه تجريبي ويذكر حساب مدير افتراضيًا (admin@tiledesk.com وكلمة المرور superadmin). غيّره قبل أن يصل إلى الخادم أحد غيرك.",
          "فرق الإصدارات: ثبّت ملف Compose عند قراءته في 25 ديسمبر 2026 صورة الخادم 2.13.23-op1، بينما يعرض [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) الخادم 3.9.1. تحقق من وسوم الصور قبل النشر.",
          "إعدادات سحابية افتراضية: يضبط الملف نقطة OpenAI، ويعرض الدليل التضمينات المخصصة بديلًا اختياريًا لتضمينات OpenAI الافتراضية. غيّر الاثنين إن كان يجب أن يبقى المحتوى على خادمك.",
          "وسوم الخطط: تضع شيفرة لوحة التحكم تكاملي Ollama وvLLM ضمن خطة Pro. ولم نتمكن من التحقق من أثر ذلك على التثبيت الذاتي.",
          "بدائل: [Chatwoot](/ar/power-local-llm/chatwoot-review) إن كان الأساس مكتب دعم، و[ChatterMate](/ar/power-local-llm/chattermate-review) إن أردت أداة دعم تقوم على الذكاء الاصطناعي."
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "ما هو Tiledesk؟",
        content: [
          "**يجمع Tiledesk بين صندوق دردشة مباشرة وأداة لبناء وكلاء الذكاء الاصطناعي.** يصف موقعه تصميم المحادثات مرئيًا، وقاعدة معرفة يجيب منها الوكيل، وقنوات منها الويب وWhatsApp والصوت والبريد، وأدوات MCP، والتحويل إلى موظف.",
          "المكوّنات مشاريع منفصلة. ويذكر Design Studio، محرر التدفقات، أنه لا يعمل وحده ويحتاج إلى بيئة Tiledesk مع تسجيل دخول."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**استخدم السحابة، أو استضفه بنفسك عبر Docker أو Helm من سطر الأوامر بعد الحصول على الملفات من Tiledesk.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "استضافة ذاتية",
            "طريقة الحصول": "[وثائق التثبيت](https://developer.tiledesk.com/installation/installation.md)؛ ملفات GitHub غير متاحة"
          },
          {
            "الخيار": "السحابة",
            "طريقة الحصول": "[الخطط](https://tiledesk.com/chatbot-features-pricing/): تجربة 14 يومًا ثم Pro أو Business أو Enterprise"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[سياسة خصوصية Tiledesk](https://tiledesk.com/privacy-html/)"
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "حزمة الخادم 3.9.1 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))"
          },
          {
            "الخيار": "آخر تحديث",
            "طريقة الحصول": "28 ديسمبر 2026 (إصدار npm)"
          }
        ],
        note: "تحصّل Tiledesk أسعار الخطط باليورو؛ قُرئت في 1 يناير 2027."
      },
      setup: {
        id: "getting-started",
        title: "البدء مع Tiledesk",
        content: "**أسرع بداية هي التجربة السحابية: 14 يومًا دون بطاقة ائتمان.**",
        numberedItems: [
          "سجّل في [tiledesk.com](https://tiledesk.com) للتجربة لمدة 14 يومًا.",
          "صمّم المحادثة في المحرر المرئي.",
          "اربط معرفتك: مستندات أو قاعدة معرفة أو مصادر أخرى.",
          "انشر الوكيل على قناتك، مثل الويب أو WhatsApp أو الصوت.",
          "للاستضافة الذاتية، احصل على الملفات من Tiledesk واتبع [وثائق التثبيت](https://developer.tiledesk.com/installation/installation.md) ثم أضف خادم النماذج ضمن الإعدادات ثم التكاملات."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية والعتاد",
        content: [
          "**أضف خادم Ollama ضمن الإعدادات ثم التكاملات؛ يطلب النموذج عنوان الخادم ومفتاح API اختياريًا وقائمة النماذج.** هذا من دليل Compose المقروء في 25 ديسمبر 2026، وكانت لوحة التحكم فيه على المنفذ 8081.",
          "ويذكر موقع Tiledesk أيضًا أن التثبيت المحلي يمكنه استخدام تخزين متجهي محلي مثل Qdrant."
        ],
        items: [
          "توصي [صفحة العتاد](https://developer.tiledesk.com/installation/hardware.md) في وثائق المطورين بخادمين على الأقل، أحدهما للتطبيق والآخر لقاعدة MongoDB.",
          "وتذكر للاختبار خادم AWS من نوع t2.small أو ما يعادله، وللإنتاج c4.large.",
          "ولاستضافة نموذج كبير مثل LLaMA 3 تذكر بطاقة رسومية بذاكرة 40 GB أو أكثر وذاكرة RAM لا تقل عن 128 GB. النماذج الأصغر تحتاج أقل، ولا تذكر الصفحة أرقامًا لها."
        ],
        note: "أرقام العتاد إرشادات من الشركة."
      },
      usage: {
        id: "usage",
        title: "فيمَ تستخدم Tiledesk",
        content: "**هذه هي الاستخدامات التي يعرضها موقع Tiledesk.**",
        items: [
          "خدمة عملاء يتولى فيها موظف المحادثة من الوكيل الذكي.",
          "تأهيل العملاء المحتملين وتوجيههم.",
          "حجز المواعيد عبر الويب أو WhatsApp أو الصوت مع ربط التقويم.",
          "قراءة رسائل البريد الواردة ومعالجتها."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة مع Tiledesk",
        content: "**يتركز معظم الخطر في الإعداد الافتراضي للاستضافة الذاتية.**",
        items: [
          "ترك حساب المسؤول الافتراضي الوارد في دليل Compose دون تغيير (قُرئ الدليل في 25 ديسمبر 2026).",
          "إغفال RabbitMQ وRedis: تذكر [صفحة العتاد](https://developer.tiledesk.com/installation/hardware.md) أنه يجب تثبيتهما قبل Tiledesk.",
          "استخدام دليل Helm كما هو في الإنتاج: [الدليل موسوم بأنه تجريبي](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) وينبه إلى أن صور Docker الليلية قد تحتوي أخطاء.",
          "افتراض أن الاستضافة الذاتية تعني التشغيل المحلي: كان ملف Compose يشير إلى OpenAI افتراضيًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**تقول [سياسة الخصوصية](https://tiledesk.com/privacy-html/) إنه في النشر الذاتي الكامل قد لا تستلم Tiledesk بيانات المحادثات المخزنة هناك ولا يمكنها الوصول إليها.** وتصبح المسؤولية عنها عليك.",
          "وفي الخدمة السحابية تذكر السياسة نفسها OpenAI Ireland لوظائف الذكاء الاصطناعي عند استخدام الميزات المعتمدة على OpenAI، وتنبّه إلى أن بعض المزوّدين أو التكاملات التي تختارها قد تنقل البيانات خارج المنطقة الاقتصادية الأوروبية. وقنوات مثل WhatsApp تمر دائمًا بمزوّدها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Chatwoot](/ar/power-local-llm/chatwoot-review)",
            "المنصات": "ذاتي الاستضافة، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الأساسي": "مكتب دعم أولًا، ووكيل الذكاء مدفوع"
          },
          {
            "التطبيق": "[ChatterMate](/ar/power-local-llm/chattermate-review)",
            "المنصات": "ذاتي الاستضافة، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / Apache-2.0",
            "الفرق الأساسي": "دعم قائم على الذكاء مع نماذج محلية"
          },
          {
            "التطبيق": "[Typebot](/ar/power-local-llm/typebot-review)",
            "المنصات": "ذاتي الاستضافة، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / FSL",
            "الفرق الأساسي": "روبوتات ونماذج بالتدفقات، مصدر متاح"
          },
          {
            "التطبيق": "[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "المنصات": "ويب",
            "السعر / الترخيص": "مجاني جزئيًا / Apache 2.0",
            "الفرق الأساسي": "بناء تدفقات LLM دون صندوق دعم"
          }
        ],
        note: "تحقق من الشروط الحالية لكل مشروع قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Tiledesk مفتوح المصدر فعلًا؟",
            a: "تعلن حزمة الخادم على npm ترخيص AGPL-3.0 لكنها تتضمن ملف LICENSE بترخيص MIT، فتأكد من الساري. وكان مستودع النشر ولوحة التحكم وDesign Studio بترخيص MIT في 25 ديسمبر 2026، ولم تكن متاحة للعموم في 1 يناير 2027. وبعض صور Docker مخصصة لعملاء Enterprise."
          },
          {
            q: "هل يمكنني تقديمه لعملائي بعلامتي التجارية؟",
            a: "تبيع Tiledesk خيار العلامة البيضاء. وإن شغّلت حزمة الخادم بنفسك فاستشر مختصًا في ترخيص الخادم والتزاماته، فهذه ليست استشارة قانونية."
          },
          {
            q: "هل أحتاج إلى Kubernetes؟",
            a: "لا. يوثّق المشروع Docker Compose للتجربة، ويقدم مخططات Helm لـ Kubernetes يقول إنه لا ينبغي استخدامها كما هي في الإنتاج."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق Tiledesk النظر إذا أردت التحويل إلى موظف وعدة قنوات ومحررًا مرئيًا للوكلاء في نظام واحد. ابدأ بالتجربة السحابية. وللاستضافة الذاتية تأكد أولًا من مصدر الملفات الحالية، ووفّر من يستطيع تشغيل عدة خدمات وتأمينها. إنه ليس تطبيقًا لحاسوب محمول واحد، ولا يصبح محليًا إلا بتغيير الإعدادات الافتراضية."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع](https://tiledesk.com) Tiledesk و[الأسعار](https://tiledesk.com/chatbot-features-pricing/) و[سياسة الخصوصية](https://tiledesk.com/privacy-html/)، قُرئت في 1 يناير 2027.",
          "[وثائق التثبيت](https://developer.tiledesk.com/installation/installation.md) و[دليل Helm](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) و[صفحة العتاد](https://developer.tiledesk.com/installation/hardware.md)، قُرئت في 1 يناير 2027.",
          "[حزمة الخادم على npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)، الإصدار 3.9.1، قُرئت في 1 يناير 2027.",
          "دليل Compose وملفه وقائمة تكاملات لوحة التحكم وملف README الخاص بـ Design Studio على GitHub، قُرئت في 25 ديسمبر 2026؛ ولم تكن المستودعات متاحة في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Chatwoot](/ar/power-local-llm/chatwoot-review)، مكتب دعم ذاتي الاستضافة.",
          "[مراجعة ChatterMate](/ar/power-local-llm/chattermate-review)، أداة دعم بالذكاء الاصطناعي ونماذج محلية.",
          "[مراجعة Typebot](/ar/power-local-llm/typebot-review)، بناء روبوتات بالتدفقات.",
          "[دليل برمجيات LLM المحلية](/ar/directory)، الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Tiledesk评测解读：AI客服可随时转人工",
    seoTitle: "Tiledesk评测解读：AI客服可随时转人工",
    intro: "Tiledesk 是意大利 Tiledesk S.r.l. 推出的 AI 智能体与在线客服平台。你可以使用厂商云服务，也可以自行托管。本文依据 2027年1月1日查阅的官网、开发者文档和 npm 包撰写；来自 GitHub 文件的信息查阅于 2026年12月25日。",
    metaDescription: "Tiledesk把可视化 AI 智能体编辑器与转人工功能合在一起，支持网页和 WhatsApp。厂商称，本地部署可连接 Llama 或 Mistral 等开源模型。",
    twitterDescription: "Tiledesk 解读：AI 智能体与人工坐席在同一系统中协作，可用云端或自行托管，厂商称支持开源模型。",
    audience: "想在自己服务器上运行客服智能体、并希望在对外开放前了解默认配置内容的团队。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Tiledesk 评测",
    targetKeywords: [
      "tiledesk 评测",
      "tiledesk 自托管",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk 社区版",
      "tiledesk 替代品",
      "tiledesk 许可证"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**Tiledesk 的强项是让 AI 智能体和人工团队在同一系统中工作：可视化流程编辑器、在线客服收件箱和转人工功能，覆盖网页、WhatsApp、语音和邮件。** 厂商称本地部署可使用 Llama 或 Mistral 等开源模型；自托管文件在修改前默认指向 OpenAI。",
    quickAnswerTop: {
      zh: {
        question: "Tiledesk 能使用本地模型吗？",
        answer: "可以，据 Tiledesk 称：官网说明部署在自有基础设施上时可连接 Llama、Mistral 等开源模型，Compose 指南（2026年12月25日查阅）在“设置”的“集成”中有 Ollama 选项。它的强项是 AI 智能体与人工团队共用对话，并可转人工。",
        bullets: [
          "模型服务器需要你自己运行。",
          "价格页显示，云端试用为 14 天，无需信用卡。",
          "用于自托管的 GitHub 仓库在 2027年1月1日返回“not found”。"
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
        label: "安装 Tiledesk 之前",
        anchor: "before-you-install"
      },
      {
        label: "Tiledesk 是什么？",
        anchor: "what-is-tiledesk"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Tiledesk 上手步骤",
        anchor: "getting-started"
      },
      {
        label: "本地模型与硬件",
        anchor: "local-models"
      },
      {
        label: "Tiledesk 能做什么",
        anchor: "usage"
      },
      {
        label: "使用 Tiledesk 的常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "同类与替代产品",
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
            text: "Tiledesk 是 AI 智能体与在线客服平台，可用云服务，也可自行托管。"
          },
          {
            type: "plain-terms",
            text: "它是带机器人搭建工具的客服聊天系统。你在服务器上运行多个服务，再指定使用哪个 AI 模型。"
          }
        ],
        items: [
          "维护情况：服务器包 3.9.1 于 2026年12月28日发布到 npm。",
          "许可证：服务器包 3.9.1 在 package.json 中声明 AGPL-3.0，但附带 MIT 的 LICENSE 文件，请确认适用哪一个。部署文件、控制台和 Design Studio 在 2026年12月25日查阅时为 MIT。",
          "费用：npm 上的服务器包可免费下载；云端 Pro 套餐每月 149 欧元，按年支付为每月 124 欧元。",
          "开发方：Tiledesk S.r.l.，位于意大利莱切省索莱托。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未安装、运行或测量过 Tiledesk。以下内容来自厂商的页面和文件，并注明查阅日期。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Tiledesk 之前",
        content: "**规划自托管前，请先向 Tiledesk 索取最新安装文件，并把快速上手配置当作试用环境。**",
        items: [
          "代码仓库：2027年1月1日，GitHub 上的部署、控制台和 Design Studio 仓库均返回“not found”，组织页面没有列出任何公开仓库。[安装文档](https://developer.tiledesk.com/installation/installation.md)仍链接到那里。请向 Tiledesk 询问获取文件的方式。",
          "测试版与默认登录：Compose 指南将社区版配置标注为测试版，并给出默认管理员账号（admin@tiledesk.com，密码 superadmin）。在他人能访问服务器之前请先修改。",
          "版本差异：2026年12月25日查阅的 Compose 文件固定使用服务器镜像 2.13.23-op1，而 [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server) 列出的服务器版本为 3.9.1。部署前请核对镜像标签。",
          "默认指向云端：该文件设置了 OpenAI 端点，指南把自定义向量嵌入描述为可替换 OpenAI 默认嵌入的可选项。如果内容必须留在自己的服务器上，两者都要改。",
          "套餐标记：控制台源码把 Ollama 和 vLLM 集成标记为 Pro。我们无法核实这是否限制自托管安装。",
          "替代方案：以工单客服为主选 [Chatwoot](/zh/power-local-llm/chatwoot-review)，想要 AI 优先的客服组件选 [ChatterMate](/zh/power-local-llm/chattermate-review)。"
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "Tiledesk 是什么？",
        content: [
          "**Tiledesk 把在线客服收件箱和 AI 智能体搭建工具结合在一起。** 官网介绍了可视化对话设计、智能体据以回答的知识库、网页、WhatsApp、语音和邮件等渠道、MCP 工具以及转接人工。",
          "各部分是独立项目。流程编辑器 Design Studio 说明自己不能单独运行，需要已登录的 Tiledesk 环境。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可使用云服务；或向 Tiledesk 取得文件后，在终端用 Docker、Helm 自行托管。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "自托管",
            "获取途径": "[安装文档](https://developer.tiledesk.com/installation/installation.md)；GitHub 文件无法访问"
          },
          {
            "方式": "云服务",
            "获取途径": "[套餐](https://tiledesk.com/chatbot-features-pricing/)：试用 14 天，之后为 Pro、Business 或 Enterprise"
          },
          {
            "方式": "官网",
            "获取途径": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[Tiledesk 隐私政策](https://tiledesk.com/privacy-html/)"
          },
          {
            "方式": "版本",
            "获取途径": "服务器包 3.9.1（[npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)）"
          },
          {
            "方式": "最近更新",
            "获取途径": "2026年12月28日（npm 发布）"
          }
        ],
        note: "套餐费用由 Tiledesk 以欧元收取，查阅于 2027年1月1日。"
      },
      setup: {
        id: "getting-started",
        title: "Tiledesk 上手步骤",
        content: "**最快的方式是云端试用：14 天，无需信用卡。**",
        numberedItems: [
          "在 [tiledesk.com](https://tiledesk.com) 注册 14 天试用。",
          "在可视化编辑器中设计对话流程。",
          "接入你的知识：文档、知识库或其他数据源。",
          "将智能体发布到网页、WhatsApp 或语音等渠道。",
          "若要自托管，先向 Tiledesk 获取文件，按[安装文档](https://developer.tiledesk.com/installation/installation.md)操作，再在“设置”的“集成”中添加模型服务器。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型与硬件",
        content: [
          "**在“设置”的“集成”中添加 Ollama 服务器，表单要求填写服务器 URL、可选的 API 密钥和模型列表。** 以上来自 2026年12月25日查阅的 Compose 指南，其中控制台使用 8081 端口。",
          "官网还称，本地部署可使用 Qdrant 等本地向量存储。"
        ],
        items: [
          "开发者文档的[硬件页面](https://developer.tiledesk.com/installation/hardware.md)建议至少两台服务器，一台跑应用，一台跑 MongoDB。",
          "测试环境举例为 AWS t2.small 或同级，生产环境为 c4.large。",
          "若要自行托管 LLaMA 3 这类大模型，页面列出显存 40GB 以上的 GPU 和 128GB 以上内存。小模型需求更低，页面未给出数字。"
        ],
        note: "硬件数字为厂商建议。"
      },
      usage: {
        id: "usage",
        title: "Tiledesk 能做什么",
        content: "**以下是官网列出的用途。**",
        items: [
          "由人工接手 AI 智能体的客户服务。",
          "潜在客户筛选与分配。",
          "与日历联动，通过网页、WhatsApp 或语音预约。",
          "读取和处理收到的邮件。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "使用 Tiledesk 的常见错误",
        content: "**大部分风险来自默认的自托管配置。**",
        items: [
          "保留 Compose 指南中的默认管理员账户不做修改（指南查阅于 2026年12月25日）。",
          "漏装 RabbitMQ 和 Redis：[硬件页面](https://developer.tiledesk.com/installation/hardware.md)说明两者须在 Tiledesk 之前安装。",
          "原样把 Helm 指南用于生产环境：[该指南标为测试版](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md)，并提醒每夜构建的 Docker 镜像可能有缺陷。",
          "以为自托管就等于本地运行：Compose 文件默认指向 OpenAI。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**[隐私政策](https://tiledesk.com/privacy-html/)称，在完全自托管的部署中，Tiledesk 可能不会接收、也无法访问存放在那里的对话数据。** 这些数据由你负责。",
          "对于云服务，同一政策在使用基于 OpenAI 的功能时列出 OpenAI Ireland 处理 AI 请求，并说明你选择的某些服务商或集成可能将数据传到欧洲经济区之外。WhatsApp 等渠道总会经过其自身服务商。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代产品",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Chatwoot](/zh/power-local-llm/chatwoot-review)",
            "平台": "自托管、网页",
            "价格／许可证": "免费增值／MIT 核心",
            "主要区别": "以客服工单为主，AI 智能体收费"
          },
          {
            "应用": "[ChatterMate](/zh/power-local-llm/chattermate-review)",
            "平台": "自托管、网页",
            "价格／许可证": "免费增值／Apache-2.0",
            "主要区别": "AI 优先的组件与收件箱，支持本地模型"
          },
          {
            "应用": "[Typebot](/zh/power-local-llm/typebot-review)",
            "平台": "自托管、网页",
            "价格／许可证": "免费增值／FSL",
            "主要区别": "流程式聊天机器人与表单，源码可见"
          },
          {
            "应用": "[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "平台": "网页",
            "价格／许可证": "免费增值／Apache 2.0",
            "主要区别": "搭建 LLM 流程，无客服收件箱"
          }
        ],
        note: "选择前请核对各项目的最新条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Tiledesk 真的是开源的吗？",
            a: "npm 上的服务器包声明 AGPL-3.0，却附带 MIT 的 LICENSE 文件，请确认适用哪一个。部署仓库、控制台和 Design Studio 在 2026年12月25日为 MIT，2027年1月1日已无法公开访问。部分 Docker 镜像仅供企业版客户使用。"
          },
          {
            q: "可以用自己的品牌把它提供给客户吗？",
            a: "Tiledesk 出售白标方案。若自行运行服务器包，请让专业人士核查服务器的许可证及相应义务；本文不构成法律意见。"
          },
          {
            q: "必须用 Kubernetes 吗？",
            a: "不必。试用有 Docker Compose 文档；项目提供 Kubernetes 的 Helm 图表，并说明不应原样用于生产环境。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你希望把转人工、多渠道和可视化智能体编辑器放在同一系统中，Tiledesk 值得一看。建议先用云端试用。自托管前请先确认最新文件从哪里获取，并安排能运维和保护多服务架构的人员。它不是笔记本上的单一应用，要完全本地运行需修改默认设置。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "Tiledesk [官网](https://tiledesk.com)、[价格页](https://tiledesk.com/chatbot-features-pricing/)和[隐私政策](https://tiledesk.com/privacy-html/)，查阅于 2027年1月1日。",
          "[安装文档](https://developer.tiledesk.com/installation/installation.md)、[Helm 指南](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md)和[硬件页面](https://developer.tiledesk.com/installation/hardware.md)，查阅于 2027年1月1日。",
          "[npm 上的服务器包](https://www.npmjs.com/package/@tiledesk/tiledesk-server)，版本 3.9.1，查阅于 2027年1月1日。",
          "GitHub 上的 Compose 指南、Compose 文件、控制台集成列表和 Design Studio 的 README，查阅于 2026年12月25日；这些仓库在 2027年1月1日无法公开访问。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Chatwoot 评测](/zh/power-local-llm/chatwoot-review)：自托管客服系统。",
          "[ChatterMate 评测](/zh/power-local-llm/chattermate-review)：支持本地模型的 AI 客服组件。",
          "[Typebot 评测](/zh/power-local-llm/typebot-review)：流程式聊天机器人搭建工具。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整清单。"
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
    title: "Tiledesk 리뷰: 상담원에게 넘기는 AI 채팅",
    seoTitle: "Tiledesk 리뷰: 상담원에게 넘기는 AI 채팅",
    intro: "Tiledesk는 이탈리아 Tiledesk S.r.l.의 AI 에이전트·라이브 채팅 플랫폼입니다. 업체 클라우드를 쓰거나 직접 호스팅할 수 있습니다. 이 리뷰는 2027년 1월 1일에 확인한 웹사이트, 개발자 문서, npm 패키지를 바탕으로 합니다. GitHub 파일에서 나온 정보는 2026년 12월 25일에 확인했습니다.",
    metaDescription: "Tiledesk는 시각적 AI 에이전트 편집기와 상담원 인계를 웹과 WhatsApp에서 제공합니다. 업체에 따르면 자체 설치 시 Llama나 Mistral을 쓸 수 있습니다.",
    twitterDescription: "Tiledesk 리뷰: AI 에이전트와 상담원이 한 시스템에서 일합니다. 클라우드 또는 자체 호스팅이며 업체에 따르면 오픈 모델도 지원합니다.",
    audience: "자체 서버에서 고객 상담 에이전트를 운영하려 하며 공개 전에 기본 설정을 확인해야 하는 팀.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Tiledesk 리뷰",
    targetKeywords: [
      "tiledesk 리뷰",
      "tiledesk 자체 호스팅",
      "tiledesk docker compose",
      "tiledesk ollama",
      "tiledesk 커뮤니티 버전",
      "tiledesk 대안",
      "tiledesk 라이선스"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA A100"
    ],
    leadAnswerBlock: "**Tiledesk의 강점은 AI 에이전트와 상담 팀이 한 시스템에서 일한다는 점입니다. 시각적 플로 편집기, 라이브 채팅 수신함, 사람에게 넘기기를 웹, WhatsApp, 음성, 이메일에서 사용합니다.** 업체에 따르면 자체 인프라 설치에서는 Llama나 Mistral 같은 오픈 모델을 쓸 수 있습니다. 자체 호스팅 파일은 바꾸기 전까지 OpenAI를 가리켰습니다.",
    quickAnswerTop: {
      ko: {
        question: "Tiledesk는 로컬 모델로 작동합니까?",
        answer: "Tiledesk에 따르면 가능합니다. 웹사이트는 자체 인프라 설치에서 Llama, Mistral 같은 오픈 모델을 연결할 수 있다고 밝히며, Compose 안내서(2026년 12월 25일 확인)에는 설정의 통합 메뉴에 Ollama 항목이 있었습니다. 강점은 AI 에이전트와 상담 팀이 대화를 공유하고 사람에게 넘길 수 있다는 점입니다.",
        bullets: [
          "모델 서버는 직접 운영해야 합니다.",
          "요금 페이지에 따르면 클라우드 체험은 14일이며 신용카드가 필요 없습니다.",
          "자체 호스팅용 GitHub 저장소는 2027년 1월 1일에 \"not found\"를 반환했습니다."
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
        label: "Tiledesk 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Tiledesk란 무엇입니까?",
        anchor: "what-is-tiledesk"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Tiledesk 시작하기",
        anchor: "getting-started"
      },
      {
        label: "로컬 모델과 하드웨어",
        anchor: "local-models"
      },
      {
        label: "Tiledesk 활용 사례",
        anchor: "usage"
      },
      {
        label: "Tiledesk에서 흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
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
            text: "Tiledesk는 클라우드로 쓰거나 직접 호스팅할 수 있는 AI 에이전트·라이브 채팅 플랫폼입니다."
          },
          {
            type: "plain-terms",
            text: "봇을 만드는 도구가 달린 상담 채팅입니다. 서버에서 여러 서비스를 실행한 뒤 사용할 AI 모델을 지정합니다."
          }
        ],
        items: [
          "유지보수: 서버 패키지 3.9.1이 2026년 12월 28일 npm에 게시되었습니다.",
          "라이선스: 서버 패키지 3.9.1은 package.json에 AGPL-3.0을 선언하지만 LICENSE 파일은 MIT이므로 어느 것이 적용되는지 확인해야 합니다. 배포 파일, 대시보드, Design Studio는 2026년 12월 25일 확인 시 MIT였습니다.",
          "비용: npm의 서버 패키지는 무료로 내려받을 수 있으며, 클라우드 Pro는 월 149유로, 연간 결제 시 월 124유로입니다.",
          "개발사: Tiledesk S.r.l., 이탈리아 레체 주 솔레토.",
          "한국 사용자 참고: 대시보드 연동 목록에는 WhatsApp, Messenger, Telegram, SMS 등이 있으며 카카오톡은 찾지 못했습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Tiledesk를 설치, 실행, 측정하지 않았습니다. 아래 내용은 업체의 페이지와 파일에서 가져왔으며 확인 날짜를 표시합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Tiledesk 설치 전에",
        content: "**자체 호스팅을 계획하기 전에 Tiledesk에서 최신 설치 파일을 확인하고, 빠른 시작 구성은 시험용으로 다루십시오.**",
        items: [
          "저장소: 2027년 1월 1일 GitHub의 Tiledesk 배포, 대시보드, Design Studio 저장소는 \"not found\"를 반환했고 조직 페이지에는 공개 저장소가 없었습니다. [설치 문서](https://developer.tiledesk.com/installation/installation.md)는 여전히 그곳으로 연결됩니다. 파일을 받을 수 있는 곳은 Tiledesk에 문의하십시오.",
          "베타와 기본 로그인: Compose 안내는 커뮤니티 구성을 베타로 표시하고 기본 관리자 계정(admin@tiledesk.com, 비밀번호 superadmin)을 적어 두었습니다. 다른 사람이 서버에 접속하기 전에 바꾸십시오.",
          "버전 차이: 2026년 12월 25일에 확인한 Compose 파일은 서버 이미지 2.13.23-op1을 고정했지만 [npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server)에는 서버 3.9.1이 있습니다. 배포 전에 이미지 태그를 확인하십시오.",
          "클라우드 기본값: 파일은 OpenAI 엔드포인트를 설정하며, 안내는 사용자 임베딩을 OpenAI 기본 임베딩을 대신하는 선택 사항으로 설명합니다. 내용이 자체 서버에 남아야 한다면 둘 다 바꾸십시오.",
          "요금제 표시: 대시보드 소스는 Ollama와 vLLM 연동을 Pro로 표시합니다. 자체 설치에서 제한되는지는 확인하지 못했습니다.",
          "대안: 고객지원 데스크가 우선이면 [Chatwoot](/ko/power-local-llm/chatwoot-review), AI 중심 상담 위젯이 필요하면 [ChatterMate](/ko/power-local-llm/chattermate-review)."
        ]
      },
      overview: {
        id: "what-is-tiledesk",
        title: "Tiledesk란 무엇입니까?",
        content: [
          "**Tiledesk는 라이브 채팅 받은편지함과 AI 에이전트 제작 도구를 결합합니다.** 웹사이트는 시각적 대화 설계, 에이전트가 답변에 쓰는 지식 베이스, 웹·WhatsApp·음성·이메일 채널, MCP 도구, 상담원 인계를 설명합니다.",
          "각 구성 요소는 별도 프로젝트입니다. 플로 빌더인 Design Studio는 단독으로 실행되지 않으며 로그인된 Tiledesk 환경이 필요하다고 밝힙니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**클라우드를 쓰거나, Tiledesk에서 파일을 받은 뒤 터미널에서 Docker 또는 Helm으로 직접 호스팅합니다.**"
        ],
        columns: [
          "방식",
          "얻는 방법"
        ],
        rows: [
          {
            "방식": "자체 호스팅",
            "얻는 방법": "[설치 문서](https://developer.tiledesk.com/installation/installation.md), GitHub 파일은 접근 불가"
          },
          {
            "방식": "클라우드",
            "얻는 방법": "[요금제](https://tiledesk.com/chatbot-features-pricing/): 14일 체험 후 Pro, Business, Enterprise"
          },
          {
            "방식": "웹사이트",
            "얻는 방법": "[tiledesk.com](https://tiledesk.com)"
          },
          {
            "방식": "개인정보",
            "얻는 방법": "[Tiledesk 개인정보 처리방침](https://tiledesk.com/privacy-html/)"
          },
          {
            "방식": "버전",
            "얻는 방법": "서버 패키지 3.9.1 ([npm](https://www.npmjs.com/package/@tiledesk/tiledesk-server))"
          },
          {
            "방식": "최근 업데이트",
            "얻는 방법": "2026년 12월 28일 (npm 릴리스)"
          }
        ],
        note: "요금제는 Tiledesk가 유로로 청구합니다. 2027년 1월 1일에 확인했습니다."
      },
      setup: {
        id: "getting-started",
        title: "Tiledesk 시작하기",
        content: "**가장 빠른 시작은 클라우드 체험입니다. 14일이며 신용카드가 필요 없습니다.**",
        numberedItems: [
          "[tiledesk.com](https://tiledesk.com)에서 14일 체험에 가입합니다.",
          "시각적 편집기에서 대화를 설계합니다.",
          "문서, 지식 베이스 등 지식 자료를 연결합니다.",
          "웹, WhatsApp, 음성 같은 채널에 에이전트를 게시합니다.",
          "자체 호스팅하려면 Tiledesk에서 파일을 받고 [설치 문서](https://developer.tiledesk.com/installation/installation.md)를 따른 뒤 설정의 통합 메뉴에서 모델 서버를 추가합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델과 하드웨어",
        content: [
          "**설정의 통합 메뉴에서 Ollama 서버를 추가합니다. 서버 URL, 선택 사항인 API 키, 모델 목록을 입력합니다.** 이는 2026년 12월 25일에 확인한 Compose 안내서 내용이며, 대시보드는 8081 포트였습니다.",
          "웹사이트는 자체 설치에서 Qdrant 같은 로컬 벡터 저장소도 쓸 수 있다고 밝힙니다."
        ],
        items: [
          "개발자 문서의 [하드웨어 페이지](https://developer.tiledesk.com/installation/hardware.md)는 애플리케이션용과 MongoDB용으로 최소 두 대의 서버를 권장합니다.",
          "테스트에는 AWS t2.small 급, 운영에는 c4.large를 예로 듭니다.",
          "LLaMA 3 같은 대형 모델을 직접 호스팅하려면 메모리 40GB 이상의 GPU와 128GB 이상의 RAM을 제시합니다. 작은 모델은 더 적게 필요하지만 수치는 없습니다."
        ],
        note: "하드웨어 수치는 업체의 안내입니다."
      },
      usage: {
        id: "usage",
        title: "Tiledesk 활용 사례",
        content: "**Tiledesk 웹사이트가 소개하는 용도는 다음과 같습니다.**",
        items: [
          "AI 에이전트에게서 상담원이 이어받는 고객 지원.",
          "잠재 고객 선별과 배정.",
          "캘린더와 연동한 웹, WhatsApp, 음성 예약.",
          "수신 이메일 읽기와 처리."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Tiledesk에서 흔한 실수",
        content: "**위험의 대부분은 기본 자체 호스팅 구성에 있습니다.**",
        items: [
          "Compose 안내서의 기본 관리자 계정을 바꾸지 않고 쓰는 것(2026년 12월 25일 확인).",
          "RabbitMQ와 Redis를 빼먹는 것: [하드웨어 페이지](https://developer.tiledesk.com/installation/hardware.md)는 두 가지를 Tiledesk보다 먼저 설치해야 한다고 밝힙니다.",
          "Helm 안내서를 그대로 운영 환경에 쓰는 것: [베타로 표시되어 있고](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md) 야간 빌드 Docker 이미지에 버그가 있을 수 있다고 경고합니다.",
          "자체 호스팅이면 로컬이라고 여기는 것: Compose 파일은 기본값으로 OpenAI를 가리켰습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 처리방침](https://tiledesk.com/privacy-html/)은 완전한 자체 호스팅에서는 Tiledesk가 그곳에 저장된 대화 데이터를 받지 않거나 접근하지 못할 수 있다고 밝힙니다.** 그 데이터의 책임은 운영자에게 있습니다.",
          "클라우드 서비스의 경우 같은 방침은 OpenAI 기반 기능을 쓸 때 AI 처리 업체로 OpenAI Ireland를 들고, 선택한 업체나 연동에 따라 데이터가 유럽경제지역 밖으로 옮겨질 수 있다고 안내합니다. WhatsApp 같은 채널은 항상 해당 업체를 거칩니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Chatwoot](/ko/power-local-llm/chatwoot-review)",
            "플랫폼": "자체 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "상담 데스크 중심이며 AI 에이전트는 유료"
          },
          {
            "앱": "[ChatterMate](/ko/power-local-llm/chattermate-review)",
            "플랫폼": "자체 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / Apache-2.0",
            "주요 차이": "AI 중심 위젯과 받은편지함, 로컬 모델 지원"
          },
          {
            "앱": "[Typebot](/ko/power-local-llm/typebot-review)",
            "플랫폼": "자체 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / FSL",
            "주요 차이": "플로 기반 챗봇과 양식, 소스 공개형"
          },
          {
            "앱": "[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)",
            "플랫폼": "웹",
            "가격 / 라이선스": "부분 유료 / Apache 2.0",
            "주요 차이": "LLM 플로 제작 도구이며 상담함은 없음"
          }
        ],
        note: "선택하기 전에 각 프로젝트의 최신 조건을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Tiledesk는 정말 오픈 소스입니까?",
            a: "npm의 서버 패키지는 AGPL-3.0을 선언하지만 LICENSE 파일은 MIT이므로 어느 것이 적용되는지 확인해야 합니다. 배포 저장소, 대시보드, Design Studio는 2026년 12월 25일에 MIT였고 2027년 1월 1일에는 공개 접근이 되지 않았습니다. 일부 Docker 이미지는 Enterprise 고객 전용입니다."
          },
          {
            q: "내 브랜드로 고객에게 제공할 수 있습니까?",
            a: "Tiledesk는 화이트 라벨 옵션을 판매합니다. 서버 패키지를 직접 운영한다면 서버의 라이선스와 의무를 전문가에게 확인받으십시오. 이 글은 법률 자문이 아닙니다."
          },
          {
            q: "Kubernetes가 필요합니까?",
            a: "아닙니다. 시험용으로는 Docker Compose가 문서화되어 있습니다. Kubernetes용 Helm 차트는 그대로 운영 환경에 쓰지 말라고 프로젝트가 안내합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "상담원 인계, 여러 채널, 시각적 에이전트 편집기를 한 시스템에서 원한다면 Tiledesk를 살펴볼 만합니다. 먼저 클라우드 체험으로 시작하십시오. 자체 호스팅은 최신 파일을 어디서 받는지부터 확인하고, 여러 서비스를 운영하고 보호할 담당자가 필요합니다. 노트북용 단일 앱이 아니며, 완전한 로컬 구성은 기본 설정을 바꿔야 합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "Tiledesk [웹사이트](https://tiledesk.com), [요금](https://tiledesk.com/chatbot-features-pricing/), [개인정보 처리방침](https://tiledesk.com/privacy-html/), 2027년 1월 1일 확인.",
          "[설치 문서](https://developer.tiledesk.com/installation/installation.md), [Helm 안내서](https://developer.tiledesk.com/installation/running-tiledesk-with-kubernetes-helm.md), [하드웨어 페이지](https://developer.tiledesk.com/installation/hardware.md), 2027년 1월 1일 확인.",
          "[npm의 서버 패키지](https://www.npmjs.com/package/@tiledesk/tiledesk-server), 버전 3.9.1, 2027년 1월 1일 확인.",
          "GitHub의 Compose 안내서와 파일, 대시보드 통합 목록, Design Studio README, 2026년 12월 25일 확인. 2027년 1월 1일에는 저장소에 공개 접근이 되지 않았습니다."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Chatwoot 리뷰](/ko/power-local-llm/chatwoot-review): 자체 호스팅 상담 데스크.",
          "[ChatterMate 리뷰](/ko/power-local-llm/chattermate-review): 로컬 모델을 지원하는 AI 상담 위젯.",
          "[Typebot 리뷰](/ko/power-local-llm/typebot-review): 플로 기반 챗봇 제작 도구.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
