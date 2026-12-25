// Vortelio Review (metiutek/Vortelio) — slug vortelio-review
// Sources read 2026-12-25, no hands-on testing: vortelio.netlify.app (home, pricing; robots.txt 404 = no restrictions), github.com/metiutek/Vortelio (README, SIGNING.md, CHANGELOG, docs/lan.md,
// LICENSE Apache-2.0, release v0.4.11 of 2026-12-22). Site is stale vs repo (credit packs, sign-in, AGPL footer vs account removed in 0.4.11). No company/privacy policy found, so no HQ flag.
// Free product, no US-dollar price, so no currency fallback notes. No founder badge, no pictures.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://vortelio.netlify.app/",
    "nugget": {
      "angle": "the Windows binary is unsigned and setup starts with uv",
      "fact": "SIGNING.md says the Windows executable is unsigned, so Smart App Control or SmartScreen can block it (WinError 4551), with SignPath signing only planned; the README setup starts with installing uv.",
      "sourceUrl": "https://github.com/metiutek/Vortelio/blob/main/SIGNING.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio Review: Unsigned Windows Binary, uv Setup",
    "seoTitle": "Vortelio Review: Unsigned Windows Binary, uv Setup",
    "intro": "[Vortelio](https://vortelio.netlify.app/) is an open-source local AI platform that runs language, image, speech and video models from one Go program, with a terminal, a browser interface and an Ollama- and OpenAI-compatible API. It is Apache-2.0 licensed and available for Mac, Windows and Linux. This review is based on the website, README, release notes and security documents, read on 25 December 2026; PromptQuorum has not installed or tested Vortelio.",
    "metaDescription": "Vortelio review: open-source local AI for Mac, Windows and Linux with LLMs, images and speech. The Windows binary is unsigned and setup starts with uv.",
    "twitterDescription": "Vortelio review: open-source local AI with LLMs, images and speech. The Windows binary is unsigned and the README setup starts with uv.",
    "audience": "Technical users comparing local AI runtimes who want the real install steps, the signing status and what the project says about data and accounts.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio review",
    "targetKeywords": [
      "vortelio review",
      "vortelio local ai",
      "vortelio ollama alternative",
      "vortelio windows unsigned",
      "vortelio install uv",
      "local ai platform images whisper llm",
      "vortelio api port 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelio is an open-source program that runs local language, image, speech and video models and serves an Ollama- and OpenAI-compatible API.** **SIGNING.md says the Windows executable is unsigned, so Smart App Control or SmartScreen can block it, and the README setup starts with installing uv.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Vortelio need an account or the internet?",
        "answer": "According to the README, no: it says there is no paid tier, no telemetry and no account, and that nothing leaves the machine unless you enable a cloud provider. Models are downloaded once, and the README describes copying the data folder to an offline machine.",
        "bullets": [
          "Apache-2.0, for Mac, Windows and Linux.",
          "The Windows executable is unsigned and may be blocked by Windows.",
          "The website still shows sign-in and credit packs that the repository says were removed."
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
        "label": "Before You Install Vortelio",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Vortelio?",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelio is a free, open-source program that runs language, image, speech and video models on your own computer and exposes an API that Ollama and OpenAI clients can use."
          },
          {
            "type": "plain-terms",
            "text": "You install it from the terminal or a release file, pull a model with one command, and chat in a browser window or through the API on port 11500."
          }
        ],
        "items": [
          "Maintenance: release 0.4.11 was published on 22 December 2026, so no stale-project warning applies.",
          "License: Apache-2.0, according to the repository LICENSE file.",
          "Price: the README says there is no paid tier; the website pricing page still lists credit packs in euros.",
          "Maker: an independent developer, described in the README as based in Italy; no company, privacy policy or imprint was found, so no headquarters flag is set."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, README, release notes and docs, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Vortelio."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Vortelio",
        "content": "**Expect a terminal-first setup, an unsigned Windows file and a website that disagrees with the repository.**",
        "items": [
          "The [README](https://github.com/metiutek/Vortelio) installs [uv](https://docs.astral.sh/uv/) first and then Vortelio from the GitHub repository with `uv tool install`; `vortelio gui` opens the browser interface. The docs list Python 3.10 or newer for pip and uv installs.",
          "Release 0.4.11 lists plain executables for Windows (about 15.6 MB), macOS and Linux plus a checksum file, but no Setup installer. [SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) says the Windows binary is unsigned, so Smart App Control or SmartScreen can block it with WinError 4551; SignPath signing is planned.",
          "A GPU is optional: the docs say language and speech models run on the CPU, while image, video and 3D generation need NVIDIA CUDA, AMD ROCm or Apple Metal, and video recommends 8 GB of VRAM or more.",
          "The [website](https://vortelio.netlify.app/) still describes sign-in, credit packs and an AGPL-3.0 license in the page footer, while the [changelog](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) for 0.4.11 says the account, plans and cloud proxy were removed and the repository license is Apache-2.0. PromptQuorum could not tell which is current.",
          "A network listener needs a key and sends the key and chat over plain HTTP, so the [home-server guide](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) says to use it only on a trusted private network or behind a VPN."
        ],
        "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "What Is Vortelio?",
        "content": [
          "**Vortelio is a single program, written in Go, that downloads and runs local models from a command line, a browser interface and an API.** The [README](https://github.com/metiutek/Vortelio) lists language models through llama.cpp in GGUF format, image generation with Stable Diffusion and FLUX, speech-to-text with Whisper, text-to-speech, video and 3D tools, and a CrewAI-based agent runner.",
          "It serves OpenAI- and Ollama-compatible endpoints on port 11500, so clients written for those APIs can point at it. The project is maintained by an independent developer in the [repository](https://github.com/metiutek/Vortelio), and the [website](https://vortelio.netlify.app/) is linked from the repository as its homepage."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Vortelio is free to download for Mac, Windows and Linux; the repository lists no iPhone or Android app.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Release files",
            "How to get it": "[Release 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11): executables for Windows, macOS and Linux, plus checksums"
          },
          {
            "Option": "uv install",
            "How to get it": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "Option": "Start",
            "How to get it": "`vortelio gui` for the browser interface"
          },
          {
            "Option": "Price",
            "How to get it": "Free per the README; see the pricing note below"
          },
          {
            "Option": "Website",
            "How to get it": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "Option": "Signing notes",
            "How to get it": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio), Apache-2.0"
          }
        ],
        "note": "Version 0.4.11, released on 22 December 2026. The website pricing page still lists credit packs in euros, but the README and the 0.4.11 changelog say the paid tier and account were removed."
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Project’s Documentation",
        "content": [
          "**Each point comes from the README or docs; none was tested.**"
        ],
        "items": [
          "**Language models.** Pull and run GGUF models with a command such as `vortelio pull llm/qwen3.5:4b`, through llama.cpp.",
          "**Images, speech and video.** Stable Diffusion and FLUX image generation, Whisper transcription, Kokoro and Bark speech, plus video and 3D tools that need a capable GPU.",
          "**API.** OpenAI-compatible endpoints under `/v1` and Ollama-compatible endpoints on port 11500, including chat, embeddings, image and transcription routes.",
          "**Agents and code.** A CrewAI-based orchestrator and a `vortelio code` command, per the README.",
          "**Home server.** `vortelio serve --remote` shares installed chat models on a local network with a generated key, as described in the LAN guide."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**The README says Vortelio has no telemetry and no account, keeps chat history in the browser’s local storage, and sends nothing out unless you enable a cloud provider.** The [home-server guide](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) adds that network access needs a key and travels over plain HTTP.",
          "No privacy policy, imprint or company name was found on the website or in the repository, and the security contact is a GitHub user name, so PromptQuorum sets no headquarters flag."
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
          "**Current pricing and account status.** The website pricing page lists credit packs in euros and sign-in, while the README and the 0.4.11 changelog say they were removed.",
          "**License on the website.** The page footer says AGPL-3.0, the repository LICENSE file says Apache-2.0.",
          "**Package listings.** The PyPI page shows a version number that does not match release 0.4.11, so PromptQuorum relies on GitHub releases only.",
          "**Speed and quality.** The project publishes no benchmarks that PromptQuorum could check, and none were run.",
          "**Windows signing.** SIGNING.md describes the binary as unsigned, and PromptQuorum did not check whether later builds are signed."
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
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line runner and API server; Vortelio adds image, speech, video and 3D tools, per its README"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / proprietary",
            "Key difference": "Desktop app with a model browser; closed source, while Vortelio is open source"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0 variant",
            "Key difference": "Open-source chat app for local models, with its own model hub"
          }
        ],
        "note": "Check current price and license on each app’s own page; none was tested against Vortelio."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Vortelio run on a computer without a GPU?",
            "a": "Language and speech models run on the CPU according to the docs, but slower; image, video and 3D generation need a GPU."
          },
          {
            "q": "Is the Windows version safe to run if Windows blocks it?",
            "a": "PromptQuorum cannot say. SIGNING.md says the binary is unsigned and may be blocked by Smart App Control or SmartScreen; check the SHA256 checksums on the release page before you decide."
          },
          {
            "q": "Can I use it with my existing Ollama or OpenAI client?",
            "a": "The README says yes: point the client at the local server on port 11500, using the OpenAI-compatible `/v1` path or the Ollama-compatible endpoints."
          },
          {
            "q": "Is Vortelio free?",
            "a": "The README says there is no paid tier. The website pricing page still shows credit packs, so check the repository changelog first."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Vortelio is worth a look if you are comfortable with a terminal and want one open-source program for language, image and speech models with an Ollama- and OpenAI-compatible API. Expect an unsigned Windows file, a uv-based setup and a website that has not caught up with the repository. PromptQuorum has not tested speed, quality or the install."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Vortelio website](https://vortelio.netlify.app/) — product description and pricing page, read 25 December 2026.",
          "[README](https://github.com/metiutek/Vortelio) — install, features, FAQ and license, read 25 December 2026.",
          "[Release 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — release date and files, read 25 December 2026.",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — Windows signing status, read 25 December 2026.",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — account and plan removal in 0.4.11, read 25 December 2026.",
          "[Home-server guide](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — network access, key and HTTP note, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ollama Review](/power-local-llm/ollama-review) — a command-line runner and API server for local models.",
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app with a model browser.",
          "[Jan Review](/power-local-llm/jan-review) — an open-source chat app for local models.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Vortelio Review: Unsigned Windows Binary, uv Setup",
      "description": "Vortelio review: open-source local AI for Mac, Windows and Linux with LLMs, images and speech. The Windows binary is unsigned and setup starts with uv.",
      "url": "https://www.promptquorum.com/power-local-llm/vortelio-review",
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
          "name": "Vortelio"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vortelio-review"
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
          "name": "Vortelio Review",
          "item": "https://www.promptquorum.com/power-local-llm/vortelio-review"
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio im Check: unsigniertes Windows-Programm, uv",
    "seoTitle": "Vortelio im Check: unsigniertes Windows-Programm, uv",
    "intro": "[Vortelio](https://vortelio.netlify.app/) ist eine quelloffene lokale KI-Plattform, die Sprach-, Bild-, Audio- und Videomodelle aus einem einzigen Go-Programm ausführt, mit Terminal, Browser-Oberfläche und einer zu Ollama und OpenAI kompatiblen API. Sie steht unter Apache-2.0 und ist für Mac, Windows und Linux erhältlich. Diese Übersicht stützt sich auf Website, README, Release-Notizen und Sicherheitsdokumente, gelesen am 25. Dezember 2026; PromptQuorum hat Vortelio weder installiert noch getestet.",
    "metaDescription": "Vortelio im Überblick: quelloffene lokale KI für Mac, Windows und Linux mit LLMs, Bildern und Sprache. Windows-Datei unsigniert, Setup beginnt mit uv.",
    "twitterDescription": "Vortelio: quelloffene lokale KI mit LLMs, Bildern und Sprache. Die Windows-Datei ist unsigniert, das README-Setup beginnt mit uv.",
    "audience": "Technisch versierte Nutzer, die lokale KI-Laufzeiten vergleichen und die echten Installationsschritte, den Signierstatus und die Angaben zu Daten und Konten wissen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio review deutsch",
    "targetKeywords": [
      "vortelio deutsch",
      "vortelio review",
      "vortelio lokale ki",
      "vortelio ollama alternative",
      "vortelio windows unsigniert",
      "vortelio installation uv",
      "vortelio api port 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelio ist ein quelloffenes Programm, das lokale Sprach-, Bild-, Audio- und Videomodelle ausführt und eine zu Ollama und OpenAI kompatible API bereitstellt.** **Laut SIGNING.md ist die Windows-Datei unsigniert, sodass Smart App Control oder SmartScreen sie blockieren kann, und das README-Setup beginnt mit der Installation von uv.**",
    "quickAnswerTop": {
      "de": {
        "question": "Braucht Vortelio ein Konto oder Internet?",
        "answer": "Laut README nein: Es nennt keinen Bezahltarif, keine Telemetrie und kein Konto, und nichts verlässt den Rechner, solange Sie keinen Cloud-Anbieter aktivieren. Modelle werden einmal heruntergeladen, und das README beschreibt, den Datenordner auf einen Offline-Rechner zu kopieren.",
        "bullets": [
          "Apache-2.0, für Mac, Windows und Linux.",
          "Die Windows-Datei ist unsigniert und kann von Windows blockiert werden.",
          "Die Website zeigt noch Anmeldung und Guthabenpakete, die laut Repository entfernt wurden."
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
        "label": "Vor der Installation von Vortelio",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Vortelio?",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelio ist ein quelloffenes Programm, laut README kostenlos, das Sprach-, Bild-, Audio- und Videomodelle auf Ihrem eigenen Rechner ausführt und eine API für Ollama- und OpenAI-Clients bereitstellt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren es per Terminal oder Release-Datei, laden ein Modell mit einem Befehl und chatten im Browserfenster oder über die API auf Port 11500."
          }
        ],
        "items": [
          "Pflege: Version 0.4.11 erschien am 22. Dezember 2026, ein Veraltet-Hinweis entfällt.",
          "Lizenz: Apache-2.0 laut LICENSE-Datei im Repository.",
          "Preis: Laut README gibt es keinen Bezahltarif; die Preisseite der Website nennt noch Guthabenpakete in Euro.",
          "Hersteller: ein unabhängiger Entwickler, im README als in Italien ansässig beschrieben; Firma, Datenschutzerklärung und Impressum wurden nicht gefunden, daher gibt es keine Länderflagge."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Auf Basis von Website, README, Release-Notizen und Dokumentation, gelesen am 25. Dezember 2026. PromptQuorum hat Vortelio weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Vortelio",
        "content": "**Rechnen Sie mit einem Setup über das Terminal, einer unsignierten Windows-Datei und einer Website, die dem Repository widerspricht.**",
        "items": [
          "Das [README](https://github.com/metiutek/Vortelio) installiert zuerst [uv](https://docs.astral.sh/uv/) und danach Vortelio aus dem GitHub-Repository mit `uv tool install`; `vortelio gui` öffnet die Browser-Oberfläche. Die Dokumentation nennt Python 3.10 oder neuer für Installationen mit pip und uv.",
          "Release 0.4.11 enthält einfache ausführbare Dateien für Windows (etwa 15,6 MB), macOS und Linux sowie eine Prüfsummendatei, aber keinen Setup-Installer. Laut [SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) ist die Windows-Datei unsigniert, sodass Smart App Control oder SmartScreen sie mit WinError 4551 blockieren kann; eine Signierung über SignPath ist geplant.",
          "Eine GPU ist optional: Laut Dokumentation laufen Sprach- und Spracherkennungsmodelle auf der CPU, während Bild-, Video- und 3D-Erzeugung NVIDIA CUDA, AMD ROCm oder Apple Metal brauchen; für Video werden mindestens 8 GB VRAM empfohlen.",
          "Die [Website](https://vortelio.netlify.app/) beschreibt noch Anmeldung, Guthabenpakete und im Seitenfuß die Lizenz AGPL-3.0, während das [Changelog](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) zu 0.4.11 sagt, Konto, Tarife und Cloud-Proxy seien entfernt worden, und das Repository unter Apache-2.0 steht. PromptQuorum konnte nicht klären, was aktuell gilt.",
          "Ein Netzwerkzugang braucht einen Schlüssel und überträgt Schlüssel und Chat unverschlüsselt über HTTP; die [Heimserver-Anleitung](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) rät deshalb zu einem vertrauenswürdigen privaten Netz oder einem VPN."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "Was ist Vortelio?",
        "content": [
          "**Vortelio ist ein einzelnes, in Go geschriebenes Programm, das lokale Modelle über Kommandozeile, Browser-Oberfläche und API herunterlädt und ausführt.** Das [README](https://github.com/metiutek/Vortelio) nennt Sprachmodelle über llama.cpp im GGUF-Format, Bilderzeugung mit Stable Diffusion und FLUX, Spracherkennung mit Whisper, Sprachausgabe, Video- und 3D-Werkzeuge sowie einen Agenten-Runner auf Basis von CrewAI.",
          "Es stellt zu OpenAI und Ollama kompatible Endpunkte auf Port 11500 bereit, sodass Clients für diese APIs darauf zeigen können. Das Projekt wird von einem unabhängigen Entwickler im [Repository](https://github.com/metiutek/Vortelio) gepflegt, und die [Website](https://vortelio.netlify.app/) ist dort als Homepage verlinkt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Vortelio lässt sich kostenlos für Mac, Windows und Linux herunterladen; das Repository nennt keine App für iPhone oder Android.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Release-Dateien",
            "Bezug": "[Release 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11): ausführbare Dateien für Windows, macOS und Linux sowie Prüfsummen"
          },
          {
            "Option": "Installation mit uv",
            "Bezug": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "Option": "Start",
            "Bezug": "`vortelio gui` für die Browser-Oberfläche"
          },
          {
            "Option": "Preis",
            "Bezug": "Laut README kostenlos; siehe Preishinweis unten"
          },
          {
            "Option": "Website",
            "Bezug": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "Option": "Hinweise zur Signierung",
            "Bezug": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio), Apache-2.0"
          }
        ],
        "note": "Version 0.4.11, veröffentlicht am 22. Dezember 2026. Die Preisseite der Website nennt noch Guthabenpakete in Euro, aber README und Changelog zu 0.4.11 sagen, Bezahltarif und Konto seien entfernt worden."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projektdokumentation",
        "content": [
          "**Jeder Punkt stammt aus README oder Dokumentation; nichts wurde getestet.**"
        ],
        "items": [
          "**Sprachmodelle.** GGUF-Modelle laden und ausführen mit einem Befehl wie `vortelio pull llm/qwen3.5:4b`, über llama.cpp.",
          "**Bilder, Sprache und Video.** Bilderzeugung mit Stable Diffusion und FLUX, Transkription mit Whisper, Sprachausgabe mit Kokoro und Bark sowie Video- und 3D-Werkzeuge, die eine leistungsfähige GPU brauchen.",
          "**API.** OpenAI-kompatible Endpunkte unter `/v1` und Ollama-kompatible Endpunkte auf Port 11500, darunter Chat, Embeddings sowie Bild- und Transkriptionsrouten.",
          "**Agenten und Code.** Laut README ein Orchestrator auf Basis von CrewAI und der Befehl `vortelio code`.",
          "**Heimserver.** `vortelio serve --remote` gibt installierte Chatmodelle mit einem erzeugten Schlüssel im lokalen Netz frei, wie in der LAN-Anleitung beschrieben."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut README hat Vortelio keine Telemetrie und kein Konto, speichert den Chatverlauf im lokalen Speicher des Browsers und sendet nichts nach außen, solange Sie keinen Cloud-Anbieter aktivieren.** Die [Heimserver-Anleitung](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) ergänzt, dass der Netzwerkzugang einen Schlüssel braucht und unverschlüsselt über HTTP läuft.",
          "Auf der Website und im Repository wurden weder Datenschutzerklärung noch Impressum oder Firmenname gefunden, und der Sicherheitskontakt ist ein GitHub-Benutzername; PromptQuorum setzt daher keine Länderflagge."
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
          "**Aktuelle Preise und Kontostatus.** Die Preisseite der Website nennt Guthabenpakete in Euro und eine Anmeldung, während README und Changelog zu 0.4.11 sagen, sie seien entfernt worden.",
          "**Lizenz auf der Website.** Der Seitenfuß nennt AGPL-3.0, die LICENSE-Datei im Repository Apache-2.0.",
          "**Paketlisten.** Die PyPI-Seite zeigt eine Versionsnummer, die nicht zu Release 0.4.11 passt; PromptQuorum stützt sich daher nur auf GitHub-Releases.",
          "**Tempo und Qualität.** Das Projekt veröffentlicht keine Benchmarks, die PromptQuorum prüfen konnte, und es wurden keine durchgeführt.",
          "**Signierung unter Windows.** SIGNING.md beschreibt die Datei als unsigniert; PromptQuorum hat nicht geprüft, ob spätere Builds signiert sind."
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
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kommandozeilen-Runner und API-Server; Vortelio ergänzt laut eigenem README Bild-, Sprach-, Video- und 3D-Werkzeuge"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / proprietär",
            "Wichtigster Unterschied": "Desktop-App mit Modellbrowser; Quellcode geschlossen, Vortelio ist quelloffen"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0-Variante",
            "Wichtigster Unterschied": "Quelloffene Chat-App für lokale Modelle mit eigenem Modell-Hub"
          }
        ],
        "note": "Prüfen Sie Preis und Lizenz auf der Seite der jeweiligen App; keine wurde im direkten Vergleich mit Vortelio getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft Vortelio auf einem Rechner ohne GPU?",
            "a": "Laut Dokumentation laufen Sprach- und Spracherkennungsmodelle auf der CPU, aber langsamer; Bild-, Video- und 3D-Erzeugung brauchen eine GPU."
          },
          {
            "q": "Ist die Windows-Version sicher, wenn Windows sie blockiert?",
            "a": "Das kann PromptQuorum nicht beurteilen. Laut SIGNING.md ist die Datei unsigniert und kann von Smart App Control oder SmartScreen blockiert werden; prüfen Sie die SHA256-Prüfsummen auf der Release-Seite, bevor Sie entscheiden."
          },
          {
            "q": "Kann ich meinen vorhandenen Ollama- oder OpenAI-Client nutzen?",
            "a": "Laut README ja: Richten Sie den Client auf den lokalen Server auf Port 11500, mit dem OpenAI-kompatiblen Pfad `/v1` oder den Ollama-kompatiblen Endpunkten."
          },
          {
            "q": "Ist Vortelio kostenlos?",
            "a": "Laut README gibt es keinen Bezahltarif. Die Preisseite der Website zeigt noch Guthabenpakete; prüfen Sie daher zuerst das Changelog im Repository."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Vortelio lohnt den Blick, wenn Sie mit dem Terminal vertraut sind und ein quelloffenes Programm für Sprach-, Bild- und Sprachmodelle mit einer zu Ollama und OpenAI kompatiblen API suchen. Rechnen Sie mit einer unsignierten Windows-Datei, einem Setup über uv und einer Website, die dem Repository hinterherhinkt. PromptQuorum hat Tempo, Qualität und Installation nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Vortelio-Website](https://vortelio.netlify.app/) — Produktbeschreibung und Preisseite, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/metiutek/Vortelio) — Installation, Funktionen, FAQ und Lizenz, gelesen am 25. Dezember 2026.",
          "[Release 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — Veröffentlichungsdatum und Dateien, gelesen am 25. Dezember 2026.",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — Signierstatus unter Windows, gelesen am 25. Dezember 2026.",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — Entfernung von Konto und Tarifen in 0.4.11, gelesen am 25. Dezember 2026.",
          "[Heimserver-Anleitung](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — Netzwerkzugang, Schlüssel und HTTP-Hinweis, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Ollama Review](/de/power-local-llm/ollama-review) — ein Kommandozeilen-Runner und API-Server für lokale Modelle.",
          "[LM Studio Review](/de/power-local-llm/lm-studio-review) — eine Desktop-App mit Modellbrowser.",
          "[Jan Review](/de/power-local-llm/jan-review) — eine quelloffene Chat-App für lokale Modelle.",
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio : binaire Windows non signé, installation uv",
    "seoTitle": "Vortelio : binaire Windows non signé, installation uv",
    "intro": "[Vortelio](https://vortelio.netlify.app/) est une plateforme d’IA locale open source qui exécute des modèles de langage, d’image, de voix et de vidéo depuis un seul programme Go, avec un terminal, une interface web et une API compatible Ollama et OpenAI. Elle est sous licence Apache-2.0 et disponible pour Mac, Windows et Linux. Cette fiche s’appuie sur le site, le README, les notes de version et les documents de sécurité, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Vortelio.",
    "metaDescription": "Vortelio : IA locale open source pour Mac, Windows et Linux avec LLM, images et voix. Le binaire Windows n’est pas signé, l’installation passe par uv.",
    "twitterDescription": "Vortelio : IA locale open source avec LLM, images et voix. Le binaire Windows n’est pas signé et l’installation du README passe par uv.",
    "audience": "Utilisateurs techniques qui comparent des environnements d’IA locale et veulent connaître les vraies étapes d’installation, l’état de la signature et ce que le projet dit des données et des comptes.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio avis",
    "targetKeywords": [
      "vortelio avis",
      "vortelio ia locale",
      "vortelio alternative ollama",
      "vortelio windows non signé",
      "vortelio installation uv",
      "plateforme ia locale images whisper llm",
      "vortelio api port 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelio est un programme open source qui exécute des modèles locaux de langage, d’image, de voix et de vidéo et fournit une API compatible Ollama et OpenAI.** **Selon SIGNING.md, l’exécutable Windows n’est pas signé, si bien que Smart App Control ou SmartScreen peut le bloquer, et l’installation du README commence par uv.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Vortelio exige-t-il un compte ou Internet ?",
        "answer": "Selon le README, non : il indique qu’il n’y a ni offre payante, ni télémétrie, ni compte, et que rien ne quitte la machine tant que vous n’activez pas un fournisseur cloud. Les modèles se téléchargent une fois, et le README décrit la copie du dossier de données vers une machine hors ligne.",
        "bullets": [
          "Apache-2.0, pour Mac, Windows et Linux.",
          "L’exécutable Windows n’est pas signé et peut être bloqué par Windows.",
          "Le site affiche encore connexion et packs de crédits, que le dépôt dit avoir supprimés."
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
        "label": "Avant d’installer Vortelio",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Vortelio ?",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelio est un programme open source, gratuit selon son README, qui exécute des modèles de langage, d’image, de voix et de vidéo sur votre ordinateur et expose une API utilisable par les clients Ollama et OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis le terminal ou un fichier de version, téléchargez un modèle avec une commande, puis discutez dans une fenêtre de navigateur ou via l’API sur le port 11500."
          }
        ],
        "items": [
          "Maintenance : la version 0.4.11 a été publiée le 22 décembre 2026, donc aucun avertissement de projet abandonné ne s’applique.",
          "Licence : Apache-2.0, d’après le fichier LICENSE du dépôt.",
          "Prix : le README indique qu’il n’y a pas d’offre payante ; la page de tarifs du site liste encore des packs de crédits en euros.",
          "Éditeur : un développeur indépendant, décrit dans le README comme basé en Italie ; aucune société, politique de confidentialité ni mentions légales n’ont été trouvées, donc aucun drapeau de siège n’est affiché."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le README, les notes de version et la documentation, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Vortelio."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Vortelio",
        "content": "**Attendez-vous à une installation d’abord en terminal, à un fichier Windows non signé et à un site qui contredit le dépôt.**",
        "items": [
          "Le [README](https://github.com/metiutek/Vortelio) installe d’abord [uv](https://docs.astral.sh/uv/), puis Vortelio depuis le dépôt GitHub avec `uv tool install` ; `vortelio gui` ouvre l’interface web. La documentation indique Python 3.10 ou plus récent pour les installations avec pip et uv.",
          "La version 0.4.11 propose des exécutables simples pour Windows (environ 15,6 Mo), macOS et Linux, plus un fichier de sommes de contrôle, mais aucun installateur. Selon [SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md), le binaire Windows n’est pas signé, si bien que Smart App Control ou SmartScreen peut le bloquer avec l’erreur WinError 4551 ; une signature via SignPath est prévue.",
          "Un GPU est facultatif : d’après la documentation, les modèles de langage et de voix tournent sur le processeur, tandis que la génération d’images, de vidéo et de 3D exige NVIDIA CUDA, AMD ROCm ou Apple Metal, et la vidéo recommande 8 Go de VRAM ou plus.",
          "Le [site](https://vortelio.netlify.app/) décrit encore connexion, packs de crédits et, en pied de page, la licence AGPL-3.0, alors que le [journal des modifications](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) de la 0.4.11 dit que le compte, les offres et le proxy cloud ont été retirés et que le dépôt est sous Apache-2.0. PromptQuorum n’a pas pu déterminer ce qui est à jour.",
          "Un accès réseau exige une clé et transmet clé et conversation en HTTP non chiffré ; le [guide du serveur domestique](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) recommande donc un réseau privé de confiance ou un VPN."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a rien testé de tout cela."
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "Qu’est-ce que Vortelio ?",
        "content": [
          "**Vortelio est un programme unique, écrit en Go, qui télécharge et exécute des modèles locaux depuis une ligne de commande, une interface web et une API.** Le [README](https://github.com/metiutek/Vortelio) cite des modèles de langage via llama.cpp au format GGUF, la génération d’images avec Stable Diffusion et FLUX, la reconnaissance vocale avec Whisper, la synthèse vocale, des outils vidéo et 3D, ainsi qu’un exécuteur d’agents basé sur CrewAI.",
          "Il sert des points d’accès compatibles OpenAI et Ollama sur le port 11500, de sorte que les clients écrits pour ces API peuvent s’y connecter. Le projet est maintenu par un développeur indépendant dans le [dépôt](https://github.com/metiutek/Vortelio), qui renvoie vers le [site](https://vortelio.netlify.app/) comme page d’accueil."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Vortelio se télécharge gratuitement pour Mac, Windows et Linux ; le dépôt ne mentionne aucune appli iPhone ou Android.**"
        ],
        "columns": [
          "Option",
          "Accès"
        ],
        "rows": [
          {
            "Option": "Fichiers de version",
            "Accès": "[Version 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) : exécutables pour Windows, macOS et Linux, plus sommes de contrôle"
          },
          {
            "Option": "Installation avec uv",
            "Accès": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "Option": "Lancement",
            "Accès": "`vortelio gui` pour l’interface web"
          },
          {
            "Option": "Prix",
            "Accès": "Gratuit selon le README ; voir la note sur les prix ci-dessous"
          },
          {
            "Option": "Site",
            "Accès": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "Option": "Notes de signature",
            "Accès": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "Option": "Code source",
            "Accès": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio), Apache-2.0"
          }
        ],
        "note": "Version 0.4.11, publiée le 22 décembre 2026. La page de tarifs du site liste encore des packs de crédits en euros, mais le README et le journal de la 0.4.11 disent que l’offre payante et le compte ont été supprimés."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites dans la documentation",
        "content": [
          "**Chaque point vient du README ou de la documentation ; rien n’a été testé.**"
        ],
        "items": [
          "**Modèles de langage.** Télécharger et exécuter des modèles GGUF avec une commande comme `vortelio pull llm/qwen3.5:4b`, via llama.cpp.",
          "**Images, voix et vidéo.** Génération d’images Stable Diffusion et FLUX, transcription Whisper, voix Kokoro et Bark, plus des outils vidéo et 3D qui exigent un GPU capable.",
          "**API.** Points d’accès compatibles OpenAI sous `/v1` et compatibles Ollama sur le port 11500, dont chat, embeddings, images et transcription.",
          "**Agents et code.** Selon le README, un orchestrateur basé sur CrewAI et la commande `vortelio code`.",
          "**Serveur domestique.** `vortelio serve --remote` partage les modèles de chat installés sur un réseau local avec une clé générée, comme décrit dans le guide LAN."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Le README indique que Vortelio n’a ni télémétrie ni compte, garde l’historique des conversations dans le stockage local du navigateur et n’envoie rien tant que vous n’activez pas un fournisseur cloud.** Le [guide du serveur domestique](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) précise que l’accès réseau exige une clé et circule en HTTP non chiffré.",
          "Ni politique de confidentialité, ni mentions légales, ni nom de société n’ont été trouvés sur le site ou dans le dépôt, et le contact sécurité est un nom d’utilisateur GitHub ; PromptQuorum n’affiche donc aucun drapeau de siège."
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
          "**Tarifs et statut du compte actuels.** La page de tarifs du site liste des packs de crédits en euros et une connexion, alors que le README et le journal de la 0.4.11 disent qu’ils ont été supprimés.",
          "**Licence sur le site.** Le pied de page indique AGPL-3.0, le fichier LICENSE du dépôt indique Apache-2.0.",
          "**Fiches de paquets.** La page PyPI affiche un numéro de version qui ne correspond pas à la version 0.4.11 ; PromptQuorum s’appuie donc uniquement sur les versions GitHub.",
          "**Vitesse et qualité.** Le projet ne publie aucun benchmark que PromptQuorum ait pu vérifier, et aucun n’a été réalisé.",
          "**Signature sous Windows.** SIGNING.md décrit le binaire comme non signé ; PromptQuorum n’a pas vérifié si les versions ultérieures sont signées."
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
            "Application": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Exécuteur en ligne de commande et serveur d’API ; Vortelio ajoute des outils d’image, de voix, de vidéo et de 3D, selon son README"
          },
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / propriétaire",
            "Différence principale": "Appli de bureau avec navigateur de modèles ; code fermé, alors que Vortelio est open source"
          },
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / variante d’Apache-2.0",
            "Différence principale": "Appli de chat open source pour modèles locaux, avec son propre hub de modèles"
          }
        ],
        "note": "Vérifiez le prix et la licence sur la page de chaque appli ; aucune n’a été testée face à Vortelio."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Vortelio fonctionne-t-il sur un ordinateur sans GPU ?",
            "a": "Selon la documentation, les modèles de langage et de voix tournent sur le processeur, mais plus lentement ; la génération d’images, de vidéo et de 3D exige un GPU."
          },
          {
            "q": "La version Windows est-elle sûre si Windows la bloque ?",
            "a": "PromptQuorum ne peut pas le dire. Selon SIGNING.md, le binaire n’est pas signé et peut être bloqué par Smart App Control ou SmartScreen ; vérifiez les sommes SHA256 sur la page de la version avant de décider."
          },
          {
            "q": "Puis-je l’utiliser avec mon client Ollama ou OpenAI existant ?",
            "a": "Selon le README, oui : pointez le client vers le serveur local sur le port 11500, avec le chemin compatible OpenAI `/v1` ou les points d’accès compatibles Ollama."
          },
          {
            "q": "Vortelio est-il gratuit ?",
            "a": "Le README indique qu’il n’y a pas d’offre payante. La page de tarifs du site affiche encore des packs de crédits ; consultez d’abord le journal des modifications du dépôt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Vortelio mérite un coup d’œil si le terminal ne vous effraie pas et que vous voulez un seul programme open source pour des modèles de langage, d’image et de voix avec une API compatible Ollama et OpenAI. Attendez-vous à un fichier Windows non signé, à une installation via uv et à un site en retard sur le dépôt. PromptQuorum n’a testé ni la vitesse, ni la qualité, ni l’installation."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Vortelio](https://vortelio.netlify.app/) — description du produit et page de tarifs, lus le 25 décembre 2026.",
          "[README](https://github.com/metiutek/Vortelio) — installation, fonctions, FAQ et licence, lus le 25 décembre 2026.",
          "[Version 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — date et fichiers, lus le 25 décembre 2026.",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — état de la signature Windows, lu le 25 décembre 2026.",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — suppression du compte et des offres en 0.4.11, lu le 25 décembre 2026.",
          "[Guide du serveur domestique](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — accès réseau, clé et note HTTP, lu le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un exécuteur en ligne de commande et serveur d’API pour modèles locaux.",
          "[Avis sur LM Studio](/fr/power-local-llm/lm-studio-review) — une appli de bureau avec navigateur de modèles.",
          "[Avis sur Jan](/fr/power-local-llm/jan-review) — une appli de chat open source pour modèles locaux.",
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio: binario de Windows sin firmar y setup con uv",
    "seoTitle": "Vortelio: binario de Windows sin firmar y setup con uv",
    "intro": "[Vortelio](https://vortelio.netlify.app/) es una plataforma de IA local de código abierto que ejecuta modelos de lenguaje, imagen, voz y vídeo desde un solo programa en Go, con terminal, interfaz en el navegador y una API compatible con Ollama y OpenAI. Tiene licencia Apache-2.0 y está disponible para Mac, Windows y Linux. Esta ficha se basa en el sitio web, el README, las notas de versión y los documentos de seguridad, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Vortelio.",
    "metaDescription": "Vortelio: IA local de código abierto para Mac, Windows y Linux con LLM, imágenes y voz. El binario de Windows no está firmado y la instalación usa uv.",
    "twitterDescription": "Vortelio: IA local de código abierto con LLM, imágenes y voz. El binario de Windows no está firmado y la instalación del README empieza con uv.",
    "audience": "Usuarios técnicos que comparan entornos de IA local y quieren conocer los pasos reales de instalación, el estado de la firma y lo que el proyecto dice sobre datos y cuentas.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio review",
    "targetKeywords": [
      "vortelio review",
      "vortelio ia local",
      "vortelio alternativa a ollama",
      "vortelio windows sin firmar",
      "vortelio instalar uv",
      "plataforma ia local imágenes whisper llm",
      "vortelio api puerto 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelio es un programa de código abierto que ejecuta modelos locales de lenguaje, imagen, voz y vídeo y ofrece una API compatible con Ollama y OpenAI.** **Según SIGNING.md, el ejecutable de Windows no está firmado, por lo que Smart App Control o SmartScreen pueden bloquearlo, y la instalación del README empieza con uv.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vortelio necesita cuenta o internet?",
        "answer": "Según el README, no: indica que no hay plan de pago, telemetría ni cuenta, y que nada sale del equipo salvo que actives un proveedor en la nube. Los modelos se descargan una vez, y el README describe copiar la carpeta de datos a un equipo sin conexión.",
        "bullets": [
          "Apache-2.0, para Mac, Windows y Linux.",
          "El ejecutable de Windows no está firmado y Windows puede bloquearlo.",
          "El sitio web aún muestra inicio de sesión y paquetes de créditos que el repositorio dice haber eliminado."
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
        "label": "Antes de instalar Vortelio",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Vortelio?",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelio es un programa de código abierto, gratuito según su README, que ejecuta modelos de lenguaje, imagen, voz y vídeo en tu propio equipo y expone una API que pueden usar clientes de Ollama y OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Lo instalas desde la terminal o con un archivo de versión, descargas un modelo con un comando y chateas en una ventana del navegador o mediante la API en el puerto 11500."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.4.11 se publicó el 22 de diciembre de 2026, por lo que no hay aviso de proyecto abandonado.",
          "Licencia: Apache-2.0, según el archivo LICENSE del repositorio.",
          "Precio: el README dice que no hay plan de pago; la página de precios del sitio aún lista paquetes de créditos en euros.",
          "Autor: un desarrollador independiente, descrito en el README como radicado en Italia; no se encontró empresa, política de privacidad ni aviso legal, por lo que no se muestra bandera de sede."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, el README, las notas de versión y la documentación, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Vortelio."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Vortelio",
        "content": "**Cuenta con una instalación pensada para la terminal, un archivo de Windows sin firmar y un sitio web que contradice al repositorio.**",
        "items": [
          "El [README](https://github.com/metiutek/Vortelio) instala primero [uv](https://docs.astral.sh/uv/) y después Vortelio desde el repositorio de GitHub con `uv tool install`; `vortelio gui` abre la interfaz del navegador. La documentación indica Python 3.10 o superior para instalar con pip y uv.",
          "La versión 0.4.11 ofrece ejecutables sueltos para Windows (unos 15,6 MB), macOS y Linux, además de un archivo de sumas de verificación, pero ningún instalador. Según [SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md), el binario de Windows no está firmado, por lo que Smart App Control o SmartScreen pueden bloquearlo con el error WinError 4551; la firma mediante SignPath está prevista.",
          "La GPU es opcional: según la documentación, los modelos de lenguaje y voz funcionan en la CPU, mientras que la generación de imagen, vídeo y 3D necesita NVIDIA CUDA, AMD ROCm o Apple Metal, y para vídeo se recomiendan 8 GB de VRAM o más.",
          "El [sitio web](https://vortelio.netlify.app/) aún describe inicio de sesión, paquetes de créditos y, en el pie de página, la licencia AGPL-3.0, mientras que el [registro de cambios](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) de la 0.4.11 dice que se eliminaron la cuenta, los planes y el proxy en la nube y que el repositorio usa Apache-2.0. PromptQuorum no pudo determinar qué está vigente.",
          "El acceso por red exige una clave y envía clave y conversación por HTTP sin cifrar; la [guía del servidor doméstico](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) recomienda usarlo solo en una red privada de confianza o con una VPN."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no probó nada de esto."
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "¿Qué es Vortelio?",
        "content": [
          "**Vortelio es un único programa, escrito en Go, que descarga y ejecuta modelos locales desde la línea de comandos, una interfaz en el navegador y una API.** El [README](https://github.com/metiutek/Vortelio) menciona modelos de lenguaje con llama.cpp en formato GGUF, generación de imágenes con Stable Diffusion y FLUX, voz a texto con Whisper, texto a voz, herramientas de vídeo y 3D, y un ejecutor de agentes basado en CrewAI.",
          "Ofrece puntos de acceso compatibles con OpenAI y Ollama en el puerto 11500, de modo que los clientes escritos para esas API pueden apuntar a él. El proyecto lo mantiene un desarrollador independiente en el [repositorio](https://github.com/metiutek/Vortelio), que enlaza el [sitio web](https://vortelio.netlify.app/) como página principal."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Vortelio se descarga gratis para Mac, Windows y Linux; el repositorio no menciona ninguna app para iPhone ni Android.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Archivos de versión",
            "Cómo obtenerlo": "[Versión 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11): ejecutables para Windows, macOS y Linux, más sumas de verificación"
          },
          {
            "Opción": "Instalación con uv",
            "Cómo obtenerlo": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "Opción": "Inicio",
            "Cómo obtenerlo": "`vortelio gui` para la interfaz del navegador"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis según el README; consulta la nota de precios más abajo"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "Opción": "Notas de firma",
            "Cómo obtenerlo": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio), Apache-2.0"
          }
        ],
        "note": "Versión 0.4.11, publicada el 22 de diciembre de 2026. La página de precios del sitio aún lista paquetes de créditos en euros, pero el README y el registro de cambios de la 0.4.11 dicen que se eliminaron el plan de pago y la cuenta."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según la documentación",
        "content": [
          "**Cada punto procede del README o de la documentación; nada se probó.**"
        ],
        "items": [
          "**Modelos de lenguaje.** Descargar y ejecutar modelos GGUF con un comando como `vortelio pull llm/qwen3.5:4b`, mediante llama.cpp.",
          "**Imagen, voz y vídeo.** Generación de imágenes con Stable Diffusion y FLUX, transcripción con Whisper, voz con Kokoro y Bark, y herramientas de vídeo y 3D que exigen una GPU potente.",
          "**API.** Puntos de acceso compatibles con OpenAI bajo `/v1` y compatibles con Ollama en el puerto 11500, incluidos chat, embeddings, imágenes y transcripción.",
          "**Agentes y código.** Según el README, un orquestador basado en CrewAI y el comando `vortelio code`.",
          "**Servidor doméstico.** `vortelio serve --remote` comparte los modelos de chat instalados en una red local con una clave generada, como describe la guía de LAN."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**El README dice que Vortelio no tiene telemetría ni cuenta, guarda el historial de chat en el almacenamiento local del navegador y no envía nada salvo que actives un proveedor en la nube.** La [guía del servidor doméstico](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) añade que el acceso por red necesita una clave y viaja por HTTP sin cifrar.",
          "No se encontró política de privacidad, aviso legal ni nombre de empresa en el sitio ni en el repositorio, y el contacto de seguridad es un nombre de usuario de GitHub; por eso PromptQuorum no muestra bandera de sede."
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
          "**Precios y estado de la cuenta actuales.** La página de precios del sitio lista paquetes de créditos en euros e inicio de sesión, mientras que el README y el registro de cambios de la 0.4.11 dicen que se eliminaron.",
          "**Licencia en el sitio web.** El pie de página dice AGPL-3.0; el archivo LICENSE del repositorio dice Apache-2.0.",
          "**Fichas de paquetes.** La página de PyPI muestra un número de versión que no coincide con la versión 0.4.11, por lo que PromptQuorum se apoya solo en las versiones de GitHub.",
          "**Velocidad y calidad.** El proyecto no publica benchmarks que PromptQuorum pudiera comprobar, y no se hizo ninguno.",
          "**Firma en Windows.** SIGNING.md describe el binario como sin firmar; PromptQuorum no comprobó si las compilaciones posteriores están firmadas."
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
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Ejecutor de línea de comandos y servidor de API; Vortelio añade herramientas de imagen, voz, vídeo y 3D, según su README"
          },
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / propietario",
            "Diferencia clave": "App de escritorio con explorador de modelos; código cerrado, mientras que Vortelio es de código abierto"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / variante de Apache-2.0",
            "Diferencia clave": "App de chat de código abierto para modelos locales, con su propio hub de modelos"
          }
        ],
        "note": "Consulta el precio y la licencia en la página de cada app; ninguna se probó frente a Vortelio."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona Vortelio en un equipo sin GPU?",
            "a": "Según la documentación, los modelos de lenguaje y voz funcionan en la CPU, aunque más lento; la generación de imagen, vídeo y 3D necesita una GPU."
          },
          {
            "q": "¿Es seguro ejecutar la versión de Windows si Windows la bloquea?",
            "a": "PromptQuorum no puede decirlo. Según SIGNING.md, el binario no está firmado y Smart App Control o SmartScreen pueden bloquearlo; revisa las sumas SHA256 en la página de la versión antes de decidir."
          },
          {
            "q": "¿Puedo usarlo con mi cliente de Ollama u OpenAI actual?",
            "a": "Según el README, sí: apunta el cliente al servidor local en el puerto 11500, con la ruta compatible con OpenAI `/v1` o los puntos de acceso compatibles con Ollama."
          },
          {
            "q": "¿Es gratis Vortelio?",
            "a": "El README dice que no hay plan de pago. La página de precios del sitio aún muestra paquetes de créditos, así que consulta primero el registro de cambios del repositorio."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Vortelio merece una mirada si te manejas con la terminal y quieres un único programa de código abierto para modelos de lenguaje, imagen y voz con una API compatible con Ollama y OpenAI. Cuenta con un archivo de Windows sin firmar, una instalación con uv y un sitio web que no se ha puesto al día con el repositorio. PromptQuorum no probó la velocidad, la calidad ni la instalación."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Vortelio](https://vortelio.netlify.app/) — descripción del producto y página de precios, leídos el 25 de diciembre de 2026.",
          "[README](https://github.com/metiutek/Vortelio) — instalación, funciones, FAQ y licencia, leídos el 25 de diciembre de 2026.",
          "[Versión 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — fecha y archivos, leídos el 25 de diciembre de 2026.",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — estado de la firma en Windows, leído el 25 de diciembre de 2026.",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — eliminación de cuenta y planes en 0.4.11, leído el 25 de diciembre de 2026.",
          "[Guía del servidor doméstico](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — acceso por red, clave y nota sobre HTTP, leída el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un ejecutor de línea de comandos y servidor de API para modelos locales.",
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) — una app de escritorio con explorador de modelos.",
          "[Reseña de Jan](/es/power-local-llm/jan-review) — una app de chat de código abierto para modelos locales.",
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio: binário do Windows sem assinatura e setup com uv",
    "seoTitle": "Vortelio: binário do Windows sem assinatura e setup com uv",
    "intro": "O [Vortelio](https://vortelio.netlify.app/) é uma plataforma de IA local de código aberto que executa modelos de linguagem, imagem, voz e vídeo a partir de um único programa em Go, com terminal, interface no navegador e uma API compatível com Ollama e OpenAI. Tem licença Apache-2.0 e está disponível para Mac, Windows e Linux. Esta ficha se baseia no site, no README, nas notas de versão e nos documentos de segurança, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Vortelio.",
    "metaDescription": "Vortelio: IA local de código aberto para Mac, Windows e Linux com LLMs, imagens e voz. O binário do Windows não é assinado e o setup começa com uv.",
    "twitterDescription": "Vortelio: IA local de código aberto com LLMs, imagens e voz. O binário do Windows não é assinado e o setup do README começa com uv.",
    "audience": "Usuários técnicos que comparam ambientes de IA local e querem saber os passos reais de instalação, o status da assinatura e o que o projeto diz sobre dados e contas.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio review",
    "targetKeywords": [
      "vortelio review",
      "vortelio ia local",
      "vortelio alternativa ao ollama",
      "vortelio windows sem assinatura",
      "vortelio instalar uv",
      "plataforma ia local imagens whisper llm",
      "vortelio api porta 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O Vortelio é um programa de código aberto que executa modelos locais de linguagem, imagem, voz e vídeo e oferece uma API compatível com Ollama e OpenAI.** **Segundo o SIGNING.md, o executável do Windows não é assinado, então o Smart App Control ou o SmartScreen pode bloqueá-lo, e o setup do README começa com o uv.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Vortelio precisa de conta ou de internet?",
        "answer": "Segundo o README, não: ele diz que não há plano pago, telemetria nem conta, e que nada sai da máquina a menos que você ative um provedor na nuvem. Os modelos são baixados uma vez, e o README descreve copiar a pasta de dados para uma máquina offline.",
        "bullets": [
          "Apache-2.0, para Mac, Windows e Linux.",
          "O executável do Windows não é assinado e o Windows pode bloqueá-lo.",
          "O site ainda mostra login e pacotes de créditos que o repositório diz ter removido."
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
        "label": "Antes de instalar o Vortelio",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Vortelio?",
        "anchor": "what-is-vortelio"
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
            "text": "O Vortelio é um programa de código aberto, grátis segundo o README, que executa modelos de linguagem, imagem, voz e vídeo no seu computador e expõe uma API que clientes de Ollama e OpenAI podem usar."
          },
          {
            "type": "plain-terms",
            "text": "Você instala pelo terminal ou por um arquivo de versão, baixa um modelo com um comando e conversa numa janela do navegador ou pela API na porta 11500."
          }
        ],
        "items": [
          "Manutenção: a versão 0.4.11 foi publicada em 22 de dezembro de 2026, então não há aviso de projeto abandonado.",
          "Licença: Apache-2.0, conforme o arquivo LICENSE do repositório.",
          "Preço: o README diz que não há plano pago; a página de preços do site ainda lista pacotes de créditos em euros.",
          "Autor: um desenvolvedor independente, descrito no README como baseado na Itália; não foram encontrados empresa, política de privacidade nem aviso legal, então nenhuma bandeira de sede é exibida."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no README, nas notas de versão e na documentação, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Vortelio."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Vortelio",
        "content": "**Espere um setup que começa no terminal, um arquivo do Windows sem assinatura e um site que contradiz o repositório.**",
        "items": [
          "O [README](https://github.com/metiutek/Vortelio) instala primeiro o [uv](https://docs.astral.sh/uv/) e depois o Vortelio a partir do repositório do GitHub com `uv tool install`; `vortelio gui` abre a interface no navegador. A documentação cita Python 3.10 ou superior para instalações com pip e uv.",
          "A versão 0.4.11 traz executáveis simples para Windows (cerca de 15,6 MB), macOS e Linux, além de um arquivo de somas de verificação, mas nenhum instalador. Segundo o [SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md), o binário do Windows não é assinado, então o Smart App Control ou o SmartScreen pode bloqueá-lo com o erro WinError 4551; a assinatura via SignPath está planejada.",
          "A GPU é opcional: segundo a documentação, os modelos de linguagem e de voz rodam na CPU, enquanto a geração de imagem, vídeo e 3D exige NVIDIA CUDA, AMD ROCm ou Apple Metal, e para vídeo se recomendam 8 GB de VRAM ou mais.",
          "O [site](https://vortelio.netlify.app/) ainda descreve login, pacotes de créditos e, no rodapé, a licença AGPL-3.0, enquanto o [changelog](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) da 0.4.11 diz que conta, planos e proxy de nuvem foram removidos e que o repositório usa Apache-2.0. A PromptQuorum não conseguiu determinar o que está atual.",
          "O acesso pela rede exige uma chave e envia chave e conversa por HTTP sem criptografia; o [guia do servidor doméstico](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) recomenda usá-lo só em uma rede privada confiável ou com VPN."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não testou nada disso."
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "O que é o Vortelio?",
        "content": [
          "**O Vortelio é um único programa, escrito em Go, que baixa e executa modelos locais pela linha de comando, por uma interface no navegador e por uma API.** O [README](https://github.com/metiutek/Vortelio) cita modelos de linguagem via llama.cpp no formato GGUF, geração de imagens com Stable Diffusion e FLUX, fala para texto com Whisper, texto para fala, ferramentas de vídeo e 3D e um executor de agentes baseado em CrewAI.",
          "Ele oferece endpoints compatíveis com OpenAI e Ollama na porta 11500, de modo que clientes escritos para essas APIs podem apontar para ele. O projeto é mantido por um desenvolvedor independente no [repositório](https://github.com/metiutek/Vortelio), que liga ao [site](https://vortelio.netlify.app/) como página inicial."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Vortelio pode ser baixado de graça para Mac, Windows e Linux; o repositório não cita app para iPhone nem Android.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Arquivos de versão",
            "Como obter": "[Versão 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11): executáveis para Windows, macOS e Linux, mais somas de verificação"
          },
          {
            "Opção": "Instalação com uv",
            "Como obter": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "Opção": "Início",
            "Como obter": "`vortelio gui` para a interface no navegador"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis segundo o README; veja a nota de preço abaixo"
          },
          {
            "Opção": "Site",
            "Como obter": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "Opção": "Notas de assinatura",
            "Como obter": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio), Apache-2.0"
          }
        ],
        "note": "Versão 0.4.11, publicada em 22 de dezembro de 2026. A página de preços do site ainda lista pacotes de créditos em euros, mas o README e o changelog da 0.4.11 dizem que o plano pago e a conta foram removidos."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo a documentação",
        "content": [
          "**Cada ponto vem do README ou da documentação; nada foi testado.**"
        ],
        "items": [
          "**Modelos de linguagem.** Baixar e executar modelos GGUF com um comando como `vortelio pull llm/qwen3.5:4b`, via llama.cpp.",
          "**Imagem, voz e vídeo.** Geração de imagens com Stable Diffusion e FLUX, transcrição com Whisper, voz com Kokoro e Bark e ferramentas de vídeo e 3D que exigem uma GPU potente.",
          "**API.** Endpoints compatíveis com OpenAI em `/v1` e compatíveis com Ollama na porta 11500, incluindo chat, embeddings, imagens e transcrição.",
          "**Agentes e código.** Segundo o README, um orquestrador baseado em CrewAI e o comando `vortelio code`.",
          "**Servidor doméstico.** `vortelio serve --remote` compartilha os modelos de chat instalados numa rede local com uma chave gerada, como descreve o guia de LAN."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**O README diz que o Vortelio não tem telemetria nem conta, guarda o histórico de conversas no armazenamento local do navegador e não envia nada a menos que você ative um provedor na nuvem.** O [guia do servidor doméstico](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) acrescenta que o acesso pela rede exige uma chave e trafega por HTTP sem criptografia.",
          "Não foram encontrados política de privacidade, aviso legal nem nome de empresa no site ou no repositório, e o contato de segurança é um nome de usuário do GitHub; por isso a PromptQuorum não exibe bandeira de sede."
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
          "**Preços e status da conta atuais.** A página de preços do site lista pacotes de créditos em euros e login, enquanto o README e o changelog da 0.4.11 dizem que foram removidos.",
          "**Licença no site.** O rodapé diz AGPL-3.0; o arquivo LICENSE do repositório diz Apache-2.0.",
          "**Listagens de pacotes.** A página do PyPI mostra um número de versão que não corresponde à versão 0.4.11, então a PromptQuorum se apoia apenas nas versões do GitHub.",
          "**Velocidade e qualidade.** O projeto não publica benchmarks que a PromptQuorum pudesse conferir, e nenhum foi feito.",
          "**Assinatura no Windows.** O SIGNING.md descreve o binário como não assinado; a PromptQuorum não verificou se builds posteriores são assinados."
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
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Executor de linha de comando e servidor de API; o Vortelio acrescenta ferramentas de imagem, voz, vídeo e 3D, segundo o README dele"
          },
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / proprietário",
            "Principal diferença": "App de desktop com navegador de modelos; código fechado, enquanto o Vortelio é de código aberto"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / variante da Apache-2.0",
            "Principal diferença": "App de chat de código aberto para modelos locais, com hub de modelos próprio"
          }
        ],
        "note": "Confira o preço e a licença na página de cada app; nenhum foi testado em comparação com o Vortelio."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Vortelio roda em um computador sem GPU?",
            "a": "Segundo a documentação, os modelos de linguagem e de voz rodam na CPU, porém mais devagar; a geração de imagem, vídeo e 3D exige uma GPU."
          },
          {
            "q": "A versão do Windows é segura se o Windows a bloqueia?",
            "a": "A PromptQuorum não consegue dizer. Segundo o SIGNING.md, o binário não é assinado e pode ser bloqueado pelo Smart App Control ou SmartScreen; confira as somas SHA256 na página da versão antes de decidir."
          },
          {
            "q": "Posso usar com meu cliente Ollama ou OpenAI atual?",
            "a": "Segundo o README, sim: aponte o cliente para o servidor local na porta 11500, com o caminho compatível com OpenAI `/v1` ou os endpoints compatíveis com Ollama."
          },
          {
            "q": "O Vortelio é grátis?",
            "a": "O README diz que não há plano pago. A página de preços do site ainda mostra pacotes de créditos, então consulte primeiro o changelog do repositório."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Vortelio vale uma olhada se você se sente à vontade no terminal e quer um único programa de código aberto para modelos de linguagem, imagem e voz com uma API compatível com Ollama e OpenAI. Espere um arquivo do Windows sem assinatura, um setup com uv e um site que não acompanhou o repositório. A PromptQuorum não testou velocidade, qualidade nem a instalação."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Vortelio](https://vortelio.netlify.app/) — descrição do produto e página de preços, lidos em 25 de dezembro de 2026.",
          "[README](https://github.com/metiutek/Vortelio) — instalação, recursos, FAQ e licença, lidos em 25 de dezembro de 2026.",
          "[Versão 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — data e arquivos, lidos em 25 de dezembro de 2026.",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — status da assinatura no Windows, lido em 25 de dezembro de 2026.",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — remoção de conta e planos na 0.4.11, lido em 25 de dezembro de 2026.",
          "[Guia do servidor doméstico](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — acesso pela rede, chave e nota sobre HTTP, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um executor de linha de comando e servidor de API para modelos locais.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — um app de desktop com navegador de modelos.",
          "[Análise do Jan](/pt/power-local-llm/jan-review) — um app de chat de código aberto para modelos locais.",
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio：Windows版は未署名、導入はuvから",
    "seoTitle": "Vortelio：Windows版は未署名、導入はuvから",
    "intro": "[Vortelio](https://vortelio.netlify.app/)は、言語・画像・音声・動画のモデルを1つのGo製プログラムで動かすオープンソースのローカルAI基盤で、ターミナル、ブラウザ画面、OllamaとOpenAI互換のAPIを備えます。ライセンスはApache-2.0で、Mac、Windows、Linuxに対応します。本記事は2026年12月25日に確認した公式サイト、README、リリースノート、セキュリティ文書に基づいており、PromptQuorumはVortelioをインストールも検証もしていません。",
    "metaDescription": "Vortelioは言語・画像・音声を動かすオープンソースのローカルAI。Mac・Windows・Linux対応。Windows版は未署名で導入はuvから始まります。",
    "twitterDescription": "Vortelio解説：言語・画像・音声を動かすオープンソースのローカルAI。Windows版は未署名で、READMEの導入はuvから始まります。",
    "audience": "ローカルAIの実行環境を比べる技術者向け。実際の導入手順、署名の状況、データとアカウントに関するプロジェクトの説明を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio レビュー",
    "targetKeywords": [
      "vortelio 解説",
      "vortelio ローカルAI",
      "vortelio ollama 代替",
      "vortelio windows 未署名",
      "vortelio uv インストール",
      "ローカルAI 画像 whisper llm",
      "vortelio api ポート11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelioは、ローカルの言語・画像・音声・動画モデルを動かし、OllamaとOpenAI互換のAPIを提供するオープンソースのプログラムです。** **SIGNING.mdによるとWindowsの実行ファイルは未署名のため、Smart App ControlやSmartScreenにブロックされる場合があり、READMEの導入手順はuvのインストールから始まります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Vortelioにアカウントやインターネットは必要ですか？",
        "answer": "READMEによると不要です。有料プラン、テレメトリー、アカウントはなく、クラウドのプロバイダーを有効にしない限り、データはマシンの外に出ないとしています。モデルは一度ダウンロードするだけで、READMEにはデータフォルダをオフラインのマシンへコピーする方法も書かれています。",
        "bullets": [
          "Apache-2.0。Mac、Windows、Linux対応。",
          "Windowsの実行ファイルは未署名で、Windowsにブロックされることがあります。",
          "公式サイトにはログインとクレジットパックが残っていますが、リポジトリでは削除されたとされています。"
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
        "label": "Vortelioを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Vortelioとは",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelioは、言語・画像・音声・動画のモデルを自分のパソコンで動かし、OllamaやOpenAIのクライアントから使えるAPIを公開する、READMEによると無料のオープンソースプログラムです。"
          },
          {
            "type": "plain-terms",
            "text": "ターミナルまたはリリースファイルから導入し、コマンド1つでモデルを取得して、ブラウザ画面かポート11500のAPIで会話します。"
          }
        ],
        "items": [
          "保守状況：バージョン0.4.11が2026年12月22日に公開されており、更新停止の警告は該当しません。",
          "ライセンス：リポジトリのLICENSEファイルによるとApache-2.0です。",
          "価格：READMEには有料プランなしとありますが、公式サイトの料金ページにはユーロ建てのクレジットパックが残っています。",
          "開発者：READMEでイタリア在住とされる個人開発者。会社、プライバシーポリシー、特定商取引法に基づく表記に相当するページは見つからず、本社の国旗は表示していません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式サイト、README、リリースノート、ドキュメントに基づきます。PromptQuorumはVortelioをインストール・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vortelioを導入する前に",
        "content": "**ターミナル中心の導入、未署名のWindowsファイル、リポジトリと食い違う公式サイトを想定してください。**",
        "items": [
          "[README](https://github.com/metiutek/Vortelio)では、まず[uv](https://docs.astral.sh/uv/)をインストールし、次に`uv tool install`でGitHubリポジトリからVortelioを入れます。`vortelio gui`でブラウザ画面が開きます。pipやuvでの導入にはPython 3.10以降が必要とドキュメントにあります。",
          "リリース0.4.11には、Windows（約15.6MB）、macOS、Linux向けの単体実行ファイルとチェックサムのファイルがありますが、セットアップ用のインストーラーはありません。[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)によるとWindows版は未署名で、Smart App ControlやSmartScreenがWinError 4551でブロックすることがあり、SignPathによる署名は計画段階です。",
          "GPUは必須ではありません。ドキュメントによると言語モデルと音声モデルはCPUでも動きますが、画像・動画・3D生成にはNVIDIA CUDA、AMD ROCm、Apple Metalが必要で、動画にはVRAM 8GB以上が推奨されています。",
          "[公式サイト](https://vortelio.netlify.app/)にはログイン、クレジットパック、フッターのAGPL-3.0表記が残っていますが、0.4.11の[変更履歴](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md)はアカウント、プラン、クラウドプロキシを削除したと述べ、リポジトリはApache-2.0です。どちらが最新かをPromptQuorumは確認できませんでした。",
          "ネットワーク接続にはキーが必要で、キーと会話は暗号化されないHTTPで送られます。[ホームサーバーのガイド](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md)は、信頼できるプライベートネットワークかVPNの内側での利用を勧めています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはこれらを検証していません。"
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "Vortelioとは",
        "content": [
          "**Vortelioは、Go言語で書かれた単一のプログラムで、コマンドライン、ブラウザ画面、APIからローカルモデルを取得して実行します。** [README](https://github.com/metiutek/Vortelio)には、llama.cppによるGGUF形式の言語モデル、Stable DiffusionとFLUXによる画像生成、Whisperによる音声認識、音声合成、動画・3Dツール、CrewAIベースのエージェント実行機能が挙げられています。",
          "ポート11500でOpenAI互換とOllama互換のエンドポイントを提供するため、それらのAPI向けのクライアントを接続できます。プロジェクトは個人開発者が[リポジトリ](https://github.com/metiutek/Vortelio)で保守しており、[公式サイト](https://vortelio.netlify.app/)はリポジトリのホームページとして登録されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**VortelioはMac、Windows、Linux向けに無料でダウンロードできます。リポジトリにiPhoneやAndroidのアプリは記載されていません。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "リリースファイル",
            "入手先": "[リリース0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11)：Windows、macOS、Linux用の実行ファイルとチェックサム"
          },
          {
            "項目": "uvで導入",
            "入手先": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "項目": "起動",
            "入手先": "`vortelio gui`でブラウザ画面"
          },
          {
            "項目": "価格",
            "入手先": "READMEでは無料。下の料金に関する注記を参照"
          },
          {
            "項目": "公式サイト",
            "入手先": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "項目": "署名に関する注記",
            "入手先": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio)、Apache-2.0"
          }
        ],
        "note": "バージョン0.4.11、2026年12月22日公開。公式サイトの料金ページにはユーロ建てのクレジットパックが残っていますが、READMEと0.4.11の変更履歴は有料プランとアカウントを削除したとしています。"
      },
      "features": {
        "id": "key-features",
        "title": "公式ドキュメントに記載の機能",
        "content": [
          "**各項目はREADMEまたはドキュメントの記載に基づきます。検証はしていません。**"
        ],
        "items": [
          "**言語モデル。** `vortelio pull llm/qwen3.5:4b`のようなコマンドでGGUFモデルを取得し、llama.cppで実行します。",
          "**画像・音声・動画。** Stable DiffusionとFLUXの画像生成、Whisperの文字起こし、KokoroとBarkの音声合成、高性能なGPUが必要な動画・3Dツール。",
          "**API。** `/v1`以下のOpenAI互換エンドポイントと、ポート11500のOllama互換エンドポイント。チャット、埋め込み、画像、文字起こしを含みます。",
          "**エージェントとコード。** READMEによると、CrewAIベースのオーケストレーターと`vortelio code`コマンドがあります。",
          "**ホームサーバー。** `vortelio serve --remote`で、インストール済みのチャットモデルを生成したキー付きでローカルネットワークに公開します（LANガイドの記載）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**READMEによるとVortelioにはテレメトリーもアカウントもなく、チャット履歴はブラウザのローカルストレージに保存され、クラウドのプロバイダーを有効にしない限り何も外部に送信されません。** [ホームサーバーのガイド](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md)には、ネットワーク接続にはキーが必要で、通信は暗号化されないHTTPだと追記されています。",
          "公式サイトにもリポジトリにも、プライバシーポリシー、事業者情報、会社名は見つからず、セキュリティの連絡先はGitHubのユーザー名です。そのためPromptQuorumは本社の国旗を設定していません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上は開発者の説明です。PromptQuorumはアプリの通信を調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**現在の料金とアカウントの状況。** 公式サイトの料金ページにはユーロ建てのクレジットパックとログインがありますが、READMEと0.4.11の変更履歴は削除されたとしています。",
          "**公式サイトのライセンス表記。** フッターはAGPL-3.0、リポジトリのLICENSEファイルはApache-2.0です。",
          "**パッケージの掲載情報。** PyPIのページに表示されるバージョン番号がリリース0.4.11と一致しないため、PromptQuorumはGitHubのリリースだけを根拠にしています。",
          "**速度と品質。** PromptQuorumが確認できるベンチマークは公開されておらず、計測も行っていません。",
          "**Windowsの署名。** SIGNING.mdは未署名と記しています。以降のビルドが署名済みかは確認していません。"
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
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "コマンドライン実行とAPIサーバー。READMEによるとVortelioは画像・音声・動画・3Dのツールを加える"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / 独自ライセンス",
            "主な違い": "モデルブラウザ付きのデスクトップアプリ。ソース非公開で、Vortelioはオープンソース"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / Apache-2.0系",
            "主な違い": "ローカルモデル向けのオープンソースのチャットアプリで、独自のモデルハブを持つ"
          }
        ],
        "note": "価格とライセンスは各アプリのページで確認してください。Vortelioとの比較検証は行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GPUのないパソコンでもVortelioは動きますか？",
            "a": "ドキュメントによると、言語モデルと音声モデルはCPUで動きますが遅くなります。画像・動画・3Dの生成にはGPUが必要です。"
          },
          {
            "q": "Windowsにブロックされた場合、Windows版は安全ですか？",
            "a": "PromptQuorumには判断できません。SIGNING.mdによると未署名で、Smart App ControlやSmartScreenにブロックされることがあります。判断する前に、リリースページのSHA256チェックサムを確認してください。"
          },
          {
            "q": "既存のOllamaやOpenAIのクライアントで使えますか？",
            "a": "READMEによると使えます。クライアントの接続先をポート11500のローカルサーバーにし、OpenAI互換の`/v1`パスかOllama互換のエンドポイントを指定します。"
          },
          {
            "q": "Vortelioは無料ですか？",
            "a": "READMEには有料プランなしとあります。公式サイトの料金ページにはまだクレジットパックが表示されているため、まずリポジトリの変更履歴を確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "ターミナルに抵抗がなく、OllamaとOpenAI互換のAPIを備えた、言語・画像・音声モデル用のオープンソースのプログラムを1つ探している方は、Vortelioを見る価値があります。未署名のWindowsファイル、uvによる導入、リポジトリに追いついていない公式サイトを想定してください。PromptQuorumは速度、品質、導入手順を検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Vortelioの公式サイト](https://vortelio.netlify.app/) — 製品説明と料金ページ。2026年12月25日に確認。",
          "[README](https://github.com/metiutek/Vortelio) — 導入、機能、FAQ、ライセンス。2026年12月25日に確認。",
          "[リリース0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — 公開日とファイル。2026年12月25日に確認。",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — Windowsの署名状況。2026年12月25日に確認。",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — 0.4.11でのアカウントとプランの削除。2026年12月25日に確認。",
          "[ホームサーバーのガイド](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — ネットワーク接続、キー、HTTPに関する注記。2026年12月25日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaの解説](/ja/power-local-llm/ollama-review) — ローカルモデル用のコマンドライン実行ツールとAPIサーバー。",
          "[LM Studioの解説](/ja/power-local-llm/lm-studio-review) — モデルブラウザ付きのデスクトップアプリ。",
          "[Janの解説](/ja/power-local-llm/jan-review) — ローカルモデル向けのオープンソースのチャットアプリ。",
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio：Windows 版未签名，安装从 uv 开始",
    "seoTitle": "Vortelio：Windows 版未签名，安装从 uv 开始",
    "intro": "[Vortelio](https://vortelio.netlify.app/)是一个开源的本地 AI 平台，用一个 Go 程序运行语言、图像、语音和视频模型，提供终端、浏览器界面以及兼容 Ollama 和 OpenAI 的 API。它采用 Apache-2.0 许可证，支持 Mac、Windows 和 Linux。本文基于 2026 年 12 月 25 日查阅的官网、README、发布说明和安全文档；PromptQuorum 没有安装或测试过 Vortelio。",
    "metaDescription": "Vortelio：开源本地AI，支持Mac、Windows和Linux，可运行大模型、图像和语音。Windows版未签名，安装步骤从uv开始，需要终端操作。",
    "twitterDescription": "Vortelio：开源本地 AI，可运行大模型、图像和语音。Windows 版未签名，README 的安装步骤从 uv 开始。",
    "audience": "正在比较本地 AI 运行环境的技术用户，想了解真实的安装步骤、签名状态，以及项目对数据和账户的说明。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio 评测",
    "targetKeywords": [
      "vortelio 评测",
      "vortelio 本地 AI",
      "vortelio ollama 替代",
      "vortelio windows 未签名",
      "vortelio uv 安装",
      "本地 AI 平台 图像 whisper",
      "vortelio api 端口 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelio 是一个开源程序，可运行本地的语言、图像、语音和视频模型，并提供兼容 Ollama 和 OpenAI 的 API。** **SIGNING.md 称 Windows 可执行文件未签名，因此 Smart App Control 或 SmartScreen 可能拦截它，而 README 的安装步骤从安装 uv 开始。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Vortelio 需要账户或联网吗？",
        "answer": "按 README 的说法不需要：它称没有付费套餐、遥测和账户，除非你启用云服务商，否则数据不会离开本机。模型只需下载一次，README 还介绍了把数据文件夹复制到离线电脑的做法。",
        "bullets": [
          "Apache-2.0，支持 Mac、Windows 和 Linux。",
          "Windows 可执行文件未签名，可能被 Windows 拦截。",
          "官网仍显示登录和额度包，而仓库称这些已被移除。"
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
        "label": "安装 Vortelio 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Vortelio 是什么？",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelio 是一个开源程序（据 README 免费），在你自己的电脑上运行语言、图像、语音和视频模型，并开放一个可供 Ollama 和 OpenAI 客户端使用的 API。"
          },
          {
            "type": "plain-terms",
            "text": "你通过终端或发布文件安装它，用一条命令拉取模型，然后在浏览器窗口或端口 11500 的 API 中对话。"
          }
        ],
        "items": [
          "维护状况：0.4.11 版于 2026 年 12 月 22 日发布，因此不触发停更警告。",
          "许可证：仓库的 LICENSE 文件为 Apache-2.0。",
          "价格：README 称没有付费套餐，但官网定价页仍列出以欧元计价的额度包。",
          "开发者：README 称是一位位于意大利的独立开发者；未找到公司、隐私政策或法律声明，因此不显示总部国旗。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "基于 2026 年 12 月 25 日查阅的官网、README、发布说明和文档。PromptQuorum 没有安装、运行或测量过 Vortelio。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Vortelio 之前",
        "content": "**请预期以终端为主的安装、未签名的 Windows 文件，以及与仓库说法不一致的官网。**",
        "items": [
          "[README](https://github.com/metiutek/Vortelio) 先安装 [uv](https://docs.astral.sh/uv/)，再用 `uv tool install` 从 GitHub 仓库安装 Vortelio；`vortelio gui` 会打开浏览器界面。文档称用 pip 和 uv 安装需要 Python 3.10 或更高版本。",
          "0.4.11 版提供 Windows（约 15.6 MB）、macOS 和 Linux 的单个可执行文件以及校验和文件，但没有安装程序。[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) 称 Windows 文件未签名，Smart App Control 或 SmartScreen 可能以 WinError 4551 拦截它；通过 SignPath 签名仅在计划中。",
          "GPU 不是必需的：文档称语言和语音模型可在 CPU 上运行，而图像、视频和 3D 生成需要 NVIDIA CUDA、AMD ROCm 或 Apple Metal，视频建议 8 GB 或更多显存。",
          "[官网](https://vortelio.netlify.app/)仍描述登录、额度包，页脚还写着 AGPL-3.0，而 0.4.11 的[更新日志](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md)称账户、套餐和云代理已被移除，仓库许可证是 Apache-2.0。PromptQuorum 无法确定哪一方是最新的。",
          "网络访问需要密钥，密钥和对话通过未加密的 HTTP 传输；[家庭服务器指南](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md)建议只在可信的私有网络或 VPN 内使用。"
        ],
        "note": "2026 年 12 月 25 日查阅；PromptQuorum 没有测试其中任何内容。"
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "Vortelio 是什么？",
        "content": [
          "**Vortelio 是一个用 Go 编写的单一程序，可通过命令行、浏览器界面和 API 下载并运行本地模型。** [README](https://github.com/metiutek/Vortelio) 列出了通过 llama.cpp 运行的 GGUF 语言模型、使用 Stable Diffusion 和 FLUX 的图像生成、Whisper 语音识别、语音合成、视频和 3D 工具，以及基于 CrewAI 的智能体运行器。",
          "它在端口 11500 提供兼容 OpenAI 和 Ollama 的接口，因此为这些 API 编写的客户端可以直接连接。项目由一位独立开发者在[仓库](https://github.com/metiutek/Vortelio)中维护，仓库把[官网](https://vortelio.netlify.app/)登记为主页。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Vortelio 可免费下载，支持 Mac、Windows 和 Linux；仓库没有列出 iPhone 或 Android 应用。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
          {
            "项目": "发布文件",
            "获取途径": "[0.4.11 版](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11)：Windows、macOS、Linux 可执行文件及校验和"
          },
          {
            "项目": "用 uv 安装",
            "获取途径": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "项目": "启动",
            "获取途径": "`vortelio gui` 打开浏览器界面"
          },
          {
            "项目": "价格",
            "获取途径": "README 称免费；见下方价格说明"
          },
          {
            "项目": "官网",
            "获取途径": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "项目": "签名说明",
            "获取途径": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "项目": "源代码",
            "获取途径": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio)，Apache-2.0"
          }
        ],
        "note": "版本 0.4.11，2026 年 12 月 22 日发布。官网定价页仍列出以欧元计价的额度包，但 README 和 0.4.11 的更新日志称付费套餐和账户已被移除。"
      },
      "features": {
        "id": "key-features",
        "title": "官方文档列出的功能",
        "content": [
          "**每一项都来自 README 或文档；均未测试。**"
        ],
        "items": [
          "**语言模型。** 用 `vortelio pull llm/qwen3.5:4b` 这样的命令拉取 GGUF 模型，通过 llama.cpp 运行。",
          "**图像、语音和视频。** Stable Diffusion 和 FLUX 图像生成、Whisper 转写、Kokoro 和 Bark 语音合成，以及需要高性能 GPU 的视频和 3D 工具。",
          "**API。** `/v1` 下兼容 OpenAI 的接口，以及端口 11500 上兼容 Ollama 的接口，包括聊天、嵌入、图像和转写路由。",
          "**智能体与代码。** 据 README，有基于 CrewAI 的编排器和 `vortelio code` 命令。",
          "**家庭服务器。** `vortelio serve --remote` 用生成的密钥在局域网中共享已安装的聊天模型，详见局域网指南。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**README 称 Vortelio 没有遥测和账户，聊天记录保存在浏览器本地存储中，除非你启用云服务商，否则不会向外发送任何内容。** [家庭服务器指南](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md)补充说，网络访问需要密钥，且通过未加密的 HTTP 传输。",
          "官网和仓库中都没有找到隐私政策、法律声明或公司名称，安全联系方式只是一个 GitHub 用户名，因此 PromptQuorum 不设置总部国旗。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发者的说法。PromptQuorum 没有检查该应用的网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**当前价格和账户状态。** 官网定价页列出以欧元计价的额度包和登录，而 README 和 0.4.11 的更新日志称它们已被移除。",
          "**官网上的许可证。** 页脚写的是 AGPL-3.0，仓库的 LICENSE 文件是 Apache-2.0。",
          "**软件包页面。** PyPI 页面显示的版本号与 0.4.11 版不一致，因此 PromptQuorum 只依据 GitHub 的发布版本。",
          "**速度与质量。** 项目没有发布 PromptQuorum 能核对的基准测试，也没有做过任何测试。",
          "**Windows 签名。** SIGNING.md 称该文件未签名；PromptQuorum 没有核实之后的构建是否已签名。"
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
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "命令行运行器和 API 服务器；据其 README，Vortelio 增加了图像、语音、视频和 3D 工具"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / 专有",
            "主要区别": "带模型浏览器的桌面应用；闭源，而 Vortelio 开源"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0 变体",
            "主要区别": "面向本地模型的开源聊天应用，带自己的模型库"
          }
        ],
        "note": "请在各应用自己的页面确认价格和许可证；均未与 Vortelio 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "没有 GPU 的电脑能运行 Vortelio 吗？",
            "a": "文档称语言和语音模型可以在 CPU 上运行，但速度较慢；图像、视频和 3D 生成需要 GPU。"
          },
          {
            "q": "Windows 拦截时，Windows 版安全吗？",
            "a": "PromptQuorum 无法判断。SIGNING.md 称该文件未签名，可能被 Smart App Control 或 SmartScreen 拦截；决定之前请先核对发布页上的 SHA256 校验和。"
          },
          {
            "q": "能配合我现有的 Ollama 或 OpenAI 客户端使用吗？",
            "a": "README 称可以：把客户端指向端口 11500 的本地服务器，使用兼容 OpenAI 的 `/v1` 路径或兼容 Ollama 的接口。"
          },
          {
            "q": "Vortelio 免费吗？",
            "a": "README 称没有付费套餐。官网定价页仍显示额度包，因此请先查看仓库的更新日志。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你习惯使用终端，想要一个开源程序同时运行语言、图像和语音模型，并带有兼容 Ollama 和 OpenAI 的 API，Vortelio 值得一看。请预期未签名的 Windows 文件、基于 uv 的安装，以及没有跟上仓库的官网。PromptQuorum 没有测试速度、质量或安装过程。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Vortelio 官网](https://vortelio.netlify.app/) — 产品介绍和定价页，2026 年 12 月 25 日查阅。",
          "[README](https://github.com/metiutek/Vortelio) — 安装、功能、FAQ 和许可证，2026 年 12 月 25 日查阅。",
          "[0.4.11 版](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — 发布日期和文件，2026 年 12 月 25 日查阅。",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — Windows 签名状态，2026 年 12 月 25 日查阅。",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — 0.4.11 中账户和套餐的移除，2026 年 12 月 25 日查阅。",
          "[家庭服务器指南](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — 网络访问、密钥和 HTTP 说明，2026 年 12 月 25 日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 面向本地模型的命令行运行器和 API 服务器。",
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 带模型浏览器的桌面应用。",
          "[Jan 评测](/zh/power-local-llm/jan-review) — 面向本地模型的开源聊天应用。",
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio: ملف ويندوز غير موقّع والتثبيت يبدأ عبر أداة uv",
    "seoTitle": "Vortelio: ملف ويندوز غير موقّع والتثبيت يبدأ عبر أداة uv",
    "intro": "[Vortelio](https://vortelio.netlify.app/) منصة ذكاء اصطناعي محلية مفتوحة المصدر تشغّل نماذج اللغة والصور والصوت والفيديو من برنامج واحد مكتوب بلغة Go، مع سطر أوامر وواجهة في المتصفح وواجهة برمجية متوافقة مع Ollama وOpenAI. رخصتها Apache-2.0 وهي متاحة لأجهزة ماك وويندوز ولينكس. تعتمد هذه المراجعة على الموقع وملف README وملاحظات الإصدار ووثائق الأمان، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum برنامج Vortelio ولم تختبره.",
    "metaDescription": "مراجعة Vortelio: ذكاء اصطناعي محلي مفتوح المصدر لماك وويندوز ولينكس بنماذج لغة وصور وصوت. ملف ويندوز غير موقّع والتثبيت يبدأ بأداة uv.",
    "twitterDescription": "مراجعة Vortelio: ذكاء اصطناعي محلي مفتوح المصدر بنماذج لغة وصور وصوت. ملف ويندوز غير موقّع وخطوات README تبدأ بأداة uv.",
    "audience": "مستخدمون تقنيون يقارنون بيئات الذكاء الاصطناعي المحلي ويريدون معرفة خطوات التثبيت الفعلية وحالة التوقيع وما يقوله المشروع عن البيانات والحسابات.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة vortelio",
    "targetKeywords": [
      "مراجعة vortelio",
      "vortelio ذكاء اصطناعي محلي",
      "vortelio بديل ollama",
      "vortelio ويندوز غير موقع",
      "vortelio تثبيت uv",
      "منصة ذكاء اصطناعي محلي صور whisper",
      "vortelio المنفذ 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelio برنامج مفتوح المصدر يشغّل نماذج لغة وصور وصوت وفيديو محليًا ويوفّر واجهة برمجية متوافقة مع Ollama وOpenAI.** **يذكر ملف SIGNING.md أن ملف ويندوز التنفيذي غير موقّع، لذا قد يحجبه Smart App Control أو SmartScreen، وتبدأ خطوات README بتثبيت أداة uv.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتاج Vortelio إلى حساب أو إنترنت؟",
        "answer": "بحسب README لا: يقول إنه لا توجد خطة مدفوعة ولا قياس عن بُعد ولا حساب، وإن شيئًا لا يغادر الجهاز ما لم تفعّل مزوّدًا سحابيًا. تُنزَّل النماذج مرة واحدة، ويصف README نسخ مجلد البيانات إلى جهاز غير متصل.",
        "bullets": [
          "رخصة Apache-2.0 لأجهزة ماك وويندوز ولينكس.",
          "ملف ويندوز التنفيذي غير موقّع وقد يحجبه ويندوز.",
          "لا يزال الموقع يعرض تسجيل الدخول وحزم الرصيد التي يقول المستودع إنها أُزيلت."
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
        "label": "قبل تثبيت Vortelio",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Vortelio؟",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelio برنامج مفتوح المصدر، مجاني بحسب README، يشغّل نماذج اللغة والصور والصوت والفيديو على جهازك ويتيح واجهة برمجية تستخدمها عملاء Ollama وOpenAI."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته من سطر الأوامر أو من ملف الإصدار، وتنزّل نموذجًا بأمر واحد، ثم تتحدث في نافذة المتصفح أو عبر الواجهة البرمجية على المنفذ 11500."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.4.11 في 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الرخصة: Apache-2.0 بحسب ملف LICENSE في المستودع.",
          "السعر: يقول README إنه لا توجد خطة مدفوعة، بينما لا تزال صفحة الأسعار في الموقع تعرض حزم رصيد باليورو.",
          "المطوّر: مطوّر مستقل يصفه README بأنه مقيم في إيطاليا؛ لم نجد شركة أو سياسة خصوصية أو بيانات قانونية، لذا لا يُعرض علم المقر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "اعتمادًا على الموقع وREADME وملاحظات الإصدار والوثائق، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum برنامج Vortelio ولم تشغّله ولم تقِسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Vortelio",
        "content": "**توقّع تثبيتًا يبدأ من سطر الأوامر وملف ويندوز غير موقّع وموقعًا يخالف المستودع.**",
        "items": [
          "يثبّت [README](https://github.com/metiutek/Vortelio) أداة [uv](https://docs.astral.sh/uv/) أولًا ثم Vortelio من مستودع GitHub بالأمر `uv tool install`؛ ويفتح `vortelio gui` الواجهة في المتصفح. تذكر الوثائق Python 3.10 أو أحدث للتثبيت عبر pip وuv.",
          "يضم الإصدار 0.4.11 ملفات تنفيذية بسيطة لويندوز (نحو 15.6 ميغابايت) وmacOS ولينكس مع ملف مجاميع تحقق، لكن بلا مثبّت. بحسب [SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) ملف ويندوز غير موقّع، فقد يحجبه Smart App Control أو SmartScreen مع الخطأ WinError 4551؛ والتوقيع عبر SignPath مخطَّط فقط.",
          "وحدة معالجة الرسومات اختيارية: تقول الوثائق إن نماذج اللغة والصوت تعمل على المعالج، بينما يحتاج توليد الصور والفيديو والنماذج ثلاثية الأبعاد إلى NVIDIA CUDA أو AMD ROCm أو Apple Metal، ويوصى للفيديو بذاكرة 8 غيغابايت أو أكثر.",
          "لا يزال [الموقع](https://vortelio.netlify.app/) يصف تسجيل الدخول وحزم الرصيد ورخصة AGPL-3.0 في التذييل، بينما يقول [سجل التغييرات](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) للإصدار 0.4.11 إن الحساب والخطط والوسيط السحابي أُزيلت وإن رخصة المستودع Apache-2.0. لم تتمكن PromptQuorum من تحديد أيهما الحالي.",
          "يتطلب الوصول عبر الشبكة مفتاحًا ويرسل المفتاح والمحادثة عبر HTTP دون تشفير؛ لذا ينصح [دليل الخادم المنزلي](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) باستخدامه في شبكة خاصة موثوقة أو خلف VPN."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم تختبر PromptQuorum شيئًا من ذلك."
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "ما هو Vortelio؟",
        "content": [
          "**Vortelio برنامج واحد مكتوب بلغة Go ينزّل النماذج المحلية ويشغّلها من سطر الأوامر وواجهة المتصفح وواجهة برمجية.** يذكر [README](https://github.com/metiutek/Vortelio) نماذج لغة عبر llama.cpp بصيغة GGUF، وتوليد صور بـ Stable Diffusion وFLUX، وتحويل الكلام إلى نص بـ Whisper، وتحويل النص إلى كلام، وأدوات فيديو وثلاثية الأبعاد، ومشغّل وكلاء مبنيًا على CrewAI.",
          "يقدّم نقاط وصول متوافقة مع OpenAI وOllama على المنفذ 11500، فيمكن للعملاء المكتوبين لتلك الواجهات الاتصال به. يصون المشروع مطوّر مستقل في [المستودع](https://github.com/metiutek/Vortelio) الذي يربط [الموقع](https://vortelio.netlify.app/) بوصفه الصفحة الرئيسية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يمكن تنزيل Vortelio مجانًا لأجهزة ماك وويندوز ولينكس؛ ولا يذكر المستودع تطبيقًا لآيفون أو أندرويد.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "ملفات الإصدار",
            "طريقة الحصول": "[الإصدار 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11): ملفات تنفيذية لويندوز وmacOS ولينكس مع مجاميع التحقق"
          },
          {
            "الخيار": "التثبيت عبر uv",
            "طريقة الحصول": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "الخيار": "التشغيل",
            "طريقة الحصول": "`vortelio gui` للواجهة في المتصفح"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني بحسب README؛ انظر ملاحظة السعر أدناه"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "الخيار": "ملاحظات التوقيع",
            "طريقة الحصول": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio)، Apache-2.0"
          }
        ],
        "note": "الإصدار 0.4.11 صدر في 22 ديسمبر 2026. لا تزال صفحة الأسعار في الموقع تعرض حزم رصيد باليورو، لكن README وسجل التغييرات للإصدار 0.4.11 يقولان إن الخطة المدفوعة والحساب أُزيلا."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب توثيق المشروع",
        "content": [
          "**كل نقطة مأخوذة من README أو الوثائق؛ ولم يُختبر شيء منها.**"
        ],
        "items": [
          "**نماذج اللغة.** تنزيل نماذج GGUF وتشغيلها بأمر مثل `vortelio pull llm/qwen3.5:4b` عبر llama.cpp.",
          "**الصور والصوت والفيديو.** توليد صور بـ Stable Diffusion وFLUX، ونسخ صوتي بـ Whisper، وتوليد كلام بـ Kokoro وBark، وأدوات فيديو وثلاثية الأبعاد تتطلب وحدة رسومات قوية.",
          "**الواجهة البرمجية.** نقاط وصول متوافقة مع OpenAI تحت `/v1` ومتوافقة مع Ollama على المنفذ 11500، تشمل المحادثة والتضمين والصور والنسخ الصوتي.",
          "**الوكلاء والشيفرة.** بحسب README منسّق مبني على CrewAI والأمر `vortelio code`.",
          "**الخادم المنزلي.** يشارك `vortelio serve --remote` نماذج المحادثة المثبّتة على الشبكة المحلية بمفتاح مولَّد، كما يصف دليل الشبكة المحلية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**يقول README إن Vortelio بلا قياس عن بُعد وبلا حساب، ويحفظ سجل المحادثة في التخزين المحلي للمتصفح، ولا يرسل شيئًا ما لم تفعّل مزوّدًا سحابيًا.** ويضيف [دليل الخادم المنزلي](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) أن الوصول عبر الشبكة يحتاج مفتاحًا ويمرّ عبر HTTP دون تشفير.",
          "لم نجد سياسة خصوصية أو بيانات قانونية أو اسم شركة في الموقع أو المستودع، وجهة الاتصال الأمنية اسم مستخدم على GitHub؛ لذلك لا تضع PromptQuorum علم مقر."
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
          "**الأسعار وحالة الحساب الحالية.** تعرض صفحة الأسعار في الموقع حزم رصيد باليورو وتسجيل دخول، بينما يقول README وسجل التغييرات للإصدار 0.4.11 إنها أُزيلت.",
          "**الرخصة في الموقع.** يذكر التذييل AGPL-3.0 بينما يذكر ملف LICENSE في المستودع Apache-2.0.",
          "**قوائم الحزم.** تعرض صفحة PyPI رقم إصدار لا يطابق الإصدار 0.4.11، لذا تعتمد PromptQuorum على إصدارات GitHub فقط.",
          "**السرعة والجودة.** لا ينشر المشروع اختبارات أداء تستطيع PromptQuorum التحقق منها، ولم يُجرَ أي قياس.",
          "**التوقيع في ويندوز.** يصف SIGNING.md الملف بأنه غير موقّع؛ ولم تتحقق PromptQuorum مما إذا كانت الإصدارات اللاحقة موقّعة."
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
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "ماك وويندوز ولينكس",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "مشغّل بسطر أوامر وخادم واجهة برمجية؛ ويضيف Vortelio أدوات للصور والصوت والفيديو والنماذج ثلاثية الأبعاد بحسب README الخاص به"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "ماك وويندوز ولينكس",
            "السعر / الرخصة": "مجاني / مملوك",
            "الفرق الرئيسي": "تطبيق سطح مكتب بمتصفح نماذج؛ مغلق المصدر بينما Vortelio مفتوح المصدر"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "ماك وويندوز ولينكس",
            "السعر / الرخصة": "مجاني / صيغة من Apache-2.0",
            "الفرق الرئيسي": "تطبيق محادثة مفتوح المصدر للنماذج المحلية مع مركز نماذج خاص به"
          }
        ],
        "note": "تحقق من السعر والرخصة في صفحة كل تطبيق؛ ولم يُختبر أي منها مقابل Vortelio."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Vortelio على جهاز بلا وحدة رسومات؟",
            "a": "بحسب الوثائق تعمل نماذج اللغة والصوت على المعالج لكن ببطء أكبر؛ أما توليد الصور والفيديو والنماذج ثلاثية الأبعاد فيحتاج إلى وحدة رسومات."
          },
          {
            "q": "هل نسخة ويندوز آمنة إذا حجبها ويندوز؟",
            "a": "لا تستطيع PromptQuorum الجزم. يقول SIGNING.md إن الملف غير موقّع وقد يحجبه Smart App Control أو SmartScreen؛ تحقق من مجاميع SHA256 في صفحة الإصدار قبل أن تقرر."
          },
          {
            "q": "هل أستخدمه مع عميل Ollama أو OpenAI الحالي؟",
            "a": "بحسب README نعم: وجّه العميل إلى الخادم المحلي على المنفذ 11500 مع المسار المتوافق مع OpenAI `/v1` أو نقاط الوصول المتوافقة مع Ollama."
          },
          {
            "q": "هل Vortelio مجاني؟",
            "a": "يقول README إنه لا توجد خطة مدفوعة. ولا تزال صفحة الأسعار في الموقع تعرض حزم رصيد، فراجع سجل التغييرات في المستودع أولًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Vortelio نظرة إن كنت مرتاحًا مع سطر الأوامر وتريد برنامجًا واحدًا مفتوح المصدر لنماذج اللغة والصور والصوت مع واجهة برمجية متوافقة مع Ollama وOpenAI. توقّع ملف ويندوز غير موقّع وتثبيتًا عبر uv وموقعًا لم يلحق بالمستودع. لم تختبر PromptQuorum السرعة ولا الجودة ولا التثبيت."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Vortelio](https://vortelio.netlify.app/) — وصف المنتج وصفحة الأسعار، قُرئا في 25 ديسمبر 2026.",
          "[README](https://github.com/metiutek/Vortelio) — التثبيت والميزات والأسئلة الشائعة والرخصة، قُرئ في 25 ديسمبر 2026.",
          "[الإصدار 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — التاريخ والملفات، قُرئا في 25 ديسمبر 2026.",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — حالة التوقيع في ويندوز، قُرئ في 25 ديسمبر 2026.",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — إزالة الحساب والخطط في 0.4.11، قُرئ في 25 ديسمبر 2026.",
          "[دليل الخادم المنزلي](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — الوصول عبر الشبكة والمفتاح وملاحظة HTTP، قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — مشغّل بسطر أوامر وخادم واجهة برمجية للنماذج المحلية.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق سطح مكتب بمتصفح نماذج.",
          "[مراجعة Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة مفتوح المصدر للنماذج المحلية.",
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
    "theme": "Easiest Desktop Apps",
    "title": "Vortelio: Windows 파일 미서명, uv로 설치 시작",
    "seoTitle": "Vortelio: Windows 파일 미서명, uv로 설치 시작",
    "intro": "[Vortelio](https://vortelio.netlify.app/)는 언어, 이미지, 음성, 영상 모델을 하나의 Go 프로그램으로 실행하는 오픈소스 로컬 AI 플랫폼으로, 터미널, 브라우저 화면, Ollama와 OpenAI 호환 API를 제공합니다. 라이선스는 Apache-2.0이며 Mac, Windows, Linux에서 쓸 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, README, 릴리스 노트, 보안 문서를 바탕으로 하며, PromptQuorum은 Vortelio를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Vortelio 리뷰: Mac, Windows, Linux용 오픈소스 로컬 AI로 LLM, 이미지, 음성을 실행합니다. Windows 파일은 미서명이며 설치는 uv로 시작합니다.",
    "twitterDescription": "Vortelio 리뷰: LLM, 이미지, 음성을 실행하는 오픈소스 로컬 AI. Windows 파일은 미서명이며 README 설치는 uv로 시작합니다.",
    "audience": "로컬 AI 실행 환경을 비교하며 실제 설치 단계, 서명 상태, 데이터와 계정에 대한 프로젝트의 설명을 알고 싶은 기술 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vortelio 리뷰",
    "targetKeywords": [
      "vortelio 리뷰",
      "vortelio 로컬 AI",
      "vortelio ollama 대안",
      "vortelio windows 미서명",
      "vortelio uv 설치",
      "로컬 AI 플랫폼 이미지 whisper llm",
      "vortelio api 포트 11500"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Vortelio는 로컬 언어, 이미지, 음성, 영상 모델을 실행하고 Ollama와 OpenAI 호환 API를 제공하는 오픈소스 프로그램입니다.** **SIGNING.md에 따르면 Windows 실행 파일은 서명되지 않아 Smart App Control이나 SmartScreen이 차단할 수 있으며, README의 설치는 uv 설치로 시작합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Vortelio에 계정이나 인터넷이 필요한가요?",
        "answer": "README에 따르면 필요하지 않습니다. 유료 요금제, 원격 측정, 계정이 없고 클라우드 제공자를 켜지 않는 한 데이터가 기기 밖으로 나가지 않는다고 합니다. 모델은 한 번만 내려받으며, README에는 데이터 폴더를 오프라인 컴퓨터로 복사하는 방법도 설명되어 있습니다.",
        "bullets": [
          "Apache-2.0, Mac, Windows, Linux 지원.",
          "Windows 실행 파일은 서명되지 않아 Windows가 차단할 수 있습니다.",
          "공식 사이트에는 로그인과 크레딧 팩이 남아 있지만 저장소는 이를 삭제했다고 합니다."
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
        "label": "Vortelio 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Vortelio란?",
        "anchor": "what-is-vortelio"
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
            "text": "Vortelio는 언어, 이미지, 음성, 영상 모델을 내 컴퓨터에서 실행하고 Ollama와 OpenAI 클라이언트가 쓸 수 있는 API를 여는 오픈소스 프로그램으로, README에 따르면 무료입니다."
          },
          {
            "type": "plain-terms",
            "text": "터미널이나 릴리스 파일로 설치하고, 명령 하나로 모델을 받은 뒤, 브라우저 창이나 포트 11500의 API로 대화합니다."
          }
        ],
        "items": [
          "유지보수: 0.4.11 버전이 2026년 12월 22일에 공개되어 방치 경고는 해당되지 않습니다.",
          "라이선스: 저장소의 LICENSE 파일 기준 Apache-2.0입니다.",
          "가격: README는 유료 요금제가 없다고 하지만, 공식 사이트 요금 페이지에는 유로 표기의 크레딧 팩이 남아 있습니다.",
          "개발자: README에서 이탈리아에 사는 독립 개발자라고 소개합니다. 회사, 개인정보 처리방침, 사업자 정보를 찾지 못해 본사 국기는 표시하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 공식 사이트, README, 릴리스 노트, 문서를 바탕으로 합니다. PromptQuorum은 Vortelio를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vortelio 설치 전에",
        "content": "**터미널 중심의 설치, 서명되지 않은 Windows 파일, 저장소와 어긋나는 공식 사이트를 예상하세요.**",
        "items": [
          "[README](https://github.com/metiutek/Vortelio)는 먼저 [uv](https://docs.astral.sh/uv/)를 설치한 뒤 `uv tool install`로 GitHub 저장소에서 Vortelio를 설치합니다. `vortelio gui`를 실행하면 브라우저 화면이 열립니다. 문서는 pip와 uv 설치에 Python 3.10 이상이 필요하다고 안내합니다.",
          "릴리스 0.4.11에는 Windows(약 15.6MB), macOS, Linux용 단독 실행 파일과 체크섬 파일이 있지만 설치 프로그램은 없습니다. [SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)에 따르면 Windows 파일은 서명되지 않아 Smart App Control이나 SmartScreen이 WinError 4551로 차단할 수 있으며, SignPath 서명은 계획 단계입니다.",
          "GPU는 선택 사항입니다. 문서에 따르면 언어와 음성 모델은 CPU에서도 실행되지만, 이미지, 영상, 3D 생성에는 NVIDIA CUDA, AMD ROCm, Apple Metal이 필요하고 영상에는 VRAM 8GB 이상이 권장됩니다.",
          "[공식 사이트](https://vortelio.netlify.app/)에는 여전히 로그인, 크레딧 팩, 하단의 AGPL-3.0 표기가 남아 있지만, 0.4.11의 [변경 내역](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md)은 계정, 요금제, 클라우드 프록시가 제거되었고 저장소 라이선스는 Apache-2.0이라고 합니다. 어느 쪽이 최신인지 PromptQuorum은 확인하지 못했습니다.",
          "네트워크 접속에는 키가 필요하며 키와 대화가 암호화되지 않은 HTTP로 전송됩니다. [홈 서버 가이드](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md)는 신뢰할 수 있는 사설 네트워크나 VPN 안에서만 쓰라고 권합니다."
        ],
        "note": "2026년 12월 25일에 확인했으며 PromptQuorum은 이 중 어느 것도 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-vortelio",
        "title": "Vortelio란?",
        "content": [
          "**Vortelio는 Go로 작성된 단일 프로그램으로, 명령줄, 브라우저 화면, API를 통해 로컬 모델을 내려받아 실행합니다.** [README](https://github.com/metiutek/Vortelio)에는 llama.cpp 기반 GGUF 언어 모델, Stable Diffusion과 FLUX 이미지 생성, Whisper 음성 인식, 음성 합성, 영상과 3D 도구, CrewAI 기반 에이전트 실행기가 나와 있습니다.",
          "포트 11500에서 OpenAI 호환과 Ollama 호환 엔드포인트를 제공하므로 해당 API용 클라이언트를 연결할 수 있습니다. 프로젝트는 독립 개발자가 [저장소](https://github.com/metiutek/Vortelio)에서 관리하며, 저장소는 [공식 사이트](https://vortelio.netlify.app/)를 홈페이지로 연결해 두었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Vortelio는 Mac, Windows, Linux용으로 무료로 내려받을 수 있으며, 저장소에는 iPhone이나 Android 앱이 나와 있지 않습니다.**"
        ],
        "columns": [
          "항목",
          "방법"
        ],
        "rows": [
          {
            "항목": "릴리스 파일",
            "방법": "[릴리스 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11): Windows, macOS, Linux용 실행 파일과 체크섬"
          },
          {
            "항목": "uv로 설치",
            "방법": "`uv tool install \"git+https://github.com/metiutek/Vortelio#subdirectory=vortelio-pip\"`"
          },
          {
            "항목": "실행",
            "방법": "`vortelio gui`로 브라우저 화면"
          },
          {
            "항목": "가격",
            "방법": "README 기준 무료. 아래 가격 안내 참고"
          },
          {
            "항목": "공식 사이트",
            "방법": "[vortelio.netlify.app](https://vortelio.netlify.app/)"
          },
          {
            "항목": "서명 관련 안내",
            "방법": "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md)"
          },
          {
            "항목": "소스 코드",
            "방법": "[metiutek/Vortelio](https://github.com/metiutek/Vortelio), Apache-2.0"
          }
        ],
        "note": "버전 0.4.11, 2026년 12월 22일 공개. 공식 사이트 요금 페이지에는 유로 표기의 크레딧 팩이 남아 있지만 README와 0.4.11 변경 내역은 유료 요금제와 계정이 제거되었다고 합니다."
      },
      "features": {
        "id": "key-features",
        "title": "공식 문서에 나온 기능",
        "content": [
          "**각 항목은 README나 문서에서 가져왔으며 직접 테스트하지 않았습니다.**"
        ],
        "items": [
          "**언어 모델.** `vortelio pull llm/qwen3.5:4b` 같은 명령으로 GGUF 모델을 받아 llama.cpp로 실행합니다.",
          "**이미지, 음성, 영상.** Stable Diffusion과 FLUX 이미지 생성, Whisper 받아쓰기, Kokoro와 Bark 음성 합성, 고성능 GPU가 필요한 영상과 3D 도구.",
          "**API.** `/v1` 아래의 OpenAI 호환 엔드포인트와 포트 11500의 Ollama 호환 엔드포인트. 채팅, 임베딩, 이미지, 받아쓰기 경로를 포함합니다.",
          "**에이전트와 코드.** README에 따르면 CrewAI 기반 오케스트레이터와 `vortelio code` 명령이 있습니다.",
          "**홈 서버.** `vortelio serve --remote`는 설치된 채팅 모델을 생성된 키와 함께 로컬 네트워크에 공유합니다(LAN 가이드 설명)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**README에 따르면 Vortelio에는 원격 측정과 계정이 없고, 채팅 기록은 브라우저 로컬 저장소에 보관되며, 클라우드 제공자를 켜지 않는 한 아무것도 외부로 보내지 않습니다.** [홈 서버 가이드](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md)는 네트워크 접속에 키가 필요하고 암호화되지 않은 HTTP로 오간다고 덧붙입니다.",
          "공식 사이트와 저장소에서 개인정보 처리방침, 사업자 정보, 회사 이름을 찾지 못했고 보안 연락처는 GitHub 사용자 이름입니다. 그래서 PromptQuorum은 본사 국기를 설정하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명입니다. PromptQuorum은 앱의 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**현재 가격과 계정 상태.** 공식 사이트 요금 페이지에는 유로 표기의 크레딧 팩과 로그인이 있지만 README와 0.4.11 변경 내역은 이를 제거했다고 합니다.",
          "**사이트의 라이선스 표기.** 하단에는 AGPL-3.0, 저장소의 LICENSE 파일에는 Apache-2.0으로 되어 있습니다.",
          "**패키지 목록.** PyPI 페이지의 버전 번호가 릴리스 0.4.11과 맞지 않아 PromptQuorum은 GitHub 릴리스만 근거로 삼습니다.",
          "**속도와 품질.** PromptQuorum이 확인할 수 있는 벤치마크가 공개되어 있지 않으며 직접 측정하지도 않았습니다.",
          "**Windows 서명.** SIGNING.md는 미서명이라고 적고 있으며, 이후 빌드가 서명되었는지는 확인하지 않았습니다."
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
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "명령줄 실행기와 API 서버. README에 따르면 Vortelio는 이미지, 음성, 영상, 3D 도구를 더함"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "주요 차이": "모델 브라우저가 있는 데스크톱 앱. 소스는 비공개이고 Vortelio는 오픈소스"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0 변형",
            "주요 차이": "로컬 모델용 오픈소스 채팅 앱으로 자체 모델 허브가 있음"
          }
        ],
        "note": "가격과 라이선스는 각 앱의 페이지에서 확인하세요. Vortelio와 직접 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GPU가 없는 컴퓨터에서도 Vortelio가 실행되나요?",
            "a": "문서에 따르면 언어와 음성 모델은 CPU에서 실행되지만 더 느립니다. 이미지, 영상, 3D 생성에는 GPU가 필요합니다."
          },
          {
            "q": "Windows가 차단하면 Windows 버전은 안전한가요?",
            "a": "PromptQuorum은 판단할 수 없습니다. SIGNING.md에 따르면 미서명이어서 Smart App Control이나 SmartScreen이 차단할 수 있으니, 결정하기 전에 릴리스 페이지의 SHA256 체크섬을 확인하세요."
          },
          {
            "q": "기존 Ollama나 OpenAI 클라이언트와 쓸 수 있나요?",
            "a": "README에 따르면 가능합니다. 클라이언트를 포트 11500의 로컬 서버로 향하게 하고 OpenAI 호환 `/v1` 경로나 Ollama 호환 엔드포인트를 쓰면 됩니다."
          },
          {
            "q": "Vortelio는 무료인가요?",
            "a": "README는 유료 요금제가 없다고 합니다. 공식 사이트 요금 페이지에는 아직 크레딧 팩이 보이므로 먼저 저장소의 변경 내역을 확인하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "터미널이 익숙하고 Ollama와 OpenAI 호환 API를 갖춘, 언어, 이미지, 음성 모델용 오픈소스 프로그램 하나를 찾는다면 Vortelio를 살펴볼 만합니다. 서명되지 않은 Windows 파일, uv 기반 설치, 저장소를 따라가지 못한 공식 사이트를 예상하세요. PromptQuorum은 속도, 품질, 설치를 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Vortelio 공식 사이트](https://vortelio.netlify.app/) — 제품 설명과 요금 페이지, 2026년 12월 25일 확인.",
          "[README](https://github.com/metiutek/Vortelio) — 설치, 기능, FAQ, 라이선스, 2026년 12월 25일 확인.",
          "[릴리스 0.4.11](https://github.com/metiutek/Vortelio/releases/tag/v0.4.11) — 공개일과 파일, 2026년 12월 25일 확인.",
          "[SIGNING.md](https://github.com/metiutek/Vortelio/blob/main/SIGNING.md) — Windows 서명 상태, 2026년 12월 25일 확인.",
          "[CHANGELOG.md](https://github.com/metiutek/Vortelio/blob/main/CHANGELOG.md) — 0.4.11의 계정과 요금제 제거, 2026년 12월 25일 확인.",
          "[홈 서버 가이드](https://github.com/metiutek/Vortelio/blob/main/docs/lan.md) — 네트워크 접속, 키, HTTP 안내, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 모델용 명령줄 실행기이자 API 서버.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 브라우저가 있는 데스크톱 앱.",
          "[Jan 리뷰](/ko/power-local-llm/jan-review) — 로컬 모델용 오픈소스 채팅 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
