// Remiqora Review: local AI music studio with several song engines, stems and a multitrack editor
// Slug: remiqora-review
// Sources (all read 2026-12-25, no hands-on testing): remiqora.com, github.com/inikolax/remiqora (README, release v0.9.0),
// github.com/multimodal-art-projection/YuE MODEL_LICENSE. No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://remiqora.com",
    "nugget": {
      "angle": "commercial use of a song depends on the engine that made it",
      "fact": "The website says YuE2 tracks are for non-commercial use only, while the README and the YuE model licence grant people acting on their own permission to sell them.",
      "sourceUrl": "https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Remiqora Review: Free Local AI Music Studio With Stems",
    "seoTitle": "Remiqora: Selling Songs Depends on the Engine You Pick",
    "intro": "Remiqora is a free, MIT-licensed music studio for Windows, macOS and Linux that runs open song models on your own computer, with stem splitting and a multitrack editor. Latest release: version 0.9.0, a pre-release of 15 December 2026. This review reports the official website, repository and model licence; PromptQuorum has not installed or tested Remiqora.",
    "metaDescription": "Remiqora is a free MIT music studio that runs on your computer, but whether you may sell a song depends on the engine. Check that and the GPU needs.",
    "twitterDescription": "Remiqora is a free MIT music studio that runs on your computer, but whether you may sell a song depends on the engine. Check that and the GPU needs.",
    "audience": "Musicians and creators who want local song generation and need to know licences, hardware and installer limits first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "remiqora review",
      "local ai music generator",
      "yue2 ace-step local app",
      "ai song generator with stems offline",
      "can i sell ai generated songs yue2"
    ],
    "leadAnswerBlock": "**Remiqora is a free local AI music studio where the rights to sell a song depend on which engine made it.** The website and the README do not word the YuE2 rule the same way.",
    "quickAnswerTop": {
      "en": {
        "question": "Can you sell music made with Remiqora?",
        "answer": "It depends on the engine. The website calls YuE2 non-commercial, but the README and the YuE model licence let individuals sell their songs, while companies need a licence. ACE-Step is MIT-licensed.",
        "bullets": [
          "Free under MIT, with no account.",
          "Needs an NVIDIA RTX card or an Apple Silicon Mac.",
          "Unsigned, experimental installers.",
          "Downloads run from about 18 GB to about 95 GB."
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
        "label": "Before You Install Remiqora",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Remiqora?",
        "anchor": "what-is-remiqora"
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
        "label": "What We Could Not Verify",
        "anchor": "not-verified"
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
            "text": "Remiqora is a free music studio that generates songs with open AI models on your own computer and lets you edit them as stems."
          },
          {
            "type": "plain-terms",
            "text": "You type an idea or lyrics, pick an engine, and get takes that you can split into vocals and instruments, rearrange and export."
          }
        ],
        "items": [
          "Version 0.9.0, a pre-release of 15 December 2026.",
          "Code licence: MIT; each model has its own licence.",
          "Desktop installers for Windows (NVIDIA) and Apple Silicon Macs; Linux runs from source.",
          "Installers are unsigned and called experimental by the maker.",
          "The maker says prompts and tracks never leave your machine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Everything here comes from the Remiqora website, repository and the YuE licence, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the app. This is not legal advice."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Remiqora",
        "content": "**Check the licence of the engine before you publish or sell a track.** This is not legal advice.",
        "items": [
          "Selling: the [YuE model licence](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) grants people acting on their own permission to monetize YuE2 songs; companies need a licence. The website says non-commercial only, and, according to the README, the Hugging Face copy is plain CC BY-NC.",
          "Other engines: Stable Audio 3 and ACE Music V1 Flash allow commercial use with revenue conditions; SheetSage2 and MuScriptor weights are CC BY-NC 4.0.",
          "Hardware: Windows needs an NVIDIA RTX 20-series or newer card with driver 580 or newer; Intel Macs are not supported.",
          "Installers: they are unsigned, so SmartScreen or Gatekeeper warns you, and the README says Windows 11 Smart App Control blocks the engines. Download only from the [releases page](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) or remiqora.com.",
          "Alternatives: [YoVoice](/power-local-llm/yovoice-review), [Murmur](/power-local-llm/murmur-review) or [AudioSmith](/power-local-llm/audiosmith-review)."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Remiqora."
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "What Is Remiqora?",
        "content": [
          "**Remiqora puts several open music engines behind one interface: YuE2, ACE-Step 1.5, Stable Audio 3 and ACE Music V1 Flash.** It adds stem separation with Demucs, a notes editor, a library, album covers and a multitrack editor with an AI arranger.",
          "The developer is Nikolay Cherkashin. No company address or legal notice was found on the website or in the repository."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download Remiqora from [remiqora.com](https://remiqora.com) or the releases page on GitHub; it is free.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Details": "[Setup EXE](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); NVIDIA RTX 20-series or newer"
          },
          {
            "Option": "macOS",
            "Details": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); Apple Silicon only"
          },
          {
            "Option": "Linux",
            "Details": "Setup script from the repository; no installer"
          },
          {
            "Option": "Website",
            "Details": "[remiqora.com](https://remiqora.com)"
          },
          {
            "Option": "Privacy policy",
            "Details": "None found; the website and README state what stays local"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub repository](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "The release files come with SHA-256 sums. All releases so far are marked as pre-releases."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**The graphics card decides which engines and precision you can use.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What the sources say": "NVIDIA RTX 20-series or newer, driver 580 or newer"
          },
          {
            "Item": "Mac",
            "What the sources say": "Apple Silicon; the maker tested on an M5 with 24 GB"
          },
          {
            "Item": "Video memory",
            "What the sources say": "YuE2 q4_0 for 8 GB cards, q8_0 about 9 GB; ACE Music about 13 GB; ACE-Step XL base 16 GB"
          },
          {
            "Item": "Disk space",
            "What the sources say": "About 18 GB for ACE-Step, up to about 95 GB for everything"
          },
          {
            "Item": "Internet",
            "What the sources say": "Needed for the model downloads; generation then works offline, per the maker"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features are described by the maker; none has been tested here.**"
        ],
        "items": [
          "**Songs from a phrase** with a local prompt assistant (Qwen3.5) that writes style and lyrics.",
          "**Four engines** for songs with vocals, instrumentals and sound effects.",
          "**Stem separation** and MIDI transcription.",
          "**Multitrack editor** with effects, piano roll, drum grid and WAV or MP3 export.",
          "**AI arranger** that adds drums, bass, strings or a new section.",
          "**Interface in 20 languages**, of which all but Russian and English are machine translations."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The website says Remiqora has no telemetry of its own, and that prompts and tracks never leave your machine.** The README says the server answers only to your own computer by default.",
          "Opening it to your home network is opt-in through the REMIQORA_HOST setting, and we found no built-in login in the sources. Model downloads and the YouTube video on the website use the network."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum has not inspected the app's network traffic or audited the code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "What We Could Not Verify",
        "items": [
          "**Sound quality and speed.** No independent benchmark was found, and PromptQuorum ran none.",
          "**Licence texts of every engine.** Only the YuE licence was read here; the other terms are as the README summarises them.",
          "**Offline behaviour.** Not tested after the model downloads.",
          "**Legal operator.** No company, address or terms were found."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[YoVoice](/power-local-llm/yovoice-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Desktop studio for speech and voice work that also writes songs with local models"
          },
          {
            "App": "[Murmur](/power-local-llm/murmur-review)",
            "Platforms": "iOS",
            "Price / license": "Freemium / closed source",
            "Key difference": "iPhone app that composes instrumental music on the device"
          },
          {
            "App": "[AudioSmith](/power-local-llm/audiosmith-review)",
            "Platforms": "Mac",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Mac voice studio with speech, dubbing and music models"
          }
        ],
        "note": "Check current prices and licences on each maker's page; none of these was compared with Remiqora in a test."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Remiqora free?",
            "a": "Yes. The code is MIT-licensed, with no account or subscription. You supply the hardware."
          },
          {
            "q": "Does it run on Intel Macs?",
            "a": "No. The maker says Macs need Apple Silicon."
          },
          {
            "q": "Is there a Linux installer?",
            "a": "Not yet. Linux with an NVIDIA card runs from source through community-contributed scripts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Remiqora offers an unusually wide local music workflow for a free app: several engines, stems and an editor in one place. The limits are just as clear: it is a pre-release with unsigned installers, needs a capable graphics card and large downloads, and the commercial rules differ by engine. It suits creators who read the licence of the engine they use; anyone who needs a finished, signed product should wait."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Remiqora website](https://remiqora.com) — features, hardware, licence summary and privacy statements, read 25 December 2026.",
          "[README](https://github.com/inikolax/remiqora) — engines, requirements, licences and warnings, read 25 December 2026.",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — release assets and date, 15 December 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — the individual creator permission for YuE2 weights."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[YoVoice Review](/power-local-llm/yovoice-review) — local speech and song studio",
          "[Murmur Review](/power-local-llm/murmur-review) — on-device instrumental music on iPhone",
          "[AudioSmith Review](/power-local-llm/audiosmith-review) — open-source Mac voice studio",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Remiqora Review: Free Local AI Music Studio With Stems",
      "description": "Remiqora is a free MIT music studio that runs on your computer, but whether you may sell a song depends on the engine. Check that and the GPU needs.",
      "url": "https://www.promptquorum.com/power-local-llm/remiqora-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Remiqora",
          "operatingSystem": "Windows, macOS, Linux",
          "softwareVersion": "0.9.0",
          "url": "https://remiqora.com",
          "applicationCategory": "MultimediaApplication"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/remiqora-review"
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
          "name": "Remiqora Review: Free Local AI Music Studio With Stems",
          "item": "https://www.promptquorum.com/power-local-llm/remiqora-review"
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
    "title": "Remiqora im Test: Kostenloses Musikstudio mit lokaler KI",
    "seoTitle": "Remiqora: Songs verkaufen? Das hängt an der Engine",
    "intro": "Remiqora ist ein kostenloses Musikstudio unter MIT-Lizenz für Windows, macOS und Linux, das offene Songmodelle auf dem eigenen Rechner ausführt, mit Stem-Trennung und Mehrspur-Editor. Neueste Version: 0.9.0, eine Vorabversion vom 15. Dezember 2026. Dieser Test gibt Website, Repository und Modelllizenz wieder; PromptQuorum hat Remiqora nicht installiert oder getestet.",
    "metaDescription": "Remiqora ist ein kostenloses MIT-Musikstudio auf dem eigenen Rechner. Ob Sie einen Song verkaufen dürfen, hängt jedoch von der gewählten Engine ab.",
    "twitterDescription": "Remiqora ist ein kostenloses MIT-Musikstudio auf dem eigenen Rechner. Ob Sie einen Song verkaufen dürfen, hängt jedoch von der gewählten Engine ab.",
    "audience": "Musikerinnen, Musiker und Creator, die Songs lokal erzeugen und vorher Lizenzen, Hardware und Grenzen der Installer kennen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "remiqora test",
      "lokaler ki musikgenerator",
      "yue2 ace-step lokale app",
      "ki songgenerator mit stems offline",
      "ki songs verkaufen yue2"
    ],
    "leadAnswerBlock": "**Remiqora ist ein kostenloses Musikstudio mit lokaler KI, bei dem die Verkaufsrechte davon abhängen, welche Engine den Song erzeugt hat.** Website und README formulieren die YuE2-Regel nicht gleich.",
    "quickAnswerTop": {
      "de": {
        "question": "Darf man mit Remiqora erzeugte Musik verkaufen?",
        "answer": "Das hängt von der Engine ab. Die Website nennt YuE2 nicht kommerziell, doch laut README und YuE-Modelllizenz dürfen Einzelpersonen ihre Songs verkaufen, Firmen brauchen eine Lizenz. ACE-Step steht unter MIT.",
        "bullets": [
          "Kostenlos unter MIT, ohne Konto.",
          "Braucht eine NVIDIA-RTX-Karte oder einen Mac mit Apple Silicon.",
          "Unsignierte, experimentelle Installer.",
          "Downloads von rund 18 GB bis rund 95 GB."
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
        "label": "Bevor Sie Remiqora installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Remiqora?",
        "anchor": "what-is-remiqora"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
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
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "not-verified"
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
            "text": "Remiqora ist ein kostenloses Musikstudio, das Songs mit offenen KI-Modellen auf dem eigenen Rechner erzeugt und als Stems bearbeiten lässt."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben eine Idee oder einen Text ein, wählen eine Engine und erhalten Takes, die sich in Gesang und Instrumente trennen, umarrangieren und exportieren lassen."
          }
        ],
        "items": [
          "Version 0.9.0, eine Vorabversion vom 15. Dezember 2026.",
          "Code-Lizenz: MIT; jedes Modell hat eine eigene Lizenz.",
          "Desktop-Installer für Windows (NVIDIA) und Macs mit Apple Silicon; Linux läuft aus dem Quellcode.",
          "Die Installer sind unsigniert und laut Entwickler experimentell.",
          "Laut Entwickler verlassen Prompts und Tracks den Rechner nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Alle Angaben stammen von Website, Repository und YuE-Lizenz, gelesen am 25. Dezember 2026. PromptQuorum hat die App nicht installiert, ausgeführt oder gemessen. Dies ist keine Rechtsberatung."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Remiqora installieren",
        "content": "**Prüfen Sie die Lizenz der Engine, bevor Sie einen Track veröffentlichen oder verkaufen.** Dies ist keine Rechtsberatung.",
        "items": [
          "Verkaufen: Die [YuE-Modelllizenz](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) erlaubt Einzelpersonen, YuE2-Songs zu vermarkten; Firmen brauchen eine Lizenz. Die Website spricht von rein nicht kommerzieller Nutzung, und die Kopie bei Hugging Face ist laut README reines CC BY-NC.",
          "Andere Engines: Stable Audio 3 und ACE Music V1 Flash erlauben kommerzielle Nutzung mit Umsatzbedingungen; die Gewichte von SheetSage2 und MuScriptor stehen unter CC BY-NC 4.0.",
          "Hardware: Windows braucht eine NVIDIA RTX ab der 20er-Serie mit Treiber 580 oder neuer; Intel-Macs werden nicht unterstützt.",
          "Installer: Sie sind unsigniert, daher warnt SmartScreen oder Gatekeeper, und laut README blockiert Smart App Control unter Windows 11 die Engines. Laden Sie nur von der [Releases-Seite](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) oder von remiqora.com.",
          "Alternativen: [YoVoice](/de/power-local-llm/yovoice-review), [Murmur](/de/power-local-llm/murmur-review) oder [AudioSmith](/de/power-local-llm/audiosmith-review)."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Remiqora nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "Was ist Remiqora?",
        "content": [
          "**Remiqora vereint mehrere offene Musik-Engines in einer Oberfläche: YuE2, ACE-Step 1.5, Stable Audio 3 und ACE Music V1 Flash.** Dazu kommen Stem-Trennung mit Demucs, ein Noteneditor, eine Bibliothek, Albumcover und ein Mehrspur-Editor mit KI-Arrangeur.",
          "Entwickler ist Nikolay Cherkashin. Auf Website und im Repository fanden wir weder Firmenanschrift noch Impressum."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie Remiqora von [remiqora.com](https://remiqora.com) oder der Releases-Seite auf GitHub; die App ist kostenlos.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Details": "[Setup-EXE](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); NVIDIA RTX ab der 20er-Serie"
          },
          {
            "Option": "macOS",
            "Details": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); nur Apple Silicon"
          },
          {
            "Option": "Linux",
            "Details": "Einrichtungsskript aus dem Repository; kein Installer"
          },
          {
            "Option": "Website",
            "Details": "[remiqora.com](https://remiqora.com)"
          },
          {
            "Option": "Datenschutz",
            "Details": "Keine Erklärung gefunden; Website und README beschreiben, was lokal bleibt"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub-Repository](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "Zu den Release-Dateien gibt es SHA-256-Summen. Alle bisherigen Releases sind als Vorabversionen markiert."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "content": [
          "**Die Grafikkarte entscheidet, welche Engines und welche Präzision nutzbar sind.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Laut Quellen": "NVIDIA RTX ab der 20er-Serie, Treiber 580 oder neuer"
          },
          {
            "Punkt": "Mac",
            "Laut Quellen": "Apple Silicon; laut Entwickler auf einem M5 mit 24 GB getestet"
          },
          {
            "Punkt": "Grafikspeicher",
            "Laut Quellen": "YuE2 q4_0 für 8-GB-Karten, q8_0 rund 9 GB; ACE Music rund 13 GB; ACE-Step XL base 16 GB"
          },
          {
            "Punkt": "Speicherplatz",
            "Laut Quellen": "Rund 18 GB für ACE-Step, bis rund 95 GB für alles"
          },
          {
            "Punkt": "Internet",
            "Laut Quellen": "Für die Modell-Downloads nötig; danach laut Entwickler offline"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Diese Funktionen beschreibt der Entwickler; keine wurde hier getestet.**"
        ],
        "items": [
          "**Songs aus einem Satz** mit einem lokalen Prompt-Assistenten (Qwen3.5), der Stil und Text schreibt.",
          "**Vier Engines** für Songs mit Gesang, Instrumentals und Soundeffekte.",
          "**Stem-Trennung** und MIDI-Transkription.",
          "**Mehrspur-Editor** mit Effekten, Piano Roll, Drum-Raster und Export als WAV oder MP3.",
          "**KI-Arrangeur**, der Schlagzeug, Bass, Streicher oder einen neuen Abschnitt ergänzt.",
          "**Oberfläche in 20 Sprachen**, außer Russisch und Englisch maschinell übersetzt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Website hat Remiqora keine eigene Telemetrie, und Prompts und Tracks verlassen den Rechner nicht.** Laut README antwortet der Server standardmäßig nur dem eigenen Rechner.",
          "Die Freigabe im Heimnetz ist eine bewusste Einstellung über REMIQORA_HOST, und in den Quellen fanden wir keine eingebaute Anmeldung. Modell-Downloads und das YouTube-Video auf der Website nutzen das Netz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Entwicklers. PromptQuorum hat weder den Netzwerkverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Klangqualität und Tempo.** Ein unabhängiger Benchmark wurde nicht gefunden, PromptQuorum hat keinen durchgeführt.",
          "**Lizenztexte aller Engines.** Gelesen wurde nur die YuE-Lizenz; die übrigen Bedingungen geben wir wie im README wieder.",
          "**Offline-Verhalten.** Nach den Modell-Downloads nicht getestet.",
          "**Rechtlicher Betreiber.** Weder Firma, Anschrift noch Nutzungsbedingungen gefunden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[YoVoice](/de/power-local-llm/yovoice-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Desktop-Studio für Sprache und Stimmen, das mit lokalen Modellen auch Songs schreibt"
          },
          {
            "App": "[Murmur](/de/power-local-llm/murmur-review)",
            "Plattformen": "iOS",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wichtigster Unterschied": "iPhone-App, die Instrumentalmusik auf dem Gerät komponiert"
          },
          {
            "App": "[AudioSmith](/de/power-local-llm/audiosmith-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Mac-Sprachstudio mit Sprach-, Synchron- und Musikmodellen"
          }
        ],
        "note": "Prüfen Sie aktuelle Preise und Lizenzen auf den Anbieterseiten; keines wurde im Test mit Remiqora verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Remiqora kostenlos?",
            "a": "Ja. Der Code steht unter MIT, ohne Konto und Abo. Die Hardware stellen Sie."
          },
          {
            "q": "Läuft es auf Intel-Macs?",
            "a": "Nein. Laut Entwickler ist Apple Silicon nötig."
          },
          {
            "q": "Gibt es einen Linux-Installer?",
            "a": "Noch nicht. Unter Linux mit NVIDIA-Karte läuft die App aus dem Quellcode über Skripte aus der Community."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Remiqora bietet für eine kostenlose App einen ungewöhnlich breiten lokalen Musik-Workflow: mehrere Engines, Stems und Editor an einem Ort. Die Grenzen sind ebenso klar: Vorabversion mit unsignierten Installern, eine leistungsfähige Grafikkarte, große Downloads und je nach Engine andere Regeln für kommerzielle Nutzung. Geeignet für alle, die die Lizenz ihrer Engine lesen; wer ein fertiges, signiertes Produkt braucht, sollte warten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Remiqora website](https://remiqora.com) — Funktionen, Hardware, Lizenzübersicht und Datenschutzaussagen, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/inikolax/remiqora) — Engines, Voraussetzungen, Lizenzen und Warnungen, gelesen am 25. Dezember 2026.",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — Release-Dateien und Datum, 15. Dezember 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — die Erlaubnis für Einzelschaffende zu den YuE2-Gewichten."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[YoVoice im Test](/de/power-local-llm/yovoice-review) — lokales Sprach- und Songstudio",
          "[Murmur im Test](/de/power-local-llm/murmur-review) — Instrumentalmusik auf dem iPhone",
          "[AudioSmith im Test](/de/power-local-llm/audiosmith-review) — Open-Source-Sprachstudio für den Mac",
          "[Verzeichnis lokaler KI-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick"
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
    "title": "Test de Remiqora : studio musical gratuit à IA locale",
    "seoTitle": "Remiqora : vendre un morceau dépend du moteur choisi",
    "intro": "Remiqora est un studio musical gratuit sous licence MIT pour Windows, macOS et Linux, qui exécute des modèles de chansons ouverts sur votre ordinateur, avec séparation de pistes et éditeur multipiste. Dernière version : 0.9.0, une préversion du 15 décembre 2026. Ce test reprend le site, le dépôt et la licence du modèle ; PromptQuorum n’a ni installé ni testé Remiqora.",
    "metaDescription": "Remiqora est un studio musical gratuit sous licence MIT sur votre ordinateur, mais le droit de vendre un morceau dépend du moteur. Vérifiez avant.",
    "twitterDescription": "Remiqora est un studio musical gratuit sous licence MIT sur votre ordinateur, mais le droit de vendre un morceau dépend du moteur. Vérifiez avant.",
    "audience": "Musiciens et créateurs qui veulent générer des chansons en local et connaître d’abord les licences, le matériel et les limites des installateurs.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "avis remiqora",
      "générateur de musique ia local",
      "application locale yue2 ace-step",
      "générateur de chansons ia avec stems hors ligne",
      "vendre une chanson ia yue2"
    ],
    "leadAnswerBlock": "**Remiqora est un studio musical gratuit à IA locale où le droit de vendre un morceau dépend du moteur qui l’a produit.** Le site et le README ne formulent pas la règle de YuE2 de la même façon.",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on vendre la musique créée avec Remiqora ?",
        "answer": "Cela dépend du moteur. Le site dit YuE2 non commercial, mais le README et la licence du modèle YuE permettent aux particuliers de vendre leurs chansons, les entreprises devant obtenir une licence. ACE-Step est sous MIT.",
        "bullets": [
          "Gratuit sous licence MIT, sans compte.",
          "Exige une carte NVIDIA RTX ou un Mac Apple Silicon.",
          "Installateurs non signés et expérimentaux.",
          "Téléchargements d’environ 18 à 95 Go."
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
        "label": "Avant d’installer Remiqora",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Remiqora ?",
        "anchor": "what-is-remiqora"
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
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "not-verified"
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
            "text": "Remiqora est un studio musical gratuit qui génère des chansons avec des modèles d’IA ouverts sur votre ordinateur et permet de les éditer en pistes séparées."
          },
          {
            "type": "plain-terms",
            "text": "Vous saisissez une idée ou des paroles, choisissez un moteur et obtenez des prises à séparer en voix et instruments, réarranger et exporter."
          }
        ],
        "items": [
          "Version 0.9.0, préversion du 15 décembre 2026.",
          "Licence du code : MIT ; chaque modèle a sa propre licence.",
          "Installateurs pour Windows (NVIDIA) et Mac Apple Silicon ; sous Linux, depuis les sources.",
          "Installateurs non signés, qualifiés d’expérimentaux par l’auteur.",
          "Selon l’auteur, les prompts et les morceaux ne quittent pas votre machine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tout provient du site, du dépôt et de la licence YuE, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré l’application. Ceci ne constitue pas un conseil juridique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Remiqora",
        "content": "**Vérifiez la licence du moteur avant de publier ou de vendre un morceau.** Ceci ne constitue pas un conseil juridique.",
        "items": [
          "Vente : la [licence du modèle YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) autorise les particuliers à monétiser les chansons YuE2 ; les entreprises doivent obtenir une licence. Le site parle d’usage non commercial uniquement, et, selon le README, la copie sur Hugging Face est une simple CC BY-NC.",
          "Autres moteurs : Stable Audio 3 et ACE Music V1 Flash autorisent l’usage commercial sous conditions de chiffre d’affaires ; les poids de SheetSage2 et MuScriptor sont en CC BY-NC 4.0.",
          "Matériel : sous Windows, une NVIDIA RTX série 20 ou plus récente avec pilote 580 ou plus ; les Mac Intel ne sont pas pris en charge.",
          "Installateurs : non signés, ils déclenchent SmartScreen ou Gatekeeper, et le README indique que Smart App Control de Windows 11 bloque les moteurs. Téléchargez seulement depuis la [page des versions](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) ou remiqora.com.",
          "Alternatives : [YoVoice](/fr/power-local-llm/yovoice-review), [Murmur](/fr/power-local-llm/murmur-review) ou [AudioSmith](/fr/power-local-llm/audiosmith-review)."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Remiqora."
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "Qu’est-ce que Remiqora ?",
        "content": [
          "**Remiqora réunit plusieurs moteurs musicaux ouverts dans une interface : YuE2, ACE-Step 1.5, Stable Audio 3 et ACE Music V1 Flash.** S’y ajoutent la séparation de pistes avec Demucs, un éditeur de notes, une bibliothèque, des pochettes et un éditeur multipiste avec arrangeur IA.",
          "Le développeur est Nikolay Cherkashin. Ni adresse d’entreprise ni mentions légales n’ont été trouvées sur le site ou dans le dépôt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez Remiqora sur [remiqora.com](https://remiqora.com) ou la page des versions GitHub ; c’est gratuit.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Détails": "[Installateur EXE](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) ; NVIDIA RTX série 20 ou plus récente"
          },
          {
            "Option": "macOS",
            "Détails": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) ; Apple Silicon uniquement"
          },
          {
            "Option": "Linux",
            "Détails": "Script d’installation du dépôt ; pas d’installateur"
          },
          {
            "Option": "Site web",
            "Détails": "[remiqora.com](https://remiqora.com)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "Aucune politique trouvée ; le site et le README décrivent ce qui reste local"
          },
          {
            "Option": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "Les fichiers de version ont des sommes SHA-256. Toutes les versions publiées sont marquées comme préversions."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**La carte graphique détermine les moteurs et la précision utilisables.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Selon les sources": "NVIDIA RTX série 20 ou plus récente, pilote 580 ou plus"
          },
          {
            "Élément": "Mac",
            "Selon les sources": "Apple Silicon ; testé par l’auteur sur un M5 de 24 Go"
          },
          {
            "Élément": "Mémoire vidéo",
            "Selon les sources": "YuE2 q4_0 pour les cartes 8 Go, q8_0 environ 9 Go ; ACE Music environ 13 Go ; ACE-Step XL base 16 Go"
          },
          {
            "Élément": "Espace disque",
            "Selon les sources": "Environ 18 Go pour ACE-Step, jusqu’à environ 95 Go pour tout"
          },
          {
            "Élément": "Internet",
            "Selon les sources": "Nécessaire pour télécharger les modèles ; ensuite hors ligne, selon l’auteur"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions sont décrites par l’auteur ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Des chansons à partir d’une phrase** avec un assistant local (Qwen3.5) qui écrit le style et les paroles.",
          "**Quatre moteurs** pour chansons chantées, instrumentaux et effets sonores.",
          "**Séparation de pistes** et transcription MIDI.",
          "**Éditeur multipiste** avec effets, piano roll, grille de batterie et export WAV ou MP3.",
          "**Arrangeur IA** qui ajoute batterie, basse, cordes ou une nouvelle section.",
          "**Interface en 20 langues**, traduites par machine sauf le russe et l’anglais."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le site, Remiqora n’a pas de télémétrie propre et les prompts et morceaux ne quittent pas votre machine.** Selon le README, le serveur ne répond par défaut qu’à votre ordinateur.",
          "L’ouvrir au réseau domestique est une option à activer via REMIQORA_HOST, et nous n’avons trouvé aucune connexion intégrée dans les sources. Les téléchargements de modèles et la vidéo YouTube du site utilisent le réseau."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’auteur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité sonore et vitesse.** Aucun test indépendant trouvé, et PromptQuorum n’en a fait aucun.",
          "**Textes de licence de tous les moteurs.** Seule la licence YuE a été lue ; les autres conditions sont reprises du README.",
          "**Fonctionnement hors ligne.** Non testé après les téléchargements.",
          "**Responsable légal.** Ni entreprise, ni adresse, ni conditions trouvées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[YoVoice](/fr/power-local-llm/yovoice-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Studio de bureau pour la voix, qui écrit aussi des chansons avec des modèles locaux"
          },
          {
            "Application": "[Murmur](/fr/power-local-llm/murmur-review)",
            "Plateformes": "iOS",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Application iPhone qui compose de la musique instrumentale sur l’appareil"
          },
          {
            "Application": "[AudioSmith](/fr/power-local-llm/audiosmith-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Studio vocal pour Mac avec modèles de voix, doublage et musique"
          }
        ],
        "note": "Vérifiez les prix et licences actuels chez chaque éditeur ; aucun n’a été comparé à Remiqora par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Remiqora est-il gratuit ?",
            "a": "Oui. Le code est sous licence MIT, sans compte ni abonnement. Vous fournissez le matériel."
          },
          {
            "q": "Fonctionne-t-il sur les Mac Intel ?",
            "a": "Non. Selon l’auteur, Apple Silicon est requis."
          },
          {
            "q": "Y a-t-il un installateur Linux ?",
            "a": "Pas encore. Sous Linux avec une carte NVIDIA, on l’exécute depuis les sources avec des scripts communautaires."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Remiqora offre, pour une application gratuite, un flux musical local très large : plusieurs moteurs, des pistes séparées et un éditeur au même endroit. Les limites sont tout aussi nettes : préversion à installateurs non signés, carte graphique solide, gros téléchargements et règles commerciales différentes selon le moteur. Elle convient à qui lit la licence de son moteur ; qui veut un produit fini et signé devrait attendre."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Remiqora website](https://remiqora.com) — fonctions, matériel, résumé des licences et confidentialité, lus le 25 décembre 2026.",
          "[README](https://github.com/inikolax/remiqora) — moteurs, configuration, licences et avertissements, lus le 25 décembre 2026.",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — fichiers et date de la version, 15 décembre 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — l’autorisation individuelle pour les poids de YuE2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de YoVoice](/fr/power-local-llm/yovoice-review) — studio local de voix et de chansons",
          "[Test de Murmur](/fr/power-local-llm/murmur-review) — musique instrumentale sur iPhone",
          "[Test d’AudioSmith](/fr/power-local-llm/audiosmith-review) — studio vocal libre pour Mac",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — tout le catalogue des outils d’IA locale"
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
    "title": "Análisis de Remiqora: estudio musical gratis con IA local",
    "seoTitle": "Remiqora: vender una canción depende del motor elegido",
    "intro": "Remiqora es un estudio musical gratuito con licencia MIT para Windows, macOS y Linux que ejecuta modelos abiertos de canciones en tu ordenador, con separación de pistas y editor multipista. Última versión: 0.9.0, una versión preliminar del 15 de diciembre de 2026. Este análisis recoge la web, el repositorio y la licencia del modelo; PromptQuorum no ha instalado ni probado Remiqora.",
    "metaDescription": "Remiqora es un estudio musical gratuito con licencia MIT en tu ordenador, pero poder vender una canción depende del motor. Compruébalo antes.",
    "twitterDescription": "Remiqora es un estudio musical gratuito con licencia MIT en tu ordenador, pero poder vender una canción depende del motor. Compruébalo antes.",
    "audience": "Músicos y creadores que quieren generar canciones en local y conocer antes las licencias, el hardware y los límites de los instaladores.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "remiqora opiniones",
      "generador de música ia local",
      "app local yue2 ace-step",
      "generador de canciones ia con pistas sin conexión",
      "vender canciones ia yue2"
    ],
    "leadAnswerBlock": "**Remiqora es un estudio musical gratuito con IA local en el que poder vender una canción depende del motor que la creó.** La web y el README no formulan igual la norma de YuE2.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede vender la música creada con Remiqora?",
        "answer": "Depende del motor. La web dice que YuE2 es no comercial, pero el README y la licencia del modelo YuE permiten a particulares vender sus canciones, y las empresas necesitan licencia. ACE-Step es MIT.",
        "bullets": [
          "Gratis con licencia MIT, sin cuenta.",
          "Requiere una tarjeta NVIDIA RTX o un Mac con Apple Silicon.",
          "Instaladores experimentales sin firmar.",
          "Descargas de unos 18 a 95 GB."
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
        "label": "Antes de instalar Remiqora",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Remiqora?",
        "anchor": "what-is-remiqora"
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
        "label": "Lo que no pudimos verificar",
        "anchor": "not-verified"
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
            "text": "Remiqora es un estudio musical gratuito que genera canciones con modelos de IA abiertos en tu ordenador y permite editarlas por pistas."
          },
          {
            "type": "plain-terms",
            "text": "Escribes una idea o una letra, eliges un motor y obtienes tomas que puedes separar en voz e instrumentos, reordenar y exportar."
          }
        ],
        "items": [
          "Versión 0.9.0, preliminar del 15 de diciembre de 2026.",
          "Licencia del código: MIT; cada modelo tiene la suya.",
          "Instaladores para Windows (NVIDIA) y Mac con Apple Silicon; en Linux, desde el código.",
          "Los instaladores no están firmados y el autor los llama experimentales.",
          "Según el autor, las indicaciones y las canciones no salen de tu equipo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Todo procede de la web, el repositorio y la licencia de YuE, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido la aplicación. Esto no es asesoramiento legal."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Remiqora",
        "content": "**Comprueba la licencia del motor antes de publicar o vender una canción.** Esto no es asesoramiento legal.",
        "items": [
          "Venta: la [licencia del modelo YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) permite a particulares monetizar canciones de YuE2; las empresas necesitan licencia. La web habla de uso solo no comercial y, según el README, la copia en Hugging Face es una CC BY-NC sin más.",
          "Otros motores: Stable Audio 3 y ACE Music V1 Flash permiten uso comercial con condiciones de ingresos; los pesos de SheetSage2 y MuScriptor son CC BY-NC 4.0.",
          "Hardware: en Windows hace falta una NVIDIA RTX serie 20 o posterior con controlador 580 o superior; los Mac con Intel no son compatibles.",
          "Instaladores: sin firma, así que SmartScreen o Gatekeeper avisan, y el README dice que Smart App Control de Windows 11 bloquea los motores. Descarga solo desde la [página de versiones](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) o remiqora.com.",
          "Alternativas: [YoVoice](/es/power-local-llm/yovoice-review), [Murmur](/es/power-local-llm/murmur-review) o [AudioSmith](/es/power-local-llm/audiosmith-review)."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Remiqora."
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "¿Qué es Remiqora?",
        "content": [
          "**Remiqora reúne varios motores musicales abiertos en una interfaz: YuE2, ACE-Step 1.5, Stable Audio 3 y ACE Music V1 Flash.** Añade separación de pistas con Demucs, un editor de notas, biblioteca, portadas y un editor multipista con arreglista de IA.",
          "El desarrollador es Nikolay Cherkashin. No se encontró dirección de empresa ni aviso legal en la web ni en el repositorio."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga Remiqora desde [remiqora.com](https://remiqora.com) o la página de versiones en GitHub; es gratis.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Detalles": "[Instalador EXE](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); NVIDIA RTX serie 20 o posterior"
          },
          {
            "Opción": "macOS",
            "Detalles": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); solo Apple Silicon"
          },
          {
            "Opción": "Linux",
            "Detalles": "Script del repositorio; no hay instalador"
          },
          {
            "Opción": "Web",
            "Detalles": "[remiqora.com](https://remiqora.com)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "No se encontró política; la web y el README describen qué queda en local"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[Repositorio de GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "Los archivos de la versión incluyen sumas SHA-256. Todas las versiones publicadas figuran como preliminares."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**La tarjeta gráfica decide qué motores y qué precisión puedes usar.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Lo que dicen las fuentes": "NVIDIA RTX serie 20 o posterior, controlador 580 o superior"
          },
          {
            "Elemento": "Mac",
            "Lo que dicen las fuentes": "Apple Silicon; el autor probó un M5 con 24 GB"
          },
          {
            "Elemento": "Memoria de vídeo",
            "Lo que dicen las fuentes": "YuE2 q4_0 para tarjetas de 8 GB, q8_0 unos 9 GB; ACE Music unos 13 GB; ACE-Step XL base 16 GB"
          },
          {
            "Elemento": "Espacio en disco",
            "Lo que dicen las fuentes": "Unos 18 GB para ACE-Step, hasta unos 95 GB para todo"
          },
          {
            "Elemento": "Internet",
            "Lo que dicen las fuentes": "Necesario para descargar modelos; después sin conexión, según el autor"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**El autor describe estas funciones; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Canciones desde una frase** con un asistente local (Qwen3.5) que escribe estilo y letra.",
          "**Cuatro motores** para canciones con voz, instrumentales y efectos de sonido.",
          "**Separación de pistas** y transcripción MIDI.",
          "**Editor multipista** con efectos, piano roll, rejilla de batería y exportación a WAV o MP3.",
          "**Arreglista de IA** que añade batería, bajo, cuerdas o una sección nueva.",
          "**Interfaz en 20 idiomas**, traducidos por máquina salvo el ruso y el inglés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la web, Remiqora no tiene telemetría propia y las indicaciones y canciones no salen de tu equipo.** Según el README, el servidor responde por defecto solo a tu ordenador.",
          "Abrirlo a la red doméstica es opcional mediante REMIQORA_HOST, y no encontramos en las fuentes un inicio de sesión integrado. Las descargas de modelos y el vídeo de YouTube de la web usan la red."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de sonido y velocidad.** No se halló ninguna prueba independiente y PromptQuorum no hizo ninguna.",
          "**Textos de licencia de todos los motores.** Solo se leyó la licencia de YuE; las demás condiciones son las que resume el README.",
          "**Uso sin conexión.** No probado tras las descargas.",
          "**Responsable legal.** No se encontró empresa, dirección ni condiciones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[YoVoice](/es/power-local-llm/yovoice-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Estudio de escritorio para voz que también compone canciones con modelos locales"
          },
          {
            "App": "[Murmur](/es/power-local-llm/murmur-review)",
            "Plataformas": "iOS",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "App de iPhone que compone música instrumental en el dispositivo"
          },
          {
            "App": "[AudioSmith](/es/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Estudio de voz para Mac con modelos de voz, doblaje y música"
          }
        ],
        "note": "Consulta precios y licencias actuales en la página de cada autor; ninguno se comparó con Remiqora en una prueba."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Remiqora?",
            "a": "Sí. El código tiene licencia MIT, sin cuenta ni suscripción. El hardware lo pones tú."
          },
          {
            "q": "¿Funciona en Mac con Intel?",
            "a": "No. Según el autor hace falta Apple Silicon."
          },
          {
            "q": "¿Hay instalador para Linux?",
            "a": "Todavía no. En Linux con tarjeta NVIDIA se ejecuta desde el código con scripts de la comunidad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Remiqora ofrece, para ser gratuita, un flujo musical local muy amplio: varios motores, pistas separadas y editor en un mismo lugar. Los límites son igual de claros: versión preliminar con instaladores sin firmar, una buena tarjeta gráfica, descargas grandes y reglas comerciales distintas según el motor. Encaja con quien lee la licencia de su motor; quien necesite un producto terminado y firmado debería esperar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Remiqora website](https://remiqora.com) — funciones, hardware, resumen de licencias y privacidad, leídos el 25 de diciembre de 2026.",
          "[README](https://github.com/inikolax/remiqora) — motores, requisitos, licencias y avisos, leídos el 25 de diciembre de 2026.",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — archivos y fecha de la versión, 15 de diciembre de 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — el permiso individual para los pesos de YuE2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de YoVoice](/es/power-local-llm/yovoice-review) — estudio local de voz y canciones",
          "[Análisis de Murmur](/es/power-local-llm/murmur-review) — música instrumental en el iPhone",
          "[Análisis de AudioSmith](/es/power-local-llm/audiosmith-review) — estudio de voz libre para Mac",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    "title": "Análise do Remiqora: estúdio musical grátis com IA local",
    "seoTitle": "Remiqora: vender uma música depende do motor escolhido",
    "intro": "O Remiqora é um estúdio musical gratuito com licença MIT para Windows, macOS e Linux que roda modelos abertos de canções no seu computador, com separação de faixas e editor multipista. Versão mais recente: 0.9.0, uma prévia de 15 de dezembro de 2026. Esta análise reúne o site, o repositório e a licença do modelo; o PromptQuorum não instalou nem testou o Remiqora.",
    "metaDescription": "O Remiqora é um estúdio musical grátis com licença MIT no seu computador, mas poder vender uma música depende do motor. Confira antes de baixar.",
    "twitterDescription": "O Remiqora é um estúdio musical grátis com licença MIT no seu computador, mas poder vender uma música depende do motor. Confira antes de baixar.",
    "audience": "Músicos e criadores que querem gerar canções localmente e conhecer antes as licenças, o hardware e os limites dos instaladores.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "remiqora análise",
      "gerador de música ia local",
      "app local yue2 ace-step",
      "gerador de canções ia com stems offline",
      "vender música ia yue2"
    ],
    "leadAnswerBlock": "**O Remiqora é um estúdio musical grátis com IA local em que poder vender uma música depende do motor que a criou.** O site e o README não descrevem a regra do YuE2 da mesma forma.",
    "quickAnswerTop": {
      "pt": {
        "question": "É possível vender a música criada com o Remiqora?",
        "answer": "Depende do motor. O site chama o YuE2 de não comercial, mas o README e a licença do modelo YuE permitem que pessoas físicas vendam suas canções, e empresas precisam de licença. O ACE-Step é MIT.",
        "bullets": [
          "Grátis sob licença MIT, sem conta.",
          "Exige placa NVIDIA RTX ou Mac com Apple Silicon.",
          "Instaladores experimentais sem assinatura.",
          "Downloads de cerca de 18 a 95 GB."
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
        "label": "Antes de instalar o Remiqora",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Remiqora?",
        "anchor": "what-is-remiqora"
      },
      {
        "label": "Como obter",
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
        "label": "O que não conseguimos verificar",
        "anchor": "not-verified"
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
            "text": "O Remiqora é um estúdio musical gratuito que gera canções com modelos de IA abertos no seu computador e permite editá-las em faixas."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve uma ideia ou letra, escolhe um motor e recebe tomadas que pode separar em voz e instrumentos, rearranjar e exportar."
          }
        ],
        "items": [
          "Versão 0.9.0, prévia de 15 de dezembro de 2026.",
          "Licença do código: MIT; cada modelo tem a sua.",
          "Instaladores para Windows (NVIDIA) e Macs com Apple Silicon; no Linux, a partir do código.",
          "Os instaladores não são assinados e o autor os chama de experimentais.",
          "Segundo o autor, comandos e músicas não saem do seu computador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tudo vem do site, do repositório e da licença do YuE, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o aplicativo. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Remiqora",
        "content": "**Confira a licença do motor antes de publicar ou vender uma faixa.** Isto não é aconselhamento jurídico.",
        "items": [
          "Venda: a [licença do modelo YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) permite que pessoas físicas monetizem canções do YuE2; empresas precisam de licença. O site fala em uso apenas não comercial, e, segundo o README, a cópia no Hugging Face é uma CC BY-NC simples.",
          "Outros motores: Stable Audio 3 e ACE Music V1 Flash permitem uso comercial com condições de receita; os pesos do SheetSage2 e do MuScriptor são CC BY-NC 4.0.",
          "Hardware: no Windows, é preciso uma NVIDIA RTX série 20 ou mais nova com driver 580 ou superior; Macs com Intel não são compatíveis.",
          "Instaladores: sem assinatura, então SmartScreen ou Gatekeeper avisam, e o README diz que o Smart App Control do Windows 11 bloqueia os motores. Baixe só da [página de versões](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) ou de remiqora.com.",
          "Alternativas: [YoVoice](/pt/power-local-llm/yovoice-review), [Murmur](/pt/power-local-llm/murmur-review) ou [AudioSmith](/pt/power-local-llm/audiosmith-review)."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Remiqora."
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "O que é o Remiqora?",
        "content": [
          "**O Remiqora junta vários motores musicais abertos em uma interface: YuE2, ACE-Step 1.5, Stable Audio 3 e ACE Music V1 Flash.** Soma separação de faixas com Demucs, editor de notas, biblioteca, capas e um editor multipista com arranjador de IA.",
          "O desenvolvedor é Nikolay Cherkashin. Não encontramos endereço de empresa nem aviso legal no site ou no repositório."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o Remiqora em [remiqora.com](https://remiqora.com) ou na página de versões do GitHub; é grátis.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Detalhes": "[Instalador EXE](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); NVIDIA RTX série 20 ou mais nova"
          },
          {
            "Opção": "macOS",
            "Detalhes": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); apenas Apple Silicon"
          },
          {
            "Opção": "Linux",
            "Detalhes": "Script do repositório; sem instalador"
          },
          {
            "Opção": "Site",
            "Detalhes": "[remiqora.com](https://remiqora.com)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "Nenhuma política encontrada; o site e o README descrevem o que fica local"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "Os arquivos da versão têm somas SHA-256. Todas as versões publicadas até agora são marcadas como prévias."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**A placa de vídeo decide quais motores e qual precisão dá para usar.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "O que dizem as fontes": "NVIDIA RTX série 20 ou mais nova, driver 580 ou superior"
          },
          {
            "Item": "Mac",
            "O que dizem as fontes": "Apple Silicon; o autor testou em um M5 com 24 GB"
          },
          {
            "Item": "Memória de vídeo",
            "O que dizem as fontes": "YuE2 q4_0 para placas de 8 GB, q8_0 cerca de 9 GB; ACE Music cerca de 13 GB; ACE-Step XL base 16 GB"
          },
          {
            "Item": "Espaço em disco",
            "O que dizem as fontes": "Cerca de 18 GB para o ACE-Step, até cerca de 95 GB para tudo"
          },
          {
            "Item": "Internet",
            "O que dizem as fontes": "Necessária para baixar os modelos; depois offline, segundo o autor"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**O autor descreve estes recursos; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Canções a partir de uma frase** com um assistente local (Qwen3.5) que escreve estilo e letra.",
          "**Quatro motores** para canções com voz, instrumentais e efeitos sonoros.",
          "**Separação de faixas** e transcrição MIDI.",
          "**Editor multipista** com efeitos, piano roll, grade de bateria e exportação em WAV ou MP3.",
          "**Arranjador de IA** que adiciona bateria, baixo, cordas ou uma nova seção.",
          "**Interface em 20 idiomas**, traduzidos por máquina exceto russo e inglês."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o site, o Remiqora não tem telemetria própria e comandos e faixas não saem do seu computador.** Segundo o README, o servidor responde por padrão apenas ao seu computador.",
          "Abrir para a rede doméstica é uma opção via REMIQORA_HOST, e não encontramos nas fontes um login embutido. Os downloads de modelos e o vídeo do YouTube no site usam a rede."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor. O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade sonora e velocidade.** Não encontramos teste independente e o PromptQuorum não fez nenhum.",
          "**Textos de licença de todos os motores.** Só a licença do YuE foi lida; as demais condições seguem o resumo do README.",
          "**Uso offline.** Não testado após os downloads.",
          "**Responsável legal.** Não foi encontrada empresa, endereço nem termos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[YoVoice](/pt/power-local-llm/yovoice-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Estúdio de desktop para voz que também compõe canções com modelos locais"
          },
          {
            "App": "[Murmur](/pt/power-local-llm/murmur-review)",
            "Plataformas": "iOS",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "App de iPhone que compõe música instrumental no aparelho"
          },
          {
            "App": "[AudioSmith](/pt/power-local-llm/audiosmith-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Estúdio de voz para Mac com modelos de fala, dublagem e música"
          }
        ],
        "note": "Confira preços e licenças atuais na página de cada autor; nenhum foi comparado ao Remiqora em teste."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Remiqora é grátis?",
            "a": "Sim. O código é MIT, sem conta nem assinatura. O hardware é por sua conta."
          },
          {
            "q": "Funciona em Mac com Intel?",
            "a": "Não. Segundo o autor, é preciso Apple Silicon."
          },
          {
            "q": "Há instalador para Linux?",
            "a": "Ainda não. No Linux com placa NVIDIA, roda a partir do código com scripts da comunidade."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Remiqora oferece, para um app gratuito, um fluxo musical local bem amplo: vários motores, faixas separadas e editor no mesmo lugar. Os limites são igualmente claros: versão prévia com instaladores sem assinatura, placa de vídeo capaz, downloads grandes e regras comerciais diferentes por motor. Serve a quem lê a licença do motor que usa; quem precisa de um produto pronto e assinado deve esperar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Remiqora website](https://remiqora.com) — recursos, hardware, resumo de licenças e privacidade, lidos em 25 de dezembro de 2026.",
          "[README](https://github.com/inikolax/remiqora) — motores, requisitos, licenças e avisos, lidos em 25 de dezembro de 2026.",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — arquivos e data da versão, 15 de dezembro de 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — a permissão individual para os pesos do YuE2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do YoVoice](/pt/power-local-llm/yovoice-review) — estúdio local de voz e canções",
          "[Análise do Murmur](/pt/power-local-llm/murmur-review) — música instrumental no iPhone",
          "[Análise do AudioSmith](/pt/power-local-llm/audiosmith-review) — estúdio de voz open source para Mac",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    "title": "Remiqoraレビュー：無料のローカルAI音楽スタジオ",
    "seoTitle": "Remiqora：曲を販売できるかはエンジン次第です",
    "intro": "RemiqoraはMITライセンスの無料音楽スタジオで、Windows、macOS、Linux向けにオープンな楽曲モデルを自分のPCで実行し、ステム分離とマルチトラック編集を備えます。最新版は2026年12月15日のプレリリース0.9.0です。本稿は公式サイト、リポジトリ、モデルのライセンスをまとめたもので、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "RemiqoraはMITライセンスの無料音楽スタジオで自分のPCで動きますが、曲を販売できるかは使うエンジンで異なります。GPU要件と合わせて確認を。",
    "twitterDescription": "RemiqoraはMITライセンスの無料音楽スタジオで自分のPCで動きますが、曲を販売できるかは使うエンジンで異なります。GPU要件と合わせて確認を。",
    "audience": "ローカルで曲を生成したく、先にライセンス、ハードウェア、インストーラーの制約を知りたい制作者向け。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "remiqora レビュー",
      "ローカル AI 音楽生成",
      "yue2 ace-step ローカルアプリ",
      "AI 作曲 ステム分離 オフライン",
      "yue2 曲 販売 ライセンス"
    ],
    "leadAnswerBlock": "**Remiqoraは無料のローカルAI音楽スタジオですが、曲を販売できるかはどのエンジンで作ったかで変わります。** YuE2の扱いは公式サイトとREADMEで書き方が異なります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Remiqoraで作った曲は販売できますか。",
        "answer": "エンジン次第です。サイトはYuE2を非商用としていますが、READMEとYuEのモデルライセンスは個人の販売を認め、企業には別途ライセンスが必要です。ACE-StepはMITです。",
        "bullets": [
          "MITライセンスで無料、アカウント不要。",
          "NVIDIA RTXかApple SiliconのMacが必要。",
          "インストーラーは未署名の実験版。",
          "ダウンロードは約18GBから約95GB。"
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
        "label": "Remiqoraをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Remiqoraとは",
        "anchor": "what-is-remiqora"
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
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "not-verified"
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
            "text": "Remiqoraは、オープンなAIモデルを自分のPCで動かして曲を生成し、ステムで編集できる無料の音楽スタジオです。"
          },
          {
            "type": "plain-terms",
            "text": "アイデアや歌詞を入力してエンジンを選ぶと、ボーカルと楽器に分けて組み替え、書き出せるテイクが作られます。"
          }
        ],
        "items": [
          "バージョン0.9.0、2026年12月15日のプレリリース。",
          "コードはMIT。モデルごとに別のライセンス。",
          "Windows（NVIDIA）とApple SiliconのMac向けインストーラー。Linuxはソースから。",
          "インストーラーは未署名で、開発者は実験的としています。",
          "開発者によるとプロンプトと曲はPCの外に出ません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容は2026年12月25日に確認した公式サイト、リポジトリ、YuEのライセンスによります。PromptQuorumは導入、実行、測定をしていません。本稿は法的助言ではありません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Remiqoraをインストールする前に",
        "content": "**公開や販売の前に、使ったエンジンのライセンスを確認してください。** 本稿は法的助言ではありません。",
        "items": [
          "販売：[YuEのモデルライセンス](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)は個人がYuE2の曲を収益化することを認め、企業には許諾が必要です。公式サイトは非商用のみとし、READMEによるとHugging Face上の写しは素のCC BY-NCです。",
          "他のエンジン：Stable Audio 3とACE Music V1 Flashは売上の条件付きで商用利用可。SheetSage2とMuScriptorの重みはCC BY-NC 4.0です。",
          "ハードウェア：Windowsは20番台以降のNVIDIA RTXとドライバー580以上が必要。IntelのMacは非対応です。",
          "インストーラー：未署名のためSmartScreenやGatekeeperが警告し、READMEによるとWindows 11のSmart App Controlはエンジンを止めます。入手は[リリースページ](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)かremiqora.comから。",
          "代替：[YoVoice](/ja/power-local-llm/yovoice-review)、[Murmur](/ja/power-local-llm/murmur-review)、[AudioSmith](/ja/power-local-llm/audiosmith-review)。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはRemiqoraを導入もテストもしていません。"
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "Remiqoraとは",
        "content": [
          "**Remiqoraは、YuE2、ACE-Step 1.5、Stable Audio 3、ACE Music V1 Flashという複数のオープンな音楽エンジンを一つの画面にまとめます。** Demucsによるステム分離、楽譜エディター、ライブラリ、ジャケット生成、AIアレンジャー付きのマルチトラック編集も備えます。",
          "開発者はNikolay Cherkashinです。サイトにもリポジトリにも会社の住所や法的表示は見当たりませんでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Remiqoraは[remiqora.com](https://remiqora.com)かGitHubのリリースページから無料で入手できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": "[EXEインストーラー](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)。20番台以降のNVIDIA RTX"
          },
          {
            "項目": "macOS",
            "内容": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)。Apple Siliconのみ"
          },
          {
            "項目": "Linux",
            "内容": "リポジトリのセットアップ用スクリプト。インストーラーはなし"
          },
          {
            "項目": "公式サイト",
            "内容": "[remiqora.com](https://remiqora.com)"
          },
          {
            "項目": "プライバシー",
            "内容": "ポリシーは見当たらず。サイトとREADMEがローカルに残る内容を説明"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "リリースファイルにはSHA-256の値があります。これまでのリリースはすべてプレリリース扱いです。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "content": [
          "**使えるエンジンと精度はグラフィックボードで決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Windows",
            "情報源の記載": "20番台以降のNVIDIA RTX、ドライバー580以上"
          },
          {
            "項目": "Mac",
            "情報源の記載": "Apple Silicon。開発者は24GBのM5で確認"
          },
          {
            "項目": "VRAM",
            "情報源の記載": "YuE2はq4_0が8GB向け、q8_0は約9GB。ACE Musicは約13GB。ACE-Step XL baseは16GB"
          },
          {
            "項目": "ディスク容量",
            "情報源の記載": "ACE-Stepで約18GB、全部で最大約95GB"
          },
          {
            "項目": "インターネット",
            "情報源の記載": "モデル取得に必要。取得後は開発者によるとオフラインで動作"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下は開発者の説明で、当サイトでは未テストです。**"
        ],
        "items": [
          "**一文から曲を作成。**ローカルの補助モデル（Qwen3.5）が曲調と歌詞を書きます。",
          "**4つのエンジン**で歌もの、インスト、効果音に対応。",
          "**ステム分離**とMIDI書き起こし。",
          "**マルチトラック編集：**エフェクト、ピアノロール、ドラムグリッド、WAV・MP3書き出し。",
          "**AIアレンジャー**がドラム、ベース、弦や新しい区間を追加。",
          "**20言語の画面。**ロシア語と英語以外は機械翻訳です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**公式サイトによるとRemiqora独自のテレメトリはなく、プロンプトと曲はPCの外に出ません。** READMEによるとサーバーは既定で自分のPCにのみ応答します。",
          "家庭内ネットワークへの公開はREMIQORA_HOSTの設定で任意に行いますが、情報源に組み込みのログイン機能は見当たりません。モデル取得とサイトのYouTube動画は通信を使います。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の説明です。PromptQuorumは通信の確認もコードの監査もしていません。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "確認できなかったこと",
        "items": [
          "**音質と速度。**独立した測定は見つからず、当サイトも行っていません。",
          "**全エンジンのライセンス本文。**確認したのはYuEのみで、ほかはREADMEの要約です。",
          "**オフライン動作。**モデル取得後は未テストです。",
          "**運営者情報。**会社、住所、利用規約は見当たりません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替手段",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[YoVoice](/ja/power-local-llm/yovoice-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格・ライセンス": "無料／Apache-2.0",
            "主な違い": "音声向けのデスクトップスタジオで、ローカルモデルで曲も作れます"
          },
          {
            "アプリ": "[Murmur](/ja/power-local-llm/murmur-review)",
            "対応環境": "iOS",
            "価格・ライセンス": "フリーミアム／非公開ソース",
            "主な違い": "端末内でインスト曲を作るiPhoneアプリ"
          },
          {
            "アプリ": "[AudioSmith](/ja/power-local-llm/audiosmith-review)",
            "対応環境": "Mac",
            "価格・ライセンス": "無料／AGPL-3.0",
            "主な違い": "音声合成、吹き替え、音楽モデルを備えるMac向けスタジオ"
          }
        ],
        "note": "価格とライセンスは各公式ページで確認してください。Remiqoraとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Remiqoraは無料ですか。",
            "a": "はい。コードはMITで、アカウントも定期購入も不要です。ハードウェアは自分で用意します。"
          },
          {
            "q": "IntelのMacで動きますか。",
            "a": "いいえ。開発者によるとApple Siliconが必要です。"
          },
          {
            "q": "Linux用インストーラーはありますか。",
            "a": "まだありません。NVIDIA搭載のLinuxではコミュニティ提供のスクリプトでソースから実行します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Remiqoraは無料アプリとしては幅広いローカル音楽制作環境で、複数のエンジン、ステム、エディターが一か所にそろいます。一方で制約も明確です。未署名のプレリリースで、性能の高いグラフィックボードと大きなダウンロードが必要、商用利用のルールはエンジンごとに異なります。使うエンジンのライセンスを読める人に向き、署名済みの完成品が必要な人は待つのが無難です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Remiqora website](https://remiqora.com) — 機能、要件、ライセンス概要、プライバシーの説明。2026年12月25日確認。",
          "[README](https://github.com/inikolax/remiqora) — エンジン、要件、ライセンス、注意事項。2026年12月25日確認。",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — 配布物と日付。2026年12月15日。",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — YuE2の重みに関する個人クリエイター向け許諾。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[YoVoiceレビュー](/ja/power-local-llm/yovoice-review) — ローカルの音声・楽曲スタジオ",
          "[Murmurレビュー](/ja/power-local-llm/murmur-review) — iPhone上のインスト生成",
          "[AudioSmithレビュー](/ja/power-local-llm/audiosmith-review) — Mac向けオープンソース音声スタジオ",
          "[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの総覧"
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
    "title": "Remiqora 评测：免费的本地 AI 音乐工作室与分轨编辑",
    "seoTitle": "Remiqora：歌曲能否出售取决于所选引擎与许可",
    "intro": "Remiqora 是 MIT 许可的免费音乐工作室，支持 Windows、macOS 和 Linux，在自己的电脑上运行开放的歌曲模型，并提供分轨和多轨编辑器。最新版本为 2026 年 12 月 15 日的预发布版 0.9.0。本评测依据官网、代码仓库和模型许可；PromptQuorum 未安装或测试过 Remiqora。",
    "metaDescription": "Remiqora 是 MIT 许可的免费音乐工作室，在自己电脑上运行，但歌曲能否出售取决于所用引擎。下载前请确认许可条款、显卡要求和安装包限制。",
    "twitterDescription": "Remiqora 是 MIT 许可的免费音乐工作室，在自己电脑上运行，但歌曲能否出售取决于所用引擎。下载前请确认许可条款、显卡要求和安装包限制。",
    "audience": "想在本地生成歌曲，并希望先了解许可、硬件和安装包限制的音乐人与创作者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "remiqora 评测",
      "本地 AI 音乐生成",
      "yue2 ace-step 本地应用",
      "离线 AI 作曲 分轨",
      "yue2 歌曲能否出售"
    ],
    "leadAnswerBlock": "**Remiqora 是免费的本地 AI 音乐工作室，但歌曲能否出售取决于由哪个引擎生成。** 官网与 README 对 YuE2 规则的表述并不一致。",
    "quickAnswerTop": {
      "zh": {
        "question": "用 Remiqora 做的音乐能出售吗？",
        "answer": "取决于引擎。官网称 YuE2 仅限非商业用途，但 README 和 YuE 模型许可允许个人出售自己的歌曲，公司则需另行授权。ACE-Step 为 MIT 许可。",
        "bullets": [
          "MIT 许可，免费，无需账号。",
          "需要 NVIDIA RTX 显卡或 Apple 芯片 Mac。",
          "安装包未签名，属实验性质。",
          "下载量约 18 GB 到 95 GB。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Remiqora 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Remiqora 是什么？",
        "anchor": "what-is-remiqora"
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
        "label": "我们无法核实的内容",
        "anchor": "not-verified"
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
            "text": "Remiqora 是一款免费音乐工作室，在自己电脑上用开放 AI 模型生成歌曲，并可分轨编辑。"
          },
          {
            "type": "plain-terms",
            "text": "输入想法或歌词，选择引擎，即可得到可分离人声与乐器、重新编排并导出的版本。"
          }
        ],
        "items": [
          "版本 0.9.0，2026 年 12 月 15 日发布的预发布版。",
          "代码为 MIT 许可；各模型许可不同。",
          "提供 Windows（NVIDIA）和 Apple 芯片 Mac 安装包；Linux 需从源码运行。",
          "安装包未签名，作者称其为实验性。",
          "作者称提示词和曲目不会离开你的电脑。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上内容来自官网、代码仓库和 YuE 许可，读取日期为 2026 年 12 月 25 日。PromptQuorum 未安装、运行或测量该应用。本文不构成法律建议。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Remiqora 之前",
        "content": "**发布或出售曲目前，请先核对所用引擎的许可。** 本文不构成法律建议。",
        "items": [
          "出售：[YuE 模型许可](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)允许个人用 YuE2 歌曲获利，公司需另行授权。官网称仅限非商业用途，README 称 Hugging Face 上的版本则是单纯的 CC BY-NC。",
          "其他引擎：Stable Audio 3 和 ACE Music V1 Flash 允许商用，但有营收条件；SheetSage2 与 MuScriptor 的权重为 CC BY-NC 4.0。",
          "硬件：Windows 需要 20 系及以上的 NVIDIA RTX 和 580 以上驱动；不支持 Intel 芯片 Mac。",
          "安装包：未签名，SmartScreen 或 Gatekeeper 会提示，README 称 Windows 11 智能应用控制会阻止引擎运行。请只从[发布页面](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)或 remiqora.com 下载。",
          "替代：[YoVoice](/zh/power-local-llm/yovoice-review)、[Murmur](/zh/power-local-llm/murmur-review) 或 [AudioSmith](/zh/power-local-llm/audiosmith-review)。"
        ],
        "note": "读取于 2026 年 12 月 25 日；PromptQuorum 未安装或测试 Remiqora。"
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "Remiqora 是什么？",
        "content": [
          "**Remiqora 把多个开放音乐引擎整合到一个界面：YuE2、ACE-Step 1.5、Stable Audio 3 和 ACE Music V1 Flash。** 另有 Demucs 分轨、乐谱编辑器、曲库、专辑封面以及带 AI 编曲的多轨编辑器。",
          "开发者为 Nikolay Cherkashin。官网和仓库中未找到公司地址或法律声明。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可从 [remiqora.com](https://remiqora.com) 或 GitHub 发布页免费下载 Remiqora。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "Windows",
            "详情": "[EXE 安装包](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)；20 系及以上 NVIDIA RTX"
          },
          {
            "项目": "macOS",
            "详情": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)；仅 Apple 芯片"
          },
          {
            "项目": "Linux",
            "详情": "仓库中的安装脚本；没有安装包"
          },
          {
            "项目": "官网",
            "详情": "[remiqora.com](https://remiqora.com)"
          },
          {
            "项目": "隐私政策",
            "详情": "未找到政策；官网和 README 说明哪些内容留在本地"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub 仓库](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "发布文件附有 SHA-256 校验值。目前所有版本都标记为预发布版。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**能用哪些引擎和精度取决于显卡。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "来源说明": "20 系及以上 NVIDIA RTX，驱动 580 或更新"
          },
          {
            "项目": "Mac",
            "来源说明": "Apple 芯片；作者在 24 GB 的 M5 上测试过"
          },
          {
            "项目": "显存",
            "来源说明": "YuE2 的 q4_0 适合 8 GB 显卡，q8_0 约需 9 GB；ACE Music 约 13 GB；ACE-Step XL base 需 16 GB"
          },
          {
            "项目": "磁盘空间",
            "来源说明": "ACE-Step 约 18 GB，全部安装最多约 95 GB"
          },
          {
            "项目": "网络",
            "来源说明": "下载模型时需要；之后作者称可离线运行"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下功能为作者描述，本站均未测试。**"
        ],
        "items": [
          "**一句话生成歌曲：**本地提示词助手（Qwen3.5）撰写风格与歌词。",
          "**四个引擎：**支持人声歌曲、纯音乐和音效。",
          "**分轨**与 MIDI 转录。",
          "**多轨编辑器：**效果器、钢琴卷帘、鼓机网格，可导出 WAV 或 MP3。",
          "**AI 编曲：**添加鼓、贝斯、弦乐或新段落。",
          "**20 种界面语言：**除俄语和英语外均为机器翻译。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**官网称 Remiqora 本身没有遥测，提示词和曲目不会离开你的电脑。** README 称服务器默认只响应本机。",
          "向家庭网络开放需通过 REMIQORA_HOST 主动设置，资料中未发现内置登录功能。下载模型和官网上的 YouTube 视频需要联网。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是作者的说法。PromptQuorum 未检查应用的网络流量，也未审计代码。"
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "我们无法核实的内容",
        "items": [
          "**音质与速度。**未找到独立评测，本站也未做过。",
          "**各引擎许可原文。**本文只阅读了 YuE 许可，其余条款依据 README 的概述。",
          "**离线表现。**下载模型后的情况未测试。",
          "**运营主体。**未找到公司、地址或使用条款。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[YoVoice](/zh/power-local-llm/yovoice-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "面向语音的桌面工作室，也能用本地模型写歌"
          },
          {
            "应用": "[Murmur](/zh/power-local-llm/murmur-review)",
            "平台": "iOS",
            "价格／许可证": "免费增值／闭源",
            "主要区别": "在设备上生成纯音乐的 iPhone 应用"
          },
          {
            "应用": "[AudioSmith](/zh/power-local-llm/audiosmith-review)",
            "平台": "Mac",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "集语音、配音和音乐模型于一体的 Mac 工作室"
          }
        ],
        "note": "请在各自官网核对现行价格与许可；本站未将它们与 Remiqora 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Remiqora 免费吗？",
            "a": "免费。代码为 MIT 许可，无账号和订阅，硬件需自备。"
          },
          {
            "q": "能在 Intel 芯片 Mac 上运行吗？",
            "a": "不能。作者称需要 Apple 芯片。"
          },
          {
            "q": "有 Linux 安装包吗？",
            "a": "还没有。带 NVIDIA 显卡的 Linux 需用社区贡献的脚本从源码运行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "作为免费应用，Remiqora 的本地音乐流程相当丰富：多个引擎、分轨和编辑器集于一处。限制同样明显：它是未签名的预发布版，需要较强的显卡和大量下载，且各引擎的商用规则不同。适合愿意阅读所用引擎许可的创作者；需要成熟签名产品的人建议再等等。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Remiqora website](https://remiqora.com) — 功能、硬件、许可概要与隐私说明，读取于 2026 年 12 月 25 日。",
          "[README](https://github.com/inikolax/remiqora) — 引擎、要求、许可与警告，读取于 2026 年 12 月 25 日。",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — 发布文件与日期，2026 年 12 月 15 日。",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — 针对 YuE2 权重的个人创作者授权。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[YoVoice 评测](/zh/power-local-llm/yovoice-review) — 本地语音与歌曲工作室",
          "[Murmur 评测](/zh/power-local-llm/murmur-review) — iPhone 上的纯音乐生成",
          "[AudioSmith 评测](/zh/power-local-llm/audiosmith-review) — Mac 开源语音工作室",
          "[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具"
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
    "title": "مراجعة Remiqora: استوديو موسيقى مجاني بذكاء اصطناعي محلي",
    "seoTitle": "Remiqora: بيع الأغنية يتوقف على المحرك الذي تختاره",
    "intro": "Remiqora استوديو موسيقى مجاني برخصة MIT لأنظمة Windows وmacOS وLinux يشغّل نماذج أغانٍ مفتوحة على حاسوبك، مع فصل المسارات ومحرر متعدد المسارات. أحدث إصدار: 0.9.0، وهو إصدار تمهيدي بتاريخ 15 ديسمبر 2026. تنقل هذه المراجعة ما في الموقع والمستودع ورخصة النموذج؛ لم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "Remiqora استوديو موسيقى مجاني برخصة MIT يعمل على حاسوبك، لكن حق بيع الأغنية يتوقف على المحرك. تحقق من ذلك ومن متطلبات الرسوميات.",
    "twitterDescription": "Remiqora استوديو موسيقى مجاني برخصة MIT يعمل على حاسوبك، لكن حق بيع الأغنية يتوقف على المحرك. تحقق من ذلك ومن متطلبات الرسوميات.",
    "audience": "الموسيقيون وصنّاع المحتوى الذين يريدون توليد الأغاني محلياً ومعرفة التراخيص والعتاد وقيود المثبّتات أولاً.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "مراجعة remiqora",
      "مولد موسيقى بالذكاء الاصطناعي محلي",
      "تطبيق محلي yue2 ace-step",
      "مولد أغاني مع فصل المسارات دون اتصال",
      "بيع أغاني yue2"
    ],
    "leadAnswerBlock": "**Remiqora استوديو موسيقى مجاني بذكاء اصطناعي محلي، لكن حق بيع الأغنية فيه يتوقف على المحرك الذي أنتجها.** ولا يصوغ الموقع وملف README قاعدة YuE2 بالطريقة نفسها.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن بيع الموسيقى المصنوعة بـ Remiqora؟",
        "answer": "يتوقف على المحرك. يصف الموقع YuE2 بأنه غير تجاري، بينما يتيح ملف README ورخصة نموذج YuE للأفراد بيع أغانيهم وتحتاج الشركات إلى ترخيص. أما ACE-Step فبرخصة MIT.",
        "bullets": [
          "مجاني برخصة MIT ودون حساب.",
          "يحتاج بطاقة NVIDIA RTX أو جهاز Mac بمعالج Apple Silicon.",
          "مثبّتات تجريبية غير موقّعة.",
          "التنزيلات من نحو 18 إلى 95 غيغابايت."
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
        "label": "قبل تثبيت Remiqora",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Remiqora؟",
        "anchor": "what-is-remiqora"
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
        "label": "ميزات أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "not-verified"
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
            "text": "Remiqora استوديو موسيقى مجاني يولّد الأغاني بنماذج ذكاء اصطناعي مفتوحة على حاسوبك ويتيح تحريرها في مسارات منفصلة."
          },
          {
            "type": "plain-terms",
            "text": "تكتب فكرة أو كلمات وتختار محركاً، فتحصل على محاولات يمكن فصلها إلى صوت وآلات وإعادة ترتيبها وتصديرها."
          }
        ],
        "items": [
          "الإصدار 0.9.0، تمهيدي بتاريخ 15 ديسمبر 2026.",
          "رخصة الشيفرة: MIT، ولكل نموذج رخصته.",
          "مثبّتات لـ Windows (NVIDIA) وأجهزة Mac بمعالج Apple Silicon، وعلى Linux من المصدر.",
          "المثبّتات غير موقّعة ويصفها المطوّر بالتجريبية.",
          "يقول المطوّر إن المطالبات والمقطوعات لا تغادر جهازك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "كل ما هنا من الموقع والمستودع ورخصة YuE بتاريخ 25 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يشغّله ولم يقسه. هذا لا يُعد استشارة قانونية."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Remiqora",
        "content": "**تحقق من رخصة المحرك قبل نشر أي مقطوعة أو بيعها.** هذا لا يُعد استشارة قانونية.",
        "items": [
          "البيع: تتيح [رخصة نموذج YuE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) للأفراد تحقيق دخل من أغاني YuE2، وتحتاج الشركات إلى ترخيص. يذكر الموقع الاستخدام غير التجاري فقط، ونسخة Hugging Face، بحسب README، هي CC BY-NC دون إضافة.",
          "المحركات الأخرى: يتيح Stable Audio 3 وACE Music V1 Flash الاستخدام التجاري بشروط تتعلق بالإيرادات، وأوزان SheetSage2 وMuScriptor برخصة CC BY-NC 4.0.",
          "العتاد: يحتاج Windows إلى NVIDIA RTX من الفئة 20 أو أحدث مع تعريف 580 أو أحدث، وأجهزة Mac بمعالج Intel غير مدعومة.",
          "المثبّتات: غير موقّعة فيحذّرك SmartScreen أو Gatekeeper، ويذكر README أن Smart App Control في Windows 11 يمنع المحركات. نزّل فقط من [صفحة الإصدارات](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) أو remiqora.com.",
          "البدائل: [YoVoice](/ar/power-local-llm/yovoice-review) أو [Murmur](/ar/power-local-llm/murmur-review) أو [AudioSmith](/ar/power-local-llm/audiosmith-review)."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum التطبيق ولم يختبره."
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "ما هو Remiqora؟",
        "content": [
          "**يجمع Remiqora عدة محركات موسيقية مفتوحة في واجهة واحدة: YuE2 وACE-Step 1.5 وStable Audio 3 وACE Music V1 Flash.** ويضيف فصل المسارات بـ Demucs ومحرر نوتات ومكتبة وأغلفة ألبومات ومحرراً متعدد المسارات مع موزّع بالذكاء الاصطناعي.",
          "المطوّر Nikolay Cherkashin. لم نجد عنوان شركة أو بياناً قانونياً في الموقع أو المستودع."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل Remiqora من [remiqora.com](https://remiqora.com) أو من صفحة الإصدارات على GitHub؛ وهو مجاني.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "التفاصيل": "[مثبّت EXE](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)؛ NVIDIA RTX من الفئة 20 أو أحدث"
          },
          {
            "الخيار": "macOS",
            "التفاصيل": "[ملف DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)؛ Apple Silicon فقط"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "سكربت الإعداد من المستودع؛ دون مثبّت"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[remiqora.com](https://remiqora.com)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "لم نجد سياسة؛ يصف الموقع وREADME ما يبقى محلياً"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[مستودع GitHub](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "تأتي ملفات الإصدار مع قيم SHA-256، وكل الإصدارات حتى الآن مصنّفة تمهيدية."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**بطاقة الرسوميات تحدد المحركات والدقة المتاحة.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "NVIDIA RTX من الفئة 20 أو أحدث مع تعريف 580 أو أحدث"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple Silicon؛ اختبره المطوّر على M5 بذاكرة 24 غيغابايت"
          },
          {
            "البند": "ذاكرة الرسوميات",
            "ما تقوله المصادر": "YuE2 بصيغة q4_0 لبطاقات 8 غيغابايت وq8_0 نحو 9؛ ACE Music نحو 13؛ ACE-Step XL base ‏16"
          },
          {
            "البند": "مساحة القرص",
            "ما تقوله المصادر": "نحو 18 غيغابايت لـ ACE-Step وحتى نحو 95 للكل"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "لازم لتنزيل النماذج، ثم يعمل دون اتصال بحسب المطوّر"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "content": [
          "**هذه الميزات بحسب وصف المطوّر، ولم تُختبر هنا.**"
        ],
        "items": [
          "**أغنية من جملة** عبر مساعد محلي (Qwen3.5) يكتب الأسلوب والكلمات.",
          "**أربعة محركات** للأغاني بالغناء والمقطوعات الآلية والمؤثرات.",
          "**فصل المسارات** وتحويل الصوت إلى MIDI.",
          "**محرر متعدد المسارات** مع مؤثرات وشبكة طبول وتصدير WAV أو MP3.",
          "**موزّع بالذكاء الاصطناعي** يضيف الطبول أو الباص أو الوتريات أو مقطعاً جديداً.",
          "**واجهة بعشرين لغة**، مترجمة آلياً ما عدا الروسية والإنجليزية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول الموقع إن Remiqora بلا قياس عن بُعد خاص به وإن المطالبات والمقطوعات لا تغادر جهازك.** ويذكر README أن الخادم يرد افتراضياً على حاسوبك فقط.",
          "إتاحته للشبكة المنزلية خيار تفعّله عبر REMIQORA_HOST، ولم نجد في المصادر تسجيل دخول مدمجاً. تنزيل النماذج وفيديو YouTube في الموقع يستخدمان الشبكة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم يفحص PromptQuorum حركة الشبكة ولم يدقق الشيفرة."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة الصوت والسرعة.** لم نجد اختباراً مستقلاً ولم يجرِ PromptQuorum اختباراً.",
          "**نصوص رخص كل المحركات.** قرأنا رخصة YuE فقط، والشروط الأخرى كما يلخصها README.",
          "**العمل دون اتصال.** لم يُختبر بعد تنزيل النماذج.",
          "**الجهة المشغّلة قانونياً.** لم نجد شركة أو عنواناً أو شروط استخدام."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[YoVoice](/ar/power-local-llm/yovoice-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "استوديو مكتبي للصوت يكتب الأغاني أيضاً بنماذج محلية"
          },
          {
            "التطبيق": "[Murmur](/ar/power-local-llm/murmur-review)",
            "المنصات": "iOS",
            "السعر / الترخيص": "مجاني مع ميزات مدفوعة / مغلق المصدر",
            "الفرق الأساسي": "تطبيق iPhone يؤلف موسيقى آلية على الجهاز"
          },
          {
            "التطبيق": "[AudioSmith](/ar/power-local-llm/audiosmith-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "استوديو صوت لـ Mac بنماذج للكلام والدبلجة والموسيقى"
          }
        ],
        "note": "راجع صفحة كل منتج للأسعار والرخص الحالية؛ لم نقارن أياً منها بـ Remiqora باختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Remiqora مجاني؟",
            "a": "نعم. الشيفرة برخصة MIT دون حساب أو اشتراك، والعتاد من عندك."
          },
          {
            "q": "هل يعمل على Mac بمعالج Intel؟",
            "a": "لا. يقول المطوّر إن Apple Silicon مطلوب."
          },
          {
            "q": "هل يوجد مثبّت لـ Linux؟",
            "a": "ليس بعد. على Linux ببطاقة NVIDIA يعمل من المصدر عبر سكربتات من المجتمع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدّم Remiqora مسار عمل موسيقياً محلياً واسعاً لتطبيق مجاني: عدة محركات ومسارات منفصلة ومحرر في مكان واحد. وقيوده واضحة أيضاً: إصدار تمهيدي بمثبّتات غير موقّعة، وبطاقة رسوميات قوية وتنزيلات كبيرة، وقواعد تجارية تختلف حسب المحرك. يناسب من يقرأ رخصة محركه؛ ومن يحتاج منتجاً مكتملاً وموقّعاً فلينتظر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Remiqora website](https://remiqora.com) — الميزات والعتاد وملخص الرخص وبيانات الخصوصية، قُرئت في 25 ديسمبر 2026.",
          "[README](https://github.com/inikolax/remiqora) — المحركات والمتطلبات والرخص والتحذيرات، قُرئت في 25 ديسمبر 2026.",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — ملفات الإصدار وتاريخه، 15 ديسمبر 2026.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — الإذن الممنوح للأفراد بشأن أوزان YuE2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة YoVoice](/ar/power-local-llm/yovoice-review) — استوديو محلي للصوت والأغاني",
          "[مراجعة Murmur](/ar/power-local-llm/murmur-review) — موسيقى آلية على iPhone",
          "[مراجعة AudioSmith](/ar/power-local-llm/audiosmith-review) — استوديو صوت مفتوح المصدر لـ Mac",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    "title": "Remiqora 리뷰: 무료 로컬 AI 음악 스튜디오",
    "seoTitle": "Remiqora: 곡 판매 가능 여부는 엔진에 따라 다릅니다",
    "intro": "Remiqora는 MIT 라이선스의 무료 음악 스튜디오로, Windows, macOS, Linux에서 공개 노래 모델을 내 컴퓨터에서 실행하며 스템 분리와 멀티트랙 편집기를 제공합니다. 최신 버전은 2026년 12월 15일의 사전 출시 0.9.0입니다. 이 리뷰는 공식 사이트, 저장소, 모델 라이선스를 정리한 것이며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Remiqora는 MIT 라이선스의 무료 음악 스튜디오로 내 PC에서 실행되지만, 곡을 판매할 수 있는지는 사용한 엔진에 따라 다릅니다. 확인하세요.",
    "twitterDescription": "Remiqora는 MIT 라이선스의 무료 음악 스튜디오로 내 PC에서 실행되지만, 곡을 판매할 수 있는지는 사용한 엔진에 따라 다릅니다. 확인하세요.",
    "audience": "로컬에서 곡을 만들되 라이선스, 하드웨어, 설치 파일의 한계를 먼저 알고 싶은 음악가와 창작자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "remiqora",
    "targetKeywords": [
      "remiqora",
      "remiqora 리뷰",
      "로컬 AI 음악 생성기",
      "yue2 ace-step 로컬 앱",
      "오프라인 AI 작곡 스템 분리",
      "yue2 노래 판매 라이선스"
    ],
    "leadAnswerBlock": "**Remiqora는 무료 로컬 AI 음악 스튜디오지만, 곡을 판매할 수 있는지는 어떤 엔진이 만들었는지에 달려 있습니다.** YuE2 규칙은 사이트와 README의 표현이 다릅니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Remiqora로 만든 음악을 판매할 수 있나요?",
        "answer": "엔진에 따라 다릅니다. 사이트는 YuE2를 비상업용이라 하지만, README와 YuE 모델 라이선스는 개인의 판매를 허용하고 회사는 별도 허가가 필요합니다. ACE-Step은 MIT입니다.",
        "bullets": [
          "MIT 라이선스로 무료, 계정 불필요.",
          "NVIDIA RTX 카드나 Apple Silicon Mac이 필요합니다.",
          "서명되지 않은 실험적 설치 파일.",
          "내려받기 약 18GB에서 95GB."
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
        "label": "Remiqora 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Remiqora란?",
        "anchor": "what-is-remiqora"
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
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 점",
        "anchor": "not-verified"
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
            "text": "Remiqora는 공개 AI 모델을 내 컴퓨터에서 실행해 노래를 만들고 스템으로 편집하는 무료 음악 스튜디오입니다."
          },
          {
            "type": "plain-terms",
            "text": "아이디어나 가사를 입력하고 엔진을 고르면, 보컬과 악기로 나눠 재구성하고 내보낼 수 있는 결과물이 나옵니다."
          }
        ],
        "items": [
          "버전 0.9.0, 2026년 12월 15일 사전 출시.",
          "코드는 MIT, 모델마다 별도 라이선스.",
          "Windows(NVIDIA)와 Apple Silicon Mac용 설치 파일, Linux는 소스에서 실행.",
          "설치 파일은 서명되지 않았고 개발자는 실험적이라고 밝힙니다.",
          "개발자에 따르면 프롬프트와 곡은 기기를 벗어나지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "모든 내용은 2026년 12월 25일에 읽은 공식 사이트, 저장소, YuE 라이선스에 근거합니다. PromptQuorum은 설치, 실행, 측정하지 않았습니다. 법률 자문이 아닙니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Remiqora 설치 전에",
        "content": "**곡을 공개하거나 판매하기 전에 사용한 엔진의 라이선스를 확인하세요.** 법률 자문이 아닙니다.",
        "items": [
          "판매: [YuE 모델 라이선스](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)는 개인이 YuE2 노래로 수익을 내는 것을 허용하며 회사는 허가가 필요합니다. 사이트는 비상업 용도만이라 하고, README에 따르면 Hugging Face 사본은 일반 CC BY-NC입니다.",
          "다른 엔진: Stable Audio 3와 ACE Music V1 Flash는 매출 조건부로 상업적 이용이 가능하며, SheetSage2와 MuScriptor 가중치는 CC BY-NC 4.0입니다.",
          "하드웨어: Windows는 20 시리즈 이상 NVIDIA RTX와 드라이버 580 이상이 필요하며 Intel Mac은 지원하지 않습니다.",
          "설치 파일: 서명이 없어 SmartScreen이나 Gatekeeper가 경고하고, README에 따르면 Windows 11 Smart App Control이 엔진을 차단합니다. [릴리스 페이지](https://github.com/inikolax/remiqora/releases/tag/v0.9.0)나 remiqora.com에서만 받으세요.",
          "대안: [YoVoice](/ko/power-local-llm/yovoice-review), [Murmur](/ko/power-local-llm/murmur-review), [AudioSmith](/ko/power-local-llm/audiosmith-review)."
        ],
        "note": "2026년 12월 25일에 확인. PromptQuorum은 Remiqora를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-remiqora",
        "title": "Remiqora란?",
        "content": [
          "**Remiqora는 YuE2, ACE-Step 1.5, Stable Audio 3, ACE Music V1 Flash 같은 공개 음악 엔진을 한 화면에 모았습니다.** Demucs 스템 분리, 악보 편집기, 라이브러리, 앨범 표지, AI 편곡 기능이 있는 멀티트랙 편집기도 제공합니다.",
          "개발자는 Nikolay Cherkashin입니다. 사이트와 저장소에서 회사 주소나 법적 고지를 찾지 못했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Remiqora는 [remiqora.com](https://remiqora.com)이나 GitHub 릴리스 페이지에서 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": "[EXE 설치 파일](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); 20 시리즈 이상 NVIDIA RTX"
          },
          {
            "항목": "macOS",
            "내용": "[DMG](https://github.com/inikolax/remiqora/releases/tag/v0.9.0); Apple Silicon 전용"
          },
          {
            "항목": "Linux",
            "내용": "저장소의 설치 스크립트; 설치 파일 없음"
          },
          {
            "항목": "웹사이트",
            "내용": "[remiqora.com](https://remiqora.com)"
          },
          {
            "항목": "개인정보",
            "내용": "방침을 찾지 못함; 사이트와 README가 로컬에 남는 내용을 설명"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/inikolax/remiqora)"
          }
        ],
        "note": "릴리스 파일에는 SHA-256 값이 제공됩니다. 지금까지의 릴리스는 모두 사전 출시로 표시됩니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**쓸 수 있는 엔진과 정밀도는 그래픽 카드가 결정합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Windows",
            "출처의 설명": "20 시리즈 이상 NVIDIA RTX, 드라이버 580 이상"
          },
          {
            "항목": "Mac",
            "출처의 설명": "Apple Silicon; 개발자는 24GB M5에서 확인"
          },
          {
            "항목": "그래픽 메모리",
            "출처의 설명": "YuE2 q4_0은 8GB 카드용, q8_0은 약 9GB; ACE Music 약 13GB; ACE-Step XL base 16GB"
          },
          {
            "항목": "디스크 공간",
            "출처의 설명": "ACE-Step 약 18GB, 전부 설치 시 최대 약 95GB"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "모델 내려받기에 필요; 이후에는 개발자에 따르면 오프라인 동작"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 기능은 개발자의 설명이며 여기서 테스트하지 않았습니다.**"
        ],
        "items": [
          "**한 문장으로 노래 만들기:** 로컬 도우미(Qwen3.5)가 스타일과 가사를 씁니다.",
          "**네 가지 엔진:** 보컬곡, 연주곡, 효과음.",
          "**스템 분리**와 MIDI 채보.",
          "**멀티트랙 편집기:** 효과, 피아노 롤, 드럼 격자, WAV·MP3 내보내기.",
          "**AI 편곡:** 드럼, 베이스, 현악이나 새 구간을 추가.",
          "**20개 언어 화면:** 러시아어와 영어 외에는 기계 번역입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**사이트에 따르면 Remiqora에는 자체 원격 측정이 없고 프롬프트와 곡은 기기를 벗어나지 않습니다.** README에 따르면 서버는 기본적으로 내 컴퓨터에만 응답합니다.",
          "홈 네트워크 공개는 REMIQORA_HOST 설정으로 직접 켜야 하며, 출처에서 내장 로그인 기능을 찾지 못했습니다. 모델 내려받기와 사이트의 YouTube 영상은 네트워크를 사용합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명입니다. PromptQuorum은 네트워크 트래픽을 점검하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "notVerified": {
        "id": "not-verified",
        "title": "확인하지 못한 점",
        "items": [
          "**음질과 속도.** 독립적인 벤치마크를 찾지 못했고 PromptQuorum도 실시하지 않았습니다.",
          "**모든 엔진의 라이선스 원문.** YuE 라이선스만 읽었으며 나머지는 README의 요약입니다.",
          "**오프라인 동작.** 모델 내려받기 이후는 테스트하지 않았습니다.",
          "**법적 운영 주체.** 회사, 주소, 이용 약관을 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[YoVoice](/ko/power-local-llm/yovoice-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "음성 작업용 데스크톱 스튜디오로, 로컬 모델로 노래도 작성"
          },
          {
            "앱": "[Murmur](/ko/power-local-llm/murmur-review)",
            "플랫폼": "iOS",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "기기에서 연주곡을 만드는 iPhone 앱"
          },
          {
            "앱": "[AudioSmith](/ko/power-local-llm/audiosmith-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "음성, 더빙, 음악 모델을 갖춘 Mac 음성 스튜디오"
          }
        ],
        "note": "최신 가격과 라이선스는 각 제작자 페이지에서 확인하세요. Remiqora와 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Remiqora는 무료인가요?",
            "a": "네. 코드는 MIT이며 계정이나 구독이 없습니다. 하드웨어는 직접 준비합니다."
          },
          {
            "q": "Intel Mac에서 작동하나요?",
            "a": "아니요. 개발자에 따르면 Apple Silicon이 필요합니다."
          },
          {
            "q": "Linux 설치 파일이 있나요?",
            "a": "아직 없습니다. NVIDIA 카드가 있는 Linux에서는 커뮤니티 스크립트로 소스에서 실행합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Remiqora는 무료 앱치고는 폭넓은 로컬 음악 작업 흐름을 제공합니다. 여러 엔진, 스템, 편집기가 한곳에 있습니다. 한계도 분명합니다. 서명 없는 사전 출시 버전이고, 성능 좋은 그래픽 카드와 큰 내려받기가 필요하며, 상업적 이용 규칙은 엔진마다 다릅니다. 사용하는 엔진의 라이선스를 읽는 창작자에게 맞고, 서명된 완성품이 필요하다면 기다리는 편이 낫습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Remiqora website](https://remiqora.com) — 기능, 하드웨어, 라이선스 요약, 개인정보 설명, 2026년 12월 25일 확인.",
          "[README](https://github.com/inikolax/remiqora) — 엔진, 요구 사항, 라이선스, 경고, 2026년 12월 25일 확인.",
          "[Release v0.9.0](https://github.com/inikolax/remiqora/releases/tag/v0.9.0) — 릴리스 파일과 날짜, 2026년 12월 15일.",
          "[YuE MODEL_LICENSE](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE) — YuE2 가중치에 대한 개인 창작자 허가."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[YoVoice 리뷰](/ko/power-local-llm/yovoice-review) — 로컬 음성·노래 스튜디오",
          "[Murmur 리뷰](/ko/power-local-llm/murmur-review) — iPhone의 연주곡 생성",
          "[AudioSmith 리뷰](/ko/power-local-llm/audiosmith-review) — Mac용 오픈소스 음성 스튜디오",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
