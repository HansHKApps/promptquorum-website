// Yogurt Review. Slug: yogurt-review. Sources read 2026-12-25, no hands-on testing: yogurt.so/privacy, /security, /terms, GitHub README, releases API (v0.3.125), issue tracker.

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
    "originalSource": "https://yogurt.so",
    "nugget": {
      "angle": "meeting notes processed on your own computer, with questions across all meetings",
      "fact": "Yogurt records calls without a bot, transcribes and summarizes on the user’s computer and answers questions across meetings with links to the source, per the maker.",
      "sourceUrl": "https://github.com/FrigadeHQ/yogurt#readme",
      "readDate": "2027-01-01"
    },
    "title": "Yogurt Review: Meeting Notes That Stay on Your Computer",
    "seoTitle": "Yogurt Review: Meeting Notes That Stay on Your Computer",
    "intro": "[Yogurt](https://yogurt.so) is a free, open-source meeting notes app from Frigade, Inc. of San Francisco that records calls without a bot and, per its maker, transcribes and summarizes on your own computer. The latest release, version 0.3.128, is dated 29 December 2026. The website, policies and code repository were read on 1 January 2027.",
    "metaDescription": "Yogurt records calls with no bot and, per its maker, transcribes and summarizes on your computer. Free and MIT-licensed for Mac, Windows and Linux.",
    "twitterDescription": "Yogurt: free meeting notes on your own computer, with questions answered across all your meetings.",
    "audience": "People who want meeting notes without a cloud bot and need to know what Yogurt requires, when it connects to the internet and what connected AI apps can read.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "yogurt review",
    "targetKeywords": [
      "yogurt review",
      "yogurt meeting notes",
      "yogurt so app",
      "local ai meeting notes",
      "open source granola alternative",
      "meeting notes without a bot",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Yogurt records your calls with no bot joining and, per its maker, transcribes and summarizes them on your own computer, free under the MIT licence.** You can then ask questions across your meetings, with links to the source; it runs on Mac, Windows and Linux.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Yogurt fully local?",
        "answer": "According to Frigade, recording, transcription, summaries and questions run on your computer and work offline once the models are downloaded. The app still goes online for model downloads, update checks and the optional calendar link, Granola import and share links.",
        "bullets": [
          "Free, with no account and, per the project, no telemetry.",
          "Needs at least 8 GB of memory.",
          "AI-app access through a local MCP server is off by default."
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
        "label": "Before You Install Yogurt",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Yogurt?",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Yogurt",
        "anchor": "setup"
      },
      {
        "label": "Features Stated by the Project",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Limits to Know",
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
            "text": "Yogurt is a desktop app that records your calls and microphone and turns them into transcripts, summaries and searchable notes with AI models on your own machine."
          },
          {
            "type": "plain-terms",
            "text": "No bot joins your call. Your computer listens, writes the text and summarizes it, according to the maker."
          }
        ],
        "items": [
          "Maintenance: version 0.3.128 was released on 29 December 2026.",
          "Licence and price: MIT, free, no account.",
          "Maker: Frigade, Inc., San Francisco.",
          "Online: model downloads, update checks, and calendar link, Granola import or share links if you use them.",
          "AI apps: access is off until you turn it on in Settings. A connected app may send what it reads to its own online model."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the project’s website, privacy policy, terms and repository."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Yogurt",
        "content": "**Two things deserve a look before you install: what happens if you connect an AI app, and the fact that nobody on the call is told you are recording.**",
        "items": [
          "AI-app access: the [security page](https://yogurt.so/security) says the connection has no per-app password and, while it is on, any app running under your user account can read meetings, transcripts, saved audio and attendees’ names and emails.",
          "Recording consent: the [terms](https://yogurt.so/terms) say telling people and getting consent where required is your responsibility.",
          "Known problems, as user reports: an [open issue](https://github.com/FrigadeHQ/yogurt/issues/268) says call audio cannot be heard on one computer. It was open on 1 January 2027.",
          "Windows: the [README](https://github.com/FrigadeHQ/yogurt#readme) says a blue Windows warning can appear for new versions and that the installer is signed by Frigade Inc.; check the publisher before running it.",
          "Alternatives: [Meetily](/power-local-llm/meetily-review) if you already use Ollama, [Anarlog](/power-local-llm/anarlog-review) for a note-first editor, [Muesli](/power-local-llm/muesli-review) if you only need a Mac app."
        ],
        "note": "Issue reports are users’ accounts, not confirmed defects. This is not legal advice."
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "What Is Yogurt?",
        "content": [
          "**Yogurt records your microphone and the sound playing on your computer, then transcribes and summarizes the meeting on the same machine.** The website calls it a free, open-source alternative to Granola, Otter and Fireflies and says it is backed by Y Combinator. The code is at [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt).",
          "Per the [README](https://github.com/FrigadeHQ/yogurt#readme), Cohere Transcribe 2 Nano is the first choice for 14 languages, including English, German, French, Japanese, Korean, Chinese and Arabic; Parakeet covers 16 other European languages and Whisper the rest. Summaries use a local open-weight model from the Gemma 4, gpt-oss or Qwen3 families through llama.cpp."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Yogurt is a free download for Mac, Windows and Linux; an iPhone and Apple Watch app is in public beta.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac",
            "How to get it": "[Apple Silicon download](https://github.com/FrigadeHQ/yogurt/releases/latest), macOS 14.4 or newer"
          },
          {
            "Option": "Windows",
            "How to get it": "[64-bit installer](https://github.com/FrigadeHQ/yogurt/releases/latest), Windows 10 version 2004 or newer"
          },
          {
            "Option": "Linux",
            "How to get it": "[64-bit AppImage](https://github.com/FrigadeHQ/yogurt/releases/latest), Ubuntu 22.04 or newer"
          },
          {
            "Option": "Website",
            "How to get it": "[yogurt.so](https://yogurt.so)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub repository](https://github.com/FrigadeHQ/yogurt), MIT"
          }
        ],
        "note": "The README asks for at least 8 GB of memory on every platform. It says a graphics card is not needed and that 16 GB or more usually allows a larger notes model. The release files are about 204 MB (Mac), 444 MB (Windows) and 578 MB (Linux); AI models are downloaded on top."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Yogurt",
        "content": [
          "**Install, let it download its models, and record.**"
        ],
        "numberedItems": [
          "Download the installer for your system from [GitHub releases](https://github.com/FrigadeHQ/yogurt/releases/latest); on a Mac you can also run `brew install yogurt`.",
          "Open it and let setup download the transcription model, then the notes model for your computer.",
          "For languages other than English, choose the language under Settings → Recording & notes.",
          "Tell the others, then start recording; notes and summary follow."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Project",
        "content": [
          "**These are the project’s own descriptions.**"
        ],
        "items": [
          "**Live transcripts** of calls, plus writing up a meeting afterwards on computers too slow to do it live.",
          "**Dictation** into other apps with a keyboard shortcut (Mac and Windows).",
          "**Speaker names** from Zoom, Teams and Google Meet, and voice-based speaker labels for in-person meetings.",
          "**Languages:** English by default; the README lists 99 spoken languages to choose from and an Auto mode.",
          "**Ask:** questions across one meeting, a folder or all meetings, with links to the source.",
          "**Upload:** MP3, M4A or WAV files can be turned into notes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**After a call.** Ask \"what did we decide about pricing?\" across one meeting, a folder or all meetings.",
          "**Existing recordings.** Upload an MP3, M4A or WAV file to get notes.",
          "**Dictation.** On Mac and Windows, press the shortcut, talk and press it again to type into any app."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Recording before setup ends.** The README says recording works once setup finishes; notes and questions need the notes model.",
          "**Expecting other languages by default.** Spoken language is English until you change it.",
          "**Crash while summarizing on some AMD graphics.** A user [reports](https://github.com/FrigadeHQ/yogurt/issues/499) it on a Radeon 680M (open)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy, last updated 14 December 2026, says recordings, transcripts and notes stay on your device and that the app has no accounts, ads or analytics software.** It goes online to download models from Hugging Face and GitHub (some from Apple on Apple devices), to check for updates about once a day, and for a calendar link, a Granola import, iPhone sync over your own network or a share link.",
          "A share link is the one case where meeting content reaches Frigade’s server. Per the [policy](https://yogurt.so/privacy), the copy is encrypted on your device and the key stays in the link; anyone with the full link can read it. Links last up to 30 days at a time."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. The website itself uses Vercel Web Analytics."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits to Know",
        "items": [
          "**Accuracy.** The maker says it is close to cloud transcription and that smaller models on slow computers make more mistakes.",
          "**Calendar on Windows and Linux.** The README says you connect it with a private calendar link.",
          "**Skip it for regulated records in share links:** the terms forbid sharing patient records covered by HIPAA that way.",
          "**Age.** The policy and terms say the app is not meant for people under 16."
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
            "Price / license": "Free community edition (MIT) / paid Pro",
            "Key difference": "Summaries through a local Ollama model"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "MIT app / paid cloud plan",
            "Key difference": "Note-first editor, formerly Hyprnote"
          },
          {
            "App": "[Muesli](/power-local-llm/muesli-review)",
            "Platforms": "Mac",
            "Price / license": "Free / MIT",
            "Key difference": "Mac-only dictation and meeting transcription"
          }
        ],
        "note": "Check each project’s current licence and price."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does a bot join my meetings?",
            "a": "No. Per the README, Yogurt records your microphone and computer sound, so tell the others yourself."
          },
          {
            "q": "Does Yogurt train AI on my meetings?",
            "a": "The maker says no: the models run on your computer and do not learn from your meetings."
          },
          {
            "q": "Can I delete what Yogurt stored?",
            "a": "Yes. The data sits in one folder on your computer; the security page says removing the app keeps it until you delete that folder."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Yogurt fits people who want free meeting notes processed on their own computer and are comfortable with a young, fast-moving project. Leave AI-app access off unless you need it, tell participants before recording, and check transcripts that matter against the audio. It is not a fit if you need tested accuracy figures or an audited privacy claim."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Yogurt website](https://yogurt.so), read 1 January 2027.",
          "[Privacy policy](https://yogurt.so/privacy), updated 14 December 2026.",
          "[Security page](https://yogurt.so/security) and [terms](https://yogurt.so/terms).",
          "[README](https://github.com/FrigadeHQ/yogurt#readme) and [releases](https://github.com/FrigadeHQ/yogurt/releases/latest), version 0.3.128."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily Review](/power-local-llm/meetily-review) — local meeting assistant with Ollama summaries.",
          "[Anarlog Review](/power-local-llm/anarlog-review) — bot-free meeting notepad.",
          "[Muesli Review](/power-local-llm/muesli-review) — Mac dictation and meeting transcription.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Yogurt Review: Meeting Notes That Stay on Your Computer",
      "description": "Yogurt records calls with no bot and, per its maker, transcribes and summarizes on your computer. Free and MIT-licensed for Mac, Windows and Linux.",
      "url": "https://www.promptquorum.com/power-local-llm/yogurt-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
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
          "name": "Yogurt"
        },
        {
          "@type": "Thing",
          "name": "AI meeting notes"
        },
        {
          "@type": "Thing",
          "name": "Local speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Frigade"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/yogurt-review"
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
          "name": "Yogurt Review",
          "item": "https://www.promptquorum.com/power-local-llm/yogurt-review"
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
    "title": "Yogurt Review: Meetingnotizen auf dem eigenen Rechner",
    "seoTitle": "Yogurt Review: Meetingnotizen auf dem eigenen Rechner",
    "intro": "[Yogurt](https://yogurt.so) ist eine kostenlose, quelloffene App für Besprechungsnotizen von Frigade, Inc. aus San Francisco. Sie zeichnet Anrufe ohne Bot auf und transkribiert und fasst sie laut Hersteller auf Ihrem eigenen Rechner zusammen. Die neueste Version 0.3.128 ist vom 29. Dezember 2026. Website, Richtlinien und Repository wurden am 1. Januar 2027 gelesen.",
    "metaDescription": "Yogurt zeichnet Anrufe ohne Bot auf und transkribiert und fasst laut Hersteller auf Ihrem Rechner zusammen. Kostenlos, MIT, Mac, Windows, Linux.",
    "twitterDescription": "Yogurt: kostenlose Meetingnotizen auf dem eigenen Rechner, mit Antworten aus allen Besprechungen.",
    "audience": "Für alle, die Besprechungsnotizen ohne Cloud-Bot wollen und wissen möchten, was Yogurt braucht, wann es sich verbindet und was verbundene KI-Apps lesen können.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "yogurt test",
    "targetKeywords": [
      "yogurt test",
      "yogurt besprechungsnotizen",
      "yogurt app",
      "lokale ki meeting notizen",
      "granola alternative open source",
      "meeting protokoll ohne bot",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Yogurt zeichnet Anrufe ohne Bot auf und transkribiert und fasst sie laut Hersteller auf Ihrem eigenen Rechner zusammen, kostenlos unter MIT-Lizenz.** Danach können Sie Fragen über Ihre Besprechungen stellen, mit Links zur Quelle; die App läuft auf Mac, Windows und Linux.",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet Yogurt vollständig lokal?",
        "answer": "Laut Frigade laufen Aufnahme, Transkription, Zusammenfassungen und Fragen auf Ihrem Rechner und funktionieren offline, sobald die Modelle geladen sind. Online geht die App weiterhin für Modell-Downloads, Update-Prüfungen und die optionalen Funktionen Kalenderlink, Granola-Import und Freigabelinks.",
        "bullets": [
          "Kostenlos, ohne Konto und laut Projekt ohne Telemetrie.",
          "Benötigt mindestens 8 GB Arbeitsspeicher.",
          "Der Zugriff für KI-Apps über einen lokalen MCP-Server ist standardmäßig aus."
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
        "label": "Bevor Sie Yogurt installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Yogurt?",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Yogurt einrichten",
        "anchor": "setup"
      },
      {
        "label": "Funktionen laut Projekt",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Grenzen",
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
            "text": "Yogurt ist eine Desktop-App, die Anrufe und Mikrofon aufzeichnet und daraus mit KI-Modellen auf Ihrem Rechner Transkripte, Zusammenfassungen und durchsuchbare Notizen erzeugt."
          },
          {
            "type": "plain-terms",
            "text": "Kein Bot tritt Ihrem Anruf bei. Laut Hersteller hört Ihr Rechner selbst zu, schreibt den Text und fasst ihn zusammen."
          }
        ],
        "items": [
          "Pflege: Version 0.3.128 erschien am 29. Dezember 2026.",
          "Lizenz und Preis: MIT, kostenlos, kein Konto.",
          "Anbieter: Frigade, Inc., San Francisco.",
          "Online: Modell-Downloads, Update-Prüfungen sowie Kalenderlink, Granola-Import oder Freigabelinks, falls genutzt.",
          "KI-Apps: Der Zugriff ist aus, bis Sie ihn in den Einstellungen einschalten. Eine verbundene App kann Gelesenes an ihr eigenes Online-Modell senden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf Website, Datenschutzerklärung, Nutzungsbedingungen und Repository."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Yogurt installieren",
        "content": "**Zwei Punkte sollten Sie vor der Installation kennen: was beim Verbinden einer KI-App passiert und dass niemand im Anruf automatisch von der Aufnahme erfährt.**",
        "items": [
          "KI-App-Zugriff: Laut [Sicherheitsseite](https://yogurt.so/security) gibt es kein Passwort je App; solange der Zugriff aktiv ist, kann jedes Programm unter Ihrem Benutzerkonto Besprechungen, Transkripte, gespeicherte Audiodateien sowie Namen und E-Mail-Adressen der Teilnehmenden lesen.",
          "Einwilligung: Laut [Nutzungsbedingungen](https://yogurt.so/terms) müssen Sie selbst informieren und, wo vorgeschrieben, die Zustimmung einholen.",
          "Bekannte Probleme laut Nutzerberichten: Ein [offenes Issue](https://github.com/FrigadeHQ/yogurt/issues/268) meldet, dass auf einem Rechner der Anrufton nicht erfasst wird. Es war am 1. Januar 2027 offen.",
          "Windows: Laut [README](https://github.com/FrigadeHQ/yogurt#readme) kann bei neuen Versionen eine blaue Windows-Warnung erscheinen; der Installer ist von Frigade Inc. signiert. Prüfen Sie vor dem Start den Herausgeber.",
          "Alternativen: [Meetily](/de/power-local-llm/meetily-review), wenn Sie bereits Ollama nutzen, [Anarlog](/de/power-local-llm/anarlog-review) für einen notizzentrierten Editor, [Muesli](/de/power-local-llm/muesli-review), wenn eine reine Mac-App genügt."
        ],
        "note": "Issue-Meldungen sind Angaben von Nutzern, keine bestätigten Fehler. Dies ist keine Rechtsberatung."
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "Was ist Yogurt?",
        "content": [
          "**Yogurt zeichnet Ihr Mikrofon und den Ton Ihres Rechners auf und transkribiert und fasst die Besprechung auf demselben Gerät zusammen.** Die Website nennt es eine kostenlose Open-Source-Alternative zu Granola, Otter und Fireflies und gibt an, dass Y Combinator das Unternehmen fördert. Der Code liegt unter [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt).",
          "Laut [README](https://github.com/FrigadeHQ/yogurt#readme) ist Cohere Transcribe 2 Nano erste Wahl für 14 Sprachen, darunter Englisch, Deutsch, Französisch, Japanisch, Koreanisch, Chinesisch und Arabisch; Parakeet deckt 16 weitere europäische Sprachen ab, Whisper den Rest. Die Zusammenfassungen erzeugt ein lokales offenes Modell aus den Familien Gemma 4, gpt-oss oder Qwen3 über llama.cpp."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Yogurt ist ein kostenloser Download für Mac, Windows und Linux; eine App für iPhone und Apple Watch läuft als öffentliche Beta.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Mac",
            "So erhalten Sie es": "[Download für Apple Silicon](https://github.com/FrigadeHQ/yogurt/releases/latest), ab macOS 14.4"
          },
          {
            "Option": "Windows",
            "So erhalten Sie es": "[64-Bit-Installer](https://github.com/FrigadeHQ/yogurt/releases/latest), ab Windows 10 Version 2004"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "[64-Bit-AppImage](https://github.com/FrigadeHQ/yogurt/releases/latest), ab Ubuntu 22.04"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[yogurt.so](https://yogurt.so)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub-Repository](https://github.com/FrigadeHQ/yogurt), MIT"
          }
        ],
        "note": "Die README verlangt auf jeder Plattform mindestens 8 GB Arbeitsspeicher. Eine Grafikkarte ist laut README nicht nötig; ab 16 GB passt meist ein größeres Notizmodell. Die Release-Dateien sind etwa 204 MB (Mac), 444 MB (Windows) und 578 MB (Linux) groß; die KI-Modelle kommen zusätzlich."
      },
      "setup": {
        "id": "setup",
        "title": "Yogurt einrichten",
        "content": [
          "**Installieren, Modelle laden lassen, aufnehmen.**"
        ],
        "numberedItems": [
          "Installer für Ihr System von den [GitHub-Releases](https://github.com/FrigadeHQ/yogurt/releases/latest) laden; am Mac geht auch `brew install yogurt`.",
          "App öffnen und das Transkriptionsmodell, dann das Notizmodell für Ihren Rechner laden lassen.",
          "Für andere Sprachen als Englisch die Sprache unter Settings → Recording & notes wählen.",
          "Die anderen informieren, dann aufnehmen; Notizen und Zusammenfassung folgen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projekt",
        "content": [
          "**Dies sind die Beschreibungen des Projekts.**"
        ],
        "items": [
          "**Live-Transkripte** von Anrufen; auf zu langsamen Rechnern wird nach dem Ende transkribiert.",
          "**Diktat** in andere Apps per Tastenkürzel (Mac und Windows).",
          "**Sprechernamen** aus Zoom, Teams und Google Meet sowie stimmbasierte Sprecherlabels bei Präsenzterminen.",
          "**Sprachen:** standardmäßig Englisch; die README nennt 99 wählbare Sprachen und einen Auto-Modus.",
          "**Ask:** Fragen zu einer Besprechung, einem Ordner oder allen, mit Verweis auf die Quelle.",
          "**Upload:** MP3-, M4A- oder WAV-Dateien lassen sich in Notizen umwandeln."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Nach dem Anruf.** Fragen Sie „Was haben wir zu den Preisen beschlossen?“ für ein Meeting, einen Ordner oder alle.",
          "**Vorhandene Aufnahmen.** MP3, M4A oder WAV hochladen und Notizen erhalten.",
          "**Diktat.** Auf Mac und Windows Tastenkürzel drücken, sprechen, erneut drücken, und der Text landet in jeder App."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Vor Abschluss der Einrichtung aufnehmen.** Laut README funktioniert die Aufnahme erst danach; Notizen und Fragen brauchen das Notizmodell.",
          "**Andere Sprachen erwarten.** Gesprochene Sprache ist Englisch, bis Sie sie ändern.",
          "**Absturz beim Zusammenfassen mit manchen AMD-Grafikchips.** Ein Nutzer [meldet](https://github.com/FrigadeHQ/yogurt/issues/499) das für eine Radeon 680M (offen)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung (Stand 14. Dezember 2026) bleiben Aufnahmen, Transkripte und Notizen auf Ihrem Gerät, und die App hat weder Konten noch Werbung oder Analysesoftware.** Online geht sie, um Modelle von Hugging Face und GitHub zu laden (auf Apple-Geräten teils von Apple), etwa einmal täglich nach Updates zu suchen sowie für Kalenderlink, Granola-Import, iPhone-Abgleich im eigenen Netz oder Freigabelinks.",
          "Nur beim Freigabelink erreichen Besprechungsinhalte den Server von Frigade. Laut [Erklärung](https://yogurt.so/privacy) wird die Kopie auf Ihrem Gerät verschlüsselt, der Schlüssel bleibt im Link, und jeder mit dem vollständigen Link kann sie lesen. Links gelten jeweils bis zu 30 Tage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers. Die Website selbst nutzt Vercel Web Analytics."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen",
        "items": [
          "**Genauigkeit.** Laut Hersteller nahe an Cloud-Transkription; kleinere Modelle auf langsamen Rechnern machen mehr Fehler.",
          "**Kalender unter Windows und Linux.** Laut README wird er über einen privaten Kalenderlink verbunden.",
          "**Keine regulierten Daten per Freigabelink:** Die Bedingungen verbieten es, unter HIPAA fallende Patientenakten so zu teilen.",
          "**Alter.** Laut Richtlinie und Bedingungen ist die App nicht für unter 16-Jährige gedacht."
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
            "Preis / Lizenz": "Kostenlose Community-Version (MIT) / kostenpflichtiges Pro",
            "Wichtigster Unterschied": "Zusammenfassungen über ein lokales Ollama-Modell"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "MIT-App / kostenpflichtiger Cloud-Tarif",
            "Wichtigster Unterschied": "Notizzentrierter Editor, früher Hyprnote"
          },
          {
            "App": "[Muesli](/de/power-local-llm/muesli-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Diktat und Meeting-Transkription nur für den Mac"
          }
        ],
        "note": "Prüfen Sie Lizenz und Preis bei jedem Projekt."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Tritt ein Bot meinen Besprechungen bei?",
            "a": "Nein. Laut README nimmt Yogurt Mikrofon und Rechnerton auf; informieren Sie die anderen daher selbst."
          },
          {
            "q": "Trainiert Yogurt KI mit meinen Besprechungen?",
            "a": "Der Hersteller verneint das: Die Modelle laufen auf Ihrem Rechner und lernen nicht aus den Gesprächen."
          },
          {
            "q": "Kann ich gespeicherte Daten löschen?",
            "a": "Ja. Alles liegt in einem Ordner; laut Sicherheitsseite bleiben die Daten nach dem Entfernen der App erhalten, bis Sie den Ordner löschen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Yogurt passt, wenn Sie kostenlose Besprechungsnotizen mit Verarbeitung auf dem eigenen Rechner suchen und ein junges, sich schnell änderndes Projekt akzeptieren. Lassen Sie den KI-App-Zugriff aus, solange Sie ihn nicht brauchen, informieren Sie Teilnehmende vor der Aufnahme und prüfen Sie wichtige Stellen am Audio. Wer gemessene Genauigkeit oder einen geprüften Datenschutz braucht, findet das hier nicht."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Yogurt](https://yogurt.so), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://yogurt.so/privacy), Stand 14. Dezember 2026.",
          "[Sicherheitsseite](https://yogurt.so/security) und [Nutzungsbedingungen](https://yogurt.so/terms).",
          "[README](https://github.com/FrigadeHQ/yogurt#readme) und [Releases](https://github.com/FrigadeHQ/yogurt/releases/latest), Version 0.3.128."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Meetily Rezension](/de/power-local-llm/meetily-review) — lokaler Meeting-Assistent mit Ollama-Zusammenfassungen.",
          "[Anarlog Rezension](/de/power-local-llm/anarlog-review) — Meeting-Notizblock ohne Bot.",
          "[Muesli Rezension](/de/power-local-llm/muesli-review) — Diktat und Transkription auf dem Mac.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere lokale KI-Werkzeuge."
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
    "title": "Avis Yogurt : des notes de réunion sur votre ordinateur",
    "seoTitle": "Avis Yogurt : des notes de réunion sur votre ordinateur",
    "intro": "[Yogurt](https://yogurt.so) est une application gratuite et open source de notes de réunion, éditée par Frigade, Inc. (San Francisco). Elle enregistre les appels sans bot et, selon son éditeur, transcrit et résume sur votre propre ordinateur. La dernière version, 0.3.128, date du 29 décembre 2026. Le site, les politiques et le dépôt ont été lus le 1er janvier 2027.",
    "metaDescription": "Yogurt enregistre les appels sans bot et, selon l’éditeur, transcrit et résume sur votre ordinateur. Gratuit, MIT, sur Mac, Windows et Linux.",
    "twitterDescription": "Yogurt : notes de réunion gratuites sur votre ordinateur, avec réponses à partir de toutes vos réunions.",
    "audience": "Pour celles et ceux qui veulent des notes de réunion sans bot cloud et savoir ce que Yogurt exige, quand il se connecte et ce que lisent les applis IA reliées.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis yogurt",
    "targetKeywords": [
      "test yogurt",
      "yogurt notes de réunion",
      "application yogurt",
      "notes de réunion ia locale",
      "alternative open source à granola",
      "compte rendu sans bot",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Yogurt enregistre vos appels sans bot et, selon son éditeur, les transcrit et les résume sur votre propre ordinateur, gratuitement sous licence MIT.** Vous pouvez ensuite interroger vos réunions, avec des liens vers la source ; l’application tourne sur Mac, Windows et Linux.",
    "quickAnswerTop": {
      "fr": {
        "question": "Yogurt fonctionne-t-il entièrement en local ?",
        "answer": "Selon Frigade, l’enregistrement, la transcription, les résumés et les questions s’exécutent sur votre ordinateur et fonctionnent hors ligne une fois les modèles téléchargés. L’application se connecte tout de même pour télécharger les modèles, vérifier les mises à jour et, si vous les utilisez, le lien d’agenda, l’import Granola et les liens de partage.",
        "bullets": [
          "Gratuit, sans compte et, selon le projet, sans télémétrie.",
          "Nécessite au moins 8 Go de mémoire.",
          "L’accès des applis IA par serveur MCP local est désactivé par défaut."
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
        "label": "Avant d'installer Yogurt",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Yogurt ?",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Yogurt",
        "anchor": "setup"
      },
      {
        "label": "Fonctions annoncées par le projet",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Limites à connaître",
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
            "text": "Yogurt est une application de bureau qui enregistre vos appels et votre micro et les transforme en transcriptions, résumés et notes consultables avec des modèles IA sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Aucun bot ne rejoint l’appel. D’après l’éditeur, votre ordinateur écoute, écrit le texte et le résume."
          }
        ],
        "items": [
          "Maintenance : version 0.3.128 publiée le 29 décembre 2026.",
          "Licence et prix : MIT, gratuit, sans compte.",
          "Éditeur : Frigade, Inc., San Francisco.",
          "En ligne : modèles, mises à jour, puis agenda, import Granola ou partage si vous les utilisez.",
          "Applis IA : l’accès reste désactivé tant que vous ne l’activez pas dans les réglages. Une application connectée peut envoyer ce qu’elle lit à son propre modèle en ligne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en conditions réelles : cet avis s’appuie sur le site, la politique de confidentialité, les conditions et le dépôt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Yogurt",
        "content": "**Deux points à connaître avant d’installer : ce qui se passe quand vous reliez une appli IA, et le fait que personne dans l’appel n’est prévenu de l’enregistrement.**",
        "items": [
          "Accès des applis IA : la [page sécurité](https://yogurt.so/security) indique qu’il n’y a pas de mot de passe par appli ; tant que l’accès est actif, tout programme sous votre compte peut lire réunions, transcriptions, audio conservé, noms et e-mails des participants.",
          "Consentement : selon les [conditions](https://yogurt.so/terms), c’est à vous de prévenir et d’obtenir l’accord lorsque la loi l’exige.",
          "Problèmes signalés par des utilisateurs : un [ticket ouvert](https://github.com/FrigadeHQ/yogurt/issues/268) indique que le son de l’appel n’est pas capté sur un ordinateur. Il était ouvert le 1er janvier 2027.",
          "Windows : d’après le [README](https://github.com/FrigadeHQ/yogurt#readme), un avertissement bleu peut apparaître pour les nouvelles versions ; l’installeur est signé par Frigade Inc. Vérifiez l’éditeur avant de lancer.",
          "Alternatives : [Meetily](/fr/power-local-llm/meetily-review) si vous utilisez déjà Ollama, [Anarlog](/fr/power-local-llm/anarlog-review) pour un éditeur centré sur les notes, [Muesli](/fr/power-local-llm/muesli-review) si une appli Mac suffit."
        ],
        "note": "Les tickets sont des témoignages d’utilisateurs, pas des défauts confirmés. Ceci ne constitue pas un conseil juridique."
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "Qu'est-ce que Yogurt ?",
        "content": [
          "**Yogurt enregistre votre micro et le son de l’ordinateur, puis transcrit et résume la réunion sur la même machine.** Le site le présente comme une alternative gratuite et open source à Granola, Otter et Fireflies et indique un soutien de Y Combinator. Le code est sur [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt).",
          "Selon le [README](https://github.com/FrigadeHQ/yogurt#readme), Cohere Transcribe 2 Nano est le premier choix pour 14 langues, dont l’anglais, l’allemand, le français, le japonais, le coréen, le chinois et l’arabe ; Parakeet couvre 16 autres langues européennes et Whisper le reste. Les résumés utilisent un modèle local à poids ouverts des familles Gemma 4, gpt-oss ou Qwen3 via llama.cpp."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Yogurt se télécharge gratuitement pour Mac, Windows et Linux ; une application iPhone et Apple Watch est en bêta publique.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Comment l’obtenir": "[Version Apple Silicon](https://github.com/FrigadeHQ/yogurt/releases/latest), macOS 14.4 ou plus récent"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installeur 64 bits](https://github.com/FrigadeHQ/yogurt/releases/latest), Windows 10 version 2004 ou plus récent"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[AppImage 64 bits](https://github.com/FrigadeHQ/yogurt/releases/latest), Ubuntu 22.04 ou plus récent"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[yogurt.so](https://yogurt.so)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[dépôt GitHub](https://github.com/FrigadeHQ/yogurt), MIT"
          }
        ],
        "note": "Le README demande au moins 8 Go de mémoire sur chaque plateforme. Il précise qu’aucune carte graphique n’est nécessaire et que 16 Go ou plus permettent en général un modèle de notes plus grand. Les fichiers pèsent environ 204 Mo (Mac), 444 Mo (Windows) et 578 Mo (Linux), modèles en sus."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Yogurt",
        "content": [
          "**Installer, laisser télécharger les modèles, enregistrer.**"
        ],
        "numberedItems": [
          "Téléchargez l’installeur depuis les [versions GitHub](https://github.com/FrigadeHQ/yogurt/releases/latest) ; sur Mac, `brew install yogurt` fonctionne aussi.",
          "Ouvrez l’application et laissez-la télécharger le modèle de transcription puis le modèle de notes.",
          "Pour une autre langue que l’anglais, choisissez-la dans Settings → Recording & notes.",
          "Prévenez les participants, lancez l’enregistrement ; les notes et le résumé suivent."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par le projet",
        "content": [
          "**Il s’agit des descriptions du projet.**"
        ],
        "items": [
          "**Transcription en direct** des appels, ou après coup sur les ordinateurs trop lents.",
          "**Dictée** dans d’autres applications par raccourci clavier (Mac et Windows).",
          "**Noms des intervenants** depuis Zoom, Teams et Google Meet, et étiquettes par la voix en présentiel.",
          "**Langues :** anglais par défaut ; le README propose 99 langues et un mode Auto.",
          "**Ask :** des questions sur une réunion, un dossier ou tout, avec renvoi à la source.",
          "**Import :** les fichiers MP3, M4A ou WAV peuvent devenir des notes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Après un appel.** Demandez « qu’avons-nous décidé sur les prix ? » sur une réunion, un dossier ou toutes.",
          "**Enregistrements existants.** Importez un MP3, M4A ou WAV pour obtenir des notes.",
          "**Dictée.** Sur Mac et Windows, appuyez sur le raccourci, parlez, appuyez à nouveau : le texte s’écrit dans n’importe quelle appli."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Enregistrer avant la fin de l’installation.** D’après le README, l’enregistrement fonctionne ensuite ; les notes demandent le modèle.",
          "**Attendre d’autres langues par défaut.** La langue parlée est l’anglais tant que vous ne la changez pas.",
          "**Plantage au résumé avec certaines puces AMD.** Un utilisateur le [signale](https://github.com/FrigadeHQ/yogurt/issues/499) sur une Radeon 680M (ouvert)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité, mise à jour le 14 décembre 2026, indique que enregistrements, transcriptions et notes restent sur votre appareil, sans compte, publicité ni logiciel d’analyse.** L’application se connecte pour télécharger les modèles depuis Hugging Face et GitHub (certains depuis Apple sur les appareils Apple), chercher des mises à jour environ une fois par jour, et pour le lien d’agenda, l’import Granola, la synchronisation iPhone sur votre réseau ou un lien de partage.",
          "Le lien de partage est le seul cas où un contenu atteint le serveur de Frigade. Selon la [politique](https://yogurt.so/privacy), la copie est chiffrée sur votre appareil et la clé reste dans le lien ; toute personne disposant du lien complet peut la lire. Un lien dure au maximum 30 jours à la fois."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur. Le site web utilise Vercel Web Analytics."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites à connaître",
        "items": [
          "**Précision.** L’éditeur la dit proche de la transcription cloud, avec plus d’erreurs sur les petits modèles des machines lentes.",
          "**Agenda sous Windows et Linux.** D’après le README, il se connecte par un lien privé.",
          "**Pas de données réglementées en partage :** les conditions interdisent d’y mettre des dossiers patients couverts par HIPAA.",
          "**Âge.** La politique et les conditions excluent les moins de 16 ans."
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
            "Prix / licence": "Édition communautaire gratuite (MIT) / Pro payant",
            "Différence principale": "Résumés via un modèle Ollama local"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Application MIT / offre cloud payante",
            "Différence principale": "Éditeur centré sur les notes, ex-Hyprnote"
          },
          {
            "Application": "[Muesli](/fr/power-local-llm/muesli-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Dictée et transcription de réunions, Mac uniquement"
          }
        ],
        "note": "Vérifiez licence et prix actuels de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Un bot rejoint-il mes réunions ?",
            "a": "Non. Selon le README, Yogurt enregistre le micro et le son de l’ordinateur ; prévenez donc vous-même les participants."
          },
          {
            "q": "Yogurt entraîne-t-il une IA avec mes réunions ?",
            "a": "L’éditeur répond non : les modèles tournent sur votre ordinateur et n’apprennent pas de vos réunions."
          },
          {
            "q": "Puis-je effacer les données ?",
            "a": "Oui. Elles tiennent dans un dossier ; la page sécurité précise que désinstaller l’application les conserve tant que vous ne supprimez pas ce dossier."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Yogurt convient si vous voulez des notes de réunion gratuites traitées sur votre ordinateur et acceptez un projet jeune qui évolue vite. Laissez l’accès des applis IA désactivé tant que vous n’en avez pas besoin, prévenez les participants et vérifiez dans l’audio les points importants. Il ne convient pas si vous exigez une précision mesurée ou une confidentialité auditée."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Yogurt](https://yogurt.so), consulté le 1er janvier 2027.",
          "[Politique de confidentialité](https://yogurt.so/privacy), mise à jour le 14 décembre 2026.",
          "[Page sécurité](https://yogurt.so/security) et [conditions](https://yogurt.so/terms).",
          "[README](https://github.com/FrigadeHQ/yogurt#readme) et [versions](https://github.com/FrigadeHQ/yogurt/releases/latest), version 0.3.128."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis Meetily](/fr/power-local-llm/meetily-review) — assistant de réunion local avec résumés Ollama.",
          "[Avis Anarlog](/fr/power-local-llm/anarlog-review) — bloc-notes de réunion sans bot.",
          "[Avis Muesli](/fr/power-local-llm/muesli-review) — dictée et transcription sur Mac.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "title": "Reseña de Yogurt: notas de reuniones en tu ordenador",
    "seoTitle": "Reseña de Yogurt: notas de reuniones en tu ordenador",
    "intro": "[Yogurt](https://yogurt.so) es una aplicación gratuita y de código abierto para notas de reuniones, de Frigade, Inc. (San Francisco). Graba llamadas sin bot y, según su desarrollador, transcribe y resume en tu propio ordenador. La última versión, 0.3.128, es del 29 de diciembre de 2026. La web, las políticas y el repositorio se leyeron el 1 de enero de 2027.",
    "metaDescription": "Yogurt graba llamadas sin bot y, según su desarrollador, transcribe y resume en tu ordenador. Gratis, MIT, para Mac, Windows y Linux.",
    "twitterDescription": "Yogurt: notas de reuniones gratis en tu ordenador, con respuestas a partir de todas tus reuniones.",
    "audience": "Para quien quiere notas de reuniones sin bot en la nube y saber qué exige Yogurt, cuándo se conecta y qué leen las apps de IA conectadas.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "yogurt análisis",
    "targetKeywords": [
      "yogurt análisis",
      "yogurt notas de reuniones",
      "app yogurt",
      "notas de reuniones con ia local",
      "alternativa a granola código abierto",
      "actas sin bot",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Yogurt graba tus llamadas sin bot y, según su desarrollador, las transcribe y resume en tu propio ordenador, gratis con licencia MIT.** Después puedes preguntar sobre tus reuniones, con enlaces a la fuente; funciona en Mac, Windows y Linux.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Yogurt es totalmente local?",
        "answer": "Según Frigade, la grabación, la transcripción, los resúmenes y las preguntas se ejecutan en tu ordenador y funcionan sin conexión cuando los modelos ya están descargados. La app sí se conecta para descargar modelos, buscar actualizaciones y, si los usas, el enlace de calendario, la importación de Granola y los enlaces para compartir.",
        "bullets": [
          "Gratis, sin cuenta y, según el proyecto, sin telemetría.",
          "Necesita al menos 8 GB de memoria.",
          "El acceso de apps de IA mediante un servidor MCP local viene desactivado."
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
        "label": "Antes de instalar Yogurt",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Yogurt?",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Yogurt",
        "anchor": "setup"
      },
      {
        "label": "Funciones que declara el proyecto",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Límites a tener en cuenta",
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
            "text": "Yogurt es una aplicación de escritorio que graba tus llamadas y tu micrófono y las convierte en transcripciones, resúmenes y notas buscables con modelos de IA en tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Ningún bot entra en la llamada. Según el desarrollador, tu ordenador escucha, escribe el texto y lo resume."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.3.128 se publicó el 29 de diciembre de 2026.",
          "Licencia y precio: MIT, gratis, sin cuenta.",
          "Desarrollador: Frigade, Inc., San Francisco.",
          "En línea: modelos, actualizaciones y, si los usas, calendario, importación de Granola o enlaces.",
          "Apps de IA: el acceso está desactivado hasta que lo actives en los ajustes. Una app conectada puede enviar lo que lee a su propio modelo en línea."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado en la práctica: esta reseña se basa en la web, la política de privacidad, los términos y el repositorio."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Yogurt",
        "content": "**Dos cosas conviene saber antes de instalar: qué pasa al conectar una app de IA y que nadie en la llamada recibe aviso de la grabación.**",
        "items": [
          "Acceso de apps de IA: la [página de seguridad](https://yogurt.so/security) indica que no hay contraseña por app; mientras está activo, cualquier programa de tu usuario puede leer reuniones, transcripciones, audio guardado y nombres y correos de los asistentes.",
          "Consentimiento: según los [términos](https://yogurt.so/terms), avisar y obtener el consentimiento donde la ley lo exija es responsabilidad tuya.",
          "Problemas descritos por usuarios: una [incidencia abierta](https://github.com/FrigadeHQ/yogurt/issues/268) indica que en un equipo no se oye el audio de la llamada. Estaba abierta el 1 de enero de 2027.",
          "Windows: según el [README](https://github.com/FrigadeHQ/yogurt#readme), puede salir un aviso azul con versiones nuevas; el instalador está firmado por Frigade Inc. Comprueba el editor antes de ejecutarlo.",
          "Alternativas: [Meetily](/es/power-local-llm/meetily-review) si ya usas Ollama, [Anarlog](/es/power-local-llm/anarlog-review) si quieres un editor centrado en notas, [Muesli](/es/power-local-llm/muesli-review) si te basta una app para Mac."
        ],
        "note": "Las incidencias son relatos de usuarios, no fallos confirmados. Esto no es asesoramiento legal."
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "¿Qué es Yogurt?",
        "content": [
          "**Yogurt graba tu micrófono y el sonido del ordenador y después transcribe y resume la reunión en el mismo equipo.** La web lo presenta como alternativa gratuita y abierta a Granola, Otter y Fireflies y dice contar con el respaldo de Y Combinator. El código está en [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt).",
          "Según el [README](https://github.com/FrigadeHQ/yogurt#readme), Cohere Transcribe 2 Nano es la primera opción para 14 idiomas, entre ellos inglés, alemán, francés, japonés, coreano, chino y árabe; Parakeet cubre otros 16 idiomas europeos y Whisper el resto. Los resúmenes usan un modelo local de pesos abiertos de las familias Gemma 4, gpt-oss o Qwen3 con llama.cpp."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Yogurt se descarga gratis para Mac, Windows y Linux; hay una app para iPhone y Apple Watch en beta pública.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac",
            "Cómo conseguirlo": "[Descarga para Apple Silicon](https://github.com/FrigadeHQ/yogurt/releases/latest), macOS 14.4 o posterior"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Instalador de 64 bits](https://github.com/FrigadeHQ/yogurt/releases/latest), Windows 10 versión 2004 o posterior"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[AppImage de 64 bits](https://github.com/FrigadeHQ/yogurt/releases/latest), Ubuntu 22.04 o posterior"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[yogurt.so](https://yogurt.so)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[repositorio en GitHub](https://github.com/FrigadeHQ/yogurt), MIT"
          }
        ],
        "note": "El README pide al menos 8 GB de memoria en todas las plataformas. Indica que no hace falta tarjeta gráfica y que con 16 GB o más suele caber un modelo de notas mayor. Los archivos ocupan unos 204 MB (Mac), 444 MB (Windows) y 578 MB (Linux), sin contar los modelos."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Yogurt",
        "content": [
          "**Instala, deja que descargue los modelos y graba.**"
        ],
        "numberedItems": [
          "Descarga el instalador desde las [versiones de GitHub](https://github.com/FrigadeHQ/yogurt/releases/latest); en Mac también sirve `brew install yogurt`.",
          "Ábrelo y deja que descargue el modelo de transcripción y luego el de notas.",
          "Para otro idioma que no sea inglés, elígelo en Settings → Recording & notes.",
          "Avisa a los demás y graba; después llegan las notas y el resumen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que declara el proyecto",
        "content": [
          "**Son descripciones del propio proyecto.**"
        ],
        "items": [
          "**Transcripción en vivo** de llamadas, o al terminar en equipos demasiado lentos.",
          "**Dictado** en otras aplicaciones con un atajo (Mac y Windows).",
          "**Nombres de quien habla** desde Zoom, Teams y Google Meet, y etiquetas por voz en reuniones presenciales.",
          "**Idiomas:** inglés por defecto; el README ofrece 99 idiomas y un modo Auto.",
          "**Ask:** preguntas sobre una reunión, una carpeta o todas, con enlace a la fuente.",
          "**Subida:** archivos MP3, M4A o WAV pueden convertirse en notas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Tras la llamada.** Pregunta «¿qué decidimos sobre precios?» sobre una reunión, una carpeta o todas.",
          "**Grabaciones previas.** Sube un MP3, M4A o WAV para obtener notas.",
          "**Dictado.** En Mac y Windows, pulsa el atajo, habla y vuelve a pulsar: el texto se escribe en cualquier app."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Grabar antes de terminar la instalación.** Según el README, la grabación funciona después; las notas necesitan el modelo.",
          "**Esperar otros idiomas por defecto.** El idioma hablado es inglés hasta que lo cambies.",
          "**Fallo al resumir con algunas GPU AMD.** Un usuario lo [describe](https://github.com/FrigadeHQ/yogurt/issues/499) en una Radeon 680M (abierta)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad, actualizada el 14 de diciembre de 2026, dice que grabaciones, transcripciones y notas permanecen en tu dispositivo, sin cuentas, anuncios ni software de analítica.** La app se conecta para descargar modelos de Hugging Face y GitHub (algunos de Apple en dispositivos Apple), buscar actualizaciones una vez al día aproximadamente, y para el enlace de calendario, la importación de Granola, la sincronización con el iPhone en tu red o un enlace para compartir.",
          "El enlace para compartir es el único caso en que contenido de una reunión llega al servidor de Frigade. Según la [política](https://yogurt.so/privacy), la copia se cifra en tu dispositivo y la clave queda en el enlace; cualquiera con el enlace completo puede leerla. Cada enlace dura como máximo 30 días."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del desarrollador. La web usa Vercel Web Analytics."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites a tener en cuenta",
        "items": [
          "**Precisión.** El desarrollador la sitúa cerca de la transcripción en la nube, con más errores en modelos pequeños para equipos lentos.",
          "**Calendario en Windows y Linux.** Según el README, se conecta con un enlace privado.",
          "**Nada regulado en enlaces compartidos:** los términos prohíben compartir así historiales de pacientes cubiertos por HIPAA.",
          "**Edad.** La política y los términos excluyen a menores de 16 años."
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
            "Precio / licencia": "Edición comunitaria gratis (MIT) / Pro de pago",
            "Diferencia principal": "Resúmenes con un modelo local de Ollama"
          },
          {
            "Aplicación": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "App MIT / plan en la nube de pago",
            "Diferencia principal": "Editor centrado en notas, antes Hyprnote"
          },
          {
            "Aplicación": "[Muesli](/es/power-local-llm/muesli-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Dictado y transcripción de reuniones, solo Mac"
          }
        ],
        "note": "Comprueba licencia y precio actuales de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Entra un bot en mis reuniones?",
            "a": "No. Según el README, Yogurt graba el micrófono y el sonido del ordenador, así que avisa tú al resto."
          },
          {
            "q": "¿Yogurt entrena IA con mis reuniones?",
            "a": "El desarrollador dice que no: los modelos se ejecutan en tu ordenador y no aprenden de tus reuniones."
          },
          {
            "q": "¿Puedo borrar lo guardado?",
            "a": "Sí. Está en una carpeta; la página de seguridad indica que al desinstalar la app los datos siguen ahí hasta que borres esa carpeta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Yogurt encaja si quieres notas de reuniones gratuitas procesadas en tu equipo y aceptas un proyecto joven que cambia deprisa. Deja desactivado el acceso de apps de IA salvo que lo necesites, avisa antes de grabar y contrasta con el audio lo importante. No es para ti si necesitas precisión medida o una privacidad auditada."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Yogurt](https://yogurt.so), consultada el 1 de enero de 2027.",
          "[Política de privacidad](https://yogurt.so/privacy), actualizada el 14 de diciembre de 2026.",
          "[Página de seguridad](https://yogurt.so/security) y [términos](https://yogurt.so/terms).",
          "[README](https://github.com/FrigadeHQ/yogurt#readme) y [versiones](https://github.com/FrigadeHQ/yogurt/releases/latest), versión 0.3.128."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Meetily](/es/power-local-llm/meetily-review) — asistente de reuniones local con resúmenes de Ollama.",
          "[Análisis de Anarlog](/es/power-local-llm/anarlog-review) — bloc de notas de reuniones sin bot.",
          "[Análisis de Muesli](/es/power-local-llm/muesli-review) — dictado y transcripción en Mac.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "title": "Análise do Yogurt: notas de reunião no seu computador",
    "seoTitle": "Análise do Yogurt: notas de reunião no seu computador",
    "intro": "[Yogurt](https://yogurt.so) é um aplicativo gratuito e de código aberto para anotações de reuniões, da Frigade, Inc. (São Francisco). Ele grava chamadas sem bot e, segundo a empresa, transcreve e resume no seu próprio computador. A versão mais recente, 0.3.128, é de 29 de dezembro de 2026. O site, as políticas e o repositório foram lidos em 1º de janeiro de 2027.",
    "metaDescription": "O Yogurt grava chamadas sem bot e, segundo a empresa, transcreve e resume no seu computador. Grátis, MIT, para Mac, Windows e Linux.",
    "twitterDescription": "Yogurt: notas de reunião grátis no seu computador, com respostas a partir de todas as reuniões.",
    "audience": "Para quem quer notas de reunião sem bot na nuvem e saber o que o Yogurt exige, quando se conecta e o que os apps de IA conectados leem.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "yogurt análise",
    "targetKeywords": [
      "yogurt análise",
      "yogurt notas de reunião",
      "app yogurt",
      "notas de reunião com ia local",
      "alternativa open source ao granola",
      "ata sem bot",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O Yogurt grava suas chamadas sem bot e, segundo a empresa, as transcreve e resume no seu próprio computador, de graça sob licença MIT.** Depois você pode perguntar sobre suas reuniões, com links para a fonte; ele roda em Mac, Windows e Linux.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Yogurt é totalmente local?",
        "answer": "Segundo a Frigade, gravação, transcrição, resumos e perguntas rodam no seu computador e funcionam offline depois que os modelos são baixados. O app ainda acessa a internet para baixar modelos, verificar atualizações e, se você usar, o link de agenda, a importação do Granola e links de compartilhamento.",
        "bullets": [
          "Grátis, sem conta e, segundo o projeto, sem telemetria.",
          "Exige pelo menos 8 GB de memória.",
          "O acesso de apps de IA por um servidor MCP local vem desativado."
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
        "label": "Antes de instalar o Yogurt",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Yogurt?",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Yogurt",
        "anchor": "setup"
      },
      {
        "label": "Recursos declarados pelo projeto",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Limites a considerar",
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
            "text": "O Yogurt é um aplicativo de desktop que grava suas chamadas e o microfone e os transforma em transcrições, resumos e notas pesquisáveis com modelos de IA no seu computador."
          },
          {
            "type": "plain-terms",
            "text": "Nenhum bot entra na chamada. Segundo a empresa, seu computador ouve, escreve o texto e resume."
          }
        ],
        "items": [
          "Manutenção: a versão 0.3.128 saiu em 29 de dezembro de 2026.",
          "Licença e preço: MIT, grátis, sem conta.",
          "Empresa: Frigade, Inc., São Francisco.",
          "Online: modelos, atualizações e, se usados, agenda, importação do Granola ou links.",
          "Apps de IA: o acesso fica desligado até você ativá-lo nos ajustes. Um app conectado pode enviar o que lê ao próprio modelo on-line."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia no site, na política de privacidade, nos termos e no repositório."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Yogurt",
        "content": "**Duas coisas merecem atenção antes de instalar: o que acontece ao conectar um app de IA e o fato de ninguém na chamada ser avisado da gravação.**",
        "items": [
          "Acesso de apps de IA: a [página de segurança](https://yogurt.so/security) diz que não há senha por aplicativo; enquanto ativo, qualquer programa da sua conta pode ler reuniões, transcrições, áudios salvos e nomes e e-mails dos participantes.",
          "Consentimento: pelos [termos](https://yogurt.so/terms), avisar e obter consentimento quando a lei exigir é responsabilidade sua.",
          "Problemas relatados por usuários: uma [issue aberta](https://github.com/FrigadeHQ/yogurt/issues/268) diz que em um computador o áudio da chamada não é captado. Estava aberta em 1º de janeiro de 2027.",
          "Windows: segundo o [README](https://github.com/FrigadeHQ/yogurt#readme), pode aparecer um aviso azul em versões novas; o instalador é assinado pela Frigade Inc. Confira o editor antes de executar.",
          "Alternativas: [Meetily](/pt/power-local-llm/meetily-review) se você já usa Ollama, [Anarlog](/pt/power-local-llm/anarlog-review) para um editor focado em notas, [Muesli](/pt/power-local-llm/muesli-review) se um app para Mac basta."
        ],
        "note": "Issues são relatos de usuários, não defeitos confirmados. Isto não é aconselhamento jurídico."
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "O que é o Yogurt?",
        "content": [
          "**O Yogurt grava o microfone e o som do computador e depois transcreve e resume a reunião na mesma máquina.** O site o apresenta como alternativa gratuita e aberta ao Granola, Otter e Fireflies e informa apoio da Y Combinator. O código está em [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt).",
          "Segundo o [README](https://github.com/FrigadeHQ/yogurt#readme), o Cohere Transcribe 2 Nano é a primeira opção para 14 idiomas, incluindo inglês, alemão, francês, japonês, coreano, chinês e árabe; o Parakeet cobre outros 16 idiomas europeus e o Whisper o restante. Os resumos usam um modelo local de pesos abertos das famílias Gemma 4, gpt-oss ou Qwen3 via llama.cpp."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Yogurt é um download gratuito para Mac, Windows e Linux; há um app para iPhone e Apple Watch em beta pública.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac",
            "Como obter": "[Versão para Apple Silicon](https://github.com/FrigadeHQ/yogurt/releases/latest), macOS 14.4 ou mais novo"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Instalador de 64 bits](https://github.com/FrigadeHQ/yogurt/releases/latest), Windows 10 versão 2004 ou mais novo"
          },
          {
            "Opção": "Linux",
            "Como obter": "[AppImage de 64 bits](https://github.com/FrigadeHQ/yogurt/releases/latest), Ubuntu 22.04 ou mais novo"
          },
          {
            "Opção": "Site",
            "Como obter": "[yogurt.so](https://yogurt.so)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[repositório no GitHub](https://github.com/FrigadeHQ/yogurt), MIT"
          }
        ],
        "note": "O README pede pelo menos 8 GB de memória em todas as plataformas. Diz que não é preciso placa de vídeo e que com 16 GB ou mais geralmente cabe um modelo de notas maior. Os arquivos têm cerca de 204 MB (Mac), 444 MB (Windows) e 578 MB (Linux), sem os modelos."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Yogurt",
        "content": [
          "**Instale, deixe baixar os modelos e grave.**"
        ],
        "numberedItems": [
          "Baixe o instalador nas [versões do GitHub](https://github.com/FrigadeHQ/yogurt/releases/latest); no Mac também dá para usar `brew install yogurt`.",
          "Abra o app e deixe baixar o modelo de transcrição e depois o de notas.",
          "Para idiomas diferentes do inglês, escolha em Settings → Recording & notes.",
          "Avise os participantes e grave; as notas e o resumo vêm em seguida."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos declarados pelo projeto",
        "content": [
          "**São descrições do próprio projeto.**"
        ],
        "items": [
          "**Transcrição ao vivo** de chamadas, ou depois do fim em computadores lentos demais.",
          "**Ditado** em outros aplicativos por atalho (Mac e Windows).",
          "**Nomes de quem fala** vindos de Zoom, Teams e Google Meet, e rótulos por voz em reuniões presenciais.",
          "**Idiomas:** inglês por padrão; o README lista 99 idiomas e um modo Auto.",
          "**Ask:** perguntas sobre uma reunião, uma pasta ou todas, com link para a fonte.",
          "**Upload:** arquivos MP3, M4A ou WAV viram notas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Depois da chamada.** Pergunte “o que decidimos sobre preços?” sobre uma reunião, uma pasta ou todas.",
          "**Gravações existentes.** Envie um MP3, M4A ou WAV para gerar notas.",
          "**Ditado.** No Mac e no Windows, aperte o atalho, fale e aperte de novo: o texto entra em qualquer app."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Gravar antes de terminar a instalação.** Segundo o README, a gravação funciona depois; as notas precisam do modelo.",
          "**Esperar outros idiomas por padrão.** O idioma falado é inglês até você mudar.",
          "**Travamento ao resumir com algumas GPUs AMD.** Um usuário [relata](https://github.com/FrigadeHQ/yogurt/issues/499) isso numa Radeon 680M (aberta)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade, atualizada em 14 de dezembro de 2026, afirma que gravações, transcrições e notas ficam no seu dispositivo, sem contas, anúncios ou software de análise.** O app se conecta para baixar modelos do Hugging Face e do GitHub (alguns da Apple em dispositivos Apple), procurar atualizações cerca de uma vez por dia e para link de agenda, importação do Granola, sincronização com o iPhone na sua rede ou link de compartilhamento.",
          "O link de compartilhamento é o único caso em que conteúdo da reunião chega ao servidor da Frigade. Segundo a [política](https://yogurt.so/privacy), a cópia é criptografada no seu dispositivo e a chave fica no link; quem tiver o link completo consegue ler. Cada link dura no máximo 30 dias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações da empresa. O site usa Vercel Web Analytics."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites a considerar",
        "items": [
          "**Precisão.** A empresa a descreve como próxima da transcrição em nuvem, com mais erros nos modelos menores de máquinas lentas.",
          "**Agenda no Windows e Linux.** Segundo o README, a conexão é por link privado.",
          "**Nada regulado em links:** os termos proíbem compartilhar assim prontuários cobertos pela HIPAA.",
          "**Idade.** A política e os termos excluem menores de 16 anos."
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
            "Preço / licença": "Edição comunitária grátis (MIT) / Pro pago",
            "Principal diferença": "Resumos com um modelo local do Ollama"
          },
          {
            "Aplicativo": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "App MIT / plano em nuvem pago",
            "Principal diferença": "Editor focado em notas, antigo Hyprnote"
          },
          {
            "Aplicativo": "[Muesli](/pt/power-local-llm/muesli-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ditado e transcrição de reuniões, só no Mac"
          }
        ],
        "note": "Confira licença e preço atuais de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Um bot entra nas minhas reuniões?",
            "a": "Não. Segundo o README, o Yogurt grava o microfone e o som do computador, então avise você mesmo os demais."
          },
          {
            "q": "O Yogurt treina IA com minhas reuniões?",
            "a": "A empresa diz que não: os modelos rodam no seu computador e não aprendem com as reuniões."
          },
          {
            "q": "Posso apagar o que foi salvo?",
            "a": "Sim. Tudo fica em uma pasta; a página de segurança diz que desinstalar o app mantém os dados até você apagar essa pasta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Yogurt serve para quem quer notas de reunião gratuitas processadas no próprio computador e aceita um projeto jovem que muda rápido. Deixe o acesso de apps de IA desligado se não precisar, avise antes de gravar e confira no áudio o que for importante. Não serve se você precisa de precisão medida ou privacidade auditada."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Yogurt](https://yogurt.so), lido em 1º de janeiro de 2027.",
          "[Política de privacidade](https://yogurt.so/privacy), atualizada em 14 de dezembro de 2026.",
          "[Página de segurança](https://yogurt.so/security) e [termos](https://yogurt.so/terms).",
          "[README](https://github.com/FrigadeHQ/yogurt#readme) e [versões](https://github.com/FrigadeHQ/yogurt/releases/latest), versão 0.3.128."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review) — assistente de reuniões local com resumos via Ollama.",
          "[Análise do Anarlog](/pt/power-local-llm/anarlog-review) — bloco de notas de reunião sem bot.",
          "[Análise do Muesli](/pt/power-local-llm/muesli-review) — ditado e transcrição no Mac.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "title": "Yogurtレビュー：自分のPCで会議メモ",
    "seoTitle": "Yogurtレビュー：自分のPCで会議メモ",
    "intro": "[Yogurt](https://yogurt.so)は、米サンフランシスコのFrigade, Inc.が提供する無料・オープンソースの会議メモアプリです。ボットを参加させずに通話を録音し、開発元によれば文字起こしと要約は自分のPC上で行われます。最新版0.3.128は2026年12月29日公開です。公式サイト、ポリシー、リポジトリは2027年1月1日に確認しました。",
    "metaDescription": "Yogurtはボットなしで通話を録音し、開発元によれば文字起こしと要約をPC内で行います。MITライセンスの無料アプリ（Mac・Windows・Linux）。",
    "twitterDescription": "Yogurt：自分のPCで使える無料の会議メモ。すべての会議にまたがって質問できます。",
    "audience": "クラウドのボットを使わずに会議メモを取りたく、Yogurtの要件、通信するタイミング、連携AIアプリが読める範囲を知りたい方向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "yogurt レビュー",
    "targetKeywords": [
      "yogurt レビュー",
      "yogurt 会議メモ",
      "yogurt アプリ",
      "ローカルai 議事録",
      "granola 代替 オープンソース",
      "ボットなし 文字起こし",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Yogurtはボットを参加させずに通話を録音し、開発元によれば文字起こしと要約を自分のPC上で行う、MITライセンスの無料アプリです。** 会議にまたがって質問でき、回答には出典リンクが付きます。Mac、Windows、Linuxに対応します。",
    "quickAnswerTop": {
      "ja": {
        "question": "Yogurtは完全にローカルで動きますか？",
        "answer": "Frigadeによれば、録音、文字起こし、要約、質問への回答はPC上で行われ、モデルのダウンロード後はオフラインで使えます。ただしモデル取得、更新確認、任意で使うカレンダーリンク、Granola取り込み、共有リンクでは通信します。",
        "bullets": [
          "無料でアカウント不要。プロジェクトはテレメトリーなしと説明。",
          "8GB以上のメモリが必要。",
          "ローカルMCPサーバー経由のAI連携は初期状態でオフ。"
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
        "label": "Yogurtをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Yogurtとは",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Yogurtの導入手順",
        "anchor": "setup"
      },
      {
        "label": "プロジェクトが説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "知っておきたい制限",
        "anchor": "who-should-not-use"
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
            "text": "Yogurtは通話とマイクを録音し、PC上のAIモデルで文字起こし・要約・検索できるメモにするデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "通話にボットは入りません。開発元によれば、PCが聞き取り、文章にして要約します。"
          }
        ],
        "items": [
          "保守状況：バージョン0.3.128は2026年12月29日公開。",
          "ライセンスと価格：MIT、無料、アカウント不要。",
          "開発元：Frigade, Inc.（サンフランシスコ）。",
          "通信：モデル取得と更新確認。任意でカレンダー、Granola取り込み、共有リンク。",
          "AIアプリ：設定でオンにするまでアクセスは無効です。接続したアプリは、読み取った内容を自身のオンラインモデルに送る場合があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューは公式サイト、プライバシーポリシー、利用規約、リポジトリに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Yogurtをインストールする前に",
        "content": "**インストール前に確認したい点は2つです。AIアプリを連携すると何が読まれるか、そして録音は相手に自動では通知されないことです。**",
        "items": [
          "AIアプリ連携：[セキュリティページ](https://yogurt.so/security)によれば、アプリごとのパスワードはありません。有効な間は、同じユーザーで動くアプリが会議、文字起こし、保存音声、参加者の氏名とメールを読めます。",
          "録音の同意：[利用規約](https://yogurt.so/terms)では、相手への告知と必要な同意の取得は利用者の責任とされています。",
          "利用者からの報告：[未解決のIssue](https://github.com/FrigadeHQ/yogurt/issues/268)は、あるPCで通話音声が拾えないとしています。2027年1月1日時点で未解決です。",
          "Windows：[README](https://github.com/FrigadeHQ/yogurt#readme)によれば新バージョンでは青い警告が出ることがあり、インストーラーはFrigade Inc.の署名付きです。実行前に発行元を確認してください。",
          "代替：Ollamaを使っているなら[Meetily](/ja/power-local-llm/meetily-review)、ノート中心のエディタなら[Anarlog](/ja/power-local-llm/anarlog-review)、Macだけでよければ[Muesli](/ja/power-local-llm/muesli-review)。"
        ],
        "note": "Issueは利用者の報告であり、確認済みの欠陥ではありません。法的助言ではありません。"
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "Yogurtとは",
        "content": [
          "**Yogurtはマイクとコンピューターの音声を録音し、同じ端末で会議を文字起こしして要約します。** 公式サイトはGranola、Otter、Firefliesの無料・オープンソースの代替と位置づけ、Y Combinatorの支援を受けていると記載しています。コードは[FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt)にあります。",
          "[README](https://github.com/FrigadeHQ/yogurt#readme)によれば、日本語、英語、韓国語、中国語、アラビア語を含む14言語ではCohere Transcribe 2 Nanoが第一候補で、他の欧州16言語はParakeet、それ以外はWhisperが担当します。要約はllama.cppで動くGemma 4、gpt-oss、Qwen3系のローカルのオープンウェイトモデルを使います。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Mac・Windows・Linux版は無料でダウンロードできます。iPhoneとApple Watch向けアプリは公開ベータです。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac",
            "入手方法": "[Apple Silicon版](https://github.com/FrigadeHQ/yogurt/releases/latest)、macOS 14.4以降"
          },
          {
            "項目": "Windows",
            "入手方法": "[64ビットインストーラー](https://github.com/FrigadeHQ/yogurt/releases/latest)、Windows 10 バージョン2004以降"
          },
          {
            "項目": "Linux",
            "入手方法": "[64ビットAppImage](https://github.com/FrigadeHQ/yogurt/releases/latest)、Ubuntu 22.04以降"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[yogurt.so](https://yogurt.so)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHubリポジトリ](https://github.com/FrigadeHQ/yogurt)、MIT"
          }
        ],
        "note": "READMEはどのOSでも8GB以上のメモリを求めています。GPUは不要で、16GB以上なら通常より大きな要約モデルを使えるとされています。配布ファイルは約204MB（Mac）、444MB（Windows）、578MB（Linux）で、AIモデルは別途ダウンロードします。"
      },
      "setup": {
        "id": "setup",
        "title": "Yogurtの導入手順",
        "content": [
          "**インストールし、モデルの取得を待って録音します。**"
        ],
        "numberedItems": [
          "[GitHubのリリース](https://github.com/FrigadeHQ/yogurt/releases/latest)からインストーラーを取得します。Macは`brew install yogurt`も使えます。",
          "アプリを開き、文字起こしモデル、続いて要約モデルの取得を待ちます。",
          "英語以外はSettings → Recording & notesで言語を選びます。",
          "相手に伝えてから録音します。メモと要約が作られます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが説明する機能",
        "content": [
          "**以下はプロジェクト自身の説明です。**"
        ],
        "items": [
          "**ライブ文字起こし**。遅いPCでは会議終了後に処理します。",
          "ショートカットで他のアプリに入力する**音声入力**（MacとWindows）。",
          "Zoom、Teams、Google Meetからの**話者名**と、対面会議の声による話者ラベル。",
          "**言語**：初期設定は英語。READMEは99言語とAutoモードを挙げています。",
          "**Ask**：1件、フォルダ、全会議への質問に出典リンク付きで回答。",
          "MP3、M4A、WAVの**ファイル取り込み**。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**通話の後で。** 「価格について何を決めた？」と、会議1件、フォルダー、または全会議に質問します。",
          "**手元の録音。** MP3、M4A、WAVを取り込んでメモを作ります。",
          "**音声入力。** MacとWindowsでショートカットを押して話し、もう一度押すと入力されます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**準備完了前に録音する。** READMEによると録音は準備後に使えます。要約と質問には要約モデルが必要です。",
          "**最初から日本語だと思う。** 話す言語は変更するまで英語です。",
          "**一部のAMD GPUで要約中に落ちる。** Radeon 680Mでの[報告](https://github.com/FrigadeHQ/yogurt/issues/499)があります（未解決）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年12月14日更新のプライバシーポリシーは、録音、文字起こし、メモは端末に残り、アカウント、広告、解析ソフトはないとしています。** 通信するのは、Hugging FaceとGitHubからのモデル取得（Apple端末では一部Appleから）、1日1回ほどの更新確認、カレンダーリンク、Granola取り込み、自分のネットワーク内のiPhone同期、共有リンクです。",
          "会議の内容がFrigadeのサーバーに届くのは共有リンクの場合だけです。[ポリシー](https://yogurt.so/privacy)によれば、コピーは端末上で暗号化され、鍵はリンク内に残ります。完全なリンクを持つ人は誰でも読めます。有効期間は1回につき最長30日です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "いずれも開発元の説明です。公式サイトはVercel Web Analyticsを使用しています。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "知っておきたい制限",
        "items": [
          "**精度**：開発元はクラウドに近いとし、遅いPC向けの小型モデルは誤りが増えるとしています。",
          "**Windows・Linuxのカレンダー**：READMEによれば非公開のカレンダーリンクで接続します。",
          "**共有リンクに規制対象データを載せない**：規約はHIPAA対象の患者記録の共有を禁じています。",
          "**年齢**：16歳未満は対象外です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "コミュニティ版は無料（MIT）／有料Pro",
            "主な違い": "ローカルのOllamaモデルで要約"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "アプリはMIT／有料クラウドプランあり",
            "主な違い": "ノート中心のエディタ（旧Hyprnote）"
          },
          {
            "アプリ": "[Muesli](/ja/power-local-llm/muesli-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Mac専用の音声入力と会議の文字起こし"
          }
        ],
        "note": "各プロジェクトの最新のライセンスと価格を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "会議にボットは参加しますか？",
            "a": "いいえ。READMEによればマイクとPCの音声を録音するため、相手には自分で知らせる必要があります。"
          },
          {
            "q": "会議内容はAIの学習に使われますか？",
            "a": "開発元は使わないとしています。モデルはPC上で動き、会議から学習しません。"
          },
          {
            "q": "保存データは削除できますか？",
            "a": "できます。データは1つのフォルダにあり、アプリを削除してもそのフォルダを消すまで残るとセキュリティページは説明しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "無料で、自分のPC上で処理する会議メモを求め、若く変化の速いプロジェクトを受け入れられる方に向いています。AIアプリ連携は必要になるまでオフにし、録音前に参加者へ伝え、重要な箇所は音声で確認してください。実測された精度や監査済みのプライバシー保証が必要な場合には向きません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Yogurt公式サイト](https://yogurt.so)（2027年1月1日確認）。",
          "[プライバシーポリシー](https://yogurt.so/privacy)（2026年12月14日更新）。",
          "[セキュリティページ](https://yogurt.so/security)と[利用規約](https://yogurt.so/terms)。",
          "[README](https://github.com/FrigadeHQ/yogurt#readme)と[リリース](https://github.com/FrigadeHQ/yogurt/releases/latest)、バージョン0.3.128。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review) — Ollamaで要約するローカル会議アシスタント。",
          "[Anarlogレビュー](/ja/power-local-llm/anarlog-review) — ボット不要の会議ノート。",
          "[Muesliレビュー](/ja/power-local-llm/muesli-review) — Macの音声入力と文字起こし。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "title": "Yogurt 评测：会议笔记留在你的电脑",
    "seoTitle": "Yogurt 评测：会议笔记留在你的电脑",
    "intro": "[Yogurt](https://yogurt.so) 是旧金山公司 Frigade, Inc. 推出的免费开源会议笔记应用。它无需机器人入会即可录制通话，开发方称转写和总结都在你自己的电脑上完成。最新版本 0.3.128 发布于 2026 年 12 月 29 日。官网、政策文件和代码仓库查阅于 2027 年 1 月 1 日。",
    "metaDescription": "Yogurt 无需机器人即可录制通话，开发方称转写和总结都在你的电脑上完成。MIT 许可、免费，支持 Mac、Windows 和 Linux。",
    "twitterDescription": "Yogurt：在自己电脑上使用的免费会议笔记，可跨会议提问。",
    "audience": "适合想要不靠云端机器人记录会议，并希望了解 Yogurt 的要求、联网时机和 AI 应用读取范围的读者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "yogurt 评测",
    "targetKeywords": [
      "yogurt 评测",
      "yogurt 会议笔记",
      "yogurt 应用",
      "本地ai会议纪要",
      "granola 开源替代",
      "无机器人会议记录",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Yogurt 无需机器人入会即可录制通话，开发方称转写和总结都在你自己的电脑上完成，并以 MIT 许可免费提供。** 之后可以跨会议提问，答案附带来源链接；支持 Mac、Windows 和 Linux。",
    "quickAnswerTop": {
      "zh": {
        "question": "Yogurt 完全在本地运行吗？",
        "answer": "据 Frigade 介绍，录音、转写、总结和提问都在本机进行，模型下载完成后可离线使用。下载模型、检查更新，以及可选的日历链接、Granola 导入和分享链接仍需联网。",
        "bullets": [
          "免费、无需账户，项目称没有遥测。",
          "至少需要 8 GB 内存。",
          "通过本地 MCP 服务器的 AI 应用访问默认关闭。"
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
        "label": "安装 Yogurt 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Yogurt 是什么？",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Yogurt",
        "anchor": "setup"
      },
      {
        "label": "项目自述的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "需要了解的局限",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "Yogurt 是一款桌面应用，录下通话和麦克风声音，用本机 AI 模型生成转写、总结和可搜索的笔记。"
          },
          {
            "type": "plain-terms",
            "text": "没有机器人加入通话。开发方称，是你的电脑在听、写成文字并总结。"
          }
        ],
        "items": [
          "维护情况：0.3.128 版发布于 2026 年 12 月 29 日。",
          "许可与价格：MIT，免费，无需账户。",
          "开发方：Frigade, Inc.，旧金山。",
          "联网场景：下载模型、检查更新，以及按需使用的日历、Granola 导入或分享链接。",
          "AI 应用：在设置中开启之前，访问是关闭的。已连接的应用可能把读到的内容发送给它自己的在线模型。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实测：本评测依据官网、隐私政策、服务条款和代码仓库。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Yogurt 之前",
        "content": "**安装前有两点值得留意：接入 AI 应用后它能读到什么，以及通话中的其他人不会自动得知录音。**",
        "items": [
          "AI 应用访问：[安全页面](https://yogurt.so/security)说明没有按应用设置的密码；开启期间，你账户下运行的任何程序都能读取会议、转写文本、保存的音频以及参会者姓名和邮箱。",
          "录音同意：[服务条款](https://yogurt.so/terms)规定，告知对方并在法律要求时取得同意是你的责任。",
          "用户报告的问题：一条[未关闭的 issue](https://github.com/FrigadeHQ/yogurt/issues/268)称某台电脑听不到通话声音。截至 2027 年 1 月 1 日仍未关闭。",
          "Windows：[README](https://github.com/FrigadeHQ/yogurt#readme) 称新版本可能弹出蓝色警告，安装包由 Frigade Inc. 签名；运行前请核对发布者。",
          "替代方案：已在用 Ollama 可看 [Meetily](/zh/power-local-llm/meetily-review)，偏好以笔记为中心可看 [Anarlog](/zh/power-local-llm/anarlog-review)，只用 Mac 可看 [Muesli](/zh/power-local-llm/muesli-review)。"
        ],
        "note": "issue 内容是用户自述，并非已确认的缺陷。本文不构成法律建议。"
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "Yogurt 是什么？",
        "content": [
          "**Yogurt 录制麦克风和电脑播放的声音，再在同一台机器上转写并总结会议。** 官网称它是 Granola、Otter 和 Fireflies 的免费开源替代品，并注明获得 Y Combinator 支持。代码位于 [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt)。",
          "据 [README](https://github.com/FrigadeHQ/yogurt#readme)，包括中文、英语、日语、韩语、阿拉伯语在内的 14 种语言首选 Cohere Transcribe 2 Nano，另外 16 种欧洲语言由 Parakeet 处理，其余由 Whisper 处理。总结使用经 llama.cpp 运行的 Gemma 4、gpt-oss 或 Qwen3 系列开放权重本地模型。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Yogurt 提供 Mac、Windows 和 Linux 的免费下载；iPhone 和 Apple Watch 应用处于公开测试。**"
        ],
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "Mac",
            "获取方法": "[Apple Silicon 版下载](https://github.com/FrigadeHQ/yogurt/releases/latest)，macOS 14.4 及以上"
          },
          {
            "项目": "Windows",
            "获取方法": "[64 位安装包](https://github.com/FrigadeHQ/yogurt/releases/latest)，Windows 10 2004 及以上"
          },
          {
            "项目": "Linux",
            "获取方法": "[64 位 AppImage](https://github.com/FrigadeHQ/yogurt/releases/latest)，Ubuntu 22.04 及以上"
          },
          {
            "项目": "官网",
            "获取方法": "[yogurt.so](https://yogurt.so)"
          },
          {
            "项目": "隐私政策",
            "获取方法": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "项目": "源代码",
            "获取方法": "[GitHub 仓库](https://github.com/FrigadeHQ/yogurt)，MIT"
          }
        ],
        "note": "README 要求各平台至少 8 GB 内存，称无需显卡，16 GB 及以上通常可运行更大的笔记模型。发布文件约 204 MB（Mac）、444 MB（Windows）、578 MB（Linux），AI 模型另行下载。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Yogurt",
        "content": [
          "**安装，等待模型下载，然后录制。**"
        ],
        "numberedItems": [
          "从 [GitHub 发布页](https://github.com/FrigadeHQ/yogurt/releases/latest)下载安装程序；Mac 也可运行 `brew install yogurt`。",
          "打开应用，等待先下载转写模型，再下载笔记模型。",
          "非英语请在 Settings → Recording & notes 中选择语言。",
          "先告知其他人再录制；随后生成笔记和总结。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "项目自述的功能",
        "content": [
          "**以下为项目自述。**"
        ],
        "items": [
          "通话**实时转写**；电脑太慢时改为会后转写。",
          "按快捷键向其他应用**听写输入**（Mac 和 Windows）。",
          "来自 Zoom、Teams 和 Google Meet 的**说话人姓名**，面对面会议按声音标注说话人。",
          "**语言**：默认英语；README 列出 99 种可选语言和自动模式。",
          "**Ask**：就单场会议、文件夹或全部会议提问，并附来源链接。",
          "可把 MP3、M4A 或 WAV **文件**转成笔记。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**通话之后。** 对单个会议、文件夹或全部会议提问“价格最后怎么定的？”。",
          "**已有录音。** 上传 MP3、M4A 或 WAV 生成笔记。",
          "**听写。** 在 Mac 和 Windows 上按快捷键说话，再按一次即可输入到任意应用。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**设置未完成就录音。** 据 README，设置完成后才能录制；笔记和提问需要笔记模型。",
          "**以为默认支持中文。** 在更改之前，口语语言是英语。",
          "**部分 AMD 显卡总结时崩溃。** 有用户在 Radeon 680M 上[报告](https://github.com/FrigadeHQ/yogurt/issues/499)（未关闭）。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**2026 年 12 月 14 日更新的隐私政策称，录音、转写和笔记保存在你的设备上，应用没有账户、广告或分析软件。** 联网用途包括从 Hugging Face 和 GitHub 下载模型（苹果设备上部分来自 Apple）、约每天一次检查更新，以及日历链接、Granola 导入、本地网络内的 iPhone 同步和分享链接。",
          "只有分享链接会让会议内容到达 Frigade 服务器。按[政策](https://yogurt.so/privacy)，副本在你的设备上加密，密钥留在链接里；拿到完整链接的人都能阅读。链接每次最长有效 30 天。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发方的声明。官网使用 Vercel Web Analytics。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "需要了解的局限",
        "items": [
          "**准确度**：开发方称接近云端转写，慢机器上的小模型错误更多。",
          "**Windows 与 Linux 日历**：README 称通过私密日历链接接入。",
          "**受监管数据不要放进分享链接**：条款禁止以此分享受 HIPAA 保护的病历。",
          "**年龄**：不面向 16 岁以下用户。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "社区版免费（MIT）／付费 Pro",
            "主要区别": "用本地 Ollama 模型总结"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "应用 MIT／付费云方案",
            "主要区别": "以笔记为中心的编辑器，原名 Hyprnote"
          },
          {
            "应用": "[Muesli](/zh/power-local-llm/muesli-review)",
            "平台": "Mac",
            "价格／许可证": "免费／MIT",
            "主要区别": "仅 Mac 的听写与会议转写"
          }
        ],
        "note": "请核对各项目当前的许可与价格。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "会有机器人加入我的会议吗？",
            "a": "不会。README 称 Yogurt 录制麦克风和电脑声音，所以需要你自己告知对方。"
          },
          {
            "q": "Yogurt 会用我的会议训练 AI 吗？",
            "a": "开发方称不会：模型在你的电脑上运行，不会从会议中学习。"
          },
          {
            "q": "能删除已保存的数据吗？",
            "a": "可以。数据集中在一个文件夹；安全页面称卸载应用后数据仍保留，直到你删除该文件夹。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想要免费、在本机处理的会议笔记，并能接受一个年轻且迭代很快的项目，Yogurt 值得考虑。不需要时保持 AI 应用访问关闭，录音前告知参会者，重要内容对照音频核实。若需要实测准确度或经过审计的隐私保证，它目前不适合。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Yogurt 官网](https://yogurt.so)，2027 年 1 月 1 日查阅。",
          "[隐私政策](https://yogurt.so/privacy)，2026 年 12 月 14 日更新。",
          "[安全页面](https://yogurt.so/security)与[服务条款](https://yogurt.so/terms)。",
          "[README](https://github.com/FrigadeHQ/yogurt#readme) 与[发布页](https://github.com/FrigadeHQ/yogurt/releases/latest)，版本 0.3.128。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Meetily 评测](/zh/power-local-llm/meetily-review) — 用 Ollama 总结的本地会议助手。",
          "[Anarlog 评测](/zh/power-local-llm/anarlog-review) — 无机器人的会议记事本。",
          "[Muesli 评测](/zh/power-local-llm/muesli-review) — Mac 听写与转写。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    "title": "مراجعة Yogurt: ملاحظات اجتماعات على حاسوبك",
    "seoTitle": "مراجعة Yogurt: ملاحظات اجتماعات على حاسوبك",
    "intro": "[Yogurt](https://yogurt.so) تطبيق مجاني مفتوح المصدر لملاحظات الاجتماعات من شركة Frigade, Inc. في سان فرانسيسكو. يسجّل المكالمات دون روبوت، ويقول المطوّر إن النسخ والتلخيص يجريان على حاسوبك. أحدث إصدار 0.3.128 بتاريخ 29 ديسمبر 2026. قُرئ الموقع والسياسات ومستودع الشيفرة في 1 يناير 2027.",
    "metaDescription": "يسجّل Yogurt المكالمات دون روبوت، ويقول المطوّر إنه ينسخ ويلخّص على حاسوبك. مجاني برخصة MIT على Mac وWindows وLinux.",
    "twitterDescription": "Yogurt: ملاحظات اجتماعات مجانية على حاسوبك، مع إجابات من كل اجتماعاتك.",
    "audience": "لمن يريد ملاحظات اجتماعات دون روبوت سحابي ومعرفة متطلبات Yogurt ومتى يتصل وما تقرؤه تطبيقات الذكاء المربوطة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة yogurt",
    "targetKeywords": [
      "مراجعة yogurt",
      "ملاحظات اجتماعات yogurt",
      "تطبيق yogurt",
      "محاضر اجتماعات بالذكاء المحلي",
      "بديل granola مفتوح المصدر",
      "تدوين الاجتماعات دون روبوت",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**‏يسجّل Yogurt مكالماتك دون روبوت، ويقول مطوّره إنه ينسخها ويلخّصها على حاسوبك، مجانًا برخصة MIT.** ويمكنك بعدها طرح أسئلة عبر اجتماعاتك مع روابط للمصدر؛ ويعمل على Mac وWindows وLinux.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Yogurt محلياً بالكامل؟",
        "answer": "بحسب Frigade يجري التسجيل والنسخ والتلخيص والأسئلة على حاسوبك وتعمل دون اتصال بعد تنزيل النماذج. لكنه يتصل لتنزيل النماذج والتحقق من التحديثات، وعند استخدام رابط التقويم أو الاستيراد من Granola أو روابط المشاركة.",
        "bullets": [
          "مجاني دون حساب، ويقول المشروع إنه بلا قياس عن بُعد.",
          "يحتاج إلى 8 GB من الذاكرة على الأقل.",
          "وصول تطبيقات الذكاء عبر خادم MCP محلي معطّل افتراضياً."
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
        "label": "قبل تثبيت Yogurt",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Yogurt؟",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد Yogurt",
        "anchor": "setup"
      },
      {
        "label": "الميزات كما يذكرها المشروع",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "حدود ينبغي معرفتها",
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
            "text": "Yogurt تطبيق سطح مكتب يسجّل مكالماتك وميكروفونك ويحوّلها إلى نصوص وملخصات وملاحظات قابلة للبحث بنماذج تعمل على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "لا ينضم أي روبوت إلى المكالمة. وفق المطوّر، حاسوبك هو من يستمع ويكتب النص ويلخّصه."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.3.128 في 29 ديسمبر 2026.",
          "الرخصة والسعر: MIT، مجاني، دون حساب.",
          "المطوّر: Frigade, Inc. في سان فرانسيسكو.",
          "الاتصال: تنزيل النماذج والتحديثات، ثم التقويم أو Granola أو المشاركة إن استخدمتها.",
          "تطبيقات الذكاء: الوصول متوقف حتى تفعّله من الإعدادات. قد يرسل التطبيق المتصل ما يقرأه إلى نموذجه الخاص على الإنترنت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: تستند هذه المراجعة إلى الموقع وسياسة الخصوصية والشروط والمستودع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Yogurt",
        "content": "**أمران يستحقان النظر قبل التثبيت: ما يحدث عند ربط تطبيق ذكاء، وأن المشاركين في المكالمة لا يُبلّغون تلقائياً بالتسجيل.**",
        "items": [
          "وصول تطبيقات الذكاء: تذكر [صفحة الأمان](https://yogurt.so/security) أنه لا توجد كلمة مرور لكل تطبيق؛ وما دام مفعّلاً يقرأ أي برنامج بحسابك الاجتماعات والنصوص والصوت المحفوظ وأسماء الحضور وبريدهم.",
          "الموافقة: تقول [الشروط](https://yogurt.so/terms) إن إبلاغ الآخرين وأخذ موافقتهم حيث يلزم مسؤوليتك.",
          "مشكلات أبلغ عنها مستخدمون: [بلاغ مفتوح](https://github.com/FrigadeHQ/yogurt/issues/268) يقول إن صوت المكالمة لا يُلتقط على أحد الأجهزة. وكان مفتوحاً في 1 يناير 2027.",
          "Windows: يقول [README](https://github.com/FrigadeHQ/yogurt#readme) إن تحذيراً أزرق قد يظهر مع الإصدارات الجديدة وإن المثبّت موقّع من Frigade Inc.؛ تحقق من الناشر قبل التشغيل.",
          "البدائل: [Meetily](/ar/power-local-llm/meetily-review) إن كنت تستخدم Ollama، و[Anarlog](/ar/power-local-llm/anarlog-review) لمحرر يتمحور حول الملاحظات، و[Muesli](/ar/power-local-llm/muesli-review) إن كان تطبيق Mac يكفيك."
        ],
        "note": "البلاغات روايات مستخدمين وليست عيوباً مؤكدة. وهذا لا يُعد استشارة قانونية."
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "ما هو Yogurt؟",
        "content": [
          "**يسجّل Yogurt الميكروفون وصوت الحاسوب ثم ينسخ الاجتماع ويلخّصه على الجهاز نفسه.** يصفه الموقع بأنه بديل مجاني مفتوح المصدر لـ Granola وOtter وFireflies ويذكر أنه مدعوم من Y Combinator. الشيفرة في [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt).",
          "بحسب [README](https://github.com/FrigadeHQ/yogurt#readme) فإن Cohere Transcribe 2 Nano هو الخيار الأول لـ 14 لغة منها العربية والإنجليزية والألمانية والفرنسية واليابانية والكورية والصينية؛ ويغطي Parakeet 16 لغة أوروبية أخرى وWhisper الباقي. وتستخدم الملخصات نموذجاً محلياً مفتوح الأوزان من عائلات Gemma 4 أو gpt-oss أو Qwen3 عبر llama.cpp."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**Yogurt تنزيل مجاني لـ Mac وWindows وLinux، وتطبيق iPhone وApple Watch في مرحلة تجريبية عامة.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac",
            "كيفية الحصول عليه": "[نسخة Apple Silicon](https://github.com/FrigadeHQ/yogurt/releases/latest)، macOS 14.4 أو أحدث"
          },
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": "[مثبّت 64 بت](https://github.com/FrigadeHQ/yogurt/releases/latest)، Windows 10 الإصدار 2004 أو أحدث"
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول عليه": "[ملف AppImage 64 بت](https://github.com/FrigadeHQ/yogurt/releases/latest)، Ubuntu 22.04 أو أحدث"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[yogurt.so](https://yogurt.so)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[مستودع GitHub](https://github.com/FrigadeHQ/yogurt)، MIT"
          }
        ],
        "note": "يطلب README ذاكرة 8 GB على الأقل في كل منصة، ويقول إن بطاقة الرسوميات غير لازمة وإن 16 GB أو أكثر تتيح عادةً نموذج ملاحظات أكبر. حجم ملفات الإصدار نحو 204 MB (Mac) و444 MB (Windows) و578 MB (Linux)، عدا النماذج."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Yogurt",
        "content": [
          "**ثبّت، وانتظر تنزيل النماذج، ثم سجّل.**"
        ],
        "numberedItems": [
          "نزّل المثبّت من [إصدارات GitHub](https://github.com/FrigadeHQ/yogurt/releases/latest)؛ ويمكن على Mac تشغيل `brew install yogurt`.",
          "افتح التطبيق وانتظر تنزيل نموذج النسخ ثم نموذج الملاحظات.",
          "للغات غير الإنجليزية اختر اللغة من Settings → Recording & notes.",
          "أبلغ الآخرين ثم ابدأ التسجيل؛ تليه الملاحظات والملخص."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يذكرها المشروع",
        "content": [
          "**هذه أوصاف المشروع نفسه.**"
        ],
        "items": [
          "**نسخ مباشر** للمكالمات، أو بعد انتهائها على الأجهزة البطيئة.",
          "**إملاء** داخل تطبيقات أخرى باختصار لوحة المفاتيح (على Mac وWindows).",
          "**أسماء المتحدثين** من Zoom وTeams وGoogle Meet، وتمييز بالصوت في الاجتماعات الحضورية.",
          "**اللغات:** الإنجليزية افتراضياً؛ ويذكر README 99 لغة ووضع Auto.",
          "**Ask:** أسئلة عن اجتماع أو مجلد أو الكل مع رابط للمصدر.",
          "**رفع الملفات:** تحويل ملفات MP3 أو M4A أو WAV إلى ملاحظات."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**بعد المكالمة.** اسأل «ماذا قررنا بشأن الأسعار؟» عن اجتماع أو مجلد أو كل الاجتماعات.",
          "**تسجيلات سابقة.** ارفع ملف MP3 أو M4A أو WAV لتحصل على ملاحظات.",
          "**الإملاء.** على Mac وWindows اضغط الاختصار وتكلم ثم اضغطه مجددًا ليُكتب النص في أي تطبيق."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التسجيل قبل انتهاء الإعداد.** بحسب README يعمل التسجيل بعده؛ والملاحظات تحتاج إلى نموذجها.",
          "**توقع العربية افتراضيًا.** لغة الكلام هي الإنجليزية حتى تغيّرها.",
          "**انهيار أثناء التلخيص على بعض بطاقات AMD.** يوجد [بلاغ](https://github.com/FrigadeHQ/yogurt/issues/499) على Radeon 680M (مفتوح)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية المحدّثة في 14 ديسمبر 2026 إن التسجيلات والنصوص والملاحظات تبقى على جهازك، دون حسابات أو إعلانات أو برامج تحليل.** يتصل التطبيق لتنزيل النماذج من Hugging Face وGitHub (وبعضها من Apple على أجهزتها)، وللتحقق من التحديثات مرة يومياً تقريباً، ولرابط التقويم والاستيراد من Granola ومزامنة iPhone عبر شبكتك وروابط المشاركة.",
          "رابط المشاركة هو الحالة الوحيدة التي يصل فيها محتوى الاجتماع إلى خادم Frigade. بحسب [السياسة](https://yogurt.so/privacy) تُشفَّر النسخة على جهازك ويبقى المفتاح داخل الرابط؛ ويقرؤها كل من يملك الرابط كاملاً. مدة الرابط 30 يوماً كحد أقصى في كل مرة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. يستخدم الموقع Vercel Web Analytics."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "حدود ينبغي معرفتها",
        "items": [
          "**الدقة:** يقول المطوّر إنها قريبة من النسخ السحابي، وإن النماذج الأصغر على الأجهزة البطيئة تخطئ أكثر.",
          "**التقويم على Windows وLinux:** يربط برابط تقويم خاص بحسب README.",
          "**لا بيانات خاضعة للتنظيم في روابط المشاركة:** تمنع الشروط مشاركة سجلات المرضى الخاضعة لـ HIPAA بهذه الطريقة.",
          "**العمر:** لا يستهدف من هم دون 16 عاماً."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "نسخة مجتمعية مجانية (MIT) / Pro مدفوعة",
            "الفرق الرئيسي": "ملخصات بنموذج Ollama محلي"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "تطبيق MIT / خطة سحابية مدفوعة",
            "الفرق الرئيسي": "محرر يتمحور حول الملاحظات، اسمه السابق Hyprnote"
          },
          {
            "التطبيق": "[Muesli](/ar/power-local-llm/muesli-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "إملاء ونسخ اجتماعات على Mac فقط"
          }
        ],
        "note": "تحقق من الرخصة والسعر الحاليين لكل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ينضم روبوت إلى اجتماعاتي؟",
            "a": "لا. بحسب README يسجّل Yogurt الميكروفون وصوت الحاسوب، فأبلغ الآخرين بنفسك."
          },
          {
            "q": "هل يدرّب Yogurt الذكاء الاصطناعي على اجتماعاتي؟",
            "a": "يقول المطوّر لا: النماذج تعمل على حاسوبك ولا تتعلم من اجتماعاتك."
          },
          {
            "q": "هل يمكنني حذف البيانات المحفوظة؟",
            "a": "نعم. توجد في مجلد واحد، وتذكر صفحة الأمان أن إزالة التطبيق تُبقيها حتى تحذف المجلد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Yogurt من يريد ملاحظات اجتماعات مجانية تُعالَج على حاسوبه ويقبل بمشروع حديث سريع التغيّر. أبقِ وصول تطبيقات الذكاء مغلقاً ما لم تحتج إليه، وأبلغ الحاضرين قبل التسجيل، وتحقق من المهم بالرجوع إلى الصوت. ولا يناسب من يحتاج إلى دقة مقاسة أو خصوصية مدققة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Yogurt](https://yogurt.so)، قُرئ في 1 يناير 2027.",
          "[سياسة الخصوصية](https://yogurt.so/privacy)، محدّثة في 14 ديسمبر 2026.",
          "[صفحة الأمان](https://yogurt.so/security) و[الشروط](https://yogurt.so/terms).",
          "[README](https://github.com/FrigadeHQ/yogurt#readme) و[الإصدارات](https://github.com/FrigadeHQ/yogurt/releases/latest)، الإصدار 0.3.128."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي بملخصات Ollama.",
          "[مراجعة Anarlog](/ar/power-local-llm/anarlog-review) — دفتر اجتماعات دون روبوت.",
          "[مراجعة Muesli](/ar/power-local-llm/muesli-review) — إملاء ونسخ على Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — أدوات ذكاء محلي أخرى."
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
    "title": "Yogurt 리뷰: 내 컴퓨터의 회의 노트",
    "seoTitle": "Yogurt 리뷰: 내 컴퓨터의 회의 노트",
    "intro": "[Yogurt](https://yogurt.so)는 미국 샌프란시스코의 Frigade, Inc.가 만든 무료 오픈소스 회의 노트 앱입니다. 봇 없이 통화를 녹음하며, 개발사에 따르면 전사와 요약은 사용자의 컴퓨터에서 처리됩니다. 최신 버전 0.3.128은 2026년 12월 29일에 공개되었습니다. 공식 사이트, 정책, 저장소는 2027년 1월 1일에 확인했습니다.",
    "metaDescription": "Yogurt는 봇 없이 통화를 녹음하고, 개발사에 따르면 내 컴퓨터에서 전사와 요약을 합니다. MIT 무료 앱(Mac, Windows, Linux).",
    "twitterDescription": "Yogurt: 내 컴퓨터에서 쓰는 무료 회의 노트. 모든 회의에 질문할 수 있습니다.",
    "audience": "클라우드 봇 없이 회의를 기록하고 싶고, Yogurt의 요구 사양, 연결 시점, 연동된 AI 앱이 읽는 범위를 알고 싶은 분을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "yogurt 리뷰",
    "targetKeywords": [
      "yogurt 리뷰",
      "yogurt 회의록",
      "yogurt 앱",
      "로컬 ai 회의록",
      "granola 오픈소스 대안",
      "봇 없는 회의 녹음",
      "yogurt frigade"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Parakeet",
      "Gemma 4",
      "gpt-oss",
      "Qwen3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Yogurt는 봇 없이 통화를 녹음하고, 개발사에 따르면 전사와 요약을 내 컴퓨터에서 처리하는 MIT 라이선스 무료 앱입니다.** 여러 회의에 걸쳐 질문하면 출처 링크와 함께 답합니다. Mac, Windows, Linux를 지원합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Yogurt는 완전히 로컬로 작동합니까?",
        "answer": "Frigade에 따르면 녹음, 전사, 요약, 질문은 컴퓨터에서 처리되며 모델을 내려받은 뒤에는 오프라인에서도 작동합니다. 다만 모델 다운로드, 업데이트 확인, 선택 기능인 캘린더 링크, Granola 가져오기, 공유 링크에는 인터넷이 필요합니다.",
        "bullets": [
          "무료이고 계정이 없으며, 프로젝트는 원격 측정이 없다고 밝힙니다.",
          "메모리 8 GB 이상이 필요합니다.",
          "로컬 MCP 서버를 통한 AI 앱 접근은 기본적으로 꺼져 있습니다."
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
        "label": "Yogurt 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Yogurt란?",
        "anchor": "what-is-yogurt"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Yogurt 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "프로젝트가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "알아 둘 한계",
        "anchor": "who-should-not-use"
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
            "text": "Yogurt는 통화와 마이크를 녹음해 컴퓨터의 AI 모델로 전사문, 요약, 검색 가능한 노트를 만드는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "통화에 봇이 들어오지 않습니다. 개발사에 따르면 컴퓨터가 듣고 글로 옮겨 요약합니다."
          }
        ],
        "items": [
          "유지 관리: 0.3.128 버전이 2026년 12월 29일 공개되었습니다.",
          "라이선스와 가격: MIT, 무료, 계정 불필요.",
          "개발사: Frigade, Inc., 샌프란시스코.",
          "인터넷 사용: 모델 다운로드, 업데이트 확인, 선택 시 캘린더·Granola 가져오기·공유 링크.",
          "AI 앱: 설정에서 켜기 전까지 접근은 꺼져 있습니다. 연결된 앱은 읽은 내용을 자체 온라인 모델로 보낼 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 공식 사이트, 개인정보 처리방침, 이용약관, 저장소를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Yogurt 설치 전 확인 사항",
        "content": "**설치 전에 두 가지를 확인하십시오. AI 앱을 연결하면 무엇이 읽히는지, 그리고 상대방에게 녹음 사실이 자동으로 알려지지 않는다는 점입니다.**",
        "items": [
          "AI 앱 접근: [보안 페이지](https://yogurt.so/security)에 따르면 앱별 비밀번호가 없으며, 켜져 있는 동안 내 계정의 모든 프로그램이 회의, 전사문, 저장된 음성, 참석자 이름과 이메일을 읽을 수 있습니다.",
          "녹음 동의: [이용약관](https://yogurt.so/terms)은 상대에게 알리고 법이 요구하면 동의를 받는 책임이 사용자에게 있다고 정합니다.",
          "사용자 보고: [미해결 이슈](https://github.com/FrigadeHQ/yogurt/issues/268)는 한 컴퓨터에서 통화 음성이 잡히지 않는다고 합니다. 2027년 1월 1일 기준 미해결입니다.",
          "Windows: [README](https://github.com/FrigadeHQ/yogurt#readme)에 따르면 새 버전에서는 파란색 경고가 나타날 수 있고 설치 파일은 Frigade Inc.가 서명했습니다. 실행 전 게시자를 확인하십시오.",
          "대안: 이미 Ollama를 쓴다면 [Meetily](/ko/power-local-llm/meetily-review), 노트 중심 편집기를 원하면 [Anarlog](/ko/power-local-llm/anarlog-review), Mac 앱이면 충분하다면 [Muesli](/ko/power-local-llm/muesli-review)."
        ],
        "note": "이슈는 사용자의 보고이며 확인된 결함은 아닙니다. 이 글은 법률 자문이 아닙니다."
      },
      "overview": {
        "id": "what-is-yogurt",
        "title": "Yogurt란?",
        "content": [
          "**Yogurt는 마이크와 컴퓨터에서 나오는 소리를 녹음한 뒤 같은 기기에서 회의를 전사하고 요약합니다.** 공식 사이트는 Granola, Otter, Fireflies의 무료 오픈소스 대안이라고 소개하며 Y Combinator의 지원을 받는다고 밝힙니다. 코드는 [FrigadeHQ/yogurt](https://github.com/FrigadeHQ/yogurt)에 있습니다.",
          "[README](https://github.com/FrigadeHQ/yogurt#readme)에 따르면 한국어, 영어, 일본어, 중국어, 아랍어를 포함한 14개 언어는 Cohere Transcribe 2 Nano가 우선이고, 다른 유럽 16개 언어는 Parakeet, 나머지는 Whisper가 맡습니다. 요약은 llama.cpp로 실행하는 Gemma 4, gpt-oss, Qwen3 계열의 로컬 오픈 웨이트 모델을 사용합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Yogurt는 Mac, Windows, Linux용을 무료로 내려받을 수 있고, iPhone과 Apple Watch 앱은 공개 베타입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Mac",
            "받는 방법": "[Apple Silicon 버전](https://github.com/FrigadeHQ/yogurt/releases/latest), macOS 14.4 이상"
          },
          {
            "항목": "Windows",
            "받는 방법": "[64비트 설치 파일](https://github.com/FrigadeHQ/yogurt/releases/latest), Windows 10 버전 2004 이상"
          },
          {
            "항목": "Linux",
            "받는 방법": "[64비트 AppImage](https://github.com/FrigadeHQ/yogurt/releases/latest), Ubuntu 22.04 이상"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[yogurt.so](https://yogurt.so)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[yogurt.so/privacy](https://yogurt.so/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub 저장소](https://github.com/FrigadeHQ/yogurt), MIT"
          }
        ],
        "note": "README는 모든 플랫폼에서 메모리 8 GB 이상을 요구합니다. 그래픽 카드는 필요 없으며 16 GB 이상이면 보통 더 큰 노트 모델을 쓸 수 있다고 합니다. 배포 파일은 약 204 MB(Mac), 444 MB(Windows), 578 MB(Linux)이고 AI 모델은 별도로 내려받습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Yogurt 설치 방법",
        "content": [
          "**설치하고 모델 다운로드를 기다린 뒤 녹음합니다.**"
        ],
        "numberedItems": [
          "[GitHub 릴리스](https://github.com/FrigadeHQ/yogurt/releases/latest)에서 설치 파일을 받습니다. Mac에서는 `brew install yogurt`도 됩니다.",
          "앱을 열고 전사 모델, 이어서 노트 모델이 내려받아지기를 기다립니다.",
          "영어가 아니면 Settings → Recording & notes에서 언어를 고릅니다.",
          "상대에게 알린 뒤 녹음합니다. 노트와 요약이 만들어집니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 설명하는 기능",
        "content": [
          "**아래는 프로젝트의 설명입니다.**"
        ],
        "items": [
          "통화 **실시간 전사**. 느린 컴퓨터에서는 회의가 끝난 뒤 전사합니다.",
          "단축키로 다른 앱에 입력하는 **받아쓰기**(Mac, Windows).",
          "Zoom, Teams, Google Meet의 **화자 이름**과 대면 회의의 음성 기반 화자 표시.",
          "**언어**: 기본은 영어이며 README는 99개 언어와 Auto 모드를 안내합니다.",
          "**Ask**: 회의 하나, 폴더 또는 전체에 대해 질문하고 출처 링크를 받습니다.",
          "MP3, M4A, WAV **파일**을 노트로 변환합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**통화 후.** \"가격은 어떻게 정했지?\"라고 한 회의, 폴더, 전체 회의에 질문합니다.",
          "**기존 녹음.** MP3, M4A, WAV를 올려 노트를 만듭니다.",
          "**받아쓰기.** Mac과 Windows에서 단축키를 누르고 말한 뒤 다시 누르면 어떤 앱에도 입력됩니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**설정이 끝나기 전에 녹음.** README에 따르면 설정 후에 녹음이 됩니다. 노트와 질문에는 노트 모델이 필요합니다.",
          "**기본이 한국어라고 생각.** 말하는 언어는 바꾸기 전까지 영어입니다.",
          "**일부 AMD GPU에서 요약 중 충돌.** Radeon 680M [보고](https://github.com/FrigadeHQ/yogurt/issues/499)가 있습니다(미해결)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**2026년 12월 14일 갱신된 개인정보 처리방침은 녹음, 전사문, 노트가 기기에 남고 계정, 광고, 분석 소프트웨어가 없다고 밝힙니다.** Hugging Face와 GitHub에서 모델을 받을 때(Apple 기기에서는 일부를 Apple에서), 하루에 한 번 정도 업데이트를 확인할 때, 그리고 캘린더 링크, Granola 가져오기, 내 네트워크의 iPhone 동기화, 공유 링크에 인터넷을 씁니다.",
          "회의 내용이 Frigade 서버에 도달하는 경우는 공유 링크뿐입니다. [방침](https://yogurt.so/privacy)에 따르면 사본은 기기에서 암호화되고 키는 링크에 남으며, 전체 링크를 가진 사람은 누구나 읽을 수 있습니다. 링크는 한 번에 최대 30일 유지됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "모두 개발사의 설명입니다. 공식 사이트는 Vercel Web Analytics를 사용합니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "알아 둘 한계",
        "items": [
          "**정확도**: 개발사는 클라우드 전사에 가깝다고 하며, 느린 컴퓨터용 작은 모델은 오류가 더 많다고 합니다.",
          "**Windows·Linux 캘린더**: README에 따르면 비공개 캘린더 링크로 연결합니다.",
          "**공유 링크에 규제 대상 정보 금지**: 약관은 HIPAA 적용 환자 기록을 이렇게 공유하지 못하게 합니다.",
          "**연령**: 16세 미만은 대상이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "커뮤니티판 무료(MIT) / 유료 Pro",
            "주요 차이": "로컬 Ollama 모델로 요약"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "MIT 앱 / 유료 클라우드 요금제",
            "주요 차이": "노트 중심 편집기, 옛 이름 Hyprnote"
          },
          {
            "앱": "[Muesli](/ko/power-local-llm/muesli-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Mac 전용 받아쓰기와 회의 전사"
          }
        ],
        "note": "각 프로젝트의 최신 라이선스와 가격을 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "회의에 봇이 참여합니까?",
            "a": "아닙니다. README에 따르면 마이크와 컴퓨터 소리를 녹음하므로 상대에게는 직접 알려야 합니다."
          },
          {
            "q": "Yogurt가 회의 내용으로 AI를 학습시킵니까?",
            "a": "개발사는 아니라고 밝힙니다. 모델은 컴퓨터에서 실행되며 회의에서 학습하지 않습니다."
          },
          {
            "q": "저장된 데이터를 삭제할 수 있습니까?",
            "a": "가능합니다. 데이터는 한 폴더에 있으며, 보안 페이지는 앱을 제거해도 폴더를 지우기 전까지 남는다고 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "컴퓨터에서 처리되는 무료 회의 노트를 원하고 빠르게 바뀌는 신생 프로젝트를 감수할 수 있다면 Yogurt가 맞습니다. 필요하지 않으면 AI 앱 접근을 끄고, 녹음 전에 참석자에게 알리며, 중요한 부분은 음성으로 확인하십시오. 측정된 정확도나 감사를 거친 개인정보 보호가 필요하다면 적합하지 않습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Yogurt 공식 사이트](https://yogurt.so), 2027년 1월 1일 확인.",
          "[개인정보 처리방침](https://yogurt.so/privacy), 2026년 12월 14일 갱신.",
          "[보안 페이지](https://yogurt.so/security)와 [이용약관](https://yogurt.so/terms).",
          "[README](https://github.com/FrigadeHQ/yogurt#readme)와 [릴리스](https://github.com/FrigadeHQ/yogurt/releases/latest), 버전 0.3.128."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review) — Ollama로 요약하는 로컬 회의 도우미.",
          "[Anarlog 리뷰](/ko/power-local-llm/anarlog-review) — 봇 없는 회의 노트.",
          "[Muesli 리뷰](/ko/power-local-llm/muesli-review) — Mac 받아쓰기와 전사.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
