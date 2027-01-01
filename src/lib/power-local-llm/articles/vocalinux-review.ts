// Vocalinux review, added 2026-12-25. Facts and sources: docs/name-search-facts/vocalinux.md. Not installed or tested by PromptQuorum.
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
    "originalSource": "https://vocalinux.com",
    "nugget": {
      "angle": "local voice typing on X11 and Wayland",
      "fact": "Vocalinux types dictated text into the focused window on X11 or Wayland using local engines.",
      "sourceUrl": "https://github.com/VocaHQ/vocalinux#readme",
      "readDate": "2027-01-01"
    },
    "title": "Vocalinux Review: Local Voice Typing on X11 and Wayland",
    "seoTitle": "Vocalinux Review: Local Voice Typing on X11 and Wayland",
    "intro": "Vocalinux is a free, AGPL-3.0 voice dictation app for Linux that types into whichever window has focus, on X11 or Wayland. This review draws on the project site, its privacy page, the GitHub README and the release notes.",
    "metaDescription": "Vocalinux is free AGPL voice typing for Linux: hold a key, speak and the words land in the focused window, on X11 or Wayland, with local engines.",
    "twitterDescription": "Vocalinux is free AGPL voice typing for Linux: hold a key, speak and the words land in the focused window, on X11 or Wayland, with local engines.",
    "audience": "Linux users who want offline-capable voice typing and need to choose a package and understand the privacy history first.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux review",
    "targetKeywords": [
      "vocalinux review",
      "vocalinux telemetry",
      "linux voice typing",
      "vocalinux flatpak",
      "offline dictation ubuntu"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**Vocalinux turns speech into typed text in whatever Linux window has focus, on X11 and Wayland, with engines that run on your PC.** **Install version 0.19.0 or later: according to its release notes, it switches off a reporting default in a bundled library that earlier releases left on.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does Vocalinux do?",
        "answer": "Hold Right Alt, speak and release: the words appear where your cursor is. Engines such as whisper.cpp, VOSK and Parakeet run on your own PC after the model download; a remote server is used only if you set one.",
        "bullets": [
          "Works in the focused window on X11 and Wayland.",
          "Several local engines, whisper.cpp by default.",
          "Free under AGPL-3.0, with no account."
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
        "label": "What Is Vocalinux?",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Vocalinux",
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
            "text": "Vocalinux is a Linux system-tray dictation app that runs speech recognition locally and inserts the text into the focused window."
          },
          {
            "type": "plain-terms",
            "text": "You hold Right Alt, speak and release, and the words appear where your cursor is."
          }
        ],
        "items": [
          "Maintenance: version 0.19.0 was released on 3 December 2026 and code was merged on 20 December 2026.",
          "Price and licence: free under AGPL-3.0, with no account.",
          "Platform: Linux only, on X11 and Wayland.",
          "Engines: whisper.cpp by default, plus Whisper, Faster Whisper, VOSK, Parakeet or a remote server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official site, README and release notes, checked on 25 December 2026. PromptQuorum did not run Vocalinux and did not inspect its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Old installs.** The 0.19.0 notes name a leftover folder, `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, that may hold a device ID; other onnxruntime apps share it.",
          "**Packages differ.** The .deb and .rpm builds use CPU whisper.cpp and do not update themselves.",
          "**Snap lags.** The README says the Store edge channel is still on version 0.16.2.",
          "**Distro floor.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch or openSUSE Tumbleweed with Python 3.11+. The website says Fedora 39+, so trust the README check first.",
          "**AppImage extras.** It still needs text-injection tools such as xdotool or wtype on the host."
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "What Is Vocalinux?",
        "content": [
          "**Vocalinux is a voice typing app for Linux, maintained by Jatin K Malik under the VocaHQ project.** VocaHQ also publishes separate apps for macOS, Windows and phones.",
          "It offers push-to-talk or toggle mode, English voice commands such as \"new line\", a custom dictionary, audio file transcription, a settings window and an optional script that reworks each result before it is typed.",
          "The default whisper.cpp engine can use a GPU through Vulkan on AMD, Intel and NVIDIA cards; the project calls VOSK the small option for older machines."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The easiest routes are a package from the release page or the interactive install script.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Releases page",
            "How to get it": "[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 and aarch64"
          },
          {
            "Option": "Install script",
            "How to get it": "Downloads with curl, then `bash /tmp/vl.sh --interactive`"
          },
          {
            "Option": "Arch Linux",
            "How to get it": "`yay -S vocalinux`"
          },
          {
            "Option": "Price",
            "How to get it": "Free, AGPL-3.0"
          },
          {
            "Option": "Website",
            "How to get it": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "The installer downloads a default model of about 74 MB. The Flatpak comes from the project’s own remote; it is not on Flathub. Nightly builds are described as untested."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Vocalinux",
        "content": [
          "**The order follows the README installer.**"
        ],
        "numberedItems": [
          "Download the installer script: `curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`.",
          "Read it, then run `bash /tmp/vl.sh --interactive`.",
          "Let it download the default model, about 74 MB for whisper.cpp tiny.",
          "Start `vocalinux` from the application menu or terminal.",
          "Hold Right Alt, speak and release; change the shortcut in Settings if you like."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**System:** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch or openSUSE Tumbleweed, with Python 3.11 or newer.",
          "**Devices:** a microphone; a GPU is optional and used through Vulkan.",
          "**Older machines:** VOSK is the project’s small-footprint engine."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Engine",
          "What the project says"
        ],
        "rows": [
          {
            "Engine": "whisper.cpp",
            "What the project says": "Default; Vulkan GPU on AMD, Intel and NVIDIA"
          },
          {
            "Engine": "Whisper (OpenAI)",
            "What the project says": "PyTorch route for NVIDIA"
          },
          {
            "Engine": "Faster Whisper",
            "What the project says": "CPU-friendly"
          },
          {
            "Engine": "VOSK",
            "What the project says": "Low memory"
          },
          {
            "Engine": "Parakeet",
            "What the project says": "CPU; 25 European languages"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Dictate into any app:** email, editor or chat, wherever the cursor is.",
          "**Voice commands:** say “new line”, “comma” or “delete that”.",
          "**Rework each result:** point the post-processing setting at your own script."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Text does not appear on X11.** The troubleshooting guide says to install `xdotool`.",
          "**`vocalinux` command not found.** Add `~/.local/bin` to your PATH.",
          "**Microphone stalled.** Pick another input device under Settings → Audio and run the test."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy page says local engines process audio on your machine and the installed app sends no usage telemetry.** Audio is discarded after processing.",
          "Network use covers model and app downloads, plus a Remote API server if you configure one; then your audio goes to that host.",
          "The website itself loads Google Analytics, according to the same page. That concerns visitors of the site, not the app."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Ubuntu, Fedora, Debian or Arch users** who want a graphical settings window and a tray icon.",
          "**Older hardware owners** who can use the VOSK engine or a tiny Whisper model.",
          "**Not for Windows or macOS users**; this app targets Linux."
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
            "Price / license": "Free / MIT",
            "Key difference": "Scriptable service with bar integration and hotkeys"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "One app for Mac, Windows and Linux"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Platforms": "Mac, Windows, Linux, iOS",
            "Price / license": "Freemium / MIT",
            "Key difference": "Adds meeting transcription and cloud plans"
          }
        ],
        "note": "Check each project page for current platforms and pricing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Did older Vocalinux releases send data anywhere?",
            "a": "According to the v0.19.0 release notes, the onnxruntime library reported to Microsoft by default when it was installed, and 0.19.0 turns that off. The notes say this sent the operating system name, CPU model, RAM and a device ID to a Microsoft server, even with voice activity detection off."
          },
          {
            "q": "Can Vocalinux use a speech server on my own network?",
            "a": "Yes. The settings accept OpenAI-compatible Whisper servers and the whisper.cpp server endpoint."
          },
          {
            "q": "Can it transcribe an existing audio file?",
            "a": "The website lists file transcription as a feature, with its own guide page."
          },
          {
            "q": "Does it work after suspend?",
            "a": "The project says versions from 0.10.1 recover speech recognition and shortcuts after suspend and resume."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Vocalinux is a reasonable choice for Linux users who want a graphical, free dictation tool with several local engines. Update to 0.19.0 or later, pick the package that matches your needs (the distro packages are CPU-only) and check the leftover cache folder if you ran an older build."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://vocalinux.com)",
          "[Privacy page](https://vocalinux.com/privacy)",
          "[GitHub README](https://github.com/VocaHQ/vocalinux)",
          "[Release 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[Install guide](https://vocalinux.com/install/)",
          "[Troubleshooting guide](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[hyprwhspr Review](/power-local-llm/hyprwhspr-review)",
          "[Handy Review](/power-local-llm/handy-review)",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Vocalinux Review: Local Voice Typing on X11 and Wayland",
      "description": "Vocalinux is free AGPL voice typing for Linux: hold a key, speak and the words land in the focused window, on X11 or Wayland, with local engines.",
      "url": "https://www.promptquorum.com/power-local-llm/vocalinux-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Vocalinux"
        },
        {
          "@type": "Thing",
          "name": "Voice dictation for Linux"
        }
      ],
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
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vocalinux-review"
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
          "name": "Vocalinux Review",
          "item": "https://www.promptquorum.com/power-local-llm/vocalinux-review"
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
    "title": "Vocalinux Review: Lokales Diktat für X11 und Wayland",
    "seoTitle": "Vocalinux Review: Lokales Diktat für X11 und Wayland",
    "intro": "Vocalinux ist eine kostenlose Diktier-App für Linux unter AGPL-3.0, die unter X11 oder Wayland in das aktive Fenster tippt. Diese Rezension stützt sich auf die Projektseite, die Datenschutzseite, das GitHub-README und die Release-Notizen.",
    "metaDescription": "Vocalinux ist ein freies Linux-Diktat unter AGPL: Taste halten, sprechen, der Text landet im aktiven Fenster, auf X11 oder Wayland, mit lokalen Engines.",
    "twitterDescription": "Vocalinux ist ein freies Linux-Diktat unter AGPL: Taste halten, sprechen, der Text landet im aktiven Fenster, auf X11 oder Wayland, mit lokalen Engines.",
    "audience": "Linux-Nutzer, die offline per Sprache tippen wollen und vorher ein Paket wählen und die Datenschutz-Vorgeschichte kennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux rezension",
    "targetKeywords": [
      "vocalinux rezension",
      "vocalinux telemetrie",
      "linux spracheingabe",
      "vocalinux flatpak",
      "offline diktat ubuntu"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**Vocalinux macht aus Sprache getippten Text im jeweils aktiven Linux-Fenster, unter X11 und Wayland, mit Engines auf dem eigenen Rechner.** **Installieren Sie Version 0.19.0 oder neuer: Laut Release-Notizen schaltet sie eine Meldefunktion einer mitgelieferten Bibliothek ab, die in früheren Versionen aktiv war.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was macht Vocalinux?",
        "answer": "Rechte Alt-Taste halten, sprechen, loslassen: Der Text erscheint an der Cursorposition. Engines wie whisper.cpp, VOSK und Parakeet laufen nach dem Modelldownload auf dem eigenen Rechner; ein Remote-Server nur, wenn Sie einen eintragen.",
        "bullets": [
          "Tippt ins aktive Fenster unter X11 und Wayland.",
          "Mehrere lokale Engines, Standard ist whisper.cpp.",
          "Kostenlos unter AGPL-3.0, ohne Konto."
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
        "label": "Was ist Vocalinux?",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Vocalinux einrichten",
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
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
            "text": "Vocalinux ist eine Linux-Diktier-App im System-Tray, die Sprache lokal erkennt und den Text in das aktive Fenster einfügt."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten die rechte Alt-Taste, sprechen, lassen los, und die Wörter stehen dort, wo der Cursor ist."
          }
        ],
        "items": [
          "Pflegestand: Version 0.19.0 erschien am 3. Dezember 2026, Code wurde am 20. Dezember 2026 übernommen.",
          "Preis und Lizenz: kostenlos unter AGPL-3.0, ohne Konto.",
          "Plattform: nur Linux, unter X11 und Wayland.",
          "Engines: standardmäßig whisper.cpp, dazu Whisper, Faster Whisper, VOSK, Parakeet oder ein Remote-Server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind offizielle Seite, README und Versionshinweise, geprüft am 25. Dezember 2026. PromptQuorum hat Vocalinux nicht ausgeführt und keinen Netzverkehr untersucht."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Alte Installationen.** Die Hinweise zu 0.19.0 nennen einen Restordner `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, der eine Geräte-ID enthalten kann; andere onnxruntime-Programme nutzen ihn mit.",
          "**Unterschiede bei Paketen.** Die .deb- und .rpm-Pakete nutzen whisper.cpp auf der CPU und aktualisieren sich nicht selbst.",
          "**Snap hinkt nach.** Laut README steht der Edge-Kanal im Store noch bei Version 0.16.2.",
          "**Mindestsysteme.** Ubuntu ab 24.04, Debian ab 12, Fedora ab 42, Arch oder openSUSE Tumbleweed mit Python ab 3.11. Die Website nennt Fedora ab 39; richten Sie sich nach dem README.",
          "**AppImage.** Es braucht auf dem System zusätzlich Werkzeuge zur Texteingabe wie xdotool oder wtype."
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "Was ist Vocalinux?",
        "content": [
          "**Vocalinux ist eine Spracheingabe-App für Linux, gepflegt von Jatin K Malik im Projekt VocaHQ.** VocaHQ bietet separate Apps für macOS, Windows und Smartphones.",
          "Sie bietet Push-to-Talk oder Umschaltmodus, englische Sprachbefehle wie \"new line\", ein eigenes Wörterbuch, Transkription von Audiodateien, ein Einstellungsfenster und ein optionales Skript zur Nachbearbeitung jedes Ergebnisses.",
          "Die Standard-Engine whisper.cpp kann über Vulkan Grafikkarten von AMD, Intel und NVIDIA nutzen; VOSK nennt das Projekt die kleine Option für ältere Rechner."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Am einfachsten sind ein Paket von der Release-Seite oder das interaktive Installationsskript.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Release-Seite",
            "So erhalten Sie es": "[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 und aarch64"
          },
          {
            "Option": "Installationsskript",
            "So erhalten Sie es": "Mit curl laden, dann `bash /tmp/vl.sh --interactive`"
          },
          {
            "Option": "Arch Linux",
            "So erhalten Sie es": "`yay -S vocalinux`"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos, AGPL-3.0"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "Der Installer lädt ein Standardmodell von etwa 74 MB. Das Flatpak stammt aus der eigenen Quelle des Projekts, nicht von Flathub. Nightly-Builds gelten als ungetestet."
      },
      "setup": {
        "id": "setup",
        "title": "Vocalinux einrichten",
        "content": [
          "**Die Reihenfolge folgt dem Installer im README.**"
        ],
        "numberedItems": [
          "Das Installationsskript laden: `curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`.",
          "Lesen, dann `bash /tmp/vl.sh --interactive` ausführen.",
          "Das Standardmodell laden lassen, rund 74 MB für whisper.cpp tiny.",
          "`vocalinux` aus dem Anwendungsmenü oder Terminal starten.",
          "Rechte Alt-Taste halten, sprechen, loslassen; das Kürzel ist in den Einstellungen änderbar."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**System:** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch oder openSUSE Tumbleweed mit Python 3.11 oder neuer.",
          "**Geräte:** ein Mikrofon; eine GPU ist optional und wird über Vulkan genutzt.",
          "**Ältere Rechner:** VOSK ist die sparsame Engine des Projekts."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Engine",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Engine": "whisper.cpp",
            "Laut Projekt": "Standard; Vulkan-GPU auf AMD, Intel und NVIDIA"
          },
          {
            "Engine": "Whisper (OpenAI)",
            "Laut Projekt": "PyTorch-Weg für NVIDIA"
          },
          {
            "Engine": "Faster Whisper",
            "Laut Projekt": "CPU-freundlich"
          },
          {
            "Engine": "VOSK",
            "Laut Projekt": "Wenig Speicher"
          },
          {
            "Engine": "Parakeet",
            "Laut Projekt": "CPU; 25 europäische Sprachen"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**In jede App diktieren:** E-Mail, Editor oder Chat, dort wo der Cursor steht.",
          "**Sprachbefehle:** „new line“, „comma“ oder „delete that“ sagen.",
          "**Ergebnisse nachbearbeiten:** in den Einstellungen ein eigenes Skript angeben."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Unter X11 erscheint kein Text.** Laut Fehlerhilfe `xdotool` installieren.",
          "**Befehl `vocalinux` nicht gefunden.** `~/.local/bin` zum PATH hinzufügen.",
          "**Mikrofon hängt.** Unter Settings → Audio ein anderes Eingabegerät wählen und testen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzseite verarbeiten lokale Engines das Audio auf Ihrem Rechner, und die installierte App sendet keine Nutzungstelemetrie.** Das Audio wird nach der Verarbeitung verworfen.",
          "Netzverkehr entsteht durch Modell- und App-Downloads sowie durch einen Remote-API-Server, falls Sie einen eintragen; dann geht Ihr Audio dorthin.",
          "Die Website selbst lädt laut derselben Seite Google Analytics. Das betrifft Besucher der Seite, nicht die App."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Nutzer von Ubuntu, Fedora, Debian oder Arch**, die ein grafisches Einstellungsfenster und ein Tray-Symbol wollen.",
          "**Besitzer älterer Hardware**, die mit VOSK oder einem winzigen Whisper-Modell auskommen.",
          "**Nicht für Windows oder macOS**; die App richtet sich an Linux."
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
            "App": "[hyprwhspr](/de/power-local-llm/hyprwhspr-review)",
            "Plattformen": "Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Skriptbarer Dienst mit Leisten-Integration und Kürzeln"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Eine App für Mac, Windows und Linux"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Plattformen": "Mac, Windows, Linux, iOS",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Zusätzlich Meeting-Transkription und Cloud-Tarife"
          }
        ],
        "note": "Aktuelle Plattformen und Preise auf den Projektseiten prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Haben ältere Vocalinux-Versionen Daten gesendet?",
            "a": "Laut den Versionshinweisen zu 0.19.0 meldete die Bibliothek onnxruntime standardmäßig an Microsoft, sofern sie installiert war; 0.19.0 schaltet das ab. Laut den Hinweisen gingen dabei Betriebssystem, CPU-Modell, RAM und eine Geräte-ID an einen Microsoft-Server, auch bei ausgeschalteter Sprachaktivitätserkennung (VAD)."
          },
          {
            "q": "Kann Vocalinux einen Sprachserver im eigenen Netz nutzen?",
            "a": "Ja. In den Einstellungen lassen sich OpenAI-kompatible Whisper-Server und der whisper.cpp-Server eintragen."
          },
          {
            "q": "Kann es vorhandene Audiodateien transkribieren?",
            "a": "Die Website führt Dateitranskription als Funktion auf, mit eigener Anleitungsseite."
          },
          {
            "q": "Funktioniert es nach dem Ruhezustand?",
            "a": "Laut Projekt stellen Versionen ab 0.10.1 Spracherkennung und Kürzel nach dem Aufwachen wieder her."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Vocalinux ist eine solide Wahl für Linux-Nutzer, die ein grafisches, kostenloses Diktierwerkzeug mit mehreren lokalen Engines suchen. Aktualisieren Sie auf 0.19.0 oder neuer, wählen Sie das passende Paket (die Distributionspakete rechnen nur auf der CPU) und prüfen Sie bei früheren Installationen den Cache-Ordner."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Seite](https://vocalinux.com)",
          "[Datenschutzseite](https://vocalinux.com/privacy)",
          "[GitHub-README](https://github.com/VocaHQ/vocalinux)",
          "[Release 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[Installationsanleitung](https://vocalinux.com/install/)",
          "[Anleitung zur Fehlerbehebung](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[hyprwhspr-Rezension](/de/power-local-llm/hyprwhspr-review)",
          "[Handy-Rezension](/de/power-local-llm/handy-review)",
          "[OpenWhispr-Rezension](/de/power-local-llm/openwhispr-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Vocalinux Review : dictée locale sous X11 et Wayland",
    "seoTitle": "Vocalinux Review : dictée locale sous X11 et Wayland",
    "intro": "Vocalinux est une application de dictée gratuite pour Linux, sous licence AGPL-3.0, qui écrit dans la fenêtre active sous X11 ou Wayland. Cet article repose sur le site du projet, sa page de confidentialité, le README GitHub et les notes de version.",
    "metaDescription": "Vocalinux est une dictée Linux libre sous AGPL : maintenez une touche, parlez, le texte arrive dans la fenêtre active, sur X11 ou Wayland, en local.",
    "twitterDescription": "Vocalinux est une dictée Linux libre sous AGPL : maintenez une touche, parlez, le texte arrive dans la fenêtre active, sur X11 ou Wayland, en local.",
    "audience": "Les utilisateurs de Linux qui veulent dicter hors ligne et choisir un paquet en connaissant l’historique de confidentialité.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux avis",
    "targetKeywords": [
      "vocalinux avis",
      "vocalinux télémétrie",
      "saisie vocale linux",
      "vocalinux flatpak",
      "dictée hors ligne ubuntu"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**Vocalinux transforme la parole en texte dans la fenêtre Linux active, sous X11 comme Wayland, avec des moteurs qui tournent sur votre PC.** **Installez la version 0.19.0 ou plus récente : selon ses notes, elle désactive un envoi de rapports par défaut d’une bibliothèque incluse, actif dans les versions précédentes.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que fait Vocalinux ?",
        "answer": "Maintenez Alt droit, parlez, relâchez : le texte apparaît au curseur. Des moteurs comme whisper.cpp, VOSK et Parakeet tournent sur votre PC après le téléchargement du modèle ; un serveur distant seulement si vous en configurez un.",
        "bullets": [
          "Écrit dans la fenêtre active sous X11 et Wayland.",
          "Plusieurs moteurs locaux, whisper.cpp par défaut.",
          "Gratuit sous AGPL-3.0, sans compte."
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
        "label": "Qu’est-ce que Vocalinux ?",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Vocalinux",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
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
        "label": "À qui s’adresse l’application",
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
        "label": "Pour aller plus loin",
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
            "text": "Vocalinux est une application de dictée pour Linux qui reconnaît la parole localement et insère le texte dans la fenêtre active."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez la touche Alt droite, parlez, relâchez, et les mots apparaissent à l’emplacement du curseur."
          }
        ],
        "items": [
          "Maintenance : la version 0.19.0 est sortie le 3 décembre 2026 et du code a été fusionné le 20 décembre 2026.",
          "Prix et licence : gratuite sous AGPL-3.0, sans compte.",
          "Plateforme : Linux uniquement, sous X11 et Wayland.",
          "Moteurs : whisper.cpp par défaut, plus Whisper, Faster Whisper, VOSK, Parakeet ou un serveur distant."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site officiel, le README et les notes de version, consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté Vocalinux ni analysé son trafic réseau."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Anciennes installations.** Les notes de la 0.19.0 signalent le dossier `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, susceptible de contenir un identifiant d’appareil ; d’autres programmes utilisant onnxruntime le partagent.",
          "**Paquets différents.** Les .deb et .rpm utilisent whisper.cpp sur CPU et ne se mettent pas à jour seuls.",
          "**Snap en retard.** D’après le README, le canal edge du magasin en est encore à la version 0.16.2.",
          "**Systèmes requis.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch ou openSUSE Tumbleweed avec Python 3.11+. Le site indique Fedora 39+ : fiez-vous d’abord au README.",
          "**AppImage.** Elle exige encore sur le système des outils de saisie comme xdotool ou wtype."
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "Qu’est-ce que Vocalinux ?",
        "content": [
          "**Vocalinux est une application de saisie vocale pour Linux, maintenue par Jatin K Malik au sein du projet VocaHQ.** VocaHQ publie des applications distinctes pour macOS, Windows et mobiles.",
          "Elle propose l’appui maintenu ou la bascule, des commandes vocales en anglais comme « new line », un dictionnaire personnel, la transcription de fichiers audio, une fenêtre de réglages et un script facultatif qui retravaille chaque résultat.",
          "Le moteur whisper.cpp par défaut peut exploiter en Vulkan les cartes AMD, Intel et NVIDIA ; le projet présente VOSK comme l’option légère pour les machines anciennes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Le plus simple : un paquet de la page des versions ou le script d’installation interactif.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Page des versions",
            "Comment l’obtenir": "[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 et aarch64"
          },
          {
            "Option": "Script d’installation",
            "Comment l’obtenir": "Téléchargé avec curl, puis `bash /tmp/vl.sh --interactive`"
          },
          {
            "Option": "Arch Linux",
            "Comment l’obtenir": "`yay -S vocalinux`"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit, AGPL-3.0"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "L’installateur télécharge un modèle par défaut d’environ 74 Mo. Le Flatpak vient du dépôt du projet et non de Flathub. Les versions nightly sont décrites comme non testées."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Vocalinux",
        "content": [
          "**L’ordre suit l’installateur du README.**"
        ],
        "numberedItems": [
          "Téléchargez le script : `curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`.",
          "Lisez-le, puis lancez `bash /tmp/vl.sh --interactive`.",
          "Laissez-le télécharger le modèle par défaut, environ 74 Mo pour whisper.cpp tiny.",
          "Lancez `vocalinux` depuis le menu ou le terminal.",
          "Maintenez Alt droit, parlez, relâchez ; le raccourci se change dans les réglages."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Système :** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch ou openSUSE Tumbleweed, avec Python 3.11 ou plus.",
          "**Périphériques :** un micro ; le GPU est facultatif et utilisé via Vulkan.",
          "**Machines anciennes :** VOSK est le moteur léger du projet."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Moteur",
          "Selon le projet"
        ],
        "rows": [
          {
            "Moteur": "whisper.cpp",
            "Selon le projet": "Par défaut ; GPU Vulkan AMD, Intel et NVIDIA"
          },
          {
            "Moteur": "Whisper (OpenAI)",
            "Selon le projet": "Voie PyTorch pour NVIDIA"
          },
          {
            "Moteur": "Faster Whisper",
            "Selon le projet": "Adapté au CPU"
          },
          {
            "Moteur": "VOSK",
            "Selon le projet": "Peu de mémoire"
          },
          {
            "Moteur": "Parakeet",
            "Selon le projet": "CPU ; 25 langues européennes"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Dicter dans toute application :** e-mail, éditeur ou messagerie, là où se trouve le curseur.",
          "**Commandes vocales :** dites « new line », « comma » ou « delete that ».",
          "**Retravailler le résultat :** indiquez votre script dans le réglage de post-traitement."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Aucun texte sous X11.** Le guide de dépannage conseille d’installer `xdotool`.",
          "**Commande `vocalinux` introuvable.** Ajoutez `~/.local/bin` au PATH.",
          "**Micro bloqué.** Choisissez un autre périphérique dans Settings → Audio et testez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La page de confidentialité indique que les moteurs locaux traitent l’audio sur votre machine et que l’application installée n’envoie aucune télémétrie d’usage.** L’audio est supprimé après traitement.",
          "Le réseau sert aux téléchargements de modèles et de l’application, ainsi qu’à un serveur Remote API si vous en configurez un ; votre audio part alors vers lui.",
          "Le site web lui-même charge Google Analytics, selon la même page. Cela concerne les visiteurs du site, pas l’application."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’application",
        "items": [
          "**Utilisateurs d’Ubuntu, Fedora, Debian ou Arch** qui veulent une fenêtre de réglages et une icône système.",
          "**Propriétaires de matériel ancien** pouvant se contenter de VOSK ou d’un très petit modèle Whisper.",
          "**Pas pour Windows ni macOS** : l’application cible Linux."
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
            "Application": "[hyprwhspr](/fr/power-local-llm/hyprwhspr-review)",
            "Plateformes": "Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Service scriptable avec intégration à la barre"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Une application pour Mac, Windows et Linux"
          },
          {
            "Application": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "Plateformes": "Mac, Windows, Linux, iOS",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Ajoute les réunions et des offres cloud"
          }
        ],
        "note": "Vérifiez les plateformes et les prix actuels sur chaque page de projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Les anciennes versions de Vocalinux envoyaient-elles des données ?",
            "a": "D’après les notes de la 0.19.0, la bibliothèque onnxruntime transmettait par défaut des informations à Microsoft lorsqu’elle était installée ; la 0.19.0 la désactive. Selon les notes, cela envoyait le système d’exploitation, le modèle de CPU, la RAM et un identifiant d’appareil à un serveur Microsoft, même avec la détection vocale (VAD) désactivée."
          },
          {
            "q": "Vocalinux peut-il utiliser un serveur vocal sur mon réseau ?",
            "a": "Oui. Les réglages acceptent les serveurs Whisper compatibles OpenAI et le serveur whisper.cpp."
          },
          {
            "q": "Peut-il transcrire un fichier audio existant ?",
            "a": "Le site présente la transcription de fichiers comme une fonction, avec une page dédiée."
          },
          {
            "q": "Fonctionne-t-il après la veille ?",
            "a": "Le projet affirme que depuis la 0.10.1 la reconnaissance et les raccourcis reprennent après la veille."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Vocalinux convient aux utilisateurs de Linux qui cherchent une dictée gratuite et graphique avec plusieurs moteurs locaux. Passez à la 0.19.0 ou plus, choisissez le paquet adapté (ceux des distributions calculent uniquement sur CPU) et vérifiez le dossier de cache si vous aviez une version antérieure."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://vocalinux.com)",
          "[Page de confidentialité](https://vocalinux.com/privacy)",
          "[README GitHub](https://github.com/VocaHQ/vocalinux)",
          "[Version 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[Guide d’installation](https://vocalinux.com/install/)",
          "[Guide de dépannage](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Fiche hyprwhspr](/fr/power-local-llm/hyprwhspr-review)",
          "[Fiche Handy](/fr/power-local-llm/handy-review)",
          "[Fiche OpenWhispr](/fr/power-local-llm/openwhispr-review)",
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Vocalinux Review: dictado local en X11 y Wayland",
    "seoTitle": "Vocalinux Review: dictado local en X11 y Wayland",
    "intro": "Vocalinux es una aplicación de dictado gratuita para Linux, con licencia AGPL-3.0, que escribe en la ventana activa en X11 o Wayland. Este análisis se basa en la web del proyecto, su página de privacidad, el README de GitHub y las notas de versión.",
    "metaDescription": "Vocalinux es un dictado libre para Linux con licencia AGPL: mantén una tecla, habla y el texto aparece en la ventana activa, en X11 o Wayland.",
    "twitterDescription": "Vocalinux es un dictado libre para Linux con licencia AGPL: mantén una tecla, habla y el texto aparece en la ventana activa, en X11 o Wayland.",
    "audience": "Usuarios de Linux que quieren dictar sin conexión y elegir paquete conociendo antes el historial de privacidad.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux reseña",
    "targetKeywords": [
      "vocalinux reseña",
      "vocalinux telemetría",
      "escritura por voz linux",
      "vocalinux flatpak",
      "dictado sin conexión ubuntu"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**Vocalinux convierte la voz en texto en la ventana de Linux que tenga el foco, en X11 y Wayland, con motores que se ejecutan en tu PC.** **Instala la versión 0.19.0 o posterior: según sus notas, desactiva un envío de informes por defecto de una biblioteca incluida que las versiones anteriores dejaban activo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué hace Vocalinux?",
        "answer": "Mantén Alt derecho, habla y suelta: el texto aparece donde está el cursor. Motores como whisper.cpp, VOSK y Parakeet corren en tu PC tras descargar el modelo; un servidor remoto solo si lo configuras.",
        "bullets": [
          "Escribe en la ventana activa en X11 y Wayland.",
          "Varios motores locales, whisper.cpp por defecto.",
          "Gratis con licencia AGPL-3.0, sin cuenta."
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
        "label": "¿Qué es Vocalinux?",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Vocalinux",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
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
            "text": "Vocalinux es una aplicación de dictado para Linux que reconoce la voz localmente e inserta el texto en la ventana activa."
          },
          {
            "type": "plain-terms",
            "text": "Mantiene Alt derecha, habla, suelta, y las palabras aparecen donde está el cursor."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.19.0 salió el 3 de diciembre de 2026 y se fusionó código el 20 de diciembre de 2026.",
          "Precio y licencia: gratis con AGPL-3.0 y sin cuenta.",
          "Plataforma: solo Linux, en X11 y Wayland.",
          "Motores: whisper.cpp por defecto, además de Whisper, Faster Whisper, VOSK, Parakeet o un servidor remoto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio oficial, el README y las notas de versión, consultados el 25 de diciembre de 2026. PromptQuorum no ejecutó Vocalinux ni analizó su tráfico."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Instalaciones antiguas.** Las notas de la 0.19.0 mencionan la carpeta `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, que puede guardar un identificador del dispositivo; otros programas con onnxruntime la comparten.",
          "**Los paquetes difieren.** Los .deb y .rpm usan whisper.cpp en CPU y no se actualizan solos.",
          "**Snap va por detrás.** Según el README, el canal edge de la tienda sigue en la versión 0.16.2.",
          "**Sistemas mínimos.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch u openSUSE Tumbleweed con Python 3.11+. La web dice Fedora 39+; guíese primero por el README.",
          "**AppImage.** Aún necesita en el sistema herramientas de entrada como xdotool o wtype."
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "¿Qué es Vocalinux?",
        "content": [
          "**Vocalinux es una aplicación de escritura por voz para Linux, mantenida por Jatin K Malik dentro del proyecto VocaHQ.** VocaHQ publica aplicaciones separadas para macOS, Windows y móviles.",
          "Ofrece pulsar para hablar o alternar, órdenes en inglés como «new line», diccionario propio, transcripción de archivos de audio, una ventana de ajustes y un script opcional que modifica cada resultado.",
          "El motor whisper.cpp por defecto puede usar mediante Vulkan tarjetas AMD, Intel y NVIDIA; el proyecto presenta VOSK como la opción ligera para equipos antiguos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Lo más sencillo es un paquete de la página de versiones o el script de instalación interactivo.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Página de versiones",
            "Cómo obtenerlo": "[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 y aarch64"
          },
          {
            "Opción": "Script de instalación",
            "Cómo obtenerlo": "Descarga con curl y luego `bash /tmp/vl.sh --interactive`"
          },
          {
            "Opción": "Arch Linux",
            "Cómo obtenerlo": "`yay -S vocalinux`"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis, AGPL-3.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "El instalador descarga un modelo predeterminado de unos 74 MB. El Flatpak viene del repositorio propio del proyecto, no de Flathub. Las compilaciones nightly se describen como no probadas."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Vocalinux",
        "content": [
          "**El orden sigue el instalador del README.**"
        ],
        "numberedItems": [
          "Descarga el script: `curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`.",
          "Léelo y ejecuta `bash /tmp/vl.sh --interactive`.",
          "Deja que baje el modelo por defecto, unos 74 MB para whisper.cpp tiny.",
          "Abre `vocalinux` desde el menú o la terminal.",
          "Mantén Alt derecho, habla y suelta; el atajo se cambia en los ajustes."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Sistema:** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch u openSUSE Tumbleweed, con Python 3.11 o posterior.",
          "**Dispositivos:** un micrófono; la GPU es opcional y se usa con Vulkan.",
          "**Equipos antiguos:** VOSK es el motor ligero del proyecto."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Motor",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Motor": "whisper.cpp",
            "Según el proyecto": "Por defecto; GPU Vulkan AMD, Intel y NVIDIA"
          },
          {
            "Motor": "Whisper (OpenAI)",
            "Según el proyecto": "Ruta PyTorch para NVIDIA"
          },
          {
            "Motor": "Faster Whisper",
            "Según el proyecto": "Apto para CPU"
          },
          {
            "Motor": "VOSK",
            "Según el proyecto": "Poca memoria"
          },
          {
            "Motor": "Parakeet",
            "Según el proyecto": "CPU; 25 idiomas europeos"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Dictar en cualquier app:** correo, editor o chat, donde esté el cursor.",
          "**Órdenes de voz:** di «new line», «comma» o «delete that».",
          "**Retocar cada resultado:** indica tu script en el ajuste de posprocesado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**No aparece texto en X11.** La guía de problemas indica instalar `xdotool`.",
          "**No se encuentra `vocalinux`.** Añade `~/.local/bin` al PATH.",
          "**Micrófono atascado.** Elige otra entrada en Settings → Audio y pruébala."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La página de privacidad dice que los motores locales procesan el audio en su equipo y que la aplicación instalada no envía telemetría de uso.** El audio se descarta tras procesarlo.",
          "La red se usa para descargar modelos y la aplicación, y para un servidor Remote API si configura uno; entonces su audio va a ese equipo.",
          "La propia web carga Google Analytics, según la misma página. Eso afecta a quienes visitan el sitio, no a la aplicación."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Ubuntu, Fedora, Debian o Arch** que quieren una ventana de ajustes e icono en la bandeja.",
          "**Quienes tienen hardware antiguo** y pueden usar VOSK o un Whisper diminuto.",
          "**No para Windows ni macOS**: la aplicación es para Linux."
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
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Servicio programable integrado en la barra"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Una sola app para Mac, Windows y Linux"
          },
          {
            "App": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Plataformas": "Mac, Windows, Linux, iOS",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Añade reuniones y planes en la nube"
          }
        ],
        "note": "Consulta las plataformas y precios actuales en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Las versiones antiguas de Vocalinux enviaban datos?",
            "a": "Según las notas de la 0.19.0, la biblioteca onnxruntime informaba a Microsoft por defecto cuando estaba instalada, y la 0.19.0 lo desactiva. Según las notas, así se enviaban el sistema operativo, el modelo de CPU, la RAM y un ID de dispositivo a un servidor de Microsoft, incluso con la detección de voz (VAD) desactivada."
          },
          {
            "q": "¿Puede usar un servidor de voz de mi propia red?",
            "a": "Sí. Los ajustes admiten servidores Whisper compatibles con OpenAI y el servidor whisper.cpp."
          },
          {
            "q": "¿Transcribe archivos de audio existentes?",
            "a": "La web incluye la transcripción de archivos como función, con su propia guía."
          },
          {
            "q": "¿Funciona tras suspender el equipo?",
            "a": "El proyecto afirma que desde la 0.10.1 recupera el reconocimiento y los atajos al reanudar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Vocalinux es una opción razonable para usuarios de Linux que quieren un dictado gratuito y gráfico con varios motores locales. Actualice a 0.19.0 o posterior, elija el paquete adecuado (los de la distribución solo usan la CPU) y revise la carpeta de caché si tuvo una versión anterior."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio oficial](https://vocalinux.com)",
          "[Página de privacidad](https://vocalinux.com/privacy)",
          "[README de GitHub](https://github.com/VocaHQ/vocalinux)",
          "[Versión 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[Guía de instalación](https://vocalinux.com/install/)",
          "[Guía de solución de problemas](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de hyprwhspr](/es/power-local-llm/hyprwhspr-review)",
          "[Reseña de Handy](/es/power-local-llm/handy-review)",
          "[Reseña de OpenWhispr](/es/power-local-llm/openwhispr-review)",
          "[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "Vocalinux Review: ditado local no Linux X11 e Wayland",
    "seoTitle": "Vocalinux Review: ditado local no Linux X11 e Wayland",
    "intro": "Vocalinux é um aplicativo de ditado gratuito para Linux, com licença AGPL-3.0, que digita na janela em foco no X11 ou Wayland. Esta análise se baseia no site do projeto, na página de privacidade, no README do GitHub e nas notas de versão.",
    "metaDescription": "Vocalinux é um ditado livre para Linux sob AGPL: segure uma tecla, fale e o texto cai na janela ativa, no X11 ou Wayland, com motores locais.",
    "twitterDescription": "Vocalinux é um ditado livre para Linux sob AGPL: segure uma tecla, fale e o texto cai na janela ativa, no X11 ou Wayland, com motores locais.",
    "audience": "Usuários de Linux que querem ditar sem internet e escolher o pacote conhecendo antes o histórico de privacidade.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux análise",
    "targetKeywords": [
      "vocalinux análise",
      "vocalinux telemetria",
      "digitação por voz linux",
      "vocalinux flatpak",
      "ditado offline ubuntu"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**O Vocalinux transforma fala em texto na janela do Linux que estiver em foco, no X11 e no Wayland, com motores que rodam no seu PC.** **Instale a versão 0.19.0 ou mais nova: segundo as notas, ela desliga um envio de relatórios ativado por padrão em uma biblioteca incluída nas versões anteriores.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o Vocalinux faz?",
        "answer": "Segure o Alt direito, fale e solte: o texto aparece onde está o cursor. Motores como whisper.cpp, VOSK e Parakeet rodam no seu PC depois de baixar o modelo; um servidor remoto só se você configurar.",
        "bullets": [
          "Digita na janela ativa no X11 e Wayland.",
          "Vários motores locais, whisper.cpp por padrão.",
          "Grátis sob AGPL-3.0, sem conta."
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
        "label": "O que é o Vocalinux?",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Vocalinux",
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
            "text": "Vocalinux é um aplicativo de ditado para Linux que reconhece a fala localmente e insere o texto na janela em foco."
          },
          {
            "type": "plain-terms",
            "text": "Você segura o Alt direito, fala, solta, e as palavras aparecem onde está o cursor."
          }
        ],
        "items": [
          "Manutenção: a versão 0.19.0 saiu em 3 de dezembro de 2026 e houve código incorporado em 20 de dezembro de 2026.",
          "Preço e licença: gratuito sob AGPL-3.0, sem conta.",
          "Plataforma: somente Linux, em X11 e Wayland.",
          "Motores: whisper.cpp por padrão, além de Whisper, Faster Whisper, VOSK, Parakeet ou um servidor remoto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site oficial, no README e nas notas de versão, verificados em 25 de dezembro de 2026. O PromptQuorum não executou o Vocalinux nem analisou o tráfego de rede."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Instalações antigas.** As notas da 0.19.0 citam a pasta `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, que pode conter um ID do dispositivo; outros programas com onnxruntime a compartilham.",
          "**Os pacotes diferem.** Os .deb e .rpm usam whisper.cpp na CPU e não se atualizam sozinhos.",
          "**Snap atrasado.** Segundo o README, o canal edge da loja ainda está na versão 0.16.2.",
          "**Sistemas mínimos.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch ou openSUSE Tumbleweed com Python 3.11+. O site diz Fedora 39+; siga primeiro o README.",
          "**AppImage.** Ainda precisa no sistema de ferramentas de entrada como xdotool ou wtype."
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "O que é o Vocalinux?",
        "content": [
          "**Vocalinux é um aplicativo de digitação por voz para Linux, mantido por Jatin K Malik dentro do projeto VocaHQ.** O VocaHQ publica aplicativos separados para macOS, Windows e celulares.",
          "Tem modo segurar para falar ou alternar, comandos em inglês como \"new line\", dicionário próprio, transcrição de arquivos de áudio, janela de ajustes e um script opcional que altera cada resultado.",
          "O motor padrão whisper.cpp pode usar placas AMD, Intel e NVIDIA via Vulkan; o projeto apresenta o VOSK como a opção leve para máquinas antigas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O mais fácil é um pacote da página de versões ou o script de instalação interativo.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Página de versões",
            "Como obter": "[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64 e aarch64"
          },
          {
            "Opção": "Script de instalação",
            "Como obter": "Baixe com curl e rode `bash /tmp/vl.sh --interactive`"
          },
          {
            "Opção": "Arch Linux",
            "Como obter": "`yay -S vocalinux`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito, AGPL-3.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "O instalador baixa um modelo padrão de cerca de 74 MB. O Flatpak vem do repositório do próprio projeto, não do Flathub. As versões nightly são descritas como não testadas."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Vocalinux",
        "content": [
          "**A ordem segue o instalador do README.**"
        ],
        "numberedItems": [
          "Baixe o script: `curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`.",
          "Leia-o e rode `bash /tmp/vl.sh --interactive`.",
          "Deixe baixar o modelo padrão, cerca de 74 MB no whisper.cpp tiny.",
          "Abra `vocalinux` pelo menu ou terminal.",
          "Segure o Alt direito, fale e solte; o atalho muda nas configurações."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Sistema:** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch ou openSUSE Tumbleweed, com Python 3.11 ou superior.",
          "**Dispositivos:** um microfone; a GPU é opcional e usada via Vulkan.",
          "**Máquinas antigas:** o VOSK é o motor leve do projeto."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Motor",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Motor": "whisper.cpp",
            "Segundo o projeto": "Padrão; GPU Vulkan AMD, Intel e NVIDIA"
          },
          {
            "Motor": "Whisper (OpenAI)",
            "Segundo o projeto": "Caminho PyTorch para NVIDIA"
          },
          {
            "Motor": "Faster Whisper",
            "Segundo o projeto": "Amigável à CPU"
          },
          {
            "Motor": "VOSK",
            "Segundo o projeto": "Pouca memória"
          },
          {
            "Motor": "Parakeet",
            "Segundo o projeto": "CPU; 25 idiomas europeus"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ditar em qualquer app:** e-mail, editor ou chat, onde estiver o cursor.",
          "**Comandos de voz:** diga “new line”, “comma” ou “delete that”.",
          "**Ajustar cada resultado:** aponte seu script na opção de pós-processamento."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Nada aparece no X11.** O guia de problemas manda instalar o `xdotool`.",
          "**Comando `vocalinux` não encontrado.** Adicione `~/.local/bin` ao PATH.",
          "**Microfone travado.** Escolha outra entrada em Settings → Audio e teste."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A página de privacidade diz que os motores locais processam o áudio no seu computador e que o aplicativo instalado não envia telemetria de uso.** O áudio é descartado após o processamento.",
          "A rede é usada para baixar modelos e o aplicativo, e para um servidor Remote API se você configurar um; nesse caso o áudio vai para ele.",
          "O próprio site carrega o Google Analytics, segundo a mesma página. Isso afeta quem visita o site, não o aplicativo."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Ubuntu, Fedora, Debian ou Arch** que querem janela de ajustes e ícone na bandeja.",
          "**Quem tem hardware antigo** e pode usar o VOSK ou um Whisper minúsculo.",
          "**Não serve para Windows ou macOS**: o aplicativo é para Linux."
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
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Serviço programável integrado à barra"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Um só app para Mac, Windows e Linux"
          },
          {
            "App": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Plataformas": "Mac, Windows, Linux, iOS",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Inclui reuniões e planos na nuvem"
          }
        ],
        "note": "Confira plataformas e preços atuais na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "As versões antigas do Vocalinux enviavam dados?",
            "a": "Segundo as notas da 0.19.0, a biblioteca onnxruntime informava à Microsoft por padrão quando estava instalada, e a 0.19.0 desliga isso. Segundo as notas, isso enviava o sistema operacional, o modelo de CPU, a RAM e um ID do dispositivo a um servidor da Microsoft, mesmo com a detecção de voz (VAD) desligada."
          },
          {
            "q": "Dá para usar um servidor de voz na minha própria rede?",
            "a": "Sim. Os ajustes aceitam servidores Whisper compatíveis com a OpenAI e o servidor whisper.cpp."
          },
          {
            "q": "Ele transcreve arquivos de áudio prontos?",
            "a": "O site lista a transcrição de arquivos como recurso, com guia próprio."
          },
          {
            "q": "Funciona depois da suspensão?",
            "a": "O projeto afirma que desde a 0.10.1 o reconhecimento e os atalhos voltam após suspender."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vocalinux é uma escolha razoável para usuários de Linux que querem um ditado gratuito e gráfico com vários motores locais. Atualize para a 0.19.0 ou mais nova, escolha o pacote certo (os das distribuições usam só a CPU) e verifique a pasta de cache se teve uma versão anterior."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://vocalinux.com)",
          "[Página de privacidade](https://vocalinux.com/privacy)",
          "[README no GitHub](https://github.com/VocaHQ/vocalinux)",
          "[Versão 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[Guia de instalação](https://vocalinux.com/install/)",
          "[Guia de solução de problemas](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do hyprwhspr](/pt/power-local-llm/hyprwhspr-review)",
          "[Análise do Handy](/pt/power-local-llm/handy-review)",
          "[Análise do OpenWhispr](/pt/power-local-llm/openwhispr-review)",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "Vocalinuxレビュー：Linuxのローカル音声入力",
    "seoTitle": "Vocalinuxレビュー：Linuxのローカル音声入力",
    "intro": "VocalinuxはAGPL-3.0の無料Linux向け音声入力アプリで、X11やWaylandのアクティブなウィンドウに文字を入力します。本レビューは公式サイト、プライバシーページ、GitHubのREADME、リリースノートに基づきます。",
    "metaDescription": "VocalinuxはAGPLの無料Linux音声入力アプリです。キーを押して話すと、X11でもWaylandでもアクティブなウィンドウに文字が入力され、認識はローカルで動きます。",
    "twitterDescription": "VocalinuxはAGPLの無料Linux音声入力アプリです。キーを押して話すと、X11でもWaylandでもアクティブなウィンドウに文字が入力され、認識はローカルで動きます。",
    "audience": "オフラインで音声入力を使いたく、パッケージ選びの前にプライバシー面の経緯を知りたいLinuxユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux レビュー",
    "targetKeywords": [
      "vocalinux レビュー",
      "vocalinux テレメトリ",
      "linux 音声入力",
      "vocalinux flatpak",
      "ubuntu オフライン 音声入力"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**Vocalinuxは、X11とWaylandで、フォーカスのあるLinuxのウィンドウに音声を文字入力します。認識エンジンは自分のPCで動きます。** **0.19.0以降を入れてください。リリースノートによると、以前の版で有効だった同梱ライブラリの既定の送信機能が停止されます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Vocalinuxは何ができますか？",
        "answer": "右Altを押しながら話して離すと、カーソル位置に文字が入ります。モデル取得後はwhisper.cpp、VOSK、Parakeetなどが自分のPCで動き、リモートサーバーは設定した場合のみ使います。",
        "bullets": [
          "X11とWaylandのアクティブなウィンドウに入力します。",
          "複数のローカルエンジン。標準はwhisper.cppです。",
          "AGPL-3.0で無料、アカウント不要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Vocalinuxとは",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Vocalinuxのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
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
            "text": "Vocalinuxは音声認識を端末内で行い、アクティブなウィンドウに文字を挿入するLinux向けのアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "右Altキーを押したまま話して離すと、カーソルの位置に言葉が入ります。"
          }
        ],
        "items": [
          "保守状況：0.19.0は2026年12月3日公開、12月20日にコードがマージされています。",
          "価格とライセンス：AGPL-3.0で無料、アカウント不要。",
          "対応環境：Linuxのみ。X11とWayland。",
          "エンジン：既定はwhisper.cpp。ほかにWhisper、Faster Whisper、VOSK、Parakeet、リモートサーバー。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、README、リリースノートを2026年12月25日に確認した内容です。実行も通信の解析もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**以前に入れた人。** 0.19.0の説明には、端末IDが残る可能性のある `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` が挙げられています。他のonnxruntime利用アプリと共有の場所です。",
          "**パッケージの違い。** .debと.rpmはCPU版のwhisper.cppで、自動更新はありません。",
          "**Snapは遅れています。** READMEによると、ストアのedgeチャンネルはまだ0.16.2です。",
          "**対応ディストリ。** Ubuntu 24.04以降、Debian 12以降、Fedora 42以降、Arch、openSUSE Tumbleweedで、Python 3.11以上。公式サイトはFedora 39以降としているため、READMEを優先してください。",
          "**AppImage。** xdotoolやwtypeなどの入力ツールが別途必要です。"
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "Vocalinuxとは",
        "content": [
          "**VocalinuxはJatin K Malik氏がVocaHQプロジェクトで保守する、Linux向けの音声入力アプリです。** VocaHQはmacOS、Windows、スマホ向けに別アプリを公開しています。",
          "押している間だけ録音するか切り替え式、英語の音声コマンド（\"new line\"など）、独自辞書、音声ファイルの文字起こし、設定画面、結果を加工する任意のスクリプトがあります。",
          "既定のwhisper.cppはVulkan経由でAMD、Intel、NVIDIAのGPUを使えます。古い端末向けの軽量な選択肢としてVOSKが案内されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**リリースページのパッケージか、対話式インストールスクリプトが手軽です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "リリースページ",
            "入手方法": "[AppImage、.deb、.rpm、Flatpak、Snap](https://github.com/VocaHQ/vocalinux/releases)（x86_64・aarch64）"
          },
          {
            "項目": "インストールスクリプト",
            "入手方法": "curlで取得し `bash /tmp/vl.sh --interactive`"
          },
          {
            "項目": "Arch Linux",
            "入手方法": "`yay -S vocalinux`"
          },
          {
            "項目": "価格",
            "入手方法": "無料、AGPL-3.0"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "インストーラーは約74MBの既定モデルを取得します。FlatpakはFlathubではなくプロジェクト独自の配布元です。ナイトリー版は未テストとされています。"
      },
      "setup": {
        "id": "setup",
        "title": "Vocalinuxのセットアップ手順",
        "content": [
          "**READMEのインストーラーに沿った順番です。**"
        ],
        "numberedItems": [
          "インストールスクリプトを取得します：`curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`。",
          "内容を確認してから`bash /tmp/vl.sh --interactive`を実行します。",
          "標準モデル（whisper.cpp tinyで約74 MB）のダウンロードを待ちます。",
          "アプリメニューか端末で`vocalinux`を起動します。",
          "右Altを押しながら話して離します。ショートカットは設定で変更できます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**OS：** Ubuntu 24.04以降、Debian 12以降、Fedora 42以降、Arch、openSUSE TumbleweedとPython 3.11以降。",
          "**機器：** マイク。GPUは任意で、Vulkan経由で使います。",
          "**古いPC：** VOSKが軽量エンジンとされています。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "エンジン",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "エンジン": "whisper.cpp",
            "プロジェクトの説明": "標準。AMD・Intel・NVIDIAのVulkan GPU"
          },
          {
            "エンジン": "Whisper（OpenAI）",
            "プロジェクトの説明": "NVIDIA向けPyTorch経路"
          },
          {
            "エンジン": "Faster Whisper",
            "プロジェクトの説明": "CPU向き"
          },
          {
            "エンジン": "VOSK",
            "プロジェクトの説明": "少ないメモリ"
          },
          {
            "エンジン": "Parakeet",
            "プロジェクトの説明": "CPU。欧州25言語"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**どのアプリにも音声入力：** メール、エディタ、チャットのカーソル位置へ。",
          "**音声コマンド：** 「new line」「comma」「delete that」と言います。",
          "**結果の加工：** 後処理の設定に自作スクリプトを指定します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**X11で文字が入らない。** 手順書では`xdotool`の導入が案内されています。",
          "**`vocalinux`が見つからない。** `~/.local/bin`をPATHに追加します。",
          "**マイクが止まる。** Settings → Audioで別の入力機器を選びテストします。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーページは、ローカルエンジンは端末内で音声を処理し、インストールしたアプリは利用テレメトリを送らないとしています。** 音声は処理後に破棄されます。",
          "通信はモデルとアプリのダウンロード、そして設定した場合のRemote APIサーバーです。その場合、音声はそのホストに送られます。",
          "同ページによると、ウェブサイトはGoogle Analyticsを読み込みます。これはサイト訪問者の話で、アプリの話ではありません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Ubuntu、Fedora、Debian、Archの利用者**で、設定画面とトレイアイコンが欲しい人。",
          "**古いPCを使う人**で、VOSKや小さなWhisperモデルで足りる場合。",
          "**WindowsやmacOSには向きません。** Linux向けです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[hyprwhspr](/ja/power-local-llm/hyprwhspr-review)",
            "対応OS": "Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "バー連携とホットキーでスクリプト化できるサービス"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "Mac・Windows・Linuxを1つでカバー"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応OS": "Mac, Windows, Linux, iOS",
            "価格／ライセンス": "フリーミアム / MIT",
            "主な違い": "会議の文字起こしとクラウドプランを追加"
          }
        ],
        "note": "最新の対応環境と価格は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "古いVocalinuxはデータを送っていましたか。",
            "a": "0.19.0のリリースノートによると、onnxruntimeがインストールされている場合は既定でMicrosoftに報告しており、0.19.0で無効化されました。ノートによると、音声区間検出（VAD）がオフでも、OS名、CPUモデル、RAM、デバイスIDがMicrosoftのサーバーに送られていました。"
          },
          {
            "q": "自分のネットワーク内の音声サーバーを使えますか。",
            "a": "使えます。OpenAI互換のWhisperサーバーやwhisper.cppサーバーを設定できます。"
          },
          {
            "q": "既存の音声ファイルを文字起こしできますか。",
            "a": "公式サイトでは機能の一つとして案内され、専用の解説ページがあります。"
          },
          {
            "q": "スリープ復帰後も動きますか。",
            "a": "0.10.1以降は復帰後に認識とショートカットが回復すると案内されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Vocalinuxは、複数のローカルエンジンを選べるGUI付きの無料音声入力を探すLinuxユーザーに合います。0.19.0以降に更新し、用途に合うパッケージを選び（ディストリ用はCPUのみ）、以前の版を使っていたならキャッシュフォルダを確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://vocalinux.com)",
          "[プライバシーページ](https://vocalinux.com/privacy)",
          "[GitHubのREADME](https://github.com/VocaHQ/vocalinux)",
          "[リリース0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[インストール手順](https://vocalinux.com/install/)",
          "[トラブルシューティング](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[hyprwhsprレビュー](/ja/power-local-llm/hyprwhspr-review)",
          "[Handyレビュー](/ja/power-local-llm/handy-review)",
          "[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Vocalinux 评测：Linux 本地语音输入工具",
    "seoTitle": "Vocalinux 评测：Linux 本地语音输入工具",
    "intro": "Vocalinux 是采用 AGPL-3.0 许可证的免费 Linux 听写应用，可在 X11 或 Wayland 下向当前窗口输入文字。本文依据项目官网、隐私页面、GitHub README 和发布说明撰写。",
    "metaDescription": "Vocalinux 是 AGPL 许可的免费 Linux 语音输入应用：按住按键说话，文字就输入到当前窗口，支持 X11 和 Wayland，识别引擎在本机运行。本文介绍安装与常见问题。",
    "twitterDescription": "Vocalinux 是 AGPL 许可的免费 Linux 语音输入应用：按住按键说话，文字就输入到当前窗口，支持 X11 和 Wayland，识别引擎在本机运行。本文介绍安装与常见问题。",
    "audience": "想离线语音打字，并希望在选择安装包前了解隐私方面情况的 Linux 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux 评测",
    "targetKeywords": [
      "vocalinux 评测",
      "vocalinux 遥测",
      "linux 语音输入",
      "vocalinux flatpak",
      "ubuntu 离线听写"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**Vocalinux 可在 X11 和 Wayland 下把语音直接输入到当前聚焦的 Linux 窗口，识别引擎在你自己的电脑上运行。** **请安装 0.19.0 或更高版本：发布说明称它关闭了随附库默认开启的上报功能，旧版本中该功能处于开启状态。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Vocalinux 能做什么？",
        "answer": "按住右 Alt 说话，松开后文字出现在光标处。下载模型后，whisper.cpp、VOSK、Parakeet 等引擎在本机运行；只有在你设置后才使用远程服务器。",
        "bullets": [
          "在 X11 和 Wayland 下向当前窗口输入。",
          "提供多种本地引擎，默认是 whisper.cpp。",
          "AGPL-3.0 免费，无需账户。"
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
        "label": "Vocalinux 是什么？",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Vocalinux",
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
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "同类应用与替代方案",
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
            "text": "Vocalinux 是一款 Linux 听写应用，在本地识别语音并把文字插入当前窗口。"
          },
          {
            "type": "plain-terms",
            "text": "按住右 Alt 说话，松开后文字就出现在光标处。"
          }
        ],
        "items": [
          "维护状态：0.19.0 于2026年12月3日发布，12月20日仍有代码合并。",
          "价格与许可证：AGPL-3.0，免费，无需账号。",
          "平台：仅 Linux，支持 X11 和 Wayland。",
          "引擎：默认 whisper.cpp，另有 Whisper、Faster Whisper、VOSK、Parakeet 或远程服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容依据官网、README 和版本说明，核对日期 2026 年 12 月 25 日。我们没有运行 Vocalinux，也没有分析它的网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**旧版用户。** 0.19.0 说明提到目录 `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` 可能保存设备 ID，其他使用 onnxruntime 的程序也共用该目录。",
          "**安装包不同。** .deb 和 .rpm 包使用 CPU 版 whisper.cpp，不会自动更新。",
          "**Snap 版本滞后。** README 称商店的 edge 频道仍停在 0.16.2。",
          "**系统要求。** Ubuntu 24.04 以上、Debian 12 以上、Fedora 42 以上、Arch 或 openSUSE Tumbleweed，Python 3.11 以上。官网写的是 Fedora 39 以上，请以 README 为准。",
          "**AppImage。** 系统中仍需 xdotool 或 wtype 等文字输入工具。"
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "Vocalinux 是什么？",
        "content": [
          "**Vocalinux 是一款 Linux 语音输入应用，由 Jatin K Malik 在 VocaHQ 项目下维护。** VocaHQ 另有 macOS、Windows 和手机端的独立应用。",
          "提供按住说话或切换模式、\"new line\" 等英语语音指令、自定义词典、音频文件转写、设置窗口，以及可选的结果后处理脚本。",
          "默认的 whisper.cpp 引擎可通过 Vulkan 使用 AMD、Intel 和 NVIDIA 显卡；项目称 VOSK 是适合老机器的轻量选择。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**最省事的方式是从发布页下载安装包，或运行交互式安装脚本。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "发布页面",
            "获取方式": "[AppImage、.deb、.rpm、Flatpak、Snap](https://github.com/VocaHQ/vocalinux/releases)，x86_64 与 aarch64"
          },
          {
            "项目": "安装脚本",
            "获取方式": "用 curl 下载后运行 `bash /tmp/vl.sh --interactive`"
          },
          {
            "项目": "Arch Linux",
            "获取方式": "`yay -S vocalinux`"
          },
          {
            "项目": "价格",
            "获取方式": "免费，AGPL-3.0"
          },
          {
            "项目": "官网",
            "获取方式": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "安装程序会下载约 74 MB 的默认模型。Flatpak 来自项目自建的软件源，不在 Flathub 上。每日构建版本被标明未经测试。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Vocalinux",
        "content": [
          "**步骤顺序依据 README 的安装脚本。**"
        ],
        "numberedItems": [
          "下载安装脚本：`curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`。",
          "查看内容后运行 `bash /tmp/vl.sh --interactive`。",
          "等待下载默认模型，whisper.cpp tiny 约 74 MB。",
          "从应用菜单或终端启动 `vocalinux`。",
          "按住右 Alt 说话后松开；快捷键可在设置中修改。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**系统：** Ubuntu 24.04+、Debian 12+、Fedora 42+、Arch 或 openSUSE Tumbleweed，Python 3.11 或更高。",
          "**设备：** 麦克风；显卡可选，经 Vulkan 使用。",
          "**老旧电脑：** VOSK 是项目中占用较小的引擎。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "引擎",
          "项目说明"
        ],
        "rows": [
          {
            "引擎": "whisper.cpp",
            "项目说明": "默认；支持 AMD、Intel、NVIDIA 的 Vulkan 加速"
          },
          {
            "引擎": "Whisper（OpenAI）",
            "项目说明": "面向 NVIDIA 的 PyTorch 方案"
          },
          {
            "引擎": "Faster Whisper",
            "项目说明": "适合 CPU"
          },
          {
            "引擎": "VOSK",
            "项目说明": "内存占用低"
          },
          {
            "引擎": "Parakeet",
            "项目说明": "CPU；25 种欧洲语言"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**向任意应用听写：** 邮件、编辑器或聊天，光标在哪就输到哪。",
          "**语音命令：** 说“new line”“comma”或“delete that”。",
          "**加工结果：** 在后处理设置中指定自己的脚本。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**X11 下没有文字输出。** 排障指南建议安装 `xdotool`。",
          "**找不到 `vocalinux` 命令。** 把 `~/.local/bin` 加入 PATH。",
          "**麦克风停滞。** 在 Settings → Audio 换一个输入设备并测试。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**隐私页面称本地引擎在你的电脑上处理音频，安装后的应用不发送使用遥测。** 音频处理后即被丢弃。",
          "联网用于下载模型和应用，以及你配置的 Remote API 服务器；此时音频会发送到该主机。",
          "同一页面说明网站本身加载了 Google Analytics。这针对网站访问者，而非应用。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**Ubuntu、Fedora、Debian 或 Arch 用户**，需要图形设置窗口和托盘图标。",
          "**旧硬件用户**，用 VOSK 或很小的 Whisper 模型即可。",
          "**不适合 Windows 或 macOS 用户**，本应用面向 Linux。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类应用与替代方案",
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
            "价格／许可证": "免费 / MIT",
            "主要区别": "可脚本化的服务，支持状态栏集成"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "一个应用覆盖 Mac、Windows、Linux"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "Mac, Windows, Linux, iOS",
            "价格／许可证": "免费增值 / MIT",
            "主要区别": "另有会议转写和云端套餐"
          }
        ],
        "note": "请在各项目页面核实当前支持平台和价格。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "旧版 Vocalinux 会发送数据吗？",
            "a": "根据 0.19.0 版本说明，只要安装了 onnxruntime 库，它默认会向 Microsoft 上报数据，0.19.0 已将其关闭。说明指出，即使关闭了语音活动检测（VAD），操作系统名称、CPU 型号、内存和设备 ID 也会发送到 Microsoft 服务器。"
          },
          {
            "q": "能使用局域网里的语音服务器吗？",
            "a": "可以。设置中支持 OpenAI 兼容的 Whisper 服务器和 whisper.cpp 服务器接口。"
          },
          {
            "q": "能转写现成的音频文件吗？",
            "a": "官网把文件转写列为功能之一，并有单独的说明页。"
          },
          {
            "q": "休眠唤醒后还能用吗？",
            "a": "项目称 0.10.1 起会在唤醒后恢复识别和快捷键。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对想要免费、带图形界面并可选择多种本地引擎的 Linux 听写工具的用户，Vocalinux 是合理选择。请升级到 0.19.0 或更高版本，按需选择安装包（发行版软件包仅用 CPU），用过旧版的话检查缓存目录。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官方网站](https://vocalinux.com)",
          "[隐私页面](https://vocalinux.com/privacy)",
          "[GitHub README](https://github.com/VocaHQ/vocalinux)",
          "[0.19.0 版本说明](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[安装指南](https://vocalinux.com/install/)",
          "[故障排除指南](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[hyprwhspr 评测](/zh/power-local-llm/hyprwhspr-review)",
          "[Handy 评测](/zh/power-local-llm/handy-review)",
          "[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review)",
          "[本地 LLM 软件目录](/zh/directory)——本地 AI 工具完整清单。"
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
    "title": "مراجعة Vocalinux: إملاء محلي على X11 وWayland",
    "seoTitle": "مراجعة Vocalinux: إملاء محلي على X11 وWayland",
    "intro": "Vocalinux تطبيق إملاء صوتي مجاني لنظام Linux بترخيص AGPL-3.0 يكتب في النافذة النشطة على X11 أو Wayland. تستند هذه المراجعة إلى موقع المشروع وصفحة الخصوصية وملف README وملاحظات الإصدار.",
    "metaDescription": "Vocalinux تطبيق إملاء مجاني برخصة AGPL على Linux: اضغط مفتاحًا وتحدث فيُكتب النص في النافذة النشطة على X11 أو Wayland بمحركات محلية.",
    "twitterDescription": "Vocalinux تطبيق إملاء مجاني برخصة AGPL على Linux: اضغط مفتاحًا وتحدث فيُكتب النص في النافذة النشطة على X11 أو Wayland بمحركات محلية.",
    "audience": "مستخدمو Linux الذين يريدون الإملاء دون اتصال واختيار الحزمة بعد معرفة تاريخ الخصوصية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة vocalinux",
    "targetKeywords": [
      "مراجعة vocalinux",
      "قياس عن بُعد vocalinux",
      "إدخال صوتي linux",
      "vocalinux flatpak",
      "إملاء دون اتصال ubuntu"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**يحوّل Vocalinux الكلام إلى نص في نافذة Linux النشطة على X11 وWayland، بمحركات تعمل على حاسوبك.** **ثبّت الإصدار 0.19.0 أو أحدث: بحسب ملاحظات الإصدار فإنه يوقف إرسال تقارير مفعّلًا افتراضيًا في مكتبة مضمّنة كانت الإصدارات الأقدم تتركه مفعّلًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يفعل Vocalinux؟",
        "answer": "اضغط مفتاح Alt الأيمن وتحدث ثم أفلته فيظهر النص عند المؤشر. تعمل محركات مثل whisper.cpp وVOSK وParakeet على حاسوبك بعد تنزيل النموذج، ولا يُستخدم خادم بعيد إلا إذا ضبطته.",
        "bullets": [
          "يكتب في النافذة النشطة على X11 وWayland.",
          "محركات محلية متعددة، والافتراضي whisper.cpp.",
          "مجاني برخصة AGPL-3.0 دون حساب."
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
        "label": "ما هو Vocalinux؟",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Vocalinux",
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
            "text": "Vocalinux تطبيق إملاء لنظام Linux يتعرف على الكلام محليًا ويُدرج النص في النافذة النشطة."
          },
          {
            "type": "plain-terms",
            "text": "تضغط باستمرار على Alt الأيمن وتتحدث ثم تفلت، فتظهر الكلمات حيث المؤشر."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.19.0 في 3 ديسمبر 2026 ودُمجت شيفرة في 20 ديسمبر 2026.",
          "السعر والترخيص: مجاني بترخيص AGPL-3.0 دون حساب.",
          "المنصة: Linux فقط، على X11 وWayland.",
          "المحركات: whisper.cpp افتراضيًا، مع Whisper وFaster Whisper وVOSK وParakeet أو خادم بعيد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع الرسمي وREADME وملاحظات الإصدار، بتاريخ 25 ديسمبر 2026. لم نشغّل Vocalinux ولم نفحص حركة الشبكة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**التثبيتات القديمة.** تذكر ملاحظات 0.19.0 المجلد `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` الذي قد يحوي معرّف الجهاز، وتشترك فيه برامج أخرى تستخدم onnxruntime.",
          "**الحزم مختلفة.** حزم .deb و.rpm تستخدم whisper.cpp على المعالج ولا تتحدّث تلقائيًا.",
          "**حزمة Snap متأخرة.** يقول README إن قناة edge في المتجر ما زالت على الإصدار 0.16.2.",
          "**الحد الأدنى للنظام.** Ubuntu 24.04+ وDebian 12+ وFedora 42+ وArch أو openSUSE Tumbleweed مع Python 3.11+. يذكر الموقع Fedora 39+، فاعتمد على README أولًا.",
          "**AppImage.** يحتاج إلى أدوات إدخال النص مثل xdotool أو wtype على النظام."
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "ما هو Vocalinux؟",
        "content": [
          "**Vocalinux تطبيق للكتابة بالصوت على Linux يشرف عليه Jatin K Malik ضمن مشروع VocaHQ.** وينشر VocaHQ تطبيقات منفصلة لأنظمة macOS وWindows والهواتف.",
          "يوفر وضع الضغط للتحدث أو التبديل، وأوامر صوتية بالإنجليزية مثل \"new line\"، وقاموسًا خاصًا، وتفريغ الملفات الصوتية، ونافذة إعدادات، وسكربتًا اختياريًا لمعالجة كل نتيجة.",
          "يستطيع محرك whisper.cpp الافتراضي استخدام بطاقات AMD وIntel وNVIDIA عبر Vulkan، ويصف المشروع VOSK بأنه الخيار الخفيف للأجهزة القديمة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**أسهل الطرق حزمة من صفحة الإصدارات أو سكربت التثبيت التفاعلي.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "صفحة الإصدارات",
            "طريقة الحصول": "[AppImage و.deb و.rpm وFlatpak وSnap](https://github.com/VocaHQ/vocalinux/releases) لمعماريتي x86_64 وaarch64"
          },
          {
            "الخيار": "سكربت التثبيت",
            "طريقة الحصول": "نزّله بأداة curl ثم `bash /tmp/vl.sh --interactive`"
          },
          {
            "الخيار": "Arch Linux",
            "طريقة الحصول": "`yay -S vocalinux`"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، AGPL-3.0"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "ينزّل المثبّت نموذجًا افتراضيًا بحجم 74 MB تقريبًا. تأتي حزمة Flatpak من مستودع المشروع لا من Flathub. وتوصف النسخ الليلية بأنها غير مختبرة."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Vocalinux",
        "content": [
          "**يتبع الترتيب مثبّت README.**"
        ],
        "numberedItems": [
          "نزّل النص البرمجي: `curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`.",
          "اقرأه ثم شغّل `bash /tmp/vl.sh --interactive`.",
          "انتظر تنزيل النموذج الافتراضي، نحو 74 MB لـ whisper.cpp tiny.",
          "شغّل `vocalinux` من قائمة التطبيقات أو الطرفية.",
          "اضغط Alt الأيمن وتحدث ثم أفلته؛ يمكن تغيير الاختصار من الإعدادات."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**النظام:** Ubuntu 24.04+ أو Debian 12+ أو Fedora 42+ أو Arch أو openSUSE Tumbleweed مع Python 3.11 أو أحدث.",
          "**الأجهزة:** ميكروفون؛ وبطاقة الرسوميات اختيارية عبر Vulkan.",
          "**الأجهزة القديمة:** محرك VOSK هو الخيار الخفيف في المشروع."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المحرك",
          "بحسب المشروع"
        ],
        "rows": [
          {
            "المحرك": "whisper.cpp",
            "بحسب المشروع": "الافتراضي؛ تسريع Vulkan على AMD وIntel وNVIDIA"
          },
          {
            "المحرك": "Whisper (OpenAI)",
            "بحسب المشروع": "مسار PyTorch لبطاقات NVIDIA"
          },
          {
            "المحرك": "Faster Whisper",
            "بحسب المشروع": "مناسب للمعالج"
          },
          {
            "المحرك": "VOSK",
            "بحسب المشروع": "ذاكرة قليلة"
          },
          {
            "المحرك": "Parakeet",
            "بحسب المشروع": "المعالج؛ 25 لغة أوروبية"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**الإملاء في أي تطبيق:** البريد أو المحرر أو المحادثة حيث المؤشر.",
          "**أوامر صوتية:** قل «new line» أو «comma» أو «delete that».",
          "**معالجة النتيجة:** حدّد نصك البرمجي في إعداد المعالجة اللاحقة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**لا يظهر نص على X11.** ينصح دليل المشكلات بتثبيت `xdotool`.",
          "**الأمر `vocalinux` غير موجود.** أضف `~/.local/bin` إلى PATH.",
          "**توقف الميكروفون.** اختر جهاز إدخال آخر من Settings → Audio واختبره."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول صفحة الخصوصية إن المحركات المحلية تعالج الصوت على جهازك وإن التطبيق المثبت لا يرسل قياسًا عن استخدامك.** ويُحذف الصوت بعد المعالجة.",
          "تُستخدم الشبكة لتنزيل النماذج والتطبيق، ولخادم Remote API إن ضبطته؛ وعندها يُرسل صوتك إليه.",
          "وتذكر الصفحة نفسها أن الموقع الإلكتروني يحمّل Google Analytics. ويخص ذلك زوار الموقع لا التطبيق."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Ubuntu أو Fedora أو Debian أو Arch** الذين يريدون نافذة إعدادات وأيقونة في شريط النظام.",
          "**أصحاب الأجهزة القديمة** الذين يكفيهم VOSK أو نموذج Whisper صغير جدًا.",
          "**لا يناسب Windows أو macOS**، فالتطبيق موجّه إلى Linux."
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
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "خدمة قابلة للبرمجة مع تكامل شريط الحالة"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق واحد لأنظمة Mac وWindows وLinux"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "المنصات": "Mac, Windows, Linux, iOS",
            "السعر / الترخيص": "مجاني مع خطط مدفوعة / MIT",
            "الفرق الأساسي": "يضيف تفريغ الاجتماعات وخططًا سحابية"
          }
        ],
        "note": "تحقق من المنصات والأسعار الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل كانت الإصدارات القديمة من Vocalinux ترسل بيانات؟",
            "a": "وفق ملاحظات الإصدار 0.19.0، كانت مكتبة onnxruntime ترسل تقارير إلى Microsoft افتراضيًا إذا كانت مثبتة، وقد عطّل 0.19.0 ذلك. وتذكر الملاحظات أن ذلك كان يرسل اسم نظام التشغيل وطراز المعالج وحجم الذاكرة ومعرّف الجهاز إلى خادم تابع لـ Microsoft، حتى مع إيقاف كشف النشاط الصوتي (VAD)."
          },
          {
            "q": "هل يمكن استخدام خادم صوتي على شبكتي؟",
            "a": "نعم. تقبل الإعدادات خوادم Whisper المتوافقة مع OpenAI وخادم whisper.cpp."
          },
          {
            "q": "هل يفرّغ ملفات صوتية موجودة؟",
            "a": "يدرج الموقع تفريغ الملفات ضمن الميزات وله صفحة إرشاد خاصة."
          },
          {
            "q": "هل يعمل بعد إيقاف الجهاز مؤقتًا؟",
            "a": "يقول المشروع إن الإصدارات من 0.10.1 تستعيد التعرف والاختصارات بعد الاستئناف."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يُعد Vocalinux خيارًا معقولًا لمستخدمي Linux الباحثين عن إملاء مجاني بواجهة رسومية ومحركات محلية متعددة. حدّث إلى 0.19.0 أو أحدث، واختر الحزمة المناسبة (حزم التوزيعات تعمل على المعالج فقط)، وافحص مجلد التخزين المؤقت إن استخدمت نسخة أقدم."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://vocalinux.com)",
          "[صفحة الخصوصية](https://vocalinux.com/privacy)",
          "[ملف README](https://github.com/VocaHQ/vocalinux)",
          "[الإصدار 0.19.0](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[دليل التثبيت](https://vocalinux.com/install/)",
          "[دليل استكشاف الأخطاء](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة hyprwhspr](/ar/power-local-llm/hyprwhspr-review)",
          "[مراجعة Handy](/ar/power-local-llm/handy-review)",
          "[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review)",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Vocalinux 리뷰: X11·Wayland 로컬 음성 입력",
    "seoTitle": "Vocalinux 리뷰: X11·Wayland 로컬 음성 입력",
    "intro": "Vocalinux는 AGPL-3.0 라이선스의 무료 Linux 받아쓰기 앱으로, X11 또는 Wayland에서 활성 창에 글을 입력합니다. 이 리뷰는 프로젝트 사이트, 개인정보 페이지, GitHub README, 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "Vocalinux는 AGPL 라이선스의 무료 Linux 음성 입력 앱입니다. 키를 누르고 말하면 X11이나 Wayland의 활성 창에 글이 입력되며 인식 엔진은 로컬에서 동작합니다.",
    "twitterDescription": "Vocalinux는 AGPL 라이선스의 무료 Linux 음성 입력 앱입니다. 키를 누르고 말하면 X11이나 Wayland의 활성 창에 글이 입력되며 인식 엔진은 로컬에서 동작합니다.",
    "audience": "오프라인 음성 입력을 원하고 패키지를 고르기 전에 개인정보 관련 경위를 알고 싶은 Linux 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vocalinux 리뷰",
    "targetKeywords": [
      "vocalinux 리뷰",
      "vocalinux 원격 분석",
      "linux 음성 입력",
      "vocalinux flatpak",
      "ubuntu 오프라인 받아쓰기"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "VOSK"
    ],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Intel"
    ],
    "leadAnswerBlock": "**Vocalinux는 X11과 Wayland에서 포커스가 있는 Linux 창에 음성을 글로 입력하며, 인식 엔진은 내 PC에서 동작합니다.** **0.19.0 이상을 설치하십시오. 릴리스 노트에 따르면 이전 버전에서 켜져 있던, 포함 라이브러리의 기본 보고 기능을 끕니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Vocalinux는 무엇을 하나요?",
        "answer": "오른쪽 Alt를 누른 채 말하고 놓으면 커서 위치에 글이 나타납니다. 모델을 받은 뒤에는 whisper.cpp, VOSK, Parakeet 등이 내 PC에서 돌고, 원격 서버는 설정한 경우에만 씁니다.",
        "bullets": [
          "X11과 Wayland의 활성 창에 입력합니다.",
          "여러 로컬 엔진, 기본값은 whisper.cpp입니다.",
          "AGPL-3.0 무료이며 계정이 필요 없습니다."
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
        "label": "Vocalinux란?",
        "anchor": "what-is-vocalinux"
      },
      {
        "label": "다운로드 방법",
        "anchor": "get-it"
      },
      {
        "label": "Vocalinux 설정 방법",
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
            "text": "Vocalinux는 음성을 로컬에서 인식해 활성 창에 글을 넣는 Linux 받아쓰기 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "오른쪽 Alt를 누른 채 말하고 떼면 커서 위치에 글이 나타납니다."
          }
        ],
        "items": [
          "유지 관리: 0.19.0은 2026년 12월 3일에 나왔고 12월 20일에 코드가 병합되었습니다.",
          "가격과 라이선스: AGPL-3.0 무료, 계정 불필요.",
          "플랫폼: Linux 전용, X11과 Wayland.",
          "엔진: 기본 whisper.cpp 외에 Whisper, Faster Whisper, VOSK, Parakeet 또는 원격 서버."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 사이트, README, 릴리스 노트를 2026년 12월 25일에 확인한 내용입니다. 실행하거나 통신을 분석하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**예전 설치.** 0.19.0 노트는 기기 ID가 남을 수 있는 `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` 폴더를 언급합니다. onnxruntime을 쓰는 다른 프로그램과 함께 쓰는 위치입니다.",
          "**패키지 차이.** .deb와 .rpm은 CPU용 whisper.cpp를 쓰며 자동 업데이트가 없습니다.",
          "**Snap은 뒤처져 있습니다.** README에 따르면 스토어 edge 채널은 아직 0.16.2입니다.",
          "**최소 사양.** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch 또는 openSUSE Tumbleweed와 Python 3.11+. 웹사이트는 Fedora 39+라고 하므로 README를 우선하십시오.",
          "**AppImage.** xdotool이나 wtype 같은 입력 도구가 시스템에 필요합니다."
        ]
      },
      "overview": {
        "id": "what-is-vocalinux",
        "title": "Vocalinux란?",
        "content": [
          "**Vocalinux는 VocaHQ 프로젝트에서 Jatin K Malik가 관리하는 Linux 음성 입력 앱입니다.** VocaHQ는 macOS, Windows, 휴대전화용 앱을 따로 냅니다.",
          "누르고 말하기 또는 토글, \"new line\" 같은 영어 음성 명령, 사용자 사전, 음성 파일 전사, 설정 창, 결과를 다듬는 선택형 스크립트를 제공합니다.",
          "기본 whisper.cpp 엔진은 Vulkan으로 AMD, Intel, NVIDIA 그래픽을 쓸 수 있으며, 프로젝트는 VOSK를 오래된 PC용 가벼운 선택지로 소개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드 방법",
        "content": [
          "**릴리스 페이지의 패키지나 대화형 설치 스크립트가 가장 간단합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "릴리스 페이지",
            "받는 방법": "[AppImage, .deb, .rpm, Flatpak, Snap](https://github.com/VocaHQ/vocalinux/releases), x86_64·aarch64"
          },
          {
            "항목": "설치 스크립트",
            "받는 방법": "curl로 받은 뒤 `bash /tmp/vl.sh --interactive`"
          },
          {
            "항목": "Arch Linux",
            "받는 방법": "`yay -S vocalinux`"
          },
          {
            "항목": "가격",
            "받는 방법": "무료, AGPL-3.0"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[vocalinux.com](https://vocalinux.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[vocalinux.com/privacy](https://vocalinux.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/VocaHQ/vocalinux](https://github.com/VocaHQ/vocalinux)"
          }
        ],
        "note": "설치 프로그램은 약 74MB의 기본 모델을 내려받습니다. Flatpak은 Flathub이 아닌 프로젝트 자체 저장소에서 제공됩니다. 나이틀리 빌드는 미검증이라고 안내합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Vocalinux 설정 방법",
        "content": [
          "**README 설치 프로그램의 순서입니다.**"
        ],
        "numberedItems": [
          "설치 스크립트를 받습니다: `curl -fsSL https://raw.githubusercontent.com/VocaHQ/vocalinux/main/install.sh -o /tmp/vl.sh`.",
          "내용을 확인한 뒤 `bash /tmp/vl.sh --interactive`를 실행합니다.",
          "기본 모델(whisper.cpp tiny 약 74 MB)이 받아질 때까지 기다립니다.",
          "앱 메뉴나 터미널에서 `vocalinux`를 실행합니다.",
          "오른쪽 Alt를 누르고 말한 뒤 놓습니다. 단축키는 설정에서 바꿀 수 있습니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**시스템:** Ubuntu 24.04+, Debian 12+, Fedora 42+, Arch 또는 openSUSE Tumbleweed, Python 3.11 이상.",
          "**장치:** 마이크. GPU는 선택이며 Vulkan으로 사용합니다.",
          "**오래된 PC:** VOSK가 프로젝트의 가벼운 엔진입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "엔진",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "엔진": "whisper.cpp",
            "프로젝트 설명": "기본값. AMD·Intel·NVIDIA Vulkan GPU"
          },
          {
            "엔진": "Whisper(OpenAI)",
            "프로젝트 설명": "NVIDIA용 PyTorch 경로"
          },
          {
            "엔진": "Faster Whisper",
            "프로젝트 설명": "CPU에 적합"
          },
          {
            "엔진": "VOSK",
            "프로젝트 설명": "적은 메모리"
          },
          {
            "엔진": "Parakeet",
            "프로젝트 설명": "CPU, 유럽 25개 언어"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**아무 앱에나 받아쓰기:** 메일, 편집기, 채팅의 커서 위치에 입력합니다.",
          "**음성 명령:** “new line”, “comma”, “delete that”라고 말합니다.",
          "**결과 다듬기:** 후처리 설정에 직접 만든 스크립트를 지정합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**X11에서 글자가 안 들어감.** 문제 해결 안내는 `xdotool` 설치를 권합니다.",
          "**`vocalinux` 명령을 찾을 수 없음.** `~/.local/bin`을 PATH에 추가합니다.",
          "**마이크 멈춤.** Settings → Audio에서 다른 입력 장치를 골라 테스트합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보 페이지는 로컬 엔진이 사용자 PC에서 음성을 처리하며 설치된 앱은 사용 원격 분석을 보내지 않는다고 밝힙니다.** 음성은 처리 후 폐기됩니다.",
          "네트워크는 모델과 앱 다운로드, 그리고 설정한 경우 Remote API 서버에 쓰이며 이때 음성이 그 호스트로 갑니다.",
          "같은 페이지에 따르면 웹사이트는 Google Analytics를 불러옵니다. 이는 방문자에 관한 것이며 앱과는 별개입니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**Ubuntu, Fedora, Debian, Arch 사용자** 중 설정 창과 트레이 아이콘을 원하는 분.",
          "**오래된 하드웨어 사용자** 중 VOSK나 아주 작은 Whisper로 충분한 분.",
          "**Windows나 macOS에는 맞지 않습니다.** Linux용 앱입니다."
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
            "앱": "[hyprwhspr](/ko/power-local-llm/hyprwhspr-review)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "표시줄 연동과 단축키를 갖춘 스크립트형 서비스"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Mac·Windows·Linux를 하나로 지원"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "Mac, Windows, Linux, iOS",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "회의 전사와 클라우드 요금제 추가"
          }
        ],
        "note": "최신 지원 환경과 가격은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "이전 Vocalinux는 데이터를 보냈습니까?",
            "a": "0.19.0 릴리스 노트에 따르면 onnxruntime 라이브러리가 설치된 경우 기본으로 Microsoft에 보고했으며, 0.19.0에서 이를 껐습니다. 노트에 따르면 음성 활동 감지(VAD)를 꺼 두어도 운영체제 이름, CPU 모델, RAM, 기기 ID가 Microsoft 서버로 전송되었습니다."
          },
          {
            "q": "내 네트워크의 음성 서버를 쓸 수 있습니까?",
            "a": "가능합니다. OpenAI 호환 Whisper 서버와 whisper.cpp 서버를 설정할 수 있습니다."
          },
          {
            "q": "기존 음성 파일도 전사합니까?",
            "a": "웹사이트는 파일 전사를 기능으로 소개하며 안내 페이지가 있습니다."
          },
          {
            "q": "절전 후에도 작동합니까?",
            "a": "프로젝트는 0.10.1부터 절전 해제 후 인식과 단축키를 복구한다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "여러 로컬 엔진을 고를 수 있는 무료 GUI 받아쓰기를 찾는 Linux 사용자에게 Vocalinux는 합리적인 선택입니다. 0.19.0 이상으로 올리고 용도에 맞는 패키지를 고르며(배포판 패키지는 CPU 전용), 예전 버전을 썼다면 캐시 폴더를 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 사이트](https://vocalinux.com)",
          "[개인정보 페이지](https://vocalinux.com/privacy)",
          "[GitHub README](https://github.com/VocaHQ/vocalinux)",
          "[0.19.0 릴리스](https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0)",
          "[설치 안내](https://vocalinux.com/install/)",
          "[문제 해결 안내](https://github.com/VocaHQ/vocalinux/blob/main/docs/TROUBLESHOOTING.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[hyprwhspr 리뷰](/ko/power-local-llm/hyprwhspr-review)",
          "[Handy 리뷰](/ko/power-local-llm/handy-review)",
          "[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
