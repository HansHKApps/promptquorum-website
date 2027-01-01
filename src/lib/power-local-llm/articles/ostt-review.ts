// OSTT Review: terminal speech-to-text for Linux and macOS (kristoferlund/ostt)
// Slug: ostt-review. Companion to: hyprwhspr-review, handy-review, whisper-cpp-review
// Sources (read 2027-01-02, no hands-on testing): repository README, release 0.0.40, ostt.ai, ostt.ai/macos,
// kristoferlund/ostt-macos-dictate README. See docs/name-search-facts/ostt.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-en.webp",
    "title": "OSTT Review: Hotkey Dictation in the Terminal, Offline by Default",
    "seoTitle": "OSTT Review: Offline Hotkey Dictation for Terminals",
    "intro": "OSTT is a free, MIT-licensed speech-to-text tool for the terminal on Linux and macOS: press a hotkey, speak, and the text goes where you need it. The latest release is [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), dated 8 December 2026. This review rests on the [repository](https://github.com/kristoferlund/ostt) and the [official site](https://ostt.ai), read on 2 January 2027; PromptQuorum has not installed or tested the tool.",
    "metaDescription": "OSTT review: free terminal speech-to-text for Linux and macOS with local Parakeet and Whisper models, hotkey dictation and optional cloud providers.",
    "twitterDescription": "OSTT: hotkey dictation from the terminal with local speech models. Free, MIT, Linux and macOS.",
    "audience": "Linux and macOS users who live in the terminal and want dictation they can script.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OSTT review",
    "targetKeywords": [
      "OSTT review",
      "ostt speech to text",
      "terminal dictation",
      "linux dictation offline",
      "parakeet terminal",
      "whisper cli dictation",
      "ostt install"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**OSTT gives Linux and macOS a hotkey for dictation, with speech models that run on your own machine by default.** **Because it is a command-line tool, the text can flow into files, scripts or AI agents.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does OSTT work offline?",
        "answer": "Yes, according to the project, once a local model is downloaded: no account, API key or network connection is needed. Cloud models are optional.",
        "bullets": [
          "Linux and macOS, with packages and a one-line installer.",
          "Free and open source under the MIT licence.",
          "GPU support through Metal, CUDA or Vulkan.",
          "Transcribes recordings and audio files as well as the microphone."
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
        "label": "Before You Install OSTT",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OSTT?",
        "anchor": "what-is-ostt"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "OSTT is a command-line speech-to-text tool that records, transcribes and delivers text from a hotkey."
          },
          {
            "type": "plain-terms",
            "text": "Press a key, talk, press again, and your words appear in the app you were typing in, on the clipboard or in a file."
          }
        ],
        "items": [
          "Maintenance: release 0.0.40 came out on 8 December 2026, so no stale-project warning applies.",
          "Local models: Parakeet, Whisper, Moonshine and Voxtral through a built-in engine.",
          "Extras: run the text through a shell command or an AI agent.",
          "Mac: a separate beta menu bar app is also offered."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, release list and official site, read on 2 January 2027. Nothing was installed or measured, so accuracy and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OSTT",
        "content": "**Check where your words go and what is kept before you dictate anything private.**",
        "items": [
          "Cloud models: if you choose one, your recording is sent to that provider under its terms and prices.",
          "Processing actions: they can hand the transcript to an agent such as Claude Code or Codex, which sends it to that agent's service; the [Mac app](https://ostt.ai/macos) can also send a screenshot if you switch that on.",
          "History: recordings are saved on your disk with their transcripts, so protect or clear them as needed.",
          "Installer: the one-line command runs a downloaded script; you can use Homebrew or a package instead.",
          "Maturity: the version number is still below 0.1, so expect changes."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "What Is OSTT?",
        "content": [
          "**OSTT is a small program you run from a terminal or bind to a desktop hotkey.** A background daemon can keep the model loaded so that dictation starts at once.",
          "It is developed by [Kristofer Lund](https://github.com/kristoferlund), whose profile names Gnesta, Sweden, with outside contributors."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**OSTT installs with one command or from a package.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install script",
            "Details": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "Item": "Homebrew",
            "Details": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "Item": "Linux packages",
            "Details": "`.deb`, `.rpm` and AUR, see [release 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)"
          },
          {
            "Item": "Mac menu bar app (beta)",
            "Details": "DMG for macOS 15+ from [ostt.ai/macos](https://ostt.ai/macos)"
          },
          {
            "Item": "Website",
            "Details": "[ostt.ai](https://ostt.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt), MIT"
          }
        ],
        "note": "After installing, choose and download a speech model with `ostt model`."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the README; none has been tested here.**",
        "items": [
          "**Models:** download sizes in the README run from 49 MiB to 4.5 GB; Parakeet covers 25 European languages, Whisper many more.",
          "**Delivery:** print, copy, paste into the focused app or write to a file.",
          "**Streaming:** streaming models can transcribe audio piped in while you speak.",
          "**Files:** transcribe WAV, MP3, M4A and other formats without ffmpeg, and retry a recording with another model.",
          "**Text rules:** keywords for names and find-and-replace rules."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [official site](https://ostt.ai), no audio leaves your machine once a model is downloaded and you use it locally.** Cloud providers such as OpenAI, Deepgram, Groq or Mistral need your own key.",
          "The developer states that AI agents used for processing run with their tools switched off, in an empty working directory."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the project's own description. PromptQuorum has not inspected network traffic or audited the code."
          }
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
            "App": "[hyprwhspr](/power-local-llm/hyprwhspr-review)",
            "Platforms": "Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Dictation made for Linux desktops"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Desktop app with a graphical interface"
          },
          {
            "App": "[whisper.cpp](/power-local-llm/whisper-cpp-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "The engine library and basic command-line tools"
          }
        ],
        "note": "Choose by desktop and how much you want to script. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which model should I use for my language?",
            "a": "Parakeet for the European languages it lists, Whisper for wider coverage; some Nordic languages have their own models."
          },
          {
            "q": "Is there a Windows version?",
            "a": "The release 0.0.40 files are for Linux and macOS only."
          },
          {
            "q": "Do I need ffmpeg?",
            "a": "Not for the common audio formats; with ffmpeg installed it reads a few more."
          },
          {
            "q": "Can other programs call it?",
            "a": "Yes, several commands can print JSON with documented exit codes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OSTT suits Linux and Mac users who want private hotkey dictation and like to shape the result with their own commands. People who prefer clicking should look at a desktop app."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/kristoferlund/ostt), read 2 January 2027.",
          "[Release 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), read 2 January 2027.",
          "[Official site](https://ostt.ai) and [macOS page](https://ostt.ai/macos), read 2 January 2027.",
          "[OSTT Dictation for macOS repository](https://github.com/kristoferlund/ostt-macos-dictate), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[hyprwhspr Review](/power-local-llm/hyprwhspr-review): dictation for Linux.",
          "[Handy Review](/power-local-llm/handy-review): offline dictation app.",
          "[whisper.cpp Review](/power-local-llm/whisper-cpp-review): the speech engine library.",
          "[Local Voice and Audio Apps Compared](/power-local-llm/local-llm-voice-audio-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OSTT Review: Hotkey Dictation in the Terminal, Offline by Default",
      "description": "OSTT review: free terminal speech-to-text for Linux and macOS with local Parakeet and Whisper models, hotkey dictation and optional cloud providers.",
      "url": "https://www.promptquorum.com/power-local-llm/ostt-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Linux and macOS users who live in the terminal and want dictation they can script."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "OSTT"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Dictation"
        },
        {
          "@type": "Thing",
          "name": "Command line"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ostt-review"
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
          "name": "OSTT Review",
          "item": "https://www.promptquorum.com/power-local-llm/ostt-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-de.webp",
    "title": "OSTT Test: Diktat per Tastenkürzel im Terminal, standardmäßig offline",
    "seoTitle": "OSTT Test: Offline-Diktat per Taste im Terminal nutzen",
    "intro": "OSTT ist ein kostenloses Spracherkennungs-Werkzeug unter MIT-Lizenz für das Terminal unter Linux und macOS: Taste drücken, sprechen, und der Text landet dort, wo Sie ihn brauchen. Die neueste Version ist [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40) vom 8. Dezember 2026. Grundlage sind das [Repository](https://github.com/kristoferlund/ostt) und die [offizielle Website](https://ostt.ai), gelesen am 2. Januar 2027; PromptQuorum hat das Werkzeug weder installiert noch getestet.",
    "metaDescription": "OSTT im Überblick: kostenlose Spracherkennung im Terminal für Linux und macOS mit lokalen Parakeet- und Whisper-Modellen und Diktat per Taste.",
    "twitterDescription": "OSTT: Diktat per Tastenkürzel aus dem Terminal mit lokalen Sprachmodellen. Kostenlos, MIT, Linux und macOS.",
    "audience": "Linux- und macOS-Nutzer, die im Terminal arbeiten und ein skriptfähiges Diktat wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OSTT Test",
    "targetKeywords": [
      "OSTT Test",
      "ostt spracherkennung",
      "diktieren im terminal",
      "linux diktat offline",
      "parakeet terminal",
      "whisper cli diktat",
      "ostt installieren"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**OSTT gibt Linux und macOS eine Taste zum Diktieren, mit Sprachmodellen, die standardmäßig auf dem eigenen Rechner laufen.** **Als Kommandozeilenwerkzeug kann es den Text in Dateien, Skripte oder KI-Agenten leiten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert OSTT offline?",
        "answer": "Laut Projekt ja: Ist ein lokales Modell geladen, braucht es weder Konto noch API-Schlüssel noch Netz. Cloud-Modelle sind optional.",
        "bullets": [
          "Linux und macOS, mit Paketen und Installation per Einzeiler.",
          "Kostenlos und quelloffen unter MIT-Lizenz.",
          "GPU-Unterstützung über Metal, CUDA oder Vulkan.",
          "Transkribiert Mikrofon, Aufnahmen und Audiodateien."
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
        "label": "Vor der Installation von OSTT",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OSTT?",
        "anchor": "what-is-ostt"
      },
      {
        "label": "Bezug",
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
            "text": "OSTT ist ein Kommandozeilenwerkzeug, das per Tastenkürzel aufnimmt, transkribiert und den Text ausliefert."
          },
          {
            "type": "plain-terms",
            "text": "Taste drücken, sprechen, erneut drücken, und die Worte stehen in der aktiven App, in der Zwischenablage oder in einer Datei."
          }
        ],
        "items": [
          "Pflege: Version 0.0.40 erschien am 8. Dezember 2026, ein Hinweis auf ein ruhendes Projekt ist nicht nötig.",
          "Lokale Modelle: Parakeet, Whisper, Moonshine und Voxtral über eine eingebaute Engine.",
          "Extras: Text durch einen Shell-Befehl oder KI-Agenten schicken.",
          "Mac: Zusätzlich gibt es eine eigene Menüleisten-App als Beta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Versionsliste und Website, gelesen am 2. Januar 2027. Nichts wurde installiert oder gemessen, Genauigkeit und Tempo sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OSTT",
        "content": "**Prüfen Sie vor vertraulichem Diktat, wohin Ihre Worte gehen und was gespeichert bleibt.**",
        "items": [
          "Cloud-Modelle: Wählen Sie eines, geht die Aufnahme zu diesem Anbieter, zu dessen Bedingungen und Preisen.",
          "Nachbearbeitung: Sie kann das Transkript an einen Agenten wie Claude Code oder Codex übergeben, der es an seinen Dienst sendet; die [Mac-App](https://ostt.ai/macos) kann auf Wunsch auch einen Screenshot mitschicken.",
          "Verlauf: Aufnahmen werden samt Transkript auf Ihrer Festplatte gespeichert; schützen oder löschen Sie sie bei Bedarf.",
          "Installation: Der Einzeiler führt ein heruntergeladenes Skript aus; alternativ gehen Homebrew oder ein Paket.",
          "Reifegrad: Die Version liegt noch unter 0.1, rechnen Sie mit Änderungen."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "Was ist OSTT?",
        "content": [
          "**OSTT ist ein kleines Programm, das Sie im Terminal starten oder auf ein Tastenkürzel legen.** Ein Hintergrunddienst kann das Modell geladen halten, damit das Diktat sofort beginnt.",
          "Entwickelt wird es von [Kristofer Lund](https://github.com/kristoferlund), dessen Profil Gnesta in Schweden nennt, mit weiteren Mitwirkenden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**OSTT wird mit einem Befehl oder als Paket installiert.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Installationsskript",
            "Angaben": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "Punkt": "Homebrew",
            "Angaben": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "Punkt": "Linux-Pakete",
            "Angaben": "`.deb`, `.rpm` und AUR, siehe [Version 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)"
          },
          {
            "Punkt": "Mac-Menüleisten-App (Beta)",
            "Angaben": "DMG für macOS 15+ von [ostt.ai/macos](https://ostt.ai/macos)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[ostt.ai](https://ostt.ai)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt), MIT"
          }
        ],
        "note": "Nach der Installation wählen und laden Sie mit `ostt model` ein Sprachmodell."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Die Funktionen stammen aus der README; getestet wurde hier keine.**",
        "items": [
          "**Modelle:** Die Downloads in der README reichen von 49 MiB bis 4,5 GB; Parakeet deckt 25 europäische Sprachen ab, Whisper deutlich mehr.",
          "**Ausgabe:** anzeigen, kopieren, in die aktive App einfügen oder in eine Datei schreiben.",
          "**Streaming:** Streaming-Modelle transkribieren eingeleitetes Audio schon während des Sprechens.",
          "**Dateien:** WAV, MP3, M4A und weitere ohne ffmpeg, Aufnahmen mit anderem Modell wiederholen.",
          "**Textregeln:** Schlüsselwörter für Namen und Suchen-und-Ersetzen-Regeln."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [offizieller Website](https://ostt.ai) verlässt kein Audio Ihren Rechner, wenn ein geladenes Modell lokal arbeitet.** Cloud-Anbieter wie OpenAI, Deepgram, Groq oder Mistral brauchen Ihren eigenen Schlüssel.",
          "Laut Entwickler laufen die zur Nachbearbeitung genutzten KI-Agenten mit abgeschalteten Werkzeugen in einem leeren Arbeitsverzeichnis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das ist die Darstellung des Projekts. PromptQuorum hat weder Netzwerkverkehr noch Code geprüft."
          }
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
            "App": "[hyprwhspr](/de/power-local-llm/hyprwhspr-review)",
            "Plattformen": "Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Diktat speziell für Linux-Desktops"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Desktop-App mit grafischer Oberfläche"
          },
          {
            "App": "[whisper.cpp](/de/power-local-llm/whisper-cpp-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Die Engine-Bibliothek mit einfachen Kommandozeilenwerkzeugen"
          }
        ],
        "note": "Wählen Sie nach Desktop und Skriptbedarf. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welches Modell für Deutsch?",
            "a": "Parakeet führt 25 europäische Sprachen mit automatischer Erkennung; Whisper ist die Alternative mit breiterer Abdeckung."
          },
          {
            "q": "Gibt es eine Windows-Version?",
            "a": "Die Dateien zu Version 0.0.40 sind nur für Linux und macOS."
          },
          {
            "q": "Brauche ich ffmpeg?",
            "a": "Nicht für die gängigen Audioformate; mit ffmpeg liest es einige weitere."
          },
          {
            "q": "Können andere Programme es aufrufen?",
            "a": "Ja, mehrere Befehle geben JSON mit dokumentierten Rückgabecodes aus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OSTT passt zu Linux- und Mac-Nutzern, die privat per Taste diktieren und das Ergebnis mit eigenen Befehlen formen wollen. Wer lieber klickt, nimmt eine Desktop-App."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/kristoferlund/ostt), gelesen am 2. Januar 2027.",
          "[Version 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://ostt.ai) und [macOS-Seite](https://ostt.ai/macos), gelesen am 2. Januar 2027.",
          "[Repository von OSTT Dictation für macOS](https://github.com/kristoferlund/ostt-macos-dictate), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[hyprwhspr Test](/de/power-local-llm/hyprwhspr-review): Diktat unter Linux.",
          "[Handy Test](/de/power-local-llm/handy-review): Offline-Diktier-App.",
          "[whisper.cpp Test](/de/power-local-llm/whisper-cpp-review): die Sprach-Engine.",
          "[Lokale Sprach- und Audio-Apps im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared): die Kategorietabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-fr.webp",
    "title": "Test d’OSTT : dictée par raccourci dans le terminal, hors ligne par défaut",
    "seoTitle": "Test d’OSTT : dictée hors ligne dans le terminal",
    "intro": "OSTT est un outil gratuit de reconnaissance vocale sous licence MIT pour le terminal, sous Linux et macOS : un raccourci, vous parlez, et le texte arrive où vous le voulez. La dernière version est la [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), du 8 décembre 2026. Cet article s’appuie sur le [dépôt](https://github.com/kristoferlund/ostt) et le [site officiel](https://ostt.ai), lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’outil.",
    "metaDescription": "Test d’OSTT : reconnaissance vocale gratuite dans le terminal sous Linux et macOS, modèles Parakeet et Whisper locaux, dictée par raccourci.",
    "twitterDescription": "OSTT : dictée par raccourci depuis le terminal avec des modèles vocaux locaux. Gratuit, MIT, Linux et macOS.",
    "audience": "Utilisateurs de Linux et macOS à l’aise dans le terminal qui veulent une dictée scriptable.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test OSTT",
    "targetKeywords": [
      "test OSTT",
      "ostt reconnaissance vocale",
      "dictée dans le terminal",
      "dictée linux hors ligne",
      "parakeet terminal",
      "dictée whisper en ligne de commande",
      "installer ostt"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**OSTT donne à Linux et macOS un raccourci de dictée, avec des modèles vocaux qui tournent par défaut sur votre machine.** **Outil en ligne de commande, il peut envoyer le texte vers des fichiers, des scripts ou des agents IA.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OSTT fonctionne-t-il hors ligne ?",
        "answer": "Oui selon le projet : une fois un modèle local téléchargé, ni compte, ni clé d’API, ni réseau. Les modèles cloud sont facultatifs.",
        "bullets": [
          "Linux et macOS, avec paquets et installation en une ligne.",
          "Gratuit et open source sous licence MIT.",
          "Accélération GPU via Metal, CUDA ou Vulkan.",
          "Transcrit le micro, les enregistrements et les fichiers audio."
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
        "label": "Avant d’installer OSTT",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OSTT ?",
        "anchor": "what-is-ostt"
      },
      {
        "label": "Se le procurer",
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
            "text": "OSTT est un outil en ligne de commande qui enregistre, transcrit et livre le texte à partir d’un raccourci."
          },
          {
            "type": "plain-terms",
            "text": "Appuyez, parlez, appuyez de nouveau : vos mots arrivent dans l’application active, le presse-papiers ou un fichier."
          }
        ],
        "items": [
          "Suivi : la version 0.0.40 date du 8 décembre 2026, aucun avertissement de projet à l’arrêt n’est nécessaire.",
          "Modèles locaux : Parakeet, Whisper, Moonshine et Voxtral via un moteur intégré.",
          "En plus : passer le texte dans une commande shell ou un agent IA.",
          "Mac : une application de barre de menus distincte, en bêta, est aussi proposée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, les versions publiées et le site, lus le 2 janvier 2027. Rien n’a été installé ni mesuré ; précision et vitesse ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OSTT",
        "content": "**Avant de dicter quoi que ce soit de confidentiel, voyez où vont vos mots et ce qui est conservé.**",
        "items": [
          "Modèles cloud : si vous en choisissez un, l’enregistrement est envoyé à ce fournisseur, selon ses conditions et tarifs.",
          "Traitements : ils peuvent confier la transcription à un agent comme Claude Code ou Codex, qui l’envoie à son service ; l’[application Mac](https://ostt.ai/macos) peut aussi joindre une capture d’écran si vous l’activez.",
          "Historique : les enregistrements sont conservés sur votre disque avec leurs transcriptions ; protégez-les ou effacez-les au besoin.",
          "Installation : la commande en une ligne exécute un script téléchargé ; Homebrew ou un paquet sont possibles.",
          "Maturité : la version est encore inférieure à 0.1, attendez-vous à des changements."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "Qu’est-ce que OSTT ?",
        "content": [
          "**OSTT est un petit programme lancé depuis un terminal ou associé à un raccourci du bureau.** Un service en arrière-plan peut garder le modèle chargé pour que la dictée démarre aussitôt.",
          "Il est développé par [Kristofer Lund](https://github.com/kristoferlund), dont le profil mentionne Gnesta, en Suède, avec des contributeurs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**OSTT s’installe en une commande ou depuis un paquet.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Script d’installation",
            "Détails": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "Élément": "Homebrew",
            "Détails": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "Élément": "Paquets Linux",
            "Détails": "`.deb`, `.rpm` et AUR, voir la [version 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)"
          },
          {
            "Élément": "Application Mac (bêta)",
            "Détails": "DMG pour macOS 15+ sur [ostt.ai/macos](https://ostt.ai/macos)"
          },
          {
            "Élément": "Site web",
            "Détails": "[ostt.ai](https://ostt.ai)"
          },
          {
            "Élément": "Code source",
            "Détails": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt), MIT"
          }
        ],
        "note": "Après l’installation, choisissez et téléchargez un modèle vocal avec `ostt model`."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent du README ; aucune n’a été testée ici.**",
        "items": [
          "**Modèles :** les téléchargements du README vont de 49 Mio à 4,5 Go ; Parakeet couvre 25 langues européennes, Whisper bien davantage.",
          "**Sortie :** afficher, copier, coller dans l’application active ou écrire dans un fichier.",
          "**Flux continu :** les modèles de streaming transcrivent l’audio transmis pendant que vous parlez.",
          "**Fichiers :** WAV, MP3, M4A et autres sans ffmpeg, et nouvel essai avec un autre modèle.",
          "**Règles de texte :** mots-clés pour les noms et règles de remplacement."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le [site officiel](https://ostt.ai), aucun audio ne quitte votre machine lorsqu’un modèle téléchargé travaille en local.** Les fournisseurs cloud comme OpenAI, Deepgram, Groq ou Mistral demandent votre propre clé.",
          "Le développeur indique que les agents IA utilisés pour le traitement tournent outils désactivés, dans un dossier de travail vide."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit de la description du projet. PromptQuorum n’a ni observé le trafic ni audité le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[hyprwhspr](/fr/power-local-llm/hyprwhspr-review)",
            "Plateformes": "Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Dictée pensée pour les bureaux Linux"
          },
          {
            "App": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Application de bureau avec interface graphique"
          },
          {
            "App": "[whisper.cpp](/fr/power-local-llm/whisper-cpp-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "La bibliothèque moteur et ses outils en ligne de commande"
          }
        ],
        "note": "Choisissez selon votre bureau et vos besoins de script. Ces outils n’ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel modèle pour le français ?",
            "a": "Parakeet indique 25 langues européennes avec détection automatique ; Whisper offre une couverture plus large."
          },
          {
            "q": "Existe-t-il une version Windows ?",
            "a": "Les fichiers de la version 0.0.40 sont réservés à Linux et macOS."
          },
          {
            "q": "Faut-il ffmpeg ?",
            "a": "Pas pour les formats audio courants ; avec ffmpeg il en lit quelques autres."
          },
          {
            "q": "D’autres programmes peuvent-ils l’appeler ?",
            "a": "Oui, plusieurs commandes renvoient du JSON avec des codes de sortie documentés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OSTT convient aux utilisateurs de Linux et de Mac qui veulent une dictée privée par raccourci et façonner le résultat avec leurs commandes. Qui préfère cliquer prendra une application de bureau."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/kristoferlund/ostt), lus le 2 janvier 2027.",
          "[Version 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), lue le 2 janvier 2027.",
          "[Site officiel](https://ostt.ai) et [page macOS](https://ostt.ai/macos), lus le 2 janvier 2027.",
          "[Dépôt d’OSTT Dictation pour macOS](https://github.com/kristoferlund/ostt-macos-dictate), lu le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de hyprwhspr](/fr/power-local-llm/hyprwhspr-review): dictée sous Linux.",
          "[Test de Handy](/fr/power-local-llm/handy-review): application de dictée hors ligne.",
          "[Test de whisper.cpp](/fr/power-local-llm/whisper-cpp-review): la bibliothèque moteur.",
          "[Applications voix et audio locales comparées](/fr/power-local-llm/local-llm-voice-audio-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-es.webp",
    "title": "Reseña de OSTT: dictado con atajo en el terminal, sin conexión",
    "seoTitle": "Reseña de OSTT: dictado sin conexión en terminal",
    "intro": "OSTT es una herramienta gratuita de voz a texto con licencia MIT para el terminal en Linux y macOS: pulsas un atajo, hablas y el texto llega donde lo necesitas. La última versión es la [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), del 8 de diciembre de 2026. Este artículo se basa en el [repositorio](https://github.com/kristoferlund/ostt) y el [sitio oficial](https://ostt.ai), leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la herramienta.",
    "metaDescription": "Reseña de OSTT: voz a texto gratis en el terminal para Linux y macOS con modelos locales Parakeet y Whisper, dictado por atajo y nube opcional.",
    "twitterDescription": "OSTT: dictado con atajo desde el terminal con modelos de voz locales. Gratis, MIT, Linux y macOS.",
    "audience": "Usuarios de Linux y macOS que trabajan en el terminal y quieren un dictado programable.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña OSTT",
    "targetKeywords": [
      "reseña OSTT",
      "ostt voz a texto",
      "dictado en terminal",
      "dictado linux sin conexión",
      "parakeet terminal",
      "dictado whisper línea de comandos",
      "instalar ostt"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**OSTT da a Linux y macOS un atajo para dictar, con modelos de voz que por defecto se ejecutan en tu equipo.** **Como herramienta de línea de comandos, puede enviar el texto a archivos, scripts o agentes de IA.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿OSTT funciona sin conexión?",
        "answer": "Sí, según el proyecto: con un modelo local descargado no hace falta cuenta, clave de API ni red. Los modelos en la nube son opcionales.",
        "bullets": [
          "Linux y macOS, con paquetes e instalación de una línea.",
          "Gratuito y de código abierto con licencia MIT.",
          "Aceleración por GPU con Metal, CUDA o Vulkan.",
          "Transcribe el micrófono, grabaciones y archivos de audio."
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
        "label": "Antes de instalar OSTT",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OSTT?",
        "anchor": "what-is-ostt"
      },
      {
        "label": "Cómo conseguirlo",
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
            "text": "OSTT es una herramienta de línea de comandos que graba, transcribe y entrega el texto a partir de un atajo."
          },
          {
            "type": "plain-terms",
            "text": "Pulsa, habla, vuelve a pulsar, y tus palabras aparecen en la app activa, en el portapapeles o en un archivo."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.0.40 salió el 8 de diciembre de 2026, sin aviso de proyecto parado.",
          "Modelos locales: Parakeet, Whisper, Moonshine y Voxtral con un motor integrado.",
          "Extras: pasar el texto por un comando del shell o un agente de IA.",
          "Mac: también hay una app aparte para la barra de menús, en beta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, las versiones y el sitio, leídos el 2 de enero de 2027. No se instaló ni se midió nada, así que no se valoran precisión ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OSTT",
        "content": "**Antes de dictar algo privado, comprueba adónde van tus palabras y qué se guarda.**",
        "items": [
          "Modelos en la nube: si eliges uno, la grabación se envía a ese proveedor, con sus condiciones y precios.",
          "Procesado: puede entregar la transcripción a un agente como Claude Code o Codex, que la envía a su servicio; la [app de Mac](https://ostt.ai/macos) también puede enviar una captura si lo activas.",
          "Historial: las grabaciones se guardan en tu disco con sus transcripciones; protégelas o bórralas si hace falta.",
          "Instalador: la orden de una línea ejecuta un script descargado; puedes usar Homebrew o un paquete.",
          "Madurez: la versión aún está por debajo de 0.1, así que habrá cambios."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "¿Qué es OSTT?",
        "content": [
          "**OSTT es un programa pequeño que se lanza desde un terminal o se asigna a un atajo del escritorio.** Un servicio en segundo plano puede mantener el modelo cargado para que el dictado empiece al momento.",
          "Lo desarrolla [Kristofer Lund](https://github.com/kristoferlund), cuyo perfil indica Gnesta, Suecia, con colaboradores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**OSTT se instala con una orden o desde un paquete.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Script de instalación",
            "Detalles": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "Elemento": "Homebrew",
            "Detalles": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "Elemento": "Paquetes Linux",
            "Detalles": "`.deb`, `.rpm` y AUR, ver la [versión 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)"
          },
          {
            "Elemento": "App de Mac (beta)",
            "Detalles": "DMG para macOS 15+ en [ostt.ai/macos](https://ostt.ai/macos)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[ostt.ai](https://ostt.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt), MIT"
          }
        ],
        "note": "Tras instalar, elige y descarga un modelo de voz con `ostt model`."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden del README; aquí no se ha probado ninguna.**",
        "items": [
          "**Modelos:** las descargas del README van de 49 MiB a 4,5 GB; Parakeet cubre 25 idiomas europeos y Whisper muchos más.",
          "**Salida:** mostrar, copiar, pegar en la app activa o escribir en un archivo.",
          "**Flujo continuo:** los modelos de streaming transcriben el audio enviado mientras hablas.",
          "**Archivos:** WAV, MP3, M4A y otros sin ffmpeg, y repetición con otro modelo.",
          "**Reglas de texto:** palabras clave para nombres y reglas de sustitución."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el [sitio oficial](https://ostt.ai), ningún audio sale de tu equipo cuando un modelo descargado trabaja en local.** Proveedores como OpenAI, Deepgram, Groq o Mistral requieren tu propia clave.",
          "El desarrollador indica que los agentes de IA usados para procesar se ejecutan con sus herramientas desactivadas, en una carpeta vacía."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la descripción del propio proyecto. PromptQuorum no ha observado el tráfico ni auditado el código."
          }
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
            "App": "[hyprwhspr](/es/power-local-llm/hyprwhspr-review)",
            "Plataformas": "Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Dictado pensado para escritorios Linux"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "App de escritorio con interfaz gráfica"
          },
          {
            "App": "[whisper.cpp](/es/power-local-llm/whisper-cpp-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "La biblioteca motor y herramientas básicas de consola"
          }
        ],
        "note": "Elige según tu escritorio y cuánto quieras automatizar. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué modelo uso para español?",
            "a": "Parakeet indica 25 idiomas europeos con detección automática; Whisper ofrece una cobertura más amplia."
          },
          {
            "q": "¿Hay versión para Windows?",
            "a": "Los archivos de la versión 0.0.40 son solo para Linux y macOS."
          },
          {
            "q": "¿Necesito ffmpeg?",
            "a": "No para los formatos de audio habituales; con ffmpeg lee algunos más."
          },
          {
            "q": "¿Pueden llamarlo otros programas?",
            "a": "Sí, varios comandos devuelven JSON con códigos de salida documentados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OSTT encaja con usuarios de Linux y Mac que quieren dictado privado con un atajo y moldear el resultado con sus propios comandos. Quien prefiera hacer clic, mejor una app de escritorio."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/kristoferlund/ostt), leídos el 2 de enero de 2027.",
          "[Versión 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), leída el 2 de enero de 2027.",
          "[Sitio oficial](https://ostt.ai) y [página de macOS](https://ostt.ai/macos), leídos el 2 de enero de 2027.",
          "[Repositorio de OSTT Dictation para macOS](https://github.com/kristoferlund/ostt-macos-dictate), leído el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de hyprwhspr](/es/power-local-llm/hyprwhspr-review): dictado en Linux.",
          "[Reseña de Handy](/es/power-local-llm/handy-review): app de dictado sin conexión.",
          "[Reseña de whisper.cpp](/es/power-local-llm/whisper-cpp-review): la biblioteca motor.",
          "[Comparativa de apps locales de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-pt.webp",
    "title": "Análise do OSTT: ditado por atalho no terminal, offline por padrão",
    "seoTitle": "Análise do OSTT: ditado offline direto no terminal",
    "intro": "O OSTT é uma ferramenta gratuita de voz para texto sob licença MIT para o terminal no Linux e no macOS: você aperta um atalho, fala e o texto vai para onde precisa. A versão mais recente é a [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), de 8 de dezembro de 2026. Este texto se baseia no [repositório](https://github.com/kristoferlund/ostt) e no [site oficial](https://ostt.ai), lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou a ferramenta.",
    "metaDescription": "Análise do OSTT: voz para texto grátis no terminal do Linux e macOS com modelos locais Parakeet e Whisper, ditado por atalho e nuvem opcional.",
    "twitterDescription": "OSTT: ditado por atalho no terminal com modelos de voz locais. Grátis, MIT, Linux e macOS.",
    "audience": "Usuários de Linux e macOS que vivem no terminal e querem um ditado programável.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise OSTT",
    "targetKeywords": [
      "análise OSTT",
      "ostt voz para texto",
      "ditado no terminal",
      "ditado linux offline",
      "parakeet terminal",
      "ditado whisper linha de comando",
      "instalar ostt"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**O OSTT dá ao Linux e ao macOS um atalho para ditar, com modelos de voz que por padrão rodam no seu computador.** **Por ser de linha de comando, pode levar o texto para arquivos, scripts ou agentes de IA.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OSTT funciona offline?",
        "answer": "Sim, segundo o projeto: com um modelo local baixado, não é preciso conta, chave de API nem rede. Modelos na nuvem são opcionais.",
        "bullets": [
          "Linux e macOS, com pacotes e instalação em uma linha.",
          "Gratuito e de código aberto sob licença MIT.",
          "Aceleração por GPU com Metal, CUDA ou Vulkan.",
          "Transcreve o microfone, gravações e arquivos de áudio."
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
        "label": "Antes de instalar o OSTT",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OSTT?",
        "anchor": "what-is-ostt"
      },
      {
        "label": "Como obter",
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
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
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
            "text": "O OSTT é uma ferramenta de linha de comando que grava, transcreve e entrega o texto a partir de um atalho."
          },
          {
            "type": "plain-terms",
            "text": "Aperte, fale, aperte de novo, e as palavras aparecem no app ativo, na área de transferência ou em um arquivo."
          }
        ],
        "items": [
          "Manutenção: a versão 0.0.40 saiu em 8 de dezembro de 2026, sem aviso de projeto parado.",
          "Modelos locais: Parakeet, Whisper, Moonshine e Voxtral com motor embutido.",
          "Extras: passar o texto por um comando de shell ou um agente de IA.",
          "Mac: há também um app separado para a barra de menus, em beta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, nas versões e no site, lidos em 2 de janeiro de 2027. Nada foi instalado nem medido, então precisão e velocidade não são avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OSTT",
        "content": "**Antes de ditar algo sigiloso, veja para onde vão suas palavras e o que fica guardado.**",
        "items": [
          "Modelos na nuvem: se escolher um, a gravação é enviada a esse provedor, nas condições e preços dele.",
          "Processamento: pode entregar a transcrição a um agente como Claude Code ou Codex, que a envia ao serviço dele; o [app de Mac](https://ostt.ai/macos) também pode enviar uma captura de tela se você ativar.",
          "Histórico: as gravações ficam salvas no seu disco com as transcrições; proteja ou apague quando necessário.",
          "Instalador: o comando de uma linha executa um script baixado; dá para usar Homebrew ou um pacote.",
          "Maturidade: a versão ainda está abaixo de 0.1, então espere mudanças."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "O que é o OSTT?",
        "content": [
          "**O OSTT é um programa pequeno executado no terminal ou ligado a um atalho do sistema.** Um serviço em segundo plano pode manter o modelo carregado para o ditado começar na hora.",
          "É desenvolvido por [Kristofer Lund](https://github.com/kristoferlund), cujo perfil informa Gnesta, Suécia, com colaboradores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O OSTT é instalado com um comando ou por pacote.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Script de instalação",
            "Detalhes": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "Item": "Homebrew",
            "Detalhes": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "Item": "Pacotes Linux",
            "Detalhes": "`.deb`, `.rpm` e AUR, veja a [versão 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)"
          },
          {
            "Item": "App de Mac (beta)",
            "Detalhes": "DMG para macOS 15+ em [ostt.ai/macos](https://ostt.ai/macos)"
          },
          {
            "Item": "Site",
            "Detalhes": "[ostt.ai](https://ostt.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt), MIT"
          }
        ],
        "note": "Depois de instalar, escolha e baixe um modelo de voz com `ostt model`."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do README; nenhum foi testado aqui.**",
        "items": [
          "**Modelos:** os downloads do README vão de 49 MiB a 4,5 GB; o Parakeet cobre 25 idiomas europeus e o Whisper muitos mais.",
          "**Saída:** mostrar, copiar, colar no app ativo ou gravar em arquivo.",
          "**Fluxo contínuo:** modelos de streaming transcrevem o áudio enviado enquanto você fala.",
          "**Arquivos:** WAV, MP3, M4A e outros sem ffmpeg, e nova tentativa com outro modelo.",
          "**Regras de texto:** palavras-chave para nomes e regras de substituição."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o [site oficial](https://ostt.ai), nenhum áudio sai do computador quando um modelo baixado trabalha localmente.** Provedores como OpenAI, Deepgram, Groq ou Mistral exigem sua própria chave.",
          "O desenvolvedor informa que os agentes de IA usados no processamento rodam com as ferramentas desligadas, em uma pasta vazia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta é a descrição do próprio projeto. A PromptQuorum não observou o tráfego nem auditou o código."
          }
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
            "App": "[hyprwhspr](/pt/power-local-llm/hyprwhspr-review)",
            "Plataformas": "Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Ditado feito para desktops Linux"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "App de desktop com interface gráfica"
          },
          {
            "App": "[whisper.cpp](/pt/power-local-llm/whisper-cpp-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "A biblioteca motor e ferramentas básicas de console"
          }
        ],
        "note": "Escolha pelo desktop e pelo quanto quer automatizar. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual modelo para português?",
            "a": "O Parakeet informa 25 idiomas europeus com detecção automática; o Whisper tem cobertura mais ampla."
          },
          {
            "q": "Há versão para Windows?",
            "a": "Os arquivos da versão 0.0.40 são apenas para Linux e macOS."
          },
          {
            "q": "Preciso do ffmpeg?",
            "a": "Não para os formatos comuns; com o ffmpeg ele lê mais alguns."
          },
          {
            "q": "Outros programas podem chamá-lo?",
            "a": "Sim, vários comandos devolvem JSON com códigos de saída documentados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O OSTT serve a quem usa Linux ou Mac, quer ditado privado por atalho e gosta de moldar o resultado com os próprios comandos. Quem prefere clicar deve procurar um app de desktop."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/kristoferlund/ostt), lidos em 2 de janeiro de 2027.",
          "[Versão 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), lida em 2 de janeiro de 2027.",
          "[Site oficial](https://ostt.ai) e [página do macOS](https://ostt.ai/macos), lidos em 2 de janeiro de 2027.",
          "[Repositório do OSTT Dictation para macOS](https://github.com/kristoferlund/ostt-macos-dictate), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do hyprwhspr](/pt/power-local-llm/hyprwhspr-review): ditado no Linux.",
          "[Análise do Handy](/pt/power-local-llm/handy-review): app de ditado offline.",
          "[Análise do whisper.cpp](/pt/power-local-llm/whisper-cpp-review): a biblioteca motor.",
          "[Comparativo de apps locais de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-ja.webp",
    "title": "OSTTレビュー：端末のショートカット音声入力、標準でオフライン",
    "seoTitle": "OSTTレビュー：端末で使えるオフライン音声入力ツール",
    "intro": "OSTTは、LinuxとmacOSの端末向けのMITライセンス無料音声認識ツールです。ショートカットを押して話すと、必要な場所に文字が届きます。最新版は2026年12月8日の[0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)です。本記事は2027年1月2日に読んだ[リポジトリ](https://github.com/kristoferlund/ostt)と[公式サイト](https://ostt.ai)に基づきます。PromptQuorumはインストールも試用もしていません。",
    "metaDescription": "OSTTレビュー。LinuxとmacOSの端末で使う無料の音声認識。ローカルのParakeetとWhisper、ショートカット音声入力、任意のクラウド接続を解説。",
    "twitterDescription": "OSTT：ローカル音声モデルで端末からショートカット音声入力。無料、MIT、Linux・macOS対応。",
    "audience": "端末中心で作業し、スクリプトで扱える音声入力が欲しいLinux・macOSユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OSTT レビュー",
    "targetKeywords": [
      "OSTT レビュー",
      "ostt 音声認識",
      "ターミナル 音声入力",
      "Linux 音声入力 オフライン",
      "parakeet ターミナル",
      "whisper コマンドライン",
      "ostt インストール"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**OSTTはLinuxとmacOSに音声入力のショートカットを加え、音声モデルは標準で手元の端末で動きます。** **コマンドラインツールなので、文字をファイル、スクリプト、AIエージェントに流せます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OSTTはオフラインで使えますか？",
        "answer": "プロジェクトによれば、ローカルモデルを一度ダウンロードすれば、アカウントもAPIキーもネット接続も不要です。クラウドモデルは任意です。",
        "bullets": [
          "LinuxとmacOSに対応し、パッケージと1行インストールあり。",
          "MITライセンスの無料オープンソース。",
          "Metal、CUDA、VulkanでGPUを利用。",
          "マイク、録音、音声ファイルを文字起こし。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "OSTTを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OSTTとは",
        "anchor": "what-is-ostt"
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
        "label": "競合と代替ツール",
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
            "text": "OSTTは、ショートカットから録音、文字起こし、出力まで行うコマンドラインツールです。"
          },
          {
            "type": "plain-terms",
            "text": "キーを押して話し、もう一度押すと、使用中のアプリ、クリップボード、ファイルに文章が出ます。"
          }
        ],
        "items": [
          "更新状況：0.0.40は2026年12月8日公開で、停滞の注意表示は不要です。",
          "ローカルモデル：内蔵エンジンでParakeet、Whisper、Moonshine、Voxtralを実行。",
          "追加機能：シェルコマンドやAIエージェントで文章を加工。",
          "Mac：メニューバー用の別アプリ（ベータ版）もあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、リリース一覧、公式サイトを2027年1月2日に確認した内容です。導入も計測もしていないため、精度と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OSTTを入れる前に",
        "content": "**機密を話す前に、言葉の行き先と保存される内容を確認してください。**",
        "items": [
          "クラウドモデル：選ぶと録音はその事業者に送られ、規約と料金が適用されます。",
          "加工処理：文字起こしをClaude CodeやCodexなどのエージェントに渡すと、そのサービスに送られます。[Macアプリ](https://ostt.ai/macos)は有効にするとスクリーンショットも送れます。",
          "履歴：録音は文字起こしと一緒にディスクに保存されます。必要に応じて保護か削除をしてください。",
          "インストーラー：1行コマンドはダウンロードしたスクリプトを実行します。Homebrewやパッケージも使えます。",
          "成熟度：バージョンは0.1未満のため、仕様変更があり得ます。"
        ],
        "note": "2027年1月2日確認。"
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "OSTTとは",
        "content": [
          "**OSTTは端末から実行するか、デスクトップのショートカットに割り当てる小さなプログラムです。**常駐プロセスがモデルを読み込んだままにすると、すぐに話し始められます。",
          "開発は[Kristofer Lund](https://github.com/kristoferlund)氏（プロフィールはスウェーデンのグネスタ）と協力者です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**コマンド1つかパッケージでインストールできます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストールスクリプト",
            "内容": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "項目": "Homebrew",
            "内容": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "項目": "Linuxパッケージ",
            "内容": "`.deb`、`.rpm`、AUR。[0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)参照"
          },
          {
            "項目": "Macメニューバーアプリ（ベータ）",
            "内容": "[ostt.ai/macos](https://ostt.ai/macos)のmacOS 15以降向けDMG"
          },
          {
            "項目": "公式サイト",
            "内容": "[ostt.ai](https://ostt.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt)、MIT"
          }
        ],
        "note": "導入後、`ostt model`で音声モデルを選んでダウンロードします。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下はREADMEの記載で、本記事では試していません。**",
        "items": [
          "**モデル：**READMEのダウンロード容量は49MiBから4.5GB。Parakeetは欧州25言語、Whisperはさらに多くの言語に対応。",
          "**出力：**画面表示、コピー、使用中アプリへの貼り付け、ファイル保存。",
          "**ストリーミング：**対応モデルは、流し込んだ音声を話している間に文字にします。",
          "**ファイル：**ffmpegなしでWAV、MP3、M4Aなどを処理し、別モデルで再認識もできます。",
          "**文章ルール：**固有名詞のキーワードと置換ルール。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[公式サイト](https://ostt.ai)によると、ダウンロード済みモデルをローカルで使う限り音声は外に出ません。**OpenAI、Deepgram、Groq、Mistralなどのクラウドは自分のキーが必要です。",
          "開発者は、加工に使うAIエージェントはツールを無効にし、空の作業フォルダで実行されると説明しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクト自身の説明です。PromptQuorumは通信の観察もコード監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[hyprwhspr](/ja/power-local-llm/hyprwhspr-review)",
            "対応環境": "Linux",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "Linuxデスクトップ向けの音声入力"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "画面操作ができるデスクトップアプリ"
          },
          {
            "アプリ": "[whisper.cpp](/ja/power-local-llm/whisper-cpp-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "認識エンジンのライブラリと基本コマンド"
          }
        ],
        "note": "デスクトップ環境とスクリプトの必要性で選んでください。ツール同士の比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日本語にはどのモデルを使いますか？",
            "a": "READMEでParakeetは欧州25言語とされるため、日本語には多言語対応のWhisperモデルが候補です。"
          },
          {
            "q": "Windows版はありますか？",
            "a": "0.0.40の配布ファイルはLinuxとmacOS用のみです。"
          },
          {
            "q": "ffmpegは必要ですか？",
            "a": "一般的な音声形式には不要で、ffmpegがあれば対応形式が増えます。"
          },
          {
            "q": "他のプログラムから呼べますか？",
            "a": "はい。複数のコマンドがJSONを出力し、終了コードも文書化されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OSTTは、ショートカットで手元完結の音声入力をし、結果を自分のコマンドで整えたいLinux・Macユーザーに向いています。クリック操作を好む人はデスクトップアプリを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/kristoferlund/ostt)、2027年1月2日確認。",
          "[リリース0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)、2027年1月2日確認。",
          "[公式サイト](https://ostt.ai)と[macOSページ](https://ostt.ai/macos)、2027年1月2日確認。",
          "[OSTT Dictation for macOSのリポジトリ](https://github.com/kristoferlund/ostt-macos-dictate)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[hyprwhsprレビュー](/ja/power-local-llm/hyprwhspr-review): Linux向け音声入力。",
          "[Handyレビュー](/ja/power-local-llm/handy-review): オフライン音声入力アプリ。",
          "[whisper.cppレビュー](/ja/power-local-llm/whisper-cpp-review): 認識エンジン。",
          "[ローカル音声アプリの比較](/ja/power-local-llm/local-llm-voice-audio-compared): カテゴリーの比較表。",
          "[ローカルAIソフト一覧](/ja/directory): 全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-zh.webp",
    "title": "OSTT 评测：终端里的快捷键听写，默认离线",
    "seoTitle": "OSTT 评测：Linux 与 macOS 终端离线听写工具",
    "intro": "OSTT 是一款面向 Linux 和 macOS 终端的 MIT 许可免费语音转文字工具：按下快捷键、开口说话，文字就送到你需要的地方。最新版本是 2026 年 12 月 8 日发布的 [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)。本文依据 2027 年 1 月 2 日阅读的[代码仓库](https://github.com/kristoferlund/ostt)和[官网](https://ostt.ai)；PromptQuorum 未安装或测试该工具。",
    "metaDescription": "OSTT 评测：Linux 和 macOS 终端里的免费语音转文字工具，本地运行 Parakeet 与 Whisper 模型，支持快捷键听写和可选云端服务，并介绍使用前的注意事项。",
    "twitterDescription": "OSTT：用本地语音模型在终端快捷键听写。免费、MIT，支持 Linux 和 macOS。",
    "audience": "习惯在终端工作、需要可脚本化听写的 Linux 和 macOS 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OSTT 评测",
    "targetKeywords": [
      "OSTT 评测",
      "ostt 语音转文字",
      "终端听写",
      "linux 离线听写",
      "parakeet 终端",
      "whisper 命令行听写",
      "ostt 安装"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**OSTT 为 Linux 和 macOS 提供听写快捷键，语音模型默认在你自己的电脑上运行。** **作为命令行工具，它能把文字送进文件、脚本或 AI 代理。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OSTT 能离线使用吗？",
        "answer": "据项目方称可以：下载本地模型后，不需要账号、API 密钥或网络。云端模型为可选项。",
        "bullets": [
          "支持 Linux 和 macOS，提供安装包和单行安装命令。",
          "采用 MIT 许可证的免费开源软件。",
          "可通过 Metal、CUDA 或 Vulkan 使用 GPU。",
          "可转写麦克风、录音和音频文件。"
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
        "label": "安装 OSTT 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 OSTT？",
        "anchor": "what-is-ostt"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
            "text": "OSTT 是一款命令行语音转文字工具，用快捷键完成录音、转写和输出。"
          },
          {
            "type": "plain-terms",
            "text": "按键、说话、再按键，文字就出现在当前应用、剪贴板或文件里。"
          }
        ],
        "items": [
          "维护情况：0.0.40 于 2026 年 12 月 8 日发布，无需停更提示。",
          "本地模型：内置引擎运行 Parakeet、Whisper、Moonshine 和 Voxtral。",
          "扩展：可让文字经过 shell 命令或 AI 代理处理。",
          "Mac：另有一款测试版菜单栏应用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据仓库、版本列表和官网，阅读于 2027 年 1 月 2 日。未安装也未实测，因此不评价准确度和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OSTT 之前",
        "content": "**口述私密内容前，先确认文字去向和保存内容。**",
        "items": [
          "云端模型：一旦选用，录音会发送给该服务商，适用其条款和价格。",
          "后处理：可把转写结果交给 Claude Code 或 Codex 等代理，内容随之发送到其服务；[Mac 应用](https://ostt.ai/macos)开启后还能附带屏幕截图。",
          "历史记录：录音与文字稿保存在本机磁盘，请按需保护或清理。",
          "安装方式：单行命令会执行下载的脚本，也可改用 Homebrew 或安装包。",
          "成熟度：版本号仍低于 0.1，可能有较大变动。"
        ],
        "note": "阅读于 2027 年 1 月 2 日。"
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "什么是 OSTT？",
        "content": [
          "**OSTT 是一个在终端运行或绑定到桌面快捷键的小程序。**后台守护进程可让模型常驻内存，听写即刻开始。",
          "由 [Kristofer Lund](https://github.com/kristoferlund) 与贡献者开发，其个人资料标注为瑞典 Gnesta。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**用一条命令或安装包即可安装。**",
        "columns": [
          "项目",
          "内容"
        ],
        "rows": [
          {
            "项目": "安装脚本",
            "内容": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "项目": "Homebrew",
            "内容": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "项目": "Linux 安装包",
            "内容": "`.deb`、`.rpm` 和 AUR，见 [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)"
          },
          {
            "项目": "Mac 菜单栏应用（测试版）",
            "内容": "[ostt.ai/macos](https://ostt.ai/macos) 提供 macOS 15+ 的 DMG"
          },
          {
            "项目": "官网",
            "内容": "[ostt.ai](https://ostt.ai)"
          },
          {
            "项目": "源代码",
            "内容": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt)，MIT"
          }
        ],
        "note": "安装后用 `ostt model` 选择并下载语音模型。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自 README，本文未做测试。**",
        "items": [
          "**模型：**README 列出的下载大小从 49 MiB 到 4.5 GB；Parakeet 支持 25 种欧洲语言，Whisper 覆盖更广。",
          "**输出：**打印、复制、粘贴到当前应用或写入文件。",
          "**流式：**流式模型可在你说话时转写传入的音频。",
          "**文件：**无需 ffmpeg 即可处理 WAV、MP3、M4A 等，并可换模型重新转写。",
          "**文本规则：**人名术语关键词和查找替换规则。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据[官网](https://ostt.ai)称，使用已下载的模型在本地转写时，音频不会离开你的电脑。**OpenAI、Deepgram、Groq、Mistral 等云端服务需要你自己的密钥。",
          "开发者称，用于后处理的 AI 代理关闭了工具，并在空目录中运行。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目方说明。PromptQuorum 未监测网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[hyprwhspr](/zh/power-local-llm/hyprwhspr-review)",
            "平台": "Linux",
            "价格／许可证": "免费，MIT",
            "主要区别": "面向 Linux 桌面的听写"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费，MIT",
            "主要区别": "带图形界面的桌面应用"
          },
          {
            "应用": "[whisper.cpp](/zh/power-local-llm/whisper-cpp-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费，MIT",
            "主要区别": "底层引擎库和基本命令行工具"
          }
        ],
        "note": "按桌面环境和脚本需求选择。这些工具未做相互对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "中文该用哪个模型？",
            "a": "README 称 Parakeet 支持的是 25 种欧洲语言，中文可考虑多语言的 Whisper 模型。"
          },
          {
            "q": "有 Windows 版吗？",
            "a": "0.0.40 的发布文件只有 Linux 和 macOS。"
          },
          {
            "q": "需要 ffmpeg 吗？",
            "a": "常见音频格式不需要；装了 ffmpeg 可多读几种。"
          },
          {
            "q": "其他程序能调用它吗？",
            "a": "可以，多个命令能输出 JSON，退出码有文档说明。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OSTT 适合想用快捷键做本地私密听写、并用自己命令加工结果的 Linux 和 Mac 用户。偏好点击操作的人可选桌面应用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[仓库与 README](https://github.com/kristoferlund/ostt)，阅读于 2027 年 1 月 2 日。",
          "[0.0.40 版本](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)，阅读于 2027 年 1 月 2 日。",
          "[官网](https://ostt.ai)与 [macOS 页面](https://ostt.ai/macos)，阅读于 2027 年 1 月 2 日。",
          "[OSTT Dictation for macOS 仓库](https://github.com/kristoferlund/ostt-macos-dictate)，阅读于 2027 年 1 月 2 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[hyprwhspr 评测](/zh/power-local-llm/hyprwhspr-review): Linux 听写。",
          "[Handy 评测](/zh/power-local-llm/handy-review): 离线听写应用。",
          "[whisper.cpp 评测](/zh/power-local-llm/whisper-cpp-review): 语音引擎库。",
          "[本地语音与音频应用对比](/zh/power-local-llm/local-llm-voice-audio-compared): 类别对比表。",
          "[本地 AI 软件目录](/zh/directory): 完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-ar.webp",
    "title": "مراجعة OSTT: إملاء باختصار لوحة المفاتيح في الطرفية دون إنترنت",
    "seoTitle": "مراجعة OSTT: إملاء دون إنترنت من الطرفية على Linux",
    "intro": "OSTT أداة مجانية برخصة MIT لتحويل الكلام إلى نص من الطرفية على Linux وmacOS: تضغط اختصارًا وتتكلم فيصل النص إلى حيث تحتاج. أحدث إصدار هو [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40) بتاريخ 8 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/kristoferlund/ostt) و[الموقع الرسمي](https://ostt.ai)، قُرئا في 2 يناير 2027؛ ولم يثبّت PromptQuorum الأداة أو يختبرها.",
    "metaDescription": "مراجعة OSTT: تحويل مجاني للكلام إلى نص في طرفية Linux وmacOS بنماذج Parakeet وWhisper المحلية، وإملاء باختصار، وخدمات سحابية اختيارية.",
    "twitterDescription": "OSTT: إملاء من الطرفية بنماذج كلام محلية. مجاني برخصة MIT على Linux وmacOS.",
    "audience": "مستخدمو Linux وmacOS الذين يعملون في الطرفية ويريدون إملاءً قابلًا للبرمجة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OSTT",
    "targetKeywords": [
      "مراجعة OSTT",
      "ostt تحويل الكلام إلى نص",
      "الإملاء في الطرفية",
      "إملاء لينكس دون إنترنت",
      "parakeet terminal",
      "إملاء whisper سطر الأوامر",
      "تثبيت ostt"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**يمنح OSTT نظامي Linux وmacOS اختصارًا للإملاء، ونماذج الكلام تعمل افتراضيًا على جهازك.** **ولأنه أداة سطر أوامر، يمكن توجيه النص إلى ملفات أو نصوص برمجية أو وكلاء ذكاء اصطناعي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OSTT دون إنترنت؟",
        "answer": "نعم بحسب المشروع: بعد تنزيل نموذج محلي لا يلزم حساب ولا مفتاح API ولا شبكة. والنماذج السحابية اختيارية.",
        "bullets": [
          "يعمل على Linux وmacOS مع حزم وأمر تثبيت من سطر واحد.",
          "مجاني ومفتوح المصدر برخصة MIT.",
          "تسريع بالمعالج الرسومي عبر Metal أو CUDA أو Vulkan.",
          "يفرّغ الميكروفون والتسجيلات والملفات الصوتية."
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
        "label": "قبل تثبيت OSTT",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي OSTT؟",
        "anchor": "what-is-ostt"
      },
      {
        "label": "الحصول عليها",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "OSTT أداة سطر أوامر تسجّل وتفرّغ وتسلّم النص انطلاقًا من اختصار."
          },
          {
            "type": "plain-terms",
            "text": "اضغط وتكلّم ثم اضغط ثانية، فتظهر كلماتك في التطبيق النشط أو الحافظة أو ملف."
          }
        ],
        "items": [
          "الصيانة: صدر 0.0.40 في 8 ديسمبر 2026، فلا حاجة إلى تحذير من مشروع متوقف.",
          "النماذج المحلية: Parakeet وWhisper وMoonshine وVoxtral بمحرك مدمج.",
          "إضافات: تمرير النص عبر أمر shell أو وكيل ذكاء اصطناعي.",
          "ماك: يتوفر أيضًا تطبيق منفصل لشريط القوائم بنسخة تجريبية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع وقائمة الإصدارات والموقع، قُرئت في 2 يناير 2027. لم يُثبَّت شيء ولم يُقَس، لذا لا نقيّم الدقة أو السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OSTT",
        "content": "**قبل إملاء أي أمر خاص، تحقّق من وجهة كلماتك وما يُحفظ منها.**",
        "items": [
          "النماذج السحابية: إذا اخترت أحدها أُرسل التسجيل إلى ذلك المزوّد وفق شروطه وأسعاره.",
          "المعالجة: يمكن تمرير النص إلى وكيل مثل Claude Code أو Codex فيُرسل إلى خدمته؛ ويستطيع [تطبيق ماك](https://ostt.ai/macos) إرسال لقطة شاشة إن فعّلت ذلك.",
          "السجل: تُحفظ التسجيلات مع نصوصها على قرصك، فاحمِها أو احذفها عند الحاجة.",
          "المثبّت: أمر السطر الواحد يشغّل نصًا برمجيًا منزّلًا، ويمكنك استخدام Homebrew أو حزمة بدلًا منه.",
          "النضج: رقم الإصدار دون 0.1، فتوقّع تغييرات."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "ما هي OSTT؟",
        "content": [
          "**OSTT برنامج صغير تشغّله من الطرفية أو تربطه باختصار على سطح المكتب.** ويمكن لخدمة في الخلفية إبقاء النموذج محمّلًا ليبدأ الإملاء فورًا.",
          "يطوّره [Kristofer Lund](https://github.com/kristoferlund) مع مساهمين، ويذكر ملفه الشخصي مدينة Gnesta في السويد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليها",
        "content": "**يُثبَّت OSTT بأمر واحد أو من حزمة.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "نص التثبيت",
            "التفاصيل": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "البند": "Homebrew",
            "التفاصيل": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "البند": "حزم Linux",
            "التفاصيل": "`.deb` و`.rpm` وAUR، راجع [الإصدار 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)"
          },
          {
            "البند": "تطبيق ماك (تجريبي)",
            "التفاصيل": "ملف DMG لنظام macOS 15+ من [ostt.ai/macos](https://ostt.ai/macos)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[ostt.ai](https://ostt.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt)، ‏MIT"
          }
        ],
        "note": "بعد التثبيت اختر نموذج كلام ونزّله بالأمر `ostt model`."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من README، ولم تُختبر هنا.**",
        "items": [
          "**النماذج:** أحجام التنزيل في README من 49 MiB إلى 4.5 GB؛ يغطي Parakeet ‏25 لغة أوروبية وWhisper أكثر من ذلك.",
          "**الإخراج:** عرض أو نسخ أو لصق في التطبيق النشط أو كتابة في ملف.",
          "**البث:** نماذج البث تفرّغ الصوت الممرَّر إليها أثناء كلامك.",
          "**الملفات:** WAV وMP3 وM4A وغيرها دون ffmpeg، مع إعادة المحاولة بنموذج آخر.",
          "**قواعد النص:** كلمات مفتاحية للأسماء وقواعد استبدال."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [الموقع الرسمي](https://ostt.ai)، لا يغادر أي صوت جهازك حين يعمل نموذج منزّل محليًا.** أما مزوّدو السحابة مثل OpenAI أو Deepgram أو Groq أو Mistral فيحتاجون إلى مفتاحك الخاص.",
          "يذكر المطوّر أن وكلاء الذكاء الاصطناعي المستخدمين في المعالجة يعملون وأدواتهم معطلة داخل مجلد فارغ."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف المشروع نفسه. لم يراقب PromptQuorum حركة الشبكة ولم يدقق الشيفرة."
          }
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
            "التطبيق": "[hyprwhspr](/ar/power-local-llm/hyprwhspr-review)",
            "المنصات": "Linux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "إملاء مصمم لأسطح مكتب Linux"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "تطبيق سطح مكتب بواجهة رسومية"
          },
          {
            "التطبيق": "[whisper.cpp](/ar/power-local-llm/whisper-cpp-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "مكتبة المحرك وأدوات أوامر أساسية"
          }
        ],
        "note": "اختر بحسب سطح المكتب وحاجتك إلى البرمجة. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "أي نموذج أستخدم للعربية؟",
            "a": "يذكر README أن Parakeet يغطي لغات أوروبية، لذا فإن نماذج Whisper متعددة اللغات هي الخيار المرشح للعربية."
          },
          {
            "q": "هل توجد نسخة لويندوز؟",
            "a": "ملفات الإصدار 0.0.40 مخصصة لنظامي Linux وmacOS فقط."
          },
          {
            "q": "هل أحتاج إلى ffmpeg؟",
            "a": "لا للصيغ الصوتية الشائعة، ومع ffmpeg يقرأ صيغًا إضافية."
          },
          {
            "q": "هل تستطيع برامج أخرى استدعاءه؟",
            "a": "نعم، عدة أوامر تُخرج JSON مع رموز خروج موثقة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب OSTT مستخدمي Linux وماك الذين يريدون إملاءً خاصًا باختصار وتشكيل النتيجة بأوامرهم. ومن يفضّل النقر فليختر تطبيق سطح مكتب."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/kristoferlund/ostt)، قُرئا في 2 يناير 2027.",
          "[الإصدار 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)، قُرئ في 2 يناير 2027.",
          "[الموقع الرسمي](https://ostt.ai) و[صفحة macOS](https://ostt.ai/macos)، قُرئا في 2 يناير 2027.",
          "[مستودع OSTT Dictation لنظام macOS](https://github.com/kristoferlund/ostt-macos-dictate)، قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة hyprwhspr](/ar/power-local-llm/hyprwhspr-review): الإملاء على Linux.",
          "[مراجعة Handy](/ar/power-local-llm/handy-review): تطبيق إملاء دون إنترنت.",
          "[مراجعة whisper.cpp](/ar/power-local-llm/whisper-cpp-review): مكتبة المحرك.",
          "[مقارنة تطبيقات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared): جدول الفئة.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://ostt.ai",
    "nugget": {
      "angle": "hotkey dictation in the terminal that pipes text to shell commands or AI agents",
      "fact": "OSTT records from a hotkey, transcribes with local Parakeet or Whisper models and can pass the text through a shell command or an installed AI agent before delivering it.",
      "sourceUrl": "https://github.com/kristoferlund/ostt",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/ostt-review-hero-ko.webp",
    "title": "OSTT 리뷰: 터미널 단축키 받아쓰기, 기본은 오프라인",
    "seoTitle": "OSTT 리뷰: 터미널에서 쓰는 오프라인 받아쓰기",
    "intro": "OSTT는 Linux와 macOS 터미널용 MIT 라이선스 무료 음성 인식 도구입니다. 단축키를 누르고 말하면 필요한 곳에 글이 들어갑니다. 최신 버전은 2026년 12월 8일 자 [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40)입니다. 이 글은 2027년 1월 2일에 읽은 [저장소](https://github.com/kristoferlund/ostt)와 [공식 사이트](https://ostt.ai)를 바탕으로 하며, PromptQuorum은 도구를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "OSTT 리뷰: Linux와 macOS 터미널의 무료 음성 인식. 로컬 Parakeet·Whisper 모델, 단축키 받아쓰기, 선택형 클라우드 연결을 설명합니다.",
    "twitterDescription": "OSTT: 로컬 음성 모델로 터미널에서 단축키 받아쓰기. 무료, MIT, Linux와 macOS.",
    "audience": "터미널에서 일하며 스크립트로 다룰 수 있는 받아쓰기를 원하는 Linux·macOS 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OSTT 리뷰",
    "targetKeywords": [
      "OSTT 리뷰",
      "ostt 음성 인식",
      "터미널 받아쓰기",
      "linux 오프라인 받아쓰기",
      "parakeet 터미널",
      "whisper 명령줄",
      "ostt 설치"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper",
      "Moonshine",
      "Voxtral"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "Mac",
      "CUDA",
      "Vulkan",
      "Metal"
    ],
    "leadAnswerBlock": "**OSTT는 Linux와 macOS에 받아쓰기 단축키를 더하며, 음성 모델은 기본적으로 내 컴퓨터에서 실행됩니다.** **명령줄 도구이므로 글을 파일, 스크립트, AI 에이전트로 보낼 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OSTT는 오프라인에서 작동합니까?",
        "answer": "프로젝트에 따르면 로컬 모델을 내려받은 뒤에는 계정, API 키, 네트워크가 필요 없습니다. 클라우드 모델은 선택 사항입니다.",
        "bullets": [
          "Linux와 macOS를 지원하며 패키지와 한 줄 설치가 있습니다.",
          "MIT 라이선스의 무료 오픈 소스입니다.",
          "Metal, CUDA, Vulkan으로 GPU를 사용합니다.",
          "마이크, 녹음, 오디오 파일을 받아 적습니다."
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
        "label": "OSTT 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "OSTT란?",
        "anchor": "what-is-ostt"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "OSTT는 단축키로 녹음, 받아쓰기, 전달까지 하는 명령줄 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "키를 누르고 말한 뒤 다시 누르면 사용 중인 앱, 클립보드, 파일에 글이 나타납니다."
          }
        ],
        "items": [
          "유지 관리: 0.0.40은 2026년 12월 8일에 나왔으므로 방치 경고는 필요하지 않습니다.",
          "로컬 모델: 내장 엔진으로 Parakeet, Whisper, Moonshine, Voxtral 실행.",
          "추가 기능: 셸 명령이나 AI 에이전트로 글을 가공합니다.",
          "Mac: 메뉴 막대용 별도 앱(베타)도 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 읽은 저장소, 릴리스 목록, 사이트를 바탕으로 합니다. 설치나 측정을 하지 않아 정확도와 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OSTT 설치 전에",
        "content": "**민감한 내용을 말하기 전에 글이 어디로 가고 무엇이 남는지 확인하십시오.**",
        "items": [
          "클라우드 모델: 선택하면 녹음이 해당 업체로 전송되며 그 약관과 요금이 적용됩니다.",
          "후처리: 받아 적은 글을 Claude Code나 Codex 같은 에이전트에 넘기면 해당 서비스로 전송됩니다. [Mac 앱](https://ostt.ai/macos)은 켜 두면 스크린샷도 보낼 수 있습니다.",
          "기록: 녹음은 받아 적은 글과 함께 디스크에 저장되므로 필요에 따라 보호하거나 지우십시오.",
          "설치: 한 줄 명령은 내려받은 스크립트를 실행합니다. Homebrew나 패키지를 써도 됩니다.",
          "성숙도: 버전이 아직 0.1 미만이라 변화가 있을 수 있습니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-ostt",
        "title": "OSTT란?",
        "content": [
          "**OSTT는 터미널에서 실행하거나 데스크톱 단축키에 연결하는 작은 프로그램입니다.** 백그라운드 데몬이 모델을 올려 두면 받아쓰기가 바로 시작됩니다.",
          "[Kristofer Lund](https://github.com/kristoferlund)와 기여자들이 개발하며, 프로필에는 스웨덴 Gnesta가 적혀 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**명령 하나 또는 패키지로 설치합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치 스크립트",
            "내용": "`curl -fsSL https://ostt.ai/install | bash`"
          },
          {
            "항목": "Homebrew",
            "내용": "`brew install kristoferlund/ostt/ostt`"
          },
          {
            "항목": "Linux 패키지",
            "내용": "`.deb`, `.rpm`, AUR. [0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40) 참조"
          },
          {
            "항목": "Mac 메뉴 막대 앱(베타)",
            "내용": "[ostt.ai/macos](https://ostt.ai/macos)의 macOS 15 이상용 DMG"
          },
          {
            "항목": "웹사이트",
            "내용": "[ostt.ai](https://ostt.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[kristoferlund/ostt](https://github.com/kristoferlund/ostt), MIT"
          }
        ],
        "note": "설치 후 `ostt model`로 음성 모델을 골라 내려받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 README의 설명이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**모델:** README의 다운로드 크기는 49MiB에서 4.5GB까지이며, Parakeet은 유럽 25개 언어, Whisper는 더 많은 언어를 지원합니다.",
          "**출력:** 표시, 복사, 사용 중인 앱에 붙여넣기, 파일 저장.",
          "**스트리밍:** 스트리밍 모델은 전달된 오디오를 말하는 동안 받아 적습니다.",
          "**파일:** ffmpeg 없이 WAV, MP3, M4A 등을 처리하고 다른 모델로 다시 시도합니다.",
          "**텍스트 규칙:** 고유명사 키워드와 찾아 바꾸기 규칙."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[공식 사이트](https://ostt.ai)에 따르면 내려받은 모델을 로컬에서 쓰면 음성이 컴퓨터를 벗어나지 않습니다.** OpenAI, Deepgram, Groq, Mistral 같은 클라우드는 본인 키가 필요합니다.",
          "개발자는 후처리에 쓰는 AI 에이전트가 도구를 끈 상태로 빈 작업 폴더에서 실행된다고 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 자체 설명입니다. PromptQuorum은 네트워크 트래픽을 관찰하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[hyprwhspr](/ko/power-local-llm/hyprwhspr-review)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "Linux 데스크톱용 받아쓰기"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "그래픽 화면이 있는 데스크톱 앱"
          },
          {
            "앱": "[whisper.cpp](/ko/power-local-llm/whisper-cpp-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "인식 엔진 라이브러리와 기본 명령줄 도구"
          }
        ],
        "note": "데스크톱 환경과 스크립트 필요에 따라 고르십시오. 도구끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어에는 어떤 모델을 씁니까?",
            "a": "README에서 Parakeet은 유럽 25개 언어로 설명되므로 한국어에는 다국어 Whisper 모델이 후보입니다."
          },
          {
            "q": "Windows 버전이 있습니까?",
            "a": "0.0.40 배포 파일은 Linux와 macOS용뿐입니다."
          },
          {
            "q": "ffmpeg가 필요합니까?",
            "a": "일반적인 오디오 형식에는 필요 없고, 있으면 몇 가지를 더 읽습니다."
          },
          {
            "q": "다른 프로그램에서 호출할 수 있습니까?",
            "a": "네. 여러 명령이 JSON을 출력하며 종료 코드가 문서화되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OSTT는 단축키로 로컬 받아쓰기를 하고 결과를 자기 명령으로 다듬고 싶은 Linux·Mac 사용자에게 맞습니다. 클릭 조작을 선호하면 데스크톱 앱을 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/kristoferlund/ostt), 2027년 1월 2일 확인.",
          "[릴리스 0.0.40](https://github.com/kristoferlund/ostt/releases/tag/v0.0.40), 2027년 1월 2일 확인.",
          "[공식 사이트](https://ostt.ai)와 [macOS 페이지](https://ostt.ai/macos), 2027년 1월 2일 확인.",
          "[OSTT Dictation for macOS 저장소](https://github.com/kristoferlund/ostt-macos-dictate), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[hyprwhspr 리뷰](/ko/power-local-llm/hyprwhspr-review): Linux 받아쓰기.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review): 오프라인 받아쓰기 앱.",
          "[whisper.cpp 리뷰](/ko/power-local-llm/whisper-cpp-review): 음성 엔진 라이브러리.",
          "[로컬 음성·오디오 앱 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
