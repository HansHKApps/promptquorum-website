// AudioScript Review: Live Subtitles, Unsigned Builds
// Slug: audioscript-review
// Sources (all read 2026-12-25, no hands-on testing): audioscript.looplooptech.com (page, FAQ, llms.txt), GitHub niyongsheng/AudioScript (README, LICENSE, releases, commits, issue #17). Facts: docs/name-search-facts/audioscript.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://audioscript.looplooptech.com/",
    "nugget": {
      "angle": "unsigned builds",
      "fact": "The installers are not signed: the official FAQ says macOS may report the app as damaged and Windows may block it through SmartScreen or Smart App Control.",
      "sourceUrl": "https://audioscript.looplooptech.com/#faq",
      "readDate": "2026-12-25"
    },
    "title": "AudioScript Review: Live Subtitles, Unsigned Builds",
    "seoTitle": "AudioScript Review: Live Subtitles, Unsigned Builds",
    "intro": "AudioScript is a free, MIT-licensed desktop app that turns system audio, app audio or your microphone into live subtitles with a translation below, for macOS, Windows and Ubuntu. The version reviewed is 0.8.0 (released 18 December 2026); the newest code change we found is dated 21 December 2026. This review is based on the official website and the GitHub project, read on 25 December 2026; PromptQuorum has not installed or tested AudioScript.",
    "metaDescription": "AudioScript review: free offline live subtitles and translation for desktop audio. Unsigned installers, model sizes, platform limits and privacy.",
    "twitterDescription": "AudioScript review: free offline live subtitles and translation for desktop audio. Unsigned installers, model sizes, platform limits and privacy.",
    "audience": "People who want live subtitles for foreign-language videos, podcasts or meetings and want to know what to expect before installing.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AudioScript review",
    "targetKeywords": [
      "AudioScript review",
      "audioscript app",
      "offline live subtitles",
      "system audio transcription",
      "bilingual subtitles desktop"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScript is a free open-source desktop app that shows live bilingual subtitles for the audio your computer plays or records.** **Its installers are not signed, so expect a macOS or Windows security warning.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does AudioScript work offline?",
        "answer": "According to the project, yes: recognition, translation and speaker separation run on the device, and Chinese and English models ship in the installer.",
        "bullets": [
          "Speech models and a translation model are bundled for Chinese and English.",
          "Other languages need optional model downloads.",
          "Anonymous usage statistics and crash reports can be switched off."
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
        "label": "Before You Install AudioScript",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is AudioScript?",
        "anchor": "what-is-audioscript"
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
            "text": "AudioScript is a desktop app that listens to your computer audio or microphone and shows subtitles with a translation, using models that run on your own machine."
          },
          {
            "type": "plain-terms",
            "text": "You press start, pick what to listen to and the two languages, and a floating subtitle window appears over your video or meeting."
          }
        ],
        "items": [
          "Free and MIT-licensed; developed on GitHub by niyongsheng.",
          "Captures system audio, up to four chosen apps, the microphone or a mix.",
          "Runs on Apple Silicon Macs, 64-bit Windows 10 or later and Ubuntu 24.",
          "Bundled models cover Chinese and English.",
          "Last update found: 21 December 2026, so no stale-project warning applies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Claims on this page come from the maker. PromptQuorum ran no transcription, translation or speed tests."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install AudioScript",
        "content": "**The installers are unsigned, so your operating system will question them before the first start.** The [official FAQ](https://audioscript.looplooptech.com/#faq) explains the steps.",
        "items": [
          "Not up front: per the FAQ, macOS may say the app is damaged until you remove the quarantine flag in Terminal, and Windows may show SmartScreen or block the installer with Smart App Control.",
          "Known problem (user report): in [issue 17](https://github.com/niyongsheng/AudioScript/issues/17) a Windows user could not capture Microsoft Teams as a single app; a later comment says system-audio capture worked.",
          "Be careful: the FAQ suggests turning Smart App Control off for blocked installs, which lowers protection for the whole PC. Recording other people may require their consent where you live.",
          "Alternatives: [Buzz](/power-local-llm/buzz-captions-review) for files and subtitles, [Meetily](/power-local-llm/meetily-review) for meeting summaries.",
          "What this page adds: platform limits, model sizes and the network connections in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed AudioScript."
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "What Is AudioScript?",
        "content": [
          "**AudioScript is a local speech-to-text and translation app with a floating subtitle window and a transcript library.** The source text appears above and the translation below, according to the [official site](https://audioscript.looplooptech.com/).",
          "Meeting mode records a local WAV file; after the meeting you can run speaker separation offline, rename speakers and re-translate. Every transcript is saved as Markdown in an AudioScript folder in your home directory, and local recordings such as MP3, M4A or FLAC can be imported."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**AudioScript is a free download from the official website, which links the files on GitHub.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS 14.2 or later",
            "How to get it": "Apple Silicon only, .dmg or .pkg from the [download section](https://audioscript.looplooptech.com/#download)"
          },
          {
            "Option": "Windows 10 or later",
            "How to get it": "64-bit .exe or .msi installer ([download](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Option": "Ubuntu 24",
            "How to get it": ".deb or AppImage; the site calls Linux second-tier support ([download](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Option": "Website",
            "How to get it": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript), MIT license"
          },
          {
            "Option": "All releases",
            "How to get it": "[releases page](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "The 0.8.0 installers are roughly 200 to 315 MB because they include the recognition and translation models."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The features below are the ones the project documents.**"
        ],
        "items": [
          "**Live subtitles.** A small bundled Zipformer model handles Chinese and English; optional models are X-ASR, Nemotron 3.5 and Qwen3-ASR.",
          "**Translation.** The bundled OPUS-MT model translates English and Chinese in both directions. Optional LMT-60 and NLLB-200 downloads add languages; NLLB-200 is licensed for non-commercial use only.",
          "**Overlay.** Always on top, click-through when locked, adjustable size and opacity.",
          "**Glossary and voiceprints.** You can fix preferred translations of terms and let the app recognise named speakers in later meetings.",
          "**System requirements.** x86-64 processors need SSE4.1. Capturing single apps needs macOS 14.4, Windows build 20348 or Linux with PipeWire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The project says recognition, translation and speaker separation run on the device and that no audio or transcript text is uploaded.** Transcripts, recordings, voiceprints and glossaries stay on the computer.",
          "The network is used for model downloads, updates and error reports. The README says anonymous analytics (Aptabase) and crash reports (Sentry) are active unless you disable both under General, then Privacy. These are the maker statements; PromptQuorum did not inspect the traffic."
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
            "App": "[Buzz](/power-local-llm/buzz-captions-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Transcribes and translates audio and video files with Whisper and exports subtitles"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Meeting notes with Ollama summaries; speaker diarization is in the paid Pro tier"
          },
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "File and recording transcription with Whisper, Parakeet and Nemotron"
          }
        ],
        "note": "Check each app's own page before choosing; PromptQuorum did not test these apps against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages can AudioScript translate without extra downloads?",
            "a": "Only English and Chinese, through the bundled OPUS-MT model. For other pairs you download LMT-60 or NLLB-200 inside the app."
          },
          {
            "q": "Can the overlay cover a full-screen video?",
            "a": "The FAQ says it does on macOS, and on Windows except in exclusive full-screen games. On GNOME under Wayland the window does not stay on top without a setting."
          },
          {
            "q": "Is there an Intel Mac build?",
            "a": "No. The download page says there is no Intel Mac build at the moment."
          },
          {
            "q": "How fast is the translation?",
            "a": "The maker reports 70 to 77 ms per sentence for the default model on Apple Silicon. PromptQuorum did not measure it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AudioScript fits people who want free live bilingual subtitles that, according to the project, are processed on their own computer, especially between Chinese and English, where no extra download is needed. The costs are unsigned installers, optional downloads for other languages and analytics that you have to switch off yourself. Quality and speed were not tested here."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[AudioScript website](https://audioscript.looplooptech.com/): features, models, platforms and FAQ, read 25 December 2026.",
          "[AudioScript on GitHub](https://github.com/niyongsheng/AudioScript): README, license, releases and commits, read 25 December 2026.",
          "[Issue 17](https://github.com/niyongsheng/AudioScript/issues/17): user report about capturing Teams audio, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Buzz Review](/power-local-llm/buzz-captions-review)",
          "[Local voice and audio tools compared](/power-local-llm/local-llm-voice-audio-compared): the comparison guide for this category.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "AudioScript Review: Live Subtitles, Unsigned Builds",
      "description": "AudioScript review: free offline live subtitles and translation for desktop audio. Unsigned installers, model sizes, platform limits and privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/audioscript-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want live subtitles for foreign-language audio on their own computer"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "AudioScript"
        },
        {
          "@type": "Thing",
          "name": "Speech recognition"
        },
        {
          "@type": "Thing",
          "name": "Live subtitles"
        },
        {
          "@type": "Thing",
          "name": "Meeting transcription"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/audioscript-review"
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
          "name": "AudioScript Review",
          "item": "https://www.promptquorum.com/power-local-llm/audioscript-review"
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
    "title": "AudioScript: Live-Untertitel, Installer unsigniert",
    "seoTitle": "AudioScript: Live-Untertitel, Installer unsigniert",
    "intro": "AudioScript ist eine kostenlose Desktop-App unter MIT-Lizenz, die aus Systemton, App-Ton oder Mikrofon Live-Untertitel mit Übersetzung darunter erzeugt, für macOS, Windows und Ubuntu. Geprüft wurde Version 0.8.0 (veröffentlicht am 18. Dezember 2026); die neueste Codeänderung, die wir gefunden haben, stammt vom 21. Dezember 2026. Diese Rezension stützt sich auf die offizielle Website und das GitHub-Projekt, gelesen am 25. Dezember 2026; PromptQuorum hat AudioScript weder installiert noch getestet.",
    "metaDescription": "AudioScript-Rezension: kostenlose Offline-Untertitel mit Übersetzung für den Desktop. Unsignierte Installer, Modellgrößen, Plattformen, Datenschutz.",
    "twitterDescription": "AudioScript-Rezension: kostenlose Offline-Untertitel mit Übersetzung für den Desktop. Unsignierte Installer, Modellgrößen, Plattformen, Datenschutz.",
    "audience": "Menschen, die Live-Untertitel für fremdsprachige Videos, Podcasts oder Meetings suchen und vor der Installation wissen wollen, was sie erwartet.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AudioScript Rezension",
    "targetKeywords": [
      "AudioScript Rezension",
      "audioscript app",
      "Offline Live-Untertitel",
      "Systemton transkribieren",
      "zweisprachige Untertitel"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScript ist eine kostenlose Open-Source-App, die zum Ton, den Ihr Rechner abspielt oder aufnimmt, zweisprachige Live-Untertitel anzeigt.** **Die Installer sind nicht signiert, rechnen Sie also mit einer Sicherheitswarnung von macOS oder Windows.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert AudioScript offline?",
        "answer": "Laut Projekt ja: Erkennung, Übersetzung und Sprechertrennung laufen auf dem Gerät, und Modelle für Chinesisch und Englisch liegen dem Installer bei.",
        "bullets": [
          "Sprach- und Übersetzungsmodell für Chinesisch und Englisch sind enthalten.",
          "Weitere Sprachen erfordern zusätzliche Modell-Downloads.",
          "Anonyme Nutzungsstatistik und Absturzberichte lassen sich abschalten."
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
        "label": "Bevor Sie AudioScript installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist AudioScript?",
        "anchor": "what-is-audioscript"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Was die App kann",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "AudioScript ist eine Desktop-App, die Computerton oder Mikrofon mithört und Untertitel samt Übersetzung anzeigt, mit Modellen, die auf Ihrem eigenen Rechner laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken Start, wählen die Tonquelle und die beiden Sprachen, und ein schwebendes Untertitelfenster erscheint über Video oder Meeting."
          }
        ],
        "items": [
          "Kostenlos unter MIT-Lizenz; auf GitHub von niyongsheng entwickelt.",
          "Erfasst Systemton, bis zu vier ausgewählte Apps, das Mikrofon oder eine Mischung.",
          "Läuft auf Apple-Silicon-Macs, 64-Bit-Windows ab Version 10 und Ubuntu 24.",
          "Die mitgelieferten Modelle decken Chinesisch und Englisch ab.",
          "Letzte gefundene Aktualisierung: 21. Dezember 2026, daher kein Veraltet-Hinweis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Angaben auf dieser Seite stammen vom Hersteller. PromptQuorum hat keine Tests zu Transkription, Übersetzung oder Tempo durchgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie AudioScript installieren",
        "content": "**Die Installer sind unsigniert, daher fragt Ihr Betriebssystem vor dem ersten Start nach.** Die [offizielle FAQ](https://audioscript.looplooptech.com/#faq) erklärt die Schritte.",
        "items": [
          "Nicht auf den ersten Blick: Laut FAQ meldet macOS die App eventuell als beschädigt, bis Sie das Quarantäne-Attribut im Terminal entfernen; Windows zeigt möglicherweise SmartScreen oder blockiert den Installer mit Smart App Control.",
          "Bekanntes Problem (Nutzerbericht): In [Issue 17](https://github.com/niyongsheng/AudioScript/issues/17) konnte ein Windows-Nutzer Microsoft Teams nicht als einzelne App erfassen; laut einem späteren Kommentar funktionierte die Systemton-Erfassung.",
          "Vorsicht: Die FAQ rät bei blockierter Installation, Smart App Control abzuschalten; das senkt den Schutz des gesamten PCs. Für Aufnahmen anderer Personen kann deren Einwilligung nötig sein.",
          "Alternativen: [Buzz](/de/power-local-llm/buzz-captions-review) für Dateien und Untertitel, [Meetily](/de/power-local-llm/meetily-review) für Meeting-Zusammenfassungen.",
          "Was diese Seite ergänzt: Plattformgrenzen, Modellgrößen und Netzwerkverbindungen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat AudioScript nicht installiert."
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "Was ist AudioScript?",
        "content": [
          "**AudioScript ist eine lokale App für Spracherkennung und Übersetzung mit schwebendem Untertitelfenster und Transkriptarchiv.** Laut [offizieller Website](https://audioscript.looplooptech.com/) steht der Originaltext oben und die Übersetzung darunter.",
          "Im Meeting-Modus wird eine lokale WAV-Datei aufgenommen; danach lassen sich die Sprecher offline trennen, umbenennen und die Sätze neu übersetzen. Jedes Transkript wird als Markdown im Ordner AudioScript in Ihrem Benutzerverzeichnis gespeichert, und Aufnahmen wie MP3, M4A oder FLAC können importiert werden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**AudioScript gibt es kostenlos auf der offiziellen Website, die auf die Dateien bei GitHub verlinkt.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS ab 14.2",
            "So bekommen Sie es": "Nur Apple Silicon, .dmg oder .pkg im [Download-Bereich](https://audioscript.looplooptech.com/#download)"
          },
          {
            "Option": "Windows ab 10",
            "So bekommen Sie es": "64-Bit-Installer als .exe oder .msi ([Download](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Option": "Ubuntu 24",
            "So bekommen Sie es": ".deb oder AppImage; Linux gilt laut Website als zweitrangig unterstützt ([Download](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript), MIT-Lizenz"
          },
          {
            "Option": "Alle Versionen",
            "So bekommen Sie es": "[Releases-Seite](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "Die Installer der Version 0.8.0 sind etwa 200 bis 315 MB groß, weil Erkennungs- und Übersetzungsmodelle enthalten sind."
      },
      "features": {
        "id": "key-features",
        "title": "Was die App kann",
        "content": [
          "**Die folgenden Funktionen sind die, die das Projekt dokumentiert.**"
        ],
        "items": [
          "**Live-Untertitel.** Ein kleines mitgeliefertes Zipformer-Modell verarbeitet Chinesisch und Englisch; optional sind X-ASR, Nemotron 3.5 und Qwen3-ASR.",
          "**Übersetzung.** Das mitgelieferte OPUS-MT übersetzt zwischen Englisch und Chinesisch in beide Richtungen. LMT-60 und NLLB-200 als optionale Downloads ergänzen Sprachen; NLLB-200 ist nur für nichtkommerzielle Nutzung lizenziert.",
          "**Overlay.** Immer im Vordergrund, im gesperrten Zustand klickdurchlässig, Größe und Deckkraft einstellbar.",
          "**Glossar und Stimmprofile.** Sie können Übersetzungen von Fachbegriffen festlegen und benannte Sprecher in späteren Meetings wiedererkennen lassen.",
          "**Systemanforderungen.** x86-64-Prozessoren brauchen SSE4.1. Die Erfassung einzelner Apps erfordert macOS 14.4, Windows-Build 20348 oder Linux mit PipeWire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt laufen Erkennung, Übersetzung und Sprechertrennung auf dem Gerät, und weder Ton noch Transkripttext werden hochgeladen.** Transkripte, Aufnahmen, Stimmprofile und Glossare bleiben auf dem Rechner.",
          "Das Netzwerk wird für Modell-Downloads, Updates und Fehlerberichte genutzt. Laut README sind anonyme Statistik (Aptabase) und Absturzberichte (Sentry) aktiv, bis Sie beide unter Allgemein, Datenschutz abschalten. Das sind Angaben des Herstellers; PromptQuorum hat den Datenverkehr nicht untersucht."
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
            "App": "[Buzz](/de/power-local-llm/buzz-captions-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Transkribiert und übersetzt Audio- und Videodateien mit Whisper und exportiert Untertitel"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Meeting-Notizen mit Ollama-Zusammenfassungen; Sprechertrennung nur im kostenpflichtigen Pro-Tarif"
          },
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Transkription von Dateien und Aufnahmen mit Whisper, Parakeet und Nemotron"
          }
        ],
        "note": "Prüfen Sie vor der Wahl die Seite der jeweiligen App; PromptQuorum hat diese Apps nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen übersetzt AudioScript ohne zusätzliche Downloads?",
            "a": "Nur Englisch und Chinesisch, über das mitgelieferte OPUS-MT. Für andere Sprachpaare laden Sie LMT-60 oder NLLB-200 in der App herunter."
          },
          {
            "q": "Liegt das Overlay auch über Videos im Vollbild?",
            "a": "Laut FAQ auf macOS ja, unter Windows außer bei Spielen im exklusiven Vollbild. Unter GNOME mit Wayland bleibt das Fenster ohne eine Einstellung nicht im Vordergrund."
          },
          {
            "q": "Gibt es eine Version für Intel-Macs?",
            "a": "Nein. Laut Download-Seite gibt es derzeit keinen Build für Intel-Macs."
          },
          {
            "q": "Wie schnell ist die Übersetzung?",
            "a": "Der Hersteller nennt 70 bis 77 ms je Satz für das Standardmodell auf Apple Silicon. PromptQuorum hat das nicht gemessen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "AudioScript passt zu Menschen, die kostenlose zweisprachige Live-Untertitel möchten, die laut Projekt auf dem eigenen Rechner verarbeitet werden, besonders zwischen Chinesisch und Englisch, wo kein Zusatzdownload nötig ist. Der Preis dafür sind unsignierte Installer, Downloads für weitere Sprachen und eine Statistik, die Sie selbst abschalten müssen. Qualität und Tempo wurden hier nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[AudioScript-Website](https://audioscript.looplooptech.com/): Funktionen, Modelle, Plattformen und FAQ, gelesen am 25. Dezember 2026.",
          "[AudioScript auf GitHub](https://github.com/niyongsheng/AudioScript): README, Lizenz, Releases und Commits, gelesen am 25. Dezember 2026.",
          "[Issue 17](https://github.com/niyongsheng/AudioScript/issues/17): Nutzerbericht zur Erfassung von Teams-Ton, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Buzz-Rezension](/de/power-local-llm/buzz-captions-review)",
          "[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared): der Vergleich für diese Kategorie.",
          "[Verzeichnis für lokale LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "AudioScript : sous-titres en direct, sans signature",
    "seoTitle": "AudioScript : sous-titres en direct, sans signature",
    "intro": "AudioScript est une application de bureau gratuite sous licence MIT qui transforme le son du système, d’une application ou du micro en sous-titres en direct avec leur traduction, pour macOS, Windows et Ubuntu. La version examinée est la 0.8.0 (publiée le 18 décembre 2026) ; la modification de code la plus récente trouvée date du 21 décembre 2026. Cet avis s’appuie sur le site officiel et le projet GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé AudioScript.",
    "metaDescription": "Avis AudioScript : sous-titres et traduction hors ligne, gratuits. Installateurs non signés, taille des modèles, plateformes et confidentialité.",
    "twitterDescription": "Avis AudioScript : sous-titres et traduction hors ligne, gratuits. Installateurs non signés, taille des modèles, plateformes et confidentialité.",
    "audience": "Les personnes qui veulent des sous-titres en direct pour des vidéos, podcasts ou réunions en langue étrangère et savoir à quoi s’attendre.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis AudioScript",
    "targetKeywords": [
      "avis AudioScript",
      "audioscript application",
      "sous-titres en direct hors ligne",
      "transcription son du système",
      "sous-titres bilingues"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScript est une application libre et gratuite qui affiche des sous-titres bilingues en direct pour le son que votre ordinateur lit ou enregistre.** **Ses installateurs ne sont pas signés : attendez-vous à un avertissement de macOS ou de Windows.**",
    "quickAnswerTop": {
      "fr": {
        "question": "AudioScript fonctionne-t-il hors ligne ?",
        "answer": "Selon le projet, oui : reconnaissance, traduction et séparation des locuteurs s’exécutent sur l’appareil, et des modèles chinois et anglais sont livrés avec l’installateur.",
        "bullets": [
          "Les modèles de reconnaissance et de traduction pour le chinois et l’anglais sont inclus.",
          "Les autres langues demandent des téléchargements facultatifs.",
          "Les statistiques anonymes et rapports de plantage peuvent être désactivés."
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
        "label": "Avant d’installer AudioScript",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que AudioScript ?",
        "anchor": "what-is-audioscript"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce que fait l’application",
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
            "text": "AudioScript est une application de bureau qui écoute le son de l’ordinateur ou le micro et affiche des sous-titres traduits, avec des modèles exécutés sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur démarrer, choisissez la source et les deux langues, et une fenêtre de sous-titres flottante apparaît sur la vidéo ou la réunion."
          }
        ],
        "items": [
          "Gratuit sous licence MIT ; développé sur GitHub par niyongsheng.",
          "Capte le son du système, jusqu’à quatre applications choisies, le micro ou un mélange.",
          "Fonctionne sur Mac Apple Silicon, Windows 10 ou plus récent en 64 bits et Ubuntu 24.",
          "Les modèles inclus couvrent le chinois et l’anglais.",
          "Dernière mise à jour trouvée : 21 décembre 2026, donc aucun avertissement d’abandon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les affirmations de cette page viennent de l’éditeur. PromptQuorum n’a mené aucun test de transcription, de traduction ou de vitesse."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer AudioScript",
        "content": "**Les installateurs ne sont pas signés : votre système vous interrogera avant le premier lancement.** La [FAQ officielle](https://audioscript.looplooptech.com/#faq) détaille la marche à suivre.",
        "items": [
          "Peu mis en avant : selon la FAQ, macOS peut déclarer l’application endommagée tant que vous n’avez pas retiré l’attribut de quarantaine dans le Terminal, et Windows peut afficher SmartScreen ou bloquer l’installateur avec Smart App Control.",
          "Problème connu (signalement d’utilisateur) : dans le [ticket 17](https://github.com/niyongsheng/AudioScript/issues/17), un utilisateur Windows ne pouvait pas capter Microsoft Teams seul ; un commentaire ultérieur indique que la capture du son système fonctionnait.",
          "Prudence : la FAQ suggère de désactiver Smart App Control en cas de blocage, ce qui réduit la protection de tout le PC. Enregistrer d’autres personnes peut exiger leur consentement.",
          "Alternatives : [Buzz](/fr/power-local-llm/buzz-captions-review) pour les fichiers et sous-titres, [Meetily](/fr/power-local-llm/meetily-review) pour résumer les réunions.",
          "Ce que cette page ajoute : limites par plateforme, tailles des modèles et connexions réseau réunies."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a pas installé AudioScript."
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "Qu’est-ce que AudioScript ?",
        "content": [
          "**AudioScript est une application locale de reconnaissance vocale et de traduction avec fenêtre de sous-titres flottante et bibliothèque de transcriptions.** D’après le [site officiel](https://audioscript.looplooptech.com/), le texte source s’affiche au-dessus et la traduction en dessous.",
          "Le mode réunion enregistre un fichier WAV local ; ensuite vous pouvez séparer les locuteurs hors ligne, les renommer et retraduire. Chaque transcription est enregistrée en Markdown dans un dossier AudioScript de votre répertoire personnel, et des fichiers MP3, M4A ou FLAC peuvent être importés."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**AudioScript se télécharge gratuitement depuis le site officiel, qui renvoie vers les fichiers sur GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS 14.2 ou plus récent",
            "Comment l’obtenir": "Apple Silicon uniquement, .dmg ou .pkg dans la [section téléchargement](https://audioscript.looplooptech.com/#download)"
          },
          {
            "Option": "Windows 10 ou plus récent",
            "Comment l’obtenir": "Installateur 64 bits .exe ou .msi ([télécharger](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Option": "Ubuntu 24",
            "Comment l’obtenir": ".deb ou AppImage ; le site classe Linux en prise en charge de second rang ([télécharger](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript), licence MIT"
          },
          {
            "Option": "Toutes les versions",
            "Comment l’obtenir": "[page des versions](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "Les installateurs 0.8.0 pèsent environ 200 à 315 Mo, car ils contiennent les modèles de reconnaissance et de traduction."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l’application",
        "content": [
          "**Voici les fonctions documentées par le projet.**"
        ],
        "items": [
          "**Sous-titres en direct.** Un petit modèle Zipformer inclus traite le chinois et l’anglais ; X-ASR, Nemotron 3.5 et Qwen3-ASR sont facultatifs.",
          "**Traduction.** OPUS-MT, inclus, traduit entre l’anglais et le chinois dans les deux sens. LMT-60 et NLLB-200, facultatifs, ajoutent des langues ; NLLB-200 est réservé à un usage non commercial.",
          "**Fenêtre flottante.** Toujours au premier plan, traversée par les clics une fois verrouillée, taille et opacité réglables.",
          "**Glossaire et empreintes vocales.** Vous pouvez fixer la traduction de certains termes et faire reconnaître des locuteurs nommés lors des réunions suivantes.",
          "**Configuration requise.** Les processeurs x86-64 doivent gérer SSE4.1. Capter une seule application demande macOS 14.4, Windows build 20348 ou Linux avec PipeWire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le projet indique que reconnaissance, traduction et séparation des locuteurs ont lieu sur l’appareil et qu’aucun son ni texte n’est envoyé.** Transcriptions, enregistrements, empreintes vocales et glossaires restent sur l’ordinateur.",
          "Le réseau sert aux téléchargements de modèles, aux mises à jour et aux rapports d’erreur. Selon le README, les statistiques anonymes (Aptabase) et rapports de plantage (Sentry) sont actifs tant que vous ne les désactivez pas dans Général, puis Confidentialité. Ce sont les déclarations de l’éditeur ; PromptQuorum n’a pas inspecté le trafic."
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
            "Application": "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcrit et traduit des fichiers audio et vidéo avec Whisper et exporte des sous-titres"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Comptes rendus avec résumés via Ollama ; la séparation des locuteurs est dans l’offre Pro payante"
          },
          {
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcription de fichiers et d’enregistrements avec Whisper, Parakeet et Nemotron"
          }
        ],
        "note": "Vérifiez la page de chaque application avant de choisir ; PromptQuorum ne les a pas testées les unes contre les autres."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues AudioScript traduit-il sans téléchargement supplémentaire ?",
            "a": "Seulement l’anglais et le chinois, grâce à OPUS-MT inclus. Pour les autres paires, vous téléchargez LMT-60 ou NLLB-200 depuis l’application."
          },
          {
            "q": "La fenêtre s’affiche-t-elle par-dessus une vidéo en plein écran ?",
            "a": "La FAQ répond oui sur macOS, et sur Windows sauf dans les jeux en plein écran exclusif. Sous GNOME avec Wayland, elle ne reste pas au premier plan sans un réglage."
          },
          {
            "q": "Existe-t-il une version pour les Mac Intel ?",
            "a": "Non. La page de téléchargement indique qu’il n’y en a pas pour le moment."
          },
          {
            "q": "Quelle est la vitesse de traduction ?",
            "a": "L’éditeur annonce 70 à 77 ms par phrase avec le modèle par défaut sur Apple Silicon. PromptQuorum ne l’a pas mesurée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AudioScript convient à qui veut des sous-titres bilingues gratuits, traités selon le projet sur son ordinateur, surtout entre le chinois et l’anglais, sans téléchargement supplémentaire. En contrepartie : installateurs non signés, téléchargements pour les autres langues et statistiques à désactiver soi-même. La qualité et la vitesse n’ont pas été testées ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’AudioScript](https://audioscript.looplooptech.com/) : fonctions, modèles, plateformes et FAQ, consulté le 25 décembre 2026.",
          "[AudioScript sur GitHub](https://github.com/niyongsheng/AudioScript) : README, licence, versions et commits, consulté le 25 décembre 2026.",
          "[Ticket 17](https://github.com/niyongsheng/AudioScript/issues/17) : signalement sur la capture du son de Teams, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Buzz](/fr/power-local-llm/buzz-captions-review)",
          "[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) : le guide comparatif de cette catégorie.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "title": "AudioScript: subtítulos en vivo, sin firma digital",
    "seoTitle": "AudioScript: subtítulos en vivo, sin firma digital",
    "intro": "AudioScript es una app de escritorio gratuita con licencia MIT que convierte el audio del sistema, de una aplicación o del micrófono en subtítulos en vivo con su traducción, para macOS, Windows y Ubuntu. La versión revisada es la 0.8.0 (publicada el 18 de diciembre de 2026); el cambio de código más reciente que encontramos es del 21 de diciembre de 2026. Esta reseña se basa en el sitio oficial y el proyecto en GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado AudioScript.",
    "metaDescription": "Reseña de AudioScript: subtítulos y traducción sin conexión y gratis. Instaladores sin firma, tamaño de los modelos, plataformas y privacidad.",
    "twitterDescription": "Reseña de AudioScript: subtítulos y traducción sin conexión y gratis. Instaladores sin firma, tamaño de los modelos, plataformas y privacidad.",
    "audience": "Quien quiera subtítulos en vivo para vídeos, pódcast o reuniones en otro idioma y saber qué esperar antes de instalar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña AudioScript",
    "targetKeywords": [
      "reseña AudioScript",
      "audioscript app",
      "subtítulos en vivo sin conexión",
      "transcribir audio del sistema",
      "subtítulos bilingües"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScript es una app gratuita y de código abierto que muestra subtítulos bilingües en vivo del audio que tu equipo reproduce o graba.** **Sus instaladores no están firmados: espera una advertencia de seguridad de macOS o Windows.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿AudioScript funciona sin conexión?",
        "answer": "Según el proyecto, sí: el reconocimiento, la traducción y la separación de hablantes se ejecutan en el equipo, y el instalador incluye modelos de chino e inglés.",
        "bullets": [
          "Incluye modelos de reconocimiento y traducción para chino e inglés.",
          "Otros idiomas requieren descargas opcionales.",
          "Las estadísticas anónimas y los informes de fallos se pueden desactivar."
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
        "label": "Antes de instalar AudioScript",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es AudioScript?",
        "anchor": "what-is-audioscript"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Qué hace",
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
            "text": "AudioScript es una app de escritorio que escucha el audio del equipo o el micrófono y muestra subtítulos traducidos, con modelos que se ejecutan en tu propia máquina."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas iniciar, eliges la fuente y los dos idiomas, y aparece una ventana flotante de subtítulos sobre el vídeo o la reunión."
          }
        ],
        "items": [
          "Gratis con licencia MIT; la desarrolla niyongsheng en GitHub.",
          "Captura el audio del sistema, hasta cuatro apps elegidas, el micrófono o una mezcla.",
          "Funciona en Mac con Apple Silicon, Windows 10 o posterior de 64 bits y Ubuntu 24.",
          "Los modelos incluidos cubren chino e inglés.",
          "Última actualización encontrada: 21 de diciembre de 2026, así que no hay aviso de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las afirmaciones de esta página son del desarrollador. PromptQuorum no hizo pruebas de transcripción, traducción ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar AudioScript",
        "content": "**Los instaladores no están firmados, así que tu sistema operativo preguntará antes del primer arranque.** Las [preguntas frecuentes oficiales](https://audioscript.looplooptech.com/#faq) explican los pasos.",
        "items": [
          "Poco destacado: según las preguntas frecuentes, macOS puede decir que la app está dañada hasta que quites la marca de cuarentena en la Terminal, y Windows puede mostrar SmartScreen o bloquear el instalador con Smart App Control.",
          "Problema conocido (informe de un usuario): en la [incidencia 17](https://github.com/niyongsheng/AudioScript/issues/17), un usuario de Windows no pudo capturar Microsoft Teams como app individual; un comentario posterior indica que la captura del audio del sistema sí funcionó.",
          "Precaución: las preguntas frecuentes sugieren desactivar Smart App Control si bloquea la instalación, lo que reduce la protección de todo el PC. Grabar a otras personas puede requerir su consentimiento.",
          "Alternativas: [Buzz](/es/power-local-llm/buzz-captions-review) para archivos y subtítulos, [Meetily](/es/power-local-llm/meetily-review) para resumir reuniones.",
          "Qué aporta esta página: límites por plataforma, tamaños de modelos y conexiones de red en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado AudioScript."
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "¿Qué es AudioScript?",
        "content": [
          "**AudioScript es una app local de voz a texto y traducción con ventana de subtítulos flotante y biblioteca de transcripciones.** Según el [sitio oficial](https://audioscript.looplooptech.com/), el texto original aparece arriba y la traducción debajo.",
          "El modo reunión graba un archivo WAV local; después puedes separar hablantes sin conexión, renombrarlos y volver a traducir. Cada transcripción se guarda en Markdown en una carpeta AudioScript de tu directorio personal, y se pueden importar grabaciones MP3, M4A o FLAC."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**AudioScript se descarga gratis desde el sitio oficial, que enlaza los archivos en GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "macOS 14.2 o posterior",
            "Cómo obtenerlo": "Solo Apple Silicon, .dmg o .pkg en la [sección de descargas](https://audioscript.looplooptech.com/#download)"
          },
          {
            "Opción": "Windows 10 o posterior",
            "Cómo obtenerlo": "Instalador de 64 bits .exe o .msi ([descargar](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Opción": "Ubuntu 24",
            "Cómo obtenerlo": ".deb o AppImage; el sitio considera Linux un soporte de segundo nivel ([descargar](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript), licencia MIT"
          },
          {
            "Opción": "Todas las versiones",
            "Cómo obtenerlo": "[página de versiones](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "Los instaladores de la 0.8.0 ocupan entre 200 y 315 MB aproximadamente porque incluyen los modelos de reconocimiento y traducción."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Estas son las funciones que documenta el proyecto.**"
        ],
        "items": [
          "**Subtítulos en vivo.** Un pequeño modelo Zipformer incluido atiende chino e inglés; X-ASR, Nemotron 3.5 y Qwen3-ASR son opcionales.",
          "**Traducción.** OPUS-MT, incluido, traduce entre inglés y chino en ambos sentidos. LMT-60 y NLLB-200, opcionales, añaden idiomas; NLLB-200 solo admite uso no comercial.",
          "**Ventana flotante.** Siempre visible, deja pasar los clics al bloquearse, con tamaño y opacidad ajustables.",
          "**Glosario y huellas de voz.** Puedes fijar traducciones de términos y que la app reconozca a hablantes con nombre en reuniones posteriores.",
          "**Requisitos.** Los procesadores x86-64 necesitan SSE4.1. Capturar una sola app requiere macOS 14.4, Windows build 20348 o Linux con PipeWire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El proyecto afirma que el reconocimiento, la traducción y la separación de hablantes ocurren en el equipo y que no se sube audio ni texto.** Transcripciones, grabaciones, huellas de voz y glosarios permanecen en el ordenador.",
          "La red se usa para descargar modelos, actualizar y enviar informes de error. Según el README, las estadísticas anónimas (Aptabase) y los informes de fallos (Sentry) están activos hasta que los desactives en General, luego Privacidad. Son declaraciones del desarrollador; PromptQuorum no inspeccionó el tráfico."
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
            "App": "[Buzz](/es/power-local-llm/buzz-captions-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Transcribe y traduce archivos de audio y vídeo con Whisper y exporta subtítulos"
          },
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Notas de reunión con resúmenes con Ollama; la separación de hablantes está en el plan Pro de pago"
          },
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Transcripción de archivos y grabaciones con Whisper, Parakeet y Nemotron"
          }
        ],
        "note": "Revisa la página de cada app antes de elegir; PromptQuorum no las ha probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas traduce AudioScript sin descargas adicionales?",
            "a": "Solo inglés y chino, con el OPUS-MT incluido. Para otros pares descargas LMT-60 o NLLB-200 desde la app."
          },
          {
            "q": "¿La ventana aparece sobre un vídeo a pantalla completa?",
            "a": "Las preguntas frecuentes dicen que sí en macOS, y en Windows salvo en juegos con pantalla completa exclusiva. En GNOME con Wayland no se mantiene encima sin un ajuste."
          },
          {
            "q": "¿Hay versión para Mac con Intel?",
            "a": "No. La página de descargas indica que por ahora no existe."
          },
          {
            "q": "¿Qué velocidad tiene la traducción?",
            "a": "El desarrollador indica de 70 a 77 ms por frase con el modelo predeterminado en Apple Silicon. PromptQuorum no lo midió."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "AudioScript encaja con quien quiera subtítulos bilingües gratuitos que, según el proyecto, se procesen en su equipo, sobre todo entre chino e inglés, donde no hace falta descargar nada más. A cambio hay instaladores sin firma, descargas para otros idiomas y estadísticas que debes desactivar tú. La calidad y la velocidad no se probaron aquí."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de AudioScript](https://audioscript.looplooptech.com/): funciones, modelos, plataformas y preguntas frecuentes, leído el 25 de diciembre de 2026.",
          "[AudioScript en GitHub](https://github.com/niyongsheng/AudioScript): README, licencia, versiones y commits, leído el 25 de diciembre de 2026.",
          "[Incidencia 17](https://github.com/niyongsheng/AudioScript/issues/17): informe de usuario sobre la captura de audio de Teams, leído el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Buzz](/es/power-local-llm/buzz-captions-review)",
          "[Comparativa de herramientas locales de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared): la guía comparativa de esta categoría.",
          "[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "AudioScript: legendas ao vivo, instalador sem assinatura",
    "seoTitle": "AudioScript: legendas ao vivo, instalador sem assinatura",
    "intro": "O AudioScript é um app de desktop gratuito com licença MIT que transforma o áudio do sistema, de um aplicativo ou do microfone em legendas ao vivo com tradução, para macOS, Windows e Ubuntu. A versão analisada é a 0.8.0 (lançada em 18 de dezembro de 2026); a alteração de código mais recente que encontramos é de 21 de dezembro de 2026. Esta análise se baseia no site oficial e no projeto no GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o AudioScript.",
    "metaDescription": "Análise do AudioScript: legendas e tradução offline e grátis no PC. Instaladores sem assinatura, tamanho dos modelos, plataformas e privacidade.",
    "twitterDescription": "Análise do AudioScript: legendas e tradução offline e grátis no PC. Instaladores sem assinatura, tamanho dos modelos, plataformas e privacidade.",
    "audience": "Quem quer legendas ao vivo para vídeos, podcasts ou reuniões em outro idioma e saber o que esperar antes de instalar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise AudioScript",
    "targetKeywords": [
      "análise AudioScript",
      "audioscript app",
      "legendas ao vivo offline",
      "transcrever áudio do sistema",
      "legendas bilíngues"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O AudioScript é um app gratuito e de código aberto que mostra legendas bilíngues ao vivo do áudio que o computador reproduz ou grava.** **Os instaladores não são assinados, então espere um aviso de segurança do macOS ou do Windows.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O AudioScript funciona offline?",
        "answer": "Segundo o projeto, sim: reconhecimento, tradução e separação de falantes rodam no aparelho, e o instalador traz modelos de chinês e inglês.",
        "bullets": [
          "Modelos de reconhecimento e tradução para chinês e inglês vêm incluídos.",
          "Outros idiomas exigem downloads opcionais.",
          "Estatísticas anônimas e relatórios de falha podem ser desligados."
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
        "label": "Antes de instalar o AudioScript",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o AudioScript?",
        "anchor": "what-is-audioscript"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que ele faz",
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
            "text": "O AudioScript é um app de desktop que ouve o áudio do computador ou o microfone e mostra legendas traduzidas, com modelos que rodam na sua própria máquina."
          },
          {
            "type": "plain-terms",
            "text": "Você clica em iniciar, escolhe a fonte e os dois idiomas, e uma janela flutuante de legendas aparece sobre o vídeo ou a reunião."
          }
        ],
        "items": [
          "Gratuito com licença MIT; desenvolvido no GitHub por niyongsheng.",
          "Captura o áudio do sistema, até quatro apps escolhidos, o microfone ou uma mistura.",
          "Roda em Mac com Apple Silicon, Windows 10 ou superior de 64 bits e Ubuntu 24.",
          "Os modelos incluídos cobrem chinês e inglês.",
          "Última atualização encontrada: 21 de dezembro de 2026, portanto sem alerta de abandono."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "As afirmações desta página vêm do desenvolvedor. A PromptQuorum não fez testes de transcrição, tradução ou velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o AudioScript",
        "content": "**Os instaladores não são assinados, então o sistema operacional vai questionar antes da primeira execução.** O [FAQ oficial](https://audioscript.looplooptech.com/#faq) explica os passos.",
        "items": [
          "Pouco destacado: segundo o FAQ, o macOS pode dizer que o app está danificado até você remover a marca de quarentena no Terminal, e o Windows pode exibir o SmartScreen ou bloquear o instalador com o Smart App Control.",
          "Problema conhecido (relato de usuário): na [issue 17](https://github.com/niyongsheng/AudioScript/issues/17), um usuário de Windows não conseguiu capturar o Microsoft Teams como app individual; um comentário posterior diz que a captura do áudio do sistema funcionou.",
          "Cuidado: o FAQ sugere desligar o Smart App Control em caso de bloqueio, o que reduz a proteção de todo o PC. Gravar outras pessoas pode exigir o consentimento delas.",
          "Alternativas: [Buzz](/pt/power-local-llm/buzz-captions-review) para arquivos e legendas, [Meetily](/pt/power-local-llm/meetily-review) para resumos de reunião.",
          "O que esta página acrescenta: limites por plataforma, tamanhos dos modelos e conexões de rede em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou o AudioScript."
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "O que é o AudioScript?",
        "content": [
          "**O AudioScript é um app local de transcrição e tradução com janela flutuante de legendas e biblioteca de transcrições.** Segundo o [site oficial](https://audioscript.looplooptech.com/), o texto original aparece em cima e a tradução embaixo.",
          "O modo reunião grava um arquivo WAV local; depois você pode separar os falantes offline, renomeá-los e traduzir de novo. Cada transcrição é salva em Markdown em uma pasta AudioScript no seu diretório pessoal, e gravações MP3, M4A ou FLAC podem ser importadas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O AudioScript é baixado de graça no site oficial, que aponta para os arquivos no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS 14.2 ou superior",
            "Como obter": "Somente Apple Silicon, .dmg ou .pkg na [área de download](https://audioscript.looplooptech.com/#download)"
          },
          {
            "Opção": "Windows 10 ou superior",
            "Como obter": "Instalador de 64 bits .exe ou .msi ([baixar](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Opção": "Ubuntu 24",
            "Como obter": ".deb ou AppImage; o site trata o Linux como suporte de segundo nível ([baixar](https://audioscript.looplooptech.com/#download))"
          },
          {
            "Opção": "Site",
            "Como obter": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript), licença MIT"
          },
          {
            "Opção": "Todas as versões",
            "Como obter": "[página de releases](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "Os instaladores da 0.8.0 têm cerca de 200 a 315 MB porque incluem os modelos de reconhecimento e tradução."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Estes são os recursos que o projeto documenta.**"
        ],
        "items": [
          "**Legendas ao vivo.** Um pequeno modelo Zipformer incluído atende chinês e inglês; X-ASR, Nemotron 3.5 e Qwen3-ASR são opcionais.",
          "**Tradução.** O OPUS-MT incluído traduz entre inglês e chinês nos dois sentidos. LMT-60 e NLLB-200, opcionais, acrescentam idiomas; o NLLB-200 só permite uso não comercial.",
          "**Janela flutuante.** Sempre por cima, deixa os cliques passarem quando travada, com tamanho e opacidade ajustáveis.",
          "**Glossário e impressões vocais.** Você pode fixar traduções de termos e fazer o app reconhecer falantes nomeados em reuniões futuras.",
          "**Requisitos.** Processadores x86-64 precisam de SSE4.1. Capturar um único app exige macOS 14.4, Windows build 20348 ou Linux com PipeWire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O projeto afirma que reconhecimento, tradução e separação de falantes acontecem no aparelho e que nenhum áudio ou texto é enviado.** Transcrições, gravações, impressões vocais e glossários ficam no computador.",
          "A rede é usada para baixar modelos, atualizar e enviar relatórios de erro. Segundo o README, as estatísticas anônimas (Aptabase) e os relatórios de falha (Sentry) ficam ativos até você desligá-los em Geral, depois Privacidade. São declarações do desenvolvedor; a PromptQuorum não inspecionou o tráfego."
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
            "App": "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcreve e traduz arquivos de áudio e vídeo com Whisper e exporta legendas"
          },
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Notas de reunião com resumos via Ollama; a separação de falantes fica no plano Pro pago"
          },
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcrição de arquivos e gravações com Whisper, Parakeet e Nemotron"
          }
        ],
        "note": "Confira a página de cada app antes de escolher; a PromptQuorum não testou esses apps entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas o AudioScript traduz sem downloads extras?",
            "a": "Apenas inglês e chinês, pelo OPUS-MT incluído. Para outros pares você baixa o LMT-60 ou o NLLB-200 dentro do app."
          },
          {
            "q": "A janela aparece sobre um vídeo em tela cheia?",
            "a": "O FAQ diz que sim no macOS, e no Windows exceto em jogos em tela cheia exclusiva. No GNOME com Wayland ela não fica por cima sem um ajuste."
          },
          {
            "q": "Existe versão para Mac com Intel?",
            "a": "Não. A página de download diz que por enquanto não há."
          },
          {
            "q": "Qual é a velocidade da tradução?",
            "a": "O desenvolvedor informa de 70 a 77 ms por frase com o modelo padrão em Apple Silicon. A PromptQuorum não mediu."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O AudioScript serve para quem quer legendas bilíngues gratuitas que, segundo o projeto, são processadas no próprio computador, principalmente entre chinês e inglês, sem download extra. Em troca há instaladores sem assinatura, downloads para outros idiomas e estatísticas que você precisa desligar. Qualidade e velocidade não foram testadas aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do AudioScript](https://audioscript.looplooptech.com/): recursos, modelos, plataformas e FAQ, lido em 25 de dezembro de 2026.",
          "[AudioScript no GitHub](https://github.com/niyongsheng/AudioScript): README, licença, releases e commits, lido em 25 de dezembro de 2026.",
          "[Issue 17](https://github.com/niyongsheng/AudioScript/issues/17): relato sobre a captura do áudio do Teams, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Buzz](/pt/power-local-llm/buzz-captions-review)",
          "[Comparativo de ferramentas locais de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared): o guia comparativo desta categoria.",
          "[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "AudioScriptレビュー：ライブ字幕は無料、署名なし",
    "seoTitle": "AudioScriptレビュー：ライブ字幕は無料、署名なし",
    "intro": "AudioScriptは、システム音声・アプリの音声・マイクをライブ字幕と翻訳に変える、MITライセンスの無料デスクトップアプリです（macOS、Windows、Ubuntu）。確認したバージョンは0.8.0（2026年12月18日公開）で、確認できた最新のコード変更は2026年12月21日です。本レビューは公式サイトとGitHubを2026年12月25日に読んだ内容に基づきます。PromptQuorumはAudioScriptをインストールもテストもしていません。",
    "metaDescription": "AudioScriptレビュー：オフラインで動く無料のライブ字幕と翻訳。署名のないインストーラー、モデルの容量、対応OS、プライバシー設定を確認します。",
    "twitterDescription": "AudioScriptレビュー：オフラインで動く無料のライブ字幕と翻訳。署名のないインストーラー、モデルの容量、対応OS、プライバシー設定を確認します。",
    "audience": "外国語の動画、ポッドキャスト、会議にライブ字幕を付けたい人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AudioScript レビュー",
    "targetKeywords": [
      "AudioScript レビュー",
      "audioscript アプリ",
      "オフライン ライブ字幕",
      "システム音声 文字起こし",
      "二言語字幕"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScriptは、パソコンが再生・録音する音声に二言語のライブ字幕を表示する、無料のオープンソースアプリです。** **インストーラーは署名されていないため、macOSやWindowsの警告が出ます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "AudioScriptはオフラインで使えますか。",
        "answer": "開発者によると使えます。認識、翻訳、話者分離は端末上で実行され、中国語と英語のモデルは同梱されています。",
        "bullets": [
          "中国語と英語の認識・翻訳モデルを同梱。",
          "ほかの言語は追加ダウンロードが必要。",
          "匿名の利用統計とクラッシュ報告はオフにできます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "AudioScriptをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "AudioScriptとは",
        "anchor": "what-is-audioscript"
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
            "text": "AudioScriptは、パソコンの音声やマイクを聞き取り、手元のモデルで翻訳付き字幕を表示するデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "開始を押して音声と2つの言語を選ぶと、動画や会議の上に字幕の小窓が表示されます。"
          }
        ],
        "items": [
          "MITライセンスで無料。GitHubのniyongshengが開発。",
          "システム音声、指定した最大4アプリ、マイク、混合入力に対応。",
          "Apple Silicon Mac、64ビットのWindows 10以降、Ubuntu 24で動作。",
          "同梱モデルの対応は中国語と英語。",
          "確認できた最新更新は2026年12月21日のため、更新停止の警告はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本ページの内容は開発者の説明です。PromptQuorumは文字起こし、翻訳、速度のテストをしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AudioScriptをインストールする前に",
        "content": "**インストーラーに署名がないため、初回起動前にOSが確認を求めます。** 手順は[公式FAQ](https://audioscript.looplooptech.com/#faq)にあります。",
        "items": [
          "目立たない点：FAQによると、ターミナルで隔離属性を外すまでmacOSが「壊れている」と表示する場合があり、WindowsではSmartScreenやスマートアプリコントロールに止められることがあります。",
          "既知の問題（利用者の報告）：[Issue 17](https://github.com/niyongsheng/AudioScript/issues/17)では、WindowsでMicrosoft Teamsだけを取り込めませんでした。後のコメントではシステム音声の取り込みは動作したとされています。",
          "注意：FAQはブロックされる場合にスマートアプリコントロールの無効化を案内していますが、PC全体の保護が下がります。他人の録音には同意が必要な場合があります。",
          "代替：ファイルと字幕なら[Buzz](/ja/power-local-llm/buzz-captions-review)、会議の要約なら[Meetily](/ja/power-local-llm/meetily-review)。",
          "本ページの追加情報：OS別の制限、モデル容量、通信先をまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはAudioScriptをインストールしていません。"
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "AudioScriptとは",
        "content": [
          "**AudioScriptは、浮かぶ字幕ウィンドウと文字起こし一覧を備えた、ローカル動作の音声認識・翻訳アプリです。** [公式サイト](https://audioscript.looplooptech.com/)によると、原文が上、訳文が下に表示されます。",
          "会議モードはローカルにWAVを録音し、終了後にオフラインで話者を分離して名前を付け、再翻訳できます。文字起こしはホームフォルダーのAudioScript内にMarkdownで保存され、MP3、M4A、FLACなどの録音も読み込めます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**AudioScriptは公式サイトから無料で入手でき、ファイルはGitHubで配布されています。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "macOS 14.2以降",
            "入手先・内容": "Apple Siliconのみ。[ダウンロード欄](https://audioscript.looplooptech.com/#download)の.dmgか.pkg"
          },
          {
            "項目": "Windows 10以降",
            "入手先・内容": "64ビット版の.exeまたは.msi ([ダウンロード](https://audioscript.looplooptech.com/#download))"
          },
          {
            "項目": "Ubuntu 24",
            "入手先・内容": ".debまたはAppImage。公式サイトではLinuxは二次サポート扱い ([ダウンロード](https://audioscript.looplooptech.com/#download))"
          },
          {
            "項目": "公式サイト",
            "入手先・内容": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript)、MITライセンス"
          },
          {
            "項目": "全リリース",
            "入手先・内容": "[リリースページ](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "0.8.0のインストーラーは認識・翻訳モデルを含むため、約200～315 MBです。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はプロジェクトが説明している機能です。**"
        ],
        "items": [
          "**ライブ字幕。** 同梱の小型Zipformerが中国語と英語を処理。X-ASR、Nemotron 3.5、Qwen3-ASRは任意で追加できます。",
          "**翻訳。** 同梱のOPUS-MTは英語と中国語を双方向に翻訳。任意のLMT-60とNLLB-200で言語が増えます。NLLB-200は非商用限定です。",
          "**字幕ウィンドウ。** 常に最前面で、ロック中はクリックが透過。大きさと不透明度を調整できます。",
          "**用語集と声紋。** 用語の訳を固定でき、名前を付けた話者を次の会議で識別できます。",
          "**動作条件。** x86-64 CPUはSSE4.1が必要。アプリ単位の取り込みにはmacOS 14.4、Windowsビルド20348、またはPipeWire環境のLinuxが必要です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者は、認識・翻訳・話者分離を端末上で行い、音声や文字起こしを送信しないと説明しています。** 文字起こし、録音、声紋、用語集はパソコン内に残ります。",
          "通信はモデルの取得、更新、エラー報告に使われます。READMEによると匿名統計（Aptabase）とクラッシュ報告（Sentry）は、「一般」の「プライバシー」で両方を無効にするまで有効です。これらは開発者の説明で、PromptQuorumは通信内容を調べていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Whisperで音声・動画ファイルを文字起こし・翻訳し、字幕を出力"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "フリーミアム / MIT",
            "主な違い": "Ollama要約の会議ノート。話者分離は有料のProプラン"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Whisper、Parakeet、Nemotronでファイルや録音を文字起こし"
          }
        ],
        "note": "選ぶ前に各アプリの公式ページをご確認ください。PromptQuorumはこれらのアプリを比較テストしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "追加ダウンロードなしで翻訳できる言語は何ですか。",
            "a": "同梱のOPUS-MTで英語と中国語のみです。ほかの組み合わせはアプリ内でLMT-60かNLLB-200を入手します。"
          },
          {
            "q": "全画面の動画の上にも字幕は出ますか。",
            "a": "FAQによるとmacOSでは表示され、Windowsも排他的フルスクリーンのゲームを除き表示されます。GNOMEのWaylandでは設定なしでは最前面になりません。"
          },
          {
            "q": "Intel Mac版はありますか。",
            "a": "ありません。ダウンロードページは現時点で提供していないとしています。"
          },
          {
            "q": "翻訳速度はどのくらいですか。",
            "a": "開発者はApple Siliconと既定モデルで1文あたり70～77 msとしています。PromptQuorumは測定していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "AudioScriptは、開発者の説明ではパソコン内で処理される、無料の二言語ライブ字幕を求める人、とくに追加ダウンロードが不要な中国語と英語の利用に向いています。その代わり、署名のないインストーラー、他言語の追加取得、自分でオフにする統計機能があります。品質と速度は本ページでは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[AudioScript公式サイト](https://audioscript.looplooptech.com/)：機能、モデル、対応OS、FAQ（2026年12月25日確認）。",
          "[GitHubのAudioScript](https://github.com/niyongsheng/AudioScript)：README、ライセンス、リリース、コミット（2026年12月25日確認）。",
          "[Issue 17](https://github.com/niyongsheng/AudioScript/issues/17)：Teamsの音声取り込みに関する利用者報告（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Buzzレビュー](/ja/power-local-llm/buzz-captions-review)",
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared)：このカテゴリの比較ガイドです。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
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
    "title": "AudioScript 评测：免费实时字幕，安装包未签名",
    "seoTitle": "AudioScript 评测：免费实时字幕，安装包未签名",
    "intro": "AudioScript 是一款 MIT 许可的免费桌面应用，可把系统声音、应用声音或麦克风实时转成字幕并附上译文，支持 macOS、Windows 和 Ubuntu。本次查看的版本是 0.8.0（2026年12月18日发布），查到的最新代码改动日期为2026年12月21日。本评测依据官方网站和 GitHub 项目（2026年12月25日读取）撰写，PromptQuorum 未安装或测试过 AudioScript。",
    "metaDescription": "AudioScript 评测：离线运行的免费实时字幕与翻译工具。梳理安装包未签名的影响、内置与可选模型大小、支持平台与系统要求，以及默认开启的匿名统计和崩溃报告该如何关闭。",
    "twitterDescription": "AudioScript 评测：离线运行的免费实时字幕与翻译工具。梳理安装包未签名的影响、内置与可选模型大小、支持平台与系统要求，以及默认开启的匿名统计和崩溃报告该如何关闭。",
    "audience": "想给外语视频、播客或会议加实时字幕，并在安装前了解限制的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AudioScript 评测",
    "targetKeywords": [
      "AudioScript 评测",
      "audioscript 应用",
      "离线实时字幕",
      "系统声音转写",
      "双语字幕"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScript 是一款免费开源应用，为电脑播放或录下的声音显示双语实时字幕。** **安装包未签名，macOS 或 Windows 会弹出安全提示。**",
    "quickAnswerTop": {
      "zh": {
        "question": "AudioScript 能离线使用吗？",
        "answer": "项目方称可以：识别、翻译和说话人分离都在本机完成，安装包内含中文和英文模型。",
        "bullets": [
          "内置中英文识别与翻译模型。",
          "其他语言需要另行下载模型。",
          "匿名统计与崩溃报告可以关闭。"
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
        "label": "安装 AudioScript 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "AudioScript 是什么？",
        "anchor": "what-is-audioscript"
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
            "text": "AudioScript 是一款桌面应用，监听电脑声音或麦克风，用本机运行的模型显示带译文的字幕。"
          },
          {
            "type": "plain-terms",
            "text": "点击开始，选择声音来源和两种语言，视频或会议上方就会出现悬浮字幕窗。"
          }
        ],
        "items": [
          "MIT 许可，免费；由 GitHub 用户 niyongsheng 开发。",
          "可采集系统声音、最多四个指定应用、麦克风或混合输入。",
          "支持 Apple Silicon Mac、64 位 Windows 10 及以上、Ubuntu 24。",
          "内置模型覆盖中文和英文。",
          "查到的最新更新为2026年12月21日，因此无停更警告。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本页说法来自开发者。PromptQuorum 未做任何转写、翻译或速度测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 AudioScript 之前",
        "content": "**安装包没有签名，首次启动前系统会要求确认。** 具体步骤见[官方常见问题](https://audioscript.looplooptech.com/#faq)。",
        "items": [
          "容易忽略：据常见问题，macOS 可能提示应用“已损坏”，需在终端中移除隔离属性；Windows 可能弹出 SmartScreen，或被智能应用控制拦截。",
          "已知问题（用户反馈）：[Issue 17](https://github.com/niyongsheng/AudioScript/issues/17) 中一位 Windows 用户无法单独采集 Microsoft Teams；后续评论称采集系统声音可以使用。",
          "注意：常见问题建议在被拦截时关闭智能应用控制，这会降低整台电脑的防护。录制他人可能需要征得同意。",
          "替代方案：处理文件和字幕可选 [Buzz](/zh/power-local-llm/buzz-captions-review)，会议总结可选 [Meetily](/zh/power-local-llm/meetily-review)。",
          "本页补充：把平台限制、模型大小和联网行为放在一处。"
        ],
        "note": "2026年12月25日读取；PromptQuorum 未安装 AudioScript。"
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "AudioScript 是什么？",
        "content": [
          "**AudioScript 是一款本地语音转写与翻译应用，带悬浮字幕窗和转写资料库。** [官网](https://audioscript.looplooptech.com/)称原文显示在上、译文在下。",
          "会议模式会录制本地 WAV 文件，会后可离线分离说话人、重命名并重新翻译。每份转写以 Markdown 保存在用户目录下的 AudioScript 文件夹，也可导入 MP3、M4A、FLAC 等录音。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**AudioScript 可从官网免费下载，安装文件托管在 GitHub。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS 14.2 及以上",
            "获取方式": "仅 Apple Silicon，[下载区](https://audioscript.looplooptech.com/#download)提供 .dmg 或 .pkg"
          },
          {
            "项目": "Windows 10 及以上",
            "获取方式": "64 位 .exe 或 .msi 安装包 ([下载](https://audioscript.looplooptech.com/#download))"
          },
          {
            "项目": "Ubuntu 24",
            "获取方式": ".deb 或 AppImage；官网称 Linux 为二等支持 ([下载](https://audioscript.looplooptech.com/#download))"
          },
          {
            "项目": "官网",
            "获取方式": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript)，MIT 许可"
          },
          {
            "项目": "全部版本",
            "获取方式": "[发布页面](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "0.8.0 安装包约 200 至 315 MB，因为内含识别与翻译模型。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下是项目文档列出的功能。**"
        ],
        "items": [
          "**实时字幕。** 内置的小型 Zipformer 模型处理中文和英文；X-ASR、Nemotron 3.5、Qwen3-ASR 为可选模型。",
          "**翻译。** 内置 OPUS-MT 支持英中互译。可选下载 LMT-60 和 NLLB-200 扩展语言；NLLB-200 仅限非商业用途。",
          "**悬浮窗。** 始终置顶，锁定后鼠标穿透，字号与不透明度可调。",
          "**术语表与声纹。** 可固定术语译法，并让应用在以后的会议中识别已命名的说话人。",
          "**系统要求。** x86-64 处理器需支持 SSE4.1。按应用采集需要 macOS 14.4、Windows 内部版本 20348 或使用 PipeWire 的 Linux。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目方称识别、翻译和说话人分离都在本机完成，不上传音频或文字。** 转写、录音、声纹和术语表保存在电脑里。",
          "网络用于下载模型、更新和上报错误。README 称匿名统计（Aptabase）和崩溃报告（Sentry）默认有效，需在“通用”下的“隐私”中关闭。以上为开发者说法，PromptQuorum 未检查网络流量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "支持平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "用 Whisper 转写和翻译音视频文件并导出字幕"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "带 Ollama 摘要的会议笔记；说话人分离属于付费 Pro 版"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "支持平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "用 Whisper、Parakeet、Nemotron 转写文件和录音"
          }
        ],
        "note": "选择前请查看各应用的官方页面；PromptQuorum 未对这些应用做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不另外下载时能翻译哪些语言？",
            "a": "仅英语和中文，由内置 OPUS-MT 完成。其他语言对需在应用内下载 LMT-60 或 NLLB-200。"
          },
          {
            "q": "悬浮窗能盖住全屏视频吗？",
            "a": "常见问题称 macOS 可以，Windows 除独占全屏游戏外也可以。GNOME 的 Wayland 下需设置后才能置顶。"
          },
          {
            "q": "有 Intel Mac 版本吗？",
            "a": "没有。下载页面说明目前不提供。"
          },
          {
            "q": "翻译速度如何？",
            "a": "开发者称默认模型在 Apple Silicon 上每句 70 至 77 毫秒。PromptQuorum 未测量。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想要免费、且据项目方称在本机处理的双语实时字幕，尤其是中英之间无需额外下载，AudioScript 值得一看。代价是安装包未签名、其他语言要另行下载，以及需要自己关闭统计功能。本页没有测试质量和速度。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[AudioScript 官网](https://audioscript.looplooptech.com/)：功能、模型、平台与常见问题，2026年12月25日读取。",
          "[GitHub 上的 AudioScript](https://github.com/niyongsheng/AudioScript)：README、许可证、版本与提交记录，2026年12月25日读取。",
          "[Issue 17](https://github.com/niyongsheng/AudioScript/issues/17)：关于采集 Teams 声音的用户反馈，2026年12月25日读取。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Buzz 评测](/zh/power-local-llm/buzz-captions-review)",
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)：本类别的对比指南。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整目录。"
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
    "title": "مراجعة AudioScript: ترجمة فورية ومثبّت غير موقّع",
    "seoTitle": "مراجعة AudioScript: ترجمة فورية ومثبّت غير موقّع",
    "intro": "AudioScript تطبيق مكتبي مجاني بترخيص MIT يحوّل صوت النظام أو تطبيق محدد أو الميكروفون إلى ترجمة نصية فورية مع ترجمتها، ويعمل على macOS وWindows وUbuntu. الإصدار الذي راجعناه 0.8.0 (صدر في 18 ديسمبر 2026)، وأحدث تعديل في الشيفرة وجدناه بتاريخ 21 ديسمبر 2026. تعتمد المراجعة على الموقع الرسمي ومشروع GitHub اللذين قُرئا في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة AudioScript: ترجمة فورية مجانية تعمل دون إنترنت، مع مثبّتات غير موقّعة وأحجام النماذج والمنصات وإعدادات الخصوصية.",
    "twitterDescription": "مراجعة AudioScript: ترجمة فورية مجانية تعمل دون إنترنت، مع مثبّتات غير موقّعة وأحجام النماذج والمنصات وإعدادات الخصوصية.",
    "audience": "من يريد ترجمة فورية لفيديو أو بودكاست أو اجتماع بلغة أجنبية ويريد معرفة القيود قبل التثبيت.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة AudioScript",
    "targetKeywords": [
      "مراجعة AudioScript",
      "تطبيق audioscript",
      "ترجمة فورية دون إنترنت",
      "تفريغ صوت النظام",
      "ترجمة ثنائية اللغة"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScript تطبيق مجاني مفتوح المصدر يعرض ترجمة فورية بلغتين للصوت الذي يشغّله حاسوبك أو يسجّله.** **مثبّتاته غير موقّعة، فتوقّع تحذيرًا أمنيًا من macOS أو Windows.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل AudioScript دون اتصال؟",
        "answer": "بحسب المشروع نعم: يجري التعرّف والترجمة وفصل المتحدثين على الجهاز، ويأتي المثبّت بنماذج للصينية والإنجليزية.",
        "bullets": [
          "نماذج التعرّف والترجمة للصينية والإنجليزية مضمّنة.",
          "اللغات الأخرى تتطلب تنزيلات اختيارية.",
          "يمكن إيقاف الإحصاءات المجهولة وتقارير الأعطال."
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
        "label": "قبل تثبيت AudioScript",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو AudioScript؟",
        "anchor": "what-is-audioscript"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "تدفّق البيانات والخصوصية",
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
            "text": "AudioScript تطبيق مكتبي يستمع إلى صوت الحاسوب أو الميكروفون ويعرض ترجمة نصية بنماذج تعمل على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "تضغط «ابدأ» وتختار مصدر الصوت واللغتين فتظهر نافذة ترجمة عائمة فوق الفيديو أو الاجتماع."
          }
        ],
        "items": [
          "مجاني بترخيص MIT ويطوّره niyongsheng على GitHub.",
          "يلتقط صوت النظام أو حتى أربعة تطبيقات محددة أو الميكروفون أو مزيجًا.",
          "يعمل على أجهزة Mac بمعالج Apple Silicon وWindows 10 فأحدث (64 بت) وUbuntu 24.",
          "النماذج المضمّنة تغطي الصينية والإنجليزية.",
          "آخر تحديث وجدناه في 21 ديسمبر 2026، لذا لا ينطبق تحذير توقف المشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ما ورد في هذه الصفحة هو كلام المطوّر، ولم تجرِ PromptQuorum أي اختبار للتفريغ أو الترجمة أو السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت AudioScript",
        "content": "**المثبّتات غير موقّعة، لذا سيطلب نظامك التأكيد قبل أول تشغيل.** توضّح [الأسئلة الشائعة الرسمية](https://audioscript.looplooptech.com/#faq) الخطوات.",
        "items": [
          "غير بارز: بحسب الأسئلة الشائعة قد يقول macOS إن التطبيق تالف إلى أن تزيل سمة الحجر من الطرفية، وقد يعرض Windows نافذة SmartScreen أو يحظر المثبّت عبر Smart App Control.",
          "مشكلة معروفة (بلاغ مستخدم): في [البلاغ 17](https://github.com/niyongsheng/AudioScript/issues/17) لم يتمكن مستخدم Windows من التقاط Microsoft Teams وحده؛ ويذكر تعليق لاحق أن التقاط صوت النظام نجح.",
          "تنبيه: تقترح الأسئلة الشائعة إيقاف Smart App Control عند الحظر، وهذا يقلل حماية الحاسوب كله. وقد يتطلب تسجيل الآخرين موافقتهم.",
          "البدائل: [Buzz](/ar/power-local-llm/buzz-captions-review) للملفات والترجمات، و[Meetily](/ar/power-local-llm/meetily-review) لملخصات الاجتماعات.",
          "ما تضيفه الصفحة: قيود المنصات وأحجام النماذج والاتصالات بالشبكة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق AudioScript."
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "ما هو AudioScript؟",
        "content": [
          "**AudioScript تطبيق محلي لتحويل الكلام إلى نص وترجمته، بنافذة ترجمة عائمة ومكتبة للنصوص.** وبحسب [الموقع الرسمي](https://audioscript.looplooptech.com/) يظهر النص الأصلي في الأعلى والترجمة أسفله.",
          "يسجّل وضع الاجتماعات ملف WAV محليًا، وبعد الاجتماع يمكنك فصل المتحدثين دون اتصال وتسميتهم وإعادة الترجمة. يُحفظ كل نص بصيغة Markdown في مجلد AudioScript ضمن مجلدك الشخصي، ويمكن استيراد تسجيلات MP3 أو M4A أو FLAC."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُنزَّل AudioScript مجانًا من الموقع الرسمي الذي يشير إلى الملفات على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS 14.2 أو أحدث",
            "طريقة الحصول": "Apple Silicon فقط، ملف .dmg أو .pkg من [قسم التنزيل](https://audioscript.looplooptech.com/#download)"
          },
          {
            "الخيار": "Windows 10 أو أحدث",
            "طريقة الحصول": "مثبّت 64 بت بصيغة .exe أو .msi ([تنزيل](https://audioscript.looplooptech.com/#download))"
          },
          {
            "الخيار": "Ubuntu 24",
            "طريقة الحصول": ".deb أو AppImage؛ ويصف الموقع دعم Linux بأنه من الدرجة الثانية ([تنزيل](https://audioscript.looplooptech.com/#download))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript)، ترخيص MIT"
          },
          {
            "الخيار": "كل الإصدارات",
            "طريقة الحصول": "[صفحة الإصدارات](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "حجم مثبّتات الإصدار 0.8.0 نحو 200 إلى 315 ميغابايت لأنها تتضمن نماذج التعرّف والترجمة."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**هذه هي الميزات التي يوثّقها المشروع.**"
        ],
        "items": [
          "**ترجمة فورية.** يعالج نموذج Zipformer الصغير المضمّن الصينية والإنجليزية، ونماذج X-ASR وNemotron 3.5 وQwen3-ASR اختيارية.",
          "**الترجمة.** يترجم OPUS-MT المضمّن بين الإنجليزية والصينية بالاتجاهين. ويضيف LMT-60 وNLLB-200 الاختياريان لغات أخرى؛ وNLLB-200 للاستخدام غير التجاري فقط.",
          "**النافذة العائمة.** تبقى في المقدمة وتمرّ النقرات خلالها عند قفلها، ويمكن ضبط الحجم والشفافية.",
          "**قاموس المصطلحات وبصمات الصوت.** يمكنك تثبيت ترجمة المصطلحات والتعرف على متحدثين مسمّين في اجتماعات لاحقة.",
          "**المتطلبات.** تحتاج معالجات x86-64 إلى SSE4.1، والتقاط تطبيق واحد يتطلب macOS 14.4 أو إصدار Windows 20348 أو Linux مع PipeWire."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفّق البيانات والخصوصية",
        "content": [
          "**يقول المشروع إن التعرّف والترجمة وفصل المتحدثين تتم على الجهاز ولا يُرفع صوت ولا نص.** وتبقى النصوص والتسجيلات وبصمات الصوت والمصطلحات على الحاسوب.",
          "تُستخدم الشبكة لتنزيل النماذج والتحديثات وتقارير الأخطاء. ويذكر ملف README أن الإحصاءات المجهولة (Aptabase) وتقارير الأعطال (Sentry) مفعّلة حتى توقفها من «عام» ثم «الخصوصية». هذه أقوال المطوّر ولم تفحص PromptQuorum حركة البيانات."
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
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "يفرّغ ملفات الصوت والفيديو ويترجمها بنموذج Whisper ويصدّر الترجمات"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني مع خيارات مدفوعة / MIT",
            "الفرق الأساسي": "ملاحظات اجتماعات بملخصات عبر Ollama، وفصل المتحدثين ضمن الخطة المدفوعة Pro"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفريغ الملفات والتسجيلات بنماذج Whisper وParakeet وNemotron"
          }
        ],
        "note": "راجع صفحة كل تطبيق قبل الاختيار؛ لم تختبر PromptQuorum هذه التطبيقات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي يترجمها دون تنزيلات إضافية؟",
            "a": "الإنجليزية والصينية فقط عبر OPUS-MT المضمّن. ولأزواج أخرى تنزّل LMT-60 أو NLLB-200 من داخل التطبيق."
          },
          {
            "q": "هل تظهر النافذة فوق فيديو بملء الشاشة؟",
            "a": "تقول الأسئلة الشائعة نعم على macOS، وعلى Windows باستثناء الألعاب بملء الشاشة الحصري. وفي GNOME مع Wayland لا تبقى في المقدمة دون ضبط."
          },
          {
            "q": "هل يوجد إصدار لأجهزة Mac بمعالج Intel؟",
            "a": "لا. تذكر صفحة التنزيل أنه غير متوفر حاليًا."
          },
          {
            "q": "ما سرعة الترجمة؟",
            "a": "يذكر المطوّر من 70 إلى 77 مللي ثانية لكل جملة بالنموذج الافتراضي على Apple Silicon، ولم تقسها PromptQuorum."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب AudioScript من يريد ترجمة فورية مجانية بلغتين تُعالَج على حاسوبه بحسب المشروع، وخصوصًا بين الصينية والإنجليزية دون تنزيل إضافي. وفي المقابل مثبّتات غير موقّعة وتنزيلات للغات الأخرى وإحصاءات عليك إيقافها بنفسك. ولم تُختبر الجودة والسرعة هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع AudioScript](https://audioscript.looplooptech.com/): الميزات والنماذج والمنصات والأسئلة الشائعة، قُرئ في 25 ديسمبر 2026.",
          "[AudioScript على GitHub](https://github.com/niyongsheng/AudioScript): README والترخيص والإصدارات والتعديلات، قُرئ في 25 ديسمبر 2026.",
          "[البلاغ 17](https://github.com/niyongsheng/AudioScript/issues/17): بلاغ مستخدم عن التقاط صوت Teams، قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Buzz](/ar/power-local-llm/buzz-captions-review)",
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared): دليل المقارنة لهذه الفئة.",
          "[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "AudioScript 리뷰: 무료 실시간 자막, 서명 없는 설치 파일",
    "seoTitle": "AudioScript 리뷰: 무료 실시간 자막, 서명 없는 설치 파일",
    "intro": "AudioScript는 시스템 소리, 앱 소리, 마이크를 번역이 함께 나오는 실시간 자막으로 바꾸는 MIT 라이선스 무료 데스크톱 앱입니다(macOS, Windows, Ubuntu). 확인한 버전은 0.8.0(2026년 12월 18일 공개)이며, 확인한 가장 최근 코드 변경은 2026년 12월 21일입니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 웹사이트와 GitHub 프로젝트를 바탕으로 하며, PromptQuorum은 AudioScript를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "AudioScript 리뷰: 오프라인으로 작동하는 무료 실시간 자막과 번역. 서명 없는 설치 파일, 모델 용량, 지원 플랫폼, 개인정보 설정을 정리합니다.",
    "twitterDescription": "AudioScript 리뷰: 오프라인으로 작동하는 무료 실시간 자막과 번역. 서명 없는 설치 파일, 모델 용량, 지원 플랫폼, 개인정보 설정을 정리합니다.",
    "audience": "외국어 영상, 팟캐스트, 회의에 실시간 자막이 필요하고 설치 전에 제한 사항을 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AudioScript 리뷰",
    "targetKeywords": [
      "AudioScript 리뷰",
      "audioscript 앱",
      "오프라인 실시간 자막",
      "시스템 소리 받아쓰기",
      "이중 언어 자막"
    ],
    "current_models_mentioned": [
      "Zipformer",
      "X-ASR",
      "Nemotron 3.5",
      "Qwen3-ASR",
      "OPUS-MT",
      "LMT-60",
      "NLLB-200"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AudioScript는 컴퓨터가 재생하거나 녹음하는 소리에 두 언어 실시간 자막을 표시하는 무료 오픈소스 앱입니다.** **설치 파일에 서명이 없어 macOS나 Windows의 보안 경고가 나타납니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "AudioScript는 오프라인에서 작동합니까?",
        "answer": "프로젝트 설명에 따르면 작동합니다. 인식, 번역, 화자 분리가 기기에서 실행되며 중국어와 영어 모델이 설치 파일에 포함됩니다.",
        "bullets": [
          "중국어와 영어 인식·번역 모델이 포함됩니다.",
          "다른 언어는 추가 다운로드가 필요합니다.",
          "익명 사용 통계와 충돌 보고는 끌 수 있습니다."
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
        "label": "AudioScript 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "AudioScript란 무엇입니까?",
        "anchor": "what-is-audioscript"
      },
      {
        "label": "설치 방법",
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
            "text": "AudioScript는 컴퓨터 소리나 마이크를 듣고 내 컴퓨터에서 실행되는 모델로 번역 자막을 보여 주는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "시작을 누르고 소리 원본과 두 언어를 고르면 영상이나 회의 위에 떠 있는 자막 창이 나타납니다."
          }
        ],
        "items": [
          "MIT 라이선스 무료이며 GitHub의 niyongsheng이 개발합니다.",
          "시스템 소리, 선택한 앱 최대 4개, 마이크 또는 혼합 입력을 받습니다.",
          "Apple Silicon Mac, 64비트 Windows 10 이상, Ubuntu 24에서 실행됩니다.",
          "포함된 모델은 중국어와 영어를 지원합니다.",
          "확인한 최신 업데이트는 2026년 12월 21일이므로 방치 경고는 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 페이지의 내용은 개발자의 설명입니다. PromptQuorum은 받아쓰기, 번역, 속도 테스트를 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AudioScript 설치 전 확인 사항",
        "content": "**설치 파일에 서명이 없어 처음 실행하기 전에 운영체제가 확인을 요청합니다.** 절차는 [공식 FAQ](https://audioscript.looplooptech.com/#faq)에 있습니다.",
        "items": [
          "눈에 잘 띄지 않는 점: FAQ에 따르면 터미널에서 격리 속성을 제거하기 전까지 macOS가 앱이 손상되었다고 표시할 수 있고, Windows는 SmartScreen을 띄우거나 스마트 앱 컨트롤로 차단할 수 있습니다.",
          "알려진 문제(사용자 보고): [이슈 17](https://github.com/niyongsheng/AudioScript/issues/17)에서 Windows 사용자가 Microsoft Teams만 따로 캡처하지 못했습니다. 이후 댓글에는 시스템 소리 캡처는 작동했다고 적혀 있습니다.",
          "주의: FAQ는 차단될 때 스마트 앱 컨트롤을 끄라고 안내하는데, 이는 PC 전체의 보호 수준을 낮춥니다. 다른 사람을 녹음하려면 동의가 필요할 수 있습니다.",
          "대안: 파일과 자막은 [Buzz](/ko/power-local-llm/buzz-captions-review), 회의 요약은 [Meetily](/ko/power-local-llm/meetily-review).",
          "이 페이지가 더하는 내용: 플랫폼 제한, 모델 용량, 네트워크 연결을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 AudioScript를 설치하지 않았습니다."
      },
      "overview": {
        "id": "what-is-audioscript",
        "title": "AudioScript란 무엇입니까?",
        "content": [
          "**AudioScript는 떠 있는 자막 창과 받아쓰기 보관함을 갖춘 로컬 음성 인식·번역 앱입니다.** [공식 웹사이트](https://audioscript.looplooptech.com/)에 따르면 원문이 위에, 번역이 아래에 표시됩니다.",
          "회의 모드는 로컬 WAV 파일을 녹음하고, 회의 후 오프라인으로 화자를 분리해 이름을 붙이고 다시 번역할 수 있습니다. 받아쓰기 결과는 홈 폴더의 AudioScript 폴더에 Markdown으로 저장되며 MP3, M4A, FLAC 녹음도 불러올 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**AudioScript는 공식 웹사이트에서 무료로 받으며 파일은 GitHub에서 배포됩니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS 14.2 이상",
            "받는 방법": "Apple Silicon 전용, [다운로드 영역](https://audioscript.looplooptech.com/#download)의 .dmg 또는 .pkg"
          },
          {
            "항목": "Windows 10 이상",
            "받는 방법": "64비트 .exe 또는 .msi 설치 파일 ([다운로드](https://audioscript.looplooptech.com/#download))"
          },
          {
            "항목": "Ubuntu 24",
            "받는 방법": ".deb 또는 AppImage. 공식 사이트는 Linux를 2순위 지원으로 표시 ([다운로드](https://audioscript.looplooptech.com/#download))"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[audioscript.looplooptech.com](https://audioscript.looplooptech.com/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[niyongsheng/AudioScript](https://github.com/niyongsheng/AudioScript), MIT 라이선스"
          },
          {
            "항목": "전체 릴리스",
            "받는 방법": "[릴리스 페이지](https://github.com/niyongsheng/AudioScript/releases/latest)"
          }
        ],
        "note": "0.8.0 설치 파일은 인식·번역 모델이 포함되어 약 200~315 MB입니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**다음은 프로젝트가 문서로 밝힌 기능입니다.**"
        ],
        "items": [
          "**실시간 자막.** 포함된 소형 Zipformer 모델이 중국어와 영어를 처리합니다. X-ASR, Nemotron 3.5, Qwen3-ASR은 선택 사항입니다.",
          "**번역.** 포함된 OPUS-MT는 영어와 중국어를 양방향으로 번역합니다. 선택 다운로드인 LMT-60과 NLLB-200이 언어를 늘리며, NLLB-200은 비상업적 용도 전용입니다.",
          "**자막 창.** 항상 위에 표시되고 잠그면 클릭이 통과하며 크기와 투명도를 조절할 수 있습니다.",
          "**용어집과 성문.** 용어 번역을 고정하고 이름을 붙인 화자를 이후 회의에서 알아보게 할 수 있습니다.",
          "**시스템 요구 사항.** x86-64 프로세서는 SSE4.1이 필요합니다. 앱 단위 캡처에는 macOS 14.4, Windows 빌드 20348 또는 PipeWire를 쓰는 Linux가 필요합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트는 인식, 번역, 화자 분리가 기기에서 이루어지며 음성과 텍스트를 업로드하지 않는다고 설명합니다.** 받아쓰기, 녹음, 성문, 용어집은 컴퓨터에 남습니다.",
          "네트워크는 모델 다운로드, 업데이트, 오류 보고에 쓰입니다. README에 따르면 익명 통계(Aptabase)와 충돌 보고(Sentry)는 일반 설정의 개인정보 항목에서 둘 다 끄기 전까지 활성 상태입니다. 이는 개발자의 설명이며 PromptQuorum은 트래픽을 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "지원 플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Whisper로 음성·영상 파일을 받아쓰고 번역해 자막으로 내보냄"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "Ollama 요약을 제공하는 회의 노트. 화자 분리는 유료 Pro 요금제"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "지원 플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Whisper, Parakeet, Nemotron으로 파일과 녹음을 받아쓰기"
          }
        ],
        "note": "선택하기 전에 각 앱의 공식 페이지를 확인하시기 바랍니다. PromptQuorum은 이 앱들을 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "추가 다운로드 없이 번역할 수 있는 언어는 무엇입니까?",
            "a": "포함된 OPUS-MT로 영어와 중국어만 가능합니다. 다른 조합은 앱에서 LMT-60이나 NLLB-200을 내려받아야 합니다."
          },
          {
            "q": "전체 화면 영상 위에도 자막이 뜹니까?",
            "a": "FAQ에 따르면 macOS에서는 뜨고, Windows에서도 독점 전체 화면 게임을 제외하면 뜹니다. GNOME의 Wayland에서는 설정 없이 항상 위에 표시되지 않습니다."
          },
          {
            "q": "Intel Mac용 버전이 있습니까?",
            "a": "없습니다. 다운로드 페이지는 현재 제공하지 않는다고 밝힙니다."
          },
          {
            "q": "번역 속도는 어느 정도입니까?",
            "a": "개발자는 Apple Silicon에서 기본 모델로 문장당 70~77 ms라고 밝힙니다. PromptQuorum은 측정하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "AudioScript는 프로젝트 설명상 내 컴퓨터에서 처리되는 무료 이중 언어 실시간 자막을 원하는 분, 특히 추가 다운로드가 없는 중국어와 영어 사용에 적합합니다. 대신 서명 없는 설치 파일, 다른 언어의 추가 다운로드, 직접 꺼야 하는 통계 기능이 있습니다. 품질과 속도는 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[AudioScript 웹사이트](https://audioscript.looplooptech.com/): 기능, 모델, 플랫폼, FAQ, 2026년 12월 25일 확인.",
          "[GitHub의 AudioScript](https://github.com/niyongsheng/AudioScript): README, 라이선스, 릴리스, 커밋, 2026년 12월 25일 확인.",
          "[이슈 17](https://github.com/niyongsheng/AudioScript/issues/17): Teams 소리 캡처 관련 사용자 보고, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Buzz 리뷰](/ko/power-local-llm/buzz-captions-review)",
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 이 분야의 비교 가이드입니다.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
