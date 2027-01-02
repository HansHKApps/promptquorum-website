// Local Transcriber Review: open-source offline transcription app (KOIYAL, Niigata)
// Slug: local-transcriber-review
// Sources (read 2027-01-01, no hands-on testing): koiyal.com product page and privacy policy, GitHub repo, releases and app/summarizer.py.
// Fact file: docs/name-search-facts/local-transcriber.md
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "nugget": {
      "angle": "a glossary of names and terms is applied across long recordings",
      "fact": "The maker says you can register up to 500 characters of names and technical terms that are passed to the speech model.",
      "sourceUrl": "https://koiyal.com/tools/local-transcriber",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-en.webp",
    "title": "Local Transcriber Review: Free Open Source With a Glossary",
    "seoTitle": "Local Transcriber Review: Free and With a Glossary",
    "intro": "Local Transcriber is a free, open-source transcription and summary app from KOIYAL, a company in Niigata, Japan. The current version is 0.7.3, released on October 26, 2026. This review rests on the [product page](https://koiyal.com/tools/local-transcriber) and the [repository](https://github.com/KOIYAL/local-transcriber); PromptQuorum has not installed or run the app.",
    "metaDescription": "Local Transcriber is a free AGPL app that turns recordings into text and summaries on Windows, Mac or Linux, with a glossary for names and terms.",
    "twitterDescription": "Local Transcriber is a free AGPL app that turns recordings into text and summaries on Windows, Mac or Linux, with a glossary for names and terms.",
    "audience": "People who want a free, open-source transcriber for Japanese or other recordings that stays on the computer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Transcriber Review",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local Transcriber lets you register names and technical terms so the speech model can use them through a long recording.** It is AGPL-3.0 open source, and KOIYAL says nothing you record is sent anywhere.",
    "quickAnswerTop": {
      "en": {
        "question": "Is there a free open-source app that transcribes and summarises on your own computer?",
        "answer": "Local Transcriber does both: faster-whisper for the text and a local model for the summary, according to the project.",
        "bullets": [
          "The speech model is picked by how much RAM the computer has.",
          "The Mac build is not signed, so macOS blocks it at first start.",
          "The Linux build is a test build."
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
        "label": "Before You Install Local Transcriber",
        "anchor": "before-you-install"
      },
      {
        "label": "What Local Transcriber Does",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
      },
      {
        "label": "Privacy and Network Use",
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
            "text": "Local Transcriber is a free AGPL-3.0 desktop app for transcription and summaries on Windows, Apple silicon Macs and Linux."
          },
          {
            "type": "plain-terms",
            "text": "Record or add a file, and the computer writes the text and a summary."
          }
        ],
        "items": [
          "Maker: KOIYAL, Niigata, Japan.",
          "Version 0.7.3, released October 26, 2026.",
          "Free, licensed AGPL-3.0.",
          "Interface in Japanese and English."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 1, 2027. PromptQuorum has not installed, run or tested Local Transcriber."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Local Transcriber",
        "content": "**Know three limits first: long summaries, the unsigned Mac build and the Linux test build.**",
        "items": [
          "With a local language model, the summary code keeps the start and end of a very long transcript and trims the middle to fit its 8,192-token context.",
          "The Mac download is unsigned; you allow it with Open Anyway under Privacy and Security.",
          "The maker says the Linux build’s window has not been tested on real hardware, and summaries are normally hidden there.",
          "Speaker separation is experimental and needs 8 GB of RAM or more."
        ],
        "note": "Read on January 1, 2027; PromptQuorum has not installed or tested Local Transcriber."
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "What Local Transcriber Does",
        "content": [
          "**Transcription uses faster-whisper, and the model size follows your memory:** Tiny below 8 GB, Base up to 16 GB, Small up to 32 GB and Turbo above that.",
          "Summaries use Apple Intelligence on supported Macs; otherwise a local GGUF model chosen by the maker’s [modelshelf](https://github.com/KOIYAL/modelshelf) library."
        ],
        "items": [
          "**Recording:** the microphone in the app; computer sound optionally on Windows and macOS 14.2 or later, off by default.",
          "**Glossary:** up to 500 characters of names and terms.",
          "**Speakers:** labels such as Speaker 1 and Speaker 2, with an extra download of about 46.6 MB.",
          "**Export:** TXT, SRT, VTT and JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Builds are attached to the [GitHub releases](https://github.com/KOIYAL/local-transcriber/releases).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "Portable ZIP, 292.6 MB, Windows 10 or 11 x64"
          },
          {
            "Option": "macOS",
            "How to get it": "DMG, 232 MB, Apple silicon, unsigned"
          },
          {
            "Option": "Linux",
            "How to get it": "Test build, 307.6 MB, Ubuntu 22.04 or later x86_64"
          },
          {
            "Option": "Source",
            "How to get it": "[Repository](https://github.com/KOIYAL/local-transcriber), AGPL-3.0"
          },
          {
            "Option": "Website",
            "How to get it": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "Speech and language models are downloaded separately on first use."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**The app is free, with no paid tier on the product page.**"
        ],
        "items": [
          "The source code is published under AGPL-3.0.",
          "Changing and offering the software to others carries the AGPL’s source-sharing duty.",
          "Your own computer supplies the processing."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**KOIYAL says audio, transcripts and summaries are not sent anywhere.**"
        ],
        "items": [
          "The network is used to download models.",
          "The app checks GitHub once a day for a new release; the setting LT_UPDATE_CHECK=off turns that off.",
          "The company’s [privacy policy](https://koiyal.com/footer/privacy) covers its website and services.",
          "Before recording a conversation, get the participants’ consent; the rules differ between countries."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Users who want source they can read and no account.**",
          "**People transcribing recordings full of names and specialist terms.**",
          "**Not for Intel Macs, live captions, or anyone who needs a signed Mac app.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**Other open-source directory entries for the same job.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Transcription of audio and video files"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Meeting assistant with live transcription"
          },
          {
            "App": "[Minutes](/power-local-llm/minutes-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Meeting memory built on local transcription"
          },
          {
            "App": "Local Transcriber",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Record or add files, transcribe, summarise"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Local Transcriber free?",
            "a": "Yes. It is free and licensed under AGPL-3.0."
          },
          {
            "q": "Which computers does it run on?",
            "a": "Windows 10 or 11 x64, Apple silicon Macs and, as a test build, Ubuntu 22.04 or later."
          },
          {
            "q": "Does it upload recordings?",
            "a": "The maker says no; models are downloaded and a daily release check can be switched off."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Local Transcriber is worth a look if you want free, open-source transcription with a term list and local summaries. Long meetings may lose the middle in a local-model summary, so read the transcript as well. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[KOIYAL product page](https://koiyal.com/tools/local-transcriber), read January 1, 2027.",
          "[GitHub repository](https://github.com/KOIYAL/local-transcriber), read January 1, 2027.",
          "[GitHub releases](https://github.com/KOIYAL/local-transcriber/releases), read January 1, 2027.",
          "[modelshelf library](https://github.com/KOIYAL/modelshelf), read January 1, 2027.",
          "[KOIYAL privacy policy](https://koiyal.com/footer/privacy), read January 1, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vibe Review](/power-local-llm/vibe-transcribe-review)",
          "[Meetily Review](/power-local-llm/meetily-review)",
          "[Best local AI meeting notes apps](/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Local Transcriber Review: Free Open Source With a Glossary",
      "description": "Local Transcriber is a free AGPL app that turns recordings into text and summaries on Windows, Mac or Linux, with a glossary for names and terms.",
      "url": "https://www.promptquorum.com/power-local-llm/local-transcriber-review",
      "inLanguage": "en",
      "datePublished": "2027-01-01",
      "dateModified": "2027-01-01",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Local Transcriber"
        },
        {
          "@type": "Thing",
          "name": "KOIYAL"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/local-transcriber-review"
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
          "name": "Local Transcriber Review",
          "item": "https://www.promptquorum.com/power-local-llm/local-transcriber-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-de.webp",
    "title": "Local Transcriber: kostenlos, Open Source, mit Glossar",
    "seoTitle": "Local Transcriber: kostenlos und mit Namensglossar",
    "intro": "Local Transcriber ist eine kostenlose Open-Source-App für Transkription und Zusammenfassungen von KOIYAL aus Niigata, Japan. Aktuell ist Version 0.7.3 vom 26. Oktober 2026. Grundlage sind die [Produktseite](https://koiyal.com/tools/local-transcriber) und das [Repository](https://github.com/KOIYAL/local-transcriber); PromptQuorum hat die App weder installiert noch ausgeführt.",
    "metaDescription": "Local Transcriber ist eine kostenlose AGPL-App, die Aufnahmen unter Windows, macOS oder Linux in Text und Zusammenfassungen wandelt, mit Glossar.",
    "twitterDescription": "Local Transcriber ist eine kostenlose AGPL-App, die Aufnahmen unter Windows, macOS oder Linux in Text und Zusammenfassungen wandelt, mit Glossar.",
    "audience": "Alle, die eine kostenlose, quelloffene Transkription suchen, die auf dem eigenen Rechner bleibt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Transcriber im Test-Überblick",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**In Local Transcriber hinterlegen Sie Namen und Fachbegriffe, die das Sprachmodell auch in langen Aufnahmen nutzen kann.** Die App steht unter AGPL-3.0, und laut KOIYAL wird nichts von Ihren Aufnahmen versendet.",
    "quickAnswerTop": {
      "de": {
        "question": "Gibt es eine kostenlose Open-Source-App, die auf dem eigenen Rechner transkribiert und zusammenfasst?",
        "answer": "Local Transcriber macht laut Projekt beides: faster-whisper für den Text und ein lokales Modell für die Zusammenfassung.",
        "bullets": [
          "Das Sprachmodell richtet sich nach dem Arbeitsspeicher.",
          "Der Mac-Build ist nicht signiert; macOS blockiert ihn beim ersten Start.",
          "Der Linux-Build ist eine Testversion."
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
        "label": "Vor der Installation von Local Transcriber",
        "anchor": "before-you-install"
      },
      {
        "label": "Was Local Transcriber macht",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenschutz und Netzwerkzugriffe",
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
            "text": "Local Transcriber ist eine kostenlose Desktop-App (AGPL-3.0) für Transkription und Zusammenfassungen unter Windows, auf Macs mit Apple Silicon und unter Linux."
          },
          {
            "type": "plain-terms",
            "text": "Aufnehmen oder Datei hinzufügen, und der Rechner schreibt Text und Zusammenfassung."
          }
        ],
        "items": [
          "Hersteller: KOIYAL, Niigata, Japan.",
          "Version 0.7.3 vom 26. Oktober 2026.",
          "Kostenlos, Lizenz AGPL-3.0.",
          "Oberfläche Japanisch und Englisch."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 1. Januar 2027. PromptQuorum hat Local Transcriber weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Local Transcriber",
        "content": "**Drei Grenzen vorab: lange Zusammenfassungen, der unsignierte Mac-Build und die Linux-Testversion.**",
        "items": [
          "Mit lokalem Sprachmodell behält der Code bei sehr langen Transkripten Anfang und Ende und kürzt die Mitte, damit der Text in 8.192 Token passt.",
          "Der Mac-Download ist unsigniert; Sie erlauben ihn unter Datenschutz und Sicherheit mit „Dennoch öffnen“.",
          "Laut Hersteller wurde die Linux-Oberfläche nicht auf echter Hardware geprüft, und Zusammenfassungen sind dort normalerweise ausgeblendet.",
          "Die Sprechertrennung ist experimentell und braucht mindestens 8 GB RAM."
        ],
        "note": "Gelesen am 1. Januar 2027; PromptQuorum hat Local Transcriber nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "Was Local Transcriber macht",
        "content": [
          "**Transkribiert wird mit faster-whisper, die Modellgröße folgt dem Speicher:** Tiny unter 8 GB, Base bis 16 GB, Small bis 32 GB, darüber Turbo.",
          "Zusammenfassungen nutzen auf unterstützten Macs Apple Intelligence, sonst ein lokales GGUF-Modell, das die Bibliothek [modelshelf](https://github.com/KOIYAL/modelshelf) des Herstellers auswählt."
        ],
        "items": [
          "**Aufnahme:** Mikrofon in der App; Computerton optional unter Windows und ab macOS 14.2, standardmäßig aus.",
          "**Glossar:** bis zu 500 Zeichen Namen und Begriffe.",
          "**Sprecher:** Kennzeichnungen wie Sprecher 1 und 2, mit zusätzlichem Download von etwa 46,6 MB.",
          "**Export:** TXT, SRT, VTT und JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Die Builds hängen an den [GitHub-Releases](https://github.com/KOIYAL/local-transcriber/releases).**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "Windows",
            "So bekommen Sie sie": "Portable ZIP, 292,6 MB, Windows 10 oder 11 x64"
          },
          {
            "Variante": "macOS",
            "So bekommen Sie sie": "DMG, 232 MB, Apple Silicon, unsigniert"
          },
          {
            "Variante": "Linux",
            "So bekommen Sie sie": "Testversion, 307,6 MB, Ubuntu 22.04 oder neuer x86_64"
          },
          {
            "Variante": "Quellcode",
            "So bekommen Sie sie": "[Repository](https://github.com/KOIYAL/local-transcriber), AGPL-3.0"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "Sprach- und Textmodelle werden bei der ersten Nutzung separat geladen."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**Die App ist kostenlos; die Produktseite nennt keine Bezahlstufe.**"
        ],
        "items": [
          "Der Quellcode steht unter AGPL-3.0.",
          "Wer die Software verändert und anderen anbietet, muss nach der AGPL den Quellcode weitergeben.",
          "Die Rechenleistung liefert Ihr eigener Rechner."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Laut KOIYAL werden Ton, Transkripte und Zusammenfassungen nicht versendet.**"
        ],
        "items": [
          "Das Netz dient zum Laden der Modelle.",
          "Einmal täglich prüft die App auf GitHub neue Versionen; mit LT_UPDATE_CHECK=off ist das abschaltbar.",
          "Die [Datenschutzerklärung](https://koiyal.com/footer/privacy) des Unternehmens gilt für Website und Dienste.",
          "Holen Sie vor einer Aufnahme die Einwilligung der Beteiligten ein; die Regeln unterscheiden sich je nach Land."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Alle, die lesbaren Quellcode und kein Konto wollen.**",
          "**Wer Aufnahmen voller Namen und Fachbegriffe transkribiert.**",
          "**Nicht für Intel-Macs, Live-Untertitel oder wenn eine signierte Mac-App nötig ist.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Weitere quelloffene Einträge für dieselbe Aufgabe.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Transkription von Audio- und Videodateien"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Meeting-Assistent mit Live-Transkription"
          },
          {
            "App": "[Minutes](/de/power-local-llm/minutes-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Meeting-Gedächtnis auf Basis lokaler Transkription"
          },
          {
            "App": "Local Transcriber",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Aufnehmen oder Dateien hinzufügen, transkribieren, zusammenfassen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Local Transcriber kostenlos?",
            "a": "Ja, kostenlos und unter AGPL-3.0."
          },
          {
            "q": "Auf welchen Rechnern läuft die App?",
            "a": "Windows 10 oder 11 x64, Macs mit Apple Silicon und als Testversion Ubuntu 22.04 oder neuer."
          },
          {
            "q": "Werden Aufnahmen hochgeladen?",
            "a": "Laut Hersteller nein; Modelle werden geladen, und die tägliche Versionsprüfung lässt sich abschalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Local Transcriber lohnt einen Blick, wenn Sie kostenlose, quelloffene Transkription mit Begriffsliste und lokalen Zusammenfassungen suchen. Bei langen Besprechungen kann der lokalen Zusammenfassung die Mitte fehlen, lesen Sie also auch das Transkript. PromptQuorum hat die App nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite von KOIYAL](https://koiyal.com/tools/local-transcriber), gelesen am 1. Januar 2027.",
          "[GitHub-Repository](https://github.com/KOIYAL/local-transcriber), gelesen am 1. Januar 2027.",
          "[GitHub-Releases](https://github.com/KOIYAL/local-transcriber/releases), gelesen am 1. Januar 2027.",
          "[Bibliothek modelshelf](https://github.com/KOIYAL/modelshelf), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung von KOIYAL](https://koiyal.com/footer/privacy), gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Vibe im Test-Überblick](/de/power-local-llm/vibe-transcribe-review)",
          "[Meetily im Test-Überblick](/de/power-local-llm/meetily-review)",
          "[Die besten lokalen KI-Apps für Besprechungsnotizen](/de/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-fr.webp",
    "title": "Local Transcriber : gratuit, open source, avec glossaire",
    "seoTitle": "Local Transcriber : gratuit, avec glossaire de noms",
    "intro": "Local Transcriber est une application gratuite et open source de transcription et de résumé de KOIYAL, entreprise de Niigata au Japon. La version actuelle est la 0.7.3, publiée le 26 octobre 2026. Cette présentation s’appuie sur la [page produit](https://koiyal.com/tools/local-transcriber) et le [dépôt](https://github.com/KOIYAL/local-transcriber) ; PromptQuorum n’a ni installé ni lancé l’application.",
    "metaDescription": "Local Transcriber est une application AGPL gratuite qui transforme vos enregistrements en texte et en résumés sur Windows, Mac ou Linux, avec glossaire.",
    "twitterDescription": "Local Transcriber est une application AGPL gratuite qui transforme vos enregistrements en texte et en résumés sur Windows, Mac ou Linux, avec glossaire.",
    "audience": "Ceux qui veulent une transcription gratuite et open source qui reste sur leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Local Transcriber",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local Transcriber permet d’enregistrer noms propres et termes techniques, que le modèle vocal peut reprendre sur un long enregistrement.** L’application est sous AGPL-3.0 et KOIYAL indique que rien de vos enregistrements n’est envoyé.",
    "quickAnswerTop": {
      "fr": {
        "question": "Existe-t-il une application gratuite et open source qui transcrit et résume sur votre ordinateur ?",
        "answer": "Local Transcriber fait les deux d’après le projet : faster-whisper pour le texte, un modèle local pour le résumé.",
        "bullets": [
          "Le modèle vocal dépend de la mémoire de l’ordinateur.",
          "La version Mac n’est pas signée : macOS la bloque au premier lancement.",
          "La version Linux est une version de test."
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
        "label": "Avant d’installer Local Transcriber",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait Local Transcriber",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela convient",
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
            "text": "Local Transcriber est une application de bureau gratuite (AGPL-3.0) de transcription et de résumé pour Windows, Mac Apple Silicon et Linux."
          },
          {
            "type": "plain-terms",
            "text": "Enregistrez ou ajoutez un fichier : l’ordinateur écrit le texte et un résumé."
          }
        ],
        "items": [
          "Éditeur : KOIYAL, Niigata, Japon.",
          "Version 0.7.3, publiée le 26 octobre 2026.",
          "Gratuit, licence AGPL-3.0.",
          "Interface en japonais et en anglais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 1 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé Local Transcriber."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Local Transcriber",
        "content": "**Trois limites à connaître : les longs résumés, la version Mac non signée et la version Linux de test.**",
        "items": [
          "Avec un modèle de langue local, le code garde le début et la fin d’une très longue transcription et coupe le milieu pour tenir dans 8 192 jetons.",
          "Le téléchargement Mac n’est pas signé ; autorisez-le avec « Ouvrir quand même » dans Confidentialité et sécurité.",
          "Selon l’éditeur, la fenêtre Linux n’a pas été testée sur du matériel réel et les résumés y sont normalement masqués.",
          "La séparation des locuteurs est expérimentale et demande 8 Go de RAM ou plus."
        ],
        "note": "Consulté le 1 janvier 2027 ; PromptQuorum n’a ni installé ni testé Local Transcriber."
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "Ce que fait Local Transcriber",
        "content": [
          "**La transcription utilise faster-whisper, avec une taille de modèle selon la mémoire :** Tiny sous 8 Go, Base jusqu’à 16 Go, Small jusqu’à 32 Go, Turbo au-delà.",
          "Les résumés passent par Apple Intelligence sur les Mac compatibles, sinon par un modèle GGUF local choisi par la bibliothèque [modelshelf](https://github.com/KOIYAL/modelshelf) de l’éditeur."
        ],
        "items": [
          "**Enregistrement :** micro dans l’application ; son de l’ordinateur en option sous Windows et macOS 14.2 ou plus, désactivé par défaut.",
          "**Glossaire :** jusqu’à 500 caractères de noms et de termes.",
          "**Locuteurs :** étiquettes Locuteur 1, Locuteur 2, avec un téléchargement d’environ 46,6 Mo.",
          "**Export :** TXT, SRT, VTT et JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Les versions compilées sont jointes aux [publications GitHub](https://github.com/KOIYAL/local-transcriber/releases).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "ZIP portable, 292,6 Mo, Windows 10 ou 11 x64"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "DMG, 232 Mo, Apple Silicon, non signé"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "Version de test, 307,6 Mo, Ubuntu 22.04 ou plus x86_64"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Dépôt](https://github.com/KOIYAL/local-transcriber), AGPL-3.0"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "Les modèles de parole et de langue se téléchargent à la première utilisation."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**L’application est gratuite et la page produit ne mentionne aucune offre payante.**"
        ],
        "items": [
          "Le code source est publié sous AGPL-3.0.",
          "Modifier le logiciel et le proposer à d’autres oblige, sous AGPL, à partager le code source.",
          "Le calcul se fait sur votre propre ordinateur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**KOIYAL indique que l’audio, les transcriptions et les résumés ne sont envoyés nulle part.**"
        ],
        "items": [
          "Le réseau sert à télécharger les modèles.",
          "L’application vérifie une fois par jour les nouvelles versions sur GitHub ; LT_UPDATE_CHECK=off désactive ce contrôle.",
          "La [politique de confidentialité](https://koiyal.com/footer/privacy) de l’entreprise couvre son site et ses services.",
          "Avant d’enregistrer une conversation, obtenez l’accord des participants ; les règles varient selon les pays."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Ceux qui veulent un code lisible et aucun compte.**",
          "**Les enregistrements riches en noms propres et en termes spécialisés.**",
          "**Pas pour les Mac Intel, les sous-titres en direct ou ceux qui exigent une application Mac signée.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**Autres fiches open source pour la même tâche.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Transcription de fichiers audio et vidéo"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Assistant de réunion avec transcription en direct"
          },
          {
            "Application": "[Minutes](/fr/power-local-llm/minutes-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Mémoire de réunion fondée sur la transcription locale"
          },
          {
            "Application": "Local Transcriber",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Enregistrer ou ajouter des fichiers, transcrire, résumer"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Local Transcriber est-il gratuit ?",
            "a": "Oui, gratuit et sous licence AGPL-3.0."
          },
          {
            "q": "Sur quels ordinateurs fonctionne-t-il ?",
            "a": "Windows 10 ou 11 x64, Mac Apple Silicon et, en version de test, Ubuntu 22.04 ou plus."
          },
          {
            "q": "Les enregistrements sont-ils envoyés ?",
            "a": "Non selon l’éditeur ; les modèles sont téléchargés et la vérification quotidienne peut être désactivée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Local Transcriber mérite l’attention si vous voulez une transcription gratuite et open source avec une liste de termes et des résumés locaux. Pour les longues réunions, le résumé local peut perdre le milieu : relisez aussi la transcription. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit de KOIYAL](https://koiyal.com/tools/local-transcriber), consulté le 1 janvier 2027.",
          "[Dépôt GitHub](https://github.com/KOIYAL/local-transcriber), consulté le 1 janvier 2027.",
          "[Publications GitHub](https://github.com/KOIYAL/local-transcriber/releases), consulté le 1 janvier 2027.",
          "[Bibliothèque modelshelf](https://github.com/KOIYAL/modelshelf), consulté le 1 janvier 2027.",
          "[Politique de confidentialité de KOIYAL](https://koiyal.com/footer/privacy), consulté le 1 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Vibe](/fr/power-local-llm/vibe-transcribe-review)",
          "[Présentation de Meetily](/fr/power-local-llm/meetily-review)",
          "[Les meilleures applications d’IA locale pour les comptes rendus](/fr/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-es.webp",
    "title": "Reseña de Local Transcriber: gratis, código abierto y con glosario",
    "seoTitle": "Local Transcriber: gratis y con glosario de nombres",
    "intro": "Local Transcriber es una app gratuita y de código abierto para transcribir y resumir, de KOIYAL, empresa de Niigata, Japón. La versión actual es la 0.7.3, publicada el 26 de octubre de 2026. Esta reseña se basa en la [página del producto](https://koiyal.com/tools/local-transcriber) y el [repositorio](https://github.com/KOIYAL/local-transcriber); PromptQuorum no ha instalado ni ejecutado la app.",
    "metaDescription": "Local Transcriber es una app AGPL gratuita que convierte grabaciones en texto y resúmenes en Windows, Mac o Linux, con glosario para nombres.",
    "twitterDescription": "Local Transcriber es una app AGPL gratuita que convierte grabaciones en texto y resúmenes en Windows, Mac o Linux, con glosario para nombres.",
    "audience": "Quienes quieren una transcripción gratuita y de código abierto que se quede en su ordenador.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Local Transcriber",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**En Local Transcriber puedes registrar nombres y términos técnicos para que el modelo de voz los use en grabaciones largas.** La app es AGPL-3.0 y KOIYAL afirma que nada de lo grabado se envía.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Hay una app gratuita y de código abierto que transcriba y resuma en tu ordenador?",
        "answer": "Local Transcriber hace ambas cosas según el proyecto: faster-whisper para el texto y un modelo local para el resumen.",
        "bullets": [
          "El modelo de voz se elige según la memoria del equipo.",
          "La versión para Mac no está firmada y macOS la bloquea al principio.",
          "La versión para Linux es de prueba."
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
        "label": "Antes de instalar Local Transcriber",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace Local Transcriber",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
      },
      {
        "label": "Privacidad y uso de la red",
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
            "text": "Local Transcriber es una app de escritorio gratuita (AGPL-3.0) para transcribir y resumir en Windows, Mac con Apple Silicon y Linux."
          },
          {
            "type": "plain-terms",
            "text": "Graba o añade un archivo y el ordenador escribe el texto y un resumen."
          }
        ],
        "items": [
          "Desarrollador: KOIYAL, Niigata, Japón.",
          "Versión 0.7.3, publicada el 26 de octubre de 2026.",
          "Gratis, licencia AGPL-3.0.",
          "Interfaz en japonés e inglés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado Local Transcriber."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Local Transcriber",
        "content": "**Conoce tres límites: los resúmenes largos, la versión de Mac sin firmar y la de Linux en pruebas.**",
        "items": [
          "Con un modelo de lenguaje local, el código conserva el inicio y el final de una transcripción muy larga y recorta la mitad para caber en 8.192 tokens.",
          "La descarga para Mac no está firmada; se permite con «Abrir igualmente» en Privacidad y seguridad.",
          "Según el desarrollador, la ventana de Linux no se ha probado en equipos reales y los resúmenes suelen estar ocultos allí.",
          "La separación de hablantes es experimental y requiere 8 GB de RAM o más."
        ],
        "note": "Consultado el 1 de enero de 2027; PromptQuorum no ha instalado ni probado Local Transcriber."
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "Qué hace Local Transcriber",
        "content": [
          "**La transcripción usa faster-whisper y el tamaño del modelo depende de la memoria:** Tiny con menos de 8 GB, Base hasta 16 GB, Small hasta 32 GB y Turbo por encima.",
          "Los resúmenes usan Apple Intelligence en los Mac compatibles; si no, un modelo GGUF local elegido por la biblioteca [modelshelf](https://github.com/KOIYAL/modelshelf) del desarrollador."
        ],
        "items": [
          "**Grabación:** micrófono dentro de la app; sonido del equipo opcional en Windows y macOS 14.2 o posterior, desactivado de serie.",
          "**Glosario:** hasta 500 caracteres de nombres y términos.",
          "**Hablantes:** etiquetas como Hablante 1 y 2, con una descarga adicional de unos 46,6 MB.",
          "**Exportación:** TXT, SRT, VTT y JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Las compilaciones están en las [versiones de GitHub](https://github.com/KOIYAL/local-transcriber/releases).**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo obtenerla": "ZIP portátil, 292,6 MB, Windows 10 u 11 x64"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerla": "DMG, 232 MB, Apple Silicon, sin firmar"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerla": "Versión de prueba, 307,6 MB, Ubuntu 22.04 o posterior x86_64"
          },
          {
            "Opción": "Código",
            "Cómo obtenerla": "[Repositorio](https://github.com/KOIYAL/local-transcriber), AGPL-3.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "Los modelos de voz y lenguaje se descargan en el primer uso."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**La app es gratuita y la página no muestra ningún plan de pago.**"
        ],
        "items": [
          "El código fuente se publica bajo AGPL-3.0.",
          "Si modificas el programa y lo ofreces a otros, la AGPL obliga a compartir el código.",
          "El procesamiento lo pone tu propio ordenador."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**KOIYAL afirma que el audio, las transcripciones y los resúmenes no se envían.**"
        ],
        "items": [
          "La red se usa para descargar modelos.",
          "La app consulta GitHub una vez al día por versiones nuevas; se desactiva con LT_UPDATE_CHECK=off.",
          "La [política de privacidad](https://koiyal.com/footer/privacy) de la empresa cubre su web y sus servicios.",
          "Antes de grabar una conversación, pide el consentimiento de los participantes; las normas cambian según el país."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes quieren código que se pueda leer y sin cuenta.**",
          "**Grabaciones llenas de nombres y términos especializados.**",
          "**No es para Mac con Intel, subtítulos en directo ni si necesitas una app de Mac firmada.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Otras fichas de código abierto para la misma tarea.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Transcripción de archivos de audio y vídeo"
          },
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Asistente de reuniones con transcripción en directo"
          },
          {
            "App": "[Minutes](/es/power-local-llm/minutes-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Memoria de reuniones basada en transcripción local"
          },
          {
            "App": "Local Transcriber",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Grabar o añadir archivos, transcribir y resumir"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Local Transcriber?",
            "a": "Sí, es gratuito y tiene licencia AGPL-3.0."
          },
          {
            "q": "¿En qué equipos funciona?",
            "a": "Windows 10 u 11 x64, Mac con Apple Silicon y, en pruebas, Ubuntu 22.04 o posterior."
          },
          {
            "q": "¿Sube las grabaciones?",
            "a": "Según el desarrollador no; descarga modelos y la comprobación diaria de versiones se puede desactivar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Local Transcriber merece una mirada si quieres transcripción gratuita y abierta con lista de términos y resúmenes locales. En reuniones largas el resumen local puede perder la parte central, así que lee también la transcripción. PromptQuorum no la ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto de KOIYAL](https://koiyal.com/tools/local-transcriber), consultado el 1 de enero de 2027.",
          "[Repositorio de GitHub](https://github.com/KOIYAL/local-transcriber), consultado el 1 de enero de 2027.",
          "[Versiones en GitHub](https://github.com/KOIYAL/local-transcriber/releases), consultado el 1 de enero de 2027.",
          "[Biblioteca modelshelf](https://github.com/KOIYAL/modelshelf), consultado el 1 de enero de 2027.",
          "[Política de privacidad de KOIYAL](https://koiyal.com/footer/privacy), consultado el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review)",
          "[Reseña de Meetily](/es/power-local-llm/meetily-review)",
          "[Las mejores apps de IA local para notas de reuniones](/es/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-pt.webp",
    "title": "Análise do Local Transcriber: grátis, código aberto e com glossário",
    "seoTitle": "Local Transcriber: grátis e com glossário de nomes",
    "intro": "O Local Transcriber é um app gratuito e de código aberto para transcrever e resumir, da KOIYAL, empresa de Niigata, no Japão. A versão atual é a 0.7.3, lançada em 26 de outubro de 2026. Esta análise se baseia na [página do produto](https://koiyal.com/tools/local-transcriber) e no [repositório](https://github.com/KOIYAL/local-transcriber); o PromptQuorum não instalou nem executou o app.",
    "metaDescription": "O Local Transcriber é um app AGPL gratuito que transforma gravações em texto e resumos no Windows, Mac ou Linux, com glossário para nomes e termos.",
    "twitterDescription": "O Local Transcriber é um app AGPL gratuito que transforma gravações em texto e resumos no Windows, Mac ou Linux, com glossário para nomes e termos.",
    "audience": "Quem quer uma transcrição gratuita e de código aberto que fique no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Local Transcriber",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**No Local Transcriber você cadastra nomes e termos técnicos para o modelo de fala usar ao longo de gravações longas.** O app é AGPL-3.0, e a KOIYAL afirma que nada do que você grava é enviado.",
    "quickAnswerTop": {
      "pt": {
        "question": "Existe app gratuito e de código aberto que transcreve e resume no seu computador?",
        "answer": "O Local Transcriber faz as duas coisas segundo o projeto: faster-whisper para o texto e um modelo local para o resumo.",
        "bullets": [
          "O modelo de fala é escolhido pela memória do computador.",
          "A versão para Mac não é assinada, e o macOS a bloqueia no início.",
          "A versão para Linux é de teste."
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
        "label": "Antes de instalar o Local Transcriber",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o Local Transcriber faz",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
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
        "label": "Leia também",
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
            "text": "O Local Transcriber é um app de desktop gratuito (AGPL-3.0) para transcrição e resumos no Windows, em Macs com Apple Silicon e no Linux."
          },
          {
            "type": "plain-terms",
            "text": "Grave ou adicione um arquivo e o computador escreve o texto e um resumo."
          }
        ],
        "items": [
          "Desenvolvedor: KOIYAL, Niigata, Japão.",
          "Versão 0.7.3, lançada em 26 de outubro de 2026.",
          "Grátis, licença AGPL-3.0.",
          "Interface em japonês e inglês."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 1 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o Local Transcriber."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Local Transcriber",
        "content": "**Conheça três limites: resumos longos, a versão de Mac sem assinatura e a de Linux em teste.**",
        "items": [
          "Com um modelo de linguagem local, o código mantém o começo e o fim de uma transcrição muito longa e corta o meio para caber em 8.192 tokens.",
          "O download para Mac não é assinado; libere com “Abrir Mesmo Assim” em Privacidade e Segurança.",
          "Segundo o desenvolvedor, a janela no Linux não foi testada em hardware real, e os resumos costumam ficar ocultos ali.",
          "A separação de falantes é experimental e pede 8 GB de RAM ou mais."
        ],
        "note": "Lido em 1 de janeiro de 2027; o PromptQuorum não instalou nem testou o Local Transcriber."
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "O que o Local Transcriber faz",
        "content": [
          "**A transcrição usa o faster-whisper, e o tamanho do modelo segue a memória:** Tiny abaixo de 8 GB, Base até 16 GB, Small até 32 GB e Turbo acima disso.",
          "Os resumos usam o Apple Intelligence nos Macs compatíveis; nos demais, um modelo GGUF local escolhido pela biblioteca [modelshelf](https://github.com/KOIYAL/modelshelf) do desenvolvedor."
        ],
        "items": [
          "**Gravação:** microfone no app; som do computador opcional no Windows e no macOS 14.2 ou mais recente, desligado por padrão.",
          "**Glossário:** até 500 caracteres de nomes e termos.",
          "**Falantes:** rótulos como Falante 1 e 2, com download extra de cerca de 46,6 MB.",
          "**Exportação:** TXT, SRT, VTT e JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**As versões prontas estão nos [releases do GitHub](https://github.com/KOIYAL/local-transcriber/releases).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "ZIP portátil, 292,6 MB, Windows 10 ou 11 x64"
          },
          {
            "Opção": "macOS",
            "Como obter": "DMG, 232 MB, Apple Silicon, sem assinatura"
          },
          {
            "Opção": "Linux",
            "Como obter": "Versão de teste, 307,6 MB, Ubuntu 22.04 ou mais recente x86_64"
          },
          {
            "Opção": "Código",
            "Como obter": "[Repositório](https://github.com/KOIYAL/local-transcriber), AGPL-3.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "Os modelos de fala e linguagem são baixados no primeiro uso."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**O app é gratuito, e a página não mostra plano pago.**"
        ],
        "items": [
          "O código-fonte é publicado sob AGPL-3.0.",
          "Quem modifica o programa e o oferece a outros precisa, pela AGPL, compartilhar o código.",
          "O processamento é feito pelo seu computador."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**A KOIYAL afirma que áudio, transcrições e resumos não são enviados.**"
        ],
        "items": [
          "A rede é usada para baixar modelos.",
          "O app consulta o GitHub uma vez por dia em busca de versão nova; LT_UPDATE_CHECK=off desliga isso.",
          "A [política de privacidade](https://koiyal.com/footer/privacy) da empresa cobre o site e os serviços dela.",
          "Antes de gravar uma conversa, peça o consentimento dos participantes; as regras variam de país para país."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem quer código aberto para ler e nenhuma conta.**",
          "**Gravações cheias de nomes e termos especializados.**",
          "**Não serve para Macs Intel, legendas ao vivo nem para quem exige app de Mac assinado.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Outros itens de código aberto para a mesma tarefa.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Transcrição de arquivos de áudio e vídeo"
          },
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Assistente de reuniões com transcrição ao vivo"
          },
          {
            "App": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Memória de reuniões baseada em transcrição local"
          },
          {
            "App": "Local Transcriber",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Gravar ou adicionar arquivos, transcrever e resumir"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Local Transcriber é grátis?",
            "a": "Sim, é gratuito e licenciado sob AGPL-3.0."
          },
          {
            "q": "Em quais computadores roda?",
            "a": "Windows 10 ou 11 x64, Macs com Apple Silicon e, em teste, Ubuntu 22.04 ou mais recente."
          },
          {
            "q": "Ele envia as gravações?",
            "a": "Segundo o desenvolvedor, não; ele baixa modelos, e a verificação diária pode ser desligada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Local Transcriber vale a pena conhecer se você quer transcrição gratuita e aberta com lista de termos e resumos locais. Em reuniões longas, o resumo local pode perder o meio, então leia também a transcrição. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto da KOIYAL](https://koiyal.com/tools/local-transcriber), lido em 1 de janeiro de 2027.",
          "[Repositório no GitHub](https://github.com/KOIYAL/local-transcriber), lido em 1 de janeiro de 2027.",
          "[Releases no GitHub](https://github.com/KOIYAL/local-transcriber/releases), lido em 1 de janeiro de 2027.",
          "[Biblioteca modelshelf](https://github.com/KOIYAL/modelshelf), lido em 1 de janeiro de 2027.",
          "[Política de privacidade da KOIYAL](https://koiyal.com/footer/privacy), lido em 1 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review)",
          "[Análise do Meetily](/pt/power-local-llm/meetily-review)",
          "[Os melhores apps de IA local para notas de reunião](/pt/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-ja.webp",
    "title": "Local Transcriberレビュー：用語集つき無料アプリ",
    "seoTitle": "Local Transcriber：用語集つき無料文字起こし",
    "intro": "Local Transcriberは、新潟の株式会社KOIYALが公開する無料のオープンソース文字起こし・要約アプリです。現在の版は2026年10月26日公開の0.7.3です。本記事は[製品ページ](https://koiyal.com/tools/local-transcriber)と[リポジトリ](https://github.com/KOIYAL/local-transcriber)に基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "Local TranscriberはAGPLの無料アプリです。Windows、Mac、Linuxで録音を文字起こしして要約し、固有名詞や専門用語は用語集に登録できます。",
    "twitterDescription": "Local TranscriberはAGPLの無料アプリです。Windows、Mac、Linuxで録音を文字起こしして要約し、固有名詞や専門用語は用語集に登録できます。",
    "audience": "PC内で完結する、無料でオープンソースの文字起こしを探している方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Transcriber レビュー",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local Transcriberは固有名詞や専門用語を登録でき、長い録音でも音声認識モデルに反映させられます。** ライセンスはAGPL-3.0で、KOIYALは録音内容を外部に送らないと説明しています。",
    "quickAnswerTop": {
      "ja": {
        "question": "自分のPCで文字起こしと要約ができる無料のオープンソースアプリはありますか？",
        "answer": "Local Transcriberは両方に対応し、文字起こしはfaster-whisper、要約はローカルモデルを使います。",
        "bullets": [
          "音声認識モデルはメモリ容量で自動選択されます。",
          "Mac版は未署名のため、初回起動はmacOSにブロックされます。",
          "Linux版はテスト版です。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "Local Transcriberを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Local Transcriberでできること",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "料金とライセンス",
        "anchor": "price"
      },
      {
        "label": "プライバシーと通信",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "ほかの選択肢",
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
        "label": "参照元",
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
            "text": "Local Transcriberは、Windows、Apple Silicon Mac、Linuxで文字起こしと要約ができる無料のAGPL-3.0アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音するかファイルを追加すると、PCが本文と要約を作ります。"
          }
        ],
        "items": [
          "開発元：株式会社KOIYAL（新潟）。",
          "バージョン0.7.3（2026年10月26日公開）。",
          "無料、ライセンスはAGPL-3.0。",
          "画面表示は日本語と英語。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月1日確認）に基づきます。PromptQuorumはLocal Transcriberをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Local Transcriberを入れる前に",
        "content": "**長文の要約、未署名のMac版、テスト版のLinux版という3つの制約を先に確認してください。**",
        "items": [
          "ローカル言語モデルの要約では、非常に長い文字起こしは冒頭と末尾を残し、8,192トークンに収まるよう中間を省きます。",
          "Mac版は未署名です。「プライバシーとセキュリティ」の「このまま開く」で許可します。",
          "開発元によるとLinux版の画面は実機で未確認で、要約は通常表示されません。",
          "話者分離は実験的な機能で、8GB以上のメモリが必要です。"
        ],
        "note": "2027年1月1日確認。PromptQuorumはLocal Transcriberをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "Local Transcriberでできること",
        "content": [
          "**文字起こしはfaster-whisperで、モデルはメモリに応じて変わります。** 8GB未満はTiny、16GBまではBase、32GBまではSmall、それ以上はTurboです。",
          "要約は対応MacではApple Intelligence、それ以外は開発元の[modelshelf](https://github.com/KOIYAL/modelshelf)が選ぶローカルGGUFモデルを使います。"
        ],
        "items": [
          "**録音：**アプリ内でマイク録音。PC音声はWindowsとmacOS 14.2以降で任意、初期状態はオフ。",
          "**用語集：**固有名詞や用語を500文字まで。",
          "**話者：**話者1、話者2のように表示（約46.6MBの追加ダウンロード）。",
          "**書き出し：**TXT、SRT、VTT、JSON。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ビルドは[GitHubのリリース](https://github.com/KOIYAL/local-transcriber/releases)で配布されています。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "Windows",
            "方法": "ポータブルZIP、292.6MB、Windows 10・11 x64"
          },
          {
            "入手先": "macOS",
            "方法": "DMG、232MB、Apple Silicon、未署名"
          },
          {
            "入手先": "Linux",
            "方法": "テスト版、307.6MB、Ubuntu 22.04以降 x86_64"
          },
          {
            "入手先": "ソース",
            "方法": "[リポジトリ](https://github.com/KOIYAL/local-transcriber)、AGPL-3.0"
          },
          {
            "入手先": "公式サイト",
            "方法": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "音声認識と言語モデルは初回利用時に別途ダウンロードします。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**アプリは無料で、製品ページに有料プランはありません。**"
        ],
        "items": [
          "ソースコードはAGPL-3.0で公開されています。",
          "改変して他者に提供する場合、AGPLによりソースの公開義務があります。",
          "処理はご自身のPCで行います。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**KOIYALは、音声、文字起こし、要約を外部に送らないと説明しています。**"
        ],
        "items": [
          "通信はモデルのダウンロードに使います。",
          "1日1回GitHubで新版を確認します。LT_UPDATE_CHECK=offで無効にできます。",
          "同社の[プライバシーポリシー](https://koiyal.com/footer/privacy)はウェブサイトとサービスを対象としています。",
          "会話を録音する前に参加者の同意を得てください。ルールは国によって異なります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**コードを確認でき、アカウント不要のアプリを求める方。**",
          "**人名や専門用語の多い録音を文字起こしする方。**",
          "**Intel Mac、リアルタイム字幕、署名済みのMacアプリが必要な方には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**同じ用途のオープンソース掲載アプリです。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "音声・動画ファイルの文字起こし"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "リアルタイム対応の会議支援"
          },
          {
            "アプリ": "[Minutes](/ja/power-local-llm/minutes-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "ローカル文字起こしを基にした会議メモリ"
          },
          {
            "アプリ": "Local Transcriber",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "録音やファイル追加、文字起こし、要約"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料ですか？",
            "a": "はい。無料で、ライセンスはAGPL-3.0です。"
          },
          {
            "q": "対応するPCは？",
            "a": "Windows 10・11 x64、Apple Silicon Mac、テスト版としてUbuntu 22.04以降です。"
          },
          {
            "q": "録音はアップロードされますか？",
            "a": "開発元によると送られません。モデルは取得し、毎日の更新確認は無効にできます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "用語登録とローカル要約に対応した無料のオープンソース文字起こしを探すなら、検討する価値があります。長い会議ではローカル要約が中間部分を落とす場合があるため、本文も確認してください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[KOIYALの製品ページ](https://koiyal.com/tools/local-transcriber), 2027年1月1日確認.",
          "[GitHubリポジトリ](https://github.com/KOIYAL/local-transcriber), 2027年1月1日確認.",
          "[GitHubリリース](https://github.com/KOIYAL/local-transcriber/releases), 2027年1月1日確認.",
          "[modelshelfライブラリ](https://github.com/KOIYAL/modelshelf), 2027年1月1日確認.",
          "[KOIYALのプライバシーポリシー](https://koiyal.com/footer/privacy), 2027年1月1日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vibe レビュー](/ja/power-local-llm/vibe-transcribe-review)",
          "[Meetily レビュー](/ja/power-local-llm/meetily-review)",
          "[ローカルAI議事録アプリのおすすめ](/ja/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-zh.webp",
    "title": "Local Transcriber 介绍：带术语表的免费开源应用",
    "seoTitle": "Local Transcriber：带术语表的免费开源转写",
    "intro": "Local Transcriber 是日本新潟公司 KOIYAL 推出的免费开源转写与摘要应用。当前版本为 2026年10月26日发布的 0.7.3。本文依据[产品页面](https://koiyal.com/tools/local-transcriber)和[代码仓库](https://github.com/KOIYAL/local-transcriber)撰写；PromptQuorum 未安装或运行过该应用。",
    "metaDescription": "Local Transcriber 是免费的 AGPL 应用，在 Windows、Mac 或 Linux 上把录音转成文字和摘要，可用术语表登记人名和专业词汇，数据留在本机。",
    "twitterDescription": "Local Transcriber 是免费的 AGPL 应用，在 Windows、Mac 或 Linux 上把录音转成文字和摘要，可用术语表登记人名和专业词汇，数据留在本机。",
    "audience": "想要免费、开源、数据留在本机的转写工具的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Transcriber 评测介绍",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local Transcriber 可以登记人名和专业术语，让语音模型在长录音中加以参考。** 应用采用 AGPL-3.0 许可，KOIYAL 称录音内容不会发送到任何地方。",
    "quickAnswerTop": {
      "zh": {
        "question": "有没有在自己电脑上转写并摘要的免费开源应用？",
        "answer": "据项目说明，Local Transcriber 两者都能做：转写用 faster-whisper，摘要用本地模型。",
        "bullets": [
          "语音模型按电脑内存大小选择。",
          "Mac 版未签名，首次启动会被 macOS 拦截。",
          "Linux 版是测试版。"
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
        "label": "安装 Local Transcriber 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Local Transcriber 能做什么",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
      },
      {
        "label": "隐私与联网",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
            "text": "Local Transcriber 是免费的 AGPL-3.0 桌面应用，支持 Windows、Apple Silicon Mac 和 Linux 上的转写与摘要。"
          },
          {
            "type": "plain-terms",
            "text": "录音或添加文件，电脑就会生成文字和摘要。"
          }
        ],
        "items": [
          "开发者：KOIYAL（日本新潟）。",
          "版本 0.7.3，2026年10月26日发布。",
          "免费，AGPL-3.0 许可。",
          "界面为日语和英语。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月1日查阅）。PromptQuorum 未安装、运行或测试 Local Transcriber。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Local Transcriber 之前",
        "content": "**先了解三点限制：长录音摘要、未签名的 Mac 版和测试中的 Linux 版。**",
        "items": [
          "使用本地语言模型时，超长转写稿只保留开头和结尾，中间会被裁掉以适应 8,192 个词元的上下文。",
          "Mac 下载未签名，需在“隐私与安全性”中选择“仍要打开”。",
          "开发者称 Linux 版界面未在实机上测试，且摘要功能通常隐藏。",
          "说话人区分为实验功能，需要 8GB 及以上内存。"
        ],
        "note": "2027年1月1日查阅；PromptQuorum 未安装或测试 Local Transcriber。"
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "Local Transcriber 能做什么",
        "content": [
          "**转写使用 faster-whisper，模型大小随内存而定：** 8GB 以下用 Tiny，16GB 以内用 Base，32GB 以内用 Small，更高用 Turbo。",
          "摘要在支持的 Mac 上使用 Apple Intelligence，否则使用由开发者的 [modelshelf](https://github.com/KOIYAL/modelshelf) 库挑选的本地 GGUF 模型。"
        ],
        "items": [
          "**录音：**应用内录麦克风；Windows 和 macOS 14.2 及以上可选录电脑声音，默认关闭。",
          "**术语表：**最多 500 个字符的人名和术语。",
          "**说话人：**标注说话人 1、说话人 2，需另下载约 46.6MB。",
          "**导出：**TXT、SRT、VTT 和 JSON。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装包附在 [GitHub 发布页](https://github.com/KOIYAL/local-transcriber/releases)。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "Windows",
            "获取途径": "免安装 ZIP，292.6MB，Windows 10 或 11 x64"
          },
          {
            "方式": "macOS",
            "获取途径": "DMG，232MB，Apple Silicon，未签名"
          },
          {
            "方式": "Linux",
            "获取途径": "测试版，307.6MB，Ubuntu 22.04 及以上 x86_64"
          },
          {
            "方式": "源代码",
            "获取途径": "[代码仓库](https://github.com/KOIYAL/local-transcriber)，AGPL-3.0"
          },
          {
            "方式": "官方网站",
            "获取途径": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "语音和语言模型在首次使用时另行下载。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**应用免费，产品页未列出付费版本。**"
        ],
        "items": [
          "源代码按 AGPL-3.0 公开。",
          "修改后向他人提供时，AGPL 要求公开源代码。",
          "计算由你自己的电脑完成。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**KOIYAL 称录音、转写稿和摘要不会发送出去。**"
        ],
        "items": [
          "网络用于下载模型。",
          "应用每天到 GitHub 检查一次新版本，可用 LT_UPDATE_CHECK=off 关闭。",
          "公司的[隐私政策](https://koiyal.com/footer/privacy)适用于其网站和服务。",
          "录音前请征得参与者同意；各国规定不同。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想要可查看源码、无需账号的用户。**",
          "**录音里人名和专业术语多的人。**",
          "**不适合 Intel Mac、实时字幕需求，或必须使用签名 Mac 应用的人。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**同类用途的其他开源条目。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "音视频文件转写"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "支持实时转写的会议助手"
          },
          {
            "应用": "[Minutes](/zh/power-local-llm/minutes-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "基于本地转写的会议记忆工具"
          },
          {
            "应用": "Local Transcriber",
            "平台": "Windows, macOS, Linux",
            "主要用途": "录音或添加文件、转写并摘要"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Local Transcriber 免费吗？",
            "a": "免费，采用 AGPL-3.0 许可。"
          },
          {
            "q": "支持哪些电脑？",
            "a": "Windows 10 或 11 x64、Apple Silicon Mac，以及测试版的 Ubuntu 22.04 及以上。"
          },
          {
            "q": "录音会上传吗？",
            "a": "开发者称不会；应用会下载模型，每日版本检查可以关闭。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想要带术语表和本地摘要的免费开源转写工具，可以考虑它。长会议的本地摘要可能漏掉中间部分，请同时核对转写稿。PromptQuorum 未做过测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[KOIYAL 产品页面](https://koiyal.com/tools/local-transcriber), 2027年1月1日查阅.",
          "[GitHub 仓库](https://github.com/KOIYAL/local-transcriber), 2027年1月1日查阅.",
          "[GitHub 发布页](https://github.com/KOIYAL/local-transcriber/releases), 2027年1月1日查阅.",
          "[modelshelf 库](https://github.com/KOIYAL/modelshelf), 2027年1月1日查阅.",
          "[KOIYAL 隐私政策](https://koiyal.com/footer/privacy), 2027年1月1日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Vibe 评测介绍](/zh/power-local-llm/vibe-transcribe-review)",
          "[Meetily 评测介绍](/zh/power-local-llm/meetily-review)",
          "[最佳本地 AI 会议纪要应用](/zh/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-ar.webp",
    "title": "مراجعة Local Transcriber: مجاني ومفتوح المصدر مع مسرد",
    "seoTitle": "Local Transcriber: تفريغ مجاني مع مسرد للأسماء والمصطلحات",
    "intro": "Local Transcriber تطبيق مجاني مفتوح المصدر للتفريغ والتلخيص من KOIYAL، وهي شركة في نيغاتا باليابان. الإصدار الحالي 0.7.3 الصادر في 26 أكتوبر 2026. تستند هذه المراجعة إلى [صفحة المنتج](https://koiyal.com/tools/local-transcriber) و[المستودع](https://github.com/KOIYAL/local-transcriber)، ولم يثبّت PromptQuorum التطبيق ولم يشغّله.",
    "metaDescription": "Local Transcriber تطبيق AGPL مجاني يحوّل التسجيلات إلى نص وملخصات على Windows أو Mac أو Linux، مع مسرد للأسماء والمصطلحات.",
    "twitterDescription": "Local Transcriber تطبيق AGPL مجاني يحوّل التسجيلات إلى نص وملخصات على Windows أو Mac أو Linux، مع مسرد للأسماء والمصطلحات.",
    "audience": "من يريد تفريغاً مجانياً مفتوح المصدر يبقى على حاسوبه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Local Transcriber",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح Local Transcriber تسجيل الأسماء والمصطلحات ليستعين بها نموذج الكلام في التسجيلات الطويلة.** التطبيق برخصة AGPL-3.0، وتقول KOIYAL إن شيئاً من تسجيلاتك لا يُرسل.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يوجد تطبيق مجاني مفتوح المصدر يفرّغ ويلخّص على حاسوبك؟",
        "answer": "يقوم Local Transcriber بالأمرين بحسب المشروع: faster-whisper للنص ونموذج محلي للملخص.",
        "bullets": [
          "يُختار نموذج الكلام بحسب ذاكرة الحاسوب.",
          "نسخة Mac غير موقَّعة فيمنعها النظام عند أول تشغيل.",
          "نسخة Linux تجريبية."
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
        "label": "قبل تثبيت Local Transcriber",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل Local Transcriber",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
      },
      {
        "label": "الخصوصية والاتصال بالشبكة",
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
        "label": "مقالات ذات صلة",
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
            "text": "Local Transcriber تطبيق مكتبي مجاني برخصة AGPL-3.0 للتفريغ والتلخيص على Windows وأجهزة Mac بمعالجات Apple Silicon وLinux."
          },
          {
            "type": "plain-terms",
            "text": "سجّل أو أضف ملفاً فيكتب الحاسوب النص وملخصاً."
          }
        ],
        "items": [
          "المطوّر: KOIYAL في نيغاتا باليابان.",
          "الإصدار 0.7.3 بتاريخ 26 أكتوبر 2026.",
          "مجاني برخصة AGPL-3.0.",
          "الواجهة باليابانية والإنجليزية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum تطبيق Local Transcriber ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Local Transcriber",
        "content": "**اعرف ثلاثة قيود أولاً: ملخصات التسجيلات الطويلة، ونسخة Mac غير الموقَّعة، ونسخة Linux التجريبية.**",
        "items": [
          "مع نموذج لغوي محلي يُبقي الكود بداية النص الطويل جداً ونهايته ويقتطع الوسط ليلائم سياق 8,192 رمزاً.",
          "تنزيل Mac غير موقَّع، وتسمح به بخيار «الفتح على أي حال» ضمن الخصوصية والأمن.",
          "يقول المطوّر إن واجهة Linux لم تُختبر على أجهزة فعلية، وإن الملخصات مخفية فيها عادةً.",
          "تمييز المتحدثين ميزة تجريبية تحتاج إلى 8 GB من RAM أو أكثر."
        ],
        "note": "قُرئ في 1 يناير 2027؛ لم يثبّت PromptQuorum تطبيق Local Transcriber ولم يختبره."
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "ماذا يفعل Local Transcriber",
        "content": [
          "**يعتمد التفريغ على faster-whisper ويتبع حجم النموذج الذاكرة:** Tiny دون 8 GB، وBase حتى 16 GB، وSmall حتى 32 GB، وTurbo فوق ذلك.",
          "تستخدم الملخصات Apple Intelligence على أجهزة Mac المدعومة، وإلا فنموذج GGUF محلي تختاره مكتبة [modelshelf](https://github.com/KOIYAL/modelshelf) الخاصة بالمطوّر."
        ],
        "items": [
          "**التسجيل:** الميكروفون داخل التطبيق، وصوت الحاسوب اختيارياً على Windows وmacOS 14.2 فأحدث ومتوقف افتراضياً.",
          "**المسرد:** حتى 500 حرف من الأسماء والمصطلحات.",
          "**المتحدثون:** تسميات مثل المتحدث 1 و2 بتنزيل إضافي نحو 46.6 MB.",
          "**التصدير:** TXT وSRT وVTT وJSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**النسخ الجاهزة مرفقة في [إصدارات GitHub](https://github.com/KOIYAL/local-transcriber/releases).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "ملف ZIP محمول، 292.6 MB، Windows 10 أو 11 x64"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "DMG، 232 MB، Apple Silicon، غير موقَّع"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "نسخة تجريبية، 307.6 MB، Ubuntu 22.04 فأحدث x86_64"
          },
          {
            "الخيار": "المصدر",
            "طريقة الحصول عليه": "[المستودع](https://github.com/KOIYAL/local-transcriber)، AGPL-3.0"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "تُنزَّل نماذج الكلام واللغة عند أول استخدام."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**التطبيق مجاني ولا تعرض صفحته خطة مدفوعة.**"
        ],
        "items": [
          "الشيفرة منشورة برخصة AGPL-3.0.",
          "من يعدّل البرنامج ويقدّمه لغيره تلزمه AGPL بمشاركة الشيفرة.",
          "المعالجة تتم على حاسوبك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**تقول KOIYAL إن الصوت والنصوص والملخصات لا تُرسل.**"
        ],
        "items": [
          "تُستخدم الشبكة لتنزيل النماذج.",
          "يتحقق التطبيق من GitHub مرة يومياً بحثاً عن إصدار جديد، ويوقف ذلك الإعداد LT_UPDATE_CHECK=off.",
          "[سياسة الخصوصية](https://koiyal.com/footer/privacy) للشركة تخص موقعها وخدماتها.",
          "قبل تسجيل أي محادثة احصل على موافقة المشاركين، فالقواعد تختلف من بلد إلى آخر."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يريد شيفرة يمكن قراءتها دون حساب.**",
          "**التسجيلات المليئة بالأسماء والمصطلحات المتخصصة.**",
          "**لا يناسب Mac بمعالج Intel أو الترجمة الفورية أو من يشترط تطبيق Mac موقَّعاً.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**عناصر أخرى مفتوحة المصدر للمهمة نفسها.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "تفريغ ملفات الصوت والفيديو"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "مساعد اجتماعات بتفريغ مباشر"
          },
          {
            "التطبيق": "[Minutes](/ar/power-local-llm/minutes-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "ذاكرة اجتماعات مبنية على التفريغ المحلي"
          },
          {
            "التطبيق": "Local Transcriber",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "تسجيل أو إضافة ملفات ثم تفريغ وتلخيص"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Local Transcriber مجاني؟",
            "a": "نعم، مجاني وبرخصة AGPL-3.0."
          },
          {
            "q": "على أي الحواسيب يعمل؟",
            "a": "Windows 10 أو 11 x64 وMac بمعالج Apple Silicon، وبنسخة تجريبية Ubuntu 22.04 فأحدث."
          },
          {
            "q": "هل يرفع التسجيلات؟",
            "a": "بحسب المطوّر لا؛ ينزّل النماذج ويمكن إيقاف التحقق اليومي من الإصدارات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Local Transcriber النظر إن أردت تفريغاً مجانياً مفتوح المصدر مع قائمة مصطلحات وملخصات محلية. قد يفقد الملخص المحلي وسط الاجتماعات الطويلة فاقرأ النص أيضاً. ولم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج KOIYAL](https://koiyal.com/tools/local-transcriber), قُرئ في 1 يناير 2027.",
          "[مستودع GitHub](https://github.com/KOIYAL/local-transcriber), قُرئ في 1 يناير 2027.",
          "[إصدارات GitHub](https://github.com/KOIYAL/local-transcriber/releases), قُرئ في 1 يناير 2027.",
          "[مكتبة modelshelf](https://github.com/KOIYAL/modelshelf), قُرئ في 1 يناير 2027.",
          "[سياسة خصوصية KOIYAL](https://koiyal.com/footer/privacy), قُرئ في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review)",
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review)",
          "[أفضل تطبيقات محاضر الاجتماعات بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://koiyal.com/tools/local-transcriber",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/local-transcriber-review-hero-ko.webp",
    "title": "Local Transcriber 리뷰: 용어집을 갖춘 무료 오픈소스 앱",
    "seoTitle": "Local Transcriber: 용어집 갖춘 무료 전사 앱",
    "intro": "Local Transcriber는 일본 니가타의 KOIYAL이 공개한 무료 오픈소스 전사·요약 앱입니다. 현재 버전은 2026년 10월 26일에 나온 0.7.3입니다. 이 글은 [제품 페이지](https://koiyal.com/tools/local-transcriber)와 [저장소](https://github.com/KOIYAL/local-transcriber)를 바탕으로 하며 PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Local Transcriber는 Windows, Mac, Linux에서 녹음을 텍스트와 요약으로 바꾸는 무료 AGPL 앱입니다. 이름과 전문 용어를 용어집에 등록할 수 있습니다.",
    "twitterDescription": "Local Transcriber는 Windows, Mac, Linux에서 녹음을 텍스트와 요약으로 바꾸는 무료 AGPL 앱입니다. 이름과 전문 용어를 용어집에 등록할 수 있습니다.",
    "audience": "컴퓨터 안에서 끝나는 무료 오픈소스 전사 도구를 찾는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Local Transcriber 리뷰",
    "targetKeywords": [
      "local transcriber",
      "local transcriber review",
      "koiyal local transcriber",
      "free open source transcription app",
      "offline transcription japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Local Transcriber는 이름과 전문 용어를 등록해 긴 녹음에서도 음성 모델이 참고하게 할 수 있습니다.** AGPL-3.0 라이선스이며 KOIYAL은 녹음 내용을 어디에도 보내지 않는다고 밝힙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "내 컴퓨터에서 전사와 요약을 하는 무료 오픈소스 앱이 있습니까?",
        "answer": "프로젝트 설명에 따르면 Local Transcriber는 둘 다 합니다. 전사는 faster-whisper, 요약은 로컬 모델을 씁니다.",
        "bullets": [
          "음성 모델은 메모리 용량에 따라 선택됩니다.",
          "Mac 빌드는 서명되지 않아 처음에는 macOS가 차단합니다.",
          "Linux 빌드는 시험판입니다."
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
        "label": "Local Transcriber 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Local Transcriber의 기능",
        "anchor": "what-is-local-transcriber"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "개인정보와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안 비교",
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
        "label": "함께 읽기",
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
            "text": "Local Transcriber는 Windows, Apple Silicon Mac, Linux에서 전사와 요약을 하는 무료 AGPL-3.0 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음하거나 파일을 추가하면 컴퓨터가 텍스트와 요약을 씁니다."
          }
        ],
        "items": [
          "개발사: KOIYAL(일본 니가타).",
          "버전 0.7.3, 2026년 10월 26일 공개.",
          "무료, AGPL-3.0 라이선스.",
          "화면 언어는 일본어와 영어."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 1일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 Local Transcriber을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Local Transcriber 설치 전 확인 사항",
        "content": "**긴 녹음의 요약, 서명되지 않은 Mac 빌드, 시험판인 Linux 빌드라는 세 가지 제한을 먼저 확인하십시오.**",
        "items": [
          "로컬 언어 모델로 요약할 때 아주 긴 전사문은 앞뒤를 남기고 가운데를 잘라 8,192토큰 문맥에 맞춥니다.",
          "Mac 다운로드는 서명되지 않았으므로 개인정보 보호 및 보안에서 \"그래도 열기\"로 허용합니다.",
          "개발사에 따르면 Linux 화면은 실제 장비에서 확인되지 않았고 요약은 보통 숨겨집니다.",
          "화자 구분은 실험 기능이며 RAM 8GB 이상이 필요합니다."
        ],
        "note": "2027년 1월 1일 확인. PromptQuorum은 Local Transcriber을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-local-transcriber",
        "title": "Local Transcriber의 기능",
        "content": [
          "**전사에는 faster-whisper를 쓰며 모델 크기는 메모리에 따라 정해집니다.** 8GB 미만은 Tiny, 16GB까지는 Base, 32GB까지는 Small, 그 이상은 Turbo입니다.",
          "요약은 지원되는 Mac에서는 Apple Intelligence, 그 밖에는 개발사의 [modelshelf](https://github.com/KOIYAL/modelshelf) 라이브러리가 고른 로컬 GGUF 모델을 씁니다."
        ],
        "items": [
          "**녹음:** 앱에서 마이크 녹음. 컴퓨터 소리는 Windows와 macOS 14.2 이상에서 선택 사항이며 기본은 꺼짐.",
          "**용어집:** 이름과 용어 500자까지.",
          "**화자:** 화자 1, 화자 2 식으로 표시하며 약 46.6MB를 추가로 받습니다.",
          "**내보내기:** TXT, SRT, VTT, JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**빌드는 [GitHub 릴리스](https://github.com/KOIYAL/local-transcriber/releases)에 있습니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "Windows",
            "받는 곳": "설치 없는 ZIP, 292.6MB, Windows 10·11 x64"
          },
          {
            "방법": "macOS",
            "받는 곳": "DMG, 232MB, Apple Silicon, 서명 없음"
          },
          {
            "방법": "Linux",
            "받는 곳": "시험판, 307.6MB, Ubuntu 22.04 이상 x86_64"
          },
          {
            "방법": "소스",
            "받는 곳": "[저장소](https://github.com/KOIYAL/local-transcriber), AGPL-3.0"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[koiyal.com/tools/local-transcriber](https://koiyal.com/tools/local-transcriber)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[koiyal.com/footer/privacy](https://koiyal.com/footer/privacy)"
          }
        ],
        "note": "음성·언어 모델은 처음 사용할 때 따로 내려받습니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**앱은 무료이며 제품 페이지에 유료 요금제가 없습니다.**"
        ],
        "items": [
          "소스 코드는 AGPL-3.0으로 공개되어 있습니다.",
          "수정해 다른 사람에게 제공하면 AGPL에 따라 소스를 공개해야 합니다.",
          "처리는 본인 컴퓨터에서 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**KOIYAL은 음성, 전사문, 요약을 보내지 않는다고 설명합니다.**"
        ],
        "items": [
          "네트워크는 모델 내려받기에 씁니다.",
          "하루 한 번 GitHub에서 새 버전을 확인하며 LT_UPDATE_CHECK=off로 끌 수 있습니다.",
          "회사의 [개인정보 처리방침](https://koiyal.com/footer/privacy)은 웹사이트와 서비스를 대상으로 합니다.",
          "대화를 녹음하기 전에 참여자의 동의를 받으십시오. 규정은 국가마다 다릅니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**코드를 볼 수 있고 계정이 필요 없는 앱을 원하는 분.**",
          "**이름과 전문 용어가 많은 녹음을 전사하는 분.**",
          "**Intel Mac 사용자, 실시간 자막이나 서명된 Mac 앱이 필요한 분에게는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**같은 용도의 다른 오픈소스 항목입니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "음성·영상 파일 전사"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "실시간 전사 회의 도우미"
          },
          {
            "앱": "[Minutes](/ko/power-local-llm/minutes-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "로컬 전사 기반 회의 메모리"
          },
          {
            "앱": "Local Transcriber",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "녹음 또는 파일 추가, 전사, 요약"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "무료입니까?",
            "a": "네. 무료이며 AGPL-3.0 라이선스입니다."
          },
          {
            "q": "어떤 컴퓨터에서 됩니까?",
            "a": "Windows 10·11 x64, Apple Silicon Mac, 그리고 시험판으로 Ubuntu 22.04 이상입니다."
          },
          {
            "q": "녹음이 업로드됩니까?",
            "a": "개발사에 따르면 아닙니다. 모델은 내려받으며 매일의 버전 확인은 끌 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "용어 목록과 로컬 요약을 갖춘 무료 오픈소스 전사를 원한다면 살펴볼 만합니다. 긴 회의는 로컬 요약에서 중간 부분이 빠질 수 있으니 전사문도 확인하십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[KOIYAL 제품 페이지](https://koiyal.com/tools/local-transcriber), 2027년 1월 1일 확인.",
          "[GitHub 저장소](https://github.com/KOIYAL/local-transcriber), 2027년 1월 1일 확인.",
          "[GitHub 릴리스](https://github.com/KOIYAL/local-transcriber/releases), 2027년 1월 1일 확인.",
          "[modelshelf 라이브러리](https://github.com/KOIYAL/modelshelf), 2027년 1월 1일 확인.",
          "[KOIYAL 개인정보 처리방침](https://koiyal.com/footer/privacy), 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review)",
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review)",
          "[최고의 로컬 AI 회의록 앱](/ko/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
