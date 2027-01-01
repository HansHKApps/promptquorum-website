// Kokon Review: free open-source local AI photo editor (GabrieleLozupone/kokon)
// Slug: kokon-review
// Companion to: comfyui-review, draw-things-review, invokeai-review, krita-ai-diffusion-review
// Sources (all read 2026-12-25, no hands-on testing): kokon.app (home, FAQ, requirements), github.com/GabrieleLozupone/kokon (README raw, AGPL-3.0, Releases v0.14.0 published 2026-12-21).
// See docs/name-search-facts/kokon.md. The app is free; no prices are stated, so no currency localisation. No founder badge. No compare block: kokon is not listed in the photo-editing segment tools.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "originalSource": "https://kokon.app/",
    "nugget": {
      "angle": "brush an area, describe the change, edited by a model on your own GPU",
      "fact": "The README says you brush an area, type what you want and get the edit, running on your own GPU with one installer for Windows, Mac and Linux (Mac and Linux beta).",
      "sourceUrl": "https://github.com/GabrieleLozupone/kokon",
      "readDate": "2027-01-01"
    },
    "title": "Kokon Review: Free Local AI Photo Editor for Your GPU",
    "seoTitle": "Kokon Review: Free Local AI Photo Editor for Your GPU",
    "intro": "Kokon is a free, open-source app by developer Gabriele Lozupone that edits photos from a short description on your own computer ([official site](https://kokon.app/)). Per the maker, one installer sets up the image model and your photos stay on your machine. The default model allows non-commercial use of images only ([README](https://github.com/GabrieleLozupone/kokon)).",
    "metaDescription": "Kokon edits photos from a brushed area and a sentence, on your own GPU. Free, one installer. Requirements, setup, image licence and alternatives.",
    "twitterDescription": "Kokon review: brush an area, describe the change and the model on your own GPU edits the photo. Free and open source.",
    "audience": "People with a recent GPU or Apple Silicon Mac who want local AI photo editing and need to know the requirements, the image licence and what leaves the computer.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Kokon review",
    "targetKeywords": [
      "kokon",
      "kokon review",
      "kokon ai photo editor",
      "local ai photo editor",
      "offline nano banana alternative",
      "qwen-image local",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Kokon lets you brush an area of a photo, type the change you want and get the edit from a model on your own computer, free and with one installer.** Windows is the main target; Mac and Linux builds are beta, and images from the default Qwen-Image model are for non-commercial use only.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Kokon edit photos locally?",
        "answer": "Yes, per the maker: editing, the gallery, the MCP server and the API only talk to 127.0.0.1, and the app goes online for the first-run model download and an optional daily update check. No account is needed.",
        "bullets": [
          "Needs a GPU in the 12 GB class (6 to 8 GB in beta) or an Apple Silicon Mac with 16 GB or more.",
          "The app code is AGPL-3.0; images from the default model are for non-commercial use.",
          "About 12 GB of models download on first run."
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
        "label": "Before You Install Kokon",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Kokon?",
        "anchor": "what-is-kokon"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Kokon",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Kokon is a free, open-source desktop app that edits photos from a typed description with a local image model, without an account or an upload."
          },
          {
            "type": "plain-terms",
            "text": "You open a photo, brush the area you want changed, type what should be there, and the model on your graphics card makes the edit."
          }
        ],
        "items": [
          "Maintenance: version 0.14.0 was [released](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) on 21 December 2026, so no stale-project warning applies.",
          "Engine: stable-diffusion.cpp with Qwen-Image 2.1 Turbo; Qwen3-VL writes the detailed prompt, per the site.",
          "Licence: code under AGPL-3.0; the default image model is under the Qwen Research License, non-commercial.",
          "Maker: one developer, Gabriele Lozupone; no company name or country is stated."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Kokon. This review rests on the Kokon site, its repository and its release notes."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Kokon",
        "content": [
          "**Check the image licence and your graphics card before you install; both limit what you get.**"
        ],
        "items": [
          "Licence: per the [README FAQ](https://github.com/GabrieleLozupone/kokon), the default model allows research and evaluation only, so images made with it are not for commercial use; commercial use needs a licence from the Qwen team.",
          "Limit: Windows is the main target; Mac (Apple Silicon, macOS 15 or later) and Linux builds are marked beta, and the Mac build is not notarized by Apple, so macOS blocks it on first launch.",
          "Be careful: expect about 12 GB of model downloads on first run plus about 15 GB of free disk, and a GPU in the 12 GB class; 6 to 8 GB cards are beta.",
          "Alternatives: [ComfyUI](/power-local-llm/comfyui-review), [Draw Things](/power-local-llm/draw-things-review) or [InvokeAI](/power-local-llm/invokeai-review), compared below."
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "What Is Kokon?",
        "content": [
          "**Kokon is a desktop app that edits and creates images from a description: you brush an area of a photo, type what you want, and a local model redraws it.** Per the [home page](https://kokon.app/), it covers removing objects, changing colours and clothing, expanding an image and upscaling, and a layers feature splits an image into editable layers for export to PSD.",
          "The site describes it as a simple, local alternative to cloud editors and to node-based tools such as ComfyUI. The maker says it was built with the help of Claude Code and is independent of the model makers. The app runs in seven interface languages, and prompts can be written in any language. It also has an MCP server and a local HTTP API, so AI agents on the same computer can call it."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Kokon is a free download from its site and GitHub; there is no phone app, but you can open it from a phone browser on your network.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "[Download Kokon](https://kokon.app/), installer, Windows 10 or 11, no admin rights"
          },
          {
            "Option": "Mac",
            "How to get it": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, beta, not notarized"
          },
          {
            "Option": "Linux",
            "How to get it": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb and .rpm, x86-64, beta"
          },
          {
            "Option": "Docker",
            "How to get it": "[Docker image for NVIDIA](https://github.com/GabrieleLozupone/kokon), server mode"
          },
          {
            "Option": "Website",
            "How to get it": "[kokon.app](https://kokon.app/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0"
          },
          {
            "Option": "Phone",
            "How to get it": "No store app; open it in a phone browser on the same network"
          }
        ],
        "note": "The latest release is [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), published on 21 December 2026. The README lists one known issue in it: flash attention on AMD RX 6000 cards."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Kokon",
        "content": [
          "**The order follows the README.**"
        ],
        "numberedItems": [
          "Download the installer for your system from the latest release.",
          "Windows: run the setup file; no administrator rights are needed. Mac: drag Kokon to Applications, then allow it under System Settings, Privacy & Security. Linux: install the .deb or .rpm with your package manager.",
          "On first launch, check the model preset Kokon recommends for your graphics card and let it download.",
          "Drop or paste a photo.",
          "Brush the area, describe the change and press Enter."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Kokon needs a graphics card with a lot of memory or a recent Apple Silicon Mac, plus space for the models.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What the sources say": "Windows 10 or 11 with an NVIDIA GPU, 12 GB class; 6 to 8 GB is beta"
          },
          {
            "Item": "AMD and Intel",
            "What the sources say": "AMD and Intel 12 GB or more, through Vulkan, beta"
          },
          {
            "Item": "Mac",
            "What the sources say": "Apple Silicon, macOS 15 or later, 16 GB unified memory or more, beta; no Intel Macs"
          },
          {
            "Item": "Memory",
            "What the sources say": "16 GB of system RAM or more"
          },
          {
            "Item": "Disk space",
            "What the sources say": "About 15 GB; about 12 GB of models download on first run"
          },
          {
            "Item": "Internet",
            "What the sources say": "For setup downloads and an optional daily update check; not for editing"
          }
        ],
        "note": "The README gives about one minute per new 1-megapixel image on an M2 Pro with its own Mac engine; the site and README differ slightly on the beta GPU floor, so check the current page."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Preset",
          "Download"
        ],
        "rows": [
          {
            "Preset": "8 GB (beta)",
            "Download": "About 12 GB"
          },
          {
            "Preset": "12 GB to 24 GB",
            "Download": "About 12 GB"
          },
          {
            "Preset": "32 GB or more",
            "Download": "About 16 GB"
          }
        ],
        "note": "Source: README. The image model is Qwen-Image 2.1 Turbo with Qwen3-VL for prompts; Qwen-Image 2.1 files you already have, for example from ComfyUI, can be reused."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Each item below comes from the site or the README.**"
        ],
        "items": [
          "**Edit by description.** Brush an area, type the change, and get the edit; Select picks an object with one click.",
          "**Prompt+.** Qwen3-VL turns a few words, in any language, into a detailed prompt and looks at your photo for edits.",
          "**Layers.** A layers lab splits an image into layers and exports them to PSD.",
          "**Object removal and expansion.** Remove objects, expand an image and upscale it with the bundled upscalers.",
          "**For agents and phones.** An MCP server and a local HTTP API on 127.0.0.1, and a server mode that a phone can open in a browser on the same network.",
          "**AI marking and private mode.** Every image carries IPTC metadata and an invisible watermark saying it was made with AI; private mode saves no gallery, files or history."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Remove something.** Brush over it and choose Remove; no prompt is needed.",
          "**Change one area.** Brush it, choose Change or Replace and type what should be there.",
          "**Expand a photo.** Drag its edges outward.",
          "**Use your phone.** Turn on Settings, Other devices, set a password and scan the QR code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the [README privacy section](https://github.com/GabrieleLozupone/kokon#privacy), Kokon makes only two kinds of network request.** The first is setup: the engine from github.com and the models from huggingface.co. The second is an update check at most once a day, which fetches a small file with the newest version number and sends nothing about you or your images; it can be turned off.",
          "Creating, editing, the gallery, the MCP server and the API only use 127.0.0.1, according to the site. The README says there is no account and no telemetry. Using Kokon from a phone means switching on server mode, which makes the app reachable on your local network."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. The site has no privacy policy page or imprint, and names no company address or country."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**macOS blocks the first launch.** The Mac build is not notarized; choose Open Anyway under Privacy & Security.",
          "**Opening the server to the internet.** The README says never to open Kokon’s port on your router; use a VPN such as Tailscale.",
          "**Missing NVIDIA driver on Linux.** NVIDIA cards need the proprietary driver.",
          "**Expecting the same speed everywhere.** The README gives about 4 minutes for a 1-megapixel image on a 16 GB M2 Pro."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People with a 12 GB NVIDIA card or an Apple Silicon Mac with 16 GB or more** who want private photo edits without subscriptions or daily limits.",
          "**Hobbyists and researchers** who can work within a non-commercial image licence.",
          "**Users who run AI agents locally** and want an image editor that an agent can call over MCP or HTTP."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "What it is",
          "Choose it when"
        ],
        "rows": [
          {
            "Tool": "[ComfyUI](/power-local-llm/comfyui-review)",
            "What it is": "Node-based image workflow tool, many models",
            "Choose it when": "you want full control and build workflows yourself"
          },
          {
            "Tool": "[Draw Things](/power-local-llm/draw-things-review)",
            "What it is": "Image generation app for Mac, iPhone and iPad",
            "Choose it when": "you work on Apple devices, including a phone"
          },
          {
            "Tool": "[InvokeAI](/power-local-llm/invokeai-review)",
            "What it is": "Open-source image creation studio with a canvas",
            "Choose it when": "you want a canvas-style studio and several models"
          }
        ],
        "note": "Check current price, licence and platforms on each project's own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Kokon free?",
            "a": "The app is free and open source under AGPL-3.0, with no usage limits beyond your hardware. The default image model is separately licensed for non-commercial use only; the maker accepts support via Ko-fi."
          },
          {
            "q": "Can I use Kokon images commercially?",
            "a": "Not with the default model, per the README: Qwen-Image 2.1 is under the Qwen Research License, which allows research and evaluation only. For commercial use, ask the Qwen team for a licence."
          },
          {
            "q": "Does it run on a Mac?",
            "a": "Yes, in beta, on Apple Silicon with macOS 15 or later and 16 GB of memory or more; Intel Macs are not supported. The Mac build is not notarized by Apple, so macOS asks you to allow it under Privacy & Security."
          },
          {
            "q": "Does it work offline?",
            "a": "After setup, yes, per the site: the engine and about 12 GB of models download once from GitHub and Hugging Face, and editing then runs on your computer. The daily update check can be switched off."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kokon is a good pick for private photo editing with a local model if you have a suitable GPU: brush, describe, and the edit happens on your machine. The default model allows non-commercial use only, Mac and Linux are beta, and setup downloads about 12 GB, so anyone who needs commercial images should look elsewhere."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Kokon site](https://kokon.app/), product description, requirements, privacy and FAQ, read 25 December 2026.",
          "[Kokon repository](https://github.com/GabrieleLozupone/kokon), README (requirements, privacy, FAQ, responsible use, licence).",
          "[Release 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 December 2026.",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), linked from the README FAQ."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ComfyUI Review](/power-local-llm/comfyui-review), a node-based image tool.",
          "[Draw Things Review](/power-local-llm/draw-things-review), image generation on Apple devices.",
          "[InvokeAI Review](/power-local-llm/invokeai-review), an open-source image studio.",
          "[Local AI Software Directory](/directory), more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Kokon Review: Free Local AI Photo Editor for Your GPU",
      "description": "Kokon edits photos from a brushed area and a sentence, on your own GPU. Free, one installer. Requirements, setup, image licence and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/kokon-review",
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
        "audienceType": "People who want to edit photos with local AI on their own GPU"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Kokon"
        },
        {
          "@type": "Thing",
          "name": "Local AI photo editor"
        },
        {
          "@type": "Thing",
          "name": "Qwen-Image"
        },
        {
          "@type": "Thing",
          "name": "stable-diffusion.cpp"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kokon-review"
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
          "name": "Kokon Review",
          "item": "https://www.promptquorum.com/power-local-llm/kokon-review"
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
    "theme": "Image & Video Generation",
    "title": "Kokon Review: lokaler KI-Fotoeditor für die eigene GPU",
    "seoTitle": "Kokon Review: lokaler KI-Fotoeditor für die eigene GPU",
    "intro": "Kokon ist eine kostenlose, quelloffene App des Entwicklers Gabriele Lozupone, die Fotos nach einer kurzen Beschreibung auf Ihrem eigenen Rechner bearbeitet ([offizielle Website](https://kokon.app/)). Laut Anbieter richtet ein Installer das Bildmodell ein, und die Fotos bleiben auf Ihrem Rechner. Das Standardmodell erlaubt die Bilder nur für nicht-kommerzielle Zwecke ([README](https://github.com/GabrieleLozupone/kokon)).",
    "metaDescription": "Kokon bearbeitet Fotos nach markierter Fläche und einem Satz auf Ihrer Grafikkarte. Kostenlos, ein Installer. Anforderungen, Einrichtung, Bildlizenz.",
    "twitterDescription": "Kokon Review: Fläche ausmalen, Änderung beschreiben, und das Modell auf der eigenen Grafikkarte bearbeitet das Foto. Kostenlos und quelloffen.",
    "audience": "Menschen mit aktueller Grafikkarte oder Apple-Silicon-Mac, die Fotos lokal mit KI bearbeiten möchten und Voraussetzungen, Bildlizenz und Datenfluss kennen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Kokon Rezension",
    "targetKeywords": [
      "kokon",
      "kokon rezension",
      "kokon ki fotoeditor",
      "lokaler ki fotoeditor",
      "offline nano banana alternative",
      "qwen-image lokal",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Bei Kokon malen Sie eine Fläche im Foto aus, schreiben die gewünschte Änderung hin und ein Modell auf Ihrem eigenen Rechner führt sie aus, kostenlos und mit einem Installer.** Windows ist die Hauptplattform; Mac- und Linux-Builds sind Beta, und Bilder des Standardmodells Qwen-Image dürfen nur nicht-kommerziell genutzt werden.",
    "quickAnswerTop": {
      "de": {
        "question": "Bearbeitet Kokon Fotos lokal?",
        "answer": "Ja, laut Hersteller: Bearbeitung, Galerie, MCP-Server und API sprechen nur mit 127.0.0.1; online geht die App für den Modell-Download beim ersten Start und eine optionale tägliche Update-Prüfung. Ein Konto ist nicht nötig.",
        "bullets": [
          "Braucht eine Grafikkarte der 12-GB-Klasse (6 bis 8 GB als Beta) oder einen Apple-Silicon-Mac mit mindestens 16 GB.",
          "Der App-Code steht unter AGPL-3.0; Bilder des Standardmodells sind nur nicht-kommerziell nutzbar.",
          "Beim ersten Start werden etwa 12 GB Modelle geladen."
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
        "label": "Bevor Sie Kokon installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Kokon?",
        "anchor": "what-is-kokon"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Kokon einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "Kokon ist eine kostenlose, quelloffene Desktop-App, die Fotos nach einer getippten Beschreibung mit einem lokalen Bildmodell bearbeitet, ohne Konto und ohne Upload."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen ein Foto, malen den zu ändernden Bereich aus, tippen, was dort sein soll, und das Modell auf Ihrer Grafikkarte erzeugt die Änderung."
          }
        ],
        "items": [
          "Pflege: Version 0.14.0 wurde am 21. Dezember 2026 [veröffentlicht](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0); eine Warnung vor einem veralteten Projekt entfällt.",
          "Engine: laut Website stable-diffusion.cpp mit Qwen-Image 2.1 Turbo; Qwen3-VL schreibt den ausführlichen Prompt.",
          "Lizenz: Code unter AGPL-3.0; das Standard-Bildmodell steht unter der Qwen Research License, nicht-kommerziell.",
          "Hersteller: ein Entwickler, Gabriele Lozupone; Firmenname und Land werden nicht genannt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Kokon nicht selbst getestet. Diese Rezension stützt sich auf die Kokon-Website, das Repository und die Release Notes."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Kokon installieren",
        "content": [
          "**Prüfen Sie vor der Installation die Bildlizenz und Ihre Grafikkarte; beides begrenzt, was Sie bekommen.**"
        ],
        "items": [
          "Lizenz: Laut [README-FAQ](https://github.com/GabrieleLozupone/kokon) erlaubt das Standardmodell nur Forschung und Evaluation; damit erzeugte Bilder sind nicht für kommerzielle Nutzung, dafür braucht es eine Lizenz vom Qwen-Team.",
          "Einschränkung: Hauptziel ist Windows; Mac (Apple Silicon, ab macOS 15) und Linux sind als Beta markiert, und die Mac-Version ist nicht von Apple notarisiert, sodass macOS sie beim ersten Start blockiert.",
          "Vorsicht: Rechnen Sie mit etwa 12 GB Modell-Downloads beim ersten Start, rund 15 GB freiem Speicher und einer Grafikkarte der 12-GB-Klasse; Karten mit 6 bis 8 GB sind Beta.",
          "Alternativen: [ComfyUI](/de/power-local-llm/comfyui-review), [Draw Things](/de/power-local-llm/draw-things-review) oder [InvokeAI](/de/power-local-llm/invokeai-review), unten verglichen."
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "Was ist Kokon?",
        "content": [
          "**Kokon ist eine Desktop-App, die Bilder nach einer Beschreibung bearbeitet und erzeugt: Sie malen einen Bereich eines Fotos aus, tippen den Wunsch, und ein lokales Modell zeichnet ihn neu.** Laut [Startseite](https://kokon.app/) deckt sie das Entfernen von Objekten, geänderte Farben und Kleidung, das Erweitern eines Bildes und das Hochskalieren ab; eine Ebenen-Funktion zerlegt ein Bild in bearbeitbare Ebenen für den PSD-Export.",
          "Die Website beschreibt sie als einfache, lokale Alternative zu Cloud-Editoren und zu knotenbasierten Werkzeugen wie ComfyUI. Der Hersteller sagt, er habe sie mit Hilfe von Claude Code gebaut und sie sei unabhängig von den Modellherstellern. Die Oberfläche gibt es in sieben Sprachen, Prompts können in jeder Sprache stehen. Ein MCP-Server und eine lokale HTTP-API erlauben, dass KI-Agenten auf demselben Rechner die App aufrufen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Kokon ist ein kostenloser Download von der Website und von GitHub; eine Handy-App gibt es nicht, Sie können sie aber im Browser eines Handys im selben Netz öffnen.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So bekommen Sie es": "[Kokon herunterladen](https://kokon.app/), Installer, Windows 10 oder 11, ohne Adminrechte"
          },
          {
            "Option": "Mac",
            "So bekommen Sie es": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, Beta, nicht notarisiert"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb und .rpm, x86-64, Beta"
          },
          {
            "Option": "Docker",
            "So bekommen Sie es": "[Docker-Image für NVIDIA](https://github.com/GabrieleLozupone/kokon), Servermodus"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[kokon.app](https://kokon.app/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0"
          },
          {
            "Option": "Handy",
            "So bekommen Sie es": "Keine Store-App; im Browser eines Handys im selben Netzwerk öffnen"
          }
        ],
        "note": "Die neueste Version ist [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), veröffentlicht am 21. Dezember 2026. Die README nennt dazu ein bekanntes Problem: Flash Attention auf AMD-RX-6000-Karten."
      },
      "setup": {
        "id": "setup",
        "title": "Kokon einrichten",
        "content": [
          "**Die Reihenfolge folgt der README.**"
        ],
        "numberedItems": [
          "Den Installer für Ihr System aus dem neuesten Release laden.",
          "Windows: Setup-Datei ausführen, Administratorrechte sind nicht nötig. Mac: Kokon in die Programme ziehen und unter Systemeinstellungen, Datenschutz & Sicherheit erlauben. Linux: .deb oder .rpm mit dem Paketmanager installieren.",
          "Beim ersten Start die von Kokon empfohlene Modellvorgabe für Ihre Grafikkarte prüfen und herunterladen lassen.",
          "Ein Foto hineinziehen oder einfügen.",
          "Fläche ausmalen, Änderung beschreiben und Eingabetaste drücken."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Kokon braucht eine Grafikkarte mit viel Speicher oder einen aktuellen Apple-Silicon-Mac sowie Platz für die Modelle.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Laut Quellen": "Windows 10 oder 11 mit NVIDIA-Grafikkarte, 12-GB-Klasse; 6 bis 8 GB sind Beta"
          },
          {
            "Punkt": "AMD und Intel",
            "Laut Quellen": "AMD und Intel ab 12 GB über Vulkan, Beta"
          },
          {
            "Punkt": "Mac",
            "Laut Quellen": "Apple Silicon, ab macOS 15, mindestens 16 GB Unified Memory, Beta; keine Intel-Macs"
          },
          {
            "Punkt": "Speicher",
            "Laut Quellen": "Mindestens 16 GB Arbeitsspeicher"
          },
          {
            "Punkt": "Festplatte",
            "Laut Quellen": "Etwa 15 GB; rund 12 GB Modelle werden beim ersten Start geladen"
          },
          {
            "Punkt": "Internet",
            "Laut Quellen": "Für Setup-Downloads und eine optionale tägliche Update-Prüfung; nicht für die Bearbeitung"
          }
        ],
        "note": "Die README nennt rund eine Minute pro neuem 1-Megapixel-Bild auf einem M2 Pro mit der eigenen Mac-Engine; Website und README weichen bei der Beta-Untergrenze der Grafikkarte leicht ab, prüfen Sie daher die aktuelle Seite."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Vorgabe",
          "Download"
        ],
        "rows": [
          {
            "Vorgabe": "8 GB (Beta)",
            "Download": "Rund 12 GB"
          },
          {
            "Vorgabe": "12 GB bis 24 GB",
            "Download": "Rund 12 GB"
          },
          {
            "Vorgabe": "32 GB oder mehr",
            "Download": "Rund 16 GB"
          }
        ],
        "note": "Quelle: README. Das Bildmodell ist Qwen-Image 2.1 Turbo, Qwen3-VL hilft bei Prompts; vorhandene Qwen-Image-2.1-Dateien, etwa aus ComfyUI, lassen sich weiterverwenden."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt stammt von der Website oder aus der README.**"
        ],
        "items": [
          "**Bearbeiten per Beschreibung.** Bereich ausmalen, Änderung tippen, Ergebnis erhalten; mit Auswahl markieren Sie ein Objekt per Klick.",
          "**Prompt+.** Qwen3-VL macht aus wenigen Wörtern in beliebiger Sprache einen ausführlichen Prompt und schaut sich dafür Ihr Foto an.",
          "**Ebenen.** Ein Ebenen-Labor zerlegt ein Bild in Ebenen und exportiert sie als PSD.",
          "**Objekte entfernen und erweitern.** Objekte entfernen, ein Bild erweitern und mit den mitgelieferten Upscalern vergrößern.",
          "**Für Agenten und Handys.** Ein MCP-Server und eine lokale HTTP-API auf 127.0.0.1 sowie ein Servermodus, den ein Handy im Browser im selben Netz öffnen kann.",
          "**KI-Kennzeichnung und Privatmodus.** Jedes Bild trägt IPTC-Metadaten und ein unsichtbares Wasserzeichen, dass es mit KI erstellt wurde; der Privatmodus speichert weder Galerie noch Dateien oder Verlauf."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Etwas entfernen.** Darübermalen und „Remove“ wählen; ein Prompt ist nicht nötig.",
          "**Einen Bereich ändern.** Ausmalen, „Change“ oder „Replace“ wählen und den gewünschten Inhalt eintippen.",
          "**Foto erweitern.** Die Ränder nach außen ziehen.",
          "**Mit dem Handy nutzen.** Unter Settings, Other devices aktivieren, Passwort setzen und den QR-Code scannen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [README-Abschnitt Datenschutz](https://github.com/GabrieleLozupone/kokon#privacy) macht Kokon nur zwei Arten von Netzwerkanfragen.** Die erste ist das Setup: die Engine von github.com und die Modelle von huggingface.co. Die zweite ist eine Update-Prüfung höchstens einmal täglich, die eine kleine Datei mit der neuesten Versionsnummer holt und nichts über Sie oder Ihre Bilder sendet; sie lässt sich abschalten.",
          "Erstellen, Bearbeiten, Galerie, MCP-Server und API nutzen laut Website nur 127.0.0.1. Die README sagt, es gebe kein Konto und keine Telemetrie. Wer Kokon vom Handy nutzen will, schaltet den Servermodus ein, wodurch die App in Ihrem lokalen Netz erreichbar wird."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters, keine Prüfergebnisse. Die Website hat weder Datenschutzseite noch Impressum und nennt keine Firmenanschrift und kein Land."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**macOS blockiert den ersten Start.** Der Mac-Build ist nicht notarisiert; unter Datenschutz & Sicherheit „Dennoch öffnen“ wählen.",
          "**Den Server ins Internet öffnen.** Laut README nie den Kokon-Port am Router freigeben; stattdessen ein VPN wie Tailscale nutzen.",
          "**Fehlender NVIDIA-Treiber unter Linux.** NVIDIA-Karten brauchen den proprietären Treiber.",
          "**Überall gleiches Tempo erwarten.** Die README nennt für ein 1-Megapixel-Bild auf einem M2 Pro mit 16 GB rund 4 Minuten."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Menschen mit einer 12-GB-NVIDIA-Karte oder einem Apple-Silicon-Mac ab 16 GB**, die private Fotobearbeitung ohne Abo und Tageslimits möchten.",
          "**Hobbyanwender und Forschende**, die mit einer nicht-kommerziellen Bildlizenz leben können.",
          "**Nutzer, die KI-Agenten lokal betreiben** und einen Bildeditor wünschen, den ein Agent per MCP oder HTTP aufrufen kann."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Was es ist",
          "Wählen Sie es, wenn"
        ],
        "rows": [
          {
            "Werkzeug": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Was es ist": "Knotenbasiertes Bild-Werkzeug, viele Modelle",
            "Wählen Sie es, wenn": "Sie volle Kontrolle möchten und Workflows selbst bauen"
          },
          {
            "Werkzeug": "[Draw Things](/de/power-local-llm/draw-things-review)",
            "Was es ist": "Bildgenerierungs-App für Mac, iPhone und iPad",
            "Wählen Sie es, wenn": "Sie auf Apple-Geräten arbeiten, auch auf dem Handy"
          },
          {
            "Werkzeug": "[InvokeAI](/de/power-local-llm/invokeai-review)",
            "Was es ist": "Quelloffenes Bildstudio mit Leinwand",
            "Wählen Sie es, wenn": "Sie ein Studio mit Leinwand und mehreren Modellen wollen"
          }
        ],
        "note": "Aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Projektseite prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Kokon kostenlos?",
            "a": "Die App ist kostenlos und quelloffen unter AGPL-3.0, ohne Nutzungslimits außer Ihrer Hardware. Das Standard-Bildmodell hat eine eigene Lizenz, nur nicht-kommerziell; der Hersteller nimmt Unterstützung über Ko-fi an."
          },
          {
            "q": "Darf ich Kokon-Bilder kommerziell nutzen?",
            "a": "Mit dem Standardmodell nicht, laut README: Qwen-Image 2.1 steht unter der Qwen Research License, die nur Forschung und Evaluierung erlaubt. Für kommerzielle Nutzung fragen Sie das Qwen-Team nach einer Lizenz."
          },
          {
            "q": "Läuft es auf einem Mac?",
            "a": "Ja, als Beta auf Apple Silicon ab macOS 15 mit mindestens 16 GB Speicher; Intel-Macs werden nicht unterstützt. Die Mac-Version ist nicht von Apple notarisiert, daher erlauben Sie sie unter Datenschutz & Sicherheit."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Nach dem Setup ja, laut Website: Engine und rund 12 GB Modelle werden einmal von GitHub und Hugging Face geladen, danach läuft die Bearbeitung auf Ihrem Rechner. Die tägliche Update-Prüfung lässt sich abschalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Kokon ist eine gute Wahl für private Fotobearbeitung mit lokalem Modell, wenn die Grafikkarte passt: ausmalen, beschreiben, und die Bearbeitung läuft auf Ihrem Rechner. Das Standardmodell erlaubt nur nicht-kommerzielle Nutzung, Mac und Linux sind Beta, und die Einrichtung lädt rund 12 GB herunter; für kommerzielle Bilder ist ein anderes Werkzeug nötig."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Kokon-Website](https://kokon.app/), Produktbeschreibung, Voraussetzungen, Datenschutz und FAQ, gelesen am 25. Dezember 2026.",
          "[Kokon-Repository](https://github.com/GabrieleLozupone/kokon), README (Voraussetzungen, Datenschutz, FAQ, verantwortungsvolle Nutzung, Lizenz).",
          "[Release 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21. Dezember 2026.",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), in der README-FAQ verlinkt."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[ComfyUI Rezension](/de/power-local-llm/comfyui-review), ein knotenbasiertes Bild-Werkzeug.",
          "[Draw Things Rezension](/de/power-local-llm/draw-things-review), Bildgenerierung auf Apple-Geräten.",
          "[InvokeAI Rezension](/de/power-local-llm/invokeai-review), ein quelloffenes Bildstudio.",
          "[Verzeichnis lokaler KI-Software](/de/directory), weitere lokale KI-Werkzeuge."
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
    "theme": "Image & Video Generation",
    "title": "Kokon Review: editor de fotos con IA local en tu GPU",
    "seoTitle": "Kokon Review: editor de fotos con IA local en tu GPU",
    "intro": "Kokon es una app gratuita y de código abierto del desarrollador Gabriele Lozupone que edita fotos a partir de una breve descripción en tu propio ordenador ([sitio oficial](https://kokon.app/)). Según el autor, un instalador prepara el modelo de imagen y tus fotos no salen de tu equipo. El modelo por defecto solo permite el uso no comercial de las imágenes ([README](https://github.com/GabrieleLozupone/kokon)).",
    "metaDescription": "Kokon edita fotos a partir de una zona pintada y una frase, en tu propia GPU. Gratis y con un instalador. Requisitos, instalación y licencia de imagen.",
    "twitterDescription": "Kokon Review: pinta una zona, describe el cambio y el modelo en tu propia GPU edita la foto. Gratis y de código abierto.",
    "audience": "Personas con una GPU reciente o un Mac con Apple Silicon que quieren editar fotos con IA local y necesitan conocer los requisitos, la licencia de las imágenes y lo que sale del equipo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Kokon",
    "targetKeywords": [
      "kokon",
      "reseña kokon",
      "kokon editor de fotos ia",
      "editor de fotos ia local",
      "alternativa offline a nano banana",
      "qwen-image local",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Con Kokon pintas una zona de una foto, escribes el cambio que quieres y un modelo en tu propio ordenador hace la edición, gratis y con un solo instalador.** Windows es la plataforma principal; las versiones para Mac y Linux están en beta, y las imágenes del modelo Qwen-Image por defecto son solo para uso no comercial.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Kokon edita las fotos en local?",
        "answer": "Sí, según el creador: la edición, la galería, el servidor MCP y la API solo hablan con 127.0.0.1, y la app se conecta a internet para descargar los modelos al primer arranque y para una comprobación diaria opcional de actualizaciones. No hace falta cuenta.",
        "bullets": [
          "Necesita una GPU de la clase de 12 GB (6 a 8 GB en beta) o un Mac con Apple Silicon y 16 GB o más.",
          "El código de la app es AGPL-3.0; las imágenes del modelo por defecto son solo no comerciales.",
          "Al primer arranque se descargan unos 12 GB de modelos."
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
        "label": "Antes de instalar Kokon",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Kokon?",
        "anchor": "what-is-kokon"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Kokon",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locales compatibles",
        "anchor": "local-models"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Kokon es una app de escritorio gratuita y de código abierto que edita fotos a partir de una descripción escrita con un modelo de imágenes local, sin cuenta ni subida."
          },
          {
            "type": "plain-terms",
            "text": "Abres una foto, pintas la zona que quieres cambiar, escribes qué debe haber y el modelo de tu tarjeta gráfica hace la edición."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.14.0 se [publicó](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) el 21 de diciembre de 2026, así que no aplica el aviso de proyecto abandonado.",
          "Motor: stable-diffusion.cpp con Qwen-Image 2.1 Turbo, según el sitio; Qwen3-VL redacta el prompt detallado.",
          "Licencia: código bajo AGPL-3.0; el modelo de imágenes por defecto usa la Qwen Research License, no comercial.",
          "Creador: un desarrollador, Gabriele Lozupone; no se indica empresa ni país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Kokon en la práctica. Este análisis se basa en el sitio de Kokon, su repositorio y sus notas de versión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Kokon",
        "content": [
          "**Revisa la licencia de las imágenes y tu tarjeta gráfica antes de instalar; ambas limitan lo que obtienes.**"
        ],
        "items": [
          "Licencia: según el [FAQ del README](https://github.com/GabrieleLozupone/kokon), el modelo por defecto solo permite investigación y evaluación, así que sus imágenes no son para uso comercial; para eso hace falta una licencia del equipo de Qwen.",
          "Límite: el objetivo principal es Windows; Mac (Apple Silicon, macOS 15 o posterior) y Linux figuran como beta, y la versión de Mac no está notarizada por Apple, así que macOS la bloquea al abrirla por primera vez.",
          "Ten cuidado: cuenta con unos 12 GB de descargas de modelos al primer arranque, unos 15 GB libres en disco y una GPU de la clase de 12 GB; las de 6 a 8 GB están en beta.",
          "Alternativas: [ComfyUI](/es/power-local-llm/comfyui-review), [Draw Things](/es/power-local-llm/draw-things-review) o [InvokeAI](/es/power-local-llm/invokeai-review), comparadas abajo."
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "¿Qué es Kokon?",
        "content": [
          "**Kokon es una app de escritorio que edita y crea imágenes a partir de una descripción: pintas una zona de una foto, escribes lo que quieres y un modelo local la redibuja.** Según la [página de inicio](https://kokon.app/es/), cubre quitar objetos, cambiar colores y ropa, ampliar una imagen y escalarla, y una función de capas separa una imagen en capas editables para exportarlas a PSD.",
          "El sitio la presenta como una alternativa sencilla y local a los editores en la nube y a las herramientas por nodos como ComfyUI. El creador dice que la construyó con ayuda de Claude Code y que es independiente de los fabricantes de modelos. La interfaz está en siete idiomas y los prompts pueden escribirse en cualquier idioma. Un servidor MCP y una API HTTP local permiten que agentes de IA del mismo equipo la usen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Kokon se descarga gratis desde su sitio y GitHub; no hay app para móvil, pero puedes abrirla desde el navegador de un móvil en tu red.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Descargar Kokon](https://kokon.app/es/), instalador, Windows 10 u 11, sin permisos de administrador"
          },
          {
            "Opción": "Mac",
            "Cómo obtenerlo": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, beta, sin notarizar"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb y .rpm, x86-64, beta"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "[Imagen Docker para NVIDIA](https://github.com/GabrieleLozupone/kokon), modo servidor"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[kokon.app](https://kokon.app/es/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0"
          },
          {
            "Opción": "Móvil",
            "Cómo obtenerlo": "Sin app de tienda; se abre en el navegador de un móvil de la misma red"
          }
        ],
        "note": "La última versión es la [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), publicada el 21 de diciembre de 2026. El README indica un problema conocido en ella: flash attention en tarjetas AMD RX 6000."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Kokon",
        "content": [
          "**El orden sigue el README.**"
        ],
        "numberedItems": [
          "Descarga el instalador de tu sistema desde la última versión.",
          "Windows: ejecuta el archivo; no hacen falta permisos de administrador. Mac: arrastra Kokon a Aplicaciones y autorízalo en Ajustes del Sistema, Privacidad y seguridad. Linux: instala el .deb o .rpm con tu gestor de paquetes.",
          "En el primer arranque, revisa el perfil de modelo recomendado para tu GPU y deja que se descargue.",
          "Arrastra o pega una foto.",
          "Pinta la zona, describe el cambio y pulsa Intro."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Kokon necesita una tarjeta gráfica con mucha memoria o un Mac con Apple Silicon reciente, además de espacio para los modelos.**"
        ],
        "columns": [
          "Elemento",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Según las fuentes": "Windows 10 u 11 con GPU NVIDIA, clase de 12 GB; de 6 a 8 GB es beta"
          },
          {
            "Elemento": "AMD e Intel",
            "Según las fuentes": "AMD e Intel de 12 GB o más, con Vulkan, beta"
          },
          {
            "Elemento": "Mac",
            "Según las fuentes": "Apple Silicon, macOS 15 o posterior, 16 GB de memoria unificada o más, beta; sin Mac Intel"
          },
          {
            "Elemento": "Memoria",
            "Según las fuentes": "16 GB de RAM del sistema o más"
          },
          {
            "Elemento": "Disco",
            "Según las fuentes": "Unos 15 GB; se descargan unos 12 GB de modelos al primer arranque"
          },
          {
            "Elemento": "Internet",
            "Según las fuentes": "Para las descargas de configuración y una comprobación diaria opcional; no para editar"
          }
        ],
        "note": "El README indica cerca de un minuto por imagen nueva de 1 megapíxel en un M2 Pro con su propio motor para Mac; el sitio y el README difieren un poco en el mínimo de GPU en beta, así que revisa la página actual."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "columns": [
          "Perfil",
          "Descarga"
        ],
        "rows": [
          {
            "Perfil": "8 GB (beta)",
            "Descarga": "Unos 12 GB"
          },
          {
            "Perfil": "12 GB a 24 GB",
            "Descarga": "Unos 12 GB"
          },
          {
            "Perfil": "32 GB o más",
            "Descarga": "Unos 16 GB"
          }
        ],
        "note": "Fuente: README. El modelo de imagen es Qwen-Image 2.1 Turbo y Qwen3-VL ayuda con los prompts; puedes reutilizar archivos de Qwen-Image 2.1 que ya tengas, por ejemplo de ComfyUI."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto procede del sitio o del README.**"
        ],
        "items": [
          "**Editar con una descripción.** Pinta una zona, escribe el cambio y obtén la edición; Seleccionar elige un objeto con un clic.",
          "**Prompt+.** Qwen3-VL convierte unas pocas palabras, en cualquier idioma, en un prompt detallado y mira tu foto para las ediciones.",
          "**Capas.** Un laboratorio de capas separa una imagen en capas y las exporta a PSD.",
          "**Quitar objetos y ampliar.** Quita objetos, amplía una imagen y escálala con los escaladores incluidos.",
          "**Para agentes y móviles.** Un servidor MCP y una API HTTP local en 127.0.0.1, y un modo servidor que un móvil puede abrir en el navegador de la misma red.",
          "**Marcado de IA y modo privado.** Cada imagen lleva metadatos IPTC y una marca de agua invisible que indican que se hizo con IA; el modo privado no guarda galería, archivos ni historial."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Quitar algo.** Píntalo encima y elige «Remove»; no hace falta prompt.",
          "**Cambiar una zona.** Píntala, elige «Change» o «Replace» y escribe lo que debe aparecer.",
          "**Ampliar una foto.** Arrastra sus bordes hacia fuera.",
          "**Desde el móvil.** Activa Settings, Other devices, pon una contraseña y escanea el código QR."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [sección de privacidad del README](https://github.com/GabrieleLozupone/kokon#privacy), Kokon solo hace dos tipos de solicitudes de red.** La primera es la configuración: el motor desde github.com y los modelos desde huggingface.co. La segunda es una comprobación de actualizaciones como máximo una vez al día, que obtiene un archivo pequeño con el número de la última versión y no envía nada sobre ti ni tus imágenes; se puede desactivar.",
          "Crear, editar, la galería, el servidor MCP y la API solo usan 127.0.0.1, según el sitio. El README dice que no hay cuenta ni telemetría. Para usar Kokon desde un móvil se activa el modo servidor, que hace accesible la app en tu red local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor, no resultados de una auditoría. El sitio no tiene política de privacidad ni aviso legal y no indica dirección ni país."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**macOS bloquea el primer arranque.** La versión de Mac no está notarizada; elige «Abrir igualmente» en Privacidad y seguridad.",
          "**Abrir el servidor a Internet.** El README pide no abrir nunca el puerto de Kokon en el router; usa una VPN como Tailscale.",
          "**Falta el controlador de NVIDIA en Linux.** Las tarjetas NVIDIA necesitan el controlador propietario.",
          "**Esperar la misma velocidad en todas partes.** El README indica unos 4 minutos para una imagen de 1 megapíxel en un M2 Pro de 16 GB."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Personas con una NVIDIA de 12 GB o un Mac con Apple Silicon de 16 GB o más** que quieren editar fotos en privado sin suscripciones ni límites diarios.",
          "**Aficionados e investigadores** que pueden trabajar con una licencia de imágenes no comercial.",
          "**Usuarios que ejecutan agentes de IA en local** y quieren un editor de imágenes al que un agente pueda llamar por MCP o HTTP."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Qué es",
          "Elígela cuando"
        ],
        "rows": [
          {
            "Herramienta": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Qué es": "Herramienta de imágenes por nodos, muchos modelos",
            "Elígela cuando": "quieres control total y montar los flujos tú mismo"
          },
          {
            "Herramienta": "[Draw Things](/es/power-local-llm/draw-things-review)",
            "Qué es": "App de generación de imágenes para Mac, iPhone y iPad",
            "Elígela cuando": "trabajas en dispositivos Apple, también en el móvil"
          },
          {
            "Herramienta": "[InvokeAI](/es/power-local-llm/invokeai-review)",
            "Qué es": "Estudio de imágenes de código abierto con lienzo",
            "Elígela cuando": "quieres un estudio con lienzo y varios modelos"
          }
        ],
        "note": "Comprueba precio, licencia y plataformas en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Kokon es gratis?",
            "a": "La app es gratuita y de código abierto bajo AGPL-3.0, sin límites de uso aparte de tu hardware. El modelo de imágenes por defecto tiene una licencia aparte, solo no comercial; el creador acepta apoyo por Ko-fi."
          },
          {
            "q": "¿Puedo usar las imágenes de Kokon con fines comerciales?",
            "a": "Con el modelo por defecto no, según el README: Qwen-Image 2.1 usa la Qwen Research License, que solo permite investigación y evaluación. Para uso comercial, pide una licencia al equipo de Qwen."
          },
          {
            "q": "¿Funciona en un Mac?",
            "a": "Sí, en beta, con Apple Silicon, macOS 15 o posterior y 16 GB de memoria o más; los Mac Intel no son compatibles. La versión de Mac no está notarizada por Apple, así que permítela en Privacidad y seguridad."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Tras la configuración, sí, según el sitio: el motor y unos 12 GB de modelos se descargan una vez de GitHub y Hugging Face, y luego la edición se ejecuta en tu equipo. La comprobación diaria de actualizaciones se puede desactivar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Kokon es una buena opción para editar fotos en privado con un modelo local si tu GPU da la talla: pintas, describes y la edición ocurre en tu equipo. El modelo por defecto solo permite uso no comercial, Mac y Linux están en beta y la instalación descarga unos 12 GB; para imágenes comerciales conviene otra herramienta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Kokon](https://kokon.app/es/), descripción, requisitos, privacidad y preguntas frecuentes, leído el 25 de diciembre de 2026.",
          "[Repositorio de Kokon](https://github.com/GabrieleLozupone/kokon), README (requisitos, privacidad, preguntas frecuentes, uso responsable, licencia).",
          "[Versión 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 de diciembre de 2026.",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), enlazada desde las preguntas frecuentes del README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ComfyUI](/es/power-local-llm/comfyui-review), una herramienta de imágenes por nodos.",
          "[Reseña de Draw Things](/es/power-local-llm/draw-things-review), generación de imágenes en dispositivos Apple.",
          "[Reseña de InvokeAI](/es/power-local-llm/invokeai-review), un estudio de imágenes de código abierto.",
          "[Directorio de software de IA local](/es/directory), más herramientas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "Kokon Review : retouche photo IA locale sur votre GPU",
    "seoTitle": "Kokon Review : retouche photo IA locale sur votre GPU",
    "intro": "Kokon est une application gratuite et open source du développeur Gabriele Lozupone qui retouche des photos à partir d’une courte description, sur votre propre ordinateur ([site officiel](https://kokon.app/)). Selon l’éditeur, un installateur met en place le modèle d’image et vos photos restent sur la machine. Le modèle par défaut n’autorise qu’un usage non commercial des images ([README](https://github.com/GabrieleLozupone/kokon)).",
    "metaDescription": "Kokon retouche une photo à partir d’une zone pinceautée et d’une phrase, sur votre GPU. Gratuit, un installateur. Configuration, installation, licence.",
    "twitterDescription": "Kokon Review : pinceautez une zone, décrivez le changement, et le modèle sur votre carte graphique retouche la photo. Gratuit et open source.",
    "audience": "Personnes disposant d'une carte graphique récente ou d'un Mac Apple Silicon qui veulent retoucher des photos avec une IA locale et connaître la configuration requise, la licence des images et ce qui quitte l'ordinateur.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Kokon",
    "targetKeywords": [
      "kokon",
      "avis kokon",
      "kokon éditeur photo ia",
      "éditeur photo ia local",
      "alternative nano banana hors ligne",
      "qwen-image en local",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Avec Kokon, vous pinceautez une zone d’une photo, écrivez le changement voulu et un modèle sur votre propre ordinateur réalise la retouche, gratuitement et avec un seul installateur.** Windows est la cible principale ; les versions Mac et Linux sont en bêta, et les images du modèle Qwen-Image par défaut sont réservées à un usage non commercial.",
    "quickAnswerTop": {
      "fr": {
        "question": "Kokon retouche-t-il les photos en local ?",
        "answer": "Oui, selon le créateur : la retouche, la galerie, le serveur MCP et l'API ne communiquent qu'avec 127.0.0.1, et l'application se connecte à internet pour le téléchargement des modèles au premier lancement et pour une vérification quotidienne facultative des mises à jour. Aucun compte n'est nécessaire.",
        "bullets": [
          "Il faut une carte graphique de la classe 12 Go (6 à 8 Go en bêta) ou un Mac Apple Silicon avec 16 Go ou plus.",
          "Le code de l'application est sous AGPL-3.0 ; les images du modèle par défaut sont à usage non commercial.",
          "Environ 12 Go de modèles sont téléchargés au premier lancement."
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
        "label": "Avant d'installer Kokon",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Kokon ?",
        "anchor": "what-is-kokon"
      },
      {
        "label": "L'obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Kokon",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "À qui il s'adresse",
        "anchor": "who-should-use"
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
            "text": "Kokon est une application de bureau gratuite et open source qui retouche des photos d'après une description saisie avec un modèle d'images local, sans compte ni envoi."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez une photo, pinceautez la zone à modifier, tapez ce qui doit s'y trouver, et le modèle de votre carte graphique réalise la retouche."
          }
        ],
        "items": [
          "Maintenance : la version 0.14.0 a été [publiée](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) le 21 décembre 2026, donc aucun avertissement de projet abandonné ne s'applique.",
          "Moteur : stable-diffusion.cpp avec Qwen-Image 2.1 Turbo, selon le site ; Qwen3-VL rédige le prompt détaillé.",
          "Licence : code sous AGPL-3.0 ; le modèle d'images par défaut relève de la Qwen Research License, non commerciale.",
          "Créateur : un développeur, Gabriele Lozupone ; ni société ni pays ne sont indiqués."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Kokon en pratique. Cet article s’appuie sur le site de Kokon, son dépôt et ses notes de version."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Kokon",
        "content": [
          "**Vérifiez la licence des images et votre carte graphique avant d'installer ; les deux limitent ce que vous obtenez.**"
        ],
        "items": [
          "Licence : selon la [FAQ du README](https://github.com/GabrieleLozupone/kokon), le modèle par défaut n’autorise que la recherche et l’évaluation ; les images produites ne sont pas destinées à un usage commercial, qui demande une licence de l’équipe Qwen.",
          "Limite : la cible principale est Windows ; Mac (Apple Silicon, macOS 15 ou plus récent) et Linux sont en bêta, et la version Mac n'est pas notarisée par Apple, si bien que macOS la bloque au premier lancement.",
          "Attention : prévoyez environ 12 Go de modèles à télécharger au premier lancement, environ 15 Go d'espace libre et une carte graphique de la classe 12 Go ; les cartes de 6 à 8 Go sont en bêta.",
          "Alternatives : [ComfyUI](/fr/power-local-llm/comfyui-review), [Draw Things](/fr/power-local-llm/draw-things-review) ou [InvokeAI](/fr/power-local-llm/invokeai-review), comparés ci-dessous."
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "Qu'est-ce que Kokon ?",
        "content": [
          "**Kokon est une application de bureau qui retouche et crée des images d'après une description : vous pinceautez une zone d'une photo, tapez ce que vous voulez, et un modèle local la redessine.** Selon la [page d'accueil](https://kokon.app/fr/), elle permet de supprimer des objets, de changer couleurs et vêtements, d'étendre une image et de l'agrandir ; une fonction de calques sépare une image en calques modifiables exportables en PSD.",
          "Le site la présente comme une alternative simple et locale aux éditeurs en ligne et aux outils à nœuds comme ComfyUI. Le créateur dit l'avoir construite avec l'aide de Claude Code et être indépendant des éditeurs de modèles. L'interface existe en sept langues et les prompts peuvent être écrits dans n'importe quelle langue. Un serveur MCP et une API HTTP locale permettent à des agents IA du même ordinateur de l'appeler."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "L'obtenir",
        "content": [
          "**Kokon se télécharge gratuitement depuis son site et GitHub ; il n'y a pas d'application mobile, mais vous pouvez l'ouvrir depuis le navigateur d'un téléphone sur votre réseau.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l'obtenir": "[Télécharger Kokon](https://kokon.app/fr/), installateur, Windows 10 ou 11, sans droits d'administrateur"
          },
          {
            "Option": "Mac",
            "Comment l'obtenir": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, bêta, non notarisé"
          },
          {
            "Option": "Linux",
            "Comment l'obtenir": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb et .rpm, x86-64, bêta"
          },
          {
            "Option": "Docker",
            "Comment l'obtenir": "[Image Docker pour NVIDIA](https://github.com/GabrieleLozupone/kokon), mode serveur"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[kokon.app](https://kokon.app/fr/)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0"
          },
          {
            "Option": "Téléphone",
            "Comment l'obtenir": "Pas d'application de boutique ; ouverture dans le navigateur d'un téléphone du même réseau"
          }
        ],
        "note": "La dernière version est la [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), publiée le 21 décembre 2026. Le README y signale un problème connu : flash attention sur les cartes AMD RX 6000."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Kokon",
        "content": [
          "**L’ordre suit le README.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur de votre système depuis la dernière version.",
          "Windows : lancez le fichier, aucun droit administrateur n’est requis. Mac : glissez Kokon dans Applications, puis autorisez-le dans Réglages Système, Confidentialité et sécurité. Linux : installez le .deb ou le .rpm avec votre gestionnaire de paquets.",
          "Au premier lancement, vérifiez le préréglage conseillé pour votre carte graphique et laissez-le se télécharger.",
          "Déposez ou collez une photo.",
          "Pinceautez la zone, décrivez le changement et appuyez sur Entrée."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Kokon exige une carte graphique avec beaucoup de mémoire ou un Mac Apple Silicon récent, ainsi que de la place pour les modèles.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Selon les sources": "Windows 10 ou 11 avec une carte NVIDIA, classe 12 Go ; 6 à 8 Go en bêta"
          },
          {
            "Élément": "AMD et Intel",
            "Selon les sources": "AMD et Intel 12 Go ou plus, via Vulkan, bêta"
          },
          {
            "Élément": "Mac",
            "Selon les sources": "Apple Silicon, macOS 15 ou plus récent, 16 Go de mémoire unifiée ou plus, bêta ; pas de Mac Intel"
          },
          {
            "Élément": "Mémoire",
            "Selon les sources": "16 Go de RAM ou plus"
          },
          {
            "Élément": "Disque",
            "Selon les sources": "Environ 15 Go ; environ 12 Go de modèles téléchargés au premier lancement"
          },
          {
            "Élément": "Internet",
            "Selon les sources": "Pour les téléchargements d'installation et une vérification quotidienne facultative ; pas pour retoucher"
          }
        ],
        "note": "Le README indique environ une minute par nouvelle image d'1 mégapixel sur un M2 Pro avec son propre moteur Mac ; le site et le README diffèrent un peu sur le seuil de carte graphique en bêta, consultez donc la page actuelle."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Préréglage",
          "Téléchargement"
        ],
        "rows": [
          {
            "Préréglage": "8 Go (bêta)",
            "Téléchargement": "Environ 12 Go"
          },
          {
            "Préréglage": "12 Go à 24 Go",
            "Téléchargement": "Environ 12 Go"
          },
          {
            "Préréglage": "32 Go ou plus",
            "Téléchargement": "Environ 16 Go"
          }
        ],
        "note": "Source : README. Le modèle d’image est Qwen-Image 2.1 Turbo, Qwen3-VL aide pour les prompts ; des fichiers Qwen-Image 2.1 déjà présents, par exemple de ComfyUI, sont réutilisables."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous vient du site ou du README.**"
        ],
        "items": [
          "**Retoucher par description.** Pinceautez une zone, tapez le changement et obtenez la retouche ; Sélectionner choisit un objet d'un clic.",
          "**Prompt+.** Qwen3-VL transforme quelques mots, dans n'importe quelle langue, en prompt détaillé et regarde votre photo pour les retouches.",
          "**Calques.** Un laboratoire de calques sépare une image en calques et les exporte en PSD.",
          "**Suppression et extension.** Supprimez des objets, étendez une image et agrandissez-la avec les outils d'agrandissement fournis.",
          "**Pour les agents et les téléphones.** Un serveur MCP et une API HTTP locale sur 127.0.0.1, et un mode serveur qu'un téléphone ouvre dans son navigateur sur le même réseau.",
          "**Marquage IA et mode privé.** Chaque image porte des métadonnées IPTC et un filigrane invisible indiquant qu'elle a été faite avec une IA ; le mode privé n'enregistre ni galerie, ni fichiers, ni historique."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Supprimer un élément.** Pinceautez-le et choisissez « Remove », sans prompt.",
          "**Modifier une zone.** Pinceautez, choisissez « Change » ou « Replace » et écrivez le contenu voulu.",
          "**Étendre une photo.** Tirez ses bords vers l’extérieur.",
          "**Depuis le téléphone.** Activez Settings, Other devices, définissez un mot de passe et scannez le QR code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [section confidentialité du README](https://github.com/GabrieleLozupone/kokon#privacy), Kokon n'émet que deux types de requêtes réseau.** La première est l'installation : le moteur depuis github.com et les modèles depuis huggingface.co. La seconde est une vérification des mises à jour au plus une fois par jour, qui récupère un petit fichier avec le numéro de la dernière version et n'envoie rien sur vous ni sur vos images ; elle peut être désactivée.",
          "Selon le site, la création, la retouche, la galerie, le serveur MCP et l'API n'utilisent que 127.0.0.1. Le README dit qu'il n'y a ni compte ni télémétrie. Utiliser Kokon depuis un téléphone suppose d'activer le mode serveur, qui rend l'application accessible sur votre réseau local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur, pas des résultats d’audit. Le site n’a ni politique de confidentialité ni mentions légales et n’indique ni adresse ni pays."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**macOS bloque le premier lancement.** La version Mac n’est pas notariée ; choisissez « Ouvrir quand même » dans Confidentialité et sécurité.",
          "**Exposer le serveur sur Internet.** Le README demande de ne jamais ouvrir le port de Kokon sur la box ; utilisez un VPN comme Tailscale.",
          "**Pilote NVIDIA absent sous Linux.** Les cartes NVIDIA exigent le pilote propriétaire.",
          "**Attendre la même vitesse partout.** Le README indique environ 4 minutes pour une image de 1 mégapixel sur un M2 Pro 16 Go."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s'adresse",
        "items": [
          "**Les personnes avec une carte NVIDIA de 12 Go ou un Mac Apple Silicon de 16 Go ou plus** qui veulent retoucher leurs photos en privé, sans abonnement ni limite quotidienne.",
          "**Les amateurs et chercheurs** qui s'accommodent d'une licence d'images non commerciale.",
          "**Les utilisateurs d'agents IA en local** qui veulent un éditeur d'images qu'un agent peut appeler via MCP ou HTTP."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Ce que c'est",
          "À choisir si"
        ],
        "rows": [
          {
            "Outil": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "Ce que c'est": "Outil d'images à nœuds, nombreux modèles",
            "À choisir si": "vous voulez un contrôle total et construire vos flux"
          },
          {
            "Outil": "[Draw Things](/fr/power-local-llm/draw-things-review)",
            "Ce que c'est": "Application de génération d'images pour Mac, iPhone et iPad",
            "À choisir si": "vous travaillez sur appareils Apple, y compris le téléphone"
          },
          {
            "Outil": "[InvokeAI](/fr/power-local-llm/invokeai-review)",
            "Ce que c'est": "Studio d'images open source avec canevas",
            "À choisir si": "vous voulez un studio à canevas et plusieurs modèles"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Kokon est-il gratuit ?",
            "a": "L'application est gratuite et open source sous AGPL-3.0, sans limite d'usage autre que votre matériel. Le modèle d'images par défaut a sa propre licence, uniquement non commerciale ; le créateur accepte un soutien via Ko-fi."
          },
          {
            "q": "Puis-je utiliser les images de Kokon à titre commercial ?",
            "a": "Pas avec le modèle par défaut, selon le README : Qwen-Image 2.1 relève de la Qwen Research License, qui n'autorise que la recherche et l'évaluation. Pour un usage commercial, demandez une licence à l'équipe Qwen."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "Oui, en bêta, sur Apple Silicon avec macOS 15 ou plus récent et 16 Go de mémoire ou plus ; les Mac Intel ne sont pas pris en charge. La version Mac n'est pas notarisée par Apple : autorisez-la dans Confidentialité et sécurité."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Après l'installation, oui, selon le site : le moteur et environ 12 Go de modèles se téléchargent une fois depuis GitHub et Hugging Face, puis la retouche tourne sur votre ordinateur. La vérification quotidienne des mises à jour peut être désactivée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kokon est un bon choix pour retoucher des photos en privé avec un modèle local si votre carte graphique convient : pinceautez, décrivez, et la retouche se fait sur votre machine. Le modèle par défaut n’autorise qu’un usage non commercial, Mac et Linux sont en bêta et l’installation télécharge environ 12 Go ; pour des images commerciales, cherchez ailleurs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Kokon](https://kokon.app/fr/), description, configuration requise, confidentialité et FAQ, lus le 25 décembre 2026.",
          "[Dépôt de Kokon](https://github.com/GabrieleLozupone/kokon), README (configuration requise, confidentialité, FAQ, usage responsable, licence).",
          "[Version 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 décembre 2026.",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), liée depuis la FAQ du README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis ComfyUI](/fr/power-local-llm/comfyui-review), un outil d'images à nœuds.",
          "[Avis Draw Things](/fr/power-local-llm/draw-things-review), génération d'images sur appareils Apple.",
          "[Avis InvokeAI](/fr/power-local-llm/invokeai-review), un studio d'images open source.",
          "[Répertoire des logiciels d'IA locale](/fr/directory), d'autres outils d'IA locale."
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
    "theme": "Image & Video Generation",
    "title": "Kokonレビュー：自分のGPUで動くAI写真編集",
    "seoTitle": "Kokonレビュー：自分のGPUで動くローカルAI写真編集",
    "intro": "Kokonは開発者Gabriele Lozuponeによる無料のオープンソースアプリで、短い説明文をもとに手元のパソコンで写真を編集します（[公式サイト](https://kokon.app/)）。作者によると、インストーラー1つで画像モデルが用意され、写真は端末内に残ります。標準モデルで作った画像は非商用のみです（[README](https://github.com/GabrieleLozupone/kokon)）。",
    "metaDescription": "Kokonは塗った範囲と一文の指示で、自分のGPU上で写真を編集します。無料でインストーラー1つ。必要な機材、導入手順、画像のライセンス、代替ツール。",
    "twitterDescription": "Kokonレビュー：範囲を塗って変更を説明すると、自分のGPU上のモデルが写真を編集します。無料でオープンソース。",
    "audience": "最近のGPUまたはApple Siliconを搭載したMacで、ローカルAIによる写真編集を試したく、動作環境、画像のライセンス、外部に出るデータを知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Kokon レビュー",
    "targetKeywords": [
      "kokon",
      "kokon レビュー",
      "kokon AI写真編集",
      "ローカルAI 写真編集",
      "オフライン Nano Banana 代替",
      "qwen-image ローカル",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Kokonは、写真の範囲を塗って変更内容を入力すると、手元のパソコンのモデルが編集する無料アプリで、インストーラー1つで始められます。** 中心はWindows版で、Mac版とLinux版はベータです。標準のQwen-Imageモデルの画像は非商用のみです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Kokonは写真をローカルで編集しますか？",
        "answer": "作者によると、はい。編集、ギャラリー、MCPサーバー、APIは127.0.0.1とだけ通信し、初回のモデルのダウンロードと、任意の1日1回の更新確認のときだけインターネットに接続します。アカウントは不要です。",
        "bullets": [
          "12GBクラスのGPU（6〜8GBはベータ）、または16GB以上のApple Silicon搭載Macが必要です。",
          "アプリのコードはAGPL-3.0で、標準モデルの画像は非商用に限られます。",
          "初回起動時に約12GBのモデルをダウンロードします。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Kokonをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Kokonとは",
        "anchor": "what-is-kokon"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Kokonの導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "出典で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替候補",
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
            "text": "Kokonは、入力した文章の指示に従い、ローカルの画像モデルで写真を編集する無料のオープンソースのデスクトップアプリで、アカウントもアップロードも不要です。"
          },
          {
            "type": "plain-terms",
            "text": "写真を開き、変えたい部分を塗って、そこに何を置きたいかを入力すると、グラフィックボード上のモデルが編集を行います。"
          }
        ],
        "items": [
          "メンテナンス：バージョン0.14.0は2026年12月21日に[公開](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)されており、更新停止の警告は不要です。",
          "エンジン：サイトによるとstable-diffusion.cppとQwen-Image 2.1 Turboで、詳しいプロンプトはQwen3-VLが作成します。",
          "ライセンス：コードはAGPL-3.0、標準の画像モデルは非商用のQwen Research Licenseです。",
          "作者：個人開発者のGabriele Lozupone氏で、会社名や国は記載されていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはKokonの実機テストを行っていません。このレビューはKokonの公式サイト、リポジトリ、リリースノートに基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kokonをインストールする前に",
        "content": [
          "**インストール前に画像のライセンスとグラフィックボードを確認してください。どちらも得られる結果を左右します。**"
        ],
        "items": [
          "ライセンス：[READMEのFAQ](https://github.com/GabrieleLozupone/kokon)によると、標準モデルは研究と評価のみを許可するため、生成した画像は商用利用できません。商用にはQwenチームのライセンスが必要です。",
          "制限：主な対象はWindowsで、Mac（Apple Silicon、macOS 15以降）とLinuxはベータ版です。Mac版はAppleの公証を受けていないため、初回起動時にmacOSがブロックします。",
          "注意：初回起動時に約12GBのモデルのダウンロード、約15GBの空きディスク、12GBクラスのGPUが必要です。6〜8GBのカードはベータ版です。",
          "代替：[ComfyUI](/ja/power-local-llm/comfyui-review)、[Draw Things](/ja/power-local-llm/draw-things-review)、[InvokeAI](/ja/power-local-llm/invokeai-review)を下で比較します。"
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "Kokonとは",
        "content": [
          "**Kokonは、文章の指示で画像を編集・作成するデスクトップアプリです。写真の一部を塗り、やりたいことを入力すると、ローカルのモデルが描き直します。** [トップページ](https://kokon.app/)によると、物体の削除、色や服の変更、画像の拡張、拡大に対応し、レイヤー機能で画像を編集可能なレイヤーに分けてPSDで書き出せます。",
          "サイトは、クラウドの編集サービスやComfyUIのようなノード型ツールに代わる、シンプルでローカルな選択肢として紹介しています。作者はClaude Codeの助けを借りて作ったこと、モデル開発元とは無関係であることを述べています。インターフェースは英語、イタリア語、スペイン語、フランス語、ロシア語、簡体字・繁体字中国語の7言語で、日本語の画面はサイトの一覧にありませんが、プロンプトは日本語を含むどの言語でも書けます。MCPサーバーとローカルHTTP APIがあり、同じパソコン上のAIエージェントから呼び出せます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**KokonはサイトとGitHubから無料でダウンロードできます。スマホ用アプリはありませんが、同じネットワークのスマホのブラウザから開けます。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手先": "[Kokonをダウンロード](https://kokon.app/)、インストーラー、Windows 10または11、管理者権限不要"
          },
          {
            "項目": "Mac",
            "入手先": "[Releases](https://github.com/GabrieleLozupone/kokon/releases)、DMG、Apple Silicon、ベータ版、公証なし"
          },
          {
            "項目": "Linux",
            "入手先": "[Releases](https://github.com/GabrieleLozupone/kokon/releases)、.debと.rpm、x86-64、ベータ版"
          },
          {
            "項目": "Docker",
            "入手先": "[NVIDIA用Dockerイメージ](https://github.com/GabrieleLozupone/kokon)、サーバーモード"
          },
          {
            "項目": "公式サイト",
            "入手先": "[kokon.app](https://kokon.app/)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon)、AGPL-3.0"
          },
          {
            "項目": "スマートフォン",
            "入手先": "ストアアプリなし。同じネットワークのスマホのブラウザで開きます"
          }
        ],
        "note": "最新版は2026年12月21日公開の[0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)です。READMEは、AMD RX 6000カードでのflash attentionに既知の問題があると記しています。"
      },
      "setup": {
        "id": "setup",
        "title": "Kokonの導入手順",
        "content": [
          "**順序はREADMEに沿っています。**"
        ],
        "numberedItems": [
          "最新リリースからお使いのOS向けインストーラーを取得します。",
          "Windows：セットアップを実行します。管理者権限は不要です。Mac：Kokonをアプリケーションに移し、システム設定の「プライバシーとセキュリティ」で許可します。Linux：.debか.rpmをパッケージマネージャーで導入します。",
          "初回起動でGPUに合うモデル設定を確認し、ダウンロードします。",
          "写真をドラッグするか貼り付けます。",
          "範囲を塗り、変更内容を入力してEnterを押します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**Kokonには、メモリの多いグラフィックボードまたは最近のApple Silicon搭載Macと、モデル用の空き容量が必要です。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "Windows",
            "出典の記載": "NVIDIA GPU搭載のWindows 10または11、12GBクラス。6〜8GBはベータ版"
          },
          {
            "項目": "AMDとIntel",
            "出典の記載": "AMD・Intelは12GB以上（Vulkan、ベータ）"
          },
          {
            "項目": "Mac",
            "出典の記載": "Apple Silicon、macOS 15以降、ユニファイドメモリ16GB以上、ベータ版。Intel Macは非対応"
          },
          {
            "項目": "メモリ",
            "出典の記載": "システムRAM 16GB以上"
          },
          {
            "項目": "ディスク容量",
            "出典の記載": "約15GB。初回起動時に約12GBのモデルをダウンロード"
          },
          {
            "項目": "インターネット",
            "出典の記載": "セットアップのダウンロードと任意の1日1回の更新確認に使用。編集には不要"
          }
        ],
        "note": "READMEによると、独自のMacエンジンを使うM2 Proでは新しい1メガピクセル画像1枚に約1分です。ベータ版のGPU下限はサイトとREADMEで少し異なるため、最新のページを確認してください。"
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "columns": [
          "プリセット",
          "ダウンロード量"
        ],
        "rows": [
          {
            "プリセット": "8GB（ベータ）",
            "ダウンロード量": "約12GB"
          },
          {
            "プリセット": "12GB〜24GB",
            "ダウンロード量": "約12GB"
          },
          {
            "プリセット": "32GB以上",
            "ダウンロード量": "約16GB"
          }
        ],
        "note": "出典：README。画像モデルはQwen-Image 2.1 Turbo、プロンプト補助はQwen3-VLです。ComfyUIなどで持っているQwen-Image 2.1のファイルも再利用できます。"
      },
      "features": {
        "id": "key-features",
        "title": "出典で確認できた機能",
        "content": [
          "**以下の項目はすべて公式サイトかREADMEの記載です。**"
        ],
        "items": [
          "**文章で編集。** 範囲を塗り、変更内容を入力すると編集されます。「選択」はクリックひとつで物体を選びます。",
          "**Prompt+。** Qwen3-VLが、どの言語で書いた短い言葉も詳しいプロンプトに変換し、編集のために写真も確認します。",
          "**レイヤー。** レイヤー機能で画像をレイヤーに分け、PSDに書き出します。",
          "**物体の削除と拡張。** 物体の削除、画像の拡張、付属のアップスケーラーによる拡大ができます。",
          "**エージェントとスマホ向け。** 127.0.0.1上のMCPサーバーとローカルHTTP API、同じネットワークのスマホのブラウザで開けるサーバーモードがあります。",
          "**AI表示とプライベートモード。** すべての画像にAI生成を示すIPTCメタデータと見えない透かしが付きます。プライベートモードではギャラリー、ファイル、履歴を保存しません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**不要物を消す。** 塗って「Remove」を選びます。プロンプトは不要です。",
          "**一部を変える。** 塗って「Change」か「Replace」を選び、入れたい内容を入力します。日本語のプロンプトも使えます。",
          "**写真を広げる。** 端を外側にドラッグします。",
          "**スマホから使う。** Settingsの「Other devices」を有効にし、パスワードを設定してQRコードを読み取ります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[READMEのプライバシー欄](https://github.com/GabrieleLozupone/kokon#privacy)によると、Kokonのネットワーク通信は2種類だけです。** 1つはセットアップで、github.comからエンジン、huggingface.coからモデルを取得します。もう1つは1日1回までの更新確認で、最新バージョン番号の小さなファイルを取得するだけで、利用者や画像の情報は送りません。オフにできます。",
          "サイトによると、作成、編集、ギャラリー、MCPサーバー、APIは127.0.0.1だけを使います。READMEにはアカウントもテレメトリーもないとあります。スマホから使うにはサーバーモードをオンにする必要があり、アプリがローカルネットワークから届く状態になります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは作者の説明であり、監査結果ではありません。サイトにはプライバシーポリシーや運営者情報のページがなく、住所や国の記載もありません。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**macOSが初回起動をブロックする。** Mac版は公証されていないため、「プライバシーとセキュリティ」で「このまま開く」を選びます。",
          "**サーバーをインターネットに公開する。** READMEはルーターでKokonのポートを開けないよう求めています。TailscaleなどのVPNを使ってください。",
          "**LinuxでNVIDIAドライバーがない。** NVIDIAカードには公式のプロプライエタリドライバーが必要です。",
          "**どの環境でも同じ速度だと思う。** READMEでは16GBのM2 Proで1メガピクセル画像に約4分とされています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**12GBのNVIDIAカード、または16GB以上のApple Silicon搭載Macを持つ人**で、サブスクや1日の上限なしに写真を非公開で編集したい方。",
          "**非商用の画像ライセンスの範囲で使える趣味の利用者や研究者。**",
          "**AIエージェントをローカルで動かし**、MCPやHTTPで呼び出せる画像エディターが欲しい方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "ツール",
          "概要",
          "選ぶ場面"
        ],
        "rows": [
          {
            "ツール": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "概要": "ノード型の画像ツール、多数のモデル",
            "選ぶ場面": "完全に制御し、ワークフローを自分で組みたいとき"
          },
          {
            "ツール": "[Draw Things](/ja/power-local-llm/draw-things-review)",
            "概要": "Mac、iPhone、iPad用の画像生成アプリ",
            "選ぶ場面": "スマホを含むAppleデバイスで使いたいとき"
          },
          {
            "ツール": "[InvokeAI](/ja/power-local-llm/invokeai-review)",
            "概要": "キャンバス付きのオープンソース画像スタジオ",
            "選ぶ場面": "キャンバス型で複数モデルのスタジオが欲しいとき"
          }
        ],
        "note": "最新の価格、ライセンス、対応環境は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Kokonは無料ですか？",
            "a": "アプリは無料のオープンソースでAGPL-3.0です。使用回数の上限はハードウェアの性能次第です。標準の画像モデルには別のライセンスがあり、非商用のみです。作者はKo-fiでの支援を受け付けています。"
          },
          {
            "q": "Kokonの画像を商用に使えますか？",
            "a": "READMEによると、標準モデルでは使えません。Qwen-Image 2.1はQwen Research Licenseで、研究と評価のみ許可されています。商用利用にはQwenチームにライセンスを問い合わせてください。"
          },
          {
            "q": "Macで動きますか？",
            "a": "はい、ベータ版として、macOS 15以降でメモリ16GB以上のApple Siliconで動きます。Intel Macは非対応です。Mac版はAppleの公証を受けていないため、「プライバシーとセキュリティ」で許可してください。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "サイトによると、セットアップ後は使えます。エンジンと約12GBのモデルをGitHubとHugging Faceから一度ダウンロードすると、編集はパソコン上で動きます。1日1回の更新確認はオフにできます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "対応するGPUがあれば、Kokonはローカルモデルで写真を非公開のまま編集する良い選択肢です。塗って説明すれば、編集は手元で実行されます。標準モデルは非商用のみ、MacとLinuxはベータ、初回に約12GBのダウンロードが必要なので、商用画像には別のツールを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Kokonサイト](https://kokon.app/)、製品説明、動作環境、プライバシー、FAQ。2026年12月25日に確認。",
          "[Kokonリポジトリ](https://github.com/GabrieleLozupone/kokon)、README（動作環境、プライバシー、FAQ、責任ある利用、ライセンス）。",
          "[リリース0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)、2026年12月21日。",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE)、READMEのFAQからリンク。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ComfyUIレビュー](/ja/power-local-llm/comfyui-review)、ノード型の画像ツール。",
          "[Draw Thingsレビュー](/ja/power-local-llm/draw-things-review)、Appleデバイスでの画像生成。",
          "[InvokeAIレビュー](/ja/power-local-llm/invokeai-review)、オープンソースの画像スタジオ。",
          "[ローカルAIソフトウェア一覧](/ja/directory)、その他のローカルAIツール。"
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
    "theme": "Image & Video Generation",
    "title": "Kokon Review: editor de fotos com IA local na sua GPU",
    "seoTitle": "Kokon Review: editor de fotos com IA local na sua GPU",
    "intro": "O Kokon é um app gratuito e de código aberto do desenvolvedor Gabriele Lozupone que edita fotos a partir de uma descrição curta no seu próprio computador ([site oficial](https://kokon.app/)). Segundo o autor, um instalador configura o modelo de imagem e as fotos ficam na sua máquina. O modelo padrão permite apenas uso não comercial das imagens ([README](https://github.com/GabrieleLozupone/kokon)).",
    "metaDescription": "O Kokon edita fotos a partir de uma área pintada e uma frase, na sua própria GPU. Grátis, um instalador. Requisitos, instalação e licença das imagens.",
    "twitterDescription": "Kokon Review: pinte uma área, descreva a mudança e o modelo na sua própria GPU edita a foto. Grátis e de código aberto.",
    "audience": "Pessoas com uma GPU recente ou um Mac com Apple Silicon que querem editar fotos com IA local e precisam conhecer os requisitos, a licença das imagens e o que sai do computador.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Kokon",
    "targetKeywords": [
      "kokon",
      "análise kokon",
      "kokon editor de fotos ia",
      "editor de fotos ia local",
      "alternativa offline ao nano banana",
      "qwen-image local",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**No Kokon, você pinta uma área da foto, escreve a mudança desejada e um modelo no seu próprio computador faz a edição, de graça e com um único instalador.** O Windows é a plataforma principal; as versões para Mac e Linux estão em beta, e as imagens do modelo Qwen-Image padrão são só para uso não comercial.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Kokon edita as fotos localmente?",
        "answer": "Sim, segundo o criador: a edição, a galeria, o servidor MCP e a API só falam com 127.0.0.1, e o app vai à internet para baixar os modelos na primeira execução e para uma verificação diária opcional de atualizações. Não é preciso conta.",
        "bullets": [
          "Precisa de uma GPU da classe de 12 GB (6 a 8 GB em beta) ou de um Mac com Apple Silicon e 16 GB ou mais.",
          "O código do app é AGPL-3.0; as imagens do modelo padrão são só não comerciais.",
          "Na primeira execução são baixados cerca de 12 GB de modelos."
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
        "label": "Antes de instalar o Kokon",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Kokon?",
        "anchor": "what-is-kokon"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Kokon",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
        "label": "Leia também",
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
            "text": "O Kokon é um app de desktop gratuito e de código aberto que edita fotos a partir de uma descrição digitada, com um modelo de imagens local, sem conta nem envio."
          },
          {
            "type": "plain-terms",
            "text": "Você abre uma foto, pinta a área que quer mudar, digita o que deve aparecer ali e o modelo da sua placa de vídeo faz a edição."
          }
        ],
        "items": [
          "Manutenção: a versão 0.14.0 foi [lançada](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) em 21 de dezembro de 2026, então não se aplica o aviso de projeto abandonado.",
          "Motor: stable-diffusion.cpp com Qwen-Image 2.1 Turbo, segundo o site; o Qwen3-VL escreve o prompt detalhado.",
          "Licença: código sob AGPL-3.0; o modelo de imagens padrão usa a Qwen Research License, não comercial.",
          "Criador: um desenvolvedor, Gabriele Lozupone; não há empresa nem país informados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Kokon na prática. Esta análise se baseia no site do Kokon, no repositório e nas notas de versão."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Kokon",
        "content": [
          "**Confira a licença das imagens e a sua placa de vídeo antes de instalar; ambas limitam o que você recebe.**"
        ],
        "items": [
          "Licença: segundo o [FAQ do README](https://github.com/GabrieleLozupone/kokon), o modelo padrão permite apenas pesquisa e avaliação, então suas imagens não são para uso comercial; isso exige uma licença da equipe Qwen.",
          "Limite: o alvo principal é o Windows; Mac (Apple Silicon, macOS 15 ou posterior) e Linux estão em beta, e a versão para Mac não é notarizada pela Apple, então o macOS a bloqueia na primeira abertura.",
          "Cuidado: conte com cerca de 12 GB de modelos baixados na primeira execução, uns 15 GB livres no disco e uma GPU da classe de 12 GB; placas de 6 a 8 GB são beta.",
          "Alternativas: [ComfyUI](/pt/power-local-llm/comfyui-review), [Draw Things](/pt/power-local-llm/draw-things-review) ou [InvokeAI](/pt/power-local-llm/invokeai-review), comparados abaixo."
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "O que é o Kokon?",
        "content": [
          "**O Kokon é um app de desktop que edita e cria imagens a partir de uma descrição: você pinta uma área da foto, digita o que quer e um modelo local a redesenha.** Segundo a [página inicial](https://kokon.app/), ele cobre remover objetos, mudar cores e roupas, expandir uma imagem e ampliá-la, e um recurso de camadas separa a imagem em camadas editáveis para exportar em PSD.",
          "O site o descreve como uma alternativa simples e local aos editores na nuvem e às ferramentas por nós, como o ComfyUI. O criador diz que o construiu com a ajuda do Claude Code e que é independente dos fabricantes de modelos. A interface está em sete idiomas, e os prompts podem ser escritos em qualquer idioma. Um servidor MCP e uma API HTTP local permitem que agentes de IA do mesmo computador o chamem."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Kokon é um download gratuito no site e no GitHub; não há app para celular, mas você pode abri-lo no navegador de um celular na sua rede.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "[Baixar o Kokon](https://kokon.app/), instalador, Windows 10 ou 11, sem direitos de administrador"
          },
          {
            "Opção": "Mac",
            "Como obter": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, beta, sem notarização"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb e .rpm, x86-64, beta"
          },
          {
            "Opção": "Docker",
            "Como obter": "[Imagem Docker para NVIDIA](https://github.com/GabrieleLozupone/kokon), modo servidor"
          },
          {
            "Opção": "Site",
            "Como obter": "[kokon.app](https://kokon.app/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0"
          },
          {
            "Opção": "Celular",
            "Como obter": "Sem app de loja; abra no navegador de um celular na mesma rede"
          }
        ],
        "note": "A versão mais recente é a [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), publicada em 21 de dezembro de 2026. O README lista um problema conhecido nela: flash attention em placas AMD RX 6000."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Kokon",
        "content": [
          "**A ordem segue o README.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema na versão mais recente.",
          "Windows: execute o arquivo; não é preciso ser administrador. Mac: arraste o Kokon para Aplicativos e libere em Ajustes do Sistema, Privacidade e Segurança. Linux: instale o .deb ou .rpm com o gerenciador de pacotes.",
          "Na primeira execução, confira o perfil de modelo recomendado para a sua GPU e deixe baixar.",
          "Arraste ou cole uma foto.",
          "Pinte a área, descreva a mudança e pressione Enter."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O Kokon exige uma placa de vídeo com bastante memória ou um Mac com Apple Silicon recente, além de espaço para os modelos.**"
        ],
        "columns": [
          "Item",
          "Segundo as fontes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Segundo as fontes": "Windows 10 ou 11 com GPU NVIDIA, classe de 12 GB; 6 a 8 GB é beta"
          },
          {
            "Item": "AMD e Intel",
            "Segundo as fontes": "AMD e Intel com 12 GB ou mais, via Vulkan, beta"
          },
          {
            "Item": "Mac",
            "Segundo as fontes": "Apple Silicon, macOS 15 ou posterior, 16 GB de memória unificada ou mais, beta; sem Mac Intel"
          },
          {
            "Item": "Memória",
            "Segundo as fontes": "16 GB de RAM ou mais"
          },
          {
            "Item": "Disco",
            "Segundo as fontes": "Cerca de 15 GB; cerca de 12 GB de modelos baixados na primeira execução"
          },
          {
            "Item": "Internet",
            "Segundo as fontes": "Para os downloads de instalação e uma verificação diária opcional; não para editar"
          }
        ],
        "note": "O README informa cerca de um minuto por imagem nova de 1 megapixel em um M2 Pro com o motor próprio para Mac; site e README diferem um pouco no mínimo de GPU em beta, então confira a página atual."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Perfil",
          "Download"
        ],
        "rows": [
          {
            "Perfil": "8 GB (beta)",
            "Download": "Cerca de 12 GB"
          },
          {
            "Perfil": "12 GB a 24 GB",
            "Download": "Cerca de 12 GB"
          },
          {
            "Perfil": "32 GB ou mais",
            "Download": "Cerca de 16 GB"
          }
        ],
        "note": "Fonte: README. O modelo de imagem é o Qwen-Image 2.1 Turbo e o Qwen3-VL ajuda nos prompts; arquivos do Qwen-Image 2.1 que você já tenha, do ComfyUI por exemplo, podem ser reaproveitados."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo vem do site ou do README.**"
        ],
        "items": [
          "**Editar por descrição.** Pinte uma área, digite a mudança e receba a edição; Selecionar escolhe um objeto com um clique.",
          "**Prompt+.** O Qwen3-VL transforma poucas palavras, em qualquer idioma, num prompt detalhado e olha a sua foto para as edições.",
          "**Camadas.** Um laboratório de camadas separa a imagem em camadas e as exporta em PSD.",
          "**Remover objetos e expandir.** Remova objetos, expanda uma imagem e amplie-a com os ampliadores incluídos.",
          "**Para agentes e celulares.** Um servidor MCP e uma API HTTP local em 127.0.0.1, e um modo servidor que um celular abre no navegador na mesma rede.",
          "**Marcação de IA e modo privado.** Toda imagem leva metadados IPTC e uma marca d'água invisível indicando que foi feita com IA; o modo privado não guarda galeria, arquivos nem histórico."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Remover algo.** Pinte por cima e escolha \"Remove\"; não precisa de prompt.",
          "**Mudar uma área.** Pinte, escolha \"Change\" ou \"Replace\" e escreva o que deve aparecer.",
          "**Expandir a foto.** Arraste as bordas para fora.",
          "**Pelo celular.** Ative Settings, Other devices, defina uma senha e leia o QR code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [seção de privacidade do README](https://github.com/GabrieleLozupone/kokon#privacy), o Kokon faz só dois tipos de requisição de rede.** A primeira é a configuração: o motor de github.com e os modelos de huggingface.co. A segunda é uma verificação de atualização no máximo uma vez por dia, que busca um arquivo pequeno com o número da versão mais recente e não envia nada sobre você nem suas imagens; pode ser desligada.",
          "Criar, editar, a galeria, o servidor MCP e a API usam só 127.0.0.1, segundo o site. O README diz que não há conta nem telemetria. Usar o Kokon pelo celular significa ligar o modo servidor, que torna o app acessível na sua rede local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor, não resultados de auditoria. O site não tem política de privacidade nem aviso legal e não informa endereço nem país."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**O macOS bloqueia a primeira abertura.** A versão para Mac não é notarizada; escolha \"Abrir Mesmo Assim\" em Privacidade e Segurança.",
          "**Abrir o servidor para a internet.** O README pede para nunca abrir a porta do Kokon no roteador; use uma VPN como o Tailscale.",
          "**Falta o driver NVIDIA no Linux.** Placas NVIDIA precisam do driver proprietário.",
          "**Esperar a mesma velocidade em todo lugar.** O README cita cerca de 4 minutos para uma imagem de 1 megapixel num M2 Pro de 16 GB."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Pessoas com uma NVIDIA de 12 GB ou um Mac com Apple Silicon de 16 GB ou mais** que querem editar fotos em privado, sem assinatura nem limite diário.",
          "**Entusiastas e pesquisadores** que conseguem trabalhar com uma licença de imagens não comercial.",
          "**Usuários que rodam agentes de IA localmente** e querem um editor de imagens que um agente possa chamar por MCP ou HTTP."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "O que é",
          "Escolha quando"
        ],
        "rows": [
          {
            "Ferramenta": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "O que é": "Ferramenta de imagens por nós, muitos modelos",
            "Escolha quando": "você quer controle total e montar os fluxos"
          },
          {
            "Ferramenta": "[Draw Things](/pt/power-local-llm/draw-things-review)",
            "O que é": "App de geração de imagens para Mac, iPhone e iPad",
            "Escolha quando": "você trabalha em dispositivos Apple, inclusive no celular"
          },
          {
            "Ferramenta": "[InvokeAI](/pt/power-local-llm/invokeai-review)",
            "O que é": "Estúdio de imagens de código aberto com tela",
            "Escolha quando": "você quer um estúdio com tela e vários modelos"
          }
        ],
        "note": "Confira preço, licença e plataformas na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Kokon é grátis?",
            "a": "O app é gratuito e de código aberto sob AGPL-3.0, sem limites de uso além do seu hardware. O modelo de imagens padrão tem licença própria, só não comercial; o criador aceita apoio pelo Ko-fi."
          },
          {
            "q": "Posso usar as imagens do Kokon comercialmente?",
            "a": "Com o modelo padrão não, segundo o README: o Qwen-Image 2.1 usa a Qwen Research License, que só permite pesquisa e avaliação. Para uso comercial, peça uma licença à equipe Qwen."
          },
          {
            "q": "Funciona em um Mac?",
            "a": "Sim, em beta, em Apple Silicon com macOS 15 ou posterior e 16 GB de memória ou mais; Macs Intel não são suportados. A versão para Mac não é notarizada pela Apple, então permita-a em Privacidade e Segurança."
          },
          {
            "q": "Funciona offline?",
            "a": "Depois da configuração, sim, segundo o site: o motor e cerca de 12 GB de modelos são baixados uma vez do GitHub e do Hugging Face, e depois a edição roda no seu computador. A verificação diária de atualizações pode ser desligada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Kokon é uma boa escolha para editar fotos com privacidade e um modelo local se a sua GPU der conta: pinte, descreva e a edição acontece na sua máquina. O modelo padrão permite só uso não comercial, Mac e Linux estão em beta e a instalação baixa cerca de 12 GB; para imagens comerciais, procure outra ferramenta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Kokon](https://kokon.app/), descrição, requisitos, privacidade e FAQ, lidos em 25 de dezembro de 2026.",
          "[Repositório do Kokon](https://github.com/GabrieleLozupone/kokon), README (requisitos, privacidade, FAQ, uso responsável, licença).",
          "[Versão 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 21 de dezembro de 2026.",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), linkada no FAQ do README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do ComfyUI](/pt/power-local-llm/comfyui-review), uma ferramenta de imagens por nós.",
          "[Análise do Draw Things](/pt/power-local-llm/draw-things-review), geração de imagens em dispositivos Apple.",
          "[Análise do InvokeAI](/pt/power-local-llm/invokeai-review), um estúdio de imagens de código aberto.",
          "[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "مراجعة Kokon: محرر صور محلي على بطاقتك الرسومية",
    "seoTitle": "مراجعة Kokon: محرر صور محلي على بطاقتك الرسومية",
    "intro": "Kokon تطبيق مجاني ومفتوح المصدر من المطوّر Gabriele Lozupone يحرّر الصور من وصف قصير على جهازك ([الموقع الرسمي](https://kokon.app/)). وبحسب صاحبه يجهّز مثبّت واحد نموذج الصور وتبقى صورك على جهازك. النموذج الافتراضي يسمح باستخدام الصور لأغراض غير تجارية فقط ([README](https://github.com/GabrieleLozupone/kokon)).",
    "metaDescription": "يحرّر Kokon الصور من منطقة مطلية وجملة واحدة على بطاقتك الرسومية، مجانًا وبمثبّت واحد. المتطلبات وخطوات الإعداد ورخصة الصور والبدائل المتاحة.",
    "twitterDescription": "مراجعة Kokon: اطلِ منطقة وصف التغيير فيحرّر النموذج على بطاقتك الرسومية الصورة. مجاني ومفتوح المصدر.",
    "audience": "من لديهم بطاقة رسومية حديثة أو جهاز Mac بمعالج Apple Silicon ويريدون تحرير الصور بذكاء اصطناعي محلي، ويحتاجون إلى معرفة المتطلبات وترخيص الصور وما يغادر الحاسوب.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Kokon",
    "targetKeywords": [
      "kokon",
      "مراجعة kokon",
      "kokon محرر صور بالذكاء الاصطناعي",
      "محرر صور محلي بالذكاء الاصطناعي",
      "بديل Nano Banana دون اتصال",
      "qwen-image محليًا",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**في Kokon تطلي منطقة من الصورة وتكتب التغيير المطلوب فينفّذه نموذج على جهازك، مجانًا وبمثبّت واحد.** Windows هو المنصة الأساسية، ونسختا Mac وLinux تجريبيتان، وصور نموذج Qwen-Image الافتراضي للاستخدام غير التجاري فقط.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحرّر Kokon الصور محليًا؟",
        "answer": "نعم بحسب صانعه: التحرير والمعرض وخادم MCP وواجهة API لا تتصل إلا بالعنوان 127.0.0.1، ويتصل التطبيق بالإنترنت لتنزيل النماذج عند أول تشغيل ولفحص اختياري يومي للتحديثات. لا حاجة إلى حساب.",
        "bullets": [
          "يحتاج إلى بطاقة رسومية من فئة 12 GB (من 6 إلى 8 GB تجريبية) أو جهاز Mac بمعالج Apple Silicon وذاكرة 16 GB أو أكثر.",
          "شيفرة التطبيق بترخيص AGPL-3.0؛ وصور النموذج الافتراضي غير تجارية فقط.",
          "ينزّل نحو 12 GB من النماذج عند أول تشغيل."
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
        "label": "قبل تثبيت Kokon",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Kokon؟",
        "anchor": "what-is-kokon"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد Kokon",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات المؤكدة من المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "Kokon تطبيق مكتبي مجاني ومفتوح المصدر يحرّر الصور من وصف مكتوب بنموذج صور محلي، دون حساب ودون رفع."
          },
          {
            "type": "plain-terms",
            "text": "تفتح صورة وتطلي المنطقة التي تريد تغييرها وتكتب ما يجب أن يظهر هناك، فيجري النموذج على بطاقتك الرسومية التعديل."
          }
        ],
        "items": [
          "الصيانة: [صدر](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) الإصدار 0.14.0 في 21 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "المحرك: stable-diffusion.cpp مع Qwen-Image 2.1 Turbo بحسب الموقع؛ ويكتب Qwen3-VL الوصف التفصيلي.",
          "الترخيص: الشيفرة بترخيص AGPL-3.0؛ ونموذج الصور الافتراضي بترخيص Qwen Research License غير التجاري.",
          "الصانع: مطوّر واحد هو Gabriele Lozupone؛ ولم يُذكر اسم شركة ولا بلد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Kokon عمليًا. تستند هذه المراجعة إلى موقع Kokon ومستودعه وملاحظات إصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Kokon",
        "content": [
          "**تحقق من ترخيص الصور وبطاقتك الرسومية قبل التثبيت؛ كلاهما يحدّ مما تحصل عليه.**"
        ],
        "items": [
          "الرخصة: بحسب [الأسئلة الشائعة في README](https://github.com/GabrieleLozupone/kokon) يسمح النموذج الافتراضي بالبحث والتقييم فقط، فلا تُستخدم صوره تجاريًا؛ ويتطلب ذلك رخصة من فريق Qwen.",
          "قيد: الهدف الرئيسي هو Windows؛ نسختا Mac (Apple Silicon وmacOS 15 أو أحدث) وLinux تجريبيتان، ونسخة Mac غير موثّقة من Apple فيحجبها macOS عند أول تشغيل.",
          "انتبه: توقّع نحو 12 GB من تنزيلات النماذج عند أول تشغيل، ونحو 15 GB من المساحة الحرة، وبطاقة رسومية من فئة 12 GB؛ والبطاقات من 6 إلى 8 GB تجريبية.",
          "البدائل: [ComfyUI](/ar/power-local-llm/comfyui-review) أو [Draw Things](/ar/power-local-llm/draw-things-review) أو [InvokeAI](/ar/power-local-llm/invokeai-review)، مقارنة أدناه."
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "ما هو Kokon؟",
        "content": [
          "**Kokon تطبيق مكتبي يحرّر الصور وينشئها من وصف: تطلي منطقة من الصورة وتكتب ما تريد، فيعيد نموذج محلي رسمها.** بحسب [الصفحة الرئيسية](https://kokon.app/) يشمل ذلك إزالة الأجسام وتغيير الألوان والملابس وتوسيع الصورة وتكبيرها، وتقسّم ميزة الطبقات الصورة إلى طبقات قابلة للتحرير للتصدير إلى PSD.",
          "يصفه الموقع بأنه بديل بسيط ومحلي لمحررات السحابة وللأدوات القائمة على العقد مثل ComfyUI. ويقول صانعه إنه بُني بمساعدة Claude Code وإنه مستقل عن مطوّري النماذج. الواجهة بسبع لغات، ويمكن كتابة الأوصاف بأي لغة. وفيه خادم MCP وواجهة HTTP API محلية، فيمكن لوكلاء الذكاء الاصطناعي على الحاسوب نفسه استدعاؤه."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليه",
        "content": [
          "**ينزَّل Kokon مجانًا من موقعه ومن GitHub؛ لا يوجد تطبيق للهاتف، لكن يمكن فتحه من متصفح هاتف على شبكتك.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[تنزيل Kokon](https://kokon.app/)، مثبّت، Windows 10 أو 11، دون صلاحيات المسؤول"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول": "[Releases](https://github.com/GabrieleLozupone/kokon/releases)، DMG، Apple Silicon، تجريبي، غير موثّق"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[Releases](https://github.com/GabrieleLozupone/kokon/releases)، ‏.deb و.rpm، ‏x86-64، تجريبي"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "[صورة Docker لبطاقات NVIDIA](https://github.com/GabrieleLozupone/kokon)، وضع الخادم"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[kokon.app](https://kokon.app/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon)، ‏AGPL-3.0"
          },
          {
            "الخيار": "الهاتف",
            "طريقة الحصول": "لا يوجد تطبيق متجر؛ يُفتح في متصفح هاتف على الشبكة نفسها"
          }
        ],
        "note": "أحدث إصدار هو [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0) الصادر في 21 ديسمبر 2026. ويذكر README مشكلة معروفة فيه: flash attention على بطاقات AMD RX 6000."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Kokon",
        "content": [
          "**يتبع الترتيب ملف README.**"
        ],
        "numberedItems": [
          "نزّل مثبّت نظامك من أحدث إصدار.",
          "Windows: شغّل ملف التثبيت دون صلاحيات مسؤول. Mac: اسحب Kokon إلى التطبيقات ثم اسمح به من إعدادات النظام، الخصوصية والأمن. Linux: ثبّت ملف .deb أو .rpm بمدير الحزم.",
          "في أول تشغيل راجع إعداد النموذج المقترح لبطاقتك ودعه ينزّل.",
          "اسحب صورة أو الصقها.",
          "اطلِ المنطقة وصف التغيير واضغط Enter."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج Kokon إلى بطاقة رسومية ذات ذاكرة كبيرة أو جهاز Mac حديث بمعالج Apple Silicon، ومساحة للنماذج.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 أو 11 مع بطاقة NVIDIA من فئة 12 GB؛ من 6 إلى 8 GB تجريبي"
          },
          {
            "البند": "AMD وIntel",
            "ما تقوله المصادر": "AMD وIntel بذاكرة 12 غيغابايت فأكثر عبر Vulkan، تجريبي"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple Silicon، وmacOS 15 أو أحدث، وذاكرة موحدة 16 GB أو أكثر، تجريبي؛ لا يدعم أجهزة Intel"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "ذاكرة نظام 16 GB أو أكثر"
          },
          {
            "البند": "مساحة القرص",
            "ما تقوله المصادر": "نحو 15 GB؛ وينزَّل نحو 12 GB من النماذج عند أول تشغيل"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "لتنزيلات الإعداد ولفحص يومي اختياري للتحديثات؛ لا للتحرير"
          }
        ],
        "note": "يذكر README نحو دقيقة لكل صورة جديدة بحجم ميغابكسل واحد على M2 Pro بمحرك Mac الخاص به؛ ويختلف الموقع وREADME قليلًا في الحد الأدنى للبطاقة التجريبية، فراجع الصفحة الحالية."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "الإعداد المسبق",
          "حجم التنزيل"
        ],
        "rows": [
          {
            "الإعداد المسبق": "8 غيغابايت (تجريبي)",
            "حجم التنزيل": "نحو 12 غيغابايت"
          },
          {
            "الإعداد المسبق": "من 12 إلى 24 غيغابايت",
            "حجم التنزيل": "نحو 12 غيغابايت"
          },
          {
            "الإعداد المسبق": "32 غيغابايت فأكثر",
            "حجم التنزيل": "نحو 16 غيغابايت"
          }
        ],
        "note": "المصدر: README. نموذج الصور هو Qwen-Image 2.1 Turbo ويساعد Qwen3-VL في صياغة الأوامر، ويمكن إعادة استخدام ملفات Qwen-Image 2.1 الموجودة لديك، من ComfyUI مثلًا."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**كل بند أدناه من الموقع أو من README.**"
        ],
        "items": [
          "**التحرير بالوصف.** تطلي منطقة وتكتب التغيير فتحصل على التعديل؛ ويحدّد «Select» جسمًا بنقرة واحدة.",
          "**Prompt+.** يحوّل Qwen3-VL كلمات قليلة بأي لغة إلى وصف تفصيلي وينظر إلى صورتك من أجل التعديل.",
          "**الطبقات.** يقسّم مختبر الطبقات الصورة إلى طبقات ويصدّرها إلى PSD.",
          "**إزالة الأجسام والتوسيع.** يمكن إزالة الأجسام وتوسيع الصورة وتكبيرها بأدوات التكبير المرفقة.",
          "**للوكلاء والهواتف.** خادم MCP وواجهة HTTP API محلية على 127.0.0.1، ووضع خادم يفتحه الهاتف في المتصفح على الشبكة نفسها.",
          "**وسم الذكاء الاصطناعي والوضع الخاص.** تحمل كل صورة بيانات IPTC وعلامة مائية غير مرئية تفيد بأنها صُنعت بالذكاء الاصطناعي؛ والوضع الخاص لا يحفظ معرضًا ولا ملفات ولا سجلًا."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**إزالة عنصر.** اطلِه واختر «Remove» دون حاجة إلى أمر نصي.",
          "**تغيير منطقة.** اطلِها واختر «Change» أو «Replace» واكتب المطلوب.",
          "**توسيع الصورة.** اسحب حوافها إلى الخارج.",
          "**من الهاتف.** فعّل Settings ثم Other devices واضبط كلمة مرور وامسح رمز QR."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [قسم الخصوصية في README](https://github.com/GabrieleLozupone/kokon#privacy) لا يجري Kokon سوى نوعين من الطلبات الشبكية.** الأول الإعداد: المحرك من github.com والنماذج من huggingface.co. والثاني فحص التحديثات مرة واحدة يوميًا على الأكثر، ويجلب ملفًا صغيرًا برقم أحدث إصدار ولا يرسل شيئًا عنك أو عن صورك؛ ويمكن إيقافه.",
          "بحسب الموقع تستخدم عمليات الإنشاء والتحرير والمعرض وخادم MCP وواجهة API العنوان 127.0.0.1 فقط. ويقول README إنه لا يوجد حساب ولا تتبّع. واستخدام Kokon من الهاتف يعني تشغيل وضع الخادم، ما يجعل التطبيق متاحًا على شبكتك المحلية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال صاحب التطبيق لا نتائج تدقيق. لا يضم الموقع صفحة خصوصية أو بيانات ناشر، ولا يذكر عنوانًا أو بلدًا."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**يمنع macOS التشغيل الأول.** نسخة Mac غير موثّقة من Apple، فاختر «الفتح على أي حال» من الخصوصية والأمن.",
          "**فتح الخادم على الإنترنت.** يطلب README ألا تفتح منفذ Kokon في الموجّه، واستخدم VPN مثل Tailscale.",
          "**غياب تعريف NVIDIA في Linux.** تحتاج بطاقات NVIDIA إلى التعريف الاحتكاري.",
          "**توقّع السرعة نفسها في كل مكان.** يذكر README نحو 4 دقائق لصورة بدقة 1 ميغابكسل على M2 Pro بذاكرة 16 غيغابايت."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب بطاقة NVIDIA بسعة 12 GB أو جهاز Mac بمعالج Apple Silicon وذاكرة 16 GB أو أكثر** ممن يريدون تحرير الصور بخصوصية دون اشتراك ودون حدود يومية.",
          "**الهواة والباحثون** القادرون على العمل بترخيص صور غير تجاري.",
          "**من يشغّلون وكلاء الذكاء الاصطناعي محليًا** ويريدون محرر صور يستدعيه الوكيل عبر MCP أو HTTP."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "ما هي",
          "اخترها عندما"
        ],
        "rows": [
          {
            "الأداة": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "ما هي": "أداة صور بالعقد، نماذج كثيرة",
            "اخترها عندما": "تريد تحكمًا كاملًا وبناء سير العمل بنفسك"
          },
          {
            "الأداة": "[Draw Things](/ar/power-local-llm/draw-things-review)",
            "ما هي": "تطبيق توليد صور لأجهزة Mac وiPhone وiPad",
            "اخترها عندما": "تعمل على أجهزة Apple ومنها الهاتف"
          },
          {
            "الأداة": "[InvokeAI](/ar/power-local-llm/invokeai-review)",
            "ما هي": "استوديو صور مفتوح المصدر بلوحة رسم",
            "اخترها عندما": "تريد استوديو بلوحة رسم ونماذج متعددة"
          }
        ],
        "note": "تحقّق من السعر والرخصة والمنصات الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Kokon مجاني؟",
            "a": "التطبيق مجاني ومفتوح المصدر بترخيص AGPL-3.0، دون حدود استخدام سوى عتادك. ولنموذج الصور الافتراضي ترخيص مستقل غير تجاري فقط؛ ويقبل الصانع الدعم عبر Ko-fi."
          },
          {
            "q": "هل يمكنني استخدام صور Kokon تجاريًا؟",
            "a": "ليس مع النموذج الافتراضي بحسب README: يخضع Qwen-Image 2.1 لترخيص Qwen Research License الذي يسمح بالبحث والتقييم فقط. للاستخدام التجاري اطلب ترخيصًا من فريق Qwen."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "نعم، تجريبيًا، على Apple Silicon مع macOS 15 أو أحدث وذاكرة 16 GB أو أكثر؛ ولا تُدعم أجهزة Intel. ونسخة Mac غير موثّقة من Apple، فاسمح بها من «الخصوصية والأمان»."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "بعد الإعداد نعم بحسب الموقع: ينزَّل المحرك ونحو 12 GB من النماذج مرة واحدة من GitHub وHugging Face، ثم يعمل التحرير على حاسوبك. ويمكن إيقاف فحص التحديثات اليومي."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Kokon خيار جيد لتحرير الصور بخصوصية بنموذج محلي إن كانت بطاقتك مناسبة: اطلِ وصف، ويجري التحرير على جهازك. النموذج الافتراضي للاستخدام غير التجاري فقط، وMac وLinux تجريبيان، والإعداد ينزّل نحو 12 غيغابايت، فمن يحتاج صورًا تجارية فليبحث عن أداة أخرى."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Kokon](https://kokon.app/)، وصف المنتج والمتطلبات والخصوصية والأسئلة الشائعة، قُرئ في 25 ديسمبر 2026.",
          "[مستودع Kokon](https://github.com/GabrieleLozupone/kokon)، ملف README (المتطلبات والخصوصية والأسئلة الشائعة والاستخدام المسؤول والترخيص).",
          "[الإصدار 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)، 21 ديسمبر 2026.",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE)، مرتبط من الأسئلة الشائعة في README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review)، أداة صور بالعقد.",
          "[مراجعة Draw Things](/ar/power-local-llm/draw-things-review)، توليد الصور على أجهزة Apple.",
          "[مراجعة InvokeAI](/ar/power-local-llm/invokeai-review)، استوديو صور مفتوح المصدر.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)، مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Image & Video Generation",
    "title": "Kokon 评测：用自己显卡运行的 AI 修图",
    "seoTitle": "Kokon 评测：用自己显卡运行的本地 AI 修图",
    "intro": "Kokon 是开发者 Gabriele Lozupone 制作的免费开源应用，在你自己的电脑上根据简短描述修改照片（[官方网站](https://kokon.app/)）。作者称，一个安装包即可配置图像模型，照片保留在本机。默认模型生成的图片仅限非商业使用（[README](https://github.com/GabrieleLozupone/kokon)）。",
    "metaDescription": "Kokon 根据涂抹区域和一句话在你自己的显卡上修改照片，免费且只需一个安装包。本文介绍硬件要求、安装步骤、图片许可以及可以对比的替代工具。",
    "twitterDescription": "Kokon 评测：涂出区域、描述修改，由你显卡上的模型完成修图。免费开源。",
    "audience": "拥有较新显卡或 Apple Silicon Mac、想用本地AI修图，并需要了解配置要求、图片许可和数据流向的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Kokon 评测",
    "targetKeywords": [
      "kokon",
      "kokon 评测",
      "kokon AI修图",
      "本地AI修图",
      "离线 Nano Banana 替代",
      "qwen-image 本地",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Kokon 让你在照片上涂出区域、输入想要的修改，由你自己电脑上的模型完成编辑，免费且只需一个安装包。** Windows 是主要平台，Mac 和 Linux 版本仍为测试版；默认 Qwen-Image 模型生成的图片仅限非商业使用。",
    "quickAnswerTop": {
      "zh": {
        "question": "Kokon 会在本地编辑照片吗？",
        "answer": "据开发者称是的：编辑、图库、MCP 服务器和 API 只与 127.0.0.1 通信，只有首次运行下载模型和可选的每日更新检查才会联网。无需账号。",
        "bullets": [
          "需要12 GB级显卡（6到8 GB为测试版），或16 GB及以上内存的 Apple Silicon Mac。",
          "应用代码采用 AGPL-3.0；默认模型生成的图片仅限非商业使用。",
          "首次运行会下载约12 GB的模型。"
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
        "label": "安装 Kokon 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Kokon 是什么？",
        "anchor": "what-is-kokon"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Kokon",
        "anchor": "setup"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
            "text": "Kokon 是一款免费开源的桌面应用，用本地图像模型按输入的文字描述编辑照片，无需账号，也无需上传。"
          },
          {
            "type": "plain-terms",
            "text": "打开照片，涂出想修改的区域，输入那里应该出现什么，显卡上的模型就会完成编辑。"
          }
        ],
        "items": [
          "维护：0.14.0版于2026年12月21日[发布](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)，因此无需“项目停更”警告。",
          "引擎：据网站介绍为 stable-diffusion.cpp 加 Qwen-Image 2.1 Turbo；详细提示词由 Qwen3-VL 撰写。",
          "许可：代码为 AGPL-3.0；默认图像模型为 Qwen Research License，仅限非商业。",
          "开发者：个人开发者 Gabriele Lozupone，未注明公司名称或国家。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实测过 Kokon。本文依据 Kokon 官网、代码仓库和发布说明。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Kokon 之前",
        "content": [
          "**安装前请先核对图片许可和你的显卡，两者都会限制你能得到的结果。**"
        ],
        "items": [
          "许可：[README 常见问题](https://github.com/GabrieleLozupone/kokon)称默认模型只允许研究和评估，因此生成的图片不能商用；商用需要向 Qwen 团队取得许可。",
          "限制：主要面向 Windows；Mac（Apple Silicon，macOS 15或更高）和 Linux 为测试版，Mac 版未经 Apple 公证，首次启动时 macOS 会拦截。",
          "注意：首次运行约需下载12 GB模型，另需约15 GB可用磁盘和12 GB级显卡；6到8 GB显卡为测试版。",
          "替代方案：[ComfyUI](/zh/power-local-llm/comfyui-review)、[Draw Things](/zh/power-local-llm/draw-things-review)或[InvokeAI](/zh/power-local-llm/invokeai-review)，见下方对比。"
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "Kokon 是什么？",
        "content": [
          "**Kokon 是一款桌面应用，按文字描述编辑和生成图像：你在照片上涂出一块区域，输入想要的效果，本地模型就会重新绘制。** 据[首页](https://kokon.app/zh-hans/)介绍，它支持移除物体、更改颜色和服装、扩展图像和放大，图层功能可把图像拆成可编辑的图层并导出为 PSD。",
          "网站把它描述为云端编辑器和 ComfyUI 等节点式工具之外的简单本地选择。开发者表示借助 Claude Code 制作，与各模型厂商无关。界面提供七种语言，提示词可用任何语言书写。它带有 MCP 服务器和本地 HTTP API，同一台电脑上的AI智能体可以调用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Kokon 可从网站和 GitHub 免费下载；没有手机应用，但可在同一网络的手机浏览器中打开。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取途径": "[下载 Kokon](https://kokon.app/zh-hans/)，安装程序，Windows 10或11，无需管理员权限"
          },
          {
            "项目": "Mac",
            "获取途径": "[Releases](https://github.com/GabrieleLozupone/kokon/releases)，DMG，Apple Silicon，测试版，未公证"
          },
          {
            "项目": "Linux",
            "获取途径": "[Releases](https://github.com/GabrieleLozupone/kokon/releases)，.deb 和 .rpm，x86-64，测试版"
          },
          {
            "项目": "Docker",
            "获取途径": "[NVIDIA 版 Docker 镜像](https://github.com/GabrieleLozupone/kokon)，服务器模式"
          },
          {
            "项目": "官方网站",
            "获取途径": "[kokon.app](https://kokon.app/zh-hans/)"
          },
          {
            "项目": "源代码",
            "获取途径": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon)，AGPL-3.0"
          },
          {
            "项目": "手机",
            "获取途径": "无商店应用；在同一网络的手机浏览器中打开"
          }
        ],
        "note": "最新版本是2026年12月21日发布的[0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)。README 列出该版本的一个已知问题：AMD RX 6000 显卡上的 flash attention。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Kokon",
        "content": [
          "**顺序依照 README。**"
        ],
        "numberedItems": [
          "从最新发布版下载适合你系统的安装包。",
          "Windows：运行安装文件，无需管理员权限。Mac：把 Kokon 拖入“应用程序”，再到系统设置的“隐私与安全性”中允许运行。Linux：用包管理器安装 .deb 或 .rpm。",
          "首次启动时确认为你显卡推荐的模型预设，并等待下载完成。",
          "拖入或粘贴一张照片。",
          "涂出区域、描述修改，按回车。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**Kokon 需要大显存显卡或较新的 Apple Silicon Mac，并需要为模型预留空间。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "来源说明": "Windows 10或11，NVIDIA 显卡，12 GB级；6到8 GB为测试版"
          },
          {
            "项目": "AMD 和 Intel",
            "来源说明": "AMD 和 Intel 12GB 及以上，经 Vulkan，测试版"
          },
          {
            "项目": "Mac",
            "来源说明": "Apple Silicon，macOS 15或更高，统一内存16 GB及以上，测试版；不支持 Intel Mac"
          },
          {
            "项目": "内存",
            "来源说明": "系统内存16 GB及以上"
          },
          {
            "项目": "磁盘空间",
            "来源说明": "约15 GB；首次运行下载约12 GB模型"
          },
          {
            "项目": "互联网",
            "来源说明": "用于安装下载和可选的每日更新检查；编辑时不需要"
          }
        ],
        "note": "README 称，在 M2 Pro 上使用自带的 Mac 引擎，生成一张新的100万像素图片约需一分钟；测试版的显卡下限在网站和 README 中略有差异，请查看最新页面。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "预设",
          "下载量"
        ],
        "rows": [
          {
            "预设": "8GB（测试版）",
            "下载量": "约 12GB"
          },
          {
            "预设": "12GB 至 24GB",
            "下载量": "约 12GB"
          },
          {
            "预设": "32GB 及以上",
            "下载量": "约 16GB"
          }
        ],
        "note": "来源：README。图像模型为 Qwen-Image 2.1 Turbo，提示词由 Qwen3-VL 辅助；已有的 Qwen-Image 2.1 文件（例如 ComfyUI 中的）可以复用。"
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下每一项都来自官网或 README。**"
        ],
        "items": [
          "**按描述编辑。** 涂出区域，输入修改内容即可得到编辑结果；“选择”可一键选中物体。",
          "**Prompt+。** Qwen3-VL 把任意语言的几个词变成详细提示词，并查看你的照片以辅助编辑。",
          "**图层。** 图层功能把图像拆成图层，并导出为 PSD。",
          "**移除物体与扩展。** 可移除物体、扩展图像，并用内置放大工具放大。",
          "**面向智能体和手机。** 127.0.0.1 上的 MCP 服务器和本地 HTTP API，以及可在同一网络的手机浏览器中打开的服务器模式。",
          "**AI标识与隐私模式。** 每张图片都带有 IPTC 元数据和不可见水印，表明由AI生成；隐私模式不保存图库、文件或历史记录。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**移除物体。** 涂抹后选择“Remove”，无需提示词。",
          "**修改局部。** 涂抹后选择“Change”或“Replace”，输入想要的内容，支持中文提示词。",
          "**扩展照片。** 向外拖动照片边缘。",
          "**用手机访问。** 在 Settings 的 Other devices 中开启，设置密码并扫描二维码。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 [README 隐私部分](https://github.com/GabrieleLozupone/kokon#privacy)，Kokon 只发出两类网络请求。** 一类是安装设置：从 github.com 获取引擎，从 huggingface.co 获取模型。另一类是每天最多一次的更新检查，只获取包含最新版本号的小文件，不发送任何关于你或你的图片的信息，可以关闭。",
          "据网站介绍，创建、编辑、图库、MCP 服务器和 API 只使用 127.0.0.1。README 称没有账号，也没有遥测。要在手机上使用 Kokon，需要开启服务器模式，这会让应用在你的本地网络中可被访问。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是作者的说法，并非审计结果。网站没有隐私政策页面或版权声明页，也未写明公司地址或国家。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**macOS 阻止首次启动。** Mac 版未经公证，请在“隐私与安全性”中选择“仍要打开”。",
          "**把服务器暴露到公网。** README 要求不要在路由器上开放 Kokon 端口，请使用 Tailscale 等 VPN。",
          "**Linux 缺少 NVIDIA 驱动。** NVIDIA 显卡需要官方专有驱动。",
          "**以为各处速度一样。** README 给出的数据是 16GB 的 M2 Pro 生成 1 百万像素图片约需 4 分钟。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有12 GB NVIDIA 显卡或16 GB及以上 Apple Silicon Mac 的用户**，希望不订阅、无每日限额、私密地修图。",
          "**能接受非商业图片许可的爱好者和研究人员。**",
          "**在本地运行AI智能体的用户**，想要一个智能体可通过 MCP 或 HTTP 调用的图像编辑器。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "定位",
          "适用场景"
        ],
        "rows": [
          {
            "工具": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "定位": "节点式图像工具，支持多种模型",
            "适用场景": "想完全掌控并自己搭建工作流时"
          },
          {
            "工具": "[Draw Things](/zh/power-local-llm/draw-things-review)",
            "定位": "适用于 Mac、iPhone 和 iPad 的图像生成应用",
            "适用场景": "在 Apple 设备（含手机）上使用时"
          },
          {
            "工具": "[InvokeAI](/zh/power-local-llm/invokeai-review)",
            "定位": "带画布的开源图像工作室",
            "适用场景": "想要带画布、支持多种模型的工作室时"
          }
        ],
        "note": "请在各项目自己的页面查看当前价格、许可和支持平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Kokon 免费吗？",
            "a": "应用免费开源，采用 AGPL-3.0，除硬件外没有使用次数限制。默认图像模型另有许可，仅限非商业；开发者接受通过 Ko-fi 的支持。"
          },
          {
            "q": "可以商用 Kokon 生成的图片吗？",
            "a": "据 README，默认模型不可以：Qwen-Image 2.1 采用 Qwen Research License，只允许研究和评估。商用请向 Qwen 团队申请许可。"
          },
          {
            "q": "能在 Mac 上运行吗？",
            "a": "可以，为测试版，需要 Apple Silicon、macOS 15或更高和16 GB及以上内存；不支持 Intel Mac。Mac 版未经 Apple 公证，请在“隐私与安全性”中允许打开。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "据网站介绍，设置完成后可以：引擎和约12 GB模型从 GitHub 和 Hugging Face 一次性下载，之后编辑在你的电脑上运行。每日更新检查可以关闭。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "只要显卡合适，Kokon 就是用本地模型私密修图的好选择：涂抹、描述，编辑在你自己的电脑上完成。默认模型仅限非商业使用，Mac 和 Linux 为测试版，首次需下载约 12GB；需要商用图片的话请另选工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Kokon 网站](https://kokon.app/zh-hans/)，产品介绍、配置要求、隐私和常见问题，阅读于2026年12月25日。",
          "[Kokon 代码仓库](https://github.com/GabrieleLozupone/kokon)，README（配置要求、隐私、常见问题、负责任使用、许可）。",
          "[0.14.0版本](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)，2026年12月21日。",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE)，README 常见问题中链接。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[ComfyUI 评测](/zh/power-local-llm/comfyui-review)，节点式图像工具。",
          "[Draw Things 评测](/zh/power-local-llm/draw-things-review)，Apple 设备上的图像生成。",
          "[InvokeAI 评测](/zh/power-local-llm/invokeai-review)，开源图像工作室。",
          "[本地AI软件目录](/zh/directory)，更多本地AI工具。"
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
    "theme": "Image & Video Generation",
    "title": "Kokon 리뷰: 내 GPU에서 돌리는 AI 사진 편집",
    "seoTitle": "Kokon 리뷰: 내 GPU에서 돌리는 AI 사진 편집",
    "intro": "Kokon은 개발자 Gabriele Lozupone가 만든 무료 오픈소스 앱으로, 짧은 설명으로 내 컴퓨터에서 사진을 편집합니다([공식 사이트](https://kokon.app/)). 제작자에 따르면 설치 파일 하나가 이미지 모델을 준비하며 사진은 내 컴퓨터에 남습니다. 기본 모델로 만든 이미지는 비상업적 용도로만 쓸 수 있습니다([README](https://github.com/GabrieleLozupone/kokon)).",
    "metaDescription": "Kokon은 칠한 영역과 한 문장으로 내 GPU에서 사진을 편집합니다. 무료이며 설치 파일 하나. 요구 사양, 설치 방법, 이미지 라이선스, 대안을 정리했습니다.",
    "twitterDescription": "Kokon 리뷰: 영역을 칠하고 변경을 설명하면 내 GPU의 모델이 사진을 편집합니다. 무료 오픈소스.",
    "audience": "최신 GPU나 Apple Silicon Mac으로 로컬 AI 사진 편집을 해 보고 싶고, 요구 사양과 이미지 라이선스, 외부로 나가는 데이터를 알아야 하는 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Kokon 리뷰",
    "targetKeywords": [
      "kokon",
      "kokon 리뷰",
      "kokon AI 사진 편집",
      "로컬 AI 사진 편집",
      "오프라인 Nano Banana 대안",
      "qwen-image 로컬",
      "kokon mcp"
    ],
    "current_models_mentioned": [
      "Qwen-Image 2.1 Turbo",
      "Qwen3-VL"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Kokon은 사진의 영역을 칠하고 원하는 변경을 입력하면 내 컴퓨터의 모델이 편집해 주는 무료 앱이며, 설치 파일 하나로 시작합니다.** Windows가 주 플랫폼이고 Mac과 Linux 빌드는 베타이며, 기본 Qwen-Image 모델의 이미지는 비상업용만 가능합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Kokon은 사진을 로컬에서 편집합니까?",
        "answer": "제작자에 따르면 그렇습니다. 편집, 갤러리, MCP 서버, API는 127.0.0.1하고만 통신하고, 첫 실행 때 모델을 내려받을 때와 선택 사항인 하루 한 번의 업데이트 확인 때만 인터넷에 연결합니다. 계정은 필요 없습니다.",
        "bullets": [
          "12GB급 GPU(6~8GB는 베타) 또는 16GB 이상의 Apple Silicon Mac이 필요합니다.",
          "앱 코드는 AGPL-3.0이며, 기본 모델의 이미지는 비상업용만 가능합니다.",
          "첫 실행 때 약 12GB의 모델을 내려받습니다."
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
        "label": "Kokon을 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Kokon이란?",
        "anchor": "what-is-kokon"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "Kokon 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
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
            "text": "Kokon은 입력한 글 설명에 따라 로컬 이미지 모델로 사진을 편집하는 무료 오픈소스 데스크톱 앱이며, 계정도 업로드도 필요 없습니다."
          },
          {
            "type": "plain-terms",
            "text": "사진을 열고 바꾸고 싶은 영역을 칠한 뒤 무엇이 있어야 하는지 입력하면, 그래픽카드의 모델이 편집을 수행합니다."
          }
        ],
        "items": [
          "유지보수: 0.14.0 버전이 2026년 12월 21일에 [공개](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)되어 방치 프로젝트 경고는 해당되지 않습니다.",
          "엔진: 사이트에 따르면 stable-diffusion.cpp와 Qwen-Image 2.1 Turbo이며, 상세 프롬프트는 Qwen3-VL이 작성합니다.",
          "라이선스: 코드는 AGPL-3.0이고, 기본 이미지 모델은 비상업용인 Qwen Research License입니다.",
          "제작자: 개인 개발자 Gabriele Lozupone이며 회사 이름이나 국가는 밝혀져 있지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Kokon을 직접 테스트하지 않았습니다. 이 리뷰는 Kokon 웹사이트, 저장소, 릴리스 노트를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kokon을 설치하기 전에",
        "content": [
          "**설치 전에 이미지 라이선스와 그래픽카드를 확인하세요. 둘 다 얻을 수 있는 결과를 제한합니다.**"
        ],
        "items": [
          "라이선스: [README FAQ](https://github.com/GabrieleLozupone/kokon)에 따르면 기본 모델은 연구와 평가만 허용하므로 생성한 이미지는 상업적으로 쓸 수 없으며, 상업적 이용에는 Qwen 팀의 라이선스가 필요합니다.",
          "제한: 주 대상은 Windows이며 Mac(Apple Silicon, macOS 15 이상)과 Linux는 베타입니다. Mac 버전은 Apple 공증을 받지 않아 처음 실행할 때 macOS가 차단합니다.",
          "주의: 첫 실행 때 약 12GB의 모델 다운로드, 약 15GB의 여유 디스크 공간, 12GB급 GPU가 필요하며 6~8GB 카드는 베타입니다.",
          "대안: [ComfyUI](/ko/power-local-llm/comfyui-review), [Draw Things](/ko/power-local-llm/draw-things-review), [InvokeAI](/ko/power-local-llm/invokeai-review)를 아래에서 비교합니다."
        ]
      },
      "overview": {
        "id": "what-is-kokon",
        "title": "Kokon이란?",
        "content": [
          "**Kokon은 글 설명으로 이미지를 편집하고 만드는 데스크톱 앱입니다. 사진의 영역을 칠하고 원하는 내용을 입력하면 로컬 모델이 다시 그려 줍니다.** [첫 화면](https://kokon.app/)에 따르면 물체 제거, 색상과 옷 변경, 이미지 확장, 확대를 지원하고, 레이어 기능은 이미지를 편집 가능한 레이어로 나눠 PSD로 내보냅니다.",
          "사이트는 클라우드 편집기와 ComfyUI 같은 노드형 도구의 대안으로 간단한 로컬 도구라고 소개합니다. 제작자는 Claude Code의 도움으로 만들었고 모델 제작사와는 무관하다고 밝힙니다. 화면은 영어, 이탈리아어, 스페인어, 프랑스어, 러시아어, 중국어 간체와 번체의 7개 언어이고 한국어 화면은 사이트 목록에 없지만, 프롬프트는 한국어를 포함해 어떤 언어로든 쓸 수 있습니다. MCP 서버와 로컬 HTTP API가 있어 같은 컴퓨터의 AI 에이전트가 호출할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Kokon은 사이트와 GitHub에서 무료로 내려받습니다. 휴대폰 앱은 없지만 같은 네트워크의 휴대폰 브라우저에서 열 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "[Kokon 내려받기](https://kokon.app/), 설치 파일, Windows 10 또는 11, 관리자 권한 불필요"
          },
          {
            "항목": "Mac",
            "받는 방법": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), DMG, Apple Silicon, 베타, 공증 없음"
          },
          {
            "항목": "Linux",
            "받는 방법": "[Releases](https://github.com/GabrieleLozupone/kokon/releases), .deb와 .rpm, x86-64, 베타"
          },
          {
            "항목": "Docker",
            "받는 방법": "[NVIDIA용 Docker 이미지](https://github.com/GabrieleLozupone/kokon), 서버 모드"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[kokon.app](https://kokon.app/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GabrieleLozupone/kokon](https://github.com/GabrieleLozupone/kokon), AGPL-3.0"
          },
          {
            "항목": "휴대폰",
            "받는 방법": "스토어 앱 없음, 같은 네트워크의 휴대폰 브라우저에서 열기"
          }
        ],
        "note": "최신 버전은 2026년 12월 21일에 공개된 [0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0)입니다. README는 이 버전의 알려진 문제로 AMD RX 6000 카드의 flash attention을 적었습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Kokon 설치 방법",
        "content": [
          "**순서는 README를 따릅니다.**"
        ],
        "numberedItems": [
          "최신 릴리스에서 내 운영체제용 설치 파일을 받습니다.",
          "Windows: 설치 파일을 실행합니다. 관리자 권한은 필요 없습니다. Mac: Kokon을 응용 프로그램으로 옮긴 뒤 시스템 설정의 개인정보 보호 및 보안에서 허용합니다. Linux: 패키지 관리자로 .deb 또는 .rpm을 설치합니다.",
          "첫 실행에서 GPU에 맞게 추천된 모델 프리셋을 확인하고 내려받습니다.",
          "사진을 끌어다 놓거나 붙여 넣습니다.",
          "영역을 칠하고 변경 내용을 입력한 뒤 Enter를 누릅니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**Kokon에는 메모리가 큰 그래픽카드 또는 최신 Apple Silicon Mac과 모델용 저장 공간이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처 내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "출처 내용": "NVIDIA GPU가 있는 Windows 10 또는 11, 12GB급, 6~8GB는 베타"
          },
          {
            "항목": "AMD와 Intel",
            "출처 내용": "AMD·Intel 12GB 이상, Vulkan 사용, 베타"
          },
          {
            "항목": "Mac",
            "출처 내용": "Apple Silicon, macOS 15 이상, 통합 메모리 16GB 이상, 베타, Intel Mac 미지원"
          },
          {
            "항목": "메모리",
            "출처 내용": "시스템 RAM 16GB 이상"
          },
          {
            "항목": "디스크 공간",
            "출처 내용": "약 15GB, 첫 실행 때 약 12GB 모델 다운로드"
          },
          {
            "항목": "인터넷",
            "출처 내용": "설치 다운로드와 선택 사항인 하루 한 번의 업데이트 확인용, 편집에는 불필요"
          }
        ],
        "note": "README에 따르면 자체 Mac 엔진을 쓰는 M2 Pro에서 1메가픽셀 새 이미지 한 장에 약 1분이 걸립니다. 베타 GPU 하한은 사이트와 README가 조금 다르므로 최신 페이지를 확인하세요."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "프리셋",
          "다운로드 용량"
        ],
        "rows": [
          {
            "프리셋": "8GB(베타)",
            "다운로드 용량": "약 12GB"
          },
          {
            "프리셋": "12GB~24GB",
            "다운로드 용량": "약 12GB"
          },
          {
            "프리셋": "32GB 이상",
            "다운로드 용량": "약 16GB"
          }
        ],
        "note": "출처: README. 이미지 모델은 Qwen-Image 2.1 Turbo이고 프롬프트는 Qwen3-VL이 돕습니다. ComfyUI 등에 이미 있는 Qwen-Image 2.1 파일도 재사용할 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 웹사이트나 README에 있는 내용입니다.**"
        ],
        "items": [
          "**설명으로 편집.** 영역을 칠하고 바꿀 내용을 입력하면 편집됩니다. 선택 기능은 클릭 한 번으로 물체를 고릅니다.",
          "**Prompt+.** Qwen3-VL이 어떤 언어든 몇 단어를 상세 프롬프트로 바꾸고 편집을 위해 사진을 살펴봅니다.",
          "**레이어.** 레이어 기능이 이미지를 레이어로 나눠 PSD로 내보냅니다.",
          "**물체 제거와 확장.** 물체를 지우고 이미지를 확장하며 내장 업스케일러로 확대합니다.",
          "**에이전트와 휴대폰용.** 127.0.0.1의 MCP 서버와 로컬 HTTP API, 같은 네트워크의 휴대폰이 브라우저로 여는 서버 모드가 있습니다.",
          "**AI 표시와 비공개 모드.** 모든 이미지에 AI로 만들었음을 알리는 IPTC 메타데이터와 보이지 않는 워터마크가 들어갑니다. 비공개 모드는 갤러리, 파일, 기록을 저장하지 않습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**물체 지우기.** 칠하고 \"Remove\"를 고릅니다. 프롬프트는 필요 없습니다.",
          "**일부 바꾸기.** 칠하고 \"Change\"나 \"Replace\"를 고른 뒤 원하는 내용을 입력합니다. 한국어 프롬프트도 쓸 수 있습니다.",
          "**사진 확장.** 가장자리를 바깥으로 끕니다.",
          "**휴대폰에서 사용.** Settings의 Other devices를 켜고 비밀번호를 설정한 뒤 QR 코드를 스캔합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[README 개인정보 항목](https://github.com/GabrieleLozupone/kokon#privacy)에 따르면 Kokon의 네트워크 요청은 두 종류뿐입니다.** 하나는 설정 단계로, github.com에서 엔진을, huggingface.co에서 모델을 받습니다. 다른 하나는 하루 한 번 이하의 업데이트 확인으로, 최신 버전 번호가 든 작은 파일만 가져오며 사용자나 이미지에 대한 정보는 보내지 않습니다. 끌 수 있습니다.",
          "사이트에 따르면 생성, 편집, 갤러리, MCP 서버, API는 127.0.0.1만 사용합니다. README는 계정도 원격 측정도 없다고 합니다. 휴대폰에서 쓰려면 서버 모드를 켜야 하며, 그러면 앱이 로컬 네트워크에서 접근 가능해집니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작자의 설명이며 감사 결과가 아닙니다. 사이트에는 개인정보 처리방침이나 운영자 정보 페이지가 없고 주소나 국가도 밝히지 않습니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**macOS가 첫 실행을 차단합니다.** Mac 빌드는 공증되지 않았으므로 개인정보 보호 및 보안에서 \"그래도 열기\"를 고르세요.",
          "**서버를 인터넷에 여는 것.** README는 공유기에서 Kokon 포트를 열지 말라고 합니다. Tailscale 같은 VPN을 쓰세요.",
          "**Linux에 NVIDIA 드라이버가 없는 경우.** NVIDIA 카드는 전용 드라이버가 필요합니다.",
          "**어디서나 같은 속도를 기대하는 것.** README는 16GB M2 Pro에서 1메가픽셀 이미지에 약 4분이 걸린다고 합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**12GB NVIDIA 카드나 16GB 이상 Apple Silicon Mac이 있는 사용자**로, 구독이나 일일 한도 없이 사진을 비공개로 편집하려는 분.",
          "**비상업용 이미지 라이선스 범위에서 쓸 수 있는 취미 사용자와 연구자.**",
          "**AI 에이전트를 로컬로 돌리며** MCP나 HTTP로 호출할 수 있는 이미지 편집기를 원하는 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "도구",
          "무엇인가",
          "선택할 때"
        ],
        "rows": [
          {
            "도구": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "무엇인가": "노드형 이미지 도구, 다양한 모델",
            "선택할 때": "완전한 제어와 워크플로 직접 구성을 원할 때"
          },
          {
            "도구": "[Draw Things](/ko/power-local-llm/draw-things-review)",
            "무엇인가": "Mac, iPhone, iPad용 이미지 생성 앱",
            "선택할 때": "휴대폰을 포함한 Apple 기기에서 쓸 때"
          },
          {
            "도구": "[InvokeAI](/ko/power-local-llm/invokeai-review)",
            "무엇인가": "캔버스가 있는 오픈소스 이미지 스튜디오",
            "선택할 때": "캔버스형에 여러 모델을 쓰는 스튜디오가 필요할 때"
          }
        ],
        "note": "현재 가격, 라이선스, 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Kokon은 무료입니까?",
            "a": "앱은 AGPL-3.0의 무료 오픈소스이며 하드웨어 외에는 사용 한도가 없습니다. 기본 이미지 모델은 별도 라이선스이며 비상업용만 가능합니다. 제작자는 Ko-fi 후원을 받습니다."
          },
          {
            "q": "Kokon 이미지를 상업적으로 써도 됩니까?",
            "a": "README에 따르면 기본 모델로는 안 됩니다. Qwen-Image 2.1은 연구와 평가만 허용하는 Qwen Research License입니다. 상업적 사용은 Qwen 팀에 라이선스를 문의하세요."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "네, 베타로 Apple Silicon에서 macOS 15 이상, 메모리 16GB 이상이 필요하며 Intel Mac은 지원하지 않습니다. Mac 버전은 Apple 공증을 받지 않았으므로 개인정보 보호 및 보안에서 허용하세요."
          },
          {
            "q": "오프라인으로 쓸 수 있습니까?",
            "a": "사이트에 따르면 설정 후에는 가능합니다. 엔진과 약 12GB 모델을 GitHub와 Hugging Face에서 한 번 내려받으면 편집은 내 컴퓨터에서 실행됩니다. 하루 한 번의 업데이트 확인은 끌 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "알맞은 GPU가 있다면 Kokon은 로컬 모델로 사진을 비공개로 편집하기에 좋은 선택입니다. 칠하고 설명하면 편집은 내 컴퓨터에서 이뤄집니다. 기본 모델은 비상업용만 가능하고 Mac과 Linux는 베타이며 설치 시 약 12GB를 내려받으므로, 상업용 이미지가 필요하면 다른 도구를 고르세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Kokon 사이트](https://kokon.app/), 제품 설명, 요구 사양, 개인정보, FAQ. 2026년 12월 25일에 확인.",
          "[Kokon 저장소](https://github.com/GabrieleLozupone/kokon), README(요구 사양, 개인정보, FAQ, 책임 있는 사용, 라이선스).",
          "[릴리스 0.14.0](https://github.com/GabrieleLozupone/kokon/releases/tag/v0.14.0), 2026년 12월 21일.",
          "[Qwen Research License](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE), README FAQ에서 링크."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review), 노드형 이미지 도구.",
          "[Draw Things 리뷰](/ko/power-local-llm/draw-things-review), Apple 기기의 이미지 생성.",
          "[InvokeAI 리뷰](/ko/power-local-llm/invokeai-review), 오픈소스 이미지 스튜디오.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory), 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
