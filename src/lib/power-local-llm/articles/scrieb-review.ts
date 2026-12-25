// Scrieb Review: local meeting recording and transcription for Mac and Windows
// Slug: scrieb-review. Companion to: meetily-review, humla-review, openscribe-review
// Sources (read 2026-12-25, no hands-on testing): scrieb.com, /download/ (changelog), /security/, /privacy/, /terms/, /impressum/, /opensource/, /de/ (EUR prices).
// USD prices from the English page; EUR from the German page. ja/pt/ko keep USD with the fallback note (vendor-billed subscription). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://scrieb.com",
    "nugget": {
      "angle": "fully offline use needs the paid plan",
      "fact": "On the free plan the app sends a SHA-256 hash and the length of each audio file and a hash of the computer ID before transcribing; only Pro transcribes with no internet connection at all.",
      "sourceUrl": "https://scrieb.com/security/",
      "readDate": "2026-12-25"
    },
    "title": "Scrieb Review: Fully Offline Mode Needs the Pro Plan",
    "seoTitle": "Scrieb Review: Fully Offline Mode Needs the Pro Plan",
    "intro": "Scrieb is a Mac and Windows app that records meetings, calls and interviews, transcribes them with Whisper and writes summaries on your own computer, according to its maker. No bot joins the call.",
    "metaDescription": "Scrieb review: local meeting transcription for Mac and Windows. On the free plan a file hash goes to the server before each transcription. Costs inside.",
    "twitterDescription": "Scrieb review: local meeting transcription for Mac and Windows. On the free plan a file hash goes to the server before each transcription. Costs inside.",
    "audience": "Mac and Windows users who want local meeting transcription and need to know what still reaches a server and what the paid plan changes.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "scrieb review",
    "targetKeywords": [
      "scrieb review",
      "scrieb transcription app",
      "scrieb offline transcription",
      "scrieb pricing",
      "local meeting transcription windows mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**Scrieb processes recordings on your Mac or PC, but working with no connection at all is a Pro feature.** **On the free plan the app checks with the maker’s server before each transcription.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Scrieb free to use?",
        "answer": "Partly. The free plan covers one hour of audio a day, recorded or imported, without a card. Pro removes the daily limit.",
        "bullets": [
          "Pro is US $24.99 a month, $99.99 for six months or $169.99 a year.",
          "Whisper covers 90+ languages, per the maker.",
          "Mac with Apple Silicon, or Windows 10 and 11."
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
        "label": "Before You Install Scrieb",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Scrieb?",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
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
            "text": "Scrieb is a desktop recorder and transcriber that labels speakers, summarizes and answers questions about your recordings locally."
          },
          {
            "type": "plain-terms",
            "text": "You record a meeting or drop in a file, and the computer itself turns it into text and a summary; the maker says the audio is never uploaded."
          }
        ],
        "items": [
          "Maintenance: the changelog dates version 1.2.5 to 15 December 2026 (the download table says 7 December), so no stale-project warning applies.",
          "Capture: app audio plus microphone, microphone only, or imported audio and video files.",
          "Export: DOCX, PDF, TXT and Markdown.",
          "Maker: Aleksandr Kozhevnikov, self-employed in Tarragona, Spain; Smart Technologies LLC d.o.o. (Serbia) publishes and signs the app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s published pages, read on 25 December 2026. PromptQuorum has not installed or tested Scrieb."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Scrieb",
        "content": "**The audio stays on your computer, but some account and usage data does not.**",
        "items": [
          "Free plan: a SHA-256 hash and the length of each audio file, plus a hash of the computer ID, go to the server, per the [security page](https://scrieb.com/security/).",
          "Switched on by default: usage statistics and crash reports, which the maker says carry no audio or text. You can turn them off.",
          "Offline: the “Never connect to the internet” setting that stops all automatic connections belongs to Pro.",
          "Recording consent is your responsibility, and the [terms](https://scrieb.com/terms/) warn that AI output can drop or misattribute words. This is not legal advice.",
          "Alternatives: [Meetily](/power-local-llm/meetily-review) also runs on Linux; [Humla](/power-local-llm/humla-review) is open source for Apple Silicon Macs."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "What Is Scrieb?",
        "content": [
          "**Scrieb records on your own machine, so no meeting bot appears in Zoom, Teams or Meet calls.** It runs speech recognition with Whisper Large v3 Turbo, Small or Medium, plus speaker identification, summaries and chat on your CPU or GPU.",
          "Scrieb’s own code is not open source. It uses open-source libraries and models, and the maker publishes the source of the LGPL libraries. Summary types include interview, meeting, lecture and voice memo, or one you write."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**Installers for macOS, Windows x64 and Windows on ARM are on the maker’s download page; one licence covers Mac and Windows.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Download",
            "Details": "[scrieb.com/download](https://scrieb.com/download/)"
          },
          {
            "Option": "Mac",
            "Details": "Apple Silicon, macOS 13 or later; no Intel Macs"
          },
          {
            "Option": "Windows",
            "Details": "Windows 10 (1903+) or 11, x64 and ARM64"
          },
          {
            "Option": "Memory",
            "Details": "8 GB recommended, 16 GB comfortable for the large model"
          },
          {
            "Option": "Pro price",
            "Details": "$24.99 a month, $99.99 / 6 months, $169.99 a year"
          },
          {
            "Option": "Website",
            "Details": "[scrieb.com](https://scrieb.com)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "A graphics card is optional (NVIDIA RTX 20-series or later, AMD or Intel Arc). Without one, Scrieb uses Whisper Small, and on an older laptop an hour of audio can take about an hour. A licence covers up to three computers at a time, and the site offers a full refund if you ask within 14 days."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**All of these are the maker’s descriptions; none was tested here.**"
        ],
        "items": [
          "**Live text.** A small menu-bar or tray window shows the transcript while you record.",
          "**Search and chat.** Questions can run across one recording or all of them, and answers name the recordings used.",
          "**Vocabulary.** You can list names and acronyms so new transcripts spell them your way.",
          "**Editing.** You correct the transcript and the summary is written from your edited version.",
          "**Encryption.** The local database can be encrypted with a key in the system keychain."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [security page](https://scrieb.com/security/) says audio, transcripts, summaries and notes are created, processed and stored locally and not transmitted to anyone.** Models download from Hugging Face, the app checks for updates at launch and for notices about every 30 minutes, and signing in adds licence checks.",
          "The [privacy policy](https://scrieb.com/privacy/) lists what an account and a purchase add: email address, a device ID, licence and payment records handled by Stripe, and IP addresses at sign-up and purchase. Its servers are with DigitalOcean in Frankfurt, according to the policy."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s declarations. PromptQuorum has not inspected the app’s network traffic, and the maker’s statements about regulated professions are not a compliance assessment."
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
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "MIT free edition, paid Pro tier",
            "Key difference": "Open-source meeting assistant; summaries through Ollama"
          },
          {
            "App": "[Humla](/power-local-llm/humla-review)",
            "Platforms": "Mac (Apple Silicon)",
            "Price / license": "MIT, free; paid cloud sync",
            "Key difference": "Open-source meeting notepad; offline with Ollama"
          },
          {
            "App": "[OpenScribe](/power-local-llm/openscribe-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "MIT, free",
            "Key difference": "Medical scribe; default note model is hosted"
          }
        ],
        "note": "Compare price, license and platforms on each app’s own page; none of these was tested against Scrieb."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does the interface have?",
            "a": "Sixteen, including English, German, French, Spanish, Portuguese, Japanese, Korean and Simplified Chinese."
          },
          {
            "q": "Can I check a transcript against the audio?",
            "a": "Yes. A player plays the recording, you edit the text, and you can re-transcribe with another model; the old version is kept."
          },
          {
            "q": "Does Scrieb announce itself in a call?",
            "a": "No. It does not join the call, so tell participants you are recording and get consent where the law requires it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Scrieb fits people who want one paid, cross-platform app that transcribes and summarizes locally and avoids meeting bots. If nothing may contact a server, budget for Pro and switch offline mode on. Accuracy, speed and the network claims were not tested here, and users who want open source should look at Meetily or Humla."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Scrieb website](https://scrieb.com) — features, plans and FAQ, read 25 December 2026.",
          "[Download page](https://scrieb.com/download/) — requirements and dated changelog.",
          "[Security page](https://scrieb.com/security/) — what reaches the server.",
          "[Privacy policy](https://scrieb.com/privacy/), [terms](https://scrieb.com/terms/) and [legal notice](https://scrieb.com/impressum/).",
          "[Open-source notice](https://scrieb.com/opensource/) — licensing of components."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily Review](/power-local-llm/meetily-review) — open-source local meeting assistant.",
          "[Humla Review](/power-local-llm/humla-review) — meeting notepad for Apple Silicon.",
          "[OpenScribe Review](/power-local-llm/openscribe-review) — open-source medical scribe.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Scrieb Review: Fully Offline Mode Needs the Pro Plan",
      "description": "Scrieb review: local meeting transcription for Mac and Windows. On the free plan a file hash goes to the server before each transcription. Costs inside.",
      "url": "https://www.promptquorum.com/power-local-llm/scrieb-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
          "name": "Scrieb"
        },
        {
          "@type": "Thing",
          "name": "Meeting transcription"
        },
        {
          "@type": "Thing",
          "name": "Whisper"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/scrieb-review"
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
          "name": "Scrieb Review",
          "item": "https://www.promptquorum.com/power-local-llm/scrieb-review"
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
    "title": "Scrieb im Test: Voll offline geht nur mit dem Pro-Abo",
    "seoTitle": "Scrieb im Test: Voll offline geht nur mit dem Pro-Abo",
    "intro": "Scrieb ist eine App für Mac und Windows, die Meetings, Anrufe und Interviews aufnimmt, mit Whisper transkribiert und laut Hersteller auf Ihrem eigenen Rechner zusammenfasst. Kein Bot nimmt am Anruf teil.",
    "metaDescription": "Scrieb geprüft: lokale Meeting-Transkription für Mac und Windows. Im Gratisplan geht vor jeder Transkription ein Datei-Hash an den Server. Alle Kosten.",
    "twitterDescription": "Scrieb geprüft: lokale Meeting-Transkription für Mac und Windows. Im Gratisplan geht vor jeder Transkription ein Datei-Hash an den Server. Alle Kosten.",
    "audience": "Nutzer von Mac und Windows, die Meetings lokal transkribieren wollen und wissen müssen, was trotzdem an einen Server geht und was das Abo ändert.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "scrieb test",
    "targetKeywords": [
      "scrieb test",
      "scrieb transkription app",
      "scrieb offline transkription",
      "scrieb preise",
      "meetings lokal transkribieren windows mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**Scrieb verarbeitet Aufnahmen auf Ihrem Mac oder PC, doch ganz ohne Verbindung zu arbeiten ist eine Pro-Funktion.** **Im kostenlosen Plan fragt die App vor jeder Transkription beim Server des Anbieters an.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist Scrieb kostenlos?",
        "answer": "Teilweise. Der Gratisplan umfasst eine Stunde Audio pro Tag, aufgenommen oder importiert, ohne Kreditkarte. Pro hebt die Tagesgrenze auf.",
        "bullets": [
          "Pro kostet 22,99 € im Monat, 89,99 € für sechs Monate oder 154,99 € im Jahr, inkl. MwSt.",
          "Whisper deckt laut Anbieter über 90 Sprachen ab.",
          "Mac mit Apple Silicon oder Windows 10 und 11."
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
        "label": "Vor der Installation von Scrieb",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Scrieb?",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch die Quellen belegte Funktionen",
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
            "text": "Scrieb ist ein Desktop-Rekorder, der Aufnahmen lokal transkribiert, Sprecher kennzeichnet, zusammenfasst und Fragen dazu beantwortet."
          },
          {
            "type": "plain-terms",
            "text": "Sie nehmen ein Meeting auf oder ziehen eine Datei hinein, und der Rechner selbst macht daraus Text und Zusammenfassung; laut Hersteller wird das Audio nie hochgeladen."
          }
        ],
        "items": [
          "Pflege: Das Changelog datiert Version 1.2.5 auf den 15. Dezember 2026 (die Download-Tabelle nennt den 7. Dezember); keine Veraltet-Warnung.",
          "Aufnahme: App-Ton plus Mikrofon, nur Mikrofon oder importierte Audio- und Videodateien.",
          "Export: DOCX, PDF, TXT und Markdown.",
          "Anbieter: Aleksandr Kozhevnikov, selbstständig in Tarragona, Spanien; Smart Technologies LLC d.o.o. (Serbien) veröffentlicht und signiert die App."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die veröffentlichten Seiten des Herstellers, gelesen am 25. Dezember 2026. PromptQuorum hat Scrieb nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Scrieb",
        "content": "**Das Audio bleibt auf Ihrem Rechner, manche Konto- und Nutzungsdaten nicht.**",
        "items": [
          "Gratisplan: Laut [Sicherheitsseite](https://scrieb.com/security/) gehen ein SHA-256-Hash und die Länge jeder Audiodatei sowie ein Hash der Rechner-ID an den Server.",
          "Ab Werk aktiv: Nutzungsstatistik und Absturzberichte, laut Anbieter ohne Audio oder Text. Sie lassen sich abschalten.",
          "Offline: Die Einstellung „Never connect to the internet“, die alle automatischen Verbindungen stoppt, gehört zu Pro.",
          "Die Einwilligung zur Aufnahme müssen Sie selbst einholen; die [Bedingungen](https://scrieb.com/terms/) warnen, dass die KI Wörter auslassen oder falsch zuordnen kann. Das ist keine Rechtsberatung.",
          "Alternativen: [Meetily](/de/power-local-llm/meetily-review) läuft auch unter Linux; [Humla](/de/power-local-llm/humla-review) ist Open Source für Macs mit Apple Silicon."
        ],
        "note": "Alle Angaben stammen von den Seiten, die unter Quellen genannt sind."
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "Was ist Scrieb?",
        "content": [
          "**Scrieb nimmt auf Ihrem eigenen Gerät auf, sodass in Zoom, Teams oder Meet kein Bot auftaucht.** Spracherkennung mit Whisper Large v3 Turbo, Small oder Medium sowie Sprechererkennung, Zusammenfassungen und Chat laufen auf CPU oder GPU.",
          "Der eigene Code von Scrieb ist nicht Open Source. Die App nutzt offene Bibliotheken und Modelle, und der Anbieter stellt den Quellcode der LGPL-Bibliotheken bereit. Zusammenfassungstypen sind Interview, Meeting, Vorlesung, Sprachnotiz oder ein eigener."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Installer für macOS, Windows x64 und Windows on ARM stehen auf der Download-Seite; eine Lizenz gilt für Mac und Windows.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "Download",
            "Angaben": "[scrieb.com/download](https://scrieb.com/de/download/)"
          },
          {
            "Option": "Mac",
            "Angaben": "Apple Silicon, ab macOS 13; keine Intel-Macs"
          },
          {
            "Option": "Windows",
            "Angaben": "Windows 10 (1903+) oder 11, x64 und ARM64"
          },
          {
            "Option": "Speicher",
            "Angaben": "8 GB empfohlen, 16 GB für das große Modell"
          },
          {
            "Option": "Pro-Preis",
            "Angaben": "22,99 € / Monat, 89,99 € / 6 Monate, 154,99 € / Jahr"
          },
          {
            "Option": "Website",
            "Angaben": "[scrieb.com](https://scrieb.com/de/)"
          },
          {
            "Option": "Datenschutz",
            "Angaben": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "Eine Grafikkarte ist optional (NVIDIA ab RTX 20, AMD oder Intel Arc). Ohne sie nutzt Scrieb Whisper Small; auf älteren Laptops kann eine Stunde Audio etwa eine Stunde dauern. Eine Lizenz gilt für bis zu drei Rechner gleichzeitig, und die Website bietet bei Anfrage innerhalb von 14 Tagen die volle Erstattung an."
      },
      "features": {
        "id": "key-features",
        "title": "Durch die Quellen belegte Funktionen",
        "content": [
          "**Das sind Beschreibungen des Anbieters; nichts davon wurde hier getestet.**"
        ],
        "items": [
          "**Live-Text.** Ein kleines Fenster in Menüleiste oder Tray zeigt das Transkript während der Aufnahme.",
          "**Suche und Chat.** Fragen gehen an eine oder alle Aufnahmen; die Antworten nennen die genutzten Aufnahmen.",
          "**Wortliste.** Namen und Abkürzungen lassen sich hinterlegen, damit neue Transkripte sie richtig schreiben.",
          "**Bearbeiten.** Sie korrigieren das Transkript, die Zusammenfassung entsteht aus Ihrer Fassung.",
          "**Verschlüsselung.** Die lokale Datenbank lässt sich mit einem Schlüssel im Schlüsselbund verschlüsseln."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Sicherheitsseite](https://scrieb.com/security/) entstehen, werden verarbeitet und gespeichert Audio, Transkripte, Zusammenfassungen und Notizen lokal und werden an niemanden übertragen.** Modelle kommen von Hugging Face, die App prüft beim Start auf Updates und etwa alle 30 Minuten auf Hinweise; mit Anmeldung kommen Lizenzprüfungen hinzu.",
          "Die [Datenschutzerklärung](https://scrieb.com/privacy/) nennt, was Konto und Kauf hinzufügen: E-Mail-Adresse, Geräte-ID, Lizenz- und Zahlungsdaten über Stripe sowie IP-Adressen bei Anmeldung und Kauf. Die Server stehen laut Erklärung bei DigitalOcean in Frankfurt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat den Netzwerkverkehr nicht untersucht; Aussagen zu regulierten Berufen sind keine Compliance-Prüfung."
          }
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
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "MIT gratis, Pro kostenpflichtig",
            "Wichtigster Unterschied": "Offener Meeting-Assistent; Zusammenfassung via Ollama"
          },
          {
            "App": "[Humla](/de/power-local-llm/humla-review)",
            "Plattformen": "Mac (Apple Silicon)",
            "Preis / Lizenz": "MIT, gratis; Cloud-Sync kostet",
            "Wichtigster Unterschied": "Offener Meeting-Notizblock; offline mit Ollama"
          },
          {
            "App": "[OpenScribe](/de/power-local-llm/openscribe-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "MIT, gratis",
            "Wichtigster Unterschied": "Arztbrief-Assistent; Notizmodell standardmäßig extern"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine wurde gegen Scrieb getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "In welchen Sprachen gibt es die Oberfläche?",
            "a": "In sechzehn, darunter Deutsch, Englisch, Französisch, Spanisch, Portugiesisch, Japanisch, Koreanisch und vereinfachtes Chinesisch."
          },
          {
            "q": "Kann ich ein Transkript mit dem Audio abgleichen?",
            "a": "Ja. Ein Player spielt die Aufnahme ab, Sie korrigieren den Text und können mit einem anderen Modell neu transkribieren; die alte Fassung bleibt."
          },
          {
            "q": "Meldet sich Scrieb im Anruf?",
            "a": "Nein. Die App tritt nicht bei; informieren Sie die Teilnehmenden und holen Sie nötige Einwilligungen ein."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Scrieb passt zu Menschen, die eine kostenpflichtige App für Mac und Windows wollen, die lokal transkribiert und zusammenfasst und ohne Meeting-Bot auskommt. Darf nichts einen Server erreichen, planen Sie Pro ein und schalten Sie den Offline-Modus ein. Genauigkeit, Tempo und Netzwerkangaben wurden hier nicht getestet; wer Open Source will, sollte Meetily oder Humla ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Scrieb](https://scrieb.com/de/) — Funktionen, Tarife und FAQ, gelesen am 25. Dezember 2026; dort stehen die Europreise.",
          "[Download-Seite](https://scrieb.com/de/download/) — Anforderungen und datiertes Changelog.",
          "[Sicherheitsseite](https://scrieb.com/security/) — was den Server erreicht.",
          "[Datenschutzerklärung](https://scrieb.com/privacy/), [Bedingungen](https://scrieb.com/terms/) und [Impressum](https://scrieb.com/impressum/).",
          "[Open-Source-Hinweis](https://scrieb.com/opensource/) — Lizenzen der Bausteine."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Meetily im Test](/de/power-local-llm/meetily-review) — offener lokaler Meeting-Assistent.",
          "[Humla im Test](/de/power-local-llm/humla-review) — Meeting-Notizblock für Apple Silicon.",
          "[OpenScribe im Test](/de/power-local-llm/openscribe-review) — offener Dokumentationsassistent für Praxen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "title": "Scrieb, notre avis : le hors ligne complet est payant",
    "seoTitle": "Scrieb, notre avis : le hors ligne complet est payant",
    "intro": "Scrieb est une application Mac et Windows qui enregistre réunions, appels et entretiens, les transcrit avec Whisper et les résume sur votre ordinateur, selon l’éditeur. Aucun robot ne rejoint l’appel.",
    "metaDescription": "Scrieb passé en revue : transcription locale de réunions sur Mac et Windows. En gratuit, une empreinte de fichier part au serveur avant chaque usage.",
    "twitterDescription": "Scrieb passé en revue : transcription locale de réunions sur Mac et Windows. En gratuit, une empreinte de fichier part au serveur avant chaque usage.",
    "audience": "Utilisateurs de Mac et Windows qui veulent transcrire leurs réunions en local et savoir ce qui atteint malgré tout un serveur et ce que change l’abonnement.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "scrieb avis",
    "targetKeywords": [
      "scrieb avis",
      "scrieb application transcription",
      "scrieb transcription hors ligne",
      "scrieb prix",
      "transcrire une réunion en local windows mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**Scrieb traite les enregistrements sur votre Mac ou PC, mais travailler sans aucune connexion est une fonction Pro.** **En version gratuite, l’application interroge le serveur de l’éditeur avant chaque transcription.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Scrieb est-il gratuit ?",
        "answer": "En partie. La formule gratuite couvre une heure d’audio par jour, enregistré ou importé, sans carte bancaire. Pro supprime la limite quotidienne.",
        "bullets": [
          "Pro coûte 22,99 € par mois, 89,99 € pour six mois ou 154,99 € par an, TVA comprise.",
          "Whisper couvre plus de 90 langues, selon l’éditeur.",
          "Mac à puce Apple, ou Windows 10 et 11."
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
        "label": "Avant d’installer Scrieb",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Scrieb ?",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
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
            "text": "Scrieb est un enregistreur de bureau qui transcrit en local, identifie les intervenants, résume et répond aux questions sur vos enregistrements."
          },
          {
            "type": "plain-terms",
            "text": "Vous enregistrez une réunion ou déposez un fichier, et l’ordinateur en tire lui-même texte et résumé ; l’éditeur dit que l’audio n’est jamais envoyé."
          }
        ],
        "items": [
          "Suivi : le journal des versions date la 1.2.5 du 15 décembre 2026 (le tableau de téléchargement dit 7 décembre) ; aucune alerte de projet délaissé.",
          "Capture : son d’une application et micro, micro seul, ou fichiers audio et vidéo importés.",
          "Export : DOCX, PDF, TXT et Markdown.",
          "Éditeur : Aleksandr Kozhevnikov, indépendant à Tarragone, Espagne ; Smart Technologies LLC d.o.o. (Serbie) publie et signe l’application."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les pages publiées par l’éditeur, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Scrieb."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Scrieb",
        "content": "**L’audio reste sur votre ordinateur, mais certaines données de compte et d’usage en sortent.**",
        "items": [
          "Gratuit : d’après la [page sécurité](https://scrieb.com/security/), une empreinte SHA-256 et la durée de chaque fichier audio, ainsi qu’une empreinte de l’identifiant du PC, sont envoyées au serveur.",
          "Activés par défaut : statistiques d’usage et rapports de plantage, sans audio ni texte selon l’éditeur. On peut les couper.",
          "Hors ligne : le réglage « Never connect to the internet », qui bloque toute connexion automatique, relève de Pro.",
          "Le consentement à l’enregistrement vous incombe, et les [conditions](https://scrieb.com/terms/) préviennent que l’IA peut omettre ou mal attribuer des mots. Ceci n’est pas un conseil juridique.",
          "Alternatives : [Meetily](/fr/power-local-llm/meetily-review) tourne aussi sous Linux ; [Humla](/fr/power-local-llm/humla-review) est open source pour les Mac à puce Apple."
        ],
        "note": "Chaque affirmation ci-dessus vient des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "Qu’est-ce que Scrieb ?",
        "content": [
          "**Scrieb enregistre sur votre machine : aucun robot n’apparaît dans les appels Zoom, Teams ou Meet.** La reconnaissance avec Whisper Large v3 Turbo, Small ou Medium, l’identification des voix, les résumés et le chat tournent sur le CPU ou le GPU.",
          "Le code de Scrieb n’est pas open source. L’application s’appuie sur des bibliothèques et modèles ouverts, et l’éditeur publie le code des bibliothèques LGPL. Les résumés suivent les types entretien, réunion, cours, mémo vocal ou un modèle à vous."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Se le procurer",
        "content": [
          "**Les installateurs macOS, Windows x64 et Windows ARM sont sur la page de téléchargement ; une licence couvre Mac et Windows.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Téléchargement",
            "Détails": "[scrieb.com/download](https://scrieb.com/fr/download/)"
          },
          {
            "Option": "Mac",
            "Détails": "Puce Apple, macOS 13+ ; pas de Mac Intel"
          },
          {
            "Option": "Windows",
            "Détails": "Windows 10 (1903+) ou 11, x64 et ARM64"
          },
          {
            "Option": "Mémoire",
            "Détails": "8 Go conseillés, 16 Go pour le grand modèle"
          },
          {
            "Option": "Prix Pro",
            "Détails": "22,99 € / mois, 89,99 € / 6 mois, 154,99 € / an"
          },
          {
            "Option": "Site web",
            "Détails": "[scrieb.com](https://scrieb.com/fr/)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "Une carte graphique est facultative (NVIDIA RTX 20 ou plus, AMD ou Intel Arc). Sans elle, Scrieb utilise Whisper Small ; sur un portable ancien, une heure d’audio peut prendre environ une heure. Une licence vaut pour trois ordinateurs à la fois, et le site propose un remboursement intégral sur demande sous 14 jours."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ce sont les descriptions de l’éditeur ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Texte en direct.** Une petite fenêtre dans la barre de menus affiche la transcription pendant l’enregistrement.",
          "**Recherche et chat.** Les questions portent sur un enregistrement ou tous, et les réponses citent ceux utilisés.",
          "**Vocabulaire.** Vous listez noms et sigles pour qu’ils soient bien écrits.",
          "**Correction.** Vous corrigez la transcription et le résumé part de votre version.",
          "**Chiffrement.** La base locale peut être chiffrée avec une clé du trousseau système."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [page sécurité](https://scrieb.com/security/) indique que l’audio, les transcriptions, les résumés et les notes sont créés, traités et stockés en local, sans transmission à quiconque.** Les modèles viennent de Hugging Face, l’application cherche des mises à jour au lancement et des notifications environ toutes les 30 minutes ; la connexion au compte ajoute des contrôles de licence.",
          "La [politique de confidentialité](https://scrieb.com/privacy/) précise ce qu’ajoutent compte et achat : adresse e-mail, identifiant d’appareil, données de licence et de paiement via Stripe, adresses IP à l’inscription et à l’achat. Les serveurs sont chez DigitalOcean à Francfort, selon ce texte."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. PromptQuorum n’a pas analysé le trafic réseau, et les propos sur les professions réglementées ne valent pas audit de conformité."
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
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Édition MIT gratuite, offre Pro",
            "Différence principale": "Assistant de réunion ouvert ; résumés via Ollama"
          },
          {
            "Application": "[Humla](/fr/power-local-llm/humla-review)",
            "Plateformes": "Mac (puce Apple)",
            "Prix / licence": "MIT, gratuit ; synchro payante",
            "Différence principale": "Carnet de réunion ouvert ; hors ligne avec Ollama"
          },
          {
            "Application": "[OpenScribe](/fr/power-local-llm/openscribe-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "MIT, gratuit",
            "Différence principale": "Scribe médical ; modèle de notes hébergé par défaut"
          }
        ],
        "note": "Vérifiez prix, licence et plateformes sur la page de chaque application ; aucune n’a été testée face à Scrieb."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "En combien de langues est l’interface ?",
            "a": "Seize, dont le français, l’anglais, l’allemand, l’espagnol, le portugais, le japonais, le coréen et le chinois simplifié."
          },
          {
            "q": "Peut-on vérifier une transcription avec l’audio ?",
            "a": "Oui. Un lecteur rejoue l’enregistrement, vous corrigez le texte et pouvez retranscrire avec un autre modèle ; l’ancienne version est conservée."
          },
          {
            "q": "Scrieb se signale-t-il dans l’appel ?",
            "a": "Non. Il ne rejoint pas l’appel : prévenez les participants et recueillez le consentement requis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Scrieb convient à qui veut une application payante, Mac et Windows, qui transcrit et résume en local sans robot de réunion. Si rien ne doit atteindre un serveur, prévoyez Pro et activez le mode hors ligne. Précision, vitesse et affirmations réseau n’ont pas été testées ici ; pour de l’open source, voyez Meetily ou Humla."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Scrieb](https://scrieb.com/fr/) — fonctions, formules et FAQ, lu le 25 décembre 2026 ; [page allemande](https://scrieb.com/de/) pour les prix en euros.",
          "[Page de téléchargement](https://scrieb.com/fr/download/) — configuration et journal daté.",
          "[Page sécurité](https://scrieb.com/security/) — ce qui atteint le serveur.",
          "[Confidentialité](https://scrieb.com/privacy/), [conditions](https://scrieb.com/terms/) et [mentions légales](https://scrieb.com/impressum/).",
          "[Mention open source](https://scrieb.com/opensource/) — licences des composants."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Meetily](/fr/power-local-llm/meetily-review) — assistant de réunion local et ouvert.",
          "[Avis sur Humla](/fr/power-local-llm/humla-review) — prise de notes de réunion sur Apple Silicon.",
          "[Avis sur OpenScribe](/fr/power-local-llm/openscribe-review) — scribe médical open source.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "title": "Scrieb a examen: trabajar sin conexión exige plan Pro",
    "seoTitle": "Scrieb a examen: trabajar sin conexión exige plan Pro",
    "intro": "Scrieb es una app para Mac y Windows que graba reuniones, llamadas y entrevistas, las transcribe con Whisper y las resume en tu propio ordenador, según su desarrollador. Ningún bot entra en la llamada.",
    "metaDescription": "Scrieb analizado: transcripción local de reuniones en Mac y Windows. En el plan gratuito se envía un hash del archivo al servidor antes de transcribir.",
    "twitterDescription": "Scrieb analizado: transcripción local de reuniones en Mac y Windows. En el plan gratuito se envía un hash del archivo al servidor antes de transcribir.",
    "audience": "Usuarios de Mac y Windows que quieren transcribir reuniones en local y saber qué llega igualmente a un servidor y qué cambia con el plan de pago.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "scrieb opiniones",
    "targetKeywords": [
      "scrieb opiniones",
      "scrieb app de transcripción",
      "scrieb transcripción sin conexión",
      "scrieb precios",
      "transcribir reuniones en local windows mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**Scrieb procesa las grabaciones en tu Mac o PC, pero trabajar sin conexión alguna es una función Pro.** **En el plan gratuito la app consulta al servidor del desarrollador antes de cada transcripción.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es gratis Scrieb?",
        "answer": "En parte. El plan gratuito cubre una hora de audio al día, grabado o importado, sin tarjeta. Pro elimina el límite diario.",
        "bullets": [
          "Pro cuesta 22,99 € al mes, 89,99 € por seis meses o 154,99 € al año en España, IVA incluido; fuera puede figurar en dólares.",
          "Whisper abarca más de 90 idiomas, según el desarrollador.",
          "Mac con Apple Silicon, o Windows 10 y 11."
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
        "label": "Antes de instalar Scrieb",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Scrieb?",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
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
            "text": "Scrieb es una grabadora de escritorio que transcribe en local, identifica hablantes, resume y responde preguntas sobre tus grabaciones."
          },
          {
            "type": "plain-terms",
            "text": "Grabas una reunión o sueltas un archivo y el propio ordenador lo convierte en texto y resumen; según el desarrollador, el audio nunca se sube."
          }
        ],
        "items": [
          "Mantenimiento: el registro de cambios fecha la versión 1.2.5 el 15 de diciembre de 2026 (la tabla de descarga dice 7 de diciembre); no hay aviso de abandono.",
          "Captura: audio de una app más micrófono, solo micrófono o archivos de audio y vídeo importados.",
          "Exportación: DOCX, PDF, TXT y Markdown.",
          "Responsable: Aleksandr Kozhevnikov, autónomo en Tarragona, España; Smart Technologies LLC d.o.o. (Serbia) publica y firma la app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas publicadas por el fabricante, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Scrieb."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Scrieb",
        "content": "**El audio se queda en tu ordenador, pero algunos datos de cuenta y uso salen.**",
        "items": [
          "Plan gratuito: según la [página de seguridad](https://scrieb.com/security/), se envían al servidor un hash SHA-256 y la duración de cada audio, además de un hash del identificador del equipo.",
          "Activadas por defecto: estadísticas de uso e informes de fallos, sin audio ni texto según el desarrollador. Puedes desactivarlas.",
          "Sin conexión: el ajuste «Never connect to the internet», que detiene toda conexión automática, es de Pro.",
          "El consentimiento para grabar es cosa tuya, y las [condiciones](https://scrieb.com/terms/) avisan de que la IA puede omitir o atribuir mal palabras. Esto no es asesoramiento legal.",
          "Alternativas: [Meetily](/es/power-local-llm/meetily-review) también funciona en Linux; [Humla](/es/power-local-llm/humla-review) es de código abierto para Macs con Apple Silicon."
        ],
        "note": "Todo lo anterior procede de las páginas indicadas en Fuentes."
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "¿Qué es Scrieb?",
        "content": [
          "**Scrieb graba en tu equipo, así que ningún bot aparece en Zoom, Teams o Meet.** El reconocimiento con Whisper Large v3 Turbo, Small o Medium, la identificación de voces, los resúmenes y el chat se ejecutan en la CPU o la GPU.",
          "El código propio de Scrieb no es abierto. Usa bibliotecas y modelos abiertos, y el desarrollador publica el código de las bibliotecas LGPL. Hay resúmenes de entrevista, reunión, clase, nota de voz o uno propio."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**Los instaladores para macOS, Windows x64 y Windows ARM están en la página de descarga; una licencia cubre Mac y Windows.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Descarga",
            "Detalles": "[scrieb.com/download](https://scrieb.com/es/download/)"
          },
          {
            "Opción": "Mac",
            "Detalles": "Apple Silicon, macOS 13+; sin Mac Intel"
          },
          {
            "Opción": "Windows",
            "Detalles": "Windows 10 (1903+) u 11, x64 y ARM64"
          },
          {
            "Opción": "Memoria",
            "Detalles": "8 GB recomendados, 16 GB para el modelo grande"
          },
          {
            "Opción": "Precio Pro",
            "Detalles": "22,99 € / mes, 89,99 € / 6 meses, 154,99 € / año"
          },
          {
            "Opción": "Web",
            "Detalles": "[scrieb.com](https://scrieb.com/es/)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "La tarjeta gráfica es opcional (NVIDIA RTX 20 o posterior, AMD o Intel Arc). Sin ella, Scrieb usa Whisper Small; en un portátil antiguo una hora de audio puede tardar cerca de una hora. Una licencia sirve para tres equipos a la vez, y la web ofrece reembolso completo si lo pides en 14 días."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Son descripciones del desarrollador; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Texto en directo.** Una ventana pequeña en la barra de menús muestra la transcripción mientras grabas.",
          "**Búsqueda y chat.** Las preguntas pueden abarcar una grabación o todas, y las respuestas citan las usadas.",
          "**Vocabulario.** Puedes listar nombres y siglas para que se escriban bien.",
          "**Edición.** Corriges la transcripción y el resumen parte de tu versión.",
          "**Cifrado.** La base de datos local puede cifrarse con una clave del llavero del sistema."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [página de seguridad](https://scrieb.com/security/) afirma que audio, transcripciones, resúmenes y notas se crean, procesan y guardan en local y no se transmiten a nadie.** Los modelos se descargan de Hugging Face, la app busca actualizaciones al abrirse y avisos cada 30 minutos aproximadamente; iniciar sesión añade comprobaciones de licencia.",
          "La [política de privacidad](https://scrieb.com/privacy/) detalla lo que añaden cuenta y compra: correo, identificador del dispositivo, datos de licencia y pago vía Stripe, e IP al registrarse y comprar. Los servidores están en DigitalOcean, en Fráncfort, según la política."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red, y lo que dice sobre profesiones reguladas no es una evaluación de cumplimiento."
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
            "Aplicación": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Edición MIT gratis, plan Pro",
            "Diferencia principal": "Asistente de reuniones abierto; resúmenes con Ollama"
          },
          {
            "Aplicación": "[Humla](/es/power-local-llm/humla-review)",
            "Plataformas": "Mac (Apple Silicon)",
            "Precio / licencia": "MIT, gratis; sincronización de pago",
            "Diferencia principal": "Bloc de reuniones abierto; sin conexión con Ollama"
          },
          {
            "Aplicación": "[OpenScribe](/es/power-local-llm/openscribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "MIT, gratis",
            "Diferencia principal": "Escriba médico; modelo de notas alojado por defecto"
          }
        ],
        "note": "Compara precio, licencia y plataformas en la página de cada aplicación; ninguna se ha probado frente a Scrieb."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿En qué idiomas está la interfaz?",
            "a": "En dieciséis, entre ellos español, inglés, alemán, francés, portugués, japonés, coreano y chino simplificado."
          },
          {
            "q": "¿Puedo cotejar la transcripción con el audio?",
            "a": "Sí. Un reproductor vuelve a sonar la grabación, corriges el texto y puedes transcribir con otro modelo; la versión anterior se conserva."
          },
          {
            "q": "¿Scrieb se anuncia en la llamada?",
            "a": "No. No entra en ella: avisa a los participantes y pide el consentimiento que exija la ley."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Scrieb encaja con quien quiere una app de pago para Mac y Windows que transcriba y resuma en local sin bots de reunión. Si nada puede llegar a un servidor, cuenta con Pro y activa el modo sin conexión. La precisión, la velocidad y las afirmaciones de red no se han probado aquí; quien quiera código abierto puede mirar Meetily o Humla."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Scrieb](https://scrieb.com/es/) — funciones, planes y preguntas, leída el 25 de diciembre de 2026; [página alemana](https://scrieb.com/de/) para precios en euros.",
          "[Página de descarga](https://scrieb.com/es/download/) — requisitos y registro fechado.",
          "[Página de seguridad](https://scrieb.com/security/) — qué llega al servidor.",
          "[Privacidad](https://scrieb.com/privacy/), [condiciones](https://scrieb.com/terms/) y [aviso legal](https://scrieb.com/impressum/).",
          "[Aviso de código abierto](https://scrieb.com/opensource/) — licencias de componentes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Meetily](/es/power-local-llm/meetily-review) — asistente de reuniones local y abierto.",
          "[Análisis de Humla](/es/power-local-llm/humla-review) — notas de reunión en Apple Silicon.",
          "[Análisis de OpenScribe](/es/power-local-llm/openscribe-review) — escriba médico de código abierto.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "title": "Scrieb analisado: ficar offline exige o plano pago Pro",
    "seoTitle": "Scrieb analisado: ficar offline exige o plano pago Pro",
    "intro": "O Scrieb é um app para Mac e Windows que grava reuniões, chamadas e entrevistas, transcreve com o Whisper e resume no seu próprio computador, segundo o desenvolvedor. Nenhum bot entra na chamada.",
    "metaDescription": "Scrieb analisado: transcrição local de reuniões no Mac e Windows. No plano grátis, um hash do arquivo vai ao servidor antes de cada transcrição. Preços.",
    "twitterDescription": "Scrieb analisado: transcrição local de reuniões no Mac e Windows. No plano grátis, um hash do arquivo vai ao servidor antes de cada transcrição. Preços.",
    "audience": "Usuários de Mac e Windows que querem transcrever reuniões localmente e saber o que ainda chega a um servidor e o que muda no plano pago.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "scrieb análise",
    "targetKeywords": [
      "scrieb análise",
      "scrieb app de transcrição",
      "scrieb transcrição offline",
      "scrieb preço",
      "transcrever reuniões localmente windows mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**O Scrieb processa as gravações no seu Mac ou PC, mas trabalhar sem conexão nenhuma é recurso do Pro.** **No plano grátis, o app consulta o servidor do desenvolvedor antes de cada transcrição.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Scrieb é grátis?",
        "answer": "Em parte. O plano grátis cobre uma hora de áudio por dia, gravado ou importado, sem cartão. O Pro remove o limite diário.",
        "bullets": [
          "O Pro custa US$ 24,99 por mês, US$ 99,99 por seis meses ou US$ 169,99 por ano. Os preços no Brasil podem variar bastante devido a impostos de importação.",
          "O Whisper abrange mais de 90 idiomas, segundo o desenvolvedor.",
          "Mac com Apple Silicon, ou Windows 10 e 11."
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
        "label": "Antes de instalar o Scrieb",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Scrieb?",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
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
            "text": "O Scrieb é um gravador de mesa que transcreve localmente, identifica quem fala, resume e responde perguntas sobre as gravações."
          },
          {
            "type": "plain-terms",
            "text": "Você grava uma reunião ou solta um arquivo e o próprio computador gera texto e resumo; segundo o desenvolvedor, o áudio nunca é enviado."
          }
        ],
        "items": [
          "Manutenção: o registro de mudanças data a versão 1.2.5 de 15 de dezembro de 2026 (a tabela de download diz 7 de dezembro); não há alerta de abandono.",
          "Captura: áudio de um app mais microfone, só microfone ou arquivos de áudio e vídeo importados.",
          "Exportação: DOCX, PDF, TXT e Markdown.",
          "Responsável: Aleksandr Kozhevnikov, autônomo em Tarragona, Espanha; a Smart Technologies LLC d.o.o. (Sérvia) publica e assina o app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas publicadas pelo desenvolvedor, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Scrieb."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Scrieb",
        "content": "**O áudio fica no seu computador, mas alguns dados de conta e uso saem.**",
        "items": [
          "Plano grátis: segundo a [página de segurança](https://scrieb.com/security/), vão ao servidor um hash SHA-256 e a duração de cada áudio, além de um hash do ID do computador.",
          "Ativos por padrão: estatísticas de uso e relatórios de falhas, sem áudio nem texto segundo o desenvolvedor. Dá para desligar.",
          "Offline: a opção “Never connect to the internet”, que interrompe toda conexão automática, é do Pro.",
          "O consentimento para gravar é sua responsabilidade, e os [termos](https://scrieb.com/terms/) avisam que a IA pode omitir ou atribuir mal palavras. Isto não é aconselhamento jurídico.",
          "Alternativas: o [Meetily](/pt/power-local-llm/meetily-review) também roda no Linux; o [Humla](/pt/power-local-llm/humla-review) é de código aberto para Macs com Apple Silicon."
        ],
        "note": "Tudo o que está acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "O que é o Scrieb?",
        "content": [
          "**O Scrieb grava na sua máquina, então nenhum bot aparece no Zoom, Teams ou Meet.** O reconhecimento com Whisper Large v3 Turbo, Small ou Medium, a identificação de vozes, os resumos e o chat rodam na CPU ou GPU.",
          "O código do próprio Scrieb não é aberto. Ele usa bibliotecas e modelos abertos, e o desenvolvedor publica o código das bibliotecas LGPL. Há resumos de entrevista, reunião, aula, nota de voz ou um seu."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**Os instaladores para macOS, Windows x64 e Windows ARM estão na página de download; uma licença cobre Mac e Windows.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Download",
            "Detalhes": "[scrieb.com/download](https://scrieb.com/pt/download/)"
          },
          {
            "Opção": "Mac",
            "Detalhes": "Apple Silicon, macOS 13+; sem Mac Intel"
          },
          {
            "Opção": "Windows",
            "Detalhes": "Windows 10 (1903+) ou 11, x64 e ARM64"
          },
          {
            "Opção": "Memória",
            "Detalhes": "8 GB recomendados, 16 GB para o modelo grande"
          },
          {
            "Opção": "Preço Pro",
            "Detalhes": "US$ 24,99 / mês, US$ 99,99 / 6 meses, US$ 169,99 / ano"
          },
          {
            "Opção": "Site",
            "Detalhes": "[scrieb.com](https://scrieb.com/pt/)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "A placa de vídeo é opcional (NVIDIA RTX 20 ou superior, AMD ou Intel Arc). Sem ela, o Scrieb usa o Whisper Small; em um notebook antigo, uma hora de áudio pode levar cerca de uma hora. Uma licença vale para três computadores ao mesmo tempo, e o site oferece reembolso integral se pedido em 14 dias."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**São descrições do desenvolvedor; nenhuma foi testada aqui.**"
        ],
        "items": [
          "**Texto ao vivo.** Uma pequena janela na barra de menus mostra a transcrição durante a gravação.",
          "**Busca e chat.** As perguntas podem abranger uma gravação ou todas, e as respostas citam as usadas.",
          "**Vocabulário.** Você lista nomes e siglas para serem escritos corretamente.",
          "**Edição.** Você corrige a transcrição e o resumo parte da sua versão.",
          "**Criptografia.** O banco local pode ser criptografado com uma chave do chaveiro do sistema."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [página de segurança](https://scrieb.com/security/) afirma que áudio, transcrições, resumos e notas são criados, processados e guardados localmente e não são transmitidos a ninguém.** Os modelos vêm do Hugging Face, o app procura atualizações ao abrir e avisos a cada 30 minutos aproximadamente; entrar na conta acrescenta verificações de licença.",
          "A [política de privacidade](https://scrieb.com/privacy/) mostra o que conta e compra acrescentam: e-mail, ID do aparelho, dados de licença e pagamento via Stripe e IP no cadastro e na compra. Os servidores ficam na DigitalOcean, em Frankfurt, segundo a política."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede, e o que se diz sobre profissões reguladas não é uma avaliação de conformidade."
          }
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
            "Aplicativo": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Edição MIT grátis, plano Pro",
            "Principal diferença": "Assistente de reuniões aberto; resumos via Ollama"
          },
          {
            "Aplicativo": "[Humla](/pt/power-local-llm/humla-review)",
            "Plataformas": "Mac (Apple Silicon)",
            "Preço / licença": "MIT, grátis; sincronização paga",
            "Principal diferença": "Bloco de reuniões aberto; offline com Ollama"
          },
          {
            "Aplicativo": "[OpenScribe](/pt/power-local-llm/openscribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "MIT, grátis",
            "Principal diferença": "Escriba médico; modelo de notas hospedado por padrão"
          }
        ],
        "note": "Compare preço, licença e plataformas na página de cada aplicativo; nenhum foi testado contra o Scrieb."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Em quais idiomas está a interface?",
            "a": "Em dezesseis, entre eles português, inglês, alemão, francês, espanhol, japonês, coreano e chinês simplificado."
          },
          {
            "q": "Posso conferir a transcrição com o áudio?",
            "a": "Sim. Um player toca a gravação, você corrige o texto e pode transcrever com outro modelo; a versão antiga é mantida."
          },
          {
            "q": "O Scrieb se anuncia na chamada?",
            "a": "Não. Ele não entra nela: avise os participantes e obtenha o consentimento exigido por lei."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Scrieb serve a quem quer um app pago para Mac e Windows que transcreve e resume localmente, sem bot de reunião. Se nada pode chegar a um servidor, conte com o Pro e ative o modo offline. Precisão, velocidade e afirmações de rede não foram testadas aqui; quem quer código aberto pode ver o Meetily ou o Humla."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Scrieb](https://scrieb.com/pt/) — recursos, planos e perguntas, lido em 25 de dezembro de 2026.",
          "[Página de download](https://scrieb.com/pt/download/) — requisitos e registro datado.",
          "[Página de segurança](https://scrieb.com/security/) — o que chega ao servidor.",
          "[Privacidade](https://scrieb.com/privacy/), [termos](https://scrieb.com/terms/) e [aviso legal](https://scrieb.com/impressum/).",
          "[Aviso de código aberto](https://scrieb.com/opensource/) — licenças dos componentes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review) — assistente de reuniões local e aberto.",
          "[Análise do Humla](/pt/power-local-llm/humla-review) — notas de reunião no Apple Silicon.",
          "[Análise do OpenScribe](/pt/power-local-llm/openscribe-review) — escriba médico de código aberto.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "title": "Scriebレビュー：完全オフラインはProプランのみ",
    "seoTitle": "Scriebレビュー：完全オフラインはProプランのみ",
    "intro": "ScriebはMacとWindows向けのアプリで、会議、通話、インタビューを録音し、Whisperで文字起こしと要約を自分のパソコン上で行います（提供元による）。通話にボットは参加しません。",
    "metaDescription": "Scriebレビュー。MacとWindowsで会議をローカル文字起こし。無料プランは毎回の処理前にファイルのハッシュがサーバーへ送られます。料金と注意点を整理しました。",
    "twitterDescription": "Scriebレビュー。MacとWindowsで会議をローカル文字起こし。無料プランは毎回の処理前にファイルのハッシュがサーバーへ送られます。料金と注意点を整理しました。",
    "audience": "会議をローカルで文字起こししたく、それでもサーバーに届くものと有料プランの違いを知りたいMac・Windows利用者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Scrieb レビュー",
    "targetKeywords": [
      "Scrieb レビュー",
      "Scrieb 文字起こしアプリ",
      "Scrieb オフライン 文字起こし",
      "Scrieb 料金",
      "会議 ローカル 文字起こし Windows Mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**Scriebは録音をMacやPCの中で処理しますが、接続を一切使わない利用はProの機能です。** **無料プランでは、文字起こしのたびに提供元のサーバーへ確認が行われます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Scriebは無料で使えますか？",
        "answer": "一部は無料です。無料プランは録音や取り込みを合わせて1日1時間分まで、カード登録なしで使えます。Proで1日の上限がなくなります。",
        "bullets": [
          "Proは月$24.99、6か月$99.99、年$169.99です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。",
          "提供元によるとWhisperは90以上の言語に対応します。",
          "Apple SiliconのMac、またはWindows 10と11。"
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
        "label": "Scriebを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Scriebとは？",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替手段",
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
            "text": "Scriebは録音をローカルで文字起こしし、話者を区別し、要約して質問にも答えるデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "会議を録音するかファイルを入れると、パソコン自身が文章と要約を作ります。提供元は音声をアップロードしないとしています。"
          }
        ],
        "items": [
          "保守状況：変更履歴では1.2.5は2026年12月15日（ダウンロード表は12月7日）で、更新停滞の警告は不要です。",
          "録音：アプリの音声とマイク、マイクのみ、音声・動画ファイルの取り込み。",
          "書き出し：DOCX、PDF、TXT、Markdown。",
          "提供者：スペイン・タラゴナの個人事業主Aleksandr Kozhevnikov。配布と署名はSmart Technologies LLC d.o.o.（セルビア）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは提供元の公開ページ（2026年12月25日に確認）に基づきます。PromptQuorumはScriebをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Scriebを入れる前に",
        "content": "**音声は手元に残りますが、アカウントや利用状況の一部は外へ出ます。**",
        "items": [
          "無料プラン：[セキュリティページ](https://scrieb.com/security/)によると、音声ファイルごとのSHA-256ハッシュと長さ、PCのIDのハッシュがサーバーに送られます。",
          "初期状態でオン：利用統計とクラッシュ報告です。提供元は音声や本文を含まないとしており、オフにできます。",
          "オフライン：すべての自動接続を止める「Never connect to the internet」設定はProの機能です。",
          "録音の同意を得るのは利用者の責任です。[利用規約](https://scrieb.com/terms/)はAIが語を落としたり話者を誤ったりする可能性を注意しています。これは法的助言ではありません。",
          "代替手段：[Meetily](/ja/power-local-llm/meetily-review)はLinuxにも対応、[Humla](/ja/power-local-llm/humla-review)はApple Silicon Mac向けのオープンソースです。"
        ],
        "note": "上記はすべて「情報源」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "Scriebとは？",
        "content": [
          "**Scriebは手元の端末で録音するため、Zoom、Teams、Meetにボットは現れません。** Whisper Large v3 Turbo、Small、Mediumによる認識、話者識別、要約、チャットはCPUかGPUで動きます。",
          "Scrieb本体のコードはオープンソースではありません。オープンなライブラリとモデルを使い、LGPLライブラリのソースは公開されています。インターフェースは日本語を含む16言語で、要約は録音の言語で作られます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**macOS、Windows x64、Windows ARMのインストーラーがダウンロードページにあり、1ライセンスでMacとWindowsを使えます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "内容": "[scrieb.com/download](https://scrieb.com/ja/download/)"
          },
          {
            "項目": "Mac",
            "内容": "Apple Silicon、macOS 13以降。Intel Macは非対応"
          },
          {
            "項目": "Windows",
            "内容": "Windows 10（1903以降）か11、x64とARM64"
          },
          {
            "項目": "メモリ",
            "内容": "8 GB推奨、大型モデルは16 GBが快適"
          },
          {
            "項目": "Pro価格",
            "内容": "月$24.99、6か月$99.99、年$169.99"
          },
          {
            "項目": "公式サイト",
            "内容": "[scrieb.com](https://scrieb.com/ja/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "グラフィックカードは任意です（NVIDIA RTX 20以降、AMD、Intel Arc）。ない場合はWhisper Smallになり、古いノートPCでは1時間の音声に約1時間かかることがあります。ライセンスは同時に3台まで使え、14日以内の依頼で全額返金と案内されています。変更履歴によると、価格は円でも表示・請求されます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**提供元の説明であり、ここでは試していません。**"
        ],
        "items": [
          "**ライブ表示。** メニューバーやトレイの小窓で、録音中に文字が出ます。",
          "**検索とチャット。** 1件または全録音に質問でき、答えには参照した録音が示されます。",
          "**語彙登録。** 名前や略語を登録して表記をそろえられます。",
          "**編集。** 文字起こしを直すと、要約は修正版から作られます。",
          "**暗号化。** ローカルのデータベースはOSのキーチェーンの鍵で暗号化できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[セキュリティページ](https://scrieb.com/security/)は、音声、文字起こし、要約、メモはローカルで作成・処理・保存され、外部に送らないとしています。** モデルはHugging Faceから取得し、起動時に更新、約30分ごとに通知を確認します。サインインするとライセンス確認が加わります。",
          "[プライバシーポリシー](https://scrieb.com/privacy/)によると、アカウントと購入ではメールアドレス、端末ID、Stripeで扱うライセンスと支払いの記録、登録・購入時のIPアドレスが加わります。サーバーはフランクフルトのDigitalOceanです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは提供元の申告です。PromptQuorumは通信を調べておらず、規制職種に関する記述は適合性の評価ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替手段",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "MIT無料版と有料Pro",
            "主な違い": "オープンな会議アシスタント。要約はOllama"
          },
          {
            "アプリ": "[Humla](/ja/power-local-llm/humla-review)",
            "対応環境": "Mac（Apple Silicon）",
            "価格 / ライセンス": "MIT、無料。同期は有料",
            "主な違い": "オープンな会議ノート。Ollamaでオフライン"
          },
          {
            "アプリ": "[OpenScribe](/ja/power-local-llm/openscribe-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "MIT、無料",
            "主な違い": "医療向け記録支援。既定の要約モデルは外部"
          }
        ],
        "note": "価格・ライセンス・対応環境は各アプリのページで確認してください。いずれもScriebと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "画面の表示言語は？",
            "a": "日本語、英語、ドイツ語、フランス語、韓国語、簡体字中国語などを含む16言語です。"
          },
          {
            "q": "音声と照らして確認できますか？",
            "a": "できます。再生して本文を直し、別のモデルで再文字起こしも可能で、旧版は残ります。"
          },
          {
            "q": "通話で録音中だと通知されますか？",
            "a": "されません。通話には参加しないため、相手に録音を伝え、必要な同意を得てください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Scriebは、会議ボットなしでローカルに文字起こしと要約をする有料のMac・Windowsアプリを求める人に向きます。何もサーバーに届かせたくない場合はProを選び、オフライン設定を有効にしてください。精度、速度、通信の主張はここでは試していません。オープンソースを望むならMeetilyやHumlaを検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Scrieb公式サイト](https://scrieb.com/ja/)：機能、料金、よくある質問（2026年12月25日確認）。",
          "[ダウンロードページ](https://scrieb.com/ja/download/)：動作要件と日付つきの変更履歴。",
          "[セキュリティページ](https://scrieb.com/security/)：サーバーに届く情報。",
          "[プライバシーポリシー](https://scrieb.com/privacy/)、[利用規約](https://scrieb.com/terms/)、[法的表示](https://scrieb.com/impressum/)。",
          "[オープンソース表示](https://scrieb.com/opensource/)：構成要素のライセンス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review)：ローカル動作のオープンな会議アシスタント。",
          "[Humlaレビュー](/ja/power-local-llm/humla-review)：Apple Silicon向け会議ノート。",
          "[OpenScribeレビュー](/ja/power-local-llm/openscribe-review)：オープンソースの医療記録支援。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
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
    "title": "Scrieb 评测：完全离线需要付费的 Pro 方案",
    "seoTitle": "Scrieb 评测：完全离线需要付费的 Pro 方案",
    "intro": "Scrieb 是一款 Mac 和 Windows 应用，录制会议、通话和访谈，用 Whisper 转写并在你自己的电脑上生成摘要（厂商说法）。不会有机器人加入通话。",
    "metaDescription": "Scrieb 评测：在 Mac 和 Windows 上本地转写会议录音。免费版每次转写前会向服务器发送文件哈希，完全离线需付费的 Pro 方案。价格、数据流向、系统要求和注意事项一次看清。",
    "twitterDescription": "Scrieb 评测：在 Mac 和 Windows 上本地转写会议录音。免费版每次转写前会向服务器发送文件哈希，完全离线需付费的 Pro 方案。价格、数据流向、系统要求和注意事项一次看清。",
    "audience": "想在本地转写会议、又想知道哪些信息仍会到达服务器以及付费方案有何不同的 Mac 和 Windows 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Scrieb 评测",
    "targetKeywords": [
      "Scrieb 评测",
      "Scrieb 转写软件",
      "Scrieb 离线转写",
      "Scrieb 价格",
      "本地会议转写 Windows Mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**Scrieb 在你的 Mac 或 PC 上处理录音，但完全不联网使用是 Pro 功能。** **免费版在每次转写前都会向厂商服务器做一次核对。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Scrieb 免费吗？",
        "answer": "部分免费。免费版每天可处理 1 小时音频（录制或导入合计），无需银行卡。Pro 取消每日限制。",
        "bullets": [
          "Pro 为每月 $24.99、6 个月 $99.99、每年 $169.99。",
          "厂商称 Whisper 支持 90 多种语言。",
          "需要 Apple 芯片 Mac，或 Windows 10、11。"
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
        "label": "安装 Scrieb 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Scrieb 是什么？",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的功能",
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
            "text": "Scrieb 是一款桌面录音转写工具，在本地识别发言人、生成摘要并回答关于录音的问题。"
          },
          {
            "type": "plain-terms",
            "text": "录一场会议或拖入一个文件，电脑自己把它变成文字和摘要；厂商称音频从不上传。"
          }
        ],
        "items": [
          "维护状态：更新日志标注 1.2.5 版日期为 2026年12月15日（下载表写 12月7日），无需过时警告。",
          "采集：应用声音加麦克风、仅麦克风，或导入音视频文件。",
          "导出：DOCX、PDF、TXT、Markdown。",
          "提供方：西班牙塔拉戈纳的个体经营者 Aleksandr Kozhevnikov；Smart Technologies LLC d.o.o.（塞尔维亚）负责发布和签名。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据厂商公开页面撰写（2026年12月25日查阅）。PromptQuorum 没有安装或测试过 Scrieb。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Scrieb 之前",
        "content": "**音频留在电脑上，但部分账户和使用数据会离开电脑。**",
        "items": [
          "免费版：[安全页面](https://scrieb.com/security/)称，每个音频文件的 SHA-256 哈希与时长，以及电脑 ID 的哈希会发送到服务器。",
          "默认开启：使用统计和崩溃报告，厂商称不含音频或文字，可以关闭。",
          "离线：停止一切自动连接的“Never connect to the internet”设置属于 Pro。",
          "录音授权由用户负责，[使用条款](https://scrieb.com/terms/)提醒 AI 可能漏词或张冠李戴。本文不构成法律建议。",
          "替代方案：[Meetily](/zh/power-local-llm/meetily-review) 还支持 Linux；[Humla](/zh/power-local-llm/humla-review) 是面向 Apple 芯片 Mac 的开源工具。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "Scrieb 是什么？",
        "content": [
          "**Scrieb 在本机录音，因此 Zoom、Teams 或 Meet 里不会出现机器人。** Whisper Large v3 Turbo、Small 或 Medium 的识别，以及发言人区分、摘要和对话都在 CPU 或 GPU 上运行。",
          "Scrieb 自身代码并非开源。它使用开源库和模型，厂商公开了 LGPL 库的源码。摘要类型有访谈、会议、讲座、语音备忘或自定义，并以录音所用语言输出。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**下载页提供 macOS、Windows x64 和 Windows ARM 安装包，一个许可同时用于 Mac 和 Windows。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "下载",
            "说明": "[scrieb.com/download](https://scrieb.com/zh/download/)"
          },
          {
            "项目": "Mac",
            "说明": "Apple 芯片，macOS 13 起；不支持 Intel Mac"
          },
          {
            "项目": "Windows",
            "说明": "Windows 10（1903 起）或 11，x64 与 ARM64"
          },
          {
            "项目": "内存",
            "说明": "建议 8 GB，大模型 16 GB 更从容"
          },
          {
            "项目": "Pro 价格",
            "说明": "每月 $24.99、6 个月 $99.99、每年 $169.99"
          },
          {
            "项目": "官网",
            "说明": "[scrieb.com](https://scrieb.com/zh/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "显卡非必需（NVIDIA RTX 20 系及以上、AMD 或 Intel Arc）。没有独显时使用 Whisper Small，旧笔记本处理 1 小时音频可能需约 1 小时。一个许可可同时用于 3 台电脑，官网称 14 天内来信可全额退款。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下为厂商描述，本文未测试。**"
        ],
        "items": [
          "**实时文字。** 菜单栏或托盘的小窗口在录音时显示文字。",
          "**搜索与对话。** 可针对单条或全部录音提问，回答会注明所用录音。",
          "**自定义词汇。** 可登记人名和缩写，让新转写按你的写法。",
          "**编辑。** 修改转写稿后，摘要依据修改版生成。",
          "**加密。** 本地数据库可用系统钥匙串中的密钥加密。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[安全页面](https://scrieb.com/security/)称音频、转写、摘要和笔记都在本地生成、处理和保存，不向任何方传输。** 模型从 Hugging Face 下载，应用启动时检查更新、约每 30 分钟检查通知，登录后还会核验许可。",
          "[隐私政策](https://scrieb.com/privacy/)列出账户和购买带来的数据：邮箱、设备 ID、经 Stripe 处理的许可与付款记录，以及注册和购买时的 IP。政策称服务器为 DigitalOcean 法兰克福。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为厂商声明。PromptQuorum 未检查网络流量；厂商对受监管行业的表述不等于合规评估。"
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
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "MIT 免费版，另有付费 Pro",
            "主要区别": "开源会议助手，摘要用 Ollama"
          },
          {
            "应用": "[Humla](/zh/power-local-llm/humla-review)",
            "平台": "Mac（Apple 芯片）",
            "价格 / 许可": "MIT 免费；云同步收费",
            "主要区别": "开源会议笔记，配合 Ollama 可离线"
          },
          {
            "应用": "[OpenScribe](/zh/power-local-llm/openscribe-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "MIT，免费",
            "主要区别": "医疗记录助手，默认笔记模型为托管服务"
          }
        ],
        "note": "价格、许可与平台请以各应用自己的页面为准；我们没有将它们与 Scrieb 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "界面支持哪些语言？",
            "a": "共 16 种，包括简体中文、英语、德语、法语、西班牙语、日语和韩语。"
          },
          {
            "q": "能对照音频核对文字吗？",
            "a": "可以。播放录音、修改文字，也可换模型重新转写，旧版本会保留。"
          },
          {
            "q": "Scrieb 会在通话中提示自己吗？",
            "a": "不会。它不加入通话，请告知参与者正在录音并取得法律要求的同意。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Scrieb 适合想要一款付费的 Mac、Windows 本地转写摘要应用、且不想用会议机器人的人。若不允许任何内容到达服务器，请按 Pro 预算并开启离线设置。准确率、速度和网络说法本文未测试；想要开源可看 Meetily 或 Humla。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Scrieb 官网](https://scrieb.com/zh/)：功能、套餐与常见问题（2026年12月25日查阅）。",
          "[下载页](https://scrieb.com/zh/download/)：系统要求与带日期的更新日志。",
          "[安全页面](https://scrieb.com/security/)：哪些信息到达服务器。",
          "[隐私政策](https://scrieb.com/privacy/)、[使用条款](https://scrieb.com/terms/)和[法律声明](https://scrieb.com/impressum/)。",
          "[开源声明](https://scrieb.com/opensource/)：组件许可。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Meetily 评测](/zh/power-local-llm/meetily-review)：本地开源会议助手。",
          "[Humla 评测](/zh/power-local-llm/humla-review)：Apple 芯片会议笔记。",
          "[OpenScribe 评测](/zh/power-local-llm/openscribe-review)：开源医疗记录工具。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "title": "مراجعة Scrieb: العمل دون اتصال تام يتطلب خطة Pro",
    "seoTitle": "مراجعة Scrieb: العمل دون اتصال تام يتطلب خطة Pro",
    "intro": "Scrieb تطبيق لأجهزة Mac وWindows يسجل الاجتماعات والمكالمات والمقابلات ويفرّغها باستخدام Whisper ويلخصها على حاسوبك بحسب المطوّر. ولا ينضم أي روبوت إلى المكالمة.",
    "metaDescription": "مراجعة Scrieb: تفريغ محلي للاجتماعات على Mac وWindows. في الخطة المجانية تُرسَل بصمة الملف إلى الخادم قبل كل تفريغ. الأسعار ومسار البيانات.",
    "twitterDescription": "مراجعة Scrieb: تفريغ محلي للاجتماعات على Mac وWindows. في الخطة المجانية تُرسَل بصمة الملف إلى الخادم قبل كل تفريغ. الأسعار ومسار البيانات.",
    "audience": "مستخدمو Mac وWindows الذين يريدون تفريغ الاجتماعات محلياً ومعرفة ما يصل إلى الخادم رغم ذلك وما تغيره الخطة المدفوعة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Scrieb",
    "targetKeywords": [
      "مراجعة Scrieb",
      "تطبيق Scrieb للتفريغ",
      "تفريغ صوتي دون اتصال",
      "أسعار Scrieb",
      "تفريغ الاجتماعات محلياً Windows Mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**يعالج Scrieb التسجيلات على جهاز Mac أو PC، لكن العمل دون أي اتصال ميزة في Pro.** **في الخطة المجانية يتحقق التطبيق من خادم المطوّر قبل كل تفريغ.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل Scrieb مجاني؟",
        "answer": "جزئياً. تغطي الخطة المجانية ساعة صوت يومياً، مسجلة أو مستوردة، دون بطاقة. وتلغي Pro الحد اليومي.",
        "bullets": [
          "تكلف Pro $24.99 شهرياً أو $99.99 لستة أشهر أو $169.99 سنوياً.",
          "يغطي Whisper أكثر من 90 لغة بحسب المطوّر.",
          "Mac بمعالج Apple Silicon، أو Windows 10 و11."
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
        "label": "قبل تثبيت Scrieb",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Scrieb؟",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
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
            "text": "Scrieb مسجّل لسطح المكتب يفرّغ محلياً ويميز المتحدثين ويلخص ويجيب عن أسئلة حول تسجيلاتك."
          },
          {
            "type": "plain-terms",
            "text": "تسجل اجتماعاً أو تُفلت ملفاً فيحوله الحاسوب نفسه إلى نص وملخص، ويقول المطوّر إن الصوت لا يُرفع أبداً."
          }
        ],
        "items": [
          "الصيانة: يؤرخ سجل التغييرات الإصدار 1.2.5 في 15 ديسمبر 2026 (وجدول التنزيل يقول 7 ديسمبر)، فلا حاجة إلى تحذير.",
          "الالتقاط: صوت تطبيق مع الميكروفون، أو الميكروفون وحده، أو ملفات صوت وفيديو مستوردة.",
          "التصدير: DOCX وPDF وTXT وMarkdown.",
          "الجهة: Aleksandr Kozhevnikov، عامل مستقل في تاراغونا بإسبانيا؛ وتنشر Smart Technologies LLC d.o.o. (صربيا) التطبيق وتوقّعه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على صفحات المطوّر المنشورة، وقد قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Scrieb أو اختباره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Scrieb",
        "content": "**يبقى الصوت على حاسوبك، لكن بعض بيانات الحساب والاستخدام تغادره.**",
        "items": [
          "الخطة المجانية: تذكر [صفحة الأمان](https://scrieb.com/security/) أنه تُرسَل إلى الخادم بصمة SHA-256 ومدة كل ملف صوتي وبصمة معرّف الحاسوب.",
          "مفعّلة افتراضياً: إحصاءات الاستخدام وتقارير الأعطال، دون صوت أو نص بحسب المطوّر، ويمكن إيقافها.",
          "دون اتصال: الإعداد «Never connect to the internet» الذي يوقف كل اتصال تلقائي يتبع Pro.",
          "الحصول على الموافقة على التسجيل مسؤوليتك، وتنبه [الشروط](https://scrieb.com/terms/) إلى أن الذكاء الاصطناعي قد يسقط كلمات أو ينسبها خطأ. وهذا ليس استشارة قانونية.",
          "البدائل: [Meetily](/ar/power-local-llm/meetily-review) يعمل أيضاً على Linux، و[Humla](/ar/power-local-llm/humla-review) مفتوح المصدر لأجهزة Apple Silicon."
        ],
        "note": "كل ما سبق مأخوذ من الصفحات المذكورة في قسم المصادر."
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "ما هو Scrieb؟",
        "content": [
          "**يسجل Scrieb على جهازك، فلا يظهر روبوت في مكالمات Zoom أو Teams أو Meet.** ويعمل التعرف على الكلام بنماذج Whisper Large v3 Turbo أو Small أو Medium، مع تمييز المتحدثين والملخصات والمحادثة على CPU أو GPU.",
          "شيفرة Scrieb نفسه ليست مفتوحة المصدر. وهو يستخدم مكتبات ونماذج مفتوحة، وينشر المطوّر مصدر مكتبات LGPL. ومن أنواع الملخصات المقابلة والاجتماع والمحاضرة والملاحظة الصوتية أو نوع تكتبه بنفسك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "كيف تحصل عليه",
        "content": [
          "**مثبّتات macOS وWindows x64 وWindows ARM متاحة في صفحة التنزيل، ورخصة واحدة تغطي Mac وWindows.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "التنزيل",
            "التفاصيل": "[scrieb.com/download](https://scrieb.com/download/)"
          },
          {
            "الخيار": "Mac",
            "التفاصيل": "Apple Silicon وmacOS 13؛ دون أجهزة Intel"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "Windows 10 (1903+) أو 11، x64 وARM64"
          },
          {
            "الخيار": "الذاكرة",
            "التفاصيل": "يُنصح بـ 8 GB، و16 GB للنموذج الكبير"
          },
          {
            "الخيار": "سعر Pro",
            "التفاصيل": "$24.99 شهرياً، $99.99 / 6 أشهر، $169.99 سنوياً"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[scrieb.com](https://scrieb.com)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "بطاقة الرسوميات اختيارية (NVIDIA RTX 20 أو أحدث، أو AMD، أو Intel Arc). ومن دونها يستخدم Scrieb نموذج Whisper Small، وقد تستغرق ساعة صوت نحو ساعة على حاسوب محمول قديم. وتسمح الرخصة بثلاثة حواسيب في آن واحد، ويعرض الموقع استرداداً كاملاً عند الطلب خلال 14 يوماً."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه أوصاف المطوّر، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**نص مباشر.** نافذة صغيرة في شريط القوائم تعرض النص أثناء التسجيل.",
          "**بحث ومحادثة.** يمكن السؤال عن تسجيل واحد أو الكل، وتذكر الإجابات التسجيلات المستخدمة.",
          "**مفردات مخصصة.** تضيف الأسماء والاختصارات لتُكتب بطريقتك.",
          "**التحرير.** تصحح النص فيُكتب الملخص من نسختك.",
          "**التشفير.** يمكن تشفير قاعدة البيانات المحلية بمفتاح في سلسلة مفاتيح النظام."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [صفحة الأمان](https://scrieb.com/security/) إن الصوت والنصوص والملخصات والملاحظات تُنشأ وتُعالج وتُحفظ محلياً ولا تُرسَل إلى أحد.** وتُنزَّل النماذج من Hugging Face، ويتحقق التطبيق من التحديثات عند التشغيل ومن الإشعارات كل 30 دقيقة تقريباً، ويضيف تسجيل الدخول فحوص الترخيص.",
          "وتذكر [سياسة الخصوصية](https://scrieb.com/privacy/) ما يضيفه الحساب والشراء: البريد الإلكتروني ومعرّف الجهاز وسجلات الترخيص والدفع عبر Stripe وعنوان IP عند التسجيل والشراء. والخوادم لدى DigitalOcean في فرانكفورت بحسب السياسة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم تفحص PromptQuorum حركة الشبكة، وما يقوله عن المهن المنظمة ليس تقييماً للامتثال."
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
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "إصدار MIT مجاني وخطة Pro",
            "الفرق الأساسي": "مساعد اجتماعات مفتوح؛ ملخصات عبر Ollama"
          },
          {
            "التطبيق": "[Humla](/ar/power-local-llm/humla-review)",
            "المنصات": "Mac (Apple Silicon)",
            "السعر / الترخيص": "MIT مجاني؛ المزامنة مدفوعة",
            "الفرق الأساسي": "دفتر اجتماعات مفتوح؛ دون اتصال مع Ollama"
          },
          {
            "التطبيق": "[OpenScribe](/ar/power-local-llm/openscribe-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "MIT، مجاني",
            "الفرق الأساسي": "مدوّن طبي؛ نموذج الملاحظات مستضاف افتراضياً"
          }
        ],
        "note": "قارن السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل Scrieb."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما لغات الواجهة؟",
            "a": "ست عشرة لغة، منها الإنجليزية والألمانية والفرنسية والإسبانية والبرتغالية واليابانية والكورية والصينية المبسطة، ولم ترد العربية."
          },
          {
            "q": "هل يمكنني مطابقة النص مع الصوت؟",
            "a": "نعم. يشغّل المشغّل التسجيل فتصحح النص، ويمكن إعادة التفريغ بنموذج آخر مع الاحتفاظ بالنسخة السابقة."
          },
          {
            "q": "هل يعلن Scrieb عن نفسه في المكالمة؟",
            "a": "لا. إنه لا ينضم إليها، فأبلغ المشاركين واحصل على الموافقة التي يشترطها القانون."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Scrieb من يريد تطبيقاً مدفوعاً لـ Mac وWindows يفرّغ ويلخص محلياً دون روبوت اجتماعات. وإذا كان لا يجوز أن يصل شيء إلى خادم فاحسب كلفة Pro وفعّل وضع عدم الاتصال. لم تُختبر هنا الدقة ولا السرعة ولا مزاعم الشبكة، ومن يريد مصدراً مفتوحاً فلينظر في Meetily أو Humla."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Scrieb](https://scrieb.com): الميزات والخطط والأسئلة، قُرئ في 25 ديسمبر 2026.",
          "[صفحة التنزيل](https://scrieb.com/download/): المتطلبات وسجل التغييرات المؤرخ.",
          "[صفحة الأمان](https://scrieb.com/security/): ما يصل إلى الخادم.",
          "[الخصوصية](https://scrieb.com/privacy/) و[الشروط](https://scrieb.com/terms/) و[البيان القانوني](https://scrieb.com/impressum/).",
          "[بيان المصدر المفتوح](https://scrieb.com/opensource/): تراخيص المكونات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review): مساعد اجتماعات محلي مفتوح.",
          "[مراجعة Humla](/ar/power-local-llm/humla-review): ملاحظات اجتماعات على Apple Silicon.",
          "[مراجعة OpenScribe](/ar/power-local-llm/openscribe-review): مدوّن طبي مفتوح المصدر.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي."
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
    "title": "Scrieb 리뷰: 완전 오프라인은 Pro 요금제 필요",
    "seoTitle": "Scrieb 리뷰: 완전 오프라인은 Pro 요금제 필요",
    "intro": "Scrieb은 회의, 통화, 인터뷰를 녹음해 Whisper로 받아쓰고 사용자 컴퓨터에서 요약하는 Mac·Windows 앱입니다(개발사 설명). 통화에 봇이 참여하지 않습니다.",
    "metaDescription": "Scrieb 리뷰: Mac과 Windows에서 회의를 로컬로 받아씁니다. 무료 요금제는 받아쓰기 전 파일 해시를 서버로 보냅니다. 가격과 데이터 흐름을 정리했습니다.",
    "twitterDescription": "Scrieb 리뷰: Mac과 Windows에서 회의를 로컬로 받아씁니다. 무료 요금제는 받아쓰기 전 파일 해시를 서버로 보냅니다. 가격과 데이터 흐름을 정리했습니다.",
    "audience": "회의를 로컬에서 받아쓰고 싶지만 서버에 무엇이 전달되는지, 유료 요금제가 무엇을 바꾸는지 알고 싶은 Mac·Windows 사용자입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Scrieb 리뷰",
    "targetKeywords": [
      "Scrieb 리뷰",
      "Scrieb 받아쓰기 앱",
      "Scrieb 오프라인 전사",
      "Scrieb 가격",
      "회의 로컬 전사 Windows Mac"
    ],
    "current_models_mentioned": [
      "Whisper Large v3 Turbo",
      "Whisper Small",
      "Whisper Medium"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows on ARM",
      "NVIDIA",
      "AMD",
      "Intel Arc"
    ],
    "leadAnswerBlock": "**Scrieb은 녹음을 Mac이나 PC에서 처리하지만, 연결 없이 완전히 쓰는 것은 Pro 기능입니다.** **무료 요금제에서는 받아쓰기 전마다 개발사 서버에 확인합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Scrieb은 무료입니까?",
        "answer": "일부 무료입니다. 무료 요금제는 녹음과 가져오기를 합쳐 하루 1시간까지 카드 없이 씁니다. Pro는 하루 제한을 없앱니다.",
        "bullets": [
          "Pro는 월 $24.99, 6개월 $99.99, 연 $169.99입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.",
          "개발사에 따르면 Whisper는 90개 이상의 언어를 지원합니다.",
          "Apple Silicon Mac 또는 Windows 10·11이 필요합니다."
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
        "label": "Scrieb 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Scrieb란 무엇입니까?",
        "anchor": "what-is-scrieb"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인되는 기능",
        "anchor": "key-features"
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
            "text": "Scrieb은 녹음을 로컬에서 받아쓰고 화자를 구분해 요약하며 질문에도 답하는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "회의를 녹음하거나 파일을 넣으면 컴퓨터가 직접 글과 요약을 만듭니다. 개발사는 오디오를 올리지 않는다고 합니다."
          }
        ],
        "items": [
          "유지 관리: 변경 내역상 1.2.5는 2026년 12월 15일이며(다운로드 표는 12월 7일) 방치 경고 대상이 아닙니다.",
          "녹음: 앱 소리와 마이크, 마이크만, 또는 오디오·영상 파일 가져오기.",
          "내보내기: DOCX, PDF, TXT, Markdown.",
          "제공자: 스페인 타라고나의 개인사업자 Aleksandr Kozhevnikov, 배포와 서명은 Smart Technologies LLC d.o.o.(세르비아)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 개발사가 공개한 페이지(2026년 12월 25일 확인)를 바탕으로 작성했습니다. PromptQuorum은 Scrieb을(를) 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Scrieb 설치 전 확인 사항",
        "content": "**오디오는 컴퓨터에 남지만 일부 계정·사용 데이터는 나갑니다.**",
        "items": [
          "무료 요금제: [보안 페이지](https://scrieb.com/security/)에 따르면 오디오 파일마다 SHA-256 해시와 길이, 컴퓨터 ID 해시가 서버로 전송됩니다.",
          "기본 켜짐: 사용 통계와 충돌 보고이며, 개발사는 오디오나 글이 없다고 합니다. 끌 수 있습니다.",
          "오프라인: 모든 자동 연결을 멈추는 “Never connect to the internet” 설정은 Pro 기능입니다.",
          "녹음 동의를 받는 것은 사용자의 책임이며, [이용약관](https://scrieb.com/terms/)은 AI가 단어를 빠뜨리거나 화자를 잘못 표시할 수 있다고 알립니다. 이는 법률 자문이 아닙니다.",
          "대안: [Meetily](/ko/power-local-llm/meetily-review)는 Linux도 지원하고, [Humla](/ko/power-local-llm/humla-review)는 Apple Silicon Mac용 오픈소스입니다."
        ],
        "note": "위의 모든 내용은 출처에 적은 페이지에 근거합니다."
      },
      "overview": {
        "id": "what-is-scrieb",
        "title": "Scrieb란 무엇입니까?",
        "content": [
          "**Scrieb은 내 기기에서 녹음하므로 Zoom, Teams, Meet에 봇이 나타나지 않습니다.** Whisper Large v3 Turbo, Small, Medium 인식과 화자 구분, 요약, 채팅이 CPU나 GPU에서 실행됩니다.",
          "Scrieb 자체 코드는 오픈소스가 아닙니다. 공개 라이브러리와 모델을 쓰며 LGPL 라이브러리 소스는 공개합니다. 화면 언어에 한국어가 있고 한국어 녹음의 요약 제목도 한국어로 나옵니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "구하는 방법",
        "content": [
          "**macOS, Windows x64, Windows ARM 설치 파일이 다운로드 페이지에 있으며 라이선스 하나로 Mac과 Windows를 씁니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "내용": "[scrieb.com/download](https://scrieb.com/ko/download/)"
          },
          {
            "항목": "Mac",
            "내용": "Apple Silicon, macOS 13 이상, Intel Mac 미지원"
          },
          {
            "항목": "Windows",
            "내용": "Windows 10(1903 이상) 또는 11, x64·ARM64"
          },
          {
            "항목": "메모리",
            "내용": "8 GB 권장, 큰 모델은 16 GB가 여유"
          },
          {
            "항목": "Pro 가격",
            "내용": "월 $24.99, 6개월 $99.99, 연 $169.99"
          },
          {
            "항목": "웹사이트",
            "내용": "[scrieb.com](https://scrieb.com/ko/)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[scrieb.com/privacy](https://scrieb.com/privacy/)"
          }
        ],
        "note": "그래픽 카드는 선택입니다(NVIDIA RTX 20 이상, AMD, Intel Arc). 없으면 Whisper Small을 쓰며, 오래된 노트북에서는 1시간 오디오에 약 1시간이 걸릴 수 있습니다. 라이선스는 동시에 3대까지 쓰고, 14일 이내 요청 시 전액 환불이 안내됩니다. 변경 내역에 따르면 한국에서는 원화로도 가격이 표시됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인되는 기능",
        "content": [
          "**개발사의 설명이며 여기서 테스트하지 않았습니다.**"
        ],
        "items": [
          "**실시간 글.** 메뉴 막대나 트레이의 작은 창에 녹음 중 글이 표시됩니다.",
          "**검색과 채팅.** 한 건 또는 전체 녹음에 질문하면 사용한 녹음이 표시됩니다.",
          "**사용자 어휘.** 이름과 약어를 등록해 표기를 맞춥니다.",
          "**편집.** 받아쓴 글을 고치면 요약이 수정본에서 만들어집니다.",
          "**암호화.** 로컬 데이터베이스를 시스템 키체인의 키로 암호화할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[보안 페이지](https://scrieb.com/security/)는 오디오, 받아쓴 글, 요약, 메모가 로컬에서 생성·처리·저장되며 누구에게도 전송되지 않는다고 합니다.** 모델은 Hugging Face에서 내려받고, 실행 시 업데이트를, 약 30분마다 알림을 확인하며, 로그인하면 라이선스 확인이 추가됩니다.",
          "[개인정보처리방침](https://scrieb.com/privacy/)에 따르면 계정과 구매에는 이메일, 기기 ID, Stripe가 처리하는 라이선스·결제 기록, 가입·구매 시 IP가 추가됩니다. 서버는 프랑크푸르트의 DigitalOcean입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았으며, 규제 직종에 대한 설명은 준수 평가가 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "MIT 무료판, 유료 Pro",
            "주요 차이": "오픈 회의 도우미, 요약은 Ollama"
          },
          {
            "앱": "[Humla](/ko/power-local-llm/humla-review)",
            "지원 환경": "Mac(Apple Silicon)",
            "가격 / 라이선스": "MIT 무료, 동기화 유료",
            "주요 차이": "오픈 회의 노트, Ollama로 오프라인"
          },
          {
            "앱": "[OpenScribe](/ko/power-local-llm/openscribe-review)",
            "지원 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "MIT, 무료",
            "주요 차이": "진료 기록 도우미, 기본 요약 모델은 외부 호스팅"
          }
        ],
        "note": "가격, 라이선스, 지원 환경은 각 앱의 페이지에서 확인하십시오. 어느 것도 Scrieb과(와) 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "화면 언어는 무엇입니까?",
            "a": "한국어, 영어, 독일어, 프랑스어, 일본어, 중국어 간체 등 16개 언어입니다."
          },
          {
            "q": "오디오와 대조해 확인할 수 있습니까?",
            "a": "가능합니다. 녹음을 재생해 글을 고치고 다른 모델로 다시 받아쓸 수 있으며 이전 버전은 남습니다."
          },
          {
            "q": "통화에서 녹음 중이라고 알립니까?",
            "a": "알리지 않습니다. 통화에 참여하지 않으므로 참가자에게 알리고 필요한 동의를 받으십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Scrieb은 회의 봇 없이 로컬에서 받아쓰고 요약하는 유료 Mac·Windows 앱을 원하는 사람에게 맞습니다. 서버에 아무것도 닿아서는 안 된다면 Pro 비용을 고려하고 오프라인 설정을 켜십시오. 정확도, 속도, 네트워크 주장은 여기서 테스트하지 않았으며, 오픈소스를 원하면 Meetily나 Humla를 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Scrieb 공식 사이트](https://scrieb.com/ko/): 기능, 요금제, 자주 묻는 질문(2026년 12월 25일 확인).",
          "[다운로드 페이지](https://scrieb.com/ko/download/): 요구 사항과 날짜가 있는 변경 내역.",
          "[보안 페이지](https://scrieb.com/security/): 서버에 전달되는 정보.",
          "[개인정보처리방침](https://scrieb.com/privacy/), [이용약관](https://scrieb.com/terms/), [법적 고지](https://scrieb.com/impressum/).",
          "[오픈소스 고지](https://scrieb.com/opensource/): 구성 요소 라이선스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review): 로컬 오픈 회의 도우미.",
          "[Humla 리뷰](/ko/power-local-llm/humla-review): Apple Silicon 회의 노트.",
          "[OpenScribe 리뷰](/ko/power-local-llm/openscribe-review): 오픈소스 진료 기록 도구.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  },
}
