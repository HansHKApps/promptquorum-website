// Whisperstream Review: dictation and meeting notes for Windows and Mac (Lanreal Technologies Inc.)
// Slug: whisperstream-review
// Companion to: superwhisper-review, handy-review, voicetypr-review, meetily-review
// Sources (all read 2026-12-25, no hands-on testing): whisperstream.io (home, about, changelog, meeting-notes, stream-1-benchmark, terms,
// privacy, privacy-website, docs), github.com/lanreal-io/whisperstream (README, commits, issues). Free: no prices to localise. No founder badge.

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
    "title": "Whisperstream: What the Free Installer Asks You For",
    "seoTitle": "Whisperstream: What the Free Installer Asks You For",
    "intro": "Whisperstream is a free dictation and meeting-notes app for Windows and Apple silicon Macs from [Lanreal Technologies Inc.](https://whisperstream.io/about), a Toronto company. You hold a shortcut, speak, and the text is typed into the window you are using. This review is based on the official site, its legal pages, its documentation and the [source repository](https://github.com/lanreal-io/whisperstream), all read on 25 December 2026; PromptQuorum has not installed or tested Whisperstream.",
    "metaDescription": "Whisperstream review: free GPL dictation for Windows and Mac with speech recognition on your computer. The official installer asks for name and email.",
    "twitterDescription": "Whisperstream is free and open source, and speech recognition runs on your computer. The official installer asks for your name and email first.",
    "audience": "Windows and Mac users who want local AI dictation or meeting notes and want to know what the free installer asks for, what runs on the computer and what can go online.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whisperstream review",
    "targetKeywords": [
      "whisperstream review",
      "whisperstream download",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream privacy",
      "free offline dictation app"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "originalSource": "https://whisperstream.io",
    "nugget": {
      "angle": "What the Free Installer Asks You For",
      "fact": "The official signed installer is provided after a request form asking for a name or company name and an email address, which Lanreal uses for an outreach email; the source code needs no form.",
      "sourceUrl": "https://whisperstream.io/privacy-website",
      "readDate": "2026-12-25"
    },
    "leadAnswerBlock": "**Whisperstream is free GPL-3.0 dictation software that turns speech into text on your own Windows PC or Apple silicon Mac, according to its maker.** **Before the official installer downloads, the website asks for a name or company name and an email address; building from source skips that form.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Whisperstream work offline?",
        "answer": "For speech recognition, yes, according to the maker: once the model is downloaded, it runs without an internet connection. The app still goes online to download models, to check for updates about once a day, and for cloud cleanup or cloud meeting notes if you turn them on.",
        "bullets": [
          "39 dictation languages are offered.",
          "Words can appear while you speak (Live Preview).",
          "Meetings records calls and labels speakers on the computer.",
          "Lockdown Mode turns cloud models off."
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
        "label": "Before You Install Whisperstream",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Whisperstream?",
        "anchor": "what-it-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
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
            "text": "Whisperstream is a free, open-source app that types what you say into other programs and can write notes from recorded meetings."
          },
          {
            "type": "plain-terms",
            "text": "Your voice is converted to text by a model stored on your computer, and sending text to a cloud service is something you have to switch on yourself."
          }
        ],
        "items": [
          "Maintenance: the newest code changes we saw are dated 20 December 2026 and the latest release commit is version 2.2.1 (15 December 2026); the public changelog stops at 2.2.",
          "Speech models: Cohere Transcribe 2, NVIDIA Parakeet and Qwen3 ASR; the README says transcription runs on the CPU.",
          "Price and license: free, no account or activation, GPL-3.0.",
          "Maker: Lanreal Technologies Inc., Toronto, Canada.",
          "Earlier versions up to 1.6.x were a paid edition; 2.0 (25 October 2026) became open source."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the Whisperstream website, legal pages, documentation and repository, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Whisperstream",
        "content": "**The download is free, but the official installer is not anonymous: decide whether to hand over an email address or build the app yourself.**",
        "items": [
          "What the home page does not lead with: the [website privacy notice](https://whisperstream.io/privacy-website) says the official installer needs a name or company name and an email address, and that Lanreal uses them to email you about your experience. You can opt out. The [Terms of Use](https://whisperstream.io/terms) also list your country, while the privacy notice says the form no longer asks for it.",
          "Default to check: the [history guide](https://whisperstream.io/docs/data/transcript-history) says saving transcripts is on for Windows and off for Mac, saved audio is on once transcripts are saved, and records are kept for 7 days unless you change it.",
          "Known limit: the README says transcription runs on the CPU. A user [has asked for GPU support](https://github.com/lanreal-io/whisperstream/issues/21) and the request was open when we read it.",
          "Be careful: the [README](https://github.com/lanreal-io/whisperstream) calls it a spare-time project with no promise of support or fixes.",
          "Alternatives: [Superwhisper](/power-local-llm/superwhisper-review), [Handy](/power-local-llm/handy-review) or [VoiceTypr](/power-local-llm/voicetypr-review).",
          "What this page adds: the installer form, the history defaults and the requirements in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not submitted the form or installed Whisperstream."
      },
      "overview": {
        "id": "what-it-is",
        "title": "What Is Whisperstream?",
        "content": [
          "**Whisperstream is a desktop app for push-to-talk dictation: it records while you hold a shortcut, transcribes on the computer and inserts the text into the focused window.** An optional AI step can remove filler words and apply spoken corrections before the text is inserted, and it is off by default.",
          "The maker ships two cleanup models of its own, Stream-1 Mini and the larger Stream-1, both run through llama.cpp. You can also point the app at Ollama, at a cloud provider with your own account, or at an OpenAI-compatible service."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The official signed installer comes from whisperstream.io after the request form; the source code on GitHub needs no form.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Download from whisperstream.io](https://whisperstream.io), installer for Windows 10 or 11 (64-bit)"
          },
          {
            "Option": "Mac",
            "How to get it": "[Download for Mac](https://whisperstream.io), disk image for Apple silicon"
          },
          {
            "Option": "Source code",
            "How to get it": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream), build it yourself; no automatic updates"
          },
          {
            "Option": "Price",
            "How to get it": "Free, no paid tier listed for the current edition"
          },
          {
            "Option": "Website",
            "How to get it": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[App privacy policy](https://whisperstream.io/privacy) and [website privacy notice](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "The GitHub repository has no release downloads; the maker points to the website for installers."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Dictation itself needs no graphics card; memory matters mainly if you switch on local cleanup.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What the sources say": "Windows 10 or 11, 64-bit (x64); works on CPU"
          },
          {
            "Item": "Mac",
            "What the sources say": "Apple silicon with macOS 14 or later; no Intel Mac support"
          },
          {
            "Item": "Meeting audio on Mac",
            "What the sources say": "Recording computer audio needs macOS 14.2 or later"
          },
          {
            "Item": "Memory for local cleanup",
            "What the sources say": "At least 4 GB recommended for the default model, 8 GB for the Customizable model"
          },
          {
            "Item": "Speech model download",
            "What the sources say": "About 750 MB for the default Cohere Transcribe 2 Nano (585 MB on Mac), up to 3.2 GB for Cohere Transcribe 2 on Windows"
          },
          {
            "Item": "Internet",
            "What the sources say": "Needed for downloads, update checks and optional cloud features"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the maker; none has been tested.**"
        ],
        "items": [
          "**Per-app styles.** The app sees which app or site is active and picks a matching cleanup style; you can write your own prompt.",
          "**Dictionary.** Names and terms can be added so cleanup spells them as you want.",
          "**Meetings.** Microphone and computer audio are recorded on separate channels, speakers are labelled, and notes can be drafted locally with Gemma or by a cloud model you approve.",
          "**Audio import.** MP3, M4A, FLAC and OGG files can be imported.",
          "**Agent Speak.** Hear replies from Claude Code and Codex and answer by voice."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [app privacy policy](https://whisperstream.io/privacy) says audio is transcribed on your device and never uploaded, and the README says there is no telemetry or analytics.** Model downloads go to public hosts such as Hugging Face, and official installers check for signed updates about once a day.",
          "Cloud cleanup and cloud meeting notes are opt-in and according to the maker send text, not audio, to the provider you configure. The meeting page warns that on Google’s free Gemini tier Google may use and review what you send."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements, not audit results. PromptQuorum has not inspected the app’s network traffic or reviewed its code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows or Apple silicon users** who want free dictation that does the speech recognition locally.",
          "**People who take notes from calls** and want the recording and speaker labels kept on their own computer.",
          "**Developers** who want to reply to a coding agent by voice."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy.** The maker reports 92.5% of 1,914 dictation cleanup tests passed for Stream-1 and 88.2% for Stream-1 Mini on [its own benchmark](https://whisperstream.io/stream-1-benchmark); we did not reproduce it.",
          "**Speed.** We found no speed figure we could check for your hardware.",
          "**Offline behaviour.** We did not run the app with the network off or watch its traffic."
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
            "App": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Platforms": "Mac, Windows, Linux, iOS, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Also on phones and Linux"
          },
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "A leaner push-to-talk tool that includes Linux"
          },
          {
            "App": "[VoiceTypr](/power-local-llm/voicetypr-review)",
            "Platforms": "Mac, Windows",
            "Price / license": "Paid one time / AGPL-3.0",
            "Key difference": "Paid license with a trial"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Focused on meeting transcripts and summaries"
          }
        ],
        "note": "Check current price and license on each app’s own page; we did not test these against Whisperstream."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages can I dictate in?",
            "a": "The site lists 39, including English, German, French, Spanish, Japanese and Korean. On a new installation Cohere Transcribe 2 Nano is the default for its 14 languages; keep each recording to one language."
          },
          {
            "q": "Do I need a license key on a second computer?",
            "a": "No. The site states there is no license key or device limit."
          },
          {
            "q": "Can the free version draft meeting notes locally?",
            "a": "Yes, but only with the Customizable (Gemma) model, which the app downloads when you choose it. The default Stream-1 Mini does not draft notes."
          },
          {
            "q": "Do I need to tell people I record a meeting?",
            "a": "Where the law requires it, yes, and that is your responsibility. This is not legal advice. The app reminds you once before the first meeting."
          },
          {
            "q": "Is there a Linux, iPhone or Android version?",
            "a": "None is listed; the sources name Windows and Apple silicon Macs only."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Whisperstream is a feature-rich free option for local AI dictation on Windows and Apple silicon Macs, with source code you can read and meeting notes included. The points to weigh are the email form in front of the official installer, the history defaults on Windows, speech recognition that the README describes as CPU-based and a maker who describes the work as a spare-time project. Accuracy and speed claims were not tested here."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Whisperstream website](https://whisperstream.io) and [changelog](https://whisperstream.io/changelog), read 25 December 2026.",
          "[Terms of Use](https://whisperstream.io/terms) and [website privacy notice](https://whisperstream.io/privacy-website), read 25 December 2026.",
          "[App privacy policy](https://whisperstream.io/privacy) and [documentation](https://whisperstream.io/docs), read 25 December 2026.",
          "[Source repository and README](https://github.com/lanreal-io/whisperstream), read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Superwhisper Review](/power-local-llm/superwhisper-review) — dictation across desktop and phones.",
          "[Handy Review](/power-local-llm/handy-review) — free offline speech-to-text.",
          "[VoiceTypr Review](/power-local-llm/voicetypr-review) — one-time paid dictation app.",
          "[Meetily Review](/power-local-llm/meetily-review) — local meeting notes.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Whisperstream: What the Free Installer Asks You For",
      "description": "Whisperstream review: free GPL dictation for Windows and Mac with speech recognition on your computer. The official installer asks for name and email.",
      "url": "https://www.promptquorum.com/power-local-llm/whisperstream-review",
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
          "name": "Whisperstream"
        },
        {
          "@type": "Thing",
          "name": "Dictation software"
        },
        {
          "@type": "Thing",
          "name": "Speech recognition"
        },
        {
          "@type": "Thing",
          "name": "Lanreal Technologies Inc."
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/whisperstream-review"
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
          "name": "Whisperstream Review",
          "item": "https://www.promptquorum.com/power-local-llm/whisperstream-review"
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
    "title": "Whisperstream: Was der Gratis-Installer von Ihnen will",
    "seoTitle": "Whisperstream: Was der Gratis-Installer von Ihnen will",
    "intro": "Whisperstream ist eine kostenlose App für Diktat und Meetingnotizen für Windows und Apple-Silicon-Macs von [Lanreal Technologies Inc.](https://whisperstream.io/about), einem Unternehmen aus Toronto. Sie halten ein Tastenkürzel, sprechen, und der Text erscheint im aktiven Fenster. Diese Übersicht stützt sich auf die offizielle Website, die Rechtstexte, die Dokumentation und das [Quellcode-Repository](https://github.com/lanreal-io/whisperstream), alle gelesen am 25. Dezember 2026; PromptQuorum hat Whisperstream weder installiert noch getestet.",
    "metaDescription": "Whisperstream-Test der Quellen: kostenloses GPL-Diktat für Windows und Mac mit Spracherkennung auf dem Rechner. Der Installer verlangt Name und E-Mail.",
    "twitterDescription": "Whisperstream ist kostenlos und Open Source, die Spracherkennung läuft auf Ihrem Rechner. Vor dem offiziellen Installer werden Name und E-Mail abgefragt.",
    "audience": "Windows- und Mac-Nutzer, die lokale KI zum Diktieren oder für Meetingnotizen suchen und wissen möchten, was der Gratis-Installer abfragt, was auf dem Rechner läuft und was online gehen kann.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whisperstream Test",
    "targetKeywords": [
      "whisperstream test",
      "whisperstream download",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream datenschutz",
      "kostenlose offline diktier app"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Whisperstream ist eine kostenlose Diktiersoftware unter GPL-3.0, die Sprache laut Hersteller auf Ihrem Windows-PC oder Apple-Silicon-Mac in Text umwandelt.** **Vor dem Download des offiziellen Installers fragt die Website nach einem Namen oder Firmennamen und einer E-Mail-Adresse; wer aus dem Quellcode baut, umgeht das Formular.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Whisperstream offline?",
        "answer": "Für die Spracherkennung laut Hersteller ja: Ist das Modell heruntergeladen, läuft sie ohne Internetverbindung. Die App geht trotzdem online, um Modelle zu laden, etwa einmal täglich nach Updates zu suchen und für Cloud-Nachbearbeitung oder Cloud-Meetingnotizen, falls Sie diese einschalten.",
        "bullets": [
          "39 Diktiersprachen stehen zur Wahl.",
          "Wörter können schon beim Sprechen erscheinen (Live Preview).",
          "Meetings nimmt Gespräche auf und kennzeichnet Sprecher auf dem Rechner.",
          "Der Lockdown Mode schaltet Cloud-Modelle ab."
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
        "label": "Vor der Installation von Whisperstream",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Whisperstream?",
        "anchor": "what-it-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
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
            "text": "Whisperstream ist eine kostenlose Open-Source-App, die Gesprochenes in andere Programme tippt und aus aufgenommenen Meetings Notizen erstellen kann."
          },
          {
            "type": "plain-terms",
            "text": "Ihre Stimme wird von einem Modell auf Ihrem Rechner in Text umgewandelt; das Senden von Text an einen Cloud-Dienst müssen Sie selbst einschalten."
          }
        ],
        "items": [
          "Pflege: Die neuesten Codeänderungen, die wir gesehen haben, sind vom 20. Dezember 2026, der letzte Release-Commit ist Version 2.2.1 (15. Dezember 2026); das öffentliche Änderungsprotokoll endet bei 2.2.",
          "Sprachmodelle: Cohere Transcribe 2, NVIDIA Parakeet und Qwen3 ASR; laut README läuft die Transkription auf der CPU.",
          "Preis und Lizenz: kostenlos, ohne Konto oder Aktivierung, GPL-3.0.",
          "Hersteller: Lanreal Technologies Inc., Toronto, Kanada.",
          "Frühere Versionen bis 1.6.x waren kostenpflichtig; Version 2.0 (25. Oktober 2026) wurde Open Source."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Übersicht stützt sich auf Website, Rechtstexte, Dokumentation und Repository von Whisperstream, gelesen am 25. Dezember 2026. PromptQuorum hat die App nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Whisperstream",
        "content": "**Der Download ist kostenlos, der offizielle Installer aber nicht anonym: Entscheiden Sie, ob Sie eine E-Mail-Adresse angeben oder die App selbst bauen.**",
        "items": [
          "Was die Startseite nicht in den Vordergrund stellt: Laut [Datenschutzhinweis der Website](https://whisperstream.io/privacy-website) braucht der offizielle Installer einen Namen oder Firmennamen und eine E-Mail-Adresse, und Lanreal nutzt sie, um Sie per E-Mail nach Ihren Erfahrungen zu fragen. Widerspruch ist möglich. Die [Nutzungsbedingungen](https://whisperstream.io/terms) nennen zusätzlich Ihr Land, während der Datenschutzhinweis sagt, das Formular frage es nicht mehr ab.",
          "Voreinstellung prüfen: Laut [Anleitung zum Verlauf](https://whisperstream.io/docs/data/transcript-history) ist das Speichern von Transkripten unter Windows an und auf dem Mac aus, Audio wird mitgespeichert, sobald Transkripte gespeichert werden, und Einträge bleiben 7 Tage, sofern Sie nichts ändern.",
          "Bekannte Grenze: Laut README läuft die Transkription auf der CPU. Ein Nutzer [hat um GPU-Unterstützung gebeten](https://github.com/lanreal-io/whisperstream/issues/21); die Anfrage war beim Lesen offen.",
          "Vorsicht: Die [README](https://github.com/lanreal-io/whisperstream) bezeichnet das Projekt als Freizeitprojekt ohne Zusage von Support oder Fehlerbehebungen.",
          "Alternativen: [Superwhisper](/de/power-local-llm/superwhisper-review), [Handy](/de/power-local-llm/handy-review) oder [VoiceTypr](/de/power-local-llm/voicetypr-review).",
          "Was diese Seite ergänzt: das Installer-Formular, die Verlaufs-Voreinstellungen und die Anforderungen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat das Formular nicht abgeschickt und Whisperstream nicht installiert."
      },
      "overview": {
        "id": "what-it-is",
        "title": "Was ist Whisperstream?",
        "content": [
          "**Whisperstream ist eine Desktop-App für Diktat per Tastendruck: Sie nimmt auf, solange Sie das Kürzel halten, transkribiert auf dem Rechner und fügt den Text ins aktive Fenster ein.** Ein optionaler KI-Schritt kann vor dem Einfügen Füllwörter entfernen und gesprochene Korrekturen umsetzen; er ist standardmäßig aus.",
          "Der Hersteller liefert zwei eigene Bereinigungsmodelle, Stream-1 Mini und das größere Stream-1, beide über llama.cpp ausgeführt. Sie können die App auch mit Ollama, mit einem Cloud-Anbieter über Ihr eigenes Konto oder mit einem OpenAI-kompatiblen Dienst verbinden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Der offizielle signierte Installer kommt nach dem Anfrageformular von whisperstream.io; der Quellcode auf GitHub braucht kein Formular.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Bezug": "[Download von whisperstream.io](https://whisperstream.io), Installer für Windows 10 oder 11 (64 Bit)"
          },
          {
            "Option": "Mac",
            "Bezug": "[Download für den Mac](https://whisperstream.io), Disk-Image für Apple Silicon"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream), selbst bauen; keine automatischen Updates"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos, für die aktuelle Ausgabe ist kein Bezahltarif gelistet"
          },
          {
            "Option": "Website",
            "Bezug": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[Datenschutz der App](https://whisperstream.io/privacy) und [Datenschutzhinweis der Website](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "Im GitHub-Repository gibt es keine Release-Downloads; für Installer verweist der Hersteller auf die Website."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Für das Diktieren ist keine Grafikkarte nötig; Arbeitsspeicher zählt vor allem, wenn Sie die lokale Bereinigung einschalten.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Angaben der Quellen": "Windows 10 oder 11, 64 Bit (x64); läuft auf der CPU"
          },
          {
            "Punkt": "Mac",
            "Angaben der Quellen": "Apple Silicon mit macOS 14 oder neuer; keine Intel-Macs"
          },
          {
            "Punkt": "Meeting-Audio auf dem Mac",
            "Angaben der Quellen": "Die Aufnahme des Computertons braucht macOS 14.2 oder neuer"
          },
          {
            "Punkt": "Speicher für lokale Bereinigung",
            "Angaben der Quellen": "Mindestens 4 GB empfohlen für das Standardmodell, 8 GB für das Customizable-Modell"
          },
          {
            "Punkt": "Download des Sprachmodells",
            "Angaben der Quellen": "Etwa 750 MB für das Standardmodell Cohere Transcribe 2 Nano (585 MB auf dem Mac), bis 3,2 GB für Cohere Transcribe 2 unter Windows"
          },
          {
            "Punkt": "Internet",
            "Angaben der Quellen": "Nötig für Downloads, Update-Prüfungen und optionale Cloud-Funktionen"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle folgenden Punkte stammen vom Hersteller; keiner wurde getestet.**"
        ],
        "items": [
          "**Stile je App.** Die App erkennt das aktive Programm oder die Website und wählt einen passenden Bereinigungsstil; eigene Prompts sind möglich.",
          "**Wörterbuch.** Namen und Begriffe lassen sich ergänzen, damit sie richtig geschrieben werden.",
          "**Meetings.** Mikrofon und Computerton werden auf getrennten Kanälen aufgenommen, Sprecher werden gekennzeichnet, Notizen kann Gemma lokal oder ein von Ihnen freigegebenes Cloud-Modell entwerfen.",
          "**Audio-Import.** MP3-, M4A-, FLAC- und OGG-Dateien lassen sich importieren.",
          "**Agent Speak.** Antworten von Claude Code und Codex anhören und per Stimme beantworten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung der App](https://whisperstream.io/privacy) wird Audio auf dem Gerät transkribiert und nie hochgeladen, und laut README gibt es weder Telemetrie noch Analyse.** Modelle werden von öffentlichen Hosts wie Hugging Face geladen, und offizielle Installer suchen etwa einmal täglich nach signierten Updates.",
          "Cloud-Bereinigung und Cloud-Meetingnotizen müssen Sie aktivieren; gesendet wird laut Hersteller Text, kein Audio, an den von Ihnen eingerichteten Anbieter. Die Meeting-Seite weist darauf hin, dass Google im kostenlosen Gemini-Tarif Gesendetes nutzen und prüfen darf."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr untersucht noch den Code geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Nutzer von Windows oder Apple Silicon**, die kostenloses Diktieren mit lokaler Spracherkennung suchen.",
          "**Wer Gespräche protokolliert** und Aufnahme und Sprecherlabels auf dem eigenen Rechner behalten will.",
          "**Entwickler**, die einem Coding-Agenten per Stimme antworten möchten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Genauigkeit.** Der Hersteller meldet in [seinem eigenen Benchmark](https://whisperstream.io/stream-1-benchmark) 92,5 % von 1.914 Bereinigungstests als bestanden für Stream-1 und 88,2 % für Stream-1 Mini; wir haben das nicht nachgestellt.",
          "**Tempo.** Eine für Ihre Hardware überprüfbare Geschwindigkeitsangabe haben wir nicht gefunden.",
          "**Offline-Verhalten.** Wir haben die App nicht ohne Netzwerk ausgeführt und ihren Datenverkehr nicht beobachtet."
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
            "App": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Plattformen": "Mac, Windows, Linux, iOS, Android",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wichtigster Unterschied": "Auch auf Smartphones und unter Linux"
          },
          {
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Schlankes Diktierwerkzeug, auch für Linux"
          },
          {
            "App": "[VoiceTypr](/de/power-local-llm/voicetypr-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Einmalzahlung / AGPL-3.0",
            "Wichtigster Unterschied": "Kostenpflichtige Lizenz mit Testphase"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Auf Meeting-Transkripte und Zusammenfassungen ausgerichtet"
          }
        ],
        "note": "Prüfen Sie Preis und Lizenz auf der Seite der jeweiligen App; keine wurde gegen Whisperstream getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "In welchen Sprachen kann ich diktieren?",
            "a": "Die Website nennt 39, darunter Deutsch, Englisch, Französisch, Spanisch, Japanisch und Koreanisch. Bei Neuinstallationen ist Cohere Transcribe 2 Nano für seine 14 Sprachen voreingestellt; bleiben Sie pro Aufnahme bei einer Sprache."
          },
          {
            "q": "Brauche ich für einen zweiten Rechner einen Lizenzschlüssel?",
            "a": "Nein. Laut Website gibt es keinen Lizenzschlüssel und kein Gerätelimit."
          },
          {
            "q": "Kann die kostenlose Version Meetingnotizen lokal entwerfen?",
            "a": "Ja, aber nur mit dem Customizable-Modell (Gemma), das die App bei Auswahl lädt. Das Standardmodell Stream-1 Mini erstellt keine Notizen."
          },
          {
            "q": "Muss ich sagen, dass ich ein Meeting aufnehme?",
            "a": "Wo das Gesetz es verlangt, ja, und das liegt in Ihrer Verantwortung. Das ist keine Rechtsberatung. Die App erinnert Sie einmal vor dem ersten Meeting."
          },
          {
            "q": "Gibt es eine Version für Linux, iPhone oder Android?",
            "a": "Keine ist gelistet; die Quellen nennen nur Windows und Apple-Silicon-Macs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Whisperstream ist eine funktionsreiche kostenlose Option für lokale KI beim Diktieren unter Windows und auf Apple-Silicon-Macs, mit einsehbarem Quellcode und Meetingnotizen. Abzuwägen sind das E-Mail-Formular vor dem offiziellen Installer, die Verlaufs-Voreinstellungen unter Windows, eine laut README CPU-basierte Spracherkennung und ein Hersteller, der die Arbeit als Freizeitprojekt beschreibt. Genauigkeit und Tempo wurden hier nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Whisperstream-Website](https://whisperstream.io) und [Änderungsprotokoll](https://whisperstream.io/changelog), gelesen am 25. Dezember 2026.",
          "[Nutzungsbedingungen](https://whisperstream.io/terms) und [Datenschutzhinweis der Website](https://whisperstream.io/privacy-website), gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung der App](https://whisperstream.io/privacy) und [Dokumentation](https://whisperstream.io/docs), gelesen am 25. Dezember 2026.",
          "[Quellcode-Repository und README](https://github.com/lanreal-io/whisperstream), gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Superwhisper im Überblick](/de/power-local-llm/superwhisper-review) — Diktat auf Desktop und Smartphone.",
          "[Handy im Überblick](/de/power-local-llm/handy-review) — kostenlose Offline-Spracherkennung.",
          "[VoiceTypr im Überblick](/de/power-local-llm/voicetypr-review) — Diktier-App mit Einmalzahlung.",
          "[Meetily im Überblick](/de/power-local-llm/meetily-review) — lokale Meetingnotizen.",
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
    "title": "Whisperstream: lo que te pide el instalador gratuito",
    "seoTitle": "Whisperstream: lo que te pide el instalador gratuito",
    "intro": "Whisperstream es una app gratuita de dictado y notas de reunión para Windows y Mac con Apple silicon, de [Lanreal Technologies Inc.](https://whisperstream.io/about), una empresa de Toronto. Mantienes un atajo, hablas y el texto se escribe en la ventana que usas. Esta reseña se basa en el sitio oficial, sus textos legales, su documentación y el [repositorio de código](https://github.com/lanreal-io/whisperstream), consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Whisperstream.",
    "metaDescription": "Reseña de Whisperstream: dictado GPL gratuito para Windows y Mac con reconocimiento de voz en tu equipo. El instalador oficial pide nombre y correo.",
    "twitterDescription": "Whisperstream es gratis y de código abierto, y reconoce la voz en tu equipo. El instalador oficial pide antes tu nombre y tu correo.",
    "audience": "Usuarios de Windows y Mac que buscan IA local para dictar o tomar notas de reuniones y quieren saber qué pide el instalador gratuito, qué se ejecuta en el equipo y qué puede salir a internet.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Whisperstream",
    "targetKeywords": [
      "whisperstream reseña",
      "descargar whisperstream",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream privacidad",
      "app de dictado sin conexión gratis"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Whisperstream es un programa de dictado gratuito con licencia GPL-3.0 que convierte la voz en texto en tu PC con Windows o tu Mac con Apple silicon, según su creador.** **Antes de descargar el instalador oficial, la web pide un nombre o el de tu empresa y una dirección de correo; si compilas desde el código, no hay formulario.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Whisperstream sin conexión?",
        "answer": "Para el reconocimiento de voz, sí, según el creador: una vez descargado el modelo, funciona sin internet. La app sigue conectándose para descargar modelos, buscar actualizaciones una vez al día aproximadamente y para la limpieza o las notas en la nube si las activas.",
        "bullets": [
          "Ofrece 39 idiomas de dictado.",
          "Las palabras pueden aparecer mientras hablas (Live Preview).",
          "Meetings graba llamadas y etiqueta a los hablantes en el equipo.",
          "El modo Lockdown desactiva los modelos en la nube."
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
        "label": "Antes de instalar Whisperstream",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Whisperstream?",
        "anchor": "what-it-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
            "text": "Whisperstream es una app gratuita y de código abierto que escribe lo que dices en otros programas y puede redactar notas de reuniones grabadas."
          },
          {
            "type": "plain-terms",
            "text": "Un modelo guardado en tu equipo convierte tu voz en texto, y enviar texto a un servicio en la nube es algo que tienes que activar tú."
          }
        ],
        "items": [
          "Mantenimiento: los cambios de código más recientes que vimos son del 20 de diciembre de 2026 y el último commit de versión es la 2.2.1 (15 de diciembre de 2026); el registro público de cambios llega a la 2.2.",
          "Modelos de voz: Cohere Transcribe 2, NVIDIA Parakeet y Qwen3 ASR; según el README, la transcripción se ejecuta en la CPU.",
          "Precio y licencia: gratis, sin cuenta ni activación, GPL-3.0.",
          "Creador: Lanreal Technologies Inc., Toronto, Canadá.",
          "Las versiones hasta la 1.6.x eran de pago; la 2.0 (25 de octubre de 2026) pasó a ser de código abierto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en la web, los textos legales, la documentación y el repositorio de Whisperstream, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido la app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Whisperstream",
        "content": "**La descarga es gratis, pero el instalador oficial no es anónimo: decide si das un correo o compilas la app tú mismo.**",
        "items": [
          "Lo que la portada no destaca: según el [aviso de privacidad de la web](https://whisperstream.io/privacy-website), el instalador oficial requiere un nombre o nombre de empresa y un correo, y Lanreal los usa para escribirte sobre tu experiencia. Puedes oponerte. Los [términos de uso](https://whisperstream.io/terms) también mencionan tu país, mientras que el aviso de privacidad dice que el formulario ya no lo pide.",
          "Ajuste que conviene revisar: según la [guía del historial](https://whisperstream.io/docs/data/transcript-history), guardar transcripciones está activado en Windows y desactivado en Mac, el audio se guarda cuando se guardan las transcripciones y los registros se conservan 7 días si no lo cambias.",
          "Límite conocido: según el README, la transcripción se ejecuta en la CPU. Un usuario [ha pedido compatibilidad con GPU](https://github.com/lanreal-io/whisperstream/issues/21) y la petición seguía abierta al consultarla.",
          "Precaución: el [README](https://github.com/lanreal-io/whisperstream) lo describe como un proyecto de tiempo libre sin garantía de soporte ni de correcciones.",
          "Alternativas: [Superwhisper](/es/power-local-llm/superwhisper-review), [Handy](/es/power-local-llm/handy-review) o [VoiceTypr](/es/power-local-llm/voicetypr-review).",
          "Qué aporta esta página: el formulario del instalador, los ajustes de historial y los requisitos en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha enviado el formulario ni instalado Whisperstream."
      },
      "overview": {
        "id": "what-it-is",
        "title": "¿Qué es Whisperstream?",
        "content": [
          "**Whisperstream es una app de escritorio para dictar pulsando un atajo: graba mientras lo mantienes, transcribe en el equipo e inserta el texto en la ventana activa.** Un paso opcional con IA puede quitar muletillas y aplicar correcciones habladas antes de insertar el texto; está desactivado de forma predeterminada.",
          "El creador incluye dos modelos propios de limpieza, Stream-1 Mini y el más grande Stream-1, que se ejecutan con llama.cpp. También puedes conectar la app a Ollama, a un proveedor en la nube con tu propia cuenta o a un servicio compatible con OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El instalador oficial firmado se obtiene en whisperstream.io tras el formulario de solicitud; el código de GitHub no requiere formulario.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Descargar desde whisperstream.io](https://whisperstream.io), instalador para Windows 10 u 11 (64 bits)"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "[Descargar para Mac](https://whisperstream.io), imagen de disco para Apple silicon"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream), compilar tú mismo; sin actualizaciones automáticas"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis, no hay plan de pago para la edición actual"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Privacidad de la app](https://whisperstream.io/privacy) y [aviso de privacidad de la web](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "El repositorio de GitHub no tiene descargas de versiones; el creador remite a la web para los instaladores."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Para dictar no hace falta tarjeta gráfica; la memoria importa sobre todo si activas la limpieza local.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Lo que dicen las fuentes": "Windows 10 u 11 de 64 bits (x64); funciona en CPU"
          },
          {
            "Elemento": "Mac",
            "Lo que dicen las fuentes": "Apple silicon con macOS 14 o posterior; sin soporte para Mac con Intel"
          },
          {
            "Elemento": "Audio de reuniones en Mac",
            "Lo que dicen las fuentes": "Grabar el audio del equipo requiere macOS 14.2 o posterior"
          },
          {
            "Elemento": "Memoria para limpieza local",
            "Lo que dicen las fuentes": "Al menos 4 GB recomendados para el modelo predeterminado y 8 GB para el modelo Customizable"
          },
          {
            "Elemento": "Descarga del modelo de voz",
            "Lo que dicen las fuentes": "Unos 750 MB para Cohere Transcribe 2 Nano, el predeterminado (585 MB en Mac), y hasta 3,2 GB para Cohere Transcribe 2 en Windows"
          },
          {
            "Elemento": "Internet",
            "Lo que dicen las fuentes": "Necesario para descargas, comprobación de actualizaciones y funciones opcionales en la nube"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo siguiente procede del creador; no se ha probado nada.**"
        ],
        "items": [
          "**Estilos por app.** La app detecta el programa o sitio activo y elige un estilo de limpieza; puedes escribir tu propio prompt.",
          "**Diccionario.** Puedes añadir nombres y términos para que se escriban bien.",
          "**Meetings.** El micrófono y el audio del equipo se graban en canales separados, se etiqueta a los hablantes y las notas pueden redactarse en local con Gemma o con un modelo en la nube que apruebes.",
          "**Importación de audio.** Admite archivos MP3, M4A, FLAC y OGG.",
          "**Agent Speak.** Escucha las respuestas de Claude Code y Codex y contesta con la voz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [política de privacidad de la app](https://whisperstream.io/privacy) indica que el audio se transcribe en tu dispositivo y nunca se sube, y el README dice que no hay telemetría ni analítica.** Los modelos se descargan de servidores públicos como Hugging Face, y los instaladores oficiales buscan actualizaciones firmadas una vez al día aproximadamente.",
          "La limpieza y las notas en la nube se activan voluntariamente y, según el creador, envían texto, no audio, al proveedor que configures. La página de reuniones advierte que en el plan gratuito de Gemini Google puede usar y revisar lo que envíes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha analizado el tráfico de red ni revisado el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Windows o Apple silicon** que quieren dictado gratuito con reconocimiento en local.",
          "**Quienes toman notas de llamadas** y quieren la grabación y las etiquetas de hablante en su propio equipo.",
          "**Desarrolladores** que quieren responder a un agente de programación con la voz."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión.** El creador informa en [su propio benchmark](https://whisperstream.io/stream-1-benchmark) de un 92,5 % de 1.914 pruebas de limpieza superadas con Stream-1 y un 88,2 % con Stream-1 Mini; no lo hemos reproducido.",
          "**Velocidad.** No encontramos ninguna cifra que pudiéramos comprobar en tu hardware.",
          "**Comportamiento sin conexión.** No ejecutamos la app sin red ni observamos su tráfico."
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
            "App": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iOS, Android",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "También en móviles y Linux"
          },
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Herramienta ligera de dictado que incluye Linux"
          },
          {
            "App": "[VoiceTypr](/es/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Pago único / AGPL-3.0",
            "Diferencia clave": "Licencia de pago con prueba"
          },
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Centrada en transcripciones y resúmenes de reuniones"
          }
        ],
        "note": "Comprueba precio y licencia en la página de cada app; no las hemos comparado en pruebas con Whisperstream."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿En qué idiomas puedo dictar?",
            "a": "La web indica 39, entre ellos español, inglés, francés, alemán, japonés y coreano. En una instalación nueva, Cohere Transcribe 2 Nano es el predeterminado para sus 14 idiomas; usa un solo idioma por grabación."
          },
          {
            "q": "¿Necesito una clave de licencia en un segundo equipo?",
            "a": "No. La web afirma que no hay clave ni límite de dispositivos."
          },
          {
            "q": "¿Puede la versión gratuita redactar notas de reuniones en local?",
            "a": "Sí, pero solo con el modelo Customizable (Gemma), que la app descarga al elegirlo. El modelo predeterminado Stream-1 Mini no redacta notas."
          },
          {
            "q": "¿Debo avisar de que grabo una reunión?",
            "a": "Donde la ley lo exija, sí, y es responsabilidad tuya. Esto no es asesoramiento legal. La app te lo recuerda una vez antes de la primera reunión."
          },
          {
            "q": "¿Hay versión para Linux, iPhone o Android?",
            "a": "No figura ninguna; las fuentes solo mencionan Windows y Mac con Apple silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Whisperstream es una opción gratuita y completa de IA local para dictar en Windows y en Mac con Apple silicon, con código que puedes leer y notas de reuniones. Conviene sopesar el formulario de correo previo al instalador oficial, los ajustes de historial en Windows, un reconocimiento de voz que el README sitúa en la CPU y un creador que lo describe como un proyecto de tiempo libre. Aquí no se probaron precisión ni velocidad."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Whisperstream](https://whisperstream.io) y [registro de cambios](https://whisperstream.io/changelog), consultados el 25 de diciembre de 2026.",
          "[Términos de uso](https://whisperstream.io/terms) y [aviso de privacidad de la web](https://whisperstream.io/privacy-website), consultados el 25 de diciembre de 2026.",
          "[Política de privacidad de la app](https://whisperstream.io/privacy) y [documentación](https://whisperstream.io/docs), consultadas el 25 de diciembre de 2026.",
          "[Repositorio y README](https://github.com/lanreal-io/whisperstream), consultados el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Superwhisper](/es/power-local-llm/superwhisper-review) — dictado en escritorio y móvil.",
          "[Reseña de Handy](/es/power-local-llm/handy-review) — voz a texto gratis sin conexión.",
          "[Reseña de VoiceTypr](/es/power-local-llm/voicetypr-review) — app de dictado de pago único.",
          "[Reseña de Meetily](/es/power-local-llm/meetily-review) — notas de reuniones en local.",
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
    "title": "Whisperstream : ce que demande le programme gratuit",
    "seoTitle": "Whisperstream : ce que demande le programme gratuit",
    "intro": "Whisperstream est une application gratuite de dictée et de notes de réunion pour Windows et les Mac Apple silicon, éditée par [Lanreal Technologies Inc.](https://whisperstream.io/about), une société de Toronto. Vous maintenez un raccourci, vous parlez, et le texte s’écrit dans la fenêtre active. Cette présentation s’appuie sur le site officiel, ses textes juridiques, sa documentation et le [dépôt du code](https://github.com/lanreal-io/whisperstream), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Whisperstream.",
    "metaDescription": "Avis sur Whisperstream : dictée GPL gratuite pour Windows et Mac, reconnaissance vocale sur votre ordinateur. L’installateur demande nom et e-mail.",
    "twitterDescription": "Whisperstream est gratuit et open source, la reconnaissance vocale tourne sur votre ordinateur. L’installateur officiel demande d’abord nom et e-mail.",
    "audience": "Les utilisateurs de Windows et de Mac qui cherchent une IA locale pour dicter ou prendre des notes de réunion et veulent savoir ce que demande l’installateur, ce qui tourne sur l’ordinateur et ce qui peut partir en ligne.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Whisperstream",
    "targetKeywords": [
      "whisperstream avis",
      "télécharger whisperstream",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream confidentialité",
      "application de dictée hors ligne gratuite"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Whisperstream est un logiciel de dictée gratuit sous GPL-3.0 qui transforme la parole en texte sur votre PC Windows ou votre Mac Apple silicon, selon son éditeur.** **Avant le téléchargement de l’installateur officiel, le site demande un nom ou une raison sociale et une adresse e-mail ; la compilation depuis le code évite ce formulaire.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Whisperstream fonctionne-t-il hors ligne ?",
        "answer": "Pour la reconnaissance vocale, oui selon l’éditeur : une fois le modèle téléchargé, elle fonctionne sans internet. L’application se connecte toutefois pour télécharger des modèles, chercher des mises à jour environ une fois par jour, et pour le nettoyage ou les notes dans le cloud si vous les activez.",
        "bullets": [
          "39 langues de dictée sont proposées.",
          "Les mots peuvent s’afficher pendant que vous parlez (Live Preview).",
          "Meetings enregistre les appels et identifie les intervenants sur l’ordinateur.",
          "Le mode Lockdown désactive les modèles cloud."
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
        "label": "Avant d’installer Whisperstream",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Whisperstream ?",
        "anchor": "what-it-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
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
            "text": "Whisperstream est une application gratuite et open source qui saisit vos paroles dans d’autres logiciels et peut rédiger des notes à partir de réunions enregistrées."
          },
          {
            "type": "plain-terms",
            "text": "Un modèle stocké sur votre ordinateur transforme votre voix en texte, et l’envoi de texte vers un service cloud doit être activé par vous."
          }
        ],
        "items": [
          "Entretien : les modifications de code les plus récentes que nous avons vues datent du 20 décembre 2026 et le dernier commit de version est la 2.2.1 (15 décembre 2026) ; le journal public des versions s’arrête à la 2.2.",
          "Modèles vocaux : Cohere Transcribe 2, NVIDIA Parakeet et Qwen3 ASR ; selon le README, la transcription s’exécute sur le processeur.",
          "Prix et licence : gratuit, sans compte ni activation, GPL-3.0.",
          "Éditeur : Lanreal Technologies Inc., Toronto, Canada.",
          "Les versions jusqu’à la 1.6.x étaient payantes ; la 2.0 (25 octobre 2026) est devenue open source."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur le site, les textes juridiques, la documentation et le dépôt de Whisperstream, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni lancé, ni mesuré l’application."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Whisperstream",
        "content": "**Le téléchargement est gratuit, mais l’installateur officiel n’est pas anonyme : décidez si vous donnez une adresse e-mail ou si vous compilez vous-même.**",
        "items": [
          "Ce que la page d’accueil ne met pas en avant : selon la [notice de confidentialité du site](https://whisperstream.io/privacy-website), l’installateur officiel exige un nom ou une raison sociale et une adresse e-mail, que Lanreal utilise pour vous écrire au sujet de votre expérience. Vous pouvez vous y opposer. Les [conditions d’utilisation](https://whisperstream.io/terms) mentionnent aussi votre pays, alors que la notice indique que le formulaire ne le demande plus.",
          "Réglage à vérifier : selon le [guide de l’historique](https://whisperstream.io/docs/data/transcript-history), l’enregistrement des transcriptions est activé sous Windows et désactivé sur Mac, l’audio est conservé dès que les transcriptions le sont, et les entrées sont gardées 7 jours sauf changement.",
          "Limite connue : selon le README, la transcription s’exécute sur le processeur. Un utilisateur [a demandé la prise en charge du GPU](https://github.com/lanreal-io/whisperstream/issues/21) et la demande était ouverte lors de la lecture.",
          "Prudence : le [README](https://github.com/lanreal-io/whisperstream) le présente comme un projet mené sur le temps libre, sans promesse de support ni de correctifs.",
          "Alternatives : [Superwhisper](/fr/power-local-llm/superwhisper-review), [Handy](/fr/power-local-llm/handy-review) ou [VoiceTypr](/fr/power-local-llm/voicetypr-review).",
          "Ce que cette page apporte : le formulaire de l’installateur, les réglages d’historique et la configuration requise au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a pas envoyé le formulaire ni installé Whisperstream."
      },
      "overview": {
        "id": "what-it-is",
        "title": "Qu’est-ce que Whisperstream ?",
        "content": [
          "**Whisperstream est une application de bureau de dictée par raccourci : elle enregistre tant que vous le maintenez, transcrit sur l’ordinateur et insère le texte dans la fenêtre active.** Une étape facultative avec IA peut retirer les hésitations et appliquer les corrections dites à voix haute avant l’insertion ; elle est désactivée par défaut.",
          "L’éditeur fournit ses deux modèles de nettoyage, Stream-1 Mini et le plus grand Stream-1, exécutés avec llama.cpp. Vous pouvez aussi relier l’application à Ollama, à un fournisseur cloud avec votre propre compte ou à un service compatible OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’installateur officiel signé s’obtient sur whisperstream.io après le formulaire ; le code sur GitHub ne demande aucun formulaire.**"
        ],
        "columns": [
          "Option",
          "Où l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Où l’obtenir": "[Télécharger sur whisperstream.io](https://whisperstream.io), installateur pour Windows 10 ou 11 (64 bits)"
          },
          {
            "Option": "Mac",
            "Où l’obtenir": "[Télécharger pour Mac](https://whisperstream.io), image disque pour Apple silicon"
          },
          {
            "Option": "Code source",
            "Où l’obtenir": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream), à compiler soi-même ; pas de mises à jour automatiques"
          },
          {
            "Option": "Prix",
            "Où l’obtenir": "Gratuit, aucune offre payante pour l’édition actuelle"
          },
          {
            "Option": "Site web",
            "Où l’obtenir": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "Option": "Politique de confidentialité",
            "Où l’obtenir": "[Confidentialité de l’application](https://whisperstream.io/privacy) et [notice du site](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "Le dépôt GitHub ne propose aucun fichier de version à télécharger ; l’éditeur renvoie au site pour les installateurs."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**La dictée ne demande pas de carte graphique ; la mémoire compte surtout si vous activez le nettoyage local.**"
        ],
        "columns": [
          "Élément",
          "Ce qu’indiquent les sources"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Ce qu’indiquent les sources": "Windows 10 ou 11 64 bits (x64) ; fonctionne sur le processeur"
          },
          {
            "Élément": "Mac",
            "Ce qu’indiquent les sources": "Apple silicon avec macOS 14 ou ultérieur ; pas de Mac Intel"
          },
          {
            "Élément": "Audio de réunion sur Mac",
            "Ce qu’indiquent les sources": "L’enregistrement du son de l’ordinateur exige macOS 14.2 ou ultérieur"
          },
          {
            "Élément": "Mémoire pour le nettoyage local",
            "Ce qu’indiquent les sources": "Au moins 4 Go conseillés pour le modèle par défaut, 8 Go pour le modèle Customizable"
          },
          {
            "Élément": "Téléchargement du modèle vocal",
            "Ce qu’indiquent les sources": "Environ 750 Mo pour Cohere Transcribe 2 Nano, le modèle par défaut (585 Mo sur Mac), et jusqu’à 3,2 Go pour Cohere Transcribe 2 sous Windows"
          },
          {
            "Élément": "Internet",
            "Ce qu’indiquent les sources": "Nécessaire pour les téléchargements, les mises à jour et les fonctions cloud facultatives"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tous les éléments ci-dessous viennent de l’éditeur ; aucun n’a été testé.**"
        ],
        "items": [
          "**Styles par application.** L’application repère le logiciel ou le site actif et choisit un style de nettoyage ; vous pouvez écrire votre propre prompt.",
          "**Dictionnaire.** Ajoutez des noms et des termes pour qu’ils soient bien orthographiés.",
          "**Meetings.** Micro et son de l’ordinateur sont enregistrés sur des pistes séparées, les intervenants sont identifiés et les notes peuvent être rédigées en local avec Gemma ou par un modèle cloud que vous autorisez.",
          "**Import audio.** Les fichiers MP3, M4A, FLAC et OGG sont acceptés.",
          "**Agent Speak.** Écoutez les réponses de Claude Code et Codex et répondez à la voix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [politique de confidentialité de l’application](https://whisperstream.io/privacy) indique que l’audio est transcrit sur votre appareil et jamais envoyé, et le README précise qu’il n’y a ni télémétrie ni analyse d’audience.** Les modèles sont téléchargés depuis des hébergeurs publics comme Hugging Face, et les installateurs officiels cherchent des mises à jour signées environ une fois par jour.",
          "Le nettoyage et les notes dans le cloud sont à activer et envoient, selon l’éditeur, du texte et non l’audio, au fournisseur que vous configurez. La page des réunions avertit qu’avec l’offre gratuite de Gemini, Google peut utiliser et relire ce que vous envoyez."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a ni observé le trafic réseau ni examiné le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Utilisateurs de Windows ou d’Apple silicon** qui veulent une dictée gratuite avec reconnaissance en local.",
          "**Personnes qui prennent des notes d’appels** et veulent garder enregistrement et intervenants sur leur ordinateur.",
          "**Développeurs** qui veulent répondre à un agent de code à la voix."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision.** L’éditeur annonce dans [son propre benchmark](https://whisperstream.io/stream-1-benchmark) 92,5 % des 1 914 tests de nettoyage réussis pour Stream-1 et 88,2 % pour Stream-1 Mini ; nous ne l’avons pas reproduit.",
          "**Vitesse.** Nous n’avons trouvé aucun chiffre vérifiable pour votre matériel.",
          "**Comportement hors ligne.** Nous n’avons ni lancé l’application sans réseau ni observé son trafic."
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
            "Application": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "Plateformes": "Mac, Windows, Linux, iOS, Android",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Aussi sur téléphone et sous Linux"
          },
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Outil de dictée léger, Linux compris"
          },
          {
            "Application": "[VoiceTypr](/fr/power-local-llm/voicetypr-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Paiement unique / AGPL-3.0",
            "Différence principale": "Licence payante avec essai"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Centré sur les transcriptions et résumés de réunion"
          }
        ],
        "note": "Vérifiez le prix et la licence sur la page de chaque application ; nous ne les avons pas testées face à Whisperstream."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Dans quelles langues puis-je dicter ?",
            "a": "Le site en annonce 39, dont le français, l’anglais, l’allemand, l’espagnol, le japonais et le coréen. Sur une nouvelle installation, Cohere Transcribe 2 Nano est le modèle par défaut pour ses 14 langues ; gardez une seule langue par enregistrement."
          },
          {
            "q": "Faut-il une clé de licence sur un second ordinateur ?",
            "a": "Non. Le site indique qu’il n’y a ni clé ni limite d’appareils."
          },
          {
            "q": "La version gratuite rédige-t-elle des notes de réunion en local ?",
            "a": "Oui, mais seulement avec le modèle Customizable (Gemma), téléchargé quand vous le choisissez. Le modèle par défaut Stream-1 Mini ne rédige pas de notes."
          },
          {
            "q": "Dois-je prévenir que j’enregistre une réunion ?",
            "a": "Là où la loi l’exige, oui, et cela relève de votre responsabilité. Ceci n’est pas un conseil juridique. L’application vous le rappelle une fois avant la première réunion."
          },
          {
            "q": "Existe-t-il une version Linux, iPhone ou Android ?",
            "a": "Aucune n’est indiquée ; les sources ne citent que Windows et les Mac Apple silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Whisperstream est une option gratuite et complète d’IA locale pour dicter sous Windows et sur Mac Apple silicon, avec un code consultable et des notes de réunion. Il faut mettre en balance le formulaire e-mail avant l’installateur officiel, les réglages d’historique sous Windows, une reconnaissance vocale que le README situe sur le processeur et un éditeur qui parle d’un projet de temps libre. Précision et vitesse n’ont pas été testées ici."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Whisperstream](https://whisperstream.io) et [journal des versions](https://whisperstream.io/changelog), consultés le 25 décembre 2026.",
          "[Conditions d’utilisation](https://whisperstream.io/terms) et [notice de confidentialité du site](https://whisperstream.io/privacy-website), consultées le 25 décembre 2026.",
          "[Politique de confidentialité de l’application](https://whisperstream.io/privacy) et [documentation](https://whisperstream.io/docs), consultées le 25 décembre 2026.",
          "[Dépôt du code et README](https://github.com/lanreal-io/whisperstream), consultés le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Superwhisper](/fr/power-local-llm/superwhisper-review) — dictée sur ordinateur et téléphone.",
          "[Avis sur Handy](/fr/power-local-llm/handy-review) — reconnaissance vocale gratuite hors ligne.",
          "[Avis sur VoiceTypr](/fr/power-local-llm/voicetypr-review) — dictée à paiement unique.",
          "[Avis sur Meetily](/fr/power-local-llm/meetily-review) — notes de réunion en local.",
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
    "title": "Whisperstream：無料インストーラーで求められる情報",
    "seoTitle": "Whisperstream：無料インストーラーで求められる情報",
    "intro": "Whisperstreamは、トロントの[Lanreal Technologies Inc.](https://whisperstream.io/about)が公開している、WindowsとApple silicon Mac向けの無料の音声入力・会議メモアプリです。ショートカットを押したまま話すと、使用中のウィンドウに文字が入力されます。この記事は公式サイト、利用規約などの文書、ドキュメント、[ソースコードのリポジトリ](https://github.com/lanreal-io/whisperstream)を2026年12月25日に確認してまとめたもので、PromptQuorumはWhisperstreamをインストールもテストもしていません。",
    "metaDescription": "Whisperstreamを公開情報で紹介。音声認識をパソコン内で行うGPLの無料アプリです。公式インストーラーは氏名とメールの入力を求めます。要件と注意点も整理しました。",
    "twitterDescription": "Whisperstreamは無料のオープンソースで、音声認識はパソコン内で行います。公式インストーラーの前に氏名とメールの入力があります。",
    "audience": "音声入力や会議メモにローカルAIを使いたいWindows・Macユーザーで、インストーラーが何を求めるか、何が端末内で動き、何が外部に送られうるかを知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whisperstream レビュー",
    "targetKeywords": [
      "whisperstream レビュー",
      "whisperstream ダウンロード",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream プライバシー",
      "無料 オフライン 音声入力"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Whisperstreamは、WindowsパソコンまたはApple silicon Mac上で音声を文字にする（開発元の説明による）、GPL-3.0の無料音声入力ソフトです。** **公式インストーラーのダウンロード前に、氏名または会社名とメールアドレスの入力が求められます。ソースからビルドする場合はこのフォームは不要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Whisperstreamはオフラインで動きますか。",
        "answer": "開発元によれば、音声認識はモデルのダウンロード後、インターネット接続なしで動きます。ただし、モデルの取得、1日1回程度の更新確認、そして有効にした場合のクラウド整形やクラウド会議メモでは通信します。",
        "bullets": [
          "音声入力は39言語に対応します。",
          "話している途中から文字を表示できます（Live Preview）。",
          "Meetingsは通話を録音し、端末内で話者を区別します。",
          "Lockdown Modeでクラウドモデルを無効にできます。"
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
        "label": "Whisperstreamをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Whisperstreamとは",
        "anchor": "what-it-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "公式情報で確認できる機能",
        "anchor": "key-features"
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
            "text": "Whisperstreamは、話した内容を他のアプリに入力し、録音した会議からメモも作れる無料のオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "声は端末に保存されたモデルが文字にします。文章をクラウドに送る機能は、自分で有効にした場合のみ使われます。"
          }
        ],
        "items": [
          "保守状況：確認した最新のコード変更は2026年12月20日、直近のリリースコミットはバージョン2.2.1（2026年12月15日）です。公開の変更履歴は2.2までです。",
          "音声モデル：Cohere Transcribe 2、NVIDIA Parakeet、Qwen3 ASR。READMEによると文字起こしはCPU上で実行されます。",
          "価格とライセンス：無料、アカウントや認証は不要、GPL-3.0。",
          "開発元：Lanreal Technologies Inc.（カナダ、トロント）。",
          "1.6.xまでは有料版で、2.0（2026年10月25日）からオープンソースになりました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "この記事は公式サイト、法的文書、ドキュメント、リポジトリを2026年12月25日に確認してまとめたものです。PromptQuorumはアプリのインストール、実行、計測をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Whisperstreamをインストールする前に",
        "content": "**ダウンロードは無料ですが、公式インストーラーは匿名では入手できません。メールアドレスを渡すか、自分でビルドするかを決めてください。**",
        "items": [
          "トップページで強調されていない点：[サイトのプライバシー通知](https://whisperstream.io/privacy-website)によると、公式インストーラーには氏名または会社名とメールアドレスが必要で、Lanrealはそれを使って利用感を尋ねるメールを送ります。配信停止は可能です。[利用規約](https://whisperstream.io/terms)は国も挙げていますが、プライバシー通知はフォームで国を尋ねないとしています。",
          "確認したい初期設定：[履歴のガイド](https://whisperstream.io/docs/data/transcript-history)では、文字起こしの保存はWindowsでオン、Macでオフ、保存を有効にすると音声も保存され、変更しない限り7日間保持されます。",
          "既知の制限：READMEによると文字起こしはCPUで実行されます。[GPU対応を求める投稿](https://github.com/lanreal-io/whisperstream/issues/21)があり、確認時点では未解決でした。",
          "注意点：[README](https://github.com/lanreal-io/whisperstream)は余暇で開発しているプロジェクトで、サポートや修正は約束できないと述べています。",
          "代替候補：[Superwhisper](/ja/power-local-llm/superwhisper-review)、[Handy](/ja/power-local-llm/handy-review)、[VoiceTypr](/ja/power-local-llm/voicetypr-review)。",
          "このページで分かること：インストーラーのフォーム、履歴の初期設定、動作要件をまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはフォームの送信もインストールもしていません。"
      },
      "overview": {
        "id": "what-it-is",
        "title": "Whisperstreamとは",
        "content": [
          "**Whisperstreamはショートカットで使う音声入力のデスクトップアプリです。キーを押している間に録音し、端末内で文字にして、操作中のウィンドウに挿入します。** 任意のAI処理で、挿入前に言いよどみを削除し、言い直しを反映できます。初期設定はオフです。",
          "開発元は独自の整形モデルStream-1 Miniと大きめのStream-1を提供し、どちらもllama.cppで動きます。Ollama、自分のアカウントのクラウドサービス、OpenAI互換サービスに接続することもできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**署名付きの公式インストーラーは、申請フォームを経てwhisperstream.ioから入手します。GitHubのソースコードはフォームなしで入手できます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "[whisperstream.ioからダウンロード](https://whisperstream.io)、Windows 10/11（64ビット）用インストーラー"
          },
          {
            "項目": "Mac",
            "入手方法": "[Mac版をダウンロード](https://whisperstream.io)、Apple silicon向けディスクイメージ"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream)、自分でビルド。自動更新はありません"
          },
          {
            "項目": "価格",
            "入手方法": "無料。現行版に有料プランの記載はありません"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[アプリのポリシー](https://whisperstream.io/privacy)と[サイトのプライバシー通知](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "GitHubリポジトリにリリースのダウンロードファイルはなく、開発元はインストーラーを公式サイトで案内しています。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**音声入力にグラフィックカードは不要です。メモリが重要になるのは主にローカル整形を使う場合です。**"
        ],
        "columns": [
          "項目",
          "公式情報の内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "公式情報の内容": "Windows 10/11の64ビット版（x64）。CPUで動作"
          },
          {
            "項目": "Mac",
            "公式情報の内容": "Apple siliconでmacOS 14以降。Intel Macは非対応"
          },
          {
            "項目": "Macでの会議音声",
            "公式情報の内容": "パソコンの音声の録音にはmacOS 14.2以降が必要"
          },
          {
            "項目": "ローカル整形のメモリ",
            "公式情報の内容": "標準モデルは4GB以上、Customizableモデルは8GB以上を推奨"
          },
          {
            "項目": "音声モデルの容量",
            "公式情報の内容": "標準のCohere Transcribe 2 Nanoは約750MB（Macは585MB）、WindowsのCohere Transcribe 2は最大3.2GB"
          },
          {
            "項目": "インターネット",
            "公式情報の内容": "ダウンロード、更新確認、任意のクラウド機能で必要"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "公式情報で確認できる機能",
        "content": [
          "**以下はすべて開発元の情報で、いずれもテストしていません。**"
        ],
        "items": [
          "**アプリ別スタイル。** 使用中のアプリやサイトを判別して整形の書き方を選びます。独自のプロンプトも書けます。",
          "**辞書。** 名前や専門用語を登録すると、希望の表記で出力できます。",
          "**Meetings。** マイクとパソコンの音声を別チャンネルで録音し、話者を区別します。メモはGemmaでローカルに、または許可したクラウドモデルで下書きできます。",
          "**音声の取り込み。** MP3、M4A、FLAC、OGGに対応します。",
          "**Agent Speak。** Claude CodeとCodexの返答を聞き、声で返せます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[アプリのプライバシーポリシー](https://whisperstream.io/privacy)は、音声は端末上で文字にされアップロードされないと述べ、READMEはテレメトリや解析はないとしています。** モデルはHugging Faceなどの公開サーバーから取得し、公式インストーラー版は1日1回程度、署名付きの更新を確認します。",
          "クラウド整形とクラウド会議メモは任意で、開発元によれば、音声ではなくテキストを設定した事業者に送ります。会議の説明ページは、Geminiの無料枠ではGoogleが送信内容を利用し確認する場合があると注意しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明であり、監査結果ではありません。PromptQuorumは通信内容の確認もコードの審査もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**WindowsまたはApple siliconのユーザー**で、端末内で認識する無料の音声入力を使いたい方。",
          "**通話のメモを取る方**で、録音と話者ラベルを自分のパソコンに置きたい方。",
          "**開発者**で、コーディングエージェントに声で返答したい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**精度。** 開発元は[自社のベンチマーク](https://whisperstream.io/stream-1-benchmark)で、1,914件の整形テストのうちStream-1は92.5%、Stream-1 Miniは88.2%が合格としています。こちらでは再現していません。",
          "**速度。** お使いのハードウェアで確認できる数値は見つかりませんでした。",
          "**オフライン動作。** ネットワークを切って実行したり、通信を観察したりはしていません。"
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
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応OS": "Mac、Windows、Linux、iOS、Android",
            "価格・ライセンス": "フリーミアム・非公開ソース",
            "主な違い": "スマートフォンとLinuxにも対応"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格・ライセンス": "無料・MIT",
            "主な違い": "Linuxにも対応する軽量な音声入力ツール"
          },
          {
            "アプリ": "[VoiceTypr](/ja/power-local-llm/voicetypr-review)",
            "対応OS": "Mac、Windows",
            "価格・ライセンス": "買い切り・AGPL-3.0",
            "主な違い": "試用期間のある有料ライセンス"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格・ライセンス": "フリーミアム・MIT",
            "主な違い": "会議の文字起こしと要約が中心"
          }
        ],
        "note": "価格とライセンスは各アプリのページで確認してください。Whisperstreamとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日本語で音声入力できますか。",
            "a": "はい。公式の対応表では日本語はQwen3 ASRとCohereに対応し、新規インストール時の標準はCohere Transcribe 2 Nanoです。1回の録音では言語を1つにしてください。"
          },
          {
            "q": "2台目のパソコンでライセンスキーは必要ですか。",
            "a": "不要です。公式サイトはライセンスキーも台数制限もないとしています。"
          },
          {
            "q": "無料版で会議メモをローカルに作れますか。",
            "a": "作れますが、選択時にダウンロードするCustomizable（Gemma）モデルが必要です。標準のStream-1 Miniはメモを作りません。"
          },
          {
            "q": "会議を録音することを伝える必要はありますか。",
            "a": "法律で求められる地域では必要で、利用者の責任です。これは法的助言ではありません。アプリは最初の会議の前に一度だけ注意を表示します。"
          },
          {
            "q": "Linux、iPhone、Android版はありますか。",
            "a": "記載はありません。公式情報が挙げるのはWindowsとApple silicon Macのみです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Whisperstreamは、WindowsとApple silicon Macで使える、機能の多い無料のローカルAI音声入力の選択肢で、ソースコードを読むことができ、会議メモも含まれます。公式インストーラー前のメール入力、Windowsの履歴の初期設定、READMEがCPU実行としている音声認識、そして開発元が余暇のプロジェクトと説明している点を考慮してください。精度と速度はここではテストしていません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Whisperstream公式サイト](https://whisperstream.io)と[変更履歴](https://whisperstream.io/changelog)、2026年12月25日確認。",
          "[利用規約](https://whisperstream.io/terms)と[サイトのプライバシー通知](https://whisperstream.io/privacy-website)、2026年12月25日確認。",
          "[アプリのプライバシーポリシー](https://whisperstream.io/privacy)と[ドキュメント](https://whisperstream.io/docs)、2026年12月25日確認。",
          "[リポジトリとREADME](https://github.com/lanreal-io/whisperstream)、2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review) — パソコンとスマートフォンの音声入力。",
          "[Handyレビュー](/ja/power-local-llm/handy-review) — 無料のオフライン音声認識。",
          "[VoiceTyprレビュー](/ja/power-local-llm/voicetypr-review) — 買い切りの音声入力アプリ。",
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review) — ローカルの会議メモ。",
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
    "title": "Whisperstream: o que o instalador gratuito pede de você",
    "seoTitle": "Whisperstream: o que o instalador gratuito pede de você",
    "intro": "O Whisperstream é um app gratuito de ditado e notas de reunião para Windows e Macs com Apple silicon, da [Lanreal Technologies Inc.](https://whisperstream.io/about), uma empresa de Toronto. Você segura um atalho, fala, e o texto é digitado na janela em uso. Esta análise se baseia no site oficial, nos textos legais, na documentação e no [repositório do código](https://github.com/lanreal-io/whisperstream), lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Whisperstream.",
    "metaDescription": "Análise do Whisperstream: ditado GPL gratuito para Windows e Mac com reconhecimento de voz no computador. O instalador oficial pede nome e e-mail.",
    "twitterDescription": "O Whisperstream é gratuito e de código aberto, e o reconhecimento de voz roda no seu computador. O instalador oficial pede antes nome e e-mail.",
    "audience": "Usuários de Windows e Mac que procuram IA local para ditar ou registrar reuniões e querem saber o que o instalador gratuito pede, o que roda no computador e o que pode ir para a internet.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Whisperstream",
    "targetKeywords": [
      "whisperstream análise",
      "baixar whisperstream",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream privacidade",
      "app de ditado offline grátis"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O Whisperstream é um software de ditado gratuito sob GPL-3.0 que transforma fala em texto no seu PC com Windows ou Mac com Apple silicon, segundo o desenvolvedor.** **Antes de baixar o instalador oficial, o site pede um nome ou nome de empresa e um e-mail; quem compila a partir do código não passa pelo formulário.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Whisperstream funciona offline?",
        "answer": "Para o reconhecimento de voz, sim, segundo o desenvolvedor: depois de baixar o modelo, ele funciona sem internet. O app ainda se conecta para baixar modelos, verificar atualizações cerca de uma vez por dia e usar limpeza ou notas na nuvem, se você ativar.",
        "bullets": [
          "São 39 idiomas de ditado.",
          "As palavras podem aparecer enquanto você fala (Live Preview).",
          "O Meetings grava chamadas e identifica os falantes no computador.",
          "O modo Lockdown desativa os modelos na nuvem."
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
        "label": "Antes de instalar o Whisperstream",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Whisperstream?",
        "anchor": "what-it-is"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
            "text": "O Whisperstream é um app gratuito e de código aberto que digita o que você fala em outros programas e pode redigir notas de reuniões gravadas."
          },
          {
            "type": "plain-terms",
            "text": "Um modelo armazenado no seu computador transforma a voz em texto, e enviar texto para um serviço na nuvem é algo que você precisa ativar."
          }
        ],
        "items": [
          "Manutenção: as alterações de código mais recentes que vimos são de 20 de dezembro de 2026 e o último commit de versão é a 2.2.1 (15 de dezembro de 2026); o registro público de mudanças vai até a 2.2.",
          "Modelos de voz: Cohere Transcribe 2, NVIDIA Parakeet e Qwen3 ASR; segundo o README, a transcrição roda na CPU.",
          "Preço e licença: gratuito, sem conta nem ativação, GPL-3.0.",
          "Desenvolvedor: Lanreal Technologies Inc., Toronto, Canadá.",
          "Versões até a 1.6.x eram pagas; a 2.0 (25 de outubro de 2026) passou a ser de código aberto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, nos textos legais, na documentação e no repositório do Whisperstream, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o app."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Whisperstream",
        "content": "**O download é gratuito, mas o instalador oficial não é anônimo: decida se vai informar um e-mail ou compilar o app você mesmo.**",
        "items": [
          "O que a página inicial não destaca: segundo o [aviso de privacidade do site](https://whisperstream.io/privacy-website), o instalador oficial exige um nome ou nome de empresa e um e-mail, que a Lanreal usa para escrever sobre a sua experiência. É possível recusar. Os [termos de uso](https://whisperstream.io/terms) também citam o seu país, mas o aviso de privacidade diz que o formulário não pede mais isso.",
          "Configuração para conferir: segundo o [guia do histórico](https://whisperstream.io/docs/data/transcript-history), salvar transcrições vem ativado no Windows e desativado no Mac, o áudio é salvo quando as transcrições são salvas e os registros ficam 7 dias, se você não mudar.",
          "Limite conhecido: segundo o README, a transcrição roda na CPU. Um usuário [pediu suporte a GPU](https://github.com/lanreal-io/whisperstream/issues/21) e o pedido estava aberto na leitura.",
          "Cuidado: o [README](https://github.com/lanreal-io/whisperstream) descreve o app como um projeto de tempo livre, sem promessa de suporte ou correções.",
          "Alternativas: [Superwhisper](/pt/power-local-llm/superwhisper-review), [Handy](/pt/power-local-llm/handy-review) ou [VoiceTypr](/pt/power-local-llm/voicetypr-review).",
          "O que esta página acrescenta: o formulário do instalador, as configurações de histórico e os requisitos em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não enviou o formulário nem instalou o Whisperstream."
      },
      "overview": {
        "id": "what-it-is",
        "title": "O que é o Whisperstream?",
        "content": [
          "**O Whisperstream é um app de desktop para ditar com um atalho: grava enquanto você o segura, transcreve no computador e insere o texto na janela ativa.** Uma etapa opcional com IA pode remover vícios de linguagem e aplicar correções faladas antes de inserir; ela vem desativada.",
          "O desenvolvedor traz dois modelos próprios de limpeza, o Stream-1 Mini e o maior Stream-1, executados com llama.cpp. Você também pode ligar o app ao Ollama, a um provedor na nuvem com sua conta ou a um serviço compatível com a OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O instalador oficial assinado vem do whisperstream.io após o formulário; o código no GitHub não exige formulário.**"
        ],
        "columns": [
          "Opção",
          "Onde obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Onde obter": "[Baixar em whisperstream.io](https://whisperstream.io), instalador para Windows 10 ou 11 (64 bits)"
          },
          {
            "Opção": "Mac",
            "Onde obter": "[Baixar para Mac](https://whisperstream.io), imagem de disco para Apple silicon"
          },
          {
            "Opção": "Código-fonte",
            "Onde obter": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream), compile você mesmo; sem atualizações automáticas"
          },
          {
            "Opção": "Preço",
            "Onde obter": "Gratuito, sem plano pago na edição atual"
          },
          {
            "Opção": "Site",
            "Onde obter": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "Opção": "Política de privacidade",
            "Onde obter": "[Privacidade do app](https://whisperstream.io/privacy) e [aviso de privacidade do site](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "O repositório no GitHub não tem arquivos de versão para download; o desenvolvedor indica o site para os instaladores."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Ditar não exige placa de vídeo; a memória pesa principalmente se você ativar a limpeza local.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "O que dizem as fontes": "Windows 10 ou 11 de 64 bits (x64); funciona na CPU"
          },
          {
            "Item": "Mac",
            "O que dizem as fontes": "Apple silicon com macOS 14 ou posterior; sem suporte a Mac Intel"
          },
          {
            "Item": "Áudio de reunião no Mac",
            "O que dizem as fontes": "Gravar o áudio do computador exige macOS 14.2 ou posterior"
          },
          {
            "Item": "Memória para limpeza local",
            "O que dizem as fontes": "Pelo menos 4 GB recomendados para o modelo padrão e 8 GB para o modelo Customizable"
          },
          {
            "Item": "Download do modelo de voz",
            "O que dizem as fontes": "Cerca de 750 MB para o Cohere Transcribe 2 Nano, o padrão (585 MB no Mac), e até 3,2 GB para o Cohere Transcribe 2 no Windows"
          },
          {
            "Item": "Internet",
            "O que dizem as fontes": "Necessária para downloads, atualizações e recursos opcionais na nuvem"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo vem do desenvolvedor; nada foi testado.**"
        ],
        "items": [
          "**Estilos por app.** O app identifica o programa ou site ativo e escolhe um estilo de limpeza; dá para escrever o próprio prompt.",
          "**Dicionário.** Adicione nomes e termos para que sejam escritos corretamente.",
          "**Meetings.** Microfone e áudio do computador são gravados em canais separados, os falantes são identificados e as notas podem ser redigidas localmente com o Gemma ou por um modelo na nuvem que você aprovar.",
          "**Importação de áudio.** Aceita MP3, M4A, FLAC e OGG.",
          "**Agent Speak.** Ouça respostas do Claude Code e do Codex e responda por voz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [política de privacidade do app](https://whisperstream.io/privacy) diz que o áudio é transcrito no seu aparelho e nunca é enviado, e o README afirma não haver telemetria nem análise de uso.** Os modelos vêm de servidores públicos como o Hugging Face, e os instaladores oficiais procuram atualizações assinadas cerca de uma vez por dia.",
          "Limpeza e notas na nuvem são opcionais e, segundo o desenvolvedor, enviam texto, não áudio, ao provedor configurado. A página de reuniões avisa que, no plano gratuito do Gemini, o Google pode usar e revisar o que você enviar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não analisou o tráfego de rede nem revisou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Windows ou Apple silicon** que querem ditado gratuito com reconhecimento local.",
          "**Quem registra chamadas** e quer a gravação e os rótulos de falantes no próprio computador.",
          "**Desenvolvedores** que querem responder a um agente de código por voz."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão.** O desenvolvedor informa em [seu próprio benchmark](https://whisperstream.io/stream-1-benchmark) 92,5% de 1.914 testes de limpeza aprovados com o Stream-1 e 88,2% com o Stream-1 Mini; não reproduzimos.",
          "**Velocidade.** Não encontramos número que pudesse ser conferido no seu hardware.",
          "**Funcionamento offline.** Não rodamos o app sem rede nem observamos o tráfego."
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
            "App": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iOS, Android",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Também em celulares e Linux"
          },
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Principal diferença": "Ferramenta enxuta de ditado que inclui Linux"
          },
          {
            "App": "[VoiceTypr](/pt/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pagamento único / AGPL-3.0",
            "Principal diferença": "Licença paga com período de teste"
          },
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Voltado a transcrições e resumos de reuniões"
          }
        ],
        "note": "Confira preço e licença na página de cada app; não testamos nenhum contra o Whisperstream."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Em quais idiomas posso ditar?",
            "a": "O site informa 39, incluindo português, inglês, francês, alemão, espanhol, japonês e coreano. Em uma instalação nova, o Cohere Transcribe 2 Nano é o padrão para os 14 idiomas que ele atende; use um idioma por gravação."
          },
          {
            "q": "Preciso de chave de licença em um segundo computador?",
            "a": "Não. O site afirma que não há chave nem limite de aparelhos."
          },
          {
            "q": "A versão gratuita redige notas de reunião localmente?",
            "a": "Sim, mas só com o modelo Customizable (Gemma), baixado quando você o escolhe. O modelo padrão Stream-1 Mini não redige notas."
          },
          {
            "q": "Preciso avisar que estou gravando uma reunião?",
            "a": "Onde a lei exigir, sim, e a responsabilidade é sua. Isto não é aconselhamento jurídico. O app lembra uma vez antes da primeira reunião."
          },
          {
            "q": "Existe versão para Linux, iPhone ou Android?",
            "a": "Nenhuma é listada; as fontes citam apenas Windows e Macs com Apple silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Whisperstream é uma opção gratuita e completa de IA local para ditar no Windows e em Macs com Apple silicon, com código que pode ser lido e notas de reunião. Pese o formulário de e-mail antes do instalador oficial, as configurações de histórico no Windows, um reconhecimento de voz que o README descreve como rodando na CPU e um desenvolvedor que o descreve como projeto de tempo livre. Precisão e velocidade não foram testadas aqui."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Whisperstream](https://whisperstream.io) e [registro de mudanças](https://whisperstream.io/changelog), lidos em 25 de dezembro de 2026.",
          "[Termos de uso](https://whisperstream.io/terms) e [aviso de privacidade do site](https://whisperstream.io/privacy-website), lidos em 25 de dezembro de 2026.",
          "[Política de privacidade do app](https://whisperstream.io/privacy) e [documentação](https://whisperstream.io/docs), lidas em 25 de dezembro de 2026.",
          "[Repositório e README](https://github.com/lanreal-io/whisperstream), lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review) — ditado no computador e no celular.",
          "[Análise do Handy](/pt/power-local-llm/handy-review) — voz para texto gratuito e offline.",
          "[Análise do VoiceTypr](/pt/power-local-llm/voicetypr-review) — app de ditado com pagamento único.",
          "[Análise do Meetily](/pt/power-local-llm/meetily-review) — notas de reunião locais.",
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
    "title": "Whisperstream: ماذا يطلب منك المثبّت المجاني قبل التنزيل؟",
    "seoTitle": "Whisperstream: ماذا يطلب منك المثبّت المجاني قبل التنزيل؟",
    "intro": "Whisperstream تطبيق مجاني للإملاء وملاحظات الاجتماعات على Windows وأجهزة Mac بمعالج Apple silicon، من شركة [Lanreal Technologies Inc.](https://whisperstream.io/about) في تورنتو. تضغط مع الاستمرار على اختصار وتتكلم فيُكتب النص في النافذة التي تستخدمها. تستند هذه المراجعة إلى الموقع الرسمي ووثائقه القانونية وتوثيقه و[مستودع الشيفرة](https://github.com/lanreal-io/whisperstream)، وقد قُرئت كلها في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق Whisperstream ولم يختبره.",
    "metaDescription": "مراجعة Whisperstream: إملاء مجاني بترخيص GPL على Windows وMac مع تعرّف على الكلام داخل جهازك. المثبّت الرسمي يطلب الاسم والبريد الإلكتروني أولًا.",
    "twitterDescription": "Whisperstream مجاني ومفتوح المصدر، والتعرّف على الكلام يجري على جهازك. المثبّت الرسمي يطلب الاسم والبريد الإلكتروني أولًا.",
    "audience": "مستخدمو Windows وMac الباحثون عن ذكاء اصطناعي محلي للإملاء أو ملاحظات الاجتماعات والراغبون في معرفة ما يطلبه المثبّت المجاني، وما يعمل على الجهاز، وما قد يُرسل عبر الإنترنت.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Whisperstream",
    "targetKeywords": [
      "مراجعة whisperstream",
      "تحميل whisperstream",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "خصوصية whisperstream",
      "تطبيق إملاء مجاني دون اتصال"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Whisperstream برنامج إملاء مجاني بترخيص GPL-3.0 يحوّل الكلام إلى نص على حاسوبك بنظام Windows أو جهاز Mac بمعالج Apple silicon، وفق المطوّر.** **قبل تنزيل المثبّت الرسمي يطلب الموقع اسمًا أو اسم شركة وعنوان بريد إلكتروني؛ أما البناء من الشيفرة المصدرية فلا يتطلب النموذج.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Whisperstream دون اتصال؟",
        "answer": "بالنسبة إلى التعرّف على الكلام نعم وفق المطوّر: بعد تنزيل النموذج يعمل دون إنترنت. لكن التطبيق يتصل لتنزيل النماذج، وللتحقق من التحديثات نحو مرة يوميًا، وللتنقيح أو ملاحظات الاجتماعات السحابية إن فعّلتها.",
        "bullets": [
          "يتوفر الإملاء بـ39 لغة.",
          "يمكن أن تظهر الكلمات أثناء التكلم (Live Preview).",
          "تسجّل ميزة Meetings المكالمات وتميّز المتحدثين على الجهاز.",
          "يوقف وضع Lockdown النماذج السحابية."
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
        "label": "قبل تثبيت Whisperstream",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Whisperstream؟",
        "anchor": "what-it-is"
      },
      {
        "label": "من أين تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي تؤكدها المصادر",
        "anchor": "key-features"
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
            "text": "Whisperstream تطبيق مجاني مفتوح المصدر يكتب ما تقوله في البرامج الأخرى ويمكنه صياغة ملاحظات من الاجتماعات المسجلة."
          },
          {
            "type": "plain-terms",
            "text": "يحوّل نموذج مخزّن على جهازك صوتك إلى نص، أما إرسال النص إلى خدمة سحابية فعليك تفعيله بنفسك."
          }
        ],
        "items": [
          "الصيانة: أحدث تعديلات الشيفرة التي رأيناها مؤرخة في 20 ديسمبر 2026، وآخر إيداع إصدار هو 2.2.1 (15 ديسمبر 2026)؛ ويتوقف سجل التغييرات العام عند 2.2.",
          "نماذج الصوت: Cohere Transcribe 2 وNVIDIA Parakeet وQwen3 ASR؛ ويقول ملف README إن النسخ يجري على المعالج المركزي.",
          "السعر والترخيص: مجاني دون حساب أو تفعيل، GPL-3.0.",
          "المطوّر: Lanreal Technologies Inc.، تورنتو، كندا.",
          "الإصدارات حتى 1.6.x كانت مدفوعة، وأصبح الإصدار 2.0 (25 أكتوبر 2026) مفتوح المصدر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى الموقع والوثائق القانونية والتوثيق والمستودع، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يشغّله ولم يقِس أداءه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Whisperstream",
        "content": "**التنزيل مجاني لكن المثبّت الرسمي ليس مجهول الهوية: قرّر هل تعطي بريدك الإلكتروني أم تبني التطبيق بنفسك.**",
        "items": [
          "ما لا تبرزه الصفحة الرئيسية: وفق [إشعار خصوصية الموقع](https://whisperstream.io/privacy-website) يتطلب المثبّت الرسمي اسمًا أو اسم شركة وعنوان بريد، وتستخدمهما Lanreal لمراسلتك بشأن تجربتك، ويمكنك الاعتراض. وتذكر [شروط الاستخدام](https://whisperstream.io/terms) بلدك أيضًا، بينما يقول إشعار الخصوصية إن النموذج لم يعد يطلبه.",
          "إعداد يجب التحقق منه: وفق [دليل السجل](https://whisperstream.io/docs/data/transcript-history) يكون حفظ النصوص مفعّلًا على Windows ومعطّلًا على Mac، ويُحفظ الصوت عند حفظ النصوص، وتبقى السجلات 7 أيام ما لم تغيّر ذلك.",
          "قيد معروف: يقول ملف README إن النسخ يجري على المعالج المركزي. [طلب أحد المستخدمين دعم GPU](https://github.com/lanreal-io/whisperstream/issues/21) وكان الطلب مفتوحًا عند القراءة.",
          "تنبيه: يصف ملف [README](https://github.com/lanreal-io/whisperstream) المشروع بأنه مشروع أوقات فراغ دون وعد بالدعم أو الإصلاحات.",
          "البدائل: [Superwhisper](/ar/power-local-llm/superwhisper-review) أو [Handy](/ar/power-local-llm/handy-review) أو [VoiceTypr](/ar/power-local-llm/voicetypr-review).",
          "ما تضيفه هذه الصفحة: نموذج المثبّت وإعدادات السجل والمتطلبات في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ ولم يرسل PromptQuorum النموذج ولم يثبّت Whisperstream."
      },
      "overview": {
        "id": "what-it-is",
        "title": "ما هو Whisperstream؟",
        "content": [
          "**Whisperstream تطبيق سطح مكتب للإملاء بضغطة اختصار: يسجّل ما دمت ضاغطًا، وينسخ على الجهاز، ثم يدرج النص في النافذة النشطة.** ويمكن لخطوة اختيارية بالذكاء الاصطناعي حذف كلمات الحشو وتطبيق التصحيحات المنطوقة قبل الإدراج، وهي معطّلة افتراضيًا.",
          "يقدّم المطوّر نموذجَي تنقيح خاصين به هما Stream-1 Mini والأكبر Stream-1، ويعملان عبر llama.cpp. كما يمكنك ربط التطبيق بـOllama أو بمزوّد سحابي بحسابك أو بخدمة متوافقة مع OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "من أين تحصل عليه",
        "content": [
          "**يأتي المثبّت الرسمي الموقّع من whisperstream.io بعد نموذج الطلب، أما الشيفرة على GitHub فلا تحتاج إلى نموذج.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "[التنزيل من whisperstream.io](https://whisperstream.io)، مثبّت لنظام Windows 10 أو 11 (64 بت)"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول عليه": "[التنزيل لنظام Mac](https://whisperstream.io)، صورة قرص لمعالج Apple silicon"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream)، تبنيه بنفسك دون تحديثات تلقائية"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني، ولا توجد خطة مدفوعة للإصدار الحالي"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[خصوصية التطبيق](https://whisperstream.io/privacy) و[إشعار خصوصية الموقع](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "لا يحتوي مستودع GitHub على ملفات إصدار للتنزيل؛ ويحيل المطوّر إلى الموقع للحصول على المثبّتات."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**لا يحتاج الإملاء إلى بطاقة رسومات، وتهم الذاكرة أساسًا عند تفعيل التنقيح المحلي.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 أو 11 بنظام 64 بت (x64)، ويعمل على المعالج المركزي"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "معالج Apple silicon مع macOS 14 أو أحدث، دون دعم أجهزة Intel"
          },
          {
            "البند": "صوت الاجتماعات على Mac",
            "ما تقوله المصادر": "يتطلب تسجيل صوت الحاسوب macOS 14.2 أو أحدث"
          },
          {
            "البند": "ذاكرة التنقيح المحلي",
            "ما تقوله المصادر": "يُنصح بـ4 GB على الأقل للنموذج الافتراضي و8 GB للنموذج Customizable"
          },
          {
            "البند": "حجم تنزيل نموذج الصوت",
            "ما تقوله المصادر": "نحو 750 MB للنموذج الافتراضي Cohere Transcribe 2 Nano (585 MB على Mac)، وحتى 3.2 GB لـCohere Transcribe 2 على Windows"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "لازم للتنزيلات والتحقق من التحديثات والميزات السحابية الاختيارية"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تؤكدها المصادر",
        "content": [
          "**كل ما يلي من المطوّر، ولم يُختبر منه شيء.**"
        ],
        "items": [
          "**أنماط حسب التطبيق.** يتعرّف على التطبيق أو الموقع النشط ويختار نمط تنقيح مناسبًا، ويمكنك كتابة موجّهك الخاص.",
          "**القاموس.** أضف الأسماء والمصطلحات لتُكتب كما تريد.",
          "**Meetings.** يُسجَّل الميكروفون وصوت الحاسوب في قناتين منفصلتين مع تمييز المتحدثين، وتُصاغ الملاحظات محليًا بـGemma أو بنموذج سحابي توافق عليه.",
          "**استيراد الصوت.** يدعم ملفات MP3 وM4A وFLAC وOGG.",
          "**Agent Speak.** استمع إلى ردود Claude Code وCodex وأجب بصوتك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [سياسة خصوصية التطبيق](https://whisperstream.io/privacy) إن الصوت يُنسخ على جهازك ولا يُرفع أبدًا، ويقول ملف README إنه لا توجد قياسات عن بُعد ولا تحليلات.** تُنزَّل النماذج من مستضيفين عامين مثل Hugging Face، وتتحقق المثبّتات الرسمية من التحديثات الموقّعة نحو مرة يوميًا.",
          "التنقيح وملاحظات الاجتماعات السحابية اختياريان ويرسلان، وفق المطوّر، النص لا الصوت إلى المزوّد الذي تضبطه. وتحذّر صفحة الاجتماعات من أن Google قد تستخدم ما ترسله وتراجعه في الفئة المجانية من Gemini."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة ولم يراجع الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Windows أو Apple silicon** الراغبون في إملاء مجاني يتعرّف على الكلام محليًا.",
          "**من يدوّنون ملاحظات المكالمات** ويريدون إبقاء التسجيل وتسميات المتحدثين على حواسيبهم.",
          "**المطوّرون** الذين يريدون الرد صوتيًا على وكيل برمجي."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة.** يذكر المطوّر في [اختباره الخاص](https://whisperstream.io/stream-1-benchmark) أن Stream-1 اجتاز 92.5% من 1,914 اختبار تنقيح وأن Stream-1 Mini اجتاز 88.2%؛ ولم نعد إنتاج ذلك.",
          "**السرعة.** لم نجد رقمًا يمكننا التحقق منه على عتادك.",
          "**العمل دون اتصال.** لم نشغّل التطبيق بلا شبكة ولم نراقب حركته."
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
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac وWindows وLinux وiOS وAndroid",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق المصدر",
            "الفرق الأساسي": "متاح أيضًا على الهواتف وLinux"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "أداة إملاء خفيفة تشمل Linux"
          },
          {
            "التطبيق": "[VoiceTypr](/ar/power-local-llm/voicetypr-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "دفعة واحدة / AGPL-3.0",
            "الفرق الأساسي": "ترخيص مدفوع مع فترة تجربة"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الأساسي": "يركّز على نصوص الاجتماعات وملخصاتها"
          }
        ],
        "note": "تحقّق من السعر والترخيص في صفحة كل تطبيق؛ لم نختبرها مقارنة بـWhisperstream."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "بأي لغات يمكنني الإملاء؟",
            "a": "يذكر الموقع 39 لغة منها العربية والإنجليزية والفرنسية والألمانية. في التثبيت الجديد يكون Cohere Transcribe 2 Nano هو الافتراضي للغاته الـ14 ومنها العربية؛ واستخدم لغة واحدة في كل تسجيل."
          },
          {
            "q": "هل أحتاج إلى مفتاح ترخيص على حاسوب ثانٍ؟",
            "a": "لا. يقول الموقع إنه لا يوجد مفتاح ترخيص ولا حدّ لعدد الأجهزة."
          },
          {
            "q": "هل تصوغ النسخة المجانية ملاحظات الاجتماعات محليًا؟",
            "a": "نعم، لكن فقط بالنموذج Customizable (Gemma) الذي يُنزَّل عند اختياره. ولا يصوغ النموذج الافتراضي Stream-1 Mini ملاحظات."
          },
          {
            "q": "هل يجب أن أخبر الآخرين بأنني أسجّل اجتماعًا؟",
            "a": "حيث يشترط القانون ذلك نعم، وهذه مسؤوليتك. وهذا ليس استشارة قانونية. ويذكّرك التطبيق مرة قبل أول اجتماع."
          },
          {
            "q": "هل توجد نسخة لنظام Linux أو iPhone أو Android؟",
            "a": "لا توجد نسخة مذكورة؛ تقتصر المصادر على Windows وأجهزة Mac بمعالج Apple silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدّم Whisperstream خيارًا مجانيًا غنيًا بالميزات للذكاء الاصطناعي المحلي في الإملاء على Windows وأجهزة Mac بمعالج Apple silicon، بشيفرة يمكن قراءتها وملاحظات اجتماعات. وينبغي موازنة نموذج البريد الإلكتروني قبل المثبّت الرسمي، وإعدادات السجل على Windows، وتعرّفًا على الكلام يصفه ملف README بأنه يعمل على المعالج المركزي، ووصف المطوّر له بأنه مشروع أوقات فراغ. لم تُختبر الدقة ولا السرعة هنا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Whisperstream](https://whisperstream.io) و[سجل التغييرات](https://whisperstream.io/changelog)، قُرئا في 25 ديسمبر 2026.",
          "[شروط الاستخدام](https://whisperstream.io/terms) و[إشعار خصوصية الموقع](https://whisperstream.io/privacy-website)، قُرئا في 25 ديسمبر 2026.",
          "[سياسة خصوصية التطبيق](https://whisperstream.io/privacy) و[التوثيق](https://whisperstream.io/docs)، قُرئا في 25 ديسمبر 2026.",
          "[المستودع وملف README](https://github.com/lanreal-io/whisperstream)، قُرئا في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review) — إملاء على الحاسوب والهاتف.",
          "[مراجعة Handy](/ar/power-local-llm/handy-review) — تحويل مجاني للكلام إلى نص دون اتصال.",
          "[مراجعة VoiceTypr](/ar/power-local-llm/voicetypr-review) — تطبيق إملاء بدفعة واحدة.",
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review) — ملاحظات اجتماعات محلية.",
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
    "title": "Whisperstream：免费安装程序会向你索要什么",
    "seoTitle": "Whisperstream：免费安装程序会向你索要什么",
    "intro": "Whisperstream 是多伦多公司 [Lanreal Technologies Inc.](https://whisperstream.io/about) 推出的免费语音输入与会议记录应用，支持 Windows 和 Apple silicon Mac。按住快捷键说话，文字就会输入到当前窗口。本文依据官方网站、法律文本、文档和[源代码仓库](https://github.com/lanreal-io/whisperstream)整理，均于2026年12月25日查阅；PromptQuorum 没有安装或测试过 Whisperstream。",
    "metaDescription": "Whisperstream 评测：免费开源的 GPL 语音输入应用，支持 Windows 和 Mac，语音识别在本机完成。官方安装程序会先要求填写姓名和邮箱。本页整理系统要求、默认设置与注意事项。",
    "twitterDescription": "Whisperstream 免费开源，语音识别在本机完成。下载官方安装程序前需要填写姓名和邮箱。",
    "audience": "想用本地 AI 做语音输入或会议记录，并想知道安装程序会索要什么、哪些内容在本机运行、哪些可能上网的 Windows 和 Mac 用户。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whisperstream 评测",
    "targetKeywords": [
      "whisperstream 评测",
      "whisperstream 下载",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream 隐私",
      "免费离线语音输入软件"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Whisperstream 是一款 GPL-3.0 的免费语音输入软件，在你的 Windows 电脑或 Apple silicon Mac 上把语音转成文字（据开发者介绍）。** **下载官方安装程序之前，网站会要求填写姓名或公司名和邮箱；从源代码自行构建则无需填写。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Whisperstream 能离线使用吗？",
        "answer": "开发者称语音识别可以：模型下载完成后无需联网即可运行。应用仍会联网下载模型、大约每天检查一次更新，以及在你开启时使用云端润色或云端会议记录。",
        "bullets": [
          "提供39种听写语言。",
          "说话时就能显示文字（Live Preview）。",
          "Meetings 功能在本机录制通话并区分说话人。",
          "Lockdown Mode 可关闭云端模型。"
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
        "label": "安装 Whisperstream 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Whisperstream 是什么",
        "anchor": "what-it-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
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
            "text": "Whisperstream 是一款免费开源应用，把你说的话输入到其他程序里，并能为录制的会议生成笔记。"
          },
          {
            "type": "plain-terms",
            "text": "存放在电脑上的模型把声音转成文字，是否把文字发送到云服务由你自己开启。"
          }
        ],
        "items": [
          "维护情况：我们看到的最新代码改动日期为2026年12月20日，最近的发布提交是 2.2.1（2026年12月15日）；公开更新日志只到 2.2。",
          "语音模型：Cohere Transcribe 2、NVIDIA Parakeet 和 Qwen3 ASR；README 称转写在 CPU 上运行。",
          "价格与许可证：免费，无需账号或激活，GPL-3.0。",
          "开发者：Lanreal Technologies Inc.，加拿大多伦多。",
          "1.6.x 及更早版本为付费版；2.0（2026年10月25日）起开源。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据 Whisperstream 网站、法律文本、文档和代码仓库整理，查阅日期为2026年12月25日。PromptQuorum 没有安装、运行或测量该应用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Whisperstream 之前",
        "content": "**下载免费，但官方安装程序并非匿名获取：请决定是否提供邮箱，还是自行构建。**",
        "items": [
          "首页没有重点说明：根据[网站隐私声明](https://whisperstream.io/privacy-website)，官方安装程序需要姓名或公司名和邮箱，Lanreal 会用它们发邮件询问使用体验，可以退订。[使用条款](https://whisperstream.io/terms)还提到国家，而隐私声明称表单已不再询问。",
          "需要检查的默认设置：[历史记录说明](https://whisperstream.io/docs/data/transcript-history)显示，转写保存在 Windows 上默认开启、Mac 上默认关闭；开启保存后音频也会保存，除非更改，否则保留7天。",
          "已知限制：README 称转写在 CPU 上运行。有用户[请求支持 GPU](https://github.com/lanreal-io/whisperstream/issues/21)，查阅时该请求仍未关闭。",
          "注意：[README](https://github.com/lanreal-io/whisperstream) 称这是业余时间维护的项目，不承诺支持或修复。",
          "替代方案：[Superwhisper](/zh/power-local-llm/superwhisper-review)、[Handy](/zh/power-local-llm/handy-review) 或 [VoiceTypr](/zh/power-local-llm/voicetypr-review)。",
          "本页补充：安装表单、历史记录默认值和系统要求集中在一处。"
        ],
        "note": "查阅于2026年12月25日；PromptQuorum 没有提交表单，也没有安装 Whisperstream。"
      },
      "overview": {
        "id": "what-it-is",
        "title": "Whisperstream 是什么",
        "content": [
          "**Whisperstream 是按快捷键听写的桌面应用：按住时录音，在本机转写，然后把文字插入当前窗口。** 可选的 AI 步骤能在插入前去掉语气词并应用口头更正，默认关闭。",
          "开发者提供两个自研润色模型 Stream-1 Mini 和较大的 Stream-1，均通过 llama.cpp 运行。也可以连接 Ollama、用你自己账号的云服务，或 OpenAI 兼容服务。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**带签名的官方安装程序需在 whisperstream.io 填写申请表后下载；GitHub 上的源代码无需填表。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "[从 whisperstream.io 下载](https://whisperstream.io)，适用于 Windows 10/11（64位）的安装程序"
          },
          {
            "项目": "Mac",
            "获取方式": "[下载 Mac 版](https://whisperstream.io)，Apple silicon 磁盘映像"
          },
          {
            "项目": "源代码",
            "获取方式": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream)，需自行构建；无自动更新"
          },
          {
            "项目": "价格",
            "获取方式": "免费，当前版本未列付费方案"
          },
          {
            "项目": "官网",
            "获取方式": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[应用隐私政策](https://whisperstream.io/privacy)和[网站隐私声明](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "GitHub 仓库没有发布版下载文件；开发者让用户从官网获取安装程序。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**听写本身不需要显卡；主要在开启本地润色时才需要关注内存。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "来源说明": "64位（x64）Windows 10 或 11；可在 CPU 上运行"
          },
          {
            "项目": "Mac",
            "来源说明": "Apple silicon，macOS 14 或更高；不支持 Intel Mac"
          },
          {
            "项目": "Mac 会议音频",
            "来源说明": "录制电脑声音需要 macOS 14.2 或更高"
          },
          {
            "项目": "本地润色内存",
            "来源说明": "默认模型建议至少 4 GB，Customizable 模型建议 8 GB"
          },
          {
            "项目": "语音模型下载",
            "来源说明": "默认的 Cohere Transcribe 2 Nano 约 750 MB（Mac 为 585 MB），Windows 上的 Cohere Transcribe 2 最大 3.2 GB"
          },
          {
            "项目": "网络",
            "来源说明": "下载、检查更新和可选云功能需要联网"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下各项均来自开发者，均未经测试。**"
        ],
        "items": [
          "**按应用定风格。** 识别当前应用或网站并选择对应润色风格，也可自己写提示词。",
          "**词典。** 添加人名和术语，让输出拼写符合要求。",
          "**Meetings。** 麦克风和电脑声音分轨录制并区分说话人，笔记可用 Gemma 在本地起草，或用你批准的云端模型。",
          "**导入音频。** 支持 MP3、M4A、FLAC 和 OGG。",
          "**Agent Speak。** 收听 Claude Code 和 Codex 的回复并用语音作答。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[应用隐私政策](https://whisperstream.io/privacy)称音频在你的设备上转写且从不上传，README 称没有遥测或分析。** 模型从 Hugging Face 等公共站点下载，官方安装版大约每天检查一次带签名的更新。",
          "云端润色和云端会议记录需主动开启，据开发者称，发送的是文本而不是音频，接收方是你配置的服务商。会议页面提醒，在 Gemini 免费层级下，Google 可能使用并审阅你发送的内容。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发者的说明，并非审计结果。PromptQuorum 没有检查网络流量，也没有审查代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**Windows 或 Apple silicon 用户**，想要在本机识别语音的免费听写工具。",
          "**需要记录通话的人**，希望录音和说话人标记留在自己电脑上。",
          "**开发者**，想用语音回复编程代理。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确率。** 开发者在[自家基准测试](https://whisperstream.io/stream-1-benchmark)中称 Stream-1 在1,914项润色测试中通过92.5%，Stream-1 Mini 通过88.2%；我们没有复现。",
          "**速度。** 未找到可在你硬件上核实的速度数据。",
          "**离线表现。** 我们没有在断网状态下运行，也没有观察其流量。"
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
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac、Windows、Linux、iOS、Android",
            "价格／许可证": "免费增值／闭源",
            "主要区别": "手机和 Linux 上也可用"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "包含 Linux 的轻量听写工具"
          },
          {
            "应用": "[VoiceTypr](/zh/power-local-llm/voicetypr-review)",
            "平台": "Mac、Windows",
            "价格／许可证": "一次性付费／AGPL-3.0",
            "主要区别": "带试用期的付费许可"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "侧重会议转写和摘要"
          }
        ],
        "note": "请在各应用页面核对价格和许可证；我们没有将它们与 Whisperstream 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以用哪些语言听写？",
            "a": "官网列出39种，包括中文、英语、法语、德语和日语。新安装时，Cohere Transcribe 2 Nano 是其支持的14种语言（含中文）的默认模型；每段录音请只用一种语言。"
          },
          {
            "q": "第二台电脑需要许可证密钥吗？",
            "a": "不需要。官网称没有许可证密钥，也没有设备数量限制。"
          },
          {
            "q": "免费版能在本地生成会议笔记吗？",
            "a": "可以，但需要选择时下载的 Customizable（Gemma）模型。默认的 Stream-1 Mini 不会生成笔记。"
          },
          {
            "q": "录制会议需要告知对方吗？",
            "a": "在法律要求的地区需要，这是你的责任。本文不构成法律建议。应用会在首次会议前提醒一次。"
          },
          {
            "q": "有 Linux、iPhone 或 Android 版本吗？",
            "a": "没有列出；来源只提到 Windows 和 Apple silicon Mac。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Whisperstream 是 Windows 和 Apple silicon Mac 上功能丰富的免费本地 AI 听写选择，源代码可查看，并带会议记录功能。需要权衡的是官方安装程序前的邮箱表单、Windows 上的历史记录默认值、README 称在 CPU 上运行的语音识别，以及开发者称其为业余项目。本文未测试准确率和速度。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Whisperstream 官网](https://whisperstream.io)和[更新日志](https://whisperstream.io/changelog)，2026年12月25日查阅。",
          "[使用条款](https://whisperstream.io/terms)和[网站隐私声明](https://whisperstream.io/privacy-website)，2026年12月25日查阅。",
          "[应用隐私政策](https://whisperstream.io/privacy)和[文档](https://whisperstream.io/docs)，2026年12月25日查阅。",
          "[代码仓库与 README](https://github.com/lanreal-io/whisperstream)，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Superwhisper 评测](/zh/power-local-llm/superwhisper-review) — 电脑与手机上的听写。",
          "[Handy 评测](/zh/power-local-llm/handy-review) — 免费离线语音转文字。",
          "[VoiceTypr 评测](/zh/power-local-llm/voicetypr-review) — 一次性付费听写应用。",
          "[Meetily 评测](/zh/power-local-llm/meetily-review) — 本地会议记录。",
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
    "title": "Whisperstream: 무료 설치 파일이 요구하는 정보",
    "seoTitle": "Whisperstream: 무료 설치 파일이 요구하는 정보",
    "intro": "Whisperstream은 토론토의 [Lanreal Technologies Inc.](https://whisperstream.io/about)가 만든 Windows 및 Apple silicon Mac용 무료 받아쓰기·회의록 앱입니다. 단축키를 누른 채 말하면 사용 중인 창에 글자가 입력됩니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, 법적 문서, 문서 자료, [소스 코드 저장소](https://github.com/lanreal-io/whisperstream)를 바탕으로 하며, PromptQuorum은 Whisperstream을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Whisperstream 소개: Windows와 Mac용 무료 GPL 받아쓰기 앱으로 음성 인식은 내 컴퓨터에서 처리합니다. 공식 설치 파일은 이름과 이메일을 먼저 요구합니다.",
    "twitterDescription": "Whisperstream은 무료 오픈소스이며 음성 인식은 내 컴퓨터에서 처리합니다. 공식 설치 파일 전에 이름과 이메일을 입력해야 합니다.",
    "audience": "받아쓰기나 회의록에 로컬 AI를 쓰려는 Windows·Mac 사용자 중 설치 파일이 무엇을 요구하는지, 무엇이 기기에서 실행되고 무엇이 온라인으로 나가는지 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whisperstream 리뷰",
    "targetKeywords": [
      "whisperstream 리뷰",
      "whisperstream 다운로드",
      "whisperstream mac",
      "whisperstream windows",
      "whisperstream github",
      "whisperstream 개인정보",
      "무료 오프라인 받아쓰기 앱"
    ],
    "current_models_mentioned": [
      "Cohere Transcribe 2",
      "Parakeet",
      "Qwen3 ASR",
      "Stream-1",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Whisperstream은 Windows PC나 Apple silicon Mac에서 음성을 글자로 바꾸는 GPL-3.0 무료 받아쓰기 소프트웨어입니다(개발사 설명).** **공식 설치 파일을 내려받기 전에 웹사이트가 이름 또는 회사명과 이메일 주소를 요청합니다. 소스에서 직접 빌드하면 이 양식이 필요 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Whisperstream은 오프라인에서 작동합니까?",
        "answer": "개발사에 따르면 음성 인식은 그렇습니다. 모델을 내려받은 뒤에는 인터넷 없이 실행됩니다. 다만 모델 다운로드, 하루 한 번 정도의 업데이트 확인, 그리고 사용을 켠 경우 클라우드 다듬기나 클라우드 회의록에는 연결합니다.",
        "bullets": [
          "받아쓰기 언어는 39개입니다.",
          "말하는 동안 글자가 나타날 수 있습니다(Live Preview).",
          "Meetings는 통화를 녹음하고 기기에서 화자를 구분합니다.",
          "Lockdown Mode는 클라우드 모델을 끕니다."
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
        "label": "Whisperstream 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Whisperstream이란",
        "anchor": "what-it-is"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "시스템 요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "자료로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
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
            "text": "Whisperstream은 말한 내용을 다른 프로그램에 입력하고 녹음한 회의에서 노트를 만들 수 있는 무료 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "컴퓨터에 저장된 모델이 음성을 글자로 바꾸며, 글자를 클라우드 서비스로 보내려면 직접 켜야 합니다."
          }
        ],
        "items": [
          "유지보수: 확인한 가장 최근 코드 변경은 2026년 12월 20일이며, 최신 릴리스 커밋은 2.2.1(2026년 12월 15일)입니다. 공개 변경 내역은 2.2까지입니다.",
          "음성 모델: Cohere Transcribe 2, NVIDIA Parakeet, Qwen3 ASR이며, README에 따르면 음성 변환은 CPU에서 실행됩니다.",
          "가격과 라이선스: 무료, 계정·활성화 불필요, GPL-3.0.",
          "개발사: Lanreal Technologies Inc., 캐나다 토론토.",
          "1.6.x까지는 유료판이었고 2.0(2026년 10월 25일)부터 오픈소스가 되었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2026년 12월 25일에 확인한 웹사이트, 법적 문서, 문서 자료, 저장소를 바탕으로 합니다. PromptQuorum은 앱을 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Whisperstream 설치 전에",
        "content": "**다운로드는 무료이지만 공식 설치 파일은 익명으로 받을 수 없습니다. 이메일을 제공할지 직접 빌드할지 정하십시오.**",
        "items": [
          "홈페이지에서 앞세우지 않는 점: [웹사이트 개인정보 안내](https://whisperstream.io/privacy-website)에 따르면 공식 설치 파일에는 이름 또는 회사명과 이메일이 필요하며, Lanreal은 이를 이용해 사용 경험을 묻는 메일을 보냅니다. 수신 거부가 가능합니다. [이용약관](https://whisperstream.io/terms)은 국가도 언급하지만, 개인정보 안내는 양식이 더 이상 국가를 묻지 않는다고 합니다.",
          "확인할 기본 설정: [기록 안내서](https://whisperstream.io/docs/data/transcript-history)에 따르면 받아쓰기 저장은 Windows에서 켜짐, Mac에서 꺼짐이며, 저장을 켜면 음성도 저장되고 변경하지 않으면 7일간 보관됩니다.",
          "알려진 한계: README에 따르면 음성 변환은 CPU에서 실행됩니다. 한 사용자가 [GPU 지원을 요청](https://github.com/lanreal-io/whisperstream/issues/21)했으며 확인 시점에 열려 있었습니다.",
          "주의: [README](https://github.com/lanreal-io/whisperstream)는 여가 시간에 하는 프로젝트이며 지원이나 수정을 약속하지 않는다고 밝힙니다.",
          "대안: [Superwhisper](/ko/power-local-llm/superwhisper-review), [Handy](/ko/power-local-llm/handy-review) 또는 [VoiceTypr](/ko/power-local-llm/voicetypr-review).",
          "이 페이지가 더하는 것: 설치 양식, 기록 기본값, 요구 사항을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 양식을 제출하지 않았고 Whisperstream을 설치하지 않았습니다."
      },
      "overview": {
        "id": "what-it-is",
        "title": "Whisperstream이란",
        "content": [
          "**Whisperstream은 단축키로 받아쓰는 데스크톱 앱입니다. 누르고 있는 동안 녹음하고 컴퓨터에서 변환한 뒤 활성 창에 글자를 넣습니다.** 선택 기능인 AI 단계는 삽입 전에 군말을 없애고 말로 한 정정을 반영하며 기본값은 꺼짐입니다.",
          "개발사는 자체 다듬기 모델인 Stream-1 Mini와 더 큰 Stream-1을 제공하며 둘 다 llama.cpp로 실행됩니다. Ollama, 본인 계정의 클라우드 서비스, OpenAI 호환 서비스에도 연결할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**서명된 공식 설치 파일은 whisperstream.io에서 신청 양식을 작성한 뒤 받습니다. GitHub의 소스 코드는 양식이 필요 없습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[whisperstream.io에서 다운로드](https://whisperstream.io), Windows 10/11(64비트)용 설치 파일"
          },
          {
            "항목": "Mac",
            "받는 방법": "[Mac용 다운로드](https://whisperstream.io), Apple silicon용 디스크 이미지"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[lanreal-io/whisperstream](https://github.com/lanreal-io/whisperstream), 직접 빌드, 자동 업데이트 없음"
          },
          {
            "항목": "가격",
            "받는 방법": "무료, 현재 버전에는 유료 요금제가 없습니다"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[whisperstream.io](https://whisperstream.io)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[앱 처리방침](https://whisperstream.io/privacy)과 [웹사이트 개인정보 안내](https://whisperstream.io/privacy-website)"
          }
        ],
        "note": "GitHub 저장소에는 릴리스 다운로드 파일이 없으며, 개발사는 설치 파일을 공식 사이트에서 받도록 안내합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "시스템 요구 사항",
        "content": [
          "**받아쓰기에는 그래픽 카드가 필요 없습니다. 메모리는 주로 로컬 다듬기를 켤 때 중요합니다.**"
        ],
        "columns": [
          "항목",
          "자료에 나온 내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "자료에 나온 내용": "64비트(x64) Windows 10 또는 11, CPU에서 작동"
          },
          {
            "항목": "Mac",
            "자료에 나온 내용": "Apple silicon, macOS 14 이상, Intel Mac 미지원"
          },
          {
            "항목": "Mac의 회의 오디오",
            "자료에 나온 내용": "컴퓨터 소리 녹음에는 macOS 14.2 이상 필요"
          },
          {
            "항목": "로컬 다듬기 메모리",
            "자료에 나온 내용": "기본 모델은 4 GB 이상, Customizable 모델은 8 GB 이상 권장"
          },
          {
            "항목": "음성 모델 다운로드",
            "자료에 나온 내용": "기본 Cohere Transcribe 2 Nano 약 750 MB(Mac 585 MB), Windows의 Cohere Transcribe 2는 최대 3.2 GB"
          },
          {
            "항목": "인터넷",
            "자료에 나온 내용": "다운로드, 업데이트 확인, 선택 클라우드 기능에 필요"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인된 기능",
        "content": [
          "**아래 항목은 모두 개발사 설명이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**앱별 스타일.** 사용 중인 앱이나 사이트를 인식해 맞는 다듬기 방식을 고르며 직접 프롬프트를 쓸 수도 있습니다.",
          "**사전.** 이름과 용어를 추가해 원하는 표기로 출력합니다.",
          "**Meetings.** 마이크와 컴퓨터 소리를 별도 채널로 녹음하고 화자를 구분하며, 노트는 Gemma로 로컬에서 또는 승인한 클라우드 모델로 작성합니다.",
          "**오디오 가져오기.** MP3, M4A, FLAC, OGG를 지원합니다.",
          "**Agent Speak.** Claude Code와 Codex의 답을 듣고 음성으로 답합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[앱 개인정보 처리방침](https://whisperstream.io/privacy)은 음성이 기기에서 변환되며 업로드되지 않는다고 하며, README는 원격 측정이나 분석이 없다고 밝힙니다.** 모델은 Hugging Face 같은 공개 호스트에서 받고, 공식 설치 버전은 하루 한 번 정도 서명된 업데이트를 확인합니다.",
          "클라우드 다듬기와 클라우드 회의록은 직접 켜야 하며, 개발사에 따르면 음성이 아닌 텍스트를 설정한 제공업체로 보냅니다. 회의 안내 페이지는 Gemini 무료 등급에서는 Google이 보낸 내용을 이용하고 검토할 수 있다고 경고합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 확인하거나 코드를 검토하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "어떤 분께 맞는가",
        "items": [
          "**Windows나 Apple silicon 사용자** 중 기기에서 인식하는 무료 받아쓰기를 원하는 분.",
          "**통화 내용을 기록하는 분** 중 녹음과 화자 표시를 자기 컴퓨터에 두려는 분.",
          "**개발자** 중 코딩 에이전트에 음성으로 답하려는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도.** 개발사는 [자체 벤치마크](https://whisperstream.io/stream-1-benchmark)에서 1,914개 다듬기 테스트 중 Stream-1이 92.5%, Stream-1 Mini가 88.2%를 통과했다고 밝힙니다. 저희는 재현하지 않았습니다.",
          "**속도.** 사용자의 하드웨어에서 확인할 수 있는 수치는 찾지 못했습니다.",
          "**오프라인 동작.** 네트워크를 끊고 실행하거나 트래픽을 관찰하지 않았습니다."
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
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Windows, Linux, iOS, Android",
            "가격/라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "휴대전화와 Linux도 지원"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "무료 / MIT",
            "주요 차이": "Linux를 포함한 가벼운 받아쓰기 도구"
          },
          {
            "앱": "[VoiceTypr](/ko/power-local-llm/voicetypr-review)",
            "플랫폼": "Mac, Windows",
            "가격/라이선스": "일회성 결제 / AGPL-3.0",
            "주요 차이": "체험 기간이 있는 유료 라이선스"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "부분 유료 / MIT",
            "주요 차이": "회의 변환과 요약에 집중"
          }
        ],
        "note": "가격과 라이선스는 각 앱 페이지에서 확인하십시오. Whisperstream과 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어로 받아쓸 수 있습니까?",
            "a": "네. 공식 언어 표에서 한국어는 Qwen3 ASR과 Cohere를 지원하며, 새로 설치하면 Cohere Transcribe 2 Nano가 기본값입니다. 녹음 한 번에는 한 언어만 사용하십시오."
          },
          {
            "q": "두 번째 컴퓨터에 라이선스 키가 필요합니까?",
            "a": "아닙니다. 공식 사이트는 라이선스 키도 기기 수 제한도 없다고 밝힙니다."
          },
          {
            "q": "무료 버전으로 회의록을 로컬에서 만들 수 있습니까?",
            "a": "가능하지만 선택할 때 내려받는 Customizable(Gemma) 모델이 필요합니다. 기본 Stream-1 Mini는 노트를 만들지 않습니다."
          },
          {
            "q": "회의를 녹음한다고 알려야 합니까?",
            "a": "법에서 요구하는 곳에서는 그렇고, 이는 사용자의 책임입니다. 이는 법률 자문이 아닙니다. 앱은 첫 회의 전에 한 번 안내합니다."
          },
          {
            "q": "Linux, iPhone, Android 버전이 있습니까?",
            "a": "표시된 버전이 없습니다. 자료는 Windows와 Apple silicon Mac만 언급합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Whisperstream은 Windows와 Apple silicon Mac에서 쓰는 기능이 풍부한 무료 로컬 AI 받아쓰기 선택지로, 소스 코드를 읽을 수 있고 회의록 기능도 포함합니다. 공식 설치 파일 앞의 이메일 양식, Windows의 기록 기본값, README가 CPU에서 실행된다고 설명하는 음성 인식, 개발사가 여가 프로젝트라고 설명하는 점을 따져 보십시오. 정확도와 속도는 여기서 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Whisperstream 웹사이트](https://whisperstream.io)와 [변경 내역](https://whisperstream.io/changelog), 2026년 12월 25일 확인.",
          "[이용약관](https://whisperstream.io/terms)과 [웹사이트 개인정보 안내](https://whisperstream.io/privacy-website), 2026년 12월 25일 확인.",
          "[앱 개인정보 처리방침](https://whisperstream.io/privacy)과 [문서](https://whisperstream.io/docs), 2026년 12월 25일 확인.",
          "[저장소와 README](https://github.com/lanreal-io/whisperstream), 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review) — 데스크톱과 휴대전화 받아쓰기.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review) — 무료 오프라인 음성 인식.",
          "[VoiceTypr 리뷰](/ko/power-local-llm/voicetypr-review) — 일회성 결제 받아쓰기 앱.",
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 로컬 회의록.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
