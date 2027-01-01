// Braina Review
// Slug: braina-review
// Sources read 2027-01-01, no hands-on testing. Fact file: docs/name-search-facts/braina.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-en.webp",
    "originalSource": "https://www.brainasoft.com/braina/",
    "nugget": {
      "angle": "audio-file transcription and local models in the free Lite plan; dictation is paid and the free use is non-commercial",
      "fact": "The download page lists offline audio transcription and local models under the free Lite plan and no dictation there; the terms limit free use to non-commercial purposes.",
      "sourceUrl": "https://www.brainasoft.com/braina/download.html",
      "readDate": "2027-01-01"
    },
    "title": "Braina Review: Voice Control, Dictation and Local Models on PC",
    "seoTitle": "Braina Review: Voice Control, Dictation and Local Models",
    "intro": "Braina is a desktop assistant by Brainasoft that takes voice commands, types what you dictate and chats with local or cloud language models. The Windows installer is version 3.46 of 8 September 2026, and a macOS file numbered 3.471 was uploaded on 23 November 2026 ([release files](https://github.com/brainasoft/braina/releases)). PromptQuorum read the maker’s pages on 1 January 2027 and has not installed or run the program.",
    "metaDescription": "Braina review: voice commands, dictation, file transcription and local models on Windows and macOS. What is free, what is paid, and what goes online.",
    "twitterDescription": "Braina combines voice control, dictation, document chat and local models in one desktop program for Windows and macOS.",
    "audience": "Windows and Mac users who want to control their computer and dictate by voice, with an option for local models",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina Review",
    "targetKeywords": [
      "braina review",
      "braina",
      "braina ai",
      "brainasoft braina",
      "voice assistant for windows",
      "dictation software windows",
      "braina local llm",
      "braina pro price"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Braina is a voice-driven desktop assistant for Windows and macOS with local and cloud AI.** **The free Lite plan covers commands and local models; dictation needs a paid plan.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Braina work on your own computer?",
        "answer": "Partly. Local models, file transcription and document indexing can run on the computer, while cloud models, persistent memory and some voice recognition need a connection.",
        "bullets": [
          "Voice commands and macros.",
          "Dictation in paid plans.",
          "Local models through bundled Ollama."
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
        "label": "Before You Install Braina",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Braina?",
        "anchor": "what-is-braina"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Local or Cloud",
        "anchor": "privacy"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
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
            "text": "Braina is a closed-source Windows and macOS program that combines voice commands, dictation, transcription and language model chat."
          },
          {
            "type": "plain-terms",
            "text": "You talk to your computer and it types, searches, opens things or answers."
          }
        ],
        "items": [
          "Maintenance: the newest dated file is from 23 November 2026.",
          "Plans: Lite is free; paid plans start at US$99 for a year.",
          "Maker: Brainasoft, Ahmedabad, Gujarat, India ([terms](https://www.brainasoft.com/braina/terms.html)).",
          "Phone apps for Android and iOS act as a wireless microphone for the PC."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Braina",
        "content": "**Check four things: the licence for work use, which plan your system needs, what goes online and where you download.**",
        "items": [
          "The [terms](https://www.brainasoft.com/braina/terms.html) allow the software for non-commercial use only unless you buy a commercial licence, and say all purchases are non-refundable.",
          "The free plan lists Windows or macOS, but the US$99 Pro plan is Windows only; macOS support is listed from Pro Plus ([download page](https://www.brainasoft.com/braina/download.html)).",
          "The [terms](https://www.brainasoft.com/braina/terms.html) say Braina uses third-party voice recognition systems. The page advertises dictation “online and offline”, so check which engine is selected before dictating anything sensitive.",
          "Brainasoft has published an [alert about fake Braina websites](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/); use the maker’s own domain."
        ],
        "note": "Read on 1 January 2027."
      },
      "overview": {
        "id": "what-is-braina",
        "title": "What Is Braina?",
        "content": [
          "**Braina is one window for several jobs: voice commands and keyboard macros, speech to text in other programs, transcription of audio and video files, chat with documents and web pages, and text to speech.**",
          "For local chat it downloads models in Ollama or GGUF format; its guide suggests a small one such as Qwen2 1.5B on weaker machines ([guide](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html))."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**One desktop download serves the free and paid plans; a serial key upgrades it.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Details": "[Braina download](https://www.brainasoft.com/braina/download.html), 64-bit Windows 10 or 11"
          },
          {
            "Item": "macOS",
            "Details": "Apple Silicon Macs, same page"
          },
          {
            "Item": "Android / iOS",
            "Details": "Remote-control apps for the desktop program, not standalone assistants"
          },
          {
            "Item": "Website",
            "Details": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "Item": "Privacy policy",
            "Details": "Included in the [terms of use](https://www.brainasoft.com/braina/terms.html)"
          }
        ],
        "note": "The maker lists at least 1.1 GB of disk space and recommends a 2.5 GHz processor with 8 threads for local models."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local or Cloud",
        "content": "**Braina mixes local and online processing.** The maker says local models keep conversations on the device, LocalLibrary indexes documents on the device and audio file transcription works offline. Cloud models from OpenAI, Anthropic, Google and xAI send your prompts to a service; Brainasoft says they are not used for training. The [memory page](https://www.brainasoft.com/braina/artificial-brain.html) says persistent memory needs an internet connection and Braina’s own AI engines. The privacy section of the terms says system information such as the operating system may be collected, and that information that does not identify you may be passed to others for marketing.",
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the maker’s material, not from monitoring network traffic."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": "**These functions come from the maker’s pages and repository; none has been tested here.**",
        "items": [
          "**Voice commands** to open files, set reminders, search and automate keystrokes.",
          "**Dictation** into other programs in about 90 languages, per the plan table (paid).",
          "**File transcription** on CPU or GPU; the maker lists 270 MB to 3.7 GB of RAM depending on the model.",
          "**LocalLibrary** for chatting with your own documents."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Price and Licence",
        "content": "**Lite is free; the paid plans are time-limited licences.**",
        "items": [
          "Pro: US$99 for 1 year on one Windows PC; adds dictation ([prices](https://www.brainasoft.com/braina/download.html)).",
          "Pro Plus: US$199 for 2 years on two computers, with macOS support.",
          "Pro Ultra: US$299 for 3 years on three computers.",
          "Video file transcription needs Pro; cloud features use credits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prices and terms are as published on 1 January 2027 and can change. This is not legal advice."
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
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free",
            "Key difference": "Free local chat app, no voice control"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free",
            "Key difference": "Free local model runner with a server mode"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Platforms": "macOS, Windows, Linux, iOS",
            "Price / licence": "Free and paid tiers",
            "Key difference": "Open-source dictation and meeting notes"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Open-source dictation only, fully local"
          }
        ],
        "note": "Facts from the PromptQuorum directory records. None of these apps was tested against Braina."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Braina free?",
            "a": "The Lite plan is, for personal non-commercial use, without dictation."
          },
          {
            "q": "Can it run without internet?",
            "a": "Local models, audio file transcription and local document chat can, per the maker. Cloud models and persistent memory cannot."
          },
          {
            "q": "Is it open source?",
            "a": "No. The GitHub repository only carries release files."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Braina suits someone who wants voice control, dictation and local models in a single paid program and accepts closed source. For free local chat alone, Jan or LM Studio are simpler; for dictation alone, Handy is free and open source."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Product page](https://www.brainasoft.com/braina/) · [Download and prices](https://www.brainasoft.com/braina/download.html) · [Terms](https://www.brainasoft.com/braina/terms.html)",
          "[Local models](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[Release files](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local AI Personal Assistants for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Best Offline Dictation Apps for Windows](/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Jan Review](/power-local-llm/jan-review)",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review)",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Braina Review: Voice Control, Dictation and Local Models on PC",
      "description": "Braina review: voice commands, dictation, file transcription and local models on Windows and macOS. What is free, what is paid, and what goes online.",
      "url": "https://www.promptquorum.com/power-local-llm/braina-review",
      "inLanguage": "en",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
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
        "audienceType": "Windows and Mac users who want to control their computer and dictate by voice, with an option for local models"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Braina"
        },
        {
          "@type": "Thing",
          "name": "Voice assistant"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/braina-review"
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
          "name": "Braina Review",
          "item": "https://www.promptquorum.com/power-local-llm/braina-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-de.webp",
    "title": "Braina Review: Sprachsteuerung, Diktat und lokale Modelle am PC",
    "seoTitle": "Braina Review: Sprachsteuerung, Diktat, lokale Modelle",
    "intro": "Braina ist ein Desktop-Assistent von Brainasoft, der Sprachbefehle annimmt, Diktiertes tippt und mit lokalen oder Cloud-Sprachmodellen chattet. Der Windows-Installer ist Version 3.46 vom 8. September 2026; eine macOS-Datei mit der Nummer 3.471 wurde am 23. November 2026 hochgeladen ([Release-Dateien](https://github.com/brainasoft/braina/releases)). PromptQuorum hat die Herstellerseiten am 1. Januar 2027 gelesen und das Programm weder installiert noch ausgeführt.",
    "metaDescription": "Braina Review: Sprachbefehle, Diktat, Dateitranskription und lokale Modelle unter Windows und macOS. Was kostenlos ist, was kostet und was online geht.",
    "twitterDescription": "Braina vereint Sprachsteuerung, Diktat, Dokumentenchat und lokale Modelle in einem Programm für Windows und macOS.",
    "audience": "Für Windows- und Mac-Nutzer, die den Computer per Stimme steuern und diktieren möchten, wahlweise mit lokalen Modellen",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina Review",
    "targetKeywords": [
      "braina review",
      "braina",
      "braina ai",
      "brainasoft braina",
      "sprachassistent windows",
      "diktiersoftware windows",
      "braina lokales llm",
      "braina pro preis"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Braina ist ein sprachgesteuerter Desktop-Assistent für Windows und macOS mit lokaler und Cloud-KI.** **Die kostenlose Lite-Version deckt Befehle und lokale Modelle ab; für das Diktat braucht man eine Bezahlstufe.**",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet Braina auf dem eigenen Rechner?",
        "answer": "Teilweise. Lokale Modelle, Dateitranskription und Dokumentenindex können auf dem Rechner laufen; Cloud-Modelle, Gedächtnisfunktion und teils die Spracherkennung brauchen eine Verbindung.",
        "bullets": [
          "Sprachbefehle und Makros.",
          "Diktat in den Bezahlstufen.",
          "Lokale Modelle über mitgeliefertes Ollama."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Braina",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Braina?",
        "anchor": "what-is-braina"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Lokal oder Cloud",
        "anchor": "privacy"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Alternativen",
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
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Braina ist ein Closed-Source-Programm für Windows und macOS, das Sprachbefehle, Diktat, Transkription und Modell-Chat verbindet."
          },
          {
            "type": "plain-terms",
            "text": "Sie sprechen mit dem Computer, und er tippt, sucht, öffnet oder antwortet."
          }
        ],
        "items": [
          "Pflege: Die neueste datierte Datei stammt vom 23. November 2026.",
          "Stufen: Lite ist kostenlos; Bezahlstufen ab 99 US-Dollar pro Jahr.",
          "Hersteller: Brainasoft, Ahmedabad, Gujarat, Indien ([Bedingungen](https://www.brainasoft.com/braina/terms.html)).",
          "Die Android- und iOS-Apps dienen als drahtloses Mikrofon für den PC."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Braina",
        "content": "**Prüfen Sie vier Dinge: Lizenz für die Arbeit, nötige Stufe für Ihr System, Online-Anteile und Downloadquelle.**",
        "items": [
          "Die [Nutzungsbedingungen](https://www.brainasoft.com/braina/terms.html) erlauben die Software nur nicht gewerblich, sofern keine gewerbliche Lizenz gekauft wird; Käufe sind demnach nicht erstattungsfähig.",
          "Die Gratisstufe nennt Windows oder macOS, die Pro-Stufe für 99 US-Dollar läuft jedoch nur unter Windows; macOS ist ab Pro Plus aufgeführt ([Downloadseite](https://www.brainasoft.com/braina/download.html)).",
          "Laut [Bedingungen](https://www.brainasoft.com/braina/terms.html) nutzt Braina Spracherkennungssysteme von Dritten. Die Seite wirbt mit Diktat „online und offline“; prüfen Sie vor sensiblen Inhalten, welche Erkennung aktiv ist.",
          "Brainasoft warnt in einem [Hinweis vor gefälschten Braina-Websites](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/); nutzen Sie die Domain des Herstellers."
        ],
        "note": "Gelesen am 1. Januar 2027."
      },
      "overview": {
        "id": "what-is-braina",
        "title": "Was ist Braina?",
        "content": [
          "**Braina bündelt mehrere Aufgaben in einem Fenster: Sprachbefehle und Tastaturmakros, Spracheingabe in anderen Programmen, Transkription von Audio- und Videodateien, Chat mit Dokumenten und Webseiten sowie Vorlesen.**",
          "Für den lokalen Chat lädt es Modelle im Ollama- oder GGUF-Format; die Anleitung empfiehlt für schwächere Rechner ein kleines wie Qwen2 1.5B ([Anleitung](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html))."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**Ein Desktop-Download gilt für alle Stufen; ein Seriennummernschlüssel schaltet die Bezahlfunktionen frei.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Details": "[Braina-Download](https://www.brainasoft.com/braina/download.html), Windows 10 oder 11, 64 Bit"
          },
          {
            "Punkt": "macOS",
            "Details": "Macs mit Apple Silicon, dieselbe Seite"
          },
          {
            "Punkt": "Android / iOS",
            "Details": "Fernbedienungs-Apps für das Desktop-Programm, keine eigenständigen Assistenten"
          },
          {
            "Punkt": "Website",
            "Details": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "Punkt": "Datenschutz",
            "Details": "Teil der [Nutzungsbedingungen](https://www.brainasoft.com/braina/terms.html)"
          }
        ],
        "note": "Der Hersteller nennt mindestens 1,1 GB Speicherplatz und empfiehlt für lokale Modelle 2,5 GHz mit 8 Threads."
      },
      "privacy": {
        "id": "privacy",
        "title": "Lokal oder Cloud",
        "content": "**Braina mischt lokale und Online-Verarbeitung.** Laut Hersteller bleiben Gespräche mit lokalen Modellen auf dem Gerät, LocalLibrary indexiert Dokumente lokal und die Transkription von Audiodateien funktioniert offline. Cloud-Modelle von OpenAI, Anthropic, Google und xAI senden die Eingaben an einen Dienst; laut Brainasoft werden sie nicht zum Training genutzt. Laut [Gedächtnisseite](https://www.brainasoft.com/braina/artificial-brain.html) braucht das dauerhafte Gedächtnis Internet und die KI-Engines von Braina. Der Datenschutzteil der Bedingungen nennt die Erfassung von Systemdaten wie dem Betriebssystem und sagt, nicht personenbezogene Informationen könnten für Marketing an Dritte gehen.",
        "callouts": [
          {
            "type": "note",
            "text": "Diese Angaben stammen aus dem Material des Herstellers, nicht aus einer Messung des Netzwerkverkehrs."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": "**Diese Funktionen stammen aus den Seiten und dem Repository des Herstellers; keine wurde hier getestet.**",
        "items": [
          "**Sprachbefehle** zum Öffnen von Dateien, Erinnern, Suchen und Automatisieren von Tastatureingaben.",
          "**Diktat** in andere Programme in rund 90 Sprachen laut Preistabelle (kostenpflichtig).",
          "**Dateitranskription** auf CPU oder GPU; je nach Modell nennt der Hersteller 270 MB bis 3,7 GB RAM.",
          "**LocalLibrary** zum Chatten mit eigenen Dokumenten."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": "**Lite ist kostenlos; die Bezahlstufen sind befristete Lizenzen.**",
        "items": [
          "Pro: 99 US-Dollar für 1 Jahr auf einem Windows-PC; mit Diktat ([Preise](https://www.brainasoft.com/braina/download.html)).",
          "Pro Plus: 199 US-Dollar für 2 Jahre auf zwei Rechnern, mit macOS.",
          "Pro Ultra: 299 US-Dollar für 3 Jahre auf drei Rechnern.",
          "Videotranskription erfordert Pro; Cloud-Funktionen verbrauchen Guthaben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Preise und Bedingungen mit Stand 1. Januar 2027; Änderungen sind möglich. Keine Rechtsberatung."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos",
            "Wichtigster Unterschied": "Kostenlose lokale Chat-App ohne Sprachsteuerung"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos",
            "Wichtigster Unterschied": "Kostenloser Modell-Runner mit Servermodus"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Plattformen": "macOS, Windows, Linux, iOS",
            "Preis / Lizenz": "Kostenlose und bezahlte Stufen",
            "Wichtigster Unterschied": "Open-Source-Diktat und Meeting-Notizen"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Reines Open-Source-Diktat, komplett lokal"
          }
        ],
        "note": "Angaben aus dem PromptQuorum-Verzeichnis. Keine dieser Apps wurde gegen Braina getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Braina kostenlos?",
            "a": "Die Lite-Stufe ja, für private, nicht gewerbliche Nutzung und ohne Diktat."
          },
          {
            "q": "Läuft es ohne Internet?",
            "a": "Laut Hersteller lokale Modelle, Audiotranskription und lokaler Dokumentenchat. Cloud-Modelle und Gedächtnis nicht."
          },
          {
            "q": "Ist die Software Open Source?",
            "a": "Nein. Das GitHub-Repository enthält nur die Release-Dateien."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Braina passt zu Menschen, die Sprachsteuerung, Diktat und lokale Modelle in einem kostenpflichtigen Programm möchten und Closed Source akzeptieren. Nur für kostenlosen lokalen Chat sind Jan oder LM Studio einfacher; fürs reine Diktat ist Handy kostenlos und quelloffen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite](https://www.brainasoft.com/braina/) · [Download und Preise](https://www.brainasoft.com/braina/download.html) · [Bedingungen](https://www.brainasoft.com/braina/terms.html)",
          "[Lokale Modelle](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[Release-Dateien](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Lokale KI-Assistenten für Windows](/de/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Offline-Diktier-Apps für Windows](/de/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Jan Review](/de/power-local-llm/jan-review)",
          "[OpenWhispr Review](/de/power-local-llm/openwhispr-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory)"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-es.webp",
    "title": "Braina: reseña del control por voz y los modelos locales",
    "seoTitle": "Braina reseña: control por voz, dictado e IA local",
    "intro": "Braina es un asistente de escritorio de Brainasoft que obedece órdenes de voz, escribe lo que dictas y conversa con modelos de lenguaje locales o en la nube. El instalador de Windows es la versión 3.46 del 8 de septiembre de 2026 y el 23 de noviembre de 2026 se subió un archivo de macOS numerado 3.471 ([archivos publicados](https://github.com/brainasoft/braina/releases)). PromptQuorum leyó las páginas del fabricante el 1 de enero de 2027 y no ha instalado ni ejecutado el programa.",
    "metaDescription": "Reseña de Braina: órdenes de voz, dictado, transcripción y modelos locales en Windows y macOS. Qué es gratis, qué se paga y qué sale a internet.",
    "twitterDescription": "Braina reúne control por voz, dictado, chat con documentos y modelos locales en un programa para Windows y macOS.",
    "audience": "Usuarios de Windows y Mac que quieren manejar el equipo y dictar con la voz, con opción de modelos locales",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina reseña",
    "targetKeywords": [
      "braina reseña",
      "braina",
      "braina ai",
      "brainasoft braina",
      "asistente de voz windows",
      "software de dictado windows",
      "braina llm local",
      "precio braina pro"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Braina es un asistente de escritorio controlado por voz para Windows y macOS, con IA local y en la nube.** **El plan gratuito Lite cubre órdenes y modelos locales; el dictado requiere un plan de pago.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Braina funciona en tu propio equipo?",
        "answer": "En parte. Los modelos locales, la transcripción de archivos y el índice de documentos pueden ejecutarse en el equipo; los modelos en la nube, la memoria persistente y parte del reconocimiento de voz necesitan conexión.",
        "bullets": [
          "Órdenes de voz y macros.",
          "Dictado en los planes de pago.",
          "Modelos locales con Ollama incluido."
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
        "label": "Antes de instalar Braina",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Braina?",
        "anchor": "what-is-braina"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Local o nube",
        "anchor": "privacy"
      },
      {
        "label": "Funciones según el fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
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
            "text": "Braina es un programa de código cerrado para Windows y macOS que une órdenes de voz, dictado, transcripción y chat con modelos."
          },
          {
            "type": "plain-terms",
            "text": "Hablas al ordenador y él escribe, busca, abre cosas o responde."
          }
        ],
        "items": [
          "Mantenimiento: el archivo fechado más reciente es del 23 de noviembre de 2026.",
          "Planes: Lite es gratis; los de pago empiezan en 99 US$ al año.",
          "Fabricante: Brainasoft, Ahmedabad, Gujarat, India ([condiciones](https://www.brainasoft.com/braina/terms.html)).",
          "Las apps de Android e iOS sirven como micrófono inalámbrico del PC."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Braina",
        "content": "**Revisa cuatro cosas: la licencia para trabajar, el plan que exige tu sistema, qué se conecta a internet y dónde descargas.**",
        "items": [
          "Las [condiciones](https://www.brainasoft.com/braina/terms.html) permiten el uso solo no comercial salvo que compres una licencia comercial, e indican que las compras no son reembolsables.",
          "El plan gratuito menciona Windows o macOS, pero el plan Pro de 99 US$ es solo para Windows; macOS figura a partir de Pro Plus ([página de descarga](https://www.brainasoft.com/braina/download.html)).",
          "Según las [condiciones](https://www.brainasoft.com/braina/terms.html), Braina usa sistemas de reconocimiento de voz de terceros. La página anuncia dictado “en línea y sin conexión”: comprueba el motor elegido antes de dictar algo delicado.",
          "Brainasoft ha publicado un [aviso sobre sitios falsos de Braina](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/); usa el dominio del fabricante."
        ],
        "note": "Leído el 1 de enero de 2027."
      },
      "overview": {
        "id": "what-is-braina",
        "title": "¿Qué es Braina?",
        "content": [
          "**Braina reúne varias tareas en una ventana: órdenes de voz y macros de teclado, voz a texto en otros programas, transcripción de audio y vídeo, chat con documentos y páginas web y lectura en voz alta.**",
          "Para el chat local descarga modelos en formato Ollama o GGUF; su guía sugiere uno pequeño como Qwen2 1.5B en equipos modestos ([guía](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html))."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**Una sola descarga sirve para todos los planes; una clave de serie activa los de pago.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Detalles": "[Descarga de Braina](https://www.brainasoft.com/braina/download.html), Windows 10 u 11 de 64 bits"
          },
          {
            "Elemento": "macOS",
            "Detalles": "Mac con Apple Silicon, misma página"
          },
          {
            "Elemento": "Android / iOS",
            "Detalles": "Apps de control remoto del programa de escritorio, no asistentes independientes"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "Incluida en las [condiciones de uso](https://www.brainasoft.com/braina/terms.html)"
          }
        ],
        "note": "El fabricante indica al menos 1,1 GB de disco y recomienda 2,5 GHz y 8 hilos para modelos locales."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local o nube",
        "content": "**Braina combina proceso local y en línea.** Según el fabricante, las conversaciones con modelos locales se quedan en el equipo, LocalLibrary indexa los documentos en local y la transcripción de audio funciona sin conexión. Los modelos en la nube de OpenAI, Anthropic, Google y xAI envían tus mensajes a un servicio; Brainasoft afirma que no se usan para entrenar. La [página de memoria](https://www.brainasoft.com/braina/artificial-brain.html) dice que la memoria persistente necesita internet y los motores de IA de Braina. El apartado de privacidad de las condiciones prevé recoger datos del sistema, como el sistema operativo, y dice que información no identificativa puede cederse a otros con fines de marketing.",
        "callouts": [
          {
            "type": "note",
            "text": "Esto procede del material del fabricante, no de un análisis del tráfico de red."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el fabricante",
        "content": "**Estas funciones proceden de las páginas y el repositorio del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Órdenes de voz** para abrir archivos, crear recordatorios, buscar y automatizar pulsaciones.",
          "**Dictado** en otros programas en unos 90 idiomas según la tabla de planes (de pago).",
          "**Transcripción de archivos** con CPU o GPU; el fabricante indica de 270 MB a 3,7 GB de RAM según el modelo.",
          "**LocalLibrary** para conversar con tus documentos."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Precio y licencia",
        "content": "**Lite es gratis; los planes de pago son licencias por tiempo limitado.**",
        "items": [
          "Pro: 99 US$ por 1 año en un PC con Windows; añade dictado ([precios](https://www.brainasoft.com/braina/download.html)).",
          "Pro Plus: 199 US$ por 2 años en dos equipos, con macOS.",
          "Pro Ultra: 299 US$ por 3 años en tres equipos.",
          "Transcribir vídeo exige Pro; las funciones en la nube consumen créditos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Precios y condiciones publicados a 1 de enero de 2027; pueden cambiar. Esto no es asesoramiento legal."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis",
            "Diferencia principal": "Chat local gratuito, sin control por voz"
          },
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis",
            "Diferencia principal": "Ejecutor de modelos gratuito con modo servidor"
          },
          {
            "App": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Plataformas": "macOS, Windows, Linux, iOS",
            "Precio / licencia": "Planes gratis y de pago",
            "Diferencia principal": "Dictado y notas de reunión de código abierto"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Solo dictado, abierto y totalmente local"
          }
        ],
        "note": "Datos del directorio de PromptQuorum. Ninguna de estas apps se ha comparado con Braina en pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Braina es gratis?",
            "a": "El plan Lite sí, para uso personal no comercial y sin dictado."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "Según el fabricante, los modelos locales, la transcripción de audio y el chat local con documentos. Los modelos en la nube y la memoria, no."
          },
          {
            "q": "¿Es de código abierto?",
            "a": "No. El repositorio de GitHub solo contiene los instaladores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Braina encaja con quien quiere control por voz, dictado y modelos locales en un solo programa de pago y acepta que sea cerrado. Solo para chat local gratuito, Jan o LM Studio son más sencillos; solo para dictar, Handy es gratis y abierto."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto](https://www.brainasoft.com/braina/) · [Descarga y precios](https://www.brainasoft.com/braina/download.html) · [Condiciones](https://www.brainasoft.com/braina/terms.html)",
          "[Modelos locales](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[Archivos publicados](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Asistentes de IA locales para Windows](/es/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Apps de dictado sin conexión para Windows](/es/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Reseña de Jan](/es/power-local-llm/jan-review)",
          "[Reseña de OpenWhispr](/es/power-local-llm/openwhispr-review)",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-fr.webp",
    "title": "Braina : commande vocale, dictée et modèles locaux sur PC",
    "seoTitle": "Braina avis : commande vocale, dictée et IA locale",
    "intro": "Braina est un assistant de bureau de Brainasoft qui obéit à la voix, saisit ce que vous dictez et discute avec des modèles de langage locaux ou dans le cloud. L’installateur Windows est la version 3.46 du 8 septembre 2026 ; un fichier macOS numéroté 3.471 a été mis en ligne le 23 novembre 2026 ([fichiers publiés](https://github.com/brainasoft/braina/releases)). PromptQuorum a lu les pages de l’éditeur le 1er janvier 2027 sans installer ni lancer le programme.",
    "metaDescription": "Avis Braina : commandes vocales, dictée, transcription et modèles locaux sur Windows et macOS. Ce qui est gratuit, payant et ce qui passe en ligne.",
    "twitterDescription": "Braina réunit commande vocale, dictée, chat sur documents et modèles locaux dans un programme pour Windows et macOS.",
    "audience": "Pour les utilisateurs de Windows et de Mac qui veulent piloter l’ordinateur et dicter à la voix, avec des modèles locaux en option",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina avis",
    "targetKeywords": [
      "braina avis",
      "braina",
      "braina ai",
      "brainasoft braina",
      "assistant vocal windows",
      "logiciel de dictée windows",
      "braina llm local",
      "prix braina pro"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Braina est un assistant de bureau piloté à la voix pour Windows et macOS, avec IA locale et cloud.** **L’offre gratuite Lite couvre les commandes et les modèles locaux ; la dictée exige une offre payante.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Braina fonctionne-t-il sur votre ordinateur ?",
        "answer": "En partie. Les modèles locaux, la transcription de fichiers et l’index des documents peuvent tourner sur la machine ; les modèles cloud, la mémoire persistante et une partie de la reconnaissance vocale demandent une connexion.",
        "bullets": [
          "Commandes vocales et macros.",
          "Dictée dans les offres payantes.",
          "Modèles locaux via Ollama intégré."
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
        "label": "Avant d’installer Braina",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Braina ?",
        "anchor": "what-is-braina"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Local ou cloud",
        "anchor": "privacy"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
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
            "text": "Braina est un logiciel propriétaire pour Windows et macOS qui réunit commandes vocales, dictée, transcription et chat avec des modèles."
          },
          {
            "type": "plain-terms",
            "text": "Vous parlez à l’ordinateur et il écrit, cherche, ouvre ou répond."
          }
        ],
        "items": [
          "Suivi : le fichier daté le plus récent est du 23 novembre 2026.",
          "Offres : Lite est gratuite ; le payant commence à 99 US$ par an.",
          "Éditeur : Brainasoft, Ahmedabad, Gujarat, Inde ([conditions](https://www.brainasoft.com/braina/terms.html)).",
          "Les applications Android et iOS servent de micro sans fil pour le PC."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Braina",
        "content": "**Vérifiez quatre points : la licence pour le travail, l’offre nécessaire à votre système, ce qui passe en ligne et la source du téléchargement.**",
        "items": [
          "Les [conditions d’utilisation](https://www.brainasoft.com/braina/terms.html) réservent le logiciel à un usage non commercial sauf achat d’une licence commerciale, et précisent que les achats ne sont pas remboursables.",
          "L’offre gratuite cite Windows ou macOS, mais l’offre Pro à 99 US$ est réservée à Windows ; macOS apparaît à partir de Pro Plus ([page de téléchargement](https://www.brainasoft.com/braina/download.html)).",
          "Selon les [conditions](https://www.brainasoft.com/braina/terms.html), Braina utilise des systèmes de reconnaissance vocale tiers. La page annonce une dictée « en ligne et hors ligne » : vérifiez le moteur choisi avant de dicter un contenu sensible.",
          "Brainasoft a publié une [alerte sur de faux sites Braina](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/) ; passez par le domaine de l’éditeur."
        ],
        "note": "Lu le 1er janvier 2027."
      },
      "overview": {
        "id": "what-is-braina",
        "title": "Qu’est-ce que Braina ?",
        "content": [
          "**Braina regroupe plusieurs tâches dans une fenêtre : commandes vocales et macros clavier, saisie vocale dans d’autres logiciels, transcription de fichiers audio et vidéo, chat avec des documents et des pages web, lecture à voix haute.**",
          "Pour le chat local, il télécharge des modèles au format Ollama ou GGUF ; son guide suggère un petit modèle comme Qwen2 1.5B sur une machine modeste ([guide](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html))."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**Un seul téléchargement sert à toutes les offres ; une clé de série débloque les payantes.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Détails": "[Téléchargement de Braina](https://www.brainasoft.com/braina/download.html), Windows 10 ou 11 en 64 bits"
          },
          {
            "Élément": "macOS",
            "Détails": "Mac Apple Silicon, même page"
          },
          {
            "Élément": "Android / iOS",
            "Détails": "Applications de télécommande du programme de bureau, pas des assistants autonomes"
          },
          {
            "Élément": "Site web",
            "Détails": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "Incluse dans les [conditions d’utilisation](https://www.brainasoft.com/braina/terms.html)"
          }
        ],
        "note": "L’éditeur indique au moins 1,1 Go d’espace disque et conseille 2,5 GHz avec 8 threads pour les modèles locaux."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local ou cloud",
        "content": "**Braina mêle traitement local et en ligne.** Selon l’éditeur, les conversations avec les modèles locaux restent sur l’appareil, LocalLibrary indexe les documents en local et la transcription de fichiers audio fonctionne hors ligne. Les modèles cloud d’OpenAI, d’Anthropic, de Google et de xAI envoient vos requêtes à un service ; Brainasoft dit qu’elles ne servent pas à l’entraînement. La [page mémoire](https://www.brainasoft.com/braina/artificial-brain.html) indique que la mémoire persistante exige internet et les moteurs d’IA de Braina. La partie confidentialité des conditions prévoit la collecte d’informations système, comme le système d’exploitation, et indique que des données non identifiantes peuvent être communiquées à des tiers à des fins marketing.",
        "callouts": [
          {
            "type": "note",
            "text": "Ces informations viennent des documents de l’éditeur, pas d’une analyse du trafic réseau."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": "**Ces fonctions viennent des pages et du dépôt de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Commandes vocales** pour ouvrir des fichiers, créer des rappels, chercher et automatiser des frappes.",
          "**Dictée** dans d’autres logiciels en environ 90 langues selon le tableau des offres (payant).",
          "**Transcription de fichiers** sur CPU ou GPU ; l’éditeur indique de 270 Mo à 3,7 Go de RAM selon le modèle.",
          "**LocalLibrary** pour discuter avec vos documents."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Prix et licence",
        "content": "**Lite est gratuite ; les offres payantes sont des licences à durée limitée.**",
        "items": [
          "Pro : 99 US$ pour 1 an sur un PC Windows ; ajoute la dictée ([tarifs](https://www.brainasoft.com/braina/download.html)).",
          "Pro Plus : 199 US$ pour 2 ans sur deux ordinateurs, avec macOS.",
          "Pro Ultra : 299 US$ pour 3 ans sur trois ordinateurs.",
          "La transcription vidéo exige Pro ; les fonctions cloud consomment des crédits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prix et conditions publiés au 1er janvier 2027 ; ils peuvent changer. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit",
            "Différence principale": "Chat local gratuit, sans commande vocale"
          },
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit",
            "Différence principale": "Lanceur de modèles gratuit avec mode serveur"
          },
          {
            "Application": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "Plateformes": "macOS, Windows, Linux, iOS",
            "Prix / licence": "Offres gratuites et payantes",
            "Différence principale": "Dictée et notes de réunion open source"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Dictée seule, open source et entièrement locale"
          }
        ],
        "note": "Données de l’annuaire PromptQuorum. Aucune de ces applications n’a été testée face à Braina."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Braina est-il gratuit ?",
            "a": "L’offre Lite oui, pour un usage personnel non commercial et sans dictée."
          },
          {
            "q": "Fonctionne-t-il sans internet ?",
            "a": "Selon l’éditeur, les modèles locaux, la transcription audio et le chat local sur documents. Pas les modèles cloud ni la mémoire."
          },
          {
            "q": "Est-il open source ?",
            "a": "Non. Le dépôt GitHub ne contient que les fichiers d’installation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Braina convient à qui veut commande vocale, dictée et modèles locaux dans un seul programme payant et accepte un code fermé. Pour un simple chat local gratuit, Jan ou LM Studio sont plus simples ; pour la seule dictée, Handy est gratuit et open source."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit](https://www.brainasoft.com/braina/) · [Téléchargement et tarifs](https://www.brainasoft.com/braina/download.html) · [Conditions](https://www.brainasoft.com/braina/terms.html)",
          "[Modèles locaux](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[Fichiers publiés](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Assistants IA locaux pour Windows](/fr/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Applications de dictée hors ligne pour Windows](/fr/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Avis Jan](/fr/power-local-llm/jan-review)",
          "[Avis OpenWhispr](/fr/power-local-llm/openwhispr-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-ja.webp",
    "title": "Brainaレビュー：PCで使う音声操作とローカルモデル",
    "seoTitle": "Brainaレビュー：音声操作・口述入力とローカルAI",
    "intro": "BrainaはBrainasoft社のデスクトップアシスタントで、音声コマンドを受け付け、口述を入力し、ローカルやクラウドの言語モデルと会話できます。Windows用インストーラーは2026年9月8日のバージョン3.46で、2026年11月23日には3.471と番号の付いたmacOS用ファイルが公開されました（[配布ファイル](https://github.com/brainasoft/braina/releases)）。PromptQuorumは2027年1月1日に開発元のページを読みましたが、インストールや実行はしていません。",
    "metaDescription": "Brainaレビュー：WindowsとmacOSの音声コマンド、口述入力、文字起こし、ローカルモデル。無料の範囲、有料の内容、通信が必要な機能を解説します。",
    "twitterDescription": "Brainaは音声操作、口述入力、文書チャット、ローカルモデルを1つにまとめたWindows/macOS向けソフトです。",
    "audience": "声でパソコンを操作して口述したい、必要に応じてローカルモデルも使いたいWindows・Macユーザー",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina レビュー",
    "targetKeywords": [
      "braina レビュー",
      "braina",
      "braina ai",
      "brainasoft braina",
      "windows 音声アシスタント",
      "windows 音声入力ソフト",
      "braina ローカルllm",
      "braina pro 価格"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Brainaは、ローカルとクラウドのAIを使える、WindowsとmacOS向けの音声操作デスクトップアシスタントです。** **無料のLiteではコマンドとローカルモデルが使え、口述入力は有料です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Brainaは自分のパソコン内で動きますか？",
        "answer": "一部は動きます。ローカルモデル、ファイル文字起こし、文書の索引は端末内で実行できます。クラウドモデル、永続メモリ、一部の音声認識は通信が必要です。",
        "bullets": [
          "音声コマンドとマクロ。",
          "口述入力は有料プラン。",
          "同梱のOllamaでローカルモデル。"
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
        "label": "Brainaをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Brainaとは？",
        "anchor": "what-is-braina"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "ローカルかクラウドか",
        "anchor": "privacy"
      },
      {
        "label": "開発元が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "価格とライセンス",
        "anchor": "price"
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
            "text": "Brainaは音声コマンド、口述入力、文字起こし、モデルとのチャットをまとめた、WindowsとmacOS向けの非公開ソースのソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "パソコンに話しかけると、入力、検索、起動、回答をしてくれます。"
          }
        ],
        "items": [
          "更新状況：日付のある最新ファイルは2026年11月23日のものです。",
          "プラン：Liteは無料、有料は年99米ドルから。",
          "開発元：Brainasoft（インド・グジャラート州アーメダバード、[利用規約](https://www.brainasoft.com/braina/terms.html)）。",
          "Android・iOSアプリはPC用のワイヤレスマイクとして働きます。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Brainaをインストールする前に",
        "content": "**確認点は4つ：業務利用のライセンス、OSに必要なプラン、通信の有無、入手元です。**",
        "items": [
          "[利用規約](https://www.brainasoft.com/braina/terms.html)では、商用ライセンスを購入しない限り非商用利用のみとされ、購入は返金不可とされています。",
          "無料プランはWindowsまたはmacOSと記載されていますが、99米ドルのProはWindows専用で、macOS対応はPro Plusから記載されています（[ダウンロードページ](https://www.brainasoft.com/braina/download.html)）。",
          "[利用規約](https://www.brainasoft.com/braina/terms.html)にはサードパーティの音声認識を使うとあります。ページは口述入力を「オンライン・オフライン」と案内しているため、機微な内容の前に選択中のエンジンを確認してください。",
          "Brainasoftは[偽のBrainaサイトへの注意喚起](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/)を出しています。開発元のドメインを使ってください。"
        ],
        "note": "2027年1月1日に確認。"
      },
      "overview": {
        "id": "what-is-braina",
        "title": "Brainaとは？",
        "content": [
          "**Brainaは1つの画面で複数の作業をこなします。音声コマンドとキーボードマクロ、他のソフトへの音声入力、音声・動画ファイルの文字起こし、文書やWebページとのチャット、読み上げです。**",
          "ローカルチャットではOllamaやGGUF形式のモデルを取得します。性能の低いPCにはQwen2 1.5Bのような小型モデルを案内しています（[ガイド](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html)）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**全プラン共通のデスクトップ版を入手し、有料機能はシリアルキーで有効化します。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": "[Brainaのダウンロード](https://www.brainasoft.com/braina/download.html)、64ビット版Windows 10/11"
          },
          {
            "項目": "macOS",
            "内容": "Apple Silicon搭載Mac、同じページ"
          },
          {
            "項目": "Android / iOS",
            "内容": "デスクトップ版を遠隔操作するアプリで、単体のアシスタントではありません"
          },
          {
            "項目": "公式サイト",
            "内容": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[利用規約](https://www.brainasoft.com/braina/terms.html)内に記載"
          }
        ],
        "note": "開発元は1.1GB以上の空き容量を挙げ、ローカルモデルには2.5GHz・8スレッドを推奨しています。"
      },
      "privacy": {
        "id": "privacy",
        "title": "ローカルかクラウドか",
        "content": "**Brainaは端末内処理とオンライン処理を併用します。** 開発元によると、ローカルモデルとの会話は端末に残り、LocalLibraryは文書を端末内で索引化し、音声ファイルの文字起こしはオフラインで動きます。OpenAI、Anthropic、Google、xAIのクラウドモデルでは入力がサービスに送られ、Brainasoftは学習に使わないとしています。[メモリの説明](https://www.brainasoft.com/braina/artificial-brain.html)では、永続メモリにはインターネット接続とBraina独自のAIエンジンが必要です。規約のプライバシー欄は、OSなどのシステム情報を収集する場合があること、個人を特定しない情報をマーケティング目的で第三者に提供する場合があることを述べています。",
        "callouts": [
          {
            "type": "note",
            "text": "開発元の資料を読んだ内容であり、通信内容を監視した結果ではありません。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "開発元が説明する機能",
        "content": "**以下の機能は開発元のページとリポジトリに基づくもので、当サイトでは検証していません。**",
        "items": [
          "**音声コマンド**でファイルを開く、リマインダー、検索、キー操作の自動化。",
          "**口述入力**はプラン表では約90言語（有料）。",
          "**ファイル文字起こし**はCPU/GPU対応。必要RAMはモデルにより270MB〜3.7GB。",
          "**LocalLibrary**で自分の文書と対話。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "価格とライセンス",
        "content": "**Liteは無料、有料プランは期間限定のライセンスです。**",
        "items": [
          "Pro：Windows 1台で1年99米ドル。口述入力が加わります（[価格](https://www.brainasoft.com/braina/download.html)）。",
          "Pro Plus：2台で2年199米ドル。macOS対応。",
          "Pro Ultra：3台で3年299米ドル。",
          "動画の文字起こしはProが必要で、クラウド機能はクレジットを消費します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "価格と条件は2027年1月1日時点の公開情報で、変更される場合があります。法的助言ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料",
            "主な違い": "音声操作はない無料のローカルチャット"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料",
            "主な違い": "サーバー機能を持つ無料のモデル実行ソフト"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応OS": "macOS, Windows, Linux, iOS",
            "価格・ライセンス": "無料版と有料版",
            "主な違い": "オープンソースの口述入力と議事録"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "完全ローカルの口述入力専用"
          }
        ],
        "note": "PromptQuorumディレクトリの登録情報です。Brainaとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Brainaは無料ですか？",
            "a": "Liteは個人の非商用利用なら無料ですが、口述入力はありません。"
          },
          {
            "q": "ネットなしで使えますか？",
            "a": "開発元によるとローカルモデル、音声ファイルの文字起こし、ローカル文書チャットは可能です。クラウドモデルとメモリは不可です。"
          },
          {
            "q": "オープンソースですか？",
            "a": "いいえ。GitHubには配布ファイルがあるだけです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Brainaは、音声操作、口述入力、ローカルモデルを1つの有料ソフトで使いたく、非公開ソースを許容できる人向けです。無料のローカルチャットだけならJanやLM Studio、口述入力だけなら無料でオープンソースのHandyが手軽です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[製品ページ](https://www.brainasoft.com/braina/) · [ダウンロードと価格](https://www.brainasoft.com/braina/download.html) · [利用規約](https://www.brainasoft.com/braina/terms.html)",
          "[ローカルモデル](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[配布ファイル](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Windows向けローカルAIアシスタント](/ja/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Windows向けオフライン音声入力アプリ](/ja/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Janレビュー](/ja/power-local-llm/jan-review)",
          "[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-pt.webp",
    "title": "Braina: controle por voz, ditado e modelos locais no PC",
    "seoTitle": "Braina review: controle por voz, ditado e IA local",
    "intro": "O Braina é um assistente de desktop da Brainasoft que atende comandos de voz, digita o que você dita e conversa com modelos de linguagem locais ou em nuvem. O instalador para Windows é a versão 3.46, de 8 de setembro de 2026; um arquivo para macOS numerado 3.471 foi publicado em 23 de novembro de 2026 ([arquivos publicados](https://github.com/brainasoft/braina/releases)). A PromptQuorum leu as páginas do fabricante em 1 de janeiro de 2027 e não instalou nem executou o programa.",
    "metaDescription": "Review do Braina: comandos de voz, ditado, transcrição e modelos locais no Windows e macOS. O que é grátis, o que é pago e o que usa a internet.",
    "twitterDescription": "O Braina reúne controle por voz, ditado, chat com documentos e modelos locais em um programa para Windows e macOS.",
    "audience": "Usuários de Windows e Mac que querem comandar o computador e ditar por voz, com opção de modelos locais",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina review",
    "targetKeywords": [
      "braina review",
      "braina",
      "braina ai",
      "brainasoft braina",
      "assistente de voz windows",
      "programa de ditado windows",
      "braina llm local",
      "preço braina pro"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Braina é um assistente de desktop comandado por voz para Windows e macOS, com IA local e em nuvem.** **O plano grátis Lite cobre comandos e modelos locais; o ditado exige plano pago.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Braina funciona no próprio computador?",
        "answer": "Em parte. Modelos locais, transcrição de arquivos e índice de documentos podem rodar na máquina; modelos em nuvem, memória persistente e parte do reconhecimento de voz precisam de conexão.",
        "bullets": [
          "Comandos de voz e macros.",
          "Ditado nos planos pagos.",
          "Modelos locais pelo Ollama incluído."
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
        "label": "Antes de instalar o Braina",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Braina?",
        "anchor": "what-is-braina"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Local ou nuvem",
        "anchor": "privacy"
      },
      {
        "label": "Recursos descritos pelo fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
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
            "text": "O Braina é um programa de código fechado para Windows e macOS que une comandos de voz, ditado, transcrição e chat com modelos."
          },
          {
            "type": "plain-terms",
            "text": "Você fala com o computador e ele digita, pesquisa, abre coisas ou responde."
          }
        ],
        "items": [
          "Manutenção: o arquivo datado mais recente é de 23 de novembro de 2026.",
          "Planos: o Lite é grátis; os pagos começam em US$ 99 por ano.",
          "Fabricante: Brainasoft, Ahmedabad, Gujarat, Índia ([termos](https://www.brainasoft.com/braina/terms.html)).",
          "Os apps de Android e iOS funcionam como microfone sem fio do PC."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Braina",
        "content": "**Confira quatro pontos: a licença para trabalho, o plano que seu sistema exige, o que vai para a internet e de onde você baixa.**",
        "items": [
          "Os [termos](https://www.brainasoft.com/braina/terms.html) permitem apenas uso não comercial, salvo compra de licença comercial, e dizem que as compras não são reembolsáveis.",
          "O plano grátis cita Windows ou macOS, mas o Pro de US$ 99 é só para Windows; o macOS aparece a partir do Pro Plus ([página de download](https://www.brainasoft.com/braina/download.html)).",
          "Segundo os [termos](https://www.brainasoft.com/braina/terms.html), o Braina usa sistemas de reconhecimento de voz de terceiros. A página anuncia ditado “online e offline”: confira o motor escolhido antes de ditar algo sensível.",
          "A Brainasoft publicou um [alerta sobre sites falsos do Braina](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/); use o domínio do fabricante."
        ],
        "note": "Lido em 1 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-braina",
        "title": "O que é o Braina?",
        "content": [
          "**O Braina junta várias tarefas em uma janela: comandos de voz e macros de teclado, fala para texto em outros programas, transcrição de áudio e vídeo, chat com documentos e páginas e leitura em voz alta.**",
          "Para o chat local ele baixa modelos em formato Ollama ou GGUF; o guia sugere um modelo pequeno como o Qwen2 1.5B em máquinas modestas ([guia](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html))."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Um único download serve a todos os planos; uma chave de série libera os pagos.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Detalhes": "[Download do Braina](https://www.brainasoft.com/braina/download.html), Windows 10 ou 11 de 64 bits"
          },
          {
            "Item": "macOS",
            "Detalhes": "Macs com Apple Silicon, mesma página"
          },
          {
            "Item": "Android / iOS",
            "Detalhes": "Apps de controle remoto do programa de desktop, não assistentes independentes"
          },
          {
            "Item": "Site",
            "Detalhes": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "Incluída nos [termos de uso](https://www.brainasoft.com/braina/terms.html)"
          }
        ],
        "note": "O fabricante pede ao menos 1,1 GB de disco e recomenda 2,5 GHz com 8 threads para modelos locais."
      },
      "privacy": {
        "id": "privacy",
        "title": "Local ou nuvem",
        "content": "**O Braina mistura processamento local e online.** Segundo o fabricante, conversas com modelos locais ficam no aparelho, o LocalLibrary indexa documentos localmente e a transcrição de áudio funciona offline. Os modelos em nuvem da OpenAI, Anthropic, Google e xAI enviam o que você escreve a um serviço; a Brainasoft diz que não é usado para treinamento. A [página de memória](https://www.brainasoft.com/braina/artificial-brain.html) diz que a memória persistente exige internet e os motores de IA do próprio Braina. A parte de privacidade dos termos prevê a coleta de dados do sistema, como o sistema operacional, e diz que informações que não identificam você podem ser repassadas a terceiros para marketing.",
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura do material do fabricante, não de monitoramento do tráfego de rede."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo fabricante",
        "content": "**Estes recursos vêm das páginas e do repositório do fabricante; nenhum foi testado aqui.**",
        "items": [
          "**Comandos de voz** para abrir arquivos, criar lembretes, pesquisar e automatizar teclas.",
          "**Ditado** em outros programas em cerca de 90 idiomas segundo a tabela de planos (pago).",
          "**Transcrição de arquivos** em CPU ou GPU; o fabricante cita de 270 MB a 3,7 GB de RAM conforme o modelo.",
          "**LocalLibrary** para conversar com seus documentos."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preço e licença",
        "content": "**O Lite é grátis; os planos pagos são licenças por prazo determinado.**",
        "items": [
          "Pro: US$ 99 por 1 ano em um PC Windows; inclui ditado ([preços](https://www.brainasoft.com/braina/download.html)).",
          "Pro Plus: US$ 199 por 2 anos em dois computadores, com macOS.",
          "Pro Ultra: US$ 299 por 3 anos em três computadores.",
          "Transcrever vídeo exige o Pro; recursos em nuvem consomem créditos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Preços e condições publicados em 1 de janeiro de 2027; podem mudar. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis",
            "Principal diferença": "Chat local grátis, sem controle por voz"
          },
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis",
            "Principal diferença": "Executor de modelos grátis com modo servidor"
          },
          {
            "App": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Plataformas": "macOS, Windows, Linux, iOS",
            "Preço / licença": "Planos grátis e pagos",
            "Principal diferença": "Ditado e notas de reunião de código aberto"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Só ditado, aberto e totalmente local"
          }
        ],
        "note": "Dados do diretório da PromptQuorum. Nenhum destes apps foi testado contra o Braina."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Braina é grátis?",
            "a": "O plano Lite é, para uso pessoal não comercial e sem ditado."
          },
          {
            "q": "Funciona sem internet?",
            "a": "Segundo o fabricante, modelos locais, transcrição de áudio e chat local com documentos. Modelos em nuvem e memória, não."
          },
          {
            "q": "É de código aberto?",
            "a": "Não. O repositório no GitHub traz só os arquivos de instalação."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Braina serve a quem quer controle por voz, ditado e modelos locais em um único programa pago e aceita código fechado. Só para chat local grátis, Jan ou LM Studio são mais simples; só para ditar, o Handy é grátis e aberto."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto](https://www.brainasoft.com/braina/) · [Download e preços](https://www.brainasoft.com/braina/download.html) · [Termos](https://www.brainasoft.com/braina/terms.html)",
          "[Modelos locais](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[Arquivos publicados](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Assistentes de IA locais para Windows](/pt/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Apps de ditado offline para Windows](/pt/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Review do Jan](/pt/power-local-llm/jan-review)",
          "[Review do OpenWhispr](/pt/power-local-llm/openwhispr-review)",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-ar.webp",
    "title": "مراجعة Braina: التحكم الصوتي والنماذج المحلية على الحاسوب",
    "seoTitle": "مراجعة Braina: تحكم صوتي وإملاء ونماذج ذكاء محلية",
    "intro": "Braina مساعد لسطح المكتب من Brainasoft ينفّذ الأوامر الصوتية ويكتب ما تمليه ويحاور نماذج لغوية محلية أو سحابية. مثبّت ويندوز هو الإصدار 3.46 بتاريخ 8 سبتمبر 2026، ورُفع ملف لنظام macOS برقم 3.471 في 23 نوفمبر 2026 ([ملفات الإصدارات](https://github.com/brainasoft/braina/releases)). قرأت PromptQuorum صفحات المطوّر في 1 يناير 2027 ولم تثبّت البرنامج أو تشغّله.",
    "metaDescription": "مراجعة Braina: أوامر صوتية وإملاء وتفريغ ملفات ونماذج محلية على ويندوز وmacOS. ما المجاني وما المدفوع وما الذي يحتاج إلى الإنترنت.",
    "twitterDescription": "يجمع Braina التحكم الصوتي والإملاء والدردشة مع المستندات والنماذج المحلية في برنامج واحد لويندوز وmacOS.",
    "audience": "لمستخدمي ويندوز وماك الراغبين في التحكم بالحاسوب والإملاء بالصوت مع إمكانية استخدام نماذج محلية",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina مراجعة",
    "targetKeywords": [
      "braina مراجعة",
      "braina",
      "braina ai",
      "brainasoft braina",
      "مساعد صوتي ويندوز",
      "برنامج إملاء ويندوز",
      "braina نموذج محلي",
      "سعر braina pro"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Braina مساعد صوتي لسطح المكتب على ويندوز وmacOS يعمل بالذكاء الاصطناعي المحلي والسحابي.** **تشمل خطة Lite المجانية الأوامر والنماذج المحلية، أما الإملاء فيحتاج إلى خطة مدفوعة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Braina على حاسوبك؟",
        "answer": "جزئيًا. يمكن للنماذج المحلية وتفريغ الملفات وفهرسة المستندات أن تعمل على الجهاز، أما النماذج السحابية والذاكرة الدائمة وبعض التعرّف على الصوت فتحتاج إلى اتصال.",
        "bullets": [
          "أوامر صوتية ووحدات ماكرو.",
          "الإملاء ضمن الخطط المدفوعة.",
          "نماذج محلية عبر Ollama المرفق."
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
        "label": "قبل تثبيت Braina",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Braina؟",
        "anchor": "what-is-braina"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "محلي أم سحابي",
        "anchor": "privacy"
      },
      {
        "label": "الميزات كما يصفها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Braina برنامج مغلق المصدر لويندوز وmacOS يجمع الأوامر الصوتية والإملاء والتفريغ والدردشة مع النماذج."
          },
          {
            "type": "plain-terms",
            "text": "تتحدث إلى الحاسوب فيكتب أو يبحث أو يفتح البرامج أو يجيب."
          }
        ],
        "items": [
          "الصيانة: أحدث ملف مؤرَّخ يعود إلى 23 نوفمبر 2026.",
          "الخطط: Lite مجانية، والمدفوعة تبدأ من 99 دولارًا أمريكيًا للسنة.",
          "المطوّر: Brainasoft، أحمد آباد، غوجارات، الهند ([الشروط](https://www.brainasoft.com/braina/terms.html)).",
          "تطبيقات أندرويد وiOS تعمل ميكروفونًا لاسلكيًا للحاسوب."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Braina",
        "content": "**تحقّق من أربعة أمور: ترخيص الاستخدام في العمل، والخطة اللازمة لنظامك، وما يتصل بالإنترنت، ومصدر التنزيل.**",
        "items": [
          "تسمح [شروط الاستخدام](https://www.brainasoft.com/braina/terms.html) بالاستخدام غير التجاري فقط ما لم تشترِ رخصة تجارية، وتنص على أن المشتريات غير قابلة للاسترداد.",
          "تذكر الخطة المجانية ويندوز أو macOS، لكن خطة Pro بسعر 99 دولارًا مخصصة لويندوز فقط، ويظهر دعم macOS ابتداءً من Pro Plus ([صفحة التنزيل](https://www.brainasoft.com/braina/download.html)).",
          "تقول [الشروط](https://www.brainasoft.com/braina/terms.html) إن Braina يستخدم أنظمة تعرّف صوتي من أطراف ثالثة. وتعلن الصفحة عن إملاء «متصلًا ودون اتصال»، فتحقّق من المحرك المختار قبل إملاء أي محتوى حساس.",
          "نشرت Brainasoft [تنبيهًا من مواقع Braina المزيفة](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/)، فاستخدم نطاق المطوّر."
        ],
        "note": "قُرئت في 1 يناير 2027."
      },
      "overview": {
        "id": "what-is-braina",
        "title": "ما هو Braina؟",
        "content": [
          "**يجمع Braina عدة مهام في نافذة واحدة: الأوامر الصوتية وماكرو لوحة المفاتيح، وتحويل الكلام إلى نص داخل برامج أخرى، وتفريغ ملفات الصوت والفيديو، والدردشة مع المستندات وصفحات الويب، وقراءة النص.**",
          "وللدردشة المحلية ينزّل نماذج بصيغة Ollama أو GGUF، ويقترح دليله نموذجًا صغيرًا مثل Qwen2 1.5B للأجهزة الضعيفة ([الدليل](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html))."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**تنزيل واحد لسطح المكتب يخدم كل الخطط، ويفعّل مفتاح تسلسلي المزايا المدفوعة.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "ويندوز",
            "التفاصيل": "[تنزيل Braina](https://www.brainasoft.com/braina/download.html)، ويندوز 10 أو 11 بمعمارية 64 بت"
          },
          {
            "البند": "macOS",
            "التفاصيل": "أجهزة ماك بمعالج Apple Silicon من الصفحة نفسها"
          },
          {
            "البند": "أندرويد / iOS",
            "التفاصيل": "تطبيقات للتحكم عن بعد ببرنامج سطح المكتب وليست مساعدًا مستقلًا"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "مضمّنة في [شروط الاستخدام](https://www.brainasoft.com/braina/terms.html)"
          }
        ],
        "note": "يذكر المطوّر 1.1 غيغابايت على الأقل من مساحة القرص، وينصح بمعالج 2.5 غيغاهرتز بثمانية خيوط للنماذج المحلية."
      },
      "privacy": {
        "id": "privacy",
        "title": "محلي أم سحابي",
        "content": "**يمزج Braina بين المعالجة المحلية والمتصلة.** بحسب المطوّر، تبقى المحادثات مع النماذج المحلية على الجهاز، ويفهرس LocalLibrary المستندات محليًا، ويعمل تفريغ الملفات الصوتية دون إنترنت. أما النماذج السحابية من OpenAI وAnthropic وGoogle وxAI فترسل ما تكتبه إلى خدمة خارجية، وتقول Brainasoft إنه لا يُستخدم للتدريب. وتشير [صفحة الذاكرة](https://www.brainasoft.com/braina/artificial-brain.html) إلى أن الذاكرة الدائمة تحتاج إلى الإنترنت ومحركات Braina. وينص قسم الخصوصية في الشروط على احتمال جمع معلومات عن النظام مثل نظام التشغيل، وعلى أن معلومات لا تحدد هويتك قد تُمرَّر إلى أطراف أخرى لأغراض التسويق.",
        "callouts": [
          {
            "type": "note",
            "text": "هذه المعلومات من قراءة مواد المطوّر، لا من مراقبة حركة الشبكة."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يصفها المطوّر",
        "content": "**هذه الوظائف مأخوذة من صفحات المطوّر ومستودعه، ولم يُختبر أيٌّ منها هنا.**",
        "items": [
          "**أوامر صوتية** لفتح الملفات وضبط التذكيرات والبحث وأتمتة ضغطات المفاتيح.",
          "**الإملاء** في برامج أخرى بنحو 90 لغة وفق جدول الخطط (مدفوع).",
          "**تفريغ الملفات** على المعالج أو بطاقة الرسوميات، ويذكر المطوّر من 270 ميغابايت إلى 3.7 غيغابايت من الذاكرة بحسب النموذج.",
          "**LocalLibrary** للحوار مع مستنداتك."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": "**خطة Lite مجانية، والخطط المدفوعة رخص محددة المدة.**",
        "items": [
          "Pro: 99 دولارًا أمريكيًا لسنة على حاسوب ويندوز واحد، وتضيف الإملاء ([الأسعار](https://www.brainasoft.com/braina/download.html)).",
          "Pro Plus: 199 دولارًا لسنتين على حاسوبين، مع دعم macOS.",
          "Pro Ultra: 299 دولارًا لثلاث سنوات على ثلاثة أجهزة.",
          "تفريغ الفيديو يتطلب Pro، والمزايا السحابية تستهلك رصيدًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "الأسعار والشروط كما نُشرت في 1 يناير 2027 وقد تتغير. هذا ليس استشارة قانونية."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني",
            "الفرق الأبرز": "دردشة محلية مجانية دون تحكم صوتي"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني",
            "الفرق الأبرز": "مشغّل نماذج مجاني مع وضع خادم"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "المنصات": "macOS, Windows, Linux, iOS",
            "السعر / الترخيص": "خطط مجانية ومدفوعة",
            "الفرق الأبرز": "إملاء وملاحظات اجتماعات مفتوحة المصدر"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "إملاء فقط، مفتوح المصدر ومحلي بالكامل"
          }
        ],
        "note": "البيانات من دليل PromptQuorum. لم يُختبر أيٌّ من هذه التطبيقات مقارنةً بـ Braina."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Braina مجاني؟",
            "a": "خطة Lite مجانية للاستخدام الشخصي غير التجاري ومن دون إملاء."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "بحسب المطوّر تعمل النماذج المحلية وتفريغ الصوت والدردشة المحلية مع المستندات، بخلاف النماذج السحابية والذاكرة."
          },
          {
            "q": "هل هو مفتوح المصدر؟",
            "a": "لا. يحوي مستودع GitHub ملفات التثبيت فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Braina من يريد التحكم الصوتي والإملاء والنماذج المحلية في برنامج مدفوع واحد ويقبل أن يكون مغلق المصدر. للدردشة المحلية المجانية وحدها يُعدّ Jan أو LM Studio أبسط، وللإملاء وحده فإن Handy مجاني ومفتوح المصدر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المنتج](https://www.brainasoft.com/braina/) · [التنزيل والأسعار](https://www.brainasoft.com/braina/download.html) · [الشروط](https://www.brainasoft.com/braina/terms.html)",
          "[النماذج المحلية](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[ملفات الإصدارات](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مساعدات الذكاء الاصطناعي المحلية لويندوز](/ar/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[تطبيقات الإملاء دون إنترنت لويندوز](/ar/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[مراجعة Jan](/ar/power-local-llm/jan-review)",
          "[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-zh.webp",
    "title": "Braina 评测：电脑上的语音控制与本地模型",
    "seoTitle": "Braina 评测：语音控制、听写与本地 AI 模型",
    "intro": "Braina 是 Brainasoft 的桌面助手，可接收语音指令、输入口述内容，并与本地或云端语言模型对话。Windows 安装包为 2026年9月8日的 3.46 版；编号 3.471 的 macOS 文件于 2026年11月23日上传（[发布文件](https://github.com/brainasoft/braina/releases)）。PromptQuorum 于 2027年1月1日阅读了开发方页面，未安装或运行该软件。",
    "metaDescription": "Braina 评测：Windows 与 macOS 上的语音指令、听写、文件转写和本地模型。本文说明哪些功能免费、哪些收费，以及哪些功能需要联网。",
    "twitterDescription": "Braina 把语音控制、听写、文档问答和本地模型集中到一个 Windows/macOS 软件中。",
    "audience": "希望用语音操控电脑和听写、并可选用本地模型的 Windows 与 Mac 用户",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina 评测",
    "targetKeywords": [
      "braina 评测",
      "braina",
      "braina ai",
      "brainasoft braina",
      "windows 语音助手",
      "windows 听写软件",
      "braina 本地大模型",
      "braina pro 价格"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Braina 是适用于 Windows 和 macOS 的语音驱动桌面助手，支持本地与云端 AI。** **免费的 Lite 版包含语音指令和本地模型，听写需要付费版。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Braina 能在自己的电脑上运行吗？",
        "answer": "部分可以。本地模型、文件转写和文档索引可在本机运行；云端模型、持久记忆和部分语音识别需要联网。",
        "bullets": [
          "语音指令与宏。",
          "听写功能在付费版中。",
          "内置 Ollama 运行本地模型。"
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
        "label": "安装 Braina 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Braina？",
        "anchor": "what-is-braina"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "本地还是云端",
        "anchor": "privacy"
      },
      {
        "label": "开发方描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "价格与许可证",
        "anchor": "price"
      },
      {
        "label": "同类替代",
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
            "text": "Braina 是一款闭源的 Windows 与 macOS 软件，集语音指令、听写、转写和模型对话于一体。"
          },
          {
            "type": "plain-terms",
            "text": "对着电脑说话，它就能打字、搜索、打开程序或回答问题。"
          }
        ],
        "items": [
          "维护情况：最新的带日期文件为 2026年11月23日。",
          "版本：Lite 免费；付费版每年 99 美元起。",
          "开发方：Brainasoft，印度古吉拉特邦艾哈迈达巴德（[条款](https://www.brainasoft.com/braina/terms.html)）。",
          "Android 和 iOS 应用用作电脑的无线麦克风。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Braina 之前",
        "content": "**请核对四点：工作用途的许可、你的系统需要哪个版本、哪些功能联网、从哪里下载。**",
        "items": [
          "[使用条款](https://www.brainasoft.com/braina/terms.html)规定：除非购买商业许可，软件仅限非商业用途；所有购买不予退款。",
          "免费版写明支持 Windows 或 macOS，但 99 美元的 Pro 版仅限 Windows；macOS 支持从 Pro Plus 起列出（[下载页](https://www.brainasoft.com/braina/download.html)）。",
          "[条款](https://www.brainasoft.com/braina/terms.html)称 Braina 使用第三方语音识别系统。页面宣传听写“在线和离线”均可，口述敏感内容前请确认当前引擎。",
          "Brainasoft 发布过[假冒 Braina 网站的警示](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/)，请认准开发方域名。"
        ],
        "note": "查阅日期：2027年1月1日。"
      },
      "overview": {
        "id": "what-is-braina",
        "title": "什么是 Braina？",
        "content": [
          "**Braina 在一个窗口里处理多种事务：语音指令与键盘宏、向其他程序语音输入、音视频文件转写、与文档和网页对话，以及朗读。**",
          "本地对话可下载 Ollama 或 GGUF 格式的模型；其指南建议性能较弱的电脑使用 Qwen2 1.5B 这类小模型（[指南](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html)）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**所有版本共用一个桌面安装包，付费功能用序列号解锁。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "Windows",
            "详情": "[Braina 下载](https://www.brainasoft.com/braina/download.html)，64 位 Windows 10 或 11"
          },
          {
            "项目": "macOS",
            "详情": "Apple Silicon Mac，同一页面"
          },
          {
            "项目": "Android / iOS",
            "详情": "用于遥控桌面程序的应用，并非独立助手"
          },
          {
            "项目": "官网",
            "详情": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "项目": "隐私政策",
            "详情": "包含在[使用条款](https://www.brainasoft.com/braina/terms.html)中"
          }
        ],
        "note": "开发方要求至少 1.1 GB 磁盘空间，并建议运行本地模型使用 2.5 GHz、8 线程处理器。"
      },
      "privacy": {
        "id": "privacy",
        "title": "本地还是云端",
        "content": "**Braina 同时使用本机处理和联网处理。** 开发方称本地模型对话留在设备上，LocalLibrary 在本机为文档建索引，音频文件转写可离线完成。OpenAI、Anthropic、Google、xAI 的云端模型会把你的输入发送到相应服务；Brainasoft 称不会用于训练。[记忆功能说明](https://www.brainasoft.com/braina/artificial-brain.html)指出持久记忆需要联网并使用 Braina 自己的 AI 引擎。条款中的隐私部分表示可能收集操作系统等系统信息，且不能识别个人身份的信息可能为营销目的提供给第三方。",
        "callouts": [
          {
            "type": "note",
            "text": "以上来自对开发方资料的阅读，并非网络流量监测结果。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发方描述的功能",
        "content": "**以下功能来自开发方的页面和代码仓库，本站未做任何测试。**",
        "items": [
          "**语音指令**：打开文件、设置提醒、搜索、自动按键。",
          "**听写**：版本对比表称约 90 种语言（付费）。",
          "**文件转写**：支持 CPU 或 GPU；按模型不同需要 270 MB 至 3.7 GB 内存。",
          "**LocalLibrary**：与自己的文档对话。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "价格与许可证",
        "content": "**Lite 版免费；付费版为限期许可。**",
        "items": [
          "Pro：99 美元/1 年，限一台 Windows 电脑，增加听写（[价格](https://www.brainasoft.com/braina/download.html)）。",
          "Pro Plus：199 美元/2 年，两台电脑，支持 macOS。",
          "Pro Ultra：299 美元/3 年，三台电脑。",
          "视频文件转写需要 Pro；云端功能消耗点数。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "价格和条款以2027年1月1日公开内容为准，可能变化。本文不构成法律建议。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类替代",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费",
            "主要区别": "免费本地对话应用，无语音控制"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费",
            "主要区别": "带服务器模式的免费模型运行器"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "macOS, Windows, Linux, iOS",
            "价格/许可证": "免费版与付费版",
            "主要区别": "开源听写与会议纪要"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "macOS, Windows, Linux",
            "价格/许可证": "免费 / MIT",
            "主要区别": "仅做听写，开源且完全本地"
          }
        ],
        "note": "数据来自 PromptQuorum 目录。这些应用均未与 Braina 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Braina 免费吗？",
            "a": "Lite 版对个人非商业用途免费，但不含听写。"
          },
          {
            "q": "没有网络能用吗？",
            "a": "开发方称本地模型、音频转写和本地文档对话可以；云端模型和记忆功能不行。"
          },
          {
            "q": "是开源软件吗？",
            "a": "不是。GitHub 仓库只提供发布文件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Braina 适合想在一个付费软件里同时获得语音控制、听写和本地模型、并接受闭源的人。只想免费本地对话，Jan 或 LM Studio 更简单；只想听写，Handy 免费且开源。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[产品页](https://www.brainasoft.com/braina/) · [下载与价格](https://www.brainasoft.com/braina/download.html) · [使用条款](https://www.brainasoft.com/braina/terms.html)",
          "[本地模型](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[发布文件](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Windows 本地 AI 个人助手推荐](/zh/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Windows 离线听写应用](/zh/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Jan 评测](/zh/power-local-llm/jan-review)",
          "[OpenWhispr 评测](/zh/power-local-llm/openwhispr-review)",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/braina-review-hero-ko.webp",
    "title": "Braina 리뷰: PC의 음성 제어와 로컬 모델",
    "seoTitle": "Braina 리뷰: 음성 제어와 로컬 AI 모델",
    "intro": "Braina는 Brainasoft의 데스크톱 비서로, 음성 명령을 받고 받아쓰기를 입력하며 로컬 또는 클라우드 언어 모델과 대화합니다. Windows 설치 파일은 2026년 9월 8일의 3.46 버전이며, 3.471 번호의 macOS 파일은 2026년 11월 23일에 올라왔습니다([배포 파일](https://github.com/brainasoft/braina/releases)). PromptQuorum은 2027년 1월 1일에 개발사 페이지를 읽었을 뿐 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Braina 리뷰: Windows와 macOS의 음성 명령, 받아쓰기, 파일 전사, 로컬 모델. 무료 범위와 유료 기능, 인터넷이 필요한 기능을 정리했습니다.",
    "twitterDescription": "Braina는 음성 제어, 받아쓰기, 문서 채팅, 로컬 모델을 하나로 묶은 Windows·macOS용 프로그램입니다.",
    "audience": "음성으로 컴퓨터를 제어하고 받아쓰며, 필요하면 로컬 모델도 쓰려는 Windows·Mac 사용자",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Braina 리뷰",
    "targetKeywords": [
      "braina 리뷰",
      "braina",
      "braina ai",
      "brainasoft braina",
      "윈도우 음성 비서",
      "윈도우 받아쓰기 프로그램",
      "braina 로컬 llm",
      "braina pro 가격"
    ],
    "current_models_mentioned": [
      "Qwen2 1.5B"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Braina는 로컬 AI와 클라우드 AI를 쓰는 Windows·macOS용 음성 구동 데스크톱 비서입니다.** **무료 Lite는 명령과 로컬 모델을 제공하며, 받아쓰기는 유료입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Braina는 내 컴퓨터에서 작동합니까?",
        "answer": "일부는 그렇습니다. 로컬 모델, 파일 전사, 문서 색인은 컴퓨터에서 실행할 수 있고, 클라우드 모델, 영구 기억, 일부 음성 인식은 연결이 필요합니다.",
        "bullets": [
          "음성 명령과 매크로.",
          "받아쓰기는 유료 요금제.",
          "내장 Ollama로 로컬 모델 실행."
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
        "label": "Braina 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Braina란?",
        "anchor": "what-is-braina"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "로컬인가 클라우드인가",
        "anchor": "privacy"
      },
      {
        "label": "개발사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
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
            "text": "Braina는 음성 명령, 받아쓰기, 전사, 모델 채팅을 합친 Windows·macOS용 비공개 소스 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "컴퓨터에 말하면 입력하고 검색하고 열어 주거나 대답합니다."
          }
        ],
        "items": [
          "유지 관리: 날짜가 확인되는 최신 파일은 2026년 11월 23일자입니다.",
          "요금제: Lite는 무료, 유료는 연 99달러(미국)부터.",
          "개발사: 인도 구자라트주 아마다바드의 Brainasoft([약관](https://www.brainasoft.com/braina/terms.html)).",
          "Android·iOS 앱은 PC용 무선 마이크 역할을 합니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Braina 설치 전 확인 사항",
        "content": "**네 가지를 확인하십시오: 업무용 라이선스, 운영체제에 필요한 요금제, 온라인 전송 여부, 다운로드 출처입니다.**",
        "items": [
          "[이용 약관](https://www.brainasoft.com/braina/terms.html)은 상업용 라이선스를 사지 않으면 비상업적 용도로만 허용하며, 구매는 환불되지 않는다고 밝힙니다.",
          "무료 요금제에는 Windows 또는 macOS가 적혀 있지만 99달러 Pro는 Windows 전용이며, macOS 지원은 Pro Plus부터 표시됩니다([다운로드 페이지](https://www.brainasoft.com/braina/download.html)).",
          "[약관](https://www.brainasoft.com/braina/terms.html)에 따르면 Braina는 제3자 음성 인식 시스템을 사용합니다. 페이지는 받아쓰기를 “온라인·오프라인”으로 안내하므로 민감한 내용 전에 선택된 엔진을 확인하십시오.",
          "Brainasoft는 [가짜 Braina 웹사이트 주의 안내](https://blog.brainasoft.com/alert-beware-of-fake-braina-ai-websites/)를 게시했습니다. 개발사 도메인을 이용하십시오."
        ],
        "note": "2027년 1월 1일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-braina",
        "title": "Braina란?",
        "content": [
          "**Braina는 한 창에서 여러 일을 합니다. 음성 명령과 키보드 매크로, 다른 프로그램에 음성 입력, 오디오·비디오 파일 전사, 문서·웹페이지와의 채팅, 읽어 주기입니다.**",
          "로컬 채팅용으로 Ollama나 GGUF 형식의 모델을 내려받으며, 안내서는 사양이 낮은 PC에 Qwen2 1.5B 같은 작은 모델을 권합니다([안내서](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html))."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**모든 요금제가 같은 데스크톱 설치 파일을 쓰며 유료 기능은 시리얼 키로 활성화합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": "[Braina 다운로드](https://www.brainasoft.com/braina/download.html), 64비트 Windows 10 또는 11"
          },
          {
            "항목": "macOS",
            "내용": "Apple Silicon Mac, 같은 페이지"
          },
          {
            "항목": "Android / iOS",
            "내용": "데스크톱 프로그램 원격 제어 앱이며 단독 비서가 아닙니다"
          },
          {
            "항목": "웹사이트",
            "내용": "[brainasoft.com/braina](https://www.brainasoft.com/braina/)"
          },
          {
            "항목": "개인정보",
            "내용": "[이용 약관](https://www.brainasoft.com/braina/terms.html)에 포함"
          }
        ],
        "note": "개발사는 디스크 여유 1.1GB 이상을 명시하고 로컬 모델에는 2.5GHz 8스레드를 권장합니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "로컬인가 클라우드인가",
        "content": "**Braina는 로컬 처리와 온라인 처리를 함께 씁니다.** 개발사에 따르면 로컬 모델 대화는 기기에 남고, LocalLibrary는 문서를 로컬에서 색인하며, 오디오 파일 전사는 오프라인으로 작동합니다. OpenAI, Anthropic, Google, xAI의 클라우드 모델은 입력 내용을 해당 서비스로 보내며 Brainasoft는 학습에 쓰지 않는다고 말합니다. [기억 기능 설명](https://www.brainasoft.com/braina/artificial-brain.html)에 따르면 영구 기억은 인터넷과 Braina 자체 AI 엔진이 필요합니다. 약관의 개인정보 항목은 운영체제 같은 시스템 정보를 수집할 수 있고, 신원을 식별하지 않는 정보는 마케팅 목적으로 다른 곳에 제공될 수 있다고 밝힙니다.",
        "callouts": [
          {
            "type": "note",
            "text": "개발사 자료를 읽고 정리한 것이며 네트워크 트래픽을 관찰한 결과가 아닙니다."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 설명하는 기능",
        "content": "**아래 기능은 개발사의 페이지와 저장소에 근거한 것이며, 본 사이트에서는 테스트하지 않았습니다.**",
        "items": [
          "**음성 명령**으로 파일 열기, 알림, 검색, 키 입력 자동화.",
          "**받아쓰기**: 요금표 기준 약 90개 언어(유료).",
          "**파일 전사**: CPU 또는 GPU. 모델에 따라 RAM 270MB~3.7GB.",
          "**LocalLibrary**로 내 문서와 대화."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": "**Lite는 무료이며 유료 요금제는 기간제 라이선스입니다.**",
        "items": [
          "Pro: Windows PC 1대 1년 99달러(미국), 받아쓰기 추가([가격](https://www.brainasoft.com/braina/download.html)).",
          "Pro Plus: 2대 2년 199달러, macOS 지원.",
          "Pro Ultra: 3대 3년 299달러.",
          "비디오 파일 전사는 Pro가 필요하고 클라우드 기능은 크레딧을 씁니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "가격과 약관은 2027년 1월 1일 공개 내용 기준이며 바뀔 수 있습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료",
            "주요 차이": "음성 제어 없는 무료 로컬 채팅 앱"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료",
            "주요 차이": "서버 모드를 갖춘 무료 모델 실행기"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "macOS, Windows, Linux, iOS",
            "가격 / 라이선스": "무료 및 유료 요금제",
            "주요 차이": "오픈소스 받아쓰기와 회의록"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "받아쓰기 전용, 오픈소스이며 완전 로컬"
          }
        ],
        "note": "PromptQuorum 디렉터리 정보입니다. Braina와 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Braina는 무료입니까?",
            "a": "Lite는 개인의 비상업적 용도에 무료이며 받아쓰기는 없습니다."
          },
          {
            "q": "인터넷 없이 쓸 수 있습니까?",
            "a": "개발사에 따르면 로컬 모델, 오디오 전사, 로컬 문서 채팅은 가능하고 클라우드 모델과 기억 기능은 불가합니다."
          },
          {
            "q": "오픈소스입니까?",
            "a": "아닙니다. GitHub 저장소에는 배포 파일만 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Braina는 음성 제어, 받아쓰기, 로컬 모델을 하나의 유료 프로그램에서 원하고 비공개 소스를 받아들이는 사람에게 맞습니다. 무료 로컬 채팅만이라면 Jan이나 LM Studio가, 받아쓰기만이라면 무료 오픈소스인 Handy가 더 간단합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[제품 페이지](https://www.brainasoft.com/braina/) · [다운로드와 가격](https://www.brainasoft.com/braina/download.html) · [약관](https://www.brainasoft.com/braina/terms.html)",
          "[로컬 모델](https://www.brainasoft.com/braina/run-ai-language-models-locally-on-cpu-or-gpu.html) · [LocalLibrary](https://www.brainasoft.com/braina/local-library-rag-chat-with-documents.html) · [transcription](https://www.brainasoft.com/braina/transcribe-audio-video-files-to-text.html) · [memory](https://www.brainasoft.com/braina/artificial-brain.html)",
          "[배포 파일](https://github.com/brainasoft/braina/releases) · [blog](https://blog.brainasoft.com/braina-ai-is-now-available-for-macos/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Windows용 로컬 AI 비서](/ko/power-local-llm/best-local-ai-personal-assistants-for-windows)",
          "[Windows용 오프라인 받아쓰기 앱](/ko/power-local-llm/best-offline-dictation-apps-for-windows)",
          "[Jan 리뷰](/ko/power-local-llm/jan-review)",
          "[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
