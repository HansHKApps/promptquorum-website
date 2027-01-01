// Jarvis by isair Review (local desktop voice assistant; NOT the Reezxy "Jarvis" covered by jarvis-mac-review)
// Slug: isair-jarvis-review
// Companion to: jarvis-mac-review, openvoiceos-review, home-assistant-assist-review, leon-ai-review
// Sources (all read 2026-12-25, no hands-on testing): barissencan.com/jarvis (home, privacy, getting-started; robots.txt empty),
// github.com/isair/jarvis (README, LICENSE, releases, commits, issues 172 and 1308). No founder badge. Free for non-commercial use: no prices.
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
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ilyssa-software.github.io/jarvis/",
    "nugget": {
      "angle": "joins a conversation when named",
      "fact": "Address Jarvis by name anywhere in a sentence; it joins the conversation using a temporary local transcript of nearby speech.",
      "sourceUrl": "https://github.com/isair/jarvis#readme",
      "readDate": "2027-01-01"
    },
    "title": "Jarvis by isair Review: A Local Voice Assistant That Joins In",
    "seoTitle": "Jarvis by isair Review: Local Voice AI That Joins In",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/) by Baris Sencan (GitHub user isair) is a voice and text assistant for macOS, Windows and Linux that runs speech recognition, a language model and speech output on hardware you control. It is free for non-commercial use. The latest release is 2.10.1 of 20 December 2026. Many unrelated products share the name; this page is about isair/jarvis only.",
    "metaDescription": "Jarvis by isair is a local voice assistant you can name mid-sentence, with memory on your computer. Setup, models, licence and limits for each system.",
    "twitterDescription": "Jarvis by isair review: a local voice assistant you can name mid-sentence, with memory stored on your own computer.",
    "audience": "People who want a local voice assistant on a desktop computer and need to know its platform limits and licence first.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis local ai assistant",
      "jarvis voice assistant ollama",
      "jarvis download",
      "local voice assistant desktop"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/) is a local voice assistant that can join a conversation: say its name anywhere in a sentence and it answers using what was just said.** **Speech recognition, chat model and memory can run on your own computer.**",
    "quickAnswerTop": {
      "en": {
        "question": "What is special about Jarvis by isair?",
        "answer": "You can address it by name in the middle of a conversation, and it uses a short temporary transcript of nearby speech to answer in context.",
        "bullets": [
          "Free for personal and other non-commercial use; commercial use needs a separate licence.",
          "Downloads for macOS (Apple Silicon and Intel), Windows x64 and Linux x64.",
          "Uses Ollama or an OpenAI-compatible server such as LM Studio.",
          "Release 2.10.1, dated 20 December 2026."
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
        "label": "Before You Install Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Jarvis",
        "anchor": "setup"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Data Flow and Privacy",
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
            "text": "Jarvis is a desktop assistant you address by name, which answers by voice or text using models on your machine."
          },
          {
            "type": "plain-terms",
            "text": "It can listen in a room, keep a short temporary transcript, and answer when you ask it what it thinks."
          }
        ],
        "items": [
          "Maintenance: release 2.10.1 and commits on 20 December 2026, so no stale-project warning applies.",
          "Models: Ollama or an OpenAI-compatible server, plus local speech recognition and Piper voices.",
          "Licence: a custom non-commercial licence, not an open-source one.",
          "Memory: a diary and knowledge graph stored on your computer, per the project."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Jarvis. This review rests on the official site, repository and licence."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Jarvis",
        "content": "**Check your operating system and your intended use first.**",
        "items": [
          "Dictation is unavailable on macOS 26+ ([project issue](https://github.com/isair/jarvis/issues/172)); on Linux it needs X11, with limited Wayland support.",
          "The [licence](https://github.com/isair/jarvis/blob/main/LICENSE) permits non-commercial use only; business use needs a separate commercial licence.",
          "Windows: a [user report](https://github.com/isair/jarvis/issues/1308) from 17 December 2026 says the unsigned build was blocked by an enforced Application Control policy.",
          "While voice listening is on, a short rolling transcript includes nearby speech. Tell people in the room, and pause listening when needed.",
          "Alternatives: [Jarvis for Mac](/power-local-llm/jarvis-mac-review) (a different project), [OpenVoiceOS](/power-local-llm/openvoiceos-review) or [Home Assistant Assist](/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "What Is Jarvis?",
        "content": [
          "**Jarvis is meant to join a conversation: you say its name anywhere in a sentence and follow up naturally.** A floating face, a tray menu and a text chat window belong to the app.",
          "The project lists web search, weather, screenshot text recognition, file access, timers, MCP tools and optional dictation. The project says it is developed primarily on macOS, so Windows and Linux behaviour may differ."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Jarvis is downloaded from GitHub Releases as an archive you extract and run.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Details": "Zip for Apple Silicon or Intel; move to Applications, then right-click and Open"
          },
          {
            "Item": "Windows",
            "Details": "x64 zip; extract and run Jarvis.exe"
          },
          {
            "Item": "Linux",
            "Details": "x64 tar.gz, built on Ubuntu 24.04"
          },
          {
            "Item": "Download",
            "Details": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Item": "Website",
            "Details": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "Item": "Privacy page",
            "Details": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "Release 2.10.1 of 20 December 2026. A setup wizard helps you pick speech and chat models and a model server."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Jarvis",
        "content": [
          "**The steps follow the README.**"
        ],
        "numberedItems": [
          "Download the archive for your system from GitHub Releases and extract it.",
          "macOS: move the app to Applications, then right-click and choose Open. Windows: run Jarvis.exe. Linux: run ./Jarvis/Jarvis.",
          "In the setup wizard, choose Ollama or an OpenAI-compatible server such as LM Studio, plus a speech recognition model.",
          "Allow microphone access and wait for the first model downloads.",
          "When it reports that it is listening, say “Jarvis, help me think through my day.”"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the project’s own pages.**"
        ],
        "items": [
          "**Voice and text chat** that share one conversation; text replies are silent.",
          "**Local memory** you can browse in a Memory Viewer.",
          "**Dictation** into other apps with a hotkey, where supported.",
          "**MCP servers** for browser automation, smart-home control and other tools.",
          "**Spoken stop commands** and an optional “shhh” sound to interrupt a reply."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Ask into a discussion.** “Jarvis, what do you think?” draws on the recent talk.",
          "**Recall.** Ask about past conversations and browse them in the Memory Viewer.",
          "**Type instead.** Right-click the face and open Chat; text replies are silent.",
          "**Add tools.** Connect MCP servers, for example for browser automation or smart-home control."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": [
          "**Memory needs depend on the models you choose.**"
        ],
        "items": [
          "The README’s default chat model is gemma4:e4b, with smaller options for limited hardware.",
          "Speech recognition and, if different, a second fast model also need memory.",
          "Source installations need Python 3.11 or later; the release archives do not require it.",
          "Model downloads need a connection once; web search and weather need it while in use."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Smaller hardware:** `qwen3.5:0.8b`",
          "**Constrained memory:** `gemma4:e2b`",
          "**Default:** `gemma4:e4b`",
          "**Larger local setup:** `qwen3.8:27b`",
          "**Speech:** Whisper in multilingual mode by default, and Piper voices; the default voice is British English ([configuration guide](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The project says speech recognition, models, speech output and memory can all run on your computer, and no cloud AI service is required.** A model endpoint you set elsewhere receives the requests sent to it; see the [privacy page](https://ilyssa-software.github.io/jarvis/privacy/).",
          "The README states that sensitive information is redacted before it reaches model context or the saved diary, and that web tools, MCP integrations, model downloads and update checks can use the network. Its settings for reducing network access are not a firewall."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The redaction and network settings are the project’s own description; check them yourself before relying on them with sensitive material."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Choosing a headset’s playback device.** Select its microphone profile in Settings.",
          "**Keeping a Whisper model that does not fit.** If memory runs out, close apps or pick a smaller one and restart.",
          "**Treating “web search off” as a firewall.** Update checks and other tools can still use the network.",
          "**Using it at work on the free terms.** Commercial use needs a separate licence."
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
            "App": "[Jarvis for Mac](/power-local-llm/jarvis-mac-review)",
            "Platforms": "macOS",
            "Price / license": "Free / see review",
            "Key difference": "A different, macOS-only project with the same name"
          },
          {
            "App": "[OpenVoiceOS](/power-local-llm/openvoiceos-review)",
            "Platforms": "Linux, macOS, Raspberry Pi, Docker",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Community voice platform for Linux and Raspberry Pi"
          },
          {
            "App": "[Home Assistant Assist](/power-local-llm/home-assistant-assist-review)",
            "Platforms": "Home Assistant, Android, iOS",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Voice assistant inside a smart-home system"
          },
          {
            "App": "[Leon](/power-local-llm/leon-ai-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source personal assistant framework"
          }
        ],
        "note": "Check each project’s current licence and requirements."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is this the same as the Jarvis for Mac app?",
            "a": "No. That app is a separate project by another developer. This page covers isair/jarvis."
          },
          {
            "q": "Can I use Jarvis at work?",
            "a": "The licence allows non-commercial use for free. Commercial use requires a separate licence from the copyright holder, so ask before using it for work."
          },
          {
            "q": "Is there a phone app?",
            "a": "No. The project lists the lack of a mobile app as a known limitation."
          },
          {
            "q": "Can I use my own model server?",
            "a": "Yes. Setup connects Ollama or an OpenAI-compatible server you already run, such as LM Studio, oMLX or llama.cpp."
          },
          {
            "q": "Is Jarvis free?",
            "a": "Yes for personal, educational, research and other non-commercial use. Commercial use needs a separate licence from the copyright holder."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Jarvis is a frequently updated, privacy-minded voice assistant with a clear list of its own limits. It suits personal users with a reasonably capable computer who want conversation-aware voice chat on local models. Look elsewhere if you need dictation on macOS 26 or later, commercial use without a separate licence, or a signed build for a locked-down Windows machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Jarvis website](https://ilyssa-software.github.io/jarvis/), [privacy page](https://ilyssa-software.github.io/jarvis/privacy/) and [setup page](https://ilyssa-software.github.io/jarvis/getting-started/), read 1 January 2027.",
          "[README](https://github.com/isair/jarvis) and [release 2.10.1](https://github.com/isair/jarvis/releases), read 1 January 2027.",
          "[Licence](https://github.com/isair/jarvis/blob/main/LICENSE), read 1 January 2027.",
          "Project issues [172](https://github.com/isair/jarvis/issues/172) and [1308](https://github.com/isair/jarvis/issues/1308), read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Jarvis for Mac Review](/power-local-llm/jarvis-mac-review) — the other app with this name.",
          "[OpenVoiceOS Review](/power-local-llm/openvoiceos-review) — community voice platform.",
          "[Leon Review](/power-local-llm/leon-ai-review) — personal assistant framework.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Jarvis by isair Review: A Local Voice Assistant That Joins In",
      "description": "Jarvis by isair is a local voice assistant you can name mid-sentence, with memory on your computer. Setup, models, licence and limits for each system.",
      "url": "https://www.promptquorum.com/power-local-llm/isair-jarvis-review",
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
        "audienceType": "People evaluating a local voice assistant for the desktop"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Jarvis"
        },
        {
          "@type": "Thing",
          "name": "Voice assistant"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/isair-jarvis-review"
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
          "name": "Jarvis Review",
          "item": "https://www.promptquorum.com/power-local-llm/isair-jarvis-review"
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
    "title": "Jarvis by isair Review: lokaler Sprachassistent, der mitredet",
    "seoTitle": "Jarvis by isair Review: lokale Sprach-KI, die mitredet",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/) von Baris Sencan (GitHub-Nutzer isair) ist ein Sprach- und Textassistent für macOS, Windows und Linux, der Spracherkennung, Sprachmodell und Sprachausgabe auf Ihrer Hardware ausführt. Für nicht kommerzielle Nutzung ist er kostenlos. Die neueste Version ist 2.10.1 vom 20. Dezember 2026. Viele unabhängige Produkte tragen denselben Namen; diese Seite behandelt nur isair/jarvis.",
    "metaDescription": "Jarvis by isair ist ein lokaler Sprachassistent, den Sie mitten im Satz ansprechen, mit Gedächtnis auf Ihrem Rechner. Einrichtung, Modelle, Lizenz.",
    "twitterDescription": "Jarvis by isair Review: lokaler Sprachassistent, den Sie mitten im Satz ansprechen, mit Gedächtnis auf dem eigenen Rechner.",
    "audience": "Für alle, die einen lokalen Sprachassistenten am Rechner wollen und vorab Plattformgrenzen und Lizenz kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair Review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis lokaler ki assistent",
      "jarvis sprachassistent ollama",
      "jarvis download",
      "lokaler sprachassistent pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/) ist ein lokaler Sprachassistent, der sich ins Gespräch einklinkt: Nennen Sie seinen Namen irgendwo im Satz, und er antwortet mit Bezug auf das eben Gesagte.** **Spracherkennung, Chatmodell und Gedächtnis können auf Ihrem Rechner laufen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was ist das Besondere an Jarvis by isair?",
        "answer": "Sie können ihn mitten im Gespräch beim Namen ansprechen; er nutzt eine kurze, temporäre Mitschrift der Umgebung, um passend zu antworten.",
        "bullets": [
          "Kostenlos für private und andere nicht kommerzielle Nutzung; kommerziell ist eine eigene Lizenz nötig.",
          "Downloads für macOS (Apple Silicon und Intel), Windows x64 und Linux x64.",
          "Nutzt Ollama oder einen OpenAI-kompatiblen Server wie LM Studio.",
          "Release 2.10.1 vom 20. Dezember 2026."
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
        "label": "Vor der Installation von Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Jarvis einrichten",
        "anchor": "setup"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "Jarvis ist ein Desktop-Assistent, den Sie beim Namen ansprechen und der per Stimme oder Text mit Modellen auf Ihrem Rechner antwortet."
          },
          {
            "type": "plain-terms",
            "text": "Er kann im Raum mithören, ein kurzes vorübergehendes Transkript halten und antworten, wenn Sie nach seiner Meinung fragen."
          }
        ],
        "items": [
          "Wartung: Release 2.10.1 und Commits am 20. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Modelle: Ollama oder OpenAI-kompatibler Server, dazu lokale Spracherkennung und Piper-Stimmen.",
          "Lizenz: eigene nicht kommerzielle Lizenz, keine Open-Source-Lizenz.",
          "Gedächtnis: Tagebuch und Wissensgraph, laut Projekt auf Ihrem Rechner gespeichert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Jarvis nicht selbst getestet. Diese Rezension stützt sich auf Website, Repository und Lizenz."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Jarvis",
        "content": "**Prüfen Sie zuerst Betriebssystem und geplante Nutzung.**",
        "items": [
          "Diktieren ist ab macOS 26 nicht verfügbar ([Projekt-Issue](https://github.com/isair/jarvis/issues/172)); unter Linux braucht es X11, Wayland nur eingeschränkt.",
          "Die [Lizenz](https://github.com/isair/jarvis/blob/main/LICENSE) erlaubt nur nicht kommerzielle Nutzung; für Unternehmen ist eine eigene Lizenz nötig.",
          "Windows: Laut einem [Nutzerbericht](https://github.com/isair/jarvis/issues/1308) vom 17. Dezember 2026 wurde der unsignierte Build von einer erzwungenen Anwendungssteuerung blockiert.",
          "Bei aktivem Mithören enthält ein kurzes Transkript auch Gespräche in der Nähe. Informieren Sie Anwesende und pausieren Sie bei Bedarf.",
          "Alternativen: [Jarvis für Mac](/de/power-local-llm/jarvis-mac-review) (anderes Projekt), [OpenVoiceOS](/de/power-local-llm/openvoiceos-review) oder [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Was ist Jarvis?",
        "content": [
          "**Jarvis soll an Gesprächen teilnehmen: Sie nennen den Namen irgendwo im Satz und sprechen natürlich weiter.** Ein schwebendes Gesicht, ein Tray-Menü und ein Textchat gehören zur App.",
          "Das Projekt nennt Websuche, Wetter, Texterkennung aus Screenshots, Dateizugriff, Timer, MCP-Werkzeuge und optionales Diktieren. Entwickelt wird laut Projekt vor allem unter macOS, Windows und Linux können sich anders verhalten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Jarvis laden Sie als Archiv von GitHub Releases, entpacken es und starten es.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "macOS",
            "Details": "Zip für Apple Silicon oder Intel; nach Programme verschieben, dann Rechtsklick und Öffnen"
          },
          {
            "Punkt": "Windows",
            "Details": "x64-Zip; entpacken und Jarvis.exe starten"
          },
          {
            "Punkt": "Linux",
            "Details": "x64-tar.gz, gebaut auf Ubuntu 24.04"
          },
          {
            "Punkt": "Download",
            "Details": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Punkt": "Website",
            "Details": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "Punkt": "Datenschutzseite",
            "Details": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "Release 2.10.1 vom 20. Dezember 2026. Ein Assistent hilft bei der Wahl von Sprach- und Chatmodell und Modellserver."
      },
      "setup": {
        "id": "setup",
        "title": "Jarvis einrichten",
        "content": [
          "**Die Schritte folgen der README.**"
        ],
        "numberedItems": [
          "Das Archiv für Ihr System von GitHub Releases laden und entpacken.",
          "macOS: die App nach „Programme“ verschieben, rechtsklicken und „Öffnen“ wählen. Windows: Jarvis.exe starten. Linux: ./Jarvis/Jarvis starten.",
          "Im Einrichtungsassistenten Ollama oder einen OpenAI-kompatiblen Server wie LM Studio sowie ein Spracherkennungsmodell wählen.",
          "Mikrofonzugriff erlauben und die ersten Modell-Downloads abwarten.",
          "Meldet Jarvis, dass er zuhört, sagen Sie „Jarvis, help me think through my day.“"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen aus den Seiten des Projekts.**"
        ],
        "items": [
          "**Sprach- und Textchat** in einer gemeinsamen Unterhaltung; Textantworten bleiben stumm.",
          "**Lokales Gedächtnis**, durchsuchbar im Memory Viewer.",
          "**Diktieren** in andere Apps per Hotkey, soweit unterstützt.",
          "**MCP-Server** für Browsersteuerung, Smart Home und weitere Werkzeuge.",
          "**Gesprochene Stopp-Befehle** und ein optionales „Pst“-Geräusch zum Unterbrechen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**In eine Runde fragen.** „Jarvis, what do you think?“ bezieht das vorherige Gespräch ein.",
          "**Erinnern.** Nach früheren Gesprächen fragen und sie im Memory Viewer ansehen.",
          "**Lieber tippen.** Rechtsklick auf das Gesicht und „Chat“ öffnen; Textantworten sind stumm.",
          "**Werkzeuge ergänzen.** MCP-Server anbinden, etwa für Browser-Automation oder Smart Home."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": [
          "**Der Speicherbedarf hängt von den gewählten Modellen ab.**"
        ],
        "items": [
          "Das Standard-Chatmodell der README ist gemma4:e4b, für schwächere Hardware gibt es kleinere.",
          "Spracherkennung und gegebenenfalls ein zweites schnelles Modell brauchen ebenfalls Speicher.",
          "Installationen aus dem Quellcode brauchen Python 3.11 oder neuer, die Release-Archive nicht.",
          "Modelle brauchen einmal eine Verbindung; Websuche und Wetter brauchen sie bei der Nutzung."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "**Kleinere Hardware:** `qwen3.5:0.8b`",
          "**Knapper Speicher:** `gemma4:e2b`",
          "**Standard:** `gemma4:e4b`",
          "**Größeres lokales System:** `qwen3.8:27b`",
          "**Sprache:** Whisper läuft standardmäßig mehrsprachig, die Ausgabe nutzt Piper-Stimmen; voreingestellt ist eine britisch-englische Stimme ([Konfiguration](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt können Spracherkennung, Modelle, Sprachausgabe und Gedächtnis komplett auf Ihrem Rechner laufen, ein Cloud-KI-Dienst ist nicht nötig.** Ein anderswo eingestellter Modell-Endpunkt erhält die dorthin gesendeten Anfragen; siehe [Datenschutzseite](https://ilyssa-software.github.io/jarvis/privacy/).",
          "Laut README werden sensible Angaben vor Modellkontext und Tagebuch geschwärzt, und Webwerkzeuge, MCP-Anbindungen, Modelldownloads und Update-Prüfungen können das Netz nutzen. Die Einstellungen zur Netzbegrenzung sind keine Firewall."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Schwärzung und Netzwerkeinstellungen sind Angaben des Projekts; prüfen Sie sie selbst, bevor Sie sensible Inhalte anvertrauen."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Wiedergabegerät des Headsets wählen.** In den Einstellungen dessen Mikrofonprofil auswählen.",
          "**Zu großes Whisper-Modell behalten.** Bei Speichermangel Programme schließen oder ein kleineres wählen und neu starten.",
          "**„Websuche aus“ als Firewall verstehen.** Update-Prüfungen und andere Werkzeuge können das Netz weiter nutzen.",
          "**Im Beruf zu den Gratisbedingungen nutzen.** Kommerzielle Nutzung braucht eine eigene Lizenz."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Jarvis for Mac](/de/power-local-llm/jarvis-mac-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Anderes Projekt gleichen Namens, nur für macOS"
          },
          {
            "App": "[OpenVoiceOS](/de/power-local-llm/openvoiceos-review)",
            "Plattformen": "Linux, macOS, Raspberry Pi, Docker",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Community-Sprachplattform für Linux und Raspberry Pi"
          },
          {
            "App": "[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)",
            "Plattformen": "Home Assistant, Android, iOS",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Sprachassistent in einem Smart-Home-System"
          },
          {
            "App": "[Leon](/de/power-local-llm/leon-ai-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Open-Source-Framework für persönliche Assistenten"
          }
        ],
        "note": "Aktuelle Lizenz und Anforderungen jedes Projekts prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist das dieselbe App wie Jarvis für Mac?",
            "a": "Nein. Das ist ein eigenes Projekt eines anderen Entwicklers. Diese Seite behandelt isair/jarvis."
          },
          {
            "q": "Darf ich Jarvis bei der Arbeit nutzen?",
            "a": "Kostenlos ist die nicht kommerzielle Nutzung. Kommerziell brauchen Sie eine eigene Lizenz des Rechteinhabers, fragen Sie also vorher."
          },
          {
            "q": "Gibt es eine Handy-App?",
            "a": "Nein. Das Projekt führt das Fehlen als bekannte Einschränkung."
          },
          {
            "q": "Kann ich meinen eigenen Modellserver nutzen?",
            "a": "Ja. Die Einrichtung verbindet Ollama oder einen vorhandenen OpenAI-kompatiblen Server wie LM Studio, oMLX oder llama.cpp."
          },
          {
            "q": "Ist Jarvis kostenlos?",
            "a": "Ja, für private, Bildungs-, Forschungs- und andere nicht kommerzielle Nutzung. Für kommerzielle Nutzung ist eine eigene Lizenz des Rechteinhabers nötig."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Jarvis ist ein häufig aktualisierter, auf Datenschutz ausgelegter Sprachassistent, der seine Grenzen offen auflistet. Er passt zu Privatnutzern mit ausreichend starkem Rechner, die gesprächsbezogene Sprachbedienung mit lokalen Modellen wollen. Suchen Sie etwas anderes, wenn Sie Diktat ab macOS 26, kommerzielle Nutzung ohne Zusatzlizenz oder einen signierten Build für gesperrte Windows-Rechner brauchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Jarvis-Website](https://ilyssa-software.github.io/jarvis/), [Datenschutzseite](https://ilyssa-software.github.io/jarvis/privacy/) und [Einrichtungsseite](https://ilyssa-software.github.io/jarvis/getting-started/), gelesen am 1. Januar 2027.",
          "[README](https://github.com/isair/jarvis) und [Release 2.10.1](https://github.com/isair/jarvis/releases), gelesen am 1. Januar 2027.",
          "[Lizenz](https://github.com/isair/jarvis/blob/main/LICENSE), gelesen am 1. Januar 2027.",
          "Projekt-Issues [172](https://github.com/isair/jarvis/issues/172) und [1308](https://github.com/isair/jarvis/issues/1308), gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Jarvis für Mac Review](/de/power-local-llm/jarvis-mac-review) — die andere App dieses Namens.",
          "[OpenVoiceOS Review](/de/power-local-llm/openvoiceos-review) — Community-Sprachplattform.",
          "[Leon Review](/de/power-local-llm/leon-ai-review) — Assistenten-Framework.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Jarvis by isair Review : un assistant vocal local qui participe",
    "seoTitle": "Jarvis by isair : l’IA vocale locale qui participe",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/) de Baris Sencan (utilisateur GitHub isair) est un assistant vocal et textuel pour macOS, Windows et Linux qui exécute reconnaissance vocale, modèle de langage et synthèse vocale sur votre matériel. Il est gratuit en usage non commercial. La dernière version est la 2.10.1 du 20 décembre 2026. De nombreux produits sans lien portent ce nom ; cette page ne traite que d’isair/jarvis.",
    "metaDescription": "Jarvis by isair est un assistant vocal local qu’on interpelle au milieu d’une phrase, avec mémoire sur votre ordinateur. Installation, modèles, licence.",
    "twitterDescription": "Jarvis by isair Review : un assistant vocal local à interpeller au milieu d’une phrase, avec mémoire sur votre ordinateur.",
    "audience": "Pour ceux qui veulent un assistant vocal local sur ordinateur et doivent connaître d’abord les limites de plateforme et la licence.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair avis",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair avis",
      "isair jarvis github",
      "jarvis assistant ia local",
      "jarvis assistant vocal ollama",
      "jarvis télécharger",
      "assistant vocal local pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/) est un assistant vocal local capable de rejoindre une conversation : dites son nom n’importe où dans une phrase et il répond en tenant compte de ce qui vient d’être dit.** **Reconnaissance vocale, modèle de discussion et mémoire peuvent tourner sur votre ordinateur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Qu’a de particulier Jarvis by isair ?",
        "answer": "On peut l’appeler par son nom en pleine conversation ; il s’appuie sur une courte transcription temporaire des paroles proches pour répondre en contexte.",
        "bullets": [
          "Gratuit pour un usage personnel et non commercial ; l’usage commercial exige une licence à part.",
          "Téléchargements pour macOS (Apple Silicon et Intel), Windows x64 et Linux x64.",
          "Utilise Ollama ou un serveur compatible OpenAI comme LM Studio.",
          "Version 2.10.1 du 20 décembre 2026."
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
        "label": "Avant d’installer Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Jarvis ?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Jarvis",
        "anchor": "setup"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Configuration requise et limites",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Flux de données et confidentialité",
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
            "text": "Jarvis est un assistant de bureau que l’on appelle par son nom et qui répond à la voix ou par texte avec des modèles sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Il peut écouter la pièce, garder une courte transcription temporaire et répondre quand vous lui demandez son avis."
          }
        ],
        "items": [
          "Maintenance : version 2.10.1 et commits le 20 décembre 2026, aucun avertissement de projet abandonné.",
          "Modèles : Ollama ou serveur compatible OpenAI, plus reconnaissance vocale locale et voix Piper.",
          "Licence : licence non commerciale propre au projet, pas une licence open source.",
          "Mémoire : journal et graphe de connaissances stockés sur votre ordinateur, selon le projet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Jarvis en pratique. Cet article s’appuie sur le site officiel, le dépôt et la licence."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Jarvis",
        "content": "**Vérifiez d’abord votre système et l’usage prévu.**",
        "items": [
          "La dictée n’est pas disponible à partir de macOS 26 ([ticket du projet](https://github.com/isair/jarvis/issues/172)) ; sous Linux elle exige X11, avec une prise en charge limitée de Wayland.",
          "La [licence](https://github.com/isair/jarvis/blob/main/LICENSE) n’autorise que l’usage non commercial ; une entreprise a besoin d’une licence distincte.",
          "Windows : selon un [signalement d’utilisateur](https://github.com/isair/jarvis/issues/1308) du 17 décembre 2026, la version non signée a été bloquée par une stratégie de contrôle d’application.",
          "Quand l’écoute est active, une courte transcription inclut les paroles proches. Prévenez les personnes présentes et mettez en pause au besoin.",
          "Alternatives : [Jarvis pour Mac](/fr/power-local-llm/jarvis-mac-review) (autre projet), [OpenVoiceOS](/fr/power-local-llm/openvoiceos-review) ou [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Qu’est-ce que Jarvis ?",
        "content": [
          "**Jarvis est pensé pour se joindre à une conversation : vous dites son nom n’importe où dans la phrase et poursuivez naturellement.** L’application comprend un visage flottant, un menu de zone de notification et un chat texte.",
          "Le projet cite recherche web, météo, lecture de texte sur capture d’écran, accès aux fichiers, minuteurs, outils MCP et dictée optionnelle. Il indique être développé surtout sur macOS ; le comportement sous Windows et Linux peut différer."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Jarvis se télécharge depuis GitHub Releases sous forme d’archive à extraire et lancer.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Détails": "Zip Apple Silicon ou Intel ; placer dans Applications puis clic droit et Ouvrir"
          },
          {
            "Élément": "Windows",
            "Détails": "Zip x64 ; extraire et lancer Jarvis.exe"
          },
          {
            "Élément": "Linux",
            "Détails": "tar.gz x64, construit sur Ubuntu 24.04"
          },
          {
            "Élément": "Téléchargement",
            "Détails": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Élément": "Site",
            "Détails": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "Version 2.10.1 du 20 décembre 2026. Un assistant de configuration aide à choisir les modèles vocaux, de chat et le serveur."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Jarvis",
        "content": [
          "**Les étapes suivent le README.**"
        ],
        "numberedItems": [
          "Téléchargez l’archive de votre système sur GitHub Releases et décompressez-la.",
          "macOS : placez l’application dans Applications, clic droit puis Ouvrir. Windows : lancez Jarvis.exe. Linux : lancez ./Jarvis/Jarvis.",
          "Dans l’assistant, choisissez Ollama ou un serveur compatible OpenAI tel que LM Studio, puis un modèle de reconnaissance vocale.",
          "Autorisez le micro et attendez les premiers téléchargements de modèles.",
          "Quand il signale qu’il écoute, dites « Jarvis, help me think through my day. »"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent des pages du projet.**"
        ],
        "items": [
          "**Chat vocal et texte** dans une même conversation ; les réponses écrites sont silencieuses.",
          "**Mémoire locale** consultable dans un Memory Viewer.",
          "**Dictée** dans d’autres applications par raccourci, là où elle est prise en charge.",
          "**Serveurs MCP** pour l’automatisation du navigateur, la maison connectée et d’autres outils.",
          "**Commandes d’arrêt vocales** et un « chut » optionnel pour couper la réponse."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Le solliciter dans une discussion.** « Jarvis, what do you think? » tient compte des échanges récents.",
          "**Se souvenir.** Interrogez-le sur d’anciennes conversations et consultez-les dans le Memory Viewer.",
          "**Écrire.** Clic droit sur le visage puis Chat ; les réponses écrites sont muettes.",
          "**Ajouter des outils.** Branchez des serveurs MCP, par exemple pour le navigateur ou la domotique."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise et limites",
        "content": [
          "**Les besoins en mémoire dépendent des modèles choisis.**"
        ],
        "items": [
          "Le modèle de chat par défaut du README est gemma4:e4b, avec des options plus petites.",
          "La reconnaissance vocale et un éventuel second modèle rapide consomment aussi de la mémoire.",
          "Une installation depuis les sources exige Python 3.11 ou plus ; les archives publiées non.",
          "Les modèles demandent une connexion une fois ; recherche web et météo pendant l’usage."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "items": [
          "**Petit matériel:** `qwen3.5:0.8b`",
          "**Mémoire limitée:** `gemma4:e2b`",
          "**Par défaut:** `gemma4:e4b`",
          "**Grosse configuration locale:** `qwen3.8:27b`",
          "**Voix :** Whisper est multilingue par défaut et la synthèse utilise des voix Piper ; la voix par défaut est en anglais britannique ([configuration](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, reconnaissance vocale, modèles, synthèse et mémoire peuvent tous tourner sur votre ordinateur, sans service d’IA cloud.** Un point d’accès de modèle configuré ailleurs reçoit les requêtes qui lui sont envoyées ; voir la [page de confidentialité](https://ilyssa-software.github.io/jarvis/privacy/).",
          "Le README indique que les informations sensibles sont masquées avant le contexte du modèle et le journal, et que les outils web, intégrations MCP, téléchargements et vérifications de mise à jour peuvent utiliser le réseau. Ses réglages de restriction ne remplacent pas un pare-feu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Le masquage et les réglages réseau sont décrits par le projet ; vérifiez-les avant de lui confier des contenus sensibles."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Choisir la sortie audio du casque.** Sélectionnez son profil micro dans les réglages.",
          "**Garder un modèle Whisper trop lourd.** En cas de manque de mémoire, fermez des applications ou choisissez plus petit, puis relancez.",
          "**Prendre la coupure web pour un pare-feu.** Les vérifications de mise à jour et d’autres outils peuvent encore utiliser le réseau.",
          "**L’utiliser au travail avec la licence gratuite.** Un usage commercial exige une licence distincte."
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
            "Application": "[Jarvis for Mac](/fr/power-local-llm/jarvis-mac-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Un autre projet du même nom, réservé à macOS"
          },
          {
            "Application": "[OpenVoiceOS](/fr/power-local-llm/openvoiceos-review)",
            "Plateformes": "Linux, macOS, Raspberry Pi, Docker",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Plateforme vocale communautaire pour Linux et Raspberry Pi"
          },
          {
            "Application": "[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)",
            "Plateformes": "Home Assistant, Android, iOS",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Assistant vocal intégré à un système domotique"
          },
          {
            "Application": "[Leon](/fr/power-local-llm/leon-ai-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Framework open source d’assistant personnel"
          }
        ],
        "note": "Vérifiez la licence et les prérequis actuels de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Est-ce la même application que Jarvis pour Mac ?",
            "a": "Non. C’est un projet distinct d’un autre développeur. Cette page traite d’isair/jarvis."
          },
          {
            "q": "Puis-je utiliser Jarvis au travail ?",
            "a": "L’usage non commercial est gratuit. Un usage commercial exige une licence du titulaire des droits : demandez-la avant."
          },
          {
            "q": "Y a-t-il une application mobile ?",
            "a": "Non. Le projet l’indique parmi ses limites connues."
          },
          {
            "q": "Puis-je utiliser mon propre serveur de modèles ?",
            "a": "Oui. La configuration relie Ollama ou un serveur compatible OpenAI déjà en service, comme LM Studio, oMLX ou llama.cpp."
          },
          {
            "q": "Jarvis est-il gratuit ?",
            "a": "Oui pour un usage personnel, éducatif, de recherche ou autre non commercial. Un usage commercial exige une licence distincte du détenteur des droits."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Jarvis est un assistant vocal souvent mis à jour, soucieux de la vie privée, qui liste clairement ses limites. Il convient à un particulier disposant d’un ordinateur correct et souhaitant parler avec des modèles locaux en contexte. Cherchez ailleurs si vous avez besoin de la dictée à partir de macOS 26, d’un usage commercial sans licence à part ou d’une version signée pour un Windows verrouillé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site Jarvis](https://ilyssa-software.github.io/jarvis/), [page de confidentialité](https://ilyssa-software.github.io/jarvis/privacy/) et [page d’installation](https://ilyssa-software.github.io/jarvis/getting-started/), lus le 1er janvier 2027.",
          "[README](https://github.com/isair/jarvis) et [version 2.10.1](https://github.com/isair/jarvis/releases), lus le 1er janvier 2027.",
          "[Licence](https://github.com/isair/jarvis/blob/main/LICENSE), lue le 1er janvier 2027.",
          "Tickets [172](https://github.com/isair/jarvis/issues/172) et [1308](https://github.com/isair/jarvis/issues/1308), lus le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Jarvis pour Mac](/fr/power-local-llm/jarvis-mac-review) — l’autre application de ce nom.",
          "[Avis OpenVoiceOS](/fr/power-local-llm/openvoiceos-review) — plateforme vocale communautaire.",
          "[Avis Leon](/fr/power-local-llm/leon-ai-review) — framework d’assistant.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Jarvis by isair Review: asistente de voz local que participa",
    "seoTitle": "Jarvis by isair: IA de voz local que se une a la charla",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/), de Baris Sencan (usuario isair en GitHub), es un asistente de voz y texto para macOS, Windows y Linux que ejecuta el reconocimiento de voz, el modelo de lenguaje y la salida de voz en tu hardware. Es gratis para uso no comercial. La última versión es la 2.10.1 del 20 de diciembre de 2026. Muchos productos sin relación comparten el nombre; esta página trata solo de isair/jarvis.",
    "metaDescription": "Jarvis by isair es un asistente de voz local al que puedes nombrar a media frase, con memoria en tu equipo. Instalación, modelos, licencia y límites.",
    "twitterDescription": "Jarvis by isair Review: un asistente de voz local al que nombras a media frase, con memoria en tu propio equipo.",
    "audience": "Para quienes quieren un asistente de voz local en el ordenador y necesitan conocer antes los límites de plataforma y la licencia.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis asistente ia local",
      "jarvis asistente de voz ollama",
      "jarvis descargar",
      "asistente de voz local pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/) es un asistente de voz local que puede unirse a una conversación: di su nombre en cualquier punto de una frase y responde teniendo en cuenta lo que se acaba de decir.** **El reconocimiento de voz, el modelo y la memoria pueden ejecutarse en tu equipo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué tiene de especial Jarvis by isair?",
        "answer": "Puedes llamarlo por su nombre en mitad de una conversación; usa una breve transcripción temporal del habla cercana para contestar en contexto.",
        "bullets": [
          "Gratis para uso personal y no comercial; el uso comercial requiere otra licencia.",
          "Descargas para macOS (Apple Silicon e Intel), Windows x64 y Linux x64.",
          "Usa Ollama o un servidor compatible con OpenAI como LM Studio.",
          "Versión 2.10.1 del 20 de diciembre de 2026."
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
        "label": "Antes de instalar Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Jarvis",
        "anchor": "setup"
      },
      {
        "label": "Funciones descritas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locales compatibles",
        "anchor": "local-models"
      },
      {
        "label": "Flujo de datos y privacidad",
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
            "text": "Jarvis es un asistente de escritorio al que llamas por su nombre y que responde por voz o texto con modelos en tu máquina."
          },
          {
            "type": "plain-terms",
            "text": "Puede escuchar en la sala, guardar una transcripción breve y temporal y responder cuando le preguntas qué opina."
          }
        ],
        "items": [
          "Mantenimiento: versión 2.10.1 y commits el 20 de diciembre de 2026, sin aviso de proyecto abandonado.",
          "Modelos: Ollama o servidor compatible con OpenAI, más reconocimiento de voz local y voces Piper.",
          "Licencia: una licencia no comercial propia, no de código abierto.",
          "Memoria: diario y grafo de conocimiento guardados en tu equipo, según el proyecto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Jarvis en la práctica. Este análisis se basa en el sitio oficial, el repositorio y la licencia."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Jarvis",
        "content": "**Comprueba primero tu sistema operativo y el uso que le darás.**",
        "items": [
          "El dictado no está disponible desde macOS 26 ([issue del proyecto](https://github.com/isair/jarvis/issues/172)); en Linux requiere X11, con soporte limitado de Wayland.",
          "La [licencia](https://github.com/isair/jarvis/blob/main/LICENSE) solo permite uso no comercial; una empresa necesita una licencia aparte.",
          "Windows: según un [informe de un usuario](https://github.com/isair/jarvis/issues/1308) del 17 de diciembre de 2026, una política de control de aplicaciones bloqueó la versión sin firmar.",
          "Con la escucha activa, una transcripción breve incluye lo que se dice cerca. Avisa a los presentes y pausa cuando haga falta.",
          "Alternativas: [Jarvis para Mac](/es/power-local-llm/jarvis-mac-review) (otro proyecto), [OpenVoiceOS](/es/power-local-llm/openvoiceos-review) o [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "¿Qué es Jarvis?",
        "content": [
          "**Jarvis está pensado para sumarse a una conversación: dices su nombre en cualquier parte de la frase y sigues hablando.** La app incluye una cara flotante, un menú en la bandeja y un chat de texto.",
          "El proyecto menciona búsqueda web, el tiempo, lectura de texto en capturas, acceso a archivos, temporizadores, herramientas MCP y dictado opcional. Indica que se desarrolla sobre todo en macOS, así que Windows y Linux pueden comportarse distinto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Jarvis se descarga de GitHub Releases como un archivo comprimido que se extrae y ejecuta.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Detalles": "Zip para Apple Silicon o Intel; mover a Aplicaciones y clic derecho, Abrir"
          },
          {
            "Elemento": "Windows",
            "Detalles": "Zip x64; extraer y ejecutar Jarvis.exe"
          },
          {
            "Elemento": "Linux",
            "Detalles": "tar.gz x64, compilado en Ubuntu 24.04"
          },
          {
            "Elemento": "Descarga",
            "Detalles": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Elemento": "Web",
            "Detalles": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "Versión 2.10.1 del 20 de diciembre de 2026. Un asistente ayuda a elegir los modelos de voz y chat y el servidor."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Jarvis",
        "content": [
          "**Los pasos siguen el README.**"
        ],
        "numberedItems": [
          "Descarga el archivo para tu sistema desde GitHub Releases y descomprímelo.",
          "macOS: mueve la app a Aplicaciones, clic derecho y Abrir. Windows: ejecuta Jarvis.exe. Linux: ejecuta ./Jarvis/Jarvis.",
          "En el asistente elige Ollama o un servidor compatible con OpenAI, como LM Studio, y un modelo de reconocimiento de voz.",
          "Permite el micrófono y espera las primeras descargas de modelos.",
          "Cuando indique que está escuchando, di «Jarvis, help me think through my day»."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas por las fuentes",
        "content": [
          "**Estas funciones proceden de las páginas del proyecto.**"
        ],
        "items": [
          "**Chat por voz y texto** en una misma conversación; las respuestas escritas son silenciosas.",
          "**Memoria local** consultable en un Memory Viewer.",
          "**Dictado** en otras apps con atajo, donde se admite.",
          "**Servidores MCP** para automatizar el navegador, la domótica y otras herramientas.",
          "**Órdenes habladas de parada** y un «chist» opcional para interrumpir."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Preguntar en un debate.** «Jarvis, what do you think?» tiene en cuenta lo hablado.",
          "**Recordar.** Pregunta por conversaciones pasadas y revísalas en el Memory Viewer.",
          "**Escribir.** Clic derecho en la cara y abre Chat; las respuestas de texto son silenciosas.",
          "**Añadir herramientas.** Conecta servidores MCP, por ejemplo para el navegador o la domótica."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": [
          "**La memoria necesaria depende de los modelos que elijas.**"
        ],
        "items": [
          "El modelo de chat por defecto del README es gemma4:e4b, con opciones más pequeñas.",
          "El reconocimiento de voz y un posible segundo modelo rápido también ocupan memoria.",
          "Instalar desde el código fuente requiere Python 3.11 o posterior; los paquetes publicados no.",
          "Los modelos necesitan conexión una vez; la búsqueda web y el tiempo, mientras se usan."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "items": [
          "**Equipo modesto:** `qwen3.5:0.8b`",
          "**Memoria limitada:** `gemma4:e2b`",
          "**Por defecto:** `gemma4:e4b`",
          "**Equipo local grande:** `qwen3.8:27b`",
          "**Voz:** Whisper es multilingüe por defecto y la salida usa voces Piper; la voz predeterminada es inglés británico ([configuración](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, el reconocimiento de voz, los modelos, la síntesis y la memoria pueden ejecutarse en tu equipo sin ningún servicio de IA en la nube.** Un punto de acceso configurado fuera recibe las peticiones que se le envían; consulta la [página de privacidad](https://ilyssa-software.github.io/jarvis/privacy/).",
          "El README indica que los datos sensibles se ocultan antes del contexto del modelo y del diario, y que las herramientas web, las integraciones MCP, las descargas y las comprobaciones de actualización pueden usar la red. Sus ajustes para limitarla no son un cortafuegos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La ocultación de datos y los ajustes de red son descripciones del proyecto; compruébalos antes de confiarle material sensible."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Elegir la salida del auricular.** Selecciona su perfil de micrófono en los ajustes.",
          "**Mantener un modelo Whisper demasiado grande.** Si falta memoria, cierra apps o elige uno menor y reinicia.",
          "**Tomar «sin búsqueda web» como cortafuegos.** Las comprobaciones de actualizaciones y otras herramientas pueden seguir usando la red.",
          "**Usarlo en el trabajo con la licencia gratuita.** El uso comercial requiere otra licencia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Jarvis for Mac](/es/power-local-llm/jarvis-mac-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "Otro proyecto con el mismo nombre, solo para macOS"
          },
          {
            "Aplicación": "[OpenVoiceOS](/es/power-local-llm/openvoiceos-review)",
            "Plataformas": "Linux, macOS, Raspberry Pi, Docker",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Plataforma de voz comunitaria para Linux y Raspberry Pi"
          },
          {
            "Aplicación": "[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Home Assistant, Android, iOS",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Asistente de voz dentro de un sistema domótico"
          },
          {
            "Aplicación": "[Leon](/es/power-local-llm/leon-ai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Framework de asistente personal de código abierto"
          }
        ],
        "note": "Comprueba la licencia y los requisitos actuales de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es la misma app que Jarvis para Mac?",
            "a": "No. Es un proyecto distinto de otro desarrollador. Esta página trata de isair/jarvis."
          },
          {
            "q": "¿Puedo usar Jarvis en el trabajo?",
            "a": "El uso no comercial es gratis. El comercial exige una licencia del titular, así que pídela antes."
          },
          {
            "q": "¿Hay app para el móvil?",
            "a": "No. El proyecto lo señala como limitación conocida."
          },
          {
            "q": "¿Puedo usar mi propio servidor de modelos?",
            "a": "Sí. La configuración conecta Ollama o un servidor compatible con OpenAI que ya tengas, como LM Studio, oMLX o llama.cpp."
          },
          {
            "q": "¿Jarvis es gratis?",
            "a": "Sí para uso personal, educativo, de investigación u otro no comercial. El uso comercial requiere una licencia aparte del titular de los derechos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Jarvis es un asistente de voz actualizado con frecuencia, orientado a la privacidad y claro sobre sus límites. Encaja con usuarios particulares con un equipo razonablemente potente que quieren conversar con contexto usando modelos locales. Busca otra opción si necesitas dictado desde macOS 26, uso comercial sin licencia aparte o una versión firmada para un Windows bloqueado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Jarvis](https://ilyssa-software.github.io/jarvis/), [página de privacidad](https://ilyssa-software.github.io/jarvis/privacy/) y [página de instalación](https://ilyssa-software.github.io/jarvis/getting-started/), leídas el 1 de enero de 2027.",
          "[README](https://github.com/isair/jarvis) y [versión 2.10.1](https://github.com/isair/jarvis/releases), leídos el 1 de enero de 2027.",
          "[Licencia](https://github.com/isair/jarvis/blob/main/LICENSE), leída el 1 de enero de 2027.",
          "Issues [172](https://github.com/isair/jarvis/issues/172) y [1308](https://github.com/isair/jarvis/issues/1308), leídas el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Jarvis para Mac](/es/power-local-llm/jarvis-mac-review) — la otra app con este nombre.",
          "[Reseña de OpenVoiceOS](/es/power-local-llm/openvoiceos-review) — plataforma de voz comunitaria.",
          "[Reseña de Leon](/es/power-local-llm/leon-ai-review) — framework de asistente.",
          "[Directorio de software de LLM locales](/es/directory) — todas las herramientas de IA local."
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Jarvis by isair Review: assistente de voz local que participa",
    "seoTitle": "Jarvis by isair: IA de voz local que entra na conversa",
    "intro": "O [Jarvis](https://ilyssa-software.github.io/jarvis/), de Baris Sencan (usuário isair no GitHub), é um assistente de voz e texto para macOS, Windows e Linux que executa reconhecimento de fala, modelo de linguagem e saída de voz no seu hardware. É grátis para uso não comercial. A versão mais recente é a 2.10.1, de 20 de dezembro de 2026. Muitos produtos sem relação usam o mesmo nome; esta página trata apenas de isair/jarvis.",
    "metaDescription": "O Jarvis by isair é um assistente de voz local que você chama no meio da frase, com memória no seu computador. Instalação, modelos, licença e limites.",
    "twitterDescription": "Jarvis by isair Review: um assistente de voz local que você chama no meio da frase, com memória no próprio computador.",
    "audience": "Para quem quer um assistente de voz local no computador e precisa conhecer antes os limites de plataforma e a licença.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair review",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair review",
      "isair jarvis github",
      "jarvis assistente de ia local",
      "jarvis assistente de voz ollama",
      "jarvis baixar",
      "assistente de voz local pc"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O [Jarvis by isair](https://ilyssa-software.github.io/jarvis/) é um assistente de voz local que pode entrar na conversa: diga o nome em qualquer ponto da frase e ele responde considerando o que acabou de ser dito.** **Reconhecimento de fala, modelo e memória podem rodar no seu computador.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o Jarvis by isair tem de especial?",
        "answer": "Você pode chamá-lo pelo nome no meio de uma conversa; ele usa uma transcrição curta e temporária da fala próxima para responder no contexto.",
        "bullets": [
          "Grátis para uso pessoal e não comercial; uso comercial exige outra licença.",
          "Downloads para macOS (Apple Silicon e Intel), Windows x64 e Linux x64.",
          "Usa Ollama ou um servidor compatível com OpenAI, como o LM Studio.",
          "Versão 2.10.1, de 20 de dezembro de 2026."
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
        "label": "Antes de instalar o Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Jarvis?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Jarvis",
        "anchor": "setup"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Fluxo de dados e privacidade",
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
            "text": "O Jarvis é um assistente de desktop que você chama pelo nome e que responde por voz ou texto com modelos na sua máquina."
          },
          {
            "type": "plain-terms",
            "text": "Ele pode ouvir o ambiente, guardar uma transcrição curta e temporária e responder quando você pede a opinião dele."
          }
        ],
        "items": [
          "Manutenção: versão 2.10.1 e commits em 20 de dezembro de 2026, sem aviso de projeto parado.",
          "Modelos: Ollama ou servidor compatível com OpenAI, além de reconhecimento de fala local e vozes Piper.",
          "Licença: licença não comercial própria, não é código aberto.",
          "Memória: diário e grafo de conhecimento guardados no computador, segundo o projeto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Jarvis na prática. Esta análise se baseia no site oficial, no repositório e na licença."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Jarvis",
        "content": "**Confira primeiro seu sistema operacional e o uso pretendido.**",
        "items": [
          "O ditado não está disponível a partir do macOS 26 ([issue do projeto](https://github.com/isair/jarvis/issues/172)); no Linux exige X11, com suporte limitado ao Wayland.",
          "A [licença](https://github.com/isair/jarvis/blob/main/LICENSE) permite apenas uso não comercial; empresas precisam de licença separada.",
          "Windows: segundo um [relato de usuário](https://github.com/isair/jarvis/issues/1308) de 17 de dezembro de 2026, uma política de controle de aplicativos bloqueou a versão sem assinatura.",
          "Com a escuta ligada, uma transcrição curta inclui o que se fala por perto. Avise quem está presente e pause quando preciso.",
          "Alternativas: [Jarvis para Mac](/pt/power-local-llm/jarvis-mac-review) (outro projeto), [OpenVoiceOS](/pt/power-local-llm/openvoiceos-review) ou [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "O que é o Jarvis?",
        "content": [
          "**O Jarvis foi pensado para entrar na conversa: você diz o nome em qualquer parte da frase e continua falando.** O app tem um rosto flutuante, um menu na bandeja e um chat de texto.",
          "O projeto cita busca na web, previsão do tempo, leitura de texto em capturas de tela, acesso a arquivos, temporizadores, ferramentas MCP e ditado opcional. Informa que é desenvolvido sobretudo no macOS; no Windows e no Linux o comportamento pode variar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Jarvis é baixado do GitHub Releases como arquivo compactado, que você extrai e executa.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Detalhes": "Zip para Apple Silicon ou Intel; mover para Aplicativos e clicar com o direito em Abrir"
          },
          {
            "Item": "Windows",
            "Detalhes": "Zip x64; extrair e executar Jarvis.exe"
          },
          {
            "Item": "Linux",
            "Detalhes": "tar.gz x64, compilado no Ubuntu 24.04"
          },
          {
            "Item": "Download",
            "Detalhes": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "Item": "Site",
            "Detalhes": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "Versão 2.10.1, de 20 de dezembro de 2026. Um assistente ajuda a escolher os modelos de voz e chat e o servidor."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Jarvis",
        "content": [
          "**Os passos seguem o README.**"
        ],
        "numberedItems": [
          "Baixe o pacote do seu sistema no GitHub Releases e extraia.",
          "macOS: mova o app para Aplicativos, clique com o botão direito e Abrir. Windows: execute Jarvis.exe. Linux: execute ./Jarvis/Jarvis.",
          "No assistente, escolha Ollama ou um servidor compatível com a OpenAI, como o LM Studio, e um modelo de reconhecimento de fala.",
          "Permita o microfone e aguarde os primeiros downloads de modelos.",
          "Quando ele avisar que está ouvindo, diga \"Jarvis, help me think through my day\"."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Estas funções vêm das páginas do projeto.**"
        ],
        "items": [
          "**Chat por voz e texto** na mesma conversa; respostas escritas são silenciosas.",
          "**Memória local** consultável num Memory Viewer.",
          "**Ditado** em outros apps com atalho, onde houver suporte.",
          "**Servidores MCP** para automação do navegador, casa inteligente e outras ferramentas.",
          "**Comandos de parada falados** e um “psiu” opcional para interromper."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Perguntar numa discussão.** \"Jarvis, what do you think?\" considera a conversa recente.",
          "**Relembrar.** Pergunte sobre conversas passadas e veja-as no Memory Viewer.",
          "**Digitar.** Clique com o botão direito no rosto e abra o Chat; respostas em texto são silenciosas.",
          "**Adicionar ferramentas.** Conecte servidores MCP, por exemplo para navegador ou casa inteligente."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": [
          "**A memória necessária depende dos modelos escolhidos.**"
        ],
        "items": [
          "O modelo de chat padrão do README é o gemma4:e4b, com opções menores.",
          "O reconhecimento de fala e um eventual segundo modelo rápido também usam memória.",
          "Instalar pelo código-fonte exige Python 3.11 ou mais novo; os pacotes publicados não.",
          "Os modelos precisam de conexão uma vez; busca na web e previsão do tempo, durante o uso."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Hardware menor:** `qwen3.5:0.8b`",
          "**Memória limitada:** `gemma4:e2b`",
          "**Padrão:** `gemma4:e4b`",
          "**Máquina local maior:** `qwen3.8:27b`",
          "**Voz:** o Whisper é multilíngue por padrão e a saída usa vozes Piper; a voz padrão é em inglês britânico ([configuração](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md))."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, reconhecimento de fala, modelos, síntese e memória podem rodar no seu computador sem serviço de IA na nuvem.** Um endpoint de modelo configurado fora recebe as solicitações enviadas a ele; veja a [página de privacidade](https://ilyssa-software.github.io/jarvis/privacy/).",
          "O README informa que dados sensíveis são ocultados antes do contexto do modelo e do diário, e que ferramentas web, integrações MCP, downloads e verificações de atualização podem usar a rede. Os ajustes para reduzir o acesso não são um firewall."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A ocultação de dados e as configurações de rede são descrições do projeto; confira antes de confiar material sensível."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Escolher a saída do fone.** Selecione o perfil de microfone nas configurações.",
          "**Manter um modelo Whisper grande demais.** Se faltar memória, feche apps ou escolha um menor e reinicie.",
          "**Tratar \"sem busca na web\" como firewall.** Checagens de atualização e outras ferramentas ainda podem usar a rede.",
          "**Usar no trabalho com a licença gratuita.** Uso comercial exige outra licença."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Jarvis for Mac](/pt/power-local-llm/jarvis-mac-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "Outro projeto com o mesmo nome, só para macOS"
          },
          {
            "Aplicativo": "[OpenVoiceOS](/pt/power-local-llm/openvoiceos-review)",
            "Plataformas": "Linux, macOS, Raspberry Pi, Docker",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Plataforma de voz comunitária para Linux e Raspberry Pi"
          },
          {
            "Aplicativo": "[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Home Assistant, Android, iOS",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Assistente de voz dentro de um sistema de casa inteligente"
          },
          {
            "Aplicativo": "[Leon](/pt/power-local-llm/leon-ai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Framework de assistente pessoal de código aberto"
          }
        ],
        "note": "Confira a licença e os requisitos atuais de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É o mesmo app que o Jarvis para Mac?",
            "a": "Não. É um projeto separado de outro desenvolvedor. Esta página trata do isair/jarvis."
          },
          {
            "q": "Posso usar o Jarvis no trabalho?",
            "a": "O uso não comercial é grátis. O comercial exige licença do detentor dos direitos; peça antes."
          },
          {
            "q": "Há app para celular?",
            "a": "Não. O projeto aponta isso como limitação conhecida."
          },
          {
            "q": "Posso usar meu próprio servidor de modelos?",
            "a": "Sim. A configuração conecta o Ollama ou um servidor compatível com OpenAI que você já tenha, como LM Studio, oMLX ou llama.cpp."
          },
          {
            "q": "O Jarvis é grátis?",
            "a": "Sim para uso pessoal, educacional, de pesquisa ou outro não comercial. Uso comercial exige uma licença separada do titular dos direitos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Jarvis é um assistente de voz atualizado com frequência, voltado à privacidade e claro sobre seus limites. Serve para usuários pessoais com um computador razoável que querem conversar com contexto usando modelos locais. Procure outra opção se precisar de ditado a partir do macOS 26, uso comercial sem licença extra ou uma versão assinada para um Windows bloqueado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Jarvis](https://ilyssa-software.github.io/jarvis/), [página de privacidade](https://ilyssa-software.github.io/jarvis/privacy/) e [página de instalação](https://ilyssa-software.github.io/jarvis/getting-started/), lidos em 1º de janeiro de 2027.",
          "[README](https://github.com/isair/jarvis) e [versão 2.10.1](https://github.com/isair/jarvis/releases), lidos em 1º de janeiro de 2027.",
          "[Licença](https://github.com/isair/jarvis/blob/main/LICENSE), lida em 1º de janeiro de 2027.",
          "Issues [172](https://github.com/isair/jarvis/issues/172) e [1308](https://github.com/isair/jarvis/issues/1308), lidas em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Jarvis para Mac](/pt/power-local-llm/jarvis-mac-review) — o outro app com esse nome.",
          "[Análise do OpenVoiceOS](/pt/power-local-llm/openvoiceos-review) — plataforma de voz comunitária.",
          "[Análise do Leon](/pt/power-local-llm/leon-ai-review) — framework de assistente.",
          "[Diretório de software de LLM local](/pt/directory) — todas as ferramentas de IA local."
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Jarvis by isairレビュー：会話に加わるローカル音声アシスタント",
    "seoTitle": "Jarvis by isairレビュー：会話に加わる音声AI",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/)はBaris Sencan氏（GitHubユーザー名isair）が作る、macOS・Windows・Linux向けの音声とテキストのアシスタントです。音声認識、言語モデル、音声合成を自分の機器で実行します。非商用は無料です。最新版は2026年12月20日の2.10.1です。同名の無関係な製品が多数ありますが、本ページはisair/jarvisだけを扱います。",
    "metaDescription": "Jarvis by isairは、文の途中で名前を呼ぶと会話に加わるローカル音声アシスタントです。記憶は手元に保存。導入手順、モデル、ライセンス、制限を紹介。",
    "twitterDescription": "Jarvis by isairレビュー：文の途中で呼びかけられ、記憶を手元に保存するローカル音声アシスタント。",
    "audience": "パソコンでローカル音声アシスタントを使いたく、対応環境の制限とライセンスを先に知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair レビュー",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair レビュー",
      "isair jarvis github",
      "jarvis ローカルAI アシスタント",
      "jarvis 音声アシスタント ollama",
      "jarvis ダウンロード",
      "ローカル音声アシスタント"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/)は会話に加われるローカル音声アシスタントです。文のどこかで名前を呼ぶと、直前の話を踏まえて答えます。** **音声認識、チャットモデル、記憶は自分のパソコンで動かせます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Jarvis by isairの特長は何ですか？",
        "answer": "会話の途中で名前を呼べます。周囲の発話の短い一時的な文字起こしを使い、文脈に沿って答えます。",
        "bullets": [
          "個人など非商用は無料。商用利用には別ライセンスが必要です。",
          "macOS（Apple SiliconとIntel）、Windows x64、Linux x64向けに配布。",
          "OllamaやLM StudioなどのOpenAI互換サーバーを使います。",
          "2026年12月20日のリリース2.10.1。"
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
        "label": "Jarvisをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Jarvisとは",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Jarvisの導入手順",
        "anchor": "setup"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "動作要件と制限",
        "anchor": "requirements"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "競合と代替アプリ",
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
            "text": "Jarvisは名前で呼びかけると、端末上のモデルを使って声か文字で答えるデスクトップアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "部屋の会話を聞き、短い一時的な文字起こしを保持して、意見を求められたときに答えます。"
          }
        ],
        "items": [
          "保守状況：リリース2.10.1と2026年12月20日のコミットがあり、停滞の警告は対象外です。",
          "モデル：OllamaまたはOpenAI互換サーバー、ローカル音声認識、Piperの音声。",
          "ライセンス：独自の非商用ライセンスで、オープンソースではありません。",
          "記憶：日記とナレッジグラフは端末に保存される、とプロジェクトは述べています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはJarvisの実機テストを行っていません。このレビューは公式サイト、リポジトリ、ライセンスに基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Jarvisをインストールする前に",
        "content": "**まず使うOSと利用目的を確認してください。**",
        "items": [
          "口述入力はmacOS 26以降で利用できません（[プロジェクトのIssue](https://github.com/isair/jarvis/issues/172)）。LinuxではX11が必要で、Waylandは限定的です。",
          "[ライセンス](https://github.com/isair/jarvis/blob/main/LICENSE)は非商用利用のみ認めます。業務利用には別の商用ライセンスが必要です。",
          "Windows：2026年12月17日の[利用者の報告](https://github.com/isair/jarvis/issues/1308)では、未署名ビルドがアプリケーション制御ポリシーでブロックされました。",
          "音声の聞き取り中は、短い文字起こしに周囲の会話も含まれます。同席者に伝え、必要に応じて一時停止してください。",
          "代替：[Jarvis for Mac](/ja/power-local-llm/jarvis-mac-review)（別プロジェクト）、[OpenVoiceOS](/ja/power-local-llm/openvoiceos-review)、[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)。"
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Jarvisとは",
        "content": [
          "**Jarvisは会話に加わることを想定し、文のどこで名前を呼んでもそのまま話し続けられます。** 浮かぶ顔、トレイメニュー、テキストチャットの画面があります。",
          "プロジェクトはWeb検索、天気、スクリーンショットの文字認識、ファイル操作、タイマー、MCPツール、任意の口述入力を挙げています。開発は主にmacOSで行われ、WindowsやLinuxでは動作が異なる場合があるとしています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**JarvisはGitHub Releasesから圧縮ファイルを入手し、展開して起動します。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS",
            "内容": "Apple Silicon版かIntel版のzip。アプリケーションへ移動し右クリックで開く"
          },
          {
            "項目": "Windows",
            "内容": "x64のzip。展開してJarvis.exeを実行"
          },
          {
            "項目": "Linux",
            "内容": "x64のtar.gz（Ubuntu 24.04でビルド）"
          },
          {
            "項目": "ダウンロード",
            "内容": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "項目": "公式サイト",
            "内容": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "2026年12月20日のリリース2.10.1。設定ウィザードで音声・チャットモデルとモデルサーバーを選べます。"
      },
      "setup": {
        "id": "setup",
        "title": "Jarvisの導入手順",
        "content": [
          "**手順はREADMEに沿っています。**"
        ],
        "numberedItems": [
          "GitHub Releasesから使用OS用のアーカイブを取得して展開します。",
          "macOSはアプリケーションへ移し、右クリックから「開く」。WindowsはJarvis.exe、Linuxは./Jarvis/Jarvisを実行します。",
          "設定ウィザードでOllama、またはLM StudioなどのOpenAI互換サーバーと、音声認識モデルを選びます。",
          "マイクの使用を許可し、最初のモデルのダウンロードを待ちます。",
          "聞き取り開始の表示が出たら「Jarvis, help me think through my day」と話しかけます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下の機能はプロジェクトのページによる説明です。**"
        ],
        "items": [
          "**音声とテキストのチャット：**同じ会話を共有し、テキスト返答は無音です。",
          "**ローカルの記憶：**Memory Viewerで閲覧できます。",
          "**口述入力：**対応環境ではホットキーで他のアプリに入力します。",
          "**MCPサーバー：**ブラウザー操作やスマートホームなどと接続します。",
          "**停止の音声命令**と、返答を止める任意の「シーッ」音。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**話し合いの途中で聞く。** 「Jarvis, what do you think?」は直前の会話を踏まえます。",
          "**振り返る。** 過去の会話を尋ね、Memory Viewerで確認します。",
          "**文字で使う。** 顔を右クリックしてChatを開きます。文字の返答は無音です。",
          "**道具を足す。** MCPサーバーを接続し、ブラウザー操作やスマートホームに使います。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件と制限",
        "content": [
          "**必要なメモリは選ぶモデルで変わります。**"
        ],
        "items": [
          "READMEの既定チャットモデルはgemma4:e4bで、小さい選択肢もあります。",
          "音声認識と、別に使う高速モデルにもメモリが必要です。",
          "ソースから入れる場合はPython 3.11以降が必要で、配布版には不要です。",
          "モデル取得時に通信が必要で、Web検索と天気は利用時にも必要です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "items": [
          "**小型の機器:** `qwen3.5:0.8b`",
          "**メモリーが少ない場合:** `gemma4:e2b`",
          "**標準:** `gemma4:e4b`",
          "**大きめのローカル環境:** `qwen3.8:27b`",
          "**音声：** Whisperは標準で多言語モード、読み上げはPiperで、初期音声はイギリス英語です（[設定ガイド](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md)）。日本語で使う場合は認識・会話モデルと読み上げ音声の対応を確認してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによると、音声認識、モデル、音声合成、記憶はすべて端末上で動かせ、クラウドAIは不要です。** 外部に設定したモデル接続先には、そこへ送る内容が届きます（[プライバシーページ](https://ilyssa-software.github.io/jarvis/privacy/)）。",
          "READMEは、機微な情報はモデルの文脈や日記に入る前に伏せられ、Webツール、MCP連携、モデル取得、更新確認は通信を使う場合があるとしています。通信を減らす設定はファイアウォールではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "個人情報の伏せ字化とネットワーク設定はプロジェクトの説明です。機密情報を扱う前にご自身で確認してください。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**ヘッドセットの出力側を選ぶ。** 設定でマイク側のプロファイルを選びます。",
          "**大きすぎるWhisperモデル。** メモリー不足なら他のアプリを閉じるか小さいモデルにして再起動します。",
          "**Web検索オフを通信遮断と考える。** 更新確認などは通信する場合があります。",
          "**無料の条件で業務利用する。** 商用利用には別ライセンスが必要です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Jarvis for Mac](/ja/power-local-llm/jarvis-mac-review)",
            "対応環境": "macOS",
            "価格 / ライセンス": "無料 / レビュー参照",
            "主な違い": "同名の別プロジェクトで、macOS専用"
          },
          {
            "アプリ": "[OpenVoiceOS](/ja/power-local-llm/openvoiceos-review)",
            "対応環境": "Linux, macOS, Raspberry Pi, Docker",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "LinuxやRaspberry Pi向けのコミュニティ音声基盤"
          },
          {
            "アプリ": "[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)",
            "対応環境": "Home Assistant, Android, iOS",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "スマートホーム内の音声アシスタント"
          },
          {
            "アプリ": "[Leon](/ja/power-local-llm/leon-ai-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "オープンソースの個人アシスタント基盤"
          }
        ],
        "note": "各プロジェクトの最新のライセンスと要件を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Jarvis for Macと同じアプリですか。",
            "a": "いいえ。別の開発者による別プロジェクトです。本ページはisair/jarvisを扱います。"
          },
          {
            "q": "仕事で使えますか。",
            "a": "非商用利用は無料です。商用利用には権利者の別ライセンスが必要なので、事前に問い合わせてください。"
          },
          {
            "q": "スマートフォン版はありますか。",
            "a": "ありません。既知の制限として挙げられています。"
          },
          {
            "q": "手元のモデルサーバーは使えますか。",
            "a": "はい。OllamaやLM Studio、oMLX、llama.cppなどのOpenAI互換サーバーを接続できます。"
          },
          {
            "q": "Jarvisは無料ですか？",
            "a": "個人、教育、研究などの非商用利用は無料です。商用利用には権利者の別ライセンスが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Jarvisは更新が頻繁で、プライバシーを重視し、制限を明記している音声アシスタントです。ある程度の性能のパソコンで、文脈を踏まえた音声会話をローカルモデルで使いたい個人に向きます。macOS 26以降の口述、追加ライセンスなしの商用利用、管理されたWindows向けの署名付きビルドが必要なら別の選択肢を探してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Jarvis公式サイト](https://ilyssa-software.github.io/jarvis/)、[プライバシー](https://ilyssa-software.github.io/jarvis/privacy/)、[導入ページ](https://ilyssa-software.github.io/jarvis/getting-started/)（2027年1月1日確認）。",
          "[README](https://github.com/isair/jarvis)と[リリース2.10.1](https://github.com/isair/jarvis/releases)（2027年1月1日確認）。",
          "[ライセンス](https://github.com/isair/jarvis/blob/main/LICENSE)（2027年1月1日確認）。",
          "Issue [172](https://github.com/isair/jarvis/issues/172)と[1308](https://github.com/isair/jarvis/issues/1308)（2027年1月1日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Jarvis for Macレビュー](/ja/power-local-llm/jarvis-mac-review) — 同名の別アプリ。",
          "[OpenVoiceOSレビュー](/ja/power-local-llm/openvoiceos-review) — コミュニティ音声基盤。",
          "[Leonレビュー](/ja/power-local-llm/leon-ai-review) — 個人アシスタント基盤。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの総覧。"
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Jarvis by isair 评测：能加入对话的本地语音助手",
    "seoTitle": "Jarvis by isair 评测：能加入对话的语音助手",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/) 由 Baris Sencan（GitHub 用户 isair）开发，是面向 macOS、Windows 和 Linux 的语音与文字助手，语音识别、语言模型和语音合成都运行在你自己的硬件上。非商业用途免费。最新版本是 2026年12月20日发布的 2.10.1。许多无关产品同名，本页只讨论 isair/jarvis。",
    "metaDescription": "Jarvis by isair 是本地语音助手，在一句话中间叫出名字，它就能接着刚才的话题回答，记忆保存在本机。本文介绍安装步骤、本地模型、许可条款与使用限制。",
    "twitterDescription": "Jarvis by isair 评测：可在句中随时呼唤、记忆保存在本机的本地语音助手。",
    "audience": "适合想在电脑上使用本地语音助手，并需要先了解平台限制和许可条款的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair 评测",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair 评测",
      "isair jarvis github",
      "jarvis 本地 AI 助手",
      "jarvis 语音助手 ollama",
      "jarvis 下载",
      "本地语音助手"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/) 是能加入对话的本地语音助手：在句子任意位置叫它的名字，它会结合刚才的内容回答。** **语音识别、对话模型和记忆都可以在本机运行。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Jarvis by isair 有什么特别之处？",
        "answer": "你可以在谈话中途直接叫它的名字，它利用周围语音的简短临时转写，结合上下文作答。",
        "bullets": [
          "个人及其他非商业使用免费，商业使用需要单独授权。",
          "提供 macOS（Apple Silicon 和 Intel）、Windows x64、Linux x64 下载。",
          "使用 Ollama 或 LM Studio 等兼容 OpenAI 的服务器。",
          "2.10.1 版本发布于 2026年12月20日。"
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
        "label": "安装 Jarvis 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Jarvis 是什么？",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Jarvis",
        "anchor": "setup"
      },
      {
        "label": "资料中记载的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "数据流向与隐私",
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
            "text": "Jarvis 是一款按名字呼唤的桌面助手，用你电脑上的模型以语音或文字作答。"
          },
          {
            "type": "plain-terms",
            "text": "它可以在房间里聆听，保留简短的临时转写，当你问它看法时作出回答。"
          }
        ],
        "items": [
          "维护状态：有 2.10.1 版本和 2026年12月20日的提交，不适用停更警告。",
          "模型：Ollama 或兼容 OpenAI 的服务器，加上本地语音识别和 Piper 语音。",
          "许可：项目自定的非商业许可证，并非开源许可。",
          "记忆：项目称日记和知识图谱保存在你的电脑上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实测过 Jarvis。本文依据官网、代码仓库和许可文件。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Jarvis 之前",
        "content": "**先确认你的操作系统和使用目的。**",
        "items": [
          "听写功能在 macOS 26 及以上不可用（[项目 issue](https://github.com/isair/jarvis/issues/172)）；Linux 上需要 X11，对 Wayland 支持有限。",
          "[许可证](https://github.com/isair/jarvis/blob/main/LICENSE)只允许非商业使用，企业使用需要单独的商业授权。",
          "Windows：2026年12月17日的一条[用户反馈](https://github.com/isair/jarvis/issues/1308)称未签名版本被应用控制策略拦截。",
          "开启语音聆听时，简短的转写会包含周围的谈话。请告知在场的人，并在需要时暂停。",
          "替代品：[Jarvis for Mac](/zh/power-local-llm/jarvis-mac-review)（另一个项目）、[OpenVoiceOS](/zh/power-local-llm/openvoiceos-review) 或 [Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)。"
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Jarvis 是什么？",
        "content": [
          "**Jarvis 的设计是参与对话：在句子任意位置叫出它的名字，然后自然地继续说。** 应用包含悬浮头像、托盘菜单和文字聊天窗口。",
          "项目列出网页搜索、天气、截图文字识别、文件访问、计时器、MCP 工具和可选听写。项目称主要在 macOS 上开发，Windows 和 Linux 上的表现可能不同。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Jarvis 从 GitHub Releases 下载压缩包，解压后运行。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "macOS",
            "说明": "Apple Silicon 或 Intel 的 zip；移到“应用程序”后右键打开"
          },
          {
            "项目": "Windows",
            "说明": "x64 zip，解压后运行 Jarvis.exe"
          },
          {
            "项目": "Linux",
            "说明": "x64 tar.gz，在 Ubuntu 24.04 上构建"
          },
          {
            "项目": "下载",
            "说明": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "项目": "官网",
            "说明": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "项目": "隐私页面",
            "说明": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "2.10.1 版本发布于 2026年12月20日。设置向导帮助选择语音与对话模型及模型服务器。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Jarvis",
        "content": [
          "**步骤依照 README。**"
        ],
        "numberedItems": [
          "从 GitHub Releases 下载对应系统的压缩包并解压。",
          "macOS：移入“应用程序”，右键选择“打开”；Windows：运行 Jarvis.exe；Linux：运行 ./Jarvis/Jarvis。",
          "在设置向导中选择 Ollama 或 LM Studio 等 OpenAI 兼容服务器，并选语音识别模型。",
          "授予麦克风权限，等待首批模型下载完成。",
          "提示正在聆听后，说“Jarvis, help me think through my day”。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料中记载的功能",
        "content": [
          "**以下功能均来自项目页面的描述。**"
        ],
        "items": [
          "**语音与文字对话：**共享同一会话，文字回复不发声。",
          "**本地记忆：**可在 Memory Viewer 中浏览。",
          "**听写：**在支持的系统上用快捷键输入到其他应用。",
          "**MCP 服务器：**连接浏览器自动化、智能家居等工具。",
          "**语音停止指令**以及可选的“嘘”声打断回复。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**讨论中插问。** “Jarvis, what do you think?” 会参考刚才的谈话。",
          "**回顾。** 询问以前的对话，并在 Memory Viewer 中查看。",
          "**改用文字。** 右键点击头像打开 Chat，文字回复不发声。",
          "**扩展工具。** 接入 MCP 服务器，例如浏览器自动化或智能家居控制。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": [
          "**内存需求取决于所选模型。**"
        ],
        "items": [
          "README 的默认对话模型是 gemma4:e4b，也有更小的选项。",
          "语音识别和可能单独使用的快速模型同样占用内存。",
          "从源码安装需要 Python 3.11 及以上，发布的压缩包则不需要。",
          "下载模型时需要联网一次；网页搜索和天气在使用时需要。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**较低配置:** `qwen3.5:0.8b`",
          "**内存紧张:** `gemma4:e2b`",
          "**默认:** `gemma4:e4b`",
          "**较高的本地配置:** `qwen3.8:27b`",
          "**语音：** Whisper 默认多语言模式，朗读使用 Piper，默认音色为英式英语（[配置指南](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md)）。用中文时请确认识别模型、对话模型和朗读音色是否支持。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称语音识别、模型、语音合成和记忆都可以在你的电脑上运行，不需要云端 AI 服务。** 若把模型端点设在别处，发给它的请求会到达那里，见[隐私页面](https://ilyssa-software.github.io/jarvis/privacy/)。",
          "README 称敏感信息在进入模型上下文或日记前会被遮盖，网页工具、MCP 集成、模型下载和更新检查可能使用网络。其减少联网的设置不能替代防火墙。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "脱敏与网络设置是项目自身的说明；处理敏感内容前请自行核实。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**选了耳机的播放设备。** 请在设置中选择其麦克风配置。",
          "**Whisper 模型过大。** 内存不足时关闭其他应用或换小模型后重启。",
          "**把关闭网页搜索当成防火墙。** 更新检查等仍可能联网。",
          "**按免费条款用于工作。** 商业用途需要单独许可。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Jarvis for Mac](/zh/power-local-llm/jarvis-mac-review)",
            "平台": "macOS",
            "价格 / 许可": "免费 / 见评测",
            "主要区别": "同名的另一个项目，仅限 macOS"
          },
          {
            "应用": "[OpenVoiceOS](/zh/power-local-llm/openvoiceos-review)",
            "平台": "Linux, macOS, Raspberry Pi, Docker",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "面向 Linux 和 Raspberry Pi 的社区语音平台"
          },
          {
            "应用": "[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)",
            "平台": "Home Assistant, Android, iOS",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "智能家居系统内置的语音助手"
          },
          {
            "应用": "[Leon](/zh/power-local-llm/leon-ai-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "开源个人助手框架"
          }
        ],
        "note": "请查看各项目当前的许可与要求。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "它和 Jarvis for Mac 是同一个应用吗？",
            "a": "不是。那是另一位开发者的独立项目，本页介绍的是 isair/jarvis。"
          },
          {
            "q": "工作中能用吗？",
            "a": "非商业使用免费。商业使用需要权利人的单独授权，请事先咨询。"
          },
          {
            "q": "有手机应用吗？",
            "a": "没有，项目将其列为已知限制。"
          },
          {
            "q": "能用自己的模型服务器吗？",
            "a": "可以。设置时可连接 Ollama，或 LM Studio、oMLX、llama.cpp 等兼容 OpenAI 的服务器。"
          },
          {
            "q": "Jarvis 免费吗？",
            "a": "个人、教育、研究等非商业用途免费；商业用途需向版权方另行取得许可。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Jarvis 是一款更新频繁、注重隐私、并清楚列出自身限制的语音助手。适合电脑性能尚可、想用本地模型做结合上下文语音对话的个人用户。如果你需要 macOS 26 及以上的听写、无需另行授权的商业使用，或用于受管控 Windows 的签名版本，请另找方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Jarvis 官网](https://ilyssa-software.github.io/jarvis/)、[隐私页面](https://ilyssa-software.github.io/jarvis/privacy/)和[安装页面](https://ilyssa-software.github.io/jarvis/getting-started/)，2027年1月1日查阅。",
          "[README](https://github.com/isair/jarvis) 与 [2.10.1 版本](https://github.com/isair/jarvis/releases)，2027年1月1日查阅。",
          "[许可证](https://github.com/isair/jarvis/blob/main/LICENSE)，2027年1月1日查阅。",
          "项目 issue [172](https://github.com/isair/jarvis/issues/172) 和 [1308](https://github.com/isair/jarvis/issues/1308)，2027年1月1日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Jarvis for Mac 评测](/zh/power-local-llm/jarvis-mac-review) — 同名的另一款应用。",
          "[OpenVoiceOS 评测](/zh/power-local-llm/openvoiceos-review) — 社区语音平台。",
          "[Leon 评测](/zh/power-local-llm/leon-ai-review) — 个人助手框架。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总览。"
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Jarvis by isair: مساعد صوتي محلي يشارك في الحديث",
    "seoTitle": "مراجعة Jarvis by isair: مساعد صوتي يشارك الحديث",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/) من تطوير Baris Sencan (مستخدم GitHub المسمى isair) مساعد صوتي ونصي لأنظمة macOS وWindows وLinux، يشغّل التعرف على الكلام والنموذج اللغوي والنطق على عتادك. وهو مجاني للاستخدام غير التجاري. أحدث إصدار 2.10.1 بتاريخ 20 ديسمبر 2026. تحمل منتجات كثيرة غير مرتبطة الاسم نفسه، وهذه الصفحة عن isair/jarvis فقط.",
    "metaDescription": "‏Jarvis by isair مساعد صوتي محلي تناديه في منتصف الجملة فيجيب من سياق الحديث، وذاكرته على حاسوبك. خطوات التثبيت والنماذج والترخيص والقيود.",
    "twitterDescription": "مراجعة Jarvis by isair: مساعد صوتي محلي تناديه في منتصف الجملة، وذاكرته على حاسوبك.",
    "audience": "لمن يريد مساعداً صوتياً محلياً على حاسوبه ويحتاج إلى معرفة حدود المنصة والرخصة أولاً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Jarvis isair",
    "targetKeywords": [
      "jarvis isair",
      "مراجعة jarvis isair",
      "isair jarvis github",
      "مساعد ذكاء اصطناعي محلي jarvis",
      "مساعد صوتي ollama",
      "تنزيل jarvis",
      "مساعد صوتي محلي"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/) مساعد صوتي محلي يشارك في الحديث: اذكر اسمه في أي موضع من الجملة فيجيب مراعيًا ما قيل قبل لحظات.** **يمكن تشغيل التعرف على الكلام ونموذج المحادثة والذاكرة على حاسوبك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يميز Jarvis by isair؟",
        "answer": "يمكنك مناداته باسمه وسط محادثة، فيستعين بنسخ نصي قصير ومؤقت للكلام القريب ليجيب في السياق.",
        "bullets": [
          "مجاني للاستخدام الشخصي وغير التجاري، والاستخدام التجاري يتطلب رخصة منفصلة.",
          "تنزيلات لنظام macOS (‏Apple Silicon وIntel) وWindows x64 وLinux x64.",
          "يستخدم Ollama أو خادماً متوافقاً مع OpenAI مثل LM Studio.",
          "الإصدار 2.10.1 بتاريخ 20 ديسمبر 2026."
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
        "label": "قبل تثبيت Jarvis",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Jarvis؟",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية تثبيت Jarvis",
        "anchor": "setup"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "تدفق البيانات والخصوصية",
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
            "text": "‏Jarvis مساعد مكتبي تناديه باسمه فيجيبك بالصوت أو النص بنماذج على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "يستطيع الإصغاء في الغرفة والاحتفاظ بنص مؤقت قصير والإجابة حين تسأله عن رأيه."
          }
        ],
        "items": [
          "الصيانة: الإصدار 2.10.1 وتغييرات بتاريخ 20 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج: Ollama أو خادم متوافق مع OpenAI، مع تعرف محلي على الكلام وأصوات Piper.",
          "الرخصة: رخصة خاصة غير تجارية وليست مفتوحة المصدر.",
          "الذاكرة: يوميات ومخطط معرفة محفوظان على حاسوبك بحسب المشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Jarvis عمليًا. تستند هذه المراجعة إلى الموقع الرسمي والمستودع والترخيص."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Jarvis",
        "content": "**تحقق أولاً من نظام تشغيلك ومن طريقة استخدامك المقصودة.**",
        "items": [
          "الإملاء غير متاح ابتداءً من macOS 26 ([تذكرة المشروع](https://github.com/isair/jarvis/issues/172))، وعلى Linux يحتاج إلى X11 مع دعم محدود لـ Wayland.",
          "تسمح [الرخصة](https://github.com/isair/jarvis/blob/main/LICENSE) بالاستخدام غير التجاري فقط، وتحتاج الشركات إلى رخصة منفصلة.",
          "على Windows: يفيد [بلاغ مستخدم](https://github.com/isair/jarvis/issues/1308) بتاريخ 17 ديسمبر 2026 بأن سياسة التحكم في التطبيقات حجبت النسخة غير الموقّعة.",
          "أثناء تفعيل الإصغاء يشمل النص المؤقت الكلام القريب. أخبر الحاضرين وأوقف الإصغاء عند الحاجة.",
          "البدائل: [Jarvis for Mac](/ar/power-local-llm/jarvis-mac-review) (مشروع مختلف) أو [OpenVoiceOS](/ar/power-local-llm/openvoiceos-review) أو [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "ما هو Jarvis؟",
        "content": [
          "**صُمم Jarvis ليشارك في المحادثة: تذكر اسمه في أي موضع من الجملة ثم تتابع كلامك بشكل طبيعي.** ويضم التطبيق وجهاً عائماً وقائمة في شريط النظام ونافذة محادثة نصية.",
          "يذكر المشروع البحث في الويب والطقس وقراءة النص من لقطات الشاشة والوصول إلى الملفات والمؤقتات وأدوات MCP والإملاء الاختياري. ويقول إنه يُطوَّر على macOS أساساً وقد يختلف سلوكه على Windows وLinux."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُنزَّل Jarvis من GitHub Releases كأرشيف تفكه ثم تشغّله.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS",
            "التفاصيل": "ملف zip لأجهزة Apple Silicon أو Intel؛ انقله إلى التطبيقات ثم افتحه بالنقر الأيمن"
          },
          {
            "البند": "Windows",
            "التفاصيل": "ملف zip لمعمارية x64؛ فكّه وشغّل Jarvis.exe"
          },
          {
            "البند": "Linux",
            "التفاصيل": "ملف tar.gz لمعمارية x64 مبني على Ubuntu 24.04"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "الإصدار 2.10.1 بتاريخ 20 ديسمبر 2026. يساعد معالج الإعداد في اختيار نماذج الكلام والمحادثة وخادم النماذج."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Jarvis",
        "content": [
          "**الخطوات تتبع ملف README.**"
        ],
        "numberedItems": [
          "نزّل الأرشيف المناسب لنظامك من GitHub Releases وفك ضغطه.",
          "في macOS انقل التطبيق إلى التطبيقات ثم انقر بالزر الأيمن واختر «فتح». في Windows شغّل Jarvis.exe، وفي Linux شغّل ‎./Jarvis/Jarvis.",
          "في معالج الإعداد اختر Ollama أو خادمًا متوافقًا مع OpenAI مثل LM Studio، ونموذجًا للتعرف على الكلام.",
          "اسمح بالوصول إلى الميكروفون وانتظر تنزيل النماذج الأولى.",
          "حين يعلن أنه يستمع قل: «Jarvis, help me think through my day»."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الوظائف مأخوذة من صفحات المشروع.**"
        ],
        "items": [
          "**محادثة صوتية ونصية** في حوار واحد، والردود النصية صامتة.",
          "**ذاكرة محلية** يمكن تصفحها في Memory Viewer.",
          "**الإملاء** في تطبيقات أخرى باختصار حيثما كان مدعوماً.",
          "**خوادم MCP** لأتمتة المتصفح والمنزل الذكي وأدوات أخرى.",
          "**أوامر إيقاف صوتية** وصوت «صه» اختياري لمقاطعة الرد."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**اسأله وسط نقاش.** يراعي «Jarvis, what do you think?» الحديث السابق.",
          "**استرجع.** اسأل عن محادثات سابقة وتصفحها في Memory Viewer.",
          "**اكتب بدل الكلام.** انقر الوجه بالزر الأيمن وافتح Chat، والردود النصية صامتة.",
          "**أضف أدوات.** اربط خوادم MCP، مثلًا لأتمتة المتصفح أو المنزل الذكي."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": [
          "**تعتمد حاجة الذاكرة على النماذج التي تختارها.**"
        ],
        "items": [
          "نموذج المحادثة الافتراضي في README هو gemma4:e4b مع خيارات أصغر.",
          "يحتاج التعرف على الكلام، وأي نموذج سريع ثانٍ، إلى ذاكرة أيضاً.",
          "التثبيت من الشفرة المصدرية يتطلب Python 3.11 أو أحدث، أما الحزم المنشورة فلا.",
          "تحتاج النماذج إلى اتصال مرة واحدة، والبحث في الويب والطقس أثناء الاستخدام."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**عتاد صغير:** `qwen3.5:0.8b`",
          "**ذاكرة محدودة:** `gemma4:e2b`",
          "**الافتراضي:** `gemma4:e4b`",
          "**إعداد محلي أكبر:** `qwen3.8:27b`",
          "**الصوت:** يعمل Whisper بالوضع متعدد اللغات افتراضيًا وتستخدم القراءة أصوات Piper، والصوت الافتراضي بالإنجليزية البريطانية ([دليل الإعداد](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md)). للعربية تأكد من دعم النماذج وصوت القراءة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المشروع يمكن أن يعمل التعرف على الكلام والنماذج وتوليد الصوت والذاكرة على حاسوبك دون أي خدمة ذكاء اصطناعي سحابية.** أما نقطة النموذج المضبوطة خارجياً فتتلقى ما يُرسل إليها؛ راجع [صفحة الخصوصية](https://ilyssa-software.github.io/jarvis/privacy/).",
          "يذكر README أن المعلومات الحساسة تُحجب قبل وصولها إلى سياق النموذج أو اليوميات، وأن أدوات الويب وتكاملات MCP وتنزيل النماذج وفحص التحديثات قد تستخدم الشبكة. وإعدادات تقليل الاتصال ليست جداراً نارياً."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "حجب البيانات الحساسة وإعدادات الشبكة من وصف المشروع نفسه، فتحقّق منها قبل الاعتماد عليها مع مواد حساسة."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**اختيار جهاز إخراج السماعة.** اختر ملف الميكروفون الخاص بها من الإعدادات.",
          "**نموذج Whisper أكبر من الذاكرة.** أغلق التطبيقات أو اختر أصغر ثم أعد التشغيل.",
          "**اعتبار إيقاف البحث جدارًا ناريًا.** قد تستمر فحوص التحديث وأدوات أخرى في استخدام الشبكة.",
          "**استخدامه في العمل بالشروط المجانية.** الاستخدام التجاري يحتاج ترخيصًا منفصلًا."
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
            "التطبيق": "[Jarvis for Mac](/ar/power-local-llm/jarvis-mac-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / راجع المراجعة",
            "الفرق الأساسي": "مشروع مختلف بالاسم نفسه لنظام macOS فقط"
          },
          {
            "التطبيق": "[OpenVoiceOS](/ar/power-local-llm/openvoiceos-review)",
            "المنصات": "Linux, macOS, Raspberry Pi, Docker",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "منصة صوتية مجتمعية لـ Linux وRaspberry Pi"
          },
          {
            "التطبيق": "[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)",
            "المنصات": "Home Assistant, Android, iOS",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "مساعد صوتي داخل نظام منزل ذكي"
          },
          {
            "التطبيق": "[Leon](/ar/power-local-llm/leon-ai-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "إطار مفتوح المصدر لمساعد شخصي"
          }
        ],
        "note": "تحقّق من الترخيص والمتطلبات الحالية لكل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل هو نفسه تطبيق Jarvis for Mac؟",
            "a": "لا، ذاك مشروع منفصل لمطوّر آخر. هذه الصفحة تخص isair/jarvis."
          },
          {
            "q": "هل أستطيع استخدامه في العمل؟",
            "a": "الاستخدام غير التجاري مجاني، أما التجاري فيتطلب رخصة من صاحب الحقوق، فاطلبها أولاً."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "لا، ويذكر المشروع ذلك ضمن القيود المعروفة."
          },
          {
            "q": "هل أستطيع استخدام خادم نماذج خاص بي؟",
            "a": "نعم، يربط الإعداد Ollama أو خادماً متوافقاً مع OpenAI مثل LM Studio أو oMLX أو llama.cpp."
          },
          {
            "q": "هل Jarvis مجاني؟",
            "a": "نعم للاستخدام الشخصي والتعليمي والبحثي وغيره من الاستخدام غير التجاري. أما التجاري فيحتاج ترخيصًا منفصلًا من صاحب الحقوق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "‏Jarvis مساعد صوتي كثير التحديث ومهتم بالخصوصية ويعلن قيوده بوضوح. يناسب المستخدم الشخصي صاحب حاسوب قادر الذي يريد حواراً صوتياً يراعي السياق بنماذج محلية. ابحث عن غيره إن احتجت الإملاء على macOS 26 وما بعده، أو الاستخدام التجاري دون رخصة إضافية، أو نسخة موقّعة لجهاز Windows مقيَّد."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Jarvis](https://ilyssa-software.github.io/jarvis/) و[صفحة الخصوصية](https://ilyssa-software.github.io/jarvis/privacy/) و[صفحة الإعداد](https://ilyssa-software.github.io/jarvis/getting-started/)، قُرئت في 1 يناير 2027.",
          "[ملف README](https://github.com/isair/jarvis) و[الإصدار 2.10.1](https://github.com/isair/jarvis/releases)، قُرئا في 1 يناير 2027.",
          "[الرخصة](https://github.com/isair/jarvis/blob/main/LICENSE)، قُرئت في 1 يناير 2027.",
          "تذكرتا المشروع [172](https://github.com/isair/jarvis/issues/172) و[1308](https://github.com/isair/jarvis/issues/1308)، قُرئتا في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Jarvis for Mac](/ar/power-local-llm/jarvis-mac-review) — التطبيق الآخر بالاسم نفسه.",
          "[مراجعة OpenVoiceOS](/ar/power-local-llm/openvoiceos-review) — منصة صوتية مجتمعية.",
          "[مراجعة Leon](/ar/power-local-llm/leon-ai-review) — إطار لمساعد شخصي.",
          "[دليل برامج النماذج المحلية](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Jarvis by isair 리뷰: 대화에 함께하는 로컬 음성 비서",
    "seoTitle": "Jarvis by isair 리뷰: 대화에 함께하는 로컬 음성 비서",
    "intro": "[Jarvis](https://ilyssa-software.github.io/jarvis/)는 Baris Sencan(GitHub 사용자 isair)이 만든 macOS·Windows·Linux용 음성·텍스트 비서로, 음성 인식, 언어 모델, 음성 합성을 내 하드웨어에서 실행합니다. 비상업적 사용은 무료입니다. 최신 버전은 2026년 12월 20일의 2.10.1입니다. 이름이 같은 무관한 제품이 많으며, 이 페이지는 isair/jarvis만 다룹니다.",
    "metaDescription": "Jarvis by isair는 문장 중간에 이름을 불러도 대화 맥락에 맞춰 답하는 로컬 음성 비서입니다. 기억은 내 컴퓨터에 저장됩니다. 설치, 모델, 라이선스, 제한 사항 정리.",
    "twitterDescription": "Jarvis by isair 리뷰: 문장 중간에 불러도 답하고 기억을 내 컴퓨터에 저장하는 로컬 음성 비서.",
    "audience": "데스크톱에서 로컬 음성 비서를 쓰려 하고 플랫폼 제한과 라이선스를 먼저 확인해야 하는 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Jarvis isair 리뷰",
    "targetKeywords": [
      "jarvis isair",
      "jarvis isair 리뷰",
      "isair jarvis github",
      "jarvis 로컬 AI 비서",
      "jarvis 음성 비서 ollama",
      "jarvis 다운로드",
      "로컬 음성 비서"
    ],
    "current_models_mentioned": [
      "Gemma",
      "Qwen",
      "Whisper",
      "Piper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**[Jarvis by isair](https://ilyssa-software.github.io/jarvis/)는 대화에 함께할 수 있는 로컬 음성 비서입니다. 문장 어디에서든 이름을 부르면 방금 나눈 이야기를 반영해 답합니다.** **음성 인식, 대화 모델, 기억은 내 컴퓨터에서 실행할 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Jarvis by isair의 특별한 점은 무엇인가요?",
        "answer": "대화 중간에 이름을 부를 수 있고, 주변 발화의 짧은 임시 기록을 활용해 맥락에 맞게 답합니다.",
        "bullets": [
          "개인 등 비상업적 사용은 무료이며 상업적 사용에는 별도 라이선스가 필요합니다.",
          "macOS(Apple Silicon·Intel), Windows x64, Linux x64용 다운로드를 제공합니다.",
          "Ollama 또는 LM Studio 같은 OpenAI 호환 서버를 사용합니다.",
          "2026년 12월 20일 릴리스 2.10.1."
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
        "label": "Jarvis 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Jarvis란?",
        "anchor": "what-is-isair-jarvis"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Jarvis 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "자료에 기재된 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "Jarvis는 이름을 부르면 내 컴퓨터의 모델로 음성이나 글로 답하는 데스크톱 비서입니다."
          },
          {
            "type": "plain-terms",
            "text": "방 안의 대화를 듣고 짧은 임시 기록을 유지하다가 의견을 물으면 답할 수 있습니다."
          }
        ],
        "items": [
          "관리 상태: 릴리스 2.10.1과 2026년 12월 20일 커밋이 있어 방치 경고 대상이 아닙니다.",
          "모델: Ollama 또는 OpenAI 호환 서버, 로컬 음성 인식과 Piper 음성.",
          "라이선스: 자체 비상업용 라이선스이며 오픈 소스가 아닙니다.",
          "기억: 일기와 지식 그래프가 내 컴퓨터에 저장된다고 프로젝트가 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Jarvis를 직접 테스트하지 않았습니다. 이 리뷰는 공식 사이트, 저장소, 라이선스를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Jarvis 설치 전에",
        "content": "**먼저 운영체제와 사용 목적을 확인하세요.**",
        "items": [
          "받아쓰기는 macOS 26 이상에서 사용할 수 없습니다([프로젝트 이슈](https://github.com/isair/jarvis/issues/172)). Linux에서는 X11이 필요하고 Wayland 지원은 제한적입니다.",
          "[라이선스](https://github.com/isair/jarvis/blob/main/LICENSE)는 비상업적 사용만 허용합니다. 업무용에는 별도의 상업 라이선스가 필요합니다.",
          "Windows: 2026년 12월 17일 [사용자 보고](https://github.com/isair/jarvis/issues/1308)에 따르면 서명 없는 빌드가 응용 프로그램 제어 정책에 차단되었습니다.",
          "음성 듣기가 켜져 있으면 짧은 기록에 주변 대화가 포함됩니다. 함께 있는 사람에게 알리고 필요하면 일시 중지하세요.",
          "대안: [Jarvis for Mac](/ko/power-local-llm/jarvis-mac-review)(다른 프로젝트), [OpenVoiceOS](/ko/power-local-llm/openvoiceos-review), [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-isair-jarvis",
        "title": "Jarvis란?",
        "content": [
          "**Jarvis는 대화에 끼어드는 것을 염두에 두고 만들어져, 문장 어디서든 이름을 부르고 자연스럽게 이어 말하면 됩니다.** 떠 있는 얼굴, 트레이 메뉴, 텍스트 채팅 창이 있습니다.",
          "프로젝트는 웹 검색, 날씨, 스크린샷 문자 인식, 파일 접근, 타이머, MCP 도구, 선택적 받아쓰기를 소개합니다. 주로 macOS에서 개발되므로 Windows와 Linux에서는 다르게 동작할 수 있다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Jarvis는 GitHub Releases에서 압축 파일을 내려받아 풀어 실행합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS",
            "내용": "Apple Silicon 또는 Intel용 zip. 응용 프로그램으로 옮긴 뒤 우클릭해 열기"
          },
          {
            "항목": "Windows",
            "내용": "x64 zip. 압축을 풀고 Jarvis.exe 실행"
          },
          {
            "항목": "Linux",
            "내용": "x64 tar.gz, Ubuntu 24.04에서 빌드"
          },
          {
            "항목": "다운로드",
            "내용": "[GitHub Releases](https://github.com/isair/jarvis/releases)"
          },
          {
            "항목": "웹사이트",
            "내용": "[ilyssa-software.github.io/jarvis](https://ilyssa-software.github.io/jarvis/)"
          },
          {
            "항목": "개인정보",
            "내용": "[ilyssa-software.github.io/jarvis/privacy](https://ilyssa-software.github.io/jarvis/privacy/)"
          }
        ],
        "note": "2026년 12월 20일 릴리스 2.10.1. 설정 마법사로 음성·대화 모델과 모델 서버를 고릅니다."
      },
      "setup": {
        "id": "setup",
        "title": "Jarvis 설치 방법",
        "content": [
          "**순서는 README를 따릅니다.**"
        ],
        "numberedItems": [
          "GitHub Releases에서 운영체제용 압축 파일을 받아 풉니다.",
          "macOS는 응용 프로그램으로 옮긴 뒤 오른쪽 클릭 후 \"열기\", Windows는 Jarvis.exe, Linux는 ./Jarvis/Jarvis를 실행합니다.",
          "설정 마법사에서 Ollama 또는 LM Studio 같은 OpenAI 호환 서버와 음성 인식 모델을 고릅니다.",
          "마이크 사용을 허용하고 첫 모델 다운로드를 기다립니다.",
          "듣고 있다는 표시가 나오면 \"Jarvis, help me think through my day\"라고 말합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료에 기재된 기능",
        "content": [
          "**아래 기능은 프로젝트 페이지의 설명입니다.**"
        ],
        "items": [
          "**음성·텍스트 채팅:** 하나의 대화를 공유하며 글 답변은 소리가 나지 않습니다.",
          "**로컬 기억:** Memory Viewer에서 살펴볼 수 있습니다.",
          "**받아쓰기:** 지원되는 환경에서 단축키로 다른 앱에 입력합니다.",
          "**MCP 서버:** 브라우저 자동화, 스마트 홈 등 도구를 연결합니다.",
          "**음성 중지 명령**과 답변을 끊는 선택적 “쉿” 소리."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**토론 중에 묻기.** \"Jarvis, what do you think?\"는 앞선 대화를 반영합니다.",
          "**기억 찾기.** 지난 대화를 묻고 Memory Viewer에서 확인합니다.",
          "**글로 쓰기.** 얼굴을 오른쪽 클릭해 Chat을 엽니다. 글 답변은 소리가 없습니다.",
          "**도구 추가.** MCP 서버를 연결해 브라우저 자동화나 스마트홈에 씁니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": [
          "**필요한 메모리는 선택한 모델에 따라 다릅니다.**"
        ],
        "items": [
          "README의 기본 대화 모델은 gemma4:e4b이며 더 작은 선택지도 있습니다.",
          "음성 인식과 별도의 빠른 모델도 메모리를 사용합니다.",
          "소스 설치에는 Python 3.11 이상이 필요하지만 배포 압축 파일에는 필요 없습니다.",
          "모델을 받을 때 한 번 연결이 필요하고, 웹 검색과 날씨는 사용할 때 필요합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**작은 하드웨어:** `qwen3.5:0.8b`",
          "**메모리가 부족할 때:** `gemma4:e2b`",
          "**기본값:** `gemma4:e4b`",
          "**더 큰 로컬 구성:** `qwen3.8:27b`",
          "**음성:** Whisper는 기본이 다국어 모드이고 읽기에는 Piper를 쓰며 기본 목소리는 영국 영어입니다([설정 가이드](https://github.com/isair/jarvis/blob/main/docs/CONFIGURATION.md)). 한국어로 쓰려면 인식·대화 모델과 읽기 음성의 지원 여부를 확인하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트는 음성 인식, 모델, 음성 합성, 기억을 모두 내 컴퓨터에서 실행할 수 있고 클라우드 AI 서비스가 필요 없다고 말합니다.** 모델 접속 주소를 외부로 설정하면 그곳으로 보내는 내용이 전달됩니다. [개인정보 페이지](https://ilyssa-software.github.io/jarvis/privacy/)를 참고하세요.",
          "README는 민감한 정보가 모델 문맥이나 일기에 들어가기 전에 가려지며, 웹 도구, MCP 연동, 모델 다운로드, 업데이트 확인은 네트워크를 쓸 수 있다고 설명합니다. 접속을 줄이는 설정은 방화벽이 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "민감 정보 가림과 네트워크 설정은 프로젝트의 설명이므로, 민감한 자료를 맡기기 전에 직접 확인하세요."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**헤드셋의 재생 장치를 선택.** 설정에서 마이크 프로필을 고르세요.",
          "**너무 큰 Whisper 모델 유지.** 메모리가 부족하면 앱을 닫거나 작은 모델로 바꾸고 다시 시작합니다.",
          "**웹 검색 끄기를 방화벽으로 착각.** 업데이트 확인 등은 여전히 네트워크를 쓸 수 있습니다.",
          "**무료 조건으로 업무에 사용.** 상업적 사용에는 별도 라이선스가 필요합니다."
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
            "앱": "[Jarvis for Mac](/ko/power-local-llm/jarvis-mac-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / 리뷰 참조",
            "주요 차이": "이름이 같은 다른 프로젝트, macOS 전용"
          },
          {
            "앱": "[OpenVoiceOS](/ko/power-local-llm/openvoiceos-review)",
            "플랫폼": "Linux, macOS, Raspberry Pi, Docker",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "Linux와 Raspberry Pi용 커뮤니티 음성 플랫폼"
          },
          {
            "앱": "[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)",
            "플랫폼": "Home Assistant, Android, iOS",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "스마트 홈 시스템에 포함된 음성 비서"
          },
          {
            "앱": "[Leon](/ko/power-local-llm/leon-ai-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오픈 소스 개인 비서 프레임워크"
          }
        ],
        "note": "각 프로젝트의 현재 라이선스와 요구 사항을 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Jarvis for Mac과 같은 앱인가요?",
            "a": "아닙니다. 다른 개발자의 별도 프로젝트입니다. 이 페이지는 isair/jarvis를 다룹니다."
          },
          {
            "q": "업무에 써도 되나요?",
            "a": "비상업적 사용은 무료입니다. 상업적 사용에는 권리자의 별도 라이선스가 필요하니 먼저 문의하세요."
          },
          {
            "q": "휴대전화 앱이 있나요?",
            "a": "없습니다. 프로젝트가 알려진 제한으로 밝히고 있습니다."
          },
          {
            "q": "내 모델 서버를 쓸 수 있나요?",
            "a": "네. Ollama 또는 LM Studio, oMLX, llama.cpp 같은 OpenAI 호환 서버를 연결할 수 있습니다."
          },
          {
            "q": "Jarvis는 무료인가요?",
            "a": "개인, 교육, 연구 등 비상업적 사용은 무료입니다. 상업적 사용에는 저작권자의 별도 라이선스가 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Jarvis는 자주 업데이트되고 개인정보를 중시하며 제한 사항을 분명히 밝히는 음성 비서입니다. 성능이 어느 정도 되는 컴퓨터에서 로컬 모델로 맥락 있는 음성 대화를 원하는 개인에게 맞습니다. macOS 26 이상의 받아쓰기, 별도 라이선스 없는 상업적 사용, 제한된 Windows용 서명 빌드가 필요하다면 다른 선택지를 찾으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Jarvis 웹사이트](https://ilyssa-software.github.io/jarvis/), [개인정보 페이지](https://ilyssa-software.github.io/jarvis/privacy/), [설치 페이지](https://ilyssa-software.github.io/jarvis/getting-started/) (2027년 1월 1일 확인).",
          "[README](https://github.com/isair/jarvis)와 [릴리스 2.10.1](https://github.com/isair/jarvis/releases) (2027년 1월 1일 확인).",
          "[라이선스](https://github.com/isair/jarvis/blob/main/LICENSE) (2027년 1월 1일 확인).",
          "프로젝트 이슈 [172](https://github.com/isair/jarvis/issues/172), [1308](https://github.com/isair/jarvis/issues/1308) (2027년 1월 1일 확인)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Jarvis for Mac 리뷰](/ko/power-local-llm/jarvis-mac-review) — 이름이 같은 다른 앱.",
          "[OpenVoiceOS 리뷰](/ko/power-local-llm/openvoiceos-review) — 커뮤니티 음성 플랫폼.",
          "[Leon 리뷰](/ko/power-local-llm/leon-ai-review) — 개인 비서 프레임워크.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
    "originalSource": "https://ilyssa-software.github.io/jarvis/"
  }
}
