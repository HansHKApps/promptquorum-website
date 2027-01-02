// Refto Review: Mac app (beta) that finds images, videos, audio, PDFs and web pages by content with AI models that, per the maker, run on the Mac
// Slug: refto-review
// Re-read 2027-01-01 (refto.one home, pricing, download, changelog, privacy and terms "Last updated December 31, 2026", docs): maker correction (York, ActNow) on prices and the Windows beta (public since 0.1.0-beta.25).
// Facts read 2026-12-22 from refto.one (home, pricing, download page, changelog, privacy policy "Last updated December 18, 2026", terms "Last updated November 22, 2026", about, docs: overview, local-ai-and-search, install-and-updates, for-agents) and actnow.dev. Re-read 2026-12-28 after the maker's correction (changelog, download page, privacy policy and terms, both "Last updated December 28, 2026"): optional Cloud AI (beta) added in 0.1.0-beta.22.
// Stale-project warning is OFF: release 0.1.0-beta.23 on 2026-12-28 (download page and changelog re-read 2026-12-29: beta.23, 42.1 MB, prices and Cloud AI text unchanged; beta.23 adds plugin features, no Cloud AI change). No HQ flag: terms name the seller ActionNow, LLC but no country, address or governing law; the footer says only "Made by hehehai".
// Locality 'hybrid' since 2026-12-28: the maker says the models run on the Mac by default and files, index and model output stay there; the optional Cloud AI (beta, off until sign-in + notice + switch-on, prepaid credits) sends scaled-down copies (512 px images, video keyframes, text excerpts) via the maker to Alibaba Cloud Model Studio, never the originals (privacy policy). Prices are in USD as printed ("Prices are in US dollars", terms); de/fr/es/ja/pt/ko carry the currency fallback note in the FAQ.
// Not a chat or LLM-chat app, so no platform roundup entry (intake step 4b covers iPhone and Android chat apps; Refto is a Mac app).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://refto.one",
    "nugget": {
      "angle": "find a file by what it shows or says",
      "fact": "Refto keeps images, videos, audio, PDFs, documents and web pages in one library on your Mac or Windows PC and finds them by what they show and say, with the AI models running on your computer by default.",
      "sourceUrl": "https://refto.one/about",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-en.webp",
    "title": "Refto Review: On-Device AI Search for Images, Videos and PDFs on Mac and Windows",
    "seoTitle": "Refto Review: AI Image and PDF Search for Mac and Windows",
    "intro": "Refto is an app for Mac and Windows from the maker ActNow that keeps images, videos, audio, PDFs, documents and web pages in one local library and finds them by what they show and say. According to the maker, the AI models run on your computer by default and your files, their index and the model output stay there unless you turn on the optional Cloud AI (beta), which sends scaled-down copies of the items you choose, never the original files. It is a beta for Apple silicon Macs and 64-bit Windows 10 and 11, with a 15-day free trial and a one-time paid licence. This review covers models, privacy, price and limits.",
    "metaDescription": "Refto is a Mac and Windows beta that finds images, videos and PDFs by content. Per the maker, AI runs locally; Cloud AI is optional. Price checked.",
    "twitterDescription": "Refto review: Mac and Windows beta that finds images, videos, audio and PDFs by content with AI models that, per the maker, run on your computer by default, with optional Cloud AI. Not hands-on tested.",
    "audience": "Mac and Windows users who collect images, videos, audio and PDFs, want to find them by describing them with AI that runs on their computer by default, and need the price, model, privacy and beta facts, including the optional Cloud AI.",
    "readTime": "10 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "refto review",
      "mac reference library app",
      "on-device image search mac",
      "search pdf and video by content mac",
      "local ai file search mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Refto is a beta app for Mac (Apple silicon, macOS 15 or later) and Windows 10 or 11 (64-bit) that keeps images, videos, audio, PDFs, documents and web pages in a local library and finds them by what they show and say; according to the maker, the AI models run on your computer by default and files, index and model output stay there unless you turn on the optional Cloud AI (beta).** The app is closed source, and after a 15-day free trial it is a one-time purchase: $18.99 for 2 computers or $24.99 for 3. Windows, public since 30 December 2026, does not yet have every Mac feature. This review rests on the maker's pages and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Refto run its AI on your computer?",
        "answer": "Yes by default, according to the maker. The privacy policy says the models that understand the library (search by what a picture shows, the text in images and PDFs, what is said in a video) run on your Mac or Windows PC, and that files, their index and what the models make of them stay there. The one exception is the optional Cloud AI (beta): it is off until you sign in and turn it on, and then, according to the policy, it sends only the items you analyse, as scaled-down copies. Transcripts of video and audio work on the Mac only for now.",
        "bullets": [
          "Closed source; 15-day free trial on each computer, then a one-time licence from $18.99. Cloud AI is optional and uses prepaid credits.",
          "macOS 15 or later on Apple silicon, or Windows 10 (2004 or later) or 11, 64-bit (x64 or Arm64).",
          "Latest release read: 0.1.0-beta.25, published on 30 December 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Refto",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-refto"
      },
      {
        "label": "Models and Search",
        "anchor": "model-packs"
      },
      {
        "label": "Privacy, Network and Agents",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Refto is a beta app for Mac and Windows that finds your images, videos, audio, PDFs and web pages by what they show and say, using AI models that, according to the maker, run on your computer by default."
          },
          {
            "type": "plain-terms",
            "text": "You collect items into a library, Refto downloads its models once and indexes them, and you search by describing an item, dropping in a picture or typing words found inside it. According to the maker, nothing is uploaded unless you turn on the optional Cloud AI; the privacy policy lists trial and licence checks, updates, model downloads, fetching the pages you save, anonymous plugin install counts (which you can turn off) and Cloud AI as the times the app goes online."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.25 (30 December 2026) for Apple silicon Macs on macOS 15 or later and for 64-bit Windows 10 and 11.",
          "According to the policy, the optional Cloud AI (beta) is off until you sign in, accept a notice and turn it on; it uses prepaid credits and sends only scaled-down copies of the items you choose, not the originals.",
          "Closed source; 15-day free trial on each computer, then a one-time licence listed at $18.99 for 2 computers or $24.99 for 3, Mac or Windows in any mix, updates included.",
          "On a Mac the default model pack is about 1.3 GB, on Windows about 0.9 GB; Windows has no speech-to-text yet. The maker says search works offline once the models are downloaded.",
          "A built-in local MCP server and a refto command are off by default; the docs say the first agent write asks for your permission and that this is not an OS-level sandbox."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Refto",
        "content": [
          "**Download Refto from its website: a DMG for Mac, or an installer or portable zip for Windows.** The download page asks you to sign in with a free account. The maker says the Windows installer is not code-signed yet, so Windows may warn you the first time."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[refto.one](https://refto.one)"
          },
          {
            "Item": "Download (Mac, Windows)",
            "Link": "[Download page](https://refto.one/app/download)"
          },
          {
            "Item": "Pricing",
            "Link": "[Pricing](https://refto.one/app/pricing)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://refto.one/app/docs)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://refto.one/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://refto.one/terms)"
          },
          {
            "Item": "Changelog",
            "Link": "[Changelog](https://refto.one/app/changelog)"
          }
        ],
        "note": "The maker lists a 15-day free trial on each computer with every feature, then a one-time licence; the terms call Refto for Mac and Windows early software provided as is. The download page does not say whether the Mac build is notarized by Apple."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Refto"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Refto": "0.1.0-beta.25 (beta)"
          },
          {
            "Attribute": "Released",
            "Refto": "30 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Refto": "Release 30 December 2026"
          },
          {
            "Attribute": "Licence",
            "Refto": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "Refto": "macOS 15+ (Apple silicon); Windows 10/11"
          },
          {
            "Attribute": "Trial",
            "Refto": "15 days per computer, all features"
          },
          {
            "Attribute": "Price",
            "Refto": "$18.99 (2 computers) / $24.99 (3)"
          },
          {
            "Attribute": "Cloud AI",
            "Refto": "Optional beta, off by default; uses credits"
          },
          {
            "Attribute": "Maker",
            "Refto": "ActNow (sold by ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "What Refto Does",
        "content": [
          "**Refto collects images, videos, audio, PDFs, documents and web pages in libraries on your Mac or Windows PC and finds them by what they show and say.** According to the maker's documentation, you can type a description such as \"serif typography poster\", drop a picture into the search field to find look-alikes, filter by colour, and search the text inside screenshots and PDFs and, on a Mac, the spoken words in video and audio.",
          "The docs also describe a browser extension for Chrome, Edge, Arc, Brave, Firefox and Safari, built-in tools such as image compression, background removal and AI upscaling, tag suggestions that you accept in an AI Review queue, and the option to link files where they are instead of copying them into the library."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Models and Search",
        "content": [
          "**On a Mac, Refto organises its on-device AI into three packs: Basic (about 1.3 GB, the default), Search (about 0.7 GB more, adds speech-to-text) and Vision (about 1.7 GB more, an optional vision-language model).** According to the docs, the Basic pack uses Apple Vision, which is built into macOS, plus a multimodal embedding model; the maker recommends 16 GB or more of memory if you enable the Search pack.",
          "According to the docs, Windows packs run on llama.cpp: Basic is the search model (about 0.9 GB) with Windows' built-in text recognition, Vision adds about 1.9 GB (more on PCs with 24 GB of memory or more), and there is no speech-to-text yet. The changelog names EmbeddingGemma 2, Qwen3.5-2B and Gemma 4 E4B for Windows. PromptQuorum did not install or run the app."
        ],
        "columns": [
          "Part",
          "What the maker says"
        ],
        "rows": [
          {
            "Part": "Basic pack",
            "What the maker says": "Mac ~1.3 GB (Apple Vision + embedding model); Windows ~0.9 GB"
          },
          {
            "Part": "Search pack",
            "What the maker says": "About 0.7 GB more; speech-to-text"
          },
          {
            "Part": "Vision pack",
            "What the maker says": "About 1.7 GB more; optional"
          },
          {
            "Part": "Text in images",
            "What the maker says": "Apple Vision (Mac); Windows text recognition (PC)"
          },
          {
            "Part": "Search modes",
            "What the maker says": "Text, picture, colour, similar items"
          },
          {
            "Part": "Cloud AI (optional)",
            "What the maker says": "Beta; sign-in, notice, credits; off by default"
          },
          {
            "Part": "Download",
            "What the maker says": "Once, from Hugging Face or a mirror"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, Network and Agents",
        "content": [
          "**According to the maker, files, their index and what the models make of them stay on your computer, and the app has no analytics beyond anonymous plugin install counts, which you can turn off; the one exception is the optional Cloud AI (beta).** The privacy policy lists the cases in which the app goes online; PromptQuorum did not inspect network traffic or verify these statements."
        ],
        "items": [
          "Trial and licence: the app contacts the maker on first launch and about once a week during the trial with its version, the first-open time and a hashed hardware identifier; with a code it also sends the code, the computer's name and model and the macOS or Windows version. The policy says nothing about your files or how you use the app is sent.",
          "Cloud AI (optional, beta): the policy says it is off until you sign in to a Refto account in the app, accept the Cloud AI notice and turn it on. According to the policy, it then sends only the items you choose, through the maker's server, to Alibaba Cloud Model Studio: images scaled to 512 pixels without EXIF or GPS data, a few video frames, short text excerpts, your tag names and, unless you switch it off, the file name. The policy also says original files and file paths are never sent, accounts in mainland China use Alibaba Cloud's Beijing region and all others its Singapore region, and analyses use prepaid credits.",
          "Updates and models: the app reads the update feed once a day, and the models are downloaded once from Hugging Face or a mirror of it named in the policy.",
          "Saved web pages and pictures are fetched from the site they are on. The browser extension sends saves to the app on the same computer, and the policy says it does not send saves or browsing history to the maker.",
          "The download page needs a free account on the maker's website, which logs sign-ins and downloads and, per the policy, uses Google Analytics for page counts, with cookies only after you accept. The policy also mentions direct installer links in some software directories that need no account.",
          "Agents: the docs describe a built-in local MCP server and a refto command, off by default. With the write switch off, agents can read and search; the docs say no tool can delete items and that results of tools never overwrite originals.",
          "The docs add that any local program under your macOS or Windows user account can read the local API token, and call the permission switches safeguards against accidental edits, not an OS-level sandbox."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto vs. Alternatives",
        "content": [
          "These photo and file search tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Refto",
            "Pick it when": "You want a Mac or Windows library with on-device search",
            "Price": "15-day trial; one-time licence"
          },
          {
            "Tool": "[PixaFind](/power-local-llm/pixafind-review)",
            "Pick it when": "You want meaning-based file search on Windows, Mac or Linux",
            "Price": "Freemium; proprietary"
          },
          {
            "Tool": "[Media Search](/power-local-llm/media-search-review)",
            "Pick it when": "You want free on-device search of local files on an Android phone",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Pick it when": "You want a self-hosted photo library with iPhone and Android apps",
            "Price": "Free; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Refto free?",
            "a": "Only for the trial, according to the maker. Refto is free for 15 days on each computer with every feature, then needs a one-time licence that the pricing page lists at $18.99 for 2 computers or $24.99 for 3, Mac or Windows in any mix, with updates included and no subscription. A full refund within 14 days of buying is offered. Prices are in US dollars."
          },
          {
            "q": "Does Refto work offline?",
            "a": "According to the maker, yes once the models are downloaded: search runs on your computer and only the links you collect need the internet. The first start needs a connection for the model download, and the trial or licence is checked with the maker about once a week; the terms say the app keeps working for up to 30 days without a connection after a licence check. Cloud AI, if you turn it on, needs a connection."
          },
          {
            "q": "Does Refto upload my files to the cloud?",
            "a": "Not by default, according to the maker: the AI runs on your computer, and files, index and model output stay there. An optional Cloud AI (beta) can analyse items you choose. According to the policy, it is off until you sign in, accept the notice and turn it on, uses prepaid credits, and sends scaled-down copies (512-pixel images, video frames, text excerpts), never the original files. Read the privacy policy before you turn it on."
          },
          {
            "q": "Which languages can it read in pictures and PDFs?",
            "a": "According to the docs, Refto reads text in pictures and PDFs with Apple Vision on a Mac and with Windows' own text recognition on a PC; the changelog lists Chinese, English, Japanese and Korean for Apple Vision. Since 0.1.0-beta.25 the app also offers Japanese, Korean, French, German, Spanish (Latin America) and Portuguese (Brazil) besides English and Chinese. The maker does not state which languages the speech-to-text model or Windows text recognition covers."
          },
          {
            "q": "Can AI agents use my library?",
            "a": "According to the docs, yes: a local MCP server and the refto command let Claude Code, Codex, Cursor and other MCP clients search the open library, and write or run tools only after you switch those permissions on. The feature is off by default, and the docs say the permission switches are not an OS-level sandbox."
          },
          {
            "q": "Does it run on Windows or Intel Macs?",
            "a": "Windows yes, Intel Macs no. Refto has been public for Windows 10 (2004 or later) and 11, 64-bit x64 and Arm64, as a beta since 0.1.0-beta.25 (30 December 2026). The maker says screen recording, voice memos, transcripts, background removal, the Notch Shelf (Windows has a top shelf) and the Safari extension are Mac-only, and that Linux is not supported."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Refto suits Apple-silicon Mac users on macOS 15 or later and Windows 10 or 11 users who collect images, videos, audio and PDFs, want to find them by describing them, and accept a closed-source beta with a one-time licence after a 15-day trial.",
          "The reservations: it is beta software the terms provide as is, the download page asks for a free account, there is no Intel Mac or Linux build, the Windows version lacks some Mac features and its installer is not code-signed yet, the trial and licence checks contact the maker about weekly, the privacy and local-processing statements are the maker's own, the optional Cloud AI sends scaled-down copies of chosen items to a cloud service once you turn it on, and PromptQuorum did not test the app hands-on."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Refto website](https://refto.one) — product overview and FAQ.",
          "[Pricing](https://refto.one/app/pricing) — trial, licence prices, refund.",
          "[Download page](https://refto.one/app/download) — version, file size, requirements.",
          "[Changelog](https://refto.one/app/changelog) — release dates and feature notes.",
          "[Privacy policy](https://refto.one/privacy) — what stays on your computer, when the app goes online and what Cloud AI sends.",
          "[Terms](https://refto.one/terms) — beta status, licence, seller.",
          "[Local AI and visual search docs](https://refto.one/app/docs/local-ai-and-search) — model packs, search modes and Cloud AI.",
          "[Agents docs](https://refto.one/app/docs/for-agents) — MCP server, CLI and permission switches.",
          "[Install and updates docs](https://refto.one/app/docs/install-and-updates) — system requirements.",
          "[ActNow](https://actnow.dev) — maker site listing its local-first apps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PixaFind review](/power-local-llm/pixafind-review) — meaning-based file search on the desktop.",
          "[Media Search review](/power-local-llm/media-search-review) — on-device search of photos, video and audio on Android.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-de.webp",
    "title": "Refto im Test: lokale KI-Suche für Bilder, Videos und PDFs auf Mac und Windows",
    "seoTitle": "Refto Test: KI-Suche für Bilder und PDFs auf Mac & Windows",
    "intro": "Refto ist eine App für Mac und Windows des Entwicklers ActNow, die Bilder, Videos, Audiodateien, PDFs, Dokumente und Webseiten in einer lokalen Bibliothek bündelt und nach dem findet, was sie zeigen und sagen. Laut Hersteller laufen die KI-Modelle standardmäßig auf Ihrem Computer, und Ihre Dateien, deren Index und die Modellergebnisse bleiben dort, solange Sie die optionale Funktion Cloud AI (Beta) nicht einschalten; sie sendet verkleinerte Kopien der von Ihnen gewählten Inhalte, nie die Originaldateien. Es ist eine Beta für Macs mit Apple Silicon und für Windows 10 und 11 (64 Bit), mit 15 Tagen kostenloser Testphase und einer einmaligen, kostenpflichtigen Lizenz. Dieser Test behandelt Modelle, Datenschutz, Preis und Grenzen.",
    "metaDescription": "Refto ist eine Beta für Mac und Windows, die Bilder, Videos und PDFs nach Inhalt findet. Laut Hersteller läuft die KI lokal; Cloud AI ist optional.",
    "twitterDescription": "Refto im Test: Beta für Mac und Windows, die Bilder, Videos, Audio und PDFs nach Inhalt findet, mit KI-Modellen, die laut Hersteller standardmäßig auf Ihrem Computer laufen, plus optionaler Cloud AI. Nicht praktisch getestet.",
    "audience": "Mac- und Windows-Nutzer, die Bilder, Videos, Audio und PDFs sammeln, sie per Beschreibung mit standardmäßig lokal laufender KI finden wollen und die Fakten zu Preis, Modellen, Datenschutz und Beta brauchen, auch zur optionalen Cloud AI.",
    "readTime": "10 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "refto test",
      "mac referenzbibliothek app",
      "bildersuche auf dem gerät mac",
      "pdf und video nach inhalt durchsuchen mac",
      "lokale ki dateisuche mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Refto ist eine Beta-App für Mac (Apple Silicon, macOS 15 oder neuer) und Windows 10 oder 11 (64 Bit), die Bilder, Videos, Audio, PDFs, Dokumente und Webseiten in einer lokalen Bibliothek sammelt und nach dem findet, was sie zeigen und sagen; laut Hersteller laufen die KI-Modelle standardmäßig auf Ihrem Computer, und Dateien, Index und Modellergebnisse bleiben dort, solange Sie die optionale Cloud AI (Beta) nicht einschalten.** Die App ist Closed Source und nach 15 Tagen Testzeit ein Einmalkauf: 18,99 $ für 2 Computer oder 24,99 $ für 3. Windows, seit dem 30. Dezember 2026 öffentlich, hat noch nicht alle Mac-Funktionen. Dieser Test beruht auf den Seiten und der Dokumentation des Herstellers, nicht auf eigener Erprobung.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von Refto auf Ihrem Computer?",
        "answer": "Ja, standardmäßig, laut Hersteller. Laut Datenschutzerklärung laufen die Modelle, die die Bibliothek verstehen (Suche nach Bildinhalt, Text in Bildern und PDFs, Gesprochenes in Videos), auf Ihrem Mac oder Windows-PC, und Dateien, Index und Modellergebnisse bleiben dort. Einzige Ausnahme ist die optionale Cloud AI (Beta): Sie ist aus, bis Sie sich anmelden und sie einschalten, und sendet dann laut Erklärung nur die Inhalte, die Sie analysieren lassen, als verkleinerte Kopien. Transkripte von Video und Audio gibt es vorerst nur auf dem Mac.",
        "bullets": [
          "Closed Source; 15 Tage Testzeit pro Computer, danach eine Einmallizenz ab 18,99 $. Cloud AI ist optional und nutzt Prepaid-Guthaben.",
          "macOS 15 oder neuer auf Apple Silicon oder Windows 10 (ab 2004) bzw. 11, 64 Bit (x64 oder Arm64).",
          "Zuletzt gelesene Version: 0.1.0-beta.25, veröffentlicht am 30. Dezember 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Refto holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-refto"
      },
      {
        "label": "Modelle und Suche",
        "anchor": "model-packs"
      },
      {
        "label": "Datenschutz, Netzwerk und Agenten",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Refto ist eine Beta-App für Mac und Windows, die Ihre Bilder, Videos, Audiodateien, PDFs und Webseiten nach dem findet, was sie zeigen und sagen, mit KI-Modellen, die laut Hersteller standardmäßig auf Ihrem Computer laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie sammeln Inhalte in einer Bibliothek, Refto lädt seine Modelle einmalig und indiziert sie, und Sie suchen, indem Sie einen Inhalt beschreiben, ein Bild hineinziehen oder Wörter eintippen, die darin vorkommen. Laut Hersteller wird nichts hochgeladen, solange Sie die optionale Cloud AI nicht einschalten; die Datenschutzerklärung nennt Test- und Lizenzprüfungen, Updates, Modell-Downloads, den Abruf gespeicherter Webseiten, anonyme Zählungen von Plugin-Installationen (abschaltbar) und Cloud AI als die Fälle, in denen die App online geht."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.25 (30. Dezember 2026) für Macs mit Apple Silicon ab macOS 15 und für Windows 10 und 11 (64 Bit).",
          "Laut Richtlinie ist die optionale Cloud AI (Beta) aus, bis Sie sich anmelden, einen Hinweis akzeptieren und sie einschalten; sie verbraucht vorausbezahlte Credits und sendet nur verkleinerte Kopien der gewählten Inhalte, nicht die Originale.",
          "Closed Source; 15 Tage Testzeit pro Computer, danach eine Einmallizenz laut Preisseite für 18,99 $ (2 Computer) oder 24,99 $ (3), Mac und Windows beliebig gemischt, Updates inklusive.",
          "Auf dem Mac ist das Standard-Modellpaket etwa 1,3 GB groß, unter Windows etwa 0,9 GB; Spracherkennung fehlt unter Windows noch. Laut Hersteller funktioniert die Suche offline, sobald die Modelle geladen sind.",
          "Ein integrierter lokaler MCP-Server und ein refto-Befehl sind standardmäßig aus; laut Dokumentation fragt der erste Schreibzugriff eines Agenten um Erlaubnis, und das ist keine Sandbox auf Betriebssystemebene."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Refto holen",
        "content": [
          "**Laden Sie Refto von der Website: ein DMG für den Mac oder ein Installationsprogramm bzw. eine portable ZIP-Datei für Windows.** Die Download-Seite verlangt die Anmeldung mit einem kostenlosen Konto. Laut Hersteller ist das Windows-Installationsprogramm noch nicht signiert, Windows kann daher beim ersten Start warnen."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[refto.one](https://refto.one)"
          },
          {
            "Angebot": "Download (Mac, Windows)",
            "Link": "[Download-Seite](https://refto.one/app/download)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Preise](https://refto.one/app/pricing)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://refto.one/app/docs)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://refto.one/privacy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://refto.one/terms)"
          },
          {
            "Angebot": "Änderungsprotokoll",
            "Link": "[Änderungsprotokoll](https://refto.one/app/changelog)"
          }
        ],
        "note": "Laut Hersteller gibt es 15 Tage Testzeit pro Computer mit allen Funktionen, danach eine Einmallizenz; die Bedingungen nennen Refto für Mac und Windows frühe Software ohne Gewähr. Ob der Mac-Build von Apple notarisiert ist, sagt die Download-Seite nicht."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Refto"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Refto": "0.1.0-beta.25 (Beta)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Refto": "30. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Refto": "Version vom 30. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Refto": "Proprietär, Closed Source"
          },
          {
            "Merkmal": "Plattform",
            "Refto": "macOS 15+ (Apple Silicon); Windows 10/11"
          },
          {
            "Merkmal": "Testphase",
            "Refto": "15 Tage pro Computer, alle Funktionen"
          },
          {
            "Merkmal": "Preis",
            "Refto": "18,99 $ (2 Computer) / 24,99 $ (3)"
          },
          {
            "Merkmal": "Cloud AI",
            "Refto": "Optional (Beta), standardmäßig aus; Credits"
          },
          {
            "Merkmal": "Hersteller",
            "Refto": "ActNow (verkauft von ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "Was Refto kann",
        "content": [
          "**Refto sammelt Bilder, Videos, Audio, PDFs, Dokumente und Webseiten in Bibliotheken auf Ihrem Mac oder Windows-PC und findet sie nach dem, was sie zeigen und sagen.** Laut Dokumentation können Sie eine Beschreibung wie „serif typography poster“ eingeben, ein Bild ins Suchfeld ziehen, um ähnliche zu finden, nach Farbe filtern und Text in Screenshots und PDFs durchsuchen, auf dem Mac auch Gesprochenes in Video und Audio.",
          "Die Dokumentation beschreibt außerdem eine Browser-Erweiterung für Chrome, Edge, Arc, Brave, Firefox und Safari, eingebaute Werkzeuge wie Bildkomprimierung, Hintergrundentfernung und KI-Hochskalierung, Tag-Vorschläge, die Sie in einer KI-Prüfliste annehmen, und die Möglichkeit, Dateien am Ursprungsort zu verknüpfen, statt sie in die Bibliothek zu kopieren."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modelle und Suche",
        "content": [
          "**Auf dem Mac gliedert Refto seine lokale KI in drei Pakete: Basic (etwa 1,3 GB, Standard), Search (etwa 0,7 GB zusätzlich, mit Spracherkennung) und Vision (etwa 1,7 GB zusätzlich, ein optionales Bild-Sprach-Modell).** Laut Dokumentation nutzt das Basic-Paket das in macOS eingebaute Apple Vision plus ein multimodales Embedding-Modell; bei aktiviertem Search-Paket empfiehlt der Hersteller 16 GB Arbeitsspeicher oder mehr.",
          "Laut Dokumentation laufen die Windows-Pakete mit llama.cpp: Basic ist das Suchmodell (etwa 0,9 GB) mit der Texterkennung von Windows, Vision kommt mit etwa 1,9 GB dazu (mehr bei PCs ab 24 GB Arbeitsspeicher), Spracherkennung gibt es noch nicht. Das Änderungsprotokoll nennt für Windows EmbeddingGemma 2, Qwen3.5-2B und Gemma 4 E4B. PromptQuorum hat die App weder installiert noch ausgeführt."
        ],
        "columns": [
          "Teil",
          "Was der Hersteller sagt"
        ],
        "rows": [
          {
            "Teil": "Basic-Paket",
            "Was der Hersteller sagt": "Mac ~1,3 GB (Apple Vision + Embedding); Windows ~0,9 GB"
          },
          {
            "Teil": "Search-Paket",
            "Was der Hersteller sagt": "Etwa 0,7 GB zusätzlich; Spracherkennung"
          },
          {
            "Teil": "Vision-Paket",
            "Was der Hersteller sagt": "Etwa 1,7 GB zusätzlich; optional"
          },
          {
            "Teil": "Text in Bildern",
            "Was der Hersteller sagt": "Apple Vision (Mac); Windows-Texterkennung (PC)"
          },
          {
            "Teil": "Suchmodi",
            "Was der Hersteller sagt": "Text, Bild, Farbe, ähnliche Inhalte"
          },
          {
            "Teil": "Cloud AI (optional)",
            "Was der Hersteller sagt": "Beta; Anmeldung, Hinweis, Credits; standardmäßig aus"
          },
          {
            "Teil": "Download",
            "Was der Hersteller sagt": "Einmalig, von Hugging Face oder Spiegel"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Netzwerk und Agenten",
        "content": [
          "**Laut Hersteller bleiben Dateien, Index und Modellergebnisse auf Ihrem Computer, und die App hat keine Analyse außer anonymen Zählungen von Plugin-Installationen, die Sie abschalten können; einzige Ausnahme ist die optionale Cloud AI (Beta).** Die Datenschutzerklärung listet auf, wann die App online geht; PromptQuorum hat weder den Netzwerkverkehr geprüft noch diese Angaben verifiziert."
        ],
        "items": [
          "Test und Lizenz: Die App kontaktiert den Hersteller beim ersten Start und während der Testzeit etwa wöchentlich mit Version, Zeitpunkt des ersten Öffnens und einer gehashten Hardware-Kennung; mit einem Code sendet sie zusätzlich den Code, Namen und Modell des Computers und die macOS- bzw. Windows-Version. Laut Erklärung wird nichts über Ihre Dateien oder Ihre Nutzung gesendet.",
          "Cloud AI (optional, Beta): Laut Richtlinie ist sie aus, bis Sie sich in der App bei einem Refto-Konto anmelden, den Cloud-AI-Hinweis akzeptieren und sie einschalten. Laut Richtlinie sendet sie dann nur die von Ihnen gewählten Inhalte über den Server des Herstellers an Alibaba Cloud Model Studio: auf 512 Pixel verkleinerte Bilder ohne EXIF- und GPS-Daten, einige Videobilder, kurze Textauszüge, Ihre Tag-Namen und, sofern Sie es nicht abschalten, den Dateinamen. Außerdem werden laut Richtlinie Originaldateien und Dateipfade nie gesendet, Konten in Festlandchina nutzen die Region Peking von Alibaba Cloud, alle anderen die Region Singapur, und Analysen verbrauchen vorausbezahlte Credits.",
          "Updates und Modelle: Die App liest den Update-Feed einmal täglich, und die Modelle werden einmalig von Hugging Face oder einem in der Erklärung genannten Spiegel geladen.",
          "Gespeicherte Webseiten und Bilder werden von der jeweiligen Website geladen. Die Browser-Erweiterung sendet Gespeichertes an die App auf demselben Computer; laut Erklärung übermittelt sie weder Gespeichertes noch den Verlauf an den Hersteller.",
          "Die Download-Seite verlangt ein kostenloses Konto auf der Website des Herstellers; diese protokolliert Anmeldungen und Downloads und nutzt laut Erklärung Google Analytics für Seitenaufrufe, mit Cookies erst nach Ihrer Zustimmung. Die Erklärung nennt auch direkte Installer-Links in manchen Softwareverzeichnissen, die kein Konto brauchen.",
          "Agenten: Die Dokumentation beschreibt einen integrierten lokalen MCP-Server und einen refto-Befehl, standardmäßig aus. Bei ausgeschaltetem Schreibschalter können Agenten lesen und suchen; laut Dokumentation kann kein Werkzeug Inhalte löschen, und Ergebnisse von Werkzeugen überschreiben nie die Originale.",
          "Die Dokumentation ergänzt, dass jedes lokale Programm unter Ihrem macOS- oder Windows-Benutzerkonto das lokale API-Token lesen kann, und nennt die Berechtigungsschalter Schutz vor versehentlichen Änderungen, keine Sandbox auf Betriebssystemebene."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto im Vergleich zu Alternativen",
        "content": [
          "Diese Foto- und Dateisuch-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Refto",
            "Wählen, wenn": "Sie eine Mac- oder Windows-Bibliothek mit lokaler Suche wollen",
            "Preis": "15 Tage testen; einmalige Lizenz"
          },
          {
            "Tool": "[PixaFind](/de/power-local-llm/pixafind-review)",
            "Wählen, wenn": "Sie eine Bedeutungssuche für Dateien unter Windows, Mac oder Linux wollen",
            "Preis": "Freemium; proprietär"
          },
          {
            "Tool": "[Media Search](/de/power-local-llm/media-search-review)",
            "Wählen, wenn": "Sie eine kostenlose lokale Suche in Dateien auf einem Android-Smartphone wollen",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Immich](/de/power-local-llm/immich-review)",
            "Wählen, wenn": "Sie eine selbst gehostete Fotobibliothek mit iPhone- und Android-App wollen",
            "Preis": "Kostenlos; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Refto kostenlos?",
            "a": "Laut Hersteller nur für die Testphase. Refto ist 15 Tage pro Computer mit allen Funktionen kostenlos, danach ist eine einmalige Lizenz nötig, die die Preisseite mit 18,99 $ für 2 Computer oder 24,99 $ für 3 nennt, Mac und Windows beliebig gemischt, Updates inklusive und ohne Abo. Eine volle Erstattung innerhalb von 14 Tagen nach dem Kauf wird angeboten. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            "q": "Funktioniert Refto offline?",
            "a": "Laut Hersteller ja, sobald die Modelle geladen sind: Die Suche läuft auf Ihrem Computer, nur gesammelte Links brauchen das Internet. Der erste Start braucht eine Verbindung für den Modell-Download, und Test bzw. Lizenz werden etwa wöchentlich beim Hersteller geprüft; laut Bedingungen läuft die App nach einer Lizenzprüfung bis zu 30 Tage ohne Verbindung weiter. Cloud AI braucht, falls eingeschaltet, eine Verbindung."
          },
          {
            "q": "Lädt Refto meine Dateien in die Cloud hoch?",
            "a": "Laut Hersteller standardmäßig nicht: Die KI läuft auf Ihrem Computer, und Dateien, Index und Modellergebnisse bleiben dort. Eine optionale Cloud AI (Beta) kann von Ihnen gewählte Inhalte analysieren. Laut Erklärung ist sie aus, bis Sie sich anmelden, den Hinweis akzeptieren und sie einschalten, nutzt Prepaid-Guthaben und sendet verkleinerte Kopien (Bilder mit 512 Pixeln, Videoframes, Textauszüge), nie die Originaldateien. Lesen Sie vor dem Einschalten die Datenschutzerklärung."
          },
          {
            "q": "Welche Sprachen kann es in Bildern und PDFs lesen?",
            "a": "Laut Dokumentation liest Refto Text in Bildern und PDFs auf dem Mac mit Apple Vision und auf dem PC mit der Texterkennung von Windows; das Änderungsprotokoll nennt für Apple Vision Chinesisch, Englisch, Japanisch und Koreanisch. Seit 0.1.0-beta.25 gibt es die Oberfläche außer auf Englisch und Chinesisch auch auf Japanisch, Koreanisch, Französisch, Deutsch, Spanisch (Lateinamerika) und Portugiesisch (Brasilien). Welche Sprachen die Spracherkennung oder die Windows-Texterkennung abdeckt, nennt der Hersteller nicht."
          },
          {
            "q": "Können KI-Agenten meine Bibliothek nutzen?",
            "a": "Laut Dokumentation ja: Ein lokaler MCP-Server und der refto-Befehl lassen Claude Code, Codex, Cursor und andere MCP-Clients die geöffnete Bibliothek durchsuchen und erst nach Ihrer Freigabe schreiben oder Werkzeuge ausführen. Die Funktion ist standardmäßig aus, und laut Dokumentation sind die Berechtigungsschalter keine Sandbox auf Betriebssystemebene."
          },
          {
            "q": "Läuft es unter Windows oder auf Intel-Macs?",
            "a": "Windows ja, Intel-Macs nein. Refto ist seit 0.1.0-beta.25 (30. Dezember 2026) als Beta öffentlich für Windows 10 (ab 2004) und 11, 64 Bit (x64 und Arm64). Laut Hersteller gibt es Bildschirmaufnahme, Sprachmemos, Transkripte, Hintergrundentfernung, die Notch-Ablage (Windows hat eine Ablage am oberen Rand) und die Safari-Erweiterung nur auf dem Mac; Linux wird nicht unterstützt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Refto passt zu Nutzern von Macs mit Apple Silicon ab macOS 15 und von Windows 10 oder 11, die Bilder, Videos, Audio und PDFs sammeln, sie per Beschreibung finden wollen und eine Closed-Source-Beta mit Einmallizenz nach 15 Tagen Testzeit akzeptieren.",
          "Die Einschränkungen: Es ist Beta-Software ohne Gewähr, die Download-Seite verlangt ein kostenloses Konto, es gibt keinen Build für Intel-Macs oder Linux, der Windows-Version fehlen einige Mac-Funktionen und ihr Installationsprogramm ist noch nicht signiert, Test und Lizenz werden etwa wöchentlich beim Hersteller geprüft, die Angaben zu Datenschutz und lokaler Verarbeitung stammen vom Hersteller, die optionale Cloud AI sendet nach dem Einschalten verkleinerte Kopien gewählter Inhalte an einen Cloud-Dienst, und PromptQuorum hat die App nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Refto-Website](https://refto.one) — Produktüberblick und FAQ.",
          "[Preise](https://refto.one/app/pricing) — Testphase, Lizenzpreise, Erstattung.",
          "[Download-Seite](https://refto.one/app/download) — Version, Dateigröße, Voraussetzungen.",
          "[Änderungsprotokoll](https://refto.one/app/changelog) — Release-Daten und Funktionshinweise.",
          "[Datenschutzerklärung](https://refto.one/privacy) — was auf Ihrem Computer bleibt, wann die App online geht und was Cloud AI sendet.",
          "[Nutzungsbedingungen](https://refto.one/terms) — Beta-Status, Lizenz, Verkäufer.",
          "[Doku zu lokaler KI und visueller Suche](https://refto.one/app/docs/local-ai-and-search) — Modellpakete, Suchmodi und Cloud AI.",
          "[Doku für Agenten](https://refto.one/app/docs/for-agents) — MCP-Server, CLI und Berechtigungsschalter.",
          "[Doku zu Installation und Updates](https://refto.one/app/docs/install-and-updates) — Systemvoraussetzungen.",
          "[ActNow](https://actnow.dev) — Hersteller-Website mit seinen lokal arbeitenden Apps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[PixaFind im Test](/de/power-local-llm/pixafind-review) — Bedeutungssuche für Dateien auf dem Desktop.",
          "[Media Search im Test](/de/power-local-llm/media-search-review) — lokale Suche in Fotos, Videos und Audio auf Android.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-es.webp",
    "title": "Reseña de Refto: búsqueda con IA local de imágenes, vídeos y PDF en Mac y Windows",
    "seoTitle": "Refto: búsqueda con IA de imágenes y PDF en Mac y Windows",
    "intro": "Refto es una app para Mac y Windows del desarrollador ActNow que reúne imágenes, vídeos, audios, PDF, documentos y páginas web en una biblioteca local y los encuentra por lo que muestran y dicen. Según el desarrollador, los modelos de IA se ejecutan por defecto en tu equipo y tus archivos, su índice y lo que generan los modelos se quedan allí salvo que actives la función opcional Cloud AI (beta), que envía copias reducidas de los elementos que eliges, nunca los archivos originales. Es una beta para Mac con Apple silicon y para Windows 10 y 11 de 64 bits, con 15 días de prueba gratuita y una licencia de pago único. Esta reseña cubre modelos, privacidad, precio y límites.",
    "metaDescription": "Refto es una beta para Mac y Windows que encuentra imágenes, vídeos y PDF por su contenido. Según el desarrollador, la IA es local; Cloud AI es opcional.",
    "twitterDescription": "Reseña de Refto: beta para Mac y Windows que encuentra imágenes, vídeos, audios y PDF por su contenido con modelos de IA que, según el desarrollador, se ejecutan por defecto en tu equipo, con Cloud AI opcional. Sin pruebas prácticas.",
    "audience": "Usuarios de Mac y Windows que guardan imágenes, vídeos, audios y PDF, quieren encontrarlos describiéndolos con una IA que se ejecuta por defecto en su equipo y necesitan los datos de precio, modelos, privacidad y beta, incluida la Cloud AI opcional.",
    "readTime": "10 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "reseña refto",
      "app de biblioteca de referencias mac",
      "búsqueda de imágenes en el dispositivo mac",
      "buscar pdf y vídeo por contenido mac",
      "búsqueda de archivos con ia local mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Refto es una app beta para Mac (Apple silicon, macOS 15 o posterior) y Windows 10 u 11 (64 bits) que guarda imágenes, vídeos, audios, PDF, documentos y páginas web en una biblioteca local y los encuentra por lo que muestran y dicen; según el desarrollador, los modelos de IA se ejecutan por defecto en tu equipo y los archivos, el índice y los resultados se quedan allí salvo que actives la Cloud AI opcional (beta).** Es de código cerrado y, tras 15 días de prueba, se compra una sola vez: $18.99 para 2 equipos o $24.99 para 3. Windows, público desde el 30 de diciembre de 2026, aún no tiene todas las funciones de Mac. Esta reseña se basa en las páginas y la documentación del desarrollador, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿La IA de Refto se ejecuta en tu equipo?",
        "answer": "Sí, por defecto, según el desarrollador. La política de privacidad dice que los modelos que entienden la biblioteca (buscar por lo que muestra una imagen, el texto de imágenes y PDF, lo que se dice en un vídeo) se ejecutan en tu Mac o PC con Windows, y que los archivos, su índice y lo que generan los modelos se quedan allí. La única excepción es la Cloud AI opcional (beta): está desactivada hasta que inicias sesión y la activas, y entonces, según la política, solo envía los elementos que analizas, como copias reducidas. Las transcripciones de vídeo y audio funcionan por ahora solo en Mac.",
        "bullets": [
          "Código cerrado; 15 días de prueba en cada equipo y luego una licencia de pago único desde $18.99. Cloud AI es opcional y usa créditos prepagados.",
          "macOS 15 o posterior en Apple silicon, o Windows 10 (2004 o posterior) u 11, 64 bits (x64 o Arm64).",
          "Última versión leída: 0.1.0-beta.25, publicada el 30 de diciembre de 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Refto",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-refto"
      },
      {
        "label": "Modelos y búsqueda",
        "anchor": "model-packs"
      },
      {
        "label": "Privacidad, red y agentes",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Refto es una app beta para Mac y Windows que encuentra tus imágenes, vídeos, audios, PDF y páginas web por lo que muestran y dicen, con modelos de IA que, según el desarrollador, se ejecutan por defecto en tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Reúnes elementos en una biblioteca, Refto descarga sus modelos una vez y los indexa, y buscas describiendo un elemento, soltando una imagen o escribiendo palabras que aparecen dentro. Según el desarrollador, no se sube nada salvo que actives la Cloud AI opcional; la política de privacidad enumera las comprobaciones de prueba y licencia, las actualizaciones, la descarga de modelos, la obtención de las páginas que guardas, los recuentos anónimos de instalaciones de plugins (que puedes desactivar) y la Cloud AI como los casos en que la app se conecta."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.25 (30 de diciembre de 2026) para Mac con Apple silicon y macOS 15 o posterior, y para Windows 10 y 11 de 64 bits.",
          "Según la política, la Cloud AI opcional (beta) está desactivada hasta que inicias sesión, aceptas un aviso y la activas; consume créditos de prepago y envía solo copias reducidas de los elementos que eliges, no los originales.",
          "Código cerrado; 15 días de prueba en cada equipo y luego una licencia de pago único a $18.99 para 2 equipos o $24.99 para 3, Mac y Windows en cualquier combinación, con actualizaciones.",
          "En Mac el paquete de modelos por defecto ocupa unos 1,3 GB y en Windows unos 0,9 GB; Windows aún no tiene voz a texto. Según el desarrollador, la búsqueda funciona sin conexión una vez descargados los modelos.",
          "Un servidor MCP local integrado y un comando refto vienen desactivados; según la documentación, la primera escritura de un agente pide tu permiso y eso no es un sandbox a nivel de sistema operativo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Refto",
        "content": [
          "**Descarga Refto desde su web: un DMG para Mac, o un instalador o un zip portátil para Windows.** La página de descarga pide iniciar sesión con una cuenta gratuita. Según el desarrollador, el instalador de Windows aún no está firmado, así que Windows puede avisarte la primera vez."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[refto.one](https://refto.one)"
          },
          {
            "Elemento": "Descarga (Mac, Windows)",
            "Enlace": "[Página de descarga](https://refto.one/app/download)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Precios](https://refto.one/app/pricing)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://refto.one/app/docs)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://refto.one/privacy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos](https://refto.one/terms)"
          },
          {
            "Elemento": "Registro de cambios",
            "Enlace": "[Registro de cambios](https://refto.one/app/changelog)"
          }
        ],
        "note": "El desarrollador ofrece 15 días de prueba en cada equipo con todas las funciones y luego una licencia de pago único; las condiciones describen Refto para Mac y Windows como software temprano, ofrecido tal cual. La página de descarga no indica si la versión de Mac está notarizada por Apple."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Refto"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Refto": "0.1.0-beta.25 (beta)"
          },
          {
            "Atributo": "Publicada",
            "Refto": "30 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Refto": "Versión del 30 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Refto": "Propietaria, código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Refto": "macOS 15+ (Apple silicon); Windows 10/11"
          },
          {
            "Atributo": "Prueba",
            "Refto": "15 días por equipo, todo incluido"
          },
          {
            "Atributo": "Precio",
            "Refto": "$18.99 (2 equipos) / $24.99 (3)"
          },
          {
            "Atributo": "Cloud AI",
            "Refto": "Opcional (beta), desactivada; usa créditos"
          },
          {
            "Atributo": "Desarrollador",
            "Refto": "ActNow (vende ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "Qué hace Refto",
        "content": [
          "**Refto reúne imágenes, vídeos, audios, PDF, documentos y páginas web en bibliotecas en tu Mac o PC con Windows y los encuentra por lo que muestran y dicen.** Según la documentación, puedes escribir una descripción como \"serif typography poster\", soltar una imagen en el buscador para hallar otras parecidas, filtrar por color y buscar el texto de capturas y PDF y, en Mac, lo que se dice en vídeos y audios.",
          "La documentación describe también una extensión de navegador para Chrome, Edge, Arc, Brave, Firefox y Safari, herramientas integradas como compresión de imágenes, eliminación de fondo y ampliación con IA, sugerencias de etiquetas que aceptas en una cola de revisión de IA y la opción de enlazar los archivos donde están en lugar de copiarlos a la biblioteca."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modelos y búsqueda",
        "content": [
          "**En Mac, Refto organiza su IA local en tres paquetes: Basic (unos 1,3 GB, por defecto), Search (unos 0,7 GB más, añade voz a texto) y Vision (unos 1,7 GB más, un modelo de visión y lenguaje opcional).** Según la documentación, Basic usa Apple Vision, integrado en macOS, y un modelo de embeddings multimodal; el desarrollador recomienda 16 GB de memoria o más si activas el paquete Search.",
          "Según la documentación, los paquetes de Windows funcionan con llama.cpp: Basic es el modelo de búsqueda (unos 0,9 GB) con el reconocimiento de texto de Windows, Vision añade unos 1,9 GB (más en PC con 24 GB de memoria o más) y todavía no hay voz a texto. El registro de cambios nombra EmbeddingGemma 2, Qwen3.5-2B y Gemma 4 E4B para Windows. PromptQuorum no instaló ni ejecutó la app."
        ],
        "columns": [
          "Parte",
          "Lo que dice el desarrollador"
        ],
        "rows": [
          {
            "Parte": "Paquete Basic",
            "Lo que dice el desarrollador": "Mac ~1,3 GB (Apple Vision + embeddings); Windows ~0,9 GB"
          },
          {
            "Parte": "Paquete Search",
            "Lo que dice el desarrollador": "Unos 0,7 GB más; voz a texto"
          },
          {
            "Parte": "Paquete Vision",
            "Lo que dice el desarrollador": "Unos 1,7 GB más; opcional"
          },
          {
            "Parte": "Texto en imágenes",
            "Lo que dice el desarrollador": "Apple Vision (Mac); reconocimiento de Windows (PC)"
          },
          {
            "Parte": "Modos de búsqueda",
            "Lo que dice el desarrollador": "Texto, imagen, color, elementos similares"
          },
          {
            "Parte": "Cloud AI (opcional)",
            "Lo que dice el desarrollador": "Beta; inicio de sesión, aviso, créditos; desactivada"
          },
          {
            "Parte": "Descarga",
            "Lo que dice el desarrollador": "Una vez, desde Hugging Face o un espejo"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, red y agentes",
        "content": [
          "**Según el desarrollador, los archivos, su índice y lo que generan los modelos se quedan en tu equipo, y la app no tiene analítica salvo un recuento anónimo de instalaciones de complementos, que puedes desactivar; la única excepción es la Cloud AI opcional (beta).** La política de privacidad enumera cuándo se conecta la app; PromptQuorum no inspeccionó el tráfico de red ni verificó estas afirmaciones."
        ],
        "items": [
          "Prueba y licencia: la app contacta con el desarrollador en el primer arranque y una vez por semana durante la prueba con su versión, la hora de la primera apertura y un identificador de hardware con hash; con un código envía además el código, el nombre y modelo del equipo y la versión de macOS o Windows. Según la política, no se envía nada sobre tus archivos ni sobre tu uso.",
          "Cloud AI (opcional, beta): según la política, está desactivada hasta que inicias sesión en una cuenta de Refto en la app, aceptas el aviso de Cloud AI y la activas. Según la política, entonces envía solo los elementos que eliges, a través del servidor del desarrollador, a Alibaba Cloud Model Studio: imágenes reducidas a 512 píxeles sin datos EXIF ni GPS, algunos fotogramas de vídeo, extractos breves de texto, los nombres de tus etiquetas y, si no lo desactivas, el nombre del archivo. La política añade que nunca se envían los archivos originales ni sus rutas, las cuentas de China continental usan la región de Pekín de Alibaba Cloud y las demás la de Singapur, y los análisis consumen créditos de prepago.",
          "Actualizaciones y modelos: la app lee el canal de actualizaciones una vez al día y los modelos se descargan una vez desde Hugging Face o un espejo que nombra la política.",
          "Las páginas e imágenes guardadas se descargan del sitio donde están. La extensión del navegador envía lo guardado a la app del mismo equipo y, según la política, no envía lo guardado ni el historial al desarrollador.",
          "La página de descarga exige una cuenta gratuita en la web del desarrollador, que registra inicios de sesión y descargas y, según la política, usa Google Analytics para contar visitas, con cookies solo si las aceptas. La política menciona además enlaces directos al instalador en algunos directorios de software que no requieren cuenta.",
          "Agentes: la documentación describe un servidor MCP local integrado y un comando refto, desactivados por defecto. Con el interruptor de escritura apagado, los agentes pueden leer y buscar; según la documentación, ninguna herramienta puede borrar elementos y los resultados de las herramientas nunca sobrescriben los originales.",
          "La documentación añade que cualquier programa local de tu usuario de macOS o Windows puede leer el token de la API local, y define los interruptores de permisos como protección contra cambios accidentales, no como un sandbox del sistema."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto frente a alternativas",
        "content": [
          "Estas herramientas de búsqueda de fotos y archivos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Refto",
            "Elígela si": "Quieres una biblioteca en Mac o Windows con búsqueda local",
            "Precio": "Prueba de 15 días; licencia única"
          },
          {
            "Herramienta": "[PixaFind](/es/power-local-llm/pixafind-review)",
            "Elígela si": "Quieres búsqueda de archivos por significado en Windows, Mac o Linux",
            "Precio": "Freemium; propietaria"
          },
          {
            "Herramienta": "[Media Search](/es/power-local-llm/media-search-review)",
            "Elígela si": "Quieres búsqueda gratuita en el dispositivo de archivos locales en un móvil Android",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Elígela si": "Quieres una biblioteca de fotos autoalojada con apps para iPhone y Android",
            "Precio": "Gratis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Refto es gratis?",
            "a": "Solo durante la prueba, según el desarrollador. Refto es gratis 15 días en cada equipo con todas las funciones y después necesita una licencia de pago único que la página de precios indica en $18.99 para 2 equipos o $24.99 para 3, Mac y Windows en cualquier combinación, con actualizaciones incluidas y sin suscripción. Se ofrece un reembolso completo en los 14 días siguientes a la compra. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Refto funciona sin conexión?",
            "a": "Según el desarrollador, sí, una vez descargados los modelos: la búsqueda se hace en tu equipo y solo los enlaces que guardas necesitan internet. El primer arranque requiere conexión para descargar los modelos, y la prueba o la licencia se comprueban con el desarrollador una vez por semana aproximadamente; las condiciones dicen que la app sigue funcionando hasta 30 días sin conexión tras comprobar la licencia. Cloud AI, si la activas, necesita conexión."
          },
          {
            "q": "¿Refto sube mis archivos a la nube?",
            "a": "Por defecto no, según el desarrollador: la IA se ejecuta en tu equipo y los archivos, el índice y los resultados se quedan allí. Una Cloud AI opcional (beta) puede analizar los elementos que elijas. Según la política, está desactivada hasta que inicias sesión, aceptas el aviso y la activas, usa créditos prepagados y envía copias reducidas (imágenes de 512 píxeles, fotogramas, fragmentos de texto), nunca los originales. Lee la política de privacidad antes de activarla."
          },
          {
            "q": "¿Qué idiomas puede leer en imágenes y PDF?",
            "a": "Según la documentación, Refto lee el texto de imágenes y PDF con Apple Vision en Mac y con el reconocimiento de texto de Windows en PC; el registro de cambios cita chino, inglés, japonés y coreano para Apple Vision. Desde la 0.1.0-beta.25 la interfaz ofrece, además de inglés y chino, japonés, coreano, francés, alemán, español (Latinoamérica) y portugués (Brasil). El desarrollador no indica qué idiomas cubren la voz a texto ni el reconocimiento de Windows."
          },
          {
            "q": "¿Pueden los agentes de IA usar mi biblioteca?",
            "a": "Según la documentación, sí: un servidor MCP local y el comando refto permiten que Claude Code, Codex, Cursor y otros clientes MCP busquen en la biblioteca abierta, y escriban o ejecuten herramientas solo después de que actives esos permisos. La función viene desactivada y, según la documentación, los interruptores de permisos no son un sandbox a nivel de sistema operativo."
          },
          {
            "q": "¿Funciona en Windows o en Mac con Intel?",
            "a": "Windows sí, Mac con Intel no. Refto es público como beta para Windows 10 (2004 o posterior) y 11, 64 bits (x64 y Arm64), desde la 0.1.0-beta.25 (30 de diciembre de 2026). Según el desarrollador, la grabación de pantalla, las notas de voz, las transcripciones, el borrado de fondo, la bandeja del notch (Windows tiene una bandeja superior) y la extensión de Safari son solo de Mac, y Linux no es compatible."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Refto encaja con usuarios de Mac con Apple silicon y macOS 15 o posterior, y de Windows 10 u 11, que guardan imágenes, vídeos, audios y PDF, quieren encontrarlos describiéndolos y aceptan una beta de código cerrado con licencia de pago único tras 15 días de prueba.",
          "Las reservas: es software beta ofrecido tal cual, la página de descarga pide una cuenta gratuita, no hay versión para Mac con Intel ni para Linux, la de Windows carece de algunas funciones de Mac y su instalador aún no está firmado, la prueba y la licencia se comprueban con el desarrollador cada semana aproximadamente, las afirmaciones sobre privacidad y proceso local son del propio desarrollador, la Cloud AI opcional envía al activarla copias reducidas de lo elegido a un servicio en la nube y PromptQuorum no probó la app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Refto](https://refto.one) — resumen del producto y preguntas frecuentes.",
          "[Precios](https://refto.one/app/pricing) — prueba, precios de licencia, reembolso.",
          "[Página de descarga](https://refto.one/app/download) — versión, tamaño de archivo, requisitos.",
          "[Registro de cambios](https://refto.one/app/changelog) — fechas de versiones y notas de funciones.",
          "[Política de privacidad](https://refto.one/privacy) — qué se queda en tu equipo, cuándo se conecta la app y qué envía Cloud AI.",
          "[Términos](https://refto.one/terms) — estado beta, licencia, vendedor.",
          "[Documentación de IA local y búsqueda visual](https://refto.one/app/docs/local-ai-and-search) — paquetes de modelos, modos de búsqueda y Cloud AI.",
          "[Documentación para agentes](https://refto.one/app/docs/for-agents) — servidor MCP, CLI e interruptores de permisos.",
          "[Documentación de instalación y actualizaciones](https://refto.one/app/docs/install-and-updates) — requisitos del sistema.",
          "[ActNow](https://actnow.dev) — sitio del desarrollador con sus apps locales."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de PixaFind](/es/power-local-llm/pixafind-review) — búsqueda de archivos por significado en el escritorio.",
          "[Reseña de Media Search](/es/power-local-llm/media-search-review) — búsqueda en el dispositivo de fotos, vídeo y audio en Android.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-fr.webp",
    "title": "Test de Refto : recherche par IA locale d’images, vidéos et PDF sur Mac et Windows",
    "seoTitle": "Refto : recherche IA d’images et PDF sur Mac et Windows",
    "intro": "Refto est une appli Mac et Windows de l’éditeur ActNow qui réunit images, vidéos, fichiers audio, PDF, documents et pages web dans une bibliothèque locale et les retrouve par ce qu’ils montrent et disent. Selon l’éditeur, les modèles d’IA s’exécutent par défaut sur votre ordinateur et vos fichiers, leur index et les résultats des modèles y restent, sauf si vous activez la fonction facultative Cloud AI (bêta), qui envoie des copies réduites des éléments que vous choisissez, jamais les fichiers originaux. C’est une bêta pour les Mac à puce Apple silicon et pour Windows 10 et 11 en 64 bits, avec 15 jours d’essai gratuit puis une licence payante à achat unique. Ce test couvre les modèles, la confidentialité, le prix et les limites.",
    "metaDescription": "Refto est une bêta Mac et Windows qui retrouve images, vidéos et PDF par leur contenu. Selon l’éditeur, l’IA est locale ; Cloud AI est facultatif.",
    "twitterDescription": "Test de Refto : bêta Mac et Windows qui retrouve images, vidéos, audio et PDF par leur contenu avec des modèles d’IA qui, selon l’éditeur, tournent par défaut sur votre ordinateur, avec Cloud AI facultatif. Non testé en pratique.",
    "audience": "Utilisateurs Mac et Windows qui collectent images, vidéos, audio et PDF, veulent les retrouver en les décrivant avec une IA qui tourne par défaut sur leur ordinateur et ont besoin des faits sur le prix, les modèles, la confidentialité et la bêta, y compris Cloud AI facultatif.",
    "readTime": "10 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "test refto",
      "appli bibliothèque de références mac",
      "recherche d’images sur l’appareil mac",
      "chercher pdf et vidéo par contenu mac",
      "recherche de fichiers par ia locale mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Refto est une appli en bêta pour Mac (Apple silicon, macOS 15 ou ultérieur) et Windows 10 ou 11 (64 bits) qui réunit images, vidéos, audio, PDF, documents et pages web dans une bibliothèque locale et les retrouve par ce qu’ils montrent et disent ; selon l’éditeur, les modèles d’IA tournent par défaut sur votre ordinateur et les fichiers, l’index et les résultats y restent, sauf si vous activez Cloud AI (bêta), facultatif.** Le code est fermé et, après 15 jours d’essai, l’achat est unique : 18,99 $ pour 2 ordinateurs ou 24,99 $ pour 3. La version Windows, publique depuis le 30 décembre 2026, n’a pas encore toutes les fonctions du Mac. Ce test s’appuie sur les pages et la documentation de l’éditeur, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA de Refto tourne-t-elle sur votre ordinateur ?",
        "answer": "Oui, par défaut, selon l’éditeur. La politique de confidentialité indique que les modèles qui comprennent la bibliothèque (recherche par le contenu d’une image, texte des images et PDF, paroles d’une vidéo) tournent sur votre Mac ou PC Windows, et que les fichiers, leur index et les résultats des modèles y restent. Seule exception, Cloud AI (bêta), facultatif : il est désactivé tant que vous ne vous connectez pas et ne l’activez pas, puis, selon la politique, n’envoie que les éléments que vous analysez, en copies réduites. Les transcriptions vidéo et audio ne fonctionnent pour l’instant que sur Mac.",
        "bullets": [
          "Code fermé ; 15 jours d’essai par ordinateur, puis une licence à achat unique dès 18,99 $. Cloud AI est facultatif et fonctionne avec des crédits prépayés.",
          "macOS 15 ou ultérieur sur Apple silicon, ou Windows 10 (2004 ou ultérieur) ou 11, 64 bits (x64 ou Arm64).",
          "Dernière version consultée : 0.1.0-beta.25, publiée le 30 décembre 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Refto",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’elle fait",
        "anchor": "what-is-refto"
      },
      {
        "label": "Modèles et recherche",
        "anchor": "model-packs"
      },
      {
        "label": "Confidentialité, réseau et agents",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Refto est une appli bêta pour Mac et Windows qui retrouve vos images, vidéos, audio, PDF et pages web par ce qu’ils montrent et disent, avec des modèles d’IA qui, selon l’éditeur, tournent par défaut sur votre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous rassemblez des éléments dans une bibliothèque, Refto télécharge ses modèles une fois et les indexe, et vous cherchez en décrivant un élément, en déposant une image ou en tapant des mots qu’il contient. Selon l’éditeur, rien n’est envoyé en ligne sauf si vous activez la Cloud AI facultative ; la politique de confidentialité cite les vérifications d’essai et de licence, les mises à jour, le téléchargement des modèles, la récupération des pages enregistrées, les comptages anonymes d’installations de plugins (désactivables) et la Cloud AI comme les cas où l’appli se connecte."
          }
        ],
        "items": [
          "Bêta 0.1.0-beta.25 (30 décembre 2026) pour Mac Apple silicon sous macOS 15 ou ultérieur et pour Windows 10 et 11 en 64 bits.",
          "Selon la politique, la Cloud AI facultative (bêta) est désactivée tant que vous ne vous connectez pas, n’acceptez pas un avis et ne l’activez pas ; elle consomme des crédits prépayés et n’envoie que des copies réduites des éléments choisis, pas les originaux.",
          "Code fermé ; 15 jours d’essai par ordinateur, puis une licence à achat unique affichée à 18,99 $ pour 2 ordinateurs ou 24,99 $ pour 3, Mac et Windows au choix, mises à jour incluses.",
          "Sur Mac, le pack de modèles par défaut pèse environ 1,3 Go, sur Windows environ 0,9 Go ; Windows n’a pas encore de reconnaissance vocale. Selon l’éditeur, la recherche fonctionne hors ligne une fois les modèles téléchargés.",
          "Un serveur MCP local intégré et une commande refto sont désactivés par défaut ; selon la documentation, la première écriture d’un agent demande votre autorisation, et ce n’est pas un bac à sable au niveau du système."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Refto",
        "content": [
          "**Téléchargez Refto depuis son site : un DMG pour Mac, ou un installateur ou un zip portable pour Windows.** La page de téléchargement demande de se connecter avec un compte gratuit. Selon l’éditeur, l’installateur Windows n’est pas encore signé, Windows peut donc vous avertir au premier lancement."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[refto.one](https://refto.one)"
          },
          {
            "Élément": "Téléchargement (Mac, Windows)",
            "Lien": "[Page de téléchargement](https://refto.one/app/download)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Tarifs](https://refto.one/app/pricing)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://refto.one/app/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://refto.one/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://refto.one/terms)"
          },
          {
            "Élément": "Journal des modifications",
            "Lien": "[Journal des modifications](https://refto.one/app/changelog)"
          }
        ],
        "note": "L’éditeur propose 15 jours d’essai par ordinateur avec toutes les fonctions, puis une licence à achat unique ; les conditions décrivent Refto pour Mac et Windows comme un logiciel jeune, fourni tel quel. La page de téléchargement ne dit pas si la version Mac est notariée par Apple."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Refto"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Refto": "0.1.0-beta.25 (bêta)"
          },
          {
            "Attribut": "Publiée",
            "Refto": "30 décembre 2026"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Refto": "Version du 30 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Refto": "Propriétaire, code fermé"
          },
          {
            "Attribut": "Plateforme",
            "Refto": "macOS 15+ (Apple silicon) ; Windows 10/11"
          },
          {
            "Attribut": "Essai",
            "Refto": "15 jours par ordinateur, tout inclus"
          },
          {
            "Attribut": "Prix",
            "Refto": "18,99 $ (2 ordinateurs) / 24,99 $ (3)"
          },
          {
            "Attribut": "Cloud AI",
            "Refto": "Facultative (bêta), désactivée ; crédits"
          },
          {
            "Attribut": "Éditeur",
            "Refto": "ActNow (vendu par ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "Ce que fait Refto",
        "content": [
          "**Refto réunit images, vidéos, audio, PDF, documents et pages web dans des bibliothèques sur votre Mac ou PC Windows et les retrouve par ce qu’ils montrent et disent.** Selon la documentation, vous pouvez saisir une description comme « serif typography poster », déposer une image dans la recherche pour en trouver de semblables, filtrer par couleur et chercher le texte des captures et des PDF et, sur Mac, les paroles des vidéos et des fichiers audio.",
          "La documentation décrit aussi une extension de navigateur pour Chrome, Edge, Arc, Brave, Firefox et Safari, des outils intégrés comme la compression d’images, la suppression d’arrière-plan et l’agrandissement par IA, des suggestions d’étiquettes que vous acceptez dans une file de revue IA, et la possibilité de lier les fichiers là où ils se trouvent au lieu de les copier dans la bibliothèque."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modèles et recherche",
        "content": [
          "**Sur Mac, Refto organise son IA locale en trois packs : Basic (environ 1,3 Go, par défaut), Search (environ 0,7 Go de plus, ajoute la reconnaissance vocale) et Vision (environ 1,7 Go de plus, un modèle vision-langage facultatif).** Selon la documentation, Basic utilise Apple Vision, intégré à macOS, plus un modèle d’embeddings multimodal ; l’éditeur recommande 16 Go de mémoire ou plus si vous activez le pack Search.",
          "Selon la documentation, les packs Windows s’exécutent avec llama.cpp : Basic est le modèle de recherche (environ 0,9 Go) avec la reconnaissance de texte de Windows, Vision ajoute environ 1,9 Go (davantage sur les PC de 24 Go de mémoire ou plus), et il n’y a pas encore de reconnaissance vocale. Le journal des modifications cite EmbeddingGemma 2, Qwen3.5-2B et Gemma 4 E4B pour Windows. PromptQuorum n’a ni installé ni exécuté l’appli."
        ],
        "columns": [
          "Élément",
          "Ce que dit l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Pack Basic",
            "Ce que dit l’éditeur": "Mac ~1,3 Go (Apple Vision + embeddings) ; Windows ~0,9 Go"
          },
          {
            "Élément": "Pack Search",
            "Ce que dit l’éditeur": "Environ 0,7 Go de plus ; reconnaissance vocale"
          },
          {
            "Élément": "Pack Vision",
            "Ce que dit l’éditeur": "Environ 1,7 Go de plus ; optionnel"
          },
          {
            "Élément": "Texte dans les images",
            "Ce que dit l’éditeur": "Apple Vision (Mac) ; reconnaissance Windows (PC)"
          },
          {
            "Élément": "Modes de recherche",
            "Ce que dit l’éditeur": "Texte, image, couleur, éléments proches"
          },
          {
            "Élément": "Cloud AI (facultative)",
            "Ce que dit l’éditeur": "Bêta ; connexion, avis, crédits ; désactivée par défaut"
          },
          {
            "Élément": "Téléchargement",
            "Ce que dit l’éditeur": "Une fois, depuis Hugging Face ou un miroir"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, réseau et agents",
        "content": [
          "**Selon l’éditeur, les fichiers, leur index et les résultats des modèles restent sur votre ordinateur, et l’appli n’a pas d’analyse d’audience hormis un comptage anonyme des installations de plugins, désactivable ; seule exception, Cloud AI (bêta), facultatif.** La politique de confidentialité énumère les cas où l’appli se connecte ; PromptQuorum n’a ni inspecté le trafic réseau ni vérifié ces déclarations."
        ],
        "items": [
          "Essai et licence : l’appli contacte l’éditeur au premier lancement puis environ une fois par semaine pendant l’essai avec sa version, l’heure de première ouverture et un identifiant matériel haché ; avec un code, elle envoie aussi le code, le nom et le modèle de l’ordinateur et la version de macOS ou Windows. Selon la politique, rien sur vos fichiers ni sur votre usage n’est envoyé.",
          "Cloud AI (facultative, bêta) : selon la politique, elle est désactivée tant que vous ne vous connectez pas à un compte Refto dans l’appli, n’acceptez pas l’avis Cloud AI et ne l’activez pas. Selon la politique, elle n’envoie alors que les éléments que vous choisissez, via le serveur de l’éditeur, à Alibaba Cloud Model Studio : images réduites à 512 pixels sans données EXIF ni GPS, quelques images de vidéo, de courts extraits de texte, les noms de vos étiquettes et, sauf si vous le désactivez, le nom du fichier. La politique ajoute que les fichiers originaux et leurs chemins ne sont jamais envoyés, les comptes de Chine continentale utilisent la région de Pékin d’Alibaba Cloud et les autres celle de Singapour, et les analyses consomment des crédits prépayés.",
          "Mises à jour et modèles : l’appli lit le flux de mises à jour une fois par jour, et les modèles sont téléchargés une fois depuis Hugging Face ou un miroir cité dans la politique.",
          "Les pages et images enregistrées sont récupérées depuis leur site. L’extension de navigateur envoie les enregistrements à l’appli sur le même ordinateur et, selon la politique, n’envoie ni enregistrements ni historique à l’éditeur.",
          "La page de téléchargement exige un compte gratuit sur le site de l’éditeur, qui consigne connexions et téléchargements et, selon la politique, utilise Google Analytics pour compter les pages, avec des cookies seulement après accord. La politique évoque aussi des liens directs vers l’installateur dans certains annuaires de logiciels, sans compte.",
          "Agents : la documentation décrit un serveur MCP local intégré et une commande refto, désactivés par défaut. Interrupteur d’écriture éteint, les agents peuvent lire et chercher ; selon la documentation, aucun outil ne peut supprimer d’éléments et les résultats des outils n’écrasent jamais les originaux.",
          "La documentation précise que tout programme local de votre compte macOS ou Windows peut lire le jeton de l’API locale, et présente les interrupteurs d’autorisation comme des garde-fous contre les modifications accidentelles, non comme un bac à sable du système."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto face aux alternatives",
        "content": [
          "Ces outils de recherche de photos et de fichiers figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Refto",
            "À choisir si": "Vous voulez une bibliothèque Mac ou Windows à recherche locale",
            "Prix": "Essai 15 jours ; licence unique"
          },
          {
            "Outil": "[PixaFind](/fr/power-local-llm/pixafind-review)",
            "À choisir si": "Vous voulez une recherche de fichiers par le sens sur Windows, Mac ou Linux",
            "Prix": "Freemium ; propriétaire"
          },
          {
            "Outil": "[Media Search](/fr/power-local-llm/media-search-review)",
            "À choisir si": "Vous voulez une recherche gratuite sur l’appareil dans les fichiers locaux d’un téléphone Android",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "À choisir si": "Vous voulez une photothèque auto-hébergée avec applis iPhone et Android",
            "Prix": "Gratuit ; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Refto est-elle gratuite ?",
            "a": "Seulement pendant l’essai, selon l’éditeur. Refto est gratuite 15 jours sur chaque ordinateur avec toutes les fonctions, puis nécessite une licence à achat unique que la page des tarifs indique à 18,99 $ pour 2 ordinateurs ou 24,99 $ pour 3, Mac et Windows au choix, mises à jour incluses et sans abonnement. Un remboursement complet est proposé dans les 14 jours suivant l’achat. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            "q": "Refto fonctionne-t-elle hors ligne ?",
            "a": "Selon l’éditeur, oui une fois les modèles téléchargés : la recherche s’exécute sur votre ordinateur et seuls les liens collectés nécessitent Internet. Le premier lancement demande une connexion pour télécharger les modèles, et l’essai ou la licence est vérifié environ une fois par semaine ; selon les conditions, l’appli continue de fonctionner jusqu’à 30 jours sans connexion après une vérification de licence. Cloud AI, si vous l’activez, a besoin d’une connexion."
          },
          {
            "q": "Refto envoie-t-elle mes fichiers dans le cloud ?",
            "a": "Pas par défaut, selon l’éditeur : l’IA tourne sur votre ordinateur et les fichiers, l’index et les résultats y restent. Cloud AI (bêta), facultatif, peut analyser les éléments que vous choisissez. Selon la politique, il est désactivé tant que vous ne vous connectez pas, n’acceptez pas l’avis et ne l’activez pas, fonctionne avec des crédits prépayés et envoie des copies réduites (images de 512 pixels, images de vidéo, extraits de texte), jamais les originaux. Lisez la politique de confidentialité avant de l’activer."
          },
          {
            "q": "Quelles langues peut-elle lire dans les images et les PDF ?",
            "a": "Selon la documentation, Refto lit le texte des images et des PDF avec Apple Vision sur Mac et avec la reconnaissance de texte de Windows sur PC ; le journal des modifications cite le chinois, l’anglais, le japonais et le coréen pour Apple Vision. Depuis la 0.1.0-beta.25, l’interface propose, outre l’anglais et le chinois, le japonais, le coréen, le français, l’allemand, l’espagnol (Amérique latine) et le portugais (Brésil). L’éditeur n’indique pas les langues de la reconnaissance vocale ni de celle de Windows."
          },
          {
            "q": "Des agents IA peuvent-ils utiliser ma bibliothèque ?",
            "a": "Selon la documentation, oui : un serveur MCP local et la commande refto permettent à Claude Code, Codex, Cursor et d’autres clients MCP de chercher dans la bibliothèque ouverte, et d’écrire ou d’exécuter des outils seulement après que vous avez activé ces autorisations. La fonction est désactivée par défaut et, selon la documentation, les interrupteurs d’autorisation ne sont pas un bac à sable au niveau du système."
          },
          {
            "q": "Fonctionne-t-elle sous Windows ou sur les Mac Intel ?",
            "a": "Windows oui, Mac Intel non. Refto est public en bêta pour Windows 10 (2004 ou ultérieur) et 11, 64 bits (x64 et Arm64), depuis la 0.1.0-beta.25 (30 décembre 2026). Selon l’éditeur, l’enregistrement d’écran, les mémos vocaux, les transcriptions, la suppression d’arrière-plan, l’étagère d’encoche (Windows a une étagère en haut) et l’extension Safari sont réservés au Mac, et Linux n’est pas pris en charge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Refto convient aux utilisateurs de Mac Apple silicon sous macOS 15 ou ultérieur et de Windows 10 ou 11 qui collectent images, vidéos, audio et PDF, veulent les retrouver en les décrivant et acceptent une bêta au code fermé avec licence à achat unique après 15 jours d’essai.",
          "Les réserves : c’est un logiciel bêta fourni tel quel, la page de téléchargement demande un compte gratuit, il n’existe pas de version pour Mac Intel ni Linux, la version Windows n’a pas toutes les fonctions du Mac et son installateur n’est pas encore signé, l’essai et la licence sont vérifiés environ chaque semaine, les déclarations sur la confidentialité et le traitement local sont celles de l’éditeur, Cloud AI, une fois activé, envoie des copies réduites des éléments choisis à un service cloud, et PromptQuorum n’a pas testé l’appli en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Refto](https://refto.one) — présentation du produit et FAQ.",
          "[Tarifs](https://refto.one/app/pricing) — essai, prix de la licence, remboursement.",
          "[Page de téléchargement](https://refto.one/app/download) — version, taille du fichier, prérequis.",
          "[Journal des modifications](https://refto.one/app/changelog) — dates de version et notes de fonctions.",
          "[Politique de confidentialité](https://refto.one/privacy) — ce qui reste sur votre ordinateur, quand l’appli se connecte et ce que Cloud AI envoie.",
          "[Conditions](https://refto.one/terms) — statut bêta, licence, vendeur.",
          "[Documentation IA locale et recherche visuelle](https://refto.one/app/docs/local-ai-and-search) — packs de modèles, modes de recherche et Cloud AI.",
          "[Documentation pour les agents](https://refto.one/app/docs/for-agents) — serveur MCP, CLI et interrupteurs d’autorisation.",
          "[Documentation d’installation et de mises à jour](https://refto.one/app/docs/install-and-updates) — configuration requise.",
          "[ActNow](https://actnow.dev) — site de l’éditeur présentant ses applis locales."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de PixaFind](/fr/power-local-llm/pixafind-review) — recherche de fichiers par le sens sur le poste de travail.",
          "[Test de Media Search](/fr/power-local-llm/media-search-review) — recherche sur l’appareil de photos, vidéos et audio sous Android.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-ja.webp",
    "title": "Reftoレビュー：Mac・Windowsで画像・動画・PDFを探すローカルAI検索",
    "seoTitle": "Reftoレビュー：Mac・WindowsのAI画像・PDF検索",
    "intro": "Reftoは、メーカーActNowが提供するMac・Windows向けアプリで、画像、動画、音声、PDF、文書、ウェブページを1つのローカルライブラリにまとめ、写っている内容や話している内容で探せます。メーカーによると、AIモデルは標準で手元のコンピュータ上で動作し、ファイル、そのインデックス、モデルの出力は、任意機能のCloud AI（ベータ）をオンにしない限り手元に残ります。Cloud AIは選んだアイテムの縮小コピーを送信し、元のファイルは送りません。Apple silicon搭載Macと64ビット版Windows 10・11向けのベータ版で、15日間の無料試用のあとは買い切りライセンスです。このレビューではモデル、プライバシー、価格、制限を扱います。",
    "metaDescription": "Reftoは画像・動画・PDFを内容で探すMac・Windows向けベータアプリ。メーカーによるとAIは手元で動作し、Cloud AIは任意です。価格も確認。",
    "twitterDescription": "Reftoレビュー：画像・動画・音声・PDFを内容で探すMac・Windows向けベータ。メーカーによるとAIモデルは標準で手元で動作し、Cloud AIは任意です。実機テストはしていません。",
    "audience": "画像、動画、音声、PDFを集め、標準で手元で動くAIに内容を説明して探したいMac・Windowsユーザーで、価格、モデル、プライバシー、ベータ版の状況と任意のCloud AIについて知りたい方。",
    "readTime": "10分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "refto レビュー",
      "mac 資料ライブラリ アプリ",
      "mac 端末内 画像検索",
      "mac pdf 動画 内容検索",
      "mac ローカルai ファイル検索"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ReftoはMac（Apple silicon、macOS 15以降）とWindows 10・11（64ビット）向けのベータアプリで、画像、動画、音声、PDF、文書、ウェブページをローカルライブラリに保存し、写っている内容や話している内容で探せます。メーカーによると、AIモデルは標準で手元のコンピュータ上で動作し、任意のCloud AI（ベータ）をオンにしない限り、ファイル、インデックス、出力は手元に残ります。** クローズドソースで、15日間の無料試用後は買い切り（2台$18.99、3台$24.99）です。2026年12月30日に公開されたWindows版には、Mac版の機能がまだすべて揃っていません。このレビューは実機テストではなく、メーカーのページとドキュメントに基づきます。",
    "quickAnswerTop": {
      "ja": {
        "question": "ReftoのAIは手元のコンピュータで動きますか？",
        "answer": "はい、メーカーによると標準ではそうです。プライバシーポリシーによると、ライブラリを理解するモデル（写っている内容での検索、画像やPDFの文字、動画で話された内容）はMacまたはWindows PC上で動き、ファイル、インデックス、モデルの出力はそこに残ります。唯一の例外は任意のCloud AI（ベータ）で、サインインしてオンにするまでは無効です。ポリシーによると、オンにしても送られるのは分析するアイテムの縮小コピーだけです。動画と音声の文字起こしは、今のところMacのみです。",
        "bullets": [
          "クローズドソース。1台ごとに15日間の無料試用後、$18.99からの買い切り。Cloud AIは任意で、前払いクレジットを使います。",
          "Apple silicon上のmacOS 15以降、またはWindows 10（2004以降）・11の64ビット版（x64またはArm64）。",
          "確認した最新版：0.1.0-beta.25（2026年12月30日公開）。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Reftoの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-refto"
      },
      {
        "label": "モデルと検索",
        "anchor": "model-packs"
      },
      {
        "label": "プライバシー、通信、エージェント",
        "anchor": "privacy"
      },
      {
        "label": "代替アプリ",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Reftoは、画像、動画、音声、PDF、ウェブページを内容で探せるMac・Windows向けのベータアプリです。メーカーによると、AIモデルは標準で手元のコンピュータ上で動きます。"
          },
          {
            "type": "plain-terms",
            "text": "アイテムをライブラリに集めると、Reftoがモデルを一度ダウンロードしてインデックスを作成します。アイテムの内容を説明する、画像をドロップする、中に含まれる言葉を入力するといった方法で探せます。メーカーによると、任意のCloud AIをオンにしない限り何もアップロードされず、プライバシーポリシーは、試用・ライセンスの確認、アップデート、モデルのダウンロード、保存したページの取得、プラグインのインストール数の匿名集計（オフにできます）、Cloud AIをアプリがオンラインになる場合として挙げています。"
          }
        ],
        "items": [
          "ベータ版0.1.0-beta.25（2026年12月30日）。macOS 15以降のApple silicon搭載Macと、64ビット版Windows 10・11向け。",
          "ポリシーによると、任意のCloud AI（ベータ）は、サインインして通知に同意し、オンにするまで無効です。前払いのクレジットを消費し、選んだアイテムの縮小コピーだけを送信し、元のファイルは送りません。",
          "クローズドソース。1台ごとに15日間の無料試用後、2台$18.99または3台$24.99の買い切りライセンス（MacとWindowsの組み合わせは自由、アップデート込み）。",
          "標準のモデルパックはMacで約1.3 GB、Windowsで約0.9 GBです。Windowsには音声認識がまだありません。メーカーによると、モデルを一度ダウンロードすれば検索はオフラインで動きます。",
          "内蔵のローカルMCPサーバーとreftoコマンドは初期状態でオフです。ドキュメントによると、エージェントの最初の書き込みは許可を求め、これはOSレベルのサンドボックスではありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Reftoの入手",
        "content": [
          "**ReftoはウェブサイトからMac用のDMG、またはWindows用のインストーラーかポータブルZIPをダウンロードします。** ダウンロードページでは無料アカウントへのサインインが必要です。メーカーによると、Windows版インストーラーはまだコード署名されていないため、初回にWindowsが警告することがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[refto.one](https://refto.one)"
          },
          {
            "項目": "ダウンロード（Mac・Windows）",
            "リンク": "[ダウンロードページ](https://refto.one/app/download)"
          },
          {
            "項目": "料金",
            "リンク": "[料金](https://refto.one/app/pricing)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://refto.one/app/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://refto.one/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://refto.one/terms)"
          },
          {
            "項目": "更新履歴",
            "リンク": "[更新履歴](https://refto.one/app/changelog)"
          }
        ],
        "note": "メーカーによると、1台ごとに全機能を15日間無料で試せ、その後は買い切りライセンスです。利用規約はMac版とWindows版のReftoを現状有姿で提供する開発初期のソフトウェアとしています。Mac版がAppleの公証を受けているかは、ダウンロードページに記載がありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Refto"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Refto": "0.1.0-beta.25（ベータ）"
          },
          {
            "項目": "公開日",
            "Refto": "2026年12月30日"
          },
          {
            "項目": "最終更新",
            "Refto": "リリース 2026年12月30日"
          },
          {
            "項目": "ライセンス",
            "Refto": "プロプライエタリ（クローズドソース）"
          },
          {
            "項目": "対応",
            "Refto": "macOS 15+（Apple silicon）・Windows 10/11"
          },
          {
            "項目": "試用",
            "Refto": "1台ごとに15日間、全機能"
          },
          {
            "項目": "料金",
            "Refto": "$18.99（2台）／$24.99（3台）"
          },
          {
            "項目": "Cloud AI",
            "Refto": "任意（ベータ）、初期状態はオフ、クレジット制"
          },
          {
            "項目": "メーカー",
            "Refto": "ActNow（販売元：ActionNow, LLC）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "Reftoでできること",
        "content": [
          "**ReftoはMacまたはWindows PCのライブラリに画像、動画、音声、PDF、文書、ウェブページを集め、写っている内容や話している内容で探します。** メーカーのドキュメントによると、「serif typography poster」のような説明を入力したり、検索欄に画像をドロップして似たものを探したり、色で絞り込んだり、スクリーンショットやPDF内の文字を検索できます。Macでは動画や音声で話された言葉も検索できます。",
          "ドキュメントには、Chrome、Edge、Arc、Brave、Firefox、Safari向けのブラウザ拡張機能、画像の圧縮、背景除去、AI拡大などの内蔵ツール、AIレビューのキューで承認するタグ候補、ファイルをライブラリにコピーせず元の場所のままリンクするオプションも記載されています。"
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "モデルと検索",
        "content": [
          "**Macでは、ReftoのローカルAIは3つのパックに分かれます。Basic（約1.3 GB、標準）、Search（約0.7 GB追加、音声認識を追加）、Vision（約1.7 GB追加、任意の視覚言語モデル）です。** ドキュメントによると、BasicはmacOS内蔵のApple Visionとマルチモーダル埋め込みモデルを使います。Searchパックを有効にする場合、メーカーは16 GB以上のメモリを推奨しています。",
          "ドキュメントによると、Windowsのパックはllama.cppで動きます。Basicは検索モデル（約0.9 GB）とWindows内蔵の文字認識、Visionは約1.9 GBの追加（メモリ24 GB以上のPCではより大きいモデル）で、音声認識はまだありません。更新履歴にはWindows向けにEmbeddingGemma 2、Qwen3.5-2B、Gemma 4 E4Bが挙げられています。PromptQuorumはアプリをインストールも実行もしていません。"
        ],
        "columns": [
          "項目",
          "メーカーの説明"
        ],
        "rows": [
          {
            "項目": "Basicパック",
            "メーカーの説明": "Mac約1.3 GB（Apple Vision＋埋め込み）、Windows約0.9 GB"
          },
          {
            "項目": "Searchパック",
            "メーカーの説明": "約0.7 GB追加、音声認識"
          },
          {
            "項目": "Visionパック",
            "メーカーの説明": "約1.7 GB追加、オプション"
          },
          {
            "項目": "画像内の文字",
            "メーカーの説明": "Apple Vision（Mac）、Windowsの文字認識（PC）"
          },
          {
            "項目": "検索方法",
            "メーカーの説明": "文章、画像、色、類似アイテム"
          },
          {
            "項目": "Cloud AI（任意）",
            "メーカーの説明": "ベータ。サインイン、通知、クレジット。初期状態はオフ"
          },
          {
            "項目": "ダウンロード",
            "メーカーの説明": "一度だけ、Hugging Faceまたはミラー"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー、通信、エージェント",
        "content": [
          "**メーカーによると、ファイル、インデックス、モデルの出力は手元のコンピュータに残り、アプリの解析はオフにできる匿名のプラグインインストール数の集計だけです。唯一の例外は任意のCloud AI（ベータ）です。** プライバシーポリシーにはアプリがオンラインになる場面が列挙されています。PromptQuorumは通信を調べておらず、これらの記述を検証していません。"
        ],
        "items": [
          "試用とライセンス：アプリは初回起動時と試用中は週1回ほど、アプリのバージョン、初回起動日時、ハッシュ化したハードウェア識別子を送ります。コードを使う場合はコード、コンピュータの名前とモデル、macOSまたはWindowsのバージョンも送ります。ポリシーによると、ファイルや使い方に関する情報は送られません。",
          "Cloud AI（任意、ベータ）：ポリシーによると、アプリでReftoアカウントにサインインし、Cloud AIの通知に同意してオンにするまでは無効です。ポリシーによると、オンにすると選んだアイテムだけがメーカーのサーバー経由でAlibaba Cloud Model Studioに送られます。送られるのは、EXIFとGPSの情報を除いて長辺512ピクセルに縮小した画像、動画の数フレーム、短いテキスト抜粋、タグ名、そして（オフにしない限り）ファイル名です。ポリシーによると、元のファイルとファイルパスは送られず、中国本土のアカウントはAlibaba Cloudの北京リージョン、それ以外はシンガポールリージョンを使い、解析には前払いのクレジットを消費します。",
          "アップデートとモデル：アプリは1日1回アップデートフィードを確認し、モデルはHugging Faceまたはポリシーに記載のミラーから一度だけダウンロードされます。",
          "保存したウェブページや画像は、それがあるサイトから取得されます。ブラウザ拡張機能は保存内容を同じコンピュータ上のアプリに送ります。ポリシーによると、保存内容や閲覧履歴はメーカーに送りません。",
          "ダウンロードページにはメーカーのサイトの無料アカウントが必要です。サイトはサインインとダウンロードを記録し、ポリシーによるとページ閲覧の集計にGoogle Analyticsを使います（Cookieは同意後のみ）。ポリシーには、一部のソフトウェア紹介サイトにはアカウント不要の直接ダウンロードリンクがあるとも記されています。",
          "エージェント：ドキュメントには内蔵のローカルMCPサーバーとreftoコマンドが記載されており、初期状態はオフです。書き込みスイッチがオフの間、エージェントは読み取りと検索ができ、ドキュメントによると、アイテムを削除できるツールはなく、ツールの結果が元のファイルを上書きすることもありません。",
          "ドキュメントは、macOSまたはWindowsのユーザーアカウントで動く任意のローカルプログラムがローカルAPIトークンを読めると補足し、権限スイッチは誤操作を防ぐためのもので、OSレベルのサンドボックスではないとしています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reftoと代替アプリの比較",
        "content": [
          "次の写真・ファイル検索ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている人",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Refto",
            "向いている人": "ローカル検索できるMac・Windowsのライブラリがほしい",
            "料金": "15日間試用、買い切り"
          },
          {
            "ツール": "[PixaFind](/ja/power-local-llm/pixafind-review)",
            "向いている人": "Windows、Mac、Linuxで意味によるファイル検索がほしい人",
            "料金": "フリーミアム、プロプライエタリ"
          },
          {
            "ツール": "[Media Search](/ja/power-local-llm/media-search-review)",
            "向いている人": "Androidスマートフォンのローカルファイルを無料で端末内検索したい人",
            "料金": "無料、Apache-2.0"
          },
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "向いている人": "iPhone・Androidアプリ付きのセルフホスト写真ライブラリがほしい人",
            "料金": "無料、AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Reftoは無料ですか？",
            "a": "メーカーによると、無料なのは試用期間のみです。1台ごとに全機能を15日間無料で使え、その後は料金ページに2台$18.99または3台$24.99と記載された買い切りライセンスが必要です。MacとWindowsは自由に組み合わせられ、アップデート込みでサブスクリプションはありません。購入後14日以内なら全額返金が受けられます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "Reftoはオフラインで使えますか？",
            "a": "メーカーによると、モデルをダウンロードすれば使えます。検索は手元のコンピュータで動き、インターネットが必要なのは収集するリンクだけです。初回はモデルのダウンロードに接続が必要で、試用やライセンスは週1回ほどメーカーに確認されます。利用規約によると、ライセンス確認後は接続なしで最長30日間動作します。Cloud AIをオンにする場合は接続が必要です。"
          },
          {
            "q": "Reftoはファイルをクラウドにアップロードしますか？",
            "a": "メーカーによると、標準ではしません。AIは手元のコンピュータで動き、ファイル、インデックス、出力はそこに残ります。任意のCloud AI（ベータ）は選んだアイテムを分析できます。ポリシーによると、サインインして注意事項に同意し、オンにするまでは無効で、前払いクレジットを使い、縮小コピー（512ピクセルの画像、動画フレーム、テキストの抜粋）を送り、元のファイルは送りません。オンにする前にプライバシーポリシーを読んでください。"
          },
          {
            "q": "画像やPDFの中の日本語は読み取れますか？",
            "a": "ドキュメントによると、画像やPDFの文字はMacではApple Vision、PCではWindows内蔵の文字認識で読み取ります。更新履歴はApple Visionの対応言語として中国語、英語、日本語、韓国語を挙げています。0.1.0-beta.25以降、アプリの表示は英語と中国語に加え、日本語、韓国語、フランス語、ドイツ語、スペイン語（ラテンアメリカ）、ポルトガル語（ブラジル）に対応しています。音声認識モデルやWindowsの文字認識が対応する言語は、メーカーから示されていません。"
          },
          {
            "q": "AIエージェントは自分のライブラリを使えますか？",
            "a": "ドキュメントによると使えます。ローカルMCPサーバーとreftoコマンドにより、Claude Code、Codex、CursorなどのMCPクライアントが開いているライブラリを検索でき、書き込みやツールの実行は、ユーザーがその権限をオンにした場合に限られます。この機能は初期状態でオフで、ドキュメントによると権限スイッチはOSレベルのサンドボックスではありません。"
          },
          {
            "q": "WindowsやIntel Macで動きますか？",
            "a": "Windowsでは動き、Intel Macでは動きません。Reftoは0.1.0-beta.25（2026年12月30日）から、Windows 10（2004以降）と11の64ビット版（x64とArm64）向けにベータ版として一般公開されています。メーカーによると、画面録画、ボイスメモ、文字起こし、背景削除、ノッチの棚（Windowsは画面上部の棚）、Safari拡張機能はMacのみで、Linuxには対応していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Reftoは、画像、動画、音声、PDFを集めて説明で探したい、macOS 15以降のApple silicon搭載MacとWindows 10・11のユーザーで、15日間の試用後に買い切りライセンスを購入するクローズドソースのベータ版を受け入れられる方に向いています。",
          "留意点：現状有姿で提供されるベータ版です。ダウンロードページでは無料アカウントが必要で、Intel MacとLinux向けはありません。Windows版はMacの一部機能がなく、インストーラーはまだコード署名されていません。試用とライセンスの確認は週1回ほどメーカーと通信します。プライバシーとローカル処理の記述はメーカー自身のものです。任意のCloud AIはオンにすると選んだアイテムの縮小コピーをクラウドサービスに送ります。PromptQuorumは実機テストをしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Reftoのウェブサイト](https://refto.one) — 製品概要とFAQ。",
          "[料金](https://refto.one/app/pricing) — 試用、ライセンス価格、返金。",
          "[ダウンロードページ](https://refto.one/app/download) — バージョン、ファイルサイズ、動作条件。",
          "[更新履歴](https://refto.one/app/changelog) — リリース日と機能の説明。",
          "[プライバシーポリシー](https://refto.one/privacy) — 手元に残るもの、アプリがオンラインになる場面、Cloud AIが送る内容。",
          "[利用規約](https://refto.one/terms) — ベータ版の位置づけ、ライセンス、販売元。",
          "[ローカルAIとビジュアル検索のドキュメント](https://refto.one/app/docs/local-ai-and-search) — モデルパック、検索方法、Cloud AI。",
          "[エージェント向けドキュメント](https://refto.one/app/docs/for-agents) — MCPサーバー、CLI、権限スイッチ。",
          "[インストールとアップデートのドキュメント](https://refto.one/app/docs/install-and-updates) — システム要件。",
          "[ActNow](https://actnow.dev) — ローカル処理のアプリを紹介するメーカーのサイト。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PixaFindレビュー](/ja/power-local-llm/pixafind-review) — デスクトップで意味によるファイル検索。",
          "[Media Searchレビュー](/ja/power-local-llm/media-search-review) — Androidで写真・動画・音声を端末内検索。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-zh.webp",
    "title": "Refto 评测：Mac 和 Windows 上的图片、视频与 PDF 本地 AI 搜索",
    "seoTitle": "Refto 评测：Mac 和 Windows 的 AI 图片与 PDF 搜索",
    "intro": "Refto 是开发方 ActNow 推出的 Mac 和 Windows 应用，把图片、视频、音频、PDF、文档和网页集中在一个本地资源库中，按内容（画面和语音）查找。据开发方介绍，AI 模型默认在你的电脑上运行，文件、索引和模型输出会留在本机，除非你开启可选的 Cloud AI（测试版）；它会发送你所选项目的缩小副本，从不发送原始文件。它是面向 Apple 芯片 Mac 和 64 位 Windows 10、11 的测试版，提供 15 天免费试用，之后为一次性付费授权。本文涵盖模型、隐私、价格和限制。",
    "metaDescription": "Refto 是按内容查找图片、视频和 PDF 的 Mac 与 Windows 测试版应用。据开发方介绍，AI 在本机运行，Cloud AI 为可选项。已核对价格。",
    "twitterDescription": "Refto 评测：按内容查找图片、视频、音频和 PDF 的 Mac 与 Windows 测试版。据开发方介绍，AI 模型默认在本机运行，Cloud AI 可选。未经实际测试。",
    "audience": "收藏图片、视频、音频和 PDF、希望用默认在本机运行的 AI 按描述查找，并需要了解价格、模型、隐私、测试版状态及可选 Cloud AI 的 Mac 和 Windows 用户。",
    "readTime": "阅读约10分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "refto 评测",
      "mac 参考资料库应用",
      "mac 本机图片搜索",
      "mac 按内容搜索 pdf 和视频",
      "mac 本地 ai 文件搜索"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Refto 是面向 Mac（Apple 芯片，macOS 15 或更高版本）和 Windows 10/11（64 位）的测试版应用，把图片、视频、音频、PDF、文档和网页保存在本地资源库中，按画面和语音内容查找；据开发方介绍，AI 模型默认在你的电脑上运行，除非开启可选的 Cloud AI（测试版），文件、索引和模型输出都留在本机。** 它是闭源软件，15 天免费试用后一次性购买：2 台电脑 $18.99，3 台 $24.99。Windows 版自 2026 年 12 月 30 日公开，尚未具备 Mac 版的全部功能。本文依据开发方的页面和文档，未经实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Refto 的 AI 在你的电脑上运行吗？",
        "answer": "是的，据开发方介绍默认如此。隐私政策称，理解资源库的模型（按图片内容搜索、图片和 PDF 中的文字、视频中的语音）在你的 Mac 或 Windows 电脑上运行，文件、索引和模型结果都留在本机。唯一例外是可选的 Cloud AI（测试版）：在你登录并开启之前它一直关闭；据政策，开启后也只发送你要分析的项目的缩小副本。视频和音频转写目前仅 Mac 支持。",
        "bullets": [
          "闭源；每台电脑 15 天免费试用，之后一次性授权 $18.99 起。Cloud AI 为可选项，使用预付额度。",
          "Apple 芯片上的 macOS 15 或更高版本，或 64 位（x64 或 Arm64）Windows 10（2004 及以上）/11。",
          "已读到的最新版本：0.1.0-beta.25，2026年12月30日发布。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Refto",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-refto"
      },
      {
        "label": "模型与搜索",
        "anchor": "model-packs"
      },
      {
        "label": "隐私、网络与智能体",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Refto 是 Mac 和 Windows 测试版应用，按画面和语音内容查找图片、视频、音频、PDF 和网页；据开发方介绍，AI 模型默认在你的电脑上运行。"
          },
          {
            "type": "plain-terms",
            "text": "你把内容收集到资源库中，Refto 一次性下载模型并建立索引；你可以描述内容、拖入图片或输入其中出现的文字来搜索。据开发方介绍，除非你开启可选的 Cloud AI，否则不会上传任何内容；隐私政策把试用与授权检查、更新、下载模型、获取你保存的网页、可关闭的插件安装匿名计数以及 Cloud AI 列为应用联网的情形。"
          }
        ],
        "items": [
          "测试版 0.1.0-beta.25（2026年12月30日），适用于 macOS 15 及以上的 Apple 芯片 Mac 和 64 位 Windows 10、11。",
          "政策称，可选的 Cloud AI（测试版）在你登录、接受提示并开启之前保持关闭；它消耗预付积分，只发送所选项目的缩小副本，不发送原件。",
          "闭源；每台电脑 15 天免费试用，之后一次性授权：2 台 $18.99 或 3 台 $24.99，Mac 与 Windows 任意组合，含更新。",
          "默认模型包在 Mac 上约 1.3 GB，在 Windows 上约 0.9 GB；Windows 尚无语音转文字。开发方称模型下载后可离线搜索。",
          "内置的本地 MCP 服务器和 refto 命令默认关闭；文档称智能体首次写入会征求你的许可，且这不是操作系统级沙盒。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Refto",
        "content": [
          "**从官网下载 Refto：Mac 用 DMG，Windows 用安装程序或便携版 zip。** 下载页要求用免费账号登录。开发方称 Windows 安装程序尚未进行代码签名，首次运行时 Windows 可能发出警告。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[refto.one](https://refto.one)"
          },
          {
            "项目": "下载（Mac、Windows）",
            "链接": "[下载页](https://refto.one/app/download)"
          },
          {
            "项目": "价格",
            "链接": "[价格](https://refto.one/app/pricing)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://refto.one/app/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://refto.one/privacy)"
          },
          {
            "项目": "条款",
            "链接": "[条款](https://refto.one/terms)"
          },
          {
            "项目": "更新日志",
            "链接": "[更新日志](https://refto.one/app/changelog)"
          }
        ],
        "note": "开发方提供每台电脑 15 天全功能试用，之后为一次性授权；条款称 Mac 和 Windows 版 Refto 是按现状提供的早期软件。下载页没有说明 Mac 版是否经过 Apple 公证。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Refto"
        ],
        "rows": [
          {
            "属性": "版本",
            "Refto": "0.1.0-beta.25（测试版）"
          },
          {
            "属性": "发布日期",
            "Refto": "2026年12月30日"
          },
          {
            "属性": "最后更新",
            "Refto": "2026年12月30日发布"
          },
          {
            "属性": "许可证",
            "Refto": "专有，闭源"
          },
          {
            "属性": "平台",
            "Refto": "macOS 15+（Apple 芯片）；Windows 10/11"
          },
          {
            "属性": "试用",
            "Refto": "每台电脑 15 天，全部功能"
          },
          {
            "属性": "价格",
            "Refto": "$18.99（2 台）/ $24.99（3 台）"
          },
          {
            "属性": "Cloud AI",
            "Refto": "可选（测试版），默认关闭；消耗积分"
          },
          {
            "属性": "开发方",
            "Refto": "ActNow（销售方 ActionNow, LLC）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "Refto 的功能",
        "content": [
          "**Refto 把图片、视频、音频、PDF、文档和网页收进 Mac 或 Windows 电脑上的资源库，按画面和语音内容查找。** 据开发方文档，你可以输入“serif typography poster”这样的描述，把图片拖进搜索框找相似项，按颜色筛选，并搜索截图和 PDF 中的文字；在 Mac 上还能搜索视频和音频中的语音。",
          "文档还介绍了适用于 Chrome、Edge、Arc、Brave、Firefox 和 Safari 的浏览器扩展，图片压缩、去除背景和 AI 放大等内置工具，在 AI 审阅队列中确认的标签建议，以及把文件链接在原位置而不复制进资源库的选项。"
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "模型与搜索",
        "content": [
          "**在 Mac 上，Refto 的本地 AI 分为三个模型包：Basic（约 1.3 GB，默认）、Search（再加约 0.7 GB，增加语音转文字）和 Vision（再加约 1.7 GB，可选的视觉语言模型）。** 据文档，Basic 使用 macOS 内置的 Apple Vision 和一个多模态嵌入模型；启用 Search 包时开发方建议 16 GB 或更多内存。",
          "据文档，Windows 模型包通过 llama.cpp 运行：Basic 是搜索模型（约 0.9 GB）加 Windows 内置文字识别，Vision 再加约 1.9 GB（内存 24 GB 及以上的电脑使用更大的模型），目前还没有语音转文字。更新日志为 Windows 列出 EmbeddingGemma 2、Qwen3.5-2B 和 Gemma 4 E4B。PromptQuorum 未安装或运行该应用。"
        ],
        "columns": [
          "部分",
          "开发方的说法"
        ],
        "rows": [
          {
            "部分": "Basic 包",
            "开发方的说法": "Mac 约 1.3 GB（Apple Vision + 嵌入模型）；Windows 约 0.9 GB"
          },
          {
            "部分": "Search 包",
            "开发方的说法": "再增加约 0.7 GB；语音转文字"
          },
          {
            "部分": "Vision 包",
            "开发方的说法": "再增加约 1.7 GB；可选"
          },
          {
            "部分": "图片中的文字",
            "开发方的说法": "Apple Vision（Mac）；Windows 文字识别（PC）"
          },
          {
            "部分": "搜索方式",
            "开发方的说法": "文字、图片、颜色、相似项"
          },
          {
            "部分": "Cloud AI（可选）",
            "开发方的说法": "测试版；需登录、提示和积分；默认关闭"
          },
          {
            "部分": "下载",
            "开发方的说法": "一次，来自 Hugging Face 或镜像"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、网络与智能体",
        "content": [
          "**据开发方介绍，文件、索引和模型结果都留在你的电脑上，应用除可关闭的匿名插件安装统计外没有任何分析功能；唯一例外是可选的 Cloud AI（测试版）。** 隐私政策列出了应用联网的情形；PromptQuorum 未检查网络流量，也未核实这些说法。"
        ],
        "items": [
          "试用与授权：应用在首次启动时以及试用期间大约每周联系开发方一次，发送应用版本、首次打开时间和经哈希处理的硬件标识；使用授权码时还会发送授权码、电脑名称和型号以及 macOS 或 Windows 版本。政策称不会发送关于你的文件或使用方式的任何信息。",
          "Cloud AI（可选，测试版）：政策称，在你于应用中登录 Refto 账户、接受 Cloud AI 提示并开启之前，它一直关闭。政策称，开启后只有你选择的项目会经由开发方的服务器发送到 Alibaba Cloud Model Studio：去除 EXIF 和 GPS 信息、长边缩小到 512 像素的图片，少量视频帧，简短的文本摘录，你的标签名称，以及（除非你关闭）文件名。政策还称，原始文件和文件路径从不发送，中国大陆账户使用阿里云北京区域，其他账户使用新加坡区域，分析会消耗预付积分。",
          "更新与模型：应用每天读取一次更新源，模型只从 Hugging Face 或政策中提到的镜像下载一次。",
          "保存的网页和图片从其所在网站获取。浏览器扩展把保存内容发送给同一台电脑上的应用；政策称它不会把保存内容或浏览历史发给开发方。",
          "下载页需要开发方网站的免费账号；网站会记录登录和下载，并按政策使用 Google Analytics 统计页面访问，仅在你同意后使用 Cookie。政策还提到部分软件目录中有无需账号的安装程序直链。",
          "智能体：文档介绍了内置的本地 MCP 服务器和 refto 命令，默认关闭。写入开关关闭时，智能体只能读取和搜索；文档称没有任何工具可以删除项目，工具的结果也不会覆盖原文件。",
          "文档补充说，你的 macOS 或 Windows 用户账户下的任何本地程序都能读取本地 API 令牌；权限开关只是防止误操作的保护，而非操作系统级沙盒。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto 与替代方案",
        "content": [
          "以下照片和文件搜索工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "Refto",
            "适合在以下情况选择": "需要带本地搜索的 Mac 或 Windows 资源库",
            "价格": "试用 15 天；一次性授权"
          },
          {
            "工具": "[PixaFind](/zh/power-local-llm/pixafind-review)",
            "适合在以下情况选择": "想在 Windows、Mac 或 Linux 上按含义搜索文件",
            "价格": "免费增值；专有"
          },
          {
            "工具": "[Media Search](/zh/power-local-llm/media-search-review)",
            "适合在以下情况选择": "想在 Android 手机上免费本机搜索本地文件",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "适合在以下情况选择": "想要带 iPhone 和 Android 应用的自托管照片库",
            "价格": "免费；AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Refto 免费吗？",
            "a": "据开发方介绍，仅试用期免费。每台电脑可免费试用 15 天并使用全部功能，之后需要一次性授权，价格页标价 2 台 $18.99 或 3 台 $24.99，Mac 与 Windows 任意组合，含更新，无订阅。购买后 14 天内可全额退款。价格以美元计。"
          },
          {
            "q": "Refto 可以离线使用吗？",
            "a": "据开发方介绍，模型下载后可以。搜索在你的电脑上运行，只有收藏的链接需要联网。首次启动需联网下载模型，试用或授权大约每周向开发方核验一次；条款称授权核验后应用最长可离线运行 30 天。开启 Cloud AI 时需要联网。"
          },
          {
            "q": "Refto 会把我的文件上传到云端吗？",
            "a": "据开发方介绍，默认不会：AI 在你的电脑上运行，文件、索引和结果都留在本机。可选的 Cloud AI（测试版）可分析你所选的项目。据政策，在你登录、接受提示并开启之前它一直关闭；它使用预付额度，发送缩小副本（512 像素图片、视频帧、文本摘录），从不发送原文件。开启前请阅读隐私政策。"
          },
          {
            "q": "它能读取图片和 PDF 中的哪些语言？",
            "a": "据文档，Refto 在 Mac 上用 Apple Vision、在 PC 上用 Windows 内置文字识别读取图片和 PDF 中的文字；更新日志为 Apple Vision 列出中文、英文、日文和韩文。自 0.1.0-beta.25 起，界面除英文和中文外还提供日语、韩语、法语、德语、西班牙语（拉丁美洲）和葡萄牙语（巴西）。开发方没有说明语音转文字模型或 Windows 文字识别支持哪些语言。"
          },
          {
            "q": "AI 智能体可以使用我的资源库吗？",
            "a": "据文档，可以：本地 MCP 服务器和 refto 命令让 Claude Code、Codex、Cursor 等 MCP 客户端搜索已打开的资源库，只有在你开启相应权限后才能写入或运行工具。该功能默认关闭，文档称权限开关不是操作系统级沙盒。"
          },
          {
            "q": "能在 Windows 或 Intel Mac 上运行吗？",
            "a": "可在 Windows 上运行，Intel Mac 不行。自 0.1.0-beta.25（2026年12月30日）起，Refto 面向 64 位（x64 和 Arm64）Windows 10（2004 及以上）和 11 公开测试。开发方称屏幕录制、语音备忘录、转写、背景移除、刘海收纳架（Windows 为顶部收纳架）和 Safari 扩展仅限 Mac，且不支持 Linux。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Refto 适合使用 macOS 15 及以上 Apple 芯片 Mac 或 Windows 10/11、收藏图片、视频、音频和 PDF、想按描述查找，并能接受闭源测试版及 15 天试用后一次性授权的用户。",
          "需要注意：它是按现状提供的测试版软件；下载页要求免费账号；没有 Intel Mac 或 Linux 版本；Windows 版缺少部分 Mac 功能，安装程序尚未代码签名；试用和授权大约每周与开发方核验一次；隐私和本地处理的说法出自开发方本身；可选的 Cloud AI 开启后会把所选项目的缩小副本发送到云服务；PromptQuorum 未实际测试过该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Refto 网站](https://refto.one) — 产品概述与常见问题。",
          "[价格](https://refto.one/app/pricing) — 试用、授权价格、退款。",
          "[下载页](https://refto.one/app/download) — 版本、文件大小、系统要求。",
          "[更新日志](https://refto.one/app/changelog) — 发布日期与功能说明。",
          "[隐私政策](https://refto.one/privacy) — 哪些内容留在你的电脑上、应用何时联网以及 Cloud AI 发送什么。",
          "[条款](https://refto.one/terms) — 测试版状态、授权、销售方。",
          "[本地 AI 与视觉搜索文档](https://refto.one/app/docs/local-ai-and-search) — 模型包、搜索方式与 Cloud AI。",
          "[智能体文档](https://refto.one/app/docs/for-agents) — MCP 服务器、命令行与权限开关。",
          "[安装与更新文档](https://refto.one/app/docs/install-and-updates) — 系统要求。",
          "[ActNow](https://actnow.dev) — 介绍其本地优先应用的开发方网站。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PixaFind 评测](/zh/power-local-llm/pixafind-review) — 桌面上按含义搜索文件。",
          "[Media Search 评测](/zh/power-local-llm/media-search-review) — 在 Android 上本机搜索照片、视频和音频。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-pt.webp",
    "title": "Análise do Refto: busca com IA local de imagens, vídeos e PDFs no Mac e Windows",
    "seoTitle": "Refto: busca por IA de imagens e PDFs no Mac e Windows",
    "intro": "O Refto é um app para Mac e Windows do desenvolvedor ActNow que reúne imagens, vídeos, áudios, PDFs, documentos e páginas da web em uma biblioteca local e os encontra pelo que mostram e dizem. Segundo o desenvolvedor, os modelos de IA rodam por padrão no seu computador e seus arquivos, o índice deles e o resultado dos modelos ficam lá, a menos que você ative o recurso opcional Cloud AI (beta), que envia cópias reduzidas dos itens que você escolhe, nunca os arquivos originais. É uma versão beta para Macs com Apple silicon e para Windows 10 e 11 de 64 bits, com 15 dias de teste gratuito e uma licença paga única. Esta análise cobre modelos, privacidade, preço e limites.",
    "metaDescription": "O Refto é um beta para Mac e Windows que acha imagens, vídeos e PDFs pelo conteúdo. Segundo o desenvolvedor, a IA é local; Cloud AI é opcional.",
    "twitterDescription": "Análise do Refto: beta para Mac e Windows que encontra imagens, vídeos, áudios e PDFs pelo conteúdo com modelos de IA que, segundo o desenvolvedor, rodam por padrão no seu computador, com Cloud AI opcional. Sem teste prático.",
    "audience": "Usuários de Mac e Windows que guardam imagens, vídeos, áudios e PDFs, querem encontrá-los descrevendo-os com uma IA que roda por padrão no próprio computador e precisam dos fatos sobre preço, modelos, privacidade e beta, incluindo a Cloud AI opcional.",
    "readTime": "10 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "análise refto",
      "app biblioteca de referências mac",
      "busca de imagens no dispositivo mac",
      "buscar pdf e vídeo por conteúdo mac",
      "busca de arquivos com ia local mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Refto é um app beta para Mac (Apple silicon, macOS 15 ou posterior) e Windows 10 ou 11 (64 bits) que guarda imagens, vídeos, áudios, PDFs, documentos e páginas da web em uma biblioteca local e os encontra pelo que mostram e dizem; segundo o desenvolvedor, os modelos de IA rodam por padrão no seu computador e arquivos, índice e resultados ficam lá, a menos que você ative a Cloud AI opcional (beta).** O código é fechado e, após 15 dias de teste, a compra é única: US$ 18,99 para 2 computadores ou US$ 24,99 para 3. O Windows, público desde 30 de dezembro de 2026, ainda não tem todos os recursos do Mac. Esta análise se baseia nas páginas e na documentação do desenvolvedor, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "A IA do Refto roda no seu computador?",
        "answer": "Sim, por padrão, segundo o desenvolvedor. A política de privacidade diz que os modelos que entendem a biblioteca (busca pelo que a imagem mostra, texto em imagens e PDFs, o que é dito em um vídeo) rodam no seu Mac ou PC com Windows, e que os arquivos, o índice e o resultado dos modelos ficam lá. A única exceção é a Cloud AI opcional (beta): ela fica desligada até você entrar na conta e ativá-la e, segundo a política, envia apenas os itens que você analisa, como cópias reduzidas. Transcrições de vídeo e áudio funcionam por enquanto só no Mac.",
        "bullets": [
          "Código fechado; 15 dias de teste em cada computador e depois licença única a partir de US$ 18,99. Cloud AI é opcional e usa créditos pré-pagos.",
          "macOS 15 ou posterior em Apple silicon, ou Windows 10 (2004 ou posterior) ou 11, 64 bits (x64 ou Arm64).",
          "Versão mais recente lida: 0.1.0-beta.25, publicada em 30 de dezembro de 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Refto",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-refto"
      },
      {
        "label": "Modelos e busca",
        "anchor": "model-packs"
      },
      {
        "label": "Privacidade, rede e agentes",
        "anchor": "privacy"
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
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Refto é um app beta para Mac e Windows que encontra imagens, vídeos, áudios, PDFs e páginas da web pelo que mostram e dizem, com modelos de IA que, segundo o desenvolvedor, rodam por padrão no seu computador."
          },
          {
            "type": "plain-terms",
            "text": "Você reúne itens em uma biblioteca, o Refto baixa seus modelos uma vez e os indexa, e você busca descrevendo um item, soltando uma imagem ou digitando palavras que aparecem nele. Segundo o desenvolvedor, nada é enviado, a menos que você ative o Cloud AI opcional; a política de privacidade cita as verificações de teste e licença, as atualizações, o download de modelos, a obtenção das páginas que você salva, as contagens anônimas de instalações de plugins (que você pode desativar) e o Cloud AI como os casos em que o app se conecta."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.25 (30 de dezembro de 2026) para Macs Apple silicon com macOS 15 ou posterior e para Windows 10 e 11 de 64 bits.",
          "Segundo a política, o Cloud AI opcional (beta) fica desativado até você entrar na conta, aceitar um aviso e ativá-lo; ele consome créditos pré-pagos e envia apenas cópias reduzidas dos itens escolhidos, não os originais.",
          "Código fechado; 15 dias de teste em cada computador e depois licença única por US$ 18,99 (2 computadores) ou US$ 24,99 (3), em qualquer combinação de Mac e Windows, com atualizações.",
          "No Mac o pacote padrão de modelos tem cerca de 1,3 GB; no Windows, cerca de 0,9 GB, e ainda sem fala para texto. Segundo o desenvolvedor, a busca funciona offline depois de baixar os modelos.",
          "Um servidor MCP local integrado e um comando refto vêm desativados; segundo a documentação, a primeira gravação de um agente pede sua permissão e isso não é um sandbox no nível do sistema operacional."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Refto",
        "content": [
          "**Baixe o Refto no site: um DMG para Mac, ou um instalador ou zip portátil para Windows.** A página de download pede login com uma conta gratuita. Segundo o desenvolvedor, o instalador do Windows ainda não é assinado, então o Windows pode avisar na primeira vez."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[refto.one](https://refto.one)"
          },
          {
            "Item": "Download (Mac, Windows)",
            "Link": "[Página de download](https://refto.one/app/download)"
          },
          {
            "Item": "Preços",
            "Link": "[Preços](https://refto.one/app/pricing)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://refto.one/app/docs)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://refto.one/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://refto.one/terms)"
          },
          {
            "Item": "Registro de alterações",
            "Link": "[Registro de alterações](https://refto.one/app/changelog)"
          }
        ],
        "note": "O desenvolvedor oferece 15 dias de teste em cada computador com todos os recursos e depois licença única; os termos descrevem o Refto para Mac e Windows como software inicial, fornecido no estado em que está. A página de download não informa se a versão de Mac é notarizada pela Apple."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Refto"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Refto": "0.1.0-beta.25 (beta)"
          },
          {
            "Atributo": "Publicada",
            "Refto": "30 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Refto": "Versão de 30 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Refto": "Proprietária, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Refto": "macOS 15+ (Apple silicon); Windows 10/11"
          },
          {
            "Atributo": "Teste",
            "Refto": "15 dias por computador, tudo incluído"
          },
          {
            "Atributo": "Preço",
            "Refto": "US$ 18,99 (2 computadores) / US$ 24,99 (3)"
          },
          {
            "Atributo": "Cloud AI",
            "Refto": "Opcional (beta), desativado; usa créditos"
          },
          {
            "Atributo": "Desenvolvedor",
            "Refto": "ActNow (vendido pela ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "O que o Refto faz",
        "content": [
          "**O Refto reúne imagens, vídeos, áudios, PDFs, documentos e páginas da web em bibliotecas no seu Mac ou PC com Windows e os encontra pelo que mostram e dizem.** Segundo a documentação, você pode digitar uma descrição como \"serif typography poster\", soltar uma imagem na busca para achar parecidas, filtrar por cor e buscar o texto de capturas de tela e PDFs e, no Mac, as falas de vídeos e áudios.",
          "A documentação descreve também uma extensão de navegador para Chrome, Edge, Arc, Brave, Firefox e Safari, ferramentas integradas como compressão de imagens, remoção de fundo e ampliação com IA, sugestões de tags que você aceita em uma fila de revisão de IA e a opção de vincular arquivos onde estão, em vez de copiá-los para a biblioteca."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modelos e busca",
        "content": [
          "**No Mac, o Refto organiza a IA local em três pacotes: Basic (cerca de 1,3 GB, o padrão), Search (cerca de 0,7 GB a mais, com fala para texto) e Vision (cerca de 1,7 GB a mais, um modelo opcional de visão e linguagem).** Segundo a documentação, o Basic usa o Apple Vision, integrado ao macOS, e um modelo de embeddings multimodal; o desenvolvedor recomenda 16 GB de memória ou mais com o pacote Search.",
          "Segundo a documentação, os pacotes do Windows rodam com llama.cpp: o Basic é o modelo de busca (cerca de 0,9 GB) com o reconhecimento de texto do Windows, o Vision adiciona cerca de 1,9 GB (mais em PCs com 24 GB de memória ou mais) e ainda não há fala para texto. O registro de alterações cita EmbeddingGemma 2, Qwen3.5-2B e Gemma 4 E4B para Windows. O PromptQuorum não instalou nem executou o app."
        ],
        "columns": [
          "Parte",
          "O que o desenvolvedor diz"
        ],
        "rows": [
          {
            "Parte": "Pacote Basic",
            "O que o desenvolvedor diz": "Mac ~1,3 GB (Apple Vision + embeddings); Windows ~0,9 GB"
          },
          {
            "Parte": "Pacote Search",
            "O que o desenvolvedor diz": "Cerca de 0,7 GB a mais; fala para texto"
          },
          {
            "Parte": "Pacote Vision",
            "O que o desenvolvedor diz": "Cerca de 1,7 GB a mais; opcional"
          },
          {
            "Parte": "Texto em imagens",
            "O que o desenvolvedor diz": "Apple Vision (Mac); reconhecimento do Windows (PC)"
          },
          {
            "Parte": "Modos de busca",
            "O que o desenvolvedor diz": "Texto, imagem, cor, itens semelhantes"
          },
          {
            "Parte": "Cloud AI (opcional)",
            "O que o desenvolvedor diz": "Beta; login, aviso, créditos; desativado por padrão"
          },
          {
            "Parte": "Download",
            "O que o desenvolvedor diz": "Uma vez, do Hugging Face ou de espelho"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, rede e agentes",
        "content": [
          "**Segundo o desenvolvedor, os arquivos, o índice e o resultado dos modelos ficam no seu computador, e o app não tem analytics além da contagem anônima de instalações de plugins, que pode ser desligada; a única exceção é a Cloud AI opcional (beta).** A política de privacidade lista quando o app fica online; o PromptQuorum não inspecionou o tráfego nem verificou essas afirmações."
        ],
        "items": [
          "Teste e licença: o app contata o desenvolvedor na primeira abertura e cerca de uma vez por semana durante o teste, com a versão, a hora da primeira abertura e um identificador de hardware com hash; com um código, envia também o código, o nome e o modelo do computador e a versão do macOS ou Windows. Segundo a política, nada sobre seus arquivos ou seu uso é enviado.",
          "Cloud AI (opcional, beta): segundo a política, fica desativado até você entrar em uma conta Refto no app, aceitar o aviso do Cloud AI e ativá-lo. Segundo a política, aí envia apenas os itens que você escolhe, pelo servidor do desenvolvedor, ao Alibaba Cloud Model Studio: imagens reduzidas a 512 pixels sem dados EXIF nem GPS, alguns quadros de vídeo, trechos curtos de texto, os nomes das suas tags e, se você não desativar, o nome do arquivo. A política acrescenta que os arquivos originais e seus caminhos nunca são enviados, contas da China continental usam a região de Pequim da Alibaba Cloud e as demais a de Singapura, e as análises consomem créditos pré-pagos.",
          "Atualizações e modelos: o app lê o feed de atualizações uma vez por dia, e os modelos são baixados uma vez do Hugging Face ou de um espelho citado na política.",
          "Páginas e imagens salvas são buscadas no site onde estão. A extensão do navegador envia o que é salvo ao app no mesmo computador e, segundo a política, não envia o que é salvo nem o histórico ao desenvolvedor.",
          "A página de download exige uma conta gratuita no site do desenvolvedor, que registra logins e downloads e, segundo a política, usa o Google Analytics para contar páginas, com cookies só após o seu aceite. A política também cita links diretos para o instalador em alguns diretórios de software que não exigem conta.",
          "Agentes: a documentação descreve um servidor MCP local integrado e um comando refto, desativados por padrão. Com a chave de gravação desligada, os agentes podem ler e buscar; segundo a documentação, nenhuma ferramenta pode excluir itens e os resultados das ferramentas nunca sobrescrevem os originais.",
          "A documentação acrescenta que qualquer programa local do seu usuário no macOS ou no Windows pode ler o token da API local e descreve as chaves de permissão como proteção contra alterações acidentais, não como um sandbox do sistema."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto e alternativas",
        "content": [
          "Estas ferramentas de busca de fotos e arquivos também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Refto",
            "Escolha se": "Você quer uma biblioteca no Mac ou Windows com busca local",
            "Preço": "Teste de 15 dias; licença única"
          },
          {
            "Ferramenta": "[PixaFind](/pt/power-local-llm/pixafind-review)",
            "Escolha se": "Você quer busca de arquivos por significado no Windows, Mac ou Linux",
            "Preço": "Freemium; proprietário"
          },
          {
            "Ferramenta": "[Media Search](/pt/power-local-llm/media-search-review)",
            "Escolha se": "Você quer busca gratuita no dispositivo em arquivos locais de um celular Android",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Escolha se": "Você quer uma biblioteca de fotos auto-hospedada com apps para iPhone e Android",
            "Preço": "Grátis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Refto é gratuito?",
            "a": "Só durante o teste, segundo o desenvolvedor. O Refto é gratuito por 15 dias em cada computador com todos os recursos e depois exige uma licença única que a página de preços indica em US$ 18,99 para 2 computadores ou US$ 24,99 para 3, em qualquer combinação de Mac e Windows, com atualizações incluídas e sem assinatura. Há reembolso integral em até 14 dias após a compra. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "q": "O Refto funciona offline?",
            "a": "Segundo o desenvolvedor, sim, depois de baixar os modelos: a busca roda no seu computador e só os links coletados precisam de internet. A primeira abertura precisa de conexão para baixar os modelos, e o teste ou a licença é verificado cerca de uma vez por semana; os termos dizem que o app funciona por até 30 dias sem conexão após verificar a licença. A Cloud AI, se ativada, precisa de conexão."
          },
          {
            "q": "O Refto envia meus arquivos para a nuvem?",
            "a": "Por padrão não, segundo o desenvolvedor: a IA roda no seu computador e arquivos, índice e resultados ficam lá. Uma Cloud AI opcional (beta) pode analisar os itens que você escolher. Segundo a política, ela fica desligada até você entrar na conta, aceitar o aviso e ativá-la, usa créditos pré-pagos e envia cópias reduzidas (imagens de 512 pixels, quadros de vídeo, trechos de texto), nunca os originais. Leia a política de privacidade antes de ativar."
          },
          {
            "q": "Que idiomas ele consegue ler em imagens e PDFs?",
            "a": "Segundo a documentação, o Refto lê texto em imagens e PDFs com o Apple Vision no Mac e com o reconhecimento de texto do Windows no PC; o registro de alterações lista chinês, inglês, japonês e coreano para o Apple Vision. Desde a 0.1.0-beta.25, a interface tem também japonês, coreano, francês, alemão, espanhol (América Latina) e português (Brasil), além de inglês e chinês. O desenvolvedor não informa os idiomas da fala para texto nem do reconhecimento do Windows."
          },
          {
            "q": "Agentes de IA podem usar minha biblioteca?",
            "a": "Segundo a documentação, sim: um servidor MCP local e o comando refto permitem que Claude Code, Codex, Cursor e outros clientes MCP busquem na biblioteca aberta, e gravem ou executem ferramentas só depois que você ativar essas permissões. O recurso vem desativado e, segundo a documentação, as chaves de permissão não são um sandbox no nível do sistema operacional."
          },
          {
            "q": "Ele roda no Windows ou em Macs com Intel?",
            "a": "No Windows sim, em Macs Intel não. O Refto está público como beta para Windows 10 (2004 ou posterior) e 11, 64 bits (x64 e Arm64), desde a 0.1.0-beta.25 (30 de dezembro de 2026). Segundo o desenvolvedor, gravação de tela, memos de voz, transcrições, remoção de fundo, a bandeja do notch (o Windows tem uma bandeja superior) e a extensão do Safari são só do Mac, e o Linux não é compatível."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Refto atende usuários de Mac com Apple silicon e macOS 15 ou posterior e de Windows 10 ou 11 que guardam imagens, vídeos, áudios e PDFs, querem encontrá-los descrevendo-os e aceitam um beta de código fechado com licença única após 15 dias de teste.",
          "As ressalvas: é um software beta fornecido no estado em que está, a página de download pede uma conta gratuita, não há versão para Mac Intel nem Linux, a versão Windows não tem alguns recursos do Mac e o instalador ainda não é assinado, o teste e a licença são verificados com o desenvolvedor cerca de uma vez por semana, as afirmações sobre privacidade e processamento local são do próprio desenvolvedor, a Cloud AI opcional envia cópias reduzidas dos itens escolhidos a um serviço em nuvem quando ativada, e o PromptQuorum não testou o app na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Refto](https://refto.one) — visão geral do produto e perguntas frequentes.",
          "[Preços](https://refto.one/app/pricing) — teste, preços da licença, reembolso.",
          "[Página de download](https://refto.one/app/download) — versão, tamanho do arquivo, requisitos.",
          "[Registro de alterações](https://refto.one/app/changelog) — datas de versões e notas de recursos.",
          "[Política de privacidade](https://refto.one/privacy) — o que fica no seu computador, quando o app fica online e o que a Cloud AI envia.",
          "[Termos](https://refto.one/terms) — status beta, licença, vendedor.",
          "[Documentação de IA local e busca visual](https://refto.one/app/docs/local-ai-and-search) — pacotes de modelos, modos de busca e Cloud AI.",
          "[Documentação para agentes](https://refto.one/app/docs/for-agents) — servidor MCP, CLI e chaves de permissão.",
          "[Documentação de instalação e atualizações](https://refto.one/app/docs/install-and-updates) — requisitos do sistema.",
          "[ActNow](https://actnow.dev) — site do desenvolvedor com seus apps locais."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do PixaFind](/pt/power-local-llm/pixafind-review) — busca de arquivos por significado no desktop.",
          "[Análise do Media Search](/pt/power-local-llm/media-search-review) — busca no dispositivo de fotos, vídeos e áudios no Android.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-ar.webp",
    "title": "مراجعة Refto: بحث بالذكاء الاصطناعي المحلي في الصور والفيديو وPDF على Mac وWindows",
    "seoTitle": "مراجعة Refto: بحث AI في الصور وPDF على Mac وWindows",
    "intro": "Refto تطبيق لأنظمة Mac وWindows من المطوّر ActNow يجمع الصور ومقاطع الفيديو والملفات الصوتية وملفات PDF والمستندات وصفحات الويب في مكتبة محلية واحدة ويجدها بحسب ما تعرضه وتقوله. بحسب المطوّر، تعمل نماذج الذكاء الاصطناعي على حاسوبك افتراضيًا، وتبقى ملفاتك وفهرسها ومخرجات النماذج عليه ما لم تُفعّل ميزة Cloud AI الاختيارية (تجريبية)، وهي ترسل نسخًا مصغّرة من العناصر التي تختارها ولا ترسل الملفات الأصلية أبدًا. هو إصدار تجريبي لأجهزة Mac بمعالج Apple silicon ولنظامي Windows 10 و11 بإصدار 64 بت، مع تجربة مجانية مدتها 15 يومًا ثم ترخيص مدفوع لمرة واحدة. تغطي هذه المراجعة النماذج والخصوصية والسعر والحدود.",
    "metaDescription": "Refto تطبيق تجريبي لـ Mac وWindows يجد الصور والفيديو وPDF بمحتواها. بحسب المطوّر يعمل الذكاء محليًا وCloud AI اختياري.",
    "twitterDescription": "مراجعة Refto: تطبيق تجريبي لـ Mac وWindows يجد الصور والفيديو والصوت وPDF بمحتواها بنماذج ذكاء اصطناعي تعمل، بحسب المطوّر، على حاسوبك افتراضيًا مع Cloud AI اختياري. لم نختبره عمليًا.",
    "audience": "مستخدمو Mac وWindows الذين يجمعون الصور والفيديو والصوت وملفات PDF ويريدون العثور عليها بوصفها بذكاء اصطناعي يعمل على حاسوبهم افتراضيًا، ويحتاجون معلومات السعر والنماذج والخصوصية والنسخة التجريبية وCloud AI الاختياري.",
    "readTime": "10 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "مراجعة refto",
      "تطبيق مكتبة مراجع mac",
      "بحث الصور على الجهاز mac",
      "بحث pdf وفيديو بالمحتوى mac",
      "بحث ملفات بذكاء اصطناعي محلي mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Refto تطبيق تجريبي لأجهزة Mac (بمعالج Apple silicon وmacOS 15 أو أحدث) وWindows 10 أو 11 (64 بت) يحفظ الصور والفيديو والصوت وملفات PDF والمستندات وصفحات الويب في مكتبة محلية ويجدها بحسب ما تعرضه وتقوله؛ وبحسب المطوّر تعمل النماذج على حاسوبك افتراضيًا وتبقى الملفات والفهرس والمخرجات عليه ما لم تُفعّل Cloud AI الاختياري (تجريبي).** التطبيق مغلق المصدر، وبعد تجربة 15 يومًا يُشترى مرة واحدة: $18.99 لحاسوبين أو $24.99 لثلاثة. نسخة Windows المتاحة للعموم منذ 30 ديسمبر 2026 لا تضم بعد كل ميزات Mac. تستند هذه المراجعة إلى صفحات المطوّر ووثائقه لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل الذكاء الاصطناعي في Refto على حاسوبك؟",
        "answer": "نعم افتراضيًا، بحسب المطوّر. تقول سياسة الخصوصية إن النماذج التي تفهم المكتبة (البحث بما تعرضه الصورة، والنص في الصور وملفات PDF، وما يُقال في الفيديو) تعمل على جهاز Mac أو حاسوب Windows، وإن الملفات وفهرسها ومخرجات النماذج تبقى عليه. الاستثناء الوحيد هو Cloud AI الاختياري (تجريبي): يظل مغلقًا حتى تسجّل الدخول وتفعّله، ثم يرسل بحسب السياسة العناصر التي تحللها فقط، كنسخ مصغّرة. تفريغ كلام الفيديو والصوت متاح حاليًا على Mac فقط.",
        "bullets": [
          "مغلق المصدر؛ تجربة 15 يومًا على كل حاسوب ثم ترخيص لمرة واحدة ابتداءً من $18.99. Cloud AI اختياري ويستخدم رصيدًا مدفوعًا مسبقًا.",
          "macOS 15 أو أحدث على Apple silicon، أو Windows 10 (2004 أو أحدث) أو 11 بإصدار 64 بت (x64 أو Arm64).",
          "أحدث إصدار اطّلعنا عليه: 0.1.0-beta.25، صدر في 30 ديسمبر 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Refto",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-refto"
      },
      {
        "label": "النماذج والبحث",
        "anchor": "model-packs"
      },
      {
        "label": "الخصوصية والشبكة والوكلاء",
        "anchor": "privacy"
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
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Refto تطبيق تجريبي لـ Mac وWindows يجد صورك ومقاطع الفيديو والصوت وملفات PDF وصفحات الويب بحسب ما تعرضه وتقوله، بنماذج تعمل، بحسب المطوّر، على حاسوبك افتراضيًا."
          },
          {
            "type": "plain-terms",
            "text": "تجمع العناصر في مكتبة، فينزّل Refto نماذجه مرة واحدة ويفهرسها، وتبحث بوصف العنصر أو بإسقاط صورة أو بكتابة كلمات تظهر داخله. بحسب المطوّر لا يُرفع شيء ما لم تُفعّل ميزة Cloud AI الاختيارية؛ وتذكر سياسة الخصوصية فحوص التجربة والترخيص والتحديثات وتنزيل النماذج وجلب الصفحات التي تحفظها وعدّ عمليات تثبيت الإضافات المجهول (يمكن إيقافه) وCloud AI بوصفها الحالات التي يتصل فيها التطبيق بالإنترنت."
          }
        ],
        "items": [
          "الإصدار التجريبي 0.1.0-beta.25 (30 ديسمبر 2026) لأجهزة Mac بمعالج Apple silicon وmacOS 15 أو أحدث، ولـ Windows 10 و11 بإصدار 64 بت.",
          "بحسب السياسة، ميزة Cloud AI الاختيارية (تجريبية) معطّلة حتى تسجّل الدخول وتقبل الإشعار وتفعّلها؛ وتستهلك أرصدة مدفوعة مسبقًا ولا ترسل سوى نسخ مصغّرة من العناصر المختارة، لا الأصول.",
          "مغلق المصدر؛ تجربة 15 يومًا على كل حاسوب ثم ترخيص لمرة واحدة بسعر $18.99 لحاسوبين أو $24.99 لثلاثة، بأي مزيج من Mac وWindows، مع التحديثات.",
          "حزمة النماذج الافتراضية نحو 1.3 GB على Mac ونحو 0.9 GB على Windows، ولا يوجد تحويل كلام إلى نص على Windows بعد. ويقول المطوّر إن البحث يعمل دون اتصال بعد تنزيل النماذج.",
          "خادم MCP محلي مدمج وأمر refto معطّلان افتراضيًا؛ تقول الوثائق إن أول كتابة من وكيل تطلب إذنك وإن هذا ليس صندوق عزل على مستوى نظام التشغيل."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Refto",
        "content": [
          "**نزّل Refto من موقعه: ملف DMG لـ Mac، أو مثبّتًا أو ملف zip محمولًا لـ Windows.** تطلب صفحة التنزيل تسجيل الدخول بحساب مجاني. ويقول المطوّر إن مثبّت Windows لم يُوقَّع رقميًا بعد، لذا قد يحذّرك Windows أول مرة."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[refto.one](https://refto.one)"
          },
          {
            "العنصر": "التنزيل (Mac وWindows)",
            "الرابط": "[صفحة التنزيل](https://refto.one/app/download)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[الأسعار](https://refto.one/app/pricing)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[الوثائق](https://refto.one/app/docs)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://refto.one/privacy)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[الشروط](https://refto.one/terms)"
          },
          {
            "العنصر": "سجل التغييرات",
            "الرابط": "[سجل التغييرات](https://refto.one/app/changelog)"
          }
        ],
        "note": "يذكر المطوّر تجربة 15 يومًا على كل حاسوب بجميع الميزات ثم ترخيصًا لمرة واحدة؛ وتصف الشروط Refto لـ Mac وWindows بأنه برنامج في مرحلة مبكرة يُقدَّم كما هو. ولا تذكر صفحة التنزيل ما إذا كانت نسخة Mac موثّقة من Apple."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Refto"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Refto": "0.1.0-beta.25 (تجريبي)"
          },
          {
            "الخاصية": "تاريخ النشر",
            "Refto": "30 ديسمبر 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "Refto": "إصدار 30 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Refto": "مملوكة، مغلقة المصدر"
          },
          {
            "الخاصية": "المنصة",
            "Refto": "macOS 15+ (Apple silicon)؛ Windows 10/11"
          },
          {
            "الخاصية": "التجربة",
            "Refto": "15 يومًا لكل حاسوب، كل الميزات"
          },
          {
            "الخاصية": "السعر",
            "Refto": "$18.99 (حاسوبان) / $24.99 (3)"
          },
          {
            "الخاصية": "Cloud AI",
            "Refto": "اختيارية (تجريبية)، معطّلة افتراضيًا؛ بأرصدة"
          },
          {
            "الخاصية": "المطوّر",
            "Refto": "ActNow (البائع ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "ما الذي يفعله Refto",
        "content": [
          "**يجمع Refto الصور والفيديو والصوت وملفات PDF والمستندات وصفحات الويب في مكتبات على جهاز Mac أو حاسوب Windows ويجدها بحسب ما تعرضه وتقوله.** بحسب وثائق المطوّر، يمكنك كتابة وصف مثل \"serif typography poster\"، أو إفلات صورة في حقل البحث لإيجاد المشابه، والتصفية باللون، والبحث في النص داخل لقطات الشاشة وملفات PDF، وعلى Mac في الكلام المنطوق في الفيديو والصوت.",
          "تصف الوثائق أيضًا إضافة للمتصفحات Chrome وEdge وArc وBrave وFirefox وSafari، وأدوات مدمجة مثل ضغط الصور وإزالة الخلفية والتكبير بالذكاء الاصطناعي، واقتراحات وسوم تقبلها في قائمة مراجعة الذكاء الاصطناعي، وخيار ربط الملفات في أماكنها بدل نسخها إلى المكتبة."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "النماذج والبحث",
        "content": [
          "**على Mac ينظّم Refto الذكاء المحلي في ثلاث حزم: Basic (نحو 1.3 GB، الافتراضية)، وSearch (نحو 0.7 GB إضافية، تضيف تحويل الكلام إلى نص)، وVision (نحو 1.7 GB إضافية، نموذج رؤية ولغة اختياري).** وبحسب الوثائق تستخدم Basic ميزة Apple Vision المدمجة في macOS ونموذج تضمين متعدد الوسائط؛ ويوصي المطوّر بذاكرة 16 GB أو أكثر عند تفعيل حزمة Search.",
          "بحسب الوثائق تعمل حزم Windows عبر llama.cpp: حزمة Basic هي نموذج البحث (نحو 0.9 GB) مع التعرّف على النص المدمج في Windows، وتضيف Vision نحو 1.9 GB (أكبر على الحواسيب ذات 24 GB من الذاكرة فأكثر)، ولا يوجد تحويل كلام إلى نص بعد. ويذكر سجل التغييرات EmbeddingGemma 2 وQwen3.5-2B وGemma 4 E4B لـ Windows. لم يثبّت PromptQuorum التطبيق ولم يشغّله."
        ],
        "columns": [
          "الجزء",
          "ما يقوله المطوّر"
        ],
        "rows": [
          {
            "الجزء": "حزمة Basic",
            "ما يقوله المطوّر": "Mac نحو 1.3 GB (Apple Vision + نموذج تضمين)؛ Windows نحو 0.9 GB"
          },
          {
            "الجزء": "حزمة Search",
            "ما يقوله المطوّر": "حوالي 0.7 GB إضافية؛ كلام إلى نص"
          },
          {
            "الجزء": "حزمة Vision",
            "ما يقوله المطوّر": "حوالي 1.7 GB إضافية؛ اختيارية"
          },
          {
            "الجزء": "النص داخل الصور",
            "ما يقوله المطوّر": "Apple Vision (Mac)؛ تعرّف Windows على النص (PC)"
          },
          {
            "الجزء": "أنماط البحث",
            "ما يقوله المطوّر": "نص، صورة، لون، عناصر مشابهة"
          },
          {
            "الجزء": "Cloud AI (اختيارية)",
            "ما يقوله المطوّر": "تجريبية؛ تسجيل دخول وإشعار وأرصدة؛ معطّلة افتراضيًا"
          },
          {
            "الجزء": "التنزيل",
            "ما يقوله المطوّر": "مرة واحدة من Hugging Face أو مرآة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والشبكة والوكلاء",
        "content": [
          "**بحسب المطوّر، تبقى الملفات وفهرسها ومخرجات النماذج على حاسوبك، ولا يحتوي التطبيق على تحليلات سوى عدّ مجهول الهوية لتثبيت الإضافات يمكن إيقافه؛ والاستثناء الوحيد هو Cloud AI الاختياري (تجريبي).** تعدّد سياسة الخصوصية الحالات التي يتصل فيها التطبيق؛ ولم يفحص PromptQuorum حركة الشبكة ولم يتحقق من هذه الأقوال."
        ],
        "items": [
          "التجربة والترخيص: يتصل التطبيق بالمطوّر عند أول تشغيل ثم نحو مرة أسبوعيًا خلال التجربة مرسلًا إصداره ووقت الفتح الأول ومعرّف عتاد مُجزَّأ (hash)؛ ومع رمز الترخيص يرسل أيضًا الرمز واسم الحاسوب وطرازه وإصدار macOS أو Windows. وتقول السياسة إنه لا يُرسل شيء عن ملفاتك أو طريقة استخدامك.",
          "Cloud AI (اختيارية، تجريبية): بحسب السياسة، تظل معطّلة حتى تسجّل الدخول إلى حساب Refto داخل التطبيق وتقبل إشعار Cloud AI وتفعّلها. وبحسب السياسة ترسل عندها العناصر التي تختارها فقط، عبر خادم المطوّر، إلى Alibaba Cloud Model Studio: صورًا مصغّرة إلى 512 بكسل دون بيانات EXIF أو GPS، وبضعة إطارات من الفيديو، ومقتطفات نصية قصيرة، وأسماء وسومك، واسم الملف ما لم تعطّل ذلك. وتقول السياسة أيضًا إن الملفات الأصلية ومساراتها لا تُرسل أبدًا، وإن حسابات البر الرئيسي للصين تستخدم منطقة بكين في Alibaba Cloud وبقية الحسابات منطقة سنغافورة، وإن التحليلات تستهلك أرصدة مدفوعة مسبقًا.",
          "التحديثات والنماذج: يقرأ التطبيق موجز التحديثات مرة يوميًا، وتُنزَّل النماذج مرة واحدة من Hugging Face أو من مرآة مذكورة في السياسة.",
          "تُجلب الصفحات والصور المحفوظة من مواقعها. ترسل إضافة المتصفح ما تحفظه إلى التطبيق على الحاسوب نفسه، وتقول السياسة إنها لا ترسل المحفوظات ولا سجل التصفح إلى المطوّر.",
          "تتطلب صفحة التنزيل حسابًا مجانيًا على موقع المطوّر، الذي يسجّل عمليات الدخول والتنزيل ويستخدم بحسب السياسة Google Analytics لعدّ الصفحات، مع ملفات تعريف الارتباط بعد موافقتك فقط. وتذكر السياسة أيضًا روابط مباشرة للمثبّت في بعض أدلة البرامج لا تتطلب حسابًا.",
          "الوكلاء: تصف الوثائق خادم MCP محليًا مدمجًا وأمر refto، معطّلين افتراضيًا. وعند إيقاف مفتاح الكتابة يمكن للوكلاء القراءة والبحث؛ وتقول الوثائق إنه لا توجد أداة تستطيع حذف العناصر وإن نتائج الأدوات لا تستبدل الملفات الأصلية أبدًا.",
          "وتضيف الوثائق أن أي برنامج محلي ضمن حساب المستخدم في macOS أو Windows يستطيع قراءة رمز API المحلي، وتصف مفاتيح الأذونات بأنها حماية من التعديلات العرضية لا بيئة معزولة على مستوى النظام."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto مقابل البدائل",
        "content": [
          "أدوات البحث عن الصور والملفات هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Refto",
            "اخترها عندما": "تريد مكتبة على Mac أو Windows ببحث محلي",
            "السعر": "تجربة 15 يومًا؛ ترخيص لمرة واحدة"
          },
          {
            "الأداة": "[PixaFind](/ar/power-local-llm/pixafind-review)",
            "اخترها عندما": "تريد بحثًا عن الملفات بحسب المعنى على Windows أو Mac أو Linux",
            "السعر": "مجاني جزئيًا؛ مملوك"
          },
          {
            "الأداة": "[Media Search](/ar/power-local-llm/media-search-review)",
            "اخترها عندما": "تريد بحثًا مجانيًا على الجهاز في الملفات المحلية بهاتف Android",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "اخترها عندما": "تريد مكتبة صور مستضافة ذاتيًا مع تطبيقي iPhone وAndroid",
            "السعر": "مجاني؛ AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Refto مجاني؟",
            "a": "فقط خلال التجربة، بحسب المطوّر. Refto مجاني 15 يومًا على كل حاسوب بجميع الميزات، ثم يحتاج ترخيصًا لمرة واحدة تُدرج صفحة الأسعار سعره $18.99 لحاسوبين أو $24.99 لثلاثة، بأي مزيج من Mac وWindows، مع التحديثات ودون اشتراك. ويُعرض استرداد كامل خلال 14 يومًا من الشراء. قد تختلف الأسعار في بلدك بحسب الضرائب المحلية."
          },
          {
            "q": "هل يعمل Refto دون اتصال بالإنترنت؟",
            "a": "بحسب المطوّر نعم بعد تنزيل النماذج: يعمل البحث على حاسوبك ولا يحتاج الإنترنت سوى الروابط التي تجمعها. يتطلب التشغيل الأول اتصالًا لتنزيل النماذج، ويُتحقق من التجربة أو الترخيص لدى المطوّر نحو مرة أسبوعيًا؛ وتقول الشروط إن التطبيق يواصل العمل حتى 30 يومًا دون اتصال بعد التحقق من الترخيص. ويحتاج Cloud AI، إن فعّلته، إلى اتصال."
          },
          {
            "q": "هل يرفع Refto ملفاتي إلى السحابة؟",
            "a": "لا افتراضيًا، بحسب المطوّر: يعمل الذكاء على حاسوبك وتبقى الملفات والفهرس والمخرجات عليه. ويمكن لـ Cloud AI الاختياري (تجريبي) تحليل العناصر التي تختارها. وبحسب السياسة يظل مغلقًا حتى تسجّل الدخول وتقبل الإشعار وتفعّله، ويستخدم رصيدًا مدفوعًا مسبقًا، ويرسل نسخًا مصغّرة (صور 512 بكسل وإطارات فيديو ومقتطفات نصية) لا الملفات الأصلية أبدًا. اقرأ سياسة الخصوصية قبل تفعيله."
          },
          {
            "q": "ما اللغات التي يستطيع قراءتها في الصور وملفات PDF؟",
            "a": "بحسب الوثائق يقرأ Refto النص في الصور وملفات PDF بواسطة Apple Vision على Mac وبالتعرّف على النص المدمج في Windows على الحاسوب؛ ويذكر سجل التغييرات لـ Apple Vision الصينية والإنجليزية واليابانية والكورية. ومنذ 0.1.0-beta.25 تتوفر الواجهة أيضًا باليابانية والكورية والفرنسية والألمانية والإسبانية (أمريكا اللاتينية) والبرتغالية (البرازيل) إضافة إلى الإنجليزية والصينية. ولا يذكر المطوّر لغات نموذج تحويل الكلام أو التعرّف في Windows."
          },
          {
            "q": "هل يمكن لوكلاء الذكاء الاصطناعي استخدام مكتبتي؟",
            "a": "بحسب الوثائق، نعم: يتيح خادم MCP المحلي وأمر refto لـ Claude Code وCodex وCursor وعملاء MCP الآخرين البحث في المكتبة المفتوحة، والكتابة أو تشغيل الأدوات فقط بعد أن تفعّل تلك الأذونات. الميزة معطّلة افتراضيًا، وتقول الوثائق إن مفاتيح الأذونات ليست صندوق عزل على مستوى نظام التشغيل."
          },
          {
            "q": "هل يعمل على Windows أو أجهزة Mac بمعالج Intel؟",
            "a": "على Windows نعم، وعلى Mac بمعالج Intel لا. أصبح Refto متاحًا للعموم كإصدار تجريبي لـ Windows 10 (2004 أو أحدث) و11 بإصدار 64 بت (x64 وArm64) منذ 0.1.0-beta.25 (30 ديسمبر 2026). ويقول المطوّر إن تسجيل الشاشة والمذكرات الصوتية وتفريغ الكلام وإزالة الخلفية ورف النتوء (في Windows رف علوي) وإضافة Safari متاحة على Mac فقط، وإن Linux غير مدعوم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Refto مستخدمي Mac بمعالج Apple silicon وmacOS 15 أو أحدث ومستخدمي Windows 10 أو 11 الذين يجمعون الصور والفيديو والصوت وملفات PDF ويريدون إيجادها بوصفها ويقبلون إصدارًا تجريبيًا مغلق المصدر بترخيص لمرة واحدة بعد تجربة 15 يومًا.",
          "التحفظات: برنامج تجريبي يُقدَّم كما هو، وصفحة التنزيل تطلب حسابًا مجانيًا، ولا توجد نسخة لـ Mac بمعالج Intel ولا لـ Linux، وتنقص نسخة Windows بعض ميزات Mac ومثبّتها غير موقّع بعد، ويُتحقق من التجربة والترخيص لدى المطوّر نحو مرة أسبوعيًا، وأقوال الخصوصية والمعالجة المحلية صادرة عن المطوّر، ويرسل Cloud AI الاختياري عند تفعيله نسخًا مصغّرة من العناصر المختارة إلى خدمة سحابية، ولم يختبر PromptQuorum التطبيق عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Refto](https://refto.one) — نظرة عامة على المنتج والأسئلة الشائعة.",
          "[الأسعار](https://refto.one/app/pricing) — التجربة وأسعار الترخيص والاسترداد.",
          "[صفحة التنزيل](https://refto.one/app/download) — الإصدار وحجم الملف والمتطلبات.",
          "[سجل التغييرات](https://refto.one/app/changelog) — تواريخ الإصدارات وملاحظات الميزات.",
          "[سياسة الخصوصية](https://refto.one/privacy) — ما يبقى على حاسوبك، ومتى يتصل التطبيق، وما يرسله Cloud AI.",
          "[الشروط](https://refto.one/terms) — حالة النسخة التجريبية والترخيص والبائع.",
          "[وثائق الذكاء الاصطناعي المحلي والبحث المرئي](https://refto.one/app/docs/local-ai-and-search) — حزم النماذج وأنماط البحث وCloud AI.",
          "[وثائق الوكلاء](https://refto.one/app/docs/for-agents) — خادم MCP وسطر الأوامر ومفاتيح الأذونات.",
          "[وثائق التثبيت والتحديثات](https://refto.one/app/docs/install-and-updates) — متطلبات النظام.",
          "[ActNow](https://actnow.dev) — موقع المطوّر الذي يعرض تطبيقاته المحلية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة PixaFind](/ar/power-local-llm/pixafind-review) — بحث عن الملفات بحسب المعنى على سطح المكتب.",
          "[مراجعة Media Search](/ar/power-local-llm/media-search-review) — بحث على الجهاز في الصور والفيديو والصوت على Android.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-ko.webp",
    "title": "Refto 리뷰: Mac·Windows용 이미지·영상·PDF 로컬 AI 검색",
    "seoTitle": "Refto 리뷰: Mac·Windows AI 이미지·PDF 검색",
    "intro": "Refto는 개발사 ActNow의 Mac·Windows 앱으로, 이미지, 영상, 오디오, PDF, 문서, 웹 페이지를 하나의 로컬 라이브러리에 모아 보이는 내용과 말하는 내용으로 찾아 줍니다. 개발사에 따르면 AI 모델은 기본적으로 사용자의 컴퓨터에서 실행되며, 파일, 색인, 모델 출력은 선택 기능인 Cloud AI(베타)를 켜지 않는 한 컴퓨터에 남습니다. Cloud AI는 선택한 항목의 축소 사본을 전송하며 원본 파일은 전송하지 않습니다. Apple silicon Mac과 64비트 Windows 10·11용 베타이며 15일 무료 체험 뒤 1회 결제 라이선스를 구매합니다. 이 리뷰는 모델, 개인정보, 가격, 한계를 다룹니다.",
    "metaDescription": "Refto는 이미지·영상·PDF를 내용으로 찾는 Mac·Windows 베타 앱입니다. 개발사에 따르면 AI는 로컬 실행, Cloud AI는 선택입니다.",
    "twitterDescription": "Refto 리뷰: 이미지·영상·오디오·PDF를 내용으로 찾는 Mac·Windows 베타. 개발사에 따르면 AI 모델은 기본적으로 컴퓨터에서 실행되며 Cloud AI는 선택입니다. 직접 테스트하지 않았습니다.",
    "audience": "이미지, 영상, 오디오, PDF를 모으고 기본적으로 컴퓨터에서 실행되는 AI에 설명해 찾고 싶으며 가격, 모델, 개인정보, 베타 상태와 선택형 Cloud AI를 알아야 하는 Mac·Windows 사용자.",
    "readTime": "10분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Refto review",
    "targetKeywords": [
      "refto 리뷰",
      "mac 자료 라이브러리 앱",
      "mac 기기 내 이미지 검색",
      "mac pdf 영상 내용 검색",
      "mac 로컬 ai 파일 검색"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Refto는 Mac(Apple silicon, macOS 15 이상)과 Windows 10·11(64비트)용 베타 앱으로, 이미지, 영상, 오디오, PDF, 문서, 웹 페이지를 로컬 라이브러리에 모아 보이는 내용과 말하는 내용으로 찾아 줍니다. 개발사에 따르면 AI 모델은 기본적으로 컴퓨터에서 실행되며, 선택형 Cloud AI(베타)를 켜지 않는 한 파일, 색인, 출력은 컴퓨터에 남습니다.** 비공개 소스이며 15일 무료 체험 뒤 1회 구매합니다: 컴퓨터 2대 $18.99, 3대 $24.99. 2026년 12월 30일 공개된 Windows 버전에는 Mac의 모든 기능이 아직 없습니다. 이 리뷰는 직접 테스트가 아니라 개발사의 페이지와 문서를 바탕으로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Refto의 AI는 내 컴퓨터에서 실행됩니까?",
        "answer": "네, 개발사에 따르면 기본적으로 그렇습니다. 개인정보 처리방침에 따르면 라이브러리를 이해하는 모델(사진 내용 검색, 이미지·PDF 속 글자, 영상 속 말)은 Mac이나 Windows PC에서 실행되며 파일, 색인, 모델 결과는 그곳에 남습니다. 유일한 예외는 선택형 Cloud AI(베타)입니다. 로그인해 켜기 전까지는 꺼져 있고, 방침에 따르면 분석하는 항목의 축소 사본만 전송합니다. 영상·오디오 전사는 현재 Mac에서만 됩니다.",
        "bullets": [
          "비공개 소스. 컴퓨터마다 15일 무료 체험 뒤 $18.99부터의 1회 라이선스. Cloud AI는 선택이며 선불 크레딧을 씁니다.",
          "Apple silicon의 macOS 15 이상, 또는 64비트(x64·Arm64) Windows 10(2004 이상)·11.",
          "확인한 최신 버전: 0.1.0-beta.25, 2026년 12월 30일 공개."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Refto 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-refto"
      },
      {
        "label": "모델과 검색",
        "anchor": "model-packs"
      },
      {
        "label": "개인정보, 네트워크, 에이전트",
        "anchor": "privacy"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Refto는 이미지, 영상, 오디오, PDF, 웹 페이지를 보이는 내용과 말하는 내용으로 찾는 Mac·Windows 베타 앱입니다. 개발사에 따르면 AI 모델은 기본적으로 컴퓨터에서 실행됩니다."
          },
          {
            "type": "plain-terms",
            "text": "항목을 라이브러리에 모으면 Refto가 모델을 한 번 내려받아 색인을 만들고, 항목을 설명하거나 이미지를 끌어다 놓거나 그 안에 있는 단어를 입력해 검색합니다. 개발사에 따르면 선택 기능인 Cloud AI를 켜지 않는 한 아무것도 업로드되지 않으며, 개인정보 처리방침은 체험·라이선스 확인, 업데이트, 모델 다운로드, 저장한 페이지 가져오기, 플러그인 설치 수의 익명 집계(끌 수 있음), Cloud AI를 앱이 온라인에 연결되는 경우로 나열합니다."
          }
        ],
        "items": [
          "베타 0.1.0-beta.25(2026년 12월 30일): macOS 15 이상의 Apple silicon Mac과 64비트 Windows 10·11용.",
          "방침에 따르면 선택 기능인 Cloud AI(베타)는 로그인하고 안내에 동의한 뒤 켤 때까지 꺼져 있으며, 선불 크레딧을 사용하고 선택한 항목의 축소 사본만 전송하며 원본은 보내지 않습니다.",
          "비공개 소스. 컴퓨터마다 15일 무료 체험 뒤 2대 $18.99 또는 3대 $24.99의 1회 라이선스(Mac·Windows 자유 조합, 업데이트 포함).",
          "기본 모델 팩은 Mac에서 약 1.3GB, Windows에서 약 0.9GB이며 Windows에는 아직 음성 인식이 없습니다. 개발사에 따르면 모델을 받은 뒤에는 오프라인 검색이 됩니다.",
          "내장 로컬 MCP 서버와 refto 명령은 기본적으로 꺼져 있습니다. 문서에 따르면 에이전트의 첫 쓰기는 사용자의 허용을 묻지만 이것은 운영체제 수준의 샌드박스가 아닙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Refto 받기",
        "content": [
          "**Refto는 웹사이트에서 Mac용 DMG 또는 Windows용 설치 프로그램이나 포터블 zip을 내려받습니다.** 다운로드 페이지는 무료 계정 로그인을 요구합니다. 개발사에 따르면 Windows 설치 프로그램은 아직 코드 서명이 없어 처음에 Windows가 경고할 수 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[refto.one](https://refto.one)"
          },
          {
            "항목": "다운로드(Mac·Windows)",
            "링크": "[다운로드 페이지](https://refto.one/app/download)"
          },
          {
            "항목": "가격",
            "링크": "[가격](https://refto.one/app/pricing)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://refto.one/app/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://refto.one/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://refto.one/terms)"
          },
          {
            "항목": "변경 내역",
            "링크": "[변경 내역](https://refto.one/app/changelog)"
          }
        ],
        "note": "개발사는 컴퓨터마다 모든 기능을 15일간 체험한 뒤 1회 라이선스를 구매한다고 안내합니다. 약관은 Mac·Windows용 Refto를 있는 그대로 제공하는 초기 소프트웨어라고 설명합니다. Mac 빌드의 Apple 공증 여부는 다운로드 페이지에 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Refto"
        ],
        "rows": [
          {
            "항목": "버전",
            "Refto": "0.1.0-beta.25 (베타)"
          },
          {
            "항목": "공개일",
            "Refto": "2026년 12월 30일"
          },
          {
            "항목": "마지막 업데이트",
            "Refto": "2026년 12월 30일 릴리스"
          },
          {
            "항목": "라이선스",
            "Refto": "독점, 비공개 소스"
          },
          {
            "항목": "플랫폼",
            "Refto": "macOS 15+(Apple silicon), Windows 10/11"
          },
          {
            "항목": "체험",
            "Refto": "컴퓨터당 15일, 전체 기능"
          },
          {
            "항목": "가격",
            "Refto": "$18.99(2대) / $24.99(3대)"
          },
          {
            "항목": "Cloud AI",
            "Refto": "선택(베타), 기본 꺼짐, 크레딧 사용"
          },
          {
            "항목": "개발사",
            "Refto": "ActNow(판매: ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-refto",
        "title": "Refto의 기능",
        "content": [
          "**Refto는 이미지, 영상, 오디오, PDF, 문서, 웹 페이지를 Mac이나 Windows PC의 라이브러리에 모아 보이는 내용과 말하는 내용으로 찾습니다.** 개발사 문서에 따르면 \"serif typography poster\" 같은 설명을 입력하거나, 검색창에 사진을 끌어다 비슷한 것을 찾고, 색으로 거르고, 스크린샷과 PDF 속 글자를 검색할 수 있으며 Mac에서는 영상·오디오 속 말도 검색합니다.",
          "문서에는 Chrome, Edge, Arc, Brave, Firefox, Safari용 브라우저 확장 프로그램, 이미지 압축·배경 제거·AI 확대 같은 내장 도구, AI 검토 대기열에서 수락하는 태그 제안, 파일을 라이브러리로 복사하지 않고 원래 위치에 연결하는 옵션도 설명되어 있습니다."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "모델과 검색",
        "content": [
          "**Mac에서 Refto의 로컬 AI는 세 가지 팩으로 나뉩니다: Basic(약 1.3GB, 기본), Search(약 0.7GB 추가, 음성 인식), Vision(약 1.7GB 추가, 선택형 비전-언어 모델).** 문서에 따르면 Basic은 macOS에 내장된 Apple Vision과 멀티모달 임베딩 모델을 씁니다. Search 팩을 켜면 개발사는 메모리 16GB 이상을 권장합니다.",
          "문서에 따르면 Windows 팩은 llama.cpp로 실행됩니다. Basic은 검색 모델(약 0.9GB)과 Windows 내장 글자 인식이며, Vision은 약 1.9GB를 더합니다(메모리 24GB 이상 PC는 더 큰 모델). 음성 인식은 아직 없습니다. 변경 내역은 Windows용으로 EmbeddingGemma 2, Qwen3.5-2B, Gemma 4 E4B를 언급합니다. PromptQuorum은 앱을 설치하거나 실행하지 않았습니다."
        ],
        "columns": [
          "부분",
          "개발사의 설명"
        ],
        "rows": [
          {
            "부분": "Basic 팩",
            "개발사의 설명": "Mac 약 1.3GB(Apple Vision + 임베딩), Windows 약 0.9GB"
          },
          {
            "부분": "Search 팩",
            "개발사의 설명": "약 0.7 GB 추가; 음성 인식"
          },
          {
            "부분": "Vision 팩",
            "개발사의 설명": "약 1.7 GB 추가; 선택 사항"
          },
          {
            "부분": "이미지 속 글자",
            "개발사의 설명": "Apple Vision(Mac), Windows 글자 인식(PC)"
          },
          {
            "부분": "검색 방식",
            "개발사의 설명": "글, 이미지, 색상, 비슷한 항목"
          },
          {
            "부분": "Cloud AI(선택)",
            "개발사의 설명": "베타, 로그인·안내·크레딧, 기본 꺼짐"
          },
          {
            "부분": "다운로드",
            "개발사의 설명": "한 번, Hugging Face 또는 미러"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보, 네트워크, 에이전트",
        "content": [
          "**개발사에 따르면 파일, 색인, 모델 결과는 컴퓨터에 남으며, 앱의 분석은 끌 수 있는 익명 플러그인 설치 집계뿐입니다. 유일한 예외는 선택형 Cloud AI(베타)입니다.** 개인정보 처리방침에는 앱이 온라인에 접속하는 경우가 나열되어 있습니다. PromptQuorum은 네트워크 트래픽을 검사하거나 이 진술을 검증하지 않았습니다."
        ],
        "items": [
          "체험과 라이선스: 앱은 첫 실행 때와 체험 중 일주일에 한 번가량 앱 버전, 첫 실행 시각, 해시 처리한 하드웨어 식별자를 보냅니다. 코드를 쓰면 코드, 컴퓨터 이름과 모델, macOS 또는 Windows 버전도 보냅니다. 방침에 따르면 파일이나 사용 방식에 관한 정보는 보내지 않습니다.",
          "Cloud AI(선택, 베타): 방침에 따르면 앱에서 Refto 계정에 로그인하고 Cloud AI 안내에 동의한 뒤 켤 때까지는 꺼져 있습니다. 방침에 따르면 켜면 선택한 항목만 개발사 서버를 거쳐 Alibaba Cloud Model Studio로 전송됩니다. 전송되는 것은 EXIF와 GPS 정보를 제거하고 긴 변을 512픽셀로 줄인 이미지, 영상의 몇몇 프레임, 짧은 텍스트 발췌, 태그 이름, 그리고 끄지 않은 경우 파일 이름입니다. 방침에 따르면 원본 파일과 파일 경로는 전송되지 않고, 중국 본토 계정은 Alibaba Cloud의 베이징 리전을, 그 밖의 계정은 싱가포르 리전을 사용하며, 분석에는 선불 크레딧이 사용됩니다.",
          "업데이트와 모델: 앱은 하루 한 번 업데이트 피드를 읽고, 모델은 Hugging Face 또는 방침에 언급된 미러에서 한 번 내려받습니다.",
          "저장한 웹 페이지와 사진은 원래 사이트에서 가져옵니다. 브라우저 확장 프로그램은 저장한 내용을 같은 컴퓨터의 앱으로 보내며, 방침에 따르면 저장 내용이나 방문 기록을 개발사에 보내지 않습니다.",
          "다운로드 페이지는 개발사 사이트의 무료 계정이 필요합니다. 사이트는 로그인과 다운로드를 기록하며, 방침에 따르면 페이지 집계에 Google Analytics를 쓰고 쿠키는 동의한 뒤에만 사용합니다. 방침은 일부 소프트웨어 디렉터리에는 계정이 필요 없는 설치 파일 직접 링크가 있다고도 밝힙니다.",
          "에이전트: 문서는 내장 로컬 MCP 서버와 refto 명령을 설명하며 기본적으로 꺼져 있습니다. 쓰기 스위치를 끄면 에이전트는 읽기와 검색만 할 수 있고, 문서에 따르면 항목을 삭제할 수 있는 도구는 없으며 도구의 결과는 원본을 덮어쓰지 않습니다.",
          "문서는 macOS 또는 Windows 사용자 계정의 모든 로컬 프로그램이 로컬 API 토큰을 읽을 수 있다고 덧붙이며, 권한 스위치는 실수에 의한 수정을 막는 장치이지 OS 수준의 샌드박스가 아니라고 설명합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Refto와 대안 비교",
        "content": [
          "다음 사진 및 파일 검색 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Refto",
            "이럴 때 선택": "로컬 검색이 되는 Mac·Windows 라이브러리를 원할 때",
            "가격": "15일 체험; 1회 결제"
          },
          {
            "도구": "[PixaFind](/ko/power-local-llm/pixafind-review)",
            "이럴 때 선택": "Windows, Mac, Linux에서 의미 기반 파일 검색이 필요할 때",
            "가격": "프리미엄; 독점"
          },
          {
            "도구": "[Media Search](/ko/power-local-llm/media-search-review)",
            "이럴 때 선택": "Android 폰의 로컬 파일을 무료로 기기 내에서 검색하고 싶을 때",
            "가격": "무료; Apache-2.0"
          },
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "이럴 때 선택": "iPhone·Android 앱이 있는 자체 호스팅 사진 라이브러리가 필요할 때",
            "가격": "무료; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Refto는 무료입니까?",
            "a": "개발사에 따르면 체험 기간에만 무료입니다. 컴퓨터마다 모든 기능을 15일 동안 무료로 쓸 수 있고, 그 뒤에는 가격 페이지에 2대 $18.99 또는 3대 $24.99로 표시된 1회 결제 라이선스가 필요합니다. Mac과 Windows를 자유롭게 섞을 수 있고 업데이트가 포함되며 구독은 없습니다. 구매 후 14일 이내 전액 환불이 제공됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "Refto는 오프라인에서 동작합니까?",
            "a": "개발사에 따르면 모델을 받은 뒤에는 됩니다. 검색은 컴퓨터에서 실행되며 수집한 링크만 인터넷이 필요합니다. 첫 실행에는 모델 다운로드용 연결이 필요하고, 체험이나 라이선스는 일주일에 한 번가량 확인됩니다. 약관에 따르면 라이선스 확인 뒤 최대 30일은 연결 없이 동작합니다. Cloud AI를 켜면 연결이 필요합니다."
          },
          {
            "q": "Refto는 내 파일을 클라우드에 업로드합니까?",
            "a": "개발사에 따르면 기본적으로는 올리지 않습니다. AI는 컴퓨터에서 실행되고 파일, 색인, 결과는 그곳에 남습니다. 선택형 Cloud AI(베타)는 고른 항목을 분석할 수 있습니다. 방침에 따르면 로그인하고 안내에 동의해 켜기 전까지는 꺼져 있으며, 선불 크레딧을 쓰고 축소 사본(512픽셀 이미지, 영상 프레임, 텍스트 발췌)만 보내며 원본은 보내지 않습니다. 켜기 전에 개인정보 처리방침을 읽으십시오."
          },
          {
            "q": "이미지와 PDF 속 한국어도 읽을 수 있습니까?",
            "a": "문서에 따르면 Refto는 이미지와 PDF 속 글자를 Mac에서는 Apple Vision으로, PC에서는 Windows 내장 글자 인식으로 읽습니다. 변경 내역은 Apple Vision 지원 언어로 중국어, 영어, 일본어, 한국어를 나열합니다. 0.1.0-beta.25부터 앱 화면은 영어와 중국어 외에 일본어, 한국어, 프랑스어, 독일어, 스페인어(중남미), 포르투갈어(브라질)를 지원합니다. 음성 인식 모델이나 Windows 글자 인식의 지원 언어는 개발사가 밝히지 않았습니다."
          },
          {
            "q": "AI 에이전트가 내 라이브러리를 사용할 수 있습니까?",
            "a": "문서에 따르면 가능합니다. 로컬 MCP 서버와 refto 명령으로 Claude Code, Codex, Cursor 등 MCP 클라이언트가 열려 있는 라이브러리를 검색할 수 있고, 쓰기나 도구 실행은 사용자가 해당 권한을 켠 경우에만 할 수 있습니다. 이 기능은 기본적으로 꺼져 있으며, 문서에 따르면 권한 스위치는 운영체제 수준의 샌드박스가 아닙니다."
          },
          {
            "q": "Windows나 Intel Mac에서 실행됩니까?",
            "a": "Windows에서는 되고 Intel Mac에서는 안 됩니다. Refto는 0.1.0-beta.25(2026년 12월 30일)부터 64비트(x64·Arm64) Windows 10(2004 이상)·11용 공개 베타입니다. 개발사에 따르면 화면 녹화, 음성 메모, 전사, 배경 제거, 노치 선반(Windows는 상단 선반), Safari 확장은 Mac 전용이며 Linux는 지원하지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Refto는 이미지, 영상, 오디오, PDF를 모아 설명으로 찾고 싶고, 15일 체험 뒤 1회 라이선스를 구매하는 비공개 소스 베타를 받아들일 수 있는 macOS 15 이상 Apple silicon Mac 및 Windows 10·11 사용자에게 맞습니다.",
          "유의점: 있는 그대로 제공되는 베타 소프트웨어이며, 다운로드 페이지는 무료 계정을 요구합니다. Intel Mac과 Linux 빌드는 없고, Windows 버전은 일부 Mac 기능이 없으며 설치 프로그램은 아직 서명되지 않았습니다. 체험과 라이선스는 일주일에 한 번가량 개발사에 확인됩니다. 개인정보와 로컬 처리에 관한 설명은 개발사의 것이며, 선택형 Cloud AI를 켜면 고른 항목의 축소 사본이 클라우드 서비스로 전송됩니다. PromptQuorum은 앱을 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Refto 웹사이트](https://refto.one) — 제품 개요와 FAQ.",
          "[가격](https://refto.one/app/pricing) — 체험, 라이선스 가격, 환불.",
          "[다운로드 페이지](https://refto.one/app/download) — 버전, 파일 크기, 요구 사항.",
          "[변경 내역](https://refto.one/app/changelog) — 릴리스 날짜와 기능 설명.",
          "[개인정보 처리방침](https://refto.one/privacy) — 컴퓨터에 남는 것, 앱이 접속하는 경우, Cloud AI가 보내는 내용.",
          "[이용약관](https://refto.one/terms) — 베타 상태, 라이선스, 판매자.",
          "[로컬 AI와 시각 검색 문서](https://refto.one/app/docs/local-ai-and-search) — 모델 팩, 검색 방식, Cloud AI.",
          "[에이전트 문서](https://refto.one/app/docs/for-agents) — MCP 서버, CLI, 권한 스위치.",
          "[설치와 업데이트 문서](https://refto.one/app/docs/install-and-updates) — 시스템 요구 사항.",
          "[ActNow](https://actnow.dev) — 로컬 우선 앱을 소개하는 개발사 사이트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PixaFind 리뷰](/ko/power-local-llm/pixafind-review) — 데스크톱에서 의미 기반 파일 검색.",
          "[Media Search 리뷰](/ko/power-local-llm/media-search-review) — Android에서 사진·영상·오디오 기기 내 검색.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
