// SDAI Review: open-source AI image generation client for Android and iOS (ShiftHackZ/SDAI-KMP)
// Slug: sdai-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/ShiftHackZ/SDAI-KMP (README, releases, commits, issues),
// sdai.moroz.cc (home, /privacy.html, /faq.html, /providers/*), Apple's iTunes lookup for app id 6778314183.
// F-Droid's robots.txt bars Anthropic agents: its pages were not read. No founder badge. No pictures (owner rule 2026-12-25).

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
    "theme": "Image & Video Generation",
    "title": "SDAI Review: AI Images on Your Phone or Your Own Server",
    "seoTitle": "SDAI Review: AI Images on Your Phone or Your Own Server",
    "intro": "SDAI is an open-source image generation app for Android and iOS that can run models on the phone or send your prompts to your own server or a cloud service. This review draws on the README, website, privacy policy and releases.",
    "metaDescription": "SDAI review: free open-source Android and iPhone app that makes images on the phone or through your own AUTOMATIC1111 or SwarmUI server.",
    "twitterDescription": "SDAI: one phone app for on-device image generation and for your own image server.",
    "audience": "Android and iPhone users who want on-device image generation or a mobile remote for their own image server and want to know the limits first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SDAI review",
    "targetKeywords": [
      "sdai review",
      "stable diffusion android app",
      "stable diffusion iphone app",
      "offline image generator phone",
      "automatic1111 mobile client",
      "sdai chatgpt oauth"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "originalSource": "https://github.com/ShiftHackZ/SDAI-KMP",
    "nugget": {
      "angle": "on-device generation or your own image server in one phone app",
      "fact": "The project lists on-device engines on Android and iOS and connections to your own AUTOMATIC1111, SwarmUI, Easy Diffusion or OpenAI-compatible server.",
      "sourceUrl": "https://sdai.moroz.cc/",
      "readDate": "2027-01-01"
    },
    "leadAnswerBlock": "**SDAI lets one Android or iPhone app make images either on the phone itself or on your own image server, such as AUTOMATIC1111 or SwarmUI, according to the project.** The app is free under AGPL-3.0 and also connects to cloud services.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes SDAI worth trying?",
        "answer": "One app covers both: on-device engines that work offline after a model download, and your own computer as the image server. Engines differ between Android and iPhone, and some are marked Alpha or experimental.",
        "bullets": [
          "On-device engines differ between Android and iPhone.",
          "Remote providers receive your prompts, input images and settings."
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
        "label": "Before You Install SDAI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is SDAI?",
        "anchor": "what-is-sdai"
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
        "label": "How to Set Up SDAI",
        "anchor": "setup"
      },
      {
        "label": "What the Project Describes",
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
        "label": "Images of People, Safety Settings and Data",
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
            "text": "SDAI is a mobile app for generating images with on-device models, your own image server or hosted image services."
          },
          {
            "type": "plain-terms",
            "text": "You install the app, choose where images should be made, download a model or enter a server address or API key, then type a prompt."
          }
        ],
        "items": [
          "Maintenance: GitHub release 1.4.1 is dated 31 December 2026; the App Store listed 1.4.0.",
          "Licence: AGPL-3.0-only; models and services have their own terms.",
          "Local engines: MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML and Bonsai, depending on platform.",
          "Cost: the app is free without ads according to the project; cloud providers may charge."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested SDAI. This review rests on the project’s own documentation, repository and releases."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install SDAI",
        "content": "**Decide where the images should be made: on the phone, on your computer or in the cloud.**",
        "items": [
          "The project calls on-device support beta on iOS and experimental and device-sensitive on Android.",
          "The ChatGPT OAuth provider is marked Beta, is text-to-image only and relies on an unofficial backend.",
          "If your server runs AUTOMATIC1111, note that its latest release, 1.10.1, dates from February 2025 and it may be unmaintained.",
          "GitHub release [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) fixes a SwarmUI connection problem on Android; update if generation fails on an older build.",
          "The App Store rates the app 17+."
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "What Is SDAI?",
        "content": [
          "**SDAI is a client that brings several image generation backends into one mobile app.** It connects to your own AUTOMATIC1111, SwarmUI, Easy Diffusion or OpenAI-compatible server, to hosted services, or runs supported models on the phone.",
          "Generated images are kept in a local gallery. Controls such as negative prompts, seed, steps or LoRA are only available where the chosen backend supports them; inpainting controls are listed for AUTOMATIC1111 only."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**SDAI is available from the App Store, Google Play, F-Droid and GitHub.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "Details": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "Option": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "Option": "APK",
            "Details": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "Option": "Website",
            "Details": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "Option": "Source code",
            "Details": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "GitHub offers 1.4.1; the App Store listed 1.4.0 on 1 January 2027. F-Droid listed 1.2.0 on that day. The Android builds differ: the F-Droid build leaves out Google MediaPipe."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Minimum system versions are known; the memory you need depends on the model.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "iPhone",
            "What the sources say": "iOS 17.0 or newer according to the App Store"
          },
          {
            "Item": "Android",
            "What the sources say": "Android 7.0 or newer according to the build configuration; MNN needs a 64-bit ARM device"
          },
          {
            "Item": "Storage",
            "What the sources say": "Models are downloaded separately; the project advises several GB of free space for its MNN model"
          },
          {
            "Item": "Memory",
            "What the sources say": "Larger models and resolutions need more memory; no single minimum found"
          }
        ],
        "note": "The app includes an on-device benchmark that the project suggests running before long generations."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up SDAI",
        "content": [
          "**The order follows the project’s description; screens can differ between Android and iPhone.**"
        ],
        "numberedItems": [
          "Install SDAI from the App Store, Google Play, F-Droid or GitHub.",
          "Choose a provider: your own server, a hosted service or an on-device engine.",
          "For your own server, enter its address; for a hosted service, enter your API key or sign in.",
          "For on-device use, download a model first.",
          "Type a prompt and generate; the project suggests running the on-device benchmark before long jobs."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What the Project Describes",
        "content": [],
        "items": [
          "**Own server.** AUTOMATIC1111, SwarmUI, Easy Diffusion and OpenAI-compatible image servers.",
          "**On the phone.** MNN and Bonsai on both systems, Core ML on iPhone, ONNX, MediaPipe and SDXL on Android.",
          "**Cloud services.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai and ArliAI.",
          "**Gallery.** Local history with image details, sharing and zip export; optional publishing to Civitai.",
          "**Upscaling.** Version 1.4.0 adds 2x or 4x on-device upscaling."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Offline on the phone.** Pick an on-device engine and generate without a connection after the model is downloaded.",
          "**Phone as remote.** Drive AUTOMATIC1111, SwarmUI or Easy Diffusion on your computer.",
          "**Finishing.** Upscale 2x or 4x on the device (added in 1.4.0) and export the gallery as a zip file."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Too little free space.** Models are downloaded separately; the project advises several GB of free space for its MNN model.",
          "**Wrong chip for MNN.** It needs a 64-bit ARM Android device.",
          "**Expecting the same controls everywhere.** Options such as inpainting depend on the chosen backend.",
          "**Old version with SwarmUI on Android.** Update to 1.4.1 if generation fails."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Images of People, Safety Settings and Data",
        "content": [
          "**Only edit photos of people with their permission, and do not create sexual or deceptive images of real people.** SDAI can take an input image for image-to-image generation. It exposes an NSFW or safety-checker setting for AI Horde, Fal.ai and its Core ML engine; what is allowed also depends on the model and service you use.",
          "According to the privacy policy (effective 14 November 2026), the app has no ads or telemetry and keeps settings and images on the device. Remote providers receive prompts, input images, settings and keys as needed. Publishing to Civitai is optional, public and off by default for automatic uploads."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. This page is not legal advice."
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
            "App": "[Draw Things](/power-local-llm/draw-things-review)",
            "Platforms": "Mac, iPhone, iPad",
            "Price / license": "Free; paid cloud option",
            "Key difference": "Apple devices including Mac, with its own local engine"
          },
          {
            "App": "[Easy Diffusion](/power-local-llm/easy-diffusion-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / custom licence",
            "Key difference": "A desktop installation that SDAI can use as its server"
          }
        ],
        "note": "Choose Draw Things for a local generator on Apple devices; run Easy Diffusion on a computer if you want your phone to drive it through SDAI."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SDAI free?",
            "a": "The project says the app is free and open source with no ads; donations are optional. Hosted providers may charge for their own service."
          },
          {
            "q": "Is SDAI made by Stability AI?",
            "a": "No. The project states that it is not affiliated with, endorsed by or sponsored by Stability AI or the Stable Diffusion project."
          },
          {
            "q": "Can I use my ChatGPT account?",
            "a": "There is a Beta device-code sign-in, which the project calls unofficial. Account access and limits apply and it may stop working."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SDAI is a flexible, open-source front end for people who want one phone app for their own image server and on-device experiments. It suits users comfortable with setup and early-stage local engines. If you want a settled local generator on iPhone, compare Draw Things first, and do not build a workflow on the unofficial ChatGPT option."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — providers and downloads, read 25 December 2026",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, platform matrix and issues",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — version and APK files, 31 December 2026.",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — data flows, effective 14 November 2026",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — unofficial sign-in notes"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Draw Things Review](/power-local-llm/draw-things-review) — local image generation on Apple devices.",
          "[Easy Diffusion Review](/power-local-llm/easy-diffusion-review) — an easy local Stable Diffusion install on a computer.",
          "[Local AI software directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "SDAI Review: AI Images on Your Phone or Your Own Server",
      "description": "SDAI review: free open-source Android and iPhone app that makes images on the phone or through your own AUTOMATIC1111 or SwarmUI server.",
      "url": "https://www.promptquorum.com/power-local-llm/sdai-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Android and iPhone users who want to generate images on the phone or through their own server"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "SDAI"
        },
        {
          "@type": "Thing",
          "name": "Stable Diffusion"
        },
        {
          "@type": "Thing",
          "name": "Image generation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/sdai-review"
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
          "name": "SDAI Review",
          "item": "https://www.promptquorum.com/power-local-llm/sdai-review"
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
    "title": "SDAI Review: KI-Bilder auf dem Handy oder eigenen Server",
    "seoTitle": "SDAI Review: KI-Bilder auf dem Handy oder eigenen Server",
    "intro": "SDAI ist eine Open-Source-App zur Bilderzeugung für Android und iOS, die Modelle auf dem Handy ausführt oder Prompts an den eigenen Server oder einen Cloud-Dienst schickt. Diese Rezension stützt sich auf README, Website, Datenschutzerklärung und Releases.",
    "metaDescription": "SDAI: kostenlose Open-Source-App für Android und iPhone, die Bilder auf dem Handy oder über den eigenen AUTOMATIC1111- oder SwarmUI-Server erzeugt.",
    "twitterDescription": "SDAI: eine Handy-App für Bilderzeugung auf dem Gerät und für den eigenen Bildserver.",
    "audience": "Android- und iPhone-Nutzer, die Bilder lokal erzeugen oder ihren Bildserver vom Telefon steuern wollen und vorher die Grenzen kennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SDAI Review",
    "targetKeywords": [
      "sdai review",
      "stable diffusion android app",
      "stable diffusion iphone app",
      "bildgenerator offline handy",
      "automatic1111 handy app",
      "sdai chatgpt login"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**Mit SDAI erzeugt eine App für Android oder iPhone Bilder wahlweise auf dem Handy selbst oder auf dem eigenen Bildserver wie AUTOMATIC1111 oder SwarmUI, so das Projekt.** Die App ist unter AGPL-3.0 kostenlos und verbindet sich auch mit Cloud-Diensten.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich SDAI?",
        "answer": "Eine App für beides: Engines auf dem Gerät, die nach dem Modell-Download offline arbeiten, und der eigene Rechner als Bildserver. Die Engines unterscheiden sich zwischen Android und iPhone, einige sind als Alpha oder experimentell markiert.",
        "bullets": [
          "Die Engines auf dem Gerät unterscheiden sich zwischen Android und iPhone.",
          "Entfernte Anbieter erhalten Prompts, Eingabebilder und Einstellungen."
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
        "label": "Vor der Installation von SDAI",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist SDAI?",
        "anchor": "what-is-sdai"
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
        "label": "SDAI einrichten",
        "anchor": "setup"
      },
      {
        "label": "Was das Projekt beschreibt",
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
        "label": "Bilder von Personen, Schutzeinstellungen und Daten",
        "anchor": "privacy"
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
            "text": "SDAI ist eine Handy-App zur Bilderzeugung mit Modellen auf dem Gerät, dem eigenen Bildserver oder gehosteten Diensten."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App, wählen, wo die Bilder entstehen, laden ein Modell oder tragen Serveradresse oder API-Schlüssel ein und schreiben einen Prompt."
          }
        ],
        "items": [
          "Pflege: GitHub-Release 1.4.1 vom 31. Dezember 2026; im App Store stand 1.4.0.",
          "Lizenz: AGPL-3.0-only; Modelle und Dienste haben eigene Bedingungen.",
          "Lokale Engines: je nach Plattform MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML und Bonsai.",
          "Kosten: Laut Projekt ist die App kostenlos und werbefrei; Cloud-Anbieter können Geld verlangen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat SDAI nicht selbst ausprobiert. Diese Rezension stützt sich auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von SDAI",
        "content": "**Entscheiden Sie zuerst, wo die Bilder entstehen sollen: Telefon, Computer oder Cloud.**",
        "items": [
          "Laut Projekt ist die Verarbeitung auf dem Gerät unter iOS im Beta-Stadium, unter Android experimentell und geräteabhängig.",
          "Der Anbieter ChatGPT OAuth ist als Beta markiert, kann nur Text zu Bild und stützt sich auf ein inoffizielles Backend.",
          "Läuft auf Ihrem Server AUTOMATIC1111: Die neueste Version 1.10.1 stammt vom Februar 2025, das Projekt wird womöglich nicht mehr gepflegt.",
          "GitHub-Release [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) behebt ein SwarmUI-Verbindungsproblem unter Android; aktualisieren Sie, falls die Erzeugung in älteren Versionen fehlschlägt.",
          "Der App Store stuft die App ab 17 Jahren ein."
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "Was ist SDAI?",
        "content": [
          "**SDAI ist ein Client, der mehrere Wege der Bilderzeugung in einer App bündelt.** Er verbindet sich mit eigenen Servern wie AUTOMATIC1111, SwarmUI, Easy Diffusion oder OpenAI-kompatiblen Diensten, mit gehosteten Angeboten oder führt Modelle auf dem Telefon aus.",
          "Erzeugte Bilder landen in einer lokalen Galerie. Regler wie Negativ-Prompt, Seed, Schritte oder LoRA gibt es nur, wo das Backend sie unterstützt; Inpainting ist nur für AUTOMATIC1111 aufgeführt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**SDAI gibt es im App Store, bei Google Play, F-Droid und auf GitHub.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "iPhone",
            "Angaben": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "Punkt": "Android",
            "Angaben": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "Punkt": "APK",
            "Angaben": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "GitHub bietet 1.4.1; im App Store stand am 1. Januar 2027 Version 1.4.0. F-Droid führte an diesem Tag Version 1.2.0. Die Android-Builds unterscheiden sich: Der F-Droid-Build enthält Google MediaPipe nicht."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Mindestversionen sind bekannt, der Speicherbedarf hängt vom Modell ab.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "iPhone",
            "Laut Quellen": "iOS 17.0 oder neuer laut App Store"
          },
          {
            "Punkt": "Android",
            "Laut Quellen": "Android 7.0 oder neuer laut Build-Konfiguration; MNN braucht ein 64-Bit-ARM-Gerät"
          },
          {
            "Punkt": "Speicherplatz",
            "Laut Quellen": "Modelle werden separat geladen; für das MNN-Modell rät das Projekt zu mehreren GB freiem Platz"
          },
          {
            "Punkt": "Arbeitsspeicher",
            "Laut Quellen": "Größere Modelle und Auflösungen brauchen mehr; keine einheitliche Mindestangabe gefunden"
          }
        ],
        "note": "Die App enthält einen Benchmark für das Gerät, den das Projekt vor längeren Läufen empfiehlt."
      },
      "setup": {
        "id": "setup",
        "title": "SDAI einrichten",
        "content": [
          "**Die Reihenfolge folgt der Projektbeschreibung; die Ansichten können zwischen Android und iPhone abweichen.**"
        ],
        "numberedItems": [
          "Installieren Sie SDAI aus App Store, Google Play, F-Droid oder von GitHub.",
          "Wählen Sie einen Anbieter: eigener Server, gehosteter Dienst oder Engine auf dem Gerät.",
          "Beim eigenen Server tragen Sie die Adresse ein, beim Dienst den API-Schlüssel oder die Anmeldung.",
          "Für die Nutzung auf dem Gerät laden Sie zuerst ein Modell.",
          "Prompt eingeben und erzeugen; das Projekt rät, vor langen Aufgaben den Benchmark auf dem Gerät laufen zu lassen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was das Projekt beschreibt",
        "content": [],
        "items": [
          "**Eigener Server.** AUTOMATIC1111, SwarmUI, Easy Diffusion und OpenAI-kompatible Bildserver.",
          "**Auf dem Telefon.** MNN und Bonsai auf beiden Systemen, Core ML auf dem iPhone, ONNX, MediaPipe und SDXL unter Android.",
          "**Cloud-Dienste.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai und ArliAI.",
          "**Galerie.** Lokaler Verlauf mit Bilddetails, Teilen und ZIP-Export; optional Veröffentlichen auf Civitai.",
          "**Hochskalieren.** Version 1.4.0 ergänzt zwei- oder vierfaches Hochskalieren auf dem Gerät."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Offline auf dem Handy.** Engine auf dem Gerät wählen und nach dem Modell-Download ohne Verbindung erzeugen.",
          "**Handy als Fernbedienung.** AUTOMATIC1111, SwarmUI oder Easy Diffusion auf dem Rechner steuern.",
          "**Nachbearbeiten.** 2x oder 4x auf dem Gerät hochskalieren (seit 1.4.0) und die Galerie als ZIP exportieren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Zu wenig Speicher.** Modelle werden separat geladen; für das MNN-Modell rät das Projekt zu mehreren GB frei.",
          "**Falscher Chip für MNN.** Es braucht ein Android-Gerät mit 64-Bit-ARM.",
          "**Gleiche Regler erwarten.** Optionen wie Inpainting hängen vom Backend ab.",
          "**Alte Version mit SwarmUI unter Android.** Bei Fehlern auf 1.4.1 aktualisieren."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Bilder von Personen, Schutzeinstellungen und Daten",
        "content": [
          "**Bearbeiten Sie Fotos von Menschen nur mit deren Zustimmung und erstellen Sie keine sexuellen oder täuschenden Bilder realer Personen.** SDAI kann ein Eingabebild für Bild-zu-Bild nutzen. Für AI Horde, Fal.ai und die Core-ML-Engine gibt es eine Einstellung zu NSFW beziehungsweise Sicherheitsprüfung; was erlaubt ist, hängt auch von Modell und Dienst ab.",
          "Laut Datenschutzerklärung (gültig ab 14. November 2026) hat die App weder Werbung noch Telemetrie und speichert Einstellungen und Bilder auf dem Gerät. Entfernte Anbieter erhalten nach Bedarf Prompts, Eingabebilder, Einstellungen und Schlüssel. Das Veröffentlichen auf Civitai ist optional und öffentlich, der automatische Upload ist standardmäßig aus."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Anbieters. Diese Seite ist keine Rechtsberatung."
          }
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
            "App": "[Draw Things](/de/power-local-llm/draw-things-review)",
            "Plattformen": "Mac, iPhone, iPad",
            "Preis / Lizenz": "Kostenlos; kostenpflichtige Cloud-Option",
            "Wichtigster Unterschied": "Für Apple-Geräte einschließlich Mac, mit eigener lokaler Engine"
          },
          {
            "App": "[Easy Diffusion](/de/power-local-llm/easy-diffusion-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / eigene Lizenz",
            "Wichtigster Unterschied": "Desktop-Installation, die SDAI als Server nutzen kann"
          }
        ],
        "note": "Wählen Sie Draw Things für lokale Erzeugung auf Apple-Geräten; betreiben Sie Easy Diffusion am Rechner, wenn das Handy ihn über SDAI steuern soll."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist SDAI kostenlos?",
            "a": "Laut Projekt ist die App kostenlos, quelloffen und werbefrei; Spenden sind freiwillig. Gehostete Anbieter können für ihren Dienst Geld verlangen."
          },
          {
            "q": "Stammt SDAI von Stability AI?",
            "a": "Nein. Das Projekt erklärt, weder mit Stability AI noch mit dem Stable-Diffusion-Projekt verbunden oder von ihnen unterstützt zu sein."
          },
          {
            "q": "Kann ich mein ChatGPT-Konto nutzen?",
            "a": "Es gibt eine Beta-Anmeldung per Gerätecode, die das Projekt inoffiziell nennt. Kontozugang und Limits gelten, und sie kann ausfallen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "SDAI ist ein flexibles, quelloffenes Frontend für alle, die eine Handy-App für den eigenen Bildserver und Experimente auf dem Gerät suchen. Es passt zu Nutzern, denen Einrichtung und frühe lokale Engines nichts ausmachen. Wer auf dem iPhone einen ausgereiften lokalen Generator will, sollte zuerst Draw Things vergleichen, und auf die inoffizielle ChatGPT-Option sollte kein Arbeitsablauf bauen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — Anbieter und Downloads, gelesen am 25. Dezember 2026",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, Plattformtabelle und Issues",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — Version und APK-Dateien, 31. Dezember 2026.",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — Datenflüsse, gültig ab 14. November 2026",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — Hinweise zur inoffiziellen Anmeldung"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Draw Things Review](/de/power-local-llm/draw-things-review) — lokale Bilderzeugung auf Apple-Geräten.",
          "[Easy Diffusion Review](/de/power-local-llm/easy-diffusion-review) — eine einfache lokale Stable-Diffusion-Installation auf dem Computer.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Reseña de SDAI: imágenes con IA en el móvil o tu servidor",
    "seoTitle": "Reseña de SDAI: imágenes con IA en el móvil o tu servidor",
    "intro": "SDAI es una app de código abierto para generar imágenes en Android e iOS que puede ejecutar modelos en el móvil o enviar tus prompts a tu servidor o a un servicio en la nube. Esta reseña se basa en el README, la web, la política de privacidad y las versiones.",
    "metaDescription": "Reseña de SDAI: app gratis de código abierto para Android y iPhone que crea imágenes en el móvil o con tu servidor AUTOMATIC1111 o en SwarmUI.",
    "twitterDescription": "SDAI: una app de móvil para generar imágenes en el dispositivo o con tu propio servidor.",
    "audience": "Usuarios de Android e iPhone que quieren generar imágenes en local o manejar su servidor de imágenes desde el móvil y conocer antes los límites.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de SDAI",
    "targetKeywords": [
      "sdai reseña",
      "stable diffusion app android",
      "stable diffusion iphone",
      "generador de imágenes sin conexión",
      "cliente móvil automatic1111",
      "sdai chatgpt oauth"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**Con SDAI, una app para Android o iPhone crea imágenes en el propio móvil o en tu servidor de imágenes, como AUTOMATIC1111 o SwarmUI, según el proyecto.** Es gratis bajo AGPL-3.0 y también se conecta a servicios en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar SDAI?",
        "answer": "Una sola app cubre ambas cosas: motores en el dispositivo que funcionan sin conexión tras descargar un modelo y tu ordenador como servidor. Los motores difieren entre Android e iPhone y algunos figuran como Alpha o experimentales.",
        "bullets": [
          "Los motores en el dispositivo difieren entre Android e iPhone.",
          "Los proveedores remotos reciben tus prompts, imágenes de entrada y ajustes."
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
        "label": "Antes de instalar SDAI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es SDAI?",
        "anchor": "what-is-sdai"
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
        "label": "Cómo configurar SDAI",
        "anchor": "setup"
      },
      {
        "label": "Lo que describe el proyecto",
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
        "label": "Imágenes de personas, filtros de seguridad y datos",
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
            "text": "SDAI es una app móvil para generar imágenes con modelos en el dispositivo, tu servidor de imágenes o servicios alojados."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app, eliges dónde crear las imágenes, descargas un modelo o escribes la dirección del servidor o una clave API y luego un prompt."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.4.1 de GitHub es del 31 de diciembre de 2026; la App Store mostraba la 1.4.0.",
          "Licencia: AGPL-3.0-only; modelos y servicios tienen sus condiciones.",
          "Motores locales: MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML y Bonsai según la plataforma.",
          "Coste: según el proyecto, la app es gratuita y sin anuncios; los proveedores en la nube pueden cobrar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado SDAI de forma práctica. Esta reseña se basa en la documentación, el repositorio y las versiones publicadas del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar SDAI",
        "content": "**Decide primero dónde se crearán las imágenes: teléfono, ordenador o nube.**",
        "items": [
          "El proyecto considera la generación en el dispositivo beta en iOS y experimental y dependiente del aparato en Android.",
          "El proveedor ChatGPT OAuth está en beta, solo crea imágenes a partir de texto y depende de una vía no oficial.",
          "Si tu servidor usa AUTOMATIC1111: su última versión, la 1.10.1, es de febrero de 2025 y puede estar sin mantenimiento.",
          "La versión [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) de GitHub corrige un problema de conexión con SwarmUI en Android; actualiza si la generación falla en una versión anterior.",
          "La App Store clasifica la app para mayores de 17 años."
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "¿Qué es SDAI?",
        "content": [
          "**SDAI es un cliente que reúne varias formas de generar imágenes en una app móvil.** Se conecta a tus servidores AUTOMATIC1111, SwarmUI, Easy Diffusion o compatibles con OpenAI, a servicios alojados o ejecuta modelos en el teléfono.",
          "Las imágenes van a una galería local. Controles como prompt negativo, semilla, pasos o LoRA solo aparecen si el motor los admite; el inpainting figura solo para AUTOMATIC1111."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**SDAI está en la App Store, Google Play, F-Droid y GitHub.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "iPhone",
            "Detalles": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "Opción": "Android",
            "Detalles": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "Opción": "APK",
            "Detalles": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "GitHub ofrece la 1.4.1; la App Store mostraba la 1.4.0 el 1 de enero de 2027. F-Droid mostraba la 1.2.0 ese día. Las compilaciones de Android difieren: la de F-Droid no incluye Google MediaPipe."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Se conocen las versiones mínimas; la memoria necesaria depende del modelo.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "iPhone",
            "Lo que dicen las fuentes": "iOS 17.0 o posterior según la App Store"
          },
          {
            "Elemento": "Android",
            "Lo que dicen las fuentes": "Android 7.0 o posterior según la configuración de compilación; MNN requiere un dispositivo ARM de 64 bits"
          },
          {
            "Elemento": "Almacenamiento",
            "Lo que dicen las fuentes": "Los modelos se descargan aparte; el proyecto aconseja varios GB libres para su modelo MNN"
          },
          {
            "Elemento": "Memoria",
            "Lo que dicen las fuentes": "Modelos y resoluciones mayores piden más; no hallamos un mínimo único"
          }
        ],
        "note": "La app incluye una prueba de rendimiento que el proyecto recomienda antes de generaciones largas."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar SDAI",
        "content": [
          "**El orden sigue la descripción del proyecto; las pantallas pueden variar entre Android e iPhone.**"
        ],
        "numberedItems": [
          "Instala SDAI desde la App Store, Google Play, F-Droid o GitHub.",
          "Elige un proveedor: tu servidor, un servicio alojado o un motor en el dispositivo.",
          "Para tu servidor, escribe su dirección; para un servicio, tu clave de API o inicia sesión.",
          "Para usarlo en el dispositivo, descarga antes un modelo.",
          "Escribe un prompt y genera; el proyecto sugiere ejecutar el benchmark antes de trabajos largos."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Lo que describe el proyecto",
        "content": [],
        "items": [
          "**Tu servidor.** AUTOMATIC1111, SwarmUI, Easy Diffusion y servidores compatibles con OpenAI.",
          "**En el teléfono.** MNN y Bonsai en ambos sistemas, Core ML en iPhone, ONNX, MediaPipe y SDXL en Android.",
          "**Servicios en la nube.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai y ArliAI.",
          "**Galería.** Historial local con detalles, compartir y exportar en zip; publicación opcional en Civitai.",
          "**Escalado.** La versión 1.4.0 añade escalado 2x o 4x en el dispositivo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Sin conexión en el móvil.** Elige un motor local y genera sin red tras descargar el modelo.",
          "**El móvil como mando.** Controla AUTOMATIC1111, SwarmUI o Easy Diffusion en tu ordenador.",
          "**Acabado.** Amplía 2x o 4x en el dispositivo (desde la 1.4.0) y exporta la galería en zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Poco espacio libre.** Los modelos se descargan aparte; para el modelo MNN el proyecto aconseja varios GB libres.",
          "**Chip incompatible con MNN.** Necesita Android con ARM de 64 bits.",
          "**Esperar los mismos controles.** Opciones como el inpainting dependen del backend.",
          "**Versión antigua con SwarmUI en Android.** Actualiza a la 1.4.1 si falla."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Imágenes de personas, filtros de seguridad y datos",
        "content": [
          "**Edita fotos de personas solo con su permiso y no crees imágenes sexuales ni engañosas de personas reales.** SDAI admite una imagen de entrada para generar de imagen a imagen. Ofrece un ajuste NSFW o de verificador de seguridad para AI Horde, Fal.ai y su motor Core ML; lo permitido depende también del modelo y del servicio.",
          "Según la política de privacidad (vigente desde el 14 de noviembre de 2026), la app no tiene anuncios ni telemetría y guarda ajustes e imágenes en el dispositivo. Los proveedores remotos reciben según haga falta prompts, imágenes, ajustes y claves. Publicar en Civitai es opcional y público, y la subida automática está desactivada por defecto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del desarrollador. Esta página no es asesoramiento legal."
          }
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Draw Things](/es/power-local-llm/draw-things-review)",
            "Plataformas": "Mac, iPhone, iPad",
            "Precio / licencia": "Gratis; opción de nube de pago",
            "Diferencia principal": "Para dispositivos Apple, incluido Mac, con su propio motor local"
          },
          {
            "App": "[Easy Diffusion](/es/power-local-llm/easy-diffusion-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / licencia propia",
            "Diferencia principal": "Instalación de escritorio que SDAI puede usar como servidor"
          }
        ],
        "note": "Elige Draw Things para generar en local en dispositivos Apple; ejecuta Easy Diffusion en un ordenador si quieres manejarlo desde el móvil con SDAI."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SDAI es gratis?",
            "a": "Según el proyecto, la app es gratuita, de código abierto y sin anuncios; las donaciones son voluntarias. Los proveedores alojados pueden cobrar por su servicio."
          },
          {
            "q": "¿SDAI es de Stability AI?",
            "a": "No. El proyecto declara que no está afiliado a Stability AI ni al proyecto Stable Diffusion, ni cuenta con su aval o patrocinio."
          },
          {
            "q": "¿Puedo usar mi cuenta de ChatGPT?",
            "a": "Hay un inicio de sesión beta con código de dispositivo que el proyecto llama no oficial. Se aplican los límites de la cuenta y puede dejar de funcionar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "SDAI es una interfaz flexible y de código abierto para quien quiere una sola app móvil para su servidor de imágenes y pruebas en el dispositivo. Encaja con usuarios cómodos con la configuración y con motores locales aún tempranos. Para un generador local más asentado en iPhone, compara antes Draw Things, y no bases un flujo de trabajo en la opción no oficial de ChatGPT."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — proveedores y descargas, leídos el 25 de diciembre de 2026",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, tabla de plataformas e incidencias",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — versión y archivos APK, 31 de diciembre de 2026.",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — flujos de datos, vigente desde el 14 de noviembre de 2026",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — notas sobre el acceso no oficial"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Draw Things Review](/es/power-local-llm/draw-things-review) — generación local de imágenes en dispositivos Apple.",
          "[Easy Diffusion Review](/es/power-local-llm/easy-diffusion-review) — una instalación local sencilla de Stable Diffusion en el ordenador.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Avis SDAI : images IA sur le téléphone ou votre serveur",
    "seoTitle": "Avis SDAI : images IA sur le téléphone ou votre serveur",
    "intro": "SDAI est une appli open source de génération d’images pour Android et iOS, qui exécute des modèles sur le téléphone ou envoie vos prompts à votre serveur ou à un service cloud. Cet avis s’appuie sur le README, le site, la politique de confidentialité et les versions.",
    "metaDescription": "Avis SDAI : appli gratuite open source pour Android et iPhone qui crée des images sur le téléphone ou via votre serveur AUTOMATIC1111 ou SwarmUI.",
    "twitterDescription": "SDAI : une appli mobile pour générer des images sur l’appareil ou avec votre propre serveur.",
    "audience": "Utilisateurs d’Android et d’iPhone qui veulent générer des images en local ou piloter leur serveur d’images et connaître d’abord les limites.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis SDAI",
    "targetKeywords": [
      "sdai avis",
      "stable diffusion application android",
      "stable diffusion iphone",
      "générateur d’images hors ligne",
      "client mobile automatic1111",
      "sdai connexion chatgpt"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**Avec SDAI, une appli Android ou iPhone crée des images soit sur le téléphone lui-même, soit sur votre serveur d’images tel qu’AUTOMATIC1111 ou SwarmUI, selon le projet.** Elle est gratuite sous AGPL-3.0 et se connecte aussi à des services cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer SDAI ?",
        "answer": "Une seule appli couvre les deux : des moteurs embarqués qui marchent hors ligne après téléchargement d’un modèle, et votre ordinateur comme serveur. Les moteurs diffèrent entre Android et iPhone, certains sont marqués Alpha ou expérimentaux.",
        "bullets": [
          "Les moteurs embarqués diffèrent entre Android et iPhone.",
          "Les fournisseurs distants reçoivent vos prompts, images d’entrée et réglages."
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
        "label": "Avant d’installer SDAI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que SDAI ?",
        "anchor": "what-is-sdai"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Installer et configurer SDAI",
        "anchor": "setup"
      },
      {
        "label": "Ce que décrit le projet",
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
        "label": "Images de personnes, filtres de sécurité et données",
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
            "text": "SDAI est une application mobile de génération d’images avec des modèles embarqués, votre serveur d’images ou des services hébergés."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’application, choisissez où créer les images, téléchargez un modèle ou saisissez une adresse de serveur ou une clé API, puis écrivez un prompt."
          }
        ],
        "items": [
          "Maintenance : la version GitHub 1.4.1 date du 31 décembre 2026 ; l’App Store affichait la 1.4.0.",
          "Licence : AGPL-3.0-only ; les modèles et services ont leurs conditions.",
          "Moteurs locaux : MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML et Bonsai selon la plateforme.",
          "Coût : selon le projet, l’application est gratuite et sans publicité ; les fournisseurs cloud peuvent facturer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé SDAI en pratique. Cet avis repose sur la documentation, le dépôt et les versions publiées par le projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer SDAI",
        "content": "**Décidez d’abord où les images seront créées : téléphone, ordinateur ou cloud.**",
        "items": [
          "Le projet qualifie la génération embarquée de bêta sur iOS, et d’expérimentale et dépendante de l’appareil sur Android.",
          "Le fournisseur ChatGPT OAuth est en bêta, limité au texte vers image et repose sur un accès non officiel.",
          "Si votre serveur utilise AUTOMATIC1111 : sa dernière version, la 1.10.1, date de février 2025 et le projet n’est peut-être plus maintenu.",
          "La version GitHub [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) corrige un problème de connexion à SwarmUI sur Android ; mettez à jour si la génération échoue avec une version antérieure.",
          "L’App Store classe l’application 17 ans et plus."
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "Qu’est-ce que SDAI ?",
        "content": [
          "**SDAI est un client qui réunit plusieurs moyens de générer des images dans une application mobile.** Il se connecte à vos serveurs AUTOMATIC1111, SwarmUI, Easy Diffusion ou compatibles OpenAI, à des services hébergés, ou exécute des modèles sur le téléphone.",
          "Les images vont dans une galerie locale. Les réglages comme le prompt négatif, la graine, les étapes ou les LoRA ne sont disponibles que si le moteur les prend en charge ; la retouche par masque n’est indiquée que pour AUTOMATIC1111."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**SDAI est disponible sur l’App Store, Google Play, F-Droid et GitHub.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "Détails": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "Option": "Android",
            "Détails": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "Option": "APK",
            "Détails": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "Option": "Site web",
            "Détails": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "Option": "Code source",
            "Détails": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "GitHub propose la 1.4.1 ; l’App Store affichait la 1.4.0 le 1er janvier 2027. F-Droid affichait la 1.2.0 ce jour-là. Les builds Android diffèrent : celui de F-Droid n’inclut pas Google MediaPipe."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Les versions minimales sont connues ; la mémoire nécessaire dépend du modèle.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "iPhone",
            "Ce que disent les sources": "iOS 17.0 ou plus récent selon l’App Store"
          },
          {
            "Élément": "Android",
            "Ce que disent les sources": "Android 7.0 ou plus récent selon la configuration de compilation ; MNN exige un appareil ARM 64 bits"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "Modèles téléchargés à part ; le projet conseille plusieurs Go libres pour son modèle MNN"
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "Les grands modèles et hautes résolutions en demandent plus ; aucun minimum unique trouvé"
          }
        ],
        "note": "L’application intègre un test de performance que le projet conseille avant les longues générations."
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer SDAI",
        "content": [
          "**L’ordre suit la description du projet ; les écrans peuvent différer entre Android et iPhone.**"
        ],
        "numberedItems": [
          "Installez SDAI depuis l’App Store, Google Play, F-Droid ou GitHub.",
          "Choisissez un fournisseur : votre serveur, un service hébergé ou un moteur embarqué.",
          "Pour votre serveur, saisissez son adresse ; pour un service, votre clé d’API ou connectez-vous.",
          "Pour l’usage sur l’appareil, téléchargez d’abord un modèle.",
          "Saisissez un prompt et générez ; le projet conseille de lancer le benchmark avant les longues tâches."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que décrit le projet",
        "content": [],
        "items": [
          "**Votre serveur.** AUTOMATIC1111, SwarmUI, Easy Diffusion et serveurs compatibles OpenAI.",
          "**Sur le téléphone.** MNN et Bonsai sur les deux systèmes, Core ML sur iPhone, ONNX, MediaPipe et SDXL sur Android.",
          "**Services cloud.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai et ArliAI.",
          "**Galerie.** Historique local avec détails, partage et export zip ; publication facultative sur Civitai.",
          "**Agrandissement.** La version 1.4.0 ajoute l’agrandissement 2x ou 4x sur l’appareil."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Hors ligne sur le téléphone.** Choisissez un moteur embarqué et générez sans réseau après le téléchargement du modèle.",
          "**Téléphone en télécommande.** Pilotez AUTOMATIC1111, SwarmUI ou Easy Diffusion sur votre ordinateur.",
          "**Finitions.** Agrandissez 2x ou 4x sur l’appareil (depuis la 1.4.0) et exportez la galerie en zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Espace insuffisant.** Les modèles se téléchargent à part ; pour le modèle MNN, le projet conseille plusieurs Go libres.",
          "**Puce non compatible MNN.** Il faut un Android ARM 64 bits.",
          "**Attendre les mêmes réglages partout.** Des options comme l’inpainting dépendent du backend.",
          "**Ancienne version avec SwarmUI sur Android.** Passez à la 1.4.1 en cas d’échec."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Images de personnes, filtres de sécurité et données",
        "content": [
          "**Ne retouchez des photos de personnes qu’avec leur accord et ne créez pas d’images sexuelles ou trompeuses de personnes réelles.** SDAI accepte une image d’entrée pour la génération image vers image. Il propose un réglage NSFW ou de filtre de sécurité pour AI Horde, Fal.ai et son moteur Core ML ; ce qui est permis dépend aussi du modèle et du service.",
          "Selon la politique de confidentialité (en vigueur depuis le 14 novembre 2026), l’application n’a ni publicité ni télémétrie et conserve réglages et images sur l’appareil. Les fournisseurs distants reçoivent au besoin prompts, images, réglages et clés. La publication sur Civitai est facultative, publique et l’envoi automatique est désactivé par défaut."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur. Cette page ne constitue pas un conseil juridique."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Appli": "[Draw Things](/fr/power-local-llm/draw-things-review)",
            "Plateformes": "Mac, iPhone, iPad",
            "Prix / licence": "Gratuit ; option cloud payante",
            "Différence principale": "Pour les appareils Apple, Mac compris, avec son propre moteur local"
          },
          {
            "Appli": "[Easy Diffusion](/fr/power-local-llm/easy-diffusion-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / licence propre",
            "Différence principale": "Installation de bureau que SDAI peut utiliser comme serveur"
          }
        ],
        "note": "Choisissez Draw Things pour générer en local sur les appareils Apple ; lancez Easy Diffusion sur un ordinateur si votre téléphone doit le piloter via SDAI."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SDAI est-il gratuit ?",
            "a": "Selon le projet, l’application est gratuite, open source et sans publicité ; les dons sont facultatifs. Les fournisseurs hébergés peuvent facturer leur service."
          },
          {
            "q": "SDAI vient-il de Stability AI ?",
            "a": "Non. Le projet déclare n’être ni affilié à Stability AI ou au projet Stable Diffusion, ni approuvé ou parrainé par eux."
          },
          {
            "q": "Puis-je utiliser mon compte ChatGPT ?",
            "a": "Une connexion bêta par code appareil existe, que le projet qualifie de non officielle. Les limites du compte s’appliquent et elle peut cesser de fonctionner."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SDAI est une interface open source et souple pour qui veut une seule application mobile pour son serveur d’images et des essais embarqués. Elle convient aux utilisateurs à l’aise avec la configuration et des moteurs locaux encore jeunes. Pour un générateur local plus établi sur iPhone, comparez d’abord Draw Things, et ne bâtissez pas un flux de travail sur l’option ChatGPT non officielle."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — fournisseurs et téléchargements, lus le 25 décembre 2026",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, tableau des plateformes et tickets",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — version et fichiers APK, 31 décembre 2026.",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — flux de données, en vigueur au 14 novembre 2026",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — notes sur la connexion non officielle"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Draw Things Review](/fr/power-local-llm/draw-things-review) — génération d’images en local sur les appareils Apple.",
          "[Easy Diffusion Review](/fr/power-local-llm/easy-diffusion-review) — une installation locale simple de Stable Diffusion sur ordinateur.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "SDAIレビュー：スマホでも自前サーバーでもAI画像生成",
    "seoTitle": "SDAIレビュー：スマホでも自前サーバーでもAI画像生成",
    "intro": "SDAIはAndroidとiOS向けのオープンソース画像生成アプリで、端末内でモデルを動かすことも、自分のサーバーやクラウドにプロンプトを送ることもできます。本レビューはREADME、公式サイト、プライバシーポリシー、リリース情報に基づきます。",
    "metaDescription": "SDAIレビュー：端末上や自分のAUTOMATIC1111・SwarmUIサーバーで画像を生成できる、Android・iPhone向けの無料オープンソースアプリ。",
    "twitterDescription": "SDAI：端末内の画像生成と自前の画像サーバーを1つのスマホアプリで。",
    "audience": "端末内で画像生成したい、または自分の画像サーバーをスマホから操作したいAndroid・iPhoneユーザーで、先に制限を知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SDAI レビュー",
    "targetKeywords": [
      "sdai レビュー",
      "stable diffusion android アプリ",
      "stable diffusion iphone",
      "オフライン 画像生成 スマホ",
      "automatic1111 スマホ",
      "sdai chatgpt ログイン"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**SDAIは1つのAndroid・iPhoneアプリで、端末そのもの、またはAUTOMATIC1111やSwarmUIなど自分の画像サーバーのどちらでも画像を作れます（開発プロジェクトによる）。** AGPL-3.0で無料、クラウドにも接続できます。",
    "quickAnswerTop": {
      "ja": {
        "question": "SDAIを試す理由は？",
        "answer": "1つのアプリで両方できることです。モデルを入れればオフラインで動く端末内エンジンと、自分のPCを画像サーバーにする使い方。エンジンはAndroidとiPhoneで異なり、AlphaやExperimental表示のものもあります。",
        "bullets": [
          "端末内エンジンはAndroidとiPhoneで異なります。",
          "外部の提供元にはプロンプト、入力画像、設定が送られます。"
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
        "label": "SDAIをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "SDAIとは",
        "anchor": "what-is-sdai"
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
        "label": "SDAIのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "プロジェクトが説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "人物の画像、安全設定、データ",
        "anchor": "privacy"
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
            "text": "SDAIは、端末内モデル、自分の画像サーバー、ホスト型サービスで画像を生成するスマホアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを入れて生成場所を選び、モデルをダウンロードするかサーバーアドレスやAPIキーを入力し、プロンプトを書きます。"
          }
        ],
        "items": [
          "メンテナンス：GitHubの1.4.1は2026年12月31日付。App Storeの掲載は1.4.0でした。",
          "ライセンス: AGPL-3.0-only。モデルとサービスには別の条件があります。",
          "端末内エンジン: 機種によりMNN、ONNX、MediaPipe、stable-diffusion.cpp、Core ML、Bonsai。",
          "費用: プロジェクトによるとアプリは無料で広告なし。クラウド事業者は有料の場合があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはSDAIを実機で検証していません。本レビューは公式ドキュメント、リポジトリ、リリース情報に基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SDAIをインストールする前に",
        "content": "**まず画像をどこで作るか、スマホ、PC、クラウドから決めてください。**",
        "items": [
          "端末内生成は、iOSではベータ、Androidでは実験的で機種に左右されるとされています。",
          "ChatGPT OAuthはベータで、テキストから画像のみ、非公式の接続方式に依存します。",
          "サーバーがAUTOMATIC1111の場合、最新リリース1.10.1は2025年2月のもので、保守が止まっている可能性があります。",
          "GitHubの[1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)はAndroidでのSwarmUI接続の不具合を修正しました。旧版で生成に失敗する場合は更新してください。",
          "App Storeの年齢区分は17歳以上です。"
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "SDAIとは",
        "content": [
          "**SDAIは複数の画像生成手段を一つのスマホアプリにまとめたクライアントです。** 自分のAUTOMATIC1111、SwarmUI、Easy Diffusion、OpenAI互換サーバーやホスト型サービスに接続するか、端末内でモデルを動かします。",
          "生成画像は端末内ギャラリーに保存されます。ネガティブプロンプト、シード、ステップ数、LoRAなどは対応する方式のみで、インペイントはAUTOMATIC1111向けに記載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**SDAIはApp Store、Google Play、F-Droid、GitHubで入手できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "iPhone",
            "内容": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "項目": "Android",
            "内容": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app)、[F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "項目": "APK",
            "内容": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "項目": "公式サイト",
            "内容": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "項目": "ソースコード",
            "内容": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "GitHubは1.4.1、App Storeは2027年1月1日時点で1.4.0です。同日、F-Droidは1.2.0でした。Androidはビルドごとに異なり、F-Droid版にはGoogle MediaPipeが含まれません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**最低OSバージョンは分かりますが、必要なメモリはモデル次第です。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "iPhone",
            "出典の記載": "App StoreによるとiOS 17.0以降"
          },
          {
            "項目": "Android",
            "出典の記載": "ビルド設定によるとAndroid 7.0以降。MNNは64ビットARM端末が必要"
          },
          {
            "項目": "ストレージ",
            "出典の記載": "モデルは別途ダウンロード。MNNモデルには数GBの空きが推奨されています"
          },
          {
            "項目": "メモリ",
            "出典の記載": "大きなモデルや解像度ほど必要。共通の最小値は見当たりません"
          }
        ],
        "note": "アプリには端末のベンチマーク機能があり、長い生成の前に実行するよう案内されています。"
      },
      "setup": {
        "id": "setup",
        "title": "SDAIのセットアップ手順",
        "content": [
          "**手順はプロジェクトの説明に沿っています。AndroidとiPhoneで画面が異なる場合があります。**"
        ],
        "numberedItems": [
          "App Store、Google Play、F-Droid、GitHubのいずれかからSDAIを入れます。",
          "接続先を選びます：自分のサーバー、ホスト型サービス、端末内エンジン。",
          "自分のサーバーはアドレスを、サービスはAPIキー入力かサインインをします。",
          "端末内で使う場合は先にモデルをダウンロードします。",
          "プロンプトを入力して生成します。長い処理の前には端末内ベンチマークの実行が推奨されています。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが説明する機能",
        "content": [],
        "items": [
          "**自分のサーバー。** AUTOMATIC1111、SwarmUI、Easy Diffusion、OpenAI互換の画像サーバー。",
          "**スマホ上。** MNNとBonsaiは両OS、Core MLはiPhone、ONNX・MediaPipe・SDXLはAndroid。",
          "**クラウド。** AI Horde、Hugging Face、OpenAI、ChatGPT OAuth、Stability AI、Fal.ai、ArliAI。",
          "**ギャラリー。** 端末内の履歴、詳細表示、共有、zip書き出し。Civitaiへの投稿は任意。",
          "**拡大。** 1.4.0で端末内の2倍・4倍アップスケールが追加されました。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**スマホ単体でオフライン。** 端末内エンジンを選び、モデル取得後は通信なしで生成します。",
          "**スマホをリモコンに。** PC上のAUTOMATIC1111、SwarmUI、Easy Diffusionを操作します。",
          "**仕上げ。** 端末内で2倍・4倍に拡大し（1.4.0で追加）、ギャラリーをzipで書き出します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**空き容量不足。** モデルは別途取得します。MNNモデルには数GBの空きが推奨されています。",
          "**MNN非対応のチップ。** 64ビットARMのAndroid端末が必要です。",
          "**どこでも同じ設定と思う。** インペイントなどはバックエンド次第です。",
          "**旧版でのSwarmUI（Android）。** 失敗する場合は1.4.1へ更新します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "人物の画像、安全設定、データ",
        "content": [
          "**人物の写真は本人の許可を得て編集し、実在の人の性的な画像や誤解を招く画像は作らないでください。** SDAIは入力画像から画像を生成できます。AI Horde、Fal.ai、Core MLエンジンにはNSFWや安全チェックの設定があり、何が許されるかはモデルとサービスにもよります。",
          "プライバシーポリシー（2026年11月14日施行）によると、広告やテレメトリはなく、設定と画像は端末に保存されます。外部の提供元には必要に応じてプロンプト、入力画像、設定、キーが送られます。Civitaiへの投稿は任意で公開され、自動投稿は初期設定で無効です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上は開発者の説明です。本ページは法的助言ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Draw Things](/ja/power-local-llm/draw-things-review)",
            "対応環境": "Mac, iPhone, iPad",
            "価格・ライセンス": "無料、有料クラウドあり",
            "主な違い": "MacもふくむApple端末向けで独自のローカルエンジン"
          },
          {
            "アプリ": "[Easy Diffusion](/ja/power-local-llm/easy-diffusion-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格・ライセンス": "無料 / 独自ライセンス",
            "主な違い": "SDAIのサーバーにできるPC向けの導入版"
          }
        ],
        "note": "Apple端末でローカル生成するならDraw Things、PCでEasy Diffusionを動かしてスマホからSDAIで操作する方法もあります。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SDAIは無料ですか？",
            "a": "プロジェクトによると、無料のオープンソースで広告はなく、寄付は任意です。外部の提供元は利用料がかかる場合があります。"
          },
          {
            "q": "SDAIはStability AI製ですか？",
            "a": "いいえ。Stability AIやStable Diffusionプロジェクトとの提携、承認、後援はないと明記されています。"
          },
          {
            "q": "ChatGPTのアカウントは使えますか？",
            "a": "端末コードによるベータ版ログインがありますが、非公式とされています。アカウントの制限が適用され、使えなくなる可能性があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "SDAIは、自分の画像サーバーと端末内の実験を一つのアプリで扱いたい人向けの、柔軟なオープンソースの操作アプリです。設定や発展途上のローカルエンジンに抵抗がない人に向きます。iPhoneでより実績のあるローカル生成を求めるなら先にDraw Thingsを比較し、非公式のChatGPT機能に作業を依存させないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — 提供元とダウンロード、2026年12月25日確認",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README、対応表、Issue",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — バージョンとAPK、2026年12月31日。",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — データの流れ、2026年11月14日施行",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — 非公式ログインの注意"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Draw Things Review](/ja/power-local-llm/draw-things-review) — Apple端末でのローカル画像生成。",
          "[Easy Diffusion Review](/ja/power-local-llm/easy-diffusion-review) — PCで手軽に使えるローカルStable Diffusion。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Análise do SDAI: imagens com IA no celular ou seu servidor",
    "seoTitle": "Análise do SDAI: imagens com IA no celular ou seu servidor",
    "intro": "O SDAI é um app de código aberto para gerar imagens em Android e iOS que roda modelos no celular ou envia seus prompts ao seu servidor ou a um serviço na nuvem. Esta análise se baseia no README, no site, na política de privacidade e nas versões publicadas.",
    "metaDescription": "Análise do SDAI: app grátis de código aberto para Android e iPhone que cria imagens no celular ou pelo seu servidor AUTOMATIC1111 ou SwarmUI.",
    "twitterDescription": "SDAI: um app de celular para gerar imagens no aparelho ou com o seu próprio servidor.",
    "audience": "Usuários de Android e iPhone que querem gerar imagens localmente ou controlar o próprio servidor pelo celular e conhecer antes os limites.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do SDAI",
    "targetKeywords": [
      "sdai análise",
      "stable diffusion app android",
      "stable diffusion iphone",
      "gerador de imagens offline",
      "cliente móvel automatic1111",
      "sdai login chatgpt"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**Com o SDAI, um app para Android ou iPhone cria imagens no próprio celular ou no seu servidor de imagens, como AUTOMATIC1111 ou SwarmUI, segundo o projeto.** É grátis sob AGPL-3.0 e também se conecta a serviços na nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena testar o SDAI?",
        "answer": "Um app cobre as duas coisas: motores no aparelho que funcionam offline depois de baixar um modelo e o seu computador como servidor. Os motores diferem entre Android e iPhone e alguns aparecem como Alpha ou experimentais.",
        "bullets": [
          "Os mecanismos no aparelho diferem entre Android e iPhone.",
          "Provedores remotos recebem seus prompts, imagens de entrada e ajustes."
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
        "label": "Antes de instalar o SDAI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o SDAI?",
        "anchor": "what-is-sdai"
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
        "label": "Como configurar o SDAI",
        "anchor": "setup"
      },
      {
        "label": "O que o projeto descreve",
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
        "label": "Imagens de pessoas, filtros de segurança e dados",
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
            "text": "O SDAI é um app móvel para gerar imagens com modelos no aparelho, o seu servidor de imagens ou serviços hospedados."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app, escolhe onde as imagens serão criadas, baixa um modelo ou informa o endereço do servidor ou uma chave de API e escreve um prompt."
          }
        ],
        "items": [
          "Manutenção: a versão 1.4.1 no GitHub é de 31 de dezembro de 2026; a App Store mostrava a 1.4.0.",
          "Licença: AGPL-3.0-only; modelos e serviços têm seus próprios termos.",
          "Mecanismos locais: MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML e Bonsai, conforme a plataforma.",
          "Custo: segundo o projeto, o app é gratuito e sem anúncios; provedores na nuvem podem cobrar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o SDAI na prática. Esta análise se baseia na documentação, no repositório e nas versões publicadas pelo projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o SDAI",
        "content": "**Primeiro decida onde as imagens serão criadas: celular, computador ou nuvem.**",
        "items": [
          "O projeto classifica a geração no aparelho como beta no iOS e experimental e dependente do dispositivo no Android.",
          "O provedor ChatGPT OAuth está em beta, só cria imagens a partir de texto e depende de uma via não oficial.",
          "Se o seu servidor usa AUTOMATIC1111: a versão mais recente, 1.10.1, é de fevereiro de 2025 e o projeto pode estar sem manutenção.",
          "A versão [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) no GitHub corrige um problema de conexão com o SwarmUI no Android; atualize se a geração falhar em versões antigas.",
          "A App Store classifica o app para maiores de 17 anos."
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "O que é o SDAI?",
        "content": [
          "**O SDAI é um cliente que reúne várias formas de gerar imagens em um app móvel.** Ele se conecta aos seus servidores AUTOMATIC1111, SwarmUI, Easy Diffusion ou compatíveis com OpenAI, a serviços hospedados, ou roda modelos no celular.",
          "As imagens ficam em uma galeria local. Controles como prompt negativo, seed, passos ou LoRA só aparecem quando o mecanismo oferece; o inpainting é listado apenas para AUTOMATIC1111."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O SDAI está na App Store, no Google Play, no F-Droid e no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "iPhone",
            "Detalhes": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "Opção": "Android",
            "Detalhes": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "Opção": "APK",
            "Detalhes": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "Opção": "Site",
            "Detalhes": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "O GitHub oferece a 1.4.1; a App Store mostrava a 1.4.0 em 1º de janeiro de 2027. O F-Droid listava a 1.2.0 nesse dia. As builds Android diferem: a do F-Droid não inclui o Google MediaPipe."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**As versões mínimas são conhecidas; a memória necessária depende do modelo.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "iPhone",
            "O que dizem as fontes": "iOS 17.0 ou mais recente, segundo a App Store"
          },
          {
            "Item": "Android",
            "O que dizem as fontes": "Android 7.0 ou mais recente, segundo a configuração de compilação; o MNN exige aparelho ARM de 64 bits"
          },
          {
            "Item": "Armazenamento",
            "O que dizem as fontes": "Modelos baixados à parte; o projeto recomenda vários GB livres para o modelo MNN"
          },
          {
            "Item": "Memória",
            "O que dizem as fontes": "Modelos e resoluções maiores exigem mais; nenhum mínimo único encontrado"
          }
        ],
        "note": "O app inclui um teste de desempenho que o projeto sugere antes de gerações longas."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o SDAI",
        "content": [
          "**A ordem segue a descrição do projeto; as telas podem variar entre Android e iPhone.**"
        ],
        "numberedItems": [
          "Instale o SDAI pela App Store, Google Play, F-Droid ou GitHub.",
          "Escolha um provedor: seu servidor, um serviço hospedado ou um motor no aparelho.",
          "Para o seu servidor, informe o endereço; para um serviço, a chave de API ou faça login.",
          "Para uso no aparelho, baixe antes um modelo.",
          "Digite um prompt e gere; o projeto sugere rodar o benchmark antes de tarefas longas."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que o projeto descreve",
        "content": [],
        "items": [
          "**Seu servidor.** AUTOMATIC1111, SwarmUI, Easy Diffusion e servidores compatíveis com OpenAI.",
          "**No celular.** MNN e Bonsai nos dois sistemas, Core ML no iPhone, ONNX, MediaPipe e SDXL no Android.",
          "**Serviços na nuvem.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai e ArliAI.",
          "**Galeria.** Histórico local com detalhes, compartilhamento e exportação em zip; publicação opcional no Civitai.",
          "**Ampliação.** A versão 1.4.0 acrescenta ampliação 2x ou 4x no aparelho."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Offline no celular.** Escolha um motor local e gere sem rede depois de baixar o modelo.",
          "**Celular como controle.** Comande AUTOMATIC1111, SwarmUI ou Easy Diffusion no computador.",
          "**Acabamento.** Amplie 2x ou 4x no aparelho (desde a 1.4.0) e exporte a galeria em zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Pouco espaço livre.** Os modelos são baixados à parte; para o modelo MNN o projeto sugere vários GB livres.",
          "**Chip sem suporte ao MNN.** Exige Android com ARM de 64 bits.",
          "**Esperar os mesmos controles.** Opções como inpainting dependem do backend.",
          "**Versão antiga com SwarmUI no Android.** Atualize para a 1.4.1 se falhar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Imagens de pessoas, filtros de segurança e dados",
        "content": [
          "**Edite fotos de pessoas somente com a permissão delas e não crie imagens sexuais ou enganosas de pessoas reais.** O SDAI aceita uma imagem de entrada para gerar imagem a partir de imagem. Há um ajuste de NSFW ou verificador de segurança para AI Horde, Fal.ai e o mecanismo Core ML; o que é permitido depende também do modelo e do serviço.",
          "Segundo a política de privacidade (vigente desde 14 de novembro de 2026), o app não tem anúncios nem telemetria e mantém ajustes e imagens no aparelho. Provedores remotos recebem, conforme necessário, prompts, imagens, ajustes e chaves. Publicar no Civitai é opcional e público, e o envio automático vem desativado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. Esta página não é aconselhamento jurídico."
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
            "App": "[Draw Things](/pt/power-local-llm/draw-things-review)",
            "Plataformas": "Mac, iPhone, iPad",
            "Preço / licença": "Grátis; opção de nuvem paga",
            "Principal diferença": "Para aparelhos Apple, incluindo Mac, com mecanismo local próprio"
          },
          {
            "App": "[Easy Diffusion](/pt/power-local-llm/easy-diffusion-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / licença própria",
            "Principal diferença": "Instalação de desktop que o SDAI pode usar como servidor"
          }
        ],
        "note": "Escolha o Draw Things para gerar localmente em aparelhos Apple; rode o Easy Diffusion no computador se quiser controlá-lo pelo celular com o SDAI."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SDAI é gratuito?",
            "a": "Segundo o projeto, o app é gratuito, de código aberto e sem anúncios; doações são opcionais. Provedores hospedados podem cobrar pelo serviço."
          },
          {
            "q": "O SDAI é da Stability AI?",
            "a": "Não. O projeto declara não ser afiliado à Stability AI nem ao projeto Stable Diffusion, nem endossado ou patrocinado por eles."
          },
          {
            "q": "Posso usar minha conta do ChatGPT?",
            "a": "Há um login beta por código de dispositivo que o projeto chama de não oficial. Valem os limites da conta e ele pode parar de funcionar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O SDAI é um front end flexível e de código aberto para quem quer um único app no celular para o próprio servidor de imagens e testes no aparelho. Serve a usuários à vontade com configuração e mecanismos locais ainda novos. Para um gerador local mais consolidado no iPhone, compare antes o Draw Things, e não baseie um fluxo de trabalho na opção não oficial do ChatGPT."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — provedores e downloads, lidos em 25 de dezembro de 2026",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, tabela de plataformas e issues",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — versão e arquivos APK, 31 de dezembro de 2026.",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — fluxos de dados, vigente desde 14 de novembro de 2026",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — notas sobre o login não oficial"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Draw Things Review](/pt/power-local-llm/draw-things-review) — geração local de imagens em aparelhos Apple.",
          "[Easy Diffusion Review](/pt/power-local-llm/easy-diffusion-review) — uma instalação local simples do Stable Diffusion no computador.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "SDAI 评测：在手机或自己的服务器上生成 AI 图片",
    "seoTitle": "SDAI 评测：在手机或自己的服务器上生成 AI 图片",
    "intro": "SDAI 是面向 Android 和 iOS 的开源图片生成应用，可在手机上运行模型，也可把提示词发给自己的服务器或云服务。本文依据 README、官网、隐私政策和版本发布信息。",
    "metaDescription": "SDAI 评测：免费开源的 Android 与 iPhone 应用，可在手机本地或通过自己的 AUTOMATIC1111、SwarmUI 服务器生成图片。",
    "twitterDescription": "SDAI：一个手机应用，既可本机生成图片，也可连接自己的图像服务器。",
    "audience": "想在手机上本地生成图像，或用手机控制自己图像服务器，并希望先了解限制的 Android 和 iPhone 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SDAI 评测",
    "targetKeywords": [
      "sdai 评测",
      "stable diffusion 安卓应用",
      "stable diffusion iphone",
      "手机离线画图",
      "automatic1111 手机客户端",
      "sdai chatgpt 登录"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**据项目方介绍，SDAI 让同一款 Android 或 iPhone 应用既能在手机本机生成图片，也能使用你自己的图像服务器，如 AUTOMATIC1111 或 SwarmUI。** 应用按 AGPL-3.0 免费提供，也可连接云服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "SDAI 为什么值得一试？",
        "answer": "一个应用兼顾两种用法：下载模型后可离线运行的本机引擎，以及把自己的电脑当作图像服务器。引擎在 Android 和 iPhone 上不同，部分标为 Alpha 或实验性。",
        "bullets": [
          "Android 和 iPhone 的设备端引擎不同。",
          "远程服务会收到您的提示词、输入图片和设置。"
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
        "label": "安装 SDAI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "SDAI 是什么？",
        "anchor": "what-is-sdai"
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
        "label": "SDAI 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "项目描述的功能",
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
        "label": "人物图像、安全设置与数据",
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
            "text": "SDAI 是一款手机图像生成应用，可用设备端模型、您自己的图像服务器或托管服务。"
          },
          {
            "type": "plain-terms",
            "text": "安装应用，选择在哪里生成图像，下载模型或填写服务器地址或 API 密钥，然后输入提示词。"
          }
        ],
        "items": [
          "维护情况：GitHub 版本 1.4.1 日期为2026年12月31日；App Store 显示 1.4.0。",
          "许可：AGPL-3.0-only；模型和服务另有条款。",
          "本地引擎：按平台提供 MNN、ONNX、MediaPipe、stable-diffusion.cpp、Core ML 和 Bonsai。",
          "费用：项目称应用免费且无广告；云服务商可能收费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 SDAI 进行实机测试。本文依据该项目的官方文档、代码仓库和版本发布信息。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 SDAI 之前",
        "content": "**先决定图像在哪里生成：手机、电脑还是云端。**",
        "items": [
          "项目称设备端生成在 iOS 上为测试版，在 Android 上为实验性且取决于机型。",
          "ChatGPT OAuth 为测试版，仅支持文生图，依赖非官方接口。",
          "如果您的服务器运行 AUTOMATIC1111：最新版本 1.10.1 发布于 2025 年 2 月，可能已无人维护。",
          "GitHub 版本 [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) 修复了 Android 上连接 SwarmUI 的问题；旧版生成失败时请更新。",
          "App Store 将该应用定为 17+。"
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "SDAI 是什么？",
        "content": [
          "**SDAI 是把多种图像生成后端集中到一个手机应用的客户端。** 它可连接您自己的 AUTOMATIC1111、SwarmUI、Easy Diffusion 或兼容 OpenAI 的服务器和托管服务，也可在手机上运行模型。",
          "生成的图像保存在本地图库。反向提示词、种子、步数或 LoRA 等选项仅在后端支持时出现；局部重绘只列在 AUTOMATIC1111 下。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**SDAI 可从 App Store、Google Play、F-Droid 和 GitHub 获取。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "iPhone",
            "说明": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "项目": "Android",
            "说明": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app)、[F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "项目": "APK",
            "说明": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "项目": "官网",
            "说明": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "项目": "源代码",
            "说明": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "GitHub 提供 1.4.1；App Store 在2027年1月1日显示 1.4.0。当天 F-Droid 显示 1.2.0。Android 各版本构建不同：F-Droid 版不含 Google MediaPipe。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**最低系统版本已知；所需内存取决于模型。**"
        ],
        "columns": [
          "项目",
          "来源说法"
        ],
        "rows": [
          {
            "项目": "iPhone",
            "来源说法": "据 App Store 需 iOS 17.0 或更高"
          },
          {
            "项目": "Android",
            "来源说法": "据构建配置需 Android 7.0 或更高；MNN 需要 64 位 ARM 设备"
          },
          {
            "项目": "存储空间",
            "来源说法": "模型另行下载；项目建议为其 MNN 模型留出数 GB 空间"
          },
          {
            "项目": "内存",
            "来源说法": "模型和分辨率越大需求越高；未见统一下限"
          }
        ],
        "note": "应用内置设备性能测试，项目建议在长时间生成前先运行。"
      },
      "setup": {
        "id": "setup",
        "title": "SDAI 设置步骤",
        "content": [
          "**步骤依据项目说明；Android 与 iPhone 界面可能不同。**"
        ],
        "numberedItems": [
          "从 App Store、Google Play、F-Droid 或 GitHub 安装 SDAI。",
          "选择提供方：自己的服务器、托管服务或本机引擎。",
          "自有服务器填写地址；托管服务填写 API 密钥或登录。",
          "本机生成需先下载模型。",
          "输入提示词并生成；项目建议长任务前先运行本机性能测试。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "项目描述的功能",
        "content": [],
        "items": [
          "**自建服务器。** AUTOMATIC1111、SwarmUI、Easy Diffusion 和兼容 OpenAI 的图像服务器。",
          "**手机本地。** MNN 和 Bonsai 支持两个系统，Core ML 用于 iPhone，ONNX、MediaPipe 和 SDXL 用于 Android。",
          "**云服务。** AI Horde、Hugging Face、OpenAI、ChatGPT OAuth、Stability AI、Fal.ai 和 ArliAI。",
          "**图库。** 本地历史记录、图片详情、分享和 zip 导出；可选发布到 Civitai。",
          "**放大。** 1.4.0 版新增设备端 2 倍或 4 倍放大。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**手机离线生成。**选择本机引擎，下载模型后无需联网。",
          "**手机当遥控器。**控制电脑上的 AUTOMATIC1111、SwarmUI 或 Easy Diffusion。",
          "**后期处理。**本机 2 倍或 4 倍放大（1.4.0 新增），图库可导出为 zip。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**存储空间不足。**模型需单独下载；项目建议为 MNN 模型预留数 GB。",
          "**芯片不支持 MNN。**需要 64 位 ARM 的 Android 设备。",
          "**以为各处选项相同。**局部重绘等功能取决于后端。",
          "**Android 上旧版连接 SwarmUI。**失败时升级到 1.4.1。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "人物图像、安全设置与数据",
        "content": [
          "**编辑他人照片须经本人同意，请勿制作真实人物的色情或欺骗性图像。** SDAI 支持以输入图片进行图生图。AI Horde、Fal.ai 和 Core ML 引擎提供 NSFW 或安全检查设置；允许什么还取决于所用模型和服务。",
          "隐私政策（2026 年 11 月 14 日生效）称应用无广告、无遥测，设置和图像保存在设备上。远程服务按需接收提示词、输入图片、设置和密钥。发布到 Civitai 是可选且公开的，自动上传默认关闭。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说明。本页不构成法律建议。"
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
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Draw Things](/zh/power-local-llm/draw-things-review)",
            "平台": "Mac, iPhone, iPad",
            "价格/许可证": "免费，另有付费云服务",
            "主要区别": "面向苹果设备（含 Mac），自带本地引擎"
          },
          {
            "应用": "[Easy Diffusion](/zh/power-local-llm/easy-diffusion-review)",
            "平台": "Windows, Mac, Linux",
            "价格/许可证": "免费 / 自定义许可",
            "主要区别": "可供 SDAI 作为服务器使用的电脑端安装"
          }
        ],
        "note": "在苹果设备上本地生成可选 Draw Things；也可在电脑上运行 Easy Diffusion，用手机上的 SDAI 控制。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SDAI 免费吗？",
            "a": "项目称应用免费、开源、无广告，捐赠自愿。托管服务商可能对其服务收费。"
          },
          {
            "q": "SDAI 是 Stability AI 出品吗？",
            "a": "不是。项目声明与 Stability AI 和 Stable Diffusion 项目无关联，也未获其认可或赞助。"
          },
          {
            "q": "可以用我的 ChatGPT 账号吗？",
            "a": "有一个设备代码登录的测试功能，项目称其为非官方。受账号限制，也可能随时失效。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "SDAI 是灵活的开源手机前端，适合想用一个应用管理自建图像服务器并尝试设备端生成的人。它适合不怕配置、能接受早期本地引擎的用户。想在 iPhone 上要更成熟的本地生成器，请先比较 Draw Things，也不要把工作流建立在非官方的 ChatGPT 功能上。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — 服务商与下载，读取于 2026 年 12 月 25 日",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README、平台表与问题列表",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — 版本与 APK 文件，2026年12月31日。",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — 数据流向，2026 年 11 月 14 日生效",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — 非官方登录说明"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Draw Things Review](/zh/power-local-llm/draw-things-review) — 在苹果设备上本地生成图像。",
          "[Easy Diffusion Review](/zh/power-local-llm/easy-diffusion-review) — 在电脑上简单安装本地 Stable Diffusion。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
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
    "title": "مراجعة SDAI: صور بالذكاء الاصطناعي على هاتفك أو خادمك",
    "seoTitle": "مراجعة SDAI: صور بالذكاء الاصطناعي على هاتفك أو خادمك",
    "intro": "SDAI تطبيق مفتوح المصدر لتوليد الصور على Android وiOS، يشغّل النماذج على الهاتف أو يرسل موجّهاتك إلى خادمك أو إلى خدمة سحابية. تستند هذه المراجعة إلى ملف README والموقع وسياسة الخصوصية والإصدارات.",
    "metaDescription": "مراجعة SDAI: تطبيق مجاني مفتوح المصدر لأندرويد وiPhone ينشئ الصور على الهاتف أو عبر خادم AUTOMATIC1111 أو SwarmUI الخاص بك.",
    "twitterDescription": "SDAI: تطبيق هاتف واحد لتوليد الصور على الجهاز أو عبر خادمك.",
    "audience": "مستخدمو Android وiPhone الذين يريدون توليد الصور على الجهاز أو التحكم بخادم صورهم من الهاتف ومعرفة القيود أولًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة SDAI",
    "targetKeywords": [
      "مراجعة sdai",
      "تطبيق stable diffusion لأندرويد",
      "stable diffusion على iphone",
      "توليد صور دون إنترنت",
      "عميل automatic1111 للهاتف",
      "sdai تسجيل الدخول chatgpt"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**يتيح SDAI لتطبيق واحد على Android أو iPhone إنشاء الصور على الهاتف نفسه أو على خادم الصور الخاص بك مثل AUTOMATIC1111 أو SwarmUI، وفق المشروع.** وهو مجاني برخصة AGPL-3.0 ويتصل أيضاً بخدمات سحابية.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا يستحق SDAI التجربة؟",
        "answer": "تطبيق واحد يجمع الأمرين: محركات على الجهاز تعمل دون اتصال بعد تنزيل النموذج، وحاسوبك خادماً للصور. تختلف المحركات بين Android وiPhone وبعضها موسوم بـ Alpha أو تجريبي.",
        "bullets": [
          "تختلف محركات الجهاز بين Android وiPhone.",
          "تتلقى الخدمات البعيدة أوامرك وصور الإدخال والإعدادات."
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
        "label": "قبل تثبيت SDAI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو SDAI؟",
        "anchor": "what-is-sdai"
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
        "label": "خطوات إعداد SDAI",
        "anchor": "setup"
      },
      {
        "label": "ما يصفه المشروع",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "صور الأشخاص وإعدادات الأمان والبيانات",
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
            "text": "SDAI تطبيق للهاتف لتوليد الصور بنماذج على الجهاز أو بخادم صورك أو بخدمات مستضافة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتختار مكان توليد الصور وتنزّل نموذجًا أو تدخل عنوان الخادم أو مفتاح API ثم تكتب الأمر."
          }
        ],
        "items": [
          "الصيانة: إصدار GitHub 1.4.1 بتاريخ 31 ديسمبر 2026؛ وكان App Store يعرض 1.4.0.",
          "الرخصة: AGPL-3.0-only، وللنماذج والخدمات شروطها.",
          "المحركات المحلية: MNN وONNX وMediaPipe وstable-diffusion.cpp وCore ML وBonsai بحسب النظام.",
          "التكلفة: يقول المشروع إن التطبيق مجاني وبلا إعلانات، وقد تتقاضى الخدمات السحابية رسومًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum SDAI عملياً. تستند هذه المراجعة إلى وثائق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت SDAI",
        "content": "**قرر أولًا أين تُولَّد الصور: على الهاتف أم الحاسوب أم السحابة.**",
        "items": [
          "يصف المشروع التوليد على الجهاز بأنه تجريبي أولي على iOS وتجريبي ويعتمد على الجهاز على Android.",
          "مزود ChatGPT OAuth في المرحلة التجريبية، ويقتصر على النص إلى صورة، ويعتمد على واجهة غير رسمية.",
          "إن كان خادمك يشغّل AUTOMATIC1111 فإن أحدث إصداراته 1.10.1 يعود إلى فبراير 2025 وقد يكون دون صيانة.",
          "يصلح إصدار GitHub [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) مشكلة الاتصال بـ SwarmUI على Android؛ حدّث التطبيق إذا فشل التوليد في إصدار أقدم.",
          "يصنف App Store التطبيق لعمر 17 عامًا فأكثر."
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "ما هو SDAI؟",
        "content": [
          "**SDAI عميل يجمع عدة طرق لتوليد الصور في تطبيق واحد للهاتف.** يتصل بخوادمك AUTOMATIC1111 وSwarmUI وEasy Diffusion والمتوافقة مع OpenAI وبخدمات مستضافة، أو يشغّل النماذج على الهاتف.",
          "تُحفظ الصور في معرض محلي. لا تظهر خيارات مثل الأمر السلبي والبذرة والخطوات وLoRA إلا حين يدعمها المحرك، ويَرِد الرسم الداخلي لخادم AUTOMATIC1111 فقط."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يتوفر SDAI على App Store وGoogle Play وF-Droid وGitHub.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "iPhone",
            "التفاصيل": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "الخيار": "Android",
            "التفاصيل": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app)، [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "الخيار": "APK",
            "التفاصيل": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "يوفّر GitHub الإصدار 1.4.1، وكان App Store يعرض 1.4.0 في 1 يناير 2027. وكان F-Droid يعرض 1.2.0 في اليوم نفسه. وتختلف نسخ Android: نسخة F-Droid لا تتضمن Google MediaPipe."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**أدنى إصدارات النظام معروفة، أما الذاكرة اللازمة فتتوقف على النموذج.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "iPhone",
            "ما تقوله المصادر": "iOS 17.0 أو أحدث بحسب App Store"
          },
          {
            "البند": "Android",
            "ما تقوله المصادر": "Android 7.0 أو أحدث بحسب إعدادات البناء، ويحتاج MNN إلى جهاز ARM بمعمارية 64 بت"
          },
          {
            "البند": "التخزين",
            "ما تقوله المصادر": "تُنزَّل النماذج منفصلة، وينصح المشروع بعدة غيغابايتات فارغة لنموذج MNN"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "تزداد الحاجة مع النماذج والدقة الأكبر، ولم نجد حدًا أدنى موحدًا"
          }
        ],
        "note": "يتضمن التطبيق اختبار أداء للجهاز ينصح المشروع بتشغيله قبل عمليات التوليد الطويلة."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد SDAI",
        "content": [
          "**يتبع الترتيب وصف المشروع؛ وقد تختلف الشاشات بين Android وiPhone.**"
        ],
        "numberedItems": [
          "ثبّت SDAI من App Store أو Google Play أو F-Droid أو GitHub.",
          "اختر المزوّد: خادمك أو خدمة مستضافة أو محركاً على الجهاز.",
          "لخادمك أدخل العنوان؛ وللخدمة أدخل مفتاح API أو سجّل الدخول.",
          "للاستخدام على الجهاز نزّل نموذجاً أولاً.",
          "اكتب موجّهاً وولّد؛ ويقترح المشروع تشغيل اختبار الأداء قبل المهام الطويلة."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما يصفه المشروع",
        "content": [],
        "items": [
          "**خادمك.** AUTOMATIC1111 وSwarmUI وEasy Diffusion وخوادم الصور المتوافقة مع OpenAI.",
          "**على الهاتف.** MNN وBonsai على النظامين، وCore ML على iPhone، وONNX وMediaPipe وSDXL على Android.",
          "**خدمات سحابية.** AI Horde وHugging Face وOpenAI وChatGPT OAuth وStability AI وFal.ai وArliAI.",
          "**المعرض.** سجل محلي مع تفاصيل الصور والمشاركة والتصدير المضغوط، ونشر اختياري على Civitai.",
          "**التكبير.** يضيف الإصدار 1.4.0 تكبيرًا على الجهاز بمقدار 2x أو 4x."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**دون اتصال على الهاتف.** اختر محركاً على الجهاز وولّد دون شبكة بعد تنزيل النموذج.",
          "**الهاتف كجهاز تحكم.** شغّل AUTOMATIC1111 أو SwarmUI أو Easy Diffusion على حاسوبك من الهاتف.",
          "**اللمسات الأخيرة.** كبّر 2x أو 4x على الجهاز (منذ 1.4.0) وصدّر المعرض ملف zip."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**مساحة غير كافية.** تُنزَّل النماذج منفصلة؛ وينصح المشروع بعدة GB حرة لنموذج MNN.",
          "**معالج لا يدعم MNN.** يلزم جهاز Android بمعمارية ARM 64 بت.",
          "**توقّع الخيارات نفسها.** خيارات مثل inpainting تتوقف على الخلفية المختارة.",
          "**إصدار قديم مع SwarmUI على Android.** حدّث إلى 1.4.1 عند الفشل."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "صور الأشخاص وإعدادات الأمان والبيانات",
        "content": [
          "**لا تعدّل صور الأشخاص إلا بإذنهم، ولا تنشئ صورًا جنسية أو مضللة لأشخاص حقيقيين.** يقبل SDAI صورة إدخال للتوليد من صورة إلى صورة. ويوفر إعداد NSFW أو فاحص أمان لخدمتي AI Horde وFal.ai ومحرك Core ML، وما هو مسموح يتوقف أيضًا على النموذج والخدمة.",
          "بحسب سياسة الخصوصية (سارية من 14 نوفمبر 2026) لا إعلانات ولا قياس عن بعد، وتُحفظ الإعدادات والصور على الجهاز. تتلقى الخدمات البعيدة عند الحاجة الأوامر والصور والإعدادات والمفاتيح. النشر على Civitai اختياري وعلني، والرفع التلقائي متوقف افتراضيًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه بيانات المطوّر. وهذه الصفحة ليست استشارة قانونية."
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
            "التطبيق": "[Draw Things](/ar/power-local-llm/draw-things-review)",
            "المنصات": "Mac, iPhone, iPad",
            "السعر / الترخيص": "مجاني مع خيار سحابي مدفوع",
            "الفرق الأساسي": "لأجهزة Apple بما فيها Mac بمحرك محلي خاص"
          },
          {
            "التطبيق": "[Easy Diffusion](/ar/power-local-llm/easy-diffusion-review)",
            "المنصات": "Windows, Mac, Linux",
            "السعر / الترخيص": "مجاني / رخصة خاصة",
            "الفرق الأساسي": "تثبيت على الحاسوب يمكن أن يستخدمه SDAI خادمًا"
          }
        ],
        "note": "اختر Draw Things للتوليد المحلي على أجهزة Apple، أو شغّل Easy Diffusion على حاسوب وتحكم به من هاتفك عبر SDAI."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SDAI مجاني؟",
            "a": "يقول المشروع إن التطبيق مجاني ومفتوح المصدر وبلا إعلانات، والتبرع اختياري. وقد تتقاضى الخدمات المستضافة رسومًا."
          },
          {
            "q": "هل SDAI من إنتاج Stability AI؟",
            "a": "لا. يصرّح المشروع بأنه غير تابع لشركة Stability AI ولا لمشروع Stable Diffusion وغير معتمد أو مدعوم منهما."
          },
          {
            "q": "هل يمكنني استخدام حساب ChatGPT؟",
            "a": "هناك دخول تجريبي برمز الجهاز يصفه المشروع بأنه غير رسمي. تسري قيود الحساب وقد يتوقف عن العمل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "SDAI واجهة مرنة مفتوحة المصدر لمن يريد تطبيقًا واحدًا على الهاتف لخادم صوره ولتجارب التوليد على الجهاز. يناسب من لا يمانع الإعداد ومحركات محلية لا تزال في بدايتها. وإن أردت مولدًا محليًا أكثر رسوخًا على iPhone فقارن Draw Things أولًا، ولا تبنِ عملك على خيار ChatGPT غير الرسمي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — المزودون والتنزيلات، قُرئت في 25 ديسمبر 2026",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README وجدول الأنظمة والبلاغات",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — الإصدار وملفات APK، 31 ديسمبر 2026.",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — تدفق البيانات، سارية من 14 نوفمبر 2026",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — ملاحظات الدخول غير الرسمي"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Draw Things Review](/ar/power-local-llm/draw-things-review) — توليد الصور محليًا على أجهزة Apple.",
          "[Easy Diffusion Review](/ar/power-local-llm/easy-diffusion-review) — تثبيت محلي سهل لنموذج Stable Diffusion على الحاسوب.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "SDAI 리뷰: 휴대폰이나 내 서버에서 AI 이미지 생성",
    "seoTitle": "SDAI 리뷰: 휴대폰이나 내 서버에서 AI 이미지 생성",
    "intro": "SDAI는 Android와 iOS용 오픈소스 이미지 생성 앱으로, 휴대폰에서 모델을 실행하거나 내 서버 또는 클라우드로 프롬프트를 보냅니다. 이 리뷰는 README, 웹사이트, 개인정보 처리방침, 릴리스를 바탕으로 합니다.",
    "metaDescription": "SDAI 리뷰: 휴대폰 자체나 내 AUTOMATIC1111·SwarmUI 서버로 이미지를 만드는 Android·iPhone용 무료 오픈소스 앱.",
    "twitterDescription": "SDAI: 기기 내 이미지 생성과 내 이미지 서버를 휴대폰 앱 하나로.",
    "audience": "휴대전화에서 이미지를 만들거나 내 이미지 서버를 원격으로 다루려는 Android·iPhone 사용자 중 먼저 한계를 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SDAI 리뷰",
    "targetKeywords": [
      "sdai 리뷰",
      "stable diffusion 안드로이드 앱",
      "stable diffusion 아이폰",
      "오프라인 이미지 생성 앱",
      "automatic1111 모바일",
      "sdai chatgpt 로그인"
    ],
    "current_models_mentioned": [
      "Stable Diffusion 1.5",
      "SDXL",
      "PrismML Bonsai Image 4B"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**프로젝트에 따르면 SDAI는 Android·iPhone 앱 하나로 휴대폰 자체 또는 AUTOMATIC1111, SwarmUI 같은 내 이미지 서버에서 이미지를 만들 수 있습니다.** AGPL-3.0 무료 앱이며 클라우드 서비스에도 연결됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "SDAI를 써 볼 이유는?",
        "answer": "앱 하나로 두 가지가 됩니다. 모델을 내려받으면 오프라인으로 도는 기기 내 엔진과, 내 컴퓨터를 이미지 서버로 쓰는 방식입니다. 엔진은 Android와 iPhone이 다르고 일부는 Alpha나 실험 단계입니다.",
        "bullets": [
          "기기 내 엔진은 Android와 iPhone이 다릅니다.",
          "원격 서비스는 프롬프트, 입력 이미지, 설정을 전달받습니다."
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
        "label": "SDAI 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "SDAI란?",
        "anchor": "what-is-sdai"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사양",
        "anchor": "requirements"
      },
      {
        "label": "SDAI 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "프로젝트가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "활용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "인물 이미지, 안전 설정, 데이터",
        "anchor": "privacy"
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
        "label": "함께 읽기",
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
            "text": "SDAI는 기기 내 모델, 내 이미지 서버, 호스팅 서비스로 이미지를 만드는 모바일 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 이미지를 만들 곳을 고른 뒤 모델을 내려받거나 서버 주소나 API 키를 입력하고 프롬프트를 씁니다."
          }
        ],
        "items": [
          "유지 보수: GitHub 1.4.1은 2026년 12월 31일자이며 App Store에는 1.4.0이 올라 있었습니다.",
          "라이선스: AGPL-3.0-only. 모델과 서비스는 별도 약관이 있습니다.",
          "로컬 엔진: 플랫폼에 따라 MNN, ONNX, MediaPipe, stable-diffusion.cpp, Core ML, Bonsai.",
          "비용: 프로젝트에 따르면 앱은 무료이고 광고가 없으며, 클라우드 업체는 요금을 받을 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 SDAI를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트의 공식 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SDAI 설치 전 확인 사항",
        "content": "**먼저 이미지를 휴대전화, 컴퓨터, 클라우드 중 어디서 만들지 정하세요.**",
        "items": [
          "프로젝트는 기기 내 생성이 iOS에서는 베타, Android에서는 실험적이며 기기에 따라 다르다고 밝힙니다.",
          "ChatGPT OAuth는 베타이며 텍스트로 이미지를 만드는 기능만 있고 비공식 백엔드에 의존합니다.",
          "서버가 AUTOMATIC1111이라면 최신 릴리스 1.10.1이 2025년 2월 것이어서 방치되었을 수 있습니다.",
          "GitHub [1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)은 Android의 SwarmUI 연결 문제를 고쳤습니다. 이전 빌드에서 생성이 실패하면 업데이트하세요.",
          "App Store 등급은 17세 이상입니다."
        ]
      },
      "overview": {
        "id": "what-is-sdai",
        "title": "SDAI란?",
        "content": [
          "**SDAI는 여러 이미지 생성 방식을 한 앱에 모은 클라이언트입니다.** 내 AUTOMATIC1111, SwarmUI, Easy Diffusion, OpenAI 호환 서버나 호스팅 서비스에 연결하거나 휴대전화에서 모델을 실행합니다.",
          "생성한 이미지는 로컬 갤러리에 저장됩니다. 네거티브 프롬프트, 시드, 스텝, LoRA 같은 조절은 백엔드가 지원할 때만 나오며, 인페인팅은 AUTOMATIC1111에만 표시됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**SDAI는 App Store, Google Play, F-Droid, GitHub에서 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "iPhone",
            "내용": "[App Store](https://apps.apple.com/us/app/sdai-ai-image-generator/id6778314183)"
          },
          {
            "항목": "Android",
            "내용": "[Google Play](https://play.google.com/store/apps/details?id=com.shifthackz.aisdv1.app), [F-Droid](https://f-droid.org/packages/com.shifthackz.aisdv1.app.foss)"
          },
          {
            "항목": "APK",
            "내용": "[GitHub Releases 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1)"
          },
          {
            "항목": "웹사이트",
            "내용": "[sdai.moroz.cc](https://sdai.moroz.cc/)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[sdai.moroz.cc/privacy.html](https://sdai.moroz.cc/privacy.html)"
          },
          {
            "항목": "소스 코드",
            "내용": "[github.com/ShiftHackZ/SDAI-KMP](https://github.com/ShiftHackZ/SDAI-KMP)"
          }
        ],
        "note": "GitHub는 1.4.1을 제공하고, App Store에는 2027년 1월 1일 기준 1.4.0이 있었습니다. 같은 날 F-Droid에는 1.2.0이 있었습니다. Android 빌드는 서로 달라 F-Droid 빌드에는 Google MediaPipe가 없습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사양",
        "content": [
          "**최소 시스템 버전은 확인되지만 필요한 메모리는 모델에 따라 다릅니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "iPhone",
            "출처의 설명": "App Store 기준 iOS 17.0 이상"
          },
          {
            "항목": "Android",
            "출처의 설명": "빌드 설정 기준 Android 7.0 이상. MNN은 64비트 ARM 기기 필요"
          },
          {
            "항목": "저장 공간",
            "출처의 설명": "모델은 따로 내려받음. MNN 모델에는 여유 공간 수 GB를 권장"
          },
          {
            "항목": "메모리",
            "출처의 설명": "큰 모델과 해상도일수록 더 필요. 공통 최소치는 찾지 못함"
          }
        ],
        "note": "앱에는 기기 벤치마크가 있으며 프로젝트는 긴 생성 전에 실행을 권합니다."
      },
      "setup": {
        "id": "setup",
        "title": "SDAI 설정 방법",
        "content": [
          "**순서는 프로젝트 설명을 따릅니다. Android와 iPhone의 화면은 다를 수 있습니다.**"
        ],
        "numberedItems": [
          "App Store, Google Play, F-Droid, GitHub 중 한 곳에서 SDAI를 설치합니다.",
          "제공처를 고릅니다: 내 서버, 호스팅 서비스, 기기 내 엔진.",
          "내 서버는 주소를 입력하고, 서비스는 API 키를 넣거나 로그인합니다.",
          "기기에서 쓰려면 먼저 모델을 내려받습니다.",
          "프롬프트를 입력해 생성합니다. 긴 작업 전에는 기기 벤치마크 실행이 권장됩니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 설명하는 기능",
        "content": [],
        "items": [
          "**내 서버.** AUTOMATIC1111, SwarmUI, Easy Diffusion, OpenAI 호환 이미지 서버.",
          "**휴대전화 내.** MNN과 Bonsai는 두 시스템, Core ML은 iPhone, ONNX·MediaPipe·SDXL은 Android.",
          "**클라우드 서비스.** AI Horde, Hugging Face, OpenAI, ChatGPT OAuth, Stability AI, Fal.ai, ArliAI.",
          "**갤러리.** 상세 정보가 있는 로컬 기록, 공유, zip 내보내기. Civitai 게시는 선택.",
          "**확대.** 1.4.0에서 기기 내 2배·4배 업스케일이 추가되었습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**휴대폰에서 오프라인.** 기기 내 엔진을 고르면 모델을 받은 뒤 연결 없이 생성합니다.",
          "**휴대폰을 리모컨으로.** 컴퓨터의 AUTOMATIC1111, SwarmUI, Easy Diffusion을 조작합니다.",
          "**마무리.** 기기에서 2배·4배 업스케일(1.4.0 추가)하고 갤러리를 zip으로 내보냅니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**저장 공간 부족.** 모델은 따로 내려받습니다. MNN 모델에는 몇 GB의 여유 공간이 권장됩니다.",
          "**MNN을 지원하지 않는 칩.** 64비트 ARM Android 기기가 필요합니다.",
          "**어디서나 같은 옵션 기대.** 인페인팅 등은 백엔드에 따라 다릅니다.",
          "**Android 구버전의 SwarmUI.** 실패하면 1.4.1로 업데이트하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "인물 이미지, 안전 설정, 데이터",
        "content": [
          "**사람 사진은 본인의 허락을 받고 편집하고, 실존 인물의 성적이거나 속이는 이미지는 만들지 마세요.** SDAI는 입력 이미지로 이미지 간 생성을 할 수 있습니다. AI Horde, Fal.ai, Core ML 엔진에는 NSFW 또는 안전 검사 설정이 있으며, 허용 범위는 모델과 서비스에도 달려 있습니다.",
          "개인정보 처리방침(2026년 11월 14일 시행)에 따르면 앱에는 광고나 원격 측정이 없고 설정과 이미지는 기기에 저장됩니다. 원격 서비스는 필요에 따라 프롬프트, 입력 이미지, 설정, 키를 전달받습니다. Civitai 게시는 선택이며 공개되고, 자동 업로드는 기본적으로 꺼져 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. 이 페이지는 법률 자문이 아닙니다."
          }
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
            "앱": "[Draw Things](/ko/power-local-llm/draw-things-review)",
            "플랫폼": "Mac, iPhone, iPad",
            "가격 / 라이선스": "무료, 유료 클라우드 있음",
            "주요 차이": "Mac을 포함한 Apple 기기용, 자체 로컬 엔진"
          },
          {
            "앱": "[Easy Diffusion](/ko/power-local-llm/easy-diffusion-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / 자체 라이선스",
            "주요 차이": "SDAI의 서버로 쓸 수 있는 데스크톱 설치판"
          }
        ],
        "note": "Apple 기기에서 로컬 생성을 원하면 Draw Things를, 휴대폰으로 조작하려면 컴퓨터에서 Easy Diffusion을 돌리고 SDAI로 연결하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SDAI는 무료입니까?",
            "a": "프로젝트에 따르면 무료 오픈 소스이고 광고가 없으며 후원은 선택입니다. 호스팅 업체는 자체 서비스에 요금을 받을 수 있습니다."
          },
          {
            "q": "SDAI는 Stability AI의 제품입니까?",
            "a": "아닙니다. 프로젝트는 Stability AI나 Stable Diffusion 프로젝트와 제휴, 승인, 후원 관계가 없다고 밝힙니다."
          },
          {
            "q": "ChatGPT 계정을 쓸 수 있습니까?",
            "a": "기기 코드 방식의 베타 로그인이 있으며 프로젝트는 비공식이라고 부릅니다. 계정 제한이 적용되고 중단될 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "SDAI는 내 이미지 서버와 기기 내 실험을 앱 하나로 다루려는 사람에게 맞는 유연한 오픈 소스 프런트엔드입니다. 설정과 초기 단계의 로컬 엔진에 익숙한 사용자에게 적합합니다. iPhone에서 더 자리 잡은 로컬 생성기를 원하면 Draw Things를 먼저 비교하고, 비공식 ChatGPT 기능에 작업 흐름을 맡기지 마세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[SDAI website](https://sdai.moroz.cc/) — 제공업체와 다운로드, 2026년 12월 25일 확인",
          "[SDAI on GitHub](https://github.com/ShiftHackZ/SDAI-KMP) — README, 플랫폼 표, 이슈",
          "[Release 1.4.1](https://github.com/ShiftHackZ/SDAI-KMP/releases/tag/1.4.1) — 버전과 APK 파일, 2026년 12월 31일.",
          "[Privacy policy](https://sdai.moroz.cc/privacy.html) — 데이터 흐름, 2026년 11월 14일 시행",
          "[ChatGPT OAuth provider page](https://sdai.moroz.cc/providers/chatgpt-oauth.html) — 비공식 로그인 안내"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Draw Things Review](/ko/power-local-llm/draw-things-review) — Apple 기기의 로컬 이미지 생성.",
          "[Easy Diffusion Review](/ko/power-local-llm/easy-diffusion-review) — 컴퓨터에 간단히 설치하는 로컬 Stable Diffusion.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
