// Fully Local Transcribe (完全ローカル文字起こし) Review: offline transcription for Windows (Hoshimono Design, Tokyo)
// Slug: fully-local-transcribe-review
// Sources (read 2027-01-01, no hands-on testing): fullylocaltranscribe.com (ja, en), download, pricing, news, summary guide, privacy, legal pages.
// Fact file: docs/name-search-facts/fully-local-transcribe.md
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "nugget": {
      "angle": "the Windows version runs from an unzipped folder, without installation or a graphics card",
      "fact": "The maker says the ZIP download is unzipped and started directly, with no installation or administrator rights, and that no GPU is needed.",
      "sourceUrl": "https://fullylocaltranscribe.com/download.html",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-en.webp",
    "title": "Fully Local Transcribe Review: Unzip and Transcribe on Windows",
    "seoTitle": "Fully Local Transcribe Review: Unzip and Transcribe",
    "intro": "Fully Local Transcribe (Japanese name 完全ローカル文字起こし) is a Windows transcription app from Hoshimono Design, a sole proprietor in Tokyo. The current version is 5.4.0, released on December 31, 2026. This review rests on the maker’s [English](https://fullylocaltranscribe.com/en/) and Japanese pages; PromptQuorum has not installed or run the app.",
    "metaDescription": "Fully Local Transcribe turns recordings into text on a Windows PC, with no GPU or installer needed. Ten languages, speaker labels and local summaries.",
    "twitterDescription": "Fully Local Transcribe turns recordings into text on a Windows PC, with no GPU or installer needed. Ten languages, speaker labels and local summaries.",
    "audience": "Windows users who transcribe interviews or meetings and may not send the audio to a cloud service.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Fully Local Transcribe Review",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fully Local Transcribe runs from an unzipped folder: no installer, no administrator rights and no graphics card.** According to the maker, audio and text stay on the Windows PC unless you set up email or Notion delivery yourself.",
    "quickAnswerTop": {
      "en": {
        "question": "Can you transcribe on a Windows PC without a graphics card?",
        "answer": "Yes, according to the maker: the app runs on the processor, and an NVIDIA GPU pack is optional.",
        "bullets": [
          "The stated minimum is 8 GB of RAM and four processor cores.",
          "The standard download is about 2.39 GB.",
          "What is free depends on who you are and where you use it."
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
        "label": "Before You Install Fully Local Transcribe",
        "anchor": "before-you-install"
      },
      {
        "label": "What Fully Local Transcribe Does",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "Fully Local Transcribe is a proprietary Windows app that transcribes, separates speakers and summarises on your own PC."
          },
          {
            "type": "plain-terms",
            "text": "Unzip the folder, start the program, and record or add a file to get text."
          }
        ],
        "items": [
          "Maker: Hoshimono Design, Tokyo.",
          "Version 5.4.0, released December 31, 2026.",
          "Windows 10 or 11, 64-bit; also in the Microsoft Store.",
          "Ten transcription languages; interface in Japanese and English."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 1, 2027. PromptQuorum has not installed, run or tested Fully Local Transcribe."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Fully Local Transcribe",
        "content": "**Read the licence terms for your own case first: the Japanese and English pages do not offer the same thing.**",
        "items": [
          "The Japanese pages make private personal use free, but speaker separation, AI summaries, AI chat and vocabulary learning run for two weeks only.",
          "The English pages offer licences for business or professional use outside Japan, with a 14-day trial, and also mention a free Store version.",
          "The program file has a Japanese name, and Windows may show a protection warning on first start, the maker says.",
          "Reserve about 8 GB of disk space while unzipping, or 18 GB for the edition with summaries."
        ],
        "note": "Read on January 1, 2027; PromptQuorum has not installed or tested Fully Local Transcribe."
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "What Fully Local Transcribe Does",
        "content": [
          "**The app transcribes with faster-whisper large-v3-turbo and adds speaker separation and custom vocabulary.** It records the microphone together with the computer’s sound.",
          "Summaries and AI chat use Gemma 4 models through llama.cpp, according to the [summary guide](https://fullylocaltranscribe.com/local-ai-summary-guide.html)."
        ],
        "items": [
          "**Languages:** Japanese, English, Korean, Chinese, Norwegian, Danish, Swedish, German, French and Spanish, with automatic detection of one language per file.",
          "**Export:** TXT, Word, SRT, VTT, CSV, Markdown and JSON.",
          "**Vocabulary:** learns words from your corrections.",
          "**Optional:** a larger transcription model for PCs with 16 GB or more."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**There are two routes, the ZIP from the maker and the Microsoft Store.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Standard ZIP",
            "How to get it": "[Download page](https://fullylocaltranscribe.com/download.html), about 2.39 GB, unzip and start"
          },
          {
            "Option": "Summary edition",
            "How to get it": "Same page, about 7.2 GB"
          },
          {
            "Option": "Microsoft Store",
            "How to get it": "[Store listing](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), updated by the Store, without the GPU pack"
          },
          {
            "Option": "GPU pack",
            "How to get it": "Optional, about 1.27 GB, for NVIDIA cards"
          },
          {
            "Option": "Website",
            "How to get it": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "The maker recommends 16 GB of RAM and eight cores; 8 GB and four cores are the minimum."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**Prices are charged in yen and differ between the Japanese and English pages.**"
        ],
        "items": [
          "English page, business use outside Japan: ¥7,800 a year or ¥23,400 once, per user on up to two PCs, after a 14-day trial.",
          "Japanese page, business use: ¥500 a month, ¥5,000 a year or ¥15,000 once.",
          "Japanese page, private personal use: free transcription, recording and export without a limit; several AI features only for the first two weeks."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The maker says audio and text are not sent anywhere unless you set up email or Notion delivery.**"
        ],
        "items": [
          "The app checks the licence and looks for updates when you ask; automatic checks are off by default.",
          "Speech and language models run on the PC.",
          "Details are in the [privacy policy](https://fullylocaltranscribe.com/privacy.html), revised December 31, 2026.",
          "Before recording a conversation, get the participants’ consent; the rules differ between countries."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows users on office PCs where installing software needs an administrator.**",
          "**People transcribing Japanese or one of the other nine languages from files or meetings.**",
          "**Not for Mac or Linux, live captions, or recordings that switch between languages.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**Other directory entries that transcribe on the computer.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[TranscribeIt](/power-local-llm/transcribeit-review)",
            "Platforms": "Windows",
            "Main job": "Windows transcription with a local focus"
          },
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Open-source transcription of audio and video files"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Open-source meeting assistant with live transcription"
          },
          {
            "App": "Fully Local Transcribe",
            "Platforms": "Windows",
            "Main job": "Record or import, transcribe, summarise on Windows"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does it transcribe?",
            "a": "The maker lists Japanese, English, Korean, Chinese, Norwegian, Danish, Swedish, German, French and Spanish."
          },
          {
            "q": "Is it free?",
            "a": "In part. The Japanese pages make private personal use free with time-limited AI features; business use needs a paid licence."
          },
          {
            "q": "Does it need the internet?",
            "a": "The maker says transcription runs offline; licence checks and updates use the network."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Fully Local Transcribe suits a Windows PC where you want local transcription without installing anything or owning a GPU. Check which licence terms apply to you before relying on the AI features. The maker’s accuracy figures are its own, and PromptQuorum has not tested the app."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Maker’s English page](https://fullylocaltranscribe.com/en/), read January 1, 2027.",
          "[Maker’s Japanese page](https://fullylocaltranscribe.com/), read January 1, 2027.",
          "[Download page and changelog](https://fullylocaltranscribe.com/download.html), read January 1, 2027.",
          "[Japanese pricing page](https://fullylocaltranscribe.com/pricing.html), read January 1, 2027.",
          "[Release news](https://fullylocaltranscribe.com/news.html), read January 1, 2027.",
          "[Local AI summary guide](https://fullylocaltranscribe.com/local-ai-summary-guide.html), read January 1, 2027.",
          "[Privacy policy](https://fullylocaltranscribe.com/privacy.html), read January 1, 2027.",
          "[Legal notice](https://fullylocaltranscribe.com/legal.html), read January 1, 2027.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), read January 1, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[TranscribeIt Review](/power-local-llm/transcribeit-review)",
          "[Vibe Review](/power-local-llm/vibe-transcribe-review)",
          "[Best local AI meeting notes apps](/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Fully Local Transcribe Review: Unzip and Transcribe on Windows",
      "description": "Fully Local Transcribe turns recordings into text on a Windows PC, with no GPU or installer needed. Ten languages, speaker labels and local summaries.",
      "url": "https://www.promptquorum.com/power-local-llm/fully-local-transcribe-review",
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
          "name": "Fully Local Transcribe"
        },
        {
          "@type": "Thing",
          "name": "Hoshimono Design"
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
        "@id": "https://www.promptquorum.com/power-local-llm/fully-local-transcribe-review"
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
          "name": "Fully Local Transcribe Review",
          "item": "https://www.promptquorum.com/power-local-llm/fully-local-transcribe-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-de.webp",
    "title": "Fully Local Transcribe: entpacken und unter Windows transkribieren",
    "seoTitle": "Fully Local Transcribe: entpacken und transkribieren",
    "intro": "Fully Local Transcribe (japanisch 完全ローカル文字起こし) ist eine Transkriptions-App für Windows von Hoshimono Design, einem Einzelunternehmen in Tokio. Aktuell ist Version 5.4.0 vom 31. Dezember 2026. Grundlage sind die [englischen](https://fullylocaltranscribe.com/en/) und japanischen Seiten des Herstellers; PromptQuorum hat die App weder installiert noch ausgeführt.",
    "metaDescription": "Fully Local Transcribe wandelt Aufnahmen auf dem Windows-PC in Text, ohne Grafikkarte und Installer. Zehn Sprachen, Sprechertrennung, Zusammenfassungen.",
    "twitterDescription": "Fully Local Transcribe wandelt Aufnahmen auf dem Windows-PC in Text, ohne Grafikkarte und Installer. Zehn Sprachen, Sprechertrennung, Zusammenfassungen.",
    "audience": "Windows-Nutzer, die Interviews oder Besprechungen transkribieren und den Ton nicht in die Cloud geben dürfen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Fully Local Transcribe im Test-Überblick",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fully Local Transcribe startet aus einem entpackten Ordner: ohne Installer, ohne Administratorrechte und ohne Grafikkarte.** Laut Hersteller bleiben Ton und Text auf dem PC, sofern Sie nicht selbst den Versand per E-Mail oder an Notion einrichten.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann man auf einem Windows-PC ohne Grafikkarte transkribieren?",
        "answer": "Ja, laut Hersteller läuft die App auf dem Prozessor; ein NVIDIA-GPU-Paket ist optional.",
        "bullets": [
          "Als Minimum werden 8 GB RAM und vier Prozessorkerne genannt.",
          "Der Standarddownload ist etwa 2,39 GB groß.",
          "Was kostenlos ist, hängt davon ab, wer Sie sind und wo Sie die App nutzen."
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
        "label": "Vor der Installation von Fully Local Transcribe",
        "anchor": "before-you-install"
      },
      {
        "label": "Was Fully Local Transcribe macht",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "Fully Local Transcribe ist eine proprietäre Windows-App, die auf dem eigenen PC transkribiert, Sprecher trennt und zusammenfasst."
          },
          {
            "type": "plain-terms",
            "text": "Ordner entpacken, Programm starten, aufnehmen oder Datei hinzufügen."
          }
        ],
        "items": [
          "Hersteller: Hoshimono Design, Tokio.",
          "Version 5.4.0 vom 31. Dezember 2026.",
          "Windows 10 oder 11 (64 Bit), auch im Microsoft Store.",
          "Zehn Transkriptionssprachen; Oberfläche Japanisch und Englisch."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 1. Januar 2027. PromptQuorum hat Fully Local Transcribe weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Fully Local Transcribe",
        "content": "**Lesen Sie zuerst die Lizenzbedingungen für Ihren Fall: Die japanischen und englischen Seiten bieten nicht dasselbe an.**",
        "items": [
          "Laut japanischer Seite ist die private Nutzung kostenlos, doch Sprechertrennung, KI-Zusammenfassungen, KI-Chat und Wortschatzlernen laufen nur zwei Wochen.",
          "Die englische Seite bietet Lizenzen für berufliche Nutzung außerhalb Japans mit 14 Tagen Test an und nennt zugleich eine kostenlose Store-Version.",
          "Die Programmdatei hat einen japanischen Namen; beim ersten Start kann Windows laut Hersteller eine Schutzwarnung zeigen.",
          "Planen Sie beim Entpacken etwa 8 GB Speicherplatz ein, für die Ausgabe mit Zusammenfassungen 18 GB."
        ],
        "note": "Gelesen am 1. Januar 2027; PromptQuorum hat Fully Local Transcribe nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "Was Fully Local Transcribe macht",
        "content": [
          "**Die App transkribiert mit faster-whisper large-v3-turbo und bietet Sprechertrennung und eigenes Vokabular.** Sie nimmt Mikrofon und Computerton auf.",
          "Zusammenfassungen und KI-Chat nutzen laut [Anleitung](https://fullylocaltranscribe.com/local-ai-summary-guide.html) Gemma-4-Modelle über llama.cpp."
        ],
        "items": [
          "**Sprachen:** Japanisch, Englisch, Koreanisch, Chinesisch, Norwegisch, Dänisch, Schwedisch, Deutsch, Französisch und Spanisch, mit automatischer Erkennung einer Sprache je Datei.",
          "**Export:** TXT, Word, SRT, VTT, CSV, Markdown und JSON.",
          "**Vokabular:** lernt Begriffe aus Ihren Korrekturen.",
          "**Optional:** ein größeres Transkriptionsmodell für PCs ab 16 GB."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Es gibt zwei Wege: die ZIP-Datei des Herstellers und den Microsoft Store.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "Standard-ZIP",
            "So bekommen Sie sie": "[Downloadseite](https://fullylocaltranscribe.com/download.html), etwa 2,39 GB, entpacken und starten"
          },
          {
            "Variante": "Ausgabe mit Zusammenfassungen",
            "So bekommen Sie sie": "Gleiche Seite, etwa 7,2 GB"
          },
          {
            "Variante": "Microsoft Store",
            "So bekommen Sie sie": "[Store-Eintrag](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), Updates über den Store, ohne GPU-Paket"
          },
          {
            "Variante": "GPU-Paket",
            "So bekommen Sie sie": "Optional, etwa 1,27 GB, für NVIDIA-Karten"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "Empfohlen werden 16 GB RAM und acht Kerne; 8 GB und vier Kerne sind das Minimum."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**Abgerechnet wird in Yen, und japanische und englische Seite unterscheiden sich.**"
        ],
        "items": [
          "Englische Seite, berufliche Nutzung außerhalb Japans: ¥7.800 pro Jahr oder ¥23.400 einmalig je Person auf bis zu zwei PCs, nach 14 Tagen Test.",
          "Japanische Seite, geschäftliche Nutzung: ¥500 pro Monat, ¥5.000 pro Jahr oder ¥15.000 einmalig.",
          "Japanische Seite, private Nutzung: Transkription, Aufnahme und Export unbegrenzt kostenlos; mehrere KI-Funktionen nur in den ersten zwei Wochen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Laut Hersteller werden Ton und Text nirgendwohin gesendet, außer Sie richten E-Mail- oder Notion-Versand ein.**"
        ],
        "items": [
          "Die App prüft die Lizenz und sucht auf Wunsch nach Updates; die automatische Suche ist standardmäßig aus.",
          "Sprach- und Textmodelle laufen auf dem PC.",
          "Einzelheiten stehen in der [Datenschutzerklärung](https://fullylocaltranscribe.com/privacy.html), Stand 31. Dezember 2026.",
          "Holen Sie vor einer Aufnahme die Einwilligung der Beteiligten ein; die Regeln unterscheiden sich je nach Land."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Windows-Nutzer an Büro-PCs, auf denen Installationen Adminrechte verlangen.**",
          "**Alle, die Japanisch oder eine der neun anderen Sprachen aus Dateien oder Besprechungen transkribieren.**",
          "**Nicht für Mac oder Linux, Live-Untertitel oder Aufnahmen mit Sprachwechseln.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Weitere Einträge im Verzeichnis, die auf dem Rechner transkribieren.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[TranscribeIt](/de/power-local-llm/transcribeit-review)",
            "Plattformen": "Windows",
            "Hauptaufgabe": "Windows-Transkription mit lokalem Schwerpunkt"
          },
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Open-Source-Transkription von Audio- und Videodateien"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Open-Source-Meeting-Assistent mit Live-Transkription"
          },
          {
            "App": "Fully Local Transcribe",
            "Plattformen": "Windows",
            "Hauptaufgabe": "Aufnehmen oder importieren, transkribieren, zusammenfassen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen werden transkribiert?",
            "a": "Der Hersteller nennt Japanisch, Englisch, Koreanisch, Chinesisch, Norwegisch, Dänisch, Schwedisch, Deutsch, Französisch und Spanisch."
          },
          {
            "q": "Ist die App kostenlos?",
            "a": "Teilweise. Laut japanischer Seite ist die private Nutzung mit zeitlich begrenzten KI-Funktionen kostenlos; berufliche Nutzung braucht eine Lizenz."
          },
          {
            "q": "Braucht sie Internet?",
            "a": "Laut Hersteller läuft die Transkription offline; Lizenzprüfung und Updates nutzen das Netz."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Fully Local Transcribe passt zu Windows-PCs, auf denen ohne Installation und ohne Grafikkarte lokal transkribiert werden soll. Klären Sie, welche Lizenzbedingungen für Sie gelten, bevor Sie sich auf die KI-Funktionen verlassen. Genauigkeitsangaben stammen vom Hersteller; PromptQuorum hat die App nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Englische Herstellerseite](https://fullylocaltranscribe.com/en/), gelesen am 1. Januar 2027.",
          "[Japanische Herstellerseite](https://fullylocaltranscribe.com/), gelesen am 1. Januar 2027.",
          "[Downloadseite und Änderungsprotokoll](https://fullylocaltranscribe.com/download.html), gelesen am 1. Januar 2027.",
          "[Japanische Preisseite](https://fullylocaltranscribe.com/pricing.html), gelesen am 1. Januar 2027.",
          "[Neuigkeiten zu Versionen](https://fullylocaltranscribe.com/news.html), gelesen am 1. Januar 2027.",
          "[Anleitung zu lokalen KI-Zusammenfassungen](https://fullylocaltranscribe.com/local-ai-summary-guide.html), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://fullylocaltranscribe.com/privacy.html), gelesen am 1. Januar 2027.",
          "[Impressum](https://fullylocaltranscribe.com/legal.html), gelesen am 1. Januar 2027.",
          "[Eintrag im Microsoft Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[TranscribeIt im Test-Überblick](/de/power-local-llm/transcribeit-review)",
          "[Vibe im Test-Überblick](/de/power-local-llm/vibe-transcribe-review)",
          "[Die besten lokalen KI-Apps für Besprechungsnotizen](/de/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-fr.webp",
    "title": "Fully Local Transcribe : décompressez et transcrivez sous Windows",
    "seoTitle": "Fully Local Transcribe : décompressez et démarrez",
    "intro": "Fully Local Transcribe (en japonais 完全ローカル文字起こし) est une application de transcription pour Windows de Hoshimono Design, entreprise individuelle à Tokyo. La version actuelle est la 5.4.0, publiée le 31 décembre 2026. Cette présentation s’appuie sur les pages [anglaises](https://fullylocaltranscribe.com/en/) et japonaises de l’éditeur ; PromptQuorum n’a ni installé ni lancé l’application.",
    "metaDescription": "Fully Local Transcribe transforme vos enregistrements en texte sur un PC Windows, sans carte graphique ni installateur. Dix langues et résumés locaux.",
    "twitterDescription": "Fully Local Transcribe transforme vos enregistrements en texte sur un PC Windows, sans carte graphique ni installateur. Dix langues et résumés locaux.",
    "audience": "Les utilisateurs de Windows qui transcrivent entretiens ou réunions sans pouvoir envoyer l’audio dans le cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Fully Local Transcribe",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fully Local Transcribe se lance depuis un dossier décompressé : sans installateur, sans droits d’administrateur ni carte graphique.** Selon l’éditeur, audio et texte restent sur le PC, sauf si vous configurez vous-même l’envoi par e-mail ou vers Notion.",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on transcrire sur un PC Windows sans carte graphique ?",
        "answer": "Oui, selon l’éditeur : l’application tourne sur le processeur, le module GPU NVIDIA étant facultatif.",
        "bullets": [
          "Le minimum annoncé est de 8 Go de RAM et quatre cœurs.",
          "Le téléchargement standard pèse environ 2,39 Go.",
          "La gratuité dépend de qui vous êtes et du pays d’utilisation."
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
        "label": "Avant d’installer Fully Local Transcribe",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait Fully Local Transcribe",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "Fully Local Transcribe est une application Windows propriétaire qui transcrit, sépare les locuteurs et résume sur votre PC."
          },
          {
            "type": "plain-terms",
            "text": "Décompressez le dossier, lancez le programme, enregistrez ou ajoutez un fichier."
          }
        ],
        "items": [
          "Éditeur : Hoshimono Design, Tokyo.",
          "Version 5.4.0, publiée le 31 décembre 2026.",
          "Windows 10 ou 11 64 bits, aussi sur le Microsoft Store.",
          "Dix langues de transcription ; interface en japonais et en anglais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 1 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé Fully Local Transcribe."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Fully Local Transcribe",
        "content": "**Lisez d’abord les conditions qui vous concernent : les pages japonaises et anglaises ne proposent pas la même chose.**",
        "items": [
          "Les pages japonaises offrent la gratuité pour un usage privé, mais la séparation des locuteurs, les résumés, le chat IA et l’apprentissage du vocabulaire ne durent que deux semaines.",
          "Les pages anglaises vendent des licences pour un usage professionnel hors du Japon, avec 14 jours d’essai, et mentionnent aussi une version gratuite du Store.",
          "Le fichier programme porte un nom japonais et Windows peut afficher un avertissement au premier lancement, selon l’éditeur.",
          "Prévoyez environ 8 Go pour la décompression, ou 18 Go pour l’édition avec résumés."
        ],
        "note": "Consulté le 1 janvier 2027 ; PromptQuorum n’a ni installé ni testé Fully Local Transcribe."
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "Ce que fait Fully Local Transcribe",
        "content": [
          "**L’application transcrit avec faster-whisper large-v3-turbo et ajoute la séparation des locuteurs et un vocabulaire personnalisé.** Elle enregistre le micro et le son de l’ordinateur.",
          "Résumés et chat IA utilisent des modèles Gemma 4 via llama.cpp, d’après le [guide](https://fullylocaltranscribe.com/local-ai-summary-guide.html)."
        ],
        "items": [
          "**Langues :** japonais, anglais, coréen, chinois, norvégien, danois, suédois, allemand, français et espagnol, avec détection automatique d’une langue par fichier.",
          "**Export :** TXT, Word, SRT, VTT, CSV, Markdown et JSON.",
          "**Vocabulaire :** apprend à partir de vos corrections.",
          "**En option :** un modèle de transcription plus grand pour les PC de 16 Go ou plus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Deux voies : l’archive ZIP de l’éditeur ou le Microsoft Store.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "ZIP standard",
            "Comment l’obtenir": "[Page de téléchargement](https://fullylocaltranscribe.com/download.html), environ 2,39 Go, à décompresser puis lancer"
          },
          {
            "Option": "Édition avec résumés",
            "Comment l’obtenir": "Même page, environ 7,2 Go"
          },
          {
            "Option": "Microsoft Store",
            "Comment l’obtenir": "[Fiche du Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), mise à jour par le Store, sans module GPU"
          },
          {
            "Option": "Module GPU",
            "Comment l’obtenir": "Facultatif, environ 1,27 Go, pour cartes NVIDIA"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "L’éditeur recommande 16 Go de RAM et huit cœurs ; le minimum est de 8 Go et quatre cœurs."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**La facturation est en yens et diffère entre les pages japonaise et anglaise.**"
        ],
        "items": [
          "Page anglaise, usage professionnel hors du Japon : ¥7 800 par an ou ¥23 400 en une fois, par utilisateur sur deux PC au plus, après 14 jours d’essai.",
          "Page japonaise, usage professionnel : ¥500 par mois, ¥5 000 par an ou ¥15 000 en une fois.",
          "Page japonaise, usage privé : transcription, enregistrement et export gratuits sans limite ; plusieurs fonctions IA les deux premières semaines seulement."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**L’éditeur indique que ni l’audio ni le texte ne sont envoyés, sauf si vous configurez l’e-mail ou Notion.**"
        ],
        "items": [
          "L’application vérifie la licence et recherche les mises à jour à la demande ; la recherche automatique est désactivée par défaut.",
          "Les modèles de parole et de langue tournent sur le PC.",
          "Détails dans la [politique de confidentialité](https://fullylocaltranscribe.com/privacy.html), révisée le 31 décembre 2026.",
          "Avant d’enregistrer une conversation, obtenez l’accord des participants ; les règles varient selon les pays."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Les utilisateurs de PC de bureau où installer un logiciel exige un administrateur.**",
          "**Ceux qui transcrivent le japonais ou l’une des neuf autres langues, depuis des fichiers ou des réunions.**",
          "**Pas pour Mac ou Linux, les sous-titres en direct ou les enregistrements qui changent de langue.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**Autres fiches de l’annuaire qui transcrivent sur l’ordinateur.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[TranscribeIt](/fr/power-local-llm/transcribeit-review)",
            "Plateformes": "Windows",
            "Rôle principal": "Transcription Windows axée sur le local"
          },
          {
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Transcription open source de fichiers audio et vidéo"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Assistant de réunion open source avec transcription en direct"
          },
          {
            "Application": "Fully Local Transcribe",
            "Plateformes": "Windows",
            "Rôle principal": "Enregistrer ou importer, transcrire, résumer sous Windows"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues sont transcrites ?",
            "a": "L’éditeur cite le japonais, l’anglais, le coréen, le chinois, le norvégien, le danois, le suédois, l’allemand, le français et l’espagnol."
          },
          {
            "q": "Est-elle gratuite ?",
            "a": "En partie. Les pages japonaises offrent l’usage privé avec des fonctions IA limitées dans le temps ; l’usage professionnel est payant."
          },
          {
            "q": "Faut-il internet ?",
            "a": "Selon l’éditeur, la transcription fonctionne hors ligne ; licence et mises à jour utilisent le réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Fully Local Transcribe convient à un PC Windows où l’on veut transcrire localement sans rien installer ni posséder de GPU. Vérifiez vos conditions de licence avant de compter sur les fonctions IA. Les chiffres de précision viennent de l’éditeur et PromptQuorum n’a pas testé l’application."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page anglaise de l’éditeur](https://fullylocaltranscribe.com/en/), consulté le 1 janvier 2027.",
          "[Page japonaise de l’éditeur](https://fullylocaltranscribe.com/), consulté le 1 janvier 2027.",
          "[Page de téléchargement et journal des versions](https://fullylocaltranscribe.com/download.html), consulté le 1 janvier 2027.",
          "[Page des tarifs japonaise](https://fullylocaltranscribe.com/pricing.html), consulté le 1 janvier 2027.",
          "[Actualités des versions](https://fullylocaltranscribe.com/news.html), consulté le 1 janvier 2027.",
          "[Guide des résumés IA locaux](https://fullylocaltranscribe.com/local-ai-summary-guide.html), consulté le 1 janvier 2027.",
          "[Politique de confidentialité](https://fullylocaltranscribe.com/privacy.html), consulté le 1 janvier 2027.",
          "[Mentions légales](https://fullylocaltranscribe.com/legal.html), consulté le 1 janvier 2027.",
          "[Fiche Microsoft Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), consulté le 1 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de TranscribeIt](/fr/power-local-llm/transcribeit-review)",
          "[Présentation de Vibe](/fr/power-local-llm/vibe-transcribe-review)",
          "[Les meilleures applications d’IA locale pour les comptes rendus](/fr/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-es.webp",
    "title": "Reseña de Fully Local Transcribe: descomprime y transcribe en Windows",
    "seoTitle": "Fully Local Transcribe: descomprime y transcribe",
    "intro": "Fully Local Transcribe (en japonés 完全ローカル文字起こし) es una app de transcripción para Windows de Hoshimono Design, un negocio unipersonal de Tokio. La versión actual es la 5.4.0, publicada el 31 de diciembre de 2026. Esta reseña se basa en las páginas en [inglés](https://fullylocaltranscribe.com/en/) y japonés del desarrollador; PromptQuorum no ha instalado ni ejecutado la app.",
    "metaDescription": "Fully Local Transcribe convierte grabaciones en texto en un PC con Windows, sin tarjeta gráfica ni instalador. Diez idiomas y resúmenes locales.",
    "twitterDescription": "Fully Local Transcribe convierte grabaciones en texto en un PC con Windows, sin tarjeta gráfica ni instalador. Diez idiomas y resúmenes locales.",
    "audience": "Usuarios de Windows que transcriben entrevistas o reuniones y no pueden enviar el audio a la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Fully Local Transcribe",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fully Local Transcribe se ejecuta desde una carpeta descomprimida: sin instalador, sin permisos de administrador y sin tarjeta gráfica.** Según el desarrollador, el audio y el texto se quedan en el PC salvo que configures tú el envío por correo o a Notion.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede transcribir en un PC con Windows sin tarjeta gráfica?",
        "answer": "Sí, según el desarrollador: la app usa el procesador y el paquete para GPU NVIDIA es opcional.",
        "bullets": [
          "El mínimo indicado son 8 GB de RAM y cuatro núcleos.",
          "La descarga estándar ocupa unos 2,39 GB.",
          "Lo que es gratis depende de quién eres y dónde la usas."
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
        "label": "Antes de instalar Fully Local Transcribe",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace Fully Local Transcribe",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "Fully Local Transcribe es una app propietaria para Windows que transcribe, separa hablantes y resume en tu PC."
          },
          {
            "type": "plain-terms",
            "text": "Descomprime la carpeta, abre el programa y graba o añade un archivo."
          }
        ],
        "items": [
          "Desarrollador: Hoshimono Design, Tokio.",
          "Versión 5.4.0, publicada el 31 de diciembre de 2026.",
          "Windows 10 u 11 de 64 bits; también en Microsoft Store.",
          "Diez idiomas de transcripción; interfaz en japonés e inglés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado Fully Local Transcribe."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Fully Local Transcribe",
        "content": "**Lee primero las condiciones de tu caso: las páginas japonesa e inglesa no ofrecen lo mismo.**",
        "items": [
          "La página japonesa da uso privado gratuito, pero la separación de hablantes, los resúmenes, el chat con IA y el aprendizaje de vocabulario solo duran dos semanas.",
          "La página inglesa ofrece licencias para uso profesional fuera de Japón con 14 días de prueba, y también menciona una versión gratuita en la Store.",
          "El archivo del programa tiene nombre japonés y Windows puede mostrar un aviso al abrirlo por primera vez, según el desarrollador.",
          "Reserva unos 8 GB al descomprimir, o 18 GB para la edición con resúmenes."
        ],
        "note": "Consultado el 1 de enero de 2027; PromptQuorum no ha instalado ni probado Fully Local Transcribe."
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "Qué hace Fully Local Transcribe",
        "content": [
          "**La app transcribe con faster-whisper large-v3-turbo y añade separación de hablantes y vocabulario propio.** Graba el micrófono junto con el sonido del ordenador.",
          "Los resúmenes y el chat usan modelos Gemma 4 con llama.cpp, según la [guía](https://fullylocaltranscribe.com/local-ai-summary-guide.html)."
        ],
        "items": [
          "**Idiomas:** japonés, inglés, coreano, chino, noruego, danés, sueco, alemán, francés y español, con detección automática de un idioma por archivo.",
          "**Exportación:** TXT, Word, SRT, VTT, CSV, Markdown y JSON.",
          "**Vocabulario:** aprende de tus correcciones.",
          "**Opcional:** un modelo de transcripción mayor para PC con 16 GB o más."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Hay dos vías: el ZIP del desarrollador y Microsoft Store.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "ZIP estándar",
            "Cómo obtenerla": "[Página de descarga](https://fullylocaltranscribe.com/download.html), unos 2,39 GB, descomprimir y abrir"
          },
          {
            "Opción": "Edición con resúmenes",
            "Cómo obtenerla": "Misma página, unos 7,2 GB"
          },
          {
            "Opción": "Microsoft Store",
            "Cómo obtenerla": "[Ficha de la Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), se actualiza desde la Store, sin paquete GPU"
          },
          {
            "Opción": "Paquete GPU",
            "Cómo obtenerla": "Opcional, unos 1,27 GB, para tarjetas NVIDIA"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "El desarrollador recomienda 16 GB de RAM y ocho núcleos; el mínimo son 8 GB y cuatro núcleos."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**Se cobra en yenes y las páginas japonesa e inglesa difieren.**"
        ],
        "items": [
          "Página inglesa, uso profesional fuera de Japón: ¥7.800 al año o ¥23.400 una vez, por usuario en hasta dos PC, tras 14 días de prueba.",
          "Página japonesa, uso empresarial: ¥500 al mes, ¥5.000 al año o ¥15.000 una vez.",
          "Página japonesa, uso privado: transcripción, grabación y exportación gratis sin límite; varias funciones de IA solo las dos primeras semanas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**El desarrollador afirma que ni el audio ni el texto se envían, salvo que configures correo o Notion.**"
        ],
        "items": [
          "La app comprueba la licencia y busca actualizaciones cuando lo pides; la búsqueda automática viene desactivada.",
          "Los modelos de voz y lenguaje se ejecutan en el PC.",
          "Más detalles en la [política de privacidad](https://fullylocaltranscribe.com/privacy.html), revisada el 31 de diciembre de 2026.",
          "Antes de grabar una conversación, pide el consentimiento de los participantes; las normas cambian según el país."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de PC de oficina donde instalar programas requiere un administrador.**",
          "**Quienes transcriben japonés u otro de los nueve idiomas desde archivos o reuniones.**",
          "**No es para Mac o Linux, subtítulos en directo ni grabaciones que cambian de idioma.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Otras fichas del directorio que transcriben en el ordenador.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[TranscribeIt](/es/power-local-llm/transcribeit-review)",
            "Plataformas": "Windows",
            "Función principal": "Transcripción para Windows centrada en lo local"
          },
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Transcripción de código abierto de audio y vídeo"
          },
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Asistente de reuniones de código abierto con transcripción en directo"
          },
          {
            "App": "Fully Local Transcribe",
            "Plataformas": "Windows",
            "Función principal": "Grabar o importar, transcribir y resumir en Windows"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas transcribe?",
            "a": "El desarrollador cita japonés, inglés, coreano, chino, noruego, danés, sueco, alemán, francés y español."
          },
          {
            "q": "¿Es gratis?",
            "a": "En parte. La página japonesa permite uso privado gratis con funciones de IA limitadas en el tiempo; el uso profesional es de pago."
          },
          {
            "q": "¿Necesita internet?",
            "a": "Según el desarrollador, transcribe sin conexión; la licencia y las actualizaciones usan la red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Fully Local Transcribe sirve para un PC con Windows donde quieres transcribir en local sin instalar nada ni tener GPU. Comprueba qué licencia te corresponde antes de depender de las funciones de IA. Las cifras de precisión son del desarrollador y PromptQuorum no ha probado la app."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del desarrollador en inglés](https://fullylocaltranscribe.com/en/), consultado el 1 de enero de 2027.",
          "[Página del desarrollador en japonés](https://fullylocaltranscribe.com/), consultado el 1 de enero de 2027.",
          "[Página de descarga y cambios](https://fullylocaltranscribe.com/download.html), consultado el 1 de enero de 2027.",
          "[Página de precios japonesa](https://fullylocaltranscribe.com/pricing.html), consultado el 1 de enero de 2027.",
          "[Noticias de versiones](https://fullylocaltranscribe.com/news.html), consultado el 1 de enero de 2027.",
          "[Guía de resúmenes con IA local](https://fullylocaltranscribe.com/local-ai-summary-guide.html), consultado el 1 de enero de 2027.",
          "[Política de privacidad](https://fullylocaltranscribe.com/privacy.html), consultado el 1 de enero de 2027.",
          "[Aviso legal](https://fullylocaltranscribe.com/legal.html), consultado el 1 de enero de 2027.",
          "[Ficha en Microsoft Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), consultado el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de TranscribeIt](/es/power-local-llm/transcribeit-review)",
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review)",
          "[Las mejores apps de IA local para notas de reuniones](/es/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-pt.webp",
    "title": "Análise do Fully Local Transcribe: extraia e transcreva no Windows",
    "seoTitle": "Fully Local Transcribe: extraia o ZIP e transcreva",
    "intro": "O Fully Local Transcribe (em japonês 完全ローカル文字起こし) é um app de transcrição para Windows da Hoshimono Design, um negócio individual de Tóquio. A versão atual é a 5.4.0, lançada em 31 de dezembro de 2026. Esta análise se baseia nas páginas em [inglês](https://fullylocaltranscribe.com/en/) e japonês do desenvolvedor; o PromptQuorum não instalou nem executou o app.",
    "metaDescription": "O Fully Local Transcribe transforma gravações em texto num PC com Windows, sem placa de vídeo nem instalador. Dez idiomas e resumos feitos no PC.",
    "twitterDescription": "O Fully Local Transcribe transforma gravações em texto num PC com Windows, sem placa de vídeo nem instalador. Dez idiomas e resumos feitos no PC.",
    "audience": "Usuários de Windows que transcrevem entrevistas ou reuniões e não podem enviar o áudio para a nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Fully Local Transcribe",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Fully Local Transcribe roda a partir de uma pasta extraída: sem instalador, sem permissão de administrador e sem placa de vídeo.** Segundo o desenvolvedor, áudio e texto ficam no PC, a menos que você configure o envio por e-mail ou para o Notion.",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para transcrever num PC Windows sem placa de vídeo?",
        "answer": "Sim, segundo o desenvolvedor: o app usa o processador, e o pacote para GPU NVIDIA é opcional.",
        "bullets": [
          "O mínimo informado é de 8 GB de RAM e quatro núcleos.",
          "O download padrão tem cerca de 2,39 GB.",
          "O que é grátis depende de quem você é e de onde usa."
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
        "label": "Antes de instalar o Fully Local Transcribe",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o Fully Local Transcribe faz",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "O Fully Local Transcribe é um app proprietário para Windows que transcreve, separa falantes e resume no seu PC."
          },
          {
            "type": "plain-terms",
            "text": "Extraia a pasta, abra o programa e grave ou adicione um arquivo."
          }
        ],
        "items": [
          "Desenvolvedor: Hoshimono Design, Tóquio.",
          "Versão 5.4.0, lançada em 31 de dezembro de 2026.",
          "Windows 10 ou 11 de 64 bits; também na Microsoft Store.",
          "Dez idiomas de transcrição; interface em japonês e inglês."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 1 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o Fully Local Transcribe."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Fully Local Transcribe",
        "content": "**Leia antes as condições do seu caso: as páginas japonesa e inglesa não oferecem a mesma coisa.**",
        "items": [
          "A página japonesa libera o uso particular de graça, mas a separação de falantes, os resumos, o chat com IA e o aprendizado de vocabulário duram só duas semanas.",
          "A página inglesa oferece licenças para uso profissional fora do Japão, com 14 dias de teste, e também cita uma versão gratuita na Store.",
          "O arquivo do programa tem nome japonês, e o Windows pode mostrar um alerta na primeira abertura, segundo o desenvolvedor.",
          "Reserve cerca de 8 GB ao extrair, ou 18 GB para a edição com resumos."
        ],
        "note": "Lido em 1 de janeiro de 2027; o PromptQuorum não instalou nem testou o Fully Local Transcribe."
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "O que o Fully Local Transcribe faz",
        "content": [
          "**O app transcreve com o faster-whisper large-v3-turbo e oferece separação de falantes e vocabulário próprio.** Ele grava o microfone junto com o som do computador.",
          "Resumos e chat usam modelos Gemma 4 via llama.cpp, segundo o [guia](https://fullylocaltranscribe.com/local-ai-summary-guide.html)."
        ],
        "items": [
          "**Idiomas:** japonês, inglês, coreano, chinês, norueguês, dinamarquês, sueco, alemão, francês e espanhol, com detecção automática de um idioma por arquivo.",
          "**Exportação:** TXT, Word, SRT, VTT, CSV, Markdown e JSON.",
          "**Vocabulário:** aprende com as suas correções.",
          "**Opcional:** um modelo de transcrição maior para PCs com 16 GB ou mais."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Há dois caminhos: o ZIP do desenvolvedor e a Microsoft Store.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "ZIP padrão",
            "Como obter": "[Página de download](https://fullylocaltranscribe.com/download.html), cerca de 2,39 GB, extrair e abrir"
          },
          {
            "Opção": "Edição com resumos",
            "Como obter": "Mesma página, cerca de 7,2 GB"
          },
          {
            "Opção": "Microsoft Store",
            "Como obter": "[Página na Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), atualizado pela Store, sem pacote de GPU"
          },
          {
            "Opção": "Pacote de GPU",
            "Como obter": "Opcional, cerca de 1,27 GB, para placas NVIDIA"
          },
          {
            "Opção": "Site",
            "Como obter": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "O desenvolvedor recomenda 16 GB de RAM e oito núcleos; o mínimo é 8 GB e quatro núcleos."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**A cobrança é em ienes, e as páginas japonesa e inglesa são diferentes.**"
        ],
        "items": [
          "Página inglesa, uso profissional fora do Japão: ¥7.800 por ano ou ¥23.400 uma vez, por usuário em até dois PCs, após 14 dias de teste.",
          "Página japonesa, uso empresarial: ¥500 por mês, ¥5.000 por ano ou ¥15.000 uma vez.",
          "Página japonesa, uso particular: transcrição, gravação e exportação grátis sem limite; várias funções de IA só nas duas primeiras semanas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**O desenvolvedor afirma que áudio e texto não são enviados, a menos que você configure e-mail ou Notion.**"
        ],
        "items": [
          "O app verifica a licença e busca atualizações quando você pede; a busca automática vem desligada.",
          "Os modelos de fala e linguagem rodam no PC.",
          "Detalhes na [política de privacidade](https://fullylocaltranscribe.com/privacy.html), revisada em 31 de dezembro de 2026.",
          "Antes de gravar uma conversa, peça o consentimento dos participantes; as regras variam de país para país."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de PCs de escritório onde instalar programas exige administrador.**",
          "**Quem transcreve japonês ou um dos outros nove idiomas a partir de arquivos ou reuniões.**",
          "**Não serve para Mac ou Linux, legendas ao vivo nem gravações que trocam de idioma.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Outros itens do diretório que transcrevem no computador.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[TranscribeIt](/pt/power-local-llm/transcribeit-review)",
            "Plataformas": "Windows",
            "Função principal": "Transcrição para Windows com foco local"
          },
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Transcrição de código aberto de áudio e vídeo"
          },
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Assistente de reuniões de código aberto com transcrição ao vivo"
          },
          {
            "App": "Fully Local Transcribe",
            "Plataformas": "Windows",
            "Função principal": "Gravar ou importar, transcrever e resumir no Windows"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas ele transcreve?",
            "a": "O desenvolvedor cita japonês, inglês, coreano, chinês, norueguês, dinamarquês, sueco, alemão, francês e espanhol."
          },
          {
            "q": "É grátis?",
            "a": "Em parte. A página japonesa libera o uso particular com funções de IA por tempo limitado; uso profissional é pago."
          },
          {
            "q": "Precisa de internet?",
            "a": "Segundo o desenvolvedor, a transcrição funciona offline; licença e atualizações usam a rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Fully Local Transcribe serve para um PC com Windows em que se quer transcrever localmente sem instalar nada nem ter GPU. Confira qual licença vale para você antes de depender das funções de IA. Os números de precisão são do desenvolvedor, e o PromptQuorum não testou o app."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do desenvolvedor em inglês](https://fullylocaltranscribe.com/en/), lido em 1 de janeiro de 2027.",
          "[Página do desenvolvedor em japonês](https://fullylocaltranscribe.com/), lido em 1 de janeiro de 2027.",
          "[Página de download e histórico](https://fullylocaltranscribe.com/download.html), lido em 1 de janeiro de 2027.",
          "[Página de preços japonesa](https://fullylocaltranscribe.com/pricing.html), lido em 1 de janeiro de 2027.",
          "[Notícias de versões](https://fullylocaltranscribe.com/news.html), lido em 1 de janeiro de 2027.",
          "[Guia de resumos com IA local](https://fullylocaltranscribe.com/local-ai-summary-guide.html), lido em 1 de janeiro de 2027.",
          "[Política de privacidade](https://fullylocaltranscribe.com/privacy.html), lido em 1 de janeiro de 2027.",
          "[Aviso legal](https://fullylocaltranscribe.com/legal.html), lido em 1 de janeiro de 2027.",
          "[Página na Microsoft Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), lido em 1 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do TranscribeIt](/pt/power-local-llm/transcribeit-review)",
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review)",
          "[Os melhores apps de IA local para notas de reunião](/pt/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-ja.webp",
    "title": "完全ローカル文字起こしレビュー：展開してすぐ使う",
    "seoTitle": "完全ローカル文字起こし：展開してすぐ使えるWindows版",
    "intro": "完全ローカル文字起こし（英語名Fully Local Transcribe）は、東京の個人事業Hoshimono Designが提供するWindows向け文字起こしアプリです。現在の版は2026年12月31日公開の5.4.0です。本記事は開発元の日本語版と[英語版](https://fullylocaltranscribe.com/en/)のページに基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "完全ローカル文字起こしは、GPUもインストーラーも不要で録音をWindows PC内でテキスト化します。10言語、話者分離、ローカルAI要約に対応します。",
    "twitterDescription": "完全ローカル文字起こしは、GPUもインストーラーも不要で録音をWindows PC内でテキスト化します。10言語、話者分離、ローカルAI要約に対応します。",
    "audience": "音声をクラウドに送れない環境で、取材や会議を文字起こしするWindowsユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "完全ローカル文字起こし レビュー",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**完全ローカル文字起こしは、ZIPを展開したフォルダから起動します。インストーラー、管理者権限、グラフィックボードは不要です。** 開発元によると、メールやNotionへの送信を自分で設定しない限り、音声と文章はPC内に残ります。",
    "quickAnswerTop": {
      "ja": {
        "question": "GPUのないWindows PCで文字起こしできますか？",
        "answer": "はい。開発元によるとCPUで動作し、NVIDIA向けGPUパックは任意です。",
        "bullets": [
          "最低要件はメモリ8GB、4コアです。",
          "標準版のダウンロードは約2.39GBです。",
          "無料の範囲は利用者の立場と利用地域で異なります。"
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
        "label": "完全ローカル文字起こしを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "完全ローカル文字起こしでできること",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "完全ローカル文字起こしは、PC内で文字起こし、話者分離、要約を行うプロプライエタリのWindowsアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "フォルダを展開してプログラムを起動し、録音するかファイルを追加します。"
          }
        ],
        "items": [
          "開発元：Hoshimono Design（東京）。",
          "バージョン5.4.0（2026年12月31日公開）。",
          "64ビットのWindows 10・11。Microsoft Storeでも配布。",
          "文字起こしは10言語、画面表示は日本語と英語。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月1日確認）に基づきます。PromptQuorumは完全ローカル文字起こしをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "完全ローカル文字起こしを入れる前に",
        "content": "**まず自分に適用される利用条件を確認してください。日本語版と英語版のページで内容が異なります。**",
        "items": [
          "日本語ページでは個人の私的利用は無料ですが、話者分離、AI要約、AIチャット、語彙学習は最初の2週間のみです。",
          "英語ページは日本国外の業務利用向けライセンス（14日間の試用）を案内し、無料のStore版にも触れています。",
          "実行ファイル名は日本語で、初回起動時にWindowsの保護画面が出ることがあると開発元は説明しています。",
          "展開時に約8GB、要約同梱版は18GBの空き容量を見込んでください。"
        ],
        "note": "2027年1月1日確認。PromptQuorumは完全ローカル文字起こしをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "完全ローカル文字起こしでできること",
        "content": [
          "**文字起こしにはfaster-whisper large-v3-turboを使い、話者分離と辞書登録に対応します。** マイクとPCの音声を同時に録音できます。",
          "要約とAIチャットは、[解説ページ](https://fullylocaltranscribe.com/local-ai-summary-guide.html)によるとllama.cpp上のGemma 4モデルを使います。"
        ],
        "items": [
          "**言語：**日本語、英語、韓国語、中国語、ノルウェー語、デンマーク語、スウェーデン語、ドイツ語、フランス語、スペイン語。自動判定はファイルごとに1言語です。",
          "**書き出し：**テキスト、Word、SRT、VTT、CSV、Markdown、JSON。",
          "**語彙：**修正内容から単語を学習します。",
          "**任意：**16GB以上のPC向けに大きな文字起こしモデルがあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**入手方法は、開発元のZIPとMicrosoft Storeの2つです。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "標準版ZIP",
            "方法": "[ダウンロードページ](https://fullylocaltranscribe.com/download.html)、約2.39GB、展開して起動"
          },
          {
            "入手先": "要約同梱版",
            "方法": "同じページ、約7.2GB"
          },
          {
            "入手先": "Microsoft Store",
            "方法": "[ストアページ](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD)、更新はStore経由、GPUパックなし"
          },
          {
            "入手先": "GPUパック",
            "方法": "任意、約1.27GB、NVIDIA向け"
          },
          {
            "入手先": "公式サイト",
            "方法": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "開発元の推奨はメモリ16GB・8コア、最低は8GB・4コアです。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**料金は円建てで、日本語版と英語版のページで異なります。**"
        ],
        "items": [
          "日本語ページの業務利用：月額¥500、年額¥5,000、買い切り¥15,000。",
          "日本語ページの個人の私的利用：文字起こし、録音、書き出しは無制限で無料。一部のAI機能は最初の2週間のみ。",
          "英語ページの日本国外での業務利用：年額¥7,800または買い切り¥23,400（1ユーザー2台まで、14日間の試用）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**開発元は、メールやNotion送信を設定しない限り、音声と文章は外部に送られないと説明しています。**"
        ],
        "items": [
          "ライセンス確認と、操作に応じた更新確認で通信します。自動確認は初期状態でオフです。",
          "音声認識と言語モデルはPC内で動きます。",
          "詳しくは[プライバシーポリシー](https://fullylocaltranscribe.com/privacy.html)（2026年12月31日改定）をご覧ください。",
          "会話を録音する前に参加者の同意を得てください。ルールは国によって異なります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ソフトのインストールに管理者権限が必要な職場PCの利用者。**",
          "**日本語を含む対応10言語のファイルや会議を文字起こししたい方。**",
          "**Mac、Linux、リアルタイム字幕、言語が切り替わる録音には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**PC内で文字起こしする他の掲載アプリです。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[TranscribeIt](/ja/power-local-llm/transcribeit-review)",
            "対応OS": "Windows",
            "主な用途": "ローカル重視のWindows文字起こし"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "音声・動画ファイルのオープンソース文字起こし"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "リアルタイム対応のオープンソース会議支援"
          },
          {
            "アプリ": "完全ローカル文字起こし",
            "対応OS": "Windows",
            "主な用途": "録音または取り込み、文字起こし、要約"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "対応言語は？",
            "a": "日本語、英語、韓国語、中国語、ノルウェー語、デンマーク語、スウェーデン語、ドイツ語、フランス語、スペイン語です。"
          },
          {
            "q": "無料ですか？",
            "a": "一部無料です。日本語ページでは個人の私的利用が無料（一部AI機能は期間限定）、業務利用は有料です。"
          },
          {
            "q": "インターネットは必要ですか？",
            "a": "開発元によると文字起こしはオフラインで動作し、ライセンス確認と更新で通信します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "何もインストールせず、GPUなしでローカル文字起こしをしたいWindows PCに向いています。AI機能を当てにする前に、どの利用条件が適用されるかを確認してください。精度の数値は開発元によるもので、PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[開発元の英語ページ](https://fullylocaltranscribe.com/en/), 2027年1月1日確認.",
          "[開発元の日本語ページ](https://fullylocaltranscribe.com/), 2027年1月1日確認.",
          "[ダウンロードページと更新履歴](https://fullylocaltranscribe.com/download.html), 2027年1月1日確認.",
          "[料金ページ（日本語）](https://fullylocaltranscribe.com/pricing.html), 2027年1月1日確認.",
          "[更新のお知らせ](https://fullylocaltranscribe.com/news.html), 2027年1月1日確認.",
          "[ローカルAI要約の解説](https://fullylocaltranscribe.com/local-ai-summary-guide.html), 2027年1月1日確認.",
          "[プライバシーポリシー](https://fullylocaltranscribe.com/privacy.html), 2027年1月1日確認.",
          "[特定商取引法に基づく表記](https://fullylocaltranscribe.com/legal.html), 2027年1月1日確認.",
          "[Microsoft Storeのページ](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), 2027年1月1日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[TranscribeIt レビュー](/ja/power-local-llm/transcribeit-review)",
          "[Vibe レビュー](/ja/power-local-llm/vibe-transcribe-review)",
          "[ローカルAI議事録アプリのおすすめ](/ja/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-zh.webp",
    "title": "Fully Local Transcribe 介绍：解压即可在 Windows 上转写",
    "seoTitle": "Fully Local Transcribe：解压即用的本地转写",
    "intro": "Fully Local Transcribe（日文名 完全ローカル文字起こし）是东京个体经营者 Hoshimono Design 开发的 Windows 转写应用。当前版本为 2026年12月31日发布的 5.4.0。本文依据开发者的[英文](https://fullylocaltranscribe.com/en/)和日文页面撰写；PromptQuorum 未安装或运行过该应用。",
    "metaDescription": "Fully Local Transcribe 无需显卡和安装程序，即可在 Windows 电脑上把录音转成文字，支持十种语言、说话人区分和本地摘要，解压后直接启动使用。",
    "twitterDescription": "Fully Local Transcribe 无需显卡和安装程序，即可在 Windows 电脑上把录音转成文字，支持十种语言、说话人区分和本地摘要，解压后直接启动使用。",
    "audience": "需要转写访谈或会议、又不能把录音上传云端的 Windows 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Fully Local Transcribe 评测介绍",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fully Local Transcribe 从解压后的文件夹直接运行：无需安装、无需管理员权限，也不需要显卡。** 开发者称，除非你自行设置邮件或 Notion 发送，录音和文字都留在电脑上。",
    "quickAnswerTop": {
      "zh": {
        "question": "没有显卡的 Windows 电脑能转写吗？",
        "answer": "可以。开发者称应用用处理器运行，NVIDIA GPU 包为可选项。",
        "bullets": [
          "最低要求为 8GB 内存和四核处理器。",
          "标准版下载约 2.39GB。",
          "哪些功能免费取决于你的身份和使用地区。"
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
        "label": "安装 Fully Local Transcribe 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Fully Local Transcribe 能做什么",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "Fully Local Transcribe 是在本机完成转写、说话人区分和摘要的 Windows 专有应用。"
          },
          {
            "type": "plain-terms",
            "text": "解压文件夹，启动程序，录音或添加文件即可。"
          }
        ],
        "items": [
          "开发者：Hoshimono Design（东京）。",
          "版本 5.4.0，2026年12月31日发布。",
          "64 位 Windows 10 或 11，也上架 Microsoft Store。",
          "支持十种转写语言；界面为日语和英语。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月1日查阅）。PromptQuorum 未安装、运行或测试 Fully Local Transcribe。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Fully Local Transcribe 之前",
        "content": "**请先确认适用于你的授权条款：日文页和英文页提供的内容并不相同。**",
        "items": [
          "日文页称个人私用免费，但说话人区分、AI 摘要、AI 对话和词汇学习仅限前两周。",
          "英文页面向日本以外的商业用途出售授权（试用 14 天），同时也提到免费的商店版。",
          "开发者称程序文件名为日文，首次启动时 Windows 可能弹出保护提示。",
          "解压时需约 8GB 空间，含摘要版本需 18GB。"
        ],
        "note": "2027年1月1日查阅；PromptQuorum 未安装或测试 Fully Local Transcribe。"
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "Fully Local Transcribe 能做什么",
        "content": [
          "**应用用 faster-whisper large-v3-turbo 转写，并支持说话人区分和自定义词汇。** 可同时录制麦克风和电脑声音。",
          "据[摘要指南](https://fullylocaltranscribe.com/local-ai-summary-guide.html)，摘要和 AI 对话通过 llama.cpp 运行 Gemma 4 模型。"
        ],
        "items": [
          "**语言：**日语、英语、韩语、中文、挪威语、丹麦语、瑞典语、德语、法语和西班牙语，自动检测时每个文件识别一种语言。",
          "**导出：**TXT、Word、SRT、VTT、CSV、Markdown 和 JSON。",
          "**词汇：**从你的修改中学习词语。",
          "**可选：**16GB 以上电脑可用更大的转写模型。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**获取方式有两种：开发者的 ZIP 包和 Microsoft Store。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "标准版 ZIP",
            "获取途径": "[下载页面](https://fullylocaltranscribe.com/download.html)，约 2.39GB，解压后启动"
          },
          {
            "方式": "摘要版",
            "获取途径": "同一页面，约 7.2GB"
          },
          {
            "方式": "Microsoft Store",
            "获取途径": "[商店页面](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD)，由商店更新，不含 GPU 包"
          },
          {
            "方式": "GPU 包",
            "获取途径": "可选，约 1.27GB，适用于 NVIDIA 显卡"
          },
          {
            "方式": "官方网站",
            "获取途径": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "开发者建议 16GB 内存和八核，最低 8GB 和四核。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**以日元计费，日文页与英文页的价格不同。**"
        ],
        "items": [
          "英文页，日本以外的商业用途：每年 ¥7,800 或一次性 ¥23,400（每用户最多两台电脑），可试用 14 天。",
          "日文页，商业用途：每月 ¥500、每年 ¥5,000 或一次性 ¥15,000。",
          "日文页，个人私用：转写、录音和导出免费且不限量；部分 AI 功能仅限前两周。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**开发者称，除非你设置邮件或 Notion 发送，录音和文字不会外传。**"
        ],
        "items": [
          "应用会核验授权，并在你操作时检查更新；自动检查默认关闭。",
          "语音和语言模型在电脑上运行。",
          "详见 2026年12月31日修订的[隐私政策](https://fullylocaltranscribe.com/privacy.html)。",
          "录音前请征得参与者同意；各国规定不同。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**办公电脑安装软件需要管理员权限的用户。**",
          "**需要转写日语或其他九种语言的文件和会议的人。**",
          "**不适合 Mac、Linux、实时字幕或中途切换语言的录音。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**目录中同样在电脑上转写的其他应用。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[TranscribeIt](/zh/power-local-llm/transcribeit-review)",
            "平台": "Windows",
            "主要用途": "注重本地处理的 Windows 转写软件"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "开源音视频文件转写"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "开源会议助手，支持实时转写"
          },
          {
            "应用": "Fully Local Transcribe",
            "平台": "Windows",
            "主要用途": "录音或导入、转写并摘要"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "支持哪些转写语言？",
            "a": "日语、英语、韩语、中文、挪威语、丹麦语、瑞典语、德语、法语和西班牙语。"
          },
          {
            "q": "免费吗？",
            "a": "部分免费。日文页称个人私用免费（部分 AI 功能限时），商业用途需付费。"
          },
          {
            "q": "需要联网吗？",
            "a": "开发者称转写可离线运行，授权核验和更新会用到网络。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "想在没有显卡、不安装任何软件的 Windows 电脑上做本地转写，它很合适。依赖 AI 功能前，请确认适用哪套授权条款。准确率数据来自开发者，PromptQuorum 未做过测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[开发者英文页面](https://fullylocaltranscribe.com/en/), 2027年1月1日查阅.",
          "[开发者日文页面](https://fullylocaltranscribe.com/), 2027年1月1日查阅.",
          "[下载页与更新记录](https://fullylocaltranscribe.com/download.html), 2027年1月1日查阅.",
          "[日文价格页](https://fullylocaltranscribe.com/pricing.html), 2027年1月1日查阅.",
          "[版本公告](https://fullylocaltranscribe.com/news.html), 2027年1月1日查阅.",
          "[本地 AI 摘要指南](https://fullylocaltranscribe.com/local-ai-summary-guide.html), 2027年1月1日查阅.",
          "[隐私政策](https://fullylocaltranscribe.com/privacy.html), 2027年1月1日查阅.",
          "[法定信息页](https://fullylocaltranscribe.com/legal.html), 2027年1月1日查阅.",
          "[Microsoft Store 页面](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), 2027年1月1日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[TranscribeIt 评测介绍](/zh/power-local-llm/transcribeit-review)",
          "[Vibe 评测介绍](/zh/power-local-llm/vibe-transcribe-review)",
          "[最佳本地 AI 会议纪要应用](/zh/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-ar.webp",
    "title": "مراجعة Fully Local Transcribe: فك الضغط وفرّغ على Windows",
    "seoTitle": "Fully Local Transcribe: فك الضغط وابدأ التفريغ فوراً",
    "intro": "Fully Local Transcribe (باليابانية 完全ローカル文字起こし) تطبيق تفريغ صوتي لنظام Windows من Hoshimono Design، وهي منشأة فردية في طوكيو. الإصدار الحالي 5.4.0 الصادر في 31 ديسمبر 2026. تستند هذه المراجعة إلى صفحات المطوّر [بالإنجليزية](https://fullylocaltranscribe.com/en/) واليابانية، ولم يثبّت PromptQuorum التطبيق ولم يشغّله.",
    "metaDescription": "يحوّل Fully Local Transcribe التسجيلات إلى نص على حاسوب Windows دون بطاقة رسوميات أو مثبّت، بعشر لغات وملخصات محلية وتمييز للمتحدثين.",
    "twitterDescription": "يحوّل Fully Local Transcribe التسجيلات إلى نص على حاسوب Windows دون بطاقة رسوميات أو مثبّت، بعشر لغات وملخصات محلية وتمييز للمتحدثين.",
    "audience": "مستخدمو Windows الذين يفرّغون مقابلات أو اجتماعات ولا يمكنهم رفع الصوت إلى السحابة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Fully Local Transcribe",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يعمل Fully Local Transcribe من مجلد بعد فك ضغطه: دون مثبّت أو صلاحيات مدير أو بطاقة رسوميات.** ويقول المطوّر إن الصوت والنص يبقيان على الحاسوب ما لم تُعدّ بنفسك الإرسال بالبريد أو إلى Notion.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن التفريغ على حاسوب Windows دون بطاقة رسوميات؟",
        "answer": "نعم بحسب المطوّر: يعمل التطبيق على المعالج، وحزمة GPU من NVIDIA اختيارية.",
        "bullets": [
          "الحد الأدنى المذكور 8 GB من RAM وأربع أنوية.",
          "حجم التنزيل القياسي نحو 2.39 GB.",
          "يتوقف ما هو مجاني على صفتك ومكان استخدامك."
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
        "label": "قبل تثبيت Fully Local Transcribe",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل Fully Local Transcribe",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "Fully Local Transcribe تطبيق Windows مملوك يفرّغ الصوت ويميّز المتحدثين ويلخّص على حاسوبك."
          },
          {
            "type": "plain-terms",
            "text": "فك ضغط المجلد وشغّل البرنامج ثم سجّل أو أضف ملفاً."
          }
        ],
        "items": [
          "المطوّر: Hoshimono Design في طوكيو.",
          "الإصدار 5.4.0 بتاريخ 31 ديسمبر 2026.",
          "Windows 10 أو 11 بمعمارية 64 بت، ومتوفر في Microsoft Store.",
          "عشر لغات للتفريغ، والواجهة باليابانية والإنجليزية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum تطبيق Fully Local Transcribe ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Fully Local Transcribe",
        "content": "**اقرأ أولاً الشروط التي تنطبق عليك، فالصفحتان اليابانية والإنجليزية لا تعرضان الشيء نفسه.**",
        "items": [
          "تجعل الصفحة اليابانية الاستخدام الشخصي مجانياً، لكن تمييز المتحدثين والملخصات ودردشة الذكاء الاصطناعي وتعلم المفردات تعمل أسبوعين فقط.",
          "تعرض الصفحة الإنجليزية تراخيص للاستخدام المهني خارج اليابان مع تجربة 14 يوماً، وتذكر كذلك نسخة مجانية في المتجر.",
          "اسم ملف البرنامج ياباني، وقد يعرض Windows تحذير حماية عند أول تشغيل بحسب المطوّر.",
          "خصّص نحو 8 GB أثناء فك الضغط، أو 18 GB لنسخة الملخصات."
        ],
        "note": "قُرئ في 1 يناير 2027؛ لم يثبّت PromptQuorum تطبيق Fully Local Transcribe ولم يختبره."
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "ماذا يفعل Fully Local Transcribe",
        "content": [
          "**يفرّغ التطبيق بنموذج faster-whisper large-v3-turbo ويضيف تمييز المتحدثين ومفردات مخصصة.** ويسجّل الميكروفون مع صوت الحاسوب.",
          "تستخدم الملخصات والدردشة نماذج Gemma 4 عبر llama.cpp وفق [دليل الملخصات](https://fullylocaltranscribe.com/local-ai-summary-guide.html)."
        ],
        "items": [
          "**اللغات:** اليابانية والإنجليزية والكورية والصينية والنرويجية والدنماركية والسويدية والألمانية والفرنسية والإسبانية، مع كشف تلقائي للغة واحدة لكل ملف. العربية ليست ضمنها.",
          "**التصدير:** TXT وWord وSRT وVTT وCSV وMarkdown وJSON.",
          "**المفردات:** يتعلم الكلمات من تصحيحاتك.",
          "**اختياري:** نموذج تفريغ أكبر لحواسيب 16 GB فأكثر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**هناك طريقان: ملف ZIP من المطوّر أو Microsoft Store.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "ZIP القياسي",
            "طريقة الحصول عليه": "[صفحة التنزيل](https://fullylocaltranscribe.com/download.html)، نحو 2.39 GB، فك الضغط ثم شغّل"
          },
          {
            "الخيار": "نسخة الملخصات",
            "طريقة الحصول عليه": "الصفحة نفسها، نحو 7.2 GB"
          },
          {
            "الخيار": "Microsoft Store",
            "طريقة الحصول عليه": "[صفحة المتجر](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD)، يُحدَّث عبر المتجر دون حزمة GPU"
          },
          {
            "الخيار": "حزمة GPU",
            "طريقة الحصول عليه": "اختيارية، نحو 1.27 GB، لبطاقات NVIDIA"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "يوصي المطوّر بـ16 GB من RAM وثماني أنوية، والحد الأدنى 8 GB وأربع أنوية."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**الدفع بالين، وتختلف الأسعار بين الصفحتين اليابانية والإنجليزية.**"
        ],
        "items": [
          "الصفحة الإنجليزية للاستخدام المهني خارج اليابان: ¥7,800 سنوياً أو ¥23,400 مرة واحدة لكل مستخدم على حاسوبين كحد أقصى، بعد تجربة 14 يوماً.",
          "الصفحة اليابانية للاستخدام المؤسسي: ¥500 شهرياً أو ¥5,000 سنوياً أو ¥15,000 مرة واحدة.",
          "الصفحة اليابانية للاستخدام الشخصي: تفريغ وتسجيل وتصدير مجاني دون حد، وبعض مزايا الذكاء الاصطناعي للأسبوعين الأولين فقط."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**يقول المطوّر إن الصوت والنص لا يُرسلان ما لم تُعدّ البريد أو Notion.**"
        ],
        "items": [
          "يتحقق التطبيق من الترخيص ويبحث عن التحديثات عند طلبك، والبحث التلقائي متوقف افتراضياً.",
          "تعمل نماذج الكلام واللغة على الحاسوب.",
          "التفاصيل في [سياسة الخصوصية](https://fullylocaltranscribe.com/privacy.html) المحدَّثة في 31 ديسمبر 2026.",
          "قبل تسجيل أي محادثة احصل على موافقة المشاركين، فالقواعد تختلف من بلد إلى آخر."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو حواسيب العمل التي يحتاج تثبيت البرامج فيها إلى مدير.**",
          "**من يفرّغ اليابانية أو إحدى اللغات التسع الأخرى من ملفات أو اجتماعات.**",
          "**لا يناسب Mac أو Linux أو الترجمة الفورية أو التسجيلات المتبدلة اللغة أو التفريغ بالعربية.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**عناصر أخرى في الدليل تفرّغ الصوت على الحاسوب.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[TranscribeIt](/ar/power-local-llm/transcribeit-review)",
            "المنصات": "Windows",
            "المهمة الرئيسية": "تفريغ على Windows يركّز على المعالجة المحلية"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "تفريغ مفتوح المصدر لملفات الصوت والفيديو"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "مساعد اجتماعات مفتوح المصدر بتفريغ مباشر"
          },
          {
            "التطبيق": "Fully Local Transcribe",
            "المنصات": "Windows",
            "المهمة الرئيسية": "تسجيل أو استيراد ثم تفريغ وتلخيص"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي يفرّغها؟",
            "a": "اليابانية والإنجليزية والكورية والصينية والنرويجية والدنماركية والسويدية والألمانية والفرنسية والإسبانية."
          },
          {
            "q": "هل هو مجاني؟",
            "a": "جزئياً. تجعل الصفحة اليابانية الاستخدام الشخصي مجانياً مع مزايا ذكاء اصطناعي محدودة المدة، والاستخدام المهني مدفوع."
          },
          {
            "q": "هل يحتاج إلى الإنترنت؟",
            "a": "يقول المطوّر إن التفريغ يعمل دون اتصال، ويُستخدم الإنترنت للترخيص والتحديث."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Fully Local Transcribe حاسوب Windows تريد عليه تفريغاً محلياً دون تثبيت أو بطاقة رسوميات. تحقّق من شروط الترخيص التي تنطبق عليك قبل الاعتماد على مزايا الذكاء الاصطناعي. أرقام الدقة من المطوّر، ولم يختبر PromptQuorum التطبيق."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المطوّر بالإنجليزية](https://fullylocaltranscribe.com/en/), قُرئ في 1 يناير 2027.",
          "[صفحة المطوّر باليابانية](https://fullylocaltranscribe.com/), قُرئ في 1 يناير 2027.",
          "[صفحة التنزيل وسجل التغييرات](https://fullylocaltranscribe.com/download.html), قُرئ في 1 يناير 2027.",
          "[صفحة الأسعار اليابانية](https://fullylocaltranscribe.com/pricing.html), قُرئ في 1 يناير 2027.",
          "[أخبار الإصدارات](https://fullylocaltranscribe.com/news.html), قُرئ في 1 يناير 2027.",
          "[دليل الملخصات المحلية](https://fullylocaltranscribe.com/local-ai-summary-guide.html), قُرئ في 1 يناير 2027.",
          "[سياسة الخصوصية](https://fullylocaltranscribe.com/privacy.html), قُرئ في 1 يناير 2027.",
          "[البيانات القانونية](https://fullylocaltranscribe.com/legal.html), قُرئ في 1 يناير 2027.",
          "[صفحة Microsoft Store](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), قُرئ في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة TranscribeIt](/ar/power-local-llm/transcribeit-review)",
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review)",
          "[أفضل تطبيقات محاضر الاجتماعات بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://fullylocaltranscribe.com/en/",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/fully-local-transcribe-review-hero-ko.webp",
    "title": "Fully Local Transcribe 리뷰: 압축 풀고 Windows에서 전사",
    "seoTitle": "Fully Local Transcribe: 압축 풀면 바로 전사",
    "intro": "Fully Local Transcribe(일본어명 完全ローカル文字起こし)는 도쿄의 개인사업자 Hoshimono Design이 만든 Windows용 전사 앱입니다. 현재 버전은 2026년 12월 31일에 나온 5.4.0입니다. 이 글은 개발자의 [영어](https://fullylocaltranscribe.com/en/)·일본어 페이지를 바탕으로 하며 PromptQuorum은 앱을 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Fully Local Transcribe는 그래픽 카드와 설치 프로그램 없이 Windows PC에서 녹음을 텍스트로 바꿉니다. 10개 언어, 화자 구분, 로컬 요약을 지원합니다.",
    "twitterDescription": "Fully Local Transcribe는 그래픽 카드와 설치 프로그램 없이 Windows PC에서 녹음을 텍스트로 바꿉니다. 10개 언어, 화자 구분, 로컬 요약을 지원합니다.",
    "audience": "녹음을 클라우드에 올릴 수 없는 환경에서 인터뷰나 회의를 전사하는 Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Fully Local Transcribe 리뷰",
    "targetKeywords": [
      "fully local transcribe",
      "完全ローカル文字起こし",
      "fully local transcribe review",
      "offline transcription windows japanese",
      "local transcription without gpu"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Fully Local Transcribe는 압축을 푼 폴더에서 바로 실행됩니다. 설치, 관리자 권한, 그래픽 카드가 필요 없습니다.** 개발자에 따르면 메일이나 Notion 전송을 직접 설정하지 않는 한 음성과 텍스트는 PC에 남습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "그래픽 카드가 없는 Windows PC에서 전사할 수 있습니까?",
        "answer": "그렇습니다. 개발자에 따르면 프로세서로 동작하며 NVIDIA GPU 팩은 선택 사항입니다.",
        "bullets": [
          "최소 사양은 RAM 8GB와 4코어입니다.",
          "표준 다운로드는 약 2.39GB입니다.",
          "무료 범위는 사용자의 신분과 사용 지역에 따라 다릅니다."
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
        "label": "Fully Local Transcribe 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Fully Local Transcribe의 기능",
        "anchor": "what-is-fully-local-transcribe"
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
            "text": "Fully Local Transcribe는 PC에서 전사, 화자 구분, 요약을 하는 독점 Windows 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "폴더 압축을 풀고 프로그램을 실행한 뒤 녹음하거나 파일을 추가합니다."
          }
        ],
        "items": [
          "개발자: Hoshimono Design(도쿄).",
          "버전 5.4.0, 2026년 12월 31일 공개.",
          "64비트 Windows 10·11, Microsoft Store에서도 배포.",
          "전사 언어 10개, 화면 언어는 일본어와 영어."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 1일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 Fully Local Transcribe을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Fully Local Transcribe 설치 전 확인 사항",
        "content": "**본인에게 적용되는 라이선스 조건부터 확인하십시오. 일본어 페이지와 영어 페이지의 내용이 다릅니다.**",
        "items": [
          "일본어 페이지는 개인의 사적 이용을 무료로 하지만 화자 구분, AI 요약, AI 채팅, 어휘 학습은 2주만 쓸 수 있습니다.",
          "영어 페이지는 일본 외 업무용 라이선스(14일 체험)를 안내하며 무료 Store 버전도 언급합니다.",
          "개발자에 따르면 실행 파일 이름이 일본어이며 첫 실행 때 Windows 보호 화면이 나올 수 있습니다.",
          "압축 해제에 약 8GB, 요약 포함판은 18GB가 필요합니다."
        ],
        "note": "2027년 1월 1일 확인. PromptQuorum은 Fully Local Transcribe을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-fully-local-transcribe",
        "title": "Fully Local Transcribe의 기능",
        "content": [
          "**faster-whisper large-v3-turbo로 전사하며 화자 구분과 사용자 어휘를 지원합니다.** 마이크와 컴퓨터 소리를 함께 녹음합니다.",
          "[요약 안내](https://fullylocaltranscribe.com/local-ai-summary-guide.html)에 따르면 요약과 AI 채팅은 llama.cpp의 Gemma 4 모델을 씁니다."
        ],
        "items": [
          "**언어:** 일본어, 영어, 한국어, 중국어, 노르웨이어, 덴마크어, 스웨덴어, 독일어, 프랑스어, 스페인어. 자동 감지는 파일당 한 언어입니다.",
          "**내보내기:** TXT, Word, SRT, VTT, CSV, Markdown, JSON.",
          "**어휘:** 사용자의 수정에서 단어를 익힙니다.",
          "**선택:** 16GB 이상 PC용의 더 큰 전사 모델."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**받는 방법은 개발자의 ZIP과 Microsoft Store 두 가지입니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "표준 ZIP",
            "받는 곳": "[다운로드 페이지](https://fullylocaltranscribe.com/download.html), 약 2.39GB, 압축 풀고 실행"
          },
          {
            "방법": "요약 포함판",
            "받는 곳": "같은 페이지, 약 7.2GB"
          },
          {
            "방법": "Microsoft Store",
            "받는 곳": "[스토어 페이지](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), Store가 업데이트, GPU 팩 없음"
          },
          {
            "방법": "GPU 팩",
            "받는 곳": "선택 사항, 약 1.27GB, NVIDIA용"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[fullylocaltranscribe.com](https://fullylocaltranscribe.com/en/)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[fullylocaltranscribe.com/privacy.html](https://fullylocaltranscribe.com/privacy.html)"
          }
        ],
        "note": "개발자 권장 사양은 RAM 16GB·8코어, 최소는 8GB·4코어입니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**엔화로 결제하며 일본어 페이지와 영어 페이지의 가격이 다릅니다.**"
        ],
        "items": [
          "영어 페이지, 일본 외 업무용: 연 ¥7,800 또는 일시불 ¥23,400(사용자당 PC 2대까지), 14일 체험 후.",
          "일본어 페이지, 업무용: 월 ¥500, 연 ¥5,000 또는 일시불 ¥15,000.",
          "일본어 페이지, 개인 사적 이용: 전사·녹음·내보내기는 무제한 무료, 일부 AI 기능은 처음 2주만."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**개발자는 메일이나 Notion 전송을 설정하지 않으면 음성과 텍스트를 보내지 않는다고 설명합니다.**"
        ],
        "items": [
          "라이선스를 확인하고 요청 시 업데이트를 검사합니다. 자동 검사는 기본적으로 꺼져 있습니다.",
          "음성·언어 모델은 PC에서 실행됩니다.",
          "자세한 내용은 2026년 12월 31일에 개정된 [개인정보 처리방침](https://fullylocaltranscribe.com/privacy.html)에 있습니다.",
          "대화를 녹음하기 전에 참여자의 동의를 받으십시오. 규정은 국가마다 다릅니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**프로그램 설치에 관리자 권한이 필요한 업무용 PC 사용자.**",
          "**한국어를 비롯한 10개 지원 언어의 파일이나 회의를 전사하려는 분.**",
          "**Mac, Linux, 실시간 자막, 언어가 섞이는 녹음에는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**디렉터리에서 컴퓨터로 전사하는 다른 앱입니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[TranscribeIt](/ko/power-local-llm/transcribeit-review)",
            "플랫폼": "Windows",
            "주요 용도": "로컬 중심의 Windows 전사 앱"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "음성·영상 파일 오픈소스 전사"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "실시간 전사를 지원하는 오픈소스 회의 도우미"
          },
          {
            "앱": "Fully Local Transcribe",
            "플랫폼": "Windows",
            "주요 용도": "녹음 또는 가져오기, 전사, 요약"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 언어를 전사합니까?",
            "a": "일본어, 영어, 한국어, 중국어, 노르웨이어, 덴마크어, 스웨덴어, 독일어, 프랑스어, 스페인어입니다."
          },
          {
            "q": "무료입니까?",
            "a": "일부 무료입니다. 일본어 페이지에 따르면 개인의 사적 이용은 무료(일부 AI 기능은 기간 제한), 업무용은 유료입니다."
          },
          {
            "q": "인터넷이 필요합니까?",
            "a": "개발자에 따르면 전사는 오프라인에서 되고, 라이선스 확인과 업데이트에 네트워크를 씁니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "설치 없이, 그래픽 카드 없이 로컬 전사를 하려는 Windows PC에 맞습니다. AI 기능에 의존하기 전에 어떤 라이선스 조건이 적용되는지 확인하십시오. 정확도 수치는 개발자가 밝힌 것이며 PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[개발자 영어 페이지](https://fullylocaltranscribe.com/en/), 2027년 1월 1일 확인.",
          "[개발자 일본어 페이지](https://fullylocaltranscribe.com/), 2027년 1월 1일 확인.",
          "[다운로드 페이지와 변경 내역](https://fullylocaltranscribe.com/download.html), 2027년 1월 1일 확인.",
          "[일본어 가격 페이지](https://fullylocaltranscribe.com/pricing.html), 2027년 1월 1일 확인.",
          "[버전 소식](https://fullylocaltranscribe.com/news.html), 2027년 1월 1일 확인.",
          "[로컬 AI 요약 안내](https://fullylocaltranscribe.com/local-ai-summary-guide.html), 2027년 1월 1일 확인.",
          "[개인정보 처리방침](https://fullylocaltranscribe.com/privacy.html), 2027년 1월 1일 확인.",
          "[법적 고지](https://fullylocaltranscribe.com/legal.html), 2027년 1월 1일 확인.",
          "[Microsoft Store 페이지](https://apps.microsoft.com/detail/9MSZ0TXRX5ZD), 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[TranscribeIt 리뷰](/ko/power-local-llm/transcribeit-review)",
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review)",
          "[최고의 로컬 AI 회의록 앱](/ko/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
