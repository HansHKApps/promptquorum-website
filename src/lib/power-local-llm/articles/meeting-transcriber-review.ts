// Meeting Transcriber Review: macOS menu bar app for on-device meeting transcription (pasrom/meeting-transcriber)
// Slug: meeting-transcriber-review
// Companion to: meetily-review, openoats-review, muesli-review
// Sources (read 2026-12-25; re-read 2026-12-30 for release 0.12.0, which sets no summary provider on a new install, no hands-on testing): meetingtranscriber.app (home, privacy, terms, imprint, compare),
// the pasrom/meeting-transcriber repository (README, release 0.11.0). See docs/name-search-facts/meeting-transcriber.md.
// Free app, no prices, so no currency localisation. No founder badge.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://meetingtranscriber.app",
    "nugget": {
      "angle": "no summary until you choose a provider",
      "fact": "The privacy page says a new install has the summary set to None until you choose, so the transcript is saved and no text is sent; updates from before 0.12 that never chose keep the earlier default.",
      "sourceUrl": "https://meetingtranscriber.app/privacy.html",
      "readDate": "2026-12-30"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriber Review: Mac Transcripts, Your Choice of Summary AI",
    "seoTitle": "Meeting Transcriber: Mac Transcripts, You Pick the AI",
    "intro": "Meeting Transcriber is a free, MIT-licensed menu bar app for Apple Silicon Macs that records Teams, Zoom and Webex calls, transcribes them on the Mac and writes Markdown meeting notes. This review is based on the [official site](https://meetingtranscriber.app) and the [repository](https://github.com/pasrom/meeting-transcriber), read on 30 December 2026; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Meeting Transcriber records and transcribes calls on your Mac and writes no summary until you choose a model. Requirements, data flow, alternatives.",
    "twitterDescription": "Meeting Transcriber keeps audio on your Mac and writes summaries only with the model you choose. What to check before the first call.",
    "audience": "Mac users who record work calls and need to know what stays on the machine, what the summary step sends and which permissions the app wants.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber review",
    "targetKeywords": [
      "meeting transcriber review",
      "meeting transcriber mac",
      "meetingtranscriber.app",
      "local meeting transcription mac",
      "meeting transcriber privacy",
      "offline meeting notes mac",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Meeting Transcriber records your calls and transcribes them on your Mac, and a new install writes no summary until you choose a provider.** **Pick a local model if the transcript should never leave the machine.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Meeting Transcriber fully local?",
        "answer": "On a new install, yes: the maker says audio is never uploaded and the summary is set to None, so no text is sent. If you choose the Claude CLI or another cloud provider, the transcript goes to it. An update from before 0.12 that never chose keeps the earlier default, which in the Homebrew version is the Claude CLI.",
        "bullets": [
          "Version 0.12.0, released on 29 December 2026.",
          "Apple Silicon Mac with macOS 14.2 or later.",
          "Free, MIT-licensed, no account."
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
        "label": "What Is Meeting Transcriber?",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What It Does",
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
            "text": "Meeting Transcriber is a Mac menu bar app that records calls, transcribes them on the device and tells speakers apart."
          },
          {
            "type": "plain-terms",
            "text": "Once you switch watching on, it records your call, turns the talk into text with names and writes a summary file; you choose which AI writes that summary, or none."
          }
        ],
        "items": [
          "Maintenance: version 0.12.0 came out on 29 December 2026.",
          "Speech engines: WhisperKit, Parakeet and, in beta, Cohere Transcribe, all on the device.",
          "Speakers: separated on the device, with voice profiles saved for later meetings.",
          "Output: a Markdown file with summary, decisions, tasks and transcript.",
          "Maker: a solo project by Roman Passler, with an imprint in Feldkirch, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official site, privacy page, terms, imprint and repository, read on 30 December 2026. Nothing was installed or benchmarked, so transcription and speaker accuracy are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Meeting Transcriber",
        "content": "**Set the summary provider before your first real meeting.**",
        "items": [
          "What the headline does not say: the summary is a separate choice. A new install writes none; an update from before 0.12 that never chose keeps the earlier default, the Claude CLI in the Homebrew version, which sends the transcript with speaker names to Anthropic or your CLI's endpoint, per the [privacy page](https://meetingtranscriber.app/privacy.html).",
          "Known limit: it needs Apple Silicon and macOS 14.2 or later, so Intel Macs are out; the maker also calls speaker separation on noisy, crowded calls hit and miss.",
          "Be careful: it stores a numeric voice profile for each speaker you name, and the [terms](https://meetingtranscriber.app/terms.html) leave consent for recording other people to you.",
          "Alternatives: [Meetily](/power-local-llm/meetily-review), [OpenOats](/power-local-llm/openoats-review) or [Muesli](/power-local-llm/muesli-review).",
          "What this page adds: the data flow of each summary setting and the limits in one place."
        ],
        "note": "Read on 30 December 2026; PromptQuorum has not installed or tested Meeting Transcriber."
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "What Is Meeting Transcriber?",
        "content": [
          "**It is a local-first meeting recorder that lives in the menu bar and writes plain files.** After you choose Start Watching, it detects Teams, Zoom and Webex calls and records the app audio and your microphone as two separate tracks. Browser meetings such as Google Meet are opt-in and ask for consent before recording.",
          "When the call ends, transcription, speaker separation and the meeting notes run in the background. The app can also process existing audio and video files."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The app is a free download, either as a signed and notarized DMG or through a Homebrew tap.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "DMG",
            "How to get it": "[Latest release on GitHub](https://github.com/pasrom/meeting-transcriber/releases/latest), signed and notarized"
          },
          {
            "Option": "Homebrew",
            "How to get it": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "Option": "Requirements",
            "How to get it": "Apple Silicon Mac, macOS 14.2 or later"
          },
          {
            "Option": "Website",
            "How to get it": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html), last updated 29 December 2026"
          },
          {
            "Option": "Source code",
            "How to get it": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber), MIT"
          }
        ],
        "note": "Version 0.12.0, released on 29 December 2026 per GitHub. The default speech model, about 1.6 GB, downloads on first use. Microphone and app-audio recording permissions are required; Screen Recording and Accessibility are optional."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The points below come from the README and the website; none has been tested.**"
        ],
        "items": [
          "**Three engines.** WhisperKit with 99 or more languages, Parakeet with 25 EU languages and Cohere Transcribe 2.0 with 14 languages as an opt-in beta.",
          "**Speaker separation and recognition.** Runs on the device without a Hugging Face token and matches known voices across meetings.",
          "**Meeting notes.** Written only once you choose a provider: the Claude CLI or any OpenAI-compatible endpoint such as Ollama or LM Studio, with editable templates. A new install writes none.",
          "**Live captions.** Can show captions during recordings or for a chosen app, and can write them to a file.",
          "**Automation and export.** The Homebrew build has a localhost API, off by default, and finished notes can be exported to Notion if you turn that on."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [privacy page](https://meetingtranscriber.app/privacy.html) says there is no account, analytics or telemetry.** Recordings, transcripts and voice profiles are files on your Mac.",
          "The listed network uses are the model download, a daily update check against GitHub that can be turned off, the summary step you configure and the optional Notion export. With Notion switched on, the summary and by default the full transcript are sent to your database."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Apple Silicon users who want calls recorded without a bot** joining the meeting.",
          "**People who already run Ollama or LM Studio** and can keep summaries local too.",
          "**Not for Windows, Linux, phone or Intel Mac users**, or for teams that need vendor support: the maker calls it a solo side project without a support team."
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
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free edition MIT, paid tier",
            "Key difference": "Local summaries with Ollama"
          },
          {
            "App": "[OpenOats](/power-local-llm/openoats-review)",
            "Platforms": "macOS",
            "Price / license": "Free, MIT",
            "Key difference": "Records into one Markdown file"
          },
          {
            "App": "[Muesli](/power-local-llm/muesli-review)",
            "Platforms": "macOS",
            "Price / license": "Free, MIT",
            "Key difference": "Adds dictation to meeting transcription"
          }
        ],
        "note": "The maker publishes its own [comparison with other tools](https://meetingtranscriber.app/compare.html); read it as one side's view. None of the apps was tested against each other here."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can it run a whole meeting workflow offline?",
            "a": "Yes, according to the README, once the models are downloaded: transcription works offline, and summaries do too when a local model is configured."
          },
          {
            "q": "Can I turn a recording into notes later?",
            "a": "Existing audio and video files can be processed, and saved text transcripts can be turned into notes without transcribing again. MKV and WebM need ffmpeg."
          },
          {
            "q": "Which calls start recording without asking?",
            "a": "Native Teams, Zoom and Webex calls are recorded once watching is on, and so are other apps you set to record automatically. Apps set to ask first, and browser meetings, ask before recording."
          },
          {
            "q": "Who makes Meeting Transcriber?",
            "a": "Roman Passler, who names Feldkirch, Austria, as his place of residence in the imprint and runs it as a non-commercial open-source project."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Meeting Transcriber is an actively released, open-source choice for Mac users who want on-device transcription with speaker names and plain Markdown output. A new install keeps the transcript on the Mac until you choose a summary provider; check that setting if you updated, because an earlier default can carry over. It is not for other platforms, and speaker accuracy remains unverified."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Meeting Transcriber website](https://meetingtranscriber.app), read 30 December 2026.",
          "[Privacy policy](https://meetingtranscriber.app/privacy.html), [terms](https://meetingtranscriber.app/terms.html) and [imprint](https://meetingtranscriber.app/impressum.html), read 30 December 2026.",
          "[Repository and README](https://github.com/pasrom/meeting-transcriber), read 30 December 2026.",
          "[Release 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0), 29 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily Review](/power-local-llm/meetily-review): meeting assistant for three desktop systems.",
          "[OpenOats Review](/power-local-llm/openoats-review): a Mac meeting recorder.",
          "[Muesli Review](/power-local-llm/muesli-review): dictation and meetings on the Mac.",
          "[Local AI directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Meeting Transcriber Review: Mac Transcripts, Your Choice of Summary AI",
      "description": "Meeting Transcriber records and transcribes calls on your Mac and writes no summary until you choose a model. Requirements, data flow, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/meeting-transcriber-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-30",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Mac users evaluating a local meeting recorder"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Meeting Transcriber"
        },
        {
          "@type": "Thing",
          "name": "Meeting transcription"
        },
        {
          "@type": "Thing",
          "name": "Speaker diarization"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/meeting-transcriber-review"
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
          "name": "Meeting Transcriber Review",
          "item": "https://www.promptquorum.com/power-local-llm/meeting-transcriber-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriber im Test-Überblick: Mac-Transkripte, KI nach Wahl",
    "seoTitle": "Meeting Transcriber: Mac-Transkripte, KI nach Wahl",
    "intro": "Meeting Transcriber ist eine kostenlose Menüleisten-App unter MIT-Lizenz für Macs mit Apple Silicon. Sie zeichnet Teams-, Zoom- und Webex-Gespräche auf, transkribiert sie auf dem Mac und schreibt Protokolle in Markdown. Grundlage dieser Übersicht sind die [offizielle Website](https://meetingtranscriber.app) und das [Repository](https://github.com/pasrom/meeting-transcriber), gelesen am 30. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Meeting Transcriber nimmt Calls auf, transkribiert sie auf dem Mac und fasst erst zusammen, wenn Sie ein Modell wählen. Datenfluss und Alternativen.",
    "twitterDescription": "Meeting Transcriber lässt den Ton auf dem Mac und fasst nur mit dem Modell zusammen, das Sie wählen. Was vor dem ersten Call zu prüfen ist.",
    "audience": "Mac-Nutzer, die berufliche Gespräche aufzeichnen und wissen müssen, was auf dem Rechner bleibt, was die Zusammenfassung sendet und welche Rechte die App verlangt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber Review",
    "targetKeywords": [
      "meeting transcriber review",
      "meeting transcriber mac",
      "meetingtranscriber.app",
      "lokale meeting transkription mac",
      "meeting transcriber datenschutz",
      "besprechungsprotokoll offline mac",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Meeting Transcriber nimmt Ihre Calls auf und transkribiert sie auf dem Mac; eine Neuinstallation schreibt keine Zusammenfassung, bis Sie einen Anbieter wählen.** **Nehmen Sie ein lokales Modell, wenn das Transkript den Rechner nie verlassen soll.**",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet Meeting Transcriber vollständig lokal?",
        "answer": "Bei einer Neuinstallation ja: Laut Entwickler wird der Ton nie hochgeladen, und die Zusammenfassung steht auf „None“, sodass kein Text gesendet wird. Wählen Sie die Claude CLI oder einen anderen Cloud-Anbieter, geht das Transkript dorthin. Wer von einer Version vor 0.12 aktualisiert und nie gewählt hat, behält den früheren Standard, in der Homebrew-Version die Claude CLI.",
        "bullets": [
          "Version 0.12.0, erschienen am 29. Dezember 2026.",
          "Mac mit Apple Silicon und macOS 14.2 oder neuer.",
          "Kostenlos, MIT-Lizenz, ohne Konto."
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
        "label": "Was ist Meeting Transcriber?",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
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
        "label": "Weiterführende Artikel",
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
            "text": "Meeting Transcriber ist eine Menüleisten-App für den Mac, die Gespräche aufnimmt, auf dem Gerät transkribiert und Sprecher unterscheidet."
          },
          {
            "type": "plain-terms",
            "text": "Ist die Überwachung eingeschaltet, nimmt die App Ihr Gespräch auf, macht daraus Text mit Namen und schreibt eine Zusammenfassung; welche KI sie verfasst, oder keine, wählen Sie."
          }
        ],
        "items": [
          "Pflege: Version 0.12.0 erschien am 29. Dezember 2026.",
          "Spracherkennung: WhisperKit, Parakeet und als Beta Cohere Transcribe, alle auf dem Gerät.",
          "Sprecher: Trennung auf dem Gerät, Stimmprofile für spätere Besprechungen.",
          "Ergebnis: eine Markdown-Datei mit Zusammenfassung, Entscheidungen, Aufgaben und Transkript.",
          "Entwickler: Einzelprojekt von Roman Passler, laut Impressum in Feldkirch, Österreich."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Datenschutzseite, Nutzungsbedingungen, Impressum und Repository, gelesen am 30. Dezember 2026. Nichts wurde installiert oder gemessen; Transkriptions- und Sprechergenauigkeit werden nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Meeting Transcriber",
        "content": "**Legen Sie den Anbieter für Zusammenfassungen vor der ersten echten Besprechung fest.**",
        "items": [
          "Was die Überschrift nicht sagt: Die Zusammenfassung ist eine eigene Entscheidung. Eine Neuinstallation schreibt keine; wer von einer Version vor 0.12 aktualisiert und nie gewählt hat, behält den früheren Standard, in der Homebrew-Version die Claude CLI. Diese sendet das Transkript samt Sprechernamen an Anthropic oder den Endpunkt Ihrer CLI, so die [Datenschutzseite](https://meetingtranscriber.app/privacy.html).",
          "Bekannte Grenze: Nötig sind Apple Silicon und macOS 14.2 oder neuer, Intel-Macs fallen weg; der Entwickler nennt die Sprechertrennung bei lauten, vollen Runden selbst wechselhaft.",
          "Vorsicht: Für jede benannte Person wird ein numerisches Stimmprofil gespeichert, und die [Bedingungen](https://meetingtranscriber.app/terms.html) überlassen Ihnen die Einwilligung zur Aufnahme anderer.",
          "Alternativen: [Meetily](/de/power-local-llm/meetily-review), [OpenOats](/de/power-local-llm/openoats-review) oder [Muesli](/de/power-local-llm/muesli-review).",
          "Was diese Seite ergänzt: den Datenfluss jeder Zusammenfassungs-Einstellung und die Grenzen an einem Ort."
        ],
        "note": "Gelesen am 30. Dezember 2026; PromptQuorum hat Meeting Transcriber weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "Was ist Meeting Transcriber?",
        "content": [
          "**Es ist ein lokal ausgerichteter Gesprächsrekorder, der in der Menüleiste sitzt und einfache Dateien schreibt.** Nach „Start Watching“ erkennt er Teams-, Zoom- und Webex-Anrufe und nimmt App-Ton und Mikrofon als getrennte Spuren auf. Browser-Meetings wie Google Meet müssen Sie freischalten; vor der Aufnahme wird nach Zustimmung gefragt.",
          "Nach dem Gespräch laufen Transkription, Sprechertrennung und Protokoll im Hintergrund. Auch vorhandene Audio- und Videodateien lassen sich verarbeiten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Die App ist kostenlos, als signiertes und notarisiertes DMG oder über einen Homebrew-Tap.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "DMG",
            "Bezugsweg": "[Neuestes Release auf GitHub](https://github.com/pasrom/meeting-transcriber/releases/latest), signiert und notarisiert"
          },
          {
            "Option": "Homebrew",
            "Bezugsweg": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "Option": "Voraussetzungen",
            "Bezugsweg": "Mac mit Apple Silicon, macOS 14.2 oder neuer"
          },
          {
            "Option": "Website",
            "Bezugsweg": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "Option": "Datenschutz",
            "Bezugsweg": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html), zuletzt aktualisiert am 29. Dezember 2026"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber), MIT"
          }
        ],
        "note": "Version 0.12.0, laut GitHub am 29. Dezember 2026 erschienen. Das Standard-Sprachmodell mit etwa 1,6 GB wird beim ersten Start geladen. Berechtigungen für Mikrofon und App-Audio sind erforderlich; Bildschirmaufnahme und Bedienungshilfen sind optional."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Die folgenden Punkte stammen aus README und Website; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Drei Engines.** WhisperKit mit 99 oder mehr Sprachen, Parakeet mit 25 EU-Sprachen und Cohere Transcribe 2.0 mit 14 Sprachen als zuschaltbare Beta.",
          "**Sprechertrennung und Wiedererkennung.** Läuft auf dem Gerät ohne Hugging-Face-Token und ordnet bekannte Stimmen über Besprechungen hinweg zu.",
          "**Meeting-Notizen.** Entstehen erst, wenn Sie einen Anbieter wählen: die Claude CLI oder ein OpenAI-kompatibler Endpunkt wie Ollama oder LM Studio, mit anpassbaren Vorlagen. Eine Neuinstallation schreibt keine.",
          "**Live-Untertitel.** Während der Aufnahme oder für eine gewählte App, auf Wunsch auch als Datei.",
          "**Automatisierung und Export.** Die Homebrew-Version bietet eine Localhost-API (standardmäßig aus); fertige Notizen lassen sich nach Notion exportieren, wenn Sie das aktivieren."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzseite](https://meetingtranscriber.app/privacy.html) gibt es weder Konto noch Analyse oder Telemetrie.** Aufnahmen, Transkripte und Stimmprofile liegen als Dateien auf Ihrem Mac.",
          "Genannt werden vier Netzwerkzwecke: Modell-Download, tägliche Update-Prüfung bei GitHub (abschaltbar), der von Ihnen eingestellte Zusammenfassungsschritt und der optionale Notion-Export. Ist Notion aktiv, gehen Zusammenfassung und standardmäßig auch das volle Transkript in Ihre Datenbank."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Entwicklers. PromptQuorum hat weder Netzwerkverkehr untersucht noch den Code geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Nutzer von Apple-Silicon-Macs, die Gespräche ohne Bot** in der Besprechung aufzeichnen wollen.",
          "**Wer bereits Ollama oder LM Studio betreibt** und auch die Zusammenfassung lokal halten kann.",
          "**Nichts für Windows, Linux, Smartphones oder Intel-Macs** und nicht für Teams, die Herstellersupport brauchen: Der Entwickler nennt es ein Solo-Nebenprojekt ohne Support-Team."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Gratisversion MIT, Bezahltarif",
            "Wichtigster Unterschied": "Lokale Zusammenfassungen mit Ollama"
          },
          {
            "App": "[OpenOats](/de/power-local-llm/openoats-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Schreibt in eine Markdown-Datei"
          },
          {
            "App": "[Muesli](/de/power-local-llm/muesli-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Verbindet Diktat mit Meeting-Transkription"
          }
        ],
        "note": "Der Entwickler veröffentlicht einen eigenen [Vergleich mit anderen Werkzeugen](https://meetingtranscriber.app/compare.html); er ist eine einseitige Sicht. Hier wurde keine App gegen eine andere getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft der ganze Ablauf offline?",
            "a": "Laut README ja, sobald die Modelle geladen sind: Die Transkription funktioniert offline, Zusammenfassungen ebenfalls, wenn ein lokales Modell eingerichtet ist."
          },
          {
            "q": "Kann ich später aus einer Aufnahme ein Protokoll machen?",
            "a": "Vorhandene Audio- und Videodateien lassen sich verarbeiten, gespeicherte Texttranskripte ohne erneute Transkription in Notizen verwandeln. MKV und WebM benötigen ffmpeg."
          },
          {
            "q": "Welche Anrufe werden ohne Nachfrage aufgenommen?",
            "a": "Teams-, Zoom- und Webex-Calls der Desktop-Apps werden aufgenommen, sobald die Überwachung läuft, ebenso andere Apps, die Sie auf automatische Aufnahme stellen. Apps mit „erst fragen“ und Meetings im Browser fragen vor der Aufnahme."
          },
          {
            "q": "Wer entwickelt Meeting Transcriber?",
            "a": "Roman Passler, der im Impressum Feldkirch in Österreich als Wohnort angibt und das Projekt nicht kommerziell als Open Source betreibt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Meeting Transcriber ist eine aktiv gepflegte Open-Source-Wahl für Mac-Nutzer, die auf dem Gerät transkribieren wollen, mit Sprechernamen und einfacher Markdown-Ausgabe. Bei einer Neuinstallation bleibt das Transkript auf dem Mac, bis Sie einen Anbieter für Zusammenfassungen wählen; prüfen Sie die Einstellung nach einem Update, weil ein früherer Standard erhalten bleiben kann. Für andere Plattformen ist die App nicht gedacht, und die Sprechergenauigkeit ist nicht belegt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Meeting Transcriber](https://meetingtranscriber.app), gelesen am 30. Dezember 2026.",
          "[Datenschutzerklärung](https://meetingtranscriber.app/privacy.html), [Bedingungen](https://meetingtranscriber.app/terms.html) und [Impressum](https://meetingtranscriber.app/impressum.html), gelesen am 30. Dezember 2026.",
          "[Repository und README](https://github.com/pasrom/meeting-transcriber), gelesen am 30. Dezember 2026.",
          "[Version 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0), 29. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Meetily im Überblick](/de/power-local-llm/meetily-review): Meeting-Assistent für drei Desktop-Systeme.",
          "[OpenOats im Überblick](/de/power-local-llm/openoats-review): Gesprächsrekorder für den Mac.",
          "[Muesli im Überblick](/de/power-local-llm/muesli-review): Diktat und Meetings auf dem Mac.",
          "[Verzeichnis für lokale KI](/de/directory): weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriber : transcription sur Mac, résumé par l’IA de votre choix",
    "seoTitle": "Meeting Transcriber : sur Mac, l’IA de votre choix",
    "intro": "Meeting Transcriber est une application gratuite sous licence MIT, logée dans la barre des menus des Mac Apple Silicon. Elle enregistre les appels Teams, Zoom et Webex, les transcrit sur le Mac et rédige des comptes rendus en Markdown. Cette fiche s'appuie sur le [site officiel](https://meetingtranscriber.app) et le [dépôt](https://github.com/pasrom/meeting-transcriber), lus le 30 décembre 2026 ; PromptQuorum n'a ni installé ni testé l'application.",
    "metaDescription": "Meeting Transcriber transcrit vos appels sur le Mac et ne rédige aucun résumé avant que vous choisissiez un modèle. Données et alternatives.",
    "twitterDescription": "Meeting Transcriber garde l’audio sur le Mac et résume uniquement avec le modèle que vous choisissez. À vérifier avant le premier appel.",
    "audience": "Les utilisateurs de Mac qui enregistrent des appels professionnels et veulent savoir ce qui reste sur la machine, ce que le résumé envoie et quelles autorisations sont demandées.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber avis",
    "targetKeywords": [
      "meeting transcriber avis",
      "meeting transcriber mac",
      "meetingtranscriber.app",
      "transcription de réunion locale mac",
      "meeting transcriber confidentialité",
      "compte rendu de réunion hors ligne",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Meeting Transcriber enregistre vos appels et les transcrit sur votre Mac ; une nouvelle installation ne rédige aucun résumé tant que vous n’avez pas choisi un fournisseur.** **Prenez un modèle local si la transcription ne doit jamais quitter la machine.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Meeting Transcriber est-il entièrement local ?",
        "answer": "Pour une nouvelle installation, oui : l’éditeur indique que l’audio n’est jamais envoyé et que le résumé est réglé sur « None », aucun texte n’est donc transmis. Si vous choisissez la Claude CLI ou un autre fournisseur cloud, la transcription lui est envoyée. Une mise à jour depuis une version antérieure à 0.12, sans choix de votre part, garde l’ancien réglage par défaut, la Claude CLI dans la version Homebrew.",
        "bullets": [
          "Version 0.12.0, publiée le 29 décembre 2026.",
          "Mac Apple Silicon avec macOS 14.2 ou plus récent.",
          "Gratuit, licence MIT, sans compte."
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
        "label": "Qu’est-ce que Meeting Transcriber ?",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui ?",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Meeting Transcriber est une application de barre des menus qui enregistre les appels, les transcrit sur l'appareil et distingue les intervenants."
          },
          {
            "type": "plain-terms",
            "text": "Une fois la surveillance activée, elle enregistre votre appel, le transforme en texte avec les noms et écrit un résumé ; vous choisissez quelle IA le rédige, ou aucune."
          }
        ],
        "items": [
          "Suivi : la version 0.12.0 est sortie le 29 décembre 2026.",
          "Moteurs vocaux : WhisperKit, Parakeet et, en bêta, Cohere Transcribe, tous sur l'appareil.",
          "Intervenants : séparation sur l'appareil, avec profils vocaux conservés.",
          "Sortie : un fichier Markdown avec résumé, décisions, tâches et transcription.",
          "Auteur : projet solo de Roman Passler, avec mentions légales à Feldkirch, en Autriche."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, la page de confidentialité, les conditions, les mentions légales et le dépôt, lus le 30 décembre 2026. Rien n'a été installé ni mesuré : la précision n'est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Meeting Transcriber",
        "content": "**Choisissez le fournisseur de résumé avant votre première vraie réunion.**",
        "items": [
          "Ce que le titre ne dit pas : le résumé est un choix à part. Une nouvelle installation n’en rédige aucun ; une mise à jour depuis une version antérieure à 0.12, sans choix de votre part, garde l’ancien réglage, la Claude CLI dans la version Homebrew, qui envoie la transcription avec les noms des intervenants à Anthropic ou au point d’accès de votre CLI, selon la [page de confidentialité](https://meetingtranscriber.app/privacy.html).",
          "Limite connue : il faut un Mac Apple Silicon sous macOS 14.2 ou plus récent ; le développeur juge lui-même aléatoire la séparation des voix dans les appels bruyants et nombreux.",
          "Prudence : un profil vocal numérique est enregistré pour chaque personne nommée, et les [conditions](https://meetingtranscriber.app/terms.html) vous laissent le soin du consentement à l'enregistrement.",
          "Alternatives : [Meetily](/fr/power-local-llm/meetily-review), [OpenOats](/fr/power-local-llm/openoats-review) ou [Muesli](/fr/power-local-llm/muesli-review).",
          "Ce que cette page ajoute : le flux de données de chaque réglage de résumé et les limites, réunis."
        ],
        "note": "Lu le 30 décembre 2026 ; PromptQuorum n'a ni installé ni testé Meeting Transcriber."
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "Qu’est-ce que Meeting Transcriber ?",
        "content": [
          "**C'est un enregistreur de réunions pensé pour le local, installé dans la barre des menus et qui écrit de simples fichiers.** Après « Start Watching », il détecte les appels Teams, Zoom et Webex et enregistre le son de l'application et votre micro sur deux pistes. Les réunions dans le navigateur, comme Google Meet, s'activent au choix et demandent l'accord avant d'enregistrer.",
          "À la fin de l'appel, transcription, séparation des intervenants et compte rendu s'exécutent en arrière-plan. L'application traite aussi des fichiers audio et vidéo existants."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**L’application est gratuite, en DMG signé et notarié ou via un tap Homebrew.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "DMG",
            "Comment l’obtenir": "[Dernière version sur GitHub](https://github.com/pasrom/meeting-transcriber/releases/latest), signée et notariée"
          },
          {
            "Option": "Homebrew",
            "Comment l’obtenir": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "Option": "Prérequis",
            "Comment l’obtenir": "Mac Apple Silicon, macOS 14.2 ou plus récent"
          },
          {
            "Option": "Site",
            "Comment l’obtenir": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html), mise à jour le 29 décembre 2026"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber), MIT"
          }
        ],
        "note": "Version 0.12.0, publiée le 29 décembre 2026 selon GitHub. Le modèle vocal par défaut, environ 1,6 Go, se télécharge à la première utilisation. Les autorisations micro et enregistrement de l’audio des apps sont requises ; l’enregistrement d’écran et l’accessibilité sont facultatifs."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Les points suivants viennent du README et du site ; aucun n’a été testé.**"
        ],
        "items": [
          "**Trois moteurs.** WhisperKit avec au moins 99 langues, Parakeet avec 25 langues de l’UE et Cohere Transcribe 2.0 avec 14 langues en bêta à activer.",
          "**Séparation et reconnaissance des voix.** Sur l’appareil, sans jeton Hugging Face, avec reconnaissance des voix connues d’une réunion à l’autre.",
          "**Notes de réunion.** Rédigées seulement après le choix d’un fournisseur : la Claude CLI ou tout point d’accès compatible OpenAI comme Ollama ou LM Studio, avec des modèles modifiables. Une nouvelle installation n’en rédige aucune.",
          "**Sous-titres en direct.** Pendant l’enregistrement ou pour une application choisie, avec écriture dans un fichier.",
          "**Automatisation et export.** La version Homebrew propose une API locale, désactivée par défaut ; les notes peuvent être exportées vers Notion si vous l’activez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [page de confidentialité](https://meetingtranscriber.app/privacy.html), il n'y a ni compte, ni statistiques, ni télémétrie.** Enregistrements, transcriptions et profils vocaux sont des fichiers sur votre Mac.",
          "Les usages réseau listés sont le téléchargement des modèles, une vérification quotidienne des mises à jour sur GitHub (désactivable), l'étape de résumé que vous réglez et l'export Notion facultatif. Avec Notion activé, le résumé et par défaut la transcription complète partent vers votre base."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du développeur. PromptQuorum n'a ni inspecté le trafic ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui ?",
        "items": [
          "**Les utilisateurs de Mac Apple Silicon qui veulent enregistrer sans robot** dans la réunion.",
          "**Ceux qui utilisent déjà Ollama ou LM Studio** et peuvent garder aussi les résumés en local.",
          "**Pas pour Windows, Linux, les téléphones ou les Mac Intel**, ni pour les équipes qui ont besoin d’un support : le développeur parle d’un projet solo annexe sans équipe d’assistance."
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
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Édition gratuite MIT, offre payante",
            "Différence principale": "Résumés locaux avec Ollama"
          },
          {
            "Application": "[OpenOats](/fr/power-local-llm/openoats-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Écrit dans un seul fichier Markdown"
          },
          {
            "Application": "[Muesli](/fr/power-local-llm/muesli-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Ajoute la dictée à la transcription de réunion"
          }
        ],
        "note": "Le développeur publie son propre [comparatif](https://meetingtranscriber.app/compare.html) ; c'est le point de vue d'une partie. Aucune application n'a été testée face à une autre ici."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Tout le déroulement fonctionne-t-il hors ligne ?",
            "a": "Oui selon le README, une fois les modèles téléchargés : la transcription fonctionne hors ligne, les résumés aussi si un modèle local est configuré."
          },
          {
            "q": "Puis-je faire un compte rendu après coup ?",
            "a": "Les fichiers audio et vidéo existants peuvent être traités, et les transcriptions enregistrées transformées en notes sans retranscrire. MKV et WebM exigent ffmpeg."
          },
          {
            "q": "Quels appels sont enregistrés sans demander ?",
            "a": "Les appels Teams, Zoom et Webex des applications natives sont enregistrés dès que la surveillance est active, tout comme les autres applications réglées sur l’enregistrement automatique. Les applications réglées sur « demander d’abord » et les réunions dans le navigateur demandent avant d’enregistrer."
          },
          {
            "q": "Qui développe Meeting Transcriber ?",
            "a": "Roman Passler, qui indique Feldkirch, en Autriche, comme lieu de résidence dans les mentions légales et mène ce projet open source non commercial."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Meeting Transcriber est un choix open source activement publié pour les utilisateurs de Mac qui veulent une transcription sur l’appareil, avec noms des intervenants et sortie Markdown simple. Une nouvelle installation garde la transcription sur le Mac tant que vous n’avez pas choisi de fournisseur de résumés ; vérifiez ce réglage après une mise à jour, car un ancien réglage par défaut peut être conservé. L’app ne vise pas d’autres plateformes, et la précision de la distinction des voix reste non vérifiée."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Meeting Transcriber](https://meetingtranscriber.app), lu le 30 décembre 2026.",
          "[Confidentialité](https://meetingtranscriber.app/privacy.html), [conditions](https://meetingtranscriber.app/terms.html) et [mentions légales](https://meetingtranscriber.app/impressum.html), lus le 30 décembre 2026.",
          "[Dépôt et README](https://github.com/pasrom/meeting-transcriber), lus le 30 décembre 2026.",
          "[Version 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0), 29 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Notre fiche Meetily](/fr/power-local-llm/meetily-review) : assistant de réunion pour trois systèmes.",
          "[Notre fiche OpenOats](/fr/power-local-llm/openoats-review) : enregistreur de réunions pour Mac.",
          "[Notre fiche Muesli](/fr/power-local-llm/muesli-review) : dictée et réunions sur Mac.",
          "[Annuaire de l’IA locale](/fr/directory) : d’autres outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriber: transcripción en el Mac y resumen con la IA que elijas",
    "seoTitle": "Meeting Transcriber: en tu Mac, con la IA que elijas",
    "intro": "Meeting Transcriber es una app gratuita con licencia MIT que vive en la barra de menús de los Mac con Apple Silicon. Graba llamadas de Teams, Zoom y Webex, las transcribe en el Mac y escribe actas en Markdown. Este análisis se basa en el [sitio oficial](https://meetingtranscriber.app) y el [repositorio](https://github.com/pasrom/meeting-transcriber), leídos el 30 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.",
    "metaDescription": "Meeting Transcriber transcribe tus llamadas en el Mac y no escribe resúmenes hasta que eliges un modelo. Requisitos, datos y alternativas.",
    "twitterDescription": "Meeting Transcriber deja el audio en el Mac y resume solo con el modelo que elijas. Qué revisar antes de la primera llamada.",
    "audience": "Usuarios de Mac que graban llamadas de trabajo y necesitan saber qué queda en el equipo, qué envía el resumen y qué permisos pide la app.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber análisis",
    "targetKeywords": [
      "meeting transcriber análisis",
      "meeting transcriber mac",
      "meetingtranscriber.app",
      "transcripción local de reuniones mac",
      "meeting transcriber privacidad",
      "actas de reunión sin conexión",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Meeting Transcriber graba tus llamadas y las transcribe en tu Mac; una instalación nueva no escribe resúmenes hasta que eliges un proveedor.** **Usa un modelo local si la transcripción no debe salir nunca del equipo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Meeting Transcriber es totalmente local?",
        "answer": "En una instalación nueva, sí: el desarrollador dice que el audio nunca se sube y que el resumen está en «None», así que no se envía texto. Si eliges la Claude CLI u otro proveedor en la nube, la transcripción va a ese servicio. Una actualización desde una versión anterior a la 0.12 en la que nunca elegiste conserva el valor anterior, que en la versión de Homebrew es la Claude CLI.",
        "bullets": [
          "Versión 0.12.0, publicada el 29 de diciembre de 2026.",
          "Mac con Apple Silicon y macOS 14.2 o posterior.",
          "Gratis, licencia MIT, sin cuenta."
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
        "label": "¿Qué es Meeting Transcriber?",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Meeting Transcriber es una app de la barra de menús que graba llamadas, las transcribe en el dispositivo y distingue a los participantes."
          },
          {
            "type": "plain-terms",
            "text": "Una vez activada la vigilancia, graba tu llamada, la convierte en texto con nombres y escribe un resumen; tú eliges qué IA lo redacta, o ninguna."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.12.0 salió el 29 de diciembre de 2026.",
          "Motores de voz: WhisperKit, Parakeet y, en beta, Cohere Transcribe, todos en el dispositivo.",
          "Participantes: separación en el dispositivo y perfiles de voz guardados.",
          "Resultado: un archivo Markdown con resumen, decisiones, tareas y transcripción.",
          "Autor: proyecto en solitario de Roman Passler, con aviso legal en Feldkirch, Austria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la página de privacidad, las condiciones, el aviso legal y el repositorio, leídos el 30 de diciembre de 2026. No se instaló ni se midió nada, así que no se valora la precisión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Meeting Transcriber",
        "content": "**Elige el proveedor de resúmenes antes de tu primera reunión real.**",
        "items": [
          "Lo que el titular no dice: el resumen es una elección aparte. Una instalación nueva no escribe ninguno; una actualización desde antes de la 0.12 sin elección previa conserva el valor anterior, la Claude CLI en la versión de Homebrew, que envía la transcripción con los nombres de los hablantes a Anthropic o al destino de tu CLI, según la [página de privacidad](https://meetingtranscriber.app/privacy.html).",
          "Límite conocido: requiere Apple Silicon y macOS 14.2 o posterior; el propio desarrollador reconoce que separar voces en llamadas ruidosas y concurridas es irregular.",
          "Precaución: guarda un perfil de voz numérico por cada persona que nombres, y las [condiciones](https://meetingtranscriber.app/terms.html) dejan en tus manos el consentimiento para grabar a otros.",
          "Alternativas: [Meetily](/es/power-local-llm/meetily-review), [OpenOats](/es/power-local-llm/openoats-review) o [Muesli](/es/power-local-llm/muesli-review).",
          "Lo que aporta esta página: el flujo de datos de cada ajuste de resumen y los límites en un solo sitio."
        ],
        "note": "Leído el 30 de diciembre de 2026; PromptQuorum no ha instalado ni probado Meeting Transcriber."
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "¿Qué es Meeting Transcriber?",
        "content": [
          "**Es una grabadora de reuniones pensada para funcionar en local, que vive en la barra de menús y escribe archivos sencillos.** Tras elegir Start Watching, detecta llamadas de Teams, Zoom y Webex y graba el audio de la app y tu micrófono en dos pistas. Las reuniones en el navegador, como Google Meet, se activan aparte y piden consentimiento antes de grabar.",
          "Al terminar la llamada, la transcripción, la separación de voces y el acta se ejecutan en segundo plano. También procesa archivos de audio y vídeo ya existentes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**La app es gratuita, como DMG firmado y notarizado o mediante un tap de Homebrew.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "DMG",
            "Cómo obtenerlo": "[Última versión en GitHub](https://github.com/pasrom/meeting-transcriber/releases/latest), firmada y notarizada"
          },
          {
            "Opción": "Homebrew",
            "Cómo obtenerlo": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "Opción": "Requisitos",
            "Cómo obtenerlo": "Mac con Apple Silicon, macOS 14.2 o posterior"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html), actualizada el 29 de diciembre de 2026"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber), MIT"
          }
        ],
        "note": "Versión 0.12.0, publicada el 29 de diciembre de 2026 según GitHub. El modelo de voz predeterminado, de unos 1,6 GB, se descarga en el primer uso. Se necesitan permisos de micrófono y de grabación del audio de las apps; la grabación de pantalla y la accesibilidad son opcionales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Los puntos siguientes vienen del README y del sitio; ninguno se ha probado.**"
        ],
        "items": [
          "**Tres motores.** WhisperKit con 99 idiomas o más, Parakeet con 25 idiomas de la UE y Cohere Transcribe 2.0 con 14 idiomas como beta opcional.",
          "**Separación y reconocimiento de voces.** En el dispositivo, sin token de Hugging Face, y reconoce voces conocidas entre reuniones.",
          "**Notas de la reunión.** Se escriben solo cuando eliges un proveedor: la Claude CLI o cualquier destino compatible con OpenAI, como Ollama o LM Studio, con plantillas editables. Una instalación nueva no escribe ninguna.",
          "**Subtítulos en directo.** Durante la grabación o para una app elegida, con opción de guardarlos en un archivo.",
          "**Automatización y exportación.** La versión de Homebrew tiene una API local, desactivada por defecto; las notas se pueden exportar a Notion si lo activas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [página de privacidad](https://meetingtranscriber.app/privacy.html) afirma que no hay cuenta, analítica ni telemetría.** Grabaciones, transcripciones y perfiles de voz son archivos en tu Mac.",
          "Los usos de red que enumera son la descarga de modelos, una comprobación diaria de actualizaciones en GitHub que se puede desactivar, el paso de resumen que configures y la exportación opcional a Notion. Con Notion activado, se envían el resumen y, por defecto, la transcripción completa a tu base de datos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico ni auditado el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Mac con Apple Silicon que quieren grabar sin un bot** en la reunión.",
          "**Quien ya usa Ollama o LM Studio** y puede mantener también los resúmenes en local.",
          "**No sirve para Windows, Linux, teléfonos o Mac con Intel**, ni para equipos que necesiten soporte: el desarrollador lo define como un proyecto secundario en solitario, sin equipo de soporte."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Edición gratuita MIT, plan de pago",
            "Diferencia principal": "Resúmenes locales con Ollama"
          },
          {
            "App": "[OpenOats](/es/power-local-llm/openoats-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Guarda en un único archivo Markdown"
          },
          {
            "App": "[Muesli](/es/power-local-llm/muesli-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Añade dictado a la transcripción de reuniones"
          }
        ],
        "note": "El desarrollador publica su propia [comparativa](https://meetingtranscriber.app/compare.html); es la visión de una parte. Aquí no se probó ninguna app contra otra."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Todo el proceso funciona sin conexión?",
            "a": "Sí según el README, una vez descargados los modelos: la transcripción funciona sin conexión y los resúmenes también si configuras un modelo local."
          },
          {
            "q": "¿Puedo crear el acta más tarde?",
            "a": "Se pueden procesar archivos de audio y vídeo existentes y convertir transcripciones guardadas en notas sin volver a transcribir. MKV y WebM necesitan ffmpeg."
          },
          {
            "q": "¿Qué llamadas se graban sin preguntar?",
            "a": "Las llamadas de las apps nativas de Teams, Zoom y Webex se graban cuando la detección está activada, igual que otras apps que configures para grabar automáticamente. Las apps configuradas para preguntar antes y las reuniones en el navegador preguntan antes de grabar."
          },
          {
            "q": "¿Quién desarrolla Meeting Transcriber?",
            "a": "Roman Passler, que indica Feldkirch, Austria, como lugar de residencia en el aviso legal y lo mantiene como proyecto de código abierto no comercial."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Meeting Transcriber es una opción de código abierto con publicaciones activas para usuarios de Mac que quieren transcripción en el equipo, con nombres de hablantes y salida en Markdown. Una instalación nueva deja la transcripción en el Mac hasta que eliges un proveedor de resúmenes; revisa ese ajuste si has actualizado, porque puede conservarse un valor anterior. No es para otras plataformas, y la precisión al distinguir hablantes sigue sin verificar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Meeting Transcriber](https://meetingtranscriber.app), leído el 30 de diciembre de 2026.",
          "[Privacidad](https://meetingtranscriber.app/privacy.html), [condiciones](https://meetingtranscriber.app/terms.html) y [aviso legal](https://meetingtranscriber.app/impressum.html), leídos el 30 de diciembre de 2026.",
          "[Repositorio y README](https://github.com/pasrom/meeting-transcriber), leídos el 30 de diciembre de 2026.",
          "[Versión 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0), 29 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Meetily](/es/power-local-llm/meetily-review): asistente de reuniones para tres sistemas.",
          "[Análisis de OpenOats](/es/power-local-llm/openoats-review): grabadora de reuniones para Mac.",
          "[Análisis de Muesli](/es/power-local-llm/muesli-review): dictado y reuniones en el Mac.",
          "[Directorio de IA local](/es/directory): más herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriber: transcrição no Mac e resumo com a IA que você escolher",
    "seoTitle": "Meeting Transcriber: no Mac, com a IA que escolher",
    "intro": "O Meeting Transcriber é um app gratuito com licença MIT que fica na barra de menus de Macs com Apple Silicon. Ele grava chamadas do Teams, Zoom e Webex, transcreve no próprio Mac e gera atas em Markdown. Esta análise se baseia no [site oficial](https://meetingtranscriber.app) e no [repositório](https://github.com/pasrom/meeting-transcriber), lidos em 30 de dezembro de 2026; o PromptQuorum não instalou nem testou o app.",
    "metaDescription": "O Meeting Transcriber transcreve chamadas no Mac e só escreve resumos depois que você escolhe um modelo. Requisitos, dados e alternativas.",
    "twitterDescription": "O Meeting Transcriber mantém o áudio no Mac e resume só com o modelo que você escolher. O que conferir antes da primeira chamada.",
    "audience": "Usuários de Mac que gravam chamadas de trabalho e precisam saber o que fica no computador, o que o resumo envia e quais permissões o app pede.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber análise",
    "targetKeywords": [
      "meeting transcriber análise",
      "meeting transcriber mac",
      "meetingtranscriber.app",
      "transcrição local de reuniões mac",
      "meeting transcriber privacidade",
      "ata de reunião offline",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**O Meeting Transcriber grava suas chamadas e as transcreve no Mac; uma instalação nova não escreve resumos até você escolher um provedor.** **Use um modelo local se a transcrição nunca puder sair do computador.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Meeting Transcriber é totalmente local?",
        "answer": "Em uma instalação nova, sim: o desenvolvedor diz que o áudio nunca é enviado e que o resumo vem em “None”, portanto nenhum texto é transmitido. Se você escolher o Claude CLI ou outro provedor na nuvem, a transcrição vai para ele. Uma atualização de uma versão anterior à 0.12 em que você nunca escolheu mantém o padrão antigo, que na versão Homebrew é o Claude CLI.",
        "bullets": [
          "Versão 0.12.0, lançada em 29 de dezembro de 2026.",
          "Mac com Apple Silicon e macOS 14.2 ou posterior.",
          "Grátis, licença MIT, sem conta."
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
        "label": "O que é o Meeting Transcriber?",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Meeting Transcriber é um app de barra de menus que grava chamadas, transcreve no dispositivo e separa os participantes."
          },
          {
            "type": "plain-terms",
            "text": "Com o monitoramento ligado, ele grava a chamada, transforma em texto com nomes e escreve um resumo; você escolhe qual IA faz isso, ou nenhuma."
          }
        ],
        "items": [
          "Manutenção: a versão 0.12.0 saiu em 29 de dezembro de 2026.",
          "Motores de voz: WhisperKit, Parakeet e, em beta, Cohere Transcribe, todos no dispositivo.",
          "Participantes: separação no dispositivo e perfis de voz salvos.",
          "Saída: um arquivo Markdown com resumo, decisões, tarefas e transcrição.",
          "Autor: projeto solo de Roman Passler, com aviso legal em Feldkirch, na Áustria."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na página de privacidade, nos termos, no aviso legal e no repositório, lidos em 30 de dezembro de 2026. Nada foi instalado ou medido, portanto a precisão não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Meeting Transcriber",
        "content": "**Escolha o provedor de resumos antes da primeira reunião de verdade.**",
        "items": [
          "O que o título não diz: o resumo é uma escolha à parte. Uma instalação nova não escreve nenhum; uma atualização de antes da 0.12 sem escolha anterior mantém o padrão antigo, o Claude CLI na versão Homebrew, que envia a transcrição com os nomes dos participantes à Anthropic ou ao destino da sua CLI, segundo a [página de privacidade](https://meetingtranscriber.app/privacy.html).",
          "Limite conhecido: exige Apple Silicon e macOS 14.2 ou posterior; o próprio desenvolvedor diz que separar vozes em chamadas barulhentas e cheias funciona de forma irregular.",
          "Cuidado: um perfil numérico de voz é salvo para cada pessoa que você nomear, e os [termos](https://meetingtranscriber.app/terms.html) deixam com você o consentimento para gravar outras pessoas.",
          "Alternativas: [Meetily](/pt/power-local-llm/meetily-review), [OpenOats](/pt/power-local-llm/openoats-review) ou [Muesli](/pt/power-local-llm/muesli-review).",
          "O que esta página acrescenta: o fluxo de dados de cada ajuste de resumo e os limites num só lugar."
        ],
        "note": "Lido em 30 de dezembro de 2026; o PromptQuorum não instalou nem testou o Meeting Transcriber."
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "O que é o Meeting Transcriber?",
        "content": [
          "**É um gravador de reuniões focado no local, que fica na barra de menus e grava arquivos simples.** Depois de escolher Start Watching, ele detecta chamadas do Teams, Zoom e Webex e grava o áudio do app e o seu microfone em duas faixas. Reuniões no navegador, como o Google Meet, são opcionais e pedem consentimento antes de gravar.",
          "Ao fim da chamada, transcrição, separação de vozes e ata rodam em segundo plano. Também dá para processar arquivos de áudio e vídeo já existentes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**O app é gratuito, em DMG assinado e autenticado ou por um tap do Homebrew.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "DMG",
            "Como obter": "[Última versão no GitHub](https://github.com/pasrom/meeting-transcriber/releases/latest), assinada e autenticada"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "Opção": "Requisitos",
            "Como obter": "Mac com Apple Silicon, macOS 14.2 ou posterior"
          },
          {
            "Opção": "Site",
            "Como obter": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html), atualizada em 29 de dezembro de 2026"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber), MIT"
          }
        ],
        "note": "Versão 0.12.0, lançada em 29 de dezembro de 2026 segundo o GitHub. O modelo de fala padrão, com cerca de 1,6 GB, é baixado no primeiro uso. São necessárias permissões de microfone e de gravação do áudio dos apps; gravação de tela e acessibilidade são opcionais."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Os pontos abaixo vêm do README e do site; nenhum foi testado.**"
        ],
        "items": [
          "**Três motores.** WhisperKit com 99 idiomas ou mais, Parakeet com 25 idiomas da UE e Cohere Transcribe 2.0 com 14 idiomas em beta opcional.",
          "**Separação e reconhecimento de vozes.** No dispositivo, sem token do Hugging Face, reconhecendo vozes conhecidas entre reuniões.",
          "**Notas de reunião.** Só são escritas depois que você escolhe um provedor: o Claude CLI ou qualquer destino compatível com OpenAI, como Ollama ou LM Studio, com modelos editáveis. Uma instalação nova não escreve nenhuma.",
          "**Legendas ao vivo.** Durante a gravação ou para um app escolhido, com opção de salvar em arquivo.",
          "**Automação e exportação.** A versão do Homebrew tem uma API local, desligada por padrão; as notas podem ir para o Notion se você ativar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [página de privacidade](https://meetingtranscriber.app/privacy.html), não há conta, análise de uso nem telemetria.** Gravações, transcrições e perfis de voz são arquivos no seu Mac.",
          "Os usos de rede listados são o download dos modelos, uma verificação diária de atualização no GitHub que pode ser desligada, a etapa de resumo que você configurar e a exportação opcional para o Notion. Com o Notion ativo, o resumo e, por padrão, a transcrição completa vão para o seu banco de dados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o tráfego nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Mac com Apple Silicon que querem gravar sem um bot** na reunião.",
          "**Quem já usa Ollama ou LM Studio** e pode manter os resumos locais também.",
          "**Não serve para Windows, Linux, celular ou Mac Intel**, nem para equipes que precisam de suporte: o desenvolvedor o descreve como um projeto paralelo solo, sem equipe de suporte."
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
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Edição grátis MIT, plano pago",
            "Principal diferença": "Resumos locais com Ollama"
          },
          {
            "App": "[OpenOats](/pt/power-local-llm/openoats-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Grava em um único arquivo Markdown"
          },
          {
            "App": "[Muesli](/pt/power-local-llm/muesli-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Junta ditado e transcrição de reuniões"
          }
        ],
        "note": "O desenvolvedor publica a própria [comparação](https://meetingtranscriber.app/compare.html); é a visão de um dos lados. Aqui nenhum app foi testado contra outro."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Todo o fluxo funciona offline?",
            "a": "Sim, segundo o README, depois de baixar os modelos: a transcrição funciona offline, e os resumos também se houver um modelo local configurado."
          },
          {
            "q": "Posso gerar a ata depois?",
            "a": "Dá para processar arquivos de áudio e vídeo existentes e transformar transcrições salvas em notas sem transcrever de novo. MKV e WebM exigem ffmpeg."
          },
          {
            "q": "Quais chamadas são gravadas sem perguntar?",
            "a": "Chamadas dos apps nativos do Teams, Zoom e Webex são gravadas com a detecção ativada, assim como outros apps que você configurar para gravar automaticamente. Apps configurados para perguntar antes e reuniões no navegador pedem confirmação antes de gravar."
          },
          {
            "q": "Quem desenvolve o Meeting Transcriber?",
            "a": "Roman Passler, que informa Feldkirch, na Áustria, como local de residência no aviso legal e mantém o projeto como código aberto não comercial."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Meeting Transcriber é uma opção de código aberto com lançamentos ativos para usuários de Mac que querem transcrição no aparelho, com nomes dos participantes e saída em Markdown. Uma instalação nova mantém a transcrição no Mac até você escolher um provedor de resumos; confira essa configuração se você atualizou, porque um padrão anterior pode continuar. Ele não é para outras plataformas, e a precisão na separação de vozes segue sem verificação."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Meeting Transcriber](https://meetingtranscriber.app), lido em 30 de dezembro de 2026.",
          "[Privacidade](https://meetingtranscriber.app/privacy.html), [termos](https://meetingtranscriber.app/terms.html) e [aviso legal](https://meetingtranscriber.app/impressum.html), lidos em 30 de dezembro de 2026.",
          "[Repositório e README](https://github.com/pasrom/meeting-transcriber), lidos em 30 de dezembro de 2026.",
          "[Versão 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0), 29 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review): assistente de reuniões para três sistemas.",
          "[Análise do OpenOats](/pt/power-local-llm/openoats-review): gravador de reuniões para Mac.",
          "[Análise do Muesli](/pt/power-local-llm/muesli-review): ditado e reuniões no Mac.",
          "[Diretório de IA local](/pt/directory): mais ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriberレビュー：Macで文字起こし、要約AIは自分で選ぶ",
    "seoTitle": "Meeting Transcriber：Macで文字起こし、AIは選択式",
    "intro": "Meeting TranscriberはApple Silicon搭載Macのメニューバーで動く、MITライセンスの無料アプリです。Teams、Zoom、Webexの通話を録音し、Mac上で文字起こしをして、Markdownの議事録を作ります。本記事は[公式サイト](https://meetingtranscriber.app)と[リポジトリ](https://github.com/pasrom/meeting-transcriber)を2026年12月30日に確認してまとめました。PromptQuorumはインストールも動作確認もしていません。",
    "metaDescription": "Meeting Transcriberは通話をMac上で文字起こしし、モデルを選ぶまで要約を作りません。動作要件、データの流れ、代替アプリをまとめます。",
    "twitterDescription": "Meeting Transcriberは音声をMacに残し、要約は選んだモデルでのみ作成します。最初の通話の前に確認したいこと。",
    "audience": "仕事の通話を録音するMacユーザーで、何が端末に残り、要約で何が送信され、どの権限が必要かを知りたい方向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber レビュー",
    "targetKeywords": [
      "Meeting Transcriber レビュー",
      "Meeting Transcriber Mac",
      "meetingtranscriber.app",
      "Mac ローカル 議事録",
      "Meeting Transcriber プライバシー",
      "オフライン 文字起こし 会議",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Meeting Transcriberは通話を録音してMac上で文字起こしします。新規インストールでは、提供元を選ぶまで要約は作られません。** **文字起こしを端末の外に出したくない場合はローカルモデルを選んでください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Meeting Transcriberは完全にローカルですか?",
        "answer": "新規インストールであれば、はい。開発者によれば音声はアップロードされず、要約の設定は「None」のため、テキストは送信されません。Claude CLIなどのクラウドを選ぶと文字起こしはそこへ送られます。0.12より前から更新し、一度も選んでいない場合は以前の既定が残り、Homebrew版ではClaude CLIです。",
        "bullets": [
          "バージョン0.12.0、2026年12月29日公開。",
          "Apple Silicon搭載Mac、macOS 14.2以降。",
          "無料、MITライセンス、アカウント不要。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Meeting Transcriberとは",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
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
        "label": "代替アプリとの比較",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Meeting Transcriberは、通話を録音して端末上で文字起こしし、話者を区別するMacのメニューバーアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "監視をオンにすると通話を録音し、名前付きのテキストにして要約ファイルを作ります。どのAIに要約させるか、させないかは選べます。"
          }
        ],
        "items": [
          "メンテナンス：バージョン0.12.0が2026年12月29日に公開されました。",
          "音声エンジン:WhisperKit、Parakeet、ベータのCohere Transcribe。いずれも端末上で動きます。",
          "話者:端末上で分離し、声の特徴を保存して次回に活かします。",
          "出力:要約、決定事項、タスク、文字起こしを含むMarkdownファイル。",
          "開発者:Roman Passler氏の個人プロジェクトで、運営者表記はオーストリアのフェルトキルヒです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、プライバシーページ、利用規約、運営者表記、リポジトリを2026年12月30日に確認した内容です。インストールや計測はしていないため、精度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Meeting Transcriberをインストールする前に",
        "content": "**最初の本番の会議の前に、要約の送り先を決めてください。**",
        "items": [
          "見出しだけではわからない点：要約は別の選択です。新規インストールでは作成されません。0.12より前から更新して一度も選んでいない場合は以前の既定が残り、Homebrew版ではClaude CLIが話者名付きの文字起こしをAnthropicまたはCLIの接続先へ送ります（[プライバシーページ](https://meetingtranscriber.app/privacy.html)による）。",
          "既知の制限:Apple SiliconとmacOS 14.2以降が必要で、Intel Macは非対応です。騒がしく人数の多い通話の話者分離は、開発者自身も安定しないとしています。",
          "注意:名前を付けた話者ごとに声の数値プロファイルが保存されます。相手を録音する同意は[利用規約](https://meetingtranscriber.app/terms.html)上、利用者の責任です。",
          "代替:[Meetily](/ja/power-local-llm/meetily-review)、[OpenOats](/ja/power-local-llm/openoats-review)、[Muesli](/ja/power-local-llm/muesli-review)。",
          "本ページの追加点:要約設定ごとのデータの流れと制限をまとめています。"
        ],
        "note": "2026年12月30日に確認。PromptQuorumはMeeting Transcriberをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "Meeting Transcriberとは",
        "content": [
          "**メニューバーに常駐し、シンプルなファイルを書き出すローカル重視の会議レコーダーです。**Start Watchingを選ぶと、Teams、Zoom、Webexの通話を検出し、アプリの音声とマイクを別々のトラックで録音します。Google Meetなどのブラウザ会議は任意設定で、録音前に同意を確認します。",
          "通話が終わると、文字起こし、話者分離、議事録作成がバックグラウンドで実行されます。既存の音声や動画ファイルも処理できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**署名と公証済みのDMG、またはHomebrewのtapから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "DMG",
            "入手方法": "[GitHubの最新リリース](https://github.com/pasrom/meeting-transcriber/releases/latest)(署名・公証済み)"
          },
          {
            "項目": "Homebrew",
            "入手方法": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "項目": "動作条件",
            "入手方法": "Apple Silicon搭載Mac、macOS 14.2以降"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html)、最終更新2026年12月29日"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber)、MIT"
          }
        ],
        "note": "バージョン0.12.0、GitHubによると2026年12月29日公開。既定の音声モデル（約1.6 GB）は初回使用時にダウンロードされます。マイクとアプリ音声の録音権限が必要で、画面収録とアクセシビリティは任意です。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はREADMEとサイトに基づく内容で、動作確認はしていません。**"
        ],
        "items": [
          "**3つのエンジン。**99以上の言語のWhisperKit、EU25言語のParakeet、任意で使える14言語のベータ版Cohere Transcribe 2.0。日本語の会議ではEU言語向けのParakeetは使えないため、WhisperKitが基本の選択になります。",
          "**話者分離と認識。**Hugging Faceのトークンなしで端末上で動き、会議をまたいで既知の声を照合します。",
          "**会議ノート。** 提供元を選んで初めて作成されます。Claude CLI、またはOllamaやLM StudioなどのOpenAI互換エンドポイントで、テンプレートは編集できます。新規インストールでは作成されません。",
          "**ライブ字幕。**録音中や指定アプリの字幕を表示し、ファイルにも保存できます。",
          "**自動化と書き出し。**Homebrew版には初期状態でオフのローカルAPIがあり、有効にすればNotionへ書き出せます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーページ](https://meetingtranscriber.app/privacy.html)によると、アカウント、アクセス解析、テレメトリーはありません。**録音、文字起こし、声のプロファイルはMac内のファイルです。",
          "記載されている通信は、モデルのダウンロード、GitHubへの1日1回の更新確認(オフ可)、設定した要約工程、任意のNotion書き出しです。Notionを有効にすると、要約と、初期設定では全文の文字起こしが送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者の説明です。PromptQuorumは通信内容の調査もコード監査もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**会議にボットを参加させずに録音したい**Apple Silicon搭載Macのユーザー。",
          "**すでにOllamaやLM Studioを使っていて**、要約もローカルにしたい人。",
          "**Windows、Linux、スマートフォン、Intel Macの人**や、サポートが必要なチームには向きません。開発者はサポート体制のない個人の副業プロジェクトだと説明しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリとの比較",
        "columns": [
          "アプリ",
          "対応OS",
          "価格/ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "macOS、Windows、Linux",
            "価格/ライセンス": "無料版はMIT、有料版あり",
            "主な違い": "Ollamaでローカル要約"
          },
          {
            "アプリ": "[OpenOats](/ja/power-local-llm/openoats-review)",
            "対応OS": "macOS",
            "価格/ライセンス": "無料、MIT",
            "主な違い": "1つのMarkdownファイルに記録"
          },
          {
            "アプリ": "[Muesli](/ja/power-local-llm/muesli-review)",
            "対応OS": "macOS",
            "価格/ライセンス": "無料、MIT",
            "主な違い": "音声入力と会議の文字起こしを併せ持つ"
          }
        ],
        "note": "開発者は独自の[比較ページ](https://meetingtranscriber.app/compare.html)を公開していますが、当事者の視点です。本記事ではアプリ同士の比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "一連の作業はオフラインでできますか?",
            "a": "READMEによると、モデル取得後は文字起こしがオフラインで動き、ローカルモデルを設定すれば要約もできます。"
          },
          {
            "q": "後から議事録を作れますか?",
            "a": "既存の音声や動画を処理でき、保存した文字起こしは再度の文字起こしなしで議事録にできます。MKVとWebMにはffmpegが必要です。"
          },
          {
            "q": "確認なしで録音される通話はありますか?",
            "a": "監視を有効にすると、TeamsやZoom、Webexのネイティブアプリの通話は録音されます。自動録音に設定したほかのアプリも同様です。「先に確認」に設定したアプリとブラウザ会議は、録音前に確認します。"
          },
          {
            "q": "開発者は誰ですか?",
            "a": "Roman Passler氏です。運営者表記で居住地をオーストリアのフェルトキルヒとし、非営利のオープンソースとして公開しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "Meeting Transcriberは、端末上の文字起こし、話者名、シンプルなMarkdown出力を求めるMacユーザー向けの、更新が続くオープンソースの選択肢です。新規インストールでは、要約の提供元を選ぶまで文字起こしはMacに残ります。更新した場合は以前の既定が引き継がれることがあるので設定を確認してください。他のプラットフォーム向けではなく、話者分離の精度は未検証です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Meeting Transcriber公式サイト](https://meetingtranscriber.app)、2026年12月30日確認。",
          "[プライバシー](https://meetingtranscriber.app/privacy.html)、[利用規約](https://meetingtranscriber.app/terms.html)、[運営者表記](https://meetingtranscriber.app/impressum.html)、2026年12月30日確認。",
          "[リポジトリとREADME](https://github.com/pasrom/meeting-transcriber)、2026年12月30日確認。",
          "[リリース0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0)、2026年12月29日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review):3つのOSに対応する会議アシスタント。",
          "[OpenOatsレビュー](/ja/power-local-llm/openoats-review):Mac向け会議レコーダー。",
          "[Muesliレビュー](/ja/power-local-llm/muesli-review):Macの音声入力と会議。",
          "[ローカルAIディレクトリ](/ja/directory):ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriber 评测：在 Mac 上转写，摘要 AI 由你选择",
    "seoTitle": "Meeting Transcriber：Mac 本机转写，摘要模型自选",
    "intro": "Meeting Transcriber 是一款免费、采用 MIT 许可证的菜单栏应用,运行在 Apple Silicon Mac 上,可录制 Teams、Zoom 和 Webex 通话,在本机转写并生成 Markdown 会议纪要。本文依据[官方网站](https://meetingtranscriber.app)和[代码仓库](https://github.com/pasrom/meeting-transcriber),于 2026年12月30日查阅;PromptQuorum 没有安装或测试过该应用。",
    "metaDescription": "Meeting Transcriber 在 Mac 上录制并转写通话，选择模型之前不会生成摘要。本文整理系统要求、数据流向和替代应用。",
    "twitterDescription": "Meeting Transcriber 让音频留在 Mac 上，只用你选择的模型生成摘要。首次通话前应检查什么。",
    "audience": "适合在 Mac 上录制工作通话,并想弄清哪些内容留在本机、摘要会发送什么、应用需要哪些权限的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber 点评",
    "targetKeywords": [
      "Meeting Transcriber 点评",
      "Meeting Transcriber Mac",
      "meetingtranscriber.app",
      "Mac 本地会议转写",
      "Meeting Transcriber 隐私",
      "离线会议纪要",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Meeting Transcriber 录制通话并在 Mac 上转写；全新安装在你选择服务之前不会生成摘要。** **如果转写文本绝不能离开电脑，请选择本地模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Meeting Transcriber 是完全本地的吗?",
        "answer": "全新安装的情况下是：开发者表示音频从不上传，摘要默认为“None”，因此不发送任何文本。若选择 Claude CLI 或其他云服务，转写文本会发给它。从 0.12 之前版本更新且从未选择过的安装会保留原默认项，Homebrew 版为 Claude CLI。",
        "bullets": [
          "版本 0.12.0，发布于2026年12月29日。",
          "需 Apple Silicon Mac,macOS 14.2 及以上。",
          "免费,MIT 许可证,无需账号。"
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
        "label": "Meeting Transcriber 是什么",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "下载方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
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
        "label": "参考来源",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Meeting Transcriber 是一款 Mac 菜单栏应用,录制通话、在本机转写并区分发言人。"
          },
          {
            "type": "plain-terms",
            "text": "开启监听后,它录下通话,转成带姓名的文字并写出摘要文件;由哪个 AI 写摘要,或者不写,由你决定。"
          }
        ],
        "items": [
          "维护情况：版本 0.12.0 发布于2026年12月29日。",
          "语音引擎:WhisperKit、Parakeet 以及测试中的 Cohere Transcribe,均在本机运行。",
          "发言人:在本机区分,并保存声纹供以后识别。",
          "输出:包含摘要、决议、任务和转写全文的 Markdown 文件。",
          "作者:Roman Passler 的个人项目,版权声明页标注奥地利费尔德基希。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官方网站、隐私页面、使用条款、法律声明和代码仓库,查阅于 2026年12月30日。未安装也未做测量,因此不评价准确率。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Meeting Transcriber 之前",
        "content": "**请在第一次正式会议之前选好摘要服务。**",
        "items": [
          "标题没有说的是：摘要是单独的选择。全新安装不生成摘要；从 0.12 之前版本更新且从未选择的安装保留原默认项，Homebrew 版为 Claude CLI，会把带发言人姓名的转写文本发送给 Anthropic 或你的 CLI 端点（据[隐私页面](https://meetingtranscriber.app/privacy.html)）。",
          "已知限制:需要 Apple Silicon 和 macOS 14.2 及以上,不支持 Intel Mac;开发者自己也称嘈杂多人通话的发言人区分时好时坏。",
          "需要留意:每位被命名的发言人都会保存一个数字声纹;按[使用条款](https://meetingtranscriber.app/terms.html),录制他人的同意由你负责。",
          "替代方案:[Meetily](/zh/power-local-llm/meetily-review)、[OpenOats](/zh/power-local-llm/openoats-review) 或 [Muesli](/zh/power-local-llm/muesli-review)。",
          "本页补充的内容:把各摘要设置的数据流向和限制放在一处。"
        ],
        "note": "查阅于 2026年12月30日;PromptQuorum 没有安装或测试过 Meeting Transcriber。"
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "Meeting Transcriber 是什么",
        "content": [
          "**它是一款以本地处理为主的会议录音工具,常驻菜单栏,输出普通文件。**选择 Start Watching 后,它会检测 Teams、Zoom 和 Webex 通话,把应用音频和麦克风分两轨录制。Google Meet 等浏览器会议需手动开启,录制前会征求同意。",
          "通话结束后,转写、发言人区分和会议纪要在后台完成。它也能处理已有的音频和视频文件。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "下载方式",
        "content": [
          "**应用免费,可下载经签名和公证的 DMG,或通过 Homebrew tap 安装。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "DMG",
            "获取方式": "[GitHub 最新版本](https://github.com/pasrom/meeting-transcriber/releases/latest),已签名并公证"
          },
          {
            "项目": "Homebrew",
            "获取方式": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "项目": "系统要求",
            "获取方式": "Apple Silicon Mac,macOS 14.2 及以上"
          },
          {
            "项目": "官网",
            "获取方式": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html)，最后更新：2026年12月29日"
          },
          {
            "项目": "源代码",
            "获取方式": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber),MIT"
          }
        ],
        "note": "版本 0.12.0，据 GitHub 发布于2026年12月29日。默认语音模型约 1.6 GB，首次使用时下载。需要麦克风和应用音频录制权限；屏幕录制和辅助功能为可选。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下内容来自 README 和官网,均未经过测试。**"
        ],
        "items": [
          "**三种引擎。**支持 99 种以上语言的 WhisperKit、支持 25 种欧盟语言的 Parakeet,以及可选的 14 语言测试版 Cohere Transcribe 2.0。中文会议不在 Parakeet 的欧盟语言范围内。",
          "**发言人区分与识别。**在本机运行,无需 Hugging Face 令牌,可跨会议匹配已知声音。",
          "**会议笔记。** 仅在你选择服务后生成：Claude CLI，或 Ollama、LM Studio 等兼容 OpenAI 的端点，模板可编辑。全新安装不生成。",
          "**实时字幕。**录音时或针对指定应用显示字幕,并可写入文件。",
          "**自动化与导出。**Homebrew 版提供默认关闭的本机 API;开启后可把纪要导出到 Notion。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[隐私页面](https://meetingtranscriber.app/privacy.html)称没有账号、统计分析或遥测。**录音、转写和声纹都是 Mac 上的文件。",
          "列出的联网用途有:下载模型、每天向 GitHub 检查更新(可关闭)、你配置的摘要步骤,以及可选的 Notion 导出。开启 Notion 后,摘要以及默认情况下的完整转写会发送到你的数据库。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发者的说法。PromptQuorum 没有检查网络流量,也没有审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**不想让机器人进会议、又要录音的** Apple Silicon Mac 用户。",
          "**已经在用 Ollama 或 LM Studio**、希望摘要也留在本地的人。",
          "**Windows、Linux、手机或 Intel Mac 用户**,以及需要厂商支持的团队,不适合:开发者称这是没有支持团队的个人业余项目。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "macOS、Windows、Linux",
            "价格/许可证": "免费版 MIT,另有付费版",
            "主要区别": "用 Ollama 做本地摘要"
          },
          {
            "应用": "[OpenOats](/zh/power-local-llm/openoats-review)",
            "平台": "macOS",
            "价格/许可证": "免费,MIT",
            "主要区别": "记录到单个 Markdown 文件"
          },
          {
            "应用": "[Muesli](/zh/power-local-llm/muesli-review)",
            "平台": "macOS",
            "价格/许可证": "免费,MIT",
            "主要区别": "在会议转写之外提供听写"
          }
        ],
        "note": "开发者发布了自己的[对比页面](https://meetingtranscriber.app/compare.html),属于一方观点。本文没有对这些应用做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "整个流程能离线完成吗?",
            "a": "README 称模型下载后转写可离线进行;配置了本地模型,摘要也能离线生成。"
          },
          {
            "q": "能否事后生成纪要?",
            "a": "可以处理已有音视频文件,已保存的文字转写无需重新转写即可生成纪要。MKV 和 WebM 需要 ffmpeg。"
          },
          {
            "q": "哪些通话会不经询问就录音?",
            "a": "开启监听后，Teams、Zoom 和 Webex 原生应用的通话会被录制，设为自动录制的其他应用也一样。设为“先询问”的应用和浏览器会议会在录制前询问。"
          },
          {
            "q": "谁开发了 Meeting Transcriber?",
            "a": "Roman Passler,他在法律声明中写明居住地为奥地利费尔德基希,并以非商业开源项目形式维护。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Meeting Transcriber 是持续发布更新的开源选择，适合想在本机转写、带发言人姓名并输出 Markdown 的 Mac 用户。全新安装在你选择摘要服务之前，转写文本留在 Mac 上；如果是更新安装，请检查该设置，因为原默认项可能保留。它不面向其他平台，发言人区分的准确度尚未验证。"
      },
      "sources": {
        "id": "sources",
        "title": "参考来源",
        "items": [
          "[Meeting Transcriber 官网](https://meetingtranscriber.app),查阅于 2026年12月30日。",
          "[隐私政策](https://meetingtranscriber.app/privacy.html)、[使用条款](https://meetingtranscriber.app/terms.html)与[法律声明](https://meetingtranscriber.app/impressum.html),查阅于 2026年12月30日。",
          "[代码仓库与 README](https://github.com/pasrom/meeting-transcriber),查阅于 2026年12月30日。",
          "[版本 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0)，2026年12月29日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Meetily 点评](/zh/power-local-llm/meetily-review):支持三种桌面系统的会议助手。",
          "[OpenOats 点评](/zh/power-local-llm/openoats-review):Mac 会议录音工具。",
          "[Muesli 点评](/zh/power-local-llm/muesli-review):Mac 上的听写与会议。",
          "[本地 AI 目录](/zh/directory):更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Meeting Transcriber: تفريغ على Mac وملخّص بالذكاء الاصطناعي الذي تختاره",
    "seoTitle": "Meeting Transcriber: تفريغ على Mac ونموذج من اختيارك",
    "intro": "Meeting Transcriber تطبيق مجاني برخصة MIT يعمل من شريط القوائم على أجهزة Mac بمعالج Apple Silicon. يسجّل مكالمات Teams وZoom وWebex ويفرّغها على الجهاز ويكتب محاضر بصيغة Markdown. تعتمد هذه المراجعة على [الموقع الرسمي](https://meetingtranscriber.app) و[المستودع](https://github.com/pasrom/meeting-transcriber)، وقد قُرئا في 30 ديسمبر 2026؛ لم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "يسجّل Meeting Transcriber المكالمات ويفرّغها على Mac ولا يكتب ملخّصًا حتى تختار نموذجًا. المتطلبات وتدفق البيانات والبدائل.",
    "twitterDescription": "يُبقي Meeting Transcriber الصوت على Mac ولا يلخّص إلا بالنموذج الذي تختاره. ما ينبغي التحقق منه قبل أول مكالمة.",
    "audience": "لمستخدمي Mac الذين يسجلون مكالمات العمل ويريدون معرفة ما يبقى على الجهاز وما يرسله التلخيص والأذونات المطلوبة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Meeting Transcriber",
    "targetKeywords": [
      "مراجعة Meeting Transcriber",
      "Meeting Transcriber على Mac",
      "meetingtranscriber.app",
      "تفريغ الاجتماعات محليًا",
      "خصوصية Meeting Transcriber",
      "محاضر اجتماعات دون إنترنت",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**يسجّل Meeting Transcriber مكالماتك ويفرّغها على جهاز Mac، ولا يكتب التثبيت الجديد أي ملخّص حتى تختار مزوّدًا.** **اختر نموذجًا محليًا إذا كان يجب ألا يغادر التفريغ الجهاز.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل Meeting Transcriber محلي بالكامل؟",
        "answer": "في التثبيت الجديد نعم: يقول المطوّر إن الصوت لا يُرفع أبدًا وإن الملخّص مضبوط على «None»، فلا يُرسل أي نص. وإن اخترت Claude CLI أو مزوّدًا سحابيًا آخر أُرسل التفريغ إليه. أما التحديث من إصدار أقدم من 0.12 دون اختيار سابق فيُبقي الإعداد القديم، وهو Claude CLI في إصدار Homebrew.",
        "bullets": [
          "الإصدار 0.12.0، صدر في 29 ديسمبر 2026.",
          "جهاز Mac بمعالج Apple Silicon ونظام macOS 14.2 أو أحدث.",
          "مجاني برخصة MIT ودون حساب."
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
        "label": "ما هو Meeting Transcriber؟",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما الذي يفعله",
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
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Meeting Transcriber تطبيق في شريط قوائم Mac يسجل المكالمات ويفرغها على الجهاز ويميز المتحدثين."
          },
          {
            "type": "plain-terms",
            "text": "بعد تفعيل المراقبة يسجل مكالمتك ويحولها إلى نص بأسماء المتحدثين ويكتب ملخصًا؛ وأنت تختار الذكاء الاصطناعي الذي يكتبه أو لا شيء."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.12.0 في 29 ديسمبر 2026.",
          "محركات الصوت: WhisperKit وParakeet وCohere Transcribe التجريبي، وكلها على الجهاز.",
          "المتحدثون: يُفصلون على الجهاز مع حفظ بصمات صوتية للاجتماعات اللاحقة.",
          "المخرجات: ملف Markdown يضم الملخص والقرارات والمهام والنص.",
          "المطوّر: مشروع فردي لـ Roman Passler، وبيان النشر يذكر Feldkirch في النمسا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع وصفحة الخصوصية والشروط وبيان النشر والمستودع، وقد قُرئت في 30 ديسمبر 2026. لم يُثبَّت شيء ولم يُقَس، لذا لا تقييم للدقة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Meeting Transcriber",
        "content": "**حدد مزوّد الملخصات قبل أول اجتماع فعلي.**",
        "items": [
          "ما لا يقوله العنوان: الملخّص خيار مستقل. التثبيت الجديد لا يكتب ملخّصًا؛ أما التحديث من إصدار أقدم من 0.12 دون اختيار سابق فيُبقي الإعداد القديم، وهو Claude CLI في إصدار Homebrew، الذي يرسل التفريغ مع أسماء المتحدثين إلى Anthropic أو إلى نقطة اتصال أداتك، بحسب [صفحة الخصوصية](https://meetingtranscriber.app/privacy.html).",
          "قيد معروف: يتطلب Apple Silicon وmacOS 14.2 أو أحدث، ولا يعمل على Intel؛ ويقر المطوّر بأن فصل المتحدثين في المكالمات الصاخبة المزدحمة غير مستقر.",
          "انتبه: تُحفظ بصمة صوتية رقمية لكل شخص تسميه، و[الشروط](https://meetingtranscriber.app/terms.html) تجعل موافقة الآخرين على التسجيل مسؤوليتك.",
          "بدائل: [Meetily](/ar/power-local-llm/meetily-review) أو [OpenOats](/ar/power-local-llm/openoats-review) أو [Muesli](/ar/power-local-llm/muesli-review).",
          "ما تضيفه هذه الصفحة: مسار البيانات لكل إعداد تلخيص والقيود في مكان واحد."
        ],
        "note": "قُرئ في 30 ديسمبر 2026؛ لم يثبّت PromptQuorum تطبيق Meeting Transcriber ولم يختبره."
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "ما هو Meeting Transcriber؟",
        "content": [
          "**إنه مسجل اجتماعات يعتمد على المعالجة المحلية، يعيش في شريط القوائم ويكتب ملفات بسيطة.** بعد اختيار Start Watching يكتشف مكالمات Teams وZoom وWebex ويسجل صوت التطبيق والميكروفون في مسارين. اجتماعات المتصفح مثل Google Meet اختيارية وتطلب الموافقة قبل التسجيل.",
          "بعد انتهاء المكالمة يجري التفريغ وفصل المتحدثين وكتابة المحضر في الخلفية. ويمكنه معالجة ملفات صوت وفيديو موجودة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليه",
        "content": [
          "**التطبيق مجاني، على شكل DMG موقّع وموثّق أو عبر tap في Homebrew.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "DMG",
            "طريقة الحصول": "[أحدث إصدار على GitHub](https://github.com/pasrom/meeting-transcriber/releases/latest)، موقّع وموثّق"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "الخيار": "المتطلبات",
            "طريقة الحصول": "Mac بمعالج Apple Silicon ونظام macOS 14.2 أو أحدث"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html)، آخر تحديث 29 ديسمبر 2026"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber)، MIT"
          }
        ],
        "note": "الإصدار 0.12.0، صدر في 29 ديسمبر 2026 بحسب GitHub. يُنزَّل نموذج الكلام الافتراضي، بحجم نحو 1.6 GB، عند أول استخدام. أذونات الميكروفون وتسجيل صوت التطبيقات مطلوبة؛ وتسجيل الشاشة وإمكانية الوصول اختياريان."
      },
      "features": {
        "id": "key-features",
        "title": "ما الذي يفعله",
        "content": [
          "**النقاط التالية مأخوذة من README والموقع، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**ثلاثة محركات.** WhisperKit بـ 99 لغة أو أكثر، وParakeet بـ 25 لغة من لغات الاتحاد الأوروبي، وCohere Transcribe 2.0 بـ 14 لغة كنسخة تجريبية اختيارية.",
          "**فصل المتحدثين والتعرف عليهم.** على الجهاز دون رمز Hugging Face، مع مطابقة الأصوات المعروفة بين الاجتماعات.",
          "**ملاحظات الاجتماع.** لا تُكتب إلا بعد اختيار مزوّد: Claude CLI أو أي نقطة اتصال متوافقة مع OpenAI مثل Ollama أو LM Studio، بقوالب قابلة للتعديل. التثبيت الجديد لا يكتب أي ملاحظات.",
          "**ترجمة فورية على الشاشة.** أثناء التسجيل أو لتطبيق محدد، مع إمكانية الحفظ في ملف.",
          "**الأتمتة والتصدير.** يوفر إصدار Homebrew واجهة API محلية معطلة افتراضيًا، ويمكن تصدير الملاحظات إلى Notion إذا فعّلت ذلك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**تقول [صفحة الخصوصية](https://meetingtranscriber.app/privacy.html) إنه لا حساب ولا تحليلات ولا قياس عن بُعد.** التسجيلات والنصوص والبصمات الصوتية ملفات على جهازك.",
          "استخدامات الشبكة المذكورة هي تنزيل النماذج، وفحص يومي للتحديثات على GitHub يمكن إيقافه، وخطوة التلخيص التي تضبطها، والتصدير الاختياري إلى Notion. عند تفعيل Notion يُرسل الملخص، وافتراضيًا النص الكامل، إلى قاعدة بياناتك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم يفحص PromptQuorum حركة الشبكة ولم يدقق الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Mac بمعالج Apple Silicon الذين يريدون التسجيل دون روبوت** ينضم إلى الاجتماع.",
          "**من يستخدم Ollama أو LM Studio بالفعل** ويمكنه إبقاء الملخصات محلية أيضًا.",
          "**لا يناسب مستخدمي Windows أو Linux أو الهواتف أو Mac بمعالج Intel**، ولا الفرق التي تحتاج إلى دعم: يصفه المطوّر بأنه مشروع جانبي فردي دون فريق دعم."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "الأنظمة",
          "السعر / الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "الأنظمة": "macOS وWindows وLinux",
            "السعر / الرخصة": "نسخة مجانية MIT وخطة مدفوعة",
            "الفرق الأساسي": "ملخصات محلية عبر Ollama"
          },
          {
            "التطبيق": "[OpenOats](/ar/power-local-llm/openoats-review)",
            "الأنظمة": "macOS",
            "السعر / الرخصة": "مجاني، MIT",
            "الفرق الأساسي": "يسجل في ملف Markdown واحد"
          },
          {
            "التطبيق": "[Muesli](/ar/power-local-llm/muesli-review)",
            "الأنظمة": "macOS",
            "السعر / الرخصة": "مجاني، MIT",
            "الفرق الأساسي": "يجمع الإملاء وتفريغ الاجتماعات"
          }
        ],
        "note": "ينشر المطوّر [مقارنة خاصة به](https://meetingtranscriber.app/compare.html)، وهي وجهة نظر طرف واحد. لم يُختبر هنا أي تطبيق مقابل آخر."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل يعمل المسار كله دون إنترنت؟",
            "a": "نعم وفق README بعد تنزيل النماذج: التفريغ يعمل دون اتصال، وكذلك الملخصات إذا أعددت نموذجًا محليًا."
          },
          {
            "q": "هل يمكنني إعداد المحضر لاحقًا؟",
            "a": "يمكن معالجة ملفات صوت وفيديو موجودة، وتحويل النصوص المحفوظة إلى ملاحظات دون إعادة التفريغ. ويتطلب MKV وWebM أداة ffmpeg."
          },
          {
            "q": "أي المكالمات تُسجَّل دون سؤال؟",
            "a": "تُسجَّل مكالمات تطبيقات Teams وZoom وWebex الأصلية بمجرد تشغيل المراقبة، وكذلك التطبيقات الأخرى التي تضبطها على التسجيل التلقائي. أما التطبيقات المضبوطة على السؤال أولًا واجتماعات المتصفح فتسأل قبل التسجيل."
          },
          {
            "q": "من يطوّر Meeting Transcriber؟",
            "a": "Roman Passler، ويذكر في بيان النشر أنه مقيم في Feldkirch بالنمسا ويدير المشروع مفتوح المصدر دون غرض تجاري."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يُعد Meeting Transcriber خيارًا مفتوح المصدر يصدر بانتظام لمستخدمي Mac الذين يريدون تفريغًا على الجهاز مع أسماء المتحدثين ومخرجات Markdown بسيطة. يُبقي التثبيت الجديد التفريغ على Mac حتى تختار مزوّدًا للملخّصات؛ فتحقق من هذا الإعداد إذا كنت قد حدّثت، لأن إعدادًا سابقًا قد يبقى. وهو غير موجّه لمنصات أخرى، ودقة تمييز المتحدثين لم يُتحقق منها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Meeting Transcriber](https://meetingtranscriber.app)، قُرئ في 30 ديسمبر 2026.",
          "[الخصوصية](https://meetingtranscriber.app/privacy.html) و[الشروط](https://meetingtranscriber.app/terms.html) و[بيان النشر](https://meetingtranscriber.app/impressum.html)، قُرئت في 30 ديسمبر 2026.",
          "[المستودع وملف README](https://github.com/pasrom/meeting-transcriber)، قُرئا في 30 ديسمبر 2026.",
          "[الإصدار 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0)، 29 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review): مساعد اجتماعات لثلاثة أنظمة.",
          "[مراجعة OpenOats](/ar/power-local-llm/openoats-review): مسجل اجتماعات لـ Mac.",
          "[مراجعة Muesli](/ar/power-local-llm/muesli-review): إملاء واجتماعات على Mac.",
          "[دليل الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-30",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Meeting Transcriber 리뷰: Mac에서 받아쓰고 요약 AI는 직접 선택",
    "seoTitle": "Meeting Transcriber: Mac 받아쓰기, 요약 AI는 선택",
    "intro": "Meeting Transcriber는 Apple Silicon Mac의 메뉴 막대에서 동작하는 MIT 라이선스 무료 앱입니다. Teams, Zoom, Webex 통화를 녹음하고 Mac에서 받아쓴 뒤 Markdown 회의록을 만듭니다. 이 글은 [공식 사이트](https://meetingtranscriber.app)와 [저장소](https://github.com/pasrom/meeting-transcriber)를 2026년 12월 30일에 확인해 작성했으며, PromptQuorum은 앱을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Meeting Transcriber는 통화를 Mac에서 받아쓰며 모델을 고르기 전에는 요약을 만들지 않습니다. 요구 사항, 데이터 흐름, 대안을 정리합니다.",
    "twitterDescription": "Meeting Transcriber는 음성을 Mac에 두고, 선택한 모델로만 요약합니다. 첫 통화 전에 확인할 점.",
    "audience": "업무 통화를 녹음하는 Mac 사용자 중 무엇이 컴퓨터에 남고 요약이 무엇을 보내며 어떤 권한이 필요한지 알고 싶은 분을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Meeting Transcriber 리뷰",
    "targetKeywords": [
      "Meeting Transcriber 리뷰",
      "Meeting Transcriber Mac",
      "meetingtranscriber.app",
      "Mac 로컬 회의 받아쓰기",
      "Meeting Transcriber 개인정보",
      "오프라인 회의록",
      "pasrom meeting transcriber"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Cohere Transcribe"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Meeting Transcriber는 통화를 녹음해 Mac에서 받아쓰며, 새로 설치하면 제공자를 고르기 전까지 요약을 만들지 않습니다.** **받아쓰기 내용이 기기를 벗어나면 안 된다면 로컬 모델을 고르십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Meeting Transcriber는 완전히 로컬입니까?",
        "answer": "새로 설치한 경우에는 그렇습니다. 개발자에 따르면 음성은 업로드되지 않고 요약 설정이 “None”이어서 텍스트가 전송되지 않습니다. Claude CLI 등 클라우드 제공자를 고르면 받아쓰기 내용이 그곳으로 갑니다. 0.12 이전 버전에서 업데이트하고 한 번도 고르지 않았다면 이전 기본값이 유지되며, Homebrew 버전에서는 Claude CLI입니다.",
        "bullets": [
          "버전 0.12.0, 2026년 12월 29일 출시.",
          "Apple Silicon Mac, macOS 14.2 이상.",
          "무료, MIT 라이선스, 계정 없음."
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
        "label": "Meeting Transcriber란",
        "anchor": "what-is-meeting-transcriber"
      },
      {
        "label": "다운로드",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "누구에게 맞는가",
        "anchor": "who-should-use"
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
        "label": "관련 글",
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
            "text": "Meeting Transcriber는 통화를 녹음해 기기에서 받아쓰고 화자를 구분하는 Mac 메뉴 막대 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "감시를 켜 두면 통화를 녹음해 이름이 붙은 글로 바꾸고 요약 파일을 만듭니다. 어떤 AI가 요약할지, 아예 안 할지는 직접 고릅니다."
          }
        ],
        "items": [
          "유지 관리: 버전 0.12.0이 2026년 12월 29일에 출시되었습니다.",
          "음성 엔진: WhisperKit, Parakeet, 베타인 Cohere Transcribe가 모두 기기에서 동작합니다.",
          "화자: 기기에서 구분하고 다음 회의를 위해 음성 프로필을 저장합니다.",
          "출력: 요약, 결정 사항, 할 일, 녹취록이 담긴 Markdown 파일.",
          "개발자: Roman Passler의 개인 프로젝트이며, 법적 고지에는 오스트리아 펠트키르히가 적혀 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 사이트, 개인정보 페이지, 약관, 법적 고지, 저장소를 2026년 12월 30일에 확인한 내용입니다. 설치나 측정은 하지 않아 정확도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Meeting Transcriber 설치 전 확인",
        "content": "**첫 실제 회의 전에 요약 제공자부터 정하십시오.**",
        "items": [
          "제목이 말하지 않는 점: 요약은 따로 고르는 항목입니다. 새로 설치하면 요약이 만들어지지 않습니다. 0.12 이전에서 업데이트하고 고른 적이 없으면 이전 기본값이 유지되며, Homebrew 버전의 Claude CLI는 화자 이름이 포함된 받아쓰기 내용을 Anthropic 또는 CLI의 연결 대상으로 보냅니다([개인정보 페이지](https://meetingtranscriber.app/privacy.html) 기준).",
          "알려진 제약: Apple Silicon과 macOS 14.2 이상이 필요해 Intel Mac은 지원하지 않습니다. 개발자도 시끄럽고 사람이 많은 통화의 화자 구분은 들쑥날쑥하다고 말합니다.",
          "주의: 이름을 붙인 사람마다 숫자 음성 프로필이 저장되며, [약관](https://meetingtranscriber.app/terms.html)상 상대방 녹음 동의는 사용자의 책임입니다.",
          "대안: [Meetily](/ko/power-local-llm/meetily-review), [OpenOats](/ko/power-local-llm/openoats-review), [Muesli](/ko/power-local-llm/muesli-review).",
          "이 페이지가 더하는 것: 요약 설정별 데이터 흐름과 제약을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 30일에 확인했으며, PromptQuorum은 Meeting Transcriber를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-meeting-transcriber",
        "title": "Meeting Transcriber란",
        "content": [
          "**메뉴 막대에 상주하며 단순한 파일을 만드는 로컬 우선 회의 녹음기입니다.** Start Watching을 고르면 Teams, Zoom, Webex 통화를 감지해 앱 소리와 마이크를 두 트랙으로 녹음합니다. Google Meet 같은 브라우저 회의는 선택 기능이며 녹음 전에 동의를 묻습니다.",
          "통화가 끝나면 받아쓰기, 화자 구분, 회의록 작성이 백그라운드에서 진행됩니다. 기존 음성·영상 파일도 처리할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드",
        "content": [
          "**서명·공증된 DMG나 Homebrew tap으로 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "DMG",
            "받는 방법": "[GitHub 최신 릴리스](https://github.com/pasrom/meeting-transcriber/releases/latest), 서명·공증됨"
          },
          {
            "항목": "Homebrew",
            "받는 방법": "`brew install --cask pasrom/meeting-transcriber/meeting-transcriber`"
          },
          {
            "항목": "요구 사항",
            "받는 방법": "Apple Silicon Mac, macOS 14.2 이상"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[meetingtranscriber.app](https://meetingtranscriber.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[meetingtranscriber.app/privacy.html](https://meetingtranscriber.app/privacy.html), 최종 업데이트 2026년 12월 29일"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[pasrom/meeting-transcriber](https://github.com/pasrom/meeting-transcriber), MIT"
          }
        ],
        "note": "버전 0.12.0, GitHub 기준 2026년 12월 29일 출시. 약 1.6 GB의 기본 음성 모델은 처음 사용할 때 내려받습니다. 마이크와 앱 오디오 녹음 권한이 필요하며 화면 기록과 손쉬운 사용은 선택 사항입니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래 내용은 README와 사이트에서 가져온 것이며 시험하지 않았습니다.**"
        ],
        "items": [
          "**세 가지 엔진.** 99개 이상 언어의 WhisperKit, EU 25개 언어의 Parakeet, 선택형 베타인 14개 언어의 Cohere Transcribe 2.0입니다. 한국어 회의에는 EU 언어용인 Parakeet을 쓸 수 없어 WhisperKit이 기본 선택입니다.",
          "**화자 구분과 인식.** Hugging Face 토큰 없이 기기에서 동작하며 회의 간에 아는 목소리를 맞춰 줍니다.",
          "**회의 노트.** 제공자를 고른 뒤에만 작성됩니다. Claude CLI 또는 Ollama, LM Studio 같은 OpenAI 호환 엔드포인트를 쓰며 템플릿을 수정할 수 있습니다. 새로 설치하면 작성되지 않습니다.",
          "**실시간 자막.** 녹음 중 또는 선택한 앱의 자막을 보여 주고 파일로 저장할 수 있습니다.",
          "**자동화와 내보내기.** Homebrew 버전에는 기본값이 꺼짐인 로컬 API가 있고, 켜면 Notion으로 내보낼 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 페이지](https://meetingtranscriber.app/privacy.html)에 따르면 계정, 분석, 원격 측정이 없습니다.** 녹음, 녹취록, 음성 프로필은 Mac의 파일입니다.",
          "명시된 네트워크 용도는 모델 다운로드, 끌 수 있는 GitHub 일일 업데이트 확인, 설정한 요약 단계, 선택형 Notion 내보내기입니다. Notion을 켜면 요약과 기본값으로 전체 녹취록이 데이터베이스로 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 맞는가",
        "items": [
          "**회의에 봇을 들이지 않고 녹음하려는** Apple Silicon Mac 사용자.",
          "**이미 Ollama나 LM Studio를 쓰고 있어** 요약까지 로컬로 둘 수 있는 사람.",
          "**Windows, Linux, 휴대전화, Intel Mac 사용자**나 지원이 필요한 팀에는 맞지 않습니다. 개발자는 지원 팀이 없는 개인 부업 프로젝트라고 설명합니다."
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료판 MIT, 유료 등급",
            "핵심 차이": "Ollama로 로컬 요약"
          },
          {
            "앱": "[OpenOats](/ko/power-local-llm/openoats-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "하나의 Markdown 파일에 기록"
          },
          {
            "앱": "[Muesli](/ko/power-local-llm/muesli-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "받아쓰기와 회의 녹취를 함께 제공"
          }
        ],
        "note": "개발자가 직접 만든 [비교 페이지](https://meetingtranscriber.app/compare.html)가 있지만 한쪽의 시각입니다. 여기서는 앱끼리 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "전체 과정이 오프라인으로 됩니까?",
            "a": "README에 따르면 모델을 받은 뒤에는 받아쓰기가 오프라인으로 동작하고, 로컬 모델을 설정하면 요약도 됩니다."
          },
          {
            "q": "나중에 회의록을 만들 수 있습니까?",
            "a": "기존 음성·영상 파일을 처리할 수 있고, 저장한 텍스트 녹취록은 다시 받아쓰지 않고 회의록으로 만들 수 있습니다. MKV와 WebM에는 ffmpeg가 필요합니다."
          },
          {
            "q": "묻지 않고 녹음되는 통화가 있습니까?",
            "a": "감시를 켜면 Teams, Zoom, Webex 기본 앱의 통화가 녹음되며, 자동 녹음으로 설정한 다른 앱도 마찬가지입니다. “먼저 묻기”로 설정한 앱과 브라우저 회의는 녹음 전에 확인합니다."
          },
          {
            "q": "누가 개발합니까?",
            "a": "Roman Passler입니다. 법적 고지에 거주지를 오스트리아 펠트키르히로 적고 비상업 오픈소스로 운영합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Meeting Transcriber는 기기 안에서 받아쓰고 화자 이름과 단순한 Markdown 출력을 원하는 Mac 사용자를 위한, 꾸준히 출시되는 오픈소스 선택지입니다. 새로 설치하면 요약 제공자를 고르기 전까지 받아쓰기 내용이 Mac에 남습니다. 업데이트했다면 이전 기본값이 유지될 수 있으니 설정을 확인하십시오. 다른 플랫폼용이 아니며 화자 구분 정확도는 검증되지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Meeting Transcriber 웹사이트](https://meetingtranscriber.app), 2026년 12월 30일 확인.",
          "[개인정보 처리방침](https://meetingtranscriber.app/privacy.html), [약관](https://meetingtranscriber.app/terms.html), [법적 고지](https://meetingtranscriber.app/impressum.html), 2026년 12월 30일 확인.",
          "[저장소와 README](https://github.com/pasrom/meeting-transcriber), 2026년 12월 30일 확인.",
          "[릴리스 0.12.0](https://github.com/pasrom/meeting-transcriber/releases/tag/v0.12.0), 2026년 12월 29일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review): 세 운영체제용 회의 도우미.",
          "[OpenOats 리뷰](/ko/power-local-llm/openoats-review): Mac 회의 녹음 앱.",
          "[Muesli 리뷰](/ko/power-local-llm/muesli-review): Mac의 받아쓰기와 회의.",
          "[로컬 AI 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  },
}
