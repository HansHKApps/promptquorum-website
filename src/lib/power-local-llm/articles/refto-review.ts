// Refto Review: Mac app (beta) that finds images, videos, audio, PDFs and web pages by content with AI models that, per the maker, run on the Mac
// Slug: refto-review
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
      "fact": "Refto keeps images, videos, audio, PDFs, documents and web pages in one library on your Mac and finds them by what they show and say, with the AI models running on the Mac by default.",
      "sourceUrl": "https://refto.one/about",
      "readDate": "2026-12-29"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-en.webp",
    "title": "Refto Review: On-Device AI Search for Images, Videos and PDFs on Mac",
    "seoTitle": "Refto Review: AI Search for Images, Videos and PDFs on Mac",
    "intro": "Refto is a Mac app from the maker ActNow that keeps images, videos, audio, PDFs, documents and web pages in one local library and finds them by what they show and say. According to the maker, the AI models run on the Mac by default and your files, their index and the model output stay there unless you turn on the optional Cloud AI (beta), which sends scaled-down copies of the items you choose, never the original files. It is a beta for Apple silicon with a 15-day free trial and a one-time paid licence. This review covers models, privacy, price and limits.",
    "metaDescription": "Refto is a Mac beta app that finds images, videos and PDFs by content. Per the maker, AI runs on the Mac; Cloud AI is optional. Price and privacy checked.",
    "twitterDescription": "Refto review: Mac beta app that finds images, videos, audio and PDFs by content with AI models that, per the maker, run on the Mac by default, with optional Cloud AI. Not hands-on tested.",
    "audience": "Mac users on Apple silicon who collect images, videos, audio and PDFs, want to find them by describing them with AI that runs on the Mac by default, and need the price, model, privacy and beta facts, including the optional Cloud AI.",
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
    "leadAnswerBlock": "**Refto is a Mac app (beta, Apple silicon, macOS 15 or later) that keeps images, videos, audio, PDFs, documents and web pages in a local library and finds them by what they show and say; according to the maker, the AI models run on the Mac by default and files, index and model output stay there unless you turn on the optional Cloud AI (beta).** The default model pack is about 1.3 GB, the app is closed source, and after a 15-day free trial it is a one-time purchase. According to the maker, Cloud AI, added in beta 22 on 28 December 2026, uses prepaid credits and sends only scaled-down copies of the items you choose. This review rests on the maker's pages and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Refto run its AI on the Mac?",
        "answer": "Yes by default, according to the maker. The privacy policy says the models that understand the library (search by what a picture shows, the text in images and PDFs, what is said in a video) run on the Mac, and that files, their index and what the models make of them stay there. The one exception is the optional Cloud AI (beta), added on 28 December 2026: it is off until you sign in, accept a notice and turn it on, and then, according to the policy, it sends only scaled-down copies of the items you choose. The models are downloaded once from Hugging Face or a mirror of it; the default Basic pack is about 1.3 GB.",
        "bullets": [
          "Closed source; 15-day free trial on each Mac, then a one-time licence. Cloud AI is optional and uses prepaid credits.",
          "macOS 15 or later on Apple silicon (M1 or later); Windows is listed as in development.",
          "Latest release read: 0.1.0-beta.23, published on 28 December 2026."
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Refto is a Mac beta app that finds your images, videos, audio, PDFs and web pages by what they show and say, using AI models that, according to the maker, run on your Mac by default."
          },
          {
            "type": "plain-terms",
            "text": "You collect items into a library, Refto downloads its models once and indexes them, and you search by describing an item, dropping in a picture or typing words found inside it. According to the maker, nothing is uploaded unless you turn on the optional Cloud AI; the privacy policy lists trial and licence checks, updates, model downloads, fetching the pages you save, anonymous plugin install counts (which you can turn off) and Cloud AI as the times the app goes online."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.23 (28 December 2026) for Apple silicon Macs on macOS 15 or later; Windows is listed as in development.",
          "According to the policy, the optional Cloud AI (beta) is off until you sign in, accept a notice and turn it on; it uses prepaid credits and sends only scaled-down copies of the items you choose, not the originals.",
          "Closed source; 15-day free trial on each Mac, then a one-time licence listed at $12.99 for 2 Macs or $16.99 for 3 Macs, updates included.",
          "The default model pack is about 1.3 GB, with optional speech-to-text and vision packs; the maker says search works offline once the models are downloaded.",
          "A built-in local MCP server and a refto command are off by default; the docs say the first agent write asks for your permission and that this is not an OS-level sandbox."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Refto",
        "content": [
          "**Download the DMG installer from the Refto website after signing in with a free account.** The download page offers a Mac installer for Apple silicon; the trial starts when the app first opens."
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
            "Item": "Mac download",
            "Link": "[Mac download](https://refto.one/app/download)"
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
        "note": "The maker lists a 15-day free trial on each Mac with every feature, then a one-time licence; the terms call the Mac app beta software provided as is. The download page does not say whether the build is notarized by Apple."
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
            "Refto": "0.1.0-beta.23 (beta)"
          },
          {
            "Attribute": "Released",
            "Refto": "28 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Refto": "Release 28 December 2026"
          },
          {
            "Attribute": "Licence",
            "Refto": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "Refto": "macOS 15+, Apple silicon"
          },
          {
            "Attribute": "Trial",
            "Refto": "15 days per Mac, all features"
          },
          {
            "Attribute": "Price",
            "Refto": "$12.99 (2 Macs) / $16.99 (3 Macs)"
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
          "**Refto collects images, videos, audio, PDFs, documents and web pages in libraries on your Mac and finds them by what they show and say.** According to the maker's documentation, you can type a description such as \"serif typography poster\", drop a picture into the search field to find look-alikes, filter by colour, and search the text inside screenshots and PDFs and the spoken words in video and audio.",
          "The docs also describe a browser extension for Chrome, Edge, Arc, Brave, Firefox and Safari, built-in tools such as image compression, background removal and AI upscaling, tag suggestions that you accept in an AI Review queue, and the option to link files where they are instead of copying them into the library."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Models and Search",
        "content": [
          "**Refto organises its on-device AI into three packs: Basic (about 1.3 GB, the default), Search (about 0.7 GB more, adds speech-to-text) and Vision (about 1.7 GB more, an optional vision-language model).** According to the docs, the Basic pack uses Apple Vision, which is built into macOS, plus a multimodal embedding model; the maker recommends 16 GB or more of memory if you enable the Search pack.",
          "The maker's Mac documentation names no individual models (its changelog names three, but only for the Windows engine that is still in development), and PromptQuorum did not install the app or run them. The terms say each downloaded model has its own licence, shown in the app settings."
        ],
        "columns": [
          "Part",
          "What the maker says"
        ],
        "rows": [
          {
            "Part": "Basic pack",
            "What the maker says": "About 1.3 GB; Apple Vision + embedding model"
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
            "What the maker says": "Apple Vision, on the Mac"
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
          "**According to the maker, files, their index and what the models make of them stay on the Mac, and the Mac app has no analytics beyond anonymous plugin install counts, which you can turn off; the one exception is the optional Cloud AI (beta).** The privacy policy lists the cases in which the app goes online; PromptQuorum did not inspect network traffic or verify these statements."
        ],
        "items": [
          "Trial and licence: the app contacts the maker about once a week, sending its version, the Mac's name and model, the macOS version and a hashed hardware identifier; the policy says nothing about your files or how you use the app is sent.",
          "Cloud AI (optional, beta): the policy says it is off until you sign in to a Refto account in the app, accept the Cloud AI notice and turn it on. According to the policy, it then sends only the items you choose, through the maker's server, to Alibaba Cloud Model Studio: images scaled to 512 pixels without EXIF or GPS data, a few video frames, short text excerpts, your tag names and, unless you switch it off, the file name. The policy also says original files and file paths are never sent, accounts in mainland China use Alibaba Cloud's Beijing region and all others its Singapore region, and analyses use prepaid credits.",
          "Updates and models: the app reads the update feed once a day, and the models are downloaded once from Hugging Face or a mirror of it named in the policy.",
          "Saved web pages and pictures are fetched from the site they are on. The browser extension sends saves to the app on the same Mac, and the policy says it does not send saves or browsing history to the maker.",
          "Downloading the installer needs a free account on the maker's website; the website logs sign-ins and downloads and, per the policy, uses Google Analytics for page counts, with cookies only after you accept.",
          "Agents: the docs describe a built-in local MCP server and a refto command, off by default. With the write switch off, agents can read and search; the docs say no tool can delete items and that results of tools never overwrite originals.",
          "The docs add that any local program under your macOS user account can read the local API token, and call the permission switches safeguards against accidental edits, not an OS-level sandbox."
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
            "Pick it when": "You want a Mac library for images, videos and PDFs with on-device search",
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
            "a": "Only for the trial, according to the maker. Refto is free for 15 days on each Mac with every feature, then needs a one-time licence that the pricing page lists at $12.99 for 2 Macs or $16.99 for 3 Macs, with updates included and no subscription. A full refund within 14 days of buying is offered. The pricing page labels the offer as early-bird pricing through 31 December 2027, with regular prices to return afterwards; check it for the current amount."
          },
          {
            "q": "Does Refto work offline?",
            "a": "According to the maker, yes once the models are downloaded: search runs on the Mac and only the links you collect need the internet. The first start needs a connection for the model download, and the trial and licence are checked with the maker about once a week; the terms say the app keeps working for up to 30 days without a connection after a licence check. Cloud AI, if you turn it on, needs a connection."
          },
          {
            "q": "Does Refto upload my files to the cloud?",
            "a": "Not by default, according to the maker: the AI runs on the Mac, and files, index and model output stay there. Since 0.1.0-beta.22 (28 December 2026) an optional Cloud AI (beta) can analyse items you choose. According to the policy, it is off until you sign in, accept the notice and turn it on, uses prepaid credits, and sends only scaled-down copies (512-pixel images, video frames, text excerpts), never the original files. Read the privacy policy before you turn it on."
          },
          {
            "q": "Which languages can it read in pictures and PDFs?",
            "a": "According to the changelog, Apple Vision reads text in pictures and in scanned PDF pages in Chinese, English, Japanese and Korean. The changelog mentions an English and a Chinese app interface and no other interface languages, and the maker does not state which languages the speech-to-text model supports."
          },
          {
            "q": "Can AI agents use my library?",
            "a": "According to the docs, yes: a local MCP server and the refto command let Claude Code, Codex, Cursor and other MCP clients search the open library, and write or run tools only after you switch those permissions on. The feature is off by default, and the docs say the permission switches are not an OS-level sandbox."
          },
          {
            "q": "Does it run on Windows or Intel Macs?",
            "a": "Not at the moment, according to the maker. The download page requires macOS 15 or later on Apple silicon (M1 or later), and the website lists Windows as in development with a beta waitlist."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Refto suits Apple-silicon Mac users on macOS 15 or later who collect images, videos, audio and PDFs, want to find them by describing them, and accept a closed-source beta with a one-time licence after a 15-day trial.",
          "The reservations: it is beta software the terms provide as is, the installer needs a free account, there is no Windows or Intel Mac build, the maker's Mac pages name no models, the trial and licence checks contact the maker weekly, the privacy and local-processing statements are the maker's own, the optional Cloud AI sends scaled-down copies of chosen items to a cloud service once you turn it on, and PromptQuorum did not test the app hands-on."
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
          "[Privacy policy](https://refto.one/privacy) — what stays on the Mac, when the app goes online and what Cloud AI sends.",
          "[Terms](https://refto.one/terms) — beta status, licence, seller.",
          "[Local AI and visual search docs](https://refto.one/app/docs/local-ai-and-search) — model packs, search modes and Cloud AI.",
          "[Agents docs](https://refto.one/app/docs/for-agents) — MCP server, CLI and permission switches.",
          "[Install and updates docs](https://refto.one/app/docs/install-and-updates) — system requirements.",
          "[ActNow](https://actnow.dev) — maker site listing its local-first Mac apps."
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-de.webp",
    "title": "Refto im Test: KI-Suche auf dem Gerät für Bilder, Videos und PDFs am Mac",
    "seoTitle": "Refto im Test: KI-Suche auf dem Mac für Bilder und PDFs",
    "intro": "Refto ist eine Mac-App des Entwicklers ActNow, die Bilder, Videos, Audiodateien, PDFs, Dokumente und Webseiten in einer lokalen Bibliothek bündelt und nach dem findet, was sie zeigen und sagen. Laut Hersteller laufen die KI-Modelle standardmäßig auf dem Mac, und Ihre Dateien, deren Index und die Modellergebnisse bleiben dort, solange Sie die optionale Funktion Cloud AI (Beta) nicht einschalten; sie sendet verkleinerte Kopien der von Ihnen gewählten Inhalte, nie die Originaldateien. Es ist eine Beta für Apple Silicon mit 15 Tagen kostenloser Testphase und einer einmaligen, kostenpflichtigen Lizenz. Dieser Test behandelt Modelle, Datenschutz, Preis und Grenzen.",
    "metaDescription": "Refto ist eine Mac-Beta-App, die Bilder, Videos und PDFs nach Inhalt findet. Laut Hersteller läuft die KI auf dem Mac, Cloud AI optional. Preis geprüft.",
    "twitterDescription": "Refto im Test: Mac-Beta-App, die Bilder, Videos, Audio und PDFs nach Inhalt findet; laut Hersteller läuft die KI standardmäßig auf dem Mac, Cloud AI optional. Nicht praktisch getestet.",
    "audience": "Mac-Nutzer mit Apple Silicon, die Bilder, Videos, Audiodateien und PDFs sammeln, sie per Beschreibung mit einer KI wiederfinden wollen, die standardmäßig auf dem Mac läuft, und Fakten zu Preis, Modell, Datenschutz, Beta-Status und zur optionalen Cloud AI brauchen.",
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
    "leadAnswerBlock": "**Refto ist eine Mac-App (Beta, Apple Silicon, macOS 15 oder neuer), die Bilder, Videos, Audiodateien, PDFs, Dokumente und Webseiten in einer lokalen Bibliothek bündelt und nach dem findet, was sie zeigen und sagen; laut Hersteller laufen die KI-Modelle standardmäßig auf dem Mac, und Dateien, Index und Modellergebnisse bleiben dort, solange Sie die optionale Funktion Cloud AI (Beta) nicht einschalten.** Das Standard-Modellpaket ist etwa 1,3 GB groß, die App ist Closed Source, und nach 15 Tagen kostenloser Testphase wird sie einmalig gekauft. Laut Hersteller verbraucht Cloud AI, mit Beta 22 am 28. Dezember 2026 hinzugekommen, vorausbezahlte Credits und sendet nur verkleinerte Kopien der von Ihnen gewählten Inhalte. Dieser Test stützt sich auf die Seiten und die Dokumentation des Herstellers, nicht auf praktisches Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von Refto auf dem Mac?",
        "answer": "Ja, standardmäßig und laut Hersteller. Die Datenschutzerklärung sagt, die Modelle, die die Bibliothek verstehen (Suche nach dem Bildinhalt, Text in Bildern und PDFs, gesprochene Worte in Videos), liefen auf dem Mac, und Dateien, ihr Index und das, was die Modelle daraus machen, blieben dort. Die einzige Ausnahme ist die optionale Funktion Cloud AI (Beta), die am 28. Dezember 2026 hinzukam: Sie ist aus, bis Sie sich anmelden, einen Hinweis akzeptieren und sie einschalten, und sendet dann laut Richtlinie nur verkleinerte Kopien der von Ihnen gewählten Inhalte. Die Modelle werden einmalig von Hugging Face oder einem Spiegel davon geladen; das Standardpaket Basic ist etwa 1,3 GB groß.",
        "bullets": [
          "Closed Source; 15 Tage kostenlos testen pro Mac, danach eine einmalige Lizenz. Cloud AI ist optional und verbraucht vorausbezahlte Credits.",
          "macOS 15 oder neuer auf Apple Silicon (M1 oder neuer); Windows ist als in Entwicklung aufgeführt.",
          "Zuletzt gelesenes Release: 0.1.0-beta.23 vom 28. Dezember 2026."
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Refto ist eine Mac-Beta-App, die Ihre Bilder, Videos, Audiodateien, PDFs und Webseiten nach dem findet, was sie zeigen und sagen, mit KI-Modellen, die laut Hersteller standardmäßig auf Ihrem Mac laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie sammeln Inhalte in einer Bibliothek, Refto lädt seine Modelle einmalig und indiziert sie, und Sie suchen, indem Sie einen Inhalt beschreiben, ein Bild hineinziehen oder Wörter eintippen, die darin vorkommen. Laut Hersteller wird nichts hochgeladen, solange Sie die optionale Cloud AI nicht einschalten; die Datenschutzerklärung nennt Test- und Lizenzprüfungen, Updates, Modell-Downloads, den Abruf gespeicherter Webseiten, anonyme Zählungen von Plugin-Installationen (abschaltbar) und Cloud AI als die Fälle, in denen die App online geht."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.23 (28. Dezember 2026) für Macs mit Apple Silicon ab macOS 15; Windows ist als in Entwicklung aufgeführt.",
          "Laut Richtlinie ist die optionale Cloud AI (Beta) aus, bis Sie sich anmelden, einen Hinweis akzeptieren und sie einschalten; sie verbraucht vorausbezahlte Credits und sendet nur verkleinerte Kopien der gewählten Inhalte, nicht die Originale.",
          "Closed Source; 15 Tage kostenlos testen pro Mac, danach eine einmalige Lizenz, die mit 12,99 $ für 2 Macs oder 16,99 $ für 3 Macs angegeben ist, Updates inklusive.",
          "Das Standard-Modellpaket ist etwa 1,3 GB groß, dazu optionale Pakete für Spracherkennung und Bildverständnis; laut Hersteller funktioniert die Suche offline, sobald die Modelle geladen sind.",
          "Ein integrierter lokaler MCP-Server und ein refto-Befehl sind standardmäßig aus; laut Dokumentation fragt der erste Schreibzugriff eines Agenten um Erlaubnis, und das ist keine Sandbox auf Betriebssystemebene."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Refto holen",
        "content": [
          "**Laden Sie das DMG-Installationsabbild von der Refto-Website, nachdem Sie sich mit einem kostenlosen Konto angemeldet haben.** Die Download-Seite bietet ein Mac-Installationsprogramm für Apple Silicon; die Testphase beginnt beim ersten Start der App."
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
            "Angebot": "Mac-Download",
            "Link": "[Mac-Download](https://refto.one/app/download)"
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
        "note": "Der Hersteller nennt 15 Tage kostenlose Testphase pro Mac mit allen Funktionen, danach eine einmalige Lizenz; die Nutzungsbedingungen bezeichnen die Mac-App als Beta-Software, die ohne Gewähr bereitgestellt wird. Die Download-Seite sagt nicht, ob der Build von Apple notarisiert ist."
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
            "Refto": "0.1.0-beta.23 (Beta)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Refto": "28. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Refto": "Release 28. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Refto": "Proprietär, Closed Source"
          },
          {
            "Merkmal": "Plattform",
            "Refto": "macOS 15+, Apple Silicon"
          },
          {
            "Merkmal": "Testphase",
            "Refto": "15 Tage pro Mac, alle Funktionen"
          },
          {
            "Merkmal": "Preis",
            "Refto": "12,99 $ (2 Macs) / 16,99 $ (3 Macs)"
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
          "**Refto sammelt Bilder, Videos, Audiodateien, PDFs, Dokumente und Webseiten in Bibliotheken auf Ihrem Mac und findet sie nach dem, was sie zeigen und sagen.** Laut Dokumentation des Herstellers können Sie eine Beschreibung wie „serif typography poster“ eintippen, ein Bild in das Suchfeld ziehen, um ähnliche zu finden, nach Farbe filtern und den Text in Screenshots und PDFs sowie gesprochene Worte in Video und Audio durchsuchen.",
          "Die Dokumentation beschreibt außerdem eine Browser-Erweiterung für Chrome, Edge, Arc, Brave, Firefox und Safari, eingebaute Werkzeuge wie Bildkomprimierung, Hintergrundentfernung und KI-Hochskalierung, Tag-Vorschläge, die Sie in einer KI-Prüfliste annehmen, und die Möglichkeit, Dateien am Ursprungsort zu verknüpfen, statt sie in die Bibliothek zu kopieren."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modelle und Suche",
        "content": [
          "**Refto gliedert seine KI auf dem Gerät in drei Pakete: Basic (etwa 1,3 GB, Standard), Search (etwa 0,7 GB zusätzlich, ergänzt Spracherkennung) und Vision (etwa 1,7 GB zusätzlich, ein optionales Bild-Sprach-Modell).** Laut Dokumentation nutzt das Basic-Paket Apple Vision, das in macOS eingebaut ist, plus ein multimodales Embedding-Modell; bei aktiviertem Search-Paket empfiehlt der Hersteller mindestens 16 GB Arbeitsspeicher.",
          "Die Mac-Dokumentation des Herstellers nennt keine einzelnen Modelle (sein Änderungsprotokoll nennt drei, aber nur für die noch in Entwicklung befindliche Windows-Engine), und PromptQuorum hat die App weder installiert noch die Modelle ausgeführt. Laut Nutzungsbedingungen hat jedes geladene Modell eine eigene Lizenz, die in den App-Einstellungen angezeigt wird."
        ],
        "columns": [
          "Teil",
          "Was der Hersteller sagt"
        ],
        "rows": [
          {
            "Teil": "Basic-Paket",
            "Was der Hersteller sagt": "Etwa 1,3 GB; Apple Vision + Embedding-Modell"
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
            "Was der Hersteller sagt": "Apple Vision, auf dem Mac"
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
          "**Laut Hersteller bleiben Dateien, ihr Index und das, was die Modelle daraus machen, auf dem Mac, und die Mac-App enthält keine Analytics außer anonymen Zählungen von Plugin-Installationen, die sich abschalten lassen; die einzige Ausnahme ist die optionale Cloud AI (Beta).** Die Datenschutzerklärung führt die Fälle auf, in denen die App online geht; PromptQuorum hat den Netzwerkverkehr nicht geprüft und diese Aussagen nicht verifiziert."
        ],
        "items": [
          "Test und Lizenz: Die App kontaktiert den Hersteller etwa einmal pro Woche und sendet Version, Namen und Modell des Macs, die macOS-Version und eine gehashte Hardware-Kennung; laut Erklärung wird nichts über Ihre Dateien oder Ihre Nutzung gesendet.",
          "Cloud AI (optional, Beta): Laut Richtlinie ist sie aus, bis Sie sich in der App bei einem Refto-Konto anmelden, den Cloud-AI-Hinweis akzeptieren und sie einschalten. Laut Richtlinie sendet sie dann nur die von Ihnen gewählten Inhalte über den Server des Herstellers an Alibaba Cloud Model Studio: auf 512 Pixel verkleinerte Bilder ohne EXIF- und GPS-Daten, einige Videobilder, kurze Textauszüge, Ihre Tag-Namen und, sofern Sie es nicht abschalten, den Dateinamen. Außerdem werden laut Richtlinie Originaldateien und Dateipfade nie gesendet, Konten in Festlandchina nutzen die Region Peking von Alibaba Cloud, alle anderen die Region Singapur, und Analysen verbrauchen vorausbezahlte Credits.",
          "Updates und Modelle: Die App liest den Update-Feed einmal täglich, und die Modelle werden einmalig von Hugging Face oder einem in der Erklärung genannten Spiegel geladen.",
          "Gespeicherte Webseiten und Bilder werden von der jeweiligen Seite abgerufen. Die Browser-Erweiterung sendet Speicherungen an die App auf demselben Mac, und laut Erklärung sendet sie weder Speicherungen noch den Browserverlauf an den Hersteller.",
          "Für den Download des Installers ist ein kostenloses Konto auf der Hersteller-Website nötig; die Website protokolliert Anmeldungen und Downloads und nutzt laut Erklärung Google Analytics für Seitenzahlen, mit Cookies erst nach Ihrer Zustimmung.",
          "Agenten: Die Dokumentation beschreibt einen integrierten lokalen MCP-Server und einen refto-Befehl, standardmäßig aus. Bei ausgeschaltetem Schreibschalter können Agenten lesen und suchen; laut Dokumentation kann kein Werkzeug Inhalte löschen, und Ergebnisse von Werkzeugen überschreiben nie die Originale.",
          "Die Dokumentation ergänzt, dass jedes lokale Programm unter Ihrem macOS-Benutzerkonto das lokale API-Token lesen kann, und bezeichnet die Berechtigungsschalter als Schutz vor versehentlichen Änderungen, nicht als Sandbox auf Betriebssystemebene."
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
            "Wählen, wenn": "Sie am Mac eine Bibliothek für Bilder, Videos und PDFs mit lokaler Suche wollen",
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
            "a": "Laut Hersteller nur für die Testphase. Refto ist 15 Tage pro Mac mit allen Funktionen kostenlos, danach ist eine einmalige Lizenz nötig, die die Preisseite mit 12,99 $ für 2 Macs oder 16,99 $ für 3 Macs nennt, Updates inklusive und ohne Abo. Eine volle Erstattung innerhalb von 14 Tagen nach dem Kauf wird angeboten. Die Preisseite kennzeichnet das Angebot als Early-Bird-Preis bis zum 31. Dezember 2027, danach sollen die regulären Preise zurückkehren; prüfen Sie dort den aktuellen Betrag. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            "q": "Funktioniert Refto offline?",
            "a": "Laut Hersteller ja, sobald die Modelle geladen sind: Die Suche läuft auf dem Mac, und nur die Links, die Sie sammeln, brauchen Internet. Der erste Start braucht eine Verbindung für den Modell-Download, und Test und Lizenz werden etwa einmal pro Woche beim Hersteller geprüft; laut Nutzungsbedingungen läuft die App nach einer Lizenzprüfung bis zu 30 Tage ohne Verbindung weiter. Cloud AI braucht, wenn Sie sie einschalten, eine Verbindung."
          },
          {
            "q": "Lädt Refto meine Dateien in die Cloud hoch?",
            "a": "Standardmäßig nicht, laut Hersteller: Die KI läuft auf dem Mac, und Dateien, Index und Modellergebnisse bleiben dort. Seit 0.1.0-beta.22 (28. Dezember 2026) kann eine optionale Cloud AI (Beta) von Ihnen gewählte Inhalte analysieren. Laut Richtlinie ist sie aus, bis Sie sich anmelden, den Hinweis akzeptieren und sie einschalten, verbraucht vorausbezahlte Credits und sendet nur verkleinerte Kopien (Bilder mit 512 Pixeln, Videobilder, Textauszüge), nie die Originaldateien. Lesen Sie die Datenschutzerklärung, bevor Sie sie einschalten."
          },
          {
            "q": "Welche Sprachen kann es in Bildern und PDFs lesen?",
            "a": "Laut Änderungsprotokoll liest Apple Vision Text in Bildern und in gescannten PDF-Seiten auf Chinesisch, Englisch, Japanisch und Koreanisch. Das Änderungsprotokoll erwähnt eine englische und eine chinesische App-Oberfläche und keine weiteren Oberflächensprachen, und der Hersteller nennt nicht, welche Sprachen das Spracherkennungsmodell unterstützt."
          },
          {
            "q": "Können KI-Agenten meine Bibliothek nutzen?",
            "a": "Laut Dokumentation ja: Ein lokaler MCP-Server und der refto-Befehl lassen Claude Code, Codex, Cursor und andere MCP-Clients die geöffnete Bibliothek durchsuchen und erst nach Ihrer Freigabe schreiben oder Werkzeuge ausführen. Die Funktion ist standardmäßig aus, und laut Dokumentation sind die Berechtigungsschalter keine Sandbox auf Betriebssystemebene."
          },
          {
            "q": "Läuft es unter Windows oder auf Intel-Macs?",
            "a": "Derzeit nicht, laut Hersteller. Die Download-Seite verlangt macOS 15 oder neuer auf Apple Silicon (M1 oder neuer), und die Website führt Windows als in Entwicklung mit einer Beta-Warteliste."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Refto eignet sich für Mac-Nutzer mit Apple Silicon ab macOS 15, die Bilder, Videos, Audiodateien und PDFs sammeln, sie per Beschreibung wiederfinden wollen und eine Closed-Source-Beta mit einmaliger Lizenz nach 15 Tagen Testphase akzeptieren.",
          "Die Vorbehalte: Es ist Beta-Software, die laut Nutzungsbedingungen ohne Gewähr bereitgestellt wird, der Installer braucht ein kostenloses Konto, es gibt keinen Windows- oder Intel-Mac-Build, die Mac-Seiten des Herstellers nennen keine Modelle, Test- und Lizenzprüfungen kontaktieren den Hersteller wöchentlich, die Aussagen zu Datenschutz und lokaler Verarbeitung stammen vom Hersteller selbst, die optionale Cloud AI sendet nach dem Einschalten verkleinerte Kopien gewählter Inhalte an einen Cloud-Dienst, und PromptQuorum hat die App nicht praktisch getestet."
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
          "[Datenschutzerklärung](https://refto.one/privacy) — was auf dem Mac bleibt, wann die App online geht und was Cloud AI sendet.",
          "[Nutzungsbedingungen](https://refto.one/terms) — Beta-Status, Lizenz, Verkäufer.",
          "[Doku zu lokaler KI und visueller Suche](https://refto.one/app/docs/local-ai-and-search) — Modellpakete, Suchmodi und Cloud AI.",
          "[Doku für Agenten](https://refto.one/app/docs/for-agents) — MCP-Server, CLI und Berechtigungsschalter.",
          "[Doku zu Installation und Updates](https://refto.one/app/docs/install-and-updates) — Systemvoraussetzungen.",
          "[ActNow](https://actnow.dev) — Hersteller-Website mit seinen lokal arbeitenden Mac-Apps."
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-es.webp",
    "title": "Reseña de Refto: búsqueda con IA en el dispositivo para imágenes, vídeos y PDF en Mac",
    "seoTitle": "Reseña de Refto: búsqueda con IA de imágenes y PDF en Mac",
    "intro": "Refto es una app para Mac del desarrollador ActNow que reúne imágenes, vídeos, audios, PDF, documentos y páginas web en una biblioteca local y los encuentra por lo que muestran y dicen. Según el desarrollador, los modelos de IA se ejecutan por defecto en el Mac y tus archivos, su índice y lo que generan los modelos se quedan allí salvo que actives la función opcional Cloud AI (beta), que envía copias reducidas de los elementos que eliges, nunca los archivos originales. Es una beta para Apple silicon con 15 días de prueba gratuita y una licencia de pago único. Esta reseña cubre modelos, privacidad, precio y límites.",
    "metaDescription": "Refto es una app beta para Mac que encuentra imágenes, vídeos y PDF por contenido; según el desarrollador, la IA se ejecuta en el Mac. Cloud AI, opcional.",
    "twitterDescription": "Reseña de Refto: app beta para Mac que encuentra imágenes, vídeos, audios y PDF por contenido; según el desarrollador, la IA corre por defecto en el Mac, Cloud AI opcional. Sin pruebas prácticas.",
    "audience": "Usuarios de Mac con Apple silicon que reúnen imágenes, vídeos, audios y PDF, quieren encontrarlos describiéndolos con una IA que se ejecuta por defecto en el Mac y necesitan los datos de precio, modelos, privacidad, estado beta y la Cloud AI opcional.",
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
    "leadAnswerBlock": "**Refto es una app para Mac (beta, Apple silicon, macOS 15 o posterior) que reúne imágenes, vídeos, audios, PDF, documentos y páginas web en una biblioteca local y los encuentra por lo que muestran y dicen; según el desarrollador, los modelos de IA se ejecutan por defecto en el Mac y los archivos, el índice y lo que generan los modelos se quedan allí salvo que actives la función opcional Cloud AI (beta).** El paquete de modelos por defecto ocupa unos 1,3 GB, la app es de código cerrado y, tras 15 días de prueba gratuita, se compra una sola vez. Según el desarrollador, Cloud AI, añadida en la beta 22 el 28 de diciembre de 2026, consume créditos de prepago y envía solo copias reducidas de los elementos que eliges. Esta reseña se basa en las páginas y la documentación del desarrollador, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Refto ejecuta su IA en el Mac?",
        "answer": "Sí, por defecto y según el desarrollador. La política de privacidad dice que los modelos que entienden la biblioteca (búsqueda por lo que muestra una imagen, el texto en imágenes y PDF, lo que se dice en un vídeo) se ejecutan en el Mac, y que los archivos, su índice y lo que generan los modelos se quedan allí. La única excepción es la función opcional Cloud AI (beta), añadida el 28 de diciembre de 2026: está desactivada hasta que inicias sesión, aceptas un aviso y la activas, y entonces, según la política, envía solo copias reducidas de los elementos que eliges. Los modelos se descargan una vez desde Hugging Face o un espejo suyo; el paquete Basic por defecto ocupa unos 1,3 GB.",
        "bullets": [
          "Código cerrado; 15 días de prueba gratuita en cada Mac y después una licencia de pago único. Cloud AI es opcional y consume créditos de prepago.",
          "macOS 15 o posterior en Apple silicon (M1 o posterior); Windows figura como en desarrollo.",
          "Última versión leída: 0.1.0-beta.23, publicada el 28 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Refto es una app beta para Mac que encuentra tus imágenes, vídeos, audios, PDF y páginas web por lo que muestran y dicen, con modelos de IA que, según el desarrollador, se ejecutan por defecto en tu Mac."
          },
          {
            "type": "plain-terms",
            "text": "Reúnes elementos en una biblioteca, Refto descarga sus modelos una vez y los indexa, y buscas describiendo un elemento, soltando una imagen o escribiendo palabras que aparecen dentro. Según el desarrollador, no se sube nada salvo que actives la Cloud AI opcional; la política de privacidad enumera las comprobaciones de prueba y licencia, las actualizaciones, la descarga de modelos, la obtención de las páginas que guardas, los recuentos anónimos de instalaciones de plugins (que puedes desactivar) y la Cloud AI como los casos en que la app se conecta."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.23 (28 de diciembre de 2026) para Mac con Apple silicon y macOS 15 o posterior; Windows figura como en desarrollo.",
          "Según la política, la Cloud AI opcional (beta) está desactivada hasta que inicias sesión, aceptas un aviso y la activas; consume créditos de prepago y envía solo copias reducidas de los elementos que eliges, no los originales.",
          "Código cerrado; 15 días de prueba gratuita en cada Mac y después una licencia de pago único indicada en 12,99 $ para 2 Mac o 16,99 $ para 3 Mac, con actualizaciones incluidas.",
          "El paquete de modelos por defecto ocupa unos 1,3 GB, con paquetes opcionales de voz a texto y de visión; el desarrollador dice que la búsqueda funciona sin conexión una vez descargados los modelos.",
          "Un servidor MCP local integrado y un comando refto vienen desactivados; según la documentación, la primera escritura de un agente pide tu permiso y eso no es un sandbox a nivel de sistema operativo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Refto",
        "content": [
          "**Descarga el instalador DMG desde el sitio de Refto tras iniciar sesión con una cuenta gratuita.** La página de descarga ofrece un instalador para Mac con Apple silicon; la prueba empieza cuando la app se abre por primera vez."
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
            "Elemento": "Descarga para Mac",
            "Enlace": "[Descarga para Mac](https://refto.one/app/download)"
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
        "note": "El desarrollador indica 15 días de prueba gratuita en cada Mac con todas las funciones y después una licencia de pago único; los términos describen la app para Mac como software beta ofrecido tal cual. La página de descarga no dice si la compilación está notarizada por Apple."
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
            "Refto": "0.1.0-beta.23 (beta)"
          },
          {
            "Atributo": "Publicada",
            "Refto": "28 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Refto": "Versión del 28 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Refto": "Propietaria, código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Refto": "macOS 15+, Apple silicon"
          },
          {
            "Atributo": "Prueba",
            "Refto": "15 días por Mac, todas las funciones"
          },
          {
            "Atributo": "Precio",
            "Refto": "12,99 $ (2 Mac) / 16,99 $ (3 Mac)"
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
          "**Refto reúne imágenes, vídeos, audios, PDF, documentos y páginas web en bibliotecas de tu Mac y los encuentra por lo que muestran y dicen.** Según la documentación del desarrollador, puedes escribir una descripción como «serif typography poster», soltar una imagen en el campo de búsqueda para hallar parecidas, filtrar por color y buscar el texto dentro de capturas y PDF y las palabras habladas en vídeo y audio.",
          "La documentación describe también una extensión de navegador para Chrome, Edge, Arc, Brave, Firefox y Safari, herramientas integradas como compresión de imágenes, eliminación de fondo y ampliación con IA, sugerencias de etiquetas que aceptas en una cola de revisión de IA y la opción de enlazar los archivos donde están en lugar de copiarlos a la biblioteca."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modelos y búsqueda",
        "content": [
          "**Refto organiza su IA en el dispositivo en tres paquetes: Basic (unos 1,3 GB, por defecto), Search (unos 0,7 GB más, añade voz a texto) y Vision (unos 1,7 GB más, un modelo de visión y lenguaje opcional).** Según la documentación, el paquete Basic usa Apple Vision, integrado en macOS, y un modelo de embeddings multimodal; el desarrollador recomienda 16 GB o más de memoria si activas el paquete Search.",
          "La documentación del desarrollador para Mac no nombra modelos concretos (su registro de cambios nombra tres, pero solo para el motor de Windows, que sigue en desarrollo) y PromptQuorum no instaló la app ni ejecutó los modelos. Según los términos, cada modelo descargado tiene su propia licencia, que se muestra en los ajustes de la app."
        ],
        "columns": [
          "Parte",
          "Lo que dice el desarrollador"
        ],
        "rows": [
          {
            "Parte": "Paquete Basic",
            "Lo que dice el desarrollador": "Unos 1,3 GB; Apple Vision + embeddings"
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
            "Lo que dice el desarrollador": "Apple Vision, en el Mac"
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
          "**Según el desarrollador, los archivos, su índice y lo que generan los modelos se quedan en el Mac, y la app para Mac no incluye analítica salvo recuentos anónimos de instalaciones de plugins que puedes desactivar; la única excepción es la Cloud AI opcional (beta).** La política de privacidad enumera los casos en que la app se conecta; PromptQuorum no inspeccionó el tráfico de red ni verificó estas afirmaciones."
        ],
        "items": [
          "Prueba y licencia: la app contacta con el desarrollador una vez por semana aproximadamente y envía su versión, el nombre y el modelo del Mac, la versión de macOS y un identificador de hardware con hash; según la política, no se envía nada sobre tus archivos ni sobre cómo usas la app.",
          "Cloud AI (opcional, beta): según la política, está desactivada hasta que inicias sesión en una cuenta de Refto en la app, aceptas el aviso de Cloud AI y la activas. Según la política, entonces envía solo los elementos que eliges, a través del servidor del desarrollador, a Alibaba Cloud Model Studio: imágenes reducidas a 512 píxeles sin datos EXIF ni GPS, algunos fotogramas de vídeo, extractos breves de texto, los nombres de tus etiquetas y, si no lo desactivas, el nombre del archivo. La política añade que nunca se envían los archivos originales ni sus rutas, las cuentas de China continental usan la región de Pekín de Alibaba Cloud y las demás la de Singapur, y los análisis consumen créditos de prepago.",
          "Actualizaciones y modelos: la app lee el canal de actualizaciones una vez al día y los modelos se descargan una vez desde Hugging Face o un espejo que nombra la política.",
          "Las páginas web e imágenes que guardas se obtienen del sitio donde están. La extensión del navegador envía lo guardado a la app en el mismo Mac y, según la política, no envía lo guardado ni el historial de navegación al desarrollador.",
          "Descargar el instalador requiere una cuenta gratuita en el sitio del desarrollador; el sitio registra inicios de sesión y descargas y, según la política, usa Google Analytics para contar páginas, con cookies solo si las aceptas.",
          "Agentes: la documentación describe un servidor MCP local integrado y un comando refto, desactivados por defecto. Con el interruptor de escritura apagado, los agentes pueden leer y buscar; según la documentación, ninguna herramienta puede borrar elementos y los resultados de las herramientas nunca sobrescriben los originales.",
          "La documentación añade que cualquier programa local bajo tu usuario de macOS puede leer el token de la API local, y describe los interruptores de permisos como protección frente a ediciones accidentales, no como un sandbox a nivel de sistema operativo."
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
            "Elígela si": "Quieres una biblioteca en Mac para imágenes, vídeos y PDF con búsqueda en el dispositivo",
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
            "a": "Solo durante la prueba, según el desarrollador. Refto es gratis 15 días en cada Mac con todas las funciones y después necesita una licencia de pago único que la página de precios indica en 12,99 $ para 2 Mac o 16,99 $ para 3 Mac, con actualizaciones incluidas y sin suscripción. Se ofrece un reembolso completo en los 14 días siguientes a la compra. La página de precios presenta la oferta como precio de lanzamiento hasta el 31 de diciembre de 2027, tras lo cual volverán los precios habituales; consúltala para ver el importe actual. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Refto funciona sin conexión?",
            "a": "Según el desarrollador, sí una vez descargados los modelos: la búsqueda se ejecuta en el Mac y solo los enlaces que guardas necesitan internet. El primer arranque necesita conexión para descargar los modelos, y la prueba y la licencia se comprueban con el desarrollador una vez por semana aproximadamente; según los términos, la app sigue funcionando hasta 30 días sin conexión tras una comprobación de licencia. La Cloud AI, si la activas, necesita conexión."
          },
          {
            "q": "¿Refto sube mis archivos a la nube?",
            "a": "Por defecto no, según el desarrollador: la IA se ejecuta en el Mac y los archivos, el índice y lo que generan los modelos se quedan allí. Desde la 0.1.0-beta.22 (28 de diciembre de 2026), una Cloud AI opcional (beta) puede analizar los elementos que elijas. Según la política, está desactivada hasta que inicias sesión, aceptas el aviso y la activas, consume créditos de prepago y envía solo copias reducidas (imágenes de 512 píxeles, fotogramas de vídeo, extractos de texto), nunca los archivos originales. Lee la política de privacidad antes de activarla."
          },
          {
            "q": "¿Qué idiomas puede leer en imágenes y PDF?",
            "a": "Según el registro de cambios, Apple Vision lee texto en imágenes y en páginas escaneadas de PDF en chino, inglés, japonés y coreano. El registro de cambios menciona una interfaz de la app en inglés y otra en chino, y ningún otro idioma de interfaz; el desarrollador no indica qué idiomas admite el modelo de voz a texto."
          },
          {
            "q": "¿Pueden los agentes de IA usar mi biblioteca?",
            "a": "Según la documentación, sí: un servidor MCP local y el comando refto permiten que Claude Code, Codex, Cursor y otros clientes MCP busquen en la biblioteca abierta, y escriban o ejecuten herramientas solo después de que actives esos permisos. La función viene desactivada y, según la documentación, los interruptores de permisos no son un sandbox a nivel de sistema operativo."
          },
          {
            "q": "¿Funciona en Windows o en Mac con Intel?",
            "a": "Por ahora no, según el desarrollador. La página de descarga exige macOS 15 o posterior en Apple silicon (M1 o posterior), y el sitio web indica que Windows está en desarrollo, con lista de espera para la beta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Refto encaja con usuarios de Mac con Apple silicon y macOS 15 o posterior que reúnen imágenes, vídeos, audios y PDF, quieren encontrarlos describiéndolos y aceptan una beta de código cerrado con licencia única tras 15 días de prueba.",
          "Las reservas: es software beta que los términos ofrecen tal cual, el instalador requiere una cuenta gratuita, no hay versión para Windows ni para Mac con Intel, las páginas del desarrollador para Mac no nombran los modelos, las comprobaciones de prueba y licencia contactan con él cada semana, las afirmaciones de privacidad y de procesamiento local son suyas, la Cloud AI opcional envía copias reducidas de los elementos elegidos a un servicio en la nube una vez que la activas y PromptQuorum no probó la app en la práctica."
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
          "[Política de privacidad](https://refto.one/privacy) — qué permanece en el Mac, cuándo se conecta la app y qué envía Cloud AI.",
          "[Términos](https://refto.one/terms) — estado beta, licencia, vendedor.",
          "[Documentación de IA local y búsqueda visual](https://refto.one/app/docs/local-ai-and-search) — paquetes de modelos, modos de búsqueda y Cloud AI.",
          "[Documentación para agentes](https://refto.one/app/docs/for-agents) — servidor MCP, CLI e interruptores de permisos.",
          "[Documentación de instalación y actualizaciones](https://refto.one/app/docs/install-and-updates) — requisitos del sistema.",
          "[ActNow](https://actnow.dev) — sitio del desarrollador con sus apps locales para Mac."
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-fr.webp",
    "title": "Test de Refto : recherche IA sur l’appareil pour images, vidéos et PDF sur Mac",
    "seoTitle": "Test de Refto : recherche IA sur Mac pour images et PDF",
    "intro": "Refto est une appli Mac de l’éditeur ActNow qui réunit images, vidéos, fichiers audio, PDF, documents et pages web dans une bibliothèque locale et les retrouve par ce qu’ils montrent et disent. Selon l’éditeur, les modèles d’IA s’exécutent par défaut sur le Mac et vos fichiers, leur index et les résultats des modèles y restent, sauf si vous activez la fonction facultative Cloud AI (bêta), qui envoie des copies réduites des éléments que vous choisissez, jamais les fichiers originaux. C’est une bêta pour Apple silicon, avec 15 jours d’essai gratuit puis une licence payante à achat unique. Ce test couvre les modèles, la confidentialité, le prix et les limites.",
    "metaDescription": "Refto est une appli Mac en bêta qui retrouve images, vidéos et PDF par leur contenu ; selon l’éditeur, l’IA s’exécute sur le Mac. Cloud AI est facultative.",
    "twitterDescription": "Test de Refto : appli Mac en bêta qui retrouve images, vidéos, audio et PDF par leur contenu ; selon l’éditeur, l’IA tourne par défaut sur le Mac, Cloud AI facultative. Non testée en pratique.",
    "audience": "Utilisateurs de Mac avec Apple silicon qui rassemblent images, vidéos, fichiers audio et PDF, veulent les retrouver en les décrivant avec une IA qui s’exécute par défaut sur le Mac et ont besoin des faits sur le prix, les modèles, la confidentialité, le statut bêta et la Cloud AI facultative.",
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
    "leadAnswerBlock": "**Refto est une appli Mac (bêta, Apple silicon, macOS 15 ou ultérieur) qui réunit images, vidéos, fichiers audio, PDF, documents et pages web dans une bibliothèque locale et les retrouve par ce qu’ils montrent et disent ; selon l’éditeur, les modèles d’IA s’exécutent par défaut sur le Mac et les fichiers, l’index et les résultats des modèles y restent, sauf si vous activez la fonction facultative Cloud AI (bêta).** Le pack de modèles par défaut pèse environ 1,3 Go, l’appli est à code fermé et, après 15 jours d’essai gratuit, elle s’achète une seule fois. Selon l’éditeur, Cloud AI, ajoutée dans la bêta 22 le 28 décembre 2026, consomme des crédits prépayés et n’envoie que des copies réduites des éléments que vous choisissez. Ce test s’appuie sur les pages et la documentation de l’éditeur, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Refto exécute-t-elle son IA sur le Mac ?",
        "answer": "Oui, par défaut et selon l’éditeur. La politique de confidentialité indique que les modèles qui comprennent la bibliothèque (recherche par ce que montre une image, texte dans les images et les PDF, paroles d’une vidéo) s’exécutent sur le Mac, et que les fichiers, leur index et ce que les modèles en tirent y restent. La seule exception est la fonction facultative Cloud AI (bêta), ajoutée le 28 décembre 2026 : elle est désactivée tant que vous ne vous connectez pas, n’acceptez pas un avis et ne l’activez pas, et elle n’envoie alors, selon la politique, que des copies réduites des éléments que vous choisissez. Les modèles sont téléchargés une fois depuis Hugging Face ou un miroir ; le pack Basic par défaut pèse environ 1,3 Go.",
        "bullets": [
          "Code fermé ; 15 jours d’essai gratuit sur chaque Mac, puis une licence à achat unique. Cloud AI est facultative et consomme des crédits prépayés.",
          "macOS 15 ou ultérieur sur Apple silicon (M1 ou ultérieur) ; Windows est indiqué comme en développement.",
          "Dernière version lue : 0.1.0-beta.23, publiée le 28 décembre 2026."
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Refto est une appli Mac en bêta qui retrouve vos images, vidéos, fichiers audio, PDF et pages web par ce qu’ils montrent et disent, avec des modèles d’IA qui, selon l’éditeur, s’exécutent par défaut sur votre Mac."
          },
          {
            "type": "plain-terms",
            "text": "Vous rassemblez des éléments dans une bibliothèque, Refto télécharge ses modèles une fois et les indexe, et vous cherchez en décrivant un élément, en déposant une image ou en tapant des mots qu’il contient. Selon l’éditeur, rien n’est envoyé en ligne sauf si vous activez la Cloud AI facultative ; la politique de confidentialité cite les vérifications d’essai et de licence, les mises à jour, le téléchargement des modèles, la récupération des pages enregistrées, les comptages anonymes d’installations de plugins (désactivables) et la Cloud AI comme les cas où l’appli se connecte."
          }
        ],
        "items": [
          "Bêta 0.1.0-beta.23 (28 décembre 2026) pour les Mac Apple silicon sous macOS 15 ou ultérieur ; Windows est indiqué comme en développement.",
          "Selon la politique, la Cloud AI facultative (bêta) est désactivée tant que vous ne vous connectez pas, n’acceptez pas un avis et ne l’activez pas ; elle consomme des crédits prépayés et n’envoie que des copies réduites des éléments choisis, pas les originaux.",
          "Code fermé ; 15 jours d’essai gratuit sur chaque Mac, puis une licence à achat unique indiquée à 12,99 $ pour 2 Mac ou 16,99 $ pour 3 Mac, mises à jour incluses.",
          "Le pack de modèles par défaut pèse environ 1,3 Go, avec des packs optionnels de reconnaissance vocale et de vision ; l’éditeur dit que la recherche fonctionne hors ligne une fois les modèles téléchargés.",
          "Un serveur MCP local intégré et une commande refto sont désactivés par défaut ; selon la documentation, la première écriture d’un agent demande votre autorisation, et ce n’est pas un bac à sable au niveau du système."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Refto",
        "content": [
          "**Téléchargez l’installeur DMG depuis le site de Refto après vous être connecté avec un compte gratuit.** La page de téléchargement propose un installeur Mac pour Apple silicon ; l’essai démarre à la première ouverture de l’appli."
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
            "Élément": "Téléchargement Mac",
            "Lien": "[Téléchargement Mac](https://refto.one/app/download)"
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
        "note": "L’éditeur indique 15 jours d’essai gratuit sur chaque Mac avec toutes les fonctions, puis une licence à achat unique ; les conditions décrivent l’appli Mac comme un logiciel bêta fourni tel quel. La page de téléchargement ne précise pas si la version est notarisée par Apple."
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
            "Refto": "0.1.0-beta.23 (bêta)"
          },
          {
            "Attribut": "Publiée",
            "Refto": "28 décembre 2026"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Refto": "Version du 28 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Refto": "Propriétaire, code fermé"
          },
          {
            "Attribut": "Plateforme",
            "Refto": "macOS 15+, Apple silicon"
          },
          {
            "Attribut": "Essai",
            "Refto": "15 jours par Mac, toutes fonctions"
          },
          {
            "Attribut": "Prix",
            "Refto": "12,99 $ (2 Mac) / 16,99 $ (3 Mac)"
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
          "**Refto rassemble images, vidéos, fichiers audio, PDF, documents et pages web dans des bibliothèques sur votre Mac et les retrouve par ce qu’ils montrent et disent.** Selon la documentation de l’éditeur, vous pouvez saisir une description comme « serif typography poster », déposer une image dans le champ de recherche pour trouver des visuels proches, filtrer par couleur et chercher le texte dans les captures et les PDF ainsi que les paroles dans les vidéos et l’audio.",
          "La documentation décrit aussi une extension de navigateur pour Chrome, Edge, Arc, Brave, Firefox et Safari, des outils intégrés comme la compression d’images, la suppression d’arrière-plan et l’agrandissement par IA, des suggestions d’étiquettes que vous acceptez dans une file de revue IA, et la possibilité de lier les fichiers là où ils se trouvent au lieu de les copier dans la bibliothèque."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modèles et recherche",
        "content": [
          "**Refto répartit son IA sur l’appareil en trois packs : Basic (environ 1,3 Go, par défaut), Search (environ 0,7 Go de plus, ajoute la reconnaissance vocale) et Vision (environ 1,7 Go de plus, un modèle vision-langage optionnel).** Selon la documentation, le pack Basic utilise Apple Vision, intégré à macOS, et un modèle d’embeddings multimodal ; l’éditeur recommande 16 Go de mémoire ou plus si vous activez le pack Search.",
          "La documentation de l’éditeur pour Mac ne nomme aucun modèle (son journal des modifications en nomme trois, mais seulement pour le moteur Windows, encore en développement) et PromptQuorum n’a ni installé l’appli ni exécuté les modèles. Selon les conditions, chaque modèle téléchargé a sa propre licence, affichée dans les réglages de l’appli."
        ],
        "columns": [
          "Élément",
          "Ce que dit l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Pack Basic",
            "Ce que dit l’éditeur": "Environ 1,3 Go ; Apple Vision + embeddings"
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
            "Ce que dit l’éditeur": "Apple Vision, sur le Mac"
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
          "**Selon l’éditeur, les fichiers, leur index et ce que les modèles en tirent restent sur le Mac, et l’appli Mac ne contient aucune analyse d’usage, hormis des comptages anonymes d’installations de plugins que vous pouvez désactiver ; la seule exception est la Cloud AI facultative (bêta).** La politique de confidentialité énumère les cas où l’appli se connecte ; PromptQuorum n’a pas inspecté le trafic réseau ni vérifié ces affirmations."
        ],
        "items": [
          "Essai et licence : l’appli contacte l’éditeur environ une fois par semaine et envoie sa version, le nom et le modèle du Mac, la version de macOS et un identifiant matériel haché ; selon la politique, rien sur vos fichiers ni sur votre usage n’est envoyé.",
          "Cloud AI (facultative, bêta) : selon la politique, elle est désactivée tant que vous ne vous connectez pas à un compte Refto dans l’appli, n’acceptez pas l’avis Cloud AI et ne l’activez pas. Selon la politique, elle n’envoie alors que les éléments que vous choisissez, via le serveur de l’éditeur, à Alibaba Cloud Model Studio : images réduites à 512 pixels sans données EXIF ni GPS, quelques images de vidéo, de courts extraits de texte, les noms de vos étiquettes et, sauf si vous le désactivez, le nom du fichier. La politique ajoute que les fichiers originaux et leurs chemins ne sont jamais envoyés, les comptes de Chine continentale utilisent la région de Pékin d’Alibaba Cloud et les autres celle de Singapour, et les analyses consomment des crédits prépayés.",
          "Mises à jour et modèles : l’appli lit le flux de mises à jour une fois par jour, et les modèles sont téléchargés une fois depuis Hugging Face ou un miroir cité dans la politique.",
          "Les pages web et images enregistrées sont récupérées sur leur site d’origine. L’extension de navigateur envoie les enregistrements à l’appli sur le même Mac et, selon la politique, n’envoie ni les enregistrements ni l’historique de navigation à l’éditeur.",
          "Le téléchargement de l’installeur exige un compte gratuit sur le site de l’éditeur ; le site journalise connexions et téléchargements et, selon la politique, utilise Google Analytics pour compter les pages, avec des cookies seulement si vous acceptez.",
          "Agents : la documentation décrit un serveur MCP local intégré et une commande refto, désactivés par défaut. Interrupteur d’écriture éteint, les agents peuvent lire et chercher ; selon la documentation, aucun outil ne peut supprimer d’éléments et les résultats des outils n’écrasent jamais les originaux.",
          "La documentation ajoute que tout programme local sous votre compte macOS peut lire le jeton de l’API locale, et présente les interrupteurs d’autorisation comme une protection contre les modifications accidentelles, pas comme un bac à sable au niveau du système."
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
            "À choisir si": "Vous voulez sur Mac une bibliothèque d’images, vidéos et PDF avec recherche sur l’appareil",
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
            "a": "Seulement pendant l’essai, selon l’éditeur. Refto est gratuite 15 jours sur chaque Mac avec toutes les fonctions, puis nécessite une licence à achat unique que la page des tarifs indique à 12,99 $ pour 2 Mac ou 16,99 $ pour 3 Mac, mises à jour incluses et sans abonnement. Un remboursement complet est proposé dans les 14 jours suivant l’achat. La page des tarifs présente l’offre comme un tarif de lancement jusqu’au 31 décembre 2027, les prix habituels devant ensuite revenir ; consultez-la pour le montant actuel. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            "q": "Refto fonctionne-t-elle hors ligne ?",
            "a": "Selon l’éditeur, oui une fois les modèles téléchargés : la recherche s’exécute sur le Mac et seuls les liens que vous enregistrez ont besoin d’internet. Le premier lancement exige une connexion pour télécharger les modèles, et l’essai et la licence sont vérifiés auprès de l’éditeur environ une fois par semaine ; selon les conditions, l’appli continue de fonctionner jusqu’à 30 jours sans connexion après une vérification de licence. La Cloud AI, si vous l’activez, nécessite une connexion."
          },
          {
            "q": "Refto envoie-t-elle mes fichiers dans le cloud ?",
            "a": "Pas par défaut, selon l’éditeur : l’IA s’exécute sur le Mac, et les fichiers, l’index et les résultats des modèles y restent. Depuis la 0.1.0-beta.22 (28 décembre 2026), une Cloud AI facultative (bêta) peut analyser les éléments que vous choisissez. Selon la politique, elle est désactivée tant que vous ne vous connectez pas, n’acceptez pas l’avis et ne l’activez pas, consomme des crédits prépayés et n’envoie que des copies réduites (images de 512 pixels, images de vidéo, extraits de texte), jamais les fichiers originaux. Lisez la politique de confidentialité avant de l’activer."
          },
          {
            "q": "Quelles langues peut-elle lire dans les images et les PDF ?",
            "a": "Selon le journal des modifications, Apple Vision lit le texte des images et des pages de PDF numérisées en chinois, anglais, japonais et coréen. Le journal mentionne une interface de l’appli en anglais et une en chinois, et aucune autre langue d’interface ; l’éditeur n’indique pas quelles langues le modèle de reconnaissance vocale prend en charge."
          },
          {
            "q": "Des agents IA peuvent-ils utiliser ma bibliothèque ?",
            "a": "Selon la documentation, oui : un serveur MCP local et la commande refto permettent à Claude Code, Codex, Cursor et d’autres clients MCP de chercher dans la bibliothèque ouverte, et d’écrire ou d’exécuter des outils seulement après que vous avez activé ces autorisations. La fonction est désactivée par défaut et, selon la documentation, les interrupteurs d’autorisation ne sont pas un bac à sable au niveau du système."
          },
          {
            "q": "Fonctionne-t-elle sous Windows ou sur Mac Intel ?",
            "a": "Pas pour l’instant, selon l’éditeur. La page de téléchargement exige macOS 15 ou ultérieur sur Apple silicon (M1 ou ultérieur), et le site indique Windows comme en développement, avec une liste d’attente pour la bêta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Refto convient aux utilisateurs de Mac Apple silicon sous macOS 15 ou ultérieur qui rassemblent images, vidéos, fichiers audio et PDF, veulent les retrouver en les décrivant et acceptent une bêta à code fermé, avec licence unique après 15 jours d’essai.",
          "Les réserves : c’est un logiciel bêta que les conditions fournissent tel quel, l’installeur exige un compte gratuit, il n’existe pas de version Windows ni Mac Intel, les pages de l’éditeur pour Mac ne nomment pas les modèles, les vérifications d’essai et de licence contactent l’éditeur chaque semaine, les affirmations sur la confidentialité et le traitement local sont celles de l’éditeur, la Cloud AI facultative envoie des copies réduites des éléments choisis à un service cloud dès que vous l’activez, et PromptQuorum n’a pas testé l’appli en pratique."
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
          "[Politique de confidentialité](https://refto.one/privacy) — ce qui reste sur le Mac, quand l’appli se connecte et ce qu’envoie Cloud AI.",
          "[Conditions](https://refto.one/terms) — statut bêta, licence, vendeur.",
          "[Documentation IA locale et recherche visuelle](https://refto.one/app/docs/local-ai-and-search) — packs de modèles, modes de recherche et Cloud AI.",
          "[Documentation pour les agents](https://refto.one/app/docs/for-agents) — serveur MCP, CLI et interrupteurs d’autorisation.",
          "[Documentation d’installation et de mises à jour](https://refto.one/app/docs/install-and-updates) — configuration requise.",
          "[ActNow](https://actnow.dev) — site de l’éditeur présentant ses applis Mac locales."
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-ja.webp",
    "title": "Refto レビュー：Macで画像・動画・PDFを探す端末内AI検索",
    "seoTitle": "Refto レビュー：Macで画像・動画・PDFをAI検索",
    "intro": "Reftoは、メーカーActNowが提供するMacアプリで、画像、動画、音声、PDF、文書、ウェブページを1つのローカルライブラリにまとめ、写っている内容や話している内容で探せます。メーカーによると、AIモデルは標準でMac上で動作し、ファイル、そのインデックス、モデルの出力は、任意機能のCloud AI（ベータ）をオンにしない限りMacに残ります。Cloud AIは選んだアイテムの縮小コピーを送信し、元のファイルは送りません。Apple silicon向けのベータ版で、15日間の無料試用のあとは買い切りライセンスです。このレビューではモデル、プライバシー、価格、制限を扱います。",
    "metaDescription": "ReftoはMac向けのベータ版アプリで、画像・動画・PDFを内容で検索します。メーカーによるとAIはMac上で動作し、Cloud AIは任意です。価格とプライバシーを確認済み。",
    "twitterDescription": "Reftoレビュー：画像・動画・音声・PDFを内容で探すMacのベータ版アプリ。メーカーによるとAIモデルは標準でMac上で動作し、Cloud AIは任意。実機検証なし。",
    "audience": "画像、動画、音声、PDFを集めていて、標準でMac上で動作するAIを使い、内容を説明して探したいApple silicon搭載Macのユーザーで、価格、モデル、プライバシー、ベータ版の事実と任意のCloud AIについて知りたい方。",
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
    "leadAnswerBlock": "**Reftoは、画像、動画、音声、PDF、文書、ウェブページをローカルライブラリにまとめ、写っている内容や話している内容で探せるMacアプリ（ベータ版、Apple silicon、macOS 15以降）です。メーカーによると、AIモデルは標準でMac上で動作し、ファイル、インデックス、モデルの出力は、任意機能のCloud AI（ベータ）をオンにしない限りMacに残ります。** 標準のモデルパックは約1.3 GBで、アプリはクローズドソースです。15日間の無料試用のあとは買い切りで購入します。メーカーによると、Cloud AIは2026年12月28日のベータ22で追加され、前払いのクレジットを消費し、選んだアイテムの縮小コピーだけを送信します。このレビューはメーカーのページとドキュメントに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "ReftoのAIはMac上で動作しますか？",
        "answer": "はい、標準ではメーカーによるとMac上で動作します。プライバシーポリシーは、ライブラリを理解するモデル（画像の内容による検索、画像やPDF内の文字、動画内の音声）はMac上で動作し、ファイル、そのインデックス、モデルが生成した内容はMacに残ると説明しています。唯一の例外は、2026年12月28日に追加された任意機能のCloud AI（ベータ）です。サインインして通知に同意し、オンにするまでは無効で、オンにすると、ポリシーによれば選んだアイテムの縮小コピーだけを送信します。モデルはHugging Faceまたはそのミラーから一度だけダウンロードされ、標準のBasicパックは約1.3 GBです。",
        "bullets": [
          "クローズドソース。各Macで15日間無料で試用でき、その後は買い切りライセンスです。Cloud AIは任意で、前払いのクレジットを消費します。",
          "Apple silicon（M1以降）のmacOS 15以降が必要です。Windowsは開発中と記載されています。",
          "確認した最新リリース：2026年12月28日公開の0.1.0-beta.23。"
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Reftoは、画像、動画、音声、PDF、ウェブページを写っている内容や話している内容で探すMacのベータ版アプリで、メーカーによるとAIモデルは標準でMac上で動作します。"
          },
          {
            "type": "plain-terms",
            "text": "アイテムをライブラリに集めると、Reftoがモデルを一度ダウンロードしてインデックスを作成します。アイテムの内容を説明する、画像をドロップする、中に含まれる言葉を入力するといった方法で探せます。メーカーによると、任意のCloud AIをオンにしない限り何もアップロードされず、プライバシーポリシーは、試用・ライセンスの確認、アップデート、モデルのダウンロード、保存したページの取得、プラグインのインストール数の匿名集計（オフにできます）、Cloud AIをアプリがオンラインになる場合として挙げています。"
          }
        ],
        "items": [
          "macOS 15以降のApple silicon搭載Mac向けのベータ版0.1.0-beta.23（2026年12月28日）。Windowsは開発中と記載されています。",
          "ポリシーによると、任意のCloud AI（ベータ）は、サインインして通知に同意し、オンにするまで無効です。前払いのクレジットを消費し、選んだアイテムの縮小コピーだけを送信し、元のファイルは送りません。",
          "クローズドソース。各Macで15日間無料で試用でき、その後は2台用$12.99または3台用$16.99と記載された買い切りライセンスで、アップデートは含まれます。",
          "標準のモデルパックは約1.3 GBで、音声認識と画像理解のオプションパックがあります。メーカーによると、モデルをダウンロードしたあとは検索をオフラインで使えます。",
          "内蔵のローカルMCPサーバーとreftoコマンドは初期状態でオフです。ドキュメントによると、エージェントの最初の書き込みは許可を求め、これはOSレベルのサンドボックスではありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Reftoの入手",
        "content": [
          "**無料アカウントでサインインしたうえで、Refto公式サイトからDMGインストーラーをダウンロードします。** ダウンロードページにはApple silicon向けのMacインストーラーがあり、アプリを最初に開いた時点から試用が始まります。"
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
            "項目": "Mac版ダウンロード",
            "リンク": "[Mac版ダウンロード](https://refto.one/app/download)"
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
        "note": "メーカーは各Macで全機能を15日間無料で試せ、その後は買い切りライセンスだとしています。利用規約はMac版アプリを現状有姿で提供されるベータ版ソフトウェアとしています。ダウンロードページには、ビルドがAppleの公証を受けているかどうかの記載はありません。"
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
            "Refto": "0.1.0-beta.23（ベータ）"
          },
          {
            "項目": "公開日",
            "Refto": "2026年12月28日"
          },
          {
            "項目": "最終更新",
            "Refto": "リリース 2026年12月28日"
          },
          {
            "項目": "ライセンス",
            "Refto": "プロプライエタリ（クローズドソース）"
          },
          {
            "項目": "対応",
            "Refto": "macOS 15以降、Apple silicon"
          },
          {
            "項目": "試用",
            "Refto": "Macごとに15日間、全機能"
          },
          {
            "項目": "料金",
            "Refto": "$12.99（2台）／$16.99（3台）"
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
          "**Reftoは、画像、動画、音声、PDF、文書、ウェブページをMac上のライブラリに集め、写っている内容や話している内容で探せるようにします。** メーカーのドキュメントによると、「serif typography poster」のような説明文で検索したり、検索欄に画像をドロップして似たものを探したり、色で絞り込んだり、スクリーンショットやPDF内の文字、動画や音声の話し言葉を検索したりできます。",
          "ドキュメントには、Chrome、Edge、Arc、Brave、Firefox、Safari向けのブラウザ拡張機能、画像の圧縮、背景除去、AI拡大などの内蔵ツール、AIレビューのキューで承認するタグ候補、ファイルをライブラリにコピーせず元の場所のままリンクするオプションも記載されています。"
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "モデルと検索",
        "content": [
          "**Reftoは端末内AIを3つのパックに分けています。Basic（約1.3 GB、標準）、Search（約0.7 GB追加、音声認識を追加）、Vision（約1.7 GB追加、オプションの視覚言語モデル）です。** ドキュメントによると、BasicパックにはmacOSに組み込まれたApple Visionとマルチモーダルの埋め込みモデルが含まれ、Searchパックを有効にする場合、メーカーは16 GB以上のメモリを推奨しています。",
          "メーカーのMac向け資料は個々のモデル名を挙げておらず（変更履歴には3つのモデル名がありますが、開発中のWindows版エンジン向けのみです）、PromptQuorumはアプリをインストールしてモデルを動かしてはいません。利用規約によると、ダウンロードされる各モデルには固有のライセンスがあり、アプリの設定に表示されます。"
        ],
        "columns": [
          "項目",
          "メーカーの説明"
        ],
        "rows": [
          {
            "項目": "Basicパック",
            "メーカーの説明": "約1.3 GB、Apple Vision＋埋め込みモデル"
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
            "メーカーの説明": "Apple Vision、Mac上で処理"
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
          "**メーカーによると、ファイル、そのインデックス、モデルが生成した内容はMacに残り、Mac版アプリに解析機能はなく、あるのは任意でオフにできるプラグインのインストール数の匿名集計だけです。例外は任意のCloud AI（ベータ）だけです。** プライバシーポリシーにはアプリがオンラインになる場合が列挙されています。PromptQuorumは通信内容を検査しておらず、これらの説明も検証していません。"
        ],
        "items": [
          "試用とライセンス：アプリは週に1回ほどメーカーと通信し、アプリのバージョン、Macの名前とモデル、macOSのバージョン、ハッシュ化したハードウェア識別子を送ります。ポリシーによると、ファイルや使い方に関する情報は送られません。",
          "Cloud AI（任意、ベータ）：ポリシーによると、アプリでReftoアカウントにサインインし、Cloud AIの通知に同意してオンにするまでは無効です。ポリシーによると、オンにすると選んだアイテムだけがメーカーのサーバー経由でAlibaba Cloud Model Studioに送られます。送られるのは、EXIFとGPSの情報を除いて長辺512ピクセルに縮小した画像、動画の数フレーム、短いテキスト抜粋、タグ名、そして（オフにしない限り）ファイル名です。ポリシーによると、元のファイルとファイルパスは送られず、中国本土のアカウントはAlibaba Cloudの北京リージョン、それ以外はシンガポールリージョンを使い、解析には前払いのクレジットを消費します。",
          "アップデートとモデル：アプリは1日1回アップデートフィードを確認し、モデルはHugging Faceまたはポリシーに記載のミラーから一度だけダウンロードされます。",
          "保存したウェブページや画像は、元のサイトから取得されます。ブラウザ拡張機能は保存内容を同じMac上のアプリに送り、ポリシーによると、保存内容や閲覧履歴をメーカーには送りません。",
          "インストーラーのダウンロードにはメーカーのウェブサイトの無料アカウントが必要です。サイトはサインインとダウンロードを記録し、ポリシーによるとページ数の集計にGoogle Analyticsを使い、Cookieは同意した場合のみです。",
          "エージェント：ドキュメントには内蔵のローカルMCPサーバーとreftoコマンドが記載されており、初期状態はオフです。書き込みスイッチがオフの間、エージェントは読み取りと検索ができ、ドキュメントによると、アイテムを削除できるツールはなく、ツールの結果が元のファイルを上書きすることもありません。",
          "ドキュメントはさらに、macOSのユーザーアカウントで動作する任意のローカルプログラムがローカルAPIトークンを読み取れるとし、権限スイッチは誤編集への備えであって、OSレベルのサンドボックスではないとしています。"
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
            "向いている人": "Macで画像・動画・PDFのライブラリと端末内検索がほしい人",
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
            "a": "メーカーによると、無料なのは試用期間のみです。各Macで全機能を15日間無料で使え、その後は料金ページに2台用$12.99または3台用$16.99と記載された買い切りライセンスが必要で、アップデートは含まれ、サブスクリプションはありません。購入後14日以内なら全額返金が受けられます。料金ページは、この価格を2027年12月31日までのアーリーバード価格とし、その後は通常価格に戻るとしているため、最新の金額は料金ページで確認してください。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "Reftoはオフラインで使えますか？",
            "a": "メーカーによると、モデルをダウンロードしたあとは使えます。検索はMac上で動作し、インターネットが必要なのは収集するリンクだけです。初回起動時はモデルのダウンロードに接続が必要で、試用とライセンスは週に1回ほどメーカーで確認されます。利用規約によると、ライセンス確認のあとは接続なしで最大30日間動作します。Cloud AIをオンにした場合は接続が必要です。"
          },
          {
            "q": "Reftoはファイルをクラウドにアップロードしますか？",
            "a": "メーカーによると、標準ではアップロードしません。AIはMac上で動作し、ファイル、インデックス、モデルの出力はMacに残ります。0.1.0-beta.22（2026年12月28日）以降は、任意のCloud AI（ベータ）で選んだアイテムを解析できます。ポリシーによると、サインインして通知に同意し、オンにするまでは無効で、前払いのクレジットを消費し、送るのは縮小コピー（512ピクセルの画像、動画のフレーム、テキスト抜粋）だけで、元のファイルは送りません。オンにする前にプライバシーポリシーをお読みください。"
          },
          {
            "q": "画像やPDFの中の日本語は読み取れますか？",
            "a": "更新履歴によると、Apple Visionは画像およびスキャンしたPDFのページ内の文字を、中国語、英語、日本語、韓国語で読み取ります。更新履歴にはアプリの画面表示として英語と中国語が記載されており、ほかの表示言語の記載はありません。また、音声認識モデルが対応する言語はメーカーから示されていません。"
          },
          {
            "q": "AIエージェントは自分のライブラリを使えますか？",
            "a": "ドキュメントによると使えます。ローカルMCPサーバーとreftoコマンドにより、Claude Code、Codex、CursorなどのMCPクライアントが開いているライブラリを検索でき、書き込みやツールの実行は、ユーザーがその権限をオンにした場合に限られます。この機能は初期状態でオフで、ドキュメントによると権限スイッチはOSレベルのサンドボックスではありません。"
          },
          {
            "q": "WindowsやIntel Macでも動きますか？",
            "a": "メーカーによると、現時点では動きません。ダウンロードページはApple silicon（M1以降）のmacOS 15以降を要求しており、ウェブサイトはWindowsを開発中でベータ版のウェイトリストがあるとしています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Reftoは、macOS 15以降のApple silicon搭載Macで画像、動画、音声、PDFを集め、内容を説明して探したい人に向いています。クローズドソースのベータ版と、15日間の試用後の買い切りライセンスを受け入れられる人が対象です。",
          "留意点：利用規約は現状有姿で提供されるベータ版ソフトウェアとしていること、インストーラーのダウンロードに無料アカウントが必要なこと、WindowsおよびIntel Mac向けのビルドがないこと、メーカーのMac向けページがモデル名を挙げていないこと、試用とライセンスの確認でメーカーと毎週通信すること、プライバシーとローカル処理に関する説明はメーカー自身のものであること、任意のCloud AIはオンにすると選んだアイテムの縮小コピーをクラウドサービスに送ること、そしてPromptQuorumが実機で検証していないことです。"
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
          "[プライバシーポリシー](https://refto.one/privacy) — Mac上に残るもの、アプリがオンラインになる場合、Cloud AIが送るもの。",
          "[利用規約](https://refto.one/terms) — ベータ版の位置づけ、ライセンス、販売元。",
          "[ローカルAIとビジュアル検索のドキュメント](https://refto.one/app/docs/local-ai-and-search) — モデルパック、検索方法、Cloud AI。",
          "[エージェント向けドキュメント](https://refto.one/app/docs/for-agents) — MCPサーバー、CLI、権限スイッチ。",
          "[インストールとアップデートのドキュメント](https://refto.one/app/docs/install-and-updates) — システム要件。",
          "[ActNow](https://actnow.dev) — ローカル処理のMacアプリを紹介するメーカーのサイト。"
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-zh.webp",
    "title": "Refto 评测：在 Mac 上按内容查找图片、视频和 PDF 的本机 AI 搜索",
    "seoTitle": "Refto 评测：Mac 本机 AI 搜索图片与 PDF",
    "intro": "Refto 是开发方 ActNow 推出的 Mac 应用，把图片、视频、音频、PDF、文档和网页集中在一个本地资源库中，按内容（画面和语音）查找。据开发方介绍，AI 模型默认在 Mac 上运行，你的文件、索引和模型输出会留在本机，除非你开启可选的 Cloud AI（测试版）；它会发送你所选项目的缩小副本，从不发送原始文件。它是面向 Apple 芯片的测试版，提供 15 天免费试用，之后为一次性付费授权。本文涵盖模型、隐私、价格和限制。",
    "metaDescription": "Refto 是 Mac 测试版应用，按内容查找图片、视频和 PDF，据开发方介绍 AI 在 Mac 上运行；Cloud AI 为可选。已核对价格与隐私。",
    "twitterDescription": "Refto 评测：按内容查找图片、视频、音频和 PDF 的 Mac 测试版应用，据开发方介绍 AI 模型默认在 Mac 上运行，另有可选的 Cloud AI。未实际测试。",
    "audience": "使用 Apple 芯片 Mac、收集图片、视频、音频和 PDF，希望借助默认在 Mac 上运行的 AI、通过描述内容来找回它们，并需要价格、模型、隐私、测试版状态以及可选 Cloud AI 等事实的用户。",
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
    "leadAnswerBlock": "**Refto 是一款 Mac 应用（测试版，Apple 芯片，macOS 15 或更高版本），把图片、视频、音频、PDF、文档和网页集中在本地资源库中，按其画面和语音内容查找；据开发方介绍，AI 模型默认在 Mac 上运行，文件、索引和模型输出会留在本机，除非你开启可选的 Cloud AI（测试版）。** 默认模型包约 1.3 GB，应用为闭源软件，15 天免费试用后需一次性购买。据开发方介绍，Cloud AI 于 2026 年 12 月 28 日随测试版 22 加入，消耗预付积分，只发送你所选项目的缩小副本。本文依据开发方的页面和文档，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Refto 的 AI 在 Mac 上运行吗？",
        "answer": "是的，默认如此，据开发方介绍。隐私政策称，理解资源库的模型（按画面内容搜索、识别图片和 PDF 中的文字、识别视频中的语音）在 Mac 上运行，文件、其索引以及模型生成的内容都留在 Mac 上。唯一的例外是 2026 年 12 月 28 日加入的可选 Cloud AI（测试版）：在你登录、接受提示并开启之前它是关闭的，开启后据政策只发送你所选项目的缩小副本。模型只需从 Hugging Face 或其镜像下载一次；默认的 Basic 包约 1.3 GB。",
        "bullets": [
          "闭源；每台 Mac 可免费试用 15 天，之后为一次性授权。Cloud AI 为可选功能，消耗预付积分。",
          "需要 Apple 芯片（M1 或更新）上的 macOS 15 或更高版本；Windows 版列为开发中。",
          "已读取的最新版本：0.1.0-beta.23，发布于 2026 年 12 月 28 日。"
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Refto 是一款 Mac 测试版应用，按画面和语音内容查找图片、视频、音频、PDF 和网页；据开发方介绍，其 AI 模型默认在你的 Mac 上运行。"
          },
          {
            "type": "plain-terms",
            "text": "你把内容收集到资源库中，Refto 一次性下载模型并建立索引；你可以描述内容、拖入图片或输入其中出现的文字来搜索。据开发方介绍，除非你开启可选的 Cloud AI，否则不会上传任何内容；隐私政策把试用与授权检查、更新、下载模型、获取你保存的网页、可关闭的插件安装匿名计数以及 Cloud AI 列为应用联网的情形。"
          }
        ],
        "items": [
          "测试版 0.1.0-beta.23（2026 年 12 月 28 日），适用于 macOS 15 或更高版本的 Apple 芯片 Mac；Windows 版列为开发中。",
          "政策称，可选的 Cloud AI（测试版）在你登录、接受提示并开启之前保持关闭；它消耗预付积分，只发送所选项目的缩小副本，不发送原件。",
          "闭源；每台 Mac 免费试用 15 天，之后为一次性授权，标价 2 台 $12.99 或 3 台 $16.99，含更新。",
          "默认模型包约 1.3 GB，另有可选的语音转文字和视觉包；开发方称模型下载完成后可离线搜索。",
          "内置的本地 MCP 服务器和 refto 命令默认关闭；文档称智能体首次写入会征求你的许可，且这不是操作系统级沙盒。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Refto",
        "content": [
          "**使用免费账户登录后，从 Refto 官网下载 DMG 安装包。** 下载页提供适用于 Apple 芯片的 Mac 安装包；试用从应用首次打开时开始。"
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
            "项目": "Mac 下载",
            "链接": "[Mac 下载](https://refto.one/app/download)"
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
        "note": "开发方称每台 Mac 可免费试用 15 天并使用全部功能，之后为一次性授权；条款将 Mac 应用称为按现状提供的测试版软件。下载页未说明该版本是否经过 Apple 公证。"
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
            "Refto": "0.1.0-beta.23（测试版）"
          },
          {
            "属性": "发布日期",
            "Refto": "2026 年 12 月 28 日"
          },
          {
            "属性": "最后更新",
            "Refto": "发布版 2026 年 12 月 28 日"
          },
          {
            "属性": "许可证",
            "Refto": "专有，闭源"
          },
          {
            "属性": "平台",
            "Refto": "macOS 15+，Apple 芯片"
          },
          {
            "属性": "试用",
            "Refto": "每台 Mac 15 天，全部功能"
          },
          {
            "属性": "价格",
            "Refto": "$12.99（2 台）/ $16.99（3 台）"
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
          "**Refto 把图片、视频、音频、PDF、文档和网页收集到 Mac 上的资源库中，并按其画面和语音内容查找。** 据开发方文档，你可以输入类似“serif typography poster”的描述，把图片拖进搜索框查找相似项，按颜色筛选，并搜索截图和 PDF 中的文字以及视频、音频中的语音。",
          "文档还介绍了适用于 Chrome、Edge、Arc、Brave、Firefox 和 Safari 的浏览器扩展，图片压缩、去除背景和 AI 放大等内置工具，在 AI 审阅队列中确认的标签建议，以及把文件链接在原位置而不复制进资源库的选项。"
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "模型与搜索",
        "content": [
          "**Refto 把本机 AI 分为三个包：Basic（约 1.3 GB，默认）、Search（再增加约 0.7 GB，加入语音转文字）和 Vision（再增加约 1.7 GB，可选的视觉语言模型）。** 据文档，Basic 包使用 macOS 内置的 Apple Vision 以及一个多模态嵌入模型；启用 Search 包时，开发方建议 16 GB 或更大内存。",
          "开发方的 Mac 文档没有给出具体模型名称（其更新日志只为仍在开发中的 Windows 引擎列出了三个模型），PromptQuorum 也没有安装应用或运行这些模型。条款称，每个下载的模型都有各自的许可证，可在应用设置中查看。"
        ],
        "columns": [
          "部分",
          "开发方的说法"
        ],
        "rows": [
          {
            "部分": "Basic 包",
            "开发方的说法": "约 1.3 GB；Apple Vision + 嵌入模型"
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
            "开发方的说法": "Apple Vision，在 Mac 上处理"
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
          "**据开发方介绍，文件、其索引和模型生成的内容都留在 Mac 上，Mac 应用除可关闭的插件安装匿名计数外没有分析统计；唯一的例外是可选的 Cloud AI（测试版）。** 隐私政策列出了应用联网的情形；PromptQuorum 未检查网络流量，也未核实这些说法。"
        ],
        "items": [
          "试用与授权：应用大约每周联系一次开发方，发送应用版本、Mac 的名称和型号、macOS 版本以及经哈希处理的硬件标识；政策称不会发送关于你的文件或使用方式的任何信息。",
          "Cloud AI（可选，测试版）：政策称，在你于应用中登录 Refto 账户、接受 Cloud AI 提示并开启之前，它一直关闭。政策称，开启后只有你选择的项目会经由开发方的服务器发送到 Alibaba Cloud Model Studio：去除 EXIF 和 GPS 信息、长边缩小到 512 像素的图片，少量视频帧，简短的文本摘录，你的标签名称，以及（除非你关闭）文件名。政策还称，原始文件和文件路径从不发送，中国大陆账户使用阿里云北京区域，其他账户使用新加坡区域，分析会消耗预付积分。",
          "更新与模型：应用每天读取一次更新源，模型只从 Hugging Face 或政策中提到的镜像下载一次。",
          "保存的网页和图片从其所在网站获取。浏览器扩展把保存的内容发送到同一台 Mac 上的应用，政策称它不会把保存内容或浏览记录发送给开发方。",
          "下载安装包需要在开发方网站注册免费账户；网站记录登录和下载，并按政策使用 Google Analytics 统计页面访问，仅在你接受后才设置 Cookie。",
          "智能体：文档介绍了内置的本地 MCP 服务器和 refto 命令，默认关闭。写入开关关闭时，智能体只能读取和搜索；文档称没有任何工具可以删除项目，工具的结果也不会覆盖原文件。",
          "文档还补充说，你的 macOS 用户账户下的任何本地程序都能读取本地 API 令牌，并称权限开关是防止误操作的措施，而不是操作系统级沙盒。"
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
            "适合在以下情况选择": "想在 Mac 上用本机搜索管理图片、视频和 PDF 资源库",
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
            "a": "据开发方介绍，仅试用期免费。每台 Mac 可免费试用 15 天并使用全部功能，之后需要一次性授权，价格页标价 2 台 $12.99 或 3 台 $16.99，含更新，无订阅。购买后 14 天内可全额退款。价格页称此为截至 2027 年 12 月 31 日的早鸟价，之后将恢复常规价格；请以价格页的当前金额为准。"
          },
          {
            "q": "Refto 可以离线使用吗？",
            "a": "据开发方介绍，模型下载完成后可以：搜索在 Mac 上运行，只有你收集的链接需要联网。首次启动需要联网下载模型，试用与授权大约每周与开发方核对一次；据条款，授权检查后应用在无网络的情况下最多可继续运行 30 天。若开启 Cloud AI，则需要联网。"
          },
          {
            "q": "Refto 会把我的文件上传到云端吗？",
            "a": "据开发方介绍，默认不会：AI 在 Mac 上运行，文件、索引和模型输出都留在本机。自 0.1.0-beta.22（2026 年 12 月 28 日）起，可选的 Cloud AI（测试版）可以分析你选择的项目。据政策，在你登录、接受提示并开启之前它是关闭的，会消耗预付积分，只发送缩小副本（512 像素图片、视频帧、文本摘录），从不发送原始文件。开启前请先阅读隐私政策。"
          },
          {
            "q": "它能读取图片和 PDF 中的哪些语言？",
            "a": "据更新日志，Apple Vision 可读取图片和扫描 PDF 页面中的中文、英文、日文和韩文。更新日志提到应用有英文和中文界面，没有提到其他界面语言；开发方也没有说明语音转文字模型支持哪些语言。"
          },
          {
            "q": "AI 智能体可以使用我的资源库吗？",
            "a": "据文档，可以：本地 MCP 服务器和 refto 命令让 Claude Code、Codex、Cursor 等 MCP 客户端搜索已打开的资源库，只有在你开启相应权限后才能写入或运行工具。该功能默认关闭，文档称权限开关不是操作系统级沙盒。"
          },
          {
            "q": "它能在 Windows 或 Intel Mac 上运行吗？",
            "a": "据开发方介绍，目前不能。下载页要求 Apple 芯片（M1 或更新）上的 macOS 15 或更高版本，网站将 Windows 版列为开发中，并提供测试版候补名单。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Refto 适合使用 macOS 15 或更高版本的 Apple 芯片 Mac 用户：他们收集图片、视频、音频和 PDF，想通过描述内容找回它们，并能接受闭源测试版，以及 15 天试用后的一次性授权。",
          "需要注意：条款称这是按现状提供的测试版软件；下载安装包需要免费账户；没有 Windows 或 Intel Mac 版本；开发方的 Mac 页面没有给出模型名称；试用与授权检查每周都会联系开发方；隐私和本地处理的说法出自开发方自己；可选的 Cloud AI 一旦开启，会把所选项目的缩小副本发送到云服务；PromptQuorum 没有实际测试该应用。"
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
          "[隐私政策](https://refto.one/privacy) — 哪些内容留在 Mac 上，应用何时联网，以及 Cloud AI 会发送什么。",
          "[条款](https://refto.one/terms) — 测试版状态、授权、销售方。",
          "[本地 AI 与视觉搜索文档](https://refto.one/app/docs/local-ai-and-search) — 模型包、搜索方式与 Cloud AI。",
          "[智能体文档](https://refto.one/app/docs/for-agents) — MCP 服务器、命令行与权限开关。",
          "[安装与更新文档](https://refto.one/app/docs/install-and-updates) — 系统要求。",
          "[ActNow](https://actnow.dev) — 介绍其本地优先 Mac 应用的开发方网站。"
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-pt.webp",
    "title": "Análise do Refto: busca com IA no dispositivo para imagens, vídeos e PDFs no Mac",
    "seoTitle": "Análise do Refto: busca com IA de imagens e PDFs no Mac",
    "intro": "O Refto é um app para Mac do desenvolvedor ActNow que reúne imagens, vídeos, áudios, PDFs, documentos e páginas da web em uma biblioteca local e os encontra pelo que mostram e dizem. Segundo o desenvolvedor, os modelos de IA rodam por padrão no Mac e seus arquivos, o índice deles e o resultado dos modelos ficam lá, a menos que você ative o recurso opcional Cloud AI (beta), que envia cópias reduzidas dos itens que você escolhe, nunca os arquivos originais. É uma versão beta para Apple silicon, com 15 dias de teste gratuito e uma licença paga única. Esta análise cobre modelos, privacidade, preço e limites.",
    "metaDescription": "O Refto é um app beta para Mac que encontra imagens, vídeos e PDFs pelo conteúdo; segundo o desenvolvedor, a IA roda no Mac. O Cloud AI é opcional.",
    "twitterDescription": "Análise do Refto: app beta para Mac que encontra imagens, vídeos, áudios e PDFs pelo conteúdo; segundo o desenvolvedor, a IA roda no Mac por padrão, Cloud AI opcional. Sem teste prático.",
    "audience": "Usuários de Mac com Apple silicon que reúnem imagens, vídeos, áudios e PDFs, querem encontrá-los descrevendo o conteúdo, com uma IA que roda por padrão no Mac, e precisam dos fatos sobre preço, modelos, privacidade, status beta e o Cloud AI opcional.",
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
    "leadAnswerBlock": "**O Refto é um app para Mac (beta, Apple silicon, macOS 15 ou posterior) que reúne imagens, vídeos, áudios, PDFs, documentos e páginas da web em uma biblioteca local e os encontra pelo que mostram e dizem; segundo o desenvolvedor, os modelos de IA rodam por padrão no Mac e arquivos, índice e resultado dos modelos ficam lá, a menos que você ative o recurso opcional Cloud AI (beta).** O pacote de modelos padrão tem cerca de 1,3 GB, o app é de código fechado e, depois de 15 dias de teste gratuito, é comprado uma única vez. Segundo o desenvolvedor, o recurso Cloud AI, adicionado no beta 22 em 28 de dezembro de 2026, consome créditos pré-pagos e envia apenas cópias reduzidas dos itens que você escolhe. Esta análise se baseia nas páginas e na documentação do desenvolvedor, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Refto roda a IA no Mac?",
        "answer": "Sim, por padrão e segundo o desenvolvedor. A política de privacidade diz que os modelos que entendem a biblioteca (busca pelo que uma imagem mostra, texto em imagens e PDFs, fala em vídeos) rodam no Mac, e que os arquivos, o índice e o que os modelos produzem ficam lá. A única exceção é o recurso opcional Cloud AI (beta), adicionado em 28 de dezembro de 2026: ele fica desativado até você entrar na conta, aceitar um aviso e ativá-lo, e então, segundo a política, envia apenas cópias reduzidas dos itens que você escolhe. Os modelos são baixados uma vez do Hugging Face ou de um espelho dele; o pacote Basic padrão tem cerca de 1,3 GB.",
        "bullets": [
          "Código fechado; 15 dias de teste gratuito em cada Mac e depois uma licença única. O Cloud AI é opcional e consome créditos pré-pagos.",
          "macOS 15 ou posterior em Apple silicon (M1 ou posterior); o Windows aparece como em desenvolvimento.",
          "Última versão lida: 0.1.0-beta.23, publicada em 28 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-29"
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
            "text": "O Refto é um app beta para Mac que encontra suas imagens, vídeos, áudios, PDFs e páginas da web pelo que mostram e dizem, com modelos de IA que, segundo o desenvolvedor, rodam por padrão no seu Mac."
          },
          {
            "type": "plain-terms",
            "text": "Você reúne itens em uma biblioteca, o Refto baixa seus modelos uma vez e os indexa, e você busca descrevendo um item, soltando uma imagem ou digitando palavras que aparecem nele. Segundo o desenvolvedor, nada é enviado, a menos que você ative o Cloud AI opcional; a política de privacidade cita as verificações de teste e licença, as atualizações, o download de modelos, a obtenção das páginas que você salva, as contagens anônimas de instalações de plugins (que você pode desativar) e o Cloud AI como os casos em que o app se conecta."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.23 (28 de dezembro de 2026) para Macs com Apple silicon e macOS 15 ou posterior; o Windows aparece como em desenvolvimento.",
          "Segundo a política, o Cloud AI opcional (beta) fica desativado até você entrar na conta, aceitar um aviso e ativá-lo; ele consome créditos pré-pagos e envia apenas cópias reduzidas dos itens escolhidos, não os originais.",
          "Código fechado; 15 dias de teste gratuito em cada Mac e depois uma licença única, indicada em US$ 12,99 para 2 Macs ou US$ 16,99 para 3 Macs, com atualizações incluídas.",
          "O pacote de modelos padrão tem cerca de 1,3 GB, com pacotes opcionais de fala para texto e de visão; o desenvolvedor diz que a busca funciona offline depois de baixar os modelos.",
          "Um servidor MCP local integrado e um comando refto vêm desativados; segundo a documentação, a primeira gravação de um agente pede sua permissão e isso não é um sandbox no nível do sistema operacional."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Refto",
        "content": [
          "**Baixe o instalador DMG no site do Refto depois de entrar com uma conta gratuita.** A página de download oferece um instalador de Mac para Apple silicon; o teste começa quando o app é aberto pela primeira vez."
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
            "Item": "Download para Mac",
            "Link": "[Download para Mac](https://refto.one/app/download)"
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
        "note": "O desenvolvedor indica 15 dias de teste gratuito em cada Mac com todos os recursos e depois uma licença única; os termos descrevem o app para Mac como software beta fornecido no estado em que se encontra. A página de download não diz se a versão é notarizada pela Apple."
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
            "Refto": "0.1.0-beta.23 (beta)"
          },
          {
            "Atributo": "Publicada",
            "Refto": "28 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Refto": "Versão de 28 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Refto": "Proprietária, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Refto": "macOS 15+, Apple silicon"
          },
          {
            "Atributo": "Teste",
            "Refto": "15 dias por Mac, todos os recursos"
          },
          {
            "Atributo": "Preço",
            "Refto": "US$ 12,99 (2 Macs) / US$ 16,99 (3 Macs)"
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
          "**O Refto reúne imagens, vídeos, áudios, PDFs, documentos e páginas da web em bibliotecas no seu Mac e os encontra pelo que mostram e dizem.** Segundo a documentação do desenvolvedor, você pode digitar uma descrição como \"serif typography poster\", soltar uma imagem no campo de busca para achar parecidas, filtrar por cor e buscar o texto dentro de capturas de tela e PDFs e a fala em vídeos e áudios.",
          "A documentação descreve também uma extensão de navegador para Chrome, Edge, Arc, Brave, Firefox e Safari, ferramentas integradas como compressão de imagens, remoção de fundo e ampliação com IA, sugestões de tags que você aceita em uma fila de revisão de IA e a opção de vincular arquivos onde estão, em vez de copiá-los para a biblioteca."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "Modelos e busca",
        "content": [
          "**O Refto organiza a IA no dispositivo em três pacotes: Basic (cerca de 1,3 GB, padrão), Search (cerca de 0,7 GB a mais, adiciona fala para texto) e Vision (cerca de 1,7 GB a mais, um modelo opcional de visão e linguagem).** Segundo a documentação, o pacote Basic usa o Apple Vision, integrado ao macOS, e um modelo de embeddings multimodal; o desenvolvedor recomenda 16 GB ou mais de memória se você ativar o pacote Search.",
          "A documentação do desenvolvedor para Mac não nomeia modelos individuais (o registro de alterações nomeia três, mas só para o mecanismo do Windows, ainda em desenvolvimento), e a PromptQuorum não instalou o app nem executou os modelos. Segundo os termos, cada modelo baixado tem a própria licença, mostrada nos ajustes do app."
        ],
        "columns": [
          "Parte",
          "O que o desenvolvedor diz"
        ],
        "rows": [
          {
            "Parte": "Pacote Basic",
            "O que o desenvolvedor diz": "Cerca de 1,3 GB; Apple Vision + embeddings"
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
            "O que o desenvolvedor diz": "Apple Vision, no Mac"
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
          "**Segundo o desenvolvedor, arquivos, índice e o que os modelos produzem ficam no Mac, e o app para Mac não tem análise de uso além de contagens anônimas de instalações de plugins, que você pode desativar; a única exceção é o Cloud AI opcional (beta).** A política de privacidade lista os casos em que o app se conecta; a PromptQuorum não inspecionou o tráfego de rede nem verificou essas afirmações."
        ],
        "items": [
          "Teste e licença: o app contata o desenvolvedor cerca de uma vez por semana e envia a versão, o nome e o modelo do Mac, a versão do macOS e um identificador de hardware com hash; segundo a política, nada sobre seus arquivos ou seu uso é enviado.",
          "Cloud AI (opcional, beta): segundo a política, fica desativado até você entrar em uma conta Refto no app, aceitar o aviso do Cloud AI e ativá-lo. Segundo a política, aí envia apenas os itens que você escolhe, pelo servidor do desenvolvedor, ao Alibaba Cloud Model Studio: imagens reduzidas a 512 pixels sem dados EXIF nem GPS, alguns quadros de vídeo, trechos curtos de texto, os nomes das suas tags e, se você não desativar, o nome do arquivo. A política acrescenta que os arquivos originais e seus caminhos nunca são enviados, contas da China continental usam a região de Pequim da Alibaba Cloud e as demais a de Singapura, e as análises consomem créditos pré-pagos.",
          "Atualizações e modelos: o app lê o feed de atualizações uma vez por dia, e os modelos são baixados uma vez do Hugging Face ou de um espelho citado na política.",
          "Páginas da web e imagens salvas são obtidas do site de origem. A extensão do navegador envia o que você salva ao app no mesmo Mac e, segundo a política, não envia o que é salvo nem o histórico de navegação ao desenvolvedor.",
          "Baixar o instalador exige uma conta gratuita no site do desenvolvedor; o site registra logins e downloads e, segundo a política, usa o Google Analytics para contar páginas, com cookies só depois que você aceita.",
          "Agentes: a documentação descreve um servidor MCP local integrado e um comando refto, desativados por padrão. Com a chave de gravação desligada, os agentes podem ler e buscar; segundo a documentação, nenhuma ferramenta pode excluir itens e os resultados das ferramentas nunca sobrescrevem os originais.",
          "A documentação acrescenta que qualquer programa local no seu usuário do macOS pode ler o token da API local e descreve as chaves de permissão como proteção contra edições acidentais, não como um sandbox no nível do sistema operacional."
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
            "Escolha se": "Você quer uma biblioteca no Mac para imagens, vídeos e PDFs com busca no dispositivo",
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
            "a": "Só durante o teste, segundo o desenvolvedor. O Refto é gratuito por 15 dias em cada Mac com todos os recursos e depois exige uma licença única que a página de preços indica em US$ 12,99 para 2 Macs ou US$ 16,99 para 3 Macs, com atualizações incluídas e sem assinatura. Há reembolso integral em até 14 dias após a compra. A página de preços apresenta a oferta como preço de lançamento até 31 de dezembro de 2027, quando os preços normais devem voltar; consulte-a para ver o valor atual. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "q": "O Refto funciona offline?",
            "a": "Segundo o desenvolvedor, sim, depois de baixar os modelos: a busca roda no Mac e só os links que você salva precisam de internet. A primeira abertura precisa de conexão para baixar os modelos, e o teste e a licença são verificados com o desenvolvedor cerca de uma vez por semana; segundo os termos, o app continua funcionando por até 30 dias sem conexão depois de uma verificação de licença. O Cloud AI, se você o ativar, precisa de conexão."
          },
          {
            "q": "O Refto envia meus arquivos para a nuvem?",
            "a": "Por padrão não, segundo o desenvolvedor: a IA roda no Mac, e arquivos, índice e resultado dos modelos ficam lá. Desde a 0.1.0-beta.22 (28 de dezembro de 2026), um Cloud AI opcional (beta) pode analisar os itens que você escolher. Segundo a política, ele fica desativado até você entrar na conta, aceitar o aviso e ativá-lo, consome créditos pré-pagos e envia apenas cópias reduzidas (imagens de 512 pixels, quadros de vídeo, trechos de texto), nunca os arquivos originais. Leia a política de privacidade antes de ativá-lo."
          },
          {
            "q": "Que idiomas ele consegue ler em imagens e PDFs?",
            "a": "Segundo o registro de alterações, o Apple Vision lê texto em imagens e em páginas digitalizadas de PDF em chinês, inglês, japonês e coreano. O registro menciona uma interface do app em inglês e outra em chinês, e nenhum outro idioma de interface; o desenvolvedor não informa quais idiomas o modelo de fala para texto aceita."
          },
          {
            "q": "Agentes de IA podem usar minha biblioteca?",
            "a": "Segundo a documentação, sim: um servidor MCP local e o comando refto permitem que Claude Code, Codex, Cursor e outros clientes MCP busquem na biblioteca aberta, e gravem ou executem ferramentas só depois que você ativar essas permissões. O recurso vem desativado e, segundo a documentação, as chaves de permissão não são um sandbox no nível do sistema operacional."
          },
          {
            "q": "Funciona no Windows ou em Macs Intel?",
            "a": "No momento não, segundo o desenvolvedor. A página de download exige macOS 15 ou posterior em Apple silicon (M1 ou posterior), e o site lista o Windows como em desenvolvimento, com lista de espera para o beta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Refto serve para usuários de Mac com Apple silicon e macOS 15 ou posterior que reúnem imagens, vídeos, áudios e PDFs, querem encontrá-los descrevendo o conteúdo e aceitam um beta de código fechado, com licença única após 15 dias de teste.",
          "As ressalvas: é software beta que os termos fornecem no estado em que se encontra, o instalador exige uma conta gratuita, não há versão para Windows nem para Macs Intel, as páginas do desenvolvedor para Mac não nomeiam os modelos, as verificações de teste e licença contatam o desenvolvedor toda semana, as afirmações sobre privacidade e processamento local são dele, o Cloud AI opcional envia cópias reduzidas dos itens escolhidos a um serviço em nuvem depois de ativado e a PromptQuorum não testou o app na prática."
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
          "[Política de privacidade](https://refto.one/privacy) — o que fica no Mac, quando o app se conecta e o que o Cloud AI envia.",
          "[Termos](https://refto.one/terms) — status beta, licença, vendedor.",
          "[Documentação de IA local e busca visual](https://refto.one/app/docs/local-ai-and-search) — pacotes de modelos, modos de busca e Cloud AI.",
          "[Documentação para agentes](https://refto.one/app/docs/for-agents) — servidor MCP, CLI e chaves de permissão.",
          "[Documentação de instalação e atualizações](https://refto.one/app/docs/install-and-updates) — requisitos do sistema.",
          "[ActNow](https://actnow.dev) — site do desenvolvedor com seus apps locais para Mac."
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-ar.webp",
    "title": "مراجعة Refto: بحث بالذكاء الاصطناعي على الجهاز للصور والفيديو وملفات PDF على Mac",
    "seoTitle": "مراجعة Refto: بحث ذكي على Mac للصور وPDF",
    "intro": "Refto تطبيق Mac من المطوّر ActNow يجمع الصور ومقاطع الفيديو والملفات الصوتية وملفات PDF والمستندات وصفحات الويب في مكتبة محلية واحدة ويجدها بحسب ما تعرضه وتقوله. بحسب المطوّر، تعمل نماذج الذكاء الاصطناعي على الـ Mac افتراضيًا، وتبقى ملفاتك وفهرسها ومخرجات النماذج عليه ما لم تُفعّل ميزة Cloud AI الاختيارية (تجريبية)، وهي ترسل نسخًا مصغّرة من العناصر التي تختارها ولا ترسل الملفات الأصلية أبدًا. هو إصدار تجريبي لأجهزة Apple silicon مع تجربة مجانية مدتها 15 يومًا ثم ترخيص مدفوع لمرة واحدة. تغطي هذه المراجعة النماذج والخصوصية والسعر والحدود.",
    "metaDescription": "Refto تطبيق Mac تجريبي يجد الصور والفيديو وملفات PDF بحسب المحتوى، بذكاء اصطناعي يعمل بحسب المطوّر على الـ Mac؛ وCloud AI اختيارية. السعر والخصوصية.",
    "twitterDescription": "مراجعة Refto: تطبيق Mac تجريبي يجد الصور والفيديو والصوت وPDF بحسب المحتوى بنماذج تعمل بحسب المطوّر على الـ Mac افتراضيًا، مع Cloud AI اختيارية. دون اختبار عملي.",
    "audience": "مستخدمو Mac بمعالج Apple silicon الذين يجمعون الصور والفيديو والصوت وملفات PDF ويريدون العثور عليها بوصف محتواها بذكاء اصطناعي يعمل افتراضيًا على الـ Mac، ويحتاجون إلى حقائق السعر والنماذج والخصوصية وحالة النسخة التجريبية وميزة Cloud AI الاختيارية.",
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
    "leadAnswerBlock": "**Refto تطبيق Mac (إصدار تجريبي، Apple silicon، نظام macOS 15 أو أحدث) يجمع الصور ومقاطع الفيديو والملفات الصوتية وملفات PDF والمستندات وصفحات الويب في مكتبة محلية ويجدها بحسب ما تعرضه وتقوله؛ بحسب المطوّر، تعمل نماذج الذكاء الاصطناعي على الـ Mac افتراضيًا وتبقى الملفات والفهرس ومخرجات النماذج عليه ما لم تُفعّل ميزة Cloud AI الاختيارية (تجريبية).** حزمة النماذج الافتراضية بحجم 1.3 GB تقريبًا، والتطبيق مغلق المصدر، وبعد تجربة مجانية مدتها 15 يومًا يُشترى لمرة واحدة. بحسب المطوّر، أُضيفت ميزة Cloud AI في الإصدار التجريبي 22 بتاريخ 28 ديسمبر 2026، وتستهلك أرصدة مدفوعة مسبقًا ولا ترسل سوى نسخ مصغّرة من العناصر التي تختارها. تستند هذه المراجعة إلى صفحات المطوّر ووثائقه لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Refto الذكاء الاصطناعي على الـ Mac؟",
        "answer": "نعم، افتراضيًا وبحسب المطوّر. تقول سياسة الخصوصية إن النماذج التي تفهم المكتبة (البحث بما تعرضه الصورة، والنص داخل الصور وملفات PDF، والكلام في الفيديو) تعمل على الـ Mac، وإن الملفات وفهرسها وما تنتجه النماذج تبقى عليه. والاستثناء الوحيد هو ميزة Cloud AI الاختيارية (تجريبية) التي أُضيفت في 28 ديسمبر 2026: تظل معطّلة حتى تسجّل الدخول وتقبل الإشعار وتفعّلها، ثم لا ترسل، بحسب السياسة، سوى نسخ مصغّرة من العناصر التي تختارها. تُنزَّل النماذج مرة واحدة من Hugging Face أو مرآة له؛ وحزمة Basic الافتراضية بحجم 1.3 GB تقريبًا.",
        "bullets": [
          "مغلق المصدر؛ تجربة مجانية 15 يومًا على كل Mac ثم ترخيص لمرة واحدة. Cloud AI اختيارية وتستهلك أرصدة مدفوعة مسبقًا.",
          "يتطلب macOS 15 أو أحدث على Apple silicon (M1 أو أحدث)؛ نسخة Windows مدرجة قيد التطوير.",
          "آخر إصدار قُرئ: 0.1.0-beta.23 المنشور في 28 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Refto تطبيق Mac تجريبي يجد صورك ومقاطع الفيديو والملفات الصوتية وملفات PDF وصفحات الويب بحسب ما تعرضه وتقوله، بنماذج ذكاء اصطناعي تعمل بحسب المطوّر افتراضيًا على جهاز Mac لديك."
          },
          {
            "type": "plain-terms",
            "text": "تجمع العناصر في مكتبة، فينزّل Refto نماذجه مرة واحدة ويفهرسها، وتبحث بوصف العنصر أو بإسقاط صورة أو بكتابة كلمات تظهر داخله. بحسب المطوّر لا يُرفع شيء ما لم تُفعّل ميزة Cloud AI الاختيارية؛ وتذكر سياسة الخصوصية فحوص التجربة والترخيص والتحديثات وتنزيل النماذج وجلب الصفحات التي تحفظها وعدّ عمليات تثبيت الإضافات المجهول (يمكن إيقافه) وCloud AI بوصفها الحالات التي يتصل فيها التطبيق بالإنترنت."
          }
        ],
        "items": [
          "إصدار تجريبي 0.1.0-beta.23 (28 ديسمبر 2026) لأجهزة Mac بمعالج Apple silicon ونظام macOS 15 أو أحدث؛ نسخة Windows مدرجة قيد التطوير.",
          "بحسب السياسة، ميزة Cloud AI الاختيارية (تجريبية) معطّلة حتى تسجّل الدخول وتقبل الإشعار وتفعّلها؛ وتستهلك أرصدة مدفوعة مسبقًا ولا ترسل سوى نسخ مصغّرة من العناصر المختارة، لا الأصول.",
          "مغلق المصدر؛ تجربة مجانية 15 يومًا على كل Mac ثم ترخيص لمرة واحدة بسعر مُدرج هو $12.99 لجهازي Mac أو $16.99 لثلاثة أجهزة، مع التحديثات.",
          "حزمة النماذج الافتراضية بحجم 1.3 GB تقريبًا مع حزمتين اختياريتين للتحويل من الكلام إلى نص والرؤية؛ يقول المطوّر إن البحث يعمل دون اتصال بعد تنزيل النماذج.",
          "خادم MCP محلي مدمج وأمر refto معطّلان افتراضيًا؛ تقول الوثائق إن أول كتابة من وكيل تطلب إذنك وإن هذا ليس صندوق عزل على مستوى نظام التشغيل."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Refto",
        "content": [
          "**نزّل مثبّت DMG من موقع Refto بعد تسجيل الدخول بحساب مجاني.** تعرض صفحة التنزيل مثبّت Mac لأجهزة Apple silicon؛ وتبدأ التجربة عند فتح التطبيق أول مرة."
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
            "العنصر": "تنزيل لنظام Mac",
            "الرابط": "[تنزيل لنظام Mac](https://refto.one/app/download)"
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
        "note": "يذكر المطوّر تجربة مجانية 15 يومًا على كل Mac بجميع الميزات ثم ترخيصًا لمرة واحدة؛ وتصف الشروط تطبيق Mac بأنه برنامج تجريبي يُقدَّم كما هو. لا تذكر صفحة التنزيل ما إذا كان الإصدار موثّقًا (notarized) من Apple."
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
            "Refto": "0.1.0-beta.23 (تجريبي)"
          },
          {
            "الخاصية": "تاريخ النشر",
            "Refto": "28 ديسمبر 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "Refto": "إصدار 28 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Refto": "مملوكة، مغلقة المصدر"
          },
          {
            "الخاصية": "المنصة",
            "Refto": "macOS 15+، Apple silicon"
          },
          {
            "الخاصية": "التجربة",
            "Refto": "15 يومًا لكل Mac بكل الميزات"
          },
          {
            "الخاصية": "السعر",
            "Refto": "$12.99 (جهازان) / $16.99 (3 أجهزة)"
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
          "**يجمع Refto الصور ومقاطع الفيديو والملفات الصوتية وملفات PDF والمستندات وصفحات الويب في مكتبات على جهاز Mac لديك ويجدها بحسب ما تعرضه وتقوله.** بحسب وثائق المطوّر، يمكنك كتابة وصف مثل \"serif typography poster\"، أو إسقاط صورة في حقل البحث للعثور على صور مشابهة، أو التصفية بحسب اللون، أو البحث في النص داخل لقطات الشاشة وملفات PDF وفي الكلام داخل الفيديو والصوت.",
          "تصف الوثائق أيضًا إضافة للمتصفحات Chrome وEdge وArc وBrave وFirefox وSafari، وأدوات مدمجة مثل ضغط الصور وإزالة الخلفية والتكبير بالذكاء الاصطناعي، واقتراحات وسوم تقبلها في قائمة مراجعة الذكاء الاصطناعي، وخيار ربط الملفات في أماكنها بدل نسخها إلى المكتبة."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "النماذج والبحث",
        "content": [
          "**ينظّم Refto الذكاء الاصطناعي على الجهاز في ثلاث حزم: Basic (حوالي 1.3 GB، الافتراضية)، وSearch (حوالي 0.7 GB إضافية، تضيف التحويل من الكلام إلى نص)، وVision (حوالي 1.7 GB إضافية، نموذج رؤية ولغة اختياري).** بحسب الوثائق، تستخدم حزمة Basic خدمة Apple Vision المدمجة في macOS مع نموذج تضمينات متعدد الوسائط؛ ويوصي المطوّر بذاكرة 16 GB أو أكثر عند تفعيل حزمة Search.",
          "لا تذكر وثائق المطوّر الخاصة بنظام Mac أسماء نماذج بعينها (يذكر سجل التغييرات ثلاثة، لكن لمحرّك Windows الذي ما زال قيد التطوير فقط)، ولم تثبّت PromptQuorum التطبيق ولم تشغّل النماذج. تقول الشروط إن لكل نموذج منزَّل رخصته الخاصة التي تظهر في إعدادات التطبيق."
        ],
        "columns": [
          "الجزء",
          "ما يقوله المطوّر"
        ],
        "rows": [
          {
            "الجزء": "حزمة Basic",
            "ما يقوله المطوّر": "حوالي 1.3 GB؛ Apple Vision + نموذج تضمينات"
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
            "ما يقوله المطوّر": "Apple Vision، على الـ Mac"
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
          "**بحسب المطوّر، تبقى الملفات وفهرسها وما تنتجه النماذج على الـ Mac، ولا يتضمن تطبيق Mac أي تحليلات سوى عدّ مجهول لعمليات تثبيت الإضافات يمكن إيقافه؛ والاستثناء الوحيد هو ميزة Cloud AI الاختيارية (تجريبية).** تسرد سياسة الخصوصية الحالات التي يتصل فيها التطبيق بالإنترنت؛ ولم تفحص PromptQuorum حركة الشبكة ولم تتحقق من هذه التصريحات."
        ],
        "items": [
          "التجربة والترخيص: يتصل التطبيق بالمطوّر مرة أسبوعيًا تقريبًا ويرسل إصداره واسم الـ Mac وطرازه وإصدار macOS ومعرّف عتاد مُجزَّأ (hash)؛ وتقول السياسة إنه لا يُرسل شيء عن ملفاتك أو طريقة استخدامك.",
          "Cloud AI (اختيارية، تجريبية): بحسب السياسة، تظل معطّلة حتى تسجّل الدخول إلى حساب Refto داخل التطبيق وتقبل إشعار Cloud AI وتفعّلها. وبحسب السياسة ترسل عندها العناصر التي تختارها فقط، عبر خادم المطوّر، إلى Alibaba Cloud Model Studio: صورًا مصغّرة إلى 512 بكسل دون بيانات EXIF أو GPS، وبضعة إطارات من الفيديو، ومقتطفات نصية قصيرة، وأسماء وسومك، واسم الملف ما لم تعطّل ذلك. وتقول السياسة أيضًا إن الملفات الأصلية ومساراتها لا تُرسل أبدًا، وإن حسابات البر الرئيسي للصين تستخدم منطقة بكين في Alibaba Cloud وبقية الحسابات منطقة سنغافورة، وإن التحليلات تستهلك أرصدة مدفوعة مسبقًا.",
          "التحديثات والنماذج: يقرأ التطبيق موجز التحديثات مرة يوميًا، وتُنزَّل النماذج مرة واحدة من Hugging Face أو من مرآة مذكورة في السياسة.",
          "تُجلب صفحات الويب والصور التي تحفظها من الموقع الذي توجد فيه. وترسل إضافة المتصفح ما تحفظه إلى التطبيق على الـ Mac نفسه، وتقول السياسة إنها لا ترسل المحفوظات ولا سجل التصفح إلى المطوّر.",
          "تنزيل المثبّت يتطلب حسابًا مجانيًا على موقع المطوّر؛ ويسجّل الموقع عمليات الدخول والتنزيل ويستخدم بحسب السياسة Google Analytics لعدّ الصفحات، مع ملفات تعريف الارتباط فقط بعد موافقتك.",
          "الوكلاء: تصف الوثائق خادم MCP محليًا مدمجًا وأمر refto، معطّلين افتراضيًا. وعند إيقاف مفتاح الكتابة يمكن للوكلاء القراءة والبحث؛ وتقول الوثائق إنه لا توجد أداة تستطيع حذف العناصر وإن نتائج الأدوات لا تستبدل الملفات الأصلية أبدًا.",
          "وتضيف الوثائق أن أي برنامج محلي تحت حساب macOS الخاص بك يستطيع قراءة رمز واجهة API المحلية، وتصف مفاتيح الأذونات بأنها حماية من التعديلات العرضية لا صندوق عزل على مستوى نظام التشغيل."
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
            "اخترها عندما": "تريد مكتبة على Mac للصور والفيديو وPDF مع بحث على الجهاز",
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
            "a": "فقط خلال التجربة، بحسب المطوّر. Refto مجاني 15 يومًا على كل Mac بجميع الميزات، ثم يحتاج ترخيصًا لمرة واحدة تُدرج صفحة الأسعار سعره $12.99 لجهازي Mac أو $16.99 لثلاثة أجهزة، مع التحديثات ودون اشتراك. ويُعرض استرداد كامل خلال 14 يومًا من الشراء. وتصف صفحة الأسعار العرض بأنه سعر مبكر حتى 31 ديسمبر 2027 على أن تعود الأسعار المعتادة بعده؛ راجعها لمعرفة المبلغ الحالي. قد تختلف الأسعار في بلدك بحسب الضرائب المحلية."
          },
          {
            "q": "هل يعمل Refto دون اتصال بالإنترنت؟",
            "a": "بحسب المطوّر، نعم بعد تنزيل النماذج: يعمل البحث على الـ Mac ولا تحتاج الإنترنت إلا الروابط التي تجمعها. يحتاج التشغيل الأول إلى اتصال لتنزيل النماذج، ويُفحص الترخيص والتجربة لدى المطوّر مرة أسبوعيًا تقريبًا؛ وتقول الشروط إن التطبيق يواصل العمل حتى 30 يومًا دون اتصال بعد فحص الترخيص. أما Cloud AI فتحتاج إلى اتصال إذا فعّلتها."
          },
          {
            "q": "هل يرفع Refto ملفاتي إلى السحابة؟",
            "a": "ليس افتراضيًا، بحسب المطوّر: يعمل الذكاء الاصطناعي على الـ Mac وتبقى الملفات والفهرس ومخرجات النماذج عليه. ومنذ الإصدار 0.1.0-beta.22 (28 ديسمبر 2026) يمكن لميزة Cloud AI الاختيارية (تجريبية) تحليل العناصر التي تختارها. وبحسب السياسة هي معطّلة حتى تسجّل الدخول وتقبل الإشعار وتفعّلها، وتستهلك أرصدة مدفوعة مسبقًا، ولا ترسل سوى نسخ مصغّرة (صور بحجم 512 بكسل وإطارات فيديو ومقتطفات نصية)، ولا ترسل الملفات الأصلية أبدًا. اقرأ سياسة الخصوصية قبل تفعيلها."
          },
          {
            "q": "ما اللغات التي يستطيع قراءتها في الصور وملفات PDF؟",
            "a": "بحسب سجل التغييرات، تقرأ Apple Vision النص في الصور وفي صفحات PDF الممسوحة ضوئيًا بالصينية والإنجليزية واليابانية والكورية. يذكر السجل واجهة للتطبيق بالإنجليزية وأخرى بالصينية ولا يذكر لغات واجهة أخرى؛ ولا يوضح المطوّر اللغات التي يدعمها نموذج تحويل الكلام إلى نص."
          },
          {
            "q": "هل يمكن لوكلاء الذكاء الاصطناعي استخدام مكتبتي؟",
            "a": "بحسب الوثائق، نعم: يتيح خادم MCP المحلي وأمر refto لـ Claude Code وCodex وCursor وعملاء MCP الآخرين البحث في المكتبة المفتوحة، والكتابة أو تشغيل الأدوات فقط بعد أن تفعّل تلك الأذونات. الميزة معطّلة افتراضيًا، وتقول الوثائق إن مفاتيح الأذونات ليست صندوق عزل على مستوى نظام التشغيل."
          },
          {
            "q": "هل يعمل على Windows أو أجهزة Mac بمعالج Intel؟",
            "a": "ليس حاليًا، بحسب المطوّر. تتطلب صفحة التنزيل macOS 15 أو أحدث على Apple silicon (M1 أو أحدث)، ويُدرج الموقع نسخة Windows قيد التطوير مع قائمة انتظار للإصدار التجريبي."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Refto مستخدمي Mac بمعالج Apple silicon ونظام macOS 15 أو أحدث ممن يجمعون الصور والفيديو والصوت وملفات PDF ويريدون العثور عليها بوصف محتواها، ويقبلون إصدارًا تجريبيًا مغلق المصدر مع ترخيص لمرة واحدة بعد تجربة مدتها 15 يومًا.",
          "التحفظات: هو برنامج تجريبي تقدّمه الشروط كما هو، ويحتاج المثبّت إلى حساب مجاني، ولا توجد نسخة لـ Windows أو لأجهزة Mac بمعالج Intel، ولا تذكر صفحات المطوّر الخاصة بنظام Mac أسماء النماذج، وفحوص التجربة والترخيص تتصل بالمطوّر أسبوعيًا، وتصريحات الخصوصية والمعالجة المحلية من المطوّر نفسه، وميزة Cloud AI الاختيارية ترسل بعد تفعيلها نسخًا مصغّرة من العناصر المختارة إلى خدمة سحابية، ولم تختبر PromptQuorum التطبيق عمليًا."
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
          "[سياسة الخصوصية](https://refto.one/privacy) — ما يبقى على الـ Mac ومتى يتصل التطبيق وما ترسله Cloud AI.",
          "[الشروط](https://refto.one/terms) — حالة النسخة التجريبية والترخيص والبائع.",
          "[وثائق الذكاء الاصطناعي المحلي والبحث المرئي](https://refto.one/app/docs/local-ai-and-search) — حزم النماذج وأنماط البحث وCloud AI.",
          "[وثائق الوكلاء](https://refto.one/app/docs/for-agents) — خادم MCP وسطر الأوامر ومفاتيح الأذونات.",
          "[وثائق التثبيت والتحديثات](https://refto.one/app/docs/install-and-updates) — متطلبات النظام.",
          "[ActNow](https://actnow.dev) — موقع المطوّر الذي يعرض تطبيقات Mac المحلية لديه."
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
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/refto-review-hero-ko.webp",
    "title": "Refto 리뷰: Mac에서 이미지·영상·PDF를 찾는 기기 내 AI 검색",
    "seoTitle": "Refto 리뷰: Mac에서 이미지·PDF를 찾는 AI 검색",
    "intro": "Refto는 개발사 ActNow의 Mac 앱으로, 이미지, 영상, 오디오, PDF, 문서, 웹 페이지를 하나의 로컬 라이브러리에 모아 보이는 내용과 말하는 내용으로 찾아 줍니다. 개발사에 따르면 AI 모델은 기본적으로 Mac에서 실행되며, 파일, 색인, 모델 출력은 선택 기능인 Cloud AI(베타)를 켜지 않는 한 Mac에 남습니다. Cloud AI는 선택한 항목의 축소 사본을 전송하며 원본 파일은 전송하지 않습니다. Apple silicon용 베타이며 15일 무료 체험 뒤 1회 결제 라이선스를 구매합니다. 이 리뷰는 모델, 개인정보, 가격, 한계를 다룹니다.",
    "metaDescription": "Refto는 이미지·영상·PDF를 내용으로 찾는 Mac 베타 앱으로, 개발사에 따르면 AI가 Mac에서 실행되며 Cloud AI는 선택 사항입니다. 가격·개인정보 확인.",
    "twitterDescription": "Refto 리뷰: 이미지, 영상, 오디오, PDF를 내용으로 찾는 Mac 베타 앱. 개발사에 따르면 AI 모델은 기본적으로 Mac에서 실행되며 Cloud AI는 선택 사항입니다. 직접 테스트하지 않았습니다.",
    "audience": "이미지, 영상, 오디오, PDF를 모으고 기본적으로 Mac에서 실행되는 AI로 내용을 설명해 찾고 싶은 Apple silicon Mac 사용자로, 가격, 모델, 개인정보, 베타 상태와 선택 기능인 Cloud AI에 대한 사실이 필요한 분.",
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
    "leadAnswerBlock": "**Refto는 이미지, 영상, 오디오, PDF, 문서, 웹 페이지를 로컬 라이브러리에 모아 보이는 내용과 말하는 내용으로 찾아 주는 Mac 앱(베타, Apple silicon, macOS 15 이상)입니다. 개발사에 따르면 AI 모델은 기본적으로 Mac에서 실행되며, 파일, 색인, 모델 출력은 선택 기능인 Cloud AI(베타)를 켜지 않는 한 Mac에 남습니다.** 기본 모델 팩은 약 1.3 GB이고 앱은 비공개 소스이며, 15일 무료 체험 뒤 1회 결제로 구매합니다. 개발사에 따르면 Cloud AI는 2026년 12월 28일 베타 22에서 추가되었으며, 선불 크레딧을 사용하고 선택한 항목의 축소 사본만 전송합니다. 이 리뷰는 개발사의 페이지와 문서에 근거하며 직접 테스트한 결과가 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Refto는 AI를 Mac에서 실행합니까?",
        "answer": "개발사에 따르면 기본적으로 그렇습니다. 개인정보 처리방침은 라이브러리를 이해하는 모델(이미지에 보이는 내용으로 검색, 이미지와 PDF 안의 글자, 영상 속 음성)이 Mac에서 실행되며, 파일, 색인, 모델이 만든 결과는 Mac에 남는다고 설명합니다. 유일한 예외는 2026년 12월 28일에 추가된 선택 기능 Cloud AI(베타)입니다. 로그인하고 안내에 동의한 뒤 켤 때까지는 꺼져 있으며, 켜면 방침에 따라 선택한 항목의 축소 사본만 전송합니다. 모델은 Hugging Face 또는 그 미러에서 한 번 내려받으며, 기본 Basic 팩은 약 1.3 GB입니다.",
        "bullets": [
          "비공개 소스이며 Mac마다 15일 무료 체험 뒤 1회 결제 라이선스를 구매합니다. Cloud AI는 선택 사항이며 선불 크레딧을 사용합니다.",
          "Apple silicon(M1 이상)의 macOS 15 이상이 필요하며 Windows는 개발 중으로 표시됩니다.",
          "확인한 최신 릴리스: 2026년 12월 28일 공개된 0.1.0-beta.23."
        ],
        "updatedDate": "2026-12-29"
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
            "text": "Refto는 이미지, 영상, 오디오, PDF, 웹 페이지를 보이는 내용과 말하는 내용으로 찾는 Mac 베타 앱으로, 개발사에 따르면 AI 모델은 기본적으로 사용자의 Mac에서 실행됩니다."
          },
          {
            "type": "plain-terms",
            "text": "항목을 라이브러리에 모으면 Refto가 모델을 한 번 내려받아 색인을 만들고, 항목을 설명하거나 이미지를 끌어다 놓거나 그 안에 있는 단어를 입력해 검색합니다. 개발사에 따르면 선택 기능인 Cloud AI를 켜지 않는 한 아무것도 업로드되지 않으며, 개인정보 처리방침은 체험·라이선스 확인, 업데이트, 모델 다운로드, 저장한 페이지 가져오기, 플러그인 설치 수의 익명 집계(끌 수 있음), Cloud AI를 앱이 온라인에 연결되는 경우로 나열합니다."
          }
        ],
        "items": [
          "macOS 15 이상 Apple silicon Mac용 베타 0.1.0-beta.23(2026년 12월 28일)이며 Windows는 개발 중으로 표시됩니다.",
          "방침에 따르면 선택 기능인 Cloud AI(베타)는 로그인하고 안내에 동의한 뒤 켤 때까지 꺼져 있으며, 선불 크레딧을 사용하고 선택한 항목의 축소 사본만 전송하며 원본은 보내지 않습니다.",
          "비공개 소스이며 Mac마다 15일 무료 체험 뒤 1회 결제 라이선스를 구매합니다. 2대용 $12.99 또는 3대용 $16.99로 표시되어 있고 업데이트가 포함됩니다.",
          "기본 모델 팩은 약 1.3 GB이며 음성 인식과 비전 선택 팩이 있습니다. 개발사는 모델을 내려받은 뒤에는 검색이 오프라인으로 동작한다고 밝힙니다.",
          "내장 로컬 MCP 서버와 refto 명령은 기본적으로 꺼져 있습니다. 문서에 따르면 에이전트의 첫 쓰기는 사용자의 허용을 묻지만 이것은 운영체제 수준의 샌드박스가 아닙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Refto 받기",
        "content": [
          "**무료 계정으로 로그인한 뒤 Refto 웹사이트에서 DMG 설치 파일을 내려받습니다.** 다운로드 페이지는 Apple silicon용 Mac 설치 프로그램을 제공하며, 체험은 앱을 처음 열 때 시작됩니다."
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
            "항목": "Mac 다운로드",
            "링크": "[Mac 다운로드](https://refto.one/app/download)"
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
        "note": "개발사는 Mac마다 모든 기능을 15일 무료로 체험할 수 있고 그 뒤에는 1회 결제 라이선스를 구매한다고 밝힙니다. 이용약관은 Mac 앱을 있는 그대로 제공되는 베타 소프트웨어라고 설명합니다. 다운로드 페이지에는 빌드가 Apple 공증을 받았는지 나와 있지 않습니다."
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
            "Refto": "0.1.0-beta.23(베타)"
          },
          {
            "항목": "공개일",
            "Refto": "2026년 12월 28일"
          },
          {
            "항목": "마지막 업데이트",
            "Refto": "릴리스 2026년 12월 28일"
          },
          {
            "항목": "라이선스",
            "Refto": "독점, 비공개 소스"
          },
          {
            "항목": "플랫폼",
            "Refto": "macOS 15+, Apple silicon"
          },
          {
            "항목": "체험",
            "Refto": "Mac당 15일, 모든 기능"
          },
          {
            "항목": "가격",
            "Refto": "$12.99(2대) / $16.99(3대)"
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
          "**Refto는 이미지, 영상, 오디오, PDF, 문서, 웹 페이지를 Mac의 라이브러리에 모아 보이는 내용과 말하는 내용으로 찾아 줍니다.** 개발사 문서에 따르면 \"serif typography poster\" 같은 설명을 입력하거나, 검색창에 이미지를 끌어다 놓아 비슷한 항목을 찾거나, 색상으로 거르거나, 스크린샷과 PDF 안의 글자 및 영상·오디오 속 음성을 검색할 수 있습니다.",
          "문서에는 Chrome, Edge, Arc, Brave, Firefox, Safari용 브라우저 확장 프로그램, 이미지 압축·배경 제거·AI 확대 같은 내장 도구, AI 검토 대기열에서 수락하는 태그 제안, 파일을 라이브러리로 복사하지 않고 원래 위치에 연결하는 옵션도 설명되어 있습니다."
        ]
      },
      "details": {
        "id": "model-packs",
        "title": "모델과 검색",
        "content": [
          "**Refto는 기기 내 AI를 세 가지 팩으로 나눕니다. Basic(약 1.3 GB, 기본), Search(약 0.7 GB 추가, 음성 인식 포함), Vision(약 1.7 GB 추가, 선택 사항인 비전-언어 모델)입니다.** 문서에 따르면 Basic 팩은 macOS에 내장된 Apple Vision과 멀티모달 임베딩 모델을 사용하며, Search 팩을 켜면 개발사는 16 GB 이상의 메모리를 권장합니다.",
          "개발사의 Mac용 문서는 개별 모델 이름을 밝히지 않으며(변경 내역에는 아직 개발 중인 Windows 엔진용으로만 세 가지가 나옵니다) PromptQuorum은 앱을 설치하거나 모델을 실행하지 않았습니다. 이용약관에 따르면 내려받는 각 모델에는 고유한 라이선스가 있으며 앱 설정에 표시됩니다."
        ],
        "columns": [
          "부분",
          "개발사의 설명"
        ],
        "rows": [
          {
            "부분": "Basic 팩",
            "개발사의 설명": "약 1.3 GB; Apple Vision + 임베딩 모델"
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
            "개발사의 설명": "Apple Vision, Mac에서 처리"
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
          "**개발사에 따르면 파일, 색인, 모델이 만든 결과는 Mac에 남으며 Mac 앱에는 끌 수 있는 플러그인 설치 수의 익명 집계 외에 분석 도구가 없습니다. 유일한 예외는 선택 기능인 Cloud AI(베타)입니다.** 개인정보 처리방침은 앱이 온라인에 연결되는 경우를 나열합니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았고 이 설명을 검증하지 않았습니다."
        ],
        "items": [
          "체험과 라이선스: 앱은 일주일에 한 번가량 개발사와 통신하며 앱 버전, Mac의 이름과 모델, macOS 버전, 해시 처리한 하드웨어 식별자를 보냅니다. 방침에 따르면 파일이나 사용 방식에 관한 정보는 보내지 않습니다.",
          "Cloud AI(선택, 베타): 방침에 따르면 앱에서 Refto 계정에 로그인하고 Cloud AI 안내에 동의한 뒤 켤 때까지는 꺼져 있습니다. 방침에 따르면 켜면 선택한 항목만 개발사 서버를 거쳐 Alibaba Cloud Model Studio로 전송됩니다. 전송되는 것은 EXIF와 GPS 정보를 제거하고 긴 변을 512픽셀로 줄인 이미지, 영상의 몇몇 프레임, 짧은 텍스트 발췌, 태그 이름, 그리고 끄지 않은 경우 파일 이름입니다. 방침에 따르면 원본 파일과 파일 경로는 전송되지 않고, 중국 본토 계정은 Alibaba Cloud의 베이징 리전을, 그 밖의 계정은 싱가포르 리전을 사용하며, 분석에는 선불 크레딧이 사용됩니다.",
          "업데이트와 모델: 앱은 하루 한 번 업데이트 피드를 읽고, 모델은 Hugging Face 또는 방침에 언급된 미러에서 한 번 내려받습니다.",
          "저장한 웹 페이지와 이미지는 해당 사이트에서 가져옵니다. 브라우저 확장 프로그램은 저장한 내용을 같은 Mac의 앱으로 보내며, 방침에 따르면 저장 내용이나 방문 기록을 개발사에 보내지 않습니다.",
          "설치 파일을 내려받으려면 개발사 웹사이트의 무료 계정이 필요하며, 사이트는 로그인과 다운로드를 기록하고 방침에 따라 페이지 수 집계에 Google Analytics를 사용하되 쿠키는 동의한 경우에만 설정합니다.",
          "에이전트: 문서는 내장 로컬 MCP 서버와 refto 명령을 설명하며 기본적으로 꺼져 있습니다. 쓰기 스위치를 끄면 에이전트는 읽기와 검색만 할 수 있고, 문서에 따르면 항목을 삭제할 수 있는 도구는 없으며 도구의 결과는 원본을 덮어쓰지 않습니다.",
          "문서는 또한 macOS 사용자 계정으로 실행되는 모든 로컬 프로그램이 로컬 API 토큰을 읽을 수 있다고 밝히며, 권한 스위치는 실수로 인한 편집에 대한 안전장치일 뿐 운영체제 수준의 샌드박스가 아니라고 설명합니다."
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
            "이럴 때 선택": "Mac에서 이미지·영상·PDF 라이브러리와 기기 내 검색이 필요할 때",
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
            "a": "개발사에 따르면 체험 기간에만 무료입니다. Mac마다 모든 기능을 15일 동안 무료로 쓸 수 있고, 그 뒤에는 가격 페이지에 2대용 $12.99 또는 3대용 $16.99로 표시된 1회 결제 라이선스가 필요하며 업데이트가 포함되고 구독은 없습니다. 구매 후 14일 이내 전액 환불이 제공됩니다. 가격 페이지는 이 가격을 2027년 12월 31일까지의 얼리버드 가격으로 표시하고 이후 정상 가격으로 돌아간다고 하므로 현재 금액은 해당 페이지에서 확인하십시오. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "Refto는 오프라인에서 동작합니까?",
            "a": "개발사에 따르면 모델을 내려받은 뒤에는 동작합니다. 검색은 Mac에서 실행되며 인터넷이 필요한 것은 수집하는 링크뿐입니다. 처음 실행할 때는 모델 다운로드를 위해 연결이 필요하고, 체험과 라이선스는 일주일에 한 번가량 개발사에서 확인됩니다. 이용약관에 따르면 라이선스 확인 뒤에는 연결 없이 최대 30일 동안 계속 동작합니다. Cloud AI를 켜면 연결이 필요합니다."
          },
          {
            "q": "Refto는 내 파일을 클라우드에 업로드합니까?",
            "a": "개발사에 따르면 기본적으로는 그렇지 않습니다. AI는 Mac에서 실행되며 파일, 색인, 모델 출력은 Mac에 남습니다. 0.1.0-beta.22(2026년 12월 28일)부터는 선택 기능인 Cloud AI(베타)로 선택한 항목을 분석할 수 있습니다. 방침에 따르면 로그인하고 안내에 동의한 뒤 켤 때까지 꺼져 있으며, 선불 크레딧을 사용하고 축소 사본(512픽셀 이미지, 영상 프레임, 텍스트 발췌)만 전송하며 원본 파일은 전송하지 않습니다. 켜기 전에 개인정보 처리방침을 읽어 보시기 바랍니다."
          },
          {
            "q": "이미지와 PDF 속 한국어도 읽을 수 있습니까?",
            "a": "변경 내역에 따르면 Apple Vision은 이미지와 스캔한 PDF 페이지 속 글자를 중국어, 영어, 일본어, 한국어로 읽습니다. 변경 내역에는 앱 화면으로 영어와 중국어가 언급되며 다른 표시 언어는 나와 있지 않습니다. 음성 인식 모델이 지원하는 언어는 개발사가 밝히지 않았습니다."
          },
          {
            "q": "AI 에이전트가 내 라이브러리를 사용할 수 있습니까?",
            "a": "문서에 따르면 가능합니다. 로컬 MCP 서버와 refto 명령으로 Claude Code, Codex, Cursor 등 MCP 클라이언트가 열려 있는 라이브러리를 검색할 수 있고, 쓰기나 도구 실행은 사용자가 해당 권한을 켠 경우에만 할 수 있습니다. 이 기능은 기본적으로 꺼져 있으며, 문서에 따르면 권한 스위치는 운영체제 수준의 샌드박스가 아닙니다."
          },
          {
            "q": "Windows나 Intel Mac에서도 실행됩니까?",
            "a": "개발사에 따르면 현재는 실행되지 않습니다. 다운로드 페이지는 Apple silicon(M1 이상)의 macOS 15 이상을 요구하며, 웹사이트는 Windows를 개발 중으로 표시하고 베타 대기 명단을 운영합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Refto는 macOS 15 이상의 Apple silicon Mac에서 이미지, 영상, 오디오, PDF를 모으고 내용을 설명해 찾고 싶으며, 비공개 소스 베타와 15일 체험 뒤 1회 결제 라이선스를 받아들일 수 있는 사용자에게 맞습니다.",
          "유의할 점: 이용약관이 있는 그대로 제공되는 베타 소프트웨어로 설명하고, 설치 파일에 무료 계정이 필요하며, Windows와 Intel Mac용 빌드가 없고, 개발사의 Mac용 페이지가 모델 이름을 밝히지 않으며, 체험·라이선스 확인이 매주 개발사와 통신하고, 개인정보와 로컬 처리에 관한 설명은 개발사 자체의 것이며, 선택 기능인 Cloud AI를 켜면 선택한 항목의 축소 사본이 클라우드 서비스로 전송되고, PromptQuorum이 앱을 직접 테스트하지 않았다는 점입니다."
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
          "[개인정보 처리방침](https://refto.one/privacy) — Mac에 남는 것, 앱이 온라인에 연결되는 경우, Cloud AI가 보내는 것.",
          "[이용약관](https://refto.one/terms) — 베타 상태, 라이선스, 판매자.",
          "[로컬 AI와 시각 검색 문서](https://refto.one/app/docs/local-ai-and-search) — 모델 팩, 검색 방식, Cloud AI.",
          "[에이전트 문서](https://refto.one/app/docs/for-agents) — MCP 서버, CLI, 권한 스위치.",
          "[설치와 업데이트 문서](https://refto.one/app/docs/install-and-updates) — 시스템 요구 사항.",
          "[ActNow](https://actnow.dev) — 로컬 우선 Mac 앱을 소개하는 개발사 사이트."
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
