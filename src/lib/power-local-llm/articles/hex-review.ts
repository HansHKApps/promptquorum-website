// Hex Review
// Slug: hex-review
// Sources (read 2026-12-25, no hands-on testing): anoma.ly/hex (+ llms.txt, llms-full.txt, /mac, /windows, /linux, /android, /changelog, /privacy, /vs-wispr-flow),
// anoma.ly/terms (company address), github.com/anomalyco/hex (README, SECURITY.md, docs/remote-dictation.md, releases API, issues). Fact file: docs/name-search-facts/hex.md.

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
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://anoma.ly/hex/",
    "nugget": {
      "angle": "free local dictation on five platforms",
      "fact": "Hex is free, MIT-licensed dictation for Mac, Windows, Linux, iPhone and Android that transcribes on your own device, with no account and no word limit, according to Anomaly.",
      "sourceUrl": "https://anoma.ly/hex/llms-full.txt",
      "readDate": "2027-01-01"
    },
    "title": "Hex Review: Free Local Dictation on Mac, Windows, Linux",
    "seoTitle": "Hex Review: Free Local Dictation on Mac, Windows, Linux",
    "intro": "Hex is a free, MIT-licensed voice dictation app from [Anomaly](https://anoma.ly/hex/) for Mac, Windows, Linux, iPhone and Android. You hold a key, speak, and a speech model on your own machine types the text where your cursor is. Version 3.9.1 was released on 19 December 2026.",
    "metaDescription": "Hex turns speech into text on your own device: free, open-source dictation for Mac, Windows, Linux and phones, with no account and no word limit.",
    "twitterDescription": "Hex review: free local dictation that types where your cursor is, on five platforms. Setup, requirements, everyday commands and meeting transcripts.",
    "audience": "People who want to dictate into any app without sending audio to a cloud service and want to know the limits before installing.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex dictation review",
    "targetKeywords": [
      "Hex dictation review",
      "hex voice dictation app",
      "anomaly hex",
      "local dictation app",
      "offline speech to text mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**Hex gives you free voice dictation that runs on your own machine on Mac, Windows, Linux, iPhone and Android, with no account and no word limit, according to its maker Anomaly.** Hold a key, speak, and after a one-time model download your words appear at the cursor.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Hex?",
        "answer": "Because one free, MIT-licensed app covers Mac, Windows, Linux, iPhone and Android, and according to Anomaly speech is transcribed by a downloaded model on your machine, with no account and no word limit. Optional extras can hand text or audio to other software or services.",
        "bullets": [
          "No account, no subscription, no word limit, according to the maker.",
          "Dictation works offline after the model download.",
          "Meeting transcripts without a bot joining the call."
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
        "label": "What Is Hex?",
        "anchor": "what-is-hex"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Hex",
        "anchor": "setup"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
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
            "text": "Hex is a push-to-talk dictation app that transcribes speech on your device and pastes the text into the app you are using."
          },
          {
            "type": "plain-terms",
            "text": "Hold a key, talk, let go, and your words appear where you were typing."
          }
        ],
        "items": [
          "Maintenance: version 3.9.1 was released on 19 December 2026 and the repository had commits on 25 December 2026, so no stale-project warning applies.",
          "Maker: Anomaly Innovations, Inc., San Francisco.",
          "Meeting recording with transcripts is included but off until you turn it on.",
          "Extras: a command line, a local API and a read-only MCP server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project's website, repository and release notes. PromptQuorum has not run or benchmarked Hex, so accuracy and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Model download.** The speech model is not in the installer; the first run downloads it, and dictation works offline after that.",
          "**Requirements.** Mac: Apple silicon and macOS 15 or later. Windows 10 or 11; x64 needs AVX2. Linux: glibc 2.36 or later, a Vulkan driver for the window, and AVX2 on x86_64.",
          "**Scripts run unprotected.** The project's [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) says custom command handlers and npm dependencies are not sandboxed.",
          "**Fast release cycle.** The changelog says version 3.9.0 quit at launch on macOS 15 and 3.9.1 fixed it.",
          "**Warnings at install.** The project says Windows SmartScreen can warn about Hex, and Android needs an APK from outside Google Play."
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "What Is Hex?",
        "content": [
          "**Hex is a dictation tool first: hold a shortcut, speak, release, and the text is pasted at the cursor.** An Output setting can then run word replacements, built-in cleanups, your own scripts or an optional rewrite through OpenCode, with different steps per app or website. Do not confuse it with other products that share the name Hex."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The official downloads are on the [Hex website](https://anoma.ly/hex/); there is nothing to buy.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac",
            "How to get it": "[Download page](https://anoma.ly/hex/mac): DMG or Homebrew cask"
          },
          {
            "Option": "Windows",
            "How to get it": "[Installer for x64 or ARM64](https://anoma.ly/hex/windows), no administrator rights needed"
          },
          {
            "Option": "Linux",
            "How to get it": "[Install script, .deb, .rpm, Nix or AUR](https://anoma.ly/hex/linux)"
          },
          {
            "Option": "iPhone and Android",
            "How to get it": "App Store (iOS 18 or later); [Android preview APK](https://anoma.ly/hex/android) (Android 12 or later)"
          },
          {
            "Option": "Website",
            "How to get it": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex), MIT"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy), which covers the iPhone and Android apps only"
          }
        ],
        "note": "The project publishes a changelog and separate dev builds; choose the stable build unless you want to test changes."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Hex",
        "numberedItems": [
          "**Download** Hex for your system from [anoma.ly/hex](https://anoma.ly/hex/). On Mac you can also run `brew install --cask anomalyco/tap/hex`; Linux has an install script, .deb, .rpm, Nix and AUR packages.",
          "**Open Hex** and grant the permissions it asks for.",
          "**Let the speech model download** on the first run.",
          "**Hold the shortcut** (Option on Mac, left Alt on Windows), speak and release. The text is pasted into the focused app.",
          "**Optionally pick another model** in Settings, or add your own GGUF file."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**Beyond dictation, Hex offers these, according to the project.**"
        ],
        "items": [
          "**Speech models.** English defaults to Parakeet Unified English, which writes while you talk. The picker also offers Parakeet v3, Whisper large-v3-turbo, Qwen3-ASR and others, and accepts your own GGUF file.",
          "**Vocabulary and History.** A list of names Hex should know, and a searchable history of past dictations.",
          "**Meetings.** Records your microphone and system audio, so no bot joins the call, and labels the two sides \"You\" and \"Them\". Tell the others before you record; consent rules differ by country.",
          "**For developers.** `hex transcribe` handles audio and video files; `hex mcp` lets coding agents read your recorded meetings."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Paste again.** Paste Last repeats the last dictation: Option-Shift-V on Mac, Ctrl+Alt+V on Windows.",
          "**Transcribe a recording.** `hex transcribe meeting.m4a` prints the transcript; it also reads WAV, MP3, FLAC, MP4 and MOV.",
          "**Search what you said.** `hex history --since 7d --json` lists the past week of dictations.",
          "**Read a meeting.** Turn on Meetings, then run `hex meetings show latest --md`.",
          "**Give an agent your meetings.** `claude mcp add hex -- hex mcp` connects the read-only MCP server to Claude Code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the project, audio is not saved by default, dictation history is kept for 7 days by default and the app has no telemetry.** It states there is no account and no cloud transcription in the standard setup.",
          "Two extras change that picture. The OpenCode rewrite and Annotate pass what you dictate or capture to your OpenCode setup, so whether it stays local depends on the model you configured there. The repository also documents a Remote Dictation feature in Labs, off by default, that sends speech to a remote backend you choose."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project's statements. No separate privacy policy for the desktop app was found."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Staying on 3.9.0 on macOS 15.** The release notes say it quit at launch; 3.9.1 fixed that.",
          "**Skipping the Vulkan driver on Linux.** The Hex window needs one; the project says a software driver works.",
          "**Expecting speaker names in meetings.** Hex labels your microphone \"You\" and everyone else \"Them\".",
          "**Stuck on \"Enabling…\" on Windows.** A user report about microphone initialization is [still open](https://github.com/anomalyco/hex/issues/988); 3.9.1 fixed a different hang on PCs where Vulkan listed no GPU."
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
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "A plainer push-to-talk dictation app with Whisper or Parakeet"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Platforms": "Mac, Windows, Linux, iPhone",
            "Price / license": "Freemium / MIT",
            "Key difference": "Lets you choose between local models and a cloud provider"
          },
          {
            "App": "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Platforms": "Mac",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Mac-only dictation, file transcription and meeting recording"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Focused on meetings, with speaker diarization and summaries"
          }
        ],
        "note": "Pick Hex for broad platform coverage with scripting; pick a simpler app if you only need to dictate."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does Hex cover?",
            "a": "It depends on the model: the project lists 25 European languages for Parakeet v3, Chinese and 29 more for Qwen3-ASR, and \"almost any language\" for Whisper large-v3-turbo."
          },
          {
            "q": "Can it tell meeting speakers apart?",
            "a": "Not by default: the project says remote speakers are not separated. Release notes mention speaker diarization as a Labs trial."
          },
          {
            "q": "Do I need a graphics card?",
            "a": "No, according to the Windows and Linux pages: Hex uses the GPU through Vulkan when it can and the CPU when it cannot."
          },
          {
            "q": "Where can I report a problem?",
            "a": "Through [GitHub issues](https://github.com/anomalyco/hex/issues). Users have reported problems there, including a Windows case stuck on \"Enabling…\" that was still open when we checked."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Hex suits people who want free dictation across Mac, Windows, Linux and phones, with scripting for those who want it. Keep the extras off if nothing should leave your device, and treat any script or package you add like a program you run yourself."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Hex website](https://anoma.ly/hex/) and its [llms.txt](https://anoma.ly/hex/llms.txt): features, platforms and price.",
          "[GitHub repository](https://github.com/anomalyco/hex): README, releases and license.",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md): scripts are not sandboxed.",
          "[Changelog](https://anoma.ly/hex/changelog): version 3.9.1 fixes.",
          "[Anomaly terms](https://anoma.ly/terms): company name and address."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Handy Review](/power-local-llm/handy-review): open-source push-to-talk dictation.",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review): dictation and meeting notes.",
          "[MacParakeet Review](/power-local-llm/macparakeet-review): local dictation on the Mac.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Hex Review: Free Local Dictation on Mac, Windows, Linux",
      "description": "Hex turns speech into text on your own device: free, open-source dictation for Mac, Windows, Linux and phones, with no account and no word limit.",
      "url": "https://www.promptquorum.com/power-local-llm/hex-review",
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
        "audienceType": "People choosing a local dictation app"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Hex"
        },
        {
          "@type": "Thing",
          "name": "Voice dictation"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Anomaly"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hex-review"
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
          "name": "Hex Review",
          "item": "https://www.promptquorum.com/power-local-llm/hex-review"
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
    "title": "Hex Review: gratis lokal diktieren auf Mac, Windows, Linux",
    "seoTitle": "Hex Review: gratis lokal diktieren auf Mac, Windows, Linux",
    "intro": "Hex ist eine kostenlose, MIT-lizenzierte Diktier-App von [Anomaly](https://anoma.ly/hex/) für Mac, Windows, Linux, iPhone und Android. Sie halten eine Taste gedrückt, sprechen, und ein Sprachmodell auf Ihrem Gerät schreibt den Text an die Cursorposition. Version 3.9.1 erschien am 19. Dezember 2026.",
    "metaDescription": "Hex macht Sprache auf Ihrem eigenen Gerät zu Text: kostenlose Open-Source-Diktier-App für Mac, Windows, Linux und Smartphones, ohne Konto und Wortlimit.",
    "twitterDescription": "Hex Review: kostenlos lokal diktieren, der Text landet an der Cursorposition. Einrichtung, Anforderungen, Befehle und Meeting-Transkripte.",
    "audience": "Für alle, die in beliebige Apps diktieren möchten, ohne Audio an einen Cloud-Dienst zu senden, und die Grenzen vor der Installation kennen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex Diktier-App",
    "targetKeywords": [
      "Hex Diktier-App",
      "hex spracheingabe",
      "anomaly hex",
      "lokale diktiersoftware",
      "spracherkennung offline mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**Mit Hex diktieren Sie kostenlos auf Ihrem eigenen Gerät, unter Mac, Windows, Linux, iPhone und Android, laut Anbieter Anomaly ohne Konto und ohne Wortlimit.** Taste halten, sprechen, und nach einem einmaligen Modell-Download erscheint der Text am Cursor.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Hex ausprobieren?",
        "answer": "Weil eine kostenlose, MIT-lizenzierte App Mac, Windows, Linux, iPhone und Android abdeckt und laut Anomaly ein heruntergeladenes Modell die Sprache auf Ihrem Gerät transkribiert, ohne Konto und Wortlimit. Optionale Extras können Text oder Audio an andere Software oder Dienste geben.",
        "bullets": [
          "Laut Anbieter ohne Konto, Abo und Wortlimit.",
          "Nach dem Modell-Download funktioniert das Diktieren offline.",
          "Meeting-Transkripte, ohne dass ein Bot dem Gespräch beitritt."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Hex?",
        "anchor": "what-is-hex"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Hex einrichten",
        "anchor": "setup"
      },
      {
        "label": "Was die App kann",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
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
            "text": "Hex ist eine Push-to-Talk-Diktier-App, die Sprache auf dem Gerät transkribiert und den Text in die aktive Anwendung einfügt."
          },
          {
            "type": "plain-terms",
            "text": "Taste halten, sprechen, loslassen, und Ihre Worte stehen dort, wo Sie gerade getippt haben."
          }
        ],
        "items": [
          "Pflege: Version 3.9.1 erschien am 19. Dezember 2026, das Repository hatte noch am 25. Dezember 2026 Commits; eine Warnung wegen Stillstands entfällt.",
          "Hersteller: Anomaly Innovations, Inc., San Francisco.",
          "Meeting-Aufnahme mit Transkript ist enthalten, aber bis zur Aktivierung ausgeschaltet.",
          "Extras: Kommandozeile, lokale API und ein MCP-Server nur zum Lesen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Repository und Versionshinweise des Projekts. PromptQuorum hat Hex nicht ausgeführt oder vermessen; Genauigkeit und Tempo bewerten wir nicht."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Modell-Download.** Das Sprachmodell steckt nicht im Installer; es wird beim ersten Start geladen, danach funktioniert das Diktieren offline.",
          "**Voraussetzungen.** Mac: Apple Silicon und macOS 15 oder neuer. Windows 10 oder 11; x64 braucht AVX2. Linux: glibc 2.36 oder neuer, ein Vulkan-Treiber für das Fenster und AVX2 bei x86_64.",
          "**Skripte laufen ungeschützt.** Laut [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) des Projekts laufen eigene Befehlsskripte und npm-Abhängigkeiten nicht in einer Sandbox.",
          "**Schnelle Versionsfolge.** Laut Changelog beendete sich Version 3.9.0 unter macOS 15 beim Start; 3.9.1 hat das behoben.",
          "**Warnungen bei der Installation.** Laut Projekt kann Windows SmartScreen vor Hex warnen, und unter Android ist eine APK außerhalb von Google Play nötig."
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "Was ist Hex?",
        "content": [
          "**Hex ist in erster Linie ein Diktierwerkzeug: Tastenkürzel halten, sprechen, loslassen, und der Text wird an der Cursorposition eingefügt.** Unter „Output“ lassen sich danach Wortersetzungen, eingebaute Bereinigungen, eigene Skripte oder eine optionale Umformulierung über OpenCode ausführen, je App oder Website unterschiedlich. Verwechseln Sie es nicht mit anderen Produkten namens Hex."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die offiziellen Downloads liegen auf der [Hex-Website](https://anoma.ly/hex/); zu kaufen gibt es nichts.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Bezug": "[Download-Seite](https://anoma.ly/hex/mac): DMG oder Homebrew-Cask"
          },
          {
            "Option": "Windows",
            "Bezug": "[Installer für x64 oder ARM64](https://anoma.ly/hex/windows), ohne Administratorrechte"
          },
          {
            "Option": "Linux",
            "Bezug": "[Installationsskript, .deb, .rpm, Nix oder AUR](https://anoma.ly/hex/linux)"
          },
          {
            "Option": "iPhone und Android",
            "Bezug": "App Store (ab iOS 18); [Android-Vorschau als APK](https://anoma.ly/hex/android) (ab Android 12)"
          },
          {
            "Option": "Website",
            "Bezug": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex), MIT"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy), gilt nur für die iPhone- und Android-Apps"
          }
        ],
        "note": "Das Projekt veröffentlicht ein Changelog und getrennte Entwickler-Builds; wählen Sie die stabile Version, wenn Sie keine Änderungen testen möchten."
      },
      "setup": {
        "id": "setup",
        "title": "Hex einrichten",
        "numberedItems": [
          "**Herunterladen:** Hex für Ihr System von [anoma.ly/hex](https://anoma.ly/hex/) laden. Auf dem Mac geht auch `brew install --cask anomalyco/tap/hex`; für Linux gibt es Installationsskript, .deb, .rpm, Nix und AUR.",
          "**Hex öffnen** und die angefragten Berechtigungen erteilen.",
          "**Beim ersten Start** den Download des Sprachmodells abwarten.",
          "**Kurzbefehl halten** (Option am Mac, linke Alt-Taste unter Windows), sprechen, loslassen. Der Text wird in die aktive App eingefügt.",
          "**Optional** in den Einstellungen ein anderes Modell wählen oder eine eigene GGUF-Datei hinzufügen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was die App kann",
        "content": [
          "**Über das Diktieren hinaus bietet Hex laut Projekt Folgendes.**"
        ],
        "items": [
          "**Sprachmodelle.** Für Englisch ist Parakeet Unified English voreingestellt, das schon während des Sprechens schreibt. Zur Auswahl stehen außerdem Parakeet v3, Whisper large-v3-turbo, Qwen3-ASR und weitere; eine eigene GGUF-Datei lässt sich hinzufügen.",
          "**Vokabular und Verlauf.** Eine Liste mit Namen, die Hex kennen soll, und ein durchsuchbarer Verlauf früherer Diktate.",
          "**Meetings.** Nimmt Mikrofon und Systemton auf, sodass kein Bot am Gespräch teilnimmt, und kennzeichnet beide Seiten als „You“ und „Them“. Informieren Sie vor der Aufnahme alle Beteiligten; die Einwilligungsregeln unterscheiden sich je nach Land.",
          "**Für Entwickler.** `hex transcribe` verarbeitet Audio- und Videodateien; über `hex mcp` können Coding-Agenten Ihre aufgezeichneten Meetings lesen."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Erneut einfügen.** „Paste Last“ wiederholt das letzte Diktat: Option-Shift-V am Mac, Strg+Alt+V unter Windows.",
          "**Aufnahme transkribieren.** `hex transcribe meeting.m4a` gibt das Transkript aus; auch WAV, MP3, FLAC, MP4 und MOV werden gelesen.",
          "**Diktate durchsuchen.** `hex history --since 7d --json` listet die Diktate der letzten Woche.",
          "**Meeting lesen.** Meetings einschalten, dann `hex meetings show latest --md` ausführen.",
          "**Meetings für Agenten freigeben.** `claude mcp add hex -- hex mcp` verbindet den schreibgeschützten MCP-Server mit Claude Code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt wird Audio standardmäßig nicht gespeichert, der Diktatverlauf 7 Tage aufbewahrt und keine Telemetrie erhoben.** In der Standardeinrichtung gibt es demnach weder Konto noch Cloud-Transkription.",
          "Zwei Extras ändern das. Die OpenCode-Umformulierung und „Annotate“ geben Diktiertes oder Aufgenommenes an Ihre OpenCode-Einrichtung weiter; ob es lokal bleibt, hängt vom dort eingestellten Modell ab. Das Repository beschreibt außerdem eine Funktion „Remote Dictation“ in den Labs, standardmäßig aus, die Sprache an einen von Ihnen gewählten entfernten Dienst sendet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts. Eine eigene Datenschutzerklärung für die Desktop-App wurde nicht gefunden."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Unter macOS 15 bei 3.9.0 bleiben.** Laut Versionshinweisen beendete sie sich beim Start; 3.9.1 hat das behoben.",
          "**Unter Linux den Vulkan-Treiber auslassen.** Das Hex-Fenster braucht einen; laut Projekt genügt ein Software-Treiber.",
          "**Sprechernamen in Meetings erwarten.** Hex beschriftet Ihr Mikrofon mit „You“ und alle anderen mit „Them“.",
          "**Hängen bei „Enabling…“ unter Windows.** Ein Nutzerbericht zur Mikrofon-Initialisierung ist [noch offen](https://github.com/anomalyco/hex/issues/988); 3.9.1 behob ein anderes Hängen auf PCs, auf denen Vulkan keine GPU meldete."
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
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Schlichtere Push-to-Talk-Diktier-App mit Whisper oder Parakeet"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Wahl zwischen lokalen Modellen und Cloud-Anbieter"
          },
          {
            "App": "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Nur Mac: Diktat, Dateitranskription und Meeting-Aufnahme"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Auf Meetings ausgerichtet, mit Sprechertrennung und Zusammenfassungen"
          }
        ],
        "note": "Hex lohnt sich bei vielen Plattformen und Skriptbedarf; wer nur diktieren will, greift zu einer schlichteren App."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen deckt Hex ab?",
            "a": "Das hängt vom Modell ab: Das Projekt nennt 25 europäische Sprachen für Parakeet v3, Chinesisch und 29 weitere für Qwen3-ASR und „fast jede Sprache“ für Whisper large-v3-turbo."
          },
          {
            "q": "Kann Hex Meeting-Sprecher unterscheiden?",
            "a": "Standardmäßig nicht: Laut Projekt werden entfernte Sprecher nicht getrennt. Die Versionshinweise erwähnen eine Sprechertrennung als Labs-Versuch."
          },
          {
            "q": "Brauche ich eine Grafikkarte?",
            "a": "Nein, laut den Seiten für Windows und Linux: Hex nutzt die GPU über Vulkan, wenn möglich, sonst die CPU."
          },
          {
            "q": "Wo melde ich ein Problem?",
            "a": "Über die [GitHub-Issues](https://github.com/anomalyco/hex/issues). Nutzer berichten dort von Fehlern, etwa einem Windows-Fall, der bei „Enabling…“ hängt und bei unserer Prüfung noch offen war."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Hex passt zu allen, die kostenlos auf Mac, Windows, Linux und Smartphone diktieren wollen und bei Bedarf Skripte einsetzen. Lassen Sie die Extras aus, wenn nichts das Gerät verlassen soll, und behandeln Sie jedes Skript oder Paket wie ein Programm, das Sie selbst ausführen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Hex-Website](https://anoma.ly/hex/) und [llms.txt](https://anoma.ly/hex/llms.txt): Funktionen, Plattformen und Preis.",
          "[GitHub-Repository](https://github.com/anomalyco/hex): README, Releases und Lizenz.",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md): keine Sandbox für Skripte.",
          "[Changelog](https://anoma.ly/hex/changelog): Korrekturen in Version 3.9.1.",
          "[Anomaly-Nutzungsbedingungen](https://anoma.ly/terms): Firmenname und Anschrift."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Handy im Test](/de/power-local-llm/handy-review): quelloffenes Push-to-Talk-Diktieren.",
          "[OpenWhispr im Test](/de/power-local-llm/openwhispr-review): Diktat und Meeting-Notizen.",
          "[MacParakeet im Test](/de/power-local-llm/macparakeet-review): lokales Diktieren auf dem Mac.",
          "[Verzeichnis lokaler KI-Software](/de/directory): weitere lokale KI-Werkzeuge."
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
    "title": "Hex Review : dictée locale gratuite Mac, Windows, Linux",
    "seoTitle": "Hex Review : dictée locale gratuite Mac, Windows, Linux",
    "intro": "Hex est une application de dictée vocale gratuite, sous licence MIT, éditée par [Anomaly](https://anoma.ly/hex/) pour Mac, Windows, Linux, iPhone et Android. Vous maintenez une touche, vous parlez, et un modèle vocal installé sur votre machine saisit le texte à l'emplacement du curseur. La version 3.9.1 est sortie le 19 décembre 2026.",
    "metaDescription": "Hex transforme la parole en texte sur votre appareil : dictée gratuite et open source pour Mac, Windows, Linux et mobiles, sans compte ni limite de mots.",
    "twitterDescription": "Hex Review : dictée locale gratuite, le texte s'écrit à l'emplacement du curseur. Installation, configuration requise, commandes et réunions.",
    "audience": "Pour qui veut dicter dans n'importe quelle application sans envoyer l'audio dans le cloud et connaître les limites avant d'installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex dictée vocale",
    "targetKeywords": [
      "Hex dictée vocale",
      "application dictée hex",
      "anomaly hex",
      "logiciel de dictée local",
      "reconnaissance vocale hors ligne mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**Hex offre une dictée vocale gratuite exécutée sur votre propre appareil, sur Mac, Windows, Linux, iPhone et Android, sans compte ni limite de mots selon son éditeur Anomaly.** Maintenez une touche, parlez, et après un unique téléchargement du modèle le texte apparaît au curseur.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Hex ?",
        "answer": "Parce qu'une seule application gratuite sous licence MIT couvre Mac, Windows, Linux, iPhone et Android, et que selon Anomaly un modèle téléchargé transcrit la parole sur votre machine, sans compte ni limite de mots. Des options facultatives peuvent transmettre texte ou audio à d'autres logiciels ou services.",
        "bullets": [
          "Sans compte, sans abonnement, sans limite de mots, selon l'éditeur.",
          "La dictée fonctionne hors ligne après le téléchargement du modèle.",
          "Transcriptions de réunions sans robot dans l'appel."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Hex ?",
        "anchor": "what-is-hex"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Installer Hex",
        "anchor": "setup"
      },
      {
        "label": "Ce que fait l'application",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d'utilisation",
        "anchor": "usage"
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
            "text": "Hex est une application de dictée à touche maintenue qui transcrit la parole sur l'appareil et colle le texte dans l'application active."
          },
          {
            "type": "plain-terms",
            "text": "Maintenez une touche, parlez, relâchez : vos mots apparaissent là où vous écriviez."
          }
        ],
        "items": [
          "Suivi : la version 3.9.1 date du 19 décembre 2026 et le dépôt recevait encore des commits le 25 décembre 2026 ; aucun avertissement d'abandon.",
          "Éditeur : Anomaly Innovations, Inc., San Francisco.",
          "L'enregistrement de réunions avec transcription est inclus mais désactivé par défaut.",
          "En plus : une ligne de commande, une API locale et un serveur MCP en lecture seule."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, le dépôt et les notes de version du projet. PromptQuorum n'a pas exécuté ni mesuré Hex : précision et vitesse ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "items": [
          "**Téléchargement du modèle.** Le modèle vocal n'est pas dans l'installateur ; il est téléchargé au premier lancement, puis la dictée fonctionne hors ligne.",
          "**Configuration requise.** Mac : puce Apple et macOS 15 ou plus. Windows 10 ou 11 ; en x64, AVX2 est nécessaire. Linux : glibc 2.36 ou plus, un pilote Vulkan pour la fenêtre et AVX2 en x86_64.",
          "**Scripts non isolés.** Le fichier [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) du projet indique que les scripts de commande et les dépendances npm ne sont pas dans un bac à sable.",
          "**Versions rapprochées.** Selon le journal des modifications, la version 3.9.0 se fermait au lancement sur macOS 15 ; la 3.9.1 l'a corrigé.",
          "**Alertes à l'installation.** Le projet signale que Windows SmartScreen peut alerter, et qu'Android demande un APK hors Google Play."
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "Qu'est-ce que Hex ?",
        "content": [
          "**Hex est d'abord un outil de dictée : maintenez un raccourci, parlez, relâchez, et le texte est collé au curseur.** Un réglage « Output » peut ensuite appliquer des remplacements de mots, des nettoyages intégrés, vos propres scripts ou une réécriture optionnelle via OpenCode, différents selon l'application ou le site. Ne le confondez pas avec d'autres produits nommés Hex."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Les téléchargements officiels se trouvent sur le [site de Hex](https://anoma.ly/hex/) ; il n'y a rien à acheter.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Comment l'obtenir": "[Page de téléchargement](https://anoma.ly/hex/mac) : DMG ou cask Homebrew"
          },
          {
            "Option": "Windows",
            "Comment l'obtenir": "[Installateur x64 ou ARM64](https://anoma.ly/hex/windows), sans droits administrateur"
          },
          {
            "Option": "Linux",
            "Comment l'obtenir": "[Script d'installation, .deb, .rpm, Nix ou AUR](https://anoma.ly/hex/linux)"
          },
          {
            "Option": "iPhone et Android",
            "Comment l'obtenir": "App Store (iOS 18 ou plus) ; [APK de prévisualisation Android](https://anoma.ly/hex/android) (Android 12 ou plus)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex), MIT"
          },
          {
            "Option": "Confidentialité",
            "Comment l'obtenir": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy), qui ne couvre que les applications iPhone et Android"
          }
        ],
        "note": "Le projet publie un journal des modifications et des versions de développement séparées ; prenez la version stable si vous ne voulez pas tester les nouveautés."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Hex",
        "numberedItems": [
          "**Téléchargez** Hex pour votre système sur [anoma.ly/hex](https://anoma.ly/hex/). Sur Mac, `brew install --cask anomalyco/tap/hex` fonctionne aussi ; Linux dispose d'un script, de paquets .deb et .rpm, de Nix et d'AUR.",
          "**Ouvrez Hex** et accordez les autorisations demandées.",
          "**Laissez le modèle vocal se télécharger** au premier lancement.",
          "**Maintenez le raccourci** (Option sur Mac, Alt gauche sous Windows), parlez, relâchez. Le texte est collé dans l'application active.",
          "**Au besoin, choisissez un autre modèle** dans les réglages ou ajoutez votre fichier GGUF."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l'application",
        "content": [
          "**Au-delà de la dictée, Hex propose, selon le projet, les fonctions suivantes.**"
        ],
        "items": [
          "**Modèles vocaux.** L'anglais utilise par défaut Parakeet Unified English, qui écrit pendant que vous parlez. Sont aussi proposés Parakeet v3, Whisper large-v3-turbo, Qwen3-ASR et d'autres, ainsi que votre propre fichier GGUF.",
          "**Vocabulaire et historique.** Une liste de noms à reconnaître et un historique consultable des dictées.",
          "**Réunions.** Enregistre le micro et le son du système, sans robot dans l'appel, et désigne les deux côtés par « You » et « Them ». Prévenez les participants avant d'enregistrer ; les règles de consentement varient selon les pays.",
          "**Pour les développeurs.** `hex transcribe` traite des fichiers audio et vidéo ; `hex mcp` permet à des agents de code de lire vos réunions enregistrées."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d'utilisation",
        "items": [
          "**Recoller.** « Paste Last » répète la dernière dictée : Option-Maj-V sur Mac, Ctrl+Alt+V sous Windows.",
          "**Transcrire un enregistrement.** `hex transcribe meeting.m4a` affiche la transcription ; WAV, MP3, FLAC, MP4 et MOV sont aussi lus.",
          "**Retrouver vos dictées.** `hex history --since 7d --json` liste celles de la semaine.",
          "**Lire une réunion.** Activez Meetings, puis lancez `hex meetings show latest --md`.",
          "**Ouvrir vos réunions à un agent.** `claude mcp add hex -- hex mcp` relie le serveur MCP en lecture seule à Claude Code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, l'audio n'est pas conservé par défaut, l'historique des dictées est gardé 7 jours et l'application n'a pas de télémétrie.** La configuration standard ne demanderait ni compte ni transcription dans le cloud.",
          "Deux options changent la donne. La réécriture OpenCode et « Annotate » transmettent ce que vous dictez ou capturez à votre installation OpenCode ; rester en local dépend du modèle qui y est configuré. Le dépôt décrit aussi une fonction « Remote Dictation » dans les Labs, désactivée par défaut, qui envoie la parole à un service distant de votre choix."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. Aucune politique de confidentialité propre à l'application de bureau n'a été trouvée."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Rester en 3.9.0 sous macOS 15.** Selon les notes de version, elle se fermait au lancement ; la 3.9.1 corrige cela.",
          "**Oublier le pilote Vulkan sous Linux.** La fenêtre de Hex en exige un ; selon le projet, un pilote logiciel suffit.",
          "**Attendre des noms d'intervenants en réunion.** Hex note votre micro « You » et tous les autres « Them ».",
          "**Blocage sur « Enabling… » sous Windows.** Un signalement d'utilisateur sur l'initialisation du micro est [toujours ouvert](https://github.com/anomalyco/hex/issues/988) ; la 3.9.1 a corrigé un autre blocage sur les PC où Vulkan ne listait aucun GPU."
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
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Dictée à touche maintenue plus simple, avec Whisper ou Parakeet"
          },
          {
            "Application": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Au choix : modèles locaux ou fournisseur cloud"
          },
          {
            "Application": "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Mac uniquement : dictée, transcription de fichiers et réunions"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Centré sur les réunions, avec séparation des intervenants et résumés"
          }
        ],
        "note": "Choisissez Hex pour ses nombreuses plateformes et ses scripts ; pour seulement dicter, une application plus simple suffit."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues Hex prend-il en charge ?",
            "a": "Cela dépend du modèle : le projet annonce 25 langues européennes pour Parakeet v3, le chinois et 29 autres pour Qwen3-ASR, et « presque toutes les langues » pour Whisper large-v3-turbo."
          },
          {
            "q": "Distingue-t-il les intervenants d'une réunion ?",
            "a": "Pas par défaut : selon le projet, les interlocuteurs distants ne sont pas séparés. Les notes de version évoquent une séparation à l'essai dans les Labs."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Non, d'après les pages Windows et Linux : Hex utilise le GPU via Vulkan quand il le peut, sinon le processeur."
          },
          {
            "q": "Où signaler un problème ?",
            "a": "Via les [tickets GitHub](https://github.com/anomalyco/hex/issues). Des utilisateurs y signalent des défauts, dont un cas Windows bloqué sur « Enabling… » encore ouvert lors de notre vérification."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Hex convient à qui veut dicter gratuitement sur Mac, Windows, Linux et mobile, avec des scripts pour les plus avancés. Laissez les options désactivées si rien ne doit sortir de l'appareil, et traitez tout script ou paquet ajouté comme un programme que vous lancez vous-même."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Hex](https://anoma.ly/hex/) et son [llms.txt](https://anoma.ly/hex/llms.txt) : fonctions, plateformes et prix.",
          "[Dépôt GitHub](https://github.com/anomalyco/hex) : README, versions et licence.",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) : scripts sans bac à sable.",
          "[Journal des modifications](https://anoma.ly/hex/changelog) : correctifs de la version 3.9.1.",
          "[Conditions d'Anomaly](https://anoma.ly/terms) : nom et adresse de l'entreprise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Handy](/fr/power-local-llm/handy-review) : dictée open source à touche maintenue.",
          "[Test d'OpenWhispr](/fr/power-local-llm/openwhispr-review) : dictée et notes de réunion.",
          "[Test de MacParakeet](/fr/power-local-llm/macparakeet-review) : dictée locale sur Mac.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) : d'autres outils d'IA locale."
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
    "title": "Hex Review: dictado local gratis en Mac, Windows y Linux",
    "seoTitle": "Hex Review: dictado local gratis en Mac, Windows y Linux",
    "intro": "Hex es una aplicación de dictado por voz gratuita y con licencia MIT de [Anomaly](https://anoma.ly/hex/) para Mac, Windows, Linux, iPhone y Android. Mantienes una tecla, hablas y un modelo de voz en tu propio equipo escribe el texto donde está el cursor. La versión 3.9.1 salió el 19 de diciembre de 2026.",
    "metaDescription": "Hex convierte la voz en texto en tu equipo: dictado gratuito y de código abierto para Mac, Windows, Linux y móviles, sin cuenta ni límite de palabras.",
    "twitterDescription": "Hex Review: dictado local gratis que escribe donde está el cursor. Instalación, requisitos, comandos habituales y transcripción de reuniones.",
    "audience": "Para quien quiere dictar en cualquier aplicación sin enviar audio a la nube y conocer los límites antes de instalar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex dictado por voz",
    "targetKeywords": [
      "Hex dictado por voz",
      "aplicación de dictado hex",
      "anomaly hex",
      "programa de dictado local",
      "voz a texto sin conexión mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**Hex te da dictado por voz gratuito que se ejecuta en tu propio equipo, en Mac, Windows, Linux, iPhone y Android, sin cuenta ni límite de palabras según su creador, Anomaly.** Mantén una tecla, habla y, tras descargar el modelo una sola vez, el texto aparece en el cursor.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Hex?",
        "answer": "Porque una sola app gratuita con licencia MIT cubre Mac, Windows, Linux, iPhone y Android, y según Anomaly un modelo descargado transcribe la voz en tu equipo, sin cuenta ni límite de palabras. Los extras opcionales pueden pasar texto o audio a otros programas o servicios.",
        "bullets": [
          "Sin cuenta, sin suscripción y sin límite de palabras, según el creador.",
          "El dictado funciona sin conexión tras descargar el modelo.",
          "Transcripciones de reuniones sin ningún bot en la llamada."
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
        "label": "¿Qué es Hex?",
        "anchor": "what-is-hex"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Hex",
        "anchor": "setup"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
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
            "text": "Hex es una app de dictado con tecla pulsada que transcribe la voz en el dispositivo y pega el texto en la aplicación activa."
          },
          {
            "type": "plain-terms",
            "text": "Mantén una tecla, habla, suéltala y tus palabras aparecen donde estabas escribiendo."
          }
        ],
        "items": [
          "Mantenimiento: la versión 3.9.1 es del 19 de diciembre de 2026 y el repositorio tenía cambios el 25 de diciembre de 2026, así que no procede aviso de abandono.",
          "Fabricante: Anomaly Innovations, Inc., San Francisco.",
          "Incluye grabación de reuniones con transcripción, desactivada hasta que la actives.",
          "Extras: línea de comandos, API local y un servidor MCP de solo lectura."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, el repositorio y las notas de versión del proyecto. PromptQuorum no ha ejecutado ni medido Hex, así que no valora precisión ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Descarga del modelo.** El modelo de voz no viene en el instalador; se descarga en el primer arranque y luego el dictado funciona sin conexión.",
          "**Requisitos.** Mac: chip de Apple y macOS 15 o posterior. Windows 10 u 11; en x64 hace falta AVX2. Linux: glibc 2.36 o posterior, un controlador Vulkan para la ventana y AVX2 en x86_64.",
          "**Scripts sin protección.** El archivo [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) del proyecto indica que los comandos propios y las dependencias npm no están aislados.",
          "**Versiones frecuentes.** Según el registro de cambios, la 3.9.0 se cerraba al abrirse en macOS 15 y la 3.9.1 lo arregló.",
          "**Avisos al instalar.** El proyecto señala que Windows SmartScreen puede advertir y que Android requiere un APK fuera de Google Play."
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "¿Qué es Hex?",
        "content": [
          "**Hex es ante todo una herramienta de dictado: mantén un atajo, habla, suelta y el texto se pega en el cursor.** El ajuste «Output» puede aplicar después sustituciones de palabras, limpiezas integradas, tus propios scripts o una reescritura opcional mediante OpenCode, con pasos distintos según la aplicación o la web. No lo confundas con otros productos llamados Hex."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Las descargas oficiales están en la [web de Hex](https://anoma.ly/hex/); no hay nada que comprar.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "[Página de descarga](https://anoma.ly/hex/mac): DMG o cask de Homebrew"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Instalador x64 o ARM64](https://anoma.ly/hex/windows), sin permisos de administrador"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[Script de instalación, .deb, .rpm, Nix o AUR](https://anoma.ly/hex/linux)"
          },
          {
            "Opción": "iPhone y Android",
            "Cómo conseguirlo": "App Store (iOS 18 o posterior); [APK de vista previa para Android](https://anoma.ly/hex/android) (Android 12 o posterior)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex), MIT"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy), que solo cubre las apps de iPhone y Android"
          }
        ],
        "note": "El proyecto publica un registro de cambios y versiones de desarrollo aparte; usa la estable salvo que quieras probar novedades."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Hex",
        "numberedItems": [
          "**Descarga** Hex para tu sistema en [anoma.ly/hex](https://anoma.ly/hex/). En Mac también sirve `brew install --cask anomalyco/tap/hex`; en Linux hay script de instalación, .deb, .rpm, Nix y AUR.",
          "**Abre Hex** y concede los permisos que pide.",
          "**Deja que se descargue el modelo de voz** en el primer arranque.",
          "**Mantén el atajo** (Option en Mac, Alt izquierdo en Windows), habla y suelta. El texto se pega en la app activa.",
          "**Si quieres, elige otro modelo** en Ajustes o añade tu propio archivo GGUF."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Además del dictado, Hex ofrece lo siguiente según el proyecto.**"
        ],
        "items": [
          "**Modelos de voz.** En inglés viene Parakeet Unified English, que escribe mientras hablas. También ofrece Parakeet v3, Whisper large-v3-turbo, Qwen3-ASR y otros, y admite tu propio archivo GGUF.",
          "**Vocabulario e historial.** Una lista de nombres que Hex debe reconocer y un historial de dictados con búsqueda.",
          "**Reuniones.** Graba el micrófono y el audio del sistema, sin bots en la llamada, y etiqueta las dos partes como «You» y «Them». Avisa a los demás antes de grabar; las normas de consentimiento varían según el país.",
          "**Para desarrolladores.** `hex transcribe` procesa audio y vídeo; `hex mcp` permite que agentes de programación lean tus reuniones grabadas."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Pegar otra vez.** «Paste Last» repite el último dictado: Option-Mayús-V en Mac, Ctrl+Alt+V en Windows.",
          "**Transcribir una grabación.** `hex transcribe meeting.m4a` muestra la transcripción; también lee WAV, MP3, FLAC, MP4 y MOV.",
          "**Buscar lo dictado.** `hex history --since 7d --json` lista los dictados de la última semana.",
          "**Leer una reunión.** Activa Meetings y ejecuta `hex meetings show latest --md`.",
          "**Dar tus reuniones a un agente.** `claude mcp add hex -- hex mcp` conecta el servidor MCP de solo lectura con Claude Code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, el audio no se guarda por defecto, el historial de dictado se conserva 7 días y la aplicación no tiene telemetría.** En la configuración estándar no habría cuenta ni transcripción en la nube.",
          "Dos extras cambian esto. La reescritura con OpenCode y «Annotate» entregan lo que dictas o capturas a tu instalación de OpenCode; que siga en local depende del modelo que tengas allí. El repositorio describe además una función «Remote Dictation» en Labs, desactivada por defecto, que envía la voz a un servicio remoto que elijas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del proyecto. No se halló una política de privacidad propia de la app de escritorio."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Seguir en la 3.9.0 con macOS 15.** Según las notas de versión se cerraba al abrirse; la 3.9.1 lo corrige.",
          "**Olvidar el controlador Vulkan en Linux.** La ventana de Hex lo necesita; según el proyecto basta uno por software.",
          "**Esperar nombres de hablantes en las reuniones.** Hex etiqueta tu micrófono como «You» y a los demás como «Them».",
          "**Atascado en «Enabling…» en Windows.** Un aviso de un usuario sobre la inicialización del micrófono [sigue abierto](https://github.com/anomalyco/hex/issues/988); la 3.9.1 corrigió otro bloqueo en PC donde Vulkan no listaba ninguna GPU."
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
            "Aplicación": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Dictado con tecla pulsada más sencillo, con Whisper o Parakeet"
          },
          {
            "Aplicación": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Permite elegir entre modelos locales y un proveedor en la nube"
          },
          {
            "Aplicación": "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Solo Mac: dictado, transcripción de archivos y reuniones"
          },
          {
            "Aplicación": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Centrado en reuniones, con separación de hablantes y resúmenes"
          }
        ],
        "note": "Elige Hex por sus muchas plataformas y scripts; si solo quieres dictar, basta una app más simple."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas admite Hex?",
            "a": "Depende del modelo: el proyecto indica 25 idiomas europeos para Parakeet v3, chino y 29 más para Qwen3-ASR y «casi cualquier idioma» para Whisper large-v3-turbo."
          },
          {
            "q": "¿Distingue a los participantes de una reunión?",
            "a": "No por defecto: según el proyecto, los interlocutores remotos no se separan. Las notas de versión mencionan una separación de hablantes en pruebas en Labs."
          },
          {
            "q": "¿Necesito tarjeta gráfica?",
            "a": "No, según las páginas de Windows y Linux: Hex usa la GPU mediante Vulkan cuando puede y la CPU cuando no."
          },
          {
            "q": "¿Dónde informo de un fallo?",
            "a": "En las [incidencias de GitHub](https://github.com/anomalyco/hex/issues). Hay usuarios que informan de fallos, como un caso en Windows atascado en «Enabling…» que seguía abierto al revisarlo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Hex encaja si quieres dictar gratis en Mac, Windows, Linux y móvil, con scripts para quien los necesite. Deja los extras desactivados si nada debe salir del equipo y trata cualquier script o paquete añadido como un programa que ejecutas tú."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Hex](https://anoma.ly/hex/) y su [llms.txt](https://anoma.ly/hex/llms.txt): funciones, plataformas y precio.",
          "[Repositorio en GitHub](https://github.com/anomalyco/hex): README, versiones y licencia.",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md): scripts sin sandbox.",
          "[Registro de cambios](https://anoma.ly/hex/changelog): correcciones de la 3.9.1.",
          "[Términos de Anomaly](https://anoma.ly/terms): nombre y dirección de la empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Handy](/es/power-local-llm/handy-review): dictado de código abierto con tecla pulsada.",
          "[Análisis de OpenWhispr](/es/power-local-llm/openwhispr-review): dictado y notas de reuniones.",
          "[Análisis de MacParakeet](/es/power-local-llm/macparakeet-review): dictado local en Mac.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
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
    "title": "Hex Review: ditado local grátis no Mac, Windows e Linux",
    "seoTitle": "Hex Review: ditado local grátis no Mac, Windows e Linux",
    "intro": "Hex é um aplicativo de ditado por voz gratuito, com licença MIT, da [Anomaly](https://anoma.ly/hex/) para Mac, Windows, Linux, iPhone e Android. Você segura uma tecla, fala, e um modelo de voz na sua própria máquina escreve o texto onde está o cursor. A versão 3.9.1 saiu em 19 de dezembro de 2026.",
    "metaDescription": "O Hex transforma fala em texto no seu próprio aparelho: ditado grátis e de código aberto para Mac, Windows, Linux e celulares, sem conta e sem limite.",
    "twitterDescription": "Hex Review: ditado local grátis que escreve onde está o cursor. Instalação, requisitos, comandos do dia a dia e transcrição de reuniões.",
    "audience": "Para quem quer ditar em qualquer aplicativo sem mandar áudio para a nuvem e conhecer os limites antes de instalar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex ditado por voz",
    "targetKeywords": [
      "Hex ditado por voz",
      "aplicativo de ditado hex",
      "anomaly hex",
      "programa de ditado local",
      "voz para texto offline mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**O Hex oferece ditado por voz grátis que roda no seu próprio aparelho, no Mac, Windows, Linux, iPhone e Android, sem conta e sem limite de palavras, segundo a desenvolvedora Anomaly.** Segure uma tecla, fale e, após baixar o modelo uma vez, o texto aparece no cursor.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Hex?",
        "answer": "Porque um único app grátis com licença MIT cobre Mac, Windows, Linux, iPhone e Android e, segundo a Anomaly, um modelo baixado transcreve a fala na sua máquina, sem conta e sem limite de palavras. Extras opcionais podem passar texto ou áudio a outros programas ou serviços.",
        "bullets": [
          "Sem conta, sem assinatura e sem limite de palavras, segundo a desenvolvedora.",
          "O ditado funciona offline depois de baixar o modelo.",
          "Transcrição de reuniões sem robô entrando na chamada."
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
        "label": "O que é o Hex?",
        "anchor": "what-is-hex"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Hex",
        "anchor": "setup"
      },
      {
        "label": "O que ele faz",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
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
            "text": "O Hex é um app de ditado com tecla pressionada que transcreve a fala no aparelho e cola o texto no aplicativo em uso."
          },
          {
            "type": "plain-terms",
            "text": "Segure uma tecla, fale, solte, e suas palavras aparecem onde você estava digitando."
          }
        ],
        "items": [
          "Manutenção: a versão 3.9.1 é de 19 de dezembro de 2026 e o repositório recebia commits em 25 de dezembro de 2026, portanto não há aviso de abandono.",
          "Fabricante: Anomaly Innovations, Inc., São Francisco.",
          "Inclui gravação de reuniões com transcrição, desligada até você ativar.",
          "Extras: linha de comando, API local e um servidor MCP somente leitura."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no repositório e nas notas de versão do projeto. A PromptQuorum não executou nem mediu o Hex, então não avalia precisão nem velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Download do modelo.** O modelo de voz não vem no instalador; é baixado na primeira execução e depois o ditado funciona offline.",
          "**Requisitos.** Mac: chip da Apple e macOS 15 ou mais recente. Windows 10 ou 11; em x64 é preciso AVX2. Linux: glibc 2.36 ou mais recente, driver Vulkan para a janela e AVX2 em x86_64.",
          "**Scripts sem proteção.** O arquivo [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) do projeto informa que comandos personalizados e dependências npm não rodam em sandbox.",
          "**Versões frequentes.** Segundo o changelog, a 3.9.0 fechava ao abrir no macOS 15 e a 3.9.1 corrigiu isso.",
          "**Avisos na instalação.** O projeto diz que o Windows SmartScreen pode alertar e que no Android é preciso um APK fora do Google Play."
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "O que é o Hex?",
        "content": [
          "**O Hex é antes de tudo uma ferramenta de ditado: segure um atalho, fale, solte, e o texto é colado no cursor.** A opção \"Output\" pode então aplicar substituições de palavras, limpezas internas, seus próprios scripts ou uma reescrita opcional via OpenCode, com etapas diferentes por app ou site. Não o confunda com outros produtos chamados Hex."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Os downloads oficiais ficam no [site do Hex](https://anoma.ly/hex/); não há nada para comprar.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac",
            "Como obter": "[Página de download](https://anoma.ly/hex/mac): DMG ou cask do Homebrew"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Instalador x64 ou ARM64](https://anoma.ly/hex/windows), sem permissão de administrador"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Script de instalação, .deb, .rpm, Nix ou AUR](https://anoma.ly/hex/linux)"
          },
          {
            "Opção": "iPhone e Android",
            "Como obter": "App Store (iOS 18 ou mais recente); [APK de prévia para Android](https://anoma.ly/hex/android) (Android 12 ou mais recente)"
          },
          {
            "Opção": "Site",
            "Como obter": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex), MIT"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy), que cobre apenas os apps de iPhone e Android"
          }
        ],
        "note": "O projeto publica um changelog e versões de desenvolvimento separadas; prefira a estável, a menos que queira testar novidades."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Hex",
        "numberedItems": [
          "**Baixe** o Hex para o seu sistema em [anoma.ly/hex](https://anoma.ly/hex/). No Mac também vale `brew install --cask anomalyco/tap/hex`; no Linux há script de instalação, .deb, .rpm, Nix e AUR.",
          "**Abra o Hex** e conceda as permissões pedidas.",
          "**Deixe o modelo de voz baixar** na primeira execução.",
          "**Segure o atalho** (Option no Mac, Alt esquerdo no Windows), fale e solte. O texto é colado no app em foco.",
          "**Se quiser, escolha outro modelo** nos ajustes ou adicione seu arquivo GGUF."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Além do ditado, o Hex oferece o seguinte, segundo o projeto.**"
        ],
        "items": [
          "**Modelos de voz.** Para inglês o padrão é o Parakeet Unified English, que escreve enquanto você fala. Há também Parakeet v3, Whisper large-v3-turbo, Qwen3-ASR e outros, além do seu próprio arquivo GGUF.",
          "**Vocabulário e histórico.** Uma lista de nomes que o Hex deve reconhecer e um histórico pesquisável de ditados.",
          "**Reuniões.** Grava o microfone e o áudio do sistema, sem bot na chamada, e identifica os dois lados como \"You\" e \"Them\". Avise os participantes antes de gravar; as regras de consentimento variam conforme o país.",
          "**Para desenvolvedores.** `hex transcribe` processa arquivos de áudio e vídeo; `hex mcp` permite que agentes de código leiam suas reuniões gravadas."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Colar de novo.** «Paste Last» repete o último ditado: Option-Shift-V no Mac, Ctrl+Alt+V no Windows.",
          "**Transcrever uma gravação.** `hex transcribe meeting.m4a` mostra a transcrição; também lê WAV, MP3, FLAC, MP4 e MOV.",
          "**Buscar o que você ditou.** `hex history --since 7d --json` lista os ditados da última semana.",
          "**Ler uma reunião.** Ative Meetings e rode `hex meetings show latest --md`.",
          "**Dar suas reuniões a um agente.** `claude mcp add hex -- hex mcp` conecta o servidor MCP somente leitura ao Claude Code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, o áudio não é salvo por padrão, o histórico de ditado fica 7 dias e o app não tem telemetria.** Na configuração padrão não haveria conta nem transcrição na nuvem.",
          "Dois extras mudam esse quadro. A reescrita via OpenCode e o \"Annotate\" repassam o que você dita ou captura à sua instalação do OpenCode; continuar local depende do modelo configurado nela. O repositório também descreve um recurso \"Remote Dictation\" nos Labs, desligado por padrão, que envia a fala a um serviço remoto que você escolher."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. Não foi encontrada uma política de privacidade própria do app de desktop."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Ficar na 3.9.0 no macOS 15.** Segundo as notas da versão, ela fechava ao abrir; a 3.9.1 corrigiu isso.",
          "**Esquecer o driver Vulkan no Linux.** A janela do Hex precisa de um; segundo o projeto, um driver por software funciona.",
          "**Esperar nomes de falantes nas reuniões.** O Hex marca seu microfone como «You» e os demais como «Them».",
          "**Travado em «Enabling…» no Windows.** Um relato de usuário sobre a inicialização do microfone [segue aberto](https://github.com/anomalyco/hex/issues/988); a 3.9.1 corrigiu outro travamento em PCs onde o Vulkan não listava GPU."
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
            "Aplicativo": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ditado com tecla pressionada mais simples, com Whisper ou Parakeet"
          },
          {
            "Aplicativo": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Permite escolher entre modelos locais e um provedor na nuvem"
          },
          {
            "Aplicativo": "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Só para Mac: ditado, transcrição de arquivos e reuniões"
          },
          {
            "Aplicativo": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Focado em reuniões, com separação de falantes e resumos"
          }
        ],
        "note": "Escolha o Hex pelas muitas plataformas e scripts; se quer só ditar, um app mais simples basta."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas o Hex cobre?",
            "a": "Depende do modelo: o projeto cita 25 línguas europeias no Parakeet v3, chinês e mais 29 no Qwen3-ASR e \"quase qualquer idioma\" no Whisper large-v3-turbo."
          },
          {
            "q": "Ele separa os participantes de uma reunião?",
            "a": "Não por padrão: segundo o projeto, os interlocutores remotos não são separados. As notas de versão citam uma separação de falantes em teste nos Labs."
          },
          {
            "q": "Preciso de placa de vídeo?",
            "a": "Não, segundo as páginas de Windows e Linux: o Hex usa a GPU via Vulkan quando pode e a CPU quando não."
          },
          {
            "q": "Onde relatar um problema?",
            "a": "Nas [issues do GitHub](https://github.com/anomalyco/hex/issues). Usuários relatam falhas ali, como um caso no Windows travado em \"Enabling…\" que seguia aberto na nossa consulta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Hex serve para quem quer ditar de graça no Mac, Windows, Linux e celular, com scripts para quem precisar. Deixe os extras desligados se nada deve sair do aparelho e trate qualquer script ou pacote adicionado como um programa que você mesmo executa."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Hex](https://anoma.ly/hex/) e seu [llms.txt](https://anoma.ly/hex/llms.txt): recursos, plataformas e preço.",
          "[Repositório no GitHub](https://github.com/anomalyco/hex): README, versões e licença.",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md): scripts sem sandbox.",
          "[Changelog](https://anoma.ly/hex/changelog): correções da 3.9.1.",
          "[Termos da Anomaly](https://anoma.ly/terms): nome e endereço da empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Handy](/pt/power-local-llm/handy-review): ditado de código aberto com tecla pressionada.",
          "[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review): ditado e notas de reunião.",
          "[Análise do MacParakeet](/pt/power-local-llm/macparakeet-review): ditado local no Mac.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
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
    "title": "Hexレビュー：Mac・Win・Linux対応の無料音声入力",
    "seoTitle": "Hexレビュー：Mac・Win・Linux対応の無料音声入力",
    "intro": "Hexは、[Anomaly](https://anoma.ly/hex/)が提供する無料・MITライセンスの音声入力アプリで、Mac、Windows、Linux、iPhone、Androidに対応します。キーを押しながら話すと、端末上の音声モデルがカーソル位置に文字を入力します。バージョン3.9.1は2026年12月19日に公開されました。",
    "metaDescription": "Hexは音声を自分の端末で文字にする無料のオープンソース音声入力アプリです。Mac、Windows、Linux、スマートフォン対応。アカウントも文字数制限も不要です。",
    "twitterDescription": "Hexレビュー：カーソル位置に入力できる無料のローカル音声入力。導入手順、動作要件、よく使うコマンド、会議の文字起こしを解説します。",
    "audience": "音声をクラウドに送らずにどのアプリでも口述入力したい方、導入前に制限を知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex 音声入力",
    "targetKeywords": [
      "Hex 音声入力",
      "Hex ディクテーション アプリ",
      "anomaly hex",
      "ローカル 音声入力 ソフト",
      "オフライン 文字起こし mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**Hexは、Mac、Windows、Linux、iPhone、Androidで使える無料の音声入力で、開発元Anomalyによれば自分の端末上で動き、アカウントも単語数の上限もありません。** キーを押して話すと、最初に一度モデルをダウンロードした後は、カーソル位置に文字が入ります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Hexを試す理由は？",
        "answer": "無料・MITライセンスのアプリ一つでMac、Windows、Linux、iPhone、Androidに対応し、Anomalyによればダウンロードしたモデルが端末上で音声を文字にし、アカウントも単語数の上限もないためです。任意の追加機能はテキストや音声を他のソフトやサービスに渡す場合があります。",
        "bullets": [
          "開発元によれば、アカウント・定額料金・単語数制限なし。",
          "モデルのダウンロード後はオフラインで音声入力できます。",
          "ボットを通話に参加させずに会議を文字起こし。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に確認すること",
        "anchor": "before-you-install"
      },
      {
        "label": "Hexとは",
        "anchor": "what-is-hex"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Hexの導入手順",
        "anchor": "setup"
      },
      {
        "label": "できること",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage"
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
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "Hexは、キーを押している間の音声を端末上で文字起こしし、使用中のアプリに貼り付ける音声入力アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "キーを押して話し、離すと、入力していた場所に言葉が現れます。"
          }
        ],
        "items": [
          "保守状況：3.9.1は2026年12月19日公開で、2026年12月25日にもコミットがあり、更新停止の警告は該当しません。",
          "提供元：Anomaly Innovations, Inc.（サンフランシスコ）。",
          "会議の録音と文字起こし機能があり、有効にするまではオフです。",
          "ほかにコマンドライン、ローカルAPI、読み取り専用のMCPサーバーがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、リポジトリ、リリースノートに基づきます。PromptQuorumはHexを実行・計測しておらず、精度と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に確認すること",
        "items": [
          "**モデルのダウンロード。** 音声モデルはインストーラーに含まれず、初回起動時に取得します。その後はオフラインで入力できます。",
          "**動作環境。** MacはApple SiliconとmacOS 15以降。Windows 10/11（x64はAVX2が必要）。Linuxはglibc 2.36以降、画面表示用のVulkanドライバー、x86_64ではAVX2。",
          "**スクリプトは保護されません。** 公式の[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md)は、独自コマンドとnpm依存パッケージがサンドボックス化されていないと明記しています。",
          "**更新が速い。** 変更履歴によると3.9.0はmacOS 15で起動時に終了し、3.9.1で修正されました。",
          "**インストール時の警告。** Windows SmartScreenが警告する場合があり、AndroidはGoogle Play外のAPKが必要だと案内されています。"
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "Hexとは",
        "content": [
          "**Hexはまず音声入力ツールです。ショートカットを押して話し、離すと、カーソル位置にテキストが貼り付けられます。** 「Output」設定で、単語の置換、内蔵の整形、自作スクリプト、OpenCodeによる任意の書き換えを続けて実行でき、アプリやサイトごとに手順を変えられます。同じHexという名前の別製品と混同しないでください。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**公式ダウンロードは[Hexの公式サイト](https://anoma.ly/hex/)にあり、購入するものはありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac",
            "入手方法": "[ダウンロードページ](https://anoma.ly/hex/mac)：DMGまたはHomebrew cask"
          },
          {
            "項目": "Windows",
            "入手方法": "[x64・ARM64用インストーラー](https://anoma.ly/hex/windows)（管理者権限不要）"
          },
          {
            "項目": "Linux",
            "入手方法": "[インストールスクリプト、.deb、.rpm、Nix、AUR](https://anoma.ly/hex/linux)"
          },
          {
            "項目": "iPhone・Android",
            "入手方法": "App Store（iOS 18以降）、[Android向けプレビュー版APK](https://anoma.ly/hex/android)（Android 12以降）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex)、MIT"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy)（対象はiPhoneとAndroidアプリのみ）"
          }
        ],
        "note": "変更履歴と開発版が別に公開されています。新機能を試すのでなければ安定版を選んでください。"
      },
      "setup": {
        "id": "setup",
        "title": "Hexの導入手順",
        "numberedItems": [
          "**ダウンロード：**[anoma.ly/hex](https://anoma.ly/hex/)から自分のOS版を入手します。Macでは`brew install --cask anomalyco/tap/hex`も使えます。Linuxはインストールスクリプト、.deb、.rpm、Nix、AURがあります。",
          "**Hexを開き**、求められる権限を許可します。",
          "**初回起動時**は音声モデルのダウンロードを待ちます。",
          "**ショートカットを押したまま**（Macは Option、Windowsは左Alt）話して離すと、使用中のアプリに文字が貼り付けられます。",
          "**必要なら**設定で別のモデルを選ぶか、自分のGGUFファイルを追加します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**開発元によると、音声入力のほかに次の機能があります。**"
        ],
        "items": [
          "**音声モデル。** 英語の既定は話しながら文字が出るParakeet Unified Englishです。Parakeet v3、Whisper large-v3-turbo、Qwen3-ASRなども選べ、自分のGGUFファイルも追加できます。",
          "**語彙と履歴。** 認識させたい名前の一覧と、検索できる入力履歴があります。",
          "**会議。** マイクとシステム音声を録音するため通話にボットは参加せず、双方を「You」「Them」と表示します。録音前に相手に知らせてください。同意の要件は国や地域で異なります。",
          "**開発者向け。** `hex transcribe`で音声・動画ファイルを処理でき、`hex mcp`でコーディングエージェントが録音した会議を読めます。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使い方の例",
        "items": [
          "**もう一度貼り付け。** Paste Lastで直前の入力を再挿入（MacはOption-Shift-V、WindowsはCtrl+Alt+V）。",
          "**録音を文字起こし。** `hex transcribe meeting.m4a`で文字起こしを表示します。WAV、MP3、FLAC、MP4、MOVも読めます。",
          "**過去の入力を検索。** `hex history --since 7d --json`で直近1週間分を一覧表示します。",
          "**会議を読む。** Meetingsを有効にして`hex meetings show latest --md`を実行します。",
          "**エージェントに会議を渡す。** `claude mcp add hex -- hex mcp`で読み取り専用のMCPサーバーをClaude Codeに接続します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によれば、音声は既定で保存されず、入力履歴の保持は既定で7日間、テレメトリもありません。** 標準設定ではアカウントもクラウド文字起こしも不要とされています。",
          "2つの追加機能は事情が異なります。OpenCodeによる書き換えと「Annotate」は、入力や画面キャプチャをOpenCodeに渡すため、ローカルにとどまるかはそこで設定したモデル次第です。またリポジトリには、Labsの「Remote Dictation」（既定はオフ）が選んだリモートサービスへ音声を送ると記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。デスクトップ版専用のプライバシーポリシーは見つかりませんでした。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**macOS 15で3.9.0を使い続ける。** リリースノートによると起動時に終了する不具合があり、3.9.1で修正されました。",
          "**LinuxでVulkanドライバーを入れない。** Hexのウィンドウに必要で、開発元によればソフトウェアドライバーでも動きます。",
          "**会議で話者名を期待する。** 自分のマイクは「You」、それ以外はすべて「Them」と表示されます。",
          "**Windowsで「Enabling…」から進まない。** マイク初期化に関するユーザー報告が[未解決](https://github.com/anomalyco/hex/issues/988)です。3.9.1は、VulkanがGPUを一覧しないPCでの別の停止を修正しました。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "WhisperかParakeetを使う、よりシンプルなプッシュ・トゥ・トーク入力"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応環境": "Mac、Windows、Linux、iPhone",
            "価格・ライセンス": "フリーミアム / MIT",
            "主な違い": "ローカルモデルとクラウド事業者を選べる"
          },
          {
            "アプリ": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "無料 / GPL-3.0",
            "主な違い": "Mac専用。音声入力、ファイル文字起こし、会議録音"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "フリーミアム / MIT",
            "主な違い": "会議向けで話者分離と要約に対応"
          }
        ],
        "note": "多くの環境とスクリプトを求めるならHex、入力だけならシンプルなアプリで十分です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日本語は使えますか？",
            "a": "開発元はWhisper large-v3-turboを「ほぼあらゆる言語」に対応するとしています。日本語で使うなら設定でこのモデルを選び、自分の声で精度を確かめてください。当サイトは日本語入力を検証していません。"
          },
          {
            "q": "会議の話者を区別できますか？",
            "a": "既定ではできません。開発元によれば相手側の話者は分離されません。リリースノートにはLabsでの話者分離の試験が記載されています。"
          },
          {
            "q": "グラフィックボードは必要ですか？",
            "a": "いいえ。WindowsとLinuxのページによれば、可能な場合はVulkan経由でGPUを、できない場合はCPUを使います。"
          },
          {
            "q": "不具合はどこに報告しますか？",
            "a": "[GitHubのIssue](https://github.com/anomalyco/hex/issues)です。確認時点では、Windowsで「Enabling…」のまま止まるという利用者の報告が未解決でした。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Hexは、Mac、Windows、Linux、スマートフォンで無料の音声入力を使いたい方に向き、必要ならスクリプトで拡張できます。端末の外に何も出したくない場合は追加機能をオフにし、追加するスクリプトやパッケージは自分で実行するプログラムと同じように扱ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Hex公式サイト](https://anoma.ly/hex/)と[llms.txt](https://anoma.ly/hex/llms.txt)：機能、対応環境、価格。",
          "[GitHubリポジトリ](https://github.com/anomalyco/hex)：README、リリース、ライセンス。",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md)：スクリプトは非サンドボックス。",
          "[変更履歴](https://anoma.ly/hex/changelog)：3.9.1の修正。",
          "[Anomalyの利用規約](https://anoma.ly/terms)：会社名と所在地。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Handyレビュー](/ja/power-local-llm/handy-review)：オープンソースの音声入力。",
          "[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review)：音声入力と会議メモ。",
          "[MacParakeetレビュー](/ja/power-local-llm/macparakeet-review)：Macのローカル音声入力。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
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
    "title": "Hex 评测：Mac/Windows/Linux 免费本地听写",
    "seoTitle": "Hex 评测：Mac/Windows/Linux 免费本地听写",
    "intro": "Hex 是 [Anomaly](https://anoma.ly/hex/) 推出的免费语音输入应用，采用 MIT 许可证，支持 Mac、Windows、Linux、iPhone 和 Android。按住按键说话，本机语音模型会把文字输入到光标处。3.9.1 版本发布于 2026年12月19日。",
    "metaDescription": "Hex 在你自己的设备上把语音转成文字：免费开源的听写工具，支持 Mac、Windows、Linux 和手机，开发方称无需账号、没有字数上限。",
    "twitterDescription": "Hex 评测：免费本地听写，文字直接输入到光标处。含安装步骤、系统要求、常用命令和会议转写。",
    "audience": "适合想在任意应用中语音输入、又不希望音频上传云端，并想在安装前了解限制的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex 语音输入",
    "targetKeywords": [
      "Hex 语音输入",
      "Hex 听写应用",
      "anomaly hex",
      "本地语音输入软件",
      "离线语音转文字 mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**Hex 是在本机运行的免费语音输入工具，支持 Mac、Windows、Linux、iPhone 和 Android，开发方 Anomaly 称无需账号、没有字数上限。** 按住按键说话，首次下载模型之后，文字就会出现在光标处。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 Hex？",
        "answer": "一款免费、MIT 许可的应用即可覆盖 Mac、Windows、Linux、iPhone 和 Android；据 Anomaly 介绍，下载的模型在本机转写语音，无需账号，也没有字数上限。可选功能可能会把文字或音频交给其他软件或服务。",
        "bullets": [
          "开发方称无账号、无订阅、无字数上限。",
          "下载模型后可离线听写。",
          "无需机器人加入通话即可转写会议。"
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
        "label": "Hex 是什么？",
        "anchor": "what-is-hex"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "Hex 安装步骤",
        "anchor": "setup"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见问题与误区",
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
        "label": "资料来源",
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
            "text": "Hex 是按住按键即可说话的听写应用，在设备上转写语音并把文字粘贴到当前应用。"
          },
          {
            "type": "plain-terms",
            "text": "按住按键，说话，松开，文字就出现在你正在输入的位置。"
          }
        ],
        "items": [
          "维护情况：3.9.1 发布于 2026年12月19日，仓库在 2026年12月25日仍有提交，因此无需停更提醒。",
          "开发方：Anomaly Innovations, Inc.，位于旧金山。",
          "附带会议录音与转写功能，默认关闭，需手动开启。",
          "另有命令行、本地 API 和只读 MCP 服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目官网、代码仓库和版本说明。PromptQuorum 未运行或测量 Hex，因此不评价准确度和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**模型下载。** 安装包不含语音模型，首次运行时下载，之后听写可离线使用。",
          "**系统要求。** Mac 需 Apple 芯片和 macOS 15 或更高版本；Windows 10 或 11，x64 需要 AVX2；Linux 需 glibc 2.36 或更高、用于窗口的 Vulkan 驱动，x86_64 需 AVX2。",
          "**脚本没有隔离。** 项目的 [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) 说明自定义命令处理器和 npm 依赖不在沙盒中。",
          "**版本更新快。** 更新日志称 3.9.0 在 macOS 15 上启动即退出，3.9.1 已修复。",
          "**安装时的提示。** 项目称 Windows SmartScreen 可能发出警告，Android 需从 Google Play 之外安装 APK。"
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "Hex 是什么？",
        "content": [
          "**Hex 首先是一款听写工具：按住快捷键说话，松开后文字粘贴到光标处。** 在“Output”设置中，还可以依次执行词语替换、内置清理、自定义脚本，或通过 OpenCode 进行可选改写，并按应用或网站设置不同步骤。请勿与其他同名的 Hex 产品混淆。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**官方下载位于 [Hex 官网](https://anoma.ly/hex/)，无需购买任何东西。**"
        ],
        "columns": [
          "选项",
          "获取方法"
        ],
        "rows": [
          {
            "选项": "Mac",
            "获取方法": "[下载页面](https://anoma.ly/hex/mac)：DMG 或 Homebrew cask"
          },
          {
            "选项": "Windows",
            "获取方法": "[x64 或 ARM64 安装程序](https://anoma.ly/hex/windows)，无需管理员权限"
          },
          {
            "选项": "Linux",
            "获取方法": "[安装脚本、.deb、.rpm、Nix 或 AUR](https://anoma.ly/hex/linux)"
          },
          {
            "选项": "iPhone 和 Android",
            "获取方法": "App Store（iOS 18 或更高）；[Android 预览版 APK](https://anoma.ly/hex/android)（Android 12 或更高）"
          },
          {
            "选项": "官网",
            "获取方法": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "选项": "源代码",
            "获取方法": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex)，MIT"
          },
          {
            "选项": "隐私政策",
            "获取方法": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy)，仅适用于 iPhone 和 Android 应用"
          }
        ],
        "note": "项目另外发布更新日志和开发版；若不想测试新功能，请选择稳定版。"
      },
      "setup": {
        "id": "setup",
        "title": "Hex 安装步骤",
        "numberedItems": [
          "**下载：**从 [anoma.ly/hex](https://anoma.ly/hex/) 获取对应系统版本。Mac 也可运行 `brew install --cask anomalyco/tap/hex`；Linux 提供安装脚本、.deb、.rpm、Nix 和 AUR。",
          "**打开 Hex**，授予它请求的权限。",
          "**首次启动**时等待语音模型下载完成。",
          "**按住快捷键**（Mac 为 Option，Windows 为左 Alt）说话后松开，文字会粘贴到当前应用。",
          "**可选：**在设置中换用其他模型，或添加自己的 GGUF 文件。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**据项目介绍，除听写外还有以下功能。**"
        ],
        "items": [
          "**语音模型。** 英语默认使用边说边出字的 Parakeet Unified English，也可选择 Parakeet v3、Whisper large-v3-turbo、Qwen3-ASR 等，并可添加自己的 GGUF 文件。",
          "**词汇表与历史。** 可维护需要识别的名称列表，历史听写记录可搜索。",
          "**会议。** 录制麦克风和系统声音，通话中不会加入机器人，双方标记为“You”和“Them”。录音前请告知对方，各地对同意的要求不同。",
          "**面向开发者。** `hex transcribe` 可处理音频和视频文件；`hex mcp` 让编程智能体读取你录下的会议。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**再次粘贴。** Paste Last 重复上一次听写：Mac 为 Option-Shift-V，Windows 为 Ctrl+Alt+V。",
          "**转写录音。** `hex transcribe meeting.m4a` 输出文字稿，也支持 WAV、MP3、FLAC、MP4 和 MOV。",
          "**查找说过的话。** `hex history --since 7d --json` 列出最近一周的听写。",
          "**查看会议。** 开启 Meetings 后运行 `hex meetings show latest --md`。",
          "**让代理读取会议。** `claude mcp add hex -- hex mcp` 把只读 MCP 服务器接入 Claude Code。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称默认不保存音频，听写历史默认保留 7 天，应用内没有遥测。** 标准设置下无需账号，也不做云端转写。",
          "有两类附加功能情况不同。OpenCode 改写和“Annotate”会把听写内容或截图交给你的 OpenCode，是否留在本地取决于其中配置的模型。仓库还记载了 Labs 中默认关闭的“Remote Dictation”功能，它会把语音发送到你选择的远程服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说法。未找到桌面版单独的隐私政策。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见问题与误区",
        "items": [
          "**在 macOS 15 上停留在 3.9.0。** 版本说明称它启动即退出，3.9.1 已修复。",
          "**Linux 上缺少 Vulkan 驱动。** Hex 窗口需要它；项目称软件驱动即可。",
          "**以为会议能识别姓名。** 你的麦克风标记为“You”，其他人一律为“Them”。",
          "**Windows 卡在“Enabling…”。** 一条关于麦克风初始化的用户反馈[仍未关闭](https://github.com/anomalyco/hex/issues/988)；3.9.1 修复的是另一种情况：Vulkan 未列出任何 GPU 时的卡死。"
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
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "更简单的按键听写应用，使用 Whisper 或 Parakeet"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "Mac、Windows、Linux、iPhone",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "可在本地模型与云端服务商之间选择"
          },
          {
            "应用": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "平台": "Mac",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "仅限 Mac：听写、文件转写和会议录音"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "专注会议，支持说话人分离和摘要"
          }
        ],
        "note": "需要多平台和脚本就选 Hex；只想听写的话，更简单的应用就够了。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "支持哪些语言？",
            "a": "取决于模型：项目称 Parakeet v3 支持 25 种欧洲语言，Qwen3-ASR 支持中文等 30 种语言，Whisper large-v3-turbo 支持“几乎任何语言”。"
          },
          {
            "q": "能区分会议中的说话人吗？",
            "a": "默认不能：项目称远端发言人不会被分开。版本说明提到 Labs 中正在试验说话人分离。"
          },
          {
            "q": "需要显卡吗？",
            "a": "不需要。Windows 和 Linux 页面称，Hex 能用时通过 Vulkan 使用 GPU，否则使用 CPU。"
          },
          {
            "q": "在哪里反馈问题？",
            "a": "在 [GitHub Issues](https://github.com/anomalyco/hex/issues)。我们查看时，有用户报告的 Windows 卡在“Enabling…”问题仍未关闭。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Hex 适合想在 Mac、Windows、Linux 和手机上免费语音输入的人，需要时还能用脚本扩展。如果不希望任何内容离开设备，请保持附加功能关闭，并像对待自己运行的程序一样对待添加的脚本和软件包。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Hex 官网](https://anoma.ly/hex/)及其 [llms.txt](https://anoma.ly/hex/llms.txt)：功能、平台和价格。",
          "[GitHub 仓库](https://github.com/anomalyco/hex)：README、版本发布和许可证。",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md)：脚本无沙盒。",
          "[更新日志](https://anoma.ly/hex/changelog)：3.9.1 的修复。",
          "[Anomaly 服务条款](https://anoma.ly/terms)：公司名称与地址。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Handy 评测](/zh/power-local-llm/handy-review)：开源按键听写。",
          "[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review)：听写与会议笔记。",
          "[MacParakeet 评测](/zh/power-local-llm/macparakeet-review)：Mac 本地听写。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "title": "مراجعة Hex: إملاء محلي مجاني على Mac وWindows وLinux",
    "seoTitle": "مراجعة Hex: إملاء محلي مجاني على Mac وWindows وLinux",
    "intro": "Hex تطبيق مجاني للإملاء الصوتي برخصة MIT من [Anomaly](https://anoma.ly/hex/) لأنظمة Mac وWindows وLinux وiPhone وAndroid. تضغط مفتاحًا وتتكلم فيكتب نموذج صوتي على جهازك النص حيث يوجد المؤشر. صدر الإصدار 3.9.1 في 19 ديسمبر 2026.",
    "metaDescription": "يحوّل Hex الكلام إلى نص على جهازك: إملاء مجاني مفتوح المصدر لأنظمة Mac وWindows وLinux والهواتف، بلا حساب وبلا حد للكلمات حسب مطوّره.",
    "twitterDescription": "مراجعة Hex: إملاء محلي مجاني يكتب حيث يوجد المؤشر. خطوات الإعداد والمتطلبات والأوامر ونسخ الاجتماعات.",
    "audience": "لمن يريد الإملاء في أي تطبيق دون إرسال الصوت إلى السحابة ويريد معرفة القيود قبل التثبيت.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Hex للإملاء",
    "targetKeywords": [
      "مراجعة Hex للإملاء",
      "تطبيق Hex للإملاء الصوتي",
      "anomaly hex",
      "برنامج إملاء محلي",
      "تحويل الكلام إلى نص دون اتصال"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**يوفّر Hex إملاءً صوتيًا مجانيًا يعمل على جهازك على Mac وWindows وLinux وiPhone وAndroid، بلا حساب وبلا حد للكلمات حسب مطوّره Anomaly.** اضغط مفتاحًا وتكلّم، وبعد تنزيل النموذج مرة واحدة يظهر النص عند المؤشر.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Hex؟",
        "answer": "لأن تطبيقًا مجانيًا واحدًا برخصة MIT يغطي Mac وWindows وLinux وiPhone وAndroid، وحسب Anomaly ينسخ نموذج منزَّل كلامك على جهازك بلا حساب وبلا حد للكلمات. وقد تمرّر الإضافات الاختيارية النص أو الصوت إلى برامج أو خدمات أخرى.",
        "bullets": [
          "بلا حساب أو اشتراك أو حد للكلمات حسب المطوّر.",
          "يعمل الإملاء دون اتصال بعد تنزيل النموذج.",
          "نسخ الاجتماعات دون أن ينضم روبوت إلى المكالمة."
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
        "label": "ما هو Hex؟",
        "anchor": "what-is-hex"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد Hex",
        "anchor": "setup"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
            "text": "Hex تطبيق إملاء بالضغط على مفتاح ينسخ الكلام على الجهاز ويلصق النص في التطبيق الذي تستخدمه."
          },
          {
            "type": "plain-terms",
            "text": "اضغط المفتاح وتكلم ثم اتركه، فتظهر كلماتك حيث كنت تكتب."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 3.9.1 في 19 ديسمبر 2026 وكان المستودع يتلقى تعديلات في 25 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "الشركة: Anomaly Innovations, Inc. في سان فرانسيسكو.",
          "يتضمن تسجيل الاجتماعات مع نصوصها، وهو متوقف إلى أن تفعّله.",
          "إضافات: سطر أوامر وواجهة برمجية محلية وخادم MCP للقراءة فقط."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى موقع المشروع ومستودعه وملاحظات الإصدارات. لم يشغّل PromptQuorum تطبيق Hex ولم يقِسه، لذا لا نقيّم الدقة ولا السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تنزيل النموذج.** النموذج الصوتي ليس ضمن المثبّت، ويُنزَّل عند أول تشغيل ثم يعمل الإملاء دون اتصال.",
          "**المتطلبات.** على Mac: معالج Apple وmacOS 15 أو أحدث. Windows 10 أو 11، وتحتاج x64 إلى AVX2. على Linux: glibc 2.36 أو أحدث وتعريف Vulkan للنافذة وAVX2 على x86_64.",
          "**السكربتات بلا حماية.** يذكر ملف [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md) أن معالجات الأوامر المخصصة وحزم npm لا تعمل في بيئة معزولة.",
          "**إصدارات متلاحقة.** يفيد سجل التغييرات بأن الإصدار 3.9.0 كان يُغلق عند التشغيل على macOS 15 وأصلحه الإصدار 3.9.1.",
          "**تنبيهات عند التثبيت.** يذكر المشروع أن Windows SmartScreen قد يحذّر، وأن Android يتطلب ملف APK من خارج Google Play."
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "ما هو Hex؟",
        "content": [
          "**Hex أداة إملاء في المقام الأول: اضغط الاختصار وتكلم ثم اتركه فيُلصق النص عند المؤشر.** ويمكن لإعداد \"Output\" بعدها تنفيذ استبدال الكلمات أو تنقيحات مدمجة أو سكربتاتك الخاصة أو إعادة صياغة اختيارية عبر OpenCode، بخطوات مختلفة لكل تطبيق أو موقع. لا تخلط بينه وبين منتجات أخرى تحمل اسم Hex."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**التنزيلات الرسمية على [موقع Hex](https://anoma.ly/hex/)، ولا شيء للشراء.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac",
            "طريقة الحصول عليه": "[صفحة التنزيل](https://anoma.ly/hex/mac): ملف DMG أو Homebrew"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "[مثبّت x64 أو ARM64](https://anoma.ly/hex/windows) دون صلاحيات المدير"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "[سكربت تثبيت أو .deb أو .rpm أو Nix أو AUR](https://anoma.ly/hex/linux)"
          },
          {
            "الخيار": "iPhone وAndroid",
            "طريقة الحصول عليه": "App Store (iOS 18 أو أحدث)؛ [ملف APK تجريبي لنظام Android](https://anoma.ly/hex/android) (Android 12 أو أحدث)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex)، برخصة MIT"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy) وتغطي تطبيقي iPhone وAndroid فقط"
          }
        ],
        "note": "ينشر المشروع سجل تغييرات وإصدارات تطوير منفصلة، فاختر الإصدار المستقر ما لم ترغب في تجربة الجديد."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Hex",
        "numberedItems": [
          "**نزّل** إصدار نظامك من [anoma.ly/hex](https://anoma.ly/hex/). على Mac يمكن أيضًا تشغيل `brew install --cask anomalyco/tap/hex`، ولنظام Linux سكربت تثبيت وحزم .deb و.rpm وNix وAUR.",
          "**افتح Hex** وامنحه الأذونات التي يطلبها.",
          "**انتظر تنزيل نموذج الصوت** عند التشغيل الأول.",
          "**اضغط الاختصار** (Option على Mac وAlt الأيسر على Windows) وتكلّم ثم أفلت، فيُلصق النص في التطبيق النشط.",
          "**اختياريًا** اختر نموذجًا آخر من الإعدادات أو أضف ملف GGUF خاصًا بك."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**إلى جانب الإملاء يقدّم Hex ما يلي حسب المشروع.**"
        ],
        "items": [
          "**نماذج الصوت.** الافتراضي للإنجليزية هو Parakeet Unified English الذي يكتب أثناء الكلام. وتتوفر أيضًا Parakeet v3 وWhisper large-v3-turbo وQwen3-ASR وغيرها، ويمكن إضافة ملف GGUF خاص بك.",
          "**المفردات والسجل.** قائمة بالأسماء التي يجب أن يعرفها Hex وسجل إملاءات قابل للبحث.",
          "**الاجتماعات.** يسجل الميكروفون وصوت النظام دون روبوت في المكالمة، ويسمي الطرفين \"You\" و\"Them\". أخبر الآخرين قبل التسجيل، فقواعد الموافقة تختلف من بلد لآخر.",
          "**للمطورين.** يعالج `hex transcribe` ملفات الصوت والفيديو، ويتيح `hex mcp` لوكلاء البرمجة قراءة اجتماعاتك المسجلة."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "items": [
          "**اللصق مجددًا.** يكرّر Paste Last آخر إملاء: ‏Option-Shift-V على Mac و‏Ctrl+Alt+V على Windows.",
          "**نسخ تسجيل.** يطبع `hex transcribe meeting.m4a` النص، ويقرأ أيضًا WAV وMP3 وFLAC وMP4 وMOV.",
          "**البحث فيما أمليته.** يعرض `hex history --since 7d --json` إملاءات الأسبوع الأخير.",
          "**قراءة اجتماع.** فعّل Meetings ثم شغّل `hex meetings show latest --md`.",
          "**إتاحة اجتماعاتك لوكيل.** يربط `claude mcp add hex -- hex mcp` خادم MCP للقراءة فقط بأداة Claude Code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**بحسب المشروع، لا يُحفظ الصوت افتراضيًا، ويُحتفظ بسجل الإملاء 7 أيام، ولا يجمع التطبيق بيانات استخدام.** ولا يلزم في الإعداد القياسي حساب ولا نسخ سحابي.",
          "تختلف الصورة مع إضافتين. إعادة الصياغة عبر OpenCode وميزة \"Annotate\" تمرران ما تمليه أو تلتقطه إلى إعداد OpenCode لديك، وبقاؤه محليًا يتوقف على النموذج المضبوط هناك. كما يوثق المستودع ميزة \"Remote Dictation\" في قسم Labs، متوقفة افتراضيًا، ترسل الكلام إلى خدمة بعيدة تختارها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم نجد سياسة خصوصية مستقلة لتطبيق سطح المكتب."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**البقاء على 3.9.0 مع macOS 15.** تقول ملاحظات الإصدار إنه كان يُغلق عند التشغيل، وقد أصلح 3.9.1 ذلك.",
          "**إهمال مشغّل Vulkan على Linux.** تحتاجه نافذة Hex، ويقول المشروع إن مشغّلًا برمجيًا يكفي.",
          "**توقّع أسماء المتحدثين في الاجتماعات.** يسمّي Hex ميكروفونك «You» والبقية «Them».",
          "**التوقف عند «Enabling…» في Windows.** بلاغ مستخدم حول تهيئة الميكروفون [ما زال مفتوحًا](https://github.com/anomalyco/hex/issues/988)، وقد أصلح 3.9.1 توقفًا آخر على أجهزة لا يعرض فيها Vulkan أي GPU."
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
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق إملاء أبسط بالضغط على مفتاح مع Whisper أو Parakeet"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "المنصات": "Mac وWindows وLinux وiPhone",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الأساسي": "يتيح الاختيار بين النماذج المحلية ومزود سحابي"
          },
          {
            "التطبيق": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "لنظام Mac فقط: إملاء ونسخ ملفات وتسجيل اجتماعات"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الأساسي": "يركز على الاجتماعات مع فصل المتحدثين والملخصات"
          }
        ],
        "note": "اختر Hex لتعدد المنصات والسكربتات، ويكفيك تطبيق أبسط إن أردت الإملاء فقط."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي يدعمها Hex؟",
            "a": "يتوقف على النموذج: يذكر المشروع 25 لغة أوروبية لنموذج Parakeet v3، والصينية و29 لغة أخرى لنموذج Qwen3-ASR، و\"أي لغة تقريبًا\" لنموذج Whisper large-v3-turbo."
          },
          {
            "q": "هل يميز المتحدثين في الاجتماع؟",
            "a": "ليس افتراضيًا: يقول المشروع إن المتحدثين البعيدين لا يُفصلون. وتشير ملاحظات الإصدار إلى تجربة لفصل المتحدثين في Labs."
          },
          {
            "q": "هل أحتاج إلى بطاقة رسوميات؟",
            "a": "لا، بحسب صفحتي Windows وLinux: يستخدم Hex المعالج الرسومي عبر Vulkan عند الإمكان وإلا المعالج المركزي."
          },
          {
            "q": "أين أبلّغ عن مشكلة؟",
            "a": "عبر [بلاغات GitHub](https://github.com/anomalyco/hex/issues). وكان بلاغ مستخدم عن توقف على Windows عند \"Enabling…\" لا يزال مفتوحًا وقت التحقق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Hex من يريد إملاءً مجانيًا على Mac وWindows وLinux والهاتف، مع سكربتات لمن يحتاجها. أبقِ الإضافات متوقفة إن لم ترد خروج شيء من جهازك، وتعامل مع أي سكربت أو حزمة تضيفها كبرنامج تشغّله بنفسك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Hex](https://anoma.ly/hex/) وملف [llms.txt](https://anoma.ly/hex/llms.txt): الميزات والمنصات والسعر.",
          "[مستودع GitHub](https://github.com/anomalyco/hex): ملف README والإصدارات والرخصة.",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md): السكربتات بلا عزل.",
          "[سجل التغييرات](https://anoma.ly/hex/changelog): إصلاحات الإصدار 3.9.1.",
          "[شروط Anomaly](https://anoma.ly/terms): اسم الشركة وعنوانها."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Handy](/ar/power-local-llm/handy-review): إملاء مفتوح المصدر.",
          "[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review): إملاء وملاحظات اجتماعات.",
          "[مراجعة MacParakeet](/ar/power-local-llm/macparakeet-review): إملاء محلي على Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى."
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
    "title": "Hex 리뷰: Mac·Windows·Linux 무료 로컬 음성 입력",
    "seoTitle": "Hex 리뷰: Mac·Windows·Linux 무료 로컬 음성 입력",
    "intro": "Hex는 [Anomaly](https://anoma.ly/hex/)가 만든 MIT 라이선스의 무료 음성 입력 앱으로 Mac, Windows, Linux, iPhone, Android를 지원합니다. 키를 누른 채 말하면 내 기기의 음성 모델이 커서 위치에 글자를 입력합니다. 3.9.1 버전은 2026년 12월 19일에 출시되었습니다.",
    "metaDescription": "Hex는 내 기기에서 음성을 글자로 바꾸는 무료 오픈 소스 받아쓰기 앱입니다. Mac, Windows, Linux, 스마트폰을 지원하며 계정과 단어 제한이 없습니다.",
    "twitterDescription": "Hex 리뷰: 커서 위치에 바로 입력하는 무료 로컬 받아쓰기. 설치 방법, 요구 사양, 자주 쓰는 명령어, 회의 전사를 정리했습니다.",
    "audience": "음성을 클라우드로 보내지 않고 아무 앱에나 받아쓰기를 하고 싶고, 설치 전에 제약을 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Hex 음성 입력",
    "targetKeywords": [
      "Hex 음성 입력",
      "Hex 받아쓰기 앱",
      "anomaly hex",
      "로컬 음성 인식 프로그램",
      "오프라인 음성 텍스트 변환 mac windows linux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Qwen3-ASR"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "x64",
      "ARM64"
    ],
    "leadAnswerBlock": "**Hex는 Mac, Windows, Linux, iPhone, Android에서 내 기기로 구동하는 무료 음성 입력 앱이며, 개발사 Anomaly에 따르면 계정과 단어 수 제한이 없습니다.** 키를 누른 채 말하면, 처음 한 번 모델을 내려받은 뒤에는 커서 위치에 글자가 입력됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Hex를 써 볼 이유는?",
        "answer": "MIT 라이선스 무료 앱 하나로 Mac, Windows, Linux, iPhone, Android를 지원하고, Anomaly에 따르면 내려받은 모델이 내 기기에서 음성을 전사하며 계정과 단어 제한이 없기 때문입니다. 선택 기능은 텍스트나 음성을 다른 소프트웨어나 서비스에 넘길 수 있습니다.",
        "bullets": [
          "개발사에 따르면 계정, 구독, 단어 수 제한이 없습니다.",
          "모델을 내려받은 뒤에는 오프라인으로 받아쓸 수 있습니다.",
          "봇이 통화에 참여하지 않고 회의를 전사합니다."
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
        "label": "설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Hex란?",
        "anchor": "what-is-hex"
      },
      {
        "label": "다운로드",
        "anchor": "get-it"
      },
      {
        "label": "Hex 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage"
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
        "label": "총평",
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
            "text": "Hex는 키를 누른 채 말하면 기기에서 음성을 받아써 사용 중인 앱에 붙여 넣는 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "키를 누르고 말한 뒤 놓으면, 입력하던 곳에 말한 내용이 나타납니다."
          }
        ],
        "items": [
          "유지 관리: 3.9.1은 2026년 12월 19일에 출시되었고 2026년 12월 25일에도 커밋이 있어 중단 경고는 해당하지 않습니다.",
          "개발사: 샌프란시스코의 Anomaly Innovations, Inc.",
          "회의 녹음과 전사 기능이 포함되며, 켜기 전에는 꺼져 있습니다.",
          "추가로 명령줄, 로컬 API, 읽기 전용 MCP 서버가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 웹사이트, 저장소, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 Hex를 실행하거나 측정하지 않았으므로 정확도와 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전에 확인할 것",
        "items": [
          "**모델 다운로드.** 음성 모델은 설치 파일에 없고 첫 실행 때 내려받으며, 이후에는 오프라인으로 받아쓸 수 있습니다.",
          "**요구 사항.** Mac은 Apple 실리콘과 macOS 15 이상. Windows 10 또는 11이며 x64는 AVX2가 필요합니다. Linux는 glibc 2.36 이상, 창 표시용 Vulkan 드라이버, x86_64에서는 AVX2가 필요합니다.",
          "**스크립트는 격리되지 않습니다.** 프로젝트의 [SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md)는 사용자 명령 처리기와 npm 의존성이 샌드박스에서 실행되지 않는다고 밝힙니다.",
          "**빠른 업데이트.** 변경 기록에 따르면 3.9.0은 macOS 15에서 실행 직후 종료되었고 3.9.1에서 해결되었습니다.",
          "**설치 경고.** Windows SmartScreen이 경고할 수 있으며, Android는 Google Play 밖의 APK를 설치해야 한다고 안내합니다."
        ]
      },
      "overview": {
        "id": "what-is-hex",
        "title": "Hex란?",
        "content": [
          "**Hex는 우선 받아쓰기 도구입니다. 단축키를 누른 채 말하고 놓으면 커서 위치에 글이 붙습니다.** \"Output\" 설정에서 단어 치환, 내장 정리, 직접 만든 스크립트, OpenCode를 통한 선택적 다시 쓰기를 이어서 실행할 수 있고 앱이나 사이트마다 다르게 정할 수 있습니다. 이름이 같은 다른 Hex 제품과 혼동하지 마십시오."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드",
        "content": [
          "**공식 다운로드는 [Hex 웹사이트](https://anoma.ly/hex/)에 있으며 구매할 것은 없습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Mac",
            "받는 방법": "[다운로드 페이지](https://anoma.ly/hex/mac): DMG 또는 Homebrew cask"
          },
          {
            "항목": "Windows",
            "받는 방법": "[x64 또는 ARM64 설치 프로그램](https://anoma.ly/hex/windows), 관리자 권한 불필요"
          },
          {
            "항목": "Linux",
            "받는 방법": "[설치 스크립트, .deb, .rpm, Nix, AUR](https://anoma.ly/hex/linux)"
          },
          {
            "항목": "iPhone 및 Android",
            "받는 방법": "App Store(iOS 18 이상), [Android 미리보기 APK](https://anoma.ly/hex/android)(Android 12 이상)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[anoma.ly/hex](https://anoma.ly/hex/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/anomalyco/hex](https://github.com/anomalyco/hex), MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[anoma.ly/hex/privacy](https://anoma.ly/hex/privacy), iPhone과 Android 앱에만 적용"
          }
        ],
        "note": "프로젝트는 변경 기록과 개발 빌드를 따로 공개합니다. 새 기능을 시험할 생각이 없다면 안정 버전을 고르십시오."
      },
      "setup": {
        "id": "setup",
        "title": "Hex 설치 방법",
        "numberedItems": [
          "**다운로드:** [anoma.ly/hex](https://anoma.ly/hex/)에서 운영체제에 맞는 버전을 받습니다. Mac에서는 `brew install --cask anomalyco/tap/hex`도 가능하고, Linux는 설치 스크립트, .deb, .rpm, Nix, AUR을 제공합니다.",
          "**Hex를 열고** 요청하는 권한을 허용합니다.",
          "**첫 실행 때** 음성 모델 다운로드를 기다립니다.",
          "**단축키를 누른 채**(Mac은 Option, Windows는 왼쪽 Alt) 말하고 놓으면 활성 앱에 글자가 붙습니다.",
          "**원하면** 설정에서 다른 모델을 고르거나 GGUF 파일을 추가합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**프로젝트에 따르면 받아쓰기 외에 다음 기능이 있습니다.**"
        ],
        "items": [
          "**음성 모델.** 영어 기본값은 말하는 동안 글을 쓰는 Parakeet Unified English입니다. Parakeet v3, Whisper large-v3-turbo, Qwen3-ASR 등도 고를 수 있고 자신의 GGUF 파일을 추가할 수 있습니다.",
          "**어휘와 기록.** Hex가 알아야 할 이름 목록과 검색할 수 있는 받아쓰기 기록이 있습니다.",
          "**회의.** 마이크와 시스템 소리를 녹음하므로 통화에 봇이 들어오지 않으며 양쪽을 \"You\"와 \"Them\"으로 표시합니다. 녹음 전에 상대방에게 알리십시오. 동의 규정은 나라마다 다릅니다.",
          "**개발자용.** `hex transcribe`는 음성·영상 파일을 처리하고, `hex mcp`로 코딩 에이전트가 녹음한 회의를 읽을 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예시",
        "items": [
          "**다시 붙여넣기.** Paste Last가 마지막 받아쓰기를 반복합니다(Mac Option-Shift-V, Windows Ctrl+Alt+V).",
          "**녹음 전사.** `hex transcribe meeting.m4a`가 전사문을 출력하며 WAV, MP3, FLAC, MP4, MOV도 읽습니다.",
          "**말한 내용 검색.** `hex history --since 7d --json`으로 최근 일주일 받아쓰기를 봅니다.",
          "**회의 읽기.** Meetings를 켠 뒤 `hex meetings show latest --md`를 실행합니다.",
          "**에이전트에 회의 연결.** `claude mcp add hex -- hex mcp`로 읽기 전용 MCP 서버를 Claude Code에 연결합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 음성은 기본적으로 저장되지 않고 받아쓰기 기록은 7일간 보관되며 앱 원격 측정은 없습니다.** 표준 설정에서는 계정이나 클라우드 전사가 필요 없다고 합니다.",
          "두 가지 추가 기능은 다릅니다. OpenCode 다시 쓰기와 \"Annotate\"는 받아쓴 내용이나 화면 캡처를 사용자의 OpenCode로 넘기므로, 로컬에 남는지는 그곳에 설정한 모델에 달려 있습니다. 저장소에는 Labs의 \"Remote Dictation\"(기본 꺼짐)이 선택한 원격 서비스로 음성을 보낸다는 설명도 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다. 데스크톱 앱 전용 개인정보 처리방침은 찾지 못했습니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**macOS 15에서 3.9.0을 그대로 쓰기.** 릴리스 노트에 따르면 실행 직후 종료됐고 3.9.1에서 고쳤습니다.",
          "**Linux에서 Vulkan 드라이버 빠뜨리기.** Hex 창에 필요하며, 프로젝트는 소프트웨어 드라이버도 된다고 설명합니다.",
          "**회의에서 화자 이름 기대하기.** 내 마이크는 'You', 나머지는 모두 'Them'으로 표시됩니다.",
          "**Windows에서 'Enabling…'에 멈춤.** 마이크 초기화에 관한 사용자 신고가 [아직 열려](https://github.com/anomalyco/hex/issues/988) 있습니다. 3.9.1은 Vulkan이 GPU를 표시하지 않는 PC의 다른 멈춤을 고쳤습니다."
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
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Whisper나 Parakeet을 쓰는 더 단순한 키 누름 받아쓰기"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "로컬 모델과 클라우드 제공업체 중 선택"
          },
          {
            "앱": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "Mac 전용 받아쓰기, 파일 전사, 회의 녹음"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "회의 중심, 화자 분리와 요약 지원"
          }
        ],
        "note": "여러 플랫폼과 스크립트가 필요하면 Hex를, 받아쓰기만 필요하면 더 단순한 앱을 고르십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어로도 쓸 수 있나요?",
            "a": "개발사는 Whisper large-v3-turbo가 \"거의 모든 언어\"를 지원한다고 설명합니다. 한국어로 쓰려면 이 모델을 선택해 자신의 목소리로 정확도를 확인하십시오. 이 사이트는 한국어 입력을 시험하지 않았습니다."
          },
          {
            "q": "회의 화자를 구분하나요?",
            "a": "기본적으로는 아닙니다. 개발사에 따르면 상대편 화자는 분리되지 않습니다. 릴리스 노트에는 Labs의 화자 분리 시험이 언급됩니다."
          },
          {
            "q": "그래픽 카드가 필요한가요?",
            "a": "아니요. Windows와 Linux 페이지에 따르면 가능하면 Vulkan으로 GPU를, 아니면 CPU를 사용합니다."
          },
          {
            "q": "문제는 어디에 알리나요?",
            "a": "[GitHub 이슈](https://github.com/anomalyco/hex/issues)에 올립니다. 확인 시점에 Windows에서 \"Enabling…\"에 멈춘다는 사용자 보고가 아직 열려 있었습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Hex는 Mac, Windows, Linux, 휴대전화에서 무료 받아쓰기를 원하는 사람에게 맞으며, 필요하면 스크립트로 확장할 수 있습니다. 아무것도 기기 밖으로 나가지 않게 하려면 추가 기능을 꺼 두고, 추가하는 스크립트나 패키지는 직접 실행하는 프로그램처럼 다루십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Hex 웹사이트](https://anoma.ly/hex/)와 [llms.txt](https://anoma.ly/hex/llms.txt): 기능, 플랫폼, 가격.",
          "[GitHub 저장소](https://github.com/anomalyco/hex): README, 릴리스, 라이선스.",
          "[SECURITY.md](https://github.com/anomalyco/hex/blob/dev/SECURITY.md): 스크립트 샌드박스 없음.",
          "[변경 기록](https://anoma.ly/hex/changelog): 3.9.1 수정 사항.",
          "[Anomaly 이용약관](https://anoma.ly/terms): 회사명과 주소."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Handy 리뷰](/ko/power-local-llm/handy-review): 오픈소스 받아쓰기.",
          "[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review): 받아쓰기와 회의 노트.",
          "[MacParakeet 리뷰](/ko/power-local-llm/macparakeet-review): Mac 로컬 받아쓰기.",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
