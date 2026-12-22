// Outlier Review: native Mac app for local AI chat and coding (Apple silicon)
// Slug: outlier-review
// Facts verified 2026-12-10 against outlier.host (home, /privacy.html, /terms.html, /about/, /help/, /developers/) and github.com/Outlier-host/outlier-app-releases/releases.
// Version 1.11.1020 (Mac, 2026-11-22); Windows 1.11.1022 (2026-12-14). Stale-project warning OFF. Not hands-on tested. HQ US (privacy page).
// 2026-12-18: maker (Matthew Kerr) confirmed the review is accurate; Windows release, Pro sale price and maker comment added.
// 2026-12-22: maker correction by email: Pro $19.50 (50% off) ends 2026-12-24 (US Eastern); 2026-12-25 to 2027-01-31 it is 33% off with code NEWYEAR, $26.13; regular price $39 once. Homepage still showed $19.50 on 2026-12-22.
// Windows facts: outlier.host homepage + /download/ + GitHub release v1.11.1022 (2026-12-14). Homepage and maker: only Nano and Lite on Windows, even with Pro.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-en.webp",
    "title": "Outlier Review: Local AI Chat and Coding App for Mac",
    "seoTitle": "Outlier Review: Local AI Chat and Coding App for Mac",
    "intro": "Outlier is a desktop app for Mac and Windows that runs open AI models on your own computer for chat, coding tasks and research. This review covers what runs locally, what still uses the network, what the free and paid versions include, and which similar apps to compare it with.",
    "metaDescription": "Outlier review: app that runs open AI models locally for chat and coding on Apple-silicon Macs and Windows. Free tier, one-time Pro licence. Privacy.",
    "twitterDescription": "Outlier review: local AI chat and coding on Apple-silicon Macs. Free tier, one-time Pro licence, closed source.",
    "audience": "Mac users with Apple silicon who want to chat and code with AI models that run on their own computer.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier review",
      "outlier app",
      "outlier mac",
      "local ai mac app",
      "offline ai chat mac",
      "local coding assistant mac"
    ],
    "current_hardware_mentioned": [
      "Mac with Apple silicon"
    ],
    "leadAnswerBlock": "**Outlier is a closed-source app for Apple-silicon Macs and, with its two free models, for Windows that runs open AI models on your own machine, so per the maker your chats and code stay there unless you turn on web search, Research or a cloud model.** This review is based on the maker’s public pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Outlier worth trying for local AI on a Mac?",
        "answer": "Yes, if you have an Apple-silicon Mac and want one app for chat and coding. Start with the free version and see whether the small models are good enough for your work.",
        "bullets": [
          "Try the free models on your own tasks before paying.",
          "Check your memory size before choosing a larger model.",
          "Leave web search and cloud models off for sensitive material."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Outlier",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-outlier"
      },
      {
        "label": "Models and Price",
        "anchor": "models-pricing"
      },
      {
        "label": "Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "From the Maker",
        "anchor": "from-the-maker"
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
            "text": "Outlier is a Mac app that runs open AI models locally for chat, file and coding tasks, and research with sources."
          },
          {
            "type": "plain-terms",
            "text": "You download the app and a model once; after that your Mac writes the answers, even without internet."
          }
        ],
        "items": [
          "Price: a free version with two small models, and a Pro licence paid once ($39; $19.50 through 24 December 2026, then $26.13 with code NEWYEAR through 31 January 2027).",
          "Platform: Macs with an M1 chip or newer and macOS 15 or later; Intel Macs are not supported. On Windows 10 22H2 or 11 (64-bit, AVX2) only the free Nano and Lite models run for now.",
          "Engine: models run on the device through MLX, Apple’s machine-learning framework.",
          "Maker: Kerr & Company LLC in Grand Rapids, Michigan, a one-person project.",
          "Source: the app’s code is not public."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Outlier",
        "content": [
          "**The maker offers a notarized DMG of about 277 MB; Homebrew works too: `brew install --cask outlier-host/tap/outlier`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://outlier.host/)"
          },
          {
            "Item": "Help and install",
            "Link": "[Help and install](https://outlier.host/help/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://outlier.host/privacy.html)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://outlier.host/terms.html)"
          },
          {
            "Item": "Release notes",
            "Link": "[Release notes](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "Outlier also runs on Windows 10 22H2 or Windows 11 (64-bit x86 processor with AVX2); the [download page](https://outlier.host/download/) lists Mac and Windows. Only Nano and Lite are available there for now, even with Pro. No Linux version is listed."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Outlier"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Outlier": "Mac 1.11.1020 (22 November 2026); Windows 1.11.1022 (14 December 2026)"
          },
          {
            "Attribute": "Platforms",
            "Outlier": "Mac (Apple silicon); Windows 10 22H2 or 11 (Nano and Lite only)"
          },
          {
            "Attribute": "Minimum memory",
            "Outlier": "6 GB for the smallest model"
          },
          {
            "Attribute": "Works offline",
            "Outlier": "Yes after the model download, per the maker"
          },
          {
            "Attribute": "Local API",
            "Outlier": "Yes, in Pro (OpenAI-compatible)"
          },
          {
            "Attribute": "Image input",
            "Outlier": "Yes, with the Vision model (Pro)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "What Outlier Is",
        "content": [
          "**It combines a chat window, an agent for your files and a research mode in one app.** According to the maker, the agent can read and edit files and run shell commands after you approve them, and Research searches the web and cites its sources.",
          "The app also keeps chat history and a memory on your Mac, exports chats as Markdown and reads images and text-based PDFs; scanned PDFs are not supported. The Pro version serves a local API at `127.0.0.1:8766`, so other tools can use the model, and the release notes mention a button for connecting Claude Code."
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "Models and Price",
        "content": [
          "**The free version needs no account; Pro costs $39 once, with no subscription, and can be active on up to three Macs. Through 24 December 2026 (US Eastern time) the maker offers it at 50% off, for $19.50; from 25 December 2026 through 31 January 2027 it is 33% off with code NEWYEAR, for $26.13.** The terms offer a 30-day refund. Free chats are limited to an 8K context, Pro on Mac to 128K. On Windows, only Nano and Lite are available for now, even with Pro."
        ],
        "columns": [
          "Tier",
          "Based on",
          "Memory",
          "Plan"
        ],
        "rows": [
          {
            "Tier": "Nano",
            "Based on": "Qwen3.5-4B",
            "Memory": "6 GB",
            "Plan": "Free"
          },
          {
            "Tier": "Lite",
            "Based on": "Qwen3.5-9B",
            "Memory": "12 GB",
            "Plan": "Free"
          },
          {
            "Tier": "Quick",
            "Based on": "Gemma 4 26B",
            "Memory": "16 GB",
            "Plan": "Pro"
          },
          {
            "Tier": "Core",
            "Based on": "Qwen3.6-27B",
            "Memory": "24 GB",
            "Plan": "Pro"
          },
          {
            "Tier": "Vision 3.8",
            "Based on": "Qwen3.8-27B",
            "Memory": "24 GB",
            "Plan": "Pro"
          },
          {
            "Tier": "Plus",
            "Based on": "Qwen3.5-397B",
            "Memory": "64 GB",
            "Plan": "Pro"
          }
        ],
        "note": "Model list and memory figures as published by the maker. The largest model also needs about 209 GB of disk space."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The privacy policy says inference runs on the device and that there is no inference telemetry, no automatic crash reporting and no analytics tool in the desktop app.** The code is closed and this review did not inspect network traffic, so these are the maker’s statements. The app does connect to the internet for:"
        ],
        "items": [
          "Update checks, made automatically.",
          "Licence activation and regular re-checks for Pro users, plus a price lookup when you open the upgrade window.",
          "Model downloads from Hugging Face, which sees your IP address and which model you fetch.",
          "Web search and Research, only when you switch web search on.",
          "Cloud models, only if you add your own API key; your prompts then go to that provider."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier vs. Alternatives",
        "content": [
          "Three other desktop apps for local models are worth comparing."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price and license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Outlier",
            "Platforms": "Mac (Apple silicon), Windows",
            "Price and license": "Freemium, proprietary",
            "Key difference": "Chat, file agent and research in one app"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price and license": "Free, proprietary",
            "Key difference": "Large model catalogue, runs on three systems"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price and license": "Free, open source",
            "Key difference": "Open-source chat app for three systems"
          },
          {
            "App": "[Osaurus](/power-local-llm/osaurus-ai-review)",
            "Platforms": "Mac",
            "Price and license": "Free, MIT",
            "Key difference": "Open-source native Mac app"
          }
        ],
        "note": "Features and prices change; check each project before deciding."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "From the Maker",
        "content": [
          "Matthew Kerr, the maker of Outlier, confirmed that this review is accurate and sent two updates, the Windows release and the year-end price, which are applied. The note below is the maker’s own words, not PromptQuorum’s independent assessment.",
          "“The idea behind Outlier is one Mac app where chat, your files and web research all stay on your own computer, paid for once instead of every month. The file agent asks before it changes anything, Research cites its sources, and Pro’s local API lets tools like Claude Code use the same models on your Mac.”"
        ],
        "note": "— Matthew Kerr, maker of Outlier"
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Outlier run on an Intel Mac?",
            "a": "No. The maker lists Apple-silicon chips only, starting with the M1."
          },
          {
            "q": "Does Outlier run on Windows?",
            "a": "Yes. Per the maker, Windows 10 22H2 or Windows 11 on a 64-bit x86 processor with AVX2 is supported, and the download is on the maker’s download page. For now only the Nano and Lite models run there, even with Pro."
          },
          {
            "q": "How much does Outlier Pro cost?",
            "a": "$39 once, with no subscription. Through 24 December 2026 (US Eastern time) the maker offers it at 50% off, for $19.50; from 25 December 2026 through 31 January 2027 it is 33% off with code NEWYEAR, for $26.13."
          },
          {
            "q": "Can I use my own OpenAI or Anthropic key?",
            "a": "Yes. You can add a key for OpenAI, Anthropic or a compatible service; those chats are then processed by that provider, not on your Mac."
          },
          {
            "q": "What happens to a Pro licence if the product is discontinued?",
            "a": "The terms say the licence lasts for the lifetime of the product, with 90 days’ notice and a final version if it is shut down."
          },
          {
            "q": "Are the models open?",
            "a": "The terms list Apache 2.0 for the chat models. That covers the model weights, not the app itself."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Outlier is worth a try if you want local chat and coding help on an Apple-silicon Mac without setting up a model server yourself.",
          "The limits: it is closed source, built by one person, limited to the free Nano and Lite models on Windows, and the larger models, long context and local API require Pro. If open source matters to you, compare Jan or Osaurus first."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Outlier website](https://outlier.host/) — product, models, price and requirements",
          "[Outlier download page](https://outlier.host/download/) — Mac and Windows downloads and requirements",
          "[Outlier privacy policy](https://outlier.host/privacy.html) — data handling and network connections",
          "[Outlier terms](https://outlier.host/terms.html) — licence, refund and model licences",
          "[About Outlier](https://outlier.host/about/) — maker",
          "[Outlier help](https://outlier.host/help/) — installation and licence activation",
          "[Outlier developer docs](https://outlier.host/developers/) — local API",
          "[Outlier releases](https://github.com/Outlier-host/outlier-app-releases/releases) — versions and release dates"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LM Studio](/power-local-llm/lm-studio-review) — a widely used desktop app for local models.",
          "[Jan](/power-local-llm/jan-review) — an open-source chat app that runs offline.",
          "[Osaurus](/power-local-llm/osaurus-ai-review) — a native, open-source Mac alternative.",
          "[The Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-de.webp",
    "title": "Outlier Test: Lokale KI für Chat und Code auf dem Mac",
    "seoTitle": "Outlier Test: Lokale KI für Chat und Code auf dem Mac",
    "intro": "Outlier ist eine Desktop-App für Mac und Windows, die offene KI-Modelle auf Ihrem eigenen Rechner für Chat, Programmieraufgaben und Recherche ausführt. Dieser Test zeigt, was lokal läuft, was weiterhin das Netz nutzt, was die Gratis- und die Bezahlversion enthalten und welche ähnlichen Apps sich zum Vergleich anbieten.",
    "metaDescription": "Outlier im Test: App führt offene KI-Modelle lokal für Chat und Code aus, auf Apple-Silicon-Macs und unter Windows. Gratis-Stufe, Pro als Einmalkauf.",
    "twitterDescription": "Outlier im Test: lokale KI für Chat und Code auf Macs mit Apple Silicon. Gratis-Stufe, Pro als Einmalkauf, Closed Source.",
    "audience": "Mac-Nutzer mit Apple Silicon, die mit KI-Modellen auf dem eigenen Rechner chatten und programmieren möchten.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier test",
      "outlier app",
      "outlier mac",
      "lokale ki mac app",
      "ki chat offline mac",
      "lokaler coding assistent mac"
    ],
    "current_hardware_mentioned": [
      "Mac mit Apple Silicon"
    ],
    "leadAnswerBlock": "**Outlier ist eine App mit geschlossenem Quellcode für Macs mit Apple Silicon und, mit den beiden Gratis-Modellen, für Windows; sie führt offene KI-Modelle auf Ihrem eigenen Gerät aus, und laut Anbieter bleiben Chats und Code dort, solange Sie weder Websuche noch Research noch ein Cloud-Modell einschalten.** Dieser Test stützt sich auf die öffentlichen Seiten des Anbieters, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Outlier für lokale KI auf dem Mac?",
        "answer": "Ja, wenn Sie einen Mac mit Apple Silicon haben und eine App für Chat und Code suchen. Beginnen Sie mit der Gratisversion und prüfen Sie, ob die kleinen Modelle für Ihre Arbeit reichen.",
        "bullets": [
          "Testen Sie die Gratis-Modelle an eigenen Aufgaben, bevor Sie bezahlen.",
          "Prüfen Sie Ihren Arbeitsspeicher, bevor Sie ein größeres Modell wählen.",
          "Lassen Sie Websuche und Cloud-Modelle bei sensiblen Inhalten ausgeschaltet."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Outlier laden",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App ist",
        "anchor": "what-is-outlier"
      },
      {
        "label": "Modelle und Preis",
        "anchor": "models-pricing"
      },
      {
        "label": "Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Vom Entwickler",
        "anchor": "from-the-maker"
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
        "label": "Weiterführende Artikel",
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
            "text": "Outlier ist eine Mac-App, die offene KI-Modelle lokal ausführt – für Chat, Datei- und Programmieraufgaben und Recherche mit Quellenangaben."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden die App und ein Modell einmal herunter; danach schreibt Ihr Mac die Antworten selbst, auch ohne Internet."
          }
        ],
        "items": [
          "Preis: eine Gratisversion mit zwei kleinen Modellen und eine Pro-Lizenz als Einmalzahlung (39 US-Dollar; bis 24. Dezember 2026 für 19,50 US-Dollar, danach bis 31. Januar 2027 für 26,13 US-Dollar mit dem Code NEWYEAR).",
          "Plattform: Macs ab M1-Chip mit macOS 15 oder neuer; Intel-Macs werden nicht unterstützt. Unter Windows 10 22H2 oder 11 (64 Bit, AVX2) laufen vorerst nur die Gratis-Modelle Nano und Lite.",
          "Engine: Die Modelle laufen über MLX, Apples Framework für maschinelles Lernen, auf dem Gerät.",
          "Anbieter: Kerr & Company LLC in Grand Rapids, Michigan, ein Ein-Personen-Projekt.",
          "Quelltext: Der Code der App ist nicht öffentlich."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Outlier laden",
        "content": [
          "**Der Anbieter stellt eine notarisierte DMG-Datei von etwa 277 MB bereit; auch Homebrew funktioniert: `brew install --cask outlier-host/tap/outlier`.**"
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://outlier.host/)"
          },
          {
            "Eintrag": "Hilfe und Installation",
            "Link": "[Hilfe und Installation](https://outlier.host/help/)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://outlier.host/privacy.html)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://outlier.host/terms.html)"
          },
          {
            "Eintrag": "Release Notes",
            "Link": "[Release Notes](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "Outlier läuft auch unter Windows 10 22H2 oder Windows 11 (64-Bit-x86-Prozessor mit AVX2); auf der [Download-Seite](https://outlier.host/download/) stehen Mac und Windows. Dort sind vorerst nur Nano und Lite verfügbar, auch mit Pro. Eine Linux-Version wird nicht genannt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Outlier"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Outlier": "Mac 1.11.1020 (22. November 2026); Windows 1.11.1022 (14. Dezember 2026)"
          },
          {
            "Merkmal": "Plattformen",
            "Outlier": "Mac (Apple Silicon); Windows 10 22H2 oder 11 (nur Nano und Lite)"
          },
          {
            "Merkmal": "Mindestspeicher",
            "Outlier": "6 GB für das kleinste Modell"
          },
          {
            "Merkmal": "Offline nutzbar",
            "Outlier": "Ja, nach dem Modell-Download, laut Anbieter"
          },
          {
            "Merkmal": "Lokale API",
            "Outlier": "Ja, in Pro (OpenAI-kompatibel)"
          },
          {
            "Merkmal": "Bildeingabe",
            "Outlier": "Ja, mit dem Vision-Modell (Pro)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "Was Outlier ist",
        "content": [
          "**Die App vereint ein Chatfenster, einen Agenten für Ihre Dateien und einen Recherchemodus.** Laut Anbieter kann der Agent nach Ihrer Freigabe Dateien lesen und bearbeiten sowie Shell-Befehle ausführen; Research durchsucht das Web und nennt seine Quellen.",
          "Außerdem speichert die App Chatverlauf und ein Gedächtnis auf Ihrem Mac, exportiert Chats als Markdown und liest Bilder sowie PDFs mit Textebene; gescannte PDFs werden nicht unterstützt. Die Pro-Version stellt eine lokale API unter `127.0.0.1:8766` bereit, damit andere Werkzeuge das Modell nutzen können, und die Release Notes erwähnen eine Schaltfläche zur Anbindung von Claude Code."
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "Modelle und Preis",
        "content": [
          "**Die Gratisversion braucht kein Konto; Pro kostet einmalig 39 US-Dollar ohne Abo und lässt sich auf bis zu drei Macs aktivieren. Bis zum 24. Dezember 2026 (US-Ostküstenzeit) bietet der Anbieter Pro mit 50 % Rabatt für 19,50 US-Dollar an; vom 25. Dezember 2026 bis zum 31. Januar 2027 gibt es mit dem Code NEWYEAR 33 % Rabatt, also 26,13 US-Dollar.** Die Nutzungsbedingungen sehen eine Rückerstattung innerhalb von 30 Tagen vor. Gratis-Chats sind auf 8K Kontext begrenzt, Pro am Mac auf 128K. Unter Windows sind vorerst nur Nano und Lite verfügbar, auch mit Pro."
        ],
        "columns": [
          "Stufe",
          "Basis",
          "Speicher",
          "Plan"
        ],
        "rows": [
          {
            "Stufe": "Nano",
            "Basis": "Qwen3.5-4B",
            "Speicher": "6 GB",
            "Plan": "Gratis"
          },
          {
            "Stufe": "Lite",
            "Basis": "Qwen3.5-9B",
            "Speicher": "12 GB",
            "Plan": "Gratis"
          },
          {
            "Stufe": "Quick",
            "Basis": "Gemma 4 26B",
            "Speicher": "16 GB",
            "Plan": "Pro"
          },
          {
            "Stufe": "Core",
            "Basis": "Qwen3.6-27B",
            "Speicher": "24 GB",
            "Plan": "Pro"
          },
          {
            "Stufe": "Vision 3.8",
            "Basis": "Qwen3.8-27B",
            "Speicher": "24 GB",
            "Plan": "Pro"
          },
          {
            "Stufe": "Plus",
            "Basis": "Qwen3.5-397B",
            "Speicher": "64 GB",
            "Plan": "Pro"
          }
        ],
        "note": "Modellliste und Speicherangaben laut Anbieter. Das größte Modell braucht zusätzlich etwa 209 GB Festplattenplatz."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Laut Datenschutzerklärung läuft die Inferenz auf dem Gerät, ohne Inferenz-Telemetrie, ohne automatische Absturzberichte und ohne Analyse-Werkzeug in der Desktop-App.** Der Code ist geschlossen und dieser Test hat den Netzwerkverkehr nicht untersucht; es sind also Angaben des Anbieters. Ins Internet geht die App für:"
        ],
        "items": [
          "Update-Prüfungen, die automatisch erfolgen.",
          "Lizenzaktivierung und regelmäßige Nachprüfungen bei Pro sowie eine Preisabfrage beim Öffnen des Upgrade-Fensters.",
          "Modell-Downloads von Hugging Face; dort sind Ihre IP-Adresse und das geladene Modell sichtbar.",
          "Websuche und Research, nur wenn Sie die Websuche einschalten.",
          "Cloud-Modelle, nur wenn Sie einen eigenen API-Schlüssel eintragen; Ihre Eingaben gehen dann an diesen Anbieter."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier im Vergleich zu Alternativen",
        "content": [
          "Drei weitere Desktop-Apps für lokale Modelle bieten sich zum Vergleich an."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preis und Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "Outlier",
            "Plattformen": "Mac (Apple Silicon), Windows",
            "Preis und Lizenz": "Freemium, proprietär",
            "Wichtigster Unterschied": "Chat, Datei-Agent und Recherche in einer App"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis und Lizenz": "Gratis, proprietär",
            "Wichtigster Unterschied": "Großer Modellkatalog, drei Systeme"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis und Lizenz": "Gratis, Open Source",
            "Wichtigster Unterschied": "Quelloffene Chat-App für drei Systeme"
          },
          {
            "App": "[Osaurus](/de/power-local-llm/osaurus-ai-review)",
            "Plattformen": "Mac",
            "Preis und Lizenz": "Gratis, MIT",
            "Wichtigster Unterschied": "Quelloffene native Mac-App"
          }
        ],
        "note": "Funktionen und Preise ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Vom Entwickler",
        "content": [
          "Matthew Kerr, der Entwickler von Outlier, hat bestätigt, dass dieser Test zutrifft, und zwei Aktualisierungen geschickt, die Windows-Version und den Jahresendpreis; beide sind eingearbeitet. Die Anmerkung unten stammt vom Entwickler selbst und ist keine unabhängige Einschätzung von PromptQuorum.",
          "„Die Idee hinter Outlier ist eine Mac-App, in der Chat, Ihre Dateien und die Websuche alle auf Ihrem eigenen Rechner bleiben und die Sie einmal bezahlen statt jeden Monat. Der Datei-Agent fragt nach, bevor er etwas ändert, Research nennt seine Quellen, und die lokale API von Pro lässt Werkzeuge wie Claude Code dieselben Modelle auf Ihrem Mac nutzen.“"
        ],
        "note": "— Matthew Kerr, Entwickler von Outlier"
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Outlier auf einem Intel-Mac?",
            "a": "Nein. Der Anbieter nennt nur Apple-Silicon-Chips ab dem M1."
          },
          {
            "q": "Läuft Outlier unter Windows?",
            "a": "Ja. Laut Anbieter werden Windows 10 22H2 und Windows 11 auf einem 64-Bit-x86-Prozessor mit AVX2 unterstützt; der Download steht auf der Download-Seite des Anbieters. Vorerst laufen dort nur die Modelle Nano und Lite, auch mit Pro."
          },
          {
            "q": "Was kostet Outlier Pro?",
            "a": "Einmalig 39 US-Dollar, ohne Abo. Bis zum 24. Dezember 2026 (US-Ostküstenzeit) bietet der Anbieter Pro mit 50 % Rabatt für 19,50 US-Dollar an; vom 25. Dezember 2026 bis zum 31. Januar 2027 gibt es mit dem Code NEWYEAR 33 % Rabatt, also 26,13 US-Dollar."
          },
          {
            "q": "Kann ich meinen eigenen OpenAI- oder Anthropic-Schlüssel nutzen?",
            "a": "Ja. Sie können einen Schlüssel für OpenAI, Anthropic oder einen kompatiblen Dienst eintragen; diese Chats verarbeitet dann der jeweilige Anbieter, nicht Ihr Mac."
          },
          {
            "q": "Was passiert mit einer Pro-Lizenz, wenn das Produkt eingestellt wird?",
            "a": "Laut Nutzungsbedingungen gilt die Lizenz für die Lebensdauer des Produkts, mit 90 Tagen Vorankündigung und einer letzten Version bei Einstellung."
          },
          {
            "q": "Sind die Modelle offen?",
            "a": "Die Nutzungsbedingungen nennen Apache 2.0 für die Chat-Modelle. Das gilt für die Modellgewichte, nicht für die App."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Outlier ist einen Versuch wert, wenn Sie auf einem Mac mit Apple Silicon lokal chatten und programmieren möchten, ohne selbst einen Modellserver einzurichten.",
          "Die Grenzen: geschlossener Quellcode, Entwicklung durch eine Person, unter Windows nur die Gratis-Modelle Nano und Lite, und größere Modelle, langer Kontext und lokale API gibt es nur mit Pro. Wenn Ihnen Open Source wichtig ist, vergleichen Sie zuerst Jan oder Osaurus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Outlier-Website](https://outlier.host/) — Produkt, Modelle, Preis und Anforderungen",
          "[Download-Seite von Outlier](https://outlier.host/download/) — Downloads für Mac und Windows, Anforderungen",
          "[Datenschutzerklärung von Outlier](https://outlier.host/privacy.html) — Datenverarbeitung und Netzwerkverbindungen",
          "[Nutzungsbedingungen von Outlier](https://outlier.host/terms.html) — Lizenz, Rückerstattung und Modelllizenzen",
          "[Über Outlier](https://outlier.host/about/) — Anbieter",
          "[Outlier-Hilfe](https://outlier.host/help/) — Installation und Lizenzaktivierung",
          "[Entwicklerdokumentation](https://outlier.host/developers/) — lokale API",
          "[Outlier-Releases](https://github.com/Outlier-host/outlier-app-releases/releases) — Versionen und Erscheinungsdaten"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LM Studio](/de/power-local-llm/lm-studio-review) — eine verbreitete Desktop-App für lokale Modelle.",
          "[Jan](/de/power-local-llm/jan-review) — eine quelloffene Chat-App, die offline läuft.",
          "[Osaurus](/de/power-local-llm/osaurus-ai-review) — eine native, quelloffene Mac-Alternative.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-es.webp",
    "title": "Reseña de Outlier: IA local para chat y código en Mac",
    "seoTitle": "Reseña de Outlier: IA local para chat y código en Mac",
    "intro": "Outlier es una app de escritorio para Mac y Windows que ejecuta modelos de IA abiertos en tu propio equipo para chat, tareas de programación e investigación. Esta reseña explica qué funciona en local, qué sigue usando la red, qué incluyen las versiones gratis y de pago, y con qué apps similares compararla.",
    "metaDescription": "Reseña de Outlier: app que ejecuta modelos de IA en local para chat y código en Mac con Apple silicon y Windows. Plan gratis, Pro de pago único. Privacidad.",
    "twitterDescription": "Reseña de Outlier: IA local para chat y código en Mac con Apple silicon. Plan gratis, Pro de pago único, código cerrado.",
    "audience": "Usuarios de Mac con Apple silicon que quieren chatear y programar con modelos de IA que se ejecutan en su equipo.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier reseña",
      "outlier app",
      "outlier mac",
      "ia local mac",
      "chat ia sin internet mac",
      "asistente de código local mac"
    ],
    "current_hardware_mentioned": [
      "Mac con Apple silicon"
    ],
    "leadAnswerBlock": "**Outlier es una app de código cerrado para Mac con Apple silicon y, con sus dos modelos gratuitos, para Windows; ejecuta modelos de IA abiertos en tu equipo y, según su desarrollador, tus chats y tu código se quedan ahí salvo que actives la búsqueda web, Research o un modelo en la nube.** Esta reseña se basa en las páginas públicas del desarrollador, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vale la pena Outlier para usar IA local en un Mac?",
        "answer": "Sí, si tienes un Mac con Apple silicon y quieres una sola app para chatear y programar. Empieza con la versión gratis y comprueba si los modelos pequeños te bastan.",
        "bullets": [
          "Prueba los modelos gratuitos con tus propias tareas antes de pagar.",
          "Revisa cuánta memoria tienes antes de elegir un modelo mayor.",
          "Deja desactivadas la búsqueda web y la nube con material sensible."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar Outlier",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-outlier"
      },
      {
        "label": "Modelos y precio",
        "anchor": "models-pricing"
      },
      {
        "label": "Privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Del creador",
        "anchor": "from-the-maker"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Outlier es una app para Mac que ejecuta modelos de IA abiertos en local para chat, tareas con archivos y código, e investigación con fuentes."
          },
          {
            "type": "plain-terms",
            "text": "Descargas la app y un modelo una vez; después tu Mac genera las respuestas, incluso sin internet."
          }
        ],
        "items": [
          "Precio: versión gratis con dos modelos pequeños y licencia Pro de pago único (39 dólares; 19,50 dólares hasta el 24 de diciembre de 2026 y 26,13 dólares con el código NEWYEAR hasta el 31 de enero de 2027).",
          "Plataforma: Mac con chip M1 o posterior y macOS 15 o superior; los Mac con Intel no son compatibles. En Windows 10 22H2 u 11 (64 bits, AVX2) por ahora solo se ejecutan los modelos gratuitos Nano y Lite.",
          "Motor: los modelos se ejecutan en el equipo con MLX, el framework de aprendizaje automático de Apple.",
          "Desarrollador: Kerr & Company LLC, en Grand Rapids (Michigan), un proyecto de una sola persona.",
          "Código: el de la app no es público."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Outlier",
        "content": [
          "**El desarrollador ofrece un DMG notarizado de unos 277 MB; también puedes usar Homebrew: `brew install --cask outlier-host/tap/outlier`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://outlier.host/)"
          },
          {
            "Elemento": "Ayuda e instalación",
            "Enlace": "[Ayuda e instalación](https://outlier.host/help/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://outlier.host/privacy.html)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[Condiciones](https://outlier.host/terms.html)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Notas de versión](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "Outlier funciona también en Windows 10 22H2 o Windows 11 (procesador x86 de 64 bits con AVX2); la [página de descarga](https://outlier.host/download/) incluye Mac y Windows. Por ahora solo están disponibles Nano y Lite, incluso con Pro. No se menciona versión para Linux."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Outlier"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Outlier": "Mac 1.11.1020 (22 de noviembre de 2026); Windows 1.11.1022 (14 de diciembre de 2026)"
          },
          {
            "Característica": "Plataformas",
            "Outlier": "Mac (Apple silicon); Windows 10 22H2 u 11 (solo Nano y Lite)"
          },
          {
            "Característica": "Memoria mínima",
            "Outlier": "6 GB para el modelo más pequeño"
          },
          {
            "Característica": "Sin conexión",
            "Outlier": "Sí tras descargar el modelo, según el desarrollador"
          },
          {
            "Característica": "API local",
            "Outlier": "Sí, en Pro (compatible con OpenAI)"
          },
          {
            "Característica": "Imágenes",
            "Outlier": "Sí, con el modelo Vision (Pro)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "Qué es Outlier",
        "content": [
          "**Reúne en una app una ventana de chat, un agente para tus archivos y un modo de investigación.** Según el desarrollador, el agente puede leer y editar archivos y ejecutar comandos cuando lo apruebas, y Research busca en la web y cita sus fuentes.",
          "La app guarda además el historial y una memoria en tu Mac, exporta chats en Markdown y lee imágenes y PDF con texto; no admite PDF escaneados. La versión Pro ofrece una API local en `127.0.0.1:8766` para que otras herramientas usen el modelo, y las notas de versión mencionan un botón para conectar Claude Code."
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "Modelos y precio",
        "content": [
          "**La versión gratis no requiere cuenta; Pro cuesta 39 dólares una sola vez, sin suscripción, y puede estar activa en hasta tres Mac. Hasta el 24 de diciembre de 2026 (hora del este de EE. UU.) el desarrollador lo ofrece con un 50 % de descuento, por 19,50 dólares; del 25 de diciembre de 2026 al 31 de enero de 2027, con el código NEWYEAR, tiene un 33 % de descuento, por 26,13 dólares.** Las condiciones prevén reembolso en 30 días. Los chats gratis tienen un contexto de 8K y los de Pro en Mac, de 128K. En Windows, por ahora solo están disponibles Nano y Lite, incluso con Pro."
        ],
        "columns": [
          "Nivel",
          "Basado en",
          "Memoria",
          "Plan"
        ],
        "rows": [
          {
            "Nivel": "Nano",
            "Basado en": "Qwen3.5-4B",
            "Memoria": "6 GB",
            "Plan": "Gratis"
          },
          {
            "Nivel": "Lite",
            "Basado en": "Qwen3.5-9B",
            "Memoria": "12 GB",
            "Plan": "Gratis"
          },
          {
            "Nivel": "Quick",
            "Basado en": "Gemma 4 26B",
            "Memoria": "16 GB",
            "Plan": "Pro"
          },
          {
            "Nivel": "Core",
            "Basado en": "Qwen3.6-27B",
            "Memoria": "24 GB",
            "Plan": "Pro"
          },
          {
            "Nivel": "Vision 3.8",
            "Basado en": "Qwen3.8-27B",
            "Memoria": "24 GB",
            "Plan": "Pro"
          },
          {
            "Nivel": "Plus",
            "Basado en": "Qwen3.5-397B",
            "Memoria": "64 GB",
            "Plan": "Pro"
          }
        ],
        "note": "Modelos y cifras de memoria según el desarrollador. El modelo más grande necesita además unos 209 GB de disco."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**La política de privacidad dice que la inferencia ocurre en el equipo y que no hay telemetría de inferencia, informes automáticos de fallos ni herramientas de analítica en la app.** El código es cerrado y esta reseña no analizó el tráfico de red, así que son afirmaciones del desarrollador. La app sí se conecta a internet para:"
        ],
        "items": [
          "Buscar actualizaciones, de forma automática.",
          "Activar la licencia Pro y revisarla periódicamente, y consultar el precio al abrir la ventana de mejora.",
          "Descargar modelos de Hugging Face, que ve tu dirección IP y qué modelo descargas.",
          "Búsqueda web y Research, solo si activas la búsqueda web.",
          "Modelos en la nube, solo si añades tu propia clave de API; entonces tus mensajes van a ese proveedor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier frente a las alternativas",
        "content": [
          "Merece la pena compararla con otras tres apps de escritorio para modelos locales."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Precio y licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "Outlier",
            "Plataformas": "Mac (Apple silicon), Windows",
            "Precio y licencia": "Freemium, propietaria",
            "Diferencia principal": "Chat, agente de archivos e investigación"
          },
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio y licencia": "Gratis, propietaria",
            "Diferencia principal": "Gran catálogo de modelos, tres sistemas"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio y licencia": "Gratis, código abierto",
            "Diferencia principal": "App de chat abierta para tres sistemas"
          },
          {
            "App": "[Osaurus](/es/power-local-llm/osaurus-ai-review)",
            "Plataformas": "Mac",
            "Precio y licencia": "Gratis, MIT",
            "Diferencia principal": "App nativa para Mac de código abierto"
          }
        ],
        "note": "Las funciones y los precios cambian; revisa cada proyecto antes de decidir."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Del creador",
        "content": [
          "Matthew Kerr, desarrollador de Outlier, confirmó que esta reseña es correcta y envió dos novedades, la versión para Windows y el precio de fin de año, que ya están aplicadas. La nota de abajo son palabras del propio desarrollador, no una valoración independiente de PromptQuorum.",
          "«La idea de Outlier es una sola app para Mac donde el chat, tus archivos y la investigación en la web se quedan en tu propio equipo, y se paga una vez en lugar de cada mes. El agente de archivos pregunta antes de cambiar nada, Research cita sus fuentes y la API local de Pro permite que herramientas como Claude Code usen los mismos modelos en tu Mac.»"
        ],
        "note": "— Matthew Kerr, creador de Outlier"
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Outlier en un Mac con Intel?",
            "a": "No. El desarrollador solo indica chips Apple silicon, a partir del M1."
          },
          {
            "q": "¿Funciona Outlier en Windows?",
            "a": "Sí. Según el desarrollador, se admite Windows 10 22H2 o Windows 11 con un procesador x86 de 64 bits con AVX2, y la descarga está en su página de descargas. Por ahora solo se ejecutan allí los modelos Nano y Lite, incluso con Pro."
          },
          {
            "q": "¿Cuánto cuesta Outlier Pro?",
            "a": "39 dólares una sola vez, sin suscripción. Hasta el 24 de diciembre de 2026 (hora del este de EE. UU.) el desarrollador lo ofrece con un 50 % de descuento, por 19,50 dólares; del 25 de diciembre de 2026 al 31 de enero de 2027, con el código NEWYEAR, tiene un 33 % de descuento, por 26,13 dólares."
          },
          {
            "q": "¿Puedo usar mi propia clave de OpenAI o Anthropic?",
            "a": "Sí. Puedes añadir una clave de OpenAI, Anthropic o un servicio compatible; esos chats los procesa ese proveedor, no tu Mac."
          },
          {
            "q": "¿Qué pasa con la licencia Pro si el producto se abandona?",
            "a": "Según las condiciones, la licencia dura lo que dure el producto, con 90 días de aviso y una versión final si se cierra."
          },
          {
            "q": "¿Los modelos son abiertos?",
            "a": "Las condiciones indican Apache 2.0 para los modelos de chat. Se aplica a los pesos del modelo, no a la app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Outlier merece una prueba si quieres chatear y programar en local en un Mac con Apple silicon sin montar tú un servidor de modelos.",
          "Sus límites: código cerrado, un solo desarrollador, en Windows solo los modelos gratuitos Nano y Lite, y los modelos grandes, el contexto largo y la API local exigen Pro. Si el código abierto te importa, compara antes Jan u Osaurus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Outlier](https://outlier.host/) — producto, modelos, precio y requisitos",
          "[Descargas de Outlier](https://outlier.host/download/) — descargas para Mac y Windows y requisitos",
          "[Política de privacidad de Outlier](https://outlier.host/privacy.html) — tratamiento de datos y conexiones",
          "[Condiciones de Outlier](https://outlier.host/terms.html) — licencia, reembolso y licencias de modelos",
          "[Acerca de Outlier](https://outlier.host/about/) — desarrollador",
          "[Ayuda de Outlier](https://outlier.host/help/) — instalación y activación",
          "[Documentación para desarrolladores](https://outlier.host/developers/) — API local",
          "[Versiones de Outlier](https://github.com/Outlier-host/outlier-app-releases/releases) — versiones y fechas"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio muy usada para modelos locales.",
          "[Jan](/es/power-local-llm/jan-review) — una app de chat de código abierto que funciona sin conexión.",
          "[Osaurus](/es/power-local-llm/osaurus-ai-review) — una alternativa nativa y abierta para Mac.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-fr.webp",
    "title": "Test d’Outlier : IA locale pour discuter et coder sur Mac",
    "seoTitle": "Test d’Outlier : IA locale pour discuter et coder sur Mac",
    "intro": "Outlier est une application de bureau pour Mac et Windows qui exécute des modèles d’IA ouverts sur votre ordinateur pour discuter, coder et faire des recherches. Ce test détaille ce qui tourne en local, ce qui utilise encore le réseau, le contenu des versions gratuite et payante et les applications similaires à comparer.",
    "metaDescription": "Test d’Outlier : app qui exécute des modèles d’IA en local pour discuter et coder sur Mac Apple silicon et Windows. Offre gratuite, Pro en achat unique.",
    "twitterDescription": "Test d’Outlier : IA locale pour discuter et coder sur Mac Apple silicon. Offre gratuite, Pro en achat unique, code fermé.",
    "audience": "Utilisateurs de Mac Apple silicon qui veulent discuter et coder avec des modèles d’IA exécutés sur leur machine.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier test",
      "outlier app",
      "outlier mac",
      "ia locale mac",
      "chat ia hors ligne mac",
      "assistant de code local mac"
    ],
    "current_hardware_mentioned": [
      "Mac Apple silicon"
    ],
    "leadAnswerBlock": "**Outlier est une application à code fermé pour Mac Apple silicon et, avec ses deux modèles gratuits, pour Windows ; elle exécute des modèles d’IA ouverts sur votre machine et, selon l’éditeur, vos conversations et votre code y restent tant que vous n’activez ni la recherche web, ni Research, ni un modèle cloud.** Ce test s’appuie sur les pages publiques de l’éditeur, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Outlier vaut-il le coup pour l’IA locale sur Mac ?",
        "answer": "Oui, si vous avez un Mac Apple silicon et voulez une seule application pour discuter et coder. Commencez par la version gratuite et vérifiez si les petits modèles vous suffisent.",
        "bullets": [
          "Essayez les modèles gratuits sur vos propres tâches avant de payer.",
          "Vérifiez votre mémoire avant de choisir un modèle plus grand.",
          "Laissez la recherche web et le cloud désactivés pour les contenus sensibles."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Télécharger Outlier",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Présentation",
        "anchor": "what-is-outlier"
      },
      {
        "label": "Modèles et prix",
        "anchor": "models-pricing"
      },
      {
        "label": "Confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Le mot du créateur",
        "anchor": "from-the-maker"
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
            "text": "Outlier est une application Mac qui exécute des modèles d’IA ouverts en local pour discuter, travailler sur des fichiers et du code, et faire des recherches sourcées."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléchargez l’application et un modèle une fois ; ensuite votre Mac rédige les réponses, même sans internet."
          }
        ],
        "items": [
          "Prix : une version gratuite avec deux petits modèles, et une licence Pro payée une seule fois (39 dollars ; 19,50 dollars jusqu’au 24 décembre 2026, puis 26,13 dollars avec le code NEWYEAR jusqu’au 31 janvier 2027).",
          "Plateforme : Mac avec puce M1 ou plus récente sous macOS 15 ou ultérieur ; les Mac Intel ne sont pas pris en charge. Sous Windows 10 22H2 ou 11 (64 bits, AVX2), seuls les modèles gratuits Nano et Lite tournent pour l’instant.",
          "Moteur : les modèles tournent sur l’appareil avec MLX, le framework d’apprentissage automatique d’Apple.",
          "Éditeur : Kerr & Company LLC à Grand Rapids (Michigan), projet d’une seule personne.",
          "Code : celui de l’application n’est pas public."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger Outlier",
        "content": [
          "**L’éditeur propose un DMG notarié d’environ 277 Mo ; Homebrew fonctionne aussi : `brew install --cask outlier-host/tap/outlier`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://outlier.host/)"
          },
          {
            "Élément": "Aide et installation",
            "Lien": "[Aide et installation](https://outlier.host/help/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://outlier.host/privacy.html)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://outlier.host/terms.html)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Notes de version](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "Outlier fonctionne aussi sous Windows 10 22H2 ou Windows 11 (processeur x86 64 bits avec AVX2) ; la [page de téléchargement](https://outlier.host/download/) propose Mac et Windows. Pour l’instant, seuls Nano et Lite y sont disponibles, même avec Pro. Aucune version Linux n’est indiquée."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Outlier"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Outlier": "Mac 1.11.1020 (22 novembre 2026) ; Windows 1.11.1022 (14 décembre 2026)"
          },
          {
            "Critère": "Plateformes",
            "Outlier": "Mac (Apple silicon) ; Windows 10 22H2 ou 11 (Nano et Lite uniquement)"
          },
          {
            "Critère": "Mémoire minimale",
            "Outlier": "6 Go pour le plus petit modèle"
          },
          {
            "Critère": "Hors ligne",
            "Outlier": "Oui après le téléchargement du modèle, selon l’éditeur"
          },
          {
            "Critère": "API locale",
            "Outlier": "Oui, en Pro (compatible OpenAI)"
          },
          {
            "Critère": "Images",
            "Outlier": "Oui, avec le modèle Vision (Pro)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "Ce qu’est Outlier",
        "content": [
          "**L’application réunit une fenêtre de discussion, un agent pour vos fichiers et un mode recherche.** Selon l’éditeur, l’agent peut lire et modifier des fichiers et lancer des commandes après votre accord, et Research interroge le web en citant ses sources.",
          "Elle conserve aussi l’historique et une mémoire sur votre Mac, exporte les conversations en Markdown et lit les images et les PDF contenant du texte ; les PDF scannés ne sont pas pris en charge. La version Pro expose une API locale sur `127.0.0.1:8766` pour d’autres outils, et les notes de version mentionnent un bouton pour connecter Claude Code."
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "Modèles et prix",
        "content": [
          "**La version gratuite ne demande pas de compte ; Pro coûte 39 dollars une seule fois, sans abonnement, et peut être activé sur trois Mac au maximum. Jusqu’au 24 décembre 2026 (heure de la côte Est des États-Unis), l’éditeur le propose à moitié prix, soit 19,50 dollars ; du 25 décembre 2026 au 31 janvier 2027, il propose 33 % de réduction avec le code NEWYEAR, soit 26,13 dollars.** Les conditions prévoient un remboursement sous 30 jours. Le contexte est limité à 8K en gratuit et 128K en Pro sur Mac. Sous Windows, seuls Nano et Lite sont disponibles pour l’instant, même avec Pro."
        ],
        "columns": [
          "Niveau",
          "Basé sur",
          "Mémoire",
          "Offre"
        ],
        "rows": [
          {
            "Niveau": "Nano",
            "Basé sur": "Qwen3.5-4B",
            "Mémoire": "6 GB",
            "Offre": "Gratuit"
          },
          {
            "Niveau": "Lite",
            "Basé sur": "Qwen3.5-9B",
            "Mémoire": "12 GB",
            "Offre": "Gratuit"
          },
          {
            "Niveau": "Quick",
            "Basé sur": "Gemma 4 26B",
            "Mémoire": "16 GB",
            "Offre": "Pro"
          },
          {
            "Niveau": "Core",
            "Basé sur": "Qwen3.6-27B",
            "Mémoire": "24 GB",
            "Offre": "Pro"
          },
          {
            "Niveau": "Vision 3.8",
            "Basé sur": "Qwen3.8-27B",
            "Mémoire": "24 GB",
            "Offre": "Pro"
          },
          {
            "Niveau": "Plus",
            "Basé sur": "Qwen3.5-397B",
            "Mémoire": "64 GB",
            "Offre": "Pro"
          }
        ],
        "note": "Modèles et besoins en mémoire selon l’éditeur. Le plus grand modèle demande aussi environ 209 Go d’espace disque."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et accès réseau",
        "content": [
          "**La politique de confidentialité indique que l’inférence se fait sur l’appareil, sans télémétrie d’inférence, sans rapport de plantage automatique ni outil d’analyse dans l’application.** Le code est fermé et ce test n’a pas examiné le trafic réseau : il s’agit des déclarations de l’éditeur. L’application se connecte tout de même pour :"
        ],
        "items": [
          "Vérifier les mises à jour, automatiquement.",
          "Activer la licence Pro et la revérifier régulièrement, et consulter le prix à l’ouverture de la fenêtre de mise à niveau.",
          "Télécharger les modèles depuis Hugging Face, qui voit votre adresse IP et le modèle choisi.",
          "La recherche web et Research, seulement si vous activez la recherche web.",
          "Les modèles cloud, seulement si vous ajoutez votre clé d’API ; vos requêtes partent alors chez ce fournisseur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier face aux alternatives",
        "content": [
          "Trois autres applications de bureau pour modèles locaux méritent la comparaison."
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Prix et licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "Outlier",
            "Plateformes": "Mac (Apple silicon), Windows",
            "Prix et licence": "Freemium, propriétaire",
            "Différence principale": "Chat, agent de fichiers et recherche réunis"
          },
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix et licence": "Gratuit, propriétaire",
            "Différence principale": "Large catalogue de modèles, trois systèmes"
          },
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix et licence": "Gratuit, open source",
            "Différence principale": "Chat open source pour trois systèmes"
          },
          {
            "Application": "[Osaurus](/fr/power-local-llm/osaurus-ai-review)",
            "Plateformes": "Mac",
            "Prix et licence": "Gratuit, MIT",
            "Différence principale": "Application Mac native et open source"
          }
        ],
        "note": "Fonctions et prix évoluent ; vérifiez chaque projet avant de choisir."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Le mot du créateur",
        "content": [
          "Matthew Kerr, créateur d’Outlier, a confirmé que ce test est exact et a envoyé deux mises à jour, la version Windows et le prix de fin d’année, qui sont appliquées. La note ci-dessous reprend les mots du créateur, pas une évaluation indépendante de PromptQuorum.",
          "« L’idée d’Outlier, c’est une seule application Mac où le chat, vos fichiers et la recherche web restent sur votre propre ordinateur, payée une fois plutôt que chaque mois. L’agent de fichiers demande avant de modifier quoi que ce soit, Research cite ses sources, et l’API locale de Pro permet à des outils comme Claude Code d’utiliser les mêmes modèles sur votre Mac. »"
        ],
        "note": "— Matthew Kerr, créateur d’Outlier"
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Outlier fonctionne-t-il sur un Mac Intel ?",
            "a": "Non. L’éditeur n’indique que les puces Apple silicon, à partir de la M1."
          },
          {
            "q": "Outlier fonctionne-t-il sous Windows ?",
            "a": "Oui. Selon l’éditeur, Windows 10 22H2 et Windows 11 sont pris en charge sur un processeur x86 64 bits avec AVX2, et le téléchargement se trouve sur sa page de téléchargement. Pour l’instant, seuls les modèles Nano et Lite y tournent, même avec Pro."
          },
          {
            "q": "Combien coûte Outlier Pro ?",
            "a": "39 dollars une seule fois, sans abonnement. Jusqu’au 24 décembre 2026 (heure de la côte Est des États-Unis), l’éditeur le propose à moitié prix, soit 19,50 dollars ; du 25 décembre 2026 au 31 janvier 2027, il propose 33 % de réduction avec le code NEWYEAR, soit 26,13 dollars."
          },
          {
            "q": "Puis-je utiliser ma clé OpenAI ou Anthropic ?",
            "a": "Oui. Vous pouvez ajouter une clé OpenAI, Anthropic ou d’un service compatible ; ces échanges sont alors traités par ce fournisseur, pas par votre Mac."
          },
          {
            "q": "Que devient la licence Pro si le produit s’arrête ?",
            "a": "Selon les conditions, la licence dure aussi longtemps que le produit, avec 90 jours de préavis et une dernière version en cas d’arrêt."
          },
          {
            "q": "Les modèles sont-ils ouverts ?",
            "a": "Les conditions indiquent Apache 2.0 pour les modèles de discussion. Cela vise les poids des modèles, pas l’application."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Outlier mérite un essai si vous voulez discuter et coder en local sur un Mac Apple silicon sans installer vous-même un serveur de modèles.",
          "Ses limites : code fermé, un seul développeur, sous Windows seulement les modèles gratuits Nano et Lite, et les grands modèles, le contexte long et l’API locale réservés à Pro. Si l’open source compte pour vous, comparez d’abord Jan ou Osaurus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Outlier](https://outlier.host/) — produit, modèles, prix et configuration",
          "[Page de téléchargement d’Outlier](https://outlier.host/download/) — téléchargements Mac et Windows, configuration requise",
          "[Politique de confidentialité d’Outlier](https://outlier.host/privacy.html) — traitement des données et connexions",
          "[Conditions d’Outlier](https://outlier.host/terms.html) — licence, remboursement et licences des modèles",
          "[À propos d’Outlier](https://outlier.host/about/) — éditeur",
          "[Aide d’Outlier](https://outlier.host/help/) — installation et activation",
          "[Documentation développeur](https://outlier.host/developers/) — API locale",
          "[Versions d’Outlier](https://github.com/Outlier-host/outlier-app-releases/releases) — versions et dates"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LM Studio](/fr/power-local-llm/lm-studio-review) — une application de bureau très utilisée pour les modèles locaux.",
          "[Jan](/fr/power-local-llm/jan-review) — une application de chat open source qui fonctionne hors ligne.",
          "[Osaurus](/fr/power-local-llm/osaurus-ai-review) — une alternative Mac native et open source.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-ja.webp",
    "title": "Outlierレビュー：MacでローカルAIチャットとコーディング",
    "seoTitle": "Outlierレビュー：MacのローカルAIチャットとコード支援",
    "intro": "Outlierは、オープンなAIモデルを自分のMacやWindowsパソコンで動かし、チャット、コーディング、調査に使えるデスクトップアプリです。このレビューでは、ローカルで動く部分、通信が発生する部分、無料版と有料版の違い、比較したい類似アプリを紹介します。",
    "metaDescription": "OutlierレビューはApple silicon MacとWindowsでAIモデルをローカル実行するアプリを解説します。無料版あり、Proは買い切り。通信内容と代替アプリも紹介。",
    "twitterDescription": "Outlierレビュー：Apple silicon MacでローカルAIチャットとコーディング。無料版あり、Proは買い切り、ソース非公開。",
    "audience": "自分のMac上で動くAIモデルとチャットやコーディングをしたいApple silicon搭載Macのユーザー。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier レビュー",
      "outlier アプリ",
      "outlier mac",
      "ローカルAI mac",
      "オフライン AIチャット mac",
      "ローカル コーディング支援 mac"
    ],
    "current_hardware_mentioned": [
      "Apple silicon搭載Mac"
    ],
    "leadAnswerBlock": "**Outlierは、オープンなAIモデルを手元のマシンで実行する、ソース非公開のアプリです。Apple silicon Macに対応し、Windowsでは無料の2モデルが使えます。開発元によると、ウェブ検索、Research、クラウドモデルを有効にしない限り、チャットとコードは手元のマシン内に残ります。** このレビューは開発元の公開ページに基づくもので、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "MacでローカルAIを使うならOutlierは試す価値がありますか？",
        "answer": "Apple silicon搭載Macで、チャットとコーディングを1つのアプリで済ませたいなら試す価値があります。まず無料版で、小型モデルが自分の作業に足りるか確認しましょう。",
        "bullets": [
          "支払う前に、無料モデルを自分の作業で試してください。",
          "大きなモデルを選ぶ前にメモリ容量を確認してください。",
          "機密情報を扱うときはウェブ検索とクラウドモデルをオフにしてください。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Outlierを入手",
        "anchor": "get-it"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "どんなアプリか",
        "anchor": "what-is-outlier"
      },
      {
        "label": "モデルと価格",
        "anchor": "models-pricing"
      },
      {
        "label": "プライバシー",
        "anchor": "privacy"
      },
      {
        "label": "代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "開発者より",
        "anchor": "from-the-maker"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Outlierは、オープンなAIモデルをローカルで実行し、チャット、ファイル操作やコーディング、出典付きの調査ができるMacアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリとモデルを一度ダウンロードすれば、その後はインターネットがなくてもMacが回答を作ります。"
          }
        ],
        "items": [
          "価格：小型モデル2種が使える無料版と、買い切りのProライセンスがあります（39ドル。2026年12月24日までは19.50ドル、その後2027年1月31日まではコードNEWYEARで26.13ドル）。",
          "対応環境：M1以降のチップとmacOS 15以降。Intel Macは非対応です。Windows 10 22H2または11（64ビット、AVX2対応）では、当面は無料のNanoとLiteのみ動作します。",
          "エンジン：Appleの機械学習フレームワークMLXで、モデルは端末内で動きます。",
          "開発元：米ミシガン州グランドラピッズのKerr & Company LLC。個人開発のプロジェクトです。",
          "ソースコード：アプリのコードは公開されていません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Outlierを入手",
        "content": [
          "**開発元はApple公証済みの約277 MBのDMGを配布しています。Homebrewでも導入できます：`brew install --cask outlier-host/tap/outlier`**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://outlier.host/)"
          },
          {
            "項目": "ヘルプとインストール",
            "リンク": "[ヘルプとインストール](https://outlier.host/help/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://outlier.host/privacy.html)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://outlier.host/terms.html)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[リリースノート](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "OutlierはWindows 10 22H2またはWindows 11（AVX2対応の64ビットx86プロセッサ）でも使えます。[ダウンロードページ](https://outlier.host/download/)にMac版とWindows版があります。Windowsでは当面、Proでも利用できるのはNanoとLiteのみです。Linux版の記載はありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Outlier"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Outlier": "Mac 1.11.1020（2026年11月22日）、Windows 1.11.1022（2026年12月14日）"
          },
          {
            "項目": "対応環境",
            "Outlier": "Mac（Apple silicon）、Windows 10 22H2/11（NanoとLiteのみ）"
          },
          {
            "項目": "最小メモリ",
            "Outlier": "最小モデルで6 GB"
          },
          {
            "項目": "オフライン利用",
            "Outlier": "モデル取得後は可能（開発元による）"
          },
          {
            "項目": "ローカルAPI",
            "Outlier": "Proで利用可能（OpenAI互換）"
          },
          {
            "項目": "画像入力",
            "Outlier": "Visionモデルで可能（Pro）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "Outlierとは",
        "content": [
          "**チャット画面、ファイルを扱うエージェント、調査モードを1つにまとめたアプリです。** 開発元によると、エージェントはユーザーの承認後にファイルの読み書きやシェルコマンドの実行ができ、Researchはウェブを検索して出典を示します。",
          "会話履歴とメモリはMacに保存され、チャットはMarkdownで書き出せます。画像とテキスト情報を持つPDFは読めますが、スキャンしたPDFには対応していません。Pro版は`127.0.0.1:8766`でローカルAPIを提供し、他のツールからモデルを利用できます。リリースノートにはClaude Codeを接続するボタンも記載されています。"
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "モデルと価格",
        "content": [
          "**無料版はアカウント不要です。Proは39ドルの買い切りでサブスクリプションはなく、最大3台のMacで有効化できます。開発元は2026年12月24日（米国東部時間）まで50％オフの19.50ドルで、2026年12月25日から2027年1月31日まではコードNEWYEARで33％オフの26.13ドルで提供しています。** 利用規約には30日間の返金が定められています。コンテキストは無料版が8K、MacのProが128Kです。Windowsでは当面、Proでも利用できるのはNanoとLiteのみです。"
        ],
        "columns": [
          "区分",
          "ベースモデル",
          "メモリ",
          "プラン"
        ],
        "rows": [
          {
            "区分": "Nano",
            "ベースモデル": "Qwen3.5-4B",
            "メモリ": "6 GB",
            "プラン": "無料"
          },
          {
            "区分": "Lite",
            "ベースモデル": "Qwen3.5-9B",
            "メモリ": "12 GB",
            "プラン": "無料"
          },
          {
            "区分": "Quick",
            "ベースモデル": "Gemma 4 26B",
            "メモリ": "16 GB",
            "プラン": "Pro"
          },
          {
            "区分": "Core",
            "ベースモデル": "Qwen3.6-27B",
            "メモリ": "24 GB",
            "プラン": "Pro"
          },
          {
            "区分": "Vision 3.8",
            "ベースモデル": "Qwen3.8-27B",
            "メモリ": "24 GB",
            "プラン": "Pro"
          },
          {
            "区分": "Plus",
            "ベースモデル": "Qwen3.5-397B",
            "メモリ": "64 GB",
            "プラン": "Pro"
          }
        ],
        "note": "モデルと必要メモリは開発元の公表値です。最大のモデルには約209 GBの空き容量も必要です。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**プライバシーポリシーによると、推論は端末内で行われ、推論のテレメトリ、クラッシュの自動報告、デスクトップアプリ内の解析ツールはありません。** コードは非公開で、このレビューでは通信内容を調べていないため、これらは開発元の説明です。アプリがインターネットに接続するのは次の場合です。"
        ],
        "items": [
          "アップデート確認（自動）。",
          "Proライセンスの有効化と定期的な再確認、アップグレード画面を開いたときの価格確認。",
          "Hugging Faceからのモデル取得。IPアドレスと取得するモデルが相手に分かります。",
          "ウェブ検索とResearch。ウェブ検索をオンにした場合のみです。",
          "クラウドモデル。自分のAPIキーを追加した場合のみで、入力内容はその事業者に送られます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlierと代替アプリの比較",
        "content": [
          "ローカルモデル向けの他のデスクトップアプリ3つと比較できます。"
        ],
        "columns": [
          "アプリ",
          "対応環境",
          "価格とライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Outlier",
            "対応環境": "Mac（Apple silicon）、Windows",
            "価格とライセンス": "フリーミアム、プロプライエタリ",
            "主な違い": "チャット、エージェント、調査が一体"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格とライセンス": "無料、プロプライエタリ",
            "主な違い": "豊富なモデル、3つのOSに対応"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格とライセンス": "無料、オープンソース",
            "主な違い": "3つのOSで使えるオープンなチャット"
          },
          {
            "アプリ": "[Osaurus](/ja/power-local-llm/osaurus-ai-review)",
            "対応環境": "Mac",
            "価格とライセンス": "無料、MIT",
            "主な違い": "オープンソースのMacネイティブアプリ"
          }
        ],
        "note": "機能と価格は変わるため、導入前に各プロジェクトで確認してください。"
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "開発者より",
        "content": [
          "Outlier開発者のMatthew Kerr氏は、このレビューの内容が正確であることを確認し、Windows版のリリースと年末の特別価格という2点の更新情報を寄せました。いずれも反映済みです。以下は開発者自身の言葉であり、PromptQuorumの独自評価ではありません。",
          "「Outlierの発想は、チャット、ファイル、ウェブ調査のすべてを自分のコンピューター上にとどめ、毎月ではなく一度だけ支払って使える、Mac向けの1つのアプリです。ファイルエージェントは変更する前に確認し、Researchは出典を示し、ProのローカルAPIを使えばClaude Codeのようなツールが同じモデルをMac上で利用できます。」"
        ],
        "note": "— Matthew Kerr氏、Outlier開発者"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Intel Macで動きますか？",
            "a": "動きません。開発元が対応としているのはM1以降のApple siliconのみです。"
          },
          {
            "q": "Windowsで動きますか？",
            "a": "動きます。開発元によると、AVX2対応の64ビットx86プロセッサを搭載したWindows 10 22H2またはWindows 11に対応し、開発元のダウンロードページから入手できます。当面は、Proを使ってもNanoとLiteのみ動作します。"
          },
          {
            "q": "Outlier Proはいくらですか？",
            "a": "39ドルの買い切りで、サブスクリプションはありません。開発元は2026年12月24日（米国東部時間）まで50％オフの19.50ドルで、2026年12月25日から2027年1月31日まではコードNEWYEARで33％オフの26.13ドルで提供しています。"
          },
          {
            "q": "自分のOpenAIやAnthropicのキーは使えますか？",
            "a": "使えます。OpenAI、Anthropic、互換サービスのキーを追加できますが、その会話はMacではなく各事業者で処理されます。"
          },
          {
            "q": "製品が終了した場合、Proライセンスはどうなりますか？",
            "a": "利用規約では、ライセンスは製品の提供期間中有効で、終了時は90日前の通知と最終版の提供があるとされています。"
          },
          {
            "q": "モデルはオープンですか？",
            "a": "利用規約はチャットモデルをApache 2.0としています。対象はモデルの重みで、アプリ本体ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "自分でモデルサーバーを構築せず、Apple silicon MacでローカルのチャットやコーディングをしたいならOutlierは試す価値があります。",
          "制約は、ソース非公開、個人開発、Windowsでは無料のNanoとLiteのみであること、そして大きなモデル、長いコンテキスト、ローカルAPIがProに限られることです。オープンソースを重視するなら、先にJanやOsaurusと比較してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Outlier公式サイト](https://outlier.host/) — 製品、モデル、価格、動作環境",
          "[Outlierダウンロードページ](https://outlier.host/download/) — Mac版とWindows版のダウンロードと動作環境",
          "[Outlierプライバシーポリシー](https://outlier.host/privacy.html) — データの扱いと通信",
          "[Outlier利用規約](https://outlier.host/terms.html) — ライセンス、返金、モデルのライセンス",
          "[Outlierについて](https://outlier.host/about/) — 開発元",
          "[Outlierヘルプ](https://outlier.host/help/) — インストールと認証",
          "[開発者向けドキュメント](https://outlier.host/developers/) — ローカルAPI",
          "[Outlierリリース](https://github.com/Outlier-host/outlier-app-releases/releases) — バージョンと公開日"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LM Studio](/ja/power-local-llm/lm-studio-review) — ローカルモデル向けの定番デスクトップアプリ。",
          "[Jan](/ja/power-local-llm/jan-review) — オフラインで動くオープンソースのチャットアプリ。",
          "[Osaurus](/ja/power-local-llm/osaurus-ai-review) — オープンソースのMacネイティブな代替アプリ。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-pt.webp",
    "title": "Análise do Outlier: IA local para chat e código no Mac",
    "seoTitle": "Análise do Outlier: IA local para chat e código no Mac",
    "intro": "Outlier é um app de desktop para Mac e Windows que roda modelos de IA abertos no seu próprio computador para chat, tarefas de programação e pesquisa. Esta análise mostra o que funciona localmente, o que ainda usa a rede, o que as versões grátis e paga incluem e com quais apps parecidos compará-lo.",
    "metaDescription": "Análise do Outlier: app que roda modelos de IA localmente para chat e código em Macs com Apple silicon e Windows. Plano grátis, Pro com pagamento único.",
    "twitterDescription": "Análise do Outlier: IA local para chat e código em Macs com Apple silicon. Plano grátis, Pro com pagamento único, código fechado.",
    "audience": "Usuários de Mac com Apple silicon que querem conversar e programar com modelos de IA que rodam no próprio computador.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier análise",
      "outlier app",
      "outlier mac",
      "ia local mac",
      "chat ia offline mac",
      "assistente de código local mac"
    ],
    "current_hardware_mentioned": [
      "Mac com Apple silicon"
    ],
    "leadAnswerBlock": "**Outlier é um app de código fechado para Macs com Apple silicon e, com seus dois modelos grátis, para Windows; ele roda modelos de IA abertos na sua máquina e, segundo o desenvolvedor, seus chats e seu código ficam nela, a menos que você ative a busca na web, o Research ou um modelo na nuvem.** Esta análise se baseia nas páginas públicas do desenvolvedor, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o Outlier para IA local no Mac?",
        "answer": "Sim, se você tem um Mac com Apple silicon e quer um só app para conversar e programar. Comece pela versão grátis e veja se os modelos pequenos dão conta do seu trabalho.",
        "bullets": [
          "Teste os modelos grátis nas suas próprias tarefas antes de pagar.",
          "Confira a memória do seu Mac antes de escolher um modelo maior.",
          "Deixe a busca na web e a nuvem desligadas para material sensível."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o Outlier",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-outlier"
      },
      {
        "label": "Modelos e preço",
        "anchor": "models-pricing"
      },
      {
        "label": "Privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Do criador",
        "anchor": "from-the-maker"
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
            "text": "Outlier é um app para Mac que roda modelos de IA abertos localmente para chat, tarefas com arquivos e código e pesquisa com fontes."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa o app e um modelo uma vez; depois o seu Mac gera as respostas, mesmo sem internet."
          }
        ],
        "items": [
          "Preço: versão grátis com dois modelos pequenos e licença Pro com pagamento único (US$ 39; US$ 19,50 até 24 de dezembro de 2026 e US$ 26,13 com o código NEWYEAR até 31 de janeiro de 2027).",
          "Plataforma: Macs com chip M1 ou mais novo e macOS 15 ou superior; Macs com Intel não são compatíveis. No Windows 10 22H2 ou 11 (64 bits, AVX2), por enquanto só rodam os modelos grátis Nano e Lite.",
          "Motor: os modelos rodam no dispositivo com MLX, o framework de aprendizado de máquina da Apple.",
          "Desenvolvedor: Kerr & Company LLC, em Grand Rapids (Michigan), projeto de uma só pessoa.",
          "Código: o do app não é público."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Outlier",
        "content": [
          "**O desenvolvedor oferece um DMG autenticado pela Apple de cerca de 277 MB; também dá para usar o Homebrew: `brew install --cask outlier-host/tap/outlier`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://outlier.host/)"
          },
          {
            "Item": "Ajuda e instalação",
            "Link": "[Ajuda e instalação](https://outlier.host/help/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://outlier.host/privacy.html)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://outlier.host/terms.html)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Notas de versão](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "O Outlier também roda no Windows 10 22H2 ou Windows 11 (processador x86 de 64 bits com AVX2); a [página de download](https://outlier.host/download/) traz Mac e Windows. Por enquanto, só Nano e Lite estão disponíveis, mesmo com o Pro. Nenhuma versão para Linux é citada."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Característica",
          "Outlier"
        ],
        "rows": [
          {
            "Característica": "Versão",
            "Outlier": "Mac 1.11.1020 (22 de novembro de 2026); Windows 1.11.1022 (14 de dezembro de 2026)"
          },
          {
            "Característica": "Plataformas",
            "Outlier": "Mac (Apple silicon); Windows 10 22H2 ou 11 (somente Nano e Lite)"
          },
          {
            "Característica": "Memória mínima",
            "Outlier": "6 GB para o menor modelo"
          },
          {
            "Característica": "Funciona offline",
            "Outlier": "Sim, após baixar o modelo, segundo o desenvolvedor"
          },
          {
            "Característica": "API local",
            "Outlier": "Sim, no Pro (compatível com OpenAI)"
          },
          {
            "Característica": "Imagens",
            "Outlier": "Sim, com o modelo Vision (Pro)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "O que é o Outlier",
        "content": [
          "**Ele reúne em um app uma janela de chat, um agente para seus arquivos e um modo de pesquisa.** Segundo o desenvolvedor, o agente pode ler e editar arquivos e executar comandos depois da sua aprovação, e o Research busca na web e cita as fontes.",
          "O app também guarda o histórico e uma memória no seu Mac, exporta conversas em Markdown e lê imagens e PDFs com texto; PDFs escaneados não são suportados. A versão Pro oferece uma API local em `127.0.0.1:8766` para outras ferramentas usarem o modelo, e as notas de versão citam um botão para conectar o Claude Code."
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "Modelos e preço",
        "content": [
          "**A versão grátis não exige conta; o Pro custa US$ 39 uma única vez, sem assinatura, e pode ficar ativo em até três Macs. Até 24 de dezembro de 2026 (horário do leste dos EUA), o desenvolvedor o oferece com 50% de desconto, por US$ 19,50; de 25 de dezembro de 2026 a 31 de janeiro de 2027, com o código NEWYEAR, o desconto é de 33%, por US$ 26,13.** Os termos preveem reembolso em 30 dias. O contexto é limitado a 8K na versão grátis e 128K no Pro para Mac. No Windows, por enquanto só Nano e Lite estão disponíveis, mesmo com o Pro."
        ],
        "columns": [
          "Nível",
          "Baseado em",
          "Memória",
          "Plano"
        ],
        "rows": [
          {
            "Nível": "Nano",
            "Baseado em": "Qwen3.5-4B",
            "Memória": "6 GB",
            "Plano": "Grátis"
          },
          {
            "Nível": "Lite",
            "Baseado em": "Qwen3.5-9B",
            "Memória": "12 GB",
            "Plano": "Grátis"
          },
          {
            "Nível": "Quick",
            "Baseado em": "Gemma 4 26B",
            "Memória": "16 GB",
            "Plano": "Pro"
          },
          {
            "Nível": "Core",
            "Baseado em": "Qwen3.6-27B",
            "Memória": "24 GB",
            "Plano": "Pro"
          },
          {
            "Nível": "Vision 3.8",
            "Baseado em": "Qwen3.8-27B",
            "Memória": "24 GB",
            "Plano": "Pro"
          },
          {
            "Nível": "Plus",
            "Baseado em": "Qwen3.5-397B",
            "Memória": "64 GB",
            "Plano": "Pro"
          }
        ],
        "note": "Lista de modelos e memória conforme o desenvolvedor. O maior modelo também precisa de cerca de 209 GB em disco."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**A política de privacidade diz que a inferência roda no dispositivo, sem telemetria de inferência, sem relatórios automáticos de falha e sem ferramenta de análise no app.** O código é fechado e esta análise não examinou o tráfego de rede, portanto são declarações do desenvolvedor. O app se conecta à internet para:"
        ],
        "items": [
          "Procurar atualizações, automaticamente.",
          "Ativar a licença Pro e revalidá-la periodicamente, e consultar o preço ao abrir a janela de upgrade.",
          "Baixar modelos do Hugging Face, que vê seu endereço IP e qual modelo você baixa.",
          "Busca na web e Research, só quando você ativa a busca na web.",
          "Modelos na nuvem, só se você adicionar sua chave de API; aí suas mensagens vão para esse provedor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier e as alternativas",
        "content": [
          "Vale comparar com outros três apps de desktop para modelos locais."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Preço e licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "Outlier",
            "Plataformas": "Mac (Apple silicon), Windows",
            "Preço e licença": "Freemium, proprietário",
            "Principal diferença": "Chat, agente de arquivos e pesquisa juntos"
          },
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço e licença": "Grátis, proprietário",
            "Principal diferença": "Grande catálogo de modelos, três sistemas"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço e licença": "Grátis, código aberto",
            "Principal diferença": "Chat de código aberto para três sistemas"
          },
          {
            "App": "[Osaurus](/pt/power-local-llm/osaurus-ai-review)",
            "Plataformas": "Mac",
            "Preço e licença": "Grátis, MIT",
            "Principal diferença": "App nativo para Mac de código aberto"
          }
        ],
        "note": "Recursos e preços mudam; confira cada projeto antes de decidir."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Do criador",
        "content": [
          "Matthew Kerr, criador do Outlier, confirmou que esta análise está correta e enviou duas atualizações, a versão para Windows e o preço de fim de ano, que foram aplicadas. A nota abaixo traz as palavras do próprio criador, não uma avaliação independente da PromptQuorum.",
          "“A ideia do Outlier é um só app para Mac em que o chat, seus arquivos e a pesquisa na web ficam no seu próprio computador, com pagamento único em vez de mensal. O agente de arquivos pergunta antes de alterar qualquer coisa, o Research cita suas fontes e a API local do Pro permite que ferramentas como o Claude Code usem os mesmos modelos no seu Mac.”"
        ],
        "note": "— Matthew Kerr, criador do Outlier"
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Outlier roda em Mac com Intel?",
            "a": "Não. O desenvolvedor lista apenas chips Apple silicon, a partir do M1."
          },
          {
            "q": "O Outlier roda no Windows?",
            "a": "Sim. Segundo o desenvolvedor, há suporte para Windows 10 22H2 ou Windows 11 em processador x86 de 64 bits com AVX2, e o download fica na página de downloads dele. Por enquanto, só os modelos Nano e Lite rodam lá, mesmo com o Pro."
          },
          {
            "q": "Quanto custa o Outlier Pro?",
            "a": "US$ 39 uma única vez, sem assinatura. Até 24 de dezembro de 2026 (horário do leste dos EUA), o desenvolvedor o oferece com 50% de desconto, por US$ 19,50; de 25 de dezembro de 2026 a 31 de janeiro de 2027, com o código NEWYEAR, o desconto é de 33%, por US$ 26,13."
          },
          {
            "q": "Posso usar minha própria chave da OpenAI ou da Anthropic?",
            "a": "Sim. Você pode adicionar uma chave da OpenAI, da Anthropic ou de um serviço compatível; essas conversas são processadas pelo provedor, não pelo seu Mac."
          },
          {
            "q": "O que acontece com a licença Pro se o produto for descontinuado?",
            "a": "Segundo os termos, a licença vale pela vida útil do produto, com aviso de 90 dias e uma versão final em caso de encerramento."
          },
          {
            "q": "Os modelos são abertos?",
            "a": "Os termos indicam Apache 2.0 para os modelos de chat. Isso vale para os pesos dos modelos, não para o app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "Vale testar o Outlier se você quer conversar e programar localmente em um Mac com Apple silicon sem configurar um servidor de modelos.",
          "Os limites: código fechado, um único desenvolvedor, no Windows apenas os modelos grátis Nano e Lite, e os modelos maiores, o contexto longo e a API local exigem o Pro. Se código aberto é importante, compare antes o Jan ou o Osaurus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Outlier](https://outlier.host/) — produto, modelos, preço e requisitos",
          "[Página de download do Outlier](https://outlier.host/download/) — downloads para Mac e Windows e requisitos",
          "[Política de privacidade do Outlier](https://outlier.host/privacy.html) — tratamento de dados e conexões",
          "[Termos do Outlier](https://outlier.host/terms.html) — licença, reembolso e licenças dos modelos",
          "[Sobre o Outlier](https://outlier.host/about/) — desenvolvedor",
          "[Ajuda do Outlier](https://outlier.host/help/) — instalação e ativação",
          "[Documentação para desenvolvedores](https://outlier.host/developers/) — API local",
          "[Versões do Outlier](https://github.com/Outlier-host/outlier-app-releases/releases) — versões e datas"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[LM Studio](/pt/power-local-llm/lm-studio-review) — um app de desktop muito usado para modelos locais.",
          "[Jan](/pt/power-local-llm/jan-review) — um app de chat de código aberto que funciona offline.",
          "[Osaurus](/pt/power-local-llm/osaurus-ai-review) — uma alternativa nativa e aberta para Mac.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-ar.webp",
    "title": "مراجعة Outlier: محادثة وبرمجة بذكاء اصطناعي محلي على Mac",
    "seoTitle": "مراجعة Outlier: ذكاء اصطناعي محلي للمحادثة والكود على Mac",
    "intro": "Outlier تطبيق سطح مكتب لأجهزة Mac وWindows يشغّل نماذج ذكاء اصطناعي مفتوحة على جهازك للمحادثة ومهام البرمجة والبحث. توضّح هذه المراجعة ما يعمل محليًا، وما يزال يستخدم الشبكة، وما تتضمنه النسختان المجانية والمدفوعة، والتطبيقات المشابهة الجديرة بالمقارنة.",
    "metaDescription": "مراجعة Outlier: تطبيق يشغّل نماذج ذكاء اصطناعي محليًا للمحادثة والبرمجة على Mac بشرائح Apple وعلى Windows. خطة مجانية ونسخة Pro بدفعة واحدة. الخصوصية.",
    "twitterDescription": "مراجعة Outlier: محادثة وبرمجة محلية على أجهزة Mac بشرائح Apple. خطة مجانية وPro بدفعة واحدة، مغلق المصدر.",
    "audience": "مستخدمو Mac بشرائح Apple الذين يريدون المحادثة والبرمجة مع نماذج تعمل على أجهزتهم.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "مراجعة outlier",
      "تطبيق outlier",
      "outlier mac",
      "ذكاء اصطناعي محلي mac",
      "محادثة ذكاء اصطناعي بدون إنترنت",
      "مساعد برمجة محلي mac"
    ],
    "current_hardware_mentioned": [
      "Mac بشريحة Apple silicon"
    ],
    "leadAnswerBlock": "**Outlier تطبيق مغلق المصدر لأجهزة Mac بشرائح Apple، ولنظام Windows مع نموذجيه المجانيين، يشغّل نماذج ذكاء اصطناعي مفتوحة على جهازك، ووفقًا لمطوّره تبقى محادثاتك وشفرتك عليه ما لم تفعّل البحث على الويب أو Research أو نموذجًا سحابيًا.** تستند هذه المراجعة إلى صفحات المطوّر العامة، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Outlier التجربة للذكاء الاصطناعي المحلي على Mac؟",
        "answer": "نعم إذا كان لديك Mac بشريحة Apple وتريد تطبيقًا واحدًا للمحادثة والبرمجة. ابدأ بالنسخة المجانية وتحقق من كفاية النماذج الصغيرة لعملك.",
        "bullets": [
          "جرّب النماذج المجانية على مهامك قبل الدفع.",
          "تحقق من حجم الذاكرة قبل اختيار نموذج أكبر.",
          "أبقِ البحث على الويب والنماذج السحابية متوقفة مع المحتوى الحساس."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Outlier",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو التطبيق",
        "anchor": "what-is-outlier"
      },
      {
        "label": "النماذج والسعر",
        "anchor": "models-pricing"
      },
      {
        "label": "الخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "من المطوّر",
        "anchor": "from-the-maker"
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Outlier تطبيق Mac يشغّل نماذج ذكاء اصطناعي مفتوحة محليًا للمحادثة ومهام الملفات والبرمجة والبحث مع ذكر المصادر."
          },
          {
            "type": "plain-terms",
            "text": "تنزّل التطبيق ونموذجًا مرة واحدة، وبعدها يكتب جهازك الإجابات حتى دون إنترنت."
          }
        ],
        "items": [
          "السعر: نسخة مجانية بنموذجين صغيرين، ورخصة Pro تُدفع مرة واحدة (39 دولارًا، و19.50 دولارًا حتى 24 ديسمبر 2026، ثم 26.13 دولارًا بالرمز NEWYEAR حتى 31 يناير 2027).",
          "المنصة: أجهزة Mac بشريحة M1 أو أحدث ونظام macOS 15 أو أحدث، ولا تُدعم أجهزة Intel. وعلى Windows 10 22H2 أو 11 (64 بت مع AVX2) يعمل حاليًا النموذجان المجانيان Nano وLite فقط.",
          "المحرك: تعمل النماذج على الجهاز عبر MLX، إطار تعلّم الآلة من Apple.",
          "المطوّر: شركة Kerr & Company LLC في غراند رابيدز بولاية ميشيغان، وهو مشروع شخص واحد.",
          "المصدر: شفرة التطبيق غير منشورة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Outlier",
        "content": [
          "**يوفّر المطوّر ملف DMG موثّقًا من Apple بحجم نحو 277 MB، ويمكن التثبيت عبر Homebrew أيضًا: `brew install --cask outlier-host/tap/outlier`**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[الموقع](https://outlier.host/)"
          },
          {
            "البند": "المساعدة والتثبيت",
            "الرابط": "[المساعدة والتثبيت](https://outlier.host/help/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://outlier.host/privacy.html)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[الشروط](https://outlier.host/terms.html)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[ملاحظات الإصدار](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "يعمل Outlier أيضًا على Windows 10 22H2 أو Windows 11 (معالج x86 بنظام 64 بت يدعم AVX2)، وتتضمن [صفحة التنزيل](https://outlier.host/download/) نسختي Mac وWindows. المتاح هناك حاليًا Nano وLite فقط، حتى مع Pro. ولا توجد نسخة Linux معلنة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Outlier"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Outlier": "Mac 1.11.1020 (22 نوفمبر 2026)؛ Windows 1.11.1022 (14 ديسمبر 2026)"
          },
          {
            "الخاصية": "المنصات",
            "Outlier": "Mac بشرائح Apple؛ Windows 10 22H2 أو 11 (Nano وLite فقط)"
          },
          {
            "الخاصية": "الحد الأدنى للذاكرة",
            "Outlier": "6 GB لأصغر نموذج"
          },
          {
            "الخاصية": "العمل دون اتصال",
            "Outlier": "نعم بعد تنزيل النموذج، وفقًا للمطوّر"
          },
          {
            "الخاصية": "API محلية",
            "Outlier": "نعم في Pro (متوافقة مع OpenAI)"
          },
          {
            "الخاصية": "إدخال الصور",
            "Outlier": "نعم مع نموذج Vision (Pro)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "ما هو Outlier",
        "content": [
          "**يجمع التطبيق نافذة محادثة ووكيلًا لملفاتك ووضعًا للبحث.** وفقًا للمطوّر، يستطيع الوكيل بعد موافقتك قراءة الملفات وتعديلها وتنفيذ أوامر الطرفية، بينما يبحث Research في الويب ويذكر مصادره.",
          "يحفظ التطبيق أيضًا سجل المحادثات والذاكرة على جهازك، ويصدّر المحادثات بصيغة Markdown، ويقرأ الصور وملفات PDF النصية، ولا يدعم الملفات الممسوحة ضوئيًا. وتوفّر نسخة Pro واجهة API محلية على `127.0.0.1:8766` لتستخدمها أدوات أخرى، وتذكر ملاحظات الإصدار زرًا لربط Claude Code."
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "النماذج والسعر",
        "content": [
          "**النسخة المجانية لا تتطلب حسابًا، ونسخة Pro بسعر 39 دولارًا تُدفع مرة واحدة دون اشتراك، ويمكن تفعيلها على ثلاثة أجهزة Mac. وحتى 24 ديسمبر 2026 (بتوقيت شرق الولايات المتحدة) يعرضها المطوّر بخصم 50% مقابل 19.50 دولارًا، ومن 25 ديسمبر 2026 حتى 31 يناير 2027 بخصم 33% مقابل 26.13 دولارًا باستخدام الرمز NEWYEAR.** تنص الشروط على استرداد خلال 30 يومًا. السياق محدود بـ 8K في المجانية و128K في Pro على Mac. وعلى Windows يتوفر حاليًا Nano وLite فقط، حتى مع Pro."
        ],
        "columns": [
          "الفئة",
          "مبني على",
          "الذاكرة",
          "الخطة"
        ],
        "rows": [
          {
            "الفئة": "Nano",
            "مبني على": "Qwen3.5-4B",
            "الذاكرة": "6 GB",
            "الخطة": "مجانية"
          },
          {
            "الفئة": "Lite",
            "مبني على": "Qwen3.5-9B",
            "الذاكرة": "12 GB",
            "الخطة": "مجانية"
          },
          {
            "الفئة": "Quick",
            "مبني على": "Gemma 4 26B",
            "الذاكرة": "16 GB",
            "الخطة": "Pro"
          },
          {
            "الفئة": "Core",
            "مبني على": "Qwen3.6-27B",
            "الذاكرة": "24 GB",
            "الخطة": "Pro"
          },
          {
            "الفئة": "Vision 3.8",
            "مبني على": "Qwen3.8-27B",
            "الذاكرة": "24 GB",
            "الخطة": "Pro"
          },
          {
            "الفئة": "Plus",
            "مبني على": "Qwen3.5-397B",
            "الذاكرة": "64 GB",
            "الخطة": "Pro"
          }
        ],
        "note": "قائمة النماذج ومتطلبات الذاكرة كما نشرها المطوّر. ويحتاج أكبر نموذج أيضًا إلى نحو 209 GB من القرص."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**تقول سياسة الخصوصية إن الاستدلال يجري على الجهاز، دون قياس عن بُعد للاستدلال ودون تقارير أعطال تلقائية ودون أداة تحليلات في التطبيق.** الشفرة مغلقة ولم تفحص هذه المراجعة حركة الشبكة، فهذه أقوال المطوّر. ويتصل التطبيق بالإنترنت من أجل:"
        ],
        "items": [
          "التحقق من التحديثات تلقائيًا.",
          "تفعيل رخصة Pro وإعادة التحقق منها دوريًا، والاستعلام عن السعر عند فتح نافذة الترقية.",
          "تنزيل النماذج من Hugging Face، الذي يرى عنوان IP والنموذج المطلوب.",
          "البحث على الويب وResearch، فقط عند تفعيل البحث.",
          "النماذج السحابية، فقط إذا أضفت مفتاح API خاصًا بك، وعندها تُرسل مدخلاتك إلى ذلك المزوّد."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier مقارنة بالبدائل",
        "content": [
          "تستحق ثلاثة تطبيقات مكتبية أخرى للنماذج المحلية المقارنة."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر والترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Outlier",
            "المنصات": "Mac (Apple silicon)، Windows",
            "السعر والترخيص": "مجاني جزئيًا، مملوك",
            "الفرق الرئيسي": "محادثة ووكيل ملفات وبحث معًا"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر والترخيص": "مجاني، مملوك",
            "الفرق الرئيسي": "مجموعة نماذج كبيرة وثلاثة أنظمة"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر والترخيص": "مجاني، مفتوح المصدر",
            "الفرق الرئيسي": "تطبيق محادثة مفتوح لثلاثة أنظمة"
          },
          {
            "التطبيق": "[Osaurus](/ar/power-local-llm/osaurus-ai-review)",
            "المنصات": "Mac",
            "السعر والترخيص": "مجاني، MIT",
            "الفرق الرئيسي": "تطبيق Mac أصلي مفتوح المصدر"
          }
        ],
        "note": "تتغير الميزات والأسعار، فتحقق من كل مشروع قبل القرار."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "من المطوّر",
        "content": [
          "أكّد Matthew Kerr، مطوّر Outlier، أن هذه المراجعة دقيقة، وأرسل تحديثين هما إصدار Windows وسعر نهاية العام، وقد طُبّقا. الملاحظة أدناه من كلام المطوّر نفسه، وليست تقييمًا مستقلًا من PromptQuorum.",
          "«فكرة Outlier هي تطبيق واحد لجهاز Mac تبقى فيه المحادثة وملفاتك والبحث على الويب كلها على حاسوبك، ويُدفع ثمنه مرة واحدة بدل دفعه كل شهر. وكيل الملفات يسأل قبل أن يغيّر أي شيء، وResearch يذكر مصادره، وواجهة API المحلية في Pro تتيح لأدوات مثل Claude Code استخدام النماذج نفسها على جهاز Mac لديك.»"
        ],
        "note": "— Matthew Kerr، مطوّر Outlier"
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Outlier على Mac بمعالج Intel؟",
            "a": "لا. يذكر المطوّر شرائح Apple فقط بدءًا من M1."
          },
          {
            "q": "هل يعمل Outlier على Windows؟",
            "a": "نعم. وفقًا للمطوّر يُدعم Windows 10 22H2 وWindows 11 على معالج x86 بنظام 64 بت يدعم AVX2، والتنزيل متاح في صفحة التنزيل لدى المطوّر. ولا يعمل هناك حاليًا سوى النموذجين Nano وLite، حتى مع Pro."
          },
          {
            "q": "كم تكلفة Outlier Pro؟",
            "a": "39 دولارًا تُدفع مرة واحدة دون اشتراك. وحتى 24 ديسمبر 2026 (بتوقيت شرق الولايات المتحدة) يعرضها المطوّر بخصم 50% مقابل 19.50 دولارًا، ومن 25 ديسمبر 2026 حتى 31 يناير 2027 بخصم 33% مقابل 26.13 دولارًا باستخدام الرمز NEWYEAR."
          },
          {
            "q": "هل يمكنني استخدام مفتاح OpenAI أو Anthropic الخاص بي؟",
            "a": "نعم. يمكنك إضافة مفتاح OpenAI أو Anthropic أو خدمة متوافقة، وعندها يعالج ذلك المزوّد المحادثات لا جهازك."
          },
          {
            "q": "ماذا يحدث لرخصة Pro إذا توقف المنتج؟",
            "a": "تنص الشروط على أن الرخصة تستمر طوال عمر المنتج، مع إشعار قبل 90 يومًا وإصدار أخير عند الإيقاف."
          },
          {
            "q": "هل النماذج مفتوحة؟",
            "a": "تذكر الشروط ترخيص Apache 2.0 لنماذج المحادثة، وهو يخص أوزان النماذج لا التطبيق نفسه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يستحق Outlier التجربة إذا أردت المحادثة والبرمجة محليًا على Mac بشريحة Apple دون إعداد خادم نماذج بنفسك.",
          "حدوده: مصدر مغلق، ومطوّر واحد، وعلى Windows يتوفر النموذجان المجانيان Nano وLite فقط، والنماذج الأكبر والسياق الطويل وواجهة API المحلية تتطلب Pro. إذا كان المصدر المفتوح مهمًا لك فقارن أولًا Jan أو Osaurus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Outlier](https://outlier.host/) — المنتج والنماذج والسعر والمتطلبات",
          "[صفحة تنزيل Outlier](https://outlier.host/download/) — تنزيلات Mac وWindows والمتطلبات",
          "[سياسة خصوصية Outlier](https://outlier.host/privacy.html) — معالجة البيانات والاتصالات",
          "[شروط Outlier](https://outlier.host/terms.html) — الترخيص والاسترداد وتراخيص النماذج",
          "[حول Outlier](https://outlier.host/about/) — المطوّر",
          "[مساعدة Outlier](https://outlier.host/help/) — التثبيت والتفعيل",
          "[وثائق المطوّرين](https://outlier.host/developers/) — واجهة API المحلية",
          "[إصدارات Outlier](https://github.com/Outlier-host/outlier-app-releases/releases) — الإصدارات وتواريخها"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق مكتبي واسع الاستخدام للنماذج المحلية.",
          "[Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة مفتوح المصدر يعمل دون اتصال.",
          "[Osaurus](/ar/power-local-llm/osaurus-ai-review) — بديل أصلي مفتوح المصدر لأجهزة Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-zh.webp",
    "title": "Outlier 评测：在 Mac 上本地运行的 AI 聊天与编程应用",
    "seoTitle": "Outlier 评测：Mac 本地 AI 聊天与编程应用详解",
    "intro": "Outlier 是一款适用于 Mac 和 Windows 的桌面应用，可在你自己的电脑上运行开放 AI 模型，用于聊天、编程和研究。本评测说明哪些功能在本地运行、哪些仍需联网、免费版与付费版包含什么，以及值得对比的同类应用。",
    "metaDescription": "Outlier 评测：一款在 Apple 芯片 Mac 和 Windows 上本地运行开放 AI 模型的应用，支持聊天与编程。提供免费版，Pro 版一次性购买。本文介绍联网情况与替代方案。",
    "twitterDescription": "Outlier 评测：在 Apple 芯片 Mac 上进行本地 AI 聊天与编程。有免费版，Pro 一次性购买，闭源。",
    "audience": "希望用运行在自己电脑上的 AI 模型聊天和编程的 Apple 芯片 Mac 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier 评测",
      "outlier 应用",
      "outlier mac",
      "mac 本地ai",
      "离线ai聊天 mac",
      "本地编程助手 mac"
    ],
    "current_hardware_mentioned": [
      "Apple 芯片 Mac"
    ],
    "leadAnswerBlock": "**Outlier 是一款闭源应用，支持 Apple 芯片 Mac，在 Windows 上可使用其两个免费模型；它在你自己的设备上运行开放 AI 模型，开发者称，只要不开启网页搜索、Research 或云端模型，聊天内容和代码就留在本机。** 本评测基于开发者的公开页面，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "想在 Mac 上用本地 AI，Outlier 值得一试吗？",
        "answer": "如果你有 Apple 芯片 Mac，并希望用一个应用完成聊天和编程，值得一试。先用免费版，看看小模型能否满足你的工作。",
        "bullets": [
          "付费前先用免费模型处理你自己的任务。",
          "选择更大的模型前先确认内存容量。",
          "处理敏感内容时关闭网页搜索和云端模型。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Outlier",
        "anchor": "get-it"
      },
      {
        "label": "要点一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "应用介绍",
        "anchor": "what-is-outlier"
      },
      {
        "label": "模型与价格",
        "anchor": "models-pricing"
      },
      {
        "label": "隐私",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "开发者的话",
        "anchor": "from-the-maker"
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
            "text": "Outlier 是一款在本地运行开放 AI 模型的 Mac 应用，可用于聊天、文件与编程任务，以及带引用来源的研究。"
          },
          {
            "type": "plain-terms",
            "text": "应用和模型只需下载一次，之后即使断网，也由你的 Mac 生成回答。"
          }
        ],
        "items": [
          "价格：免费版包含两个小模型，Pro 许可证一次性付费（39 美元；2026 年 12 月 24 日前为 19.50 美元，之后至 2027 年 1 月 31 日使用代码 NEWYEAR 为 26.13 美元）。",
          "平台：M1 或更新芯片、macOS 15 或更高版本；不支持 Intel Mac。在 Windows 10 22H2 或 11（64 位，支持 AVX2）上，目前只能运行免费的 Nano 和 Lite。",
          "引擎：模型通过苹果的机器学习框架 MLX 在设备上运行。",
          "开发者：位于美国密歇根州大急流城的 Kerr & Company LLC，为单人项目。",
          "源代码：应用代码未公开。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Outlier",
        "content": [
          "**开发者提供经苹果公证的 DMG 安装包，约 277 MB；也可用 Homebrew 安装：`brew install --cask outlier-host/tap/outlier`。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://outlier.host/)"
          },
          {
            "项目": "帮助与安装",
            "链接": "[帮助与安装](https://outlier.host/help/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://outlier.host/privacy.html)"
          },
          {
            "项目": "使用条款",
            "链接": "[使用条款](https://outlier.host/terms.html)"
          },
          {
            "项目": "版本说明",
            "链接": "[版本说明](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "Outlier 也支持 Windows 10 22H2 或 Windows 11（支持 AVX2 的 64 位 x86 处理器）；[下载页面](https://outlier.host/download/)提供 Mac 和 Windows 版本。目前 Windows 上只有 Nano 和 Lite 可用，即使购买 Pro 也一样。未列出 Linux 版。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "要点一览",
        "columns": [
          "属性",
          "Outlier"
        ],
        "rows": [
          {
            "属性": "版本",
            "Outlier": "Mac 1.11.1020（2026年11月22日）；Windows 1.11.1022（2026年12月14日）"
          },
          {
            "属性": "平台",
            "Outlier": "Apple 芯片 Mac；Windows 10 22H2 或 11（仅 Nano 和 Lite）"
          },
          {
            "属性": "最低内存",
            "Outlier": "最小模型需 6 GB"
          },
          {
            "属性": "离线使用",
            "Outlier": "下载模型后可离线（开发者说明）"
          },
          {
            "属性": "本地 API",
            "Outlier": "Pro 版提供（兼容 OpenAI）"
          },
          {
            "属性": "图片输入",
            "Outlier": "支持，需 Vision 模型（Pro）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "Outlier 是什么",
        "content": [
          "**它把聊天窗口、文件代理和研究模式整合在一个应用里。** 开发者称，代理在你批准后可以读取和编辑文件、运行命令行指令；Research 会搜索网页并标注来源。",
          "应用还在 Mac 上保存聊天记录和记忆，可将对话导出为 Markdown，能读取图片和含文字层的 PDF，但不支持扫描版 PDF。Pro 版在 `127.0.0.1:8766` 提供本地 API，供其他工具调用模型；版本说明还提到一个连接 Claude Code 的按钮。"
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "模型与价格",
        "content": [
          "**免费版无需账户；Pro 版一次性支付 39 美元，无订阅，最多可在三台 Mac 上激活。开发者在 2026 年 12 月 24 日（美国东部时间）前提供五折优惠，价格为 19.50 美元；2026 年 12 月 25 日至 2027 年 1 月 31 日使用代码 NEWYEAR 可享 33% 折扣，价格为 26.13 美元。** 条款规定 30 天内可退款。免费版上下文上限为 8K，Mac 上的 Pro 版为 128K。在 Windows 上目前只有 Nano 和 Lite 可用，即使购买 Pro 也一样。"
        ],
        "columns": [
          "档位",
          "基础模型",
          "内存",
          "方案"
        ],
        "rows": [
          {
            "档位": "Nano",
            "基础模型": "Qwen3.5-4B",
            "内存": "6 GB",
            "方案": "免费"
          },
          {
            "档位": "Lite",
            "基础模型": "Qwen3.5-9B",
            "内存": "12 GB",
            "方案": "免费"
          },
          {
            "档位": "Quick",
            "基础模型": "Gemma 4 26B",
            "内存": "16 GB",
            "方案": "Pro"
          },
          {
            "档位": "Core",
            "基础模型": "Qwen3.6-27B",
            "内存": "24 GB",
            "方案": "Pro"
          },
          {
            "档位": "Vision 3.8",
            "基础模型": "Qwen3.8-27B",
            "内存": "24 GB",
            "方案": "Pro"
          },
          {
            "档位": "Plus",
            "基础模型": "Qwen3.5-397B",
            "内存": "64 GB",
            "方案": "Pro"
          }
        ],
        "note": "模型列表和内存要求来自开发者。最大的模型还需要约 209 GB 磁盘空间。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网情况",
        "content": [
          "**隐私政策称推理在设备上完成，没有推理遥测、没有自动崩溃报告，桌面应用内也没有分析工具。** 应用代码闭源，本评测也未检查网络流量，因此以上均为开发者的说法。应用在以下情况会联网："
        ],
        "items": [
          "自动检查更新。",
          "Pro 许可证激活及定期复核，以及打开升级窗口时查询价格。",
          "从 Hugging Face 下载模型，对方可看到你的 IP 地址和所下载的模型。",
          "网页搜索和 Research，仅在你开启网页搜索时。",
          "云端模型，仅在你添加自己的 API 密钥时，此时输入内容会发送给该服务商。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier 与替代方案对比",
        "content": [
          "另外三款本地模型桌面应用值得对比。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格与许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Outlier",
            "平台": "Mac（Apple 芯片）、Windows",
            "价格与许可": "免费增值，专有",
            "主要区别": "聊天、文件代理和研究合一"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格与许可": "免费，专有",
            "主要区别": "模型目录丰富，支持三大系统"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格与许可": "免费，开源",
            "主要区别": "支持三大系统的开源聊天应用"
          },
          {
            "应用": "[Osaurus](/zh/power-local-llm/osaurus-ai-review)",
            "平台": "Mac",
            "价格与许可": "免费，MIT",
            "主要区别": "开源的原生 Mac 应用"
          }
        ],
        "note": "功能和价格可能变化，决定前请查看各项目。"
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "开发者的话",
        "content": [
          "Outlier 开发者 Matthew Kerr 确认本评测内容准确，并提供了两项更新：Windows 版发布和年末优惠价，均已采纳。下方内容是开发者本人的话，不代表 PromptQuorum 的独立评估。",
          "“Outlier 的理念是一款 Mac 应用，让聊天、你的文件和网络研究都留在你自己的电脑上，一次付费，而不是按月订阅。文件代理在改动任何内容之前都会先询问，Research 会注明来源，Pro 的本地 API 则让 Claude Code 等工具可以在你的 Mac 上使用同样的模型。”"
        ],
        "note": "— Matthew Kerr，Outlier 开发者"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Outlier 能在 Intel Mac 上运行吗？",
            "a": "不能。开发者只列出 M1 及之后的 Apple 芯片。"
          },
          {
            "q": "Outlier 能在 Windows 上运行吗？",
            "a": "可以。据开发者称，支持搭载支持 AVX2 的 64 位 x86 处理器的 Windows 10 22H2 或 Windows 11，可在开发者的下载页面获取。目前 Windows 上只能运行 Nano 和 Lite，即使购买 Pro 也一样。"
          },
          {
            "q": "Outlier Pro 多少钱？",
            "a": "一次性 39 美元，无订阅。开发者在 2026 年 12 月 24 日（美国东部时间）前提供五折优惠，价格为 19.50 美元；2026 年 12 月 25 日至 2027 年 1 月 31 日使用代码 NEWYEAR 可享 33% 折扣，价格为 26.13 美元。"
          },
          {
            "q": "可以使用自己的 OpenAI 或 Anthropic 密钥吗？",
            "a": "可以。你可以添加 OpenAI、Anthropic 或兼容服务的密钥，但这些对话由相应服务商处理，而不是你的 Mac。"
          },
          {
            "q": "如果产品停止运营，Pro 许可证怎么办？",
            "a": "条款称许可证在产品存续期内有效；若停运，会提前 90 天通知并发布最终版本。"
          },
          {
            "q": "模型是开放的吗？",
            "a": "条款标明聊天模型采用 Apache 2.0。这指模型权重，而不是应用本身。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想在 Apple 芯片 Mac 上本地聊天和编程，又不想自己搭建模型服务，Outlier 值得一试。",
          "局限在于：闭源、单人开发、Windows 上只有免费的 Nano 和 Lite，而且大模型、长上下文和本地 API 需要 Pro。如果你看重开源，请先对比 Jan 或 Osaurus。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Outlier 官网](https://outlier.host/) — 产品、模型、价格和系统要求",
          "[Outlier 下载页面](https://outlier.host/download/) — Mac 和 Windows 下载及系统要求",
          "[Outlier 隐私政策](https://outlier.host/privacy.html) — 数据处理与网络连接",
          "[Outlier 使用条款](https://outlier.host/terms.html) — 许可、退款和模型许可",
          "[关于 Outlier](https://outlier.host/about/) — 开发者",
          "[Outlier 帮助](https://outlier.host/help/) — 安装与激活",
          "[开发者文档](https://outlier.host/developers/) — 本地 API",
          "[Outlier 版本发布](https://github.com/Outlier-host/outlier-app-releases/releases) — 版本与发布日期"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LM Studio](/zh/power-local-llm/lm-studio-review) — 常用的本地模型桌面应用。",
          "[Jan](/zh/power-local-llm/jan-review) — 可离线运行的开源聊天应用。",
          "[Osaurus](/zh/power-local-llm/osaurus-ai-review) — 开源的原生 Mac 替代方案。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-10",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-10",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/outlier-review-hero-ko.webp",
    "title": "Outlier 리뷰: Mac에서 실행하는 로컬 AI 채팅·코딩 앱",
    "seoTitle": "Outlier 리뷰: Mac 로컬 AI 채팅·코딩 앱 살펴보기",
    "intro": "Outlier는 공개 AI 모델을 내 컴퓨터에서 실행해 채팅, 코딩, 리서치에 사용하는 Mac·Windows용 데스크톱 앱입니다. 이 리뷰에서는 로컬로 작동하는 부분, 네트워크를 사용하는 부분, 무료와 유료 버전의 차이, 비교할 만한 앱을 정리합니다.",
    "metaDescription": "Outlier 리뷰: 공개 AI 모델을 Apple silicon Mac과 Windows에서 로컬로 실행하는 채팅·코딩 앱입니다. 무료 버전과 1회 구매 Pro. 통신 내용과 대안을 정리했습니다.",
    "twitterDescription": "Outlier 리뷰: Apple silicon Mac의 로컬 AI 채팅과 코딩. 무료 버전, 1회 구매 Pro, 비공개 소스.",
    "audience": "내 컴퓨터에서 실행되는 AI 모델로 채팅하고 코딩하려는 Apple silicon Mac 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Outlier review",
    "targetKeywords": [
      "outlier 리뷰",
      "outlier 앱",
      "outlier mac",
      "맥 로컬 AI",
      "맥 오프라인 AI 채팅",
      "맥 로컬 코딩 도우미"
    ],
    "current_hardware_mentioned": [
      "Apple silicon Mac"
    ],
    "leadAnswerBlock": "**Outlier는 공개 AI 모델을 내 기기에서 실행하는 비공개 소스 앱으로, Apple silicon Mac을 지원하며 Windows에서는 무료 모델 두 개를 쓸 수 있습니다. 개발사에 따르면 웹 검색, Research, 클라우드 모델을 켜지 않는 한 채팅과 코드는 기기에 남습니다.** 이 리뷰는 개발사의 공개 페이지를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Mac에서 로컬 AI를 쓰려면 Outlier를 써 볼 만합니까?",
        "answer": "Apple silicon Mac이 있고 앱 하나로 채팅과 코딩을 하려면 써 볼 만합니다. 먼저 무료 버전으로 작은 모델이 작업에 충분한지 확인하십시오.",
        "bullets": [
          "결제하기 전에 무료 모델을 실제 작업에 사용해 보십시오.",
          "더 큰 모델을 고르기 전에 메모리 용량을 확인하십시오.",
          "민감한 자료를 다룰 때는 웹 검색과 클라우드 모델을 꺼 두십시오."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Outlier 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "어떤 앱인가",
        "anchor": "what-is-outlier"
      },
      {
        "label": "모델과 가격",
        "anchor": "models-pricing"
      },
      {
        "label": "개인정보",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "개발자의 말",
        "anchor": "from-the-maker"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Outlier는 공개 AI 모델을 로컬에서 실행해 채팅, 파일·코딩 작업, 출처가 있는 리서치를 지원하는 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱과 모델을 한 번 내려받으면 그다음부터는 인터넷 없이도 Mac이 답변을 만듭니다."
          }
        ],
        "items": [
          "가격: 작은 모델 두 개를 쓰는 무료 버전과 1회 결제 Pro 라이선스가 있습니다(39달러, 2026년 12월 24일까지 19.50달러, 이후 2027년 1월 31일까지 NEWYEAR 코드로 26.13달러).",
          "플랫폼: M1 이상 칩과 macOS 15 이상이 필요하며 Intel Mac은 지원하지 않습니다. Windows 10 22H2 또는 11(64비트, AVX2)에서는 당분간 무료 모델인 Nano와 Lite만 실행됩니다.",
          "엔진: 모델은 Apple의 머신러닝 프레임워크 MLX로 기기에서 실행됩니다.",
          "개발사: 미국 미시간주 그랜드래피즈의 Kerr & Company LLC이며 1인 프로젝트입니다.",
          "소스: 앱 코드는 공개되어 있지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Outlier 받기",
        "content": [
          "**개발사는 Apple 공증을 받은 약 277 MB의 DMG를 제공합니다. Homebrew로도 설치할 수 있습니다: `brew install --cask outlier-host/tap/outlier`**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://outlier.host/)"
          },
          {
            "항목": "도움말과 설치",
            "링크": "[도움말과 설치](https://outlier.host/help/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://outlier.host/privacy.html)"
          },
          {
            "항목": "이용 약관",
            "링크": "[이용 약관](https://outlier.host/terms.html)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[릴리스 노트](https://github.com/Outlier-host/outlier-app-releases/releases)"
          }
        ],
        "note": "Outlier는 Windows 10 22H2 또는 Windows 11(AVX2를 지원하는 64비트 x86 프로세서)에서도 실행됩니다. [다운로드 페이지](https://outlier.host/download/)에서 Mac과 Windows 버전을 받을 수 있습니다. Windows에서는 당분간 Pro를 써도 Nano와 Lite만 사용할 수 있습니다. Linux 버전은 안내되어 있지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Outlier"
        ],
        "rows": [
          {
            "속성": "버전",
            "Outlier": "Mac 1.11.1020(2026년 11월 22일), Windows 1.11.1022(2026년 12월 14일)"
          },
          {
            "속성": "플랫폼",
            "Outlier": "Apple silicon Mac, Windows 10 22H2/11(Nano와 Lite만)"
          },
          {
            "속성": "최소 메모리",
            "Outlier": "가장 작은 모델 기준 6 GB"
          },
          {
            "속성": "오프라인 사용",
            "Outlier": "모델을 받은 뒤 가능 (개발사 설명)"
          },
          {
            "속성": "로컬 API",
            "Outlier": "Pro에서 제공 (OpenAI 호환)"
          },
          {
            "속성": "이미지 입력",
            "Outlier": "Vision 모델로 가능 (Pro)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-outlier",
        "title": "Outlier란",
        "content": [
          "**채팅 창, 파일 에이전트, 리서치 모드를 하나로 묶은 앱입니다.** 개발사에 따르면 에이전트는 사용자가 승인하면 파일을 읽고 수정하며 셸 명령을 실행할 수 있고, Research는 웹을 검색해 출처를 표시합니다.",
          "대화 기록과 메모리는 Mac에 저장되고, 대화를 Markdown으로 내보낼 수 있으며, 이미지와 텍스트가 포함된 PDF를 읽습니다. 스캔한 PDF는 지원하지 않습니다. Pro 버전은 `127.0.0.1:8766`에서 로컬 API를 제공해 다른 도구가 모델을 사용할 수 있고, 릴리스 노트에는 Claude Code 연결 버튼도 언급됩니다."
        ]
      },
      "pricing": {
        "id": "models-pricing",
        "title": "모델과 가격",
        "content": [
          "**무료 버전은 계정이 필요 없습니다. Pro는 39달러를 한 번 결제하며 구독이 없고 Mac 세 대까지 활성화할 수 있습니다. 개발사는 2026년 12월 24일(미국 동부 시간)까지 50% 할인된 19.50달러에, 2026년 12월 25일부터 2027년 1월 31일까지는 NEWYEAR 코드로 33% 할인된 26.13달러에 제공합니다.** 약관에는 30일 환불이 명시되어 있습니다. 컨텍스트는 무료 8K, Mac의 Pro 128K입니다. Windows에서는 당분간 Pro를 써도 Nano와 Lite만 사용할 수 있습니다."
        ],
        "columns": [
          "등급",
          "기반 모델",
          "메모리",
          "요금제"
        ],
        "rows": [
          {
            "등급": "Nano",
            "기반 모델": "Qwen3.5-4B",
            "메모리": "6 GB",
            "요금제": "무료"
          },
          {
            "등급": "Lite",
            "기반 모델": "Qwen3.5-9B",
            "메모리": "12 GB",
            "요금제": "무료"
          },
          {
            "등급": "Quick",
            "기반 모델": "Gemma 4 26B",
            "메모리": "16 GB",
            "요금제": "Pro"
          },
          {
            "등급": "Core",
            "기반 모델": "Qwen3.6-27B",
            "메모리": "24 GB",
            "요금제": "Pro"
          },
          {
            "등급": "Vision 3.8",
            "기반 모델": "Qwen3.8-27B",
            "메모리": "24 GB",
            "요금제": "Pro"
          },
          {
            "등급": "Plus",
            "기반 모델": "Qwen3.5-397B",
            "메모리": "64 GB",
            "요금제": "Pro"
          }
        ],
        "note": "모델 목록과 메모리 수치는 개발사 발표 기준입니다. 가장 큰 모델은 디스크 공간도 약 209 GB 필요합니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**개인정보 처리방침에 따르면 추론은 기기에서 이루어지며, 추론 텔레메트리와 자동 오류 보고가 없고 데스크톱 앱에 분석 도구도 없습니다.** 코드가 비공개이고 이 리뷰에서는 네트워크 트래픽을 검사하지 않았으므로 모두 개발사의 설명입니다. 앱은 다음 경우에 인터넷에 연결합니다."
        ],
        "items": [
          "업데이트 확인 (자동).",
          "Pro 라이선스 활성화와 정기 재확인, 업그레이드 창을 열 때의 가격 조회.",
          "Hugging Face에서 모델 다운로드. IP 주소와 받는 모델이 상대에게 보입니다.",
          "웹 검색과 Research. 웹 검색을 켠 경우에만 해당합니다.",
          "클라우드 모델. 본인의 API 키를 추가한 경우에만 사용되며, 입력 내용이 해당 업체로 전송됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Outlier와 대안 비교",
        "content": [
          "로컬 모델용 데스크톱 앱 세 가지와 비교해 볼 만합니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Outlier",
            "플랫폼": "Mac (Apple silicon), Windows",
            "가격과 라이선스": "부분 유료, 독점",
            "주요 차이": "채팅, 파일 에이전트, 리서치 통합"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격과 라이선스": "무료, 독점",
            "주요 차이": "다양한 모델, 세 가지 OS 지원"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격과 라이선스": "무료, 오픈 소스",
            "주요 차이": "세 가지 OS용 오픈 소스 채팅 앱"
          },
          {
            "앱": "[Osaurus](/ko/power-local-llm/osaurus-ai-review)",
            "플랫폼": "Mac",
            "가격과 라이선스": "무료, MIT",
            "주요 차이": "오픈 소스 Mac 네이티브 앱"
          }
        ],
        "note": "기능과 가격은 바뀔 수 있으므로 결정 전에 각 프로젝트를 확인하십시오."
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "개발자의 말",
        "content": [
          "Outlier 개발자 Matthew Kerr는 이 리뷰가 정확하다고 확인했으며, Windows 버전 출시와 연말 가격이라는 두 가지 업데이트를 보내왔습니다. 두 내용 모두 반영했습니다. 아래 글은 개발자 본인의 말이며 PromptQuorum의 독립적인 평가가 아닙니다.",
          "“Outlier의 아이디어는 채팅, 내 파일, 웹 리서치가 모두 내 컴퓨터 안에 머물고, 매달이 아니라 한 번만 결제하는 하나의 Mac 앱입니다. 파일 에이전트는 무엇이든 바꾸기 전에 먼저 묻고, Research는 출처를 밝히며, Pro의 로컬 API를 쓰면 Claude Code 같은 도구가 Mac에서 같은 모델을 사용할 수 있습니다.”"
        ],
        "note": "— Matthew Kerr, Outlier 개발자"
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Intel Mac에서 실행됩니까?",
            "a": "아닙니다. 개발사는 M1 이상의 Apple silicon만 안내합니다."
          },
          {
            "q": "Windows에서도 실행됩니까?",
            "a": "예. 개발사에 따르면 AVX2를 지원하는 64비트 x86 프로세서의 Windows 10 22H2 또는 Windows 11을 지원하며, 개발사의 다운로드 페이지에서 받을 수 있습니다. 당분간 Pro를 써도 Nano와 Lite만 실행됩니다."
          },
          {
            "q": "Outlier Pro는 얼마입니까?",
            "a": "39달러를 한 번 결제하며 구독이 없습니다. 개발사는 2026년 12월 24일(미국 동부 시간)까지 50% 할인된 19.50달러에, 2026년 12월 25일부터 2027년 1월 31일까지는 NEWYEAR 코드로 33% 할인된 26.13달러에 제공합니다."
          },
          {
            "q": "내 OpenAI나 Anthropic 키를 사용할 수 있습니까?",
            "a": "가능합니다. OpenAI, Anthropic 또는 호환 서비스의 키를 추가할 수 있으며, 해당 대화는 Mac이 아니라 그 업체에서 처리됩니다."
          },
          {
            "q": "제품이 중단되면 Pro 라이선스는 어떻게 됩니까?",
            "a": "약관에 따르면 라이선스는 제품이 유지되는 동안 유효하며, 중단 시 90일 전에 알리고 최종 버전을 제공합니다."
          },
          {
            "q": "모델은 공개 모델입니까?",
            "a": "약관은 채팅 모델에 Apache 2.0을 명시합니다. 모델 가중치에 해당하며 앱 자체에는 적용되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "모델 서버를 직접 구축하지 않고 Apple silicon Mac에서 로컬로 채팅하고 코딩하려면 Outlier를 써 볼 만합니다.",
          "한계는 비공개 소스, 1인 개발, Windows에서는 무료 모델인 Nano와 Lite만 쓸 수 있다는 점이며 큰 모델, 긴 컨텍스트, 로컬 API는 Pro에서만 제공된다는 점입니다. 오픈 소스가 중요하다면 Jan이나 Osaurus를 먼저 비교하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Outlier 웹사이트](https://outlier.host/) — 제품, 모델, 가격, 요구 사양",
          "[Outlier 다운로드 페이지](https://outlier.host/download/) — Mac·Windows 다운로드와 요구 사양",
          "[Outlier 개인정보 처리방침](https://outlier.host/privacy.html) — 데이터 처리와 네트워크 연결",
          "[Outlier 이용 약관](https://outlier.host/terms.html) — 라이선스, 환불, 모델 라이선스",
          "[Outlier 소개](https://outlier.host/about/) — 개발사",
          "[Outlier 도움말](https://outlier.host/help/) — 설치와 활성화",
          "[개발자 문서](https://outlier.host/developers/) — 로컬 API",
          "[Outlier 릴리스](https://github.com/Outlier-host/outlier-app-releases/releases) — 버전과 출시일"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LM Studio](/ko/power-local-llm/lm-studio-review) — 널리 쓰이는 로컬 모델용 데스크톱 앱.",
          "[Jan](/ko/power-local-llm/jan-review) — 오프라인에서 작동하는 오픈 소스 채팅 앱.",
          "[Osaurus](/ko/power-local-llm/osaurus-ai-review) — 오픈 소스 Mac 네이티브 대안.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
