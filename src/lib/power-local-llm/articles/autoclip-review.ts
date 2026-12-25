// AutoClip Review: open-source desktop clipper (long video to short clips), by zhouxiaoka
// Slug: autoclip-review. Sources read 2026-12-25 (no hands-on testing): autoclip.tv (home, llms.txt, llms-full.txt), README, docs/PRIVACY.en.md
// (last updated 2026-12-19; the policy calls itself a template draft), docs/DOCKER.en.md, release v1.8.2, issues #96 and #1375 of zhouxiaoka/autoclip.
// Software is free (MIT); no dollar prices in the text. The ¥ cost figure is the maker's own recorded run and is left out of the page.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://autoclip.tv/",
    "nugget": {
      "angle": "analytics on by default",
      "fact": "The privacy policy says anonymous usage analytics (PostHog, United States) are currently enabled and crash reports (Sentry) are on by default; both can be switched off under Settings, App.",
      "sourceUrl": "https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "AutoClip: Analytics Start On, What to Check First",
    "seoTitle": "AutoClip: Analytics Start On, What to Check First",
    "intro": "[AutoClip](https://autoclip.tv/en/) is a free, MIT-licensed desktop app by the developer zhouxiaoka that turns a long video into short clips with captions, covers and post text. According to the project, cutting and rendering run on your computer while the language model can be a cloud service or a local one. This review is based on the official website, the repository and its privacy policy; PromptQuorum has not installed or tested AutoClip.",
    "metaDescription": "AutoClip cuts video on your own computer, but usage statistics and crash reports start switched on. Cloud models get your subtitle text unless local.",
    "twitterDescription": "AutoClip turns long videos into short clips on your computer. Check the analytics switches, what cloud models receive and the unsigned Windows build.",
    "audience": "Creators, teachers and developers with long interviews, podcasts or courses who want short clips and need to know what leaves their computer and what the installer needs.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip review",
      "autoclip ai video clipper",
      "autoclip local ollama",
      "autoclip privacy",
      "autoclip download",
      "opusclip alternative open source"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip is a free, open-source app that cuts long videos into short clips on your own computer.** **The point to check first: anonymous usage statistics and crash reports start switched on, and a cloud model receives your subtitle text.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does AutoClip upload my video?",
        "answer": "Per the project, editing and rendering stay local. A cloud model receives the subtitles and copy, optional vision features send sampled frames, and cloud transcription sends audio.",
        "bullets": [
          "Ollama or LM Studio can do the analysis locally.",
          "Local Whisper or SenseVoice can transcribe.",
          "Clips are uploaded only when you choose to publish."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is AutoClip?",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "AutoClip is a desktop app that finds moments in a long video and exports them as captioned short clips."
          },
          {
            "type": "plain-terms",
            "text": "You paste a link or choose a file, pick the platforms and the app prepares clips, covers and text for you to check and post."
          }
        ],
        "items": [
          "License: MIT; the software is free, cloud model providers bill their own usage.",
          "Version 1.8.2, released on 23 December 2026; commits followed on 25 December 2026.",
          "Installers for Apple Silicon Macs (macOS 13 or later) and 64-bit Windows 10 or 11.",
          "Anonymous analytics and crash reports can be turned off in Settings.",
          "The Windows installer is not code-signed."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official website, repository and privacy policy, read on 25 December 2026. PromptQuorum has not installed or tested AutoClip."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install AutoClip",
        "content": "**Decide which model does the analysis and check the privacy switches before you add your first video.**",
        "items": [
          "Data: the [privacy policy](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md) says anonymous usage analytics go to PostHog on United States servers and are currently enabled, and crash reports to Sentry are on by default. Both have switches under Settings, App. The policy calls itself a template draft.",
          "Cloud models: with a cloud provider, the relevant subtitles and copy are sent to it, sampled frames if you enable a vision model and audio if you use cloud transcription. Use Ollama or LM Studio with local transcription to avoid this.",
          "Platforms: there is no Intel Mac installer; Linux and Intel Macs use [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md). The Windows build is [not code-signed yet](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md), so SmartScreen warns once.",
          "Rights: check that you may download and reuse a video before you clip it, and review every clip for context and caption errors.",
          "Known issue: an open report says the on-screen title field [removes spaces between words](https://github.com/zhouxiaoka/autoclip/issues/1375)."
        ],
        "note": "Version and issue status were read on 25 December 2026 and can change."
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "What Is AutoClip?",
        "content": [
          "**AutoClip reads the transcript of a long video, picks complete moments, frames the speaker and writes captions for each platform.** Targets named by the project include TikTok, Reels, YouTube Shorts, Douyin, Xiaohongshu and Bilibili.",
          "The code is in [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip). Alongside the desktop app there is a command line tool, an MCP server for AI agents and a Docker web version."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the desktop app from the [official website](https://autoclip.tv/en/) or the [latest GitHub release](https://github.com/zhouxiaoka/autoclip/releases/latest).**"
        ],
        "columns": [
          "System",
          "How to get it"
        ],
        "rows": [
          {
            "System": "macOS (Apple Silicon, 13 or later)",
            "How to get it": "[.dmg download](https://github.com/zhouxiaoka/autoclip/releases/latest) or Homebrew: brew install --cask autoclip"
          },
          {
            "System": "Windows 10 or 11 (x64)",
            "How to get it": "[.exe installer](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "System": "Linux, Intel Mac, server",
            "How to get it": "[Docker setup](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md), terminal required"
          },
          {
            "System": "AI agents and scripts",
            "How to get it": "Command line or MCP server: uvx autoclip-mcp"
          },
          {
            "System": "Website",
            "How to get it": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "System": "Privacy policy",
            "How to get it": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "System": "Source code",
            "How to get it": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "Version reviewed: 1.8.2, published on 23 December 2026; latest commit seen on 25 December 2026. The installers bundle Python and FFmpeg and are about 211 MB (macOS) and 217 MB (Windows) according to the website."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**These points come from the project pages and have not been tested.**"
        ],
        "items": [
          "**Sources.** YouTube links, Bilibili links or local files.",
          "**Captions.** Uses the creator's subtitles first, otherwise local Whisper or SenseVoice, or a cloud speech service you configure.",
          "**Models.** Your own key for providers such as Qwen, DeepSeek, GPT or Gemini, or local Ollama and LM Studio.",
          "**Output.** Video, cover, title, description, tags and a ZIP per clip, plus timeline exports for video editors.",
          "**Editing.** A built-in editor, hundreds of visual templates and a style copying feature.",
          "**Publishing.** Optional posting through your own Bilibili or Upload-Post account."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Runs as",
          "License",
          "When it fits better"
        ],
        "rows": [
          {
            "Tool": "[OpenShorts](/power-local-llm/openshorts-review)",
            "Runs as": "Web, Docker",
            "License": "MIT",
            "When it fits better": "You want a clip maker with a hosted option as well as self-hosting"
          },
          {
            "Tool": "[FunClip](/power-local-llm/funclip-review)",
            "Runs as": "Web UI",
            "License": "MIT",
            "When it fits better": "You want a self-hosted tool built on FunASR transcription"
          },
          {
            "Tool": "[Short Video Factory](/power-local-llm/short-video-factory-review)",
            "Runs as": "Windows, Mac, Linux",
            "License": "AGPL-3.0",
            "When it fits better": "You want to build short videos from your own material and a script"
          }
        ],
        "note": "Check current platforms and licenses on each project page; none of these was compared by testing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is AutoClip really free?",
            "a": "The software is free under the MIT license. Cloud models, speech services and publishing services charge for their own use."
          },
          {
            "q": "Can it run fully offline?",
            "a": "The project says Ollama or LM Studio with local transcription keeps processing on your machine. Downloading a video from a link still needs the internet."
          },
          {
            "q": "Why does Windows warn me on first start?",
            "a": "The Windows installer is not code-signed yet, so SmartScreen asks you to confirm. Download it only from the official release page."
          },
          {
            "q": "How long does a video take?",
            "a": "It depends on your computer, the model and whether subtitles exist. The maker publishes its own sample runs; we did not measure any."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AutoClip suits people who have long talking videos, want clips without a monthly subscription and are willing to choose a model and switch off statistics if they prefer. Skip it for now if you need an Intel Mac or a signed Windows installer, and check every clip before posting."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[AutoClip website](https://autoclip.tv/) and [its product brief](https://autoclip.tv/llms-full.txt), read 25 December 2026.",
          "[Privacy policy](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), last updated 19 December 2026, read 25 December 2026.",
          "[GitHub repository](https://github.com/zhouxiaoka/autoclip): README, Docker guide, release 1.8.2 and issue 1375, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenShorts Review](/power-local-llm/openshorts-review) — clip maker with self-hosted and hosted use.",
          "[FunClip Review](/power-local-llm/funclip-review) — transcription-based clipping.",
          "[Short Video Factory Review](/power-local-llm/short-video-factory-review) — short videos from your own material.",
          "[Local AI Software Directory](/directory) — the full list of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "AutoClip: Analytics Start On, What to Check First",
      "description": "AutoClip cuts video on your own computer, but usage statistics and crash reports start switched on. Cloud models get your subtitle text unless local.",
      "url": "https://www.promptquorum.com/power-local-llm/autoclip-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Creators who cut short clips from long videos"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "AutoClip",
          "url": "https://autoclip.tv/",
          "operatingSystem": "macOS, Windows",
          "softwareVersion": "1.8.2",
          "license": "https://opensource.org/license/mit"
        },
        {
          "@type": "Thing",
          "name": "Video clipping"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/autoclip-review"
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
          "name": "AutoClip Review",
          "item": "https://www.promptquorum.com/power-local-llm/autoclip-review"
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
    "title": "AutoClip: Statistik ist an – vor Installation prüfen",
    "seoTitle": "AutoClip: Statistik ist an – vor Installation prüfen",
    "intro": "[AutoClip](https://autoclip.tv/en/) ist eine kostenlose Desktop-App unter MIT-Lizenz des Entwicklers zhouxiaoka, die aus einem langen Video Kurzclips mit Untertiteln, Titelbild und Beitragstext macht. Laut Projekt laufen Schnitt und Rendering auf Ihrem Rechner, während das Sprachmodell aus der Cloud oder lokal kommen kann. Diese Vorstellung beruht auf der offiziellen Website, dem Repository und der Datenschutzerklärung; PromptQuorum hat AutoClip weder installiert noch getestet.",
    "metaDescription": "AutoClip schneidet Videos auf dem eigenen Rechner, doch Nutzungsstatistik und Absturzberichte sind ab Start aktiv. Cloud-Modelle erhalten Untertitel.",
    "twitterDescription": "AutoClip macht aus langen Videos Kurzclips auf Ihrem Rechner. Prüfen Sie Statistik-Schalter, Cloud-Datenfluss und den unsignierten Windows-Build.",
    "audience": "Für Creator, Lehrende und Entwickler mit langen Interviews, Podcasts oder Kursen, die Kurzclips wollen und wissen müssen, was den Rechner verlässt und was das Installationsprogramm voraussetzt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip erfahrungen",
      "autoclip ki videoschnitt",
      "autoclip lokal ollama",
      "autoclip datenschutz",
      "autoclip download",
      "opusclip alternative open source"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip ist eine kostenlose Open-Source-App, die lange Videos auf dem eigenen Rechner in Kurzclips schneidet.** **Zuerst prüfen: anonyme Nutzungsstatistik und Absturzberichte sind ab Start eingeschaltet, und ein Cloud-Modell erhält Ihren Untertiteltext.**",
    "quickAnswerTop": {
      "de": {
        "question": "Lädt AutoClip mein Video hoch?",
        "answer": "Laut Projekt bleiben Schnitt und Rendering lokal. Ein Cloud-Modell erhält Untertitel und Texte, optionale Bildfunktionen senden Einzelbilder und eine Cloud-Transkription sendet Ton.",
        "bullets": [
          "Ollama oder LM Studio können die Analyse lokal übernehmen.",
          "Lokales Whisper oder SenseVoice kann transkribieren.",
          "Clips werden nur hochgeladen, wenn Sie veröffentlichen."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist AutoClip?",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Alternativen",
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
            "text": "AutoClip ist eine Desktop-App, die Momente in einem langen Video findet und als untertitelte Kurzclips exportiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen einen Link ein oder wählen eine Datei, wählen die Plattformen, und die App bereitet Clips, Titelbilder und Texte zum Prüfen und Posten vor."
          }
        ],
        "items": [
          "Lizenz: MIT; die Software ist kostenlos, Cloud-Anbieter rechnen ihre Nutzung selbst ab.",
          "Version 1.8.2 vom 23. Dezember 2026; am 25. Dezember 2026 folgten Commits.",
          "Installer für Apple-Silicon-Macs (ab macOS 13) und 64-Bit-Windows 10 oder 11.",
          "Anonyme Statistik und Absturzberichte lassen sich in den Einstellungen abschalten.",
          "Der Windows-Installer ist nicht code-signiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Stand von Website, Repository und Datenschutzerklärung: 25. Dezember 2026. PromptQuorum hat AutoClip nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von AutoClip",
        "content": "**Legen Sie fest, welches Modell analysiert, und prüfen Sie die Datenschutz-Schalter, bevor Sie das erste Video laden.**",
        "items": [
          "Daten: Laut [Datenschutzerklärung](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md) geht anonyme Nutzungsstatistik an PostHog auf Servern in den USA und ist derzeit eingeschaltet; Absturzberichte an Sentry sind standardmäßig aktiv. Beides lässt sich unter Einstellungen, App abschalten. Die Erklärung bezeichnet sich selbst als Vorlagenentwurf.",
          "Cloud-Modelle: Bei einem Cloud-Anbieter werden die nötigen Untertitel und Texte gesendet, bei aktiviertem Bildmodell Einzelbilder und bei Cloud-Transkription der Ton. Ollama oder LM Studio mit lokaler Transkription vermeidet das.",
          "Plattformen: Für Intel-Macs gibt es keinen Installer; Linux und Intel-Macs nutzen [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md). Der Windows-Build ist [noch nicht code-signiert](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md), SmartScreen warnt einmal.",
          "Rechte: Prüfen Sie vor dem Schnitt, ob Sie ein Video herunterladen und weiterverwenden dürfen, und kontrollieren Sie jeden Clip auf Kontext und Untertitelfehler.",
          "Bekanntes Problem: Eine offene Meldung beschreibt, dass das Titelfeld [Leerzeichen zwischen Wörtern entfernt](https://github.com/zhouxiaoka/autoclip/issues/1375)."
        ],
        "note": "Version und Meldungsstatus wurden am 25. Dezember 2026 gelesen und können sich ändern."
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "Was ist AutoClip?",
        "content": [
          "**AutoClip liest das Transkript eines langen Videos, wählt vollständige Momente, rahmt die sprechende Person und schreibt Untertitel je Plattform.** Als Ziele nennt das Projekt unter anderem TikTok, Reels, YouTube Shorts, Douyin, Xiaohongshu und Bilibili.",
          "Der Code liegt unter [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip). Neben der Desktop-App gibt es eine Kommandozeile, einen MCP-Server für KI-Agenten und eine Docker-Webversion."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": [
          "**Laden Sie die Desktop-App von der [offiziellen Website](https://autoclip.tv/en/) oder aus dem [neuesten GitHub-Release](https://github.com/zhouxiaoka/autoclip/releases/latest).**"
        ],
        "columns": [
          "System",
          "Bezugsweg"
        ],
        "rows": [
          {
            "System": "macOS (Apple Silicon, ab 13)",
            "Bezugsweg": "[.dmg-Download](https://github.com/zhouxiaoka/autoclip/releases/latest) oder Homebrew: brew install --cask autoclip"
          },
          {
            "System": "Windows 10 oder 11 (x64)",
            "Bezugsweg": "[.exe-Installer](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "System": "Linux, Intel-Mac, Server",
            "Bezugsweg": "[Docker-Einrichtung](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md), Terminal nötig"
          },
          {
            "System": "KI-Agenten und Skripte",
            "Bezugsweg": "Kommandozeile oder MCP-Server: uvx autoclip-mcp"
          },
          {
            "System": "Website",
            "Bezugsweg": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "System": "Datenschutz",
            "Bezugsweg": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "System": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "Geprüfte Version: 1.8.2 vom 23. Dezember 2026; neuester gesehener Commit am 25. Dezember 2026. Die Installer enthalten Python und FFmpeg und sind laut Website rund 211 MB (macOS) und 217 MB (Windows) groß."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Punkte stammen von den Projektseiten und wurden nicht getestet.**"
        ],
        "items": [
          "**Quellen.** YouTube-Links, Bilibili-Links oder lokale Dateien.",
          "**Untertitel.** Zuerst die Untertitel des Urhebers, sonst lokales Whisper oder SenseVoice oder ein konfigurierter Cloud-Sprachdienst.",
          "**Modelle.** Eigener Schlüssel für Anbieter wie Qwen, DeepSeek, GPT oder Gemini oder lokal mit Ollama und LM Studio.",
          "**Ausgabe.** Video, Titelbild, Titel, Beschreibung, Schlagworte und ZIP je Clip sowie Timeline-Exporte für Schnittprogramme.",
          "**Bearbeiten.** Eingebauter Editor, Hunderte Vorlagen und eine Funktion zum Übernehmen eines Stils.",
          "**Veröffentlichen.** Optionales Posten über Ihr eigenes Bilibili- oder Upload-Post-Konto."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "Werkzeug",
          "Betrieb",
          "Lizenz",
          "Passt besser, wenn"
        ],
        "rows": [
          {
            "Werkzeug": "[OpenShorts](/de/power-local-llm/openshorts-review)",
            "Betrieb": "Web, Docker",
            "Lizenz": "MIT",
            "Passt besser, wenn": "Sie einen Clip-Maker mit gehosteter Option und Selbst-Hosting wollen"
          },
          {
            "Werkzeug": "[FunClip](/de/power-local-llm/funclip-review)",
            "Betrieb": "Web UI",
            "Lizenz": "MIT",
            "Passt besser, wenn": "Sie ein selbst gehostetes Werkzeug auf Basis der FunASR-Transkription suchen"
          },
          {
            "Werkzeug": "[Short Video Factory](/de/power-local-llm/short-video-factory-review)",
            "Betrieb": "Windows, Mac, Linux",
            "Lizenz": "AGPL-3.0",
            "Passt besser, wenn": "Sie Kurzvideos aus eigenem Material und Skript bauen wollen"
          }
        ],
        "note": "Prüfen Sie Plattformen und Lizenzen auf den Projektseiten; keines wurde im Test verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist AutoClip wirklich kostenlos?",
            "a": "Die Software ist unter MIT-Lizenz kostenlos. Cloud-Modelle, Sprachdienste und Veröffentlichungsdienste rechnen ihre Nutzung selbst ab."
          },
          {
            "q": "Läuft es komplett offline?",
            "a": "Laut Projekt bleibt die Verarbeitung mit Ollama oder LM Studio und lokaler Transkription auf dem Rechner. Das Laden eines Videos per Link braucht weiter Internet."
          },
          {
            "q": "Warum warnt Windows beim ersten Start?",
            "a": "Der Windows-Installer ist noch nicht code-signiert, deshalb verlangt SmartScreen eine Bestätigung. Laden Sie ihn nur von der offiziellen Release-Seite."
          },
          {
            "q": "Wie lange dauert ein Video?",
            "a": "Das hängt von Rechner, Modell und vorhandenen Untertiteln ab. Der Hersteller veröffentlicht eigene Beispiele; wir haben nichts gemessen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "AutoClip passt, wenn Sie lange Gesprächsvideos haben, Clips ohne Monatsabo wollen und ein Modell selbst wählen und Statistik bei Bedarf abschalten. Wer einen Intel-Mac-Installer oder einen signierten Windows-Installer braucht, wartet besser ab; prüfen Sie jeden Clip vor dem Posten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[AutoClip-Website](https://autoclip.tv/) und [Produktübersicht](https://autoclip.tv/llms-full.txt), gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), zuletzt geändert am 19. Dezember 2026, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/zhouxiaoka/autoclip): README, Docker-Anleitung, Release 1.8.2 und Meldung 1375, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenShorts im Überblick](/de/power-local-llm/openshorts-review) — Clip-Maker mit Selbst-Hosting und Hosting-Dienst.",
          "[FunClip im Überblick](/de/power-local-llm/funclip-review) — Schnitt auf Basis der Transkription.",
          "[Short Video Factory im Überblick](/de/power-local-llm/short-video-factory-review) — Kurzvideos aus eigenem Material.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — alle Werkzeuge für lokale KI."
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
    "title": "AutoClip : statistiques activées, à vérifier avant",
    "seoTitle": "AutoClip : statistiques activées, à vérifier avant",
    "intro": "[AutoClip](https://autoclip.tv/en/) est une application de bureau gratuite sous licence MIT, du développeur zhouxiaoka, qui transforme une longue vidéo en clips courts avec sous-titres, miniatures et textes de publication. Selon le projet, le montage et le rendu s’exécutent sur votre ordinateur, et le modèle de langage peut être dans le cloud ou local. Cette présentation s’appuie sur le site officiel, le dépôt et la politique de confidentialité ; PromptQuorum n’a ni installé ni testé AutoClip.",
    "metaDescription": "AutoClip monte la vidéo sur votre ordinateur, mais statistiques et rapports de plantage sont actifs d’office. Un modèle cloud reçoit vos sous-titres.",
    "twitterDescription": "AutoClip transforme de longues vidéos en clips courts sur votre ordinateur. Vérifiez les statistiques, les envois au cloud et la version Windows non signée.",
    "audience": "Pour les créateurs, enseignants et développeurs disposant de longs entretiens, podcasts ou cours qui veulent des clips courts et savoir ce qui quitte leur ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip avis",
      "autoclip montage ia",
      "autoclip local ollama",
      "autoclip confidentialité",
      "autoclip télécharger",
      "alternative opusclip open source"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip est une application open source gratuite qui découpe de longues vidéos en clips courts sur votre ordinateur.** **À vérifier d’abord : statistiques d’usage anonymes et rapports de plantage sont activés d’office, et un modèle cloud reçoit le texte de vos sous-titres.**",
    "quickAnswerTop": {
      "fr": {
        "question": "AutoClip envoie-t-il ma vidéo ?",
        "answer": "Selon le projet, montage et rendu restent locaux. Un modèle cloud reçoit sous-titres et textes, les fonctions de vision envoient des images échantillonnées et la transcription cloud envoie l’audio.",
        "bullets": [
          "Ollama ou LM Studio peuvent analyser en local.",
          "Whisper ou SenseVoice peuvent transcrire en local.",
          "Les clips ne partent que si vous choisissez de publier."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’AutoClip ?",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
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
            "text": "AutoClip est une application qui repère les moments d’une longue vidéo et les exporte en clips courts sous-titrés."
          },
          {
            "type": "plain-terms",
            "text": "Vous collez un lien ou choisissez un fichier, sélectionnez les plateformes et l’application prépare clips, miniatures et textes à vérifier avant publication."
          }
        ],
        "items": [
          "Licence MIT : logiciel gratuit, les fournisseurs cloud facturent leur propre usage.",
          "Version 1.8.2 du 23 décembre 2026 ; des commits ont suivi le 25 décembre 2026.",
          "Installateurs pour Mac Apple Silicon (macOS 13 ou plus) et Windows 10 ou 11 en 64 bits.",
          "Statistiques anonymes et rapports de plantage se désactivent dans les réglages.",
          "L’installateur Windows n’est pas signé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le dépôt et la politique de confidentialité consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé AutoClip."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer AutoClip",
        "content": "**Choisissez le modèle d’analyse et vérifiez les réglages de confidentialité avant d’ajouter votre première vidéo.**",
        "items": [
          "Données : selon la [politique de confidentialité](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), des statistiques anonymes partent vers PostHog, sur des serveurs aux États-Unis, et sont actuellement activées ; les rapports de plantage vers Sentry le sont par défaut. Les deux se coupent dans Réglages, App. Le texte se présente comme un projet de modèle.",
          "Modèles cloud : avec un fournisseur cloud, les sous-titres et textes utiles lui sont envoyés, des images si vous activez la vision et l’audio avec la transcription cloud. Ollama ou LM Studio avec transcription locale évite cela.",
          "Plateformes : pas d’installateur pour Mac Intel ; Linux et Mac Intel passent par [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md). La version Windows [n’est pas encore signée](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md), SmartScreen avertit une fois.",
          "Droits : vérifiez que vous pouvez télécharger et réutiliser une vidéo avant de la découper, et relisez chaque clip (contexte, sous-titres).",
          "Problème connu : un signalement ouvert indique que le champ de titre [supprime les espaces entre les mots](https://github.com/zhouxiaoka/autoclip/issues/1375)."
        ],
        "note": "Version et état du signalement lus le 25 décembre 2026 ; ils peuvent évoluer."
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "Qu’est-ce qu’AutoClip ?",
        "content": [
          "**AutoClip lit la transcription d’une longue vidéo, choisit des moments complets, cadre l’intervenant et écrit des sous-titres pour chaque plateforme.** Le projet cite notamment TikTok, Reels, YouTube Shorts, Douyin, Xiaohongshu et Bilibili.",
          "Le code est dans [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip). Outre l’application, il existe une ligne de commande, un serveur MCP pour les agents et une version web Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Téléchargez l’application sur le [site officiel](https://autoclip.tv/en/) ou dans la [dernière version GitHub](https://github.com/zhouxiaoka/autoclip/releases/latest).**"
        ],
        "columns": [
          "Système",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Système": "macOS (Apple Silicon, 13 ou plus)",
            "Comment l’obtenir": "[téléchargement .dmg](https://github.com/zhouxiaoka/autoclip/releases/latest) ou Homebrew : brew install --cask autoclip"
          },
          {
            "Système": "Windows 10 ou 11 (x64)",
            "Comment l’obtenir": "[installateur .exe](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "Système": "Linux, Mac Intel, serveur",
            "Comment l’obtenir": "[installation Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md), terminal requis"
          },
          {
            "Système": "Agents et scripts",
            "Comment l’obtenir": "Ligne de commande ou serveur MCP : uvx autoclip-mcp"
          },
          {
            "Système": "Site officiel",
            "Comment l’obtenir": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "Système": "Confidentialité",
            "Comment l’obtenir": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "Système": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "Version examinée : 1.8.2 du 23 décembre 2026 ; dernier commit vu le 25 décembre 2026. Les installateurs intègrent Python et FFmpeg et pèsent environ 211 Mo (macOS) et 217 Mo (Windows) selon le site."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Ces points viennent des pages du projet et n’ont pas été testés.**"
        ],
        "items": [
          "**Sources.** Liens YouTube ou Bilibili, ou fichiers locaux.",
          "**Sous-titres.** Ceux de l’auteur d’abord, sinon Whisper ou SenseVoice en local, ou un service vocal cloud configuré.",
          "**Modèles.** Votre clé pour Qwen, DeepSeek, GPT ou Gemini, ou Ollama et LM Studio en local.",
          "**Sortie.** Vidéo, miniature, titre, description, mots-clés et ZIP par clip, plus des exports de montage.",
          "**Retouche.** Éditeur intégré, des centaines de modèles visuels et une fonction de copie de style.",
          "**Publication.** Envoi facultatif via votre compte Bilibili ou Upload-Post."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Outil",
          "Fonctionnement",
          "Licence",
          "Préférable si"
        ],
        "rows": [
          {
            "Outil": "[OpenShorts](/fr/power-local-llm/openshorts-review)",
            "Fonctionnement": "Web, Docker",
            "Licence": "MIT",
            "Préférable si": "Vous voulez un outil de clips avec option hébergée et auto-hébergement"
          },
          {
            "Outil": "[FunClip](/fr/power-local-llm/funclip-review)",
            "Fonctionnement": "Web UI",
            "Licence": "MIT",
            "Préférable si": "Vous cherchez un outil auto-hébergé fondé sur la transcription FunASR"
          },
          {
            "Outil": "[Short Video Factory](/fr/power-local-llm/short-video-factory-review)",
            "Fonctionnement": "Windows, Mac, Linux",
            "Licence": "AGPL-3.0",
            "Préférable si": "Vous voulez créer des vidéos courtes à partir de vos propres médias et d’un script"
          }
        ],
        "note": "Vérifiez plateformes et licences sur chaque projet ; aucun n’a été comparé par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AutoClip est-il vraiment gratuit ?",
            "a": "Le logiciel est gratuit sous licence MIT. Modèles cloud, services vocaux et de publication facturent leur usage."
          },
          {
            "q": "Peut-il fonctionner hors ligne ?",
            "a": "Selon le projet, Ollama ou LM Studio avec transcription locale garde le traitement sur la machine. Télécharger une vidéo par lien exige toujours Internet."
          },
          {
            "q": "Pourquoi Windows affiche-t-il un avertissement ?",
            "a": "L’installateur Windows n’est pas encore signé, SmartScreen demande confirmation. Ne le téléchargez que depuis la page officielle des versions."
          },
          {
            "q": "Combien de temps pour une vidéo ?",
            "a": "Cela dépend de la machine, du modèle et des sous-titres. L’éditeur publie ses propres exemples ; nous n’avons rien mesuré."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "AutoClip convient si vous avez de longues vidéos parlées, voulez des clips sans abonnement mensuel et acceptez de choisir un modèle et de couper les statistiques au besoin. Attendez si vous avez besoin d’un installateur Mac Intel ou Windows signé, et contrôlez chaque clip avant publication."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site AutoClip](https://autoclip.tv/) et [fiche produit](https://autoclip.tv/llms-full.txt), consultés le 25 décembre 2026.",
          "[Politique de confidentialité](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), mise à jour le 19 décembre 2026, consultée le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/zhouxiaoka/autoclip) : README, guide Docker, version 1.8.2 et ticket 1375, consultés le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation d’OpenShorts](/fr/power-local-llm/openshorts-review) — clips avec auto-hébergement ou service.",
          "[Présentation de FunClip](/fr/power-local-llm/funclip-review) — découpage par transcription.",
          "[Présentation de Short Video Factory](/fr/power-local-llm/short-video-factory-review) — vidéos courtes à partir de vos médias.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tous les outils d’IA locale."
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
    "title": "AutoClip: la analítica viene activada, compruébalo",
    "seoTitle": "AutoClip: la analítica viene activada, compruébalo",
    "intro": "[AutoClip](https://autoclip.tv/en/) es una app de escritorio gratuita con licencia MIT, del desarrollador zhouxiaoka, que convierte un vídeo largo en clips cortos con subtítulos, portadas y texto de publicación. Según el proyecto, el montaje y el renderizado se ejecutan en tu equipo y el modelo de lenguaje puede estar en la nube o en local. Esta reseña se basa en la web oficial, el repositorio y la política de privacidad; PromptQuorum no ha instalado ni probado AutoClip.",
    "metaDescription": "AutoClip edita el vídeo en tu equipo, pero la analítica de uso y los informes de fallos vienen activados. Un modelo en la nube recibe tus subtítulos.",
    "twitterDescription": "AutoClip convierte vídeos largos en clips cortos en tu equipo. Revisa la analítica, lo que recibe la nube y el instalador de Windows sin firma.",
    "audience": "Para creadores, docentes y desarrolladores con entrevistas, pódcast o cursos largos que quieren clips cortos y necesitan saber qué sale de su equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip opiniones",
      "autoclip editor ia",
      "autoclip local ollama",
      "autoclip privacidad",
      "autoclip descargar",
      "alternativa a opusclip código abierto"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip es una app gratuita y de código abierto que corta vídeos largos en clips cortos en tu propio equipo.** **Revisa primero esto: la analítica de uso anónima y los informes de fallos vienen activados, y un modelo en la nube recibe el texto de tus subtítulos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿AutoClip sube mi vídeo?",
        "answer": "Según el proyecto, la edición y el renderizado son locales. Un modelo en la nube recibe subtítulos y textos, las funciones de visión envían fotogramas de muestra y la transcripción en la nube envía audio.",
        "bullets": [
          "Ollama o LM Studio pueden analizar en local.",
          "Whisper o SenseVoice pueden transcribir en local.",
          "Los clips solo se suben si decides publicarlos."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es AutoClip?",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "AutoClip es una app que encuentra momentos en un vídeo largo y los exporta como clips cortos subtitulados."
          },
          {
            "type": "plain-terms",
            "text": "Pegas un enlace o eliges un archivo, escoges las plataformas y la app prepara clips, portadas y textos para revisar y publicar."
          }
        ],
        "items": [
          "Licencia MIT: el programa es gratis y los proveedores en la nube cobran su uso.",
          "Versión 1.8.2 del 23 de diciembre de 2026; hubo commits el 25 de diciembre de 2026.",
          "Instaladores para Mac con Apple Silicon (macOS 13 o posterior) y Windows 10 u 11 de 64 bits.",
          "La analítica anónima y los informes de fallos se desactivan en los ajustes.",
          "El instalador de Windows no está firmado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, el repositorio y la política de privacidad leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado AutoClip."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar AutoClip",
        "content": "**Decide qué modelo hará el análisis y revisa los interruptores de privacidad antes de añadir el primer vídeo.**",
        "items": [
          "Datos: según la [política de privacidad](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), la analítica anónima va a PostHog, en servidores de Estados Unidos, y está activada ahora; los informes de fallos a Sentry vienen activados. Ambos se apagan en Ajustes, App. El texto se presenta como un borrador de plantilla.",
          "Modelos en la nube: con un proveedor, se le envían los subtítulos y textos necesarios, fotogramas si activas la visión y audio si usas transcripción en la nube. Ollama o LM Studio con transcripción local lo evitan.",
          "Plataformas: no hay instalador para Mac Intel; Linux y Mac Intel usan [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md). La versión de Windows [aún no está firmada](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md) y SmartScreen avisa una vez.",
          "Derechos: comprueba que puedes descargar y reutilizar un vídeo antes de cortarlo y revisa cada clip (contexto y subtítulos).",
          "Problema conocido: un aviso abierto indica que el campo de título [elimina los espacios entre palabras](https://github.com/zhouxiaoka/autoclip/issues/1375)."
        ],
        "note": "La versión y el estado del aviso se leyeron el 25 de diciembre de 2026 y pueden cambiar."
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "¿Qué es AutoClip?",
        "content": [
          "**AutoClip lee la transcripción de un vídeo largo, elige momentos completos, encuadra a quien habla y escribe subtítulos para cada plataforma.** El proyecto menciona TikTok, Reels, YouTube Shorts, Douyin, Xiaohongshu y Bilibili, entre otras.",
          "El código está en [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip). Además de la app hay una línea de comandos, un servidor MCP para agentes y una versión web con Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga la app desde la [web oficial](https://autoclip.tv/en/) o la [última versión de GitHub](https://github.com/zhouxiaoka/autoclip/releases/latest).**"
        ],
        "columns": [
          "Sistema",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Sistema": "macOS (Apple Silicon, 13 o posterior)",
            "Cómo obtenerlo": "[descarga .dmg](https://github.com/zhouxiaoka/autoclip/releases/latest) o Homebrew: brew install --cask autoclip"
          },
          {
            "Sistema": "Windows 10 u 11 (x64)",
            "Cómo obtenerlo": "[instalador .exe](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "Sistema": "Linux, Mac Intel, servidor",
            "Cómo obtenerlo": "[instalación con Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md), requiere terminal"
          },
          {
            "Sistema": "Agentes y scripts",
            "Cómo obtenerlo": "Línea de comandos o servidor MCP: uvx autoclip-mcp"
          },
          {
            "Sistema": "Web oficial",
            "Cómo obtenerlo": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "Sistema": "Privacidad",
            "Cómo obtenerlo": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "Sistema": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "Versión revisada: 1.8.2 del 23 de diciembre de 2026; último commit visto el 25 de diciembre de 2026. Los instaladores incluyen Python y FFmpeg y pesan unos 211 MB (macOS) y 217 MB (Windows) según la web."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Estos puntos proceden de las páginas del proyecto y no se han probado.**"
        ],
        "items": [
          "**Fuentes.** Enlaces de YouTube o Bilibili, o archivos locales.",
          "**Subtítulos.** Primero los del autor; si no, Whisper o SenseVoice en local o un servicio de voz en la nube.",
          "**Modelos.** Tu clave para Qwen, DeepSeek, GPT o Gemini, u Ollama y LM Studio en local.",
          "**Salida.** Vídeo, portada, título, descripción, etiquetas y ZIP por clip, además de exportaciones para editores.",
          "**Edición.** Editor integrado, cientos de plantillas y una función para copiar estilos.",
          "**Publicación.** Envío opcional con tu cuenta de Bilibili o Upload-Post."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "Herramienta",
          "Cómo funciona",
          "Licencia",
          "Mejor si"
        ],
        "rows": [
          {
            "Herramienta": "[OpenShorts](/es/power-local-llm/openshorts-review)",
            "Cómo funciona": "Web, Docker",
            "Licencia": "MIT",
            "Mejor si": "Quieres un creador de clips con opción alojada y autoalojamiento"
          },
          {
            "Herramienta": "[FunClip](/es/power-local-llm/funclip-review)",
            "Cómo funciona": "Web UI",
            "Licencia": "MIT",
            "Mejor si": "Buscas una herramienta autoalojada basada en la transcripción FunASR"
          },
          {
            "Herramienta": "[Short Video Factory](/es/power-local-llm/short-video-factory-review)",
            "Cómo funciona": "Windows, Mac, Linux",
            "Licencia": "AGPL-3.0",
            "Mejor si": "Quieres montar vídeos cortos con tu material y un guion"
          }
        ],
        "note": "Comprueba plataformas y licencias en cada proyecto; ninguno se comparó mediante pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AutoClip es realmente gratis?",
            "a": "El programa es gratuito bajo licencia MIT. Los modelos en la nube, los servicios de voz y de publicación cobran su uso."
          },
          {
            "q": "¿Puede funcionar sin conexión?",
            "a": "Según el proyecto, Ollama o LM Studio con transcripción local mantiene el proceso en tu equipo. Descargar un vídeo por enlace sigue necesitando Internet."
          },
          {
            "q": "¿Por qué avisa Windows al abrirlo?",
            "a": "El instalador de Windows aún no está firmado y SmartScreen pide confirmación. Descárgalo solo de la página oficial de versiones."
          },
          {
            "q": "¿Cuánto tarda un vídeo?",
            "a": "Depende del equipo, del modelo y de si hay subtítulos. El creador publica sus propios ejemplos; no hemos medido ninguno."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "AutoClip encaja si tienes vídeos largos hablados, quieres clips sin suscripción mensual y estás dispuesto a elegir modelo y apagar la analítica si lo prefieres. Espera si necesitas instalador para Mac Intel o Windows firmado, y revisa cada clip antes de publicar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de AutoClip](https://autoclip.tv/) y [ficha del producto](https://autoclip.tv/llms-full.txt), leídas el 25 de diciembre de 2026.",
          "[Política de privacidad](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), actualizada el 19 de diciembre de 2026, leída el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/zhouxiaoka/autoclip): README, guía de Docker, versión 1.8.2 e incidencia 1375, leídos el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OpenShorts](/es/power-local-llm/openshorts-review) — clips con autoalojamiento o servicio.",
          "[Reseña de FunClip](/es/power-local-llm/funclip-review) — cortes basados en la transcripción.",
          "[Reseña de Short Video Factory](/es/power-local-llm/short-video-factory-review) — vídeos cortos con tu material.",
          "[Directorio de software de IA local](/es/directory) — todas las herramientas de IA local."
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
    "title": "AutoClip: estatísticas vêm ligadas, confira antes",
    "seoTitle": "AutoClip: estatísticas vêm ligadas, confira antes",
    "intro": "[AutoClip](https://autoclip.tv/en/) é um aplicativo de desktop gratuito sob licença MIT, do desenvolvedor zhouxiaoka, que transforma um vídeo longo em clipes curtos com legendas, capas e texto de publicação. Segundo o projeto, o corte e a renderização rodam no seu computador, e o modelo de linguagem pode ficar na nuvem ou ser local. Esta análise usa o site oficial, o repositório e a política de privacidade; a PromptQuorum não instalou nem testou o AutoClip.",
    "metaDescription": "AutoClip edita o vídeo no seu computador, mas estatísticas de uso e relatórios de falha vêm ligados. Um modelo na nuvem recebe suas legendas.",
    "twitterDescription": "AutoClip transforma vídeos longos em clipes curtos no seu computador. Confira as estatísticas, o envio à nuvem e o instalador Windows sem assinatura.",
    "audience": "Para criadores, professores e desenvolvedores com entrevistas, podcasts ou cursos longos que querem clipes curtos e precisam saber o que sai do computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip análise",
      "autoclip corte com ia",
      "autoclip local ollama",
      "autoclip privacidade",
      "baixar autoclip",
      "alternativa ao opusclip código aberto"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip é um aplicativo gratuito e de código aberto que corta vídeos longos em clipes curtos no seu computador.** **Confira primeiro: estatísticas de uso anônimas e relatórios de falha vêm ligados, e um modelo na nuvem recebe o texto das suas legendas.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O AutoClip envia meu vídeo?",
        "answer": "Segundo o projeto, edição e renderização ficam locais. Um modelo na nuvem recebe legendas e textos, recursos de visão enviam quadros de amostra e a transcrição na nuvem envia o áudio.",
        "bullets": [
          "Ollama ou LM Studio podem analisar localmente.",
          "Whisper ou SenseVoice podem transcrever localmente.",
          "Os clipes só sobem se você decidir publicar."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o AutoClip?",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
        "label": "Leitura relacionada",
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
            "text": "AutoClip é um aplicativo que encontra momentos em um vídeo longo e os exporta como clipes curtos legendados."
          },
          {
            "type": "plain-terms",
            "text": "Você cola um link ou escolhe um arquivo, seleciona as plataformas e o app prepara clipes, capas e textos para revisar e publicar."
          }
        ],
        "items": [
          "Licença MIT: o programa é gratuito e os provedores de nuvem cobram pelo próprio uso.",
          "Versão 1.8.2 de 23 de dezembro de 2026; houve commits em 25 de dezembro de 2026.",
          "Instaladores para Mac com Apple Silicon (macOS 13 ou mais recente) e Windows 10 ou 11 de 64 bits.",
          "Estatísticas anônimas e relatórios de falha podem ser desligados nas configurações.",
          "O instalador do Windows não é assinado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no repositório e na política de privacidade lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o AutoClip."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o AutoClip",
        "content": "**Escolha qual modelo fará a análise e confira as chaves de privacidade antes de adicionar o primeiro vídeo.**",
        "items": [
          "Dados: segundo a [política de privacidade](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), estatísticas anônimas vão para o PostHog, em servidores nos Estados Unidos, e estão ativadas no momento; relatórios de falha para o Sentry vêm ligados. Ambos se desligam em Configurações, App. O texto se apresenta como um rascunho de modelo.",
          "Modelos na nuvem: com um provedor, ele recebe as legendas e textos necessários, quadros se você ativar a visão e áudio se usar transcrição na nuvem. Ollama ou LM Studio com transcrição local evita isso.",
          "Plataformas: não há instalador para Mac Intel; Linux e Mac Intel usam [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md). A versão Windows [ainda não é assinada](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md) e o SmartScreen avisa uma vez.",
          "Direitos: verifique se pode baixar e reutilizar um vídeo antes de cortá-lo e revise cada clipe (contexto e legendas).",
          "Problema conhecido: um relato aberto diz que o campo de título [remove os espaços entre palavras](https://github.com/zhouxiaoka/autoclip/issues/1375)."
        ],
        "note": "Versão e situação do relato lidas em 25 de dezembro de 2026; podem mudar."
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "O que é o AutoClip?",
        "content": [
          "**O AutoClip lê a transcrição de um vídeo longo, escolhe momentos completos, enquadra quem fala e escreve legendas para cada plataforma.** O projeto cita TikTok, Reels, YouTube Shorts, Douyin, Xiaohongshu e Bilibili, entre outras.",
          "O código está em [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip). Além do app há linha de comando, um servidor MCP para agentes e uma versão web com Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o app no [site oficial](https://autoclip.tv/en/) ou na [versão mais recente no GitHub](https://github.com/zhouxiaoka/autoclip/releases/latest).**"
        ],
        "columns": [
          "Sistema",
          "Como obter"
        ],
        "rows": [
          {
            "Sistema": "macOS (Apple Silicon, 13 ou mais recente)",
            "Como obter": "[download .dmg](https://github.com/zhouxiaoka/autoclip/releases/latest) ou Homebrew: brew install --cask autoclip"
          },
          {
            "Sistema": "Windows 10 ou 11 (x64)",
            "Como obter": "[instalador .exe](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "Sistema": "Linux, Mac Intel, servidor",
            "Como obter": "[instalação com Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md), exige terminal"
          },
          {
            "Sistema": "Agentes e scripts",
            "Como obter": "Linha de comando ou servidor MCP: uvx autoclip-mcp"
          },
          {
            "Sistema": "Site oficial",
            "Como obter": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "Sistema": "Privacidade",
            "Como obter": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "Sistema": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "Versão analisada: 1.8.2 de 23 de dezembro de 2026; último commit visto em 25 de dezembro de 2026. Os instaladores trazem Python e FFmpeg e têm cerca de 211 MB (macOS) e 217 MB (Windows) segundo o site."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Estes pontos vêm das páginas do projeto e não foram testados.**"
        ],
        "items": [
          "**Fontes.** Links do YouTube ou Bilibili, ou arquivos locais.",
          "**Legendas.** Primeiro as do autor; senão Whisper ou SenseVoice local ou um serviço de voz na nuvem.",
          "**Modelos.** Sua chave para Qwen, DeepSeek, GPT ou Gemini, ou Ollama e LM Studio localmente.",
          "**Saída.** Vídeo, capa, título, descrição, tags e ZIP por clipe, além de exportações para editores.",
          "**Edição.** Editor integrado, centenas de modelos visuais e uma função de copiar estilo.",
          "**Publicação.** Envio opcional pela sua conta do Bilibili ou Upload-Post."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "Ferramenta",
          "Como roda",
          "Licença",
          "Melhor se"
        ],
        "rows": [
          {
            "Ferramenta": "[OpenShorts](/pt/power-local-llm/openshorts-review)",
            "Como roda": "Web, Docker",
            "Licença": "MIT",
            "Melhor se": "Você quer um criador de clipes com opção hospedada e auto-hospedagem"
          },
          {
            "Ferramenta": "[FunClip](/pt/power-local-llm/funclip-review)",
            "Como roda": "Web UI",
            "Licença": "MIT",
            "Melhor se": "Você procura uma ferramenta auto-hospedada baseada na transcrição FunASR"
          },
          {
            "Ferramenta": "[Short Video Factory](/pt/power-local-llm/short-video-factory-review)",
            "Como roda": "Windows, Mac, Linux",
            "Licença": "AGPL-3.0",
            "Melhor se": "Você quer montar vídeos curtos com seu material e um roteiro"
          }
        ],
        "note": "Confira plataformas e licenças em cada projeto; nenhum foi comparado em testes."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AutoClip é mesmo gratuito?",
            "a": "O programa é gratuito sob licença MIT. Modelos na nuvem, serviços de voz e de publicação cobram pelo uso."
          },
          {
            "q": "Funciona totalmente offline?",
            "a": "Segundo o projeto, Ollama ou LM Studio com transcrição local mantém o processamento no computador. Baixar um vídeo por link ainda exige internet."
          },
          {
            "q": "Por que o Windows avisa na primeira abertura?",
            "a": "O instalador do Windows ainda não é assinado e o SmartScreen pede confirmação. Baixe só da página oficial de versões."
          },
          {
            "q": "Quanto tempo leva um vídeo?",
            "a": "Depende do computador, do modelo e de haver legendas. O criador publica exemplos próprios; não medimos nenhum."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O AutoClip serve para quem tem vídeos longos com fala, quer clipes sem assinatura mensal e aceita escolher o modelo e desligar as estatísticas se preferir. Espere se precisar de instalador para Mac Intel ou Windows assinado, e revise cada clipe antes de publicar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do AutoClip](https://autoclip.tv/) e [ficha do produto](https://autoclip.tv/llms-full.txt), lidos em 25 de dezembro de 2026.",
          "[Política de privacidade](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), atualizada em 19 de dezembro de 2026, lida em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/zhouxiaoka/autoclip): README, guia do Docker, versão 1.8.2 e issue 1375, lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do OpenShorts](/pt/power-local-llm/openshorts-review) — clipes com auto-hospedagem ou serviço.",
          "[Análise do FunClip](/pt/power-local-llm/funclip-review) — cortes baseados em transcrição.",
          "[Análise do Short Video Factory](/pt/power-local-llm/short-video-factory-review) — vídeos curtos com seu material.",
          "[Diretório de software de IA local](/pt/directory) — todas as ferramentas de IA local."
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
    "title": "AutoClipは利用統計が初期オン：導入前の確認点",
    "seoTitle": "AutoClipは利用統計が初期オン：導入前の確認点",
    "intro": "[AutoClip](https://autoclip.tv/en/)は、開発者zhouxiaoka氏によるMITライセンスの無料デスクトップアプリで、長い動画を字幕・サムネイル・投稿文付きの短いクリップにします。プロジェクトによると、カットとレンダリングは手元のパソコンで実行され、言語モデルはクラウドかローカルを選べます。この記事は公式サイト、リポジトリ、プライバシーポリシーに基づくもので、PromptQuorumはAutoClipをインストールもテストもしていません。",
    "metaDescription": "AutoClipは動画編集を手元で行いますが、利用統計とクラッシュ報告は初期状態でオンです。クラウドモデルには字幕が送られるため、導入前の設定確認が必要です。",
    "twitterDescription": "AutoClipは長い動画を手元で短いクリップにします。統計の設定、クラウド送信、未署名のWindows版を確認しましょう。",
    "audience": "長いインタビューやポッドキャスト、講座から短いクリップを作りたい人向けに、端末から何が送られるかと導入条件を整理します。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip レビュー",
      "autoclip AI 動画切り抜き",
      "autoclip ローカル ollama",
      "autoclip プライバシー",
      "autoclip ダウンロード",
      "opusclip 代替 オープンソース"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClipは、長い動画を手元のパソコンで短いクリップに切り出す無料のオープンソースアプリです。** **最初に確認したいのは、匿名の利用統計とクラッシュ報告が初期状態でオンであることと、クラウドモデルに字幕テキストが送られることです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "AutoClipは動画をアップロードしますか？",
        "answer": "プロジェクトによると、編集とレンダリングは手元で行います。クラウドモデルには字幕と文章が送られ、画像認識を使うと抜き出したフレーム、クラウド文字起こしでは音声が送られます。",
        "bullets": [
          "OllamaやLM Studioで解析を手元で行えます。",
          "WhisperやSenseVoiceで手元で文字起こしできます。",
          "投稿を選んだ場合にだけクリップが送信されます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐに分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "AutoClipとは",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "代替ツール",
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
            "text": "AutoClipは長い動画から見どころを探し、字幕付きの短いクリップとして書き出すデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "リンクを貼るかファイルを選び、投稿先を選ぶと、確認して投稿するためのクリップ、サムネイル、文章が用意されます。"
          }
        ],
        "items": [
          "ライセンスはMITで本体は無料、クラウド事業者の利用料は各社の請求です。",
          "バージョン1.8.2は2026年12月23日公開で、12月25日にもコミットがあります。",
          "インストーラーはApple Silicon Mac（macOS 13以降）と64ビットのWindows 10・11向けです。",
          "匿名の利用統計とクラッシュ報告は設定でオフにできます。",
          "Windows版インストーラーはコード署名されていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に読んだ公式サイト、リポジトリ、プライバシーポリシーに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AutoClipをインストールする前に",
        "content": "**解析に使うモデルを決め、最初の動画を追加する前にプライバシー設定を確認してください。**",
        "items": [
          "データ：[プライバシーポリシー](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)によると、匿名の利用統計は米国サーバーのPostHogへ送られ、現在有効です。Sentryへのクラッシュ報告は初期状態でオンです。どちらも設定のAppで切れます。同文書は自らをひな形の草案としています。",
          "クラウドモデル：クラウド事業者を使うと必要な字幕と文章が送られ、画像認識を有効にするとフレーム、クラウド文字起こしでは音声が送られます。OllamaやLM Studioと手元の文字起こしなら避けられます。",
          "対応OS：Intel Mac向けインストーラーはなく、LinuxとIntel Macは[Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md)を使います。Windows版は[まだ署名されておらず](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md)、SmartScreenが一度警告します。",
          "権利：切り抜く前に動画をダウンロードして再利用してよいか確認し、各クリップの文脈と字幕を点検してください。",
          "既知の不具合：タイトル欄で[単語間の空白が消える](https://github.com/zhouxiaoka/autoclip/issues/1375)という未解決の報告があります。"
        ],
        "note": "バージョンと報告の状況は2026年12月25日時点で、変わる可能性があります。"
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "AutoClipとは",
        "content": [
          "**AutoClipは長い動画の文字起こしを読み、まとまった場面を選び、話者を画面に収めて投稿先ごとの字幕を付けます。** 対象としてTikTok、Reels、YouTube Shorts、Douyin、Xiaohongshu、Bilibiliなどが挙げられています。",
          "コードは[zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip)にあります。デスクトップアプリのほか、コマンドライン、AIエージェント向けのMCPサーバー、Docker版のWeb版があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**アプリは[公式サイト](https://autoclip.tv/en/)か[GitHubの最新リリース](https://github.com/zhouxiaoka/autoclip/releases/latest)から取得します。**"
        ],
        "columns": [
          "対象",
          "入手方法"
        ],
        "rows": [
          {
            "対象": "macOS（Apple Silicon、13以降）",
            "入手方法": "[.dmgダウンロード](https://github.com/zhouxiaoka/autoclip/releases/latest)またはHomebrew：brew install --cask autoclip"
          },
          {
            "対象": "Windows 10・11（x64）",
            "入手方法": "[.exeインストーラー](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "対象": "Linux・Intel Mac・サーバー",
            "入手方法": "[Dockerでの構築](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md)（端末操作が必要）"
          },
          {
            "対象": "エージェント・スクリプト",
            "入手方法": "コマンドラインまたはMCPサーバー：uvx autoclip-mcp"
          },
          {
            "対象": "公式サイト",
            "入手方法": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "対象": "プライバシー",
            "入手方法": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "対象": "ソースコード",
            "入手方法": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "確認したバージョンは2026年12月23日公開の1.8.2で、最新のコミットは2026年12月25日です。インストーラーはPythonとFFmpegを含み、サイトによるとmacOSが約211 MB、Windowsが約217 MBです。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はプロジェクトのページの内容で、当サイトでは検証していません。**"
        ],
        "items": [
          "**入力。** YouTubeやBilibiliのリンク、または手元のファイル。",
          "**字幕。** 投稿者の字幕を優先し、なければ手元のWhisperやSenseVoice、または設定したクラウド音声サービス。",
          "**モデル。** Qwen、DeepSeek、GPT、Geminiなどの自分のキー、または手元のOllamaとLM Studio。",
          "**出力。** クリップごとの動画、サムネイル、タイトル、説明、タグ、ZIPと、編集ソフト向けの書き出し。",
          "**編集。** 内蔵エディター、多数の見た目テンプレート、スタイル模写の機能。",
          "**投稿。** 自分のBilibiliやUpload-Postのアカウントでの任意の投稿。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替ツール",
        "columns": [
          "ツール",
          "動作形態",
          "ライセンス",
          "向いている場合"
        ],
        "rows": [
          {
            "ツール": "[OpenShorts](/ja/power-local-llm/openshorts-review)",
            "動作形態": "Web, Docker",
            "ライセンス": "MIT",
            "向いている場合": "ホスト版と自己ホストの両方が使える切り抜きツールがよい"
          },
          {
            "ツール": "[FunClip](/ja/power-local-llm/funclip-review)",
            "動作形態": "Web UI",
            "ライセンス": "MIT",
            "向いている場合": "FunASRの文字起こしを使う自己ホスト型を探している"
          },
          {
            "ツール": "[Short Video Factory](/ja/power-local-llm/short-video-factory-review)",
            "動作形態": "Windows, Mac, Linux",
            "ライセンス": "AGPL-3.0",
            "向いている場合": "自分の素材と台本から短い動画を作りたい"
          }
        ],
        "note": "対応環境とライセンスは各プロジェクトで確認してください。テストによる比較はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AutoClipは本当に無料ですか？",
            "a": "本体はMITライセンスで無料です。クラウドモデル、音声サービス、投稿サービスは各社の料金がかかります。"
          },
          {
            "q": "完全にオフラインで使えますか？",
            "a": "プロジェクトは、OllamaやLM Studioと手元の文字起こしなら処理が端末内にとどまると説明しています。リンクから動画を取得するには接続が必要です。"
          },
          {
            "q": "Windowsで警告が出るのはなぜですか？",
            "a": "インストーラーが未署名のため、SmartScreenが確認を求めます。公式のリリースページからのみ入手してください。"
          },
          {
            "q": "1本の処理にどれくらいかかりますか？",
            "a": "端末、モデル、字幕の有無で変わります。開発元は自身の例を公開していますが、当サイトは計測していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "長い会話系の動画があり、月額なしでクリップを作り、モデルを選んで必要なら統計を切れる人に向いています。Intel Mac向けや署名済みのWindows版が必要なら待つのが無難で、投稿前に各クリップを必ず確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[AutoClip公式サイト](https://autoclip.tv/)と[製品概要](https://autoclip.tv/llms-full.txt)（2026年12月25日閲覧）。",
          "[プライバシーポリシー](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)（2026年12月19日更新、12月25日閲覧）。",
          "[GitHubリポジトリ](https://github.com/zhouxiaoka/autoclip)のREADME、Dockerガイド、1.8.2リリース、Issue 1375（2026年12月25日閲覧）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenShortsの紹介](/ja/power-local-llm/openshorts-review) — 自己ホストとホスト版がある切り抜きツール。",
          "[FunClipの紹介](/ja/power-local-llm/funclip-review) — 文字起こしに基づく切り出し。",
          "[Short Video Factoryの紹介](/ja/power-local-llm/short-video-factory-review) — 手持ち素材から短い動画。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全体一覧。"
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
    "title": "AutoClip 使用统计默认开启：安装前要确认",
    "seoTitle": "AutoClip 使用统计默认开启：安装前要确认",
    "intro": "[AutoClip](https://autoclip.tv/en/) 是开发者 zhouxiaoka 推出的免费桌面应用，采用 MIT 许可证，可把长视频剪成带字幕、封面和发布文案的短片。项目称剪辑和渲染在你的电脑上完成，语言模型可以选云端或本地。本文依据官方网站、代码仓库和隐私政策撰写；PromptQuorum 没有安装或测试 AutoClip。",
    "metaDescription": "AutoClip 在本机剪辑视频，但使用统计和崩溃报告默认开启。选用云端模型时，字幕文字会发送给服务商；改用本地模型和本地转写即可避免发送。安装前请检查设置。",
    "twitterDescription": "AutoClip 在本机把长视频剪成短片。请确认统计开关、发送到云端的内容以及未签名的 Windows 版本。",
    "audience": "适合有长访谈、播客或课程、想剪出短片，并想清楚哪些数据会离开电脑以及安装条件的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip 评测",
      "autoclip AI 剪辑",
      "autoclip 本地 ollama",
      "autoclip 隐私",
      "autoclip 下载",
      "opusclip 开源替代"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip 是一款免费开源应用，在你自己的电脑上把长视频剪成短片。** **先确认：匿名使用统计和崩溃报告默认开启，选用云端模型时字幕文字会发给服务商。**",
    "quickAnswerTop": {
      "zh": {
        "question": "AutoClip 会上传我的视频吗？",
        "answer": "项目称剪辑和渲染在本机。云端模型会收到字幕和文案，可选的画面理解会发送抽样画面，云端转写会发送音频。",
        "bullets": [
          "可用 Ollama 或 LM Studio 在本地分析。",
          "可用 Whisper 或 SenseVoice 在本地转写。",
          "只有选择发布时，成片才会上传。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 AutoClip",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "替代工具",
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
            "text": "AutoClip 是一款桌面应用，从长视频里找出片段，导出带字幕的短片。"
          },
          {
            "type": "plain-terms",
            "text": "贴链接或选文件、选好平台，应用就准备好短片、封面和文案，供你检查后发布。"
          }
        ],
        "items": [
          "许可证为 MIT，软件免费；云端服务商按各自用量收费。",
          "1.8.2 版于 2026 年 12 月 23 日发布，2026 年 12 月 25 日仍有提交。",
          "提供 Apple Silicon Mac（macOS 13 及以上）和 64 位 Windows 10/11 安装包。",
          "匿名统计和崩溃报告可在设置中关闭。",
          "Windows 安装包尚未做代码签名。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026 年 12 月 25 日读取的官网、仓库和隐私政策。PromptQuorum 未安装或测试 AutoClip。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 AutoClip 之前",
        "content": "**先决定用哪个模型分析，并在添加第一个视频前检查隐私开关。**",
        "items": [
          "数据：[隐私政策](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)称，匿名使用统计发送到 PostHog 的美国服务器且当前已启用，发给 Sentry 的崩溃报告默认开启。两者都可在“设置”的“应用”中关闭。该文件自称为模板草案。",
          "云端模型：使用云端服务商时，会发送所需字幕和文案；启用画面理解会发送抽样画面，使用云端转写会发送音频。用 Ollama 或 LM Studio 加本地转写可避免。",
          "平台：没有 Intel Mac 安装包；Linux 和 Intel Mac 需用 [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md)。Windows 版本[尚未签名](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md)，SmartScreen 会提示一次。",
          "版权：剪辑前确认你有权下载和再利用该视频，并逐条检查上下文和字幕错误。",
          "已知问题：有未解决的反馈称屏幕标题输入框会[删掉单词间的空格](https://github.com/zhouxiaoka/autoclip/issues/1375)。"
        ],
        "note": "版本和反馈状态读取于 2026 年 12 月 25 日，之后可能变化。"
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "什么是 AutoClip",
        "content": [
          "**AutoClip 读取长视频的字幕，挑出完整片段、对准说话人，并按平台生成字幕。** 项目列出的目标平台包括抖音、小红书、B 站、TikTok、Reels 和 YouTube Shorts。",
          "代码位于 [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip)。除桌面应用外，还有命令行、供 AI 智能体使用的 MCP 服务器和 Docker 网页版。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从[官方网站](https://autoclip.tv/en/)或 [GitHub 最新版本](https://github.com/zhouxiaoka/autoclip/releases/latest)下载应用。**"
        ],
        "columns": [
          "系统",
          "获取方式"
        ],
        "rows": [
          {
            "系统": "macOS（Apple Silicon，13 及以上）",
            "获取方式": "[.dmg 下载](https://github.com/zhouxiaoka/autoclip/releases/latest)或 Homebrew：brew install --cask autoclip"
          },
          {
            "系统": "Windows 10/11（x64）",
            "获取方式": "[.exe 安装程序](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "系统": "Linux、Intel Mac、服务器",
            "获取方式": "[Docker 部署](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md)，需使用终端"
          },
          {
            "系统": "智能体与脚本",
            "获取方式": "命令行或 MCP 服务器：uvx autoclip-mcp"
          },
          {
            "系统": "官方网站",
            "获取方式": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "系统": "隐私政策",
            "获取方式": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "系统": "源代码",
            "获取方式": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "本文核对的版本为 2026 年 12 月 23 日发布的 1.8.2，最近看到的提交为 2026 年 12 月 25 日。安装包自带 Python 和 FFmpeg，官网称 macOS 约 211 MB、Windows 约 217 MB。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下内容来自项目页面，未经本站测试。**"
        ],
        "items": [
          "**来源。** YouTube、B 站链接或本地文件。",
          "**字幕。** 优先用作者字幕，否则用本地 Whisper / SenseVoice 或配置的云端语音服务。",
          "**模型。** 使用自己的 Qwen、DeepSeek、GPT、Gemini 密钥，或本地 Ollama 和 LM Studio。",
          "**输出。** 每条片段含视频、封面、标题、简介、话题和 ZIP，并可导出到剪辑软件时间线。",
          "**编辑。** 内置编辑器、数百套视觉模板和风格复刻功能。",
          "**发布。** 可选用自己的 B 站或 Upload-Post 账号发布。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代工具",
        "columns": [
          "工具",
          "运行方式",
          "许可证",
          "更适合的情况"
        ],
        "rows": [
          {
            "工具": "[OpenShorts](/zh/power-local-llm/openshorts-review)",
            "运行方式": "Web, Docker",
            "许可证": "MIT",
            "更适合的情况": "想要同时提供托管版和自建部署的切片工具"
          },
          {
            "工具": "[FunClip](/zh/power-local-llm/funclip-review)",
            "运行方式": "Web UI",
            "许可证": "MIT",
            "更适合的情况": "想要基于 FunASR 转写的自建工具"
          },
          {
            "工具": "[Short Video Factory](/zh/power-local-llm/short-video-factory-review)",
            "运行方式": "Windows, Mac, Linux",
            "许可证": "AGPL-3.0",
            "更适合的情况": "想用自己的素材和脚本制作短视频"
          }
        ],
        "note": "请在各项目页面核对平台和许可证；这些工具未经测试对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AutoClip 真的免费吗？",
            "a": "软件按 MIT 许可证免费。云端模型、语音服务和发布服务按各自用量收费。"
          },
          {
            "q": "能完全离线运行吗？",
            "a": "项目称使用 Ollama 或 LM Studio 加本地转写时，处理留在本机。通过链接下载视频仍需联网。"
          },
          {
            "q": "为什么 Windows 首次打开会警告？",
            "a": "安装包尚未签名，SmartScreen 要求确认。请只从官方发布页下载。"
          },
          {
            "q": "处理一个视频要多久？",
            "a": "取决于电脑、模型和是否有字幕。开发者公布了自己的示例，本站未做测量。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你有长对话类视频、不想按月订阅，并愿意自己选模型、按需关闭统计，AutoClip 很合适。需要 Intel Mac 安装包或已签名的 Windows 版本则建议再等等，发布前请逐条检查短片。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[AutoClip 官网](https://autoclip.tv/)和[产品简介](https://autoclip.tv/llms-full.txt)，2026 年 12 月 25 日读取。",
          "[隐私政策](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)，2026 年 12 月 19 日更新，12 月 25 日读取。",
          "[GitHub 仓库](https://github.com/zhouxiaoka/autoclip)：README、Docker 指南、1.8.2 版本和 Issue 1375，2026 年 12 月 25 日读取。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenShorts 介绍](/zh/power-local-llm/openshorts-review) — 可自建也有托管版的切片工具。",
          "[FunClip 介绍](/zh/power-local-llm/funclip-review) — 基于转写的剪辑。",
          "[Short Video Factory 介绍](/zh/power-local-llm/short-video-factory-review) — 用自己的素材做短视频。",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具。"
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
    "title": "AutoClip: الإحصاءات مفعّلة افتراضيًا، تحقق أولًا",
    "seoTitle": "AutoClip: الإحصاءات مفعّلة افتراضيًا، تحقق أولًا",
    "intro": "[AutoClip](https://autoclip.tv/en/) تطبيق سطح مكتب مجاني بترخيص MIT من المطوّر zhouxiaoka، يحوّل الفيديو الطويل إلى مقاطع قصيرة مع ترجمة وغلاف ونص للنشر. ووفق المشروع يتم القص والمعالجة على جهازك، ويمكن أن يكون نموذج اللغة سحابيًا أو محليًا. تستند هذه المراجعة إلى الموقع الرسمي والمستودع وسياسة الخصوصية، ولم تثبّت PromptQuorum التطبيق أو تختبره.",
    "metaDescription": "يقص AutoClip الفيديو على جهازك، لكن إحصاءات الاستخدام المجهولة وتقارير الأعطال مفعّلة منذ البداية، والنموذج السحابي يتلقى نص الترجمة.",
    "twitterDescription": "يحوّل AutoClip الفيديو الطويل إلى مقاطع قصيرة على جهازك. تحقق من مفاتيح الإحصاءات وما يُرسل للسحابة ونسخة Windows غير الموقّعة.",
    "audience": "لصنّاع المحتوى والمدرّسين والمطوّرين الذين لديهم مقابلات أو برامج صوتية أو دروس طويلة ويريدون مقاطع قصيرة ومعرفة ما يغادر أجهزتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "مراجعة autoclip",
      "autoclip قص الفيديو بالذكاء الاصطناعي",
      "autoclip محلي ollama",
      "خصوصية autoclip",
      "تنزيل autoclip",
      "بديل opusclip مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip تطبيق مجاني مفتوح المصدر يقص الفيديوهات الطويلة إلى مقاطع قصيرة على جهازك.** **تحقق أولًا: إحصاءات الاستخدام المجهولة وتقارير الأعطال مفعّلة منذ البداية، والنموذج السحابي يتلقى نص الترجمة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرفع AutoClip الفيديو الخاص بي؟",
        "answer": "وفق المشروع يبقى التحرير والمعالجة محليين. يتلقى النموذج السحابي نص الترجمة والنصوص، وترسل ميزات الرؤية لقطات عينة، ويرسل التفريغ السحابي الصوت.",
        "bullets": [
          "يمكن لـ Ollama أو LM Studio التحليل محليًا.",
          "يمكن لـ Whisper أو SenseVoice التفريغ محليًا.",
          "لا تُرفع المقاطع إلا إذا اخترت النشر."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو AutoClip؟",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "البدائل",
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
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AutoClip تطبيق يعثر على اللحظات في فيديو طويل ويصدّرها مقاطع قصيرة مترجمة."
          },
          {
            "type": "plain-terms",
            "text": "تلصق رابطًا أو تختار ملفًا وتحدد المنصات، فيجهّز التطبيق المقاطع والأغلفة والنصوص لتراجعها ثم تنشرها."
          }
        ],
        "items": [
          "الترخيص MIT والبرنامج مجاني، وتحاسبك خدمات السحابة على استخدامها.",
          "الإصدار 1.8.2 صدر في 23 ديسمبر 2026، وهناك تحديثات للكود في 25 ديسمبر 2026.",
          "مثبّتات لأجهزة Mac بمعالج Apple Silicon (macOS 13 أو أحدث) وWindows 10 أو 11 بنظام 64 بت.",
          "يمكن إيقاف الإحصاءات المجهولة وتقارير الأعطال من الإعدادات.",
          "مثبّت Windows غير موقّع رقميًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والمستودع وسياسة الخصوصية التي قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق أو تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت AutoClip",
        "content": "**حدد النموذج الذي سيحلل الفيديو وراجع مفاتيح الخصوصية قبل إضافة أول فيديو.**",
        "items": [
          "البيانات: وفق [سياسة الخصوصية](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md) تُرسل إحصاءات مجهولة إلى PostHog على خوادم في الولايات المتحدة وهي مفعّلة حاليًا، وتقارير الأعطال إلى Sentry مفعّلة افتراضيًا. يمكن إيقافهما من الإعدادات ثم التطبيق. وتصف الوثيقة نفسها بأنها مسودة قالب.",
          "النماذج السحابية: مع مزوّد سحابي تُرسل إليه الترجمات والنصوص اللازمة، ولقطات إن فعّلت نموذج الرؤية، والصوت مع التفريغ السحابي. استخدام Ollama أو LM Studio مع تفريغ محلي يتجنب ذلك.",
          "المنصات: لا يوجد مثبّت لأجهزة Mac بمعالج Intel، وتستخدم Linux وهذه الأجهزة [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md). نسخة Windows [غير موقّعة بعد](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md) فيظهر تحذير SmartScreen مرة.",
          "الحقوق: تأكد من أن لك حق تنزيل الفيديو وإعادة استخدامه قبل قصه، وراجع كل مقطع من حيث السياق وأخطاء الترجمة.",
          "مشكلة معروفة: بلاغ مفتوح يقول إن حقل العنوان [يحذف المسافات بين الكلمات](https://github.com/zhouxiaoka/autoclip/issues/1375)."
        ],
        "note": "قُرئ الإصدار وحالة البلاغ في 25 ديسمبر 2026 وقد يتغيران."
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "ما هو AutoClip؟",
        "content": [
          "**يقرأ AutoClip تفريغ الفيديو الطويل ويختار مقاطع مكتملة ويضع المتحدث في الإطار ويكتب الترجمة لكل منصة.** ويذكر المشروع منصات منها TikTok وReels وYouTube Shorts وDouyin وXiaohongshu وBilibili.",
          "الكود في [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip). وإلى جانب التطبيق توجد أداة سطر أوامر وخادم MCP لوكلاء الذكاء الاصطناعي ونسخة ويب عبر Docker."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل التطبيق من [الموقع الرسمي](https://autoclip.tv/en/) أو من [أحدث إصدار على GitHub](https://github.com/zhouxiaoka/autoclip/releases/latest).**"
        ],
        "columns": [
          "النظام",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "النظام": "macOS (Apple Silicon، الإصدار 13 أو أحدث)",
            "طريقة الحصول": "[تنزيل ‎.dmg](https://github.com/zhouxiaoka/autoclip/releases/latest) أو Homebrew: brew install --cask autoclip"
          },
          {
            "النظام": "Windows 10 أو 11 (x64)",
            "طريقة الحصول": "[مثبّت ‎.exe](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "النظام": "Linux وMac بمعالج Intel والخوادم",
            "طريقة الحصول": "[الإعداد عبر Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md) ويتطلب الطرفية"
          },
          {
            "النظام": "الوكلاء والسكربتات",
            "طريقة الحصول": "سطر الأوامر أو خادم MCP: uvx autoclip-mcp"
          },
          {
            "النظام": "الموقع الرسمي",
            "طريقة الحصول": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "النظام": "الخصوصية",
            "طريقة الحصول": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "النظام": "الكود المصدري",
            "طريقة الحصول": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "الإصدار الذي راجعناه 1.8.2 بتاريخ 23 ديسمبر 2026، وآخر تحديث للكود رأيناه في 25 ديسمبر 2026. تتضمن المثبّتات Python وFFmpeg، وحجمها وفق الموقع نحو 211 MB على macOS و217 MB على Windows."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**هذه النقاط مأخوذة من صفحات المشروع ولم نختبرها.**"
        ],
        "items": [
          "**المصادر.** روابط YouTube أو Bilibili أو ملفات محلية.",
          "**الترجمة.** ترجمة صاحب الفيديو أولًا، وإلا Whisper أو SenseVoice محليًا أو خدمة صوت سحابية تضبطها.",
          "**النماذج.** مفتاحك لمزوّدين مثل Qwen وDeepSeek وGPT وGemini، أو Ollama وLM Studio محليًا.",
          "**المخرجات.** فيديو وغلاف وعنوان ووصف ووسوم وملف ZIP لكل مقطع، مع تصدير إلى برامج المونتاج.",
          "**التحرير.** محرر مدمج ومئات القوالب وميزة لنسخ الأسلوب.",
          "**النشر.** نشر اختياري عبر حسابك في Bilibili أو Upload-Post."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "الأداة",
          "طريقة التشغيل",
          "الترخيص",
          "تناسبك أكثر إذا"
        ],
        "rows": [
          {
            "الأداة": "[OpenShorts](/ar/power-local-llm/openshorts-review)",
            "طريقة التشغيل": "Web, Docker",
            "الترخيص": "MIT",
            "تناسبك أكثر إذا": "أردت أداة مقاطع بخيار مستضاف وأيضًا استضافة ذاتية"
          },
          {
            "الأداة": "[FunClip](/ar/power-local-llm/funclip-review)",
            "طريقة التشغيل": "Web UI",
            "الترخيص": "MIT",
            "تناسبك أكثر إذا": "أردت أداة ذاتية الاستضافة تعتمد على تفريغ FunASR"
          },
          {
            "الأداة": "[Short Video Factory](/ar/power-local-llm/short-video-factory-review)",
            "طريقة التشغيل": "Windows, Mac, Linux",
            "الترخيص": "AGPL-3.0",
            "تناسبك أكثر إذا": "أردت صنع فيديوهات قصيرة من موادك ونص مكتوب"
          }
        ],
        "note": "تحقق من المنصات والتراخيص في صفحة كل مشروع، فلم نقارنها باختبارات."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل AutoClip مجاني حقًا؟",
            "a": "البرنامج مجاني بترخيص MIT. أما النماذج السحابية وخدمات الصوت والنشر فتحاسب على استخدامها."
          },
          {
            "q": "هل يعمل دون اتصال بالكامل؟",
            "a": "يقول المشروع إن Ollama أو LM Studio مع تفريغ محلي يبقي المعالجة على جهازك. تنزيل فيديو من رابط يحتاج الإنترنت."
          },
          {
            "q": "لماذا يحذرني Windows عند أول تشغيل؟",
            "a": "المثبّت غير موقّع بعد فيطلب SmartScreen التأكيد. نزّله من صفحة الإصدارات الرسمية فقط."
          },
          {
            "q": "كم يستغرق الفيديو؟",
            "a": "يعتمد على جهازك والنموذج ووجود الترجمة. ينشر المطوّر أمثلته الخاصة، ولم نقس شيئًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب AutoClip من لديه فيديوهات حوارية طويلة ويريد مقاطع دون اشتراك شهري ويقبل اختيار النموذج وإيقاف الإحصاءات إن شاء. انتظر إن كنت تحتاج مثبّتًا لأجهزة Intel Mac أو نسخة Windows موقّعة، وراجع كل مقطع قبل نشره."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع AutoClip](https://autoclip.tv/) و[ملخص المنتج](https://autoclip.tv/llms-full.txt)، قُرئا في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md) المحدّثة في 19 ديسمبر 2026، قُرئت في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/zhouxiaoka/autoclip): ملف README ودليل Docker والإصدار 1.8.2 والبلاغ 1375، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenShorts](/ar/power-local-llm/openshorts-review) — أداة مقاطع باستضافة ذاتية أو خدمة.",
          "[مراجعة FunClip](/ar/power-local-llm/funclip-review) — قص يعتمد على التفريغ.",
          "[مراجعة Short Video Factory](/ar/power-local-llm/short-video-factory-review) — فيديوهات قصيرة من موادك.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    "title": "AutoClip은 사용 통계가 기본 켜짐: 확인할 점",
    "seoTitle": "AutoClip은 사용 통계가 기본 켜짐: 확인할 점",
    "intro": "[AutoClip](https://autoclip.tv/en/)은 개발자 zhouxiaoka가 만든 MIT 라이선스의 무료 데스크톱 앱으로, 긴 영상을 자막·썸네일·게시 문구가 있는 짧은 클립으로 만듭니다. 프로젝트에 따르면 편집과 렌더링은 내 컴퓨터에서 실행되고 언어 모델은 클라우드나 로컬을 고를 수 있습니다. 이 글은 공식 웹사이트, 저장소, 개인정보 처리방침을 바탕으로 하며 PromptQuorum은 AutoClip을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "AutoClip은 영상 편집을 내 컴퓨터에서 하지만 사용 통계와 오류 보고가 기본으로 켜져 있습니다. 클라우드 모델에는 자막이 전송됩니다.",
    "twitterDescription": "AutoClip은 긴 영상을 내 컴퓨터에서 짧은 클립으로 만듭니다. 통계 설정, 클라우드 전송, 서명 없는 Windows 판을 확인하십시오.",
    "audience": "긴 인터뷰, 팟캐스트, 강의에서 짧은 클립을 만들려는 분이 컴퓨터에서 무엇이 나가는지와 설치 조건을 확인할 수 있도록 정리했습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "AutoClip review",
    "targetKeywords": [
      "autoclip 리뷰",
      "autoclip AI 영상 편집",
      "autoclip 로컬 ollama",
      "autoclip 개인정보",
      "autoclip 다운로드",
      "opusclip 대안 오픈 소스"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Whisper",
      "Qwen",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Windows PC"
    ],
    "leadAnswerBlock": "**AutoClip은 긴 영상을 내 컴퓨터에서 짧은 클립으로 자르는 무료 오픈 소스 앱입니다.** **먼저 확인할 점: 익명 사용 통계와 오류 보고가 기본으로 켜져 있고, 클라우드 모델에는 자막 텍스트가 전송됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "AutoClip이 제 영상을 업로드합니까?",
        "answer": "프로젝트에 따르면 편집과 렌더링은 로컬에서 합니다. 클라우드 모델은 자막과 문구를 받고, 화면 분석 기능은 추출한 프레임을, 클라우드 전사는 음성을 보냅니다.",
        "bullets": [
          "Ollama나 LM Studio로 분석을 로컬에서 할 수 있습니다.",
          "Whisper나 SenseVoice로 로컬 전사가 가능합니다.",
          "게시를 선택할 때만 클립이 업로드됩니다."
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
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "AutoClip이란 무엇입니까",
        "anchor": "what-is-autoclip"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "대안 도구",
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
            "text": "AutoClip은 긴 영상에서 장면을 찾아 자막이 있는 짧은 클립으로 내보내는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "링크를 붙이거나 파일을 고르고 플랫폼을 선택하면, 확인 후 게시할 클립과 썸네일, 문구가 준비됩니다."
          }
        ],
        "items": [
          "라이선스는 MIT이며 프로그램은 무료이고 클라우드 업체는 각자 요금을 청구합니다.",
          "1.8.2 버전은 2026년 12월 23일에 나왔고 2026년 12월 25일에도 커밋이 있었습니다.",
          "Apple Silicon Mac(macOS 13 이상)과 64비트 Windows 10·11용 설치 파일이 있습니다.",
          "익명 통계와 오류 보고는 설정에서 끌 수 있습니다.",
          "Windows 설치 파일은 코드 서명이 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 웹사이트, 저장소, 개인정보 처리방침을 바탕으로 합니다. PromptQuorum은 설치나 테스트를 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "AutoClip을 설치하기 전에",
        "content": "**분석에 쓸 모델을 정하고 첫 영상을 넣기 전에 개인정보 설정을 확인하십시오.**",
        "items": [
          "데이터: [개인정보 처리방침](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)에 따르면 익명 사용 통계는 미국 서버의 PostHog로 전송되며 현재 켜져 있고, Sentry 오류 보고는 기본으로 켜져 있습니다. 둘 다 설정의 앱 항목에서 끌 수 있습니다. 문서는 스스로를 템플릿 초안이라고 밝힙니다.",
          "클라우드 모델: 클라우드 업체를 쓰면 필요한 자막과 문구가 전송되고, 화면 모델을 켜면 프레임이, 클라우드 전사를 쓰면 음성이 전송됩니다. Ollama나 LM Studio와 로컬 전사를 쓰면 피할 수 있습니다.",
          "플랫폼: Intel Mac용 설치 파일은 없으며 Linux와 Intel Mac은 [Docker](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md)를 씁니다. Windows 판은 [아직 서명되지 않아](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CODE_SIGNING.md) SmartScreen이 한 번 경고합니다.",
          "권리: 자르기 전에 영상을 내려받아 다시 사용할 권리가 있는지 확인하고, 클립마다 맥락과 자막 오류를 검토하십시오.",
          "알려진 문제: 제목 입력란이 [단어 사이의 공백을 지운다](https://github.com/zhouxiaoka/autoclip/issues/1375)는 미해결 신고가 있습니다."
        ],
        "note": "버전과 신고 상태는 2026년 12월 25일에 확인했으며 바뀔 수 있습니다."
      },
      "overview": {
        "id": "what-is-autoclip",
        "title": "AutoClip이란 무엇입니까",
        "content": [
          "**AutoClip은 긴 영상의 전사를 읽고 완결된 장면을 골라 화자를 화면에 맞추며 플랫폼별 자막을 만듭니다.** 프로젝트는 TikTok, Reels, YouTube Shorts, Douyin, Xiaohongshu, Bilibili 등을 대상으로 적고 있습니다.",
          "코드는 [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip)에 있습니다. 데스크톱 앱 외에 명령줄 도구, AI 에이전트용 MCP 서버, Docker 웹 버전이 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**[공식 웹사이트](https://autoclip.tv/en/)나 [GitHub 최신 릴리스](https://github.com/zhouxiaoka/autoclip/releases/latest)에서 앱을 내려받습니다.**"
        ],
        "columns": [
          "시스템",
          "받는 방법"
        ],
        "rows": [
          {
            "시스템": "macOS(Apple Silicon, 13 이상)",
            "받는 방법": "[.dmg 다운로드](https://github.com/zhouxiaoka/autoclip/releases/latest) 또는 Homebrew: brew install --cask autoclip"
          },
          {
            "시스템": "Windows 10·11(x64)",
            "받는 방법": "[.exe 설치 파일](https://github.com/zhouxiaoka/autoclip/releases/latest)"
          },
          {
            "시스템": "Linux, Intel Mac, 서버",
            "받는 방법": "[Docker 설치](https://github.com/zhouxiaoka/autoclip/blob/main/docs/DOCKER.en.md), 터미널 필요"
          },
          {
            "시스템": "에이전트와 스크립트",
            "받는 방법": "명령줄 또는 MCP 서버: uvx autoclip-mcp"
          },
          {
            "시스템": "공식 웹사이트",
            "받는 방법": "[autoclip.tv](https://autoclip.tv/en/)"
          },
          {
            "시스템": "개인정보 처리방침",
            "받는 방법": "[PRIVACY.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md)"
          },
          {
            "시스템": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/zhouxiaoka/autoclip)"
          }
        ],
        "note": "확인한 버전은 2026년 12월 23일에 공개된 1.8.2이며 마지막으로 본 커밋은 2026년 12월 25일입니다. 설치 파일은 Python과 FFmpeg를 포함하며 웹사이트 기준 macOS 약 211 MB, Windows 약 217 MB입니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래 내용은 프로젝트 페이지에서 가져온 것이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**입력.** YouTube·Bilibili 링크 또는 로컬 파일.",
          "**자막.** 작성자 자막을 먼저 쓰고, 없으면 로컬 Whisper·SenseVoice나 설정한 클라우드 음성 서비스를 씁니다.",
          "**모델.** Qwen, DeepSeek, GPT, Gemini 등의 본인 키 또는 로컬 Ollama와 LM Studio.",
          "**출력.** 클립별 영상, 썸네일, 제목, 설명, 태그, ZIP과 편집 프로그램용 타임라인 내보내기.",
          "**편집.** 내장 편집기, 수백 개의 시각 템플릿, 스타일 복제 기능.",
          "**게시.** 본인의 Bilibili 또는 Upload-Post 계정을 통한 선택적 게시."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 도구",
        "columns": [
          "도구",
          "실행 방식",
          "라이선스",
          "더 잘 맞는 경우"
        ],
        "rows": [
          {
            "도구": "[OpenShorts](/ko/power-local-llm/openshorts-review)",
            "실행 방식": "Web, Docker",
            "라이선스": "MIT",
            "더 잘 맞는 경우": "호스팅 서비스와 직접 호스팅을 모두 원할 때"
          },
          {
            "도구": "[FunClip](/ko/power-local-llm/funclip-review)",
            "실행 방식": "Web UI",
            "라이선스": "MIT",
            "더 잘 맞는 경우": "FunASR 전사 기반의 직접 호스팅 도구를 찾을 때"
          },
          {
            "도구": "[Short Video Factory](/ko/power-local-llm/short-video-factory-review)",
            "실행 방식": "Windows, Mac, Linux",
            "라이선스": "AGPL-3.0",
            "더 잘 맞는 경우": "내 소재와 대본으로 짧은 영상을 만들 때"
          }
        ],
        "note": "플랫폼과 라이선스는 각 프로젝트 페이지에서 확인하십시오. 테스트로 비교하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AutoClip은 정말 무료입니까?",
            "a": "프로그램은 MIT 라이선스로 무료입니다. 클라우드 모델, 음성 서비스, 게시 서비스는 각자 요금이 듭니다."
          },
          {
            "q": "완전히 오프라인으로 작동합니까?",
            "a": "프로젝트는 Ollama나 LM Studio와 로컬 전사를 쓰면 처리가 컴퓨터에 남는다고 설명합니다. 링크에서 영상을 받으려면 인터넷이 필요합니다."
          },
          {
            "q": "첫 실행에서 Windows가 왜 경고합니까?",
            "a": "설치 파일이 아직 서명되지 않아 SmartScreen이 확인을 요청합니다. 공식 릴리스 페이지에서만 내려받으십시오."
          },
          {
            "q": "영상 하나에 얼마나 걸립니까?",
            "a": "컴퓨터, 모델, 자막 유무에 따라 다릅니다. 개발자가 자체 예시를 공개하지만 저희는 측정하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "긴 대화형 영상이 있고 월 구독 없이 클립을 만들며 모델을 직접 고르고 원하면 통계를 끌 수 있는 분께 맞습니다. Intel Mac 설치 파일이나 서명된 Windows 판이 필요하면 기다리는 편이 낫고, 게시 전에 클립을 모두 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[AutoClip 웹사이트](https://autoclip.tv/)와 [제품 요약](https://autoclip.tv/llms-full.txt), 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://github.com/zhouxiaoka/autoclip/blob/main/docs/PRIVACY.en.md), 2026년 12월 19일 개정, 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/zhouxiaoka/autoclip): README, Docker 안내, 1.8.2 릴리스, 이슈 1375, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenShorts 소개](/ko/power-local-llm/openshorts-review) — 직접 호스팅과 서비스형 클립 도구.",
          "[FunClip 소개](/ko/power-local-llm/funclip-review) — 전사 기반 클립 편집.",
          "[Short Video Factory 소개](/ko/power-local-llm/short-video-factory-review) — 내 소재로 만드는 짧은 영상.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 모든 로컬 AI 도구."
        ]
      }
    }
  },
}
