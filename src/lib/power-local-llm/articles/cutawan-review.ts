// Cutawan Review: Desktop Clip Maker With Your Own AI Connection
// Slug: cutawan-review
// Companion to: autoclip-review, short-video-factory-review, funclip-review
// Sources (all read 2026-12-25, no hands-on testing): cutawan.xyz, the JeremySNR/cutawan README (FAQ and setup notes), release v0.16.1 (2026-12-09, asset list).
// Free everywhere, no prices: non-EN blocks carry no currency figures (the README's per-hour API estimate is deliberately not quoted). No HQ country and no privacy policy page found; none stated.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://cutawan.xyz",
    "nugget": {
      "angle": "AI clip finding runs through the AI connection you choose",
      "fact": "The README says the first-run wizard offers ChatGPT sign-in, an OpenAI-compatible API key, OpenRouter or local captions only with no AI connection, and that analysis sends transcripts and sampled frames to the chosen connection.",
      "sourceUrl": "https://github.com/JeremySNR/cutawan",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Cutawan Review: Desktop Clip Maker With Your Own AI Connection",
    "seoTitle": "Cutawan: Clip Maker That Needs Your Own AI Connection",
    "intro": "Cutawan is a free desktop app for Windows, macOS and Linux that turns long videos into captioned vertical clips, published as open source under the MIT license. This review reflects its website, README and the v0.16.1 release of 9 December 2026, checked on 25 December 2026. PromptQuorum has not installed or tested it.",
    "metaDescription": "Cutawan cuts long videos into captioned clips on your desktop. AI clip finding needs a ChatGPT sign-in, API key or OpenRouter. See the limits.",
    "twitterDescription": "Cutawan cuts long videos into captioned clips on your desktop. AI clip finding needs a ChatGPT sign-in, API key or OpenRouter. See the limits.",
    "audience": "Creators who want to cut podcasts, streams and interviews into short clips on their own computer and need to know what runs locally, what is sent to an AI provider and which builds are unsigned.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Cutawan review",
    "targetKeywords": [
      "cutawan review",
      "open source opus clip alternative",
      "free video clip maker desktop",
      "cutawan download",
      "ai clip finder ollama lm studio",
      "caption whole video offline"
    ],
    "leadAnswerBlock": "**Cutawan (version 0.16.1, released 9 December 2026) is a free, MIT-licensed desktop app for Windows, macOS (Apple Silicon) and Linux that, according to its README, finds short clips in long videos and burns in captions.** **Clip finding uses the AI connection you choose, such as a ChatGPT sign-in, an OpenAI-compatible endpoint or OpenRouter; only whole-video captions need no AI connection.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Cutawan work without sending anything to an AI provider?",
        "answer": "Partly. According to the README, \"Local captions only\" needs no AI connection, and speech can run on a local Whisper server. Finding clips sends transcripts and sampled frames to the connection you set up, but the README says the full video is not uploaded.",
        "bullets": [
          "Runs on Windows (installer), macOS (Apple Silicon only) and Linux (AppImage).",
          "Free and MIT-licensed; no watermark or per-minute credits, per the README.",
          "The OpenAI base URL can point to Azure OpenAI, Groq, LM Studio, Ollama or any endpoint with /v1/chat/completions, per the README FAQ.",
          "Per the README, the Mac build is not signed or notarized, and Intel Macs have no published installer."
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
        "label": "Before You Install Cutawan",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Cutawan?",
        "anchor": "what-is-cutawan"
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
            "text": "Cutawan is a free, open-source desktop app that cuts long videos into captioned vertical clips, using an AI connection you choose."
          },
          {
            "type": "plain-terms",
            "text": "You import a video or paste a link, pick \"find clips\" or \"caption the whole video\", adjust the result and export an MP4; what leaves your computer depends on the connection you choose."
          }
        ],
        "items": [
          "Maintenance: version 0.16.1 was released on 9 December 2026, within three months of this review, so no stale-project warning applies.",
          "License: MIT; the README states no watermark and no per-minute credits.",
          "AI connection: ChatGPT sign-in (beta, via Codex), an OpenAI-compatible API key, OpenRouter, or local captions only.",
          "Signing: per the README, the Mac build is not signed with an Apple Developer ID or notarized, so macOS may need \"Open Anyway\".",
          "Basis: website, README and release page, read on 25 December 2026, with no hands-on testing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked Cutawan. Clip quality, speed and privacy statements below are the maker's."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Cutawan",
        "content": "**Cutawan is not an offline-only tool: finding clips needs an AI connection you set up, and the transcript and sampled frames go to that provider.**",
        "items": [
          "What the page does not lead with: per the [README](https://github.com/JeremySNR/cutawan), analysis sends transcripts and sampled frames to your chosen connection; a local endpoint such as LM Studio or Ollama can be used through the OpenAI base URL setting.",
          "Known limit: per the [README](https://github.com/JeremySNR/cutawan), the Mac download supports Apple Silicon only and is not signed or notarized; Intel Macs have no published installer.",
          "Be careful: the ChatGPT sign-in route is described as a beta integration that needs the Codex CLI signed in and Python 3.10 or newer; dubbing sends text to OpenAI or OpenRouter speech services, per the README.",
          "Alternatives: [AutoClip](/power-local-llm/autoclip-review), [Short Video Factory](/power-local-llm/short-video-factory-review) or [FunClip](/power-local-llm/funclip-review).",
          "What this page adds: the local and sent-out parts separated, the platform builds and the unsigned-build facts in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Cutawan."
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "What Is Cutawan?",
        "content": [
          "**Cutawan is a desktop video app that finds short moments in long videos and exports them as captioned vertical clips.** The website and README describe it as a free alternative to subscription clip services; the code lives at [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan).",
          "You import local files or paste a link, then either let the AI suggest clips or caption the whole video as one vertical edit. The README also lists auto zoom, speaker-aware framing, 17 caption styles, caption translation, AI voice dubbing and timeline export for Premiere Pro, DaVinci Resolve and Final Cut Pro."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Cutawan is a free download from the project's GitHub release page, linked from the website, with a Windows installer, a macOS DMG and a Linux AppImage.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Windows",
            "Download": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "System": "macOS (Apple Silicon)",
            "Download": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "System": "Linux (AppImage)",
            "Download": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "System": "Website",
            "Download": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "System": "Source code",
            "Download": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "Version reviewed: 0.16.1, published on 9 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The release notes mention OpenAI voice dubbing through the Realtime API and smaller builds."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Cutawan needs a supported operating system and, for AI clip finding, an account or API key with a provider; the sources give no RAM or disk figures.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What the sources say": "Installer .exe; version not stated"
          },
          {
            "Item": "macOS",
            "What the sources say": "Apple Silicon (M1 or newer) only; not notarized"
          },
          {
            "Item": "Linux",
            "What the sources say": "AppImage; distribution not stated"
          },
          {
            "Item": "AI connection",
            "What the sources say": "ChatGPT sign-in, API key or OpenRouter"
          },
          {
            "Item": "Codex route",
            "What the sources say": "Codex CLI signed in and Python 3.10+"
          },
          {
            "Item": "GPU",
            "What the sources say": "Not required; NVENC optional"
          }
        ],
        "note": "The sources read do not state RAM, disk or CPU needs for long videos."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README or website; none has been tested.**"
        ],
        "items": [
          "**Two modes.** \"Find viral clips\" suggests moments with scores; \"Caption whole video\" returns one vertical, captioned edit.",
          "**Local speech and speaker detection.** The README says speech can run on a local Whisper server and speaker detection runs on the device through ONNX Runtime.",
          "**Editing tools.** Auto zoom, filler-word and pause removal, 17 caption styles, logo overlay and a trim editor with live preview.",
          "**Translation and dubbing.** Captions can be translated and dubbed with AI voices; the README says dubbing sends text to OpenAI or OpenRouter.",
          "**Export.** MP4 files with burned-in captions, or a timeline for Premiere Pro, DaVinci Resolve and Final Cut Pro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [README](https://github.com/JeremySNR/cutawan) says your footage stays on your machine and that analysis sends transcripts and sampled frames, not the full video, to the AI connection you choose.** Speech transcription can run locally; the ChatGPT route uses local faster-whisper, per the README.",
          "With ChatGPT sign-in, an OpenAI-compatible key or OpenRouter, the transcript and frames go to that provider under its own terms. With a local endpoint such as LM Studio or Ollama, the README says they can stay on your computer. Dubbing sends text to a cloud speech service. The README says the app checks for updates, and this review found no privacy policy page on the website."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. PromptQuorum has not inspected the app's network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Podcasters, streamers and interviewers** who want short clips cut on their own computer without a subscription.",
          "**Privacy-minded creators** willing to point the app at a local endpoint and a local Whisper server and to verify what is sent.",
          "**People who accept an unsigned Mac build** on Apple Silicon and are comfortable approving it in System Settings."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Clip quality.** The README makes claims about hooks and scoring; PromptQuorum ran no clips and found no benchmark.",
          "**Local-only operation.** Whether a fully local setup with Ollama or LM Studio gives usable clip suggestions was not tested.",
          "**Hardware needs.** The sources give no RAM or disk requirement for long videos.",
          "**Network behaviour.** PromptQuorum did not inspect traffic or test the app offline.",
          "**Privacy policy.** No privacy policy page was found on the website."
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
            "App": "[AutoClip](/power-local-llm/autoclip-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop app that cuts long videos into captioned short clips with local or cloud models"
          },
          {
            "App": "[Short Video Factory](/power-local-llm/short-video-factory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Turns a prompt and your clips into short videos with script, voice-over and subtitles"
          },
          {
            "App": "[FunClip](/power-local-llm/funclip-review)",
            "Platforms": "Web UI, self-hosted",
            "Price / license": "Free / MIT",
            "Key difference": "Clips video and audio with FunASR transcription and an LLM"
          }
        ],
        "note": "Check current platforms and licenses on each app's own page; none was tested against Cutawan."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Cutawan work with a local model?",
            "a": "The README FAQ says the OpenAI base URL setting can point to LM Studio, Ollama or any endpoint with /v1/chat/completions, and that speech can use a local Whisper server. PromptQuorum did not test a local setup."
          },
          {
            "q": "Is the whole video uploaded?",
            "a": "The README says the full video is not uploaded; analysis sends transcripts and sampled frames to your chosen connection. Dubbing sends text to a speech service."
          },
          {
            "q": "Why does macOS warn me?",
            "a": "Per the README, the Mac build is not signed with an Apple Developer ID or notarized, so you may need System Settings, Privacy and Security, Open Anyway after the first launch attempt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cutawan is a free, open-source way to cut long videos into captioned vertical clips on your own computer, with local speech options and a choice of AI providers. Against that, finding clips needs an AI connection that receives transcripts and sampled frames, the Mac build is unsigned and Apple Silicon only, no privacy policy page was found, and none of its quality or local-setup claims was tested here. It suits creators who accept an unsigned build and will check what their chosen connection receives; anyone who needs a fully offline workflow should test a local endpoint first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Website](https://cutawan.xyz) - product description and download links, checked 25 December 2026.",
          "[README and repository](https://github.com/JeremySNR/cutawan) - setup, connection options, FAQ, license and signing notes, checked 25 December 2026.",
          "[Release v0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - release date, notes and file list, checked 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AutoClip Review](/power-local-llm/autoclip-review) - a desktop app that cuts long videos into captioned clips.",
          "[Short Video Factory Review](/power-local-llm/short-video-factory-review) - short videos from a prompt and your clips.",
          "[FunClip Review](/power-local-llm/funclip-review) - video and audio clipping with FunASR and an LLM.",
          "[OpenChatCut Review](/power-local-llm/openchatcut-review) - an AI video editor with a multitrack timeline.",
          "[Local LLM Software Directory](/directory) - the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cutawan Review: Desktop Clip Maker With Your Own AI Connection",
      "description": "Cutawan cuts long videos into captioned clips on your desktop. AI clip finding needs a ChatGPT sign-in, API key or OpenRouter. See the limits.",
      "url": "https://www.promptquorum.com/power-local-llm/cutawan-review",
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
        "audienceType": "Creators who cut long videos into short vertical clips on their own computer"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Cutawan"
        },
        {
          "@type": "Thing",
          "name": "Clip maker"
        },
        {
          "@type": "Thing",
          "name": "Video captions"
        },
        {
          "@type": "Thing",
          "name": "Short-form video"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cutawan-review"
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
          "name": "Cutawan Review: Desktop Clip Maker With Your Own AI Connection",
          "item": "https://www.promptquorum.com/power-local-llm/cutawan-review"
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
    "theme": "Image & Video Generation",
    "title": "Cutawan Review: Desktop-Clipmaker mit eigener KI-Anbindung",
    "seoTitle": "Cutawan: Clipmaker, der eine eigene KI-Anbindung braucht",
    "intro": "Cutawan ist eine kostenlose Desktop-App für Windows, macOS und Linux, die lange Videos in vertikale Clips mit Untertiteln zerlegt, veröffentlicht als Open Source unter MIT-Lizenz. Diese Review gibt Website, README und das Release v0.16.1 vom 9. Dezember 2026 wieder, Stand 25. Dezember 2026. PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Cutawan schneidet lange Videos am Desktop zu Clips mit Untertiteln. Die KI-Clipsuche braucht ChatGPT-Anmeldung, API-Schlüssel oder OpenRouter.",
    "twitterDescription": "Cutawan schneidet lange Videos am Desktop zu Clips mit Untertiteln. Die KI-Clipsuche braucht ChatGPT-Anmeldung, API-Schlüssel oder OpenRouter.",
    "audience": "Kreative, die Podcasts, Streams und Interviews am eigenen Rechner zu kurzen Clips schneiden möchten und wissen wollen, was lokal läuft, was an einen KI-Anbieter geht und welche Builds unsigniert sind.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Cutawan Review",
    "targetKeywords": [
      "cutawan review",
      "open source opus clip alternative",
      "kostenloser clip maker desktop",
      "cutawan download",
      "ki clip finder ollama lm studio",
      "ganzes video untertiteln offline"
    ],
    "leadAnswerBlock": "**Cutawan (Version 0.16.1, veröffentlicht am 9. Dezember 2026) ist eine kostenlose Desktop-App unter MIT-Lizenz für Windows, macOS (Apple Silicon) und Linux, die laut README kurze Clips in langen Videos findet und Untertitel einbrennt.** **Die Clipsuche nutzt die KI-Anbindung Ihrer Wahl, etwa ChatGPT-Anmeldung, einen OpenAI-kompatiblen Endpunkt oder OpenRouter; nur Untertitel für ganze Videos brauchen keine KI-Anbindung.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Cutawan, ohne etwas an einen KI-Anbieter zu senden?",
        "answer": "Teilweise. Laut README braucht „Local captions only“ keine KI-Anbindung, und die Spracherkennung kann auf einem lokalen Whisper-Server laufen. Die Clipsuche sendet Transkripte und Stichproben-Bilder an die eingerichtete Anbindung, das gesamte Video wird laut README nicht hochgeladen.",
        "bullets": [
          "Läuft unter Windows (Installer), macOS (nur Apple Silicon) und Linux (AppImage).",
          "Kostenlos und unter MIT-Lizenz; laut README ohne Wasserzeichen und ohne Minuten-Guthaben.",
          "Die OpenAI-Basis-URL kann laut README-FAQ auf Azure OpenAI, Groq, LM Studio, Ollama oder jeden Endpunkt mit /v1/chat/completions zeigen.",
          "Laut README ist der Mac-Build weder signiert noch notarisiert, und für Intel-Macs gibt es keinen Installer."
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
        "label": "Bevor Sie Cutawan installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Cutawan?",
        "anchor": "what-is-cutawan"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Das brauchen Sie",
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
            "text": "Cutawan ist eine kostenlose Open-Source-Desktop-App, die lange Videos mit einer KI-Anbindung Ihrer Wahl in vertikale Clips mit Untertiteln schneidet."
          },
          {
            "type": "plain-terms",
            "text": "Sie importieren ein Video oder fügen einen Link ein, wählen „Clips finden“ oder „Ganzes Video untertiteln“, passen das Ergebnis an und exportieren ein MP4; was Ihren Rechner verlässt, hängt von der gewählten Anbindung ab."
          }
        ],
        "items": [
          "Pflege: Version 0.16.1 erschien am 9. Dezember 2026, innerhalb von drei Monaten vor dieser Review, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Lizenz: MIT; laut README ohne Wasserzeichen und ohne Minuten-Guthaben.",
          "KI-Anbindung: ChatGPT-Anmeldung (Beta, über Codex), OpenAI-kompatibler API-Schlüssel, OpenRouter oder nur lokale Untertitel.",
          "Signatur: Laut README ist der Mac-Build nicht mit einer Apple-Developer-ID signiert oder notarisiert, macOS verlangt eventuell „Dennoch öffnen“.",
          "Grundlage: Website, README und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Cutawan weder installiert noch ausgeführt oder gemessen. Aussagen zu Clipqualität, Tempo und Datenschutz unten stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Cutawan installieren",
        "content": "**Cutawan ist kein reines Offline-Werkzeug: Die Clipsuche braucht eine KI-Anbindung, die Sie einrichten, und Transkript sowie Stichproben-Bilder gehen an diesen Anbieter.**",
        "items": [
          "Was die Seite nicht voranstellt: Laut [README](https://github.com/JeremySNR/cutawan) sendet die Analyse Transkripte und Stichproben-Bilder an Ihre gewählte Anbindung; ein lokaler Endpunkt wie LM Studio oder Ollama lässt sich über die OpenAI-Basis-URL einrichten.",
          "Bekannte Grenze: Laut [README](https://github.com/JeremySNR/cutawan) unterstützt der Mac-Download nur Apple Silicon und ist weder signiert noch notarisiert; für Intel-Macs gibt es keinen Installer.",
          "Vorsicht: Der ChatGPT-Weg gilt als Beta-Integration und braucht die angemeldete Codex-CLI und Python 3.10 oder neuer; die Vertonung sendet laut README Text an Sprachdienste von OpenAI oder OpenRouter.",
          "Alternativen: [AutoClip](/de/power-local-llm/autoclip-review), [Short Video Factory](/de/power-local-llm/short-video-factory-review) oder [FunClip](/de/power-local-llm/funclip-review).",
          "Was diese Seite ergänzt: die lokalen und die versendeten Teile getrennt, die Builds je Plattform und die Fakten zu unsignierten Builds an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Cutawan nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "Was ist Cutawan?",
        "content": [
          "**Cutawan ist eine Desktop-Videoapp, die kurze Momente in langen Videos findet und als vertikale Clips mit Untertiteln exportiert.** Website und README beschreiben sie als kostenlose Alternative zu Abo-Diensten für Clips; der Code liegt bei [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan).",
          "Sie importieren lokale Dateien oder fügen einen Link ein und lassen entweder die KI Clips vorschlagen oder untertiteln das ganze Video als einen vertikalen Schnitt. Das README nennt außerdem Auto-Zoom, sprecherbezogenes Framing, 17 Untertitelstile, Untertitelübersetzung, KI-Vertonung und Timeline-Export für Premiere Pro, DaVinci Resolve und Final Cut Pro."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Cutawan ist ein kostenloser Download von der GitHub-Release-Seite des Projekts, verlinkt von der Website, mit Windows-Installer, macOS-DMG und Linux-AppImage.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Windows",
            "Download": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "System": "macOS (Apple Silicon)",
            "Download": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "System": "Linux (AppImage)",
            "Download": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "System": "Website",
            "Download": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "System": "Quellcode",
            "Download": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "Geprüfte Version: 0.16.1, laut GitHub-Release-Seite am 9. Dezember 2026 veröffentlicht; das ist zum Prüfzeitpunkt das jüngste Upstream-Update. Die Release-Hinweise nennen OpenAI-Vertonung über die Realtime-API und kleinere Builds."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**Cutawan braucht ein unterstütztes Betriebssystem und für die KI-Clipsuche ein Konto oder einen API-Schlüssel bei einem Anbieter; RAM- oder Platzbedarf nennen die Quellen nicht.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Was die Quellen sagen": "Installer .exe; Version nicht genannt"
          },
          {
            "Punkt": "macOS",
            "Was die Quellen sagen": "Nur Apple Silicon (M1 oder neuer); nicht notarisiert"
          },
          {
            "Punkt": "Linux",
            "Was die Quellen sagen": "AppImage; Distribution nicht genannt"
          },
          {
            "Punkt": "KI-Anbindung",
            "Was die Quellen sagen": "ChatGPT-Anmeldung, API-Schlüssel oder OpenRouter"
          },
          {
            "Punkt": "Codex-Weg",
            "Was die Quellen sagen": "Angemeldete Codex-CLI und Python 3.10+"
          },
          {
            "Punkt": "GPU",
            "Was die Quellen sagen": "Nicht nötig; NVENC optional"
          }
        ],
        "note": "Die gelesenen Quellen nennen keinen RAM-, Platten- oder CPU-Bedarf für lange Videos."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt aus dem README oder von der Website; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Zwei Modi.** „Find viral clips“ schlägt Momente mit Bewertung vor; „Caption whole video“ liefert einen vertikalen Schnitt mit Untertiteln.",
          "**Lokale Spracherkennung und Sprechererkennung.** Laut README kann die Sprache auf einem lokalen Whisper-Server laufen, die Sprechererkennung läuft über ONNX Runtime auf dem Gerät.",
          "**Schnittwerkzeuge.** Auto-Zoom, Entfernen von Füllwörtern und Pausen, 17 Untertitelstile, Logo-Overlay und ein Trim-Editor mit Live-Vorschau.",
          "**Übersetzung und Vertonung.** Untertitel lassen sich übersetzen und mit KI-Stimmen vertonen; laut README sendet die Vertonung Text an OpenAI oder OpenRouter.",
          "**Export.** MP4-Dateien mit eingebrannten Untertiteln oder eine Timeline für Premiere Pro, DaVinci Resolve und Final Cut Pro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [README](https://github.com/JeremySNR/cutawan) bleibt Ihr Material auf Ihrem Rechner, und die Analyse sendet Transkripte und Stichproben-Bilder, nicht das ganze Video, an die gewählte KI-Anbindung.** Die Spracherkennung kann lokal laufen; der ChatGPT-Weg nutzt laut README lokales faster-whisper.",
          "Bei ChatGPT-Anmeldung, OpenAI-kompatiblem Schlüssel oder OpenRouter gehen Transkript und Bilder nach den eigenen Bedingungen an diesen Anbieter. Bei einem lokalen Endpunkt wie LM Studio oder Ollama können sie laut README auf Ihrem Rechner bleiben. Die Vertonung sendet Text an einen Cloud-Sprachdienst. Laut README prüft die App auf Updates, und diese Review hat auf der Website keine Datenschutzseite gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Podcaster, Streamer und Interviewer**, die ohne Abo kurze Clips am eigenen Rechner schneiden möchten.",
          "**Datenschutzbewusste Kreative**, die die App auf einen lokalen Endpunkt und einen lokalen Whisper-Server richten und prüfen, was gesendet wird.",
          "**Menschen, die einen unsignierten Mac-Build akzeptieren** (Apple Silicon) und ihn in den Systemeinstellungen freigeben können."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Clipqualität.** Das README macht Aussagen zu Hooks und Bewertung; PromptQuorum hat keine Clips erzeugt und keinen Benchmark gefunden.",
          "**Rein lokaler Betrieb.** Ob ein komplett lokales Setup mit Ollama oder LM Studio brauchbare Clipvorschläge liefert, wurde nicht getestet.",
          "**Hardwarebedarf.** Die Quellen nennen keinen RAM- oder Platzbedarf für lange Videos.",
          "**Netzwerkverhalten.** PromptQuorum hat weder den Datenverkehr untersucht noch die App offline getestet.",
          "**Datenschutzerklärung.** Auf der Website wurde keine Datenschutzseite gefunden."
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
            "App": "[AutoClip](/de/power-local-llm/autoclip-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Desktop-App, die lange Videos mit lokalen oder Cloud-Modellen in Clips mit Untertiteln schneidet"
          },
          {
            "App": "[Short Video Factory](/de/power-local-llm/short-video-factory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Macht aus einem Prompt und Ihren Clips Kurzvideos mit Skript, Sprecher und Untertiteln"
          },
          {
            "App": "[FunClip](/de/power-local-llm/funclip-review)",
            "Plattformen": "Web-Oberfläche, selbst gehostet",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Schneidet Video und Audio mit FunASR-Transkription und einem LLM"
          }
        ],
        "note": "Aktuelle Plattformen und Lizenzen finden Sie auf der Seite der jeweiligen App; keine davon wurde gegen Cutawan getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert Cutawan mit einem lokalen Modell?",
            "a": "Laut README-FAQ kann die OpenAI-Basis-URL auf LM Studio, Ollama oder jeden Endpunkt mit /v1/chat/completions zeigen, und die Spracherkennung kann einen lokalen Whisper-Server nutzen. PromptQuorum hat kein lokales Setup getestet."
          },
          {
            "q": "Wird das ganze Video hochgeladen?",
            "a": "Laut README wird das gesamte Video nicht hochgeladen; die Analyse sendet Transkripte und Stichproben-Bilder an Ihre gewählte Anbindung. Die Vertonung sendet Text an einen Sprachdienst."
          },
          {
            "q": "Warum warnt macOS?",
            "a": "Laut README ist der Mac-Build nicht mit einer Apple-Developer-ID signiert oder notarisiert; nach dem ersten Startversuch müssen Sie eventuell unter Systemeinstellungen, Datenschutz & Sicherheit „Dennoch öffnen“ wählen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Cutawan ist eine kostenlose Open-Source-Möglichkeit, lange Videos am eigenen Rechner in vertikale Clips mit Untertiteln zu schneiden, mit lokalen Sprachoptionen und frei wählbaren KI-Anbietern. Dagegen braucht die Clipsuche eine KI-Anbindung, die Transkripte und Stichproben-Bilder erhält, der Mac-Build ist unsigniert und nur für Apple Silicon, es wurde keine Datenschutzseite gefunden, und keine Aussage zu Qualität oder lokalem Betrieb wurde hier getestet. Es eignet sich für Kreative, die einen unsignierten Build akzeptieren und prüfen, was ihre gewählte Anbindung erhält; wer einen vollständig offline nutzbaren Ablauf braucht, sollte zuerst einen lokalen Endpunkt testen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website](https://cutawan.xyz) - Produktbeschreibung und Download-Links, geprüft am 25. Dezember 2026.",
          "[README und Repository](https://github.com/JeremySNR/cutawan) - Einrichtung, Anbindungen, FAQ, Lizenz und Hinweise zur Signatur, geprüft am 25. Dezember 2026.",
          "[Release v0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - Veröffentlichungsdatum, Hinweise und Dateiliste, geprüft am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[AutoClip-Review](/de/power-local-llm/autoclip-review) - eine Desktop-App, die lange Videos in Clips mit Untertiteln schneidet.",
          "[Short-Video-Factory-Review](/de/power-local-llm/short-video-factory-review) - Kurzvideos aus Prompt und eigenen Clips.",
          "[FunClip-Review](/de/power-local-llm/funclip-review) - Video- und Audioschnitt mit FunASR und LLM.",
          "[OpenChatCut-Review](/de/power-local-llm/openchatcut-review) - ein KI-Videoeditor mit Multitrack-Timeline.",
          "[Lokales KI-Software-Verzeichnis](/de/directory) - der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Image & Video Generation",
    "title": "Análisis de Cutawan: creador de clips de escritorio con tu IA",
    "seoTitle": "Cutawan: creador de clips que exige tu propia conexión IA",
    "intro": "Cutawan es una app de escritorio gratuita para Windows, macOS y Linux que convierte vídeos largos en clips verticales con subtítulos, publicada como código abierto con licencia MIT. Este análisis recoge su sitio web, el README y la versión v0.16.1 del 9 de diciembre de 2026, consultados el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Cutawan corta vídeos largos en clips con subtítulos en tu escritorio. Buscar clips con IA exige ChatGPT, clave de API u OpenRouter. Límites.",
    "twitterDescription": "Cutawan corta vídeos largos en clips con subtítulos en tu escritorio. Buscar clips con IA exige ChatGPT, clave de API u OpenRouter. Límites.",
    "audience": "Creadores que quieren cortar pódcast, directos y entrevistas en clips cortos en su propio equipo y necesitan saber qué se ejecuta en local, qué se envía a un proveedor de IA y qué versiones no están firmadas.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Cutawan",
    "targetKeywords": [
      "análisis cutawan",
      "alternativa open source a opus clip",
      "creador de clips gratis escritorio",
      "descargar cutawan",
      "buscador de clips ia ollama lm studio",
      "subtitular vídeo completo sin conexión"
    ],
    "leadAnswerBlock": "**Cutawan (versión 0.16.1, publicada el 9 de diciembre de 2026) es una app de escritorio gratuita con licencia MIT para Windows, macOS (Apple Silicon) y Linux que, según su README, encuentra clips cortos en vídeos largos y les incrusta subtítulos.** **La búsqueda de clips usa la conexión de IA que elijas, como el inicio de sesión con ChatGPT, un endpoint compatible con OpenAI u OpenRouter; solo los subtítulos de vídeo completo no necesitan conexión de IA.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cutawan funciona sin enviar nada a un proveedor de IA?",
        "answer": "En parte. Según el README, «Local captions only» no necesita conexión de IA y la voz puede ejecutarse en un servidor Whisper local. Buscar clips envía transcripciones y fotogramas de muestra a la conexión que configures, pero el README dice que no se sube el vídeo completo.",
        "bullets": [
          "Funciona en Windows (instalador), macOS (solo Apple Silicon) y Linux (AppImage).",
          "Gratuita y con licencia MIT; sin marca de agua ni créditos por minuto, según el README.",
          "La URL base de OpenAI puede apuntar a Azure OpenAI, Groq, LM Studio, Ollama o cualquier endpoint con /v1/chat/completions, según las FAQ del README.",
          "Según el README, la versión de Mac no está firmada ni notarizada y los Mac con Intel no tienen instalador."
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
        "label": "Antes de instalar Cutawan",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Cutawan?",
        "anchor": "what-is-cutawan"
      },
      {
        "label": "Dónde conseguirla",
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
            "text": "Cutawan es una app de escritorio gratuita y de código abierto que corta vídeos largos en clips verticales con subtítulos usando la conexión de IA que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Importas un vídeo o pegas un enlace, eliges «buscar clips» o «subtitular el vídeo completo», ajustas el resultado y exportas un MP4; lo que sale de tu equipo depende de la conexión elegida."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.16.1 salió el 9 de diciembre de 2026, dentro de los tres meses previos a este análisis, así que no aplica el aviso de proyecto obsoleto.",
          "Licencia: MIT; el README indica que no hay marca de agua ni créditos por minuto.",
          "Conexión de IA: inicio con ChatGPT (beta, vía Codex), clave de API compatible con OpenAI, OpenRouter o solo subtítulos locales.",
          "Firma: según el README, la versión de Mac no está firmada con un Apple Developer ID ni notarizada, así que macOS puede pedir «Abrir igualmente».",
          "Base: sitio web, README y página de la versión, leídos el 25 de diciembre de 2026, sin pruebas propias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido Cutawan. Lo que se dice abajo sobre calidad de los clips, velocidad y privacidad son afirmaciones del fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Cutawan",
        "content": "**Cutawan no es una herramienta solo sin conexión: buscar clips necesita una conexión de IA que configuras tú, y la transcripción y los fotogramas de muestra van a ese proveedor.**",
        "items": [
          "Lo que la página no pone primero: según el [README](https://github.com/JeremySNR/cutawan), el análisis envía transcripciones y fotogramas de muestra a la conexión elegida; un endpoint local como LM Studio u Ollama puede usarse con el ajuste de URL base de OpenAI.",
          "Límite conocido: según el [README](https://github.com/JeremySNR/cutawan), la descarga de Mac solo admite Apple Silicon y no está firmada ni notarizada; los Mac con Intel no tienen instalador.",
          "Ojo: la vía de inicio con ChatGPT se describe como integración beta que requiere la CLI de Codex con sesión iniciada y Python 3.10 o posterior; el doblaje envía texto a servicios de voz de OpenAI u OpenRouter, según el README.",
          "Alternativas: [AutoClip](/es/power-local-llm/autoclip-review), [Short Video Factory](/es/power-local-llm/short-video-factory-review) o [FunClip](/es/power-local-llm/funclip-review).",
          "Lo que añade esta página: las partes locales y las enviadas fuera por separado, las versiones por plataforma y los datos de las versiones sin firmar en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Cutawan."
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "¿Qué es Cutawan?",
        "content": [
          "**Cutawan es una app de vídeo de escritorio que encuentra momentos cortos en vídeos largos y los exporta como clips verticales con subtítulos.** El sitio web y el README la describen como alternativa gratuita a los servicios de clips por suscripción; el código está en [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan).",
          "Importas archivos locales o pegas un enlace y dejas que la IA sugiera clips o subtitulas el vídeo completo como un único montaje vertical. El README añade zoom automático, encuadre según quién habla, 17 estilos de subtítulos, traducción de subtítulos, doblaje con voces de IA y exportación de línea de tiempo para Premiere Pro, DaVinci Resolve y Final Cut Pro."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**Cutawan es una descarga gratuita desde la página de versiones de GitHub del proyecto, enlazada desde el sitio web, con instalador de Windows, DMG de macOS y AppImage de Linux.**"
        ],
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "Windows",
            "Descarga": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "Sistema": "macOS (Apple Silicon)",
            "Descarga": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "Sistema": "Linux (AppImage)",
            "Descarga": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "Sistema": "Sitio web",
            "Descarga": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "Sistema": "Código fuente",
            "Descarga": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "Versión analizada: 0.16.1, publicada el 9 de diciembre de 2026 según la página de versiones de GitHub, la última actualización del proyecto en el momento de la comprobación. Las notas de la versión mencionan el doblaje de OpenAI con la API Realtime y compilaciones más pequeñas."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Cutawan necesita un sistema operativo compatible y, para buscar clips con IA, una cuenta o clave de API con un proveedor; las fuentes no dan cifras de RAM ni de disco.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Qué dicen las fuentes": "Instalador .exe; versión sin indicar"
          },
          {
            "Elemento": "macOS",
            "Qué dicen las fuentes": "Solo Apple Silicon (M1 o posterior); sin notarizar"
          },
          {
            "Elemento": "Linux",
            "Qué dicen las fuentes": "AppImage; distribución sin indicar"
          },
          {
            "Elemento": "Conexión de IA",
            "Qué dicen las fuentes": "Inicio con ChatGPT, clave de API u OpenRouter"
          },
          {
            "Elemento": "Vía Codex",
            "Qué dicen las fuentes": "CLI de Codex con sesión y Python 3.10+"
          },
          {
            "Elemento": "GPU",
            "Qué dicen las fuentes": "No obligatoria; NVENC opcional"
          }
        ],
        "note": "Las fuentes leídas no indican necesidades de RAM, disco o CPU para vídeos largos."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo que sigue procede del README o del sitio web; nada se ha probado.**"
        ],
        "items": [
          "**Dos modos.** «Find viral clips» sugiere momentos con puntuación; «Caption whole video» devuelve un montaje vertical con subtítulos.",
          "**Voz y detección de hablantes en local.** Según el README, la voz puede ejecutarse en un servidor Whisper local y la detección de hablantes corre en el dispositivo con ONNX Runtime.",
          "**Herramientas de edición.** Zoom automático, eliminación de muletillas y pausas, 17 estilos de subtítulos, logotipo superpuesto y editor de recorte con vista previa.",
          "**Traducción y doblaje.** Los subtítulos pueden traducirse y doblarse con voces de IA; según el README, el doblaje envía texto a OpenAI u OpenRouter.",
          "**Exportación.** Archivos MP4 con subtítulos incrustados o una línea de tiempo para Premiere Pro, DaVinci Resolve y Final Cut Pro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el [README](https://github.com/JeremySNR/cutawan), tu material se queda en tu equipo y el análisis envía transcripciones y fotogramas de muestra, no el vídeo completo, a la conexión de IA que elijas.** La transcripción de voz puede ejecutarse en local; la vía de ChatGPT usa faster-whisper local, según el README.",
          "Con inicio de sesión de ChatGPT, una clave compatible con OpenAI u OpenRouter, la transcripción y los fotogramas van a ese proveedor con sus propias condiciones. Con un endpoint local como LM Studio u Ollama, el README indica que pueden quedarse en tu equipo. El doblaje envía texto a un servicio de voz en la nube. El README dice que la app busca actualizaciones, y este análisis no encontró ninguna página de política de privacidad en el sitio web."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del fabricante, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Pódcasters, streamers y entrevistadores** que quieren cortar clips cortos en su propio equipo sin suscripción.",
          "**Creadores atentos a la privacidad** dispuestos a apuntar la app a un endpoint local y a un servidor Whisper local y a comprobar qué se envía.",
          "**Quienes aceptan una versión de Mac sin firmar** en Apple Silicon y saben autorizarla en Ajustes del Sistema."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de los clips.** El README hace afirmaciones sobre ganchos y puntuación; PromptQuorum no generó clips ni encontró ninguna prueba comparativa.",
          "**Uso totalmente local.** No se probó si una configuración local con Ollama o LM Studio da sugerencias de clips útiles.",
          "**Requisitos de hardware.** Las fuentes no dan RAM ni disco para vídeos largos.",
          "**Comportamiento de red.** PromptQuorum no inspeccionó el tráfico ni probó la app sin conexión.",
          "**Política de privacidad.** No se encontró ninguna página de política de privacidad en el sitio web."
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
            "App": "[AutoClip](/es/power-local-llm/autoclip-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratuita / MIT",
            "Diferencia clave": "App de escritorio que corta vídeos largos en clips con subtítulos con modelos locales o en la nube"
          },
          {
            "App": "[Short Video Factory](/es/power-local-llm/short-video-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratuita / AGPL-3.0",
            "Diferencia clave": "Convierte un prompt y tus clips en vídeos cortos con guion, voz y subtítulos"
          },
          {
            "App": "[FunClip](/es/power-local-llm/funclip-review)",
            "Plataformas": "Interfaz web, autoalojada",
            "Precio / licencia": "Gratuita / MIT",
            "Diferencia clave": "Corta vídeo y audio con transcripción FunASR y un LLM"
          }
        ],
        "note": "Consulta las plataformas y licencias actuales en la página de cada app; ninguna se probó frente a Cutawan."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cutawan funciona con un modelo local?",
            "a": "Las FAQ del README dicen que el ajuste de URL base de OpenAI puede apuntar a LM Studio, Ollama o cualquier endpoint con /v1/chat/completions, y que la voz puede usar un servidor Whisper local. PromptQuorum no probó una configuración local."
          },
          {
            "q": "¿Se sube el vídeo completo?",
            "a": "El README dice que no se sube el vídeo completo; el análisis envía transcripciones y fotogramas de muestra a la conexión elegida. El doblaje envía texto a un servicio de voz."
          },
          {
            "q": "¿Por qué avisa macOS?",
            "a": "Según el README, la versión de Mac no está firmada con un Apple Developer ID ni notarizada, así que tras el primer intento de abrirla quizá debas usar Ajustes del Sistema, Privacidad y seguridad, Abrir igualmente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Cutawan es una forma gratuita y de código abierto de cortar vídeos largos en clips verticales con subtítulos en tu propio equipo, con opciones de voz locales y proveedores de IA a elegir. En contra, buscar clips exige una conexión de IA que recibe transcripciones y fotogramas de muestra, la versión de Mac no está firmada y solo sirve para Apple Silicon, no se encontró página de política de privacidad y ninguna afirmación de calidad o de uso local se probó aquí. Encaja con creadores que aceptan una versión sin firmar y comprueban qué recibe la conexión elegida; quien necesite un flujo totalmente sin conexión debería probar antes un endpoint local."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web](https://cutawan.xyz) - descripción del producto y enlaces de descarga, consultado el 25 de diciembre de 2026.",
          "[README y repositorio](https://github.com/JeremySNR/cutawan) - instalación, conexiones, FAQ, licencia y notas de firma, consultados el 25 de diciembre de 2026.",
          "[Versión v0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - fecha, notas y lista de archivos, consultada el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de AutoClip](/es/power-local-llm/autoclip-review) - una app de escritorio que corta vídeos largos en clips con subtítulos.",
          "[Análisis de Short Video Factory](/es/power-local-llm/short-video-factory-review) - vídeos cortos a partir de un prompt y tus clips.",
          "[Análisis de FunClip](/es/power-local-llm/funclip-review) - recorte de vídeo y audio con FunASR y un LLM.",
          "[Análisis de OpenChatCut](/es/power-local-llm/openchatcut-review) - un editor de vídeo con IA y línea de tiempo multipista.",
          "[Directorio de software de IA local](/es/directory) - el catálogo completo de herramientas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "Avis sur Cutawan : créateur de clips de bureau avec votre IA",
    "seoTitle": "Cutawan : créateur de clips qui exige votre connexion IA",
    "intro": "Cutawan est une appli de bureau gratuite pour Windows, macOS et Linux qui transforme de longues vidéos en clips verticaux sous-titrés, publiée en open source sous licence MIT. Cet avis reprend son site web, le README et la version v0.16.1 du 9 décembre 2026, consultés le 25 décembre 2026. PromptQuorum ne l'a ni installée ni testée.",
    "metaDescription": "Cutawan découpe de longues vidéos en clips sous-titrés sur votre bureau. La recherche de clips par IA exige ChatGPT, une clé d'API ou OpenRouter.",
    "twitterDescription": "Cutawan découpe de longues vidéos en clips sous-titrés sur votre bureau. La recherche de clips par IA exige ChatGPT, une clé d'API ou OpenRouter.",
    "audience": "Créateurs qui veulent découper podcasts, streams et interviews en clips courts sur leur propre ordinateur et savoir ce qui reste en local, ce qui part chez un fournisseur d'IA et quelles versions ne sont pas signées.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Cutawan",
    "targetKeywords": [
      "avis cutawan",
      "alternative open source à opus clip",
      "créateur de clips gratuit bureau",
      "télécharger cutawan",
      "chercheur de clips ia ollama lm studio",
      "sous-titrer une vidéo entière hors ligne"
    ],
    "leadAnswerBlock": "**Cutawan (version 0.16.1, sortie le 9 décembre 2026) est une appli de bureau gratuite sous licence MIT pour Windows, macOS (Apple Silicon) et Linux qui, selon son README, trouve de courts clips dans de longues vidéos et incruste des sous-titres.** **La recherche de clips utilise la connexion IA de votre choix, comme une connexion ChatGPT, un point d'accès compatible OpenAI ou OpenRouter ; seuls les sous-titres de vidéo entière se passent de connexion IA.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Cutawan fonctionne-t-il sans rien envoyer à un fournisseur d'IA ?",
        "answer": "En partie. Selon le README, « Local captions only » n'exige aucune connexion IA et la voix peut passer par un serveur Whisper local. La recherche de clips envoie des transcriptions et des images échantillonnées à la connexion configurée, mais le README dit que la vidéo entière n'est pas téléversée.",
        "bullets": [
          "Fonctionne sous Windows (installeur), macOS (Apple Silicon uniquement) et Linux (AppImage).",
          "Gratuite et sous licence MIT ; sans filigrane ni crédits par minute, d'après le README.",
          "L'URL de base OpenAI peut viser Azure OpenAI, Groq, LM Studio, Ollama ou tout point d'accès avec /v1/chat/completions, d'après la FAQ du README.",
          "D'après le README, la version Mac n'est ni signée ni notarisée, et les Mac Intel n'ont pas d'installeur."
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
        "label": "Avant d’installer Cutawan",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Cutawan ?",
        "anchor": "what-is-cutawan"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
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
        "label": "À qui il s’adresse",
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
            "text": "Cutawan est une appli de bureau gratuite et open source qui découpe de longues vidéos en clips verticaux sous-titrés, avec la connexion IA de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous importez une vidéo ou collez un lien, choisissez « trouver des clips » ou « sous-titrer la vidéo entière », ajustez le résultat et exportez un MP4 ; ce qui quitte votre ordinateur dépend de la connexion choisie."
          }
        ],
        "items": [
          "Maintenance : la version 0.16.1 est sortie le 9 décembre 2026, dans les trois mois précédant cet avis ; aucun avertissement de projet abandonné ne s'applique.",
          "Licence : MIT ; le README indique ni filigrane ni crédits par minute.",
          "Connexion IA : connexion ChatGPT (bêta, via Codex), clé d'API compatible OpenAI, OpenRouter ou sous-titres locaux seulement.",
          "Signature : d'après le README, la version Mac n'est ni signée avec un Apple Developer ID ni notarisée ; macOS peut demander « Ouvrir quand même ».",
          "Base : site web, README et page de version, lus le 25 décembre 2026, sans test pratique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a ni installé, ni exécuté, ni mesuré Cutawan. Les affirmations ci-dessous sur la qualité des clips, la vitesse et la confidentialité sont celles de l'éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Cutawan",
        "content": "**Cutawan n'est pas un outil strictement hors ligne : la recherche de clips exige une connexion IA que vous configurez, et la transcription ainsi que les images échantillonnées partent chez ce fournisseur.**",
        "items": [
          "Ce que la page ne met pas en avant : d'après le [README](https://github.com/JeremySNR/cutawan), l'analyse envoie des transcriptions et des images échantillonnées à la connexion choisie ; un point d'accès local comme LM Studio ou Ollama peut être utilisé via le réglage d'URL de base OpenAI.",
          "Limite connue : d'après le [README](https://github.com/JeremySNR/cutawan), le téléchargement Mac ne prend en charge qu'Apple Silicon et n'est ni signé ni notarisé ; les Mac Intel n'ont pas d'installeur.",
          "Prudence : la voie de connexion ChatGPT est décrite comme une intégration bêta qui exige la CLI Codex connectée et Python 3.10 ou plus ; le doublage envoie du texte à des services vocaux d'OpenAI ou d'OpenRouter, d'après le README.",
          "Alternatives : [AutoClip](/fr/power-local-llm/autoclip-review), [Short Video Factory](/fr/power-local-llm/short-video-factory-review) ou [FunClip](/fr/power-local-llm/funclip-review).",
          "Ce que cette page ajoute : les parties locales et les parties envoyées au dehors séparées, les versions par plateforme et les faits sur les versions non signées au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Cutawan."
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "Qu’est-ce que Cutawan ?",
        "content": [
          "**Cutawan est une appli vidéo de bureau qui trouve de courts moments dans de longues vidéos et les exporte en clips verticaux sous-titrés.** Le site web et le README la présentent comme une alternative gratuite aux services de clips par abonnement ; le code est sur [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan).",
          "Vous importez des fichiers locaux ou collez un lien, puis laissez l'IA proposer des clips ou sous-titrez la vidéo entière en un seul montage vertical. Le README cite aussi le zoom automatique, le cadrage selon la personne qui parle, 17 styles de sous-titres, la traduction des sous-titres, le doublage par voix d'IA et l'export de timeline pour Premiere Pro, DaVinci Resolve et Final Cut Pro."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Cutawan se télécharge gratuitement depuis la page de versions GitHub du projet, liée depuis le site web, avec un installeur Windows, un DMG macOS et une AppImage Linux.**"
        ],
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
          {
            "Système": "Windows",
            "Téléchargement": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "Système": "macOS (Apple Silicon)",
            "Téléchargement": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "Système": "Linux (AppImage)",
            "Téléchargement": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "Version examinée : 0.16.1, publiée le 9 décembre 2026 d'après la page de versions GitHub, soit la dernière mise à jour du projet au moment de la vérification. Les notes de version mentionnent le doublage OpenAI via l'API Realtime et des builds plus légers."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**Cutawan exige un système d'exploitation compatible et, pour la recherche de clips par IA, un compte ou une clé d'API chez un fournisseur ; les sources ne donnent aucun chiffre de RAM ou de disque.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Installeur .exe ; version non précisée"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "Apple Silicon (M1 ou plus récent) ; non notarisé"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "AppImage ; distribution non précisée"
          },
          {
            "Élément": "Connexion IA",
            "Ce que disent les sources": "Connexion ChatGPT, clé d'API ou OpenRouter"
          },
          {
            "Élément": "Voie Codex",
            "Ce que disent les sources": "CLI Codex connectée et Python 3.10+"
          },
          {
            "Élément": "GPU",
            "Ce que disent les sources": "Non requis ; NVENC optionnel"
          }
        ],
        "note": "Les sources lues n'indiquent aucun besoin en RAM, disque ou CPU pour les longues vidéos."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tout ce qui suit provient du README ou du site web ; rien n'a été testé.**"
        ],
        "items": [
          "**Deux modes.** « Find viral clips » propose des moments avec une note ; « Caption whole video » rend un montage vertical sous-titré.",
          "**Voix et détection des intervenants en local.** D'après le README, la voix peut passer par un serveur Whisper local et la détection des intervenants tourne sur l'appareil via ONNX Runtime.",
          "**Outils de montage.** Zoom automatique, suppression des mots de remplissage et des pauses, 17 styles de sous-titres, logo en surimpression et éditeur de découpe avec aperçu.",
          "**Traduction et doublage.** Les sous-titres peuvent être traduits et doublés par des voix d'IA ; d'après le README, le doublage envoie du texte à OpenAI ou OpenRouter.",
          "**Export.** Fichiers MP4 avec sous-titres incrustés, ou timeline pour Premiere Pro, DaVinci Resolve et Final Cut Pro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**D'après le [README](https://github.com/JeremySNR/cutawan), vos images restent sur votre ordinateur et l'analyse envoie des transcriptions et des images échantillonnées, pas la vidéo entière, à la connexion IA choisie.** La transcription vocale peut tourner en local ; la voie ChatGPT utilise faster-whisper en local, d'après le README.",
          "Avec une connexion ChatGPT, une clé compatible OpenAI ou OpenRouter, la transcription et les images partent chez ce fournisseur, selon ses propres conditions. Avec un point d'accès local comme LM Studio ou Ollama, le README indique qu'elles peuvent rester sur votre ordinateur. Le doublage envoie du texte à un service vocal dans le cloud. Le README dit que l'appli vérifie les mises à jour, et cet avis n'a trouvé aucune page de politique de confidentialité sur le site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l'éditeur, pas des résultats d'audit. PromptQuorum n'a pas inspecté le trafic réseau de l'appli."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Podcasteurs, streamers et intervieweurs** qui veulent couper de courts clips sur leur propre ordinateur sans abonnement.",
          "**Créateurs soucieux de confidentialité** prêts à viser un point d'accès local et un serveur Whisper local et à vérifier ce qui est envoyé.",
          "**Ceux qui acceptent une version Mac non signée** sur Apple Silicon et savent l'autoriser dans les Réglages Système."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité des clips.** Le README avance des affirmations sur les accroches et la notation ; PromptQuorum n'a généré aucun clip et n'a trouvé aucun benchmark.",
          "**Usage entièrement local.** On n'a pas testé si une configuration locale avec Ollama ou LM Studio donne des suggestions de clips exploitables.",
          "**Besoins matériels.** Les sources ne donnent ni RAM ni disque pour les longues vidéos.",
          "**Comportement réseau.** PromptQuorum n'a ni inspecté le trafic ni testé l'appli hors ligne.",
          "**Politique de confidentialité.** Aucune page de politique de confidentialité n'a été trouvée sur le site."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[AutoClip](/fr/power-local-llm/autoclip-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Appli de bureau qui découpe de longues vidéos en clips sous-titrés avec des modèles locaux ou cloud"
          },
          {
            "Application": "[Short Video Factory](/fr/power-local-llm/short-video-factory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Transforme un prompt et vos clips en vidéos courtes avec script, voix off et sous-titres"
          },
          {
            "Application": "[FunClip](/fr/power-local-llm/funclip-review)",
            "Plateformes": "Interface web, auto-hébergée",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Découpe vidéo et audio avec la transcription FunASR et un LLM"
          }
        ],
        "note": "Vérifiez les plateformes et licences actuelles sur la page de chaque appli ; aucune n'a été testée face à Cutawan."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Cutawan fonctionne-t-il avec un modèle local ?",
            "a": "La FAQ du README dit que le réglage d'URL de base OpenAI peut viser LM Studio, Ollama ou tout point d'accès avec /v1/chat/completions, et que la voix peut utiliser un serveur Whisper local. PromptQuorum n'a pas testé de configuration locale."
          },
          {
            "q": "La vidéo entière est-elle téléversée ?",
            "a": "Le README dit que la vidéo entière n'est pas téléversée ; l'analyse envoie des transcriptions et des images échantillonnées à la connexion choisie. Le doublage envoie du texte à un service vocal."
          },
          {
            "q": "Pourquoi macOS affiche-t-il un avertissement ?",
            "a": "D'après le README, la version Mac n'est ni signée avec un Apple Developer ID ni notarisée ; après la première tentative d'ouverture, il faudra peut-être passer par Réglages Système, Confidentialité et sécurité, Ouvrir quand même."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cutawan est un moyen gratuit et open source de découper de longues vidéos en clips verticaux sous-titrés sur votre propre ordinateur, avec des options vocales locales et le choix du fournisseur d'IA. En revanche, la recherche de clips exige une connexion IA qui reçoit transcriptions et images échantillonnées, la version Mac n'est pas signée et réservée à Apple Silicon, aucune page de politique de confidentialité n'a été trouvée et aucune affirmation de qualité ou d'usage local n'a été testée ici. Elle convient aux créateurs qui acceptent une version non signée et vérifient ce que reçoit leur connexion ; qui veut un flux entièrement hors ligne devrait d'abord tester un point d'accès local."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web](https://cutawan.xyz) - description du produit et liens de téléchargement, consultés le 25 décembre 2026.",
          "[README et dépôt](https://github.com/JeremySNR/cutawan) - installation, connexions, FAQ, licence et notes de signature, consultés le 25 décembre 2026.",
          "[Version v0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - date, notes et liste de fichiers, consultée le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur AutoClip](/fr/power-local-llm/autoclip-review) - une appli de bureau qui découpe de longues vidéos en clips sous-titrés.",
          "[Avis sur Short Video Factory](/fr/power-local-llm/short-video-factory-review) - des vidéos courtes à partir d'un prompt et de vos clips.",
          "[Avis sur FunClip](/fr/power-local-llm/funclip-review) - découpe vidéo et audio avec FunASR et un LLM.",
          "[Avis sur OpenChatCut](/fr/power-local-llm/openchatcut-review) - un éditeur vidéo IA avec timeline multipiste.",
          "[Répertoire des logiciels d'IA locale](/fr/directory) - le catalogue complet des outils d'IA locale."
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
    "theme": "Image & Video Generation",
    "title": "Cutawanレビュー：自分のAI接続を使うデスクトップ版クリップ作成ツール",
    "seoTitle": "Cutawan：AI接続を自分で用意するクリップ作成",
    "intro": "Cutawanは、Windows、macOS、Linux向けの無料デスクトップアプリで、長い動画を字幕付きの縦型クリップにします。ライセンスはMITのオープンソースです。このレビューは公式サイト、README、2026年12月9日公開のv0.16.1リリースを2026年12月25日に確認した内容に基づいています。PromptQuorumはインストールも動作確認もしていません。",
    "metaDescription": "Cutawanは長い動画をデスクトップで字幕付きクリップに切り出します。AIによるクリップ検出にはChatGPTサインイン、APIキー、OpenRouterのいずれかが必要です。制限と代替ツールを紹介します。",
    "twitterDescription": "Cutawanは長い動画をデスクトップで字幕付きクリップに切り出します。AIによるクリップ検出にはChatGPTサインイン、APIキー、OpenRouterのいずれかが必要です。制限と代替ツールを紹介します。",
    "audience": "ポッドキャスト、配信、インタビューを自分のパソコンで短いクリップにしたい人で、何がローカルで動き、何がAIプロバイダーに送られ、どのビルドが未署名かを知りたい人。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Cutawan レビュー",
    "targetKeywords": [
      "cutawan レビュー",
      "opus clip 代替 オープンソース",
      "無料 クリップ作成 デスクトップ",
      "cutawan ダウンロード",
      "ai クリップ検出 ollama lm studio",
      "動画全体 字幕 オフライン"
    ],
    "leadAnswerBlock": "**Cutawan（バージョン0.16.1、2026年12月9日公開）は、Windows、macOS（Apple Silicon）、Linux向けの無料のMITライセンスのデスクトップアプリで、READMEによると、長い動画から短いクリップを見つけて字幕を焼き込みます。** **クリップ検出は、ChatGPTサインイン、OpenAI互換エンドポイント、OpenRouterなど、自分で選んだAI接続を使います。動画全体への字幕付けだけはAI接続が不要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "CutawanはAIプロバイダーに何も送らずに使えますか。",
        "answer": "一部は可能です。READMEによると、「Local captions only」はAI接続が不要で、音声認識はローカルのWhisperサーバーでも動かせます。クリップ検出は設定した接続に文字起こしとサンプリングしたフレームを送りますが、READMEは動画全体はアップロードされないと述べています。",
        "bullets": [
          "Windows（インストーラー）、macOS（Apple Siliconのみ）、Linux（AppImage）で動作します。",
          "無料でMITライセンス。READMEによると透かしも分単位のクレジットもありません。",
          "READMEのFAQによると、OpenAIのベースURLはAzure OpenAI、Groq、LM Studio、Ollama、/v1/chat/completionsを持つ任意のエンドポイントに向けられます。",
          "READMEによると、Mac版は署名も公証もされておらず、Intel Mac向けのインストーラーはありません。"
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
        "label": "Cutawanをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Cutawanとは",
        "anchor": "what-is-cutawan"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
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
        "label": "確認できなかった点",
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
        "label": "総評",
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
            "text": "Cutawanは、長い動画を自分で選んだAI接続を使って字幕付きの縦型クリップにする、無料のオープンソースのデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "動画を取り込むかリンクを貼り、「クリップを探す」か「動画全体に字幕を付ける」を選び、結果を調整してMP4を書き出します。パソコンの外に出るものは、選んだ接続によって変わります。"
          }
        ],
        "items": [
          "メンテナンス：バージョン0.16.1は2026年12月9日に公開され、このレビューの3か月以内なので、放置プロジェクトの警告は付きません。",
          "ライセンス：MIT。READMEによると透かしも分単位のクレジットもありません。",
          "AI接続：ChatGPTサインイン（ベータ、Codex経由）、OpenAI互換のAPIキー、OpenRouter、またはローカル字幕のみ。",
          "署名：READMEによると、Mac版はApple Developer IDで署名も公証もされておらず、macOSで「このまま開く」が必要な場合があります。",
          "根拠：公式サイト、README、リリースページを2026年12月25日に確認。実機テストは行っていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはCutawanをインストール、実行、計測していません。以下のクリップ品質、速度、プライバシーの記述は開発元の説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Cutawanをインストールする前に",
        "content": "**Cutawanは完全オフライン専用のツールではありません。クリップ検出には自分で設定するAI接続が必要で、文字起こしとサンプリングしたフレームはそのプロバイダーに送られます。**",
        "items": [
          "ページが前面に出していない点：[README](https://github.com/JeremySNR/cutawan)によると、解析は文字起こしとサンプリングしたフレームを選んだ接続に送ります。LM StudioやOllamaのようなローカルエンドポイントは、OpenAIのベースURL設定で使えます。",
          "既知の制限：[README](https://github.com/JeremySNR/cutawan)によると、Macのダウンロードは Apple Siliconのみ対応で、署名も公証もされていません。Intel Mac向けのインストーラーはありません。",
          "注意：ChatGPTサインインの経路はベータ連携とされ、サインイン済みのCodex CLIとPython 3.10以降が必要です。READMEによると、吹き替えはOpenAIまたはOpenRouterの音声サービスにテキストを送ります。",
          "代替：[AutoClip](/ja/power-local-llm/autoclip-review)、[Short Video Factory](/ja/power-local-llm/short-video-factory-review)、[FunClip](/ja/power-local-llm/funclip-review)。",
          "このページの付加価値：ローカルの部分と外に送られる部分、プラットフォーム別のビルド、未署名ビルドの事実を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはCutawanをインストールも動作確認もしていません。"
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "Cutawanとは",
        "content": [
          "**Cutawanは、長い動画から短い場面を見つけ、字幕付きの縦型クリップとして書き出すデスクトップ動画アプリです。** 公式サイトとREADMEは、サブスクリプション型のクリップ作成サービスの無料の代替として紹介しており、コードは[JeremySNR/cutawan](https://github.com/JeremySNR/cutawan)にあります。",
          "ローカルファイルを取り込むかリンクを貼り、AIにクリップを提案させるか、動画全体を1本の縦型編集として字幕付けします。READMEには、オートズーム、話者に合わせたフレーミング、17種類の字幕スタイル、字幕の翻訳、AI音声による吹き替え、Premiere Pro、DaVinci Resolve、Final Cut Pro向けのタイムライン書き出しも挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Cutawanは、公式サイトからリンクされているプロジェクトのGitHubリリースページから無料でダウンロードでき、Windowsインストーラー、macOS用DMG、Linux用AppImageがあります。**"
        ],
        "columns": [
          "システム",
          "ダウンロード"
        ],
        "rows": [
          {
            "システム": "Windows",
            "ダウンロード": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "システム": "macOS（Apple Silicon）",
            "ダウンロード": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "システム": "Linux（AppImage）",
            "ダウンロード": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "システム": "公式サイト",
            "ダウンロード": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "システム": "ソースコード",
            "ダウンロード": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "確認したバージョン：0.16.1。GitHubのリリースページによると2026年12月9日に公開されており、確認時点で最新のアップストリーム更新です。リリースノートには、Realtime APIを使うOpenAIの吹き替えと、ビルドの小型化が記載されています。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**Cutawanには対応OSと、AIによるクリップ検出のためのプロバイダーのアカウントまたはAPIキーが必要です。RAMやディスクの数値は情報源にありません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Windows",
            "情報源の記載": "インストーラー.exe。版は記載なし"
          },
          {
            "項目": "macOS",
            "情報源の記載": "Apple Silicon（M1以降）のみ。公証なし"
          },
          {
            "項目": "Linux",
            "情報源の記載": "AppImage。ディストリビューションは記載なし"
          },
          {
            "項目": "AI接続",
            "情報源の記載": "ChatGPTサインイン、APIキー、OpenRouter"
          },
          {
            "項目": "Codex経由",
            "情報源の記載": "サインイン済みCodex CLIとPython 3.10以降"
          },
          {
            "項目": "GPU",
            "情報源の記載": "不要。NVENCは任意"
          }
        ],
        "note": "確認した情報源には、長い動画に必要なRAM、ディスク、CPUの記載はありません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の項目はすべてREADMEまたは公式サイトに基づくもので、いずれもテストしていません。**"
        ],
        "items": [
          "**2つのモード。** 「Find viral clips」は点数付きで場面を提案し、「Caption whole video」は字幕付きの縦型編集を1本返します。",
          "**ローカルの音声認識と話者検出。** READMEによると、音声はローカルのWhisperサーバーで処理でき、話者検出はONNX Runtimeで端末上で動きます。",
          "**編集ツール。** オートズーム、フィラーワードや間の削除、17種類の字幕スタイル、ロゴの重ね表示、ライブプレビュー付きのトリムエディター。",
          "**翻訳と吹き替え。** 字幕を翻訳してAI音声で吹き替えできます。READMEによると、吹き替えはOpenAIまたはOpenRouterにテキストを送ります。",
          "**書き出し。** 字幕を焼き込んだMP4、またはPremiere Pro、DaVinci Resolve、Final Cut Pro向けのタイムライン。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[README](https://github.com/JeremySNR/cutawan)によると、映像は自分のパソコンに残り、解析は動画全体ではなく文字起こしとサンプリングしたフレームを、選んだAI接続に送ります。** 音声認識はローカルで動かせ、ChatGPT経路ではローカルのfaster-whisperを使うとREADMEは述べています。",
          "ChatGPTサインイン、OpenAI互換キー、OpenRouterでは、文字起こしとフレームがそのプロバイダーの規約のもとで送られます。LM StudioやOllamaのようなローカルエンドポイントなら、READMEによると自分のパソコンに留められます。吹き替えはクラウドの音声サービスにテキストを送ります。READMEはアプリが更新を確認すると述べており、このレビューでは公式サイトにプライバシーポリシーのページを見つけられませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の記述であり、監査結果ではありません。PromptQuorumはアプリの通信を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ポッドキャスター、配信者、インタビュアー**で、サブスクなしに自分のパソコンで短いクリップを切り出したい人。",
          "**プライバシーを重視するクリエイター**で、ローカルのエンドポイントとWhisperサーバーを指定し、何が送られるかを確認できる人。",
          "**未署名のMac版を受け入れられる人**（Apple Silicon）で、システム設定で許可できる人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**クリップの品質。** READMEはフックや採点について述べていますが、PromptQuorumはクリップを作っておらず、ベンチマークも見つけていません。",
          "**完全ローカルでの運用。** OllamaやLM Studioによる完全ローカル構成で使えるクリップ提案が得られるかは検証していません。",
          "**ハードウェア要件。** 長い動画に必要なRAMやディスクは情報源にありません。",
          "**ネットワークの挙動。** 通信を調べておらず、オフラインでの動作も検証していません。",
          "**プライバシーポリシー。** 公式サイトにプライバシーポリシーのページは見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[AutoClip](/ja/power-local-llm/autoclip-review)",
            "対応プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "長い動画をローカルまたはクラウドのモデルで字幕付きクリップにするデスクトップアプリ"
          },
          {
            "アプリ": "[Short Video Factory](/ja/power-local-llm/short-video-factory-review)",
            "対応プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "プロンプトと手持ちの素材から、台本、ナレーション、字幕付きの短い動画を作る"
          },
          {
            "アプリ": "[FunClip](/ja/power-local-llm/funclip-review)",
            "対応プラットフォーム": "Web画面、セルフホスト",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "FunASRの文字起こしとLLMで動画や音声を切り出す"
          }
        ],
        "note": "最新の対応プラットフォームとライセンスは各アプリの公式ページで確認してください。Cutawanとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Cutawanはローカルモデルで使えますか。",
            "a": "READMEのFAQによると、OpenAIのベースURL設定はLM Studio、Ollama、/v1/chat/completionsを持つ任意のエンドポイントに向けられ、音声はローカルのWhisperサーバーを使えます。PromptQuorumはローカル構成を検証していません。"
          },
          {
            "q": "動画全体はアップロードされますか。",
            "a": "READMEは動画全体はアップロードされないと述べています。解析は文字起こしとサンプリングしたフレームを選んだ接続に送り、吹き替えはテキストを音声サービスに送ります。"
          },
          {
            "q": "なぜmacOSが警告を出しますか。",
            "a": "READMEによると、Mac版はApple Developer IDで署名も公証もされていないため、最初に開こうとした後、システム設定の「プライバシーとセキュリティ」で「このまま開く」を選ぶ必要がある場合があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Cutawanは、長い動画を自分のパソコンで字幕付きの縦型クリップにする無料のオープンソースの選択肢で、ローカルの音声処理とAIプロバイダーの選択肢があります。一方で、クリップ検出には文字起こしとサンプリングしたフレームを受け取るAI接続が必要で、Mac版は未署名でApple Siliconのみ、プライバシーポリシーのページは見つからず、品質やローカル構成に関する主張はここでは検証していません。未署名ビルドを受け入れ、選んだ接続が何を受け取るかを確認できるクリエイターに向いています。完全オフラインの運用が必要な人は、まずローカルのエンドポイントを試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式サイト](https://cutawan.xyz) - 製品説明とダウンロードリンク。2026年12月25日確認。",
          "[READMEとリポジトリ](https://github.com/JeremySNR/cutawan) - セットアップ、接続の選択肢、FAQ、ライセンス、署名の注記。2026年12月25日確認。",
          "[リリースv0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - 公開日、ノート、ファイル一覧。2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AutoClipレビュー](/ja/power-local-llm/autoclip-review) - 長い動画を字幕付きクリップにするデスクトップアプリ。",
          "[Short Video Factoryレビュー](/ja/power-local-llm/short-video-factory-review) - プロンプトと素材から作る短い動画。",
          "[FunClipレビュー](/ja/power-local-llm/funclip-review) - FunASRとLLMによる動画・音声の切り出し。",
          "[OpenChatCutレビュー](/ja/power-local-llm/openchatcut-review) - マルチトラックのタイムラインを持つAI動画エディター。",
          "[ローカルAIソフトウェア一覧](/ja/directory) - ローカルAIツールの完全なカタログ。"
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
    "theme": "Image & Video Generation",
    "title": "Análise do Cutawan: criador de clipes de desktop com sua IA",
    "seoTitle": "Cutawan: criador de clipes que exige sua conexão de IA",
    "intro": "O Cutawan é um app de desktop gratuito para Windows, macOS e Linux que transforma vídeos longos em clipes verticais com legendas, publicado como código aberto sob a licença MIT. Esta análise reflete o site, o README e a versão v0.16.1 de 9 de dezembro de 2026, consultados em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.",
    "metaDescription": "O Cutawan corta vídeos longos em clipes legendados no desktop. Achar clipes com IA exige login do ChatGPT, chave de API ou OpenRouter. Veja os limites.",
    "twitterDescription": "O Cutawan corta vídeos longos em clipes legendados no desktop. Achar clipes com IA exige login do ChatGPT, chave de API ou OpenRouter. Veja os limites.",
    "audience": "Criadores que querem cortar podcasts, lives e entrevistas em clipes curtos no próprio computador e precisam saber o que roda localmente, o que vai para um provedor de IA e quais versões não são assinadas.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Cutawan",
    "targetKeywords": [
      "análise cutawan",
      "alternativa open source ao opus clip",
      "criador de clipes grátis desktop",
      "baixar cutawan",
      "buscador de clipes ia ollama lm studio",
      "legendar vídeo inteiro offline"
    ],
    "leadAnswerBlock": "**O Cutawan (versão 0.16.1, lançada em 9 de dezembro de 2026) é um app de desktop gratuito, com licença MIT, para Windows, macOS (Apple Silicon) e Linux que, segundo o README, encontra clipes curtos em vídeos longos e grava legendas neles.** **A busca de clipes usa a conexão de IA que você escolher, como login do ChatGPT, um endpoint compatível com a OpenAI ou o OpenRouter; só as legendas do vídeo inteiro dispensam conexão de IA.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Cutawan funciona sem enviar nada a um provedor de IA?",
        "answer": "Em parte. Segundo o README, \"Local captions only\" não precisa de conexão de IA e a voz pode rodar em um servidor Whisper local. A busca de clipes envia transcrições e quadros amostrados à conexão que você configurar, mas o README diz que o vídeo completo não é enviado.",
        "bullets": [
          "Funciona em Windows (instalador), macOS (somente Apple Silicon) e Linux (AppImage).",
          "Gratuito e com licença MIT; sem marca d'água nem créditos por minuto, segundo o README.",
          "A URL base da OpenAI pode apontar para Azure OpenAI, Groq, LM Studio, Ollama ou qualquer endpoint com /v1/chat/completions, segundo o FAQ do README.",
          "Segundo o README, a versão para Mac não é assinada nem notarizada, e Macs Intel não têm instalador."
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
        "label": "Antes de instalar o Cutawan",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Cutawan?",
        "anchor": "what-is-cutawan"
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
        "label": "Para quem serve",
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
        "label": "Veredicto",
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
            "text": "O Cutawan é um app de desktop gratuito e de código aberto que corta vídeos longos em clipes verticais legendados usando a conexão de IA que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Você importa um vídeo ou cola um link, escolhe \"achar clipes\" ou \"legendar o vídeo inteiro\", ajusta o resultado e exporta um MP4; o que sai do seu computador depende da conexão escolhida."
          }
        ],
        "items": [
          "Manutenção: a versão 0.16.1 saiu em 9 de dezembro de 2026, dentro de três meses antes desta análise, então não vale o aviso de projeto abandonado.",
          "Licença: MIT; o README informa que não há marca d'água nem créditos por minuto.",
          "Conexão de IA: login do ChatGPT (beta, via Codex), chave de API compatível com a OpenAI, OpenRouter ou só legendas locais.",
          "Assinatura: segundo o README, a versão para Mac não é assinada com um Apple Developer ID nem notarizada, e o macOS pode pedir \"Abrir mesmo assim\".",
          "Base: site, README e página da versão, lidos em 25 de dezembro de 2026, sem teste prático."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o Cutawan. As afirmações abaixo sobre qualidade dos clipes, velocidade e privacidade são do fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Cutawan",
        "content": "**O Cutawan não é uma ferramenta só offline: achar clipes exige uma conexão de IA que você configura, e a transcrição e os quadros amostrados vão para esse provedor.**",
        "items": [
          "O que a página não destaca: segundo o [README](https://github.com/JeremySNR/cutawan), a análise envia transcrições e quadros amostrados à conexão escolhida; um endpoint local como LM Studio ou Ollama pode ser usado pela configuração de URL base da OpenAI.",
          "Limite conhecido: segundo o [README](https://github.com/JeremySNR/cutawan), o download para Mac só oferece suporte a Apple Silicon e não é assinado nem notarizado; Macs Intel não têm instalador.",
          "Cuidado: o caminho do login do ChatGPT é descrito como integração beta que exige a CLI do Codex logada e Python 3.10 ou mais recente; a dublagem envia texto a serviços de voz da OpenAI ou do OpenRouter, segundo o README.",
          "Alternativas: [AutoClip](/pt/power-local-llm/autoclip-review), [Short Video Factory](/pt/power-local-llm/short-video-factory-review) ou [FunClip](/pt/power-local-llm/funclip-review).",
          "O que esta página acrescenta: as partes locais e as enviadas para fora separadas, as versões por plataforma e os fatos sobre versões sem assinatura num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Cutawan."
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "O que é o Cutawan?",
        "content": [
          "**O Cutawan é um app de vídeo de desktop que encontra momentos curtos em vídeos longos e os exporta como clipes verticais legendados.** O site e o README o descrevem como alternativa gratuita a serviços de clipes por assinatura; o código está em [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan).",
          "Você importa arquivos locais ou cola um link, e deixa a IA sugerir clipes ou legenda o vídeo inteiro como uma única edição vertical. O README também cita zoom automático, enquadramento conforme quem fala, 17 estilos de legenda, tradução de legendas, dublagem com vozes de IA e exportação de timeline para Premiere Pro, DaVinci Resolve e Final Cut Pro."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Cutawan é um download gratuito da página de versões do projeto no GitHub, com link no site, com instalador para Windows, DMG para macOS e AppImage para Linux.**"
        ],
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "Windows",
            "Download": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "Sistema": "macOS (Apple Silicon)",
            "Download": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "Sistema": "Linux (AppImage)",
            "Download": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "Sistema": "Site",
            "Download": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "Sistema": "Código-fonte",
            "Download": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "Versão analisada: 0.16.1, publicada em 9 de dezembro de 2026 segundo a página de versões do GitHub, a atualização mais recente do projeto no momento da verificação. As notas da versão citam a dublagem da OpenAI pela API Realtime e builds menores."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O Cutawan precisa de um sistema operacional compatível e, para achar clipes com IA, de uma conta ou chave de API em um provedor; as fontes não dão números de RAM ou disco.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Windows",
            "O que as fontes dizem": "Instalador .exe; versão não informada"
          },
          {
            "Item": "macOS",
            "O que as fontes dizem": "Só Apple Silicon (M1 ou mais novo); sem notarização"
          },
          {
            "Item": "Linux",
            "O que as fontes dizem": "AppImage; distribuição não informada"
          },
          {
            "Item": "Conexão de IA",
            "O que as fontes dizem": "Login do ChatGPT, chave de API ou OpenRouter"
          },
          {
            "Item": "Caminho Codex",
            "O que as fontes dizem": "CLI do Codex logada e Python 3.10+"
          },
          {
            "Item": "GPU",
            "O que as fontes dizem": "Não exigida; NVENC opcional"
          }
        ],
        "note": "As fontes lidas não informam necessidades de RAM, disco ou CPU para vídeos longos."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo vem do README ou do site; nada foi testado.**"
        ],
        "items": [
          "**Dois modos.** \"Find viral clips\" sugere momentos com pontuação; \"Caption whole video\" devolve uma edição vertical legendada.",
          "**Voz e detecção de falantes locais.** Segundo o README, a voz pode rodar em um servidor Whisper local e a detecção de falantes roda no aparelho via ONNX Runtime.",
          "**Ferramentas de edição.** Zoom automático, remoção de vícios de fala e pausas, 17 estilos de legenda, logotipo sobreposto e editor de corte com pré-visualização.",
          "**Tradução e dublagem.** As legendas podem ser traduzidas e dubladas com vozes de IA; segundo o README, a dublagem envia texto à OpenAI ou ao OpenRouter.",
          "**Exportação.** Arquivos MP4 com legendas gravadas ou uma timeline para Premiere Pro, DaVinci Resolve e Final Cut Pro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o [README](https://github.com/JeremySNR/cutawan), seu material fica no seu computador e a análise envia transcrições e quadros amostrados, não o vídeo completo, à conexão de IA escolhida.** A transcrição de voz pode rodar localmente; o caminho do ChatGPT usa faster-whisper local, segundo o README.",
          "Com login do ChatGPT, chave compatível com a OpenAI ou OpenRouter, a transcrição e os quadros vão a esse provedor sob os termos dele. Com um endpoint local como LM Studio ou Ollama, o README indica que podem ficar no seu computador. A dublagem envia texto a um serviço de voz na nuvem. O README diz que o app verifica atualizações, e esta análise não achou página de política de privacidade no site."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São afirmações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Podcasters, streamers e entrevistadores** que querem cortar clipes curtos no próprio computador sem assinatura.",
          "**Criadores atentos à privacidade** dispostos a apontar o app para um endpoint local e um servidor Whisper local e a conferir o que é enviado.",
          "**Quem aceita uma versão de Mac sem assinatura** em Apple Silicon e sabe liberá-la em Ajustes do Sistema."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade dos clipes.** O README faz afirmações sobre ganchos e pontuação; a PromptQuorum não gerou clipes nem achou benchmark.",
          "**Uso totalmente local.** Não foi testado se uma configuração local com Ollama ou LM Studio dá sugestões de clipes úteis.",
          "**Requisitos de hardware.** As fontes não dão RAM nem disco para vídeos longos.",
          "**Comportamento de rede.** A PromptQuorum não inspecionou o tráfego nem testou o app offline.",
          "**Política de privacidade.** Nenhuma página de política de privacidade foi encontrada no site."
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
            "App": "[AutoClip](/pt/power-local-llm/autoclip-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / MIT",
            "Diferença principal": "App de desktop que corta vídeos longos em clipes legendados com modelos locais ou em nuvem"
          },
          {
            "App": "[Short Video Factory](/pt/power-local-llm/short-video-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Diferença principal": "Transforma um prompt e seus clipes em vídeos curtos com roteiro, locução e legendas"
          },
          {
            "App": "[FunClip](/pt/power-local-llm/funclip-review)",
            "Plataformas": "Interface web, auto-hospedada",
            "Preço / licença": "Gratuito / MIT",
            "Diferença principal": "Corta vídeo e áudio com transcrição FunASR e um LLM"
          }
        ],
        "note": "Confira as plataformas e licenças atuais na página de cada app; nenhum foi testado contra o Cutawan."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Cutawan funciona com um modelo local?",
            "a": "O FAQ do README diz que a configuração de URL base da OpenAI pode apontar para LM Studio, Ollama ou qualquer endpoint com /v1/chat/completions, e que a voz pode usar um servidor Whisper local. A PromptQuorum não testou uma configuração local."
          },
          {
            "q": "O vídeo inteiro é enviado?",
            "a": "O README diz que o vídeo completo não é enviado; a análise envia transcrições e quadros amostrados à conexão escolhida. A dublagem envia texto a um serviço de voz."
          },
          {
            "q": "Por que o macOS avisa?",
            "a": "Segundo o README, a versão para Mac não é assinada com um Apple Developer ID nem notarizada; depois da primeira tentativa de abrir, talvez seja preciso usar Ajustes do Sistema, Privacidade e Segurança, Abrir Mesmo Assim."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Cutawan é uma forma gratuita e de código aberto de cortar vídeos longos em clipes verticais legendados no seu computador, com opções de voz locais e provedores de IA à escolha. Em contrapartida, achar clipes exige uma conexão de IA que recebe transcrições e quadros amostrados, a versão para Mac não é assinada e serve só a Apple Silicon, nenhuma página de política de privacidade foi encontrada e nenhuma afirmação de qualidade ou de uso local foi testada aqui. Serve para criadores que aceitam uma versão sem assinatura e conferem o que a conexão escolhida recebe; quem precisa de um fluxo totalmente offline deve testar antes um endpoint local."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site](https://cutawan.xyz) - descrição do produto e links de download, consultado em 25 de dezembro de 2026.",
          "[README e repositório](https://github.com/JeremySNR/cutawan) - instalação, conexões, FAQ, licença e notas de assinatura, consultados em 25 de dezembro de 2026.",
          "[Versão v0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - data, notas e lista de arquivos, consultada em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do AutoClip](/pt/power-local-llm/autoclip-review) - um app de desktop que corta vídeos longos em clipes legendados.",
          "[Análise do Short Video Factory](/pt/power-local-llm/short-video-factory-review) - vídeos curtos a partir de um prompt e dos seus clipes.",
          "[Análise do FunClip](/pt/power-local-llm/funclip-review) - corte de vídeo e áudio com FunASR e um LLM.",
          "[Análise do OpenChatCut](/pt/power-local-llm/openchatcut-review) - um editor de vídeo com IA e timeline multitrilha.",
          "[Diretório de software de IA local](/pt/directory) - o catálogo completo de ferramentas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "مراجعة Cutawan: صانع مقاطع لسطح المكتب باتصال الذكاء الاصطناعي الذي تختاره",
    "seoTitle": "Cutawan: صانع مقاطع يحتاج اتصال ذكاء اصطناعي منك",
    "intro": "Cutawan تطبيق مجاني لسطح المكتب على Windows وmacOS وLinux يحوّل الفيديوهات الطويلة إلى مقاطع عمودية مترجمة نصيًا، ومنشور كمصدر مفتوح بترخيص MIT. تعكس هذه المراجعة الموقع وملف README والإصدار v0.16.1 الصادر في 9 ديسمبر 2026، وقد راجعناها في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "يقطّع Cutawan الفيديوهات الطويلة إلى مقاطع بترجمة نصية على سطح مكتبك. البحث بالذكاء الاصطناعي يحتاج تسجيل دخول ChatGPT أو مفتاح API أو OpenRouter.",
    "twitterDescription": "يقطّع Cutawan الفيديوهات الطويلة إلى مقاطع بترجمة نصية على سطح مكتبك. البحث بالذكاء الاصطناعي يحتاج تسجيل دخول ChatGPT أو مفتاح API أو OpenRouter.",
    "audience": "المبدعون الذين يريدون تقطيع البودكاست والبث والمقابلات إلى مقاطع قصيرة على حاسوبهم ويحتاجون إلى معرفة ما يعمل محليًا وما يُرسل إلى مزوّد الذكاء الاصطناعي وأي الإصدارات غير موقّعة.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Cutawan",
    "targetKeywords": [
      "مراجعة cutawan",
      "بديل opus clip مفتوح المصدر",
      "صانع مقاطع مجاني لسطح المكتب",
      "تنزيل cutawan",
      "باحث مقاطع بالذكاء الاصطناعي ollama lm studio",
      "ترجمة نصية لفيديو كامل دون اتصال"
    ],
    "leadAnswerBlock": "**Cutawan (الإصدار 0.16.1، صدر في 9 ديسمبر 2026) تطبيق مجاني لسطح المكتب بترخيص MIT على Windows وmacOS (Apple Silicon) وLinux، ويجد بحسب README مقاطع قصيرة في فيديوهات طويلة ويدمج فيها الترجمة النصية.** **يستخدم البحث عن المقاطع اتصال الذكاء الاصطناعي الذي تختاره، مثل تسجيل دخول ChatGPT أو نقطة نهاية متوافقة مع OpenAI أو OpenRouter؛ وحدها الترجمة النصية للفيديو كاملًا لا تحتاج اتصالًا بالذكاء الاصطناعي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Cutawan دون إرسال أي شيء إلى مزوّد ذكاء اصطناعي؟",
        "answer": "جزئيًا. بحسب README لا يحتاج «Local captions only» إلى اتصال بالذكاء الاصطناعي، ويمكن تشغيل الكلام على خادم Whisper محلي. أما البحث عن المقاطع فيرسل نصوصًا مفرّغة ولقطات عيّنة إلى الاتصال الذي تضبطه، لكن README يقول إن الفيديو الكامل لا يُرفع.",
        "bullets": [
          "يعمل على Windows (مثبّت) وmacOS (Apple Silicon فقط) وLinux (AppImage).",
          "مجاني وبترخيص MIT؛ دون علامة مائية أو رصيد بالدقيقة بحسب README.",
          "يمكن أن يشير عنوان OpenAI الأساسي إلى Azure OpenAI أو Groq أو LM Studio أو Ollama أو أي نقطة نهاية فيها /v1/chat/completions، بحسب أسئلة README الشائعة.",
          "بحسب README إصدار Mac غير موقّع وغير موثّق من Apple، ولا يتوفر مثبّت لأجهزة Mac بمعالج Intel."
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
        "label": "قبل تثبيت Cutawan",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Cutawan؟",
        "anchor": "what-is-cutawan"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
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
            "text": "Cutawan تطبيق مجاني ومفتوح المصدر لسطح المكتب يقطّع الفيديوهات الطويلة إلى مقاطع عمودية مترجمة نصيًا باتصال ذكاء اصطناعي تختاره."
          },
          {
            "type": "plain-terms",
            "text": "تستورد فيديو أو تلصق رابطًا، وتختار «البحث عن مقاطع» أو «ترجمة الفيديو كاملًا»، وتعدّل النتيجة وتصدّر ملف MP4؛ وما يغادر حاسوبك يعتمد على الاتصال الذي تختاره."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.16.1 في 9 ديسمبر 2026، أي خلال ثلاثة أشهر قبل هذه المراجعة، فلا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: MIT؛ ويذكر README غياب العلامة المائية والرصيد بالدقيقة.",
          "اتصال الذكاء الاصطناعي: تسجيل دخول ChatGPT (تجريبي، عبر Codex) أو مفتاح API متوافق مع OpenAI أو OpenRouter أو ترجمة نصية محلية فقط.",
          "التوقيع: بحسب README إصدار Mac غير موقّع بمعرّف مطوّر Apple وغير موثّق، وقد يطلب macOS خيار «فتح على أي حال».",
          "الأساس: الموقع وREADME وصفحة الإصدار، قُرئت في 25 ديسمبر 2026 دون اختبار عملي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق Cutawan ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن جودة المقاطع والسرعة والخصوصية هو من أقوال الجهة المطوّرة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Cutawan",
        "content": "**Cutawan ليس أداة تعمل دون اتصال فقط: البحث عن المقاطع يحتاج اتصالًا بالذكاء الاصطناعي تضبطه بنفسك، وتذهب النصوص المفرّغة ولقطات العيّنة إلى ذلك المزوّد.**",
        "items": [
          "ما لا تبرزه الصفحة: بحسب [README](https://github.com/JeremySNR/cutawan) يرسل التحليل نصوصًا مفرّغة ولقطات عيّنة إلى الاتصال الذي اخترته؛ ويمكن استخدام نقطة نهاية محلية مثل LM Studio أو Ollama عبر إعداد عنوان OpenAI الأساسي.",
          "قيد معروف: بحسب [README](https://github.com/JeremySNR/cutawan) يدعم تنزيل Mac معالجات Apple Silicon فقط وهو غير موقّع وغير موثّق؛ ولا يتوفر مثبّت لأجهزة Mac بمعالج Intel.",
          "احذر: يُوصف مسار تسجيل دخول ChatGPT بأنه تكامل تجريبي يحتاج واجهة Codex CLI مسجَّلة الدخول وPython 3.10 أو أحدث؛ ويرسل الدبلجة نصًا إلى خدمات الصوت لدى OpenAI أو OpenRouter بحسب README.",
          "البدائل: [AutoClip](/ar/power-local-llm/autoclip-review) أو [Short Video Factory](/ar/power-local-llm/short-video-factory-review) أو [FunClip](/ar/power-local-llm/funclip-review).",
          "ما تضيفه هذه الصفحة: فصل الأجزاء المحلية عمّا يُرسل خارجًا، والإصدارات لكل منصة، وحقائق الإصدارات غير الموقّعة في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Cutawan ولم تختبره."
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "ما هو Cutawan؟",
        "content": [
          "**Cutawan تطبيق فيديو لسطح المكتب يجد لحظات قصيرة في فيديوهات طويلة ويصدّرها كمقاطع عمودية مترجمة نصيًا.** يصفه الموقع وREADME بأنه بديل مجاني لخدمات المقاطع بالاشتراك؛ والشيفرة على [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan).",
          "تستورد ملفات محلية أو تلصق رابطًا، ثم تدع الذكاء الاصطناعي يقترح مقاطع أو تترجم الفيديو كاملًا نصيًا في مونتاج عمودي واحد. ويذكر README أيضًا التكبير التلقائي والتأطير حسب المتحدث و17 نمطًا للترجمة النصية وترجمة النصوص والدبلجة بأصوات الذكاء الاصطناعي وتصدير الخط الزمني إلى Premiere Pro وDaVinci Resolve وFinal Cut Pro."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**Cutawan متاح للتنزيل مجانًا من صفحة إصدارات المشروع على GitHub المرتبطة من الموقع، مع مثبّت Windows وملف DMG لـ macOS وAppImage لـ Linux.**"
        ],
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
          {
            "النظام": "Windows",
            "التنزيل": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "النظام": "macOS (Apple Silicon)",
            "التنزيل": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "النظام": "Linux (AppImage)",
            "التنزيل": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "النظام": "الموقع",
            "التنزيل": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "الإصدار الذي رُوجع: 0.16.1، نُشر في 9 ديسمبر 2026 بحسب صفحة إصدارات GitHub، وهو أحدث تحديث للمشروع وقت الفحص. تذكر ملاحظات الإصدار دبلجة OpenAI عبر واجهة Realtime وإصدارات أصغر حجمًا."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج Cutawan إلى نظام تشغيل مدعوم، وللبحث عن المقاطع بالذكاء الاصطناعي إلى حساب أو مفتاح API لدى مزوّد؛ ولا تذكر المصادر أرقامًا للذاكرة أو القرص.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "مثبّت بصيغة .exe؛ الإصدار غير مذكور"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "Apple Silicon فقط (M1 أو أحدث)؛ غير موثّق"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "AppImage؛ التوزيعة غير مذكورة"
          },
          {
            "البند": "اتصال الذكاء الاصطناعي",
            "ما تقوله المصادر": "تسجيل دخول ChatGPT أو مفتاح API أو OpenRouter"
          },
          {
            "البند": "مسار Codex",
            "ما تقوله المصادر": "Codex CLI مسجَّل الدخول وPython 3.10+"
          },
          {
            "البند": "وحدة الرسوميات",
            "ما تقوله المصادر": "غير مطلوبة؛ NVENC اختياري"
          }
        ],
        "note": "لا تذكر المصادر المقروءة احتياجات الذاكرة أو القرص أو المعالج للفيديوهات الطويلة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مصدره README أو الموقع، ولم يُختبر أيٌّ منها.**"
        ],
        "items": [
          "**وضعان.** «Find viral clips» يقترح لحظات مع درجات؛ و«Caption whole video» يعيد مونتاجًا عموديًا واحدًا مترجمًا نصيًا.",
          "**كلام وكشف متحدثين محليان.** بحسب README يمكن تشغيل الكلام على خادم Whisper محلي، ويعمل كشف المتحدثين على الجهاز عبر ONNX Runtime.",
          "**أدوات المونتاج.** تكبير تلقائي وحذف كلمات الحشو والوقفات و17 نمطًا للترجمة النصية وشعارًا فوق الفيديو ومحرر قص بمعاينة حية.",
          "**الترجمة والدبلجة.** يمكن ترجمة النصوص ودبلجتها بأصوات الذكاء الاصطناعي؛ وبحسب README ترسل الدبلجة نصًا إلى OpenAI أو OpenRouter.",
          "**التصدير.** ملفات MP4 بترجمة مدمجة أو خط زمني لـ Premiere Pro وDaVinci Resolve وFinal Cut Pro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [README](https://github.com/JeremySNR/cutawan) تبقى لقطاتك على حاسوبك، ويرسل التحليل نصوصًا مفرّغة ولقطات عيّنة، لا الفيديو كاملًا، إلى اتصال الذكاء الاصطناعي الذي تختاره.** ويمكن تشغيل تفريغ الكلام محليًا؛ ويستخدم مسار ChatGPT أداة faster-whisper المحلية بحسب README.",
          "مع تسجيل دخول ChatGPT أو مفتاح متوافق مع OpenAI أو OpenRouter يذهب النص المفرّغ واللقطات إلى ذلك المزوّد بشروطه الخاصة. ومع نقطة نهاية محلية مثل LM Studio أو Ollama يشير README إلى إمكانية بقائها على حاسوبك. وترسل الدبلجة نصًا إلى خدمة صوت سحابية. يقول README إن التطبيق يتحقق من التحديثات، ولم تجد هذه المراجعة صفحة سياسة خصوصية في الموقع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال الجهة المطوّرة وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**صانعو البودكاست والبث والمقابلات** الذين يريدون قص مقاطع قصيرة على حاسوبهم دون اشتراك.",
          "**المبدعون المهتمون بالخصوصية** ممن يوجّهون التطبيق إلى نقطة نهاية محلية وخادم Whisper محلي ويتحققون مما يُرسل.",
          "**من يقبل إصدار Mac غير موقّع** على Apple Silicon ويستطيع السماح به من إعدادات النظام."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة المقاطع.** يذكر README ادعاءات عن الجذب والتقييم، ولم تُنتج PromptQuorum مقاطع ولم تجد اختبار أداء.",
          "**التشغيل المحلي بالكامل.** لم يُختبر ما إذا كان إعداد محلي بالكامل مع Ollama أو LM Studio يعطي اقتراحات مقاطع مفيدة.",
          "**متطلبات العتاد.** لا تذكر المصادر الذاكرة أو القرص للفيديوهات الطويلة.",
          "**سلوك الشبكة.** لم تفحص PromptQuorum حركة الشبكة ولم تختبر التطبيق دون اتصال.",
          "**سياسة الخصوصية.** لم تُوجد صفحة سياسة خصوصية في الموقع."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[AutoClip](/ar/power-local-llm/autoclip-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "تطبيق سطح مكتب يقطّع الفيديوهات الطويلة إلى مقاطع مترجمة نصيًا بنماذج محلية أو سحابية"
          },
          {
            "التطبيق": "[Short Video Factory](/ar/power-local-llm/short-video-factory-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "يحوّل أمرًا نصيًا ومقاطعك إلى فيديوهات قصيرة بنص وتعليق صوتي وترجمة"
          },
          {
            "التطبيق": "[FunClip](/ar/power-local-llm/funclip-review)",
            "المنصات": "واجهة ويب، استضافة ذاتية",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "يقطع الفيديو والصوت بتفريغ FunASR ونموذج لغوي"
          }
        ],
        "note": "راجع المنصات والتراخيص الحالية في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل Cutawan."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Cutawan مع نموذج محلي؟",
            "a": "تقول أسئلة README الشائعة إن إعداد عنوان OpenAI الأساسي يمكن أن يشير إلى LM Studio أو Ollama أو أي نقطة نهاية فيها /v1/chat/completions، وإن الكلام يمكن أن يستخدم خادم Whisper محليًا. لم تختبر PromptQuorum إعدادًا محليًا."
          },
          {
            "q": "هل يُرفع الفيديو كاملًا؟",
            "a": "يقول README إن الفيديو الكامل لا يُرفع؛ ويرسل التحليل نصوصًا مفرّغة ولقطات عيّنة إلى الاتصال الذي اخترته. وترسل الدبلجة نصًا إلى خدمة صوت."
          },
          {
            "q": "لماذا يحذّرني macOS؟",
            "a": "بحسب README إصدار Mac غير موقّع بمعرّف مطوّر Apple وغير موثّق، لذا قد تحتاج بعد أول محاولة فتح إلى إعدادات النظام ثم الخصوصية والأمان ثم «فتح على أي حال»."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Cutawan وسيلة مجانية ومفتوحة المصدر لتقطيع الفيديوهات الطويلة إلى مقاطع عمودية مترجمة نصيًا على حاسوبك، مع خيارات كلام محلية ومزوّدي ذكاء اصطناعي من اختيارك. في المقابل يحتاج البحث عن المقاطع إلى اتصال ذكاء اصطناعي يتلقى النصوص المفرّغة ولقطات العيّنة، وإصدار Mac غير موقّع ومخصص لـ Apple Silicon، ولم تُوجد صفحة سياسة خصوصية، ولم يُختبر هنا أي ادعاء عن الجودة أو التشغيل المحلي. يناسب المبدعين الذين يقبلون إصدارًا غير موقّع ويتحققون مما يتلقاه اتصالهم؛ ومن يحتاج سير عمل دون اتصال بالكامل فليجرّب نقطة نهاية محلية أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع](https://cutawan.xyz) - وصف المنتج وروابط التنزيل، رُوجع في 25 ديسمبر 2026.",
          "[README والمستودع](https://github.com/JeremySNR/cutawan) - الإعداد وخيارات الاتصال والأسئلة الشائعة والترخيص وملاحظات التوقيع، رُوجعت في 25 ديسمبر 2026.",
          "[الإصدار v0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - التاريخ والملاحظات وقائمة الملفات، رُوجع في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AutoClip](/ar/power-local-llm/autoclip-review) - تطبيق سطح مكتب يقطّع الفيديوهات الطويلة إلى مقاطع مترجمة نصيًا.",
          "[مراجعة Short Video Factory](/ar/power-local-llm/short-video-factory-review) - فيديوهات قصيرة من أمر نصي ومقاطعك.",
          "[مراجعة FunClip](/ar/power-local-llm/funclip-review) - قص الفيديو والصوت بـ FunASR ونموذج لغوي.",
          "[مراجعة OpenChatCut](/ar/power-local-llm/openchatcut-review) - محرر فيديو بالذكاء الاصطناعي بخط زمني متعدد المسارات.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) - الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Image & Video Generation",
    "title": "Cutawan 点评：自选 AI 连接的桌面剪辑工具",
    "seoTitle": "Cutawan：需要自备 AI 连接的桌面切片工具",
    "intro": "Cutawan 是一款面向 Windows、macOS 和 Linux 的免费桌面应用，可把长视频剪成带字幕的竖屏短片，以 MIT 许可开源发布。本点评依据其官网、README 以及 2026 年 12 月 9 日发布的 v0.16.1 版本，核查日期为 2026 年 12 月 25 日。PromptQuorum 没有安装或测试过它。",
    "metaDescription": "Cutawan 在桌面上把长视频剪成带字幕的短片。用 AI 找片段需要 ChatGPT 登录、API 密钥或 OpenRouter。了解限制与替代方案。",
    "twitterDescription": "Cutawan 在桌面上把长视频剪成带字幕的短片。用 AI 找片段需要 ChatGPT 登录、API 密钥或 OpenRouter。了解限制与替代方案。",
    "audience": "想在自己电脑上把播客、直播和访谈剪成短片，并想了解哪些在本地运行、哪些会发给 AI 服务商、哪些安装包未签名的创作者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Cutawan 点评",
    "targetKeywords": [
      "cutawan 点评",
      "opus clip 开源替代",
      "免费桌面切片工具",
      "cutawan 下载",
      "ai 找片段 ollama lm studio",
      "整段视频加字幕 离线"
    ],
    "leadAnswerBlock": "**Cutawan（版本 0.16.1，2026 年 12 月 9 日发布）是面向 Windows、macOS（Apple Silicon）和 Linux 的免费 MIT 许可桌面应用；据其 README，它能在长视频中找出短片段并烧录字幕。** **找片段使用你选择的 AI 连接，如 ChatGPT 登录、兼容 OpenAI 的端点或 OpenRouter；只有整段视频加字幕不需要 AI 连接。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Cutawan 能做到不向 AI 服务商发送任何内容吗？",
        "answer": "部分可以。据 README，“Local captions only”不需要 AI 连接，语音可以在本地 Whisper 服务器上运行。找片段会把文字稿和抽样画面发给你设置的连接，但 README 称不会上传完整视频。",
        "bullets": [
          "可在 Windows（安装包）、macOS（仅 Apple Silicon）和 Linux（AppImage）上运行。",
          "免费，MIT 许可；据 README 无水印、无按分钟计费的额度。",
          "据 README 常见问题，OpenAI 基础 URL 可指向 Azure OpenAI、Groq、LM Studio、Ollama 或任何带 /v1/chat/completions 的端点。",
          "据 README，Mac 版未签名也未公证，Intel Mac 没有安装包。"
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
        "label": "安装 Cutawan 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Cutawan 是什么？",
        "anchor": "what-is-cutawan"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "我们未能核实的内容",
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
            "text": "Cutawan 是一款免费的开源桌面应用，借助你选择的 AI 连接把长视频剪成带字幕的竖屏短片。"
          },
          {
            "type": "plain-terms",
            "text": "导入视频或粘贴链接，选择“找片段”或“整段视频加字幕”，调整结果后导出 MP4；哪些内容会离开你的电脑，取决于你选的连接。"
          }
        ],
        "items": [
          "维护情况：0.16.1 版本于 2026 年 12 月 9 日发布，在本点评之前三个月内，因此不适用停更警告。",
          "许可：MIT；README 称无水印、无按分钟计费的额度。",
          "AI 连接：ChatGPT 登录（测试版，经 Codex）、兼容 OpenAI 的 API 密钥、OpenRouter，或仅本地字幕。",
          "签名：据 README，Mac 版没有 Apple Developer ID 签名也未公证，macOS 可能需要选择“仍要打开”。",
          "依据：官网、README 和发布页，阅读于 2026 年 12 月 25 日，未做实际测试。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测量过 Cutawan。下文关于片段质量、速度和隐私的说法均来自开发方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Cutawan 之前",
        "content": "**Cutawan 不是纯离线工具：找片段需要你自己设置的 AI 连接，文字稿和抽样画面会发给该服务商。**",
        "items": [
          "页面没有突出的信息：据 [README](https://github.com/JeremySNR/cutawan)，分析会把文字稿和抽样画面发给你选择的连接；LM Studio 或 Ollama 这类本地端点可通过 OpenAI 基础 URL 设置使用。",
          "已知限制：据 [README](https://github.com/JeremySNR/cutawan)，Mac 下载仅支持 Apple Silicon，且未签名也未公证；Intel Mac 没有安装包。",
          "注意：ChatGPT 登录路线被描述为测试版集成，需要已登录的 Codex CLI 和 Python 3.10 或更高版本；据 README，配音会把文本发给 OpenAI 或 OpenRouter 的语音服务。",
          "替代方案：[AutoClip](/zh/power-local-llm/autoclip-review)、[Short Video Factory](/zh/power-local-llm/short-video-factory-review) 或 [FunClip](/zh/power-local-llm/funclip-review)。",
          "本页补充的内容：把本地部分与外发部分分开，并把各平台的版本和未签名版本的事实集中在一处。"
        ],
        "note": "阅读于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 Cutawan。"
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "Cutawan 是什么？",
        "content": [
          "**Cutawan 是一款桌面视频应用，可在长视频中找出短片段，并导出为带字幕的竖屏短片。** 官网和 README 把它描述为订阅制切片服务的免费替代品；代码位于 [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan)。",
          "你导入本地文件或粘贴链接，然后让 AI 推荐片段，或把整段视频做成一个带字幕的竖屏成片。README 还列出自动缩放、跟随说话人的构图、17 种字幕样式、字幕翻译、AI 配音，以及导出到 Premiere Pro、DaVinci Resolve 和 Final Cut Pro 的时间线。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Cutawan 可从官网链接的项目 GitHub 发布页免费下载，提供 Windows 安装包、macOS DMG 和 Linux AppImage。**"
        ],
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
          {
            "系统": "Windows",
            "下载": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "系统": "macOS（Apple Silicon）",
            "下载": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "系统": "Linux（AppImage）",
            "下载": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "系统": "官网",
            "下载": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "系统": "源代码",
            "下载": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "所核查的版本：0.16.1，据 GitHub 发布页于 2026 年 12 月 9 日发布，是核查时的最新上游更新。发布说明提到通过 Realtime API 的 OpenAI 配音以及更小的安装包。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**Cutawan 需要受支持的操作系统；用 AI 找片段还需要服务商的账号或 API 密钥；来源没有给出内存或磁盘数字。**"
        ],
        "columns": [
          "项目",
          "来源的说法"
        ],
        "rows": [
          {
            "项目": "Windows",
            "来源的说法": "安装包 .exe；版本未写"
          },
          {
            "项目": "macOS",
            "来源的说法": "仅 Apple Silicon（M1 及以上）；未公证"
          },
          {
            "项目": "Linux",
            "来源的说法": "AppImage；发行版未写"
          },
          {
            "项目": "AI 连接",
            "来源的说法": "ChatGPT 登录、API 密钥或 OpenRouter"
          },
          {
            "项目": "Codex 路线",
            "来源的说法": "已登录的 Codex CLI 和 Python 3.10+"
          },
          {
            "项目": "GPU",
            "来源的说法": "非必需；NVENC 可选"
          }
        ],
        "note": "所读来源没有说明长视频所需的内存、磁盘或 CPU。"
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下每一项都来自 README 或官网，均未经测试。**"
        ],
        "items": [
          "**两种模式。** “Find viral clips”推荐带评分的片段；“Caption whole video”返回一个带字幕的竖屏成片。",
          "**本地语音与说话人检测。** 据 README，语音可在本地 Whisper 服务器上运行，说话人检测通过 ONNX Runtime 在设备上运行。",
          "**剪辑工具。** 自动缩放、去除口头语和停顿、17 种字幕样式、叠加标志，以及带实时预览的裁剪编辑器。",
          "**翻译与配音。** 字幕可翻译并用 AI 声音配音；据 README，配音会把文本发给 OpenAI 或 OpenRouter。",
          "**导出。** 烧录字幕的 MP4 文件，或用于 Premiere Pro、DaVinci Resolve 和 Final Cut Pro 的时间线。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 [README](https://github.com/JeremySNR/cutawan)，你的素材留在你的电脑上，分析只把文字稿和抽样画面（而非完整视频）发给你选择的 AI 连接。** 语音转写可在本地运行；据 README，ChatGPT 路线使用本地的 faster-whisper。",
          "使用 ChatGPT 登录、兼容 OpenAI 的密钥或 OpenRouter 时，文字稿和画面会按该服务商自己的条款发送给它。使用 LM Studio 或 Ollama 这类本地端点时，README 表示它们可以留在你的电脑上。配音会把文本发给云端语音服务。README 称应用会检查更新，本点评在官网上没有找到隐私政策页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发方的说法，不是审计结果。PromptQuorum 没有检查应用的网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**播客主、主播和访谈者**：想在自己电脑上不订阅就剪出短片。",
          "**注重隐私的创作者**：愿意把应用指向本地端点和本地 Whisper 服务器，并核实发出了什么。",
          "**能接受未签名 Mac 版的人**（Apple Silicon），并能在系统设置中放行。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**片段质量。** README 对开头吸引力和评分有说法；PromptQuorum 没有生成片段，也没有找到基准测试。",
          "**纯本地运行。** 用 Ollama 或 LM Studio 的完全本地配置能否给出可用的片段建议，未经测试。",
          "**硬件要求。** 来源没有给出长视频所需的内存或磁盘。",
          "**网络行为。** PromptQuorum 没有检查流量，也没有离线测试应用。",
          "**隐私政策。** 官网上没有找到隐私政策页面。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[AutoClip](/zh/power-local-llm/autoclip-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "用本地或云端模型把长视频剪成带字幕短片的桌面应用"
          },
          {
            "应用": "[Short Video Factory](/zh/power-local-llm/short-video-factory-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "用提示词和你的素材生成带脚本、配音和字幕的短视频"
          },
          {
            "应用": "[FunClip](/zh/power-local-llm/funclip-review)",
            "平台": "网页界面，自托管",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "用 FunASR 转写和大语言模型剪切视频与音频"
          }
        ],
        "note": "请在各应用自己的页面核对当前平台和许可；它们均未与 Cutawan 对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Cutawan 能配合本地模型使用吗？",
            "a": "README 常见问题称，OpenAI 基础 URL 设置可指向 LM Studio、Ollama 或任何带 /v1/chat/completions 的端点，语音可使用本地 Whisper 服务器。PromptQuorum 没有测试本地配置。"
          },
          {
            "q": "会上传整段视频吗？",
            "a": "README 称不会上传完整视频；分析会把文字稿和抽样画面发给你选择的连接。配音会把文本发给语音服务。"
          },
          {
            "q": "为什么 macOS 会弹出警告？",
            "a": "据 README，Mac 版没有 Apple Developer ID 签名，也未公证，所以第一次尝试打开后，可能需要到“系统设置”的“隐私与安全性”中选择“仍要打开”。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Cutawan 是一种免费、开源的方式，可在你自己的电脑上把长视频剪成带字幕的竖屏短片，提供本地语音选项和可自选的 AI 服务商。但找片段需要一个会收到文字稿和抽样画面的 AI 连接，Mac 版未签名且仅限 Apple Silicon，没有找到隐私政策页面，其质量和本地运行方面的说法在此均未经测试。它适合能接受未签名安装包并会核查所选连接收到什么的创作者；需要完全离线流程的人应先测试本地端点。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官网](https://cutawan.xyz) - 产品介绍和下载链接，核查于 2026 年 12 月 25 日。",
          "[README 与代码仓库](https://github.com/JeremySNR/cutawan) - 设置、连接选项、常见问题、许可和签名说明，核查于 2026 年 12 月 25 日。",
          "[v0.16.1 发布页](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - 发布日期、说明和文件列表，核查于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AutoClip 点评](/zh/power-local-llm/autoclip-review) - 把长视频剪成带字幕短片的桌面应用。",
          "[Short Video Factory 点评](/zh/power-local-llm/short-video-factory-review) - 用提示词和你的素材生成短视频。",
          "[FunClip 点评](/zh/power-local-llm/funclip-review) - 用 FunASR 和大语言模型剪切视频与音频。",
          "[OpenChatCut 点评](/zh/power-local-llm/openchatcut-review) - 带多轨时间线的 AI 视频编辑器。",
          "[本地 AI 软件目录](/zh/directory) - 本地 AI 工具的完整目录。"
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
    "theme": "Image & Video Generation",
    "title": "Cutawan 리뷰: 직접 고른 AI 연결을 쓰는 데스크톱 클립 제작 도구",
    "seoTitle": "Cutawan: AI 연결을 직접 마련하는 클립 제작 도구",
    "intro": "Cutawan은 Windows, macOS, Linux용 무료 데스크톱 앱으로, 긴 영상을 자막이 들어간 세로형 클립으로 만들어 줍니다. 라이선스는 MIT인 오픈소스입니다. 이 리뷰는 공식 웹사이트, README, 2026년 12월 9일 공개된 v0.16.1 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Cutawan은 긴 영상을 데스크톱에서 자막이 들어간 클립으로 잘라 줍니다. AI 클립 찾기에는 ChatGPT 로그인, API 키, OpenRouter 중 하나가 필요합니다.",
    "twitterDescription": "Cutawan은 긴 영상을 데스크톱에서 자막이 들어간 클립으로 잘라 줍니다. AI 클립 찾기에는 ChatGPT 로그인, API 키, OpenRouter 중 하나가 필요합니다.",
    "audience": "팟캐스트, 방송, 인터뷰를 자기 컴퓨터에서 짧은 클립으로 자르고 싶고, 무엇이 로컬에서 돌고 무엇이 AI 제공업체로 전송되며 어떤 빌드가 서명되지 않았는지 알고 싶은 제작자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Cutawan 리뷰",
    "targetKeywords": [
      "cutawan 리뷰",
      "opus clip 오픈소스 대안",
      "무료 클립 제작 데스크톱",
      "cutawan 다운로드",
      "ai 클립 찾기 ollama lm studio",
      "영상 전체 자막 오프라인"
    ],
    "leadAnswerBlock": "**Cutawan(버전 0.16.1, 2026년 12월 9일 공개)은 Windows, macOS(Apple Silicon), Linux용 무료 MIT 라이선스 데스크톱 앱으로, README에 따르면 긴 영상에서 짧은 클립을 찾아 자막을 입혀 줍니다.** **클립 찾기는 ChatGPT 로그인, OpenAI 호환 엔드포인트, OpenRouter 등 직접 고른 AI 연결을 사용하며, 영상 전체 자막 기능만 AI 연결이 필요 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Cutawan은 AI 제공업체에 아무것도 보내지 않고 쓸 수 있습니까?",
        "answer": "일부는 가능합니다. README에 따르면 \"Local captions only\"는 AI 연결이 필요 없고, 음성은 로컬 Whisper 서버에서 처리할 수 있습니다. 클립 찾기는 설정한 연결로 대본과 샘플 프레임을 보내지만, README는 전체 영상은 업로드되지 않는다고 합니다.",
        "bullets": [
          "Windows(설치 파일), macOS(Apple Silicon만), Linux(AppImage)에서 실행됩니다.",
          "무료이며 MIT 라이선스입니다. README에 따르면 워터마크도 분 단위 크레딧도 없습니다.",
          "README FAQ에 따르면 OpenAI 기본 URL은 Azure OpenAI, Groq, LM Studio, Ollama, /v1/chat/completions가 있는 모든 엔드포인트를 가리킬 수 있습니다.",
          "README에 따르면 Mac 빌드는 서명도 공증도 되어 있지 않고, Intel Mac용 설치 파일은 없습니다."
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
        "label": "Cutawan 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Cutawan란?",
        "anchor": "what-is-cutawan"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "Cutawan은 직접 고른 AI 연결로 긴 영상을 자막이 들어간 세로형 클립으로 자르는 무료 오픈소스 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "영상을 가져오거나 링크를 붙여 넣고 \"클립 찾기\"나 \"영상 전체 자막\"을 고른 뒤 결과를 조정해 MP4로 내보냅니다. 컴퓨터 밖으로 나가는 것은 선택한 연결에 따라 달라집니다."
          }
        ],
        "items": [
          "유지 관리: 0.16.1 버전이 2026년 12월 9일에 공개되어 이 리뷰 기준 3개월 이내이므로 방치 프로젝트 경고는 적용되지 않습니다.",
          "라이선스: MIT이며 README에 따르면 워터마크와 분 단위 크레딧이 없습니다.",
          "AI 연결: ChatGPT 로그인(베타, Codex 경유), OpenAI 호환 API 키, OpenRouter, 또는 로컬 자막만.",
          "서명: README에 따르면 Mac 빌드는 Apple Developer ID로 서명되거나 공증되지 않아 macOS에서 \"그래도 열기\"가 필요할 수 있습니다.",
          "근거: 공식 웹사이트, README, 릴리스 페이지를 2026년 12월 25일에 읽었으며 직접 테스트는 하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Cutawan을 설치, 실행, 측정하지 않았습니다. 아래의 클립 품질, 속도, 개인정보 관련 서술은 개발 측의 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Cutawan 설치하기 전에",
        "content": "**Cutawan은 오프라인 전용 도구가 아닙니다. 클립 찾기에는 직접 설정하는 AI 연결이 필요하고, 대본과 샘플 프레임이 그 제공업체로 갑니다.**",
        "items": [
          "페이지가 앞세우지 않는 점: [README](https://github.com/JeremySNR/cutawan)에 따르면 분석은 대본과 샘플 프레임을 선택한 연결로 보냅니다. LM Studio나 Ollama 같은 로컬 엔드포인트는 OpenAI 기본 URL 설정으로 쓸 수 있습니다.",
          "알려진 제한: [README](https://github.com/JeremySNR/cutawan)에 따르면 Mac 다운로드는 Apple Silicon만 지원하며 서명도 공증도 되어 있지 않습니다. Intel Mac용 설치 파일은 없습니다.",
          "주의: ChatGPT 로그인 경로는 로그인된 Codex CLI와 Python 3.10 이상이 필요한 베타 연동으로 설명됩니다. README에 따르면 더빙은 OpenAI나 OpenRouter의 음성 서비스로 텍스트를 보냅니다.",
          "대안: [AutoClip](/ko/power-local-llm/autoclip-review), [Short Video Factory](/ko/power-local-llm/short-video-factory-review), [FunClip](/ko/power-local-llm/funclip-review).",
          "이 페이지가 더하는 것: 로컬 부분과 외부로 전송되는 부분, 플랫폼별 빌드, 서명되지 않은 빌드 관련 사실을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 읽음. PromptQuorum은 Cutawan을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-cutawan",
        "title": "Cutawan란?",
        "content": [
          "**Cutawan은 긴 영상에서 짧은 장면을 찾아 자막이 들어간 세로형 클립으로 내보내는 데스크톱 영상 앱입니다.** 공식 웹사이트와 README는 구독형 클립 서비스의 무료 대안으로 소개하며, 코드는 [JeremySNR/cutawan](https://github.com/JeremySNR/cutawan)에 있습니다.",
          "로컬 파일을 가져오거나 링크를 붙여 넣은 뒤, AI가 클립을 제안하게 하거나 영상 전체를 하나의 세로형 편집으로 자막 처리합니다. README에는 자동 줌, 말하는 사람에 맞춘 프레이밍, 17가지 자막 스타일, 자막 번역, AI 음성 더빙, Premiere Pro, DaVinci Resolve, Final Cut Pro용 타임라인 내보내기도 나옵니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Cutawan은 공식 웹사이트에서 링크한 프로젝트의 GitHub 릴리스 페이지에서 무료로 내려받을 수 있으며, Windows 설치 파일, macOS DMG, Linux AppImage가 있습니다.**"
        ],
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
          {
            "시스템": "Windows",
            "다운로드": "[Cutawan-Setup-0.16.1.exe](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (209 MB)"
          },
          {
            "시스템": "macOS (Apple Silicon)",
            "다운로드": "[Cutawan-0.16.1-arm64.dmg](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (186 MB)"
          },
          {
            "시스템": "Linux (AppImage)",
            "다운로드": "[Cutawan-0.16.1.AppImage](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) (214 MB)"
          },
          {
            "시스템": "웹사이트",
            "다운로드": "[cutawan.xyz](https://cutawan.xyz)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) (MIT)"
          }
        ],
        "note": "확인한 버전: 0.16.1. GitHub 릴리스 페이지에 따르면 2026년 12월 9일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 릴리스 노트에는 Realtime API를 쓰는 OpenAI 더빙과 더 작아진 빌드가 언급됩니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**Cutawan에는 지원되는 운영체제가 필요하고, AI로 클립을 찾으려면 제공업체의 계정이나 API 키가 필요합니다. 메모리나 디스크 수치는 출처에 없습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Windows",
            "출처의 설명": "설치 파일 .exe, 버전 미기재"
          },
          {
            "항목": "macOS",
            "출처의 설명": "Apple Silicon(M1 이상)만, 공증 없음"
          },
          {
            "항목": "Linux",
            "출처의 설명": "AppImage, 배포판 미기재"
          },
          {
            "항목": "AI 연결",
            "출처의 설명": "ChatGPT 로그인, API 키, OpenRouter"
          },
          {
            "항목": "Codex 경로",
            "출처의 설명": "로그인된 Codex CLI와 Python 3.10+"
          },
          {
            "항목": "GPU",
            "출처의 설명": "필수 아님, NVENC는 선택"
          }
        ],
        "note": "읽은 출처에는 긴 영상에 필요한 메모리, 디스크, CPU 요구 사항이 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 README 또는 공식 웹사이트에 근거하며 어느 것도 테스트하지 않았습니다.**"
        ],
        "items": [
          "**두 가지 모드.** \"Find viral clips\"는 점수와 함께 장면을 제안하고, \"Caption whole video\"는 자막이 들어간 세로형 편집 하나를 돌려줍니다.",
          "**로컬 음성과 화자 감지.** README에 따르면 음성은 로컬 Whisper 서버에서 처리할 수 있고, 화자 감지는 ONNX Runtime으로 기기에서 실행됩니다.",
          "**편집 도구.** 자동 줌, 군더더기 말과 공백 제거, 17가지 자막 스타일, 로고 오버레이, 실시간 미리보기가 있는 트림 편집기.",
          "**번역과 더빙.** 자막을 번역하고 AI 음성으로 더빙할 수 있으며, README에 따르면 더빙은 OpenAI나 OpenRouter로 텍스트를 보냅니다.",
          "**내보내기.** 자막이 입혀진 MP4, 또는 Premiere Pro, DaVinci Resolve, Final Cut Pro용 타임라인."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**[README](https://github.com/JeremySNR/cutawan)에 따르면 영상은 내 컴퓨터에 남고, 분석은 전체 영상이 아니라 대본과 샘플 프레임을 선택한 AI 연결로 보냅니다.** 음성 전사는 로컬에서 실행할 수 있으며, README에 따르면 ChatGPT 경로는 로컬 faster-whisper를 씁니다.",
          "ChatGPT 로그인, OpenAI 호환 키, OpenRouter를 쓰면 대본과 프레임이 해당 제공업체의 약관에 따라 전송됩니다. LM Studio나 Ollama 같은 로컬 엔드포인트라면 README에 따르면 내 컴퓨터에 머물 수 있습니다. 더빙은 클라우드 음성 서비스로 텍스트를 보냅니다. README는 앱이 업데이트를 확인한다고 하며, 이 리뷰는 공식 웹사이트에서 개인정보 처리방침 페이지를 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이것은 개발 측의 설명이며 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**팟캐스터, 스트리머, 인터뷰어**로, 구독 없이 자기 컴퓨터에서 짧은 클립을 자르고 싶은 사람.",
          "**개인정보를 중시하는 제작자**로, 로컬 엔드포인트와 로컬 Whisper 서버를 지정하고 무엇이 전송되는지 확인할 수 있는 사람.",
          "**서명되지 않은 Mac 빌드를 받아들일 수 있는 사람**(Apple Silicon)으로 시스템 설정에서 허용할 수 있는 사람."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**클립 품질.** README는 훅과 점수에 대해 주장하지만 PromptQuorum은 클립을 만들지 않았고 벤치마크도 찾지 못했습니다.",
          "**완전 로컬 운영.** Ollama나 LM Studio로 구성한 완전 로컬 환경에서 쓸 만한 클립 제안이 나오는지는 테스트하지 않았습니다.",
          "**하드웨어 요구 사항.** 출처에는 긴 영상에 필요한 메모리나 디스크가 없습니다.",
          "**네트워크 동작.** 트래픽을 조사하지 않았고 오프라인 동작도 테스트하지 않았습니다.",
          "**개인정보 처리방침.** 공식 웹사이트에서 개인정보 처리방침 페이지를 찾지 못했습니다."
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[AutoClip](/ko/power-local-llm/autoclip-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "긴 영상을 로컬 또는 클라우드 모델로 자막이 들어간 클립으로 자르는 데스크톱 앱"
          },
          {
            "앱": "[Short Video Factory](/ko/power-local-llm/short-video-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "프롬프트와 내 클립으로 대본, 내레이션, 자막이 있는 짧은 영상을 만듭니다"
          },
          {
            "앱": "[FunClip](/ko/power-local-llm/funclip-review)",
            "플랫폼": "웹 화면, 자체 호스팅",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "FunASR 전사와 LLM으로 영상과 오디오를 자릅니다"
          }
        ],
        "note": "현재 지원 플랫폼과 라이선스는 각 앱의 공식 페이지에서 확인하세요. Cutawan과 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Cutawan은 로컬 모델과 함께 쓸 수 있습니까?",
            "a": "README FAQ에 따르면 OpenAI 기본 URL 설정은 LM Studio, Ollama, /v1/chat/completions가 있는 모든 엔드포인트를 가리킬 수 있고, 음성은 로컬 Whisper 서버를 쓸 수 있습니다. PromptQuorum은 로컬 구성을 테스트하지 않았습니다."
          },
          {
            "q": "영상 전체가 업로드됩니까?",
            "a": "README는 전체 영상은 업로드되지 않는다고 합니다. 분석은 대본과 샘플 프레임을 선택한 연결로 보내고, 더빙은 텍스트를 음성 서비스로 보냅니다."
          },
          {
            "q": "macOS가 왜 경고를 띄웁니까?",
            "a": "README에 따르면 Mac 빌드는 Apple Developer ID로 서명되거나 공증되지 않았으므로, 처음 열어 본 뒤 시스템 설정의 개인정보 보호 및 보안에서 \"그래도 열기\"를 선택해야 할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Cutawan은 긴 영상을 내 컴퓨터에서 자막이 들어간 세로형 클립으로 자르는 무료 오픈소스 방법으로, 로컬 음성 옵션과 AI 제공업체 선택권이 있습니다. 반면 클립 찾기에는 대본과 샘플 프레임을 받는 AI 연결이 필요하고, Mac 빌드는 서명되지 않았으며 Apple Silicon 전용이고, 개인정보 처리방침 페이지는 찾지 못했으며, 품질과 로컬 구성에 관한 주장은 여기서 테스트하지 않았습니다. 서명되지 않은 빌드를 받아들이고 선택한 연결이 무엇을 받는지 확인할 제작자에게 맞고, 완전한 오프라인 작업이 필요하다면 먼저 로컬 엔드포인트를 시험해 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 웹사이트](https://cutawan.xyz) - 제품 설명과 다운로드 링크, 2026년 12월 25일 확인.",
          "[README와 저장소](https://github.com/JeremySNR/cutawan) - 설정, 연결 옵션, FAQ, 라이선스, 서명 안내, 2026년 12월 25일 확인.",
          "[릴리스 v0.16.1](https://github.com/JeremySNR/cutawan/releases/tag/v0.16.1) - 공개일, 노트, 파일 목록, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AutoClip 리뷰](/ko/power-local-llm/autoclip-review) - 긴 영상을 자막이 들어간 클립으로 자르는 데스크톱 앱.",
          "[Short Video Factory 리뷰](/ko/power-local-llm/short-video-factory-review) - 프롬프트와 내 클립으로 만드는 짧은 영상.",
          "[FunClip 리뷰](/ko/power-local-llm/funclip-review) - FunASR과 LLM으로 영상과 오디오 자르기.",
          "[OpenChatCut 리뷰](/ko/power-local-llm/openchatcut-review) - 멀티트랙 타임라인을 갖춘 AI 영상 편집기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) - 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  },
}
