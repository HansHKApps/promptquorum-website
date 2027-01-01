// Whispering Review: open-source dictation app by Epicenter
// Slug: whispering-review
// Sources read 2027-01-01 (no hands-on testing): README at tag v7.11.0 and on main, release v7.11.0 notes and assets, issue #2439, commits,
// Homebrew cask API, and the Handy, VoiceTypr and Amical READMEs. epicenter.so/whispering/ is linked as the official page only. No pictures.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md",
    "nugget": {
      "angle": "hands-free dictation with Ollama cleanup",
      "fact": "The 7.11.0 README describes a voice-activated mode for hands-free recording and transformations that can use any OpenAI-compatible endpoint, such as Ollama or LM Studio.",
      "sourceUrl": "https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md",
      "readDate": "2027-01-01"
    },
    "title": "Whispering Review: Free Hands-Free Dictation With Ollama",
    "seoTitle": "Whispering Review: Free Hands-Free Dictation With Ollama",
    "intro": "Whispering is a free, open-source dictation app from the [Epicenter](https://github.com/EpicenterHQ/epicenter) project. Its standout: it can listen hands-free and then pass the text to a language model you choose, including one on your own computer through Ollama or LM Studio, according to the [7.11.0 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
    "metaDescription": "Whispering review: free open-source dictation with a voice-activated mode and text cleanup through your own Ollama model. Setup, downloads and limits.",
    "twitterDescription": "Whispering review: speak hands-free, then let your own Ollama or LM Studio model tidy the text, as described in the 7.11.0 README.",
    "audience": "People who want free dictation on Mac, Windows or Linux, hands-free recording and a text cleanup step that can run on their own local model.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering review",
    "targetKeywords": [
      "whispering review",
      "whispering app",
      "epicenter whispering",
      "open source dictation app",
      "offline speech to text desktop",
      "whispering download"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering lets you dictate hands-free and clean up the text with your own local model: the 7.11.0 README describes a voice-activated mode and any OpenAI-compatible endpoint, such as Ollama or LM Studio.** The app is free, AGPL-3.0 licensed and offers downloads for macOS, Windows and Linux.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Whispering worth trying?",
        "answer": "You can dictate without holding a key and send the transcript to a local language model for cleanup, as the project’s 7.11.0 README describes. Speech recognition can also run on your computer.",
        "bullets": [
          "The project README says no account is needed.",
          "Downloads cover Apple silicon Macs, Windows and Linux.",
          "Free and open source under AGPL-3.0."
        ],
        "updatedDate": "2027-01"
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
        "label": "What Is Whispering?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Getting Started and Downloads",
        "anchor": "get-it"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Models",
        "anchor": "local-models"
      },
      {
        "label": "Features",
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
            "text": "Whispering is a free desktop app that turns a keyboard shortcut and your voice into pasted text."
          },
          {
            "type": "plain-terms",
            "text": "You speak, it types. Speech recognition and text cleanup can both stay on your computer if you pick local models."
          }
        ],
        "items": [
          "Hands-free: the voice-activated mode starts recording when you speak and stops when you finish.",
          "Local cleanup: point the transformation step at Ollama, LM Studio or another OpenAI-compatible endpoint.",
          "Installer: 7.11.0, published 27 December 2025; the source code was last updated on 31 December 2026.",
          "Local speech engines in 7.11.0: Parakeet on all three systems; Moonshine and Whisper C++ on macOS and Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Whispering. This review rests on the project’s GitHub repository, release pages and issue tracker."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Whispering",
        "content": "**Four things to know so the app you install matches what you expect.**",
        "items": [
          "The [main-branch README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) describes a newer build than the installer. For 7.11.0, follow the [README at that tag](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
          "On Windows, the [7.11.0 release notes](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0) list Parakeet as the only built-in local engine, and they call it English-only.",
          "A [user report](https://github.com/EpicenterHQ/epicenter/issues/2439) says 7.11.0 stops with an illegal instruction error on some Linux processors without AVX-512; the issue is open.",
          "Alternatives: [Handy](/power-local-llm/handy-review) or [VoiceTypr](/power-local-llm/voicetypr-review), compared below."
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "What Is Whispering?",
        "content": [
          "**Whispering is a dictation tool: press a shortcut, speak, and the text is copied or pasted at your cursor.** According to the 7.11.0 README, recordings and transcripts are stored locally on your device.",
          "The code lives in the [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) repository under AGPL-3.0, so you can read how audio and text are handled."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Getting Started and Downloads",
        "content": [
          "**Download from the official [7.11.0 release page](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": ".dmg for Apple silicon; the release lists no Intel Mac file"
          },
          {
            "Option": "Windows",
            "How to get it": ".exe or .msi (64-bit)"
          },
          {
            "Option": "Linux",
            "How to get it": ".AppImage, .deb or .rpm (64-bit x86)"
          },
          {
            "Option": "Homebrew (macOS)",
            "How to get it": "`brew install --cask whispering` ([cask](https://formulae.brew.sh/cask/whispering))"
          },
          {
            "Option": "Official page",
            "How to get it": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "7.11.0 is the newest desktop release on GitHub. Building the newer code yourself needs a developer setup."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Whispering",
        "content": [
          "**The order follows the 7.11.0 README; menu names may differ slightly in your build.**"
        ],
        "numberedItems": [
          "Download the installer for your system from the 7.11.0 release page and install it.",
          "Open Whispering and allow microphone access when your system asks.",
          "Open Settings, then Transcription, and choose an engine: a local one or a cloud service.",
          "For a local engine, pick a model, click Download and check that it shows as activated.",
          "Test it: press the record shortcut, say a sentence, press again and paste.",
          "Optional: switch to the Voice Activated tab on the home page for hands-free recording."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**These are the platform conditions the project states.**"
        ],
        "items": [
          "**Mac:** Apple silicon for the 7.11.0 download.",
          "**Windows:** 64-bit; per the release notes, local Parakeet needs no Vulkan or GPU drivers.",
          "**Linux:** 64-bit x86 packages; if your processor lacks AVX-512, see the crash report above.",
          "**Model download:** the release notes give about 30 MB for Moonshine Tiny and 65 MB for Moonshine Base."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Task",
          "Option in 7.11.0",
          "Where it runs"
        ],
        "rows": [
          {
            "Task": "Speech to text",
            "Option in 7.11.0": "Parakeet (English)",
            "Where it runs": "macOS, Windows, Linux"
          },
          {
            "Task": "Speech to text",
            "Option in 7.11.0": "Moonshine (English)",
            "Where it runs": "macOS, Linux"
          },
          {
            "Task": "Speech to text",
            "Option in 7.11.0": "Whisper C++ (65 languages)",
            "Where it runs": "macOS, Linux"
          },
          {
            "Task": "Speech to text",
            "Option in 7.11.0": "Speaches server",
            "Where it runs": "A server you run"
          },
          {
            "Task": "Text cleanup",
            "Option in 7.11.0": "Ollama, LM Studio, vLLM or another OpenAI-compatible endpoint",
            "Where it runs": "Your computer or your own server"
          }
        ],
        "note": "Sources: 7.11.0 release notes and README. Cloud options such as Groq, OpenAI and ElevenLabs need your own API key and receive your audio."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**The first four are in the 7.11.0 README or release notes; the last one comes from the newer main-branch README.**"
        ],
        "items": [
          "**Voice-activated mode.** Recording without holding a key.",
          "**Transformations.** Custom prompts on the model you choose.",
          "**Initial prompt.** Guide spelling of names and domain words with Whisper C++ or supporting cloud services.",
          "**Start at login.** Available on macOS, Windows and Linux.",
          "**In the newer build.** A text-file dictionary, live preview with some models and Markdown transcripts."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Hands-free notes.** Choose Voice Activated, press the shortcut once, then talk; recording starts with your voice and stops after a pause.",
          "**Tidy dictation with a local model.** Open Transformations, create one with a Prompt Transform step, enter your OpenAI-compatible base URL (Ollama or LM Studio) and select it in the recording settings.",
          "**Translate while you dictate.** The same transformation step can translate the transcript before it reaches your clipboard."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Recording before a model is downloaded.** The README says a local engine needs a downloaded model first.",
          "**Expecting features from the newer README.** Terminal commands and live preview belong to the newer build, not to 7.11.0.",
          "**Shortcut stops working on macOS.** The README blames App Nap; bring the window to the front or use Voice Activated mode.",
          "**Microphone access denied.** Enable Whispering under your system’s privacy settings for the microphone."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a local engine and a local cleanup model, audio and text are processed on your own computer or server.** If you choose a cloud transcription service, your audio goes to that provider; a cloud cleanup service receives the transcript. The 7.11.0 README says there are no Epicenter servers in between."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s statements, not audit results. The 7.11.0 README also describes anonymized event logging through Aptabase, which you can turn off in settings."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who want a free, hands-free dictation tool** on Mac, Windows or Linux.",
          "**Ollama and LM Studio users** who want their own model to clean up dictated text.",
          "**Developers** who want to read or build the code themselves."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering vs Handy and VoiceTypr",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Works offline with local Whisper or Parakeet models"
          },
          {
            "App": "[Amical](/power-local-llm/amical-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Free tier + paid cloud / MIT",
            "Key difference": "Local Whisper and Parakeet, hands-free press-once mode"
          },
          {
            "App": "[VoiceTypr](/power-local-llm/voicetypr-review)",
            "Platforms": "Mac (14+), Windows",
            "Price / licence": "Paid, one-time / AGPL-3.0",
            "Key difference": "Local models by default, cloud modes optional"
          }
        ],
        "note": "Pick Handy if you want a more recently released build that works fully offline, VoiceTypr if you prefer a paid lifetime licence on Mac or Windows, and Whispering for voice-activated recording with your choice of cleanup model."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Whispering safe to use?",
            "a": "The code is open source under AGPL-3.0 and dictation needs no account. With local engines, processing stays on your machine according to the project. Analytics can be switched off in settings."
          },
          {
            "q": "Does Whispering work with Ollama?",
            "a": "Yes, for the text cleanup step: the 7.11.0 README lists Ollama, LM Studio and vLLM as OpenAI-compatible endpoints."
          },
          {
            "q": "Is Whispering still developed?",
            "a": "Yes. The source code was updated on 31 December 2026. The newest desktop installer is from 27 December 2025."
          },
          {
            "q": "Does Whispering cost anything?",
            "a": "The app is free. A cloud provider you connect may charge you under its own terms."
          },
          {
            "q": "Where are my recordings?",
            "a": "In 7.11.0 they are stored locally in the app’s own database, according to its README. The newer build saves them as files in a local folder."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Whispering is worth trying if you want to dictate hands-free and have your own local model tidy the result, at no cost. Check the platform notes first: Windows local transcription is English-only in 7.11.0, and one Linux crash report is open."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Whispering README at tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Release 7.11.0 and notes](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[Whispering README (main branch)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Issue 2439: Linux crash report](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Homebrew cask](https://formulae.brew.sh/cask/whispering)",
          "[Handy README](https://github.com/cjpais/Handy)",
          "[VoiceTypr README](https://github.com/moinulmoin/voicetypr)",
          "[Amical README](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Handy](/power-local-llm/handy-review) — local dictation with open models.",
          "[Amical](/power-local-llm/amical-review) — dictation for Mac and Windows.",
          "[VoiceTypr](/power-local-llm/voicetypr-review) — one-time-price dictation with local models.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Whispering Review: Free Hands-Free Dictation With Ollama",
      "description": "Whispering review: free open-source dictation with a voice-activated mode and text cleanup through your own Ollama model. Setup, downloads and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/whispering-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "Whispering"
        },
        {
          "@type": "Thing",
          "name": "Dictation"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Epicenter"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/whispering-review"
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
          "name": "Whispering Review",
          "item": "https://www.promptquorum.com/power-local-llm/whispering-review"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Whispering Review: Freihändig diktieren mit Ollama",
    "seoTitle": "Whispering Review: Freihändig diktieren mit Ollama",
    "intro": "Whispering ist eine kostenlose Open-Source-Diktier-App aus dem [Epicenter](https://github.com/EpicenterHQ/epicenter)-Projekt. Die Besonderheit: Sie hört freihändig zu und gibt den Text an ein Sprachmodell Ihrer Wahl weiter, laut der [README zu 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) auch an eines auf dem eigenen Rechner über Ollama oder LM Studio.",
    "metaDescription": "Whispering Review: kostenloses Open-Source-Diktat mit sprachaktiviertem Modus und Textglättung durch Ihr eigenes Ollama-Modell. Einrichtung und Grenzen.",
    "twitterDescription": "Whispering Review: freihändig sprechen und den Text von Ihrem eigenen Ollama- oder LM-Studio-Modell glätten lassen, laut README zu 7.11.0.",
    "audience": "Alle, die kostenlos auf Mac, Windows oder Linux diktieren wollen, freihändig aufnehmen möchten und eine Textglättung mit eigenem lokalem Modell schätzen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering Review",
    "targetKeywords": [
      "whispering review",
      "whispering app",
      "epicenter whispering",
      "open source diktierprogramm",
      "spracherkennung offline desktop",
      "whispering download"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Mit Whispering diktieren Sie freihändig und lassen den Text von Ihrem eigenen lokalen Modell glätten: Die README zu 7.11.0 beschreibt einen sprachaktivierten Modus und jeden OpenAI-kompatiblen Endpunkt wie Ollama oder LM Studio.** Die App ist kostenlos, steht unter AGPL-3.0 und bietet Downloads für macOS, Windows und Linux.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich Whispering?",
        "answer": "Sie diktieren, ohne eine Taste zu halten, und schicken das Transkript zur Glättung an ein lokales Sprachmodell, so die README zu 7.11.0. Auch die Spracherkennung kann auf Ihrem Rechner laufen.",
        "bullets": [
          "Laut Projekt-README ist kein Konto nötig.",
          "Downloads für Macs mit Apple Silicon, Windows und Linux.",
          "Kostenlos und quelloffen unter AGPL-3.0."
        ],
        "updatedDate": "2027-01"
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
        "label": "Was ist Whispering?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Erste Schritte und Downloads",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen",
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
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "Whispering ist eine kostenlose Desktop-App, die aus Tastenkürzel und Stimme eingefügten Text macht."
          },
          {
            "type": "plain-terms",
            "text": "Sie sprechen, die App schreibt. Mit lokalen Modellen bleiben Spracherkennung und Textglättung auf Ihrem Rechner."
          }
        ],
        "items": [
          "Freihändig: Der sprachaktivierte Modus startet die Aufnahme, wenn Sie sprechen, und stoppt, wenn Sie fertig sind.",
          "Lokale Glättung: Richten Sie die Transformation auf Ollama, LM Studio oder einen anderen OpenAI-kompatiblen Endpunkt.",
          "Installer: 7.11.0, veröffentlicht am 27. Dezember 2025; der Quellcode wurde zuletzt am 31. Dezember 2026 aktualisiert.",
          "Lokale Spracherkennung in 7.11.0: Parakeet auf allen drei Systemen; Moonshine und Whisper C++ unter macOS und Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Whispering nicht selbst getestet. Diese Rezension stützt sich auf das GitHub-Repository, die Release-Seiten und den Issue-Tracker des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Whispering installieren",
        "content": "**Vier Punkte, damit die installierte App zu Ihren Erwartungen passt.**",
        "items": [
          "Die [README im Hauptzweig](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) beschreibt einen neueren Stand als der Installer. Für 7.11.0 gilt die [README zu diesem Tag](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
          "Unter Windows nennen die [Release Notes zu 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0) Parakeet als einzige eingebaute lokale Engine und bezeichnen sie als rein englisch.",
          "Eine [Nutzermeldung](https://github.com/EpicenterHQ/epicenter/issues/2439) berichtet, dass 7.11.0 auf manchen Linux-Prozessoren ohne AVX-512 mit einem Illegal-Instruction-Fehler abbricht; das Issue ist offen.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review) oder [VoiceTypr](/de/power-local-llm/voicetypr-review), Vergleich weiter unten."
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Was ist Whispering?",
        "content": [
          "**Whispering ist ein Diktierwerkzeug: Tastenkürzel drücken, sprechen, und der Text wird kopiert oder an der Cursorposition eingefügt.** Laut README zu 7.11.0 werden Aufnahmen und Transkripte lokal auf Ihrem Gerät gespeichert.",
          "Der Code liegt unter AGPL-3.0 im Repository [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter), sodass Sie nachlesen können, wie Audio und Text verarbeitet werden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Erste Schritte und Downloads",
        "content": [
          "**Laden Sie die App von der offiziellen [Release-Seite 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So bekommen Sie es": ".dmg für Apple Silicon; das Release führt keine Datei für Intel-Macs"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": ".exe oder .msi (64 Bit)"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": ".AppImage, .deb oder .rpm (64-Bit-x86)"
          },
          {
            "Option": "Homebrew (macOS)",
            "So bekommen Sie es": "`brew install --cask whispering` ([Cask](https://formulae.brew.sh/cask/whispering))"
          },
          {
            "Option": "Offizielle Seite",
            "So bekommen Sie es": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "7.11.0 ist das neueste Desktop-Release auf GitHub. Den neueren Code selbst zu bauen, erfordert eine Entwicklungsumgebung."
      },
      "setup": {
        "id": "setup",
        "title": "Whispering einrichten",
        "content": [
          "**Die Reihenfolge folgt der README zu 7.11.0; Menünamen können in Ihrer Version leicht abweichen.**"
        ],
        "numberedItems": [
          "Laden Sie den Installer für Ihr System von der Release-Seite 7.11.0 und installieren Sie ihn.",
          "Öffnen Sie Whispering und erlauben Sie den Mikrofonzugriff, wenn das System fragt.",
          "Öffnen Sie Einstellungen, dann Transkription, und wählen Sie eine Engine: lokal oder Cloud-Dienst.",
          "Wählen Sie bei einer lokalen Engine ein Modell, klicken Sie auf Download und prüfen Sie, dass es als aktiviert angezeigt wird.",
          "Testen: Aufnahmekürzel drücken, einen Satz sprechen, erneut drücken und einfügen.",
          "Optional: Wechseln Sie auf der Startseite auf den Reiter Voice Activated für freihändige Aufnahme."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Diese Plattformangaben macht das Projekt.**"
        ],
        "items": [
          "**Mac:** Apple Silicon für den Download 7.11.0.",
          "**Windows:** 64 Bit; laut Release Notes braucht das lokale Parakeet weder Vulkan noch GPU-Treiber.",
          "**Linux:** Pakete für 64-Bit-x86; beachten Sie die AVX-512-Absturzmeldung oben, je nach Prozessor.",
          "**Modelldownload:** Die Release Notes nennen rund 30 MB für Moonshine Tiny und 65 MB für Moonshine Base."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützte lokale Modelle",
        "columns": [
          "Aufgabe",
          "Option in 7.11.0",
          "Wo sie läuft"
        ],
        "rows": [
          {
            "Aufgabe": "Sprache zu Text",
            "Option in 7.11.0": "Parakeet (Englisch)",
            "Wo sie läuft": "macOS, Windows, Linux"
          },
          {
            "Aufgabe": "Sprache zu Text",
            "Option in 7.11.0": "Moonshine (Englisch)",
            "Wo sie läuft": "macOS, Linux"
          },
          {
            "Aufgabe": "Sprache zu Text",
            "Option in 7.11.0": "Whisper C++ (65 Sprachen)",
            "Wo sie läuft": "macOS, Linux"
          },
          {
            "Aufgabe": "Sprache zu Text",
            "Option in 7.11.0": "Speaches-Server",
            "Wo sie läuft": "Ein Server, den Sie betreiben"
          },
          {
            "Aufgabe": "Textglättung",
            "Option in 7.11.0": "Ollama, LM Studio, vLLM oder ein anderer OpenAI-kompatibler Endpunkt",
            "Wo sie läuft": "Ihr Rechner oder Ihr eigener Server"
          }
        ],
        "note": "Quellen: Release Notes und README zu 7.11.0. Cloud-Optionen wie Groq, OpenAI und ElevenLabs brauchen Ihren eigenen API-Schlüssel und erhalten Ihr Audio."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Die ersten vier stehen in der README oder den Release Notes zu 7.11.0, der letzte Punkt stammt aus der neueren README im Hauptzweig.**"
        ],
        "items": [
          "**Sprachaktivierter Modus.** Aufnehmen, ohne eine Taste zu halten.",
          "**Transformationen.** Eigene Prompts auf dem Modell Ihrer Wahl.",
          "**Initial Prompt.** Schreibweise von Namen und Fachwörtern lenken, mit Whisper C++ oder unterstützenden Cloud-Diensten.",
          "**Start beim Anmelden.** Verfügbar unter macOS, Windows und Linux.",
          "**Im neueren Stand.** Wörterbuch als Textdatei, Live-Vorschau mit manchen Modellen und Markdown-Transkripte."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Freihändige Notizen.** Voice Activated wählen, Kürzel einmal drücken und sprechen; die Aufnahme startet mit Ihrer Stimme und stoppt nach einer Pause.",
          "**Diktat mit lokalem Modell glätten.** Unter Transformations eine Transformation mit Prompt-Transform-Schritt anlegen, die OpenAI-kompatible Basis-URL (Ollama oder LM Studio) eintragen und in den Aufnahmeeinstellungen auswählen.",
          "**Beim Diktieren übersetzen.** Derselbe Transformationsschritt kann das Transkript übersetzen, bevor es in der Zwischenablage landet."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Aufnehmen, bevor ein Modell geladen ist.** Laut README braucht eine lokale Engine zuerst ein heruntergeladenes Modell.",
          "**Funktionen der neueren README erwarten.** Terminalbefehle und Live-Vorschau gehören zum neueren Stand, nicht zu 7.11.0.",
          "**Kürzel reagiert unter macOS nicht mehr.** Die README nennt App Nap als Ursache; holen Sie das Fenster nach vorn oder nutzen Sie Voice Activated.",
          "**Mikrofonzugriff abgelehnt.** Erlauben Sie Whispering in den Datenschutzeinstellungen des Systems den Zugriff auf das Mikrofon."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit lokaler Engine und lokalem Glättungsmodell werden Audio und Text auf Ihrem eigenen Rechner oder Server verarbeitet.** Wählen Sie einen Cloud-Dienst zur Transkription, geht Ihr Audio an diesen Anbieter; ein Cloud-Dienst zur Glättung erhält das Transkript. Laut README zu 7.11.0 sind keine Epicenter-Server dazwischen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts, keine Prüfergebnisse. Die README zu 7.11.0 beschreibt außerdem eine anonymisierte Ereignisprotokollierung über Aptabase, die Sie in den Einstellungen abschalten können."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Wer kostenlos und freihändig diktieren will**, auf Mac, Windows oder Linux.",
          "**Nutzer von Ollama und LM Studio**, deren eigenes Modell den diktierten Text glätten soll.",
          "**Entwickler**, die den Code lesen oder selbst bauen wollen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering im Vergleich mit Handy und VoiceTypr",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Funktioniert offline mit lokalen Whisper- oder Parakeet-Modellen"
          },
          {
            "App": "[Amical](/de/power-local-llm/amical-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenlose Stufe + Cloud-Abo / MIT",
            "Wesentlicher Unterschied": "Lokales Whisper und Parakeet, freihändig per einmaligem Tastendruck"
          },
          {
            "App": "[VoiceTypr](/de/power-local-llm/voicetypr-review)",
            "Plattformen": "Mac (ab 14), Windows",
            "Preis / Lizenz": "Einmalkauf / AGPL-3.0",
            "Wesentlicher Unterschied": "Standardmäßig lokale Modelle, Cloud-Modi optional"
          }
        ],
        "note": "Handy passt, wenn Sie einen jüngeren Release wollen, der vollständig offline arbeitet, VoiceTypr, wenn Ihnen eine Lifetime-Lizenz für Mac oder Windows lieber ist, und Whispering für sprachaktivierte Aufnahme mit frei wählbarem Glättungsmodell."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Whispering sicher?",
            "a": "Der Code ist unter AGPL-3.0 quelloffen und zum Diktieren braucht es kein Konto. Mit lokalen Engines bleibt die Verarbeitung laut Projekt auf Ihrem Rechner. Die Analyse lässt sich in den Einstellungen abschalten."
          },
          {
            "q": "Funktioniert Whispering mit Ollama?",
            "a": "Ja, für die Textglättung: Die README zu 7.11.0 nennt Ollama, LM Studio und vLLM als OpenAI-kompatible Endpunkte."
          },
          {
            "q": "Wird Whispering noch entwickelt?",
            "a": "Ja. Der Quellcode wurde am 31. Dezember 2026 aktualisiert. Der neueste Desktop-Installer stammt vom 27. Dezember 2025."
          },
          {
            "q": "Kostet Whispering etwas?",
            "a": "Die App ist kostenlos. Ein angebundener Cloud-Anbieter kann nach seinen Bedingungen Geld verlangen."
          },
          {
            "q": "Wo liegen meine Aufnahmen?",
            "a": "In 7.11.0 laut README lokal in der Datenbank der App. Der neuere Stand speichert sie als Dateien in einem lokalen Ordner."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Whispering lohnt sich, wenn Sie kostenlos freihändig diktieren und das Ergebnis von Ihrem eigenen lokalen Modell glätten lassen wollen. Prüfen Sie vorher die Plattformhinweise: Unter Windows ist die lokale Transkription in 7.11.0 nur englisch, und eine Linux-Absturzmeldung ist offen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Whispering-README zum Tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Release 7.11.0 mit Notes](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[Whispering-README (Hauptzweig)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Issue 2439: Linux-Absturzmeldung](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Homebrew-Cask](https://formulae.brew.sh/cask/whispering)",
          "[Handy-README](https://github.com/cjpais/Handy)",
          "[VoiceTypr-README](https://github.com/moinulmoin/voicetypr)",
          "[Amical-README](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Handy](/de/power-local-llm/handy-review) — lokales Diktat mit offenen Modellen.",
          "[Amical](/de/power-local-llm/amical-review) — Diktat für Mac und Windows.",
          "[VoiceTypr](/de/power-local-llm/voicetypr-review) — Diktat zum Einmalpreis mit lokalen Modellen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Whispering Review : dictée mains libres avec Ollama",
    "seoTitle": "Whispering Review : dictée mains libres avec Ollama",
    "intro": "Whispering est une application de dictée gratuite et open source du projet [Epicenter](https://github.com/EpicenterHQ/epicenter). Son atout : elle écoute en mains libres puis transmet le texte à un modèle de langage de votre choix, y compris un modèle sur votre ordinateur via Ollama ou LM Studio, selon le [README 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
    "metaDescription": "Whispering Review : dictée gratuite et open source avec mode vocal et mise au propre du texte par votre propre modèle Ollama. Installation et limites.",
    "twitterDescription": "Whispering Review : parlez sans toucher le clavier, puis votre modèle Ollama ou LM Studio remet le texte au propre, selon le README 7.11.0.",
    "audience": "Ceux qui veulent une dictée gratuite sur Mac, Windows ou Linux, un enregistrement mains libres et une mise au propre par leur propre modèle local.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Whispering",
    "targetKeywords": [
      "avis whispering",
      "application whispering",
      "epicenter whispering",
      "logiciel de dictée open source",
      "reconnaissance vocale hors ligne ordinateur",
      "télécharger whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Avec Whispering, vous dictez en mains libres et votre propre modèle local remet le texte au propre : le README 7.11.0 décrit un mode activé par la voix et tout point d’accès compatible OpenAI, comme Ollama ou LM Studio.** L’application est gratuite, sous licence AGPL-3.0, avec des téléchargements pour macOS, Windows et Linux.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Whispering ?",
        "answer": "Vous dictez sans maintenir de touche et envoyez la transcription à un modèle local pour la mettre au propre, comme le décrit le README 7.11.0. La reconnaissance vocale peut aussi tourner sur votre ordinateur.",
        "bullets": [
          "Selon le README du projet, aucun compte n’est requis.",
          "Téléchargements pour Mac Apple Silicon, Windows et Linux.",
          "Gratuit et open source sous AGPL-3.0."
        ],
        "updatedDate": "2027-01"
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
        "label": "Qu’est-ce que Whispering ?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Démarrage et téléchargements",
        "anchor": "get-it"
      },
      {
        "label": "Installation pas à pas",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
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
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
            "text": "Whispering est une application de bureau gratuite qui transforme un raccourci et votre voix en texte collé."
          },
          {
            "type": "plain-terms",
            "text": "Vous parlez, elle écrit. Avec des modèles locaux, reconnaissance et mise au propre restent sur votre ordinateur."
          }
        ],
        "items": [
          "Mains libres : le mode vocal démarre l’enregistrement quand vous parlez et l’arrête quand vous avez fini.",
          "Mise au propre locale : dirigez la transformation vers Ollama, LM Studio ou un autre point d’accès compatible OpenAI.",
          "Installeur : 7.11.0, publié le 27 décembre 2025 ; le code source a été mis à jour le 31 décembre 2026.",
          "Moteurs vocaux locaux en 7.11.0 : Parakeet sur les trois systèmes ; Moonshine et Whisper C++ sous macOS et Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Whispering en conditions réelles. Cet avis s’appuie sur le dépôt GitHub du projet, ses pages de versions et son suivi des tickets."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Whispering",
        "content": "**Quatre points pour que l’application installée corresponde à vos attentes.**",
        "items": [
          "Le [README de la branche principale](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) décrit une version plus récente que l’installeur. Pour la 7.11.0, suivez le [README de ce tag](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
          "Sous Windows, les [notes de la version 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0) indiquent Parakeet comme seul moteur local intégré, en anglais uniquement.",
          "Un [signalement d’utilisateur](https://github.com/EpicenterHQ/epicenter/issues/2439) indique que la 7.11.0 s’arrête avec une erreur « illegal instruction » sur certains processeurs Linux sans AVX-512 ; le ticket est ouvert.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review) ou [VoiceTypr](/fr/power-local-llm/voicetypr-review), comparées plus bas."
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Qu’est-ce que Whispering ?",
        "content": [
          "**Whispering est un outil de dictée : appuyez sur un raccourci, parlez, et le texte est copié ou collé à l’emplacement du curseur.** Selon le README 7.11.0, enregistrements et transcriptions sont stockés localement sur votre appareil.",
          "Le code se trouve sous AGPL-3.0 dans le dépôt [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) : vous pouvez lire comment l’audio et le texte sont traités."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Démarrage et téléchargements",
        "content": [
          "**Téléchargez depuis la [page officielle de la version 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": ".dmg pour Apple Silicon ; la version ne propose aucun fichier pour Mac Intel"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": ".exe ou .msi (64 bits)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": ".AppImage, .deb ou .rpm (x86 64 bits)"
          },
          {
            "Option": "Homebrew (macOS)",
            "Comment l’obtenir": "`brew install --cask whispering` ([cask](https://formulae.brew.sh/cask/whispering))"
          },
          {
            "Option": "Page officielle",
            "Comment l’obtenir": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "La 7.11.0 est la dernière version de bureau sur GitHub. Compiler le code plus récent demande un environnement de développement."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer Whispering",
        "content": [
          "**L’ordre suit le README 7.11.0 ; les noms de menus peuvent légèrement différer dans votre version.**"
        ],
        "numberedItems": [
          "Téléchargez l’installeur pour votre système depuis la page de la version 7.11.0 et installez-le.",
          "Ouvrez Whispering et autorisez le micro quand le système le demande.",
          "Ouvrez les réglages, puis Transcription, et choisissez un moteur : local ou service cloud.",
          "Avec un moteur local, choisissez un modèle, cliquez sur Download et vérifiez qu’il apparaît comme activé.",
          "Testez : appuyez sur le raccourci, dites une phrase, appuyez à nouveau et collez.",
          "Facultatif : passez à l’onglet Voice Activated de l’accueil pour enregistrer en mains libres."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Voici les conditions de plateforme indiquées par le projet.**"
        ],
        "items": [
          "**Mac :** Apple Silicon pour le téléchargement 7.11.0.",
          "**Windows :** 64 bits ; selon les notes de version, Parakeet en local ne demande ni Vulkan ni pilotes GPU.",
          "**Linux :** paquets x86 64 bits ; voyez le signalement de plantage AVX-512 ci-dessus selon votre processeur.",
          "**Téléchargement des modèles :** les notes de version indiquent environ 30 Mo pour Moonshine Tiny et 65 Mo pour Moonshine Base."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Tâche",
          "Option en 7.11.0",
          "Où elle s’exécute"
        ],
        "rows": [
          {
            "Tâche": "Voix vers texte",
            "Option en 7.11.0": "Parakeet (anglais)",
            "Où elle s’exécute": "macOS, Windows, Linux"
          },
          {
            "Tâche": "Voix vers texte",
            "Option en 7.11.0": "Moonshine (anglais)",
            "Où elle s’exécute": "macOS, Linux"
          },
          {
            "Tâche": "Voix vers texte",
            "Option en 7.11.0": "Whisper C++ (65 langues)",
            "Où elle s’exécute": "macOS, Linux"
          },
          {
            "Tâche": "Voix vers texte",
            "Option en 7.11.0": "Serveur Speaches",
            "Où elle s’exécute": "Un serveur que vous gérez"
          },
          {
            "Tâche": "Mise au propre",
            "Option en 7.11.0": "Ollama, LM Studio, vLLM ou un autre point d’accès compatible OpenAI",
            "Où elle s’exécute": "Votre ordinateur ou votre serveur"
          }
        ],
        "note": "Sources : notes de version et README 7.11.0. Les options cloud comme Groq, OpenAI et ElevenLabs demandent votre propre clé API et reçoivent votre audio."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Les quatre premières figurent dans le README ou les notes 7.11.0 ; la dernière vient du README récent de la branche principale.**"
        ],
        "items": [
          "**Mode activé par la voix.** Enregistrer sans maintenir de touche.",
          "**Transformations.** Vos propres prompts sur le modèle de votre choix.",
          "**Prompt initial.** Guider l’orthographe des noms et du vocabulaire métier avec Whisper C++ ou des services cloud compatibles.",
          "**Lancement à l’ouverture de session.** Disponible sur macOS, Windows et Linux.",
          "**Dans la version plus récente.** Dictionnaire en fichier texte, aperçu en direct avec certains modèles et transcriptions en Markdown."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Notes en mains libres.** Choisissez Voice Activated, appuyez une fois sur le raccourci puis parlez ; l’enregistrement démarre avec votre voix et s’arrête après une pause.",
          "**Mise au propre avec un modèle local.** Dans Transformations, créez-en une avec une étape Prompt Transform, saisissez votre URL de base compatible OpenAI (Ollama ou LM Studio) et sélectionnez-la dans les réglages d’enregistrement.",
          "**Traduire en dictant.** La même étape peut traduire la transcription avant qu’elle n’arrive dans le presse-papiers."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Enregistrer avant d’avoir téléchargé un modèle.** Le README précise qu’un moteur local exige d’abord un modèle.",
          "**Attendre les fonctions du README récent.** Les commandes de terminal et l’aperçu en direct relèvent de la version plus récente, pas de la 7.11.0.",
          "**Le raccourci ne répond plus sur macOS.** Le README l’attribue à App Nap ; ramenez la fenêtre au premier plan ou utilisez le mode vocal.",
          "**Accès au micro refusé.** Autorisez Whispering dans les réglages de confidentialité du micro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un moteur local et un modèle local de mise au propre, l’audio et le texte sont traités sur votre ordinateur ou votre serveur.** Si vous choisissez un service cloud de transcription, votre audio va chez ce fournisseur ; un service cloud de mise au propre reçoit la transcription. Selon le README 7.11.0, aucun serveur d’Epicenter ne s’interpose."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet, pas un audit. Le README 7.11.0 décrit aussi une journalisation anonymisée d’événements via Aptabase, désactivable dans les réglages."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Ceux qui veulent dicter gratuitement en mains libres** sur Mac, Windows ou Linux.",
          "**Les utilisateurs d’Ollama et de LM Studio** qui veulent que leur modèle mette le texte au propre.",
          "**Les développeurs** qui veulent lire ou compiler le code."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering face à Handy et VoiceTypr",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Fonctionne hors ligne avec des modèles Whisper ou Parakeet locaux"
          },
          {
            "Application": "[Amical](/fr/power-local-llm/amical-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Offre gratuite + cloud payant / MIT",
            "Différence principale": "Whisper et Parakeet locaux, mode mains libres en une pression"
          },
          {
            "Application": "[VoiceTypr](/fr/power-local-llm/voicetypr-review)",
            "Plateformes": "Mac (14+), Windows",
            "Prix / licence": "Achat unique / AGPL-3.0",
            "Différence principale": "Modèles locaux par défaut, modes cloud en option"
          }
        ],
        "note": "Choisissez Handy pour une version publiée plus récemment qui fonctionne entièrement hors ligne, VoiceTypr si vous préférez une licence à vie sur Mac ou Windows, et Whispering pour l’enregistrement activé par la voix avec le modèle de votre choix."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Whispering est-il sûr ?",
            "a": "Le code est open source sous AGPL-3.0 et la dictée ne demande aucun compte. Avec des moteurs locaux, le traitement reste sur votre machine selon le projet. La télémétrie peut être désactivée dans les réglages."
          },
          {
            "q": "Whispering fonctionne-t-il avec Ollama ?",
            "a": "Oui, pour la mise au propre : le README 7.11.0 cite Ollama, LM Studio et vLLM comme points d’accès compatibles OpenAI."
          },
          {
            "q": "Whispering est-il encore développé ?",
            "a": "Oui. Le code source a été mis à jour le 31 décembre 2026. Le dernier installeur de bureau date du 27 décembre 2025."
          },
          {
            "q": "Whispering est-il payant ?",
            "a": "L’application est gratuite. Un fournisseur cloud que vous connectez peut facturer selon ses conditions."
          },
          {
            "q": "Où sont mes enregistrements ?",
            "a": "En 7.11.0, ils sont stockés localement dans la base de l’application, selon son README. La version plus récente les enregistre comme fichiers dans un dossier local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Whispering vaut l’essai si vous voulez dicter gratuitement en mains libres et laisser votre propre modèle local mettre le texte au propre. Vérifiez d’abord les notes par plateforme : sous Windows, la transcription locale de la 7.11.0 est en anglais seulement, et un signalement de plantage Linux est ouvert."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README Whispering au tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Version 7.11.0 et ses notes](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README Whispering (branche principale)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Ticket 2439 : plantage sous Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Cask Homebrew](https://formulae.brew.sh/cask/whispering)",
          "[README Handy](https://github.com/cjpais/Handy)",
          "[README VoiceTypr](https://github.com/moinulmoin/voicetypr)",
          "[README Amical](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Handy](/fr/power-local-llm/handy-review) — dictée locale avec des modèles ouverts.",
          "[Amical](/fr/power-local-llm/amical-review) — dictée pour Mac et Windows.",
          "[VoiceTypr](/fr/power-local-llm/voicetypr-review) — dictée à achat unique avec modèles locaux.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Whispering Review: dictado manos libres con Ollama",
    "seoTitle": "Whispering Review: dictado manos libres con Ollama",
    "intro": "Whispering es una app de dictado gratuita y de código abierto del proyecto [Epicenter](https://github.com/EpicenterHQ/epicenter). Su punto fuerte: escucha sin manos y pasa el texto a un modelo de lenguaje que tú elijas, incluso uno en tu propio equipo mediante Ollama o LM Studio, según el [README de 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
    "metaDescription": "Whispering Review: dictado gratis y de código abierto con modo activado por voz y corrección con tu propio modelo de Ollama. Instalación y límites.",
    "twitterDescription": "Whispering Review: habla sin tocar el teclado y deja que tu modelo de Ollama o LM Studio pula el texto, según el README de 7.11.0.",
    "audience": "Quienes quieren dictar gratis en Mac, Windows o Linux, grabar sin manos y corregir el texto con su propio modelo local.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Whispering",
    "targetKeywords": [
      "reseña whispering",
      "app whispering",
      "epicenter whispering",
      "dictado de código abierto",
      "voz a texto sin conexión pc",
      "descargar whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Con Whispering dictas sin manos y tu propio modelo local pule el texto: el README de 7.11.0 describe un modo activado por voz y cualquier endpoint compatible con OpenAI, como Ollama o LM Studio.** La app es gratuita, tiene licencia AGPL-3.0 y ofrece descargas para macOS, Windows y Linux.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Whispering?",
        "answer": "Puedes dictar sin mantener una tecla pulsada y enviar la transcripción a un modelo local para corregirla, como describe el README de 7.11.0. El reconocimiento de voz también puede ejecutarse en tu equipo.",
        "bullets": [
          "Según el README del proyecto, no hace falta cuenta.",
          "Descargas para Mac con Apple Silicon, Windows y Linux.",
          "Gratis y de código abierto bajo AGPL-3.0."
        ],
        "updatedDate": "2027-01"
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
        "label": "¿Qué es Whispering?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Primeros pasos y descargas",
        "anchor": "get-it"
      },
      {
        "label": "Instalación paso a paso",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones",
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
        "label": "Alternativas",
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
            "text": "Whispering es una app de escritorio gratuita que convierte un atajo y tu voz en texto pegado."
          },
          {
            "type": "plain-terms",
            "text": "Tú hablas y ella escribe. Con modelos locales, el reconocimiento y la corrección se quedan en tu equipo."
          }
        ],
        "items": [
          "Manos libres: el modo activado por voz empieza a grabar cuando hablas y para cuando terminas.",
          "Corrección local: apunta la transformación a Ollama, LM Studio u otro endpoint compatible con OpenAI.",
          "Instalador: 7.11.0, publicado el 27 de diciembre de 2025; el código fuente se actualizó el 31 de diciembre de 2026.",
          "Motores de voz locales en 7.11.0: Parakeet en los tres sistemas; Moonshine y Whisper C++ en macOS y Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Whispering en la práctica. Esta reseña se basa en el repositorio de GitHub del proyecto, sus páginas de versiones y su registro de incidencias."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Whispering",
        "content": "**Cuatro cosas para que la app que instales coincida con lo que esperas.**",
        "items": [
          "El [README de la rama principal](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) describe una versión más nueva que el instalador. Para 7.11.0, sigue el [README de esa etiqueta](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
          "En Windows, las [notas de la versión 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0) indican Parakeet como único motor local integrado, solo en inglés.",
          "Un [informe de usuario](https://github.com/EpicenterHQ/epicenter/issues/2439) dice que 7.11.0 se cierra con un error de instrucción ilegal en algunos procesadores Linux sin AVX-512; la incidencia está abierta.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review) o [VoiceTypr](/es/power-local-llm/voicetypr-review), comparadas más abajo."
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "¿Qué es Whispering?",
        "content": [
          "**Whispering es una herramienta de dictado: pulsas un atajo, hablas y el texto se copia o se pega en el cursor.** Según el README de 7.11.0, las grabaciones y transcripciones se guardan en tu dispositivo.",
          "El código está bajo AGPL-3.0 en el repositorio [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter), así que puedes leer cómo se tratan el audio y el texto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Primeros pasos y descargas",
        "content": [
          "**Descárgala desde la [página oficial de la versión 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirla"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo conseguirla": ".dmg para Apple Silicon; la versión no incluye archivo para Mac Intel"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirla": ".exe o .msi (64 bits)"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirla": ".AppImage, .deb o .rpm (x86 de 64 bits)"
          },
          {
            "Opción": "Homebrew (macOS)",
            "Cómo conseguirla": "`brew install --cask whispering` ([cask](https://formulae.brew.sh/cask/whispering))"
          },
          {
            "Opción": "Página oficial",
            "Cómo conseguirla": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirla": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "La 7.11.0 es la última versión de escritorio en GitHub. Compilar el código más nuevo requiere un entorno de desarrollo."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Whispering",
        "content": [
          "**El orden sigue el README de 7.11.0; los nombres de los menús pueden variar un poco en tu versión.**"
        ],
        "numberedItems": [
          "Descarga el instalador para tu sistema desde la página de la versión 7.11.0 e instálalo.",
          "Abre Whispering y permite el acceso al micrófono cuando el sistema lo pida.",
          "Abre Ajustes, luego Transcripción, y elige un motor: local o servicio en la nube.",
          "Con un motor local, elige un modelo, pulsa Download y comprueba que aparece como activado.",
          "Pruébalo: pulsa el atajo, di una frase, vuelve a pulsar y pega.",
          "Opcional: cambia a la pestaña Voice Activated de la portada para grabar sin manos."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estas son las condiciones de plataforma que indica el proyecto.**"
        ],
        "items": [
          "**Mac:** Apple Silicon para la descarga 7.11.0.",
          "**Windows:** 64 bits; según las notas de versión, Parakeet local no requiere Vulkan ni controladores de GPU.",
          "**Linux:** paquetes x86 de 64 bits; revisa el informe de fallo por AVX-512 según tu procesador.",
          "**Descarga de modelos:** las notas de versión indican unos 30 MB para Moonshine Tiny y 65 MB para Moonshine Base."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "columns": [
          "Tarea",
          "Opción en 7.11.0",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Tarea": "Voz a texto",
            "Opción en 7.11.0": "Parakeet (inglés)",
            "Dónde se ejecuta": "macOS, Windows, Linux"
          },
          {
            "Tarea": "Voz a texto",
            "Opción en 7.11.0": "Moonshine (inglés)",
            "Dónde se ejecuta": "macOS, Linux"
          },
          {
            "Tarea": "Voz a texto",
            "Opción en 7.11.0": "Whisper C++ (65 idiomas)",
            "Dónde se ejecuta": "macOS, Linux"
          },
          {
            "Tarea": "Voz a texto",
            "Opción en 7.11.0": "Servidor Speaches",
            "Dónde se ejecuta": "Un servidor que tú gestionas"
          },
          {
            "Tarea": "Corrección del texto",
            "Opción en 7.11.0": "Ollama, LM Studio, vLLM u otro endpoint compatible con OpenAI",
            "Dónde se ejecuta": "Tu equipo o tu propio servidor"
          }
        ],
        "note": "Fuentes: notas de versión y README de 7.11.0. Las opciones en la nube como Groq, OpenAI y ElevenLabs requieren tu propia clave API y reciben tu audio."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Las cuatro primeras figuran en el README o las notas de 7.11.0; la última viene del README nuevo de la rama principal.**"
        ],
        "items": [
          "**Modo activado por voz.** Grabar sin mantener una tecla.",
          "**Transformaciones.** Tus propios prompts en el modelo que elijas.",
          "**Prompt inicial.** Orienta la ortografía de nombres y términos con Whisper C++ o servicios en la nube compatibles.",
          "**Inicio al iniciar sesión.** Disponible en macOS, Windows y Linux.",
          "**En la versión más nueva.** Diccionario en un archivo de texto, vista previa en vivo con algunos modelos y transcripciones en Markdown."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Notas sin manos.** Elige Voice Activated, pulsa el atajo una vez y habla; la grabación empieza con tu voz y termina tras una pausa.",
          "**Dictado pulido con un modelo local.** En Transformations, crea una con un paso Prompt Transform, introduce tu URL base compatible con OpenAI (Ollama o LM Studio) y selecciónala en los ajustes de grabación.",
          "**Traducir al dictar.** El mismo paso puede traducir la transcripción antes de que llegue al portapapeles."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Grabar antes de descargar un modelo.** El README indica que un motor local necesita primero un modelo.",
          "**Esperar las funciones del README nuevo.** Los comandos de terminal y la vista previa en vivo son de la versión más reciente, no de 7.11.0.",
          "**El atajo deja de responder en macOS.** El README lo atribuye a App Nap; trae la ventana al frente o usa el modo activado por voz.",
          "**Micrófono denegado.** Permite a Whispering usar el micrófono en los ajustes de privacidad del sistema."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un motor local y un modelo local de corrección, el audio y el texto se procesan en tu equipo o tu servidor.** Si eliges un servicio de transcripción en la nube, tu audio va a ese proveedor; un servicio de corrección en la nube recibe la transcripción. Según el README de 7.11.0, no hay servidores de Epicenter de por medio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del proyecto, no resultados de una auditoría. El README de 7.11.0 describe además un registro anónimo de eventos con Aptabase que puedes desactivar en los ajustes."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien quiere dictar gratis y sin manos** en Mac, Windows o Linux.",
          "**Usuarios de Ollama y LM Studio** que quieren que su modelo pula el texto dictado.",
          "**Desarrolladores** que quieren leer o compilar el código."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering frente a Handy y VoiceTypr",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Funciona sin conexión con modelos Whisper o Parakeet locales"
          },
          {
            "App": "[Amical](/es/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Nivel gratis + nube de pago / MIT",
            "Diferencia clave": "Whisper y Parakeet locales, modo manos libres con una pulsación"
          },
          {
            "App": "[VoiceTypr](/es/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac (14+), Windows",
            "Precio / licencia": "Pago único / AGPL-3.0",
            "Diferencia clave": "Modelos locales por defecto, modos en la nube opcionales"
          }
        ],
        "note": "Elige Handy si quieres una versión publicada más recientemente que funciona totalmente sin conexión, VoiceTypr si prefieres una licencia de por vida en Mac o Windows, y Whispering para grabar activado por voz con el modelo de corrección que prefieras."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro usar Whispering?",
            "a": "El código es abierto bajo AGPL-3.0 y dictar no requiere cuenta. Con motores locales, el procesamiento se queda en tu equipo según el proyecto. La analítica puede desactivarse en los ajustes."
          },
          {
            "q": "¿Funciona Whispering con Ollama?",
            "a": "Sí, para corregir el texto: el README de 7.11.0 cita Ollama, LM Studio y vLLM como endpoints compatibles con OpenAI."
          },
          {
            "q": "¿Sigue en desarrollo Whispering?",
            "a": "Sí. El código fuente se actualizó el 31 de diciembre de 2026. El último instalador de escritorio es del 27 de diciembre de 2025."
          },
          {
            "q": "¿Whispering cuesta dinero?",
            "a": "La app es gratuita. Un proveedor en la nube que conectes puede cobrarte según sus condiciones."
          },
          {
            "q": "¿Dónde están mis grabaciones?",
            "a": "En 7.11.0 se guardan localmente en la base de datos de la app, según su README. La versión más nueva las guarda como archivos en una carpeta local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Vale la pena probar Whispering si quieres dictar gratis sin manos y que tu propio modelo local pula el resultado. Revisa antes las notas por plataforma: en Windows la transcripción local de 7.11.0 es solo en inglés, y hay un informe de fallo en Linux abierto."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de Whispering en la etiqueta 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Versión 7.11.0 y sus notas](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README de Whispering (rama principal)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Incidencia 2439: fallo en Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Cask de Homebrew](https://formulae.brew.sh/cask/whispering)",
          "[README de Handy](https://github.com/cjpais/Handy)",
          "[README de VoiceTypr](https://github.com/moinulmoin/voicetypr)",
          "[README de Amical](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Handy](/es/power-local-llm/handy-review) — dictado local con modelos abiertos.",
          "[Amical](/es/power-local-llm/amical-review) — dictado para Mac y Windows.",
          "[VoiceTypr](/es/power-local-llm/voicetypr-review) — dictado de pago único con modelos locales.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Whispering Review: ditado sem as mãos com Ollama",
    "seoTitle": "Whispering Review: ditado sem as mãos com Ollama",
    "intro": "O Whispering é um app de ditado gratuito e de código aberto do projeto [Epicenter](https://github.com/EpicenterHQ/epicenter). O diferencial: ele ouve sem você usar as mãos e passa o texto para um modelo de linguagem à sua escolha, inclusive um no seu próprio computador via Ollama ou LM Studio, segundo o [README da 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
    "metaDescription": "Whispering Review: ditado grátis e de código aberto com modo ativado por voz e revisão do texto pelo seu próprio modelo Ollama. Instalação e limites.",
    "twitterDescription": "Whispering Review: fale sem tocar no teclado e deixe seu modelo Ollama ou LM Studio arrumar o texto, segundo o README da 7.11.0.",
    "audience": "Quem quer ditar de graça no Mac, Windows ou Linux, gravar sem usar as mãos e revisar o texto com o próprio modelo local.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Whispering",
    "targetKeywords": [
      "whispering análise",
      "app whispering",
      "epicenter whispering",
      "programa de ditado código aberto",
      "voz para texto offline pc",
      "baixar whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Com o Whispering você dita sem as mãos e o seu próprio modelo local arruma o texto: o README da 7.11.0 descreve um modo ativado por voz e qualquer endpoint compatível com a OpenAI, como Ollama ou LM Studio.** O app é gratuito, tem licença AGPL-3.0 e oferece downloads para macOS, Windows e Linux.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Whispering?",
        "answer": "Você dita sem segurar nenhuma tecla e envia a transcrição a um modelo local para revisão, como descreve o README da 7.11.0. O reconhecimento de fala também pode rodar no seu computador.",
        "bullets": [
          "Segundo o README do projeto, não é preciso ter conta.",
          "Downloads para Macs com Apple Silicon, Windows e Linux.",
          "Grátis e de código aberto sob AGPL-3.0."
        ],
        "updatedDate": "2027-01"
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
        "label": "O que é o Whispering?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Primeiros passos e downloads",
        "anchor": "get-it"
      },
      {
        "label": "Passo a passo",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos",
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
            "text": "O Whispering é um app de desktop gratuito que transforma um atalho e sua voz em texto colado."
          },
          {
            "type": "plain-terms",
            "text": "Você fala e ele escreve. Com modelos locais, o reconhecimento e a revisão ficam no seu computador."
          }
        ],
        "items": [
          "Sem as mãos: o modo ativado por voz começa a gravar quando você fala e para quando você termina.",
          "Revisão local: aponte a transformação para Ollama, LM Studio ou outro endpoint compatível com a OpenAI.",
          "Instalador: 7.11.0, publicado em 27 de dezembro de 2025; o código-fonte foi atualizado em 31 de dezembro de 2026.",
          "Motores de voz locais na 7.11.0: Parakeet nos três sistemas; Moonshine e Whisper C++ no macOS e no Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Whispering na prática. Esta análise se baseia no repositório do projeto no GitHub, nas páginas de versões e no rastreador de issues."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Whispering",
        "content": "**Quatro pontos para que o app instalado corresponda ao que você espera.**",
        "items": [
          "O [README da branch principal](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) descreve uma versão mais nova que o instalador. Para a 7.11.0, siga o [README dessa tag](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
          "No Windows, as [notas da versão 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0) listam o Parakeet como único motor local integrado, somente em inglês.",
          "Um [relato de usuário](https://github.com/EpicenterHQ/epicenter/issues/2439) diz que a 7.11.0 fecha com erro de instrução ilegal em alguns processadores Linux sem AVX-512; a issue está aberta.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review) ou [VoiceTypr](/pt/power-local-llm/voicetypr-review), comparadas abaixo."
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "O que é o Whispering?",
        "content": [
          "**O Whispering é uma ferramenta de ditado: pressione um atalho, fale, e o texto é copiado ou colado na posição do cursor.** Segundo o README da 7.11.0, as gravações e transcrições ficam armazenadas no seu dispositivo.",
          "O código está sob AGPL-3.0 no repositório [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter), então você pode ler como o áudio e o texto são tratados."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Primeiros passos e downloads",
        "content": [
          "**Baixe pela [página oficial da versão 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": ".dmg para Apple Silicon; a versão não traz arquivo para Mac Intel"
          },
          {
            "Opção": "Windows",
            "Como obter": ".exe ou .msi (64 bits)"
          },
          {
            "Opção": "Linux",
            "Como obter": ".AppImage, .deb ou .rpm (x86 de 64 bits)"
          },
          {
            "Opção": "Homebrew (macOS)",
            "Como obter": "`brew install --cask whispering` ([cask](https://formulae.brew.sh/cask/whispering))"
          },
          {
            "Opção": "Página oficial",
            "Como obter": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "A 7.11.0 é a versão de desktop mais recente no GitHub. Compilar o código mais novo exige um ambiente de desenvolvimento."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Whispering",
        "content": [
          "**A ordem segue o README da 7.11.0; os nomes dos menus podem variar um pouco na sua versão.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema na página da versão 7.11.0 e instale.",
          "Abra o Whispering e permita o acesso ao microfone quando o sistema pedir.",
          "Abra Configurações, depois Transcrição, e escolha um motor: local ou serviço na nuvem.",
          "Em um motor local, escolha um modelo, clique em Download e confira se ele aparece como ativado.",
          "Teste: pressione o atalho, diga uma frase, pressione de novo e cole.",
          "Opcional: mude para a aba Voice Activated na tela inicial para gravar sem as mãos."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Estas são as condições de plataforma informadas pelo projeto.**"
        ],
        "items": [
          "**Mac:** Apple Silicon para o download da 7.11.0.",
          "**Windows:** 64 bits; segundo as notas da versão, o Parakeet local não exige Vulkan nem drivers de GPU.",
          "**Linux:** pacotes x86 de 64 bits; veja o relato de falha por AVX-512 conforme o seu processador.",
          "**Download dos modelos:** as notas da versão informam cerca de 30 MB para o Moonshine Tiny e 65 MB para o Moonshine Base."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais compatíveis",
        "columns": [
          "Tarefa",
          "Opção na 7.11.0",
          "Onde roda"
        ],
        "rows": [
          {
            "Tarefa": "Fala para texto",
            "Opção na 7.11.0": "Parakeet (inglês)",
            "Onde roda": "macOS, Windows, Linux"
          },
          {
            "Tarefa": "Fala para texto",
            "Opção na 7.11.0": "Moonshine (inglês)",
            "Onde roda": "macOS, Linux"
          },
          {
            "Tarefa": "Fala para texto",
            "Opção na 7.11.0": "Whisper C++ (65 idiomas)",
            "Onde roda": "macOS, Linux"
          },
          {
            "Tarefa": "Fala para texto",
            "Opção na 7.11.0": "Servidor Speaches",
            "Onde roda": "Um servidor que você administra"
          },
          {
            "Tarefa": "Revisão do texto",
            "Opção na 7.11.0": "Ollama, LM Studio, vLLM ou outro endpoint compatível com a OpenAI",
            "Onde roda": "Seu computador ou seu próprio servidor"
          }
        ],
        "note": "Fontes: notas da versão e README da 7.11.0. Opções na nuvem como Groq, OpenAI e ElevenLabs exigem sua própria chave de API e recebem seu áudio."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Os quatro primeiros constam no README ou nas notas da 7.11.0; o último vem do README novo da branch principal.**"
        ],
        "items": [
          "**Modo ativado por voz.** Gravar sem segurar uma tecla.",
          "**Transformações.** Seus próprios prompts no modelo que você escolher.",
          "**Prompt inicial.** Oriente a grafia de nomes e termos com o Whisper C++ ou serviços na nuvem compatíveis.",
          "**Iniciar no login.** Disponível no macOS, Windows e Linux.",
          "**Na versão mais nova.** Dicionário em arquivo de texto, prévia ao vivo com alguns modelos e transcrições em Markdown."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Notas sem as mãos.** Escolha Voice Activated, pressione o atalho uma vez e fale; a gravação começa com a sua voz e para após uma pausa.",
          "**Ditado revisado por um modelo local.** Em Transformations, crie uma com uma etapa Prompt Transform, informe a URL base compatível com a OpenAI (Ollama ou LM Studio) e selecione-a nas configurações de gravação.",
          "**Traduzir ao ditar.** A mesma etapa pode traduzir a transcrição antes que ela chegue à área de transferência."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Gravar antes de baixar um modelo.** O README informa que um motor local precisa primeiro de um modelo.",
          "**Esperar as funções do README novo.** Comandos de terminal e prévia ao vivo são da versão mais nova, não da 7.11.0.",
          "**O atalho para de funcionar no macOS.** O README atribui isso ao App Nap; traga a janela para a frente ou use o modo ativado por voz.",
          "**Microfone negado.** Libere o microfone para o Whispering nas configurações de privacidade do sistema."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com um motor local e um modelo local de revisão, áudio e texto são processados no seu computador ou servidor.** Se você escolher um serviço de transcrição na nuvem, seu áudio vai para esse provedor; um serviço de revisão na nuvem recebe a transcrição. Segundo o README da 7.11.0, não há servidores da Epicenter no caminho."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto, não resultados de auditoria. O README da 7.11.0 também descreve um registro anonimizado de eventos via Aptabase, que pode ser desativado nas configurações."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem quer ditar de graça e sem as mãos** no Mac, Windows ou Linux.",
          "**Usuários de Ollama e LM Studio** que querem que o próprio modelo arrume o texto ditado.",
          "**Desenvolvedores** que querem ler ou compilar o código."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering comparado a Handy e VoiceTypr",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Funciona offline com modelos Whisper ou Parakeet locais"
          },
          {
            "App": "[Amical](/pt/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Plano grátis + nuvem paga / MIT",
            "Principal diferença": "Whisper e Parakeet locais, modo sem as mãos com um toque"
          },
          {
            "App": "[VoiceTypr](/pt/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac (14+), Windows",
            "Preço / licença": "Pagamento único / AGPL-3.0",
            "Principal diferença": "Modelos locais por padrão, modos em nuvem opcionais"
          }
        ],
        "note": "Escolha o Handy se quiser uma versão lançada mais recentemente que funciona totalmente offline, o VoiceTypr se preferir uma licença vitalícia no Mac ou Windows, e o Whispering para gravação ativada por voz com o modelo de revisão que quiser."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Whispering é seguro?",
            "a": "O código é aberto sob AGPL-3.0 e ditar não exige conta. Com motores locais, o processamento fica na sua máquina, segundo o projeto. A telemetria pode ser desativada nas configurações."
          },
          {
            "q": "O Whispering funciona com o Ollama?",
            "a": "Sim, para revisar o texto: o README da 7.11.0 cita Ollama, LM Studio e vLLM como endpoints compatíveis com a OpenAI."
          },
          {
            "q": "O Whispering ainda é desenvolvido?",
            "a": "Sim. O código-fonte foi atualizado em 31 de dezembro de 2026. O instalador de desktop mais recente é de 27 de dezembro de 2025."
          },
          {
            "q": "O Whispering é pago?",
            "a": "O app é gratuito. Um provedor de nuvem que você conectar pode cobrar conforme os termos dele."
          },
          {
            "q": "Onde ficam minhas gravações?",
            "a": "Na 7.11.0, ficam armazenadas localmente no banco de dados do app, segundo o README. A versão mais nova as salva como arquivos em uma pasta local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale a pena experimentar o Whispering se você quer ditar de graça sem as mãos e deixar o seu próprio modelo local arrumar o resultado. Veja antes as notas por plataforma: no Windows, a transcrição local da 7.11.0 é só em inglês, e há um relato de falha no Linux em aberto."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do Whispering na tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Versão 7.11.0 e notas](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README do Whispering (branch principal)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Issue 2439: falha no Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Cask do Homebrew](https://formulae.brew.sh/cask/whispering)",
          "[README do Handy](https://github.com/cjpais/Handy)",
          "[README do VoiceTypr](https://github.com/moinulmoin/voicetypr)",
          "[README do Amical](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Handy](/pt/power-local-llm/handy-review) — ditado local com modelos abertos.",
          "[Amical](/pt/power-local-llm/amical-review) — ditado para Mac e Windows.",
          "[VoiceTypr](/pt/power-local-llm/voicetypr-review) — ditado em compra única com modelos locais.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Whisperingレビュー：Ollamaでハンズフリー音声入力",
    "seoTitle": "Whisperingレビュー：Ollamaでハンズフリー音声入力",
    "intro": "Whisperingは[Epicenter](https://github.com/EpicenterHQ/epicenter)プロジェクトの無料オープンソース音声入力アプリです。特長は、ハンズフリーで聞き取り、文章を選んだ言語モデルに渡せることです。[7.11.0のREADME](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)によると、OllamaやLM Studio経由で自分のパソコン上のモデルも使えます。",
    "metaDescription": "Whisperingレビュー。声で録音が始まるモードと、自分のOllamaモデルでの文章整形に対応する無料のオープンソース音声入力アプリ。導入方法と注意点。",
    "twitterDescription": "Whisperingレビュー。手を使わずに話し、自分のOllamaやLM Studioのモデルで文章を整える方法を7.11.0のREADMEから紹介します。",
    "audience": "Mac・Windows・Linuxで無料の音声入力をしたい方、手を使わず録音し、自分のローカルモデルで文章を整えたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering レビュー",
    "targetKeywords": [
      "whispering レビュー",
      "whispering アプリ",
      "epicenter whispering",
      "オープンソース 音声入力",
      "オフライン 文字起こし pc",
      "whispering ダウンロード"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whisperingならハンズフリーで音声入力し、自分のローカルモデルで文章を整えられます。7.11.0のREADMEは、声で録音が始まるモードと、OllamaやLM StudioなどのOpenAI互換エンドポイントを紹介しています。** アプリは無料でAGPL-3.0ライセンス、macOS・Windows・Linux向けの配布があります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Whisperingを試す価値は？",
        "answer": "7.11.0のREADMEによると、キーを押し続けずに話し、書き起こしをローカルの言語モデルに送って整えられます。音声認識もパソコン内で実行できます。",
        "bullets": [
          "プロジェクトのREADMEによると、アカウントは不要です。",
          "Apple Silicon搭載Mac、Windows、Linux向けに配布しています。",
          "AGPL-3.0の無料オープンソースです。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Whisperingとは",
        "anchor": "what-is-whispering"
      },
      {
        "label": "入手と始め方",
        "anchor": "get-it"
      },
      {
        "label": "設定手順",
        "anchor": "setup"
      },
      {
        "label": "動作環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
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
        "label": "代替アプリ",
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
            "text": "Whisperingは、ショートカットと声で文章を貼り付ける無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "話すと文字になります。ローカルモデルを選べば、音声認識も文章整形もパソコン内で完結します。"
          }
        ],
        "items": [
          "ハンズフリー：声を出すと録音が始まり、話し終えると止まります。",
          "ローカル整形：変換ステップの接続先をOllamaやLM StudioなどのOpenAI互換エンドポイントにできます。",
          "インストーラー：7.11.0（2025年12月27日公開）。ソースコードは2026年12月31日に更新されています。",
          "7.11.0のローカル認識エンジン：Parakeetは3OSすべて、MoonshineとWhisper C++はmacOSとLinux。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはWhisperingを実機で試していません。本レビューはプロジェクトのGitHubリポジトリ、リリースページ、Issueに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**期待どおりのアプリを入れるための4点です。**",
        "items": [
          "[mainブランチのREADME](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)はインストーラーより新しい版を説明しています。7.11.0には[このタグのREADME](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)を使ってください。",
          "Windowsについて[7.11.0のリリースノート](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)は、内蔵ローカルエンジンはParakeetのみで英語専用としています。",
          "[ユーザー報告](https://github.com/EpicenterHQ/epicenter/issues/2439)によると、AVX-512非対応の一部Linux CPUで7.11.0が不正命令エラーで終了します。Issueは未解決です。",
          "代替：[Handy](/ja/power-local-llm/handy-review)や[VoiceTypr](/ja/power-local-llm/voicetypr-review)。下で比較しています。"
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Whisperingとは",
        "content": [
          "**ショートカットを押して話すと、文章がコピーされるかカーソル位置に貼り付けられる音声入力ツールです。**7.11.0のREADMEによると、録音と書き起こしは端末内に保存されます。",
          "コードはAGPL-3.0で[EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter)リポジトリにあり、音声と文章の扱いを確認できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手と始め方",
        "content": [
          "**公式の[7.11.0リリースページ](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)からダウンロードします。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "macOS",
            "入手先": "Apple Silicon用の.dmg。Intel Mac向けファイルはありません"
          },
          {
            "方法": "Windows",
            "入手先": ".exeまたは.msi（64ビット）"
          },
          {
            "方法": "Linux",
            "入手先": ".AppImage、.deb、.rpm（64ビットx86）"
          },
          {
            "方法": "Homebrew（macOS）",
            "入手先": "`brew install --cask whispering`（[cask](https://formulae.brew.sh/cask/whispering)）"
          },
          {
            "方法": "公式ページ",
            "入手先": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[GitHub](https://github.com/EpicenterHQ/epicenter)（AGPL-3.0）"
          }
        ],
        "note": "7.11.0はGitHub上の最新デスクトップ版です。より新しいコードを自分でビルドするには開発環境が必要です。"
      },
      "setup": {
        "id": "setup",
        "title": "Whisperingの設定手順",
        "content": [
          "**順序は7.11.0のREADMEに沿っています。メニュー名はお使いの版で少し異なる場合があります。**"
        ],
        "numberedItems": [
          "7.11.0のリリースページから自分のOS用インストーラーをダウンロードして導入します。",
          "Whisperingを開き、求められたらマイクの使用を許可します。",
          "設定のTranscriptionを開き、ローカルかクラウドのエンジンを選びます。",
          "ローカルエンジンではモデルを選び、Downloadを押して有効になったことを確認します。",
          "テスト：録音ショートカットを押して一文を話し、もう一度押して貼り付けます。",
          "任意：ホーム画面のVoice Activatedタブに切り替えると手を使わず録音できます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作環境",
        "content": [
          "**プロジェクトが示している対応条件は次のとおりです。**"
        ],
        "items": [
          "**Mac：**7.11.0の配布版はApple Siliconが対象です。",
          "**Windows：**64ビット。リリースノートによると、ローカルのParakeetはVulkanやGPUドライバー不要です。",
          "**Linux：**64ビットx86向けパッケージ。CPUによっては上記のAVX-512の報告を確認してください。",
          "**モデルの容量：**リリースノートではMoonshine Tinyが約30 MB、Baseが約65 MBです。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "columns": [
          "用途",
          "7.11.0の選択肢",
          "実行場所"
        ],
        "rows": [
          {
            "用途": "音声認識",
            "7.11.0の選択肢": "Parakeet（英語）",
            "実行場所": "macOS、Windows、Linux"
          },
          {
            "用途": "音声認識",
            "7.11.0の選択肢": "Moonshine（英語）",
            "実行場所": "macOS、Linux"
          },
          {
            "用途": "音声認識",
            "7.11.0の選択肢": "Whisper C++（65言語）",
            "実行場所": "macOS、Linux"
          },
          {
            "用途": "音声認識",
            "7.11.0の選択肢": "Speachesサーバー",
            "実行場所": "自分で運用するサーバー"
          },
          {
            "用途": "文章整形",
            "7.11.0の選択肢": "Ollama、LM Studio、vLLMなどのOpenAI互換エンドポイント",
            "実行場所": "自分のパソコンやサーバー"
          }
        ],
        "note": "出典：7.11.0のリリースノートとREADME。日本語の音声認識はmacOSとLinuxのWhisper C++が選択肢です。Groq、OpenAI、ElevenLabsなどのクラウドはご自身のAPIキーが必要で、音声が送られます。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**最初の4つは7.11.0のREADMEかリリースノート、最後はmainブランチの新しいREADMEに基づきます。**"
        ],
        "items": [
          "**声で録音開始。**キーを押し続ける必要がありません。",
          "**変換（Transformations）。**選んだモデルで自分のプロンプトを実行します。",
          "**初期プロンプト。**Whisper C++や対応クラウドで固有名詞や専門用語の表記を誘導できます。",
          "**ログイン時の自動起動。**macOS、Windows、Linuxに対応します。",
          "**新しい版。**テキストファイルの辞書、一部モデルのライブプレビュー、Markdownの書き起こし。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**手を使わないメモ。**Voice Activatedを選んでショートカットを一度押し、話すだけです。声で録音が始まり、間が空くと止まります。",
          "**ローカルモデルで整形。**Transformationsで「Prompt Transform」ステップを作り、OpenAI互換のベースURL（OllamaやLM Studio）を入力して、録音設定で選びます。",
          "**話しながら翻訳。**同じ変換ステップで、クリップボードに入る前に翻訳できます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**モデルを入れる前に録音する。**READMEによると、ローカルエンジンには先にモデルのダウンロードが必要です。",
          "**新しいREADMEの機能を期待する。**ターミナルコマンドやライブプレビューは新しい版のもので、7.11.0にはありません。",
          "**macOSでショートカットが効かなくなる。**READMEはApp Napを原因としています。ウィンドウを前面に出すか、音声起動モードを使ってください。",
          "**マイクを拒否している。**OSのプライバシー設定でWhisperingにマイクを許可してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルエンジンとローカルの整形モデルを使えば、音声と文章は自分のパソコンやサーバーで処理されます。**クラウドの認識を選ぶと音声がその事業者に、クラウドの整形では書き起こしがそのサービスに送られます。7.11.0のREADMEは、Epicenterのサーバーを経由しないと述べています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクトの説明で、監査結果ではありません。7.11.0のREADMEは、Aptabaseによる匿名化されたイベント記録も説明しており、設定で無効にできます。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Mac・Windows・Linuxで無料のハンズフリー音声入力をしたい方。**",
          "**OllamaやLM Studioを使っていて、自分のモデルで文章を整えたい方。**",
          "**コードを読んだりビルドしたりしたい開発者。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WhisperingとHandy、VoiceTyprの比較",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ローカルのWhisper・Parakeetでオフライン動作"
          },
          {
            "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
            "対応OS": "Mac、Windows",
            "価格／ライセンス": "無料枠＋有料クラウド／MIT",
            "主な違い": "ローカルのWhisper・Parakeet、一度押しでハンズフリー"
          },
          {
            "アプリ": "[VoiceTypr](/ja/power-local-llm/voicetypr-review)",
            "対応OS": "Mac（14以降）、Windows",
            "価格／ライセンス": "買い切り／AGPL-3.0",
            "主な違い": "標準はローカルモデル、クラウドは任意"
          }
        ],
        "note": "より新しくリリースされ完全オフラインで使いたいならHandy、MacかWindowsで買い切りライセンスがよければVoiceTypr、声で録音を始めて整形モデルを自由に選びたいならWhisperingが向いています。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Whisperingは安全ですか？",
            "a": "コードはAGPL-3.0で公開され、音声入力にアカウントは不要です。プロジェクトによると、ローカルエンジンでは処理が端末内で完結します。分析は設定で無効にできます。"
          },
          {
            "q": "Ollamaと一緒に使えますか？",
            "a": "はい、文章整形で使えます。7.11.0のREADMEは、Ollama、LM Studio、vLLMをOpenAI互換エンドポイントとして挙げています。"
          },
          {
            "q": "開発は続いていますか？",
            "a": "はい。ソースコードは2026年12月31日に更新されています。最新のインストーラーは2025年12月27日のものです。"
          },
          {
            "q": "料金はかかりますか？",
            "a": "アプリは無料です。接続したクラウド事業者は、各社の条件で課金する場合があります。"
          },
          {
            "q": "録音はどこに保存されますか？",
            "a": "7.11.0のREADMEによると、アプリのローカルデータベースに保存されます。新しい版はローカルフォルダーにファイルとして保存します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "無料で手を使わず音声入力し、結果を自分のローカルモデルで整えたいなら試す価値があります。先にOSごとの注意を確認してください。7.11.0ではWindowsのローカル認識は英語のみで、Linuxのクラッシュ報告が1件未解決です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Whispering README（タグ7.11.0）](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[リリース7.11.0とリリースノート](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[Whispering README（mainブランチ）](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Issue 2439：Linuxのクラッシュ報告](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Homebrew cask](https://formulae.brew.sh/cask/whispering)",
          "[Handy README](https://github.com/cjpais/Handy)",
          "[VoiceTypr README](https://github.com/moinulmoin/voicetypr)",
          "[Amical README](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Handy](/ja/power-local-llm/handy-review) — オープンモデルによるローカル音声入力。",
          "[Amical](/ja/power-local-llm/amical-review) — MacとWindows向けの音声入力。",
          "[VoiceTypr](/ja/power-local-llm/voicetypr-review) — ローカルモデル対応の買い切り型。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Whispering 评测：用 Ollama 实现免提听写",
    "seoTitle": "Whispering 评测：用 Ollama 实现免提听写",
    "intro": "Whispering 是 [Epicenter](https://github.com/EpicenterHQ/epicenter) 项目推出的免费开源听写应用。亮点在于：它可以免提聆听，再把文字交给你选择的语言模型处理。据 [7.11.0 版 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)，也可以通过 Ollama 或 LM Studio 使用你自己电脑上的模型。",
    "metaDescription": "Whispering 评测：免费开源听写应用，支持语音激活录音，并用你自己的 Ollama 模型整理文字。本文说明官方下载链接、设置步骤、硬件要求与使用限制。",
    "twitterDescription": "Whispering 评测：免提说话，再让你自己的 Ollama 或 LM Studio 模型整理文字，依据 7.11.0 版 README。",
    "audience": "想在 Mac、Windows 或 Linux 上免费听写、免提录音，并用自己的本地模型整理文字的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering 评测",
    "targetKeywords": [
      "whispering 评测",
      "whispering 应用",
      "epicenter whispering",
      "开源听写软件",
      "离线语音转文字 电脑",
      "whispering 下载"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**用 Whispering 可以免提听写，并让你自己的本地模型整理文字：7.11.0 版 README 介绍了语音激活模式，以及任何兼容 OpenAI 的接口，例如 Ollama 或 LM Studio。** 应用免费，采用 AGPL-3.0 许可证，提供 macOS、Windows 和 Linux 下载。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 Whispering？",
        "answer": "据 7.11.0 版 README，你无需按住按键即可听写，并把转写结果发给本地语言模型整理。语音识别也可以在你的电脑上运行。",
        "bullets": [
          "项目 README 称无需账户。",
          "提供 Apple 芯片 Mac、Windows 和 Linux 下载。",
          "AGPL-3.0 许可的免费开源软件。"
        ],
        "updatedDate": "2027-01"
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
        "label": "什么是 Whispering？",
        "anchor": "what-is-whispering"
      },
      {
        "label": "入门与下载",
        "anchor": "get-it"
      },
      {
        "label": "设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型",
        "anchor": "local-models"
      },
      {
        "label": "功能",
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
        "label": "替代方案",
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
            "text": "Whispering 是一款免费桌面应用，按快捷键说话即可粘贴文字。"
          },
          {
            "type": "plain-terms",
            "text": "你说话，它打字。选用本地模型时，语音识别和文字整理都留在你的电脑上。"
          }
        ],
        "items": [
          "免提：语音激活模式在你开口时开始录音，说完后停止。",
          "本地整理：转换步骤可指向 Ollama、LM Studio 或其他兼容 OpenAI 的接口。",
          "安装包：7.11.0，发布于 2025年12月27日；源代码最近一次更新为 2026年12月31日。",
          "7.11.0 的本地识别引擎：三个系统都有 Parakeet；macOS 和 Linux 另有 Moonshine 和 Whisper C++。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Whispering 进行实测。本评测依据该项目的 GitHub 仓库、发布页和问题追踪。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**了解以下四点，让装上的应用符合你的预期。**",
        "items": [
          "[主分支 README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) 描述的版本比安装包新。使用 7.11.0 请参照[该标签的 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)。",
          "[7.11.0 发布说明](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)称，Windows 内置本地引擎只有 Parakeet，且仅支持英语。",
          "一份[用户报告](https://github.com/EpicenterHQ/epicenter/issues/2439)称，在部分不支持 AVX-512 的 Linux 处理器上，7.11.0 会因非法指令错误退出；该问题尚未关闭。",
          "替代选择：[Handy](/zh/power-local-llm/handy-review) 或 [VoiceTypr](/zh/power-local-llm/voicetypr-review)，下文有比较。"
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "什么是 Whispering？",
        "content": [
          "**Whispering 是一款听写工具：按下快捷键说话，文字会被复制或粘贴到光标处。**据 7.11.0 版 README，录音和转写内容保存在你的设备上。",
          "代码以 AGPL-3.0 许可发布在 [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) 仓库，你可以查看音频和文字如何处理。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入门与下载",
        "content": [
          "**请从官方 [7.11.0 发布页](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)下载。**"
        ],
        "columns": [
          "方式",
          "获取方法"
        ],
        "rows": [
          {
            "方式": "macOS",
            "获取方法": "Apple 芯片用 .dmg；该版本没有 Intel Mac 文件"
          },
          {
            "方式": "Windows",
            "获取方法": ".exe 或 .msi（64 位）"
          },
          {
            "方式": "Linux",
            "获取方法": ".AppImage、.deb 或 .rpm（64 位 x86）"
          },
          {
            "方式": "Homebrew（macOS）",
            "获取方法": "`brew install --cask whispering`（[cask](https://formulae.brew.sh/cask/whispering)）"
          },
          {
            "方式": "官方页面",
            "获取方法": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "方式": "源代码",
            "获取方法": "[GitHub](https://github.com/EpicenterHQ/epicenter)（AGPL-3.0）"
          }
        ],
        "note": "7.11.0 是 GitHub 上最新的桌面版本。自行构建更新的代码需要开发环境。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Whispering",
        "content": [
          "**顺序依据 7.11.0 版 README；你所用版本的菜单名称可能略有不同。**"
        ],
        "numberedItems": [
          "从 7.11.0 发布页下载适合你系统的安装包并安装。",
          "打开 Whispering，在系统提示时允许使用麦克风。",
          "进入设置中的 Transcription，选择本地引擎或云服务。",
          "使用本地引擎时，选择模型，点击 Download，并确认其显示为已启用。",
          "测试：按录音快捷键，说一句话，再按一次并粘贴。",
          "可选：在主页切换到 Voice Activated 标签即可免提录音。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**以下是项目说明的平台条件。**"
        ],
        "items": [
          "**Mac：**7.11.0 安装包需要 Apple 芯片。",
          "**Windows：**64 位；据发布说明，本地 Parakeet 无需 Vulkan 或显卡驱动。",
          "**Linux：**64 位 x86 软件包；请根据处理器留意上述 AVX-512 崩溃报告。",
          "**模型大小：**发布说明给出的 Moonshine Tiny 约 30 MB，Moonshine Base 约 65 MB。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "任务",
          "7.11.0 中的选项",
          "运行位置"
        ],
        "rows": [
          {
            "任务": "语音转文字",
            "7.11.0 中的选项": "Parakeet（英语）",
            "运行位置": "macOS、Windows、Linux"
          },
          {
            "任务": "语音转文字",
            "7.11.0 中的选项": "Moonshine（英语）",
            "运行位置": "macOS、Linux"
          },
          {
            "任务": "语音转文字",
            "7.11.0 中的选项": "Whisper C++（65 种语言）",
            "运行位置": "macOS、Linux"
          },
          {
            "任务": "语音转文字",
            "7.11.0 中的选项": "Speaches 服务器",
            "运行位置": "你自己运行的服务器"
          },
          {
            "任务": "文字整理",
            "7.11.0 中的选项": "Ollama、LM Studio、vLLM 或其他兼容 OpenAI 的接口",
            "运行位置": "你的电脑或自有服务器"
          }
        ],
        "note": "来源：7.11.0 发布说明与 README。Groq、OpenAI、ElevenLabs 等云端选项需要你自己的 API 密钥，且会收到你的音频。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**前四项见于 7.11.0 的 README 或发布说明；最后一项来自主分支的新版 README。**"
        ],
        "items": [
          "**语音激活模式。**无需按住按键即可录音。",
          "**转换（Transformations）。**在你选择的模型上运行自定义提示词。",
          "**初始提示词。**配合 Whisper C++ 或支持的云服务，引导人名和术语的写法。",
          "**开机自启。**支持 macOS、Windows 和 Linux。",
          "**更新的版本中。**文本文件词典、部分模型的实时预览，以及 Markdown 转写稿。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**免提记笔记。**选择 Voice Activated，按一次快捷键后直接说话；开口即开始录音，停顿后结束。",
          "**用本地模型整理听写内容。**在 Transformations 中新建一项并加入 Prompt Transform 步骤，填入兼容 OpenAI 的基础 URL（Ollama 或 LM Studio），再在录音设置中选用。",
          "**边听写边翻译。**同一转换步骤可以在文字进入剪贴板之前将其翻译。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**未下载模型就录音。**README 说明，本地引擎需要先下载模型。",
          "**指望用上新版 README 的功能。**终端命令和实时预览属于更新的版本，7.11.0 中没有。",
          "**macOS 上快捷键失效。**README 认为是 App Nap 所致；把窗口调到前台，或使用语音激活模式。",
          "**麦克风权限被拒。**请在系统隐私设置中允许 Whispering 使用麦克风。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**使用本地引擎和本地整理模型时，音频和文字在你自己的电脑或服务器上处理。**如果选择云端转写服务，音频会发送给该服务商；云端整理服务会收到转写文本。据 7.11.0 版 README，中间没有 Epicenter 服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是项目方的说明，并非审计结论。7.11.0 版 README 还说明了通过 Aptabase 进行的匿名事件记录，可在设置中关闭。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想在 Mac、Windows 或 Linux 上免费免提听写的人。**",
          "**希望用自己的模型整理听写文字的 Ollama 和 LM Studio 用户。**",
          "**想阅读或自行构建代码的开发者。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering 与 Handy、VoiceTypr 对比",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格/许可证": "免费 / MIT",
            "主要区别": "使用本地 Whisper 或 Parakeet 模型离线工作"
          },
          {
            "应用": "[Amical](/zh/power-local-llm/amical-review)",
            "平台": "Mac、Windows",
            "价格/许可证": "免费版 + 付费云服务 / MIT",
            "主要区别": "本地 Whisper 和 Parakeet，按一次即可免提"
          },
          {
            "应用": "[VoiceTypr](/zh/power-local-llm/voicetypr-review)",
            "平台": "Mac（14+）、Windows",
            "价格/许可证": "一次性付费 / AGPL-3.0",
            "主要区别": "默认本地模型，云模式可选"
          }
        ],
        "note": "想要发布时间更近、完全离线的版本选 Handy；偏好 Mac 或 Windows 上的终身授权选 VoiceTypr；想要语音激活录音并自由选择整理模型选 Whispering。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Whispering 安全吗？",
            "a": "代码以 AGPL-3.0 开源，听写无需账户。据项目说明，使用本地引擎时处理过程留在你的电脑上。分析功能可在设置中关闭。"
          },
          {
            "q": "Whispering 能配合 Ollama 使用吗？",
            "a": "可以，用于整理文字：7.11.0 版 README 将 Ollama、LM Studio 和 vLLM 列为兼容 OpenAI 的接口。"
          },
          {
            "q": "Whispering 还在开发吗？",
            "a": "是的。源代码于 2026年12月31日更新。最新的桌面安装包发布于 2025年12月27日。"
          },
          {
            "q": "Whispering 收费吗？",
            "a": "应用免费。你接入的云服务商可能按其条款收费。"
          },
          {
            "q": "我的录音存在哪里？",
            "a": "据其 README，7.11.0 将录音保存在应用的本地数据库中。更新的版本则以文件形式保存在本地文件夹。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想免费免提听写，并让自己的本地模型整理结果，Whispering 值得一试。请先查看平台说明：7.11.0 在 Windows 上的本地转写仅支持英语，另有一条 Linux 崩溃报告尚未关闭。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Whispering README（7.11.0 标签）](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[7.11.0 版本及发布说明](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[Whispering README（主分支）](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Issue 2439：Linux 崩溃报告](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Homebrew cask](https://formulae.brew.sh/cask/whispering)",
          "[Handy README](https://github.com/cjpais/Handy)",
          "[VoiceTypr README](https://github.com/moinulmoin/voicetypr)",
          "[Amical README](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Handy](/zh/power-local-llm/handy-review) — 使用开放模型的本地听写。",
          "[Amical](/zh/power-local-llm/amical-review) — 面向 Mac 和 Windows 的听写。",
          "[VoiceTypr](/zh/power-local-llm/voicetypr-review) — 支持本地模型的一次性付费听写。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Whispering: إملاء دون لمس مع Ollama",
    "seoTitle": "مراجعة Whispering: إملاء دون لمس مع Ollama",
    "intro": "Whispering تطبيق إملاء مجاني ومفتوح المصدر من مشروع [Epicenter](https://github.com/EpicenterHQ/epicenter). ما يميّزه: أنه يستمع دون أن تلمس لوحة المفاتيح ثم يمرّر النص إلى نموذج لغوي تختاره، ومنه نموذج على حاسوبك عبر Ollama أو LM Studio، وفق [ملف README للإصدار 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
    "metaDescription": "مراجعة Whispering: تطبيق إملاء مجاني ومفتوح المصدر بوضع يعمل بالصوت وتنقيح للنص بنموذج Ollama الخاص بك، مع خطوات الإعداد وروابط التنزيل والقيود.",
    "twitterDescription": "مراجعة Whispering: تحدّث دون لمس لوحة المفاتيح ودع نموذج Ollama أو LM Studio لديك ينقّح النص، وفق ملف README للإصدار 7.11.0.",
    "audience": "لمن يريد إملاءً مجانيًا على Mac أو Windows أو Linux، وتسجيلًا دون لمس، وتنقيحًا للنص بنموذجه المحلي.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Whispering",
    "targetKeywords": [
      "مراجعة whispering",
      "تطبيق whispering",
      "epicenter whispering",
      "برنامج إملاء مفتوح المصدر",
      "تحويل الصوت إلى نص دون اتصال",
      "تنزيل whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**مع Whispering تملي دون استخدام يديك وينقّح نموذجك المحلي النص: يصف ملف README للإصدار 7.11.0 وضعًا يعمل بالصوت وأي نقطة اتصال متوافقة مع OpenAI مثل Ollama أو LM Studio.** التطبيق مجاني برخصة AGPL-3.0، وتتوفر تنزيلات لأنظمة macOS وWindows وLinux.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Whispering؟",
        "answer": "يمكنك الإملاء دون إبقاء مفتاح مضغوطًا وإرسال النص المفرَّغ إلى نموذج لغوي محلي لتنقيحه، وفق ملف README للإصدار 7.11.0. ويمكن أن يعمل التعرّف على الكلام على حاسوبك أيضًا.",
        "bullets": [
          "يذكر ملف README للمشروع أنه لا يلزم حساب.",
          "تنزيلات لأجهزة Mac بمعالجات Apple Silicon وWindows وLinux.",
          "مجاني ومفتوح المصدر برخصة AGPL-3.0."
        ],
        "updatedDate": "2027-01"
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
        "label": "ما هو Whispering؟",
        "anchor": "what-is-whispering"
      },
      {
        "label": "البدء والتنزيل",
        "anchor": "get-it"
      },
      {
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات",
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
        "label": "البدائل",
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
        "label": "قراءة ذات صلة",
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
            "text": "Whispering تطبيق مكتبي مجاني يحوّل اختصار لوحة المفاتيح وصوتك إلى نص ملصق."
          },
          {
            "type": "plain-terms",
            "text": "أنت تتحدث وهو يكتب. ومع النماذج المحلية يبقى التعرّف والتنقيح على حاسوبك."
          }
        ],
        "items": [
          "دون لمس: يبدأ الوضع الصوتي التسجيل عندما تتحدث ويتوقف عندما تنتهي.",
          "تنقيح محلي: وجّه خطوة التحويل إلى Ollama أو LM Studio أو أي نقطة اتصال متوافقة مع OpenAI.",
          "المثبّت: 7.11.0 المنشور في 27 ديسمبر 2025؛ وآخر تحديث للشيفرة المصدرية في 31 ديسمبر 2026.",
          "محركات الكلام المحلية في 7.11.0: ‏Parakeet على الأنظمة الثلاثة، وMoonshine وWhisper C++ على macOS وLinux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Whispering عمليًا. تستند هذه المراجعة إلى مستودع المشروع على GitHub وصفحات الإصدارات ومتتبّع المشكلات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Whispering",
        "content": "**أربع نقاط ليطابق التطبيق المثبَّت ما تتوقعه.**",
        "items": [
          "يصف [ملف README في الفرع الرئيسي](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) نسخة أحدث من المثبّت. للإصدار 7.11.0 اتبع [ملف README لهذا الوسم](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md).",
          "على Windows، تذكر [ملاحظات الإصدار 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0) أن المحرك المحلي المدمج الوحيد هو Parakeet وأنه للإنجليزية فقط.",
          "يفيد [بلاغ مستخدم](https://github.com/EpicenterHQ/epicenter/issues/2439) بأن الإصدار 7.11.0 يتوقف بخطأ تعليمة غير قانونية على بعض معالجات Linux التي لا تدعم AVX-512؛ والمشكلة ما زالت مفتوحة.",
          "بدائل: [Handy](/ar/power-local-llm/handy-review) أو [VoiceTypr](/ar/power-local-llm/voicetypr-review)، والمقارنة أدناه."
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "ما هو Whispering؟",
        "content": [
          "**Whispering أداة إملاء: اضغط اختصارًا وتحدّث، فيُنسخ النص أو يُلصق عند المؤشر.** ووفق ملف README للإصدار 7.11.0 تُحفظ التسجيلات والنصوص على جهازك.",
          "الشيفرة منشورة برخصة AGPL-3.0 في مستودع [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter)، فيمكنك قراءة كيفية معالجة الصوت والنص."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "البدء والتنزيل",
        "content": [
          "**نزّل التطبيق من [صفحة الإصدار 7.11.0 الرسمية](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "كيفية الحصول عليه": "ملف .dmg لمعالجات Apple Silicon؛ ولا يتضمن الإصدار ملفًا لأجهزة Intel"
          },
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": ".exe أو .msi (64 بت)"
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول عليه": ".AppImage أو .deb أو .rpm (x86 بمعمارية 64 بت)"
          },
          {
            "الخيار": "Homebrew (macOS)",
            "كيفية الحصول عليه": "`brew install --cask whispering` ([cask](https://formulae.brew.sh/cask/whispering))"
          },
          {
            "الخيار": "الصفحة الرسمية",
            "كيفية الحصول عليه": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "الإصدار 7.11.0 هو أحدث إصدار مكتبي على GitHub. بناء الشيفرة الأحدث بنفسك يتطلب بيئة تطوير."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Whispering",
        "content": [
          "**يتبع الترتيب ملف README للإصدار 7.11.0؛ وقد تختلف أسماء القوائم قليلًا في نسختك.**"
        ],
        "numberedItems": [
          "نزّل مثبّت نظامك من صفحة الإصدار 7.11.0 وثبّته.",
          "افتح Whispering واسمح بالوصول إلى الميكروفون عندما يطلبه النظام.",
          "افتح الإعدادات ثم Transcription واختر محركًا: محليًا أو خدمة سحابية.",
          "مع المحرك المحلي اختر نموذجًا واضغط Download وتأكد من ظهوره مفعّلًا.",
          "اختبر: اضغط اختصار التسجيل وقل جملة ثم اضغط مجددًا والصق.",
          "اختياري: انتقل إلى تبويب Voice Activated في الصفحة الرئيسية للتسجيل دون لمس."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**هذه شروط المنصات التي يذكرها المشروع.**"
        ],
        "items": [
          "**Mac:** معالج Apple Silicon للتنزيل 7.11.0.",
          "**Windows:** ‏64 بت؛ ووفق ملاحظات الإصدار لا يحتاج Parakeet المحلي إلى Vulkan أو تعريفات GPU.",
          "**Linux:** حزم x86 بمعمارية 64 بت؛ راجع بلاغ AVX-512 أعلاه بحسب معالجك.",
          "**تنزيل النماذج:** تذكر ملاحظات الإصدار نحو 30 MB لنموذج Moonshine Tiny و65 MB لنموذج Moonshine Base."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المهمة",
          "الخيار في 7.11.0",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "المهمة": "الكلام إلى نص",
            "الخيار في 7.11.0": "Parakeet (الإنجليزية)",
            "مكان التشغيل": "macOS وWindows وLinux"
          },
          {
            "المهمة": "الكلام إلى نص",
            "الخيار في 7.11.0": "Moonshine (الإنجليزية)",
            "مكان التشغيل": "macOS وLinux"
          },
          {
            "المهمة": "الكلام إلى نص",
            "الخيار في 7.11.0": "Whisper C++ (65 لغة)",
            "مكان التشغيل": "macOS وLinux"
          },
          {
            "المهمة": "الكلام إلى نص",
            "الخيار في 7.11.0": "خادم Speaches",
            "مكان التشغيل": "خادم تديره بنفسك"
          },
          {
            "المهمة": "تنقيح النص",
            "الخيار في 7.11.0": "Ollama أو LM Studio أو vLLM أو أي نقطة اتصال متوافقة مع OpenAI",
            "مكان التشغيل": "حاسوبك أو خادمك"
          }
        ],
        "note": "المصادر: ملاحظات الإصدار وملف README للإصدار 7.11.0. الخيارات السحابية مثل Groq وOpenAI وElevenLabs تتطلب مفتاح API خاصًا بك وتستقبل صوتك."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**الأربع الأولى واردة في ملف README أو ملاحظات الإصدار 7.11.0، والأخيرة من ملف README الأحدث في الفرع الرئيسي.**"
        ],
        "items": [
          "**وضع يعمل بالصوت.** التسجيل دون إبقاء مفتاح مضغوطًا.",
          "**التحويلات.** أوامرك الخاصة على النموذج الذي تختاره.",
          "**الأمر الأولي.** توجيه كتابة الأسماء والمصطلحات مع Whisper C++ أو خدمات سحابية داعمة.",
          "**التشغيل عند تسجيل الدخول.** متاح على macOS وWindows وLinux.",
          "**في النسخة الأحدث.** قاموس في ملف نصي، ومعاينة حية مع بعض النماذج، ونصوص بصيغة Markdown."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**ملاحظات دون لمس.** اختر Voice Activated واضغط الاختصار مرة ثم تحدّث؛ يبدأ التسجيل بصوتك ويتوقف بعد وقفة.",
          "**تنقيح الإملاء بنموذج محلي.** في Transformations أنشئ تحويلًا بخطوة Prompt Transform، وأدخل عنوان URL الأساسي المتوافق مع OpenAI (‏Ollama أو LM Studio) ثم اختره في إعدادات التسجيل.",
          "**الترجمة أثناء الإملاء.** يمكن للخطوة نفسها ترجمة النص قبل وصوله إلى الحافظة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التسجيل قبل تنزيل نموذج.** يذكر ملف README أن المحرك المحلي يحتاج إلى نموذج أولًا.",
          "**توقّع ميزات ملف README الأحدث.** أوامر الطرفية والمعاينة الحية تخصّ النسخة الأحدث لا 7.11.0.",
          "**توقّف الاختصار على macOS.** يعزو ملف README ذلك إلى App Nap؛ أحضر النافذة إلى المقدمة أو استخدم الوضع الصوتي.",
          "**رفض إذن الميكروفون.** اسمح لتطبيق Whispering بالميكروفون في إعدادات الخصوصية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**مع محرك محلي ونموذج تنقيح محلي، يُعالَج الصوت والنص على حاسوبك أو خادمك.** وإن اخترت خدمة تفريغ سحابية يُرسل صوتك إلى ذلك المزوّد؛ وتستقبل خدمة التنقيح السحابية النص المفرَّغ. ووفق ملف README للإصدار 7.11.0 لا توجد خوادم تابعة لـ Epicenter في الوسط."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع لا نتائج تدقيق. ويصف ملف README للإصدار 7.11.0 أيضًا تسجيلًا مجهول الهوية للأحداث عبر Aptabase يمكنك إيقافه من الإعدادات."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يريد إملاءً مجانيًا دون لمس** على Mac أو Windows أو Linux.",
          "**مستخدمو Ollama وLM Studio** الذين يريدون أن ينقّح نموذجهم النص المملى.",
          "**المطورون** الذين يريدون قراءة الشيفرة أو بناءها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering مقارنةً بـ Handy وVoiceTypr",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "يعمل دون اتصال بنماذج Whisper أو Parakeet محلية"
          },
          {
            "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
            "المنصات": "Mac وWindows",
            "السعر / الرخصة": "فئة مجانية + سحابة مدفوعة / MIT",
            "الفرق الرئيسي": "Whisper وParakeet محليًا، ووضع دون لمس بضغطة واحدة"
          },
          {
            "التطبيق": "[VoiceTypr](/ar/power-local-llm/voicetypr-review)",
            "المنصات": "Mac (14+) وWindows",
            "السعر / الرخصة": "شراء لمرة واحدة / AGPL-3.0",
            "الفرق الرئيسي": "نماذج محلية افتراضيًا والأوضاع السحابية اختيارية"
          }
        ],
        "note": "اختر Handy إن أردت إصدارًا أحدث تاريخًا يعمل دون اتصال كليًا، وVoiceTypr إن فضّلت ترخيصًا مدى الحياة على Mac أو Windows، وWhispering للتسجيل الذي يبدأ بالصوت مع حرية اختيار نموذج التنقيح."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل استخدام Whispering آمن؟",
            "a": "الشيفرة مفتوحة برخصة AGPL-3.0 ولا يلزم حساب للإملاء. ووفق المشروع تبقى المعالجة على جهازك مع المحركات المحلية. ويمكن إيقاف التحليلات من الإعدادات."
          },
          {
            "q": "هل يعمل Whispering مع Ollama؟",
            "a": "نعم، لتنقيح النص: يذكر ملف README للإصدار 7.11.0 كلًا من Ollama وLM Studio وvLLM كنقاط اتصال متوافقة مع OpenAI."
          },
          {
            "q": "هل ما زال Whispering قيد التطوير؟",
            "a": "نعم. حُدِّثت الشيفرة المصدرية في 31 ديسمبر 2026. أما أحدث مثبّت مكتبي فمن 27 ديسمبر 2025."
          },
          {
            "q": "هل Whispering مدفوع؟",
            "a": "التطبيق مجاني. وقد يحاسبك مزوّد سحابي تربطه وفق شروطه."
          },
          {
            "q": "أين تُحفظ تسجيلاتي؟",
            "a": "في 7.11.0 تُحفظ محليًا في قاعدة بيانات التطبيق وفق ملف README. وتحفظها النسخة الأحدث ملفاتٍ في مجلد محلي."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Whispering التجربة إذا أردت الإملاء مجانًا دون لمس وأن ينقّح نموذجك المحلي النتيجة. راجع ملاحظات المنصات أولًا: التفريغ المحلي على Windows في 7.11.0 للإنجليزية فقط، وهناك بلاغ تعطّل مفتوح على Linux."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README لتطبيق Whispering عند الوسم 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[الإصدار 7.11.0 وملاحظاته](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[ملف README لتطبيق Whispering (الفرع الرئيسي)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[المشكلة 2439: بلاغ تعطّل على Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[حزمة Homebrew](https://formulae.brew.sh/cask/whispering)",
          "[ملف README لتطبيق Handy](https://github.com/cjpais/Handy)",
          "[ملف README لتطبيق VoiceTypr](https://github.com/moinulmoin/voicetypr)",
          "[ملف README لتطبيق Amical](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Handy](/ar/power-local-llm/handy-review) — إملاء محلي بنماذج مفتوحة.",
          "[Amical](/ar/power-local-llm/amical-review) — إملاء لأجهزة Mac وWindows.",
          "[VoiceTypr](/ar/power-local-llm/voicetypr-review) — إملاء بدفعة واحدة مع نماذج محلية.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Whispering 리뷰: Ollama로 손 없이 받아쓰기",
    "seoTitle": "Whispering 리뷰: Ollama로 손 없이 받아쓰기",
    "intro": "Whispering은 [Epicenter](https://github.com/EpicenterHQ/epicenter) 프로젝트의 무료 오픈 소스 받아쓰기 앱입니다. 강점은 손을 대지 않고 듣고, 글을 사용자가 고른 언어 모델에 넘길 수 있다는 점입니다. [7.11.0 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)에 따르면 Ollama나 LM Studio를 통해 자신의 컴퓨터에 있는 모델도 사용할 수 있습니다.",
    "metaDescription": "Whispering 리뷰: 음성으로 녹음이 시작되고 자신의 Ollama 모델로 문장을 다듬는 무료 오픈 소스 받아쓰기 앱입니다. 설치 방법과 제한 사항을 정리했습니다.",
    "twitterDescription": "Whispering 리뷰: 손을 쓰지 않고 말한 뒤 자신의 Ollama나 LM Studio 모델로 글을 다듬는 방법을 7.11.0 README 기준으로 소개합니다.",
    "audience": "Mac, Windows, Linux에서 무료로 받아쓰고, 손 없이 녹음하며, 자신의 로컬 모델로 글을 다듬고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering 리뷰",
    "targetKeywords": [
      "whispering 리뷰",
      "whispering 앱",
      "epicenter whispering",
      "오픈소스 받아쓰기",
      "오프라인 음성 인식 pc",
      "whispering 다운로드"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering을 사용하면 손 없이 받아쓰고 자신의 로컬 모델로 글을 다듬을 수 있습니다. 7.11.0 README는 음성 활성화 모드와 Ollama, LM Studio 같은 OpenAI 호환 엔드포인트를 설명합니다.** 앱은 무료이고 AGPL-3.0 라이선스이며 macOS, Windows, Linux용 다운로드를 제공합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Whispering을 써 볼 이유는 무엇입니까?",
        "answer": "7.11.0 README에 따르면 키를 누르고 있지 않아도 받아쓸 수 있고, 전사 결과를 로컬 언어 모델에 보내 다듬을 수 있습니다. 음성 인식도 컴퓨터에서 실행할 수 있습니다.",
        "bullets": [
          "프로젝트 README에 따르면 계정이 필요 없습니다.",
          "Apple Silicon Mac, Windows, Linux용 다운로드가 있습니다.",
          "AGPL-3.0의 무료 오픈 소스입니다."
        ],
        "updatedDate": "2027-01"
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
        "label": "Whispering란?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "시작하기와 다운로드",
        "anchor": "get-it"
      },
      {
        "label": "설정 단계",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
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
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안",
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
            "text": "Whispering은 단축키와 목소리로 텍스트를 붙여 넣는 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "말하면 글이 됩니다. 로컬 모델을 고르면 음성 인식과 글 다듬기가 모두 컴퓨터 안에서 이루어집니다."
          }
        ],
        "items": [
          "핸즈프리: 음성 활성화 모드는 말을 시작하면 녹음하고 끝나면 멈춥니다.",
          "로컬 다듬기: 변환 단계를 Ollama, LM Studio 또는 다른 OpenAI 호환 엔드포인트에 연결합니다.",
          "설치 파일: 2025년 12월 27일에 공개된 7.11.0이며, 소스 코드는 2026년 12월 31일에 갱신되었습니다.",
          "7.11.0의 로컬 음성 엔진: Parakeet은 세 운영체제 모두, Moonshine과 Whisper C++는 macOS와 Linux에서 지원합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Whispering을 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 GitHub 저장소, 릴리스 페이지, 이슈 목록을 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**설치한 앱이 기대와 맞도록 네 가지를 확인하십시오.**",
        "items": [
          "[main 브랜치 README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)는 설치 파일보다 새로운 빌드를 설명합니다. 7.11.0에는 [해당 태그의 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)를 참고하십시오.",
          "[7.11.0 릴리스 노트](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)는 Windows의 내장 로컬 엔진이 Parakeet 하나이며 영어 전용이라고 설명합니다.",
          "한 [사용자 보고](https://github.com/EpicenterHQ/epicenter/issues/2439)에 따르면 AVX-512가 없는 일부 Linux 프로세서에서 7.11.0이 잘못된 명령어 오류로 종료됩니다. 이슈는 열려 있습니다.",
          "대안: [Handy](/ko/power-local-llm/handy-review) 또는 [VoiceTypr](/ko/power-local-llm/voicetypr-review). 아래에서 비교합니다."
        ]
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Whispering란?",
        "content": [
          "**단축키를 누르고 말하면 텍스트가 복사되거나 커서 위치에 붙여 넣어지는 받아쓰기 도구입니다.** 7.11.0 README에 따르면 녹음과 전사본은 기기에 저장됩니다.",
          "코드는 AGPL-3.0으로 [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) 저장소에 공개되어 있어 음성과 글이 어떻게 처리되는지 확인할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "시작하기와 다운로드",
        "content": [
          "**공식 [7.11.0 릴리스 페이지](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)에서 내려받으십시오.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "macOS",
            "받는 곳": "Apple Silicon용 .dmg. 이 릴리스에는 Intel Mac용 파일이 없습니다"
          },
          {
            "방법": "Windows",
            "받는 곳": ".exe 또는 .msi (64비트)"
          },
          {
            "방법": "Linux",
            "받는 곳": ".AppImage, .deb 또는 .rpm (64비트 x86)"
          },
          {
            "방법": "Homebrew (macOS)",
            "받는 곳": "`brew install --cask whispering` ([cask](https://formulae.brew.sh/cask/whispering))"
          },
          {
            "방법": "공식 페이지",
            "받는 곳": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "7.11.0은 GitHub의 최신 데스크톱 릴리스입니다. 더 새로운 코드를 직접 빌드하려면 개발 환경이 필요합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Whispering 설정 방법",
        "content": [
          "**순서는 7.11.0 README를 따릅니다. 메뉴 이름은 사용하는 빌드에 따라 조금 다를 수 있습니다.**"
        ],
        "numberedItems": [
          "7.11.0 릴리스 페이지에서 운영체제에 맞는 설치 파일을 내려받아 설치합니다.",
          "Whispering을 열고 시스템이 요청하면 마이크 사용을 허용합니다.",
          "설정의 Transcription에서 로컬 엔진이나 클라우드 서비스를 선택합니다.",
          "로컬 엔진이면 모델을 고르고 Download를 누른 뒤 활성화로 표시되는지 확인합니다.",
          "테스트: 녹음 단축키를 누르고 한 문장을 말한 뒤 다시 눌러 붙여 넣습니다.",
          "선택 사항: 홈 화면의 Voice Activated 탭으로 바꾸면 손 없이 녹음할 수 있습니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**프로젝트가 명시한 플랫폼 조건은 다음과 같습니다.**"
        ],
        "items": [
          "**Mac:** 7.11.0 다운로드는 Apple Silicon용입니다.",
          "**Windows:** 64비트. 릴리스 노트에 따르면 로컬 Parakeet은 Vulkan이나 GPU 드라이버가 필요 없습니다.",
          "**Linux:** 64비트 x86 패키지. 프로세서에 따라 위의 AVX-512 충돌 보고를 확인하십시오.",
          "**모델 용량:** 릴리스 노트 기준 Moonshine Tiny 약 30 MB, Moonshine Base 약 65 MB입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "작업",
          "7.11.0의 선택지",
          "실행 위치"
        ],
        "rows": [
          {
            "작업": "음성을 텍스트로",
            "7.11.0의 선택지": "Parakeet (영어)",
            "실행 위치": "macOS, Windows, Linux"
          },
          {
            "작업": "음성을 텍스트로",
            "7.11.0의 선택지": "Moonshine (영어)",
            "실행 위치": "macOS, Linux"
          },
          {
            "작업": "음성을 텍스트로",
            "7.11.0의 선택지": "Whisper C++ (65개 언어)",
            "실행 위치": "macOS, Linux"
          },
          {
            "작업": "음성을 텍스트로",
            "7.11.0의 선택지": "Speaches 서버",
            "실행 위치": "직접 운영하는 서버"
          },
          {
            "작업": "글 다듬기",
            "7.11.0의 선택지": "Ollama, LM Studio, vLLM 또는 다른 OpenAI 호환 엔드포인트",
            "실행 위치": "내 컴퓨터 또는 내 서버"
          }
        ],
        "note": "출처: 7.11.0 릴리스 노트와 README. 한국어 받아쓰기는 macOS와 Linux의 Whisper C++를 선택할 수 있습니다. Groq, OpenAI, ElevenLabs 같은 클라우드 옵션은 본인의 API 키가 필요하며 음성을 전송받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**앞의 네 가지는 7.11.0 README 또는 릴리스 노트에, 마지막은 main 브랜치의 새 README에 근거합니다.**"
        ],
        "items": [
          "**음성 활성화 모드.** 키를 누르고 있지 않고 녹음합니다.",
          "**변환(Transformations).** 선택한 모델에서 직접 만든 프롬프트를 실행합니다.",
          "**초기 프롬프트.** Whisper C++나 지원 클라우드에서 이름과 전문 용어 표기를 안내합니다.",
          "**로그인 시 자동 실행.** macOS, Windows, Linux에서 지원합니다.",
          "**새 빌드.** 텍스트 파일 사전, 일부 모델의 실시간 미리보기, Markdown 전사본."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**손 없이 메모하기.** Voice Activated를 선택하고 단축키를 한 번 누른 뒤 말하면 목소리로 녹음이 시작되고 잠시 멈추면 끝납니다.",
          "**로컬 모델로 받아쓰기 다듬기.** Transformations에서 Prompt Transform 단계를 만들고 OpenAI 호환 기본 URL(Ollama 또는 LM Studio)을 입력한 뒤 녹음 설정에서 선택합니다.",
          "**말하면서 번역하기.** 같은 변환 단계로 클립보드에 들어가기 전에 번역할 수 있습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**모델을 받기 전에 녹음하기.** README에 따르면 로컬 엔진에는 먼저 모델이 필요합니다.",
          "**새 README의 기능을 기대하기.** 터미널 명령과 실시간 미리보기는 더 새로운 빌드의 기능이며 7.11.0에는 없습니다.",
          "**macOS에서 단축키가 멈춤.** README는 App Nap을 원인으로 듭니다. 창을 앞으로 가져오거나 음성 활성화 모드를 사용하십시오.",
          "**마이크 권한 거부.** 시스템 개인정보 설정에서 Whispering의 마이크를 허용하십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 엔진과 로컬 다듬기 모델을 쓰면 음성과 글이 자신의 컴퓨터나 서버에서 처리됩니다.** 클라우드 전사 서비스를 고르면 음성이 해당 업체로, 클라우드 다듬기 서비스에는 전사본이 전송됩니다. 7.11.0 README는 중간에 Epicenter 서버가 없다고 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명이며 감사 결과가 아닙니다. 7.11.0 README는 Aptabase를 통한 익명 이벤트 기록도 설명하며, 설정에서 끌 수 있습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**Mac, Windows, Linux에서 무료 핸즈프리 받아쓰기를 원하는 분.**",
          "**자신의 모델로 받아쓴 글을 다듬고 싶은 Ollama, LM Studio 사용자.**",
          "**코드를 읽거나 직접 빌드하려는 개발자.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Whispering과 Handy, VoiceTypr 비교",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper 또는 Parakeet 모델로 오프라인 동작"
          },
          {
            "앱": "[Amical](/ko/power-local-llm/amical-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "무료 등급 + 유료 클라우드 / MIT",
            "주요 차이": "로컬 Whisper와 Parakeet, 한 번 눌러 핸즈프리"
          },
          {
            "앱": "[VoiceTypr](/ko/power-local-llm/voicetypr-review)",
            "플랫폼": "Mac (14 이상), Windows",
            "가격 / 라이선스": "1회 구매 / AGPL-3.0",
            "주요 차이": "기본은 로컬 모델, 클라우드 모드는 선택"
          }
        ],
        "note": "더 최근에 배포되고 완전히 오프라인으로 동작하는 빌드를 원하면 Handy, Mac이나 Windows용 평생 라이선스를 선호하면 VoiceTypr, 음성으로 녹음을 시작하고 다듬기 모델을 직접 고르려면 Whispering이 알맞습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Whispering은 안전합니까?",
            "a": "코드는 AGPL-3.0으로 공개되어 있고 받아쓰기에 계정이 필요 없습니다. 프로젝트에 따르면 로컬 엔진을 쓰면 처리가 컴퓨터에 머뭅니다. 분석은 설정에서 끌 수 있습니다."
          },
          {
            "q": "Ollama와 함께 쓸 수 있습니까?",
            "a": "예, 글 다듬기에 쓸 수 있습니다. 7.11.0 README는 Ollama, LM Studio, vLLM을 OpenAI 호환 엔드포인트로 안내합니다."
          },
          {
            "q": "계속 개발되고 있습니까?",
            "a": "예. 소스 코드는 2026년 12월 31일에 갱신되었습니다. 최신 데스크톱 설치 파일은 2025년 12월 27일 버전입니다."
          },
          {
            "q": "비용이 듭니까?",
            "a": "앱은 무료입니다. 연결한 클라우드 업체는 자체 약관에 따라 요금을 청구할 수 있습니다."
          },
          {
            "q": "녹음은 어디에 저장됩니까?",
            "a": "7.11.0에서는 README에 따르면 앱의 로컬 데이터베이스에 저장됩니다. 새 빌드는 로컬 폴더에 파일로 저장합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "무료로 손 없이 받아쓰고 결과를 자신의 로컬 모델로 다듬고 싶다면 써 볼 만합니다. 먼저 플랫폼 안내를 확인하십시오. 7.11.0의 Windows 로컬 전사는 영어 전용이며 Linux 충돌 보고 한 건이 열려 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Whispering README (7.11.0 태그)](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[7.11.0 릴리스와 릴리스 노트](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[Whispering README (main 브랜치)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Issue 2439: Linux 충돌 보고](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Homebrew cask](https://formulae.brew.sh/cask/whispering)",
          "[Handy README](https://github.com/cjpais/Handy)",
          "[VoiceTypr README](https://github.com/moinulmoin/voicetypr)",
          "[Amical README](https://github.com/amicalhq/amical)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Handy](/ko/power-local-llm/handy-review) — 오픈 모델을 쓰는 로컬 받아쓰기.",
          "[Amical](/ko/power-local-llm/amical-review) — Mac·Windows용 받아쓰기.",
          "[VoiceTypr](/ko/power-local-llm/voicetypr-review) — 로컬 모델을 지원하는 일회성 구매 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
