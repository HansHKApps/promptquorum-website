// AutoDoc Review: Local AI Meeting Notes That Leave Out Action Items
// Slug: autodoc-review
// Companion to: meetily-review, anarlog-review, macparakeet-review, hovor-review
// Sources (all read 2026-12-25, no hands-on testing): getautodoc.com (home, FAQ, privacy, terms), the DuetDisplay/AutoDoc GitHub README, PRIVACY.md,
// CHANGELOG.md and the v1.3.6 release (published 2026-12-16; assets autodoc-1.3.6.dmg, AutoDoc-1.3.6-arm64-mac.zip, autodoc-1.3.6-setup.exe).
// No company address or country on the privacy, terms or home pages read, so no HQ flag. The app is free; no currency figures in any block.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://getautodoc.com",
    "nugget": {
      "angle": "action items are left out of the notes",
      "fact": "The FAQ says action items are currently omitted from generated notes while Next Steps is disabled, and information classified as an action item can also be left out.",
      "sourceUrl": "https://getautodoc.com/faq",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "AutoDoc Review: Local AI Meeting Notes That Leave Out Action Items",
    "seoTitle": "AutoDoc Leaves Out Action Items: Check Before Install",
    "intro": "AutoDoc is a free, open-source meeting notes app for Mac and Windows from Duet Display, Inc. It records your screen, microphone and system audio and, according to its makers, transcribes and summarizes them with local AI on your own computer. This review reflects the AutoDoc website, its README, privacy policy and the version 1.3.6 release, as read on 25 December 2026; PromptQuorum has not installed or tested AutoDoc.",
    "metaDescription": "AutoDoc's local AI notes leave out action items for now. It needs about 10 GB for models and Apple Silicon or Windows 10. Privacy and alternatives.",
    "twitterDescription": "AutoDoc's local AI notes leave out action items for now. It needs about 10 GB for models and Apple Silicon or Windows 10. Privacy and alternatives.",
    "audience": "People who record video meetings on a Mac or Windows PC and want to know what AutoDoc needs, what it costs, what its notes leave out and which of its privacy claims the sources leave unconfirmed.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoDoc review",
    "targetKeywords": [
      "autodoc review",
      "autodoc meeting notes",
      "open source granola alternative",
      "local ai meeting notes mac windows",
      "autodoc action items",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc (version 1.3.6, released 16 December 2026) is a free, AGPL-3.0 meeting notes app for Apple Silicon Macs and Windows PCs that runs transcription and notes with local AI on your computer.** **Its own FAQ says action items are currently left out of the generated notes, so check the transcript for follow-ups.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does AutoDoc work offline?",
        "answer": "According to the README, yes after setup: recording, transcription and notes work offline once the models have been downloaded. The first run needs the network for that download, and updates and calendar sync use it too.",
        "bullets": [
          "Runs on Apple Silicon Macs with macOS 14 or later and on 64-bit Windows 10 or later.",
          "Needs 8 GB of RAM at minimum; the project recommends 16 GB or more.",
          "Labels your microphone as Me and combined system audio as Them.",
          "Records on your computer and does not join the call as a bot, per the README."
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
        "label": "Before You Install AutoDoc",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is AutoDoc?",
        "anchor": "what-is-autodoc"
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
        "label": "Pricing",
        "anchor": "pricing"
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
            "text": "AutoDoc is a free, open-source app that records meetings and writes notes with local AI models on a Mac or Windows PC."
          },
          {
            "type": "plain-terms",
            "text": "You install one app, it records your screen and audio, and it produces a transcript and editable notes on your own machine, without an account or an AI API key, according to its maker."
          }
        ],
        "items": [
          "Maintenance: version 1.3.6 was released on 16 December 2026, so no stale-project warning applies.",
          "Setup: the first run downloads local models and runtimes; the README asks for about 10 GB of free space.",
          "Languages: 27 meeting languages on supported hardware; 8 GB computers get English only.",
          "Cost: free; the FAQ says paid team or enterprise tiers may come later.",
          "Basis: the website, README, privacy policy and release page, read on 25 December 2026, with no hands-on testing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked AutoDoc. Notes quality, speed and privacy statements below are the maker's own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install AutoDoc",
        "content": "**AutoDoc's notes currently leave out action items, and it records your screen and audio, so read what it omits and what you are responsible for before the first meeting.**",
        "items": [
          "What the site does not lead with: per the [FAQ](https://getautodoc.com/faq), action items are currently omitted from generated notes while Next Steps is disabled, and information classified as an action item can also be left out.",
          "Known limit: per the [README](https://github.com/DuetDisplay/AutoDoc), Intel Macs and Windows on ARM are not supported, and 8 GB computers get English only, the smaller notes model and a longer wait after the meeting.",
          "Be careful: the [Terms](https://getautodoc.com/terms) make you responsible for the consents needed before recording others, and the README says that without the operating system's key store the encryption key is kept locally without OS protection.",
          "Alternatives: [Meetily](/power-local-llm/meetily-review), [Anarlog](/power-local-llm/anarlog-review) or [MacParakeet](/power-local-llm/macparakeet-review).",
          "What this page adds: requirements per platform, the models the README names and a comparison with other local meeting tools."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested AutoDoc."
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "What Is AutoDoc?",
        "content": [
          "**AutoDoc is an Electron desktop app that records a meeting's screen, microphone and system audio, transcribes it and writes editable notes with local AI models.** Duet Display, Inc. publishes it under AGPL-3.0 ([source code](https://github.com/DuetDisplay/AutoDoc)); the website calls it \"An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback\".",
          "Per the README, the notes run through an [Ollama](https://ollama.com) instance that AutoDoc manages, so there is no AutoDoc account and no AI API key. Clicking a note's timestamp jumps to that moment in the recording, and version 1.3.6 added a choice of which calendars it reads."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**AutoDoc is a free download for Apple Silicon Macs and 64-bit Windows PCs, from the website or the GitHub release page.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "How to get it": "[autodoc-1.3.6.dmg on the release page](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Option": "Windows (10+, x64)",
            "How to get it": "[autodoc-1.3.6-setup.exe on the release page](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Option": "Website",
            "How to get it": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "Version reviewed: 1.3.6, published on 16 December 2026 per the GitHub release page, the latest upstream release at the time of checking. The app downloads its models on first start. PromptQuorum did not download the installers; the sources read do not say whether they are code-signed."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**AutoDoc needs an Apple Silicon Mac or a 64-bit Windows PC with at least 8 GB of RAM and about 10 GB of free disk space.**"
        ],
        "columns": [
          "Item",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "Item": "System",
            "macOS": "macOS 14 or later",
            "Windows": "Windows 10 or later, 64-bit"
          },
          {
            "Item": "Processor",
            "macOS": "Apple Silicon (M1 or newer)",
            "Windows": "x64 Intel or AMD"
          },
          {
            "Item": "Memory",
            "macOS": "8 GB minimum, 16 GB+ advised",
            "Windows": "8 GB minimum, 16 GB+ advised"
          },
          {
            "Item": "GPU",
            "macOS": "Built into Apple Silicon",
            "Windows": "Optional: DirectML, 4 GB+ VRAM"
          },
          {
            "Item": "Disk",
            "macOS": "~10 GB for first-run downloads",
            "Windows": "~10 GB for first-run downloads"
          },
          {
            "Item": "Permissions",
            "macOS": "Screen, microphone, system audio",
            "Windows": "Screen, microphone, system audio"
          }
        ],
        "note": "Intel Macs and Windows on ARM are not supported. Ask AI (beta) appears only on computers that run the qwen3:4b-instruct notes model with GPU acceleration; 8 GB computers use the smaller llama3.2:3b model. Source: README."
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing",
        "content": [
          "**AutoDoc is free: the README states the AGPL-3.0 license and says no AutoDoc account or AI API key is required.**"
        ],
        "columns": [
          "Item",
          "Cost"
        ],
        "rows": [
          {
            "Item": "App",
            "Cost": "Free (AGPL-3.0)"
          },
          {
            "Item": "Account or API key",
            "Cost": "None needed, per the README"
          },
          {
            "Item": "Later paid tiers",
            "Cost": "Team or enterprise tiers may come later"
          }
        ],
        "note": "Read on 25 December 2026. The FAQ says the core local-first experience will remain accessible. The practical cost is the first-run download and the disk space for encrypted recordings."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the AutoDoc website, README or changelog; none has been tested.**"
        ],
        "items": [
          "**Capture.** Screen, microphone and system audio are recorded as separate streams; AutoDoc labels the microphone Me and the combined system audio Them and does not identify individual remote participants.",
          "**Models.** English transcription uses MLX Whisper distil-large-v3 on Mac and Parakeet TDT 0.6B v3 on Windows; notes use qwen3:4b-instruct by default.",
          "**Languages.** 27 meeting languages on supported hardware, among them German, French, Spanish, Japanese, Simplified Chinese and Korean.",
          "**Replay and search.** Click a note's timestamp to replay that moment; full-text search covers every transcript and note.",
          "**Ask AI (beta).** Questions across your meetings are answered on the computer, with qwen3:4b-instruct and a qwen3-embedding:0.6b search index.",
          "**Export.** Copy notes as plain text or export them to PDF, Word or Markdown; the README says to review generated notes before relying on them."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy in the repository says audio, video, transcripts and notes never leave your computer, and that transcription, speaker labelling and note writing run on-device.** It adds that there is no AutoDoc account and that analytics and crash reporting are strictly opt-in and contain no meeting content.",
          "The README lists the network use: the first-run model download, optional app and model updates (official updates can use a Cloudflare mirror with daily aggregate request totals), optional Google or Microsoft calendar sync where Duet's OAuth worker only exchanges tokens, and opt-in analytics. Recordings and notes are encrypted at rest with AES-256-GCM."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements; PromptQuorum has not audited the code or the network traffic. The Terms put the consents for recording others on you and say transcripts and AI notes may be inaccurate."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People in many video meetings on a recent Mac or Windows PC** who want notes and a replayable recording kept on their own machine.",
          "**Teams that do not want meeting audio sent to a cloud service** and can accept a download of about 10 GB.",
          "**Readers who prefer open-source software** under AGPL-3.0, where the code can be inspected."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Note quality.** PromptQuorum recorded no meetings, so summary quality and the Me and Them labels are the maker's claims.",
          "**Action items.** The FAQ says they are omitted for now; the sources read give no date for their return.",
          "**Offline use.** PromptQuorum did not test AutoDoc with the network off or inspect its traffic.",
          "**Installer and maker.** No statement on code signing was found, and the pages read give no company address or country."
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
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Live transcription and Ollama summaries; paid Pro tier"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Bot-free notepad; local on Apple Silicon, cloud Pro plan"
          },
          {
            "App": "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Platforms": "macOS",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Dictation, file transcription, meetings; Apple Silicon only"
          },
          {
            "App": "[Hovor](/power-local-llm/hovor-review)",
            "Platforms": "Mac, iPhone, Windows beta",
            "Price / license": "Freemium / closed source",
            "Key difference": "Dictation first; cloud by default, on-device optional"
          }
        ],
        "note": "Competitor details change often; confirm each app's current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does AutoDoc join my calls as a bot?",
            "a": "The README says AutoDoc records on your computer and does not join the call or announce itself, so you must follow the recording laws and norms that apply to your meeting."
          },
          {
            "q": "Does AutoDoc work with my calendar?",
            "a": "Yes, optionally: Google and Microsoft calendars, macOS Calendar on Mac and classic Outlook on Windows since version 1.3.6. The README says Duet's OAuth worker only exchanges tokens."
          },
          {
            "q": "Can I use AutoDoc on an Intel Mac or Windows on ARM?",
            "a": "No. The README lists Apple Silicon Macs and x64 Windows PCs only and says there is no Intel or Rosetta fallback."
          },
          {
            "q": "Which languages does AutoDoc support?",
            "a": "Per the FAQ, 27 meeting languages on supported hardware; 8 GB Macs and lower-spec Windows PCs stay English-only."
          },
          {
            "q": "What is the latest version of AutoDoc?",
            "a": "The latest release on GitHub is [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6), published on 16 December 2026. Checked on 25 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AutoDoc is a free, AGPL-3.0 meeting notes app that, per its README, keeps recording, transcription, notes and Ask AI on your Mac or Windows PC and needs no account or API key. It is updated regularly and documents its models and requirements openly. Against that, the FAQ says action items are currently left out of the notes, the first setup downloads about 10 GB, 8 GB computers get English only, the pages read name no company address or country, and PromptQuorum tested none of it. It suits people who want local AI meeting notes and will check the transcript for follow-ups; anyone who needs action items in the notes today can compare [Meetily](/power-local-llm/meetily-review) or [Anarlog](/power-local-llm/anarlog-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[AutoDoc website](https://getautodoc.com) and its [FAQ](https://getautodoc.com/faq) — product description, languages, requirements and the action-item note, checked 25 December 2026.",
          "[AutoDoc on GitHub](https://github.com/DuetDisplay/AutoDoc) — README, AGPL-3.0 license, models and the repository privacy policy, checked 25 December 2026.",
          "[AutoDoc v1.3.6 release](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6) — release date and installer files.",
          "[AutoDoc Terms](https://getautodoc.com/terms) — recording consent and accuracy disclaimers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Meetily Review](/power-local-llm/meetily-review) — a local meeting assistant with live transcription and Ollama summaries.",
          "[Anarlog Review](/power-local-llm/anarlog-review) — an open-source, bot-free meeting notepad.",
          "[MacParakeet Review](/power-local-llm/macparakeet-review) — a free Mac app for dictation and meeting recording.",
          "[Hovor Review](/power-local-llm/hovor-review) — a dictation app with optional on-device models.",
          "[Local LLM Voice & Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — the category comparison for speech tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "AutoDoc Review: Local AI Meeting Notes That Leave Out Action Items",
      "description": "AutoDoc review: a free, open-source meeting notes app for Mac and Windows with local AI. Requirements, privacy, action-item limit and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/autodoc-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a local AI meeting notes app for Mac or Windows"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "AutoDoc"
        },
        {
          "@type": "Thing",
          "name": "Local AI meeting notes"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/autodoc-review"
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
          "name": "AutoDoc Review",
          "item": "https://www.promptquorum.com/power-local-llm/autodoc-review"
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
    "title": "AutoDoc-Rezension: Lokale KI-Meeting-Notizen ohne Aufgabenpunkte",
    "seoTitle": "AutoDoc lässt Aufgabenpunkte weg: Was Sie vorab prüfen",
    "intro": "AutoDoc ist eine kostenlose Open-Source-App für Meeting-Notizen unter Mac und Windows von Duet Display, Inc. Sie nimmt Bildschirm, Mikrofon und Systemton auf und transkribiert und fasst sie laut den Entwicklern mit lokaler KI auf dem eigenen Rechner zusammen. Diese Rezension gibt Website, README, Datenschutzerklärung und das Release 1.3.6 wieder, gelesen am 25. Dezember 2026; PromptQuorum hat AutoDoc weder installiert noch getestet.",
    "metaDescription": "AutoDocs lokale KI-Notizen lassen Aufgabenpunkte derzeit weg. Rund 10 GB für Modelle, Apple Silicon oder Windows 10. Datenschutz und Alternativen.",
    "twitterDescription": "AutoDocs lokale KI-Notizen lassen Aufgabenpunkte derzeit weg. Rund 10 GB für Modelle, Apple Silicon oder Windows 10. Datenschutz und Alternativen.",
    "audience": "Menschen, die Videomeetings auf einem Mac oder Windows-PC aufnehmen und wissen möchten, was AutoDoc benötigt, was es kostet, was die Notizen auslassen und welche Datenschutzangaben die Quellen unbestätigt lassen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoDoc Rezension",
    "targetKeywords": [
      "autodoc rezension",
      "autodoc meeting notizen",
      "open source granola alternative",
      "lokale ki meeting notizen mac windows",
      "autodoc aufgaben",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc (Version 1.3.6, veröffentlicht am 16. Dezember 2026) ist eine kostenlose Meeting-Notizen-App unter AGPL-3.0 für Macs mit Apple Silicon und Windows-PCs, die Transkription und Notizen mit lokaler KI auf Ihrem Rechner erzeugt.** **Laut eigener FAQ fehlen in den erzeugten Notizen derzeit Aufgabenpunkte (Action Items); prüfen Sie das Transkript auf Folgeaufgaben.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert AutoDoc offline?",
        "answer": "Laut README ja, nach der Einrichtung: Aufnahme, Transkription und Notizen laufen offline, sobald die Modelle geladen sind. Der erste Start braucht dafür das Netz, ebenso Updates und der Kalenderabgleich.",
        "bullets": [
          "Läuft auf Macs mit Apple Silicon ab macOS 14 und auf 64-Bit-Windows ab Version 10.",
          "Benötigt mindestens 8 GB RAM; das Projekt empfiehlt 16 GB oder mehr.",
          "Kennzeichnet Ihr Mikrofon als „Me“ und den gemischten Systemton als „Them“.",
          "Nimmt auf Ihrem Rechner auf und tritt dem Anruf laut README nicht als Bot bei."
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
        "label": "Bevor Sie AutoDoc installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist AutoDoc?",
        "anchor": "what-is-autodoc"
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
        "label": "Preise",
        "anchor": "pricing"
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
            "text": "AutoDoc ist eine kostenlose Open-Source-App, die Meetings aufnimmt und mit lokalen KI-Modellen auf einem Mac oder Windows-PC Notizen schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine App, sie nimmt Bildschirm und Ton auf und erstellt auf Ihrem eigenen Rechner ein Transkript und bearbeitbare Notizen, laut Hersteller ohne Konto und ohne KI-API-Schlüssel."
          }
        ],
        "items": [
          "Pflege: Version 1.3.6 erschien am 16. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Einrichtung: Beim ersten Start lädt die App lokale Modelle und Laufzeiten; die README nennt rund 10 GB freien Speicher.",
          "Sprachen: 27 Meeting-Sprachen auf unterstützter Hardware; Rechner mit 8 GB bieten nur Englisch.",
          "Kosten: kostenlos; laut FAQ können später kostenpflichtige Team- oder Enterprise-Stufen folgen.",
          "Grundlage: Website, README, Datenschutzerklärung und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat AutoDoc weder installiert noch ausgeführt oder gemessen. Aussagen zu Notizqualität, Geschwindigkeit und Datenschutz unten sind die des Herstellers."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie AutoDoc installieren",
        "content": "**Die Notizen von AutoDoc lassen derzeit Aufgabenpunkte weg, und die App zeichnet Bildschirm und Ton auf. Lesen Sie daher vor dem ersten Meeting, was fehlt und wofür Sie verantwortlich sind.**",
        "items": [
          "Was die Website nicht vorn nennt: Laut [FAQ](https://getautodoc.com/faq) fehlen Aufgabenpunkte in den erzeugten Notizen, solange „Next Steps“ deaktiviert ist; auch als Aufgabe eingestufte Informationen können fehlen.",
          "Bekannte Grenze: Laut [README](https://github.com/DuetDisplay/AutoDoc) werden Intel-Macs und Windows auf ARM nicht unterstützt, und Rechner mit 8 GB bekommen nur Englisch, das kleinere Notizmodell und eine längere Wartezeit nach dem Meeting.",
          "Vorsicht: Die [Nutzungsbedingungen](https://getautodoc.com/terms) machen Sie für die nötigen Einwilligungen zum Aufzeichnen anderer verantwortlich, und laut README liegt der Schlüssel ohne den Schlüsselspeicher des Betriebssystems lokal ohne OS-Schutz.",
          "Alternativen: [Meetily](/de/power-local-llm/meetily-review), [Anarlog](/de/power-local-llm/anarlog-review) oder [MacParakeet](/de/power-local-llm/macparakeet-review).",
          "Was diese Seite ergänzt: Anforderungen je Plattform, die in der README genannten Modelle und einen Vergleich mit anderen lokalen Meeting-Werkzeugen."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat AutoDoc nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "Was ist AutoDoc?",
        "content": [
          "**AutoDoc ist eine Electron-Desktop-App, die Bildschirm, Mikrofon und Systemton eines Meetings aufnimmt, transkribiert und mit lokalen KI-Modellen bearbeitbare Notizen schreibt.** Duet Display, Inc. veröffentlicht sie unter AGPL-3.0 ([Quellcode](https://github.com/DuetDisplay/AutoDoc)); die Website nennt sie „An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback“.",
          "Laut README laufen die Notizen über eine von AutoDoc verwaltete [Ollama](https://ollama.com)-Instanz, es gibt also kein AutoDoc-Konto und keinen KI-API-Schlüssel. Ein Klick auf den Zeitstempel einer Notiz springt zu dieser Stelle der Aufnahme, und Version 1.3.6 ergänzte die Wahl der gelesenen Kalender."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**AutoDoc ist ein kostenloser Download für Macs mit Apple Silicon und 64-Bit-Windows-PCs, von der Website oder der GitHub-Release-Seite.**"
        ],
        "columns": [
          "Option",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "Bezugsquelle": "[autodoc-1.3.6.dmg auf der Release-Seite](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Option": "Windows (ab 10, x64)",
            "Bezugsquelle": "[autodoc-1.3.6-setup.exe auf der Release-Seite](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Option": "Website",
            "Bezugsquelle": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezugsquelle": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "Option": "Quellcode",
            "Bezugsquelle": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "Geprüfte Version: 1.3.6, laut GitHub-Release-Seite am 16. Dezember 2026 veröffentlicht und zum Prüfzeitpunkt das neueste Upstream-Release. Die App lädt ihre Modelle beim ersten Start. PromptQuorum hat die Installer nicht heruntergeladen; die gelesenen Quellen sagen nicht, ob sie code-signiert sind."
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen",
        "content": [
          "**AutoDoc benötigt einen Mac mit Apple Silicon oder einen 64-Bit-Windows-PC mit mindestens 8 GB RAM und rund 10 GB freiem Speicherplatz.**"
        ],
        "columns": [
          "Punkt",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "Punkt": "System",
            "macOS": "macOS 14 oder neuer",
            "Windows": "Windows 10 oder neuer, 64-Bit"
          },
          {
            "Punkt": "Prozessor",
            "macOS": "Apple Silicon (M1 oder neuer)",
            "Windows": "x64 Intel oder AMD"
          },
          {
            "Punkt": "Arbeitsspeicher",
            "macOS": "mind. 8 GB, ab 16 GB empfohlen",
            "Windows": "mind. 8 GB, ab 16 GB empfohlen"
          },
          {
            "Punkt": "GPU",
            "macOS": "In Apple Silicon enthalten",
            "Windows": "Optional: DirectML, ab 4 GB VRAM"
          },
          {
            "Punkt": "Speicherplatz",
            "macOS": "ca. 10 GB für den ersten Download",
            "Windows": "ca. 10 GB für den ersten Download"
          },
          {
            "Punkt": "Berechtigungen",
            "macOS": "Bildschirm, Mikrofon, Systemton",
            "Windows": "Bildschirm, Mikrofon, Systemton"
          }
        ],
        "note": "Intel-Macs und Windows auf ARM werden nicht unterstützt. Ask AI (Beta) erscheint nur auf Rechnern, die das Notizmodell qwen3:4b-instruct mit GPU-Beschleunigung ausführen; Rechner mit 8 GB nutzen das kleinere llama3.2:3b. Quelle: README."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise",
        "content": [
          "**AutoDoc ist kostenlos: Die README nennt die Lizenz AGPL-3.0 und sagt, dass weder ein AutoDoc-Konto noch ein KI-API-Schlüssel nötig ist.**"
        ],
        "columns": [
          "Posten",
          "Kosten"
        ],
        "rows": [
          {
            "Posten": "App",
            "Kosten": "Kostenlos (AGPL-3.0)"
          },
          {
            "Posten": "Konto oder API-Schlüssel",
            "Kosten": "Laut README nicht nötig"
          },
          {
            "Posten": "Spätere Bezahlstufen",
            "Kosten": "Team- oder Enterprise-Stufen können folgen"
          }
        ],
        "note": "Gelesen am 25. Dezember 2026. Laut FAQ bleibt das lokale Kernangebot zugänglich. Der praktische Aufwand ist der erste Download und der Speicher für verschlüsselte Aufnahmen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt aus Website, README oder Changelog von AutoDoc; keiner wurde getestet.**"
        ],
        "items": [
          "**Aufnahme.** Bildschirm, Mikrofon und Systemton werden als getrennte Spuren aufgezeichnet; AutoDoc kennzeichnet das Mikrofon als „Me“ und den gemischten Systemton als „Them“ und erkennt keine einzelnen Gesprächspartner.",
          "**Modelle.** Englische Transkription nutzt MLX Whisper distil-large-v3 auf dem Mac und Parakeet TDT 0.6B v3 unter Windows; Notizen verwenden standardmäßig qwen3:4b-instruct.",
          "**Sprachen.** 27 Meeting-Sprachen auf unterstützter Hardware, darunter Deutsch, Französisch, Spanisch, Japanisch, vereinfachtes Chinesisch und Koreanisch.",
          "**Wiedergabe und Suche.** Ein Klick auf den Zeitstempel einer Notiz spielt diese Stelle ab; die Volltextsuche deckt alle Transkripte und Notizen ab.",
          "**Ask AI (Beta).** Fragen über alle Meetings werden auf dem Rechner beantwortet, mit qwen3:4b-instruct und einem Suchindex aus qwen3-embedding:0.6b.",
          "**Export.** Notizen lassen sich als Text kopieren oder als PDF, Word oder Markdown exportieren; laut README sollten erzeugte Notizen vor der Nutzung geprüft werden."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Datenschutzerklärung im Repository sagt, dass Audio, Video, Transkripte und Notizen Ihren Rechner nie verlassen und dass Transkription, Sprecherzuordnung und Notizerstellung auf dem Gerät laufen.** Sie fügt hinzu, dass es kein AutoDoc-Konto gibt und dass Analyse und Absturzberichte strikt optional sind und keine Meeting-Inhalte enthalten.",
          "Die README listet die Netzwerknutzung auf: den Modell-Download beim ersten Start, optionale App- und Modell-Updates (offizielle Updates können einen Cloudflare-Spiegel mit täglichen Gesamtzahlen der Anfragen nutzen), optionalen Google- oder Microsoft-Kalenderabgleich, bei dem der OAuth-Worker von Duet nur Tokens tauscht, und optionale Analyse. Aufnahmen und Notizen sind im Ruhezustand mit AES-256-GCM verschlüsselt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Aussagen des Herstellers; PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft. Die Bedingungen legen die Einwilligungen für Aufnahmen anderer in Ihre Verantwortung und nennen Transkripte und KI-Notizen möglicherweise ungenau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Menschen mit vielen Videomeetings auf einem aktuellen Mac oder Windows-PC,** die Notizen und eine abspielbare Aufnahme auf dem eigenen Rechner behalten möchten.",
          "**Teams, die Meeting-Audio nicht an einen Cloud-Dienst senden wollen** und einen Download von rund 10 GB akzeptieren.",
          "**Leserinnen und Leser, die Open-Source-Software bevorzugen:** AGPL-3.0, der Code ist einsehbar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Notizqualität.** PromptQuorum hat keine Meetings aufgezeichnet; Zusammenfassungsqualität und die Zuordnung „Me“ und „Them“ sind Angaben des Herstellers.",
          "**Aufgabenpunkte.** Laut FAQ fehlen sie vorerst; die gelesenen Quellen nennen kein Datum für ihre Rückkehr.",
          "**Offline-Betrieb.** PromptQuorum hat AutoDoc nicht ohne Netz getestet und den Datenverkehr nicht geprüft.",
          "**Installer und Hersteller.** Eine Aussage zur Code-Signatur fand sich nicht, und die gelesenen Seiten nennen weder Firmenadresse noch Land."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Hauptunterschied": "Live-Transkription, Ollama-Zusammenfassungen; Pro-Stufe"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Hauptunterschied": "Notizbuch ohne Bot; lokal auf Apple Silicon, Cloud-Pro"
          },
          {
            "App": "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Diktat, Dateien, Meetings; nur Apple Silicon"
          },
          {
            "App": "[Hovor](/de/power-local-llm/hovor-review)",
            "Plattformen": "Mac, iPhone, Windows-Beta",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Hauptunterschied": "Zuerst Diktat; standardmäßig Cloud, lokal optional"
          }
        ],
        "note": "Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite der App."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Tritt AutoDoc meinen Anrufen als Bot bei?",
            "a": "Laut README nimmt AutoDoc auf Ihrem Rechner auf und tritt dem Anruf nicht bei und kündigt sich nicht an; Sie müssen die für Ihr Meeting geltenden Aufzeichnungsgesetze und -regeln beachten."
          },
          {
            "q": "Arbeitet AutoDoc mit meinem Kalender?",
            "a": "Ja, optional: Google- und Microsoft-Kalender, seit Version 1.3.6 auch macOS Kalender auf dem Mac und klassisches Outlook unter Windows. Laut README tauscht der OAuth-Worker von Duet nur Tokens."
          },
          {
            "q": "Kann ich AutoDoc auf einem Intel-Mac oder Windows auf ARM nutzen?",
            "a": "Nein. Die README nennt nur Macs mit Apple Silicon und x64-Windows-PCs und sagt, es gebe keinen Intel- oder Rosetta-Ersatz."
          },
          {
            "q": "Welche Sprachen unterstützt AutoDoc?",
            "a": "Laut FAQ 27 Meeting-Sprachen auf unterstützter Hardware; Macs mit 8 GB und schwächere Windows-PCs bleiben bei Englisch."
          },
          {
            "q": "Was ist die neueste Version von AutoDoc?",
            "a": "Die neueste Version auf GitHub ist [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6), veröffentlicht am 16. Dezember 2026. Geprüft am 25. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "AutoDoc ist eine kostenlose Meeting-Notizen-App unter AGPL-3.0, die laut README Aufnahme, Transkription, Notizen und Ask AI auf Ihrem Mac oder Windows-PC hält und weder Konto noch API-Schlüssel braucht. Sie wird regelmäßig aktualisiert und beschreibt Modelle und Anforderungen offen. Dagegen fehlen laut FAQ derzeit Aufgabenpunkte in den Notizen, die erste Einrichtung lädt rund 10 GB, Rechner mit 8 GB bekommen nur Englisch, die gelesenen Seiten nennen weder Firmenadresse noch Land, und PromptQuorum hat nichts davon getestet. Sie eignet sich für Menschen, die lokale KI-Meeting-Notizen wollen und das Transkript auf Folgeaufgaben prüfen; wer Aufgabenpunkte schon heute in den Notizen braucht, kann [Meetily](/de/power-local-llm/meetily-review) oder [Anarlog](/de/power-local-llm/anarlog-review) vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[AutoDoc-Website](https://getautodoc.com) und [FAQ](https://getautodoc.com/faq) — Produktbeschreibung, Sprachen, Anforderungen und der Hinweis zu Aufgabenpunkten, geprüft am 25. Dezember 2026.",
          "[AutoDoc auf GitHub](https://github.com/DuetDisplay/AutoDoc) — README, AGPL-3.0-Lizenz, Modelle und die Datenschutzerklärung im Repository, geprüft am 25. Dezember 2026.",
          "[AutoDoc-Release v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6) — Veröffentlichungsdatum und Installer-Dateien.",
          "[AutoDoc-Nutzungsbedingungen](https://getautodoc.com/terms) — Einwilligung zur Aufnahme und Haftungsausschlüsse zur Genauigkeit."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Meetily-Rezension](/de/power-local-llm/meetily-review) — ein lokaler Meeting-Assistent mit Live-Transkription und Ollama-Zusammenfassungen.",
          "[Anarlog-Rezension](/de/power-local-llm/anarlog-review) — ein quelloffenes Meeting-Notizbuch ohne Bot.",
          "[MacParakeet-Rezension](/de/power-local-llm/macparakeet-review) — eine kostenlose Mac-App für Diktat und Meeting-Aufnahmen.",
          "[Hovor-Rezension](/de/power-local-llm/hovor-review) — eine Diktier-App mit optionalen Modellen auf dem Gerät.",
          "[Lokale LLM-Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — der Kategorievergleich für Sprachwerkzeuge."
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
    "title": "Reseña de AutoDoc: notas de reuniones con IA local que omiten las tareas",
    "seoTitle": "AutoDoc omite las tareas en las notas: qué revisar antes",
    "intro": "AutoDoc es una app gratuita y de código abierto para notas de reuniones en Mac y Windows, de Duet Display, Inc. Graba la pantalla, el micrófono y el audio del sistema y, según sus creadores, los transcribe y resume con IA local en tu propio equipo. Esta reseña refleja el sitio web, el README, la política de privacidad y la versión 1.3.6, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado AutoDoc.",
    "metaDescription": "Las notas con IA local de AutoDoc omiten por ahora las tareas. Necesita 10 GB para modelos y Apple Silicon o Windows 10. Privacidad y alternativas.",
    "twitterDescription": "Las notas con IA local de AutoDoc omiten por ahora las tareas. Necesita 10 GB para modelos y Apple Silicon o Windows 10. Privacidad y alternativas.",
    "audience": "Personas que graban videorreuniones en un Mac o un PC con Windows y quieren saber qué necesita AutoDoc, cuánto cuesta, qué dejan fuera sus notas y qué afirmaciones de privacidad las fuentes no confirman.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de AutoDoc",
    "targetKeywords": [
      "reseña autodoc",
      "autodoc notas de reuniones",
      "alternativa open source a granola",
      "notas de reuniones con ia local mac windows",
      "autodoc tareas",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc (versión 1.3.6, publicada el 16 de diciembre de 2026) es una app gratuita de notas de reuniones con licencia AGPL-3.0 para Mac con Apple Silicon y PC con Windows que hace la transcripción y las notas con IA local en tu equipo.** **Su propia FAQ dice que las notas generadas dejan fuera por ahora las tareas (action items), así que revisa la transcripción para ver qué queda pendiente.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿AutoDoc funciona sin conexión?",
        "answer": "Según el README, sí, tras la configuración: la grabación, la transcripción y las notas funcionan sin conexión una vez descargados los modelos. El primer arranque necesita la red para esa descarga, y también las actualizaciones y la sincronización del calendario.",
        "bullets": [
          "Funciona en Mac con Apple Silicon y macOS 14 o posterior, y en Windows 10 o posterior de 64 bits.",
          "Necesita 8 GB de RAM como mínimo; el proyecto recomienda 16 GB o más.",
          "Etiqueta tu micrófono como Me y el audio del sistema combinado como Them.",
          "Graba en tu equipo y, según el README, no se une a la llamada como bot."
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
        "label": "Antes de instalar AutoDoc",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es AutoDoc?",
        "anchor": "what-is-autodoc"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Precios",
        "anchor": "pricing"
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
            "text": "AutoDoc es una app gratuita y de código abierto que graba reuniones y escribe notas con modelos de IA local en un Mac o un PC con Windows."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una app, graba tu pantalla y tu audio y genera una transcripción y notas editables en tu propio equipo, sin cuenta ni clave de API de IA, según su creador."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.3.6 salió el 16 de diciembre de 2026, así que no se aplica ningún aviso de proyecto abandonado.",
          "Configuración: el primer arranque descarga modelos y entornos locales; el README pide unos 10 GB libres.",
          "Idiomas: 27 idiomas de reunión en hardware compatible; los equipos de 8 GB solo ofrecen inglés.",
          "Coste: gratis; la FAQ dice que más adelante pueden llegar planes de pago para equipos o empresas.",
          "Base: el sitio web, el README, la política de privacidad y la página de la versión, leídos el 25 de diciembre de 2026, sin pruebas propias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido AutoDoc. Las afirmaciones sobre calidad de las notas, velocidad y privacidad son del propio creador."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar AutoDoc",
        "content": "**Las notas de AutoDoc dejan fuera por ahora las tareas y la app graba tu pantalla y tu audio, así que revisa qué omite y de qué eres responsable antes de la primera reunión.**",
        "items": [
          "Lo que el sitio no destaca: según la [FAQ](https://getautodoc.com/faq), las tareas se omiten de las notas generadas mientras Next Steps esté desactivado, y la información clasificada como tarea también puede quedar fuera.",
          "Límite conocido: según el [README](https://github.com/DuetDisplay/AutoDoc), no se admiten Mac con Intel ni Windows en ARM, y los equipos de 8 GB reciben solo inglés, el modelo de notas más pequeño y una espera mayor tras la reunión.",
          "Cuidado: los [Términos](https://getautodoc.com/terms) te hacen responsable de los consentimientos necesarios para grabar a otras personas, y según el README, sin el almacén de claves del sistema la clave de cifrado se guarda localmente sin protección del sistema.",
          "Alternativas: [Meetily](/es/power-local-llm/meetily-review), [Anarlog](/es/power-local-llm/anarlog-review) o [MacParakeet](/es/power-local-llm/macparakeet-review).",
          "Lo que añade esta página: los requisitos por plataforma, los modelos que cita el README y una comparación con otras herramientas locales para reuniones."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado AutoDoc."
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "¿Qué es AutoDoc?",
        "content": [
          "**AutoDoc es una app de escritorio basada en Electron que graba la pantalla, el micrófono y el audio del sistema de una reunión, la transcribe y escribe notas editables con modelos de IA local.** Duet Display, Inc. la publica bajo AGPL-3.0 ([código fuente](https://github.com/DuetDisplay/AutoDoc)); el sitio web la presenta como \"An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback\".",
          "Según el README, las notas se generan con una instancia de [Ollama](https://ollama.com) que gestiona AutoDoc, por lo que no hay cuenta de AutoDoc ni clave de API de IA. Al hacer clic en la marca de tiempo de una nota se salta a ese momento de la grabación, y la versión 1.3.6 añadió la elección de los calendarios que lee."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**AutoDoc se descarga gratis para Mac con Apple Silicon y PC con Windows de 64 bits, desde el sitio web o la página de versiones de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac (Apple Silicon)",
            "Cómo conseguirlo": "[autodoc-1.3.6.dmg en la página de la versión](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Opción": "Windows (10 o posterior, x64)",
            "Cómo conseguirlo": "[autodoc-1.3.6-setup.exe en la página de la versión](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "Versión revisada: 1.3.6, publicada el 16 de diciembre de 2026 según la página de versiones de GitHub, la más reciente del proyecto en el momento de la consulta. La app descarga sus modelos en el primer arranque. PromptQuorum no descargó los instaladores; las fuentes leídas no dicen si están firmados."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**AutoDoc necesita un Mac con Apple Silicon o un PC con Windows de 64 bits con al menos 8 GB de RAM y unos 10 GB de disco libre.**"
        ],
        "columns": [
          "Elemento",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "Elemento": "Sistema",
            "macOS": "macOS 14 o posterior",
            "Windows": "Windows 10 o posterior, 64 bits"
          },
          {
            "Elemento": "Procesador",
            "macOS": "Apple Silicon (M1 o posterior)",
            "Windows": "Intel o AMD x64"
          },
          {
            "Elemento": "Memoria",
            "macOS": "mín. 8 GB, 16 GB+ aconsejado",
            "Windows": "mín. 8 GB, 16 GB+ aconsejado"
          },
          {
            "Elemento": "GPU",
            "macOS": "Integrada en Apple Silicon",
            "Windows": "Opcional: DirectML, 4 GB+ de VRAM"
          },
          {
            "Elemento": "Disco",
            "macOS": "~10 GB para las descargas iniciales",
            "Windows": "~10 GB para las descargas iniciales"
          },
          {
            "Elemento": "Permisos",
            "macOS": "Pantalla, micrófono, audio del sistema",
            "Windows": "Pantalla, micrófono, audio del sistema"
          }
        ],
        "note": "No se admiten Mac con Intel ni Windows en ARM. Ask AI (beta) solo aparece en equipos que ejecutan el modelo de notas qwen3:4b-instruct con aceleración por GPU; los equipos de 8 GB usan el modelo más pequeño llama3.2:3b. Fuente: README."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precios",
        "content": [
          "**AutoDoc es gratis: el README indica la licencia AGPL-3.0 y dice que no hace falta cuenta de AutoDoc ni clave de API de IA.**"
        ],
        "columns": [
          "Concepto",
          "Coste"
        ],
        "rows": [
          {
            "Concepto": "App",
            "Coste": "Gratis (AGPL-3.0)"
          },
          {
            "Concepto": "Cuenta o clave de API",
            "Coste": "No hace falta, según el README"
          },
          {
            "Concepto": "Planes de pago futuros",
            "Coste": "Pueden llegar planes para equipos o empresas"
          }
        ],
        "note": "Consultado el 25 de diciembre de 2026. La FAQ dice que la experiencia local básica seguirá siendo accesible. El coste práctico es la descarga inicial y el espacio para grabaciones cifradas."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto de abajo procede del sitio web, el README o el registro de cambios de AutoDoc; ninguno se ha probado.**"
        ],
        "items": [
          "**Captura.** La pantalla, el micrófono y el audio del sistema se graban como pistas separadas; AutoDoc etiqueta el micrófono como Me y el audio del sistema combinado como Them, y no identifica a cada participante remoto.",
          "**Modelos.** La transcripción en inglés usa MLX Whisper distil-large-v3 en Mac y Parakeet TDT 0.6B v3 en Windows; las notas usan qwen3:4b-instruct por defecto.",
          "**Idiomas.** 27 idiomas de reunión en hardware compatible, entre ellos alemán, francés, español, japonés, chino simplificado y coreano.",
          "**Reproducción y búsqueda.** Al hacer clic en la marca de tiempo de una nota se reproduce ese momento; la búsqueda de texto completo abarca todas las transcripciones y notas.",
          "**Ask AI (beta).** Las preguntas sobre tus reuniones se responden en el equipo, con qwen3:4b-instruct y un índice de búsqueda con qwen3-embedding:0.6b.",
          "**Exportación.** Las notas se copian como texto sin formato o se exportan a PDF, Word o Markdown; el README dice que conviene revisar las notas generadas antes de fiarse de ellas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad del repositorio dice que el audio, el vídeo, las transcripciones y las notas nunca salen de tu equipo, y que la transcripción, el etiquetado de hablantes y la redacción de notas se ejecutan en el dispositivo.** Añade que no hay cuenta de AutoDoc y que la analítica y los informes de fallos son estrictamente opcionales y no contienen contenido de reuniones.",
          "El README enumera el uso de la red: la descarga de modelos del primer arranque, las actualizaciones opcionales de la app y de los modelos (las oficiales pueden usar un espejo de Cloudflare con totales diarios agregados de solicitudes), la sincronización opcional con Google o Microsoft Calendar, donde el worker OAuth de Duet solo intercambia tokens, y la analítica opcional. Las grabaciones y las notas se cifran en reposo con AES-256-GCM."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del creador; PromptQuorum no ha auditado el código ni el tráfico de red. Los Términos ponen en tus manos los consentimientos para grabar a otras personas y dicen que las transcripciones y las notas con IA pueden ser inexactas."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Personas con muchas videorreuniones en un Mac o un PC con Windows recientes** que quieren conservar notas y una grabación reproducible en su propio equipo.",
          "**Equipos que no quieren enviar el audio de sus reuniones a un servicio en la nube** y pueden aceptar una descarga de unos 10 GB.",
          "**Quien prefiere software de código abierto** con licencia AGPL-3.0, cuyo código se puede inspeccionar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de las notas.** PromptQuorum no grabó reuniones, así que la calidad de los resúmenes y las etiquetas Me y Them son afirmaciones del creador.",
          "**Tareas.** La FAQ dice que se omiten por ahora; las fuentes leídas no dan fecha para su regreso.",
          "**Uso sin conexión.** PromptQuorum no probó AutoDoc sin red ni inspeccionó su tráfico.",
          "**Instalador y creador.** No se encontró ninguna declaración sobre la firma del código, y las páginas leídas no dan dirección de empresa ni país."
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
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Transcripción en vivo y resúmenes con Ollama; plan Pro"
          },
          {
            "App": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Bloc sin bot; local en Apple Silicon, Pro en la nube"
          },
          {
            "App": "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Dictado, archivos y reuniones; solo Apple Silicon"
          },
          {
            "App": "[Hovor](/es/power-local-llm/hovor-review)",
            "Plataformas": "Mac, iPhone, Windows beta",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "Dictado ante todo; nube por defecto, local opcional"
          }
        ],
        "note": "Los datos de los competidores cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AutoDoc se une a mis llamadas como bot?",
            "a": "El README dice que AutoDoc graba en tu equipo y no se une a la llamada ni se anuncia, así que debes cumplir las leyes y normas de grabación que se apliquen a tu reunión."
          },
          {
            "q": "¿AutoDoc funciona con mi calendario?",
            "a": "Sí, de forma opcional: calendarios de Google y Microsoft y, desde la versión 1.3.6, el Calendario de macOS en Mac y Outlook clásico en Windows. Según el README, el worker OAuth de Duet solo intercambia tokens."
          },
          {
            "q": "¿Puedo usar AutoDoc en un Mac con Intel o en Windows en ARM?",
            "a": "No. El README solo nombra Mac con Apple Silicon y PC con Windows x64, y dice que no hay alternativa para Intel ni Rosetta."
          },
          {
            "q": "¿Qué idiomas admite AutoDoc?",
            "a": "Según la FAQ, 27 idiomas de reunión en hardware compatible; los Mac de 8 GB y los PC con Windows de menor potencia se quedan solo en inglés."
          },
          {
            "q": "¿Cuál es la última versión de AutoDoc?",
            "a": "La última versión en GitHub es [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6), publicada el 16 de diciembre de 2026. Consultado el 25 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "AutoDoc es una app gratuita de notas de reuniones con licencia AGPL-3.0 que, según su README, mantiene la grabación, la transcripción, las notas y Ask AI en tu Mac o tu PC con Windows y no necesita cuenta ni clave de API. Se actualiza con regularidad y documenta con claridad sus modelos y requisitos. En contra, la FAQ dice que las notas dejan fuera por ahora las tareas, la primera configuración descarga unos 10 GB, los equipos de 8 GB solo ofrecen inglés, las páginas leídas no dan dirección de empresa ni país, y PromptQuorum no probó nada de esto. Encaja con quien quiere notas de reuniones con IA local y revisará la transcripción para ver qué queda pendiente; quien necesite tareas en las notas hoy puede comparar [Meetily](/es/power-local-llm/meetily-review) o [Anarlog](/es/power-local-llm/anarlog-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de AutoDoc](https://getautodoc.com) y su [FAQ](https://getautodoc.com/faq) — descripción del producto, idiomas, requisitos y la nota sobre las tareas, consultado el 25 de diciembre de 2026.",
          "[AutoDoc en GitHub](https://github.com/DuetDisplay/AutoDoc) — README, licencia AGPL-3.0, modelos y la política de privacidad del repositorio, consultado el 25 de diciembre de 2026.",
          "[Versión v1.3.6 de AutoDoc](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6) — fecha de publicación y archivos del instalador.",
          "[Términos de AutoDoc](https://getautodoc.com/terms) — consentimiento para grabar y descargos sobre la exactitud."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Meetily](/es/power-local-llm/meetily-review) — un asistente de reuniones local con transcripción en vivo y resúmenes con Ollama.",
          "[Reseña de Anarlog](/es/power-local-llm/anarlog-review) — un bloc de notas de reuniones de código abierto y sin bot.",
          "[Reseña de MacParakeet](/es/power-local-llm/macparakeet-review) — una app gratuita para Mac de dictado y grabación de reuniones.",
          "[Reseña de Hovor](/es/power-local-llm/hovor-review) — una app de dictado con modelos opcionales en el dispositivo.",
          "[Voz y audio con LLM locales: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — la comparativa de la categoría de herramientas de voz."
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
    "title": "Test d’AutoDoc : notes de réunion avec IA locale, sans les tâches à faire",
    "seoTitle": "AutoDoc omet les tâches à faire : à vérifier avant",
    "intro": "AutoDoc est une application gratuite et open source de notes de réunion pour Mac et Windows, éditée par Duet Display, Inc. Elle enregistre l’écran, le micro et le son du système et, selon ses auteurs, les transcrit et les résume avec une IA locale sur votre propre ordinateur. Ce test reflète le site web, le README, la politique de confidentialité et la version 1.3.6, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé AutoDoc.",
    "metaDescription": "Les notes IA locales d’AutoDoc omettent les tâches à faire. Prévoyez 10 Go de modèles, Apple Silicon ou Windows 10. Confidentialité, alternatives.",
    "twitterDescription": "Les notes IA locales d’AutoDoc omettent les tâches à faire. Prévoyez 10 Go de modèles, Apple Silicon ou Windows 10. Confidentialité, alternatives.",
    "audience": "Les personnes qui enregistrent des visioconférences sur un Mac ou un PC Windows et veulent savoir ce qu’exige AutoDoc, son prix, ce que ses notes omettent et quelles affirmations de confidentialité les sources laissent non confirmées.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test AutoDoc",
    "targetKeywords": [
      "test autodoc",
      "autodoc notes de réunion",
      "alternative open source à granola",
      "notes de réunion ia locale mac windows",
      "autodoc tâches à faire",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc (version 1.3.6, publiée le 16 décembre 2026) est une application gratuite de notes de réunion sous licence AGPL-3.0 pour les Mac Apple Silicon et les PC Windows, qui exécute transcription et notes avec une IA locale sur votre ordinateur.** **Sa propre FAQ indique que les tâches à faire (action items) sont actuellement omises des notes générées ; vérifiez donc la transcription pour les suites à donner.**",
    "quickAnswerTop": {
      "fr": {
        "question": "AutoDoc fonctionne-t-il hors ligne ?",
        "answer": "Selon le README, oui après la configuration : enregistrement, transcription et notes fonctionnent hors ligne une fois les modèles téléchargés. Le premier lancement a besoin du réseau pour ce téléchargement, tout comme les mises à jour et la synchronisation du calendrier.",
        "bullets": [
          "Fonctionne sur les Mac Apple Silicon sous macOS 14 ou plus et sous Windows 10 ou plus en 64 bits.",
          "Exige 8 Go de RAM au minimum ; le projet recommande 16 Go ou plus.",
          "Étiquette votre micro « Me » et le son système combiné « Them ».",
          "Enregistre sur votre ordinateur et, selon le README, ne rejoint pas l’appel comme un robot."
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
        "label": "Avant d’installer AutoDoc",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’AutoDoc ?",
        "anchor": "what-is-autodoc"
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
        "label": "Tarifs",
        "anchor": "pricing"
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
        "label": "À qui s’adresse-t-il ?",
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
            "text": "AutoDoc est une application gratuite et open source qui enregistre les réunions et rédige des notes avec des modèles d’IA locale sur un Mac ou un PC Windows."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une application, elle enregistre l’écran et le son et produit une transcription et des notes modifiables sur votre propre machine, sans compte ni clé d’API d’IA, selon son éditeur."
          }
        ],
        "items": [
          "Maintenance : la version 1.3.6 est sortie le 16 décembre 2026, aucun avertissement de projet abandonné ne s’applique donc.",
          "Mise en route : le premier lancement télécharge des modèles et runtimes locaux ; le README demande environ 10 Go d’espace libre.",
          "Langues : 27 langues de réunion sur le matériel compatible ; les ordinateurs de 8 Go n’offrent que l’anglais.",
          "Coût : gratuit ; la FAQ indique que des offres payantes pour équipes ou entreprises pourraient arriver.",
          "Base : le site, le README, la politique de confidentialité et la page de version, lus le 25 décembre 2026, sans test pratique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni exécuté, ni mesuré AutoDoc. Les affirmations sur la qualité des notes, la vitesse et la confidentialité ci-dessous sont celles de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer AutoDoc",
        "content": "**Les notes d’AutoDoc omettent actuellement les tâches à faire et l’application enregistre votre écran et votre son : lisez donc ce qu’elle laisse de côté et ce dont vous êtes responsable avant la première réunion.**",
        "items": [
          "Ce que le site ne met pas en avant : selon la [FAQ](https://getautodoc.com/faq), les tâches à faire sont omises des notes générées tant que Next Steps est désactivé, et les informations classées comme tâche peuvent aussi être écartées.",
          "Limite connue : selon le [README](https://github.com/DuetDisplay/AutoDoc), les Mac Intel et Windows sur ARM ne sont pas pris en charge, et les ordinateurs de 8 Go n’ont que l’anglais, le plus petit modèle de notes et une attente plus longue après la réunion.",
          "Prudence : les [conditions d’utilisation](https://getautodoc.com/terms) vous rendent responsable des consentements nécessaires pour enregistrer d’autres personnes, et selon le README, sans le coffre de clés du système la clé de chiffrement est conservée localement sans protection du système.",
          "Alternatives : [Meetily](/fr/power-local-llm/meetily-review), [Anarlog](/fr/power-local-llm/anarlog-review) ou [MacParakeet](/fr/power-local-llm/macparakeet-review).",
          "Ce que cette page apporte : la configuration par plateforme, les modèles cités par le README et une comparaison avec d’autres outils de réunion locaux."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé AutoDoc."
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "Qu’est-ce qu’AutoDoc ?",
        "content": [
          "**AutoDoc est une application de bureau Electron qui enregistre l’écran, le micro et le son système d’une réunion, la transcrit et rédige des notes modifiables avec des modèles d’IA locale.** Duet Display, Inc. la publie sous licence AGPL-3.0 ([code source](https://github.com/DuetDisplay/AutoDoc)) ; le site la décrit comme « An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback ».",
          "Selon le README, les notes passent par une instance [Ollama](https://ollama.com) gérée par AutoDoc : pas de compte AutoDoc ni de clé d’API d’IA. Un clic sur l’horodatage d’une note saute à ce moment de l’enregistrement, et la version 1.3.6 a ajouté le choix des calendriers lus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**AutoDoc se télécharge gratuitement pour les Mac Apple Silicon et les PC Windows 64 bits, depuis le site ou la page des versions GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac (Apple Silicon)",
            "Comment l’obtenir": "[autodoc-1.3.6.dmg sur la page de la version](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Option": "Windows (10 ou plus, x64)",
            "Comment l’obtenir": "[autodoc-1.3.6-setup.exe sur la page de la version](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "Version examinée : 1.3.6, publiée le 16 décembre 2026 selon la page des versions GitHub, la plus récente au moment de la vérification. L’application télécharge ses modèles au premier lancement. PromptQuorum n’a pas téléchargé les installateurs ; les sources lues ne disent pas s’ils sont signés."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**AutoDoc exige un Mac Apple Silicon ou un PC Windows 64 bits avec au moins 8 Go de RAM et environ 10 Go d’espace disque libre.**"
        ],
        "columns": [
          "Élément",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "Élément": "Système",
            "macOS": "macOS 14 ou plus",
            "Windows": "Windows 10 ou plus, 64 bits"
          },
          {
            "Élément": "Processeur",
            "macOS": "Apple Silicon (M1 ou plus)",
            "Windows": "Intel ou AMD x64"
          },
          {
            "Élément": "Mémoire",
            "macOS": "8 Go min., 16 Go+ conseillés",
            "Windows": "8 Go min., 16 Go+ conseillés"
          },
          {
            "Élément": "GPU",
            "macOS": "Intégré à Apple Silicon",
            "Windows": "Optionnel : DirectML, 4 Go+ de VRAM"
          },
          {
            "Élément": "Disque",
            "macOS": "~10 Go pour les premiers téléchargements",
            "Windows": "~10 Go pour les premiers téléchargements"
          },
          {
            "Élément": "Autorisations",
            "macOS": "Écran, micro, son système",
            "Windows": "Écran, micro, son système"
          }
        ],
        "note": "Les Mac Intel et Windows sur ARM ne sont pas pris en charge. Ask AI (bêta) n’apparaît que sur les ordinateurs qui exécutent le modèle de notes qwen3:4b-instruct avec accélération GPU ; les ordinateurs de 8 Go utilisent le plus petit llama3.2:3b. Source : README."
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarifs",
        "content": [
          "**AutoDoc est gratuit : le README indique la licence AGPL-3.0 et précise qu’aucun compte AutoDoc ni clé d’API d’IA n’est nécessaire.**"
        ],
        "columns": [
          "Élément",
          "Coût"
        ],
        "rows": [
          {
            "Élément": "Application",
            "Coût": "Gratuite (AGPL-3.0)"
          },
          {
            "Élément": "Compte ou clé d’API",
            "Coût": "Inutile, selon le README"
          },
          {
            "Élément": "Offres payantes futures",
            "Coût": "Des offres équipe ou entreprise pourraient arriver"
          }
        ],
        "note": "Consulté le 25 décembre 2026. La FAQ indique que l’expérience locale de base restera accessible. Le coût pratique, c’est le premier téléchargement et l’espace disque des enregistrements chiffrés."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous provient du site, du README ou du journal des modifications d’AutoDoc ; aucun n’a été testé.**"
        ],
        "items": [
          "**Capture.** L’écran, le micro et le son système sont enregistrés en pistes séparées ; AutoDoc étiquette le micro « Me » et le son système combiné « Them », sans identifier chaque participant distant.",
          "**Modèles.** La transcription en anglais utilise MLX Whisper distil-large-v3 sur Mac et Parakeet TDT 0.6B v3 sous Windows ; les notes utilisent qwen3:4b-instruct par défaut.",
          "**Langues.** 27 langues de réunion sur le matériel compatible, dont l’allemand, le français, l’espagnol, le japonais, le chinois simplifié et le coréen.",
          "**Relecture et recherche.** Un clic sur l’horodatage d’une note rejoue ce moment ; la recherche plein texte couvre toutes les transcriptions et notes.",
          "**Ask AI (bêta).** Les questions sur vos réunions reçoivent une réponse sur l’ordinateur, avec qwen3:4b-instruct et un index de recherche qwen3-embedding:0.6b.",
          "**Export.** Les notes se copient en texte brut ou s’exportent en PDF, Word ou Markdown ; le README conseille de relire les notes générées avant de s’y fier."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité du dépôt indique que l’audio, la vidéo, les transcriptions et les notes ne quittent jamais votre ordinateur, et que la transcription, l’étiquetage des locuteurs et la rédaction des notes s’exécutent sur l’appareil.** Elle ajoute qu’il n’y a pas de compte AutoDoc et que l’analyse d’usage et les rapports de plantage sont strictement facultatifs et ne contiennent aucun contenu de réunion.",
          "Le README énumère l’usage du réseau : le téléchargement des modèles au premier lancement, les mises à jour facultatives de l’application et des modèles (les mises à jour officielles peuvent passer par un miroir Cloudflare avec des totaux quotidiens agrégés de requêtes), la synchronisation facultative avec Google ou Microsoft Calendar, où le worker OAuth de Duet ne fait qu’échanger des jetons, et l’analyse d’usage facultative. Enregistrements et notes sont chiffrés au repos en AES-256-GCM."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur ; PromptQuorum n’a audité ni le code ni le trafic réseau. Les conditions vous confient les consentements pour enregistrer d’autres personnes et indiquent que transcriptions et notes IA peuvent être inexactes."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il ?",
        "items": [
          "**Les personnes qui enchaînent les visioconférences sur un Mac ou un PC Windows récent** et veulent garder notes et enregistrement rejouable sur leur propre machine.",
          "**Les équipes qui ne veulent pas envoyer l’audio de leurs réunions à un service cloud** et acceptent un téléchargement d’environ 10 Go.",
          "**Les lecteurs qui préfèrent les logiciels open source** sous AGPL-3.0, dont le code peut être inspecté."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité des notes.** PromptQuorum n’a enregistré aucune réunion ; la qualité des résumés et les étiquettes Me et Them sont des affirmations de l’éditeur.",
          "**Tâches à faire.** La FAQ dit qu’elles sont omises pour l’instant ; les sources lues ne donnent aucune date de retour.",
          "**Usage hors ligne.** PromptQuorum n’a pas testé AutoDoc sans réseau ni inspecté son trafic.",
          "**Installateur et éditeur.** Aucune déclaration sur la signature du code n’a été trouvée, et les pages lues ne donnent ni adresse d’entreprise ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Transcription en direct, résumés Ollama ; offre Pro"
          },
          {
            "App": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Bloc-notes sans robot ; local sur Apple Silicon, Pro cloud"
          },
          {
            "App": "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence clé": "Dictée, fichiers, réunions ; Apple Silicon seul"
          },
          {
            "App": "[Hovor](/fr/power-local-llm/hovor-review)",
            "Plateformes": "Mac, iPhone, Windows bêta",
            "Prix / licence": "Freemium / code fermé",
            "Différence clé": "Dictée d’abord ; cloud par défaut, local en option"
          }
        ],
        "note": "Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque application."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AutoDoc rejoint-il mes appels comme un robot ?",
            "a": "Selon le README, AutoDoc enregistre sur votre ordinateur, ne rejoint pas l’appel et ne s’annonce pas : vous devez respecter les lois et usages d’enregistrement applicables à votre réunion."
          },
          {
            "q": "AutoDoc fonctionne-t-il avec mon calendrier ?",
            "a": "Oui, en option : calendriers Google et Microsoft et, depuis la version 1.3.6, Calendrier macOS sur Mac et Outlook classique sous Windows. Selon le README, le worker OAuth de Duet ne fait qu’échanger des jetons."
          },
          {
            "q": "Puis-je utiliser AutoDoc sur un Mac Intel ou Windows sur ARM ?",
            "a": "Non. Le README ne cite que les Mac Apple Silicon et les PC Windows x64, et précise qu’il n’existe pas de solution de repli pour Intel ni Rosetta."
          },
          {
            "q": "Quelles langues AutoDoc prend-il en charge ?",
            "a": "Selon la FAQ, 27 langues de réunion sur le matériel compatible ; les Mac de 8 Go et les PC Windows moins puissants restent limités à l’anglais."
          },
          {
            "q": "Quelle est la dernière version d’AutoDoc ?",
            "a": "La dernière version sur GitHub est [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6), publiée le 16 décembre 2026. Vérifié le 25 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AutoDoc est une application gratuite de notes de réunion sous AGPL-3.0 qui, selon son README, garde enregistrement, transcription, notes et Ask AI sur votre Mac ou PC Windows, sans compte ni clé d’API. Elle est mise à jour régulièrement et documente ouvertement ses modèles et sa configuration. En revanche, la FAQ indique que les tâches à faire sont actuellement omises des notes, la première installation télécharge environ 10 Go, les ordinateurs de 8 Go n’ont que l’anglais, les pages lues ne donnent ni adresse d’entreprise ni pays, et PromptQuorum n’a rien testé. Elle convient à ceux qui veulent des notes de réunion avec IA locale et vérifieront la transcription pour les suites à donner ; qui a besoin dès aujourd’hui des tâches dans les notes peut comparer [Meetily](/fr/power-local-llm/meetily-review) ou [Anarlog](/fr/power-local-llm/anarlog-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’AutoDoc](https://getautodoc.com) et sa [FAQ](https://getautodoc.com/faq) — description du produit, langues, configuration et remarque sur les tâches à faire, consultés le 25 décembre 2026.",
          "[AutoDoc sur GitHub](https://github.com/DuetDisplay/AutoDoc) — README, licence AGPL-3.0, modèles et politique de confidentialité du dépôt, consultés le 25 décembre 2026.",
          "[Version v1.3.6 d’AutoDoc](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6) — date de publication et fichiers d’installation.",
          "[Conditions d’utilisation d’AutoDoc](https://getautodoc.com/terms) — consentement à l’enregistrement et réserves sur l’exactitude."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Meetily](/fr/power-local-llm/meetily-review) — un assistant de réunion local avec transcription en direct et résumés Ollama.",
          "[Test d’Anarlog](/fr/power-local-llm/anarlog-review) — un bloc-notes de réunion open source, sans robot.",
          "[Test de MacParakeet](/fr/power-local-llm/macparakeet-review) — une application Mac gratuite de dictée et d’enregistrement de réunions.",
          "[Test de Hovor](/fr/power-local-llm/hovor-review) — une application de dictée avec modèles facultatifs sur l’appareil.",
          "[Voix et audio avec LLM locaux : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — le comparatif de la catégorie des outils vocaux."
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
    "title": "AutoDocレビュー：ローカルAIの議事録、アクションアイテムは対象外",
    "seoTitle": "AutoDocは議事録にタスクを含めない：導入前の確認点",
    "intro": "AutoDocは、Duet Display, Inc.が公開するMac・Windows向けの無料オープンソース議事録アプリです。画面、マイク、システム音声を録画・録音し、開発元によればローカルAIで自分のパソコン上で文字起こしと要約を行います。このレビューは、2026年12月25日に確認した公式サイト、README、プライバシーポリシー、バージョン1.3.6のリリースに基づきます。PromptQuorumはAutoDocをインストールもテストもしていません。",
    "metaDescription": "AutoDocのローカルAI議事録は現在アクションアイテムを含みません。モデル用に約10GB、Apple SiliconまたはWindows 10が必要。プライバシーと代替アプリ。",
    "twitterDescription": "AutoDocのローカルAI議事録は現在アクションアイテムを含みません。モデル用に約10GB、Apple SiliconまたはWindows 10が必要。プライバシーと代替アプリ。",
    "audience": "MacまたはWindowsパソコンでオンライン会議を録画し、AutoDocに必要な環境、費用、議事録に含まれない内容、情報源では確認できていないプライバシー上の主張を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoDocレビュー",
    "targetKeywords": [
      "autodoc レビュー",
      "autodoc 議事録",
      "granola 代替 オープンソース",
      "ローカルai 議事録 mac windows",
      "autodoc アクションアイテム",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc（バージョン1.3.6、2026年12月16日公開）は、Apple Silicon搭載MacとWindows PC向けの無料の議事録アプリ（AGPL-3.0）で、文字起こしとメモ作成をお使いのパソコン上のローカルAIで行います。** **公式FAQによると、生成される議事録には現在アクションアイテムが含まれないため、フォローアップはトランスクリプトで確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "AutoDocはオフラインで動きますか？",
        "answer": "READMEによると、セットアップ後は動作します。モデルをダウンロードしたあとは、録画・文字起こし・議事録作成をオフラインで行えます。初回のダウンロード、アップデート、カレンダー同期にはネットワークが必要です。",
        "bullets": [
          "macOS 14以降のApple Silicon Macと、64ビットのWindows 10以降で動作します。",
          "最低8GBのRAMが必要で、プロジェクトは16GB以上を推奨しています。",
          "マイクを「Me」、統合したシステム音声を「Them」とラベル付けします。",
          "READMEによれば、お使いのパソコン上で録画し、ボットとして通話に参加しません。"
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
        "label": "AutoDocをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "AutoDocとは",
        "anchor": "what-is-autodoc"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作環境",
        "anchor": "requirements"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "情報源で確認できた機能",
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
        "label": "結論",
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
            "text": "AutoDocは、MacやWindows PC上のローカルAIモデルで会議を録画し議事録を作成する、無料のオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを1つ入れると、画面と音声を録画し、アカウントやAI APIキーなしで、トランスクリプトと編集できる議事録を自分のパソコン上で作成します（開発元の説明）。"
          }
        ],
        "items": [
          "メンテナンス：バージョン1.3.6は2026年12月16日に公開されたため、放置プロジェクトの警告は該当しません。",
          "セットアップ：初回起動でローカルモデルとランタイムをダウンロードし、READMEは約10GBの空き容量を求めています。",
          "言語：対応ハードウェアで27の会議言語。8GBのパソコンは英語のみです。",
          "費用：無料。FAQによれば、将来チーム向けや企業向けの有料プランが登場する可能性があります。",
          "根拠：2026年12月25日に確認した公式サイト、README、プライバシーポリシー、リリースページ。実機テストは行っていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはAutoDocをインストール、実行、測定していません。議事録の品質、速度、プライバシーに関する以下の記述は開発元の主張です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AutoDocをインストールする前に",
        "content": "**AutoDocの議事録には現在アクションアイテムが含まれず、アプリは画面と音声を録画します。最初の会議の前に、何が省かれるか、何があなたの責任かを確認してください。**",
        "items": [
          "公式サイトが前面に出していないこと：[FAQ](https://getautodoc.com/faq)によると、Next Stepsが無効な間は生成された議事録からアクションアイテムが省かれ、アクションアイテムと分類された情報も省かれることがあります。",
          "既知の制限：[README](https://github.com/DuetDisplay/AutoDoc)によると、IntelのMacとARM版Windowsは非対応で、8GBのパソコンは英語のみ、小さい議事録モデルを使い、会議後の待ち時間が長くなります。",
          "注意点：[利用規約](https://getautodoc.com/terms)は、他の人を録画する際に必要な同意を得る責任を利用者に課しています。READMEによれば、OSのキー保管機能が使えない場合、暗号鍵はOSの保護なしでローカルに保存されます。",
          "代替候補：[Meetily](/ja/power-local-llm/meetily-review)、[Anarlog](/ja/power-local-llm/anarlog-review)、[MacParakeet](/ja/power-local-llm/macparakeet-review)。",
          "このページで分かること：プラットフォーム別の動作環境、READMEが挙げるモデル、他のローカル議事録ツールとの比較。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはAutoDocをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "AutoDocとは",
        "content": [
          "**AutoDocは、会議の画面、マイク、システム音声を録画し、文字起こしして、ローカルAIモデルで編集可能な議事録を作成するElectron製のデスクトップアプリです。** Duet Display, Inc.がAGPL-3.0で公開しており（[ソースコード](https://github.com/DuetDisplay/AutoDoc)）、公式サイトは「An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback」と説明しています。",
          "READMEによると、議事録はAutoDocが管理する[Ollama](https://ollama.com)で生成されるため、AutoDocアカウントもAI APIキーも不要です。メモのタイムスタンプをクリックすると録画のその場面にジャンプし、バージョン1.3.6では読み込むカレンダーを選べるようになりました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**AutoDocは、Apple Silicon搭載Macと64ビットWindows PC向けに、公式サイトまたはGitHubのリリースページから無料でダウンロードできます。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "Mac（Apple Silicon）",
            "入手先": "[リリースページのautodoc-1.3.6.dmg](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "項目": "Windows（10以降、x64）",
            "入手先": "[リリースページのautodoc-1.3.6-setup.exe](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "項目": "公式サイト",
            "入手先": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "確認したバージョン：1.3.6。GitHubのリリースページによると2026年12月16日の公開で、確認時点の最新リリースです。アプリは初回起動時にモデルをダウンロードします。PromptQuorumはインストーラーをダウンロードしておらず、確認した情報源にはコード署名の有無の記載がありません。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作環境",
        "content": [
          "**AutoDocには、Apple Silicon搭載Macまたは64ビットWindows PCで、RAM 8GB以上、空きディスク約10GBが必要です。**"
        ],
        "columns": [
          "項目",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "項目": "OS",
            "macOS": "macOS 14以降",
            "Windows": "Windows 10以降（64ビット）"
          },
          {
            "項目": "プロセッサ",
            "macOS": "Apple Silicon（M1以降）",
            "Windows": "x64のIntelまたはAMD"
          },
          {
            "項目": "メモリ",
            "macOS": "最低8GB、16GB以上推奨",
            "Windows": "最低8GB、16GB以上推奨"
          },
          {
            "項目": "GPU",
            "macOS": "Apple Siliconに内蔵",
            "Windows": "任意：DirectML、VRAM 4GB以上"
          },
          {
            "項目": "ディスク",
            "macOS": "初回DLに約10GB",
            "Windows": "初回DLに約10GB"
          },
          {
            "項目": "権限",
            "macOS": "画面、マイク、システム音声",
            "Windows": "画面、マイク、システム音声"
          }
        ],
        "note": "IntelのMacとARM版Windowsは非対応です。Ask AI（ベータ）は、GPU高速化でqwen3:4b-instructの議事録モデルを動かせるパソコンにのみ表示され、8GBのパソコンは小型のllama3.2:3bを使います。出典：README。"
      },
      "pricing": {
        "id": "pricing",
        "title": "料金",
        "content": [
          "**AutoDocは無料です。READMEはAGPL-3.0ライセンスを明記し、AutoDocアカウントもAI APIキーも不要としています。**"
        ],
        "columns": [
          "項目",
          "費用"
        ],
        "rows": [
          {
            "項目": "アプリ",
            "費用": "無料（AGPL-3.0）"
          },
          {
            "項目": "アカウント・APIキー",
            "費用": "READMEによれば不要"
          },
          {
            "項目": "将来の有料プラン",
            "費用": "チーム・企業向けが登場する可能性"
          }
        ],
        "note": "2026年12月25日に確認。FAQは、ローカル優先の基本体験は引き続き利用できるとしています。実質的な負担は、初回のダウンロードと暗号化された録画のディスク容量です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてAutoDocの公式サイト、README、変更履歴に基づいており、テストはしていません。**"
        ],
        "items": [
          "**録画。** 画面、マイク、システム音声を別々のトラックで録画します。マイクは「Me」、統合したシステム音声は「Them」とラベル付けされ、リモート参加者を個別には識別しません。",
          "**モデル。** 英語の文字起こしはMacでMLX Whisper distil-large-v3、WindowsでParakeet TDT 0.6B v3。議事録は標準でqwen3:4b-instructを使います。",
          "**言語。** 対応ハードウェアで27の会議言語。日本語、ドイツ語、フランス語、スペイン語、簡体字中国語、韓国語などを含みます。",
          "**再生と検索。** メモのタイムスタンプをクリックするとその場面を再生。全文検索はすべてのトランスクリプトと議事録が対象です。",
          "**Ask AI（ベータ）。** 会議をまたぐ質問に、パソコン上でqwen3:4b-instructとqwen3-embedding:0.6bの検索インデックスで回答します。",
          "**エクスポート。** メモはプレーンテキストでコピーするか、PDF、Word、Markdownに書き出せます。READMEは、生成された議事録は利用前に確認するよう述べています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**リポジトリのプライバシーポリシーによると、音声、動画、トランスクリプト、議事録がパソコンの外に出ることはなく、文字起こし、話者ラベル付け、議事録作成は端末上で実行されます。** さらに、AutoDocアカウントはなく、利用状況分析とクラッシュレポートは完全にオプトインで、会議の内容は含まれないとしています。",
          "READMEはネットワークの利用を列挙しています。初回のモデルダウンロード、任意のアプリ・モデル更新（公式の更新はリクエスト数の日次集計のみを記録するCloudflareミラーを使うことがあります）、DuetのOAuthワーカーがトークン交換だけを行う任意のGoogle・Microsoftカレンダー同期、任意の分析です。録画と議事録は保存時にAES-256-GCMで暗号化されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。PromptQuorumはコードやネットワーク通信を監査していません。利用規約は、他の人を録画する際の同意取得を利用者の責任とし、トランスクリプトとAI議事録は不正確な場合があるとしています。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**最近のMacやWindows PCで会議が多い人**で、議事録と再生できる録画を自分のパソコンに残したい人。",
          "**会議の音声をクラウドサービスに送りたくないチーム**で、約10GBのダウンロードを許容できる人。",
          "**オープンソースソフトウェアを好む人**。AGPL-3.0で、コードを確認できます。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**議事録の品質。** PromptQuorumは会議を録画していないため、要約の品質とMe・Themのラベルは開発元の主張です。",
          "**アクションアイテム。** FAQは当面省かれるとしていますが、確認した情報源に復活の時期はありません。",
          "**オフライン利用。** PromptQuorumはネットワークなしでのテストも通信の確認も行っていません。",
          "**インストーラーと運営元。** コード署名に関する記載は見つからず、確認したページには会社の住所や国の記載もありません。"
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
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格／ライセンス": "フリーミアム／MIT",
            "主な違い": "ライブ文字起こしとOllama要約。Proプランあり"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "対応OS": "macOS、Windows、Linux",
            "価格／ライセンス": "フリーミアム／MIT",
            "主な違い": "ボット不要のノート。Apple Siliconではローカル"
          },
          {
            "アプリ": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "対応OS": "macOS",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "ディクテーション、ファイル、会議。Apple Siliconのみ"
          },
          {
            "アプリ": "[Hovor](/ja/power-local-llm/hovor-review)",
            "対応OS": "Mac、iPhone、Windowsベータ",
            "価格／ライセンス": "フリーミアム／クローズド",
            "主な違い": "ディクテーション中心。標準はクラウド"
          }
        ],
        "note": "競合の情報は変わりやすいため、各アプリの公式ページで最新の価格、ライセンス、対応OSを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AutoDocはボットとして通話に参加しますか？",
            "a": "READMEによると、AutoDocはお使いのパソコン上で録画し、通話に参加することも存在を知らせることもありません。会議に適用される録画に関する法律やルールは、利用者が守る必要があります。"
          },
          {
            "q": "AutoDocは自分のカレンダーと連携できますか？",
            "a": "はい、任意で連携できます。GoogleとMicrosoftのカレンダーに加え、バージョン1.3.6からMacではmacOSカレンダー、WindowsではOutlook（classic）に対応しました。READMEによれば、DuetのOAuthワーカーはトークン交換のみを行います。"
          },
          {
            "q": "IntelのMacやARM版WindowsでAutoDocは使えますか？",
            "a": "いいえ。READMEが挙げるのはApple Silicon MacとWindows x64 PCのみで、IntelやRosettaでの代替手段はないと明記されています。"
          },
          {
            "q": "AutoDocは日本語の会議に対応していますか？",
            "a": "はい。FAQによると、日本語は対応ハードウェアで使える27の会議言語に含まれます。ただし8GBのMacや低スペックのWindows PCは英語のみです。"
          },
          {
            "q": "AutoDocの最新バージョンは何ですか？",
            "a": "GitHubの最新リリースは[v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)で、2026年12月16日に公開されました。2026年12月25日に確認しました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "AutoDocは、READMEによると録画、文字起こし、議事録、Ask AIをMacやWindows PCの中にとどめ、アカウントもAPIキーも不要な、無料（AGPL-3.0）の議事録アプリです。定期的に更新され、モデルや動作環境も公開しています。一方で、FAQによれば議事録には現在アクションアイテムが含まれず、初回セットアップで約10GBをダウンロードし、8GBのパソコンは英語のみで、確認したページには会社の住所や国の記載がなく、PromptQuorumはいずれもテストしていません。ローカルAIの議事録を試したく、フォローアップをトランスクリプトで確認できる方に向いています。今すぐ議事録にアクションアイテムが必要な方は、[Meetily](/ja/power-local-llm/meetily-review)や[Anarlog](/ja/power-local-llm/anarlog-review)と比較してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[AutoDoc公式サイト](https://getautodoc.com)と[FAQ](https://getautodoc.com/faq)：製品説明、言語、動作環境、アクションアイテムに関する記載。2026年12月25日確認。",
          "[GitHubのAutoDoc](https://github.com/DuetDisplay/AutoDoc)：README、AGPL-3.0ライセンス、モデル、リポジトリのプライバシーポリシー。2026年12月25日確認。",
          "[AutoDoc v1.3.6リリース](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)：公開日とインストーラーファイル。",
          "[AutoDoc利用規約](https://getautodoc.com/terms)：録画の同意と正確性に関する免責。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review)：ライブ文字起こしとOllama要約を備えたローカル会議アシスタント。",
          "[Anarlogレビュー](/ja/power-local-llm/anarlog-review)：ボット不要のオープンソース会議ノート。",
          "[MacParakeetレビュー](/ja/power-local-llm/macparakeet-review)：ディクテーションと会議録画ができる無料のMacアプリ。",
          "[Hovorレビュー](/ja/power-local-llm/hovor-review)：端末上モデルを任意で使えるディクテーションアプリ。",
          "[ローカルLLM音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared)：音声ツールのカテゴリ比較。"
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
    "title": "Análise do AutoDoc: atas de reunião com IA local que omitem as tarefas",
    "seoTitle": "AutoDoc omite as tarefas nas atas: o que checar antes",
    "intro": "O AutoDoc é um app gratuito e de código aberto para atas de reunião no Mac e no Windows, da Duet Display, Inc. Ele grava a tela, o microfone e o áudio do sistema e, segundo seus criadores, transcreve e resume tudo com IA local no seu próprio computador. Esta análise reflete o site, o README, a política de privacidade e a versão 1.3.6, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o AutoDoc.",
    "metaDescription": "As atas com IA local do AutoDoc omitem as tarefas por enquanto. Pede 10 GB para modelos e Apple Silicon ou Windows 10. Privacidade e alternativas.",
    "twitterDescription": "As atas com IA local do AutoDoc omitem as tarefas por enquanto. Pede 10 GB para modelos e Apple Silicon ou Windows 10. Privacidade e alternativas.",
    "audience": "Pessoas que gravam videorreuniões em um Mac ou PC com Windows e querem saber o que o AutoDoc exige, quanto custa, o que as atas deixam de fora e quais afirmações de privacidade as fontes não confirmam.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do AutoDoc",
    "targetKeywords": [
      "análise autodoc",
      "autodoc atas de reunião",
      "alternativa open source ao granola",
      "atas de reunião com ia local mac windows",
      "autodoc tarefas",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**O AutoDoc (versão 1.3.6, lançada em 16 de dezembro de 2026) é um app gratuito de atas de reunião, sob licença AGPL-3.0, para Macs com Apple Silicon e PCs com Windows, que faz a transcrição e as anotações com IA local no seu computador.** **O próprio FAQ diz que as atas geradas deixam de fora, por enquanto, as tarefas (action items); confira a transcrição para ver o que ficou pendente.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O AutoDoc funciona offline?",
        "answer": "Segundo o README, sim, depois da configuração: gravação, transcrição e atas funcionam offline assim que os modelos são baixados. O primeiro uso precisa de rede para esse download, assim como as atualizações e a sincronização do calendário.",
        "bullets": [
          "Roda em Macs com Apple Silicon e macOS 14 ou superior e em Windows 10 ou superior de 64 bits.",
          "Exige no mínimo 8 GB de RAM; o projeto recomenda 16 GB ou mais.",
          "Rotula o seu microfone como Me e o áudio do sistema combinado como Them.",
          "Grava no seu computador e, segundo o README, não entra na chamada como bot."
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
        "label": "Antes de instalar o AutoDoc",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o AutoDoc?",
        "anchor": "what-is-autodoc"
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
        "label": "Preços",
        "anchor": "pricing"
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
            "text": "O AutoDoc é um app gratuito e de código aberto que grava reuniões e escreve atas com modelos de IA local em um Mac ou PC com Windows."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um app, ele grava sua tela e seu áudio e gera uma transcrição e atas editáveis no seu próprio computador, sem conta nem chave de API de IA, segundo o criador."
          }
        ],
        "items": [
          "Manutenção: a versão 1.3.6 saiu em 16 de dezembro de 2026, então não se aplica aviso de projeto abandonado.",
          "Configuração: o primeiro uso baixa modelos e runtimes locais; o README pede cerca de 10 GB livres.",
          "Idiomas: 27 idiomas de reunião em hardware compatível; computadores de 8 GB só têm inglês.",
          "Custo: grátis; o FAQ diz que planos pagos para equipes ou empresas podem vir depois.",
          "Base: o site, o README, a política de privacidade e a página da versão, lidos em 25 de dezembro de 2026, sem teste prático."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o AutoDoc. As afirmações abaixo sobre qualidade das atas, velocidade e privacidade são do próprio criador."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o AutoDoc",
        "content": "**As atas do AutoDoc deixam de fora, por enquanto, as tarefas, e o app grava sua tela e seu áudio; leia o que ele omite e pelo que você é responsável antes da primeira reunião.**",
        "items": [
          "O que o site não destaca: segundo o [FAQ](https://getautodoc.com/faq), as tarefas são omitidas das atas geradas enquanto o Next Steps estiver desativado, e informações classificadas como tarefa também podem ficar de fora.",
          "Limite conhecido: segundo o [README](https://github.com/DuetDisplay/AutoDoc), Macs Intel e Windows em ARM não são compatíveis, e computadores de 8 GB recebem só inglês, o modelo de atas menor e uma espera maior depois da reunião.",
          "Cuidado: os [Termos](https://getautodoc.com/terms) tornam você responsável pelos consentimentos necessários para gravar outras pessoas, e segundo o README, sem o cofre de chaves do sistema a chave de criptografia fica guardada localmente sem proteção do sistema.",
          "Alternativas: [Meetily](/pt/power-local-llm/meetily-review), [Anarlog](/pt/power-local-llm/anarlog-review) ou [MacParakeet](/pt/power-local-llm/macparakeet-review).",
          "O que esta página acrescenta: requisitos por plataforma, os modelos citados no README e uma comparação com outras ferramentas locais de reunião."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o AutoDoc."
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "O que é o AutoDoc?",
        "content": [
          "**O AutoDoc é um app de desktop em Electron que grava a tela, o microfone e o áudio do sistema de uma reunião, transcreve e escreve atas editáveis com modelos de IA local.** A Duet Display, Inc. o publica sob AGPL-3.0 ([código-fonte](https://github.com/DuetDisplay/AutoDoc)); o site o descreve como \"An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback\".",
          "Segundo o README, as atas passam por uma instância do [Ollama](https://ollama.com) gerenciada pelo AutoDoc, então não há conta do AutoDoc nem chave de API de IA. Clicar no carimbo de tempo de uma anotação leva àquele momento da gravação, e a versão 1.3.6 acrescentou a escolha dos calendários lidos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O AutoDoc é um download gratuito para Macs com Apple Silicon e PCs com Windows de 64 bits, pelo site ou pela página de versões do GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac (Apple Silicon)",
            "Como obter": "[autodoc-1.3.6.dmg na página da versão](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Opção": "Windows (10 ou superior, x64)",
            "Como obter": "[autodoc-1.3.6-setup.exe na página da versão](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "Opção": "Site",
            "Como obter": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "Versão analisada: 1.3.6, publicada em 16 de dezembro de 2026 segundo a página de versões do GitHub, a mais recente no momento da checagem. O app baixa seus modelos no primeiro uso. A PromptQuorum não baixou os instaladores; as fontes lidas não dizem se são assinados."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**O AutoDoc exige um Mac com Apple Silicon ou um PC com Windows de 64 bits com pelo menos 8 GB de RAM e cerca de 10 GB de disco livre.**"
        ],
        "columns": [
          "Item",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "macOS": "macOS 14 ou superior",
            "Windows": "Windows 10 ou superior, 64 bits"
          },
          {
            "Item": "Processador",
            "macOS": "Apple Silicon (M1 ou superior)",
            "Windows": "Intel ou AMD x64"
          },
          {
            "Item": "Memória",
            "macOS": "mín. 8 GB, 16 GB+ recomendado",
            "Windows": "mín. 8 GB, 16 GB+ recomendado"
          },
          {
            "Item": "GPU",
            "macOS": "Integrada ao Apple Silicon",
            "Windows": "Opcional: DirectML, 4 GB+ de VRAM"
          },
          {
            "Item": "Disco",
            "macOS": "~10 GB para os primeiros downloads",
            "Windows": "~10 GB para os primeiros downloads"
          },
          {
            "Item": "Permissões",
            "macOS": "Tela, microfone, áudio do sistema",
            "Windows": "Tela, microfone, áudio do sistema"
          }
        ],
        "note": "Macs Intel e Windows em ARM não são compatíveis. O Ask AI (beta) só aparece em computadores que rodam o modelo de atas qwen3:4b-instruct com aceleração por GPU; os de 8 GB usam o menor llama3.2:3b. Fonte: README."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preços",
        "content": [
          "**O AutoDoc é grátis: o README informa a licença AGPL-3.0 e diz que não é preciso conta do AutoDoc nem chave de API de IA.**"
        ],
        "columns": [
          "Item",
          "Custo"
        ],
        "rows": [
          {
            "Item": "App",
            "Custo": "Grátis (AGPL-3.0)"
          },
          {
            "Item": "Conta ou chave de API",
            "Custo": "Desnecessária, segundo o README"
          },
          {
            "Item": "Planos pagos futuros",
            "Custo": "Podem vir planos para equipes ou empresas"
          }
        ],
        "note": "Consultado em 25 de dezembro de 2026. O FAQ diz que a experiência local básica continuará acessível. O custo prático é o primeiro download e o espaço em disco das gravações criptografadas."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do site, do README ou do registro de mudanças do AutoDoc; nenhum foi testado.**"
        ],
        "items": [
          "**Captura.** Tela, microfone e áudio do sistema são gravados em faixas separadas; o AutoDoc rotula o microfone como Me e o áudio do sistema combinado como Them e não identifica cada participante remoto.",
          "**Modelos.** A transcrição em inglês usa MLX Whisper distil-large-v3 no Mac e Parakeet TDT 0.6B v3 no Windows; as atas usam qwen3:4b-instruct por padrão.",
          "**Idiomas.** 27 idiomas de reunião em hardware compatível, entre eles alemão, francês, espanhol, japonês, chinês simplificado e coreano.",
          "**Reprodução e busca.** Clicar no carimbo de tempo de uma anotação reproduz aquele momento; a busca em texto completo cobre todas as transcrições e atas.",
          "**Ask AI (beta).** Perguntas sobre suas reuniões são respondidas no computador, com qwen3:4b-instruct e um índice de busca qwen3-embedding:0.6b.",
          "**Exportação.** As anotações podem ser copiadas como texto simples ou exportadas para PDF, Word ou Markdown; o README diz para revisar as atas geradas antes de confiar nelas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade do repositório diz que áudio, vídeo, transcrições e atas nunca saem do seu computador, e que a transcrição, a identificação dos falantes e a escrita das atas rodam no dispositivo.** Acrescenta que não há conta do AutoDoc e que análises de uso e relatórios de falha são estritamente opcionais e não contêm conteúdo de reuniões.",
          "O README lista o uso da rede: o download dos modelos no primeiro uso, atualizações opcionais do app e dos modelos (as oficiais podem usar um espelho da Cloudflare com totais diários agregados de requisições), a sincronização opcional com Google ou Microsoft Calendar, em que o worker OAuth da Duet apenas troca tokens, e as análises opcionais. Gravações e atas são criptografadas em repouso com AES-256-GCM."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do criador; a PromptQuorum não auditou o código nem o tráfego de rede. Os Termos colocam sobre você os consentimentos para gravar outras pessoas e dizem que transcrições e atas de IA podem ser imprecisas."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Pessoas com muitas videorreuniões em um Mac ou PC com Windows recente** que querem manter atas e uma gravação reproduzível no próprio computador.",
          "**Equipes que não querem enviar o áudio das reuniões a um serviço em nuvem** e aceitam um download de cerca de 10 GB.",
          "**Quem prefere software de código aberto** sob AGPL-3.0, cujo código pode ser inspecionado."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade das atas.** A PromptQuorum não gravou reuniões, então a qualidade dos resumos e os rótulos Me e Them são afirmações do criador.",
          "**Tarefas.** O FAQ diz que são omitidas por enquanto; as fontes lidas não dão data para a volta.",
          "**Uso offline.** A PromptQuorum não testou o AutoDoc sem rede nem inspecionou seu tráfego.",
          "**Instalador e criador.** Não foi encontrada declaração sobre assinatura de código, e as páginas lidas não trazem endereço da empresa nem país."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Transcrição ao vivo e resumos com Ollama; plano Pro"
          },
          {
            "App": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Bloco sem bot; local no Apple Silicon, Pro na nuvem"
          },
          {
            "App": "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "Ditado, arquivos, reuniões; só Apple Silicon"
          },
          {
            "App": "[Hovor](/pt/power-local-llm/hovor-review)",
            "Plataformas": "Mac, iPhone, Windows beta",
            "Preço / licença": "Freemium / código fechado",
            "Diferença principal": "Ditado primeiro; nuvem por padrão, local opcional"
          }
        ],
        "note": "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AutoDoc entra nas minhas chamadas como bot?",
            "a": "O README diz que o AutoDoc grava no seu computador e não entra na chamada nem se anuncia, então você deve seguir as leis e normas de gravação que valem para a sua reunião."
          },
          {
            "q": "O AutoDoc funciona com o meu calendário?",
            "a": "Sim, de forma opcional: calendários Google e Microsoft e, desde a versão 1.3.6, o Calendário do macOS no Mac e o Outlook clássico no Windows. Segundo o README, o worker OAuth da Duet apenas troca tokens."
          },
          {
            "q": "Posso usar o AutoDoc em um Mac Intel ou Windows em ARM?",
            "a": "Não. O README cita apenas Macs com Apple Silicon e PCs com Windows x64 e diz que não há alternativa para Intel nem Rosetta."
          },
          {
            "q": "Quais idiomas o AutoDoc aceita?",
            "a": "Segundo o FAQ, 27 idiomas de reunião em hardware compatível; Macs de 8 GB e PCs com Windows de menor desempenho ficam só em inglês."
          },
          {
            "q": "Qual é a versão mais recente do AutoDoc?",
            "a": "A versão mais recente no GitHub é a [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6), publicada em 16 de dezembro de 2026. Consultado em 25 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O AutoDoc é um app gratuito de atas de reunião, sob AGPL-3.0, que, segundo o README, mantém gravação, transcrição, atas e Ask AI no seu Mac ou PC com Windows e não exige conta nem chave de API. É atualizado com regularidade e documenta abertamente seus modelos e requisitos. Em contrapartida, o FAQ diz que as atas deixam de fora, por enquanto, as tarefas, a primeira configuração baixa cerca de 10 GB, computadores de 8 GB só têm inglês, as páginas lidas não trazem endereço da empresa nem país, e a PromptQuorum não testou nada disso. Serve para quem quer atas de reunião com IA local e vai conferir a transcrição para ver o que ficou pendente; quem precisa de tarefas nas atas hoje pode comparar o [Meetily](/pt/power-local-llm/meetily-review) ou o [Anarlog](/pt/power-local-llm/anarlog-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do AutoDoc](https://getautodoc.com) e seu [FAQ](https://getautodoc.com/faq) — descrição do produto, idiomas, requisitos e a nota sobre tarefas, consultados em 25 de dezembro de 2026.",
          "[AutoDoc no GitHub](https://github.com/DuetDisplay/AutoDoc) — README, licença AGPL-3.0, modelos e a política de privacidade do repositório, consultados em 25 de dezembro de 2026.",
          "[Versão v1.3.6 do AutoDoc](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6) — data de lançamento e arquivos do instalador.",
          "[Termos do AutoDoc](https://getautodoc.com/terms) — consentimento para gravar e isenções sobre a precisão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Meetily](/pt/power-local-llm/meetily-review) — um assistente de reuniões local com transcrição ao vivo e resumos com Ollama.",
          "[Análise do Anarlog](/pt/power-local-llm/anarlog-review) — um bloco de notas de reuniões de código aberto e sem bot.",
          "[Análise do MacParakeet](/pt/power-local-llm/macparakeet-review) — um app gratuito para Mac de ditado e gravação de reuniões.",
          "[Análise do Hovor](/pt/power-local-llm/hovor-review) — um app de ditado com modelos opcionais no dispositivo.",
          "[Voz e áudio com LLMs locais: comparativo](/pt/power-local-llm/local-llm-voice-audio-compared) — o comparativo da categoria de ferramentas de voz."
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
    "title": "مراجعة AutoDoc: محاضر اجتماعات بالذكاء الاصطناعي المحلي دون بنود المهام",
    "seoTitle": "AutoDoc يُغفل بنود المهام في المحاضر: تحقّق قبل التثبيت",
    "intro": "AutoDoc تطبيق مجاني ومفتوح المصدر لتدوين محاضر الاجتماعات على Mac وWindows من شركة Duet Display, Inc. يسجّل الشاشة والميكروفون وصوت النظام، وبحسب مطوّريه ينسخها ويلخّصها بالذكاء الاصطناعي المحلي على جهازك. تعكس هذه المراجعة الموقع الرسمي وملف README وسياسة الخصوصية وإصدار 1.3.6 كما قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق AutoDoc ولم تختبره.",
    "metaDescription": "محاضر AutoDoc بالذكاء الاصطناعي المحلي تُغفل بنود المهام حاليًا. يحتاج نحو 10 GB للنماذج وApple Silicon أو Windows 10. الخصوصية والبدائل.",
    "twitterDescription": "محاضر AutoDoc بالذكاء الاصطناعي المحلي تُغفل بنود المهام حاليًا. يحتاج نحو 10 GB للنماذج وApple Silicon أو Windows 10. الخصوصية والبدائل.",
    "audience": "من يسجّلون اجتماعات الفيديو على Mac أو حاسوب Windows ويريدون معرفة ما يتطلبه AutoDoc وتكلفته وما تُغفله محاضره وأي ادعاءات خصوصية لا تؤكدها المصادر.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة AutoDoc",
    "targetKeywords": [
      "مراجعة autodoc",
      "autodoc محاضر اجتماعات",
      "بديل granola مفتوح المصدر",
      "محاضر اجتماعات بالذكاء الاصطناعي المحلي mac windows",
      "autodoc بنود المهام",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc (الإصدار 1.3.6، صدر في 16 ديسمبر 2026) تطبيق مجاني لمحاضر الاجتماعات بترخيص AGPL-3.0 لأجهزة Mac بمعالج Apple Silicon وحواسيب Windows، ينفّذ النسخ والملاحظات بالذكاء الاصطناعي المحلي على جهازك.** **تقول الأسئلة الشائعة الخاصة به إن بنود المهام (action items) تُحذف حاليًا من المحاضر المولَّدة، فراجع النص المفرَّغ لمعرفة المتابعات المطلوبة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل AutoDoc دون اتصال بالإنترنت؟",
        "answer": "بحسب ملف README نعم بعد الإعداد: يعمل التسجيل والنسخ والمحاضر دون اتصال بعد تنزيل النماذج. يحتاج التشغيل الأول إلى الشبكة لهذا التنزيل، وكذلك التحديثات ومزامنة التقويم.",
        "bullets": [
          "يعمل على أجهزة Mac بمعالج Apple Silicon مع macOS 14 أو أحدث وعلى Windows 10 أو أحدث بنظام 64 بت.",
          "يحتاج إلى 8 GB من الذاكرة كحد أدنى، ويوصي المشروع بـ 16 GB أو أكثر.",
          "يسمّي الميكروفون Me وصوت النظام المدمج Them.",
          "يسجّل على جهازك ولا ينضم إلى المكالمة كروبوت، بحسب README."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت AutoDoc",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو AutoDoc؟",
        "anchor": "what-is-autodoc"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الأسعار",
        "anchor": "pricing"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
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
            "text": "AutoDoc تطبيق مجاني ومفتوح المصدر يسجّل الاجتماعات ويكتب المحاضر بنماذج ذكاء اصطناعي محلي على Mac أو حاسوب Windows."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيقًا واحدًا فيسجّل شاشتك وصوتك وينتج نصًا مفرَّغًا ومحاضر قابلة للتعديل على جهازك، دون حساب أو مفتاح API للذكاء الاصطناعي بحسب الجهة المطوّرة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.3.6 في 16 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الإعداد: يحمّل التشغيل الأول نماذج وبيئات تشغيل محلية، ويطلب README نحو 10 GB من المساحة الحرة.",
          "اللغات: 27 لغة اجتماعات على العتاد المدعوم، وأجهزة 8 GB تقتصر على الإنجليزية.",
          "التكلفة: مجاني، وتقول الأسئلة الشائعة إن خططًا مدفوعة للفرق أو المؤسسات قد تأتي لاحقًا.",
          "الأساس: الموقع وREADME وسياسة الخصوصية وصفحة الإصدار كما قُرئت في 25 ديسمبر 2026، دون اختبار عملي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق AutoDoc ولم تشغّله ولم تقِس أداءه. العبارات أدناه عن جودة المحاضر والسرعة والخصوصية هي عبارات الجهة المطوّرة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت AutoDoc",
        "content": "**تُغفل محاضر AutoDoc حاليًا بنود المهام، ويسجّل التطبيق شاشتك وصوتك، فاقرأ ما يحذفه وما تتحمله من مسؤولية قبل أول اجتماع.**",
        "items": [
          "ما لا يبرزه الموقع: بحسب [الأسئلة الشائعة](https://getautodoc.com/faq) تُحذف بنود المهام من المحاضر المولَّدة ما دام Next Steps معطّلًا، وقد تُحذف أيضًا المعلومات المصنَّفة كبنود مهام.",
          "قيد معروف: بحسب [README](https://github.com/DuetDisplay/AutoDoc) لا تُدعم أجهزة Mac بمعالج Intel ولا Windows على معمارية ARM، وتحصل أجهزة 8 GB على الإنجليزية فقط ونموذج محاضر أصغر وانتظار أطول بعد الاجتماع.",
          "احذر: تجعلك [الشروط](https://getautodoc.com/terms) مسؤولًا عن الموافقات اللازمة قبل تسجيل الآخرين، ووفق README يُحفظ مفتاح التشفير محليًا دون حماية النظام إذا تعذّر مخزن المفاتيح في نظام التشغيل.",
          "البدائل: [Meetily](/ar/power-local-llm/meetily-review) أو [Anarlog](/ar/power-local-llm/anarlog-review) أو [MacParakeet](/ar/power-local-llm/macparakeet-review).",
          "ما تضيفه هذه الصفحة: المتطلبات لكل منصة، والنماذج التي يذكرها README، ومقارنة بأدوات الاجتماعات المحلية الأخرى."
        ],
        "note": "اطّلعنا عليه في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت AutoDoc أو اختباره."
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "ما هو AutoDoc؟",
        "content": [
          "**AutoDoc تطبيق سطح مكتب مبني على Electron يسجّل شاشة الاجتماع والميكروفون وصوت النظام وينسخها ويكتب محاضر قابلة للتعديل بنماذج ذكاء اصطناعي محلي.** تنشره Duet Display, Inc. بترخيص AGPL-3.0 ([الشيفرة المصدرية](https://github.com/DuetDisplay/AutoDoc))، ويصفه الموقع بأنه \"An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback\".",
          "بحسب README تمر المحاضر عبر نسخة [Ollama](https://ollama.com) يديرها AutoDoc، فلا حساب لـ AutoDoc ولا مفتاح API للذكاء الاصطناعي. النقر على الطابع الزمني لملاحظة ينقلك إلى تلك اللحظة في التسجيل، وأضاف الإصدار 1.3.6 اختيار التقاويم التي يقرؤها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**AutoDoc متاح للتنزيل مجانًا لأجهزة Mac بمعالج Apple Silicon وحواسيب Windows بنظام 64 بت، من الموقع أو من صفحة الإصدارات على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Mac (Apple Silicon)",
            "طريقة الحصول": "[autodoc-1.3.6.dmg في صفحة الإصدار](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "الخيار": "Windows (10 أو أحدث، x64)",
            "طريقة الحصول": "[autodoc-1.3.6-setup.exe في صفحة الإصدار](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "الإصدار المراجَع: 1.3.6، صدر في 16 ديسمبر 2026 بحسب صفحة الإصدارات على GitHub، وهو أحدث إصدار وقت الفحص. ينزّل التطبيق نماذجه عند أول تشغيل. لم تنزّل PromptQuorum ملفات التثبيت، ولا تذكر المصادر المقروءة ما إذا كانت موقّعة رقميًا."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**يحتاج AutoDoc إلى جهاز Mac بمعالج Apple Silicon أو حاسوب Windows بنظام 64 بت بذاكرة لا تقل عن 8 GB ونحو 10 GB من المساحة الحرة.**"
        ],
        "columns": [
          "البند",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "البند": "النظام",
            "macOS": "macOS 14 أو أحدث",
            "Windows": "Windows 10 أو أحدث، 64 بت"
          },
          {
            "البند": "المعالج",
            "macOS": "Apple Silicon (M1 أو أحدث)",
            "Windows": "Intel أو AMD بنظام x64"
          },
          {
            "البند": "الذاكرة",
            "macOS": "8 GB كحد أدنى، يُنصح بـ 16 GB+",
            "Windows": "8 GB كحد أدنى، يُنصح بـ 16 GB+"
          },
          {
            "البند": "وحدة الرسوميات",
            "macOS": "مدمجة في Apple Silicon",
            "Windows": "اختيارية: DirectML مع 4 GB+ VRAM"
          },
          {
            "البند": "القرص",
            "macOS": "~10 GB للتنزيلات الأولى",
            "Windows": "~10 GB للتنزيلات الأولى"
          },
          {
            "البند": "الأذونات",
            "macOS": "الشاشة والميكروفون وصوت النظام",
            "Windows": "الشاشة والميكروفون وصوت النظام"
          }
        ],
        "note": "لا تُدعم أجهزة Mac بمعالج Intel ولا Windows على معمارية ARM. تظهر ميزة Ask AI (تجريبية) فقط على الأجهزة التي تشغّل نموذج المحاضر qwen3:4b-instruct مع تسريع GPU، وتستخدم أجهزة 8 GB النموذج الأصغر llama3.2:3b. المصدر: README."
      },
      "pricing": {
        "id": "pricing",
        "title": "الأسعار",
        "content": [
          "**AutoDoc مجاني: يذكر README ترخيص AGPL-3.0 ويقول إنه لا حاجة إلى حساب AutoDoc ولا إلى مفتاح API للذكاء الاصطناعي.**"
        ],
        "columns": [
          "البند",
          "التكلفة"
        ],
        "rows": [
          {
            "البند": "التطبيق",
            "التكلفة": "مجاني (AGPL-3.0)"
          },
          {
            "البند": "حساب أو مفتاح API",
            "التكلفة": "غير مطلوب بحسب README"
          },
          {
            "البند": "خطط مدفوعة لاحقة",
            "التكلفة": "قد تأتي خطط للفرق أو المؤسسات"
          }
        ],
        "note": "اطّلعنا عليه في 25 ديسمبر 2026. تقول الأسئلة الشائعة إن التجربة المحلية الأساسية ستبقى متاحة. التكلفة العملية هي التنزيل الأول ومساحة القرص للتسجيلات المشفّرة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**كل بند أدناه من موقع AutoDoc أو README أو سجل التغييرات؛ ولم يُختبر أي منها.**"
        ],
        "items": [
          "**التسجيل.** تُسجَّل الشاشة والميكروفون وصوت النظام في مسارات منفصلة؛ يسمّي AutoDoc الميكروفون Me وصوت النظام المدمج Them ولا يميّز كل مشارك عن بُعد على حدة.",
          "**النماذج.** يستخدم النسخ بالإنجليزية MLX Whisper distil-large-v3 على Mac وParakeet TDT 0.6B v3 على Windows؛ وتستخدم المحاضر qwen3:4b-instruct افتراضيًا.",
          "**اللغات.** 27 لغة اجتماعات على العتاد المدعوم، منها الألمانية والفرنسية والإسبانية واليابانية والصينية المبسطة والكورية.",
          "**التشغيل والبحث.** النقر على الطابع الزمني لملاحظة يشغّل تلك اللحظة، ويشمل البحث النصي الكامل كل النصوص المفرَّغة والمحاضر.",
          "**Ask AI (تجريبي).** تُجاب الأسئلة عبر اجتماعاتك على الجهاز نفسه باستخدام qwen3:4b-instruct وفهرس بحث qwen3-embedding:0.6b.",
          "**التصدير.** يمكن نسخ الملاحظات كنص عادي أو تصديرها إلى PDF أو Word أو Markdown؛ ويقول README إن عليك مراجعة المحاضر المولَّدة قبل الاعتماد عليها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية في المستودع إن الصوت والفيديو والنصوص المفرَّغة والمحاضر لا تغادر جهازك أبدًا، وإن النسخ ووسم المتحدثين وكتابة المحاضر تُنفَّذ على الجهاز.** وتضيف أنه لا يوجد حساب لـ AutoDoc، وأن التحليلات وتقارير الأعطال اختيارية تمامًا ولا تتضمن محتوى الاجتماعات.",
          "يسرد README استخدام الشبكة: تنزيل النماذج عند أول تشغيل، وتحديثات التطبيق والنماذج الاختيارية (قد تستخدم التحديثات الرسمية مرآة Cloudflare مع إجماليات يومية مجمَّعة لعدد الطلبات)، ومزامنة تقويم Google أو Microsoft الاختيارية حيث يكتفي عامل OAuth لدى Duet بتبادل الرموز، والتحليلات الاختيارية. تُشفَّر التسجيلات والمحاضر أثناء التخزين بـ AES-256-GCM."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوّرة؛ ولم تدقق PromptQuorum الشيفرة ولا حركة الشبكة. تحمّلك الشروط مسؤولية الموافقات اللازمة لتسجيل الآخرين، وتقول إن النصوص المفرَّغة ومحاضر الذكاء الاصطناعي قد تكون غير دقيقة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من لديهم اجتماعات فيديو كثيرة على Mac أو حاسوب Windows حديث** ويريدون إبقاء المحاضر وتسجيل قابل للتشغيل على جهازهم.",
          "**الفرق التي لا تريد إرسال صوت اجتماعاتها إلى خدمة سحابية** وتقبل تنزيلًا بنحو 10 GB.",
          "**من يفضّلون البرمجيات مفتوحة المصدر** بترخيص AGPL-3.0، حيث يمكن فحص الشيفرة."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة المحاضر.** لم تسجّل PromptQuorum أي اجتماعات، فجودة الملخصات والوسمان Me وThem هي ادعاءات الجهة المطوّرة.",
          "**بنود المهام.** تقول الأسئلة الشائعة إنها محذوفة حاليًا؛ ولا تحدد المصادر المقروءة موعدًا لعودتها.",
          "**الاستخدام دون اتصال.** لم تختبر PromptQuorum التطبيق دون شبكة ولم تفحص حركته.",
          "**المثبّت والجهة المطوّرة.** لم نجد تصريحًا عن توقيع الشيفرة، ولا تذكر الصفحات المقروءة عنوان الشركة أو بلدها."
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
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الرئيسي": "نسخ مباشر وملخصات Ollama؛ خطة Pro"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الرئيسي": "دفتر بلا روبوت؛ محلي على Apple Silicon"
          },
          {
            "التطبيق": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "إملاء وملفات واجتماعات؛ Apple Silicon فقط"
          },
          {
            "التطبيق": "[Hovor](/ar/power-local-llm/hovor-review)",
            "المنصات": "Mac وiPhone وWindows تجريبي",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق",
            "الفرق الرئيسي": "إملاء أولًا؛ سحابي افتراضيًا"
          }
        ],
        "note": "تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ينضم AutoDoc إلى مكالماتي كروبوت؟",
            "a": "يقول README إن AutoDoc يسجّل على جهازك ولا ينضم إلى المكالمة ولا يعلن عن نفسه، لذا عليك الالتزام بقوانين التسجيل وأعرافه المنطبقة على اجتماعك."
          },
          {
            "q": "هل يعمل AutoDoc مع تقويمي؟",
            "a": "نعم اختياريًا: تقاويم Google وMicrosoft، ومنذ الإصدار 1.3.6 تقويم macOS على Mac وOutlook الكلاسيكي على Windows. بحسب README يكتفي عامل OAuth لدى Duet بتبادل الرموز."
          },
          {
            "q": "هل يمكنني استخدام AutoDoc على Mac بمعالج Intel أو Windows على ARM؟",
            "a": "لا. يذكر README فقط أجهزة Mac بمعالج Apple Silicon وحواسيب Windows بنظام x64، ويقول إنه لا يوجد بديل لـ Intel ولا Rosetta."
          },
          {
            "q": "ما اللغات التي يدعمها AutoDoc؟",
            "a": "بحسب الأسئلة الشائعة، 27 لغة اجتماعات على العتاد المدعوم؛ وتبقى أجهزة Mac بذاكرة 8 GB وحواسيب Windows الأضعف على الإنجليزية فقط."
          },
          {
            "q": "ما أحدث إصدار من AutoDoc؟",
            "a": "أحدث إصدار على GitHub هو [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6) الذي صدر في 16 ديسمبر 2026. جرى الفحص في 25 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "AutoDoc تطبيق مجاني لمحاضر الاجتماعات بترخيص AGPL-3.0، يُبقي بحسب README التسجيل والنسخ والمحاضر وAsk AI على جهاز Mac أو حاسوب Windows ولا يحتاج إلى حساب أو مفتاح API. يُحدَّث بانتظام ويوثّق نماذجه ومتطلباته بوضوح. في المقابل تقول الأسئلة الشائعة إن بنود المهام تُحذف حاليًا من المحاضر، ويحمّل الإعداد الأول نحو 10 GB، وتقتصر أجهزة 8 GB على الإنجليزية، ولا تذكر الصفحات المقروءة عنوان الشركة أو بلدها، ولم تختبر PromptQuorum شيئًا من ذلك. يناسب من يريد محاضر اجتماعات بالذكاء الاصطناعي المحلي وسيراجع النص المفرَّغ بحثًا عن المتابعات؛ ومن يحتاج بنود المهام في المحاضر اليوم يمكنه مقارنة [Meetily](/ar/power-local-llm/meetily-review) أو [Anarlog](/ar/power-local-llm/anarlog-review)."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع AutoDoc](https://getautodoc.com) و[أسئلته الشائعة](https://getautodoc.com/faq) — وصف المنتج واللغات والمتطلبات وملاحظة بنود المهام، اطّلعنا عليها في 25 ديسمبر 2026.",
          "[AutoDoc على GitHub](https://github.com/DuetDisplay/AutoDoc) — README وترخيص AGPL-3.0 والنماذج وسياسة الخصوصية في المستودع، اطّلعنا عليها في 25 ديسمبر 2026.",
          "[إصدار AutoDoc v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6) — تاريخ الإصدار وملفات التثبيت.",
          "[شروط AutoDoc](https://getautodoc.com/terms) — الموافقة على التسجيل وإخلاءات الدقة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي بنسخ مباشر وملخصات Ollama.",
          "[مراجعة Anarlog](/ar/power-local-llm/anarlog-review) — دفتر اجتماعات مفتوح المصدر دون روبوت.",
          "[مراجعة MacParakeet](/ar/power-local-llm/macparakeet-review) — تطبيق Mac مجاني للإملاء وتسجيل الاجتماعات.",
          "[مراجعة Hovor](/ar/power-local-llm/hovor-review) — تطبيق إملاء بنماذج اختيارية على الجهاز.",
          "[أدوات الصوت والكلام مع نماذج LLM محلية: مقارنة](/ar/power-local-llm/local-llm-voice-audio-compared) — مقارنة فئة أدوات الكلام."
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
    "title": "AutoDoc 评测：本地 AI 会议纪要，暂不含待办事项",
    "seoTitle": "AutoDoc 纪要暂不含待办事项：安装前先看看",
    "intro": "AutoDoc 是 Duet Display, Inc. 推出的免费开源会议纪要应用，支持 Mac 和 Windows。它录制屏幕、麦克风和系统音频，并据开发者称在你自己的电脑上用本地 AI 转写和总结。本评测基于 2026 年 12 月 25 日查阅的官网、README、隐私政策和 1.3.6 版本发布页；PromptQuorum 没有安装或测试过 AutoDoc。",
    "metaDescription": "AutoDoc 的本地 AI 纪要目前不含待办事项。模型约需 10 GB 空间，要求 Apple Silicon 或 Windows 10。隐私说明与替代方案。",
    "twitterDescription": "AutoDoc 的本地 AI 纪要目前不含待办事项。模型约需 10 GB 空间，要求 Apple Silicon 或 Windows 10。隐私说明与替代方案。",
    "audience": "在 Mac 或 Windows 电脑上录制视频会议，想了解 AutoDoc 需要什么、花多少钱、纪要会漏掉什么，以及哪些隐私说法资料中无法确认的读者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoDoc 评测",
    "targetKeywords": [
      "autodoc 评测",
      "autodoc 会议纪要",
      "开源 granola 替代",
      "本地 ai 会议纪要 mac windows",
      "autodoc 待办事项",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc（1.3.6 版，2026 年 12 月 16 日发布）是一款免费的 AGPL-3.0 会议纪要应用，适用于搭载 Apple Silicon 的 Mac 和 Windows 电脑，在你的电脑上用本地 AI 完成转写和纪要。** **其官方常见问题称，生成的纪要目前不包含待办事项（action items），请通过文字记录自行核对后续事项。**",
    "quickAnswerTop": {
      "zh": {
        "question": "AutoDoc 能离线使用吗？",
        "answer": "据 README，初始设置后可以：模型下载完成后，录制、转写和纪要都能离线运行。首次下载模型需要联网，更新和日历同步也需要网络。",
        "bullets": [
          "可在 macOS 14 或更高版本的 Apple Silicon Mac 以及 64 位 Windows 10 或更高版本上运行。",
          "至少需要 8 GB 内存，项目建议 16 GB 或更多。",
          "把你的麦克风标为 Me，把合并后的系统音频标为 Them。",
          "据 README，它在你的电脑上录制，不会以机器人身份加入通话。"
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
        "label": "安装 AutoDoc 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "AutoDoc 是什么？",
        "anchor": "what-is-autodoc"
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
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "资料确认的功能",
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
        "label": "我们无法确认的内容",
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
            "text": "AutoDoc 是一款免费开源应用，在 Mac 或 Windows 电脑上用本地 AI 模型录制会议并生成纪要。"
          },
          {
            "type": "plain-terms",
            "text": "安装一个应用，它会录制屏幕和音频，并在你自己的电脑上生成文字记录和可编辑的纪要，据开发者称无需账号或 AI API 密钥。"
          }
        ],
        "items": [
          "维护情况：1.3.6 版于 2026 年 12 月 16 日发布，因此不适用项目停更警告。",
          "安装：首次运行会下载本地模型和运行环境，README 要求约 10 GB 可用空间。",
          "语言：在受支持的硬件上提供 27 种会议语言；8 GB 电脑仅支持英语。",
          "费用：免费；常见问题称以后可能推出面向团队或企业的付费档。",
          "依据：2026 年 12 月 25 日查阅的官网、README、隐私政策和发布页，未做实际测试。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测评 AutoDoc。以下关于纪要质量、速度和隐私的说法均来自开发者。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 AutoDoc 之前",
        "content": "**AutoDoc 的纪要目前不含待办事项，而且应用会录制你的屏幕和音频，请在第一次会议前先了解它省略了什么、你要负什么责任。**",
        "items": [
          "官网没有突出的内容：据[常见问题](https://getautodoc.com/faq)，只要 Next Steps 处于关闭状态，生成的纪要就不含待办事项，被归为待办的信息也可能被省略。",
          "已知限制：据 [README](https://github.com/DuetDisplay/AutoDoc)，不支持 Intel Mac 和 ARM 版 Windows；8 GB 电脑只有英语、使用较小的纪要模型，会后等待时间更长。",
          "注意：[服务条款](https://getautodoc.com/terms)要求你自己负责录制他人所需的同意；据 README，若系统密钥存储不可用，加密密钥会在本地保存且没有系统级保护。",
          "替代方案：[Meetily](/zh/power-local-llm/meetily-review)、[Anarlog](/zh/power-local-llm/anarlog-review) 或 [MacParakeet](/zh/power-local-llm/macparakeet-review)。",
          "本页的补充：各平台的系统要求、README 列出的模型，以及与其他本地会议工具的对比。"
        ],
        "note": "查阅日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 AutoDoc。"
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "AutoDoc 是什么？",
        "content": [
          "**AutoDoc 是基于 Electron 的桌面应用，录制会议的屏幕、麦克风和系统音频，转写后用本地 AI 模型生成可编辑的纪要。** Duet Display, Inc. 以 AGPL-3.0 发布它（[源代码](https://github.com/DuetDisplay/AutoDoc)）；官网称其为 “An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback”。",
          "据 README，纪要由 AutoDoc 管理的 [Ollama](https://ollama.com) 实例生成，因此没有 AutoDoc 账号，也不需要 AI API 密钥。点击纪要中的时间戳会跳到录像的对应时刻，1.3.6 版还新增了选择读取哪些日历的功能。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**AutoDoc 可免费下载，适用于 Apple Silicon Mac 和 64 位 Windows 电脑，来源为官网或 GitHub 发布页。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac（Apple Silicon）",
            "获取方式": "[发布页的 autodoc-1.3.6.dmg](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "选项": "Windows（10 及以上，x64）",
            "获取方式": "[发布页的 autodoc-1.3.6-setup.exe](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "选项": "官网",
            "获取方式": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "评测版本：1.3.6，据 GitHub 发布页于 2026 年 12 月 16 日发布，是检查时的最新上游版本。应用在首次启动时下载模型。PromptQuorum 没有下载安装包，已读资料中也没有提到是否经过代码签名。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**AutoDoc 需要 Apple Silicon Mac 或 64 位 Windows 电脑，至少 8 GB 内存和约 10 GB 可用磁盘空间。**"
        ],
        "columns": [
          "项目",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "项目": "系统",
            "macOS": "macOS 14 或更高",
            "Windows": "Windows 10 或更高，64 位"
          },
          {
            "项目": "处理器",
            "macOS": "Apple Silicon（M1 或更新）",
            "Windows": "x64 的 Intel 或 AMD"
          },
          {
            "项目": "内存",
            "macOS": "至少 8 GB，建议 16 GB+",
            "Windows": "至少 8 GB，建议 16 GB+"
          },
          {
            "项目": "GPU",
            "macOS": "Apple Silicon 内置",
            "Windows": "可选：DirectML，4 GB+ 显存"
          },
          {
            "项目": "磁盘",
            "macOS": "首次下载约 10 GB",
            "Windows": "首次下载约 10 GB"
          },
          {
            "项目": "权限",
            "macOS": "屏幕、麦克风、系统音频",
            "Windows": "屏幕、麦克风、系统音频"
          }
        ],
        "note": "不支持 Intel Mac 和 ARM 版 Windows。Ask AI（测试版）只出现在以 GPU 加速运行 qwen3:4b-instruct 纪要模型的电脑上；8 GB 电脑使用较小的 llama3.2:3b。来源：README。"
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**AutoDoc 免费：README 标明 AGPL-3.0 许可，并称无需 AutoDoc 账号或 AI API 密钥。**"
        ],
        "columns": [
          "项目",
          "费用"
        ],
        "rows": [
          {
            "项目": "应用",
            "费用": "免费（AGPL-3.0）"
          },
          {
            "项目": "账号或 API 密钥",
            "费用": "据 README 不需要"
          },
          {
            "项目": "以后的付费档",
            "费用": "可能推出团队或企业档"
          }
        ],
        "note": "查阅日期：2026 年 12 月 25 日。常见问题称本地优先的核心体验将保持可用。实际成本是首次下载以及加密录像占用的磁盘空间。"
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**以下每一项都来自 AutoDoc 官网、README 或更新日志；均未经测试。**"
        ],
        "items": [
          "**录制。** 屏幕、麦克风和系统音频分轨录制；AutoDoc 把麦克风标为 Me，把合并的系统音频标为 Them，不会识别每位远程参与者。",
          "**模型。** 英语转写在 Mac 上用 MLX Whisper distil-large-v3，在 Windows 上用 Parakeet TDT 0.6B v3；纪要默认用 qwen3:4b-instruct。",
          "**语言。** 在受支持的硬件上提供 27 种会议语言，包括德语、法语、西班牙语、日语、简体中文和韩语。",
          "**回放与搜索。** 点击纪要时间戳即可回放该时刻；全文搜索覆盖所有文字记录和纪要。",
          "**Ask AI（测试版）。** 跨会议提问在电脑上回答，使用 qwen3:4b-instruct 和 qwen3-embedding:0.6b 搜索索引。",
          "**导出。** 纪要可复制为纯文本，或导出为 PDF、Word、Markdown；README 提醒在依赖前先检查生成的纪要。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**仓库中的隐私政策称，音频、视频、文字记录和纪要不会离开你的电脑，转写、说话人标注和纪要生成都在设备上运行。** 它还说没有 AutoDoc 账号，使用分析和崩溃报告完全是自愿开启，且不含会议内容。",
          "README 列出了网络用途：首次运行的模型下载、可选的应用和模型更新（官方更新可能使用 Cloudflare 镜像，仅记录每日汇总的请求总数）、可选的 Google 或 Microsoft 日历同步（Duet 的 OAuth worker 只交换令牌），以及自愿开启的分析。录像和纪要静态存储时使用 AES-256-GCM 加密。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发者的说法；PromptQuorum 没有审计代码或网络流量。服务条款要求你自己承担录制他人所需的同意，并称文字记录和 AI 纪要可能不准确。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**在较新的 Mac 或 Windows 电脑上频繁开视频会议的人，** 想把纪要和可回放的录像留在自己电脑上。",
          "**不想把会议音频发送到云服务的团队，** 并且能接受约 10 GB 的下载。",
          "**偏好开源软件的读者：** AGPL-3.0，代码可供检查。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法确认的内容",
        "items": [
          "**纪要质量。** PromptQuorum 没有录制会议，因此摘要质量以及 Me 与 Them 标注都是开发者的说法。",
          "**待办事项。** 常见问题称暂时省略；已读资料没有给出恢复时间。",
          "**离线使用。** PromptQuorum 没有在断网状态下测试，也没有检查其网络流量。",
          "**安装包与开发方。** 没有找到关于代码签名的说明，已读页面也没有公司地址或所在国家。"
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
            "平台": "Windows、macOS、Linux",
            "价格 / 许可": "免费增值 / MIT",
            "主要区别": "实时转写与 Ollama 摘要；有 Pro 档"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可": "免费增值 / MIT",
            "主要区别": "无机器人记事本；Apple Silicon 上本地运行"
          },
          {
            "应用": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "平台": "macOS",
            "价格 / 许可": "免费 / GPL-3.0",
            "主要区别": "听写、文件转写、会议；仅限 Apple Silicon"
          },
          {
            "应用": "[Hovor](/zh/power-local-llm/hovor-review)",
            "平台": "Mac、iPhone、Windows 测试版",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "以听写为主；默认云端，可选本地"
          }
        ],
        "note": "竞品信息变化较快；请在各应用自己的页面确认当前价格、许可和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AutoDoc 会以机器人身份加入我的通话吗？",
            "a": "README 称 AutoDoc 在你的电脑上录制，不会加入通话，也不会自我宣告，因此你必须遵守适用于你那场会议的录制法律和惯例。"
          },
          {
            "q": "AutoDoc 能连接我的日历吗？",
            "a": "可以，属于可选功能：Google 和 Microsoft 日历，自 1.3.6 版起还有 Mac 上的 macOS 日历和 Windows 上的经典版 Outlook。据 README，Duet 的 OAuth worker 只交换令牌。"
          },
          {
            "q": "能在 Intel Mac 或 ARM 版 Windows 上用 AutoDoc 吗？",
            "a": "不能。README 只列出 Apple Silicon Mac 和 x64 Windows 电脑，并称没有 Intel 或 Rosetta 备用方案。"
          },
          {
            "q": "AutoDoc 支持哪些语言？",
            "a": "据常见问题，在受支持的硬件上有 27 种会议语言；8 GB 的 Mac 和配置较低的 Windows 电脑仅限英语。"
          },
          {
            "q": "AutoDoc 的最新版本是什么？",
            "a": "GitHub 上的最新版本是 [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)，发布于 2026 年 12 月 16 日。检查日期：2026 年 12 月 25 日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "AutoDoc 是一款免费的 AGPL-3.0 会议纪要应用，据其 README，录制、转写、纪要和 Ask AI 都留在你的 Mac 或 Windows 电脑上，不需要账号或 API 密钥。它更新较勤，并公开说明了模型和系统要求。另一方面，常见问题称纪要目前不含待办事项，首次设置要下载约 10 GB，8 GB 电脑仅支持英语，已读页面没有公司地址或国家，而且 PromptQuorum 没有测试其中任何一项。它适合想要本地 AI 会议纪要、并愿意自己核对文字记录中后续事项的人；现在就需要纪要含待办事项的用户可以对比 [Meetily](/zh/power-local-llm/meetily-review) 或 [Anarlog](/zh/power-local-llm/anarlog-review)。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[AutoDoc 官网](https://getautodoc.com)及其[常见问题](https://getautodoc.com/faq)：产品说明、语言、系统要求和待办事项说明，查阅于 2026 年 12 月 25 日。",
          "[GitHub 上的 AutoDoc](https://github.com/DuetDisplay/AutoDoc)：README、AGPL-3.0 许可、模型和仓库隐私政策，查阅于 2026 年 12 月 25 日。",
          "[AutoDoc v1.3.6 发布页](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)：发布日期和安装包文件。",
          "[AutoDoc 服务条款](https://getautodoc.com/terms)：录制同意与准确性免责声明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Meetily 评测](/zh/power-local-llm/meetily-review)：支持实时转写和 Ollama 摘要的本地会议助手。",
          "[Anarlog 评测](/zh/power-local-llm/anarlog-review)：开源、无机器人的会议记事本。",
          "[MacParakeet 评测](/zh/power-local-llm/macparakeet-review)：免费的 Mac 听写与会议录制应用。",
          "[Hovor 评测](/zh/power-local-llm/hovor-review)：可选设备端模型的听写应用。",
          "[本地 LLM 语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)：语音工具类别的对比。"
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
    "title": "AutoDoc 리뷰: 로컬 AI 회의록, 할 일 항목은 빠집니다",
    "seoTitle": "AutoDoc 회의록에 할 일 항목이 빠집니다: 설치 전 확인",
    "intro": "AutoDoc은 Duet Display, Inc.가 만든 Mac·Windows용 무료 오픈소스 회의록 앱입니다. 화면, 마이크, 시스템 오디오를 녹화·녹음하고, 개발사에 따르면 내 컴퓨터에서 로컬 AI로 전사와 요약을 처리합니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, README, 개인정보 처리방침, 1.3.6 버전 릴리스를 바탕으로 하며, PromptQuorum은 AutoDoc을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "AutoDoc의 로컬 AI 회의록에는 현재 할 일 항목이 빠집니다. 모델에 약 10GB, Apple Silicon 또는 Windows 10이 필요합니다. 개인정보와 대안.",
    "twitterDescription": "AutoDoc의 로컬 AI 회의록에는 현재 할 일 항목이 빠집니다. 모델에 약 10GB, Apple Silicon 또는 Windows 10이 필요합니다. 개인정보와 대안.",
    "audience": "Mac이나 Windows PC에서 화상 회의를 녹화하며, AutoDoc에 필요한 환경과 비용, 회의록에서 빠지는 내용, 출처로 확인되지 않는 개인정보 관련 주장을 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoDoc 리뷰",
    "targetKeywords": [
      "autodoc 리뷰",
      "autodoc 회의록",
      "오픈소스 granola 대안",
      "로컬 ai 회의록 mac windows",
      "autodoc 할 일 항목",
      "duet display autodoc"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC with 8 GB RAM or more",
      "DirectML GPU"
    ],
    "leadAnswerBlock": "**AutoDoc(버전 1.3.6, 2026년 12월 16일 공개)은 Apple Silicon Mac과 Windows PC용 무료 회의록 앱(AGPL-3.0)으로, 전사와 메모 작성을 내 컴퓨터의 로컬 AI로 처리합니다.** **공식 FAQ에 따르면 생성된 회의록에서 할 일 항목(action items)은 현재 빠지므로, 후속 조치는 전사본에서 직접 확인해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "AutoDoc은 오프라인에서 작동하나요?",
        "answer": "README에 따르면 설정 후에는 그렇습니다. 모델을 내려받은 뒤에는 녹화, 전사, 회의록 작성이 오프라인으로 동작합니다. 첫 실행의 모델 다운로드와 업데이트, 캘린더 동기화에는 네트워크가 필요합니다.",
        "bullets": [
          "macOS 14 이상의 Apple Silicon Mac과 64비트 Windows 10 이상에서 실행됩니다.",
          "최소 8GB RAM이 필요하며, 프로젝트는 16GB 이상을 권장합니다.",
          "마이크는 Me, 합쳐진 시스템 오디오는 Them으로 표시합니다.",
          "README에 따르면 내 컴퓨터에서 녹화하며 봇으로 통화에 참여하지 않습니다."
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
        "label": "AutoDoc 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "AutoDoc이란?",
        "anchor": "what-is-autodoc"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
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
            "text": "AutoDoc은 Mac이나 Windows PC에서 로컬 AI 모델로 회의를 녹화하고 회의록을 작성하는 무료 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱 하나를 설치하면 화면과 오디오를 녹화하고, 개발사에 따르면 계정이나 AI API 키 없이 내 컴퓨터에서 전사본과 편집 가능한 회의록을 만듭니다."
          }
        ],
        "items": [
          "유지 관리: 버전 1.3.6이 2026년 12월 16일에 공개되어 방치된 프로젝트 경고는 해당하지 않습니다.",
          "설정: 첫 실행에서 로컬 모델과 런타임을 내려받으며, README는 약 10GB의 여유 공간을 요구합니다.",
          "언어: 지원 하드웨어에서 27개 회의 언어, 8GB 컴퓨터는 영어만 지원합니다.",
          "비용: 무료이며, FAQ에 따르면 이후 팀·기업용 유료 요금제가 나올 수 있습니다.",
          "근거: 2026년 12월 25일에 확인한 공식 사이트, README, 개인정보 처리방침, 릴리스 페이지이며 직접 테스트는 하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 AutoDoc을 설치, 실행, 측정하지 않았습니다. 아래의 회의록 품질, 속도, 개인정보에 관한 내용은 개발사의 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AutoDoc 설치 전에",
        "content": "**AutoDoc의 회의록에는 현재 할 일 항목이 빠지고 앱은 화면과 오디오를 녹화하므로, 첫 회의 전에 무엇이 빠지는지와 사용자의 책임이 무엇인지 확인하세요.**",
        "items": [
          "공식 사이트가 앞세우지 않는 점: [FAQ](https://getautodoc.com/faq)에 따르면 Next Steps가 꺼져 있는 동안 생성된 회의록에서 할 일 항목이 빠지며, 할 일로 분류된 정보도 빠질 수 있습니다.",
          "알려진 제한: [README](https://github.com/DuetDisplay/AutoDoc)에 따르면 Intel Mac과 ARM용 Windows는 지원되지 않고, 8GB 컴퓨터는 영어만, 더 작은 회의록 모델, 회의 후 더 긴 대기 시간을 겪습니다.",
          "주의: [이용 약관](https://getautodoc.com/terms)은 다른 사람을 녹화하기 전에 필요한 동의를 받을 책임을 사용자에게 지웁니다. README에 따르면 운영체제의 키 저장소를 쓸 수 없으면 암호화 키가 OS 보호 없이 로컬에 저장됩니다.",
          "대안: [Meetily](/ko/power-local-llm/meetily-review), [Anarlog](/ko/power-local-llm/anarlog-review), [MacParakeet](/ko/power-local-llm/macparakeet-review).",
          "이 페이지가 더하는 것: 플랫폼별 요구 사항, README가 밝힌 모델, 다른 로컬 회의 도구와의 비교."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 AutoDoc을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-autodoc",
        "title": "AutoDoc이란?",
        "content": [
          "**AutoDoc은 회의의 화면, 마이크, 시스템 오디오를 녹화하고 전사한 뒤 로컬 AI 모델로 편집 가능한 회의록을 작성하는 Electron 기반 데스크톱 앱입니다.** Duet Display, Inc.가 AGPL-3.0으로 공개하며([소스 코드](https://github.com/DuetDisplay/AutoDoc)), 공식 사이트는 \"An open-source Granola alternative for Mac and Windows, with local AI processing and timestamped video playback\"라고 소개합니다.",
          "README에 따르면 회의록은 AutoDoc이 관리하는 [Ollama](https://ollama.com) 인스턴스로 생성되므로 AutoDoc 계정도 AI API 키도 필요 없습니다. 메모의 타임스탬프를 누르면 녹화의 해당 장면으로 이동하며, 버전 1.3.6에서 읽어 올 캘린더를 고르는 기능이 추가되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**AutoDoc은 Apple Silicon Mac과 64비트 Windows PC용으로 공식 사이트나 GitHub 릴리스 페이지에서 무료로 내려받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Mac(Apple Silicon)",
            "받는 방법": "[릴리스 페이지의 autodoc-1.3.6.dmg](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "항목": "Windows(10 이상, x64)",
            "받는 방법": "[릴리스 페이지의 autodoc-1.3.6-setup.exe](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[getautodoc.com](https://getautodoc.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[getautodoc.com/privacy](https://getautodoc.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/DuetDisplay/AutoDoc](https://github.com/DuetDisplay/AutoDoc)"
          }
        ],
        "note": "확인한 버전: 1.3.6. GitHub 릴리스 페이지에 따르면 2026년 12월 16일에 공개되었으며 확인 시점의 최신 업스트림 릴리스입니다. 앱은 첫 실행 때 모델을 내려받습니다. PromptQuorum은 설치 파일을 내려받지 않았고, 확인한 출처에는 코드 서명 여부가 나와 있지 않습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**AutoDoc에는 Apple Silicon Mac 또는 64비트 Windows PC, 최소 8GB RAM, 약 10GB의 여유 디스크 공간이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "macOS",
          "Windows"
        ],
        "rows": [
          {
            "항목": "운영체제",
            "macOS": "macOS 14 이상",
            "Windows": "Windows 10 이상(64비트)"
          },
          {
            "항목": "프로세서",
            "macOS": "Apple Silicon(M1 이상)",
            "Windows": "x64 Intel 또는 AMD"
          },
          {
            "항목": "메모리",
            "macOS": "최소 8GB, 16GB 이상 권장",
            "Windows": "최소 8GB, 16GB 이상 권장"
          },
          {
            "항목": "GPU",
            "macOS": "Apple Silicon 내장",
            "Windows": "선택: DirectML, VRAM 4GB 이상"
          },
          {
            "항목": "디스크",
            "macOS": "첫 다운로드에 약 10GB",
            "Windows": "첫 다운로드에 약 10GB"
          },
          {
            "항목": "권한",
            "macOS": "화면, 마이크, 시스템 오디오",
            "Windows": "화면, 마이크, 시스템 오디오"
          }
        ],
        "note": "Intel Mac과 ARM용 Windows는 지원되지 않습니다. Ask AI(베타)는 GPU 가속으로 qwen3:4b-instruct 회의록 모델을 실행하는 컴퓨터에만 나타나며, 8GB 컴퓨터는 더 작은 llama3.2:3b를 씁니다. 출처: README."
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**AutoDoc은 무료입니다. README는 AGPL-3.0 라이선스를 밝히고 AutoDoc 계정이나 AI API 키가 필요 없다고 말합니다.**"
        ],
        "columns": [
          "항목",
          "비용"
        ],
        "rows": [
          {
            "항목": "앱",
            "비용": "무료(AGPL-3.0)"
          },
          {
            "항목": "계정 또는 API 키",
            "비용": "README에 따르면 불필요"
          },
          {
            "항목": "향후 유료 요금제",
            "비용": "팀·기업용이 나올 수 있음"
          }
        ],
        "note": "2026년 12월 25일에 확인했습니다. FAQ는 로컬 우선의 핵심 경험은 계속 이용할 수 있다고 말합니다. 실제 부담은 첫 다운로드와 암호화된 녹화본이 차지하는 디스크 공간입니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 AutoDoc 공식 사이트, README, 변경 내역에서 가져왔으며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**녹화.** 화면, 마이크, 시스템 오디오를 별도 트랙으로 녹화합니다. 마이크는 Me, 합쳐진 시스템 오디오는 Them으로 표시되며 원격 참가자를 개별로 구분하지는 않습니다.",
          "**모델.** 영어 전사는 Mac에서 MLX Whisper distil-large-v3, Windows에서 Parakeet TDT 0.6B v3를 쓰고, 회의록은 기본으로 qwen3:4b-instruct를 사용합니다.",
          "**언어.** 지원 하드웨어에서 27개 회의 언어를 제공하며 한국어, 독일어, 프랑스어, 스페인어, 일본어, 중국어 간체 등이 포함됩니다.",
          "**재생과 검색.** 메모의 타임스탬프를 누르면 해당 장면을 재생하고, 전체 텍스트 검색이 모든 전사본과 회의록을 대상으로 합니다.",
          "**Ask AI(베타).** 여러 회의에 걸친 질문에 컴퓨터 안에서 qwen3:4b-instruct와 qwen3-embedding:0.6b 검색 인덱스로 답합니다.",
          "**내보내기.** 메모를 일반 텍스트로 복사하거나 PDF, Word, Markdown으로 내보낼 수 있으며, README는 생성된 회의록을 믿기 전에 검토하라고 안내합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**저장소의 개인정보 처리방침은 오디오, 영상, 전사본, 회의록이 컴퓨터를 떠나지 않으며 전사, 화자 구분, 회의록 작성이 기기에서 실행된다고 말합니다.** 또 AutoDoc 계정이 없고, 사용 분석과 오류 보고는 철저히 옵트인이며 회의 내용을 담지 않는다고 덧붙입니다.",
          "README는 네트워크 사용을 나열합니다. 첫 실행의 모델 다운로드, 선택적인 앱·모델 업데이트(공식 업데이트는 일별 요청 수 합계만 기록하는 Cloudflare 미러를 쓸 수 있음), Duet의 OAuth 워커가 토큰 교환만 하는 선택적 Google·Microsoft 캘린더 동기화, 옵트인 분석입니다. 녹화본과 회의록은 저장 시 AES-256-GCM으로 암호화됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명이며, PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다. 이용 약관은 다른 사람을 녹화할 때 필요한 동의를 사용자 책임으로 두고, 전사본과 AI 회의록이 부정확할 수 있다고 밝힙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**최신 Mac이나 Windows PC에서 화상 회의가 많은 분**으로, 회의록과 다시 재생할 수 있는 녹화본을 내 컴퓨터에 보관하고 싶은 분.",
          "**회의 오디오를 클라우드 서비스로 보내고 싶지 않은 팀**으로, 약 10GB 다운로드를 받아들일 수 있는 분.",
          "**오픈소스 소프트웨어를 선호하는 분.** AGPL-3.0으로 코드를 확인할 수 있습니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**회의록 품질.** PromptQuorum은 회의를 녹화하지 않았으므로 요약 품질과 Me·Them 표시는 개발사의 주장입니다.",
          "**할 일 항목.** FAQ는 당분간 빠진다고 하지만, 확인한 출처에는 다시 포함되는 시점이 없습니다.",
          "**오프라인 사용.** PromptQuorum은 네트워크를 끄고 테스트하지 않았고 트래픽도 확인하지 않았습니다.",
          "**설치 파일과 개발사.** 코드 서명에 관한 설명을 찾지 못했고, 확인한 페이지에는 회사 주소나 국가가 나와 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "프리미엄 / MIT",
            "주요 차이": "실시간 전사와 Ollama 요약, Pro 요금제"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "프리미엄 / MIT",
            "주요 차이": "봇 없는 노트, Apple Silicon에서 로컬"
          },
          {
            "앱": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "받아쓰기, 파일, 회의, Apple Silicon 전용"
          },
          {
            "앱": "[Hovor](/ko/power-local-llm/hovor-review)",
            "플랫폼": "Mac, iPhone, Windows 베타",
            "가격 / 라이선스": "프리미엄 / 비공개 소스",
            "주요 차이": "받아쓰기 중심, 기본은 클라우드"
          }
        ],
        "note": "경쟁 앱의 정보는 자주 바뀌므로 각 앱의 공식 페이지에서 현재 가격, 라이선스, 플랫폼을 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AutoDoc이 봇으로 통화에 참여하나요?",
            "a": "README에 따르면 AutoDoc은 내 컴퓨터에서 녹화하고, 통화에 참여하거나 존재를 알리지 않습니다. 회의에 적용되는 녹화 관련 법률과 관행은 사용자가 지켜야 합니다."
          },
          {
            "q": "AutoDoc은 내 캘린더와 연동되나요?",
            "a": "선택적으로 연동됩니다. Google·Microsoft 캘린더, 그리고 버전 1.3.6부터 Mac의 macOS 캘린더와 Windows의 클래식 Outlook을 지원합니다. README에 따르면 Duet의 OAuth 워커는 토큰 교환만 합니다."
          },
          {
            "q": "Intel Mac이나 ARM용 Windows에서 AutoDoc을 쓸 수 있나요?",
            "a": "아니요. README는 Apple Silicon Mac과 x64 Windows PC만 언급하며, Intel이나 Rosetta 대체 경로는 없다고 말합니다."
          },
          {
            "q": "AutoDoc은 한국어 회의를 지원하나요?",
            "a": "네. FAQ에 따르면 한국어는 지원 하드웨어에서 쓸 수 있는 27개 회의 언어에 포함됩니다. 다만 8GB Mac과 사양이 낮은 Windows PC는 영어만 지원합니다."
          },
          {
            "q": "AutoDoc의 최신 버전은 무엇인가요?",
            "a": "GitHub의 최신 릴리스는 [v1.3.6](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6)으로 2026년 12월 16일에 공개되었습니다. 2026년 12월 25일에 확인했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "AutoDoc은 README에 따르면 녹화, 전사, 회의록, Ask AI를 Mac이나 Windows PC 안에 두고 계정이나 API 키가 필요 없는 무료(AGPL-3.0) 회의록 앱입니다. 정기적으로 업데이트되고 모델과 요구 사항을 공개적으로 문서화합니다. 반면 FAQ에 따르면 회의록에 현재 할 일 항목이 빠지고, 첫 설정에서 약 10GB를 내려받으며, 8GB 컴퓨터는 영어만 지원하고, 확인한 페이지에 회사 주소나 국가가 없으며, PromptQuorum은 어느 것도 테스트하지 않았습니다. 로컬 AI 회의록을 써 보고 후속 조치를 전사본에서 확인할 수 있는 분에게 맞습니다. 지금 당장 회의록에 할 일 항목이 필요하다면 [Meetily](/ko/power-local-llm/meetily-review)나 [Anarlog](/ko/power-local-llm/anarlog-review)를 비교해 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[AutoDoc 공식 사이트](https://getautodoc.com)와 [FAQ](https://getautodoc.com/faq): 제품 설명, 언어, 요구 사항, 할 일 항목 관련 안내. 2026년 12월 25일 확인.",
          "[GitHub의 AutoDoc](https://github.com/DuetDisplay/AutoDoc): README, AGPL-3.0 라이선스, 모델, 저장소의 개인정보 처리방침. 2026년 12월 25일 확인.",
          "[AutoDoc v1.3.6 릴리스](https://github.com/DuetDisplay/AutoDoc/releases/tag/v1.3.6): 공개일과 설치 파일.",
          "[AutoDoc 이용 약관](https://getautodoc.com/terms): 녹화 동의와 정확성 면책."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review): 실시간 전사와 Ollama 요약을 갖춘 로컬 회의 도우미.",
          "[Anarlog 리뷰](/ko/power-local-llm/anarlog-review): 봇 없는 오픈소스 회의 노트.",
          "[MacParakeet 리뷰](/ko/power-local-llm/macparakeet-review): 받아쓰기와 회의 녹화를 지원하는 무료 Mac 앱.",
          "[Hovor 리뷰](/ko/power-local-llm/hovor-review): 기기 내 모델을 선택할 수 있는 받아쓰기 앱.",
          "[로컬 LLM 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 음성 도구 카테고리 비교."
        ]
      }
    }
  },
}
