// LTX Desktop Review
// Slug: ltx-desktop-review
// Companion to: comfyui-review, stableswarmui-review
// Sources read 2026-12-25 (no hands-on testing): repository, docs, licence, ltx.io, privacy policy.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "originalSource": "https://ltx.io/ltx-desktop",
    "nugget": {
      "angle": "redo just part of a clip with Retake",
      "fact": "Retake regenerates a selected part of an existing clip in the local app.",
      "sourceUrl": "https://github.com/Lightricks/LTX-Desktop/blob/main/README.md",
      "readDate": "2027-01-01"
    },
    "title": "LTX Desktop Review: Local AI Video With Clip Retakes",
    "seoTitle": "LTX Desktop Review: Local AI Video With Clip Retakes",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop) is an open-source video generation app from Lightricks, the company behind the LTX models. This review covers version [1.3.5](https://github.com/Lightricks/LTX-Desktop/releases), released on 24 December 2026.",
    "metaDescription": "Redo one part of a clip with Retake instead of the whole video. LTX Desktop is free and open source; setup, GPU and Mac needs, and privacy settings.",
    "twitterDescription": "LTX Desktop: free local AI video with Retake for fixing one part of a clip. Setup, hardware and privacy settings.",
    "audience": "Video creators deciding whether their computer and privacy needs fit local video generation.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LTX Desktop review",
    "targetKeywords": [
      "LTX Desktop review",
      "ltx desktop",
      "ltx desktop requirements",
      "ltx desktop mac",
      "ltx local video generation",
      "ltx desktop privacy"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**LTX Desktop can regenerate just one selected part of a clip with its Retake tool, on your own NVIDIA GPU or Apple Silicon Mac.** The app is free and open source; prompts leave the machine only when you use an optional cloud feature such as API text encoding.",
    "quickAnswerTop": {
      "en": {
        "question": "What can LTX Desktop do that saves you a full re-render?",
        "answer": "Its Retake tool regenerates a selected part of an existing clip, and Extend adds frames before or after it. Both belong to the local app; video generation runs on your own hardware, while optional cloud features send data out.",
        "bullets": [
          "Free, open-source app (Apache 2.0).",
          "Gemini and fal features are optional.",
          "Anonymous analytics is on by default."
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
        "label": "Before You Install LTX Desktop",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LTX Desktop?",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Setup",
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
        "label": "Features in the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "LTX Desktop is a free desktop app that creates and edits video from text, images or audio with LTX models."
          },
          {
            "type": "plain-terms",
            "text": "You install it, download the models, type what you want to see, and your own graphics chip renders the clip."
          }
        ],
        "items": [
          "Maintenance: version 1.3.5 was released on 24 December 2026, so no stale-project warning applies.",
          "Status: the project calls it beta.",
          "Licence: the app is Apache 2.0; model weights have their own terms.",
          "Maker: Lightricks Ltd., Jerusalem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, documentation and website. PromptQuorum has not installed or tested LTX Desktop."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LTX Desktop",
        "content": "**Set the privacy options and check your hardware before downloading models.**",
        "items": [
          "**Text encoding.** The [setup guide](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) offers the free LTX API, which it recommends, or a local text encoder. Choose the local one to keep prompts on your machine.",
          "**Cloud features.** The [privacy notes](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) say prompts and media are sent to the service when you use an API-backed feature.",
          "**Analytics.** Anonymous usage data is collected by default; the [telemetry page](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explains how to turn it off.",
          "**Model licence.** The [LTX-2 licence](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) requires a paid licence from organisations with annual revenue of 10 million US dollars or more, and restricts use in competing products.",
          "**Remote access.** The [design document](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) shows plain HTTP on the local network, so switch Remote on only on a network you trust.",
          "**Alternatives.** For node-based workflows and other models, see the table below."
        ],
        "note": "This is not legal advice."
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "What Is LTX Desktop?",
        "content": [
          "**LTX Desktop offers text, image and audio to video, plus retake, extend and video-to-video tools.** Jobs run through a queue and results land in an asset library.",
          "An assistant can queue jobs for you with either the Gemini API or a local Qwen model, and a remote mode lets a phone on the same network use the app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Installers are on GitHub for Windows, macOS and Linux.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Download",
            "Details": "[Latest release](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "Option": "Price",
            "Details": "App free; LTX API video generation is paid"
          },
          {
            "Option": "Model access",
            "Details": "Hugging Face sign-in for the gated 2.5 weights"
          },
          {
            "Option": "Website",
            "Details": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub repository](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[LTX privacy policy](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "Packaged installs check GitHub for updates automatically; this can be turned off."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up LTX Desktop",
        "content": [
          "**Install, sign in to Hugging Face, decide how text is encoded, then download models.**"
        ],
        "numberedItems": [
          "Download the installer for Windows, macOS or Linux from the [latest release](https://github.com/Lightricks/LTX-Desktop/releases/latest) and install it.",
          "On the first-run Setup screen, sign in to Hugging Face and accept the terms of the gated LTX 2.5 weights.",
          "Decide on text encoding: add a free LTX API key, or skip it and download the local text encoder in Settings > Models, then select it in Settings > General > Text encoding.",
          "Choose the models and the models folder; plan for 100 GB or more of free disk space.",
          "Tick “Opt out of basic analytics” if you do not want usage data sent.",
          "Open Text to Video or Image to Video and queue a first clip."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Local generation needs a strong GPU or a large-memory Mac, and at least 100 GB of free disk.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What the sources say": "NVIDIA GPU, 24 GB VRAM or more recommended, 64 GB RAM recommended"
          },
          {
            "Item": "Linux",
            "What the sources say": "NVIDIA GPU, 24 GB VRAM or more recommended, 32 GB RAM"
          },
          {
            "Item": "Mac",
            "What the sources say": "macOS 26, Apple Silicon; 32 GB advertised minimum, 48 GB for every job"
          },
          {
            "Item": "Disk",
            "What the sources say": "100 GB or more; up to 160 GB with add-ons"
          }
        ],
        "note": "Smaller cards run longer clips in parts: per the project, a 16 GB card does Fast 720p at 20 seconds in 2 parts and 1080p at 10 seconds in 3."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Model",
          "Where it runs"
        ],
        "rows": [
          {
            "Model": "LTX 2.5 Fast (default)",
            "Where it runs": "Locally, runs every tool"
          },
          {
            "Model": "LTX 2.3 Fast",
            "Where it runs": "Locally, previous generation"
          },
          {
            "Model": "LTX 2.5 Pro and 2.3 Pro",
            "Where it runs": "API only"
          },
          {
            "Model": "Text encoder",
            "Where it runs": "Local download or free LTX API"
          },
          {
            "Model": "Assistant",
            "Where it runs": "Local Qwen 3.5 9B or the Gemini API"
          },
          {
            "Model": "Prompt enhancement",
            "Where it runs": "Local Gemma or Qwen, or a cloud provider"
          }
        ],
        "note": "See the [models guide](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md) for gated models and custom LoRAs."
      },
      "features": {
        "id": "key-features",
        "title": "Features in the Sources",
        "content": [
          "**As listed by the project.**"
        ],
        "items": [
          "**Text, image and audio to video** with local models.",
          "**Retake and extend** for existing clips.",
          "**LoRA styles and video-to-video effects.**",
          "**Assistant** that queues jobs, with a local model option.",
          "**Remote access** from a browser on the local network."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Fix one moment.** Open Retake, select the part of the clip to regenerate and queue it.",
          "**Make a shot longer.** Extend adds frames before or after a clip.",
          "**Animate a still.** Image to Video takes a start frame and, optionally, an end frame.",
          "**Change the look.** IC-LoRA tools offer effects such as Day to Night, Deblur and Colorization.",
          "**Ask the Assistant.** The README example: “four 5-second clips of a puffin, claymation style”."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Creators** with a high-end NVIDIA card who want video without a fee per render.",
          "**Mac users** with 32 GB of memory or more on macOS 26.",
          "**Not for** laptops with small graphics memory or for Intel Macs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Looking for Pro locally.** LTX 2.5 Pro and 2.3 Pro are API only.",
          "**Skipping the Hugging Face terms.** The 2.5 weights are gated.",
          "**Using the API route for private prompts.** Pick the local text encoder to keep them on your machine.",
          "**Too little disk space.** Models need 100 GB or more, up to 160 GB with add-ons.",
          "**Expecting local generation on macOS 14 or 15.** It needs macOS 26.",
          "**User report, Mac:** one [open issue](https://github.com/Lightricks/LTX-Desktop/issues/186) describes colored noise in 10-second image-to-video clips on an M2 Max with version 1.3.1, while 5 seconds worked."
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
            "App": "[ComfyUI](/power-local-llm/comfyui-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Node-based workflows for many image and video models"
          },
          {
            "App": "[SwarmUI](/power-local-llm/stableswarmui-review)",
            "Platforms": "Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Web interface over ComfyUI with simpler controls"
          }
        ],
        "note": "Compare current terms on each project’s page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LTX Desktop free?",
            "a": "The app is free and open source. Video generation through the LTX API is paid, and large organisations need a paid model licence."
          },
          {
            "q": "Does it run on a Mac?",
            "a": "Local generation needs Apple Silicon and macOS 26. Macs with less memory and Intel Macs are limited to cloud features or cannot generate locally."
          },
          {
            "q": "Is an API key required?",
            "a": "No. The documentation says an LTX API key is optional; without it, download the local text encoder."
          },
          {
            "q": "Is LTX Desktop safe to install?",
            "a": "It is an open-source app published by Lightricks, and generation runs on your own hardware. Download it only from the [official releases](https://github.com/Lightricks/LTX-Desktop/releases/latest). Check three settings or habits: choose the local text encoder for private prompts, turn off analytics if you prefer, and use Remote only on a trusted network."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LTX Desktop is worth a look if you have the hardware and want video generation in one app without setting up node graphs. Choose the local text encoder, switch off analytics if you prefer, and read the model licence before commercial work. With a small GPU, look at other options first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LTX Desktop repository](https://github.com/Lightricks/LTX-Desktop): README, setup, privacy and telemetry documents, read 25 December 2026.",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) and [releases](https://github.com/Lightricks/LTX-Desktop/releases), read 25 December 2026.",
          "[Product page](https://ltx.io/ltx-desktop) and [privacy policy](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ComfyUI Review](/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/power-local-llm/stableswarmui-review)",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LTX Desktop Review: Local AI Video With Clip Retakes",
      "description": "Redo one part of a clip with Retake instead of the whole video. LTX Desktop is free and open source; setup, GPU and Mac needs, and privacy settings.",
      "url": "https://www.promptquorum.com/power-local-llm/ltx-desktop-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Video creators evaluating local video generation"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LTX Desktop"
        },
        {
          "@type": "Thing",
          "name": "Local video generation"
        },
        {
          "@type": "Thing",
          "name": "Lightricks"
        },
        {
          "@type": "Thing",
          "name": "LTX models"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ltx-desktop-review"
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
          "name": "LTX Desktop Review",
          "item": "https://www.promptquorum.com/power-local-llm/ltx-desktop-review"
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
    "title": "LTX Desktop Review: Lokale KI-Videos mit Clip-Retake",
    "seoTitle": "LTX Desktop Review: Lokale KI-Videos mit Clip-Retake",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop) ist eine quelloffene App zur Videoerzeugung von Lightricks, dem Unternehmen hinter den LTX-Modellen. Diese Rezension behandelt Version [1.3.5](https://github.com/Lightricks/LTX-Desktop/releases) vom 24. Dezember 2026.",
    "metaDescription": "Mit Retake nur einen Teil eines Clips neu erzeugen statt alles. LTX Desktop ist kostenlos und quelloffen: Einrichtung, GPU, Mac und Datenschutz.",
    "twitterDescription": "LTX Desktop: kostenlose lokale KI-Videos, mit Retake für einzelne Clip-Teile. Einrichtung, Hardware und Datenschutz.",
    "audience": "Videoschaffende, die prüfen, ob Rechner und Datenschutzbedarf zur lokalen Videoerzeugung passen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LTX Desktop Review",
    "targetKeywords": [
      "LTX Desktop Review",
      "ltx desktop",
      "ltx desktop anforderungen",
      "ltx desktop mac",
      "ltx video lokal erzeugen",
      "ltx desktop datenschutz"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**LTX Desktop kann mit dem Werkzeug Retake nur einen ausgewählten Teil eines Clips neu erzeugen, auf Ihrer eigenen NVIDIA-GPU oder einem Mac mit Apple Silicon.** Die App ist kostenlos und quelloffen; Prompts verlassen den Rechner nur, wenn Sie eine optionale Cloud-Funktion wie die Textkodierung über die API nutzen.",
    "quickAnswerTop": {
      "de": {
        "question": "Wie erspart LTX Desktop ein komplettes Neu-Rendern?",
        "answer": "Retake erzeugt einen ausgewählten Teil eines vorhandenen Clips neu, Extend fügt davor oder danach Frames an. Die Videoerzeugung läuft auf Ihrer Hardware; optionale Cloud-Funktionen senden Daten nach außen.",
        "bullets": [
          "Kostenlose, quelloffene App (Apache 2.0).",
          "Gemini- und fal-Funktionen sind optional.",
          "Anonyme Nutzungsstatistik ist standardmäßig aktiv."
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
        "label": "Bevor Sie LTX Desktop installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LTX Desktop?",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung",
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
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "LTX Desktop ist eine kostenlose Desktop-App, die mit LTX-Modellen Videos aus Text, Bildern oder Audio erstellt und bearbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie, laden die Modelle, beschreiben die Szene, und Ihr eigener Grafikchip rechnet den Clip."
          }
        ],
        "items": [
          "Pflege: Version 1.3.5 erschien am 24. Dezember 2026; eine Veraltet-Warnung gilt nicht.",
          "Status: Das Projekt nennt sie Beta.",
          "Lizenz: Die App steht unter Apache 2.0; für die Modellgewichte gelten eigene Bedingungen.",
          "Hersteller: Lightricks Ltd., Jerusalem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Website. PromptQuorum hat LTX Desktop weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie LTX Desktop installieren",
        "content": "**Stellen Sie den Datenschutz ein und prüfen Sie die Hardware, bevor Sie Modelle laden.**",
        "items": [
          "**Textkodierung.** Die [Einrichtungsanleitung](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) bietet die kostenlose LTX-API an, die sie empfiehlt, oder einen lokalen Encoder. Wählen Sie den lokalen, damit Prompts auf dem Rechner bleiben.",
          "**Cloud-Funktionen.** Laut [Datenschutzhinweisen](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) werden Prompts und Medien an den Dienst gesendet, wenn Sie eine API-Funktion nutzen.",
          "**Analysedaten.** Anonyme Nutzungsdaten werden standardmäßig erhoben; die [Telemetrie-Seite](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) erklärt das Abschalten.",
          "**Modelllizenz.** Die [LTX-2-Lizenz](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) verlangt von Organisationen mit mindestens 10 Millionen US-Dollar Jahresumsatz eine bezahlte Lizenz und beschränkt den Einsatz in konkurrierenden Produkten.",
          "**Fernzugriff.** Das [Entwurfsdokument](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) zeigt unverschlüsseltes HTTP im lokalen Netz; schalten Sie Remote nur in einem vertrauenswürdigen Netz ein.",
          "**Alternativen.** Für Knoten-Workflows und andere Modelle siehe die Tabelle unten."
        ],
        "note": "Keine Rechtsberatung."
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "Was ist LTX Desktop?",
        "content": [
          "**LTX Desktop bietet Text, Bild und Audio zu Video sowie Retake, Verlängern und Video-zu-Video-Werkzeuge.** Aufträge laufen in einer Warteschlange, Ergebnisse landen in einer Mediathek.",
          "Ein Assistent kann Aufträge mit der Gemini-API oder einem lokalen Qwen-Modell einreihen; im Remote-Modus nutzt ein Smartphone im selben Netz die App."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installationsdateien für Windows, macOS und Linux liegen auf GitHub.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Download",
            "Details": "[Neuestes Release](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "Option": "Preis",
            "Details": "App kostenlos; Videoerzeugung über die LTX-API kostet Geld"
          },
          {
            "Option": "Modellzugang",
            "Details": "Hugging-Face-Anmeldung für die geschützten 2.5-Gewichte"
          },
          {
            "Option": "Website",
            "Details": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub-Repository](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "Option": "Datenschutz",
            "Details": "[LTX-Datenschutzerklärung](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "Installierte Versionen suchen automatisch auf GitHub nach Updates; das lässt sich abschalten."
      },
      "setup": {
        "id": "setup",
        "title": "LTX Desktop einrichten",
        "content": [
          "**Installieren, bei Hugging Face anmelden, Textkodierung festlegen, dann Modelle laden.**"
        ],
        "numberedItems": [
          "Laden Sie den Installer für Windows, macOS oder Linux aus dem [neuesten Release](https://github.com/Lightricks/LTX-Desktop/releases/latest) und installieren Sie ihn.",
          "Melden Sie sich im Einrichtungsbildschirm bei Hugging Face an und akzeptieren Sie die Bedingungen der zugangsbeschränkten LTX-2.5-Gewichte.",
          "Textkodierung festlegen: kostenlosen LTX-API-Schlüssel eintragen, oder den lokalen Textencoder unter Settings > Models laden und unter Settings > General > Text encoding auswählen.",
          "Modelle und Modellordner wählen; planen Sie mindestens 100 GB freien Speicher ein.",
          "Setzen Sie „Opt out of basic analytics“, wenn keine Nutzungsdaten gesendet werden sollen.",
          "Text to Video oder Image to Video öffnen und den ersten Clip in die Warteschlange stellen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Lokale Erzeugung braucht eine starke GPU oder einen Mac mit viel Speicher und mindestens 100 GB freien Platz.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Laut Quellen": "NVIDIA-GPU, empfohlen ab 24 GB VRAM und 64 GB RAM"
          },
          {
            "Punkt": "Linux",
            "Laut Quellen": "NVIDIA-GPU, empfohlen ab 24 GB VRAM, 32 GB RAM"
          },
          {
            "Punkt": "Mac",
            "Laut Quellen": "macOS 26, Apple Silicon; ab 32 GB beworben, 48 GB für alle Aufgaben"
          },
          {
            "Punkt": "Speicherplatz",
            "Laut Quellen": "100 GB oder mehr; mit Zusätzen bis 160 GB"
          }
        ],
        "note": "Kleinere Karten rechnen längere Clips in Teilen: Laut Projekt schafft eine 16-GB-Karte Fast 720p mit 20 Sekunden in 2 Teilen und 1080p mit 10 Sekunden in 3."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Modell",
          "Wo es läuft"
        ],
        "rows": [
          {
            "Modell": "LTX 2.5 Fast (Standard)",
            "Wo es läuft": "Lokal, alle Werkzeuge"
          },
          {
            "Modell": "LTX 2.3 Fast",
            "Wo es läuft": "Lokal, Vorgängergeneration"
          },
          {
            "Modell": "LTX 2.5 Pro und 2.3 Pro",
            "Wo es läuft": "Nur über die API"
          },
          {
            "Modell": "Textencoder",
            "Wo es läuft": "Lokaler Download oder kostenlose LTX-API"
          },
          {
            "Modell": "Assistant",
            "Wo es läuft": "Lokales Qwen 3.5 9B oder Gemini-API"
          },
          {
            "Modell": "Prompt-Verbesserung",
            "Wo es läuft": "Lokal Gemma oder Qwen, oder Cloud-Anbieter"
          }
        ],
        "note": "Zu zugangsbeschränkten Modellen und eigenen LoRAs siehe die [Modellanleitung](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md)."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Laut Projekt.**"
        ],
        "items": [
          "**Text, Bild und Audio zu Video** mit lokalen Modellen.",
          "**Retake und Verlängern** für vorhandene Clips.",
          "**LoRA-Stile und Video-zu-Video-Effekte.**",
          "**Assistent**, der Aufträge einreiht, auch mit lokalem Modell.",
          "**Fernzugriff** per Browser im lokalen Netz."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Einen Moment reparieren.** Retake öffnen, den Abschnitt markieren und neu erzeugen lassen.",
          "**Eine Einstellung verlängern.** Extend fügt Frames davor oder danach an.",
          "**Ein Standbild animieren.** Image to Video nimmt ein Startbild und optional ein Endbild.",
          "**Den Look ändern.** IC-LoRA-Werkzeuge bieten Effekte wie Day to Night, Deblur und Colorization.",
          "**Den Assistant fragen.** Beispiel aus dem README: „four 5-second clips of a puffin, claymation style“."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Kreative** mit starker NVIDIA-Karte, die ohne Gebühr je Rendering arbeiten wollen.",
          "**Mac-Nutzer** ab 32 GB Speicher unter macOS 26.",
          "**Nicht geeignet** für Laptops mit wenig Grafikspeicher und für Intel-Macs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Pro lokal suchen.** LTX 2.5 Pro und 2.3 Pro gibt es nur über die API.",
          "**Hugging-Face-Bedingungen überspringen.** Die 2.5-Gewichte sind zugangsbeschränkt.",
          "**Private Prompts über die API schicken.** Wählen Sie den lokalen Textencoder, damit sie auf dem Rechner bleiben.",
          "**Zu wenig Speicherplatz.** Die Modelle brauchen mindestens 100 GB, mit Zusätzen bis zu 160 GB.",
          "**Lokale Erzeugung unter macOS 14 oder 15 erwarten.** Nötig ist macOS 26.",
          "**Nutzerbericht, Mac:** Ein [offenes Issue](https://github.com/Lightricks/LTX-Desktop/issues/186) beschreibt farbiges Rauschen bei 10-Sekunden-Clips aus Bildern auf einem M2 Max mit Version 1.3.1; 5 Sekunden funktionierten."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Knotenbasierte Workflows für viele Bild- und Videomodelle"
          },
          {
            "App": "[SwarmUI](/de/power-local-llm/stableswarmui-review)",
            "Plattformen": "Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Weboberfläche über ComfyUI mit einfacheren Reglern"
          }
        ],
        "note": "Vergleichen Sie die Bedingungen auf den Projektseiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist LTX Desktop kostenlos?",
            "a": "Die App ist kostenlos und quelloffen. Videoerzeugung über die LTX-API kostet Geld, und große Organisationen brauchen eine bezahlte Modelllizenz."
          },
          {
            "q": "Läuft es auf dem Mac?",
            "a": "Lokale Erzeugung braucht Apple Silicon und macOS 26. Macs mit wenig Speicher und Intel-Macs sind auf Cloud-Funktionen beschränkt oder können nicht lokal erzeugen."
          },
          {
            "q": "Ist ein API-Schlüssel nötig?",
            "a": "Nein. Laut Dokumentation ist der LTX-Schlüssel optional; ohne ihn laden Sie den lokalen Text-Encoder."
          },
          {
            "q": "Ist die Installation von LTX Desktop sicher?",
            "a": "Es ist eine quelloffene App von Lightricks, und die Erzeugung läuft auf Ihrer Hardware. Laden Sie sie nur aus den [offiziellen Releases](https://github.com/Lightricks/LTX-Desktop/releases/latest). Beachten Sie drei Punkte: lokalen Textencoder für private Prompts wählen, Statistik bei Bedarf abschalten und Remote nur in vertrauenswürdigen Netzen nutzen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LTX Desktop lohnt einen Blick, wenn die Hardware passt und Sie Videoerzeugung in einer App ohne Knotengraphen wollen. Wählen Sie den lokalen Text-Encoder, schalten Sie bei Bedarf die Analysedaten ab und lesen Sie vor kommerzieller Arbeit die Modelllizenz. Mit kleiner GPU prüfen Sie besser zuerst andere Wege."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LTX-Desktop-Repository](https://github.com/Lightricks/LTX-Desktop): README, Einrichtung, Datenschutz und Telemetrie, gelesen am 25. Dezember 2026.",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) und [Releases](https://github.com/Lightricks/LTX-Desktop/releases), gelesen am 25. Dezember 2026.",
          "[Produktseite](https://ltx.io/ltx-desktop) und [Datenschutzerklärung](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[ComfyUI Review](/de/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/de/power-local-llm/stableswarmui-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    "title": "Avis LTX Desktop : vidéo IA locale avec retouche de clip",
    "seoTitle": "Avis LTX Desktop : vidéo IA locale avec retouche de clip",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop) est une application open source de génération vidéo de Lightricks, l’éditeur des modèles LTX. Cet avis porte sur la version [1.3.5](https://github.com/Lightricks/LTX-Desktop/releases), publiée le 24 décembre 2026.",
    "metaDescription": "Avec Retake, refaites une seule partie d’un clip au lieu de toute la vidéo. LTX Desktop est gratuit et open source : installation, GPU, Mac, réglages.",
    "twitterDescription": "LTX Desktop : vidéo IA locale et gratuite, Retake pour corriger une partie d’un clip. Installation, matériel, réglages.",
    "audience": "Créateurs vidéo qui vérifient si leur machine et leurs exigences de confidentialité conviennent à la génération locale.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis LTX Desktop",
    "targetKeywords": [
      "avis LTX Desktop",
      "ltx desktop",
      "ltx desktop configuration",
      "ltx desktop mac",
      "génération vidéo locale ltx",
      "ltx desktop confidentialité"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Avec l’outil Retake, LTX Desktop peut régénérer une seule partie choisie d’un clip, sur votre GPU NVIDIA ou un Mac Apple Silicon.** L’application est gratuite et open source ; vos prompts ne quittent la machine que si vous utilisez une fonction cloud facultative, comme l’encodage de texte par API.",
    "quickAnswerTop": {
      "fr": {
        "question": "Comment LTX Desktop évite-t-il de tout régénérer ?",
        "answer": "Retake régénère une partie choisie d’un clip existant et Extend ajoute des images avant ou après. La génération vidéo tourne sur votre matériel ; les fonctions cloud facultatives envoient des données à l’extérieur.",
        "bullets": [
          "Application gratuite et open source (Apache 2.0).",
          "Les fonctions Gemini et fal sont facultatives.",
          "La mesure d’usage anonyme est activée par défaut."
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
        "label": "Avant d’installer LTX Desktop",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LTX Desktop ?",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Installation",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions selon les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "LTX Desktop est une application gratuite qui crée et modifie des vidéos à partir de texte, d’images ou d’audio avec les modèles LTX."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez, téléchargez les modèles, décrivez la scène, et votre puce graphique calcule le clip."
          }
        ],
        "items": [
          "Maintenance : la version 1.3.5 date du 24 décembre 2026 ; aucun avertissement d’inactivité.",
          "Statut : le projet la dit en bêta.",
          "Licence : application sous Apache 2.0 ; les poids ont leurs propres conditions.",
          "Éditeur : Lightricks Ltd., Jérusalem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le dépôt, la documentation et le site. PromptQuorum n’a ni installé ni testé LTX Desktop."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LTX Desktop",
        "content": "**Réglez la confidentialité et vérifiez le matériel avant de télécharger les modèles.**",
        "items": [
          "**Encodage du texte.** Le [guide d’installation](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) propose l’API LTX gratuite, qu’il recommande, ou un encodeur local. Choisissez le local pour garder les prompts sur la machine.",
          "**Fonctions cloud.** Les [notes de confidentialité](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) indiquent que prompts et médias sont envoyés au service pour toute fonction par API.",
          "**Analyse.** Des données d’usage anonymes sont collectées par défaut ; la [page télémétrie](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explique la désactivation.",
          "**Licence du modèle.** La [licence LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) impose une licence payante aux organisations d’au moins 10 millions de dollars US de revenu annuel et limite l’usage dans des produits concurrents.",
          "**Accès distant.** Le [document de conception](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) montre du HTTP non chiffré sur le réseau local : n’activez Remote que sur un réseau de confiance.",
          "**Alternatives.** Pour des flux en nœuds et d’autres modèles, voir le tableau."
        ],
        "note": "Ceci n’est pas un conseil juridique."
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "Qu’est-ce que LTX Desktop ?",
        "content": [
          "**LTX Desktop propose texte, image et audio vers vidéo, plus retake, extension et outils vidéo vers vidéo.** Les tâches passent par une file et les résultats vont dans une bibliothèque.",
          "Un assistant peut planifier les tâches avec l’API Gemini ou un modèle Qwen local, et un mode distant permet à un téléphone du même réseau d’utiliser l’application."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Les installateurs Windows, macOS et Linux sont sur GitHub.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Téléchargement",
            "Détails": "[Dernière version](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "Option": "Prix",
            "Détails": "Application gratuite ; génération via l’API LTX payante"
          },
          {
            "Option": "Accès aux modèles",
            "Détails": "Connexion Hugging Face pour les poids 2.5 à accès restreint"
          },
          {
            "Option": "Site",
            "Détails": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "Option": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[Politique de confidentialité LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "Les versions installées cherchent les mises à jour sur GitHub ; c’est désactivable."
      },
      "setup": {
        "id": "setup",
        "title": "Installer LTX Desktop",
        "content": [
          "**Installez, connectez-vous à Hugging Face, choisissez l’encodage du texte, puis téléchargez les modèles.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur Windows, macOS ou Linux depuis la [dernière version](https://github.com/Lightricks/LTX-Desktop/releases/latest) et installez-le.",
          "Dans l’écran de configuration, connectez-vous à Hugging Face et acceptez les conditions des poids LTX 2.5 à accès restreint.",
          "Encodage du texte : ajoutez une clé API LTX gratuite, ou téléchargez l’encodeur local dans Settings > Models puis choisissez-le dans Settings > General > Text encoding.",
          "Choisissez les modèles et leur dossier ; prévoyez au moins 100 Go libres.",
          "Cochez « Opt out of basic analytics » si vous ne voulez pas envoyer de données d’usage.",
          "Ouvrez Text to Video ou Image to Video et mettez un premier clip en file."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**La génération locale exige un GPU puissant ou un Mac bien doté en mémoire, et au moins 100 Go libres.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Selon les sources": "GPU NVIDIA, 24 Go de VRAM ou plus recommandés, 64 Go de RAM"
          },
          {
            "Élément": "Linux",
            "Selon les sources": "GPU NVIDIA, 24 Go de VRAM ou plus recommandés, 32 Go de RAM"
          },
          {
            "Élément": "Mac",
            "Selon les sources": "macOS 26, Apple Silicon ; 32 Go annoncés, 48 Go pour tout faire"
          },
          {
            "Élément": "Disque",
            "Selon les sources": "100 Go ou plus ; jusqu’à 160 Go avec les extensions"
          }
        ],
        "note": "Les cartes plus petites calculent les clips longs en plusieurs parties : selon le projet, une carte 16 Go traite Fast 720p sur 20 secondes en 2 parties et 1080p sur 10 secondes en 3."
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Modèle",
          "Où il tourne"
        ],
        "rows": [
          {
            "Modèle": "LTX 2.5 Fast (par défaut)",
            "Où il tourne": "En local, tous les outils"
          },
          {
            "Modèle": "LTX 2.3 Fast",
            "Où il tourne": "En local, génération précédente"
          },
          {
            "Modèle": "LTX 2.5 Pro et 2.3 Pro",
            "Où il tourne": "API uniquement"
          },
          {
            "Modèle": "Encodeur de texte",
            "Où il tourne": "Téléchargement local ou API LTX gratuite"
          },
          {
            "Modèle": "Assistant",
            "Où il tourne": "Qwen 3.5 9B local ou API Gemini"
          },
          {
            "Modèle": "Amélioration de prompt",
            "Où il tourne": "Gemma ou Qwen local, ou un fournisseur cloud"
          }
        ],
        "note": "Voir le [guide des modèles](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md) pour les modèles restreints et vos LoRA."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon les sources",
        "content": [
          "**Selon le projet.**"
        ],
        "items": [
          "**Texte, image et audio vers vidéo** avec des modèles locaux.",
          "**Retake et extension** de clips existants.",
          "**Styles LoRA et effets vidéo vers vidéo.**",
          "**Assistant** qui planifie les tâches, avec option locale.",
          "**Accès à distance** par navigateur sur le réseau local."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Corriger un instant.** Ouvrez Retake, sélectionnez le passage à régénérer et mettez-le en file.",
          "**Allonger un plan.** Extend ajoute des images avant ou après le clip.",
          "**Animer une image fixe.** Image to Video prend une image de début et, au choix, une image de fin.",
          "**Changer l’ambiance.** Les outils IC-LoRA offrent des effets comme Day to Night, Deblur et Colorization.",
          "**Demander à l’Assistant.** Exemple du README : « four 5-second clips of a puffin, claymation style »."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Créateurs** avec une carte NVIDIA haut de gamme voulant créer sans frais par rendu.",
          "**Utilisateurs de Mac** avec au moins 32 Go sous macOS 26.",
          "**Pas adapté** aux portables à faible mémoire graphique ni aux Mac Intel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Chercher Pro en local.** LTX 2.5 Pro et 2.3 Pro n’existent que par API.",
          "**Ignorer les conditions Hugging Face.** Les poids 2.5 sont à accès restreint.",
          "**Envoyer des prompts privés par l’API.** Choisissez l’encodeur local pour les garder sur la machine.",
          "**Manquer d’espace disque.** Les modèles demandent au moins 100 Go, jusqu’à 160 Go avec les compléments.",
          "**Attendre la génération locale sous macOS 14 ou 15.** Il faut macOS 26.",
          "**Signalement d’utilisateur, Mac :** un [ticket ouvert](https://github.com/Lightricks/LTX-Desktop/issues/186) décrit un bruit coloré sur des clips de 10 secondes issus d’images avec un M2 Max en version 1.3.1 ; 5 secondes fonctionnaient."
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
            "Application": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence clé": "Flux en nœuds pour de nombreux modèles image et vidéo"
          },
          {
            "Application": "[SwarmUI](/fr/power-local-llm/stableswarmui-review)",
            "Plateformes": "Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Interface web sur ComfyUI avec réglages plus simples"
          }
        ],
        "note": "Comparez les conditions sur les pages des projets."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LTX Desktop est-il gratuit ?",
            "a": "L’application est gratuite et open source. La génération via l’API LTX est payante, et les grandes organisations ont besoin d’une licence de modèle payante."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "La génération locale exige Apple Silicon et macOS 26. Les Mac à faible mémoire et les Mac Intel se limitent au cloud ou ne génèrent pas en local."
          },
          {
            "q": "Faut-il une clé API ?",
            "a": "Non. La documentation dit la clé LTX facultative ; sans elle, téléchargez l’encodeur de texte local."
          },
          {
            "q": "Est-il sûr d’installer LTX Desktop ?",
            "a": "C’est une application open source publiée par Lightricks, et la génération tourne sur votre matériel. Téléchargez-la uniquement depuis les [versions officielles](https://github.com/Lightricks/LTX-Desktop/releases/latest). Trois points à vérifier : encodeur local pour les prompts privés, statistiques désactivées si vous préférez, et Remote seulement sur un réseau de confiance."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LTX Desktop mérite l’essai si votre matériel suit et si vous voulez la vidéo dans une seule application, sans graphes de nœuds. Choisissez l’encodeur local, coupez l’analyse si vous le souhaitez et lisez la licence du modèle avant tout usage commercial. Avec un petit GPU, regardez d’abord ailleurs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt LTX Desktop](https://github.com/Lightricks/LTX-Desktop) : README, installation, confidentialité et télémétrie, consultés le 25 décembre 2026.",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) et [versions](https://github.com/Lightricks/LTX-Desktop/releases), consultées le 25 décembre 2026.",
          "[Page produit](https://ltx.io/ltx-desktop) et [politique de confidentialité](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), consultées le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[ComfyUI Review](/fr/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/fr/power-local-llm/stableswarmui-review)",
          "[Répertoire des logiciels LLM locaux](/fr/directory)"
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
    "title": "LTX Desktop reseña: vídeo IA local con retoque de clips",
    "seoTitle": "LTX Desktop reseña: vídeo IA local con retoque de clips",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop) es una app de código abierto para generar vídeo de Lightricks, la empresa de los modelos LTX. Esta reseña cubre la versión [1.3.5](https://github.com/Lightricks/LTX-Desktop/releases), publicada el 24 de diciembre de 2026.",
    "metaDescription": "Con Retake rehaces solo una parte de un clip, no todo el vídeo. LTX Desktop es gratis y de código abierto: instalación, GPU, Mac y privacidad.",
    "twitterDescription": "LTX Desktop: vídeo IA local y gratis, con Retake para corregir una parte del clip. Instalación, hardware y privacidad.",
    "audience": "Creadores de vídeo que valoran si su equipo y su privacidad encajan con la generación local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis LTX Desktop",
    "targetKeywords": [
      "análisis LTX Desktop",
      "ltx desktop",
      "ltx desktop requisitos",
      "ltx desktop mac",
      "generar vídeo local ltx",
      "ltx desktop privacidad"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Con la herramienta Retake, LTX Desktop puede regenerar solo una parte elegida de un clip, en tu GPU NVIDIA o en un Mac con Apple Silicon.** La app es gratuita y de código abierto; tus prompts solo salen del equipo si usas una función en la nube opcional, como la codificación de texto por API.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cómo evita LTX Desktop volver a renderizar todo?",
        "answer": "Retake regenera una parte elegida de un clip existente y Extend añade fotogramas antes o después. La generación de vídeo se ejecuta en tu hardware; las funciones en la nube opcionales envían datos fuera.",
        "bullets": [
          "App gratuita y de código abierto (Apache 2.0).",
          "Las funciones de Gemini y fal son opcionales.",
          "La analítica anónima está activada por defecto."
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
        "label": "Antes de instalar LTX Desktop",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LTX Desktop?",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Instalación",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones según las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "LTX Desktop es una app gratuita que crea y edita vídeo a partir de texto, imágenes o audio con modelos LTX."
          },
          {
            "type": "plain-terms",
            "text": "La instalas, descargas los modelos, describes la escena y tu propio chip gráfico genera el clip."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.3.5 salió el 24 de diciembre de 2026; no hay aviso de inactividad.",
          "Estado: el proyecto la considera beta.",
          "Licencia: la app es Apache 2.0; los pesos tienen condiciones propias.",
          "Fabricante: Lightricks Ltd., Jerusalén."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y la web. PromptQuorum no ha instalado ni probado LTX Desktop."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LTX Desktop",
        "content": "**Ajusta la privacidad y revisa tu hardware antes de descargar modelos.**",
        "items": [
          "**Codificación de texto.** La [guía de instalación](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) ofrece la API gratuita de LTX, que recomienda, o un codificador local. Elige el local para que los prompts no salgan.",
          "**Funciones en la nube.** Las [notas de privacidad](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) indican que prompts y archivos se envían al servicio al usar una función por API.",
          "**Analítica.** Se recogen datos de uso anónimos por defecto; la [página de telemetría](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explica cómo desactivarlo.",
          "**Licencia del modelo.** La [licencia LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) exige licencia de pago a organizaciones con ingresos anuales de 10 millones de dólares estadounidenses o más y limita su uso en productos competidores.",
          "**Acceso remoto.** El [documento de diseño](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) muestra HTTP sin cifrar en la red local: activa Remote solo en una red de confianza.",
          "**Alternativas.** Para flujos por nodos y otros modelos, mira la tabla."
        ],
        "note": "No es asesoramiento legal."
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "¿Qué es LTX Desktop?",
        "content": [
          "**LTX Desktop ofrece texto, imagen y audio a vídeo, además de retake, ampliación y herramientas vídeo a vídeo.** Las tareas van a una cola y los resultados a una biblioteca.",
          "Un asistente puede encolar tareas con la API de Gemini o un modelo Qwen local, y el modo remoto permite usar la app desde un móvil en la misma red."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Los instaladores para Windows, macOS y Linux están en GitHub.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Descarga",
            "Detalles": "[Última versión](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "Opción": "Precio",
            "Detalles": "App gratis; la generación por API de LTX es de pago"
          },
          {
            "Opción": "Acceso a modelos",
            "Detalles": "Sesión en Hugging Face para los pesos 2.5 restringidos"
          },
          {
            "Opción": "Web",
            "Detalles": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[Repositorio en GitHub](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[Política de privacidad de LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "Las instalaciones buscan actualizaciones en GitHub automáticamente; se puede desactivar."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar LTX Desktop",
        "content": [
          "**Instala, inicia sesión en Hugging Face, decide cómo se codifica el texto y descarga los modelos.**"
        ],
        "numberedItems": [
          "Descarga el instalador para Windows, macOS o Linux de la [última versión](https://github.com/Lightricks/LTX-Desktop/releases/latest) e instálalo.",
          "En la pantalla de configuración, inicia sesión en Hugging Face y acepta las condiciones de los pesos LTX 2.5 con acceso restringido.",
          "Codificación de texto: añade una clave gratuita de la API de LTX, o descarga el codificador local en Settings > Models y elígelo en Settings > General > Text encoding.",
          "Elige los modelos y su carpeta; prevé al menos 100 GB libres.",
          "Marca «Opt out of basic analytics» si no quieres enviar datos de uso.",
          "Abre Text to Video o Image to Video y pon en cola tu primer clip."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**La generación local requiere una GPU potente o un Mac con mucha memoria, y al menos 100 GB libres.**"
        ],
        "columns": [
          "Elemento",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Según las fuentes": "GPU NVIDIA, recomendados 24 GB de VRAM o más y 64 GB de RAM"
          },
          {
            "Elemento": "Linux",
            "Según las fuentes": "GPU NVIDIA, recomendados 24 GB de VRAM o más y 32 GB de RAM"
          },
          {
            "Elemento": "Mac",
            "Según las fuentes": "macOS 26, Apple Silicon; 32 GB anunciados, 48 GB para todo"
          },
          {
            "Elemento": "Disco",
            "Según las fuentes": "100 GB o más; hasta 160 GB con complementos"
          }
        ],
        "note": "Las tarjetas más pequeñas procesan los clips largos por partes: según el proyecto, una de 16 GB hace Fast 720p de 20 segundos en 2 partes y 1080p de 10 segundos en 3."
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Modelo",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Modelo": "LTX 2.5 Fast (por defecto)",
            "Dónde se ejecuta": "En local, todas las herramientas"
          },
          {
            "Modelo": "LTX 2.3 Fast",
            "Dónde se ejecuta": "En local, generación anterior"
          },
          {
            "Modelo": "LTX 2.5 Pro y 2.3 Pro",
            "Dónde se ejecuta": "Solo por API"
          },
          {
            "Modelo": "Codificador de texto",
            "Dónde se ejecuta": "Descarga local o API gratuita de LTX"
          },
          {
            "Modelo": "Assistant",
            "Dónde se ejecuta": "Qwen 3.5 9B local o API de Gemini"
          },
          {
            "Modelo": "Mejora de prompts",
            "Dónde se ejecuta": "Gemma o Qwen local, o un proveedor en la nube"
          }
        ],
        "note": "Consulta la [guía de modelos](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md) para los modelos restringidos y tus LoRA."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según las fuentes",
        "content": [
          "**Según el proyecto.**"
        ],
        "items": [
          "**Texto, imagen y audio a vídeo** con modelos locales.",
          "**Retake y ampliación** de clips existentes.",
          "**Estilos LoRA y efectos vídeo a vídeo.**",
          "**Asistente** que encola tareas, con opción local.",
          "**Acceso remoto** desde un navegador en la red local."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Arreglar un momento.** Abre Retake, selecciona la parte que quieres regenerar y ponla en cola.",
          "**Alargar un plano.** Extend añade fotogramas antes o después.",
          "**Animar una imagen fija.** Image to Video admite un fotograma inicial y, si quieres, uno final.",
          "**Cambiar el aspecto.** Las herramientas IC-LoRA ofrecen efectos como Day to Night, Deblur y Colorization.",
          "**Pedírselo al Assistant.** Ejemplo del README: «four 5-second clips of a puffin, claymation style»."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Creadores** con tarjeta NVIDIA de gama alta que quieren vídeo sin coste por render.",
          "**Usuarios de Mac** con 32 GB o más en macOS 26.",
          "**No es para** portátiles con poca memoria gráfica ni Mac con Intel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Buscar Pro en local.** LTX 2.5 Pro y 2.3 Pro solo existen por API.",
          "**Saltarse las condiciones de Hugging Face.** Los pesos 2.5 tienen acceso restringido.",
          "**Enviar prompts privados por la API.** Elige el codificador local para que se queden en tu equipo.",
          "**Quedarse sin disco.** Los modelos necesitan 100 GB o más, hasta 160 GB con complementos.",
          "**Esperar generación local en macOS 14 o 15.** Hace falta macOS 26.",
          "**Informe de usuario, Mac:** un [issue abierto](https://github.com/Lightricks/LTX-Desktop/issues/186) describe ruido de color en clips de 10 segundos a partir de imagen en un M2 Max con la versión 1.3.1; con 5 segundos funcionaba."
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
            "App": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Flujos por nodos para muchos modelos de imagen y vídeo"
          },
          {
            "App": "[SwarmUI](/es/power-local-llm/stableswarmui-review)",
            "Plataformas": "Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Interfaz web sobre ComfyUI con controles más sencillos"
          }
        ],
        "note": "Compara las condiciones en cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LTX Desktop es gratis?",
            "a": "La app es gratuita y de código abierto. Generar con la API de LTX es de pago y las organizaciones grandes necesitan licencia de modelo de pago."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "La generación local requiere Apple Silicon y macOS 26. Los Mac con poca memoria y los Intel se limitan a la nube o no generan en local."
          },
          {
            "q": "¿Hace falta una clave de API?",
            "a": "No. La documentación dice que la clave de LTX es opcional; sin ella, descarga el codificador de texto local."
          },
          {
            "q": "¿Es seguro instalar LTX Desktop?",
            "a": "Es una app de código abierto publicada por Lightricks, y la generación se ejecuta en tu hardware. Descárgala solo de las [versiones oficiales](https://github.com/Lightricks/LTX-Desktop/releases/latest). Revisa tres cosas: codificador local para prompts privados, analítica desactivada si lo prefieres y Remote solo en redes de confianza."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LTX Desktop merece una mirada si tu hardware lo permite y quieres generar vídeo en una sola app sin grafos de nodos. Elige el codificador local, desactiva la analítica si quieres y lee la licencia del modelo antes de un uso comercial. Con una GPU pequeña, mira antes otras opciones."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de LTX Desktop](https://github.com/Lightricks/LTX-Desktop): README, instalación, privacidad y telemetría, leídos el 25 de diciembre de 2026.",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) y [versiones](https://github.com/Lightricks/LTX-Desktop/releases), leídas el 25 de diciembre de 2026.",
          "[Página del producto](https://ltx.io/ltx-desktop) y [política de privacidad](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), leídas el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[ComfyUI Review](/es/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/es/power-local-llm/stableswarmui-review)",
          "[Directorio de software LLM local](/es/directory)"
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
    "title": "LTX Desktop análise: vídeo IA local com retoque de clipes",
    "seoTitle": "LTX Desktop análise: vídeo IA local com retoque de clipes",
    "intro": "O [LTX Desktop](https://ltx.io/ltx-desktop) é um app de código aberto para gerar vídeo da Lightricks, empresa dos modelos LTX. Esta análise cobre a versão [1.3.5](https://github.com/Lightricks/LTX-Desktop/releases), lançada em 24 de dezembro de 2026.",
    "metaDescription": "Com o Retake, refaça só um trecho do clipe, não o vídeo inteiro. O LTX Desktop é gratuito e de código aberto: instalação, GPU, Mac e privacidade.",
    "twitterDescription": "LTX Desktop: vídeo IA local e grátis, com Retake para corrigir um trecho do clipe. Instalação, hardware e privacidade.",
    "audience": "Criadores de vídeo avaliando se o computador e a privacidade combinam com a geração local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise LTX Desktop",
    "targetKeywords": [
      "análise LTX Desktop",
      "ltx desktop",
      "ltx desktop requisitos",
      "ltx desktop mac",
      "gerar vídeo local ltx",
      "ltx desktop privacidade"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Com a ferramenta Retake, o LTX Desktop pode gerar de novo só um trecho escolhido do clipe, na sua GPU NVIDIA ou em um Mac com Apple Silicon.** O app é gratuito e de código aberto; seus prompts só saem da máquina se você usar um recurso opcional na nuvem, como a codificação de texto por API.",
    "quickAnswerTop": {
      "pt": {
        "question": "Como o LTX Desktop evita renderizar tudo de novo?",
        "answer": "O Retake gera novamente um trecho escolhido de um clipe e o Extend adiciona quadros antes ou depois. A geração de vídeo roda no seu hardware; recursos opcionais na nuvem enviam dados para fora.",
        "bullets": [
          "App gratuito e de código aberto (Apache 2.0).",
          "Os recursos do Gemini e do fal são opcionais.",
          "A análise anônima de uso vem ativada."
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
        "label": "Antes de instalar o LTX Desktop",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LTX Desktop?",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Instalação",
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
        "label": "Recursos segundo as fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O LTX Desktop é um app gratuito que cria e edita vídeo a partir de texto, imagens ou áudio com modelos LTX."
          },
          {
            "type": "plain-terms",
            "text": "Você instala, baixa os modelos, descreve a cena e a sua própria placa gráfica gera o clipe."
          }
        ],
        "items": [
          "Manutenção: a versão 1.3.5 saiu em 24 de dezembro de 2026; não há aviso de projeto parado.",
          "Estado: o projeto o chama de beta.",
          "Licença: o app é Apache 2.0; os pesos têm termos próprios.",
          "Fabricante: Lightricks Ltd., Jerusalém."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na documentação e no site. O PromptQuorum não instalou nem testou o LTX Desktop."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LTX Desktop",
        "content": "**Ajuste a privacidade e confira o hardware antes de baixar modelos.**",
        "items": [
          "**Codificação de texto.** O [guia de instalação](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) oferece a API gratuita da LTX, que ele recomenda, ou um codificador local. Escolha o local para manter os prompts na máquina.",
          "**Recursos de nuvem.** As [notas de privacidade](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) dizem que prompts e mídias são enviados ao serviço quando um recurso usa API.",
          "**Análise.** Dados de uso anônimos são coletados por padrão; a [página de telemetria](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explica como desligar.",
          "**Licença do modelo.** A [licença LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) exige licença paga de organizações com receita anual de 10 milhões de dólares ou mais e restringe o uso em produtos concorrentes.",
          "**Acesso remoto.** O [documento de projeto](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) mostra HTTP sem criptografia na rede local: ative o Remote só em rede confiável.",
          "**Alternativas.** Para fluxos em nós e outros modelos, veja a tabela."
        ],
        "note": "Isto não é aconselhamento jurídico."
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "O que é o LTX Desktop?",
        "content": [
          "**O LTX Desktop oferece texto, imagem e áudio para vídeo, além de retake, extensão e ferramentas vídeo para vídeo.** As tarefas entram em uma fila e os resultados vão para uma biblioteca.",
          "Um assistente pode enfileirar tarefas com a API do Gemini ou um modelo Qwen local, e o modo remoto permite usar o app pelo celular na mesma rede."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Os instaladores para Windows, macOS e Linux estão no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Download",
            "Detalhes": "[Versão mais recente](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "Opção": "Preço",
            "Detalhes": "App grátis; geração pela API da LTX é paga"
          },
          {
            "Opção": "Acesso aos modelos",
            "Detalhes": "Login no Hugging Face para os pesos 2.5 restritos"
          },
          {
            "Opção": "Site",
            "Detalhes": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[Política de privacidade da LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "As instalações verificam atualizações no GitHub automaticamente; é possível desligar."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o LTX Desktop",
        "content": [
          "**Instale, entre no Hugging Face, defina a codificação de texto e baixe os modelos.**"
        ],
        "numberedItems": [
          "Baixe o instalador para Windows, macOS ou Linux na [versão mais recente](https://github.com/Lightricks/LTX-Desktop/releases/latest) e instale.",
          "Na tela de configuração, entre no Hugging Face e aceite os termos dos pesos LTX 2.5 de acesso restrito.",
          "Codificação de texto: adicione uma chave gratuita da API da LTX, ou baixe o codificador local em Settings > Models e escolha-o em Settings > General > Text encoding.",
          "Escolha os modelos e a pasta; reserve pelo menos 100 GB livres.",
          "Marque “Opt out of basic analytics” se não quiser enviar dados de uso.",
          "Abra Text to Video ou Image to Video e coloque o primeiro clipe na fila."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**A geração local exige GPU forte ou Mac com muita memória e pelo menos 100 GB livres.**"
        ],
        "columns": [
          "Item",
          "Segundo as fontes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Segundo as fontes": "GPU NVIDIA, recomendados 24 GB de VRAM ou mais e 64 GB de RAM"
          },
          {
            "Item": "Linux",
            "Segundo as fontes": "GPU NVIDIA, recomendados 24 GB de VRAM ou mais e 32 GB de RAM"
          },
          {
            "Item": "Mac",
            "Segundo as fontes": "macOS 26, Apple Silicon; 32 GB anunciados, 48 GB para tudo"
          },
          {
            "Item": "Disco",
            "Segundo as fontes": "100 GB ou mais; até 160 GB com complementos"
          }
        ],
        "note": "Placas menores processam clipes longos em partes: segundo o projeto, uma de 16 GB faz Fast 720p de 20 segundos em 2 partes e 1080p de 10 segundos em 3."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Modelo",
          "Onde roda"
        ],
        "rows": [
          {
            "Modelo": "LTX 2.5 Fast (padrão)",
            "Onde roda": "Local, todas as ferramentas"
          },
          {
            "Modelo": "LTX 2.3 Fast",
            "Onde roda": "Local, geração anterior"
          },
          {
            "Modelo": "LTX 2.5 Pro e 2.3 Pro",
            "Onde roda": "Somente por API"
          },
          {
            "Modelo": "Codificador de texto",
            "Onde roda": "Download local ou API gratuita da LTX"
          },
          {
            "Modelo": "Assistant",
            "Onde roda": "Qwen 3.5 9B local ou API do Gemini"
          },
          {
            "Modelo": "Melhoria de prompt",
            "Onde roda": "Gemma ou Qwen local, ou provedor na nuvem"
          }
        ],
        "note": "Veja o [guia de modelos](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md) sobre modelos restritos e LoRAs próprias."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo as fontes",
        "content": [
          "**Segundo o projeto.**"
        ],
        "items": [
          "**Texto, imagem e áudio para vídeo** com modelos locais.",
          "**Retake e extensão** de clipes existentes.",
          "**Estilos LoRA e efeitos vídeo para vídeo.**",
          "**Assistente** que enfileira tarefas, com opção local.",
          "**Acesso remoto** por navegador na rede local."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Corrigir um momento.** Abra o Retake, selecione o trecho a gerar de novo e coloque na fila.",
          "**Alongar uma cena.** O Extend adiciona quadros antes ou depois.",
          "**Animar uma imagem parada.** O Image to Video aceita um quadro inicial e, se quiser, um final.",
          "**Mudar o visual.** As ferramentas IC-LoRA trazem efeitos como Day to Night, Deblur e Colorization.",
          "**Pedir ao Assistant.** Exemplo do README: “four 5-second clips of a puffin, claymation style”."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Criadores** com placa NVIDIA topo de linha que querem vídeo sem custo por render.",
          "**Usuários de Mac** com 32 GB ou mais no macOS 26.",
          "**Não serve** para notebooks com pouca memória de vídeo nem Macs com Intel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Procurar o Pro localmente.** LTX 2.5 Pro e 2.3 Pro existem só por API.",
          "**Pular os termos do Hugging Face.** Os pesos 2.5 têm acesso restrito.",
          "**Mandar prompts privados pela API.** Escolha o codificador local para mantê-los na sua máquina.",
          "**Faltar espaço em disco.** Os modelos pedem 100 GB ou mais, até 160 GB com complementos.",
          "**Esperar geração local no macOS 14 ou 15.** É preciso o macOS 26.",
          "**Relato de usuário, Mac:** uma [issue aberta](https://github.com/Lightricks/LTX-Desktop/issues/186) descreve ruído colorido em clipes de 10 segundos a partir de imagem em um M2 Max com a versão 1.3.1; com 5 segundos funcionava."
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
            "App": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "Fluxos em nós para muitos modelos de imagem e vídeo"
          },
          {
            "App": "[SwarmUI](/pt/power-local-llm/stableswarmui-review)",
            "Plataformas": "Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Interface web sobre o ComfyUI com controles mais simples"
          }
        ],
        "note": "Compare as condições em cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LTX Desktop é gratuito?",
            "a": "O app é gratuito e de código aberto. A geração pela API da LTX é paga, e organizações grandes precisam de licença paga do modelo."
          },
          {
            "q": "Roda em Mac?",
            "a": "A geração local exige Apple Silicon e macOS 26. Macs com pouca memória e Macs Intel ficam limitados à nuvem ou não geram localmente."
          },
          {
            "q": "É preciso chave de API?",
            "a": "Não. A documentação diz que a chave da LTX é opcional; sem ela, baixe o codificador de texto local."
          },
          {
            "q": "É seguro instalar o LTX Desktop?",
            "a": "É um app de código aberto publicado pela Lightricks, e a geração roda no seu hardware. Baixe-o apenas das [versões oficiais](https://github.com/Lightricks/LTX-Desktop/releases/latest). Confira três pontos: codificador local para prompts privados, análise de uso desligada se preferir e Remote só em rede confiável."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O LTX Desktop vale o olhar se o hardware der conta e você quiser gerar vídeo em um único app, sem grafos de nós. Escolha o codificador local, desligue a análise se preferir e leia a licença do modelo antes de uso comercial. Com GPU pequena, avalie antes outras opções."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do LTX Desktop](https://github.com/Lightricks/LTX-Desktop): README, instalação, privacidade e telemetria, lidos em 25 de dezembro de 2026.",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) e [releases](https://github.com/Lightricks/LTX-Desktop/releases), lidos em 25 de dezembro de 2026.",
          "[Página do produto](https://ltx.io/ltx-desktop) e [política de privacidade](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), lidas em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[ComfyUI Review](/pt/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/pt/power-local-llm/stableswarmui-review)",
          "[Diretório de software de LLM local](/pt/directory)"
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
    "title": "LTX Desktopレビュー：一部を撮り直せる",
    "seoTitle": "LTX Desktopレビュー：一部を撮り直せる",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop)は、LTXモデルを開発するLightricksのオープンソース動画生成アプリです。本レビューは2026年12月24日公開のバージョン[1.3.5](https://github.com/Lightricks/LTX-Desktop/releases)を対象にしています。",
    "metaDescription": "Retakeでクリップの一部だけを作り直せる無料のオープンソース動画生成アプリ。導入手順、GPUとMacの要件、プライバシー設定、よくある失敗を解説します。",
    "twitterDescription": "LTX Desktop：クリップの一部だけを作り直せる無料のローカルAI動画アプリ。導入・要件・プライバシー設定。",
    "audience": "自分の機材とプライバシー要件がローカル動画生成に合うか検討している動画制作者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LTX Desktop レビュー",
    "targetKeywords": [
      "LTX Desktop レビュー",
      "ltx desktop",
      "ltx desktop 必要スペック",
      "ltx desktop mac",
      "ltx ローカル 動画生成",
      "ltx desktop プライバシー"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**LTX DesktopはRetakeツールで、クリップの選んだ部分だけを手元のNVIDIA GPUやApple Silicon Macで作り直せます。** アプリは無料のオープンソースで、APIによるテキストエンコードなど任意のクラウド機能を使うときだけプロンプトが外部に送られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "LTX Desktopは全体を再生成せずに直せますか？",
        "answer": "はい。Retakeは既存クリップの選択部分を作り直し、Extendは前後にフレームを追加します。動画生成は自分のハードウェアで動き、任意のクラウド機能はデータを外部に送ります。",
        "bullets": [
          "無料のオープンソースアプリ（Apache 2.0）。",
          "GeminiとfalのAPI機能は任意です。",
          "匿名の利用状況分析は初期状態で有効です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "LTX Desktopをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "LTX Desktopとは",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "LTX Desktopは、テキスト、画像、音声から動画を作成・編集する無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "インストールしてモデルを落とし、見たい場面を入力すると、自分のグラフィックチップが動画を作ります。"
          }
        ],
        "items": [
          "保守状況：1.3.5は2026年12月24日公開で、停滞警告は該当しません。",
          "状態：開発側はベータ版としています。",
          "ライセンス：アプリはApache 2.0、モデルの重みは別の条件。",
          "開発元：エルサレムのLightricks Ltd.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、ドキュメント、公式サイトに基づきます。PromptQuorumはLTX Desktopをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LTX Desktopをインストールする前に",
        "content": "**モデルを落とす前に、プライバシー設定と機材を確認してください。**",
        "items": [
          "**テキストエンコード。** [セットアップ手順](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md)は無料のLTX API（推奨）かローカルエンコーダーを選ぶ方式です。端末内に留めるならローカルを選んでください。",
          "**クラウド機能。** [プライバシー資料](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md)によると、API機能ではプロンプトとメディアがサービスに送られます。",
          "**利用分析。** 匿名の利用データは初期状態で収集されます。[テレメトリ資料](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md)に停止方法があります。",
          "**モデルのライセンス。** [LTX-2ライセンス](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)は年間収益1,000万米ドル以上の組織に有料ライセンスを求め、競合製品での利用を制限します。",
          "**リモート利用。** [設計資料](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md)ではローカルネットワーク上の通信が暗号化なしのHTTPのため、Remoteは信頼できるネットワークでのみ有効にしてください。",
          "**代替案。** ノード型の作業や他のモデルは下の表を参照。"
        ],
        "note": "法的助言ではありません。"
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "LTX Desktopとは",
        "content": [
          "**LTX Desktopはテキスト・画像・音声からの動画生成に加え、撮り直し、延長、動画変換ツールを備えます。** 処理はキューで実行され、結果はライブラリに保存されます。",
          "アシスタントはGemini APIかローカルのQwenで処理を登録でき、リモート機能では同じネットワークのスマートフォンから利用できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Windows、macOS、Linux用のインストーラーはGitHubにあります。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "入手",
            "内容": "[最新リリース](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "項目": "料金",
            "内容": "アプリは無料。LTX APIの動画生成は有料"
          },
          {
            "項目": "モデル利用",
            "内容": "制限付き2.5の重みはHugging Faceへのログインが必要"
          },
          {
            "項目": "公式サイト",
            "内容": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "項目": "プライバシー",
            "内容": "[LTXプライバシーポリシー](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "インストール版はGitHubで自動的に更新を確認します。停止も可能です。"
      },
      "setup": {
        "id": "setup",
        "title": "LTX Desktopの導入手順",
        "content": [
          "**インストール、Hugging Faceへのサインイン、テキストエンコードの選択、モデルのダウンロードの順です。**"
        ],
        "numberedItems": [
          "[最新リリース](https://github.com/Lightricks/LTX-Desktop/releases/latest)からWindows、macOS、Linux用インストーラーを入手してインストールします。",
          "初回の設定画面でHugging Faceにサインインし、アクセス制限のあるLTX 2.5の重みの利用規約に同意します。",
          "テキストエンコードを選びます。無料のLTX APIキーを追加するか、Settings > Modelsでローカルエンコーダーを入手し、Settings > General > Text encodingで選択します。",
          "モデルと保存先を選びます。空き容量は100GB以上を見込みます。",
          "利用データを送りたくない場合は「Opt out of basic analytics」を選びます。",
          "Text to VideoかImage to Videoを開き、最初のクリップをキューに入れます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**ローカル生成には高性能GPUか大容量メモリーのMacと、100GB以上の空き容量が必要です。**"
        ],
        "columns": [
          "要件",
          "情報源の記載"
        ],
        "rows": [
          {
            "要件": "Windows",
            "情報源の記載": "NVIDIA GPU。VRAM24GB以上、RAM64GB推奨"
          },
          {
            "要件": "Linux",
            "情報源の記載": "NVIDIA GPU。VRAM24GB以上推奨、RAM32GB"
          },
          {
            "要件": "Mac",
            "情報源の記載": "macOS 26とApple Silicon。公称最低32GB、全機能は48GB"
          },
          {
            "要件": "ディスク",
            "情報源の記載": "100GB以上。追加分を含め最大160GB"
          }
        ],
        "note": "小さいGPUでは長いクリップを分割して処理します。開発元によると16GBカードはFast 720p・20秒を2分割、1080p・10秒を3分割で実行します。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "モデル",
          "実行場所"
        ],
        "rows": [
          {
            "モデル": "LTX 2.5 Fast（既定）",
            "実行場所": "ローカル（全ツール対応）"
          },
          {
            "モデル": "LTX 2.3 Fast",
            "実行場所": "ローカル（前世代）"
          },
          {
            "モデル": "LTX 2.5 Pro、2.3 Pro",
            "実行場所": "APIのみ"
          },
          {
            "モデル": "テキストエンコーダー",
            "実行場所": "ローカル版か無料のLTX API"
          },
          {
            "モデル": "Assistant",
            "実行場所": "ローカルのQwen 3.5 9BかGemini API"
          },
          {
            "モデル": "プロンプト強化",
            "実行場所": "ローカルのGemma・Qwenかクラウド"
          }
        ],
        "note": "制限付きモデルと独自LoRAは[モデルガイド](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md)を参照してください。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**開発元の記載による機能です。**"
        ],
        "items": [
          "**テキスト・画像・音声から動画**をローカルモデルで生成。",
          "**撮り直しと延長**を既存クリップに適用。",
          "**LoRAスタイルと動画変換効果。**",
          "**アシスタント**が処理を登録（ローカルモデルも選択可）。",
          "**リモート利用**：同じネットワークのブラウザーから操作。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**一瞬だけ直す。** Retakeを開き、作り直す区間を選んでキューに入れます。",
          "**カットを伸ばす。** Extendで前後にフレームを追加します。",
          "**静止画を動かす。** Image to Videoは開始フレームと任意の終了フレームを使います。",
          "**雰囲気を変える。** IC-LoRAツールにはDay to Night、Deblur、Colorizationなどがあります。",
          "**Assistantに頼む。** READMEの例は「four 5-second clips of a puffin, claymation style」です。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**制作者**：高性能NVIDIAカードで、生成ごとの料金なしに使いたい方。",
          "**Macユーザー**：macOS 26で32GB以上。",
          "**不向き**：グラフィックメモリーの少ないノートやIntel Mac。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Proをローカルで探す。** LTX 2.5 Proと2.3 ProはAPI専用です。",
          "**Hugging Faceの規約を飛ばす。** 2.5の重みはアクセス制限付きです。",
          "**秘密のプロンプトをAPI経由で送る。** 手元に残すにはローカルエンコーダーを選びます。",
          "**ディスク不足。** モデルに100GB以上、追加込みで最大160GBが必要です。",
          "**macOS 14や15でローカル生成を期待する。** macOS 26が必要です。",
          "**ユーザー報告（Mac）：** [未解決のIssue](https://github.com/Lightricks/LTX-Desktop/issues/186)では、M2 Maxとバージョン1.3.1で画像からの10秒クリップに色ノイズが出て、5秒では動いたとされています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "多くの画像・動画モデル向けのノード型ワークフロー"
          },
          {
            "アプリ": "[SwarmUI](/ja/power-local-llm/stableswarmui-review)",
            "対応環境": "Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "ComfyUI上の、より簡単な操作のWeb画面"
          }
        ],
        "note": "条件は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LTX Desktopは無料ですか？",
            "a": "アプリは無料のオープンソースです。LTX APIでの生成は有料で、大規模な組織にはモデルの有料ライセンスが必要です。"
          },
          {
            "q": "Macで動きますか？",
            "a": "ローカル生成はApple SiliconとmacOS 26が必要です。メモリーの少ないMacやIntel Macはクラウド機能のみ、または生成できません。"
          },
          {
            "q": "APIキーは必要ですか？",
            "a": "いいえ。LTXのキーは任意とされ、使わない場合はローカルのテキストエンコーダーを落とします。"
          },
          {
            "q": "LTX Desktopは安全にインストールできますか？",
            "a": "Lightricksが公開するオープンソースアプリで、生成は手元のハードウェアで動きます。[公式リリース](https://github.com/Lightricks/LTX-Desktop/releases/latest)からのみ入手してください。確認点は3つです。秘密のプロンプトはローカルエンコーダーを使う、必要なら分析を無効にする、Remoteは信頼できるネットワークでのみ使うことです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "機材が足り、ノードを組まずに一つのアプリで動画を作りたい方には検討の価値があります。ローカルエンコーダーを選び、必要なら利用分析を切り、商用利用の前にモデルのライセンスを読んでください。GPUが小さい場合は、まず別の方法を検討しましょう。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[LTX Desktopリポジトリ](https://github.com/Lightricks/LTX-Desktop)：README、セットアップ、プライバシー、テレメトリ（2026年12月25日確認）。",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)と[リリース](https://github.com/Lightricks/LTX-Desktop/releases)（2026年12月25日確認）。",
          "[製品ページ](https://ltx.io/ltx-desktop)と[プライバシーポリシー](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ComfyUI Review](/ja/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/ja/power-local-llm/stableswarmui-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    "title": "LTX Desktop评测：可只重做片段",
    "seoTitle": "LTX Desktop评测：可只重做片段",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop)是LTX模型开发商Lightricks推出的开源视频生成应用。本评测针对2026年12月24日发布的[1.3.5](https://github.com/Lightricks/LTX-Desktop/releases)版本。",
    "metaDescription": "用Retake只重做视频中的一段，而不是整段重来。LTX Desktop免费开源，本文介绍安装步骤、显卡与Mac要求、隐私设置和常见错误。",
    "twitterDescription": "LTX Desktop：免费的本地AI视频应用，可只重做片段中的一部分。安装、硬件与隐私设置。",
    "audience": "正在判断自己的电脑和隐私要求是否适合本地视频生成的创作者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LTX Desktop 评测",
    "targetKeywords": [
      "LTX Desktop 评测",
      "ltx desktop",
      "ltx desktop 配置要求",
      "ltx desktop mac",
      "ltx 本地视频生成",
      "ltx desktop 隐私"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**LTX Desktop的Retake工具可以只重新生成片段中选定的部分，并在你自己的NVIDIA显卡或Apple Silicon Mac上运行。** 应用免费开源；只有使用API文本编码等可选云端功能时，提示词才会离开本机。",
    "quickAnswerTop": {
      "zh": {
        "question": "LTX Desktop能否不重新渲染整段就修改视频？",
        "answer": "可以。Retake重新生成现有片段的选定部分，Extend在前后添加画面。视频生成在你自己的硬件上进行；可选的云端功能会把数据发送出去。",
        "bullets": [
          "免费开源应用（Apache 2.0）。",
          "Gemini与fal功能为可选项。",
          "匿名使用统计默认开启。"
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
        "label": "安装 LTX Desktop 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "LTX Desktop 是什么？",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源中列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "同类与替代工具",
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
            "text": "LTX Desktop 是一款免费桌面应用，可用 LTX 模型从文字、图片或音频生成和编辑视频。"
          },
          {
            "type": "plain-terms",
            "text": "安装后下载模型，描述想要的画面，由你自己的显卡渲染出片段。"
          }
        ],
        "items": [
          "维护情况：1.3.5 版发布于 2026年12月24日，不适用停滞警告。",
          "状态：项目称其为测试版。",
          "许可证：应用为 Apache 2.0；模型权重另有条款。",
          "开发商：耶路撒冷的 Lightricks Ltd.。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、文档和官网撰写。PromptQuorum未安装或测试过LTX Desktop。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LTX Desktop 之前",
        "content": "**下载模型前，先设置隐私选项并核对硬件。**",
        "items": [
          "**文本编码。** [安装指南](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md)提供其推荐的免费 LTX API，或本地文本编码器。要让提示词留在本机请选本地。",
          "**云功能。** [隐私说明](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md)称使用 API 功能时，提示词和媒体会发送给相应服务。",
          "**统计数据。** 默认收集匿名使用数据；[遥测说明](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md)介绍如何关闭。",
          "**模型许可。** [LTX-2 许可](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)要求年收入 1000 万美元及以上的组织购买付费许可，并限制用于竞争性产品。",
          "**远程访问。** [设计文档](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md)显示局域网内使用未加密的HTTP，请只在可信网络中开启Remote。",
          "**替代方案。** 需要节点工作流和其他模型请看下表。"
        ],
        "note": "本文不构成法律意见。"
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "LTX Desktop 是什么？",
        "content": [
          "**LTX Desktop 提供文字、图片、音频生成视频，以及重拍、延长和视频转视频工具。** 任务进入队列执行，成品存入素材库。",
          "助手可借助 Gemini API 或本地 Qwen 模型排队任务；远程模式可让同一网络内的手机使用应用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Windows、macOS 和 Linux 安装包发布在 GitHub。**"
        ],
        "columns": [
          "选项",
          "说明"
        ],
        "rows": [
          {
            "选项": "下载",
            "说明": "[最新版本](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "选项": "价格",
            "说明": "应用免费；LTX API 生成视频需付费"
          },
          {
            "选项": "模型访问",
            "说明": "受限的 2.5 权重需登录 Hugging Face"
          },
          {
            "选项": "官网",
            "说明": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "选项": "源代码",
            "说明": "[GitHub 仓库](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "选项": "隐私政策",
            "说明": "[LTX 隐私政策](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "安装版会自动在 GitHub 检查更新，可关闭。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装LTX Desktop",
        "content": [
          "**安装、登录Hugging Face、选择文本编码方式，然后下载模型。**"
        ],
        "numberedItems": [
          "从[最新版本](https://github.com/Lightricks/LTX-Desktop/releases/latest)下载Windows、macOS或Linux安装包并安装。",
          "在首次设置界面登录Hugging Face，并接受受限的LTX 2.5权重条款。",
          "选择文本编码：填写免费的LTX API密钥，或在Settings > Models下载本地编码器，并在Settings > General > Text encoding中选用。",
          "选择模型和存放目录，预留100 GB以上可用空间。",
          "如不想发送使用数据，勾选“Opt out of basic analytics”。",
          "打开Text to Video或Image to Video，把第一个片段加入队列。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**本地生成需要强力显卡或大内存 Mac，以及至少 100 GB 可用空间。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "来源说明": "NVIDIA 显卡，建议 24 GB 显存以上、64 GB 内存"
          },
          {
            "项目": "Linux",
            "来源说明": "NVIDIA 显卡，建议 24 GB 显存以上、32 GB 内存"
          },
          {
            "项目": "Mac",
            "来源说明": "macOS 26 与 Apple Silicon；标称最低 32 GB，全功能需 48 GB"
          },
          {
            "项目": "磁盘",
            "来源说明": "100 GB 以上；含附加组件可达 160 GB"
          }
        ],
        "note": "显存较小的显卡会分段处理长片段：项目称16 GB显卡分2段完成Fast 720p的20秒片段，分3段完成1080p的10秒片段。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "模型",
          "运行位置"
        ],
        "rows": [
          {
            "模型": "LTX 2.5 Fast（默认）",
            "运行位置": "本地，支持全部工具"
          },
          {
            "模型": "LTX 2.3 Fast",
            "运行位置": "本地，上一代"
          },
          {
            "模型": "LTX 2.5 Pro与2.3 Pro",
            "运行位置": "仅限API"
          },
          {
            "模型": "文本编码器",
            "运行位置": "本地下载或免费的LTX API"
          },
          {
            "模型": "Assistant",
            "运行位置": "本地Qwen 3.5 9B或Gemini API"
          },
          {
            "模型": "提示词增强",
            "运行位置": "本地Gemma或Qwen，或云端服务"
          }
        ],
        "note": "受限模型和自定义LoRA见[模型指南](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md)。"
      },
      "features": {
        "id": "key-features",
        "title": "来源中列出的功能",
        "content": [
          "**以下为项目方列出的功能。**"
        ],
        "items": [
          "**文字、图片、音频生成视频**，使用本地模型。",
          "**重拍与延长**现有片段。",
          "**LoRA 风格与视频转视频效果。**",
          "**助手**排队任务，可选本地模型。",
          "**远程访问**：局域网内用浏览器操作。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**修一个瞬间。** 打开Retake，选中要重做的区段后加入队列。",
          "**延长镜头。** Extend在片段前后添加画面。",
          "**让静图动起来。** Image to Video使用起始帧，可选结束帧。",
          "**改变风格。** IC-LoRA工具提供Day to Night、Deblur、Colorization等效果。",
          "**让Assistant代办。** README示例：“four 5-second clips of a puffin, claymation style”。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**创作者**：拥有高端 NVIDIA 显卡、希望无按次费用生成。",
          "**Mac 用户**：macOS 26 且内存 32 GB 以上。",
          "**不适合**：显存小的笔记本和 Intel Mac。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在本地找Pro。** LTX 2.5 Pro和2.3 Pro只能通过API使用。",
          "**跳过Hugging Face条款。** 2.5权重为受限访问。",
          "**私密提示词走API。** 选用本地编码器才能留在本机。",
          "**磁盘空间不足。** 模型需要100 GB以上，加上附加内容最多约160 GB。",
          "**指望在macOS 14或15上本地生成。** 需要macOS 26。",
          "**用户反馈（Mac）：** 一个[未关闭的Issue](https://github.com/Lightricks/LTX-Desktop/issues/186)称，M2 Max搭配1.3.1版本时，10秒图生视频出现彩色噪点，而5秒正常。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "免费 / GPL-3.0",
            "主要区别": "面向多种图像和视频模型的节点工作流"
          },
          {
            "应用": "[SwarmUI](/zh/power-local-llm/stableswarmui-review)",
            "平台": "Windows, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "基于 ComfyUI、控件更简单的网页界面"
          }
        ],
        "note": "请在各项目页面核对当前条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LTX Desktop 免费吗？",
            "a": "应用免费开源。通过 LTX API 生成需付费，大型组织需要购买模型许可。"
          },
          {
            "q": "能在 Mac 上运行吗？",
            "a": "本地生成需要 Apple Silicon 和 macOS 26。小内存 Mac 和 Intel Mac 只能用云功能或无法本地生成。"
          },
          {
            "q": "需要 API 密钥吗？",
            "a": "不需要。文档称 LTX 密钥为可选；不用时请下载本地文本编码器。"
          },
          {
            "q": "安装LTX Desktop安全吗？",
            "a": "它是Lightricks发布的开源应用，生成在你自己的硬件上进行。请只从[官方版本页面](https://github.com/Lightricks/LTX-Desktop/releases/latest)下载。注意三点：私密提示词用本地编码器；如有需要关闭使用统计；只在可信网络中使用Remote。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "硬件足够、又想在一个应用里生成视频而不搭节点图的人值得一试。请选择本地文本编码器，按需关闭统计，商用前阅读模型许可。显卡较小的话，先看看其他方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LTX Desktop 仓库](https://github.com/Lightricks/LTX-Desktop)：README、安装、隐私与遥测文档，查阅于 2026年12月25日。",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)和[发布记录](https://github.com/Lightricks/LTX-Desktop/releases)，查阅于 2026年12月25日。",
          "[产品页面](https://ltx.io/ltx-desktop)和[隐私政策](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)，查阅于 2026年12月25日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ComfyUI Review](/zh/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/zh/power-local-llm/stableswarmui-review)",
          "[本地 LLM 软件目录](/zh/directory)"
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
    "title": "مراجعة LTX Desktop: فيديو محلي مع إعادة جزء من المقطع",
    "seoTitle": "مراجعة LTX Desktop: فيديو محلي مع إعادة جزء من المقطع",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop) تطبيق مفتوح المصدر لتوليد الفيديو من Lightricks المطوّرة لنماذج LTX. تتناول هذه المراجعة الإصدار [1.3.5](https://github.com/Lightricks/LTX-Desktop/releases) الصادر في 24 ديسمبر 2026.",
    "metaDescription": "أعد جزءاً واحداً من المقطع بأداة Retake بدل الفيديو كله. التطبيق مجاني ومفتوح المصدر: التثبيت ومتطلبات البطاقة وMac وإعدادات الخصوصية.",
    "twitterDescription": "LTX Desktop: فيديو محلي مجاني بالذكاء الاصطناعي مع إعادة جزء من المقطع. التثبيت والعتاد والخصوصية.",
    "audience": "صناع الفيديو الذين يقيّمون مدى ملاءمة أجهزتهم وخصوصيتهم للتوليد المحلي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LTX Desktop",
    "targetKeywords": [
      "مراجعة LTX Desktop",
      "ltx desktop",
      "متطلبات ltx desktop",
      "ltx desktop ماك",
      "توليد فيديو محلي ltx",
      "خصوصية ltx desktop"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يستطيع LTX Desktop بأداة Retake إعادة توليد جزء محدد فقط من المقطع على بطاقة NVIDIA لديك أو على Mac بمعالج Apple Silicon.** التطبيق مجاني ومفتوح المصدر، ولا تغادر أوامرك الجهاز إلا عند استخدام ميزة سحابية اختيارية مثل ترميز النص عبر API.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يتيح LTX Desktop التعديل دون إعادة توليد الفيديو كله؟",
        "answer": "نعم. تعيد Retake توليد جزء محدد من مقطع موجود، وتضيف Extend إطارات قبله أو بعده. يعمل توليد الفيديو على عتادك، أما الميزات السحابية الاختيارية فترسل بيانات إلى الخارج.",
        "bullets": [
          "تطبيق مجاني ومفتوح المصدر (Apache 2.0).",
          "ميزات Gemini وfal اختيارية.",
          "تحليلات الاستخدام المجهولة مفعّلة افتراضياً."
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
        "label": "قبل تثبيت LTX Desktop",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LTX Desktop؟",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "التثبيت",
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
        "label": "المزايا الواردة في المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "LTX Desktop تطبيق مكتبي مجاني ينشئ الفيديو ويعدّله من النص أو الصور أو الصوت بنماذج LTX."
          },
          {
            "type": "plain-terms",
            "text": "تثبته وتنزّل النماذج وتصف المشهد، فتنتج بطاقتك الرسومية المقطع."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.3.5 في 24 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "الحالة: يصفه المشروع بأنه تجريبي.",
          "الترخيص: التطبيق Apache 2.0 ولأوزان النماذج شروطها.",
          "الشركة: Lightricks Ltd. في القدس."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "المراجعة مبنية على المستودع والوثائق والموقع. لم يثبّت PromptQuorum تطبيق LTX Desktop ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LTX Desktop",
        "content": "**اضبط الخصوصية وافحص عتادك قبل تنزيل النماذج.**",
        "items": [
          "**ترميز النص.** يعرض [دليل الإعداد](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) واجهة LTX المجانية التي يوصي بها أو مُرمِّزاً محلياً. اختر المحلي لتبقى أوامرك على جهازك.",
          "**الميزات السحابية.** تفيد [ملاحظات الخصوصية](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) بأن الأوامر والوسائط تُرسل إلى الخدمة عند استخدام ميزة عبر واجهة برمجية.",
          "**التحليلات.** تُجمع بيانات استخدام مجهولة افتراضياً؛ وتشرح [صفحة القياس](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) إيقافها.",
          "**ترخيص النموذج.** يشترط [ترخيص LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) ترخيصاً مدفوعاً للمؤسسات التي يبلغ دخلها السنوي 10 ملايين دولار أمريكي أو أكثر ويقيّد استخدامه في منتجات منافسة.",
          "**الوصول البعيد.** تُظهر [وثيقة التصميم](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) اتصال HTTP غير مشفر على الشبكة المحلية، لذا فعّل Remote على شبكة موثوقة فقط.",
          "**البدائل.** لمسارات العمل بالعقد ونماذج أخرى انظر الجدول."
        ],
        "note": "وهذا ليس مشورة قانونية."
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "ما هو LTX Desktop؟",
        "content": [
          "**يقدم LTX Desktop تحويل النص والصورة والصوت إلى فيديو، مع إعادة المقطع وتمديده وأدوات تحويل الفيديو.** تُنفَّذ المهام في طابور وتُحفظ النتائج في مكتبة.",
          "يستطيع مساعد إضافة المهام باستخدام واجهة Gemini أو نموذج Qwen محلي، ويتيح الوضع البعيد استخدام التطبيق من هاتف على الشبكة نفسها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ملفات التثبيت لأنظمة Windows وmacOS وLinux على GitHub.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "التنزيل",
            "التفاصيل": "[أحدث إصدار](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "التطبيق مجاني؛ والتوليد عبر واجهة LTX مدفوع"
          },
          {
            "الخيار": "الوصول للنماذج",
            "التفاصيل": "تسجيل دخول Hugging Face لأوزان 2.5 المقيّدة"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "الخيار": "الشيفرة",
            "التفاصيل": "[مستودع GitHub](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[سياسة خصوصية LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "تتحقق النسخ المثبتة من التحديثات على GitHub تلقائياً ويمكن إيقاف ذلك."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت LTX Desktop",
        "content": [
          "**ثبّت التطبيق، وسجّل الدخول إلى Hugging Face، واختر طريقة ترميز النص، ثم نزّل النماذج.**"
        ],
        "numberedItems": [
          "نزّل مثبّت Windows أو macOS أو Linux من [أحدث إصدار](https://github.com/Lightricks/LTX-Desktop/releases/latest) وثبّته.",
          "في شاشة الإعداد الأولى سجّل الدخول إلى Hugging Face واقبل شروط أوزان LTX 2.5 المقيّدة.",
          "ترميز النص: أضف مفتاح LTX API المجاني، أو نزّل المرمّز المحلي من Settings > Models واختره في Settings > General > Text encoding.",
          "اختر النماذج ومجلدها، وخصّص 100 GB على الأقل من المساحة الفارغة.",
          "فعّل خيار \"Opt out of basic analytics\" إن لم ترغب في إرسال بيانات الاستخدام.",
          "افتح Text to Video أو Image to Video وأضف أول مقطع إلى قائمة الانتظار."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يتطلب التوليد المحلي بطاقة قوية أو Mac بذاكرة كبيرة، و100 جيجابايت على الأقل من المساحة.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "بطاقة NVIDIA، يوصى بـ24 جيجابايت VRAM و64 جيجابايت RAM"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "بطاقة NVIDIA، يوصى بـ24 جيجابايت VRAM و32 جيجابايت RAM"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "macOS 26 وApple Silicon؛ الحد المعلن 32 وللكل 48 جيجابايت"
          },
          {
            "البند": "القرص",
            "ما تقوله المصادر": "100 جيجابايت أو أكثر؛ وحتى 160 مع الإضافات"
          }
        ],
        "note": "تعالج البطاقات الأصغر المقاطع الطويلة على أجزاء: بحسب المشروع تنفذ بطاقة 16 GB مقطع Fast 720p مدته 20 ثانية على جزأين و1080p مدته 10 ثوانٍ على 3 أجزاء."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "النموذج",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "النموذج": "LTX 2.5 Fast (الافتراضي)",
            "مكان التشغيل": "محلياً، لكل الأدوات"
          },
          {
            "النموذج": "LTX 2.3 Fast",
            "مكان التشغيل": "محلياً، الجيل السابق"
          },
          {
            "النموذج": "LTX 2.5 Pro و2.3 Pro",
            "مكان التشغيل": "عبر API فقط"
          },
          {
            "النموذج": "مرمّز النص",
            "مكان التشغيل": "تنزيل محلي أو LTX API المجاني"
          },
          {
            "النموذج": "Assistant",
            "مكان التشغيل": "Qwen 3.5 9B محلياً أو Gemini API"
          },
          {
            "النموذج": "تحسين الأوامر",
            "مكان التشغيل": "Gemma أو Qwen محلياً أو مزوّد سحابي"
          }
        ],
        "note": "راجع [دليل النماذج](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md) للنماذج المقيّدة ولملفات LoRA الخاصة."
      },
      "features": {
        "id": "key-features",
        "title": "المزايا الواردة في المصادر",
        "content": [
          "**كما يذكرها المشروع.**"
        ],
        "items": [
          "**من النص والصورة والصوت إلى فيديو** بنماذج محلية.",
          "**إعادة وتمديد** مقاطع موجودة.",
          "**أنماط LoRA ومؤثرات تحويل الفيديو.**",
          "**مساعد** يضيف المهام مع خيار محلي.",
          "**وصول بعيد** عبر المتصفح على الشبكة المحلية."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**إصلاح لحظة واحدة.** افتح Retake وحدّد الجزء المراد إعادته وأضفه إلى الانتظار.",
          "**إطالة لقطة.** تضيف Extend إطارات قبل المقطع أو بعده.",
          "**تحريك صورة ثابتة.** تقبل Image to Video إطار بداية وإطار نهاية اختيارياً.",
          "**تغيير المظهر.** توفر أدوات IC-LoRA تأثيرات مثل Day to Night وDeblur وColorization.",
          "**طلب من المساعد.** مثال من README: \"four 5-second clips of a puffin, claymation style\"."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المبدعون** ببطاقة NVIDIA قوية الراغبون في التوليد دون رسوم لكل مقطع.",
          "**مستخدمو Mac** بذاكرة 32 جيجابايت أو أكثر على macOS 26.",
          "**لا يناسب** الحواسيب المحمولة قليلة ذاكرة الرسوم ولا أجهزة Intel Mac."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**البحث عن Pro محلياً.** يتوفر LTX 2.5 Pro و2.3 Pro عبر API فقط.",
          "**تجاوز شروط Hugging Face.** أوزان 2.5 مقيّدة الوصول.",
          "**إرسال أوامر خاصة عبر API.** اختر المرمّز المحلي لتبقى على جهازك.",
          "**نقص المساحة.** تحتاج النماذج إلى 100 GB أو أكثر، وحتى 160 GB مع الإضافات.",
          "**انتظار التوليد المحلي على macOS 14 أو 15.** يلزم macOS 26.",
          "**بلاغ مستخدم، Mac:** يصف [بلاغ مفتوح](https://github.com/Lightricks/LTX-Desktop/issues/186) ضجيجاً ملوّناً في مقاطع مدتها 10 ثوانٍ مولّدة من صورة على M2 Max بالإصدار 1.3.1، بينما نجحت 5 ثوانٍ."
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
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "مسارات عمل بالعقد لنماذج صور وفيديو كثيرة"
          },
          {
            "التطبيق": "[SwarmUI](/ar/power-local-llm/stableswarmui-review)",
            "المنصات": "Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "واجهة ويب فوق ComfyUI بأزرار أبسط"
          }
        ],
        "note": "قارن الشروط الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LTX Desktop مجاني؟",
            "a": "التطبيق مجاني ومفتوح المصدر. التوليد عبر واجهة LTX مدفوع، وتحتاج المؤسسات الكبيرة إلى ترخيص نموذج مدفوع."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "يتطلب التوليد المحلي Apple Silicon وmacOS 26. أما أجهزة Mac قليلة الذاكرة وأجهزة Intel فتقتصر على السحابة أو لا تولّد محلياً."
          },
          {
            "q": "هل يلزم مفتاح API؟",
            "a": "لا. تقول الوثائق إن مفتاح LTX اختياري، ومن دونه نزّل مُرمِّز النص المحلي."
          },
          {
            "q": "هل تثبيت LTX Desktop آمن؟",
            "a": "هو تطبيق مفتوح المصدر تنشره Lightricks، ويجري التوليد على عتادك. نزّله من [الإصدارات الرسمية](https://github.com/Lightricks/LTX-Desktop/releases/latest) فقط. وانتبه إلى ثلاثة أمور: المرمّز المحلي للأوامر الخاصة، وإيقاف التحليلات إن أردت، واستخدام Remote على شبكة موثوقة فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق LTX Desktop النظر إذا كان عتادك كافياً وتريد توليد الفيديو في تطبيق واحد دون رسوم عقدية معقدة. اختر المُرمِّز المحلي وأوقف التحليلات إن شئت واقرأ ترخيص النموذج قبل أي عمل تجاري. ومع بطاقة صغيرة انظر في خيارات أخرى أولاً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع LTX Desktop](https://github.com/Lightricks/LTX-Desktop): README والإعداد والخصوصية والقياس، قُرئت في 25 ديسمبر 2026.",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) و[الإصدارات](https://github.com/Lightricks/LTX-Desktop/releases)، قُرئت في 25 ديسمبر 2026.",
          "[صفحة المنتج](https://ltx.io/ltx-desktop) و[سياسة الخصوصية](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)، قُرئتا في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[ComfyUI Review](/ar/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/ar/power-local-llm/stableswarmui-review)",
          "[دليل برامج LLM المحلية](/ar/directory)"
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
    "title": "LTX Desktop 리뷰: 클립 일부만 다시 생성",
    "seoTitle": "LTX Desktop 리뷰: 클립 일부만 다시 생성",
    "intro": "[LTX Desktop](https://ltx.io/ltx-desktop)은 LTX 모델을 만드는 Lightricks의 오픈소스 영상 생성 앱입니다. 이 리뷰는 2026년 12월 24일에 나온 [1.3.5](https://github.com/Lightricks/LTX-Desktop/releases) 버전을 대상으로 합니다.",
    "metaDescription": "Retake로 영상 전체가 아니라 클립의 한 부분만 다시 만듭니다. LTX Desktop은 무료 오픈소스입니다. 설치, GPU·Mac 요건, 개인정보 설정을 정리했습니다.",
    "twitterDescription": "LTX Desktop: 클립 일부만 다시 만드는 무료 로컬 AI 영상 앱. 설치, 하드웨어, 개인정보 설정.",
    "audience": "자신의 컴퓨터와 개인정보 요건이 로컬 영상 생성에 맞는지 살피는 영상 제작자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LTX Desktop 리뷰",
    "targetKeywords": [
      "LTX Desktop 리뷰",
      "ltx desktop",
      "ltx desktop 사양",
      "ltx desktop mac",
      "ltx 로컬 영상 생성",
      "ltx desktop 개인정보"
    ],
    "current_models_mentioned": [
      "LTX 2.5",
      "LTX 2.3"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**LTX Desktop은 Retake 도구로 클립에서 선택한 부분만 사용자의 NVIDIA GPU나 Apple Silicon Mac에서 다시 생성할 수 있습니다.** 앱은 무료 오픈소스이며, API 텍스트 인코딩 같은 선택적 클라우드 기능을 쓸 때만 프롬프트가 외부로 전송됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "LTX Desktop은 전체를 다시 렌더링하지 않고 수정할 수 있습니까?",
        "answer": "그렇습니다. Retake는 기존 클립의 선택 구간을 다시 생성하고 Extend는 앞뒤에 프레임을 추가합니다. 영상 생성은 사용자 하드웨어에서 이뤄지며, 선택적 클라우드 기능은 데이터를 외부로 보냅니다.",
        "bullets": [
          "무료 오픈소스 앱(Apache 2.0).",
          "Gemini와 fal 기능은 선택 사항입니다.",
          "익명 사용 통계는 기본적으로 켜져 있습니다."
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
        "label": "LTX Desktop 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "LTX Desktop란?",
        "anchor": "what-is-ltx-desktop"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "설치 방법",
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
        "label": "출처에 나온 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "LTX Desktop은 LTX 모델로 글, 이미지, 음성에서 영상을 만들고 편집하는 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "설치하고 모델을 받은 뒤 원하는 장면을 적으면 내 그래픽 칩이 영상을 만듭니다."
          }
        ],
        "items": [
          "유지 관리: 1.3.5는 2026년 12월 24일에 출시되어 방치 경고 대상이 아닙니다.",
          "상태: 프로젝트는 베타라고 밝힙니다.",
          "라이선스: 앱은 Apache 2.0, 모델 가중치는 별도 조건.",
          "개발사: 예루살렘의 Lightricks Ltd."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 문서, 웹사이트를 바탕으로 합니다. PromptQuorum은 LTX Desktop을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LTX Desktop 설치 전에",
        "content": "**모델을 받기 전에 개인정보 설정과 하드웨어를 확인하십시오.**",
        "items": [
          "**텍스트 인코딩.** [설치 안내](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md)는 권장하는 무료 LTX API와 로컬 인코더 중에서 고르게 합니다. 프롬프트를 남기려면 로컬을 선택하십시오.",
          "**클라우드 기능.** [개인정보 문서](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md)에 따르면 API 기능을 쓰면 프롬프트와 미디어가 해당 서비스로 전송됩니다.",
          "**분석 데이터.** 익명 사용 데이터는 기본으로 수집되며 [텔레메트리 문서](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md)에 끄는 방법이 있습니다.",
          "**모델 라이선스.** [LTX-2 라이선스](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)는 연 매출 1,000만 달러 이상 조직에 유료 라이선스를 요구하고 경쟁 제품 사용을 제한합니다.",
          "**원격 접속.** [설계 문서](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md)상 로컬 네트워크에서 암호화되지 않은 HTTP를 사용하므로 신뢰하는 네트워크에서만 Remote를 켜십시오.",
          "**대안.** 노드 방식 작업과 다른 모델은 아래 표를 참고하십시오."
        ],
        "note": "법률 자문이 아닙니다."
      },
      "overview": {
        "id": "what-is-ltx-desktop",
        "title": "LTX Desktop란?",
        "content": [
          "**LTX Desktop은 글, 이미지, 음성에서 영상 생성과 함께 리테이크, 연장, 영상 변환 도구를 제공합니다.** 작업은 대기열로 처리되고 결과는 라이브러리에 저장됩니다.",
          "도우미가 Gemini API나 로컬 Qwen 모델로 작업을 등록할 수 있고, 원격 모드로 같은 네트워크의 휴대전화에서 쓸 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Windows, macOS, Linux 설치 파일은 GitHub에 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "내용": "[최신 릴리스](https://github.com/Lightricks/LTX-Desktop/releases)"
          },
          {
            "항목": "가격",
            "내용": "앱은 무료. LTX API 영상 생성은 유료"
          },
          {
            "항목": "모델 접근",
            "내용": "제한된 2.5 가중치는 Hugging Face 로그인 필요"
          },
          {
            "항목": "웹사이트",
            "내용": "[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/Lightricks/LTX-Desktop)"
          },
          {
            "항목": "개인정보",
            "내용": "[LTX 개인정보 처리방침](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)"
          }
        ],
        "note": "설치본은 GitHub에서 업데이트를 자동 확인하며 끌 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "LTX Desktop 사용법: 설치 순서",
        "content": [
          "**설치, Hugging Face 로그인, 텍스트 인코딩 선택, 모델 다운로드 순입니다.**"
        ],
        "numberedItems": [
          "[최신 릴리스](https://github.com/Lightricks/LTX-Desktop/releases/latest)에서 Windows, macOS, Linux 설치 파일을 받아 설치합니다.",
          "첫 설정 화면에서 Hugging Face에 로그인하고 접근 제한이 있는 LTX 2.5 가중치 약관에 동의합니다.",
          "텍스트 인코딩을 정합니다. 무료 LTX API 키를 넣거나, Settings > Models에서 로컬 인코더를 받아 Settings > General > Text encoding에서 선택합니다.",
          "모델과 저장 폴더를 고릅니다. 여유 공간은 100GB 이상을 준비합니다.",
          "사용 데이터를 보내지 않으려면 “Opt out of basic analytics”를 선택합니다.",
          "Text to Video나 Image to Video를 열고 첫 클립을 대기열에 넣습니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**로컬 생성에는 고성능 GPU나 메모리가 큰 Mac, 그리고 100GB 이상의 여유 공간이 필요합니다.**"
        ],
        "columns": [
          "요건",
          "출처 설명"
        ],
        "rows": [
          {
            "요건": "Windows",
            "출처 설명": "NVIDIA GPU, VRAM 24GB 이상과 RAM 64GB 권장"
          },
          {
            "요건": "Linux",
            "출처 설명": "NVIDIA GPU, VRAM 24GB 이상 권장, RAM 32GB"
          },
          {
            "요건": "Mac",
            "출처 설명": "macOS 26, Apple Silicon. 최소 32GB, 전체 기능 48GB"
          },
          {
            "요건": "디스크",
            "출처 설명": "100GB 이상, 추가 구성 포함 최대 160GB"
          }
        ],
        "note": "VRAM이 작은 카드는 긴 클립을 나눠 처리합니다. 프로젝트에 따르면 16GB 카드는 Fast 720p 20초를 2부분, 1080p 10초를 3부분으로 실행합니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "모델",
          "실행 위치"
        ],
        "rows": [
          {
            "모델": "LTX 2.5 Fast(기본)",
            "실행 위치": "로컬, 모든 도구 지원"
          },
          {
            "모델": "LTX 2.3 Fast",
            "실행 위치": "로컬, 이전 세대"
          },
          {
            "모델": "LTX 2.5 Pro와 2.3 Pro",
            "실행 위치": "API 전용"
          },
          {
            "모델": "텍스트 인코더",
            "실행 위치": "로컬 다운로드 또는 무료 LTX API"
          },
          {
            "모델": "Assistant",
            "실행 위치": "로컬 Qwen 3.5 9B 또는 Gemini API"
          },
          {
            "모델": "프롬프트 보강",
            "실행 위치": "로컬 Gemma·Qwen 또는 클라우드"
          }
        ],
        "note": "접근 제한 모델과 직접 만든 LoRA는 [모델 안내](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/models-and-loras.md)를 참고하십시오."
      },
      "features": {
        "id": "key-features",
        "title": "출처에 나온 기능",
        "content": [
          "**프로젝트가 안내하는 기능입니다.**"
        ],
        "items": [
          "**글, 이미지, 음성에서 영상**을 로컬 모델로 생성.",
          "**리테이크와 연장**으로 기존 클립 수정.",
          "**LoRA 스타일과 영상 변환 효과.**",
          "**도우미**가 작업 등록(로컬 모델 선택 가능).",
          "**원격 접속**: 로컬 네트워크의 브라우저에서 사용."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**한 장면만 고치기.** Retake를 열어 다시 만들 구간을 선택하고 대기열에 넣습니다.",
          "**장면 늘리기.** Extend는 클립 앞뒤에 프레임을 추가합니다.",
          "**정지 이미지 움직이기.** Image to Video는 시작 프레임과 선택적 끝 프레임을 받습니다.",
          "**분위기 바꾸기.** IC-LoRA 도구에는 Day to Night, Deblur, Colorization 같은 효과가 있습니다.",
          "**Assistant에 요청하기.** README 예시는 “four 5-second clips of a puffin, claymation style”입니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**제작자**: 고급 NVIDIA 카드로 렌더당 요금 없이 만들려는 분.",
          "**Mac 사용자**: macOS 26과 32GB 이상.",
          "**부적합**: 그래픽 메모리가 작은 노트북과 Intel Mac."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**로컬에서 Pro 찾기.** LTX 2.5 Pro와 2.3 Pro는 API 전용입니다.",
          "**Hugging Face 약관 건너뛰기.** 2.5 가중치는 접근 제한이 있습니다.",
          "**비공개 프롬프트를 API로 보내기.** 기기에 남기려면 로컬 인코더를 선택하십시오.",
          "**디스크 공간 부족.** 모델에 100GB 이상, 추가 항목까지 최대 160GB가 필요합니다.",
          "**macOS 14·15에서 로컬 생성 기대.** macOS 26이 필요합니다.",
          "**사용자 보고(Mac):** 한 [미해결 이슈](https://github.com/Lightricks/LTX-Desktop/issues/186)에는 M2 Max와 1.3.1 버전에서 이미지 기반 10초 클립에 색 노이즈가 생기고 5초는 정상이었다고 적혀 있습니다."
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
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "핵심 차이": "여러 이미지·영상 모델용 노드 기반 워크플로"
          },
          {
            "앱": "[SwarmUI](/ko/power-local-llm/stableswarmui-review)",
            "플랫폼": "Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "ComfyUI 위의 더 간단한 웹 화면"
          }
        ],
        "note": "현재 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LTX Desktop은 무료입니까?",
            "a": "앱은 무료 오픈소스입니다. LTX API 생성은 유료이며 대규모 조직은 유료 모델 라이선스가 필요합니다."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "로컬 생성에는 Apple Silicon과 macOS 26이 필요합니다. 메모리가 작은 Mac과 Intel Mac은 클라우드 기능만 쓰거나 로컬 생성이 안 됩니다."
          },
          {
            "q": "API 키가 필요합니까?",
            "a": "아닙니다. LTX 키는 선택 사항이며, 쓰지 않으면 로컬 텍스트 인코더를 내려받으십시오."
          },
          {
            "q": "LTX Desktop 설치는 안전합니까?",
            "a": "Lightricks가 공개한 오픈소스 앱이며 생성은 사용자 하드웨어에서 이뤄집니다. [공식 릴리스](https://github.com/Lightricks/LTX-Desktop/releases/latest)에서만 내려받으십시오. 세 가지를 확인하십시오. 비공개 프롬프트에는 로컬 인코더를 쓰고, 원하면 통계를 끄고, Remote는 신뢰하는 네트워크에서만 사용합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "하드웨어가 충분하고 노드 그래프 없이 한 앱에서 영상을 만들고 싶다면 살펴볼 만합니다. 로컬 인코더를 고르고, 원하면 분석을 끄고, 상업적 작업 전에 모델 라이선스를 읽으십시오. GPU가 작다면 다른 방법을 먼저 검토하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LTX Desktop 저장소](https://github.com/Lightricks/LTX-Desktop): README, 설치, 개인정보, 텔레메트리 문서 (2026년 12월 25일 확인).",
          "[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)와 [릴리스](https://github.com/Lightricks/LTX-Desktop/releases) (2026년 12월 25일 확인).",
          "[제품 페이지](https://ltx.io/ltx-desktop)와 [개인정보 처리방침](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf) (2026년 12월 25일 확인)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ComfyUI Review](/ko/power-local-llm/comfyui-review)",
          "[SwarmUI Review](/ko/power-local-llm/stableswarmui-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
