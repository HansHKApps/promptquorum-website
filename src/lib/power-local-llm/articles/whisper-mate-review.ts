// Whisper Mate Review: price, privacy label, local engines
// Slug: whisper-mate-review
// Sources read 2026-12-25 (no hands-on testing): whisper.marksdo.com/en (+ changelog, privacy), Mac App Store (US/DE/FR/ES/JP/BR/KR storefront
// prices of "Lifetime Plans": $19.99, 22,99 €, 22,99 €, 22,99 €, ¥3,000, R$ 129,90, ₩33,000), marksdo.gumroad.com/l/whispermate. ar/zh/en use the US price.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://whisper.marksdo.com/en",
    nugget: {
      angle: "voice track per subtitle line",
      fact: "The website says translated subtitles can be turned into speech, with a voice track generated and previewed for every subtitle line in the editor.",
      sourceUrl: "https://whisper.marksdo.com/en",
      readDate: "2027-01-01"
    },
    title: "Whisper Mate Review: Bilingual Subtitles and Voice on Mac",
    seoTitle: "Whisper Mate Review: Bilingual Subtitles and Voice on Mac",
    intro: "Whisper Mate is a Mac app from Marksdo that transcribes files, the microphone and other apps’ audio and edits subtitles. This review covers setup, engines and models, usage, common mistakes and alternatives.",
    metaDescription: "Whisper Mate review: Mac transcription with local engines, bilingual subtitle export and a voice track per subtitle line. Setup, price and needs.",
    twitterDescription: "Whisper Mate review: Mac transcription and bilingual subtitles with local engines, plus a voice track generated line by line.",
    audience: "Mac users comparing transcription and subtitle apps.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Whisper Mate review",
    targetKeywords: [
      "Whisper Mate review",
      "whisper mate mac price",
      "whisper mate privacy",
      "whisper mate subtitles",
      "whisper mate vs macwhisper"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Whisper Mate turns a recording into bilingual subtitles and can then generate a voice track for every line in the same editor, according to the [maker’s website](https://whisper.marksdo.com/en).** It runs on macOS 13.3 or later with local transcription engines; the download is free and a one-time “Lifetime Plans” purchase is listed at $19.99.",
    quickAnswerTop: {
      en: {
        question: "Does Whisper Mate keep audio on the Mac?",
        answer: "With the local engines, yes according to the maker: transcription runs on the Mac, with subtitle editing and bilingual export in the same app. Cloud engines and translation services such as Deepgram or OpenAI send data out when you choose them.",
        bullets: [
          "Needs macOS 13.3 or later.",
          "Free download with an in-app purchase.",
          "The maker’s changelog lists version 13.7."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Whisper Mate",
        anchor: "before-you-install"
      },
      {
        label: "What Is Whisper Mate?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Whisper Mate",
        anchor: "setup"
      },
      {
        label: "Local Model Support",
        anchor: "details"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mate is a Mac transcription and subtitle app with local engines and optional cloud services."
          },
          {
            type: "plain-terms",
            text: "You drop in a video or record app audio, get timed text, fix it and export subtitles."
          }
        ],
        items: [
          "Standout: a voice track for each translated subtitle line, per the maker’s website.",
          "The maker’s changelog lists version 13.7 (December 2026); the App Store shows 13.6 of 20 November 2026.",
          "Exports include SRT, VTT, CSV and JSON, and subtitles can be burned into video.",
          "Engines include WhisperKit, whisper.cpp and Parakeet models."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Whisper Mate. Features, privacy and price come from the maker’s website, changelog and policy and the App Store listing, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Whisper Mate",
        content: "**Read the price and the privacy entries on the App Store page first.**",
        items: [
          "The [App Store listing](https://apps.apple.com/us/app/whisper-mate/id6450404233) shows a Lifetime Plans purchase at $19.99; some features are marked Pro in the [changelog](https://whisper.marksdo.com/en/changelog/), so check what you need before paying.",
          "It is a macOS app; no Windows or Linux version is listed. No public source code repository was found.",
          "The [privacy policy](https://whisper.marksdo.com/en/privacy/) says no user data is collected, while the App Store label lists usage data and diagnostics for analytics and app functionality, not linked to you.",
          "Alternatives: [MacWhisper](/power-local-llm/macwhisper-review), [Vibe](/power-local-llm/vibe-transcribe-review) or [Buzz](/power-local-llm/buzz-captions-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is Whisper Mate?",
        content: [
          "**Whisper Mate is a transcription and subtitle editor for macOS.** It batch-transcribes audio and video, captures another app’s audio, records the microphone with live text and lets you edit segments and speaker names.",
          "Translation can use DeepL, Google, Apple’s built-in engine or a model service; the [changelog](https://whisper.marksdo.com/en/changelog/) lists support for the local Ollama protocol. It also offers a command line and voice generation for translated lines."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Get it from the Mac App Store or as a universal download.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Website",
            Details: "[whisper.marksdo.com](https://whisper.marksdo.com/en)"
          },
          {
            Option: "Mac App Store",
            Details: "[Whisper Mate](https://apps.apple.com/us/app/whisper-mate/id6450404233); macOS 13.3 or later"
          },
          {
            Option: "Direct download",
            Details: "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            Option: "Price",
            Details: "Free download; Lifetime Plans $19.99 (US store)"
          },
          {
            Option: "Privacy policy",
            Details: "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/en/privacy/)"
          }
        ],
        note: "The maker’s changelog lists 13.7 (December 2026); the App Store shows 13.6, dated 20 November 2026. Store prices can differ by country."
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**Per the website, changelog and store listing:**"
        ],
        items: [
          "macOS 13.3 or later; a universal download also exists.",
          "Some engines need more: Parakeet live English captions need Apple Silicon and macOS 14 or later.",
          "Cohere Transcribe 2.0 for Chinese needs Pro, Apple Silicon, macOS 14, 16 GB of memory and a 4.34 GB download.",
          "Recording another app’s audio needs the Screen Recording permission."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Whisper Mate",
        content: [
          "**The steps follow the maker’s website, listing and changelog.**"
        ],
        numberedItems: [
          "Install from the [Mac App Store](https://apps.apple.com/us/app/whisper-mate/id6450404233) or the [universal download](https://marksdo.gumroad.com/l/whispermate).",
          "Pick a transcription model and the spoken language; confirm the model download.",
          "Import an audio or video file, or capture an app or the microphone.",
          "Grant the macOS permission the app asks for when you capture other apps.",
          "Review the lines, translate them if wanted and export SRT or a burned-in video."
        ]
      },
      details: {
        id: "details",
        title: "Local Model Support",
        content: [
          "**You pick the engine, so you also pick where the audio goes.**"
        ],
        items: [
          "**Local engines:** WhisperKit, whisper.cpp and FluidAudio with Parakeet models.",
          "**Version 13.7** adds Cohere Transcribe 2.0 for Chinese and Parakeet live English captions, per the [changelog](https://whisper.marksdo.com/en/changelog/).",
          "**Downloads:** the app asks before fetching a missing WhisperKit model.",
          "**Cloud options:** Deepgram and the OpenAI Realtime API appear in the changelog; translation can use DeepL, Google, Apple or a model service."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Subtitle a video and export source, translation or bilingual SRT.",
          "Caption a call or browser video live by capturing the app’s audio.",
          "Generate a voice track for translated lines.",
          "Cut a long recording on the waveform and transcribe only the parts you need.",
          "Run capture and transcription from the command line in scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Capture fails without permission.** Enable Screen Recording; the app’s guide shows where.",
          "**Expecting local results from a cloud engine.** Deepgram and OpenAI receive the audio.",
          "**Using the CLI before setup.** The changelog says to configure the shell in Settings first.",
          "**Buying twice.** The website says an App Store licence also works in the universal version."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The maker’s policy states that it does not collect, store or transmit user data.** The App Store label, filled in by the developer and not verified by Apple, lists usage data and diagnostics, not linked to identity.",
          "If analytics matter to you, ask the developer; local engines and local translation keep media on the Mac."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Video creators** who need editable subtitles and burn-in export.",
          "**People transcribing calls or videos** who want local engines on a Mac.",
          "**Script users** who want capture and transcription from a command line."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[MacWhisper](/power-local-llm/macwhisper-review)",
            Platforms: "Mac, iPhone, iPad",
            "Price / license": "Freemium / closed",
            "Key difference": "Established Whisper and Parakeet app for Apple devices"
          },
          {
            App: "[Vibe](/power-local-llm/vibe-transcribe-review)",
            Platforms: "Win, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Free open-source transcription on three systems"
          },
          {
            App: "[Buzz](/power-local-llm/buzz-captions-review)",
            Platforms: "Win, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline transcription and subtitle export"
          }
        ],
        note: "Check prices and licences on each app’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Whisper Mate free?",
            a: "The download is free. A Lifetime Plans purchase is offered in the app, and the changelog marks some features as Pro. Vocal separation is free since version 13.7."
          },
          {
            q: "Can it label speakers?",
            a: "Yes: the app lets you set, edit and re-run speaker labels."
          },
          {
            q: "Who makes it?",
            a: "The website names Marksdo; the App Store lists an individual as the developer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Whisper Mate suits Mac users who want transcription, bilingual subtitle editing and a voice track in one app with a one-time purchase. Check which features need Pro, note the difference between the privacy policy and the App Store label, and keep to local engines for private media."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — product page, read 1 January 2027",
          "[Mac App Store](https://apps.apple.com/us/app/whisper-mate/id6450404233) — price, version, privacy label, read 1 January 2027",
          "[Changelog](https://whisper.marksdo.com/en/changelog/) — release notes, read 1 January 2027",
          "[Privacy policy](https://whisper.marksdo.com/en/privacy/) — read 1 January 2027",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — direct download page, read 1 January 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[MacWhisper Review](/power-local-llm/macwhisper-review) — Established Whisper and Parakeet app for Apple devices",
          "[Vibe Review](/power-local-llm/vibe-transcribe-review) — Free open-source transcription on three systems",
          "[Buzz Review](/power-local-llm/buzz-captions-review) — Offline transcription and subtitle export",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Whisper Mate Review: Bilingual Subtitles and Voice on Mac",
      description: "Whisper Mate review: Mac transcription with local engines, bilingual subtitle export and a voice track per subtitle line. Setup, price and needs.",
      url: "https://www.promptquorum.com/power-local-llm/whisper-mate-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      about: [
        {
          "@type": "Thing",
          name: "Whisper Mate"
        },
        {
          "@type": "Thing",
          name: "Transcription software"
        },
        {
          "@type": "Thing",
          name: "Marksdo"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/whisper-mate-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Whisper Mate Review",
          item: "https://www.promptquorum.com/power-local-llm/whisper-mate-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Whisper Mate Rezension: zweisprachige Untertitel am Mac",
    seoTitle: "Whisper Mate Rezension: zweisprachige Untertitel am Mac",
    intro: "Whisper Mate ist eine Mac-App von Marksdo, die Dateien, Mikrofon und den Ton anderer Apps transkribiert und Untertitel bearbeitet. Diese Rezension behandelt Einrichtung, Engines und Modelle, Nutzung, häufige Fehler und Alternativen.",
    metaDescription: "Whisper Mate Rezension: Mac-Transkription mit lokalen Engines, zweisprachiger Untertitel-Export und eine Sprachspur je Zeile. Start, Preis, Bedarf.",
    twitterDescription: "Whisper Mate Rezension: Transkription und zweisprachige Untertitel am Mac mit lokalen Engines, dazu eine Sprachspur Zeile für Zeile.",
    audience: "Mac-Nutzer, die Apps für Transkription und Untertitel vergleichen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Whisper Mate Rezension",
    targetKeywords: [
      "Whisper Mate Rezension",
      "whisper mate mac preis",
      "whisper mate datenschutz",
      "whisper mate untertitel",
      "whisper mate vs macwhisper"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Whisper Mate macht aus einer Aufnahme zweisprachige Untertitel und erzeugt laut [Website des Anbieters](https://whisper.marksdo.com/en) im selben Editor eine Sprachspur für jede Zeile.** Die App läuft ab macOS 13.3 mit lokalen Transkriptions-Engines; der Download ist kostenlos, der Einmalkauf „Lifetime Plans“ kostet im deutschen Store 22,99 €.",
    quickAnswerTop: {
      de: {
        question: "Bleibt das Audio bei Whisper Mate auf dem Mac?",
        answer: "Mit den lokalen Engines laut Anbieter ja: Die Transkription läuft auf dem Mac, mit Untertitelbearbeitung und zweisprachigem Export in derselben App. Cloud-Engines und Übersetzungsdienste wie Deepgram oder OpenAI senden Daten, wenn Sie sie wählen.",
        bullets: [
          "Benötigt macOS 13.3 oder neuer.",
          "Kostenloser Download mit In-App-Kauf.",
          "Das Änderungsprotokoll des Anbieters führt Version 13.7."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Whisper Mate",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Whisper Mate?",
        anchor: "what-is"
      },
      {
        label: "Download und Bezug",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Whisper Mate einrichten",
        anchor: "setup"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "details"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mate ist eine Mac-App für Transkription und Untertitel mit lokalen Engines und optionalen Cloud-Diensten."
          },
          {
            type: "plain-terms",
            text: "Sie ziehen ein Video hinein oder nehmen App-Ton auf, erhalten Text mit Zeitmarken, korrigieren ihn und exportieren Untertitel."
          }
        ],
        items: [
          "Besonderheit: laut Website eine Sprachspur für jede übersetzte Untertitelzeile.",
          "Das Änderungsprotokoll führt Version 13.7 (Dezember 2026); der App Store zeigt 13.6 vom 20. November 2026.",
          "Export unter anderem als SRT, VTT, CSV und JSON; Untertitel lassen sich ins Video einbrennen.",
          "Engines unter anderem WhisperKit, whisper.cpp und Parakeet-Modelle."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Whisper Mate nicht selbst ausprobiert. Funktionen, Datenschutz und Preis stammen von Website, Änderungsprotokoll und Richtlinie des Anbieters sowie dem App-Store-Eintrag, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Whisper Mate",
        content: "**Lesen Sie zuerst Preis und Datenschutzangaben im App Store.**",
        items: [
          "Der [App-Store-Eintrag](https://apps.apple.com/de/app/whisper-mate/id6450404233) zeigt im deutschen Store den Kauf „Lifetime Plans“ für 22,99 €; das [Änderungsprotokoll](https://whisper.marksdo.com/en/changelog/) kennzeichnet einige Funktionen als Pro, prüfen Sie vor dem Kauf, was Sie brauchen.",
          "Es ist eine macOS-App; eine Windows- oder Linux-Version ist nicht aufgeführt. Ein öffentliches Quellcode-Repository wurde nicht gefunden.",
          "Die [Datenschutzerklärung](https://whisper.marksdo.com/en/privacy/) sagt, es würden keine Nutzerdaten erhoben; das App-Store-Label nennt Nutzungsdaten und Diagnosen für Analyse und App-Funktion, nicht mit Ihnen verknüpft.",
          "Alternativen: [MacWhisper](/de/power-local-llm/macwhisper-review), [Vibe](/de/power-local-llm/vibe-transcribe-review) oder [Buzz](/de/power-local-llm/buzz-captions-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist Whisper Mate?",
        content: [
          "**Whisper Mate ist ein Transkriptions- und Untertiteleditor für macOS.** Er transkribiert Audio und Video im Stapel, nimmt den Ton anderer Apps auf, zeichnet das Mikrofon mit Live-Text auf und bearbeitet Segmente und Sprechernamen.",
          "Übersetzen lässt sich mit DeepL, Google, Apples eingebauter Engine oder einem Modelldienst; der [Changelog](https://whisper.marksdo.com/de/changelog/) nennt Unterstützung für das lokale Ollama-Protokoll. Dazu kommen eine Kommandozeile und Sprachausgabe für übersetzte Zeilen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download und Bezug",
        content: [
          "**Erhältlich im Mac App Store oder als Universal-Download.**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "Website",
            Angaben: "[whisper.marksdo.com](https://whisper.marksdo.com/en)"
          },
          {
            Option: "Mac App Store",
            Angaben: "[Whisper Mate](https://apps.apple.com/de/app/whisper-mate/id6450404233); ab macOS 13.3"
          },
          {
            Option: "Direktdownload",
            Angaben: "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            Option: "Preis",
            Angaben: "Kostenloser Download; Lifetime Plans 22,99 € (deutscher Store)"
          },
          {
            Option: "Datenschutzerklärung",
            Angaben: "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/de/privacy/)"
          }
        ],
        note: "Das Änderungsprotokoll führt 13.7 (Dezember 2026); der App Store zeigt 13.6 vom 20. November 2026. Preise können je nach Land abweichen."
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        content: [
          "**Laut Website, Änderungsprotokoll und Store-Eintrag:**"
        ],
        items: [
          "macOS 13.3 oder neuer; es gibt auch einen Universal-Download.",
          "Manche Engines verlangen mehr: Englische Live-Untertitel mit Parakeet brauchen Apple Silicon und macOS 14 oder neuer.",
          "Cohere Transcribe 2.0 für Chinesisch braucht Pro, Apple Silicon, macOS 14, 16 GB Arbeitsspeicher und einen Download von 4,34 GB.",
          "Für die Aufnahme fremder App-Töne ist die Berechtigung zur Bildschirmaufnahme nötig."
        ]
      },
      setup: {
        id: "setup",
        title: "Whisper Mate einrichten",
        content: [
          "**Die Schritte folgen Website, Store-Eintrag und Änderungsprotokoll.**"
        ],
        numberedItems: [
          "Aus dem [Mac App Store](https://apps.apple.com/de/app/whisper-mate/id6450404233) oder per [Universal-Download](https://marksdo.gumroad.com/l/whispermate) installieren.",
          "Transkriptionsmodell und Sprache wählen und den Modell-Download bestätigen.",
          "Audio- oder Videodatei importieren oder eine App bzw. das Mikrofon aufnehmen.",
          "Die angefragte macOS-Berechtigung erteilen, wenn Sie andere Apps aufnehmen.",
          "Zeilen prüfen, bei Bedarf übersetzen und SRT oder ein Video mit eingebrannten Untertiteln exportieren."
        ]
      },
      details: {
        id: "details",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Sie wählen die Engine und damit auch, wohin der Ton geht.**"
        ],
        items: [
          "**Lokale Engines:** WhisperKit, whisper.cpp und FluidAudio mit Parakeet-Modellen.",
          "**Version 13.7** bringt laut [Änderungsprotokoll](https://whisper.marksdo.com/en/changelog/) Cohere Transcribe 2.0 für Chinesisch und englische Live-Untertitel mit Parakeet.",
          "**Downloads:** Die App fragt, bevor sie ein fehlendes WhisperKit-Modell lädt.",
          "**Cloud-Optionen:** Das Änderungsprotokoll nennt Deepgram und die OpenAI Realtime API; übersetzen lässt sich mit DeepL, Google, Apple oder einem Modelldienst."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Ein Video untertiteln und Original, Übersetzung oder zweisprachiges SRT exportieren.",
          "Anrufe oder Browservideos live mitschreiben, indem Sie den App-Ton aufnehmen.",
          "Für übersetzte Zeilen eine Sprachspur erzeugen.",
          "Lange Aufnahmen in der Wellenform zuschneiden und nur die nötigen Teile transkribieren.",
          "Aufnahme und Transkription per Kommandozeile in Skripten ausführen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Aufnahme ohne Berechtigung.** Bildschirmaufnahme erlauben; die App zeigt, wo.",
          "**Lokale Verarbeitung bei Cloud-Engine erwarten.** Deepgram und OpenAI erhalten den Ton.",
          "**Die CLI ohne Einrichtung nutzen.** Laut Änderungsprotokoll zuerst die Shell in den Einstellungen konfigurieren.",
          "**Doppelt kaufen.** Laut Website gilt eine App-Store-Lizenz auch in der Universal-Version."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Richtlinie des Anbieters werden keine Nutzerdaten erhoben, gespeichert oder übertragen.** Das App-Store-Label, vom Entwickler ausgefüllt und von Apple nicht geprüft, nennt Nutzungsdaten und Diagnosen, nicht mit der Identität verknüpft.",
          "Ist Ihnen Analyse wichtig, fragen Sie den Entwickler; lokale Engines und lokale Übersetzung halten Medien auf dem Mac."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Videoproduzenten**, die bearbeitbare Untertitel und Einbrennen brauchen.",
          "**Wer Gespräche oder Videos transkribiert** und am Mac lokale Engines will.",
          "**Skriptnutzer**, die Aufnahme und Transkription per Kommandozeile steuern."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[MacWhisper](/de/power-local-llm/macwhisper-review)",
            Plattformen: "Mac, iPhone, iPad",
            "Preis / Lizenz": "Freemium / proprietär",
            Hauptunterschied: "Etablierte Whisper- und Parakeet-App für Apple-Geräte"
          },
          {
            App: "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            Plattformen: "Win, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Freie Open-Source-Transkription auf drei Systemen"
          },
          {
            App: "[Buzz](/de/power-local-llm/buzz-captions-review)",
            Plattformen: "Win, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Offline-Transkription mit Untertitelexport"
          }
        ],
        note: "Preise und Lizenzen auf den Seiten der Anbieter prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Whisper Mate kostenlos?",
            a: "Der Download ist kostenlos. In der App gibt es den Kauf „Lifetime Plans“, und das Änderungsprotokoll kennzeichnet einige Funktionen als Pro. Die Stimmtrennung ist seit Version 13.7 kostenlos."
          },
          {
            q: "Kann die App Sprecher kennzeichnen?",
            a: "Ja: Sprecherbezeichnungen lassen sich setzen, bearbeiten und neu berechnen."
          },
          {
            q: "Wer entwickelt sie?",
            a: "Die Website nennt Marksdo; der App Store führt eine Einzelperson als Entwickler."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Whisper Mate passt zu Mac-Nutzern, die Transkription, zweisprachige Untertitelbearbeitung und eine Sprachspur in einer App mit Einmalkauf wollen. Prüfen Sie, welche Funktionen Pro brauchen, beachten Sie den Unterschied zwischen Datenschutzerklärung und App-Store-Label und nutzen Sie für Vertrauliches lokale Engines."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — Produktseite, gelesen am 1. Januar 2027",
          "[Mac App Store](https://apps.apple.com/de/app/whisper-mate/id6450404233) — Preis, Version, Datenschutzlabel, gelesen am 1. Januar 2027",
          "[Änderungsprotokoll](https://whisper.marksdo.com/en/changelog/) — Versionshinweise, gelesen am 1. Januar 2027",
          "[Datenschutzerklärung](https://whisper.marksdo.com/en/privacy/) — gelesen am 1. Januar 2027",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — Direktdownload, gelesen am 1. Januar 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[MacWhisper Review-Überblick](/de/power-local-llm/macwhisper-review) — Etablierte Whisper- und Parakeet-App für Apple-Geräte",
          "[Vibe Review-Überblick](/de/power-local-llm/vibe-transcribe-review) — Freie Open-Source-Transkription auf drei Systemen",
          "[Buzz Review-Überblick](/de/power-local-llm/buzz-captions-review) — Offline-Transkription mit Untertitelexport",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — alle Tools für lokale KI."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Whisper Mate Reseña: subtítulos bilingües y voz en Mac",
    seoTitle: "Whisper Mate Reseña: subtítulos bilingües y voz en Mac",
    intro: "Whisper Mate es una app para Mac de Marksdo que transcribe archivos, el micrófono y el audio de otras apps y edita subtítulos. Esta reseña cubre la instalación, motores y modelos, uso, errores frecuentes y alternativas.",
    metaDescription: "Reseña de Whisper Mate: transcripción en Mac con motores locales, exportación de subtítulos bilingües y pista de voz por línea. Precio y pasos.",
    twitterDescription: "Reseña de Whisper Mate: transcripción y subtítulos bilingües en Mac con motores locales, y una pista de voz línea por línea.",
    audience: "Usuarios de Mac que comparan apps de transcripción y subtítulos.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Whisper Mate reseña",
    targetKeywords: [
      "Whisper Mate reseña",
      "whisper mate precio mac",
      "whisper mate privacidad",
      "whisper mate subtítulos",
      "whisper mate vs macwhisper"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Según la [web del desarrollador](https://whisper.marksdo.com/en), Whisper Mate convierte una grabación en subtítulos bilingües y genera en el mismo editor una pista de voz para cada línea.** La app funciona en macOS 13.3 o posterior con motores de transcripción locales; la descarga es gratis y la compra única “Lifetime Plans” figura a 22,99 € en la tienda española.",
    quickAnswerTop: {
      es: {
        question: "¿Whisper Mate deja el audio en el Mac?",
        answer: "Con los motores locales, sí según el desarrollador: la transcripción se ejecuta en el Mac, con edición de subtítulos y exportación bilingüe en la misma app. Los motores en la nube y servicios de traducción como Deepgram u OpenAI envían datos si los eliges.",
        bullets: [
          "Requiere macOS 13.3 o posterior.",
          "Descarga gratuita con compra dentro de la app.",
          "El registro de cambios del desarrollador indica la versión 13.7."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Whisper Mate",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Whisper Mate?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Whisper Mate",
        anchor: "setup"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "details"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mate es una app de transcripción y subtítulos para Mac con motores locales y servicios opcionales en la nube."
          },
          {
            type: "plain-terms",
            text: "Arrastras un vídeo o grabas el audio de una app, obtienes texto con tiempos, lo corriges y exportas subtítulos."
          }
        ],
        items: [
          "Destaca: según la web, una pista de voz para cada línea de subtítulo traducida.",
          "El registro de cambios indica la 13.7 (diciembre de 2026); la App Store muestra la 13.6 del 20 de noviembre de 2026.",
          "Exporta SRT, VTT, CSV y JSON, entre otros; los subtítulos pueden incrustarse en el vídeo.",
          "Motores como WhisperKit, whisper.cpp y modelos Parakeet."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Whisper Mate de forma práctica. Funciones, privacidad y precio proceden de la web, el registro de cambios y la política del desarrollador y de la ficha de la App Store, consultados el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Whisper Mate",
        content: "**Lee antes el precio y los apartados de privacidad de la App Store.**",
        items: [
          "La [ficha de la App Store](https://apps.apple.com/es/app/whisper-mate/id6450404233) muestra “Lifetime Plans” a 22,99 € en la tienda española; el [registro de cambios](https://whisper.marksdo.com/en/changelog/) marca algunas funciones como Pro, así que revisa qué necesitas antes de pagar.",
          "Es una app para macOS; no se indica versión para Windows ni Linux. No se encontró ningún repositorio público de código fuente.",
          "La [política de privacidad](https://whisper.marksdo.com/en/privacy/) dice que no se recogen datos del usuario, mientras la etiqueta de la App Store cita datos de uso y diagnósticos para analítica y funcionamiento, no vinculados a ti.",
          "Alternativas: [MacWhisper](/es/power-local-llm/macwhisper-review), [Vibe](/es/power-local-llm/vibe-transcribe-review) o [Buzz](/es/power-local-llm/buzz-captions-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Whisper Mate?",
        content: [
          "**Whisper Mate es un editor de transcripción y subtítulos para macOS.** Transcribe audio y vídeo por lotes, captura el audio de otra app, graba el micrófono con texto en directo y permite editar segmentos y nombres de hablantes.",
          "La traducción puede usar DeepL, Google, el motor integrado de Apple o un servicio de modelos; el [registro de cambios](https://whisper.marksdo.com/es/changelog/) indica compatibilidad con el protocolo local de Ollama. También ofrece línea de comandos y voz para las líneas traducidas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Se consigue en la Mac App Store o como descarga universal.**"
        ],
        columns: [
          "Opción",
          "Detalle"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            Detalle: "[whisper.marksdo.com](https://whisper.marksdo.com/en)"
          },
          {
            "Opción": "Mac App Store",
            Detalle: "[Whisper Mate](https://apps.apple.com/es/app/whisper-mate/id6450404233); macOS 13.3 o posterior"
          },
          {
            "Opción": "Descarga directa",
            Detalle: "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            "Opción": "Precio",
            Detalle: "Descarga gratis; Lifetime Plans 22,99 € (tienda española)"
          },
          {
            "Opción": "Política de privacidad",
            Detalle: "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/es/privacy/)"
          }
        ],
        note: "El registro de cambios indica la 13.7 (diciembre de 2026); la App Store muestra la 13.6, del 20 de noviembre de 2026. Los precios pueden variar según el país."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Según la web, el registro de cambios y la ficha de la tienda:**"
        ],
        items: [
          "macOS 13.3 o posterior; también hay una descarga universal.",
          "Algunos motores piden más: los subtítulos en inglés en directo con Parakeet requieren Apple Silicon y macOS 14 o posterior.",
          "Cohere Transcribe 2.0 para chino requiere Pro, Apple Silicon, macOS 14, 16 GB de memoria y una descarga de 4,34 GB.",
          "Grabar el audio de otra app requiere el permiso de grabación de pantalla."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Whisper Mate",
        content: [
          "**Los pasos siguen la web, la ficha y el registro de cambios.**"
        ],
        numberedItems: [
          "Instala desde la [Mac App Store](https://apps.apple.com/es/app/whisper-mate/id6450404233) o la [descarga universal](https://marksdo.gumroad.com/l/whispermate).",
          "Elige un modelo y el idioma hablado y confirma la descarga del modelo.",
          "Importa un archivo de audio o vídeo, o captura una app o el micrófono.",
          "Concede el permiso de macOS que se pida al capturar otras apps.",
          "Revisa las líneas, tradúcelas si quieres y exporta SRT o un vídeo con subtítulos incrustados."
        ]
      },
      details: {
        id: "details",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Tú eliges el motor y, con él, adónde va el audio.**"
        ],
        items: [
          "**Motores locales:** WhisperKit, whisper.cpp y FluidAudio con modelos Parakeet.",
          "**La versión 13.7** añade Cohere Transcribe 2.0 para chino y subtítulos en inglés en directo con Parakeet, según el [registro de cambios](https://whisper.marksdo.com/en/changelog/).",
          "**Descargas:** la app pregunta antes de bajar un modelo de WhisperKit que falte.",
          "**Opciones en la nube:** el registro cita Deepgram y la API Realtime de OpenAI; la traducción puede usar DeepL, Google, Apple o un servicio de modelos."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Subtitular un vídeo y exportar SRT original, traducido o bilingüe.",
          "Transcribir en directo una llamada o un vídeo del navegador capturando el audio de la app.",
          "Generar una pista de voz para las líneas traducidas.",
          "Recortar una grabación larga en la forma de onda y transcribir solo lo necesario.",
          "Ejecutar captura y transcripción desde la línea de comandos en scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Capturar sin permiso.** Activa la grabación de pantalla; la app indica dónde.",
          "**Esperar proceso local con un motor en la nube.** Deepgram y OpenAI reciben el audio.",
          "**Usar la CLI sin configurarla.** El registro pide configurar antes el shell en Ajustes.",
          "**Pagar dos veces.** Según la web, la licencia de la App Store también vale en la versión universal."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según su política, el desarrollador no recoge, almacena ni transmite datos del usuario.** La etiqueta de la App Store, rellenada por el desarrollador y no verificada por Apple, cita datos de uso y diagnósticos, no vinculados a la identidad.",
          "Si la analítica te importa, pregunta al desarrollador; los motores y la traducción locales dejan los archivos en el Mac."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Creadores de vídeo** que necesitan subtítulos editables e incrustados.",
          "**Quien transcribe llamadas o vídeos** y quiere motores locales en Mac.",
          "**Usuarios de scripts** que quieren capturar y transcribir desde la terminal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[MacWhisper](/es/power-local-llm/macwhisper-review)",
            Plataformas: "Mac, iPhone, iPad",
            "Precio / licencia": "Freemium / cerrado",
            "Diferencia clave": "App consolidada de Whisper y Parakeet para Apple"
          },
          {
            App: "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Win, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Transcripción libre en tres sistemas"
          },
          {
            App: "[Buzz](/es/power-local-llm/buzz-captions-review)",
            Plataformas: "Win, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Transcripción sin conexión con subtítulos"
          }
        ],
        note: "Consulta precios y licencias en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Whisper Mate es gratis?",
            a: "La descarga es gratuita. La app ofrece la compra “Lifetime Plans” y el registro de cambios marca algunas funciones como Pro. La separación de voz es gratis desde la versión 13.7."
          },
          {
            q: "¿Puede etiquetar hablantes?",
            a: "Sí: permite asignar, editar y recalcular las etiquetas de hablante."
          },
          {
            q: "¿Quién la desarrolla?",
            a: "La web nombra a Marksdo; la App Store indica un particular como desarrollador."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Whisper Mate encaja con usuarios de Mac que quieren transcripción, edición bilingüe y pista de voz en una app de pago único. Revisa qué funciones piden Pro, ten presente la diferencia entre la política de privacidad y la etiqueta de la App Store y usa motores locales para material privado."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — página del producto, consultada el 1 de enero de 2027",
          "[Mac App Store](https://apps.apple.com/es/app/whisper-mate/id6450404233) — precio, versión y etiqueta de privacidad, consultados el 1 de enero de 2027",
          "[Registro de cambios](https://whisper.marksdo.com/en/changelog/) — notas de versión, consultadas el 1 de enero de 2027",
          "[Política de privacidad](https://whisper.marksdo.com/en/privacy/) — consultada el 1 de enero de 2027",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — descarga directa, consultada el 1 de enero de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — App consolidada de Whisper y Parakeet para Apple",
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review) — Transcripción libre en tres sistemas",
          "[Reseña de Buzz](/es/power-local-llm/buzz-captions-review) — Transcripción sin conexión con subtítulos",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Whisper Mate Avis : sous-titres bilingues et voix sur Mac",
    seoTitle: "Whisper Mate Avis : sous-titres bilingues et voix sur Mac",
    intro: "Whisper Mate est une application Mac de Marksdo qui transcrit des fichiers, le micro et le son d’autres applications et édite des sous-titres. Cet avis couvre l’installation, les moteurs et modèles, l’usage, les erreurs fréquentes et les alternatives.",
    metaDescription: "Avis Whisper Mate : transcription sur Mac avec moteurs locaux, export de sous-titres bilingues et piste vocale par ligne. Installation et prix.",
    twitterDescription: "Avis Whisper Mate : transcription et sous-titres bilingues sur Mac avec moteurs locaux, et une piste vocale générée ligne par ligne.",
    audience: "Utilisateurs Mac qui comparent les applications de transcription et de sous-titrage.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Whisper Mate",
    targetKeywords: [
      "avis Whisper Mate",
      "whisper mate prix mac",
      "whisper mate confidentialité",
      "whisper mate sous-titres",
      "whisper mate vs macwhisper"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Selon le [site de l’éditeur](https://whisper.marksdo.com/en), Whisper Mate transforme un enregistrement en sous-titres bilingues puis génère, dans le même éditeur, une piste vocale pour chaque ligne.** L’application tourne sous macOS 13.3 ou plus avec des moteurs de transcription locaux ; le téléchargement est gratuit et l’achat unique « Lifetime Plans » est affiché à 22,99 € dans la boutique française.",
    quickAnswerTop: {
      fr: {
        question: "Whisper Mate garde-t-il l’audio sur le Mac ?",
        answer: "Avec les moteurs locaux, oui selon l’éditeur : la transcription tourne sur le Mac, avec édition des sous-titres et export bilingue dans la même application. Les moteurs cloud et services de traduction comme Deepgram ou OpenAI envoient des données si vous les choisissez.",
        bullets: [
          "Nécessite macOS 13.3 ou plus.",
          "Téléchargement gratuit avec achat intégré.",
          "Le journal des versions de l’éditeur indique la version 13.7."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Whisper Mate",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Whisper Mate ?",
        anchor: "what-is"
      },
      {
        label: "Se procurer l’application",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer Whisper Mate",
        anchor: "setup"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "details"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mate est une application Mac de transcription et de sous-titres avec moteurs locaux et services cloud en option."
          },
          {
            type: "plain-terms",
            text: "Vous déposez une vidéo ou enregistrez le son d’une application, obtenez un texte minuté, le corrigez et exportez les sous-titres."
          }
        ],
        items: [
          "Point fort : selon le site, une piste vocale pour chaque ligne de sous-titre traduite.",
          "Le journal des versions indique 13.7 (décembre 2026) ; l’App Store affiche la 13.6 du 20 novembre 2026.",
          "Exports SRT, VTT, CSV et JSON notamment ; les sous-titres peuvent être incrustés dans la vidéo.",
          "Moteurs dont WhisperKit, whisper.cpp et des modèles Parakeet."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris en main Whisper Mate. Fonctions, confidentialité et prix viennent du site, du journal des versions et de la politique de l’éditeur et de la fiche App Store, consultés le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Whisper Mate",
        content: "**Lisez d’abord le prix et la partie confidentialité de la page App Store.**",
        items: [
          "La [fiche App Store](https://apps.apple.com/fr/app/whisper-mate/id6450404233) affiche « Lifetime Plans » à 22,99 € dans la boutique française ; le [journal des versions](https://whisper.marksdo.com/en/changelog/) marque certaines fonctions comme Pro : vérifiez ce qu’il vous faut avant de payer.",
          "C’est une application macOS ; aucune version Windows ou Linux n’est indiquée. Aucun dépôt public de code source n’a été trouvé.",
          "La [politique de confidentialité](https://whisper.marksdo.com/en/privacy/) dit qu’aucune donnée utilisateur n’est collectée, tandis que l’étiquette App Store cite données d’utilisation et diagnostics pour l’analyse et le fonctionnement, non liés à vous.",
          "Alternatives : [MacWhisper](/fr/power-local-llm/macwhisper-review), [Vibe](/fr/power-local-llm/vibe-transcribe-review) ou [Buzz](/fr/power-local-llm/buzz-captions-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que Whisper Mate ?",
        content: [
          "**Whisper Mate est un éditeur de transcription et de sous-titres pour macOS.** Il transcrit audio et vidéo par lots, capture le son d’une autre application, enregistre le micro avec texte en direct et permet de modifier segments et noms d’intervenants.",
          "La traduction peut passer par DeepL, Google, le moteur d’Apple ou un service de modèles ; le [journal des versions](https://whisper.marksdo.com/fr/changelog/) mentionne le protocole local Ollama. L’application offre aussi une ligne de commande et une voix pour les lignes traduites."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se procurer l’application",
        content: [
          "**Disponible sur le Mac App Store ou en téléchargement universel.**"
        ],
        columns: [
          "Option",
          "Détail"
        ],
        rows: [
          {
            Option: "Site web",
            "Détail": "[whisper.marksdo.com](https://whisper.marksdo.com/en)"
          },
          {
            Option: "Mac App Store",
            "Détail": "[Whisper Mate](https://apps.apple.com/fr/app/whisper-mate/id6450404233) ; macOS 13.3 ou plus"
          },
          {
            Option: "Téléchargement direct",
            "Détail": "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            Option: "Prix",
            "Détail": "Téléchargement gratuit ; Lifetime Plans 22,99 € (boutique française)"
          },
          {
            Option: "Politique de confidentialité",
            "Détail": "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/fr/privacy/)"
          }
        ],
        note: "Le journal des versions indique 13.7 (décembre 2026) ; l’App Store affiche la 13.6 du 20 novembre 2026. Les prix peuvent varier selon le pays."
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**Selon le site, le journal des versions et la fiche du store :**"
        ],
        items: [
          "macOS 13.3 ou plus ; un téléchargement universel existe aussi.",
          "Certains moteurs demandent plus : les sous-titres anglais en direct avec Parakeet exigent Apple Silicon et macOS 14 ou plus.",
          "Cohere Transcribe 2.0 pour le chinois exige Pro, Apple Silicon, macOS 14, 16 Go de mémoire et un téléchargement de 4,34 Go.",
          "Enregistrer le son d’une autre application demande l’autorisation d’enregistrement de l’écran."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Whisper Mate",
        content: [
          "**Les étapes suivent le site, la fiche et le journal des versions.**"
        ],
        numberedItems: [
          "Installez depuis le [Mac App Store](https://apps.apple.com/fr/app/whisper-mate/id6450404233) ou le [téléchargement universel](https://marksdo.gumroad.com/l/whispermate).",
          "Choisissez un modèle et la langue parlée, puis confirmez le téléchargement du modèle.",
          "Importez un fichier audio ou vidéo, ou capturez une application ou le micro.",
          "Accordez l’autorisation macOS demandée pour capturer d’autres applications.",
          "Relisez les lignes, traduisez si besoin et exportez un SRT ou une vidéo incrustée."
        ]
      },
      details: {
        id: "details",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Vous choisissez le moteur, donc aussi où va le son.**"
        ],
        items: [
          "**Moteurs locaux :** WhisperKit, whisper.cpp et FluidAudio avec des modèles Parakeet.",
          "**La version 13.7** ajoute Cohere Transcribe 2.0 pour le chinois et les sous-titres anglais en direct avec Parakeet, selon le [journal des versions](https://whisper.marksdo.com/en/changelog/).",
          "**Téléchargements :** l’application demande avant de récupérer un modèle WhisperKit manquant.",
          "**Options cloud :** le journal cite Deepgram et l’API Realtime d’OpenAI ; la traduction peut passer par DeepL, Google, Apple ou un service de modèle."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Sous-titrer une vidéo et exporter le SRT original, traduit ou bilingue.",
          "Transcrire en direct un appel ou une vidéo du navigateur en capturant le son de l’application.",
          "Générer une piste vocale pour les lignes traduites.",
          "Découper un long enregistrement sur la forme d’onde et ne transcrire que l’utile.",
          "Lancer capture et transcription en ligne de commande dans des scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Capturer sans autorisation.** Activez l’enregistrement de l’écran ; l’application indique où.",
          "**Attendre du local avec un moteur cloud.** Deepgram et OpenAI reçoivent le son.",
          "**Utiliser la CLI sans réglage.** Le journal demande de configurer d’abord le shell dans les réglages.",
          "**Payer deux fois.** Selon le site, une licence App Store vaut aussi pour la version universelle."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon sa politique, l’éditeur ne collecte, ne stocke ni ne transmet de données utilisateur.** L’étiquette App Store, remplie par le développeur et non vérifiée par Apple, cite des données d’utilisation et de diagnostic, non liées à l’identité.",
          "Si l’analyse compte pour vous, interrogez le développeur ; moteurs et traduction locaux gardent les médias sur le Mac."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les créateurs vidéo** qui ont besoin de sous-titres modifiables et incrustés.",
          "**Ceux qui transcrivent appels ou vidéos** et veulent des moteurs locaux sur Mac.",
          "**Les adeptes des scripts** qui veulent capturer et transcrire en ligne de commande."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            Appli: "[MacWhisper](/fr/power-local-llm/macwhisper-review)",
            Plateformes: "Mac, iPhone, iPad",
            "Prix / licence": "Freemium / fermé",
            "Différence clé": "Application Whisper et Parakeet établie pour Apple"
          },
          {
            Appli: "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            Plateformes: "Win, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Transcription libre sur trois systèmes"
          },
          {
            Appli: "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            Plateformes: "Win, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Transcription hors ligne avec sous-titres"
          }
        ],
        note: "Vérifiez prix et licences sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Whisper Mate est-il gratuit ?",
            a: "Le téléchargement est gratuit. L’application propose l’achat « Lifetime Plans » et le journal marque certaines fonctions comme Pro. La séparation de la voix est gratuite depuis la version 13.7."
          },
          {
            q: "Peut-il étiqueter les interlocuteurs ?",
            a: "Oui : les étiquettes peuvent être définies, modifiées et recalculées."
          },
          {
            q: "Qui le développe ?",
            a: "Le site cite Marksdo ; l’App Store indique un particulier comme développeur."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Whisper Mate convient aux utilisateurs Mac qui veulent transcription, édition bilingue et piste vocale dans une application à achat unique. Vérifiez quelles fonctions demandent Pro, notez l’écart entre la politique de confidentialité et l’étiquette App Store, et gardez les moteurs locaux pour les médias privés."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — page produit, consultée le 1er janvier 2027",
          "[Mac App Store](https://apps.apple.com/fr/app/whisper-mate/id6450404233) — prix, version, étiquette de confidentialité, consultés le 1er janvier 2027",
          "[Journal des versions](https://whisper.marksdo.com/en/changelog/) — notes de version, consultées le 1er janvier 2027",
          "[Politique de confidentialité](https://whisper.marksdo.com/en/privacy/) — consultée le 1er janvier 2027",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — téléchargement direct, consulté le 1er janvier 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Fiche MacWhisper](/fr/power-local-llm/macwhisper-review) — Application Whisper et Parakeet établie pour Apple",
          "[Fiche Vibe](/fr/power-local-llm/vibe-transcribe-review) — Transcription libre sur trois systèmes",
          "[Fiche Buzz](/fr/power-local-llm/buzz-captions-review) — Transcription hors ligne avec sous-titres",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Whisper Mateレビュー：Macで二言語字幕と吹き替え",
    seoTitle: "Whisper Mateレビュー：Macで二言語字幕と吹き替え",
    intro: "Whisper Mateは、ファイル、マイク、他のアプリの音声を文字起こしし字幕を編集できる、Marksdo製のMacアプリです。本レビューでは導入手順、エンジンとモデル、使い方、よくあるミス、代替アプリを扱います。",
    metaDescription: "Whisper Mateレビュー。Macでのローカル文字起こし、二言語字幕の書き出し、字幕1行ごとの音声生成を解説。導入手順、価格、必要な環境も紹介します。",
    twitterDescription: "Whisper Mateレビュー：Macでローカル文字起こしと二言語字幕、字幕1行ごとの音声生成。",
    audience: "文字起こし・字幕アプリを比較しているMacユーザー。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Whisper Mate レビュー",
    targetKeywords: [
      "Whisper Mate レビュー",
      "whisper mate 価格",
      "whisper mate プライバシー",
      "whisper mate 字幕",
      "whisper mate macwhisper 比較"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**[開発者サイト](https://whisper.marksdo.com/en)によると、Whisper Mateは録音を二言語字幕にし、同じエディターで1行ごとの音声トラックを生成できます。** macOS 13.3以降で動き、端末内の文字起こしエンジンが使えます。ダウンロードは無料で、買い切りの「Lifetime Plans」は日本のストアで¥3,000と表示されています。",
    quickAnswerTop: {
      ja: {
        question: "音声はMac内にとどまりますか？",
        answer: "ローカルエンジンなら、開発者によるとはい。文字起こしはMacで実行され、字幕編集と二言語書き出しも同じアプリで行えます。DeepgramやOpenAIなどのクラウドエンジンや翻訳サービスは、選んだ場合にデータを送信します。",
        bullets: [
          "macOS 13.3以降が必要です。",
          "無料ダウンロード、アプリ内購入あり。",
          "開発者の更新履歴にはバージョン13.7が掲載されています。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Whisper Mateをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Whisper Mateとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "必要環境",
        anchor: "requirements"
      },
      {
        label: "Whisper Mateの導入手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデル対応",
        anchor: "details"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替アプリ",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mateは、ローカルエンジンと任意のクラウドに対応するMac向けの文字起こし・字幕アプリです。"
          },
          {
            type: "plain-terms",
            text: "動画を入れるかアプリ音声を録音し、時刻付きの文章を直して字幕を書き出します。"
          }
        ],
        items: [
          "注目点：サイトによると、翻訳した字幕の1行ごとに音声トラックを作れます。",
          "更新履歴は13.7（2026年12月）、App Storeの表示は2026年11月20日の13.6です。",
          "SRT、VTT、CSV、JSONなどで書き出せ、字幕を動画に焼き込めます。",
          "エンジンはWhisperKit、whisper.cpp、Parakeetモデルなど。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはWhisper Mateを実機で試していません。機能、プライバシー、価格は、開発者のサイト、更新履歴、ポリシーとApp Storeの掲載（2027年1月1日確認）に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Whisper Mateをインストールする前に",
        content: "**まずApp Storeの価格とプライバシー欄を読んでください。**",
        items: [
          "[App Storeの掲載](https://apps.apple.com/jp/app/whisper-mate/id6450404233)では日本のストアで「Lifetime Plans」が¥3,000です。[更新履歴](https://whisper.marksdo.com/en/changelog/)には一部の機能がProと記されているため、必要な機能を購入前に確認してください。",
          "macOS向けアプリで、WindowsやLinux版の掲載はありません。公開されたソースコードのリポジトリは見つかりませんでした。",
          "[プライバシーポリシー](https://whisper.marksdo.com/en/privacy/)は利用者データを収集しないとし、App Storeの表示は分析とアプリ機能のための使用状況データと診断（個人に紐付かない）を挙げています。",
          "代替：[MacWhisper](/ja/power-local-llm/macwhisper-review)、[Vibe](/ja/power-local-llm/vibe-transcribe-review)、[Buzz](/ja/power-local-llm/buzz-captions-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Whisper Mateとは",
        content: [
          "**Whisper MateはmacOS向けの文字起こし・字幕エディタです。** 音声や動画をまとめて処理し、他アプリの音声を取り込み、マイクを録音しながら文字を表示し、区切りや話者名を編集できます。",
          "翻訳はDeepL、Google、Apple内蔵エンジン、各種モデルサービスを選べます。[更新履歴](https://whisper.marksdo.com/ja/changelog/)はローカルのOllamaプロトコル対応を挙げています。コマンドラインと翻訳行の音声生成もあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Mac App Storeかユニバーサル版ダウンロードで入手します。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "内容": "[whisper.marksdo.com](https://whisper.marksdo.com/en)"
          },
          {
            "項目": "Mac App Store",
            "内容": "[Whisper Mate](https://apps.apple.com/jp/app/whisper-mate/id6450404233)。macOS 13.3以降"
          },
          {
            "項目": "直接ダウンロード",
            "内容": "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            "項目": "価格",
            "内容": "無料ダウンロード。Lifetime Plansは¥3,000（日本のストア）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/ja/privacy/)"
          }
        ],
        note: "更新履歴は13.7（2026年12月）、App Storeは2026年11月20日付の13.6です。価格は国によって異なります。"
      },
      requirements: {
        id: "requirements",
        title: "必要環境",
        content: [
          "**サイト、更新履歴、ストア掲載によると：**"
        ],
        items: [
          "macOS 13.3以降。ユニバーサル版のダウンロードもあります。",
          "一部のエンジンは条件が上がります。Parakeetの英語ライブ字幕はAppleシリコンとmacOS 14以降が必要です。",
          "中国語向けのCohere Transcribe 2.0はPro、Appleシリコン、macOS 14、メモリ16GB、4.34GBのダウンロードが必要です。",
          "他のアプリの音声の録音には画面収録の権限が必要です。"
        ]
      },
      setup: {
        id: "setup",
        title: "Whisper Mateの導入手順",
        content: [
          "**手順はサイト、ストア掲載、更新履歴に基づきます。**"
        ],
        numberedItems: [
          "[Mac App Store](https://apps.apple.com/jp/app/whisper-mate/id6450404233)か[ユニバーサル版](https://marksdo.gumroad.com/l/whispermate)からインストールします。",
          "文字起こしモデルと話される言語を選び、モデルのダウンロードを確認します。",
          "音声や動画ファイルを読み込むか、アプリやマイクを録音します。",
          "他のアプリを取り込む際はmacOSの権限を許可します。",
          "行を確認し、必要なら翻訳して、SRTか字幕焼き込み動画を書き出します。"
        ]
      },
      details: {
        id: "details",
        title: "ローカルモデル対応",
        content: [
          "**エンジンを選ぶことで、音声の行き先も決まります。**"
        ],
        items: [
          "**ローカルエンジン：**WhisperKit、whisper.cpp、ParakeetモデルのFluidAudio。",
          "**バージョン13.7**は、[更新履歴](https://whisper.marksdo.com/en/changelog/)によると中国語向けCohere Transcribe 2.0とParakeetの英語ライブ字幕を追加しました。",
          "**ダウンロード：**不足するWhisperKitモデルは取得前に確認されます。",
          "**クラウドの選択肢：**更新履歴にはDeepgramとOpenAI Realtime APIがあり、翻訳にはDeepL、Google、Apple、モデルサービスを使えます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "動画に字幕を付け、原文、訳文、二言語のSRTを書き出す。",
          "アプリの音声を取り込んで、通話やブラウザの動画をライブで文字にする。",
          "翻訳した行から音声トラックを作る。",
          "長い録音を波形で切り出し、必要な部分だけ文字起こしする。",
          "コマンドラインから録音と文字起こしをスクリプトで実行する。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**権限なしで取り込む。**画面収録を許可します。アプリが場所を案内します。",
          "**クラウドエンジンで端末内処理を期待する。**DeepgramやOpenAIは音声を受け取ります。",
          "**設定前にCLIを使う。**更新履歴は、先に設定でシェルを構成するよう案内しています。",
          "**二重に購入する。**サイトによると、App Storeのライセンスはユニバーサル版でも使えます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**開発者のポリシーは、利用者データを収集、保存、送信しないとしています。**App Storeの表示は開発者が記入しAppleは検証していないもので、個人に紐付かない使用状況データと診断を挙げています。",
          "分析が気になる場合は開発者に確認してください。ローカルエンジンとローカル翻訳ならメディアはMacに残ります。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**編集できる字幕と焼き込みが必要な**動画制作者。",
          "**通話や動画の文字起こしで**Macのローカル処理を望む人。",
          "**コマンドラインから**録音と文字起こしを扱いたい人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替アプリ",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[MacWhisper](/ja/power-local-llm/macwhisper-review)",
            "対応OS": "Mac、iPhone、iPad",
            "価格／ライセンス": "基本無料／非公開",
            "主な違い": "Apple機器向けの定番Whisper・Parakeetアプリ"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応OS": "Win、Mac、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "3つのOSで使える無料のオープンソース"
          },
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応OS": "Win、Mac、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "オフライン文字起こしと字幕書き出し"
          }
        ],
        note: "価格とライセンスは各公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Whisper Mateは無料ですか？",
            a: "ダウンロードは無料です。アプリ内に「Lifetime Plans」の購入があり、更新履歴は一部の機能をProとしています。音声の分離は13.7から無料です。"
          },
          {
            q: "話者のラベル付けはできますか？",
            a: "はい。話者ラベルを設定、編集、再実行できます。"
          },
          {
            q: "開発元は？",
            a: "サイトはMarksdo、App Storeは個人を開発者として掲載しています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Whisper Mateは、文字起こし、二言語字幕の編集、音声トラック作成を1つの買い切りアプリで行いたいMacユーザーに向いています。Proが必要な機能を確認し、ポリシーとApp Store表示の違いに留意して、機密の素材にはローカルエンジンを使ってください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — 製品ページ（2027年1月1日確認）",
          "[Mac App Store](https://apps.apple.com/jp/app/whisper-mate/id6450404233) — 価格、版、プライバシー表示（2027年1月1日確認）",
          "[更新履歴](https://whisper.marksdo.com/en/changelog/) — リリースノート（2027年1月1日確認）",
          "[プライバシーポリシー](https://whisper.marksdo.com/en/privacy/) — 2027年1月1日確認",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — 直接ダウンロード（2027年1月1日確認）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[MacWhisperのレビュー](/ja/power-local-llm/macwhisper-review) — Apple機器向けの定番Whisper・Parakeetアプリ",
          "[Vibeのレビュー](/ja/power-local-llm/vibe-transcribe-review) — 3つのOSで使える無料のオープンソース",
          "[Buzzのレビュー](/ja/power-local-llm/buzz-captions-review) — オフライン文字起こしと字幕書き出し",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Whisper Mate Análise: legendas bilíngues e voz no Mac",
    seoTitle: "Whisper Mate Análise: legendas bilíngues e voz no Mac",
    intro: "O Whisper Mate é um app para Mac da Marksdo que transcreve arquivos, o microfone e o áudio de outros apps e edita legendas. Esta análise cobre instalação, motores e modelos, uso, erros comuns e alternativas.",
    metaDescription: "Análise do Whisper Mate: transcrição no Mac com motores locais, exportação de legendas bilíngues e faixa de voz por linha. Preço e instalação.",
    twitterDescription: "Análise do Whisper Mate: transcrição e legendas bilíngues no Mac com motores locais, e uma faixa de voz gerada linha a linha.",
    audience: "Usuários de Mac comparando apps de transcrição e legendas.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Whisper Mate análise",
    targetKeywords: [
      "Whisper Mate análise",
      "whisper mate preço mac",
      "whisper mate privacidade",
      "whisper mate legendas",
      "whisper mate vs macwhisper"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**Segundo o [site do desenvolvedor](https://whisper.marksdo.com/en), o Whisper Mate transforma uma gravação em legendas bilíngues e gera, no mesmo editor, uma faixa de voz para cada linha.** O app roda no macOS 13.3 ou posterior com motores de transcrição locais; o download é grátis e a compra única “Lifetime Plans” aparece por R$ 129,90 na loja brasileira.",
    quickAnswerTop: {
      pt: {
        question: "O Whisper Mate mantém o áudio no Mac?",
        answer: "Com os motores locais, sim, segundo o desenvolvedor: a transcrição roda no Mac, com edição de legendas e exportação bilíngue no mesmo app. Motores na nuvem e serviços de tradução como Deepgram ou OpenAI enviam dados quando você os escolhe.",
        bullets: [
          "Requer macOS 13.3 ou posterior.",
          "Download grátis com compra no app.",
          "O registro de alterações do desenvolvedor indica a versão 13.7."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Whisper Mate",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Whisper Mate?",
        anchor: "what-is"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Whisper Mate",
        anchor: "setup"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "details"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leia também",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Whisper Mate é um app de transcrição e legendas para Mac com motores locais e serviços opcionais em nuvem."
          },
          {
            type: "plain-terms",
            text: "Você arrasta um vídeo ou grava o áudio de um app, obtém texto com marcação de tempo, corrige e exporta legendas."
          }
        ],
        items: [
          "Destaque: segundo o site, uma faixa de voz para cada linha de legenda traduzida.",
          "O registro de alterações indica a 13.7 (dezembro de 2026); a App Store mostra a 13.6 de 20 de novembro de 2026.",
          "Exporta SRT, VTT, CSV e JSON, entre outros; as legendas podem ser gravadas no vídeo.",
          "Motores como WhisperKit, whisper.cpp e modelos Parakeet."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Whisper Mate na prática. Recursos, privacidade e preço vêm do site, do registro de alterações e da política do desenvolvedor e da página da App Store, consultados em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Whisper Mate",
        content: "**Leia antes o preço e a parte de privacidade na App Store.**",
        items: [
          "A [página da App Store](https://apps.apple.com/br/app/whisper-mate/id6450404233) mostra “Lifetime Plans” por R$ 129,90 na loja brasileira; o [registro de alterações](https://whisper.marksdo.com/en/changelog/) marca alguns recursos como Pro, então confira o que você precisa antes de pagar.",
          "É um app para macOS; não há versão para Windows ou Linux listada. Não foi encontrado nenhum repositório público de código-fonte.",
          "A [política de privacidade](https://whisper.marksdo.com/en/privacy/) diz que nenhum dado de usuário é coletado, enquanto o rótulo da App Store cita dados de uso e diagnósticos para análise e funcionamento, não vinculados a você.",
          "Alternativas: [MacWhisper](/pt/power-local-llm/macwhisper-review), [Vibe](/pt/power-local-llm/vibe-transcribe-review) ou [Buzz](/pt/power-local-llm/buzz-captions-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Whisper Mate?",
        content: [
          "**O Whisper Mate é um editor de transcrição e legendas para macOS.** Transcreve áudio e vídeo em lote, captura o áudio de outro app, grava o microfone com texto ao vivo e permite editar trechos e nomes de falantes.",
          "A tradução pode usar DeepL, Google, o motor da Apple ou um serviço de modelos; o [registro de versões](https://whisper.marksdo.com/pt-pt/changelog/) cita suporte ao protocolo local do Ollama. Há ainda linha de comando e voz para as linhas traduzidas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**Disponível na Mac App Store ou como download universal.**"
        ],
        columns: [
          "Item",
          "Detalhe"
        ],
        rows: [
          {
            Item: "Site oficial",
            Detalhe: "[whisper.marksdo.com](https://whisper.marksdo.com/en)"
          },
          {
            Item: "Mac App Store",
            Detalhe: "[Whisper Mate](https://apps.apple.com/br/app/whisper-mate/id6450404233); macOS 13.3 ou mais novo"
          },
          {
            Item: "Download direto",
            Detalhe: "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            Item: "Preço",
            Detalhe: "Download grátis; Lifetime Plans R$ 129,90 (loja brasileira)"
          },
          {
            Item: "Política de privacidade",
            Detalhe: "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/pt-pt/privacy/)"
          }
        ],
        note: "O registro de alterações indica a 13.7 (dezembro de 2026); a App Store mostra a 13.6, de 20 de novembro de 2026. Os preços podem mudar; confira na loja antes de comprar."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Segundo o site, o registro de alterações e a página da loja:**"
        ],
        items: [
          "macOS 13.3 ou posterior; há também um download universal.",
          "Alguns motores pedem mais: legendas em inglês ao vivo com Parakeet exigem Apple Silicon e macOS 14 ou posterior.",
          "O Cohere Transcribe 2.0 para chinês exige Pro, Apple Silicon, macOS 14, 16 GB de memória e um download de 4,34 GB.",
          "Gravar o áudio de outro app exige a permissão de gravação de tela."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Whisper Mate",
        content: [
          "**Os passos seguem o site, a página da loja e o registro de alterações.**"
        ],
        numberedItems: [
          "Instale pela [Mac App Store](https://apps.apple.com/br/app/whisper-mate/id6450404233) ou pelo [download universal](https://marksdo.gumroad.com/l/whispermate).",
          "Escolha um modelo e o idioma falado e confirme o download do modelo.",
          "Importe um arquivo de áudio ou vídeo, ou capture um app ou o microfone.",
          "Conceda a permissão do macOS pedida ao capturar outros apps.",
          "Revise as linhas, traduza se quiser e exporte SRT ou um vídeo com legendas gravadas."
        ]
      },
      details: {
        id: "details",
        title: "Suporte a modelos locais",
        content: [
          "**Você escolhe o motor e, com ele, para onde vai o áudio.**"
        ],
        items: [
          "**Motores locais:** WhisperKit, whisper.cpp e FluidAudio com modelos Parakeet.",
          "**A versão 13.7** traz o Cohere Transcribe 2.0 para chinês e legendas em inglês ao vivo com Parakeet, segundo o [registro de alterações](https://whisper.marksdo.com/en/changelog/).",
          "**Downloads:** o app pergunta antes de baixar um modelo WhisperKit ausente.",
          "**Opções na nuvem:** o registro cita Deepgram e a API Realtime da OpenAI; a tradução pode usar DeepL, Google, Apple ou um serviço de modelo."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Legendar um vídeo e exportar SRT original, traduzido ou bilíngue.",
          "Transcrever ao vivo uma chamada ou vídeo do navegador capturando o áudio do app.",
          "Gerar uma faixa de voz para as linhas traduzidas.",
          "Cortar uma gravação longa na forma de onda e transcrever só o necessário.",
          "Rodar captura e transcrição pela linha de comando em scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Capturar sem permissão.** Ative a gravação de tela; o app mostra onde.",
          "**Esperar processamento local com motor na nuvem.** Deepgram e OpenAI recebem o áudio.",
          "**Usar a CLI sem configurar.** O registro pede para configurar antes o shell nos Ajustes.",
          "**Pagar duas vezes.** Segundo o site, a licença da App Store também vale na versão universal."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política, o desenvolvedor não coleta, armazena nem transmite dados de usuário.** O rótulo da App Store, preenchido pelo desenvolvedor e não verificado pela Apple, cita dados de uso e diagnóstico, não vinculados à identidade.",
          "Se a análise de uso importa para você, pergunte ao desenvolvedor; motores e tradução locais mantêm os arquivos no Mac."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Criadores de vídeo** que precisam de legendas editáveis e embutidas.",
          "**Quem transcreve chamadas ou vídeos** e quer motores locais no Mac.",
          "**Quem usa scripts** e quer capturar e transcrever pela linha de comando."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[MacWhisper](/pt/power-local-llm/macwhisper-review)",
            Plataformas: "Mac, iPhone, iPad",
            "Preço / licença": "Freemium / fechado",
            "Principal diferença": "App consolidado de Whisper e Parakeet para Apple"
          },
          {
            App: "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Win, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcrição de código aberto em três sistemas"
          },
          {
            App: "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            Plataformas: "Win, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcrição offline com legendas"
          }
        ],
        note: "Confira preços e licenças na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Whisper Mate é grátis?",
            a: "O download é grátis. O app oferece a compra “Lifetime Plans” e o registro marca alguns recursos como Pro. A separação de voz é grátis desde a versão 13.7."
          },
          {
            q: "Ele identifica falantes?",
            a: "Sim: permite definir, editar e recalcular os rótulos de falante."
          },
          {
            q: "Quem desenvolve?",
            a: "O site cita a Marksdo; a App Store lista uma pessoa como desenvolvedora."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Whisper Mate serve a usuários de Mac que querem transcrição, edição bilíngue e faixa de voz em um app de compra única. Confira quais recursos pedem Pro, observe a diferença entre a política de privacidade e o rótulo da App Store e use motores locais para material privado."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — página do produto, consultada em 1º de janeiro de 2027",
          "[Mac App Store](https://apps.apple.com/br/app/whisper-mate/id6450404233) — preço, versão e rótulo de privacidade, consultados em 1º de janeiro de 2027",
          "[Registro de alterações](https://whisper.marksdo.com/en/changelog/) — notas de versão, consultadas em 1º de janeiro de 2027",
          "[Política de privacidade](https://whisper.marksdo.com/en/privacy/) — consultada em 1º de janeiro de 2027",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — download direto, consultado em 1º de janeiro de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — App consolidado de Whisper e Parakeet para Apple",
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review) — Transcrição de código aberto em três sistemas",
          "[Análise do Buzz](/pt/power-local-llm/buzz-captions-review) — Transcrição offline com legendas",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة Whisper Mate: ترجمات بلغتين وصوت على Mac",
    seoTitle: "مراجعة Whisper Mate: ترجمات بلغتين وصوت على Mac",
    intro: "Whisper Mate تطبيق Mac من Marksdo يفرّغ الملفات وصوت الميكروفون والتطبيقات الأخرى ويحرر الترجمات. تتناول هذه المراجعة التثبيت والمحركات والنماذج والاستخدام والأخطاء الشائعة والبدائل.",
    metaDescription: "مراجعة Whisper Mate: تفريغ على Mac بمحركات محلية، وتصدير ترجمات بلغتين، ومسار صوتي لكل سطر ترجمة. خطوات التثبيت والسعر والمتطلبات.",
    twitterDescription: "مراجعة Whisper Mate: تفريغ وترجمات بلغتين على Mac بمحركات محلية، مع مسار صوتي يُولَّد سطرًا سطرًا.",
    audience: "مستخدمو Mac الذين يقارنون تطبيقات التفريغ والترجمة.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Whisper Mate",
    targetKeywords: [
      "مراجعة Whisper Mate",
      "سعر Whisper Mate",
      "خصوصية Whisper Mate",
      "ترجمات على Mac",
      "Whisper Mate مقابل MacWhisper"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**وفق [موقع المطوّر](https://whisper.marksdo.com/en)، يحوّل Whisper Mate التسجيل إلى ترجمات بلغتين ويولّد في المحرر نفسه مسارًا صوتيًا لكل سطر.** يعمل التطبيق على macOS 13.3 أو أحدث بمحركات تفريغ محلية؛ التنزيل مجاني، وشراء «Lifetime Plans» لمرة واحدة مدرج بسعر 19.99$.",
    quickAnswerTop: {
      ar: {
        question: "هل يبقى الصوت على Mac؟",
        answer: "مع المحركات المحلية نعم وفق المطوّر: يجري التفريغ على Mac، ومعه تحرير الترجمات وتصديرها بلغتين في التطبيق نفسه. المحركات السحابية وخدمات الترجمة مثل Deepgram أو OpenAI ترسل البيانات إن اخترتها.",
        bullets: [
          "يتطلب macOS 13.3 أو أحدث.",
          "تنزيل مجاني مع شراء داخل التطبيق.",
          "يذكر سجل تغييرات المطوّر الإصدار 13.7."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Whisper Mate",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Whisper Mate؟",
        anchor: "what-is"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "طريقة تثبيت Whisper Mate",
        anchor: "setup"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "details"
      },
      {
        label: "أمثلة استخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mate تطبيق Mac للتفريغ والترجمات بمحركات محلية وخدمات سحابية اختيارية."
          },
          {
            type: "plain-terms",
            text: "تسحب فيديو أو تسجل صوت تطبيق، فتحصل على نص موقّت تصححه وتصدّره ترجماتٍ."
          }
        ],
        items: [
          "ما يميزه: وفق الموقع، مسار صوتي لكل سطر ترجمة مترجَم.",
          "يذكر سجل التغييرات 13.7 (ديسمبر 2026)، ويعرض App Store الإصدار 13.6 بتاريخ 20 نوفمبر 2026.",
          "يصدّر SRT وVTT وCSV وJSON وغيرها، ويمكن دمج الترجمة في الفيديو.",
          "المحركات تشمل WhisperKit وwhisper.cpp ونماذج Parakeet."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum تطبيق Whisper Mate عمليًا. الميزات والخصوصية والسعر من موقع المطوّر وسجل التغييرات والسياسة وصفحة App Store، قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Whisper Mate",
        content: "**اقرأ أولًا السعر وقسم الخصوصية في صفحة App Store.**",
        items: [
          "تعرض [صفحة App Store](https://apps.apple.com/us/app/whisper-mate/id6450404233) شراء Lifetime Plans بسعر 19.99$ في المتجر الأمريكي؛ ويصنّف [سجل التغييرات](https://whisper.marksdo.com/en/changelog/) بعض الميزات على أنها Pro، فتحقق مما تحتاجه قبل الدفع.",
          "هو تطبيق لنظام macOS، ولا يُذكر إصدار لـ Windows أو Linux. ولم يُعثر على مستودع عام للشيفرة المصدرية.",
          "تقول [سياسة الخصوصية](https://whisper.marksdo.com/en/privacy/) إنه لا تُجمع أي بيانات مستخدم، بينما تذكر بطاقة App Store بيانات الاستخدام والتشخيص للتحليلات ووظائف التطبيق، غير المرتبطة بك.",
          "بدائل: [MacWhisper](/ar/power-local-llm/macwhisper-review) أو [Vibe](/ar/power-local-llm/vibe-transcribe-review) أو [Buzz](/ar/power-local-llm/buzz-captions-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Whisper Mate؟",
        content: [
          "**Whisper Mate محرر تفريغ وترجمات لنظام macOS.** يفرّغ الصوت والفيديو دفعةً واحدة، ويلتقط صوت تطبيق آخر، ويسجل الميكروفون مع نص مباشر، ويحرّر المقاطع وأسماء المتحدثين.",
          "يمكن للترجمة استخدام DeepL أو Google أو محرك Apple أو خدمة نماذج، ويذكر [سجل الإصدارات](https://whisper.marksdo.com/en/changelog/) دعم بروتوكول Ollama المحلي. وفيه أيضًا سطر أوامر وتوليد صوت للأسطر المترجمة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**متاح في Mac App Store أو كتنزيل Universal.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[whisper.marksdo.com](https://whisper.marksdo.com/en)"
          },
          {
            "البند": "Mac App Store",
            "التفاصيل": "[Whisper Mate](https://apps.apple.com/us/app/whisper-mate/id6450404233)؛ macOS 13.3 أو أحدث"
          },
          {
            "البند": "تنزيل مباشر",
            "التفاصيل": "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            "البند": "السعر",
            "التفاصيل": "تنزيل مجاني؛ Lifetime Plans بسعر 19.99$ (المتجر الأمريكي)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/en/privacy/)"
          }
        ],
        note: "يذكر سجل التغييرات 13.7 (ديسمبر 2026)، ويعرض App Store الإصدار 13.6 بتاريخ 20 نوفمبر 2026. قد تختلف الأسعار بحسب البلد."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**وفق الموقع وسجل التغييرات وصفحة المتجر:**"
        ],
        items: [
          "macOS 13.3 أو أحدث، ويتوفر تنزيل شامل أيضًا.",
          "بعض المحركات تتطلب أكثر: ترجمة الإنجليزية الحية عبر Parakeet تحتاج شرائح Apple وmacOS 14 أو أحدث.",
          "محرك Cohere Transcribe 2.0 للصينية يحتاج Pro وشرائح Apple وmacOS 14 وذاكرة 16 GB وتنزيل 4.34 GB.",
          "تسجيل صوت تطبيق آخر يحتاج إذن تسجيل الشاشة."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Whisper Mate",
        content: [
          "**تتبع الخطوات الموقع وصفحة المتجر وسجل التغييرات.**"
        ],
        numberedItems: [
          "ثبّت من [Mac App Store](https://apps.apple.com/us/app/whisper-mate/id6450404233) أو من [التنزيل الشامل](https://marksdo.gumroad.com/l/whispermate).",
          "اختر نموذج التفريغ ولغة الكلام ووافق على تنزيل النموذج.",
          "استورد ملفًا صوتيًا أو مرئيًا، أو سجّل صوت تطبيق أو الميكروفون.",
          "امنح إذن macOS المطلوب عند تسجيل تطبيقات أخرى.",
          "راجع السطور، وترجمها إن شئت، وصدّر SRT أو فيديو بترجمة مدمجة."
        ]
      },
      details: {
        id: "details",
        title: "دعم النماذج المحلية",
        content: [
          "**أنت تختار المحرك، ومعه إلى أين يذهب الصوت.**"
        ],
        items: [
          "**المحركات المحلية:** WhisperKit وwhisper.cpp وFluidAudio مع نماذج Parakeet.",
          "**الإصدار 13.7** يضيف وفق [سجل التغييرات](https://whisper.marksdo.com/en/changelog/) محرك Cohere Transcribe 2.0 للصينية وترجمة إنجليزية حية عبر Parakeet.",
          "**التنزيلات:** يستأذنك التطبيق قبل تنزيل نموذج WhisperKit الناقص.",
          "**خيارات سحابية:** يذكر السجل Deepgram وواجهة OpenAI Realtime، ويمكن الترجمة عبر DeepL أو Google أو Apple أو خدمة نماذج."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة استخدام",
        items: [
          "ترجمة فيديو وتصدير SRT الأصلي أو المترجم أو بلغتين.",
          "تفريغ مكالمة أو فيديو متصفح مباشرة بتسجيل صوت التطبيق.",
          "توليد مسار صوتي للسطور المترجمة.",
          "قص تسجيل طويل على شكل الموجة وتفريغ المطلوب فقط.",
          "تشغيل التسجيل والتفريغ من سطر الأوامر ضمن سكربتات."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**التسجيل دون إذن.** فعّل تسجيل الشاشة، ويدلك التطبيق على المكان.",
          "**توقع معالجة محلية مع محرك سحابي.** تتلقى Deepgram وOpenAI الصوت.",
          "**استخدام CLI قبل الإعداد.** يطلب السجل ضبط الصدفة في الإعدادات أولًا.",
          "**الدفع مرتين.** يقول الموقع إن ترخيص App Store يصلح للإصدار الشامل أيضًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول سياسة المطوّر إنه لا يجمع بيانات المستخدم ولا يخزنها ولا ينقلها.** أما بطاقة App Store، التي يملؤها المطوّر ولا تتحقق منها Apple، فتذكر بيانات استخدام وتشخيص غير مرتبطة بالهوية.",
          "إن كانت التحليلات تهمك فاسأل المطوّر؛ فالمحركات والترجمة المحلية تبقي الملفات على Mac."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**صانعو الفيديو** المحتاجون إلى ترجمات قابلة للتحرير والدمج.",
          "**من يفرّغون المكالمات أو المقاطع** ويريدون محركات محلية على Mac.",
          "**مستخدمو السكربتات** الراغبون في الالتقاط والتفريغ من سطر الأوامر."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[MacWhisper](/ar/power-local-llm/macwhisper-review)",
            "المنصات": "Mac وiPhone وiPad",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق",
            "الفرق الأساسي": "تطبيق Whisper وParakeet راسخ لأجهزة Apple"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Win وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفريغ مفتوح المصدر على ثلاثة أنظمة"
          },
          {
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Win وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفريغ دون إنترنت مع تصدير الترجمات"
          }
        ],
        note: "راجع الأسعار والتراخيص في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Whisper Mate مجاني؟",
            a: "التنزيل مجاني. ويعرض التطبيق شراء Lifetime Plans، ويصنّف سجل التغييرات بعض الميزات على أنها Pro. وفصل الصوت مجاني منذ الإصدار 13.7."
          },
          {
            q: "هل يمكنه تمييز المتحدثين؟",
            a: "نعم: يمكن تعيين تسميات المتحدثين وتعديلها وإعادة توليدها."
          },
          {
            q: "من يطوّره؟",
            a: "يذكر الموقع Marksdo، ويُدرج App Store فردًا بوصفه المطوّر."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Whisper Mate مستخدمي Mac الذين يريدون التفريغ وتحرير الترجمة بلغتين ومسارًا صوتيًا في تطبيق بشراء لمرة واحدة. تحقق من الميزات التي تحتاج Pro، وانتبه للفرق بين سياسة الخصوصية وبطاقة App Store، واستخدم المحركات المحلية للمواد الخاصة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — صفحة المنتج، قُرئت في 1 يناير 2027",
          "[Mac App Store](https://apps.apple.com/us/app/whisper-mate/id6450404233) — السعر والإصدار وبطاقة الخصوصية، قُرئت في 1 يناير 2027",
          "[سجل التغييرات](https://whisper.marksdo.com/en/changelog/) — ملاحظات الإصدار، قُرئت في 1 يناير 2027",
          "[سياسة الخصوصية](https://whisper.marksdo.com/en/privacy/) — قُرئت في 1 يناير 2027",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — صفحة التنزيل المباشر، قُرئت في 1 يناير 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تطبيق Whisper وParakeet راسخ لأجهزة Apple",
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review) — تفريغ مفتوح المصدر على ثلاثة أنظمة",
          "[مراجعة Buzz](/ar/power-local-llm/buzz-captions-review) — تفريغ دون إنترنت مع تصدير الترجمات",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Whisper Mate 评测：Mac 双语字幕与逐句配音",
    seoTitle: "Whisper Mate 评测：Mac 双语字幕与逐句配音",
    intro: "Whisper Mate 是 Marksdo 出品的 Mac 应用，可转写文件、麦克风和其他应用的声音，并编辑字幕。本评测介绍安装、引擎与模型、用法、常见错误和替代方案。",
    metaDescription: "Whisper Mate 评测：Mac 本地引擎转写，可导出双语字幕，并为每行字幕生成语音。本文介绍安装步骤、引擎与模型、价格、系统要求、常见错误和同类替代方案。",
    twitterDescription: "Whisper Mate 评测：Mac 上的本地转写与双语字幕，并可逐行生成配音。",
    audience: "正在比较转写与字幕应用的 Mac 用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Whisper Mate 评测",
    targetKeywords: [
      "Whisper Mate 评测",
      "whisper mate 价格",
      "whisper mate 隐私",
      "whisper mate 字幕",
      "whisper mate 对比 macwhisper"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**据[开发者网站](https://whisper.marksdo.com/en)，Whisper Mate 能把录音做成双语字幕，并在同一编辑器里为每一行生成语音轨。** 它运行在 macOS 13.3 及以上，支持本地转写引擎；下载免费，一次性购买项“Lifetime Plans”在美国商店标价 $19.99。",
    quickAnswerTop: {
      zh: {
        question: "Whisper Mate 的音频会留在 Mac 上吗？",
        answer: "用本地引擎时，据开发者称会：转写在 Mac 上运行，字幕编辑和双语导出也在同一应用中完成。选用 Deepgram、OpenAI 等云端引擎或翻译服务时，数据会发送出去。",
        bullets: [
          "需要 macOS 13.3 或更高版本。",
          "免费下载，含应用内购买。",
          "开发者的更新日志列出版本 13.7。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Whisper Mate 之前",
        anchor: "before-you-install"
      },
      {
        label: "Whisper Mate 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "如何安装 Whisper Mate",
        anchor: "setup"
      },
      {
        label: "本地模型支持",
        anchor: "details"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "同类产品与替代选择",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mate 是带本地引擎和可选云服务的 Mac 转写与字幕应用。"
          },
          {
            type: "plain-terms",
            text: "拖入视频或录制应用声音，得到带时间轴的文字，修改后导出字幕。"
          }
        ],
        items: [
          "亮点：据官网，可为每一行译文字幕生成语音轨。",
          "更新日志列出 13.7（2026 年 12 月）；App Store 显示 13.6（2026年11月20日）。",
          "可导出 SRT、VTT、CSV、JSON 等，字幕可烧录进视频。",
          "引擎包括 WhisperKit、whisper.cpp 和 Parakeet 模型。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Whisper Mate 做过上手实测。功能、隐私和价格来自开发者的网站、更新日志、政策和 App Store 页面（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Whisper Mate 之前",
        content: "**先看 App Store 上的价格和隐私信息。**",
        items: [
          "[App Store 页面](https://apps.apple.com/us/app/whisper-mate/id6450404233)在美国商店显示 Lifetime Plans $19.99；[更新日志](https://whisper.marksdo.com/en/changelog/)把部分功能标为 Pro，付款前请确认你需要的功能。",
          "这是 macOS 应用，未列出 Windows 或 Linux 版本。未找到公开的源代码仓库。",
          "[隐私政策](https://whisper.marksdo.com/en/privacy/)称不收集任何用户数据，而 App Store 标签列出用于分析和应用功能的使用数据与诊断信息（不与你的身份关联）。",
          "替代方案：[MacWhisper](/zh/power-local-llm/macwhisper-review)、[Vibe](/zh/power-local-llm/vibe-transcribe-review) 或 [Buzz](/zh/power-local-llm/buzz-captions-review)。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Whisper Mate 是什么？",
        content: [
          "**Whisper Mate 是面向 macOS 的转写与字幕编辑器。** 它可批量转写音视频、采集其他应用声音、录麦克风并实时显示文字，还能编辑片段和说话人名称。",
          "翻译可选 DeepL、Google、Apple 内置引擎或模型服务；[更新日志](https://whisper.marksdo.com/zh-cn/changelog/)提到支持本地 Ollama 协议。另有命令行工具和为译文生成语音的功能。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可从 Mac App Store 获取，或下载通用版。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "官方网站",
            "说明": "[whisper.marksdo.com](https://whisper.marksdo.com/zh-cn/)"
          },
          {
            "项目": "Mac App Store",
            "说明": "[Whisper Mate](https://apps.apple.com/us/app/whisper-mate/id6450404233)；macOS 13.3 及以上"
          },
          {
            "项目": "直接下载",
            "说明": "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            "项目": "价格",
            "说明": "免费下载；Lifetime Plans $19.99（美国商店）"
          },
          {
            "项目": "隐私政策",
            "说明": "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/zh-cn/privacy/)"
          }
        ],
        note: "更新日志列出 13.7（2026 年 12 月）；App Store 显示 13.6，日期为 2026年11月20日。不同国家的商店价格可能不同。"
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: [
          "**依据官网、更新日志和商店页面：**"
        ],
        items: [
          "macOS 13.3 及以上；另有通用版下载。",
          "部分引擎要求更高：Parakeet 英文实时字幕需要 Apple 芯片和 macOS 14 及以上。",
          "中文引擎 Cohere Transcribe 2.0 需要 Pro、Apple 芯片、macOS 14、16 GB 内存和 4.34 GB 下载。",
          "录制其他应用的声音需要屏幕录制权限。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何安装 Whisper Mate",
        content: [
          "**步骤依据官网、商店页面和更新日志。**"
        ],
        numberedItems: [
          "从 [Mac App Store](https://apps.apple.com/us/app/whisper-mate/id6450404233) 或[通用版下载](https://marksdo.gumroad.com/l/whispermate)安装。",
          "选择转写模型和原文语言，并确认下载模型。",
          "导入音频或视频文件，或录制某个应用或麦克风。",
          "录制其他应用时授予 macOS 要求的权限。",
          "检查字幕行，按需翻译，导出 SRT 或烧录字幕的视频。"
        ]
      },
      details: {
        id: "details",
        title: "本地模型支持",
        content: [
          "**选哪个引擎，也就决定了声音发往哪里。**"
        ],
        items: [
          "**本地引擎：**WhisperKit、whisper.cpp，以及带 Parakeet 模型的 FluidAudio。",
          "**13.7 版本**据[更新日志](https://whisper.marksdo.com/en/changelog/)新增中文用 Cohere Transcribe 2.0 和 Parakeet 英文实时字幕。",
          "**下载：**缺少 WhisperKit 模型时，应用会先询问。",
          "**云端选项：**更新日志列有 Deepgram 和 OpenAI Realtime API；翻译可用 DeepL、Google、Apple 或模型服务。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "给视频加字幕，导出原文、译文或双语 SRT。",
          "录制应用声音，实时转写通话或浏览器视频。",
          "为译文逐行生成语音轨。",
          "在波形上裁剪长录音，只转写需要的部分。",
          "用命令行在脚本里执行录制和转写。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**未授权就录制。**请开启屏幕录制权限，应用会指引位置。",
          "**选了云端引擎却以为在本机处理。**Deepgram 和 OpenAI 会收到音频。",
          "**未配置就用 CLI。**更新日志要求先在设置中配置 shell。",
          "**重复付费。**官网称 App Store 购买的授权在通用版同样可用。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**开发者政策称不收集、存储或传输任何用户数据。**App Store 标签由开发者填写、未经 Apple 核实，列出不与身份关联的使用数据和诊断信息。",
          "如果在意分析数据，请询问开发者；使用本地引擎和本地翻译可让媒体留在 Mac 上。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**需要可编辑字幕和烧录导出**的视频创作者。",
          "**转写通话或视频**、希望在 Mac 上用本地引擎的人。",
          "**习惯脚本**、想用命令行采集和转写的人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类产品与替代选择",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[MacWhisper](/zh/power-local-llm/macwhisper-review)",
            "平台": "Mac、iPhone、iPad",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "成熟的 Apple 平台 Whisper 与 Parakeet 应用"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Win、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "三个系统上的免费开源转写"
          },
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Win、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "离线转写并导出字幕"
          }
        ],
        note: "请到各应用页面核对价格与许可。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Whisper Mate 免费吗？",
            a: "下载免费。应用内提供 Lifetime Plans 购买，更新日志把部分功能标为 Pro。人声分离从 13.7 起免费。"
          },
          {
            q: "能标注说话人吗？",
            a: "能：可设置、编辑并重新生成说话人标签。"
          },
          {
            q: "是谁开发的？",
            a: "官网署名 Marksdo；App Store 列出的开发者是个人。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Whisper Mate 适合想在一个一次性付费应用里完成转写、双语字幕编辑和配音的 Mac 用户。请确认哪些功能需要 Pro，留意隐私政策与 App Store 标签的差异，私密素材请用本地引擎。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — 产品页，2027 年 1 月 1 日查阅",
          "[Mac App Store](https://apps.apple.com/us/app/whisper-mate/id6450404233) — 价格、版本、隐私标签，2027 年 1 月 1 日查阅",
          "[更新日志](https://whisper.marksdo.com/en/changelog/) — 版本说明，2027 年 1 月 1 日查阅",
          "[隐私政策](https://whisper.marksdo.com/en/privacy/) — 2027 年 1 月 1 日查阅",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — 直接下载页，2027 年 1 月 1 日查阅"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[MacWhisper 评测](/zh/power-local-llm/macwhisper-review) — 成熟的 Apple 平台 Whisper 与 Parakeet 应用",
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review) — 三个系统上的免费开源转写",
          "[Buzz 评测](/zh/power-local-llm/buzz-captions-review) — 离线转写并导出字幕",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Whisper Mate 리뷰: Mac 이중 자막과 음성 생성",
    seoTitle: "Whisper Mate 리뷰: Mac 이중 자막과 음성 생성",
    intro: "Whisper Mate는 파일, 마이크, 다른 앱의 소리를 받아쓰고 자막을 편집하는 Marksdo의 Mac 앱입니다. 이 리뷰는 설치, 엔진과 모델, 사용법, 흔한 실수, 대안을 다룹니다.",
    metaDescription: "Whisper Mate 리뷰: Mac 로컬 엔진 받아쓰기, 이중 언어 자막 내보내기, 자막 줄마다 음성 트랙 생성. 설치 방법, 가격, 요구 사양을 정리합니다.",
    twitterDescription: "Whisper Mate 리뷰: Mac 로컬 받아쓰기와 이중 언어 자막, 자막 줄마다 음성 생성.",
    audience: "받아쓰기·자막 앱을 비교하는 Mac 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Whisper Mate 리뷰",
    targetKeywords: [
      "Whisper Mate 리뷰",
      "whisper mate 가격",
      "whisper mate 개인정보",
      "whisper mate 자막",
      "whisper mate macwhisper 비교"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Mac"
    ],
    leadAnswerBlock: "**[개발자 사이트](https://whisper.marksdo.com/en)에 따르면 Whisper Mate는 녹음을 이중 언어 자막으로 만들고 같은 편집기에서 줄마다 음성 트랙을 생성합니다.** macOS 13.3 이상에서 로컬 전사 엔진으로 실행됩니다. 다운로드는 무료이고, 1회 구매 항목 “Lifetime Plans”는 한국 스토어에서 ₩33,000입니다.",
    quickAnswerTop: {
      ko: {
        question: "음성이 Mac에 남습니까?",
        answer: "로컬 엔진을 쓰면 개발자에 따르면 그렇습니다. 전사가 Mac에서 실행되고 자막 편집과 이중 언어 내보내기도 같은 앱에서 합니다. Deepgram이나 OpenAI 같은 클라우드 엔진·번역 서비스를 고르면 데이터가 전송됩니다.",
        bullets: [
          "macOS 13.3 이상이 필요합니다.",
          "무료 다운로드, 앱 내 구매 있음.",
          "개발자의 변경 기록에는 13.7 버전이 올라 있습니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Whisper Mate 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "Whisper Mate(이)란?",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "Whisper Mate 설치 방법",
        anchor: "setup"
      },
      {
        label: "로컬 모델 지원",
        anchor: "details"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "이런 분께 적합",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 앱과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Whisper Mate는 로컬 엔진과 선택형 클라우드를 지원하는 Mac용 전사·자막 앱입니다."
          },
          {
            type: "plain-terms",
            text: "영상을 넣거나 앱 소리를 녹음해 시간이 표시된 글을 얻고, 고쳐서 자막을 내보냅니다."
          }
        ],
        items: [
          "돋보이는 점: 사이트에 따르면 번역한 자막 줄마다 음성 트랙을 만듭니다.",
          "변경 기록은 13.7(2026년 12월), App Store는 2026년 11월 20일의 13.6을 표시합니다.",
          "SRT, VTT, CSV, JSON 등으로 내보내며 자막을 영상에 입힐 수 있습니다.",
          "엔진은 WhisperKit, whisper.cpp, Parakeet 모델 등입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Whisper Mate를 직접 테스트하지 않았습니다. 기능, 개인정보, 가격은 개발자의 사이트, 변경 기록, 방침과 App Store 페이지(2027년 1월 1일 확인)에 따른 것입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Whisper Mate 설치 전에 확인할 점",
        content: "**먼저 App Store의 가격과 개인정보 항목을 읽으십시오.**",
        items: [
          "[App Store 페이지](https://apps.apple.com/kr/app/whisper-mate/id6450404233)의 한국 스토어에는 Lifetime Plans가 ₩33,000으로 표시됩니다. [변경 기록](https://whisper.marksdo.com/en/changelog/)은 일부 기능을 Pro로 표시하므로 결제 전에 필요한 기능을 확인하십시오.",
          "macOS 앱이며 Windows나 Linux 버전은 안내되어 있지 않습니다. 공개된 소스 코드 저장소는 찾지 못했습니다.",
          "[개인정보 처리방침](https://whisper.marksdo.com/en/privacy/)은 사용자 데이터를 수집하지 않는다고 하고, App Store 표시는 분석과 앱 기능을 위한 사용 데이터와 진단(신원과 연결되지 않음)을 적고 있습니다.",
          "대안: [MacWhisper](/ko/power-local-llm/macwhisper-review), [Vibe](/ko/power-local-llm/vibe-transcribe-review), [Buzz](/ko/power-local-llm/buzz-captions-review)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Whisper Mate(이)란?",
        content: [
          "**Whisper Mate는 macOS용 전사·자막 편집기입니다.** 오디오와 영상을 일괄 전사하고, 다른 앱의 소리를 캡처하며, 마이크를 녹음하면서 글을 보여 주고, 구간과 화자 이름을 편집합니다.",
          "번역은 DeepL, Google, Apple 내장 엔진, 모델 서비스를 쓸 수 있으며 [변경 기록](https://whisper.marksdo.com/ko/changelog/)은 로컬 Ollama 프로토콜 지원을 안내합니다. 명령줄 도구와 번역 문장 음성 생성도 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Mac App Store 또는 유니버설 다운로드로 받습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "공식 웹사이트",
            "내용": "[whisper.marksdo.com](https://whisper.marksdo.com/ko/)"
          },
          {
            "항목": "Mac App Store",
            "내용": "[Whisper Mate](https://apps.apple.com/kr/app/whisper-mate/id6450404233); macOS 13.3 이상"
          },
          {
            "항목": "직접 다운로드",
            "내용": "[Universal download](https://marksdo.gumroad.com/l/whispermate)"
          },
          {
            "항목": "가격",
            "내용": "무료 다운로드; Lifetime Plans ₩33,000(한국 스토어)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[whisper.marksdo.com/en/privacy](https://whisper.marksdo.com/ko/privacy/)"
          }
        ],
        note: "변경 기록은 13.7(2026년 12월), App Store는 2026년 11월 20일의 13.6을 표시합니다. 가격은 국가에 따라 다를 수 있습니다."
      },
      requirements: {
        id: "requirements",
        title: "요구 사양",
        content: [
          "**사이트, 변경 기록, 스토어 페이지 기준:**"
        ],
        items: [
          "macOS 13.3 이상. 유니버설 다운로드도 있습니다.",
          "일부 엔진은 더 필요합니다. Parakeet 영어 실시간 자막은 Apple 실리콘과 macOS 14 이상이 필요합니다.",
          "중국어용 Cohere Transcribe 2.0은 Pro, Apple 실리콘, macOS 14, 메모리 16GB, 4.34GB 다운로드가 필요합니다.",
          "다른 앱의 소리를 녹음하려면 화면 기록 권한이 필요합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Whisper Mate 설치 방법",
        content: [
          "**단계는 사이트, 스토어 페이지, 변경 기록을 따릅니다.**"
        ],
        numberedItems: [
          "[Mac App Store](https://apps.apple.com/kr/app/whisper-mate/id6450404233)나 [유니버설 다운로드](https://marksdo.gumroad.com/l/whispermate)로 설치합니다.",
          "전사 모델과 말하는 언어를 고르고 모델 다운로드를 확인합니다.",
          "오디오·영상 파일을 가져오거나 앱 또는 마이크를 녹음합니다.",
          "다른 앱을 녹음할 때 요청되는 macOS 권한을 허용합니다.",
          "줄을 검토하고 필요하면 번역한 뒤 SRT나 자막이 입혀진 영상을 내보냅니다."
        ]
      },
      details: {
        id: "details",
        title: "로컬 모델 지원",
        content: [
          "**엔진을 고르면 소리가 어디로 가는지도 정해집니다.**"
        ],
        items: [
          "**로컬 엔진:** WhisperKit, whisper.cpp, Parakeet 모델을 쓰는 FluidAudio.",
          "**13.7 버전**은 [변경 기록](https://whisper.marksdo.com/en/changelog/)에 따르면 중국어용 Cohere Transcribe 2.0과 Parakeet 영어 실시간 자막을 추가했습니다.",
          "**다운로드:** WhisperKit 모델이 없으면 받기 전에 확인합니다.",
          "**클라우드 선택:** 변경 기록에는 Deepgram과 OpenAI Realtime API가 있고, 번역은 DeepL, Google, Apple 또는 모델 서비스를 씁니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "영상에 자막을 달고 원문, 번역, 이중 언어 SRT 내보내기.",
          "앱 소리를 받아 통화나 브라우저 영상을 실시간으로 전사하기.",
          "번역한 줄로 음성 트랙 만들기.",
          "긴 녹음을 파형에서 잘라 필요한 부분만 전사하기.",
          "명령줄로 녹음과 전사를 스크립트에서 실행하기."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**권한 없이 녹음하기.** 화면 기록을 허용하십시오. 앱이 위치를 안내합니다.",
          "**클라우드 엔진에서 기기 내 처리 기대하기.** Deepgram과 OpenAI가 소리를 받습니다.",
          "**설정 전에 CLI 쓰기.** 변경 기록은 먼저 설정에서 셸을 구성하라고 안내합니다.",
          "**두 번 결제하기.** 사이트에 따르면 App Store 라이선스는 유니버설 버전에서도 됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개발자 방침은 사용자 데이터를 수집, 저장, 전송하지 않는다고 밝힙니다.** App Store 표시는 개발자가 작성하고 Apple이 확인하지 않은 것으로, 신원과 연결되지 않는 사용 데이터와 진단을 적고 있습니다.",
          "분석이 신경 쓰이면 개발자에게 문의하십시오. 로컬 엔진과 로컬 번역을 쓰면 파일이 Mac에 남습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합",
        items: [
          "**편집 가능한 자막과 영상 합성이 필요한** 영상 제작자.",
          "**통화나 영상을 전사하며** Mac에서 로컬 엔진을 원하는 분.",
          "**명령줄로** 녹음과 전사를 다루려는 분."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 앱과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[MacWhisper](/ko/power-local-llm/macwhisper-review)",
            "플랫폼": "Mac, iPhone, iPad",
            "가격 / 라이선스": "부분 무료 / 비공개",
            "주요 차이": "Apple 기기용 검증된 Whisper·Parakeet 앱"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Win, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "세 OS의 무료 오픈소스 전사"
          },
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Win, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오프라인 전사와 자막 내보내기"
          }
        ],
        note: "가격과 라이선스는 각 앱 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Whisper Mate는 무료인가요?",
            a: "다운로드는 무료입니다. 앱에서 Lifetime Plans 구매를 제공하며 변경 기록은 일부 기능을 Pro로 표시합니다. 음성 분리는 13.7부터 무료입니다."
          },
          {
            q: "화자를 표시할 수 있나요?",
            a: "네. 화자 라벨을 지정, 수정, 다시 생성할 수 있습니다."
          },
          {
            q: "누가 만드나요?",
            a: "사이트는 Marksdo를, App Store는 개인을 개발자로 표시합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Whisper Mate는 전사, 이중 언어 자막 편집, 음성 트랙을 한 번 구매하는 앱 하나로 하려는 Mac 사용자에게 맞습니다. Pro가 필요한 기능을 확인하고, 개인정보 처리방침과 App Store 표시의 차이를 유의하며, 비공개 자료에는 로컬 엔진을 쓰십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Whisper Mate](https://whisper.marksdo.com/en) — 제품 페이지, 2027년 1월 1일 확인",
          "[Mac App Store](https://apps.apple.com/kr/app/whisper-mate/id6450404233) — 가격, 버전, 개인정보 표시, 2027년 1월 1일 확인",
          "[변경 기록](https://whisper.marksdo.com/en/changelog/) — 릴리스 노트, 2027년 1월 1일 확인",
          "[개인정보 처리방침](https://whisper.marksdo.com/en/privacy/) — 2027년 1월 1일 확인",
          "[Gumroad](https://marksdo.gumroad.com/l/whispermate) — 직접 다운로드, 2027년 1월 1일 확인"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Apple 기기용 검증된 Whisper·Parakeet 앱",
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review) — 세 OS의 무료 오픈소스 전사",
          "[Buzz 리뷰](/ko/power-local-llm/buzz-captions-review) — 오프라인 전사와 자막 내보내기",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
