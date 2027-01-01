// Front Porch AI Review — local character chat desktop app (linux4life1)
// Slug: front-porch-ai-review. Companion to: sillytavern-review, risuai-review, agnai-review.
// Sources (all read 2026-12-25, no hands-on testing): frontporchai.app (home, privacy.html, docs: install, getting-started, faq),
// github.com/linux4life1/front-porch-AI (README, latest release v1.7.2 of 2026-12-07, Rawhide commits to 2026-12-23).
// Free everywhere, no dollar prices: no currency localisation. No founder badge.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Creative & Roleplay",
    "originalSource": "https://frontporchai.app",
    "nugget": {
      "angle": "local characters that remember",
      "fact": "With Porch Life on, each chat keeps bond, trust, mood, needs and a journal; the app can download and start KoboldCpp.",
      "sourceUrl": "https://github.com/linux4life1/front-porch-AI",
      "readDate": "2027-01-01"
    },
    "title": "Front Porch AI Review: Local Characters That Remember",
    "seoTitle": "Front Porch AI Review: Local Characters That Remember",
    "intro": "[Front Porch AI](https://frontporchai.app) is a free, open-source desktop app for character chat and roleplay on Windows, macOS and Linux. It is made to run models on your own computer, with remote APIs as an option. This review draws on the project website, documentation, privacy policy and GitHub repository.",
    "metaDescription": "Front Porch AI is a free AGPL app whose characters keep bond, mood and a journal per chat, on models it can set up for you. Requirements and privacy.",
    "twitterDescription": "Front Porch AI is a free AGPL app whose characters keep bond, mood and a journal per chat, on models it can set up for you. Requirements and privacy.",
    "audience": "People who want character chat on their own computer and need to know the hardware limits and what goes online before they install.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI review",
    "targetKeywords": [
      "Front Porch AI review",
      "Front Porch AI Mac",
      "local character chat app",
      "Backyard AI alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**Front Porch AI gives local characters a memory: with Porch Life on, each chat keeps bond, trust, mood, needs and a journal, and the app can fetch and start the model engine for you.** **It runs on Windows, Linux and Apple Silicon Macs; Intel Macs need a remote service.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Front Porch AI work without the cloud?",
        "answer": "On supported hardware, yes. The app can download and start KoboldCpp for you, and the FAQ says chatting, memory and local voices work offline once the app, engine and a model are downloaded.",
        "bullets": [
          "Local characters can remember: Porch Life keeps bond, trust, mood and a journal per chat.",
          "Free, with no subscription and no account for chatting.",
          "Remote APIs and the community hub are opt-in.",
          "Voice output and push-to-talk run inside the app."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Front Porch AI?",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Front Porch AI",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "Front Porch AI is an AGPL desktop app for chatting with characters that keeps your library on your own machine."
          },
          {
            "type": "plain-terms",
            "text": "You install one program, let it fetch a model that fits your hardware and chat with characters that remember and change over time."
          }
        ],
        "items": [
          "Version: 1.8.0, released 28 December 2026.",
          "License: AGPL-3.0 or later since version 0.9.0.",
          "Developer: the GitHub user linux4life1; the project is not presented as a company product.",
          "Audience: the optional community hub is strictly 18+, with adult cards hidden until you opt in."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on project documents only. PromptQuorum has not run Front Porch AI, so reply quality, speed and the offline behaviour are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Not said up front:** according to the documentation, an Intel Mac can install the app but has no local engine; you choose a remote backend yourself in Settings.",
          "**Arch Linux:** if the AUR package seems behind, the guide points to the AppImage or tar.gz on the releases page.",
          "**Reason for care:** signing in to the community hub turns on an anonymous analytics ping by default. You can switch it off.",
          "**When an alternative fits:** choose [SillyTavern](/local-llms/sillytavern-review) if you want a very wide choice of backends.",
          "**What this page adds:** the hardware limits, the online features and the closest alternatives in one place."
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "What Is Front Porch AI?",
        "content": [
          "**Front Porch AI is a native desktop client for character chat that manages the model engine for you.** It imports SillyTavern, Chub and Risu V2 cards, and Backyard AI `.byaf` archives.",
          "Its distinguishing idea, called Porch Life, scores each message so that a character keeps bond, trust, mood, needs and a journal per chat. It is a switch you turn on, per chat or for all new chats."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Front Porch AI is a free download from its GitHub releases page, linked from the official website.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Installer (.exe)](https://github.com/linux4life1/front-porch-AI/releases/latest); the guide says no administrator password is needed"
          },
          {
            "Option": "macOS",
            "How to get it": "[.pkg, signed and notarized per the project](https://github.com/linux4life1/front-porch-AI/releases/latest), macOS 13.3 or newer"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage, .deb, .rpm, .tar.gz or the project’s apt and dnf repositories"
          },
          {
            "Option": "Website",
            "How to get it": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub repository](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "Nightly builds are published separately, marked as pre-releases, and keep their own library folder."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Front Porch AI",
        "content": [
          "**The order follows the getting-started guide.**"
        ],
        "numberedItems": [
          "Download the installer for your system from the GitHub releases page and install it.",
          "On first launch choose “KoboldCpp, managed by Front Porch AI”, “I have my own backend” or “Not sure yet”.",
          "Open Manage Models and download a model that fits your memory.",
          "Create or import a character card and start a chat.",
          "Optional: turn on Porch Life from the sidebar, or for all new chats in Settings."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The documented minimum is 8 GB of RAM and 10 GB of free disk space.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Operating system",
            "What the sources say": "Windows 10, macOS 13.3 Ventura or a recent Linux distribution"
          },
          {
            "Item": "Memory",
            "What the sources say": "8 GB minimum, 16 GB or more recommended"
          },
          {
            "Item": "Graphics card",
            "What the sources say": "Optional; a GPU with 8 GB or more of VRAM or an Apple Silicon Mac is recommended"
          },
          {
            "Item": "Disk space",
            "What the sources say": "10 GB free minimum, 50 GB or more for several models and voices"
          },
          {
            "Item": "Model engine",
            "What the sources say": "KoboldCpp (fetched by the app), oMLX on Apple Silicon, LM Studio or a remote API"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Engine",
          "How it connects"
        ],
        "rows": [
          {
            "Engine": "KoboldCpp",
            "How it connects": "Downloaded and started by the app; runs GGUF models"
          },
          {
            "Engine": "oMLX or LM Studio",
            "How it connects": "Your own backend, set in Settings → Backend"
          },
          {
            "Engine": "Remote API",
            "How it connects": "OpenRouter, Nano-GPT or an OpenAI-compatible address"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "items": [
          "**Chat tools.** Streamed replies, regenerate, swipe, edit, fork and photo attachments.",
          "**Group scenes.** Several characters in one chat, each with separate feelings and lore.",
          "**Voice.** Kokoro and Piper voices plus Whisper push-to-talk, without a Python setup.",
          "**Pictures.** Connects to A1111, Forge, SD.Next, ComfyUI or Draw Things, which you install and start yourself.",
          "**Phone access.** The desktop app serves a browser version over your home network or Tailscale."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**A long-running story** where a character tracks promises, mood and a journal.",
          "**A group scene** with several characters, each with separate feelings and lore.",
          "**Chat from a phone** over your home network or Tailscale while the computer runs the model."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using an Intel Mac without changing the backend.** The guide says nothing answers until you pick the OpenAI-compatible API in Settings → Backend.",
          "**Choosing a model too large for the graphics card.** The troubleshooting page says this is the usual cause of very slow replies.",
          "**Keeping models in an online-only cloud folder.** The engine cannot open them; keep the files on the device."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy, dated 30 December 2026, says that using the app offline collects nothing and that characters, chats and models stay in a folder you choose.** A remote chat or voice provider that you configure receives your prompts or text directly. The README adds that the app checks GitHub for app and KoboldCpp updates, which you can turn off.",
          "The community hub, called The Stoop, is different. Browsing needs no account; sharing does. It stores the cards you upload and a salted hash of your IP address for bans, and while you are signed in it sends a device report with operating system, app version, language and GPU details unless you turn analytics off."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s own statements. Web lookup is a separate switch, off by default, that sends queries to Wikipedia or, with your key, to Tavily."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Roleplay and story writers** who want characters with memory on their own hardware.",
          "**Former Backyard AI users** with saved archives to import.",
          "**Adults only for the hub:** the app itself needs no account."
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
            "App": "[SillyTavern](/local-llms/sillytavern-review)",
            "Platforms": "Mac, Windows, Linux, Web",
            "License": "AGPL-3.0",
            "Key difference": "Web interface in front of a backend you run; the Front Porch README itself lists it as connecting to many backends"
          },
          {
            "App": "[RisuAI](/power-local-llm/risuai-review)",
            "Platforms": "Mac, Windows, Linux, Web",
            "License": "GPL-3.0",
            "Key difference": "Roleplay frontend with a mobile-friendly interface"
          },
          {
            "App": "[Agnai](/power-local-llm/agnai-review)",
            "Platforms": "Web",
            "License": "AGPL-3.0",
            "Key difference": "Web-based roleplay frontend with character cards"
          }
        ],
        "note": "Check each project’s own page for current terms."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use ChatGPT, Claude or Gemini with it?",
            "a": "Yes, through OpenRouter or another OpenAI-compatible address with your own key. Those prompts leave your computer and are billed by the provider."
          },
          {
            "q": "Which model size should I start with?",
            "a": "The FAQ advises opening Manage Models, checking the estimated fit and leaving headroom for context and other programs. Smaller models run faster but may handle complex instructions less well."
          },
          {
            "q": "Does it have adult content?",
            "a": "The app has an 18+ themes setting, and the community hub is 18+ with adult cards hidden by default."
          },
          {
            "q": "Can I chat from my phone?",
            "a": "Yes, after you switch on the web server in the desktop app. The computer has to stay on."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Front Porch AI suits people who want a free, open-source character chat app that sets up its own model engine and keeps the library local. On an Intel Mac, connect a remote service, and switch off hub analytics if you sign in and do not want to send it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Front Porch AI website](https://frontporchai.app), read 25 December 2026.",
          "[Getting Started guide](https://frontporchai.app/docs/getting-started/) and [FAQ](https://frontporchai.app/docs/faq/): requirements and limits.",
          "[Installation guide](https://frontporchai.app/docs/install/): installers and the AUR note.",
          "[Privacy policy](https://frontporchai.app/privacy.html), dated 30 June 2026.",
          "[GitHub repository](https://github.com/linux4life1/front-porch-AI): README, licence, releases and commit dates."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[SillyTavern](/local-llms/sillytavern-review) — a local web interface for roleplay.",
          "[RisuAI](/power-local-llm/risuai-review) — a mobile-friendly roleplay frontend.",
          "[Agnai](/power-local-llm/agnai-review) — a web-based character chat frontend.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Front Porch AI Review: Local Characters That Remember",
      "description": "Front Porch AI is a free AGPL app whose characters keep bond, mood and a journal per chat, on models it can set up for you. Requirements and privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/front-porch-ai-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a local character chat app"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Front Porch AI"
        },
        {
          "@type": "Thing",
          "name": "Local character chat"
        },
        {
          "@type": "Thing",
          "name": "KoboldCpp"
        },
        {
          "@type": "Thing",
          "name": "Roleplay software"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/front-porch-ai-review"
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
          "name": "Front Porch AI Review",
          "item": "https://www.promptquorum.com/power-local-llm/front-porch-ai-review"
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
    "theme": "Creative & Roleplay",
    "title": "Front Porch AI Review: Lokale Figuren mit Gedächtnis",
    "seoTitle": "Front Porch AI Review: Lokale Figuren mit Gedächtnis",
    "intro": "[Front Porch AI](https://frontporchai.app) ist eine kostenlose Open-Source-Desktop-App für Charakter-Chats und Rollenspiel unter Windows, macOS und Linux. Sie ist dafür gebaut, Modelle auf dem eigenen Rechner auszuführen; Remote-APIs sind optional. Diese Rezension stützt sich auf die Projektwebsite, die Dokumentation, die Datenschutzerklärung und das GitHub-Repository.",
    "metaDescription": "Front Porch AI ist eine kostenlose AGPL-App, deren Figuren je Chat Bindung, Stimmung und Tagebuch behalten, mit selbst eingerichteten Modellen.",
    "twitterDescription": "Front Porch AI ist eine kostenlose AGPL-App, deren Figuren je Chat Bindung, Stimmung und Tagebuch behalten, mit selbst eingerichteten Modellen.",
    "audience": "Für alle, die Charakter-Chats auf dem eigenen Rechner wollen und vor der Installation die Hardwaregrenzen und Online-Funktionen kennen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI Test",
    "targetKeywords": [
      "Front Porch AI Test",
      "Front Porch AI Mac",
      "lokale Charakter-Chat-App",
      "Backyard AI Alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**Front Porch AI gibt lokalen Figuren ein Gedächtnis: Mit aktiviertem Porch Life behält jeder Chat Bindung, Vertrauen, Stimmung, Bedürfnisse und ein Tagebuch, und die App kann die Modell-Engine selbst laden und starten.** **Sie läuft unter Windows, Linux und auf Macs mit Apple Silicon; Intel-Macs brauchen einen Remote-Dienst.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Front Porch AI ohne Cloud?",
        "answer": "Auf unterstützter Hardware ja. Die App kann KoboldCpp selbst herunterladen und starten; laut FAQ laufen Chat, Gedächtnis und lokale Stimmen offline, sobald App, Engine und Modell geladen sind.",
        "bullets": [
          "Lokale Figuren können sich erinnern: Porch Life speichert pro Chat Bindung, Vertrauen, Stimmung und Tagebuch.",
          "Kostenlos, ohne Abo und ohne Konto für den Chat.",
          "Remote-APIs und Community-Hub sind freiwillig.",
          "Sprachausgabe und Push-to-Talk laufen in der App."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Front Porch AI?",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Front Porch AI einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut Anbieter",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
        "label": "Konkurrenten und Alternativen",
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
            "text": "Front Porch AI ist eine Desktop-App unter AGPL für Chats mit Charakteren, die Ihre Bibliothek auf dem eigenen Rechner hält."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ein Programm, lassen ein passendes Modell laden und chatten mit Charakteren, die sich erinnern und verändern."
          }
        ],
        "items": [
          "Version: 1.8.0, veröffentlicht am 28. Dezember 2026.",
          "Lizenz: AGPL-3.0 oder neuer seit Version 0.9.0.",
          "Entwickler: der GitHub-Nutzer linux4life1; ein Firmenprodukt wird nicht genannt.",
          "Zielgruppe: Der optionale Community-Hub ist streng ab 18, Inhalte für Erwachsene sind bis zur Zustimmung ausgeblendet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind nur Projektunterlagen. PromptQuorum hat Front Porch AI nicht ausgeführt; Antwortqualität, Tempo und Offline-Verhalten sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Nicht vorab gesagt:** Laut Dokumentation lässt sich auf einem Intel-Mac die App installieren, aber ohne lokale Engine; das Remote-Backend wählen Sie selbst in den Einstellungen.",
          "**Arch Linux:** Hinkt das AUR-Paket nach, verweist die Anleitung auf AppImage oder tar.gz der Releases-Seite.",
          "**Grund zur Vorsicht:** Mit der Anmeldung am Community-Hub ist ein anonymer Analyse-Ping standardmäßig aktiv. Er lässt sich abschalten.",
          "**Wann eine Alternative passt:** [SillyTavern](/de/local-llms/sillytavern-review), wenn Sie eine sehr breite Backend-Auswahl wollen.",
          "**Was diese Seite ergänzt:** Hardwaregrenzen, Online-Funktionen und die nächsten Alternativen an einem Ort."
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "Was ist Front Porch AI?",
        "content": [
          "**Front Porch AI ist ein nativer Desktop-Client für Charakter-Chats, der die Modell-Engine selbst verwaltet.** Er importiert Karten von SillyTavern, Chub und Risu V2 sowie `.byaf`-Archive von Backyard AI.",
          "Die Besonderheit heißt Porch Life: Jede Nachricht wird bewertet, sodass eine Figur pro Chat Bindung, Vertrauen, Stimmung, Bedürfnisse und ein Tagebuch führt. Die Funktion wird pro Chat oder für alle neuen Chats eingeschaltet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Front Porch AI wird kostenlos über die GitHub-Releases angeboten, verlinkt von der offiziellen Website.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So bekommen Sie es": "[Installer (.exe)](https://github.com/linux4life1/front-porch-AI/releases/latest); laut Anleitung ohne Administratorkennwort"
          },
          {
            "Option": "macOS",
            "So bekommen Sie es": "[.pkg, laut Projekt signiert und notarisiert](https://github.com/linux4life1/front-porch-AI/releases/latest), ab macOS 13.3"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "AppImage, .deb, .rpm, .tar.gz oder die apt- und dnf-Repositories des Projekts"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub-Repository](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "Nightly-Builds erscheinen getrennt als Vorabversionen mit eigenem Bibliotheksordner."
      },
      "setup": {
        "id": "setup",
        "title": "Front Porch AI einrichten",
        "content": [
          "**Die Reihenfolge folgt der Einstiegsanleitung.**"
        ],
        "numberedItems": [
          "Den Installer für Ihr System von der GitHub-Releases-Seite laden und installieren.",
          "Beim ersten Start „KoboldCpp, von Front Porch AI verwaltet“, „eigenes Backend“ oder „noch unsicher“ wählen.",
          "Manage Models öffnen und ein Modell laden, das in Ihren Speicher passt.",
          "Eine Charakterkarte anlegen oder importieren und chatten.",
          "Optional: Porch Life in der Seitenleiste oder in den Einstellungen für alle neuen Chats aktivieren."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Das dokumentierte Minimum sind 8 GB RAM und 10 GB freier Speicherplatz.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Betriebssystem",
            "Was die Quellen sagen": "Windows 10, macOS 13.3 Ventura oder eine aktuelle Linux-Distribution"
          },
          {
            "Punkt": "Arbeitsspeicher",
            "Was die Quellen sagen": "Mindestens 8 GB, empfohlen 16 GB oder mehr"
          },
          {
            "Punkt": "Grafikkarte",
            "Was die Quellen sagen": "Optional; empfohlen wird eine GPU ab 8 GB VRAM oder ein Mac mit Apple Silicon"
          },
          {
            "Punkt": "Speicherplatz",
            "Was die Quellen sagen": "Mindestens 10 GB, 50 GB oder mehr für mehrere Modelle und Stimmen"
          },
          {
            "Punkt": "Modell-Engine",
            "Was die Quellen sagen": "KoboldCpp (von der App geladen), oMLX auf Apple Silicon, LM Studio oder eine Remote-API"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Engine",
          "Anbindung"
        ],
        "rows": [
          {
            "Engine": "KoboldCpp",
            "Anbindung": "Von der App geladen und gestartet; führt GGUF-Modelle aus"
          },
          {
            "Engine": "oMLX oder LM Studio",
            "Anbindung": "Eigenes Backend unter Settings → Backend"
          },
          {
            "Engine": "Remote-API",
            "Anbindung": "OpenRouter, Nano-GPT oder eine OpenAI-kompatible Adresse"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Anbieter",
        "items": [
          "**Chat-Werkzeuge.** Gestreamte Antworten, neu erzeugen, wischen, bearbeiten, verzweigen und Fotoanhänge.",
          "**Gruppenszenen.** Mehrere Figuren in einem Chat mit getrennten Gefühlen und Lorebooks.",
          "**Sprache.** Kokoro- und Piper-Stimmen sowie Whisper-Push-to-Talk ohne Python-Einrichtung.",
          "**Bilder.** Anbindung an A1111, Forge, SD.Next, ComfyUI oder Draw Things, die Sie selbst installieren und starten.",
          "**Zugriff vom Handy.** Die Desktop-App stellt eine Browser-Version im Heimnetz oder über Tailscale bereit."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eine lange Geschichte,** in der eine Figur Versprechen, Stimmung und Tagebuch führt.",
          "**Eine Gruppenszene** mit mehreren Figuren und getrennten Gefühlen und Lore.",
          "**Chat vom Handy** über das Heimnetz oder Tailscale, während der Rechner das Modell ausführt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Intel-Mac ohne Backend-Wechsel nutzen.** Laut Anleitung antwortet nichts, bis Sie unter Settings → Backend die OpenAI-kompatible API wählen.",
          "**Ein zu großes Modell für die Grafikkarte wählen.** Laut Fehlerhilfe ist das der übliche Grund für sehr langsame Antworten.",
          "**Modelle in einem reinen Cloud-Ordner lassen.** Die Engine kann sie nicht öffnen; halten Sie die Dateien lokal."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung vom 30. Dezember 2026 wird bei Offline-Nutzung nichts erhoben; Figuren, Chats und Modelle liegen in einem Ordner Ihrer Wahl.** Ein von Ihnen eingerichteter Remote-Anbieter für Chat oder Stimme erhält Ihre Eingaben direkt. Laut README prüft die App auf GitHub nach Updates für App und KoboldCpp, was sich abschalten lässt.",
          "Der Community-Hub The Stoop ist anders: Stöbern geht ohne Konto, Teilen nicht. Er speichert hochgeladene Karten und einen gesalzenen Hash Ihrer IP-Adresse für Sperren und sendet bei angemeldeten Nutzern einen Gerätebericht mit Betriebssystem, App-Version, Sprache und GPU-Angaben, solange Sie die Analyse nicht abschalten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. Die Websuche ist ein eigener, standardmäßig ausgeschalteter Schalter, der Anfragen an Wikipedia oder mit Ihrem Schlüssel an Tavily sendet."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Rollenspiel- und Story-Fans**, die Figuren mit Gedächtnis auf eigener Hardware wollen.",
          "**Frühere Backyard-AI-Nutzer** mit gesicherten Archiven zum Import.",
          "**Hub nur für Erwachsene:** Die App selbst braucht kein Konto."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[SillyTavern](/de/local-llms/sillytavern-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Lizenz": "AGPL-3.0",
            "Wichtigster Unterschied": "Weboberfläche vor einem selbst betriebenen Backend; laut Front-Porch-README mit vielen Backends verbindbar"
          },
          {
            "App": "[RisuAI](/de/power-local-llm/risuai-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Lizenz": "GPL-3.0",
            "Wichtigster Unterschied": "Rollenspiel-Frontend mit für Mobilgeräte geeigneter Oberfläche"
          },
          {
            "App": "[Agnai](/de/power-local-llm/agnai-review)",
            "Plattformen": "Web",
            "Lizenz": "AGPL-3.0",
            "Wichtigster Unterschied": "Webbasiertes Rollenspiel-Frontend mit Charakterkarten"
          }
        ],
        "note": "Aktuelle Bedingungen auf den Projektseiten prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich ChatGPT, Claude oder Gemini damit nutzen?",
            "a": "Ja, über OpenRouter oder eine andere OpenAI-kompatible Adresse mit eigenem Schlüssel. Diese Eingaben verlassen Ihren Rechner und werden vom Anbieter berechnet."
          },
          {
            "q": "Mit welcher Modellgröße beginne ich?",
            "a": "Die FAQ rät, Manage Models zu öffnen, die geschätzte Passung zu prüfen und Reserve für Kontext und andere Programme zu lassen. Kleinere Modelle sind schneller, folgen komplexen Anweisungen aber womöglich schlechter."
          },
          {
            "q": "Gibt es Inhalte für Erwachsene?",
            "a": "Die App hat eine Einstellung für Themen ab 18, und der Community-Hub ist ab 18 mit standardmäßig ausgeblendeten Karten für Erwachsene."
          },
          {
            "q": "Kann ich vom Handy aus chatten?",
            "a": "Ja, wenn Sie den Webserver in der Desktop-App einschalten. Der Rechner muss dabei laufen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Front Porch AI passt zu Menschen, die eine kostenlose Open-Source-App für Charakter-Chats wollen, die ihre Modell-Engine selbst einrichtet und die Bibliothek lokal hält. Auf einem Intel-Mac verbinden Sie einen Remote-Dienst; wer sich am Hub anmeldet und nichts senden will, schaltet die Analyse ab."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Front Porch AI](https://frontporchai.app), gelesen am 25. Dezember 2026.",
          "[Erste-Schritte-Anleitung](https://frontporchai.app/docs/getting-started/) und [FAQ](https://frontporchai.app/docs/faq/): Anforderungen und Grenzen.",
          "[Installationsanleitung](https://frontporchai.app/docs/install/): Installer und AUR-Hinweis.",
          "[Datenschutzerklärung](https://frontporchai.app/privacy.html) vom 30. Juni 2026.",
          "[GitHub-Repository](https://github.com/linux4life1/front-porch-AI): README, Lizenz, Releases und Commit-Daten."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[SillyTavern](/de/local-llms/sillytavern-review) — eine lokale Weboberfläche für Rollenspiel.",
          "[RisuAI](/de/power-local-llm/risuai-review) — ein mobilfreundliches Rollenspiel-Frontend.",
          "[Agnai](/de/power-local-llm/agnai-review) — ein webbasiertes Charakter-Chat-Frontend.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Creative & Roleplay",
    "title": "Front Porch AI Review : des personnages qui se souviennent",
    "seoTitle": "Front Porch AI Review : des personnages qui se souviennent",
    "intro": "[Front Porch AI](https://frontporchai.app) est une application de bureau gratuite et open source de chat et de jeu de rôle avec des personnages, pour Windows, macOS et Linux. Elle est conçue pour exécuter les modèles sur votre ordinateur, les API distantes étant facultatives. Cet avis repose sur le site du projet, sa documentation, sa politique de confidentialité et son dépôt GitHub.",
    "metaDescription": "Front Porch AI est une application AGPL gratuite : ses personnages gardent lien, humeur et journal par discussion, avec des modèles installés pour vous.",
    "twitterDescription": "Front Porch AI est une application AGPL gratuite : ses personnages gardent lien, humeur et journal par discussion, avec des modèles installés pour vous.",
    "audience": "Pour qui veut discuter avec des personnages sur son propre ordinateur et connaître les limites matérielles et les fonctions en ligne avant d’installer.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI avis",
    "targetKeywords": [
      "Front Porch AI avis",
      "Front Porch AI Mac",
      "application locale de chat avec personnages",
      "alternative à Backyard AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**Front Porch AI donne une mémoire aux personnages locaux : avec Porch Life activé, chaque discussion garde lien, confiance, humeur, besoins et un journal, et l’application peut télécharger et lancer le moteur de modèle.** **Elle tourne sous Windows, Linux et sur les Mac Apple Silicon ; les Mac Intel ont besoin d’un service distant.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Front Porch AI fonctionne-t-il sans cloud ?",
        "answer": "Sur un matériel pris en charge, oui. L’application peut télécharger et lancer KoboldCpp ; selon la FAQ, le chat, la mémoire et les voix locales fonctionnent hors ligne une fois l’application, le moteur et un modèle téléchargés.",
        "bullets": [
          "Les personnages locaux se souviennent : Porch Life garde lien, confiance, humeur et journal par discussion.",
          "Gratuit, sans abonnement ni compte pour discuter.",
          "API distantes et hub communautaire sont facultatifs.",
          "Synthèse vocale et push-to-talk fonctionnent dans l’application."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Front Porch AI ?",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Front Porch AI",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela s’adresse",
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
            "text": "Front Porch AI est une application de bureau sous AGPL pour discuter avec des personnages en gardant votre bibliothèque sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un programme, il récupère un modèle adapté à votre matériel, et vous discutez avec des personnages qui se souviennent et évoluent."
          }
        ],
        "items": [
          "Version : 1.8.0, publiée le 28 décembre 2026.",
          "Licence : AGPL-3.0 ou ultérieure depuis la version 0.9.0.",
          "Développeur : l’utilisateur GitHub linux4life1 ; aucune société éditrice n’est présentée.",
          "Public : le hub communautaire facultatif est strictement réservé aux 18 ans et plus, les fiches pour adultes étant masquées tant que vous ne les activez pas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur les documents du projet. PromptQuorum n’a pas exécuté Front Porch AI : qualité des réponses, vitesse et comportement hors ligne ne sont pas évalués."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Non dit d’emblée :** selon la documentation, un Mac Intel peut installer l’application, mais sans moteur local ; vous choisissez vous-même un backend distant dans les réglages.",
          "**Arch Linux :** si le paquet AUR paraît en retard, le guide renvoie à l’AppImage ou au tar.gz de la page des versions.",
          "**Point de vigilance :** la connexion au hub communautaire active par défaut un signal d’analyse anonyme. Il peut être désactivé.",
          "**Quand préférer une alternative :** [SillyTavern](/fr/local-llms/sillytavern-review) si vous voulez un très large choix de backends.",
          "**Ce que cette page ajoute :** limites matérielles, fonctions en ligne et alternatives proches au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "Qu’est-ce que Front Porch AI ?",
        "content": [
          "**Front Porch AI est un client de bureau natif pour le chat avec personnages qui gère lui-même le moteur de modèle.** Il importe les fiches SillyTavern, Chub et Risu V2, ainsi que les archives `.byaf` de Backyard AI.",
          "Son idée distinctive, Porch Life, évalue chaque message : un personnage garde, pour chaque conversation, son lien, sa confiance, son humeur, ses besoins et un journal. La fonction s’active par conversation ou pour toutes les nouvelles."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Front Porch AI se télécharge gratuitement sur la page des versions GitHub, liée depuis le site officiel.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installateur (.exe)](https://github.com/linux4life1/front-porch-AI/releases/latest) ; selon le guide, aucun mot de passe administrateur requis"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "[.pkg, signé et notarisé selon le projet](https://github.com/linux4life1/front-porch-AI/releases/latest), macOS 13.3 ou plus récent"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage, .deb, .rpm, .tar.gz ou les dépôts apt et dnf du projet"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Dépôt GitHub](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "Les versions nocturnes sont publiées à part, en préversion, avec leur propre dossier de bibliothèque."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Front Porch AI",
        "content": [
          "**L’ordre suit le guide de démarrage.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur de votre système depuis la page des versions GitHub et installez-le.",
          "Au premier lancement, choisissez « KoboldCpp géré par Front Porch AI », « mon propre backend » ou « pas encore sûr ».",
          "Ouvrez Manage Models et téléchargez un modèle adapté à votre mémoire.",
          "Créez ou importez une fiche de personnage et lancez une discussion.",
          "Facultatif : activez Porch Life dans la barre latérale ou pour toutes les nouvelles discussions dans les réglages."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Le minimum documenté est de 8 Go de RAM et 10 Go d’espace disque libre.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Ce que disent les sources": "Windows 10, macOS 13.3 Ventura ou une distribution Linux récente"
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "8 Go minimum, 16 Go ou plus recommandés"
          },
          {
            "Élément": "Carte graphique",
            "Ce que disent les sources": "Facultative ; un GPU d’au moins 8 Go de VRAM ou un Mac Apple Silicon est recommandé"
          },
          {
            "Élément": "Espace disque",
            "Ce que disent les sources": "10 Go libres au minimum, 50 Go ou plus pour plusieurs modèles et voix"
          },
          {
            "Élément": "Moteur de modèle",
            "Ce que disent les sources": "KoboldCpp (téléchargé par l’application), oMLX sur Apple Silicon, LM Studio ou une API distante"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Moteur",
          "Connexion"
        ],
        "rows": [
          {
            "Moteur": "KoboldCpp",
            "Connexion": "Téléchargé et lancé par l’application ; exécute des modèles GGUF"
          },
          {
            "Moteur": "oMLX ou LM Studio",
            "Connexion": "Votre backend, réglé dans Settings → Backend"
          },
          {
            "Moteur": "API distante",
            "Connexion": "OpenRouter, Nano-GPT ou une adresse compatible OpenAI"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "items": [
          "**Outils de chat.** Réponses en flux, régénération, balayage, édition, bifurcation et photos jointes.",
          "**Scènes de groupe.** Plusieurs personnages dans une conversation, avec sentiments et lorebooks séparés.",
          "**Voix.** Voix Kokoro et Piper et push-to-talk Whisper, sans installation de Python.",
          "**Images.** Connexion à A1111, Forge, SD.Next, ComfyUI ou Draw Things, que vous installez et lancez vous-même.",
          "**Accès mobile.** L’application de bureau propose une version navigateur sur le réseau domestique ou via Tailscale."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Une longue histoire** où un personnage suit promesses, humeur et journal.",
          "**Une scène de groupe** avec plusieurs personnages aux sentiments et univers séparés.",
          "**Discuter depuis le téléphone** via le réseau domestique ou Tailscale pendant que l’ordinateur exécute le modèle."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser un Mac Intel sans changer de backend.** Selon le guide, rien ne répond tant que vous n’avez pas choisi l’API compatible OpenAI dans Settings → Backend.",
          "**Choisir un modèle trop grand pour la carte graphique.** La page de dépannage y voit la cause habituelle de réponses très lentes.",
          "**Laisser les modèles dans un dossier cloud « en ligne uniquement ».** Le moteur ne peut pas les ouvrir ; gardez les fichiers sur l’appareil."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la politique de confidentialité datée du 30 décembre 2026, l’usage hors ligne ne collecte rien et les personnages, conversations et modèles restent dans un dossier de votre choix.** Un fournisseur distant de chat ou de voix que vous configurez reçoit directement vos textes. Le README ajoute que l’application vérifie sur GitHub les mises à jour de l’application et de KoboldCpp, ce qui peut être désactivé.",
          "Le hub communautaire, The Stoop, est différent : la consultation se fait sans compte, pas le partage. Il conserve les fiches envoyées et une empreinte salée de votre adresse IP pour les bannissements, et, tant que vous êtes connecté, envoie un rapport d’appareil avec système, version de l’application, langue et informations sur le GPU, sauf si vous coupez l’analyse."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. La recherche web est un interrupteur distinct, désactivé par défaut, qui envoie les requêtes à Wikipédia ou, avec votre clé, à Tavily."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela s’adresse",
        "items": [
          "**Amateurs de jeu de rôle et d’histoires** voulant des personnages dotés de mémoire sur leur propre matériel.",
          "**Anciens utilisateurs de Backyard AI** ayant des archives à importer.",
          "**Hub réservé aux adultes :** l’application elle-même ne demande aucun compte."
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
            "Application": "[SillyTavern](/fr/local-llms/sillytavern-review)",
            "Plateformes": "Mac, Windows, Linux, Web",
            "Licence": "AGPL-3.0",
            "Différence principale": "Interface web devant un backend que vous exploitez ; le README de Front Porch la dit compatible avec de nombreux backends"
          },
          {
            "Application": "[RisuAI](/fr/power-local-llm/risuai-review)",
            "Plateformes": "Mac, Windows, Linux, Web",
            "Licence": "GPL-3.0",
            "Différence principale": "Interface de jeu de rôle adaptée au mobile"
          },
          {
            "Application": "[Agnai](/fr/power-local-llm/agnai-review)",
            "Plateformes": "Web",
            "Licence": "AGPL-3.0",
            "Différence principale": "Interface web de jeu de rôle avec fiches de personnages"
          }
        ],
        "note": "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je l’utiliser avec ChatGPT, Claude ou Gemini ?",
            "a": "Oui, via OpenRouter ou une autre adresse compatible OpenAI avec votre clé. Ces textes quittent votre ordinateur et sont facturés par le fournisseur."
          },
          {
            "q": "Par quelle taille de modèle commencer ?",
            "a": "La FAQ conseille d’ouvrir Manage Models, de vérifier l’adéquation estimée et de garder de la marge pour le contexte et les autres programmes. Les petits modèles sont plus rapides mais suivent parfois moins bien des consignes complexes."
          },
          {
            "q": "Y a-t-il du contenu pour adultes ?",
            "a": "L’application a un réglage pour les thèmes 18+, et le hub communautaire est réservé aux adultes, avec fiches pour adultes masquées par défaut."
          },
          {
            "q": "Puis-je discuter depuis mon téléphone ?",
            "a": "Oui, après activation du serveur web dans l’application de bureau. L’ordinateur doit rester allumé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Front Porch AI convient à qui cherche une application gratuite et open source de chat avec personnages, qui installe elle-même son moteur de modèle et garde la bibliothèque en local. Sur Mac Intel, connectez un service distant, et coupez l’analyse du hub si vous vous y connectez sans vouloir rien envoyer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Front Porch AI](https://frontporchai.app), lu le 25 décembre 2026.",
          "[Guide de démarrage](https://frontporchai.app/docs/getting-started/) et [FAQ](https://frontporchai.app/docs/faq/) : prérequis et limites.",
          "[Guide d’installation](https://frontporchai.app/docs/install/) : installateurs et remarque sur AUR.",
          "[Politique de confidentialité](https://frontporchai.app/privacy.html), datée du 30 juin 2026.",
          "[Dépôt GitHub](https://github.com/linux4life1/front-porch-AI) : README, licence, versions et dates de commit."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[SillyTavern](/fr/local-llms/sillytavern-review) — une interface web locale pour le jeu de rôle.",
          "[RisuAI](/fr/power-local-llm/risuai-review) — une interface de jeu de rôle adaptée au mobile.",
          "[Agnai](/fr/power-local-llm/agnai-review) — une interface web de chat avec personnages.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Creative & Roleplay",
    "title": "Front Porch AI Review: personajes locales con memoria",
    "seoTitle": "Front Porch AI Review: personajes locales con memoria",
    "intro": "[Front Porch AI](https://frontporchai.app) es una app de escritorio gratuita y de código abierto para chat y rol con personajes en Windows, macOS y Linux. Está pensada para ejecutar los modelos en tu ordenador, con API remotas opcionales. Esta reseña se basa en la web del proyecto, su documentación, su política de privacidad y su repositorio de GitHub.",
    "metaDescription": "Front Porch AI es una app AGPL gratuita: sus personajes conservan vínculo, ánimo y diario en cada chat, con modelos que la app prepara por ti.",
    "twitterDescription": "Front Porch AI es una app AGPL gratuita: sus personajes conservan vínculo, ánimo y diario en cada chat, con modelos que la app prepara por ti.",
    "audience": "Para quien quiere chatear con personajes en su propio ordenador y saber los límites de hardware y lo que se conecta a internet antes de instalar.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI opiniones",
    "targetKeywords": [
      "Front Porch AI opiniones",
      "Front Porch AI Mac",
      "app local de chat con personajes",
      "alternativa a Backyard AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**Front Porch AI da memoria a los personajes locales: con Porch Life activado, cada chat conserva vínculo, confianza, ánimo, necesidades y un diario, y la app puede descargar y arrancar el motor de modelos.** **Funciona en Windows, Linux y Mac con Apple Silicon; los Mac Intel necesitan un servicio remoto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Front Porch AI sin la nube?",
        "answer": "En hardware compatible, sí. La app puede descargar y arrancar KoboldCpp por ti, y según las preguntas frecuentes el chat, la memoria y las voces locales funcionan sin conexión una vez descargados la app, el motor y un modelo.",
        "bullets": [
          "Los personajes locales recuerdan: Porch Life guarda vínculo, confianza, ánimo y diario en cada chat.",
          "Gratis, sin suscripción ni cuenta para chatear.",
          "Las API remotas y el hub comunitario son opcionales.",
          "La voz y el pulsar para hablar funcionan dentro de la app."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Front Porch AI?",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Front Porch AI",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones que describe el proveedor",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "Front Porch AI es una app de escritorio con licencia AGPL para chatear con personajes y conservar tu biblioteca en tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un programa, deja que descargue un modelo adecuado a tu equipo y chateas con personajes que recuerdan y cambian con el tiempo."
          }
        ],
        "items": [
          "Versión: 1.8.0, publicada el 28 de diciembre de 2026.",
          "Licencia: AGPL-3.0 o posterior desde la versión 0.9.0.",
          "Desarrollador: el usuario de GitHub linux4life1; no se presenta como producto de una empresa.",
          "Público: el hub comunitario opcional es estrictamente para mayores de 18 años, con las fichas para adultos ocultas hasta que las actives."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en documentos del proyecto. PromptQuorum no ha ejecutado Front Porch AI, así que no se valoran la calidad, la velocidad ni el comportamiento sin conexión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Lo que no se dice de entrada:** según la documentación, un Mac Intel puede instalar la app, pero sin motor local; tú eliges un backend remoto en los ajustes.",
          "**Arch Linux:** si el paquete AUR va atrasado, la guía remite al AppImage o tar.gz de la página de versiones.",
          "**Motivo de cautela:** al iniciar sesión en el hub comunitario queda activo por defecto un ping de analítica anónima. Se puede desactivar.",
          "**Cuándo conviene otra opción:** [SillyTavern](/es/local-llms/sillytavern-review) si quieres una gama muy amplia de backends.",
          "**Lo que añade esta página:** límites de hardware, funciones en línea y alternativas cercanas en un solo lugar."
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "¿Qué es Front Porch AI?",
        "content": [
          "**Front Porch AI es un cliente de escritorio nativo para chat con personajes que gestiona por ti el motor de modelos.** Importa fichas de SillyTavern, Chub y Risu V2 y archivos `.byaf` de Backyard AI.",
          "Su idea distintiva, Porch Life, puntúa cada mensaje para que un personaje conserve en cada chat vínculo, confianza, ánimo, necesidades y un diario. Se activa por chat o para todos los nuevos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Front Porch AI se descarga gratis desde la página de versiones de GitHub, enlazada en la web oficial.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Instalador (.exe)](https://github.com/linux4life1/front-porch-AI/releases/latest); según la guía, sin contraseña de administrador"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[.pkg, firmado y notarizado según el proyecto](https://github.com/linux4life1/front-porch-AI/releases/latest), macOS 13.3 o posterior"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage, .deb, .rpm, .tar.gz o los repositorios apt y dnf del proyecto"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[Repositorio de GitHub](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "Las compilaciones nocturnas se publican aparte, como versiones preliminares y con su propia carpeta."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Front Porch AI",
        "content": [
          "**El orden sigue la guía de inicio.**"
        ],
        "numberedItems": [
          "Descarga el instalador de tu sistema desde la página de versiones de GitHub e instálalo.",
          "En el primer arranque elige «KoboldCpp gestionado por Front Porch AI», «tengo mi backend» o «aún no lo sé».",
          "Abre Manage Models y descarga un modelo que quepa en tu memoria.",
          "Crea o importa una ficha de personaje y empieza a chatear.",
          "Opcional: activa Porch Life en la barra lateral o para todos los chats nuevos en los ajustes."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El mínimo documentado es de 8 GB de RAM y 10 GB de disco libre.**"
        ],
        "columns": [
          "Aspecto",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Sistema operativo",
            "Lo que dicen las fuentes": "Windows 10, macOS 13.3 Ventura o una distribución Linux reciente"
          },
          {
            "Aspecto": "Memoria",
            "Lo que dicen las fuentes": "8 GB como mínimo, 16 GB o más recomendados"
          },
          {
            "Aspecto": "Tarjeta gráfica",
            "Lo que dicen las fuentes": "Opcional; se recomienda una GPU de 8 GB de VRAM o más, o un Mac con Apple Silicon"
          },
          {
            "Aspecto": "Espacio en disco",
            "Lo que dicen las fuentes": "10 GB libres como mínimo, 50 GB o más para varios modelos y voces"
          },
          {
            "Aspecto": "Motor de modelos",
            "Lo que dicen las fuentes": "KoboldCpp (lo descarga la app), oMLX en Apple Silicon, LM Studio o una API remota"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Motor",
          "Conexión"
        ],
        "rows": [
          {
            "Motor": "KoboldCpp",
            "Conexión": "La app lo descarga e inicia; ejecuta modelos GGUF"
          },
          {
            "Motor": "oMLX o LM Studio",
            "Conexión": "Tu backend, configurado en Settings → Backend"
          },
          {
            "Motor": "API remota",
            "Conexión": "OpenRouter, Nano-GPT o una dirección compatible con OpenAI"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describe el proveedor",
        "items": [
          "**Herramientas de chat.** Respuestas en streaming, regenerar, deslizar, editar, bifurcar y adjuntar fotos.",
          "**Escenas en grupo.** Varios personajes en un chat, cada uno con sentimientos y lorebooks propios.",
          "**Voz.** Voces Kokoro y Piper y pulsar para hablar con Whisper, sin instalar Python.",
          "**Imágenes.** Se conecta a A1111, Forge, SD.Next, ComfyUI o Draw Things, que instalas y arrancas tú.",
          "**Acceso móvil.** La app de escritorio ofrece una versión de navegador en tu red local o por Tailscale."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Una historia larga** en la que el personaje recuerda promesas, ánimo y diario.",
          "**Una escena en grupo** con varios personajes con sentimientos y lore propios.",
          "**Chatear desde el móvil** por la red de casa o Tailscale mientras el ordenador ejecuta el modelo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Usar un Mac Intel sin cambiar el backend.** Según la guía, nada responde hasta que eliges la API compatible con OpenAI en Settings → Backend.",
          "**Elegir un modelo demasiado grande para la gráfica.** La página de solución de problemas lo señala como causa habitual de respuestas muy lentas.",
          "**Dejar los modelos en una carpeta en la nube solo en línea.** El motor no puede abrirlos; mantén los archivos en el equipo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la política de privacidad del 30 de diciembre de 2026, el uso sin conexión no recoge nada y los personajes, chats y modelos quedan en una carpeta que eliges.** Un proveedor remoto de chat o voz que configures recibe tus textos directamente. El README añade que la app consulta en GitHub las actualizaciones de la app y de KoboldCpp, algo que se puede desactivar.",
          "El hub comunitario, The Stoop, es distinto: se puede explorar sin cuenta, pero no compartir. Guarda las fichas que subes y un hash con sal de tu dirección IP para los vetos, y mientras tienes la sesión iniciada envía un informe del equipo con sistema, versión de la app, idioma y datos de la GPU, salvo que desactives la analítica."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del proyecto. La búsqueda web es un interruptor aparte, desactivado por defecto, que envía consultas a Wikipedia o, con tu clave, a Tavily."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Aficionados al rol y a las historias** que quieren personajes con memoria en su propio equipo.",
          "**Antiguos usuarios de Backyard AI** con archivos guardados para importar.",
          "**Hub solo para adultos:** la app en sí no pide cuenta."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[SillyTavern](/es/local-llms/sillytavern-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Licencia": "AGPL-3.0",
            "Diferencia principal": "Interfaz web sobre un backend que tú ejecutas; el README de Front Porch indica que se conecta a muchos backends"
          },
          {
            "App": "[RisuAI](/es/power-local-llm/risuai-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Licencia": "GPL-3.0",
            "Diferencia principal": "Interfaz de rol adaptada a móviles"
          },
          {
            "App": "[Agnai](/es/power-local-llm/agnai-review)",
            "Plataformas": "Web",
            "Licencia": "AGPL-3.0",
            "Diferencia principal": "Interfaz web de rol con fichas de personajes"
          }
        ],
        "note": "Consulta las condiciones actuales en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar ChatGPT, Claude o Gemini?",
            "a": "Sí, mediante OpenRouter u otra dirección compatible con OpenAI y tu propia clave. Esos textos salen de tu ordenador y los factura el proveedor."
          },
          {
            "q": "¿Con qué tamaño de modelo empiezo?",
            "a": "La FAQ aconseja abrir Manage Models, revisar el ajuste estimado y dejar margen para el contexto y otros programas. Los modelos pequeños son más rápidos, pero pueden seguir peor las instrucciones complejas."
          },
          {
            "q": "¿Tiene contenido para adultos?",
            "a": "La app tiene un ajuste para temas 18+ y el hub comunitario es para mayores de edad, con fichas para adultos ocultas por defecto."
          },
          {
            "q": "¿Puedo chatear desde el móvil?",
            "a": "Sí, activando el servidor web en la app de escritorio. El ordenador debe seguir encendido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Front Porch AI encaja con quien busca una app gratuita y abierta de chat con personajes que prepara su propio motor de modelos y guarda la biblioteca en local. En un Mac Intel, conecta un servicio remoto, y desactiva la analítica del hub si inicias sesión y no quieres enviarla."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Front Porch AI](https://frontporchai.app), consultada el 25 de diciembre de 2026.",
          "[Guía de inicio](https://frontporchai.app/docs/getting-started/) y [preguntas frecuentes](https://frontporchai.app/docs/faq/): requisitos y límites.",
          "[Guía de instalación](https://frontporchai.app/docs/install/): instaladores y aviso sobre AUR.",
          "[Política de privacidad](https://frontporchai.app/privacy.html), del 30 de junio de 2026.",
          "[Repositorio de GitHub](https://github.com/linux4life1/front-porch-AI): README, licencia, versiones y fechas de commits."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[SillyTavern](/es/local-llms/sillytavern-review) — una interfaz web local para rol.",
          "[RisuAI](/es/power-local-llm/risuai-review) — una interfaz de rol adaptada a móviles.",
          "[Agnai](/es/power-local-llm/agnai-review) — una interfaz web de chat con personajes.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Creative & Roleplay",
    "title": "Front Porch AI Review: personagens locais com memória",
    "seoTitle": "Front Porch AI Review: personagens locais com memória",
    "intro": "O [Front Porch AI](https://frontporchai.app) é um app de desktop gratuito e de código aberto para chat e interpretação de personagens no Windows, macOS e Linux. Ele foi feito para rodar os modelos no seu computador, com APIs remotas opcionais. Esta análise se baseia no site do projeto, na documentação, na política de privacidade e no repositório do GitHub.",
    "metaDescription": "O Front Porch AI é um app AGPL gratuito: os personagens guardam vínculo, humor e diário em cada chat, com modelos que o app prepara para você.",
    "twitterDescription": "O Front Porch AI é um app AGPL gratuito: os personagens guardam vínculo, humor e diário em cada chat, com modelos que o app prepara para você.",
    "audience": "Para quem quer conversar com personagens no próprio computador e saber os limites de hardware e o que vai para a internet antes de instalar.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI análise",
    "targetKeywords": [
      "Front Porch AI análise",
      "Front Porch AI Mac",
      "app local de chat com personagens",
      "alternativa ao Backyard AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**O Front Porch AI dá memória a personagens locais: com o Porch Life ligado, cada chat guarda vínculo, confiança, humor, necessidades e um diário, e o app pode baixar e iniciar o motor de modelos.** **Roda no Windows, no Linux e em Macs com Apple Silicon; Macs Intel precisam de um serviço remoto.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Front Porch AI funciona sem a nuvem?",
        "answer": "Em hardware compatível, sim. O app pode baixar e iniciar o KoboldCpp para você, e segundo o FAQ o chat, a memória e as vozes locais funcionam offline depois de baixados o app, o motor e um modelo.",
        "bullets": [
          "Personagens locais se lembram: o Porch Life guarda vínculo, confiança, humor e diário em cada chat.",
          "Gratuito, sem assinatura e sem conta para conversar.",
          "APIs remotas e hub comunitário são opcionais.",
          "Voz e apertar para falar funcionam dentro do app."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Front Porch AI?",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Front Porch AI",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos descritos pelo fornecedor",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O Front Porch AI é um app de desktop sob AGPL para conversar com personagens mantendo sua biblioteca no seu computador."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um programa, deixa que ele baixe um modelo compatível e conversa com personagens que lembram e mudam com o tempo."
          }
        ],
        "items": [
          "Versão: 1.8.0, lançada em 28 de dezembro de 2026.",
          "Licença: AGPL-3.0 ou posterior desde a versão 0.9.0.",
          "Desenvolvedor: o usuário do GitHub linux4life1; não é apresentado como produto de empresa.",
          "Público: o hub comunitário opcional é estritamente para maiores de 18 anos, com cartões adultos ocultos até você ativar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em documentos do projeto. O PromptQuorum não executou o Front Porch AI; qualidade, velocidade e funcionamento offline não foram avaliados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**O que não é dito de cara:** segundo a documentação, um Mac Intel instala o app, mas sem motor local; você mesmo escolhe um backend remoto nas configurações.",
          "**Arch Linux:** se o pacote AUR parecer atrasado, o guia indica o AppImage ou tar.gz da página de versões.",
          "**Motivo de cuidado:** ao entrar no hub comunitário, um ping anônimo de análise fica ligado por padrão. Dá para desligar.",
          "**Quando outra opção serve melhor:** o [SillyTavern](/pt/local-llms/sillytavern-review) se você quer uma variedade muito ampla de backends.",
          "**O que esta página acrescenta:** limites de hardware, recursos online e alternativas próximas em um só lugar."
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "O que é o Front Porch AI?",
        "content": [
          "**O Front Porch AI é um cliente de desktop nativo para chat com personagens que cuida do motor de modelos para você.** Ele importa cartões do SillyTavern, Chub e Risu V2 e arquivos `.byaf` do Backyard AI.",
          "A ideia que o diferencia, Porch Life, avalia cada mensagem para que o personagem mantenha em cada conversa vínculo, confiança, humor, necessidades e um diário. É ativada por conversa ou para todas as novas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Front Porch AI é baixado de graça na página de releases do GitHub, com link no site oficial.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Instalador (.exe)](https://github.com/linux4life1/front-porch-AI/releases/latest); segundo o guia, sem senha de administrador"
          },
          {
            "Opção": "macOS",
            "Como obter": "[.pkg, assinado e notarizado segundo o projeto](https://github.com/linux4life1/front-porch-AI/releases/latest), macOS 13.3 ou superior"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage, .deb, .rpm, .tar.gz ou os repositórios apt e dnf do projeto"
          },
          {
            "Opção": "Site",
            "Como obter": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Repositório no GitHub](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "As builds noturnas saem à parte, como pré-lançamentos e com pasta própria."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Front Porch AI",
        "content": [
          "**A ordem segue o guia de primeiros passos.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema na página de versões do GitHub e instale.",
          "No primeiro início, escolha “KoboldCpp gerenciado pelo Front Porch AI”, “tenho meu backend” ou “ainda não sei”.",
          "Abra Manage Models e baixe um modelo que caiba na sua memória.",
          "Crie ou importe uma ficha de personagem e comece a conversar.",
          "Opcional: ative o Porch Life na barra lateral ou para todos os novos chats nas configurações."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O mínimo documentado é de 8 GB de RAM e 10 GB livres em disco.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema operacional",
            "O que dizem as fontes": "Windows 10, macOS 13.3 Ventura ou uma distribuição Linux recente"
          },
          {
            "Item": "Memória",
            "O que dizem as fontes": "8 GB no mínimo, 16 GB ou mais recomendados"
          },
          {
            "Item": "Placa de vídeo",
            "O que dizem as fontes": "Opcional; recomenda-se uma GPU com 8 GB de VRAM ou mais, ou um Mac com Apple Silicon"
          },
          {
            "Item": "Espaço em disco",
            "O que dizem as fontes": "10 GB livres no mínimo, 50 GB ou mais para vários modelos e vozes"
          },
          {
            "Item": "Motor de modelos",
            "O que dizem as fontes": "KoboldCpp (baixado pelo app), oMLX no Apple Silicon, LM Studio ou uma API remota"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Motor",
          "Como conecta"
        ],
        "rows": [
          {
            "Motor": "KoboldCpp",
            "Como conecta": "O app baixa e inicia; roda modelos GGUF"
          },
          {
            "Motor": "oMLX ou LM Studio",
            "Como conecta": "Seu backend, definido em Settings → Backend"
          },
          {
            "Motor": "API remota",
            "Como conecta": "OpenRouter, Nano-GPT ou um endereço compatível com OpenAI"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo fornecedor",
        "items": [
          "**Ferramentas de chat.** Respostas em streaming, regenerar, deslizar, editar, ramificar e anexar fotos.",
          "**Cenas em grupo.** Vários personagens em uma conversa, cada um com sentimentos e lorebooks próprios.",
          "**Voz.** Vozes Kokoro e Piper e apertar para falar com Whisper, sem instalar Python.",
          "**Imagens.** Conecta-se a A1111, Forge, SD.Next, ComfyUI ou Draw Things, que você instala e inicia.",
          "**Acesso pelo celular.** O app de desktop serve uma versão no navegador pela rede de casa ou via Tailscale."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Uma história longa** em que o personagem acompanha promessas, humor e diário.",
          "**Uma cena em grupo** com vários personagens, cada um com sentimentos e lore próprios.",
          "**Conversar pelo celular** pela rede de casa ou Tailscale enquanto o computador roda o modelo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar um Mac Intel sem trocar o backend.** Segundo o guia, nada responde até você escolher a API compatível com OpenAI em Settings → Backend.",
          "**Escolher um modelo grande demais para a placa de vídeo.** A página de solução de problemas aponta isso como causa comum de respostas muito lentas.",
          "**Deixar modelos em pasta de nuvem apenas online.** O motor não consegue abri-los; mantenha os arquivos no aparelho."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade de 30 de dezembro de 2026, o uso offline não coleta nada e personagens, conversas e modelos ficam em uma pasta que você escolhe.** Um provedor remoto de chat ou voz configurado por você recebe seus textos diretamente. O README acrescenta que o app consulta no GitHub atualizações do app e do KoboldCpp, o que pode ser desligado.",
          "O hub comunitário, The Stoop, é diferente: dá para navegar sem conta, mas não compartilhar. Ele guarda as fichas enviadas e um hash com sal do seu endereço IP para banimentos e, com a sessão iniciada, envia um relatório do aparelho com sistema, versão do app, idioma e dados da GPU, a menos que você desligue a análise."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. A busca na web é uma chave separada, desligada por padrão, que envia consultas à Wikipédia ou, com sua chave, ao Tavily."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Fãs de interpretação e histórias** que querem personagens com memória no próprio hardware.",
          "**Antigos usuários do Backyard AI** com arquivos salvos para importar.",
          "**Hub só para adultos:** o app em si não pede conta."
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[SillyTavern](/pt/local-llms/sillytavern-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Licença": "AGPL-3.0",
            "Principal diferença": "Interface web sobre um backend que você roda; o README do Front Porch diz que ela se conecta a muitos backends"
          },
          {
            "App": "[RisuAI](/pt/power-local-llm/risuai-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Licença": "GPL-3.0",
            "Principal diferença": "Interface de interpretação adaptada a celulares"
          },
          {
            "App": "[Agnai](/pt/power-local-llm/agnai-review)",
            "Plataformas": "Web",
            "Licença": "AGPL-3.0",
            "Principal diferença": "Interface web de interpretação com cartões de personagens"
          }
        ],
        "note": "Confira os termos atuais na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar ChatGPT, Claude ou Gemini?",
            "a": "Sim, pelo OpenRouter ou outro endereço compatível com OpenAI e sua própria chave. Esses textos saem do computador e são cobrados pelo provedor."
          },
          {
            "q": "Com que tamanho de modelo começo?",
            "a": "A FAQ recomenda abrir Manage Models, conferir o encaixe estimado e deixar folga para o contexto e outros programas. Modelos pequenos são mais rápidos, mas podem seguir pior instruções complexas."
          },
          {
            "q": "Tem conteúdo adulto?",
            "a": "O app tem um ajuste para temas 18+, e o hub comunitário é para adultos, com cartões adultos ocultos por padrão."
          },
          {
            "q": "Posso conversar pelo celular?",
            "a": "Sim, ligando o servidor web no app de desktop. O computador precisa continuar ligado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Front Porch AI serve a quem quer um app gratuito e aberto de chat com personagens, que configura o próprio motor de modelos e mantém a biblioteca local. Em um Mac Intel, conecte um serviço remoto, e desligue a análise do hub se você entrar e não quiser enviá-la."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Front Porch AI](https://frontporchai.app), lido em 25 de dezembro de 2026.",
          "[Guia de primeiros passos](https://frontporchai.app/docs/getting-started/) e [FAQ](https://frontporchai.app/docs/faq/): requisitos e limites.",
          "[Guia de instalação](https://frontporchai.app/docs/install/): instaladores e aviso sobre o AUR.",
          "[Política de privacidade](https://frontporchai.app/privacy.html), de 30 de junho de 2026.",
          "[Repositório no GitHub](https://github.com/linux4life1/front-porch-AI): README, licença, releases e datas de commit."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[SillyTavern](/pt/local-llms/sillytavern-review) — uma interface web local para interpretação.",
          "[RisuAI](/pt/power-local-llm/risuai-review) — uma interface de interpretação adaptada a celulares.",
          "[Agnai](/pt/power-local-llm/agnai-review) — uma interface web de chat com personagens.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Creative & Roleplay",
    "title": "Front Porch AIレビュー：記憶するローカルキャラ",
    "seoTitle": "Front Porch AIレビュー：記憶するローカルキャラ",
    "intro": "[Front Porch AI](https://frontporchai.app)は、Windows・macOS・Linux向けの無料オープンソースのキャラクターチャット／ロールプレイ用デスクトップアプリです。モデルを自分のPCで動かす設計で、リモートAPIは任意です。本レビューは公式サイト、ドキュメント、プライバシーポリシー、GitHubリポジトリに基づきます。",
    "metaDescription": "Front Porch AIは無料のAGPLアプリです。キャラクターがチャットごとに絆、気分、日記を保ち、モデルエンジンはアプリが用意できます。必要スペックとプライバシーも解説します。",
    "twitterDescription": "Front Porch AIは無料のAGPLアプリです。キャラクターがチャットごとに絆、気分、日記を保ち、モデルエンジンはアプリが用意できます。必要スペックとプライバシーも解説します。",
    "audience": "自分のPCでキャラクターチャットをしたい方で、導入前にハードウェアの制限とオンライン機能を知りたい方向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI レビュー",
    "targetKeywords": [
      "Front Porch AI レビュー",
      "Front Porch AI Mac",
      "ローカル キャラクターチャット アプリ",
      "Backyard AI 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**Front Porch AIはローカルのキャラクターに記憶を持たせます。Porch Lifeをオンにするとチャットごとに絆、信頼、気分、欲求、日記が保たれ、モデルエンジンの取得と起動もアプリが行えます。** **Windows、Linux、Apple Silicon搭載Macで動き、Intel Macではリモートサービスが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "クラウドなしで使えますか？",
        "answer": "対応ハードウェアなら使えます。アプリがKoboldCppをダウンロードして起動でき、FAQによればアプリ・エンジン・モデルの取得後はチャット、記憶、ローカル音声がオフラインで動きます。",
        "bullets": [
          "ローカルのキャラクターが記憶します。Porch Lifeはチャットごとに絆、信頼、気分、日記を保持します。",
          "無料で、サブスクもチャット用アカウントも不要です。",
          "リモートAPIとコミュニティハブは任意です。",
          "音声読み上げと押して話す入力はアプリ内で動きます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Front Porch AIとは",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Front Porch AIのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "提供元が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "活用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "Front Porch AIは、ライブラリを自分のPCに保持するAGPLライセンスのキャラクターチャット用デスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを入れ、PCに合うモデルを取得させて、記憶し変化していくキャラクターと会話します。"
          }
        ],
        "items": [
          "バージョン：1.8.0（2026年12月28日公開）。",
          "ライセンス：バージョン0.9.0以降はAGPL-3.0以降。",
          "開発者：GitHubユーザーのlinux4life1。企業の製品としては案内されていません。",
          "対象年齢：任意のコミュニティハブは18歳以上限定で、成人向けカードは有効化するまで非表示です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトの資料のみに基づきます。PromptQuorumは実行していないため、応答品質・速度・オフライン動作は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に",
        "items": [
          "**最初に書かれていないこと：** ドキュメントによると、Intel Macにもインストールできますがローカルエンジンはなく、設定で自分でリモートバックエンドを選びます。",
          "**Arch Linux：** AURパッケージが遅れている場合、ガイドはリリースページのAppImageかtar.gzを案内しています。",
          "**注意点：** コミュニティハブにサインインすると、匿名の分析送信が初期状態で有効です。オフにできます。",
          "**代替が向く場合：** 非常に幅広いバックエンドが必要なら[SillyTavern](/ja/local-llms/sillytavern-review)。",
          "**このページの役割：** ハードウェア制限、オンライン機能、近い代替候補をまとめて確認できます。"
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "Front Porch AIとは",
        "content": [
          "**Front Porch AIは、モデルエンジンの管理まで行うネイティブのキャラクターチャット用クライアントです。** SillyTavern、Chub、Risu V2のカードと、Backyard AIの`.byaf`アーカイブを取り込めます。",
          "特徴のPorch Lifeは各メッセージを評価し、キャラクターがチャットごとに絆、信頼、気分、欲求、日記を保持する仕組みです。チャット単位または新規チャット全体でオンにします。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**公式サイトからリンクされたGitHubのリリースページで無料ダウンロードできます。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手先": "[インストーラー（.exe）](https://github.com/linux4life1/front-porch-AI/releases/latest)。ガイドによると管理者パスワードは不要"
          },
          {
            "項目": "macOS",
            "入手先": "[.pkg（プロジェクトによると署名・公証済み）](https://github.com/linux4life1/front-porch-AI/releases/latest)。macOS 13.3以降"
          },
          {
            "項目": "Linux",
            "入手先": "AppImage、.deb、.rpm、.tar.gz、またはプロジェクトのapt／dnfリポジトリ"
          },
          {
            "項目": "公式サイト",
            "入手先": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHubリポジトリ](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "ナイトリー版はプレリリースとして別配布で、ライブラリフォルダーも別です。"
      },
      "setup": {
        "id": "setup",
        "title": "Front Porch AIのセットアップ手順",
        "content": [
          "**公式の入門ガイドに沿った順番です。**"
        ],
        "numberedItems": [
          "GitHubのリリースページから使っているOS向けのインストーラーを入手して導入します。",
          "初回起動時に「Front Porch AIが管理するKoboldCpp」「自分のバックエンドがある」「まだ分からない」から選びます。",
          "Manage Modelsを開き、メモリに収まるモデルをダウンロードします。",
          "キャラクターカードを作成または読み込み、チャットを始めます。",
          "任意：サイドバー、または設定で新規チャット全体にPorch Lifeをオンにします。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**公式の最低要件はRAM 8 GBと空き容量10 GBです。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "OS",
            "情報源の記載": "Windows 10、macOS 13.3 Ventura、または新しめのLinux"
          },
          {
            "項目": "メモリ",
            "情報源の記載": "最低8 GB、16 GB以上推奨"
          },
          {
            "項目": "グラフィックカード",
            "情報源の記載": "任意。VRAM 8 GB以上のGPUかApple Silicon搭載Macを推奨"
          },
          {
            "項目": "ディスク容量",
            "情報源の記載": "最低10 GB、複数のモデルと音声には50 GB以上"
          },
          {
            "項目": "モデルエンジン",
            "情報源の記載": "KoboldCpp（アプリが取得）、Apple SiliconのoMLX、LM Studio、またはリモートAPI"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "エンジン",
          "接続方法"
        ],
        "rows": [
          {
            "エンジン": "KoboldCpp",
            "接続方法": "アプリが取得して起動。GGUFモデルを実行"
          },
          {
            "エンジン": "oMLXまたはLM Studio",
            "接続方法": "自分のバックエンドをSettings → Backendで指定"
          },
          {
            "エンジン": "リモートAPI",
            "接続方法": "OpenRouter、Nano-GPT、OpenAI互換アドレス"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "提供元が説明する機能",
        "items": [
          "**チャット機能。** ストリーミング応答、再生成、スワイプ、編集、分岐、写真添付。",
          "**グループ会話。** 複数のキャラクターが参加し、感情やロアブックは個別です。",
          "**音声。** KokoroとPiperの声、Whisperの押して話す入力。Pythonの準備は不要です。",
          "**画像。** A1111、Forge、SD.Next、ComfyUI、Draw Thingsに接続します（導入と起動は自分で行います）。",
          "**スマホから。** デスクトップアプリが家庭内ネットワークやTailscale経由でブラウザー版を提供します。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**長い物語：** キャラクターが約束、気分、日記を追います。",
          "**グループ場面：** 複数のキャラクターがそれぞれの感情と設定を持ちます。",
          "**スマホから会話：** PCでモデルを動かし、家庭内ネットワークかTailscale経由で使います。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**Intel Macでバックエンドを変えない。** ガイドによると、Settings → BackendでOpenAI互換APIを選ぶまで応答しません。",
          "**GPUに収まらない大きなモデルを選ぶ。** トラブルシューティングでは、応答が非常に遅い主な原因とされています。",
          "**オンライン専用のクラウドフォルダーにモデルを置く。** エンジンが開けないため、端末内に保存してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年12月30日付のプライバシーポリシーによると、オフライン利用では何も収集されず、キャラクター、会話、モデルは選んだフォルダーに残ります。** 自分で設定したリモートのチャットや音声サービスには、テキストが直接送られます。READMEによれば、アプリとKoboldCppの更新をGitHubで確認しますが、オフにできます。",
          "コミュニティハブのThe Stoopは扱いが異なります。閲覧はアカウント不要ですが、共有には必要です。アップロードしたカードと、利用停止の管理に使うIPアドレスのソルト付きハッシュを保存し、サインイン中は分析をオフにしない限り、OS、アプリ版、言語、GPU情報を含む端末レポートを送ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはプロジェクトの説明です。Web検索は初期状態でオフの別スイッチで、WikipediaまたはキーがあればTavilyに問い合わせます。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ロールプレイや物語好き**で、自分の機材で記憶を持つキャラクターが欲しい方。",
          "**Backyard AIの元ユーザー**で、保存したアーカイブを取り込みたい方。",
          "**ハブは成人限定：** アプリ本体にアカウントは不要です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[SillyTavern](/ja/local-llms/sillytavern-review)",
            "対応環境": "Mac, Windows, Linux, Web",
            "ライセンス": "AGPL-3.0",
            "主な違い": "自分で動かすバックエンドの前段になるWeb UI。Front PorchのREADMEは多数のバックエンドに接続できると記載"
          },
          {
            "アプリ": "[RisuAI](/ja/power-local-llm/risuai-review)",
            "対応環境": "Mac, Windows, Linux, Web",
            "ライセンス": "GPL-3.0",
            "主な違い": "モバイルでも使いやすいロールプレイ用フロントエンド"
          },
          {
            "アプリ": "[Agnai](/ja/power-local-llm/agnai-review)",
            "対応環境": "Web",
            "ライセンス": "AGPL-3.0",
            "主な違い": "キャラクターカード対応のWebロールプレイフロントエンド"
          }
        ],
        "note": "最新の条件は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ChatGPTやClaude、Geminiは使えますか？",
            "a": "OpenRouterなどOpenAI互換の接続先と自分のキーで使えます。その内容はPCの外に送られ、料金は各社が請求します。"
          },
          {
            "q": "最初はどのサイズのモデルがよいですか？",
            "a": "FAQは、Manage Modelsで推定の適合度を確認し、コンテキストや他のアプリ用の余裕を残すよう勧めています。小さいモデルは速い一方、複雑な指示に弱いことがあります。"
          },
          {
            "q": "成人向けコンテンツはありますか？",
            "a": "アプリには18歳以上向けテーマの設定があり、ハブは18歳以上限定で成人向けカードは初期状態で非表示です。"
          },
          {
            "q": "スマホから会話できますか？",
            "a": "デスクトップアプリのWebサーバーをオンにすれば可能です。PCは起動したままにします。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Front Porch AIは、モデルエンジンを自分で用意してくれ、ライブラリを手元に置く無料オープンソースのキャラクターチャットを求める方に向きます。Intel Macではリモートサービスに接続し、ハブにサインインして送信したくない場合は分析をオフにしてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Front Porch AI公式サイト](https://frontporchai.app)、2026年12月25日確認。",
          "[スタートガイド](https://frontporchai.app/docs/getting-started/)と[FAQ](https://frontporchai.app/docs/faq/)：要件と制限。",
          "[インストールガイド](https://frontporchai.app/docs/install/)：インストーラーとAURの注意。",
          "[プライバシーポリシー](https://frontporchai.app/privacy.html)（2026年6月30日付）。",
          "[GitHubリポジトリ](https://github.com/linux4life1/front-porch-AI)：README、ライセンス、リリース、コミット日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[SillyTavern](/ja/local-llms/sillytavern-review) — ロールプレイ向けのローカルWeb UIです。",
          "[RisuAI](/ja/power-local-llm/risuai-review) — モバイルでも使いやすいロールプレイ用UIです。",
          "[Agnai](/ja/power-local-llm/agnai-review) — Webベースのキャラクターチャット用UIです。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。"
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
    "theme": "Creative & Roleplay",
    "title": "Front Porch AI 评测：有记忆的本地角色聊天",
    "seoTitle": "Front Porch AI 评测：有记忆的本地角色聊天",
    "intro": "[Front Porch AI](https://frontporchai.app) 是一款免费开源的桌面应用，用于角色聊天和角色扮演，支持 Windows、macOS 和 Linux。它以在自己电脑上运行模型为设计目标，远程 API 可选。本文依据项目官网、文档、隐私政策和 GitHub 仓库撰写。",
    "metaDescription": "Front Porch AI 是免费的 AGPL 应用，角色会在每个聊天中保留羁绊、情绪和日记，模型引擎可由应用自动配置。本文介绍版本、硬件要求、安装步骤、隐私数据去向和常见问题。",
    "twitterDescription": "Front Porch AI 是免费的 AGPL 应用，角色会在每个聊天中保留羁绊、情绪和日记，模型引擎可由应用自动配置。本文介绍版本、硬件要求、安装步骤、隐私数据去向和常见问题。",
    "audience": "适合想在自己电脑上进行角色聊天、并希望安装前了解硬件限制和联网功能的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI 评测",
    "targetKeywords": [
      "Front Porch AI 评测",
      "Front Porch AI Mac",
      "本地角色聊天应用",
      "Backyard AI 替代品"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**Front Porch AI 让本地角色拥有记忆：开启 Porch Life 后，每个聊天都保留羁绊、信任、情绪、需求和日记，模型引擎可由应用自动下载并启动。** **它支持 Windows、Linux 和 Apple Silicon 版 Mac；Intel Mac 需要使用远程服务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Front Porch AI 能脱离云端使用吗？",
        "answer": "在受支持的硬件上可以。应用可以替你下载并启动 KoboldCpp；FAQ 称下载好应用、引擎和模型后，聊天、记忆和本地语音可离线使用。",
        "bullets": [
          "本地角色能记住：Porch Life 按聊天保存羁绊、信任、心情和日记。",
          "免费，无订阅，聊天无需账户。",
          "远程 API 和社区中心需主动启用。",
          "语音朗读和按键说话在应用内运行。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "Front Porch AI 是什么？",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Front Porch AI",
        "anchor": "setup"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "开发方描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
        "label": "同类与替代工具",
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
            "text": "Front Porch AI 是一款 AGPL 许可的角色聊天桌面应用，资料库保存在你自己的电脑上。"
          },
          {
            "type": "plain-terms",
            "text": "安装一个程序，让它下载适合你硬件的模型，然后与会记忆、会变化的角色聊天。"
          }
        ],
        "items": [
          "版本：1.8.0，2026年12月28日发布。",
          "许可证：0.9.0 版起为 AGPL-3.0 或更高版本。",
          "开发者：GitHub 用户 linux4life1，项目并未以公司产品的形式呈现。",
          "适用人群：可选的社区中心仅限 18 岁以上，成人卡片默认隐藏。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据项目资料。PromptQuorum 未运行该应用，因此不评价回复质量、速度和离线表现。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**官网没有先说的事：** 据官方文档，Intel Mac 可以安装应用，但没有本地引擎，需要自己在设置中选择远程后端。",
          "**Arch Linux：** 若 AUR 软件包落后，指南建议使用发布页的 AppImage 或 tar.gz。",
          "**需要留意：** 登录社区中心后，匿名分析数据默认发送，可以关闭。",
          "**何时选替代品：** 如果需要非常多的后端选择，可用 [SillyTavern](/zh/local-llms/sillytavern-review)。",
          "**本页的补充：** 把硬件限制、联网功能和相近替代品集中在一处。"
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "Front Porch AI 是什么？",
        "content": [
          "**Front Porch AI 是一款原生桌面角色聊天客户端，并替你管理模型引擎。** 支持导入 SillyTavern、Chub 和 Risu V2 角色卡，以及 Backyard AI 的 `.byaf` 存档。",
          "它的特色 Porch Life 会对每条消息打分，使角色在每个聊天中保有羁绊、信任、心情、需求和日记。可按单个聊天或为所有新聊天开启。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可从官网链接的 GitHub 发布页免费下载。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[安装程序（.exe）](https://github.com/linux4life1/front-porch-AI/releases/latest)；指南称无需管理员密码"
          },
          {
            "项目": "macOS",
            "获取方式": "[.pkg（项目称已签名并公证）](https://github.com/linux4life1/front-porch-AI/releases/latest)，需 macOS 13.3 或更高版本"
          },
          {
            "项目": "Linux",
            "获取方式": "AppImage、.deb、.rpm、.tar.gz，或项目的 apt 与 dnf 软件源"
          },
          {
            "项目": "官网",
            "获取方式": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub 仓库](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "每夜构建版作为预发布单独提供，使用独立的资料库文件夹。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Front Porch AI",
        "content": [
          "**步骤顺序依据官方入门指南。**"
        ],
        "numberedItems": [
          "从 GitHub 发布页下载适合你系统的安装包并安装。",
          "首次启动时选择“由 Front Porch AI 管理的 KoboldCpp”“我有自己的后端”或“还不确定”。",
          "打开 Manage Models，下载内存能容纳的模型。",
          "创建或导入角色卡并开始聊天。",
          "可选：在侧边栏开启 Porch Life，或在设置中对所有新聊天开启。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**文档列出的最低要求是 8 GB 内存和 10 GB 可用磁盘空间。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "操作系统",
            "来源说明": "Windows 10、macOS 13.3 Ventura 或较新的 Linux 发行版"
          },
          {
            "项目": "内存",
            "来源说明": "最低 8 GB，建议 16 GB 或以上"
          },
          {
            "项目": "显卡",
            "来源说明": "可选；建议 8 GB 以上显存的 GPU 或 Apple Silicon Mac"
          },
          {
            "项目": "磁盘空间",
            "来源说明": "最低 10 GB，多个模型和语音建议 50 GB 以上"
          },
          {
            "项目": "模型引擎",
            "来源说明": "KoboldCpp（由应用下载）、Apple Silicon 上的 oMLX、LM Studio 或远程 API"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "引擎",
          "连接方式"
        ],
        "rows": [
          {
            "引擎": "KoboldCpp",
            "连接方式": "由应用下载并启动，运行 GGUF 模型"
          },
          {
            "引擎": "oMLX 或 LM Studio",
            "连接方式": "你自己的后端，在 Settings → Backend 中设置"
          },
          {
            "引擎": "远程 API",
            "连接方式": "OpenRouter、Nano-GPT 或兼容 OpenAI 的地址"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发方描述的功能",
        "items": [
          "**聊天工具。** 流式回复、重新生成、滑动切换、编辑、分支和照片附件。",
          "**群聊场景。** 多个角色同处一个聊天，情感和设定集各自独立。",
          "**语音。** Kokoro 与 Piper 音色，Whisper 按键说话，无需配置 Python。",
          "**图片。** 可连接 A1111、Forge、SD.Next、ComfyUI 或 Draw Things，需自行安装启动。",
          "**手机访问。** 桌面应用可通过家庭网络或 Tailscale 提供浏览器版。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**长篇故事：** 角色记录承诺、情绪和日记。",
          "**群聊场景：** 多个角色各有独立的感受和设定。",
          "**手机聊天：** 电脑运行模型，通过家庭网络或 Tailscale 访问。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 Intel Mac 上不切换后端。** 指南称，在 Settings → Backend 选择兼容 OpenAI 的 API 之前不会有回复。",
          "**选用超出显卡容量的大模型。** 故障排查页称这通常是回复极慢的原因。",
          "**把模型放在“仅在线”的云盘文件夹。** 引擎无法打开，请把文件保存在本机。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**2026 年 12 月 30 日的隐私政策称，离线使用时不收集任何数据，角色、聊天和模型保存在你选择的文件夹中。** 你自行配置的远程聊天或语音服务商会直接收到你的文本。README 还说明应用会到 GitHub 检查应用和 KoboldCpp 的更新，该功能可关闭。",
          "社区中心 The Stoop 则不同：浏览无需账户，分享需要。它会保存你上传的角色卡和用于封禁的 IP 地址加盐哈希；登录状态下，除非关闭分析，否则会发送包含操作系统、应用版本、语言和 GPU 信息的设备报告。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说法。网页查询是默认关闭的单独开关，会向维基百科发送请求，填入密钥后则向 Tavily 发送。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**喜欢角色扮演和故事创作**、希望在自己硬件上拥有带记忆角色的人。",
          "**原 Backyard AI 用户**，需要导入已保存的存档。",
          "**社区中心仅限成人：** 应用本身无需账户。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[SillyTavern](/zh/local-llms/sillytavern-review)",
            "平台": "Mac, Windows, Linux, Web",
            "许可证": "AGPL-3.0",
            "主要区别": "在你自行运行的后端之上的网页界面；Front Porch 的 README 称其可连接多种后端"
          },
          {
            "应用": "[RisuAI](/zh/power-local-llm/risuai-review)",
            "平台": "Mac, Windows, Linux, Web",
            "许可证": "GPL-3.0",
            "主要区别": "适合手机使用的角色扮演前端"
          },
          {
            "应用": "[Agnai](/zh/power-local-llm/agnai-review)",
            "平台": "Web",
            "许可证": "AGPL-3.0",
            "主要区别": "支持角色卡的网页角色扮演前端"
          }
        ],
        "note": "请在各项目页面核实当前条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能用 ChatGPT、Claude 或 Gemini 吗？",
            "a": "可以，通过 OpenRouter 或其他兼容 OpenAI 的地址并使用自己的密钥。这些内容会离开你的电脑，由服务商收费。"
          },
          {
            "q": "先用多大的模型？",
            "a": "官方 FAQ 建议打开 Manage Models 查看预估是否装得下，并为上下文和其他程序留出余量。小模型速度快，但处理复杂指令可能较弱。"
          },
          {
            "q": "有成人内容吗？",
            "a": "应用有 18+ 主题设置；社区中心仅限 18 岁以上，成人卡片默认隐藏。"
          },
          {
            "q": "能用手机聊天吗？",
            "a": "可以，在桌面应用中开启网页服务器即可，电脑需保持开机。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想要一款免费开源、能自动配置模型引擎、资料库留在本地的角色聊天应用，Front Porch AI 值得考虑。在 Intel Mac 上请连接远程服务；登录社区中心又不想发送数据时，请关闭分析。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Front Porch AI 官网](https://frontporchai.app)，2026 年 12 月 25 日查阅。",
          "[入门指南](https://frontporchai.app/docs/getting-started/)与[FAQ](https://frontporchai.app/docs/faq/)：要求与限制。",
          "[安装指南](https://frontporchai.app/docs/install/)：安装包与 AUR 提示。",
          "[隐私政策](https://frontporchai.app/privacy.html)，日期为 2026 年 6 月 30 日。",
          "[GitHub 仓库](https://github.com/linux4life1/front-porch-AI)：README、许可证、发布记录和提交日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[SillyTavern](/zh/local-llms/sillytavern-review) — 用于角色扮演的本地网页界面。",
          "[RisuAI](/zh/power-local-llm/risuai-review) — 适合手机的角色扮演前端。",
          "[Agnai](/zh/power-local-llm/agnai-review) — 网页端角色聊天前端。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "theme": "Creative & Roleplay",
    "title": "مراجعة Front Porch AI: شخصيات محلية تتذكر",
    "seoTitle": "مراجعة Front Porch AI: شخصيات محلية تتذكر",
    "intro": "[Front Porch AI](https://frontporchai.app) تطبيق سطح مكتب مجاني ومفتوح المصدر لمحادثة الشخصيات ولعب الأدوار على Windows وmacOS وLinux. صُمم لتشغيل النماذج على حاسوبك، مع واجهات برمجية بعيدة اختيارية. تستند هذه المراجعة إلى موقع المشروع ووثائقه وسياسة الخصوصية ومستودعه على GitHub.",
    "metaDescription": "Front Porch AI تطبيق مجاني برخصة AGPL تحتفظ شخصياته بالرابط والمزاج واليوميات في كل محادثة، بنماذج يجهّزها التطبيق لك. المتطلبات والخصوصية.",
    "twitterDescription": "Front Porch AI تطبيق مجاني برخصة AGPL تحتفظ شخصياته بالرابط والمزاج واليوميات في كل محادثة، بنماذج يجهّزها التطبيق لك. المتطلبات والخصوصية.",
    "audience": "لمن يريد محادثة الشخصيات على حاسوبه ويريد معرفة حدود العتاد وما يتصل بالإنترنت قبل التثبيت.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Front Porch AI",
    "targetKeywords": [
      "مراجعة Front Porch AI",
      "Front Porch AI على Mac",
      "تطبيق محادثة شخصيات محلي",
      "بديل Backyard AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**يمنح Front Porch AI الشخصيات المحلية ذاكرة: مع تفعيل Porch Life تحتفظ كل محادثة بالرابط والثقة والمزاج والاحتياجات ويوميات، ويستطيع التطبيق تنزيل محرك النماذج وتشغيله.** **يعمل على Windows وLinux وأجهزة Mac بمعالج Apple Silicon، أما أجهزة Intel Mac فتحتاج إلى خدمة بعيدة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Front Porch AI دون سحابة؟",
        "answer": "على العتاد المدعوم نعم. يستطيع التطبيق تنزيل KoboldCpp وتشغيله، وتقول الأسئلة الشائعة إن المحادثة والذاكرة والأصوات المحلية تعمل دون اتصال بعد تنزيل التطبيق والمحرك والنموذج.",
        "bullets": [
          "الشخصيات المحلية تتذكر: يحفظ Porch Life لكل محادثة الرابطة والثقة والمزاج ومذكرات.",
          "مجاني دون اشتراك ودون حساب للمحادثة.",
          "الواجهات البعيدة والمركز المجتمعي اختيارية.",
          "الإخراج الصوتي والضغط للتحدث يعملان داخل التطبيق."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Front Porch AI؟",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Front Porch AI",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ميزات كما يصفها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Front Porch AI تطبيق سطح مكتب برخصة AGPL لمحادثة الشخصيات مع بقاء مكتبتك على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت برنامجًا واحدًا يجلب نموذجًا يناسب جهازك، ثم تحادث شخصيات تتذكر وتتغير مع الوقت."
          }
        ],
        "items": [
          "الإصدار: 1.8.0 بتاريخ 28 ديسمبر 2026.",
          "الترخيص: AGPL-3.0 أو أحدث منذ الإصدار 0.9.0.",
          "المطوّر: مستخدم GitHub المسمى linux4life1، ولا يُقدَّم المشروع كمنتج لشركة.",
          "الفئة العمرية: المركز المجتمعي الاختياري للبالغين فوق 18 عامًا فقط، وبطاقات البالغين مخفية حتى تفعّلها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد المراجعة على وثائق المشروع فقط. لم يشغّل PromptQuorum التطبيق، فلا تقييم لجودة الردود أو السرعة أو العمل دون اتصال."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**ما لا يُقال أولًا:** وفق الوثائق، يمكن تثبيت التطبيق على Intel Mac لكن دون محرك محلي، وتختار أنت خلفية بعيدة من الإعدادات.",
          "**Arch Linux:** إذا بدت حزمة AUR متأخرة، يشير الدليل إلى AppImage أو tar.gz في صفحة الإصدارات.",
          "**سبب للحذر:** عند تسجيل الدخول إلى المركز المجتمعي تكون إشارة تحليلية مجهولة مفعّلة افتراضيًا، ويمكن إيقافها.",
          "**متى يناسبك بديل:** اختر [SillyTavern](/ar/local-llms/sillytavern-review) إن أردت تنوعًا واسعًا جدًا في الخلفيات.",
          "**ما تضيفه هذه الصفحة:** حدود العتاد والميزات المتصلة بالإنترنت وأقرب البدائل في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "ما هو Front Porch AI؟",
        "content": [
          "**Front Porch AI عميل سطح مكتب أصلي لمحادثة الشخصيات يدير محرك النماذج بدلًا منك.** يستورد بطاقات SillyTavern وChub وRisu V2 وأرشيفات `.byaf` من Backyard AI.",
          "ميزته المسماة Porch Life تقيّم كل رسالة، فتحتفظ الشخصية في كل محادثة بالرابطة والثقة والمزاج والاحتياجات ومذكرة خاصة. تُفعَّل لكل محادثة أو لجميع المحادثات الجديدة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُنزَّل التطبيق مجانًا من صفحة الإصدارات على GitHub المرتبطة بالموقع الرسمي.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "كيفية الحصول": "[مثبّت (.exe)](https://github.com/linux4life1/front-porch-AI/releases/latest)، ويقول الدليل إنه لا يحتاج كلمة مرور المسؤول"
          },
          {
            "الخيار": "macOS",
            "كيفية الحصول": "[حزمة .pkg (موقّعة وموثّقة بحسب المشروع)](https://github.com/linux4life1/front-porch-AI/releases/latest)، macOS 13.3 أو أحدث"
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول": "AppImage أو .deb أو .rpm أو .tar.gz أو مستودعات apt وdnf الخاصة بالمشروع"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول": "[مستودع GitHub](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "تُنشر الإصدارات الليلية منفصلةً بوصفها تجريبية وبمجلد مكتبة خاص."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Front Porch AI",
        "content": [
          "**يتبع الترتيب دليل البدء الرسمي.**"
        ],
        "numberedItems": [
          "نزّل مثبّت نظامك من صفحة الإصدارات على GitHub وثبّته.",
          "عند أول تشغيل اختر «KoboldCpp بإدارة Front Porch AI» أو «لدي خلفية خاصة» أو «لست متأكدًا».",
          "افتح Manage Models ونزّل نموذجًا يتسع في ذاكرتك.",
          "أنشئ بطاقة شخصية أو استوردها وابدأ المحادثة.",
          "اختياري: فعّل Porch Life من الشريط الجانبي أو لكل المحادثات الجديدة من الإعدادات."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**الحد الأدنى الموثّق هو 8 GB من RAM و10 GB من مساحة القرص الفارغة.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows 10 أو macOS 13.3 Ventura أو توزيعة Linux حديثة"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "8 GB على الأقل، ويُنصح بـ 16 GB أو أكثر"
          },
          {
            "البند": "بطاقة الرسوميات",
            "ما تقوله المصادر": "اختيارية، ويُنصح بوحدة GPU بذاكرة 8 GB أو أكثر أو جهاز Mac بمعالج Apple Silicon"
          },
          {
            "البند": "مساحة القرص",
            "ما تقوله المصادر": "10 GB على الأقل، و50 GB أو أكثر لعدة نماذج وأصوات"
          },
          {
            "البند": "محرك النماذج",
            "ما تقوله المصادر": "KoboldCpp (ينزّله التطبيق) أو oMLX على Apple Silicon أو LM Studio أو API بعيدة"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المحرك",
          "طريقة الاتصال"
        ],
        "rows": [
          {
            "المحرك": "KoboldCpp",
            "طريقة الاتصال": "ينزّله التطبيق ويشغّله؛ يشغّل نماذج GGUF"
          },
          {
            "المحرك": "oMLX أو LM Studio",
            "طريقة الاتصال": "خلفيتك الخاصة من Settings → Backend"
          },
          {
            "المحرك": "API بعيدة",
            "طريقة الاتصال": "OpenRouter أو Nano-GPT أو عنوان متوافق مع OpenAI"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات كما يصفها المطوّر",
        "items": [
          "**أدوات المحادثة.** ردود متدفقة وإعادة توليد وتمرير وتعديل وتفريع وإرفاق صور.",
          "**مشاهد جماعية.** عدة شخصيات في محادثة واحدة، لكل منها مشاعرها ومعلوماتها.",
          "**الصوت.** أصوات Kokoro وPiper والضغط للتحدث عبر Whisper دون إعداد Python.",
          "**الصور.** يتصل بـ A1111 أو Forge أو SD.Next أو ComfyUI أو Draw Things التي تثبتها وتشغّلها بنفسك.",
          "**الوصول من الهاتف.** يقدّم تطبيق سطح المكتب نسخة للمتصفح عبر شبكة المنزل أو Tailscale."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**قصة طويلة** تتابع فيها الشخصية الوعود والمزاج واليوميات.",
          "**مشهد جماعي** بعدة شخصيات لكل منها مشاعر وخلفية مستقلة.",
          "**المحادثة من الهاتف** عبر الشبكة المنزلية أو Tailscale بينما يشغّل الحاسوب النموذج."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام Intel Mac دون تغيير الخلفية.** بحسب الدليل لا يأتي أي رد حتى تختار API المتوافقة مع OpenAI من Settings → Backend.",
          "**اختيار نموذج أكبر من سعة بطاقة الرسوميات.** تذكر صفحة استكشاف الأخطاء أنه السبب المعتاد للردود البطيئة جدًا.",
          "**إبقاء النماذج في مجلد سحابي متاح عبر الإنترنت فقط.** لا يستطيع المحرك فتحها؛ احفظ الملفات على الجهاز."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية المؤرخة في 30 ديسمبر 2026 إن الاستخدام دون اتصال لا يجمع شيئًا، وإن الشخصيات والمحادثات والنماذج تبقى في مجلد تختاره.** أما مزوّد المحادثة أو الصوت البعيد الذي تضبطه فيستلم نصوصك مباشرة. ويضيف ملف README أن التطبيق يتحقق من تحديثاته وتحديثات KoboldCpp على GitHub، ويمكن إيقاف ذلك.",
          "أما مركز المجتمع The Stoop فمختلف: التصفح لا يحتاج إلى حساب، والمشاركة تحتاج إليه. يخزّن البطاقات التي ترفعها وبصمة مملّحة لعنوان IP لأغراض الحظر، وأثناء تسجيل الدخول يرسل تقريرًا عن الجهاز يشمل نظام التشغيل وإصدار التطبيق واللغة ومعلومات المعالج الرسومي ما لم توقف التحليلات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. البحث على الويب مفتاح منفصل متوقف افتراضيًا، يرسل الاستعلامات إلى Wikipedia أو إلى Tavily إن أضفت مفتاحك."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**محبو لعب الأدوار والقصص** الذين يريدون شخصيات ذات ذاكرة على أجهزتهم.",
          "**مستخدمو Backyard AI السابقون** الراغبون في استيراد أرشيفاتهم.",
          "**المركز للبالغين فقط:** التطبيق نفسه لا يحتاج حسابًا."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[SillyTavern](/ar/local-llms/sillytavern-review)",
            "المنصات": "Mac, Windows, Linux, Web",
            "الترخيص": "AGPL-3.0",
            "الفرق الأساسي": "واجهة ويب أمام خلفية تشغّلها أنت، ويذكر README الخاص بـ Front Porch أنها تتصل بخلفيات كثيرة"
          },
          {
            "التطبيق": "[RisuAI](/ar/power-local-llm/risuai-review)",
            "المنصات": "Mac, Windows, Linux, Web",
            "الترخيص": "GPL-3.0",
            "الفرق الأساسي": "واجهة لعب أدوار ملائمة للهاتف"
          },
          {
            "التطبيق": "[Agnai](/ar/power-local-llm/agnai-review)",
            "المنصات": "Web",
            "الترخيص": "AGPL-3.0",
            "الفرق الأساسي": "واجهة ويب للعب الأدوار تدعم بطاقات الشخصيات"
          }
        ],
        "note": "تحقق من الشروط الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أستطيع استخدام ChatGPT أو Claude أو Gemini؟",
            "a": "نعم، عبر OpenRouter أو عنوان آخر متوافق مع OpenAI وبمفتاحك الخاص. تغادر هذه النصوص حاسوبك ويحاسبك المزوّد عليها."
          },
          {
            "q": "بأي حجم نموذج أبدأ؟",
            "a": "تنصح الأسئلة الشائعة بفتح Manage Models والتحقق من الملاءمة المقدّرة وترك هامش للسياق والبرامج الأخرى. النماذج الصغيرة أسرع لكنها قد تتبع التعليمات المعقدة بدقة أقل."
          },
          {
            "q": "هل فيه محتوى للبالغين؟",
            "a": "في التطبيق إعداد لموضوعات 18+، والمركز المجتمعي للبالغين فقط مع إخفاء بطاقات البالغين افتراضيًا."
          },
          {
            "q": "هل أستطيع المحادثة من الهاتف؟",
            "a": "نعم، بعد تشغيل خادم الويب في تطبيق سطح المكتب، ويجب أن يبقى الحاسوب مشغّلًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Front Porch AI من يريد تطبيقًا مجانيًا مفتوح المصدر لمحادثة الشخصيات يجهّز محرك النماذج بنفسه ويُبقي المكتبة محليًا. على Intel Mac صِله بخدمة بعيدة، ومن يسجّل في المركز ولا يريد إرسال شيء فليوقف التحليلات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Front Porch AI](https://frontporchai.app)، قُرئ في 25 ديسمبر 2026.",
          "[دليل البدء](https://frontporchai.app/docs/getting-started/) و[الأسئلة الشائعة](https://frontporchai.app/docs/faq/): المتطلبات والحدود.",
          "[دليل التثبيت](https://frontporchai.app/docs/install/): المثبّتات وملاحظة AUR.",
          "[سياسة الخصوصية](https://frontporchai.app/privacy.html) بتاريخ 30 يونيو 2026.",
          "[مستودع GitHub](https://github.com/linux4life1/front-porch-AI): README والترخيص والإصدارات وتواريخ التعديلات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[SillyTavern](/ar/local-llms/sillytavern-review) — واجهة ويب محلية للعب الأدوار.",
          "[RisuAI](/ar/power-local-llm/risuai-review) — واجهة لعب أدوار ملائمة للهاتف.",
          "[Agnai](/ar/power-local-llm/agnai-review) — واجهة ويب لمحادثة الشخصيات.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Creative & Roleplay",
    "title": "Front Porch AI 리뷰: 기억하는 로컬 캐릭터",
    "seoTitle": "Front Porch AI 리뷰: 기억하는 로컬 캐릭터",
    "intro": "[Front Porch AI](https://frontporchai.app)는 Windows, macOS, Linux용 무료 오픈소스 캐릭터 채팅·롤플레이 데스크톱 앱입니다. 모델을 자신의 컴퓨터에서 실행하도록 만들어졌고 원격 API는 선택 사항입니다. 이 리뷰는 공식 사이트, 문서, 개인정보 처리방침, GitHub 저장소를 근거로 합니다.",
    "metaDescription": "Front Porch AI는 무료 AGPL 앱으로, 캐릭터가 채팅마다 유대감, 기분, 일기를 유지하며 모델 엔진은 앱이 준비해 줍니다. 버전, 사양, 개인정보를 정리했습니다.",
    "twitterDescription": "Front Porch AI는 무료 AGPL 앱으로, 캐릭터가 채팅마다 유대감, 기분, 일기를 유지하며 모델 엔진은 앱이 준비해 줍니다. 버전, 사양, 개인정보를 정리했습니다.",
    "audience": "자신의 컴퓨터에서 캐릭터 채팅을 하려는 분 중 설치 전에 하드웨어 제한과 온라인 기능을 알고 싶은 분을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Front Porch AI 리뷰",
    "targetKeywords": [
      "Front Porch AI 리뷰",
      "Front Porch AI Mac",
      "로컬 캐릭터 채팅 앱",
      "Backyard AI 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "NVIDIA",
      "AMD"
    ],
    "leadAnswerBlock": "**Front Porch AI는 로컬 캐릭터에 기억을 줍니다. Porch Life를 켜면 채팅마다 유대감, 신뢰, 기분, 욕구, 일기가 유지되고, 앱이 모델 엔진을 내려받아 실행할 수 있습니다.** **Windows, Linux, Apple Silicon Mac에서 실행되며 Intel Mac은 원격 서비스가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "클라우드 없이 사용할 수 있습니까?",
        "answer": "지원 하드웨어에서는 가능합니다. 앱이 KoboldCpp를 내려받아 실행할 수 있으며, FAQ에 따르면 앱·엔진·모델을 받은 뒤에는 채팅, 기억, 로컬 음성이 오프라인으로 동작합니다.",
        "bullets": [
          "로컬 캐릭터가 기억합니다. Porch Life는 채팅마다 유대, 신뢰, 기분, 일기를 저장합니다.",
          "무료이며 구독이나 채팅용 계정이 없습니다.",
          "원격 API와 커뮤니티 허브는 선택 사항입니다.",
          "음성 출력과 눌러 말하기는 앱 안에서 동작합니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Front Porch AI란 무엇입니까?",
        "anchor": "what-is-front-porch-ai"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Front Porch AI 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사양",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "개발 측이 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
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
            "text": "Front Porch AI는 라이브러리를 자신의 컴퓨터에 보관하는 AGPL 라이선스 캐릭터 채팅 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "프로그램 하나를 설치해 하드웨어에 맞는 모델을 받고, 기억하고 변하는 캐릭터와 대화합니다."
          }
        ],
        "items": [
          "버전: 1.8.0, 2026년 12월 28일 출시.",
          "라이선스: 0.9.0 버전부터 AGPL-3.0 이상.",
          "개발자: GitHub 사용자 linux4life1이며 회사 제품으로 소개되지 않습니다.",
          "대상: 선택 사항인 커뮤니티 허브는 18세 이상 전용이며 성인 카드는 켜기 전까지 숨겨집니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 자료만을 근거로 합니다. PromptQuorum은 앱을 실행하지 않았으므로 답변 품질, 속도, 오프라인 동작은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**먼저 알려 주지 않는 점:** 문서에 따르면 Intel Mac에도 설치되지만 로컬 엔진이 없으며, 설정에서 직접 원격 백엔드를 선택해야 합니다.",
          "**Arch Linux:** AUR 패키지가 뒤처진 듯하면 안내는 릴리스 페이지의 AppImage나 tar.gz를 권합니다.",
          "**주의할 점:** 커뮤니티 허브에 로그인하면 익명 분석 신호가 기본으로 켜지며 끌 수 있습니다.",
          "**대안이 나은 경우:** 백엔드 선택 폭이 아주 넓어야 한다면 [SillyTavern](/ko/local-llms/sillytavern-review)이 맞습니다.",
          "**이 페이지가 더하는 것:** 하드웨어 제한, 온라인 기능, 가까운 대안을 한곳에 정리했습니다."
        ]
      },
      "overview": {
        "id": "what-is-front-porch-ai",
        "title": "Front Porch AI란 무엇입니까?",
        "content": [
          "**Front Porch AI는 모델 엔진까지 관리해 주는 네이티브 캐릭터 채팅 데스크톱 클라이언트입니다.** SillyTavern, Chub, Risu V2 카드와 Backyard AI의 `.byaf` 아카이브를 가져올 수 있습니다.",
          "특징인 Porch Life는 메시지마다 점수를 매겨 캐릭터가 채팅별로 유대, 신뢰, 기분, 욕구, 일기를 유지하게 합니다. 채팅별 또는 모든 새 채팅에 켤 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**공식 사이트에서 연결된 GitHub 릴리스 페이지에서 무료로 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 곳": "[설치 프로그램(.exe)](https://github.com/linux4life1/front-porch-AI/releases/latest). 안내서에 따르면 관리자 암호가 필요 없습니다"
          },
          {
            "항목": "macOS",
            "받는 곳": "[.pkg(프로젝트에 따르면 서명·공증됨)](https://github.com/linux4life1/front-porch-AI/releases/latest), macOS 13.3 이상"
          },
          {
            "항목": "Linux",
            "받는 곳": "AppImage, .deb, .rpm, .tar.gz 또는 프로젝트의 apt·dnf 저장소"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[frontporchai.app](https://frontporchai.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳": "[frontporchai.app/privacy.html](https://frontporchai.app/privacy.html)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub 저장소](https://github.com/linux4life1/front-porch-AI)"
          }
        ],
        "note": "나이틀리 빌드는 사전 출시 버전으로 따로 배포되며 별도 라이브러리 폴더를 씁니다."
      },
      "setup": {
        "id": "setup",
        "title": "Front Porch AI 설정 방법",
        "content": [
          "**공식 시작 안내의 순서입니다.**"
        ],
        "numberedItems": [
          "GitHub 릴리스 페이지에서 운영체제에 맞는 설치 파일을 받아 설치합니다.",
          "첫 실행에서 “Front Porch AI가 관리하는 KoboldCpp”, “자체 백엔드 사용”, “아직 모름” 중 하나를 고릅니다.",
          "Manage Models를 열어 메모리에 맞는 모델을 받습니다.",
          "캐릭터 카드를 만들거나 가져와 채팅을 시작합니다.",
          "선택: 사이드바에서, 또는 설정에서 모든 새 채팅에 Porch Life를 켭니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사양",
        "content": [
          "**문서상 최소 사양은 RAM 8 GB와 여유 디스크 10 GB입니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "운영체제",
            "출처의 설명": "Windows 10, macOS 13.3 Ventura 또는 최신 Linux 배포판"
          },
          {
            "항목": "메모리",
            "출처의 설명": "최소 8 GB, 16 GB 이상 권장"
          },
          {
            "항목": "그래픽 카드",
            "출처의 설명": "선택 사항. VRAM 8 GB 이상의 GPU 또는 Apple Silicon Mac 권장"
          },
          {
            "항목": "디스크 공간",
            "출처의 설명": "최소 10 GB, 여러 모델과 음성에는 50 GB 이상"
          },
          {
            "항목": "모델 엔진",
            "출처의 설명": "KoboldCpp(앱이 내려받음), Apple Silicon의 oMLX, LM Studio 또는 원격 API"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "엔진",
          "연결 방식"
        ],
        "rows": [
          {
            "엔진": "KoboldCpp",
            "연결 방식": "앱이 내려받아 실행하며 GGUF 모델을 구동"
          },
          {
            "엔진": "oMLX 또는 LM Studio",
            "연결 방식": "Settings → Backend에서 지정하는 자체 백엔드"
          },
          {
            "엔진": "원격 API",
            "연결 방식": "OpenRouter, Nano-GPT 또는 OpenAI 호환 주소"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발 측이 설명하는 기능",
        "items": [
          "**채팅 도구.** 스트리밍 답변, 다시 생성, 넘겨 보기, 편집, 분기, 사진 첨부.",
          "**그룹 장면.** 여러 캐릭터가 한 채팅에 참여하며 감정과 설정집은 각각 관리됩니다.",
          "**음성.** Kokoro와 Piper 음성, Whisper 눌러 말하기. Python 설정이 필요 없습니다.",
          "**이미지.** 직접 설치해 실행하는 A1111, Forge, SD.Next, ComfyUI, Draw Things에 연결합니다.",
          "**휴대폰 접속.** 데스크톱 앱이 가정 네트워크나 Tailscale로 브라우저 버전을 제공합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**긴 이야기:** 캐릭터가 약속, 기분, 일기를 이어 갑니다.",
          "**그룹 장면:** 여러 캐릭터가 각자의 감정과 설정을 가집니다.",
          "**휴대폰 채팅:** 컴퓨터가 모델을 돌리고 홈 네트워크나 Tailscale로 접속합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Intel Mac에서 백엔드를 바꾸지 않기.** 안내에 따르면 Settings → Backend에서 OpenAI 호환 API를 고르기 전에는 응답이 없습니다.",
          "**그래픽 카드에 비해 큰 모델 선택.** 문제 해결 문서는 이를 매우 느린 응답의 흔한 원인으로 꼽습니다.",
          "**온라인 전용 클라우드 폴더에 모델 두기.** 엔진이 열 수 없으므로 파일을 기기에 보관하십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 12월 30일자 개인정보 처리방침에 따르면 오프라인 사용 시 아무것도 수집하지 않으며, 캐릭터·대화·모델은 선택한 폴더에 남습니다.** 직접 설정한 원격 채팅·음성 제공업체는 텍스트를 바로 받습니다. README에 따르면 앱은 GitHub에서 앱과 KoboldCpp 업데이트를 확인하며 이 기능은 끌 수 있습니다.",
          "커뮤니티 허브인 The Stoop은 다릅니다. 둘러보기는 계정 없이 가능하지만 공유에는 계정이 필요합니다. 업로드한 카드와 차단 관리를 위한 IP 주소의 솔트 해시를 저장하며, 로그인한 상태에서는 분석을 끄지 않는 한 운영체제, 앱 버전, 언어, GPU 정보가 담긴 기기 보고를 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 측 설명입니다. 웹 검색은 기본으로 꺼진 별도 스위치이며 Wikipedia 또는 사용자 키가 있으면 Tavily로 질의를 보냅니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**롤플레이와 이야기 창작**을 좋아하며 자신의 장비에서 기억을 가진 캐릭터를 원하는 분.",
          "**이전 Backyard AI 사용자**로 저장한 아카이브를 가져오려는 분.",
          "**허브는 성인 전용:** 앱 자체에는 계정이 필요 없습니다."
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
            "앱": "[SillyTavern](/ko/local-llms/sillytavern-review)",
            "플랫폼": "Mac, Windows, Linux, Web",
            "라이선스": "AGPL-3.0",
            "주요 차이": "직접 운영하는 백엔드 앞단의 웹 UI. Front Porch README는 여러 백엔드에 연결된다고 설명합니다"
          },
          {
            "앱": "[RisuAI](/ko/power-local-llm/risuai-review)",
            "플랫폼": "Mac, Windows, Linux, Web",
            "라이선스": "GPL-3.0",
            "주요 차이": "모바일에 맞는 롤플레이 프런트엔드"
          },
          {
            "앱": "[Agnai](/ko/power-local-llm/agnai-review)",
            "플랫폼": "Web",
            "라이선스": "AGPL-3.0",
            "주요 차이": "캐릭터 카드를 지원하는 웹 롤플레이 프런트엔드"
          }
        ],
        "note": "최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ChatGPT, Claude, Gemini를 쓸 수 있습니까?",
            "a": "OpenRouter나 다른 OpenAI 호환 주소와 본인 키로 가능합니다. 해당 내용은 컴퓨터 밖으로 나가며 제공업체가 요금을 청구합니다."
          },
          {
            "q": "어떤 크기의 모델로 시작해야 합니까?",
            "a": "FAQ는 Manage Models에서 예상 적합도를 확인하고 컨텍스트와 다른 프로그램을 위한 여유를 남기라고 권합니다. 작은 모델은 빠르지만 복잡한 지시를 덜 잘 따를 수 있습니다."
          },
          {
            "q": "성인용 콘텐츠가 있습니까?",
            "a": "앱에는 18+ 주제 설정이 있고, 커뮤니티 허브는 성인 전용이며 성인 카드는 기본으로 숨겨집니다."
          },
          {
            "q": "휴대폰에서 대화할 수 있습니까?",
            "a": "데스크톱 앱에서 웹 서버를 켜면 가능하며 컴퓨터는 켜져 있어야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Front Porch AI는 모델 엔진을 스스로 준비하고 라이브러리를 로컬에 두는 무료 오픈소스 캐릭터 채팅 앱을 찾는 분에게 맞습니다. Intel Mac에서는 원격 서비스에 연결하고, 허브에 로그인하되 전송을 원치 않으면 분석을 끄십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Front Porch AI 웹사이트](https://frontporchai.app), 2026년 12월 25일 확인.",
          "[시작 안내서](https://frontporchai.app/docs/getting-started/)와 [FAQ](https://frontporchai.app/docs/faq/): 요구 사양과 제한.",
          "[설치 안내서](https://frontporchai.app/docs/install/): 설치 파일과 AUR 안내.",
          "[개인정보 처리방침](https://frontporchai.app/privacy.html), 2026년 6월 30일자.",
          "[GitHub 저장소](https://github.com/linux4life1/front-porch-AI): README, 라이선스, 릴리스, 커밋 날짜."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[SillyTavern](/ko/local-llms/sillytavern-review) — 롤플레이용 로컬 웹 UI입니다.",
          "[RisuAI](/ko/power-local-llm/risuai-review) — 모바일에 맞는 롤플레이 UI입니다.",
          "[Agnai](/ko/power-local-llm/agnai-review) — 웹 기반 캐릭터 채팅 UI입니다.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
