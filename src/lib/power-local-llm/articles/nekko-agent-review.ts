// Nekko Agent Review (nekko-labs/nekko-agent) — slug nekko-agent-review
// Sources read 2026-12-25, no hands-on testing: nekkoagent.com (home, privacy; robots.txt allows all incl. ClaudeBot), github.com/nekko-labs/nekko-agent (README, docs/signing.md,
// LICENSE MIT, release v0.12.1016 of 2026-12-25). Maker Nekko Labs LLC, Wyoming (privacy policy) -> US. Free product, no US-dollar price, so no currency fallback notes.
// README says Windows builds unsigned, docs/signing.md says Authenticode live since 0.10.1011: presented as "sources disagree". No founder badge, no pictures.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://nekkoagent.com/",
    "nugget": {
      "angle": "usage and crash reports are on by default in setup",
      "fact": "The privacy policy says usage and crash reports are switched on by default during setup, with an off switch; the README and the signing document also disagree on whether Windows builds are signed.",
      "sourceUrl": "https://nekkoagent.com/privacy",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nekko Agent Review: Usage Reports Are On by Default",
    "seoTitle": "Nekko Agent Review: Usage Reports Are On by Default",
    "intro": "[Nekko Agent](https://nekkoagent.com/) is a free, MIT-licensed desktop app that combines a local model server with an AI agent for chat, coding and automation, and it can also use online providers when you choose. It runs on Windows, Apple-silicon Macs and Linux, and is made by Nekko Labs LLC in the United States. This review is based on the website, README, privacy policy and signing document, read on 25 December 2026; PromptQuorum has not installed or tested Nekko Agent.",
    "metaDescription": "Nekko Agent review: free open-source desktop AI agent with a local model server. Usage and crash reports are on by default; Windows signing is unclear.",
    "twitterDescription": "Nekko Agent review: a free open-source local AI agent app. Usage and crash reports are on by default in setup, and Windows signing is unclear.",
    "audience": "People comparing local AI desktop apps that also act as agents, who want to know what is sent by default, what is signed and which online services can be connected.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent review",
    "targetKeywords": [
      "nekko agent review",
      "nekko agent local ai",
      "nekko agent privacy",
      "nekko agent telemetry",
      "nekko agent vs lm studio",
      "local ai agent desktop app",
      "nekko agent windows unsigned"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agent is a free, MIT-licensed desktop app that runs local models and works as an AI agent, with optional online providers.** **The privacy policy says usage and crash reports are on by default during setup, with an off switch, and the README and the signing document disagree on whether Windows builds are signed.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Nekko Agent work offline and without an account?",
        "answer": "According to the README, yes: it says no account is needed for local AI and local work can run offline after setup. Online providers such as OpenAI, Anthropic or OpenRouter need their own keys or sign-in, and the privacy policy says usage and crash reports are on by default.",
        "bullets": [
          "MIT license, for Windows, Apple-silicon Mac and Linux.",
          "Usage and crash reports are on by default in setup and can be switched off.",
          "Phone apps for iOS and Android are a beta remote control, not a phone-local model runner."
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
        "label": "Before You Install Nekko Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Nekko Agent?",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features in the Project’s Documentation",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Permissions",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agent is a free, open-source desktop app that runs local AI models and works as an agent for chat, coding and scheduled tasks."
          },
          {
            "type": "plain-terms",
            "text": "You download an installer, pick a local model or connect an online provider, and the app chats, edits files in folders you choose and can run tasks on a schedule."
          }
        ],
        "items": [
          "Maintenance: release 0.12.1016 was published on 25 December 2026, so no stale-project warning applies.",
          "License: MIT, according to the repository; the project’s names and logos are trademarks of Nekko Labs.",
          "Price: free, according to the README and website; online providers bill separately.",
          "Maker: Nekko Labs LLC, a Wyoming company, according to its privacy policy."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, README, privacy policy and docs, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Nekko Agent."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Nekko Agent",
        "content": "**Check the default data settings and the signing status before you install.**",
        "items": [
          "The [privacy policy](https://nekkoagent.com/privacy) says usage and crash reports are switched on by default in setup and can be turned off; turn them off during setup if you do not want them sent.",
          "The [README](https://github.com/nekko-labs/nekko-agent) says Windows builds are currently unsigned, while the [signing document](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) says Windows Authenticode signing has been live since version 0.10.1011 and Linux packages are unsigned. PromptQuorum could not tell which is current; check the file’s signature before you run it.",
          "macOS builds are for Apple silicon only, per the README. The docs list no minimum RAM or GPU, so model size decides what your computer can run.",
          "Local work needs no account, but online providers do: API keys for OpenAI or Anthropic, OpenRouter, a compatible endpoint, or a ChatGPT sign-in; Claude subscriptions run through your own installed Claude Code, says the README.",
          "The agent reads and edits files in folders you pick and can connect to services such as GitHub, Slack and Gmail, so decide what to connect before you give it access."
        ],
        "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "What Is Nekko Agent?",
        "content": [
          "**Nekko Agent is a desktop app, also usable from a local web page, a command line and MCP, that pairs a built-in local model server with an AI agent.** The [README](https://github.com/nekko-labs/nekko-agent) says it can search and download models from Hugging Face, connect Ollama, LM Studio or vLLM, and use online providers per chat.",
          "Beyond chat it lists coding across project folders with reviewable edits, a Context Inspector that shows what goes into each request, scheduled tasks, sub-agents and connectors to GitHub, Linear, Slack, Discord, Gmail and Drive. The maker is Nekko Labs LLC, according to its [privacy policy](https://nekkoagent.com/privacy)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Nekko Agent is a free download for Windows, Apple-silicon Mac and Linux; iOS and Android apps are in beta and only control a computer that runs it.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Release 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016): installer and portable executable"
          },
          {
            "Option": "macOS",
            "How to get it": "Apple-silicon .dmg or .zip from the same release"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage or .deb from the same release"
          },
          {
            "Option": "Price",
            "How to get it": "Free; online providers bill separately"
          },
          {
            "Option": "Website",
            "How to get it": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent), MIT"
          }
        ],
        "note": "Version 0.12.1016, released on 25 December 2026. A prerelease, 0.12.1017, was published the same day."
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Project’s Documentation",
        "content": [
          "**Each point comes from the README or docs; none was tested.**"
        ],
        "items": [
          "**Local models.** A built-in model server that searches and downloads models from Hugging Face, with llama.cpp as the default engine, plus connections to Ollama, LM Studio and vLLM.",
          "**Local or online per chat.** OpenAI and Anthropic API keys, OpenRouter, compatible endpoints and ChatGPT sign-in; Claude subscriptions go through your installed Claude Code.",
          "**Coding with review.** Read, search and edit in chosen folders, inspect changes line by line and undo native text-tool edits.",
          "**Transparency tools.** A Context Inspector shows files, instructions, memory and token counts per request, and Privacy Shield can replace supported sensitive values with placeholders before text goes to a cloud model.",
          "**Automation and reach.** Scheduled tasks, sub-agents, connectors, a CLI and MCP server, and a beta phone app that pairs with your computer."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**The README says no account is needed for local AI and that local work can run offline after setup.** The [privacy policy](https://nekkoagent.com/privacy) says usage and crash reports are on by default during setup and can be switched off, and the docs add that offline mode is not an operating-system firewall.",
          "Chats sent to an online provider go to that provider under its own terms, and Privacy Shield only covers the sensitive values it supports."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum did not inspect the app’s network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Signing status.** The README says Windows builds are unsigned, the signing document says Windows signing is live; PromptQuorum did not check a build.",
          "**Speed claims.** The README says it is faster than Ollama on the same weights, based on the project’s own benchmark file; PromptQuorum did not run it.",
          "**Hardware needs.** The docs list no minimum RAM or GPU, so PromptQuorum cannot say which models run on a given computer.",
          "**Phone apps.** The iOS and Android apps are described as a beta remote control; whether any model runs on the phone is not stated.",
          "**Connectors and sign-ins.** PromptQuorum did not test the GitHub, Slack or Gmail connectors or any provider sign-in."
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
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Desktop model runner with a model browser; Nekko Agent adds an agent for coding and scheduled tasks and is open source"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0 variant",
            "Key difference": "Open-source local chat app; Nekko Agent lists agent features such as sub-agents and connectors"
          },
          {
            "App": "[Msty](/power-local-llm/msty-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / closed source",
            "Key difference": "Chat client for local and online models; Nekko Agent is free and open source"
          }
        ],
        "note": "Check current price and license on each app’s own page; none was tested against Nekko Agent."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Nekko Agent free?",
            "a": "The README and website call it free and open source under the MIT license. Online providers such as OpenAI or Anthropic bill separately."
          },
          {
            "q": "Can I switch off usage and crash reports?",
            "a": "Yes, according to the privacy policy: they are on by default during setup and can be turned off."
          },
          {
            "q": "Does it run on Intel Macs?",
            "a": "The README lists Apple-silicon macOS only; Windows and Linux builds are also offered."
          },
          {
            "q": "Can it run models on my phone?",
            "a": "The README describes the iOS and Android apps as a beta way to follow chats and approve commands on your computer; it does not say models run on the phone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nekko Agent is worth a look if you want one free, open-source app that runs local models and also works as a coding and task agent, with optional online providers. Switch off usage and crash reports in setup if you do not want them, and check the Windows signature, since the project’s own documents disagree. PromptQuorum has not tested speed, accuracy or the connectors."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nekko Agent website](https://nekkoagent.com/) — product description, read 25 December 2026.",
          "[README](https://github.com/nekko-labs/nekko-agent) — install, features and license, read 25 December 2026.",
          "[Privacy policy](https://nekkoagent.com/privacy) — default reports, company and address, read 25 December 2026.",
          "[Signing document](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — signing status per platform, read 25 December 2026.",
          "[Release 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — release date and files, read 25 December 2026.",
          "[Features and limitations](https://nekkoagent.com/docs/features) — documented limits, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app for running local models.",
          "[Jan Review](/power-local-llm/jan-review) — an open-source local chat app.",
          "[Msty Review](/power-local-llm/msty-review) — a chat client for local and online models.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Nekko Agent Review: Usage Reports Are On by Default",
      "description": "Nekko Agent review: free open-source desktop AI agent with a local model server. Usage and crash reports are on by default; Windows signing is unclear.",
      "url": "https://www.promptquorum.com/power-local-llm/nekko-agent-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Nekko Agent"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nekko-agent-review"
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
          "name": "Nekko Agent Review",
          "item": "https://www.promptquorum.com/power-local-llm/nekko-agent-review"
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
    "title": "Nekko Agent im Check: Nutzungsberichte standardmäßig an",
    "seoTitle": "Nekko Agent im Check: Nutzungsberichte standardmäßig an",
    "intro": "[Nekko Agent](https://nekkoagent.com/) ist eine kostenlose Desktop-App unter MIT-Lizenz, die einen lokalen Modellserver mit einem KI-Agenten für Chat, Programmieren und Automatisierung verbindet und bei Bedarf auch Online-Anbieter nutzt. Sie läuft unter Windows, auf Macs mit Apple Silicon und unter Linux und stammt von der Nekko Labs LLC in den USA. Diese Übersicht stützt sich auf Website, README, Datenschutzerklärung und Signierdokument, gelesen am 25. Dezember 2026; PromptQuorum hat Nekko Agent weder installiert noch getestet.",
    "metaDescription": "Nekko Agent im Überblick: kostenloser quelloffener KI-Agent mit lokalem Modellserver. Nutzungsberichte standardmäßig an, Windows-Signierung unklar.",
    "twitterDescription": "Nekko Agent: eine kostenlose quelloffene App für lokale KI-Agenten. Nutzungs- und Absturzberichte sind im Setup standardmäßig an, Windows-Signierung unklar.",
    "audience": "Nutzer, die lokale KI-Desktop-Apps mit Agentenfunktion vergleichen und wissen wollen, was standardmäßig gesendet wird, was signiert ist und welche Online-Dienste sich verbinden lassen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent review deutsch",
    "targetKeywords": [
      "nekko agent deutsch",
      "nekko agent review",
      "nekko agent lokale ki",
      "nekko agent datenschutz",
      "nekko agent telemetrie",
      "nekko agent vs lm studio",
      "lokaler ki agent desktop app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agent ist eine kostenlose Desktop-App unter MIT-Lizenz, die lokale Modelle ausführt und als KI-Agent arbeitet, optional mit Online-Anbietern.** **Laut Datenschutzerklärung sind Nutzungs- und Absturzberichte im Setup standardmäßig an, mit Ausschalter, und README und Signierdokument widersprechen sich, ob Windows-Builds signiert sind.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Nekko Agent offline und ohne Konto?",
        "answer": "Laut README ja: Für lokale KI sei kein Konto nötig, und lokale Arbeit könne nach dem Setup offline laufen. Online-Anbieter wie OpenAI, Anthropic oder OpenRouter brauchen eigene Schlüssel oder eine Anmeldung, und laut Datenschutzerklärung sind Nutzungs- und Absturzberichte standardmäßig an.",
        "bullets": [
          "MIT-Lizenz, für Windows, Mac mit Apple Silicon und Linux.",
          "Nutzungs- und Absturzberichte sind im Setup standardmäßig an und lassen sich abschalten.",
          "Die Apps für iOS und Android sind eine Beta-Fernbedienung, kein lokaler Modell-Runner für das Handy."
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
        "label": "Vor der Installation von Nekko Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Nekko Agent?",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Projektdokumentation",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agent ist eine kostenlose, quelloffene Desktop-App, die lokale KI-Modelle ausführt und als Agent für Chat, Programmieren und geplante Aufgaben arbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden ein Installationsprogramm, wählen ein lokales Modell oder verbinden einen Online-Anbieter, und die App chattet, bearbeitet Dateien in von Ihnen gewählten Ordnern und führt Aufgaben nach Zeitplan aus."
          }
        ],
        "items": [
          "Pflege: Version 0.12.1016 erschien am 25. Dezember 2026, ein Veraltet-Hinweis entfällt.",
          "Lizenz: MIT laut Repository; Namen und Logos des Projekts sind Marken der Nekko Labs.",
          "Preis: kostenlos laut README und Website; Online-Anbieter rechnen separat ab.",
          "Hersteller: Nekko Labs LLC, ein Unternehmen aus Wyoming, laut Datenschutzerklärung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Auf Basis von Website, README, Datenschutzerklärung und Dokumentation, gelesen am 25. Dezember 2026. PromptQuorum hat Nekko Agent weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Nekko Agent",
        "content": "**Prüfen Sie vor der Installation die Standard-Datenschutzeinstellungen und den Signierstatus.**",
        "items": [
          "Laut [Datenschutzerklärung](https://nekkoagent.com/privacy) sind Nutzungs- und Absturzberichte im Setup standardmäßig an und lassen sich abschalten; schalten Sie sie schon im Setup aus, wenn sie nicht gesendet werden sollen.",
          "Das [README](https://github.com/nekko-labs/nekko-agent) sagt, Windows-Builds seien derzeit unsigniert, während das [Signierdokument](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) angibt, die Windows-Signierung per Authenticode laufe seit Version 0.10.1011 und Linux-Pakete seien unsigniert. PromptQuorum konnte nicht klären, was aktuell gilt; prüfen Sie die Signatur der Datei, bevor Sie sie ausführen.",
          "macOS-Builds gibt es laut README nur für Apple Silicon. Die Dokumentation nennt weder Mindest-RAM noch eine GPU, daher bestimmt die Modellgröße, was Ihr Rechner schafft.",
          "Lokale Arbeit braucht kein Konto, Online-Anbieter schon: API-Schlüssel für OpenAI oder Anthropic, OpenRouter, ein kompatibler Endpunkt oder eine ChatGPT-Anmeldung; Claude-Abos laufen laut README über Ihr eigenes, installiertes Claude Code.",
          "Der Agent liest und bearbeitet Dateien in Ordnern, die Sie wählen, und kann sich mit Diensten wie GitHub, Slack und Gmail verbinden; entscheiden Sie vorab, was Sie verbinden."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "Was ist Nekko Agent?",
        "content": [
          "**Nekko Agent ist eine Desktop-App, auch über eine lokale Webseite, eine Kommandozeile und MCP nutzbar, die einen eingebauten lokalen Modellserver mit einem KI-Agenten verbindet.** Das [README](https://github.com/nekko-labs/nekko-agent) sagt, sie könne Modelle bei Hugging Face suchen und laden, Ollama, LM Studio oder vLLM anbinden und je Chat Online-Anbieter nutzen.",
          "Über den Chat hinaus nennt es Programmieren in Projektordnern mit prüfbaren Änderungen, einen Context Inspector, der zeigt, was in jede Anfrage einfließt, geplante Aufgaben, Sub-Agenten und Anbindungen an GitHub, Linear, Slack, Discord, Gmail und Drive. Hersteller ist laut [Datenschutzerklärung](https://nekkoagent.com/privacy) die Nekko Labs LLC."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Nekko Agent ist ein kostenloser Download für Windows, Mac mit Apple Silicon und Linux; die Apps für iOS und Android sind in der Beta und steuern nur einen Rechner, auf dem es läuft.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Bezug": "[Release 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016): Installer und portable ausführbare Datei"
          },
          {
            "Option": "macOS",
            "Bezug": ".dmg oder .zip für Apple Silicon aus demselben Release"
          },
          {
            "Option": "Linux",
            "Bezug": "AppImage oder .deb aus demselben Release"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos; Online-Anbieter rechnen separat ab"
          },
          {
            "Option": "Website",
            "Bezug": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent), MIT"
          }
        ],
        "note": "Version 0.12.1016, veröffentlicht am 25. Dezember 2026. Am selben Tag erschien ein Vorabrelease 0.12.1017."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projektdokumentation",
        "content": [
          "**Jeder Punkt stammt aus README oder Dokumentation; nichts wurde getestet.**"
        ],
        "items": [
          "**Lokale Modelle.** Ein eingebauter Modellserver, der Modelle bei Hugging Face sucht und lädt, mit llama.cpp als Standard-Engine, plus Anbindungen an Ollama, LM Studio und vLLM.",
          "**Lokal oder online je Chat.** API-Schlüssel für OpenAI und Anthropic, OpenRouter, kompatible Endpunkte und ChatGPT-Anmeldung; Claude-Abos laufen über Ihr installiertes Claude Code.",
          "**Programmieren mit Prüfung.** Lesen, Suchen und Bearbeiten in gewählten Ordnern, Änderungen zeilenweise ansehen und Änderungen der nativen Texttools rückgängig machen.",
          "**Transparenz.** Ein Context Inspector zeigt Dateien, Anweisungen, Speicher und Token-Zahlen je Anfrage, und Privacy Shield kann unterstützte sensible Werte durch Platzhalter ersetzen, bevor Text an ein Cloud-Modell geht.",
          "**Automatisierung und Reichweite.** Geplante Aufgaben, Sub-Agenten, Anbindungen, CLI und MCP-Server sowie eine Beta-Handy-App, die sich mit Ihrem Rechner koppelt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut README ist für lokale KI kein Konto nötig, und lokale Arbeit kann nach dem Setup offline laufen.** Die [Datenschutzerklärung](https://nekkoagent.com/privacy) sagt, Nutzungs- und Absturzberichte seien im Setup standardmäßig an und abschaltbar, und die Dokumentation ergänzt, der Offline-Modus sei keine Firewall des Betriebssystems.",
          "Chats an einen Online-Anbieter gehen nach dessen eigenen Bedingungen an diesen, und Privacy Shield deckt nur die Werte ab, die es unterstützt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr der App nicht geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Signierstatus.** Das README sagt, Windows-Builds seien unsigniert, das Signierdokument sagt, die Windows-Signierung laufe; PromptQuorum hat keinen Build geprüft.",
          "**Tempo-Angaben.** Laut README ist es bei denselben Gewichten schneller als Ollama, gestützt auf die projekteigene Benchmark-Datei; PromptQuorum hat sie nicht ausgeführt.",
          "**Hardwarebedarf.** Die Dokumentation nennt weder Mindest-RAM noch GPU, daher kann PromptQuorum nicht sagen, welche Modelle auf einem bestimmten Rechner laufen.",
          "**Handy-Apps.** Die Apps für iOS und Android werden als Beta-Fernbedienung beschrieben; ob ein Modell auf dem Handy läuft, wird nicht gesagt.",
          "**Anbindungen und Anmeldungen.** PromptQuorum hat weder die Anbindungen an GitHub, Slack oder Gmail noch eine Anbieter-Anmeldung getestet."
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            "Wichtigster Unterschied": "Desktop-Modell-Runner mit Modellbrowser; Nekko Agent ergänzt einen Agenten für Programmieren und geplante Aufgaben und ist quelloffen"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0-Variante",
            "Wichtigster Unterschied": "Quelloffene lokale Chat-App; Nekko Agent nennt Agentenfunktionen wie Sub-Agenten und Anbindungen"
          },
          {
            "App": "[Msty](/de/power-local-llm/msty-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Quellcode geschlossen",
            "Wichtigster Unterschied": "Chat-Client für lokale und Online-Modelle; Nekko Agent ist kostenlos und quelloffen"
          }
        ],
        "note": "Prüfen Sie Preis und Lizenz auf der Seite der jeweiligen App; keine wurde im direkten Vergleich mit Nekko Agent getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Nekko Agent kostenlos?",
            "a": "README und Website nennen es kostenlos und quelloffen unter MIT-Lizenz. Online-Anbieter wie OpenAI oder Anthropic rechnen separat ab."
          },
          {
            "q": "Kann ich Nutzungs- und Absturzberichte abschalten?",
            "a": "Ja, laut Datenschutzerklärung: Sie sind im Setup standardmäßig an und lassen sich ausschalten."
          },
          {
            "q": "Läuft es auf Intel-Macs?",
            "a": "Das README nennt nur macOS mit Apple Silicon; zusätzlich gibt es Windows- und Linux-Builds."
          },
          {
            "q": "Kann es Modelle auf meinem Handy ausführen?",
            "a": "Das README beschreibt die Apps für iOS und Android als Beta, um Chats zu verfolgen und Befehle auf Ihrem Rechner freizugeben; dass Modelle auf dem Handy laufen, steht dort nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Nekko Agent lohnt den Blick, wenn Sie eine kostenlose, quelloffene App möchten, die lokale Modelle ausführt und zugleich als Programmier- und Aufgaben-Agent arbeitet, mit optionalen Online-Anbietern. Schalten Sie Nutzungs- und Absturzberichte im Setup aus, falls Sie sie nicht wollen, und prüfen Sie die Windows-Signatur, da die Dokumente des Projekts sich widersprechen. PromptQuorum hat Tempo, Genauigkeit und die Anbindungen nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Nekko-Agent-Website](https://nekkoagent.com/) — Produktbeschreibung, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/nekko-labs/nekko-agent) — Installation, Funktionen und Lizenz, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://nekkoagent.com/privacy) — Standardberichte, Unternehmen und Adresse, gelesen am 25. Dezember 2026.",
          "[Signierdokument](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — Signierstatus je Plattform, gelesen am 25. Dezember 2026.",
          "[Release 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — Veröffentlichungsdatum und Dateien, gelesen am 25. Dezember 2026.",
          "[Funktionen und Grenzen](https://nekkoagent.com/docs/features) — dokumentierte Grenzen, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LM Studio Review](/de/power-local-llm/lm-studio-review) — eine Desktop-App zum Ausführen lokaler Modelle.",
          "[Jan Review](/de/power-local-llm/jan-review) — eine quelloffene lokale Chat-App.",
          "[Msty Review](/de/power-local-llm/msty-review) — ein Chat-Client für lokale und Online-Modelle.",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    "title": "Nekko Agent : rapports d’usage activés par défaut",
    "seoTitle": "Nekko Agent : rapports d’usage activés par défaut",
    "intro": "[Nekko Agent](https://nekkoagent.com/) est une appli de bureau gratuite sous licence MIT qui associe un serveur de modèles local à un agent d’IA pour le chat, le code et l’automatisation, et peut aussi utiliser des fournisseurs en ligne si vous le choisissez. Elle fonctionne sous Windows, sur Mac Apple silicon et sous Linux, et vient de Nekko Labs LLC, aux États-Unis. Cette fiche s’appuie sur le site, le README, la politique de confidentialité et le document de signature, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Nekko Agent.",
    "metaDescription": "Nekko Agent : agent d’IA de bureau gratuit et open source avec serveur de modèles local. Rapports d’usage activés par défaut, signature Windows floue.",
    "twitterDescription": "Nekko Agent : une appli d’agent IA locale gratuite et open source. Rapports d’usage et de plantage activés par défaut à l’installation, signature Windows incertaine.",
    "audience": "Personnes qui comparent des applis de bureau d’IA locale faisant aussi office d’agent et veulent savoir ce qui est envoyé par défaut, ce qui est signé et quels services en ligne se connectent.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent avis",
    "targetKeywords": [
      "nekko agent avis",
      "nekko agent ia locale",
      "nekko agent confidentialité",
      "nekko agent télémétrie",
      "nekko agent vs lm studio",
      "agent ia local appli de bureau",
      "nekko agent windows non signé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agent est une appli de bureau gratuite sous licence MIT qui exécute des modèles locaux et fait office d’agent d’IA, avec des fournisseurs en ligne en option.** **Selon la politique de confidentialité, les rapports d’usage et de plantage sont activés par défaut à l’installation, avec un interrupteur, et le README et le document de signature se contredisent sur la signature des versions Windows.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Nekko Agent fonctionne-t-il hors ligne et sans compte ?",
        "answer": "Selon le README, oui : aucun compte n’est nécessaire pour l’IA locale et le travail local peut se faire hors ligne après l’installation. Les fournisseurs en ligne comme OpenAI, Anthropic ou OpenRouter exigent leurs propres clés ou une connexion, et la politique de confidentialité dit que les rapports d’usage et de plantage sont activés par défaut.",
        "bullets": [
          "Licence MIT, pour Windows, Mac Apple silicon et Linux.",
          "Les rapports d’usage et de plantage sont activés par défaut et peuvent être désactivés.",
          "Les applis iOS et Android sont une télécommande bêta, pas un exécuteur de modèles sur le téléphone."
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
        "label": "Avant d’installer Nekko Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Nekko Agent ?",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites dans la documentation",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et autorisations",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agent est une appli de bureau gratuite et open source qui exécute des modèles d’IA locaux et fait office d’agent pour le chat, le code et les tâches planifiées."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléchargez un installateur, choisissez un modèle local ou connectez un fournisseur en ligne, et l’appli discute, modifie des fichiers dans les dossiers choisis et exécute des tâches planifiées."
          }
        ],
        "items": [
          "Maintenance : la version 0.12.1016 a été publiée le 25 décembre 2026, donc aucun avertissement de projet abandonné ne s’applique.",
          "Licence : MIT, d’après le dépôt ; les noms et logos du projet sont des marques de Nekko Labs.",
          "Prix : gratuit selon le README et le site ; les fournisseurs en ligne facturent à part.",
          "Éditeur : Nekko Labs LLC, société du Wyoming, d’après sa politique de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le README, la politique de confidentialité et la documentation, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Nekko Agent."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Nekko Agent",
        "content": "**Vérifiez les réglages de données par défaut et l’état de la signature avant d’installer.**",
        "items": [
          "La [politique de confidentialité](https://nekkoagent.com/privacy) dit que les rapports d’usage et de plantage sont activés par défaut à l’installation et peuvent être désactivés ; désactivez-les dès l’installation si vous ne voulez pas qu’ils soient envoyés.",
          "Le [README](https://github.com/nekko-labs/nekko-agent) indique que les versions Windows ne sont actuellement pas signées, alors que le [document de signature](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) dit que la signature Authenticode de Windows est active depuis la version 0.10.1011 et que les paquets Linux ne sont pas signés. PromptQuorum n’a pas pu déterminer ce qui est à jour ; vérifiez la signature du fichier avant de l’exécuter.",
          "Les versions macOS ne concernent que Apple silicon, selon le README. La documentation n’indique ni RAM minimale ni GPU ; la taille du modèle décide donc de ce que votre ordinateur peut exécuter.",
          "Le travail local ne demande aucun compte, mais les fournisseurs en ligne si : clés d’API OpenAI ou Anthropic, OpenRouter, un point d’accès compatible ou une connexion ChatGPT ; les abonnements Claude passent par votre propre Claude Code installé, dit le README.",
          "L’agent lit et modifie des fichiers dans les dossiers que vous choisissez et peut se connecter à des services comme GitHub, Slack et Gmail ; décidez ce que vous connectez avant de lui donner l’accès."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a rien testé de tout cela."
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "Qu’est-ce que Nekko Agent ?",
        "content": [
          "**Nekko Agent est une appli de bureau, utilisable aussi depuis une page web locale, une ligne de commande et MCP, qui associe un serveur de modèles local intégré à un agent d’IA.** Le [README](https://github.com/nekko-labs/nekko-agent) dit qu’elle peut chercher et télécharger des modèles sur Hugging Face, connecter Ollama, LM Studio ou vLLM, et utiliser des fournisseurs en ligne par conversation.",
          "Au-delà du chat, il cite le code dans des dossiers de projet avec des modifications vérifiables, un Context Inspector qui montre ce qui entre dans chaque requête, des tâches planifiées, des sous-agents et des connecteurs vers GitHub, Linear, Slack, Discord, Gmail et Drive. L’éditeur est Nekko Labs LLC, selon sa [politique de confidentialité](https://nekkoagent.com/privacy)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Nekko Agent se télécharge gratuitement pour Windows, Mac Apple silicon et Linux ; les applis iOS et Android sont en bêta et ne font que piloter un ordinateur qui l’exécute.**"
        ],
        "columns": [
          "Option",
          "Accès"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Accès": "[Version 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) : installateur et exécutable portable"
          },
          {
            "Option": "macOS",
            "Accès": ".dmg ou .zip pour Apple silicon dans la même version"
          },
          {
            "Option": "Linux",
            "Accès": "AppImage ou .deb dans la même version"
          },
          {
            "Option": "Prix",
            "Accès": "Gratuit ; les fournisseurs en ligne facturent à part"
          },
          {
            "Option": "Site",
            "Accès": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Accès": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "Option": "Code source",
            "Accès": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent), MIT"
          }
        ],
        "note": "Version 0.12.1016, publiée le 25 décembre 2026. Une préversion 0.12.1017 est parue le même jour."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites dans la documentation",
        "content": [
          "**Chaque point vient du README ou de la documentation ; rien n’a été testé.**"
        ],
        "items": [
          "**Modèles locaux.** Un serveur de modèles intégré qui cherche et télécharge des modèles sur Hugging Face, avec llama.cpp comme moteur par défaut, plus des connexions à Ollama, LM Studio et vLLM.",
          "**Local ou en ligne par conversation.** Clés d’API OpenAI et Anthropic, OpenRouter, points d’accès compatibles et connexion ChatGPT ; les abonnements Claude passent par votre Claude Code installé.",
          "**Code avec relecture.** Lire, chercher et modifier dans les dossiers choisis, examiner les changements ligne par ligne et annuler les modifications des outils texte natifs.",
          "**Transparence.** Un Context Inspector montre fichiers, instructions, mémoire et nombre de jetons par requête, et Privacy Shield peut remplacer des valeurs sensibles prises en charge par des marqueurs avant l’envoi du texte à un modèle cloud.",
          "**Automatisation et portée.** Tâches planifiées, sous-agents, connecteurs, CLI et serveur MCP, et une appli téléphone bêta qui se couple à votre ordinateur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Le README indique qu’aucun compte n’est nécessaire pour l’IA locale et que le travail local peut se faire hors ligne après l’installation.** La [politique de confidentialité](https://nekkoagent.com/privacy) dit que les rapports d’usage et de plantage sont activés par défaut à l’installation et désactivables, et la documentation ajoute que le mode hors ligne n’est pas un pare-feu du système d’exploitation.",
          "Les conversations envoyées à un fournisseur en ligne lui parviennent selon ses propres conditions, et Privacy Shield ne couvre que les valeurs qu’il prend en charge."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic réseau de l’application."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**État de la signature.** Le README dit que les versions Windows ne sont pas signées, le document de signature dit que la signature Windows est active ; PromptQuorum n’a vérifié aucune version.",
          "**Affirmations de vitesse.** Le README dit qu’il est plus rapide qu’Ollama sur les mêmes poids, d’après le fichier de benchmark du projet ; PromptQuorum ne l’a pas exécuté.",
          "**Besoins matériels.** La documentation n’indique ni RAM minimale ni GPU, donc PromptQuorum ne peut pas dire quels modèles tournent sur un ordinateur donné.",
          "**Applis téléphone.** Les applis iOS et Android sont décrites comme une télécommande bêta ; il n’est pas dit si un modèle tourne sur le téléphone.",
          "**Connecteurs et connexions.** PromptQuorum n’a testé ni les connecteurs GitHub, Slack ou Gmail, ni aucune connexion à un fournisseur."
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
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence principale": "Exécuteur de modèles de bureau avec navigateur de modèles ; Nekko Agent ajoute un agent pour le code et les tâches planifiées et est open source"
          },
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / variante d’Apache-2.0",
            "Différence principale": "Appli de chat locale open source ; Nekko Agent cite des fonctions d’agent comme les sous-agents et les connecteurs"
          },
          {
            "Application": "[Msty](/fr/power-local-llm/msty-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Client de chat pour modèles locaux et en ligne ; Nekko Agent est gratuit et open source"
          }
        ],
        "note": "Vérifiez le prix et la licence sur la page de chaque appli ; aucune n’a été testée face à Nekko Agent."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Nekko Agent est-il gratuit ?",
            "a": "Le README et le site le disent gratuit et open source sous licence MIT. Les fournisseurs en ligne comme OpenAI ou Anthropic facturent à part."
          },
          {
            "q": "Puis-je désactiver les rapports d’usage et de plantage ?",
            "a": "Oui, selon la politique de confidentialité : ils sont activés par défaut à l’installation et peuvent être désactivés."
          },
          {
            "q": "Fonctionne-t-il sur les Mac Intel ?",
            "a": "Le README ne cite que macOS Apple silicon ; des versions Windows et Linux sont aussi proposées."
          },
          {
            "q": "Peut-il exécuter des modèles sur mon téléphone ?",
            "a": "Le README décrit les applis iOS et Android comme une bêta pour suivre les conversations et approuver des commandes sur votre ordinateur ; il ne dit pas que des modèles tournent sur le téléphone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nekko Agent mérite un coup d’œil si vous voulez une appli gratuite et open source qui exécute des modèles locaux et fait aussi office d’agent de code et de tâches, avec des fournisseurs en ligne en option. Désactivez les rapports d’usage et de plantage à l’installation si vous n’en voulez pas, et vérifiez la signature Windows, car les documents du projet se contredisent. PromptQuorum n’a testé ni la vitesse, ni la précision, ni les connecteurs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Nekko Agent](https://nekkoagent.com/) — description du produit, lue le 25 décembre 2026.",
          "[README](https://github.com/nekko-labs/nekko-agent) — installation, fonctions et licence, lus le 25 décembre 2026.",
          "[Politique de confidentialité](https://nekkoagent.com/privacy) — rapports par défaut, société et adresse, lues le 25 décembre 2026.",
          "[Document de signature](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — état de la signature par plateforme, lu le 25 décembre 2026.",
          "[Version 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — date et fichiers, lus le 25 décembre 2026.",
          "[Fonctions et limites](https://nekkoagent.com/docs/features) — limites documentées, lues le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — une appli de bureau pour exécuter des modèles locaux.",
          "[Avis sur Jan](/fr/power-local-llm/jan-review) — une appli de chat locale open source.",
          "[Avis sur Msty](/fr/power-local-llm/msty-review) — un client de chat pour modèles locaux et en ligne.",
          "[Annuaire des logiciels LLM locaux](/fr/directory)"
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
    "title": "Nekko Agent: informes de uso activados por defecto",
    "seoTitle": "Nekko Agent: informes de uso activados por defecto",
    "intro": "[Nekko Agent](https://nekkoagent.com/) es una app de escritorio gratuita con licencia MIT que combina un servidor de modelos local con un agente de IA para chat, programación y automatización, y también puede usar proveedores en línea si lo eliges. Funciona en Windows, en Mac con Apple silicon y en Linux, y la crea Nekko Labs LLC, en Estados Unidos. Esta ficha se basa en el sitio web, el README, la política de privacidad y el documento de firma, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nekko Agent.",
    "metaDescription": "Nekko Agent: agente de IA gratuito y abierto con servidor de modelos local. Informes de uso activados por defecto; firma de Windows poco clara.",
    "twitterDescription": "Nekko Agent: app gratuita y de código abierto de agente de IA local. Los informes de uso y fallos están activados por defecto y la firma de Windows no está clara.",
    "audience": "Personas que comparan apps de escritorio de IA local que además actúan como agentes y quieren saber qué se envía por defecto, qué está firmado y qué servicios en línea se pueden conectar.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent review",
    "targetKeywords": [
      "nekko agent review",
      "nekko agent ia local",
      "nekko agent privacidad",
      "nekko agent telemetría",
      "nekko agent vs lm studio",
      "agente de ia local app de escritorio",
      "nekko agent windows sin firmar"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agent es una app de escritorio gratuita con licencia MIT que ejecuta modelos locales y actúa como agente de IA, con proveedores en línea opcionales.** **Según la política de privacidad, los informes de uso y fallos están activados por defecto durante la instalación, con un interruptor, y el README y el documento de firma discrepan sobre si las versiones de Windows están firmadas.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Nekko Agent sin conexión y sin cuenta?",
        "answer": "Según el README, sí: no hace falta cuenta para la IA local y el trabajo local puede funcionar sin conexión tras la instalación. Los proveedores en línea como OpenAI, Anthropic u OpenRouter necesitan sus propias claves o un inicio de sesión, y la política de privacidad dice que los informes de uso y fallos están activados por defecto.",
        "bullets": [
          "Licencia MIT, para Windows, Mac con Apple silicon y Linux.",
          "Los informes de uso y fallos están activados por defecto y se pueden desactivar.",
          "Las apps de iOS y Android son un mando a distancia en beta, no ejecutan modelos en el teléfono."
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
        "label": "Antes de instalar Nekko Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Nekko Agent?",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones según la documentación",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y permisos",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agent es una app de escritorio gratuita y de código abierto que ejecuta modelos de IA locales y actúa como agente para chat, programación y tareas programadas."
          },
          {
            "type": "plain-terms",
            "text": "Descargas un instalador, eliges un modelo local o conectas un proveedor en línea, y la app conversa, edita archivos en las carpetas que elijas y ejecuta tareas programadas."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.12.1016 se publicó el 25 de diciembre de 2026, por lo que no hay aviso de proyecto abandonado.",
          "Licencia: MIT, según el repositorio; los nombres y logotipos del proyecto son marcas de Nekko Labs.",
          "Precio: gratis según el README y el sitio web; los proveedores en línea cobran aparte.",
          "Autor: Nekko Labs LLC, una empresa de Wyoming, según su política de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, el README, la política de privacidad y la documentación, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Nekko Agent."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Nekko Agent",
        "content": "**Revisa los ajustes de datos por defecto y el estado de la firma antes de instalar.**",
        "items": [
          "La [política de privacidad](https://nekkoagent.com/privacy) dice que los informes de uso y fallos están activados por defecto en la instalación y se pueden desactivar; desactívalos durante la instalación si no quieres que se envíen.",
          "El [README](https://github.com/nekko-labs/nekko-agent) dice que las versiones de Windows no están firmadas por ahora, mientras que el [documento de firma](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) indica que la firma Authenticode de Windows está activa desde la versión 0.10.1011 y que los paquetes de Linux no están firmados. PromptQuorum no pudo determinar qué está vigente; comprueba la firma del archivo antes de ejecutarlo.",
          "Las versiones de macOS son solo para Apple silicon, según el README. La documentación no indica RAM mínima ni GPU, así que el tamaño del modelo decide lo que tu equipo puede ejecutar.",
          "El trabajo local no necesita cuenta, pero los proveedores en línea sí: claves de API de OpenAI o Anthropic, OpenRouter, un punto de acceso compatible o un inicio de sesión de ChatGPT; las suscripciones de Claude pasan por tu propio Claude Code instalado, dice el README.",
          "El agente lee y edita archivos en las carpetas que elijas y puede conectarse a servicios como GitHub, Slack y Gmail; decide qué conectar antes de darle acceso."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no probó nada de esto."
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "¿Qué es Nekko Agent?",
        "content": [
          "**Nekko Agent es una app de escritorio, también utilizable desde una página web local, una línea de comandos y MCP, que une un servidor de modelos local integrado con un agente de IA.** El [README](https://github.com/nekko-labs/nekko-agent) dice que puede buscar y descargar modelos de Hugging Face, conectar Ollama, LM Studio o vLLM y usar proveedores en línea por chat.",
          "Además del chat, menciona programación en carpetas de proyecto con cambios revisables, un Context Inspector que muestra lo que entra en cada petición, tareas programadas, subagentes y conectores a GitHub, Linear, Slack, Discord, Gmail y Drive. El autor es Nekko Labs LLC, según su [política de privacidad](https://nekkoagent.com/privacy)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Nekko Agent se descarga gratis para Windows, Mac con Apple silicon y Linux; las apps de iOS y Android están en beta y solo controlan un ordenador que lo ejecute.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Versión 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016): instalador y ejecutable portátil"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": ".dmg o .zip para Apple silicon de la misma versión"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage o .deb de la misma versión"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; los proveedores en línea cobran aparte"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent), MIT"
          }
        ],
        "note": "Versión 0.12.1016, publicada el 25 de diciembre de 2026. Ese mismo día salió una versión preliminar 0.12.1017."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según la documentación",
        "content": [
          "**Cada punto procede del README o de la documentación; nada se probó.**"
        ],
        "items": [
          "**Modelos locales.** Un servidor de modelos integrado que busca y descarga modelos de Hugging Face, con llama.cpp como motor por defecto, además de conexiones a Ollama, LM Studio y vLLM.",
          "**Local o en línea por chat.** Claves de API de OpenAI y Anthropic, OpenRouter, puntos de acceso compatibles e inicio de sesión de ChatGPT; las suscripciones de Claude pasan por tu Claude Code instalado.",
          "**Programación con revisión.** Leer, buscar y editar en carpetas elegidas, revisar los cambios línea por línea y deshacer las ediciones de las herramientas de texto nativas.",
          "**Transparencia.** Un Context Inspector muestra archivos, instrucciones, memoria y recuento de tokens por petición, y Privacy Shield puede sustituir valores sensibles compatibles por marcadores antes de enviar el texto a un modelo en la nube.",
          "**Automatización y alcance.** Tareas programadas, subagentes, conectores, CLI y servidor MCP, y una app de teléfono en beta que se empareja con tu ordenador."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**El README dice que no hace falta cuenta para la IA local y que el trabajo local puede funcionar sin conexión tras la instalación.** La [política de privacidad](https://nekkoagent.com/privacy) dice que los informes de uso y fallos están activados por defecto durante la instalación y se pueden desactivar, y la documentación añade que el modo sin conexión no es un cortafuegos del sistema operativo.",
          "Los chats enviados a un proveedor en línea llegan a este según sus propias condiciones, y Privacy Shield solo cubre los valores que admite."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas son declaraciones del autor. PromptQuorum no inspeccionó el tráfico de red de la app."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Estado de la firma.** El README dice que las versiones de Windows no están firmadas, el documento de firma dice que la firma de Windows está activa; PromptQuorum no comprobó ninguna versión.",
          "**Afirmaciones de velocidad.** El README dice que es más rápido que Ollama con los mismos pesos, según el archivo de benchmark del propio proyecto; PromptQuorum no lo ejecutó.",
          "**Requisitos de hardware.** La documentación no indica RAM mínima ni GPU, así que PromptQuorum no puede decir qué modelos funcionan en un equipo concreto.",
          "**Apps de teléfono.** Las apps de iOS y Android se describen como un mando a distancia en beta; no se dice si algún modelo se ejecuta en el teléfono.",
          "**Conectores e inicios de sesión.** PromptQuorum no probó los conectores de GitHub, Slack o Gmail ni ningún inicio de sesión de proveedor."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / propietario",
            "Diferencia clave": "Ejecutor de modelos de escritorio con explorador de modelos; Nekko Agent añade un agente para programación y tareas programadas y es de código abierto"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / variante de Apache-2.0",
            "Diferencia clave": "App de chat local de código abierto; Nekko Agent menciona funciones de agente como subagentes y conectores"
          },
          {
            "App": "[Msty](/es/power-local-llm/msty-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "Cliente de chat para modelos locales y en línea; Nekko Agent es gratuito y de código abierto"
          }
        ],
        "note": "Consulta el precio y la licencia en la página de cada app; ninguna se probó frente a Nekko Agent."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Nekko Agent?",
            "a": "El README y el sitio web lo describen como gratuito y de código abierto con licencia MIT. Los proveedores en línea como OpenAI o Anthropic cobran aparte."
          },
          {
            "q": "¿Puedo desactivar los informes de uso y fallos?",
            "a": "Sí, según la política de privacidad: están activados por defecto durante la instalación y se pueden desactivar."
          },
          {
            "q": "¿Funciona en Mac con Intel?",
            "a": "El README solo cita macOS con Apple silicon; también hay versiones para Windows y Linux."
          },
          {
            "q": "¿Puede ejecutar modelos en mi teléfono?",
            "a": "El README describe las apps de iOS y Android como una beta para seguir chats y aprobar comandos en tu ordenador; no dice que los modelos se ejecuten en el teléfono."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Nekko Agent merece una mirada si quieres una app gratuita y de código abierto que ejecute modelos locales y además actúe como agente de programación y tareas, con proveedores en línea opcionales. Desactiva los informes de uso y fallos en la instalación si no los quieres y comprueba la firma de Windows, porque los documentos del propio proyecto discrepan. PromptQuorum no probó la velocidad, la precisión ni los conectores."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Nekko Agent](https://nekkoagent.com/) — descripción del producto, leída el 25 de diciembre de 2026.",
          "[README](https://github.com/nekko-labs/nekko-agent) — instalación, funciones y licencia, leídos el 25 de diciembre de 2026.",
          "[Política de privacidad](https://nekkoagent.com/privacy) — informes por defecto, empresa y dirección, leída el 25 de diciembre de 2026.",
          "[Documento de firma](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — estado de la firma por plataforma, leído el 25 de diciembre de 2026.",
          "[Versión 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — fecha y archivos, leídos el 25 de diciembre de 2026.",
          "[Funciones y límites](https://nekkoagent.com/docs/features) — límites documentados, leídos el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio para ejecutar modelos locales.",
          "[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat local de código abierto.",
          "[Reseña de Msty](/es/power-local-llm/msty-review) — un cliente de chat para modelos locales y en línea.",
          "[Directorio de software LLM local](/es/directory)"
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
    "title": "Nekko Agent: relatórios de uso ativados por padrão",
    "seoTitle": "Nekko Agent: relatórios de uso ativados por padrão",
    "intro": "O [Nekko Agent](https://nekkoagent.com/) é um app de desktop gratuito com licença MIT que combina um servidor de modelos local com um agente de IA para chat, programação e automação, e também pode usar provedores online se você quiser. Roda no Windows, em Macs com Apple silicon e no Linux, e é feito pela Nekko Labs LLC, nos Estados Unidos. Esta ficha se baseia no site, no README, na política de privacidade e no documento de assinatura, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Nekko Agent.",
    "metaDescription": "Nekko Agent: agente de IA gratuito e aberto com servidor de modelos local. Relatórios de uso ativados por padrão; assinatura do Windows pouco clara.",
    "twitterDescription": "Nekko Agent: app gratuito e de código aberto de agente de IA local. Relatórios de uso e falhas vêm ativados por padrão e a assinatura do Windows não está clara.",
    "audience": "Pessoas que comparam apps de desktop de IA local que também funcionam como agentes e querem saber o que é enviado por padrão, o que é assinado e quais serviços online podem ser conectados.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent review",
    "targetKeywords": [
      "nekko agent review",
      "nekko agent ia local",
      "nekko agent privacidade",
      "nekko agent telemetria",
      "nekko agent vs lm studio",
      "agente de ia local app de desktop",
      "nekko agent windows sem assinatura"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O Nekko Agent é um app de desktop gratuito com licença MIT que executa modelos locais e funciona como agente de IA, com provedores online opcionais.** **Segundo a política de privacidade, os relatórios de uso e falhas vêm ativados por padrão na instalação, com um interruptor, e o README e o documento de assinatura divergem sobre as versões do Windows serem assinadas.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Nekko Agent funciona offline e sem conta?",
        "answer": "Segundo o README, sim: não é preciso conta para a IA local e o trabalho local pode rodar offline após a instalação. Provedores online como OpenAI, Anthropic ou OpenRouter exigem suas próprias chaves ou login, e a política de privacidade diz que os relatórios de uso e falhas vêm ativados por padrão.",
        "bullets": [
          "Licença MIT, para Windows, Mac com Apple silicon e Linux.",
          "Os relatórios de uso e falhas vêm ativados por padrão e podem ser desativados.",
          "Os apps de iOS e Android são um controle remoto em beta, não executam modelos no telefone."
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
        "label": "Antes de instalar o Nekko Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Nekko Agent?",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos segundo a documentação",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e permissões",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O Nekko Agent é um app de desktop gratuito e de código aberto que executa modelos de IA locais e funciona como agente para chat, programação e tarefas agendadas."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa um instalador, escolhe um modelo local ou conecta um provedor online, e o app conversa, edita arquivos nas pastas escolhidas e executa tarefas agendadas."
          }
        ],
        "items": [
          "Manutenção: a versão 0.12.1016 foi publicada em 25 de dezembro de 2026, então não há aviso de projeto abandonado.",
          "Licença: MIT, conforme o repositório; os nomes e logotipos do projeto são marcas da Nekko Labs.",
          "Preço: grátis segundo o README e o site; os provedores online cobram à parte.",
          "Autor: Nekko Labs LLC, empresa de Wyoming, segundo a política de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no README, na política de privacidade e na documentação, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Nekko Agent."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Nekko Agent",
        "content": "**Confira as configurações de dados padrão e o status da assinatura antes de instalar.**",
        "items": [
          "A [política de privacidade](https://nekkoagent.com/privacy) diz que os relatórios de uso e falhas vêm ativados por padrão na instalação e podem ser desativados; desative-os já na instalação se não quiser que sejam enviados.",
          "O [README](https://github.com/nekko-labs/nekko-agent) diz que as versões do Windows estão sem assinatura no momento, enquanto o [documento de assinatura](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) afirma que a assinatura Authenticode do Windows está ativa desde a versão 0.10.1011 e que os pacotes do Linux não são assinados. A PromptQuorum não conseguiu determinar o que está atual; verifique a assinatura do arquivo antes de executá-lo.",
          "As versões para macOS são só para Apple silicon, segundo o README. A documentação não informa RAM mínima nem GPU, então o tamanho do modelo decide o que o seu computador consegue rodar.",
          "O trabalho local não exige conta, mas os provedores online exigem: chaves de API da OpenAI ou da Anthropic, OpenRouter, um endpoint compatível ou um login do ChatGPT; as assinaturas do Claude passam pelo seu próprio Claude Code instalado, diz o README.",
          "O agente lê e edita arquivos nas pastas que você escolher e pode se conectar a serviços como GitHub, Slack e Gmail; decida o que conectar antes de dar acesso."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não testou nada disso."
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "O que é o Nekko Agent?",
        "content": [
          "**O Nekko Agent é um app de desktop, também utilizável por uma página web local, uma linha de comando e MCP, que une um servidor de modelos local embutido a um agente de IA.** O [README](https://github.com/nekko-labs/nekko-agent) diz que ele pode buscar e baixar modelos do Hugging Face, conectar Ollama, LM Studio ou vLLM e usar provedores online por chat.",
          "Além do chat, cita programação em pastas de projeto com alterações revisáveis, um Context Inspector que mostra o que entra em cada requisição, tarefas agendadas, subagentes e conectores para GitHub, Linear, Slack, Discord, Gmail e Drive. O autor é a Nekko Labs LLC, segundo a [política de privacidade](https://nekkoagent.com/privacy)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Nekko Agent pode ser baixado de graça para Windows, Mac com Apple silicon e Linux; os apps de iOS e Android estão em beta e só controlam um computador que o execute.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Versão 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016): instalador e executável portátil"
          },
          {
            "Opção": "macOS",
            "Como obter": ".dmg ou .zip para Apple silicon da mesma versão"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage ou .deb da mesma versão"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; os provedores online cobram à parte"
          },
          {
            "Opção": "Site",
            "Como obter": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent), MIT"
          }
        ],
        "note": "Versão 0.12.1016, publicada em 25 de dezembro de 2026. Uma versão preliminar 0.12.1017 saiu no mesmo dia."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo a documentação",
        "content": [
          "**Cada ponto vem do README ou da documentação; nada foi testado.**"
        ],
        "items": [
          "**Modelos locais.** Um servidor de modelos embutido que busca e baixa modelos do Hugging Face, com llama.cpp como motor padrão, além de conexões com Ollama, LM Studio e vLLM.",
          "**Local ou online por chat.** Chaves de API da OpenAI e da Anthropic, OpenRouter, endpoints compatíveis e login do ChatGPT; as assinaturas do Claude passam pelo seu Claude Code instalado.",
          "**Programação com revisão.** Ler, buscar e editar em pastas escolhidas, revisar as alterações linha a linha e desfazer as edições das ferramentas de texto nativas.",
          "**Transparência.** Um Context Inspector mostra arquivos, instruções, memória e contagem de tokens por requisição, e o Privacy Shield pode trocar valores sensíveis compatíveis por marcadores antes de o texto ir a um modelo na nuvem.",
          "**Automação e alcance.** Tarefas agendadas, subagentes, conectores, CLI e servidor MCP, e um app de telefone em beta que se emparelha com o seu computador."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**O README diz que não é preciso conta para a IA local e que o trabalho local pode rodar offline após a instalação.** A [política de privacidade](https://nekkoagent.com/privacy) diz que os relatórios de uso e falhas vêm ativados por padrão na instalação e podem ser desativados, e a documentação acrescenta que o modo offline não é um firewall do sistema operacional.",
          "Conversas enviadas a um provedor online chegam a ele sob os termos do próprio provedor, e o Privacy Shield só cobre os valores que suporta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Estas são declarações do autor. A PromptQuorum não inspecionou o tráfego de rede do app."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Status da assinatura.** O README diz que as versões do Windows não são assinadas, o documento de assinatura diz que a assinatura do Windows está ativa; a PromptQuorum não verificou nenhuma versão.",
          "**Afirmações de velocidade.** O README diz que é mais rápido que o Ollama com os mesmos pesos, com base no arquivo de benchmark do próprio projeto; a PromptQuorum não o executou.",
          "**Requisitos de hardware.** A documentação não informa RAM mínima nem GPU, então a PromptQuorum não consegue dizer quais modelos rodam em um computador específico.",
          "**Apps de telefone.** Os apps de iOS e Android são descritos como controle remoto em beta; não se diz se algum modelo roda no telefone.",
          "**Conectores e logins.** A PromptQuorum não testou os conectores de GitHub, Slack ou Gmail nem nenhum login de provedor."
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
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / proprietário",
            "Principal diferença": "Executor de modelos de desktop com navegador de modelos; o Nekko Agent acrescenta um agente para programação e tarefas agendadas e é de código aberto"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / variante da Apache-2.0",
            "Principal diferença": "App de chat local de código aberto; o Nekko Agent cita recursos de agente como subagentes e conectores"
          },
          {
            "App": "[Msty](/pt/power-local-llm/msty-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Cliente de chat para modelos locais e online; o Nekko Agent é gratuito e de código aberto"
          }
        ],
        "note": "Confira o preço e a licença na página de cada app; nenhum foi testado em comparação com o Nekko Agent."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Nekko Agent é grátis?",
            "a": "O README e o site o descrevem como gratuito e de código aberto com licença MIT. Provedores online como OpenAI ou Anthropic cobram à parte."
          },
          {
            "q": "Posso desativar os relatórios de uso e falhas?",
            "a": "Sim, segundo a política de privacidade: vêm ativados por padrão na instalação e podem ser desativados."
          },
          {
            "q": "Roda em Macs com Intel?",
            "a": "O README cita apenas macOS com Apple silicon; também há versões para Windows e Linux."
          },
          {
            "q": "Ele executa modelos no meu telefone?",
            "a": "O README descreve os apps de iOS e Android como uma beta para acompanhar conversas e aprovar comandos no seu computador; não diz que modelos rodam no telefone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Nekko Agent vale uma olhada se você quer um app gratuito e de código aberto que execute modelos locais e também funcione como agente de programação e tarefas, com provedores online opcionais. Desative os relatórios de uso e falhas na instalação se não os quiser e confira a assinatura do Windows, pois os documentos do próprio projeto divergem. A PromptQuorum não testou velocidade, precisão nem os conectores."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Nekko Agent](https://nekkoagent.com/) — descrição do produto, lida em 25 de dezembro de 2026.",
          "[README](https://github.com/nekko-labs/nekko-agent) — instalação, recursos e licença, lidos em 25 de dezembro de 2026.",
          "[Política de privacidade](https://nekkoagent.com/privacy) — relatórios padrão, empresa e endereço, lida em 25 de dezembro de 2026.",
          "[Documento de assinatura](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — status da assinatura por plataforma, lido em 25 de dezembro de 2026.",
          "[Versão 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — data e arquivos, lidos em 25 de dezembro de 2026.",
          "[Recursos e limites](https://nekkoagent.com/docs/features) — limites documentados, lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de desktop para executar modelos locais.",
          "[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat local de código aberto.",
          "[Análise do Msty](/pt/power-local-llm/msty-review) — um cliente de chat para modelos locais e online.",
          "[Diretório de software LLM local](/pt/directory)"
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
    "title": "Nekko Agent：利用状況レポートは初期設定でオン",
    "seoTitle": "Nekko Agent：利用状況レポートは初期設定でオン",
    "intro": "[Nekko Agent](https://nekkoagent.com/)は、ローカルのモデルサーバーとAIエージェントを組み合わせた、MITライセンスの無料デスクトップアプリです。チャット、コーディング、自動化に使え、希望すればオンラインのプロバイダーも利用できます。Windows、Apple siliconのMac、Linuxで動き、開発元は米国のNekko Labs LLCです。本記事は2026年12月25日に確認した公式サイト、README、プライバシーポリシー、署名に関する文書に基づいており、PromptQuorumはNekko Agentをインストールも検証もしていません。",
    "metaDescription": "Nekko Agentはローカルモデルサーバー内蔵の無料オープンソースのAIエージェント。利用状況レポートは初期設定でオン、Windowsの署名状況は不明です。",
    "twitterDescription": "Nekko Agent：無料のオープンソースのローカルAIエージェント。利用状況とクラッシュのレポートは初期設定でオンで、Windowsの署名状況は不明です。",
    "audience": "エージェント機能も備えたローカルAIデスクトップアプリを比べ、初期設定で何が送信されるか、何が署名済みか、どのオンラインサービスにつなげるかを知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent レビュー",
    "targetKeywords": [
      "nekko agent レビュー",
      "nekko agent ローカルAI",
      "nekko agent プライバシー",
      "nekko agent テレメトリー",
      "nekko agent lm studio 比較",
      "ローカルAI エージェント デスクトップ",
      "nekko agent windows 未署名"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agentは、ローカルモデルを動かしAIエージェントとして働く、MITライセンスの無料デスクトップアプリで、オンラインのプロバイダーも任意で使えます。** **プライバシーポリシーによると利用状況とクラッシュのレポートはセットアップ時に初期設定でオンになっており（オフにできます）、Windows版が署名済みかについてREADMEと署名文書の記載が食い違っています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Nekko Agentはオフラインやアカウントなしで使えますか？",
        "answer": "READMEによると使えます。ローカルAIにアカウントは不要で、セットアップ後はローカルの作業をオフラインで実行できるとしています。OpenAI、Anthropic、OpenRouterなどのオンラインプロバイダーには各自のキーやサインインが必要で、プライバシーポリシーは利用状況とクラッシュのレポートが初期設定でオンだと述べています。",
        "bullets": [
          "MITライセンス。Windows、Apple siliconのMac、Linux対応。",
          "利用状況とクラッシュのレポートは初期設定でオンですが、オフにできます。",
          "iOSとAndroidのアプリはベータ版のリモコンで、スマホ上でモデルを動かすものではありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Nekko Agentを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Nekko Agentとは",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "公式ドキュメントに記載の機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと権限",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agentは、ローカルのAIモデルを動かし、チャット、コーディング、定期タスクのエージェントとして働く無料のオープンソースのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "インストーラーをダウンロードし、ローカルモデルを選ぶかオンラインのプロバイダーをつなぐと、アプリが会話し、指定したフォルダのファイルを編集し、スケジュールに沿ってタスクを実行します。"
          }
        ],
        "items": [
          "保守状況：バージョン0.12.1016が2026年12月25日に公開されており、更新停止の警告は該当しません。",
          "ライセンス：リポジトリによるとMIT。プロジェクトの名称とロゴはNekko Labsの商標です。",
          "価格：READMEと公式サイトでは無料。オンラインのプロバイダーは別料金です。",
          "開発元：プライバシーポリシーによると、米国ワイオミング州の企業Nekko Labs LLCです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式サイト、README、プライバシーポリシー、ドキュメントに基づきます。PromptQuorumはNekko Agentをインストール・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nekko Agentを導入する前に",
        "content": "**インストールの前に、初期設定のデータ送信と署名の状況を確認してください。**",
        "items": [
          "[プライバシーポリシー](https://nekkoagent.com/privacy)によると、利用状況とクラッシュのレポートはセットアップ時に初期設定でオンで、オフにできます。送信したくない場合はセットアップ中にオフにしてください。",
          "[README](https://github.com/nekko-labs/nekko-agent)は現在Windows版は未署名としていますが、[署名の文書](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md)はバージョン0.10.1011からWindowsのAuthenticode署名が有効で、Linuxのパッケージは未署名だとしています。どちらが最新かPromptQuorumは確認できなかったため、実行前にファイルの署名を確認してください。",
          "READMEによるとmacOS版はApple siliconのみです。ドキュメントには最小RAMやGPUの記載がなく、動かせるモデルの大きさはお使いのコンピューターしだいです。",
          "ローカルの作業にアカウントは不要ですが、オンラインのプロバイダーには必要です。OpenAIやAnthropicのAPIキー、OpenRouter、互換エンドポイント、ChatGPTのサインインなどがあり、Claudeのサブスクリプションは自分でインストールしたClaude Code経由で動くとREADMEは述べています。",
          "エージェントは選んだフォルダのファイルを読み書きし、GitHub、Slack、Gmailなどのサービスにもつなげられます。アクセスを与える前に、何をつなぐか決めておいてください。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはこれらを検証していません。"
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "Nekko Agentとは",
        "content": [
          "**Nekko Agentは、内蔵のローカルモデルサーバーとAIエージェントを組み合わせたデスクトップアプリで、ローカルのWebページ、コマンドライン、MCPからも使えます。** [README](https://github.com/nekko-labs/nekko-agent)によると、Hugging Faceからモデルを検索・ダウンロードし、Ollama、LM Studio、vLLMに接続し、チャットごとにオンラインのプロバイダーを使えます。",
          "チャット以外にも、確認できる編集を伴うプロジェクトフォルダでのコーディング、各リクエストに入る内容を示すContext Inspector、定期タスク、サブエージェント、GitHub・Linear・Slack・Discord・Gmail・Driveへのコネクターが挙げられています。開発元は、[プライバシーポリシー](https://nekkoagent.com/privacy)によるとNekko Labs LLCです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Nekko AgentはWindows、Apple siliconのMac、Linux向けに無料でダウンロードできます。iOSとAndroidのアプリはベータ版で、動作中のコンピューターを操作するだけです。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手先": "[リリース0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016)：インストーラーとポータブル実行ファイル"
          },
          {
            "項目": "macOS",
            "入手先": "同じリリースのApple silicon用.dmgまたは.zip"
          },
          {
            "項目": "Linux",
            "入手先": "同じリリースのAppImageまたは.deb"
          },
          {
            "項目": "価格",
            "入手先": "無料。オンラインのプロバイダーは別料金"
          },
          {
            "項目": "公式サイト",
            "入手先": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent)、MIT"
          }
        ],
        "note": "バージョン0.12.1016、2026年12月25日公開。同日にプレリリース0.12.1017も公開されました。"
      },
      "features": {
        "id": "key-features",
        "title": "公式ドキュメントに記載の機能",
        "content": [
          "**各項目はREADMEまたはドキュメントの記載に基づきます。検証はしていません。**"
        ],
        "items": [
          "**ローカルモデル。** Hugging Faceからモデルを検索・ダウンロードする内蔵モデルサーバー。既定のエンジンはllama.cppで、Ollama、LM Studio、vLLMにも接続できます。",
          "**チャットごとにローカルかオンラインか。** OpenAIとAnthropicのAPIキー、OpenRouter、互換エンドポイント、ChatGPTのサインイン。Claudeのサブスクリプションはインストール済みのClaude Code経由です。",
          "**確認しながらコーディング。** 指定フォルダの読み取り、検索、編集、変更の行単位の確認、ネイティブのテキストツールによる編集の取り消し。",
          "**透明性。** Context Inspectorがリクエストごとのファイル、指示、メモリ、トークン数を示し、Privacy Shieldは対応する機密値をクラウドモデルへ送る前にプレースホルダーに置き換えられます。",
          "**自動化と連携。** 定期タスク、サブエージェント、コネクター、CLIとMCPサーバー、コンピューターとペアリングするベータ版のスマホアプリ。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**READMEによると、ローカルAIにアカウントは不要で、セットアップ後はローカルの作業をオフラインで実行できます。** [プライバシーポリシー](https://nekkoagent.com/privacy)は利用状況とクラッシュのレポートがセットアップ時に初期設定でオンでオフにできると述べ、ドキュメントはオフラインモードがOSのファイアウォールではないと補足しています。",
          "オンラインのプロバイダーに送ったチャットは、そのプロバイダー自身の規約のもとで届き、Privacy Shieldが対象とするのは対応している値だけです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上は開発元の説明です。PromptQuorumはアプリの通信を調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**署名の状況。** READMEはWindows版を未署名とし、署名の文書はWindowsの署名が有効としています。PromptQuorumはビルドを確認していません。",
          "**速度の主張。** READMEは同じ重みでOllamaより速いとしており、根拠はプロジェクト自身のベンチマークファイルです。PromptQuorumは実行していません。",
          "**必要なハードウェア。** ドキュメントに最小RAMやGPUの記載がなく、特定のコンピューターで動くモデルをPromptQuorumは示せません。",
          "**スマホアプリ。** iOSとAndroidのアプリはベータ版のリモコンと説明されており、スマホ上でモデルが動くかは記載がありません。",
          "**コネクターとサインイン。** GitHub、Slack、Gmailのコネクターや各プロバイダーのサインインはPromptQuorumでは試していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / 独自ライセンス",
            "主な違い": "モデルブラウザ付きのデスクトップ向けモデル実行アプリ。Nekko Agentはコーディングと定期タスクのエージェントを加え、オープンソース"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / Apache-2.0系",
            "主な違い": "オープンソースのローカルチャットアプリ。Nekko Agentはサブエージェントやコネクターなどのエージェント機能を挙げる"
          },
          {
            "アプリ": "[Msty](/ja/power-local-llm/msty-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / ソース非公開",
            "主な違い": "ローカルとオンラインのモデル向けチャットクライアント。Nekko Agentは無料でオープンソース"
          }
        ],
        "note": "価格とライセンスは各アプリのページで確認してください。Nekko Agentとの比較検証は行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Nekko Agentは無料ですか？",
            "a": "READMEと公式サイトは、MITライセンスの無料のオープンソースとしています。OpenAIやAnthropicなどのオンラインのプロバイダーは別料金です。"
          },
          {
            "q": "利用状況とクラッシュのレポートはオフにできますか？",
            "a": "プライバシーポリシーによると、できます。セットアップ時に初期設定でオンですが、オフにできます。"
          },
          {
            "q": "Intel搭載のMacで動きますか？",
            "a": "READMEに記載があるのはApple siliconのmacOSのみです。WindowsとLinux向けのビルドもあります。"
          },
          {
            "q": "スマホでモデルを動かせますか？",
            "a": "READMEはiOSとAndroidのアプリを、会話の確認とコンピューター上のコマンド承認のためのベータ版としており、スマホ上でモデルが動くとは書いていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "ローカルモデルを動かし、コーディングとタスクのエージェントとしても働く、無料のオープンソースアプリを探していて、オンラインのプロバイダーを任意で使いたい方は、Nekko Agentを見る価値があります。不要なら利用状況とクラッシュのレポートをセットアップ時にオフにし、プロジェクト自身の文書が食い違っているため、Windows版の署名も確認してください。PromptQuorumは速度、精度、コネクターを検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Nekko Agentの公式サイト](https://nekkoagent.com/) — 製品説明。2026年12月25日に確認。",
          "[README](https://github.com/nekko-labs/nekko-agent) — 導入、機能、ライセンス。2026年12月25日に確認。",
          "[プライバシーポリシー](https://nekkoagent.com/privacy) — 初期設定のレポート、会社、住所。2026年12月25日に確認。",
          "[署名の文書](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — プラットフォームごとの署名状況。2026年12月25日に確認。",
          "[リリース0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — 公開日とファイル。2026年12月25日に確認。",
          "[機能と制限](https://nekkoagent.com/docs/features) — 文書化された制限。2026年12月25日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LM Studioの解説](/ja/power-local-llm/lm-studio-review) — ローカルモデルを動かすデスクトップアプリ。",
          "[Janの解説](/ja/power-local-llm/jan-review) — オープンソースのローカルチャットアプリ。",
          "[Mstyの解説](/ja/power-local-llm/msty-review) — ローカルとオンラインのモデル向けチャットクライアント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    "title": "Nekko Agent：使用报告默认开启，Windows签名存疑",
    "seoTitle": "Nekko Agent：使用报告默认开启，Windows签名存疑",
    "intro": "[Nekko Agent](https://nekkoagent.com/)是一款采用 MIT 许可证的免费桌面应用，把本地模型服务器和 AI 智能体结合起来，可用于聊天、编程和自动化，需要时也可以使用在线服务商。它支持 Windows、Apple silicon 的 Mac 和 Linux，开发方是美国的 Nekko Labs LLC。本文基于 2026 年 12 月 25 日查阅的官网、README、隐私政策和签名文档；PromptQuorum 没有安装或测试过 Nekko Agent。",
    "metaDescription": "Nekko Agent：内置本地模型服务器的免费开源桌面 AI 智能体。使用与崩溃报告默认开启，Windows 版是否签名说法不一，安装前请先核对。",
    "twitterDescription": "Nekko Agent：免费开源的本地 AI 智能体应用。使用与崩溃报告在安装时默认开启，Windows 版是否签名说法不一。",
    "audience": "正在比较兼具智能体功能的本地 AI 桌面应用的人，想了解默认会发送什么、哪些已签名，以及可以连接哪些在线服务。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent 评测",
    "targetKeywords": [
      "nekko agent 评测",
      "nekko agent 本地 AI",
      "nekko agent 隐私",
      "nekko agent 遥测",
      "nekko agent 对比 lm studio",
      "本地 AI 智能体 桌面应用",
      "nekko agent windows 未签名"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agent 是一款采用 MIT 许可证的免费桌面应用，运行本地模型并作为 AI 智能体工作，可选用在线服务商。** **隐私政策称使用与崩溃报告在安装时默认开启（可关闭），而 README 与签名文档对 Windows 版是否已签名说法不一。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Nekko Agent 能离线、不用账户使用吗？",
        "answer": "据 README，可以：本地 AI 不需要账户，安装后本地工作可以离线运行。OpenAI、Anthropic、OpenRouter 等在线服务商需要各自的密钥或登录，隐私政策称使用与崩溃报告默认开启。",
        "bullets": [
          "MIT 许可证，支持 Windows、Apple silicon 的 Mac 和 Linux。",
          "使用与崩溃报告默认开启，可以关闭。",
          "iOS 和 Android 应用是测试版遥控器，不在手机上运行模型。"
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
        "label": "安装 Nekko Agent 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Nekko Agent 是什么？",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "官方文档列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流与权限",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agent 是一款免费的开源桌面应用，运行本地 AI 模型，并作为智能体用于聊天、编程和定时任务。"
          },
          {
            "type": "plain-terms",
            "text": "你下载安装程序，选择本地模型或连接在线服务商，应用就能聊天、编辑你指定文件夹里的文件，并按计划运行任务。"
          }
        ],
        "items": [
          "维护状况：0.12.1016 版于 2026 年 12 月 25 日发布，因此不触发停更警告。",
          "许可证：据仓库为 MIT；项目的名称和徽标是 Nekko Labs 的商标。",
          "价格：据 README 和官网免费；在线服务商另行收费。",
          "开发方：据隐私政策，是怀俄明州公司 Nekko Labs LLC。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "基于 2026 年 12 月 25 日查阅的官网、README、隐私政策和文档。PromptQuorum 没有安装、运行或测量过 Nekko Agent。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Nekko Agent 之前",
        "content": "**安装前请先确认默认的数据设置和签名状态。**",
        "items": [
          "[隐私政策](https://nekkoagent.com/privacy)称使用与崩溃报告在安装时默认开启，可以关闭；如不想发送，请在安装过程中关闭。",
          "[README](https://github.com/nekko-labs/nekko-agent) 称 Windows 版目前未签名，而[签名文档](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md)称 Windows 的 Authenticode 签名自 0.10.1011 版起已启用，Linux 软件包未签名。PromptQuorum 无法确定哪一方是最新的；运行前请自行核对文件签名。",
          "据 README，macOS 版仅支持 Apple silicon。文档没有给出最低内存或 GPU 要求，能运行多大的模型取决于你的电脑。",
          "本地工作不需要账户，在线服务商则需要：OpenAI 或 Anthropic 的 API 密钥、OpenRouter、兼容端点或 ChatGPT 登录；README 称 Claude 订阅通过你自己安装的 Claude Code 运行。",
          "智能体会读取并编辑你选定文件夹中的文件，还能连接 GitHub、Slack、Gmail 等服务；授权之前请先想好要连接什么。"
        ],
        "note": "2026 年 12 月 25 日查阅；PromptQuorum 没有测试其中任何内容。"
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "Nekko Agent 是什么？",
        "content": [
          "**Nekko Agent 是一款桌面应用，也可通过本地网页、命令行和 MCP 使用，把内置的本地模型服务器与 AI 智能体结合起来。** [README](https://github.com/nekko-labs/nekko-agent) 称它可以从 Hugging Face 搜索并下载模型，连接 Ollama、LM Studio 或 vLLM，并按聊天使用在线服务商。",
          "除聊天外，文档还列出：在项目文件夹中编程并可逐项审阅修改、显示每次请求内容的 Context Inspector、定时任务、子智能体，以及连接 GitHub、Linear、Slack、Discord、Gmail 和 Drive 的连接器。据其[隐私政策](https://nekkoagent.com/privacy)，开发方是 Nekko Labs LLC。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Nekko Agent 可免费下载，支持 Windows、Apple silicon 的 Mac 和 Linux；iOS 和 Android 应用处于测试阶段，只能控制运行它的电脑。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取途径": "[0.12.1016 版](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016)：安装程序和便携可执行文件"
          },
          {
            "项目": "macOS",
            "获取途径": "同一版本中适用于 Apple silicon 的 .dmg 或 .zip"
          },
          {
            "项目": "Linux",
            "获取途径": "同一版本中的 AppImage 或 .deb"
          },
          {
            "项目": "价格",
            "获取途径": "免费；在线服务商另行收费"
          },
          {
            "项目": "官网",
            "获取途径": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "项目": "源代码",
            "获取途径": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent)，MIT"
          }
        ],
        "note": "版本 0.12.1016，2026 年 12 月 25 日发布。同一天还发布了预发布版 0.12.1017。"
      },
      "features": {
        "id": "key-features",
        "title": "官方文档列出的功能",
        "content": [
          "**每一项都来自 README 或文档；均未测试。**"
        ],
        "items": [
          "**本地模型。** 内置模型服务器可从 Hugging Face 搜索并下载模型，默认引擎是 llama.cpp，还能连接 Ollama、LM Studio 和 vLLM。",
          "**每次聊天可选本地或在线。** OpenAI 和 Anthropic 的 API 密钥、OpenRouter、兼容端点和 ChatGPT 登录；Claude 订阅通过你已安装的 Claude Code 运行。",
          "**可审阅的编程。** 在选定文件夹中读取、搜索和编辑，逐行检查修改，并撤销原生文本工具的编辑。",
          "**透明度。** Context Inspector 显示每次请求的文件、指令、记忆和 token 数，Privacy Shield 可在文本发往云端模型前，把支持的敏感值替换为占位符。",
          "**自动化与延伸。** 定时任务、子智能体、连接器、CLI 和 MCP 服务器，以及可与电脑配对的测试版手机应用。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**README 称本地 AI 不需要账户，安装后本地工作可以离线运行。** [隐私政策](https://nekkoagent.com/privacy)称使用与崩溃报告在安装时默认开启，可以关闭；文档补充说，离线模式不是操作系统防火墙。",
          "发往在线服务商的聊天会按该服务商自己的条款送达，Privacy Shield 只覆盖它所支持的值。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发方的说法。PromptQuorum 没有检查该应用的网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**签名状态。** README 称 Windows 版未签名，签名文档称 Windows 签名已启用；PromptQuorum 没有核对任何构建。",
          "**速度说法。** README 称在相同权重下比 Ollama 更快，依据是项目自己的基准文件；PromptQuorum 没有运行过。",
          "**硬件要求。** 文档没有给出最低内存或 GPU，PromptQuorum 无法说明某台电脑能运行哪些模型。",
          "**手机应用。** iOS 和 Android 应用被描述为测试版遥控器；是否能在手机上运行模型没有说明。",
          "**连接器与登录。** PromptQuorum 没有测试 GitHub、Slack、Gmail 连接器或任何服务商登录。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / 专有",
            "主要区别": "带模型浏览器的桌面模型运行器；Nekko Agent 增加了用于编程和定时任务的智能体，并且开源"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0 变体",
            "主要区别": "开源本地聊天应用；Nekko Agent 列出子智能体和连接器等智能体功能"
          },
          {
            "应用": "[Msty](/zh/power-local-llm/msty-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "面向本地和在线模型的聊天客户端；Nekko Agent 免费且开源"
          }
        ],
        "note": "请在各应用自己的页面确认价格和许可证；均未与 Nekko Agent 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Nekko Agent 免费吗？",
            "a": "README 和官网称它是采用 MIT 许可证的免费开源软件。OpenAI、Anthropic 等在线服务商另行收费。"
          },
          {
            "q": "可以关闭使用与崩溃报告吗？",
            "a": "据隐私政策可以：它们在安装时默认开启，可以关闭。"
          },
          {
            "q": "能在 Intel 的 Mac 上运行吗？",
            "a": "README 只列出 Apple silicon 的 macOS；同时也提供 Windows 和 Linux 版本。"
          },
          {
            "q": "它能在我的手机上运行模型吗？",
            "a": "README 把 iOS 和 Android 应用描述为测试版，用于查看聊天并在电脑上批准命令；没有说模型在手机上运行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想要一个免费开源、既能运行本地模型又能充当编程和任务智能体的应用，并可选用在线服务商，Nekko Agent 值得一看。不想发送使用与崩溃报告的话，请在安装时关闭，并核对 Windows 版的签名，因为项目自己的文档说法不一。PromptQuorum 没有测试速度、准确度或连接器。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Nekko Agent 官网](https://nekkoagent.com/) — 产品介绍，2026 年 12 月 25 日查阅。",
          "[README](https://github.com/nekko-labs/nekko-agent) — 安装、功能和许可证，2026 年 12 月 25 日查阅。",
          "[隐私政策](https://nekkoagent.com/privacy) — 默认报告、公司和地址，2026 年 12 月 25 日查阅。",
          "[签名文档](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — 各平台的签名状态，2026 年 12 月 25 日查阅。",
          "[0.12.1016 版](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — 发布日期和文件，2026 年 12 月 25 日查阅。",
          "[功能与限制](https://nekkoagent.com/docs/features) — 文档列出的限制，2026 年 12 月 25 日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 用于运行本地模型的桌面应用。",
          "[Jan 评测](/zh/power-local-llm/jan-review) — 开源本地聊天应用。",
          "[Msty 评测](/zh/power-local-llm/msty-review) — 面向本地和在线模型的聊天客户端。",
          "[本地 LLM 软件目录](/zh/directory)"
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
    "title": "Nekko Agent: تقارير الاستخدام مفعّلة افتراضيًا عند الإعداد",
    "seoTitle": "Nekko Agent: تقارير الاستخدام مفعّلة افتراضيًا عند الإعداد",
    "intro": "[Nekko Agent](https://nekkoagent.com/) تطبيق سطح مكتب مجاني برخصة MIT يجمع بين خادم نماذج محلي ووكيل ذكاء اصطناعي للمحادثة والبرمجة والأتمتة، ويمكنه أيضًا استخدام مزوّدين عبر الإنترنت إن اخترت ذلك. يعمل على ويندوز وعلى أجهزة ماك بمعالج Apple silicon وعلى لينكس، وتصنعه شركة Nekko Labs LLC في الولايات المتحدة. تعتمد هذه المراجعة على الموقع وملف README وسياسة الخصوصية ووثيقة التوقيع، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Nekko Agent ولم تختبره.",
    "metaDescription": "مراجعة Nekko Agent: وكيل ذكاء اصطناعي مجاني ومفتوح المصدر لسطح المكتب بخادم نماذج محلي. تقارير الاستخدام مفعّلة افتراضيًا وتوقيع ويندوز غير واضح.",
    "twitterDescription": "مراجعة Nekko Agent: تطبيق وكيل ذكاء اصطناعي محلي مجاني ومفتوح المصدر. تقارير الاستخدام والأعطال مفعّلة افتراضيًا عند الإعداد وتوقيع ويندوز غير واضح.",
    "audience": "أشخاص يقارنون تطبيقات الذكاء الاصطناعي المحلي لسطح المكتب التي تعمل أيضًا كوكلاء، ويريدون معرفة ما يُرسَل افتراضيًا وما هو موقّع وأي خدمات عبر الإنترنت يمكن ربطها.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة nekko agent",
    "targetKeywords": [
      "مراجعة nekko agent",
      "nekko agent ذكاء اصطناعي محلي",
      "nekko agent الخصوصية",
      "nekko agent القياس عن بعد",
      "nekko agent مقابل lm studio",
      "وكيل ذكاء اصطناعي محلي لسطح المكتب",
      "nekko agent ويندوز غير موقع"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agent تطبيق سطح مكتب مجاني برخصة MIT يشغّل نماذج محلية ويعمل وكيلًا للذكاء الاصطناعي، مع مزوّدين عبر الإنترنت اختياريين.** **تقول سياسة الخصوصية إن تقارير الاستخدام والأعطال مفعّلة افتراضيًا عند الإعداد مع مفتاح لإيقافها، ويختلف README ووثيقة التوقيع حول ما إذا كانت إصدارات ويندوز موقّعة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Nekko Agent دون إنترنت ودون حساب؟",
        "answer": "بحسب README نعم: لا حاجة إلى حساب للذكاء الاصطناعي المحلي، ويمكن للعمل المحلي أن يجري دون اتصال بعد الإعداد. أما المزوّدون عبر الإنترنت مثل OpenAI وAnthropic وOpenRouter فيحتاجون إلى مفاتيحهم أو تسجيل دخول، وتقول سياسة الخصوصية إن تقارير الاستخدام والأعطال مفعّلة افتراضيًا.",
        "bullets": [
          "رخصة MIT لويندوز وماك بمعالج Apple silicon ولينكس.",
          "تقارير الاستخدام والأعطال مفعّلة افتراضيًا ويمكن إيقافها.",
          "تطبيقا iOS وأندرويد جهاز تحكم تجريبي عن بُعد ولا يشغّلان النماذج على الهاتف."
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
        "label": "قبل تثبيت Nekko Agent",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Nekko Agent؟",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات بحسب توثيق المشروع",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والأذونات",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agent تطبيق سطح مكتب مجاني ومفتوح المصدر يشغّل نماذج ذكاء اصطناعي محلية ويعمل وكيلًا للمحادثة والبرمجة والمهام المجدولة."
          },
          {
            "type": "plain-terms",
            "text": "تنزّل مثبّتًا، وتختار نموذجًا محليًا أو تربط مزوّدًا عبر الإنترنت، فيحادثك التطبيق ويعدّل الملفات في المجلدات التي تحددها وينفذ المهام وفق جدول."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.12.1016 في 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الرخصة: MIT بحسب المستودع؛ أسماء المشروع وشعاراته علامات تجارية لشركة Nekko Labs.",
          "السعر: مجاني بحسب README والموقع؛ ويحاسب المزوّدون عبر الإنترنت بشكل منفصل.",
          "المطوّر: شركة Nekko Labs LLC من ولاية وايومنغ بحسب سياسة الخصوصية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "اعتمادًا على الموقع وREADME وسياسة الخصوصية والوثائق، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Nekko Agent ولم تشغّله ولم تقِسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Nekko Agent",
        "content": "**تحقق من إعدادات البيانات الافتراضية وحالة التوقيع قبل التثبيت.**",
        "items": [
          "تقول [سياسة الخصوصية](https://nekkoagent.com/privacy) إن تقارير الاستخدام والأعطال مفعّلة افتراضيًا عند الإعداد ويمكن إيقافها؛ أوقفها أثناء الإعداد إن لم ترد إرسالها.",
          "يقول [README](https://github.com/nekko-labs/nekko-agent) إن إصدارات ويندوز غير موقّعة حاليًا، بينما تقول [وثيقة التوقيع](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) إن توقيع Authenticode لويندوز يعمل منذ الإصدار 0.10.1011 وإن حزم لينكس غير موقّعة. لم تتمكن PromptQuorum من تحديد أيهما الحالي؛ تحقق من توقيع الملف قبل تشغيله.",
          "إصدارات macOS لمعالجات Apple silicon فقط بحسب README. ولا تذكر الوثائق حدًا أدنى للذاكرة ولا وحدة رسومات، فحجم النموذج هو ما يحدد ما يستطيع جهازك تشغيله.",
          "العمل المحلي لا يحتاج إلى حساب، أما المزوّدون عبر الإنترنت فيحتاجون: مفاتيح API لـ OpenAI أو Anthropic أو OpenRouter أو نقطة وصول متوافقة أو تسجيل دخول ChatGPT؛ ويقول README إن اشتراكات Claude تمر عبر Claude Code المثبّت لديك.",
          "يقرأ الوكيل الملفات ويعدّلها في المجلدات التي تختارها ويمكنه الاتصال بخدمات مثل GitHub وSlack وGmail؛ فقرّر ما ستربطه قبل منحه الوصول."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تختبر PromptQuorum شيئًا من ذلك."
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "ما هو Nekko Agent؟",
        "content": [
          "**Nekko Agent تطبيق سطح مكتب، يمكن استخدامه أيضًا من صفحة ويب محلية وسطر أوامر وMCP، يجمع بين خادم نماذج محلي مدمج ووكيل ذكاء اصطناعي.** يقول [README](https://github.com/nekko-labs/nekko-agent) إنه يستطيع البحث عن النماذج وتنزيلها من Hugging Face، وربط Ollama أو LM Studio أو vLLM، واستخدام مزوّدين عبر الإنترنت في كل محادثة.",
          "وإلى جانب المحادثة يذكر البرمجة في مجلدات المشاريع مع تعديلات قابلة للمراجعة، وأداة Context Inspector التي تعرض ما يدخل في كل طلب، ومهامًّا مجدولة ووكلاء فرعيين وموصّلات إلى GitHub وLinear وSlack وDiscord وGmail وDrive. والمطوّر هو Nekko Labs LLC بحسب [سياسة الخصوصية](https://nekkoagent.com/privacy)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يمكن تنزيل Nekko Agent مجانًا لويندوز وماك بمعالج Apple silicon ولينكس؛ وتطبيقا iOS وأندرويد تجريبيان ويتحكمان فقط في حاسوب يشغّله.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "ويندوز",
            "طريقة الحصول": "[الإصدار 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016): مثبّت وملف تنفيذي محمول"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "ملف dmg أو zip لمعالجات Apple silicon من الإصدار نفسه"
          },
          {
            "الخيار": "لينكس",
            "طريقة الحصول": "AppImage أو deb من الإصدار نفسه"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني؛ ويحاسب المزوّدون عبر الإنترنت بشكل منفصل"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent)، MIT"
          }
        ],
        "note": "الإصدار 0.12.1016 صدر في 25 ديسمبر 2026. وصدر إصدار تمهيدي 0.12.1017 في اليوم نفسه."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب توثيق المشروع",
        "content": [
          "**كل نقطة مأخوذة من README أو الوثائق؛ ولم يُختبر شيء منها.**"
        ],
        "items": [
          "**النماذج المحلية.** خادم نماذج مدمج يبحث عن النماذج وينزّلها من Hugging Face، والمحرك الافتراضي llama.cpp، مع اتصال بـ Ollama وLM Studio وvLLM.",
          "**محلي أو عبر الإنترنت لكل محادثة.** مفاتيح API لـ OpenAI وAnthropic وOpenRouter ونقاط وصول متوافقة وتسجيل دخول ChatGPT؛ واشتراكات Claude تمر عبر Claude Code المثبّت لديك.",
          "**برمجة مع مراجعة.** قراءة وبحث وتعديل في مجلدات مختارة، ومراجعة التغييرات سطرًا بسطر، والتراجع عن تعديلات أدوات النص الأصلية.",
          "**الشفافية.** تعرض Context Inspector الملفات والتعليمات والذاكرة وعدد الرموز لكل طلب، ويمكن لـ Privacy Shield استبدال القيم الحساسة المدعومة بعناصر نائبة قبل إرسال النص إلى نموذج سحابي.",
          "**الأتمتة والامتداد.** مهام مجدولة ووكلاء فرعيون وموصّلات وCLI وخادم MCP وتطبيق هاتف تجريبي يقترن بحاسوبك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**يقول README إنه لا حاجة إلى حساب للذكاء الاصطناعي المحلي وإن العمل المحلي يمكن أن يجري دون اتصال بعد الإعداد.** وتقول [سياسة الخصوصية](https://nekkoagent.com/privacy) إن تقارير الاستخدام والأعطال مفعّلة افتراضيًا عند الإعداد ويمكن إيقافها، وتضيف الوثائق أن وضع عدم الاتصال ليس جدار حماية لنظام التشغيل.",
          "المحادثات المرسلة إلى مزوّد عبر الإنترنت تصل إليه وفق شروطه هو، ولا يغطي Privacy Shield إلا القيم التي يدعمها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم تفحص PromptQuorum حركة الشبكة للتطبيق."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**حالة التوقيع.** يقول README إن إصدارات ويندوز غير موقّعة وتقول وثيقة التوقيع إن توقيع ويندوز يعمل؛ ولم تتحقق PromptQuorum من أي إصدار.",
          "**ادعاءات السرعة.** يقول README إنه أسرع من Ollama بالأوزان نفسها استنادًا إلى ملف اختبار الأداء الخاص بالمشروع؛ ولم تشغّله PromptQuorum.",
          "**متطلبات العتاد.** لا تذكر الوثائق حدًا أدنى للذاكرة ولا وحدة رسومات، فلا تستطيع PromptQuorum تحديد النماذج التي تعمل على جهاز بعينه.",
          "**تطبيقات الهاتف.** يُوصف تطبيقا iOS وأندرويد بأنهما جهاز تحكم تجريبي عن بُعد؛ ولا يُذكر ما إذا كان أي نموذج يعمل على الهاتف.",
          "**الموصّلات وتسجيلات الدخول.** لم تختبر PromptQuorum موصّلات GitHub وSlack وGmail ولا أي تسجيل دخول لمزوّد."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "ماك وويندوز ولينكس",
            "السعر / الرخصة": "مجاني / مملوك",
            "الفرق الرئيسي": "مشغّل نماذج لسطح المكتب بمتصفح نماذج؛ ويضيف Nekko Agent وكيلًا للبرمجة والمهام المجدولة وهو مفتوح المصدر"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "ماك وويندوز ولينكس",
            "السعر / الرخصة": "مجاني / صيغة من Apache-2.0",
            "الفرق الرئيسي": "تطبيق محادثة محلي مفتوح المصدر؛ ويذكر Nekko Agent ميزات وكيل مثل الوكلاء الفرعيين والموصّلات"
          },
          {
            "التطبيق": "[Msty](/ar/power-local-llm/msty-review)",
            "المنصات": "ماك وويندوز ولينكس",
            "السعر / الرخصة": "مجاني جزئيًا / مغلق المصدر",
            "الفرق الرئيسي": "عميل محادثة للنماذج المحلية وعبر الإنترنت؛ أما Nekko Agent فمجاني ومفتوح المصدر"
          }
        ],
        "note": "تحقق من السعر والرخصة في صفحة كل تطبيق؛ ولم يُختبر أي منها مقابل Nekko Agent."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Nekko Agent مجاني؟",
            "a": "يصفه README والموقع بأنه مجاني ومفتوح المصدر برخصة MIT. ويحاسب المزوّدون عبر الإنترنت مثل OpenAI وAnthropic بشكل منفصل."
          },
          {
            "q": "هل أستطيع إيقاف تقارير الاستخدام والأعطال؟",
            "a": "نعم بحسب سياسة الخصوصية: هي مفعّلة افتراضيًا عند الإعداد ويمكن إيقافها."
          },
          {
            "q": "هل يعمل على أجهزة ماك بمعالج Intel؟",
            "a": "يذكر README فقط macOS على Apple silicon؛ وتتوفر أيضًا إصدارات لويندوز ولينكس."
          },
          {
            "q": "هل يشغّل نماذج على هاتفي؟",
            "a": "يصف README تطبيقي iOS وأندرويد بأنهما نسخة تجريبية لمتابعة المحادثات والموافقة على الأوامر على حاسوبك؛ ولا يقول إن النماذج تعمل على الهاتف."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Nekko Agent نظرة إن كنت تريد تطبيقًا مجانيًا ومفتوح المصدر يشغّل نماذج محلية ويعمل أيضًا وكيلًا للبرمجة والمهام، مع مزوّدين اختياريين عبر الإنترنت. أوقف تقارير الاستخدام والأعطال عند الإعداد إن لم تردها، وتحقق من توقيع ويندوز لأن وثائق المشروع نفسها تختلف. لم تختبر PromptQuorum السرعة ولا الدقة ولا الموصّلات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Nekko Agent](https://nekkoagent.com/) — وصف المنتج، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/nekko-labs/nekko-agent) — التثبيت والميزات والرخصة، قُرئ في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://nekkoagent.com/privacy) — التقارير الافتراضية والشركة والعنوان، قُرئت في 25 ديسمبر 2026.",
          "[وثيقة التوقيع](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — حالة التوقيع لكل منصة، قُرئت في 25 ديسمبر 2026.",
          "[الإصدار 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — التاريخ والملفات، قُرئا في 25 ديسمبر 2026.",
          "[الميزات والحدود](https://nekkoagent.com/docs/features) — الحدود الموثقة، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب لتشغيل النماذج المحلية.",
          "[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة محلي مفتوح المصدر.",
          "[مراجعة Msty](/ar/power-local-llm/msty-review) — عميل محادثة للنماذج المحلية وعبر الإنترنت.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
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
    "title": "Nekko Agent: 사용 보고서가 기본으로 켜져 있음",
    "seoTitle": "Nekko Agent: 사용 보고서가 기본으로 켜져 있음",
    "intro": "[Nekko Agent](https://nekkoagent.com/)는 로컬 모델 서버와 AI 에이전트를 결합한 MIT 라이선스의 무료 데스크톱 앱으로, 채팅, 코딩, 자동화에 쓰이며 원하면 온라인 제공자도 사용할 수 있습니다. Windows, Apple 실리콘 Mac, Linux에서 실행되며 미국의 Nekko Labs LLC가 만듭니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, README, 개인정보 처리방침, 서명 문서를 바탕으로 하며, PromptQuorum은 Nekko Agent를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Nekko Agent 리뷰: 로컬 모델 서버를 내장한 무료 오픈소스 데스크톱 AI 에이전트. 사용 보고서는 기본으로 켜져 있고 Windows 서명 여부는 불분명합니다.",
    "twitterDescription": "Nekko Agent 리뷰: 무료 오픈소스 로컬 AI 에이전트 앱. 사용 및 충돌 보고서가 설정 시 기본으로 켜져 있고 Windows 서명 여부는 불분명합니다.",
    "audience": "에이전트 기능까지 갖춘 로컬 AI 데스크톱 앱을 비교하며 기본으로 무엇이 전송되는지, 무엇이 서명되었는지, 어떤 온라인 서비스를 연결할 수 있는지 알고 싶은 사람.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nekko agent 리뷰",
    "targetKeywords": [
      "nekko agent 리뷰",
      "nekko agent 로컬 AI",
      "nekko agent 개인정보",
      "nekko agent 원격 측정",
      "nekko agent lm studio 비교",
      "로컬 AI 에이전트 데스크톱 앱",
      "nekko agent windows 미서명"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Nekko Agent는 로컬 모델을 실행하고 AI 에이전트로 일하는 MIT 라이선스의 무료 데스크톱 앱이며, 온라인 제공자는 선택 사항입니다.** **개인정보 처리방침에 따르면 사용 및 충돌 보고서는 설정 시 기본으로 켜져 있고(끌 수 있음), Windows 빌드의 서명 여부는 README와 서명 문서가 서로 다르게 말합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Nekko Agent는 오프라인이나 계정 없이 쓸 수 있나요?",
        "answer": "README에 따르면 가능합니다. 로컬 AI에는 계정이 필요 없고, 설정 후 로컬 작업은 오프라인으로 실행할 수 있다고 합니다. OpenAI, Anthropic, OpenRouter 같은 온라인 제공자는 각자의 키나 로그인이 필요하며, 개인정보 처리방침은 사용 및 충돌 보고서가 기본으로 켜져 있다고 말합니다.",
        "bullets": [
          "MIT 라이선스, Windows, Apple 실리콘 Mac, Linux 지원.",
          "사용 및 충돌 보고서는 기본으로 켜져 있지만 끌 수 있습니다.",
          "iOS와 Android 앱은 베타 원격 제어용이며 휴대폰에서 모델을 실행하지 않습니다."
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
        "label": "Nekko Agent 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Nekko Agent란?",
        "anchor": "what-is-nekko-agent"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "공식 문서에 나온 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "Nekko Agent는 로컬 AI 모델을 실행하고 채팅, 코딩, 예약 작업을 하는 에이전트로 일하는 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치 프로그램을 내려받아 로컬 모델을 고르거나 온라인 제공자를 연결하면, 앱이 대화하고 지정한 폴더의 파일을 편집하며 일정에 따라 작업을 실행합니다."
          }
        ],
        "items": [
          "유지보수: 0.12.1016 버전이 2026년 12월 25일에 공개되어 방치 경고는 해당되지 않습니다.",
          "라이선스: 저장소 기준 MIT이며, 프로젝트의 이름과 로고는 Nekko Labs의 상표입니다.",
          "가격: README와 공식 사이트 기준 무료이며 온라인 제공자는 별도로 청구합니다.",
          "개발사: 개인정보 처리방침에 따르면 와이오밍주 회사 Nekko Labs LLC입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 공식 사이트, README, 개인정보 처리방침, 문서를 바탕으로 합니다. PromptQuorum은 Nekko Agent를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nekko Agent 설치 전에",
        "content": "**설치 전에 기본 데이터 설정과 서명 상태를 확인하세요.**",
        "items": [
          "[개인정보 처리방침](https://nekkoagent.com/privacy)에 따르면 사용 및 충돌 보고서는 설정 시 기본으로 켜져 있고 끌 수 있습니다. 보내고 싶지 않다면 설정 중에 끄세요.",
          "[README](https://github.com/nekko-labs/nekko-agent)는 Windows 빌드가 현재 서명되지 않았다고 하지만, [서명 문서](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md)는 Windows Authenticode 서명이 0.10.1011 버전부터 적용 중이고 Linux 패키지는 서명되지 않는다고 합니다. 어느 쪽이 최신인지 PromptQuorum은 확인하지 못했으니, 실행 전에 파일의 서명을 확인하세요.",
          "README에 따르면 macOS 빌드는 Apple 실리콘 전용입니다. 문서에는 최소 RAM이나 GPU 요건이 없어서, 어떤 모델을 돌릴 수 있는지는 모델 크기에 달려 있습니다.",
          "로컬 작업에는 계정이 필요 없지만 온라인 제공자에는 필요합니다. OpenAI나 Anthropic API 키, OpenRouter, 호환 엔드포인트, ChatGPT 로그인이 있으며, Claude 구독은 직접 설치한 Claude Code를 통해 실행된다고 README는 말합니다.",
          "에이전트는 선택한 폴더의 파일을 읽고 편집하며 GitHub, Slack, Gmail 같은 서비스에 연결할 수 있으니, 접근을 허용하기 전에 무엇을 연결할지 정하세요."
        ],
        "note": "2026년 12월 25일에 확인했으며 PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-nekko-agent",
        "title": "Nekko Agent란?",
        "content": [
          "**Nekko Agent는 내장 로컬 모델 서버와 AI 에이전트를 결합한 데스크톱 앱이며, 로컬 웹 페이지, 명령줄, MCP로도 쓸 수 있습니다.** [README](https://github.com/nekko-labs/nekko-agent)에 따르면 Hugging Face에서 모델을 검색해 내려받고, Ollama, LM Studio, vLLM을 연결하며, 채팅마다 온라인 제공자를 쓸 수 있습니다.",
          "채팅 외에 검토 가능한 수정이 있는 프로젝트 폴더 코딩, 각 요청에 들어가는 내용을 보여 주는 Context Inspector, 예약 작업, 하위 에이전트, GitHub, Linear, Slack, Discord, Gmail, Drive 커넥터가 나와 있습니다. 개발사는 [개인정보 처리방침](https://nekkoagent.com/privacy)에 따르면 Nekko Labs LLC입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Nekko Agent는 Windows, Apple 실리콘 Mac, Linux용으로 무료로 내려받을 수 있으며, iOS와 Android 앱은 베타이고 실행 중인 컴퓨터를 제어하기만 합니다.**"
        ],
        "columns": [
          "항목",
          "방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "방법": "[릴리스 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016): 설치 프로그램과 포터블 실행 파일"
          },
          {
            "항목": "macOS",
            "방법": "같은 릴리스의 Apple 실리콘용 .dmg 또는 .zip"
          },
          {
            "항목": "Linux",
            "방법": "같은 릴리스의 AppImage 또는 .deb"
          },
          {
            "항목": "가격",
            "방법": "무료. 온라인 제공자는 별도 청구"
          },
          {
            "항목": "공식 사이트",
            "방법": "[nekkoagent.com](https://nekkoagent.com/)"
          },
          {
            "항목": "개인정보 처리방침",
            "방법": "[nekkoagent.com/privacy](https://nekkoagent.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "방법": "[nekko-labs/nekko-agent](https://github.com/nekko-labs/nekko-agent), MIT"
          }
        ],
        "note": "버전 0.12.1016, 2026년 12월 25일 공개. 같은 날 프리릴리스 0.12.1017도 공개되었습니다."
      },
      "features": {
        "id": "key-features",
        "title": "공식 문서에 나온 기능",
        "content": [
          "**각 항목은 README나 문서에서 가져왔으며 직접 테스트하지 않았습니다.**"
        ],
        "items": [
          "**로컬 모델.** Hugging Face에서 모델을 검색해 내려받는 내장 모델 서버로 기본 엔진은 llama.cpp이며, Ollama, LM Studio, vLLM에도 연결됩니다.",
          "**채팅마다 로컬 또는 온라인.** OpenAI와 Anthropic API 키, OpenRouter, 호환 엔드포인트, ChatGPT 로그인. Claude 구독은 설치된 Claude Code를 거칩니다.",
          "**검토하는 코딩.** 선택한 폴더에서 읽기, 검색, 편집을 하고 변경을 줄 단위로 확인하며 기본 텍스트 도구의 편집을 되돌립니다.",
          "**투명성.** Context Inspector가 요청마다 파일, 지침, 메모리, 토큰 수를 보여 주고, Privacy Shield는 지원하는 민감한 값을 클라우드 모델로 보내기 전에 자리표시자로 바꿀 수 있습니다.",
          "**자동화와 확장.** 예약 작업, 하위 에이전트, 커넥터, CLI와 MCP 서버, 컴퓨터와 페어링하는 베타 휴대폰 앱."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**README에 따르면 로컬 AI에는 계정이 필요 없고 설정 후 로컬 작업은 오프라인으로 실행할 수 있습니다.** [개인정보 처리방침](https://nekkoagent.com/privacy)은 사용 및 충돌 보고서가 설정 시 기본으로 켜져 있고 끌 수 있다고 하며, 문서는 오프라인 모드가 운영체제 방화벽이 아니라고 덧붙입니다.",
          "온라인 제공자로 보낸 채팅은 해당 제공자의 약관에 따라 전달되며, Privacy Shield는 지원하는 값만 다룹니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명입니다. PromptQuorum은 앱의 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**서명 상태.** README는 Windows 빌드가 서명되지 않았다고 하고 서명 문서는 Windows 서명이 적용 중이라고 합니다. PromptQuorum은 빌드를 확인하지 않았습니다.",
          "**속도 주장.** README는 같은 가중치에서 Ollama보다 빠르다고 하며 근거는 프로젝트 자체의 벤치마크 파일입니다. PromptQuorum은 실행하지 않았습니다.",
          "**하드웨어 요건.** 문서에 최소 RAM이나 GPU가 없어서 특정 컴퓨터에서 어떤 모델이 돌아가는지 PromptQuorum은 말할 수 없습니다.",
          "**휴대폰 앱.** iOS와 Android 앱은 베타 원격 제어로 설명되며, 휴대폰에서 모델이 실행되는지는 나와 있지 않습니다.",
          "**커넥터와 로그인.** GitHub, Slack, Gmail 커넥터와 제공자 로그인은 PromptQuorum이 테스트하지 않았습니다."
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
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "주요 차이": "모델 브라우저가 있는 데스크톱 모델 실행기. Nekko Agent는 코딩과 예약 작업용 에이전트를 더하고 오픈소스"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0 변형",
            "주요 차이": "오픈소스 로컬 채팅 앱. Nekko Agent는 하위 에이전트와 커넥터 같은 에이전트 기능을 내세움"
          },
          {
            "앱": "[Msty](/ko/power-local-llm/msty-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "프리미엄 / 비공개 소스",
            "주요 차이": "로컬과 온라인 모델용 채팅 클라이언트. Nekko Agent는 무료이며 오픈소스"
          }
        ],
        "note": "가격과 라이선스는 각 앱의 페이지에서 확인하세요. Nekko Agent와 직접 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Nekko Agent는 무료인가요?",
            "a": "README와 공식 사이트는 MIT 라이선스의 무료 오픈소스라고 합니다. OpenAI나 Anthropic 같은 온라인 제공자는 별도로 청구합니다."
          },
          {
            "q": "사용 및 충돌 보고서를 끌 수 있나요?",
            "a": "개인정보 처리방침에 따르면 가능합니다. 설정 시 기본으로 켜져 있지만 끌 수 있습니다."
          },
          {
            "q": "Intel Mac에서 실행되나요?",
            "a": "README에 나온 것은 Apple 실리콘 macOS뿐이며, Windows와 Linux 빌드도 제공됩니다."
          },
          {
            "q": "휴대폰에서 모델을 실행할 수 있나요?",
            "a": "README는 iOS와 Android 앱을 컴퓨터의 대화를 보고 명령을 승인하는 베타라고 설명하며, 휴대폰에서 모델이 실행된다고는 하지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "로컬 모델을 실행하면서 코딩과 작업 에이전트로도 일하는 무료 오픈소스 앱을 찾고, 온라인 제공자를 선택적으로 쓰고 싶다면 Nekko Agent를 살펴볼 만합니다. 원하지 않으면 설정에서 사용 및 충돌 보고서를 끄고, 프로젝트 자체 문서가 서로 다르므로 Windows 서명을 확인하세요. PromptQuorum은 속도, 정확도, 커넥터를 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Nekko Agent 공식 사이트](https://nekkoagent.com/) — 제품 설명, 2026년 12월 25일 확인.",
          "[README](https://github.com/nekko-labs/nekko-agent) — 설치, 기능, 라이선스, 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://nekkoagent.com/privacy) — 기본 보고서, 회사, 주소, 2026년 12월 25일 확인.",
          "[서명 문서](https://github.com/nekko-labs/nekko-agent/blob/main/docs/signing.md) — 플랫폼별 서명 상태, 2026년 12월 25일 확인.",
          "[릴리스 0.12.1016](https://github.com/nekko-labs/nekko-agent/releases/tag/v0.12.1016) — 공개일과 파일, 2026년 12월 25일 확인.",
          "[기능과 한계](https://nekkoagent.com/docs/features) — 문서화된 한계, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 로컬 모델을 실행하는 데스크톱 앱.",
          "[Jan 리뷰](/ko/power-local-llm/jan-review) — 오픈소스 로컬 채팅 앱.",
          "[Msty 리뷰](/ko/power-local-llm/msty-review) — 로컬과 온라인 모델용 채팅 클라이언트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
