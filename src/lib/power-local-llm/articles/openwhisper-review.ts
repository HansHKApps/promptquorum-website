// OpenWhisper Review (Knuckles92/OpenWhisper) — slug openwhisper-review
// Sources read 2026-12-25, no hands-on testing: openwhisper.app (home, docs: installation, choosing a model, privacy and offline use), github.com/Knuckles92/OpenWhisper
// (README, LICENSE MIT, CHANGELOG, network-and-privacy doc, GitHub API releases/commits). Release 2.9.27 published 2026-12-23. Free; no prices, so no currency localisation.
// No privacy policy or imprint page on the website (privacy and imprint paths return the home page) -> no HQ flag. Stale warning OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://openwhisper.app/",
    "nugget": {
      "angle": "dictation, file transcription and meeting notes with local engines, plus a paired computer’s engine",
      "fact": "The website describes dictation, audio transcription and meetings with local speech engines and a Remote computer option that uses a paired host’s engine.",
      "sourceUrl": "https://openwhisper.app/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisper Review: Free Dictation and Meeting Notes",
    "seoTitle": "OpenWhisper Review: Free Dictation and Meeting Notes",
    "intro": "[OpenWhisper](https://openwhisper.app/) is a free, MIT-licensed desktop app for dictation, audio-file transcription and meeting notes on Windows, macOS and Linux. This review covers setup, the speech engines, what uses the network and the closest alternatives, based on the website, documentation and [repository](https://github.com/Knuckles92/OpenWhisper).",
    "metaDescription": "OpenWhisper is a free, MIT-licensed app for dictation, file transcription and meeting notes with local speech models. Setup, hardware and alternatives.",
    "twitterDescription": "OpenWhisper review: free, open-source dictation, file transcription and meeting notes with speech models on your own computer.",
    "audience": "People who want free, open-source dictation or meeting notes on Windows, macOS or Linux and want to know which features stay on the computer.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper",
    "targetKeywords": [
      "openwhisper",
      "openwhisper review",
      "openwhisper app",
      "openwhisper dictation",
      "openwhisper offline"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisper is a free, MIT-licensed app that covers dictation, audio-file transcription and meeting notes with speech engines on your own computer, and can borrow the engine of another paired computer.** AI cleanup, meeting insights, actions and cloud engines send text or audio to the service you pick.",
    "quickAnswerTop": {
      "en": {
        "question": "Does OpenWhisper work offline?",
        "answer": "For speech recognition, yes: the [privacy page](https://openwhisper.app/docs/privacy-and-offline/) says local speech recognition keeps your recording on this computer once a model is downloaded. Other features, such as AI cleanup or a cloud engine, use a network unless you point them at a server on your own computer.",
        "bullets": [
          "Free and MIT-licensed, per the website and the repository.",
          "Windows 10/11, macOS (Apple Silicon, macOS 14 or later) and Linux (Debian, Ubuntu, Arch).",
          "Latest release read: 2.9.27, published on 31 December 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install OpenWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenWhisper?",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up OpenWhisper",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features According to the Maker",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Permissions",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisper is a free, MIT-licensed desktop app for dictation, file transcription and meeting notes with local speech models."
          },
          {
            "type": "plain-terms",
            "text": "You press a shortcut, speak, and the text is pasted where your cursor is. You pick the speech engine: a local model, a server you run, or a cloud service."
          }
        ],
        "items": [
          "Release [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases) was published on 31 December 2026, so no stale-project warning applies.",
          "License: [MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE); the website says it is free, and a paid cloud provider bills at its own rates.",
          "Privacy: per its [privacy page](https://openwhisper.app/docs/privacy-and-offline/), no telemetry, analytics or crash reporting; the update check is on by default.",
          "Platforms: Windows 10/11, macOS on Apple Silicon (marked Preview on the website) and Linux on x86_64."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested OpenWhisper. This review rests on the project website, documentation, repository and releases."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenWhisper",
        "content": "**Local speech recognition does not make every feature local; check each feature you turn on.**",
        "items": [
          "Per the [privacy page](https://openwhisper.app/docs/privacy-and-offline/), AI cleanup, Command Mode, meeting AI insights and actions send text to the service you choose, and an API speech engine sends your recording to OpenAI, Google Gemini, Groq, AssemblyAI, Cohere or a server you run.",
          "The same page says the update check is on by default: it asks GitHub for the latest release at launch and every four hours and sends only the app version; you can turn it off in the settings.",
          "According to the [installation guide](https://openwhisper.app/docs/installation/), the Windows installer is unsigned, so SmartScreen may warn you; it tells you to check the SHA-256 hash first. The macOS build is signed and notarized from version 2.9.11 on."
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "What Is OpenWhisper?",
        "content": [
          "**OpenWhisper covers three jobs: dictation into any app, transcription of audio files and recording of meetings with a live transcript.** The website adds walkthroughs, which pair screenshots you mark up with your spoken explanation.",
          "It is not the same project as [OpenWhispr](/power-local-llm/openwhispr-review) or [open-wispr](/power-local-llm/open-wispr-review). The license file names an individual, Knuckles92, as copyright holder, and PromptQuorum found no separate privacy policy or imprint page on the website; the privacy information is in the documentation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download a package from the releases page or run it from source.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows 10/11",
            "How to get it": "OpenWhisper-Setup-2.9.27.exe, or the AllInOne installer, from the [releases page](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Option": "macOS (Apple Silicon, 14+)",
            "How to get it": "OpenWhisper-2.9.27-macos-arm64.dmg from the [releases page](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Option": "Linux (x86_64)",
            "How to get it": ".deb for Debian 12+ and Ubuntu 22.04+, or .pkg.tar.zst for Arch"
          },
          {
            "Option": "Website",
            "How to get it": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "Option": "Documentation",
            "How to get it": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "No separate policy found; see the [privacy page in the docs](https://openwhisper.app/docs/privacy-and-offline/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper), MIT"
          }
        ],
        "note": "The slim installers download the speech model on first use; the all-in-one build adds a 135 MB English model, according to the README. The website labels the macOS build Preview, and Intel Macs run it from source only."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up OpenWhisper",
        "content": [
          "**The order follows the installation guide.**"
        ],
        "numberedItems": [
          "Download the package for your system from the latest release: slim, All-in-one or Client.",
          "Check the file hash against `SHA256SUMS.txt`.",
          "Windows: run the .exe. macOS: drag the app to Applications. Linux: install the .deb or .pkg.tar.zst.",
          "On macOS, allow Microphone, System Audio Recording and Accessibility.",
          "Download a speech model in guided setup or under Models & engines, then press the dictation shortcut."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Windows:** 10 or 11, 64-bit; NVIDIA acceleration is an optional component.",
          "**Mac:** Apple Silicon with macOS 14 or newer.",
          "**Linux:** Debian 12+, Ubuntu 22.04+ or an Arch-based distribution, x86_64.",
          "**GPU:** not required; Parakeet Unified can also use AMD and Intel GPUs through Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Speech engines:** Local Whisper, Parakeet, Qwen3-ASR, Nemotron Streaming and Moonshine, with platform limits per the [model guide](https://openwhisper.app/docs/choosing-a-model/).",
          "**Text cleanup:** a local server such as Ollama or LM Studio keeps the text on your computer.",
          "**Smallest English model:** the All-in-one build includes a 135 MB Parakeet model."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features According to the Maker",
        "content": [
          "**Each point comes from the website and documentation.**"
        ],
        "items": [
          "**Dictation.** Global hotkey, live preview on supported engines and auto-paste into the active app.",
          "**Speech engines.** Local Whisper, Parakeet, Qwen3-ASR, Nemotron and Moonshine on your machine, or a cloud API or a server you run; see the [model guide](https://openwhisper.app/docs/choosing-a-model/).",
          "**Meetings.** Microphone and system audio with a live transcript and optional AI insights; on Linux, system audio is a preview.",
          "**AI cleanup.** Optional text cleanup with a cloud model, a local server such as Ollama or LM Studio, or a coding agent.",
          "**Remote engine.** One computer can use the speech engine of another paired computer over the local network or Tailscale.",
          "**API and MCP.** Off by default; lets an assistant search saved transcripts and meeting notes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Dictate anywhere.** Press the shortcut, speak and let the text paste into the active app.",
          "**Transcribe recordings.** Drop in audio files and export the text.",
          "**Minute a meeting.** Record microphone and system audio and follow the live transcript.",
          "**Use your desktop’s GPU from a laptop.** Pair the two computers and pick Remote computer."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**According to the project, local speech recognition keeps the recording on your computer, and the app has no telemetry, analytics or crash reporting.** The [privacy page](https://openwhisper.app/docs/privacy-and-offline/) lists, feature by feature, what uses a network.",
          "A server on localhost keeps audio on this computer; a server elsewhere on your network counts as remote, and meeting features treat it like a hosted service. Plugins, webhooks and actions send what you configure to the addresses you set."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Dictating another language with the English default.** Switch to a multilingual engine first.",
          "**Assuming local speech means everything is local.** Check Settings, then Home, to see where your words go.",
          "**Expecting auto-paste on every Linux desktop.** X11 and Omarchy are supported; other Wayland desktops paste manually.",
          "**Skipping the checksum on Windows.** The installer is unsigned; verify it before choosing Run anyway."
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
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Dictation-focused app with local Whisper or Parakeet models"
          },
          {
            "App": "[Whispering](/power-local-llm/whispering-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Dictation with local models or a cloud service you choose"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Platforms": "Windows, Mac, Linux, iPhone",
            "Price / license": "Freemium / MIT",
            "Key difference": "Dictation and meeting notes; paid plans add cloud features"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenWhisper free?",
            "a": "Yes, according to the website and the MIT license; if you choose a paid cloud provider, that provider’s own rates apply."
          },
          {
            "q": "Does OpenWhisper run on a Mac?",
            "a": "Yes on Apple Silicon with macOS 14 or later, per the [installation guide](https://openwhisper.app/docs/installation/); the website labels the macOS build a preview, and Intel Macs run it from source."
          },
          {
            "q": "Is OpenWhisper the same as OpenWhispr?",
            "a": "No. OpenWhispr is a separate project with its own website; see the [OpenWhispr review](/power-local-llm/openwhispr-review)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenWhisper suits people who want free, open-source dictation and meeting capture on Windows, macOS or Linux and are willing to check each feature’s network use.",
          "The reservations: the macOS build is marked Preview, the Windows installer is unsigned, and the privacy details come from the maker’s own documentation."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OpenWhisper website](https://openwhisper.app/) — home page, features and downloads, read 1 January 2027.",
          "[Privacy and offline use](https://openwhisper.app/docs/privacy-and-offline/) — network use per feature, read 25 December 2026.",
          "[Installation guide](https://openwhisper.app/docs/installation/) — platforms, permissions and signing, read 25 December 2026.",
          "[Choosing a model](https://openwhisper.app/docs/choosing-a-model/) — speech engines and languages, read 25 December 2026.",
          "[GitHub repository](https://github.com/Knuckles92/OpenWhisper) — README and MIT license, read 1 January 2027.",
          "[Releases](https://github.com/Knuckles92/OpenWhisper/releases) — version 2.9.27, read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Handy Review](/power-local-llm/handy-review) — a free dictation app.",
          "[Whispering Review](/power-local-llm/whispering-review) — dictation with local or cloud models.",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review) — a separate dictation and meeting-notes app.",
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenWhisper Review: Free Dictation and Meeting Notes",
      "description": "OpenWhisper is a free, MIT-licensed app for dictation, file transcription and meeting notes with local speech models. Setup, hardware and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/openwhisper-review",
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
      "about": [
        {
          "@type": "Thing",
          "name": "OpenWhisper"
        },
        {
          "@type": "Thing",
          "name": "Local speech-to-text dictation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openwhisper-review"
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
          "name": "OpenWhisper Review",
          "item": "https://www.promptquorum.com/power-local-llm/openwhisper-review"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisper Review: kostenlose Diktier- und Meeting-App",
    "seoTitle": "OpenWhisper Review: kostenlose Diktier- und Meeting-App",
    "intro": "[OpenWhisper](https://openwhisper.app/) ist eine kostenlose Desktop-App unter MIT-Lizenz für Diktat, Transkription von Audiodateien und Meeting-Notizen unter Windows, macOS und Linux. Diese Rezension behandelt Einrichtung, Sprach-Engines, Netzwerknutzung und Alternativen auf Basis von Website, Dokumentation und [Repository](https://github.com/Knuckles92/OpenWhisper).",
    "metaDescription": "OpenWhisper ist eine kostenlose MIT-App für Diktat, Dateitranskription und Meeting-Notizen mit lokalen Sprachmodellen. Einrichtung, Hardware, Alternativen.",
    "twitterDescription": "OpenWhisper Review: kostenlose, quelloffene App für Diktat, Dateitranskription und Meeting-Notizen mit Sprachmodellen auf dem eigenen Rechner.",
    "audience": "Menschen, die kostenloses Open-Source-Diktat oder Meeting-Notizen unter Windows, macOS oder Linux wollen und wissen möchten, welche Funktionen auf dem Rechner bleiben.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper im check",
    "targetKeywords": [
      "openwhisper",
      "openwhisper im check",
      "openwhisper app",
      "openwhisper diktat",
      "openwhisper offline"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisper ist eine kostenlose App unter MIT-Lizenz für Diktat, Dateitranskription und Meeting-Notizen mit Sprach-Engines auf Ihrem Rechner, die auch die Engine eines gekoppelten zweiten Rechners nutzen kann.** KI-Bereinigung, Meeting-Auswertungen, Aktionen und Cloud-Engines senden Text oder Audio an den gewählten Dienst.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert OpenWhisper offline?",
        "answer": "Für die Spracherkennung ja: Laut [Datenschutzseite](https://openwhisper.app/docs/privacy-and-offline/) bleibt die Aufnahme bei lokaler Erkennung auf diesem Rechner, sobald ein Modell geladen ist. Andere Funktionen wie die KI-Bereinigung oder eine Cloud-Engine nutzen das Netz, sofern Sie sie nicht auf einen Server auf dem eigenen Rechner richten.",
        "bullets": [
          "Kostenlos und unter MIT-Lizenz, laut Website und Repository.",
          "Windows 10/11, macOS (Apple Silicon, ab macOS 14) und Linux (Debian, Ubuntu, Arch).",
          "Zuletzt gelesene Version: 2.9.27, veröffentlicht am 31. Dezember 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von OpenWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenWhisper?",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "OpenWhisper einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisper ist eine kostenlose Desktop-App unter MIT-Lizenz für Diktat, Dateitranskription und Meeting-Notizen mit lokalen Sprachmodellen."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken ein Tastenkürzel, sprechen, und der Text wird an der Cursorposition eingefügt. Die Sprach-Engine wählen Sie selbst: ein lokales Modell, einen eigenen Server oder einen Cloud-Dienst."
          }
        ],
        "items": [
          "Version [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases) erschien am 31. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Lizenz: [MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE); laut Website ist die App kostenlos, ein kostenpflichtiger Cloud-Anbieter rechnet zu eigenen Preisen ab.",
          "Datenschutz: Laut [Datenschutzseite](https://openwhisper.app/docs/privacy-and-offline/) keine Telemetrie, Analytik oder Absturzberichte; die Update-Prüfung ist standardmäßig aktiv.",
          "Plattformen: Windows 10/11, macOS auf Apple Silicon (auf der Website als Preview gekennzeichnet) und Linux auf x86_64."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat OpenWhisper nicht selbst getestet. Diese Rezension stützt sich auf Website, Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OpenWhisper",
        "content": "**Lokale Spracherkennung macht nicht jede Funktion lokal; prüfen Sie jede Funktion, die Sie einschalten.**",
        "items": [
          "Laut [Datenschutzseite](https://openwhisper.app/docs/privacy-and-offline/) senden KI-Bereinigung, Command Mode, KI-Auswertung von Meetings und Aktionen Text an den gewählten Dienst, und eine API-Sprach-Engine sendet Ihre Aufnahme an OpenAI, Google Gemini, Groq, AssemblyAI, Cohere oder einen von Ihnen betriebenen Server.",
          "Dieselbe Seite nennt die Update-Prüfung als standardmäßig aktiv: Sie fragt beim Start und danach alle vier Stunden bei GitHub die neueste Version ab und sendet nur die App-Version; in den Einstellungen lässt sie sich abschalten.",
          "Laut [Installationsanleitung](https://openwhisper.app/docs/installation/) ist der Windows-Installer nicht signiert, daher kann SmartScreen warnen; sie rät, zuerst den SHA-256-Hash zu prüfen. Der macOS-Build ist ab Version 2.9.11 signiert und notarisiert."
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "Was ist OpenWhisper?",
        "content": [
          "**OpenWhisper übernimmt drei Aufgaben: Diktat in jede App, Transkription von Audiodateien und Meeting-Aufnahmen mit Live-Transkript.** Die Website nennt zusätzlich Walkthroughs, die von Ihnen markierte Screenshots mit Ihrer gesprochenen Erklärung verbinden.",
          "Das Projekt ist nicht dasselbe wie [OpenWhispr](/de/power-local-llm/openwhispr-review) oder [open-wispr](/de/power-local-llm/open-wispr-review). Die Lizenzdatei nennt eine Einzelperson, Knuckles92, als Rechteinhaber, und PromptQuorum fand auf der Website keine eigene Datenschutzerklärung und kein Impressum; die Datenschutzangaben stehen in der Dokumentation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie ein Paket von der Release-Seite oder starten Sie die App aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows 10/11",
            "So erhalten Sie es": "OpenWhisper-Setup-2.9.27.exe oder der AllInOne-Installer von der [Release-Seite](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Option": "macOS (Apple Silicon, ab 14)",
            "So erhalten Sie es": "OpenWhisper-2.9.27-macos-arm64.dmg von der [Release-Seite](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Option": "Linux (x86_64)",
            "So erhalten Sie es": ".deb für Debian 12+ und Ubuntu 22.04+ oder .pkg.tar.zst für Arch"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "Option": "Dokumentation",
            "So erhalten Sie es": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "Keine eigene Erklärung gefunden; siehe die [Datenschutzseite in der Dokumentation](https://openwhisper.app/docs/privacy-and-offline/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper), MIT"
          }
        ],
        "note": "Die schlanken Installer laden das Sprachmodell bei der ersten Nutzung; der All-in-one-Build enthält laut README ein 135-MB-Modell für Englisch. Die Website kennzeichnet den macOS-Build als Preview, und Intel-Macs führen ihn nur aus dem Quellcode aus."
      },
      "setup": {
        "id": "setup",
        "title": "OpenWhisper einrichten",
        "content": [
          "**Die Reihenfolge folgt der Installationsanleitung.**"
        ],
        "numberedItems": [
          "Das Paket für Ihr System aus dem neuesten Release laden: Slim, All-in-one oder Client.",
          "Den Dateihash mit `SHA256SUMS.txt` vergleichen.",
          "Windows: die .exe ausführen. macOS: die App in die Programme ziehen. Linux: .deb oder .pkg.tar.zst installieren.",
          "Unter macOS Mikrofon, Systemaudioaufnahme und Bedienungshilfen erlauben.",
          "Im Einrichtungsassistenten oder unter Models & engines ein Sprachmodell laden, dann das Diktierkürzel drücken."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Windows:** 10 oder 11, 64 Bit; NVIDIA-Beschleunigung ist eine optionale Komponente.",
          "**Mac:** Apple Silicon ab macOS 14.",
          "**Linux:** Debian 12+, Ubuntu 22.04+ oder eine Arch-basierte Distribution, x86_64.",
          "**GPU:** nicht erforderlich; Parakeet Unified nutzt per Vulkan auch AMD- und Intel-GPUs."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "**Sprach-Engines:** Local Whisper, Parakeet, Qwen3-ASR, Nemotron Streaming und Moonshine, mit Plattformgrenzen laut [Modellratgeber](https://openwhisper.app/docs/choosing-a-model/).",
          "**Textbereinigung:** ein lokaler Server wie Ollama oder LM Studio hält den Text auf Ihrem Rechner.",
          "**Kleinstes Englisch-Modell:** der All-in-one-Build enthält ein 135 MB großes Parakeet-Modell."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": [
          "**Jeder Punkt stammt aus Website und Dokumentation.**"
        ],
        "items": [
          "**Diktat.** Globales Tastenkürzel, Live-Vorschau bei unterstützten Engines und automatisches Einfügen in die aktive App.",
          "**Sprach-Engines.** Lokales Whisper, Parakeet, Qwen3-ASR, Nemotron und Moonshine auf Ihrem Rechner oder eine Cloud-API bzw. ein eigener Server; siehe die [Modellübersicht](https://openwhisper.app/docs/choosing-a-model/).",
          "**Meetings.** Mikrofon und Systemton mit Live-Transkript und optionaler KI-Auswertung; unter Linux ist der Systemton eine Vorschau.",
          "**KI-Bereinigung.** Optionale Textbereinigung mit einem Cloud-Modell, einem lokalen Server wie Ollama oder LM Studio oder einem Coding-Agenten.",
          "**Remote-Engine.** Ein Rechner kann die Sprach-Engine eines gekoppelten Rechners im lokalen Netz oder über Tailscale nutzen.",
          "**API und MCP.** Standardmäßig aus; ein Assistent kann damit gespeicherte Transkripte und Meeting-Notizen durchsuchen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Überall diktieren.** Kürzel drücken, sprechen, und der Text landet in der aktiven App.",
          "**Aufnahmen transkribieren.** Audiodateien hineinziehen und den Text exportieren.",
          "**Meeting protokollieren.** Mikrofon und Systemaudio aufnehmen und das Live-Transkript verfolgen.",
          "**Vom Laptop die Desktop-GPU nutzen.** Beide Rechner koppeln und „Remote computer“ wählen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut Projekt bleibt die Aufnahme bei lokaler Spracherkennung auf Ihrem Rechner, und die App hat keine Telemetrie, Analytik oder Absturzberichte.** Die [Datenschutzseite](https://openwhisper.app/docs/privacy-and-offline/) listet Funktion für Funktion auf, was das Netz nutzt.",
          "Ein Server auf localhost hält das Audio auf diesem Rechner; ein Server an anderer Stelle im Netz gilt als entfernt, und die Meeting-Funktionen behandeln ihn wie einen gehosteten Dienst. Plugins, Webhooks und Aktionen senden, was Sie konfigurieren, an die von Ihnen gesetzten Adressen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Mit dem englischen Standard eine andere Sprache diktieren.** Zuerst auf eine mehrsprachige Engine wechseln.",
          "**Lokale Spracherkennung mit „alles lokal“ verwechseln.** Unter Settings, Home steht, wohin die Wörter gehen.",
          "**Automatisches Einfügen auf jedem Linux-Desktop erwarten.** X11 und Omarchy werden unterstützt; andere Wayland-Desktops fügen manuell ein.",
          "**Unter Windows die Prüfsumme überspringen.** Der Installer ist nicht signiert; vor „Trotzdem ausführen“ prüfen."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Diktat-App mit lokalen Whisper- oder Parakeet-Modellen"
          },
          {
            "App": "[Whispering](/de/power-local-llm/whispering-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Diktat mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Plattformen": "Windows, Mac, Linux, iPhone",
            "Preis / Lizenz": "Freemium / MIT",
            "Hauptunterschied": "Diktat und Meeting-Notizen; Bezahlpläne ergänzen Cloud-Funktionen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist OpenWhisper kostenlos?",
            "a": "Ja, laut Website und MIT-Lizenz; wählen Sie einen kostenpflichtigen Cloud-Anbieter, gelten dessen eigene Preise."
          },
          {
            "q": "Läuft OpenWhisper auf dem Mac?",
            "a": "Ja, auf Apple Silicon ab macOS 14, laut [Installationsanleitung](https://openwhisper.app/docs/installation/); die Website nennt den macOS-Build eine Preview, und Intel-Macs führen ihn aus dem Quellcode aus."
          },
          {
            "q": "Ist OpenWhisper dasselbe wie OpenWhispr?",
            "a": "Nein. OpenWhispr ist ein eigenes Projekt mit eigener Website; siehe die [Übersicht zu OpenWhispr](/de/power-local-llm/openwhispr-review)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OpenWhisper passt zu Menschen, die kostenloses Open-Source-Diktat und Meeting-Aufnahmen unter Windows, macOS oder Linux wollen und die Netzwerknutzung jeder Funktion prüfen möchten.",
          "Die Vorbehalte: Der macOS-Build ist als Preview gekennzeichnet, der Windows-Installer ist nicht signiert, und die Datenschutzangaben stammen aus der Dokumentation des Herstellers."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OpenWhisper-Website](https://openwhisper.app/) — Startseite, Funktionen und Downloads, gelesen am 1. Januar 2027.",
          "[Datenschutz und Offline-Nutzung](https://openwhisper.app/docs/privacy-and-offline/) — Netzwerknutzung je Funktion, gelesen am 25. Dezember 2026.",
          "[Installationsanleitung](https://openwhisper.app/docs/installation/) — Plattformen, Berechtigungen und Signierung, gelesen am 25. Dezember 2026.",
          "[Modellauswahl](https://openwhisper.app/docs/choosing-a-model/) — Sprach-Engines und Sprachen, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/Knuckles92/OpenWhisper) — README und MIT-Lizenz, gelesen am 1. Januar 2027.",
          "[Releases](https://github.com/Knuckles92/OpenWhisper/releases) — Version 2.9.27, gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Handy Review](/de/power-local-llm/handy-review) — eine kostenlose Diktat-App.",
          "[Whispering Review](/de/power-local-llm/whispering-review) — Diktat mit lokalen oder Cloud-Modellen.",
          "[OpenWhispr Review](/de/power-local-llm/openwhispr-review) — eine eigene App für Diktat und Meeting-Notizen.",
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprachwerkzeuge nebeneinander.",
          "[Software-Verzeichnis für lokale LLMs](/de/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisper Review : dictée et comptes rendus gratuits",
    "seoTitle": "OpenWhisper Review : dictée et comptes rendus gratuits",
    "intro": "[OpenWhisper](https://openwhisper.app/) est une application de bureau gratuite sous licence MIT pour la dictée, la transcription de fichiers audio et les notes de réunion sous Windows, macOS et Linux. Cet article couvre l’installation, les moteurs vocaux, l’usage du réseau et les alternatives, à partir du site, de la documentation et du [dépôt](https://github.com/Knuckles92/OpenWhisper).",
    "metaDescription": "OpenWhisper est une appli gratuite sous licence MIT pour dictée, transcription de fichiers et notes de réunion avec modèles locaux. Installation et choix.",
    "twitterDescription": "OpenWhisper Review : dictée, transcription de fichiers et notes de réunion gratuites et open source, avec des modèles vocaux sur votre ordinateur.",
    "audience": "Les personnes qui veulent une dictée ou des notes de réunion open source gratuites sous Windows, macOS ou Linux et qui veulent savoir ce qui reste sur l’ordinateur.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper avis",
    "targetKeywords": [
      "openwhisper",
      "openwhisper avis",
      "openwhisper application",
      "openwhisper dictée",
      "openwhisper hors ligne"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisper est une application gratuite sous licence MIT pour la dictée, la transcription de fichiers audio et les notes de réunion, avec des moteurs vocaux sur votre ordinateur, et peut emprunter le moteur d’un second ordinateur appairé.** Le nettoyage par IA, les analyses de réunion, les actions et les moteurs cloud envoient du texte ou de l’audio au service choisi.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenWhisper fonctionne-t-il hors ligne ?",
        "answer": "Pour la reconnaissance vocale, oui : selon la [page de confidentialité](https://openwhisper.app/docs/privacy-and-offline/), la reconnaissance locale garde l’enregistrement sur cet ordinateur une fois un modèle téléchargé. Les autres fonctions, comme le nettoyage par IA ou un moteur cloud, utilisent le réseau, sauf si vous les dirigez vers un serveur sur votre propre ordinateur.",
        "bullets": [
          "Gratuit et sous licence MIT, selon le site et le dépôt.",
          "Windows 10/11, macOS (Apple Silicon, macOS 14 ou ultérieur) et Linux (Debian, Ubuntu, Arch).",
          "Dernière version lue : 2.9.27, publiée le 31 décembre 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer OpenWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenWhisper ?",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer OpenWhisper",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions selon l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et autorisations",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisper est une application de bureau gratuite sous licence MIT pour la dictée, la transcription de fichiers et les notes de réunion avec des modèles vocaux locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur un raccourci, vous parlez, et le texte est collé là où se trouve le curseur. Vous choisissez le moteur vocal : un modèle local, un serveur que vous gérez ou un service cloud."
          }
        ],
        "items": [
          "La version [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases) a été publiée le 31 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.",
          "Licence : [MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE) ; selon le site, l’application est gratuite, et un fournisseur cloud payant facture à ses propres tarifs.",
          "Confidentialité : selon sa [page dédiée](https://openwhisper.app/docs/privacy-and-offline/), ni télémétrie, ni analyse d’usage, ni rapport de plantage ; la vérification des mises à jour est active par défaut.",
          "Plateformes : Windows 10/11, macOS sur Apple Silicon (indiqué Preview sur le site) et Linux en x86_64."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé OpenWhisper en pratique. Cet article s’appuie sur le site, la documentation, le dépôt et les versions publiées du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenWhisper",
        "content": "**La reconnaissance vocale locale ne rend pas toutes les fonctions locales ; vérifiez chaque fonction que vous activez.**",
        "items": [
          "Selon la [page de confidentialité](https://openwhisper.app/docs/privacy-and-offline/), le nettoyage par IA, le Command Mode, l’analyse IA des réunions et les actions envoient du texte au service choisi, et un moteur vocal par API envoie votre enregistrement à OpenAI, Google Gemini, Groq, AssemblyAI, Cohere ou à un serveur que vous exploitez.",
          "La même page indique que la vérification des mises à jour est active par défaut : elle interroge GitHub au lancement puis toutes les quatre heures et n’envoie que la version de l’application ; vous pouvez la désactiver dans les réglages.",
          "Selon le [guide d’installation](https://openwhisper.app/docs/installation/), l’installateur Windows n’est pas signé, donc SmartScreen peut afficher un avertissement ; il conseille de vérifier d’abord le hash SHA-256. La version macOS est signée et notariée à partir de la 2.9.11."
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "Qu’est-ce que OpenWhisper ?",
        "content": [
          "**OpenWhisper couvre trois usages : la dictée dans n’importe quelle appli, la transcription de fichiers audio et l’enregistrement de réunions avec transcription en direct.** Le site ajoute des walkthroughs, qui associent des captures d’écran annotées par vous à votre explication orale.",
          "Ce n’est pas le même projet que [OpenWhispr](/fr/power-local-llm/openwhispr-review) ou [open-wispr](/fr/power-local-llm/open-wispr-review). Le fichier de licence nomme une personne, Knuckles92, comme titulaire des droits, et PromptQuorum n’a trouvé sur le site ni politique de confidentialité distincte ni mentions légales ; les informations de confidentialité se trouvent dans la documentation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Téléchargez un paquet depuis la page des versions ou lancez l’application depuis les sources.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows 10/11",
            "Comment l’obtenir": "OpenWhisper-Setup-2.9.27.exe, ou l’installateur AllInOne, sur la [page des versions](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Option": "macOS (Apple Silicon, 14+)",
            "Comment l’obtenir": "OpenWhisper-2.9.27-macos-arm64.dmg sur la [page des versions](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Option": "Linux (x86_64)",
            "Comment l’obtenir": ".deb pour Debian 12+ et Ubuntu 22.04+, ou .pkg.tar.zst pour Arch"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Aucune politique distincte trouvée ; voir la [page de confidentialité de la documentation](https://openwhisper.app/docs/privacy-and-offline/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper), MIT"
          }
        ],
        "note": "Les installateurs allégés téléchargent le modèle vocal à la première utilisation ; la version all-in-one ajoute un modèle anglais de 135 Mo, selon le README. Le site indique Preview pour la version macOS, et les Mac Intel ne la lancent que depuis les sources."
      },
      "setup": {
        "id": "setup",
        "title": "Installer OpenWhisper",
        "content": [
          "**L’ordre suit le guide d’installation.**"
        ],
        "numberedItems": [
          "Téléchargez le paquet de votre système depuis la dernière version : slim, All-in-one ou Client.",
          "Comparez l’empreinte du fichier avec `SHA256SUMS.txt`.",
          "Windows : lancez le .exe. macOS : glissez l’app dans Applications. Linux : installez le .deb ou le .pkg.tar.zst.",
          "Sous macOS, autorisez le micro, l’enregistrement audio du système et l’accessibilité.",
          "Téléchargez un modèle vocal via l’assistant ou Models & engines, puis appuyez sur le raccourci de dictée."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Windows :** 10 ou 11, 64 bits ; l’accélération NVIDIA est un composant optionnel.",
          "**Mac :** Apple Silicon avec macOS 14 ou plus récent.",
          "**Linux :** Debian 12+, Ubuntu 22.04+ ou une distribution basée sur Arch, x86_64.",
          "**GPU :** non requis ; Parakeet Unified exploite aussi les GPU AMD et Intel via Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "items": [
          "**Moteurs vocaux :** Local Whisper, Parakeet, Qwen3-ASR, Nemotron Streaming et Moonshine, avec les limites par plateforme du [guide des modèles](https://openwhisper.app/docs/choosing-a-model/).",
          "**Nettoyage du texte :** un serveur local comme Ollama ou LM Studio garde le texte sur votre machine.",
          "**Plus petit modèle anglais :** la version All-in-one inclut un modèle Parakeet de 135 Mo."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon l’éditeur",
        "content": [
          "**Chaque point vient du site et de la documentation.**"
        ],
        "items": [
          "**Dictée.** Raccourci global, aperçu en direct sur les moteurs compatibles et collage automatique dans l’appli active.",
          "**Moteurs vocaux.** Whisper, Parakeet, Qwen3-ASR, Nemotron et Moonshine en local, ou une API cloud ou un serveur que vous gérez ; voir le [guide des modèles](https://openwhisper.app/docs/choosing-a-model/).",
          "**Réunions.** Micro et son du système avec transcription en direct et analyse IA optionnelle ; sous Linux, le son du système est en préversion.",
          "**Nettoyage par IA.** Nettoyage de texte optionnel avec un modèle cloud, un serveur local comme Ollama ou LM Studio, ou un agent de codage.",
          "**Moteur distant.** Un ordinateur peut utiliser le moteur vocal d’un autre ordinateur appairé via le réseau local ou Tailscale.",
          "**API et MCP.** Désactivés par défaut ; un assistant peut ainsi chercher dans les transcriptions et notes de réunion enregistrées."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Dicter partout.** Appuyez sur le raccourci, parlez, le texte est collé dans l’application active.",
          "**Transcrire des enregistrements.** Déposez des fichiers audio et exportez le texte.",
          "**Suivre une réunion.** Enregistrez micro et son système et lisez la transcription en direct.",
          "**Utiliser le GPU du PC depuis un portable.** Appairez les deux et choisissez « Remote computer »."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Selon le projet, la reconnaissance vocale locale garde l’enregistrement sur votre ordinateur, et l’appli n’a ni télémétrie, ni analyse d’usage, ni rapport de plantage.** La [page de confidentialité](https://openwhisper.app/docs/privacy-and-offline/) détaille, fonction par fonction, ce qui utilise le réseau.",
          "Un serveur sur localhost garde l’audio sur cet ordinateur ; un serveur ailleurs sur votre réseau compte comme distant, et les fonctions de réunion le traitent comme un service hébergé. Les plugins, webhooks et actions envoient ce que vous configurez aux adresses que vous définissez."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Dicter une autre langue avec le moteur anglais par défaut.** Passez d’abord à un moteur multilingue.",
          "**Croire que la reconnaissance locale rend tout local.** Settings puis Home indiquent où vont vos mots.",
          "**Attendre le collage automatique sur tout bureau Linux.** X11 et Omarchy sont pris en charge ; ailleurs sous Wayland, collez à la main.",
          "**Sauter la vérification sous Windows.** L’installateur n’est pas signé : vérifiez avant « Exécuter quand même »."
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
            "Appli": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Appli de dictée avec modèles Whisper ou Parakeet locaux"
          },
          {
            "Appli": "[Whispering](/fr/power-local-llm/whispering-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Dictée avec des modèles locaux ou un service cloud de votre choix"
          },
          {
            "Appli": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "Plateformes": "Windows, Mac, Linux, iPhone",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Dictée et notes de réunion ; des forfaits payants ajoutent des fonctions cloud"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenWhisper est-il gratuit ?",
            "a": "Oui, selon le site et la licence MIT ; si vous choisissez un fournisseur cloud payant, ses propres tarifs s’appliquent."
          },
          {
            "q": "OpenWhisper fonctionne-t-il sur Mac ?",
            "a": "Oui, sur Apple Silicon avec macOS 14 ou ultérieur, selon le [guide d’installation](https://openwhisper.app/docs/installation/) ; le site indique Preview pour la version macOS, et les Mac Intel la lancent depuis les sources."
          },
          {
            "q": "OpenWhisper est-il identique à OpenWhispr ?",
            "a": "Non. OpenWhispr est un projet distinct avec son propre site ; voir la [fiche d’OpenWhispr](/fr/power-local-llm/openwhispr-review)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenWhisper convient à ceux qui veulent une dictée open source gratuite et la capture de réunions sous Windows, macOS ou Linux, et qui acceptent de vérifier l’usage réseau de chaque fonction.",
          "Les réserves : la version macOS est indiquée Preview, l’installateur Windows n’est pas signé, et les détails de confidentialité viennent de la documentation de l’éditeur."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’OpenWhisper](https://openwhisper.app/) — accueil, fonctions et téléchargements, lu le 1er janvier 2027.",
          "[Confidentialité et usage hors ligne](https://openwhisper.app/docs/privacy-and-offline/) — usage du réseau par fonction, lu le 25 décembre 2026.",
          "[Guide d’installation](https://openwhisper.app/docs/installation/) — plateformes, autorisations et signature, lu le 25 décembre 2026.",
          "[Choix d’un modèle](https://openwhisper.app/docs/choosing-a-model/) — moteurs vocaux et langues, lu le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/Knuckles92/OpenWhisper) — README et licence MIT, lu le 1er janvier 2027.",
          "[Versions](https://github.com/Knuckles92/OpenWhisper/releases) — version 2.9.27, lu le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Handy Review](/fr/power-local-llm/handy-review) — une appli de dictée gratuite.",
          "[Whispering Review](/fr/power-local-llm/whispering-review) — dictée avec modèles locaux ou cloud.",
          "[OpenWhispr Review](/fr/power-local-llm/openwhispr-review) — une autre appli de dictée et de notes de réunion.",
          "[LLM locaux pour la voix et l’audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Répertoire de logiciels LLM locaux](/fr/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisper Review: dictado y notas de reunión gratis",
    "seoTitle": "OpenWhisper Review: dictado y notas de reunión gratis",
    "intro": "[OpenWhisper](https://openwhisper.app/) es una app de escritorio gratuita con licencia MIT para dictado, transcripción de archivos de audio y notas de reunión en Windows, macOS y Linux. Este análisis cubre la instalación, los motores de voz, el uso de la red y las alternativas, a partir del sitio, la documentación y el [repositorio](https://github.com/Knuckles92/OpenWhisper).",
    "metaDescription": "OpenWhisper es una app gratuita con licencia MIT para dictado, transcripción de archivos y notas de reunión con modelos locales. Instalación y opciones.",
    "twitterDescription": "OpenWhisper Review: dictado, transcripción de archivos y notas de reunión gratis y de código abierto, con modelos de voz en tu propio ordenador.",
    "audience": "Personas que quieren dictado o notas de reuniones gratuitos y de código abierto en Windows, macOS o Linux y quieren saber qué funciones se quedan en el equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper opiniones",
    "targetKeywords": [
      "openwhisper",
      "openwhisper opiniones",
      "openwhisper app",
      "openwhisper dictado",
      "openwhisper sin conexión"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisper es una app gratuita con licencia MIT que cubre dictado, transcripción de archivos de audio y notas de reunión con motores de voz en tu ordenador, y puede usar el motor de otro equipo emparejado.** La limpieza con IA, el análisis de reuniones, las acciones y los motores en la nube envían texto o audio al servicio que elijas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenWhisper funciona sin conexión?",
        "answer": "Para el reconocimiento de voz, sí: según la [página de privacidad](https://openwhisper.app/docs/privacy-and-offline/), el reconocimiento local mantiene la grabación en este equipo una vez descargado un modelo. Otras funciones, como la limpieza con IA o un motor en la nube, usan la red salvo que las dirijas a un servidor de tu propio equipo.",
        "bullets": [
          "Gratis y con licencia MIT, según el sitio web y el repositorio.",
          "Windows 10/11, macOS (Apple Silicon, macOS 14 o posterior) y Linux (Debian, Ubuntu, Arch).",
          "Última versión leída: 2.9.27, publicada el 31 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar OpenWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenWhisper?",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar OpenWhisper",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales compatibles",
        "anchor": "local-models"
      },
      {
        "label": "Funciones según el desarrollador",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y permisos",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisper es una aplicación de escritorio gratuita con licencia MIT para dictado, transcripción de archivos y notas de reuniones con modelos de voz locales."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas un atajo, hablas y el texto se pega donde está el cursor. Tú eliges el motor de voz: un modelo local, un servidor propio o un servicio en la nube."
          }
        ],
        "items": [
          "La versión [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases) se publicó el 31 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: [MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE); según el sitio web es gratuita, y un proveedor de nube de pago factura con sus propias tarifas.",
          "Privacidad: según su [página de privacidad](https://openwhisper.app/docs/privacy-and-offline/), sin telemetría, analítica ni informes de fallos; la comprobación de actualizaciones viene activada.",
          "Plataformas: Windows 10/11, macOS con Apple Silicon (marcado como Preview en el sitio web) y Linux en x86_64."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado OpenWhisper en la práctica. Este análisis se basa en el sitio, la documentación, el repositorio y las versiones del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenWhisper",
        "content": "**El reconocimiento de voz local no hace locales todas las funciones; revisa cada función que actives.**",
        "items": [
          "Según la [página de privacidad](https://openwhisper.app/docs/privacy-and-offline/), la limpieza con IA, el Command Mode, el análisis con IA de reuniones y las acciones envían texto al servicio que elijas, y un motor de voz por API envía tu grabación a OpenAI, Google Gemini, Groq, AssemblyAI, Cohere o a un servidor que tú ejecutes.",
          "La misma página indica que la comprobación de actualizaciones viene activada: consulta a GitHub al iniciar y cada cuatro horas y solo envía la versión de la app; puedes desactivarla en los ajustes.",
          "Según la [guía de instalación](https://openwhisper.app/docs/installation/), el instalador de Windows no está firmado, por lo que SmartScreen puede mostrar una advertencia; indica comprobar antes el hash SHA-256. La versión de macOS está firmada y notarizada desde la 2.9.11."
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "¿Qué es OpenWhisper?",
        "content": [
          "**OpenWhisper cubre tres tareas: dictado en cualquier app, transcripción de archivos de audio y grabación de reuniones con transcripción en directo.** El sitio añade walkthroughs, que combinan capturas de pantalla marcadas por ti con tu explicación hablada.",
          "No es el mismo proyecto que [OpenWhispr](/es/power-local-llm/openwhispr-review) ni [open-wispr](/es/power-local-llm/open-wispr-review). El archivo de licencia nombra a una persona, Knuckles92, como titular de los derechos, y PromptQuorum no encontró en el sitio una política de privacidad ni un aviso legal propios; la información de privacidad está en la documentación."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga un paquete de la página de versiones o ejecuta la app desde el código fuente.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows 10/11",
            "Cómo conseguirlo": "OpenWhisper-Setup-2.9.27.exe, o el instalador AllInOne, en la [página de versiones](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Opción": "macOS (Apple Silicon, 14+)",
            "Cómo conseguirlo": "OpenWhisper-2.9.27-macos-arm64.dmg en la [página de versiones](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Opción": "Linux (x86_64)",
            "Cómo conseguirlo": ".deb para Debian 12+ y Ubuntu 22.04+, o .pkg.tar.zst para Arch"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "Opción": "Documentación",
            "Cómo conseguirlo": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No se encontró una política aparte; consulta la [página de privacidad de la documentación](https://openwhisper.app/docs/privacy-and-offline/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper), MIT"
          }
        ],
        "note": "Los instaladores ligeros descargan el modelo de voz en el primer uso; la versión all-in-one añade un modelo en inglés de 135 MB, según el README. El sitio marca la versión de macOS como Preview, y los Mac con Intel solo la ejecutan desde el código fuente."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar OpenWhisper",
        "content": [
          "**El orden sigue la guía de instalación.**"
        ],
        "numberedItems": [
          "Descarga el paquete de tu sistema desde la última versión: slim, All-in-one o Client.",
          "Compara el hash del archivo con `SHA256SUMS.txt`.",
          "Windows: ejecuta el .exe. macOS: arrastra la app a Aplicaciones. Linux: instala el .deb o .pkg.tar.zst.",
          "En macOS, permite Micrófono, Grabación de audio del sistema y Accesibilidad.",
          "Descarga un modelo de voz en el asistente o en Models & engines y pulsa el atajo de dictado."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Windows:** 10 u 11 de 64 bits; la aceleración NVIDIA es un componente opcional.",
          "**Mac:** Apple Silicon con macOS 14 o posterior.",
          "**Linux:** Debian 12+, Ubuntu 22.04+ o una distribución basada en Arch, x86_64.",
          "**GPU:** no es obligatoria; Parakeet Unified también usa GPU AMD e Intel mediante Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "items": [
          "**Motores de voz:** Local Whisper, Parakeet, Qwen3-ASR, Nemotron Streaming y Moonshine, con límites por plataforma según la [guía de modelos](https://openwhisper.app/docs/choosing-a-model/).",
          "**Limpieza de texto:** un servidor local como Ollama o LM Studio mantiene el texto en tu equipo.",
          "**Modelo en inglés más pequeño:** la versión All-in-one incluye un Parakeet de 135 MB."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el desarrollador",
        "content": [
          "**Cada punto procede del sitio web y la documentación.**"
        ],
        "items": [
          "**Dictado.** Atajo global, vista previa en directo en los motores compatibles y pegado automático en la app activa.",
          "**Motores de voz.** Whisper, Parakeet, Qwen3-ASR, Nemotron y Moonshine en local, o una API en la nube o un servidor propio; consulta la [guía de modelos](https://openwhisper.app/docs/choosing-a-model/).",
          "**Reuniones.** Micrófono y audio del sistema con transcripción en directo y análisis con IA opcional; en Linux, el audio del sistema es una vista previa.",
          "**Limpieza con IA.** Limpieza de texto opcional con un modelo en la nube, un servidor local como Ollama o LM Studio, o un agente de programación.",
          "**Motor remoto.** Un equipo puede usar el motor de voz de otro equipo emparejado por la red local o Tailscale.",
          "**API y MCP.** Desactivados por defecto; permiten a un asistente buscar en las transcripciones y notas de reuniones guardadas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Dictar en cualquier app.** Pulsa el atajo, habla y el texto se pega en la app activa.",
          "**Transcribir grabaciones.** Arrastra archivos de audio y exporta el texto.",
          "**Seguir una reunión.** Graba micrófono y audio del sistema y lee la transcripción en directo.",
          "**Usar la GPU del sobremesa desde el portátil.** Empareja ambos y elige «Remote computer»."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**Según el proyecto, el reconocimiento de voz local mantiene la grabación en tu equipo, y la app no tiene telemetría, analítica ni informes de fallos.** La [página de privacidad](https://openwhisper.app/docs/privacy-and-offline/) detalla, función por función, qué usa la red.",
          "Un servidor en localhost mantiene el audio en este equipo; un servidor en otra parte de tu red cuenta como remoto, y las funciones de reuniones lo tratan como un servicio alojado. Los plugins, webhooks y acciones envían lo que configures a las direcciones que indiques."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Dictar en otro idioma con el motor inglés por defecto.** Cambia antes a un motor multilingüe.",
          "**Creer que voz local significa todo local.** En Settings, Home, ves a dónde van tus palabras.",
          "**Esperar pegado automático en cualquier escritorio Linux.** Se admite X11 y Omarchy; en otros Wayland se pega a mano.",
          "**Saltarse la comprobación en Windows.** El instalador no está firmado: verifícalo antes de «Ejecutar de todas formas»."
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
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de dictado con modelos Whisper o Parakeet locales"
          },
          {
            "App": "[Whispering](/es/power-local-llm/whispering-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Dictado con modelos locales o un servicio en la nube a tu elección"
          },
          {
            "App": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Plataformas": "Windows, Mac, Linux, iPhone",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Dictado y notas de reuniones; los planes de pago añaden funciones en la nube"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenWhisper es gratis?",
            "a": "Sí, según el sitio web y la licencia MIT; si eliges un proveedor de nube de pago, se aplican sus propias tarifas."
          },
          {
            "q": "¿OpenWhisper funciona en Mac?",
            "a": "Sí, en Apple Silicon con macOS 14 o posterior, según la [guía de instalación](https://openwhisper.app/docs/installation/); el sitio marca la versión de macOS como preview, y los Mac con Intel la ejecutan desde el código fuente."
          },
          {
            "q": "¿OpenWhisper es lo mismo que OpenWhispr?",
            "a": "No. OpenWhispr es un proyecto distinto con su propio sitio web; consulta la [reseña de OpenWhispr](/es/power-local-llm/openwhispr-review)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OpenWhisper encaja con quien quiere dictado de código abierto gratuito y captura de reuniones en Windows, macOS o Linux y acepta revisar el uso de red de cada función.",
          "Las reservas: la versión de macOS está marcada como Preview, el instalador de Windows no está firmado y los detalles de privacidad proceden de la documentación del desarrollador."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de OpenWhisper](https://openwhisper.app/) — inicio, funciones y descargas, leído el 1 de enero de 2027.",
          "[Privacidad y uso sin conexión](https://openwhisper.app/docs/privacy-and-offline/) — uso de red por función, leído el 25 de diciembre de 2026.",
          "[Guía de instalación](https://openwhisper.app/docs/installation/) — plataformas, permisos y firma, leído el 25 de diciembre de 2026.",
          "[Elegir un modelo](https://openwhisper.app/docs/choosing-a-model/) — motores de voz e idiomas, leído el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/Knuckles92/OpenWhisper) — README y licencia MIT, leído el 1 de enero de 2027.",
          "[Versiones](https://github.com/Knuckles92/OpenWhisper/releases) — versión 2.9.27, leído el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Handy Review](/es/power-local-llm/handy-review) — una app de dictado gratuita.",
          "[Whispering Review](/es/power-local-llm/whispering-review) — dictado con modelos locales o en la nube.",
          "[OpenWhispr Review](/es/power-local-llm/openwhispr-review) — otra app de dictado y notas de reuniones.",
          "[LLM locales de voz y audio comparados](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de software de LLM locales](/es/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisper Review: ditado e notas de reunião grátis",
    "seoTitle": "OpenWhisper Review: ditado e notas de reunião grátis",
    "intro": "O [OpenWhisper](https://openwhisper.app/) é um app de desktop gratuito sob licença MIT para ditado, transcrição de arquivos de áudio e notas de reunião no Windows, macOS e Linux. Esta análise cobre a instalação, os motores de voz, o uso da rede e as alternativas, com base no site, na documentação e no [repositório](https://github.com/Knuckles92/OpenWhisper).",
    "metaDescription": "O OpenWhisper é um app gratuito sob licença MIT para ditado, transcrição de arquivos e notas de reunião com modelos locais. Instalação e alternativas.",
    "twitterDescription": "OpenWhisper Review: ditado, transcrição de arquivos e notas de reunião grátis e de código aberto, com modelos de voz no seu computador.",
    "audience": "Pessoas que querem ditado ou notas de reuniões gratuitos e de código aberto no Windows, macOS ou Linux e querem saber quais recursos ficam no computador.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper análise",
    "targetKeywords": [
      "openwhisper",
      "openwhisper análise",
      "openwhisper app",
      "openwhisper ditado",
      "openwhisper offline"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**O OpenWhisper é um app gratuito sob licença MIT que faz ditado, transcrição de arquivos de áudio e notas de reunião com motores de voz no seu computador, e pode usar o motor de outro computador pareado.** A limpeza com IA, as análises de reunião, as ações e os motores em nuvem enviam texto ou áudio ao serviço escolhido.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenWhisper funciona offline?",
        "answer": "Para o reconhecimento de voz, sim: segundo a [página de privacidade](https://openwhisper.app/docs/privacy-and-offline/), o reconhecimento local mantém a gravação neste computador depois que um modelo é baixado. Outros recursos, como a limpeza com IA ou um motor em nuvem, usam a rede, a menos que você os aponte para um servidor no seu próprio computador.",
        "bullets": [
          "Gratuito e com licença MIT, segundo o site e o repositório.",
          "Windows 10/11, macOS (Apple Silicon, macOS 14 ou posterior) e Linux (Debian, Ubuntu, Arch).",
          "Última versão lida: 2.9.27, publicada em 31 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o OpenWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenWhisper?",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o OpenWhisper",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos segundo o desenvolvedor",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e permissões",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O OpenWhisper é um aplicativo de desktop gratuito com licença MIT para ditado, transcrição de arquivos e notas de reuniões com modelos de voz locais."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta um atalho, fala, e o texto é colado onde está o cursor. Você escolhe o motor de voz: um modelo local, um servidor seu ou um serviço em nuvem."
          }
        ],
        "items": [
          "A versão [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases) foi publicada em 31 de dezembro de 2026, portanto não se aplica aviso de projeto abandonado.",
          "Licença: [MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE); segundo o site, é gratuito, e um provedor de nuvem pago cobra pelas próprias tarifas.",
          "Privacidade: segundo a [página de privacidade](https://openwhisper.app/docs/privacy-and-offline/), sem telemetria, análise de uso ou relatórios de falhas; a verificação de atualizações vem ativada.",
          "Plataformas: Windows 10/11, macOS com Apple Silicon (marcado como Preview no site) e Linux em x86_64."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o OpenWhisper na prática. Esta análise se baseia no site, na documentação, no repositório e nas versões do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenWhisper",
        "content": "**O reconhecimento de voz local não torna todos os recursos locais; confira cada recurso que você ativar.**",
        "items": [
          "Segundo a [página de privacidade](https://openwhisper.app/docs/privacy-and-offline/), a limpeza com IA, o Command Mode, a análise com IA de reuniões e as ações enviam texto ao serviço que você escolher, e um motor de voz por API envia sua gravação à OpenAI, ao Google Gemini, ao Groq, à AssemblyAI, à Cohere ou a um servidor que você mesmo opera.",
          "A mesma página informa que a verificação de atualizações vem ativada: ela consulta o GitHub ao iniciar e a cada quatro horas e envia apenas a versão do app; você pode desativá-la nas configurações.",
          "Segundo o [guia de instalação](https://openwhisper.app/docs/installation/), o instalador do Windows não é assinado, então o SmartScreen pode exibir um aviso; ele orienta conferir antes o hash SHA-256. A versão para macOS é assinada e notarizada a partir da 2.9.11."
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "O que é o OpenWhisper?",
        "content": [
          "**O OpenWhisper cobre três tarefas: ditado em qualquer app, transcrição de arquivos de áudio e gravação de reuniões com transcrição ao vivo.** O site acrescenta walkthroughs, que combinam capturas de tela marcadas por você com a sua explicação falada.",
          "Não é o mesmo projeto que o [OpenWhispr](/pt/power-local-llm/openwhispr-review) nem o [open-wispr](/pt/power-local-llm/open-wispr-review). O arquivo de licença cita uma pessoa, Knuckles92, como titular dos direitos, e o PromptQuorum não encontrou no site uma política de privacidade nem um aviso legal próprios; as informações de privacidade estão na documentação."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe um pacote na página de versões ou execute o app a partir do código-fonte.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows 10/11",
            "Como obter": "OpenWhisper-Setup-2.9.27.exe, ou o instalador AllInOne, na [página de versões](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Opção": "macOS (Apple Silicon, 14+)",
            "Como obter": "OpenWhisper-2.9.27-macos-arm64.dmg na [página de versões](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "Opção": "Linux (x86_64)",
            "Como obter": ".deb para Debian 12+ e Ubuntu 22.04+, ou .pkg.tar.zst para Arch"
          },
          {
            "Opção": "Site",
            "Como obter": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma política separada encontrada; veja a [página de privacidade na documentação](https://openwhisper.app/docs/privacy-and-offline/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper), MIT"
          }
        ],
        "note": "Os instaladores enxutos baixam o modelo de voz no primeiro uso; a versão all-in-one inclui um modelo em inglês de 135 MB, segundo o README. O site marca a versão para macOS como Preview, e Macs com Intel só a executam a partir do código-fonte."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o OpenWhisper",
        "content": [
          "**A ordem segue o guia de instalação.**"
        ],
        "numberedItems": [
          "Baixe o pacote do seu sistema na versão mais recente: slim, All-in-one ou Client.",
          "Compare o hash do arquivo com `SHA256SUMS.txt`.",
          "Windows: execute o .exe. macOS: arraste o app para Aplicativos. Linux: instale o .deb ou .pkg.tar.zst.",
          "No macOS, permita Microfone, Gravação de áudio do sistema e Acessibilidade.",
          "Baixe um modelo de voz no assistente ou em Models & engines e pressione o atalho de ditado."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Windows:** 10 ou 11 de 64 bits; a aceleração NVIDIA é um componente opcional.",
          "**Mac:** Apple Silicon com macOS 14 ou mais recente.",
          "**Linux:** Debian 12+, Ubuntu 22.04+ ou distribuição baseada em Arch, x86_64.",
          "**GPU:** não é obrigatória; o Parakeet Unified também usa GPUs AMD e Intel via Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Motores de voz:** Local Whisper, Parakeet, Qwen3-ASR, Nemotron Streaming e Moonshine, com limites por plataforma segundo o [guia de modelos](https://openwhisper.app/docs/choosing-a-model/).",
          "**Limpeza de texto:** um servidor local como Ollama ou LM Studio mantém o texto na sua máquina.",
          "**Menor modelo em inglês:** a versão All-in-one inclui um Parakeet de 135 MB."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo o desenvolvedor",
        "content": [
          "**Cada ponto vem do site e da documentação.**"
        ],
        "items": [
          "**Ditado.** Atalho global, prévia ao vivo nos motores compatíveis e colagem automática no app ativo.",
          "**Motores de voz.** Whisper, Parakeet, Qwen3-ASR, Nemotron e Moonshine localmente, ou uma API em nuvem ou um servidor seu; veja o [guia de modelos](https://openwhisper.app/docs/choosing-a-model/).",
          "**Reuniões.** Microfone e áudio do sistema com transcrição ao vivo e análise com IA opcional; no Linux, o áudio do sistema é uma prévia.",
          "**Limpeza com IA.** Limpeza de texto opcional com um modelo em nuvem, um servidor local como Ollama ou LM Studio, ou um agente de programação.",
          "**Motor remoto.** Um computador pode usar o motor de voz de outro computador pareado pela rede local ou pelo Tailscale.",
          "**API e MCP.** Desativados por padrão; permitem que um assistente pesquise transcrições e notas de reuniões salvas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ditar em qualquer app.** Pressione o atalho, fale e o texto é colado no app ativo.",
          "**Transcrever gravações.** Arraste arquivos de áudio e exporte o texto.",
          "**Acompanhar uma reunião.** Grave microfone e áudio do sistema e leia a transcrição ao vivo.",
          "**Usar a GPU do desktop pelo notebook.** Pareie os dois e escolha \"Remote computer\"."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**Segundo o projeto, o reconhecimento de voz local mantém a gravação no seu computador, e o app não tem telemetria, análise de uso nem relatórios de falhas.** A [página de privacidade](https://openwhisper.app/docs/privacy-and-offline/) detalha, recurso por recurso, o que usa a rede.",
          "Um servidor em localhost mantém o áudio neste computador; um servidor em outro ponto da sua rede conta como remoto, e os recursos de reunião o tratam como um serviço hospedado. Plugins, webhooks e ações enviam o que você configurar para os endereços que definir."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Ditar outro idioma com o motor inglês padrão.** Troque antes para um motor multilíngue.",
          "**Achar que voz local torna tudo local.** Em Settings, Home, você vê para onde vão as palavras.",
          "**Esperar colagem automática em qualquer desktop Linux.** X11 e Omarchy têm suporte; em outros Wayland, cole manualmente.",
          "**Pular a verificação no Windows.** O instalador não é assinado; confira antes de \"Executar assim mesmo\"."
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
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App de ditado com modelos Whisper ou Parakeet locais"
          },
          {
            "App": "[Whispering](/pt/power-local-llm/whispering-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Ditado com modelos locais ou um serviço em nuvem à sua escolha"
          },
          {
            "App": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Plataformas": "Windows, Mac, Linux, iPhone",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Ditado e notas de reuniões; planos pagos acrescentam recursos em nuvem"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenWhisper é gratuito?",
            "a": "Sim, segundo o site e a licença MIT; se você escolher um provedor de nuvem pago, valem as tarifas dele."
          },
          {
            "q": "O OpenWhisper roda no Mac?",
            "a": "Sim, em Apple Silicon com macOS 14 ou posterior, segundo o [guia de instalação](https://openwhisper.app/docs/installation/); o site marca a versão para macOS como preview, e Macs com Intel a executam a partir do código-fonte."
          },
          {
            "q": "O OpenWhisper é o mesmo que o OpenWhispr?",
            "a": "Não. O OpenWhispr é um projeto separado, com site próprio; veja a [análise do OpenWhispr](/pt/power-local-llm/openwhispr-review)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OpenWhisper serve para quem quer ditado de código aberto gratuito e captura de reuniões no Windows, macOS ou Linux e aceita conferir o uso de rede de cada recurso.",
          "As ressalvas: a versão para macOS está marcada como Preview, o instalador do Windows não é assinado e os detalhes de privacidade vêm da documentação do desenvolvedor."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do OpenWhisper](https://openwhisper.app/) — página inicial, recursos e downloads, lido em 1º de janeiro de 2027.",
          "[Privacidade e uso offline](https://openwhisper.app/docs/privacy-and-offline/) — uso de rede por recurso, lido em 25 de dezembro de 2026.",
          "[Guia de instalação](https://openwhisper.app/docs/installation/) — plataformas, permissões e assinatura, lido em 25 de dezembro de 2026.",
          "[Escolha de modelo](https://openwhisper.app/docs/choosing-a-model/) — motores de voz e idiomas, lido em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/Knuckles92/OpenWhisper) — README e licença MIT, lido em 1º de janeiro de 2027.",
          "[Versões](https://github.com/Knuckles92/OpenWhisper/releases) — versão 2.9.27, lido em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Handy Review](/pt/power-local-llm/handy-review) — um app de ditado gratuito.",
          "[Whispering Review](/pt/power-local-llm/whispering-review) — ditado com modelos locais ou em nuvem.",
          "[OpenWhispr Review](/pt/power-local-llm/openwhispr-review) — outro app de ditado e notas de reuniões.",
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de software de LLMs locais](/pt/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisperレビュー：無料の音声入力と議事録",
    "seoTitle": "OpenWhisperレビュー：無料の音声入力と議事録",
    "intro": "[OpenWhisper](https://openwhisper.app/)は、Windows、macOS、Linuxで音声入力、音声ファイルの文字起こし、会議メモができるMITライセンスの無料デスクトップアプリです。このレビューは公式サイト、ドキュメント、[リポジトリ](https://github.com/Knuckles92/OpenWhisper)をもとに、導入手順、音声エンジン、通信の有無、代替を扱います。",
    "metaDescription": "OpenWhisperはMITライセンスの無料アプリで、ローカル音声モデルによる音声入力、ファイル文字起こし、会議メモに対応します。導入手順と代替を紹介。",
    "twitterDescription": "OpenWhisperレビュー：手元の音声モデルで使える、無料でオープンソースの音声入力・ファイル文字起こし・会議メモ。",
    "audience": "Windows、macOS、Linuxで無料のオープンソース音声入力や会議メモを使いたく、どの機能がPC内に留まるかを知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper レビュー",
    "targetKeywords": [
      "openwhisper",
      "openwhisper レビュー",
      "openwhisper アプリ",
      "openwhisper 音声入力",
      "openwhisper オフライン"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisperは、手元の音声エンジンで音声入力、音声ファイルの文字起こし、会議メモまでこなすMITライセンスの無料アプリで、ペアリングした別のパソコンのエンジンも使えます。** AIによる整文、会議の分析、アクション、クラウドエンジンは、選んだサービスに文章や音声を送ります。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenWhisperはオフラインで使えますか?",
        "answer": "音声認識についてははい:[プライバシーページ](https://openwhisper.app/docs/privacy-and-offline/)によると、モデルをダウンロードした後のローカル認識では録音はこのPC内に留まります。AI整形やクラウドエンジンなどほかの機能は、自分のPC上のサーバーに向けない限りネットワークを使います。",
        "bullets": [
          "公式サイトとリポジトリによると、無料でMITライセンス。",
          "Windows 10/11、macOS(Apple Silicon、macOS 14以降)、Linux(Debian、Ubuntu、Arch)。",
          "確認した最新リリース:2.9.27(2026年12月31日公開)。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenWhisperを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenWhisperとは",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "OpenWhisperの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "開発元が示す機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れと権限",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisperは、ローカル音声モデルで音声入力、ファイル文字起こし、会議メモに使える、MITライセンスの無料デスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して話すと、カーソル位置にテキストが貼り付けられます。音声エンジンは、ローカルモデル、自分で動かすサーバー、クラウドサービスから選べます。"
          }
        ],
        "items": [
          "バージョン[2.9.27](https://github.com/Knuckles92/OpenWhisper/releases)は2026年12月31日に公開されており、放置プロジェクトの警告は該当しません。",
          "ライセンスは[MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE)。公式サイトによると無料で、有料のクラウド事業者を選ぶ場合はその料金がかかります。",
          "プライバシー:[プライバシーページ](https://openwhisper.app/docs/privacy-and-offline/)によると、テレメトリ、分析、クラッシュ報告はなく、更新確認は初期設定でオンです。",
          "対応OS:Windows 10/11、Apple SiliconのmacOS(公式サイトではPreview表記)、x86_64のLinux。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOpenWhisperの実機テストを行っていません。このレビューはプロジェクトの公式サイト、ドキュメント、リポジトリ、リリースに基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenWhisperを導入する前に",
        "content": "**ローカル音声認識を選んでも、すべての機能がローカルになるわけではありません。オンにする機能ごとに確認してください。**",
        "items": [
          "[プライバシーページ](https://openwhisper.app/docs/privacy-and-offline/)によると、AI整形、Command Mode、会議のAI分析、アクションは選んだサービスへテキストを送り、API音声エンジンは録音をOpenAI、Google Gemini、Groq、AssemblyAI、Cohere、または自分で運用するサーバーへ送ります。",
          "同ページによると、更新確認は初期設定でオンです。起動時とその後4時間ごとにGitHubへ最新リリースを問い合わせ、送るのはアプリのバージョンだけで、設定でオフにできます。",
          "[インストールガイド](https://openwhisper.app/docs/installation/)によると、Windows版インストーラーは署名されていないため、SmartScreenが警告することがあります。同ガイドは先にSHA-256ハッシュの確認を勧めています。macOS版はバージョン2.9.11以降、署名と公証が行われています。"
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "OpenWhisperとは",
        "content": [
          "**OpenWhisperの用途は3つです:任意のアプリへの音声入力、音声ファイルの文字起こし、ライブ文字起こし付きの会議記録。** 公式サイトには、自分で注釈を付けたスクリーンショットと話した説明を組み合わせるウォークスルー機能も紹介されています。",
          "[OpenWhispr](/ja/power-local-llm/openwhispr-review)や[open-wispr](/ja/power-local-llm/open-wispr-review)とは別のプロジェクトです。ライセンスファイルの著作権者は個人のKnuckles92で、PromptQuorumは公式サイトに独立したプライバシーポリシーや運営者情報のページを見つけられませんでした。プライバシーの情報はドキュメント内にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**リリースページからパッケージをダウンロードするか、ソースから実行します。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "Windows 10/11",
            "入手先": "[リリースページ](https://github.com/Knuckles92/OpenWhisper/releases)のOpenWhisper-Setup-2.9.27.exe、またはAllInOneインストーラー"
          },
          {
            "項目": "macOS(Apple Silicon、14以降)",
            "入手先": "[リリースページ](https://github.com/Knuckles92/OpenWhisper/releases)のOpenWhisper-2.9.27-macos-arm64.dmg"
          },
          {
            "項目": "Linux(x86_64)",
            "入手先": "Debian 12以降とUbuntu 22.04以降は.deb、Arch系は.pkg.tar.zst"
          },
          {
            "項目": "公式サイト",
            "入手先": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "項目": "ドキュメント",
            "入手先": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "独立したポリシーは見つかりません。[ドキュメントのプライバシーページ](https://openwhisper.app/docs/privacy-and-offline/)を参照"
          },
          {
            "項目": "ソースコード",
            "入手先": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper)、MIT"
          }
        ],
        "note": "軽量版インストーラーは初回利用時に音声モデルをダウンロードします。READMEによると、オールインワン版には135 MBの英語モデルが含まれます。公式サイトはmacOS版をPreviewとしており、Intel Macではソースからのみ実行できます。"
      },
      "setup": {
        "id": "setup",
        "title": "OpenWhisperの導入手順",
        "content": [
          "**順序はインストールガイドに沿っています。**"
        ],
        "numberedItems": [
          "最新リリースからお使いのOS向けパッケージ（slim、All-in-one、Client）を取得します。",
          "ファイルのハッシュを`SHA256SUMS.txt`と照合します。",
          "Windows：.exeを実行。macOS：アプリを「アプリケーション」へ。Linux：.debか.pkg.tar.zstを導入します。",
          "macOSではマイク、システム音声の録音、アクセシビリティを許可します。",
          "初期設定かModels & enginesで音声モデルを取得し、音声入力のショートカットを押します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "items": [
          "**Windows：** 10または11の64ビット版。NVIDIAによる高速化は任意の追加コンポーネントです。",
          "**Mac：** Apple Silicon、macOS 14以降。",
          "**Linux：** Debian 12以降、Ubuntu 22.04以降、Arch系、x86_64。",
          "**GPU：** 必須ではありません。Parakeet UnifiedはVulkan経由でAMDやIntelのGPUも使えます。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "items": [
          "**音声エンジン：** Local Whisper、Parakeet、Qwen3-ASR、Nemotron Streaming、Moonshine。対応環境は[モデルガイド](https://openwhisper.app/docs/choosing-a-model/)を参照してください。",
          "**整文：** OllamaやLM Studioなどのローカルサーバーを使えば、文章は手元に残ります。",
          "**最小の英語モデル：** All-in-one版は135 MBのParakeetモデルを含みます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "開発元が示す機能",
        "content": [
          "**各項目は公式サイトとドキュメントの記載です。**"
        ],
        "items": [
          "**音声入力。** グローバルホットキー、対応エンジンでのライブプレビュー、使用中アプリへの自動貼り付け。",
          "**音声エンジン。** ローカルのWhisper、Parakeet、Qwen3-ASR、Nemotron、Moonshine、またはクラウドAPIや自分のサーバー。[モデルガイド](https://openwhisper.app/docs/choosing-a-model/)を参照。",
          "**会議。** マイクとシステム音声をライブ文字起こしし、任意でAI分析も可能。Linuxのシステム音声はプレビューです。",
          "**AI整形。** クラウドモデル、OllamaやLM Studioなどのローカルサーバー、またはコーディングエージェントによる任意のテキスト整形。",
          "**リモートエンジン。** ペアリングした別のPCの音声エンジンを、ローカルネットワークやTailscale経由で使えます。",
          "**APIとMCP。** 初期設定ではオフで、アシスタントが保存済みの文字起こしや会議メモを検索できるようになります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**どこでも音声入力。** ショートカットを押して話すと、作業中のアプリに貼り付けられます。",
          "**日本語の音声入力。** 既定の英語向けエンジンから、Local WhisperやQwen3-ASRなどの多言語エンジンに切り替えます。",
          "**録音の文字起こし。** 音声ファイルを入れてテキストを書き出します。",
          "**会議の記録。** マイクとシステム音声を録り、リアルタイムの文字起こしを追います。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**プロジェクトによると、ローカル音声認識では録音がPC内に留まり、アプリにはテレメトリ、分析、クラッシュ報告がありません。** どの機能がネットワークを使うかは、[プライバシーページ](https://openwhisper.app/docs/privacy-and-offline/)に機能ごとに列挙されています。",
          "localhostのサーバーなら音声はこのPC内に留まります。ネットワーク上の別の場所にあるサーバーはリモート扱いで、会議機能ではホスト型サービスと同じに扱われます。プラグイン、Webhook、アクションは、設定した内容を指定したアドレスへ送ります。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**英語用の既定エンジンで日本語を話す。** 先に多言語エンジンに切り替えます。",
          "**音声認識がローカルなら全部ローカルと思う。** SettingsのHomeで言葉の送り先を確認できます。",
          "**どのLinuxでも自動貼り付けされると思う。** X11とOmarchyに対応し、他のWayland環境では手動で貼り付けます。",
          "**Windowsでハッシュ確認を省く。** インストーラーは未署名なので、「実行」を選ぶ前に照合します。"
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
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "ローカルのWhisperやParakeetモデルを使う音声入力アプリ"
          },
          {
            "アプリ": "[Whispering](/ja/power-local-llm/whispering-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "ローカルモデルまたは選んだクラウドサービスで音声入力"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応OS": "Windows、Mac、Linux、iPhone",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "音声入力と会議メモ。有料プランでクラウド機能が加わる"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenWhisperは無料ですか?",
            "a": "はい。公式サイトとMITライセンスによると無料です。有料のクラウド事業者を選ぶ場合は、その事業者の料金がかかります。"
          },
          {
            "q": "OpenWhisperはMacで動きますか?",
            "a": "はい。[インストールガイド](https://openwhisper.app/docs/installation/)によると、Apple SiliconのmacOS 14以降で動きます。公式サイトはmacOS版をPreviewとしており、Intel Macではソースから実行します。"
          },
          {
            "q": "OpenWhisperとOpenWhisprは同じですか?",
            "a": "いいえ。OpenWhisprは独自のサイトを持つ別のプロジェクトです。[OpenWhisprのレビュー](/ja/power-local-llm/openwhispr-review)を参照してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "OpenWhisperは、Windows、macOS、Linuxで無料のオープンソース音声入力と会議記録を使いたく、機能ごとのネットワーク利用を確認できる方に向いています。",
          "留意点は、macOS版がPreview表記であること、Windows版インストーラーが署名されていないこと、プライバシーの詳細が開発元自身のドキュメントに基づくことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OpenWhisper公式サイト](https://openwhisper.app/) — トップページ、機能、ダウンロード, 2027年1月1日確認.",
          "[プライバシーとオフライン利用](https://openwhisper.app/docs/privacy-and-offline/) — 機能ごとのネットワーク利用, 2026年12月25日確認.",
          "[インストールガイド](https://openwhisper.app/docs/installation/) — 対応OS、権限、署名, 2026年12月25日確認.",
          "[モデルの選び方](https://openwhisper.app/docs/choosing-a-model/) — 音声エンジンと言語, 2026年12月25日確認.",
          "[GitHubリポジトリ](https://github.com/Knuckles92/OpenWhisper) — READMEとMITライセンス, 2027年1月1日確認.",
          "[リリース](https://github.com/Knuckles92/OpenWhisper/releases) — バージョン2.9.27, 2027年1月1日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Handy Review](/ja/power-local-llm/handy-review) — 無料の音声入力アプリ。",
          "[Whispering Review](/ja/power-local-llm/whispering-review) — ローカルまたはクラウドモデルでの音声入力。",
          "[OpenWhispr Review](/ja/power-local-llm/openwhispr-review) — 別の音声入力・会議メモアプリ。",
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisper 评测：免费听写与会议记录应用",
    "seoTitle": "OpenWhisper 评测：免费听写与会议记录应用",
    "intro": "[OpenWhisper](https://openwhisper.app/) 是一款 MIT 许可的免费桌面应用，可在 Windows、macOS 和 Linux 上听写、转写音频文件和记录会议。本文依据官网、文档和[代码仓库](https://github.com/Knuckles92/OpenWhisper)，介绍安装步骤、语音引擎、联网情况和替代工具。",
    "metaDescription": "OpenWhisper 是 MIT 许可的免费应用，用本地语音模型完成听写、音频文件转写和会议记录。本文介绍安装步骤、硬件要求、网络使用和替代工具。",
    "twitterDescription": "OpenWhisper 评测：用自己电脑上的语音模型，免费开源地听写、转写文件和记录会议。",
    "audience": "想在 Windows、macOS 或 Linux 上使用免费开源听写或会议笔记，并想知道哪些功能留在本机的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper 点评",
    "targetKeywords": [
      "openwhisper",
      "openwhisper 点评",
      "openwhisper 应用",
      "openwhisper 听写",
      "openwhisper 离线"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisper 是 MIT 许可的免费应用，用你电脑上的语音引擎完成听写、音频文件转写和会议记录，还能借用另一台已配对电脑的引擎。** AI 润色、会议分析、动作和云端引擎会把文本或音频发送给你选择的服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenWhisper 可以离线使用吗？",
        "answer": "就语音识别而言可以：据[隐私页面](https://openwhisper.app/docs/privacy-and-offline/)，下载模型后，本地识别会让录音留在这台电脑上。AI 润色或云端引擎等其他功能会使用网络，除非你把它们指向自己电脑上的服务器。",
        "bullets": [
          "据官网和代码仓库，免费且采用 MIT 许可证。",
          "Windows 10/11、macOS（Apple Silicon，macOS 14 或更高）和 Linux（Debian、Ubuntu、Arch）。",
          "已阅读的最新版本：2.9.27，发布于 2026 年 12 月 31 日。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 OpenWhisper 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenWhisper 是什么？",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 OpenWhisper",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "开发者列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流与权限",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisper 是一款采用 MIT 许可证的免费桌面应用，用本地语音模型进行听写、文件转写和会议笔记。"
          },
          {
            "type": "plain-terms",
            "text": "按下快捷键说话，文字就会粘贴到光标所在位置。语音引擎由你选择：本地模型、你自己运行的服务器，或云服务。"
          }
        ],
        "items": [
          "版本 [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases) 发布于 2026 年 12 月 31 日，因此不适用项目停更警告。",
          "许可证：[MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE)；据官网免费，选择付费云服务商时按其自身费率收费。",
          "隐私：据其[隐私页面](https://openwhisper.app/docs/privacy-and-offline/)，无遥测、无统计分析、无崩溃报告；更新检查默认开启。",
          "平台：Windows 10/11、Apple Silicon 上的 macOS（官网标注为 Preview）和 x86_64 的 Linux。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实测过 OpenWhisper。本文依据项目官网、文档、代码仓库和发布版本。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenWhisper 之前",
        "content": "**使用本地语音识别并不意味着每个功能都在本地；请逐项检查你开启的功能。**",
        "items": [
          "据[隐私页面](https://openwhisper.app/docs/privacy-and-offline/)，AI 润色、Command Mode、会议 AI 分析和动作会把文本发送到你选择的服务，API 语音引擎则会把录音发送到 OpenAI、Google Gemini、Groq、AssemblyAI、Cohere 或你自己运行的服务器。",
          "同一页面称更新检查默认开启：启动时以及之后每四小时向 GitHub 查询最新版本，只发送应用版本；可在设置中关闭。",
          "据[安装指南](https://openwhisper.app/docs/installation/)，Windows 安装程序未签名，SmartScreen 可能给出警告；该指南建议先核对 SHA-256 哈希。macOS 版本自 2.9.11 起已签名并经过公证。"
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "OpenWhisper 是什么？",
        "content": [
          "**OpenWhisper 承担三项任务：向任何应用听写、转写音频文件，以及带实时转写的会议录制。** 官网还介绍了演示录制功能，可把你标注的截图与口述说明配对。",
          "它与 [OpenWhispr](/zh/power-local-llm/openwhispr-review) 和 [open-wispr](/zh/power-local-llm/open-wispr-review) 不是同一个项目。许可证文件列出的版权所有者是个人 Knuckles92，PromptQuorum 在官网上未找到独立的隐私政策或运营方信息页面；隐私信息位于文档中。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从发布页面下载安装包，或从源代码运行。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Windows 10/11",
            "获取方式": "[发布页面](https://github.com/Knuckles92/OpenWhisper/releases)上的 OpenWhisper-Setup-2.9.27.exe，或 AllInOne 安装程序"
          },
          {
            "选项": "macOS（Apple Silicon，14 以上）",
            "获取方式": "[发布页面](https://github.com/Knuckles92/OpenWhisper/releases)上的 OpenWhisper-2.9.27-macos-arm64.dmg"
          },
          {
            "选项": "Linux（x86_64）",
            "获取方式": "Debian 12+ 和 Ubuntu 22.04+ 用 .deb，Arch 用 .pkg.tar.zst"
          },
          {
            "选项": "官方网站",
            "获取方式": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "选项": "文档",
            "获取方式": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "未找到独立政策；见[文档中的隐私页面](https://openwhisper.app/docs/privacy-and-offline/)"
          },
          {
            "选项": "源代码",
            "获取方式": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper)，MIT"
          }
        ],
        "note": "精简版安装程序在首次使用时下载语音模型；据 README，一体化版本附带一个 135 MB 的英语模型。官网将 macOS 版标为 Preview，Intel Mac 只能从源代码运行。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 OpenWhisper",
        "content": [
          "**顺序依照安装指南。**"
        ],
        "numberedItems": [
          "从最新发布版下载适合你系统的安装包：slim、All-in-one 或 Client。",
          "用 `SHA256SUMS.txt` 核对文件哈希。",
          "Windows：运行 .exe。macOS：把应用拖入“应用程序”。Linux：安装 .deb 或 .pkg.tar.zst。",
          "在 macOS 上允许麦克风、系统音频录制和辅助功能。",
          "在引导设置或 Models & engines 中下载语音模型，然后按听写快捷键。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**Windows：** 64 位的 10 或 11；NVIDIA 加速是可选组件。",
          "**Mac：** Apple Silicon，macOS 14 或更新版本。",
          "**Linux：** Debian 12+、Ubuntu 22.04+ 或基于 Arch 的发行版，x86_64。",
          "**GPU：** 非必需；Parakeet Unified 还可通过 Vulkan 使用 AMD 和 Intel 显卡。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**语音引擎：** Local Whisper、Parakeet、Qwen3-ASR、Nemotron Streaming 和 Moonshine，各平台限制见[模型指南](https://openwhisper.app/docs/choosing-a-model/)。",
          "**文本润色：** 使用 Ollama 或 LM Studio 等本地服务器，文本留在本机。",
          "**最小的英语模型：** All-in-one 版自带 135 MB 的 Parakeet 模型。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发者列出的功能",
        "content": [
          "**每一项都来自官网和文档。**"
        ],
        "items": [
          "**听写。** 全局快捷键、支持引擎上的实时预览，以及自动粘贴到当前应用。",
          "**语音引擎。** 本机的 Whisper、Parakeet、Qwen3-ASR、Nemotron 和 Moonshine，或云 API、你自己的服务器；见[模型指南](https://openwhisper.app/docs/choosing-a-model/)。",
          "**会议。** 麦克风和系统声音的实时转写，可选 AI 分析；Linux 上的系统声音为预览功能。",
          "**AI 润色。** 可选的文本润色，可用云端模型、Ollama 或 LM Studio 等本地服务器，或编码代理。",
          "**远程引擎。** 一台电脑可通过局域网或 Tailscale 使用另一台已配对电脑的语音引擎。",
          "**API 与 MCP。** 默认关闭；开启后助手可搜索已保存的转写和会议笔记。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**随处听写。** 按快捷键说话，文本粘贴到当前应用。",
          "**中文听写。** 从默认的英语引擎切换到 Local Whisper 或 Qwen3-ASR 等多语言引擎。",
          "**转写录音。** 拖入音频文件并导出文本。",
          "**记录会议。** 录制麦克风和系统声音，实时查看文字稿。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**据项目称，本地语音识别让录音留在你的电脑上，应用没有遥测、统计分析或崩溃报告。** [隐私页面](https://openwhisper.app/docs/privacy-and-offline/)逐项列出了哪些功能会使用网络。",
          "localhost 上的服务器会让音频留在这台电脑；网络上其他位置的服务器视为远程，会议功能会把它当作托管服务。插件、Webhook 和动作会把你配置的内容发送到你设定的地址。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**用默认英语引擎听写中文。** 先换成多语言引擎。",
          "**以为语音本地识别就等于全部本地。** 在 Settings 的 Home 查看内容发往哪里。",
          "**指望所有 Linux 桌面都能自动粘贴。** 支持 X11 和 Omarchy，其他 Wayland 桌面需手动粘贴。",
          "**在 Windows 上跳过哈希核对。** 安装程序未签名，选择“仍要运行”前先核对。"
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
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "使用本地 Whisper 或 Parakeet 模型的听写应用"
          },
          {
            "应用": "[Whispering](/zh/power-local-llm/whispering-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "用本地模型或你选的云服务听写"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "Windows、Mac、Linux、iPhone",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "听写与会议笔记；付费方案增加云功能"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenWhisper 免费吗？",
            "a": "免费，据官网和 MIT 许可证；若选择付费云服务商，则按其自身费率收费。"
          },
          {
            "q": "OpenWhisper 能在 Mac 上运行吗？",
            "a": "可以，在 Apple Silicon 上需 macOS 14 或更高，据[安装指南](https://openwhisper.app/docs/installation/)；官网将 macOS 版标为 Preview，Intel Mac 需从源代码运行。"
          },
          {
            "q": "OpenWhisper 和 OpenWhispr 是同一个应用吗？",
            "a": "不是。OpenWhispr 是另一个有独立官网的项目；见 [OpenWhispr 点评](/zh/power-local-llm/openwhispr-review)。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OpenWhisper 适合想在 Windows、macOS 或 Linux 上使用免费开源听写和会议记录，并愿意逐项检查网络使用的人。",
          "需要留意：macOS 版标为 Preview；Windows 安装程序未签名；隐私细节来自开发者自己的文档。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OpenWhisper 官网](https://openwhisper.app/) — 首页、功能与下载, 2027年1月1日阅读.",
          "[隐私与离线使用](https://openwhisper.app/docs/privacy-and-offline/) — 各功能的网络使用, 2026年12月25日阅读.",
          "[安装指南](https://openwhisper.app/docs/installation/) — 平台、权限与签名, 2026年12月25日阅读.",
          "[选择模型](https://openwhisper.app/docs/choosing-a-model/) — 语音引擎与语言, 2026年12月25日阅读.",
          "[GitHub 仓库](https://github.com/Knuckles92/OpenWhisper) — README 与 MIT 许可证, 2027年1月1日阅读.",
          "[发布页面](https://github.com/Knuckles92/OpenWhisper/releases) — 版本 2.9.27, 2027年1月1日阅读."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Handy Review](/zh/power-local-llm/handy-review) — 一款免费听写应用。",
          "[Whispering Review](/zh/power-local-llm/whispering-review) — 用本地或云端模型听写。",
          "[OpenWhispr Review](/zh/power-local-llm/openwhispr-review) — 另一款听写与会议笔记应用。",
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 并排比较语音工具。",
          "[本地 LLM 软件目录](/zh/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة OpenWhisper: إملاء ومحاضر اجتماعات مجانًا",
    "seoTitle": "مراجعة OpenWhisper: إملاء ومحاضر اجتماعات مجانًا",
    "intro": "[OpenWhisper](https://openwhisper.app/) تطبيق مكتبي مجاني برخصة MIT للإملاء وتفريغ الملفات الصوتية وملاحظات الاجتماعات على Windows وmacOS وLinux. تتناول هذه المراجعة التثبيت ومحركات الكلام واستخدام الشبكة والبدائل، استنادًا إلى الموقع والوثائق و[المستودع](https://github.com/Knuckles92/OpenWhisper).",
    "metaDescription": "OpenWhisper تطبيق مجاني برخصة MIT للإملاء وتفريغ الملفات الصوتية وملاحظات الاجتماعات بنماذج محلية. خطوات التثبيت والعتاد والشبكة والبدائل.",
    "twitterDescription": "مراجعة OpenWhisper: إملاء وتفريغ ملفات ومحاضر اجتماعات مجانًا وبمصدر مفتوح، بنماذج كلام على حاسوبك.",
    "audience": "من يريد إملاءً أو تدوين اجتماعات مجانيًّا ومفتوح المصدر على Windows أو macOS أو Linux، ويريد معرفة الميزات التي تبقى على الجهاز.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة openwhisper",
    "targetKeywords": [
      "openwhisper",
      "مراجعة openwhisper",
      "تطبيق openwhisper",
      "إملاء openwhisper",
      "openwhisper دون اتصال"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisper تطبيق مجاني برخصة MIT يغطي الإملاء وتفريغ الملفات الصوتية وملاحظات الاجتماعات بمحركات كلام على حاسوبك، ويمكنه استعارة محرك حاسوب آخر مقترن.** أما تنقيح النص بالذكاء الاصطناعي وتحليلات الاجتماعات والإجراءات والمحركات السحابية فترسل النص أو الصوت إلى الخدمة التي تختارها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OpenWhisper دون اتصال بالإنترنت؟",
        "answer": "بالنسبة إلى التعرّف على الكلام نعم: بحسب [صفحة الخصوصية](https://openwhisper.app/docs/privacy-and-offline/) يُبقي التعرّف المحلي التسجيل على هذا الجهاز بعد تنزيل النموذج. أما الميزات الأخرى مثل تنقيح الذكاء الاصطناعي أو المحرك السحابي فتستخدم الشبكة ما لم توجّهها إلى خادم على جهازك نفسه.",
        "bullets": [
          "مجاني وبترخيص MIT بحسب الموقع والمستودع.",
          "Windows 10/11 وmacOS (Apple Silicon وmacOS 14 أو أحدث) وLinux (Debian وUbuntu وArch).",
          "آخر إصدار قُرئ: 2.9.27، نُشر في 31 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت OpenWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenWhisper؟",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية تثبيت OpenWhisper",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات بحسب المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والأذونات",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisper تطبيق مكتبي مجاني بترخيص MIT للإملاء وتفريغ الملفات وتدوين الاجتماعات بنماذج صوتية محلية."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتكلم فيُلصق النص عند المؤشر. وتختار أنت المحرك الصوتي: نموذجًا محليًّا أو خادمًا تشغّله أو خدمة سحابية."
          }
        ],
        "items": [
          "نُشر الإصدار [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases) في 31 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: [MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE)؛ بحسب الموقع هو مجاني، ويحاسب المزوّد السحابي المدفوع بأسعاره الخاصة.",
          "الخصوصية: بحسب [صفحة الخصوصية](https://openwhisper.app/docs/privacy-and-offline/) لا قياس عن بُعد ولا تحليلات ولا تقارير أعطال؛ وفحص التحديثات مفعّل افتراضيًّا.",
          "المنصات: Windows 10/11 وmacOS على Apple Silicon (موسوم Preview في الموقع) وLinux على x86_64."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق OpenWhisper عمليًا. تستند هذه المراجعة إلى موقع المشروع ووثائقه ومستودعه وإصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenWhisper",
        "content": "**التعرّف المحلي على الكلام لا يجعل كل ميزة محلية؛ افحص كل ميزة تفعّلها.**",
        "items": [
          "بحسب [صفحة الخصوصية](https://openwhisper.app/docs/privacy-and-offline/) ترسل ميزات تنقيح الذكاء الاصطناعي وCommand Mode وتحليل الاجتماعات والإجراءات نصًّا إلى الخدمة التي تختارها، ويرسل محرك الكلام عبر API تسجيلك إلى OpenAI أو Google Gemini أو Groq أو AssemblyAI أو Cohere أو إلى خادم تشغّله بنفسك.",
          "وتذكر الصفحة نفسها أن فحص التحديثات مفعّل افتراضيًّا: يسأل GitHub عن أحدث إصدار عند التشغيل ثم كل أربع ساعات ولا يرسل سوى إصدار التطبيق، ويمكن إيقافه من الإعدادات.",
          "بحسب [دليل التثبيت](https://openwhisper.app/docs/installation/) فإن مثبّت Windows غير موقَّع، لذا قد يحذّر SmartScreen؛ وينصح الدليل بالتحقق من تجزئة SHA-256 أولًا. أما إصدار macOS فموقَّع وموثَّق من الإصدار 2.9.11 فصاعدًا."
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "ما هو OpenWhisper؟",
        "content": [
          "**يؤدي OpenWhisper ثلاث مهام: الإملاء في أي تطبيق، وتفريغ الملفات الصوتية، وتسجيل الاجتماعات مع تفريغ مباشر.** ويضيف الموقع ميزة الجولات التوضيحية التي تقرن لقطات الشاشة التي تعلّم عليها بشرحك المنطوق.",
          "وهو ليس المشروع نفسه الذي يقف خلف [OpenWhispr](/ar/power-local-llm/openwhispr-review) ولا [open-wispr](/ar/power-local-llm/open-wispr-review). يذكر ملف الترخيص فردًا هو Knuckles92 صاحبًا لحقوق النشر، ولم يجد PromptQuorum في الموقع سياسة خصوصية منفصلة ولا صفحة بيانات الجهة المشغّلة؛ ومعلومات الخصوصية موجودة في الوثائق."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل حزمة من صفحة الإصدارات أو شغّل التطبيق من الشيفرة المصدرية.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Windows 10/11",
            "طريقة الحصول عليه": "OpenWhisper-Setup-2.9.27.exe أو مثبّت AllInOne من [صفحة الإصدارات](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "الخيار": "macOS (Apple Silicon، الإصدار 14 فأحدث)",
            "طريقة الحصول عليه": "OpenWhisper-2.9.27-macos-arm64.dmg من [صفحة الإصدارات](https://github.com/Knuckles92/OpenWhisper/releases)"
          },
          {
            "الخيار": "Linux (x86_64)",
            "طريقة الحصول عليه": "ملف deb. لـ Debian 12+ وUbuntu 22.04+، أو pkg.tar.zst. لـ Arch"
          },
          {
            "الخيار": "الموقع الإلكتروني",
            "طريقة الحصول عليه": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "الخيار": "التوثيق",
            "طريقة الحصول عليه": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم نجد سياسة منفصلة؛ راجع [صفحة الخصوصية في الوثائق](https://openwhisper.app/docs/privacy-and-offline/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper)، MIT"
          }
        ],
        "note": "تنزّل المثبّتات الخفيفة النموذج الصوتي عند أول استخدام؛ وبحسب README تضيف النسخة الشاملة نموذجًا إنجليزيًّا بحجم 135 ميغابايت. ويصنّف الموقع إصدار macOS بوصفه Preview، وتشغّله أجهزة Mac ذات معالج Intel من الشيفرة المصدرية فقط."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت OpenWhisper",
        "content": [
          "**يتبع الترتيب دليل التثبيت.**"
        ],
        "numberedItems": [
          "نزّل حزمة نظامك من أحدث إصدار: slim أو All-in-one أو Client.",
          "طابق بصمة الملف مع `SHA256SUMS.txt`.",
          "Windows: شغّل ملف .exe. macOS: اسحب التطبيق إلى التطبيقات. Linux: ثبّت .deb أو .pkg.tar.zst.",
          "على macOS اسمح بالميكروفون وتسجيل صوت النظام وإمكانية الوصول.",
          "نزّل نموذج كلام من الإعداد الموجّه أو Models & engines ثم اضغط اختصار الإملاء."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**Windows:** الإصدار 10 أو 11 بمعمارية 64 بت، وتسريع NVIDIA مكوّن اختياري.",
          "**Mac:** Apple Silicon مع macOS 14 أو أحدث.",
          "**Linux:** Debian 12+ أو Ubuntu 22.04+ أو توزيعة مبنية على Arch، بمعمارية x86_64.",
          "**GPU:** غير مطلوبة، ويستطيع Parakeet Unified استخدام بطاقات AMD وIntel عبر Vulkan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**محركات الكلام:** Local Whisper وParakeet وQwen3-ASR وNemotron Streaming وMoonshine، مع قيود المنصات في [دليل النماذج](https://openwhisper.app/docs/choosing-a-model/).",
          "**تنقيح النص:** خادم محلي مثل Ollama أو LM Studio يبقي النص على جهازك.",
          "**أصغر نموذج إنجليزي:** تتضمن نسخة All-in-one نموذج Parakeet بحجم 135 ميغابايت."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب المطوّر",
        "content": [
          "**كل نقطة مأخوذة من الموقع والوثائق.**"
        ],
        "items": [
          "**الإملاء.** اختصار عام ومعاينة مباشرة على المحركات المدعومة ولصق تلقائي في التطبيق النشط.",
          "**المحركات الصوتية.** Whisper وParakeet وQwen3-ASR وNemotron وMoonshine محليًّا، أو واجهة API سحابية أو خادم تشغّله بنفسك؛ راجع [دليل النماذج](https://openwhisper.app/docs/choosing-a-model/).",
          "**الاجتماعات.** الميكروفون وصوت النظام مع تفريغ مباشر وتحليل اختياري بالذكاء الاصطناعي؛ وصوت النظام على Linux معاينة.",
          "**تنقيح الذكاء الاصطناعي.** تنقيح اختياري للنص بنموذج سحابي أو بخادم محلي مثل Ollama أو LM Studio أو بوكيل برمجة.",
          "**المحرك البعيد.** يمكن لجهاز استخدام المحرك الصوتي لجهاز آخر مقترن عبر الشبكة المحلية أو Tailscale.",
          "**API وMCP.** معطّلان افتراضيًّا؛ ويتيحان لمساعد البحث في التفريغات وملاحظات الاجتماعات المحفوظة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**الإملاء في أي تطبيق.** اضغط الاختصار وتحدث فيُلصق النص في التطبيق النشط.",
          "**الإملاء بالعربية.** انتقل من المحرك الإنجليزي الافتراضي إلى محرك متعدد اللغات مثل Local Whisper أو Qwen3-ASR.",
          "**تفريغ التسجيلات.** أضف ملفات صوتية وصدّر النص.",
          "**متابعة اجتماع.** سجّل الميكروفون وصوت النظام واقرأ النص مباشرة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**بحسب المشروع يُبقي التعرّف المحلي على الكلام التسجيل على جهازك، وليس في التطبيق قياس عن بُعد ولا تحليلات ولا تقارير أعطال.** وتسرد [صفحة الخصوصية](https://openwhisper.app/docs/privacy-and-offline/) ميزةً ميزةً ما يستخدم الشبكة.",
          "الخادم على localhost يُبقي الصوت على هذا الجهاز؛ أما الخادم في موضع آخر من شبكتك فيُعدّ بعيدًا، وتعامله ميزات الاجتماعات كخدمة مستضافة. وترسل الإضافات وWebhook والإجراءات ما تضبطه إلى العناوين التي تحددها."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الإملاء بلغة أخرى بالمحرك الإنجليزي الافتراضي.** بدّل إلى محرك متعدد اللغات أولًا.",
          "**الظن أن التعرف المحلي يعني أن كل شيء محلي.** تعرض Settings ثم Home وجهة كلماتك.",
          "**توقّع اللصق التلقائي على كل سطح مكتب Linux.** يدعم X11 وOmarchy، وفي غيرهما من Wayland الصق يدويًا.",
          "**تخطي التحقق على Windows.** المثبّت غير موقَّع، فتحقق قبل «التشغيل على أي حال»."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق إملاء بنماذج Whisper أو Parakeet محلية"
          },
          {
            "التطبيق": "[Whispering](/ar/power-local-llm/whispering-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "إملاء بنماذج محلية أو بخدمة سحابية تختارها"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "المنصات": "Windows وMac وLinux وiPhone",
            "السعر / الترخيص": "مجاني جزئيًّا / MIT",
            "الفرق الرئيسي": "إملاء وملاحظات اجتماعات؛ والخطط المدفوعة تضيف ميزات سحابية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenWhisper مجاني؟",
            "a": "نعم بحسب الموقع وترخيص MIT؛ وإذا اخترت مزوّدًا سحابيًّا مدفوعًا فتسري أسعاره الخاصة."
          },
          {
            "q": "هل يعمل OpenWhisper على Mac؟",
            "a": "نعم على Apple Silicon مع macOS 14 أو أحدث بحسب [دليل التثبيت](https://openwhisper.app/docs/installation/)؛ ويصنّف الموقع إصدار macOS بوصفه Preview، وتشغّله أجهزة Intel من الشيفرة المصدرية."
          },
          {
            "q": "هل OpenWhisper هو نفسه OpenWhispr؟",
            "a": "لا. OpenWhispr مشروع منفصل له موقعه الخاص؛ راجع [مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب OpenWhisper من يريد إملاءً مفتوح المصدر مجانيًّا وتسجيل اجتماعات على Windows أو macOS أو Linux ولا يمانع فحص استخدام الشبكة لكل ميزة.",
          "التحفظات: إصدار macOS موسوم Preview، ومثبّت Windows غير موقَّع، وتفاصيل الخصوصية مأخوذة من وثائق المطوّر نفسه."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع OpenWhisper](https://openwhisper.app/) — الصفحة الرئيسية والميزات والتنزيلات, قُرئ في 1 يناير 2027.",
          "[الخصوصية والاستخدام دون اتصال](https://openwhisper.app/docs/privacy-and-offline/) — استخدام الشبكة لكل ميزة, قُرئ في 25 ديسمبر 2026.",
          "[دليل التثبيت](https://openwhisper.app/docs/installation/) — المنصات والأذونات والتوقيع, قُرئ في 25 ديسمبر 2026.",
          "[اختيار النموذج](https://openwhisper.app/docs/choosing-a-model/) — المحركات الصوتية واللغات, قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/Knuckles92/OpenWhisper) — README وترخيص MIT, قُرئ في 1 يناير 2027.",
          "[الإصدارات](https://github.com/Knuckles92/OpenWhisper/releases) — الإصدار 2.9.27, قُرئ في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[Handy Review](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني.",
          "[Whispering Review](/ar/power-local-llm/whispering-review) — إملاء بنماذج محلية أو سحابية.",
          "[OpenWhispr Review](/ar/power-local-llm/openwhispr-review) — تطبيق آخر للإملاء وملاحظات الاجتماعات.",
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenWhisper 리뷰: 무료 받아쓰기와 회의록 앱",
    "seoTitle": "OpenWhisper 리뷰: 무료 받아쓰기와 회의록 앱",
    "intro": "[OpenWhisper](https://openwhisper.app/)는 Windows, macOS, Linux에서 받아쓰기, 오디오 파일 전사, 회의 노트를 처리하는 MIT 라이선스 무료 데스크톱 앱입니다. 이 리뷰는 웹사이트, 문서, [저장소](https://github.com/Knuckles92/OpenWhisper)를 바탕으로 설치, 음성 엔진, 네트워크 사용, 대안을 다룹니다.",
    "metaDescription": "OpenWhisper는 MIT 라이선스의 무료 앱으로 로컬 음성 모델로 받아쓰기, 파일 전사, 회의 노트를 처리합니다. 설치 방법, 하드웨어, 대안을 정리했습니다.",
    "twitterDescription": "OpenWhisper 리뷰: 내 컴퓨터의 음성 모델로 쓰는 무료 오픈소스 받아쓰기·파일 전사·회의 노트.",
    "audience": "Windows, macOS, Linux에서 무료 오픈소스 받아쓰기나 회의 노트를 쓰고 싶고, 어떤 기능이 PC 안에 머무는지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openwhisper 리뷰",
    "targetKeywords": [
      "openwhisper",
      "openwhisper 리뷰",
      "openwhisper 앱",
      "openwhisper 받아쓰기",
      "openwhisper 오프라인"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Windows",
      "Mac",
      "Linux"
    ],
    "leadAnswerBlock": "**OpenWhisper는 내 컴퓨터의 음성 엔진으로 받아쓰기, 오디오 파일 전사, 회의 노트를 처리하고, 페어링한 다른 컴퓨터의 엔진도 빌려 쓸 수 있는 MIT 라이선스 무료 앱입니다.** AI 다듬기, 회의 분석, 액션, 클라우드 엔진은 선택한 서비스로 텍스트나 오디오를 보냅니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenWhisper는 오프라인으로 쓸 수 있나요?",
        "answer": "음성 인식은 가능합니다. [개인정보 페이지](https://openwhisper.app/docs/privacy-and-offline/)에 따르면 모델을 내려받은 뒤 로컬 인식을 쓰면 녹음이 이 컴퓨터에 머뭅니다. AI 정리나 클라우드 엔진 같은 다른 기능은 자신의 컴퓨터에 있는 서버로 지정하지 않으면 네트워크를 사용합니다.",
        "bullets": [
          "공식 웹사이트와 저장소에 따르면 무료이며 MIT 라이선스입니다.",
          "Windows 10/11, macOS(Apple Silicon, macOS 14 이상), Linux(Debian, Ubuntu, Arch).",
          "확인한 최신 릴리스: 2.9.27(2026년 12월 31일 공개)."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenWhisper 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenWhisper 소개",
        "anchor": "what-is-openwhisper"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "OpenWhisper 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "개발사가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "OpenWhisper는 로컬 음성 모델로 받아쓰기, 파일 전사, 회의 노트를 지원하는 MIT 라이선스 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 말하면 커서 위치에 텍스트가 붙여 넣어집니다. 음성 엔진은 로컬 모델, 직접 운영하는 서버, 클라우드 서비스 중에서 고릅니다."
          }
        ],
        "items": [
          "버전 [2.9.27](https://github.com/Knuckles92/OpenWhisper/releases)는 2026년 12월 31일에 공개되어 방치된 프로젝트 경고는 해당하지 않습니다.",
          "라이선스는 [MIT](https://github.com/Knuckles92/OpenWhisper/blob/main/LICENSE)입니다. 공식 웹사이트에 따르면 무료이며, 유료 클라우드 제공업체를 고르면 그쪽 요금이 적용됩니다.",
          "개인정보: [개인정보 페이지](https://openwhisper.app/docs/privacy-and-offline/)에 따르면 텔레메트리, 분석, 충돌 보고가 없으며 업데이트 확인은 기본으로 켜져 있습니다.",
          "플랫폼: Windows 10/11, Apple Silicon의 macOS(웹사이트에서는 Preview로 표시), x86_64 Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 OpenWhisper를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트 웹사이트, 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenWhisper 설치 전에",
        "content": "**로컬 음성 인식을 쓴다고 모든 기능이 로컬이 되는 것은 아닙니다. 켜는 기능마다 확인하세요.**",
        "items": [
          "[개인정보 페이지](https://openwhisper.app/docs/privacy-and-offline/)에 따르면 AI 정리, Command Mode, 회의 AI 분석, 액션은 선택한 서비스로 텍스트를 보내며, API 음성 엔진은 녹음을 OpenAI, Google Gemini, Groq, AssemblyAI, Cohere 또는 직접 운영하는 서버로 보냅니다.",
          "같은 페이지에 따르면 업데이트 확인은 기본으로 켜져 있습니다. 실행할 때와 이후 4시간마다 GitHub에 최신 릴리스를 묻고 앱 버전만 보내며, 설정에서 끌 수 있습니다.",
          "[설치 가이드](https://openwhisper.app/docs/installation/)에 따르면 Windows 설치 파일은 서명되지 않아 SmartScreen이 경고할 수 있으며, 가이드는 먼저 SHA-256 해시를 확인하라고 안내합니다. macOS 빌드는 2.9.11부터 서명과 공증이 적용됩니다."
        ]
      },
      "overview": {
        "id": "what-is-openwhisper",
        "title": "OpenWhisper 소개",
        "content": [
          "**OpenWhisper는 세 가지 일을 합니다. 어떤 앱에든 받아쓰기, 오디오 파일 전사, 실시간 전사를 곁들인 회의 녹음입니다.** 웹사이트는 직접 표시한 스크린샷과 말로 한 설명을 짝지어 주는 워크스루 기능도 소개합니다.",
          "[OpenWhispr](/ko/power-local-llm/openwhispr-review)나 [open-wispr](/ko/power-local-llm/open-wispr-review)와는 다른 프로젝트입니다. 라이선스 파일의 저작권자는 개인인 Knuckles92이며, PromptQuorum은 웹사이트에서 별도의 개인정보 처리방침이나 운영자 정보 페이지를 찾지 못했습니다. 개인정보 관련 내용은 문서에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**릴리스 페이지에서 패키지를 받거나 소스에서 실행합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows 10/11",
            "받는 방법": "[릴리스 페이지](https://github.com/Knuckles92/OpenWhisper/releases)의 OpenWhisper-Setup-2.9.27.exe 또는 AllInOne 설치 파일"
          },
          {
            "항목": "macOS(Apple Silicon, 14 이상)",
            "받는 방법": "[릴리스 페이지](https://github.com/Knuckles92/OpenWhisper/releases)의 OpenWhisper-2.9.27-macos-arm64.dmg"
          },
          {
            "항목": "Linux(x86_64)",
            "받는 방법": "Debian 12+와 Ubuntu 22.04+는 .deb, Arch는 .pkg.tar.zst"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[openwhisper.app](https://openwhisper.app/)"
          },
          {
            "항목": "문서",
            "받는 방법": "[openwhisper.app/docs](https://openwhisper.app/docs/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "별도의 방침을 찾지 못했습니다. [문서의 개인정보 페이지](https://openwhisper.app/docs/privacy-and-offline/)를 참고하세요"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[Knuckles92/OpenWhisper](https://github.com/Knuckles92/OpenWhisper), MIT"
          }
        ],
        "note": "경량 설치 파일은 처음 사용할 때 음성 모델을 내려받습니다. README에 따르면 올인원 빌드에는 135 MB 영어 모델이 들어 있습니다. 웹사이트는 macOS 빌드를 Preview로 표시하며, Intel Mac에서는 소스로만 실행할 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "OpenWhisper 설치 방법",
        "content": [
          "**순서는 설치 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          "최신 릴리스에서 내 시스템용 패키지(slim, All-in-one, Client)를 받습니다.",
          "파일 해시를 `SHA256SUMS.txt`와 대조합니다.",
          "Windows: .exe 실행. macOS: 앱을 응용 프로그램으로 이동. Linux: .deb 또는 .pkg.tar.zst 설치.",
          "macOS에서는 마이크, 시스템 오디오 녹음, 손쉬운 사용을 허용합니다.",
          "안내 설정이나 Models & engines에서 음성 모델을 받고 받아쓰기 단축키를 누릅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**Windows:** 64비트 10 또는 11. NVIDIA 가속은 선택 구성 요소입니다.",
          "**Mac:** Apple Silicon, macOS 14 이상.",
          "**Linux:** Debian 12+, Ubuntu 22.04+ 또는 Arch 계열, x86_64.",
          "**GPU:** 필수가 아닙니다. Parakeet Unified는 Vulkan으로 AMD와 Intel GPU도 씁니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**음성 엔진:** Local Whisper, Parakeet, Qwen3-ASR, Nemotron Streaming, Moonshine. 플랫폼 제한은 [모델 가이드](https://openwhisper.app/docs/choosing-a-model/)를 참고하세요.",
          "**텍스트 다듬기:** Ollama나 LM Studio 같은 로컬 서버를 쓰면 텍스트가 내 컴퓨터에 남습니다.",
          "**가장 작은 영어 모델:** All-in-one 빌드에는 135 MB Parakeet 모델이 포함됩니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 밝힌 기능",
        "content": [
          "**각 항목은 웹사이트와 문서에서 가져온 것입니다.**"
        ],
        "items": [
          "**받아쓰기.** 전역 단축키, 지원 엔진의 실시간 미리보기, 활성 앱으로 자동 붙여넣기.",
          "**음성 엔진.** 로컬의 Whisper, Parakeet, Qwen3-ASR, Nemotron, Moonshine 또는 클라우드 API, 직접 운영하는 서버. [모델 가이드](https://openwhisper.app/docs/choosing-a-model/) 참고.",
          "**회의.** 마이크와 시스템 오디오를 실시간 전사하고 선택적으로 AI 분석을 붙일 수 있습니다. Linux의 시스템 오디오는 미리보기입니다.",
          "**AI 정리.** 클라우드 모델, Ollama나 LM Studio 같은 로컬 서버, 코딩 에이전트로 하는 선택적 텍스트 정리.",
          "**원격 엔진.** 한 컴퓨터가 페어링된 다른 컴퓨터의 음성 엔진을 로컬 네트워크나 Tailscale로 사용할 수 있습니다.",
          "**API와 MCP.** 기본은 꺼짐이며, 켜면 어시스턴트가 저장된 전사와 회의 노트를 검색할 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**어디서나 받아쓰기.** 단축키를 누르고 말하면 사용 중인 앱에 붙여 넣어집니다.",
          "**한국어 받아쓰기.** 기본 영어 엔진에서 Local Whisper나 Qwen3-ASR 같은 다국어 엔진으로 바꿉니다.",
          "**녹음 전사.** 오디오 파일을 넣고 텍스트로 내보냅니다.",
          "**회의 기록.** 마이크와 시스템 소리를 녹음하며 실시간 전사를 확인합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**프로젝트에 따르면 로컬 음성 인식은 녹음을 컴퓨터에 두며, 앱에는 텔레메트리, 분석, 충돌 보고가 없습니다.** 어떤 기능이 네트워크를 쓰는지는 [개인정보 페이지](https://openwhisper.app/docs/privacy-and-offline/)에 기능별로 나열되어 있습니다.",
          "localhost의 서버는 오디오를 이 컴퓨터에 머물게 합니다. 네트워크의 다른 위치에 있는 서버는 원격으로 취급되며, 회의 기능은 이를 호스팅 서비스처럼 다룹니다. 플러그인, 웹훅, 액션은 설정한 내용을 지정한 주소로 보냅니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**기본 영어 엔진으로 한국어를 말하기.** 먼저 다국어 엔진으로 바꾸세요.",
          "**음성 인식이 로컬이면 전부 로컬이라고 생각하기.** Settings의 Home에서 말이 어디로 가는지 확인합니다.",
          "**모든 Linux 데스크톱에서 자동 붙여넣기를 기대하기.** X11과 Omarchy를 지원하며, 다른 Wayland에서는 직접 붙여 넣습니다.",
          "**Windows에서 해시 확인 생략.** 설치 파일은 서명되지 않았으니 \"실행\" 전에 확인하세요."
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
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper나 Parakeet 모델을 쓰는 받아쓰기 앱"
          },
          {
            "앱": "[Whispering](/ko/power-local-llm/whispering-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "로컬 모델이나 선택한 클라우드 서비스로 받아쓰기"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "Windows, Mac, Linux, iPhone",
            "가격 / 라이선스": "프리미엄 / MIT",
            "주요 차이": "받아쓰기와 회의 노트. 유료 플랜은 클라우드 기능 추가"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenWhisper는 무료인가요?",
            "a": "네. 공식 웹사이트와 MIT 라이선스에 따르면 무료입니다. 유료 클라우드 제공업체를 고르면 그쪽 요금이 적용됩니다."
          },
          {
            "q": "OpenWhisper는 Mac에서 실행되나요?",
            "a": "네. [설치 가이드](https://openwhisper.app/docs/installation/)에 따르면 Apple Silicon에서 macOS 14 이상이 필요합니다. 웹사이트는 macOS 빌드를 Preview로 표시하며, Intel Mac에서는 소스로 실행합니다."
          },
          {
            "q": "OpenWhisper와 OpenWhispr는 같은 앱인가요?",
            "a": "아니요. OpenWhispr는 별도 웹사이트를 가진 다른 프로젝트입니다. [OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review)를 참고하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "OpenWhisper는 Windows, macOS, Linux에서 무료 오픈소스 받아쓰기와 회의 녹음을 원하고 기능별 네트워크 사용을 확인할 수 있는 분께 맞습니다.",
          "유의할 점: macOS 빌드는 Preview로 표시되며, Windows 설치 파일은 서명되지 않았고, 개인정보 관련 내용은 개발자 본인의 문서에 근거합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OpenWhisper 웹사이트](https://openwhisper.app/) — 홈, 기능, 다운로드, 2027년 1월 1일 확인.",
          "[개인정보와 오프라인 사용](https://openwhisper.app/docs/privacy-and-offline/) — 기능별 네트워크 사용, 2026년 12월 25일 확인.",
          "[설치 가이드](https://openwhisper.app/docs/installation/) — 플랫폼, 권한, 서명, 2026년 12월 25일 확인.",
          "[모델 선택](https://openwhisper.app/docs/choosing-a-model/) — 음성 엔진과 언어, 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/Knuckles92/OpenWhisper) — README와 MIT 라이선스, 2027년 1월 1일 확인.",
          "[릴리스](https://github.com/Knuckles92/OpenWhisper/releases) — 버전 2.9.27, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Handy Review](/ko/power-local-llm/handy-review) — 무료 받아쓰기 앱.",
          "[Whispering Review](/ko/power-local-llm/whispering-review) — 로컬 또는 클라우드 모델로 받아쓰기.",
          "[OpenWhispr Review](/ko/power-local-llm/openwhispr-review) — 다른 받아쓰기·회의 노트 앱.",
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
