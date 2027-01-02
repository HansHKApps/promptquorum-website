// Kea Voice Review: offline meeting transcription and minutes app (ELYSAI, Tokyo)
// Slug: kea-voice-review
// Sources (read 2027-01-01, no hands-on testing): elysai.io/keavoice (ja, en), install page, privacy policy (revised 2026-12-03), GitHub releases.
// Fact file: docs/name-search-facts/kea-voice.md
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "nugget": {
      "angle": "every line in the generated minutes links back to the moment in the recording",
      "fact": "The maker says every item in the minutes carries the time of the line it comes from and clicking it plays that line; figures that do not match the transcript are marked.",
      "sourceUrl": "https://www.elysai.io/keavoice/en",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-en.webp",
    "title": "Kea Voice Review: Click a Minute to Hear the Moment",
    "seoTitle": "Kea Voice Review: Meeting Minutes You Can Play Back",
    "intro": "Kea Voice is an app from ELYSAI, a Tokyo company, that records meetings, transcribes them and writes minutes on your own computer. The current version is 0.4.1, released on December 10, 2026. This review rests on [the product page](https://www.elysai.io/keavoice/en), the privacy policy and the release files; PromptQuorum has not installed or run Kea Voice.",
    "metaDescription": "Kea Voice records meetings and writes Japanese minutes on Mac or Windows, with each item linked to its moment in the audio. Free for personal use.",
    "twitterDescription": "Kea Voice records meetings and writes Japanese minutes on Mac or Windows, with each item linked to its moment in the audio. Free for personal use.",
    "audience": "People who hold Japanese-language meetings and want minutes made on their own computer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Kea Voice Review",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kea Voice links every item in its minutes to the moment it was said, so one click plays the audio behind it.** According to ELYSAI, recording, transcription, speaker labels and minutes all run on your Mac or Windows PC.",
    "quickAnswerTop": {
      "en": {
        "question": "Can you check a Kea Voice minute against the recording?",
        "answer": "Yes. The maker says each summary point, decision and to-do carries a time stamp that plays the matching audio.",
        "bullets": [
          "Figures that do not match the transcript are marked for checking.",
          "The text appears after the recording ends, not as live captions.",
          "Minutes are written in Japanese."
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
        "label": "Before You Install Kea Voice",
        "anchor": "before-you-install"
      },
      {
        "label": "What Kea Voice Does",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voice is an offline meeting transcription and minutes app for Apple silicon Macs and 64-bit Windows."
          },
          {
            "type": "plain-terms",
            "text": "Record or drop in a file, and your computer writes who said what and then the minutes."
          }
        ],
        "items": [
          "Maker: ELYSAI Co., Ltd., Tokyo.",
          "Version 0.4.1, released December 10, 2026.",
          "Free for personal use, up to 45 minutes per meeting, without an account.",
          "Transcribes Japanese, English and Vietnamese."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 1, 2027. PromptQuorum has not installed, run or tested Kea Voice."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Kea Voice",
        "content": "**Check your memory, your meeting length and the language you need the minutes in.**",
        "items": [
          "Minutes need 16 GB of RAM or more. The maker says 8 GB records and transcribes, but slowly.",
          "Plan for about 20 GB of free space; the first setup downloads about 3 to 5 GB.",
          "Minutes are written in Japanese, whatever is spoken.",
          "Business use is not free: companies get a 30-day trial, and the product page lists no price."
        ],
        "note": "Read on January 1, 2027; PromptQuorum has not installed or tested Kea Voice."
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "What Kea Voice Does",
        "content": [
          "**Kea Voice captures your microphone and the meeting app’s audio, then processes the recording on the computer.** The [product page](https://www.elysai.io/keavoice/en) names Zoom, Teams and Meet, and no bot joins the call.",
          "Existing audio and video files, such as MP3, WAV or MP4, can be dragged onto the window."
        ],
        "items": [
          "**Models:** open models including OpenAI’s Whisper and Alibaba’s Qwen.",
          "**Correction help:** a second listen suggests fixes for words written with the wrong characters; nothing changes unless you accept it.",
          "**Export:** TXT, SRT and PDF.",
          "**Premium:** questions across a project’s meetings, meeting detection, and Notion, Slack and Backlog copy formats."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Both installers come from the maker’s GitHub release repository.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg), macOS 14 or later on Apple silicon, notarised"
          },
          {
            "Option": "Windows",
            "How to get it": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe), 64-bit Windows 10 or 11, code-signed"
          },
          {
            "Option": "Website",
            "How to get it": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "The maker says Windows SmartScreen may still ask you to confirm a new version; the publisher shown should be ELYSAI."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**Personal use is free, including for sole proprietors and freelancers; company use needs a licence after the trial.**"
        ],
        "items": [
          "Personal use covers recording, transcription, speaker identification, minutes and export.",
          "The 30-day business trial removes the meeting length limit and adds the Premium features.",
          "The app is proprietary, and its privacy policy prohibits reverse engineering."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The maker says meeting audio, transcripts and minutes stay on your computer.**"
        ],
        "items": [
          "The network is used to download models, check for updates and send an error report when you press Send.",
          "The error report holds no meeting content; a machine code is included by default and you can leave it out, according to the [privacy policy](https://www.elysai.io/en/privacy).",
          "The optional Google Calendar link is read-only and connects your computer to Google directly.",
          "Before recording a conversation, get the participants’ consent; the rules differ between countries."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who have to show where a decision in the minutes came from.**",
          "**Teams in Japan that may not upload meeting audio to a cloud service.**",
          "**Not for Intel Macs, Linux, or anyone who needs live captions or English minutes.**"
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
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Open-source meeting assistant with live transcription"
          },
          {
            "App": "[Fully Local Transcribe](/power-local-llm/fully-local-transcribe-review)",
            "Platforms": "Windows",
            "Main job": "Japanese-made Windows transcription with local summaries"
          },
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "macOS, Windows, Linux",
            "Main job": "Open-source transcription of audio and video files"
          },
          {
            "App": "Kea Voice",
            "Platforms": "macOS, Windows",
            "Main job": "Record, transcribe and write linked minutes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does Kea Voice support?",
            "a": "The maker says it transcribes Japanese, English and Vietnamese, and the interface comes in the same three."
          },
          {
            "q": "Does it work without internet?",
            "a": "Yes, once the models are downloaded at first setup, according to the maker."
          },
          {
            "q": "Is it free for companies?",
            "a": "No. Company or organisation work is business use, with a 30-day free trial."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kea Voice fits Japanese meetings where you want to verify the minutes against the audio without uploading it. The 45-minute cap on free use, the 16 GB needed for minutes and Japanese-only minutes decide whether it suits you. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Kea Voice product page (English)](https://www.elysai.io/keavoice/en), read January 1, 2027.",
          "[Kea Voice product page (Japanese)](https://www.elysai.io/keavoice), read January 1, 2027.",
          "[Install and update guide](https://www.elysai.io/keavoice/en/install), read January 1, 2027.",
          "[Release repository](https://github.com/elysai-hub/keavoice-releases/releases), read January 1, 2027.",
          "[ELYSAI privacy policy](https://www.elysai.io/en/privacy), read January 1, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily Review](/power-local-llm/meetily-review)",
          "[Fully Local Transcribe Review](/power-local-llm/fully-local-transcribe-review)",
          "[Best local AI meeting notes apps](/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Kea Voice Review: Click a Minute to Hear the Moment",
      "description": "Kea Voice records meetings and writes Japanese minutes on Mac or Windows, with each item linked to its moment in the audio. Free for personal use.",
      "url": "https://www.promptquorum.com/power-local-llm/kea-voice-review",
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
          "name": "Kea Voice"
        },
        {
          "@type": "Thing",
          "name": "ELYSAI"
        },
        {
          "@type": "Thing",
          "name": "Meeting transcription"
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
        "@id": "https://www.promptquorum.com/power-local-llm/kea-voice-review"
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
          "name": "Kea Voice Review",
          "item": "https://www.promptquorum.com/power-local-llm/kea-voice-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-de.webp",
    "title": "Kea Voice: Protokollpunkt anklicken und die Stelle anhören",
    "seoTitle": "Kea Voice: Besprechungsprotokolle zum Nachhören am PC",
    "intro": "Kea Voice ist eine App von ELYSAI aus Tokio, die Besprechungen aufnimmt, transkribiert und das Protokoll auf dem eigenen Rechner schreibt. Aktuell ist Version 0.4.1 vom 10. Dezember 2026. Grundlage sind [die Produktseite](https://www.elysai.io/keavoice/en), die Datenschutzerklärung und die Release-Dateien; PromptQuorum hat Kea Voice weder installiert noch ausgeführt.",
    "metaDescription": "Kea Voice nimmt Besprechungen auf und schreibt japanische Protokolle auf Mac oder Windows, jeder Punkt mit Sprung zur Tonstelle. Privat kostenlos.",
    "twitterDescription": "Kea Voice nimmt Besprechungen auf und schreibt japanische Protokolle auf Mac oder Windows, jeder Punkt mit Sprung zur Tonstelle. Privat kostenlos.",
    "audience": "Alle, die Besprechungen auf Japanisch führen und Protokolle auf dem eigenen Rechner erstellen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Kea Voice im Test-Überblick",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kea Voice verknüpft jeden Protokollpunkt mit der Stelle, an der er gesagt wurde – ein Klick spielt den Ton dazu ab.** Laut ELYSAI laufen Aufnahme, Transkription, Sprechertrennung und Protokoll auf Ihrem Mac oder Windows-PC.",
    "quickAnswerTop": {
      "de": {
        "question": "Lässt sich ein Protokoll mit der Aufnahme abgleichen?",
        "answer": "Ja. Laut Hersteller trägt jeder Punkt der Zusammenfassung, jede Entscheidung und jede Aufgabe eine Zeitmarke, die die passende Stelle abspielt.",
        "bullets": [
          "Zahlen, die nicht zum Transkript passen, werden zur Prüfung markiert.",
          "Der Text entsteht nach der Aufnahme, nicht als Live-Untertitel.",
          "Protokolle werden auf Japanisch geschrieben."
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
        "label": "Vor der Installation von Kea Voice",
        "anchor": "before-you-install"
      },
      {
        "label": "Was Kea Voice macht",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voice ist eine Offline-App für Transkription und Protokolle auf Macs mit Apple Silicon und Windows (64 Bit)."
          },
          {
            "type": "plain-terms",
            "text": "Aufnehmen oder Datei hineinziehen: Ihr Rechner schreibt, wer was gesagt hat, und danach das Protokoll."
          }
        ],
        "items": [
          "Hersteller: ELYSAI Co., Ltd., Tokio.",
          "Version 0.4.1 vom 10. Dezember 2026.",
          "Privat kostenlos, bis 45 Minuten pro Besprechung, ohne Konto.",
          "Transkribiert Japanisch, Englisch und Vietnamesisch."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 1. Januar 2027. PromptQuorum hat Kea Voice weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Kea Voice",
        "content": "**Prüfen Sie Arbeitsspeicher, Besprechungsdauer und die gewünschte Protokollsprache.**",
        "items": [
          "Protokolle brauchen mindestens 16 GB RAM. Mit 8 GB wird laut Hersteller aufgenommen und transkribiert, aber langsam.",
          "Planen Sie etwa 20 GB freien Speicherplatz ein; die Ersteinrichtung lädt rund 3 bis 5 GB.",
          "Protokolle entstehen auf Japanisch, unabhängig von der gesprochenen Sprache.",
          "Geschäftliche Nutzung ist nicht kostenlos: Firmen erhalten 30 Tage Test, ein Preis steht nicht auf der Produktseite."
        ],
        "note": "Gelesen am 1. Januar 2027; PromptQuorum hat Kea Voice nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "Was Kea Voice macht",
        "content": [
          "**Kea Voice nimmt Mikrofon und Ton der Meeting-App auf und verarbeitet die Aufnahme auf dem Rechner.** Die [Produktseite](https://www.elysai.io/keavoice/en) nennt Zoom, Teams und Meet; kein Bot tritt dem Gespräch bei.",
          "Vorhandene Audio- und Videodateien wie MP3, WAV oder MP4 lassen sich ins Fenster ziehen."
        ],
        "items": [
          "**Modelle:** offene Modelle, darunter Whisper von OpenAI und Qwen von Alibaba.",
          "**Korrekturhilfe:** ein zweiter Durchlauf schlägt Korrekturen für falsch geschriebene gleichklingende Wörter vor; ohne Ihre Zustimmung ändert sich nichts.",
          "**Export:** TXT, SRT und PDF.",
          "**Premium:** Fragen über alle Besprechungen eines Projekts, Meeting-Erkennung und Kopierformate für Notion, Slack und Backlog."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Beide Installer liegen im GitHub-Release-Repository des Herstellers.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "macOS",
            "So bekommen Sie sie": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg), macOS 14 oder neuer auf Apple Silicon, notarisiert"
          },
          {
            "Variante": "Windows",
            "So bekommen Sie sie": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe), Windows 10 oder 11 (64 Bit), signiert"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "Laut Hersteller kann Windows SmartScreen bei neuen Versionen nachfragen; als Herausgeber sollte ELYSAI erscheinen."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**Die private Nutzung ist kostenlos, auch für Einzelunternehmer und Freiberufler; Firmen brauchen nach dem Test eine Lizenz.**"
        ],
        "items": [
          "Privat enthalten sind Aufnahme, Transkription, Sprechererkennung, Protokolle und Export.",
          "Der 30-tägige Firmentest hebt die Längengrenze auf und schaltet die Premium-Funktionen frei.",
          "Die App ist proprietär, und die Datenschutzerklärung untersagt Reverse Engineering."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Laut Hersteller bleiben Tonaufnahmen, Transkripte und Protokolle auf Ihrem Rechner.**"
        ],
        "items": [
          "Das Netz dient zum Laden von Modellen, zur Update-Prüfung und zum Fehlerbericht, wenn Sie auf Senden drücken.",
          "Der Bericht enthält keine Besprechungsinhalte; ein Gerätecode ist standardmäßig dabei und lässt sich laut [Datenschutzerklärung](https://www.elysai.io/en/privacy) weglassen.",
          "Die optionale Verbindung zum Google Kalender ist nur lesend und läuft direkt zwischen Ihrem Rechner und Google.",
          "Holen Sie vor einer Aufnahme die Einwilligung der Beteiligten ein; die Regeln unterscheiden sich je nach Land."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Alle, die belegen müssen, woher eine Entscheidung im Protokoll stammt.**",
          "**Teams in Japan, die keine Tonaufnahmen in die Cloud laden dürfen.**",
          "**Nicht für Intel-Macs, Linux oder wenn Live-Untertitel oder englische Protokolle nötig sind.**"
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
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Open-Source-Meeting-Assistent mit Live-Transkription"
          },
          {
            "App": "[Fully Local Transcribe](/de/power-local-llm/fully-local-transcribe-review)",
            "Plattformen": "Windows",
            "Hauptaufgabe": "Windows-Transkription aus Japan mit lokalen Zusammenfassungen"
          },
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Hauptaufgabe": "Open-Source-Transkription von Audio- und Videodateien"
          },
          {
            "App": "Kea Voice",
            "Plattformen": "macOS, Windows",
            "Hauptaufgabe": "Aufnehmen, transkribieren, verknüpfte Protokolle"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen unterstützt Kea Voice?",
            "a": "Laut Hersteller transkribiert die App Japanisch, Englisch und Vietnamesisch; die Oberfläche gibt es in denselben drei Sprachen."
          },
          {
            "q": "Funktioniert sie ohne Internet?",
            "a": "Ja, sobald die Modelle bei der Ersteinrichtung geladen sind, sagt der Hersteller."
          },
          {
            "q": "Ist sie für Firmen kostenlos?",
            "a": "Nein. Arbeit für Unternehmen oder Organisationen ist geschäftliche Nutzung mit 30 Tagen Test."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Kea Voice passt zu japanischen Besprechungen, deren Protokoll Sie ohne Upload am Ton prüfen wollen. Die 45-Minuten-Grenze der kostenlosen Nutzung, 16 GB für Protokolle und die rein japanische Protokollsprache entscheiden, ob die App passt. PromptQuorum hat sie nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite von Kea Voice (Englisch)](https://www.elysai.io/keavoice/en), gelesen am 1. Januar 2027.",
          "[Produktseite von Kea Voice (Japanisch)](https://www.elysai.io/keavoice), gelesen am 1. Januar 2027.",
          "[Anleitung zu Installation und Updates](https://www.elysai.io/keavoice/en/install), gelesen am 1. Januar 2027.",
          "[Release-Repository](https://github.com/elysai-hub/keavoice-releases/releases), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung von ELYSAI](https://www.elysai.io/en/privacy), gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Meetily im Test-Überblick](/de/power-local-llm/meetily-review)",
          "[Fully Local Transcribe im Test-Überblick](/de/power-local-llm/fully-local-transcribe-review)",
          "[Die besten lokalen KI-Apps für Besprechungsnotizen](/de/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-fr.webp",
    "title": "Kea Voice : cliquez sur un point du compte rendu et réécoutez",
    "seoTitle": "Kea Voice : des comptes rendus à réécouter d’un clic",
    "intro": "Kea Voice est une application d’ELYSAI, une société de Tokyo, qui enregistre les réunions, les transcrit et rédige le compte rendu sur votre ordinateur. La version actuelle est la 0.4.1, publiée le 10 décembre 2026. Cette présentation s’appuie sur [la page produit](https://www.elysai.io/keavoice/en), la politique de confidentialité et les fichiers publiés ; PromptQuorum n’a ni installé ni lancé Kea Voice.",
    "metaDescription": "Kea Voice enregistre vos réunions et rédige des comptes rendus en japonais sur Mac ou Windows, chaque point relié à l’audio. Gratuit en usage personnel.",
    "twitterDescription": "Kea Voice enregistre vos réunions et rédige des comptes rendus en japonais sur Mac ou Windows, chaque point relié à l’audio. Gratuit en usage personnel.",
    "audience": "Les personnes qui tiennent des réunions en japonais et veulent des comptes rendus produits sur leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Kea Voice",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kea Voice relie chaque point du compte rendu au moment où il a été dit : un clic lance l’extrait audio.** Selon ELYSAI, enregistrement, transcription, identification des locuteurs et compte rendu se font sur votre Mac ou PC Windows.",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on vérifier un compte rendu avec l’enregistrement ?",
        "answer": "Oui. Selon l’éditeur, chaque point de synthèse, décision et tâche porte un horodatage qui lit le passage correspondant.",
        "bullets": [
          "Les chiffres qui ne concordent pas avec la transcription sont signalés.",
          "Le texte apparaît après l’enregistrement, sans sous-titres en direct.",
          "Les comptes rendus sont rédigés en japonais."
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
        "label": "Avant d’installer Kea Voice",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait Kea Voice",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voice est une application hors ligne de transcription et de comptes rendus pour Mac Apple Silicon et Windows 64 bits."
          },
          {
            "type": "plain-terms",
            "text": "Enregistrez ou déposez un fichier : votre ordinateur note qui a dit quoi, puis rédige le compte rendu."
          }
        ],
        "items": [
          "Éditeur : ELYSAI Co., Ltd., Tokyo.",
          "Version 0.4.1, publiée le 10 décembre 2026.",
          "Gratuit en usage personnel, jusqu’à 45 minutes par réunion, sans compte.",
          "Transcrit le japonais, l’anglais et le vietnamien."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 1 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé Kea Voice."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Kea Voice",
        "content": "**Vérifiez votre mémoire, la durée de vos réunions et la langue voulue pour le compte rendu.**",
        "items": [
          "Le compte rendu demande 16 Go de RAM ou plus. Avec 8 Go, l’éditeur indique que l’enregistrement et la transcription fonctionnent, mais lentement.",
          "Prévoyez environ 20 Go libres ; la première installation télécharge environ 3 à 5 Go.",
          "Le compte rendu est en japonais, quelle que soit la langue parlée.",
          "L’usage professionnel n’est pas gratuit : essai de 30 jours, et la page produit n’affiche pas de tarif."
        ],
        "note": "Consulté le 1 janvier 2027 ; PromptQuorum n’a ni installé ni testé Kea Voice."
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "Ce que fait Kea Voice",
        "content": [
          "**Kea Voice capte votre micro et le son du logiciel de réunion, puis traite l’enregistrement sur l’ordinateur.** La [page produit](https://www.elysai.io/keavoice/en) cite Zoom, Teams et Meet, sans robot dans l’appel.",
          "Les fichiers audio et vidéo existants (MP3, WAV, MP4) se glissent dans la fenêtre."
        ],
        "items": [
          "**Modèles :** des modèles ouverts, dont Whisper d’OpenAI et Qwen d’Alibaba.",
          "**Aide à la correction :** une seconde écoute propose des corrections pour les homophones mal écrits ; rien ne change sans votre accord.",
          "**Export :** TXT, SRT et PDF.",
          "**Premium :** questions sur toutes les réunions d’un projet, détection de réunion, formats de copie pour Notion, Slack et Backlog."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Les deux installateurs sont dans le dépôt de versions GitHub de l’éditeur.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg), macOS 14 ou plus sur Apple Silicon, notarisé"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe), Windows 10 ou 11 64 bits, signé"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "Selon l’éditeur, Windows SmartScreen peut demander confirmation pour une nouvelle version ; l’éditeur affiché doit être ELYSAI."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**L’usage personnel est gratuit, y compris pour les indépendants ; les entreprises ont besoin d’une licence après l’essai.**"
        ],
        "items": [
          "L’usage personnel comprend enregistrement, transcription, identification des locuteurs, compte rendu et export.",
          "L’essai professionnel de 30 jours lève la limite de durée et ajoute les fonctions Premium.",
          "L’application est propriétaire et sa politique de confidentialité interdit la rétro-ingénierie."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**L’éditeur indique que l’audio, les transcriptions et les comptes rendus restent sur votre ordinateur.**"
        ],
        "items": [
          "Le réseau sert à télécharger les modèles, chercher les mises à jour et envoyer un rapport d’erreur si vous appuyez sur Envoyer.",
          "Le rapport ne contient aucun contenu de réunion ; un code machine est joint par défaut et peut être retiré, selon la [politique de confidentialité](https://www.elysai.io/en/privacy).",
          "La liaison facultative avec Google Agenda est en lecture seule et va directement de votre ordinateur à Google.",
          "Avant d’enregistrer une conversation, obtenez l’accord des participants ; les règles varient selon les pays."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Ceux qui doivent montrer d’où vient une décision du compte rendu.**",
          "**Les équipes au Japon qui ne peuvent pas envoyer l’audio dans le cloud.**",
          "**Pas pour les Mac Intel, Linux, ni si vous voulez des sous-titres en direct ou des comptes rendus en anglais.**"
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
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Assistant de réunion open source avec transcription en direct"
          },
          {
            "Application": "[Fully Local Transcribe](/fr/power-local-llm/fully-local-transcribe-review)",
            "Plateformes": "Windows",
            "Rôle principal": "Transcription Windows japonaise avec résumés locaux"
          },
          {
            "Application": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Rôle principal": "Transcription open source de fichiers audio et vidéo"
          },
          {
            "Application": "Kea Voice",
            "Plateformes": "macOS, Windows",
            "Rôle principal": "Enregistrer, transcrire, comptes rendus reliés à l’audio"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues Kea Voice prend-il en charge ?",
            "a": "Selon l’éditeur, il transcrit le japonais, l’anglais et le vietnamien, et l’interface existe dans ces trois langues."
          },
          {
            "q": "Fonctionne-t-il sans internet ?",
            "a": "Oui, une fois les modèles téléchargés à la première installation, selon l’éditeur."
          },
          {
            "q": "Est-il gratuit pour les entreprises ?",
            "a": "Non. Le travail pour une entreprise ou une organisation est un usage professionnel, avec 30 jours d’essai."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kea Voice convient aux réunions en japonais dont vous voulez vérifier le compte rendu à l’oreille sans rien envoyer. La limite gratuite de 45 minutes, les 16 Go nécessaires et le compte rendu uniquement en japonais feront la différence. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit Kea Voice (anglais)](https://www.elysai.io/keavoice/en), consulté le 1 janvier 2027.",
          "[Page produit Kea Voice (japonais)](https://www.elysai.io/keavoice), consulté le 1 janvier 2027.",
          "[Guide d’installation et de mise à jour](https://www.elysai.io/keavoice/en/install), consulté le 1 janvier 2027.",
          "[Dépôt des versions](https://github.com/elysai-hub/keavoice-releases/releases), consulté le 1 janvier 2027.",
          "[Politique de confidentialité d’ELYSAI](https://www.elysai.io/en/privacy), consulté le 1 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de Meetily](/fr/power-local-llm/meetily-review)",
          "[Présentation de Fully Local Transcribe](/fr/power-local-llm/fully-local-transcribe-review)",
          "[Les meilleures applications d’IA locale pour les comptes rendus](/fr/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-es.webp",
    "title": "Reseña de Kea Voice: pulsa un punto del acta y escúchalo",
    "seoTitle": "Kea Voice: actas de reunión que puedes volver a oír",
    "intro": "Kea Voice es una app de ELYSAI, una empresa de Tokio, que graba reuniones, las transcribe y redacta el acta en tu ordenador. La versión actual es la 0.4.1, publicada el 10 de diciembre de 2026. Esta reseña se basa en [la página del producto](https://www.elysai.io/keavoice/en), la política de privacidad y los archivos publicados; PromptQuorum no ha instalado ni ejecutado Kea Voice.",
    "metaDescription": "Kea Voice graba reuniones y redacta actas en japonés en Mac o Windows, con cada punto enlazado a su momento en el audio. Gratis para uso personal.",
    "twitterDescription": "Kea Voice graba reuniones y redacta actas en japonés en Mac o Windows, con cada punto enlazado a su momento en el audio. Gratis para uso personal.",
    "audience": "Quienes celebran reuniones en japonés y quieren las actas hechas en su propio ordenador.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Kea Voice",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kea Voice enlaza cada punto del acta con el momento en que se dijo: un clic reproduce el audio.** Según ELYSAI, grabación, transcripción, identificación de hablantes y acta se procesan en tu Mac o PC con Windows.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede comprobar un acta contra la grabación?",
        "answer": "Sí. Según el desarrollador, cada punto del resumen, decisión y tarea lleva una marca de tiempo que reproduce el fragmento.",
        "bullets": [
          "Las cifras que no coinciden con la transcripción se marcan para revisarlas.",
          "El texto aparece al terminar la grabación, sin subtítulos en directo.",
          "Las actas se redactan en japonés."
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
        "label": "Antes de instalar Kea Voice",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace Kea Voice",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voice es una app sin conexión de transcripción y actas para Mac con Apple Silicon y Windows de 64 bits."
          },
          {
            "type": "plain-terms",
            "text": "Graba o arrastra un archivo: tu ordenador anota quién dijo qué y luego escribe el acta."
          }
        ],
        "items": [
          "Desarrollador: ELYSAI Co., Ltd., Tokio.",
          "Versión 0.4.1, publicada el 10 de diciembre de 2026.",
          "Gratis para uso personal, hasta 45 minutos por reunión, sin cuenta.",
          "Transcribe japonés, inglés y vietnamita."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 1 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado Kea Voice."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Kea Voice",
        "content": "**Revisa tu memoria, la duración de tus reuniones y el idioma en que necesitas el acta.**",
        "items": [
          "Las actas requieren 16 GB de RAM o más. Con 8 GB, según el desarrollador, graba y transcribe, pero despacio.",
          "Prevé unos 20 GB libres; la primera configuración descarga entre 3 y 5 GB.",
          "El acta se escribe en japonés, se hable lo que se hable.",
          "El uso empresarial no es gratuito: hay 30 días de prueba y la página no muestra precio."
        ],
        "note": "Consultado el 1 de enero de 2027; PromptQuorum no ha instalado ni probado Kea Voice."
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "Qué hace Kea Voice",
        "content": [
          "**Kea Voice capta tu micrófono y el audio de la app de reuniones y procesa la grabación en el ordenador.** La [página del producto](https://www.elysai.io/keavoice/en) cita Zoom, Teams y Meet, sin bots en la llamada.",
          "También puedes arrastrar a la ventana archivos de audio y vídeo como MP3, WAV o MP4."
        ],
        "items": [
          "**Modelos:** modelos abiertos, entre ellos Whisper de OpenAI y Qwen de Alibaba.",
          "**Ayuda para corregir:** una segunda escucha propone cambios en palabras homófonas mal escritas; nada cambia sin tu visto bueno.",
          "**Exportación:** TXT, SRT y PDF.",
          "**Premium:** preguntas sobre las reuniones de un proyecto, detección de reuniones y formatos para Notion, Slack y Backlog."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Los dos instaladores están en el repositorio de versiones de GitHub del desarrollador.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo obtenerla": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg), macOS 14 o posterior en Apple Silicon, notarizado"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerla": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe), Windows 10 u 11 de 64 bits, firmado"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "Según el desarrollador, Windows SmartScreen puede pedir confirmación con una versión nueva; el editor mostrado debe ser ELYSAI."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**El uso personal es gratis, también para autónomos; las empresas necesitan licencia después de la prueba.**"
        ],
        "items": [
          "El uso personal incluye grabación, transcripción, identificación de hablantes, actas y exportación.",
          "La prueba empresarial de 30 días quita el límite de duración y añade las funciones Premium.",
          "La app es propietaria y su política de privacidad prohíbe la ingeniería inversa."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**El desarrollador afirma que el audio, las transcripciones y las actas se quedan en tu ordenador.**"
        ],
        "items": [
          "La red se usa para descargar modelos, buscar actualizaciones y enviar un informe de error cuando pulsas Enviar.",
          "El informe no lleva contenido de reuniones; incluye por defecto un código del equipo que puedes quitar, según la [política de privacidad](https://www.elysai.io/en/privacy).",
          "La conexión opcional con Google Calendar es de solo lectura y va directa de tu equipo a Google.",
          "Antes de grabar una conversación, pide el consentimiento de los participantes; las normas cambian según el país."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes tienen que demostrar de dónde sale una decisión del acta.**",
          "**Equipos en Japón que no pueden subir audio a la nube.**",
          "**No es para Mac con Intel, Linux, ni si necesitas subtítulos en directo o actas en inglés.**"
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
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Asistente de reuniones de código abierto con transcripción en directo"
          },
          {
            "App": "[Fully Local Transcribe](/es/power-local-llm/fully-local-transcribe-review)",
            "Plataformas": "Windows",
            "Función principal": "Transcripción japonesa para Windows con resúmenes locales"
          },
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Función principal": "Transcripción de código abierto de audio y vídeo"
          },
          {
            "App": "Kea Voice",
            "Plataformas": "macOS, Windows",
            "Función principal": "Grabar, transcribir y actas enlazadas al audio"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas admite Kea Voice?",
            "a": "Según el desarrollador, transcribe japonés, inglés y vietnamita, y la interfaz está en esos tres."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "Sí, una vez descargados los modelos en la primera configuración, según el desarrollador."
          },
          {
            "q": "¿Es gratis para empresas?",
            "a": "No. El trabajo para una empresa u organización es uso comercial, con 30 días de prueba."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Kea Voice encaja en reuniones en japonés cuyo acta quieres verificar con el audio sin subirlo. El límite gratuito de 45 minutos, los 16 GB para las actas y que solo se redacten en japonés decidirán si te sirve. PromptQuorum no la ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de Kea Voice (inglés)](https://www.elysai.io/keavoice/en), consultado el 1 de enero de 2027.",
          "[Página de Kea Voice (japonés)](https://www.elysai.io/keavoice), consultado el 1 de enero de 2027.",
          "[Guía de instalación y actualización](https://www.elysai.io/keavoice/en/install), consultado el 1 de enero de 2027.",
          "[Repositorio de versiones](https://github.com/elysai-hub/keavoice-releases/releases), consultado el 1 de enero de 2027.",
          "[Política de privacidad de ELYSAI](https://www.elysai.io/en/privacy), consultado el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Meetily](/es/power-local-llm/meetily-review)",
          "[Reseña de Fully Local Transcribe](/es/power-local-llm/fully-local-transcribe-review)",
          "[Las mejores apps de IA local para notas de reuniones](/es/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-pt.webp",
    "title": "Análise do Kea Voice: clique num item da ata e ouça",
    "seoTitle": "Kea Voice: atas de reunião que você pode ouvir de novo",
    "intro": "O Kea Voice é um app da ELYSAI, empresa de Tóquio, que grava reuniões, transcreve e escreve a ata no seu computador. A versão atual é a 0.4.1, lançada em 10 de dezembro de 2026. Esta análise se baseia na [página do produto](https://www.elysai.io/keavoice/en), na política de privacidade e nos arquivos publicados; o PromptQuorum não instalou nem executou o Kea Voice.",
    "metaDescription": "O Kea Voice grava reuniões e escreve atas em japonês no Mac ou Windows, com cada item ligado ao momento do áudio. É grátis para uso pessoal.",
    "twitterDescription": "O Kea Voice grava reuniões e escreve atas em japonês no Mac ou Windows, com cada item ligado ao momento do áudio. É grátis para uso pessoal.",
    "audience": "Quem faz reuniões em japonês e quer atas geradas no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Kea Voice",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Kea Voice liga cada item da ata ao momento em que foi dito: um clique toca o áudio.** Segundo a ELYSAI, gravação, transcrição, identificação de falantes e ata rodam no seu Mac ou PC com Windows.",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para conferir uma ata com a gravação?",
        "answer": "Sim. Segundo o desenvolvedor, cada ponto do resumo, decisão e tarefa traz a marca de tempo que toca o trecho.",
        "bullets": [
          "Números que não batem com a transcrição são marcados para conferência.",
          "O texto sai depois da gravação, sem legendas ao vivo.",
          "As atas são escritas em japonês."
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
        "label": "Antes de instalar o Kea Voice",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o Kea Voice faz",
        "anchor": "what-is-kea-voice"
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
            "text": "O Kea Voice é um app offline de transcrição e atas para Macs com Apple Silicon e Windows de 64 bits."
          },
          {
            "type": "plain-terms",
            "text": "Grave ou arraste um arquivo: seu computador anota quem disse o quê e depois escreve a ata."
          }
        ],
        "items": [
          "Desenvolvedor: ELYSAI Co., Ltd., Tóquio.",
          "Versão 0.4.1, lançada em 10 de dezembro de 2026.",
          "Grátis para uso pessoal, até 45 minutos por reunião, sem conta.",
          "Transcreve japonês, inglês e vietnamita."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 1 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o Kea Voice."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Kea Voice",
        "content": "**Confira a memória, a duração das reuniões e o idioma em que precisa da ata.**",
        "items": [
          "Atas exigem 16 GB de RAM ou mais. Com 8 GB, segundo o desenvolvedor, grava e transcreve, mas devagar.",
          "Reserve cerca de 20 GB livres; a primeira configuração baixa de 3 a 5 GB.",
          "A ata é escrita em japonês, qualquer que seja o idioma falado.",
          "Uso empresarial não é grátis: há teste de 30 dias e a página não mostra preço."
        ],
        "note": "Lido em 1 de janeiro de 2027; o PromptQuorum não instalou nem testou o Kea Voice."
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "O que o Kea Voice faz",
        "content": [
          "**O Kea Voice capta seu microfone e o áudio do app de reunião e processa a gravação no computador.** A [página do produto](https://www.elysai.io/keavoice/en) cita Zoom, Teams e Meet, sem robô na chamada.",
          "Arquivos de áudio e vídeo como MP3, WAV ou MP4 podem ser arrastados para a janela."
        ],
        "items": [
          "**Modelos:** modelos abertos, entre eles o Whisper da OpenAI e o Qwen da Alibaba.",
          "**Ajuda na correção:** uma segunda escuta sugere ajustes em palavras homófonas escritas errado; nada muda sem sua aprovação.",
          "**Exportação:** TXT, SRT e PDF.",
          "**Premium:** perguntas sobre as reuniões de um projeto, detecção de reunião e formatos para Notion, Slack e Backlog."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Os dois instaladores ficam no repositório de versões do desenvolvedor no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg), macOS 14 ou mais recente em Apple Silicon, notarizado"
          },
          {
            "Opção": "Windows",
            "Como obter": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe), Windows 10 ou 11 de 64 bits, assinado"
          },
          {
            "Opção": "Site",
            "Como obter": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "Segundo o desenvolvedor, o Windows SmartScreen pode pedir confirmação numa versão nova; o editor exibido deve ser a ELYSAI."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**O uso pessoal é grátis, inclusive para autônomos; empresas precisam de licença após o teste.**"
        ],
        "items": [
          "O uso pessoal inclui gravação, transcrição, identificação de falantes, atas e exportação.",
          "O teste empresarial de 30 dias tira o limite de duração e libera os recursos Premium.",
          "O app é proprietário e a política de privacidade proíbe engenharia reversa."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**O desenvolvedor afirma que áudio, transcrições e atas ficam no seu computador.**"
        ],
        "items": [
          "A rede é usada para baixar modelos, verificar atualizações e enviar um relatório de erro quando você clica em Enviar.",
          "O relatório não traz conteúdo de reuniões; um código da máquina vai por padrão e pode ser retirado, segundo a [política de privacidade](https://www.elysai.io/en/privacy).",
          "A conexão opcional com o Google Agenda é somente leitura e vai direto do seu computador ao Google.",
          "Antes de gravar uma conversa, peça o consentimento dos participantes; as regras variam de país para país."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem precisa mostrar de onde veio uma decisão da ata.**",
          "**Equipes no Japão que não podem enviar áudio para a nuvem.**",
          "**Não serve para Macs Intel, Linux, nem para quem precisa de legendas ao vivo ou atas em inglês.**"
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
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Assistente de reuniões de código aberto com transcrição ao vivo"
          },
          {
            "App": "[Fully Local Transcribe](/pt/power-local-llm/fully-local-transcribe-review)",
            "Plataformas": "Windows",
            "Função principal": "Transcrição japonesa para Windows com resumos locais"
          },
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Função principal": "Transcrição de código aberto de áudio e vídeo"
          },
          {
            "App": "Kea Voice",
            "Plataformas": "macOS, Windows",
            "Função principal": "Gravar, transcrever e atas ligadas ao áudio"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas o Kea Voice suporta?",
            "a": "Segundo o desenvolvedor, transcreve japonês, inglês e vietnamita, e a interface existe nos mesmos três."
          },
          {
            "q": "Funciona sem internet?",
            "a": "Sim, depois que os modelos são baixados na primeira configuração, segundo o desenvolvedor."
          },
          {
            "q": "É grátis para empresas?",
            "a": "Não. Trabalho para empresa ou organização é uso comercial, com 30 dias de teste."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Kea Voice atende reuniões em japonês cuja ata você quer conferir no áudio sem enviá-lo. O limite gratuito de 45 minutos, os 16 GB para atas e a ata somente em japonês decidem se ele serve para você. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do Kea Voice (inglês)](https://www.elysai.io/keavoice/en), lido em 1 de janeiro de 2027.",
          "[Página do Kea Voice (japonês)](https://www.elysai.io/keavoice), lido em 1 de janeiro de 2027.",
          "[Guia de instalação e atualização](https://www.elysai.io/keavoice/en/install), lido em 1 de janeiro de 2027.",
          "[Repositório de versões](https://github.com/elysai-hub/keavoice-releases/releases), lido em 1 de janeiro de 2027.",
          "[Política de privacidade da ELYSAI](https://www.elysai.io/en/privacy), lido em 1 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review)",
          "[Análise do Fully Local Transcribe](/pt/power-local-llm/fully-local-transcribe-review)",
          "[Os melhores apps de IA local para notas de reunião](/pt/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-ja.webp",
    "title": "Kea Voiceレビュー：議事録から発言の音声へ",
    "seoTitle": "Kea Voiceレビュー：音声に戻れる議事録作成",
    "intro": "Kea Voiceは、東京の株式会社ELYSAIが提供する、会議の録音、文字起こし、議事録作成を自分のパソコンで行うアプリです。現在の版は2026年12月10日公開の0.4.1です。本記事は[製品ページ](https://www.elysai.io/keavoice)、プライバシーポリシー、配布ファイルに基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "Kea VoiceはMacとWindowsで会議を録音し、PC内で日本語の議事録を作成。各項目から発言時点の音声を再生できます。個人利用は無料です。",
    "twitterDescription": "Kea VoiceはMacとWindowsで会議を録音し、PC内で日本語の議事録を作成。各項目から発言時点の音声を再生できます。個人利用は無料です。",
    "audience": "日本語の会議の議事録を、自分のパソコンで作りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Kea Voice レビュー",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kea Voiceは議事録の各項目を発言した時点と結び付けるため、クリックすれば根拠の音声を聞き直せます。** ELYSAIによると、録音、文字起こし、話者の識別、議事録作成はすべてMacかWindowsのPC内で行われます。",
    "quickAnswerTop": {
      "ja": {
        "question": "議事録を録音で確かめられますか？",
        "answer": "はい。開発元によると、要約、決定事項、TODOの各項目に時刻が付き、該当する音声を再生できます。",
        "bullets": [
          "文字起こしと合わない数字には確認の印が付きます。",
          "テキストは録音終了後に作成され、リアルタイム字幕はありません。",
          "議事録は日本語で作成されます。"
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
        "label": "Kea Voiceを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Kea Voiceでできること",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voiceは、Apple Silicon搭載Macと64ビットWindows向けの、オフラインで使える文字起こし・議事録アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "録音するかファイルを入れると、PCが話者ごとの文字起こしと議事録を作ります。"
          }
        ],
        "items": [
          "開発元：株式会社ELYSAI（東京）。",
          "バージョン0.4.1（2026年12月10日公開）。",
          "個人利用は無料（1会議45分まで、登録不要）。",
          "日本語、英語、ベトナム語の文字起こしに対応。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月1日確認）に基づきます。PromptQuorumはKea Voiceをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kea Voiceを入れる前に",
        "content": "**メモリ、会議の長さ、議事録の言語を確認してください。**",
        "items": [
          "議事録の作成には16GB以上のメモリが必要です。8GBでは録音と文字起こしは可能ですが時間がかかります。",
          "空き容量は20GB程度を見込んでください。初回設定で約3〜5GBをダウンロードします。",
          "話された言語にかかわらず、議事録は日本語です。",
          "法人利用は無料ではありません。30日間の無料トライアルがあり、製品ページに価格の記載はありません。"
        ],
        "note": "2027年1月1日確認。PromptQuorumはKea Voiceをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "Kea Voiceでできること",
        "content": [
          "**Kea Voiceはマイクと会議アプリの音声を録音し、PC内で処理します。** [製品ページ](https://www.elysai.io/keavoice)はZoom、Teams、Meetを挙げており、ボットは参加しません。",
          "MP3、WAV、MP4などの既存ファイルも、画面にドラッグして取り込めます。"
        ],
        "items": [
          "**モデル：**OpenAIのWhisperやAlibabaのQwenなどの公開モデル。",
          "**修正の補助：**聞き直しで同音の誤変換を提案します。承認しない限り本文は変わりません。",
          "**書き出し：**TXT、SRT、PDF。",
          "**プレミアム：**プロジェクト内の会議への質問、会議の検出、Notion・Slack・Backlog向けコピー。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**両方のインストーラーは開発元のGitHubリリースで配布されています。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "macOS",
            "方法": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg)（Apple Silicon、macOS 14以降、公証済み）"
          },
          {
            "入手先": "Windows",
            "方法": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe)（64ビットのWindows 10・11、署名済み）"
          },
          {
            "入手先": "公式サイト",
            "方法": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "開発元によると、新しい版ではWindows SmartScreenの確認が出ることがあります。発行元がELYSAI株式会社であることを確認してください。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**個人利用は無料で、個人事業主やフリーランスも含まれます。会社の業務ではトライアル後にライセンスが必要です。**"
        ],
        "items": [
          "個人利用には録音、文字起こし、話者識別、議事録、書き出しが含まれます。",
          "30日間の法人トライアルでは時間制限がなくなり、プレミアム機能を使えます。",
          "アプリはプロプライエタリで、プライバシーポリシーはリバースエンジニアリングを禁じています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**開発元は、音声、文字起こし、議事録がパソコン内に残ると説明しています。**"
        ],
        "items": [
          "通信はモデルのダウンロード、更新確認、「送信」を押したエラー報告に使われます。",
          "報告に会議の内容は含まれません。[プライバシーポリシー](https://www.elysai.io/en/privacy)によると端末コードは初期状態で含まれ、外すこともできます。",
          "任意のGoogleカレンダー連携は読み取り専用で、PCからGoogleへ直接接続します。",
          "会話を録音する前に参加者の同意を得てください。ルールは国によって異なります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**議事録の決定事項の根拠を示す必要がある方。**",
          "**会議音声をクラウドに送れない日本のチーム。**",
          "**Intel Mac、Linux、リアルタイム字幕や英語の議事録が必要な方には向きません。**"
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
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "リアルタイム文字起こし対応のオープンソース会議支援"
          },
          {
            "アプリ": "[Fully Local Transcribe](/ja/power-local-llm/fully-local-transcribe-review)",
            "対応OS": "Windows",
            "主な用途": "ローカル要約付きの日本製Windows文字起こし"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "macOS, Windows, Linux",
            "主な用途": "音声・動画ファイルのオープンソース文字起こし"
          },
          {
            "アプリ": "Kea Voice",
            "対応OS": "macOS, Windows",
            "主な用途": "録音、文字起こし、音声に紐づく議事録"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "対応言語は？",
            "a": "開発元によると、文字起こしは日本語・英語・ベトナム語で、画面表示も同じ3言語です。"
          },
          {
            "q": "インターネットなしで使えますか？",
            "a": "開発元によると、初回設定でモデルを取得した後は使えます。"
          },
          {
            "q": "会社でも無料ですか？",
            "a": "いいえ。会社や組織の業務は法人利用で、30日間の無料トライアルがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Kea Voiceは、音声を外に出さずに議事録を聞き直して確認したい日本語の会議に向いています。無料版の45分上限、議事録に必要な16GB、議事録が日本語のみという点で選ぶかが決まります。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[Kea Voice製品ページ（英語）](https://www.elysai.io/keavoice/en), 2027年1月1日確認.",
          "[Kea Voice製品ページ（日本語）](https://www.elysai.io/keavoice), 2027年1月1日確認.",
          "[インストールと更新の手順](https://www.elysai.io/keavoice/en/install), 2027年1月1日確認.",
          "[配布リポジトリ](https://github.com/elysai-hub/keavoice-releases/releases), 2027年1月1日確認.",
          "[ELYSAIのプライバシーポリシー](https://www.elysai.io/en/privacy), 2027年1月1日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetily レビュー](/ja/power-local-llm/meetily-review)",
          "[Fully Local Transcribe レビュー](/ja/power-local-llm/fully-local-transcribe-review)",
          "[ローカルAI議事録アプリのおすすめ](/ja/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-zh.webp",
    "title": "Kea Voice 介绍：点击纪要条目即可回听原话",
    "seoTitle": "Kea Voice 介绍：可回听原话的本地会议纪要应用",
    "intro": "Kea Voice 是东京公司 ELYSAI 推出的应用，可在自己的电脑上录制会议、转写并生成纪要。当前版本为 2026年12月10日发布的 0.4.1。本文依据[产品页面](https://www.elysai.io/keavoice/en)、隐私政策和发布文件撰写；PromptQuorum 未安装或运行过 Kea Voice。",
    "metaDescription": "Kea Voice 在 Mac 或 Windows 上录制会议并在本机生成日语纪要，每条内容都能跳到对应的录音时刻回听。个人使用免费，无需注册账号。",
    "twitterDescription": "Kea Voice 在 Mac 或 Windows 上录制会议并在本机生成日语纪要，每条内容都能跳到对应的录音时刻回听。个人使用免费，无需注册账号。",
    "audience": "开日语会议、希望在自己电脑上生成纪要的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Kea Voice 评测介绍",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kea Voice 把纪要中的每一条与说话时刻关联起来，点击即可回听依据的录音。** ELYSAI 称录音、转写、说话人识别和纪要生成都在你的 Mac 或 Windows 电脑上完成。",
    "quickAnswerTop": {
      "zh": {
        "question": "纪要能和录音核对吗？",
        "answer": "可以。开发者称每条摘要、决定和待办都带有时间标记，可播放对应片段。",
        "bullets": [
          "与转写文本不一致的数字会被标出待核。",
          "文字在录音结束后生成，没有实时字幕。",
          "纪要以日语撰写。"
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
        "label": "安装 Kea Voice 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Kea Voice 能做什么",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voice 是面向 Apple Silicon Mac 和 64 位 Windows 的离线转写与纪要应用。"
          },
          {
            "type": "plain-terms",
            "text": "录音或拖入文件，电脑会记下谁说了什么，再写出纪要。"
          }
        ],
        "items": [
          "开发者：ELYSAI 株式会社（东京）。",
          "版本 0.4.1，2026年12月10日发布。",
          "个人使用免费，每场会议最长 45 分钟，无需账号。",
          "支持日语、英语和越南语转写。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月1日查阅）。PromptQuorum 未安装、运行或测试 Kea Voice。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Kea Voice 之前",
        "content": "**请先确认内存、会议时长以及纪要所需语言。**",
        "items": [
          "生成纪要需要 16GB 及以上内存。开发者称 8GB 可录音和转写，但较慢。",
          "建议预留约 20GB 空间；首次设置需下载约 3 至 5GB。",
          "无论说什么语言，纪要都以日语撰写。",
          "企业使用并非免费：有 30 天试用，产品页未列出价格。"
        ],
        "note": "2027年1月1日查阅；PromptQuorum 未安装或测试 Kea Voice。"
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "Kea Voice 能做什么",
        "content": [
          "**Kea Voice 录下麦克风和会议软件的声音，然后在电脑上处理。** [产品页面](https://www.elysai.io/keavoice/en)提到 Zoom、Teams 和 Meet，且没有机器人加入通话。",
          "MP3、WAV、MP4 等已有音视频文件可直接拖入窗口。"
        ],
        "items": [
          "**模型：**OpenAI 的 Whisper、阿里巴巴的 Qwen 等开放模型。",
          "**纠错辅助：**二次聆听为写错字的同音词提出建议，未经你确认不会改动。",
          "**导出：**TXT、SRT 和 PDF。",
          "**高级功能：**跨项目会议提问、会议检测，以及面向 Notion、Slack、Backlog 的复制格式。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**两个安装包都来自开发者的 GitHub 发布仓库。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "macOS",
            "获取途径": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg)，Apple Silicon 上的 macOS 14 及以上，已公证"
          },
          {
            "方式": "Windows",
            "获取途径": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe)，64 位 Windows 10 或 11，已签名"
          },
          {
            "方式": "官方网站",
            "获取途径": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "开发者称新版本仍可能触发 Windows SmartScreen 确认；显示的发布者应为 ELYSAI。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**个人使用免费（含个体经营者和自由职业者）；公司业务在试用后需要授权。**"
        ],
        "items": [
          "个人使用包含录音、转写、说话人识别、纪要和导出。",
          "30 天企业试用取消时长限制并开放高级功能。",
          "应用为专有软件，其隐私政策禁止逆向工程。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**开发者称会议录音、转写和纪要都保留在你的电脑上。**"
        ],
        "items": [
          "网络用于下载模型、检查更新，以及在你点击发送时提交错误报告。",
          "报告不含会议内容；据[隐私政策](https://www.elysai.io/en/privacy)，默认附带设备代码，可以去掉。",
          "可选的 Google 日历连接为只读，由你的电脑直接连接 Google。",
          "录音前请征得参与者同意；各国规定不同。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**需要说明纪要中决定出处的人。**",
          "**在日本、不能把会议录音上传云端的团队。**",
          "**不适合 Intel Mac、Linux 用户，或需要实时字幕、英文纪要的人。**"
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
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "开源会议助手，支持实时转写"
          },
          {
            "应用": "[Fully Local Transcribe](/zh/power-local-llm/fully-local-transcribe-review)",
            "平台": "Windows",
            "主要用途": "日本开发的 Windows 转写软件，带本地摘要"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "macOS, Windows, Linux",
            "主要用途": "开源音视频文件转写"
          },
          {
            "应用": "Kea Voice",
            "平台": "macOS, Windows",
            "主要用途": "录音、转写并生成可回听的纪要"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "支持哪些语言？",
            "a": "开发者称可转写日语、英语和越南语，界面同样提供这三种。"
          },
          {
            "q": "不联网能用吗？",
            "a": "开发者称首次设置下载好模型后即可离线使用。"
          },
          {
            "q": "公司使用免费吗？",
            "a": "不免费。公司或组织的工作属于商业使用，可试用 30 天。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你要在不上传录音的前提下回听核对日语会议纪要，Kea Voice 很合适。免费版 45 分钟上限、生成纪要需 16GB 内存、纪要仅日语，决定了它是否适合你。PromptQuorum 未做过测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Kea Voice 产品页（英文）](https://www.elysai.io/keavoice/en), 2027年1月1日查阅.",
          "[Kea Voice 产品页（日文）](https://www.elysai.io/keavoice), 2027年1月1日查阅.",
          "[安装与更新指南](https://www.elysai.io/keavoice/en/install), 2027年1月1日查阅.",
          "[发布仓库](https://github.com/elysai-hub/keavoice-releases/releases), 2027年1月1日查阅.",
          "[ELYSAI 隐私政策](https://www.elysai.io/en/privacy), 2027年1月1日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Meetily 评测介绍](/zh/power-local-llm/meetily-review)",
          "[Fully Local Transcribe 评测介绍](/zh/power-local-llm/fully-local-transcribe-review)",
          "[最佳本地 AI 会议纪要应用](/zh/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-ar.webp",
    "title": "مراجعة Kea Voice: انقر بنداً في المحضر واسمع لحظته",
    "seoTitle": "Kea Voice: محاضر اجتماعات يمكنك الاستماع إلى مصدرها",
    "intro": "Kea Voice تطبيق من شركة ELYSAI في طوكيو يسجّل الاجتماعات ويفرّغها ويكتب المحضر على حاسوبك. الإصدار الحالي 0.4.1 الصادر في 10 ديسمبر 2026. تستند هذه المراجعة إلى [صفحة المنتج](https://www.elysai.io/keavoice/en) وسياسة الخصوصية وملفات الإصدار؛ ولم يثبّت PromptQuorum التطبيق ولم يشغّله.",
    "metaDescription": "يسجّل Kea Voice الاجتماعات ويكتب محاضر باليابانية على Mac أو Windows، وكل بند مرتبط بلحظته في التسجيل. مجاني للاستخدام الشخصي دون حساب.",
    "twitterDescription": "يسجّل Kea Voice الاجتماعات ويكتب محاضر باليابانية على Mac أو Windows، وكل بند مرتبط بلحظته في التسجيل. مجاني للاستخدام الشخصي دون حساب.",
    "audience": "من يعقد اجتماعات باليابانية ويريد محاضر تُنتج على حاسوبه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Kea Voice",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يربط Kea Voice كل بند في المحضر باللحظة التي قيل فيها، فتشغّل بنقرة الصوت الذي استند إليه.** وتقول ELYSAI إن التسجيل والتفريغ وتمييز المتحدثين وكتابة المحضر تجري كلها على Mac أو حاسوب Windows.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن مطابقة المحضر بالتسجيل؟",
        "answer": "نعم. يذكر المطوّر أن كل نقطة ملخص وقرار ومهمة تحمل توقيتاً يشغّل المقطع المقابل.",
        "bullets": [
          "تُعلَّم الأرقام التي لا تطابق النص المفرّغ لمراجعتها.",
          "يظهر النص بعد انتهاء التسجيل دون ترجمة فورية.",
          "تُكتب المحاضر باليابانية."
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
        "label": "قبل تثبيت Kea Voice",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل Kea Voice",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voice تطبيق دون اتصال للتفريغ والمحاضر على أجهزة Mac بمعالجات Apple Silicon وعلى Windows بمعمارية 64 بت."
          },
          {
            "type": "plain-terms",
            "text": "سجّل أو أسقط ملفاً فيكتب حاسوبك من قال ماذا ثم المحضر."
          }
        ],
        "items": [
          "المطوّر: ELYSAI Co., Ltd. في طوكيو.",
          "الإصدار 0.4.1 بتاريخ 10 ديسمبر 2026.",
          "مجاني للاستخدام الشخصي حتى 45 دقيقة للاجتماع دون حساب.",
          "يفرّغ اليابانية والإنجليزية والفيتنامية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 1 يناير 2027. لم يثبّت PromptQuorum تطبيق Kea Voice ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Kea Voice",
        "content": "**تحقّق من الذاكرة ومدة اجتماعاتك واللغة التي تحتاج المحضر بها.**",
        "items": [
          "تتطلب المحاضر 16 GB من RAM أو أكثر. ويقول المطوّر إن 8 GB تكفي للتسجيل والتفريغ لكن ببطء.",
          "خصّص نحو 20 GB من المساحة الحرة؛ ينزّل الإعداد الأول نحو 3 إلى 5 GB.",
          "يُكتب المحضر باليابانية أياً كانت لغة الحديث.",
          "الاستخدام المؤسسي ليس مجانياً: تجربة 30 يوماً، ولا تعرض صفحة المنتج سعراً."
        ],
        "note": "قُرئ في 1 يناير 2027؛ لم يثبّت PromptQuorum تطبيق Kea Voice ولم يختبره."
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "ماذا يفعل Kea Voice",
        "content": [
          "**يلتقط Kea Voice الميكروفون وصوت تطبيق الاجتماع ثم يعالج التسجيل على الحاسوب.** تذكر [صفحة المنتج](https://www.elysai.io/keavoice/en) Zoom وTeams وMeet، ولا ينضم أي روبوت إلى المكالمة.",
          "ويمكن سحب ملفات الصوت والفيديو الموجودة مثل MP3 وWAV وMP4 إلى النافذة."
        ],
        "items": [
          "**النماذج:** نماذج مفتوحة منها Whisper من OpenAI وQwen من Alibaba.",
          "**مساعدة التصحيح:** استماع ثانٍ يقترح تصحيح الكلمات المتشابهة صوتاً، ولا يتغير شيء دون موافقتك.",
          "**التصدير:** TXT وSRT وPDF.",
          "**المزايا المدفوعة:** أسئلة عبر اجتماعات المشروع، واكتشاف الاجتماعات، وصيغ نسخ لـNotion وSlack وBacklog."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**المثبّتان في مستودع الإصدارات الخاص بالمطوّر على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg)، macOS 14 فأحدث على Apple Silicon، موثَّق من Apple"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe)، Windows 10 أو 11 بمعمارية 64 بت، موقَّع"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "يقول المطوّر إن Windows SmartScreen قد يطلب التأكيد مع إصدار جديد، ويجب أن يظهر الناشر ELYSAI."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**الاستخدام الشخصي مجاني ويشمل أصحاب الأعمال الفردية والمستقلين؛ أما الشركات فتحتاج إلى ترخيص بعد التجربة.**"
        ],
        "items": [
          "يشمل الاستخدام الشخصي التسجيل والتفريغ وتمييز المتحدثين والمحاضر والتصدير.",
          "ترفع التجربة المؤسسية لمدة 30 يوماً حدّ المدة وتضيف المزايا المدفوعة.",
          "التطبيق مملوك وليس مفتوح المصدر، وتمنع سياسة الخصوصية الهندسة العكسية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**يقول المطوّر إن الصوت والنصوص والمحاضر تبقى على حاسوبك.**"
        ],
        "items": [
          "تُستخدم الشبكة لتنزيل النماذج والتحقق من التحديثات وإرسال تقرير خطأ عند ضغطك على الإرسال.",
          "لا يحوي التقرير محتوى الاجتماعات؛ ووفق [سياسة الخصوصية](https://www.elysai.io/en/privacy) يُرفق رمز الجهاز افتراضياً ويمكنك حذفه.",
          "الربط الاختياري بتقويم Google للقراءة فقط ويتصل حاسوبك بـGoogle مباشرة.",
          "قبل تسجيل أي محادثة احصل على موافقة المشاركين، فالقواعد تختلف من بلد إلى آخر."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يحتاج إلى إثبات مصدر قرار ورد في المحضر.**",
          "**الفرق في اليابان التي لا يُسمح لها برفع صوت الاجتماعات إلى السحابة.**",
          "**لا يناسب Mac بمعالج Intel أو Linux أو من يحتاج ترجمة فورية أو محاضر بالإنجليزية.**"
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
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "مساعد اجتماعات مفتوح المصدر بتفريغ مباشر"
          },
          {
            "التطبيق": "[Fully Local Transcribe](/ar/power-local-llm/fully-local-transcribe-review)",
            "المنصات": "Windows",
            "المهمة الرئيسية": "تفريغ ياباني على Windows مع ملخصات محلية"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "macOS, Windows, Linux",
            "المهمة الرئيسية": "تفريغ مفتوح المصدر لملفات الصوت والفيديو"
          },
          {
            "التطبيق": "Kea Voice",
            "المنصات": "macOS, Windows",
            "المهمة الرئيسية": "تسجيل وتفريغ ومحاضر مرتبطة بالصوت"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي يدعمها Kea Voice؟",
            "a": "يقول المطوّر إنه يفرّغ اليابانية والإنجليزية والفيتنامية، وواجهته متاحة باللغات الثلاث نفسها."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "نعم بعد تنزيل النماذج في الإعداد الأول بحسب المطوّر."
          },
          {
            "q": "هل هو مجاني للشركات؟",
            "a": "لا. العمل لشركة أو مؤسسة استخدام تجاري، مع تجربة 30 يوماً."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Kea Voice الاجتماعات اليابانية التي تريد التحقق من محضرها بالصوت دون رفعه. ويحسم اختيارك حدّ 45 دقيقة في المجاني، وحاجة المحاضر إلى 16 GB، وكتابتها باليابانية فقط. ولم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة Kea Voice (بالإنجليزية)](https://www.elysai.io/keavoice/en), قُرئ في 1 يناير 2027.",
          "[صفحة Kea Voice (باليابانية)](https://www.elysai.io/keavoice), قُرئ في 1 يناير 2027.",
          "[دليل التثبيت والتحديث](https://www.elysai.io/keavoice/en/install), قُرئ في 1 يناير 2027.",
          "[مستودع الإصدارات](https://github.com/elysai-hub/keavoice-releases/releases), قُرئ في 1 يناير 2027.",
          "[سياسة خصوصية ELYSAI](https://www.elysai.io/en/privacy), قُرئ في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review)",
          "[مراجعة Fully Local Transcribe](/ar/power-local-llm/fully-local-transcribe-review)",
          "[أفضل تطبيقات محاضر الاجتماعات بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://www.elysai.io/keavoice/en",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-01",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-07-01",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/kea-voice-review-hero-ko.webp",
    "title": "Kea Voice 리뷰: 회의록 항목에서 바로 음성 듣기",
    "seoTitle": "Kea Voice 리뷰: 원음을 다시 듣는 로컬 회의록 앱",
    "intro": "Kea Voice는 도쿄의 ELYSAI가 만든 앱으로, 회의를 녹음하고 전사한 뒤 회의록을 내 컴퓨터에서 작성합니다. 현재 버전은 2026년 12월 10일에 나온 0.4.1입니다. 이 글은 [제품 페이지](https://www.elysai.io/keavoice/en), 개인정보 처리방침, 배포 파일을 바탕으로 하며 PromptQuorum은 Kea Voice를 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Kea Voice는 Mac·Windows에서 회의를 녹음해 일본어 회의록을 작성하고, 각 항목에서 해당 음성을 바로 재생합니다. 개인 사용은 무료입니다.",
    "twitterDescription": "Kea Voice는 Mac·Windows에서 회의를 녹음해 일본어 회의록을 작성하고, 각 항목에서 해당 음성을 바로 재생합니다. 개인 사용은 무료입니다.",
    "audience": "일본어 회의의 회의록을 자기 컴퓨터에서 만들고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Kea Voice 리뷰",
    "targetKeywords": [
      "kea voice",
      "kea voice review",
      "keavoice",
      "elysai kea voice",
      "offline meeting minutes japanese"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kea Voice는 회의록의 모든 항목을 말한 시점과 연결하므로 클릭 한 번으로 근거 음성을 들을 수 있습니다.** ELYSAI에 따르면 녹음, 전사, 화자 구분, 회의록 작성이 모두 Mac이나 Windows PC에서 이뤄집니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "회의록을 녹음과 대조할 수 있습니까?",
        "answer": "그렇습니다. 개발사에 따르면 요약, 결정, 할 일 항목마다 시간이 붙어 해당 음성을 재생합니다.",
        "bullets": [
          "전사 내용과 맞지 않는 숫자는 확인 표시가 붙습니다.",
          "텍스트는 녹음이 끝난 뒤 생성되며 실시간 자막은 없습니다.",
          "회의록은 일본어로 작성됩니다."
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
        "label": "Kea Voice 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Kea Voice의 기능",
        "anchor": "what-is-kea-voice"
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
            "text": "Kea Voice는 Apple Silicon Mac과 64비트 Windows용 오프라인 전사·회의록 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "녹음하거나 파일을 넣으면 컴퓨터가 누가 무엇을 말했는지 적고 회의록을 씁니다."
          }
        ],
        "items": [
          "개발사: ELYSAI Co., Ltd.(도쿄).",
          "버전 0.4.1, 2026년 12월 10일 공개.",
          "개인 사용은 무료이며 회의당 45분까지, 계정이 필요 없습니다.",
          "일본어, 영어, 베트남어 전사를 지원합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 1일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 Kea Voice을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kea Voice 설치 전 확인 사항",
        "content": "**메모리, 회의 길이, 회의록에 필요한 언어를 확인하십시오.**",
        "items": [
          "회의록 작성에는 16GB 이상의 RAM이 필요합니다. 개발사는 8GB에서도 녹음과 전사는 되지만 느리다고 밝힙니다.",
          "여유 공간은 약 20GB를 잡으십시오. 첫 설정에서 약 3~5GB를 내려받습니다.",
          "어떤 언어로 말하든 회의록은 일본어입니다.",
          "업무용은 무료가 아닙니다. 30일 체험이 있으며 제품 페이지에 가격은 없습니다."
        ],
        "note": "2027년 1월 1일 확인. PromptQuorum은 Kea Voice을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-kea-voice",
        "title": "Kea Voice의 기능",
        "content": [
          "**Kea Voice는 마이크와 회의 앱 소리를 녹음한 뒤 컴퓨터에서 처리합니다.** [제품 페이지](https://www.elysai.io/keavoice/en)는 Zoom, Teams, Meet을 언급하며 통화에 봇이 들어오지 않습니다.",
          "MP3, WAV, MP4 같은 기존 파일도 창에 끌어다 놓으면 됩니다."
        ],
        "items": [
          "**모델:** OpenAI의 Whisper, Alibaba의 Qwen 등 공개 모델.",
          "**교정 보조:** 다시 들으며 잘못 적힌 동음어의 수정안을 제시하고, 승인하기 전에는 바꾸지 않습니다.",
          "**내보내기:** TXT, SRT, PDF.",
          "**프리미엄:** 프로젝트 회의 전체에 대한 질문, 회의 감지, Notion·Slack·Backlog용 복사 형식."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**두 설치 파일 모두 개발사의 GitHub 릴리스 저장소에서 받습니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "macOS",
            "받는 곳": "[KeaVoice.dmg](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice.dmg), Apple Silicon의 macOS 14 이상, 공증됨"
          },
          {
            "방법": "Windows",
            "받는 곳": "[KeaVoice-Setup.exe](https://github.com/elysai-hub/keavoice-releases/releases/latest/download/KeaVoice-Setup.exe), 64비트 Windows 10·11, 서명됨"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[elysai.io/keavoice](https://www.elysai.io/keavoice/en)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[elysai.io/en/privacy](https://www.elysai.io/en/privacy)"
          }
        ],
        "note": "개발사에 따르면 새 버전은 Windows SmartScreen 확인이 뜰 수 있으며 게시자는 ELYSAI로 표시되어야 합니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**개인 사용은 1인 사업자와 프리랜서를 포함해 무료이며, 회사 업무는 체험 후 라이선스가 필요합니다.**"
        ],
        "items": [
          "개인 사용에는 녹음, 전사, 화자 식별, 회의록, 내보내기가 포함됩니다.",
          "30일 업무용 체험은 시간 제한을 없애고 프리미엄 기능을 추가합니다.",
          "독점 소프트웨어이며 개인정보 처리방침은 리버스 엔지니어링을 금지합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**개발사는 음성, 전사문, 회의록이 컴퓨터에 남는다고 설명합니다.**"
        ],
        "items": [
          "네트워크는 모델 내려받기, 업데이트 확인, 보내기를 눌렀을 때의 오류 보고에 사용합니다.",
          "보고서에 회의 내용은 없습니다. [개인정보 처리방침](https://www.elysai.io/en/privacy)에 따르면 기기 코드는 기본 포함이며 뺄 수 있습니다.",
          "선택 기능인 Google Calendar 연결은 읽기 전용이며 컴퓨터가 Google에 직접 접속합니다.",
          "대화를 녹음하기 전에 참여자의 동의를 받으십시오. 규정은 국가마다 다릅니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**회의록의 결정이 어디서 나왔는지 보여야 하는 분.**",
          "**회의 음성을 클라우드에 올릴 수 없는 일본의 팀.**",
          "**Intel Mac, Linux 사용자나 실시간 자막·영어 회의록이 필요한 분에게는 맞지 않습니다.**"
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
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "실시간 전사를 지원하는 오픈소스 회의 도우미"
          },
          {
            "앱": "[Fully Local Transcribe](/ko/power-local-llm/fully-local-transcribe-review)",
            "플랫폼": "Windows",
            "주요 용도": "로컬 요약을 갖춘 일본산 Windows 전사 앱"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "macOS, Windows, Linux",
            "주요 용도": "음성·영상 파일 오픈소스 전사"
          },
          {
            "앱": "Kea Voice",
            "플랫폼": "macOS, Windows",
            "주요 용도": "녹음, 전사, 음성과 연결된 회의록"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 언어를 지원합니까?",
            "a": "개발사에 따르면 일본어, 영어, 베트남어를 전사하며 화면 언어도 같은 세 가지입니다."
          },
          {
            "q": "인터넷 없이 됩니까?",
            "a": "개발사에 따르면 첫 설정에서 모델을 받은 뒤에는 가능합니다."
          },
          {
            "q": "회사에서도 무료입니까?",
            "a": "아닙니다. 회사나 조직의 업무는 업무용이며 30일 무료 체험이 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Kea Voice는 음성을 올리지 않고 회의록을 원음으로 검증하려는 일본어 회의에 맞습니다. 무료판의 45분 한도, 회의록에 필요한 16GB, 일본어 전용 회의록이 선택 기준입니다. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Kea Voice 제품 페이지(영어)](https://www.elysai.io/keavoice/en), 2027년 1월 1일 확인.",
          "[Kea Voice 제품 페이지(일본어)](https://www.elysai.io/keavoice), 2027년 1월 1일 확인.",
          "[설치·업데이트 안내](https://www.elysai.io/keavoice/en/install), 2027년 1월 1일 확인.",
          "[릴리스 저장소](https://github.com/elysai-hub/keavoice-releases/releases), 2027년 1월 1일 확인.",
          "[ELYSAI 개인정보 처리방침](https://www.elysai.io/en/privacy), 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review)",
          "[Fully Local Transcribe 리뷰](/ko/power-local-llm/fully-local-transcribe-review)",
          "[최고의 로컬 AI 회의록 앱](/ko/power-local-llm/best-local-ai-meeting-notes-apps)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
