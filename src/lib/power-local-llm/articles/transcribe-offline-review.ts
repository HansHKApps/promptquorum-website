// Transcribe Offline Review: local file and live transcription for Linux (OpenResearchTools)
// Slug: transcribe-offline-review
// Companion to: vibe-transcribe-review, transcriptionsuite-review, meetily-review, handy-review
// Sources (all read 2026-12-25, no hands-on testing): transcribeoffline.com, openresearchtools.com, gitlab.com/openresearchtools/transcribeoffline
// (README, releases, source), huggingface.co/openresearchtools model pages. Free: no prices to localise. No founder badge.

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
    "title": "Transcribe Offline: Only Linux Downloads Work Right Now",
    "seoTitle": "Transcribe Offline: Only Linux Downloads Work Right Now",
    "intro": "Transcribe Offline is a free, open-source desktop app from [OpenResearchTools](https://openresearchtools.com) that transcribes audio and video files, and live speech, on your own computer. This review is based on the [official site](https://transcribeoffline.com), the [GitLab repository](https://gitlab.com/openresearchtools/transcribeoffline), its release notes and source code and the model pages, all read on 25 December 2026; PromptQuorum has not installed or tested Transcribe Offline.",
    "metaDescription": "Transcribe Offline review: a free MIT app for local transcription. Its README still names Windows and Mac builds; those links failed when checked.",
    "twitterDescription": "Transcribe Offline is a free app for local transcription. Its current downloads are for Linux only, although the README still lists Windows and Mac.",
    "audience": "Linux users who want local AI transcription with speaker labels and need to know which downloads work, how large they are and what the maker says about limits.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Transcribe Offline review",
    "targetKeywords": [
      "transcribe offline review",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "offline transcription app linux"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "originalSource": "https://transcribeoffline.com",
    "nugget": {
      "angle": "Only Linux Downloads Work Right Now",
      "fact": "The README still lists Windows and macOS downloads on GitHub, but those pages returned 404; the website and release 2.1.3 offer Linux AppImages only.",
      "sourceUrl": "https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md",
      "readDate": "2026-12-25"
    },
    "leadAnswerBlock": "**Transcribe Offline is a free MIT-licensed app for transcribing files and live speech locally, according to its maker.** **The downloads offered today are Linux AppImages for x86-64 and ARM64; the Windows and macOS links still shown in the README returned “not found” when we checked.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I run Transcribe Offline on Windows or a Mac?",
        "answer": "Not from the current downloads. The website and release 2.1.3 offer Linux only. The README names a Windows file and a macOS disk image on GitHub, but that repository returned a 404 error on 25 December 2026.",
        "bullets": [
          "It produces speech text, SRT subtitles or a transcript with speaker labels.",
          "Live transcription can label speakers while people talk.",
          "A local chat model can answer questions about a transcript.",
          "The processor is used by default; Vulkan and CUDA are bundled."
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
        "label": "Before You Install Transcribe Offline",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Transcribe Offline?",
        "anchor": "what-it-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements and Downloads",
        "anchor": "requirements"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Privacy and Data Flow",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Transcribe Offline is a free desktop app that turns recordings and live speech into text on your own Linux computer."
          },
          {
            "type": "plain-terms",
            "text": "You download one program and then the speech models it needs, and, according to the maker, the transcription runs on your machine instead of a cloud service."
          }
        ],
        "items": [
          "Maintenance: the latest release is 2.1.3, dated 10 November 2026.",
          "Price and license: free; the app code is MIT, while models keep their own licenses.",
          "Maker: OpenResearchTools.",
          "Speech models: Whisper Large v3 (Turbo or full) for files and Voxtral Mini 4B Realtime for live use.",
          "Name check: it is not the app sold as “Transcribe Offline: Lyonesse” in the App Store."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the website, repository, release notes, source code and model pages, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Transcribe Offline",
        "content": "**Get the AppImage from the website or GitLab, not from the links in the README, and leave room for the models.**",
        "items": [
          "What the home page does not lead with: the [README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md) still lists Windows and macOS downloads and a GitHub repository; those GitHub pages returned 404 when we checked.",
          "Downloads are large: the program is about 644 MB (x86-64) or 734 MB (ARM64), and each model is a further download.",
          "Be careful: the maker says that no software can guarantee absolute privacy or security, and the README calls the project a hobby effort without funding for code signing.",
          "Licenses: the speaker-labelling model is a conversion published under the [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf), not MIT.",
          "Alternatives: [Vibe](/power-local-llm/vibe-transcribe-review) or [TranscriptionSuite](/power-local-llm/transcriptionsuite-review) if you need Windows or macOS.",
          "What this page adds: which downloads work today and how large they are."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not downloaded or installed the app."
      },
      "overview": {
        "id": "what-it-is",
        "title": "What Is Transcribe Offline?",
        "content": [
          "**Transcribe Offline is a graphical app written in Rust that drives the maker’s own local runtime, [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine).** It covers file transcription, live transcription, review and editing of the text with audio playback, and export.",
          "The repository on GitLab describes itself as a read-only mirror of a GitHub project that returned a 404 error when checked, while the website links to GitLab. A separate web transcriber at a similar address, transcribeoffline.app, belongs to another maker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The AppImage is linked from the website and from the GitLab release page: make the file executable and open it.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "How to get it": "[AppImage 2.1.3 on transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Option": "Linux ARM64",
            "How to get it": "[ARM64 AppImage 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "Option": "Source code",
            "How to get it": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "Option": "Price",
            "How to get it": "Free"
          },
          {
            "Option": "Website",
            "How to get it": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Option": "Privacy note",
            "How to get it": "On the [website](https://transcribeoffline.com), under Cookie & Privacy Policy"
          }
        ],
        "note": "SHA-256 checksum files are listed next to the AppImages on the release page."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements and Downloads",
        "content": [
          "**No minimum memory or distribution version is stated for the current AppImage, so the download sizes are the firm figures.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "System",
            "What the sources say": "Linux, x86-64 or ARM64"
          },
          {
            "Item": "Graphics",
            "What the sources say": "Optional; Vulkan or CUDA are bundled, CPU is the default"
          },
          {
            "Item": "CUDA GPU mode",
            "What the sources say": "Uses the system NVIDIA driver"
          },
          {
            "Item": "File models",
            "What the sources say": "Turbo about 1.6 GB, Large v3 about 3.1 GB"
          },
          {
            "Item": "Live model",
            "What the sources say": "Voxtral Q4_0 about 2.5 GB (larger versions up to 8.9 GB)"
          },
          {
            "Item": "Speaker labels",
            "What the sources say": "About 0.47 GB"
          },
          {
            "Item": "Chat model",
            "What the sources say": "Optional Qwen 3.5 9B, about 5.6 GB or more"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The items below come from the maker’s README and source code; none has been tested.**"
        ],
        "items": [
          "**Three file outputs.** Speech text, SRT subtitles (without speaker labels) or a transcript with speaker labels.",
          "**Common media formats.** Including WAV, MP3, M4A, MP4, MKV, FLAC, OGG and WebM.",
          "**Editor.** Side-by-side transcript and edit views, playback that follows the text, autosave and speaker renaming.",
          "**Local chat.** Questions about a transcript using a GGUF model that works with llama.cpp.",
          "**Anonymise (beta).** A local model looks for names and other details to replace; the maker asks you to review the result by hand."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Data Flow",
        "content": [
          "**The [website](https://transcribeoffline.com) describes the app as local-first and says recordings are not sent to the cloud.** In the source code we read, the model downloads point to Hugging Face, so the first setup needs internet.",
          "The maker adds that no software can guarantee absolute privacy, and asks you to consider your own threat model and your organisation’s rules before processing sensitive material."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements and a reading of the source code, not an audit. PromptQuorum has not observed the app’s network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Linux users** who want interview or lecture transcripts without uploading audio.",
          "**People who need subtitles** from video files.",
          "**Researchers and writers** who want to correct the text against the audio."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy and speed.** We found no benchmark for this app and ran none.",
          "**Offline use.** We did not run it with the network off.",
          "**Older releases and packages.** The README also describes APT and Arch packages; we did not test whether they still install."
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
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Also on Windows and Mac"
          },
          {
            "App": "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Offers a local API server"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Focused on meeting summaries"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Push-to-talk dictation rather than files"
          }
        ],
        "note": "Check current price and license on each app’s own page; we did not test these against Transcribe Offline."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does it transcribe?",
            "a": "The app uses Whisper Large v3 for files and Voxtral Mini 4B Realtime for live use. Their model cards list many languages, including English, German, French, Japanese and Korean for both. The app’s own quality per language was not checked."
          },
          {
            "q": "Is the anonymisation enough for sensitive recordings?",
            "a": "Do not rely on it alone: the maker labels it beta and asks for manual review. This is not legal advice."
          },
          {
            "q": "Do I need an NVIDIA card?",
            "a": "No. The processor is the default, and Vulkan is bundled alongside CUDA."
          },
          {
            "q": "Do I need to tell people I record them?",
            "a": "Where the law requires it, yes, and that is your responsibility. This is not legal advice."
          },
          {
            "q": "Is there a paid version?",
            "a": "None is listed by the maker."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Transcribe Offline is a free option for Linux users who want local AI transcription with speaker labels and an editor in one app. The things to weigh are that Linux is the only download that works today, that the README is out of date, that model downloads run to gigabytes and that the maker calls it a hobby effort. Accuracy was not tested here."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Transcribe Offline website](https://transcribeoffline.com), read 25 December 2026.",
          "[GitLab repository and README](https://gitlab.com/openresearchtools/transcribeoffline), read 25 December 2026.",
          "[Release notes](https://gitlab.com/openresearchtools/transcribeoffline/-/releases), release 2.1.3 of 10 November 2026.",
          "[OpenResearchTools model pages on Hugging Face](https://huggingface.co/openresearchtools), read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vibe Review](/power-local-llm/vibe-transcribe-review) — local transcription on three desktop systems.",
          "[TranscriptionSuite Review](/power-local-llm/transcriptionsuite-review) — local speech-to-text with an API.",
          "[Meetily Review](/power-local-llm/meetily-review) — local meeting notes.",
          "[Handy Review](/power-local-llm/handy-review) — offline push-to-talk dictation.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Transcribe Offline: Only Linux Downloads Work Right Now",
      "description": "Transcribe Offline review: a free MIT app for local transcription. Its README still names Windows and Mac builds; those links failed when checked.",
      "url": "https://www.promptquorum.com/power-local-llm/transcribe-offline-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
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
          "name": "Transcribe Offline"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Speaker diarisation"
        },
        {
          "@type": "Thing",
          "name": "Linux"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/transcribe-offline-review"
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
          "name": "Transcribe Offline Review",
          "item": "https://www.promptquorum.com/power-local-llm/transcribe-offline-review"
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
    "title": "Transcribe Offline: Aktuell nur Linux-Downloads nutzbar",
    "seoTitle": "Transcribe Offline: Aktuell nur Linux-Downloads nutzbar",
    "intro": "Transcribe Offline ist eine kostenlose Open-Source-Desktop-App von [OpenResearchTools](https://openresearchtools.com), die Audio- und Videodateien sowie Live-Sprache auf dem eigenen Rechner transkribiert. Diese Übersicht stützt sich auf die [offizielle Website](https://transcribeoffline.com), das [GitLab-Repository](https://gitlab.com/openresearchtools/transcribeoffline), Release-Notizen, Quellcode und Modellseiten, alle gelesen am 25. Dezember 2026; PromptQuorum hat Transcribe Offline weder installiert noch getestet.",
    "metaDescription": "Transcribe Offline im Überblick: kostenlose MIT-App für lokale Transkription. Die README nennt noch Windows und Mac; diese Links schlugen beim Prüfen fehl.",
    "twitterDescription": "Transcribe Offline transkribiert kostenlos auf dem eigenen Rechner. Aktuelle Downloads gibt es nur für Linux, obwohl die README auch Windows und Mac nennt.",
    "audience": "Linux-Nutzer, die lokale KI zum Transkribieren mit Sprecherlabels suchen und wissen müssen, welche Downloads funktionieren, wie groß sie sind und welche Grenzen der Entwickler nennt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Transcribe Offline Test",
    "targetKeywords": [
      "transcribe offline test",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "offline transkriptions app linux"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Transcribe Offline ist laut Entwickler eine kostenlose App unter MIT-Lizenz, die Dateien und Live-Sprache lokal transkribiert.** **Angeboten werden derzeit Linux-AppImages für x86-64 und ARM64; die in der README noch gezeigten Links für Windows und macOS meldeten beim Prüfen „nicht gefunden“.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Transcribe Offline unter Windows oder auf dem Mac?",
        "answer": "Nicht mit den aktuellen Downloads. Website und Release 2.1.3 bieten nur Linux. Die README nennt eine Windows-Datei und ein macOS-Image auf GitHub, doch dieses Repository lieferte am 25. Dezember 2026 einen 404-Fehler.",
        "bullets": [
          "Ausgabe als Sprechtext, SRT-Untertitel oder Transkript mit Sprecherlabels.",
          "Die Live-Transkription kann Sprecher schon während des Gesprächs kennzeichnen.",
          "Ein lokales Chatmodell kann Fragen zum Transkript beantworten.",
          "Standardmäßig rechnet der Prozessor; Vulkan und CUDA liegen bei."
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
        "label": "Vor der Installation von Transcribe Offline",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Transcribe Offline?",
        "anchor": "what-it-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen und Downloads",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenschutz und Datenfluss",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
            "text": "Transcribe Offline ist eine kostenlose Desktop-App, die Aufnahmen und Live-Sprache auf dem eigenen Linux-Rechner in Text umwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden ein Programm und danach die benötigten Sprachmodelle herunter; die Transkription läuft laut Entwickler auf Ihrem Gerät statt bei einem Cloud-Dienst."
          }
        ],
        "items": [
          "Pflege: Das neueste Release ist 2.1.3 vom 10. November 2026.",
          "Preis und Lizenz: kostenlos; der App-Code steht unter MIT, die Modelle behalten eigene Lizenzen.",
          "Entwickler: OpenResearchTools.",
          "Sprachmodelle: Whisper Large v3 (Turbo oder voll) für Dateien und Voxtral Mini 4B Realtime für Live-Betrieb.",
          "Namensverwechslung: Es ist nicht die App, die im App Store als „Transcribe Offline: Lyonesse“ läuft."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Übersicht stützt sich auf Website, Repository, Release-Notizen, Quellcode und Modellseiten, gelesen am 25. Dezember 2026. PromptQuorum hat die App nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Transcribe Offline",
        "content": "**Laden Sie das AppImage von der Website oder von GitLab, nicht über die Links in der README, und planen Sie Platz für die Modelle ein.**",
        "items": [
          "Was die Startseite nicht in den Vordergrund stellt: Die [README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md) listet noch Windows- und macOS-Downloads und ein GitHub-Repository; diese GitHub-Seiten lieferten beim Prüfen 404.",
          "Die Downloads sind groß: Das Programm hat etwa 644 MB (x86-64) oder 734 MB (ARM64), jedes Modell kommt dazu.",
          "Vorsicht: Der Entwickler sagt, keine Software könne absolute Privatsphäre oder Sicherheit garantieren, und die README nennt das Projekt ein Hobbyprojekt ohne Geld für Code-Signierung.",
          "Lizenzen: Das Modell für Sprecherlabels ist eine Konvertierung unter der [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf), nicht unter MIT.",
          "Alternativen: [Vibe](/de/power-local-llm/vibe-transcribe-review) oder [TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review), falls Sie Windows oder macOS brauchen.",
          "Was diese Seite ergänzt: welche Downloads heute funktionieren und wie groß sie sind."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat die App weder heruntergeladen noch installiert."
      },
      "overview": {
        "id": "what-it-is",
        "title": "Was ist Transcribe Offline?",
        "content": [
          "**Transcribe Offline ist eine in Rust geschriebene grafische App, die die eigene lokale Laufzeit des Entwicklers steuert, [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine).** Sie deckt Datei- und Live-Transkription, das Prüfen und Bearbeiten des Textes mit Audiowiedergabe sowie den Export ab.",
          "Das GitLab-Repository bezeichnet sich als schreibgeschützten Spiegel eines GitHub-Projekts, das beim Prüfen einen 404-Fehler lieferte, während die Website auf GitLab verweist. Ein separater Web-Transkriptor unter ähnlicher Adresse, transcribeoffline.app, stammt von einem anderen Anbieter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Das AppImage ist auf der Website und auf der GitLab-Release-Seite verlinkt: Datei ausführbar machen und öffnen.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "Bezug": "[AppImage 2.1.3 auf transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Option": "Linux ARM64",
            "Bezug": "[ARM64-AppImage 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos"
          },
          {
            "Option": "Website",
            "Bezug": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Option": "Datenschutzhinweis",
            "Bezug": "Auf der [Website](https://transcribeoffline.com) unter Cookie & Privacy Policy"
          }
        ],
        "note": "Auf der Release-Seite stehen neben den AppImages SHA-256-Prüfsummen."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen und Downloads",
        "content": [
          "**Für das aktuelle AppImage ist weder Mindestspeicher noch Distributionsversion genannt; verlässlich sind nur die Download-Größen.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "System",
            "Angaben der Quellen": "Linux, x86-64 oder ARM64"
          },
          {
            "Punkt": "Grafik",
            "Angaben der Quellen": "Optional; Vulkan oder CUDA liegen bei, Standard ist die CPU"
          },
          {
            "Punkt": "CUDA-GPU-Modus",
            "Angaben der Quellen": "Nutzt den NVIDIA-Treiber des Systems"
          },
          {
            "Punkt": "Dateimodelle",
            "Angaben der Quellen": "Turbo etwa 1,6 GB, Large v3 etwa 3,1 GB"
          },
          {
            "Punkt": "Live-Modell",
            "Angaben der Quellen": "Voxtral Q4_0 etwa 2,5 GB (größere Varianten bis 8,9 GB)"
          },
          {
            "Punkt": "Sprecherlabels",
            "Angaben der Quellen": "Etwa 0,47 GB"
          },
          {
            "Punkt": "Chatmodell",
            "Angaben der Quellen": "Optional Qwen 3.5 9B, ab etwa 5,6 GB"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Die folgenden Punkte stammen aus README und Quellcode des Entwicklers; keiner wurde getestet.**"
        ],
        "items": [
          "**Drei Dateiausgaben.** Sprechtext, SRT-Untertitel (ohne Sprecherlabels) oder Transkript mit Sprecherlabels.",
          "**Gängige Medienformate.** Darunter WAV, MP3, M4A, MP4, MKV, FLAC, OGG und WebM.",
          "**Editor.** Transkript und Bearbeitung nebeneinander, mitlaufende Wiedergabe, automatisches Speichern und Umbenennen von Sprechern.",
          "**Lokaler Chat.** Fragen zum Transkript mit einem GGUF-Modell, das mit llama.cpp läuft.",
          "**Anonymise (Beta).** Ein lokales Modell sucht Namen und andere Angaben zum Ersetzen; der Entwickler bittet um manuelle Prüfung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Datenfluss",
        "content": [
          "**Die [Website](https://transcribeoffline.com) beschreibt die App als local-first und sagt, Aufnahmen würden nicht in die Cloud geschickt.** Im gelesenen Quellcode zeigen die Modell-Downloads auf Hugging Face; die Ersteinrichtung braucht also Internet.",
          "Der Entwickler ergänzt, dass keine Software absolute Privatsphäre garantieren kann, und rät, vor sensiblem Material das eigene Bedrohungsmodell und die Regeln der Organisation zu prüfen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Entwicklers und eine Durchsicht des Quellcodes, keine Prüfung. PromptQuorum hat den Netzwerkverkehr der App nicht beobachtet."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Linux-Nutzer**, die Interviews oder Vorlesungen ohne Audio-Upload transkribieren wollen.",
          "**Wer Untertitel braucht** für Videodateien.",
          "**Forschende und Schreibende**, die den Text anhand des Tons korrigieren wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Genauigkeit und Tempo.** Wir haben keinen Benchmark für diese App gefunden und keinen durchgeführt.",
          "**Offline-Nutzung.** Wir haben sie nicht ohne Netzwerk ausgeführt.",
          "**Ältere Releases und Pakete.** Die README beschreibt auch APT- und Arch-Pakete; ob sie noch installiert werden, haben wir nicht getestet."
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
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Auch für Windows und Mac"
          },
          {
            "App": "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Bietet einen lokalen API-Server"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Auf Meeting-Zusammenfassungen ausgerichtet"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Diktat per Tastendruck statt Dateien"
          }
        ],
        "note": "Prüfen Sie Preis und Lizenz auf der Seite der jeweiligen App; keine wurde gegen Transcribe Offline getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen transkribiert die App?",
            "a": "Sie nutzt Whisper Large v3 für Dateien und Voxtral Mini 4B Realtime live. Die Modellkarten nennen viele Sprachen, darunter für beide Deutsch, Englisch, Französisch, Japanisch und Koreanisch. Die Qualität je Sprache in der App wurde nicht geprüft."
          },
          {
            "q": "Reicht die Anonymisierung für sensible Aufnahmen?",
            "a": "Verlassen Sie sich nicht allein darauf: Der Entwickler kennzeichnet sie als Beta und bittet um manuelle Prüfung. Das ist keine Rechtsberatung."
          },
          {
            "q": "Brauche ich eine NVIDIA-Karte?",
            "a": "Nein. Standard ist der Prozessor, und Vulkan liegt neben CUDA bei."
          },
          {
            "q": "Muss ich sagen, dass ich jemanden aufnehme?",
            "a": "Wo das Gesetz es verlangt, ja, und das liegt in Ihrer Verantwortung. Das ist keine Rechtsberatung."
          },
          {
            "q": "Gibt es eine Bezahlversion?",
            "a": "Der Entwickler listet keine."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Transcribe Offline ist eine kostenlose Option für Linux-Nutzer, die lokale KI zum Transkribieren mit Sprecherlabels und Editor in einer App suchen. Abzuwägen ist, dass derzeit nur Linux-Downloads funktionieren, die README veraltet ist, die Modelle Gigabytes groß sind und der Entwickler es als Hobbyprojekt beschreibt. Die Genauigkeit wurde hier nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Transcribe Offline](https://transcribeoffline.com), gelesen am 25. Dezember 2026.",
          "[GitLab-Repository und README](https://gitlab.com/openresearchtools/transcribeoffline), gelesen am 25. Dezember 2026.",
          "[Release-Notizen](https://gitlab.com/openresearchtools/transcribeoffline/-/releases), Release 2.1.3 vom 10. November 2026.",
          "[Modellseiten von OpenResearchTools auf Hugging Face](https://huggingface.co/openresearchtools), gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Vibe im Überblick](/de/power-local-llm/vibe-transcribe-review) — lokale Transkription auf drei Desktop-Systemen.",
          "[TranscriptionSuite im Überblick](/de/power-local-llm/transcriptionsuite-review) — lokale Spracherkennung mit API.",
          "[Meetily im Überblick](/de/power-local-llm/meetily-review) — lokale Meetingnotizen.",
          "[Handy im Überblick](/de/power-local-llm/handy-review) — Offline-Diktat per Tastendruck.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Transcribe Offline: hoy solo funcionan las de Linux",
    "seoTitle": "Transcribe Offline: hoy solo funcionan las de Linux",
    "intro": "Transcribe Offline es una app de escritorio gratuita y de código abierto de [OpenResearchTools](https://openresearchtools.com) que transcribe archivos de audio y vídeo, y voz en directo, en tu equipo. Esta reseña se basa en el [sitio oficial](https://transcribeoffline.com), el [repositorio en GitLab](https://gitlab.com/openresearchtools/transcribeoffline), las notas de versión, el código y las páginas de los modelos, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Transcribe Offline.",
    "metaDescription": "Reseña de Transcribe Offline: app MIT gratuita de transcripción local. El README aún nombra Windows y Mac, pero esos enlaces fallaron al revisarlos.",
    "twitterDescription": "Transcribe Offline transcribe gratis en tu equipo. Las descargas actuales son solo para Linux, aunque el README aún menciona Windows y Mac.",
    "audience": "Usuarios de Linux que buscan IA local para transcribir con etiquetas de hablante y necesitan saber qué descargas funcionan, cuánto ocupan y qué límites señala el desarrollador.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Transcribe Offline",
    "targetKeywords": [
      "transcribe offline reseña",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "app de transcripción sin conexión linux"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Transcribe Offline es, según su desarrollador, una app gratuita con licencia MIT para transcribir archivos y voz en directo en local.** **Hoy se ofrecen AppImages para Linux x86-64 y ARM64; los enlaces de Windows y macOS que aún muestra el README devolvieron «no encontrado» al comprobarlos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo usar Transcribe Offline en Windows o Mac?",
        "answer": "No con las descargas actuales. La web y la versión 2.1.3 solo ofrecen Linux. El README menciona un archivo para Windows y una imagen para macOS en GitHub, pero ese repositorio devolvió un error 404 el 25 de diciembre de 2026.",
        "bullets": [
          "Genera texto, subtítulos SRT o una transcripción con etiquetas de hablante.",
          "La transcripción en directo puede etiquetar hablantes mientras hablan.",
          "Un modelo de chat local puede responder sobre una transcripción.",
          "Por defecto usa el procesador; incluye Vulkan y CUDA."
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
        "label": "Antes de instalar Transcribe Offline",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Transcribe Offline?",
        "anchor": "what-it-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos y descargas",
        "anchor": "requirements"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidad y flujo de datos",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Transcribe Offline es una app de escritorio gratuita que convierte grabaciones y voz en directo en texto en tu equipo Linux."
          },
          {
            "type": "plain-terms",
            "text": "Descargas un programa y después los modelos de voz que necesite; según el desarrollador, la transcripción se hace en tu máquina y no en la nube."
          }
        ],
        "items": [
          "Mantenimiento: la última versión es la 2.1.3, del 10 de noviembre de 2026.",
          "Precio y licencia: gratis; el código de la app es MIT y los modelos tienen sus propias licencias.",
          "Desarrollador: OpenResearchTools.",
          "Modelos de voz: Whisper Large v3 (Turbo o completo) para archivos y Voxtral Mini 4B Realtime para directo.",
          "Ojo con el nombre: no es la app que aparece en la App Store como «Transcribe Offline: Lyonesse»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en la web, el repositorio, las notas de versión, el código y las páginas de los modelos, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido la app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Transcribe Offline",
        "content": "**Descarga el AppImage desde la web o GitLab, no desde los enlaces del README, y reserva espacio para los modelos.**",
        "items": [
          "Lo que la portada no destaca: el [README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md) aún enumera descargas para Windows y macOS y un repositorio de GitHub; esas páginas de GitHub devolvieron 404 al comprobarlas.",
          "Las descargas son grandes: el programa pesa unos 644 MB (x86-64) o 734 MB (ARM64), y cada modelo se descarga aparte.",
          "Precaución: el desarrollador dice que ningún software puede garantizar privacidad o seguridad absolutas, y el README lo llama un proyecto aficionado sin fondos para firmar el código.",
          "Licencias: el modelo de etiquetado de hablantes es una conversión bajo la [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf), no MIT.",
          "Alternativas: [Vibe](/es/power-local-llm/vibe-transcribe-review) o [TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) si necesitas Windows o macOS.",
          "Qué aporta esta página: qué descargas funcionan hoy y cuánto ocupan."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha descargado ni instalado la app."
      },
      "overview": {
        "id": "what-it-is",
        "title": "¿Qué es Transcribe Offline?",
        "content": [
          "**Transcribe Offline es una app gráfica escrita en Rust que controla el motor local del propio desarrollador, [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine).** Cubre transcripción de archivos y en directo, revisión y edición del texto con reproducción de audio y exportación.",
          "El repositorio de GitLab se describe como un espejo de solo lectura de un proyecto de GitHub que devolvió un error 404 al revisarlo, mientras la web enlaza a GitLab. Un transcriptor web con dirección parecida, transcribeoffline.app, es de otro creador."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El AppImage se enlaza desde la web y desde la página de versiones de GitLab: da permiso de ejecución al archivo y ábrelo.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Linux x86-64",
            "Cómo conseguirlo": "[AppImage 2.1.3 en transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Opción": "Linux ARM64",
            "Cómo conseguirlo": "[AppImage ARM64 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Opción": "Aviso de privacidad",
            "Cómo conseguirlo": "En la [web](https://transcribeoffline.com), en Cookie & Privacy Policy"
          }
        ],
        "note": "En la página de versiones hay sumas SHA-256 junto a los AppImage."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos y descargas",
        "content": [
          "**No se indica memoria mínima ni versión de distribución para el AppImage actual; las cifras firmes son los tamaños de descarga.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema",
            "Lo que dicen las fuentes": "Linux, x86-64 o ARM64"
          },
          {
            "Elemento": "Gráfica",
            "Lo que dicen las fuentes": "Opcional; incluye Vulkan o CUDA, por defecto usa la CPU"
          },
          {
            "Elemento": "Modo GPU CUDA",
            "Lo que dicen las fuentes": "Usa el controlador NVIDIA del sistema"
          },
          {
            "Elemento": "Modelos para archivos",
            "Lo que dicen las fuentes": "Turbo unos 1,6 GB, Large v3 unos 3,1 GB"
          },
          {
            "Elemento": "Modelo en directo",
            "Lo que dicen las fuentes": "Voxtral Q4_0 unos 2,5 GB (versiones mayores hasta 8,9 GB)"
          },
          {
            "Elemento": "Etiquetas de hablante",
            "Lo que dicen las fuentes": "Unos 0,47 GB"
          },
          {
            "Elemento": "Modelo de chat",
            "Lo que dicen las fuentes": "Opcional Qwen 3.5 9B, desde unos 5,6 GB"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Lo siguiente procede del README y del código del desarrollador; no se ha probado nada.**"
        ],
        "items": [
          "**Tres salidas de archivo.** Texto, subtítulos SRT (sin etiquetas de hablante) o transcripción con etiquetas.",
          "**Formatos habituales.** Entre ellos WAV, MP3, M4A, MP4, MKV, FLAC, OGG y WebM.",
          "**Editor.** Vistas de transcripción y edición en paralelo, reproducción que sigue el texto, guardado automático y cambio de nombre de hablantes.",
          "**Chat local.** Preguntas sobre una transcripción con un modelo GGUF compatible con llama.cpp.",
          "**Anonymise (beta).** Un modelo local busca nombres y otros datos para sustituir; el desarrollador pide revisar el resultado a mano."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y flujo de datos",
        "content": [
          "**La [web](https://transcribeoffline.com) describe la app como local-first y dice que las grabaciones no se envían a la nube.** En el código que leímos, las descargas de modelos apuntan a Hugging Face, así que la primera configuración necesita internet.",
          "El desarrollador añade que ningún software puede garantizar privacidad absoluta y recomienda valorar tu modelo de amenazas y las normas de tu organización antes de procesar material sensible."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador y una lectura del código, no una auditoría. PromptQuorum no ha observado el tráfico de red de la app."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Linux** que quieren transcribir entrevistas o clases sin subir audio.",
          "**Quienes necesitan subtítulos** de archivos de vídeo.",
          "**Investigadores y redactores** que quieren corregir el texto con el audio."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión y velocidad.** No encontramos un benchmark de esta app ni hicimos ninguno.",
          "**Uso sin conexión.** No la ejecutamos sin red.",
          "**Versiones y paquetes anteriores.** El README describe paquetes APT y Arch; no comprobamos si aún se instalan."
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
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "También en Windows y Mac"
          },
          {
            "App": "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Ofrece un servidor API local"
          },
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Centrada en resúmenes de reuniones"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Dictado por atajo en lugar de archivos"
          }
        ],
        "note": "Comprueba precio y licencia en la página de cada app; no las hemos probado frente a Transcribe Offline."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas transcribe?",
            "a": "Usa Whisper Large v3 para archivos y Voxtral Mini 4B Realtime en directo. Las fichas de ambos modelos enumeran muchos idiomas, entre ellos español, inglés, francés, japonés y coreano. No se comprobó la calidad de la app en cada idioma."
          },
          {
            "q": "¿Basta la anonimización para grabaciones sensibles?",
            "a": "No confíes solo en ella: el desarrollador la marca como beta y pide revisión manual. Esto no es asesoramiento legal."
          },
          {
            "q": "¿Necesito una tarjeta NVIDIA?",
            "a": "No. Por defecto usa el procesador e incluye Vulkan además de CUDA."
          },
          {
            "q": "¿Debo avisar de que grabo a alguien?",
            "a": "Donde la ley lo exija, sí, y es responsabilidad tuya. Esto no es asesoramiento legal."
          },
          {
            "q": "¿Hay versión de pago?",
            "a": "El desarrollador no indica ninguna."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Transcribe Offline es una opción gratuita para usuarios de Linux que quieren IA local para transcribir con etiquetas de hablante y editor en una sola app. Conviene sopesar que hoy solo funcionan las descargas de Linux, que el README está desactualizado, que los modelos ocupan gigabytes y que el desarrollador lo llama un proyecto aficionado. La precisión no se probó aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Transcribe Offline](https://transcribeoffline.com), consultada el 25 de diciembre de 2026.",
          "[Repositorio y README en GitLab](https://gitlab.com/openresearchtools/transcribeoffline), consultados el 25 de diciembre de 2026.",
          "[Notas de versión](https://gitlab.com/openresearchtools/transcribeoffline/-/releases), versión 2.1.3 del 10 de noviembre de 2026.",
          "[Páginas de modelos de OpenResearchTools en Hugging Face](https://huggingface.co/openresearchtools), consultadas el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review) — transcripción local en tres sistemas.",
          "[Reseña de TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) — voz a texto local con API.",
          "[Reseña de Meetily](/es/power-local-llm/meetily-review) — notas de reuniones en local.",
          "[Reseña de Handy](/es/power-local-llm/handy-review) — dictado sin conexión por atajo.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Transcribe Offline : seul Linux est téléchargeable",
    "seoTitle": "Transcribe Offline : seul Linux est téléchargeable",
    "intro": "Transcribe Offline est une application de bureau gratuite et open source d’[OpenResearchTools](https://openresearchtools.com) qui transcrit des fichiers audio et vidéo, ainsi que la parole en direct, sur votre ordinateur. Cette présentation s’appuie sur le [site officiel](https://transcribeoffline.com), le [dépôt GitLab](https://gitlab.com/openresearchtools/transcribeoffline), les notes de version, le code et les pages des modèles, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Transcribe Offline.",
    "metaDescription": "Avis sur Transcribe Offline : appli MIT gratuite de transcription locale. Le README cite encore Windows et Mac, mais ces liens échouaient au contrôle.",
    "twitterDescription": "Transcribe Offline transcrit gratuitement sur votre ordinateur. Les téléchargements actuels ne concernent que Linux, malgré les mentions de Windows et Mac.",
    "audience": "Les utilisateurs de Linux qui cherchent une IA locale pour transcrire avec identification des intervenants et veulent savoir quels téléchargements fonctionnent, leur taille et les limites signalées.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Transcribe Offline",
    "targetKeywords": [
      "transcribe offline avis",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "application de transcription hors ligne linux"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Transcribe Offline est, selon son auteur, une application gratuite sous licence MIT qui transcrit fichiers et parole en direct en local.** **Seules des AppImage Linux x86-64 et ARM64 sont proposées aujourd’hui ; les liens Windows et macOS encore affichés dans le README renvoyaient « introuvable » lors de la vérification.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Puis-je utiliser Transcribe Offline sous Windows ou sur Mac ?",
        "answer": "Pas avec les téléchargements actuels. Le site et la version 2.1.3 ne proposent que Linux. Le README cite un fichier Windows et une image macOS sur GitHub, mais ce dépôt renvoyait une erreur 404 le 25 décembre 2026.",
        "bullets": [
          "Il produit un texte, des sous-titres SRT ou une transcription avec intervenants.",
          "La transcription en direct peut identifier les intervenants pendant qu’ils parlent.",
          "Un modèle de discussion local peut répondre aux questions sur une transcription.",
          "Le processeur est utilisé par défaut ; Vulkan et CUDA sont inclus."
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
        "label": "Avant d’installer Transcribe Offline",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Transcribe Offline ?",
        "anchor": "what-it-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration et téléchargements",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Confidentialité et flux de données",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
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
        "label": "Lectures associées",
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
            "text": "Transcribe Offline est une application de bureau gratuite qui transforme enregistrements et parole en direct en texte sur votre ordinateur Linux."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléchargez un programme puis les modèles vocaux nécessaires ; selon l’auteur, la transcription s’exécute sur votre machine et non dans le cloud."
          }
        ],
        "items": [
          "Entretien : la dernière version est la 2.1.3, datée du 10 novembre 2026.",
          "Prix et licence : gratuit ; le code de l’application est sous MIT, les modèles gardent leurs licences.",
          "Éditeur : OpenResearchTools.",
          "Modèles vocaux : Whisper Large v3 (Turbo ou complet) pour les fichiers et Voxtral Mini 4B Realtime pour le direct.",
          "Attention au nom : ce n’est pas l’application vendue sous le nom « Transcribe Offline: Lyonesse » sur l’App Store."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur le site, le dépôt, les notes de version, le code et les pages des modèles, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni lancé, ni mesuré l’application."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Transcribe Offline",
        "content": "**Prenez l’AppImage sur le site ou GitLab, pas via les liens du README, et prévoyez de la place pour les modèles.**",
        "items": [
          "Ce que la page d’accueil ne met pas en avant : le [README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md) liste encore des téléchargements Windows et macOS et un dépôt GitHub ; ces pages GitHub renvoyaient une erreur 404 lors de la vérification.",
          "Les téléchargements sont lourds : le programme pèse environ 644 Mo (x86-64) ou 734 Mo (ARM64), et chaque modèle s’ajoute.",
          "Prudence : l’auteur indique qu’aucun logiciel ne peut garantir une confidentialité ou une sécurité absolues, et le README parle d’un projet de loisir sans budget de signature de code.",
          "Licences : le modèle d’identification des intervenants est une conversion sous [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf), et non MIT.",
          "Alternatives : [Vibe](/fr/power-local-llm/vibe-transcribe-review) ou [TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) si vous avez besoin de Windows ou macOS.",
          "Ce que cette page apporte : les téléchargements qui fonctionnent aujourd’hui et leur taille."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni téléchargé ni installé l’application."
      },
      "overview": {
        "id": "what-it-is",
        "title": "Qu’est-ce que Transcribe Offline ?",
        "content": [
          "**Transcribe Offline est une application graphique écrite en Rust qui pilote le moteur local de l’auteur, [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine).** Elle couvre la transcription de fichiers et en direct, la relecture et la correction du texte avec lecture audio, et l’export.",
          "Le dépôt GitLab se décrit comme un miroir en lecture seule d’un projet GitHub qui renvoyait une erreur 404 à la vérification, tandis que le site renvoie vers GitLab. Un outil web à l’adresse proche, transcribeoffline.app, vient d’un autre éditeur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’AppImage est liée depuis le site et la page des versions GitLab : rendez le fichier exécutable et ouvrez-le.**"
        ],
        "columns": [
          "Option",
          "Où l’obtenir"
        ],
        "rows": [
          {
            "Option": "Linux x86-64",
            "Où l’obtenir": "[AppImage 2.1.3 sur transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Option": "Linux ARM64",
            "Où l’obtenir": "[AppImage ARM64 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "Option": "Code source",
            "Où l’obtenir": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "Option": "Prix",
            "Où l’obtenir": "Gratuit"
          },
          {
            "Option": "Site web",
            "Où l’obtenir": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Option": "Note de confidentialité",
            "Où l’obtenir": "Sur le [site](https://transcribeoffline.com), rubrique Cookie & Privacy Policy"
          }
        ],
        "note": "La page des versions propose des sommes SHA-256 à côté des AppImage."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration et téléchargements",
        "content": [
          "**Aucune mémoire minimale ni version de distribution n’est indiquée pour l’AppImage actuelle ; seules les tailles de téléchargement sont fermes.**"
        ],
        "columns": [
          "Élément",
          "Ce qu’indiquent les sources"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Ce qu’indiquent les sources": "Linux, x86-64 ou ARM64"
          },
          {
            "Élément": "Carte graphique",
            "Ce qu’indiquent les sources": "Facultative ; Vulkan ou CUDA inclus, CPU par défaut"
          },
          {
            "Élément": "Mode GPU CUDA",
            "Ce qu’indiquent les sources": "Utilise le pilote NVIDIA du système"
          },
          {
            "Élément": "Modèles pour fichiers",
            "Ce qu’indiquent les sources": "Turbo environ 1,6 Go, Large v3 environ 3,1 Go"
          },
          {
            "Élément": "Modèle en direct",
            "Ce qu’indiquent les sources": "Voxtral Q4_0 environ 2,5 Go (versions plus grandes jusqu’à 8,9 Go)"
          },
          {
            "Élément": "Intervenants",
            "Ce qu’indiquent les sources": "Environ 0,47 Go"
          },
          {
            "Élément": "Modèle de discussion",
            "Ce qu’indiquent les sources": "Qwen 3.5 9B facultatif, à partir d’environ 5,6 Go"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les éléments ci-dessous viennent du README et du code de l’auteur ; aucun n’a été testé.**"
        ],
        "items": [
          "**Trois sorties de fichier.** Texte, sous-titres SRT (sans intervenants) ou transcription avec intervenants.",
          "**Formats courants.** Dont WAV, MP3, M4A, MP4, MKV, FLAC, OGG et WebM.",
          "**Éditeur.** Transcription et édition côte à côte, lecture synchronisée, sauvegarde automatique et renommage des intervenants.",
          "**Discussion locale.** Questions sur une transcription avec un modèle GGUF compatible llama.cpp.",
          "**Anonymise (bêta).** Un modèle local repère des noms et d’autres détails à remplacer ; l’auteur demande une relecture manuelle."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et flux de données",
        "content": [
          "**Le [site](https://transcribeoffline.com) présente l’application comme local-first et indique que les enregistrements ne sont pas envoyés dans le cloud.** Dans le code que nous avons lu, les téléchargements de modèles pointent vers Hugging Face ; la première configuration demande donc internet.",
          "L’auteur ajoute qu’aucun logiciel ne peut garantir une confidentialité absolue et conseille d’évaluer votre modèle de menace et les règles de votre organisation avant tout contenu sensible."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’auteur et une lecture du code, pas un audit. PromptQuorum n’a pas observé le trafic réseau de l’application."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Utilisateurs de Linux** qui veulent transcrire entretiens ou cours sans envoyer l’audio.",
          "**Personnes qui ont besoin de sous-titres** pour des vidéos.",
          "**Chercheurs et rédacteurs** qui veulent corriger le texte à l’écoute."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision et vitesse.** Nous n’avons trouvé aucun benchmark de cette application et n’en avons réalisé aucun.",
          "**Usage hors ligne.** Nous ne l’avons pas lancée sans réseau.",
          "**Anciennes versions et paquets.** Le README décrit aussi des paquets APT et Arch ; nous n’avons pas vérifié qu’ils s’installent encore."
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
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Aussi sous Windows et Mac"
          },
          {
            "Application": "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Propose un serveur API local"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Centré sur les résumés de réunion"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Dictée par raccourci plutôt que fichiers"
          }
        ],
        "note": "Vérifiez le prix et la licence sur la page de chaque application ; nous ne les avons pas testées face à Transcribe Offline."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues transcrit-elle ?",
            "a": "Elle utilise Whisper Large v3 pour les fichiers et Voxtral Mini 4B Realtime en direct. Les fiches des deux modèles citent de nombreuses langues, dont le français, l’anglais, l’allemand, le japonais et le coréen. La qualité de l’application par langue n’a pas été vérifiée."
          },
          {
            "q": "L’anonymisation suffit-elle pour des enregistrements sensibles ?",
            "a": "Ne vous y fiez pas seule : l’auteur la classe en bêta et demande une relecture. Ceci n’est pas un conseil juridique."
          },
          {
            "q": "Faut-il une carte NVIDIA ?",
            "a": "Non. Le processeur est utilisé par défaut et Vulkan est inclus avec CUDA."
          },
          {
            "q": "Dois-je prévenir que j’enregistre quelqu’un ?",
            "a": "Là où la loi l’exige, oui, et cela relève de votre responsabilité. Ceci n’est pas un conseil juridique."
          },
          {
            "q": "Existe-t-il une version payante ?",
            "a": "L’auteur n’en indique aucune."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Transcribe Offline est une option gratuite pour les utilisateurs de Linux qui veulent une IA locale de transcription avec intervenants et éditeur dans une seule application. Il faut mettre en balance que seul le téléchargement Linux fonctionne aujourd’hui, que le README est dépassé, que les modèles pèsent des gigaoctets et que l’auteur parle d’un projet de loisir. La précision n’a pas été testée ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Transcribe Offline](https://transcribeoffline.com), consulté le 25 décembre 2026.",
          "[Dépôt GitLab et README](https://gitlab.com/openresearchtools/transcribeoffline), consultés le 25 décembre 2026.",
          "[Notes de version](https://gitlab.com/openresearchtools/transcribeoffline/-/releases), version 2.1.3 du 10 novembre 2026.",
          "[Pages de modèles d’OpenResearchTools sur Hugging Face](https://huggingface.co/openresearchtools), consultées le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Vibe](/fr/power-local-llm/vibe-transcribe-review) — transcription locale sur trois systèmes.",
          "[Avis sur TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) — reconnaissance vocale locale avec API.",
          "[Avis sur Meetily](/fr/power-local-llm/meetily-review) — notes de réunion en local.",
          "[Avis sur Handy](/fr/power-local-llm/handy-review) — dictée hors ligne par raccourci.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Transcribe Offline：今使えるのはLinux版のみ",
    "seoTitle": "Transcribe Offline：今使えるのはLinux版のみ",
    "intro": "Transcribe Offlineは[OpenResearchTools](https://openresearchtools.com)が公開する無料のオープンソース・デスクトップアプリで、音声・動画ファイルやその場の会話をパソコン内で文字にします。この記事は[公式サイト](https://transcribeoffline.com)、[GitLabリポジトリ](https://gitlab.com/openresearchtools/transcribeoffline)、リリースノート、ソースコード、モデルのページを2026年12月25日に確認してまとめたもので、PromptQuorumはTranscribe Offlineをインストールもテストもしていません。",
    "metaDescription": "Transcribe Offlineを公開情報で紹介。MITライセンスの無料ローカル文字起こしアプリです。READMEにはWindowsとMacの記載が残りますが、確認時そのリンクは開けませんでした。",
    "twitterDescription": "Transcribe Offlineは端末内で文字起こしする無料アプリです。現在のダウンロードはLinux版のみです。",
    "audience": "話者の区別がつくローカルAI文字起こしを使いたいLinuxユーザーで、どのダウンロードが使えるか、容量、開発者が示す制限を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Transcribe Offline レビュー",
    "targetKeywords": [
      "transcribe offline レビュー",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "linux オフライン 文字起こし"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Transcribe Offlineは、開発者の説明によると、ファイルや会話をローカルで文字にするMITライセンスの無料アプリです。** **現在提供されているのはLinux向け（x86-64とARM64）のAppImageだけで、READMEに残るWindows版とmacOS版のリンクは確認時に「見つかりません」と表示されました。**",
    "quickAnswerTop": {
      "ja": {
        "question": "WindowsやMacでTranscribe Offlineは使えますか。",
        "answer": "現在のダウンロードでは使えません。公式サイトとリリース2.1.3はLinux版のみです。READMEはGitHub上のWindows用ファイルとmacOS用ディスクイメージを挙げますが、そのリポジトリは2026年12月25日に404エラーを返しました。",
        "bullets": [
          "音声テキスト、SRT字幕、話者付きの文字起こしを出力できます。",
          "ライブ文字起こしでは話している間に話者を区別できます。",
          "ローカルのチャットモデルが文字起こしへの質問に答えます。",
          "標準ではプロセッサーで処理し、VulkanとCUDAも同梱します。"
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
        "label": "Transcribe Offlineをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Transcribe Offlineとは",
        "anchor": "what-it-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件とダウンロード容量",
        "anchor": "requirements"
      },
      {
        "label": "公式情報で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "プライバシーとデータの流れ",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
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
        "label": "まとめ",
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
            "text": "Transcribe Offlineは、録音や会話をLinuxパソコン内で文字にする無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "プログラムと必要な音声モデルをダウンロードすると、開発者の説明では、文字起こしはクラウドではなく自分の端末で行われます。"
          }
        ],
        "items": [
          "保守状況：最新リリースは2.1.3（2026年11月10日）です。",
          "価格とライセンス：無料。アプリのコードはMIT、モデルはそれぞれのライセンスです。",
          "開発元：OpenResearchTools。",
          "音声モデル：ファイルはWhisper Large v3（Turboまたは通常版）、ライブはVoxtral Mini 4B Realtimeです。",
          "名称の注意：App Storeの「Transcribe Offline: Lyonesse」とは別のアプリです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "この記事は公式サイト、リポジトリ、リリースノート、ソースコード、モデルのページを2026年12月25日に確認してまとめたものです。PromptQuorumはアプリのインストール、実行、計測をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Transcribe Offlineをインストールする前に",
        "content": "**AppImageはREADMEのリンクではなく公式サイトかGitLabから入手し、モデルの保存容量も確保してください。**",
        "items": [
          "トップページで強調されていない点：[README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md)にはWindows版とmacOS版のダウンロードやGitHubリポジトリが今も載っていますが、確認時これらのGitHubページは404でした。",
          "ダウンロードは大容量です。本体は約644MB（x86-64）または約734MB（ARM64）で、モデルは別に取得します。",
          "注意点：開発者は、どのソフトも完全なプライバシーや安全は保証できないと述べ、READMEはコード署名の資金がない趣味の開発だとしています。",
          "ライセンス：話者を区別するモデルは、MITではなく[NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf)の下で公開された変換版です。",
          "代替候補：WindowsやmacOSが必要なら[Vibe](/ja/power-local-llm/vibe-transcribe-review)や[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)。",
          "このページで分かること：今使えるダウンロードと容量です。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはアプリをダウンロードもインストールもしていません。"
      },
      "overview": {
        "id": "what-it-is",
        "title": "Transcribe Offlineとは",
        "content": [
          "**Transcribe OfflineはRustで書かれたグラフィカルなアプリで、開発者自身のローカル実行環境[Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine)を動かします。** ファイルとライブの文字起こし、音声を聞きながらの確認と編集、書き出しに対応します。",
          "GitLabのリポジトリは、確認時に404エラーとなったGitHubプロジェクトの読み取り専用ミラーだと説明していますが、公式サイトはGitLabにリンクしています。似たアドレスのWeb文字起こしtranscribeoffline.appは別の開発者のものです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**AppImageは公式サイトとGitLabのリリースページからリンクされています。実行権限を付けて開いてください。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Linux x86-64",
            "入手方法": "[transcribeoffline.comのAppImage 2.1.3](https://transcribeoffline.com)"
          },
          {
            "項目": "Linux ARM64",
            "入手方法": "[ARM64版AppImage 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "項目": "価格",
            "入手方法": "無料"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "項目": "プライバシーの説明",
            "入手方法": "[公式サイト](https://transcribeoffline.com)のCookie & Privacy Policy"
          }
        ],
        "note": "リリースページにはAppImageと並んでSHA-256チェックサムが掲載されています。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件とダウンロード容量",
        "content": [
          "**現行のAppImageには最低メモリーやディストリビューションのバージョンは示されておらず、確かな数値はダウンロード容量です。**"
        ],
        "columns": [
          "項目",
          "公式情報の内容"
        ],
        "rows": [
          {
            "項目": "対応OS",
            "公式情報の内容": "Linux（x86-64またはARM64）"
          },
          {
            "項目": "グラフィック",
            "公式情報の内容": "任意。VulkanとCUDAを同梱し、標準はCPU"
          },
          {
            "項目": "CUDA GPUモード",
            "公式情報の内容": "システムのNVIDIAドライバーを使用"
          },
          {
            "項目": "ファイル用モデル",
            "公式情報の内容": "Turbo約1.6GB、Large v3約3.1GB"
          },
          {
            "項目": "ライブ用モデル",
            "公式情報の内容": "Voxtral Q4_0約2.5GB（大きい版は最大8.9GB）"
          },
          {
            "項目": "話者の区別",
            "公式情報の内容": "約0.47GB"
          },
          {
            "項目": "チャットモデル",
            "公式情報の内容": "任意のQwen 3.5 9B、約5.6GB以上"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "公式情報で確認できる機能",
        "content": [
          "**以下は開発者のREADMEとソースコードに基づく情報で、いずれもテストしていません。**"
        ],
        "items": [
          "**3種類の出力。** 音声テキスト、SRT字幕（話者なし）、話者付き文字起こし。",
          "**主な形式に対応。** WAV、MP3、M4A、MP4、MKV、FLAC、OGG、WebMなど。",
          "**編集画面。** 文字起こしと編集を並べて表示し、再生位置の追従、自動保存、話者名の変更ができます。",
          "**ローカルチャット。** llama.cppで動くGGUFモデルで文字起こしについて質問できます。",
          "**Anonymise（ベータ）。** ローカルモデルが置き換える名前などを探します。開発者は手作業での確認を求めています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとデータの流れ",
        "content": [
          "**[公式サイト](https://transcribeoffline.com)はローカル優先のアプリで、録音をクラウドに送らないと説明しています。** 確認したソースコードではモデルの取得先はHugging Faceで、初回設定にはインターネットが必要です。",
          "開発者は、どのソフトも完全なプライバシーは保証できないとし、機密性のある素材を扱う前に自分の脅威モデルと組織の規定を確認するよう勧めています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者の説明とソースコードの確認に基づくもので、監査ではありません。PromptQuorumは通信内容を観察していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Linuxユーザー**で、音声をアップロードせずにインタビューや講義を文字にしたい方。",
          "**動画に字幕を付けたい方。**",
          "**研究者やライター**で、音声を聞きながら文章を直したい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**精度と速度。** このアプリのベンチマークは見つからず、こちらでも実施していません。",
          "**オフラインでの利用。** ネットワークを切っての実行はしていません。",
          "**以前のリリースとパッケージ。** READMEはAPTやArchのパッケージも説明していますが、今もインストールできるかは確認していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "WindowsとMacにも対応"
          },
          {
            "アプリ": "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格・ライセンス": "無料・GPL-3.0",
            "主な違い": "ローカルAPIサーバーを提供"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格・ライセンス": "フリーミアム・MIT",
            "主な違い": "会議の要約が中心"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "ファイルではなくキー操作の音声入力"
          }
        ],
        "note": "価格とライセンスは各アプリのページで確認してください。Transcribe Offlineとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日本語の文字起こしはできますか。",
            "a": "ファイルにはWhisper Large v3、ライブにはVoxtral Mini 4B Realtimeを使い、どちらのモデルカードも対応言語に日本語を挙げています。このアプリでの日本語の精度は確認していません。"
          },
          {
            "q": "機密性のある録音は匿名化だけで十分ですか。",
            "a": "それだけに頼らないでください。開発者はベータ版とし、手作業の確認を求めています。これは法的助言ではありません。"
          },
          {
            "q": "NVIDIAのグラフィックカードは必要ですか。",
            "a": "不要です。標準はプロセッサーで、CUDAのほかVulkanも同梱されています。"
          },
          {
            "q": "相手を録音することを伝える必要はありますか。",
            "a": "法律で求められる地域では必要で、利用者の責任です。これは法的助言ではありません。"
          },
          {
            "q": "有料版はありますか。",
            "a": "開発者の案内にはありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Transcribe Offlineは、話者の区別と編集機能をまとめたローカルAI文字起こしを求めるLinuxユーザー向けの無料の選択肢です。現在使えるのはLinux版だけであること、READMEが古いこと、モデルが数GBになること、開発者が趣味の開発と説明していることを考慮してください。精度はここではテストしていません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Transcribe Offline公式サイト](https://transcribeoffline.com)、2026年12月25日確認。",
          "[GitLabリポジトリとREADME](https://gitlab.com/openresearchtools/transcribeoffline)、2026年12月25日確認。",
          "[リリースノート](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)、2026年11月10日のリリース2.1.3。",
          "[Hugging FaceのOpenResearchToolsモデルページ](https://huggingface.co/openresearchtools)、2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review) — 3つのOSで使えるローカル文字起こし。",
          "[TranscriptionSuiteレビュー](/ja/power-local-llm/transcriptionsuite-review) — APIを備えたローカル音声認識。",
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review) — ローカルの会議メモ。",
          "[Handyレビュー](/ja/power-local-llm/handy-review) — オフラインの音声入力。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "Transcribe Offline: hoje só o Linux tem download",
    "seoTitle": "Transcribe Offline: hoje só o Linux tem download",
    "intro": "O Transcribe Offline é um app de desktop gratuito e de código aberto da [OpenResearchTools](https://openresearchtools.com) que transcreve arquivos de áudio e vídeo, além de fala ao vivo, no seu computador. Esta análise se baseia no [site oficial](https://transcribeoffline.com), no [repositório no GitLab](https://gitlab.com/openresearchtools/transcribeoffline), nas notas de versão, no código e nas páginas dos modelos, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Transcribe Offline.",
    "metaDescription": "Análise do Transcribe Offline: app MIT gratuito de transcrição local. O README ainda cita Windows e Mac, mas esses links falharam na verificação.",
    "twitterDescription": "O Transcribe Offline transcreve de graça no seu computador. Os downloads atuais são só para Linux, embora o README ainda cite Windows e Mac.",
    "audience": "Usuários de Linux que procuram IA local para transcrever com identificação de falantes e precisam saber quais downloads funcionam, o tamanho e os limites apontados pelo desenvolvedor.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Transcribe Offline",
    "targetKeywords": [
      "transcribe offline análise",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "app de transcrição offline linux"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O Transcribe Offline é, segundo o desenvolvedor, um app gratuito sob licença MIT para transcrever arquivos e fala ao vivo localmente.** **Hoje há AppImages para Linux x86-64 e ARM64; os links para Windows e macOS que o README ainda mostra retornaram “não encontrado” na verificação.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso usar o Transcribe Offline no Windows ou no Mac?",
        "answer": "Não com os downloads atuais. O site e a versão 2.1.3 oferecem só Linux. O README cita um arquivo para Windows e uma imagem para macOS no GitHub, mas esse repositório retornou erro 404 em 25 de dezembro de 2026.",
        "bullets": [
          "Gera texto, legendas SRT ou transcrição com identificação de falantes.",
          "A transcrição ao vivo pode identificar falantes enquanto conversam.",
          "Um modelo de chat local pode responder sobre a transcrição.",
          "Por padrão usa o processador; Vulkan e CUDA vêm incluídos."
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
        "label": "Antes de instalar o Transcribe Offline",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Transcribe Offline?",
        "anchor": "what-it-is"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos e downloads",
        "anchor": "requirements"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Privacidade e fluxo de dados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O Transcribe Offline é um app de desktop gratuito que transforma gravações e fala ao vivo em texto no seu computador Linux."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa um programa e depois os modelos de voz necessários; segundo o desenvolvedor, a transcrição roda na sua máquina, não na nuvem."
          }
        ],
        "items": [
          "Manutenção: a versão mais recente é a 2.1.3, de 10 de novembro de 2026.",
          "Preço e licença: gratuito; o código do app é MIT e os modelos têm as próprias licenças.",
          "Desenvolvedor: OpenResearchTools.",
          "Modelos de voz: Whisper Large v3 (Turbo ou completo) para arquivos e Voxtral Mini 4B Realtime ao vivo.",
          "Atenção ao nome: não é o app que aparece na App Store como “Transcribe Offline: Lyonesse”."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, no repositório, nas notas de versão, no código e nas páginas dos modelos, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Transcribe Offline",
        "content": "**Baixe o AppImage pelo site ou pelo GitLab, não pelos links do README, e reserve espaço para os modelos.**",
        "items": [
          "O que a página inicial não destaca: o [README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md) ainda lista downloads para Windows e macOS e um repositório no GitHub; essas páginas do GitHub retornaram 404 na verificação.",
          "Os downloads são grandes: o programa tem cerca de 644 MB (x86-64) ou 734 MB (ARM64), e cada modelo é baixado à parte.",
          "Cuidado: o desenvolvedor diz que nenhum software pode garantir privacidade ou segurança absolutas, e o README chama o projeto de hobby sem verba para assinatura de código.",
          "Licenças: o modelo de identificação de falantes é uma conversão sob a [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf), não MIT.",
          "Alternativas: [Vibe](/pt/power-local-llm/vibe-transcribe-review) ou [TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) se você precisa de Windows ou macOS.",
          "O que esta página acrescenta: quais downloads funcionam hoje e o tamanho deles."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não baixou nem instalou o app."
      },
      "overview": {
        "id": "what-it-is",
        "title": "O que é o Transcribe Offline?",
        "content": [
          "**O Transcribe Offline é um app gráfico escrito em Rust que controla o motor local do próprio desenvolvedor, o [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine).** Ele cobre transcrição de arquivos e ao vivo, revisão e edição do texto com reprodução do áudio e exportação.",
          "O repositório no GitLab se descreve como espelho somente leitura de um projeto no GitHub que retornou erro 404 na verificação, enquanto o site aponta para o GitLab. Um transcritor web de endereço parecido, transcribeoffline.app, é de outro criador."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O AppImage é oferecido no site e na página de versões do GitLab: torne o arquivo executável e abra.**"
        ],
        "columns": [
          "Opção",
          "Onde obter"
        ],
        "rows": [
          {
            "Opção": "Linux x86-64",
            "Onde obter": "[AppImage 2.1.3 em transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Opção": "Linux ARM64",
            "Onde obter": "[AppImage ARM64 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "Opção": "Código-fonte",
            "Onde obter": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "Opção": "Preço",
            "Onde obter": "Gratuito"
          },
          {
            "Opção": "Site",
            "Onde obter": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "Opção": "Aviso de privacidade",
            "Onde obter": "No [site](https://transcribeoffline.com), em Cookie & Privacy Policy"
          }
        ],
        "note": "A página de versões traz somas SHA-256 ao lado dos AppImages."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos e downloads",
        "content": [
          "**Não há memória mínima nem versão de distribuição informadas para o AppImage atual; os números firmes são os tamanhos de download.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "O que dizem as fontes": "Linux, x86-64 ou ARM64"
          },
          {
            "Item": "Placa de vídeo",
            "O que dizem as fontes": "Opcional; Vulkan ou CUDA incluídos, CPU por padrão"
          },
          {
            "Item": "Modo GPU CUDA",
            "O que dizem as fontes": "Usa o driver NVIDIA do sistema"
          },
          {
            "Item": "Modelos para arquivos",
            "O que dizem as fontes": "Turbo cerca de 1,6 GB, Large v3 cerca de 3,1 GB"
          },
          {
            "Item": "Modelo ao vivo",
            "O que dizem as fontes": "Voxtral Q4_0 cerca de 2,5 GB (versões maiores até 8,9 GB)"
          },
          {
            "Item": "Identificação de falantes",
            "O que dizem as fontes": "Cerca de 0,47 GB"
          },
          {
            "Item": "Modelo de chat",
            "O que dizem as fontes": "Qwen 3.5 9B opcional, a partir de cerca de 5,6 GB"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens abaixo vêm do README e do código do desenvolvedor; nada foi testado.**"
        ],
        "items": [
          "**Três saídas de arquivo.** Texto, legendas SRT (sem falantes) ou transcrição com falantes.",
          "**Formatos comuns.** Entre eles WAV, MP3, M4A, MP4, MKV, FLAC, OGG e WebM.",
          "**Editor.** Transcrição e edição lado a lado, reprodução que acompanha o texto, salvamento automático e renomeação de falantes.",
          "**Chat local.** Perguntas sobre a transcrição com um modelo GGUF compatível com llama.cpp.",
          "**Anonymise (beta).** Um modelo local procura nomes e outros dados para substituir; o desenvolvedor pede revisão manual."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e fluxo de dados",
        "content": [
          "**O [site](https://transcribeoffline.com) descreve o app como local-first e diz que as gravações não vão para a nuvem.** No código que lemos, os downloads de modelos apontam para o Hugging Face, então a primeira configuração precisa de internet.",
          "O desenvolvedor acrescenta que nenhum software pode garantir privacidade absoluta e recomenda avaliar o seu modelo de ameaças e as regras da sua organização antes de processar material sensível."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor e uma leitura do código, não uma auditoria. A PromptQuorum não observou o tráfego de rede do app."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Linux** que querem transcrever entrevistas ou aulas sem enviar áudio.",
          "**Quem precisa de legendas** para vídeos.",
          "**Pesquisadores e redatores** que querem corrigir o texto ouvindo o áudio."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão e velocidade.** Não encontramos benchmark deste app nem fizemos nenhum.",
          "**Uso offline.** Não o rodamos sem rede.",
          "**Versões e pacotes antigos.** O README também descreve pacotes APT e Arch; não testamos se ainda instalam."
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
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Também no Windows e no Mac"
          },
          {
            "App": "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / GPL-3.0",
            "Principal diferença": "Oferece um servidor API local"
          },
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Voltado a resumos de reuniões"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Ditado por atalho em vez de arquivos"
          }
        ],
        "note": "Confira preço e licença na página de cada app; não testamos nenhum contra o Transcribe Offline."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas ele transcreve?",
            "a": "Usa Whisper Large v3 para arquivos e Voxtral Mini 4B Realtime ao vivo. As fichas dos dois modelos listam muitos idiomas, entre eles português, inglês, francês, japonês e coreano. A qualidade do app em cada idioma não foi verificada."
          },
          {
            "q": "A anonimização basta para gravações sensíveis?",
            "a": "Não confie só nela: o desenvolvedor a marca como beta e pede revisão manual. Isto não é aconselhamento jurídico."
          },
          {
            "q": "Preciso de uma placa NVIDIA?",
            "a": "Não. O processador é o padrão, e o Vulkan vem junto com o CUDA."
          },
          {
            "q": "Preciso avisar que estou gravando alguém?",
            "a": "Onde a lei exigir, sim, e a responsabilidade é sua. Isto não é aconselhamento jurídico."
          },
          {
            "q": "Existe versão paga?",
            "a": "O desenvolvedor não lista nenhuma."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Transcribe Offline é uma opção gratuita para usuários de Linux que querem IA local para transcrever com identificação de falantes e editor em um só app. Pese que hoje só o download de Linux funciona, que o README está desatualizado, que os modelos ocupam gigabytes e que o desenvolvedor o chama de projeto de hobby. A precisão não foi testada aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Transcribe Offline](https://transcribeoffline.com), lido em 25 de dezembro de 2026.",
          "[Repositório e README no GitLab](https://gitlab.com/openresearchtools/transcribeoffline), lidos em 25 de dezembro de 2026.",
          "[Notas de versão](https://gitlab.com/openresearchtools/transcribeoffline/-/releases), versão 2.1.3 de 10 de novembro de 2026.",
          "[Páginas de modelos da OpenResearchTools no Hugging Face](https://huggingface.co/openresearchtools), lidas em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review) — transcrição local em três sistemas.",
          "[Análise do TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) — voz para texto local com API.",
          "[Análise do Meetily](/pt/power-local-llm/meetily-review) — notas de reunião locais.",
          "[Análise do Handy](/pt/power-local-llm/handy-review) — ditado offline por atalho.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Transcribe Offline: التنزيل المتاح الآن لنظام Linux فقط",
    "seoTitle": "Transcribe Offline: التنزيل المتاح الآن لنظام Linux فقط",
    "intro": "Transcribe Offline تطبيق سطح مكتب مجاني مفتوح المصدر من [OpenResearchTools](https://openresearchtools.com) ينسخ ملفات الصوت والفيديو والكلام المباشر على جهازك. تستند هذه المراجعة إلى [الموقع الرسمي](https://transcribeoffline.com) و[مستودع GitLab](https://gitlab.com/openresearchtools/transcribeoffline) وملاحظات الإصدارات والشيفرة وصفحات النماذج، وقد قُرئت كلها في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق Transcribe Offline ولم يختبره.",
    "metaDescription": "مراجعة Transcribe Offline: تطبيق مجاني بترخيص MIT للنسخ المحلي. ما زال ملف README يذكر Windows وMac، لكن هذه الروابط لم تعمل عند التحقق منها.",
    "twitterDescription": "Transcribe Offline ينسخ الكلام مجانًا على جهازك. التنزيلات الحالية لنظام Linux فقط رغم أن ملف README ما زال يذكر Windows وMac.",
    "audience": "مستخدمو Linux الباحثون عن ذكاء اصطناعي محلي للنسخ مع تمييز المتحدثين والراغبون في معرفة أي التنزيلات تعمل وحجمها والقيود التي يذكرها المطوّر.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Transcribe Offline",
    "targetKeywords": [
      "مراجعة transcribe offline",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "تطبيق نسخ صوتي دون اتصال لينكس"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Transcribe Offline، وفق مطوّره، تطبيق مجاني بترخيص MIT لنسخ الملفات والكلام المباشر محليًا.** **المتاح اليوم ملفات AppImage لنظام Linux بمعماريتَي x86-64 وARM64؛ أما روابط Windows وmacOS التي ما زال ملف README يعرضها فأعادت «غير موجود» عند التحقق.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكنني استخدام Transcribe Offline على Windows أو Mac؟",
        "answer": "ليس من التنزيلات الحالية. يقدّم الموقع والإصدار 2.1.3 نظام Linux فقط. يذكر ملف README ملفًا لنظام Windows وصورة قرص لنظام macOS على GitHub، لكن ذلك المستودع أعاد خطأ 404 في 25 ديسمبر 2026.",
        "bullets": [
          "يُخرج نصًا أو ترجمة SRT أو نصًا مع تمييز المتحدثين.",
          "يمكن للنسخ المباشر تمييز المتحدثين أثناء الكلام.",
          "يمكن لنموذج محادثة محلي الإجابة عن أسئلة حول النص.",
          "يستخدم المعالج افتراضيًا، ويأتي معه Vulkan وCUDA."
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
        "label": "قبل تثبيت Transcribe Offline",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Transcribe Offline؟",
        "anchor": "what-it-is"
      },
      {
        "label": "من أين تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات وأحجام التنزيل",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "الخصوصية وتدفق البيانات",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "Transcribe Offline تطبيق سطح مكتب مجاني يحوّل التسجيلات والكلام المباشر إلى نص على حاسوبك بنظام Linux."
          },
          {
            "type": "plain-terms",
            "text": "تنزّل برنامجًا ثم نماذج الصوت التي يحتاجها، ويجري النسخ، وفق المطوّر، على جهازك لا في خدمة سحابية."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار هو 2.1.3 بتاريخ 10 نوفمبر 2026.",
          "السعر والترخيص: مجاني؛ شيفرة التطبيق بترخيص MIT وللنماذج تراخيصها الخاصة.",
          "المطوّر: OpenResearchTools.",
          "نماذج الصوت: Whisper Large v3 (Turbo أو الكامل) للملفات وVoxtral Mini 4B Realtime للبث المباشر.",
          "تنبيه للاسم: ليس هو التطبيق المعروض في App Store باسم «Transcribe Offline: Lyonesse»."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى الموقع والمستودع وملاحظات الإصدارات والشيفرة وصفحات النماذج، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يشغّله ولم يقِس أداءه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Transcribe Offline",
        "content": "**نزّل ملف AppImage من الموقع أو GitLab لا من روابط README، وخصّص مساحة للنماذج.**",
        "items": [
          "ما لا تبرزه الصفحة الرئيسية: ما زال ملف [README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md) يسرد تنزيلات Windows وmacOS ومستودعًا على GitHub؛ وقد أعادت صفحات GitHub هذه الخطأ 404 عند التحقق.",
          "التنزيلات كبيرة: البرنامج نحو 644 MB (x86-64) أو 734 MB (ARM64)، وكل نموذج يُنزَّل على حدة.",
          "تنبيه: يقول المطوّر إنه لا يمكن لأي برنامج ضمان خصوصية أو أمان مطلقين، ويصف README المشروع بأنه عمل هواية دون تمويل لتوقيع الشيفرة.",
          "التراخيص: نموذج تمييز المتحدثين تحويل منشور وفق [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf) وليس MIT.",
          "البدائل: [Vibe](/ar/power-local-llm/vibe-transcribe-review) أو [TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) إن كنت تحتاج Windows أو macOS.",
          "ما تضيفه هذه الصفحة: أي التنزيلات تعمل اليوم وما حجمها."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم ينزّل PromptQuorum التطبيق ولم يثبّته."
      },
      "overview": {
        "id": "what-it-is",
        "title": "ما هو Transcribe Offline؟",
        "content": [
          "**Transcribe Offline تطبيق رسومي مكتوب بلغة Rust يشغّل بيئة التنفيذ المحلية الخاصة بالمطوّر، [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine).** ويشمل نسخ الملفات والنسخ المباشر ومراجعة النص وتحريره مع تشغيل الصوت والتصدير.",
          "يصف مستودع GitLab نفسه بأنه مرآة للقراءة فقط لمشروع على GitHub أعاد خطأ 404 عند التحقق، بينما يشير الموقع إلى GitLab. أما أداة النسخ على الويب بعنوان مشابه، transcribeoffline.app، فهي لمطوّر آخر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "من أين تحصل عليه",
        "content": [
          "**رابط ملف AppImage موجود في الموقع وفي صفحة إصدارات GitLab: اجعل الملف قابلًا للتنفيذ ثم افتحه.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Linux x86-64",
            "طريقة الحصول عليه": "[AppImage 2.1.3 على transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "الخيار": "Linux ARM64",
            "طريقة الحصول عليه": "[AppImage ARM64 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "الخيار": "ملاحظة الخصوصية",
            "طريقة الحصول عليه": "في [الموقع](https://transcribeoffline.com) ضمن Cookie & Privacy Policy"
          }
        ],
        "note": "توجد في صفحة الإصدارات مجاميع تحقق SHA-256 بجانب ملفات AppImage."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات وأحجام التنزيل",
        "content": [
          "**لا يُذكر حد أدنى للذاكرة ولا إصدار توزيعة لملف AppImage الحالي؛ والأرقام الثابتة هي أحجام التنزيل.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "النظام",
            "ما تقوله المصادر": "Linux بمعمارية x86-64 أو ARM64"
          },
          {
            "البند": "الرسومات",
            "ما تقوله المصادر": "اختيارية؛ Vulkan أو CUDA مرفقان والافتراضي المعالج"
          },
          {
            "البند": "وضع GPU عبر CUDA",
            "ما تقوله المصادر": "يستخدم تعريف NVIDIA في النظام"
          },
          {
            "البند": "نماذج الملفات",
            "ما تقوله المصادر": "Turbo نحو 1.6 GB وLarge v3 نحو 3.1 GB"
          },
          {
            "البند": "نموذج البث المباشر",
            "ما تقوله المصادر": "Voxtral Q4_0 نحو 2.5 GB (والأكبر حتى 8.9 GB)"
          },
          {
            "البند": "تمييز المتحدثين",
            "ما تقوله المصادر": "نحو 0.47 GB"
          },
          {
            "البند": "نموذج المحادثة",
            "ما تقوله المصادر": "Qwen 3.5 9B اختياري، من نحو 5.6 GB"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تؤكدها المصادر",
        "content": [
          "**ما يلي مأخوذ من README وشيفرة المطوّر، ولم يُختبر منه شيء.**"
        ],
        "items": [
          "**ثلاثة مخرجات للملفات.** نص، أو ترجمة SRT (دون متحدثين)، أو نص مع تمييز المتحدثين.",
          "**صيغ شائعة.** منها WAV وMP3 وM4A وMP4 وMKV وFLAC وOGG وWebM.",
          "**محرّر.** عرض النص والتحرير جنبًا إلى جنب، وتشغيل يتبع النص، وحفظ تلقائي، وإعادة تسمية المتحدثين.",
          "**محادثة محلية.** أسئلة حول النص بنموذج GGUF متوافق مع llama.cpp.",
          "**Anonymise (تجريبي).** نموذج محلي يبحث عن أسماء وتفاصيل لاستبدالها؛ ويطلب المطوّر مراجعة النتيجة يدويًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية وتدفق البيانات",
        "content": [
          "**يصف [الموقع](https://transcribeoffline.com) التطبيق بأنه محلي أولًا ويقول إن التسجيلات لا تُرسل إلى السحابة.** وفي الشيفرة التي قرأناها تشير تنزيلات النماذج إلى Hugging Face، لذا يحتاج الإعداد الأول إلى الإنترنت.",
          "ويضيف المطوّر أنه لا يمكن لأي برنامج ضمان خصوصية مطلقة، وينصح بتقييم نموذج التهديد وقواعد مؤسستك قبل معالجة مادة حساسة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر وقراءة للشيفرة وليست تدقيقًا. لم يراقب PromptQuorum حركة شبكة التطبيق."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Linux** الراغبون في نسخ المقابلات أو المحاضرات دون رفع الصوت.",
          "**من يحتاج إلى ترجمة مصاحبة** لملفات الفيديو.",
          "**الباحثون والكتّاب** الذين يريدون تصحيح النص مع الاستماع."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة والسرعة.** لم نجد اختبار أداء لهذا التطبيق ولم نُجرِ أي اختبار.",
          "**العمل دون اتصال.** لم نشغّله بلا شبكة.",
          "**الإصدارات والحزم السابقة.** يصف README أيضًا حزم APT وArch، ولم نتحقق من أنها ما زالت تُثبَّت."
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
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "متاح أيضًا على Windows وMac"
          },
          {
            "التطبيق": "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "يوفّر خادم API محليًا"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الأساسي": "يركّز على ملخصات الاجتماعات"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "إملاء باختصار لا نسخ ملفات"
          }
        ],
        "note": "تحقّق من السعر والترخيص في صفحة كل تطبيق؛ لم نختبرها مقارنة بـTranscribe Offline."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي ينسخها؟",
            "a": "يستخدم Whisper Large v3 للملفات وVoxtral Mini 4B Realtime للبث المباشر، وتسرد بطاقتا النموذجين لغات كثيرة منها العربية والإنجليزية والفرنسية واليابانية والكورية. لم نتحقق من جودة التطبيق في كل لغة."
          },
          {
            "q": "هل تكفي إزالة الهوية للتسجيلات الحساسة؟",
            "a": "لا تعتمد عليها وحدها: يصنّفها المطوّر تجريبية ويطلب مراجعة يدوية. وهذا ليس استشارة قانونية."
          },
          {
            "q": "هل أحتاج إلى بطاقة NVIDIA؟",
            "a": "لا. المعالج هو الافتراضي، ويأتي Vulkan إلى جانب CUDA."
          },
          {
            "q": "هل يجب أن أخبر من أسجّله؟",
            "a": "حيث يشترط القانون ذلك نعم، وهذه مسؤوليتك. وهذا ليس استشارة قانونية."
          },
          {
            "q": "هل توجد نسخة مدفوعة؟",
            "a": "لا يذكر المطوّر أي نسخة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدّم Transcribe Offline خيارًا مجانيًا لمستخدمي Linux الراغبين في ذكاء اصطناعي محلي للنسخ مع تمييز المتحدثين ومحرّر في تطبيق واحد. وينبغي موازنة أن تنزيل Linux وحده يعمل اليوم، وأن README قديم، وأن النماذج بحجم غيغابايتات، وأن المطوّر يصفه بأنه عمل هواية. لم تُختبر الدقة هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Transcribe Offline](https://transcribeoffline.com)، قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitLab وملف README](https://gitlab.com/openresearchtools/transcribeoffline)، قُرئا في 25 ديسمبر 2026.",
          "[ملاحظات الإصدارات](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)، الإصدار 2.1.3 بتاريخ 10 نوفمبر 2026.",
          "[صفحات نماذج OpenResearchTools على Hugging Face](https://huggingface.co/openresearchtools)، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review) — نسخ محلي على ثلاثة أنظمة.",
          "[مراجعة TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) — تحويل محلي للكلام إلى نص مع API.",
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review) — ملاحظات اجتماعات محلية.",
          "[مراجعة Handy](/ar/power-local-llm/handy-review) — إملاء دون اتصال.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "title": "Transcribe Offline：现仅有 Linux 版",
    "seoTitle": "Transcribe Offline：现仅有 Linux 版",
    "intro": "Transcribe Offline 是 [OpenResearchTools](https://openresearchtools.com) 推出的免费开源桌面应用，在本机把音视频文件和实时语音转成文字。本文依据[官方网站](https://transcribeoffline.com)、[GitLab 仓库](https://gitlab.com/openresearchtools/transcribeoffline)、发布说明、源代码和模型页面整理，均于2026年12月25日查阅；PromptQuorum 没有安装或测试过 Transcribe Offline。",
    "metaDescription": "Transcribe Offline 评测：MIT 许可的免费本地转写应用。README 仍写着 Windows 和 Mac 版本，但核对时这些下载链接打不开。本页整理下载大小、功能与注意事项。",
    "twitterDescription": "Transcribe Offline 是免费的本机转写应用。目前只有 Linux 版可下载。",
    "audience": "想用带说话人区分的本地 AI 转写、并需要知道哪些下载可用、体积多大以及开发者说明了哪些限制的 Linux 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Transcribe Offline 评测",
    "targetKeywords": [
      "transcribe offline 评测",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "linux 离线转写软件"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Transcribe Offline 据开发者介绍是一款 MIT 许可的免费应用，可在本地转写文件和实时语音。** **目前提供的是 x86-64 和 ARM64 的 Linux AppImage；README 中仍显示的 Windows 和 macOS 链接在我们核对时返回“找不到”。**",
    "quickAnswerTop": {
      "zh": {
        "question": "可以在 Windows 或 Mac 上使用 Transcribe Offline 吗？",
        "answer": "目前的下载不行。官网和 2.1.3 版本只提供 Linux。README 提到 GitHub 上的 Windows 文件和 macOS 磁盘映像，但该仓库在2026年12月25日返回 404 错误。",
        "bullets": [
          "可输出语音文本、SRT 字幕或带说话人标记的文稿。",
          "实时转写可在说话时区分说话人。",
          "本地聊天模型可以回答关于文稿的问题。",
          "默认使用处理器，同时内置 Vulkan 和 CUDA。"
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
        "label": "安装 Transcribe Offline 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Transcribe Offline 是什么",
        "anchor": "what-it-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求与下载大小",
        "anchor": "requirements"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "隐私与数据流向",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
        "label": "资料来源",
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
            "text": "Transcribe Offline 是一款免费桌面应用，在你的 Linux 电脑上把录音和实时语音转成文字。"
          },
          {
            "type": "plain-terms",
            "text": "下载一个程序以及所需的语音模型后，据开发者介绍，转写在你的设备上完成，而不是云端服务。"
          }
        ],
        "items": [
          "维护情况：最新版本是2026年11月10日的 2.1.3。",
          "价格与许可证：免费；应用代码为 MIT，模型各有自己的许可证。",
          "开发者：OpenResearchTools。",
          "语音模型：文件用 Whisper Large v3（Turbo 或完整版），实时用 Voxtral Mini 4B Realtime。",
          "名称提醒：它并不是 App Store 中名为“Transcribe Offline: Lyonesse”的应用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据网站、仓库、发布说明、源代码和模型页面整理，查阅日期为2026年12月25日。PromptQuorum 没有安装、运行或测量该应用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Transcribe Offline 之前",
        "content": "**请从官网或 GitLab 下载 AppImage，不要用 README 里的链接，并为模型预留空间。**",
        "items": [
          "首页没有重点说明：[README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md) 仍列出 Windows 和 macOS 下载以及 GitHub 仓库；核对时这些 GitHub 页面返回 404。",
          "下载体积大：程序约 644 MB（x86-64）或 734 MB（ARM64），每个模型另行下载。",
          "注意：开发者称任何软件都无法保证绝对隐私或安全，README 称这是没有资金做代码签名的业余项目。",
          "许可证：说话人区分模型是按 [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf) 发布的转换版本，并非 MIT。",
          "替代方案：如需 Windows 或 macOS，可看 [Vibe](/zh/power-local-llm/vibe-transcribe-review) 或 [TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)。",
          "本页补充：今天哪些下载可用、有多大。"
        ],
        "note": "查阅于2026年12月25日；PromptQuorum 没有下载或安装该应用。"
      },
      "overview": {
        "id": "what-it-is",
        "title": "Transcribe Offline 是什么",
        "content": [
          "**Transcribe Offline 是用 Rust 编写的图形应用，驱动开发者自己的本地运行时 [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine)。** 支持文件转写、实时转写、边听边校对编辑文字，以及导出。",
          "GitLab 仓库自称是某个 GitHub 项目的只读镜像，而核对时该项目返回 404 错误，官网链接指向 GitLab。地址相近的网页转写工具 transcribeoffline.app 属于另一位开发者。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**AppImage 链接在官网和 GitLab 发布页上：给文件加上可执行权限后打开即可。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Linux x86-64",
            "获取方式": "[transcribeoffline.com 上的 AppImage 2.1.3](https://transcribeoffline.com)"
          },
          {
            "项目": "Linux ARM64",
            "获取方式": "[ARM64 版 AppImage 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "项目": "源代码",
            "获取方式": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "项目": "价格",
            "获取方式": "免费"
          },
          {
            "项目": "官网",
            "获取方式": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "项目": "隐私说明",
            "获取方式": "在[官网](https://transcribeoffline.com)的 Cookie & Privacy Policy 中"
          }
        ],
        "note": "发布页上在 AppImage 旁提供 SHA-256 校验文件。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求与下载大小",
        "content": [
          "**当前 AppImage 没有说明最低内存或发行版版本，可靠的数字是下载大小。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "系统",
            "来源说明": "Linux，x86-64 或 ARM64"
          },
          {
            "项目": "显卡",
            "来源说明": "可选；内置 Vulkan 或 CUDA，默认用 CPU"
          },
          {
            "项目": "CUDA GPU 模式",
            "来源说明": "使用系统的 NVIDIA 驱动"
          },
          {
            "项目": "文件模型",
            "来源说明": "Turbo 约 1.6 GB，Large v3 约 3.1 GB"
          },
          {
            "项目": "实时模型",
            "来源说明": "Voxtral Q4_0 约 2.5 GB（更大版本最多 8.9 GB）"
          },
          {
            "项目": "说话人区分",
            "来源说明": "约 0.47 GB"
          },
          {
            "项目": "聊天模型",
            "来源说明": "可选 Qwen 3.5 9B，约 5.6 GB 起"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下内容来自开发者的 README 和源代码，均未经测试。**"
        ],
        "items": [
          "**三种文件输出。** 语音文本、SRT 字幕（不区分说话人）或带说话人的文稿。",
          "**常见格式。** 包括 WAV、MP3、M4A、MP4、MKV、FLAC、OGG 和 WebM。",
          "**编辑器。** 文稿与编辑并排显示，播放跟随文字，自动保存，可重命名说话人。",
          "**本地聊天。** 用兼容 llama.cpp 的 GGUF 模型就文稿提问。",
          "**Anonymise（测试版）。** 本地模型查找需要替换的姓名等信息；开发者要求人工复核。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与数据流向",
        "content": [
          "**[官网](https://transcribeoffline.com)称该应用以本地优先，录音不会发送到云端。** 在我们阅读的源代码中，模型下载指向 Hugging Face，所以首次设置需要联网。",
          "开发者补充说任何软件都无法保证绝对隐私，并建议处理敏感内容前考虑自身威胁模型和组织规定。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发者的说明和源代码阅读结果，并非审计。PromptQuorum 没有观察该应用的网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**Linux 用户**，希望不上传音频即可转写访谈或课程。",
          "**需要给视频做字幕的人。**",
          "**研究者和写作者**，希望对照音频修改文字。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确率和速度。** 未找到该应用的基准测试，我们也没有做。",
          "**离线使用。** 我们没有在断网状态下运行。",
          "**旧版本和软件包。** README 还介绍了 APT 和 Arch 软件包；我们没有验证是否仍能安装。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "也支持 Windows 和 Mac"
          },
          {
            "应用": "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "提供本地 API 服务"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "侧重会议摘要"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "快捷键听写而非文件转写"
          }
        ],
        "note": "请在各应用页面核对价格和许可证；我们没有将它们与 Transcribe Offline 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "支持转写哪些语言？",
            "a": "文件用 Whisper Large v3，实时用 Voxtral Mini 4B Realtime，两个模型卡都列出多种语言，包括中文、英语、法语、日语和韩语。本应用在各语言上的质量未经核实。"
          },
          {
            "q": "匿名化足以处理敏感录音吗？",
            "a": "不要只依赖它：开发者标为测试版并要求人工复核。本文不构成法律建议。"
          },
          {
            "q": "需要 NVIDIA 显卡吗？",
            "a": "不需要。默认用处理器，除 CUDA 外还内置 Vulkan。"
          },
          {
            "q": "录音需要告知对方吗？",
            "a": "在法律要求的地区需要，这是你的责任。本文不构成法律建议。"
          },
          {
            "q": "有付费版吗？",
            "a": "开发者没有列出。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对想要本地 AI 转写、并希望在一个应用里得到说话人区分和编辑器的 Linux 用户，Transcribe Offline 是一个免费选择。需要权衡的是目前只有 Linux 下载可用、README 已过时、模型以 GB 计，以及开发者称其为业余项目。本文未测试准确率。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Transcribe Offline 官网](https://transcribeoffline.com)，2026年12月25日查阅。",
          "[GitLab 仓库与 README](https://gitlab.com/openresearchtools/transcribeoffline)，2026年12月25日查阅。",
          "[发布说明](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)，2026年11月10日的 2.1.3 版。",
          "[Hugging Face 上的 OpenResearchTools 模型页面](https://huggingface.co/openresearchtools)，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review) — 三大桌面系统上的本地转写。",
          "[TranscriptionSuite 评测](/zh/power-local-llm/transcriptionsuite-review) — 带 API 的本地语音识别。",
          "[Meetily 评测](/zh/power-local-llm/meetily-review) — 本地会议记录。",
          "[Handy 评测](/zh/power-local-llm/handy-review) — 离线快捷键听写。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "Transcribe Offline: 지금은 Linux만 다운로드",
    "seoTitle": "Transcribe Offline: 지금은 Linux만 다운로드",
    "intro": "Transcribe Offline은 [OpenResearchTools](https://openresearchtools.com)가 만든 무료 오픈소스 데스크톱 앱으로, 오디오·비디오 파일과 실시간 음성을 내 컴퓨터에서 글로 바꿉니다. 이 글은 2026년 12월 25일에 확인한 [공식 사이트](https://transcribeoffline.com), [GitLab 저장소](https://gitlab.com/openresearchtools/transcribeoffline), 릴리스 노트, 소스 코드, 모델 페이지를 바탕으로 하며, PromptQuorum은 Transcribe Offline을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Transcribe Offline 소개: MIT 라이선스의 무료 로컬 음성 변환 앱입니다. README에는 Windows와 Mac이 아직 적혀 있지만 확인 시 해당 링크는 열리지 않았습니다.",
    "twitterDescription": "Transcribe Offline은 내 컴퓨터에서 음성을 글로 바꾸는 무료 앱입니다. 현재 다운로드는 Linux용뿐입니다.",
    "audience": "화자 구분이 되는 로컬 AI 음성 변환을 원하며 어떤 다운로드가 작동하는지, 용량과 개발자가 밝힌 한계를 알아야 하는 Linux 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Transcribe Offline 리뷰",
    "targetKeywords": [
      "transcribe offline 리뷰",
      "transcribe offline linux",
      "transcribe offline appimage",
      "transcribe offline windows",
      "transcribe offline mac",
      "openresearchtools transcribe offline",
      "linux 오프라인 음성 변환"
    ],
    "current_models_mentioned": [
      "Whisper Large v3",
      "Voxtral Mini 4B Realtime",
      "Qwen 3.5 9B",
      "Sortformer"
    ],
    "current_hardware_mentioned": [
      "Linux",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Transcribe Offline은 개발자 설명에 따르면 파일과 실시간 음성을 로컬에서 글로 바꾸는 MIT 라이선스 무료 앱입니다.** **현재 제공되는 것은 x86-64와 ARM64용 Linux AppImage뿐이며, README에 남아 있는 Windows·macOS 링크는 확인 시 “찾을 수 없음”이었습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Windows나 Mac에서 Transcribe Offline을 쓸 수 있습니까?",
        "answer": "현재 다운로드로는 안 됩니다. 웹사이트와 2.1.3 릴리스는 Linux만 제공합니다. README는 GitHub의 Windows 파일과 macOS 디스크 이미지를 언급하지만, 해당 저장소는 2026년 12월 25일에 404 오류를 반환했습니다.",
        "bullets": [
          "음성 텍스트, SRT 자막, 화자 표시가 있는 녹취록을 출력합니다.",
          "실시간 변환은 말하는 동안 화자를 구분할 수 있습니다.",
          "로컬 채팅 모델이 녹취록에 관한 질문에 답합니다.",
          "기본값은 프로세서 처리이며 Vulkan과 CUDA가 포함됩니다."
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
        "label": "Transcribe Offline 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Transcribe Offline이란",
        "anchor": "what-it-is"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "시스템 요구 사항과 다운로드 용량",
        "anchor": "requirements"
      },
      {
        "label": "자료로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "개인정보와 데이터 흐름",
        "anchor": "privacy"
      },
      {
        "label": "어떤 분께 맞는가",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Transcribe Offline은 녹음과 실시간 음성을 내 Linux 컴퓨터에서 글로 바꾸는 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "프로그램과 필요한 음성 모델을 내려받으면, 개발자 설명에 따르면 변환은 클라우드가 아니라 사용자의 기기에서 이루어집니다."
          }
        ],
        "items": [
          "유지보수: 최신 릴리스는 2026년 11월 10일의 2.1.3입니다.",
          "가격과 라이선스: 무료이며 앱 코드는 MIT, 모델은 각자의 라이선스를 따릅니다.",
          "개발사: OpenResearchTools.",
          "음성 모델: 파일에는 Whisper Large v3(Turbo 또는 전체), 실시간에는 Voxtral Mini 4B Realtime.",
          "이름 주의: App Store의 “Transcribe Offline: Lyonesse” 앱과는 다릅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2026년 12월 25일에 확인한 웹사이트, 저장소, 릴리스 노트, 소스 코드, 모델 페이지를 바탕으로 합니다. PromptQuorum은 앱을 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Transcribe Offline 설치 전에",
        "content": "**README 링크가 아니라 웹사이트나 GitLab에서 AppImage를 받고, 모델을 저장할 공간을 확보하십시오.**",
        "items": [
          "홈페이지에서 앞세우지 않는 점: [README](https://gitlab.com/openresearchtools/transcribeoffline/-/blob/main/README.md)에는 Windows·macOS 다운로드와 GitHub 저장소가 아직 적혀 있지만, 확인 시 해당 GitHub 페이지는 404였습니다.",
          "다운로드가 큽니다. 프로그램은 약 644 MB(x86-64) 또는 734 MB(ARM64)이고 모델은 별도로 받습니다.",
          "주의: 개발자는 어떤 소프트웨어도 완전한 개인정보 보호나 보안을 보장할 수 없다고 하며, README는 코드 서명 비용이 없는 취미 프로젝트라고 밝힙니다.",
          "라이선스: 화자 구분 모델은 MIT가 아니라 [NVIDIA Open Model License](https://huggingface.co/openresearchtools/diar_streaming_sortformer_4spk-v2.1-gguf)로 공개된 변환본입니다.",
          "대안: Windows나 macOS가 필요하면 [Vibe](/ko/power-local-llm/vibe-transcribe-review) 또는 [TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review).",
          "이 페이지가 더하는 것: 지금 작동하는 다운로드와 그 용량."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 앱을 내려받거나 설치하지 않았습니다."
      },
      "overview": {
        "id": "what-it-is",
        "title": "Transcribe Offline이란",
        "content": [
          "**Transcribe Offline은 Rust로 만든 그래픽 앱으로, 개발자의 로컬 실행 환경인 [Openresearchtools-Engine](https://gitlab.com/openresearchtools/engine)을 구동합니다.** 파일 변환과 실시간 변환, 음성을 들으며 글을 검토·편집하는 기능, 내보내기를 지원합니다.",
          "GitLab 저장소는 확인 시 404 오류를 반환한 GitHub 프로젝트의 읽기 전용 미러라고 설명하며, 웹사이트는 GitLab으로 연결합니다. 비슷한 주소의 웹 변환 도구 transcribeoffline.app은 다른 개발자의 것입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**AppImage는 웹사이트와 GitLab 릴리스 페이지에 연결되어 있습니다. 실행 권한을 주고 여십시오.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Linux x86-64",
            "받는 방법": "[transcribeoffline.com의 AppImage 2.1.3](https://transcribeoffline.com)"
          },
          {
            "항목": "Linux ARM64",
            "받는 방법": "[ARM64 AppImage 2.1.3](https://gitlab.com/openresearchtools/transcribeoffline/-/releases)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[openresearchtools/transcribeoffline](https://gitlab.com/openresearchtools/transcribeoffline)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[transcribeoffline.com](https://transcribeoffline.com)"
          },
          {
            "항목": "개인정보 안내",
            "받는 방법": "[웹사이트](https://transcribeoffline.com)의 Cookie & Privacy Policy"
          }
        ],
        "note": "릴리스 페이지에는 AppImage 옆에 SHA-256 체크섬이 있습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "시스템 요구 사항과 다운로드 용량",
        "content": [
          "**현재 AppImage에는 최소 메모리나 배포판 버전이 명시되어 있지 않으며, 확실한 수치는 다운로드 용량입니다.**"
        ],
        "columns": [
          "항목",
          "자료에 나온 내용"
        ],
        "rows": [
          {
            "항목": "시스템",
            "자료에 나온 내용": "Linux, x86-64 또는 ARM64"
          },
          {
            "항목": "그래픽",
            "자료에 나온 내용": "선택 사항, Vulkan·CUDA 포함, 기본은 CPU"
          },
          {
            "항목": "CUDA GPU 모드",
            "자료에 나온 내용": "시스템의 NVIDIA 드라이버 사용"
          },
          {
            "항목": "파일용 모델",
            "자료에 나온 내용": "Turbo 약 1.6 GB, Large v3 약 3.1 GB"
          },
          {
            "항목": "실시간 모델",
            "자료에 나온 내용": "Voxtral Q4_0 약 2.5 GB(더 큰 버전은 최대 8.9 GB)"
          },
          {
            "항목": "화자 구분",
            "자료에 나온 내용": "약 0.47 GB"
          },
          {
            "항목": "채팅 모델",
            "자료에 나온 내용": "선택형 Qwen 3.5 9B, 약 5.6 GB 이상"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인된 기능",
        "content": [
          "**아래 항목은 개발자의 README와 소스 코드에 따른 것이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**세 가지 파일 출력.** 음성 텍스트, SRT 자막(화자 구분 없음), 화자 표시 녹취록.",
          "**일반 형식 지원.** WAV, MP3, M4A, MP4, MKV, FLAC, OGG, WebM 등.",
          "**편집기.** 녹취록과 편집 화면을 나란히 보고, 재생이 글을 따라가며, 자동 저장과 화자 이름 변경이 됩니다.",
          "**로컬 채팅.** llama.cpp와 호환되는 GGUF 모델로 녹취록에 대해 질문합니다.",
          "**Anonymise(베타).** 로컬 모델이 바꿀 이름 등을 찾으며, 개발자는 직접 검토하라고 안내합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 데이터 흐름",
        "content": [
          "**[웹사이트](https://transcribeoffline.com)는 로컬 우선 앱이며 녹음을 클라우드로 보내지 않는다고 설명합니다.** 확인한 소스 코드에서 모델 다운로드는 Hugging Face를 가리키므로 처음 설정에는 인터넷이 필요합니다.",
          "개발자는 어떤 소프트웨어도 완전한 개인정보 보호를 보장할 수 없다며, 민감한 자료를 처리하기 전에 위협 모델과 조직 규정을 검토하라고 권합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명과 소스 코드 확인 결과이며 감사가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 관찰하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "어떤 분께 맞는가",
        "items": [
          "**Linux 사용자** 중 음성을 올리지 않고 인터뷰나 강의를 글로 만들려는 분.",
          "**영상 자막이 필요한 분.**",
          "**연구자와 작가** 중 음성을 들으며 글을 고치려는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도와 속도.** 이 앱의 벤치마크를 찾지 못했고 직접 하지도 않았습니다.",
          "**오프라인 사용.** 네트워크를 끊고 실행하지 않았습니다.",
          "**이전 릴리스와 패키지.** README는 APT·Arch 패키지도 설명하지만 지금도 설치되는지는 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격/라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "무료 / MIT",
            "주요 차이": "Windows와 Mac도 지원"
          },
          {
            "앱": "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "무료 / GPL-3.0",
            "주요 차이": "로컬 API 서버 제공"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "부분 유료 / MIT",
            "주요 차이": "회의 요약에 집중"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "무료 / MIT",
            "주요 차이": "파일이 아닌 단축키 받아쓰기"
          }
        ],
        "note": "가격과 라이선스는 각 앱 페이지에서 확인하십시오. Transcribe Offline과 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어를 변환할 수 있습니까?",
            "a": "파일에는 Whisper Large v3, 실시간에는 Voxtral Mini 4B Realtime을 사용하며 두 모델 카드 모두 지원 언어에 한국어를 포함합니다. 이 앱의 한국어 정확도는 확인하지 않았습니다."
          },
          {
            "q": "민감한 녹음에 익명화만으로 충분합니까?",
            "a": "그것만 믿지 마십시오. 개발자는 베타로 표시하고 직접 검토하라고 합니다. 이는 법률 자문이 아닙니다."
          },
          {
            "q": "NVIDIA 그래픽 카드가 필요합니까?",
            "a": "아닙니다. 기본은 프로세서이며 CUDA와 함께 Vulkan도 들어 있습니다."
          },
          {
            "q": "녹음한다고 상대에게 알려야 합니까?",
            "a": "법에서 요구하는 곳에서는 그렇고 이는 사용자의 책임입니다. 이는 법률 자문이 아닙니다."
          },
          {
            "q": "유료 버전이 있습니까?",
            "a": "개발자가 안내한 것은 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Transcribe Offline은 화자 구분과 편집기를 한 앱에서 쓰는 로컬 AI 음성 변환을 원하는 Linux 사용자를 위한 무료 선택지입니다. 지금은 Linux 다운로드만 작동하고, README가 오래되었으며, 모델이 수 GB이고, 개발자가 취미 프로젝트라고 설명하는 점을 고려하십시오. 정확도는 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Transcribe Offline 웹사이트](https://transcribeoffline.com), 2026년 12월 25일 확인.",
          "[GitLab 저장소와 README](https://gitlab.com/openresearchtools/transcribeoffline), 2026년 12월 25일 확인.",
          "[릴리스 노트](https://gitlab.com/openresearchtools/transcribeoffline/-/releases), 2026년 11월 10일 2.1.3 릴리스.",
          "[Hugging Face의 OpenResearchTools 모델 페이지](https://huggingface.co/openresearchtools), 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review) — 세 가지 데스크톱에서 쓰는 로컬 변환.",
          "[TranscriptionSuite 리뷰](/ko/power-local-llm/transcriptionsuite-review) — API가 있는 로컬 음성 인식.",
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 로컬 회의록.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review) — 오프라인 단축키 받아쓰기.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
