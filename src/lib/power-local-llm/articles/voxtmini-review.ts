// VoxtMini Review: free Mac voice input with local-first MLX models, Apache-2.0 source, optional remote services
// Slug: voxtmini-review
// Facts read 2026-12-22 from the GitHub repository (README, docs/how-it-works.md, CHANGELOG.md, LICENSE, releases, API), actnow.dev (VoxtMini page, download page, privacy policy, terms). Not hands-on tested, no network capture. Re-read 2026-12-28 and 2026-12-29 (full claim re-check, claim-check file docs/seo-tracking/claim-checks/power-local-llm--voxtmini-review.md) after the maker's correction (releases and CHANGELOG.md): release 0.1.2 of 2026-12-25 (prompts shown read-only and editable by layer; clock-time fix for Chinese), 0.1.1 of 2026-12-24 (Rapid-MLX preset).
// Stale-project warning is OFF (release 0.1.2 on 2026-12-25, last commit 2026-12-29: main carries a source commit titled 0.1.3 that has no GitHub release yet and is not on the maker's page, so the review still names release 0.1.2). HQ flag unset: the terms name ActionNow, LLC but no country.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://actnow.dev/voxtmini",
    "nugget": {
      "angle": "voice input in any Mac app",
      "fact": "Press a shortcut in any app, speak, and the text appears where your cursor is; Transcribe, Translate and Rewrite run on local models by default and the code is free under Apache-2.0.",
      "sourceUrl": "https://actnow.dev/voxtmini",
      "readDate": "2026-12-29"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-en.webp",
    "title": "VoxtMini Review: Free Mac Voice Input With Local Models",
    "seoTitle": "VoxtMini Review: Free Local Voice Input for Your Mac",
    "intro": "VoxtMini is a free voice input app for Macs with Apple silicon. You press a shortcut, speak, and the text appears at the cursor; it can also translate and rewrite. According to the project, local models are the default and remote services are optional. This review covers licence, privacy limits and alternatives.",
    "metaDescription": "VoxtMini is a free Mac voice input app with local-first MLX models, Apache-2.0 source and optional remote services. Sources checked, not hands-on tested.",
    "twitterDescription": "VoxtMini review: free Mac voice input with local-first models, translate and rewrite, optional remote services. Sources checked, not hands-on tested.",
    "audience": "Mac users with Apple silicon who want free voice input that also translates and rewrites, with local models as the default according to the project, and who want to know which settings send data to a remote service.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "voxtmini review",
      "free voice input mac",
      "local dictation mac apple silicon",
      "voice translate rewrite mac",
      "open source dictation mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoxtMini is a free voice input app for macOS that, according to its documentation, runs local models by default and inserts the result at the cursor of the app you are using.** It can transcribe, translate and rewrite, the source is Apache-2.0, and the latest release read is 0.1.2 from 25 December 2026. This review is based on the repository and the websites, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does VoxtMini send my audio to the cloud?",
        "answer": "Not by default, according to the project. Its documentation says local models are the default and that a feature sends audio or text to a remote service only if you choose one for it. Check each feature's model setting before you dictate sensitive text.",
        "bullets": [
          "Apache-2.0 source and free to use; Apple silicon and macOS 15 or later.",
          "Local models by default (Qwen3-ASR, Whisper, Qwen3.5 on MLX); remote services and Ollama or LM Studio are optional.",
          "The project says it has no account, no analytics and no VoxtMini server; downloading from actnow.dev needs a free ActNow account.",
          "Latest release read: 0.1.2, 25 December 2026; last commit 29 December 2026."
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get VoxtMini",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "Models and Limits",
        "anchor": "models-and-limits"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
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
            "text": "VoxtMini is a free Apache-2.0 Mac app for voice input, translation and rewriting that uses local models by default, according to the project."
          },
          {
            "type": "plain-terms",
            "text": "You press a shortcut, speak, and the text is inserted at the cursor. According to the project, remote services are optional and chosen per feature."
          }
        ],
        "items": [
          "Local models by default, per the project: Qwen3-ASR and Whisper for speech, Qwen3.5 and Hy-MT2 for language, on MLX; Apple's on-device models on macOS 26.",
          "Optional remote services per feature: OpenAI, Anthropic, Gemini, DeepSeek and others, or Ollama and LM Studio on your Mac.",
          "Free and open source; needs a Mac with Apple silicon and macOS 15 or later.",
          "Dictation in English, Chinese and Japanese according to the documentation; translation into English, Chinese or Japanese.",
          "Latest release read: 0.1.2, published on 25 December 2026; last commit 29 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get VoxtMini",
        "content": [
          "**Download VoxtMini from the ActNow website or from the GitHub release.** The website download needs a free ActNow account; the project describes both downloads as notarised disk images for Apple silicon."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "Item": "Download",
            "Link": "[VoxtMini download](https://actnow.dev/download/voxtmini)"
          },
          {
            "Item": "GitHub Releases",
            "Link": "[VoxtMini releases](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[VoxtMini on GitHub](https://github.com/hehehai/VoxtMini)"
          },
          {
            "Item": "Changelog",
            "Link": "[VoxtMini changelog](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[ActNow privacy policy](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "Needs a Mac with Apple silicon and macOS 15 or later. The project lists about 280 MB for the app and 5.8 GB for the recommended pair of models, with 16 GB of memory as comfortable and the fast models for 8 GB."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "VoxtMini"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "VoxtMini": "0.1.2"
          },
          {
            "Attribute": "Released",
            "VoxtMini": "25 December 2026"
          },
          {
            "Attribute": "Last commit",
            "VoxtMini": "29 December 2026"
          },
          {
            "Attribute": "Licence",
            "VoxtMini": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "VoxtMini": "macOS 15+, Apple silicon"
          },
          {
            "Attribute": "Price",
            "VoxtMini": "Free"
          },
          {
            "Attribute": "Dictation languages",
            "VoxtMini": "English, Chinese, Japanese"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "What VoxtMini Does",
        "content": [
          "**VoxtMini types what you say at the cursor in any app, and can also translate and rewrite.** Transcribe shows live text while you speak and can clean up fillers and punctuation with a language model.",
          "Translate converts what you say, or selected text, into English, Simplified Chinese or Japanese. Rewrite changes selected text from a spoken instruction such as \"shorter\" or \"more formal\", or writes new text from a spoken request, with follow-up questions in an answer card.",
          "Other features are App enhancement (a prompt and a key press per group of apps or websites), a Dictionary for names and jargon, and a History with optional recordings. Tapping the right Option key starts Transcribe by default."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Models and Limits",
        "content": [
          "**VoxtMini runs local models by default and lets you choose a remote service for each feature.** The project documents the following.",
          "The project's how-it-works page also says that Apple Speech, Apple Intelligence, Gemini Live and the Responses API had not yet been checked on a real Mac, and that models marked experimental had not been run with VoxtMini."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Local speech",
            "What the project says": "Qwen3-ASR, Whisper, Apple Speech",
            "Limit": "Whisper: experimental, no live text"
          },
          {
            "Item": "Local language",
            "What the project says": "Qwen3.5, Hy-MT2, Apple Intelligence",
            "Limit": "Apple's models need macOS 26"
          },
          {
            "Item": "Remote services",
            "What the project says": "OpenAI, Anthropic, Gemini, DeepSeek, others",
            "Limit": "Data goes to the service you pick"
          },
          {
            "Item": "Local servers",
            "What the project says": "Ollama, LM Studio, Rapid-MLX, oMLX",
            "Limit": "You run the server yourself"
          },
          {
            "Item": "Platform",
            "What the project says": "Mac, Apple silicon, macOS 15+",
            "Limit": "No Intel Mac or Windows build listed"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, audio and text stay on your Mac by default, and the app still uses the network for a few things.** The points below come from the README, the how-it-works page and the ActNow privacy policy; PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The project says recognition, clean-up, translation and rewriting run on the Mac by default, and that a remote service receives data only for the feature you assign to it.",
          "It says VoxtMini has no account, no server of its own and no analytics; the ActNow privacy policy says its apps do not collect usage data, crash reports or identifiers.",
          "Model downloads come from Hugging Face or hf-mirror.com, and the app checks actnow.dev for updates and announcements, according to the project.",
          "API keys for remote services are stored in the macOS Keychain, says the project. Feedback goes to actnow.dev only when you submit it.",
          "Downloading from the ActNow website needs a free account, and the privacy policy lists the account and download data ActNow keeps for that; the GitHub release is hosted on GitHub instead."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini vs. Alternatives",
        "content": [
          "These dictation tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "VoxtMini",
            "Pick it when": "You want free Mac voice input with translate and rewrite",
            "Price": "Free"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free dictation on Mac, Windows or Linux",
            "Price": "Free"
          },
          {
            "Tool": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Pick it when": "You want a Mac dictation app with a one-time price",
            "Price": "One-time"
          },
          {
            "Tool": "[VoiceTypr](/power-local-llm/voicetypr-review)",
            "Pick it when": "You want Mac and Windows dictation with a one-time price",
            "Price": "One-time"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is VoxtMini free?",
            "a": "Yes, according to the website: VoxtMini is free and open source under the Apache-2.0 licence. Downloading from the ActNow website needs a free ActNow account."
          },
          {
            "q": "Does VoxtMini work offline?",
            "a": "According to the documentation, core features work offline once the models are downloaded. Model downloads, update checks and any remote service you choose need internet access."
          },
          {
            "q": "Which languages does VoxtMini support?",
            "a": "The documentation names English, Chinese and Japanese for dictation, and translation into English, Simplified Chinese or Japanese. The interface is in English, Simplified Chinese, Japanese and Spanish. Korean, German, French and other languages are not named for dictation."
          },
          {
            "q": "Does VoxtMini have analytics?",
            "a": "The project says it has no analytics and no VoxtMini server, and the ActNow privacy policy says its apps do not collect usage data, crash reports or identifiers. PromptQuorum did not verify this by inspecting network traffic."
          },
          {
            "q": "Which Macs does VoxtMini run on?",
            "a": "Macs with Apple silicon and macOS 15 or later; Apple Intelligence and the newer Apple Speech need macOS 26. The project suggests 16 GB of memory for the recommended models and the fast models for 8 GB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VoxtMini suits Mac users with Apple silicon who want free, open-source voice input with local models by default, according to the project, and the option to translate and rewrite by voice.",
          "The reservations: it is a 0.1.2 release, it needs an Apple silicon Mac, the dictation languages named in the documentation are English, Chinese and Japanese, and the project's own page lists some Apple and remote paths as not yet checked on a real Mac. Its privacy statements are the project's own and were not verified by traffic inspection."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub repository](https://github.com/hehehai/VoxtMini) — README and Apache-2.0 licence.",
          "[Releases](https://github.com/hehehai/VoxtMini/releases) — version 0.1.2.",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — models, requirements, privacy.",
          "[Changelog](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — release notes.",
          "[VoxtMini page](https://actnow.dev/voxtmini) — features and price.",
          "[ActNow privacy policy](https://actnow.dev/legal/privacy) — data flows.",
          "[ActNow terms](https://actnow.dev/legal/terms) — operator name."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-de.webp",
    "title": "VoxtMini Test: Kostenlose Spracheingabe für den Mac mit lokalen Modellen",
    "seoTitle": "VoxtMini Test: Kostenlose lokale Spracheingabe für den Mac",
    "intro": "VoxtMini ist eine kostenlose Spracheingabe-App für Macs mit Apple Silicon. Sie drücken ein Tastenkürzel, sprechen, und der Text erscheint am Cursor; die App kann auch übersetzen und umschreiben. Laut Projekt sind lokale Modelle der Standard und Remote-Dienste optional. Der Test behandelt Lizenz, Datenschutzgrenzen und Alternativen.",
    "metaDescription": "VoxtMini ist eine kostenlose Spracheingabe-App für den Mac mit lokalen MLX-Modellen, Apache-2.0-Quellcode und optionalen Remote-Diensten. Quellen geprüft.",
    "twitterDescription": "VoxtMini im Test: kostenlose Spracheingabe für den Mac mit lokalen Modellen, Übersetzen und Umschreiben, optionale Remote-Dienste. Nicht praktisch getestet.",
    "audience": "Mac-Nutzer mit Apple Silicon, die eine kostenlose Spracheingabe mit Übersetzen und Umschreiben suchen, laut Projekt mit lokalen Modellen als Standard, und die wissen wollen, welche Einstellungen Daten an einen Remote-Dienst senden.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "voxtmini test",
      "kostenlose spracheingabe mac",
      "lokales diktat mac apple silicon",
      "sprache übersetzen umschreiben mac",
      "open source diktat mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoxtMini ist eine kostenlose Spracheingabe-App für macOS, die laut Dokumentation standardmäßig lokale Modelle nutzt und das Ergebnis am Cursor der aktiven App einfügt.** Sie kann transkribieren, übersetzen und umschreiben, der Quellcode steht unter Apache-2.0, und die zuletzt gelesene Version ist 0.1.2 vom 25. Dezember 2026. Dieser Test beruht auf dem Repository und den Websites, nicht auf praktischem Ausprobieren.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet VoxtMini meine Audiodaten in die Cloud?",
        "answer": "Laut Projekt nicht standardmäßig. Die Dokumentation sagt, lokale Modelle seien der Standard und eine Funktion sende Audio oder Text nur dann an einen Remote-Dienst, wenn Sie dafür einen auswählen. Prüfen Sie die Modelleinstellung jeder Funktion, bevor Sie sensible Texte diktieren.",
        "bullets": [
          "Apache-2.0-Quellcode und kostenlos nutzbar; Apple Silicon und macOS 15 oder neuer.",
          "Standardmäßig lokale Modelle (Qwen3-ASR, Whisper, Qwen3.5 auf MLX); Remote-Dienste sowie Ollama oder LM Studio sind optional.",
          "Laut Projekt gibt es kein Konto, keine Analyse und keinen VoxtMini-Server; der Download von actnow.dev erfordert ein kostenloses ActNow-Konto.",
          "Zuletzt gelesene Version: 0.1.2, 25. Dezember 2026; letzter Commit 29. Dezember 2026."
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "VoxtMini holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "Modelle und Grenzen",
        "anchor": "models-and-limits"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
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
        "label": "Weiterlesen",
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
            "text": "VoxtMini ist laut Projekt eine kostenlose Mac-App unter Apache-2.0 für Spracheingabe, Übersetzung und Umschreiben, die standardmäßig lokale Modelle nutzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken ein Tastenkürzel, sprechen, und der Text wird am Cursor eingefügt. Laut Projekt sind Remote-Dienste optional und werden pro Funktion gewählt."
          }
        ],
        "items": [
          "Laut Projekt standardmäßig lokale Modelle: Qwen3-ASR und Whisper für Sprache, Qwen3.5 und Hy-MT2 für Text, auf MLX; unter macOS 26 zusätzlich Apples Modelle auf dem Gerät.",
          "Optionale Remote-Dienste pro Funktion: OpenAI, Anthropic, Gemini, DeepSeek und andere, oder Ollama und LM Studio auf Ihrem Mac.",
          "Kostenlos und Open Source; erfordert einen Mac mit Apple Silicon und macOS 15 oder neuer.",
          "Diktat auf Englisch, Chinesisch und Japanisch laut Dokumentation; Übersetzung ins Englische, Chinesische oder Japanische.",
          "Zuletzt gelesene Version: 0.1.2, veröffentlicht am 25. Dezember 2026; letzter Commit 29. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoxtMini bekommen",
        "content": [
          "**Laden Sie VoxtMini von der ActNow-Website oder aus dem GitHub-Release herunter.** Der Download auf der Website erfordert ein kostenloses ActNow-Konto; das Projekt beschreibt beide Downloads als notarisierte Disk-Images für Apple Silicon."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "Eintrag": "Download",
            "Link": "[VoxtMini-Download](https://actnow.dev/download/voxtmini)"
          },
          {
            "Eintrag": "GitHub-Releases",
            "Link": "[VoxtMini-Releases](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[VoxtMini auf GitHub](https://github.com/hehehai/VoxtMini)"
          },
          {
            "Eintrag": "Änderungsprotokoll",
            "Link": "[VoxtMini-Changelog](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[ActNow-Datenschutzerklärung](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "Erfordert einen Mac mit Apple Silicon und macOS 15 oder neuer. Das Projekt nennt etwa 280 MB für die App und 5,8 GB für das empfohlene Modellpaar; 16 GB Arbeitsspeicher seien komfortabel, für 8 GB die schnellen Modelle."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "VoxtMini"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "VoxtMini": "0.1.2"
          },
          {
            "Merkmal": "Veröffentlicht",
            "VoxtMini": "25. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit",
            "VoxtMini": "29. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "VoxtMini": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "VoxtMini": "macOS 15+, Apple Silicon"
          },
          {
            "Merkmal": "Preis",
            "VoxtMini": "Kostenlos"
          },
          {
            "Merkmal": "Diktatsprachen",
            "VoxtMini": "Englisch, Chinesisch, Japanisch"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "Was VoxtMini kann",
        "content": [
          "**VoxtMini schreibt das Gesprochene in jeder App an den Cursor und kann auch übersetzen und umschreiben.** Transkribieren zeigt den Text live während des Sprechens und kann Füllwörter und Zeichensetzung mit einem Sprachmodell bereinigen.",
          "Übersetzen wandelt Gesprochenes oder markierten Text ins Englische, vereinfachte Chinesische oder Japanische um. Umschreiben ändert markierten Text nach einer gesprochenen Anweisung wie „kürzer“ oder „förmlicher“ oder schreibt neuen Text nach einer gesprochenen Bitte, mit Folgefragen in einer Antwortkarte.",
          "Weitere Funktionen sind die App-Optimierung (ein Prompt und ein Tastendruck pro Gruppe von Apps oder Websites), ein Wörterbuch für Namen und Fachbegriffe und ein Verlauf mit optionalen Aufnahmen. Standardmäßig startet ein Tippen auf die rechte Wahltaste das Transkribieren."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelle und Grenzen",
        "content": [
          "**VoxtMini nutzt standardmäßig lokale Modelle und lässt Sie für jede Funktion einen Remote-Dienst wählen.** Das Projekt dokumentiert Folgendes.",
          "Die Seite „How VoxtMini works“ des Projekts sagt außerdem, dass Apple Speech, Apple Intelligence, Gemini Live und die Responses API noch nicht auf einem echten Mac geprüft wurden und dass als experimentell markierte Modelle noch nicht mit VoxtMini gelaufen sind."
        ],
        "columns": [
          "Eintrag",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Eintrag": "Lokale Sprache",
            "Laut Projekt": "Qwen3-ASR, Whisper, Apple Speech",
            "Grenze": "Whisper: experimentell, kein Live-Text"
          },
          {
            "Eintrag": "Lokales Sprachmodell",
            "Laut Projekt": "Qwen3.5, Hy-MT2, Apple Intelligence",
            "Grenze": "Apples Modelle brauchen macOS 26"
          },
          {
            "Eintrag": "Remote-Dienste",
            "Laut Projekt": "OpenAI, Anthropic, Gemini, DeepSeek, weitere",
            "Grenze": "Daten gehen an den gewählten Dienst"
          },
          {
            "Eintrag": "Lokale Server",
            "Laut Projekt": "Ollama, LM Studio, Rapid-MLX, oMLX",
            "Grenze": "Den Server betreiben Sie selbst"
          },
          {
            "Eintrag": "Plattform",
            "Laut Projekt": "Mac, Apple Silicon, macOS 15+",
            "Grenze": "Kein Intel-Mac, kein Windows-Build"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben Audio und Text standardmäßig auf Ihrem Mac, und die App nutzt das Netz dennoch für einige Dinge.** Die folgenden Punkte stammen aus der README, der Seite „How VoxtMini works“ und der ActNow-Datenschutzerklärung; PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Das Projekt sagt, Erkennung, Bereinigung, Übersetzung und Umschreiben liefen standardmäßig auf dem Mac, und ein Remote-Dienst erhalte nur Daten für die Funktion, die Sie ihm zuweisen.",
          "Es sagt, VoxtMini habe kein Konto, keinen eigenen Server und keine Analyse; laut ActNow-Datenschutzerklärung erheben die Apps keine Nutzungsdaten, Absturzberichte oder Kennungen.",
          "Laut Projekt kommen Modell-Downloads von Hugging Face oder hf-mirror.com, und die App fragt bei actnow.dev nach Updates und Ankündigungen.",
          "API-Schlüssel für Remote-Dienste liegen laut Projekt im macOS-Schlüsselbund. Feedback geht nur dann an actnow.dev, wenn Sie es absenden.",
          "Der Download von der ActNow-Website erfordert ein kostenloses Konto, und die Datenschutzerklärung nennt die Konto- und Downloaddaten, die ActNow dafür speichert; das GitHub-Release liegt stattdessen bei GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini im Vergleich",
        "content": [
          "Diese Diktier-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "VoxtMini",
            "Wählen Sie es, wenn": "Sie kostenlose Mac-Spracheingabe mit Übersetzen und Umschreiben wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Handy](/de/power-local-llm/handy-review)",
            "Wählen Sie es, wenn": "Sie kostenloses Diktat auf Mac, Windows oder Linux wollen",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Wählen Sie es, wenn": "Sie eine Mac-Diktier-App mit Einmalpreis wollen",
            "Preis": "Einmalpreis"
          },
          {
            "Tool": "[VoiceTypr](/de/power-local-llm/voicetypr-review)",
            "Wählen Sie es, wenn": "Sie Diktat für Mac und Windows mit Einmalpreis wollen",
            "Preis": "Einmalpreis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist VoxtMini kostenlos?",
            "a": "Ja, laut Website: VoxtMini ist kostenlos und Open Source unter der Apache-2.0-Lizenz. Der Download von der ActNow-Website erfordert ein kostenloses ActNow-Konto."
          },
          {
            "q": "Funktioniert VoxtMini offline?",
            "a": "Laut Dokumentation funktionieren die Kernfunktionen offline, sobald die Modelle heruntergeladen sind. Modell-Downloads, Update-Prüfungen und jeder von Ihnen gewählte Remote-Dienst brauchen Internet."
          },
          {
            "q": "Welche Sprachen unterstützt VoxtMini?",
            "a": "Die Dokumentation nennt Englisch, Chinesisch und Japanisch fürs Diktat sowie Übersetzung ins Englische, vereinfachte Chinesische oder Japanische. Die Oberfläche gibt es auf Englisch, in vereinfachtem Chinesisch, Japanisch und Spanisch. Deutsch, Französisch, Koreanisch und andere Sprachen werden fürs Diktat nicht genannt."
          },
          {
            "q": "Hat VoxtMini Analysen?",
            "a": "Das Projekt sagt, es gebe keine Analyse und keinen VoxtMini-Server, und laut ActNow-Datenschutzerklärung erheben die Apps keine Nutzungsdaten, Absturzberichte oder Kennungen. PromptQuorum hat das nicht durch Untersuchung des Datenverkehrs überprüft."
          },
          {
            "q": "Auf welchen Macs läuft VoxtMini?",
            "a": "Auf Macs mit Apple Silicon und macOS 15 oder neuer; Apple Intelligence und die neuere Apple Speech brauchen macOS 26. Das Projekt empfiehlt 16 GB Arbeitsspeicher für die empfohlenen Modelle und die schnellen Modelle für 8 GB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "VoxtMini eignet sich für Mac-Nutzer mit Apple Silicon, die eine kostenlose Open-Source-Spracheingabe mit laut Projekt standardmäßig lokalen Modellen wollen und per Sprache übersetzen und umschreiben möchten.",
          "Die Vorbehalte: Es ist ein Release 0.1.2, es erfordert einen Mac mit Apple Silicon, die in der Dokumentation genannten Diktatsprachen sind Englisch, Chinesisch und Japanisch, und die Seite des Projekts selbst führt einige Apple- und Remote-Pfade als noch nicht auf einem echten Mac geprüft auf. Die Datenschutzangaben stammen vom Projekt selbst und wurden nicht durch Untersuchung des Datenverkehrs überprüft."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-Repository](https://github.com/hehehai/VoxtMini) — README und Apache-2.0-Lizenz.",
          "[Releases](https://github.com/hehehai/VoxtMini/releases) — Version 0.1.2.",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — Modelle, Anforderungen, Datenschutz.",
          "[Changelog](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — Versionshinweise.",
          "[VoxtMini-Seite](https://actnow.dev/voxtmini) — Funktionen und Preis.",
          "[ActNow-Datenschutzerklärung](https://actnow.dev/legal/privacy) — Datenflüsse.",
          "[ActNow-Nutzungsbedingungen](https://actnow.dev/legal/terms) — Name des Betreibers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-es.webp",
    "title": "Reseña de VoxtMini: entrada de voz gratuita para Mac con modelos locales",
    "seoTitle": "Reseña de VoxtMini: entrada de voz local para Mac",
    "intro": "VoxtMini es una app gratuita de entrada de voz para Mac con Apple silicon. Pulsas un atajo, hablas y el texto aparece en el cursor; también puede traducir y reescribir. Según el proyecto, los modelos locales son los predeterminados y los servicios remotos son opcionales. Esta reseña cubre licencia, límites de privacidad y alternativas.",
    "metaDescription": "VoxtMini es una app gratuita de entrada de voz para Mac con modelos MLX locales, código Apache-2.0 y servicios remotos opcionales. Fuentes revisadas.",
    "twitterDescription": "Reseña de VoxtMini: entrada de voz gratuita para Mac con modelos locales, traducir y reescribir, servicios remotos opcionales. Sin pruebas prácticas.",
    "audience": "Usuarios de Mac con Apple silicon que quieren entrada de voz gratuita que también traduzca y reescriba, con modelos locales por defecto según el proyecto, y que quieren saber qué ajustes envían datos a un servicio remoto.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "reseña voxtmini",
      "entrada de voz gratis mac",
      "dictado local mac apple silicon",
      "traducir reescribir con voz mac",
      "dictado código abierto mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoxtMini es una app gratuita de entrada de voz para macOS que, según su documentación, usa modelos locales por defecto e inserta el resultado en el cursor de la app que estás usando.** Puede transcribir, traducir y reescribir, el código es Apache-2.0 y la última versión leída es la 0.1.2 del 25 de diciembre de 2026. Esta reseña se basa en el repositorio y los sitios web, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿VoxtMini envía mi audio a la nube?",
        "answer": "Por defecto no, según el proyecto. Su documentación dice que los modelos locales son los predeterminados y que una función solo envía audio o texto a un servicio remoto si eliges uno para ella. Revisa el ajuste de modelo de cada función antes de dictar texto sensible.",
        "bullets": [
          "Código Apache-2.0 y uso gratuito; Apple silicon y macOS 15 o posterior.",
          "Modelos locales por defecto (Qwen3-ASR, Whisper, Qwen3.5 en MLX); los servicios remotos y Ollama o LM Studio son opcionales.",
          "Según el proyecto, no hay cuenta, ni analítica, ni servidor de VoxtMini; descargar desde actnow.dev requiere una cuenta ActNow gratuita.",
          "Última versión leída: 0.1.2, 25 de diciembre de 2026; último commit 29 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener VoxtMini",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "Modelos y límites",
        "anchor": "models-and-limits"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "Según el proyecto, VoxtMini es una app gratuita para Mac con licencia Apache-2.0 para entrada de voz, traducción y reescritura que usa modelos locales por defecto."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas un atajo, hablas y el texto se inserta en el cursor. Según el proyecto, los servicios remotos son opcionales y se eligen por función."
          }
        ],
        "items": [
          "Modelos locales por defecto, según el proyecto: Qwen3-ASR y Whisper para voz, Qwen3.5 y Hy-MT2 para texto, en MLX; los modelos del propio dispositivo de Apple en macOS 26.",
          "Servicios remotos opcionales por función: OpenAI, Anthropic, Gemini, DeepSeek y otros, u Ollama y LM Studio en tu Mac.",
          "Gratuita y de código abierto; requiere un Mac con Apple silicon y macOS 15 o posterior.",
          "Dictado en inglés, chino y japonés según la documentación; traducción al inglés, chino o japonés.",
          "Última versión leída: 0.1.2, publicada el 25 de diciembre de 2026; último commit 29 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener VoxtMini",
        "content": [
          "**Descarga VoxtMini desde el sitio de ActNow o desde la versión de GitHub.** La descarga del sitio requiere una cuenta ActNow gratuita; el proyecto describe ambas descargas como imágenes de disco notarizadas para Apple silicon."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga de VoxtMini](https://actnow.dev/download/voxtmini)"
          },
          {
            "Elemento": "Versiones en GitHub",
            "Enlace": "[Versiones de VoxtMini](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[VoxtMini en GitHub](https://github.com/hehehai/VoxtMini)"
          },
          {
            "Elemento": "Registro de cambios",
            "Enlace": "[Changelog de VoxtMini](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "Requiere un Mac con Apple silicon y macOS 15 o posterior. El proyecto indica unos 280 MB para la app y 5,8 GB para el par de modelos recomendado; 16 GB de memoria resultan cómodos y los modelos rápidos sirven para 8 GB."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "VoxtMini"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "VoxtMini": "0.1.2"
          },
          {
            "Atributo": "Publicada",
            "VoxtMini": "25 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit",
            "VoxtMini": "29 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "VoxtMini": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "VoxtMini": "macOS 15+, Apple silicon"
          },
          {
            "Atributo": "Precio",
            "VoxtMini": "Gratis"
          },
          {
            "Atributo": "Idiomas de dictado",
            "VoxtMini": "Inglés, chino, japonés"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "Qué hace VoxtMini",
        "content": [
          "**VoxtMini escribe lo que dices en el cursor de cualquier app y también puede traducir y reescribir.** Transcribir muestra el texto en directo mientras hablas y puede limpiar muletillas y puntuación con un modelo de lenguaje.",
          "Traducir convierte lo que dices, o el texto seleccionado, al inglés, chino simplificado o japonés. Reescribir cambia el texto seleccionado a partir de una instrucción hablada como «más corto» o «más formal», o escribe texto nuevo a partir de una petición hablada, con preguntas de seguimiento en una tarjeta de respuesta.",
          "Otras funciones son la mejora por app (un prompt y una pulsación de tecla por grupo de apps o sitios web), un diccionario para nombres y jerga y un historial con grabaciones opcionales. Por defecto, tocar la tecla Opción derecha inicia Transcribir."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelos y límites",
        "content": [
          "**VoxtMini usa modelos locales por defecto y te deja elegir un servicio remoto para cada función.** El proyecto documenta lo siguiente.",
          "La página «How VoxtMini works» del proyecto también dice que Apple Speech, Apple Intelligence, Gemini Live y la Responses API aún no se habían comprobado en un Mac real, y que los modelos marcados como experimentales no se habían ejecutado con VoxtMini."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Voz local",
            "Según el proyecto": "Qwen3-ASR, Whisper, Apple Speech",
            "Límite": "Whisper: experimental, sin texto en vivo"
          },
          {
            "Elemento": "Lenguaje local",
            "Según el proyecto": "Qwen3.5, Hy-MT2, Apple Intelligence",
            "Límite": "Los modelos de Apple piden macOS 26"
          },
          {
            "Elemento": "Servicios remotos",
            "Según el proyecto": "OpenAI, Anthropic, Gemini, DeepSeek, otros",
            "Límite": "Los datos van al servicio elegido"
          },
          {
            "Elemento": "Servidores locales",
            "Según el proyecto": "Ollama, LM Studio, Rapid-MLX, oMLX",
            "Límite": "El servidor lo gestionas tú"
          },
          {
            "Elemento": "Plataforma",
            "Según el proyecto": "Mac, Apple silicon, macOS 15+",
            "Límite": "Sin Mac Intel ni versión para Windows"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, el audio y el texto se quedan en tu Mac por defecto, y la app aun así usa la red para algunas cosas.** Los puntos siguientes proceden del README, de la página «How VoxtMini works» y de la política de privacidad de ActNow; PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El proyecto dice que el reconocimiento, la limpieza, la traducción y la reescritura se ejecutan por defecto en el Mac, y que un servicio remoto solo recibe datos de la función que le asignas.",
          "Dice que VoxtMini no tiene cuenta, ni servidor propio, ni analítica; la política de privacidad de ActNow dice que sus apps no recogen datos de uso, informes de fallos ni identificadores.",
          "Según el proyecto, los modelos se descargan de Hugging Face o hf-mirror.com, y la app consulta actnow.dev para buscar actualizaciones y anuncios.",
          "Según el proyecto, las claves de API de los servicios remotos se guardan en el llavero de macOS. Los comentarios solo van a actnow.dev cuando los envías.",
          "Descargar desde el sitio de ActNow requiere una cuenta gratuita, y la política de privacidad enumera los datos de cuenta y de descarga que ActNow conserva por ello; la versión de GitHub se aloja en GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini frente a alternativas",
        "content": [
          "Estas herramientas de dictado también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "VoxtMini",
            "Elígela si": "Quieres entrada de voz gratuita en Mac con traducir y reescribir",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres dictado gratuito en Mac, Windows o Linux",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Elígela si": "Quieres una app de dictado para Mac con pago único",
            "Precio": "Pago único"
          },
          {
            "Herramienta": "[VoiceTypr](/es/power-local-llm/voicetypr-review)",
            "Elígela si": "Quieres dictado en Mac y Windows con pago único",
            "Precio": "Pago único"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿VoxtMini es gratis?",
            "a": "Sí, según el sitio web: VoxtMini es gratuita y de código abierto bajo la licencia Apache-2.0. Descargar desde el sitio de ActNow requiere una cuenta ActNow gratuita."
          },
          {
            "q": "¿VoxtMini funciona sin conexión?",
            "a": "Según la documentación, las funciones principales funcionan sin conexión una vez descargados los modelos. Las descargas de modelos, las comprobaciones de actualización y cualquier servicio remoto que elijas necesitan internet."
          },
          {
            "q": "¿Qué idiomas admite VoxtMini?",
            "a": "La documentación nombra inglés, chino y japonés para el dictado, y traducción al inglés, chino simplificado o japonés. La interfaz está en inglés, chino simplificado, japonés y español. El coreano, el alemán, el francés y otros idiomas no se nombran para el dictado."
          },
          {
            "q": "¿VoxtMini tiene analítica?",
            "a": "El proyecto dice que no tiene analítica ni servidor de VoxtMini, y la política de privacidad de ActNow dice que sus apps no recogen datos de uso, informes de fallos ni identificadores. PromptQuorum no lo verificó inspeccionando el tráfico de red."
          },
          {
            "q": "¿En qué Mac funciona VoxtMini?",
            "a": "En Mac con Apple silicon y macOS 15 o posterior; Apple Intelligence y la versión más reciente de Apple Speech piden macOS 26. El proyecto sugiere 16 GB de memoria para los modelos recomendados y los modelos rápidos para 8 GB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "VoxtMini encaja con usuarios de Mac con Apple silicon que quieren entrada de voz gratuita y de código abierto con modelos locales por defecto, según el proyecto, y la opción de traducir y reescribir por voz.",
          "Las reservas: es una versión 0.1.2, requiere un Mac con Apple silicon, los idiomas de dictado nombrados en la documentación son inglés, chino y japonés, y la propia página del proyecto indica que algunas rutas de Apple y remotas aún no se han comprobado en un Mac real. Sus declaraciones de privacidad son del propio proyecto y no se verificaron inspeccionando el tráfico."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de GitHub](https://github.com/hehehai/VoxtMini) — README y licencia Apache-2.0.",
          "[Releases](https://github.com/hehehai/VoxtMini/releases) — versión 0.1.2.",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — modelos, requisitos, privacidad.",
          "[Changelog](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — notas de versión.",
          "[Página de VoxtMini](https://actnow.dev/voxtmini) — funciones y precio.",
          "[Política de privacidad de ActNow](https://actnow.dev/legal/privacy) — flujos de datos.",
          "[Términos de ActNow](https://actnow.dev/legal/terms) — nombre del operador."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLM locales de voz y audio comparados](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-fr.webp",
    "title": "Test de VoxtMini : saisie vocale gratuite pour Mac avec modèles locaux",
    "seoTitle": "Test de VoxtMini : saisie vocale locale pour Mac",
    "intro": "VoxtMini est une appli gratuite de saisie vocale pour les Mac Apple silicon. Vous appuyez sur un raccourci, vous parlez, et le texte apparaît au curseur ; elle peut aussi traduire et réécrire. Selon le projet, les modèles locaux sont la valeur par défaut et les services distants sont facultatifs. Ce test couvre la licence, les limites de confidentialité et les alternatives.",
    "metaDescription": "VoxtMini est une appli gratuite de saisie vocale pour Mac avec modèles MLX locaux, code Apache-2.0 et services distants facultatifs. Sources vérifiées.",
    "twitterDescription": "Test de VoxtMini : saisie vocale gratuite pour Mac avec modèles locaux, traduire et réécrire, services distants facultatifs. Sans essai pratique.",
    "audience": "Utilisateurs de Mac Apple silicon qui veulent une saisie vocale gratuite qui traduit et réécrit aussi, avec des modèles locaux par défaut selon le projet, et qui veulent savoir quels réglages envoient des données à un service distant.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "test voxtmini",
      "saisie vocale gratuite mac",
      "dictée locale mac apple silicon",
      "traduire réécrire à la voix mac",
      "dictée open source mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoxtMini est une appli gratuite de saisie vocale pour macOS qui, selon sa documentation, utilise des modèles locaux par défaut et insère le résultat au curseur de l’appli que vous utilisez.** Elle peut transcrire, traduire et réécrire, le code est sous Apache-2.0 et la dernière version lue est la 0.1.2 du 25 décembre 2026. Ce test repose sur le dépôt et les sites web, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "VoxtMini envoie-t-il mon audio dans le cloud ?",
        "answer": "Pas par défaut, selon le projet. Sa documentation indique que les modèles locaux sont la valeur par défaut et qu’une fonction n’envoie de l’audio ou du texte à un service distant que si vous en choisissez un pour elle. Vérifiez le réglage de modèle de chaque fonction avant de dicter un texte sensible.",
        "bullets": [
          "Code Apache-2.0 et utilisation gratuite ; Apple silicon et macOS 15 ou plus récent.",
          "Modèles locaux par défaut (Qwen3-ASR, Whisper, Qwen3.5 sur MLX) ; les services distants et Ollama ou LM Studio sont facultatifs.",
          "Selon le projet, il n’y a ni compte, ni analytique, ni serveur VoxtMini ; le téléchargement depuis actnow.dev demande un compte ActNow gratuit.",
          "Dernière version lue : 0.1.2, 25 décembre 2026 ; dernier commit 29 décembre 2026."
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir VoxtMini",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’elle fait",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "Modèles et limites",
        "anchor": "models-and-limits"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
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
        "label": "Lectures associées",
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
            "text": "Selon le projet, VoxtMini est une appli Mac gratuite sous Apache-2.0 pour la saisie vocale, la traduction et la réécriture, qui utilise des modèles locaux par défaut."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur un raccourci, vous parlez, et le texte est inséré au curseur. Selon le projet, les services distants sont facultatifs et choisis fonction par fonction."
          }
        ],
        "items": [
          "Modèles locaux par défaut, selon le projet : Qwen3-ASR et Whisper pour la voix, Qwen3.5 et Hy-MT2 pour le texte, sur MLX ; les modèles embarqués d’Apple sous macOS 26.",
          "Services distants facultatifs par fonction : OpenAI, Anthropic, Gemini, DeepSeek et d’autres, ou Ollama et LM Studio sur votre Mac.",
          "Gratuite et open source ; demande un Mac Apple silicon et macOS 15 ou plus récent.",
          "Dictée en anglais, chinois et japonais selon la documentation ; traduction vers l’anglais, le chinois ou le japonais.",
          "Dernière version lue : 0.1.2, publiée le 25 décembre 2026 ; dernier commit 29 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir VoxtMini",
        "content": [
          "**Téléchargez VoxtMini depuis le site d’ActNow ou depuis la release GitHub.** Le téléchargement sur le site demande un compte ActNow gratuit ; le projet décrit les deux téléchargements comme des images disque notariées pour Apple silicon."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement de VoxtMini](https://actnow.dev/download/voxtmini)"
          },
          {
            "Élément": "Releases GitHub",
            "Lien": "[Releases de VoxtMini](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[VoxtMini sur GitHub](https://github.com/hehehai/VoxtMini)"
          },
          {
            "Élément": "Journal des modifications",
            "Lien": "[Changelog de VoxtMini](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité d’ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "Demande un Mac Apple silicon et macOS 15 ou plus récent. Le projet indique environ 280 Mo pour l’appli et 5,8 Go pour la paire de modèles recommandée ; 16 Go de mémoire sont confortables et les modèles rapides conviennent pour 8 Go."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Attribut",
          "VoxtMini"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "VoxtMini": "0.1.2"
          },
          {
            "Attribut": "Publiée le",
            "VoxtMini": "25 décembre 2026"
          },
          {
            "Attribut": "Dernier commit",
            "VoxtMini": "29 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "VoxtMini": "Apache-2.0"
          },
          {
            "Attribut": "Plateforme",
            "VoxtMini": "macOS 15+, Apple silicon"
          },
          {
            "Attribut": "Prix",
            "VoxtMini": "Gratuit"
          },
          {
            "Attribut": "Langues de dictée",
            "VoxtMini": "Anglais, chinois, japonais"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "Ce que fait VoxtMini",
        "content": [
          "**VoxtMini écrit ce que vous dites au curseur, dans n’importe quelle appli, et peut aussi traduire et réécrire.** Transcrire affiche le texte en direct pendant que vous parlez et peut nettoyer les hésitations et la ponctuation avec un modèle de langage.",
          "Traduire convertit ce que vous dites, ou le texte sélectionné, vers l’anglais, le chinois simplifié ou le japonais. Réécrire modifie le texte sélectionné d’après une consigne orale comme « plus court » ou « plus formel », ou rédige un nouveau texte d’après une demande orale, avec des questions de suivi dans une carte de réponse.",
          "Parmi les autres fonctions : l’optimisation par appli (un prompt et une touche pressée par groupe d’applis ou de sites), un dictionnaire pour les noms et le jargon, et un historique avec enregistrements facultatifs. Par défaut, un appui sur la touche Option droite lance Transcrire."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modèles et limites",
        "content": [
          "**VoxtMini utilise des modèles locaux par défaut et vous laisse choisir un service distant pour chaque fonction.** Le projet documente ce qui suit.",
          "La page « How VoxtMini works » du projet indique aussi qu’Apple Speech, Apple Intelligence, Gemini Live et la Responses API n’avaient pas encore été vérifiés sur un vrai Mac, et que les modèles marqués expérimentaux n’avaient pas été exécutés avec VoxtMini."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Voix locale",
            "Selon le projet": "Qwen3-ASR, Whisper, Apple Speech",
            "Limite": "Whisper : expérimental, pas de texte en direct"
          },
          {
            "Élément": "Langage local",
            "Selon le projet": "Qwen3.5, Hy-MT2, Apple Intelligence",
            "Limite": "Les modèles d’Apple exigent macOS 26"
          },
          {
            "Élément": "Services distants",
            "Selon le projet": "OpenAI, Anthropic, Gemini, DeepSeek, autres",
            "Limite": "Les données vont au service choisi"
          },
          {
            "Élément": "Serveurs locaux",
            "Selon le projet": "Ollama, LM Studio, Rapid-MLX, oMLX",
            "Limite": "Vous gérez le serveur vous-même"
          },
          {
            "Élément": "Plateforme",
            "Selon le projet": "Mac, Apple silicon, macOS 15+",
            "Limite": "Pas de Mac Intel ni de version Windows"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, l’audio et le texte restent par défaut sur votre Mac, et l’appli utilise tout de même le réseau pour quelques opérations.** Les points ci-dessous viennent du README, de la page « How VoxtMini works » et de la politique de confidentialité d’ActNow ; PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Le projet indique que la reconnaissance, le nettoyage, la traduction et la réécriture s’exécutent par défaut sur le Mac, et qu’un service distant ne reçoit des données que pour la fonction que vous lui attribuez.",
          "Il indique que VoxtMini n’a ni compte, ni serveur propre, ni analytique ; selon la politique de confidentialité d’ActNow, ses applis ne collectent ni données d’usage, ni rapports de plantage, ni identifiants.",
          "Selon le projet, les modèles sont téléchargés depuis Hugging Face ou hf-mirror.com, et l’appli interroge actnow.dev pour les mises à jour et les annonces.",
          "Selon le projet, les clés d’API des services distants sont conservées dans le trousseau macOS. Les retours ne partent vers actnow.dev que lorsque vous les envoyez.",
          "Le téléchargement depuis le site d’ActNow demande un compte gratuit, et la politique de confidentialité énumère les données de compte et de téléchargement qu’ActNow conserve à ce titre ; la release GitHub est hébergée par GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini face aux alternatives",
        "content": [
          "Ces outils de dictée figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "VoxtMini",
            "À choisir si": "Vous voulez une saisie vocale Mac gratuite avec traduction et réécriture",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée gratuite sur Mac, Windows ou Linux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "À choisir si": "Vous voulez une appli de dictée Mac à prix unique",
            "Prix": "Prix unique"
          },
          {
            "Outil": "[VoiceTypr](/fr/power-local-llm/voicetypr-review)",
            "À choisir si": "Vous voulez une dictée Mac et Windows à prix unique",
            "Prix": "Prix unique"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "VoxtMini est-il gratuit ?",
            "a": "Oui, selon le site web : VoxtMini est gratuit et open source sous licence Apache-2.0. Le téléchargement depuis le site d’ActNow demande un compte ActNow gratuit."
          },
          {
            "q": "VoxtMini fonctionne-t-il hors ligne ?",
            "a": "Selon la documentation, les fonctions principales marchent hors ligne une fois les modèles téléchargés. Les téléchargements de modèles, les vérifications de mises à jour et tout service distant que vous choisissez demandent internet."
          },
          {
            "q": "Quelles langues VoxtMini prend-il en charge ?",
            "a": "La documentation cite l’anglais, le chinois et le japonais pour la dictée, et la traduction vers l’anglais, le chinois simplifié ou le japonais. L’interface existe en anglais, chinois simplifié, japonais et espagnol. Le coréen, l’allemand, le français et d’autres langues ne sont pas cités pour la dictée."
          },
          {
            "q": "VoxtMini a-t-il de l’analytique ?",
            "a": "Le projet indique qu’il n’a ni analytique ni serveur VoxtMini, et la politique de confidentialité d’ActNow dit que ses applis ne collectent ni données d’usage, ni rapports de plantage, ni identifiants. PromptQuorum ne l’a pas vérifié en inspectant le trafic réseau."
          },
          {
            "q": "Sur quels Mac VoxtMini fonctionne-t-il ?",
            "a": "Sur les Mac Apple silicon avec macOS 15 ou plus récent ; Apple Intelligence et la version récente d’Apple Speech exigent macOS 26. Le projet suggère 16 Go de mémoire pour les modèles recommandés et les modèles rapides pour 8 Go."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VoxtMini convient aux utilisateurs de Mac Apple silicon qui veulent une saisie vocale gratuite et open source avec des modèles locaux par défaut, selon le projet, et la possibilité de traduire et de réécrire à la voix.",
          "Les réserves : c’est une version 0.1.2, elle demande un Mac Apple silicon, les langues de dictée citées dans la documentation sont l’anglais, le chinois et le japonais, et la page du projet signale elle-même certains chemins Apple et distants comme non encore vérifiés sur un vrai Mac. Ses déclarations de confidentialité sont celles du projet et n’ont pas été vérifiées par inspection du trafic."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt GitHub](https://github.com/hehehai/VoxtMini) — README et licence Apache-2.0.",
          "[Releases](https://github.com/hehehai/VoxtMini/releases) — version 0.1.2.",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — modèles, prérequis, confidentialité.",
          "[Changelog](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — notes de version.",
          "[Page VoxtMini](https://actnow.dev/voxtmini) — fonctions et prix.",
          "[Politique de confidentialité d’ActNow](https://actnow.dev/legal/privacy) — flux de données.",
          "[Conditions d’ActNow](https://actnow.dev/legal/terms) — nom de l’exploitant."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM locaux pour la voix et l’audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-ja.webp",
    "title": "VoxtMiniレビュー：ローカルモデルで動くMac向け無料音声入力",
    "seoTitle": "VoxtMiniレビュー：Mac向けローカル音声入力、無料",
    "intro": "VoxtMiniはApple siliconのMac向けの無料の音声入力アプリです。ショートカットを押して話すと、カーソル位置にテキストが入り、翻訳や書き換えもできます。プロジェクトによると、既定はローカルモデルで、リモートサービスは任意です。このレビューではライセンス、プライバシー上の制限、代替ツールを扱います。",
    "metaDescription": "VoxtMiniはローカル優先のMLXモデルとApache-2.0ソースを備えたMac向け無料音声入力アプリで、リモートサービスは任意です。出典を確認済みで、実機テストはしていません。",
    "twitterDescription": "VoxtMiniレビュー：ローカル優先モデルで動くMac向け無料音声入力。翻訳と書き換えに対応し、リモートサービスは任意。実機テストなし。",
    "audience": "Apple siliconのMacで、翻訳や書き換えもできる無料の音声入力を探していて、プロジェクトによると既定がローカルモデルであること、どの設定でデータがリモートサービスに送られるかを知りたい方向けです。",
    "readTime": "読了6分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "voxtmini レビュー",
      "mac 無料 音声入力",
      "mac apple silicon ローカル 音声入力",
      "音声 翻訳 書き換え mac",
      "オープンソース 音声入力 mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoxtMiniは、ドキュメントによれば既定でローカルモデルを使い、結果を使用中のアプリのカーソル位置に入力する、macOS向けの無料の音声入力アプリです。** 文字起こし、翻訳、書き換えができ、ソースはApache-2.0で、確認した最新リリースは2026年12月25日公開の0.1.2です。このレビューはリポジトリとWebサイトに基づいており、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "VoxtMiniは音声をクラウドに送りますか？",
        "answer": "プロジェクトによると、既定では送りません。ドキュメントには、ローカルモデルが既定であり、機能ごとにリモートサービスを選んだ場合にだけ音声やテキストが送られると書かれています。機密性の高い内容を話す前に、各機能のモデル設定を確認してください。",
        "bullets": [
          "Apache-2.0ソースで無料。Apple siliconとmacOS 15以降が必要です。",
          "既定はローカルモデル（MLX上のQwen3-ASR、Whisper、Qwen3.5）。リモートサービスやOllama、LM Studioは任意です。",
          "プロジェクトによると、アカウント、アナリティクス、VoxtMini用サーバーはありません。actnow.devからのダウンロードには無料のActNowアカウントが必要です。",
          "確認した最新リリース：0.1.2（2026年12月25日）。最新コミットは2026年12月29日です。"
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "VoxtMiniの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "モデルと制限",
        "anchor": "models-and-limits"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "プロジェクトによると、VoxtMiniは既定でローカルモデルを使う、音声入力・翻訳・書き換え用のApache-2.0の無料Macアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して話すと、カーソル位置にテキストが入ります。プロジェクトによると、リモートサービスは任意で、機能ごとに選びます。"
          }
        ],
        "items": [
          "プロジェクトによると既定はローカルモデルです。音声はQwen3-ASRとWhisper、言語処理はQwen3.5とHy-MT2で、いずれもMLX上で動きます。macOS 26ではAppleのオンデバイスモデルも使えます。",
          "機能ごとに選べる任意のリモートサービス：OpenAI、Anthropic、Gemini、DeepSeekなど。Mac上のOllamaやLM Studioも使えます。",
          "無料のオープンソースです。Apple siliconのMacとmacOS 15以降が必要です。",
          "ドキュメントによると、音声入力は英語・中国語・日本語に対応し、翻訳先は英語・中国語・日本語です。",
          "確認した最新リリース：0.1.2（2026年12月25日公開）。最新コミットは2026年12月29日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoxtMiniを入手する",
        "content": [
          "**VoxtMiniはActNowのWebサイトまたはGitHubのリリースからダウンロードできます。** Webサイトからのダウンロードには無料のActNowアカウントが必要で、プロジェクトはどちらもApple silicon向けの公証済みディスクイメージだと説明しています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[VoxtMiniのダウンロード](https://actnow.dev/download/voxtmini)"
          },
          {
            "項目": "GitHubのリリース",
            "リンク": "[VoxtMiniのリリース](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのVoxtMini](https://github.com/hehehai/VoxtMini)"
          },
          {
            "項目": "変更履歴",
            "リンク": "[VoxtMiniの変更履歴](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[ActNowのプライバシーポリシー](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "Apple siliconのMacとmacOS 15以降が必要です。プロジェクトによると、アプリは約280 MB、推奨モデル2種のダウンロードは5.8 GBで、メモリは16 GBなら余裕があり、8 GBなら高速モデルを選ぶ想定です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "VoxtMini"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "VoxtMini": "0.1.2"
          },
          {
            "項目": "公開日",
            "VoxtMini": "2026年12月25日"
          },
          {
            "項目": "最新コミット",
            "VoxtMini": "2026年12月29日"
          },
          {
            "項目": "ライセンス",
            "VoxtMini": "Apache-2.0"
          },
          {
            "項目": "対応",
            "VoxtMini": "macOS 15以降、Apple silicon"
          },
          {
            "項目": "料金",
            "VoxtMini": "無料"
          },
          {
            "項目": "音声入力の言語",
            "VoxtMini": "英語、中国語、日本語"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "VoxtMiniでできること",
        "content": [
          "**VoxtMiniは、話した内容を任意のアプリのカーソル位置に入力し、翻訳や書き換えもできます。** 文字起こしでは話している間にテキストがリアルタイムで表示され、言語モデルでフィラーや句読点を整えることもできます。",
          "翻訳は、話した内容や選択したテキストを英語、簡体字中国語、日本語に変換します。書き換えは、「もっと短く」「もっとフォーマルに」といった音声の指示で選択テキストを直したり、話した依頼から新しい文章を書いたりでき、回答カードでフォローアップの質問もできます。",
          "ほかに、アプリごと・Webサイトのグループごとにプロンプトと押すキーを設定するアプリ別設定、名前や専門用語の辞書、録音を任意で残せる履歴があります。既定では右Optionキーを軽く押すと文字起こしが始まります。"
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "モデルと制限",
        "content": [
          "**VoxtMiniは既定でローカルモデルを使い、機能ごとにリモートサービスを選べます。** プロジェクトの記載は次のとおりです。",
          "プロジェクトのhow-it-worksページには、Apple Speech、Apple Intelligence、Gemini Live、Responses APIはまだ実機のMacで確認していないこと、実験的と表示されたモデルはVoxtMiniで動かしていないことも書かれています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの記載",
          "制限"
        ],
        "rows": [
          {
            "項目": "ローカル音声認識",
            "プロジェクトの記載": "Qwen3-ASR、Whisper、Apple Speech",
            "制限": "Whisperは実験的でライブ表示なし"
          },
          {
            "項目": "ローカル言語処理",
            "プロジェクトの記載": "Qwen3.5、Hy-MT2、Apple Intelligence",
            "制限": "AppleのモデルはmacOS 26が必要"
          },
          {
            "項目": "リモートサービス",
            "プロジェクトの記載": "OpenAI、Anthropic、Gemini、DeepSeekなど",
            "制限": "選んだ先にデータが送られる"
          },
          {
            "項目": "ローカルサーバー",
            "プロジェクトの記載": "Ollama、LM Studio、Rapid-MLX、oMLX",
            "制限": "サーバーは自分で運用"
          },
          {
            "項目": "対応環境",
            "プロジェクトの記載": "Mac、Apple silicon、macOS 15以降",
            "制限": "Intel MacやWindows版は記載なし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトによると、音声とテキストは既定でMacの外に出ませんが、アプリはいくつかの用途でネットワークを使います。** 以下はREADME、how-it-worksページ、ActNowのプライバシーポリシーに基づく内容で、PromptQuorumは通信を検査していません。"
        ],
        "items": [
          "プロジェクトによると、認識、整形、翻訳、書き換えは既定でMac上で動き、リモートサービスには割り当てた機能のデータだけが送られます。",
          "VoxtMiniにはアカウント、独自サーバー、アナリティクスがないとされています。ActNowのプライバシーポリシーでは、同社のアプリは利用データ、クラッシュレポート、識別子を収集しないとされています。",
          "プロジェクトによると、モデルはHugging Faceまたはhf-mirror.comからダウンロードされ、アプリはactnow.devでアップデートとお知らせを確認します。",
          "プロジェクトによると、リモートサービスのAPIキーはmacOSのキーチェーンに保存されます。フィードバックは、送信したときだけactnow.devに送られます。",
          "ActNowのWebサイトからのダウンロードには無料アカウントが必要で、そのためにActNowが保持するアカウントとダウンロードのデータはプライバシーポリシーに記載されています。GitHubのリリースはGitHubで配布されています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMiniと代替ツール",
        "content": [
          "次の音声入力ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "VoxtMini",
            "選ぶ場面": "翻訳と書き換えもできるMac向け無料音声入力が欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "選ぶ場面": "Mac・Windows・Linuxで使える無料の音声入力が欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "選ぶ場面": "買い切りのMac向け音声入力アプリが欲しい",
            "料金": "買い切り"
          },
          {
            "ツール": "[VoiceTypr](/ja/power-local-llm/voicetypr-review)",
            "選ぶ場面": "MacとWindowsで使える買い切りの音声入力が欲しい",
            "料金": "買い切り"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "VoxtMiniは無料ですか？",
            "a": "はい。Webサイトによると、VoxtMiniは無料のオープンソースで、ライセンスはApache-2.0です。ActNowのWebサイトからのダウンロードには無料のActNowアカウントが必要です。"
          },
          {
            "q": "VoxtMiniはオフラインで使えますか？",
            "a": "ドキュメントによると、モデルをダウンロードした後は主要機能がオフラインで動きます。モデルのダウンロード、アップデート確認、選んだリモートサービスにはインターネット接続が必要です。"
          },
          {
            "q": "VoxtMiniはどの言語に対応していますか？",
            "a": "ドキュメントでは、音声入力は英語、中国語、日本語、翻訳先は英語、簡体字中国語、日本語と記載されています。画面表示は英語、簡体字中国語、日本語、スペイン語です。日本語の音声入力と日本語への翻訳に対応する一方、韓国語、ドイツ語、フランス語などは音声入力の対応言語として挙げられていません。"
          },
          {
            "q": "VoxtMiniにアナリティクスはありますか？",
            "a": "プロジェクトはアナリティクスもVoxtMini用サーバーもないとしており、ActNowのプライバシーポリシーも同社のアプリは利用データ、クラッシュレポート、識別子を収集しないとしています。PromptQuorumは通信を検査してこれを確認したわけではありません。"
          },
          {
            "q": "VoxtMiniはどのMacで動きますか？",
            "a": "Apple siliconとmacOS 15以降のMacです。Apple Intelligenceと新しいApple SpeechにはmacOS 26が必要です。プロジェクトは、推奨モデルにはメモリ16 GB、8 GBなら高速モデルを勧めています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "VoxtMiniは、Apple siliconのMacで、プロジェクトによると既定がローカルモデルの無料オープンソース音声入力が欲しく、音声で翻訳や書き換えもしたい方に向いています。",
          "注意点：バージョンは0.1.2で、Apple siliconのMacが必要です。ドキュメントで音声入力の言語として挙げられているのは英語、中国語、日本語で、プロジェクト自身のページにはAppleやリモート経由の一部がまだ実機で確認されていないとあります。プライバシーに関する記述はプロジェクト自身のもので、通信の検査では確認していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubリポジトリ](https://github.com/hehehai/VoxtMini) — READMEとApache-2.0ライセンス。",
          "[リリース](https://github.com/hehehai/VoxtMini/releases) — バージョン0.1.2。",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — モデル、動作環境、プライバシー。",
          "[変更履歴](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — リリースノート。",
          "[VoxtMiniのページ](https://actnow.dev/voxtmini) — 機能と料金。",
          "[ActNowのプライバシーポリシー](https://actnow.dev/legal/privacy) — データの流れ。",
          "[ActNowの利用規約](https://actnow.dev/legal/terms) — 運営者名。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-zh.webp",
    "title": "VoxtMini 评测：使用本地模型的 Mac 免费语音输入",
    "seoTitle": "VoxtMini 评测：Mac 本地语音输入，免费开源",
    "intro": "VoxtMini 是适用于 Apple 芯片 Mac 的免费语音输入应用。按下快捷键说话，文字就出现在光标处，还能翻译和改写。据项目介绍，默认使用本地模型，远程服务可选。本评测涵盖许可证、隐私限制和同类工具。",
    "metaDescription": "VoxtMini 是免费的 Mac 语音输入应用，默认使用 MLX 本地模型，源码为 Apache-2.0，远程服务可选。已核对来源，未做实机测试。",
    "twitterDescription": "VoxtMini 评测：默认本地模型的 Mac 免费语音输入，可翻译和改写，远程服务可选。已核对来源，未做实机测试。",
    "audience": "使用 Apple 芯片 Mac、想要既能翻译又能改写的免费语音输入，据项目介绍默认使用本地模型，并想知道哪些设置会把数据发送到远程服务的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "voxtmini 评测",
      "mac 免费语音输入",
      "mac apple 芯片 本地听写",
      "语音翻译 改写 mac",
      "开源听写 mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据其文档介绍，VoxtMini 是一款免费的 macOS 语音输入应用，默认运行本地模型，并把结果插入你正在使用的应用的光标处。** 它可以转录、翻译和改写，源码为 Apache-2.0，我们查阅的最新版本是 2026年12月25日发布的 0.1.2。本评测依据代码仓库和网站，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "VoxtMini 会把我的音频发到云端吗？",
        "answer": "据项目介绍，默认不会。文档称本地模型是默认选项，只有当你为某项功能选择了远程服务，该功能才会把音频或文字发送过去。在口述敏感内容之前，请先检查各项功能的模型设置。",
        "bullets": [
          "Apache-2.0 源码，免费使用；需要 Apple 芯片和 macOS 15 或更高版本。",
          "默认使用本地模型（MLX 上的 Qwen3-ASR、Whisper、Qwen3.5）；远程服务以及 Ollama、LM Studio 为可选。",
          "据项目介绍，没有账号、没有统计分析，也没有 VoxtMini 自己的服务器；从 actnow.dev 下载需要免费的 ActNow 账号。",
          "查阅的最新版本：0.1.2，2026年12月25日；最近一次提交为 2026年12月29日。"
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 VoxtMini",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "模型与限制",
        "anchor": "models-and-limits"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "据项目介绍，VoxtMini 是一款采用 Apache-2.0 的免费 Mac 应用，用于语音输入、翻译和改写，默认使用本地模型。"
          },
          {
            "type": "plain-terms",
            "text": "按下快捷键说话，文字会插入光标处。据项目介绍，远程服务可选，并按功能分别选择。"
          }
        ],
        "items": [
          "据项目介绍默认使用本地模型：语音用 Qwen3-ASR 和 Whisper，语言处理用 Qwen3.5 和 Hy-MT2，均运行在 MLX 上；macOS 26 上还有 Apple 的端侧模型。",
          "按功能选择的可选远程服务：OpenAI、Anthropic、Gemini、DeepSeek 等，或你 Mac 上的 Ollama 和 LM Studio。",
          "免费开源；需要 Apple 芯片 Mac 和 macOS 15 或更高版本。",
          "据文档，听写支持英语、中文和日语；可翻译成英语、中文或日语。",
          "查阅的最新版本：0.1.2，发布于 2026年12月25日；最近一次提交为 2026年12月29日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 VoxtMini",
        "content": [
          "**可以从 ActNow 网站或 GitHub 发布页下载 VoxtMini。** 网站下载需要免费的 ActNow 账号；项目称两处提供的都是经过公证的 Apple 芯片磁盘映像。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "项目": "下载",
            "链接": "[VoxtMini 下载页](https://actnow.dev/download/voxtmini)"
          },
          {
            "项目": "GitHub 发布页",
            "链接": "[VoxtMini 发布页](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "项目": "源码",
            "链接": "[GitHub 上的 VoxtMini](https://github.com/hehehai/VoxtMini)"
          },
          {
            "项目": "更新日志",
            "链接": "[VoxtMini 更新日志](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "项目": "隐私政策",
            "链接": "[ActNow 隐私政策](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "需要 Apple 芯片 Mac 和 macOS 15 或更高版本。项目列出的应用大小约 280 MB，推荐的两个模型共 5.8 GB；16 GB 内存比较从容，8 GB 内存请选快速模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "VoxtMini"
        ],
        "rows": [
          {
            "属性": "版本",
            "VoxtMini": "0.1.2"
          },
          {
            "属性": "发布日期",
            "VoxtMini": "2026年12月25日"
          },
          {
            "属性": "最近提交",
            "VoxtMini": "2026年12月29日"
          },
          {
            "属性": "许可证",
            "VoxtMini": "Apache-2.0"
          },
          {
            "属性": "平台",
            "VoxtMini": "macOS 15+，Apple 芯片"
          },
          {
            "属性": "价格",
            "VoxtMini": "免费"
          },
          {
            "属性": "听写语言",
            "VoxtMini": "英语、中文、日语"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "VoxtMini 的功能",
        "content": [
          "**VoxtMini 把你说的话输入到任意应用的光标处，还能翻译和改写。** 转录会在你说话时实时显示文字，并可用语言模型去掉口头语、补上标点。",
          "翻译可以把你说的话或选中的文字译成英语、简体中文或日语。改写可以根据“更短一点”“更正式一点”这样的语音指令修改选中的文字，或根据语音请求撰写新内容，并在答案卡片里继续追问。",
          "其他功能包括应用增强（为每组应用或网站设置提示词和按键）、用于人名和术语的词典，以及可选保存录音的历史记录。默认轻按右 Option 键开始转录。"
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "模型与限制",
        "content": [
          "**VoxtMini 默认运行本地模型，并允许你为每项功能选择远程服务。** 项目的说明如下。",
          "项目的 how-it-works 页面还说，Apple 语音识别、Apple 智能、Gemini Live 和 Responses API 尚未在真机上验证，标为实验性的模型也尚未用 VoxtMini 运行过。"
        ],
        "columns": [
          "项目",
          "项目的说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "本地语音识别",
            "项目的说明": "Qwen3-ASR、Whisper、Apple 语音识别",
            "限制": "Whisper 为实验性，无实时文字"
          },
          {
            "项目": "本地语言模型",
            "项目的说明": "Qwen3.5、Hy-MT2、Apple 智能",
            "限制": "Apple 的模型需要 macOS 26"
          },
          {
            "项目": "远程服务",
            "项目的说明": "OpenAI、Anthropic、Gemini、DeepSeek 等",
            "限制": "数据会发到你选的服务"
          },
          {
            "项目": "本地服务器",
            "项目的说明": "Ollama、LM Studio、Rapid-MLX、oMLX",
            "限制": "服务器需自行运行"
          },
          {
            "项目": "平台",
            "项目的说明": "Mac，Apple 芯片，macOS 15+",
            "限制": "未列出 Intel Mac 和 Windows 版"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，音频和文字默认留在你的 Mac 上，但应用仍会因几件事联网。** 以下内容来自 README、how-it-works 页面和 ActNow 隐私政策；PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "项目称，识别、整理、翻译和改写默认都在 Mac 上完成，远程服务只会收到你分配给它的那项功能的数据。",
          "项目称 VoxtMini 没有账号、没有自己的服务器、没有统计分析；ActNow 隐私政策称其应用不收集使用数据、崩溃报告或标识符。",
          "据项目介绍，模型从 Hugging Face 或 hf-mirror.com 下载，应用会到 actnow.dev 检查更新和公告。",
          "据项目介绍，远程服务的 API 密钥保存在 macOS 钥匙串中。反馈只有在你提交时才会发送到 actnow.dev。",
          "从 ActNow 网站下载需要免费账号，隐私政策列出了 ActNow 为此保存的账号和下载数据；GitHub 发布页的文件由 GitHub 托管。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini 与替代工具",
        "content": [
          "以下听写工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "VoxtMini",
            "适合选它的情况": "想要能翻译和改写的 Mac 免费语音输入",
            "价格": "免费"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合选它的情况": "想要 Mac、Windows 或 Linux 上的免费听写",
            "价格": "免费"
          },
          {
            "工具": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "适合选它的情况": "想要一次性买断的 Mac 听写应用",
            "价格": "一次性买断"
          },
          {
            "工具": "[VoiceTypr](/zh/power-local-llm/voicetypr-review)",
            "适合选它的情况": "想要 Mac 和 Windows 上一次性买断的听写",
            "价格": "一次性买断"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "VoxtMini 免费吗？",
            "a": "免费。据网站介绍，VoxtMini 免费开源，许可证为 Apache-2.0。从 ActNow 网站下载需要免费的 ActNow 账号。"
          },
          {
            "q": "VoxtMini 能离线使用吗？",
            "a": "据文档，模型下载完成后，核心功能可以离线使用。模型下载、更新检查以及你选用的任何远程服务都需要联网。"
          },
          {
            "q": "VoxtMini 支持哪些语言？",
            "a": "文档中听写支持英语、中文和日语，翻译目标为英语、简体中文或日语。界面语言为英语、简体中文、日语和西班牙语。韩语、德语、法语等其他语言没有被列为听写语言。"
          },
          {
            "q": "VoxtMini 有统计分析吗？",
            "a": "项目称没有统计分析，也没有 VoxtMini 服务器；ActNow 隐私政策称其应用不收集使用数据、崩溃报告或标识符。PromptQuorum 没有通过检查网络流量来验证这一点。"
          },
          {
            "q": "VoxtMini 能在哪些 Mac 上运行？",
            "a": "需要 Apple 芯片和 macOS 15 或更高版本的 Mac；Apple 智能和较新的 Apple 语音识别需要 macOS 26。项目建议推荐模型配 16 GB 内存，8 GB 内存请用快速模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "VoxtMini 适合使用 Apple 芯片 Mac、想要免费开源语音输入的用户，据项目介绍默认使用本地模型，并且可以用语音翻译和改写。",
          "需要注意：它是 0.1.2 版本，需要 Apple 芯片 Mac；文档中列出的听写语言是英语、中文和日语；项目自己的页面还把 Apple 和远程服务的部分路径列为尚未在真机上验证。其隐私说明来自项目自身，我们没有通过检查流量来验证。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 仓库](https://github.com/hehehai/VoxtMini) — README 和 Apache-2.0 许可证。",
          "[发布页](https://github.com/hehehai/VoxtMini/releases) — 0.1.2 版本。",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — 模型、系统要求、隐私。",
          "[更新日志](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — 版本说明。",
          "[VoxtMini 页面](https://actnow.dev/voxtmini) — 功能和价格。",
          "[ActNow 隐私政策](https://actnow.dev/legal/privacy) — 数据流向。",
          "[ActNow 服务条款](https://actnow.dev/legal/terms) — 运营方名称。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-pt.webp",
    "title": "Análise do VoxtMini: entrada de voz grátis para Mac com modelos locais",
    "seoTitle": "Análise do VoxtMini: entrada de voz local para Mac",
    "intro": "O VoxtMini é um app gratuito de entrada de voz para Macs com Apple silicon. Você aperta um atalho, fala e o texto aparece no cursor; ele também pode traduzir e reescrever. Segundo o projeto, os modelos locais são o padrão e os serviços remotos são opcionais. Esta análise cobre licença, limites de privacidade e alternativas.",
    "metaDescription": "O VoxtMini é um app gratuito de entrada de voz para Mac com modelos MLX locais, código Apache-2.0 e serviços remotos opcionais. Fontes verificadas.",
    "twitterDescription": "Análise do VoxtMini: entrada de voz gratuita para Mac com modelos locais, traduzir e reescrever, serviços remotos opcionais. Sem teste prático.",
    "audience": "Usuários de Mac com Apple silicon que querem entrada de voz gratuita que também traduza e reescreva, com modelos locais como padrão segundo o projeto, e que querem saber quais configurações enviam dados a um serviço remoto.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "análise voxtmini",
      "entrada de voz grátis mac",
      "ditado local mac apple silicon",
      "traduzir reescrever por voz mac",
      "ditado código aberto mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O VoxtMini é um app gratuito de entrada de voz para macOS que, segundo a documentação, usa modelos locais por padrão e insere o resultado no cursor do app que você está usando.** Ele pode transcrever, traduzir e reescrever, o código é Apache-2.0 e a última versão lida é a 0.1.2, de 25 de dezembro de 2026. Esta análise se baseia no repositório e nos sites, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O VoxtMini envia meu áudio para a nuvem?",
        "answer": "Por padrão não, segundo o projeto. A documentação diz que os modelos locais são o padrão e que um recurso só envia áudio ou texto a um serviço remoto se você escolher um para ele. Confira a configuração de modelo de cada recurso antes de ditar texto sensível.",
        "bullets": [
          "Código Apache-2.0 e uso gratuito; Apple silicon e macOS 15 ou posterior.",
          "Modelos locais por padrão (Qwen3-ASR, Whisper, Qwen3.5 em MLX); serviços remotos e Ollama ou LM Studio são opcionais.",
          "Segundo o projeto, não há conta, análise de uso nem servidor do VoxtMini; baixar em actnow.dev exige uma conta ActNow gratuita.",
          "Última versão lida: 0.1.2, 25 de dezembro de 2026; último commit 29 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o VoxtMini",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "Modelos e limites",
        "anchor": "models-and-limits"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Segundo o projeto, o VoxtMini é um app gratuito para Mac com licença Apache-2.0 para entrada de voz, tradução e reescrita que usa modelos locais por padrão."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta um atalho, fala e o texto é inserido no cursor. Segundo o projeto, os serviços remotos são opcionais e escolhidos por recurso."
          }
        ],
        "items": [
          "Modelos locais por padrão, segundo o projeto: Qwen3-ASR e Whisper para voz, Qwen3.5 e Hy-MT2 para texto, em MLX; os modelos no dispositivo da Apple no macOS 26.",
          "Serviços remotos opcionais por recurso: OpenAI, Anthropic, Gemini, DeepSeek e outros, ou Ollama e LM Studio no seu Mac.",
          "Gratuito e de código aberto; exige um Mac com Apple silicon e macOS 15 ou posterior.",
          "Ditado em inglês, chinês e japonês segundo a documentação; tradução para inglês, chinês ou japonês.",
          "Última versão lida: 0.1.2, publicada em 25 de dezembro de 2026; último commit 29 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o VoxtMini",
        "content": [
          "**Baixe o VoxtMini no site da ActNow ou na versão do GitHub.** O download pelo site exige uma conta ActNow gratuita; o projeto descreve os dois downloads como imagens de disco notarizadas para Apple silicon."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "Item": "Download",
            "Link": "[Download do VoxtMini](https://actnow.dev/download/voxtmini)"
          },
          {
            "Item": "Versões no GitHub",
            "Link": "[Versões do VoxtMini](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[VoxtMini no GitHub](https://github.com/hehehai/VoxtMini)"
          },
          {
            "Item": "Registro de alterações",
            "Link": "[Changelog do VoxtMini](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade da ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "Exige um Mac com Apple silicon e macOS 15 ou posterior. O projeto indica cerca de 280 MB para o app e 5,8 GB para o par de modelos recomendado; 16 GB de memória são confortáveis e os modelos rápidos servem para 8 GB."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "VoxtMini"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "VoxtMini": "0.1.2"
          },
          {
            "Atributo": "Publicada em",
            "VoxtMini": "25 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit",
            "VoxtMini": "29 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "VoxtMini": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "VoxtMini": "macOS 15+, Apple silicon"
          },
          {
            "Atributo": "Preço",
            "VoxtMini": "Grátis"
          },
          {
            "Atributo": "Idiomas de ditado",
            "VoxtMini": "Inglês, chinês, japonês"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "O que o VoxtMini faz",
        "content": [
          "**O VoxtMini escreve o que você diz no cursor de qualquer app e também pode traduzir e reescrever.** Transcrever mostra o texto ao vivo enquanto você fala e pode limpar vícios de fala e pontuação com um modelo de linguagem.",
          "Traduzir converte o que você diz, ou o texto selecionado, para inglês, chinês simplificado ou japonês. Reescrever altera o texto selecionado a partir de uma instrução falada como “mais curto” ou “mais formal”, ou escreve um texto novo a partir de um pedido falado, com perguntas de acompanhamento em um cartão de resposta.",
          "Outros recursos são o aprimoramento por app (um prompt e uma tecla pressionada por grupo de apps ou sites), um dicionário para nomes e jargões e um histórico com gravações opcionais. Por padrão, tocar a tecla Option direita inicia Transcrever."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "Modelos e limites",
        "content": [
          "**O VoxtMini usa modelos locais por padrão e deixa você escolher um serviço remoto para cada recurso.** O projeto documenta o seguinte.",
          "A página “How VoxtMini works” do projeto também diz que Apple Speech, Apple Intelligence, Gemini Live e a Responses API ainda não tinham sido verificados em um Mac real, e que os modelos marcados como experimentais não tinham sido executados com o VoxtMini."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Voz local",
            "Segundo o projeto": "Qwen3-ASR, Whisper, Apple Speech",
            "Limite": "Whisper: experimental, sem texto ao vivo"
          },
          {
            "Item": "Linguagem local",
            "Segundo o projeto": "Qwen3.5, Hy-MT2, Apple Intelligence",
            "Limite": "Os modelos da Apple exigem macOS 26"
          },
          {
            "Item": "Serviços remotos",
            "Segundo o projeto": "OpenAI, Anthropic, Gemini, DeepSeek, outros",
            "Limite": "Os dados vão ao serviço escolhido"
          },
          {
            "Item": "Servidores locais",
            "Segundo o projeto": "Ollama, LM Studio, Rapid-MLX, oMLX",
            "Limite": "Você mesmo mantém o servidor"
          },
          {
            "Item": "Plataforma",
            "Segundo o projeto": "Mac, Apple silicon, macOS 15+",
            "Limite": "Sem Mac Intel nem versão para Windows"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, áudio e texto ficam no seu Mac por padrão, e o app ainda usa a rede para algumas coisas.** Os pontos abaixo vêm do README, da página “How VoxtMini works” e da política de privacidade da ActNow; a PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O projeto diz que o reconhecimento, a limpeza, a tradução e a reescrita rodam por padrão no Mac, e que um serviço remoto só recebe dados do recurso que você atribui a ele.",
          "Diz que o VoxtMini não tem conta, servidor próprio nem análise de uso; segundo a política de privacidade da ActNow, os apps não coletam dados de uso, relatórios de falhas nem identificadores.",
          "Segundo o projeto, os modelos são baixados do Hugging Face ou de hf-mirror.com, e o app consulta actnow.dev para atualizações e avisos.",
          "Segundo o projeto, as chaves de API dos serviços remotos ficam no Chaveiro do macOS. O feedback só vai para actnow.dev quando você o envia.",
          "Baixar pelo site da ActNow exige uma conta gratuita, e a política de privacidade lista os dados de conta e de download que a ActNow guarda por isso; a versão do GitHub fica hospedada no GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini vs. alternativas",
        "content": [
          "Estas ferramentas de ditado também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "VoxtMini",
            "Escolha se": "Você quer entrada de voz grátis no Mac com traduzir e reescrever",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha se": "Você quer ditado grátis no Mac, Windows ou Linux",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Escolha se": "Você quer um app de ditado para Mac com preço único",
            "Preço": "Preço único"
          },
          {
            "Ferramenta": "[VoiceTypr](/pt/power-local-llm/voicetypr-review)",
            "Escolha se": "Você quer ditado no Mac e Windows com preço único",
            "Preço": "Preço único"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O VoxtMini é grátis?",
            "a": "Sim, segundo o site: o VoxtMini é gratuito e de código aberto sob a licença Apache-2.0. Baixar pelo site da ActNow exige uma conta ActNow gratuita."
          },
          {
            "q": "O VoxtMini funciona offline?",
            "a": "Segundo a documentação, os recursos principais funcionam offline depois que os modelos são baixados. Downloads de modelos, verificações de atualização e qualquer serviço remoto escolhido por você precisam de internet."
          },
          {
            "q": "Quais idiomas o VoxtMini suporta?",
            "a": "A documentação cita inglês, chinês e japonês para o ditado, e tradução para inglês, chinês simplificado ou japonês. A interface está em inglês, chinês simplificado, japonês e espanhol. Coreano, alemão, francês e outros idiomas não são citados para o ditado."
          },
          {
            "q": "O VoxtMini tem análise de uso?",
            "a": "O projeto diz que não há análise de uso nem servidor do VoxtMini, e a política de privacidade da ActNow diz que os apps não coletam dados de uso, relatórios de falhas nem identificadores. A PromptQuorum não verificou isso inspecionando o tráfego de rede."
          },
          {
            "q": "Em quais Macs o VoxtMini roda?",
            "a": "Em Macs com Apple silicon e macOS 15 ou posterior; Apple Intelligence e o Apple Speech mais novo exigem macOS 26. O projeto sugere 16 GB de memória para os modelos recomendados e os modelos rápidos para 8 GB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O VoxtMini serve a usuários de Mac com Apple silicon que querem entrada de voz gratuita e de código aberto com modelos locais por padrão, segundo o projeto, e a opção de traduzir e reescrever por voz.",
          "As ressalvas: é uma versão 0.1.2, exige um Mac com Apple silicon, os idiomas de ditado citados na documentação são inglês, chinês e japonês, e a própria página do projeto lista alguns caminhos da Apple e remotos como ainda não verificados em um Mac real. As declarações de privacidade são do próprio projeto e não foram verificadas por inspeção do tráfego."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório no GitHub](https://github.com/hehehai/VoxtMini) — README e licença Apache-2.0.",
          "[Releases](https://github.com/hehehai/VoxtMini/releases) — versão 0.1.2.",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — modelos, requisitos, privacidade.",
          "[Changelog](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — notas de versão.",
          "[Página do VoxtMini](https://actnow.dev/voxtmini) — recursos e preço.",
          "[Política de privacidade da ActNow](https://actnow.dev/legal/privacy) — fluxos de dados.",
          "[Termos da ActNow](https://actnow.dev/legal/terms) — nome do operador."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-ar.webp",
    "title": "مراجعة VoxtMini: إدخال صوتي مجاني لماك بنماذج محلية",
    "seoTitle": "مراجعة VoxtMini: إدخال صوتي محلي مجاني لنظام ماك",
    "intro": "VoxtMini تطبيق مجاني للإدخال الصوتي على أجهزة ماك بمعالج أبل سيليكون. تضغط اختصارًا وتتحدث فيظهر النص عند المؤشر، ويمكنه أيضًا الترجمة وإعادة الصياغة. بحسب المشروع تُستخدم النماذج المحلية افتراضيًا والخدمات البعيدة اختيارية. تغطي هذه المراجعة الترخيص وحدود الخصوصية والبدائل.",
    "metaDescription": "VoxtMini تطبيق مجاني للإدخال الصوتي على ماك بنماذج MLX محلية أولًا وشيفرة Apache-2.0 وخدمات بعيدة اختيارية. تم التحقق من المصادر دون اختبار عملي.",
    "twitterDescription": "مراجعة VoxtMini: إدخال صوتي مجاني لماك بنماذج محلية أولًا مع الترجمة وإعادة الصياغة وخدمات بعيدة اختيارية. دون اختبار عملي.",
    "audience": "مستخدمو ماك بمعالج أبل سيليكون الراغبون في إدخال صوتي مجاني يترجم ويعيد الصياغة أيضًا، بنماذج محلية افتراضيًا بحسب المشروع، والراغبون في معرفة الإعدادات التي ترسل البيانات إلى خدمة بعيدة.",
    "readTime": "قراءة 6 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "مراجعة voxtmini",
      "إدخال صوتي مجاني ماك",
      "إملاء محلي ماك أبل سيليكون",
      "ترجمة وإعادة صياغة بالصوت ماك",
      "إملاء مفتوح المصدر mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoxtMini تطبيق مجاني للإدخال الصوتي على macOS يشغّل، بحسب وثائقه، نماذج محلية افتراضيًا ويدرج النتيجة عند مؤشر التطبيق الذي تستخدمه.** يمكنه التفريغ والترجمة وإعادة الصياغة، وشيفرته بترخيص Apache-2.0، وآخر إصدار اطلعنا عليه هو 0.1.2 بتاريخ 25 ديسمبر 2026. تعتمد هذه المراجعة على المستودع والموقعين، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل VoxtMini صوتي إلى السحابة؟",
        "answer": "ليس افتراضيًا بحسب المشروع. تقول وثائقه إن النماذج المحلية هي الافتراضية وإن الميزة لا ترسل الصوت أو النص إلى خدمة بعيدة إلا إذا اخترت لها واحدة. راجع إعداد النموذج لكل ميزة قبل أن تملي نصًا حساسًا.",
        "bullets": [
          "شيفرة Apache-2.0 واستخدام مجاني؛ يتطلب أبل سيليكون وmacOS 15 أو أحدث.",
          "نماذج محلية افتراضيًا (Qwen3-ASR وWhisper وQwen3.5 على MLX)؛ والخدمات البعيدة وOllama وLM Studio اختيارية.",
          "يقول المشروع إنه لا حساب ولا تحليلات ولا خادم خاصًا بـ VoxtMini؛ والتنزيل من actnow.dev يتطلب حساب ActNow مجانيًا.",
          "آخر إصدار اطلعنا عليه: 0.1.2، 25 ديسمبر 2026؛ وآخر إيداع في 29 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على VoxtMini",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "النماذج والحدود",
        "anchor": "models-and-limits"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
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
            "text": "بحسب المشروع، VoxtMini تطبيق مجاني لماك بترخيص Apache-2.0 للإدخال الصوتي والترجمة وإعادة الصياغة ويستخدم نماذج محلية افتراضيًا."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتحدث فيُدرَج النص عند المؤشر. وبحسب المشروع فإن الخدمات البعيدة اختيارية وتُختار لكل ميزة على حدة."
          }
        ],
        "items": [
          "نماذج محلية افتراضيًا بحسب المشروع: Qwen3-ASR وWhisper للكلام وQwen3.5 وHy-MT2 للنصوص على MLX؛ ونماذج أبل على الجهاز في macOS 26.",
          "خدمات بعيدة اختيارية لكل ميزة: OpenAI وAnthropic وGemini وDeepSeek وغيرها، أو Ollama وLM Studio على جهاز ماك لديك.",
          "مجاني ومفتوح المصدر؛ يتطلب ماك بمعالج أبل سيليكون وmacOS 15 أو أحدث.",
          "الإملاء بالإنجليزية والصينية واليابانية بحسب الوثائق؛ والترجمة إلى الإنجليزية أو الصينية أو اليابانية.",
          "آخر إصدار اطلعنا عليه: 0.1.2، نُشر في 25 ديسمبر 2026؛ وآخر إيداع في 29 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "احصل على VoxtMini",
        "content": [
          "**نزّل VoxtMini من موقع ActNow أو من إصدار GitHub.** التنزيل من الموقع يتطلب حساب ActNow مجانيًا؛ ويصف المشروع كلا التنزيلين بأنه صورة قرص موثّقة لأبل سيليكون."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[تنزيل VoxtMini](https://actnow.dev/download/voxtmini)"
          },
          {
            "البند": "إصدارات GitHub",
            "الرابط": "[إصدارات VoxtMini](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[VoxtMini على GitHub](https://github.com/hehehai/VoxtMini)"
          },
          {
            "البند": "سجل التغييرات",
            "الرابط": "[سجل تغييرات VoxtMini](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية ActNow](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "يتطلب ماك بمعالج أبل سيليكون وmacOS 15 أو أحدث. يذكر المشروع نحو 280 ميغابايت للتطبيق و5.8 غيغابايت للنموذجين الموصى بهما؛ وذاكرة 16 غيغابايت مريحة، وللذاكرة 8 غيغابايت تُختار النماذج السريعة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "VoxtMini"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "VoxtMini": "0.1.2"
          },
          {
            "البند": "تاريخ النشر",
            "VoxtMini": "25 ديسمبر 2026"
          },
          {
            "البند": "آخر إيداع",
            "VoxtMini": "29 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "VoxtMini": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "VoxtMini": "macOS 15+ وأبل سيليكون"
          },
          {
            "البند": "السعر",
            "VoxtMini": "مجاني"
          },
          {
            "البند": "لغات الإملاء",
            "VoxtMini": "الإنجليزية والصينية واليابانية"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "ما يفعله VoxtMini",
        "content": [
          "**يكتب VoxtMini ما تقوله عند المؤشر في أي تطبيق، ويمكنه أيضًا الترجمة وإعادة الصياغة.** يعرض التفريغ النص مباشرة أثناء حديثك ويمكنه تنظيف حشو الكلام وإضافة علامات الترقيم بنموذج لغوي.",
          "تحوّل الترجمة ما تقوله أو النص المحدد إلى الإنجليزية أو الصينية المبسطة أو اليابانية. وتعدّل إعادة الصياغة النص المحدد بتعليمة منطوقة مثل «أقصر» أو «أكثر رسمية»، أو تكتب نصًا جديدًا من طلب منطوق، مع أسئلة متابعة في بطاقة الإجابة.",
          "ومن الميزات الأخرى تحسين التطبيقات (موجّه وضغطة مفتاح لكل مجموعة تطبيقات أو مواقع)، وقاموس للأسماء والمصطلحات، وسجل مع تسجيلات اختيارية. وافتراضيًا تبدأ النقرة الخفيفة على مفتاح Option الأيمن التفريغ."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "النماذج والحدود",
        "content": [
          "**يشغّل VoxtMini نماذج محلية افتراضيًا ويتيح لك اختيار خدمة بعيدة لكل ميزة.** يوثّق المشروع ما يلي.",
          "وتقول صفحة how-it-works الخاصة بالمشروع أيضًا إن Apple Speech وApple Intelligence وGemini Live وواجهة Responses API لم تُفحص بعد على جهاز ماك حقيقي، وإن النماذج الموسومة بأنها تجريبية لم تُشغَّل مع VoxtMini."
        ],
        "columns": [
          "البند",
          "بحسب المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "الكلام المحلي",
            "بحسب المشروع": "Qwen3-ASR وWhisper وApple Speech",
            "الحد": "Whisper تجريبي دون نص مباشر"
          },
          {
            "البند": "اللغة المحلية",
            "بحسب المشروع": "Qwen3.5 وHy-MT2 وApple Intelligence",
            "الحد": "نماذج أبل تتطلب macOS 26"
          },
          {
            "البند": "خدمات بعيدة",
            "بحسب المشروع": "OpenAI وAnthropic وGemini وDeepSeek وغيرها",
            "الحد": "تذهب البيانات إلى الخدمة المختارة"
          },
          {
            "البند": "خوادم محلية",
            "بحسب المشروع": "Ollama وLM Studio وRapid-MLX وoMLX",
            "الحد": "تشغّل الخادم بنفسك"
          },
          {
            "البند": "المنصة",
            "بحسب المشروع": "ماك وأبل سيليكون وmacOS 15+",
            "الحد": "لا إصدار لماك إنتل أو ويندوز"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المشروع يبقى الصوت والنص افتراضيًا على جهاز ماك لديك، ومع ذلك يستخدم التطبيق الشبكة في أمور قليلة.** النقاط التالية مأخوذة من ملف README وصفحة how-it-works وسياسة خصوصية ActNow؛ ولم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يقول المشروع إن التعرّف والتنظيف والترجمة وإعادة الصياغة تعمل افتراضيًا على الماك، وإن الخدمة البعيدة لا تتلقى إلا بيانات الميزة التي تسندها إليها.",
          "ويقول إنه لا حساب في VoxtMini ولا خادم خاصًا به ولا تحليلات؛ وتقول سياسة خصوصية ActNow إن تطبيقاتها لا تجمع بيانات الاستخدام ولا تقارير الأعطال ولا المعرّفات.",
          "بحسب المشروع تُنزَّل النماذج من Hugging Face أو hf-mirror.com، ويتحقق التطبيق من actnow.dev بحثًا عن التحديثات والإعلانات.",
          "بحسب المشروع تُحفظ مفاتيح API للخدمات البعيدة في سلسلة مفاتيح macOS. ولا تُرسل الملاحظات إلى actnow.dev إلا عندما تقدّمها.",
          "التنزيل من موقع ActNow يتطلب حسابًا مجانيًا، وتسرد سياسة الخصوصية بيانات الحساب والتنزيل التي تحتفظ بها ActNow لذلك؛ أما إصدار GitHub فيُستضاف على GitHub."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini مقابل البدائل",
        "content": [
          "أدوات الإملاء التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "VoxtMini",
            "اخترها إذا": "تريد إدخالًا صوتيًا مجانيًا لماك مع الترجمة وإعادة الصياغة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها إذا": "تريد إملاءً مجانيًا على ماك أو ويندوز أو لينكس",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "اخترها إذا": "تريد تطبيق إملاء لماك بسعر لمرة واحدة",
            "السعر": "سعر لمرة واحدة"
          },
          {
            "الأداة": "[VoiceTypr](/ar/power-local-llm/voicetypr-review)",
            "اخترها إذا": "تريد إملاءً على ماك وويندوز بسعر لمرة واحدة",
            "السعر": "سعر لمرة واحدة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل VoxtMini مجاني؟",
            "a": "نعم بحسب الموقع: VoxtMini مجاني ومفتوح المصدر بترخيص Apache-2.0. والتنزيل من موقع ActNow يتطلب حساب ActNow مجانيًا."
          },
          {
            "q": "هل يعمل VoxtMini دون اتصال؟",
            "a": "بحسب الوثائق تعمل الميزات الأساسية دون اتصال بعد تنزيل النماذج. أما تنزيل النماذج وفحص التحديثات وأي خدمة بعيدة تختارها فتحتاج إلى الإنترنت."
          },
          {
            "q": "ما اللغات التي يدعمها VoxtMini؟",
            "a": "تذكر الوثائق الإنجليزية والصينية واليابانية للإملاء، والترجمة إلى الإنجليزية أو الصينية المبسطة أو اليابانية. وواجهة التطبيق بالإنجليزية والصينية المبسطة واليابانية والإسبانية. أما العربية والكورية والألمانية والفرنسية وغيرها فلا تُذكر لغات للإملاء."
          },
          {
            "q": "هل في VoxtMini تحليلات؟",
            "a": "يقول المشروع إنه لا تحليلات فيه ولا خادم خاصًا بـ VoxtMini، وتقول سياسة خصوصية ActNow إن تطبيقاتها لا تجمع بيانات الاستخدام ولا تقارير الأعطال ولا المعرّفات. ولم تتحقق PromptQuorum من ذلك بفحص حركة الشبكة."
          },
          {
            "q": "على أي أجهزة ماك يعمل VoxtMini؟",
            "a": "على أجهزة ماك بمعالج أبل سيليكون وmacOS 15 أو أحدث؛ ويتطلب Apple Intelligence وApple Speech الأحدث نظام macOS 26. ويقترح المشروع ذاكرة 16 غيغابايت للنماذج الموصى بها والنماذج السريعة للذاكرة 8 غيغابايت."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب VoxtMini مستخدمي ماك بمعالج أبل سيليكون الراغبين في إدخال صوتي مجاني ومفتوح المصدر بنماذج محلية افتراضيًا بحسب المشروع، مع إمكانية الترجمة وإعادة الصياغة بالصوت.",
          "التحفظات: هو إصدار 0.1.2، ويتطلب ماك بمعالج أبل سيليكون، ولغات الإملاء المذكورة في الوثائق هي الإنجليزية والصينية واليابانية، وتدرج صفحة المشروع نفسه بعض مسارات أبل والخدمات البعيدة على أنها لم تُفحص بعد على ماك حقيقي. وتصريحات الخصوصية صادرة عن المشروع نفسه ولم يُتحقق منها بفحص حركة الشبكة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع GitHub](https://github.com/hehehai/VoxtMini) — README وترخيص Apache-2.0.",
          "[الإصدارات](https://github.com/hehehai/VoxtMini/releases) — الإصدار 0.1.2.",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — النماذج والمتطلبات والخصوصية.",
          "[سجل التغييرات](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — ملاحظات الإصدار.",
          "[صفحة VoxtMini](https://actnow.dev/voxtmini) — الميزات والسعر.",
          "[سياسة خصوصية ActNow](https://actnow.dev/legal/privacy) — تدفقات البيانات.",
          "[شروط ActNow](https://actnow.dev/legal/terms) — اسم المشغّل."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[نماذج LLM المحلية للصوت والصوتيات: مقارنة](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/voxtmini-review-hero-ko.webp",
    "title": "VoxtMini 리뷰: 로컬 모델을 쓰는 Mac용 무료 음성 입력",
    "seoTitle": "VoxtMini 리뷰: Mac용 로컬 음성 입력, 무료 오픈소스",
    "intro": "VoxtMini는 Apple 실리콘 Mac용 무료 음성 입력 앱입니다. 단축키를 누르고 말하면 커서 위치에 텍스트가 들어가며 번역과 다시 쓰기도 할 수 있습니다. 프로젝트에 따르면 기본값은 로컬 모델이고 원격 서비스는 선택입니다. 이 리뷰는 라이선스, 개인정보 한계, 대안을 다룹니다.",
    "metaDescription": "VoxtMini는 로컬 우선 MLX 모델과 Apache-2.0 소스를 갖춘 Mac용 무료 음성 입력 앱이며 원격 서비스는 선택입니다. 출처 확인, 직접 테스트 없음.",
    "twitterDescription": "VoxtMini 리뷰: 로컬 우선 모델의 Mac용 무료 음성 입력, 번역·다시 쓰기, 원격 서비스는 선택. 출처 확인, 직접 테스트 없음.",
    "audience": "번역과 다시 쓰기도 되는 무료 음성 입력을 찾는 Apple 실리콘 Mac 사용자로, 프로젝트에 따르면 기본값이 로컬 모델이며 어떤 설정이 원격 서비스로 데이터를 보내는지 알고 싶은 분을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "voxtmini review",
    "targetKeywords": [
      "voxtmini 리뷰",
      "mac 무료 음성 입력",
      "mac apple 실리콘 로컬 받아쓰기",
      "음성 번역 다시 쓰기 mac",
      "오픈소스 받아쓰기 mlx"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VoxtMini는 문서에 따르면 기본으로 로컬 모델을 쓰고 결과를 사용 중인 앱의 커서 위치에 넣어 주는 macOS용 무료 음성 입력 앱입니다.** 받아쓰기, 번역, 다시 쓰기를 할 수 있고 소스는 Apache-2.0이며, 확인한 최신 릴리스는 2026년 12월 25일에 공개된 0.1.2입니다. 이 리뷰는 저장소와 웹사이트를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "VoxtMini는 내 음성을 클라우드로 보내나요?",
        "answer": "프로젝트에 따르면 기본값으로는 보내지 않습니다. 문서에는 로컬 모델이 기본이며, 기능마다 원격 서비스를 직접 고른 경우에만 음성이나 텍스트가 그 서비스로 전송된다고 되어 있습니다. 민감한 내용을 말하기 전에 각 기능의 모델 설정을 확인하세요.",
        "bullets": [
          "Apache-2.0 소스, 무료 사용. Apple 실리콘과 macOS 15 이상이 필요합니다.",
          "기본은 로컬 모델(MLX의 Qwen3-ASR, Whisper, Qwen3.5)이며 원격 서비스와 Ollama, LM Studio는 선택입니다.",
          "프로젝트에 따르면 계정, 분석 도구, VoxtMini 전용 서버가 없습니다. actnow.dev에서 내려받으려면 무료 ActNow 계정이 필요합니다.",
          "확인한 최신 릴리스: 0.1.2(2026년 12월 25일), 마지막 커밋은 2026년 12월 29일입니다."
        ],
        "updatedDate": "2026-12-29"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "VoxtMini 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능 소개",
        "anchor": "what-is-voxtmini"
      },
      {
        "label": "모델과 한계",
        "anchor": "models-and-limits"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "프로젝트에 따르면 VoxtMini는 기본으로 로컬 모델을 쓰는, 음성 입력·번역·다시 쓰기용 Apache-2.0 무료 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 말하면 커서 위치에 텍스트가 들어갑니다. 프로젝트에 따르면 원격 서비스는 선택이며 기능별로 고릅니다."
          }
        ],
        "items": [
          "프로젝트에 따르면 기본은 로컬 모델입니다. 음성은 Qwen3-ASR과 Whisper, 언어 처리는 Qwen3.5와 Hy-MT2이며 모두 MLX에서 실행됩니다. macOS 26에서는 Apple의 온디바이스 모델도 쓸 수 있습니다.",
          "기능별로 고르는 선택형 원격 서비스: OpenAI, Anthropic, Gemini, DeepSeek 등, 또는 Mac의 Ollama와 LM Studio.",
          "무료 오픈소스이며 Apple 실리콘 Mac과 macOS 15 이상이 필요합니다.",
          "문서에 따르면 받아쓰기는 영어, 중국어, 일본어를 지원하고 번역 대상은 영어, 중국어, 일본어입니다.",
          "확인한 최신 릴리스: 0.1.2(2026년 12월 25일 공개), 마지막 커밋은 2026년 12월 29일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VoxtMini 받기",
        "content": [
          "**VoxtMini는 ActNow 웹사이트 또는 GitHub 릴리스에서 내려받을 수 있습니다.** 웹사이트 다운로드에는 무료 ActNow 계정이 필요하며, 프로젝트는 두 다운로드 모두 Apple 실리콘용 공증된 디스크 이미지라고 설명합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[actnow.dev/voxtmini](https://actnow.dev/voxtmini)"
          },
          {
            "항목": "다운로드",
            "링크": "[VoxtMini 다운로드](https://actnow.dev/download/voxtmini)"
          },
          {
            "항목": "GitHub 릴리스",
            "링크": "[VoxtMini 릴리스](https://github.com/hehehai/VoxtMini/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 VoxtMini](https://github.com/hehehai/VoxtMini)"
          },
          {
            "항목": "변경 내역",
            "링크": "[VoxtMini 변경 내역](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[ActNow 개인정보 처리방침](https://actnow.dev/legal/privacy)"
          }
        ],
        "note": "Apple 실리콘 Mac과 macOS 15 이상이 필요합니다. 프로젝트는 앱이 약 280 MB, 권장 모델 2종이 5.8 GB이며 메모리 16 GB면 여유롭고 8 GB에서는 빠른 모델을 쓰라고 안내합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "VoxtMini"
        ],
        "rows": [
          {
            "항목": "버전",
            "VoxtMini": "0.1.2"
          },
          {
            "항목": "공개일",
            "VoxtMini": "2026년 12월 25일"
          },
          {
            "항목": "마지막 커밋",
            "VoxtMini": "2026년 12월 29일"
          },
          {
            "항목": "라이선스",
            "VoxtMini": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "VoxtMini": "macOS 15 이상, Apple 실리콘"
          },
          {
            "항목": "가격",
            "VoxtMini": "무료"
          },
          {
            "항목": "받아쓰기 언어",
            "VoxtMini": "영어, 중국어, 일본어"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-voxtmini",
        "title": "VoxtMini의 기능",
        "content": [
          "**VoxtMini는 말한 내용을 어떤 앱에서든 커서 위치에 입력하며 번역과 다시 쓰기도 할 수 있습니다.** 받아쓰기는 말하는 동안 텍스트를 실시간으로 보여 주고, 언어 모델로 군말과 문장 부호를 정리할 수도 있습니다.",
          "번역은 말한 내용이나 선택한 텍스트를 영어, 중국어 간체, 일본어로 바꿉니다. 다시 쓰기는 \"더 짧게\", \"더 격식 있게\" 같은 음성 지시로 선택한 텍스트를 고치거나 음성 요청으로 새 글을 쓰며, 답변 카드에서 후속 질문을 할 수 있습니다.",
          "그 밖에 앱별 설정(앱·웹사이트 그룹마다 프롬프트와 누를 키 지정), 이름과 전문 용어용 사전, 녹음을 선택적으로 남기는 기록이 있습니다. 기본으로는 오른쪽 Option 키를 가볍게 누르면 받아쓰기가 시작됩니다."
        ]
      },
      "details": {
        "id": "models-and-limits",
        "title": "모델과 한계",
        "content": [
          "**VoxtMini는 기본으로 로컬 모델을 쓰며 기능마다 원격 서비스를 고를 수 있습니다.** 프로젝트가 문서화한 내용은 다음과 같습니다.",
          "프로젝트의 how-it-works 페이지에는 Apple Speech, Apple Intelligence, Gemini Live, Responses API를 아직 실제 Mac에서 확인하지 않았고, 실험적으로 표시된 모델은 VoxtMini로 실행해 보지 않았다고도 적혀 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "로컬 음성 인식",
            "프로젝트 설명": "Qwen3-ASR, Whisper, Apple Speech",
            "한계": "Whisper는 실험적, 실시간 텍스트 없음"
          },
          {
            "항목": "로컬 언어 모델",
            "프로젝트 설명": "Qwen3.5, Hy-MT2, Apple Intelligence",
            "한계": "Apple 모델은 macOS 26 필요"
          },
          {
            "항목": "원격 서비스",
            "프로젝트 설명": "OpenAI, Anthropic, Gemini, DeepSeek 등",
            "한계": "고른 서비스로 데이터 전송"
          },
          {
            "항목": "로컬 서버",
            "프로젝트 설명": "Ollama, LM Studio, Rapid-MLX, oMLX",
            "한계": "서버는 직접 운영"
          },
          {
            "항목": "플랫폼",
            "프로젝트 설명": "Mac, Apple 실리콘, macOS 15 이상",
            "한계": "Intel Mac·Windows 빌드 언급 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 음성과 텍스트는 기본으로 Mac 안에 머물지만, 앱은 몇 가지 용도로 네트워크를 사용합니다.** 아래 내용은 README, how-it-works 페이지, ActNow 개인정보 처리방침에서 가져온 것이며 PromptQuorum은 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "프로젝트는 인식, 정리, 번역, 다시 쓰기가 기본으로 Mac에서 실행되며 원격 서비스는 그 서비스에 할당한 기능의 데이터만 받는다고 설명합니다.",
          "VoxtMini에는 계정, 자체 서버, 분석 도구가 없다고 하며, ActNow 개인정보 처리방침은 해당 앱이 사용 데이터, 충돌 보고서, 식별자를 수집하지 않는다고 설명합니다.",
          "프로젝트에 따르면 모델은 Hugging Face 또는 hf-mirror.com에서 내려받고, 앱은 업데이트와 공지를 확인하기 위해 actnow.dev에 접속합니다.",
          "프로젝트에 따르면 원격 서비스의 API 키는 macOS 키체인에 저장됩니다. 피드백은 직접 제출할 때만 actnow.dev로 전송됩니다.",
          "ActNow 웹사이트에서 내려받으려면 무료 계정이 필요하며, 개인정보 처리방침에는 이를 위해 ActNow가 보관하는 계정 및 다운로드 데이터가 나와 있습니다. GitHub 릴리스는 GitHub에서 제공됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VoxtMini와 대안 비교",
        "content": [
          "다음 받아쓰기 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "VoxtMini",
            "이럴 때 선택": "번역·다시 쓰기가 되는 Mac용 무료 음성 입력을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "Mac·Windows·Linux용 무료 받아쓰기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "이럴 때 선택": "1회 결제 Mac 받아쓰기 앱을 원할 때",
            "가격": "1회 결제"
          },
          {
            "도구": "[VoiceTypr](/ko/power-local-llm/voicetypr-review)",
            "이럴 때 선택": "Mac·Windows용 1회 결제 받아쓰기를 원할 때",
            "가격": "1회 결제"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "VoxtMini는 무료인가요?",
            "a": "네, 웹사이트에 따르면 VoxtMini는 Apache-2.0 라이선스의 무료 오픈소스입니다. ActNow 웹사이트에서 내려받으려면 무료 ActNow 계정이 필요합니다."
          },
          {
            "q": "VoxtMini는 오프라인에서 작동하나요?",
            "a": "문서에 따르면 모델을 내려받은 뒤에는 핵심 기능이 오프라인에서 작동합니다. 모델 다운로드, 업데이트 확인, 직접 고른 원격 서비스에는 인터넷이 필요합니다."
          },
          {
            "q": "VoxtMini는 어떤 언어를 지원하나요?",
            "a": "문서에는 받아쓰기가 영어, 중국어, 일본어이고 번역 대상이 영어, 중국어 간체, 일본어라고 나와 있습니다. 화면 언어는 영어, 중국어 간체, 일본어, 스페인어입니다. 한국어는 받아쓰기 언어로도 화면 언어로도 언급되지 않으며, 독일어와 프랑스어 등도 받아쓰기 언어로 언급되지 않습니다."
          },
          {
            "q": "VoxtMini에 분석 도구가 있나요?",
            "a": "프로젝트는 분석 도구와 VoxtMini 서버가 없다고 하며, ActNow 개인정보 처리방침도 해당 앱이 사용 데이터, 충돌 보고서, 식별자를 수집하지 않는다고 설명합니다. PromptQuorum은 네트워크 트래픽을 검사해 이를 확인하지는 않았습니다."
          },
          {
            "q": "VoxtMini는 어떤 Mac에서 실행되나요?",
            "a": "Apple 실리콘과 macOS 15 이상의 Mac입니다. Apple Intelligence와 최신 Apple Speech에는 macOS 26이 필요합니다. 프로젝트는 권장 모델에는 메모리 16 GB, 8 GB에서는 빠른 모델을 권합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "VoxtMini는 프로젝트에 따르면 기본값이 로컬 모델인 무료 오픈소스 음성 입력을 원하고 음성으로 번역과 다시 쓰기도 하고 싶은 Apple 실리콘 Mac 사용자에게 어울립니다.",
          "유의점: 0.1.2 버전이며 Apple 실리콘 Mac이 필요합니다. 문서에 언급된 받아쓰기 언어는 영어, 중국어, 일본어이고, 프로젝트 자체 페이지에는 Apple 및 원격 경로 일부를 아직 실제 Mac에서 확인하지 않았다고 나와 있습니다. 개인정보 관련 설명은 프로젝트 자체의 것이며 트래픽 검사로 확인하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub 저장소](https://github.com/hehehai/VoxtMini) — README와 Apache-2.0 라이선스.",
          "[릴리스](https://github.com/hehehai/VoxtMini/releases) — 버전 0.1.2.",
          "[How VoxtMini works](https://github.com/hehehai/VoxtMini/blob/main/docs/how-it-works.md) — 모델, 요구 사항, 개인정보.",
          "[변경 내역](https://github.com/hehehai/VoxtMini/blob/main/CHANGELOG.md) — 릴리스 노트.",
          "[VoxtMini 페이지](https://actnow.dev/voxtmini) — 기능과 가격.",
          "[ActNow 개인정보 처리방침](https://actnow.dev/legal/privacy) — 데이터 흐름.",
          "[ActNow 이용 약관](https://actnow.dev/legal/terms) — 운영 주체 이름."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
