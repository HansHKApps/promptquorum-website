// WavePrompt Review (free local text-to-music generator for Mac and Windows by discoDSP)
// Slug: waveprompt-review
// Companion to: remiqora-review, mirli-review, yovoice-review
// Sources (all read 2026-12-27, no hands-on testing): discodsp.com/waveprompt (page, requirements, licensing), discodsp.com/changelog/waveprompt,
// discodsp.com/info (legal and privacy page), download.discodsp.com installer headers (size, date), huggingface.co/m-a-p/YuE2-3B model card.
// HQ US per the legal page address. No founder badge. Free app: no prices to localise. Fact file: docs/name-search-facts/waveprompt.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://www.discodsp.com/waveprompt/",
    "nugget": {
      "angle": "free, but 16 GB RAM and 10 GB disk",
      "fact": "WavePrompt needs 16 GB of memory (32 GB recommended for full songs) and about 10 GB of free disk, and on Windows an NVIDIA RTX 30 series card with 12 GB of video memory or an Intel Arc GPU; without one it runs on the CPU, which the maker calls much slower.",
      "sourceUrl": "https://www.discodsp.com/waveprompt/",
      "readDate": "2026-12-27"
    },
    "title": "WavePrompt Review: Free, but Needs 16 GB RAM, 10 GB Disk",
    "seoTitle": "WavePrompt Review: Free, but Needs 16 GB RAM, 10 GB Disk",
    "intro": "WavePrompt is a free Mac and Windows app from discoDSP that renders loops, vocal phrases and songs from a text prompt on your own computer, using the YuE2 music model. The [maker's page](https://www.discodsp.com/waveprompt/) asks for 16 GB of memory and about 10 GB of free disk. The latest version is 1.4, and the maker's download server dates both installers 15 December 2026. PromptQuorum read the maker's pages and checked the installer files' sizes and dates, but has not installed, run or listened to WavePrompt.",
    "metaDescription": "WavePrompt review: free local AI music generator for Mac and Windows. 16 GB RAM, 10 GB of models, Windows GPU needs and the model licences it uses.",
    "twitterDescription": "WavePrompt makes loops, vocal phrases and songs on your own Mac or PC. It needs 16 GB of memory and a download of about 10 GB.",
    "audience": "Producers and musicians who want a free offline music generator and need to check hardware and licence limits first.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WavePrompt review",
    "targetKeywords": [
      "waveprompt review",
      "waveprompt",
      "discodsp waveprompt",
      "local ai music generator",
      "ai music generator offline",
      "waveprompt download",
      "text to music mac windows"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**WavePrompt makes loops, vocal phrases and songs from a text prompt on your own computer for free, but it needs 16 GB of memory and about 10 GB of disk for its models.** **The model licences are mixed, so check them before you sell a song.**",
    "quickAnswerTop": {
      "en": {
        "question": "Will WavePrompt run on my computer?",
        "answer": "On a Mac only with Apple Silicon (M1 or later) and macOS 14 or later; Intel Macs are not supported. On Windows it uses an NVIDIA RTX 30 series card with 12 GB of video memory or an Intel Arc GPU, and otherwise falls back to the CPU, which the maker calls much slower.",
        "bullets": [
          "Free app; no account, says the maker.",
          "Makes loops, vocal phrases and full songs.",
          "Writes WAV, AAC and MIDI files.",
          "Works offline after the first model download, says the maker."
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
        "label": "Before You Install WavePrompt",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is WavePrompt?",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Model Licences",
        "anchor": "licences"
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
            "text": "WavePrompt is a free desktop app that generates loops, sung phrases and full songs from a text prompt, using AI models that run on your own Mac or Windows PC."
          },
          {
            "type": "plain-terms",
            "text": "You type what you want to hear, and your computer makes the audio itself instead of fetching it from a website."
          }
        ],
        "items": [
          "Maintenance: version 1.4, with both installers dated 15 December 2026 on the maker’s server, so no stale-project warning applies.",
          "Models: YuE2 by default, plus optional ACE Music V1 Flash and RS-TW 2.0x0.75, downloaded from inside the app.",
          "Platforms: macOS 14 or later on Apple Silicon, and Windows 10 or 11; no Linux or mobile version is listed.",
          "Licences: YuE2 weights are CC BY-NC 4.0; the app’s own licence is not stated and no source code was found."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s product page, version history and legal page, the installer files’ headers and a model card, read on 27 December 2026. PromptQuorum has not installed, run or listened to WavePrompt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install WavePrompt",
        "content": "**Check three things first: your memory and graphics card, the licence of the model you will use, and how much disk the models take.**",
        "items": [
          "Not said up front: the page leads with “free” and “local”, but it asks for 16 GB of memory, about 10 GB of disk and an internet connection for the first model download (details under Requirements and Limits).",
          "Known problems: the optional ACE Music model often picks another key than the one you set, and on Windows it is untested on NVIDIA cards, per the maker’s [version history](https://www.discodsp.com/changelog/waveprompt/).",
          "Reasons for care: the song models carry different licences, and the app’s own licence is not stated (see Model Licences).",
          "On Windows, NVIDIA cards with less than 11 GB of video memory use an Intel Arc GPU or the CPU instead, according to the notes for version 1.2.2, so check your card’s memory.",
          "Alternatives: [Remiqora](/power-local-llm/remiqora-review) adds stems and a multitrack editor and also runs on Linux; [Mirli](/power-local-llm/mirli-review) adds speech and sound effects."
        ],
        "note": "Read on 27 December 2026."
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "What Is WavePrompt?",
        "content": [
          "**WavePrompt is a desktop app that renders audio from a written description, using AI models that run on your own computer.** You pick a loop, a vocal phrase or a song, describe the style, and the app keeps every result in a library together with the settings that made it.",
          "It is made by discoDSP LLC, whose [legal page](https://www.discodsp.com/info/) gives an address in Albuquerque, New Mexico, USA, and whose site also lists synthesizer plug-ins such as OB-Xd. The version history describes release 1.0 as running on Apple Silicon Macs only."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Both installers download directly from the maker’s site.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS 14 or later (Apple Silicon)",
            "Details": "[Download for Mac](https://www.discodsp.com/download/?id=37): .dmg, about 195 MB"
          },
          {
            "Item": "Windows 10 (2004) or 11, 64-bit",
            "Details": "[Download for Windows](https://www.discodsp.com/download/?id=38): .exe installer, about 138 MB; sets up the GPU runtime and downloads the models"
          },
          {
            "Item": "Website",
            "Details": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "Item": "Version history",
            "Details": "[discoDSP changelog](https://www.discodsp.com/changelog/waveprompt/), no dates listed"
          },
          {
            "Item": "Source code",
            "Details": "None found"
          },
          {
            "Item": "Privacy policy",
            "Details": "[discoDSP legal page](https://www.discodsp.com/info/#privacy): covers the website and customer data; WavePrompt is not mentioned"
          }
        ],
        "note": "Version 1.4. Both installers carry a file date of 15 December 2026 on the maker’s server, read on 27 December 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": "**These functions come from the maker’s page and version history; none has been tested here.**",
        "items": [
          "**Loops** cut to exact bars at your tempo, so they drop onto a DAW grid.",
          "**Vocal phrases** sung from your own lyrics, with eleven voice types and optional vocal isolation.",
          "**Songs** with vocals or instrumental; an Arranged option plans intro, verses, choruses and outro first.",
          "**Piano roll** to draw or generate the melody and chords the audio follows.",
          "**MIDI** file of every result’s score, plus library export to WAV, AAC or a folder with all three.",
          "**Style controls:** 34 genres, 14 moods and 11 instrument sets, a style strength setting and fixed seeds to repeat a result.",
          "**LoRA** styles and import of your own YuE2 LoRAs.",
          "**Library** that stores each render with its recipe, with a waveform view for selecting parts."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": "**WavePrompt asks for 16 GB of memory on both systems, and recommends 32 GB for full songs.**",
        "items": [
          "Mac: Apple Silicon (M1 or later) and macOS 14 Sonoma or later. Intel Macs are not supported.",
          "Windows: Windows 10 (version 2004) or 11, 64-bit, with an NVIDIA GeForce RTX 30 series or newer card with 12 GB of video memory, or an Intel Arc GPU including Core Ultra integrated graphics. Without one of these it runs on the CPU, which the maker calls much slower.",
          "Disk: about 10 GB for the models and engine, plus 1.5 to 3 GB for the GPU runtime on Windows. The optional models add 7.3 GB (RS-TW) and 12 GB on a Mac or 18 GB on Windows (ACE Music).",
          "Internet: needed for the first model download and for any extension downloads.",
          "ACE Music on Windows needs an RTX 20 series card or newer with 8 GB of video memory, driver 580 or later and 12 GB of RAM. The maker marks it experimental and untested on NVIDIA cards; it does not run on Intel Arc or the CPU.",
          "The maker gives no render times, only that they depend on the chip or graphics card, and PromptQuorum measured none."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Model Licences",
        "content": "**The app is free, but the models behind it have their own licences, and they are not the same.**",
        "items": [
          "**YuE2 (default):** the maker’s page says the weights are licensed CC BY-NC 4.0, in its words “with individual creator permission”. The public [YuE2-3B model card](https://huggingface.co/m-a-p/YuE2-3B) lists CC BY-NC 4.0 as well; PromptQuorum did not check which weight files WavePrompt downloads.",
          "**Selling songs:** the maker says individual users can sell and monetize the songs they generate with no royalties, and that crediting YuE2 is optional. The page does not address use by companies.",
          "**ACE Music V1 Flash (optional):** has its own licence, the ACE Music v1 Flash Community License. The page says ACE Music claims no rights in the music made with its model, and that neither the model nor its output may be used to train other AI models.",
          "**RS-TW 2.0x0.75 (optional):** by Ruach Studio, listed as CC BY-NC-SA 4.0 in the version history.",
          "**The app itself:** no licence text and no source code were found for WavePrompt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This summarises what the pages say; it is not legal advice. Read the licence texts before using output commercially."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the maker, generation runs on your GPU with no server, no account and no upload, and WavePrompt works offline after the first model download.** The version history names three kinds of network use: model downloads from Hugging Face (a mirror can be set with the HF_ENDPOINT variable), a fallback download of the vocal separation model from the discoDSP server, and update checks, which also run automatically.",
          "discoDSP’s [legal page](https://www.discodsp.com/info/) covers the website, cookies and customer data; it does not mention WavePrompt or the app’s network use."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the maker’s pages, not from monitoring network traffic."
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
            "App": "[Remiqora](/power-local-llm/remiqora-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT (app code)",
            "Key difference": "Adds stems and a multitrack editor; needs an NVIDIA RTX card or Apple Silicon"
          },
          {
            "App": "[Mirli](/power-local-llm/mirli-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT (app code)",
            "Key difference": "Speech, voice cloning and sound effects in one studio"
          },
          {
            "App": "[YoVoice](/power-local-llm/yovoice-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Also generates speech and writes scores; has a CLI, API and MCP server"
          }
        ],
        "note": "These are related local audio tools, not identical products. None was tested against WavePrompt."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages can the vocals sing?",
            "a": "English, Chinese, Japanese, Korean, Spanish, French, German, Italian and Portuguese, per the maker’s page."
          },
          {
            "q": "How long can a song or loop be?",
            "a": "Songs run from 15 seconds to 4 minutes. Loops are 1 to 16 bars at 60 to 180 BPM, in any major or minor key."
          },
          {
            "q": "Can I use my own LoRA files?",
            "a": "Yes, for YuE2: Import LoRA accepts a Hugging Face or download link or a .safetensors file, stores it in 16-bit and lets you remove it again. LoRAs do not work with ACE Music."
          },
          {
            "q": "Where are the models stored?",
            "a": "On a Mac, by default in ~/Music/WavePrompt/Models; the File menu can move them to another folder or drive."
          },
          {
            "q": "Can it turn a hummed melody into a song?",
            "a": "Yes: Import Memo turns a hummed or sung recording, such as a voice memo, into a melody of up to 16 bars and sets the tempo and key to match. The melody can then be rendered as a loop, vocal phrase or song."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WavePrompt is a free, recently updated way to generate loops, vocal phrases and songs on your own computer, with no server, account or upload needed according to the maker, provided your machine meets its memory and graphics requirements. The licences matter more than the price: the default model’s weights are CC BY-NC 4.0 and the optional models differ, so read them before you sell a song. PromptQuorum has not listened to the output, so judge the audio quality yourself with the free download."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[WavePrompt page](https://www.discodsp.com/waveprompt/) and [version history](https://www.discodsp.com/changelog/waveprompt/), read 27 December 2026.",
          "[discoDSP legal and privacy page](https://www.discodsp.com/info/), read 27 December 2026.",
          "Installer headers: download links for [Mac](https://www.discodsp.com/download/?id=37) and [Windows](https://www.discodsp.com/download/?id=38), file size and date read 27 December 2026.",
          "[YuE2-3B model card](https://huggingface.co/m-a-p/YuE2-3B), read 27 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Remiqora Review](/power-local-llm/remiqora-review) — local song studio with stems and a multitrack editor.",
          "[Mirli Review](/power-local-llm/mirli-review) — local studio for speech, voice cloning, music and sound effects.",
          "[YoVoice Review](/power-local-llm/yovoice-review) — Apache-2.0 studio for speech, songs and scores.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "WavePrompt Review: Free, but Needs 16 GB RAM, 10 GB Disk",
      "description": "WavePrompt review: free local AI music generator for Mac and Windows. 16 GB RAM, 10 GB of models, Windows GPU needs and the model licences it uses.",
      "url": "https://www.promptquorum.com/power-local-llm/waveprompt-review",
      "inLanguage": "en",
      "datePublished": "2026-12-27",
      "dateModified": "2026-12-27",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Producers and musicians who want a free local music generator"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "WavePrompt"
        },
        {
          "@type": "Thing",
          "name": "AI music generation"
        },
        {
          "@type": "Thing",
          "name": "Text-to-music"
        },
        {
          "@type": "Thing",
          "name": "Music production software"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/waveprompt-review"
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
          "name": "WavePrompt Review",
          "item": "https://www.promptquorum.com/power-local-llm/waveprompt-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "WavePrompt Review: gratis, braucht 16 GB RAM und 10 GB",
    "seoTitle": "WavePrompt Review: gratis, braucht 16 GB RAM und 10 GB",
    "intro": "WavePrompt ist eine kostenlose Mac- und Windows-App von discoDSP, die aus einem Text Loops, Gesangsphrasen und Songs auf Ihrem eigenen Rechner erzeugt, mit dem Musikmodell YuE2. Die [Seite des Herstellers](https://www.discodsp.com/waveprompt/) verlangt 16 GB Arbeitsspeicher und etwa 10 GB freien Speicherplatz. Die neueste Version ist 1.4, beide Installer sind auf dem Download-Server des Herstellers auf den 15. Dezember 2026 datiert. PromptQuorum hat die Seiten des Herstellers gelesen sowie Größe und Datum der Installer geprüft, WavePrompt aber weder installiert noch ausgeführt noch angehört.",
    "metaDescription": "WavePrompt Review: kostenloser lokaler KI-Musikgenerator für Mac und Windows. 16 GB RAM, 10 GB Modelle, GPU-Bedarf unter Windows, Modelllizenzen.",
    "twitterDescription": "WavePrompt erzeugt Loops, Gesangsphrasen und Songs auf Ihrem Mac oder PC. Es braucht 16 GB Arbeitsspeicher und einen Download von etwa 10 GB.",
    "audience": "Für Produzentinnen, Produzenten und Musiker, die einen kostenlosen Offline-Musikgenerator suchen und Hardware- und Lizenzgrenzen vorab prüfen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WavePrompt Review",
    "targetKeywords": [
      "waveprompt review",
      "waveprompt deutsch",
      "discodsp waveprompt",
      "lokaler ki musikgenerator",
      "ki musik offline erstellen",
      "waveprompt download",
      "text zu musik mac windows"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**WavePrompt erzeugt Loops, Gesangsphrasen und Songs aus einem Text kostenlos auf Ihrem eigenen Rechner, braucht dafür aber 16 GB Arbeitsspeicher und etwa 10 GB Speicherplatz für die Modelle.** **Die Modelllizenzen sind gemischt, prüfen Sie sie, bevor Sie einen Song verkaufen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft WavePrompt auf meinem Rechner?",
        "answer": "Auf dem Mac nur mit Apple Silicon (M1 oder neuer) und macOS 14 oder neuer; Intel-Macs werden nicht unterstützt. Unter Windows nutzt es eine NVIDIA-RTX-Karte der 30er-Serie oder neuer mit 12 GB Grafikspeicher oder eine Intel-Arc-GPU, sonst läuft es auf der CPU, was der Hersteller als deutlich langsamer bezeichnet.",
        "bullets": [
          "Kostenlose App; laut Hersteller ohne Konto.",
          "Erzeugt Loops, Gesangsphrasen und ganze Songs.",
          "Schreibt WAV-, AAC- und MIDI-Dateien.",
          "Arbeitet laut Hersteller nach dem ersten Modell-Download offline."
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
        "label": "Vor der Installation von WavePrompt",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist WavePrompt?",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Modelllizenzen",
        "anchor": "licences"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "WavePrompt ist eine kostenlose Desktop-App, die aus einem Text Loops, gesungene Phrasen und ganze Songs erzeugt, mit KI-Modellen, die auf Ihrem Mac oder Windows-PC laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie tippen, was Sie hören möchten, und Ihr Rechner erzeugt das Audio selbst, statt es von einer Website zu holen."
          }
        ],
        "items": [
          "Pflege: Version 1.4, beide Installer auf dem Server des Herstellers auf den 15. Dezember 2026 datiert, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Modelle: standardmäßig YuE2, optional ACE Music V1 Flash und RS-TW 2.0x0.75, Download aus der App heraus.",
          "Plattformen: macOS 14 oder neuer auf Apple Silicon sowie Windows 10 oder 11; keine Linux- oder Mobilversion angegeben.",
          "Lizenzen: YuE2-Gewichte unter CC BY-NC 4.0; die Lizenz der App selbst ist nicht genannt, Quellcode wurde nicht gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Übersicht stützt sich auf Produktseite, Versionsverlauf und Rechtsseite des Herstellers, die Header der Installer-Dateien und eine Modellkarte, gelesen am 27. Dezember 2026. PromptQuorum hat WavePrompt weder installiert noch ausgeführt noch angehört."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von WavePrompt",
        "content": "**Prüfen Sie vorab drei Dinge: Arbeitsspeicher und Grafikkarte, die Lizenz des Modells, das Sie nutzen werden, und den Platzbedarf der Modelle.**",
        "items": [
          "Nicht vorn genannt: Die Seite wirbt mit „kostenlos“ und „lokal“, verlangt aber 16 GB Arbeitsspeicher, etwa 10 GB Speicherplatz und eine Internetverbindung für den ersten Modell-Download (Details unter „Voraussetzungen und Grenzen“).",
          "Bekannte Probleme: Das optionale Modell ACE Music wählt oft eine andere Tonart als eingestellt und ist unter Windows auf NVIDIA-Karten ungetestet, laut [Versionsverlauf](https://www.discodsp.com/changelog/waveprompt/) des Herstellers.",
          "Grund zur Vorsicht: Die Song-Modelle haben unterschiedliche Lizenzen, und die Lizenz der App selbst ist nicht genannt (siehe „Modelllizenzen“).",
          "Unter Windows weichen NVIDIA-Karten mit weniger als 11 GB Grafikspeicher laut den Hinweisen zu Version 1.2.2 auf eine Intel-Arc-GPU oder die CPU aus; prüfen Sie also den Speicher Ihrer Karte.",
          "Alternativen: [Remiqora](/de/power-local-llm/remiqora-review) bietet zusätzlich Stems und einen Mehrspur-Editor und läuft auch unter Linux; [Mirli](/de/power-local-llm/mirli-review) deckt zusätzlich Sprache und Soundeffekte ab."
        ],
        "note": "Gelesen am 27. Dezember 2026."
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "Was ist WavePrompt?",
        "content": [
          "**WavePrompt ist eine Desktop-App, die aus einer schriftlichen Beschreibung Audio erzeugt, mit KI-Modellen, die auf Ihrem eigenen Rechner laufen.** Sie wählen Loop, Gesangsphrase oder Song, beschreiben den Stil, und die App legt jedes Ergebnis zusammen mit den Einstellungen in einer Bibliothek ab.",
          "Hersteller ist die discoDSP LLC, deren [Rechtsseite](https://www.discodsp.com/info/) eine Adresse in Albuquerque, New Mexico, USA nennt und auf deren Website auch Synthesizer-Plug-ins wie OB-Xd stehen. Der Versionsverlauf beschreibt Version 1.0 als nur auf Apple-Silicon-Macs lauffähig."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": "**Beide Installer lassen sich direkt von der Website des Herstellers laden.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "macOS 14 oder neuer (Apple Silicon)",
            "Angaben": "[Für Mac laden](https://www.discodsp.com/download/?id=37): .dmg, etwa 195 MB"
          },
          {
            "Punkt": "Windows 10 (2004) oder 11, 64 Bit",
            "Angaben": "[Für Windows laden](https://www.discodsp.com/download/?id=38): .exe-Installer, etwa 138 MB; richtet die GPU-Laufzeit ein und lädt die Modelle"
          },
          {
            "Punkt": "Website",
            "Angaben": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "Punkt": "Versionsverlauf",
            "Angaben": "[discoDSP-Changelog](https://www.discodsp.com/changelog/waveprompt/), ohne Datumsangaben"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "Nicht gefunden"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[Rechtsseite von discoDSP](https://www.discodsp.com/info/#privacy): betrifft die Website und Kundendaten; WavePrompt wird nicht erwähnt"
          }
        ],
        "note": "Version 1.4. Beide Installer tragen auf dem Server des Herstellers das Dateidatum 15. Dezember 2026, gelesen am 27. Dezember 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": "**Diese Funktionen stammen von der Seite und dem Versionsverlauf des Herstellers; keine wurde hier getestet.**",
        "items": [
          "**Loops**, auf genaue Takte und Ihr Tempo geschnitten, sodass sie auf ein DAW-Raster passen.",
          "**Gesangsphrasen** aus Ihren eigenen Texten, mit elf Stimmtypen und optionaler Gesangsisolierung.",
          "**Songs** mit Gesang oder instrumental; eine Option „Arranged“ plant zuerst Intro, Strophen, Refrains und Outro.",
          "**Piano-Roll**, um Melodie und Akkorde, denen das Audio folgt, zu zeichnen oder erzeugen zu lassen.",
          "**MIDI**-Datei mit der Partitur jedes Ergebnisses sowie Bibliotheksexport als WAV, AAC oder Ordner mit allen dreien.",
          "**Stilregler:** 34 Genres, 14 Stimmungen und 11 Instrumentensets, eine Stilstärke-Einstellung und feste Seeds, um ein Ergebnis zu wiederholen.",
          "**LoRA**-Stile und Import eigener YuE2-LoRAs.",
          "**Bibliothek**, die jeden Render mit seinem Rezept speichert, mit Wellenformansicht zum Auswählen von Teilen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": "**WavePrompt verlangt auf beiden Systemen 16 GB Arbeitsspeicher und empfiehlt 32 GB für ganze Songs.**",
        "items": [
          "Mac: Apple Silicon (M1 oder neuer) und macOS 14 Sonoma oder neuer. Intel-Macs werden nicht unterstützt.",
          "Windows: Windows 10 (Version 2004) oder 11, 64 Bit, mit einer NVIDIA GeForce RTX der 30er-Serie oder neuer mit 12 GB Grafikspeicher oder einer Intel-Arc-GPU, auch Core-Ultra-Grafik. Ohne eine davon läuft es auf der CPU, was der Hersteller als deutlich langsamer bezeichnet.",
          "Speicherplatz: etwa 10 GB für Modelle und Engine, unter Windows dazu 1,5 bis 3 GB für die GPU-Laufzeit. Die optionalen Modelle brauchen weitere 7,3 GB (RS-TW) sowie 12 GB auf dem Mac oder 18 GB unter Windows (ACE Music).",
          "Internet: nötig für den ersten Modell-Download und für Downloads von Erweiterungen.",
          "ACE Music braucht unter Windows eine NVIDIA-RTX-Karte der 20er-Serie oder neuer mit 8 GB Grafikspeicher, Treiber 580 oder neuer und 12 GB RAM. Der Hersteller nennt es experimentell und auf NVIDIA-Karten ungetestet; auf Intel Arc oder der CPU läuft es nicht.",
          "Der Hersteller nennt keine Renderzeiten, nur dass sie von Chip oder Grafikkarte abhängen; PromptQuorum hat keine gemessen."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Modelllizenzen",
        "content": "**Die App ist kostenlos, aber die Modelle dahinter haben eigene Lizenzen, und die sind nicht gleich.**",
        "items": [
          "**YuE2 (Standard):** Laut Herstellerseite stehen die Gewichte unter CC BY-NC 4.0, im Originalwortlaut „with individual creator permission“. Die öffentliche [Modellkarte von YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B) nennt ebenfalls CC BY-NC 4.0; PromptQuorum hat nicht geprüft, welche Gewichtsdateien WavePrompt lädt.",
          "**Songs verkaufen:** Laut Hersteller dürfen einzelne Nutzer die erzeugten Songs ohne Lizenzgebühren verkaufen und monetarisieren, die Nennung von YuE2 ist optional. Die Seite äußert sich nicht zur Nutzung durch Unternehmen.",
          "**ACE Music V1 Flash (optional):** hat eine eigene Lizenz, die ACE Music v1 Flash Community License. Laut Seite erhebt ACE Music keine Rechte an der mit seinem Modell erzeugten Musik, und weder das Modell noch seine Ausgabe dürfen zum Training anderer KI-Modelle dienen.",
          "**RS-TW 2.0x0.75 (optional):** von Ruach Studio, im Versionsverlauf als CC BY-NC-SA 4.0 angegeben.",
          "**Die App selbst:** Für WavePrompt wurden weder ein Lizenztext noch Quellcode gefunden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das fasst zusammen, was die Seiten sagen, und ist keine Rechtsberatung. Lesen Sie die Lizenztexte, bevor Sie Ergebnisse kommerziell nutzen."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Hersteller läuft die Erzeugung auf Ihrer GPU ohne Server, ohne Konto und ohne Upload, und WavePrompt arbeitet nach dem ersten Modell-Download offline.** Der Versionsverlauf nennt drei Arten von Netzwerknutzung: Modell-Downloads von Hugging Face (ein Mirror lässt sich über die Variable HF_ENDPOINT setzen), einen Ersatz-Download des Modells zur Gesangstrennung vom discoDSP-Server und Update-Prüfungen, die auch automatisch laufen.",
          "Die [Rechtsseite](https://www.discodsp.com/info/) von discoDSP behandelt die Website, Cookies und Kundendaten; WavePrompt und die Netzwerknutzung der App erwähnt sie nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das ergibt sich aus dem Lesen der Herstellerseiten, nicht aus einer Netzwerkmessung."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Remiqora](/de/power-local-llm/remiqora-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT (App-Code)",
            "Wichtigster Unterschied": "Bietet zusätzlich Stems und einen Mehrspur-Editor; braucht eine NVIDIA-RTX-Karte oder Apple Silicon"
          },
          {
            "App": "[Mirli](/de/power-local-llm/mirli-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT (App-Code)",
            "Wichtigster Unterschied": "Sprache, Stimmenklonen und Soundeffekte in einem Studio"
          },
          {
            "App": "[YoVoice](/de/power-local-llm/yovoice-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Erzeugt auch Sprache und schreibt Partituren; mit CLI, API und MCP-Server"
          }
        ],
        "note": "Verwandte lokale Audiowerkzeuge, keine identischen Produkte. Keines wurde gegen WavePrompt getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen kann der Gesang?",
            "a": "Englisch, Chinesisch, Japanisch, Koreanisch, Spanisch, Französisch, Deutsch, Italienisch und Portugiesisch, laut Herstellerseite."
          },
          {
            "q": "Wie lang dürfen Songs und Loops sein?",
            "a": "Songs dauern 15 Sekunden bis 4 Minuten. Loops umfassen 1 bis 16 Takte bei 60 bis 180 BPM in jeder Dur- oder Moll-Tonart."
          },
          {
            "q": "Kann ich eigene LoRA-Dateien nutzen?",
            "a": "Ja, für YuE2: „Import LoRA“ nimmt einen Hugging-Face- oder Download-Link oder eine .safetensors-Datei an, speichert sie in 16 Bit und lässt sie wieder entfernen. Mit ACE Music funktionieren LoRAs nicht."
          },
          {
            "q": "Wo liegen die Modelle auf dem Rechner?",
            "a": "Auf dem Mac standardmäßig in ~/Music/WavePrompt/Models; das Datei-Menü kann sie in einen anderen Ordner oder auf ein anderes Laufwerk verschieben."
          },
          {
            "q": "Kann es aus einer gesummten Melodie einen Song machen?",
            "a": "Ja: „Import Memo“ wandelt eine gesummte oder gesungene Aufnahme, etwa ein Sprachmemo, in eine Melodie von bis zu 16 Takten um und passt Tempo und Tonart an. Die Melodie lässt sich dann als Loop, Gesangsphrase oder Song rendern."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "WavePrompt ist ein kostenloser, kürzlich aktualisierter Weg, Loops, Gesangsphrasen und Songs auf dem eigenen Rechner zu erzeugen, laut Hersteller ohne Server, Konto oder Upload, sofern Ihr Rechner die Speicher- und Grafikanforderungen erfüllt. Wichtiger als der Preis sind die Lizenzen: Die Gewichte des Standardmodells stehen unter CC BY-NC 4.0, die optionalen Modelle unterscheiden sich; lesen Sie sie, bevor Sie einen Song verkaufen. PromptQuorum hat die Ausgabe nicht angehört, beurteilen Sie die Klangqualität daher selbst mit dem kostenlosen Download."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Seite zu WavePrompt](https://www.discodsp.com/waveprompt/) und [Versionsverlauf](https://www.discodsp.com/changelog/waveprompt/), gelesen am 27. Dezember 2026.",
          "[Rechts- und Datenschutzseite von discoDSP](https://www.discodsp.com/info/), gelesen am 27. Dezember 2026.",
          "Installer-Angaben: Download-Links für [Mac](https://www.discodsp.com/download/?id=37) und [Windows](https://www.discodsp.com/download/?id=38), Dateigröße und -datum gelesen am 27. Dezember 2026.",
          "[Modellkarte YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B), gelesen am 27. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Remiqora Review](/de/power-local-llm/remiqora-review) — lokales Song-Studio mit Stems und Mehrspur-Editor.",
          "[Mirli Review](/de/power-local-llm/mirli-review) — lokales Studio für Sprache, Stimmenklonen, Musik und Soundeffekte.",
          "[YoVoice Review](/de/power-local-llm/yovoice-review) — Apache-2.0-Studio für Sprache, Songs und Partituren.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "Avis WavePrompt : gratuit, mais 16 GB de RAM requis",
    "seoTitle": "Avis WavePrompt : gratuit, mais 16 GB de RAM requis",
    "intro": "WavePrompt est une application gratuite pour Mac et Windows, éditée par discoDSP, qui génère sur votre propre ordinateur des boucles, des phrases chantées et des morceaux à partir d’un texte, avec le modèle musical YuE2. La [page de l’éditeur](https://www.discodsp.com/waveprompt/) demande 16 GB de mémoire et environ 10 GB d’espace disque libre. La dernière version est la 1.4, et le serveur de téléchargement de l’éditeur date les deux installateurs du 15 décembre 2026. PromptQuorum a lu les pages de l’éditeur et vérifié la taille et la date des fichiers d’installation, mais n’a ni installé, ni lancé, ni écouté WavePrompt.",
    "metaDescription": "Avis WavePrompt : générateur de musique IA local et gratuit pour Mac et Windows. 16 GB de RAM, 10 GB de modèles, GPU sous Windows et licences des modèles.",
    "twitterDescription": "WavePrompt crée des boucles, des phrases chantées et des morceaux sur votre Mac ou PC. Il demande 16 GB de mémoire et un téléchargement d’environ 10 GB.",
    "audience": "Pour les producteurs et musiciens qui veulent un générateur de musique gratuit et hors ligne, et doivent d’abord vérifier les limites matérielles et de licence.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis WavePrompt",
    "targetKeywords": [
      "avis waveprompt",
      "waveprompt",
      "waveprompt français",
      "discodsp waveprompt",
      "générateur de musique ia local",
      "générateur de musique ia hors ligne",
      "waveprompt télécharger"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**WavePrompt crée gratuitement des boucles, des phrases chantées et des morceaux à partir d’un texte sur votre propre ordinateur, mais il exige 16 GB de mémoire et environ 10 GB de disque pour ses modèles.** **Les licences des modèles diffèrent : vérifiez-les avant de vendre un morceau.**",
    "quickAnswerTop": {
      "fr": {
        "question": "WavePrompt fonctionnera-t-il sur mon ordinateur ?",
        "answer": "Sur Mac, uniquement avec une puce Apple Silicon (M1 ou plus récent) et macOS 14 ou plus ; les Mac Intel ne sont pas pris en charge. Sous Windows, il utilise une carte NVIDIA RTX série 30 ou plus récente avec 12 GB de mémoire vidéo, ou un GPU Intel Arc ; sinon il se rabat sur le processeur, que l’éditeur juge bien plus lent.",
        "bullets": [
          "Application gratuite ; sans compte, selon l’éditeur.",
          "Crée des boucles, des phrases chantées et des morceaux entiers.",
          "Écrit des fichiers WAV, AAC et MIDI.",
          "Fonctionne hors ligne après le premier téléchargement des modèles, selon l’éditeur."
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
        "label": "Avant d’installer WavePrompt",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que WavePrompt ?",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Configuration et limites",
        "anchor": "requirements"
      },
      {
        "label": "Licences des modèles",
        "anchor": "licences"
      },
      {
        "label": "Circulation des données et confidentialité",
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
            "text": "WavePrompt est une application de bureau gratuite qui génère des boucles, des phrases chantées et des morceaux complets à partir d’un texte, avec des modèles d’IA exécutés sur votre Mac ou PC Windows."
          },
          {
            "type": "plain-terms",
            "text": "Vous tapez ce que vous voulez entendre, et votre ordinateur fabrique lui-même le son au lieu de le chercher sur un site web."
          }
        ],
        "items": [
          "Suivi : version 1.4, les deux installateurs datés du 15 décembre 2026 sur le serveur de l’éditeur ; aucun avertissement de projet abandonné ne s’applique.",
          "Modèles : YuE2 par défaut, plus ACE Music V1 Flash et RS-TW 2.0x0.75 en option, téléchargés depuis l’application.",
          "Plateformes : macOS 14 ou plus sur Apple Silicon, et Windows 10 ou 11 ; aucune version Linux ou mobile n’est indiquée.",
          "Licences : poids de YuE2 sous CC BY-NC 4.0 ; la licence de l’application elle-même n’est pas indiquée et aucun code source n’a été trouvé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette fiche s’appuie sur la page produit, l’historique des versions et la page juridique de l’éditeur, les en-têtes des fichiers d’installation et une fiche de modèle, lus le 27 décembre 2026. PromptQuorum n’a ni installé, ni lancé, ni écouté WavePrompt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer WavePrompt",
        "content": "**Vérifiez trois points : votre mémoire et votre carte graphique, la licence du modèle que vous utiliserez, et l’espace disque que prennent les modèles.**",
        "items": [
          "Non dit d’emblée : la page met en avant « gratuit » et « local », mais elle demande 16 GB de mémoire, environ 10 GB de disque et une connexion Internet pour le premier téléchargement des modèles (détails sous « Configuration et limites »).",
          "Problèmes connus : le modèle optionnel ACE Music choisit souvent une autre tonalité que celle réglée et n’est pas testé sur les cartes NVIDIA sous Windows, d’après l’[historique des versions](https://www.discodsp.com/changelog/waveprompt/) de l’éditeur.",
          "Raisons de prudence : les modèles de morceaux ont des licences différentes, et la licence de l’application elle-même n’est pas indiquée (voir « Licences des modèles »).",
          "Sous Windows, les cartes NVIDIA de moins de 11 GB de mémoire vidéo se rabattent sur un GPU Intel Arc ou le processeur, d’après les notes de la version 1.2.2 ; vérifiez donc la mémoire de votre carte.",
          "Alternatives : [Remiqora](/fr/power-local-llm/remiqora-review) ajoute des pistes séparées et un éditeur multipiste, et fonctionne aussi sous Linux ; [Mirli](/fr/power-local-llm/mirli-review) ajoute la parole et les effets sonores."
        ],
        "note": "Lu le 27 décembre 2026."
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "Qu’est-ce que WavePrompt ?",
        "content": [
          "**WavePrompt est une application de bureau qui génère du son à partir d’une description écrite, avec des modèles d’IA exécutés sur votre propre ordinateur.** Vous choisissez une boucle, une phrase chantée ou un morceau, décrivez le style, et l’application conserve chaque résultat dans une bibliothèque avec les réglages qui l’ont produit.",
          "Elle est éditée par discoDSP LLC, dont la [page juridique](https://www.discodsp.com/info/) indique une adresse à Albuquerque, Nouveau-Mexique, États-Unis, et dont le site présente aussi des plug-ins de synthétiseur comme OB-Xd. L’historique des versions décrit la version 1.0 comme réservée aux Mac Apple Silicon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": "**Les deux installateurs se téléchargent directement depuis le site de l’éditeur.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS 14 ou plus (Apple Silicon)",
            "Détails": "[Télécharger pour Mac](https://www.discodsp.com/download/?id=37) : .dmg, environ 195 MB"
          },
          {
            "Élément": "Windows 10 (2004) ou 11, 64 bits",
            "Détails": "[Télécharger pour Windows](https://www.discodsp.com/download/?id=38) : installateur .exe, environ 138 MB ; installe l’environnement GPU et télécharge les modèles"
          },
          {
            "Élément": "Site web",
            "Détails": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "Élément": "Historique des versions",
            "Détails": "[Changelog de discoDSP](https://www.discodsp.com/changelog/waveprompt/), sans dates"
          },
          {
            "Élément": "Code source",
            "Détails": "Introuvable"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[Page juridique de discoDSP](https://www.discodsp.com/info/#privacy) : concerne le site web et les données clients ; WavePrompt n’est pas mentionné"
          }
        ],
        "note": "Version 1.4. Les deux installateurs portent la date de fichier du 15 décembre 2026 sur le serveur de l’éditeur, lue le 27 décembre 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": "**Ces fonctions viennent de la page et de l’historique des versions de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Boucles** découpées en mesures exactes à votre tempo, pour se caler sur la grille d’un DAW.",
          "**Phrases chantées** à partir de vos propres paroles, avec onze types de voix et isolation vocale facultative.",
          "**Morceaux** avec voix ou instrumentaux ; une option Arranged prévoit d’abord intro, couplets, refrains et outro.",
          "**Piano roll** pour dessiner ou générer la mélodie et les accords que suit le son.",
          "**Fichier MIDI** de la partition de chaque résultat, plus export de la bibliothèque en WAV, AAC ou dans un dossier réunissant les trois.",
          "**Réglages de style :** 34 genres, 14 ambiances et 11 jeux d’instruments, un réglage de force du style et des seeds fixes pour reproduire un résultat.",
          "**Styles LoRA** et import de vos propres LoRA YuE2.",
          "**Bibliothèque** qui garde chaque rendu avec sa recette, avec une vue en forme d’onde pour sélectionner des passages."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration et limites",
        "content": "**WavePrompt demande 16 GB de mémoire sur les deux systèmes et recommande 32 GB pour les morceaux entiers.**",
        "items": [
          "Mac : Apple Silicon (M1 ou plus récent) et macOS 14 Sonoma ou plus. Les Mac Intel ne sont pas pris en charge.",
          "Windows : Windows 10 (version 2004) ou 11, 64 bits, avec une carte NVIDIA GeForce RTX série 30 ou plus récente dotée de 12 GB de mémoire vidéo, ou un GPU Intel Arc, y compris les graphiques intégrés Core Ultra. Sans l’un d’eux, il tourne sur le processeur, que l’éditeur juge bien plus lent.",
          "Disque : environ 10 GB pour les modèles et le moteur, plus 1.5 à 3 GB pour l’environnement GPU sous Windows. Les modèles optionnels ajoutent 7.3 GB (RS-TW) et 12 GB sur Mac ou 18 GB sous Windows (ACE Music).",
          "Internet : nécessaire pour le premier téléchargement des modèles et pour tout téléchargement d’extension.",
          "ACE Music exige sous Windows une carte NVIDIA RTX série 20 ou plus récente avec 8 GB de mémoire vidéo, un pilote 580 ou plus et 12 GB de RAM. L’éditeur le dit expérimental et non testé sur les cartes NVIDIA ; il ne fonctionne ni sur Intel Arc ni sur le processeur.",
          "L’éditeur ne donne aucun temps de rendu, seulement qu’il dépend de la puce ou de la carte graphique, et PromptQuorum n’en a mesuré aucun."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Licences des modèles",
        "content": "**L’application est gratuite, mais les modèles qu’elle utilise ont leurs propres licences, et elles ne sont pas identiques.**",
        "items": [
          "**YuE2 (par défaut) :** selon la page de l’éditeur, les poids sont sous licence CC BY-NC 4.0, dans ses mots « with individual creator permission ». La [fiche publique du modèle YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B) indique elle aussi CC BY-NC 4.0 ; PromptQuorum n’a pas vérifié quels fichiers de poids WavePrompt télécharge.",
          "**Vendre des morceaux :** l’éditeur dit que les utilisateurs individuels peuvent vendre et monétiser les morceaux qu’ils génèrent sans redevances, et que citer YuE2 est facultatif. La page ne traite pas de l’usage par des entreprises.",
          "**ACE Music V1 Flash (option) :** a sa propre licence, l’ACE Music v1 Flash Community License. La page indique qu’ACE Music ne revendique aucun droit sur la musique produite avec son modèle, et que ni le modèle ni sa sortie ne peuvent servir à entraîner d’autres modèles d’IA.",
          "**RS-TW 2.0x0.75 (option) :** de Ruach Studio, indiqué sous CC BY-NC-SA 4.0 dans l’historique des versions.",
          "**L’application elle-même :** ni texte de licence ni code source n’ont été trouvés pour WavePrompt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ceci résume ce que disent les pages et ne constitue pas un conseil juridique. Lisez les textes de licence avant d’utiliser les résultats à titre commercial."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Selon l’éditeur, la génération s’exécute sur votre GPU, sans serveur, sans compte et sans envoi, et WavePrompt fonctionne hors ligne après le premier téléchargement des modèles.** L’historique des versions cite trois usages du réseau : le téléchargement des modèles depuis Hugging Face (un miroir peut être défini avec la variable HF_ENDPOINT), un téléchargement de secours du modèle de séparation vocale depuis le serveur de discoDSP, et des vérifications de mise à jour, qui se lancent aussi automatiquement.",
          "La [page juridique](https://www.discodsp.com/info/) de discoDSP couvre le site web, les cookies et les données clients ; elle ne mentionne ni WavePrompt ni l’usage du réseau par l’application."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cela résulte de la lecture des pages de l’éditeur, non d’une surveillance du trafic réseau."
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
            "Application": "[Remiqora](/fr/power-local-llm/remiqora-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT (code de l’application)",
            "Différence principale": "Ajoute des pistes séparées et un éditeur multipiste ; exige une carte NVIDIA RTX ou Apple Silicon"
          },
          {
            "Application": "[Mirli](/fr/power-local-llm/mirli-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT (code de l’application)",
            "Différence principale": "Parole, clonage de voix et effets sonores dans un seul studio"
          },
          {
            "Application": "[YoVoice](/fr/power-local-llm/yovoice-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Génère aussi de la parole et écrit des partitions ; avec CLI, API et serveur MCP"
          }
        ],
        "note": "Outils audio locaux voisins, pas des produits identiques. Aucun n’a été testé face à WavePrompt."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Dans quelles langues les voix peuvent-elles chanter ?",
            "a": "Anglais, chinois, japonais, coréen, espagnol, français, allemand, italien et portugais, selon la page de l’éditeur."
          },
          {
            "q": "Quelle peut être la durée d’un morceau ou d’une boucle ?",
            "a": "Les morceaux durent de 15 secondes à 4 minutes. Les boucles font de 1 à 16 mesures, de 60 à 180 BPM, dans toute tonalité majeure ou mineure."
          },
          {
            "q": "Puis-je utiliser mes propres fichiers LoRA ?",
            "a": "Oui, pour YuE2 : Import LoRA accepte un lien Hugging Face ou de téléchargement, ou un fichier .safetensors, le stocke en 16 bits et permet de le retirer. Les LoRA ne fonctionnent pas avec ACE Music."
          },
          {
            "q": "Où sont stockés les modèles ?",
            "a": "Sur Mac, par défaut dans ~/Music/WavePrompt/Models ; le menu Fichier permet de les déplacer vers un autre dossier ou un autre disque."
          },
          {
            "q": "Peut-il transformer une mélodie fredonnée en morceau ?",
            "a": "Oui : Import Memo convertit un enregistrement fredonné ou chanté, comme un mémo vocal, en une mélodie d’au plus 16 mesures et règle le tempo et la tonalité en conséquence. La mélodie peut ensuite être rendue en boucle, en phrase chantée ou en morceau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "WavePrompt est un moyen gratuit et récemment mis à jour de générer des boucles, des phrases chantées et des morceaux sur votre propre ordinateur, selon l’éditeur sans serveur, sans compte et sans envoi, à condition que votre machine remplisse ses exigences de mémoire et de carte graphique. Les licences comptent plus que le prix : les poids du modèle par défaut sont sous CC BY-NC 4.0 et les modèles optionnels diffèrent ; lisez-les avant de vendre un morceau. PromptQuorum n’a pas écouté le résultat : jugez la qualité sonore vous-même avec le téléchargement gratuit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page de WavePrompt](https://www.discodsp.com/waveprompt/) et [historique des versions](https://www.discodsp.com/changelog/waveprompt/), lus le 27 décembre 2026.",
          "[Page juridique et de confidentialité de discoDSP](https://www.discodsp.com/info/), lue le 27 décembre 2026.",
          "En-têtes des installateurs : liens de téléchargement pour [Mac](https://www.discodsp.com/download/?id=37) et [Windows](https://www.discodsp.com/download/?id=38), taille et date des fichiers lues le 27 décembre 2026.",
          "[Fiche du modèle YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B), lue le 27 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Remiqora](/fr/power-local-llm/remiqora-review) — studio de chansons local avec pistes séparées et éditeur multipiste.",
          "[Avis Mirli](/fr/power-local-llm/mirli-review) — studio local pour la parole, le clonage de voix, la musique et les effets sonores.",
          "[Avis YoVoice](/fr/power-local-llm/yovoice-review) — studio Apache-2.0 pour la parole, les chansons et les partitions.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "WavePrompt: gratis, pero exige 16 GB de RAM y 10 GB",
    "seoTitle": "WavePrompt: gratis, pero exige 16 GB de RAM y 10 GB",
    "intro": "WavePrompt es una app gratuita para Mac y Windows de discoDSP que genera en tu propio equipo bucles, frases cantadas y canciones a partir de un texto, con el modelo musical YuE2. La [página del fabricante](https://www.discodsp.com/waveprompt/) pide 16 GB de memoria y unos 10 GB de disco libre. La última versión es la 1.4, y el servidor de descargas del fabricante fecha los dos instaladores el 15 de diciembre de 2026. PromptQuorum leyó las páginas del fabricante y comprobó el tamaño y la fecha de los instaladores, pero no ha instalado, ejecutado ni escuchado WavePrompt.",
    "metaDescription": "Reseña de WavePrompt: generador de música con IA local y gratuito para Mac y Windows. 16 GB de RAM, 10 GB de modelos, GPU en Windows y licencias.",
    "twitterDescription": "WavePrompt crea bucles, frases cantadas y canciones en tu Mac o PC. Pide 16 GB de memoria y una descarga de unos 10 GB.",
    "audience": "Para productores y músicos que quieren un generador de música gratuito y sin conexión, y deben revisar antes los límites de hardware y licencia.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de WavePrompt",
    "targetKeywords": [
      "reseña waveprompt",
      "waveprompt",
      "waveprompt español",
      "discodsp waveprompt",
      "generador de música con ia local",
      "generador de música ia sin conexión",
      "waveprompt descargar"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**WavePrompt crea gratis bucles, frases cantadas y canciones a partir de un texto en tu propio equipo, pero exige 16 GB de memoria y unos 10 GB de disco para sus modelos.** **Las licencias de los modelos son mixtas: revísalas antes de vender una canción.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funcionará WavePrompt en mi equipo?",
        "answer": "En Mac, solo con Apple Silicon (M1 o posterior) y macOS 14 o posterior; los Mac con Intel no son compatibles. En Windows usa una tarjeta NVIDIA RTX serie 30 o posterior con 12 GB de memoria de vídeo, o una GPU Intel Arc; si no, recurre a la CPU, que el fabricante califica de mucho más lenta.",
        "bullets": [
          "App gratuita; sin cuenta, según el fabricante.",
          "Crea bucles, frases cantadas y canciones completas.",
          "Escribe archivos WAV, AAC y MIDI.",
          "Funciona sin conexión tras la primera descarga de modelos, según el fabricante."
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
        "label": "Antes de instalar WavePrompt",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es WavePrompt?",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describe el fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Licencias de los modelos",
        "anchor": "licences"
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
            "text": "WavePrompt es una app de escritorio gratuita que genera bucles, frases cantadas y canciones completas a partir de un texto, con modelos de IA que se ejecutan en tu Mac o PC con Windows."
          },
          {
            "type": "plain-terms",
            "text": "Escribes lo que quieres oír y tu equipo fabrica el audio por sí mismo, en lugar de pedirlo a una web."
          }
        ],
        "items": [
          "Mantenimiento: versión 1.4, con los dos instaladores fechados el 15 de diciembre de 2026 en el servidor del fabricante; no se aplica aviso de proyecto abandonado.",
          "Modelos: YuE2 por defecto, más ACE Music V1 Flash y RS-TW 2.0x0.75 como opción, que se descargan desde la propia app.",
          "Plataformas: macOS 14 o posterior en Apple Silicon y Windows 10 u 11; no se indica versión para Linux ni móvil.",
          "Licencias: pesos de YuE2 con CC BY-NC 4.0; la licencia de la app en sí no consta y no se encontró código fuente."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en la página del producto, el historial de versiones y la página legal del fabricante, las cabeceras de los instaladores y una ficha de modelo, leídos el 27 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni escuchado WavePrompt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar WavePrompt",
        "content": "**Comprueba tres cosas: tu memoria y tu tarjeta gráfica, la licencia del modelo que usarás y cuánto disco ocupan los modelos.**",
        "items": [
          "Lo que no se dice de entrada: la página destaca «gratis» y «local», pero pide 16 GB de memoria, unos 10 GB de disco y conexión a internet para la primera descarga de modelos (detalles en «Requisitos y límites»).",
          "Problemas conocidos: el modelo opcional ACE Music suele elegir otra tonalidad que la ajustada y en Windows no está probado en tarjetas NVIDIA, según el [historial de versiones](https://www.discodsp.com/changelog/waveprompt/) del fabricante.",
          "Motivos de cautela: los modelos de canciones tienen licencias distintas y la licencia de la app en sí no consta (ver «Licencias de los modelos»).",
          "En Windows, las tarjetas NVIDIA con menos de 11 GB de memoria de vídeo recurren a una GPU Intel Arc o a la CPU, según las notas de la versión 1.2.2; revisa, por tanto, la memoria de tu tarjeta.",
          "Alternativas: [Remiqora](/es/power-local-llm/remiqora-review) añade pistas separadas y un editor multipista y también funciona en Linux; [Mirli](/es/power-local-llm/mirli-review) añade voz y efectos de sonido."
        ],
        "note": "Consultado el 27 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "¿Qué es WavePrompt?",
        "content": [
          "**WavePrompt es una app de escritorio que genera audio a partir de una descripción escrita, con modelos de IA que se ejecutan en tu propio equipo.** Eliges un bucle, una frase cantada o una canción, describes el estilo y la app guarda cada resultado en una biblioteca junto con los ajustes que lo produjeron.",
          "La crea discoDSP LLC, cuya [página legal](https://www.discodsp.com/info/) da una dirección en Albuquerque, Nuevo México, EE. UU., y cuyo sitio también lista plugins de sintetizador como OB-Xd. El historial de versiones describe la versión 1.0 como disponible solo para Mac con Apple Silicon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Los dos instaladores se descargan directamente desde el sitio del fabricante.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS 14 o posterior (Apple Silicon)",
            "Detalles": "[Descargar para Mac](https://www.discodsp.com/download/?id=37): .dmg, unos 195 MB"
          },
          {
            "Elemento": "Windows 10 (2004) u 11, 64 bits",
            "Detalles": "[Descargar para Windows](https://www.discodsp.com/download/?id=38): instalador .exe, unos 138 MB; configura el entorno de GPU y descarga los modelos"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "Elemento": "Historial de versiones",
            "Detalles": "[Changelog de discoDSP](https://www.discodsp.com/changelog/waveprompt/), sin fechas"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "No se encontró"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[Página legal de discoDSP](https://www.discodsp.com/info/#privacy): cubre el sitio web y los datos de clientes; no menciona WavePrompt"
          }
        ],
        "note": "Versión 1.4. Los dos instaladores llevan fecha de archivo del 15 de diciembre de 2026 en el servidor del fabricante, leída el 27 de diciembre de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describe el fabricante",
        "content": "**Estas funciones proceden de la página y del historial de versiones del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Bucles** cortados en compases exactos a tu tempo, para que encajen en la cuadrícula de un DAW.",
          "**Frases cantadas** a partir de tu propia letra, con once tipos de voz y aislamiento vocal opcional.",
          "**Canciones** con voz o instrumentales; una opción Arranged planifica antes intro, estrofas, estribillos y final.",
          "**Piano roll** para dibujar o generar la melodía y los acordes que sigue el audio.",
          "**Archivo MIDI** con la partitura de cada resultado, además de exportar la biblioteca a WAV, AAC o a una carpeta con los tres.",
          "**Controles de estilo:** 34 géneros, 14 estados de ánimo y 11 conjuntos de instrumentos, un ajuste de intensidad del estilo y semillas fijas para repetir un resultado.",
          "**Estilos LoRA** e importación de tus propios LoRA de YuE2.",
          "**Biblioteca** que guarda cada render con su receta, con vista de forma de onda para seleccionar fragmentos."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": "**WavePrompt pide 16 GB de memoria en ambos sistemas y recomienda 32 GB para canciones completas.**",
        "items": [
          "Mac: Apple Silicon (M1 o posterior) y macOS 14 Sonoma o posterior. Los Mac con Intel no son compatibles.",
          "Windows: Windows 10 (versión 2004) u 11, 64 bits, con una NVIDIA GeForce RTX serie 30 o posterior con 12 GB de memoria de vídeo, o una GPU Intel Arc, incluidos los gráficos integrados Core Ultra. Sin una de ellas funciona con la CPU, que el fabricante califica de mucho más lenta.",
          "Disco: unos 10 GB para los modelos y el motor, más 1.5 a 3 GB para el entorno de GPU en Windows. Los modelos opcionales suman 7.3 GB (RS-TW) y 12 GB en Mac o 18 GB en Windows (ACE Music).",
          "Internet: necesario para la primera descarga de modelos y para cualquier descarga de extensiones.",
          "ACE Music en Windows necesita una tarjeta RTX serie 20 o posterior con 8 GB de memoria de vídeo, controlador 580 o posterior y 12 GB de RAM. El fabricante lo marca como experimental y sin probar en tarjetas NVIDIA; no funciona en Intel Arc ni con la CPU.",
          "El fabricante no da tiempos de render, solo que dependen del chip o de la tarjeta gráfica, y PromptQuorum no midió ninguno."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Licencias de los modelos",
        "content": "**La app es gratuita, pero los modelos que usa tienen licencias propias, y no son iguales.**",
        "items": [
          "**YuE2 (por defecto):** según la página del fabricante, los pesos tienen licencia CC BY-NC 4.0, en sus palabras «with individual creator permission». La [ficha pública del modelo YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B) también indica CC BY-NC 4.0; PromptQuorum no comprobó qué archivos de pesos descarga WavePrompt.",
          "**Vender canciones:** el fabricante dice que los usuarios individuales pueden vender y monetizar las canciones que generan sin regalías, y que citar YuE2 es opcional. La página no trata el uso por parte de empresas.",
          "**ACE Music V1 Flash (opcional):** tiene su propia licencia, la ACE Music v1 Flash Community License. La página dice que ACE Music no reclama derechos sobre la música hecha con su modelo y que ni el modelo ni su salida pueden usarse para entrenar otros modelos de IA.",
          "**RS-TW 2.0x0.75 (opcional):** de Ruach Studio, indicado como CC BY-NC-SA 4.0 en el historial de versiones.",
          "**La app en sí:** no se encontró ni texto de licencia ni código fuente de WavePrompt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto resume lo que dicen las páginas y no es asesoramiento jurídico. Lee los textos de licencia antes de usar los resultados con fines comerciales."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el fabricante, la generación se ejecuta en tu GPU sin servidor, sin cuenta y sin subida de archivos, y WavePrompt funciona sin conexión tras la primera descarga de modelos.** El historial de versiones menciona tres usos de la red: descargas de modelos desde Hugging Face (se puede fijar un espejo con la variable HF_ENDPOINT), una descarga de respaldo del modelo de separación vocal desde el servidor de discoDSP y comprobaciones de actualización, que también se ejecutan automáticamente.",
          "La [página legal](https://www.discodsp.com/info/) de discoDSP cubre el sitio web, las cookies y los datos de clientes; no menciona WavePrompt ni el uso de la red de la app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto sale de leer las páginas del fabricante, no de vigilar el tráfico de red."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "Aplicación": "[Remiqora](/es/power-local-llm/remiqora-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT (código de la app)",
            "Diferencia clave": "Añade pistas separadas y un editor multipista; requiere una tarjeta NVIDIA RTX o Apple Silicon"
          },
          {
            "Aplicación": "[Mirli](/es/power-local-llm/mirli-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT (código de la app)",
            "Diferencia clave": "Voz, clonación de voz y efectos de sonido en un solo estudio"
          },
          {
            "Aplicación": "[YoVoice](/es/power-local-llm/yovoice-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "También genera voz y escribe partituras; con CLI, API y servidor MCP"
          }
        ],
        "note": "Son herramientas de audio locales relacionadas, no productos idénticos. Ninguna se probó frente a WavePrompt."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿En qué idiomas pueden cantar las voces?",
            "a": "Inglés, chino, japonés, coreano, español, francés, alemán, italiano y portugués, según la página del fabricante."
          },
          {
            "q": "¿Cuánto pueden durar una canción o un bucle?",
            "a": "Las canciones van de 15 segundos a 4 minutos. Los bucles son de 1 a 16 compases, entre 60 y 180 BPM, en cualquier tonalidad mayor o menor."
          },
          {
            "q": "¿Puedo usar mis propios archivos LoRA?",
            "a": "Sí, para YuE2: Import LoRA acepta un enlace de Hugging Face o de descarga, o un archivo .safetensors, lo guarda en 16 bits y permite quitarlo de nuevo. Los LoRA no funcionan con ACE Music."
          },
          {
            "q": "¿Dónde se guardan los modelos?",
            "a": "En Mac, por defecto en ~/Music/WavePrompt/Models; el menú Archivo permite moverlos a otra carpeta o unidad."
          },
          {
            "q": "¿Puede convertir una melodía tarareada en una canción?",
            "a": "Sí: Import Memo convierte una grabación tarareada o cantada, como una nota de voz, en una melodía de hasta 16 compases y ajusta el tempo y la tonalidad. La melodía puede renderizarse después como bucle, frase cantada o canción."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "WavePrompt es una forma gratuita y recién actualizada de generar bucles, frases cantadas y canciones en tu propio equipo, según el fabricante sin servidor, sin cuenta y sin subida de archivos, siempre que tu equipo cumpla sus requisitos de memoria y gráficos. Las licencias importan más que el precio: los pesos del modelo por defecto son CC BY-NC 4.0 y los modelos opcionales difieren; léelas antes de vender una canción. PromptQuorum no ha escuchado el resultado, así que juzga tú mismo la calidad del audio con la descarga gratuita."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de WavePrompt](https://www.discodsp.com/waveprompt/) e [historial de versiones](https://www.discodsp.com/changelog/waveprompt/), consultados el 27 de diciembre de 2026.",
          "[Página legal y de privacidad de discoDSP](https://www.discodsp.com/info/), consultada el 27 de diciembre de 2026.",
          "Cabeceras de los instaladores: enlaces de descarga para [Mac](https://www.discodsp.com/download/?id=37) y [Windows](https://www.discodsp.com/download/?id=38), tamaño y fecha de archivo consultados el 27 de diciembre de 2026.",
          "[Ficha del modelo YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B), consultada el 27 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Remiqora](/es/power-local-llm/remiqora-review) — estudio de canciones local con pistas separadas y editor multipista.",
          "[Reseña de Mirli](/es/power-local-llm/mirli-review) — estudio local de voz, clonación de voz, música y efectos de sonido.",
          "[Reseña de YoVoice](/es/power-local-llm/yovoice-review) — estudio Apache-2.0 de voz, canciones y partituras.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "WavePrompt: grátis, mas exige 16 GB de RAM e 10 GB",
    "seoTitle": "WavePrompt: grátis, mas exige 16 GB de RAM e 10 GB",
    "intro": "O WavePrompt é um aplicativo gratuito para Mac e Windows, da discoDSP, que gera no seu próprio computador loops, frases cantadas e músicas a partir de um texto, com o modelo musical YuE2. A [página do fabricante](https://www.discodsp.com/waveprompt/) pede 16 GB de memória e cerca de 10 GB de disco livre. A versão mais recente é a 1.4, e o servidor de downloads do fabricante data os dois instaladores de 15 de dezembro de 2026. A PromptQuorum leu as páginas do fabricante e conferiu o tamanho e a data dos arquivos de instalação, mas não instalou, executou nem ouviu o WavePrompt.",
    "metaDescription": "Análise do WavePrompt: gerador de música com IA local e gratuito para Mac e Windows. 16 GB de RAM, 10 GB de modelos, GPU no Windows e licenças.",
    "twitterDescription": "O WavePrompt cria loops, frases cantadas e músicas no seu Mac ou PC. Pede 16 GB de memória e um download de cerca de 10 GB.",
    "audience": "Para produtores e músicos que querem um gerador de música gratuito e offline e precisam conferir antes os limites de hardware e de licença.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise WavePrompt",
    "targetKeywords": [
      "análise waveprompt",
      "waveprompt",
      "waveprompt português",
      "discodsp waveprompt",
      "gerador de música com ia local",
      "gerador de música ia offline",
      "baixar waveprompt"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O WavePrompt cria de graça loops, frases cantadas e músicas a partir de um texto no seu próprio computador, mas exige 16 GB de memória e cerca de 10 GB de disco para os modelos.** **As licenças dos modelos são mistas: confira-as antes de vender uma música.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O WavePrompt vai rodar no meu computador?",
        "answer": "No Mac, só com Apple Silicon (M1 ou mais recente) e macOS 14 ou superior; Macs com Intel não são compatíveis. No Windows, usa uma placa NVIDIA RTX série 30 ou mais recente com 12 GB de memória de vídeo, ou uma GPU Intel Arc; sem isso, recorre à CPU, que o fabricante chama de muito mais lenta.",
        "bullets": [
          "Aplicativo gratuito; sem conta, diz o fabricante.",
          "Cria loops, frases cantadas e músicas completas.",
          "Grava arquivos WAV, AAC e MIDI.",
          "Funciona offline depois do primeiro download dos modelos, diz o fabricante."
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
        "label": "Antes de instalar o WavePrompt",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o WavePrompt?",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelo fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Licenças dos modelos",
        "anchor": "licences"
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
            "text": "O WavePrompt é um aplicativo de desktop gratuito que gera loops, frases cantadas e músicas completas a partir de um texto, com modelos de IA executados no seu Mac ou PC com Windows."
          },
          {
            "type": "plain-terms",
            "text": "Você digita o que quer ouvir e o seu computador fabrica o áudio por conta própria, em vez de buscá-lo em um site."
          }
        ],
        "items": [
          "Manutenção: versão 1.4, com os dois instaladores datados de 15 de dezembro de 2026 no servidor do fabricante; nenhum aviso de projeto abandonado se aplica.",
          "Modelos: YuE2 por padrão, mais ACE Music V1 Flash e RS-TW 2.0x0.75 como opção, baixados de dentro do aplicativo.",
          "Plataformas: macOS 14 ou superior em Apple Silicon e Windows 10 ou 11; nenhuma versão para Linux ou celular é listada.",
          "Licenças: pesos do YuE2 em CC BY-NC 4.0; a licença do aplicativo em si não é informada e nenhum código-fonte foi encontrado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia na página do produto, no histórico de versões e na página legal do fabricante, nos cabeçalhos dos arquivos de instalação e em uma ficha de modelo, lidos em 27 de dezembro de 2026. A PromptQuorum não instalou, executou nem ouviu o WavePrompt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o WavePrompt",
        "content": "**Confira três coisas: sua memória e sua placa de vídeo, a licença do modelo que você vai usar e quanto disco os modelos ocupam.**",
        "items": [
          "O que não aparece de início: a página destaca “grátis” e “local”, mas pede 16 GB de memória, cerca de 10 GB de disco e conexão com a internet para o primeiro download dos modelos (detalhes em “Requisitos e limites”).",
          "Problemas conhecidos: o modelo opcional ACE Music costuma escolher outra tonalidade que a definida e, no Windows, não foi testado em placas NVIDIA, segundo o [histórico de versões](https://www.discodsp.com/changelog/waveprompt/) do fabricante.",
          "Motivos de cautela: os modelos de músicas têm licenças diferentes e a licença do aplicativo em si não é informada (veja “Licenças dos modelos”).",
          "No Windows, placas NVIDIA com menos de 11 GB de memória de vídeo recorrem a uma GPU Intel Arc ou à CPU, segundo as notas da versão 1.2.2; confira, portanto, a memória da sua placa.",
          "Alternativas: o [Remiqora](/pt/power-local-llm/remiqora-review) acrescenta faixas separadas e um editor multipista e também roda no Linux; o [Mirli](/pt/power-local-llm/mirli-review) acrescenta fala e efeitos sonoros."
        ],
        "note": "Lido em 27 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "O que é o WavePrompt?",
        "content": [
          "**O WavePrompt é um aplicativo de desktop que gera áudio a partir de uma descrição escrita, com modelos de IA executados no seu próprio computador.** Você escolhe um loop, uma frase cantada ou uma música, descreve o estilo, e o aplicativo guarda cada resultado em uma biblioteca junto com as configurações que o produziram.",
          "Ele é feito pela discoDSP LLC, cuja [página legal](https://www.discodsp.com/info/) informa um endereço em Albuquerque, Novo México, EUA, e cujo site também lista plugins de sintetizador como o OB-Xd. O histórico de versões descreve a versão 1.0 como disponível só para Macs com Apple Silicon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Os dois instaladores são baixados diretamente do site do fabricante.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS 14 ou superior (Apple Silicon)",
            "Detalhes": "[Baixar para Mac](https://www.discodsp.com/download/?id=37): .dmg, cerca de 195 MB"
          },
          {
            "Item": "Windows 10 (2004) ou 11, 64 bits",
            "Detalhes": "[Baixar para Windows](https://www.discodsp.com/download/?id=38): instalador .exe, cerca de 138 MB; configura o ambiente de GPU e baixa os modelos"
          },
          {
            "Item": "Site",
            "Detalhes": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "Item": "Histórico de versões",
            "Detalhes": "[Changelog da discoDSP](https://www.discodsp.com/changelog/waveprompt/), sem datas"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "Não encontrado"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[Página legal da discoDSP](https://www.discodsp.com/info/#privacy): cobre o site e os dados de clientes; o WavePrompt não é mencionado"
          }
        ],
        "note": "Versão 1.4. Os dois instaladores têm data de arquivo de 15 de dezembro de 2026 no servidor do fabricante, lida em 27 de dezembro de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo fabricante",
        "content": "**Estes recursos vêm da página e do histórico de versões do fabricante; nenhum foi testado aqui.**",
        "items": [
          "**Loops** cortados em compassos exatos no seu andamento, para encaixar na grade de uma DAW.",
          "**Frases cantadas** a partir da sua própria letra, com onze tipos de voz e isolamento vocal opcional.",
          "**Músicas** com voz ou instrumentais; a opção Arranged planeja antes intro, estrofes, refrões e final.",
          "**Piano roll** para desenhar ou gerar a melodia e os acordes que o áudio segue.",
          "**Arquivo MIDI** com a partitura de cada resultado, além de exportar a biblioteca em WAV, AAC ou em uma pasta com os três.",
          "**Controles de estilo:** 34 gêneros, 14 humores e 11 conjuntos de instrumentos, um ajuste de intensidade do estilo e sementes fixas para repetir um resultado.",
          "**Estilos LoRA** e importação dos seus próprios LoRAs do YuE2.",
          "**Biblioteca** que guarda cada render com a sua receita, com visão de forma de onda para selecionar trechos."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": "**O WavePrompt pede 16 GB de memória nos dois sistemas e recomenda 32 GB para músicas inteiras.**",
        "items": [
          "Mac: Apple Silicon (M1 ou mais recente) e macOS 14 Sonoma ou superior. Macs com Intel não são compatíveis.",
          "Windows: Windows 10 (versão 2004) ou 11, 64 bits, com uma NVIDIA GeForce RTX série 30 ou mais recente com 12 GB de memória de vídeo, ou uma GPU Intel Arc, inclusive os gráficos integrados Core Ultra. Sem uma delas, roda na CPU, que o fabricante chama de muito mais lenta.",
          "Disco: cerca de 10 GB para os modelos e o motor, mais 1.5 a 3 GB para o ambiente de GPU no Windows. Os modelos opcionais somam 7.3 GB (RS-TW) e 12 GB no Mac ou 18 GB no Windows (ACE Music).",
          "Internet: necessária para o primeiro download dos modelos e para qualquer download de extensões.",
          "O ACE Music no Windows precisa de uma placa RTX série 20 ou mais recente com 8 GB de memória de vídeo, driver 580 ou superior e 12 GB de RAM. O fabricante o marca como experimental e não testado em placas NVIDIA; ele não roda em Intel Arc nem na CPU.",
          "O fabricante não informa tempos de renderização, só que dependem do chip ou da placa de vídeo, e a PromptQuorum não mediu nenhum."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Licenças dos modelos",
        "content": "**O aplicativo é gratuito, mas os modelos por trás dele têm licenças próprias, e elas não são iguais.**",
        "items": [
          "**YuE2 (padrão):** segundo a página do fabricante, os pesos têm licença CC BY-NC 4.0, nas palavras dele “with individual creator permission”. A [ficha pública do modelo YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B) também indica CC BY-NC 4.0; a PromptQuorum não verificou quais arquivos de pesos o WavePrompt baixa.",
          "**Vender músicas:** o fabricante diz que usuários individuais podem vender e monetizar as músicas que geram, sem royalties, e que citar o YuE2 é opcional. A página não trata do uso por empresas.",
          "**ACE Music V1 Flash (opcional):** tem licença própria, a ACE Music v1 Flash Community License. A página diz que o ACE Music não reivindica direitos sobre a música feita com seu modelo e que nem o modelo nem a sua saída podem ser usados para treinar outros modelos de IA.",
          "**RS-TW 2.0x0.75 (opcional):** da Ruach Studio, indicado como CC BY-NC-SA 4.0 no histórico de versões.",
          "**O aplicativo em si:** não foram encontrados texto de licença nem código-fonte do WavePrompt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isto resume o que as páginas dizem e não é aconselhamento jurídico. Leia os textos de licença antes de usar os resultados comercialmente."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o fabricante, a geração roda na sua GPU, sem servidor, sem conta e sem envio de arquivos, e o WavePrompt funciona offline depois do primeiro download dos modelos.** O histórico de versões cita três usos da rede: download de modelos do Hugging Face (um espelho pode ser definido com a variável HF_ENDPOINT), um download de reserva do modelo de separação vocal a partir do servidor da discoDSP e verificações de atualização, que também rodam automaticamente.",
          "A [página legal](https://www.discodsp.com/info/) da discoDSP cobre o site, os cookies e os dados de clientes; ela não menciona o WavePrompt nem o uso da rede pelo aplicativo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura das páginas do fabricante, não de monitoramento do tráfego de rede."
          }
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
            "App": "[Remiqora](/pt/power-local-llm/remiqora-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT (código do app)",
            "Principal diferença": "Acrescenta faixas separadas e um editor multipista; exige uma placa NVIDIA RTX ou Apple Silicon"
          },
          {
            "App": "[Mirli](/pt/power-local-llm/mirli-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT (código do app)",
            "Principal diferença": "Fala, clonagem de voz e efeitos sonoros em um só estúdio"
          },
          {
            "App": "[YoVoice](/pt/power-local-llm/yovoice-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Também gera fala e escreve partituras; com CLI, API e servidor MCP"
          }
        ],
        "note": "Ferramentas de áudio locais relacionadas, não produtos idênticos. Nenhuma foi testada frente ao WavePrompt."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Em quais idiomas as vozes podem cantar?",
            "a": "Inglês, chinês, japonês, coreano, espanhol, francês, alemão, italiano e português, segundo a página do fabricante."
          },
          {
            "q": "Quanto podem durar uma música ou um loop?",
            "a": "As músicas vão de 15 segundos a 4 minutos. Os loops têm de 1 a 16 compassos, entre 60 e 180 BPM, em qualquer tonalidade maior ou menor."
          },
          {
            "q": "Posso usar meus próprios arquivos LoRA?",
            "a": "Sim, para o YuE2: Import LoRA aceita um link do Hugging Face ou de download, ou um arquivo .safetensors, guarda-o em 16 bits e permite removê-lo depois. LoRAs não funcionam com o ACE Music."
          },
          {
            "q": "Onde os modelos ficam guardados?",
            "a": "No Mac, por padrão em ~/Music/WavePrompt/Models; o menu Arquivo permite movê-los para outra pasta ou outro disco."
          },
          {
            "q": "Ele transforma uma melodia cantarolada em música?",
            "a": "Sim: Import Memo converte uma gravação cantarolada ou cantada, como um memorando de voz, em uma melodia de até 16 compassos e ajusta o andamento e a tonalidade. A melodia pode então ser renderizada como loop, frase cantada ou música."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O WavePrompt é um jeito gratuito e atualizado há pouco de gerar loops, frases cantadas e músicas no seu próprio computador, segundo o fabricante sem servidor, sem conta e sem envio de arquivos, desde que o seu computador atenda aos requisitos de memória e de placa de vídeo. As licenças importam mais que o preço: os pesos do modelo padrão são CC BY-NC 4.0 e os modelos opcionais diferem; leia-as antes de vender uma música. A PromptQuorum não ouviu o resultado, então avalie você mesmo a qualidade do áudio com o download gratuito."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do WavePrompt](https://www.discodsp.com/waveprompt/) e [histórico de versões](https://www.discodsp.com/changelog/waveprompt/), lidos em 27 de dezembro de 2026.",
          "[Página legal e de privacidade da discoDSP](https://www.discodsp.com/info/), lida em 27 de dezembro de 2026.",
          "Cabeçalhos dos instaladores: links de download para [Mac](https://www.discodsp.com/download/?id=37) e [Windows](https://www.discodsp.com/download/?id=38), tamanho e data dos arquivos lidos em 27 de dezembro de 2026.",
          "[Ficha do modelo YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B), lida em 27 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Remiqora](/pt/power-local-llm/remiqora-review) — estúdio de músicas local com faixas separadas e editor multipista.",
          "[Análise do Mirli](/pt/power-local-llm/mirli-review) — estúdio local de fala, clonagem de voz, música e efeitos sonoros.",
          "[Análise do YoVoice](/pt/power-local-llm/yovoice-review) — estúdio Apache-2.0 de fala, músicas e partituras.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "WavePromptレビュー：16GBメモリと空き10GB必要",
    "seoTitle": "WavePromptレビュー：16GBメモリと空き10GB必要",
    "intro": "WavePromptは、discoDSPが提供するMacとWindows向けの無料アプリです。テキストの指示から、ループ、歌唱フレーズ、楽曲を自分のコンピューター上で生成します。音楽モデルにはYuE2を使います。[メーカーのページ](https://www.discodsp.com/waveprompt/)は、メモリ16GBと空きディスク約10GBを求めています。最新版は1.4で、メーカーのダウンロードサーバー上の2つのインストーラーは2026年12月15日付です。PromptQuorumはメーカーのページを読み、インストーラーのサイズと日付を確認しましたが、WavePromptのインストール、実行、試聴はしていません。",
    "metaDescription": "WavePromptのレビュー。MacとWindowsで動く無料のローカルAI音楽生成アプリです。必要なメモリ16GB、モデル約10GB、WindowsのGPU条件、モデルのライセンスを整理します。",
    "twitterDescription": "WavePromptは、MacやPCの上でループ、歌唱フレーズ、楽曲を作ります。メモリ16GBと約10GBのダウンロードが必要です。",
    "audience": "無料のオフライン音楽生成アプリを探し、先にハードウェアとライセンスの制限を確認したい制作者・音楽家向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WavePrompt レビュー",
    "targetKeywords": [
      "waveprompt",
      "waveprompt レビュー",
      "waveprompt 使い方",
      "discodsp waveprompt",
      "ローカル ai 音楽生成",
      "ai 作曲 オフライン",
      "waveprompt ダウンロード"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**WavePromptは、テキストからループ、歌唱フレーズ、楽曲を自分のコンピューター上で無料で作れますが、メモリ16GBと、モデル用に約10GBのディスクが必要です。** **モデルのライセンスは一様ではないため、楽曲を販売する前に確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "自分のコンピューターで動きますか。",
        "answer": "Macでは、Apple Silicon（M1以降）とmacOS 14以降が必要で、Intel Macには対応していません。Windowsでは、ビデオメモリ12GBのNVIDIA RTX 30シリーズ以降のカード、またはIntel Arc GPUを使います。どちらもない場合はCPUで動作しますが、メーカーは大幅に遅いとしています。",
        "bullets": [
          "無料アプリで、メーカーによればアカウントは不要です。",
          "ループ、歌唱フレーズ、フル楽曲を作成します。",
          "WAV、AAC、MIDIファイルを書き出します。",
          "メーカーによれば、最初のモデルのダウンロード後はオフラインで動作します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "要点の回答",
        "anchor": "quick-answer"
      },
      {
        "label": "WavePromptを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "WavePromptとは",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "メーカーが説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "動作条件と制限",
        "anchor": "requirements"
      },
      {
        "label": "モデルのライセンス",
        "anchor": "licences"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替",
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
            "text": "WavePromptは、テキストからループ、歌唱フレーズ、フル楽曲を生成する無料のデスクトップアプリで、AIモデルはMacまたはWindows PC上で動きます。"
          },
          {
            "type": "plain-terms",
            "text": "聞きたい音を文章で書くと、Webサイトに頼らず、自分のコンピューターが音声を作ります。"
          }
        ],
        "items": [
          "保守状況：バージョン1.4で、メーカーのサーバー上の2つのインストーラーは2026年12月15日付のため、放置プロジェクトの警告は付きません。",
          "モデル：標準はYuE2で、任意でACE Music V1 FlashとRS-TW 2.0x0.75も使え、アプリ内からダウンロードします。",
          "対応環境：Apple Silicon搭載のmacOS 14以降と、Windows 10または11。Linuxやモバイルのバージョンはメーカーのページに記載がありません。",
          "ライセンス：YuE2の重みはCC BY-NC 4.0です。アプリ本体のライセンスは明記されておらず、ソースコードも見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は、メーカーの製品ページ、バージョン履歴、法務ページ、インストーラーファイルのヘッダー、モデルカードに基づき、2026年12月27日に確認しました。PromptQuorumはWavePromptのインストール、実行、試聴をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "WavePromptを入れる前に",
        "content": "**確認すべきは3点です。メモリとグラフィックスカード、使うモデルのライセンス、モデルが占めるディスク容量です。**",
        "items": [
          "冒頭で言及されていないこと：ページは「無料」と「ローカル」を前面に出していますが、実際にはメモリ16GB、ディスク約10GB、最初のモデルダウンロード用のインターネット接続が必要です（詳しくは「動作条件と制限」）。",
          "既知の問題：任意のACE Musicモデルは、設定したキーと異なるキーを選ぶことが多く、WindowsのNVIDIAカードでは未検証だと、メーカーの[バージョン履歴](https://www.discodsp.com/changelog/waveprompt/)にあります。",
          "注意すべき理由：楽曲モデルごとにライセンスが異なり、アプリ本体のライセンスは明記されていません（「モデルのライセンス」を参照）。",
          "Windowsでは、ビデオメモリが11GB未満のNVIDIAカードは、バージョン1.2.2の注記によると、Intel Arc GPUまたはCPUに切り替わります。お使いのカードのメモリを確認してください。",
          "代替：[Remiqora](/ja/power-local-llm/remiqora-review)はステム分離とマルチトラックエディターが加わり、Linuxでも動きます。[Mirli](/ja/power-local-llm/mirli-review)は音声と効果音も扱えます。"
        ],
        "note": "2026年12月27日に確認。"
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "WavePromptとは",
        "content": [
          "**WavePromptは、文章による説明から音声を生成するデスクトップアプリで、AIモデルは自分のコンピューター上で動きます。** ループ、歌唱フレーズ、楽曲のいずれかを選んでスタイルを書くと、各結果が作成時の設定とともにライブラリに保存されます。",
          "開発元はdiscoDSP LLCで、[法務ページ](https://www.discodsp.com/info/)には米国ニューメキシコ州アルバカーキの住所が載っています。同社のサイトにはOB-Xdなどのシンセサイザープラグインも並んでいます。バージョン履歴では、リリース1.0はApple Silicon搭載のMacのみ対応とされています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**2つのインストーラーは、メーカーのサイトから直接ダウンロードできます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS 14以降（Apple Silicon）",
            "内容": "[Mac版をダウンロード](https://www.discodsp.com/download/?id=37)：.dmg、約195 MB"
          },
          {
            "項目": "Windows 10（2004）または11、64ビット",
            "内容": "[Windows版をダウンロード](https://www.discodsp.com/download/?id=38)：.exeインストーラー、約138 MB。GPUランタイムを設定し、モデルをダウンロードします"
          },
          {
            "項目": "公式サイト",
            "内容": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "項目": "バージョン履歴",
            "内容": "[discoDSPの変更履歴](https://www.discodsp.com/changelog/waveprompt/)（日付なし）"
          },
          {
            "項目": "ソースコード",
            "内容": "見つかりませんでした"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[discoDSPの法務ページ](https://www.discodsp.com/info/#privacy)：Webサイトと顧客データが対象で、WavePromptへの言及はありません"
          }
        ],
        "note": "バージョン1.4。2つのインストーラーは、メーカーのサーバー上でファイル日付が2026年12月15日で、2026年12月27日に確認しました。"
      },
      "features": {
        "id": "key-features",
        "title": "メーカーが説明する機能",
        "content": "**以下の機能はメーカーのページとバージョン履歴の記述で、ここでは試していません。**",
        "items": [
          "**ループ**：指定のテンポで小節ぴったりに切り出すため、DAWのグリッドにそのまま置けます。",
          "**歌唱フレーズ**：自分の歌詞から作り、11種類の声質と任意のボーカル分離を備えます。",
          "**楽曲**：歌入りでもインストでも作れ、Arrangedオプションでは先にイントロ、Aメロ、サビ、アウトロを計画します。",
          "**ピアノロール**：音声が従うメロディーとコードを描くか、自動生成できます。",
          "**MIDI**：各結果の楽譜をMIDIファイルで出力し、ライブラリからはWAV、AAC、または3種をまとめたフォルダーに書き出せます。",
          "**スタイル設定**：34ジャンル、14ムード、11の楽器セットに加え、スタイルの強さと、結果を再現する固定シードがあります。",
          "**LoRA**：スタイル用LoRAと、自作のYuE2 LoRAの読み込みに対応します。",
          "**ライブラリ**：各レンダリングをレシピとともに保存し、波形表示で部分を選べます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作条件と制限",
        "content": "**WavePromptは、両OSでメモリ16GBを求め、フル楽曲では32GBを推奨しています。**",
        "items": [
          "Mac：Apple Silicon（M1以降）とmacOS 14 Sonoma以降。Intel Macには対応していません。",
          "Windows：Windows 10（バージョン2004）または11の64ビットで、ビデオメモリ12GBのNVIDIA GeForce RTX 30シリーズ以降、またはCore Ultra内蔵グラフィックスを含むIntel Arc GPUが必要です。どちらもない場合はCPUで動作しますが、メーカーは大幅に遅いとしています。",
          "ディスク：モデルとエンジン用に約10GB。Windowsではこれに加えてGPUランタイム用に1.5〜3GBが必要です。任意のモデルは、RS-TWが7.3GB、ACE MusicがMacで12GB、Windowsで18GB追加になります。",
          "インターネット：最初のモデルのダウンロードと、拡張機能のダウンロードに必要です。",
          "WindowsでのACE Musicには、ビデオメモリ8GBのRTX 20シリーズ以降、ドライバー580以降、RAM 12GBが必要です。メーカーは実験的でNVIDIAカードでは未検証としており、Intel ArcやCPUでは動作しません。",
          "メーカーはレンダリング時間を示しておらず、チップやグラフィックスカードによるとだけ述べています。PromptQuorumも計測していません。"
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "モデルのライセンス",
        "content": "**アプリは無料ですが、その裏で動くモデルにはそれぞれ別のライセンスがあり、内容は同じではありません。**",
        "items": [
          "**YuE2（標準）**：メーカーのページによると、重みはCC BY-NC 4.0で、原文では「with individual creator permission」とあります。公開されている[YuE2-3Bのモデルカード](https://huggingface.co/m-a-p/YuE2-3B)もCC BY-NC 4.0としています。WavePromptがどの重みファイルをダウンロードするかは、PromptQuorumは確認していません。",
          "**楽曲の販売**：メーカーは、個人ユーザーが生成した楽曲を、ロイヤリティなしで販売・収益化でき、YuE2のクレジット表記は任意だと述べています。企業での利用については、ページに記載がありません。",
          "**ACE Music V1 Flash（任意）**：独自のライセンス（ACE Music v1 Flash Community License）です。ページによれば、ACE Musicは自社モデルで作った音楽に権利を主張せず、モデルも出力も他のAIモデルの学習には使えません。",
          "**RS-TW 2.0x0.75（任意）**：Ruach Studio製で、バージョン履歴ではCC BY-NC-SA 4.0とされています。",
          "**アプリ本体**：WavePromptのライセンス文もソースコードも見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはページの記述の要約であり、法的助言ではありません。出力を商用利用する前に、ライセンス本文をお読みください。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**メーカーによれば、生成はお使いのGPU上で行われ、サーバーもアカウントもアップロードもなく、最初のモデルのダウンロード後はオフラインで動作します。** バージョン履歴には、ネットワークの使い方が3つ挙がっています。Hugging Faceからのモデルのダウンロード（ミラーはHF_ENDPOINT変数で指定可能）、ボーカル分離モデルをdiscoDSPのサーバーから取得する予備のダウンロード、そして自動でも行われる更新確認です。",
          "discoDSPの[法務ページ](https://www.discodsp.com/info/)はWebサイト、Cookie、顧客データを扱っており、WavePromptやアプリの通信には触れていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはメーカーのページを読んだ結果であり、通信の監視によるものではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Remiqora](/ja/power-local-llm/remiqora-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT（アプリのコード）",
            "主な違い": "ステム分離とマルチトラックエディターを追加。NVIDIA RTXカードまたはApple Siliconが必要"
          },
          {
            "アプリ": "[Mirli](/ja/power-local-llm/mirli-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / MIT（アプリのコード）",
            "主な違い": "音声、声のクローン、効果音を1つのスタジオで扱う"
          },
          {
            "アプリ": "[YoVoice](/ja/power-local-llm/yovoice-review)",
            "対応OS": "macOS, Windows, Linux",
            "価格／ライセンス": "無料 / Apache-2.0",
            "主な違い": "音声生成とスコア作成も可能。CLI、API、MCPサーバー付き"
          }
        ],
        "note": "関連するローカル音声ツールであり、同一製品ではありません。WavePromptとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ボーカルはどの言語で歌えますか。",
            "a": "日本語、英語、中国語、韓国語、スペイン語、フランス語、ドイツ語、イタリア語、ポルトガル語で、メーカーのページに記載があります。"
          },
          {
            "q": "楽曲やループはどのくらいの長さにできますか。",
            "a": "楽曲は15秒から4分までです。ループは1〜16小節、60〜180 BPMで、長調・短調のどのキーでも作れます。"
          },
          {
            "q": "自分のLoRAファイルは使えますか。",
            "a": "YuE2では使えます。Import LoRAはHugging Faceまたはダウンロードのリンク、あるいは.safetensorsファイルを受け付け、16ビットで保存し、あとから削除もできます。ACE MusicではLoRAは動作しません。"
          },
          {
            "q": "モデルはどこに保存されますか。",
            "a": "Macでは標準で~/Music/WavePrompt/Modelsです。Fileメニューから別のフォルダーやドライブへ移せます。"
          },
          {
            "q": "ハミングしたメロディーから楽曲を作れますか。",
            "a": "作れます。Import Memoは、ボイスメモのようなハミングや歌の録音を最大16小節のメロディーに変換し、テンポとキーを合わせます。そのメロディーをループ、歌唱フレーズ、楽曲としてレンダリングできます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "WavePromptは、メモリとグラフィックスの要件を満たすコンピューターであれば、自分のコンピューター上でループ、歌唱フレーズ、楽曲を作れる、無料で最近更新されたアプリで、メーカーによれば生成にサーバー、アカウント、アップロードは不要です。価格より重要なのはライセンスです。標準モデルの重みはCC BY-NC 4.0で、任意のモデルは条件が異なるため、楽曲を販売する前に確認してください。PromptQuorumは出力を聴いていないため、音質は無料版をダウンロードしてご自身で判断してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[WavePromptのページ](https://www.discodsp.com/waveprompt/)と[バージョン履歴](https://www.discodsp.com/changelog/waveprompt/)、2026年12月27日確認。",
          "[discoDSPの法務・プライバシーのページ](https://www.discodsp.com/info/)、2026年12月27日確認。",
          "インストーラーのヘッダー：[Mac版](https://www.discodsp.com/download/?id=37)と[Windows版](https://www.discodsp.com/download/?id=38)のダウンロードリンク。ファイルサイズと日付を2026年12月27日に確認。",
          "[YuE2-3Bのモデルカード](https://huggingface.co/m-a-p/YuE2-3B)、2026年12月27日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Remiqoraレビュー](/ja/power-local-llm/remiqora-review) — ステム分離とマルチトラックエディターを備えたローカル楽曲スタジオ。",
          "[Mirliレビュー](/ja/power-local-llm/mirli-review) — 音声、声のクローン、音楽、効果音のローカルスタジオ。",
          "[YoVoiceレビュー](/ja/power-local-llm/yovoice-review) — 音声、楽曲、スコアのためのApache-2.0スタジオ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "WavePrompt评测：免费，需16GB内存和10GB硬盘",
    "seoTitle": "WavePrompt评测：免费，需16GB内存和10GB硬盘",
    "intro": "WavePrompt 是 discoDSP 推出的免费 Mac 和 Windows 应用，可根据文字提示在你自己的电脑上生成循环片段、人声乐句和完整歌曲，使用 YuE2 音乐模型。[厂商页面](https://www.discodsp.com/waveprompt/)要求 16 GB 内存和约 10 GB 空闲磁盘空间。最新版本是 1.4，厂商下载服务器上的两个安装包均标注为 2026 年 12 月 15 日。PromptQuorum 阅读了厂商页面并核对了安装包的大小和日期，但没有安装、运行或试听 WavePrompt。",
    "metaDescription": "WavePrompt 评测：适用于 Mac 和 Windows 的免费本地 AI 音乐生成应用。16 GB 内存、约 10 GB 模型、Windows 显卡要求和所用模型的许可证。",
    "twitterDescription": "WavePrompt 可在你的 Mac 或电脑上生成循环片段、人声乐句和歌曲，需要 16 GB 内存和约 10 GB 下载。",
    "audience": "适合想用免费离线音乐生成工具、并想先确认硬件和许可限制的制作人和音乐人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WavePrompt 评测",
    "targetKeywords": [
      "waveprompt",
      "waveprompt 评测",
      "waveprompt 教程",
      "discodsp waveprompt",
      "本地 ai 音乐生成",
      "ai 作曲 离线",
      "waveprompt 下载"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**WavePrompt 可在你自己的电脑上免费把文字变成循环片段、人声乐句和歌曲，但需要 16 GB 内存和约 10 GB 磁盘来存放模型。** **各模型的许可证并不一致，出售歌曲前请先核对。**",
    "quickAnswerTop": {
      "zh": {
        "question": "WavePrompt 能在我的电脑上运行吗？",
        "answer": "Mac 上只支持 Apple Silicon（M1 及以上）和 macOS 14 及以上，不支持 Intel Mac。Windows 上使用显存 12 GB 的 NVIDIA RTX 30 系列及以上显卡，或 Intel Arc GPU；否则退回 CPU，厂商称其慢得多。",
        "bullets": [
          "免费应用；厂商称无需账号。",
          "可生成循环片段、人声乐句和完整歌曲。",
          "输出 WAV、AAC 和 MIDI 文件。",
          "据厂商称，首次下载模型后可离线使用。"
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
        "label": "安装 WavePrompt 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 WavePrompt？",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "厂商描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "模型许可证",
        "anchor": "licences"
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
            "text": "WavePrompt 是一款免费桌面应用，可根据文字提示生成循环片段、人声乐句和完整歌曲，AI 模型在你的 Mac 或 Windows 电脑上运行。"
          },
          {
            "type": "plain-terms",
            "text": "你输入想听的内容，由你自己的电脑生成音频，而不是从网站获取。"
          }
        ],
        "items": [
          "维护：版本 1.4，厂商服务器上两个安装包均标注 2026 年 12 月 15 日，因此不适用“项目停更”警告。",
          "模型：默认 YuE2，可选 ACE Music V1 Flash 和 RS-TW 2.0x0.75，在应用内下载。",
          "平台：Apple Silicon 上的 macOS 14 及以上，以及 Windows 10 或 11；厂商页面未列出 Linux 或移动版本。",
          "许可证：YuE2 权重为 CC BY-NC 4.0；应用本身的许可证未说明，也未找到源代码。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据厂商的产品页面、版本历史和法律页面、安装包文件头以及一份模型卡，查阅于 2026 年 12 月 27 日。PromptQuorum 未安装、运行或试听 WavePrompt。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 WavePrompt 之前",
        "content": "**先确认三件事：你的内存和显卡、你要用的模型的许可证，以及模型占用的磁盘空间。**",
        "items": [
          "页面开头没说的：页面主打“免费”和“本地”，但实际要求 16 GB 内存、约 10 GB 磁盘，首次下载模型还需联网（详见“运行要求与限制”）。",
          "已知问题：可选的 ACE Music 模型常选用与你设定不同的调，在 Windows 上也未在 NVIDIA 显卡上测试过，见厂商的[版本历史](https://www.discodsp.com/changelog/waveprompt/)。",
          "需要谨慎的原因：各歌曲模型的许可证不同，应用本身的许可证也未说明（见“模型许可证”）。",
          "在 Windows 上，显存不足 11 GB 的 NVIDIA 显卡会改用 Intel Arc GPU 或 CPU，见 1.2.2 版本说明，因此请先确认你的显卡显存。",
          "替代方案：[Remiqora](/zh/power-local-llm/remiqora-review) 增加分轨和多轨编辑器，也支持 Linux；[Mirli](/zh/power-local-llm/mirli-review) 另有语音和音效功能。"
        ],
        "note": "查阅于 2026 年 12 月 27 日。"
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "什么是 WavePrompt？",
        "content": [
          "**WavePrompt 是一款桌面应用，根据文字描述生成音频，AI 模型在你自己的电脑上运行。** 你选择循环片段、人声乐句或歌曲，描述风格，应用会把每个结果连同生成时的设置一起保存在资料库中。",
          "开发方是 discoDSP LLC，其[法律页面](https://www.discodsp.com/info/)给出的地址在美国新墨西哥州阿尔伯克基，网站上还列有 OB-Xd 等合成器插件。版本历史把 1.0 版描述为仅支持 Apple Silicon 的 Mac。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**两个安装包都可直接从厂商网站下载。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "macOS 14 及以上（Apple Silicon）",
            "说明": "[下载 Mac 版](https://www.discodsp.com/download/?id=37)：.dmg，约 195 MB"
          },
          {
            "项目": "Windows 10（2004）或 11，64 位",
            "说明": "[下载 Windows 版](https://www.discodsp.com/download/?id=38)：.exe 安装程序，约 138 MB；会配置 GPU 运行库并下载模型"
          },
          {
            "项目": "官网",
            "说明": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "项目": "版本历史",
            "说明": "[discoDSP 更新日志](https://www.discodsp.com/changelog/waveprompt/)，未标注日期"
          },
          {
            "项目": "源代码",
            "说明": "未找到"
          },
          {
            "项目": "隐私政策",
            "说明": "[discoDSP 法律页面](https://www.discodsp.com/info/#privacy)：涵盖网站和客户数据，未提及 WavePrompt"
          }
        ],
        "note": "版本 1.4。两个安装包在厂商服务器上的文件日期均为 2026 年 12 月 15 日，查阅于 2026 年 12 月 27 日。"
      },
      "features": {
        "id": "key-features",
        "title": "厂商描述的功能",
        "content": "**以下功能来自厂商的页面和版本历史，此处均未测试。**",
        "items": [
          "**循环片段**：按你的速度切成精确的小节，可直接放进 DAW 的网格。",
          "**人声乐句**：根据你自己的歌词生成，有 11 种声线，并可选人声分离。",
          "**歌曲**：可带人声或纯器乐；Arranged 选项会先规划前奏、主歌、副歌和尾奏。",
          "**钢琴卷帘**：绘制或自动生成音频所遵循的旋律与和弦。",
          "**MIDI**：每个结果都附带乐谱的 MIDI 文件，资料库还可导出为 WAV、AAC，或包含三者的文件夹。",
          "**风格控制**：34 种曲风、14 种情绪和 11 组乐器，另有风格强度设置和可复现结果的固定种子。",
          "**LoRA**：风格 LoRA，以及导入你自己的 YuE2 LoRA。",
          "**资料库**：保存每次渲染及其配方，并提供波形视图用于选取片段。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": "**WavePrompt 在两个系统上都需要 16 GB 内存，完整歌曲建议 32 GB。**",
        "items": [
          "Mac：Apple Silicon（M1 及以上）和 macOS 14 Sonoma 及以上。不支持 Intel Mac。",
          "Windows：Windows 10（版本 2004）或 11，64 位，配备显存 12 GB 的 NVIDIA GeForce RTX 30 系列及以上显卡，或 Intel Arc GPU（含 Core Ultra 集成显卡）。没有这些时在 CPU 上运行，厂商称其慢得多。",
          "磁盘：模型和引擎约 10 GB，Windows 上另需 1.5 至 3 GB 的 GPU 运行库。可选模型另占 7.3 GB（RS-TW），ACE Music 在 Mac 上 12 GB、Windows 上 18 GB。",
          "联网：首次下载模型和下载扩展时需要。",
          "Windows 上的 ACE Music 需要 RTX 20 系列及以上、显存 8 GB 的显卡，驱动 580 及以上，以及 12 GB 内存。厂商将其标为实验性，且尚未在 NVIDIA 显卡上测试；它不能在 Intel Arc 或 CPU 上运行。",
          "厂商没有给出渲染时间，只说取决于芯片或显卡；PromptQuorum 也没有测量。"
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "模型许可证",
        "content": "**应用免费，但背后的模型各有自己的许可证，并不相同。**",
        "items": [
          "**YuE2（默认）**：厂商页面称权重采用 CC BY-NC 4.0，原话为“with individual creator permission”。公开的 [YuE2-3B 模型卡](https://huggingface.co/m-a-p/YuE2-3B)同样标注 CC BY-NC 4.0；PromptQuorum 未核实 WavePrompt 具体下载哪些权重文件。",
          "**出售歌曲**：厂商称个人用户可以出售并变现自己生成的歌曲，无需支付版税，署名 YuE2 为可选。页面没有说明企业使用的情况。",
          "**ACE Music V1 Flash（可选）**：有自己的许可证，即 ACE Music v1 Flash Community License。页面称 ACE Music 不对用其模型制作的音乐主张权利，且模型及其输出都不得用于训练其他 AI 模型。",
          "**RS-TW 2.0x0.75（可选）**：由 Ruach Studio 提供，版本历史中标注为 CC BY-NC-SA 4.0。",
          "**应用本身**：未找到 WavePrompt 的许可证文本或源代码。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是对页面内容的概述，不构成法律意见。商用其输出前，请阅读许可证原文。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据厂商称，生成在你的 GPU 上运行，没有服务器、无需账号、不上传，首次下载模型后可离线使用。** 版本历史提到三类网络使用：从 Hugging Face 下载模型（可用 HF_ENDPOINT 变量指定镜像）、从 discoDSP 服务器备用下载人声分离模型，以及更新检查（也会自动进行）。",
          "discoDSP 的[法律页面](https://www.discodsp.com/info/)涵盖网站、Cookie 和客户数据，没有提到 WavePrompt 或应用的联网行为。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上来自阅读厂商页面，并非网络流量监测。"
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
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Remiqora](/zh/power-local-llm/remiqora-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT（应用代码）",
            "主要区别": "增加分轨和多轨编辑器；需要 NVIDIA RTX 显卡或 Apple Silicon"
          },
          {
            "应用": "[Mirli](/zh/power-local-llm/mirli-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / MIT（应用代码）",
            "主要区别": "语音、声音克隆和音效集于一个工作室"
          },
          {
            "应用": "[YoVoice](/zh/power-local-llm/yovoice-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费 / Apache-2.0",
            "主要区别": "还能生成语音和编写乐谱；带 CLI、API 和 MCP 服务器"
          }
        ],
        "note": "均为相关的本地音频工具，并非相同产品，且均未与 WavePrompt 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "人声可以唱哪些语言？",
            "a": "英语、中文、日语、韩语、西班牙语、法语、德语、意大利语和葡萄牙语，见厂商页面。"
          },
          {
            "q": "歌曲和循环片段最长多久？",
            "a": "歌曲从 15 秒到 4 分钟。循环片段为 1 至 16 小节，速度 60 至 180 BPM，可用任意大调或小调。"
          },
          {
            "q": "可以使用自己的 LoRA 文件吗？",
            "a": "可以，限 YuE2：Import LoRA 接受 Hugging Face 或下载链接，或 .safetensors 文件，以 16 位保存，之后也可以移除。LoRA 不能用于 ACE Music。"
          },
          {
            "q": "模型保存在哪里？",
            "a": "在 Mac 上默认位于 ~/Music/WavePrompt/Models；可通过 File 菜单移到其他文件夹或硬盘。"
          },
          {
            "q": "能把哼唱的旋律变成歌曲吗？",
            "a": "可以：Import Memo 会把哼唱或演唱的录音（例如语音备忘录）转成最多 16 小节的旋律，并让速度和调与之匹配。之后可把这段旋律渲染成循环片段、人声乐句或歌曲。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "WavePrompt 是一种免费且近期有更新的方式，只要你的电脑满足内存和显卡要求，就能在自己的电脑上生成循环片段、人声乐句和歌曲；据厂商称，生成无需服务器、账号或上传。许可证比价格更重要：默认模型的权重为 CC BY-NC 4.0，可选模型各不相同，出售歌曲前请先阅读。PromptQuorum 没有试听其输出，音质请自行下载免费版判断。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[WavePrompt 页面](https://www.discodsp.com/waveprompt/)和[版本历史](https://www.discodsp.com/changelog/waveprompt/)，查阅于 2026 年 12 月 27 日。",
          "[discoDSP 法律与隐私页面](https://www.discodsp.com/info/)，查阅于 2026 年 12 月 27 日。",
          "安装包文件头：[Mac 版](https://www.discodsp.com/download/?id=37)和 [Windows 版](https://www.discodsp.com/download/?id=38)下载链接，文件大小和日期查阅于 2026 年 12 月 27 日。",
          "[YuE2-3B 模型卡](https://huggingface.co/m-a-p/YuE2-3B)，查阅于 2026 年 12 月 27 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Remiqora 评测](/zh/power-local-llm/remiqora-review) — 带分轨和多轨编辑器的本地歌曲工作室。",
          "[Mirli 评测](/zh/power-local-llm/mirli-review) — 集语音、声音克隆、音乐和音效于一体的本地工作室。",
          "[YoVoice 评测](/zh/power-local-llm/yovoice-review) — 面向语音、歌曲和乐谱的 Apache-2.0 工作室。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة WavePrompt: مجاني لكن يحتاج 16 GB ذاكرة و10 GB",
    "seoTitle": "مراجعة WavePrompt: مجاني لكن يحتاج 16 GB ذاكرة و10 GB",
    "intro": "WavePrompt تطبيق مجاني لنظامي Mac وWindows من discoDSP، ينشئ على حاسوبك مقاطع متكررة وعبارات غنائية وأغاني من وصف نصي باستخدام نموذج الموسيقى YuE2. تطلب [صفحة الجهة المطوّرة](https://www.discodsp.com/waveprompt/) ذاكرة بحجم 16 GB ونحو 10 GB من المساحة الفارغة على القرص. أحدث إصدار هو 1.4، ويؤرّخ خادم التنزيل لدى الجهة المطوّرة ملفَّي التثبيت بتاريخ 15 ديسمبر 2026. قرأت PromptQuorum صفحات الجهة المطوّرة وتحققت من حجم ملفات التثبيت وتاريخها، لكنها لم تثبّت WavePrompt ولم تشغّله ولم تستمع إلى مخرجاته.",
    "metaDescription": "مراجعة WavePrompt: مولّد موسيقى محلي ومجاني بالذكاء الاصطناعي لنظامي Mac وWindows. ذاكرة 16 GB ونماذج بحجم 10 GB ومتطلبات الرسوميات وتراخيص النماذج.",
    "twitterDescription": "يُنشئ WavePrompt مقاطع متكررة وعبارات غنائية وأغاني على جهاز Mac أو الحاسوب لديك، ويحتاج إلى ذاكرة 16 GB وتنزيل بحجم 10 GB تقريبًا.",
    "audience": "للمنتجين والموسيقيين الذين يريدون مولّد موسيقى مجانيًا يعمل دون اتصال ويودّون فحص حدود العتاد والترخيص أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة WavePrompt",
    "targetKeywords": [
      "waveprompt",
      "مراجعة waveprompt",
      "تحميل waveprompt",
      "discodsp waveprompt",
      "مولد موسيقى بالذكاء الاصطناعي محلي",
      "توليد الموسيقى دون اتصال",
      "waveprompt ماك ويندوز"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**يُنشئ WavePrompt مجانًا مقاطع متكررة وعبارات غنائية وأغاني من وصف نصي على حاسوبك، لكنه يحتاج إلى ذاكرة 16 GB ونحو 10 GB من القرص لنماذجه.** **تراخيص النماذج متباينة، فتحقق منها قبل بيع أي أغنية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل WavePrompt على حاسوبي؟",
        "answer": "على Mac يعمل فقط مع Apple Silicon (M1 أو أحدث) وmacOS 14 أو أحدث، ولا يدعم أجهزة Mac ذات معالجات Intel. وعلى Windows يستخدم بطاقة NVIDIA RTX من السلسلة 30 أو أحدث بذاكرة فيديو 12 GB، أو وحدة Intel Arc، وإلا انتقل إلى المعالج المركزي الذي تصفه الجهة المطوّرة بأنه أبطأ بكثير.",
        "bullets": [
          "تطبيق مجاني، ولا يتطلب حسابًا بحسب الجهة المطوّرة.",
          "ينشئ مقاطع متكررة وعبارات غنائية وأغاني كاملة.",
          "يكتب ملفات WAV وAAC وMIDI.",
          "يعمل دون اتصال بعد التنزيل الأول للنماذج، بحسب الجهة المطوّرة."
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
        "label": "قبل تثبيت WavePrompt",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو WavePrompt؟",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي تصفها الجهة المطوّرة",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
      },
      {
        "label": "تراخيص النماذج",
        "anchor": "licences"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
            "text": "WavePrompt تطبيق مكتبي مجاني ينشئ مقاطع متكررة وعبارات غنائية وأغاني كاملة من وصف نصي، بنماذج ذكاء اصطناعي تعمل على جهاز Mac أو حاسوب Windows لديك."
          },
          {
            "type": "plain-terms",
            "text": "تكتب ما تريد سماعه، فيصنع حاسوبك الصوت بنفسه بدل جلبه من موقع."
          }
        ],
        "items": [
          "الصيانة: الإصدار 1.4، وملفا التثبيت مؤرَّخان في 15 ديسمبر 2026 على خادم الجهة المطوّرة، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج: YuE2 افتراضيًا، مع ACE Music V1 Flash وRS-TW 2.0x0.75 اختياريًا، وتُنزَّل من داخل التطبيق.",
          "المنصات: macOS 14 أو أحدث على Apple Silicon، وWindows 10 أو 11؛ ولا يُذكر إصدار لـ Linux أو للجوال.",
          "التراخيص: أوزان YuE2 بترخيص CC BY-NC 4.0؛ ترخيص التطبيق نفسه غير مذكور ولم يُعثر على شيفرة مصدرية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى صفحة المنتج وسجل الإصدارات والصفحة القانونية لدى الجهة المطوّرة ورؤوس ملفات التثبيت وبطاقة نموذج، وقُرئت في 27 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق WavePrompt ولم تشغّله ولم تستمع إليه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت WavePrompt",
        "content": "**تحقق من ثلاثة أمور أولًا: الذاكرة وبطاقة الرسوميات، وترخيص النموذج الذي ستستخدمه، والمساحة التي تشغلها النماذج على القرص.**",
        "items": [
          "ما لا يُذكر في البداية: تبرز الصفحة كلمتي «مجاني» و«محلي»، لكنها تطلب ذاكرة 16 GB ونحو 10 GB من القرص واتصالًا بالإنترنت للتنزيل الأول للنماذج (التفاصيل في «المتطلبات والقيود»).",
          "مشكلات معروفة: نموذج ACE Music الاختياري كثيرًا ما يختار مفتاحًا موسيقيًا مختلفًا عن الذي ضبطته، ولم يُختبر على بطاقات NVIDIA في Windows، بحسب [سجل الإصدارات](https://www.discodsp.com/changelog/waveprompt/) لدى الجهة المطوّرة.",
          "أسباب الحذر: لنماذج الأغاني تراخيص مختلفة، وترخيص التطبيق نفسه غير مذكور (انظر «تراخيص النماذج»).",
          "على Windows، تنتقل بطاقات NVIDIA ذات ذاكرة الفيديو الأقل من 11 GB إلى وحدة Intel Arc أو المعالج المركزي، بحسب ملاحظات الإصدار 1.2.2، فتحقق من ذاكرة بطاقتك.",
          "بدائل: يضيف [Remiqora](/ar/power-local-llm/remiqora-review) فصل المسارات ومحررًا متعدد المسارات ويعمل أيضًا على Linux؛ ويضيف [Mirli](/ar/power-local-llm/mirli-review) الكلام والمؤثرات الصوتية."
        ],
        "note": "قُرئ في 27 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "ما هو WavePrompt؟",
        "content": [
          "**WavePrompt تطبيق مكتبي ينشئ الصوت من وصف مكتوب، بنماذج ذكاء اصطناعي تعمل على حاسوبك.** تختار مقطعًا متكررًا أو عبارة غنائية أو أغنية وتصف الأسلوب، فيحفظ التطبيق كل نتيجة في مكتبة مع الإعدادات التي أنتجتها.",
          "تطوّره discoDSP LLC، وتذكر [صفحتها القانونية](https://www.discodsp.com/info/) عنوانًا في ألبوكيركي بولاية نيو مكسيكو الأمريكية، ويعرض موقعها أيضًا إضافات مُركِّبات صوتية مثل OB-Xd. ويصف سجل الإصدارات الإصدار 1.0 بأنه يعمل على أجهزة Mac ذات Apple Silicon فقط."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**يُنزَّل ملفا التثبيت مباشرة من موقع الجهة المطوّرة.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS 14 أو أحدث (Apple Silicon)",
            "التفاصيل": "[تنزيل نسخة Mac](https://www.discodsp.com/download/?id=37): ملف dmg، نحو 195 MB"
          },
          {
            "البند": "Windows 10 (2004) أو 11 بنظام 64 بت",
            "التفاصيل": "[تنزيل نسخة Windows](https://www.discodsp.com/download/?id=38): مثبّت exe، نحو 138 MB؛ يجهّز بيئة GPU وينزّل النماذج"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "البند": "سجل الإصدارات",
            "التفاصيل": "[سجل تغييرات discoDSP](https://www.discodsp.com/changelog/waveprompt/)، دون تواريخ"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "لم يُعثر عليها"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[الصفحة القانونية لدى discoDSP](https://www.discodsp.com/info/#privacy): تغطي الموقع وبيانات العملاء، ولا تذكر WavePrompt"
          }
        ],
        "note": "الإصدار 1.4. يحمل ملفا التثبيت تاريخ 15 ديسمبر 2026 على خادم الجهة المطوّرة، وقُرئ في 27 ديسمبر 2026."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تصفها الجهة المطوّرة",
        "content": "**هذه الوظائف مأخوذة من صفحة الجهة المطوّرة وسجل إصداراتها، ولم تُختبر أي منها هنا.**",
        "items": [
          "**المقاطع المتكررة** مقصوصة على موازير دقيقة وفق إيقاعك، فتوضع مباشرة على شبكة برنامج DAW.",
          "**العبارات الغنائية** من كلماتك أنت، مع 11 نوعًا من الأصوات وعزل صوتي اختياري.",
          "**الأغاني** بصوت أو آلية؛ ويخطّط خيار Arranged أولًا للمقدمة والمقاطع واللازمة والخاتمة.",
          "**البيانو رول** لرسم اللحن والأوتار التي يتبعها الصوت أو توليدها.",
          "**MIDI**: ملف يحوي نوتة كل نتيجة، مع تصدير المكتبة بصيغة WAV أو AAC أو في مجلد يضم الثلاثة.",
          "**عناصر الأسلوب:** 34 نوعًا موسيقيًا و14 حالة مزاجية و11 مجموعة آلات، مع إعداد لقوة الأسلوب وبذور ثابتة لتكرار النتيجة.",
          "**LoRA**: أساليب LoRA واستيراد ملفات YuE2 LoRA الخاصة بك.",
          "**المكتبة** التي تحفظ كل عملية توليد مع وصفتها، مع عرض موجي لتحديد الأجزاء."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": "**يطلب WavePrompt ذاكرة 16 GB على النظامين، ويوصي بـ 32 GB للأغاني الكاملة.**",
        "items": [
          "Mac: Apple Silicon (M1 أو أحدث) وmacOS 14 Sonoma أو أحدث. أجهزة Mac ذات Intel غير مدعومة.",
          "Windows: الإصدار 10 (2004) أو 11 بنظام 64 بت، مع بطاقة NVIDIA GeForce RTX من السلسلة 30 أو أحدث بذاكرة فيديو 12 GB، أو وحدة Intel Arc بما فيها رسوميات Core Ultra المدمجة. وبدونها يعمل على المعالج المركزي الذي تصفه الجهة المطوّرة بأنه أبطأ بكثير.",
          "القرص: نحو 10 GB للنماذج والمحرك، إضافة إلى 1.5 حتى 3 GB لبيئة GPU على Windows. وتضيف النماذج الاختيارية 7.3 GB (RS-TW) و12 GB على Mac أو 18 GB على Windows (ACE Music).",
          "الإنترنت: مطلوب للتنزيل الأول للنماذج ولتنزيل أي إضافات.",
          "يحتاج ACE Music على Windows إلى بطاقة RTX من السلسلة 20 أو أحدث بذاكرة فيديو 8 GB وبرنامج تشغيل 580 أو أحدث وذاكرة وصول عشوائي 12 GB. وتصفه الجهة المطوّرة بأنه تجريبي ولم يُختبر على بطاقات NVIDIA، ولا يعمل على Intel Arc أو المعالج المركزي.",
          "لا تذكر الجهة المطوّرة أزمنة التوليد، وتقول فقط إنها تعتمد على الشريحة أو بطاقة الرسوميات، ولم تقس PromptQuorum أيًّا منها."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "تراخيص النماذج",
        "content": "**التطبيق مجاني، لكن للنماذج التي يعتمد عليها تراخيصها الخاصة، وهي ليست متماثلة.**",
        "items": [
          "**YuE2 (الافتراضي):** تقول صفحة الجهة المطوّرة إن الأوزان مرخّصة بـ CC BY-NC 4.0، وبنص عبارتها «with individual creator permission». وتذكر [بطاقة نموذج YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B) العامة الترخيص نفسه CC BY-NC 4.0؛ ولم تتحقق PromptQuorum من ملفات الأوزان التي ينزّلها WavePrompt.",
          "**بيع الأغاني:** تقول الجهة المطوّرة إن بإمكان المستخدمين الأفراد بيع الأغاني التي يولّدونها وتحقيق دخل منها دون رسوم حقوق، وإن ذكر YuE2 اختياري. ولا تتناول الصفحة الاستخدام من قبل الشركات.",
          "**ACE Music V1 Flash (اختياري):** له ترخيصه الخاص، وهو ACE Music v1 Flash Community License. وتذكر الصفحة أن ACE Music لا يدّعي أي حقوق في الموسيقى المصنوعة بنموذجه، وأنه لا يجوز استخدام النموذج ولا مخرجاته لتدريب نماذج ذكاء اصطناعي أخرى.",
          "**RS-TW 2.0x0.75 (اختياري):** من Ruach Studio، ويُذكر في سجل الإصدارات بترخيص CC BY-NC-SA 4.0.",
          "**التطبيق نفسه:** لم يُعثر على نص ترخيص ولا على شيفرة مصدرية لـ WavePrompt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا تلخيص لما تقوله الصفحات وليس استشارة قانونية. اقرأ نصوص التراخيص قبل استخدام المخرجات تجاريًا."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**بحسب الجهة المطوّرة، يجري التوليد على وحدة GPU لديك دون خادم أو حساب أو رفع، ويعمل WavePrompt دون اتصال بعد التنزيل الأول للنماذج.** ويذكر سجل الإصدارات ثلاثة أنواع من استخدام الشبكة: تنزيل النماذج من Hugging Face (ويمكن تحديد مرآة عبر المتغير HF_ENDPOINT)، وتنزيلًا احتياطيًا لنموذج فصل الصوت من خادم discoDSP، وفحوص التحديث التي تجري تلقائيًا أيضًا.",
          "تغطي [الصفحة القانونية](https://www.discodsp.com/info/) لدى discoDSP الموقع وملفات تعريف الارتباط وبيانات العملاء، ولا تذكر WavePrompt ولا استخدام التطبيق للشبكة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا مستخلص من قراءة صفحات الجهة المطوّرة لا من مراقبة حركة الشبكة."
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
            "التطبيق": "[Remiqora](/ar/power-local-llm/remiqora-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT (شيفرة التطبيق)",
            "الفرق الأساسي": "يضيف فصل المسارات ومحررًا متعدد المسارات؛ يتطلب بطاقة NVIDIA RTX أو Apple Silicon"
          },
          {
            "التطبيق": "[Mirli](/ar/power-local-llm/mirli-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT (شيفرة التطبيق)",
            "الفرق الأساسي": "الكلام واستنساخ الصوت والمؤثرات في استوديو واحد"
          },
          {
            "التطبيق": "[YoVoice](/ar/power-local-llm/yovoice-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "يولّد الكلام ويكتب النوتات أيضًا؛ مع CLI وAPI وخادم MCP"
          }
        ],
        "note": "أدوات صوتية محلية قريبة لا منتجات مطابقة، ولم يُختبر أي منها مقارنةً بـ WavePrompt."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "بأي لغات يمكن أن تغني الأصوات؟",
            "a": "بالإنجليزية والصينية واليابانية والكورية والإسبانية والفرنسية والألمانية والإيطالية والبرتغالية، بحسب صفحة الجهة المطوّرة."
          },
          {
            "q": "ما أقصى طول للأغنية أو المقطع المتكرر؟",
            "a": "تتراوح الأغاني بين 15 ثانية و4 دقائق. والمقاطع المتكررة من 1 إلى 16 ميزانًا بسرعة 60 إلى 180 BPM وبأي مفتاح كبير أو صغير."
          },
          {
            "q": "هل أستطيع استخدام ملفات LoRA الخاصة بي؟",
            "a": "نعم، مع YuE2 فقط: يقبل Import LoRA رابط Hugging Face أو رابط تنزيل أو ملف safetensors، ويخزّنه بدقة 16 بت ويتيح حذفه لاحقًا. ولا تعمل LoRA مع ACE Music."
          },
          {
            "q": "أين تُخزَّن النماذج؟",
            "a": "على Mac تُخزَّن افتراضيًا في ~/Music/WavePrompt/Models، ويمكن لقائمة File نقلها إلى مجلد أو قرص آخر."
          },
          {
            "q": "هل يحوّل لحنًا مدندنًا إلى أغنية؟",
            "a": "نعم: يحوّل Import Memo تسجيلًا مدندنًا أو مغنّى، مثل مذكرة صوتية، إلى لحن يصل إلى 16 ميزانًا ويضبط السرعة والمفتاح بما يطابقه. ثم يمكن توليد اللحن مقطعًا متكررًا أو عبارة غنائية أو أغنية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "WavePrompt وسيلة مجانية ومحدَّثة حديثًا لتوليد مقاطع متكررة وعبارات غنائية وأغانٍ على حاسوبك، وبحسب الجهة المطوّرة دون خادم أو حساب أو رفع للتوليد، بشرط أن يستوفي حاسوبك متطلبات الذاكرة والرسوميات. والتراخيص أهم من السعر: أوزان النموذج الافتراضي بترخيص CC BY-NC 4.0 وتختلف النماذج الاختيارية، فاقرأها قبل بيع أي أغنية. لم تستمع PromptQuorum إلى المخرجات، فاحكم بنفسك على جودة الصوت بعد تنزيل النسخة المجانية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة WavePrompt](https://www.discodsp.com/waveprompt/) و[سجل الإصدارات](https://www.discodsp.com/changelog/waveprompt/)، قُرئا في 27 ديسمبر 2026.",
          "[الصفحة القانونية وصفحة الخصوصية لدى discoDSP](https://www.discodsp.com/info/)، قُرئت في 27 ديسمبر 2026.",
          "رؤوس ملفات التثبيت: روابط التنزيل لنسختي [Mac](https://www.discodsp.com/download/?id=37) و[Windows](https://www.discodsp.com/download/?id=38)، وقُرئ حجم الملفين وتاريخهما في 27 ديسمبر 2026.",
          "[بطاقة نموذج YuE2-3B](https://huggingface.co/m-a-p/YuE2-3B)، قُرئت في 27 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Remiqora](/ar/power-local-llm/remiqora-review) — استوديو أغانٍ محلي مع فصل المسارات ومحرر متعدد المسارات.",
          "[مراجعة Mirli](/ar/power-local-llm/mirli-review) — استوديو محلي للكلام واستنساخ الصوت والموسيقى والمؤثرات الصوتية.",
          "[مراجعة YoVoice](/ar/power-local-llm/yovoice-review) — استوديو بترخيص Apache-2.0 للكلام والأغاني والنوتات.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-27",
    "dateModified": "2026-12-27",
    "next_refresh_due": "2027-06-27",
    "theme": "Voice, Speech & Multimodal",
    "title": "WavePrompt 리뷰: 무료, 메모리 16GB·디스크 10GB",
    "seoTitle": "WavePrompt 리뷰: 무료, 메모리 16GB·디스크 10GB",
    "intro": "WavePrompt는 discoDSP가 만든 Mac·Windows용 무료 앱으로, 텍스트 프롬프트를 바탕으로 루프, 보컬 구절, 노래를 내 컴퓨터에서 직접 만들며 YuE2 음악 모델을 사용합니다. [제작사 페이지](https://www.discodsp.com/waveprompt/)는 메모리 16GB와 여유 디스크 약 10GB를 요구합니다. 최신 버전은 1.4이며, 제작사 다운로드 서버는 두 설치 파일의 날짜를 2026년 12월 15일로 표시합니다. PromptQuorum은 제작사 페이지를 읽고 설치 파일의 크기와 날짜를 확인했지만, WavePrompt를 설치하거나 실행하거나 들어 보지는 않았습니다.",
    "metaDescription": "WavePrompt 리뷰. Mac과 Windows에서 쓰는 무료 로컬 AI 음악 생성 앱입니다. 메모리 16GB, 모델 약 10GB, Windows GPU 조건, 모델 라이선스를 정리했습니다.",
    "twitterDescription": "WavePrompt는 내 Mac이나 PC에서 루프, 보컬 구절, 노래를 만듭니다. 메모리 16GB와 약 10GB 다운로드가 필요합니다.",
    "audience": "무료 오프라인 음악 생성 앱을 찾으면서 하드웨어와 라이선스 제한을 먼저 확인하려는 제작자와 음악인을 위해 정리했습니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "WavePrompt 리뷰",
    "targetKeywords": [
      "waveprompt",
      "waveprompt 리뷰",
      "waveprompt 사용법",
      "discodsp waveprompt",
      "로컬 ai 음악 생성",
      "ai 작곡 오프라인",
      "waveprompt 다운로드"
    ],
    "current_models_mentioned": [
      "YuE2",
      "ACE Music V1 Flash",
      "RS-TW 2.0x0.75"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GeForce RTX",
      "Intel Arc",
      "Windows PC"
    ],
    "leadAnswerBlock": "**WavePrompt는 텍스트로 루프, 보컬 구절, 노래를 내 컴퓨터에서 무료로 만들지만, 메모리 16GB와 모델용 디스크 약 10GB가 필요합니다.** **모델마다 라이선스가 다르므로 노래를 판매하기 전에 확인하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "내 컴퓨터에서 실행됩니까?",
        "answer": "Mac에서는 Apple Silicon(M1 이상)과 macOS 14 이상에서만 실행되며 Intel Mac은 지원하지 않습니다. Windows에서는 비디오 메모리 12GB의 NVIDIA RTX 30 시리즈 이상 그래픽 카드 또는 Intel Arc GPU를 사용하고, 없으면 CPU로 동작하는데 제작사는 이를 훨씬 느리다고 밝힙니다.",
        "bullets": [
          "무료 앱이며, 제작사에 따르면 계정이 필요 없습니다.",
          "루프, 보컬 구절, 전체 노래를 만듭니다.",
          "WAV, AAC, MIDI 파일을 출력합니다.",
          "제작사에 따르면 처음 모델을 내려받은 뒤에는 오프라인으로 동작합니다."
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
        "label": "WavePrompt 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "WavePrompt란?",
        "anchor": "what-is-waveprompt"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "제작사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
      },
      {
        "label": "모델 라이선스",
        "anchor": "licences"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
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
        "label": "총평",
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
            "text": "WavePrompt는 텍스트 프롬프트로 루프, 보컬 구절, 전체 노래를 만드는 무료 데스크톱 앱이며, AI 모델은 내 Mac이나 Windows PC에서 실행됩니다."
          },
          {
            "type": "plain-terms",
            "text": "듣고 싶은 소리를 글로 쓰면, 웹사이트에서 받아 오는 대신 내 컴퓨터가 직접 오디오를 만듭니다."
          }
        ],
        "items": [
          "유지 관리: 버전 1.4이며 제작사 서버의 두 설치 파일이 2026년 12월 15일자이므로 방치된 프로젝트 경고는 해당되지 않습니다.",
          "모델: 기본은 YuE2이고, 선택 사항으로 ACE Music V1 Flash와 RS-TW 2.0x0.75를 앱 안에서 내려받습니다.",
          "플랫폼: Apple Silicon의 macOS 14 이상과 Windows 10 또는 11이며, Linux나 모바일 버전은 표시되어 있지 않습니다.",
          "라이선스: YuE2 가중치는 CC BY-NC 4.0이며, 앱 자체의 라이선스는 명시되어 있지 않고 소스 코드도 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 제작사의 제품 페이지, 버전 기록, 법적 고지 페이지, 설치 파일 헤더, 모델 카드를 바탕으로 2026년 12월 27일에 확인했습니다. PromptQuorum은 WavePrompt를 설치하거나 실행하거나 들어 보지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "WavePrompt 설치 전 확인",
        "content": "**먼저 세 가지를 확인하십시오. 메모리와 그래픽 카드, 사용할 모델의 라이선스, 모델이 차지하는 디스크 용량입니다.**",
        "items": [
          "첫 화면에 없는 내용: 페이지는 '무료'와 '로컬'을 앞세우지만, 실제로는 메모리 16GB, 디스크 약 10GB, 처음 모델을 내려받을 인터넷 연결이 필요합니다(자세한 내용은 '요구 사항과 제한').",
          "알려진 문제: 선택 모델인 ACE Music은 설정한 키와 다른 키를 고르는 경우가 많고, Windows의 NVIDIA 카드에서는 시험되지 않았다고 제작사 [버전 기록](https://www.discodsp.com/changelog/waveprompt/)에 나와 있습니다.",
          "주의할 이유: 노래 모델마다 라이선스가 다르며, 앱 자체의 라이선스는 명시되어 있지 않습니다('모델 라이선스' 참조).",
          "Windows에서는 비디오 메모리가 11GB 미만인 NVIDIA 카드가 버전 1.2.2 안내에 따라 Intel Arc GPU나 CPU로 대체되므로, 카드의 메모리를 확인하십시오.",
          "대안: [Remiqora](/ko/power-local-llm/remiqora-review)는 스템 분리와 멀티트랙 편집기를 더하고 Linux에서도 실행되며, [Mirli](/ko/power-local-llm/mirli-review)는 음성과 효과음까지 다룹니다."
        ],
        "note": "2026년 12월 27일 확인."
      },
      "overview": {
        "id": "what-is-waveprompt",
        "title": "WavePrompt란?",
        "content": [
          "**WavePrompt는 글로 쓴 설명에서 오디오를 만드는 데스크톱 앱으로, AI 모델이 내 컴퓨터에서 실행됩니다.** 루프, 보컬 구절, 노래 중 하나를 고르고 스타일을 적으면, 앱이 각 결과를 만든 설정과 함께 라이브러리에 보관합니다.",
          "제작사는 discoDSP LLC이며, [법적 고지 페이지](https://www.discodsp.com/info/)에는 미국 뉴멕시코주 앨버커키 주소가 적혀 있고, 사이트에는 OB-Xd 같은 신시사이저 플러그인도 올라와 있습니다. 버전 기록은 릴리스 1.0을 Apple Silicon Mac 전용으로 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**두 설치 파일은 제작사 사이트에서 바로 내려받을 수 있습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS 14 이상(Apple Silicon)",
            "내용": "[Mac용 다운로드](https://www.discodsp.com/download/?id=37): .dmg, 약 195 MB"
          },
          {
            "항목": "Windows 10(2004) 또는 11, 64비트",
            "내용": "[Windows용 다운로드](https://www.discodsp.com/download/?id=38): .exe 설치 프로그램, 약 138 MB. GPU 런타임을 설정하고 모델을 내려받습니다"
          },
          {
            "항목": "웹사이트",
            "내용": "[discodsp.com/waveprompt](https://www.discodsp.com/waveprompt/)"
          },
          {
            "항목": "버전 기록",
            "내용": "[discoDSP 변경 기록](https://www.discodsp.com/changelog/waveprompt/), 날짜 없음"
          },
          {
            "항목": "소스 코드",
            "내용": "찾지 못함"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[discoDSP 법적 고지 페이지](https://www.discodsp.com/info/#privacy): 웹사이트와 고객 데이터를 다루며 WavePrompt는 언급되지 않음"
          }
        ],
        "note": "버전 1.4. 두 설치 파일은 제작사 서버에서 파일 날짜가 2026년 12월 15일이며, 2026년 12월 27일에 확인했습니다."
      },
      "features": {
        "id": "key-features",
        "title": "제작사가 설명하는 기능",
        "content": "**아래 기능은 제작사의 페이지와 버전 기록에서 가져온 것이며, 여기서는 하나도 시험하지 않았습니다.**",
        "items": [
          "**루프**: 지정한 템포에 맞춰 정확한 마디로 잘라, DAW 그리드에 바로 올릴 수 있습니다.",
          "**보컬 구절**: 직접 쓴 가사로 만들며, 11가지 음색과 선택형 보컬 분리를 제공합니다.",
          "**노래**: 보컬이 있거나 연주곡으로 만들 수 있고, Arranged 옵션은 인트로, 벌스, 후렴, 아웃트로를 먼저 계획합니다.",
          "**피아노 롤**: 오디오가 따르는 멜로디와 코드를 그리거나 생성합니다.",
          "**MIDI**: 모든 결과에 악보 MIDI 파일이 붙고, 라이브러리는 WAV, AAC 또는 세 가지를 담은 폴더로 내보낼 수 있습니다.",
          "**스타일 조절**: 34개 장르, 14개 분위기, 11개 악기 세트와 스타일 강도 설정, 결과를 재현하는 고정 시드가 있습니다.",
          "**LoRA**: 스타일 LoRA와 직접 만든 YuE2 LoRA 가져오기를 지원합니다.",
          "**라이브러리**: 각 렌더링을 레시피와 함께 저장하고, 파형 보기로 구간을 선택합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": "**WavePrompt는 두 OS 모두 메모리 16GB를 요구하고, 전체 노래에는 32GB를 권장합니다.**",
        "items": [
          "Mac: Apple Silicon(M1 이상)과 macOS 14 Sonoma 이상. Intel Mac은 지원하지 않습니다.",
          "Windows: Windows 10(버전 2004) 또는 11의 64비트에서, 비디오 메모리 12GB의 NVIDIA GeForce RTX 30 시리즈 이상 또는 Core Ultra 내장 그래픽을 포함한 Intel Arc GPU가 필요합니다. 둘 다 없으면 CPU로 실행되며 제작사는 이를 훨씬 느리다고 밝힙니다.",
          "디스크: 모델과 엔진용으로 약 10GB이며, Windows에서는 GPU 런타임용으로 1.5~3GB가 더 필요합니다. 선택 모델은 RS-TW 7.3GB, ACE Music은 Mac 12GB, Windows 18GB가 추가됩니다.",
          "인터넷: 처음 모델을 내려받을 때와 확장 기능을 내려받을 때 필요합니다.",
          "Windows의 ACE Music에는 비디오 메모리 8GB의 RTX 20 시리즈 이상, 드라이버 580 이상, RAM 12GB가 필요합니다. 제작사는 실험적이며 NVIDIA 카드에서는 시험되지 않았다고 밝히고, Intel Arc나 CPU에서는 실행되지 않습니다.",
          "제작사는 렌더링 시간을 제시하지 않고 칩이나 그래픽 카드에 따라 다르다고만 하며, PromptQuorum도 측정하지 않았습니다."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "모델 라이선스",
        "content": "**앱은 무료이지만 그 뒤의 모델에는 각각 라이선스가 있으며, 서로 같지 않습니다.**",
        "items": [
          "**YuE2(기본)**: 제작사 페이지에 따르면 가중치는 CC BY-NC 4.0이며, 원문 표현은 'with individual creator permission'입니다. 공개된 [YuE2-3B 모델 카드](https://huggingface.co/m-a-p/YuE2-3B)도 CC BY-NC 4.0으로 표기합니다. WavePrompt가 어떤 가중치 파일을 내려받는지는 PromptQuorum이 확인하지 않았습니다.",
          "**노래 판매**: 제작사는 개인 사용자가 생성한 노래를 로열티 없이 판매하고 수익화할 수 있으며 YuE2 표기는 선택이라고 밝힙니다. 기업의 사용에 대해서는 페이지에 언급이 없습니다.",
          "**ACE Music V1 Flash(선택)**: 자체 라이선스인 ACE Music v1 Flash Community License를 따릅니다. 페이지에 따르면 ACE Music은 자사 모델로 만든 음악에 대한 권리를 주장하지 않으며, 모델과 그 출력은 다른 AI 모델의 학습에 쓸 수 없습니다.",
          "**RS-TW 2.0x0.75(선택)**: Ruach Studio 제작이며 버전 기록에 CC BY-NC-SA 4.0으로 표기되어 있습니다.",
          "**앱 자체**: WavePrompt의 라이선스 문서와 소스 코드는 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 페이지 내용을 요약한 것이며 법률 자문이 아닙니다. 결과물을 상업적으로 쓰기 전에 라이선스 원문을 읽으십시오."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**제작사에 따르면 생성은 내 GPU에서 이루어지며 서버, 계정, 업로드가 없고, 처음 모델을 내려받은 뒤에는 WavePrompt가 오프라인으로 동작합니다.** 버전 기록에는 세 가지 네트워크 사용이 나옵니다. Hugging Face에서의 모델 다운로드(HF_ENDPOINT 변수로 미러 지정 가능), 보컬 분리 모델을 discoDSP 서버에서 받는 예비 다운로드, 그리고 자동으로도 실행되는 업데이트 확인입니다.",
          "discoDSP의 [법적 고지 페이지](https://www.discodsp.com/info/)는 웹사이트, 쿠키, 고객 데이터를 다루며 WavePrompt나 앱의 네트워크 사용은 언급하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사 페이지를 읽은 결과이며 네트워크 트래픽을 감시한 것이 아닙니다."
          }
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
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Remiqora](/ko/power-local-llm/remiqora-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT(앱 코드)",
            "주요 차이": "스템 분리와 멀티트랙 편집기 추가. NVIDIA RTX 카드나 Apple Silicon 필요"
          },
          {
            "앱": "[Mirli](/ko/power-local-llm/mirli-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT(앱 코드)",
            "주요 차이": "음성, 음성 복제, 효과음을 한 스튜디오에서 제공"
          },
          {
            "앱": "[YoVoice](/ko/power-local-llm/yovoice-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "음성 생성과 악보 작성도 지원. CLI, API, MCP 서버 포함"
          }
        ],
        "note": "관련된 로컬 오디오 도구일 뿐 동일한 제품은 아니며, WavePrompt와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "보컬은 어떤 언어로 노래할 수 있습니까?",
            "a": "한국어, 영어, 중국어, 일본어, 스페인어, 프랑스어, 독일어, 이탈리아어, 포르투갈어이며, 제작사 페이지에 나와 있습니다."
          },
          {
            "q": "노래와 루프는 얼마나 길게 만들 수 있습니까?",
            "a": "노래는 15초에서 4분까지입니다. 루프는 1~16마디, 60~180 BPM이며 장조와 단조의 모든 키를 지원합니다."
          },
          {
            "q": "내 LoRA 파일을 쓸 수 있습니까?",
            "a": "YuE2에서는 가능합니다. Import LoRA는 Hugging Face나 다운로드 링크 또는 .safetensors 파일을 받아 16비트로 저장하며, 나중에 제거할 수도 있습니다. ACE Music에서는 LoRA가 동작하지 않습니다."
          },
          {
            "q": "모델은 어디에 저장됩니까?",
            "a": "Mac에서는 기본적으로 ~/Music/WavePrompt/Models에 저장되며, File 메뉴에서 다른 폴더나 드라이브로 옮길 수 있습니다."
          },
          {
            "q": "흥얼거린 멜로디로 노래를 만들 수 있습니까?",
            "a": "가능합니다. Import Memo는 음성 메모 같은 흥얼거림이나 노래 녹음을 최대 16마디의 멜로디로 바꾸고 템포와 키를 맞춥니다. 그 멜로디를 루프, 보컬 구절, 노래로 렌더링할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "WavePrompt는 컴퓨터가 메모리와 그래픽 요구 사항을 충족한다면 내 컴퓨터에서 루프, 보컬 구절, 노래를 만들 수 있는 무료이며 최근 업데이트된 앱이고, 제작사에 따르면 생성에 서버, 계정, 업로드가 필요 없습니다. 가격보다 라이선스가 더 중요합니다. 기본 모델의 가중치는 CC BY-NC 4.0이고 선택 모델은 조건이 다르므로, 노래를 판매하기 전에 읽어 보십시오. PromptQuorum은 결과물을 들어 보지 않았으므로, 음질은 무료 다운로드로 직접 판단하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[WavePrompt 페이지](https://www.discodsp.com/waveprompt/)와 [버전 기록](https://www.discodsp.com/changelog/waveprompt/), 2026년 12월 27일 확인.",
          "[discoDSP 법적 고지 및 개인정보 페이지](https://www.discodsp.com/info/), 2026년 12월 27일 확인.",
          "설치 파일 헤더: [Mac용](https://www.discodsp.com/download/?id=37)과 [Windows용](https://www.discodsp.com/download/?id=38) 다운로드 링크, 파일 크기와 날짜를 2026년 12월 27일에 확인.",
          "[YuE2-3B 모델 카드](https://huggingface.co/m-a-p/YuE2-3B), 2026년 12월 27일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Remiqora 리뷰](/ko/power-local-llm/remiqora-review) — 스템 분리와 멀티트랙 편집기를 갖춘 로컬 노래 스튜디오.",
          "[Mirli 리뷰](/ko/power-local-llm/mirli-review) — 음성, 음성 복제, 음악, 효과음을 다루는 로컬 스튜디오.",
          "[YoVoice 리뷰](/ko/power-local-llm/yovoice-review) — 음성, 노래, 악보를 위한 Apache-2.0 스튜디오.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
