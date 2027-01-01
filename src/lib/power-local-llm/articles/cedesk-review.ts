// CeDesk Review: self-hosted open-source help desk (MIT); AI angle = no AI of its own, optional Cevanos connection plus AI Triage on your own provider key
// Slug: cedesk-review
// Facts read 2026-12-29 from github.com/Cevanos/CeDesk (README, LICENSE, SECURITY.md, docs/SELF_HOSTING.md, docs/SETTINGS.md, docs/user-guide/en, release v0.1.0, GitHub API) and cevanos.ai (privacy policy, terms, pricing, contact).
// Not hands-on tested; no local model was connected. Stale-project warning is OFF (release and last push 2026-12-29). HQ US from the Cevanos privacy policy and terms (Sheridan, WY address).
// Added at the owner's request as an explicit exception (GitHub-only project, possible future contact). No pictures (owner rule 2026-12-25): no heroImage, share preview from /api/og/cedesk-review.
// Prices: none stated in the page (the cloud plans were not read), so non-EN blocks carry no currency figures.
// Generated from per-locale data; edit the article file directly from now on.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://github.com/Cevanos/CeDesk",
    nugget: {
      angle: "a self-hosted install has every feature and no plan limits",
      fact: "The self-hosting guide says a self-hosted CeDesk has every feature and no plan limits, because limits apply only to workspaces on a cloud plan.",
      sourceUrl: "https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "CeDesk Review: Self-Hosted Help Desk With No Plan Limits",
    seoTitle: "CeDesk Review: Open-Source Help Desk, No Plan Limits",
    intro: "CeDesk is an MIT-licensed help desk with tickets, email, SLAs, a customer portal and importers for Zendesk and other desks, which you run on your own Linux server with Docker. It is not a local AI app: it ships no AI of its own. This review covers what self-hosting involves, how its optional AI connects and what to compare, as read on 1 January 2027.",
    metaDescription: "CeDesk is a self-hosted, MIT-licensed help desk with every feature and no plan limits per its docs, plus Zendesk and Freshdesk importers. AI is optional.",
    twitterDescription: "CeDesk review: an open-source help desk you host yourself, with ticket routing, SLAs, a customer portal and importers for Zendesk and others. AI is optional.",
    audience: "Support teams and developers who want to host their own help desk and need to know how its optional AI connects.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "cedesk review",
      "cedesk self hosted",
      "cedesk help desk",
      "open source zendesk alternative",
      "self hosted help desk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDesk is an open-source help desk you host yourself, and its docs say a self-hosted install has every feature and no plan limits.** AI is optional: it comes from a connected Cevanos workspace or, for AI Triage only, from your own OpenAI, Anthropic, Gemini or Bedrock key.",
    quickAnswerTop: {
      en: {
        question: "Can CeDesk use a local AI model?",
        answer: "Nothing in the repository or docs names a local model server: the README says CeDesk ships no AI of its own, and its AI calls go to Cevanos or to the provider whose key you enter.",
        bullets: [
          "Version 0.1.0, published on 29 December 2026, is the first release; the latest code change is dated 30 December 2026.",
          "The docs give an example server of 2 CPUs and 4 GB of memory, plus 1.5 GB for the virus scanner.",
          "Setup is a terminal job: clone the repository, fill in the settings file, start Docker Compose and create a workspace."
        ],
        updatedDate: "2026-12-29"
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
        label: "Get CeDesk",
        anchor: "get-it"
      },
      {
        label: "How to Set Up CeDesk on Your Own Server",
        anchor: "setup"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-cedesk"
      },
      {
        label: "AI Options and Local Model Support",
        anchor: "local-ai-tools"
      },
      {
        label: "What You Can Do With CeDesk",
        anchor: "usage"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Common Setup Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDesk is an open-source help desk that turns customer emails, customer-portal messages and web-form requests into tickets for a support team."
          },
          {
            type: "plain-terms",
            text: "You run it on your own server with Docker, so tickets and customer records stay in your own database, and AI features are optional add-ons."
          }
        ],
        items: [
          "Its docs say a self-hosted CeDesk has every feature and no plan limits; limits apply only to workspaces on a cloud plan.",
          "It is a full help desk: routing, SLAs, macros, rules, a customer portal, email campaigns and reports.",
          "Importers read from Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, HubSpot and CSV files.",
          "AI is optional: per the README, with no Cevanos key set, CeDesk never calls Cevanos.",
          "The code is MIT-licensed, copyright 2026 Cevanos."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review rests on the repository, the documentation and the maker’s website."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install CeDesk",
        content: "**CeDesk is at version 0.1.0 and runs as a Docker stack on a server you manage, so check these points first.**",
        items: [
          "Cost: per the [README](https://github.com/Cevanos/CeDesk#readme), CeDesk ships no AI of its own; the AI agent, live chat widget and AI buttons come from [Cevanos](https://cevanos.ai), a separate hosted product with its own plans.",
          "Known limit: the web app's message folder in the [repository](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages) holds only an English file, while help center articles can be written in other languages.",
          "Be careful: you run the server, so backups, updates and email set-up (SPF and DKIM) are yours; the [self-hosting guide](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) says to keep a copy of CEDESK_SECRET_KEY and never change it, because it encrypts stored sign-in secrets and credentials.",
          "Alternatives: [Chatwoot](/power-local-llm/chatwoot-review), [ChatterMate](/power-local-llm/chattermate-review) or [Tiledesk](/power-local-llm/tiledesk-review)."
        ],
        note: "Based on the maker’s documentation, read on 1 January 2027."
      },
      getIt: {
        id: "get-it",
        title: "Get CeDesk",
        content: [
          "**Self-host CeDesk with Docker Compose on one Linux server: clone the repository, copy the example settings file, fill in the secrets and your domain, start the stack and create a workspace from the command line.** A terminal, Docker, a domain name and an SMTP account are required; there is no installer."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Source code",
            Link: "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            Item: "Self-hosting guide",
            Link: "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            Item: "Settings reference",
            Link: "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            Item: "User guide",
            Link: "[Docs](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            Item: "Latest release",
            Link: "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            Item: "License",
            Link: "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            Item: "Maker",
            Link: "[cevanos.ai](https://cevanos.ai)"
          },
          {
            Item: "Privacy policy",
            Link: "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            Item: "Terms of service",
            Link: "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "No separate CeDesk website was found: the repository's homepage field is empty, and cevanos.ai is the maker's AI product. The README also mentions CeDesk Cloud, a hosted edition; this review covers the self-hosted route."
      },
      setup: {
        id: "setup",
        title: "How to Set Up CeDesk on Your Own Server",
        content: [
          "**The steps follow the [self-hosting guide](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md); you need a Linux server with Docker and compose, a domain name and an SMTP account.** The guide gives 2 CPUs and 4 GB of memory, plus 1.5 GB for the virus scan, as an example starting size, and no GPU is needed."
        ],
        numberedItems: [
          "Open only SSH, port 80 and port 443 in the firewall.",
          "Get the code and the settings file: `git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`.",
          "In `.env`, set four different secrets (`openssl rand -hex 32`), `CEDESK_ENV=production`, your domain in `CEDESK_SITE` and `CEDESK_APP_URL`, and the email settings.",
          "Start the stack with `docker compose up -d --build`, then check `https://your-domain/readyz`.",
          "Create the first workspace and admin: `docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`.",
          "Add the nightly `deploy/backup.sh` cron job and copy the backups off the server."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "CeDesk"
        ],
        rows: [
          {
            Attribute: "Version",
            CeDesk: "0.1.0"
          },
          {
            Attribute: "Last updated",
            CeDesk: "30 December 2026"
          },
          {
            Attribute: "License",
            CeDesk: "MIT"
          },
          {
            Attribute: "Platform",
            CeDesk: "Docker Compose on a Linux server; web app"
          },
          {
            Attribute: "Hardware",
            CeDesk: "Docs example: 2 CPUs, 4 GB memory, plus 1.5 GB for the virus scan"
          },
          {
            Attribute: "GPU",
            CeDesk: "Not used by CeDesk"
          },
          {
            Attribute: "Price",
            CeDesk: "Free to self-host; a cloud edition exists"
          },
          {
            Attribute: "Company",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "What CeDesk Does",
        content: [
          "**CeDesk puts customer messages into one ticket queue where a support team replies, routes and tracks them.** The README lists a shared inbox with private notes, saved replies, side conversations and a command palette, plus tasks, time logging, approvals, linked and merged tickets, and a free light-agent seat for read-and-note access.",
          "Customers reach the team by email, a customer portal with a multilingual help center, or a web form; the docs say live chat comes through a connected Cevanos workspace. Connections listed include Slack, Jira, Shopify, Stripe and Calendly, a REST API and webhooks.",
          "Moving from another desk is a documented path: the user guide covers running both side by side, a go-live checklist and rolling back import problems. The stack is Python and FastAPI with PostgreSQL row-level security and a Next.js web app."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI Options and Local Model Support",
        content: [
          "**The README says CeDesk ships no AI of its own: every AI feature is a call to a connected Cevanos workspace, and with no key set CeDesk never calls Cevanos.** Cevanos is a separate hosted product by the same maker for AI customer-service agents; connecting it brings AI chats that need a person into CeDesk as tickets, AI buttons to summarise, suggest a reply, improve and translate, and an AI report. Its pricing page lists a free plan and paid plans.",
          "AI Triage, which suggests intent, priority, team and tags for each new ticket, can instead run on your own account at OpenAI, Anthropic, Google Gemini or Amazon Bedrock. The docs say CeDesk sends the ticket subject and recent messages, with card numbers and passwords removed first, to the provider you choose.",
          "No local model server is named anywhere in the pages read; AI features go to Cevanos or to the provider whose key you enter."
        ],
        columns: [
          "Feature",
          "What the docs say"
        ],
        rows: [
          {
            Feature: "AI agent and website live chat",
            "What the docs say": "Needs a connected Cevanos workspace"
          },
          {
            Feature: "AI buttons: summarise, reply, improve, translate",
            "What the docs say": "Need a connected Cevanos workspace"
          },
          {
            Feature: "AI Triage: intent, priority, team, tags",
            "What the docs say": "Cevanos, or your own OpenAI, Anthropic, Gemini or Bedrock key when self-hosted"
          },
          {
            Feature: "Local model server",
            "What the docs say": "Not named in the pages read"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "What You Can Do With CeDesk",
        items: [
          "**One queue:** email, customer portal and web form requests become tickets that routing rules and SLA policies handle.",
          "**Changing desks:** import from Zendesk and others, and run both side by side before going live, as the user guide describes.",
          "**AI Triage on your key:** in Suggest mode the AI proposes intent, priority, team and tags and agents decide; the [docs](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) give 500 calls a day as the starting limit.",
          "**Reporting:** tools such as Metabase or Power BI can read the reporting views with a read-only login."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Per the docs, tickets and customer data live in your own PostgreSQL database; what leaves the server depends on the AI and email services you connect.**"
        ],
        items: [
          "With a Cevanos key set, AI features send content to Cevanos. Its privacy policy says it acts as a processor for chat content, uses third-party model providers as sub-processors and does not train its own general-purpose models on workspace content.",
          "With your own provider key, the provider's terms decide how long it keeps what it receives, per the docs; read them before turning on AI Triage.",
          "Email goes through the SMTP service or mailbox you configure, and uploads are scanned by a ClamAV virus scanner that runs as part of the stack, per the README.",
          "Cevanos's terms of service and privacy policy give an address in Sheridan, Wyoming, United States, and say the agreement is governed by the law of the place where Cevanos is registered.",
          "The settings reference lists no usage-telemetry setting."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Setup Mistakes",
        items: [
          "**Changing `CEDESK_SECRET_KEY` later.** Stored credentials have to be entered again and two-step sign-in stops working.",
          "**Backing up only the database.** A restore also needs the files and `deploy/.env`.",
          "**Skipping SPF and DKIM.** Per the guide, emails then land in spam.",
          "**Turning on self-service sign-up on a team-only server.** Anyone who reaches the sign-in page can then create a workspace.",
          "**Connecting Cevanos without its webhook.** No AI handover then reaches CeDesk."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk vs. Alternatives",
        content: [
          "These tools overlap on customer support but differ on AI, licence and maturity."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "CeDesk",
            "Pick it when": "You want a self-hosted help desk with every feature included and importers from other desks",
            Price: "Free to self-host"
          },
          {
            Tool: "[Chatwoot](/power-local-llm/chatwoot-review)",
            "Pick it when": "You want a self-hosted support inbox with built-in live chat",
            Price: "Free core; paid plans"
          },
          {
            Tool: "[ChatterMate](/power-local-llm/chattermate-review)",
            "Pick it when": "You want an AI support platform you can run with a local OpenAI-compatible model",
            Price: "Open core; paid cloud"
          },
          {
            Tool: "[Tiledesk](/power-local-llm/tiledesk-review)",
            "Pick it when": "You want a support and chatbot platform that can connect to an Ollama or vLLM server",
            Price: "Open source; paid cloud plans"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does CeDesk have a hosted version?",
            a: "The README mentions CeDesk Cloud, used together with Cevanos, and the docs say plan limits apply only to workspaces on a cloud plan. This review covers self-hosting only."
          },
          {
            q: "Does CeDesk need a GPU?",
            a: "No. CeDesk runs no models itself, so a GPU matters only for a local model server you would run separately, and the docs name none."
          },
          {
            q: "Can I move over from Zendesk or Freshdesk?",
            a: "Yes: the README lists importers for Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk and HubSpot, plus CSV files, and the user guide describes running both desks side by side before going live."
          },
          {
            q: "Is CeDesk available in other languages?",
            a: "The repository's web-app message folder holds only an English file, but help center articles can be written in other languages, and the language picker in the code lists Japanese, Korean, Chinese, Arabic and others."
          },
          {
            q: "How do I report a security problem?",
            a: "SECURITY.md asks for a private report through GitHub, or by email if GitHub is not an option, and aims to reply within 3 working days."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "CeDesk suits teams that want to run their own help desk, are comfortable with Docker and a Linux server and may want to move over from Zendesk or a similar desk. Its docs offer every feature without plan limits when self-hosted, and AI is optional.",
          "Keep in mind: version 0.1.0 is the first release of a young project, the web app interface is English only for now, per its code, and AI features depend on Cevanos or an outside provider key, with no local model option in the docs."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README, license, security policy and the release list.",
          "[Self-hosting guide](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — server needs, install steps and the secret key warning.",
          "[Settings reference](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — the settings, including the Cevanos and AI Triage options.",
          "[Connect Cevanos](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — what a Cevanos connection adds.",
          "[AI Triage with your own key](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — providers and what is sent.",
          "[Release v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — version.",
          "[Cevanos privacy policy](https://cevanos.ai/privacy) — address, processor role and AI model providers.",
          "[Cevanos terms of service](https://cevanos.ai/terms) — governing law and address.",
          "[Cevanos pricing](https://cevanos.ai/pricing) — plan types of the separate AI product.",
          "[Docker Compose file](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — services, including the virus scanner, read 1 January 2027.",
          "[Commits](https://github.com/Cevanos/CeDesk/commits/main) — latest code change, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Chatwoot Review](/power-local-llm/chatwoot-review) — a larger self-hosted support desk with live chat.",
          "[ChatterMate Review](/power-local-llm/chattermate-review) — an AI customer support platform with a local model option.",
          "[Tiledesk Review](/power-local-llm/tiledesk-review) — a support and chatbot platform you can self-host.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "CeDesk Review: Helpdesk zum Selbsthosten ohne Tariflimits",
    seoTitle: "CeDesk Review: Helpdesk zum Selbsthosten ohne Tariflimits",
    intro: "CeDesk ist ein MIT-lizenziertes Helpdesk mit Tickets, E-Mail, SLAs, Kundenportal und Importern für Zendesk und andere Systeme, das Sie mit Docker auf Ihrem eigenen Linux-Server betreiben. Es ist keine App für lokale KI: Eine eigene KI bringt es nicht mit. Diese Rezension zeigt, was Selbsthosting bedeutet, wie die optionale KI angebunden wird und was sich zu vergleichen lohnt (Stand: 1. Januar 2027).",
    metaDescription: "CeDesk ist ein selbst gehostetes, MIT-lizenziertes Helpdesk mit allen Funktionen, laut Doku ohne Tarifgrenzen, plus Zendesk-Import. KI ist optional.",
    twitterDescription: "CeDesk Review: Open-Source-Helpdesk zum Selbsthosten mit Ticket-Routing, SLAs, Kundenportal und Importern für Zendesk und andere. KI ist optional.",
    audience: "Support-Teams und Entwickler, die ein eigenes Helpdesk betreiben wollen und wissen müssen, wie die optionale KI angebunden wird.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "cedesk test",
      "cedesk selbst gehostet",
      "cedesk helpdesk",
      "open source zendesk alternative",
      "selbst gehostetes helpdesk"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDesk ist ein Open-Source-Helpdesk zum Selbsthosten, und laut Doku hat eine selbst gehostete Installation alle Funktionen und keine Tarifgrenzen.** KI ist optional: Sie kommt aus einem verbundenen Cevanos-Workspace oder, nur für AI Triage, aus Ihrem eigenen Schlüssel für OpenAI, Anthropic, Gemini oder Bedrock.",
    quickAnswerTop: {
      de: {
        question: "Kann CeDesk ein lokales KI-Modell nutzen?",
        answer: "Weder im Repository noch in der Doku wird ein lokaler Modellserver genannt: Laut README bringt CeDesk keine eigene KI mit, und seine KI-Aufrufe gehen an Cevanos oder an den Anbieter, dessen Schlüssel Sie eintragen.",
        bullets: [
          "Version 0.1.0 vom 29. Dezember 2026 ist das erste Release; die letzte Codeänderung stammt vom 30. Dezember 2026.",
          "Die Doku nennt als Beispiel einen Server mit 2 CPUs und 4 GB Arbeitsspeicher, dazu 1,5 GB für den Virenscanner.",
          "Die Einrichtung läuft im Terminal: Repository klonen, Einstellungsdatei ausfüllen, Docker Compose starten und einen Workspace anlegen."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie installieren",
        anchor: "before-you-install"
      },
      {
        label: "CeDesk holen",
        anchor: "get-it"
      },
      {
        label: "CeDesk auf dem eigenen Server einrichten",
        anchor: "setup"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-cedesk"
      },
      {
        label: "KI-Optionen und lokale Modelle",
        anchor: "local-ai-tools"
      },
      {
        label: "Wofür Sie CeDesk einsetzen können",
        anchor: "usage"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler bei der Einrichtung",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDesk ist ein Open-Source-Helpdesk, das E-Mails, Nachrichten aus dem Kundenportal und Webformular-Anfragen zu Tickets für ein Support-Team macht."
          },
          {
            type: "plain-terms",
            text: "Sie betreiben es mit Docker auf Ihrem eigenen Server, sodass Tickets und Kundendaten in Ihrer eigenen Datenbank bleiben; KI-Funktionen sind optionale Zusätze."
          }
        ],
        items: [
          "Laut Doku hat ein selbst gehostetes CeDesk alle Funktionen und keine Tarifgrenzen; Grenzen gelten nur für Workspaces in einem Cloud-Tarif.",
          "Es ist ein vollständiges Helpdesk: Routing, SLAs, Makros, Regeln, Kundenportal, E-Mail-Kampagnen und Berichte.",
          "Importer lesen aus Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, HubSpot und CSV-Dateien.",
          "KI ist optional: Laut README ruft CeDesk ohne gesetzten Cevanos-Schlüssel Cevanos nie auf.",
          "Der Code steht unter der MIT-Lizenz, Copyright 2026 Cevanos."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf Repository, Dokumentation und die Website des Anbieters."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie CeDesk installieren",
        content: "**CeDesk steht bei Version 0.1.0 und läuft als Docker-Stack auf einem Server, den Sie selbst verwalten; prüfen Sie daher zuerst diese Punkte.**",
        items: [
          "Kosten: Laut [README](https://github.com/Cevanos/CeDesk#readme) bringt CeDesk keine eigene KI mit; KI-Agent, Live-Chat-Widget und KI-Schaltflächen kommen von [Cevanos](https://cevanos.ai), einem separaten gehosteten Produkt mit eigenen Tarifen.",
          "Bekannte Grenze: Der Nachrichtenordner der Web-App im [Repository](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages) enthält nur eine englische Datei, während Hilfecenter-Artikel in anderen Sprachen verfasst werden können.",
          "Vorsicht: Sie betreiben den Server, also sind Backups, Updates und die E-Mail-Einrichtung (SPF und DKIM) Ihre Aufgabe; die [Selbsthosting-Anleitung](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) rät, eine Kopie von CEDESK_SECRET_KEY aufzubewahren und ihn nie zu ändern, weil er gespeicherte Anmeldegeheimnisse und Zugangsdaten verschlüsselt.",
          "Alternativen: [Chatwoot](/de/power-local-llm/chatwoot-review), [ChatterMate](/de/power-local-llm/chattermate-review) oder [Tiledesk](/de/power-local-llm/tiledesk-review)."
        ],
        note: "Angaben aus der Dokumentation des Anbieters, gelesen am 1. Januar 2027."
      },
      getIt: {
        id: "get-it",
        title: "CeDesk holen",
        content: [
          "**CeDesk hosten Sie selbst mit Docker Compose auf einem Linux-Server: Repository klonen, die Beispiel-Einstellungsdatei kopieren, Geheimnisse und Domain eintragen, den Stack starten und per Kommandozeile einen Workspace anlegen.** Nötig sind ein Terminal, Docker, ein Domainname und ein SMTP-Konto; einen Installer gibt es nicht."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Quellcode",
            Link: "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            Angebot: "Selbsthosting-Anleitung",
            Link: "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            Angebot: "Einstellungsreferenz",
            Link: "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            Angebot: "Benutzerhandbuch",
            Link: "[Doku](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            Angebot: "Aktuelles Release",
            Link: "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            Angebot: "Lizenz",
            Link: "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            Angebot: "Hersteller",
            Link: "[cevanos.ai](https://cevanos.ai)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            Angebot: "Nutzungsbedingungen",
            Link: "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "Eine eigene CeDesk-Website wurde nicht gefunden: Das Homepage-Feld des Repositorys ist leer, und cevanos.ai gehört zum KI-Produkt des Herstellers. Die README erwähnt außerdem CeDesk Cloud, eine gehostete Ausgabe; diese Rezension behandelt nur das Selbsthosting."
      },
      setup: {
        id: "setup",
        title: "CeDesk auf dem eigenen Server einrichten",
        content: [
          "**Die Schritte folgen der [Anleitung zum Selbsthosting](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md); nötig sind ein Linux-Server mit Docker und Compose, eine Domain und ein SMTP-Konto.** Als Beispiel für den Start nennt die Anleitung 2 CPUs und 4 GB Arbeitsspeicher plus 1,5 GB für den Virenscanner; eine GPU ist nicht nötig."
        ],
        numberedItems: [
          "In der Firewall nur SSH sowie die Ports 80 und 443 freigeben.",
          "Code und Einstellungsdatei holen: `git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`.",
          "In `.env` vier verschiedene Geheimnisse setzen (`openssl rand -hex 32`), dazu `CEDESK_ENV=production`, Ihre Domain in `CEDESK_SITE` und `CEDESK_APP_URL` und die E-Mail-Einstellungen.",
          "Mit `docker compose up -d --build` starten und `https://ihre-domain/readyz` prüfen.",
          "Ersten Workspace und Admin anlegen: `docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`.",
          "Den nächtlichen Cronjob für `deploy/backup.sh` eintragen und Sicherungen vom Server kopieren."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "CeDesk"
        ],
        rows: [
          {
            Merkmal: "Version",
            CeDesk: "0.1.0"
          },
          {
            Merkmal: "Letztes Update",
            CeDesk: "30. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            CeDesk: "MIT"
          },
          {
            Merkmal: "Plattform",
            CeDesk: "Docker Compose auf einem Linux-Server; Web-App"
          },
          {
            Merkmal: "Hardware",
            CeDesk: "Beispiel der Doku: 2 CPUs, 4 GB Arbeitsspeicher, plus 1,5 GB für den Virenscan"
          },
          {
            Merkmal: "GPU",
            CeDesk: "Von CeDesk nicht genutzt"
          },
          {
            Merkmal: "Preis",
            CeDesk: "Selbsthosting kostenlos; eine Cloud-Ausgabe existiert"
          },
          {
            Merkmal: "Firma",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "Was CeDesk kann",
        content: [
          "**CeDesk führt Kundennachrichten in einer Ticket-Warteschlange zusammen, in der ein Support-Team antwortet, zuweist und nachverfolgt.** Die README nennt ein gemeinsames Postfach mit privaten Notizen, gespeicherten Antworten, Nebenkonversationen und Befehlspalette, dazu Aufgaben, Zeiterfassung, Freigaben, verknüpfte und zusammengeführte Tickets sowie einen kostenlosen Light-Agent-Platz mit Lese- und Notizrechten.",
          "Kunden erreichen das Team per E-Mail, über ein Kundenportal mit mehrsprachigem Hilfecenter oder per Webformular; Live-Chat läuft laut Doku über einen verbundenen Cevanos-Workspace. Genannte Anbindungen sind Slack, Jira, Shopify, Stripe und Calendly sowie eine REST-API und Webhooks.",
          "Der Umstieg von einem anderen System ist dokumentiert: Das Benutzerhandbuch behandelt den Parallelbetrieb beider Systeme, eine Go-live-Checkliste und das Zurückrollen von Importproblemen. Der Stack besteht aus Python und FastAPI mit PostgreSQL Row-Level-Security und einer Next.js-Web-App."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "KI-Optionen und lokale Modelle",
        content: [
          "**Laut README bringt CeDesk keine eigene KI mit: Jede KI-Funktion ist ein Aufruf an einen verbundenen Cevanos-Workspace, und ohne gesetzten Schlüssel ruft CeDesk Cevanos nie auf.** Cevanos ist ein separates gehostetes Produkt desselben Herstellers für KI-Kundenservice-Agenten; die Verbindung bringt KI-Chats, die einen Menschen brauchen, als Tickets in CeDesk, KI-Schaltflächen zum Zusammenfassen, Antwortvorschlagen, Verbessern und Übersetzen sowie einen KI-Bericht. Die Preisseite nennt einen kostenlosen und mehrere kostenpflichtige Tarife.",
          "AI Triage, das für jedes neue Ticket Anliegen, Priorität, Team und Tags vorschlägt, kann stattdessen mit Ihrem eigenen Konto bei OpenAI, Anthropic, Google Gemini oder Amazon Bedrock laufen. Laut Doku sendet CeDesk Betreff und letzte Nachrichten des Tickets, zuvor von Kartennummern und Passwörtern bereinigt, an den von Ihnen gewählten Anbieter.",
          "In den gelesenen Seiten wird kein lokaler Modellserver genannt; KI-Funktionen gehen an Cevanos oder an den Anbieter, dessen Schlüssel Sie eintragen."
        ],
        columns: [
          "Funktion",
          "Was die Doku sagt"
        ],
        rows: [
          {
            Funktion: "KI-Agent und Live-Chat auf der Website",
            "Was die Doku sagt": "Braucht einen verbundenen Cevanos-Workspace"
          },
          {
            Funktion: "KI-Schaltflächen: zusammenfassen, antworten, verbessern, übersetzen",
            "Was die Doku sagt": "Brauchen einen verbundenen Cevanos-Workspace"
          },
          {
            Funktion: "AI Triage: Anliegen, Priorität, Team, Tags",
            "Was die Doku sagt": "Cevanos oder beim Selbsthosting Ihr eigener Schlüssel für OpenAI, Anthropic, Gemini oder Bedrock"
          },
          {
            Funktion: "Lokaler Modellserver",
            "Was die Doku sagt": "In den gelesenen Seiten nicht genannt"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Wofür Sie CeDesk einsetzen können",
        items: [
          "**Eine Warteschlange:** Anfragen aus E-Mail, Kundenportal und Webformular werden zu Tickets, die Routing-Regeln und SLA-Vorgaben steuern.",
          "**Systemwechsel:** Daten aus Zendesk und anderen importieren und beide Systeme vor dem Start parallel betreiben, wie das Handbuch beschreibt.",
          "**AI Triage mit eigenem Schlüssel:** Im Modus Suggest schlägt die KI Anliegen, Priorität, Team und Tags vor, und das Team entscheidet; laut [Doku](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) sind anfangs 500 Aufrufe pro Tag eingestellt.",
          "**Auswertungen:** Werkzeuge wie Metabase oder Power BI lesen die Reporting-Ansichten mit einem Nur-Lese-Zugang."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Doku liegen Tickets und Kundendaten in Ihrer eigenen PostgreSQL-Datenbank; was den Server verlässt, hängt von den KI- und E-Mail-Diensten ab, die Sie anbinden.**"
        ],
        items: [
          "Mit gesetztem Cevanos-Schlüssel senden KI-Funktionen Inhalte an Cevanos. Laut Datenschutzerklärung handelt Cevanos für Chat-Inhalte als Auftragsverarbeiter, setzt externe Modellanbieter als Unterauftragsverarbeiter ein und trainiert keine eigenen Allzweckmodelle mit Workspace-Inhalten.",
          "Beim eigenen Anbieter-Schlüssel bestimmen laut Doku die Bedingungen des Anbieters, wie lange er das Empfangene speichert; lesen Sie sie, bevor Sie AI Triage einschalten.",
          "E-Mails laufen über den SMTP-Dienst oder das Postfach, das Sie einrichten, und Uploads prüft laut README ein ClamAV-Virenscanner, der Teil des Stacks ist.",
          "Die Nutzungsbedingungen und die Datenschutzerklärung von Cevanos nennen eine Adresse in Sheridan, Wyoming, USA, und sehen das Recht des Registrierungsorts von Cevanos als anwendbar an.",
          "Die Einstellungsreferenz führt keine Einstellung für Nutzungstelemetrie auf."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler bei der Einrichtung",
        items: [
          "**`CEDESK_SECRET_KEY` später ändern.** Gespeicherte Zugangsdaten müssen neu eingegeben werden, und die Zwei-Faktor-Anmeldung funktioniert nicht mehr.",
          "**Nur die Datenbank sichern.** Zur Wiederherstellung braucht es auch die Dateien und `deploy/.env`.",
          "**SPF und DKIM auslassen.** Laut Anleitung landen E-Mails dann im Spam.",
          "**Selbstregistrierung auf einem reinen Team-Server einschalten.** Dann kann jeder, der die Anmeldeseite erreicht, einen Workspace anlegen.",
          "**Cevanos ohne Webhook verbinden.** Dann erreicht keine KI-Übergabe CeDesk."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk im Vergleich zu Alternativen",
        content: [
          "Diese Werkzeuge überschneiden sich beim Kundensupport, unterscheiden sich aber bei KI, Lizenz und Reife."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "CeDesk",
            "Sinnvoll, wenn": "Sie ein selbst gehostetes Helpdesk mit allen Funktionen und Importern aus anderen Systemen wollen",
            Preis: "Selbsthosting kostenlos"
          },
          {
            Werkzeug: "[Chatwoot](/de/power-local-llm/chatwoot-review)",
            "Sinnvoll, wenn": "Sie ein selbst gehostetes Support-Postfach mit eingebautem Live-Chat wollen",
            Preis: "Kostenloser Kern; Bezahltarife"
          },
          {
            Werkzeug: "[ChatterMate](/de/power-local-llm/chattermate-review)",
            "Sinnvoll, wenn": "Sie eine KI-Support-Plattform mit lokalem OpenAI-kompatiblem Modell betreiben wollen",
            Preis: "Open Core; kostenpflichtige Cloud"
          },
          {
            Werkzeug: "[Tiledesk](/de/power-local-llm/tiledesk-review)",
            "Sinnvoll, wenn": "Sie eine Support- und Chatbot-Plattform wollen, die sich mit einem Ollama- oder vLLM-Server verbinden lässt",
            Preis: "Open Source; kostenpflichtige Cloud-Tarife"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Gibt es CeDesk auch als gehostete Version?",
            a: "Die README erwähnt CeDesk Cloud, das zusammen mit Cevanos genutzt wird, und laut Doku gelten Tarifgrenzen nur für Workspaces in einem Cloud-Tarif. Diese Rezension behandelt nur das Selbsthosting."
          },
          {
            q: "Braucht CeDesk eine GPU?",
            a: "Nein. CeDesk führt selbst keine Modelle aus; eine GPU spielt nur für einen lokalen Modellserver eine Rolle, den Sie separat betreiben würden und den die Doku nicht nennt."
          },
          {
            q: "Kann ich von Zendesk oder Freshdesk umziehen?",
            a: "Ja: Die README nennt Importer für Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk und HubSpot sowie CSV-Dateien, und das Benutzerhandbuch beschreibt den Parallelbetrieb beider Systeme vor dem Go-live."
          },
          {
            q: "Gibt es CeDesk in anderen Sprachen?",
            a: "Der Nachrichtenordner der Web-App im Repository enthält nur eine englische Datei, doch Hilfecenter-Artikel lassen sich in anderen Sprachen verfassen, und die Sprachauswahl im Code nennt unter anderem Deutsch, Japanisch, Koreanisch, Chinesisch und Arabisch."
          },
          {
            q: "Wie melde ich ein Sicherheitsproblem?",
            a: "SECURITY.md bittet um eine private Meldung über GitHub oder, falls das nicht geht, per E-Mail und strebt eine Antwort innerhalb von 3 Werktagen an."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "CeDesk passt zu Teams, die ihr eigenes Helpdesk betreiben wollen, mit Docker und einem Linux-Server vertraut sind und womöglich von Zendesk oder einem ähnlichen System umziehen möchten. Laut Doku bietet es beim Selbsthosting alle Funktionen ohne Tarifgrenzen, und KI ist optional.",
          "Zu beachten: Version 0.1.0 ist das erste Release eines jungen Projekts, die Oberfläche der Web-App ist laut Code vorerst nur auf Englisch, und KI-Funktionen hängen von Cevanos oder einem externen Anbieter-Schlüssel ab; eine lokale Modelloption nennt die Doku nicht."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README, Lizenz, Sicherheitsrichtlinie und Release-Liste.",
          "[Selbsthosting-Anleitung](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — Serveranforderungen, Installationsschritte und der Hinweis zum geheimen Schlüssel.",
          "[Einstellungsreferenz](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — die Einstellungen, auch zu Cevanos und AI Triage.",
          "[Cevanos verbinden](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — was eine Cevanos-Verbindung ergänzt.",
          "[AI Triage mit eigenem Schlüssel](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — Anbieter und gesendete Daten.",
          "[Release v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — Version.",
          "[Cevanos-Datenschutzerklärung](https://cevanos.ai/privacy) — Adresse, Verarbeiterrolle und KI-Modellanbieter.",
          "[Cevanos-Nutzungsbedingungen](https://cevanos.ai/terms) — anwendbares Recht und Adresse.",
          "[Cevanos-Preise](https://cevanos.ai/pricing) — Tarifarten des separaten KI-Produkts.",
          "[Docker-Compose-Datei](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — Dienste einschließlich Virenscanner, gelesen am 1. Januar 2027.",
          "[Commits](https://github.com/Cevanos/CeDesk/commits/main) — letzte Codeänderung, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Chatwoot Review](/de/power-local-llm/chatwoot-review) — ein größeres selbst gehostetes Support-Desk mit Live-Chat.",
          "[ChatterMate Review](/de/power-local-llm/chattermate-review) — eine KI-Kundensupport-Plattform mit Option für lokale Modelle.",
          "[Tiledesk Review](/de/power-local-llm/tiledesk-review) — eine Support- und Chatbot-Plattform zum Selbsthosten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr Werkzeuge für lokale KI."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "Reseña de CeDesk: help desk autoalojado sin límites de plan",
    seoTitle: "Reseña de CeDesk: help desk de código abierto sin límites",
    intro: "CeDesk es un help desk con licencia MIT que ofrece tickets, correo, SLA, un portal de clientes e importadores para Zendesk y otros sistemas, y que ejecutas en tu propio servidor Linux con Docker. No es una app de IA local: no incluye IA propia. Esta reseña explica qué implica autoalojarlo, cómo se conecta su IA opcional y con qué compararlo, según lo leído el 1 de enero de 2027.",
    metaDescription: "CeDesk es un help desk autoalojado con licencia MIT: todas las funciones, sin límites de plan según su documentación, e importa de Zendesk. IA opcional.",
    twitterDescription: "Reseña de CeDesk: help desk de código abierto que alojas tú, con enrutado de tickets, SLA, portal de clientes e importación de Zendesk y otros. IA opcional.",
    audience: "Equipos de soporte y desarrolladores que quieren alojar su propio help desk y necesitan saber cómo se conecta su IA opcional.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "reseña cedesk",
      "cedesk autoalojado",
      "cedesk help desk",
      "alternativa open source a zendesk",
      "help desk autoalojado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDesk es un help desk de código abierto que alojas tú, y su documentación dice que una instalación autoalojada tiene todas las funciones y ningún límite de plan.** La IA es opcional: viene de un espacio de trabajo de Cevanos conectado o, solo para AI Triage, de tu propia clave de OpenAI, Anthropic, Gemini o Bedrock.",
    quickAnswerTop: {
      es: {
        question: "¿Puede CeDesk usar un modelo de IA local?",
        answer: "Ni el repositorio ni la documentación nombran un servidor de modelos local: según el README, CeDesk no incluye IA propia, y sus llamadas de IA van a Cevanos o al proveedor cuya clave introduces.",
        bullets: [
          "La versión 0.1.0, del 29 de diciembre de 2026, es la primera; el último cambio de código es del 30 de diciembre de 2026.",
          "La documentación da como ejemplo un servidor con 2 CPU y 4 GB de memoria, más 1.5 GB para el antivirus.",
          "La instalación se hace en la terminal: clonar el repositorio, rellenar el archivo de ajustes, iniciar Docker Compose y crear un espacio de trabajo."
        ],
        updatedDate: "2026-12-29"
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
        label: "Obtener CeDesk",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar CeDesk en tu servidor",
        anchor: "setup"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-cedesk"
      },
      {
        label: "Opciones de IA y modelos locales",
        anchor: "local-ai-tools"
      },
      {
        label: "Qué puedes hacer con CeDesk",
        anchor: "usage"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Errores habituales de configuración",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDesk es un help desk de código abierto que convierte correos, mensajes del portal de clientes y solicitudes de formulario web en tickets para un equipo de soporte."
          },
          {
            type: "plain-terms",
            text: "Lo ejecutas en tu propio servidor con Docker, así que los tickets y los datos de clientes quedan en tu base de datos, y las funciones de IA son extras opcionales."
          }
        ],
        items: [
          "Su documentación dice que un CeDesk autoalojado tiene todas las funciones y ningún límite de plan; los límites solo se aplican a espacios con un plan en la nube.",
          "Es un help desk completo: enrutamiento, SLA, macros, reglas, portal de clientes, campañas de correo e informes.",
          "Los importadores leen de Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, HubSpot y archivos CSV.",
          "La IA es opcional: según el README, sin clave de Cevanos, CeDesk nunca llama a Cevanos.",
          "El código tiene licencia MIT, copyright 2026 Cevanos."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas propias: esta reseña se basa en el repositorio, la documentación y la web del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar CeDesk",
        content: "**CeDesk está en la versión 0.1.0 y funciona como un conjunto de contenedores Docker en un servidor que gestionas tú, así que revisa primero estos puntos.**",
        items: [
          "Coste: según el [README](https://github.com/Cevanos/CeDesk#readme), CeDesk no incluye IA propia; el agente de IA, el widget de chat en vivo y los botones de IA vienen de [Cevanos](https://cevanos.ai), un producto alojado aparte con sus propios planes.",
          "Límite conocido: la carpeta de mensajes de la app web en el [repositorio](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages) contiene solo un archivo en inglés, aunque los artículos del centro de ayuda pueden escribirse en otros idiomas.",
          "Ten cuidado: el servidor lo gestionas tú, así que las copias de seguridad, las actualizaciones y la configuración del correo (SPF y DKIM) te corresponden; la [guía de autoalojamiento](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) indica guardar una copia de CEDESK_SECRET_KEY y no cambiarla nunca, porque cifra los secretos de inicio de sesión y las credenciales guardadas.",
          "Alternativas: [Chatwoot](/es/power-local-llm/chatwoot-review), [ChatterMate](/es/power-local-llm/chattermate-review) o [Tiledesk](/es/power-local-llm/tiledesk-review)."
        ],
        note: "Según la documentación del desarrollador, consultada el 1 de enero de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Obtener CeDesk",
        content: [
          "**Autoaloja CeDesk con Docker Compose en un servidor Linux: clona el repositorio, copia el archivo de ajustes de ejemplo, rellena los secretos y tu dominio, inicia el conjunto de servicios y crea un espacio de trabajo desde la línea de comandos.** Hacen falta una terminal, Docker, un nombre de dominio y una cuenta SMTP; no hay instalador."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Código fuente",
            Enlace: "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            Elemento: "Guía de autoalojamiento",
            Enlace: "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            Elemento: "Referencia de ajustes",
            Enlace: "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            Elemento: "Guía de usuario",
            Enlace: "[Documentación](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            Elemento: "Última versión",
            Enlace: "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            Elemento: "Licencia",
            Enlace: "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            Elemento: "Desarrollador",
            Enlace: "[cevanos.ai](https://cevanos.ai)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            Elemento: "Términos del servicio",
            Enlace: "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "No se encontró un sitio web propio de CeDesk: el campo de página de inicio del repositorio está vacío, y cevanos.ai es el producto de IA del desarrollador. El README menciona además CeDesk Cloud, una edición alojada; esta reseña cubre solo el autoalojamiento."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar CeDesk en tu servidor",
        content: [
          "**Los pasos siguen la [guía de autoalojamiento](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md); necesitas un servidor Linux con Docker y Compose, un dominio y una cuenta SMTP.** La guía pone como ejemplo de partida 2 CPU y 4 GB de memoria, más 1,5 GB para el antivirus; no hace falta GPU."
        ],
        numberedItems: [
          "Abre en el cortafuegos solo SSH y los puertos 80 y 443.",
          "Descarga el código y el archivo de ajustes: `git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`.",
          "En `.env`, define cuatro secretos distintos (`openssl rand -hex 32`), `CEDESK_ENV=production`, tu dominio en `CEDESK_SITE` y `CEDESK_APP_URL`, y los ajustes de correo.",
          "Arranca con `docker compose up -d --build` y comprueba `https://tu-dominio/readyz`.",
          "Crea el primer espacio de trabajo y su administrador: `docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`.",
          "Añade la tarea cron nocturna de `deploy/backup.sh` y copia las copias fuera del servidor."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "CeDesk"
        ],
        rows: [
          {
            Atributo: "Versión",
            CeDesk: "0.1.0"
          },
          {
            Atributo: "Última actualización",
            CeDesk: "30 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            CeDesk: "MIT"
          },
          {
            Atributo: "Plataforma",
            CeDesk: "Docker Compose en un servidor Linux; app web"
          },
          {
            Atributo: "Hardware",
            CeDesk: "Ejemplo de la documentación: 2 CPU, 4 GB de memoria, más 1.5 GB para el antivirus"
          },
          {
            Atributo: "GPU",
            CeDesk: "CeDesk no la usa"
          },
          {
            Atributo: "Precio",
            CeDesk: "Gratis al autoalojar; existe una edición en la nube"
          },
          {
            Atributo: "Empresa",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "Qué hace CeDesk",
        content: [
          "**CeDesk reúne los mensajes de clientes en una sola cola de tickets donde un equipo de soporte responde, asigna y hace seguimiento.** El README enumera una bandeja compartida con notas privadas, respuestas guardadas, conversaciones laterales y paleta de comandos, además de tareas, registro de tiempo, aprobaciones, tickets vinculados y fusionados, y una plaza gratuita de agente ligero con acceso de lectura y notas.",
          "Los clientes llegan al equipo por correo, por un portal de clientes con centro de ayuda multilingüe o por un formulario web; según la documentación, el chat en vivo funciona a través de un espacio de trabajo de Cevanos conectado. Entre las conexiones listadas están Slack, Jira, Shopify, Stripe y Calendly, además de una API REST y webhooks.",
          "Migrar desde otro sistema está documentado: la guía de usuario trata el uso en paralelo de ambos, una lista de comprobación para el lanzamiento y cómo revertir problemas de importación. La arquitectura usa Python y FastAPI con seguridad a nivel de fila de PostgreSQL y una app web en Next.js."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Opciones de IA y modelos locales",
        content: [
          "**El README dice que CeDesk no incluye IA propia: cada función de IA es una llamada a un espacio de trabajo de Cevanos conectado, y sin clave configurada CeDesk nunca llama a Cevanos.** Cevanos es un producto alojado aparte, del mismo desarrollador, para agentes de atención al cliente con IA; al conectarlo llegan a CeDesk como tickets los chats de IA que necesitan a una persona, y aparecen botones de IA para resumir, sugerir una respuesta, mejorar y traducir, además de un informe de IA. Su página de precios muestra un plan gratuito y planes de pago.",
          "AI Triage, que sugiere intención, prioridad, equipo y etiquetas para cada ticket nuevo, puede ejecutarse en cambio con tu propia cuenta de OpenAI, Anthropic, Google Gemini o Amazon Bedrock. Según la documentación, CeDesk envía al proveedor que elijas el asunto del ticket y los mensajes recientes, tras quitar números de tarjeta y contraseñas.",
          "En las páginas leídas no se nombra ningún servidor de modelos local; las funciones de IA van a Cevanos o al proveedor cuya clave introduces."
        ],
        columns: [
          "Función",
          "Qué dice la documentación"
        ],
        rows: [
          {
            "Función": "Agente de IA y chat en vivo en el sitio web",
            "Qué dice la documentación": "Requiere un espacio de trabajo de Cevanos conectado"
          },
          {
            "Función": "Botones de IA: resumir, responder, mejorar, traducir",
            "Qué dice la documentación": "Requieren un espacio de trabajo de Cevanos conectado"
          },
          {
            "Función": "AI Triage: intención, prioridad, equipo, etiquetas",
            "Qué dice la documentación": "Cevanos, o tu propia clave de OpenAI, Anthropic, Gemini o Bedrock al autoalojar"
          },
          {
            "Función": "Servidor de modelos local",
            "Qué dice la documentación": "No se nombra en las páginas leídas"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Qué puedes hacer con CeDesk",
        items: [
          "**Una sola cola:** las solicitudes por correo, portal de clientes y formulario web se convierten en tickets gestionados con reglas de enrutado y SLA.",
          "**Cambio de sistema:** importa desde Zendesk y otros y usa ambos en paralelo antes del arranque, como describe la guía.",
          "**AI Triage con tu clave:** en modo Suggest la IA propone intención, prioridad, equipo y etiquetas y el equipo decide; la [documentación](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) fija 500 llamadas al día como límite inicial.",
          "**Informes:** herramientas como Metabase o Power BI leen las vistas de informes con un acceso de solo lectura."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según la documentación, los tickets y los datos de clientes residen en tu propia base de datos PostgreSQL; lo que sale del servidor depende de los servicios de IA y de correo que conectes.**"
        ],
        items: [
          "Con una clave de Cevanos configurada, las funciones de IA envían contenido a Cevanos. Su política de privacidad dice que actúa como encargado del tratamiento del contenido de los chats, usa proveedores de modelos externos como subencargados y no entrena sus propios modelos de uso general con el contenido del espacio de trabajo.",
          "Con tu propia clave de proveedor, según la documentación, las condiciones del proveedor determinan cuánto tiempo conserva lo que recibe; léelas antes de activar AI Triage.",
          "El correo sale por el servicio SMTP o el buzón que configures, y, según el README, un antivirus ClamAV que forma parte del conjunto analiza los archivos subidos.",
          "Los términos del servicio y la política de privacidad de Cevanos dan una dirección en Sheridan, Wyoming, Estados Unidos, y establecen que se rigen por la ley del lugar donde Cevanos está registrada.",
          "La referencia de ajustes no incluye ninguna opción de telemetría de uso."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales de configuración",
        items: [
          "**Cambiar `CEDESK_SECRET_KEY` más tarde.** Hay que volver a introducir las credenciales guardadas y el acceso en dos pasos deja de funcionar.",
          "**Copiar solo la base de datos.** Para restaurar hacen falta también los archivos y `deploy/.env`.",
          "**Saltarse SPF y DKIM.** Según la guía, los correos acaban en spam.",
          "**Activar el registro libre en un servidor solo para el equipo.** Cualquiera que llegue a la página de acceso puede crear un espacio de trabajo.",
          "**Conectar Cevanos sin su webhook.** Así no llega a CeDesk ningún traspaso de la IA."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk frente a alternativas",
        content: [
          "Estas herramientas coinciden en atención al cliente, pero difieren en IA, licencia y madurez."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "CeDesk",
            "Elígela si": "Quieres un help desk autoalojado con todas las funciones incluidas e importadores de otros sistemas",
            Precio: "Gratis al autoalojar"
          },
          {
            Herramienta: "[Chatwoot](/es/power-local-llm/chatwoot-review)",
            "Elígela si": "Quieres una bandeja de soporte autoalojada con chat en vivo integrado",
            Precio: "Núcleo gratuito; planes de pago"
          },
          {
            Herramienta: "[ChatterMate](/es/power-local-llm/chattermate-review)",
            "Elígela si": "Quieres una plataforma de soporte con IA que puedas ejecutar con un modelo local compatible con OpenAI",
            Precio: "Núcleo abierto; nube de pago"
          },
          {
            Herramienta: "[Tiledesk](/es/power-local-llm/tiledesk-review)",
            "Elígela si": "Quieres una plataforma de soporte y chatbots que se pueda conectar a un servidor Ollama o vLLM",
            Precio: "Código abierto; planes de pago en la nube"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Tiene CeDesk una versión alojada?",
            a: "El README menciona CeDesk Cloud, que se usa junto con Cevanos, y la documentación dice que los límites de plan solo se aplican a espacios con un plan en la nube. Esta reseña cubre solo el autoalojamiento."
          },
          {
            q: "¿Necesita CeDesk una GPU?",
            a: "No. CeDesk no ejecuta modelos por sí mismo; una GPU solo importa para un servidor de modelos local que ejecutarías aparte y que la documentación no nombra."
          },
          {
            q: "¿Puedo migrar desde Zendesk o Freshdesk?",
            a: "Sí: el README enumera importadores para Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk y HubSpot, además de archivos CSV, y la guía de usuario describe cómo usar ambos sistemas en paralelo antes del lanzamiento."
          },
          {
            q: "¿Está CeDesk disponible en otros idiomas?",
            a: "La carpeta de mensajes de la app web en el repositorio contiene solo un archivo en inglés, pero los artículos del centro de ayuda pueden escribirse en otros idiomas, y el selector de idiomas del código incluye español, japonés, coreano, chino, árabe y otros."
          },
          {
            q: "¿Cómo informo de un problema de seguridad?",
            a: "SECURITY.md pide un informe privado a través de GitHub o, si no es posible, por correo, y se propone responder en un plazo de 3 días laborables."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "CeDesk encaja con equipos que quieren gestionar su propio help desk, se manejan con Docker y un servidor Linux y quizá quieren migrar desde Zendesk o un sistema parecido. Según su documentación, al autoalojarlo ofrece todas las funciones sin límites de plan, y la IA es opcional.",
          "A tener en cuenta: la versión 0.1.0 es la primera de un proyecto joven, la interfaz de la app web, según su código, solo está en inglés por ahora, y las funciones de IA dependen de Cevanos o de una clave de un proveedor externo, sin opción de modelo local en la documentación."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README, licencia, política de seguridad y lista de versiones.",
          "[Guía de autoalojamiento](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — requisitos del servidor, pasos de instalación y la advertencia sobre la clave secreta.",
          "[Referencia de ajustes](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — los ajustes, incluidas las opciones de Cevanos y AI Triage.",
          "[Conectar Cevanos](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — qué añade una conexión con Cevanos.",
          "[AI Triage con tu propia clave](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — proveedores y qué se envía.",
          "[Versión v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — versión.",
          "[Política de privacidad de Cevanos](https://cevanos.ai/privacy) — dirección, papel de encargado y proveedores de modelos de IA.",
          "[Términos del servicio de Cevanos](https://cevanos.ai/terms) — ley aplicable y dirección.",
          "[Precios de Cevanos](https://cevanos.ai/pricing) — tipos de plan del producto de IA aparte.",
          "[Archivo Docker Compose](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — servicios, incluido el antivirus, consultado el 1 de enero de 2027.",
          "[Commits](https://github.com/Cevanos/CeDesk/commits/main) — último cambio de código, consultado el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Chatwoot](/es/power-local-llm/chatwoot-review) — un help desk autoalojado más grande, con chat en vivo.",
          "[Reseña de ChatterMate](/es/power-local-llm/chattermate-review) — una plataforma de soporte con IA y opción de modelo local.",
          "[Reseña de Tiledesk](/es/power-local-llm/tiledesk-review) — una plataforma de soporte y chatbots autoalojable.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "Avis CeDesk : help desk à héberger, sans limite de forfait",
    seoTitle: "Avis CeDesk : help desk à héberger, sans limite de forfait",
    intro: "CeDesk est un help desk sous licence MIT avec tickets, e-mail, SLA, portail client et importateurs pour Zendesk et d’autres outils, que vous exécutez sur votre propre serveur Linux avec Docker. Ce n’est pas une application d’IA locale : il n’embarque aucune IA. Cet avis explique ce que l’auto-hébergement implique, comment son IA facultative se connecte et à quoi le comparer, d’après les sources lues le 1er janvier 2027.",
    metaDescription: "CeDesk est un help desk auto-hébergé sous licence MIT : toutes les fonctions, sans limite de forfait selon sa doc, import depuis Zendesk. IA facultative.",
    twitterDescription: "Avis CeDesk : help desk open source à héberger, avec routage des tickets, SLA, portail client et import depuis Zendesk et d’autres. L’IA est facultative.",
    audience: "Équipes support et développeurs qui veulent héberger leur propre help desk et doivent savoir comment son IA facultative se connecte.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "test cedesk",
      "cedesk auto-hébergé",
      "cedesk help desk",
      "alternative open source à zendesk",
      "help desk auto-hébergé"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDesk est un help desk open source que vous hébergez vous-même, et sa documentation indique qu’une installation auto-hébergée a toutes les fonctions et aucune limite de forfait.** L’IA est facultative : elle vient d’un espace de travail Cevanos connecté ou, pour AI Triage uniquement, de votre propre clé OpenAI, Anthropic, Gemini ou Bedrock.",
    quickAnswerTop: {
      fr: {
        question: "CeDesk peut-il utiliser un modèle d’IA local ?",
        answer: "Ni le dépôt ni la documentation ne citent de serveur de modèles local : selon le README, CeDesk n’embarque aucune IA, et ses appels d’IA vont vers Cevanos ou vers le fournisseur dont vous saisissez la clé.",
        bullets: [
          "La version 0.1.0 du 29 décembre 2026 est la première ; la dernière modification du code date du 30 décembre 2026.",
          "La documentation donne en exemple un serveur de 2 CPU et 4 Go de mémoire, plus 1.5 Go pour l’antivirus.",
          "L’installation se fait au terminal : cloner le dépôt, remplir le fichier de réglages, lancer Docker Compose et créer un espace de travail."
        ],
        updatedDate: "2026-12-29"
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
        label: "Obtenir CeDesk",
        anchor: "get-it"
      },
      {
        label: "Installer CeDesk sur votre serveur",
        anchor: "setup"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is-cedesk"
      },
      {
        label: "Options d’IA et modèles locaux",
        anchor: "local-ai-tools"
      },
      {
        label: "Ce que vous pouvez faire avec CeDesk",
        anchor: "usage"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Erreurs de configuration fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDesk est un help desk open source qui transforme les e-mails, les messages du portail client et les demandes de formulaire web en tickets pour une équipe support."
          },
          {
            type: "plain-terms",
            text: "Vous l’exécutez sur votre serveur avec Docker : tickets et données clients restent dans votre base de données, et les fonctions d’IA sont des options."
          }
        ],
        items: [
          "Sa documentation indique qu’un CeDesk auto-hébergé a toutes les fonctions et aucune limite de forfait ; les limites ne concernent que les espaces de travail sur un forfait cloud.",
          "C’est un help desk complet : routage, SLA, macros, règles, portail client, campagnes e-mail et rapports.",
          "Des importateurs lisent Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, HubSpot et des fichiers CSV.",
          "L’IA est facultative : selon le README, sans clé Cevanos, CeDesk n’appelle jamais Cevanos.",
          "Le code est sous licence MIT, copyright 2026 Cevanos."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet avis repose sur le dépôt, la documentation et le site de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer CeDesk",
        content: "**CeDesk en est à la version 0.1.0 et s’exécute comme une pile Docker sur un serveur que vous gérez : vérifiez d’abord ces points.**",
        items: [
          "Coût : selon le [README](https://github.com/Cevanos/CeDesk#readme), CeDesk n’embarque aucune IA ; l’agent IA, le widget de chat en direct et les boutons d’IA viennent de [Cevanos](https://cevanos.ai), un produit hébergé distinct avec ses propres offres.",
          "Limite connue : le dossier de messages de l’application web dans le [dépôt](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages) ne contient qu’un fichier en anglais, alors que les articles du centre d’aide peuvent être rédigés dans d’autres langues.",
          "Prudence : vous gérez le serveur, donc sauvegardes, mises à jour et réglage de l’e-mail (SPF et DKIM) vous incombent ; le [guide d’auto-hébergement](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) demande de conserver une copie de CEDESK_SECRET_KEY et de ne jamais la modifier, car elle chiffre les secrets de connexion et les identifiants enregistrés.",
          "Alternatives : [Chatwoot](/fr/power-local-llm/chatwoot-review), [ChatterMate](/fr/power-local-llm/chattermate-review) ou [Tiledesk](/fr/power-local-llm/tiledesk-review)."
        ],
        note: "D’après la documentation de l’éditeur, consultée le 1er janvier 2027."
      },
      getIt: {
        id: "get-it",
        title: "Obtenir CeDesk",
        content: [
          "**Auto-hébergez CeDesk avec Docker Compose sur un serveur Linux : clonez le dépôt, copiez le fichier de réglages d’exemple, renseignez les secrets et votre domaine, démarrez la pile et créez un espace de travail en ligne de commande.** Il faut un terminal, Docker, un nom de domaine et un compte SMTP ; il n’y a pas d’installateur."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Code source",
            Lien: "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            Lien: "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "Élément": "Référence des réglages",
            Lien: "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            "Élément": "Guide utilisateur",
            Lien: "[Documentation](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            "Élément": "Dernière version",
            Lien: "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            "Élément": "Licence",
            Lien: "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            "Élément": "Éditeur",
            Lien: "[cevanos.ai](https://cevanos.ai)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            "Élément": "Conditions d’utilisation",
            Lien: "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "Aucun site web propre à CeDesk n’a été trouvé : le champ page d’accueil du dépôt est vide, et cevanos.ai est le produit d’IA de l’éditeur. Le README mentionne aussi CeDesk Cloud, une édition hébergée ; cet avis ne couvre que l’auto-hébergement."
      },
      setup: {
        id: "setup",
        title: "Installer CeDesk sur votre serveur",
        content: [
          "**Les étapes suivent le [guide d’auto-hébergement](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) ; il faut un serveur Linux avec Docker et Compose, un nom de domaine et un compte SMTP.** Le guide donne en exemple pour démarrer 2 processeurs et 4 Go de mémoire, plus 1,5 Go pour l’antivirus ; aucun GPU n’est nécessaire."
        ],
        numberedItems: [
          "N’ouvrez dans le pare-feu que SSH et les ports 80 et 443.",
          "Récupérez le code et le fichier de réglages : `git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`.",
          "Dans `.env`, définissez quatre secrets différents (`openssl rand -hex 32`), `CEDESK_ENV=production`, votre domaine dans `CEDESK_SITE` et `CEDESK_APP_URL`, et les réglages e-mail.",
          "Démarrez avec `docker compose up -d --build`, puis vérifiez `https://votre-domaine/readyz`.",
          "Créez le premier espace de travail et son administrateur : `docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`.",
          "Ajoutez la tâche cron nocturne `deploy/backup.sh` et copiez les sauvegardes hors du serveur."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "CeDesk"
        ],
        rows: [
          {
            "Critère": "Version",
            CeDesk: "0.1.0"
          },
          {
            "Critère": "Dernière mise à jour",
            CeDesk: "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            CeDesk: "MIT"
          },
          {
            "Critère": "Plateforme",
            CeDesk: "Docker Compose sur un serveur Linux ; application web"
          },
          {
            "Critère": "Matériel",
            CeDesk: "Exemple de la documentation : 2 CPU, 4 Go de mémoire, plus 1.5 Go pour l’antivirus"
          },
          {
            "Critère": "GPU",
            CeDesk: "Non utilisé par CeDesk"
          },
          {
            "Critère": "Prix",
            CeDesk: "Gratuit en auto-hébergement ; une édition cloud existe"
          },
          {
            "Critère": "Société",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "Ce que fait CeDesk",
        content: [
          "**CeDesk réunit les messages des clients dans une file de tickets unique où une équipe support répond, route et suit les demandes.** Le README cite une boîte partagée avec notes privées, réponses enregistrées, conversations annexes et palette de commandes, ainsi que des tâches, le suivi du temps, des validations, des tickets liés et fusionnés, et une place gratuite d’agent léger en lecture et notes.",
          "Les clients joignent l’équipe par e-mail, par un portail client avec centre d’aide multilingue ou par un formulaire web ; selon la documentation, le chat en direct passe par un espace de travail Cevanos connecté. Les connexions citées incluent Slack, Jira, Shopify, Stripe et Calendly, ainsi qu’une API REST et des webhooks.",
          "Le passage depuis un autre outil est documenté : le guide utilisateur couvre le fonctionnement en parallèle des deux outils, une liste de contrôle de mise en service et l’annulation des problèmes d’import. La pile repose sur Python et FastAPI avec la sécurité au niveau des lignes de PostgreSQL et une application web Next.js."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Options d’IA et modèles locaux",
        content: [
          "**Le README indique que CeDesk n’embarque aucune IA : chaque fonction d’IA est un appel vers un espace de travail Cevanos connecté, et sans clé renseignée CeDesk n’appelle jamais Cevanos.** Cevanos est un produit hébergé distinct, du même éditeur, pour des agents de service client à IA ; sa connexion fait arriver dans CeDesk, sous forme de tickets, les conversations d’IA qui nécessitent un humain, et ajoute des boutons d’IA pour résumer, suggérer une réponse, améliorer et traduire, ainsi qu’un rapport d’IA. Sa page de tarifs indique une offre gratuite et des offres payantes.",
          "AI Triage, qui suggère l’intention, la priorité, l’équipe et les étiquettes de chaque nouveau ticket, peut à la place fonctionner avec votre propre compte OpenAI, Anthropic, Google Gemini ou Amazon Bedrock. Selon la documentation, CeDesk envoie au fournisseur choisi l’objet du ticket et les derniers messages, après retrait des numéros de carte et des mots de passe.",
          "Aucun serveur de modèles local n’est cité dans les pages lues ; les fonctions d’IA vont vers Cevanos ou vers le fournisseur dont vous saisissez la clé."
        ],
        columns: [
          "Fonction",
          "Ce que dit la documentation"
        ],
        rows: [
          {
            Fonction: "Agent IA et chat en direct sur le site",
            "Ce que dit la documentation": "Nécessite un espace de travail Cevanos connecté"
          },
          {
            Fonction: "Boutons d’IA : résumer, répondre, améliorer, traduire",
            "Ce que dit la documentation": "Nécessitent un espace de travail Cevanos connecté"
          },
          {
            Fonction: "AI Triage : intention, priorité, équipe, étiquettes",
            "Ce que dit la documentation": "Cevanos, ou votre propre clé OpenAI, Anthropic, Gemini ou Bedrock en auto-hébergement"
          },
          {
            Fonction: "Serveur de modèles local",
            "Ce que dit la documentation": "Non cité dans les pages lues"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ce que vous pouvez faire avec CeDesk",
        items: [
          "**Une seule file :** les demandes par e-mail, portail client et formulaire web deviennent des tickets gérés par des règles de routage et des SLA.",
          "**Changer d’outil :** importez depuis Zendesk et d’autres, et faites tourner les deux en parallèle avant la mise en service, comme le décrit le guide.",
          "**AI Triage avec votre clé :** en mode Suggest, l’IA propose intention, priorité, équipe et étiquettes, et l’équipe décide ; la [documentation](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) fixe la limite de départ à 500 appels par jour.",
          "**Rapports :** des outils comme Metabase ou Power BI lisent les vues de reporting avec un accès en lecture seule."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon la documentation, les tickets et les données clients résident dans votre propre base PostgreSQL ; ce qui quitte le serveur dépend des services d’IA et d’e-mail que vous connectez.**"
        ],
        items: [
          "Avec une clé Cevanos renseignée, les fonctions d’IA envoient du contenu à Cevanos. Sa politique de confidentialité dit qu’il agit comme sous-traitant pour le contenu des conversations, recourt à des fournisseurs de modèles tiers comme sous-traitants ultérieurs et n’entraîne pas ses propres modèles généralistes avec le contenu des espaces de travail.",
          "Avec votre propre clé de fournisseur, ce sont, selon la documentation, les conditions du fournisseur qui fixent la durée de conservation de ce qu’il reçoit ; lisez-les avant d’activer AI Triage.",
          "Les e-mails passent par le service SMTP ou la boîte que vous configurez, et, selon le README, un antivirus ClamAV intégré à la pile analyse les fichiers téléversés.",
          "Les conditions d’utilisation et la politique de confidentialité de Cevanos indiquent une adresse à Sheridan, Wyoming, États-Unis, et placent l’accord sous le droit du lieu d’immatriculation de Cevanos.",
          "La référence des réglages ne mentionne aucun réglage de télémétrie d’usage."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs de configuration fréquentes",
        items: [
          "**Modifier `CEDESK_SECRET_KEY` après coup.** Les identifiants enregistrés sont à ressaisir et la connexion à deux facteurs ne fonctionne plus.",
          "**Ne sauvegarder que la base.** Une restauration demande aussi les fichiers et `deploy/.env`.",
          "**Oublier SPF et DKIM.** Selon le guide, les e-mails finissent alors en spam.",
          "**Activer l’inscription libre sur un serveur réservé à l’équipe.** Toute personne accédant à la page de connexion peut alors créer un espace de travail.",
          "**Connecter Cevanos sans son webhook.** Aucun transfert de l’IA n’arrive alors dans CeDesk."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk face aux alternatives",
        content: [
          "Ces outils se recoupent sur le support client, mais diffèrent par l’IA, la licence et la maturité."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "CeDesk",
            "À choisir si": "Vous voulez un help desk auto-hébergé avec toutes les fonctions incluses et des importateurs depuis d’autres outils",
            Prix: "Gratuit en auto-hébergement"
          },
          {
            Outil: "[Chatwoot](/fr/power-local-llm/chatwoot-review)",
            "À choisir si": "Vous voulez une boîte de support auto-hébergée avec chat en direct intégré",
            Prix: "Cœur gratuit ; offres payantes"
          },
          {
            Outil: "[ChatterMate](/fr/power-local-llm/chattermate-review)",
            "À choisir si": "Vous voulez une plateforme de support IA utilisable avec un modèle local compatible OpenAI",
            Prix: "Open core ; cloud payant"
          },
          {
            Outil: "[Tiledesk](/fr/power-local-llm/tiledesk-review)",
            "À choisir si": "Vous voulez une plateforme de support et de chatbots connectable à un serveur Ollama ou vLLM",
            Prix: "Open source ; offres cloud payantes"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "CeDesk existe-t-il en version hébergée ?",
            a: "Le README mentionne CeDesk Cloud, utilisé avec Cevanos, et la documentation précise que les limites de forfait ne s’appliquent qu’aux espaces de travail sur un forfait cloud. Cet avis ne couvre que l’auto-hébergement."
          },
          {
            q: "CeDesk a-t-il besoin d’un GPU ?",
            a: "Non. CeDesk n’exécute aucun modèle lui-même ; un GPU ne compte que pour un serveur de modèles local que vous feriez tourner à part et que la documentation ne cite pas."
          },
          {
            q: "Puis-je migrer depuis Zendesk ou Freshdesk ?",
            a: "Oui : le README cite des importateurs pour Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk et HubSpot, ainsi que des fichiers CSV, et le guide utilisateur décrit le fonctionnement en parallèle des deux outils avant la mise en service."
          },
          {
            q: "CeDesk existe-t-il dans d’autres langues ?",
            a: "Le dossier de messages de l’application web dans le dépôt ne contient qu’un fichier en anglais, mais les articles du centre d’aide peuvent être rédigés dans d’autres langues, et le sélecteur de langues du code liste notamment le français, le japonais, le coréen, le chinois et l’arabe."
          },
          {
            q: "Comment signaler un problème de sécurité ?",
            a: "SECURITY.md demande un signalement privé via GitHub ou, à défaut, par e-mail, et vise une réponse sous 3 jours ouvrés."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "CeDesk convient aux équipes qui veulent faire tourner leur propre help desk, sont à l’aise avec Docker et un serveur Linux et souhaitent peut-être quitter Zendesk ou un outil similaire. Selon sa documentation, il offre toutes les fonctions sans limite de forfait en auto-hébergement, et l’IA est facultative.",
          "À garder en tête : la version 0.1.0 est la première d’un projet jeune, l’interface de l’application web n’existe pour l’instant qu’en anglais, selon son code, et les fonctions d’IA dépendent de Cevanos ou d’une clé de fournisseur externe, sans option de modèle local dans la documentation."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README, licence, politique de sécurité et liste des versions.",
          "[Guide d’auto-hébergement](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — besoins du serveur, étapes d’installation et avertissement sur la clé secrète.",
          "[Référence des réglages](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — les réglages, dont les options Cevanos et AI Triage.",
          "[Connecter Cevanos](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — ce qu’ajoute une connexion à Cevanos.",
          "[AI Triage avec votre propre clé](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — fournisseurs et données envoyées.",
          "[Version v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — version.",
          "[Politique de confidentialité de Cevanos](https://cevanos.ai/privacy) — adresse, rôle de sous-traitant et fournisseurs de modèles d’IA.",
          "[Conditions d’utilisation de Cevanos](https://cevanos.ai/terms) — droit applicable et adresse.",
          "[Tarifs de Cevanos](https://cevanos.ai/pricing) — types d’offres du produit d’IA distinct.",
          "[Fichier Docker Compose](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — services, dont l’antivirus, consulté le 1er janvier 2027.",
          "[Commits](https://github.com/Cevanos/CeDesk/commits/main) — dernière modification du code, consulté le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Chatwoot](/fr/power-local-llm/chatwoot-review) — un help desk auto-hébergé plus répandu, avec chat en direct.",
          "[Avis ChatterMate](/fr/power-local-llm/chattermate-review) — une plateforme de support IA avec option de modèle local.",
          "[Avis Tiledesk](/fr/power-local-llm/tiledesk-review) — une plateforme de support et de chatbots auto-hébergeable.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "CeDeskレビュー：プラン制限のないセルフホスト型ヘルプデスク",
    seoTitle: "CeDeskレビュー：プラン制限なしのOSSヘルプデスク",
    intro: "CeDeskは、チケット、メール、SLA、カスタマーポータル、Zendeskなどからの移行機能を備えたMITライセンスのヘルプデスクです。自前のLinuxサーバーにDockerで構築して使います。ローカルAIアプリではなく、AI機能は同梱されていません。このレビューでは、セルフホストの手間、任意で使えるAIの接続方法、比較すべき製品を、2027年1月1日に確認した情報に基づいて紹介します。",
    metaDescription: "CeDeskはMITライセンスのセルフホスト型ヘルプデスク。ドキュメントによると全機能が使えプラン制限なし。ZendeskやFreshdeskからの移行にも対応。AIは任意です。",
    twitterDescription: "CeDeskレビュー：自分でホストできるオープンソースのヘルプデスク。チケットの振り分け、SLA、顧客ポータル、Zendeskなどからの移行に対応。AIは任意です。",
    audience: "自社でヘルプデスクを運用したいサポートチームや開発者で、任意のAI機能の接続方法を知りたい方。",
    readTime: "読了6分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "cedesk レビュー",
      "cedesk セルフホスト",
      "cedesk ヘルプデスク",
      "zendesk 代替 オープンソース",
      "セルフホスト ヘルプデスク"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDeskは自分でホストするオープンソースのヘルプデスクで、ドキュメントによるとセルフホスト版は全機能が使え、プラン制限もありません。** AIは任意で、接続したCevanosのワークスペースから、またはAI Triageに限りOpenAI、Anthropic、Gemini、Bedrockの自分のキーから利用します。",
    quickAnswerTop: {
      ja: {
        question: "CeDeskはローカルAIモデルを使えますか？",
        answer: "リポジトリにもドキュメントにも、ローカルのモデルサーバーは記載がありません。READMEによるとCeDeskはAIを同梱せず、AI呼び出しはCevanosか、キーを入力した提供元に送られます。",
        bullets: [
          "最初のリリースは2026年12月29日のバージョン0.1.0で、最新のコード変更は2026年12月30日です。",
          "ドキュメントの例では、サーバーはCPU 2基とメモリ4 GB、ウイルススキャン用にさらに1.5 GBです。",
          "セットアップはターミナル作業です。リポジトリをクローンし、設定ファイルを埋め、Docker Composeを起動してワークスペースを作成します。"
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "CeDeskの入手方法",
        anchor: "get-it"
      },
      {
        label: "CeDeskを自分のサーバーに構築する手順",
        anchor: "setup"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-cedesk"
      },
      {
        label: "AIの選択肢とローカルモデル",
        anchor: "local-ai-tools"
      },
      {
        label: "CeDeskの使いどころ",
        anchor: "usage"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "設定でよくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "代替候補",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDeskは、顧客からのメール、カスタマーポータルのメッセージ、Webフォームの問い合わせをチケットにまとめ、サポートチームが対応できるようにするオープンソースのヘルプデスクです。"
          },
          {
            type: "plain-terms",
            text: "自前のサーバーにDockerで構築するため、チケットや顧客情報は自社のデータベースに残り、AI機能は任意の追加要素です。"
          }
        ],
        items: [
          "ドキュメントによると、セルフホスト版は全機能が使えプラン制限もなく、制限が適用されるのはクラウドプランのワークスペースだけです。",
          "振り分け、SLA、マクロ、ルール、カスタマーポータル、メールキャンペーン、レポートを備えた本格的なヘルプデスクです。",
          "移行機能は、Zendesk、Freshdesk、Intercom、Help Scout、Gorgias、Zoho Desk、HubSpot、CSVファイルに対応します。",
          "AIは任意で、READMEによるとCevanosのキーを設定しなければCeDeskがCevanosを呼び出すことはありません。",
          "コードはMITライセンスで、著作権は2026年Cevanosです。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。本レビューはリポジトリ、ドキュメント、開発元のサイトに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CeDeskをインストールする前に",
        content: "**CeDeskはバージョン0.1.0で、自分で管理するサーバー上のDockerスタックとして動くため、まず次の点を確認してください。**",
        items: [
          "費用：[README](https://github.com/Cevanos/CeDesk#readme)によると、CeDeskはAIを同梱していません。AIエージェント、ライブチャットのウィジェット、AIボタンは、独自のプランを持つ別のホスト型製品[Cevanos](https://cevanos.ai)から提供されます。",
          "既知の制限：[リポジトリ](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages)にあるWebアプリのメッセージフォルダーには英語のファイルしかありません。一方、ヘルプセンターの記事は他の言語でも書けます。",
          "注意点：サーバーは自分で運用するため、バックアップ、アップデート、メール設定（SPFとDKIM）は自己責任です。[セルフホストの手順](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)では、保存されたサインイン用の秘密情報や認証情報を暗号化するCEDESK_SECRET_KEYのコピーを保管し、決して変更しないよう求めています。",
          "代替候補：[Chatwoot](/ja/power-local-llm/chatwoot-review)、[ChatterMate](/ja/power-local-llm/chattermate-review)、[Tiledesk](/ja/power-local-llm/tiledesk-review)。"
        ],
        note: "開発元のドキュメントに基づく（2027年1月1日確認）。"
      },
      getIt: {
        id: "get-it",
        title: "CeDeskの入手方法",
        content: [
          "**CeDeskは、Linuxサーバー1台でDocker Composeを使ってセルフホストします。リポジトリをクローンし、設定ファイルの例をコピーして秘密情報とドメインを入力し、スタックを起動して、コマンドラインからワークスペースを作成します。** ターミナル、Docker、ドメイン名、SMTPアカウントが必要で、インストーラーはありません。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "ソースコード",
            "リンク": "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            "項目": "セルフホストの手順",
            "リンク": "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "項目": "設定リファレンス",
            "リンク": "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            "項目": "ユーザーガイド",
            "リンク": "[ドキュメント](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            "項目": "最新リリース",
            "リンク": "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            "項目": "開発元",
            "リンク": "[cevanos.ai](https://cevanos.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "CeDesk専用の公式サイトは見つかりませんでした。リポジトリのホームページ欄は空で、cevanos.aiは開発元のAI製品のサイトです。READMEにはホスト型のCeDesk Cloudも記載がありますが、このレビューはセルフホストのみを扱います。"
      },
      setup: {
        id: "setup",
        title: "CeDeskを自分のサーバーに構築する手順",
        content: [
          "**手順は[セルフホストガイド](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)に沿っています。DockerとComposeを入れたLinuxサーバー、ドメイン、SMTPアカウントが必要です。** ガイドは開始時の例として2CPU、メモリ4GB、ウイルススキャン用の追加1.5GBを挙げ、GPUは不要です。"
        ],
        numberedItems: [
          "ファイアウォールでSSHと80番・443番ポートだけを開けます。",
          "コードと設定ファイルを取得します：`git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`。",
          "`.env`に異なる4つのシークレット（`openssl rand -hex 32`）、`CEDESK_ENV=production`、`CEDESK_SITE`と`CEDESK_APP_URL`のドメイン、メール設定を入れます。",
          "`docker compose up -d --build`で起動し、`https://自分のドメイン/readyz`を確認します。",
          "最初のワークスペースと管理者を作ります：`docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`。",
          "`deploy/backup.sh`の夜間cronを登録し、バックアップをサーバー外にコピーします。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "CeDesk"
        ],
        rows: [
          {
            "項目": "バージョン",
            CeDesk: "0.1.0"
          },
          {
            "項目": "最終更新",
            CeDesk: "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            CeDesk: "MIT"
          },
          {
            "項目": "対応環境",
            CeDesk: "LinuxサーバーのDocker Compose、Webアプリ"
          },
          {
            "項目": "必要環境",
            CeDesk: "ドキュメントの例：CPU 2基、メモリ4 GB、ウイルススキャン用に1.5 GB"
          },
          {
            "項目": "GPU",
            CeDesk: "CeDeskは使用しません"
          },
          {
            "項目": "料金",
            CeDesk: "セルフホストは無料、クラウド版もあり"
          },
          {
            "項目": "運営会社",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "CeDeskでできること",
        content: [
          "**CeDeskは、顧客からのメッセージを1つのチケットキューにまとめ、サポートチームが返信、振り分け、追跡を行えるようにします。** READMEには、非公開メモ、保存済み返信、サイド会話、コマンドパレットを備えた共有受信箱に加え、タスク、時間記録、承認、リンクや統合されたチケット、閲覧とメモのみの無料ライトエージェント枠が挙げられています。",
          "顧客は、メール、多言語対応のヘルプセンターを備えたカスタマーポータル、Webフォームのいずれかでチームに連絡できます。ドキュメントによると、ライブチャットは接続したCevanosのワークスペースを通じて動きます。連携先にはSlack、Jira、Shopify、Stripe、Calendlyのほか、REST APIとWebhookが挙げられています。",
          "他のシステムからの移行手順も文書化されています。ユーザーガイドには、両方を並行運用する方法、本番切り替えのチェックリスト、移行時の問題を元に戻す方法が載っています。構成はPythonとFastAPI、PostgreSQLの行レベルセキュリティ、Next.jsのWebアプリです。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AIの選択肢とローカルモデル",
        content: [
          "**READMEによるとCeDeskはAIを同梱せず、AI機能はすべて接続したCevanosのワークスペースへの呼び出しです。キーを設定しなければ、CeDeskがCevanosを呼び出すことはありません。** Cevanosは同じ開発元によるAIカスタマーサービスエージェント向けの別のホスト型製品です。接続すると、人の対応が必要なAIチャットがチケットとしてCeDeskに届き、要約、返信案、文章の改善、翻訳のAIボタンとAIレポートが使えます。料金ページには無料プランと有料プランが載っています。",
          "AI Triageは、新しいチケットごとに内容、優先度、担当チーム、タグを提案する機能で、代わりにOpenAI、Anthropic、Google Gemini、Amazon Bedrockの自分のアカウントでも動かせます。ドキュメントによると、CeDeskは、カード番号とパスワードを取り除いたうえで、チケットの件名と直近のメッセージを選んだ提供元に送ります。",
          "読んだページにローカルのモデルサーバーの記載はありません。AI機能はCevanosか、キーを入力した提供元に送られます。"
        ],
        columns: [
          "機能",
          "ドキュメントの記載"
        ],
        rows: [
          {
            "機能": "AIエージェントとサイトのライブチャット",
            "ドキュメントの記載": "接続したCevanosのワークスペースが必要"
          },
          {
            "機能": "AIボタン：要約、返信、改善、翻訳",
            "ドキュメントの記載": "接続したCevanosのワークスペースが必要"
          },
          {
            "機能": "AI Triage：内容、優先度、チーム、タグ",
            "ドキュメントの記載": "Cevanos、またはセルフホストなら自分のOpenAI、Anthropic、Gemini、Bedrockのキー"
          },
          {
            "機能": "ローカルのモデルサーバー",
            "ドキュメントの記載": "読んだページに記載なし"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "CeDeskの使いどころ",
        items: [
          "**窓口の一本化：** メール、顧客ポータル、Webフォームの問い合わせがチケットになり、振り分けルールとSLAで管理できます。",
          "**移行：** Zendeskなどから取り込み、ガイドの手順で本番切り替え前に並行運用できます。",
          "**自分のキーでAI Triage：** Suggestモードでは用件、優先度、チーム、タグをAIが提案し、担当者が判断します。[ドキュメント](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md)では1日500回が初期上限です。",
          "**レポート：** MetabaseやPower BIなどから、読み取り専用ログインで集計ビューを参照できます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**ドキュメントによると、チケットと顧客データは自分のPostgreSQLデータベースに置かれます。サーバーの外に出る情報は、接続するAIサービスとメールサービスによって変わります。**"
        ],
        items: [
          "Cevanosのキーを設定すると、AI機能はCevanosに内容を送ります。プライバシーポリシーによると、Cevanosはチャット内容については処理者として動き、外部のモデル提供元を復処理者として使い、ワークスペースの内容で自社の汎用モデルを学習させることはないとしています。",
          "自分の提供元キーを使う場合、受け取った内容をどれだけ保持するかは提供元の規約で決まると、ドキュメントに書かれています。AI Triageを有効にする前に確認してください。",
          "メールは設定したSMTPサービスまたはメールボックスを経由し、READMEによると、アップロードされたファイルはスタックに含まれるClamAVのウイルススキャナーで検査されます。",
          "Cevanosの利用規約とプライバシーポリシーには、米国ワイオミング州シェリダンの住所が記載され、準拠法はCevanosの登録地の法律とされています。",
          "設定リファレンスに利用状況テレメトリの設定はありません。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "設定でよくある間違い",
        items: [
          "**後から`CEDESK_SECRET_KEY`を変える。** 保存済みの認証情報の再入力が必要になり、二段階認証も使えなくなります。",
          "**データベースだけをバックアップする。** 復元にはファイルと`deploy/.env`も必要です。",
          "**SPFとDKIMを省く。** ガイドによると、メールが迷惑メールになります。",
          "**チーム専用サーバーでセルフ登録を有効にする。** ログイン画面に到達できる人は誰でもワークスペースを作れます。",
          "**Webhookを設定せずにCevanosを接続する。** AIからの引き継ぎがCeDeskに届きません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDeskと代替候補",
        content: [
          "これらのツールはカスタマーサポートの面で重なりますが、AI、ライセンス、成熟度が異なります。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
          {
            "ツール": "CeDesk",
            "向いている場合": "全機能入りのセルフホスト型ヘルプデスクで、他システムからの移行機能も使いたい",
            "料金": "セルフホストは無料"
          },
          {
            "ツール": "[Chatwoot](/ja/power-local-llm/chatwoot-review)",
            "向いている場合": "ライブチャットが組み込まれたセルフホスト型のサポート受信箱がほしい",
            "料金": "コアは無料、有料プランあり"
          },
          {
            "ツール": "[ChatterMate](/ja/power-local-llm/chattermate-review)",
            "向いている場合": "ローカルのOpenAI互換モデルでも動かせるAIサポート基盤がほしい",
            "料金": "オープンコア、クラウドは有料"
          },
          {
            "ツール": "[Tiledesk](/ja/power-local-llm/tiledesk-review)",
            "向いている場合": "OllamaやvLLMのサーバーにつなげるサポート兼チャットボット基盤がほしい",
            "料金": "オープンソース、クラウドは有料プラン"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "CeDeskにホスト型の提供はありますか？",
            a: "READMEにはCevanosと併用するCeDesk Cloudが記載され、プラン制限はクラウドプランのワークスペースにだけ適用されるとドキュメントにあります。本レビューはセルフホストのみを扱います。"
          },
          {
            q: "CeDeskにGPUは必要ですか？",
            a: "いいえ。CeDesk自体はモデルを動かしません。GPUが関係するのは別に用意するローカルのモデルサーバーだけで、ドキュメントには記載がありません。"
          },
          {
            q: "ZendeskやFreshdeskから移行できますか？",
            a: "はい。READMEにはZendesk、Freshdesk、Intercom、Help Scout、Gorgias、Zoho Desk、HubSpotとCSVファイルの移行機能があり、ユーザーガイドには本番切り替え前に両方のシステムを並行運用する方法が書かれています。"
          },
          {
            q: "CeDeskは日本語で使えますか？",
            a: "リポジトリのWebアプリのメッセージフォルダーには英語のファイルしかないため、コード上、画面は現時点で英語のみです。一方、ヘルプセンターの記事は他の言語でも書け、コード内の言語選択肢には日本語（ja）が含まれています。"
          },
          {
            q: "セキュリティ上の問題はどう報告しますか？",
            a: "SECURITY.mdは、GitHub経由の非公開報告、難しい場合はメールでの報告を求めており、3営業日以内の返信を目標にしています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "CeDeskは、自社でヘルプデスクを運用したく、DockerとLinuxサーバーに慣れていて、Zendeskなどからの移行も考えているチームに向いています。ドキュメントによると、セルフホストならプラン制限なしで全機能が使え、AIは任意です。",
          "留意点：バージョン0.1.0は若いプロジェクトの最初のリリースで、Webアプリの画面はコード上、現時点で英語のみです。AI機能はCevanosか外部提供元のキーに依存し、ドキュメントにローカルモデルの選択肢はありません。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README、ライセンス、セキュリティポリシー、リリース一覧。",
          "[セルフホストの手順](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — サーバー要件、インストール手順、秘密鍵に関する注意。",
          "[設定リファレンス](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — CevanosとAI Triageの設定を含む各種設定。",
          "[Cevanosとの接続](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — Cevanosに接続すると追加される機能。",
          "[自分のキーで使うAI Triage](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — 対応する提供元と送信される内容。",
          "[リリースv0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — バージョン。",
          "[Cevanosのプライバシーポリシー](https://cevanos.ai/privacy) — 住所、処理者としての役割、AIモデルの提供元。",
          "[Cevanosの利用規約](https://cevanos.ai/terms) — 準拠法と住所。",
          "[Cevanosの料金](https://cevanos.ai/pricing) — 別製品であるAIのプラン種別。",
          "[Docker Composeファイル](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — ウイルススキャンを含むサービス構成（2027年1月1日確認）。",
          "[コミット履歴](https://github.com/Cevanos/CeDesk/commits/main) — 最新のコード変更（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Chatwootレビュー](/ja/power-local-llm/chatwoot-review) — ライブチャットを備えた、より規模の大きいセルフホスト型サポートデスク。",
          "[ChatterMateレビュー](/ja/power-local-llm/chattermate-review) — ローカルモデルも選べるAIサポート基盤。",
          "[Tiledeskレビュー](/ja/power-local-llm/tiledesk-review) — セルフホストできるサポート兼チャットボット基盤。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "CeDesk 评测：无套餐限制的自托管服务台",
    seoTitle: "CeDesk 评测：无套餐限制的开源自托管服务台",
    intro: "CeDesk 是采用 MIT 许可证的服务台，提供工单、邮件、SLA、客户门户，并可从 Zendesk 等系统导入数据，你可以用 Docker 在自己的 Linux 服务器上运行。它不是本地 AI 应用，自身也不带 AI。本评测基于 2027 年 1 月 1 日阅读的资料，介绍自托管需要做什么、可选的 AI 如何接入，以及该和谁比较。",
    metaDescription: "CeDesk 是 MIT 许可的自托管服务台，据文档自托管版功能齐全、无套餐限制，可从 Zendesk、Freshdesk 导入数据。AI 为可选项。",
    twitterDescription: "CeDesk 评测：可自己托管的开源服务台，支持工单分派、SLA、客户门户，并可从 Zendesk 等导入。AI 为可选项。",
    audience: "想自己托管服务台、并需要了解其可选 AI 如何接入的客服团队和开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "cedesk 评测",
      "cedesk 自托管",
      "cedesk 服务台",
      "zendesk 开源替代",
      "自托管服务台"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDesk 是可以自己托管的开源服务台，其文档称自托管版功能齐全且没有套餐限制。** AI 为可选项：来自已连接的 Cevanos 工作区，或仅限 AI Triage 使用你自己的 OpenAI、Anthropic、Gemini 或 Bedrock 密钥。",
    quickAnswerTop: {
      zh: {
        question: "CeDesk 能使用本地 AI 模型吗？",
        answer: "仓库和文档都没有提到本地模型服务器：据 README，CeDesk 自身不带 AI，它的 AI 调用会发往 Cevanos，或发往你填入密钥的服务商。",
        bullets: [
          "首个版本是 2026 年 12 月 29 日发布的 0.1.0，最近一次代码改动在 2026 年 12 月 30 日。",
          "文档给出的示例服务器为 2 个 CPU、4 GB 内存，另需 1.5 GB 用于病毒扫描。",
          "安装需要在终端完成：克隆仓库、填写设置文件、启动 Docker Compose，再创建工作区。"
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装之前",
        anchor: "before-you-install"
      },
      {
        label: "获取 CeDesk",
        anchor: "get-it"
      },
      {
        label: "在自己的服务器上安装 CeDesk",
        anchor: "setup"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-cedesk"
      },
      {
        label: "AI 选项与本地模型支持",
        anchor: "local-ai-tools"
      },
      {
        label: "CeDesk 可以做什么",
        anchor: "usage"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "常见设置错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类工具",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDesk 是开源服务台，把客户的邮件、客户门户消息和网页表单请求变成工单，交给客服团队处理。"
          },
          {
            type: "plain-terms",
            text: "你用 Docker 在自己的服务器上运行，工单和客户记录都留在自己的数据库里，AI 功能是可选的附加项。"
          }
        ],
        items: [
          "据其文档，自托管的 CeDesk 功能齐全且没有套餐限制，限制只适用于使用云套餐的工作区。",
          "它是一套完整的服务台：路由、SLA、宏、规则、客户门户、邮件营销活动和报表。",
          "导入工具支持 Zendesk、Freshdesk、Intercom、Help Scout、Gorgias、Zoho Desk、HubSpot 和 CSV 文件。",
          "AI 为可选项：据 README，没有设置 Cevanos 密钥时，CeDesk 不会调用 Cevanos。",
          "代码采用 MIT 许可证，版权归 Cevanos 所有（2026 年）。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：本评测依据代码仓库、文档和开发方网站。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 CeDesk 之前",
        content: "**CeDesk 目前是 0.1.0 版，以 Docker 组合的形式运行在你自己管理的服务器上，因此请先确认以下几点。**",
        items: [
          "费用：据 [README](https://github.com/Cevanos/CeDesk#readme)，CeDesk 自身不带 AI；AI 智能体、在线聊天组件和 AI 按钮来自 [Cevanos](https://cevanos.ai)，这是一款独立的托管产品，有自己的套餐。",
          "已知限制：[仓库](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages)中网页应用的消息文件夹只有英文文件，不过帮助中心文章可以用其他语言撰写。",
          "注意：服务器由你自己运维，备份、更新和邮件设置（SPF 与 DKIM）都是你的责任；[自托管指南](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)要求保存一份 CEDESK_SECRET_KEY 并且永远不要更改，因为它用于加密已保存的登录密钥和凭据。",
          "替代方案：[Chatwoot](/zh/power-local-llm/chatwoot-review)、[ChatterMate](/zh/power-local-llm/chattermate-review) 或 [Tiledesk](/zh/power-local-llm/tiledesk-review)。"
        ],
        note: "依据开发方文档，查阅日期：2027年1月1日。"
      },
      getIt: {
        id: "get-it",
        title: "获取 CeDesk",
        content: [
          "**用 Docker Compose 在一台 Linux 服务器上自托管 CeDesk：克隆仓库，复制示例设置文件，填入密钥和你的域名，启动整套服务，再通过命令行创建工作区。** 需要终端、Docker、域名和 SMTP 账号，没有安装程序。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "源代码",
            "链接": "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            "项目": "自托管指南",
            "链接": "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "项目": "设置参考",
            "链接": "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            "项目": "用户指南",
            "链接": "[文档](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            "项目": "最新版本",
            "链接": "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            "项目": "许可证",
            "链接": "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            "项目": "开发方",
            "链接": "[cevanos.ai](https://cevanos.ai)"
          },
          {
            "项目": "隐私政策",
            "链接": "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "没有找到 CeDesk 独立的官方网站：仓库的主页字段为空，cevanos.ai 是开发方的 AI 产品网站。README 还提到托管版 CeDesk Cloud，本评测只涉及自托管。"
      },
      setup: {
        id: "setup",
        title: "在自己的服务器上安装 CeDesk",
        content: [
          "**步骤依据[自托管指南](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)；需要装有 Docker 和 Compose 的 Linux 服务器、一个域名和一个 SMTP 账户。** 指南给出的起步示例是 2 个 CPU、4 GB 内存，另加 1.5 GB 用于病毒扫描，不需要 GPU。"
        ],
        numberedItems: [
          "防火墙只开放 SSH、80 和 443 端口。",
          "获取代码和设置文件：`git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`。",
          "在 `.env` 中设置四个不同的密钥（`openssl rand -hex 32`）、`CEDESK_ENV=production`、`CEDESK_SITE` 和 `CEDESK_APP_URL` 中的域名以及邮件设置。",
          "用 `docker compose up -d --build` 启动，再检查 `https://你的域名/readyz`。",
          "创建第一个工作区和管理员：`docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`。",
          "添加每晚执行 `deploy/backup.sh` 的 cron 任务，并把备份复制到服务器之外。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "CeDesk"
        ],
        rows: [
          {
            "项目": "版本",
            CeDesk: "0.1.0"
          },
          {
            "项目": "最后更新",
            CeDesk: "2026年12月30日"
          },
          {
            "项目": "许可证",
            CeDesk: "MIT"
          },
          {
            "项目": "平台",
            CeDesk: "Linux 服务器上的 Docker Compose；网页应用"
          },
          {
            "项目": "硬件",
            CeDesk: "文档示例：2 个 CPU、4 GB 内存，另需 1.5 GB 用于病毒扫描"
          },
          {
            "项目": "GPU",
            CeDesk: "CeDesk 不使用"
          },
          {
            "项目": "价格",
            CeDesk: "自托管免费；另有云版本"
          },
          {
            "项目": "公司",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "CeDesk 能做什么",
        content: [
          "**CeDesk 把客户消息集中到一个工单队列里，由客服团队回复、分派和跟踪。** README 列出了带私密备注、预存回复、侧边对话和命令面板的共享收件箱，以及任务、工时记录、审批、关联与合并工单，还有只读加备注的免费轻量坐席。",
          "客户可以通过邮件、带多语言帮助中心的客户门户或网页表单联系团队；据文档，在线聊天通过已连接的 Cevanos 工作区实现。列出的集成包括 Slack、Jira、Shopify、Stripe 和 Calendly，另有 REST API 和 Webhook。",
          "从其他系统迁移有文档可循：用户指南介绍了两套系统并行运行、上线检查清单，以及回退导入问题的方法。技术栈是 Python 和 FastAPI、PostgreSQL 行级安全，以及 Next.js 网页应用。"
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI 选项与本地模型支持",
        content: [
          "**README 称 CeDesk 自身不带 AI：所有 AI 功能都是对已连接 Cevanos 工作区的调用，没有设置密钥时 CeDesk 不会调用 Cevanos。** Cevanos 是同一开发方推出的独立托管产品，用于 AI 客服智能体；连接后，需要人工处理的 AI 对话会作为工单进入 CeDesk，工单上会出现用于总结、建议回复、润色和翻译的 AI 按钮，另有 AI 报表。其价格页列出了免费套餐和付费套餐。",
          "AI Triage 会为每张新工单建议意图、优先级、团队和标签，也可以改用你自己的 OpenAI、Anthropic、Google Gemini 或 Amazon Bedrock 账号运行。据文档，CeDesk 会先去掉银行卡号和密码，再把工单主题和最近的消息发给你选定的服务商。",
          "所读页面没有提到本地模型服务器；AI 功能会发往 Cevanos，或发往你填入密钥的服务商。"
        ],
        columns: [
          "功能",
          "文档说明"
        ],
        rows: [
          {
            "功能": "AI 智能体与网站在线聊天",
            "文档说明": "需要已连接的 Cevanos 工作区"
          },
          {
            "功能": "AI 按钮：总结、回复、润色、翻译",
            "文档说明": "需要已连接的 Cevanos 工作区"
          },
          {
            "功能": "AI Triage：意图、优先级、团队、标签",
            "文档说明": "Cevanos，或自托管时使用你自己的 OpenAI、Anthropic、Gemini 或 Bedrock 密钥"
          },
          {
            "功能": "本地模型服务器",
            "文档说明": "所读页面未提及"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "CeDesk 可以做什么",
        items: [
          "**统一队列：** 邮件、客户门户和网页表单的请求都变成工单，由分派规则和 SLA 管理。",
          "**更换系统：** 从 Zendesk 等导入数据，并按用户指南在正式切换前两套并行运行。",
          "**用自己的密钥做 AI Triage：** 在 Suggest 模式下由 AI 建议意图、优先级、团队和标签，坐席决定；[文档](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md)给出的初始上限为每天 500 次。",
          "**报表：** Metabase、Power BI 等工具可用只读账号读取报表视图。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**据文档，工单和客户数据存放在你自己的 PostgreSQL 数据库中；哪些内容会离开服务器，取决于你连接的 AI 和邮件服务。**"
        ],
        items: [
          "设置了 Cevanos 密钥后，AI 功能会把内容发送给 Cevanos。其隐私政策称，对聊天内容它以处理者身份行事，使用第三方模型提供商作为次级处理者，并且不会用工作区内容训练自家的通用模型。",
          "使用你自己的服务商密钥时，据文档，对方保留所收内容多久由服务商自己的条款决定；启用 AI Triage 前请先阅读。",
          "邮件通过你配置的 SMTP 服务或邮箱收发；据 README，上传的文件由随整套服务运行的 ClamAV 病毒扫描器检查。",
          "Cevanos 的服务条款和隐私政策给出的地址位于美国怀俄明州谢里登，并称协议适用 Cevanos 注册地的法律。",
          "设置参考中没有使用遥测的设置项。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见设置错误",
        items: [
          "**事后修改 `CEDESK_SECRET_KEY`。** 已保存的凭据需要重新输入，两步验证登录也会失效。",
          "**只备份数据库。** 恢复时还需要文件和 `deploy/.env`。",
          "**省略 SPF 和 DKIM。** 据指南，邮件会进垃圾箱。",
          "**在仅供团队使用的服务器上开启自助注册。** 能打开登录页的任何人都能创建工作区。",
          "**连接 Cevanos 却不设置 webhook。** AI 转接就不会到达 CeDesk。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk 与同类工具",
        content: [
          "这些工具在客户支持上有重叠，但在 AI、许可证和成熟度上各不相同。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
          {
            "工具": "CeDesk",
            "适合场景": "想要功能齐全的自托管服务台，并需要从其他系统导入数据",
            "价格": "自托管免费"
          },
          {
            "工具": "[Chatwoot](/zh/power-local-llm/chatwoot-review)",
            "适合场景": "想要内置在线聊天的自托管客服收件箱",
            "价格": "核心免费；另有付费方案"
          },
          {
            "工具": "[ChatterMate](/zh/power-local-llm/chattermate-review)",
            "适合场景": "想要可搭配本地 OpenAI 兼容模型运行的 AI 客服平台",
            "价格": "开放核心；云端付费"
          },
          {
            "工具": "[Tiledesk](/zh/power-local-llm/tiledesk-review)",
            "适合场景": "想要可连接 Ollama 或 vLLM 服务器的客服与聊天机器人平台",
            "价格": "开源；云端付费方案"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "CeDesk 有托管版吗？",
            a: "README 提到与 Cevanos 配合使用的 CeDesk Cloud，文档称套餐限制只适用于使用云套餐的工作区。本评测只涉及自托管。"
          },
          {
            q: "CeDesk 需要 GPU 吗？",
            a: "不需要。CeDesk 自身不运行模型；GPU 只对你另行运行的本地模型服务器有意义，而文档没有提到这类服务器。"
          },
          {
            q: "可以从 Zendesk 或 Freshdesk 迁移过来吗？",
            a: "可以：README 列出了 Zendesk、Freshdesk、Intercom、Help Scout、Gorgias、Zoho Desk 和 HubSpot 的导入工具以及 CSV 文件导入，用户指南还介绍了上线前让两套系统并行运行的做法。"
          },
          {
            q: "CeDesk 有其他语言版本吗？",
            a: "仓库里网页应用的消息文件夹只有英文文件，但帮助中心文章可以用其他语言撰写，代码中的语言选择列表包含日语、韩语、中文、阿拉伯语等。"
          },
          {
            q: "发现安全问题该如何报告？",
            a: "SECURITY.md 要求通过 GitHub 私下报告，无法使用 GitHub 时可发邮件，并力争在 3 个工作日内回复。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "CeDesk 适合想自己运行服务台、熟悉 Docker 和 Linux 服务器、也许还想从 Zendesk 之类系统迁移过来的团队。据其文档，自托管时功能齐全且没有套餐限制，AI 为可选项。",
          "需要留意：0.1.0 是一个年轻项目的首个版本；据其代码，网页应用目前只有英文界面；AI 功能依赖 Cevanos 或外部服务商的密钥，文档中没有本地模型选项。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README、许可证、安全政策和版本列表。",
          "[自托管指南](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — 服务器要求、安装步骤和密钥警告。",
          "[设置参考](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — 各项设置，包括 Cevanos 和 AI Triage 选项。",
          "[连接 Cevanos](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — 连接 Cevanos 后增加的功能。",
          "[使用自己密钥的 AI Triage](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — 支持的服务商和发送的内容。",
          "[版本 v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — 版本号。",
          "[Cevanos 隐私政策](https://cevanos.ai/privacy) — 地址、处理者角色和 AI 模型提供商。",
          "[Cevanos 服务条款](https://cevanos.ai/terms) — 适用法律和地址。",
          "[Cevanos 价格](https://cevanos.ai/pricing) — 独立 AI 产品的套餐类型。",
          "[Docker Compose 文件](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — 包含病毒扫描在内的服务（查阅日期：2027年1月1日）。",
          "[提交记录](https://github.com/Cevanos/CeDesk/commits/main) — 最近的代码改动（查阅日期：2027年1月1日）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Chatwoot 评测](/zh/power-local-llm/chatwoot-review) — 带在线聊天、规模更大的自托管客服平台。",
          "[ChatterMate 评测](/zh/power-local-llm/chattermate-review) — 带本地模型选项的 AI 客服平台。",
          "[Tiledesk 评测](/zh/power-local-llm/tiledesk-review) — 可自托管的客服与聊天机器人平台。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "Análise do CeDesk: help desk auto-hospedado sem limites de plano",
    seoTitle: "Análise do CeDesk: help desk de código aberto sem limites",
    intro: "O CeDesk é um help desk com licença MIT, com tickets, e-mail, SLAs, portal do cliente e importadores para o Zendesk e outros sistemas, que você executa no seu próprio servidor Linux com Docker. Não é um app de IA local: ele não traz IA própria. Esta análise mostra o que a auto-hospedagem envolve, como a IA opcional se conecta e com o que comparar, com base no que foi lido em 1º de janeiro de 2027.",
    metaDescription: "O CeDesk é um help desk auto-hospedado com licença MIT: todos os recursos, sem limites de plano segundo a documentação, e importa do Zendesk. IA opcional.",
    twitterDescription: "Análise do CeDesk: help desk de código aberto que você hospeda, com roteamento de tickets, SLAs, portal do cliente e importação do Zendesk. IA opcional.",
    audience: "Equipes de suporte e desenvolvedores que querem hospedar o próprio help desk e precisam saber como a IA opcional se conecta.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "análise cedesk",
      "cedesk auto-hospedado",
      "cedesk help desk",
      "alternativa open source ao zendesk",
      "help desk auto-hospedado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O CeDesk é um help desk de código aberto que você hospeda, e a documentação diz que uma instalação auto-hospedada tem todos os recursos e nenhum limite de plano.** A IA é opcional: vem de um workspace da Cevanos conectado ou, só no AI Triage, da sua própria chave da OpenAI, Anthropic, Gemini ou Bedrock.",
    quickAnswerTop: {
      pt: {
        question: "O CeDesk pode usar um modelo de IA local?",
        answer: "Nem o repositório nem a documentação citam um servidor de modelos local: segundo o README, o CeDesk não traz IA própria, e suas chamadas de IA vão para a Cevanos ou para o provedor cuja chave você informa.",
        bullets: [
          "A versão 0.1.0, de 29 de dezembro de 2026, é a primeira; a última mudança no código é de 30 de dezembro de 2026.",
          "A documentação dá como exemplo um servidor com 2 CPUs e 4 GB de memória, mais 1.5 GB para o antivírus.",
          "A instalação é feita no terminal: clonar o repositório, preencher o arquivo de configurações, iniciar o Docker Compose e criar um workspace."
        ],
        updatedDate: "2026-12-29"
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
        label: "Obter o CeDesk",
        anchor: "get-it"
      },
      {
        label: "Como instalar o CeDesk no seu servidor",
        anchor: "setup"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-cedesk"
      },
      {
        label: "Opções de IA e modelos locais",
        anchor: "local-ai-tools"
      },
      {
        label: "O que dá para fazer com o CeDesk",
        anchor: "usage"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Erros comuns de configuração",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O CeDesk é um help desk de código aberto que transforma e-mails, mensagens do portal do cliente e pedidos de formulário web em tickets para uma equipe de suporte."
          },
          {
            type: "plain-terms",
            text: "Você o executa no seu servidor com Docker, então tickets e dados de clientes ficam no seu banco de dados, e os recursos de IA são extras opcionais."
          }
        ],
        items: [
          "A documentação diz que um CeDesk auto-hospedado tem todos os recursos e nenhum limite de plano; os limites valem só para workspaces em um plano na nuvem.",
          "É um help desk completo: roteamento, SLAs, macros, regras, portal do cliente, campanhas de e-mail e relatórios.",
          "Os importadores leem Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, HubSpot e arquivos CSV.",
          "A IA é opcional: segundo o README, sem chave da Cevanos, o CeDesk nunca chama a Cevanos.",
          "O código tem licença MIT, copyright 2026 Cevanos."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste prático próprio: esta análise se baseia no repositório, na documentação e no site do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o CeDesk",
        content: "**O CeDesk está na versão 0.1.0 e roda como uma pilha Docker em um servidor que você mesmo administra, então confira primeiro estes pontos.**",
        items: [
          "Custo: segundo o [README](https://github.com/Cevanos/CeDesk#readme), o CeDesk não traz IA própria; o agente de IA, o widget de chat ao vivo e os botões de IA vêm da [Cevanos](https://cevanos.ai), um produto hospedado separado, com planos próprios.",
          "Limite conhecido: a pasta de mensagens do app web no [repositório](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages) tem apenas um arquivo em inglês, embora os artigos da central de ajuda possam ser escritos em outros idiomas.",
          "Cuidado: o servidor é seu, então backups, atualizações e a configuração do e-mail (SPF e DKIM) ficam por sua conta; o [guia de auto-hospedagem](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) manda guardar uma cópia de CEDESK_SECRET_KEY e nunca alterá-la, porque ela criptografa os segredos de login e as credenciais salvos.",
          "Alternativas: [Chatwoot](/pt/power-local-llm/chatwoot-review), [ChatterMate](/pt/power-local-llm/chattermate-review) ou [Tiledesk](/pt/power-local-llm/tiledesk-review)."
        ],
        note: "Segundo a documentação do desenvolvedor, consultada em 1º de janeiro de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Obter o CeDesk",
        content: [
          "**Auto-hospede o CeDesk com Docker Compose em um servidor Linux: clone o repositório, copie o arquivo de configurações de exemplo, preencha os segredos e o seu domínio, inicie a pilha e crie um workspace pela linha de comando.** São necessários um terminal, Docker, um nome de domínio e uma conta SMTP; não há instalador."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Código-fonte",
            Link: "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            Item: "Guia de auto-hospedagem",
            Link: "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            Item: "Referência de configurações",
            Link: "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            Item: "Guia do usuário",
            Link: "[Documentação](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            Item: "Versão mais recente",
            Link: "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            Item: "Licença",
            Link: "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            Item: "Desenvolvedor",
            Link: "[cevanos.ai](https://cevanos.ai)"
          },
          {
            Item: "Política de privacidade",
            Link: "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            Item: "Termos de serviço",
            Link: "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "Não foi encontrado um site próprio do CeDesk: o campo de página inicial do repositório está vazio, e cevanos.ai é o produto de IA do desenvolvedor. O README também menciona o CeDesk Cloud, uma edição hospedada; esta análise cobre apenas a auto-hospedagem."
      },
      setup: {
        id: "setup",
        title: "Como instalar o CeDesk no seu servidor",
        content: [
          "**Os passos seguem o [guia de auto-hospedagem](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md); é preciso um servidor Linux com Docker e Compose, um domínio e uma conta SMTP.** O guia dá como exemplo inicial 2 CPUs e 4 GB de memória, mais 1,5 GB para o antivírus; não é preciso GPU."
        ],
        numberedItems: [
          "Libere no firewall apenas SSH e as portas 80 e 443.",
          "Baixe o código e o arquivo de configuração: `git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`.",
          "No `.env`, defina quatro segredos diferentes (`openssl rand -hex 32`), `CEDESK_ENV=production`, seu domínio em `CEDESK_SITE` e `CEDESK_APP_URL` e as configurações de e-mail.",
          "Inicie com `docker compose up -d --build` e confira `https://seu-dominio/readyz`.",
          "Crie o primeiro workspace e o administrador: `docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`.",
          "Adicione o cron noturno do `deploy/backup.sh` e copie os backups para fora do servidor."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "CeDesk"
        ],
        rows: [
          {
            Atributo: "Versão",
            CeDesk: "0.1.0"
          },
          {
            Atributo: "Última atualização",
            CeDesk: "30 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            CeDesk: "MIT"
          },
          {
            Atributo: "Plataforma",
            CeDesk: "Docker Compose em um servidor Linux; app web"
          },
          {
            Atributo: "Hardware",
            CeDesk: "Exemplo da documentação: 2 CPUs, 4 GB de memória, mais 1.5 GB para o antivírus"
          },
          {
            Atributo: "GPU",
            CeDesk: "Não usada pelo CeDesk"
          },
          {
            Atributo: "Preço",
            CeDesk: "Grátis para auto-hospedar; existe uma edição na nuvem"
          },
          {
            Atributo: "Empresa",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "O que o CeDesk faz",
        content: [
          "**O CeDesk reúne as mensagens dos clientes em uma única fila de tickets, onde a equipe de suporte responde, distribui e acompanha.** O README lista uma caixa de entrada compartilhada com notas privadas, respostas salvas, conversas paralelas e paleta de comandos, além de tarefas, registro de tempo, aprovações, tickets vinculados e mesclados e uma vaga gratuita de agente leve com acesso de leitura e notas.",
          "Os clientes falam com a equipe por e-mail, por um portal do cliente com central de ajuda multilíngue ou por um formulário web; segundo a documentação, o chat ao vivo passa por um workspace da Cevanos conectado. Entre as integrações listadas estão Slack, Jira, Shopify, Stripe e Calendly, além de uma API REST e webhooks.",
          "Migrar de outro sistema tem caminho documentado: o guia do usuário trata da operação em paralelo dos dois sistemas, de uma lista de verificação para entrar em produção e de como desfazer problemas de importação. A pilha usa Python e FastAPI com segurança em nível de linha do PostgreSQL e um app web em Next.js."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "Opções de IA e modelos locais",
        content: [
          "**O README diz que o CeDesk não traz IA própria: cada recurso de IA é uma chamada a um workspace da Cevanos conectado, e sem chave configurada o CeDesk nunca chama a Cevanos.** A Cevanos é um produto hospedado separado, do mesmo desenvolvedor, para agentes de atendimento com IA; ao conectá-la, as conversas de IA que precisam de uma pessoa chegam ao CeDesk como tickets, e surgem botões de IA para resumir, sugerir resposta, melhorar e traduzir, além de um relatório de IA. A página de preços dela lista um plano gratuito e planos pagos.",
          "O AI Triage, que sugere intenção, prioridade, equipe e etiquetas para cada novo ticket, pode em vez disso rodar na sua própria conta da OpenAI, Anthropic, Google Gemini ou Amazon Bedrock. Segundo a documentação, o CeDesk envia ao provedor escolhido o assunto do ticket e as mensagens recentes, depois de remover números de cartão e senhas.",
          "Nenhum servidor de modelos local é citado nas páginas lidas; os recursos de IA vão para a Cevanos ou para o provedor cuja chave você informa."
        ],
        columns: [
          "Recurso",
          "O que a documentação diz"
        ],
        rows: [
          {
            Recurso: "Agente de IA e chat ao vivo no site",
            "O que a documentação diz": "Exige um workspace da Cevanos conectado"
          },
          {
            Recurso: "Botões de IA: resumir, responder, melhorar, traduzir",
            "O que a documentação diz": "Exigem um workspace da Cevanos conectado"
          },
          {
            Recurso: "AI Triage: intenção, prioridade, equipe, etiquetas",
            "O que a documentação diz": "Cevanos, ou sua própria chave da OpenAI, Anthropic, Gemini ou Bedrock ao auto-hospedar"
          },
          {
            Recurso: "Servidor de modelos local",
            "O que a documentação diz": "Não citado nas páginas lidas"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "O que dá para fazer com o CeDesk",
        items: [
          "**Uma única fila:** pedidos por e-mail, portal do cliente e formulário web viram tickets geridos por regras de roteamento e SLAs.",
          "**Troca de sistema:** importe do Zendesk e de outros e rode os dois em paralelo antes de virar a chave, como descreve o guia.",
          "**AI Triage com sua chave:** no modo Suggest, a IA sugere intenção, prioridade, equipe e tags e a equipe decide; a [documentação](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) traz 500 chamadas por dia como limite inicial.",
          "**Relatórios:** ferramentas como Metabase ou Power BI leem as visões de relatório com um acesso somente leitura."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo a documentação, tickets e dados de clientes ficam no seu próprio banco PostgreSQL; o que sai do servidor depende dos serviços de IA e de e-mail que você conectar.**"
        ],
        items: [
          "Com uma chave da Cevanos configurada, os recursos de IA enviam conteúdo à Cevanos. A política de privacidade dela diz que atua como operadora do conteúdo dos chats, usa provedores de modelos terceiros como suboperadores e não treina seus próprios modelos de uso geral com o conteúdo dos workspaces.",
          "Com a sua própria chave de provedor, segundo a documentação, os termos do provedor definem por quanto tempo ele guarda o que recebe; leia-os antes de ativar o AI Triage.",
          "O e-mail sai pelo serviço SMTP ou pela caixa que você configurar e, segundo o README, um antivírus ClamAV que faz parte da pilha examina os arquivos enviados.",
          "Os termos de serviço e a política de privacidade da Cevanos dão um endereço em Sheridan, Wyoming, Estados Unidos, e dizem que o contrato é regido pela lei do local de registro da Cevanos.",
          "A referência de configurações não traz nenhuma opção de telemetria de uso."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns de configuração",
        items: [
          "**Mudar a `CEDESK_SECRET_KEY` depois.** As credenciais salvas precisam ser digitadas de novo e o login em duas etapas para de funcionar.",
          "**Fazer backup só do banco.** A restauração também precisa dos arquivos e do `deploy/.env`.",
          "**Pular SPF e DKIM.** Segundo o guia, os e-mails caem no spam.",
          "**Ligar o autocadastro num servidor só da equipe.** Qualquer pessoa que chegar à página de login pode criar um workspace.",
          "**Conectar a Cevanos sem o webhook.** Nenhum repasse da IA chega ao CeDesk."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk frente às alternativas",
        content: [
          "Estas ferramentas se sobrepõem no suporte ao cliente, mas diferem em IA, licença e maturidade."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "CeDesk",
            "Escolha se": "Você quer um help desk auto-hospedado com todos os recursos incluídos e importadores de outros sistemas",
            "Preço": "Grátis para auto-hospedar"
          },
          {
            Ferramenta: "[Chatwoot](/pt/power-local-llm/chatwoot-review)",
            "Escolha se": "Você quer uma caixa de suporte auto-hospedada com chat ao vivo integrado",
            "Preço": "Núcleo gratuito; planos pagos"
          },
          {
            Ferramenta: "[ChatterMate](/pt/power-local-llm/chattermate-review)",
            "Escolha se": "Você quer uma plataforma de suporte com IA que rode com um modelo local compatível com a OpenAI",
            "Preço": "Open core; nuvem paga"
          },
          {
            Ferramenta: "[Tiledesk](/pt/power-local-llm/tiledesk-review)",
            "Escolha se": "Você quer uma plataforma de suporte e chatbots que se conecte a um servidor Ollama ou vLLM",
            "Preço": "Código aberto; planos pagos na nuvem"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O CeDesk tem versão hospedada?",
            a: "O README menciona o CeDesk Cloud, usado junto com a Cevanos, e a documentação diz que os limites de plano valem só para workspaces em um plano na nuvem. Esta análise cobre apenas a auto-hospedagem."
          },
          {
            q: "O CeDesk precisa de GPU?",
            a: "Não. O CeDesk não executa modelos por conta própria; a GPU só importa para um servidor de modelos local que você rodaria à parte e que a documentação não cita."
          },
          {
            q: "Posso migrar do Zendesk ou do Freshdesk?",
            a: "Sim: o README lista importadores para Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk e HubSpot, além de arquivos CSV, e o guia do usuário descreve como rodar os dois sistemas em paralelo antes de entrar em produção."
          },
          {
            q: "O CeDesk está disponível em outros idiomas?",
            a: "A pasta de mensagens do app web no repositório tem só um arquivo em inglês, mas os artigos da central de ajuda podem ser escritos em outros idiomas, e o seletor de idiomas no código inclui português do Brasil, japonês, coreano, chinês, árabe e outros."
          },
          {
            q: "Como reporto um problema de segurança?",
            a: "O SECURITY.md pede um relato privado pelo GitHub ou, se isso não for possível, por e-mail, e busca responder em até 3 dias úteis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O CeDesk serve para equipes que querem rodar o próprio help desk, se sentem à vontade com Docker e um servidor Linux e talvez queiram migrar do Zendesk ou de um sistema parecido. Segundo a documentação, ao auto-hospedar ele oferece todos os recursos sem limites de plano, e a IA é opcional.",
          "Vale saber: a versão 0.1.0 é a primeira de um projeto jovem, a interface do app web, segundo o código, por ora só existe em inglês, e os recursos de IA dependem da Cevanos ou de uma chave de provedor externo, sem opção de modelo local na documentação."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README, licença, política de segurança e lista de versões.",
          "[Guia de auto-hospedagem](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — requisitos do servidor, passos de instalação e o aviso sobre a chave secreta.",
          "[Referência de configurações](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — as configurações, incluindo as opções da Cevanos e do AI Triage.",
          "[Conectar a Cevanos](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — o que uma conexão com a Cevanos acrescenta.",
          "[AI Triage com sua própria chave](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — provedores e o que é enviado.",
          "[Versão v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — versão.",
          "[Política de privacidade da Cevanos](https://cevanos.ai/privacy) — endereço, papel de operadora e provedores de modelos de IA.",
          "[Termos de serviço da Cevanos](https://cevanos.ai/terms) — lei aplicável e endereço.",
          "[Preços da Cevanos](https://cevanos.ai/pricing) — tipos de plano do produto de IA separado.",
          "[Arquivo Docker Compose](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — serviços, incluindo o antivírus, consultado em 1º de janeiro de 2027.",
          "[Commits](https://github.com/Cevanos/CeDesk/commits/main) — última mudança no código, consultado em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Chatwoot](/pt/power-local-llm/chatwoot-review) — um help desk auto-hospedado maior, com chat ao vivo.",
          "[Análise do ChatterMate](/pt/power-local-llm/chattermate-review) — uma plataforma de suporte com IA e opção de modelo local.",
          "[Análise do Tiledesk](/pt/power-local-llm/tiledesk-review) — uma plataforma de suporte e chatbots auto-hospedável.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "مراجعة CeDesk: مكتب مساعدة مستضاف ذاتيًا بلا حدود للخطط",
    seoTitle: "مراجعة CeDesk: مكتب مساعدة مفتوح المصدر بلا حدود",
    intro: "CeDesk مكتب مساعدة بترخيص MIT يضم التذاكر والبريد واتفاقيات مستوى الخدمة (SLA) وبوابة العملاء وأدوات استيراد من Zendesk وأنظمة أخرى، وتشغّله على خادم Linux الخاص بك عبر Docker. وهو ليس تطبيق ذكاء اصطناعي محليًا، فلا يأتي بذكاء اصطناعي مدمج. تشرح هذه المراجعة ما تتطلبه الاستضافة الذاتية وكيف يرتبط الذكاء الاصطناعي الاختياري وما يستحق المقارنة، استنادًا إلى ما قُرئ في 1 يناير 2027.",
    metaDescription: "CeDesk مكتب مساعدة مستضاف ذاتيًا بترخيص MIT بكل الميزات وبلا حدود للخطط وفق توثيقه، مع استيراد من Zendesk وFreshdesk. الذكاء الاصطناعي اختياري.",
    twitterDescription: "مراجعة CeDesk: مكتب مساعدة مفتوح المصدر تستضيفه بنفسك، مع توجيه التذاكر وSLA وبوابة العملاء والاستيراد من Zendesk وغيره. الذكاء الاصطناعي اختياري.",
    audience: "فرق الدعم والمطورون الذين يريدون استضافة مكتب مساعدة خاص بهم ويحتاجون إلى معرفة كيف يرتبط الذكاء الاصطناعي الاختياري به.",
    readTime: "قراءة 6 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "مراجعة cedesk",
      "cedesk استضافة ذاتية",
      "cedesk مكتب مساعدة",
      "بديل zendesk مفتوح المصدر",
      "مكتب مساعدة مستضاف ذاتيًا"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDesk مكتب مساعدة مفتوح المصدر تستضيفه بنفسك، ويقول توثيقه إن النسخة المستضافة ذاتيًا تضم كل الميزات بلا حدود للخطط.** الذكاء الاصطناعي اختياري: يأتي من مساحة عمل Cevanos متصلة، أو من مفتاحك الخاص لدى OpenAI أو Anthropic أو Gemini أو Bedrock في AI Triage فقط.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع CeDesk استخدام نموذج ذكاء اصطناعي محلي؟",
        answer: "لا يذكر المستودع ولا التوثيق خادم نماذج محليًا: يقول README إن CeDesk لا يأتي بذكاء اصطناعي مدمج، وإن استدعاءاته تذهب إلى Cevanos أو إلى المزوّد الذي تُدخل مفتاحه.",
        bullets: [
          "الإصدار الأول هو 0.1.0 بتاريخ 29 ديسمبر 2026، وآخر تغيير في الشيفرة بتاريخ 30 ديسمبر 2026.",
          "يعطي التوثيق مثالًا لخادم بمعالجين (CPU) وذاكرة 4 GB، إضافة إلى 1.5 GB لفاحص الفيروسات.",
          "الإعداد عمل في الطرفية: استنسخ المستودع واملأ ملف الإعدادات وشغّل Docker Compose ثم أنشئ مساحة عمل."
        ],
        updatedDate: "2026-12-29"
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
        label: "الحصول على CeDesk",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت CeDesk على خادمك",
        anchor: "setup"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-cedesk"
      },
      {
        label: "خيارات الذكاء الاصطناعي والنماذج المحلية",
        anchor: "local-ai-tools"
      },
      {
        label: "ما يمكنك فعله بـ CeDesk",
        anchor: "usage"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "أخطاء إعداد شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDesk مكتب مساعدة مفتوح المصدر يحوّل رسائل البريد ورسائل بوابة العملاء وطلبات نماذج الويب إلى تذاكر لفريق الدعم."
          },
          {
            type: "plain-terms",
            text: "تشغّله على خادمك عبر Docker، فتبقى التذاكر وسجلات العملاء في قاعدة بياناتك، وتكون ميزات الذكاء الاصطناعي إضافات اختيارية."
          }
        ],
        items: [
          "يقول توثيقه إن CeDesk المستضاف ذاتيًا يضم كل الميزات بلا حدود للخطط، وإن الحدود تسري فقط على مساحات العمل ضمن خطة سحابية.",
          "هو مكتب مساعدة متكامل: توجيه واتفاقيات SLA وماكروات وقواعد وبوابة عملاء وحملات بريد وتقارير.",
          "تقرأ أدوات الاستيراد من Zendesk وFreshdesk وIntercom وHelp Scout وGorgias وZoho Desk وHubSpot وملفات CSV.",
          "الذكاء الاصطناعي اختياري: ووفق README لا يستدعي CeDesk خدمة Cevanos أبدًا ما لم يُضبط مفتاح Cevanos.",
          "الشيفرة بترخيص MIT وحقوق النشر لـ Cevanos عام 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: تستند هذه المراجعة إلى المستودع والتوثيق وموقع الجهة المطوِّرة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت CeDesk",
        content: "**يبلغ CeDesk الإصدار 0.1.0 ويعمل كحزمة Docker على خادم تديره بنفسك، فتحقّق أولًا من هذه النقاط.**",
        items: [
          "التكلفة: وفق [README](https://github.com/Cevanos/CeDesk#readme) لا يأتي CeDesk بذكاء اصطناعي مدمج؛ فوكيل الذكاء الاصطناعي وأداة الدردشة المباشرة وأزرار الذكاء الاصطناعي تأتي من [Cevanos](https://cevanos.ai)، وهو منتج مستضاف منفصل بخططه الخاصة.",
          "قيد معروف: يحتوي مجلد الرسائل الخاص بتطبيق الويب في [المستودع](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages) على ملف إنجليزي فقط، بينما يمكن كتابة مقالات مركز المساعدة بلغات أخرى.",
          "احذر: الخادم خادمك، فالنسخ الاحتياطي والتحديثات وإعداد البريد (SPF وDKIM) مسؤوليتك؛ ويوصي [دليل الاستضافة الذاتية](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) بحفظ نسخة من CEDESK_SECRET_KEY وعدم تغييره أبدًا، لأنه يشفّر أسرار تسجيل الدخول وبيانات الاعتماد المخزَّنة.",
          "البدائل: [Chatwoot](/ar/power-local-llm/chatwoot-review) أو [ChatterMate](/ar/power-local-llm/chattermate-review) أو [Tiledesk](/ar/power-local-llm/tiledesk-review)."
        ],
        note: "وفق توثيق الجهة المطوِّرة، قُرئ في 1 يناير 2027."
      },
      getIt: {
        id: "get-it",
        title: "الحصول على CeDesk",
        content: [
          "**استضِف CeDesk ذاتيًا عبر Docker Compose على خادم Linux واحد: استنسخ المستودع وانسخ ملف الإعدادات النموذجي واملأ المفاتيح السرية ونطاقك، ثم شغّل الحزمة وأنشئ مساحة عمل من سطر الأوامر.** تحتاج إلى طرفية وDocker واسم نطاق وحساب SMTP، ولا يوجد مثبّت."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "البند": "مرجع الإعدادات",
            "الرابط": "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            "البند": "دليل المستخدم",
            "الرابط": "[التوثيق](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            "البند": "أحدث إصدار",
            "الرابط": "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            "البند": "الجهة المطوِّرة",
            "الرابط": "[cevanos.ai](https://cevanos.ai)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            "البند": "شروط الخدمة",
            "الرابط": "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "لم نجد موقعًا مستقلًا لـ CeDesk: حقل الصفحة الرئيسية في المستودع فارغ، وcevanos.ai هو موقع منتج الذكاء الاصطناعي لدى الجهة المطوِّرة. ويذكر README أيضًا CeDesk Cloud، وهو إصدار مستضاف؛ وتغطي هذه المراجعة الاستضافة الذاتية فقط."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت CeDesk على خادمك",
        content: [
          "**تتبع الخطوات [دليل الاستضافة الذاتية](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)؛ تحتاج إلى خادم Linux مع Docker وCompose ونطاق وحساب SMTP.** يذكر الدليل مثالًا للبدء بمعالجين و4 جيجابايت من الذاكرة و1.5 جيجابايت إضافية لفحص الفيروسات، ولا حاجة إلى GPU."
        ],
        numberedItems: [
          "افتح في الجدار الناري SSH والمنفذين 80 و443 فقط.",
          "احصل على الشيفرة وملف الإعدادات: `git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`.",
          "في `.env` اضبط أربعة أسرار مختلفة (`openssl rand -hex 32`) و`CEDESK_ENV=production` ونطاقك في `CEDESK_SITE` و`CEDESK_APP_URL` وإعدادات البريد.",
          "شغّل بالأمر `docker compose up -d --build` ثم تحقق من `https://your-domain/readyz`.",
          "أنشئ أول مساحة عمل ومسؤولها: `docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`.",
          "أضف مهمة cron ليلية لـ `deploy/backup.sh` وانسخ النسخ الاحتياطية خارج الخادم."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "CeDesk"
        ],
        rows: [
          {
            "البند": "الإصدار",
            CeDesk: "0.1.0"
          },
          {
            "البند": "آخر تحديث",
            CeDesk: "30 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            CeDesk: "MIT"
          },
          {
            "البند": "المنصة",
            CeDesk: "Docker Compose على خادم Linux؛ تطبيق ويب"
          },
          {
            "البند": "العتاد",
            CeDesk: "مثال التوثيق: معالجان (CPU) وذاكرة 4 GB، إضافة إلى 1.5 GB لفحص الفيروسات"
          },
          {
            "البند": "GPU",
            CeDesk: "لا يستخدمها CeDesk"
          },
          {
            "البند": "السعر",
            CeDesk: "مجاني عند الاستضافة الذاتية؛ وتوجد نسخة سحابية"
          },
          {
            "البند": "الشركة",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "ماذا يفعل CeDesk",
        content: [
          "**يجمع CeDesk رسائل العملاء في طابور تذاكر واحد يرد فيه فريق الدعم ويوزّع ويتابع.** يذكر README صندوق وارد مشتركًا بملاحظات خاصة وردود محفوظة ومحادثات جانبية ولوحة أوامر، إضافة إلى المهام وتسجيل الوقت والموافقات والتذاكر المرتبطة والمدمجة، ومقعد مجاني لوكيل خفيف بصلاحية القراءة والملاحظات.",
          "يصل العملاء إلى الفريق عبر البريد أو بوابة عملاء بمركز مساعدة متعدد اللغات أو نموذج ويب؛ ووفق التوثيق تمر الدردشة المباشرة عبر مساحة عمل Cevanos متصلة. ومن التكاملات المذكورة Slack وJira وShopify وStripe وCalendly، إضافة إلى واجهة REST API وWebhooks.",
          "الانتقال من نظام آخر مسار موثَّق: يتناول دليل المستخدم تشغيل النظامين جنبًا إلى جنب وقائمة تحقق قبل الإطلاق والتراجع عن مشكلات الاستيراد. وتعتمد الحزمة على Python وFastAPI مع أمان مستوى الصف في PostgreSQL وتطبيق ويب بـ Next.js."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "خيارات الذكاء الاصطناعي والنماذج المحلية",
        content: [
          "**يقول README إن CeDesk لا يأتي بذكاء اصطناعي مدمج: كل ميزة ذكاء اصطناعي هي استدعاء لمساحة عمل Cevanos متصلة، وبلا مفتاح لا يستدعي CeDesk خدمة Cevanos أبدًا.** وCevanos منتج مستضاف منفصل من الجهة نفسها لوكلاء خدمة العملاء بالذكاء الاصطناعي؛ وعند ربطه تصل إلى CeDesk كتذاكر محادثات الذكاء الاصطناعي التي تحتاج إلى شخص، وتظهر أزرار ذكاء اصطناعي للتلخيص واقتراح الرد والتحسين والترجمة، إضافة إلى تقرير للذكاء الاصطناعي. وتعرض صفحة أسعاره خطة مجانية وخططًا مدفوعة.",
          "يمكن تشغيل AI Triage، الذي يقترح النية والأولوية والفريق والوسوم لكل تذكرة جديدة، بدلًا من ذلك بحسابك الخاص لدى OpenAI أو Anthropic أو Google Gemini أو Amazon Bedrock. ووفق التوثيق يرسل CeDesk موضوع التذكرة وأحدث الرسائل إلى المزوّد الذي تختاره، بعد إزالة أرقام البطاقات وكلمات المرور.",
          "لا يُذكر خادم نماذج محلي في الصفحات المقروءة؛ وتذهب ميزات الذكاء الاصطناعي إلى Cevanos أو إلى المزوّد الذي تُدخل مفتاحه."
        ],
        columns: [
          "الميزة",
          "ما يقوله التوثيق"
        ],
        rows: [
          {
            "الميزة": "وكيل الذكاء الاصطناعي والدردشة المباشرة في الموقع",
            "ما يقوله التوثيق": "يتطلب مساحة عمل Cevanos متصلة"
          },
          {
            "الميزة": "أزرار الذكاء الاصطناعي: تلخيص، رد، تحسين، ترجمة",
            "ما يقوله التوثيق": "تتطلب مساحة عمل Cevanos متصلة"
          },
          {
            "الميزة": "AI Triage: النية، الأولوية، الفريق، الوسوم",
            "ما يقوله التوثيق": "Cevanos، أو مفتاحك الخاص لدى OpenAI أو Anthropic أو Gemini أو Bedrock عند الاستضافة الذاتية"
          },
          {
            "الميزة": "خادم نماذج محلي",
            "ما يقوله التوثيق": "غير مذكور في الصفحات المقروءة"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "ما يمكنك فعله بـ CeDesk",
        items: [
          "**طابور واحد:** تتحول طلبات البريد وبوابة العملاء ونموذج الويب إلى تذاكر تديرها قواعد التوجيه وSLA.",
          "**تغيير النظام:** استورد من Zendesk وغيره وشغّل النظامين معًا قبل الانتقال كما يصف الدليل.",
          "**AI Triage بمفتاحك:** في وضع Suggest يقترح الذكاء الاصطناعي القصد والأولوية والفريق والوسوم ويقرر الموظفون؛ ويذكر [التوثيق](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) حدًا ابتدائيًا قدره 500 استدعاء يوميًا.",
          "**التقارير:** تقرأ أدوات مثل Metabase أو Power BI طرق عرض التقارير بحساب للقراءة فقط."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**وفق التوثيق، تقيم التذاكر وبيانات العملاء في قاعدة PostgreSQL الخاصة بك؛ وما يغادر الخادم يتوقف على خدمات الذكاء الاصطناعي والبريد التي تربطها.**"
        ],
        items: [
          "عند ضبط مفتاح Cevanos ترسل ميزات الذكاء الاصطناعي المحتوى إلى Cevanos. وتقول سياسة خصوصيتها إنها تعمل جهةَ معالجة لمحتوى المحادثات، وتستعين بمزوّدي نماذج خارجيين بصفتهم معالِجين فرعيين، ولا تدرّب نماذجها العامة على محتوى مساحات العمل.",
          "عند استخدام مفتاح مزوّدك الخاص، تحدد شروط المزوّد مدة احتفاظه بما يستلمه وفق التوثيق؛ فاقرأها قبل تفعيل AI Triage.",
          "يمر البريد عبر خدمة SMTP أو صندوق البريد الذي تضبطه، ووفق README يفحص الملفات المرفوعة فاحص فيروسات ClamAV يعمل ضمن الحزمة.",
          "تذكر شروط خدمة Cevanos وسياسة خصوصيتها عنوانًا في شيريدان بولاية وايومنغ في الولايات المتحدة، وتنصان على أن الاتفاقية يحكمها قانون مكان تسجيل Cevanos.",
          "لا يتضمن مرجع الإعدادات أي خيار لقياس الاستخدام عن بُعد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء إعداد شائعة",
        items: [
          "**تغيير `CEDESK_SECRET_KEY` لاحقًا.** يجب إدخال بيانات الاعتماد المحفوظة من جديد ويتوقف تسجيل الدخول بخطوتين.",
          "**نسخ قاعدة البيانات وحدها.** تحتاج الاستعادة أيضًا إلى الملفات و`deploy/.env`.",
          "**تجاهل SPF وDKIM.** وفق الدليل تنتهي الرسائل في البريد المزعج.",
          "**تفعيل التسجيل الذاتي على خادم خاص بالفريق.** يستطيع أي شخص يصل إلى صفحة الدخول إنشاء مساحة عمل.",
          "**ربط Cevanos دون webhook.** عندئذ لا يصل أي تحويل من الذكاء الاصطناعي إلى CeDesk."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk مقابل البدائل",
        content: [
          "تتقاطع هذه الأدوات في دعم العملاء لكنها تختلف في الذكاء الاصطناعي والترخيص والنضج."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "CeDesk",
            "اخترها إذا": "تريد مكتب مساعدة مستضافًا ذاتيًا بكل الميزات وأدوات استيراد من أنظمة أخرى",
            "السعر": "مجاني عند الاستضافة الذاتية"
          },
          {
            "الأداة": "[Chatwoot](/ar/power-local-llm/chatwoot-review)",
            "اخترها إذا": "تريد صندوق دعم مستضافًا ذاتيًا مع دردشة مباشرة مدمجة",
            "السعر": "نواة مجانية؛ وخطط مدفوعة"
          },
          {
            "الأداة": "[ChatterMate](/ar/power-local-llm/chattermate-review)",
            "اخترها إذا": "تريد منصة دعم بالذكاء الاصطناعي تعمل مع نموذج محلي متوافق مع OpenAI",
            "السعر": "نواة مفتوحة؛ وسحابة مدفوعة"
          },
          {
            "الأداة": "[Tiledesk](/ar/power-local-llm/tiledesk-review)",
            "اخترها إذا": "تريد منصة دعم وروبوتات دردشة تتصل بخادم Ollama أو vLLM",
            "السعر": "مفتوح المصدر؛ وخطط سحابية مدفوعة"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يتوفر CeDesk كنسخة مستضافة؟",
            a: "يذكر README خدمة CeDesk Cloud التي تُستخدم مع Cevanos، ويقول التوثيق إن حدود الخطط تسري فقط على مساحات العمل ضمن خطة سحابية. وتغطي هذه المراجعة الاستضافة الذاتية فقط."
          },
          {
            q: "هل يحتاج CeDesk إلى GPU؟",
            a: "لا. فـ CeDesk لا يشغّل نماذج بنفسه؛ ولا تهم GPU إلا لخادم نماذج محلي تشغّله على حدة ولا يذكره التوثيق."
          },
          {
            q: "هل أستطيع الانتقال من Zendesk أو Freshdesk؟",
            a: "نعم: يذكر README أدوات استيراد من Zendesk وFreshdesk وIntercom وHelp Scout وGorgias وZoho Desk وHubSpot إضافة إلى ملفات CSV، ويصف دليل المستخدم تشغيل النظامين جنبًا إلى جنب قبل الإطلاق."
          },
          {
            q: "هل يتوفر CeDesk بلغات أخرى؟",
            a: "يحتوي مجلد رسائل تطبيق الويب في المستودع على ملف إنجليزي فقط، لكن يمكن كتابة مقالات مركز المساعدة بلغات أخرى، وتضم قائمة اختيار اللغة في الشيفرة العربية واليابانية والكورية والصينية وغيرها."
          },
          {
            q: "كيف أبلّغ عن مشكلة أمنية؟",
            a: "يطلب SECURITY.md بلاغًا خاصًا عبر GitHub أو بالبريد إن تعذّر ذلك، ويستهدف الرد خلال 3 أيام عمل."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب CeDesk الفرق التي تريد تشغيل مكتب مساعدة خاص بها، وتتعامل بارتياح مع Docker وخادم Linux، وربما تريد الانتقال من Zendesk أو نظام مشابه. ووفق توثيقه يقدّم عند الاستضافة الذاتية كل الميزات بلا حدود للخطط، والذكاء الاصطناعي اختياري.",
          "للعلم: الإصدار 0.1.0 هو الأول لمشروع حديث، وواجهة تطبيق الويب بالإنجليزية فقط حاليًا وفق الشيفرة، وتعتمد ميزات الذكاء الاصطناعي على Cevanos أو على مفتاح مزوّد خارجي دون خيار نموذج محلي في التوثيق."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README والترخيص وسياسة الأمان وقائمة الإصدارات.",
          "[دليل الاستضافة الذاتية](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — متطلبات الخادم وخطوات التثبيت وتحذير المفتاح السري.",
          "[مرجع الإعدادات](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — الإعدادات، ومنها خيارات Cevanos وAI Triage.",
          "[ربط Cevanos](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — ما يضيفه الربط مع Cevanos.",
          "[AI Triage بمفتاحك الخاص](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — المزوّدون وما يُرسل.",
          "[الإصدار v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — الإصدار.",
          "[سياسة خصوصية Cevanos](https://cevanos.ai/privacy) — العنوان ودور الجهة المعالِجة ومزوّدو نماذج الذكاء الاصطناعي.",
          "[شروط خدمة Cevanos](https://cevanos.ai/terms) — القانون المطبَّق والعنوان.",
          "[أسعار Cevanos](https://cevanos.ai/pricing) — أنواع خطط منتج الذكاء الاصطناعي المنفصل.",
          "[ملف Docker Compose](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — الخدمات ومنها فحص الفيروسات، قُرئ في 1 يناير 2027.",
          "[سجل الإيداعات](https://github.com/Cevanos/CeDesk/commits/main) — آخر تغيير في الشيفرة، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Chatwoot](/ar/power-local-llm/chatwoot-review) — مكتب دعم مستضاف ذاتيًا أكبر حجمًا مع دردشة مباشرة.",
          "[مراجعة ChatterMate](/ar/power-local-llm/chattermate-review) — منصة دعم بالذكاء الاصطناعي مع خيار نموذج محلي.",
          "[مراجعة Tiledesk](/ar/power-local-llm/tiledesk-review) — منصة دعم وروبوتات دردشة قابلة للاستضافة الذاتية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Overview & Reference",
    title: "CeDesk 리뷰: 플랜 제한 없는 자체 호스팅 헬프데스크",
    seoTitle: "CeDesk 리뷰: 플랜 제한 없는 오픈소스 헬프데스크",
    intro: "CeDesk는 티켓, 이메일, SLA, 고객 포털, Zendesk 등에서 가져오는 기능을 갖춘 MIT 라이선스 헬프데스크로, 직접 운영하는 Linux 서버에서 Docker로 실행합니다. 로컬 AI 앱이 아니며 자체 AI도 포함하지 않습니다. 이 리뷰는 2027년 1월 1일에 확인한 자료를 바탕으로 자체 호스팅에 필요한 작업, 선택형 AI의 연결 방식, 비교할 만한 대안을 다룹니다.",
    metaDescription: "CeDesk는 MIT 라이선스의 자체 호스팅 헬프데스크로, 문서에 따르면 모든 기능을 플랜 제한 없이 쓸 수 있고 Zendesk·Freshdesk 가져오기를 지원합니다. AI는 선택입니다.",
    twitterDescription: "CeDesk 리뷰: 직접 호스팅하는 오픈소스 헬프데스크로 티켓 배정, SLA, 고객 포털, Zendesk 등에서 가져오기를 지원합니다. AI는 선택입니다.",
    audience: "자체 헬프데스크를 운영하려는 지원 팀과 개발자로, 선택형 AI가 어떻게 연결되는지 알고 싶은 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "cedesk review",
    targetKeywords: [
      "cedesk 리뷰",
      "cedesk 자체 호스팅",
      "cedesk 헬프데스크",
      "zendesk 대안 오픈소스",
      "자체 호스팅 헬프데스크"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**CeDesk는 직접 호스팅하는 오픈소스 헬프데스크이며, 문서에 따르면 자체 호스팅 설치본은 모든 기능을 플랜 제한 없이 제공합니다.** AI는 선택 사항으로, 연결한 Cevanos 워크스페이스에서 오거나, AI Triage에 한해 OpenAI, Anthropic, Gemini, Bedrock의 자체 키로 사용합니다.",
    quickAnswerTop: {
      ko: {
        question: "CeDesk는 로컬 AI 모델을 쓸 수 있습니까?",
        answer: "저장소와 문서 어디에도 로컬 모델 서버는 나와 있지 않습니다. README에 따르면 CeDesk는 자체 AI를 포함하지 않으며, AI 호출은 Cevanos나 키를 입력한 제공업체로 갑니다.",
        bullets: [
          "첫 릴리스는 2026년 12월 29일의 0.1.0이며, 최근 코드 변경은 2026년 12월 30일입니다.",
          "문서의 예시 서버는 CPU 2개와 메모리 4 GB이며, 바이러스 검사용으로 1.5 GB가 더 필요합니다.",
          "설정은 터미널 작업입니다. 저장소를 복제하고 설정 파일을 채운 뒤 Docker Compose를 실행하고 워크스페이스를 만듭니다."
        ],
        updatedDate: "2026-12-29"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "CeDesk 받기",
        anchor: "get-it"
      },
      {
        label: "CeDesk를 내 서버에 설치하는 방법",
        anchor: "setup"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-cedesk"
      },
      {
        label: "AI 옵션과 로컬 모델 지원",
        anchor: "local-ai-tools"
      },
      {
        label: "CeDesk로 할 수 있는 일",
        anchor: "usage"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "자주 하는 설정 실수",
        anchor: "common-mistakes"
      },
      {
        label: "대안",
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
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "CeDesk는 고객의 이메일, 고객 포털 메시지, 웹 양식 문의를 티켓으로 모아 지원 팀이 처리하게 해 주는 오픈소스 헬프데스크입니다."
          },
          {
            type: "plain-terms",
            text: "직접 운영하는 서버에서 Docker로 실행하므로 티켓과 고객 정보가 자체 데이터베이스에 남고, AI 기능은 선택형 추가 요소입니다."
          }
        ],
        items: [
          "문서에 따르면 자체 호스팅한 CeDesk는 모든 기능을 제한 없이 제공하며, 제한은 클라우드 플랜의 워크스페이스에만 적용됩니다.",
          "라우팅, SLA, 매크로, 규칙, 고객 포털, 이메일 캠페인, 리포트를 갖춘 본격적인 헬프데스크입니다.",
          "가져오기 기능은 Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, HubSpot, CSV 파일을 지원합니다.",
          "AI는 선택 사항이며, README에 따르면 Cevanos 키를 설정하지 않으면 CeDesk는 Cevanos를 호출하지 않습니다.",
          "코드는 MIT 라이선스이며 저작권은 2026년 Cevanos에 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 이 리뷰는 저장소, 문서, 개발사 웹사이트를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CeDesk를 설치하기 전에",
        content: "**CeDesk는 버전 0.1.0이며 직접 관리하는 서버에서 Docker 스택으로 실행되므로, 먼저 다음을 확인하십시오.**",
        items: [
          "비용: [README](https://github.com/Cevanos/CeDesk#readme)에 따르면 CeDesk는 자체 AI를 포함하지 않습니다. AI 에이전트, 라이브 채팅 위젯, AI 버튼은 별도 요금제를 가진 독립 호스팅 제품인 [Cevanos](https://cevanos.ai)에서 제공됩니다.",
          "알려진 한계: [저장소](https://github.com/Cevanos/CeDesk/tree/main/frontend/messages)의 웹 앱 메시지 폴더에는 영어 파일뿐이지만, 도움말 센터 문서는 다른 언어로 작성할 수 있습니다.",
          "주의: 서버를 직접 운영하므로 백업, 업데이트, 이메일 설정(SPF와 DKIM)은 사용자의 몫입니다. [자체 호스팅 안내](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)는 저장된 로그인 비밀 정보와 자격 증명을 암호화하는 CEDESK_SECRET_KEY를 따로 보관하고 절대 바꾸지 말라고 안내합니다.",
          "대안: [Chatwoot](/ko/power-local-llm/chatwoot-review), [ChatterMate](/ko/power-local-llm/chattermate-review), [Tiledesk](/ko/power-local-llm/tiledesk-review)."
        ],
        note: "개발사 문서 기준(2027년 1월 1일 확인)."
      },
      getIt: {
        id: "get-it",
        title: "CeDesk 받기",
        content: [
          "**Linux 서버 한 대에서 Docker Compose로 CeDesk를 자체 호스팅합니다. 저장소를 복제하고 예시 설정 파일을 복사해 비밀 값과 도메인을 입력한 뒤, 스택을 시작하고 명령줄에서 워크스페이스를 만듭니다.** 터미널, Docker, 도메인 이름, SMTP 계정이 필요하며 설치 프로그램은 없습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "소스 코드",
            "링크": "[GitHub](https://github.com/Cevanos/CeDesk)"
          },
          {
            "항목": "자체 호스팅 안내",
            "링크": "[SELF_HOSTING.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "항목": "설정 참조",
            "링크": "[SETTINGS.md](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md)"
          },
          {
            "항목": "사용자 가이드",
            "링크": "[문서](https://github.com/Cevanos/CeDesk/tree/main/docs/user-guide/en)"
          },
          {
            "항목": "최신 릴리스",
            "링크": "[v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0)"
          },
          {
            "항목": "라이선스",
            "링크": "[LICENSE](https://github.com/Cevanos/CeDesk/blob/main/LICENSE)"
          },
          {
            "항목": "개발사",
            "링크": "[cevanos.ai](https://cevanos.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[cevanos.ai](https://cevanos.ai/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[cevanos.ai](https://cevanos.ai/terms)"
          }
        ],
        note: "CeDesk 전용 공식 웹사이트는 찾지 못했습니다. 저장소의 홈페이지 항목은 비어 있고, cevanos.ai는 개발사의 AI 제품 사이트입니다. README에는 호스팅 버전인 CeDesk Cloud도 언급되지만, 이 리뷰는 자체 호스팅만 다룹니다."
      },
      setup: {
        id: "setup",
        title: "CeDesk를 내 서버에 설치하는 방법",
        content: [
          "**순서는 [자체 호스팅 가이드](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md)를 따릅니다. Docker와 Compose가 있는 Linux 서버, 도메인, SMTP 계정이 필요합니다.** 가이드는 시작 예시로 CPU 2개, 메모리 4GB, 바이러스 검사용 1.5GB 추가를 들며, GPU는 필요 없습니다."
        ],
        numberedItems: [
          "방화벽에서 SSH와 80, 443 포트만 엽니다.",
          "코드와 설정 파일을 받습니다: `git clone https://github.com/Cevanos/CeDesk.git && cd CeDesk/deploy && cp env.example .env`.",
          "`.env`에 서로 다른 비밀값 네 개(`openssl rand -hex 32`), `CEDESK_ENV=production`, `CEDESK_SITE`와 `CEDESK_APP_URL`의 도메인, 이메일 설정을 넣습니다.",
          "`docker compose up -d --build`로 시작하고 `https://내도메인/readyz`를 확인합니다.",
          "첫 워크스페이스와 관리자를 만듭니다: `docker compose exec api uv run --no-sync cedesk create-workspace --name \"Acme Support\" --slug acme --admin-email you@example.com --admin-name \"Your Name\"`.",
          "`deploy/backup.sh`를 매일 밤 cron에 등록하고 백업을 서버 밖으로 복사합니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "CeDesk"
        ],
        rows: [
          {
            "항목": "버전",
            CeDesk: "0.1.0"
          },
          {
            "항목": "최근 업데이트",
            CeDesk: "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            CeDesk: "MIT"
          },
          {
            "항목": "플랫폼",
            CeDesk: "Linux 서버의 Docker Compose, 웹 앱"
          },
          {
            "항목": "사양",
            CeDesk: "문서 예시: CPU 2개, 메모리 4 GB, 바이러스 검사용 1.5 GB 추가"
          },
          {
            "항목": "GPU",
            CeDesk: "CeDesk는 사용하지 않음"
          },
          {
            "항목": "가격",
            CeDesk: "자체 호스팅은 무료, 클라우드 버전도 있음"
          },
          {
            "항목": "회사",
            CeDesk: "Cevanos"
          }
        ]
      },
      whatIs: {
        id: "what-is-cedesk",
        title: "CeDesk가 하는 일",
        content: [
          "**CeDesk는 고객 메시지를 하나의 티켓 대기열에 모아 지원 팀이 답변하고 배정하고 추적하게 합니다.** README에는 비공개 메모, 저장된 답변, 사이드 대화, 명령 팔레트를 갖춘 공유 받은편지함과 함께 작업, 시간 기록, 승인, 연결·병합된 티켓, 읽기와 메모만 가능한 무료 라이트 에이전트 좌석이 나와 있습니다.",
          "고객은 이메일, 다국어 도움말 센터가 있는 고객 포털, 웹 양식으로 팀에 연락합니다. 문서에 따르면 라이브 채팅은 연결한 Cevanos 워크스페이스를 통해 동작합니다. 연동 대상으로는 Slack, Jira, Shopify, Stripe, Calendly와 REST API, 웹훅이 언급됩니다.",
          "다른 시스템에서 옮겨 오는 절차도 문서화되어 있습니다. 사용자 가이드는 두 시스템의 병행 운영, 전환 점검 목록, 가져오기 문제 되돌리기를 다룹니다. 기술 스택은 Python과 FastAPI, PostgreSQL 행 수준 보안, Next.js 웹 앱입니다."
        ]
      },
      details: {
        id: "local-ai-tools",
        title: "AI 옵션과 로컬 모델 지원",
        content: [
          "**README에 따르면 CeDesk는 자체 AI를 포함하지 않으며, 모든 AI 기능은 연결된 Cevanos 워크스페이스에 대한 호출입니다. 키를 설정하지 않으면 CeDesk는 Cevanos를 호출하지 않습니다.** Cevanos는 같은 개발사가 만든 AI 고객 서비스 에이전트용 독립 호스팅 제품입니다. 연결하면 사람의 대응이 필요한 AI 채팅이 티켓으로 CeDesk에 들어오고, 요약, 답변 제안, 문장 다듬기, 번역 AI 버튼과 AI 리포트가 나타납니다. 가격 페이지에는 무료 플랜과 유료 플랜이 있습니다.",
          "새 티켓의 의도, 우선순위, 담당 팀, 태그를 제안하는 AI Triage는 대신 OpenAI, Anthropic, Google Gemini, Amazon Bedrock의 자체 계정으로 실행할 수도 있습니다. 문서에 따르면 CeDesk는 카드 번호와 비밀번호를 제거한 뒤 티켓 제목과 최근 메시지를 선택한 제공업체로 보냅니다.",
          "읽은 페이지에는 로컬 모델 서버가 나와 있지 않습니다. AI 기능은 Cevanos나 키를 입력한 제공업체로 갑니다."
        ],
        columns: [
          "기능",
          "문서 설명"
        ],
        rows: [
          {
            "기능": "AI 에이전트와 웹사이트 라이브 채팅",
            "문서 설명": "연결된 Cevanos 워크스페이스 필요"
          },
          {
            "기능": "AI 버튼: 요약, 답변, 다듬기, 번역",
            "문서 설명": "연결된 Cevanos 워크스페이스 필요"
          },
          {
            "기능": "AI Triage: 의도, 우선순위, 팀, 태그",
            "문서 설명": "Cevanos, 또는 자체 호스팅 시 OpenAI, Anthropic, Gemini, Bedrock 자체 키"
          },
          {
            "기능": "로컬 모델 서버",
            "문서 설명": "읽은 페이지에 언급 없음"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "CeDesk로 할 수 있는 일",
        items: [
          "**하나의 대기열:** 이메일, 고객 포털, 웹 양식 문의가 티켓이 되고 배정 규칙과 SLA로 관리됩니다.",
          "**시스템 이전:** Zendesk 등에서 가져오고, 가이드대로 전환 전에 두 시스템을 병행 운영합니다.",
          "**자체 키로 AI Triage:** Suggest 모드에서는 AI가 의도, 우선순위, 팀, 태그를 제안하고 상담원이 결정합니다. [문서](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md)의 초기 한도는 하루 500회입니다.",
          "**보고서:** Metabase나 Power BI 같은 도구가 읽기 전용 계정으로 보고용 뷰를 읽습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**문서에 따르면 티켓과 고객 데이터는 자체 PostgreSQL 데이터베이스에 저장되며, 서버 밖으로 나가는 정보는 연결하는 AI 및 이메일 서비스에 따라 달라집니다.**"
        ],
        items: [
          "Cevanos 키를 설정하면 AI 기능이 Cevanos로 내용을 보냅니다. 개인정보 처리방침에 따르면 Cevanos는 채팅 내용에 대해 처리자로 활동하고, 외부 모델 제공업체를 하위 처리자로 두며, 워크스페이스 내용으로 자체 범용 모델을 학습시키지 않습니다.",
          "자체 제공업체 키를 쓰면, 받은 내용을 얼마나 보관하는지는 제공업체의 약관이 정한다고 문서에 나와 있습니다. AI Triage를 켜기 전에 약관을 확인하십시오.",
          "이메일은 설정한 SMTP 서비스나 메일함을 거치며, README에 따르면 업로드 파일은 스택에 포함된 ClamAV 바이러스 검사기가 검사합니다.",
          "Cevanos의 이용약관과 개인정보 처리방침에는 미국 와이오밍주 셰리든의 주소가 나와 있으며, 계약은 Cevanos가 등록된 지역의 법을 따른다고 되어 있습니다.",
          "설정 참조에는 사용 현황 텔레메트리 설정이 없습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 설정 실수",
        items: [
          "**나중에 `CEDESK_SECRET_KEY` 바꾸기.** 저장한 자격 증명을 다시 입력해야 하고 2단계 로그인이 작동하지 않습니다.",
          "**데이터베이스만 백업하기.** 복원에는 파일과 `deploy/.env`도 필요합니다.",
          "**SPF와 DKIM 건너뛰기.** 가이드에 따르면 메일이 스팸으로 갑니다.",
          "**팀 전용 서버에서 셀프 가입 켜기.** 로그인 페이지에 접근하는 누구나 워크스페이스를 만들 수 있습니다.",
          "**webhook 없이 Cevanos 연결하기.** AI 인계가 CeDesk에 도착하지 않습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "CeDesk와 대안 비교",
        content: [
          "이 도구들은 고객 지원에서 겹치지만 AI, 라이선스, 성숙도에서 차이가 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "CeDesk",
            "이럴 때 선택": "모든 기능이 들어 있고 다른 시스템에서 가져오기를 지원하는 자체 호스팅 헬프데스크가 필요할 때",
            "가격": "자체 호스팅 무료"
          },
          {
            "도구": "[Chatwoot](/ko/power-local-llm/chatwoot-review)",
            "이럴 때 선택": "라이브 채팅이 내장된 자체 호스팅 지원 받은편지함이 필요할 때",
            "가격": "핵심 무료, 유료 플랜 있음"
          },
          {
            "도구": "[ChatterMate](/ko/power-local-llm/chattermate-review)",
            "이럴 때 선택": "로컬 OpenAI 호환 모델로도 운영할 수 있는 AI 지원 플랫폼이 필요할 때",
            "가격": "오픈 코어, 클라우드는 유료"
          },
          {
            "도구": "[Tiledesk](/ko/power-local-llm/tiledesk-review)",
            "이럴 때 선택": "Ollama나 vLLM 서버에 연결할 수 있는 지원·챗봇 플랫폼이 필요할 때",
            "가격": "오픈소스, 클라우드는 유료 플랜"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "CeDesk에 호스팅 버전이 있습니까?",
            a: "README에는 Cevanos와 함께 쓰는 CeDesk Cloud가 언급되어 있고, 문서에 따르면 플랜 제한은 클라우드 플랜의 워크스페이스에만 적용됩니다. 이 리뷰는 자체 호스팅만 다룹니다."
          },
          {
            q: "CeDesk에 GPU가 필요합니까?",
            a: "아니요. CeDesk는 모델을 직접 실행하지 않습니다. GPU는 별도로 운영하는 로컬 모델 서버에만 해당하며, 문서에는 그런 서버가 나와 있지 않습니다."
          },
          {
            q: "Zendesk나 Freshdesk에서 옮겨 올 수 있습니까?",
            a: "예. README에는 Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, HubSpot 가져오기와 CSV 파일 가져오기가 나와 있고, 사용자 가이드는 전환 전에 두 시스템을 병행 운영하는 방법을 설명합니다."
          },
          {
            q: "CeDesk를 한국어로 쓸 수 있습니까?",
            a: "저장소의 웹 앱 메시지 폴더에는 영어 파일뿐이어서 코드상 화면은 현재 영어뿐입니다. 다만 도움말 센터 문서는 다른 언어로 작성할 수 있고, 코드의 언어 선택 목록에 한국어(ko)가 들어 있습니다."
          },
          {
            q: "보안 문제는 어떻게 신고합니까?",
            a: "SECURITY.md는 GitHub를 통한 비공개 신고를 요청하며, 어려운 경우 이메일을 쓰도록 안내하고 3영업일 이내 회신을 목표로 합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "CeDesk는 자체 헬프데스크를 운영하려 하고, Docker와 Linux 서버가 익숙하며, Zendesk 같은 시스템에서 옮겨 올 생각이 있는 팀에 맞습니다. 문서에 따르면 자체 호스팅 시 모든 기능을 플랜 제한 없이 제공하며, AI는 선택입니다.",
          "유의할 점: 0.1.0은 젊은 프로젝트의 첫 릴리스이고, 코드상 웹 앱 화면은 현재 영어만 지원하며, AI 기능은 Cevanos나 외부 제공업체 키에 의존하고 문서에 로컬 모델 옵션은 없습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/Cevanos/CeDesk) — README, 라이선스, 보안 정책, 릴리스 목록.",
          "[자체 호스팅 안내](https://github.com/Cevanos/CeDesk/blob/main/docs/SELF_HOSTING.md) — 서버 요구 사항, 설치 단계, 비밀 키 경고.",
          "[설정 참조](https://github.com/Cevanos/CeDesk/blob/main/docs/SETTINGS.md) — Cevanos와 AI Triage 옵션을 포함한 설정.",
          "[Cevanos 연결](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/integrations/01-connect-cevanos.md) — Cevanos를 연결하면 추가되는 기능.",
          "[자체 키로 쓰는 AI Triage](https://github.com/Cevanos/CeDesk/blob/main/docs/user-guide/en/automation/10-ai-triage-with-your-own-key.md) — 지원 제공업체와 전송되는 내용.",
          "[릴리스 v0.1.0](https://github.com/Cevanos/CeDesk/releases/tag/v0.1.0) — 버전.",
          "[Cevanos 개인정보 처리방침](https://cevanos.ai/privacy) — 주소, 처리자 역할, AI 모델 제공업체.",
          "[Cevanos 이용약관](https://cevanos.ai/terms) — 준거법과 주소.",
          "[Cevanos 가격](https://cevanos.ai/pricing) — 별도 AI 제품의 플랜 종류.",
          "[Docker Compose 파일](https://github.com/Cevanos/CeDesk/blob/main/deploy/docker-compose.yml) — 바이러스 검사를 포함한 서비스 구성(2027년 1월 1일 확인).",
          "[커밋 기록](https://github.com/Cevanos/CeDesk/commits/main) — 최근 코드 변경(2027년 1월 1일 확인)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Chatwoot 리뷰](/ko/power-local-llm/chatwoot-review) — 라이브 채팅을 갖춘 더 큰 규모의 자체 호스팅 지원 데스크.",
          "[ChatterMate 리뷰](/ko/power-local-llm/chattermate-review) — 로컬 모델 옵션이 있는 AI 고객 지원 플랫폼.",
          "[Tiledesk 리뷰](/ko/power-local-llm/tiledesk-review) — 자체 호스팅할 수 있는 지원·챗봇 플랫폼.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
