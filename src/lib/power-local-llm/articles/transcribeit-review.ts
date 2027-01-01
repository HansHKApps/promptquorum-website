// TranscribeIt Review (SoftOrbits, Windows batch transcription of audio and video files on the PC)
// Slug: transcribeit-review
// Companion to: vibe-transcribe-review, buzz-captions-review, whispy-review, subtitle-edit-review
// Sources (all read 2027-01-01, no hands-on testing): softorbits.net product page, maker article, privacy policy, terms/EULA, about, order page, winget PR 517048.
// HQ: SoftOrbits Co Ltd, Thailand (about page). No founder badge. Prices are vendor-billed US dollars (allowlisted for local currency).
// Fact file: docs/name-search-facts/transcribeit.md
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
    "originalSource": "https://www.softorbits.net/audio-video-to-text-transcriber/",
    "nugget": {
      "angle": "batch transcription with the Parakeet V3 model on your own PC",
      "fact": "SoftOrbits’ own article says TranscribeIt runs the Parakeet V3 speech model, about 400 MB downloaded once, on the Windows PC; the product page does not name the model.",
      "sourceUrl": "https://www.softorbits.net/how-to/best-audio-transcription-software.html",
      "readDate": "2027-01-01"
    },
    "title": "TranscribeIt Review: Batch Transcripts on Your Windows PC With Parakeet V3",
    "seoTitle": "TranscribeIt Review: Batch Transcripts on Your PC",
    "intro": "TranscribeIt is a Windows program by SoftOrbits that turns finished audio and video recordings into text and subtitle files, one folder at a time if you like. The maker says recognition runs on your own PC. Version 1.3.0, whose installer file is dated 15 December 2026, is the current release in the maker’s [winget submission](https://github.com/microsoft/winget-pkgs/pull/517048). PromptQuorum read the maker’s pages on 1 January 2027 and has not installed or run the app.",
    "metaDescription": "TranscribeIt review: Windows batch transcription to TXT and SRT on your PC with Parakeet V3. Free daily limit, prices, requirements and privacy.",
    "twitterDescription": "TranscribeIt turns folders of recordings into TXT and SRT files on a Windows PC, with speaker labels. Free for a few files a day.",
    "audience": "Windows users with interviews, lectures or meeting recordings who want transcripts without uploading the audio.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "TranscribeIt review",
    "targetKeywords": [
      "transcribeit review",
      "transcribeit",
      "softorbits transcribeit",
      "offline audio to text windows",
      "batch transcription windows",
      "video to text windows offline"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**TranscribeIt transcribes audio and video files in batches on a Windows PC and saves plain text and SRT subtitle files.** **It suits people with a stack of recordings; it does not do live dictation.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does TranscribeIt upload your recordings?",
        "answer": "No, according to SoftOrbits: speech recognition runs on your PC after a one-time model download. The app still contacts the maker for licence activation and update checks.",
        "bullets": [
          "Queue single files or whole folders.",
          "Output as .txt and timed .srt files.",
          "Speaker identification with names you can edit.",
          "Free mode handles three files a day."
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
        "label": "Before You Install TranscribeIt",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is TranscribeIt?",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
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
            "text": "TranscribeIt is a closed-source Windows app that converts recorded speech into text files with a speech model running on the computer."
          },
          {
            "type": "plain-terms",
            "text": "You drop recordings onto the window, start the queue and get a text file for each one."
          }
        ],
        "items": [
          "Maintenance: version 1.3.0 with an installer dated 15 December 2026, so no stale-project warning applies.",
          "Model: Parakeet V3, about 400 MB, downloaded on first run, per the maker.",
          "Languages: 25 for transcription, per the maker.",
          "Maker: SoftOrbits Co Ltd, which gives an office in Thailand and a US address on its [about page](https://www.softorbits.net/about.html)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on SoftOrbits’ product, article, privacy, terms, order and about pages and its winget submission. PromptQuorum has not run TranscribeIt or measured its accuracy."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install TranscribeIt",
        "content": "**Check four things first: the free limit, your language, your Windows version and which version number you are downloading.**",
        "items": [
          "Free use: the maker’s [article](https://www.softorbits.net/how-to/best-audio-transcription-software.html) and winget description say three files a day, while the [licence agreement](https://www.softorbits.net/terms.html) speaks of a 20-day evaluation. Plan to buy a licence if you need it regularly.",
          "Languages: the product page’s FAQ lists Japanese among the 25, but the list of 25 in the maker’s [article](https://www.softorbits.net/how-to/best-audio-transcription-software.html) does not include it. Try a short file in your language before you pay.",
          "Windows: the product page’s requirement list reaches back to Windows 7, while its FAQ says the app is tested on Windows 10 and 11, 64-bit.",
          "Version: the [product page](https://www.softorbits.net/audio-video-to-text-transcriber/) still showed 1.0, dated 28 September 2026, when we read it; the winget submission names 1.3.0.",
          "Alternatives: [Vibe](/power-local-llm/vibe-transcribe-review) is free and open source and also transcribes files on your computer."
        ],
        "note": "Read on 1 January 2027."
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "What Is TranscribeIt?",
        "content": [
          "**TranscribeIt is a desktop transcription app for recordings you already have: you queue files, and it writes the spoken words next to each original or into one shared folder.** A built-in player with a text editor lets you click a line to jump to that moment and correct it.",
          "SoftOrbits says it has made Windows software since 2006. The app is listed as Audio & Video to Text Transcriber; live dictation is a separate SoftOrbits product."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**TranscribeIt is a Windows installer; you can take it from the maker’s site, the Microsoft Store or winget.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Download",
            "Details": "[Maker’s download page](https://www.softorbits.net/audio-video-to-text-transcriber/): Windows setup file, also linked there to the Microsoft Store"
          },
          {
            "Item": "winget",
            "Details": "Package SoftOrbits.TranscribeIt, version 1.3.0 ([submission](https://github.com/microsoft/winget-pkgs/pull/517048))"
          },
          {
            "Item": "Website",
            "Details": "[softorbits.net](https://www.softorbits.net)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[SoftOrbits privacy policy](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "Item": "Source code",
            "Details": "None found"
          }
        ],
        "note": "The speech model downloads separately on first run."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": "**These functions come from the maker’s pages; none has been tested here.**",
        "items": [
          "**Batch queue:** single files, drag and drop or a folder with its subfolders.",
          "**Formats:** MP3, M4A, AAC, FLAC, OGG, OPUS and WAV audio, and MP4, MOV, MKV, WEBM, AVI, WMV and TS video; ffmpeg is included.",
          "**Output:** a .txt file per recording and a timed .srt subtitle file.",
          "**Speakers:** identification that runs on the PC, automatic or set to 2 to 5 voices, with names you can change. The maker says overlapping talk needs a manual check."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": "**The maker asks for an ordinary Windows PC; a graphics card is optional according to its FAQ.**",
        "items": [
          "Processor: Intel i3, AMD Ryzen 5 or above.",
          "Memory: 4 GB of RAM or above; the FAQ says about 8 GB is enough on a typical PC.",
          "Storage: 1 GB of free disk space or above.",
          "Not covered: live microphone dictation, and YouTube or other online links (download the file first).",
          "Speed and accuracy: PromptQuorum measured neither."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Price and Licence",
        "content": "**A free mode comes first; a paid licence from SoftOrbits removes the daily cap.**",
        "items": [
          "The [product page](https://www.softorbits.net/audio-video-to-text-transcriber/) says “from $6.99 / month”.",
          "The [order page](https://www.softorbits.net/order.html) listed $49.99 for TranscribeIt without naming a licence period.",
          "The winget description names lifetime, one-year, monthly and business plans.",
          "Refunds: the [terms](https://www.softorbits.net/terms.html) limit them and ask buyers to try the evaluation version first.",
          "The app is closed source and licensed for one computer per licence."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prices are the maker’s US dollar figures on 1 January 2027 and can change. Confirm the plan and period in the checkout. This is not legal advice."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": "**SoftOrbits states in its [privacy policy](https://www.softorbits.net/privacy-policy.html) that speech recognition runs offline on your computer.** The same policy names other network use: activating a paid licence sends the key, the e-mail address you entered, the app version and a hardware identifier; the app may check for a newer version and current offers; error reports are sent only if you confirm them. Requesting a trial key stores your e-mail address.",
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the maker’s pages, not from monitoring network traffic."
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
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Open source; exports several formats"
          },
          {
            "App": "[Buzz](/power-local-llm/buzz-captions-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Also transcribes from the microphone"
          },
          {
            "App": "[Whispy](/power-local-llm/whispy-review)",
            "Platforms": "Windows, macOS, Web",
            "Price / licence": "Free core, paid Pro",
            "Key difference": "Batch and speaker detection are in Pro"
          },
          {
            "App": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Subtitle editor with a choice of engines"
          }
        ],
        "note": "Facts from the PromptQuorum directory records. None of these apps was tested against TranscribeIt."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does TranscribeIt work without internet?",
            "a": "After the model has been downloaded, yes, per the maker. Licence activation and update checks still use the network."
          },
          {
            "q": "Can it make subtitles for a video?",
            "a": "It saves a timed .srt file. It is a transcription tool, so it does not translate or dub the video."
          },
          {
            "q": "Do I need an account?",
            "a": "The maker says no sign-up is required to start."
          },
          {
            "q": "Do I need a graphics card?",
            "a": "The maker’s FAQ says the model runs on an ordinary processor and a GPU is optional."
          },
          {
            "q": "Can I transcribe confidential interviews with it?",
            "a": "Recognition is described as local, which avoids an upload. You still need the right to record and transcribe the people in the file; this is not legal advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TranscribeIt fits a Windows user who has a folder of interviews or lectures and wants text and SRT files without sending audio to a service. The maker’s own pages differ on the trial terms, price figures and language list, so try your own recording in free mode first. Choose Vibe if you want a free, open-source tool instead."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TranscribeIt product page](https://www.softorbits.net/audio-video-to-text-transcriber/) and [SoftOrbits article on transcription software](https://www.softorbits.net/how-to/best-audio-transcription-software.html), read 1 January 2027.",
          "[Privacy policy](https://www.softorbits.net/privacy-policy.html) and [terms and licence agreement](https://www.softorbits.net/terms.html), read 1 January 2027.",
          "[Order page](https://www.softorbits.net/order.html) and [about page](https://www.softorbits.net/about.html), read 1 January 2027.",
          "[winget submission for version 1.3.0](https://github.com/microsoft/winget-pkgs/pull/517048) by SoftOrbits."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Offline Speech-to-Text Apps for Windows](/power-local-llm/best-offline-speech-to-text-apps-for-windows): picks for files and live captions.",
          "[Best Offline Speech-to-Text Apps](/power-local-llm/best-offline-speech-to-text-apps): the list for every device.",
          "[Vibe Review](/power-local-llm/vibe-transcribe-review): free open-source file transcription.",
          "[Buzz Review](/power-local-llm/buzz-captions-review): transcripts and subtitle exports.",
          "[Local AI Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "TranscribeIt Review: Batch Transcripts on Your Windows PC With Parakeet V3",
      "description": "TranscribeIt review: Windows batch transcription to TXT and SRT on your PC with Parakeet V3. Free daily limit, prices, requirements and privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/transcribeit-review",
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
        "audienceType": "Windows users who need to transcribe recordings"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "TranscribeIt"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Transcription"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/transcribeit-review"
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
          "name": "TranscribeIt Review",
          "item": "https://www.promptquorum.com/power-local-llm/transcribeit-review"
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
    "title": "TranscribeIt Review: Stapel-Transkription auf dem Windows-PC mit Parakeet V3",
    "seoTitle": "TranscribeIt Review: Transkripte auf dem eigenen PC",
    "intro": "TranscribeIt ist ein Windows-Programm von SoftOrbits, das fertige Audio- und Videoaufnahmen in Text- und Untertiteldateien umwandelt, auf Wunsch gleich ordnerweise. Laut Hersteller läuft die Spracherkennung auf dem eigenen PC. Version 1.3.0, deren Installationsdatei vom 15. Dezember 2026 stammt, ist laut der [winget-Einreichung](https://github.com/microsoft/winget-pkgs/pull/517048) des Herstellers die aktuelle Version. PromptQuorum hat die Seiten des Herstellers am 1. Januar 2027 gelesen und die App weder installiert noch ausgeführt.",
    "metaDescription": "TranscribeIt Review: Stapel-Transkription unter Windows in TXT und SRT auf dem PC mit Parakeet V3. Tageslimit, Preise, Anforderungen und Datenschutz.",
    "twitterDescription": "TranscribeIt macht aus Ordnern voller Aufnahmen TXT- und SRT-Dateien auf dem Windows-PC, mit Sprecherkennzeichnung. Wenige Dateien pro Tag kostenlos.",
    "audience": "Für Windows-Nutzer mit Interviews, Vorlesungen oder Besprechungsmitschnitten, die Transkripte ohne Audio-Upload möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "TranscribeIt Review",
    "targetKeywords": [
      "transcribeit test",
      "transcribeit",
      "softorbits transcribeit",
      "audio in text umwandeln offline windows",
      "stapelweise transkribieren windows",
      "video in text windows offline"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**TranscribeIt transkribiert Audio- und Videodateien stapelweise auf dem Windows-PC und speichert Text- und SRT-Untertiteldateien.** **Es passt zu einem Stapel von Aufnahmen; Live-Diktat bietet es nicht.**",
    "quickAnswerTop": {
      "de": {
        "question": "Lädt TranscribeIt Ihre Aufnahmen hoch?",
        "answer": "Laut SoftOrbits nein: Die Spracherkennung läuft nach einem einmaligen Modell-Download auf Ihrem PC. Für die Lizenzaktivierung und die Update-Prüfung nimmt die App dennoch Kontakt zum Hersteller auf.",
        "bullets": [
          "Einzelne Dateien oder ganze Ordner in die Warteschlange legen.",
          "Ausgabe als .txt- und zeitgestempelte .srt-Dateien.",
          "Sprechererkennung mit bearbeitbaren Namen.",
          "Der kostenlose Modus schafft drei Dateien pro Tag."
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
        "label": "Vor der Installation von TranscribeIt",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist TranscribeIt?",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Anforderungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen zu TranscribeIt",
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
            "text": "TranscribeIt ist eine Windows-App mit geschlossenem Quellcode, die aufgezeichnete Sprache mit einem auf dem Rechner laufenden Sprachmodell in Textdateien umwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen Aufnahmen ins Fenster, starten die Warteschlange und erhalten zu jeder eine Textdatei."
          }
        ],
        "items": [
          "Pflege: Version 1.3.0 mit Installationsdatei vom 15. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Modell: Parakeet V3, rund 400 MB, laut Hersteller beim ersten Start geladen.",
          "Sprachen: laut Hersteller 25 für die Transkription.",
          "Hersteller: SoftOrbits Co Ltd, laut [Über-uns-Seite](https://www.softorbits.net/about.html) mit Büro in Thailand und einer US-Adresse."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Review beruht auf den Produkt-, Artikel-, Datenschutz-, Nutzungsbedingungs-, Bestell- und Über-uns-Seiten von SoftOrbits sowie der winget-Einreichung. PromptQuorum hat TranscribeIt weder ausgeführt noch die Genauigkeit gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von TranscribeIt",
        "content": "**Prüfen Sie zuerst vier Punkte: die Gratisgrenze, Ihre Sprache, Ihre Windows-Version und die Versionsnummer des Downloads.**",
        "items": [
          "Kostenlose Nutzung: Der [Artikel](https://www.softorbits.net/how-to/best-audio-transcription-software.html) des Herstellers und die winget-Beschreibung nennen drei Dateien pro Tag, die [Lizenzvereinbarung](https://www.softorbits.net/terms.html) dagegen eine 20-tägige Testphase. Rechnen Sie bei regelmäßigem Bedarf mit einem Lizenzkauf.",
          "Sprachen: Die FAQ der Produktseite führt Japanisch unter den 25 auf, die Liste der 25 im [Artikel](https://www.softorbits.net/how-to/best-audio-transcription-software.html) des Herstellers enthält es aber nicht. Testen Sie vor dem Kauf eine kurze Datei in Ihrer Sprache.",
          "Windows: Die Anforderungsliste der Produktseite reicht bis Windows 7 zurück, laut FAQ ist die App auf Windows 10 und 11 mit 64 Bit getestet.",
          "Version: Die [Produktseite](https://www.softorbits.de/audio-video-to-text-transcriber/) zeigte beim Lesen noch 1.0 vom 28. September 2026; die winget-Einreichung nennt 1.3.0.",
          "Alternativen: [Vibe](/de/power-local-llm/vibe-transcribe-review) ist kostenlos und quelloffen und transkribiert ebenfalls auf Ihrem Rechner."
        ],
        "note": "Gelesen am 1. Januar 2027."
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "Was ist TranscribeIt?",
        "content": [
          "**TranscribeIt ist eine Desktop-App zur Transkription vorhandener Aufnahmen: Sie reihen Dateien ein, und die App schreibt das Gesprochene neben das Original oder in einen gemeinsamen Ordner.** Ein eingebauter Player mit Texteditor springt per Klick auf eine Zeile zur passenden Stelle, damit Sie sie korrigieren können.",
          "SoftOrbits entwickelt nach eigenen Angaben seit 2006 Windows-Software. Die App heißt auch Audio & Video to Text Transcriber; für Live-Diktat gibt es ein eigenes SoftOrbits-Produkt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**TranscribeIt wird unter Windows installiert, von der Herstellerseite, aus dem Microsoft Store oder per winget.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Download",
            "Details": "[Downloadseite des Herstellers](https://www.softorbits.de/audio-video-to-text-transcriber/): Windows-Setup, dort auch zum Microsoft Store verlinkt"
          },
          {
            "Punkt": "winget",
            "Details": "Paket SoftOrbits.TranscribeIt, Version 1.3.0 ([Einreichung](https://github.com/microsoft/winget-pkgs/pull/517048))"
          },
          {
            "Punkt": "Website",
            "Details": "[softorbits.de](https://www.softorbits.de)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "[Datenschutzerklärung von SoftOrbits](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "Keiner gefunden"
          }
        ],
        "note": "Das Sprachmodell wird beim ersten Start gesondert heruntergeladen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": "**Diese Funktionen stammen von den Herstellerseiten; keine wurde hier getestet.**",
        "items": [
          "**Stapelverarbeitung:** einzelne Dateien, Drag-and-drop oder ein Ordner samt Unterordnern.",
          "**Formate:** Audio in MP3, M4A, AAC, FLAC, OGG, OPUS und WAV sowie Video in MP4, MOV, MKV, WEBM, AVI, WMV und TS; ffmpeg ist enthalten.",
          "**Ausgabe:** je Aufnahme eine .txt-Datei und eine zeitgestempelte .srt-Untertiteldatei.",
          "**Sprecher:** Erkennung direkt auf dem PC, automatisch oder auf 2 bis 5 Stimmen eingestellt, mit änderbaren Namen. Bei Überlappungen ist laut Hersteller eine manuelle Kontrolle nötig."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen und Grenzen",
        "content": "**Der Hersteller verlangt einen gewöhnlichen Windows-PC; eine Grafikkarte ist laut FAQ optional.**",
        "items": [
          "Prozessor: Intel i3, AMD Ryzen 5 oder höher.",
          "Arbeitsspeicher: mindestens 4 GB; laut FAQ reichen auf einem typischen PC etwa 8 GB.",
          "Speicherplatz: mindestens 1 GB frei.",
          "Nicht abgedeckt: Live-Diktat über das Mikrofon sowie YouTube- und andere Online-Links (Datei vorher herunterladen).",
          "Tempo und Genauigkeit: PromptQuorum hat keines von beiden gemessen."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": "**Zuerst gibt es einen kostenlosen Modus; eine kostenpflichtige Lizenz von SoftOrbits hebt das Tageslimit auf.**",
        "items": [
          "Die [Produktseite](https://www.softorbits.de/audio-video-to-text-transcriber/) nennt „ab $6.99 / Monat“.",
          "Die [Bestellseite](https://www.softorbits.net/order.html) führte TranscribeIt mit $49.99, ohne eine Laufzeit zu nennen.",
          "Die winget-Beschreibung nennt Lebenszeit-, Jahres-, Monats- und Business-Tarife.",
          "Erstattungen: Die [Nutzungsbedingungen](https://www.softorbits.net/terms.html) schränken sie ein und bitten, vorher die Testversion auszuprobieren.",
          "Die App ist nicht quelloffen und wird je Lizenz für einen Computer vergeben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Preise sind die US-Dollar-Angaben des Herstellers vom 1. Januar 2027 und können sich ändern. Prüfen Sie Tarif und Laufzeit im Bestellvorgang. Dies ist keine Rechtsberatung."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": "**SoftOrbits erklärt in der [Datenschutzerklärung](https://www.softorbits.net/privacy-policy.html), dass die Spracherkennung offline auf Ihrem Computer läuft.** Dieselbe Erklärung nennt weitere Netzwerknutzung: Bei der Aktivierung einer Lizenz werden Schlüssel, eingegebene E-Mail-Adresse, App-Version und eine Hardware-Kennung übermittelt; die App darf nach neueren Versionen und aktuellen Angeboten fragen; Fehlerberichte werden nur nach Ihrer Bestätigung gesendet. Wer einen Testschlüssel anfordert, hinterlegt seine E-Mail-Adresse.",
        "callouts": [
          {
            "type": "note",
            "text": "Dies beruht auf den Herstellerseiten, nicht auf einer Beobachtung des Netzwerkverkehrs."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen zu TranscribeIt",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Quelloffen, mehrere Exportformate"
          },
          {
            "App": "[Buzz](/de/power-local-llm/buzz-captions-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Transkribiert auch vom Mikrofon"
          },
          {
            "App": "[Whispy](/de/power-local-llm/whispy-review)",
            "Plattformen": "Windows, macOS, Web",
            "Preis / Lizenz": "Kostenloser Kern, Pro kostenpflichtig",
            "Wichtigster Unterschied": "Stapel und Sprechererkennung erst in Pro"
          },
          {
            "App": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Untertitel-Editor mit wählbaren Engines"
          }
        ],
        "note": "Angaben aus den Verzeichniseinträgen von PromptQuorum. Keine dieser Apps wurde gegen TranscribeIt getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert TranscribeIt ohne Internet?",
            "a": "Nach dem Modell-Download laut Hersteller ja. Lizenzaktivierung und Update-Prüfung nutzen weiterhin das Netz."
          },
          {
            "q": "Erstellt es Untertitel für ein Video?",
            "a": "Es speichert eine zeitgestempelte .srt-Datei. Als Transkriptionswerkzeug übersetzt oder synchronisiert es das Video nicht."
          },
          {
            "q": "Brauche ich ein Konto?",
            "a": "Laut Hersteller ist zum Start keine Registrierung nötig."
          },
          {
            "q": "Brauche ich eine Grafikkarte?",
            "a": "Laut FAQ des Herstellers läuft das Modell auf einem gewöhnlichen Prozessor, eine GPU ist optional."
          },
          {
            "q": "Kann ich damit vertrauliche Interviews transkribieren?",
            "a": "Die Erkennung wird als lokal beschrieben, ein Upload entfällt damit. Das Recht, die Personen aufzunehmen und zu transkribieren, brauchen Sie trotzdem; dies ist keine Rechtsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "TranscribeIt passt zu Windows-Nutzern, die einen Ordner mit Interviews oder Vorlesungen haben und Text- und SRT-Dateien möchten, ohne Audio an einen Dienst zu senden. Die Angaben des Herstellers zu Testbedingungen, Preisen und Sprachliste weichen voneinander ab, probieren Sie daher zuerst eine eigene Aufnahme im kostenlosen Modus. Wer ein kostenloses, quelloffenes Werkzeug sucht, wählt Vibe."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite von TranscribeIt](https://www.softorbits.de/audio-video-to-text-transcriber/) und [SoftOrbits-Artikel zu Transkriptionssoftware](https://www.softorbits.net/how-to/best-audio-transcription-software.html), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://www.softorbits.net/privacy-policy.html) sowie [Nutzungsbedingungen und Lizenzvereinbarung](https://www.softorbits.net/terms.html), gelesen am 1. Januar 2027.",
          "[Bestellseite](https://www.softorbits.net/order.html) und [Über-uns-Seite](https://www.softorbits.net/about.html), gelesen am 1. Januar 2027.",
          "[winget-Einreichung für Version 1.3.0](https://github.com/microsoft/winget-pkgs/pull/517048) von SoftOrbits."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Beste Offline-Spracherkennungs-Apps für Windows](/de/power-local-llm/best-offline-speech-to-text-apps-for-windows): Empfehlungen für Dateien und Live-Untertitel.",
          "[Beste Offline-Spracherkennungs-Apps](/de/power-local-llm/best-offline-speech-to-text-apps): die Liste für alle Geräte.",
          "[Vibe Review](/de/power-local-llm/vibe-transcribe-review): kostenlose, quelloffene Datei-Transkription.",
          "[Buzz Review](/de/power-local-llm/buzz-captions-review): Transkripte und Untertitel-Export.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Avis TranscribeIt : transcription par lots sur votre PC Windows avec Parakeet V3",
    "seoTitle": "Avis TranscribeIt : transcription par lots sur PC",
    "intro": "TranscribeIt est un programme Windows de SoftOrbits qui transforme des enregistrements audio et vidéo en fichiers texte et sous-titres, dossier par dossier si vous le souhaitez. D’après l’éditeur, la reconnaissance vocale s’exécute sur votre PC. La version 1.3.0, dont le fichier d’installation est daté du 15 décembre 2026, est la version actuelle selon la [soumission winget](https://github.com/microsoft/winget-pkgs/pull/517048) de l’éditeur. PromptQuorum a lu les pages de l’éditeur le 1 janvier 2027 et n’a ni installé ni lancé l’application.",
    "metaDescription": "Avis TranscribeIt : transcription par lots sous Windows en TXT et SRT sur le PC avec Parakeet V3. Limite gratuite, prix, configuration et données.",
    "twitterDescription": "TranscribeIt transforme des dossiers d’enregistrements en fichiers TXT et SRT sur un PC Windows, avec les locuteurs. Quelques fichiers gratuits par jour.",
    "audience": "Utilisateurs Windows qui ont des entretiens, des cours ou des réunions enregistrés et veulent une transcription sans envoyer l’audio.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis TranscribeIt",
    "targetKeywords": [
      "avis transcribeit",
      "transcribeit",
      "softorbits transcribeit",
      "transcription audio hors ligne windows",
      "transcription par lots windows",
      "video en texte windows hors ligne"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**TranscribeIt transcrit par lots des fichiers audio et vidéo sur un PC Windows et enregistre du texte et des sous-titres SRT.** **Il convient à une pile d’enregistrements ; il ne fait pas de dictée en direct.**",
    "quickAnswerTop": {
      "fr": {
        "question": "TranscribeIt envoie-t-il vos enregistrements en ligne ?",
        "answer": "Non, selon SoftOrbits : la reconnaissance vocale s’exécute sur votre PC après un téléchargement unique du modèle. L’application contacte tout de même l’éditeur pour l’activation de la licence et la recherche de mises à jour.",
        "bullets": [
          "Fichiers isolés ou dossiers entiers dans la file d’attente.",
          "Sortie en fichiers .txt et .srt horodatés.",
          "Identification des locuteurs avec des noms modifiables.",
          "Le mode gratuit traite trois fichiers par jour."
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
        "label": "Avant d’installer TranscribeIt",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que TranscribeIt ?",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "Télécharger",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Configuration et limites",
        "anchor": "requirements"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TranscribeIt est une application Windows à code fermé qui convertit la parole enregistrée en fichiers texte avec un modèle vocal exécuté sur l’ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous déposez des enregistrements dans la fenêtre, lancez la file et obtenez un fichier texte pour chacun."
          }
        ],
        "items": [
          "Maintenance : version 1.3.0 avec un installateur daté du 15 décembre 2026, donc pas d’avertissement de projet abandonné.",
          "Modèle : Parakeet V3, environ 400 Mo, téléchargé au premier lancement selon l’éditeur.",
          "Langues : 25 pour la transcription, selon l’éditeur.",
          "Éditeur : SoftOrbits Co Ltd, qui indique sur sa [page À propos](https://www.softorbits.net/about.html) un bureau en Thaïlande et une adresse aux États-Unis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur les pages produit, article, confidentialité, conditions, commande et À propos de SoftOrbits et sur sa soumission winget. PromptQuorum n’a ni lancé TranscribeIt ni mesuré sa précision."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer TranscribeIt",
        "content": "**Vérifiez d’abord quatre points : la limite gratuite, votre langue, votre version de Windows et le numéro de version téléchargé.**",
        "items": [
          "Usage gratuit : l’[article](https://www.softorbits.net/how-to/best-audio-transcription-software.html) de l’éditeur et la description winget indiquent trois fichiers par jour, tandis que le [contrat de licence](https://www.softorbits.net/terms.html) parle d’une évaluation de 20 jours. Prévoyez l’achat d’une licence pour un usage régulier.",
          "Langues : la FAQ de la page produit cite le japonais parmi les 25, mais la liste des 25 de l’[article](https://www.softorbits.net/how-to/best-audio-transcription-software.html) de l’éditeur ne le contient pas. Essayez un court fichier dans votre langue avant de payer.",
          "Windows : la configuration requise de la page produit remonte jusqu’à Windows 7, tandis que sa FAQ dit l’application testée sous Windows 10 et 11 en 64 bits.",
          "Version : la [page produit](https://www.softorbits.fr/audio-video-to-text-transcriber/) affichait encore la 1.0, datée du 28 septembre 2026, lors de notre lecture ; la soumission winget indique la 1.3.0.",
          "Alternative : [Vibe](/fr/power-local-llm/vibe-transcribe-review) est gratuit, open source et transcrit aussi sur votre ordinateur."
        ],
        "note": "Lu le 1 janvier 2027."
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "Qu’est-ce que TranscribeIt ?",
        "content": [
          "**TranscribeIt est une application de bureau qui transcrit des enregistrements existants : vous placez les fichiers en file d’attente et le texte est écrit à côté de chaque original ou dans un dossier commun.** Un lecteur intégré avec éditeur de texte permet de cliquer sur une ligne pour revenir à ce passage et le corriger.",
          "SoftOrbits dit développer des logiciels Windows depuis 2006. L’application est aussi présentée sous le nom Audio & Video to Text Transcriber ; la dictée en direct relève d’un autre produit SoftOrbits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger",
        "content": "**TranscribeIt s’installe sous Windows, depuis le site de l’éditeur, le Microsoft Store ou winget.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Téléchargement",
            "Détails": "[Page de téléchargement de l’éditeur](https://www.softorbits.fr/audio-video-to-text-transcriber/) : installateur Windows, avec lien vers le Microsoft Store"
          },
          {
            "Élément": "winget",
            "Détails": "Paquet SoftOrbits.TranscribeIt, version 1.3.0 ([soumission](https://github.com/microsoft/winget-pkgs/pull/517048))"
          },
          {
            "Élément": "Site web",
            "Détails": "[softorbits.fr](https://www.softorbits.fr)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[Politique de confidentialité de SoftOrbits](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "Élément": "Code source",
            "Détails": "Aucun trouvé"
          }
        ],
        "note": "Le modèle vocal se télécharge à part au premier lancement."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": "**Ces fonctions viennent des pages de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Traitement par lots :** fichiers isolés, glisser-déposer ou dossier avec ses sous-dossiers.",
          "**Formats :** audio MP3, M4A, AAC, FLAC, OGG, OPUS et WAV, vidéo MP4, MOV, MKV, WEBM, AVI, WMV et TS ; ffmpeg est inclus.",
          "**Sortie :** un fichier .txt par enregistrement et un fichier de sous-titres .srt horodaté.",
          "**Locuteurs :** identification sur le PC, automatique ou réglée de 2 à 5 voix, avec des noms modifiables. L’éditeur précise que les prises de parole simultanées demandent une vérification manuelle."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration et limites",
        "content": "**L’éditeur demande un PC Windows ordinaire ; la carte graphique est facultative selon sa FAQ.**",
        "items": [
          "Processeur : Intel i3, AMD Ryzen 5 ou supérieur.",
          "Mémoire : 4 Go de RAM ou plus ; selon la FAQ, environ 8 Go suffisent sur un PC courant.",
          "Stockage : au moins 1 Go d’espace libre.",
          "Non couvert : la dictée au micro en direct et les liens YouTube ou autres liens en ligne (téléchargez d’abord le fichier).",
          "Vitesse et précision : PromptQuorum n’a mesuré ni l’une ni l’autre."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Prix et licence",
        "content": "**Un mode gratuit sert de point de départ ; une licence payante de SoftOrbits supprime la limite quotidienne.**",
        "items": [
          "La [page produit](https://www.softorbits.fr/audio-video-to-text-transcriber/) indique « à partir de $6.99 / mois ».",
          "La [page de commande](https://www.softorbits.net/order.html) affichait $49.99 pour TranscribeIt sans préciser de durée de licence.",
          "La description winget cite des formules à vie, annuelle, mensuelle et entreprise.",
          "Remboursements : les [conditions](https://www.softorbits.net/terms.html) les limitent et demandent d’essayer d’abord la version d’évaluation.",
          "L’application est à code fermé et chaque licence vaut pour un ordinateur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ces prix sont les montants en dollars américains annoncés par l’éditeur le 1 janvier 2027 et peuvent changer. Vérifiez la formule et la durée au moment du paiement. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": "**SoftOrbits indique dans sa [politique de confidentialité](https://www.softorbits.net/privacy-policy.html) que la reconnaissance vocale fonctionne hors ligne sur votre ordinateur.** Le même document cite d’autres usages du réseau : l’activation d’une licence envoie la clé, l’adresse e-mail saisie, la version de l’application et un identifiant matériel ; l’application peut rechercher une nouvelle version et les offres en cours ; les rapports d’erreur ne partent que si vous les confirmez. La demande d’une clé d’essai conserve votre adresse e-mail.",
        "callouts": [
          {
            "type": "note",
            "text": "Ces informations viennent des pages de l’éditeur, pas d’une observation du trafic réseau."
          }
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
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Open source, plusieurs formats d’export"
          },
          {
            "Application": "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcrit aussi depuis le micro"
          },
          {
            "Application": "[Whispy](/fr/power-local-llm/whispy-review)",
            "Plateformes": "Windows, macOS, Web",
            "Prix / licence": "Base gratuite, Pro payant",
            "Différence principale": "Lots et détection des locuteurs réservés à Pro"
          },
          {
            "Application": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Éditeur de sous-titres avec plusieurs moteurs"
          }
        ],
        "note": "Informations tirées de l’annuaire PromptQuorum. Aucune de ces applications n’a été testée face à TranscribeIt."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TranscribeIt fonctionne-t-il sans internet ?",
            "a": "Après le téléchargement du modèle, oui, selon l’éditeur. L’activation de la licence et la recherche de mises à jour passent toujours par le réseau."
          },
          {
            "q": "Peut-il créer des sous-titres pour une vidéo ?",
            "a": "Il enregistre un fichier .srt horodaté. C’est un outil de transcription : il ne traduit pas la vidéo et ne la double pas."
          },
          {
            "q": "Faut-il un compte ?",
            "a": "L’éditeur indique qu’aucune inscription n’est requise pour commencer."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Selon la FAQ de l’éditeur, le modèle tourne sur un processeur ordinaire et le GPU est facultatif."
          },
          {
            "q": "Puis-je transcrire des entretiens confidentiels ?",
            "a": "La reconnaissance est décrite comme locale, ce qui évite un envoi en ligne. Il vous faut tout de même le droit d’enregistrer et de transcrire les personnes concernées ; ceci n’est pas un conseil juridique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TranscribeIt convient à un utilisateur Windows qui a un dossier d’entretiens ou de cours et veut des fichiers texte et SRT sans envoyer l’audio à un service. Les pages de l’éditeur divergent sur les conditions d’essai, les prix et la liste des langues : essayez d’abord votre propre enregistrement en mode gratuit. Choisissez Vibe si vous préférez un outil gratuit et open source."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit TranscribeIt](https://www.softorbits.fr/audio-video-to-text-transcriber/) et [article de SoftOrbits sur les logiciels de transcription](https://www.softorbits.net/how-to/best-audio-transcription-software.html), lus le 1 janvier 2027.",
          "[Politique de confidentialité](https://www.softorbits.net/privacy-policy.html) et [conditions avec contrat de licence](https://www.softorbits.net/terms.html), lus le 1 janvier 2027.",
          "[Page de commande](https://www.softorbits.net/order.html) et [page À propos](https://www.softorbits.net/about.html), lues le 1 janvier 2027.",
          "[Soumission winget de la version 1.3.0](https://github.com/microsoft/winget-pkgs/pull/517048) par SoftOrbits."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Meilleures applications de transcription hors ligne pour Windows](/fr/power-local-llm/best-offline-speech-to-text-apps-for-windows) : choix pour les fichiers et les sous-titres en direct.",
          "[Meilleures applications de transcription hors ligne](/fr/power-local-llm/best-offline-speech-to-text-apps) : la liste pour tous les appareils.",
          "[Avis Vibe](/fr/power-local-llm/vibe-transcribe-review) : transcription de fichiers gratuite et open source.",
          "[Avis Buzz](/fr/power-local-llm/buzz-captions-review) : transcriptions et export de sous-titres.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "title": "TranscribeItレビュー：Parakeet V3でWindows PC上の一括文字起こし",
    "seoTitle": "TranscribeItレビュー：PCで一括文字起こし",
    "intro": "TranscribeItは、録音済みの音声や動画をテキストと字幕ファイルに変換するSoftOrbitsのWindows用ソフトです。フォルダ単位でまとめて処理することもできます。開発元によると、音声認識はお使いのPC上で実行されます。開発元の[winget申請](https://github.com/microsoft/winget-pkgs/pull/517048)によれば現行版はバージョン1.3.0で、インストーラーファイルの日付は2026年12月15日です。PromptQuorumは2027年1月1日に開発元のページを読みましたが、アプリのインストールや実行はしていません。",
    "metaDescription": "TranscribeItレビュー：Parakeet V3を使い、Windows PC上で音声と動画をTXTとSRTに一括文字起こし。無料の上限、価格、動作環境、プライバシーを解説。",
    "twitterDescription": "TranscribeItは録音フォルダをWindows PC上でTXTとSRTに変換し、話者ラベルも付けます。1日数ファイルは無料。",
    "audience": "インタビュー、講義、会議の録音を、音声をアップロードせずに文字起こししたいWindowsユーザー向け。",
    "readTime": "約5分",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "TranscribeIt レビュー",
    "targetKeywords": [
      "transcribeit レビュー",
      "transcribeit",
      "softorbits transcribeit",
      "文字起こし オフライン windows",
      "一括文字起こし windows",
      "動画 文字起こし オフライン"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**TranscribeItはWindows PCで音声・動画ファイルを一括で文字起こしし、テキストとSRT字幕ファイルを保存します。** **録音がたまっている人向けで、リアルタイムの音声入力には対応しません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "TranscribeItは録音をアップロードしますか？",
        "answer": "SoftOrbitsによると、しません。モデルを一度ダウンロードした後、音声認識はPC上で実行されます。ただしライセンス認証と更新確認のため、アプリは開発元と通信します。",
        "bullets": [
          "ファイル単位でもフォルダごとでもキューに追加できます。",
          "出力は.txtと時刻付きの.srtファイル。",
          "話者を識別し、名前を編集できます。",
          "無料モードは1日3ファイルまで。"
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
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "TranscribeItとは",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "開発元が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "動作環境と制限",
        "anchor": "requirements"
      },
      {
        "label": "価格とライセンス",
        "anchor": "price"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "TranscribeItは、コンピューター上で動く音声モデルを使って録音された音声をテキストファイルに変換する、ソースコード非公開のWindowsアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音をウィンドウにドロップしてキューを開始すると、1件ごとにテキストファイルができます。"
          }
        ],
        "items": [
          "更新状況：バージョン1.3.0、インストーラーの日付は2026年12月15日のため、開発停止の警告は該当しません。",
          "モデル：Parakeet V3、約400 MB。開発元によると初回起動時にダウンロードします。",
          "言語：開発元によると文字起こしは25言語。",
          "開発元：SoftOrbits Co Ltd。[会社概要ページ](https://www.softorbits.net/about.html)にはタイのオフィスと米国の住所が記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューはSoftOrbitsの製品、記事、プライバシー、利用規約、注文、会社概要の各ページとwinget申請に基づきます。PromptQuorumはTranscribeItを実行しておらず、精度も測定していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**まず4点を確認してください：無料の上限、使う言語、Windowsのバージョン、ダウンロードする版の番号です。**",
        "items": [
          "無料利用：開発元の[記事](https://www.softorbits.net/how-to/best-audio-transcription-software.html)とwingetの説明は1日3ファイルとしていますが、[使用許諾契約](https://www.softorbits.net/terms.html)は20日間の評価期間と記しています。継続して使うならライセンス購入を見込んでください。",
          "言語：製品ページのFAQは25言語の中に日本語を挙げていますが、開発元の[記事](https://www.softorbits.net/how-to/best-audio-transcription-software.html)にある25言語の一覧に日本語は含まれていません。支払う前に短い日本語ファイルで試してください。",
          "Windows：製品ページの動作環境はWindows 7まで対象としていますが、同じページのFAQではWindows 10と11の64ビット版でテストしたとしています。",
          "バージョン：確認時点の[製品ページ](https://ja.softorbits.net/audio-video-to-text-transcriber/)は2026年9月28日付の1.0のままでしたが、winget申請は1.3.0としています。",
          "代替：[Vibe](/ja/power-local-llm/vibe-transcribe-review)は無料のオープンソースで、同じくPC上で文字起こしします。"
        ],
        "note": "2027年1月1日に確認。"
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "TranscribeItとは",
        "content": [
          "**TranscribeItは、手元の録音を文字起こしするデスクトップアプリです。ファイルをキューに入れると、各ファイルの隣か共通のフォルダに文章が書き出されます。** 内蔵プレーヤーとテキストエディターで、行をクリックすればその時点に移動して修正できます。",
          "SoftOrbitsは2006年からWindowsソフトを開発していると述べています。アプリはAudio & Video to Text Transcriberという名称でも掲載されています。リアルタイムの音声入力は同社の別製品です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**TranscribeItはWindowsにインストールして使います。開発元のサイト、Microsoft Store、wingetから入手できます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "内容": "[開発元のダウンロードページ](https://ja.softorbits.net/audio-video-to-text-transcriber/)：Windows用セットアップ。Microsoft Storeへのリンクもあります"
          },
          {
            "項目": "winget",
            "内容": "パッケージSoftOrbits.TranscribeIt、バージョン1.3.0（[申請](https://github.com/microsoft/winget-pkgs/pull/517048)）"
          },
          {
            "項目": "公式サイト",
            "内容": "[ja.softorbits.net](https://ja.softorbits.net)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[SoftOrbitsのプライバシーポリシー](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "項目": "ソースコード",
            "内容": "見つかりませんでした"
          }
        ],
        "note": "音声モデルは初回起動時に別途ダウンロードします。"
      },
      "features": {
        "id": "key-features",
        "title": "開発元が説明する機能",
        "content": "**以下の機能は開発元のページに基づくもので、当サイトでは検証していません。**",
        "items": [
          "**一括処理：**単独ファイル、ドラッグ＆ドロップ、またはサブフォルダを含むフォルダ。",
          "**対応形式：**音声はMP3、M4A、AAC、FLAC、OGG、OPUS、WAV、動画はMP4、MOV、MKV、WEBM、AVI、WMV、TS。ffmpegを同梱しています。",
          "**出力：**録音ごとに.txtファイルと時刻付きの.srt字幕ファイル。",
          "**話者：**PC上で識別し、自動または2〜5人に指定でき、名前も変更できます。開発元は、発言が重なる箇所は手作業で確認する必要があるとしています。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作環境と制限",
        "content": "**開発元が求めるのは一般的なWindows PCで、FAQによるとグラフィックカードは任意です。**",
        "items": [
          "プロセッサー：Intel i3、AMD Ryzen 5以上。",
          "メモリー：4 GB以上。FAQでは一般的なPCで約8 GBあれば十分としています。",
          "ストレージ：空き容量1 GB以上。",
          "対象外：マイクからのリアルタイム入力、YouTubeなどのオンラインリンク（先にファイルを保存してください）。",
          "速度と精度：PromptQuorumはどちらも測定していません。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "価格とライセンス",
        "content": "**まず無料モードがあり、SoftOrbitsの有料ライセンスで1日の上限がなくなります。**",
        "items": [
          "[製品ページ](https://ja.softorbits.net/audio-video-to-text-transcriber/)は「月額$6.99から」と表示しています。",
          "[注文ページ](https://www.softorbits.net/order.html)ではTranscribeItが$49.99で、ライセンス期間の記載はありませんでした。",
          "wingetの説明には、永久、1年、月額、法人向けのプランが挙げられています。",
          "返金：[利用規約](https://www.softorbits.net/terms.html)で制限されており、先に試用版を確認するよう求めています。",
          "ソースコードは非公開で、ライセンスは1本につきコンピューター1台です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "価格は2027年1月1日時点の開発元の米ドル表示で、変更される可能性があります。購入手続きでプランと期間を確認してください。法的助言ではありません。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": "**SoftOrbitsは[プライバシーポリシー](https://www.softorbits.net/privacy-policy.html)で、音声認識はお使いのコンピューター上でオフラインで実行されると述べています。** 同じ文書はそのほかの通信も挙げています。有料ライセンスの認証ではキー、入力したメールアドレス、アプリのバージョン、ハードウェア識別子が送信されます。アプリは新しいバージョンや現在の特典を確認することがあります。エラー報告は確認した場合にのみ送られます。試用キーを申し込むとメールアドレスが保存されます。",
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元のページを読んだ内容で、通信を監視した結果ではありません。"
          }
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
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "オープンソースで複数の書き出し形式"
          },
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "マイクからの文字起こしにも対応"
          },
          {
            "アプリ": "[Whispy](/ja/power-local-llm/whispy-review)",
            "対応OS": "Windows, macOS, Web",
            "価格／ライセンス": "基本無料、Proは有料",
            "主な違い": "一括処理と話者検出はPro"
          },
          {
            "アプリ": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "エンジンを選べる字幕エディター"
          }
        ],
        "note": "PromptQuorumのディレクトリ情報に基づきます。TranscribeItとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "インターネットなしで使えますか？",
            "a": "開発元によると、モデルのダウンロード後は使えます。ライセンス認証と更新確認には引き続き通信が必要です。"
          },
          {
            "q": "動画の字幕を作れますか？",
            "a": "時刻付きの.srtファイルを保存します。文字起こしツールなので、翻訳や吹き替えはしません。"
          },
          {
            "q": "アカウントは必要ですか？",
            "a": "開発元によると、使い始めるのに登録は不要です。"
          },
          {
            "q": "グラフィックカードは必要ですか？",
            "a": "開発元のFAQによると、モデルは通常のプロセッサーで動作し、GPUは任意です。"
          },
          {
            "q": "機密性の高いインタビューにも使えますか？",
            "a": "認識はローカル処理と説明されており、アップロードを避けられます。ただし録音と文字起こしには相手に対する適切な権利が必要です。法的助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "TranscribeItは、インタビューや講義の録音がフォルダにたまっていて、音声をサービスに送らずにテキストとSRTを得たいWindowsユーザーに向いています。試用条件、価格表示、言語一覧は開発元のページ間で異なるため、まず無料モードで自分の録音を試してください。無料のオープンソースがよければVibeを選びましょう。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[TranscribeIt製品ページ](https://ja.softorbits.net/audio-video-to-text-transcriber/)と[SoftOrbitsの文字起こしソフト記事](https://www.softorbits.net/how-to/best-audio-transcription-software.html)、2027年1月1日確認。",
          "[プライバシーポリシー](https://www.softorbits.net/privacy-policy.html)と[利用規約・使用許諾契約](https://www.softorbits.net/terms.html)、2027年1月1日確認。",
          "[注文ページ](https://www.softorbits.net/order.html)と[会社概要ページ](https://www.softorbits.net/about.html)、2027年1月1日確認。",
          "SoftOrbitsによる[バージョン1.3.0のwinget申請](https://github.com/microsoft/winget-pkgs/pull/517048)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Windows向けオフライン文字起こしアプリのおすすめ](/ja/power-local-llm/best-offline-speech-to-text-apps-for-windows)：ファイルとライブ字幕向け。",
          "[オフライン文字起こしアプリのおすすめ](/ja/power-local-llm/best-offline-speech-to-text-apps)：全デバイス向けの一覧。",
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review)：無料でオープンソースのファイル文字起こし。",
          "[Buzzレビュー](/ja/power-local-llm/buzz-captions-review)：文字起こしと字幕の書き出し。",
          "[ローカルAIソフトディレクトリ](/ja/directory)：ローカルAIツールの総合一覧。"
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
    "title": "TranscribeIt 评测：用 Parakeet V3 在 Windows 电脑上批量转写",
    "seoTitle": "TranscribeIt 评测：在本机批量转写录音",
    "intro": "TranscribeIt 是 SoftOrbits 推出的 Windows 程序，可把现成的音频和视频录音转成文本和字幕文件，也可以按整个文件夹处理。开发者称语音识别在您自己的电脑上运行。根据开发者的 [winget 提交记录](https://github.com/microsoft/winget-pkgs/pull/517048)，当前版本为 1.3.0，安装文件日期为 2026 年 12 月 15 日。PromptQuorum 于 2027 年 1 月 1 日阅读了开发者页面，未安装或运行该应用。",
    "metaDescription": "TranscribeIt 评测：在 Windows 电脑上用 Parakeet V3 把音频和视频批量转写为 TXT 和 SRT。免费限额、价格、系统要求与隐私说明。",
    "twitterDescription": "TranscribeIt 在 Windows 电脑上把整个文件夹的录音转成 TXT 和 SRT 文件，并标注说话人。每天可免费处理少量文件。",
    "audience": "适合有访谈、课程或会议录音、希望不上传音频即可得到文字稿的 Windows 用户。",
    "readTime": "阅读约 5 分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "TranscribeIt 评测",
    "targetKeywords": [
      "transcribeit 评测",
      "transcribeit",
      "softorbits transcribeit",
      "离线语音转文字 windows",
      "批量转写软件",
      "视频转文字 离线"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**TranscribeIt 在 Windows 电脑上批量转写音频和视频文件，并保存纯文本和 SRT 字幕文件。** **它适合处理一批录音，不支持实时听写。**",
    "quickAnswerTop": {
      "zh": {
        "question": "TranscribeIt 会上传您的录音吗？",
        "answer": "SoftOrbits 称不会：模型下载一次后，语音识别在您的电脑上运行。但应用仍会为许可证激活和检查更新而联系开发者。",
        "bullets": [
          "可将单个文件或整个文件夹加入队列。",
          "输出 .txt 文件和带时间码的 .srt 文件。",
          "识别说话人，名称可编辑。",
          "免费模式每天处理三个文件。"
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
        "label": "安装 TranscribeIt 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 TranscribeIt？",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "开发者描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "系统要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TranscribeIt 是一款闭源 Windows 应用，用运行在电脑上的语音模型把录音中的讲话转成文本文件。"
          },
          {
            "type": "plain-terms",
            "text": "把录音拖进窗口、启动队列，每个录音都会得到一个文本文件。"
          }
        ],
        "items": [
          "维护状况：版本 1.3.0，安装程序日期为 2026 年 12 月 15 日，因此不适用项目停更警告。",
          "模型：Parakeet V3，约 400 MB，开发者称首次运行时下载。",
          "语言：开发者称支持 25 种语言转写。",
          "开发者：SoftOrbits Co Ltd，其[关于页面](https://www.softorbits.net/about.html)列出一处泰国办公室和一个美国地址。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 SoftOrbits 的产品、文章、隐私、条款、订购和关于页面及其 winget 提交记录。PromptQuorum 未运行 TranscribeIt，也未测量其准确率。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 TranscribeIt 之前",
        "content": "**先确认四件事：免费限额、您使用的语言、Windows 版本，以及下载到的版本号。**",
        "items": [
          "免费使用：开发者的[文章](https://www.softorbits.net/how-to/best-audio-transcription-software.html)和 winget 说明称每天三个文件，而[许可协议](https://www.softorbits.net/terms.html)写的是 20 天试用期。如需长期使用，请预期需要购买许可证。",
          "语言：产品页常见问题把日语列在 25 种语言中，但开发者[文章](https://www.softorbits.net/how-to/best-audio-transcription-software.html)中的 25 种语言清单并不包含日语。付费前请用您的语言试一个短文件。",
          "Windows：产品页的系统要求回溯到 Windows 7，而同页常见问题称在 64 位 Windows 10 和 11 上测试过。",
          "版本：我们阅读时[产品页](https://zh.softorbits.net/audio-video-to-text-transcriber/)仍显示 2026 年 9 月 28 日的 1.0；winget 提交记录为 1.3.0。",
          "替代方案：[Vibe](/zh/power-local-llm/vibe-transcribe-review) 免费开源，同样在您的电脑上转写。"
        ],
        "note": "阅读日期：2027 年 1 月 1 日。"
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "什么是 TranscribeIt？",
        "content": [
          "**TranscribeIt 是一款用于转写现有录音的桌面应用：把文件排入队列，文字会写在各原文件旁边或一个公共文件夹中。** 内置播放器和文本编辑器可让您点击某一行跳到对应时间并修改。",
          "SoftOrbits 称自 2006 年起开发 Windows 软件。该应用也以 Audio & Video to Text Transcriber 的名称列出；实时听写是 SoftOrbits 的另一款产品。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**TranscribeIt 是 Windows 安装程序，可从开发者网站、Microsoft Store 或 winget 获取。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "下载",
            "详情": "[开发者下载页](https://zh.softorbits.net/audio-video-to-text-transcriber/)：Windows 安装文件，页面另链接到 Microsoft Store"
          },
          {
            "项目": "winget",
            "详情": "软件包 SoftOrbits.TranscribeIt，版本 1.3.0（[提交记录](https://github.com/microsoft/winget-pkgs/pull/517048)）"
          },
          {
            "项目": "网站",
            "详情": "[zh.softorbits.net](https://zh.softorbits.net)"
          },
          {
            "项目": "隐私政策",
            "详情": "[SoftOrbits 隐私政策](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "项目": "源代码",
            "详情": "未找到"
          }
        ],
        "note": "语音模型在首次运行时另行下载。"
      },
      "features": {
        "id": "key-features",
        "title": "开发者描述的功能",
        "content": "**以下功能来自开发者页面，本站均未测试。**",
        "items": [
          "**批量队列：**单个文件、拖放，或包含子文件夹的整个文件夹。",
          "**格式：**音频 MP3、M4A、AAC、FLAC、OGG、OPUS、WAV，视频 MP4、MOV、MKV、WEBM、AVI、WMV、TS；内置 ffmpeg。",
          "**输出：**每个录音一个 .txt 文件和一个带时间码的 .srt 字幕文件。",
          "**说话人：**在本机识别，可自动或设定为 2 至 5 人，名称可修改。开发者称多人同时讲话处需要人工检查。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求与限制",
        "content": "**开发者要求的是普通 Windows 电脑；其常见问题称显卡为可选项。**",
        "items": [
          "处理器：Intel i3、AMD Ryzen 5 或更高。",
          "内存：4 GB 或以上；常见问题称普通电脑约 8 GB 即足够。",
          "存储：至少 1 GB 可用空间。",
          "不支持：麦克风实时听写，以及 YouTube 等在线链接（请先下载文件）。",
          "速度与准确率：PromptQuorum 两者均未测量。"
        ]
      },
      "licensing": {
        "id": "price",
        "title": "价格与许可",
        "content": "**先有免费模式；购买 SoftOrbits 的付费许可证可取消每日上限。**",
        "items": [
          "[产品页](https://zh.softorbits.net/audio-video-to-text-transcriber/)标示“每月 $6.99 起”。",
          "[订购页](https://www.softorbits.net/order.html)将 TranscribeIt 标为 $49.99，未注明许可期限。",
          "winget 说明列出终身、一年、按月和商业方案。",
          "退款：[条款](https://www.softorbits.net/terms.html)对退款有限制，并要求购买前先试用评估版。",
          "该应用为闭源软件，每个许可证限一台电脑。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者在 2027 年 1 月 1 日标示的美元价格，可能变动。请在结算时确认方案和期限。本内容不构成法律意见。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": "**SoftOrbits 在[隐私政策](https://www.softorbits.net/privacy-policy.html)中称语音识别在您的电脑上离线运行。** 同一政策还列出其他联网行为：激活付费许可证会发送密钥、您填写的电子邮箱、应用版本和硬件标识符；应用可能检查新版本和当前优惠；错误报告仅在您确认后发送。申请试用密钥会保存您的电子邮箱。",
        "callouts": [
          {
            "type": "note",
            "text": "以上来自阅读开发者页面，并非监测网络流量所得。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "开源，可导出多种格式"
          },
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "还支持从麦克风转写"
          },
          {
            "应用": "[Whispy](/zh/power-local-llm/whispy-review)",
            "平台": "Windows, macOS, Web",
            "价格／许可": "基础免费，Pro 付费",
            "主要区别": "批量处理和说话人检测属于 Pro"
          },
          {
            "应用": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／MIT",
            "主要区别": "可选多种引擎的字幕编辑器"
          }
        ],
        "note": "信息来自 PromptQuorum 目录记录。这些应用均未与 TranscribeIt 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TranscribeIt 断网能用吗？",
            "a": "开发者称模型下载后可以。许可证激活和检查更新仍需联网。"
          },
          {
            "q": "能给视频做字幕吗？",
            "a": "它会保存带时间码的 .srt 文件。它是转写工具，不翻译也不配音。"
          },
          {
            "q": "需要账户吗？",
            "a": "开发者称开始使用无需注册。"
          },
          {
            "q": "需要显卡吗？",
            "a": "开发者常见问题称模型可在普通处理器上运行，GPU 为可选项。"
          },
          {
            "q": "可以用来转写保密访谈吗？",
            "a": "识别过程被描述为本地完成，可避免上传。但您仍须拥有录音和转写相关人员讲话的权利；本内容不构成法律意见。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果您在 Windows 上有一文件夹的访谈或课程录音，想得到文本和 SRT 文件又不把音频发给在线服务，TranscribeIt 很合适。开发者各页面在试用条款、价格和语言清单上并不一致，请先用免费模式试自己的录音。想要免费开源工具可选 Vibe。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[TranscribeIt 产品页](https://zh.softorbits.net/audio-video-to-text-transcriber/)和 [SoftOrbits 转写软件文章](https://www.softorbits.net/how-to/best-audio-transcription-software.html)，2027 年 1 月 1 日阅读。",
          "[隐私政策](https://www.softorbits.net/privacy-policy.html)和[条款及许可协议](https://www.softorbits.net/terms.html)，2027 年 1 月 1 日阅读。",
          "[订购页](https://www.softorbits.net/order.html)和[关于页面](https://www.softorbits.net/about.html)，2027 年 1 月 1 日阅读。",
          "SoftOrbits 的 [1.3.0 版 winget 提交记录](https://github.com/microsoft/winget-pkgs/pull/517048)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Windows 最佳离线语音转文字应用](/zh/power-local-llm/best-offline-speech-to-text-apps-for-windows)：适用于文件和实时字幕的推荐。",
          "[最佳离线语音转文字应用](/zh/power-local-llm/best-offline-speech-to-text-apps)：涵盖所有设备的清单。",
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review)：免费开源的文件转写。",
          "[Buzz 评测](/zh/power-local-llm/buzz-captions-review)：文字稿与字幕导出。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整目录。"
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
    "title": "Reseña de TranscribeIt: transcripciones por lotes en tu PC con Windows con Parakeet V3",
    "seoTitle": "Reseña de TranscribeIt: transcribe por lotes en tu PC",
    "intro": "TranscribeIt es un programa de SoftOrbits para Windows que convierte grabaciones de audio y vídeo en archivos de texto y subtítulos, carpeta a carpeta si quieres. Según el desarrollador, el reconocimiento se ejecuta en tu propio PC. La versión 1.3.0, cuyo instalador tiene fecha del 15 de diciembre de 2026, es la actual según el [envío a winget](https://github.com/microsoft/winget-pkgs/pull/517048) del propio desarrollador. PromptQuorum leyó sus páginas el 1 de enero de 2027 y no ha instalado ni ejecutado la aplicación.",
    "metaDescription": "Reseña de TranscribeIt: transcripción por lotes en Windows a TXT y SRT en tu PC con Parakeet V3. Límite gratuito, precios, requisitos y privacidad.",
    "twitterDescription": "TranscribeIt convierte carpetas de grabaciones en archivos TXT y SRT en un PC con Windows, con etiquetas de hablantes. Unos pocos archivos gratis al día.",
    "audience": "Usuarios de Windows con entrevistas, clases o reuniones grabadas que quieren la transcripción sin subir el audio.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña TranscribeIt",
    "targetKeywords": [
      "transcribeit reseña",
      "transcribeit",
      "softorbits transcribeit",
      "audio a texto sin internet windows",
      "transcripción por lotes windows",
      "video a texto windows offline"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**TranscribeIt transcribe por lotes archivos de audio y vídeo en un PC con Windows y guarda texto y subtítulos SRT.** **Sirve para un montón de grabaciones; no hace dictado en directo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿TranscribeIt sube tus grabaciones?",
        "answer": "No, según SoftOrbits: el reconocimiento de voz se ejecuta en tu PC tras descargar el modelo una vez. La aplicación sí contacta con el desarrollador para activar la licencia y buscar actualizaciones.",
        "bullets": [
          "Añade archivos sueltos o carpetas enteras a la cola.",
          "Salida en archivos .txt y .srt con marcas de tiempo.",
          "Identificación de hablantes con nombres editables.",
          "El modo gratuito procesa tres archivos al día."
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
        "label": "Antes de instalar TranscribeIt",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es TranscribeIt?",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describe el desarrollador",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TranscribeIt es una aplicación de código cerrado para Windows que convierte voz grabada en archivos de texto con un modelo de voz que se ejecuta en el ordenador."
          },
          {
            "type": "plain-terms",
            "text": "Arrastras las grabaciones a la ventana, inicias la cola y obtienes un archivo de texto por cada una."
          }
        ],
        "items": [
          "Mantenimiento: versión 1.3.0 con instalador del 15 de diciembre de 2026, así que no corresponde el aviso de proyecto abandonado.",
          "Modelo: Parakeet V3, unos 400 MB, que según el desarrollador se descarga en el primer arranque.",
          "Idiomas: 25 para transcripción, según el desarrollador.",
          "Desarrollador: SoftOrbits Co Ltd, que en su [página de empresa](https://www.softorbits.net/about.html) indica una oficina en Tailandia y una dirección en Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas de producto, artículo, privacidad, condiciones, pedido y empresa de SoftOrbits y en su envío a winget. PromptQuorum no ha ejecutado TranscribeIt ni medido su precisión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar TranscribeIt",
        "content": "**Comprueba antes cuatro cosas: el límite gratuito, tu idioma, tu versión de Windows y el número de versión que descargas.**",
        "items": [
          "Uso gratuito: el [artículo](https://www.softorbits.net/how-to/best-audio-transcription-software.html) del desarrollador y la descripción de winget indican tres archivos al día, mientras que el [contrato de licencia](https://www.softorbits.net/terms.html) habla de una evaluación de 20 días. Cuenta con comprar una licencia si lo necesitas a menudo.",
          "Idiomas: las preguntas frecuentes de la página del producto incluyen el japonés entre los 25, pero la lista de 25 del [artículo](https://www.softorbits.net/how-to/best-audio-transcription-software.html) del desarrollador no lo contiene. Prueba un archivo corto en tu idioma antes de pagar.",
          "Windows: los requisitos de la página del producto llegan hasta Windows 7, mientras que sus preguntas frecuentes dicen que se ha probado en Windows 10 y 11 de 64 bits.",
          "Versión: la [página del producto](https://www.softorbits.es/audio-video-to-text-transcriber/) aún mostraba la 1.0, fechada el 28 de septiembre de 2026, cuando la leímos; el envío a winget indica la 1.3.0.",
          "Alternativa: [Vibe](/es/power-local-llm/vibe-transcribe-review) es gratuito, de código abierto y también transcribe en tu ordenador."
        ],
        "note": "Leído el 1 de enero de 2027."
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "¿Qué es TranscribeIt?",
        "content": [
          "**TranscribeIt es una aplicación de escritorio para transcribir grabaciones que ya tienes: pones los archivos en cola y escribe el texto junto a cada original o en una carpeta común.** Un reproductor integrado con editor de texto permite pulsar una línea para saltar a ese momento y corregirla.",
          "SoftOrbits dice que crea software para Windows desde 2006. La aplicación también figura como Audio & Video to Text Transcriber; el dictado en directo es otro producto de SoftOrbits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**TranscribeIt se instala en Windows, desde la web del desarrollador, Microsoft Store o winget.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Descarga",
            "Detalles": "[Página de descarga del desarrollador](https://www.softorbits.es/audio-video-to-text-transcriber/): instalador para Windows, con enlace a Microsoft Store"
          },
          {
            "Elemento": "winget",
            "Detalles": "Paquete SoftOrbits.TranscribeIt, versión 1.3.0 ([envío](https://github.com/microsoft/winget-pkgs/pull/517048))"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[softorbits.es](https://www.softorbits.es)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[Política de privacidad de SoftOrbits](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "No se ha encontrado"
          }
        ],
        "note": "El modelo de voz se descarga aparte en el primer arranque."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describe el desarrollador",
        "content": "**Estas funciones proceden de las páginas del desarrollador; aquí no se ha probado ninguna.**",
        "items": [
          "**Cola por lotes:** archivos sueltos, arrastrar y soltar o una carpeta con sus subcarpetas.",
          "**Formatos:** audio MP3, M4A, AAC, FLAC, OGG, OPUS y WAV, y vídeo MP4, MOV, MKV, WEBM, AVI, WMV y TS; incluye ffmpeg.",
          "**Salida:** un archivo .txt por grabación y un archivo de subtítulos .srt con marcas de tiempo.",
          "**Hablantes:** identificación en el PC, automática o fijada entre 2 y 5 voces, con nombres editables. El desarrollador señala que las voces superpuestas requieren revisión manual."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": "**El desarrollador pide un PC normal con Windows; según sus preguntas frecuentes, la tarjeta gráfica es opcional.**",
        "items": [
          "Procesador: Intel i3, AMD Ryzen 5 o superior.",
          "Memoria: 4 GB de RAM o más; las preguntas frecuentes dicen que unos 8 GB bastan en un PC habitual.",
          "Almacenamiento: al menos 1 GB libre.",
          "No cubre: dictado en directo con micrófono ni enlaces de YouTube u otros en línea (descarga antes el archivo).",
          "Velocidad y precisión: PromptQuorum no ha medido ninguna."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Precio y licencia",
        "content": "**Primero hay un modo gratuito; una licencia de pago de SoftOrbits elimina el límite diario.**",
        "items": [
          "La [página del producto](https://www.softorbits.es/audio-video-to-text-transcriber/) dice «desde $6.99 / mes».",
          "La [página de pedido](https://www.softorbits.net/order.html) mostraba $49.99 para TranscribeIt sin indicar la duración de la licencia.",
          "La descripción de winget menciona planes de por vida, de un año, mensual y para empresas.",
          "Reembolsos: las [condiciones](https://www.softorbits.net/terms.html) los limitan y piden probar antes la versión de evaluación.",
          "La aplicación es de código cerrado y cada licencia vale para un ordenador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son las cifras en dólares estadounidenses publicadas por el desarrollador el 1 de enero de 2027 y pueden cambiar. Confirma el plan y el periodo al pagar. Esto no es asesoramiento jurídico."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": "**SoftOrbits afirma en su [política de privacidad](https://www.softorbits.net/privacy-policy.html) que el reconocimiento de voz funciona sin conexión en tu ordenador.** La misma política menciona otros usos de la red: al activar una licencia de pago se envían la clave, el correo que introdujiste, la versión de la aplicación y un identificador de hardware; la aplicación puede comprobar si hay una versión nueva y ofertas; los informes de error solo se envían si los confirmas. Al pedir una clave de prueba se guarda tu correo.",
        "callouts": [
          {
            "type": "note",
            "text": "Esto procede de leer las páginas del desarrollador, no de vigilar el tráfico de red."
          }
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
            "Aplicación": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Código abierto, varios formatos de exportación"
          },
          {
            "Aplicación": "[Buzz](/es/power-local-llm/buzz-captions-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "También transcribe desde el micrófono"
          },
          {
            "Aplicación": "[Whispy](/es/power-local-llm/whispy-review)",
            "Plataformas": "Windows, macOS, Web",
            "Precio / licencia": "Base gratis, Pro de pago",
            "Diferencia principal": "Lotes y detección de hablantes en Pro"
          },
          {
            "Aplicación": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Editor de subtítulos con varios motores"
          }
        ],
        "note": "Datos del directorio de PromptQuorum. Ninguna de estas aplicaciones se ha probado frente a TranscribeIt."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿TranscribeIt funciona sin internet?",
            "a": "Tras descargar el modelo, sí, según el desarrollador. La activación de la licencia y la búsqueda de actualizaciones siguen usando la red."
          },
          {
            "q": "¿Puede crear subtítulos para un vídeo?",
            "a": "Guarda un archivo .srt con marcas de tiempo. Es una herramienta de transcripción: no traduce ni dobla el vídeo."
          },
          {
            "q": "¿Necesito una cuenta?",
            "a": "El desarrollador dice que no hace falta registrarse para empezar."
          },
          {
            "q": "¿Necesito tarjeta gráfica?",
            "a": "Según las preguntas frecuentes del desarrollador, el modelo funciona en un procesador normal y la GPU es opcional."
          },
          {
            "q": "¿Puedo transcribir entrevistas confidenciales?",
            "a": "El reconocimiento se describe como local, lo que evita una subida. Aun así necesitas derecho a grabar y transcribir a esas personas; esto no es asesoramiento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "TranscribeIt encaja con un usuario de Windows que tiene una carpeta de entrevistas o clases y quiere texto y SRT sin enviar el audio a un servicio. Las páginas del desarrollador no coinciden en las condiciones de prueba, los precios ni la lista de idiomas, así que prueba antes tu propia grabación en modo gratuito. Elige Vibe si prefieres una herramienta gratuita y de código abierto."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto TranscribeIt](https://www.softorbits.es/audio-video-to-text-transcriber/) y [artículo de SoftOrbits sobre programas de transcripción](https://www.softorbits.net/how-to/best-audio-transcription-software.html), leídos el 1 de enero de 2027.",
          "[Política de privacidad](https://www.softorbits.net/privacy-policy.html) y [condiciones y contrato de licencia](https://www.softorbits.net/terms.html), leídos el 1 de enero de 2027.",
          "[Página de pedido](https://www.softorbits.net/order.html) y [página de empresa](https://www.softorbits.net/about.html), leídas el 1 de enero de 2027.",
          "[Envío a winget de la versión 1.3.0](https://github.com/microsoft/winget-pkgs/pull/517048) por SoftOrbits."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mejores apps de voz a texto sin conexión para Windows](/es/power-local-llm/best-offline-speech-to-text-apps-for-windows): selección para archivos y subtítulos en directo.",
          "[Mejores apps de voz a texto sin conexión](/es/power-local-llm/best-offline-speech-to-text-apps): la lista para todos los dispositivos.",
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review): transcripción de archivos gratuita y de código abierto.",
          "[Reseña de Buzz](/es/power-local-llm/buzz-captions-review): transcripciones y exportación de subtítulos.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "Análise do TranscribeIt: transcrições em lote no seu PC com Windows usando Parakeet V3",
    "seoTitle": "Análise do TranscribeIt: transcrição em lote no PC",
    "intro": "O TranscribeIt é um programa da SoftOrbits para Windows que transforma gravações de áudio e vídeo em arquivos de texto e legendas, pasta por pasta se você quiser. Segundo o desenvolvedor, o reconhecimento de fala roda no seu próprio PC. A versão 1.3.0, cujo instalador é datado de 15 de dezembro de 2026, é a atual segundo o [envio ao winget](https://github.com/microsoft/winget-pkgs/pull/517048) feito pelo próprio desenvolvedor. A PromptQuorum leu as páginas dele em 1 de janeiro de 2027 e não instalou nem executou o aplicativo.",
    "metaDescription": "Análise do TranscribeIt: transcrição em lote no Windows para TXT e SRT no PC com Parakeet V3. Limite grátis, preços, requisitos e privacidade.",
    "twitterDescription": "O TranscribeIt transforma pastas de gravações em arquivos TXT e SRT no PC com Windows, com identificação de falantes. Alguns arquivos grátis por dia.",
    "audience": "Usuários de Windows com entrevistas, aulas ou reuniões gravadas que querem transcrições sem enviar o áudio.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise TranscribeIt",
    "targetKeywords": [
      "transcribeit análise",
      "transcribeit",
      "softorbits transcribeit",
      "transcrever áudio offline windows",
      "transcrição em lote windows",
      "vídeo em texto offline windows"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**O TranscribeIt transcreve em lote arquivos de áudio e vídeo em um PC com Windows e salva texto e legendas SRT.** **Serve para uma pilha de gravações; não faz ditado ao vivo.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O TranscribeIt envia suas gravações?",
        "answer": "Não, segundo a SoftOrbits: o reconhecimento de fala roda no seu PC depois de um único download do modelo. O aplicativo ainda contata o desenvolvedor para ativar a licença e buscar atualizações.",
        "bullets": [
          "Coloque arquivos avulsos ou pastas inteiras na fila.",
          "Saída em arquivos .txt e .srt com marcação de tempo.",
          "Identificação de falantes com nomes editáveis.",
          "O modo grátis processa três arquivos por dia."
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
        "label": "Antes de instalar o TranscribeIt",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o TranscribeIt?",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelo desenvolvedor",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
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
            "text": "O TranscribeIt é um aplicativo de código fechado para Windows que converte fala gravada em arquivos de texto com um modelo de fala executado no computador."
          },
          {
            "type": "plain-terms",
            "text": "Você solta as gravações na janela, inicia a fila e recebe um arquivo de texto para cada uma."
          }
        ],
        "items": [
          "Manutenção: versão 1.3.0 com instalador de 15 de dezembro de 2026, portanto o aviso de projeto parado não se aplica.",
          "Modelo: Parakeet V3, cerca de 400 MB, baixado na primeira execução, segundo o desenvolvedor.",
          "Idiomas: 25 para transcrição, segundo o desenvolvedor.",
          "Desenvolvedor: SoftOrbits Co Ltd, que na [página da empresa](https://www.softorbits.net/about.html) informa um escritório na Tailândia e um endereço nos EUA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas de produto, artigo, privacidade, termos, pedido e empresa da SoftOrbits e no envio ao winget. A PromptQuorum não executou o TranscribeIt nem mediu a precisão."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o TranscribeIt",
        "content": "**Confira primeiro quatro pontos: o limite grátis, o seu idioma, a sua versão do Windows e o número da versão baixada.**",
        "items": [
          "Uso grátis: o [artigo](https://www.softorbits.net/how-to/best-audio-transcription-software.html) do desenvolvedor e a descrição no winget citam três arquivos por dia, enquanto o [contrato de licença](https://www.softorbits.net/terms.html) fala em avaliação de 20 dias. Conte com a compra de uma licença se precisar com frequência.",
          "Idiomas: o FAQ da página do produto inclui o japonês entre os 25, mas a lista de 25 do [artigo](https://www.softorbits.net/how-to/best-audio-transcription-software.html) do desenvolvedor não o traz. Teste um arquivo curto no seu idioma antes de pagar.",
          "Windows: os requisitos da página do produto vão até o Windows 7, mas o FAQ diz que o app foi testado no Windows 10 e 11 de 64 bits.",
          "Versão: a [página do produto](https://pt.softorbits.net/audio-video-to-text-transcriber/) ainda mostrava a 1.0, de 28 de setembro de 2026, quando lemos; o envio ao winget indica a 1.3.0.",
          "Alternativa: o [Vibe](/pt/power-local-llm/vibe-transcribe-review) é grátis, de código aberto e também transcreve no seu computador."
        ],
        "note": "Lido em 1 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "O que é o TranscribeIt?",
        "content": [
          "**O TranscribeIt é um aplicativo de desktop para transcrever gravações que você já tem: você enfileira os arquivos e ele escreve o texto ao lado de cada original ou em uma pasta comum.** Um player integrado com editor de texto permite clicar em uma linha para ir até aquele momento e corrigi-la.",
          "A SoftOrbits diz que desenvolve software para Windows desde 2006. O app também aparece como Audio & Video to Text Transcriber; o ditado ao vivo é outro produto da SoftOrbits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O TranscribeIt é instalado no Windows, pelo site do desenvolvedor, pela Microsoft Store ou pelo winget.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Download",
            "Detalhes": "[Página de download do desenvolvedor](https://pt.softorbits.net/audio-video-to-text-transcriber/): instalador para Windows, com link para a Microsoft Store"
          },
          {
            "Item": "winget",
            "Detalhes": "Pacote SoftOrbits.TranscribeIt, versão 1.3.0 ([envio](https://github.com/microsoft/winget-pkgs/pull/517048))"
          },
          {
            "Item": "Site",
            "Detalhes": "[pt.softorbits.net](https://pt.softorbits.net)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[Política de privacidade da SoftOrbits](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "Não encontrado"
          }
        ],
        "note": "O modelo de fala é baixado à parte na primeira execução."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo desenvolvedor",
        "content": "**Estes recursos vêm das páginas do desenvolvedor; nenhum foi testado aqui.**",
        "items": [
          "**Fila em lote:** arquivos avulsos, arrastar e soltar ou uma pasta com as subpastas.",
          "**Formatos:** áudio MP3, M4A, AAC, FLAC, OGG, OPUS e WAV e vídeo MP4, MOV, MKV, WEBM, AVI, WMV e TS; o ffmpeg vem incluído.",
          "**Saída:** um arquivo .txt por gravação e um arquivo de legendas .srt com marcação de tempo.",
          "**Falantes:** identificação no próprio PC, automática ou definida de 2 a 5 vozes, com nomes editáveis. O desenvolvedor avisa que falas sobrepostas exigem conferência manual."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": "**O desenvolvedor pede um PC comum com Windows; segundo o FAQ, a placa de vídeo é opcional.**",
        "items": [
          "Processador: Intel i3, AMD Ryzen 5 ou superior.",
          "Memória: 4 GB de RAM ou mais; o FAQ diz que cerca de 8 GB bastam em um PC típico.",
          "Armazenamento: pelo menos 1 GB livre.",
          "Não cobre: ditado ao vivo pelo microfone nem links do YouTube ou outros online (baixe o arquivo antes).",
          "Velocidade e precisão: a PromptQuorum não mediu nenhuma das duas."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "Preço e licença",
        "content": "**Há primeiro um modo grátis; uma licença paga da SoftOrbits remove o limite diário.**",
        "items": [
          "A [página do produto](https://pt.softorbits.net/audio-video-to-text-transcriber/) diz “a partir de $6.99 / mês”.",
          "A [página de pedido](https://www.softorbits.net/order.html) listava o TranscribeIt por $49.99 sem informar o período da licença.",
          "A descrição no winget cita planos vitalício, anual, mensal e empresarial.",
          "Reembolsos: os [termos](https://www.softorbits.net/terms.html) os limitam e pedem que se teste antes a versão de avaliação.",
          "O app é de código fechado e cada licença vale para um computador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São os valores em dólares americanos publicados pelo desenvolvedor em 1 de janeiro de 2027 e podem mudar. Confirme o plano e o período na hora de pagar. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": "**A SoftOrbits afirma em sua [política de privacidade](https://www.softorbits.net/privacy-policy.html) que o reconhecimento de fala roda offline no seu computador.** A mesma política cita outros usos da rede: ativar uma licença paga envia a chave, o e-mail informado, a versão do app e um identificador de hardware; o app pode verificar se há versão nova e ofertas; relatórios de erro só são enviados se você confirmar. Ao pedir uma chave de teste, seu e-mail fica armazenado.",
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura das páginas do desenvolvedor, não do monitoramento do tráfego de rede."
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
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Código aberto, vários formatos de exportação"
          },
          {
            "App": "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Também transcreve pelo microfone"
          },
          {
            "App": "[Whispy](/pt/power-local-llm/whispy-review)",
            "Plataformas": "Windows, macOS, Web",
            "Preço / licença": "Base grátis, Pro pago",
            "Principal diferença": "Lote e detecção de falantes ficam no Pro"
          },
          {
            "App": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Editor de legendas com vários motores"
          }
        ],
        "note": "Dados do diretório da PromptQuorum. Nenhum desses apps foi testado em comparação com o TranscribeIt."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TranscribeIt funciona sem internet?",
            "a": "Depois de baixar o modelo, sim, segundo o desenvolvedor. A ativação da licença e a busca de atualizações ainda usam a rede."
          },
          {
            "q": "Ele cria legendas para um vídeo?",
            "a": "Salva um arquivo .srt com marcação de tempo. É uma ferramenta de transcrição: não traduz nem dubla o vídeo."
          },
          {
            "q": "Preciso de uma conta?",
            "a": "O desenvolvedor diz que não é preciso cadastro para começar."
          },
          {
            "q": "Preciso de placa de vídeo?",
            "a": "Segundo o FAQ do desenvolvedor, o modelo roda em um processador comum e a GPU é opcional."
          },
          {
            "q": "Posso transcrever entrevistas confidenciais?",
            "a": "O reconhecimento é descrito como local, o que evita o envio. Ainda assim você precisa ter o direito de gravar e transcrever essas pessoas; isto não é aconselhamento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O TranscribeIt combina com quem usa Windows, tem uma pasta de entrevistas ou aulas e quer texto e SRT sem mandar o áudio para um serviço. As páginas do desenvolvedor divergem sobre as condições de teste, os preços e a lista de idiomas, então teste antes sua própria gravação no modo grátis. Escolha o Vibe se preferir uma ferramenta grátis e de código aberto."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto TranscribeIt](https://pt.softorbits.net/audio-video-to-text-transcriber/) e [artigo da SoftOrbits sobre programas de transcrição](https://www.softorbits.net/how-to/best-audio-transcription-software.html), lidos em 1 de janeiro de 2027.",
          "[Política de privacidade](https://www.softorbits.net/privacy-policy.html) e [termos e contrato de licença](https://www.softorbits.net/terms.html), lidos em 1 de janeiro de 2027.",
          "[Página de pedido](https://www.softorbits.net/order.html) e [página da empresa](https://www.softorbits.net/about.html), lidas em 1 de janeiro de 2027.",
          "[Envio ao winget da versão 1.3.0](https://github.com/microsoft/winget-pkgs/pull/517048) pela SoftOrbits."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Melhores apps de fala para texto offline para Windows](/pt/power-local-llm/best-offline-speech-to-text-apps-for-windows): escolhas para arquivos e legendas ao vivo.",
          "[Melhores apps de fala para texto offline](/pt/power-local-llm/best-offline-speech-to-text-apps): a lista para todos os aparelhos.",
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review): transcrição de arquivos grátis e de código aberto.",
          "[Análise do Buzz](/pt/power-local-llm/buzz-captions-review): transcrições e exportação de legendas.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة TranscribeIt: تفريغ على دفعات على حاسوبك بنظام Windows بنموذج Parakeet V3",
    "seoTitle": "مراجعة TranscribeIt: تفريغ على دفعات على حاسوبك",
    "intro": "TranscribeIt برنامج لنظام Windows من SoftOrbits يحوّل التسجيلات الصوتية والمرئية إلى ملفات نصية وملفات ترجمة، ومجلدًا كاملًا دفعة واحدة إن شئت. يقول المطوّر إن التعرّف على الكلام يجري على حاسوبك. الإصدار الحالي 1.3.0 بملف تثبيت مؤرخ في 15 ديسمبر 2026، وفق [طلب الإدراج في winget](https://github.com/microsoft/winget-pkgs/pull/517048) الذي قدّمه المطوّر. قرأت PromptQuorum صفحات المطوّر في 1 يناير 2027 ولم تثبّت التطبيق أو تشغّله.",
    "metaDescription": "مراجعة TranscribeIt: تفريغ على دفعات في Windows إلى TXT وSRT على الحاسوب بنموذج Parakeet V3. الحد المجاني والأسعار والمتطلبات والخصوصية.",
    "twitterDescription": "يحوّل TranscribeIt مجلدات التسجيلات إلى ملفات TXT وSRT على حاسوب Windows مع تمييز المتحدثين. بضعة ملفات مجانًا يوميًا.",
    "audience": "مستخدمو Windows الذين لديهم مقابلات أو محاضرات أو اجتماعات مسجلة ويريدون نصها دون رفع الصوت.",
    "readTime": "5 دقائق قراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة TranscribeIt",
    "targetKeywords": [
      "مراجعة transcribeit",
      "transcribeit",
      "softorbits transcribeit",
      "تحويل الصوت إلى نص بدون إنترنت",
      "تفريغ ملفات على دفعات windows",
      "تحويل الفيديو إلى نص دون اتصال"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**يفرّغ TranscribeIt ملفات الصوت والفيديو على دفعات على حاسوب Windows ويحفظ نصًا عاديًا وملفات ترجمة SRT.** **يناسب من لديه كومة من التسجيلات، ولا يوفّر الإملاء المباشر.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرفع TranscribeIt تسجيلاتك؟",
        "answer": "لا، بحسب SoftOrbits: يجري التعرّف على الكلام على حاسوبك بعد تنزيل النموذج مرة واحدة. ومع ذلك يتصل التطبيق بالمطوّر لتفعيل الترخيص والبحث عن التحديثات.",
        "bullets": [
          "أضف ملفات منفردة أو مجلدات كاملة إلى قائمة الانتظار.",
          "المخرجات ملفات ‎.txt‎ وملفات ‎.srt‎ موقّتة.",
          "تمييز المتحدثين بأسماء قابلة للتعديل.",
          "الوضع المجاني يعالج ثلاثة ملفات يوميًا."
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
        "label": "قبل تثبيت TranscribeIt",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو TranscribeIt؟",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي يصفها المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والحدود",
        "anchor": "requirements"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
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
        "label": "أسئلة شائعة",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TranscribeIt تطبيق مغلق المصدر لنظام Windows يحوّل الكلام المسجل إلى ملفات نصية بنموذج صوتي يعمل على الحاسوب."
          },
          {
            "type": "plain-terms",
            "text": "تسحب التسجيلات إلى النافذة وتبدأ قائمة الانتظار فتحصل على ملف نصي لكل تسجيل."
          }
        ],
        "items": [
          "الصيانة: الإصدار 1.3.0 بمثبّت مؤرخ في 15 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النموذج: Parakeet V3، نحو 400 ميغابايت، ويُنزَّل عند التشغيل الأول بحسب المطوّر.",
          "اللغات: 25 لغة للتفريغ بحسب المطوّر.",
          "المطوّر: SoftOrbits Co Ltd، وتذكر [صفحة التعريف](https://www.softorbits.net/about.html) مكتبًا في تايلاند وعنوانًا في الولايات المتحدة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المنتج والمقال والخصوصية والشروط والطلب والتعريف لدى SoftOrbits وإلى طلب winget. لم تشغّل PromptQuorum تطبيق TranscribeIt ولم تقِس دقته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت TranscribeIt",
        "content": "**تحقّق أولًا من أربعة أمور: الحد المجاني ولغتك وإصدار Windows لديك ورقم الإصدار الذي تنزّله.**",
        "items": [
          "الاستخدام المجاني: يذكر [مقال](https://www.softorbits.net/how-to/best-audio-transcription-software.html) المطوّر ووصف winget ثلاثة ملفات يوميًا، بينما تتحدث [اتفاقية الترخيص](https://www.softorbits.net/terms.html) عن تقييم لمدة 20 يومًا. توقّع شراء ترخيص إن احتجته بانتظام.",
          "اللغات: تذكر الأسئلة الشائعة في صفحة المنتج اليابانية ضمن 25 لغة، لكن قائمة اللغات الخمس والعشرين في [مقال](https://www.softorbits.net/how-to/best-audio-transcription-software.html) المطوّر لا تتضمنها. جرّب ملفًا قصيرًا بلغتك قبل الدفع.",
          "Windows: تمتد متطلبات صفحة المنتج إلى Windows 7، بينما تقول أسئلتها الشائعة إن التطبيق اختُبر على Windows 10 و11 بإصدار 64 بت.",
          "الإصدار: كانت [صفحة المنتج](https://ar.softorbits.net/audio-video-to-text-transcriber/) تعرض 1.0 بتاريخ 28 سبتمبر 2026 عند قراءتنا، ويذكر طلب winget الإصدار 1.3.0.",
          "بديل: [Vibe](/ar/power-local-llm/vibe-transcribe-review) مجاني ومفتوح المصدر ويفرّغ على حاسوبك أيضًا."
        ],
        "note": "قُرئت في 1 يناير 2027."
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "ما هو TranscribeIt؟",
        "content": [
          "**TranscribeIt تطبيق مكتبي لتفريغ تسجيلات موجودة لديك: تضع الملفات في قائمة الانتظار فيكتب الكلام بجانب كل ملف أصلي أو في مجلد مشترك.** ويتيح مشغّل مدمج مع محرر نصوص النقر على سطر للانتقال إلى موضعه وتصحيحه.",
          "تقول SoftOrbits إنها تطوّر برامج Windows منذ 2006. ويظهر التطبيق أيضًا باسم Audio & Video to Text Transcriber، أما الإملاء المباشر فمنتج آخر من SoftOrbits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليه",
        "content": "**يُثبَّت TranscribeIt على Windows من موقع المطوّر أو متجر Microsoft Store أو عبر winget.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التنزيل",
            "التفاصيل": "[صفحة التنزيل لدى المطوّر](https://ar.softorbits.net/audio-video-to-text-transcriber/): ملف تثبيت Windows مع رابط إلى Microsoft Store"
          },
          {
            "البند": "winget",
            "التفاصيل": "الحزمة SoftOrbits.TranscribeIt، الإصدار 1.3.0 ([الطلب](https://github.com/microsoft/winget-pkgs/pull/517048))"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[ar.softorbits.net](https://ar.softorbits.net)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[سياسة خصوصية SoftOrbits](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "لم يُعثر عليها"
          }
        ],
        "note": "يُنزَّل النموذج الصوتي على حدة عند التشغيل الأول."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي يصفها المطوّر",
        "content": "**هذه الميزات من صفحات المطوّر، ولم يُختبر أي منها هنا.**",
        "items": [
          "**المعالجة على دفعات:** ملفات منفردة أو سحب وإفلات أو مجلد بمجلداته الفرعية.",
          "**الصيغ:** الصوت MP3 وM4A وAAC وFLAC وOGG وOPUS وWAV، والفيديو MP4 وMOV وMKV وWEBM وAVI وWMV وTS، مع تضمين ffmpeg.",
          "**المخرجات:** ملف ‎.txt‎ لكل تسجيل وملف ترجمة ‎.srt‎ موقّت.",
          "**المتحدثون:** تمييز يجري على الحاسوب، تلقائيًا أو بتحديد 2 إلى 5 أصوات، بأسماء قابلة للتغيير. ويقول المطوّر إن الكلام المتداخل يحتاج إلى مراجعة يدوية."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والحدود",
        "content": "**يطلب المطوّر حاسوب Windows عاديًا، وبطاقة الرسوميات اختيارية بحسب أسئلته الشائعة.**",
        "items": [
          "المعالج: Intel i3 أو AMD Ryzen 5 أو أعلى.",
          "الذاكرة: 4 غيغابايت أو أكثر، وتقول الأسئلة الشائعة إن نحو 8 غيغابايت تكفي على حاسوب معتاد.",
          "التخزين: 1 غيغابايت متاح على الأقل.",
          "غير مشمول: الإملاء المباشر بالميكروفون وروابط YouTube وغيرها على الإنترنت (نزّل الملف أولًا).",
          "السرعة والدقة: لم تقِس PromptQuorum أيًا منهما."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": "**يبدأ التطبيق بوضع مجاني، ويزيل ترخيص مدفوع من SoftOrbits الحد اليومي.**",
        "items": [
          "تذكر [صفحة المنتج](https://ar.softorbits.net/audio-video-to-text-transcriber/) «ابتداءً من ‎$6.99‎ شهريًا».",
          "تعرض [صفحة الطلب](https://www.softorbits.net/order.html) تطبيق TranscribeIt بسعر ‎$49.99‎ دون ذكر مدة الترخيص.",
          "يذكر وصف winget خططًا مدى الحياة وسنوية وشهرية وللأعمال.",
          "الاسترداد: تقيّده [الشروط](https://www.softorbits.net/terms.html) وتطلب تجربة النسخة التقييمية أولًا.",
          "التطبيق مغلق المصدر، وكل ترخيص لحاسوب واحد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أسعار المطوّر بالدولار الأمريكي في 1 يناير 2027 وقد تتغير. تأكد من الخطة والمدة عند الدفع. هذا ليس استشارة قانونية."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": "**تذكر SoftOrbits في [سياسة الخصوصية](https://www.softorbits.net/privacy-policy.html) أن التعرّف على الكلام يجري دون اتصال على حاسوبك.** وتذكر السياسة نفسها استخدامات أخرى للشبكة: تفعيل ترخيص مدفوع يرسل المفتاح وعنوان البريد الذي أدخلته وإصدار التطبيق ومعرّف العتاد، وقد يبحث التطبيق عن إصدار أحدث وعروض حالية، ولا تُرسل تقارير الأخطاء إلا بعد تأكيدك. وطلب مفتاح تجريبي يحفظ بريدك.",
        "callouts": [
          {
            "type": "note",
            "text": "هذا مستمد من قراءة صفحات المطوّر، لا من مراقبة حركة الشبكة."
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
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مفتوح المصدر ويصدّر بعدة صيغ"
          },
          {
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "يفرّغ من الميكروفون أيضًا"
          },
          {
            "التطبيق": "[Whispy](/ar/power-local-llm/whispy-review)",
            "المنصات": "Windows, macOS, Web",
            "السعر / الترخيص": "أساس مجاني وPro مدفوع",
            "الفرق الأساسي": "الدفعات وتمييز المتحدثين في Pro"
          },
          {
            "التطبيق": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محرر ترجمة بعدة محركات"
          }
        ],
        "note": "المعلومات من دليل PromptQuorum. لم يُختبر أي من هذه التطبيقات مقابل TranscribeIt."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل يعمل TranscribeIt دون إنترنت؟",
            "a": "بعد تنزيل النموذج، نعم بحسب المطوّر. ويظل تفعيل الترخيص والبحث عن التحديثات يستخدمان الشبكة."
          },
          {
            "q": "هل يمكنه إنشاء ترجمة لفيديو؟",
            "a": "يحفظ ملف ‎.srt‎ موقّتًا. وهو أداة تفريغ، فلا يترجم الفيديو ولا يدبلجه."
          },
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "يقول المطوّر إنه لا يلزم التسجيل للبدء."
          },
          {
            "q": "هل أحتاج إلى بطاقة رسوميات؟",
            "a": "بحسب أسئلة المطوّر الشائعة يعمل النموذج على معالج عادي، ووحدة الرسوميات اختيارية."
          },
          {
            "q": "هل أستطيع تفريغ مقابلات سرية به؟",
            "a": "يوصف التعرّف بأنه محلي، ما يغني عن الرفع. لكنك تبقى بحاجة إلى الحق في تسجيل الأشخاص وتفريغ كلامهم، وهذا ليس استشارة قانونية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب TranscribeIt مستخدم Windows الذي لديه مجلد من المقابلات أو المحاضرات ويريد ملفات نصية وSRT دون إرسال الصوت إلى خدمة. تختلف صفحات المطوّر في شروط التجربة وأرقام الأسعار وقائمة اللغات، لذا جرّب تسجيلك في الوضع المجاني أولًا. واختر Vibe إن أردت أداة مجانية مفتوحة المصدر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج TranscribeIt](https://ar.softorbits.net/audio-video-to-text-transcriber/) و[مقال SoftOrbits عن برامج التفريغ](https://www.softorbits.net/how-to/best-audio-transcription-software.html)، قُرئا في 1 يناير 2027.",
          "[سياسة الخصوصية](https://www.softorbits.net/privacy-policy.html) و[الشروط واتفاقية الترخيص](https://www.softorbits.net/terms.html)، قُرئت في 1 يناير 2027.",
          "[صفحة الطلب](https://www.softorbits.net/order.html) و[صفحة التعريف](https://www.softorbits.net/about.html)، قُرئتا في 1 يناير 2027.",
          "[طلب winget للإصدار 1.3.0](https://github.com/microsoft/winget-pkgs/pull/517048) من SoftOrbits."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل تطبيقات تحويل الكلام إلى نص دون اتصال لنظام Windows](/ar/power-local-llm/best-offline-speech-to-text-apps-for-windows): اختيارات للملفات والترجمة المباشرة.",
          "[أفضل تطبيقات تحويل الكلام إلى نص دون اتصال](/ar/power-local-llm/best-offline-speech-to-text-apps): القائمة لكل الأجهزة.",
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review): تفريغ ملفات مجاني ومفتوح المصدر.",
          "[مراجعة Buzz](/ar/power-local-llm/buzz-captions-review): تفريغ وتصدير ملفات الترجمة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "TranscribeIt 리뷰: Parakeet V3로 Windows PC에서 일괄 전사",
    "seoTitle": "TranscribeIt 리뷰: PC에서 녹음 일괄 전사",
    "intro": "TranscribeIt은 녹음된 오디오와 영상을 텍스트 및 자막 파일로 바꾸는 SoftOrbits의 Windows 프로그램으로, 원하면 폴더 단위로 처리할 수 있습니다. 개발사에 따르면 음성 인식은 사용자의 PC에서 실행됩니다. 개발사가 낸 [winget 제출 내역](https://github.com/microsoft/winget-pkgs/pull/517048)에 따르면 현재 버전은 1.3.0이며 설치 파일 날짜는 2026년 12월 15일입니다. PromptQuorum은 2027년 1월 1일에 개발사 페이지를 읽었으며 앱을 설치하거나 실행하지 않았습니다.",
    "metaDescription": "TranscribeIt 리뷰: Parakeet V3로 Windows PC에서 오디오·영상을 TXT와 SRT로 일괄 전사. 무료 한도, 가격, 요구 사양, 개인정보를 정리했습니다.",
    "twitterDescription": "TranscribeIt은 녹음 폴더를 Windows PC에서 TXT와 SRT 파일로 바꾸고 화자를 표시합니다. 하루 몇 개 파일은 무료입니다.",
    "audience": "인터뷰, 강의, 회의 녹음을 오디오 업로드 없이 텍스트로 만들고 싶은 Windows 사용자.",
    "readTime": "5분 분량",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "TranscribeIt 리뷰",
    "targetKeywords": [
      "transcribeit 리뷰",
      "transcribeit",
      "softorbits transcribeit",
      "오프라인 음성 텍스트 변환 windows",
      "녹음 일괄 전사",
      "영상 텍스트 변환 오프라인"
    ],
    "current_models_mentioned": [
      "Parakeet V3"
    ],
    "current_hardware_mentioned": [
      "Windows 10",
      "Windows 11"
    ],
    "leadAnswerBlock": "**TranscribeIt은 Windows PC에서 오디오·영상 파일을 일괄로 전사해 일반 텍스트와 SRT 자막 파일로 저장합니다.** **녹음이 많이 쌓인 사람에게 맞으며 실시간 받아쓰기는 지원하지 않습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "TranscribeIt은 녹음을 업로드합니까?",
        "answer": "SoftOrbits에 따르면 아닙니다. 모델을 한 번 내려받은 뒤 음성 인식은 PC에서 실행됩니다. 다만 라이선스 활성화와 업데이트 확인을 위해 앱은 개발사에 접속합니다.",
        "bullets": [
          "파일 하나씩 또는 폴더 전체를 대기열에 추가합니다.",
          "출력은 .txt 파일과 시간 정보가 있는 .srt 파일입니다.",
          "화자를 식별하며 이름을 편집할 수 있습니다.",
          "무료 모드는 하루 파일 3개를 처리합니다."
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
        "label": "TranscribeIt 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "TranscribeIt이란?",
        "anchor": "what-is-transcribeit"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "개발사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사양과 제한",
        "anchor": "requirements"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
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
        "label": "함께 읽기",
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
            "text": "TranscribeIt은 컴퓨터에서 실행되는 음성 모델로 녹음된 말을 텍스트 파일로 바꾸는 비공개 소스 Windows 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음을 창에 끌어다 놓고 대기열을 시작하면 녹음마다 텍스트 파일이 만들어집니다."
          }
        ],
        "items": [
          "유지보수: 버전 1.3.0이며 설치 파일이 2026년 12월 15일자여서 방치 프로젝트 경고는 해당하지 않습니다.",
          "모델: Parakeet V3, 약 400MB이며 개발사에 따르면 처음 실행할 때 내려받습니다.",
          "언어: 개발사에 따르면 25개 언어를 전사합니다.",
          "개발사: SoftOrbits Co Ltd. [회사 소개 페이지](https://www.softorbits.net/about.html)에 태국 사무실과 미국 주소가 적혀 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 SoftOrbits의 제품, 글, 개인정보, 약관, 주문, 회사 소개 페이지와 winget 제출 내역을 바탕으로 합니다. PromptQuorum은 TranscribeIt을 실행하거나 정확도를 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TranscribeIt 설치 전 확인",
        "content": "**먼저 네 가지를 확인하십시오: 무료 한도, 사용할 언어, Windows 버전, 내려받는 버전 번호입니다.**",
        "items": [
          "무료 사용: 개발사의 [글](https://www.softorbits.net/how-to/best-audio-transcription-software.html)과 winget 설명은 하루 파일 3개라고 하지만 [라이선스 계약](https://www.softorbits.net/terms.html)은 20일 평가 기간을 말합니다. 꾸준히 쓰려면 라이선스 구매를 예상해야 합니다.",
          "언어: 제품 페이지 FAQ는 25개 언어에 일본어를 포함하지만 개발사 [글](https://www.softorbits.net/how-to/best-audio-transcription-software.html)의 25개 언어 목록에는 일본어가 없습니다. 결제 전에 사용할 언어의 짧은 파일로 시험하십시오.",
          "Windows: 제품 페이지의 요구 사양은 Windows 7까지 포함하지만 FAQ는 64비트 Windows 10과 11에서 시험했다고 합니다.",
          "버전: 확인 당시 [제품 페이지](https://ko.softorbits.net/audio-video-to-text-transcriber/)는 2026년 9월 28일자 1.0을 표시했고 winget 제출 내역은 1.3.0입니다.",
          "대안: [Vibe](/ko/power-local-llm/vibe-transcribe-review)는 무료 오픈소스이며 역시 사용자 컴퓨터에서 전사합니다."
        ],
        "note": "2027년 1월 1일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-transcribeit",
        "title": "TranscribeIt이란?",
        "content": [
          "**TranscribeIt은 이미 가진 녹음을 전사하는 데스크톱 앱입니다. 파일을 대기열에 넣으면 각 원본 옆이나 공용 폴더에 텍스트를 씁니다.** 내장 플레이어와 텍스트 편집기에서 줄을 클릭하면 해당 지점으로 이동해 고칠 수 있습니다.",
          "SoftOrbits는 2006년부터 Windows 소프트웨어를 만들었다고 밝힙니다. 앱은 Audio & Video to Text Transcriber라는 이름으로도 올라 있으며, 실시간 받아쓰기는 SoftOrbits의 다른 제품입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**TranscribeIt은 Windows 설치 프로그램으로 개발사 사이트, Microsoft Store 또는 winget에서 받을 수 있습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "내용": "[개발사 다운로드 페이지](https://ko.softorbits.net/audio-video-to-text-transcriber/): Windows 설치 파일, Microsoft Store 링크도 있음"
          },
          {
            "항목": "winget",
            "내용": "패키지 SoftOrbits.TranscribeIt, 버전 1.3.0([제출 내역](https://github.com/microsoft/winget-pkgs/pull/517048))"
          },
          {
            "항목": "웹사이트",
            "내용": "[ko.softorbits.net](https://ko.softorbits.net)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[SoftOrbits 개인정보 처리방침](https://www.softorbits.net/privacy-policy.html)"
          },
          {
            "항목": "소스 코드",
            "내용": "찾지 못함"
          }
        ],
        "note": "음성 모델은 처음 실행할 때 따로 내려받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 설명하는 기능",
        "content": "**아래 기능은 개발사 페이지의 설명이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**일괄 대기열:** 개별 파일, 끌어다 놓기, 하위 폴더를 포함한 폴더.",
          "**형식:** 오디오 MP3, M4A, AAC, FLAC, OGG, OPUS, WAV와 영상 MP4, MOV, MKV, WEBM, AVI, WMV, TS. ffmpeg이 포함됩니다.",
          "**출력:** 녹음마다 .txt 파일과 시간 정보가 있는 .srt 자막 파일.",
          "**화자:** PC에서 식별하며 자동 또는 2~5명으로 설정하고 이름을 바꿀 수 있습니다. 개발사는 말이 겹치는 부분은 직접 확인해야 한다고 밝힙니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사양과 제한",
        "content": "**개발사가 요구하는 것은 일반적인 Windows PC이며 FAQ에 따르면 그래픽카드는 선택 사항입니다.**",
        "items": [
          "프로세서: Intel i3, AMD Ryzen 5 이상.",
          "메모리: 4GB 이상. FAQ는 일반 PC에서 약 8GB면 충분하다고 합니다.",
          "저장 공간: 여유 공간 1GB 이상.",
          "지원하지 않음: 마이크 실시간 받아쓰기, YouTube 등 온라인 링크(파일을 먼저 내려받아야 함).",
          "속도와 정확도: PromptQuorum은 어느 쪽도 측정하지 않았습니다."
        ]
      },
      "licensing": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": "**먼저 무료 모드가 있으며 SoftOrbits의 유료 라이선스를 사면 일일 한도가 없어집니다.**",
        "items": [
          "[제품 페이지](https://ko.softorbits.net/audio-video-to-text-transcriber/)는 “월 $6.99부터”라고 표시합니다.",
          "[주문 페이지](https://www.softorbits.net/order.html)는 TranscribeIt을 $49.99로 올렸으며 라이선스 기간은 적지 않았습니다.",
          "winget 설명에는 평생, 1년, 월간, 기업용 요금제가 적혀 있습니다.",
          "환불: [약관](https://www.softorbits.net/terms.html)이 제한하며 먼저 평가판을 써 보라고 요청합니다.",
          "비공개 소스이며 라이선스 하나당 컴퓨터 한 대에 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 1일 개발사가 표시한 미국 달러 가격이며 바뀔 수 있습니다. 결제 화면에서 요금제와 기간을 확인하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": "**SoftOrbits는 [개인정보 처리방침](https://www.softorbits.net/privacy-policy.html)에서 음성 인식이 사용자 컴퓨터에서 오프라인으로 실행된다고 밝힙니다.** 같은 문서는 다른 네트워크 사용도 적고 있습니다. 유료 라이선스를 활성화하면 키, 입력한 이메일 주소, 앱 버전, 하드웨어 식별자가 전송됩니다. 앱은 새 버전과 현재 혜택을 확인할 수 있습니다. 오류 보고는 사용자가 확인한 경우에만 전송됩니다. 체험 키를 신청하면 이메일 주소가 저장됩니다.",
        "callouts": [
          {
            "type": "note",
            "text": "개발사 페이지를 읽은 내용이며 네트워크 트래픽을 관찰한 결과가 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오픈소스, 여러 내보내기 형식"
          },
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "마이크 입력도 전사"
          },
          {
            "앱": "[Whispy](/ko/power-local-llm/whispy-review)",
            "플랫폼": "Windows, macOS, Web",
            "가격 / 라이선스": "기본 무료, Pro 유료",
            "주요 차이": "일괄 처리와 화자 감지는 Pro"
          },
          {
            "앱": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "엔진을 고를 수 있는 자막 편집기"
          }
        ],
        "note": "PromptQuorum 디렉터리 정보입니다. 이 앱들을 TranscribeIt과 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "TranscribeIt은 인터넷 없이 작동합니까?",
            "a": "개발사에 따르면 모델을 내려받은 뒤에는 작동합니다. 라이선스 활성화와 업데이트 확인은 여전히 네트워크를 사용합니다."
          },
          {
            "q": "영상 자막을 만들 수 있습니까?",
            "a": "시간 정보가 있는 .srt 파일을 저장합니다. 전사 도구이므로 영상을 번역하거나 더빙하지는 않습니다."
          },
          {
            "q": "계정이 필요합니까?",
            "a": "개발사는 시작할 때 가입이 필요 없다고 밝힙니다."
          },
          {
            "q": "그래픽카드가 필요합니까?",
            "a": "개발사 FAQ에 따르면 모델은 일반 프로세서에서 실행되며 GPU는 선택 사항입니다."
          },
          {
            "q": "기밀 인터뷰를 전사해도 됩니까?",
            "a": "인식이 로컬에서 이뤄진다고 설명되어 업로드를 피할 수 있습니다. 그래도 상대를 녹음하고 전사할 권리는 필요하며, 이는 법률 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "TranscribeIt은 인터뷰나 강의 녹음 폴더를 가진 Windows 사용자가 오디오를 외부 서비스에 보내지 않고 텍스트와 SRT 파일을 얻고 싶을 때 적합합니다. 체험 조건, 가격 표시, 언어 목록이 개발사 페이지마다 다르므로 먼저 무료 모드에서 본인 녹음으로 시험하십시오. 무료 오픈소스 도구를 원하면 Vibe를 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[TranscribeIt 제품 페이지](https://ko.softorbits.net/audio-video-to-text-transcriber/)와 [SoftOrbits의 전사 소프트웨어 글](https://www.softorbits.net/how-to/best-audio-transcription-software.html), 2027년 1월 1일 확인.",
          "[개인정보 처리방침](https://www.softorbits.net/privacy-policy.html)과 [약관 및 라이선스 계약](https://www.softorbits.net/terms.html), 2027년 1월 1일 확인.",
          "[주문 페이지](https://www.softorbits.net/order.html)와 [회사 소개 페이지](https://www.softorbits.net/about.html), 2027년 1월 1일 확인.",
          "SoftOrbits의 [버전 1.3.0 winget 제출 내역](https://github.com/microsoft/winget-pkgs/pull/517048)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Windows용 최고의 오프라인 음성 텍스트 변환 앱](/ko/power-local-llm/best-offline-speech-to-text-apps-for-windows): 파일과 실시간 자막용 추천.",
          "[최고의 오프라인 음성 텍스트 변환 앱](/ko/power-local-llm/best-offline-speech-to-text-apps): 모든 기기용 목록.",
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review): 무료 오픈소스 파일 전사.",
          "[Buzz 리뷰](/ko/power-local-llm/buzz-captions-review): 전사와 자막 내보내기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
