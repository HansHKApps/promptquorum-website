// Prefy Review
// Slug: prefy-review
// Companion to: aionui-review, skales-review, avibe-review
// Sources (read 2026-12-25, no hands-on testing): prefy.com (home, /download/*, /pricing, /changelog, /about, /privacy, /terms, /guides/local-llms-with-ollama), GitHub org Prefy-ai (README, AGENTS.md, LICENSE, repo list).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://prefy.com",
    "nugget": {
      "angle": "Closed beta, Apple Silicon only, and the MIT repository is not the app",
      "fact": "The pricing page says Prefy is in closed beta with public prices only after it ends; the macOS page says the installer is Apple Silicon only while the GitHub README says Apple Silicon and Intel; the MIT licence belongs to a reference repository, not the app.",
      "sourceUrl": "https://prefy.com/pricing",
      "readDate": "2026-12-25"
    },
    "title": "Prefy Review: Closed Beta and Local Models Optional",
    "seoTitle": "Prefy Review: Closed Beta and Local Models Optional",
    "intro": "Prefy is a multi-model agent workspace from Dear Innovations OÜ for Mac, Windows, Linux and Android, with a web app and a Telegram bot. It works with the AI plans you already pay for and can also use a local Ollama server. The newest changelog entry is dated 13 December 2026. This review rests on the maker's website, privacy policy, terms and GitHub reference repository, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Prefy is an invite-only beta agent workspace. Local Ollama is optional, the Mac app needs Apple Silicon, and public prices are not published yet.",
    "twitterDescription": "Prefy: an agent workspace in closed beta that works with your own AI plans or a local Ollama server. Check beta status, Mac support and data flow first.",
    "audience": "People who pay for AI plans and want one agent workspace, and who want to know what is local and what is hosted before they install.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "prefy review",
      "prefy ollama",
      "prefy ai agent workspace",
      "prefy beta",
      "prefy privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefy is a hosted agent workspace that can also send work to a local Ollama server; local models are an option, not the default.** **It is in a closed, invite-only beta with no public prices yet, and its Mac app needs Apple Silicon.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Prefy a local AI app?",
        "answer": "Partly. Prefy can connect to local Ollama models, but the maker says the account, memory and connectors sync across your devices, and its main path is your own cloud AI plans.",
        "bullets": [
          "Ollama and other OpenAI-compatible servers can be connected, according to the maker's guide.",
          "Closed, invite-only beta: public prices appear after the beta, and Prefy Starter gives 100 messages.",
          "No public source code or open-source licence was found for the app; the MIT-licensed GitHub repository holds reference documents, not the app's code."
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
        "label": "Before You Install Prefy",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Prefy?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Maker Describes",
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
            "text": "Prefy is a workspace in which AI agents share one memory, connectors and approval steps, using the AI plans you already pay for or a local Ollama server."
          },
          {
            "type": "plain-terms",
            "text": "You sign in, connect your own AI plans or a local model, and give tasks to agents that, according to the maker, ask for your approval before they send, book or pay."
          }
        ],
        "items": [
          "Platforms: apps for Mac (Apple Silicon), Windows, Linux and Android, plus a web app, an iPhone web app and a Telegram bot.",
          "Models: Claude, Codex, Gemini, Grok, Cursor and local Ollama, according to the maker.",
          "Price: closed beta with 100 starter messages; public prices are published after the beta.",
          "Licence: no public source code or app licence was found; the MIT repository on GitHub holds reference documents.",
          "Maintenance: the newest changelog entry is dated 13 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the maker's website, privacy policy, terms and GitHub repository, read on 25 December 2026. PromptQuorum has not run Prefy or watched its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Prefy",
        "content": "**Check three things first: beta access, your Mac chip, and what leaves your computer when you use a local model.**",
        "items": [
          "What a quick look does not show: the [pricing page](https://prefy.com/pricing) says Prefy is in closed beta, that you can already download and try it, and that public prices appear when the beta ends.",
          "Known limit: the [macOS page](https://prefy.com/download/macos) says the installer is for Apple Silicon (M1 and later) only and sends Intel Macs to the web app. The [GitHub README](https://github.com/Prefy-ai/prefy) says Apple Silicon and Intel, so the maker's two pages differ.",
          "Be careful: the [privacy policy](https://prefy.com/privacy) says your prompts are routed to the AI provider you chose. It does not say whether a prompt for a local Ollama model passes through Prefy's servers, so ask the maker before you use sensitive material.",
          "Licence: the MIT licence in [Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) covers a reference repository (README, AGENTS.md, data), not the app; no licence text for the app was found.",
          "Alternatives: [AionUi](/power-local-llm/aionui-review) is an open-source desktop agent app, [Skales](/power-local-llm/skales-review) is an agent app for desktop and phone, [Avibe](/power-local-llm/avibe-review) is a self-run agent workspace.",
          "What this page adds: the beta status, the Mac chip limit, the licence question and the open data-flow question in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Prefy."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Prefy?",
        "content": [
          "**Prefy presents itself as a workspace in which several AI agents share one editable memory, more than 40 connectors and approval steps.** The maker lists Claude Code, Codex, Gemini, Grok, Cursor and local Ollama models as providers and says you can switch between them in the middle of a thread.",
          "According to the maker, actions that send, book or pay wait for your tap. Scheduled routines, a Telegram bot (@prefyagent), a bot marketplace and an optional human concierge service from Perfect.live are part of the product. The operator is Dear Innovations OÜ in Estonia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**Prefy has installers for Mac, Windows and Linux, an Android APK and web apps; access is by invite during the beta.**"
        ],
        "columns": [
          "Platform",
          "How to get it"
        ],
        "rows": [
          {
            "Platform": "Mac",
            "How to get it": "[prefy.com/download/macos](https://prefy.com/download/macos): .pkg installer, Apple Silicon (M1 and later), macOS 12 or later"
          },
          {
            "Platform": "Windows",
            "How to get it": "[prefy.com/download/windows](https://prefy.com/download/windows): Prefy-Setup-x64.exe, Windows 10 (1903+) or 11, 64-bit"
          },
          {
            "Platform": "Linux",
            "How to get it": "[prefy.com/download/linux](https://prefy.com/download/linux): AppImage or .deb for Ubuntu 22.04+, Debian 12+, Fedora or Arch (x64 / arm64)"
          },
          {
            "Platform": "Android",
            "How to get it": "[prefy.com/download/android](https://prefy.com/download/android): signed APK (Android 11+) or the web app in Chrome"
          },
          {
            "Platform": "iPhone",
            "How to get it": "[prefy.com/download/ios](https://prefy.com/download/ios): web app in Safari (iOS 17+); a native TestFlight and App Store build is described as in the pipeline"
          },
          {
            "Platform": "Web app",
            "How to get it": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "Platform": "Price",
            "How to get it": "100 starter messages free; public prices after the closed beta, per the [plans page](https://prefy.com/pricing)"
          },
          {
            "Platform": "Terms and privacy",
            "How to get it": "[Terms of Service](https://prefy.com/terms) and [Privacy Policy](https://prefy.com/privacy)"
          }
        ],
        "note": "The maker says the app can be downloaded during the beta and that invites are requested through its access page; PromptQuorum did not try to sign up."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": [
          "**These come from the maker's website and changelog; none was tested.**"
        ],
        "items": [
          "**Shared memory.** Editable long-term memory that, per the maker, stays when you switch models in a thread.",
          "**Connectors.** More than 40 MCP and OAuth 2.1 connectors, with a vault that the maker says keeps keys out of prompts.",
          "**Approval gates.** Sending, booking and paying wait for your tap, according to the maker.",
          "**Routines and Telegram.** Scheduled tasks, and a Telegram bot for voice notes, photos and approvals.",
          "**Prefy Bridge.** An optional Mac companion, notarized by Apple, with a Privacy Mask, a Human Takeover lock and an audit log, per the changelog.",
          "**Human concierge.** An optional hand-off to the Perfect.live service."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [privacy policy](https://prefy.com/privacy), effective 22 December 2026, names Dear Innovations OÜ in Estonia as the controller and says your prompts are routed to the AI provider you selected, under that provider's own terms.** It states that there are no advertising trackers and no third-party analytics.",
          "The Prefy Local app sends chip type, operating system, RAM, language, time zone, app version and a random install ID after the welcome screen, and the policy says you can switch this off on the first screen or in settings."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The pages read do not say whether prompts for a local Ollama model pass through Prefy's servers; the [Ollama guide](https://prefy.com/guides/local-llms-with-ollama) only says local models use the same workspace memory, connectors and approval gates. PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who already pay for AI plans** and want one workspace with approval steps for sending, booking and paying.",
          "**Mac, Windows and Linux users** who want to mix cloud plans with a local Ollama server in one thread.",
          "**Those comfortable with a hosted account** and a closed beta without published prices."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Beta access.** How quickly invites are granted was not checked.",
          "**Local-model data path.** Whether prompts for local models pass through Prefy's servers is not stated.",
          "**Safety claims.** The Privacy Mask, the Human Takeover lock time and the vault are the maker's statements; none was tested.",
          "**Windows Bridge.** The download page calls Windows Bridge control a preview.",
          "**App quality.** PromptQuorum ran no tasks and did not install the app."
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
            "App": "[AionUi](/power-local-llm/aionui-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Open-source desktop agent app for local or cloud models; no invite needed"
          },
          {
            "App": "[Skales](/power-local-llm/skales-review)",
            "Platforms": "Windows, Mac, Linux, Android, iPhone",
            "Price / license": "Free for private use / proprietary",
            "Key difference": "Agent app with Ollama and LM Studio; phone pairs with the desktop"
          },
          {
            "App": "[Avibe](/power-local-llm/avibe-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Agent workspace with your own key or model server"
          }
        ],
        "note": "Check each project's current terms; none was tested against Prefy."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Prefy use Ollama?",
            "a": "Yes, according to the maker's guide: you point Prefy to a local Ollama or OpenAI-compatible server, and local models use the same memory, connectors and approval gates."
          },
          {
            "q": "Is Prefy free?",
            "a": "Prefy Starter gives 100 messages (20 right away and 80 after email sign-in). Public prices will appear after the closed beta; your own AI plans are billed by their providers, and the maker says it adds no markup."
          },
          {
            "q": "Is Prefy open source?",
            "a": "No public source code or open-source licence was found for the app. The GitHub repository Prefy-ai/prefy is MIT-licensed but holds a README, agent notes and data, not the app's code."
          },
          {
            "q": "Does Prefy run on Intel Macs?",
            "a": "The macOS page says the installer is Apple Silicon only and points Intel Macs to the web app, while the GitHub README says Apple Silicon and Intel."
          },
          {
            "q": "Is there an iPhone app?",
            "a": "Not in an app store yet: the iOS page describes a web app added to the Home Screen through Safari, and a native build in the pipeline."
          },
          {
            "q": "Who makes Prefy?",
            "a": "Dear Innovations OÜ in Estonia, according to the privacy policy, terms and About page."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Prefy suits people who already pay for AI plans and want one workspace with approval steps, and who accept a closed beta, a hosted account and unpublished prices. If you need a local-only tool or open source, look at [AionUi](/power-local-llm/aionui-review). Before you send sensitive material to a local model through Prefy, ask the maker whether the prompt passes through its servers. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Prefy website](https://prefy.com) — home page, platforms and features, read 25 December 2026.",
          "[Plans and access](https://prefy.com/pricing) — closed beta and price status.",
          "[macOS download page](https://prefy.com/download/macos) — Apple Silicon, .pkg and the Intel note.",
          "[Ollama guide](https://prefy.com/guides/local-llms-with-ollama) — local models.",
          "[Privacy policy](https://prefy.com/privacy) — controller and data flow, effective 22 December 2026.",
          "[Terms of Service](https://prefy.com/terms) — operator and governing law.",
          "[Changelog](https://prefy.com/changelog) — newest entry dated 13 December 2026.",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — MIT-licensed reference repository."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AionUi Review](/power-local-llm/aionui-review) — an open-source desktop agent app.",
          "[Skales Review](/power-local-llm/skales-review) — an agent app for desktop and phone.",
          "[Avibe Review](/power-local-llm/avibe-review) — a self-run agent workspace.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Prefy Review: Closed Beta and Local Models Optional",
      "description": "Prefy is an invite-only beta agent workspace. Local Ollama is optional, the Mac app needs Apple Silicon, and public prices are not published yet.",
      "url": "https://www.promptquorum.com/power-local-llm/prefy-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "url": "https://www.promptquorum.com/author/hans-kuepper"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Prefy",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "macOS, Windows, Linux, Android",
          "url": "https://prefy.com"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/prefy-review"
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
          "name": "Prefy Review",
          "item": "https://www.promptquorum.com/power-local-llm/prefy-review"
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
    "title": "Prefy im Test: Closed Beta, lokale Modelle optional",
    "seoTitle": "Prefy im Test: Closed Beta, lokale Modelle optional",
    "intro": "Prefy ist ein Arbeitsbereich für mehrere KI-Modelle und Agenten von Dear Innovations OÜ für Mac, Windows, Linux und Android, mit Web-App und Telegram-Bot. Er nutzt die KI-Abos, die Sie bereits bezahlen, und kann auch einen lokalen Ollama-Server ansprechen. Der neueste Changelog-Eintrag stammt vom 13. Dezember 2026. Diese Einschätzung stützt sich auf Website, Datenschutzerklärung, Nutzungsbedingungen und das GitHub-Referenz-Repository des Herstellers, gelesen am 25. Dezember 2026; PromptQuorum hat Prefy weder installiert noch getestet.",
    "metaDescription": "Prefy: Agenten-Arbeitsbereich in der Closed Beta per Einladung. Lokales Ollama optional, Mac-App nur mit Apple Silicon, Preise noch nicht öffentlich.",
    "twitterDescription": "Prefy: Agenten-Arbeitsbereich in der Closed Beta, nutzbar mit eigenen KI-Abos oder lokalem Ollama-Server. Prüfen Sie vorab Beta-Status, Mac-Support und Datenfluss.",
    "audience": "Alle, die KI-Abos bezahlen und einen gemeinsamen Agenten-Arbeitsbereich suchen und vor der Installation wissen wollen, was lokal und was gehostet läuft.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "prefy test",
      "prefy ollama",
      "prefy ki agenten arbeitsbereich",
      "prefy beta",
      "prefy datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefy ist ein gehosteter Agenten-Arbeitsbereich, der Aufgaben auch an einen lokalen Ollama-Server schicken kann; lokale Modelle sind eine Option, nicht der Normalfall.** **Er läuft in einer Closed Beta nur mit Einladung, öffentliche Preise gibt es noch nicht, und die Mac-App braucht Apple Silicon.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist Prefy eine lokale KI-App?",
        "answer": "Teilweise. Prefy kann lokale Ollama-Modelle anbinden, aber laut Hersteller werden Konto, Gedächtnis und Konnektoren zwischen Ihren Geräten synchronisiert, und der Hauptweg führt über Ihre eigenen Cloud-KI-Abos.",
        "bullets": [
          "Ollama und andere OpenAI-kompatible Server lassen sich laut Anleitung des Herstellers anbinden.",
          "Closed Beta nur mit Einladung: Öffentliche Preise folgen nach der Beta, Prefy Starter bietet 100 Nachrichten.",
          "Für die App wurden weder öffentlicher Quellcode noch eine Open-Source-Lizenz gefunden; das MIT-lizenzierte GitHub-Repository enthält Referenzdokumente, nicht den Code der App."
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
        "label": "Bevor Sie Prefy installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Prefy?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Konkurrenz und Alternativen",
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
            "text": "Prefy ist ein Arbeitsbereich, in dem KI-Agenten ein gemeinsames Gedächtnis, Konnektoren und Freigabeschritte teilen und die KI-Abos nutzen, die Sie bereits bezahlen, oder einen lokalen Ollama-Server."
          },
          {
            "type": "plain-terms",
            "text": "Sie melden sich an, verbinden Ihre eigenen KI-Abos oder ein lokales Modell und geben Agenten Aufgaben, die laut Hersteller vor dem Senden, Buchen oder Bezahlen Ihre Freigabe einholen."
          }
        ],
        "items": [
          "Plattformen: Apps für Mac (Apple Silicon), Windows, Linux und Android, dazu eine Web-App, eine iPhone-Web-App und ein Telegram-Bot.",
          "Modelle: Claude, Codex, Gemini, Grok, Cursor und lokales Ollama, laut Hersteller.",
          "Preis: Closed Beta mit 100 Start-Nachrichten; öffentliche Preise folgen nach der Beta.",
          "Lizenz: Für die App wurden weder öffentlicher Quellcode noch Lizenztext gefunden; das MIT-Repository auf GitHub enthält Referenzdokumente.",
          "Pflege: Der neueste Changelog-Eintrag stammt vom 13. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Datenschutzerklärung, Nutzungsbedingungen und GitHub-Repository des Herstellers, gelesen am 25. Dezember 2026. PromptQuorum hat Prefy nicht ausgeführt und den Netzwerkverkehr nicht beobachtet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Prefy installieren",
        "content": "**Prüfen Sie vorab drei Dinge: Beta-Zugang, Ihren Mac-Chip und was Ihren Rechner verlässt, wenn Sie ein lokales Modell nutzen.**",
        "items": [
          "Was ein erster Blick nicht zeigt: Die [Preisseite](https://prefy.com/pricing) nennt eine Closed Beta, sagt, dass sich die App schon herunterladen und ausprobieren lässt, und kündigt öffentliche Preise für das Ende der Beta an.",
          "Bekannte Grenze: Laut [macOS-Seite](https://prefy.com/download/macos) ist der Installer nur für Apple Silicon (M1 und neuer) gedacht; Intel-Macs werden auf die Web-App verwiesen. Das [GitHub-README](https://github.com/Prefy-ai/prefy) nennt Apple Silicon und Intel, die beiden Seiten des Herstellers weichen also ab.",
          "Vorsicht: Laut [Datenschutzerklärung](https://prefy.com/privacy) werden Ihre Prompts an den gewählten KI-Anbieter geleitet. Ob ein Prompt für ein lokales Ollama-Modell über Prefys Server läuft, steht dort nicht; fragen Sie den Hersteller, bevor Sie sensible Inhalte nutzen.",
          "Lizenz: Die MIT-Lizenz in [Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) gilt für ein Referenz-Repository (README, AGENTS.md, Daten), nicht für die App; ein Lizenztext für die App wurde nicht gefunden.",
          "Alternativen: [AionUi](/de/power-local-llm/aionui-review) ist eine quelloffene Desktop-Agenten-App, [Skales](/de/power-local-llm/skales-review) eine Agenten-App für Desktop und Smartphone, [Avibe](/de/power-local-llm/avibe-review) ein selbst betriebener Agenten-Arbeitsbereich.",
          "Was diese Seite ergänzt: Beta-Status, Mac-Chip-Grenze, Lizenzfrage und die offene Frage zum Datenfluss an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Prefy weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Prefy?",
        "content": [
          "**Prefy stellt sich als Arbeitsbereich dar, in dem mehrere KI-Agenten ein bearbeitbares Gedächtnis, mehr als 40 Konnektoren und Freigabeschritte teilen.** Der Hersteller nennt Claude Code, Codex, Gemini, Grok, Cursor und lokale Ollama-Modelle als Anbieter und sagt, man könne mitten in einem Thread zwischen ihnen wechseln.",
          "Laut Hersteller warten Aktionen, die senden, buchen oder bezahlen, auf Ihre Bestätigung. Geplante Routinen, ein Telegram-Bot (@prefyagent), ein Bot-Marktplatz und ein optionaler menschlicher Concierge-Dienst von Perfect.live gehören zum Produkt. Betreiber ist Dear Innovations OÜ in Estland."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Prefy bietet Installer für Mac, Windows und Linux, eine Android-APK und Web-Apps; der Zugang erfolgt während der Beta per Einladung.**"
        ],
        "columns": [
          "Plattform",
          "Bezug"
        ],
        "rows": [
          {
            "Plattform": "Mac",
            "Bezug": "[prefy.com/download/macos](https://prefy.com/download/macos): .pkg-Installer, Apple Silicon (M1 und neuer), macOS 12 oder neuer"
          },
          {
            "Plattform": "Windows",
            "Bezug": "[prefy.com/download/windows](https://prefy.com/download/windows): Prefy-Setup-x64.exe, Windows 10 (1903+) oder 11, 64 Bit"
          },
          {
            "Plattform": "Linux",
            "Bezug": "[prefy.com/download/linux](https://prefy.com/download/linux): AppImage oder .deb für Ubuntu 22.04+, Debian 12+, Fedora oder Arch (x64 / arm64)"
          },
          {
            "Plattform": "Android",
            "Bezug": "[prefy.com/download/android](https://prefy.com/download/android): signierte APK (Android 11+) oder die Web-App in Chrome"
          },
          {
            "Plattform": "iPhone",
            "Bezug": "[prefy.com/download/ios](https://prefy.com/download/ios): Web-App in Safari (iOS 17+); ein nativer TestFlight- und App-Store-Build ist laut Seite in Vorbereitung"
          },
          {
            "Plattform": "Web-App",
            "Bezug": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "Plattform": "Preis",
            "Bezug": "100 Start-Nachrichten kostenlos; öffentliche Preise nach der Closed Beta, laut [Tarifseite](https://prefy.com/pricing)"
          },
          {
            "Plattform": "Bedingungen und Datenschutz",
            "Bezug": "[Nutzungsbedingungen](https://prefy.com/terms) und [Datenschutzerklärung](https://prefy.com/privacy)"
          }
        ],
        "note": "Laut Hersteller lässt sich die App während der Beta herunterladen; Einladungen werden über die Zugangsseite angefragt. PromptQuorum hat keine Anmeldung versucht."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": [
          "**Die Angaben stammen von Website und Changelog des Herstellers; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Gemeinsames Gedächtnis.** Bearbeitbares Langzeitgedächtnis, das laut Hersteller beim Modellwechsel in einem Thread erhalten bleibt.",
          "**Konnektoren.** Mehr als 40 MCP- und OAuth-2.1-Konnektoren, mit einem Tresor, der laut Hersteller Schlüssel aus den Prompts heraushält.",
          "**Freigabeschritte.** Senden, Buchen und Bezahlen warten laut Hersteller auf Ihre Bestätigung.",
          "**Routinen und Telegram.** Geplante Aufgaben und ein Telegram-Bot für Sprachnachrichten, Fotos und Freigaben.",
          "**Prefy Bridge.** Ein optionaler, von Apple notarisierter Mac-Begleiter mit Privacy Mask, Human-Takeover-Sperre und Audit-Log, laut Changelog.",
          "**Menschlicher Concierge.** Eine optionale Übergabe an den Dienst Perfect.live."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die [Datenschutzerklärung](https://prefy.com/privacy), gültig ab 22. Dezember 2026, nennt Dear Innovations OÜ in Estland als Verantwortlichen und sagt, dass Ihre Prompts an den gewählten KI-Anbieter geleitet werden, dessen eigene Bedingungen dann gelten.** Sie gibt an, dass es keine Werbe-Tracker und keine Analysedienste Dritter gibt.",
          "Die App Prefy Local sendet nach dem Willkommensbildschirm Chiptyp, Betriebssystem, RAM, Sprache, Zeitzone, App-Version und eine zufällige Installations-ID; laut Erklärung lässt sich das auf dem ersten Bildschirm oder in den Einstellungen abschalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Auf den gelesenen Seiten steht nicht, ob Prompts für ein lokales Ollama-Modell über Prefys Server laufen; die [Ollama-Anleitung](https://prefy.com/guides/local-llms-with-ollama) sagt nur, dass lokale Modelle dasselbe Gedächtnis, dieselben Konnektoren und Freigaben nutzen. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Alle, die bereits KI-Abos bezahlen** und einen Arbeitsbereich mit Freigabeschritten fürs Senden, Buchen und Bezahlen wollen.",
          "**Mac-, Windows- und Linux-Nutzer**, die Cloud-Abos und einen lokalen Ollama-Server in einem Thread mischen möchten.",
          "**Wer mit einem gehosteten Konto leben kann** und mit einer Closed Beta ohne veröffentlichte Preise."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Beta-Zugang.** Wie schnell Einladungen vergeben werden, wurde nicht geprüft.",
          "**Datenweg lokaler Modelle.** Ob Prompts für lokale Modelle über Prefys Server laufen, ist nicht angegeben.",
          "**Sicherheitsaussagen.** Privacy Mask, Dauer der Human-Takeover-Sperre und Tresor sind Angaben des Herstellers; nichts davon wurde getestet.",
          "**Windows Bridge.** Die Download-Seite nennt die Windows-Bridge-Steuerung eine Vorschau.",
          "**App-Qualität.** PromptQuorum hat keine Aufgaben ausgeführt und die App nicht installiert."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[AionUi](/de/power-local-llm/aionui-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Quelloffene Desktop-Agenten-App für lokale oder Cloud-Modelle; keine Einladung nötig"
          },
          {
            "App": "[Skales](/de/power-local-llm/skales-review)",
            "Plattformen": "Windows, Mac, Linux, Android, iPhone",
            "Preis / Lizenz": "Privat kostenlos / proprietär",
            "Hauptunterschied": "Agenten-App mit Ollama und LM Studio; das Smartphone koppelt sich mit dem Desktop"
          },
          {
            "App": "[Avibe](/de/power-local-llm/avibe-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Agenten-Arbeitsbereich mit eigenem Schlüssel oder Modellserver"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen jedes Projekts; keines wurde gegen Prefy getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann Prefy Ollama nutzen?",
            "a": "Ja, laut Anleitung des Herstellers: Sie verweisen Prefy auf einen lokalen Ollama- oder OpenAI-kompatiblen Server, und lokale Modelle nutzen dasselbe Gedächtnis, dieselben Konnektoren und Freigaben."
          },
          {
            "q": "Ist Prefy kostenlos?",
            "a": "Prefy Starter bietet 100 Nachrichten (20 sofort, 80 nach der E-Mail-Anmeldung). Öffentliche Preise folgen nach der Closed Beta; Ihre eigenen KI-Abos rechnen deren Anbieter ab, und laut Hersteller schlägt Prefy nichts auf."
          },
          {
            "q": "Ist Prefy Open Source?",
            "a": "Für die App wurden weder öffentlicher Quellcode noch eine Open-Source-Lizenz gefunden. Das GitHub-Repository Prefy-ai/prefy steht unter MIT-Lizenz, enthält aber ein README, Agenten-Hinweise und Daten, nicht den Code der App."
          },
          {
            "q": "Läuft Prefy auf Intel-Macs?",
            "a": "Laut macOS-Seite ist der Installer nur für Apple Silicon und verweist Intel-Macs auf die Web-App; das GitHub-README nennt Apple Silicon und Intel."
          },
          {
            "q": "Gibt es eine iPhone-App?",
            "a": "Noch nicht in einem App Store: Die iOS-Seite beschreibt eine Web-App, die per Safari auf den Home-Bildschirm kommt, und einen nativen Build in Vorbereitung."
          },
          {
            "q": "Wer steckt hinter Prefy?",
            "a": "Dear Innovations OÜ in Estland, laut Datenschutzerklärung, Nutzungsbedingungen und Über-uns-Seite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Prefy passt zu Menschen, die bereits KI-Abos bezahlen und einen Arbeitsbereich mit Freigabeschritten wollen und eine Closed Beta, ein gehostetes Konto und unveröffentlichte Preise akzeptieren. Wer ein rein lokales Werkzeug oder Open Source braucht, schaut sich [AionUi](/de/power-local-llm/aionui-review) an. Fragen Sie den Hersteller, ob ein Prompt über seine Server läuft, bevor Sie sensible Inhalte über Prefy an ein lokales Modell senden. PromptQuorum hat die App nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Prefy-Website](https://prefy.com) — Startseite, Plattformen und Funktionen, gelesen am 25. Dezember 2026.",
          "[Tarife und Zugang](https://prefy.com/pricing) — Closed Beta und Preisstatus.",
          "[macOS-Downloadseite](https://prefy.com/download/macos) — Apple Silicon, .pkg und Intel-Hinweis.",
          "[Ollama-Anleitung](https://prefy.com/guides/local-llms-with-ollama) — lokale Modelle.",
          "[Datenschutzerklärung](https://prefy.com/privacy) — Verantwortlicher und Datenfluss, gültig ab 22. Dezember 2026.",
          "[Nutzungsbedingungen](https://prefy.com/terms) — Betreiber und anwendbares Recht.",
          "[Changelog](https://prefy.com/changelog) — neuester Eintrag vom 13. Dezember 2026.",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — MIT-lizenziertes Referenz-Repository."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AionUi im Test](/de/power-local-llm/aionui-review) — eine quelloffene Desktop-Agenten-App.",
          "[Skales im Test](/de/power-local-llm/skales-review) — eine Agenten-App für Desktop und Smartphone.",
          "[Avibe im Test](/de/power-local-llm/avibe-review) — ein selbst betriebener Agenten-Arbeitsbereich.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Prefy : bêta fermée, les modèles locaux sont optionnels",
    "seoTitle": "Prefy : bêta fermée, les modèles locaux sont optionnels",
    "intro": "Prefy est un espace de travail d’agents multi-modèles de Dear Innovations OÜ pour Mac, Windows, Linux et Android, avec une application web et un bot Telegram. Il fonctionne avec les abonnements IA que vous payez déjà et peut aussi utiliser un serveur Ollama local. La dernière entrée du journal des modifications date du 13 décembre 2026. Cette analyse s’appuie sur le site, la politique de confidentialité, les conditions d’utilisation et le dépôt GitHub de référence de l’éditeur, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Prefy est un espace d’agents en bêta fermée sur invitation. Ollama local en option, appli Mac réservée à Apple Silicon, prix pas encore publics.",
    "twitterDescription": "Prefy : espace d’agents en bêta fermée, avec vos abonnements IA ou un serveur Ollama local. Vérifiez d’abord l’accès à la bêta, la prise en charge du Mac et le flux de données.",
    "audience": "Les personnes qui paient déjà des abonnements IA, veulent un espace d’agents unique et souhaitent savoir ce qui est local ou hébergé avant d’installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "avis prefy",
      "prefy ollama",
      "prefy espace de travail agents ia",
      "prefy bêta",
      "prefy confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefy est un espace d’agents hébergé qui peut aussi envoyer du travail à un serveur Ollama local ; les modèles locaux sont une option, pas le mode par défaut.** **Il est en bêta fermée sur invitation, sans prix public pour l’instant, et son appli Mac exige Apple Silicon.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Prefy est-il une application d’IA locale ?",
        "answer": "En partie. Prefy peut se connecter à des modèles Ollama locaux, mais l’éditeur indique que le compte, la mémoire et les connecteurs se synchronisent entre vos appareils, et la voie principale passe par vos propres abonnements IA dans le cloud.",
        "bullets": [
          "Ollama et d’autres serveurs compatibles OpenAI peuvent être connectés, selon le guide de l’éditeur.",
          "Bêta fermée sur invitation : les prix publics arrivent après la bêta, et Prefy Starter offre 100 messages.",
          "Aucun code source public ni licence open source n’a été trouvé pour l’appli ; le dépôt GitHub sous licence MIT contient des documents de référence, pas le code de l’appli."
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
        "label": "Avant d’installer Prefy",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Prefy ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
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
        "label": "Pour aller plus loin",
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
            "text": "Prefy est un espace de travail où des agents IA partagent une mémoire, des connecteurs et des étapes de validation, avec les abonnements IA que vous payez déjà ou un serveur Ollama local."
          },
          {
            "type": "plain-terms",
            "text": "Vous vous connectez, reliez vos abonnements IA ou un modèle local, puis confiez des tâches à des agents qui, selon l’éditeur, demandent votre accord avant d’envoyer, de réserver ou de payer."
          }
        ],
        "items": [
          "Plateformes : applis pour Mac (Apple Silicon), Windows, Linux et Android, plus une appli web, une appli web pour iPhone et un bot Telegram.",
          "Modèles : Claude, Codex, Gemini, Grok, Cursor et Ollama en local, selon l’éditeur.",
          "Prix : bêta fermée avec 100 messages de départ ; les prix publics seront publiés après la bêta.",
          "Licence : ni code source public ni licence de l’appli n’ont été trouvés ; le dépôt MIT sur GitHub contient des documents de référence.",
          "Maintenance : la dernière entrée du journal des modifications date du 13 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, la politique de confidentialité, les conditions et le dépôt GitHub de l’éditeur, lus le 25 décembre 2026. PromptQuorum n’a pas exécuté Prefy ni observé son trafic réseau."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Prefy",
        "content": "**Vérifiez trois points d’abord : l’accès à la bêta, la puce de votre Mac et ce qui quitte votre ordinateur quand vous utilisez un modèle local.**",
        "items": [
          "Ce qu’un coup d’œil ne montre pas : la [page des tarifs](https://prefy.com/pricing) indique une bêta fermée, précise qu’on peut déjà télécharger et essayer l’appli, et annonce des prix publics à la fin de la bêta.",
          "Limite connue : la [page macOS](https://prefy.com/download/macos) dit que l’installeur est réservé à Apple Silicon (M1 et suivants) et renvoie les Mac Intel vers l’appli web. Le [README GitHub](https://github.com/Prefy-ai/prefy) cite Apple Silicon et Intel : les deux pages de l’éditeur divergent.",
          "Prudence : la [politique de confidentialité](https://prefy.com/privacy) indique que vos requêtes sont envoyées au fournisseur d’IA choisi. Elle ne dit pas si une requête pour un modèle Ollama local transite par les serveurs de Prefy ; interrogez l’éditeur avant d’utiliser des données sensibles.",
          "Licence : la licence MIT de [Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) couvre un dépôt de référence (README, AGENTS.md, données), pas l’appli ; aucun texte de licence de l’appli n’a été trouvé.",
          "Alternatives : [AionUi](/fr/power-local-llm/aionui-review) est une appli d’agents de bureau open source, [Skales](/fr/power-local-llm/skales-review) une appli d’agents pour ordinateur et téléphone, [Avibe](/fr/power-local-llm/avibe-review) un espace d’agents auto-hébergé.",
          "Ce que cette page apporte : l’état de la bêta, la limite de puce Mac, la question de licence et la question ouverte du flux de données réunies au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Prefy."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que Prefy ?",
        "content": [
          "**Prefy se présente comme un espace de travail où plusieurs agents IA partagent une mémoire modifiable, plus de 40 connecteurs et des étapes de validation.** L’éditeur cite Claude Code, Codex, Gemini, Grok, Cursor et des modèles Ollama locaux comme fournisseurs, et dit qu’on peut passer de l’un à l’autre en pleine conversation.",
          "Selon l’éditeur, les actions qui envoient, réservent ou paient attendent votre confirmation. Des routines planifiées, un bot Telegram (@prefyagent), une place de marché de bots et un service de conciergerie humaine optionnel de Perfect.live font partie du produit. L’exploitant est Dear Innovations OÜ, en Estonie."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Où l’obtenir",
        "content": [
          "**Prefy propose des installeurs pour Mac, Windows et Linux, un APK Android et des applis web ; l’accès se fait sur invitation pendant la bêta.**"
        ],
        "columns": [
          "Plateforme",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Plateforme": "Mac",
            "Comment l’obtenir": "[prefy.com/download/macos](https://prefy.com/download/macos) : installeur .pkg, Apple Silicon (M1 et suivants), macOS 12 ou plus récent"
          },
          {
            "Plateforme": "Windows",
            "Comment l’obtenir": "[prefy.com/download/windows](https://prefy.com/download/windows) : Prefy-Setup-x64.exe, Windows 10 (1903+) ou 11, 64 bits"
          },
          {
            "Plateforme": "Linux",
            "Comment l’obtenir": "[prefy.com/download/linux](https://prefy.com/download/linux) : AppImage ou .deb pour Ubuntu 22.04+, Debian 12+, Fedora ou Arch (x64 / arm64)"
          },
          {
            "Plateforme": "Android",
            "Comment l’obtenir": "[prefy.com/download/android](https://prefy.com/download/android) : APK signé (Android 11+) ou appli web dans Chrome"
          },
          {
            "Plateforme": "iPhone",
            "Comment l’obtenir": "[prefy.com/download/ios](https://prefy.com/download/ios) : appli web dans Safari (iOS 17+) ; une version native TestFlight et App Store est décrite comme en préparation"
          },
          {
            "Plateforme": "Appli web",
            "Comment l’obtenir": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "Plateforme": "Prix",
            "Comment l’obtenir": "100 messages de départ gratuits ; prix publics après la bêta fermée, selon la [page des offres](https://prefy.com/pricing)"
          },
          {
            "Plateforme": "Conditions et confidentialité",
            "Comment l’obtenir": "[Conditions d’utilisation](https://prefy.com/terms) et [Politique de confidentialité](https://prefy.com/privacy)"
          }
        ],
        "note": "L’éditeur indique que l’appli peut être téléchargée pendant la bêta et que les invitations se demandent via sa page d’accès ; PromptQuorum n’a pas essayé de s’inscrire."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": [
          "**Ces informations viennent du site et du journal des modifications de l’éditeur ; rien n’a été testé.**"
        ],
        "items": [
          "**Mémoire partagée.** Mémoire à long terme modifiable qui, selon l’éditeur, est conservée quand vous changez de modèle dans une conversation.",
          "**Connecteurs.** Plus de 40 connecteurs MCP et OAuth 2.1, avec un coffre qui, selon l’éditeur, garde les clés hors des requêtes.",
          "**Validation.** L’envoi, la réservation et le paiement attendent votre confirmation, selon l’éditeur.",
          "**Routines et Telegram.** Tâches planifiées et bot Telegram pour les notes vocales, les photos et les validations.",
          "**Prefy Bridge.** Un compagnon Mac optionnel, notarisé par Apple, avec masque de confidentialité, verrou de reprise en main et journal d’audit, d’après le journal des modifications.",
          "**Conciergerie humaine.** Une transmission optionnelle au service Perfect.live."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [politique de confidentialité](https://prefy.com/privacy), en vigueur le 22 décembre 2026, désigne Dear Innovations OÜ, en Estonie, comme responsable du traitement et indique que vos requêtes sont envoyées au fournisseur d’IA choisi, selon les conditions propres à ce fournisseur.** Elle précise qu’il n’y a ni traceurs publicitaires ni outils d’analyse tiers.",
          "L’appli Prefy Local envoie, après l’écran d’accueil, le type de puce, le système, la RAM, la langue, le fuseau horaire, la version de l’appli et un identifiant d’installation aléatoire ; selon la politique, on peut le désactiver sur le premier écran ou dans les réglages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les pages lues ne disent pas si les requêtes pour un modèle Ollama local transitent par les serveurs de Prefy ; le [guide Ollama](https://prefy.com/guides/local-llms-with-ollama) indique seulement que les modèles locaux utilisent la même mémoire, les mêmes connecteurs et les mêmes validations. PromptQuorum n’a pas inspecté le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les personnes qui paient déjà des abonnements IA** et veulent un espace avec validation avant d’envoyer, de réserver ou de payer.",
          "**Les utilisateurs de Mac, Windows et Linux** qui veulent combiner abonnements cloud et serveur Ollama local dans une même conversation.",
          "**Ceux qui acceptent un compte hébergé** et une bêta fermée sans prix publiés."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Accès à la bêta.** Le délai d’obtention d’une invitation n’a pas été vérifié.",
          "**Trajet des données locales.** Rien n’indique si les requêtes pour les modèles locaux transitent par les serveurs de Prefy.",
          "**Déclarations de sécurité.** Le masque de confidentialité, la durée du verrou de reprise en main et le coffre sont des déclarations de l’éditeur ; aucune n’a été testée.",
          "**Bridge sous Windows.** La page de téléchargement qualifie de préversion le contrôle par Bridge sous Windows.",
          "**Qualité de l’appli.** PromptQuorum n’a exécuté aucune tâche et n’a pas installé l’appli."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Appli": "[AionUi](/fr/power-local-llm/aionui-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Appli d’agents de bureau open source pour modèles locaux ou cloud ; sans invitation"
          },
          {
            "Appli": "[Skales](/fr/power-local-llm/skales-review)",
            "Plateformes": "Windows, Mac, Linux, Android, iPhone",
            "Prix / licence": "Gratuit à usage privé / propriétaire",
            "Différence principale": "Appli d’agents avec Ollama et LM Studio ; le téléphone se couple au poste de bureau"
          },
          {
            "Appli": "[Avibe](/fr/power-local-llm/avibe-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Espace d’agents avec votre propre clé ou serveur de modèles"
          }
        ],
        "note": "Vérifiez les conditions actuelles de chaque projet ; aucun n’a été testé face à Prefy."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Prefy peut-il utiliser Ollama ?",
            "a": "Oui, selon le guide de l’éditeur : vous indiquez à Prefy un serveur Ollama local ou compatible OpenAI, et les modèles locaux utilisent la même mémoire, les mêmes connecteurs et les mêmes validations."
          },
          {
            "q": "Prefy est-il gratuit ?",
            "a": "Prefy Starter offre 100 messages (20 tout de suite et 80 après la connexion par e-mail). Les prix publics arriveront après la bêta fermée ; vos propres abonnements IA sont facturés par leurs fournisseurs, et l’éditeur dit n’ajouter aucune majoration."
          },
          {
            "q": "Prefy est-il open source ?",
            "a": "Aucun code source public ni licence open source n’a été trouvé pour l’appli. Le dépôt GitHub Prefy-ai/prefy est sous licence MIT mais contient un README, des notes pour agents et des données, pas le code de l’appli."
          },
          {
            "q": "Prefy fonctionne-t-il sur les Mac Intel ?",
            "a": "Selon la page macOS, l’installeur est réservé à Apple Silicon et renvoie les Mac Intel vers l’appli web, alors que le README GitHub cite Apple Silicon et Intel."
          },
          {
            "q": "Existe-t-il une appli iPhone ?",
            "a": "Pas encore dans un App Store : la page iOS décrit une appli web ajoutée à l’écran d’accueil via Safari, et une version native en préparation."
          },
          {
            "q": "Qui édite Prefy ?",
            "a": "Dear Innovations OÜ, en Estonie, d’après la politique de confidentialité, les conditions et la page À propos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Prefy convient aux personnes qui paient déjà des abonnements IA, veulent un espace avec étapes de validation et acceptent une bêta fermée, un compte hébergé et des prix non publiés. Si vous avez besoin d’un outil purement local ou open source, regardez [AionUi](/fr/power-local-llm/aionui-review). Avant d’envoyer des données sensibles à un modèle local via Prefy, demandez à l’éditeur si la requête transite par ses serveurs. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Prefy](https://prefy.com) — accueil, plateformes et fonctions, lu le 25 décembre 2026.",
          "[Offres et accès](https://prefy.com/pricing) — bêta fermée et état des prix.",
          "[Page de téléchargement macOS](https://prefy.com/download/macos) — Apple Silicon, .pkg et remarque sur Intel.",
          "[Guide Ollama](https://prefy.com/guides/local-llms-with-ollama) — modèles locaux.",
          "[Politique de confidentialité](https://prefy.com/privacy) — responsable du traitement et flux de données, en vigueur le 22 décembre 2026.",
          "[Conditions d’utilisation](https://prefy.com/terms) — exploitant et droit applicable.",
          "[Journal des modifications](https://prefy.com/changelog) — dernière entrée du 13 décembre 2026.",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — dépôt de référence sous licence MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Avis AionUi](/fr/power-local-llm/aionui-review) — une appli d’agents de bureau open source.",
          "[Avis Skales](/fr/power-local-llm/skales-review) — une appli d’agents pour ordinateur et téléphone.",
          "[Avis Avibe](/fr/power-local-llm/avibe-review) — un espace d’agents auto-hébergé.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Prefyレビュー：クローズドベータ、ローカルモデルは任意",
    "seoTitle": "Prefyレビュー：クローズドベータ、ローカルモデルは任意",
    "intro": "PrefyはDear Innovations OÜが提供する、Mac・Windows・Linux・Android向けのマルチモデル対応エージェント作業環境で、Webアプリ版とTelegramボットもあります。すでに契約しているAIプランを使えるほか、ローカルのOllamaサーバーも利用できます。更新履歴の最新エントリは2026年12月13日付です。このレビューは、開発元のウェブサイト、プライバシーポリシー、利用規約、GitHubの参考リポジトリを2026年12月25日に読んだ内容に基づいており、PromptQuorumはインストールも動作確認もしていません。",
    "metaDescription": "Prefyは招待制クローズドベータのエージェント作業環境。ローカルOllamaは任意、Mac版はApple Silicon専用で、正式な料金は未公開です。",
    "twitterDescription": "Prefy：手持ちのAIプランやローカルOllamaサーバーで使える、クローズドベータのエージェント作業環境。導入前にベータの状況、Mac対応、データの流れを確認しましょう。",
    "audience": "すでにAIプランを契約していて、1つのエージェント作業環境を探している方。インストール前に、何がローカルで何がホスト型かを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "prefy レビュー",
      "prefy ollama",
      "prefy AIエージェント 作業環境",
      "prefy ベータ",
      "prefy プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefyはホスト型のエージェント作業環境で、ローカルのOllamaサーバーにも処理を回せますが、ローカルモデルは標準ではなく選択肢の1つです。** **招待制のクローズドベータで、正式な料金はまだなく、Mac版はApple Siliconが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Prefyはローカル完結のAIアプリですか？",
        "answer": "一部のみです。PrefyはローカルのOllamaモデルにも接続できますが、開発元によればアカウント・メモリ・コネクタはデバイス間で同期され、主な使い方は手持ちのクラウドAIプランです。",
        "bullets": [
          "開発元のガイドによると、Ollamaやその他のOpenAI互換サーバーに接続できます。",
          "招待制のクローズドベータ。料金はベータ終了後に公開され、Prefy Starterでは100メッセージを使えます。",
          "アプリの公開ソースコードもライセンス文も見つかりませんでした。GitHubのMITライセンスのリポジトリにあるのは参考資料で、アプリのコードではありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "要点",
        "anchor": "quick-answer"
      },
      {
        "label": "Prefyをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Prefyとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "開発元が説明する機能",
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
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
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
            "text": "Prefyは、AIエージェントが1つのメモリ、コネクタ、承認ステップを共有する作業環境で、契約済みのAIプランまたはローカルのOllamaサーバーで動かします。"
          },
          {
            "type": "plain-terms",
            "text": "サインインして、手持ちのAIプランかローカルモデルをつなぎ、開発元の説明では、送信・予約・支払いの前に承認を求めるエージェントにタスクを任せます。"
          }
        ],
        "items": [
          "対応環境：Mac（Apple Silicon）、Windows、Linux、Androidのアプリに加え、Webアプリ、iPhone向けWebアプリ、Telegramボット。",
          "モデル：開発元によると、Claude、Codex、Gemini、Grok、Cursor、ローカルのOllama。",
          "料金：100メッセージ付きのクローズドベータ。正式な料金はベータ終了後に公開。",
          "ライセンス：アプリの公開ソースコードもライセンス文も見つかりませんでした。GitHubのMITリポジトリは参考資料です。",
          "更新状況：更新履歴の最新エントリは2026年12月13日付。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元のウェブサイト、プライバシーポリシー、利用規約、GitHubリポジトリを2026年12月25日に読んだ内容に基づきます。PromptQuorumはPrefyを実行しておらず、ネットワーク通信も確認していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Prefyをインストールする前に",
        "content": "**まず3点を確認してください：ベータへの参加方法、お使いのMacのチップ、ローカルモデル利用時にパソコンの外へ出る情報です。**",
        "items": [
          "ざっと見ただけでは分からない点：[料金ページ](https://prefy.com/pricing)には、クローズドベータであること、すでにダウンロードして試せること、正式な料金はベータ終了時に公開されることが書かれています。",
          "既知の制限：[macOSのページ](https://prefy.com/download/macos)では、インストーラーはApple Silicon（M1以降）専用で、IntelのMacにはWebアプリを案内しています。一方、[GitHubのREADME](https://github.com/Prefy-ai/prefy)にはApple SiliconとIntelの両方と書かれており、開発元の2つのページで記述が食い違っています。",
          "注意点：[プライバシーポリシー](https://prefy.com/privacy)によると、プロンプトは選んだAIプロバイダーに送られます。ローカルのOllamaモデル向けのプロンプトがPrefyのサーバーを経由するかは書かれていないため、機密性の高い内容を扱う前に開発元へ確認してください。",
          "ライセンス：[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy)のMITライセンスは参考用リポジトリ（README、AGENTS.md、データ）に適用されるもので、アプリ本体ではありません。アプリ自体のライセンス文は見つかりませんでした。",
          "代替：[AionUi](/ja/power-local-llm/aionui-review)はオープンソースのデスクトップ向けエージェントアプリ、[Skales](/ja/power-local-llm/skales-review)はデスクトップとスマホ向けのエージェントアプリ、[Avibe](/ja/power-local-llm/avibe-review)は自分で運用するエージェント作業環境です。",
          "このページで分かること：ベータの状況、Macのチップ制限、ライセンスの疑問点、未解明のデータの流れを1か所にまとめました。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはPrefyをインストールも動作確認もしていません。"
      },
      "overview": {
        "id": "what-is",
        "title": "Prefyとは",
        "content": [
          "**Prefyは、複数のAIエージェントが編集可能な1つのメモリ、40以上のコネクタ、承認ステップを共有する作業環境をうたっています。** 開発元はClaude Code、Codex、Gemini、Grok、Cursor、ローカルのOllamaモデルをプロバイダーとして挙げ、スレッドの途中でも切り替えられると説明しています。",
          "開発元によると、送信・予約・支払いを行う操作は、ユーザーのタップを待ちます。定期実行ルーティン、Telegramボット（@prefyagent）、ボットのマーケットプレイス、Perfect.liveによる任意の人間コンシェルジュサービスも製品に含まれます。運営はエストニアのDear Innovations OÜです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**PrefyにはMac・Windows・Linux用インストーラー、Android用APK、Webアプリがあり、ベータ期間中は招待制です。**"
        ],
        "columns": [
          "環境",
          "入手方法"
        ],
        "rows": [
          {
            "環境": "Mac",
            "入手方法": "[prefy.com/download/macos](https://prefy.com/download/macos)：.pkgインストーラー、Apple Silicon（M1以降）、macOS 12以降"
          },
          {
            "環境": "Windows",
            "入手方法": "[prefy.com/download/windows](https://prefy.com/download/windows)：Prefy-Setup-x64.exe、Windows 10（1903以降）または11、64ビット"
          },
          {
            "環境": "Linux",
            "入手方法": "[prefy.com/download/linux](https://prefy.com/download/linux)：Ubuntu 22.04+、Debian 12+、Fedora、Arch向けのAppImageまたは.deb（x64 / arm64）"
          },
          {
            "環境": "Android",
            "入手方法": "[prefy.com/download/android](https://prefy.com/download/android)：署名済みAPK（Android 11以降）、またはChromeのWebアプリ"
          },
          {
            "環境": "iPhone",
            "入手方法": "[prefy.com/download/ios](https://prefy.com/download/ios)：SafariのWebアプリ（iOS 17以降）。TestFlightとApp Storeのネイティブ版は準備中と記載"
          },
          {
            "環境": "Webアプリ",
            "入手方法": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "環境": "料金",
            "入手方法": "100メッセージは無料。正式な料金はクローズドベータ終了後（[プランのページ](https://prefy.com/pricing)による）"
          },
          {
            "環境": "規約とプライバシー",
            "入手方法": "[利用規約](https://prefy.com/terms)と[プライバシーポリシー](https://prefy.com/privacy)"
          }
        ],
        "note": "開発元は、ベータ期間中もアプリをダウンロードでき、招待はアクセスページから申請すると説明しています。PromptQuorumは申し込みを試していません。"
      },
      "features": {
        "id": "key-features",
        "title": "開発元が説明する機能",
        "content": [
          "**以下は開発元のウェブサイトと更新履歴に基づく内容で、いずれも動作確認はしていません。**"
        ],
        "items": [
          "**共有メモリ。** 編集できる長期メモリで、開発元によると、スレッド内でモデルを切り替えても保持されます。",
          "**コネクタ。** 40以上のMCP／OAuth 2.1コネクタ。開発元によると、鍵はプロンプトに入れず金庫で管理されます。",
          "**承認ゲート。** 送信・予約・支払いはユーザーのタップを待つと、開発元は説明しています。",
          "**ルーティンとTelegram。** 定期タスクと、音声メモ・写真・承認に使えるTelegramボット。",
          "**Prefy Bridge。** Appleの公証を受けた任意のMac用コンパニオンで、更新履歴によるとプライバシーマスク、人間による操作の即時奪還ロック、監査ログを備えます。",
          "**人間のコンシェルジュ。** Perfect.liveサービスへの任意の引き継ぎ。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年12月22日施行の[プライバシーポリシー](https://prefy.com/privacy)は、エストニアのDear Innovations OÜを管理者とし、プロンプトは選んだAIプロバイダーに、そのプロバイダー自身の規約のもとで送られると述べています。** 広告トラッカーや第三者の解析ツールは使わないとも記されています。",
          "Prefy Localアプリは、ウェルカム画面の後に、チップの種類、OS、RAM、言語、タイムゾーン、アプリのバージョン、ランダムなインストールIDを送信します。ポリシーによると、最初の画面または設定でオフにできます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "確認したページには、ローカルのOllamaモデル向けのプロンプトがPrefyのサーバーを経由するかどうかが書かれていません。[Ollamaガイド](https://prefy.com/guides/local-llms-with-ollama)には、ローカルモデルも同じメモリ、コネクタ、承認ゲートを使うとだけあります。PromptQuorumはネットワーク通信を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**すでにAIプランを契約している人**で、送信・予約・支払いに承認ステップのある作業環境がほしい方。",
          "**Mac・Windows・Linuxのユーザー**で、クラウドのプランとローカルのOllamaサーバーを同じスレッドで使い分けたい方。",
          "**ホスト型アカウントを受け入れられる人**で、料金未公開のクローズドベータでも構わない方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**ベータへの参加。** 招待がどのくらいの早さで届くかは確認していません。",
          "**ローカルモデルのデータ経路。** ローカルモデル向けのプロンプトがPrefyのサーバーを経由するかは明記されていません。",
          "**安全性に関する説明。** プライバシーマスク、人間による奪還ロックの時間、金庫は開発元の説明で、いずれも検証していません。",
          "**WindowsのBridge。** ダウンロードページはWindowsのBridge操作をプレビューと記載しています。",
          "**アプリの品質。** PromptQuorumはタスクを実行しておらず、アプリもインストールしていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "料金／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[AionUi](/ja/power-local-llm/aionui-review)",
            "対応環境": "macOS、Windows、Linux",
            "料金／ライセンス": "無料／Apache-2.0",
            "主な違い": "ローカルまたはクラウドのモデルで使えるオープンソースのデスクトップ向けエージェントアプリ。招待は不要"
          },
          {
            "アプリ": "[Skales](/ja/power-local-llm/skales-review)",
            "対応環境": "Windows、Mac、Linux、Android、iPhone",
            "料金／ライセンス": "個人利用は無料／独自ライセンス",
            "主な違い": "OllamaとLM Studioに対応するエージェントアプリ。スマホがデスクトップとペアリング"
          },
          {
            "アプリ": "[Avibe](/ja/power-local-llm/avibe-review)",
            "対応環境": "macOS、Windows、Linux",
            "料金／ライセンス": "無料／MIT",
            "主な違い": "自分のキーまたはモデルサーバーで使うエージェント作業環境"
          }
        ],
        "note": "各プロジェクトの最新の規約を確認してください。Prefyとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PrefyでOllamaは使えますか？",
            "a": "はい、開発元のガイドによると、ローカルのOllamaまたはOpenAI互換サーバーをPrefyに指定でき、ローカルモデルも同じメモリ、コネクタ、承認ゲートを使います。"
          },
          {
            "q": "Prefyは無料ですか？",
            "a": "Prefy Starterでは100メッセージ（すぐに20、メールでサインイン後に80）を使えます。正式な料金はクローズドベータ終了後に公開されます。手持ちのAIプランは各プロバイダーが請求し、開発元は上乗せしないと説明しています。"
          },
          {
            "q": "Prefyはオープンソースですか？",
            "a": "アプリの公開ソースコードもオープンソースライセンスも見つかりませんでした。GitHubのPrefy-ai/prefyはMITライセンスですが、中身はREADME、エージェント向けメモ、データで、アプリのコードではありません。"
          },
          {
            "q": "IntelのMacでも動きますか？",
            "a": "macOSのページではインストーラーはApple Silicon専用で、IntelのMacにはWebアプリを案内しています。一方、GitHubのREADMEにはApple SiliconとIntelの両方と書かれています。"
          },
          {
            "q": "iPhoneアプリはありますか？",
            "a": "まだアプリストアにはありません。iOSのページには、Safariでホーム画面に追加するWebアプリと、準備中のネイティブ版が記載されています。"
          },
          {
            "q": "Prefyを作っているのは誰ですか？",
            "a": "プライバシーポリシー、利用規約、会社概要ページによると、エストニアのDear Innovations OÜです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Prefyは、すでにAIプランを契約していて、承認ステップのある1つの作業環境がほしく、クローズドベータ、ホスト型アカウント、料金未公開を受け入れられる人に向いています。ローカル完結のツールやオープンソースが必要なら[AionUi](/ja/power-local-llm/aionui-review)を検討してください。Prefy経由でローカルモデルに機密性の高い内容を送る前に、プロンプトが同社のサーバーを通るかを開発元に確認してください。PromptQuorumは動作確認をしていません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Prefyのウェブサイト](https://prefy.com) — トップページ、対応環境、機能。2026年12月25日に確認。",
          "[プランとアクセス](https://prefy.com/pricing) — クローズドベータと料金の状況。",
          "[macOSダウンロードページ](https://prefy.com/download/macos) — Apple Silicon、.pkg、Intelに関する注記。",
          "[Ollamaガイド](https://prefy.com/guides/local-llms-with-ollama) — ローカルモデル。",
          "[プライバシーポリシー](https://prefy.com/privacy) — 管理者とデータの流れ。2026年12月22日施行。",
          "[利用規約](https://prefy.com/terms) — 運営者と準拠法。",
          "[更新履歴](https://prefy.com/changelog) — 最新エントリは2026年12月13日付。",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — MITライセンスの参考用リポジトリ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AionUiレビュー](/ja/power-local-llm/aionui-review) — オープンソースのデスクトップ向けエージェントアプリ。",
          "[Skalesレビュー](/ja/power-local-llm/skales-review) — デスクトップとスマホ向けのエージェントアプリ。",
          "[Avibeレビュー](/ja/power-local-llm/avibe-review) — 自分で運用するエージェント作業環境。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "Prefy评测：封闭测试中，本地Ollama模型为可选项",
    "seoTitle": "Prefy评测：封闭测试中，本地Ollama模型为可选项",
    "intro": "Prefy是Dear Innovations OÜ推出的多模型智能体工作区，支持Mac、Windows、Linux和Android，另有网页版和Telegram机器人。它可以使用你已经订阅的AI套餐，也能接入本地Ollama服务器。更新日志的最新条目日期为2026年12月13日。本评测基于开发方的官网、隐私政策、服务条款和GitHub参考仓库，阅读于2026年12月25日；PromptQuorum没有安装或测试过它。",
    "metaDescription": "Prefy是需邀请的封闭测试智能体工作区。可选接入本地Ollama，Mac版仅支持Apple Silicon，正式价格尚未公布，使用前请先核对数据流向。",
    "twitterDescription": "Prefy：封闭测试中的智能体工作区，可用你自己的AI订阅或本地Ollama服务器。安装前请先确认测试资格、Mac支持和数据流向。",
    "audience": "已经订阅AI套餐、想用一个统一智能体工作区的人，以及安装前想弄清哪些在本地、哪些由云端托管的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "prefy 评测",
      "prefy ollama",
      "prefy AI智能体工作区",
      "prefy 内测",
      "prefy 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefy是一个托管式智能体工作区，也可以把任务交给本地Ollama服务器；本地模型是可选项，不是默认方式。** **它处于需邀请的封闭测试阶段，尚无公开价格，Mac版需要Apple Silicon。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Prefy是纯本地的AI应用吗？",
        "answer": "只是部分如此。Prefy可以连接本地Ollama模型，但开发方称账户、记忆和连接器会在你的设备之间同步，主要用法是接入你自己的云端AI套餐。",
        "bullets": [
          "根据开发方的指南，可以连接Ollama和其他兼容OpenAI的服务器。",
          "需邀请的封闭测试：公开价格在测试结束后公布，Prefy Starter提供100条消息。",
          "我们没有找到应用的公开源代码或许可文本；GitHub上采用MIT许可的仓库只有参考文档，不含应用代码。"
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
        "label": "安装Prefy之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Prefy是什么",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "开发方描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们未能核实的内容",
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
            "text": "Prefy是一个工作区，多个AI智能体共享同一份记忆、连接器和审批步骤，使用你已订阅的AI套餐或本地Ollama服务器。"
          },
          {
            "type": "plain-terms",
            "text": "你登录后接入自己的AI套餐或本地模型，把任务交给智能体；据开发方称，发送、预订或付款之前，它们会先请你确认。"
          }
        ],
        "items": [
          "平台：Mac（Apple Silicon）、Windows、Linux和Android应用，另有网页版、iPhone网页版和Telegram机器人。",
          "模型：据开发方称，支持Claude、Codex、Gemini、Grok、Cursor和本地Ollama。",
          "价格：封闭测试，含100条起始消息；公开价格在测试结束后公布。",
          "许可：未找到应用的公开源代码或许可文本；GitHub上的MIT仓库只含参考文档。",
          "维护：更新日志的最新条目日期为2026年12月13日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据开发方的官网、隐私政策、服务条款和GitHub仓库，阅读于2026年12月25日。PromptQuorum没有运行Prefy，也没有观察其网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装Prefy之前",
        "content": "**先确认三件事：能否获得测试资格、你的Mac芯片，以及使用本地模型时有哪些数据会离开你的电脑。**",
        "items": [
          "快速浏览看不到的内容：[价格页面](https://prefy.com/pricing)说明Prefy处于封闭测试，现在已可下载试用，公开价格在测试结束时公布。",
          "已知限制：[macOS页面](https://prefy.com/download/macos)称安装包仅支持Apple Silicon（M1及更新），并让Intel Mac改用网页版。[GitHub README](https://github.com/Prefy-ai/prefy)却写着支持Apple Silicon和Intel，开发方的两个页面说法不一致。",
          "需要留意：[隐私政策](https://prefy.com/privacy)称你的提示词会发送给你选择的AI提供商。它没有说明发给本地Ollama模型的提示词是否经过Prefy的服务器，处理敏感内容前请先向开发方询问。",
          "许可：[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy)中的MIT许可适用于一个参考仓库（README、AGENTS.md、数据），并不适用于应用本身；我们没有找到应用的许可文本。",
          "替代方案：[AionUi](/zh/power-local-llm/aionui-review)是开源桌面智能体应用，[Skales](/zh/power-local-llm/skales-review)是桌面和手机智能体应用，[Avibe](/zh/power-local-llm/avibe-review)是自行运行的智能体工作区。",
          "本页的补充：把测试状态、Mac芯片限制、许可疑问和尚未说明的数据流向放在一处。"
        ],
        "note": "阅读于2026年12月25日；PromptQuorum没有安装或测试过Prefy。"
      },
      "overview": {
        "id": "what-is",
        "title": "Prefy是什么",
        "content": [
          "**Prefy自称是一个工作区，多个AI智能体共享一份可编辑的记忆、40多个连接器和审批步骤。** 开发方列出Claude Code、Codex、Gemini、Grok、Cursor和本地Ollama模型作为提供商，并称可以在对话中途切换。",
          "据开发方称，涉及发送、预订或付款的操作会等你点按确认。定时例行任务、Telegram机器人（@prefyagent）、机器人市场，以及Perfect.live提供的可选真人礼宾服务都是产品的一部分。运营方是爱沙尼亚的Dear Innovations OÜ。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**Prefy提供Mac、Windows和Linux安装包、Android APK以及网页版；测试期间需凭邀请使用。**"
        ],
        "columns": [
          "平台",
          "获取方式"
        ],
        "rows": [
          {
            "平台": "Mac",
            "获取方式": "[prefy.com/download/macos](https://prefy.com/download/macos)：.pkg安装包，Apple Silicon（M1及更新），macOS 12或更高版本"
          },
          {
            "平台": "Windows",
            "获取方式": "[prefy.com/download/windows](https://prefy.com/download/windows)：Prefy-Setup-x64.exe，Windows 10（1903+）或11，64位"
          },
          {
            "平台": "Linux",
            "获取方式": "[prefy.com/download/linux](https://prefy.com/download/linux)：适用于Ubuntu 22.04+、Debian 12+、Fedora或Arch的AppImage或.deb（x64 / arm64）"
          },
          {
            "平台": "Android",
            "获取方式": "[prefy.com/download/android](https://prefy.com/download/android)：已签名APK（Android 11+），或在Chrome中使用网页版"
          },
          {
            "平台": "iPhone",
            "获取方式": "[prefy.com/download/ios](https://prefy.com/download/ios)：在Safari中使用网页版（iOS 17+）；原生TestFlight和App Store版本被描述为筹备中"
          },
          {
            "平台": "网页版",
            "获取方式": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "平台": "价格",
            "获取方式": "100条起始消息免费；公开价格在封闭测试结束后公布，见[方案页面](https://prefy.com/pricing)"
          },
          {
            "平台": "条款与隐私",
            "获取方式": "[服务条款](https://prefy.com/terms)和[隐私政策](https://prefy.com/privacy)"
          }
        ],
        "note": "开发方称测试期间可以下载应用，邀请需通过其访问页面申请；PromptQuorum没有尝试注册。"
      },
      "features": {
        "id": "key-features",
        "title": "开发方描述的功能",
        "content": [
          "**以下内容来自开发方的官网和更新日志，均未经过测试。**"
        ],
        "items": [
          "**共享记忆。** 可编辑的长期记忆，据开发方称，在对话中切换模型后依然保留。",
          "**连接器。** 40多个MCP和OAuth 2.1连接器，开发方称密钥存放在保险库中，不会进入提示词。",
          "**审批关卡。** 据开发方称，发送、预订和付款都会等你确认。",
          "**例行任务与Telegram。** 定时任务，以及可处理语音留言、照片和审批的Telegram机器人。",
          "**Prefy Bridge。** 可选的Mac配套程序，已通过苹果公证；据更新日志，带有隐私遮罩、真人接管锁和审计日志。",
          "**真人礼宾。** 可选地转交给Perfect.live服务。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**自2026年12月22日起生效的[隐私政策](https://prefy.com/privacy)，把爱沙尼亚的Dear Innovations OÜ列为数据控制方，并称你的提示词会发送给你所选的AI提供商，适用该提供商自己的条款。** 政策还称没有广告追踪器，也不使用第三方分析工具。",
          "Prefy Local应用在欢迎界面之后会发送芯片类型、操作系统、内存、系统语言、时区、应用版本和一个随机安装ID；政策称可在第一屏或设置中关闭。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们读到的页面没有说明发给本地Ollama模型的提示词是否经过Prefy的服务器；[Ollama指南](https://prefy.com/guides/local-llms-with-ollama)只说本地模型使用同一份记忆、连接器和审批关卡。PromptQuorum没有检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**已经订阅AI套餐的人**，想要一个在发送、预订和付款前设有审批步骤的工作区。",
          "**Mac、Windows和Linux用户**，想在同一个对话里混用云端套餐和本地Ollama服务器。",
          "**能接受托管账户的人**，并且不介意封闭测试和尚未公布的价格。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**测试资格。** 我们没有核实邀请发放的速度。",
          "**本地模型的数据路径。** 发给本地模型的提示词是否经过Prefy的服务器，没有说明。",
          "**安全方面的说法。** 隐私遮罩、真人接管锁的时间和保险库都是开发方的说法，均未经测试。",
          "**Windows版Bridge。** 下载页称Windows的Bridge控制目前处于预览阶段。",
          "**应用质量。** PromptQuorum没有执行任务，也没有安装该应用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[AionUi](/zh/power-local-llm/aionui-review)",
            "平台": "macOS、Windows、Linux",
            "价格／许可": "免费／Apache-2.0",
            "主要区别": "开源桌面智能体应用，可用本地或云端模型；无需邀请"
          },
          {
            "应用": "[Skales](/zh/power-local-llm/skales-review)",
            "平台": "Windows、Mac、Linux、Android、iPhone",
            "价格／许可": "个人使用免费／专有",
            "主要区别": "支持Ollama和LM Studio的智能体应用；手机与桌面配对"
          },
          {
            "应用": "[Avibe](/zh/power-local-llm/avibe-review)",
            "平台": "macOS、Windows、Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "使用你自己的密钥或模型服务器的智能体工作区"
          }
        ],
        "note": "请查看各项目当前的条款；以上均未与Prefy进行对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Prefy能用Ollama吗？",
            "a": "可以，据开发方的指南：把Prefy指向本地Ollama或兼容OpenAI的服务器即可，本地模型使用同一份记忆、连接器和审批关卡。"
          },
          {
            "q": "Prefy免费吗？",
            "a": "Prefy Starter提供100条消息（立即可用20条，用邮箱登录后再得80条）。公开价格将在封闭测试结束后公布；你自己的AI套餐由各提供商收费，开发方称不加价。"
          },
          {
            "q": "Prefy是开源的吗？",
            "a": "我们没有找到应用的公开源代码或开源许可。GitHub仓库Prefy-ai/prefy采用MIT许可，但内容是README、智能体说明和数据，不是应用代码。"
          },
          {
            "q": "Prefy能在Intel Mac上运行吗？",
            "a": "macOS页面称安装包仅支持Apple Silicon，让Intel Mac使用网页版；GitHub README则写着支持Apple Silicon和Intel。"
          },
          {
            "q": "有iPhone应用吗？",
            "a": "目前还没有上架应用商店：iOS页面介绍的是通过Safari添加到主屏幕的网页版，以及筹备中的原生版本。"
          },
          {
            "q": "Prefy由谁开发？",
            "a": "据隐私政策、服务条款和“关于”页面，是爱沙尼亚的Dear Innovations OÜ。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Prefy适合已经订阅AI套餐、想要带审批步骤的统一工作区，并且能接受封闭测试、托管账户和价格未公布的人。如果你需要纯本地工具或开源软件，请看[AionUi](/zh/power-local-llm/aionui-review)。通过Prefy向本地模型发送敏感内容之前，请先向开发方确认提示词是否会经过其服务器。PromptQuorum没有测试过它。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Prefy官网](https://prefy.com) — 首页、平台和功能，阅读于2026年12月25日。",
          "[方案与访问](https://prefy.com/pricing) — 封闭测试和价格状态。",
          "[macOS下载页](https://prefy.com/download/macos) — Apple Silicon、.pkg以及Intel说明。",
          "[Ollama指南](https://prefy.com/guides/local-llms-with-ollama) — 本地模型。",
          "[隐私政策](https://prefy.com/privacy) — 数据控制方与数据流向，2026年12月22日起生效。",
          "[服务条款](https://prefy.com/terms) — 运营方与适用法律。",
          "[更新日志](https://prefy.com/changelog) — 最新条目日期为2026年12月13日。",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — 采用MIT许可的参考仓库。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[AionUi评测](/zh/power-local-llm/aionui-review) — 开源桌面智能体应用。",
          "[Skales评测](/zh/power-local-llm/skales-review) — 桌面和手机智能体应用。",
          "[Avibe评测](/zh/power-local-llm/avibe-review) — 自行运行的智能体工作区。",
          "[本地AI软件目录](/zh/directory) — 本地AI工具的完整目录。"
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
    "title": "Prefy: beta cerrada y modelos locales opcionales",
    "seoTitle": "Prefy: beta cerrada y modelos locales opcionales",
    "intro": "Prefy es un espacio de trabajo de agentes multimodelo de Dear Innovations OÜ para Mac, Windows, Linux y Android, con aplicación web y un bot de Telegram. Funciona con los planes de IA que ya pagas y también puede usar un servidor Ollama local. La entrada más reciente del registro de cambios es del 13 de diciembre de 2026. Esta reseña se basa en el sitio web, la política de privacidad, las condiciones y el repositorio de referencia de GitHub del fabricante, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Prefy es un espacio de agentes en beta cerrada por invitación. Ollama local es opcional, la app de Mac exige Apple Silicon y aún no hay precios públicos.",
    "twitterDescription": "Prefy: espacio de agentes en beta cerrada, con tus planes de IA o un servidor Ollama local. Revisa antes el acceso a la beta, el soporte de Mac y el flujo de datos.",
    "audience": "Personas que ya pagan planes de IA, quieren un único espacio de agentes y desean saber qué es local y qué está alojado antes de instalar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "prefy reseña",
      "prefy ollama",
      "prefy espacio de trabajo agentes ia",
      "prefy beta",
      "prefy privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefy es un espacio de agentes alojado que también puede enviar trabajo a un servidor Ollama local; los modelos locales son una opción, no lo habitual.** **Está en una beta cerrada por invitación, sin precios públicos todavía, y su app de Mac exige Apple Silicon.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Prefy es una app de IA local?",
        "answer": "En parte. Prefy puede conectarse a modelos locales de Ollama, pero el fabricante dice que la cuenta, la memoria y los conectores se sincronizan entre tus dispositivos, y su vía principal son tus propios planes de IA en la nube.",
        "bullets": [
          "Ollama y otros servidores compatibles con OpenAI pueden conectarse, según la guía del fabricante.",
          "Beta cerrada por invitación: los precios públicos llegarán tras la beta y Prefy Starter da 100 mensajes.",
          "No se encontró código fuente público ni licencia de código abierto para la app; el repositorio de GitHub con licencia MIT contiene documentos de referencia, no el código de la app."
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
        "label": "Antes de instalar Prefy",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Prefy?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describe el fabricante",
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
            "text": "Prefy es un espacio de trabajo donde agentes de IA comparten memoria, conectores y pasos de aprobación, con los planes de IA que ya pagas o un servidor Ollama local."
          },
          {
            "type": "plain-terms",
            "text": "Inicias sesión, conectas tus planes de IA o un modelo local y das tareas a agentes que, según el fabricante, piden tu aprobación antes de enviar, reservar o pagar."
          }
        ],
        "items": [
          "Plataformas: apps para Mac (Apple Silicon), Windows, Linux y Android, además de una app web, una app web para iPhone y un bot de Telegram.",
          "Modelos: Claude, Codex, Gemini, Grok, Cursor y Ollama local, según el fabricante.",
          "Precio: beta cerrada con 100 mensajes iniciales; los precios públicos se publicarán tras la beta.",
          "Licencia: no se encontró código fuente público ni licencia de la app; el repositorio MIT de GitHub contiene documentos de referencia.",
          "Mantenimiento: la entrada más reciente del registro de cambios es del 13 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, la política de privacidad, las condiciones y el repositorio de GitHub del fabricante, leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Prefy ni ha observado su tráfico de red."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Prefy",
        "content": "**Comprueba tres cosas primero: el acceso a la beta, el chip de tu Mac y qué sale de tu equipo cuando usas un modelo local.**",
        "items": [
          "Lo que una ojeada no muestra: la [página de precios](https://prefy.com/pricing) dice que Prefy está en beta cerrada, que ya puedes descargarlo y probarlo, y que los precios públicos llegan cuando termine la beta.",
          "Límite conocido: la [página de macOS](https://prefy.com/download/macos) dice que el instalador es solo para Apple Silicon (M1 y posteriores) y manda los Mac con Intel a la app web. El [README de GitHub](https://github.com/Prefy-ai/prefy) dice Apple Silicon e Intel, así que las dos páginas del fabricante no coinciden.",
          "Cuidado: la [política de privacidad](https://prefy.com/privacy) dice que tus prompts se envían al proveedor de IA que elijas. No aclara si un prompt para un modelo local de Ollama pasa por los servidores de Prefy; pregunta al fabricante antes de usar material sensible.",
          "Licencia: la licencia MIT de [Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) cubre un repositorio de referencia (README, AGENTS.md, datos), no la app; no se encontró texto de licencia de la app.",
          "Alternativas: [AionUi](/es/power-local-llm/aionui-review) es una app de agentes de escritorio de código abierto, [Skales](/es/power-local-llm/skales-review) una app de agentes para escritorio y móvil, [Avibe](/es/power-local-llm/avibe-review) un espacio de agentes que gestionas tú.",
          "Lo que aporta esta página: el estado de la beta, el límite del chip de Mac, la duda sobre la licencia y la pregunta abierta sobre el flujo de datos, juntos."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Prefy."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Prefy?",
        "content": [
          "**Prefy se presenta como un espacio de trabajo donde varios agentes de IA comparten una memoria editable, más de 40 conectores y pasos de aprobación.** El fabricante cita Claude Code, Codex, Gemini, Grok, Cursor y modelos locales de Ollama como proveedores y dice que puedes cambiar de uno a otro en mitad de un hilo.",
          "Según el fabricante, las acciones que envían, reservan o pagan esperan tu confirmación. Rutinas programadas, un bot de Telegram (@prefyagent), un mercado de bots y un servicio opcional de conserjería humana de Perfect.live forman parte del producto. El operador es Dear Innovations OÜ, en Estonia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**Prefy ofrece instaladores para Mac, Windows y Linux, un APK de Android y apps web; el acceso es por invitación durante la beta.**"
        ],
        "columns": [
          "Plataforma",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Plataforma": "Mac",
            "Cómo conseguirlo": "[prefy.com/download/macos](https://prefy.com/download/macos): instalador .pkg, Apple Silicon (M1 y posteriores), macOS 12 o superior"
          },
          {
            "Plataforma": "Windows",
            "Cómo conseguirlo": "[prefy.com/download/windows](https://prefy.com/download/windows): Prefy-Setup-x64.exe, Windows 10 (1903+) u 11, 64 bits"
          },
          {
            "Plataforma": "Linux",
            "Cómo conseguirlo": "[prefy.com/download/linux](https://prefy.com/download/linux): AppImage o .deb para Ubuntu 22.04+, Debian 12+, Fedora o Arch (x64 / arm64)"
          },
          {
            "Plataforma": "Android",
            "Cómo conseguirlo": "[prefy.com/download/android](https://prefy.com/download/android): APK firmado (Android 11+) o la app web en Chrome"
          },
          {
            "Plataforma": "iPhone",
            "Cómo conseguirlo": "[prefy.com/download/ios](https://prefy.com/download/ios): app web en Safari (iOS 17+); una versión nativa por TestFlight y App Store se describe como en preparación"
          },
          {
            "Plataforma": "App web",
            "Cómo conseguirlo": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "Plataforma": "Precio",
            "Cómo conseguirlo": "100 mensajes iniciales gratis; precios públicos tras la beta cerrada, según la [página de planes](https://prefy.com/pricing)"
          },
          {
            "Plataforma": "Condiciones y privacidad",
            "Cómo conseguirlo": "[Condiciones del servicio](https://prefy.com/terms) y [Política de privacidad](https://prefy.com/privacy)"
          }
        ],
        "note": "El fabricante dice que la app puede descargarse durante la beta y que las invitaciones se piden en su página de acceso; PromptQuorum no intentó registrarse."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describe el fabricante",
        "content": [
          "**Esto proviene del sitio web y del registro de cambios del fabricante; nada se probó.**"
        ],
        "items": [
          "**Memoria compartida.** Memoria a largo plazo editable que, según el fabricante, se mantiene al cambiar de modelo en un hilo.",
          "**Conectores.** Más de 40 conectores MCP y OAuth 2.1, con una bóveda que, según el fabricante, mantiene las claves fuera de los prompts.",
          "**Aprobaciones.** Enviar, reservar y pagar esperan tu confirmación, según el fabricante.",
          "**Rutinas y Telegram.** Tareas programadas y un bot de Telegram para notas de voz, fotos y aprobaciones.",
          "**Prefy Bridge.** Un acompañante opcional para Mac, notarizado por Apple, con máscara de privacidad, bloqueo de toma de control humana y registro de auditoría, según el registro de cambios.",
          "**Conserjería humana.** Una derivación opcional al servicio Perfect.live."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [política de privacidad](https://prefy.com/privacy), vigente desde el 22 de diciembre de 2026, nombra a Dear Innovations OÜ, en Estonia, como responsable y dice que tus prompts se envían al proveedor de IA que elijas, bajo las condiciones de ese proveedor.** Afirma que no hay rastreadores publicitarios ni analítica de terceros.",
          "La app Prefy Local envía, tras la pantalla de bienvenida, el tipo de chip, el sistema operativo, la RAM, el idioma, la zona horaria, la versión de la app y un identificador de instalación aleatorio; según la política, puedes desactivarlo en la primera pantalla o en los ajustes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las páginas leídas no dicen si los prompts para un modelo local de Ollama pasan por los servidores de Prefy; la [guía de Ollama](https://prefy.com/guides/local-llms-with-ollama) solo dice que los modelos locales usan la misma memoria, los mismos conectores y las mismas aprobaciones. PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes ya pagan planes de IA** y quieren un espacio con pasos de aprobación para enviar, reservar y pagar.",
          "**Usuarios de Mac, Windows y Linux** que quieren combinar planes en la nube con un servidor Ollama local en un mismo hilo.",
          "**Quienes aceptan una cuenta alojada** y una beta cerrada sin precios publicados."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Acceso a la beta.** No se comprobó con qué rapidez se conceden las invitaciones.",
          "**Ruta de datos de los modelos locales.** No se indica si los prompts para modelos locales pasan por los servidores de Prefy.",
          "**Afirmaciones de seguridad.** La máscara de privacidad, el tiempo del bloqueo de toma de control y la bóveda son declaraciones del fabricante; ninguna se probó.",
          "**Bridge en Windows.** La página de descarga llama versión preliminar al control de Bridge en Windows.",
          "**Calidad de la app.** PromptQuorum no ejecutó tareas ni instaló la app."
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
            "App": "[AionUi](/es/power-local-llm/aionui-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "App de agentes de escritorio de código abierto para modelos locales o en la nube; sin invitación"
          },
          {
            "App": "[Skales](/es/power-local-llm/skales-review)",
            "Plataformas": "Windows, Mac, Linux, Android, iPhone",
            "Precio / licencia": "Gratis para uso privado / propietaria",
            "Diferencia clave": "App de agentes con Ollama y LM Studio; el móvil se empareja con el escritorio"
          },
          {
            "App": "[Avibe](/es/power-local-llm/avibe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Espacio de agentes con tu propia clave o servidor de modelos"
          }
        ],
        "note": "Revisa las condiciones actuales de cada proyecto; ninguno se probó frente a Prefy."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede Prefy usar Ollama?",
            "a": "Sí, según la guía del fabricante: indicas a Prefy un servidor Ollama local o compatible con OpenAI, y los modelos locales usan la misma memoria, los mismos conectores y las mismas aprobaciones."
          },
          {
            "q": "¿Prefy es gratis?",
            "a": "Prefy Starter da 100 mensajes (20 de inmediato y 80 tras iniciar sesión con correo). Los precios públicos llegarán tras la beta cerrada; tus propios planes de IA los factura cada proveedor, y el fabricante dice que no añade recargo."
          },
          {
            "q": "¿Prefy es de código abierto?",
            "a": "No se encontró código fuente público ni licencia de código abierto para la app. El repositorio de GitHub Prefy-ai/prefy tiene licencia MIT, pero contiene un README, notas para agentes y datos, no el código de la app."
          },
          {
            "q": "¿Funciona Prefy en Mac con Intel?",
            "a": "Según la página de macOS, el instalador es solo para Apple Silicon y remite los Mac con Intel a la app web, mientras que el README de GitHub dice Apple Silicon e Intel."
          },
          {
            "q": "¿Hay una app para iPhone?",
            "a": "Todavía no en una tienda de apps: la página de iOS describe una app web añadida a la pantalla de inicio desde Safari y una versión nativa en preparación."
          },
          {
            "q": "¿Quién hace Prefy?",
            "a": "Dear Innovations OÜ, en Estonia, según la política de privacidad, las condiciones y la página Acerca de."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Prefy encaja con quienes ya pagan planes de IA, quieren un espacio con pasos de aprobación y aceptan una beta cerrada, una cuenta alojada y precios sin publicar. Si necesitas una herramienta solo local o de código abierto, mira [AionUi](/es/power-local-llm/aionui-review). Antes de enviar material sensible a un modelo local a través de Prefy, pregunta al fabricante si el prompt pasa por sus servidores. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Prefy](https://prefy.com) — inicio, plataformas y funciones, leído el 25 de diciembre de 2026.",
          "[Planes y acceso](https://prefy.com/pricing) — beta cerrada y estado de los precios.",
          "[Página de descarga para macOS](https://prefy.com/download/macos) — Apple Silicon, .pkg y nota sobre Intel.",
          "[Guía de Ollama](https://prefy.com/guides/local-llms-with-ollama) — modelos locales.",
          "[Política de privacidad](https://prefy.com/privacy) — responsable y flujo de datos, vigente desde el 22 de diciembre de 2026.",
          "[Condiciones del servicio](https://prefy.com/terms) — operador y ley aplicable.",
          "[Registro de cambios](https://prefy.com/changelog) — entrada más reciente del 13 de diciembre de 2026.",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — repositorio de referencia con licencia MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de AionUi](/es/power-local-llm/aionui-review) — una app de agentes de escritorio de código abierto.",
          "[Reseña de Skales](/es/power-local-llm/skales-review) — una app de agentes para escritorio y móvil.",
          "[Reseña de Avibe](/es/power-local-llm/avibe-review) — un espacio de agentes que gestionas tú.",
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
    "title": "Prefy: beta fechado por convite e modelos locais opcionais",
    "seoTitle": "Prefy: beta fechado por convite e modelos locais opcionais",
    "intro": "O Prefy é um espaço de trabalho de agentes multimodelo da Dear Innovations OÜ para Mac, Windows, Linux e Android, com aplicativo web e um bot do Telegram. Ele funciona com os planos de IA que você já paga e também pode usar um servidor Ollama local. A entrada mais recente do registro de mudanças é de 13 de dezembro de 2026. Esta análise se baseia no site, na política de privacidade, nos termos e no repositório de referência no GitHub do fabricante, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem o testou.",
    "metaDescription": "O Prefy é um espaço de agentes em beta fechado, só por convite. Ollama local é opcional, o app de Mac exige Apple Silicon, sem preços públicos.",
    "twitterDescription": "Prefy: espaço de agentes em beta fechado, com seus planos de IA ou um servidor Ollama local. Confira antes o acesso ao beta, o suporte ao Mac e o fluxo de dados.",
    "audience": "Pessoas que já pagam planos de IA, querem um único espaço de agentes e desejam saber o que é local e o que é hospedado antes de instalar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "prefy análise",
      "prefy ollama",
      "prefy espaço de trabalho agentes ia",
      "prefy beta",
      "prefy privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Prefy é um espaço de agentes hospedado que também pode enviar trabalho a um servidor Ollama local; modelos locais são uma opção, não o padrão.** **Ele está em beta fechado, só por convite, ainda sem preços públicos, e o app de Mac exige Apple Silicon.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Prefy é um app de IA local?",
        "answer": "Em parte. O Prefy pode se conectar a modelos locais do Ollama, mas o fabricante diz que conta, memória e conectores são sincronizados entre seus dispositivos, e o caminho principal são seus próprios planos de IA na nuvem.",
        "bullets": [
          "Ollama e outros servidores compatíveis com a OpenAI podem ser conectados, segundo o guia do fabricante.",
          "Beta fechado, só por convite: os preços públicos vêm depois do beta, e o Prefy Starter dá 100 mensagens.",
          "Não foi encontrado código-fonte público nem licença de código aberto para o app; o repositório do GitHub com licença MIT contém documentos de referência, não o código do app."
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
        "label": "Antes de instalar o Prefy",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Prefy?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelo fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
            "text": "O Prefy é um espaço de trabalho em que agentes de IA compartilham memória, conectores e etapas de aprovação, usando os planos de IA que você já paga ou um servidor Ollama local."
          },
          {
            "type": "plain-terms",
            "text": "Você entra na conta, conecta seus planos de IA ou um modelo local e passa tarefas a agentes que, segundo o fabricante, pedem sua aprovação antes de enviar, reservar ou pagar."
          }
        ],
        "items": [
          "Plataformas: apps para Mac (Apple Silicon), Windows, Linux e Android, além de um app web, um app web para iPhone e um bot do Telegram.",
          "Modelos: Claude, Codex, Gemini, Grok, Cursor e Ollama local, segundo o fabricante.",
          "Preço: beta fechado com 100 mensagens iniciais; os preços públicos serão divulgados depois do beta.",
          "Licença: não foram encontrados código-fonte público nem licença do app; o repositório MIT no GitHub contém documentos de referência.",
          "Manutenção: a entrada mais recente do registro de mudanças é de 13 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na política de privacidade, nos termos e no repositório do GitHub do fabricante, lidos em 25 de dezembro de 2026. O PromptQuorum não executou o Prefy nem observou seu tráfego de rede."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Prefy",
        "content": "**Confira três coisas primeiro: o acesso ao beta, o chip do seu Mac e o que sai do seu computador quando você usa um modelo local.**",
        "items": [
          "O que uma olhada rápida não mostra: a [página de preços](https://prefy.com/pricing) diz que o Prefy está em beta fechado, que já dá para baixar e testar, e que os preços públicos saem quando o beta terminar.",
          "Limite conhecido: a [página do macOS](https://prefy.com/download/macos) diz que o instalador é só para Apple Silicon (M1 e posteriores) e manda os Macs Intel para o app web. O [README do GitHub](https://github.com/Prefy-ai/prefy) cita Apple Silicon e Intel, então as duas páginas do fabricante divergem.",
          "Cuidado: a [política de privacidade](https://prefy.com/privacy) diz que seus prompts são enviados ao provedor de IA que você escolheu. Ela não diz se um prompt para um modelo Ollama local passa pelos servidores do Prefy; pergunte ao fabricante antes de usar material sensível.",
          "Licença: a licença MIT em [Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) cobre um repositório de referência (README, AGENTS.md, dados), não o app; nenhum texto de licença do app foi encontrado.",
          "Alternativas: o [AionUi](/pt/power-local-llm/aionui-review) é um app de agentes para desktop de código aberto, o [Skales](/pt/power-local-llm/skales-review) um app de agentes para desktop e celular, o [Avibe](/pt/power-local-llm/avibe-review) um espaço de agentes que você mesmo hospeda.",
          "O que esta página acrescenta: o status do beta, o limite do chip do Mac, a dúvida sobre a licença e a pergunta aberta sobre o fluxo de dados, reunidos num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Prefy."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Prefy?",
        "content": [
          "**O Prefy se apresenta como um espaço de trabalho em que vários agentes de IA compartilham uma memória editável, mais de 40 conectores e etapas de aprovação.** O fabricante cita Claude Code, Codex, Gemini, Grok, Cursor e modelos locais do Ollama como provedores e diz que dá para alternar entre eles no meio de uma conversa.",
          "Segundo o fabricante, ações que enviam, reservam ou pagam esperam o seu toque de confirmação. Rotinas agendadas, um bot do Telegram (@prefyagent), um marketplace de bots e um serviço opcional de concierge humano da Perfect.live fazem parte do produto. A operadora é a Dear Innovations OÜ, na Estônia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**O Prefy tem instaladores para Mac, Windows e Linux, um APK para Android e apps web; o acesso é por convite durante o beta.**"
        ],
        "columns": [
          "Plataforma",
          "Como obter"
        ],
        "rows": [
          {
            "Plataforma": "Mac",
            "Como obter": "[prefy.com/download/macos](https://prefy.com/download/macos): instalador .pkg, Apple Silicon (M1 e posteriores), macOS 12 ou mais recente"
          },
          {
            "Plataforma": "Windows",
            "Como obter": "[prefy.com/download/windows](https://prefy.com/download/windows): Prefy-Setup-x64.exe, Windows 10 (1903+) ou 11, 64 bits"
          },
          {
            "Plataforma": "Linux",
            "Como obter": "[prefy.com/download/linux](https://prefy.com/download/linux): AppImage ou .deb para Ubuntu 22.04+, Debian 12+, Fedora ou Arch (x64 / arm64)"
          },
          {
            "Plataforma": "Android",
            "Como obter": "[prefy.com/download/android](https://prefy.com/download/android): APK assinado (Android 11+) ou o app web no Chrome"
          },
          {
            "Plataforma": "iPhone",
            "Como obter": "[prefy.com/download/ios](https://prefy.com/download/ios): app web no Safari (iOS 17+); uma versão nativa via TestFlight e App Store é descrita como em preparação"
          },
          {
            "Plataforma": "App web",
            "Como obter": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "Plataforma": "Preço",
            "Como obter": "100 mensagens iniciais grátis; preços públicos depois do beta fechado, segundo a [página de planos](https://prefy.com/pricing)"
          },
          {
            "Plataforma": "Termos e privacidade",
            "Como obter": "[Termos de Serviço](https://prefy.com/terms) e [Política de Privacidade](https://prefy.com/privacy)"
          }
        ],
        "note": "O fabricante diz que o app pode ser baixado durante o beta e que os convites são pedidos pela página de acesso; o PromptQuorum não tentou se cadastrar."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo fabricante",
        "content": [
          "**Isto vem do site e do registro de mudanças do fabricante; nada foi testado.**"
        ],
        "items": [
          "**Memória compartilhada.** Memória de longo prazo editável que, segundo o fabricante, permanece ao trocar de modelo numa conversa.",
          "**Conectores.** Mais de 40 conectores MCP e OAuth 2.1, com um cofre que, segundo o fabricante, mantém as chaves fora dos prompts.",
          "**Aprovações.** Enviar, reservar e pagar esperam a sua confirmação, segundo o fabricante.",
          "**Rotinas e Telegram.** Tarefas agendadas e um bot do Telegram para mensagens de voz, fotos e aprovações.",
          "**Prefy Bridge.** Um acompanhante opcional para Mac, notarizado pela Apple, com máscara de privacidade, bloqueio de retomada humana e registro de auditoria, segundo o registro de mudanças.",
          "**Concierge humano.** Um encaminhamento opcional ao serviço Perfect.live."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [política de privacidade](https://prefy.com/privacy), em vigor desde 22 de dezembro de 2026, nomeia a Dear Innovations OÜ, na Estônia, como controladora e diz que seus prompts são enviados ao provedor de IA que você escolheu, sob os termos próprios desse provedor.** Ela afirma que não há rastreadores de publicidade nem análise de terceiros.",
          "O app Prefy Local envia, depois da tela de boas-vindas, o tipo de chip, o sistema operacional, a RAM, o idioma, o fuso horário, a versão do app e um identificador de instalação aleatório; segundo a política, dá para desativar isso na primeira tela ou nas configurações."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "As páginas lidas não dizem se os prompts para um modelo Ollama local passam pelos servidores do Prefy; o [guia do Ollama](https://prefy.com/guides/local-llms-with-ollama) só diz que modelos locais usam a mesma memória, os mesmos conectores e as mesmas aprovações. O PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem já paga planos de IA** e quer um espaço com etapas de aprovação para enviar, reservar e pagar.",
          "**Usuários de Mac, Windows e Linux** que querem misturar planos na nuvem com um servidor Ollama local na mesma conversa.",
          "**Quem aceita uma conta hospedada** e um beta fechado sem preços publicados."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Acesso ao beta.** Não verificamos a rapidez com que os convites são concedidos.",
          "**Caminho dos dados dos modelos locais.** Não há informação sobre se os prompts para modelos locais passam pelos servidores do Prefy.",
          "**Afirmações de segurança.** A máscara de privacidade, o tempo do bloqueio de retomada humana e o cofre são declarações do fabricante; nenhuma foi testada.",
          "**Bridge no Windows.** A página de download chama de prévia o controle do Bridge no Windows.",
          "**Qualidade do app.** O PromptQuorum não executou tarefas nem instalou o app."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[AionUi](/pt/power-local-llm/aionui-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "App de agentes para desktop de código aberto para modelos locais ou na nuvem; sem convite"
          },
          {
            "App": "[Skales](/pt/power-local-llm/skales-review)",
            "Plataformas": "Windows, Mac, Linux, Android, iPhone",
            "Preço / licença": "Grátis para uso privado / proprietário",
            "Diferença principal": "App de agentes com Ollama e LM Studio; o celular se pareia com o desktop"
          },
          {
            "App": "[Avibe](/pt/power-local-llm/avibe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Espaço de agentes com sua própria chave ou servidor de modelos"
          }
        ],
        "note": "Confira os termos atuais de cada projeto; nenhum foi testado em comparação com o Prefy."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Prefy pode usar o Ollama?",
            "a": "Sim, segundo o guia do fabricante: você aponta o Prefy para um servidor Ollama local ou compatível com a OpenAI, e os modelos locais usam a mesma memória, os mesmos conectores e as mesmas aprovações."
          },
          {
            "q": "O Prefy é grátis?",
            "a": "O Prefy Starter dá 100 mensagens (20 de imediato e 80 depois do login por e-mail). Os preços públicos saem depois do beta fechado; seus próprios planos de IA são cobrados pelos provedores, e o fabricante diz que não cobra acréscimo."
          },
          {
            "q": "O Prefy é de código aberto?",
            "a": "Não foi encontrado código-fonte público nem licença de código aberto para o app. O repositório do GitHub Prefy-ai/prefy tem licença MIT, mas contém um README, notas para agentes e dados, não o código do app."
          },
          {
            "q": "O Prefy roda em Macs Intel?",
            "a": "Segundo a página do macOS, o instalador é só para Apple Silicon e remete os Macs Intel ao app web, enquanto o README do GitHub cita Apple Silicon e Intel."
          },
          {
            "q": "Existe um app para iPhone?",
            "a": "Ainda não em uma loja de apps: a página do iOS descreve um app web adicionado à tela de início pelo Safari e uma versão nativa em preparação."
          },
          {
            "q": "Quem faz o Prefy?",
            "a": "A Dear Innovations OÜ, na Estônia, segundo a política de privacidade, os termos e a página Sobre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Prefy serve para quem já paga planos de IA, quer um espaço com etapas de aprovação e aceita um beta fechado, uma conta hospedada e preços não publicados. Se você precisa de uma ferramenta só local ou de código aberto, veja o [AionUi](/pt/power-local-llm/aionui-review). Antes de enviar material sensível a um modelo local pelo Prefy, pergunte ao fabricante se o prompt passa pelos servidores dele. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Prefy](https://prefy.com) — página inicial, plataformas e recursos, lido em 25 de dezembro de 2026.",
          "[Planos e acesso](https://prefy.com/pricing) — beta fechado e situação dos preços.",
          "[Página de download para macOS](https://prefy.com/download/macos) — Apple Silicon, .pkg e a nota sobre Intel.",
          "[Guia do Ollama](https://prefy.com/guides/local-llms-with-ollama) — modelos locais.",
          "[Política de privacidade](https://prefy.com/privacy) — controlador e fluxo de dados, em vigor desde 22 de dezembro de 2026.",
          "[Termos de Serviço](https://prefy.com/terms) — operadora e lei aplicável.",
          "[Registro de mudanças](https://prefy.com/changelog) — entrada mais recente de 13 de dezembro de 2026.",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — repositório de referência com licença MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do AionUi](/pt/power-local-llm/aionui-review) — um app de agentes para desktop de código aberto.",
          "[Análise do Skales](/pt/power-local-llm/skales-review) — um app de agentes para desktop e celular.",
          "[Análise do Avibe](/pt/power-local-llm/avibe-review) — um espaço de agentes que você mesmo hospeda.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة Prefy: نسخة تجريبية مغلقة ونماذج محلية اختيارية",
    "seoTitle": "مراجعة Prefy: نسخة تجريبية مغلقة ونماذج محلية اختيارية",
    "intro": "Prefy مساحة عمل للوكلاء متعددة النماذج من شركة Dear Innovations OÜ لأنظمة Mac وWindows وLinux وAndroid، مع تطبيق ويب وروبوت على Telegram. يعمل مع اشتراكات الذكاء الاصطناعي التي تدفع ثمنها بالفعل، ويمكنه أيضًا استخدام خادم Ollama محلي. أحدث إدخال في سجل التغييرات بتاريخ 13 ديسمبر 2026. تستند هذه المراجعة إلى موقع المطوّر وسياسة الخصوصية والشروط ومستودع GitHub المرجعي، وقد قُرئت في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.",
    "metaDescription": "Prefy مساحة وكلاء في نسخة تجريبية مغلقة بالدعوة. Ollama المحلي اختياري، وتطبيق Mac يتطلب Apple Silicon، والأسعار العامة لم تُنشر بعد.",
    "twitterDescription": "Prefy: مساحة وكلاء في نسخة تجريبية مغلقة تعمل باشتراكاتك أو بخادم Ollama محلي. تحقق أولًا من حالة النسخة التجريبية ودعم Mac ومسار البيانات.",
    "audience": "من يدفعون بالفعل ثمن اشتراكات ذكاء اصطناعي ويريدون مساحة وكلاء واحدة، ويرغبون في معرفة ما يعمل محليًا وما هو مستضاف قبل التثبيت.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "مراجعة prefy",
      "prefy ollama",
      "prefy مساحة عمل وكلاء الذكاء الاصطناعي",
      "prefy نسخة تجريبية",
      "prefy الخصوصية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefy مساحة وكلاء مستضافة يمكنها أيضًا إرسال العمل إلى خادم Ollama محلي؛ النماذج المحلية خيار وليست الوضع الافتراضي.** **وهو في نسخة تجريبية مغلقة بالدعوة دون أسعار عامة بعد، ويتطلب تطبيق Mac معالج Apple Silicon.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل Prefy تطبيق ذكاء اصطناعي محلي؟",
        "answer": "جزئيًا. يمكن لـ Prefy الاتصال بنماذج Ollama المحلية، لكن المطوّر يقول إن الحساب والذاكرة والموصّلات تتزامن بين أجهزتك، وإن المسار الأساسي هو اشتراكات الذكاء الاصطناعي السحابية الخاصة بك.",
        "bullets": [
          "يمكن ربط Ollama وخوادم أخرى متوافقة مع OpenAI، بحسب دليل المطوّر.",
          "نسخة تجريبية مغلقة بالدعوة: تُنشر الأسعار العامة بعد انتهائها، ويمنح Prefy Starter مئة رسالة.",
          "لم نعثر على شيفرة مصدرية عامة أو ترخيص مفتوح المصدر للتطبيق؛ ومستودع GitHub المرخّص بـ MIT يضم وثائق مرجعية لا شيفرة التطبيق."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Prefy",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Prefy؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي يصفها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "Prefy مساحة عمل يتشارك فيها وكلاء الذكاء الاصطناعي ذاكرة واحدة وموصّلات وخطوات موافقة، باستخدام اشتراكاتك الحالية أو خادم Ollama محلي."
          },
          {
            "type": "plain-terms",
            "text": "تسجّل الدخول وتربط اشتراكاتك أو نموذجًا محليًا، ثم تكلّف وكلاء بمهام يطلبون موافقتك، بحسب المطوّر، قبل الإرسال أو الحجز أو الدفع."
          }
        ],
        "items": [
          "المنصات: تطبيقات لـ Mac (Apple Silicon) وWindows وLinux وAndroid، إضافة إلى تطبيق ويب وتطبيق ويب لـ iPhone وروبوت Telegram.",
          "النماذج: Claude وCodex وGemini وGrok وCursor وOllama المحلي، بحسب المطوّر.",
          "السعر: نسخة تجريبية مغلقة مع 100 رسالة ابتدائية؛ تُنشر الأسعار العامة بعد انتهائها.",
          "الترخيص: لم نعثر على شيفرة مصدرية عامة أو نص ترخيص للتطبيق؛ ومستودع MIT على GitHub يضم وثائق مرجعية.",
          "الصيانة: أحدث إدخال في سجل التغييرات بتاريخ 13 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى موقع المطوّر وسياسة الخصوصية والشروط ومستودع GitHub، وقد قُرئت في 25 ديسمبر 2026. لم تشغّل PromptQuorum تطبيق Prefy ولم ترصد حركة الشبكة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Prefy",
        "content": "**تحقق من ثلاثة أمور أولًا: الحصول على دعوة للنسخة التجريبية، ومعالج جهاز Mac لديك، وما الذي يغادر جهازك عند استخدام نموذج محلي.**",
        "items": [
          "ما لا تُظهره نظرة سريعة: تذكر [صفحة الأسعار](https://prefy.com/pricing) أن Prefy في نسخة تجريبية مغلقة، وأنه يمكن تنزيله وتجربته الآن، وأن الأسعار العامة تُنشر عند انتهاء النسخة التجريبية.",
          "قيد معروف: تقول [صفحة macOS](https://prefy.com/download/macos) إن المثبّت مخصص لمعالجات Apple Silicon (M1 وما بعده) فقط، وتحيل أجهزة Mac ذات معالج Intel إلى تطبيق الويب. أما [ملف README على GitHub](https://github.com/Prefy-ai/prefy) فيذكر Apple Silicon وIntel، فصفحتا المطوّر متعارضتان.",
          "احتياط: تقول [سياسة الخصوصية](https://prefy.com/privacy) إن طلباتك تُوجَّه إلى مزوّد الذكاء الاصطناعي الذي اخترته. ولا تذكر ما إذا كانت الطلبات الموجهة إلى نموذج Ollama محلي تمر عبر خوادم Prefy، فاسأل المطوّر قبل استخدام مواد حساسة.",
          "الترخيص: ترخيص MIT في [Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) يغطي مستودعًا مرجعيًا (README وAGENTS.md وبيانات) لا التطبيق نفسه؛ ولم نعثر على نص ترخيص للتطبيق.",
          "البدائل: [AionUi](/ar/power-local-llm/aionui-review) تطبيق وكلاء مفتوح المصدر لسطح المكتب، و[Skales](/ar/power-local-llm/skales-review) تطبيق وكلاء لسطح المكتب والهاتف، و[Avibe](/ar/power-local-llm/avibe-review) مساحة وكلاء تشغّلها بنفسك.",
          "ما تضيفه هذه الصفحة: حالة النسخة التجريبية، وقيد معالج Mac، وسؤال الترخيص، وسؤال مسار البيانات المفتوح في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Prefy أو اختباره."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Prefy؟",
        "content": [
          "**يقدّم Prefy نفسه بوصفه مساحة عمل يتشارك فيها عدة وكلاء ذكاء اصطناعي ذاكرة واحدة قابلة للتعديل وأكثر من 40 موصّلًا وخطوات موافقة.** يذكر المطوّر Claude Code وCodex وGemini وGrok وCursor ونماذج Ollama المحلية كمزوّدين، ويقول إنه يمكنك التبديل بينها في منتصف المحادثة.",
          "بحسب المطوّر، تنتظر الإجراءات التي ترسل أو تحجز أو تدفع نقرة التأكيد منك. وتشمل المنتج روتينات مجدولة وروبوت Telegram (@prefyagent) وسوقًا للروبوتات وخدمة اختيارية لمساعد بشري من Perfect.live. والجهة المشغّلة هي Dear Innovations OÜ في إستونيا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "طريقة الحصول عليه",
        "content": [
          "**يوفّر Prefy مثبّتات لأنظمة Mac وWindows وLinux وملف APK لنظام Android وتطبيقات ويب؛ والوصول بالدعوة أثناء النسخة التجريبية.**"
        ],
        "columns": [
          "المنصة",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "المنصة": "Mac",
            "طريقة الحصول عليه": "[prefy.com/download/macos](https://prefy.com/download/macos): مثبّت .pkg، معالج Apple Silicon (M1 وما بعده)، macOS 12 أو أحدث"
          },
          {
            "المنصة": "Windows",
            "طريقة الحصول عليه": "[prefy.com/download/windows](https://prefy.com/download/windows): ‏Prefy-Setup-x64.exe، نظام Windows 10 (1903 وما بعده) أو 11، 64 بت"
          },
          {
            "المنصة": "Linux",
            "طريقة الحصول عليه": "[prefy.com/download/linux](https://prefy.com/download/linux): ‏AppImage أو .deb لأنظمة Ubuntu 22.04+ وDebian 12+ وFedora وArch (‏x64 / arm64)"
          },
          {
            "المنصة": "Android",
            "طريقة الحصول عليه": "[prefy.com/download/android](https://prefy.com/download/android): ملف APK موقّع (Android 11+) أو تطبيق الويب في Chrome"
          },
          {
            "المنصة": "iPhone",
            "طريقة الحصول عليه": "[prefy.com/download/ios](https://prefy.com/download/ios): تطبيق ويب في Safari (iOS 17+)؛ ويُوصف إصدار أصلي عبر TestFlight وApp Store بأنه قيد الإعداد"
          },
          {
            "المنصة": "تطبيق الويب",
            "طريقة الحصول عليه": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "المنصة": "السعر",
            "طريقة الحصول عليه": "100 رسالة ابتدائية مجانًا؛ والأسعار العامة بعد انتهاء النسخة التجريبية المغلقة، بحسب [صفحة الخطط](https://prefy.com/pricing)"
          },
          {
            "المنصة": "الشروط والخصوصية",
            "طريقة الحصول عليه": "[شروط الخدمة](https://prefy.com/terms) و[سياسة الخصوصية](https://prefy.com/privacy)"
          }
        ],
        "note": "يقول المطوّر إنه يمكن تنزيل التطبيق أثناء النسخة التجريبية وإن الدعوات تُطلب عبر صفحة الوصول؛ ولم تحاول PromptQuorum التسجيل."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي يصفها المطوّر",
        "content": [
          "**هذه المعلومات من موقع المطوّر وسجل التغييرات؛ ولم يُختبر شيء منها.**"
        ],
        "items": [
          "**ذاكرة مشتركة.** ذاكرة طويلة الأمد قابلة للتعديل تبقى، بحسب المطوّر، عند تبديل النموذج داخل المحادثة.",
          "**الموصّلات.** أكثر من 40 موصّل MCP وOAuth 2.1، مع خزنة يقول المطوّر إنها تُبقي المفاتيح خارج الطلبات.",
          "**بوابات الموافقة.** الإرسال والحجز والدفع تنتظر تأكيدك، بحسب المطوّر.",
          "**الروتينات وTelegram.** مهام مجدولة وروبوت على Telegram للرسائل الصوتية والصور والموافقات.",
          "**Prefy Bridge.** مرافق اختياري لـ Mac موثَّق من Apple، مع قناع للخصوصية وقفل لاستعادة التحكم البشري وسجل تدقيق، بحسب سجل التغييرات.",
          "**مساعد بشري.** تحويل اختياري إلى خدمة Perfect.live."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**تسمّي [سياسة الخصوصية](https://prefy.com/privacy) السارية من 22 ديسمبر 2026 شركة Dear Innovations OÜ في إستونيا جهةً مسؤولة عن البيانات، وتقول إن طلباتك تُوجَّه إلى مزوّد الذكاء الاصطناعي الذي اخترته وفق شروط ذلك المزوّد.** وتنص على عدم وجود متتبّعات إعلانية ولا أدوات تحليل تابعة لجهات خارجية.",
          "يرسل تطبيق Prefy Local بعد شاشة الترحيب نوع المعالج ونظام التشغيل والذاكرة واللغة والمنطقة الزمنية وإصدار التطبيق ومعرّف تثبيت عشوائيًا؛ وتقول السياسة إنه يمكن إيقاف ذلك من الشاشة الأولى أو من الإعدادات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لا تذكر الصفحات التي قُرئت ما إذا كانت الطلبات الموجهة إلى نموذج Ollama محلي تمر عبر خوادم Prefy؛ و[دليل Ollama](https://prefy.com/guides/local-llms-with-ollama) يكتفي بالقول إن النماذج المحلية تستخدم الذاكرة والموصّلات وبوابات الموافقة نفسها. ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يدفعون بالفعل ثمن اشتراكات ذكاء اصطناعي** ويريدون مساحة بخطوات موافقة قبل الإرسال والحجز والدفع.",
          "**مستخدمو Mac وWindows وLinux** الراغبون في الجمع بين الاشتراكات السحابية وخادم Ollama محلي في محادثة واحدة.",
          "**من يقبلون حسابًا مستضافًا** ونسخة تجريبية مغلقة دون أسعار منشورة."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الحصول على دعوة.** لم نتحقق من سرعة منح الدعوات.",
          "**مسار بيانات النماذج المحلية.** لم يُذكر ما إذا كانت الطلبات الموجهة إلى النماذج المحلية تمر عبر خوادم Prefy.",
          "**ادعاءات الأمان.** قناع الخصوصية ومدة قفل استعادة التحكم والخزنة أقوال من المطوّر؛ ولم نختبر أيًا منها.",
          "**Bridge على Windows.** تصف صفحة التنزيل التحكم عبر Bridge على Windows بأنه قيد المعاينة.",
          "**جودة التطبيق.** لم تنفّذ PromptQuorum أي مهام ولم تثبّت التطبيق."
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
            "التطبيق": "[AionUi](/ar/power-local-llm/aionui-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "تطبيق وكلاء مفتوح المصدر لسطح المكتب بنماذج محلية أو سحابية؛ دون حاجة إلى دعوة"
          },
          {
            "التطبيق": "[Skales](/ar/power-local-llm/skales-review)",
            "المنصات": "Windows وMac وLinux وAndroid وiPhone",
            "السعر / الترخيص": "مجاني للاستخدام الشخصي / مملوك",
            "الفرق الأساسي": "تطبيق وكلاء يدعم Ollama وLM Studio؛ ويقترن الهاتف بسطح المكتب"
          },
          {
            "التطبيق": "[Avibe](/ar/power-local-llm/avibe-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مساحة وكلاء بمفتاحك الخاص أو خادم نماذج تملكه"
          }
        ],
        "note": "تحقق من الشروط الحالية لكل مشروع؛ ولم يُختبر أي منها مقارنةً بـ Prefy."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستطيع Prefy استخدام Ollama؟",
            "a": "نعم، بحسب دليل المطوّر: توجّه Prefy إلى خادم Ollama محلي أو خادم متوافق مع OpenAI، وتستخدم النماذج المحلية الذاكرة والموصّلات وبوابات الموافقة نفسها."
          },
          {
            "q": "هل Prefy مجاني؟",
            "a": "يمنح Prefy Starter مئة رسالة (20 فورًا و80 بعد تسجيل الدخول بالبريد). تُنشر الأسعار العامة بعد انتهاء النسخة التجريبية المغلقة؛ وتُحاسَب اشتراكاتك الخاصة لدى مزوّديها، ويقول المطوّر إنه لا يضيف أي زيادة."
          },
          {
            "q": "هل Prefy مفتوح المصدر؟",
            "a": "لم نعثر على شيفرة مصدرية عامة أو ترخيص مفتوح المصدر للتطبيق. مستودع GitHub باسم Prefy-ai/prefy مرخّص بـ MIT لكنه يضم README وملاحظات للوكلاء وبيانات، لا شيفرة التطبيق."
          },
          {
            "q": "هل يعمل Prefy على أجهزة Mac بمعالج Intel؟",
            "a": "تقول صفحة macOS إن المثبّت لمعالجات Apple Silicon فقط وتحيل أجهزة Intel إلى تطبيق الويب، بينما يذكر README على GitHub معالجي Apple Silicon وIntel."
          },
          {
            "q": "هل يوجد تطبيق لـ iPhone؟",
            "a": "ليس بعد في متجر تطبيقات: تصف صفحة iOS تطبيق ويب يُضاف إلى الشاشة الرئيسية عبر Safari وإصدارًا أصليًا قيد الإعداد."
          },
          {
            "q": "من يصنع Prefy؟",
            "a": "شركة Dear Innovations OÜ في إستونيا، بحسب سياسة الخصوصية والشروط وصفحة «حول»."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Prefy من يدفعون بالفعل ثمن اشتراكات ذكاء اصطناعي ويريدون مساحة واحدة بخطوات موافقة، ويقبلون نسخة تجريبية مغلقة وحسابًا مستضافًا وأسعارًا غير منشورة. وإذا كنت تحتاج إلى أداة محلية بالكامل أو مفتوحة المصدر فانظر إلى [AionUi](/ar/power-local-llm/aionui-review). وقبل إرسال مواد حساسة إلى نموذج محلي عبر Prefy، اسأل المطوّر هل يمر الطلب عبر خوادمه. لم تختبر PromptQuorum التطبيق."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Prefy](https://prefy.com) — الصفحة الرئيسية والمنصات والميزات، قُرئت في 25 ديسمبر 2026.",
          "[الخطط والوصول](https://prefy.com/pricing) — النسخة التجريبية المغلقة وحالة الأسعار.",
          "[صفحة تنزيل macOS](https://prefy.com/download/macos) — Apple Silicon وملف .pkg وملاحظة Intel.",
          "[دليل Ollama](https://prefy.com/guides/local-llms-with-ollama) — النماذج المحلية.",
          "[سياسة الخصوصية](https://prefy.com/privacy) — الجهة المسؤولة ومسار البيانات، سارية من 22 ديسمبر 2026.",
          "[شروط الخدمة](https://prefy.com/terms) — الجهة المشغّلة والقانون الحاكم.",
          "[سجل التغييرات](https://prefy.com/changelog) — أحدث إدخال بتاريخ 13 ديسمبر 2026.",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — مستودع مرجعي مرخّص بـ MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AionUi](/ar/power-local-llm/aionui-review) — تطبيق وكلاء مفتوح المصدر لسطح المكتب.",
          "[مراجعة Skales](/ar/power-local-llm/skales-review) — تطبيق وكلاء لسطح المكتب والهاتف.",
          "[مراجعة Avibe](/ar/power-local-llm/avibe-review) — مساحة وكلاء تشغّلها بنفسك.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Prefy 리뷰: 비공개 베타, 로컬 모델은 선택 사항",
    "seoTitle": "Prefy 리뷰: 비공개 베타, 로컬 모델은 선택 사항",
    "intro": "Prefy는 Dear Innovations OÜ가 만든 멀티 모델 에이전트 작업 공간으로, Mac·Windows·Linux·Android를 지원하며 웹 앱과 Telegram 봇도 있습니다. 이미 결제 중인 AI 요금제를 그대로 쓸 수 있고, 로컬 Ollama 서버도 사용할 수 있습니다. 변경 내역의 최신 항목은 2026년 12월 13일자입니다. 이 리뷰는 개발사의 웹사이트, 개인정보 처리방침, 이용약관, GitHub 참고 저장소를 2026년 12월 25일에 읽은 내용을 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Prefy는 초대제 비공개 베타의 에이전트 작업 공간입니다. 로컬 Ollama는 선택이며 Mac 앱은 Apple Silicon 전용, 정식 가격은 미공개입니다.",
    "twitterDescription": "Prefy: 보유한 AI 요금제나 로컬 Ollama 서버로 쓰는 비공개 베타 에이전트 작업 공간. 설치 전 베타 상태, Mac 지원, 데이터 흐름을 확인하세요.",
    "audience": "이미 AI 요금제를 결제 중이며 하나의 에이전트 작업 공간을 찾고, 설치 전에 무엇이 로컬이고 무엇이 호스팅인지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "prefy",
    "targetKeywords": [
      "prefy",
      "prefy 리뷰",
      "prefy ollama",
      "prefy AI 에이전트 작업 공간",
      "prefy 베타",
      "prefy 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Prefy는 호스팅형 에이전트 작업 공간으로, 로컬 Ollama 서버로 작업을 보낼 수도 있지만 로컬 모델은 기본값이 아니라 선택 사항입니다.** **초대제 비공개 베타이고 아직 공개 가격이 없으며, Mac 앱은 Apple Silicon이 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Prefy는 로컬 AI 앱인가요?",
        "answer": "일부만 그렇습니다. Prefy는 로컬 Ollama 모델에 연결할 수 있지만, 개발사에 따르면 계정·메모리·커넥터는 기기 간에 동기화되며 주된 사용 방식은 보유한 클라우드 AI 요금제입니다.",
        "bullets": [
          "개발사 가이드에 따르면 Ollama와 다른 OpenAI 호환 서버를 연결할 수 있습니다.",
          "초대제 비공개 베타: 공개 가격은 베타 종료 후 발표되며, Prefy Starter는 100개 메시지를 제공합니다.",
          "앱의 공개 소스 코드나 라이선스 문서는 찾지 못했습니다. MIT 라이선스의 GitHub 저장소에는 참고 문서가 있을 뿐 앱 코드는 없습니다."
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
        "label": "Prefy 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Prefy란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "개발사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "누구에게 맞을까",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 앱과 대안",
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
            "text": "Prefy는 AI 에이전트들이 하나의 메모리, 커넥터, 승인 단계를 공유하는 작업 공간으로, 이미 결제 중인 AI 요금제나 로컬 Ollama 서버로 동작합니다."
          },
          {
            "type": "plain-terms",
            "text": "로그인한 뒤 보유한 AI 요금제나 로컬 모델을 연결하고, 개발사에 따르면 전송·예약·결제 전에 승인을 요청하는 에이전트에게 작업을 맡깁니다."
          }
        ],
        "items": [
          "플랫폼: Mac(Apple Silicon)·Windows·Linux·Android 앱, 웹 앱, iPhone용 웹 앱, Telegram 봇.",
          "모델: 개발사에 따르면 Claude, Codex, Gemini, Grok, Cursor, 로컬 Ollama.",
          "가격: 시작 메시지 100개가 포함된 비공개 베타이며, 공개 가격은 베타 종료 후 발표됩니다.",
          "라이선스: 앱의 공개 소스 코드나 라이선스 문서는 찾지 못했고, GitHub의 MIT 저장소에는 참고 문서가 있습니다.",
          "유지 관리: 변경 내역의 최신 항목은 2026년 12월 13일자입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 웹사이트, 개인정보 처리방침, 이용약관, GitHub 저장소를 2026년 12월 25일에 읽은 내용에 근거합니다. PromptQuorum은 Prefy를 실행하지 않았고 네트워크 트래픽도 확인하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Prefy 설치 전에",
        "content": "**먼저 세 가지를 확인하십시오. 베타 참여 방법, 사용 중인 Mac의 칩, 그리고 로컬 모델을 쓸 때 컴퓨터 밖으로 나가는 정보입니다.**",
        "items": [
          "잠깐 봐서는 알 수 없는 점: [요금 페이지](https://prefy.com/pricing)는 비공개 베타이며 지금도 다운로드해 써 볼 수 있고, 공개 가격은 베타가 끝나면 나온다고 밝힙니다.",
          "알려진 제한: [macOS 페이지](https://prefy.com/download/macos)는 설치 프로그램이 Apple Silicon(M1 이후) 전용이라며 Intel Mac에는 웹 앱을 안내합니다. 반면 [GitHub README](https://github.com/Prefy-ai/prefy)에는 Apple Silicon과 Intel이 모두 적혀 있어 개발사의 두 페이지가 서로 다릅니다.",
          "주의: [개인정보 처리방침](https://prefy.com/privacy)에 따르면 프롬프트는 선택한 AI 제공업체로 전달됩니다. 로컬 Ollama 모델용 프롬프트가 Prefy 서버를 거치는지는 나와 있지 않으므로, 민감한 자료를 쓰기 전에 개발사에 문의하십시오.",
          "라이선스: [Prefy-ai/prefy](https://github.com/Prefy-ai/prefy)의 MIT 라이선스는 참고용 저장소(README, AGENTS.md, 데이터)에 적용되며 앱에는 적용되지 않습니다. 앱 자체의 라이선스 문서는 찾지 못했습니다.",
          "대안: [AionUi](/ko/power-local-llm/aionui-review)는 오픈 소스 데스크톱 에이전트 앱, [Skales](/ko/power-local-llm/skales-review)는 데스크톱과 휴대폰용 에이전트 앱, [Avibe](/ko/power-local-llm/avibe-review)는 직접 운영하는 에이전트 작업 공간입니다.",
          "이 페이지가 더하는 것: 베타 상태, Mac 칩 제한, 라이선스 의문, 아직 밝혀지지 않은 데이터 흐름을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 Prefy를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "Prefy란?",
        "content": [
          "**Prefy는 여러 AI 에이전트가 편집 가능한 하나의 메모리, 40개 이상의 커넥터, 승인 단계를 공유하는 작업 공간이라고 소개합니다.** 개발사는 Claude Code, Codex, Gemini, Grok, Cursor, 로컬 Ollama 모델을 제공업체로 꼽으며 대화 도중에 바꿔 쓸 수 있다고 설명합니다.",
          "개발사에 따르면 전송·예약·결제를 하는 동작은 사용자의 탭을 기다립니다. 예약 실행 루틴, Telegram 봇(@prefyagent), 봇 마켓플레이스, Perfect.live의 선택형 사람 컨시어지 서비스도 제품에 포함됩니다. 운영 주체는 에스토니아의 Dear Innovations OÜ입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "받는 방법",
        "content": [
          "**Prefy는 Mac·Windows·Linux 설치 파일, Android APK, 웹 앱을 제공하며 베타 기간에는 초대로 이용합니다.**"
        ],
        "columns": [
          "플랫폼",
          "받는 방법"
        ],
        "rows": [
          {
            "플랫폼": "Mac",
            "받는 방법": "[prefy.com/download/macos](https://prefy.com/download/macos): .pkg 설치 파일, Apple Silicon(M1 이후), macOS 12 이상"
          },
          {
            "플랫폼": "Windows",
            "받는 방법": "[prefy.com/download/windows](https://prefy.com/download/windows): Prefy-Setup-x64.exe, Windows 10(1903 이상) 또는 11, 64비트"
          },
          {
            "플랫폼": "Linux",
            "받는 방법": "[prefy.com/download/linux](https://prefy.com/download/linux): Ubuntu 22.04+, Debian 12+, Fedora, Arch용 AppImage 또는 .deb(x64 / arm64)"
          },
          {
            "플랫폼": "Android",
            "받는 방법": "[prefy.com/download/android](https://prefy.com/download/android): 서명된 APK(Android 11 이상) 또는 Chrome의 웹 앱"
          },
          {
            "플랫폼": "iPhone",
            "받는 방법": "[prefy.com/download/ios](https://prefy.com/download/ios): Safari의 웹 앱(iOS 17 이상). TestFlight와 App Store용 네이티브 빌드는 준비 중이라고 안내"
          },
          {
            "플랫폼": "웹 앱",
            "받는 방법": "[cloud.prefy.com](https://cloud.prefy.com)"
          },
          {
            "플랫폼": "가격",
            "받는 방법": "시작 메시지 100개 무료. 공개 가격은 비공개 베타 종료 후, [요금제 페이지](https://prefy.com/pricing) 기준"
          },
          {
            "플랫폼": "약관과 개인정보",
            "받는 방법": "[이용약관](https://prefy.com/terms) 및 [개인정보 처리방침](https://prefy.com/privacy)"
          }
        ],
        "note": "개발사는 베타 기간에도 앱을 내려받을 수 있고 초대는 액세스 페이지에서 신청한다고 밝힙니다. PromptQuorum은 가입을 시도하지 않았습니다."
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 설명하는 기능",
        "content": [
          "**아래 내용은 개발사의 웹사이트와 변경 내역에서 가져왔으며, 어느 것도 테스트하지 않았습니다.**"
        ],
        "items": [
          "**공유 메모리.** 편집 가능한 장기 메모리로, 개발사에 따르면 대화 중 모델을 바꿔도 유지됩니다.",
          "**커넥터.** 40개 이상의 MCP·OAuth 2.1 커넥터와, 개발사 설명으로는 키를 프롬프트 밖에 두는 보관함.",
          "**승인 단계.** 전송·예약·결제는 사용자의 확인을 기다린다고 개발사는 설명합니다.",
          "**루틴과 Telegram.** 예약 작업, 그리고 음성 메모·사진·승인에 쓰는 Telegram 봇.",
          "**Prefy Bridge.** Apple 공증을 받은 선택형 Mac 동반 프로그램으로, 변경 내역에 따르면 개인정보 마스크, 사람 즉시 개입 잠금, 감사 로그를 갖춥니다.",
          "**사람 컨시어지.** Perfect.live 서비스로 넘기는 선택 기능."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 12월 22일부터 시행되는 [개인정보 처리방침](https://prefy.com/privacy)은 에스토니아의 Dear Innovations OÜ를 처리 책임자로 밝히고, 프롬프트가 선택한 AI 제공업체로 해당 업체의 약관에 따라 전달된다고 설명합니다.** 광고 추적기와 제3자 분석 도구는 쓰지 않는다고도 적혀 있습니다.",
          "Prefy Local 앱은 환영 화면 이후 칩 종류, 운영체제, RAM, 언어, 시간대, 앱 버전, 무작위 설치 ID를 보내며, 방침에 따르면 첫 화면이나 설정에서 끌 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "확인한 페이지에는 로컬 Ollama 모델용 프롬프트가 Prefy 서버를 거치는지 나와 있지 않습니다. [Ollama 가이드](https://prefy.com/guides/local-llms-with-ollama)는 로컬 모델도 같은 메모리, 커넥터, 승인 단계를 쓴다고만 설명합니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 맞을까",
        "items": [
          "**이미 AI 요금제를 결제 중인 분**으로, 전송·예약·결제 전에 승인 단계가 있는 작업 공간을 원하는 경우.",
          "**Mac·Windows·Linux 사용자**로, 클라우드 요금제와 로컬 Ollama 서버를 한 대화에서 함께 쓰고 싶은 경우.",
          "**호스팅 계정을 받아들일 수 있는 분**으로, 가격이 공개되지 않은 비공개 베타도 괜찮은 경우."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**베타 참여.** 초대가 얼마나 빨리 발급되는지는 확인하지 않았습니다.",
          "**로컬 모델의 데이터 경로.** 로컬 모델용 프롬프트가 Prefy 서버를 거치는지는 명시되어 있지 않습니다.",
          "**보안 관련 설명.** 개인정보 마스크, 사람 개입 잠금 시간, 보관함은 개발사의 주장이며 어느 것도 테스트하지 않았습니다.",
          "**Windows의 Bridge.** 다운로드 페이지는 Windows의 Bridge 제어를 미리 보기 단계라고 표기합니다.",
          "**앱 품질.** PromptQuorum은 작업을 실행하지 않았고 앱도 설치하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[AionUi](/ko/power-local-llm/aionui-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "로컬 또는 클라우드 모델용 오픈 소스 데스크톱 에이전트 앱. 초대 불필요"
          },
          {
            "앱": "[Skales](/ko/power-local-llm/skales-review)",
            "플랫폼": "Windows, Mac, Linux, Android, iPhone",
            "가격 / 라이선스": "개인 사용 무료 / 독점",
            "주요 차이": "Ollama와 LM Studio를 지원하는 에이전트 앱. 휴대폰이 데스크톱과 페어링"
          },
          {
            "앱": "[Avibe](/ko/power-local-llm/avibe-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "본인의 키나 모델 서버로 쓰는 에이전트 작업 공간"
          }
        ],
        "note": "각 프로젝트의 최신 약관을 확인하십시오. Prefy와 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Prefy에서 Ollama를 쓸 수 있나요?",
            "a": "네, 개발사 가이드에 따르면 Prefy가 로컬 Ollama 또는 OpenAI 호환 서버를 가리키게 하면 되고, 로컬 모델도 같은 메모리, 커넥터, 승인 단계를 사용합니다."
          },
          {
            "q": "Prefy는 무료인가요?",
            "a": "Prefy Starter는 메시지 100개(즉시 20개, 이메일 로그인 후 80개)를 제공합니다. 공개 가격은 비공개 베타 종료 후 발표되며, 보유한 AI 요금제는 각 제공업체가 청구하고 개발사는 추가 요금이 없다고 밝힙니다."
          },
          {
            "q": "Prefy는 오픈 소스인가요?",
            "a": "앱의 공개 소스 코드나 오픈 소스 라이선스는 찾지 못했습니다. GitHub 저장소 Prefy-ai/prefy는 MIT 라이선스지만 README, 에이전트용 메모, 데이터가 들어 있을 뿐 앱 코드는 아닙니다."
          },
          {
            "q": "Intel Mac에서도 되나요?",
            "a": "macOS 페이지는 설치 프로그램이 Apple Silicon 전용이라며 Intel Mac에는 웹 앱을 안내하지만, GitHub README에는 Apple Silicon과 Intel이 모두 적혀 있습니다."
          },
          {
            "q": "iPhone 앱이 있나요?",
            "a": "아직 앱 스토어에는 없습니다. iOS 페이지는 Safari로 홈 화면에 추가하는 웹 앱과, 준비 중인 네이티브 빌드를 안내합니다."
          },
          {
            "q": "Prefy는 누가 만드나요?",
            "a": "개인정보 처리방침, 이용약관, 소개 페이지에 따르면 에스토니아의 Dear Innovations OÜ입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Prefy는 이미 AI 요금제를 결제 중이고 승인 단계가 있는 하나의 작업 공간을 원하며, 비공개 베타·호스팅 계정·미공개 가격을 받아들일 수 있는 분에게 맞습니다. 완전한 로컬 도구나 오픈 소스가 필요하다면 [AionUi](/ko/power-local-llm/aionui-review)를 살펴보십시오. Prefy를 통해 로컬 모델에 민감한 자료를 보내기 전에, 프롬프트가 개발사 서버를 거치는지 문의하십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Prefy 웹사이트](https://prefy.com) — 홈, 플랫폼, 기능. 2026년 12월 25일에 확인.",
          "[요금제와 액세스](https://prefy.com/pricing) — 비공개 베타와 가격 상태.",
          "[macOS 다운로드 페이지](https://prefy.com/download/macos) — Apple Silicon, .pkg, Intel 관련 안내.",
          "[Ollama 가이드](https://prefy.com/guides/local-llms-with-ollama) — 로컬 모델.",
          "[개인정보 처리방침](https://prefy.com/privacy) — 처리 책임자와 데이터 흐름, 2026년 12월 22일 시행.",
          "[이용약관](https://prefy.com/terms) — 운영 주체와 준거법.",
          "[변경 내역](https://prefy.com/changelog) — 최신 항목은 2026년 12월 13일자.",
          "[Prefy-ai/prefy](https://github.com/Prefy-ai/prefy) — MIT 라이선스의 참고용 저장소."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[AionUi 리뷰](/ko/power-local-llm/aionui-review) — 오픈 소스 데스크톱 에이전트 앱.",
          "[Skales 리뷰](/ko/power-local-llm/skales-review) — 데스크톱과 휴대폰용 에이전트 앱.",
          "[Avibe 리뷰](/ko/power-local-llm/avibe-review) — 직접 운영하는 에이전트 작업 공간.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  },
}
