// LichtFeld Studio Review — 3D Gaussian Splatting workstation (train, edit, export on an NVIDIA GPU)
// Slug: lichtfeld-studio-review. Companion to: modly-review, cozyclay-review, comfyui-review.
// Sources (all read 2026-12-25, no hands-on testing): lichtfeld.io (home, v0.5.5 post, editor guide), portal.lichtfeld.io (home, terms, privacy),
// github.com/MrNeRF/LichtFeld-Studio (README, release v0.5.5, model releases, wiki FAQ, build docs).
// Only price: USD from $30, billed by the vendor through its portal. No founder badge. No hero image (owner rule).

import { authorPerson } from '@/lib/author'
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
    "originalSource": "https://lichtfeld.io",
    "nugget": {
      "angle": "video to editable 3D Gaussian splat scene on your own NVIDIA GPU",
      "fact": "According to the project, you can drop a video into LichtFeld Studio; it tracks the camera and builds an editable Gaussian splat scene on your NVIDIA GPU.",
      "sourceUrl": "https://lichtfeld.io",
      "readDate": "2027-01-01"
    },
    "title": "LichtFeld Studio Review: Video to 3D Gaussian Splats",
    "seoTitle": "LichtFeld Studio Review: Video to 3D Gaussian Splats",
    "intro": "[LichtFeld Studio](https://lichtfeld.io) is an open-source desktop application for 3D Gaussian Splatting: it turns photos or video into 3D scenes and lets you edit them on your own NVIDIA GPU. This review draws on the official website, the download portal and the GitHub repository.",
    "metaDescription": "Drop a video into LichtFeld Studio: it tracks the camera and trains an editable 3D splat scene on your NVIDIA GPU. The source code is free.",
    "twitterDescription": "Drop a video into LichtFeld Studio: it tracks the camera and trains an editable 3D splat scene on your NVIDIA GPU. The source code is free.",
    "audience": "Photographers, researchers and 3D artists who want to know what hardware LichtFeld Studio needs, what is free and what is paid, and which AI models it runs locally.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LichtFeld Studio review",
    "targetKeywords": [
      "lichtfeld studio review",
      "lichtfeld studio download",
      "gaussian splatting software local",
      "lichtfeld studio requirements"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**With LichtFeld Studio you can drop in a video and get an editable 3D Gaussian splat scene, built on your own NVIDIA GPU; the project says camera tracking is built in since version 0.5.5.** **The source code is free, the ready-made Windows build is a paid download, and an NVIDIA graphics card is required.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is LichtFeld Studio free?",
        "answer": "According to the project, you can drop a video of a still subject into LichtFeld Studio and it tracks the camera and builds the scene. The source code is free under GPLv3 for Windows and Linux; the ready-made Windows build is a paid, one-time purchase from $30.",
        "bullets": [
          "A one-time purchase includes every v0.5.x update, according to the portal.",
          "AMD, Intel and GTX 10-series graphics cards are not supported.",
          "Training and editing happen on your GPU, according to the project."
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
        "label": "What Is LichtFeld Studio?",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up LichtFeld Studio",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Models",
        "anchor": "local-models"
      },
      {
        "label": "Features the Project Describes",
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
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "LichtFeld Studio is a GPL-licensed C++ and CUDA application that reconstructs 3D scenes from photos or video as Gaussian splats and edits splat files."
          },
          {
            "type": "plain-terms",
            "text": "You film or photograph a place or object, the program works out where the camera was and builds a 3D scene you can clean up, view and export."
          }
        ],
        "items": [
          "Version: 0.5.5, released on 23 December 2026, so no stale-project warning applies.",
          "Local models: Depth Anything 3 for depth, AnyCalib for unknown lenses, SAM 2.1 for video masks and text-based object finding.",
          "Price: free source code; official Windows binaries are paid.",
          "Seller: the portal terms name a sole proprietorship in Basel, Switzerland."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the project’s website, portal, repository and release notes."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Check the graphics card:** NVIDIA compute capability 7.5 or newer and driver 570 or newer; the prebuilt Windows build needs an RTX 20-series card or newer.",
          "**Know what you pay for:** [portal terms](https://portal.lichtfeld.io/terms/) say payments for activated access are non-refundable unless mandatory law says otherwise.",
          "**Updating from 0.5.4:** the [release notes](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) warn that training results change and that new models are downloaded on first use.",
          "**When an alternative fits:** choose [Modly](/power-local-llm/modly-review) if you want a 3D mesh from one image or a text prompt rather than a captured scene.",
          "**What this page adds:** the free-versus-paid split, the GPU limits and the model downloads in one place."
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "What Is LichtFeld Studio?",
        "content": [
          "**LichtFeld Studio combines training, a real-time viewer, a splat editor and export in one native program.** It trains from COLMAP datasets, video, 360° footage and Tersus LiDAR captures, and it opens splat files made by other tools.",
          "Gaussian splatting represents a scene as many small coloured 3D blobs; training optimizes them against your pictures on the GPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Official Windows binaries come from the paid portal; everyone else builds from source.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "Option": "Windows binary (paid)",
            "How to get it": "[LichtFeld Portal](https://portal.lichtfeld.io/), from $30 per the home page; a zip, no installer"
          },
          {
            "Option": "Source code (free)",
            "How to get it": "[GitHub repository](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3"
          },
          {
            "Option": "Build instructions",
            "How to get it": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "Option": "Privacy policy (portal)",
            "How to get it": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "The project says binaries are not published on GitHub Releases. The model files listed there are downloads for the app, not the program itself."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up LichtFeld Studio",
        "content": [
          "**Route for the paid Windows build; the free route is to build from source with the [wiki instructions](https://github.com/MrNeRF/LichtFeld-Studio/wiki).**"
        ],
        "numberedItems": [
          "Check your card and driver: RTX 20-series or newer, NVIDIA driver 570 or newer.",
          "Register at the [LichtFeld Portal](https://portal.lichtfeld.io/) and buy the Windows build.",
          "Download the zip and unzip it; there is no installer.",
          "Run the .exe in the bin folder; on first start the GPU kernels are compiled once.",
          "Drop a video onto the app, or use Import dataset for a COLMAP folder, then train.",
          "Clean up the result and choose File > Export."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**A recent NVIDIA card is the one hard requirement.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "GPU",
            "What the sources say": "NVIDIA GTX 16-series, RTX 20-series or newer for source builds; RTX 20 or newer for the prebuilt build"
          },
          {
            "Item": "Driver",
            "What the sources say": "NVIDIA 570 or newer (CUDA 12.8 or newer)"
          },
          {
            "Item": "Video memory",
            "What the sources say": "No fixed minimum; the home page recommends 8 GB or more"
          },
          {
            "Item": "System",
            "What the sources say": "Windows and Linux"
          },
          {
            "Item": "Source build",
            "What the sources say": "CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ or Visual Studio 2022"
          }
        ],
        "note": "The wiki FAQ says multiple GPUs are not supported and that very slow training usually means the video memory is full."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Models",
        "columns": [
          "Task",
          "Model",
          "When it is fetched"
        ],
        "rows": [
          {
            "Task": "Depth and normal maps",
            "Model": "Depth Anything 3",
            "When it is fetched": "First use"
          },
          {
            "Task": "Unknown camera lenses",
            "Model": "AnyCalib",
            "When it is fetched": "First use"
          },
          {
            "Task": "Video masks",
            "Model": "SAM 2.1",
            "When it is fetched": "Used in Capture"
          }
        ],
        "note": "These run on your GPU according to the project. The [release notes](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) state Apache-2.0 for Depth Anything 3 and AnyCalib; check other weights before commercial use."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Project Describes",
        "items": [
          "**From video to scene.** Version 0.5.5 adds camera tracking from video, so COLMAP is no longer required for that path.",
          "**Splat editor.** Eight selection tools, floater cleanup, cropping and alignment, with undo.",
          "**Masking.** People or objects can be masked through a clip, also by typing what to look for.",
          "**Formats.** Imports and exports PLY, SOG, SPZ, GLB, USD and more, plus a standalone HTML viewer.",
          "**Automation.** Python plugins and an MCP server let scripts or AI agents control the app."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Phone video to scene.** Walk around a still object while filming, drop the clip into the app and train ([website](https://lichtfeld.io)).",
          "**Rescue an old splat.** Open a PLY, SOG or SPZ file, brush over stray splats, press Delete and export ([editor guide](https://lichtfeld.io/gaussian-splat-editor/)).",
          "**Command line.** The wiki shows `LichtFeld-Studio -d data/garden -o output/garden` for headless training."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Feeding distorted photos into a COLMAP dataset.** The [wiki FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions) names this as a cause of \"exploding\" scenes.",
          "**Running out of video memory.** The same FAQ says very slow training usually means this; use fewer Gaussians or smaller images.",
          "**Looking for an installer.** The Windows download is a zip you unzip and run.",
          "**Expecting identical results after updating.** The [0.5.5 notes](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) say MRNF training now gives different models."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Reconstruction runs on your own GPU, according to the project.** Model weights such as Depth Anything 3 are downloaded on first use and checked against a hash.",
          "Optional uploads, for example to the online gallery or SuperSplat, send finished scenes to those services. The portal processes account, payment and download data, including IP addresses, according to its privacy policy."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**NVIDIA owners** who capture real places or objects and want one tool from footage to export.",
          "**Researchers and plugin builders** who want open code and scripting.",
          "**Not for Mac, AMD or Intel graphics users.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Modly](/power-local-llm/modly-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "MIT",
            "Key difference": "Generates meshes from one image or a prompt, not splat scenes from footage"
          },
          {
            "App": "[CozyClay](/power-local-llm/cozyclay-review)",
            "Platforms": "Mac, Windows, Linux, Web",
            "License": "AGPL-3.0",
            "Key difference": "3D previsualization for planning shots, not reconstruction"
          },
          {
            "App": "[ComfyUI](/power-local-llm/comfyui-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "GPL 3.0",
            "Key difference": "Node-based generation workflows, a different job"
          }
        ],
        "note": "These solve neighbouring problems: pick Modly for a mesh from one image, CozyClay for planning camera shots."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I edit splats made with another tool?",
            "a": "Yes, the project says you can open PLY, SOG or SPZ files from other apps, delete or crop splats and export them."
          },
          {
            "q": "Does it run on a Mac?",
            "a": "No Mac build or Apple GPU support is listed; the requirement is an NVIDIA card."
          },
          {
            "q": "Do I need COLMAP?",
            "a": "Not for video input since 0.5.5, according to the release post; COLMAP datasets are still accepted."
          },
          {
            "q": "Where can I report bugs?",
            "a": "On GitHub or Discord; paying members can also file reports through the portal, which publishes app reports as public GitHub issues."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LichtFeld Studio is an actively developed option for people with an NVIDIA card who want to train and clean up Gaussian splats locally. Decide first whether you will build from source or pay for the Windows binary, and check your GPU before either."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io), the [0.5.5 release post](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) and the [editor guide](https://lichtfeld.io/gaussian-splat-editor/), read 25 December 2026.",
          "[GitHub repository](https://github.com/MrNeRF/LichtFeld-Studio) and [release 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).",
          "[LichtFeld Portal](https://portal.lichtfeld.io/) with [terms](https://portal.lichtfeld.io/terms/) and [privacy policy](https://portal.lichtfeld.io/privacy/).",
          "[Wiki FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Modly Review](/power-local-llm/modly-review) — local image-to-3D generation.",
          "[CozyClay Review](/power-local-llm/cozyclay-review) — open-source 3D previs.",
          "[ComfyUI Review](/power-local-llm/comfyui-review) — node-based local generation.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LichtFeld Studio Review: Video to 3D Gaussian Splats",
      "description": "Drop a video into LichtFeld Studio: it tracks the camera and trains an editable 3D splat scene on your NVIDIA GPU. The source code is free.",
      "url": "https://www.promptquorum.com/power-local-llm/lichtfeld-studio-review",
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
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who train or edit 3D Gaussian Splatting scenes on their own NVIDIA hardware"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LichtFeld Studio"
        },
        {
          "@type": "Thing",
          "name": "3D Gaussian Splatting"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        },
        {
          "@type": "Thing",
          "name": "NVIDIA CUDA"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lichtfeld-studio-review"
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
          "name": "LichtFeld Studio Review",
          "item": "https://www.promptquorum.com/power-local-llm/lichtfeld-studio-review"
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
    "title": "LichtFeld Studio Review: Vom Video zu Gaussian Splats",
    "seoTitle": "LichtFeld Studio Review: Vom Video zu Gaussian Splats",
    "intro": "[LichtFeld Studio](https://lichtfeld.io) ist eine quelloffene Desktop-Anwendung für 3D Gaussian Splatting: Sie macht aus Fotos oder Videos 3D-Szenen und bearbeitet sie auf Ihrer eigenen NVIDIA-GPU. Diese Rezension stützt sich auf die offizielle Website, das Download-Portal und das GitHub-Repository.",
    "metaDescription": "Video in LichtFeld Studio ziehen: Die Kamera wird verfolgt und eine bearbeitbare 3D-Splat-Szene auf Ihrer NVIDIA-GPU trainiert. Quellcode frei.",
    "twitterDescription": "Video in LichtFeld Studio ziehen: Die Kamera wird verfolgt und eine bearbeitbare 3D-Splat-Szene auf Ihrer NVIDIA-GPU trainiert. Quellcode frei.",
    "audience": "Fotografen, Forschende und 3D-Artists, die wissen wollen, welche Hardware LichtFeld Studio braucht, was kostenlos und was kostenpflichtig ist und welche KI-Modelle lokal laufen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LichtFeld Studio Review",
    "targetKeywords": [
      "lichtfeld studio review",
      "lichtfeld studio download",
      "gaussian splatting software lokal",
      "lichtfeld studio voraussetzungen"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**Mit LichtFeld Studio ziehen Sie ein Video hinein und erhalten eine bearbeitbare 3D-Gaussian-Splat-Szene, berechnet auf Ihrer eigenen NVIDIA-GPU; laut Projekt ist die Kameraverfolgung seit Version 0.5.5 eingebaut.** **Der Quellcode ist frei, der fertige Windows-Build ist ein kostenpflichtiger Download, und eine NVIDIA-Grafikkarte ist nötig.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist LichtFeld Studio kostenlos?",
        "answer": "Laut Projekt ziehen Sie ein Video eines unbewegten Motivs in LichtFeld Studio, die App verfolgt die Kamera und baut die Szene auf. Der Quellcode ist unter GPLv3 für Windows und Linux frei; der fertige Windows-Build kostet einmalig ab 30 $.",
        "bullets": [
          "Der einmalige Kauf umfasst laut Portal alle v0.5.x-Updates.",
          "AMD-, Intel- und GTX-10-Karten werden nicht unterstützt.",
          "Training und Bearbeitung laufen laut Projekt auf Ihrer GPU."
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
        "label": "Was ist LichtFeld Studio?",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "LichtFeld Studio einrichten",
        "anchor": "setup"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut Projekt",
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "LichtFeld Studio ist eine GPL-lizenzierte C++- und CUDA-Anwendung, die aus Fotos oder Videos 3D-Szenen als Gaussian Splats rekonstruiert und Splat-Dateien bearbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie filmen oder fotografieren einen Ort oder Gegenstand, das Programm bestimmt die Kamerapositionen und baut eine 3D-Szene, die Sie säubern, ansehen und exportieren können."
          }
        ],
        "items": [
          "Version: 0.5.5, veröffentlicht am 23. Dezember 2026; ein Hinweis auf ein veraltetes Projekt ist nicht nötig.",
          "Lokale Modelle: Depth Anything 3 für Tiefe, AnyCalib für unbekannte Objektive, SAM 2.1 für Videomasken und Objektsuche per Text.",
          "Preis: Quellcode kostenlos; offizielle Windows-Programme kostenpflichtig.",
          "Verkäufer: Die Portalbedingungen nennen ein Einzelunternehmen in Basel, Schweiz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf Website, Portal, Repository und Release-Notizen des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Grafikkarte prüfen:** NVIDIA mit Compute Capability 7.5 oder neuer und Treiber 570 oder neuer; der fertige Windows-Build braucht mindestens eine RTX-20-Karte.",
          "**Wofür man zahlt:** Laut [Portalbedingungen](https://portal.lichtfeld.io/terms/) werden Zahlungen für freigeschalteten Zugang nicht erstattet, soweit zwingendes Recht nichts anderes vorsieht.",
          "**Umstieg von 0.5.4:** Die [Versionshinweise](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) warnen, dass sich Trainingsergebnisse ändern und beim ersten Gebrauch neue Modelle geladen werden.",
          "**Wann eine Alternative passt:** [Modly](/de/power-local-llm/modly-review), wenn Sie ein 3D-Mesh aus einem Bild oder Textprompt statt einer aufgenommenen Szene wollen.",
          "**Was diese Seite ergänzt:** die Trennung zwischen frei und bezahlt, die GPU-Grenzen und die Modell-Downloads an einem Ort."
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "Was ist LichtFeld Studio?",
        "content": [
          "**LichtFeld Studio vereint Training, Echtzeit-Viewer, Splat-Editor und Export in einem nativen Programm.** Es trainiert aus COLMAP-Datensätzen, Video, 360°-Material und Tersus-LiDAR-Aufnahmen und öffnet Splat-Dateien anderer Werkzeuge.",
          "Gaussian Splatting stellt eine Szene als viele kleine farbige 3D-Flecken dar; das Training passt sie auf der GPU an Ihre Bilder an."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Offizielle Windows-Programme gibt es über das kostenpflichtige Portal; alle anderen bauen aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Website",
            "Bezugsweg": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "Option": "Windows-Programm (bezahlt)",
            "Bezugsweg": "[LichtFeld Portal](https://portal.lichtfeld.io/), laut Startseite ab $30; ZIP ohne Installer"
          },
          {
            "Option": "Quellcode (kostenlos)",
            "Bezugsweg": "[GitHub-Repository](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3"
          },
          {
            "Option": "Bauanleitung",
            "Bezugsweg": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "Option": "Datenschutzerklärung (Portal)",
            "Bezugsweg": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "Laut Projekt werden keine Programme über GitHub Releases verteilt; die dort liegenden Modelldateien sind Downloads für die App. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "setup": {
        "id": "setup",
        "title": "LichtFeld Studio einrichten",
        "content": [
          "**Weg für den kostenpflichtigen Windows-Build; kostenlos bauen Sie selbst nach der [Wiki-Anleitung](https://github.com/MrNeRF/LichtFeld-Studio/wiki).**"
        ],
        "numberedItems": [
          "Karte und Treiber prüfen: RTX 20 oder neuer, NVIDIA-Treiber 570 oder neuer.",
          "Im [LichtFeld Portal](https://portal.lichtfeld.io/) registrieren und den Windows-Build kaufen.",
          "Das Zip-Archiv herunterladen und entpacken; es gibt kein Installationsprogramm.",
          "Die .exe im Ordner bin starten; beim ersten Start werden die GPU-Kernel einmalig übersetzt.",
          "Ein Video in die App ziehen oder für einen COLMAP-Ordner „Import dataset“ wählen, dann trainieren.",
          "Ergebnis säubern und File > Export wählen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Eine aktuelle NVIDIA-Karte ist die eine feste Bedingung.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "GPU",
            "Angaben der Quellen": "Für den Eigenbau NVIDIA GTX 16, RTX 20 oder neuer; für den fertigen Build RTX 20 oder neuer"
          },
          {
            "Punkt": "Treiber",
            "Angaben der Quellen": "NVIDIA 570 oder neuer (CUDA 12.8 oder neuer)"
          },
          {
            "Punkt": "Videospeicher",
            "Angaben der Quellen": "Kein festes Minimum; die Startseite empfiehlt 8 GB oder mehr"
          },
          {
            "Punkt": "System",
            "Angaben der Quellen": "Windows und Linux"
          },
          {
            "Punkt": "Eigenbau",
            "Angaben der Quellen": "CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ oder Visual Studio 2022"
          }
        ],
        "note": "Laut Wiki-FAQ werden mehrere GPUs nicht unterstützt; sehr langsames Training bedeute meist, dass der Videospeicher voll ist."
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "columns": [
          "Aufgabe",
          "Modell",
          "Wann geladen"
        ],
        "rows": [
          {
            "Aufgabe": "Tiefen- und Normalenkarten",
            "Modell": "Depth Anything 3",
            "Wann geladen": "Erste Nutzung"
          },
          {
            "Aufgabe": "Unbekannte Objektive",
            "Modell": "AnyCalib",
            "Wann geladen": "Erste Nutzung"
          },
          {
            "Aufgabe": "Videomasken",
            "Modell": "SAM 2.1",
            "Wann geladen": "In Capture genutzt"
          }
        ],
        "note": "Sie laufen laut Projekt auf Ihrer GPU. Die [Release-Notizen](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) nennen Apache-2.0 für Depth Anything 3 und AnyCalib; prüfen Sie andere Gewichte vor kommerzieller Nutzung."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Projekt",
        "items": [
          "**Vom Video zur Szene.** Version 0.5.5 bringt Kameraverfolgung aus Videos, COLMAP ist dafür nicht mehr nötig.",
          "**Splat-Editor.** Acht Auswahlwerkzeuge, Entfernen von Floatern, Zuschneiden und Ausrichten, mit Rückgängig.",
          "**Masken.** Personen oder Objekte lassen sich durch einen Clip maskieren, auch per Texteingabe.",
          "**Formate.** Import und Export von PLY, SOG, SPZ, GLB, USD und weiteren, dazu ein eigenständiger HTML-Viewer.",
          "**Automatisierung.** Über Python-Plugins und einen MCP-Server steuern Skripte oder KI-Agenten die App."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Vom Handyvideo zur Szene.** Beim Filmen um ein unbewegtes Objekt gehen, den Clip in die App ziehen und trainieren ([Website](https://lichtfeld.io)).",
          "**Alten Splat aufräumen.** PLY-, SOG- oder SPZ-Datei öffnen, störende Splats übermalen, Entf drücken und exportieren ([Editor-Anleitung](https://lichtfeld.io/gaussian-splat-editor/)).",
          "**Kommandozeile.** Das Wiki zeigt `LichtFeld-Studio -d data/garden -o output/garden` für das Training ohne Oberfläche."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Verzerrte Fotos in einem COLMAP-Datensatz verwenden.** Die [Wiki-FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions) nennt das als Ursache für „explodierende“ Szenen.",
          "**Der Videospeicher läuft voll.** Laut derselben FAQ liegt sehr langsames Training meist daran; weniger Gaussians oder kleinere Bilder helfen.",
          "**Nach einem Installationsprogramm suchen.** Der Windows-Download ist ein Zip-Archiv zum Entpacken und Starten.",
          "**Nach dem Update identische Ergebnisse erwarten.** Laut [0.5.5-Notizen](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) liefert das MRNF-Training jetzt andere Modelle."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Rekonstruktion läuft laut Projekt auf Ihrer eigenen GPU.** Modellgewichte wie Depth Anything 3 werden beim ersten Gebrauch geladen und per Prüfsumme kontrolliert.",
          "Optionale Uploads, etwa in die Online-Galerie oder zu SuperSplat, übertragen fertige Szenen an diese Dienste. Das Portal verarbeitet laut Datenschutzerklärung Konto-, Zahlungs- und Downloaddaten einschließlich IP-Adressen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Besitzer von NVIDIA-Karten,** die Orte oder Objekte aufnehmen und ein Werkzeug vom Material bis zum Export wollen.",
          "**Forschende und Plugin-Entwickler,** die offenen Code und Skripting möchten.",
          "**Nicht für Mac-, AMD- oder Intel-Grafik.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Modly](/de/power-local-llm/modly-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "MIT",
            "Wesentlicher Unterschied": "Erzeugt Meshes aus einem Bild oder Prompt, keine Splat-Szenen aus Aufnahmen"
          },
          {
            "App": "[CozyClay](/de/power-local-llm/cozyclay-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Lizenz": "AGPL-3.0",
            "Wesentlicher Unterschied": "3D-Previsualisierung zur Einstellungsplanung, keine Rekonstruktion"
          },
          {
            "App": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "GPL 3.0",
            "Wesentlicher Unterschied": "Knotenbasierte Generierungs-Workflows, eine andere Aufgabe"
          }
        ],
        "note": "Diese Programme lösen benachbarte Aufgaben: Modly für ein Mesh aus einem Bild, CozyClay zum Planen von Kameraeinstellungen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich Splats aus anderen Programmen bearbeiten?",
            "a": "Ja, laut Projekt lassen sich PLY-, SOG- oder SPZ-Dateien anderer Apps öffnen, bereinigen, zuschneiden und exportieren."
          },
          {
            "q": "Läuft es auf dem Mac?",
            "a": "Ein Mac-Build oder Unterstützung für Apple-GPUs wird nicht genannt; gefordert ist eine NVIDIA-Karte."
          },
          {
            "q": "Brauche ich COLMAP?",
            "a": "Für Videoeingaben laut Release-Beitrag seit 0.5.5 nicht mehr; COLMAP-Datensätze werden weiterhin angenommen."
          },
          {
            "q": "Wo melde ich Fehler?",
            "a": "Auf GitHub oder Discord; zahlende Mitglieder auch über das Portal, das App-Meldungen als öffentliche GitHub-Issues veröffentlicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LichtFeld Studio ist eine aktiv entwickelte Option für alle mit NVIDIA-Karte, die Gaussian Splats lokal trainieren und säubern wollen. Entscheiden Sie zuerst, ob Sie selbst bauen oder für das Windows-Programm zahlen, und prüfen Sie in beiden Fällen Ihre GPU."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io), der [Beitrag zu 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) und die [Editor-Anleitung](https://lichtfeld.io/gaussian-splat-editor/), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/MrNeRF/LichtFeld-Studio) und [Release 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).",
          "[LichtFeld Portal](https://portal.lichtfeld.io/) mit [Bedingungen](https://portal.lichtfeld.io/terms/) und [Datenschutzerklärung](https://portal.lichtfeld.io/privacy/).",
          "[Wiki-FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Modly Review](/de/power-local-llm/modly-review) — lokale Bild-zu-3D-Erzeugung.",
          "[CozyClay Review](/de/power-local-llm/cozyclay-review) — quelloffene 3D-Previs.",
          "[ComfyUI Review](/de/power-local-llm/comfyui-review) — knotenbasierte lokale Generierung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "LichtFeld Studio Review : de la vidéo aux Gaussian splats",
    "seoTitle": "LichtFeld Studio Review : de la vidéo aux Gaussian splats",
    "intro": "[LichtFeld Studio](https://lichtfeld.io) est une application de bureau open source pour le 3D Gaussian Splatting : elle transforme photos ou vidéos en scènes 3D et les retouche sur votre propre GPU NVIDIA. Cet avis s’appuie sur le site officiel, le portail de téléchargement et le dépôt GitHub.",
    "metaDescription": "Déposez une vidéo dans LichtFeld Studio : il suit la caméra et entraîne une scène 3D retouchable sur votre GPU NVIDIA. Code source libre.",
    "twitterDescription": "Déposez une vidéo dans LichtFeld Studio : il suit la caméra et entraîne une scène 3D retouchable sur votre GPU NVIDIA. Code source libre.",
    "audience": "Photographes, chercheurs et artistes 3D qui veulent connaître le matériel requis, ce qui est gratuit ou payant et quels modèles d’IA tournent en local.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis LichtFeld Studio",
    "targetKeywords": [
      "lichtfeld studio avis",
      "lichtfeld studio télécharger",
      "logiciel gaussian splatting local",
      "lichtfeld studio configuration"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**Avec LichtFeld Studio, vous déposez une vidéo et obtenez une scène 3D en Gaussian splats retouchable, calculée sur votre propre GPU NVIDIA ; selon le projet, le suivi de caméra est intégré depuis la version 0.5.5.** **Le code source est libre, le build Windows prêt à l’emploi est payant, et une carte graphique NVIDIA est requise.**",
    "quickAnswerTop": {
      "fr": {
        "question": "LichtFeld Studio est-il gratuit ?",
        "answer": "Selon le projet, vous déposez la vidéo d’un sujet immobile dans LichtFeld Studio, qui suit la caméra et construit la scène. Le code source est libre sous GPLv3 pour Windows et Linux ; le build Windows prêt à l’emploi s’achète une fois, à partir de 30 $.",
        "bullets": [
          "Selon le portail, l’achat unique inclut toutes les mises à jour v0.5.x.",
          "Les cartes AMD, Intel et GTX série 10 ne sont pas prises en charge.",
          "L’entraînement et la retouche s’exécutent sur votre GPU, selon le projet."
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
        "label": "Qu’est-ce que LichtFeld Studio ?",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer LichtFeld Studio",
        "anchor": "setup"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions décrites par le projet",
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
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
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
            "text": "LichtFeld Studio est une application C++ et CUDA sous GPL qui reconstruit des scènes 3D en Gaussian splats à partir de photos ou vidéos et édite les fichiers splat."
          },
          {
            "type": "plain-terms",
            "text": "Vous filmez ou photographiez un lieu ou un objet, le programme retrouve les positions de la caméra et construit une scène 3D à nettoyer, visualiser et exporter."
          }
        ],
        "items": [
          "Version : 0.5.5, publiée le 23 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique.",
          "Modèles locaux : Depth Anything 3 pour la profondeur, AnyCalib pour les objectifs inconnus, SAM 2.1 pour les masques vidéo et la recherche d’objets par texte.",
          "Prix : code source gratuit ; binaires Windows officiels payants.",
          "Vendeur : les conditions du portail désignent une entreprise individuelle à Bâle, en Suisse."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en conditions réelles : cet avis s’appuie sur le site, le portail, le dépôt et les notes de version du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Vérifiez la carte graphique :** NVIDIA avec capacité de calcul 7.5 ou plus et pilote 570 ou plus ; le build Windows prêt à l’emploi exige une RTX 20 ou plus récente.",
          "**Ce que vous payez :** les [conditions du portail](https://portal.lichtfeld.io/terms/) indiquent que les paiements pour un accès activé ne sont pas remboursés, sauf obligation légale impérative.",
          "**Passage depuis 0.5.4 :** les [notes de version](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) préviennent que les résultats d’entraînement changent et que de nouveaux modèles sont téléchargés à la première utilisation.",
          "**Quand préférer une alternative :** [Modly](/fr/power-local-llm/modly-review) pour un maillage 3D à partir d’une image ou d’un texte plutôt qu’une scène capturée.",
          "**Ce que cette page ajoute :** la séparation gratuit ou payant, les limites GPU et les téléchargements de modèles au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "Qu’est-ce que LichtFeld Studio ?",
        "content": [
          "**LichtFeld Studio réunit entraînement, visionneuse temps réel, éditeur de splats et export dans un programme natif.** Il apprend à partir de jeux COLMAP, de vidéos, d’images 360° et de captures LiDAR Tersus, et ouvre les splats produits par d’autres outils.",
          "Le Gaussian Splatting représente une scène par une multitude de petites taches 3D colorées que l’entraînement ajuste sur vos images avec le GPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Les binaires Windows officiels passent par le portail payant ; les autres compilent le code.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site officiel",
            "Comment l’obtenir": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "Option": "Binaire Windows (payant)",
            "Comment l’obtenir": "[Portail LichtFeld](https://portal.lichtfeld.io/), à partir de $30 selon la page d’accueil ; zip sans installeur"
          },
          {
            "Option": "Code source (gratuit)",
            "Comment l’obtenir": "[Dépôt GitHub](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3"
          },
          {
            "Option": "Compilation",
            "Comment l’obtenir": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "Option": "Confidentialité (portail)",
            "Comment l’obtenir": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "Selon le projet, les binaires ne sont pas publiés sur GitHub Releases ; les fichiers de modèles qui s’y trouvent sont destinés à l’application. Prix en dollars US ; les prix en France peuvent varier."
      },
      "setup": {
        "id": "setup",
        "title": "Installer LichtFeld Studio",
        "content": [
          "**Parcours du build Windows payant ; la voie gratuite consiste à compiler selon les [instructions du wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki).**"
        ],
        "numberedItems": [
          "Vérifiez carte et pilote : RTX série 20 ou plus, pilote NVIDIA 570 ou plus.",
          "Inscrivez-vous sur le [LichtFeld Portal](https://portal.lichtfeld.io/) et achetez le build Windows.",
          "Téléchargez le zip et décompressez-le ; il n’y a pas d’installateur.",
          "Lancez le .exe du dossier bin ; au premier démarrage, les noyaux GPU sont compilés une fois.",
          "Déposez une vidéo dans l’application, ou « Import dataset » pour un dossier COLMAP, puis entraînez.",
          "Nettoyez le résultat et choisissez File > Export."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**Une carte NVIDIA récente est la seule condition ferme.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "GPU",
            "Ce que disent les sources": "NVIDIA GTX 16, RTX 20 ou plus pour la compilation ; RTX 20 ou plus pour le binaire"
          },
          {
            "Élément": "Pilote",
            "Ce que disent les sources": "NVIDIA 570 ou plus (CUDA 12.8 ou plus)"
          },
          {
            "Élément": "Mémoire vidéo",
            "Ce que disent les sources": "Pas de minimum fixe ; 8 Go ou plus recommandés sur la page d’accueil"
          },
          {
            "Élément": "Système",
            "Ce que disent les sources": "Windows et Linux"
          },
          {
            "Élément": "Compilation",
            "Ce que disent les sources": "CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ ou Visual Studio 2022"
          }
        ],
        "note": "La FAQ du wiki indique que le multi-GPU n’est pas pris en charge et qu’un entraînement très lent signale en général une mémoire vidéo saturée."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "columns": [
          "Tâche",
          "Modèle",
          "Téléchargement"
        ],
        "rows": [
          {
            "Tâche": "Cartes de profondeur et normales",
            "Modèle": "Depth Anything 3",
            "Téléchargement": "Première utilisation"
          },
          {
            "Tâche": "Objectifs inconnus",
            "Modèle": "AnyCalib",
            "Téléchargement": "Première utilisation"
          },
          {
            "Tâche": "Masques vidéo",
            "Modèle": "SAM 2.1",
            "Téléchargement": "Utilisé dans Capture"
          }
        ],
        "note": "Ils s’exécutent sur votre GPU selon le projet. Les [notes de version](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) indiquent Apache-2.0 pour Depth Anything 3 et AnyCalib ; vérifiez les autres poids avant un usage commercial."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par le projet",
        "items": [
          "**De la vidéo à la scène.** La 0.5.5 ajoute le suivi de caméra depuis une vidéo, sans COLMAP pour ce parcours.",
          "**Éditeur de splats.** Huit outils de sélection, suppression des artefacts flottants, recadrage et alignement, avec annulation.",
          "**Masques.** Personnes ou objets masqués sur toute une séquence, y compris à partir d’une description tapée.",
          "**Formats.** Import et export PLY, SOG, SPZ, GLB, USD et autres, plus une visionneuse HTML autonome.",
          "**Automatisation.** Plugins Python et serveur MCP permettent à des scripts ou agents d’IA de piloter l’application."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**De la vidéo de téléphone à la scène.** Filmez en tournant autour d’un objet immobile, déposez le clip et entraînez ([site](https://lichtfeld.io)).",
          "**Nettoyer un ancien splat.** Ouvrez un fichier PLY, SOG ou SPZ, peignez les splats parasites, appuyez sur Suppr et exportez ([guide de l’éditeur](https://lichtfeld.io/gaussian-splat-editor/)).",
          "**Ligne de commande.** Le wiki montre `LichtFeld-Studio -d data/garden -o output/garden` pour entraîner sans interface."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mettre des photos distordues dans un jeu COLMAP.** La [FAQ du wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions) y voit une cause de scènes qui « explosent ».",
          "**Saturer la mémoire vidéo.** La même FAQ dit qu’un entraînement très lent vient souvent de là ; réduisez les gaussiennes ou la taille des images.",
          "**Chercher un installateur.** Le téléchargement Windows est un zip à décompresser et lancer.",
          "**Attendre les mêmes résultats après mise à jour.** Selon les [notes 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5), l’entraînement MRNF produit désormais des modèles différents."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La reconstruction s’exécute sur votre GPU, selon le projet.** Les poids de modèles comme Depth Anything 3 sont téléchargés à la première utilisation et vérifiés par empreinte.",
          "Les envois facultatifs, vers la galerie en ligne ou SuperSplat par exemple, transmettent les scènes finies à ces services. Le portail traite des données de compte, de paiement et de téléchargement, dont les adresses IP, d’après sa politique."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les possesseurs de cartes NVIDIA** qui capturent des lieux ou objets et veulent un outil de la prise de vue à l’export.",
          "**Chercheurs et auteurs de plugins** qui veulent du code ouvert et des scripts.",
          "**Pas pour les utilisateurs de Mac ou de graphiques AMD ou Intel.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Modly](/fr/power-local-llm/modly-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Génère des maillages depuis une image ou un texte, pas des scènes à partir de prises de vue"
          },
          {
            "Application": "[CozyClay](/fr/power-local-llm/cozyclay-review)",
            "Plateformes": "Mac, Windows, Linux, Web",
            "Licence": "AGPL-3.0",
            "Différence principale": "Prévisualisation 3D pour préparer des plans, pas de reconstruction"
          },
          {
            "Application": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "GPL 3.0",
            "Différence principale": "Flux de génération par nœuds, un autre usage"
          }
        ],
        "note": "Ces outils traitent des besoins voisins : Modly pour un maillage à partir d’une image, CozyClay pour préparer des plans de caméra."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je retoucher des splats créés ailleurs ?",
            "a": "Oui, selon le projet : on ouvre des fichiers PLY, SOG ou SPZ d’autres applications, on les nettoie puis on les exporte."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "Aucun build Mac ni prise en charge des GPU Apple n’est mentionné ; une carte NVIDIA est requise."
          },
          {
            "q": "Faut-il COLMAP ?",
            "a": "Plus pour la vidéo depuis la 0.5.5 d’après le billet de version ; les jeux COLMAP restent acceptés."
          },
          {
            "q": "Où signaler un bug ?",
            "a": "Sur GitHub ou Discord ; les membres payants peuvent aussi passer par le portail, qui publie les rapports sur l’application en tickets GitHub publics."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LichtFeld Studio est une option en développement actif pour qui possède une carte NVIDIA et veut entraîner et nettoyer des Gaussian splats en local. Décidez d’abord entre compiler et payer le binaire Windows, et vérifiez votre GPU dans les deux cas."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io), le [billet 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) et le [guide de l’éditeur](https://lichtfeld.io/gaussian-splat-editor/), lus le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/MrNeRF/LichtFeld-Studio) et [version 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).",
          "[Portail LichtFeld](https://portal.lichtfeld.io/), ses [conditions](https://portal.lichtfeld.io/terms/) et sa [politique de confidentialité](https://portal.lichtfeld.io/privacy/).",
          "[FAQ du wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Modly](/fr/power-local-llm/modly-review) — génération image vers 3D en local.",
          "[Avis sur CozyClay](/fr/power-local-llm/cozyclay-review) — prévisualisation 3D open source.",
          "[Avis sur ComfyUI](/fr/power-local-llm/comfyui-review) — génération locale par nœuds.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "LichtFeld Studio Review: del vídeo a Gaussian splats",
    "seoTitle": "LichtFeld Studio Review: del vídeo a Gaussian splats",
    "intro": "[LichtFeld Studio](https://lichtfeld.io) es una aplicación de escritorio de código abierto para 3D Gaussian Splatting: convierte fotos o vídeo en escenas 3D y las edita en tu propia GPU NVIDIA. Esta reseña se basa en la web oficial, el portal de descarga y el repositorio de GitHub.",
    "metaDescription": "Suelta un vídeo en LichtFeld Studio: sigue la cámara y entrena una escena 3D editable en tu GPU NVIDIA. El código fuente es libre.",
    "twitterDescription": "Suelta un vídeo en LichtFeld Studio: sigue la cámara y entrena una escena 3D editable en tu GPU NVIDIA. El código fuente es libre.",
    "audience": "Fotógrafos, investigadores y artistas 3D que quieren saber qué hardware exige, qué es gratis y qué se paga y qué modelos de IA se ejecutan en local.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis LichtFeld Studio",
    "targetKeywords": [
      "lichtfeld studio opiniones",
      "lichtfeld studio descargar",
      "software gaussian splatting local",
      "lichtfeld studio requisitos"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**Con LichtFeld Studio sueltas un vídeo y obtienes una escena 3D de Gaussian splats editable, calculada en tu propia GPU NVIDIA; según el proyecto, el seguimiento de cámara está integrado desde la versión 0.5.5.** **El código fuente es libre, la compilación lista para Windows es de pago y se necesita una tarjeta gráfica NVIDIA.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿LichtFeld Studio es gratis?",
        "answer": "Según el proyecto, sueltas en LichtFeld Studio el vídeo de un motivo quieto y la app sigue la cámara y construye la escena. El código fuente es libre bajo GPLv3 para Windows y Linux; la compilación para Windows es una compra única desde 30 $.",
        "bullets": [
          "Según el portal, la compra única incluye todas las actualizaciones v0.5.x.",
          "No admite tarjetas AMD, Intel ni GTX de la serie 10.",
          "El entrenamiento y la edición se ejecutan en tu GPU, según el proyecto."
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
        "label": "¿Qué es LichtFeld Studio?",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar LichtFeld Studio",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones que describe el proyecto",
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "LichtFeld Studio es una aplicación en C++ y CUDA con licencia GPL que reconstruye escenas 3D como Gaussian splats a partir de fotos o vídeo y edita archivos splat."
          },
          {
            "type": "plain-terms",
            "text": "Grabas o fotografías un lugar u objeto, el programa calcula dónde estaba la cámara y crea una escena 3D que puedes limpiar, ver y exportar."
          }
        ],
        "items": [
          "Versión: 0.5.5, publicada el 23 de diciembre de 2026, así que no procede aviso de proyecto abandonado.",
          "Modelos locales: Depth Anything 3 para profundidad, AnyCalib para objetivos desconocidos y SAM 2.1 para máscaras de vídeo y búsqueda de objetos por texto.",
          "Precio: código gratuito; binarios oficiales de Windows de pago.",
          "Vendedor: las condiciones del portal señalan una empresa unipersonal en Basilea, Suiza."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado en la práctica: esta reseña se basa en la web, el portal, el repositorio y las notas de versión del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Revisa la gráfica:** NVIDIA con capacidad de cómputo 7.5 o superior y controlador 570 o superior; el binario de Windows exige una RTX 20 o posterior.",
          "**Qué pagas:** las [condiciones del portal](https://portal.lichtfeld.io/terms/) indican que los pagos por acceso activado no son reembolsables salvo que la ley obligue a otra cosa.",
          "**Al venir de 0.5.4:** las [notas de la versión](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) avisan de que cambian los resultados de entrenamiento y de que se descargan modelos nuevos en el primer uso.",
          "**Cuándo conviene otra opción:** [Modly](/es/power-local-llm/modly-review) si quieres una malla 3D a partir de una imagen o un texto en vez de una escena capturada.",
          "**Qué aporta esta página:** lo gratuito frente a lo de pago, los límites de GPU y las descargas de modelos en un solo sitio."
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "¿Qué es LichtFeld Studio?",
        "content": [
          "**LichtFeld Studio reúne entrenamiento, visor en tiempo real, editor de splats y exportación en un programa nativo.** Entrena con conjuntos COLMAP, vídeo, material 360° y capturas LiDAR de Tersus, y abre splats creados con otras herramientas.",
          "El Gaussian Splatting representa una escena con muchas pequeñas manchas 3D de color que el entrenamiento ajusta a tus imágenes usando la GPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Los binarios oficiales de Windows salen del portal de pago; el resto compila el código.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "Opción": "Binario de Windows (de pago)",
            "Cómo conseguirlo": "[Portal LichtFeld](https://portal.lichtfeld.io/), desde $30 según la portada; un zip sin instalador"
          },
          {
            "Opción": "Código fuente (gratis)",
            "Cómo conseguirlo": "[Repositorio de GitHub](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3"
          },
          {
            "Opción": "Compilación",
            "Cómo conseguirlo": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "Opción": "Privacidad (portal)",
            "Cómo conseguirlo": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "Según el proyecto, no publica binarios en GitHub Releases; los archivos de modelos que hay allí son descargas para la aplicación. Los precios en tu país pueden variar según impuestos locales."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar LichtFeld Studio",
        "content": [
          "**Ruta de la compilación de pago para Windows; la gratuita es compilar con las [instrucciones de la wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki).**"
        ],
        "numberedItems": [
          "Comprueba tarjeta y controlador: RTX serie 20 o posterior, controlador NVIDIA 570 o posterior.",
          "Regístrate en el [LichtFeld Portal](https://portal.lichtfeld.io/) y compra la compilación de Windows.",
          "Descarga el zip y descomprímelo; no hay instalador.",
          "Ejecuta el .exe de la carpeta bin; en el primer arranque se compilan los kernels de GPU una vez.",
          "Suelta un vídeo en la app, o usa Import dataset para una carpeta COLMAP, y entrena.",
          "Limpia el resultado y elige File > Export."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Una tarjeta NVIDIA reciente es la condición imprescindible.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "GPU",
            "Qué dicen las fuentes": "NVIDIA GTX 16, RTX 20 o posterior para compilar; RTX 20 o posterior para el binario"
          },
          {
            "Elemento": "Controlador",
            "Qué dicen las fuentes": "NVIDIA 570 o superior (CUDA 12.8 o superior)"
          },
          {
            "Elemento": "Memoria de vídeo",
            "Qué dicen las fuentes": "Sin mínimo fijo; la portada recomienda 8 GB o más"
          },
          {
            "Elemento": "Sistema",
            "Qué dicen las fuentes": "Windows y Linux"
          },
          {
            "Elemento": "Compilación",
            "Qué dicen las fuentes": "CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ o Visual Studio 2022"
          }
        ],
        "note": "Las preguntas frecuentes de la wiki dicen que no admite varias GPU y que un entrenamiento muy lento suele indicar memoria de vídeo llena."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "columns": [
          "Tarea",
          "Modelo",
          "Cuándo se descarga"
        ],
        "rows": [
          {
            "Tarea": "Mapas de profundidad y normales",
            "Modelo": "Depth Anything 3",
            "Cuándo se descarga": "Primer uso"
          },
          {
            "Tarea": "Objetivos desconocidos",
            "Modelo": "AnyCalib",
            "Cuándo se descarga": "Primer uso"
          },
          {
            "Tarea": "Máscaras de vídeo",
            "Modelo": "SAM 2.1",
            "Cuándo se descarga": "Se usa en Capture"
          }
        ],
        "note": "Según el proyecto se ejecutan en tu GPU. Las [notas de versión](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) indican Apache-2.0 para Depth Anything 3 y AnyCalib; revisa otros pesos antes de un uso comercial."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describe el proyecto",
        "items": [
          "**Del vídeo a la escena.** La 0.5.5 añade seguimiento de cámara desde vídeo, sin necesitar COLMAP en ese recorrido.",
          "**Editor de splats.** Ocho herramientas de selección, limpieza de elementos flotantes, recorte y alineación, con deshacer.",
          "**Máscaras.** Personas u objetos enmascarados a lo largo de un clip, también escribiendo qué buscar.",
          "**Formatos.** Importa y exporta PLY, SOG, SPZ, GLB, USD y más, además de un visor HTML independiente.",
          "**Automatización.** Plugins en Python y un servidor MCP permiten que scripts o agentes de IA controlen la aplicación."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Del vídeo del móvil a la escena.** Graba rodeando un objeto quieto, suelta el clip en la app y entrena ([web](https://lichtfeld.io)).",
          "**Limpiar un splat antiguo.** Abre un PLY, SOG o SPZ, pinta los splats sobrantes, pulsa Supr y exporta ([guía del editor](https://lichtfeld.io/gaussian-splat-editor/)).",
          "**Línea de comandos.** La wiki muestra `LichtFeld-Studio -d data/garden -o output/garden` para entrenar sin interfaz."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Meter fotos distorsionadas en un conjunto COLMAP.** Las [preguntas frecuentes de la wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions) lo citan como causa de escenas que «explotan».",
          "**Llenar la memoria de vídeo.** Las mismas preguntas frecuentes dicen que un entrenamiento muy lento suele deberse a eso; usa menos gaussianas o imágenes menores.",
          "**Buscar un instalador.** La descarga de Windows es un zip que se descomprime y se ejecuta.",
          "**Esperar resultados idénticos al actualizar.** Según las [notas 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5), el entrenamiento MRNF da ahora modelos distintos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La reconstrucción se ejecuta en tu GPU, según el proyecto.** Los pesos de modelos como Depth Anything 3 se descargan en el primer uso y se comprueban con un hash.",
          "Las subidas opcionales, por ejemplo a la galería en línea o a SuperSplat, envían las escenas terminadas a esos servicios. Según su política, el portal trata datos de cuenta, pago y descarga, incluidas direcciones IP."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes tienen una NVIDIA,** capturan lugares u objetos y quieren una herramienta desde el material hasta la exportación.",
          "**Investigadores y creadores de plugins** que buscan código abierto y scripts.",
          "**No es para usuarios de Mac ni de gráficas AMD o Intel.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Modly](/es/power-local-llm/modly-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia principal": "Genera mallas desde una imagen o un texto, no escenas a partir de grabaciones"
          },
          {
            "App": "[CozyClay](/es/power-local-llm/cozyclay-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Licencia": "AGPL-3.0",
            "Diferencia principal": "Previsualización 3D para planear tomas, no reconstrucción"
          },
          {
            "App": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "GPL 3.0",
            "Diferencia principal": "Flujos de generación por nodos, otra tarea"
          }
        ],
        "note": "Resuelven necesidades cercanas: Modly para una malla a partir de una imagen, CozyClay para planificar planos de cámara."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo editar splats hechos con otra herramienta?",
            "a": "Sí, según el proyecto: se abren archivos PLY, SOG o SPZ de otras apps, se limpian y se exportan."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "No se menciona versión para Mac ni soporte de GPU Apple; se exige una tarjeta NVIDIA."
          },
          {
            "q": "¿Necesito COLMAP?",
            "a": "Para vídeo ya no desde la 0.5.5, según la nota de lanzamiento; los conjuntos COLMAP se siguen aceptando."
          },
          {
            "q": "¿Dónde informo de errores?",
            "a": "En GitHub o Discord; los miembros de pago también pueden usar el portal, que publica los informes de la app como incidencias públicas en GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LichtFeld Studio es una opción en desarrollo activo para quien tiene una NVIDIA y quiere entrenar y limpiar Gaussian splats en local. Decide primero si compilarás o pagarás el binario de Windows y comprueba tu GPU en cualquier caso."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io), la [nota de la 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) y la [guía del editor](https://lichtfeld.io/gaussian-splat-editor/), consultadas el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/MrNeRF/LichtFeld-Studio) y [versión 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).",
          "[Portal LichtFeld](https://portal.lichtfeld.io/) con sus [condiciones](https://portal.lichtfeld.io/terms/) y [política de privacidad](https://portal.lichtfeld.io/privacy/).",
          "[Preguntas frecuentes de la wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Modly](/es/power-local-llm/modly-review) — generación de imagen a 3D en local.",
          "[Análisis de CozyClay](/es/power-local-llm/cozyclay-review) — previsualización 3D de código abierto.",
          "[Análisis de ComfyUI](/es/power-local-llm/comfyui-review) — generación local por nodos.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "LichtFeld Studio Review: do vídeo a Gaussian splats",
    "seoTitle": "LichtFeld Studio Review: do vídeo a Gaussian splats",
    "intro": "[LichtFeld Studio](https://lichtfeld.io) é um aplicativo de desktop de código aberto para 3D Gaussian Splatting: transforma fotos ou vídeo em cenas 3D e as edita na sua própria GPU NVIDIA. Esta análise se baseia no site oficial, no portal de download e no repositório do GitHub.",
    "metaDescription": "Solte um vídeo no LichtFeld Studio: ele rastreia a câmera e treina uma cena 3D editável na sua GPU NVIDIA. O código-fonte é livre.",
    "twitterDescription": "Solte um vídeo no LichtFeld Studio: ele rastreia a câmera e treina uma cena 3D editável na sua GPU NVIDIA. O código-fonte é livre.",
    "audience": "Fotógrafos, pesquisadores e artistas 3D que querem saber o hardware exigido, o que é gratuito ou pago e quais modelos de IA rodam localmente.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise LichtFeld Studio",
    "targetKeywords": [
      "lichtfeld studio análise",
      "lichtfeld studio baixar",
      "software gaussian splatting local",
      "lichtfeld studio requisitos"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**Com o LichtFeld Studio, você solta um vídeo e obtém uma cena 3D em Gaussian splats editável, calculada na sua própria GPU NVIDIA; segundo o projeto, o rastreamento de câmera é integrado desde a versão 0.5.5.** **O código-fonte é livre, a build pronta para Windows é paga e é preciso uma placa de vídeo NVIDIA.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O LichtFeld Studio é gratuito?",
        "answer": "Segundo o projeto, você solta no LichtFeld Studio o vídeo de um objeto parado e o app rastreia a câmera e monta a cena. O código-fonte é livre sob GPLv3 para Windows e Linux; a build pronta para Windows é uma compra única a partir de US$ 30.",
        "bullets": [
          "Segundo o portal, a compra única inclui todas as atualizações v0.5.x.",
          "Placas AMD, Intel e GTX série 10 não são suportadas.",
          "Treino e edição rodam na sua GPU, segundo o projeto."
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
        "label": "O que é o LichtFeld Studio?",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o LichtFeld Studio",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos descritos pelo projeto",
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O LichtFeld Studio é um aplicativo em C++ e CUDA sob GPL que reconstrói cenas 3D como Gaussian splats a partir de fotos ou vídeo e edita arquivos splat."
          },
          {
            "type": "plain-terms",
            "text": "Você filma ou fotografa um lugar ou objeto, o programa descobre onde a câmera estava e monta uma cena 3D que dá para limpar, ver e exportar."
          }
        ],
        "items": [
          "Versão: 0.5.5, lançada em 23 de dezembro de 2026, portanto não cabe aviso de projeto parado.",
          "Modelos locais: Depth Anything 3 para profundidade, AnyCalib para lentes desconhecidas e SAM 2.1 para máscaras de vídeo e busca de objetos por texto.",
          "Preço: código gratuito; binários oficiais para Windows pagos.",
          "Vendedor: os termos do portal indicam uma empresa individual em Basileia, na Suíça."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia no site, no portal, no repositório e nas notas de versão do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Confira a placa de vídeo:** NVIDIA com capacidade de computação 7.5 ou mais e driver 570 ou mais; o binário para Windows exige RTX 20 ou mais nova.",
          "**O que você paga:** os [termos do portal](https://portal.lichtfeld.io/terms/) dizem que pagamentos por acesso ativado não são reembolsáveis, salvo quando a lei obriga.",
          "**Vindo da 0.5.4:** as [notas da versão](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) avisam que os resultados de treino mudam e que novos modelos são baixados no primeiro uso.",
          "**Quando outra opção serve melhor:** [Modly](/pt/power-local-llm/modly-review) para gerar uma malha 3D de uma imagem ou texto em vez de capturar uma cena.",
          "**O que esta página acrescenta:** o que é grátis ou pago, os limites de GPU e os downloads de modelos num só lugar."
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "O que é o LichtFeld Studio?",
        "content": [
          "**O LichtFeld Studio junta treino, visualizador em tempo real, editor de splats e exportação num programa nativo.** Ele treina com conjuntos COLMAP, vídeo, material 360° e capturas LiDAR da Tersus, e abre splats feitos em outras ferramentas.",
          "O Gaussian Splatting representa uma cena com muitas pequenas manchas 3D coloridas que o treino ajusta às suas imagens usando a GPU."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Os binários oficiais para Windows vêm do portal pago; os demais compilam o código.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "Opção": "Binário Windows (pago)",
            "Como obter": "[Portal LichtFeld](https://portal.lichtfeld.io/), a partir de US$ 30 segundo a página inicial; zip sem instalador"
          },
          {
            "Opção": "Código-fonte (grátis)",
            "Como obter": "[Repositório no GitHub](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3"
          },
          {
            "Opção": "Compilação",
            "Como obter": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "Opção": "Privacidade (portal)",
            "Como obter": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "Segundo o projeto, não há binários no GitHub Releases; os arquivos de modelos lá são downloads para o aplicativo. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o LichtFeld Studio",
        "content": [
          "**Caminho da build paga para Windows; o gratuito é compilar pelas [instruções da wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki).**"
        ],
        "numberedItems": [
          "Confira placa e driver: RTX série 20 ou mais nova, driver NVIDIA 570 ou mais novo.",
          "Cadastre-se no [LichtFeld Portal](https://portal.lichtfeld.io/) e compre a build para Windows.",
          "Baixe o zip e descompacte; não há instalador.",
          "Execute o .exe da pasta bin; na primeira execução os kernels de GPU são compilados uma vez.",
          "Solte um vídeo no app, ou use Import dataset para uma pasta COLMAP, e treine.",
          "Limpe o resultado e escolha File > Export."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Uma placa NVIDIA recente é a condição obrigatória.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "GPU",
            "O que dizem as fontes": "NVIDIA GTX 16, RTX 20 ou mais nova para compilar; RTX 20 ou mais nova para o binário"
          },
          {
            "Item": "Driver",
            "O que dizem as fontes": "NVIDIA 570 ou superior (CUDA 12.8 ou superior)"
          },
          {
            "Item": "Memória de vídeo",
            "O que dizem as fontes": "Sem mínimo fixo; a página inicial recomenda 8 GB ou mais"
          },
          {
            "Item": "Sistema",
            "O que dizem as fontes": "Windows e Linux"
          },
          {
            "Item": "Compilação",
            "O que dizem as fontes": "CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ ou Visual Studio 2022"
          }
        ],
        "note": "O FAQ da wiki diz que várias GPUs não são suportadas e que treino muito lento costuma indicar memória de vídeo cheia."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "columns": [
          "Tarefa",
          "Modelo",
          "Quando é baixado"
        ],
        "rows": [
          {
            "Tarefa": "Mapas de profundidade e normais",
            "Modelo": "Depth Anything 3",
            "Quando é baixado": "Primeiro uso"
          },
          {
            "Tarefa": "Lentes desconhecidas",
            "Modelo": "AnyCalib",
            "Quando é baixado": "Primeiro uso"
          },
          {
            "Tarefa": "Máscaras de vídeo",
            "Modelo": "SAM 2.1",
            "Quando é baixado": "Usado em Capture"
          }
        ],
        "note": "Segundo o projeto, rodam na sua GPU. As [notas de versão](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) indicam Apache-2.0 para Depth Anything 3 e AnyCalib; confira outros pesos antes de uso comercial."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo projeto",
        "items": [
          "**Do vídeo à cena.** A 0.5.5 adiciona rastreamento de câmera a partir de vídeo, sem precisar de COLMAP nesse caminho.",
          "**Editor de splats.** Oito ferramentas de seleção, limpeza de artefatos flutuantes, recorte e alinhamento, com desfazer.",
          "**Máscaras.** Pessoas ou objetos mascarados ao longo de um clipe, também digitando o que procurar.",
          "**Formatos.** Importa e exporta PLY, SOG, SPZ, GLB, USD e outros, além de um visualizador HTML independente.",
          "**Automação.** Plugins Python e um servidor MCP permitem que scripts ou agentes de IA controlem o app."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Do vídeo do celular à cena.** Filme contornando um objeto parado, solte o clipe no app e treine ([site](https://lichtfeld.io)).",
          "**Limpar um splat antigo.** Abra um PLY, SOG ou SPZ, pinte os splats sobrando, aperte Delete e exporte ([guia do editor](https://lichtfeld.io/gaussian-splat-editor/)).",
          "**Linha de comando.** A wiki mostra `LichtFeld-Studio -d data/garden -o output/garden` para treinar sem interface."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar fotos distorcidas em um conjunto COLMAP.** O [FAQ da wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions) cita isso como causa de cenas que “explodem”.",
          "**Encher a memória de vídeo.** O mesmo FAQ diz que treino muito lento costuma ter essa causa; use menos gaussianas ou imagens menores.",
          "**Procurar um instalador.** O download para Windows é um zip para descompactar e executar.",
          "**Esperar resultados idênticos após atualizar.** Segundo as [notas 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5), o treino MRNF agora gera modelos diferentes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A reconstrução roda na sua GPU, segundo o projeto.** Pesos de modelos como o Depth Anything 3 são baixados no primeiro uso e conferidos por hash.",
          "Envios opcionais, por exemplo para a galeria on-line ou o SuperSplat, mandam as cenas prontas para esses serviços. Segundo a política, o portal trata dados de conta, pagamento e download, inclusive endereços IP."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Donos de placas NVIDIA** que capturam lugares ou objetos e querem uma ferramenta do material à exportação.",
          "**Pesquisadores e autores de plugins** que querem código aberto e scripts.",
          "**Não é para usuários de Mac ou de gráficos AMD ou Intel.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Modly](/pt/power-local-llm/modly-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Gera malhas de uma imagem ou texto, não cenas a partir de filmagens"
          },
          {
            "App": "[CozyClay](/pt/power-local-llm/cozyclay-review)",
            "Plataformas": "Mac, Windows, Linux, Web",
            "Licença": "AGPL-3.0",
            "Principal diferença": "Pré-visualização 3D para planejar tomadas, sem reconstrução"
          },
          {
            "App": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "GPL 3.0",
            "Principal diferença": "Fluxos de geração por nós, outra tarefa"
          }
        ],
        "note": "Resolvem necessidades vizinhas: Modly para uma malha a partir de uma imagem, CozyClay para planejar enquadramentos."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso editar splats feitos em outra ferramenta?",
            "a": "Sim, segundo o projeto: abra arquivos PLY, SOG ou SPZ de outros apps, limpe e exporte."
          },
          {
            "q": "Roda no Mac?",
            "a": "Não há versão para Mac nem suporte a GPU Apple citado; é exigida uma placa NVIDIA."
          },
          {
            "q": "Preciso do COLMAP?",
            "a": "Para vídeo não mais desde a 0.5.5, segundo o anúncio; conjuntos COLMAP continuam aceitos."
          },
          {
            "q": "Onde relato erros?",
            "a": "No GitHub ou Discord; membros pagantes também podem usar o portal, que publica relatos do app como issues públicas no GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LichtFeld Studio é uma opção em desenvolvimento ativo para quem tem placa NVIDIA e quer treinar e limpar Gaussian splats localmente. Decida primeiro se vai compilar ou pagar pelo binário de Windows e confira sua GPU nos dois casos."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io), o [anúncio da 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) e o [guia do editor](https://lichtfeld.io/gaussian-splat-editor/), lidos em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/MrNeRF/LichtFeld-Studio) e [versão 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).",
          "[Portal LichtFeld](https://portal.lichtfeld.io/) com [termos](https://portal.lichtfeld.io/terms/) e [política de privacidade](https://portal.lichtfeld.io/privacy/).",
          "[FAQ da wiki](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Modly](/pt/power-local-llm/modly-review) — geração local de imagem para 3D.",
          "[Análise do CozyClay](/pt/power-local-llm/cozyclay-review) — pré-visualização 3D de código aberto.",
          "[Análise do ComfyUI](/pt/power-local-llm/comfyui-review) — geração local por nós.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "LichtFeld Studioレビュー：動画を3Dスプラットに",
    "seoTitle": "LichtFeld Studioレビュー：動画を3Dスプラットに",
    "intro": "[LichtFeld Studio](https://lichtfeld.io)は3D Gaussian Splatting向けのオープンソースのデスクトップアプリで、写真や動画を3Dシーンにし、自分のNVIDIA GPUで編集します。このレビューは公式サイト、ダウンロードポータル、GitHubリポジトリに基づきます。",
    "metaDescription": "LichtFeld Studioに動画を入れると、カメラを追跡して自分のNVIDIA GPUで編集可能な3D Gaussian Splatシーンを学習。ソースコードは無料です。",
    "twitterDescription": "LichtFeld Studioに動画を入れると、カメラを追跡して自分のNVIDIA GPUで編集可能な3D Gaussian Splatシーンを学習。ソースコードは無料です。",
    "audience": "必要なハードウェア、無料と有料の範囲、手元で動くAIモデルを知りたい写真家、研究者、3Dアーティスト向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LichtFeld Studio レビュー",
    "targetKeywords": [
      "lichtfeld studio レビュー",
      "lichtfeld studio ダウンロード",
      "gaussian splatting ソフト ローカル",
      "lichtfeld studio 必要環境"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**LichtFeld Studioは、動画を読み込むだけで、自分のNVIDIA GPU上で編集可能な3D Gaussian Splatシーンを作れます。プロジェクトによれば、カメラ追跡はバージョン0.5.5から内蔵されています。** **ソースコードは無料で、すぐ使えるWindowsビルドは有料ダウンロードです。NVIDIAのグラフィックスカードが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "LichtFeld Studioは無料ですか。",
        "answer": "プロジェクトによれば、静止した被写体の動画をLichtFeld Studioに入れると、カメラを追跡してシーンを構築します。ソースコードはGPLv3で無料（Windows・Linux）、すぐ使えるWindowsビルドは30ドルからの買い切りです。",
        "bullets": [
          "ポータルによれば、一度の購入でv0.5.x系の更新がすべて含まれます。",
          "AMD、Intel、GTX 10シリーズのGPUは非対応です。",
          "学習と編集は自分のGPUで実行されます（プロジェクトの説明）。"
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
        "label": "導入前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "LichtFeld Studioとは",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "LichtFeld Studioの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "プロジェクトが説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
        "label": "ほかの選択肢",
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
            "text": "LichtFeld Studioは、写真や動画からGaussian Splatの3Dシーンを再構成し、splatファイルを編集するGPLライセンスのC++・CUDAアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "場所や物を撮影すると、ソフトがカメラ位置を推定して3Dシーンを作り、掃除して確認し、書き出せます。"
          }
        ],
        "items": [
          "バージョン：0.5.5（2026年12月23日公開）。更新停止の警告は不要です。",
          "ローカルモデル：深度にDepth Anything 3、未知のレンズにAnyCalib、動画マスクと文字による物体検索にSAM 2.1など。",
          "料金：ソースは無料、公式Windows版は有料。",
          "販売者：ポータル規約はスイス・バーゼルの個人事業を記載しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューはプロジェクトの公式サイト、ポータル、リポジトリ、リリースノートに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "導入前の確認",
        "items": [
          "**GPUを確認：**NVIDIAのCompute Capability 7.5以上とドライバー570以上が必要です。配布版のWindowsビルドはRTX 20世代以降が条件です。",
          "**支払いの扱い：**[ポータル規約](https://portal.lichtfeld.io/terms/)は、有効化されたアクセスの支払いは強行法規で定める場合を除き返金しないとしています。",
          "**0.5.4からの更新：**[リリースノート](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)は学習結果が変わることと、初回利用時に新モデルを取得することを案内しています。",
          "**別の製品が合う場合：**撮影ではなく画像1枚や文章から3Dメッシュを作るなら[Modly](/ja/power-local-llm/modly-review)。",
          "**このページの付加価値：**無料と有料の区別、GPUの制限、モデル取得を一か所にまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "LichtFeld Studioとは",
        "content": [
          "**LichtFeld Studioは学習、リアルタイム表示、splat編集、書き出しを1つのネイティブアプリにまとめています。** COLMAPデータ、動画、360°映像、TersusのLiDAR計測から学習でき、他のツールで作ったsplatも開けます。",
          "Gaussian Splattingはシーンを多数の小さな色付き3D点の広がりで表し、学習でGPUを使って画像に合わせます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**公式Windows版は有料ポータルから入手し、それ以外はソースからビルドします。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手先": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "項目": "Windows版（有料）",
            "入手先": "[LichtFeld Portal](https://portal.lichtfeld.io/)。トップページでは$30から。zipでインストーラーなし"
          },
          {
            "項目": "ソースコード（無料）",
            "入手先": "[GitHubリポジトリ](https://github.com/MrNeRF/LichtFeld-Studio)、GPLv3"
          },
          {
            "項目": "ビルド手順",
            "入手先": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "項目": "プライバシー（ポータル）",
            "入手先": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "プロジェクトによればGitHub Releasesではアプリ本体を配布していません。置かれているモデルファイルはアプリ用のダウンロードです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "setup": {
        "id": "setup",
        "title": "LichtFeld Studioの導入手順",
        "content": [
          "**有料のWindowsビルドの手順です。無料で使う場合は[Wikiの手順](https://github.com/MrNeRF/LichtFeld-Studio/wiki)でソースからビルドします。**"
        ],
        "numberedItems": [
          "GPUとドライバーを確認します。RTX 20シリーズ以降、NVIDIAドライバー570以降が必要です。",
          "[LichtFeld Portal](https://portal.lichtfeld.io/)に登録し、Windowsビルドを購入します。",
          "zipをダウンロードして展開します。インストーラーはありません。",
          "binフォルダーの.exeを実行します。初回起動時にGPUカーネルが一度コンパイルされます。",
          "動画をアプリにドロップするか、COLMAPフォルダーはImport datasetで読み込み、学習します。",
          "結果を整え、File > Exportを選びます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**新しめのNVIDIA GPUが必須条件です。**"
        ],
        "columns": [
          "項目",
          "資料の記載"
        ],
        "rows": [
          {
            "項目": "GPU",
            "資料の記載": "ソースからはNVIDIA GTX 16、RTX 20以降。配布版はRTX 20以降"
          },
          {
            "項目": "ドライバー",
            "資料の記載": "NVIDIA 570以上（CUDA 12.8以上）"
          },
          {
            "項目": "ビデオメモリ",
            "資料の記載": "固定の下限なし。トップページは8GB以上を推奨"
          },
          {
            "項目": "OS",
            "資料の記載": "WindowsとLinux"
          },
          {
            "項目": "ソースビルド",
            "資料の記載": "CUDA Toolkit 12.8+、CMake 3.30+、vcpkg、GCC 14+またはVisual Studio 2022"
          }
        ],
        "note": "WikiのFAQは複数GPUに非対応とし、学習が極端に遅い場合はビデオメモリ不足が多いと説明しています。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル",
        "columns": [
          "用途",
          "モデル",
          "取得タイミング"
        ],
        "rows": [
          {
            "用途": "深度・法線マップ",
            "モデル": "Depth Anything 3",
            "取得タイミング": "初回使用時"
          },
          {
            "用途": "不明なレンズ",
            "モデル": "AnyCalib",
            "取得タイミング": "初回使用時"
          },
          {
            "用途": "動画のマスク",
            "モデル": "SAM 2.1",
            "取得タイミング": "Captureで使用"
          }
        ],
        "note": "プロジェクトによれば自分のGPUで動作します。[リリースノート](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)ではDepth Anything 3とAnyCalibはApache-2.0です。ほかの重みは商用利用前に確認してください。"
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが説明する機能",
        "items": [
          "**動画からシーンへ。** 0.5.5で動画からのカメラ追跡が加わり、この手順ではCOLMAPが不要です。",
          "**splatエディター。** 8種類の選択ツール、浮遊ノイズの除去、切り抜き、位置合わせ、取り消しに対応します。",
          "**マスク。** 人物や物体をクリップ全体でマスクでき、探したいものを文字で指定することもできます。",
          "**形式。** PLY、SOG、SPZ、GLB、USDなどの読み書きと、単体のHTMLビューアー出力。",
          "**自動化。** PythonプラグインとMCPサーバーで、スクリプトやAIエージェントから操作できます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**スマホ動画からシーンへ。** 静止した物の周りを歩きながら撮影し、クリップをアプリに入れて学習します（[公式サイト](https://lichtfeld.io)）。",
          "**古いスプラットの掃除。** PLY、SOG、SPZを開き、不要なスプラットをブラシで選んでDeleteを押し、書き出します（[エディターガイド](https://lichtfeld.io/gaussian-splat-editor/)）。",
          "**コマンドライン。** Wikiには画面なしで学習する `LichtFeld-Studio -d data/garden -o output/garden` が載っています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**歪みのある写真をCOLMAPデータに使う。** [WikiのFAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)はシーンが「爆発」する原因に挙げています。",
          "**ビデオメモリを使い切る。** 同FAQによれば、極端に遅い学習の多くはこれが原因です。ガウシアン数や画像サイズを減らします。",
          "**インストーラーを探す。** Windows版は展開して実行するzipです。",
          "**更新後も同じ結果を期待する。** [0.5.5のノート](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)によれば、MRNF学習の結果は変わります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによれば再構成は自分のGPUで実行されます。** Depth Anything 3などのモデルは初回に取得し、ハッシュで確認します。",
          "オンラインギャラリーやSuperSplatへの任意のアップロードは、完成シーンをそのサービスに送ります。ポータルはポリシーによれば、アカウント、支払い、ダウンロードの情報（IPアドレスを含む）を扱います。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**NVIDIA GPUを持ち、**場所や物を撮影して書き出しまで1つで済ませたい人。",
          "**公開コードとスクリプトを使いたい**研究者やプラグイン開発者。",
          "**Mac、AMD、Intelのグラフィックを使う人には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ほかの選択肢",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Modly](/ja/power-local-llm/modly-review)",
            "対応環境": "Mac、Windows、Linux",
            "ライセンス": "MIT",
            "主な違い": "画像1枚や文章からメッシュを生成し、撮影からの再構成はしない"
          },
          {
            "アプリ": "[CozyClay](/ja/power-local-llm/cozyclay-review)",
            "対応環境": "Mac、Windows、Linux、Web",
            "ライセンス": "AGPL-3.0",
            "主な違い": "カット設計用の3Dプリビズで、再構成ではない"
          },
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応環境": "Mac、Windows、Linux",
            "ライセンス": "GPL 3.0",
            "主な違い": "ノード型の生成ワークフローで用途が異なる"
          }
        ],
        "note": "隣接する用途の製品です。画像1枚からメッシュを作るならModly、カメラ構図の検討ならCozyClayです。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "他のツールで作ったsplatを編集できますか。",
            "a": "はい。プロジェクトによればPLY、SOG、SPZを開き、不要部分を消して書き出せます。"
          },
          {
            "q": "Macで動きますか。",
            "a": "Mac版やApple GPUへの対応は記載がなく、NVIDIA GPUが必要です。"
          },
          {
            "q": "COLMAPは必要ですか。",
            "a": "リリース記事によれば、動画入力では0.5.5から不要です。COLMAPデータも引き続き使えます。"
          },
          {
            "q": "不具合はどこに報告しますか。",
            "a": "GitHubかDiscordです。有料会員はポータルからも送れ、アプリに関する報告は公開のGitHub issueになります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "LichtFeld Studioは、NVIDIA GPUを持ちGaussian Splatを手元で学習・整理したい人向けの、活発に開発されている選択肢です。自分でビルドするかWindows版を買うかを決め、どちらでもまずGPUを確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io)、[0.5.5の公開記事](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/)、[エディター案内](https://lichtfeld.io/gaussian-splat-editor/)（2026年12月25日閲覧）。",
          "[GitHubリポジトリ](https://github.com/MrNeRF/LichtFeld-Studio)と[リリース0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)。",
          "[LichtFeld Portal](https://portal.lichtfeld.io/)の[利用規約](https://portal.lichtfeld.io/terms/)と[プライバシーポリシー](https://portal.lichtfeld.io/privacy/)。",
          "[WikiのFAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Modlyレビュー](/ja/power-local-llm/modly-review) — 手元で画像から3Dを生成。",
          "[CozyClayレビュー](/ja/power-local-llm/cozyclay-review) — オープンソースの3Dプリビズ。",
          "[ComfyUIレビュー](/ja/power-local-llm/comfyui-review) — ノード型のローカル生成。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "LichtFeld Studio 评测：视频变三维高斯泼溅",
    "seoTitle": "LichtFeld Studio 评测：视频变三维高斯泼溅",
    "intro": "[LichtFeld Studio](https://lichtfeld.io) 是一款开源的 3D Gaussian Splatting 桌面软件：把照片或视频变成三维场景，并在你自己的 NVIDIA 显卡上编辑。本评测依据官网、下载门户和 GitHub 仓库撰写。",
    "metaDescription": "把视频拖入 LichtFeld Studio：它跟踪相机，在你的 NVIDIA 显卡上训练出可编辑的三维高斯泼溅场景。源代码免费。",
    "twitterDescription": "把视频拖入 LichtFeld Studio：它跟踪相机，在你的 NVIDIA 显卡上训练出可编辑的三维高斯泼溅场景。源代码免费。",
    "audience": "想了解硬件要求、哪些免费哪些收费、哪些 AI 模型在本地运行的摄影师、研究者和三维创作者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LichtFeld Studio 评测",
    "targetKeywords": [
      "lichtfeld studio 评测",
      "lichtfeld studio 下载",
      "本地 gaussian splatting 软件",
      "lichtfeld studio 配置要求"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**用 LichtFeld Studio，拖入一段视频即可在自己的 NVIDIA 显卡上得到可编辑的三维高斯泼溅场景；据项目介绍，0.5.5 版起内置相机跟踪。** **源代码免费，现成的 Windows 构建版为付费下载，并且需要 NVIDIA 显卡。**",
    "quickAnswerTop": {
      "zh": {
        "question": "LichtFeld Studio 免费吗？",
        "answer": "据项目介绍，把静止物体的视频拖入 LichtFeld Studio，它会跟踪相机并构建场景。源代码按 GPLv3 免费（Windows 和 Linux）；现成的 Windows 版本为一次性购买，30 美元起。",
        "bullets": [
          "据门户介绍，一次购买包含所有 v0.5.x 更新。",
          "不支持 AMD、Intel 和 GTX 10 系显卡。",
          "据项目介绍，训练和编辑在你的显卡上进行。"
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
        "label": "LichtFeld Studio 是什么？",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 LichtFeld Studio",
        "anchor": "setup"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型",
        "anchor": "local-models"
      },
      {
        "label": "项目介绍的功能",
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "其他选择",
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
            "text": "LichtFeld Studio 是采用 GPL 许可证的 C++ 与 CUDA 应用，能从照片或视频重建 Gaussian Splat 三维场景，并编辑 splat 文件。"
          },
          {
            "type": "plain-terms",
            "text": "你拍摄一个地点或物体，软件推算相机位置并生成三维场景，然后可以清理、查看和导出。"
          }
        ],
        "items": [
          "版本：0.5.5，2026 年 12 月 23 日发布，因此无需停更提示。",
          "本地模型：Depth Anything 3 用于深度，AnyCalib 用于未知镜头，SAM 2.1 用于视频蒙版与按文字查找物体。",
          "价格：源码免费；官方 Windows 成品收费。",
          "销售方：门户条款列明为瑞士巴塞尔的个体企业。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实测：本评测依据项目官网、门户、仓库和发布说明。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**先查显卡：**需要计算能力 7.5 及以上的 NVIDIA 显卡和 570 及以上驱动；现成的 Windows 版本要求 RTX 20 系列或更新。",
          "**了解付费条款：**[门户条款](https://portal.lichtfeld.io/terms/)称，除强制性法律另有规定外，已开通访问权限的款项不予退还。",
          "**从 0.5.4 升级：**[版本说明](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)提醒训练结果会变化，首次使用时会下载新模型。",
          "**何时选别的：**如果想由单张图片或文字生成三维网格而非重建实景，可选 [Modly](/zh/power-local-llm/modly-review)。",
          "**本页补充：**把免费与收费的区别、显卡限制和模型下载集中说明。"
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "LichtFeld Studio 是什么？",
        "content": [
          "**LichtFeld Studio 把训练、实时查看器、splat 编辑器和导出整合在一个原生程序里。** 它可用 COLMAP 数据集、视频、360° 素材和 Tersus LiDAR 采集进行训练，也能打开其他工具生成的 splat 文件。",
          "Gaussian Splatting 用大量带颜色的小型三维高斯体表示场景，训练时在显卡上让它们贴合你的图像。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**官方 Windows 成品来自付费门户；其他情况需从源码编译。**"
        ],
        "columns": [
          "项目",
          "获取途径"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取途径": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "项目": "Windows 成品（收费）",
            "获取途径": "[LichtFeld 门户](https://portal.lichtfeld.io/)，首页标示 $30 起；zip 包，无安装程序"
          },
          {
            "项目": "源代码（免费）",
            "获取途径": "[GitHub 仓库](https://github.com/MrNeRF/LichtFeld-Studio)，GPLv3"
          },
          {
            "项目": "编译说明",
            "获取途径": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "项目": "隐私政策（门户）",
            "获取途径": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "项目称 GitHub Releases 不发布程序成品；那里的模型文件是供应用下载的资源。价格以美元计。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 LichtFeld Studio",
        "content": [
          "**以下为付费 Windows 构建版的步骤；免费方式是按 [Wiki 说明](https://github.com/MrNeRF/LichtFeld-Studio/wiki)从源码编译。**"
        ],
        "numberedItems": [
          "确认显卡和驱动：RTX 20 系或更新，NVIDIA 驱动 570 或更高。",
          "在 [LichtFeld Portal](https://portal.lichtfeld.io/) 注册并购买 Windows 版本。",
          "下载 zip 并解压；没有安装程序。",
          "运行 bin 文件夹中的 .exe；首次启动时会编译一次 GPU 内核。",
          "把视频拖入程序，或用 Import dataset 导入 COLMAP 文件夹，然后训练。",
          "清理结果后选择 File > Export。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**一张较新的 NVIDIA 显卡是硬性条件。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "显卡",
            "资料说明": "源码编译需 NVIDIA GTX 16、RTX 20 或更新；现成版本需 RTX 20 或更新"
          },
          {
            "项目": "驱动",
            "资料说明": "NVIDIA 570 及以上（CUDA 12.8 及以上）"
          },
          {
            "项目": "显存",
            "资料说明": "无固定下限；首页建议 8 GB 以上"
          },
          {
            "项目": "系统",
            "资料说明": "Windows 和 Linux"
          },
          {
            "项目": "源码编译",
            "资料说明": "CUDA Toolkit 12.8+、CMake 3.30+、vcpkg、GCC 14+ 或 Visual Studio 2022"
          }
        ],
        "note": "Wiki 常见问题称不支持多显卡，训练极慢通常意味着显存已满。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型",
        "columns": [
          "任务",
          "模型",
          "下载时机"
        ],
        "rows": [
          {
            "任务": "深度图与法线图",
            "模型": "Depth Anything 3",
            "下载时机": "首次使用"
          },
          {
            "任务": "未知镜头",
            "模型": "AnyCalib",
            "下载时机": "首次使用"
          },
          {
            "任务": "视频蒙版",
            "模型": "SAM 2.1",
            "下载时机": "在 Capture 中使用"
          }
        ],
        "note": "据项目介绍它们在你的显卡上运行。[发布说明](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)称 Depth Anything 3 和 AnyCalib 采用 Apache-2.0；商用前请核对其他权重的许可。"
      },
      "features": {
        "id": "key-features",
        "title": "项目介绍的功能",
        "items": [
          "**从视频到场景。** 0.5.5 加入基于视频的相机跟踪，这一流程不再需要 COLMAP。",
          "**splat 编辑器。** 八种选择工具、清理漂浮噪点、裁剪和对齐，支持撤销。",
          "**蒙版。** 可在整段素材中遮挡人物或物体，也可输入文字指定要找的对象。",
          "**格式。** 导入导出 PLY、SOG、SPZ、GLB、USD 等，并可生成独立 HTML 查看器。",
          "**自动化。** 通过 Python 插件和 MCP 服务器，脚本或 AI 智能体可控制应用。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**手机视频变场景。** 绕静止物体拍摄，把片段拖入程序后训练（[官网](https://lichtfeld.io)）。",
          "**清理旧的泼溅文件。** 打开 PLY、SOG 或 SPZ，涂选多余的点，按 Delete 后导出（[编辑器指南](https://lichtfeld.io/gaussian-splat-editor/)）。",
          "**命令行。** Wiki 给出无界面训练命令 `LichtFeld-Studio -d data/garden -o output/garden`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 COLMAP 数据集中使用畸变照片。** [Wiki 常见问题](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)把它列为场景“爆炸”的原因。",
          "**显存占满。** 同一常见问题称训练极慢多半由此引起；请减少高斯数量或缩小图片。",
          "**寻找安装程序。** Windows 下载是解压即用的 zip。",
          "**以为更新后结果不变。** [0.5.5 说明](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)称 MRNF 训练结果会有变化。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据项目介绍，重建在你自己的显卡上运行。** Depth Anything 3 等模型权重首次使用时下载，并用哈希校验。",
          "可选的上传（例如在线画廊或 SuperSplat）会把成品场景发送给相应服务。按其隐私政策，门户会处理账户、支付和下载数据，包括 IP 地址。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有 NVIDIA 显卡、**拍摄实景或物体并希望一套工具完成到导出的用户。",
          "**需要开源代码和脚本能力的**研究者与插件开发者。",
          "**不适合** Mac 或 AMD、Intel 显卡用户。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "其他选择",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Modly](/zh/power-local-llm/modly-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "MIT",
            "主要区别": "由单张图片或提示词生成网格，而非从实拍重建场景"
          },
          {
            "应用": "[CozyClay](/zh/power-local-llm/cozyclay-review)",
            "平台": "Mac、Windows、Linux、网页",
            "许可证": "AGPL-3.0",
            "主要区别": "用于规划镜头的三维预演，不做重建"
          },
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "GPL 3.0",
            "主要区别": "节点式生成流程，用途不同"
          }
        ],
        "note": "它们解决相邻问题：单张图片生成网格选 Modly，规划镜头选 CozyClay。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能编辑其他工具生成的 splat 吗？",
            "a": "可以。据项目介绍，能打开其他应用的 PLY、SOG 或 SPZ 文件，清理后导出。"
          },
          {
            "q": "能在 Mac 上运行吗？",
            "a": "未提及 Mac 版本或 Apple GPU 支持；要求是 NVIDIA 显卡。"
          },
          {
            "q": "还需要 COLMAP 吗？",
            "a": "据发布文章，视频输入自 0.5.5 起不再需要；仍接受 COLMAP 数据集。"
          },
          {
            "q": "在哪里反馈问题？",
            "a": "GitHub 或 Discord；付费会员也可通过门户提交，关于应用的报告会发布为公开的 GitHub issue。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对拥有 NVIDIA 显卡、想在本地训练和清理 Gaussian Splat 的用户，LichtFeld Studio 是一个开发活跃的选择。先决定自行编译还是购买 Windows 版本，两种情况都要先确认显卡。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io)、[0.5.5 发布文章](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/)和[编辑器指南](https://lichtfeld.io/gaussian-splat-editor/)，2026 年 12 月 25 日读取。",
          "[GitHub 仓库](https://github.com/MrNeRF/LichtFeld-Studio)和 [0.5.5 版本](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)。",
          "[LichtFeld 门户](https://portal.lichtfeld.io/)及其[条款](https://portal.lichtfeld.io/terms/)和[隐私政策](https://portal.lichtfeld.io/privacy/)。",
          "[Wiki 常见问题](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Modly 评测](/zh/power-local-llm/modly-review) — 本地图片生成三维。",
          "[CozyClay 评测](/zh/power-local-llm/cozyclay-review) — 开源三维预演。",
          "[ComfyUI 评测](/zh/power-local-llm/comfyui-review) — 节点式本地生成。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "مراجعة LichtFeld Studio: من الفيديو إلى Gaussian Splats",
    "seoTitle": "مراجعة LichtFeld Studio: من الفيديو إلى Gaussian Splats",
    "intro": "[LichtFeld Studio](https://lichtfeld.io) تطبيق مكتبي مفتوح المصدر لتقنية 3D Gaussian Splatting: يحوّل الصور أو الفيديو إلى مشاهد ثلاثية الأبعاد ويحررها على بطاقة NVIDIA الخاصة بك. تستند هذه المراجعة إلى الموقع الرسمي وبوابة التنزيل ومستودع GitHub.",
    "metaDescription": "أفلت فيديو في LichtFeld Studio: يتتبع الكاميرا ويدرّب مشهدًا ثلاثي الأبعاد قابلًا للتحرير على بطاقة NVIDIA لديك. الشيفرة مجانية.",
    "twitterDescription": "أفلت فيديو في LichtFeld Studio: يتتبع الكاميرا ويدرّب مشهدًا ثلاثي الأبعاد قابلًا للتحرير على بطاقة NVIDIA لديك. الشيفرة مجانية.",
    "audience": "المصورون والباحثون وفنانو الأبعاد الثلاثة الراغبون في معرفة العتاد المطلوب، وما هو مجاني وما هو مدفوع، ونماذج الذكاء الاصطناعي التي تعمل محلياً.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LichtFeld Studio",
    "targetKeywords": [
      "مراجعة lichtfeld studio",
      "تنزيل lichtfeld studio",
      "برنامج gaussian splatting محلي",
      "متطلبات lichtfeld studio"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**‏مع LichtFeld Studio تُفلت فيديو فتحصل على مشهد Gaussian splats ثلاثي الأبعاد قابل للتحرير يُحسب على بطاقة NVIDIA لديك؛ وبحسب المشروع فإن تتبع الكاميرا مدمج منذ الإصدار 0.5.5.** **الشيفرة المصدرية مجانية، وإصدار ويندوز الجاهز تنزيل مدفوع، وتلزم بطاقة رسوميات NVIDIA.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل LichtFeld Studio مجاني؟",
        "answer": "بحسب المشروع، تُفلت فيديو لجسم ثابت في LichtFeld Studio فيتتبع الكاميرا ويبني المشهد. الشيفرة مجانية برخصة GPLv3 على ويندوز ولينكس؛ وإصدار ويندوز الجاهز شراء لمرة واحدة ابتداءً من 30 دولارًا.",
        "bullets": [
          "بحسب البوابة، يشمل الشراء لمرة واحدة كل تحديثات v0.5.x.",
          "لا تُدعم بطاقات AMD وIntel وسلسلة GTX 10.",
          "يجري التدريب والتحرير على بطاقتك بحسب المشروع."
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
        "label": "ما هو LichtFeld Studio؟",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد LichtFeld Studio",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات كما يصفها المشروع",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "‏LichtFeld Studio تطبيق مكتوب بلغة C++ وتقنية CUDA برخصة GPL يعيد بناء مشاهد ثلاثية الأبعاد من الصور أو الفيديو ويحرر ملفات splat."
          },
          {
            "type": "plain-terms",
            "text": "تصوّر مكاناً أو جسماً، فيحدد البرنامج مواضع الكاميرا ويبني مشهداً ثلاثي الأبعاد يمكنك تنظيفه وعرضه وتصديره."
          }
        ],
        "items": [
          "الإصدار: 0.5.5، صدر في 23 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "النماذج المحلية: Depth Anything 3 للعمق، وAnyCalib للعدسات المجهولة، وSAM 2.1 لأقنعة الفيديو والبحث عن الأجسام بالنص.",
          "السعر: الشيفرة مجانية؛ وملفات Windows الرسمية مدفوعة.",
          "البائع: تذكر شروط البوابة منشأة فردية في بازل بسويسرا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: تستند هذه المراجعة إلى موقع المشروع وبوابته ومستودعه وملاحظات الإصدار."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تحقق من البطاقة:** يلزم عتاد NVIDIA بقدرة حوسبة 7.5 أو أحدث وتعريف 570 أو أحدث؛ وتتطلب نسخة Windows الجاهزة بطاقة RTX 20 أو أحدث.",
          "**ما الذي تدفع ثمنه:** تنص [شروط البوابة](https://portal.lichtfeld.io/terms/) على أن المدفوعات مقابل وصول مفعّل غير قابلة للاسترداد إلا إذا أوجب القانون الإلزامي غير ذلك.",
          "**الترقية من 0.5.4:** تحذر [ملاحظات الإصدار](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) من تغير نتائج التدريب وتنزيل نماذج جديدة عند أول استخدام.",
          "**متى يناسبك بديل:** اختر [Modly](/ar/power-local-llm/modly-review) إن أردت مجسماً من صورة واحدة أو وصف نصي بدلاً من مشهد مصوّر.",
          "**ما تضيفه هذه الصفحة:** الفرق بين المجاني والمدفوع، وحدود البطاقات، وتنزيلات النماذج في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "ما هو LichtFeld Studio؟",
        "content": [
          "**يجمع LichtFeld Studio التدريب وعارضاً فورياً ومحرر splat والتصدير في برنامج أصلي واحد.** يتدرب على مجموعات COLMAP والفيديو ومقاطع 360° والتقاطات Tersus LiDAR، ويفتح ملفات splat من أدوات أخرى.",
          "تمثّل تقنية Gaussian Splatting المشهد بعدد كبير من البقع الملونة ثلاثية الأبعاد، ويضبطها التدريب لتطابق صورك باستخدام البطاقة الرسومية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**تأتي ملفات Windows الرسمية من البوابة المدفوعة؛ وغير ذلك يتطلب البناء من المصدر.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "الخيار": "نسخة Windows (مدفوعة)",
            "طريقة الحصول": "[بوابة LichtFeld](https://portal.lichtfeld.io/)، من $30 بحسب الصفحة الرئيسية؛ ملف zip دون مثبّت"
          },
          {
            "الخيار": "الشيفرة المصدرية (مجانية)",
            "طريقة الحصول": "[مستودع GitHub](https://github.com/MrNeRF/LichtFeld-Studio)، GPLv3"
          },
          {
            "الخيار": "تعليمات البناء",
            "طريقة الحصول": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "الخيار": "خصوصية البوابة",
            "طريقة الحصول": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "يقول المشروع إنه لا ينشر ملفات البرنامج في GitHub Releases؛ وملفات النماذج هناك تنزيلات يستخدمها التطبيق."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد LichtFeld Studio",
        "content": [
          "**هذا مسار إصدار ويندوز المدفوع؛ والمسار المجاني هو البناء من المصدر وفق [تعليمات الويكي](https://github.com/MrNeRF/LichtFeld-Studio/wiki).**"
        ],
        "numberedItems": [
          "تحقق من البطاقة والمشغّل: RTX 20 أو أحدث، ومشغّل NVIDIA رقم 570 أو أحدث.",
          "سجّل في [LichtFeld Portal](https://portal.lichtfeld.io/) واشترِ إصدار ويندوز.",
          "نزّل ملف zip وفك ضغطه؛ لا يوجد برنامج تثبيت.",
          "شغّل ملف ‎.exe في مجلد bin؛ وعند أول تشغيل تُترجم نوى GPU مرة واحدة.",
          "أفلت فيديو في التطبيق، أو استخدم Import dataset لمجلد COLMAP، ثم درّب.",
          "نظّف النتيجة واختر File > Export."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**بطاقة NVIDIA حديثة هي الشرط الأساسي.**"
        ],
        "columns": [
          "العنصر",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "العنصر": "البطاقة الرسومية",
            "ما تقوله المصادر": "للبناء من المصدر GTX 16 أو RTX 20 أو أحدث؛ وللنسخة الجاهزة RTX 20 أو أحدث"
          },
          {
            "العنصر": "التعريف",
            "ما تقوله المصادر": "NVIDIA 570 أو أحدث (CUDA 12.8 أو أحدث)"
          },
          {
            "العنصر": "ذاكرة الرسوميات",
            "ما تقوله المصادر": "لا حد أدنى ثابتاً؛ وتوصي الصفحة الرئيسية بـ 8 GB أو أكثر"
          },
          {
            "العنصر": "النظام",
            "ما تقوله المصادر": "Windows وLinux"
          },
          {
            "العنصر": "البناء من المصدر",
            "ما تقوله المصادر": "CUDA Toolkit 12.8+ وCMake 3.30+ وvcpkg وGCC 14+ أو Visual Studio 2022"
          }
        ],
        "note": "تذكر الأسئلة الشائعة في الويكي أن تعدد البطاقات غير مدعوم، وأن البطء الشديد في التدريب يعني عادة امتلاء ذاكرة الرسوميات."
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية",
        "columns": [
          "المهمة",
          "النموذج",
          "وقت التنزيل"
        ],
        "rows": [
          {
            "المهمة": "خرائط العمق والأسطح",
            "النموذج": "Depth Anything 3",
            "وقت التنزيل": "أول استخدام"
          },
          {
            "المهمة": "العدسات المجهولة",
            "النموذج": "AnyCalib",
            "وقت التنزيل": "أول استخدام"
          },
          {
            "المهمة": "أقنعة الفيديو",
            "النموذج": "SAM 2.1",
            "وقت التنزيل": "تُستخدم في Capture"
          }
        ],
        "note": "تعمل على بطاقتك بحسب المشروع. تذكر [ملاحظات الإصدار](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) رخصة Apache-2.0 لنموذجي Depth Anything 3 وAnyCalib؛ تحقق من رخص الأوزان الأخرى قبل الاستخدام التجاري."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما يصفها المشروع",
        "items": [
          "**من الفيديو إلى المشهد.** يضيف الإصدار 0.5.5 تتبع الكاميرا من الفيديو، فلا يلزم COLMAP في هذا المسار.",
          "**محرر splat.** ثماني أدوات تحديد، وإزالة الشوائب العائمة، والقص والمحاذاة، مع التراجع.",
          "**الأقنعة.** حجب أشخاص أو أجسام على امتداد المقطع، حتى بكتابة ما تبحث عنه.",
          "**الصيغ.** استيراد وتصدير PLY وSOG وSPZ وGLB وUSD وغيرها، وعارض HTML مستقل.",
          "**الأتمتة.** تتيح إضافات Python وخادم MCP للنصوص البرمجية أو وكلاء الذكاء الاصطناعي التحكم بالتطبيق."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**من فيديو الهاتف إلى مشهد.** صوّر وأنت تدور حول جسم ثابت، ثم أفلت المقطع في التطبيق ودرّب ([الموقع](https://lichtfeld.io)).",
          "**تنظيف ملف splat قديم.** افتح PLY أو SOG أو SPZ، وحدّد النقاط الزائدة بالفرشاة، واضغط Delete ثم صدّر ([دليل المحرر](https://lichtfeld.io/gaussian-splat-editor/)).",
          "**سطر الأوامر.** يعرض الويكي الأمر `LichtFeld-Studio -d data/garden -o output/garden` للتدريب دون واجهة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام صور مشوّهة العدسة في بيانات COLMAP.** تذكر [الأسئلة الشائعة](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions) أنه سبب «انفجار» المشهد.",
          "**امتلاء ذاكرة الرسوميات.** تقول الأسئلة نفسها إن البطء الشديد يعود غالبًا إلى ذلك؛ قلّل عدد النقاط أو حجم الصور.",
          "**البحث عن برنامج تثبيت.** تنزيل ويندوز ملف zip يُفك ويُشغّل.",
          "**توقع النتائج نفسها بعد التحديث.** تذكر [ملاحظات 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5) أن تدريب MRNF صار يعطي نماذج مختلفة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**تجري إعادة البناء على بطاقتك الرسومية بحسب المشروع.** تُنزّل أوزان مثل Depth Anything 3 عند أول استخدام ويُتحقق منها ببصمة.",
          "وترسل عمليات الرفع الاختيارية، مثل المعرض الإلكتروني أو SuperSplat، المشاهد الجاهزة إلى تلك الخدمات. وتعالج البوابة وفق سياستها بيانات الحساب والدفع والتنزيل، ومنها عناوين IP."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب بطاقات NVIDIA** الذين يصورون أماكن أو أجساماً ويريدون أداة واحدة حتى التصدير.",
          "**الباحثون ومطورو الإضافات** الراغبون في شيفرة مفتوحة وأتمتة بالنصوص.",
          "**لا يناسب مستخدمي Mac أو رسوميات AMD أو Intel.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Modly](/ar/power-local-llm/modly-review)",
            "المنصات": "Mac وWindows وLinux",
            "الرخصة": "MIT",
            "الفرق الرئيسي": "يولّد مجسمات من صورة أو وصف، لا مشاهد من تصوير حقيقي"
          },
          {
            "التطبيق": "[CozyClay](/ar/power-local-llm/cozyclay-review)",
            "المنصات": "Mac وWindows وLinux والويب",
            "الرخصة": "AGPL-3.0",
            "الفرق الرئيسي": "تصور مسبق ثلاثي الأبعاد لتخطيط اللقطات، دون إعادة بناء"
          },
          {
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Mac وWindows وLinux",
            "الرخصة": "GPL 3.0",
            "الفرق الرئيسي": "مسارات توليد بالعقد، لمهمة مختلفة"
          }
        ],
        "note": "تعالج هذه الأدوات احتياجات مجاورة: Modly لشبكة ثلاثية الأبعاد من صورة واحدة، وCozyClay لتخطيط لقطات الكاميرا."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن تحرير splats من أداة أخرى؟",
            "a": "نعم بحسب المشروع: تفتح ملفات PLY أو SOG أو SPZ من تطبيقات أخرى وتنظفها ثم تصدّرها."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "لا يُذكر إصدار لنظام Mac ولا دعم لرسوميات Apple؛ والمطلوب بطاقة NVIDIA."
          },
          {
            "q": "هل أحتاج إلى COLMAP؟",
            "a": "لم يعد لازماً لإدخال الفيديو منذ 0.5.5 بحسب إعلان الإصدار؛ ولا تزال مجموعات COLMAP مقبولة."
          },
          {
            "q": "أين أبلغ عن الأخطاء؟",
            "a": "في GitHub أو Discord؛ ويمكن للأعضاء الدافعين الإبلاغ عبر البوابة التي تنشر بلاغات التطبيق كتذاكر عامة على GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "‏LichtFeld Studio خيار نشط التطوير لمن لديه بطاقة NVIDIA ويريد تدريب Gaussian splats وتنظيفها محلياً. قرر أولاً بين البناء من المصدر وشراء نسخة Windows، وتحقق من بطاقتك في الحالتين."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io) و[إعلان الإصدار 0.5.5](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/) و[دليل المحرر](https://lichtfeld.io/gaussian-splat-editor/)، قُرئت في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/MrNeRF/LichtFeld-Studio) و[الإصدار 0.5.5](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).",
          "[بوابة LichtFeld](https://portal.lichtfeld.io/) مع [الشروط](https://portal.lichtfeld.io/terms/) و[سياسة الخصوصية](https://portal.lichtfeld.io/privacy/).",
          "[الأسئلة الشائعة في الويكي](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Modly](/ar/power-local-llm/modly-review) — توليد أبعاد ثلاثية من الصور محلياً.",
          "[مراجعة CozyClay](/ar/power-local-llm/cozyclay-review) — تصور مسبق ثلاثي الأبعاد مفتوح المصدر.",
          "[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review) — توليد محلي قائم على العقد.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "LichtFeld Studio 리뷰: 영상을 3D 스플랫으로",
    "seoTitle": "LichtFeld Studio 리뷰: 영상을 3D 스플랫으로",
    "intro": "[LichtFeld Studio](https://lichtfeld.io)는 3D Gaussian Splatting용 오픈소스 데스크톱 앱으로, 사진이나 영상을 3D 장면으로 만들고 내 NVIDIA GPU에서 편집합니다. 이 리뷰는 공식 웹사이트, 다운로드 포털, GitHub 저장소를 바탕으로 합니다.",
    "metaDescription": "LichtFeld Studio에 영상을 넣으면 카메라를 추적해 내 NVIDIA GPU에서 편집 가능한 3D 가우시안 스플랫 장면을 학습합니다. 소스 코드는 무료입니다.",
    "twitterDescription": "LichtFeld Studio에 영상을 넣으면 카메라를 추적해 내 NVIDIA GPU에서 편집 가능한 3D 가우시안 스플랫 장면을 학습합니다. 소스 코드는 무료입니다.",
    "audience": "필요한 하드웨어, 무료와 유료의 범위, 로컬에서 실행되는 AI 모델을 알고 싶은 사진가, 연구자, 3D 아티스트를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LichtFeld Studio 리뷰",
    "targetKeywords": [
      "lichtfeld studio 리뷰",
      "lichtfeld studio 다운로드",
      "로컬 gaussian splatting 소프트웨어",
      "lichtfeld studio 사양"
    ],
    "current_models_mentioned": [
      "Depth Anything 3",
      "SAM 2.1",
      "AnyCalib",
      "LLMDet"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX 20-series",
      "NVIDIA GTX 16-series"
    ],
    "leadAnswerBlock": "**LichtFeld Studio는 영상을 넣으면 내 NVIDIA GPU에서 편집 가능한 3D 가우시안 스플랫 장면을 만들 수 있습니다. 프로젝트에 따르면 0.5.5 버전부터 카메라 추적이 내장되어 있습니다.** **소스 코드는 무료이고, 바로 쓰는 Windows 빌드는 유료 다운로드이며, NVIDIA 그래픽 카드가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "LichtFeld Studio는 무료입니까?",
        "answer": "프로젝트에 따르면 정지한 피사체를 찍은 영상을 LichtFeld Studio에 넣으면 카메라를 추적해 장면을 만듭니다. 소스 코드는 GPLv3로 무료(Windows·Linux)이며, 바로 쓰는 Windows 빌드는 30달러부터의 1회 구매입니다.",
        "bullets": [
          "포털에 따르면 한 번 구매하면 모든 v0.5.x 업데이트가 포함됩니다.",
          "AMD, Intel, GTX 10 시리즈 그래픽 카드는 지원하지 않습니다.",
          "프로젝트에 따르면 학습과 편집은 내 GPU에서 실행됩니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "LichtFeld Studio란",
        "anchor": "what-is-lichtfeld-studio"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "LichtFeld Studio 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "필요 환경",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "프로젝트가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안 비교",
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
            "text": "LichtFeld Studio는 사진이나 영상에서 Gaussian Splat 3D 장면을 복원하고 splat 파일을 편집하는 GPL 라이선스의 C++·CUDA 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "장소나 물체를 촬영하면 프로그램이 카메라 위치를 계산해 3D 장면을 만들고, 정리해서 보고 내보낼 수 있습니다."
          }
        ],
        "items": [
          "버전: 0.5.5, 2026년 12월 23일 출시이므로 방치 경고는 해당하지 않습니다.",
          "로컬 모델: 깊이 추정의 Depth Anything 3, 미상 렌즈의 AnyCalib, 영상 마스크와 텍스트 객체 찾기의 SAM 2.1 등.",
          "가격: 소스 무료, 공식 Windows 실행 파일 유료.",
          "판매자: 포털 약관은 스위스 바젤의 개인 사업체를 명시합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 웹사이트, 포털, 저장소, 릴리스 노트를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**그래픽 카드 확인:** NVIDIA Compute Capability 7.5 이상과 드라이버 570 이상이 필요하며, 배포 Windows판은 RTX 20 시리즈 이상이어야 합니다.",
          "**결제 조건:** [포털 약관](https://portal.lichtfeld.io/terms/)은 강행 법규가 달리 정하지 않는 한 활성화된 이용권의 결제는 환불되지 않는다고 밝힙니다.",
          "**0.5.4에서 업그레이드:** [릴리스 노트](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)는 학습 결과가 달라지고 첫 사용 때 새 모델을 내려받는다고 안내합니다.",
          "**대안이 나은 경우:** 촬영 장면 대신 이미지 한 장이나 텍스트로 3D 메시를 만들려면 [Modly](/ko/power-local-llm/modly-review).",
          "**이 페이지의 추가 가치:** 무료와 유료의 구분, GPU 제한, 모델 다운로드를 한곳에 정리했습니다."
        ]
      },
      "overview": {
        "id": "what-is-lichtfeld-studio",
        "title": "LichtFeld Studio란",
        "content": [
          "**LichtFeld Studio는 학습, 실시간 뷰어, splat 편집기, 내보내기를 하나의 네이티브 프로그램에 담았습니다.** COLMAP 데이터셋, 영상, 360° 영상, Tersus LiDAR 촬영으로 학습하며 다른 도구에서 만든 splat도 엽니다.",
          "Gaussian Splatting은 장면을 수많은 작은 색상 3D 가우시안으로 표현하고, 학습 과정에서 GPU로 이를 이미지에 맞춥니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**공식 Windows 실행 파일은 유료 포털에서 받고, 그 외에는 소스에서 빌드합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[lichtfeld.io](https://lichtfeld.io)"
          },
          {
            "항목": "Windows 실행 파일(유료)",
            "받는 방법": "[LichtFeld 포털](https://portal.lichtfeld.io/), 첫 화면 기준 $30부터. 설치 프로그램 없는 zip"
          },
          {
            "항목": "소스 코드(무료)",
            "받는 방법": "[GitHub 저장소](https://github.com/MrNeRF/LichtFeld-Studio), GPLv3"
          },
          {
            "항목": "빌드 안내",
            "받는 방법": "[Building and distribution](https://github.com/MrNeRF/LichtFeld-Studio/blob/master/docs/building_and_distribution.md)"
          },
          {
            "항목": "개인정보(포털)",
            "받는 방법": "[portal.lichtfeld.io/privacy](https://portal.lichtfeld.io/privacy/)"
          }
        ],
        "note": "프로젝트에 따르면 GitHub Releases에는 프로그램 실행 파일을 올리지 않으며, 그곳의 모델 파일은 앱이 쓰는 다운로드입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "LichtFeld Studio 설치 방법",
        "content": [
          "**유료 Windows 빌드 기준입니다. 무료로 쓰려면 [위키 안내](https://github.com/MrNeRF/LichtFeld-Studio/wiki)에 따라 소스에서 빌드합니다.**"
        ],
        "numberedItems": [
          "그래픽 카드와 드라이버를 확인합니다. RTX 20 시리즈 이상, NVIDIA 드라이버 570 이상입니다.",
          "[LichtFeld Portal](https://portal.lichtfeld.io/)에 가입해 Windows 빌드를 구매합니다.",
          "zip을 내려받아 압축을 풉니다. 설치 프로그램은 없습니다.",
          "bin 폴더의 .exe를 실행합니다. 첫 실행 때 GPU 커널이 한 번 컴파일됩니다.",
          "영상을 앱에 끌어다 놓거나, COLMAP 폴더는 Import dataset으로 불러온 뒤 학습합니다.",
          "결과를 정리하고 File > Export를 선택합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요 환경",
        "content": [
          "**최신 계열의 NVIDIA 카드가 필수 조건입니다.**"
        ],
        "columns": [
          "항목",
          "자료의 내용"
        ],
        "rows": [
          {
            "항목": "GPU",
            "자료의 내용": "소스 빌드는 NVIDIA GTX 16, RTX 20 이상. 배포판은 RTX 20 이상"
          },
          {
            "항목": "드라이버",
            "자료의 내용": "NVIDIA 570 이상(CUDA 12.8 이상)"
          },
          {
            "항목": "비디오 메모리",
            "자료의 내용": "고정 최소치 없음. 첫 화면은 8GB 이상 권장"
          },
          {
            "항목": "운영체제",
            "자료의 내용": "Windows와 Linux"
          },
          {
            "항목": "소스 빌드",
            "자료의 내용": "CUDA Toolkit 12.8+, CMake 3.30+, vcpkg, GCC 14+ 또는 Visual Studio 2022"
          }
        ],
        "note": "위키 FAQ는 다중 GPU를 지원하지 않으며, 학습이 매우 느리면 대개 비디오 메모리가 가득 찬 것이라고 설명합니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델",
        "columns": [
          "작업",
          "모델",
          "내려받는 시점"
        ],
        "rows": [
          {
            "작업": "깊이·법선 맵",
            "모델": "Depth Anything 3",
            "내려받는 시점": "첫 사용"
          },
          {
            "작업": "알 수 없는 렌즈",
            "모델": "AnyCalib",
            "내려받는 시점": "첫 사용"
          },
          {
            "작업": "영상 마스크",
            "모델": "SAM 2.1",
            "내려받는 시점": "Capture에서 사용"
          }
        ],
        "note": "프로젝트에 따르면 내 GPU에서 실행됩니다. [릴리스 노트](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)는 Depth Anything 3와 AnyCalib의 라이선스를 Apache-2.0으로 밝힙니다. 다른 가중치는 상업적 사용 전에 확인하십시오."
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 설명하는 기능",
        "items": [
          "**영상에서 장면으로.** 0.5.5는 영상 기반 카메라 추적을 추가해 이 경로에서는 COLMAP이 필요 없습니다.",
          "**splat 편집기.** 선택 도구 8종, 떠다니는 잡점 제거, 자르기와 정렬, 실행 취소를 지원합니다.",
          "**마스크.** 사람이나 물체를 클립 전체에서 가릴 수 있고, 찾을 대상을 글로 입력할 수도 있습니다.",
          "**형식.** PLY, SOG, SPZ, GLB, USD 등을 가져오고 내보내며 단독 HTML 뷰어도 만듭니다.",
          "**자동화.** Python 플러그인과 MCP 서버로 스크립트나 AI 에이전트가 앱을 제어합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**휴대폰 영상에서 장면으로.** 정지한 물체 주위를 돌며 촬영하고 클립을 앱에 넣어 학습합니다([웹사이트](https://lichtfeld.io)).",
          "**오래된 스플랫 정리.** PLY, SOG, SPZ 파일을 열어 불필요한 스플랫을 브러시로 선택하고 Delete를 누른 뒤 내보냅니다([편집기 안내](https://lichtfeld.io/gaussian-splat-editor/)).",
          "**명령줄.** 위키에는 화면 없이 학습하는 `LichtFeld-Studio -d data/garden -o output/garden` 예시가 있습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**왜곡된 사진을 COLMAP 데이터에 사용.** [위키 FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)는 장면이 “폭발”하는 원인으로 꼽습니다.",
          "**비디오 메모리가 가득 참.** 같은 FAQ는 학습이 매우 느린 경우 대개 이 때문이라고 합니다. 가우시안 수나 이미지 크기를 줄입니다.",
          "**설치 프로그램을 찾기.** Windows 다운로드는 압축을 풀어 실행하는 zip입니다.",
          "**업데이트 후 같은 결과를 기대하기.** [0.5.5 노트](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5)에 따르면 MRNF 학습 결과가 달라집니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 복원은 내 GPU에서 실행됩니다.** Depth Anything 3 같은 모델 가중치는 첫 사용 때 내려받아 해시로 확인합니다.",
          "온라인 갤러리나 SuperSplat 같은 선택적 업로드는 완성된 장면을 해당 서비스로 보냅니다. 포털은 방침에 따라 IP 주소를 포함한 계정, 결제, 다운로드 정보를 처리합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**NVIDIA 카드를 가지고** 장소나 물체를 촬영해 내보내기까지 한 도구로 하려는 사용자.",
          "**공개 코드와 스크립트를 원하는** 연구자와 플러그인 개발자.",
          "**Mac이나 AMD, Intel 그래픽 사용자에게는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 비교",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Modly](/ko/power-local-llm/modly-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "이미지 한 장이나 프롬프트로 메시를 생성하며 촬영 장면 복원은 아님"
          },
          {
            "앱": "[CozyClay](/ko/power-local-llm/cozyclay-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "라이선스": "AGPL-3.0",
            "주요 차이": "촬영 구도를 짜는 3D 프리비즈이며 복원 도구가 아님"
          },
          {
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "GPL 3.0",
            "주요 차이": "노드 기반 생성 워크플로로 용도가 다름"
          }
        ],
        "note": "인접한 문제를 다루는 도구입니다. 이미지 한 장으로 메시를 만들려면 Modly, 카메라 구도를 계획하려면 CozyClay가 맞습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "다른 도구로 만든 splat을 편집할 수 있습니까?",
            "a": "네. 프로젝트에 따르면 PLY, SOG, SPZ 파일을 열어 정리한 뒤 내보낼 수 있습니다."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "Mac 빌드나 Apple GPU 지원은 언급이 없으며 NVIDIA 카드가 필요합니다."
          },
          {
            "q": "COLMAP이 필요합니까?",
            "a": "발표 글에 따르면 영상 입력은 0.5.5부터 필요 없습니다. COLMAP 데이터셋은 계속 지원합니다."
          },
          {
            "q": "버그는 어디에 알립니까?",
            "a": "GitHub나 Discord입니다. 유료 회원은 포털로도 접수할 수 있으며, 앱 관련 신고는 공개 GitHub 이슈로 게시됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "LichtFeld Studio는 NVIDIA 카드가 있고 Gaussian Splat을 로컬에서 학습하고 정리하려는 사람에게 활발히 개발 중인 선택지입니다. 직접 빌드할지 Windows판을 살지 먼저 정하고, 어느 쪽이든 GPU부터 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[lichtfeld.io](https://lichtfeld.io), [0.5.5 발표 글](https://lichtfeld.io/blog/release-lichtfeld-studio-v0-5-5/), [편집기 안내](https://lichtfeld.io/gaussian-splat-editor/)(2026년 12월 25일 확인).",
          "[GitHub 저장소](https://github.com/MrNeRF/LichtFeld-Studio)와 [0.5.5 릴리스](https://github.com/MrNeRF/LichtFeld-Studio/releases/tag/v0.5.5).",
          "[LichtFeld 포털](https://portal.lichtfeld.io/)의 [약관](https://portal.lichtfeld.io/terms/)과 [개인정보 처리방침](https://portal.lichtfeld.io/privacy/).",
          "[위키 FAQ](https://github.com/MrNeRF/LichtFeld-Studio/wiki/Frequently-Asked-Questions)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Modly 리뷰](/ko/power-local-llm/modly-review) — 로컬 이미지-3D 생성.",
          "[CozyClay 리뷰](/ko/power-local-llm/cozyclay-review) — 오픈소스 3D 프리비즈.",
          "[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review) — 노드 기반 로컬 생성.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
