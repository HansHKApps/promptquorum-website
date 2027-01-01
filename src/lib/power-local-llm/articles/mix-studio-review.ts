// Mix Studio Review: Local Web Interface for ComfyUI Image and Video
// Slug: mix-studio-review
// Companion to: comfyui-review, invokeai-review, stability-matrix-review, stable-diffusion-forge-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/BlackMixture/Mix-Studio (README, docs/installation-and-operations.md, CHANGELOG, GitHub API repo + release v1.3.1 + assets),
// blackmixture.com (home, /ai-tools, /contact-us), blackmixture.github.io/Mix-Studio (download page).
// Official website: blackmixture.com/ai-tools is the maker's own listing (the repo homepage field is blackmixture.com); the project's download page is on github.io.
// No privacy policy, terms or imprint page on blackmixture.com; contact page shows a P.O. Box in Atlanta, Georgia with no country named, so no HQ country set.
// Free (GPL-3.0); no USD prices, so non-EN blocks carry no currency figures. blackmixture.com is English only, so all locales link the same pages.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://blackmixture.com/ai-tools",
    "nugget": {
      "angle": "run your ComfyUI image and video workflows from desktop or phone without node graphs",
      "fact": "Per the README, Mix Studio offers the same touch-friendly workspace on the generation computer, a phone on the same Wi-Fi or through Tailscale, and assembles the ComfyUI graph for each job.",
      "sourceUrl": "https://github.com/BlackMixture/Mix-Studio",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Mix Studio Review: Use ComfyUI From Desktop or Phone",
    "seoTitle": "Mix Studio Review: Use ComfyUI From Desktop or Phone",
    "intro": "Mix Studio is a GPL-3.0 local web interface that builds and submits ComfyUI graphs for image generation, editing, video and upscaling. This review reflects its README, installation guide, changelog and the v1.3.1 release, as checked on 25 December 2026.",
    "metaDescription": "Use your own ComfyUI from desktop or phone: Mix Studio gives focused image, edit and video controls instead of node graphs. Free, GPL-3.0.",
    "twitterDescription": "Use your own ComfyUI from desktop or phone: Mix Studio gives focused image, edit and video controls instead of node graphs. Free, GPL-3.0.",
    "audience": "People with a GPU who want a simpler front end for ComfyUI and need to know what it requires, what leaves the computer, which hardware it supports and which claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mix Studio review",
    "targetKeywords": [
      "Mix Studio review",
      "Mix Studio ComfyUI",
      "Mix Studio install",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio vs ComfyUI"
    ],
    "leadAnswerBlock": "**Mix Studio lets you make and edit images and video on your own ComfyUI from a desktop or a phone, through focused controls instead of node graphs.** **It is free under GPL-3.0 (version 1.3.1, released 25 December 2026) and needs a working ComfyUI, Git and Node.js 22 or newer.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I use ComfyUI from my phone with Mix Studio?",
        "answer": "Yes. Per the README, the same touch-friendly workspace runs on the generation computer, on a phone on the same Wi-Fi or privately through Tailscale, while your own ComfyUI does the generation.",
        "bullets": [
          "Windows with NVIDIA supports the full curated workflow set; Apple Silicon gets a Metal-compatible subset, per the README.",
          "Every platform installs as a Git checkout, not a packaged executable; GitHub’s Download ZIP breaks in-app updates.",
          "The lowest guided VRAM tier is 4 GB through an offloaded Flux 2 Klein 4B edit route; 16 GB is recommended for images and 24 GB for video.",
          "Prompts and images can go to a remote prompt provider such as OpenAI or Gemini if you choose one."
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
        "label": "Before You Install Mix Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Mix Studio?",
        "anchor": "what-is-mix-studio"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "How to Get Started",
        "anchor": "getting-started"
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
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacy and Network Use",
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
            "text": "Mix Studio is a free local web interface that turns focused image and video controls into ComfyUI graphs and runs them on your own ComfyUI installation."
          },
          {
            "type": "plain-terms",
            "text": "You install Git and Node.js, run the installer so it checks out the repository, point it at ComfyUI, download the model files it lists and then generate from a browser tab on your computer or phone."
          }
        ],
        "items": [
          "Maintenance: version 1.3.1 was released on 25 December 2026 and the repository dates from 4 July 2026, so it is very active but about six months old; no stale-project warning applies.",
          "License: GPL-3.0 for Mix Studio itself; ComfyUI, custom nodes and model weights keep their own terms, and Qwen Image 2.1 weights are research-only.",
          "Data flow, per the README: the gallery stays local; a remote prompt provider, or smart voice input, can send prompts, images or audio to OpenAI or Gemini.",
          "Installers: a Windows .bat, a macOS .command script and a Linux Git clone; none is a packaged app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: statements on quality, speed and hardware below are the project’s own, from its documentation and releases."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Mix Studio",
        "content": "**Mix Studio needs a working ComfyUI before it can generate anything, and some options send prompts to remote providers, so read both before the first start.**",
        "items": [
          "What a quick install does not show: per the [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), Mix Studio needs Git, Node.js 22 or newer and a ComfyUI to connect to; macOS and Linux need a source-based ComfyUI environment, and the installers are Git checkouts, not packaged apps.",
          "Data leaving the machine: the README says remote prompt providers can receive prompts and images, smart voice input uses OpenAI even with a local planner, keys saved in Preferences are plain text in data/settings.json, and anonymous PostHog analytics are on by default with a first-run notice.",
          "Be careful: Qwen Image 2.1 weights use a research-only license, some Hugging Face files need license acceptance, and the guide lists memory crashes on Windows with pinned memory (issue 79) with a workaround for ComfyUI launch flags.",
          "Alternatives: [ComfyUI](/power-local-llm/comfyui-review), [InvokeAI](/power-local-llm/invokeai-review) or [Stability Matrix](/power-local-llm/stability-matrix-review).",
          "What this page adds: the ComfyUI dependency, the VRAM tiers, the data flow and the platform limits in one place."
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "What Is Mix Studio?",
        "content": [
          "**Mix Studio is a local web interface for ComfyUI.** Per the README it builds and submits ComfyUI API graphs for image generation, regional prompting, image editing, video generation, motion transfer and upscaling, with curated families such as Krea 2, Flux 2 Klein, Qwen Image 2.1, MiniMax H3, LTX and Wan 2.2.",
          "It runs as a Node.js server in your browser, with a layout that also works on a phone on the same Wi-Fi or through Tailscale. The code is at [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio); the app is listed on the maker’s [AI tools page](https://blackmixture.com/ai-tools)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Mix Studio installs from a script that checks out the Git repository; there is no packaged executable.**"
        ],
        "columns": [
          "Option",
          "Download or link"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Download or link": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat); installs Git and Node.js through winget if needed"
          },
          {
            "Option": "Mac (Apple silicon)",
            "Download or link": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command), then `zsh ~/Downloads/install_MixStudio.command`"
          },
          {
            "Option": "Linux",
            "Download or link": "`git clone` the repository, then run `./start-mixstudio.sh`; see the [Linux setup guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          },
          {
            "Option": "Price",
            "Download or link": "Free (GPL-3.0)"
          },
          {
            "Option": "Website",
            "Download or link": "[blackmixture.com](https://blackmixture.com/ai-tools) and the [download page](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "Option": "Source code",
            "Download or link": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "Option": "Privacy policy",
            "Download or link": "No separate page found; see the data notes in the [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          }
        ],
        "note": "Version reviewed: 1.3.1, released on 25 December 2026 per the GitHub release page, the latest upstream update at the time of checking. Do not use GitHub’s Download ZIP if you want in-app updates; the updater needs a real Git checkout."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "What You Need",
        "content": [
          "**Mix Studio itself is light; the models and the GPU behind ComfyUI decide the hardware.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Software",
            "What the sources say": "Git, Node.js 22 or newer and a working ComfyUI; macOS and Linux need a source-based ComfyUI environment"
          },
          {
            "Item": "Windows",
            "What the sources say": "NVIDIA supports the full curated workflow set"
          },
          {
            "Item": "Linux",
            "What the sources say": "NVIDIA through a source ComfyUI; AMD ROCm is experimental"
          },
          {
            "Item": "Mac",
            "What the sources say": "Apple silicon gets a Metal-compatible subset; MiniMax H3, LTX 2.5, Wan 2.2 and SCAIL 2 are unavailable"
          },
          {
            "Item": "VRAM",
            "What the sources say": "Lowest guided tier 4 GB (offloaded Flux 2 Klein 4B edit); 16 GB recommended for images, 24 GB for video; no cutoff enforced"
          }
        ],
        "note": "The guide says its VRAM ratings describe guided routes, not guarantees that every resolution or duration will fit, and that system RAM is not an installer requirement."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the project’s README and installation guide.**"
        ],
        "numberedItems": [
          {
            "title": "Get the installer",
            "whyItMatters": "Download the Windows .bat or the macOS .command file, or clone the repository on Linux."
          },
          {
            "title": "Run it",
            "whyItMatters": "Open the .bat, run the zsh command or run `./start-mixstudio.sh`; Mix Studio opens in your browser at http://127.0.0.1:3300/ on Windows."
          },
          {
            "title": "Connect ComfyUI",
            "whyItMatters": "Setup detects an existing ComfyUI or, on Windows, offers the ComfyUI Desktop installer; confirm ComfyUI can generate before connecting."
          },
          {
            "title": "Install the dependencies",
            "whyItMatters": "In Generation setup, install the missing node packs and model files for the workflows you choose, and accept any model licenses."
          },
          {
            "title": "Choose where prompts go",
            "whyItMatters": "Pick a local prompt model (ComfyUI, Ollama, LM Studio or an OpenAI-compatible server) or a remote provider, and check the analytics setting."
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Workflow",
          "Lowest guided VRAM",
          "Recommended"
        ],
        "rows": [
          {
            "Workflow": "Flux 2 Klein 4B edit",
            "Lowest guided VRAM": "4 GB",
            "Recommended": "16 GB"
          },
          {
            "Workflow": "Krea 2 image and edit",
            "Lowest guided VRAM": "8 GB",
            "Recommended": "16 GB"
          },
          {
            "Workflow": "LTX 2.3, LTX Edit, 10Eros",
            "Lowest guided VRAM": "8 GB",
            "Recommended": "24 GB"
          },
          {
            "Workflow": "Wan 2.2 14B, SCAIL 2",
            "Lowest guided VRAM": "8 GB",
            "Recommended": "24 GB"
          },
          {
            "Workflow": "MiniMax H3",
            "Lowest guided VRAM": "12 GB",
            "Recommended": "24 GB"
          },
          {
            "Workflow": "Klein 9B, Qwen Edit",
            "Lowest guided VRAM": "16 GB",
            "Recommended": "24 GB"
          }
        ],
        "note": "Figures from the [installation guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), not guarantees. Prompt help can run locally on ComfyUI, Ollama, LM Studio or an OpenAI-compatible server."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The features below come from the README and guides.**"
        ],
        "items": [
          "**Create and Edit.** Krea 2, Qwen Image 2.1, Flux 2 Klein and Qwen Image Edit workflows with LoRAs, reference images, masks, inpainting and outpainting.",
          "**Region.** Boxes with their own prompts, LoRA stacks and reference images combined into one generation.",
          "**Video.** MiniMax H3, LTX 2.3 and 2.5, Wan 2.2, Wan Animate 2 and SCAIL 2 motion transfer.",
          "**Upscale and Library.** SeedVR2 and Ultimate SD Upscale, plus a searchable library with folders, metadata and recoverable trash.",
          "**Profiles and phone access.** Separate local profiles with optional PIN, usable from a phone on the same Wi-Fi or through Tailscale.",
          "**3D (experimental).** A photo-to-3D workflow that the README says may produce inconsistent geometry or floaters."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Generate from the sofa.** Open `http://<computer-IP>:3300` on a phone on the same Wi-Fi; add a PIN to the Owner profile first ([guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Several subjects in one picture.** In Region, draw boxes and give each its own prompt, LoRA stack and reference image.",
          "**Combine references.** In Edit, add up to three inputs and type `@` to name a specific image in the prompt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using GitHub’s Download ZIP.** In-app updates need a real Git checkout ([guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Typing 127.0.0.1 on the phone.** There it means the phone; use the computer’s address, and allow Node through the firewall.",
          "**Running short of system RAM on Windows.** The guide suggests starting ComfyUI with `--disable-pinned-memory --disable-async-offload`.",
          "**Running ComfyUI in a separate container.** An [open user report](https://github.com/BlackMixture/Mix-Studio/issues/74) says MiniMax H3 renders are then refused."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**Per the README, the gallery stays local, but remote prompt providers can receive prompts and images.** The guide adds that smart voice input uses OpenAI even with a local planner, and that keys saved in Preferences are stored as plain text in data/settings.json and may appear in recovery snapshots. Local prompt options include ComfyUI, Ollama, LM Studio and OpenAI-compatible servers such as vLLM or llama.cpp.",
          "Anonymous product analytics use PostHog by default after a first-run notice; the guide says they send only App_Launched and Generation_Started with a public model label, and that you can switch them off under Settings, General. Updates are fetched from GitHub releases."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements; no separate privacy-policy page was found."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People with a capable NVIDIA GPU on Windows** who already use or will set up ComfyUI and want focused controls instead of node graphs.",
          "**ComfyUI users who want a phone-friendly front end** that reuses their models, custom nodes and queue.",
          "**Hobbyists who accept a Git-based install** and read model licenses before using outputs."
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
            "Key difference": "The node-based engine Mix Studio drives; Mix Studio adds focused controls on top"
          },
          {
            "App": "[InvokeAI](/power-local-llm/invokeai-review)",
            "Platforms": "Windows, Linux, Mac",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Image-generation workspace with its own canvas and engine, no ComfyUI needed"
          },
          {
            "App": "[Stability Matrix](/power-local-llm/stability-matrix-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Package manager that installs and launches several image UIs, including ComfyUI"
          }
        ],
        "note": "Pick ComfyUI for full node control, InvokeAI for a canvas with its own engine, Stability Matrix to manage several interfaces."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need ComfyUI to use Mix Studio?",
            "a": "Yes. Mix Studio builds ComfyUI graphs and submits them to a ComfyUI installation; its setup detects an existing one or, on Windows, offers the signed ComfyUI Desktop installer."
          },
          {
            "q": "How much VRAM does Mix Studio need?",
            "a": "The guide gives a lowest guided tier of 4 GB through an offloaded Flux 2 Klein 4B edit route, recommends 16 GB for images and 24 GB for larger video, and says no cutoff is enforced. These are the maker’s figures."
          },
          {
            "q": "Does Mix Studio send my prompts online?",
            "a": "Per the maker’s documentation, prompts leave the computer when you choose a remote prompt provider such as OpenAI or Gemini or use smart voice input, which uses OpenAI. The gallery stays local, and anonymous PostHog analytics can be switched off in Settings."
          },
          {
            "q": "What is the latest version of Mix Studio?",
            "a": "The latest release on GitHub is [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1), published on 25 December 2026. Checked on 25 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Mix Studio is a free, GPL-3.0 local web interface that, per its README, turns focused image and video controls into ComfyUI graphs, works from a phone and ships updates very often. Against that, it needs Git, Node.js 22 and a working ComfyUI, installs as a Git checkout rather than an app, supports the full workflow set only on Windows with NVIDIA, can send prompts to remote providers if you pick one, stores saved API keys as plain text and has analytics on by default after a notice. It suits people who already run or are ready to run ComfyUI on a capable NVIDIA GPU; readers who want a packaged one-click app should look at the alternatives first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Mix Studio on GitHub](https://github.com/BlackMixture/Mix-Studio) — README, GPL-3.0 license and release assets, checked 25 December 2026.",
          "[Mix Studio v1.3.1 release](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — release date and installer files.",
          "[Installation and operations guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — setup, hardware tiers, privacy and known issues.",
          "[Black Mixture AI tools page](https://blackmixture.com/ai-tools) and [download page](https://blackmixture.github.io/Mix-Studio/) — the maker’s listing, checked 25 December 2026.",
          "[Changelog](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — the 1.3.1 entry dated 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ComfyUI Review](/power-local-llm/comfyui-review) — the node-based engine Mix Studio drives.",
          "[InvokeAI Review](/power-local-llm/invokeai-review) — an image-generation workspace with its own engine.",
          "[Stability Matrix Review](/power-local-llm/stability-matrix-review) — a package manager for image-generation UIs.",
          "[Stable Diffusion Forge Review](/power-local-llm/stable-diffusion-forge-review) — a faster Stable Diffusion web UI.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Mix Studio Review: Use ComfyUI From Desktop or Phone",
      "description": "Use your own ComfyUI from desktop or phone: Mix Studio gives focused image, edit and video controls instead of node graphs. Free, GPL-3.0.",
      "url": "https://www.promptquorum.com/power-local-llm/mix-studio-review",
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
        "audienceType": "People with a GPU evaluating a local front end for ComfyUI"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Mix Studio"
        },
        {
          "@type": "Thing",
          "name": "ComfyUI"
        },
        {
          "@type": "Thing",
          "name": "Local AI image generation"
        },
        {
          "@type": "Thing",
          "name": "Local AI video generation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mix-studio-review"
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
          "name": "Mix Studio Review",
          "item": "https://www.promptquorum.com/power-local-llm/mix-studio-review"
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
    "title": "Mix Studio Review: ComfyUI am Rechner oder Handy nutzen",
    "seoTitle": "Mix Studio Review: ComfyUI am Rechner oder Handy nutzen",
    "intro": "Mix Studio ist eine lokale Weboberfläche unter GPL-3.0, die ComfyUI-Graphen für Bilderzeugung, Bearbeitung, Video und Hochskalierung aufbaut und abschickt. Diese Rezension gibt README, Installationsanleitung, Changelog und das Release v1.3.1 wieder, Stand 25. Dezember 2026.",
    "metaDescription": "Nutzen Sie Ihr ComfyUI am Rechner oder Handy: Mix Studio bietet klare Steuerung für Bild, Bearbeitung und Video statt Knotengraphen. Kostenlos.",
    "twitterDescription": "Nutzen Sie Ihr ComfyUI am Rechner oder Handy: Mix Studio bietet klare Steuerung für Bild, Bearbeitung und Video statt Knotengraphen. Kostenlos.",
    "audience": "Menschen mit GPU, die eine einfachere Oberfläche für ComfyUI suchen und wissen müssen, was sie voraussetzt, was den Rechner verlässt, welche Hardware unterstützt wird und welche Angaben die Quellen unbestätigt lassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mix Studio Rezension",
    "targetKeywords": [
      "Mix Studio Rezension",
      "Mix Studio ComfyUI",
      "Mix Studio Installation",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio vs ComfyUI"
    ],
    "leadAnswerBlock": "**Mit Mix Studio erstellen und bearbeiten Sie Bilder und Videos auf Ihrem eigenen ComfyUI, vom Rechner oder Handy aus, mit gezielten Reglern statt Knotengraphen.** **Es ist unter GPL-3.0 kostenlos (Version 1.3.1 vom 25. Dezember 2026) und braucht ein laufendes ComfyUI, Git und Node.js 22 oder neuer.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ich ComfyUI mit Mix Studio vom Handy aus nutzen?",
        "answer": "Ja. Laut README läuft dieselbe touchfreundliche Oberfläche auf dem Rechner, auf einem Handy im selben WLAN oder privat über Tailscale; die Generierung übernimmt Ihr eigenes ComfyUI.",
        "bullets": [
          "Windows mit NVIDIA unterstützt laut README den vollen kuratierten Workflow-Satz; Apple Silicon erhält eine Metal-kompatible Teilmenge.",
          "Jede Plattform installiert sich als Git-Checkout, nicht als gepackte Anwendung; „Download ZIP“ von GitHub verhindert In-App-Updates.",
          "Die niedrigste geführte VRAM-Stufe sind 4 GB über eine ausgelagerte Flux-2-Klein-4B-Bearbeitung; für Bilder werden 16 GB, für Video 24 GB empfohlen.",
          "Prompts und Bilder können an einen entfernten Prompt-Anbieter wie OpenAI oder Gemini gehen, wenn Sie einen wählen."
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
        "label": "Bevor Sie Mix Studio installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Mix Studio?",
        "anchor": "what-is-mix-studio"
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
        "label": "So gelingt der Einstieg",
        "anchor": "getting-started"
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
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenschutz und Netzwerknutzung",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
            "text": "Mix Studio ist eine kostenlose lokale Weboberfläche, die einfache Bild- und Videoeinstellungen in ComfyUI-Graphen übersetzt und auf Ihrer eigenen ComfyUI-Installation ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren Git und Node.js, starten den Installer, der das Repository auscheckt, verbinden ihn mit ComfyUI, laden die genannten Modelldateien herunter und erzeugen dann in einem Browser-Tab am Rechner oder Smartphone."
          }
        ],
        "items": [
          "Pflege: Version 1.3.1 erschien am 25. Dezember 2026, das Repository stammt vom 4. Juli 2026; das Projekt ist also sehr aktiv, aber etwa sechs Monate alt. Eine Warnung vor veralteten Projekten entfällt.",
          "Lizenz: GPL-3.0 für Mix Studio selbst; ComfyUI, Custom Nodes und Modellgewichte behalten eigene Bedingungen, und die Gewichte von Qwen Image 2.1 sind nur für Forschung lizenziert.",
          "Datenfluss laut README: Die Galerie bleibt lokal; ein entfernter Prompt-Anbieter oder die intelligente Spracheingabe kann Prompts, Bilder oder Audio an OpenAI oder Gemini senden.",
          "Installer: eine Windows-.bat, ein macOS-.command-Skript und ein Linux-Git-Clone; keines ist eine gepackte App."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Angaben zu Qualität, Tempo und Hardware stammen aus Dokumentation und Releases des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Mix Studio installieren",
        "content": "**Mix Studio braucht ein laufendes ComfyUI, bevor es etwas erzeugen kann, und manche Optionen senden Prompts an entfernte Anbieter; lesen Sie beides vor dem ersten Start.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Installationsanleitung](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) braucht Mix Studio Git, Node.js 22 oder neuer und ein ComfyUI zum Verbinden; macOS und Linux brauchen eine quellbasierte ComfyUI-Umgebung, und die Installer sind Git-Checkouts, keine gepackten Apps.",
          "Daten, die den Rechner verlassen: Laut README können entfernte Prompt-Anbieter Prompts und Bilder erhalten, die intelligente Spracheingabe nutzt OpenAI auch mit lokalem Planer, in den Einstellungen gespeicherte Schlüssel liegen im Klartext in data/settings.json, und anonyme PostHog-Analytik ist nach einem Erststart-Hinweis standardmäßig aktiv.",
          "Vorsicht: Die Gewichte von Qwen Image 2.1 haben eine Nur-Forschung-Lizenz, manche Hugging-Face-Dateien erfordern eine Lizenzbestätigung, und die Anleitung nennt Speicherabstürze unter Windows mit fixiertem Speicher (Issue 79) samt Workaround über ComfyUI-Startparameter.",
          "Alternativen: [ComfyUI](/de/power-local-llm/comfyui-review), [InvokeAI](/de/power-local-llm/invokeai-review) oder [Stability Matrix](/de/power-local-llm/stability-matrix-review).",
          "Was diese Seite ergänzt: die ComfyUI-Abhängigkeit, die VRAM-Stufen, den Datenfluss und die Plattformgrenzen an einer Stelle."
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "Was ist Mix Studio?",
        "content": [
          "**Mix Studio ist eine lokale Weboberfläche für ComfyUI.** Laut README baut und sendet es ComfyUI-API-Graphen für Bilderzeugung, regionales Prompting, Bildbearbeitung, Videoerzeugung, Bewegungsübertragung und Hochskalierung, mit kuratierten Familien wie Krea 2, Flux 2 Klein, Qwen Image 2.1, MiniMax H3, LTX und Wan 2.2.",
          "Es läuft als Node.js-Server im Browser, mit einem Layout, das auch auf einem Smartphone im selben WLAN oder über Tailscale funktioniert. Der Code liegt unter [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio); die App ist auf der [KI-Werkzeuge-Seite](https://blackmixture.com/ai-tools) des Herstellers aufgeführt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Mix Studio installiert sich über ein Skript, das das Git-Repository auscheckt; es gibt keine gepackte ausführbare Datei.**"
        ],
        "columns": [
          "Option",
          "Download oder Link"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Download oder Link": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat); installiert bei Bedarf Git und Node.js über winget"
          },
          {
            "Option": "Mac (Apple Silicon)",
            "Download oder Link": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command), dann `zsh ~/Downloads/install_MixStudio.command`"
          },
          {
            "Option": "Linux",
            "Download oder Link": "Repository per `git clone` holen, dann `./start-mixstudio.sh` ausführen; siehe [Linux-Anleitung](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          },
          {
            "Option": "Preis",
            "Download oder Link": "Kostenlos (GPL-3.0)"
          },
          {
            "Option": "Website",
            "Download oder Link": "[blackmixture.com](https://blackmixture.com/ai-tools) und [Download-Seite](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "Option": "Quellcode",
            "Download oder Link": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Download oder Link": "Keine eigene Seite gefunden; siehe die Datenhinweise in der [Installationsanleitung](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          }
        ],
        "note": "Geprüfte Version: 1.3.1, laut GitHub-Release-Seite am 25. Dezember 2026 veröffentlicht und zum Zeitpunkt der Prüfung das jüngste Upstream-Update. Nutzen Sie nicht „Download ZIP“ von GitHub, wenn Sie In-App-Updates möchten; der Updater braucht einen echten Git-Checkout."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**Mix Studio selbst ist leichtgewichtig; die Modelle und die GPU hinter ComfyUI bestimmen die Hardware.**"
        ],
        "columns": [
          "Punkt",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Punkt": "Software",
            "Das sagen die Quellen": "Git, Node.js 22 oder neuer und ein laufendes ComfyUI; macOS und Linux brauchen eine quellbasierte ComfyUI-Umgebung"
          },
          {
            "Punkt": "Windows",
            "Das sagen die Quellen": "NVIDIA unterstützt den vollen kuratierten Workflow-Satz"
          },
          {
            "Punkt": "Linux",
            "Das sagen die Quellen": "NVIDIA über ein Quell-ComfyUI; AMD ROCm ist experimentell"
          },
          {
            "Punkt": "Mac",
            "Das sagen die Quellen": "Apple Silicon erhält eine Metal-kompatible Teilmenge; MiniMax H3, LTX 2.5, Wan 2.2 und SCAIL 2 sind nicht verfügbar"
          },
          {
            "Punkt": "VRAM",
            "Das sagen die Quellen": "Niedrigste geführte Stufe 4 GB (ausgelagerte Flux-2-Klein-4B-Bearbeitung); 16 GB für Bilder, 24 GB für Video empfohlen; keine Sperre"
          }
        ],
        "note": "Laut Anleitung beschreiben die VRAM-Angaben geführte Routen und keine Garantie, dass jede Auflösung oder Dauer passt; Arbeitsspeicher ist keine Installer-Voraussetzung."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So gelingt der Einstieg",
        "content": [
          "**Die Schritte folgen dem README und der Installationsanleitung des Projekts.**"
        ],
        "numberedItems": [
          {
            "title": "Installer holen",
            "whyItMatters": "Laden Sie die Windows-.bat oder die macOS-.command-Datei herunter oder klonen Sie unter Linux das Repository."
          },
          {
            "title": "Ausführen",
            "whyItMatters": "Öffnen Sie die .bat, führen Sie den zsh-Befehl aus oder starten Sie `./start-mixstudio.sh`; Mix Studio öffnet sich im Browser, unter Windows unter http://127.0.0.1:3300/."
          },
          {
            "title": "ComfyUI verbinden",
            "whyItMatters": "Die Einrichtung erkennt ein vorhandenes ComfyUI oder bietet unter Windows den ComfyUI-Desktop-Installer an; prüfen Sie vorher, dass ComfyUI erzeugen kann."
          },
          {
            "title": "Abhängigkeiten installieren",
            "whyItMatters": "Installieren Sie in der Generierungs-Einrichtung die fehlenden Node-Pakete und Modelldateien für die gewählten Workflows und bestätigen Sie Modelllizenzen."
          },
          {
            "title": "Wählen, wohin Prompts gehen",
            "whyItMatters": "Wählen Sie ein lokales Prompt-Modell (ComfyUI, Ollama, LM Studio oder ein OpenAI-kompatibler Server) oder einen entfernten Anbieter und prüfen Sie die Analytik-Einstellung."
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Workflow",
          "Niedrigste Stufe (VRAM)",
          "Empfohlen"
        ],
        "rows": [
          {
            "Workflow": "Flux 2 Klein 4B Bearbeitung",
            "Niedrigste Stufe (VRAM)": "4 GB",
            "Empfohlen": "16 GB"
          },
          {
            "Workflow": "Krea 2 Bild und Bearbeitung",
            "Niedrigste Stufe (VRAM)": "8 GB",
            "Empfohlen": "16 GB"
          },
          {
            "Workflow": "LTX 2.3, LTX Edit, 10Eros",
            "Niedrigste Stufe (VRAM)": "8 GB",
            "Empfohlen": "24 GB"
          },
          {
            "Workflow": "Wan 2.2 14B, SCAIL 2",
            "Niedrigste Stufe (VRAM)": "8 GB",
            "Empfohlen": "24 GB"
          },
          {
            "Workflow": "MiniMax H3",
            "Niedrigste Stufe (VRAM)": "12 GB",
            "Empfohlen": "24 GB"
          },
          {
            "Workflow": "Klein 9B, Qwen Edit",
            "Niedrigste Stufe (VRAM)": "16 GB",
            "Empfohlen": "24 GB"
          }
        ],
        "note": "Werte aus der [Installationsanleitung](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), keine Garantien. Die Prompt-Hilfe kann lokal über ComfyUI, Ollama, LM Studio oder einen OpenAI-kompatiblen Server laufen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Die folgenden Funktionen stammen aus dem README und den Anleitungen.**"
        ],
        "items": [
          "**Create und Edit.** Workflows mit Krea 2, Qwen Image 2.1, Flux 2 Klein und Qwen Image Edit mit LoRAs, Referenzbildern, Masken, Inpainting und Outpainting.",
          "**Region.** Rahmen mit eigenen Prompts, LoRA-Stapeln und Referenzbildern, die zu einer Erzeugung kombiniert werden.",
          "**Video.** MiniMax H3, LTX 2.3 und 2.5, Wan 2.2, Wan Animate 2 und SCAIL-2-Bewegungsübertragung.",
          "**Upscale und Bibliothek.** SeedVR2 und Ultimate SD Upscale sowie eine durchsuchbare Bibliothek mit Ordnern, Metadaten und wiederherstellbarem Papierkorb.",
          "**Profile und Smartphone-Zugriff.** Getrennte lokale Profile mit optionaler PIN, nutzbar vom Smartphone im selben WLAN oder über Tailscale.",
          "**3D (experimentell).** Ein Foto-zu-3D-Workflow, der laut README inkonsistente Geometrie oder Schwebeartefakte erzeugen kann."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Vom Sofa aus erzeugen.** `http://<IP des Rechners>:3300` auf einem Handy im selben WLAN öffnen; vorher dem Owner-Profil eine PIN geben ([Anleitung](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Mehrere Motive in einem Bild.** In Region Rahmen ziehen und jedem eigenen Prompt, LoRA-Stapel und Referenzbild geben.",
          "**Referenzen kombinieren.** In Edit bis zu drei Eingaben anlegen und mit `@` ein Bild im Prompt ansprechen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**GitHubs „Download ZIP“ verwenden.** Updates aus der App brauchen einen echten Git-Checkout ([Anleitung](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**127.0.0.1 auf dem Handy eintippen.** Dort ist das Handy gemeint; nutzen Sie die Adresse des Rechners und lassen Sie Node durch die Firewall.",
          "**Zu wenig Arbeitsspeicher unter Windows.** Die Anleitung rät, ComfyUI mit `--disable-pinned-memory --disable-async-offload` zu starten.",
          "**ComfyUI in einem getrennten Container betreiben.** Ein [offener Nutzerbericht](https://github.com/BlackMixture/Mix-Studio/issues/74) meldet, dass MiniMax-H3-Renderings dann abgelehnt werden."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerknutzung",
        "content": [
          "**Laut README bleibt die Galerie lokal, aber entfernte Prompt-Anbieter können Prompts und Bilder erhalten.** Die Anleitung ergänzt, dass die intelligente Spracheingabe auch mit lokalem Planer OpenAI nutzt und dass in den Einstellungen gespeicherte Schlüssel im Klartext in data/settings.json liegen und in Wiederherstellungs-Snapshots auftauchen können. Lokale Prompt-Optionen sind ComfyUI, Ollama, LM Studio und OpenAI-kompatible Server wie vLLM oder llama.cpp.",
          "Anonyme Produktanalytik nutzt standardmäßig PostHog nach einem Erststart-Hinweis; laut Anleitung werden nur App_Launched und Generation_Started mit einer öffentlichen Modellbezeichnung gesendet, und Sie können sie unter Einstellungen, Allgemein abschalten. Updates werden aus GitHub-Releases geholt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers; eine eigene Datenschutzerklärung wurde nicht gefunden."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Menschen mit leistungsfähiger NVIDIA-GPU unter Windows**, die ComfyUI bereits nutzen oder einrichten wollen und gezielte Regler statt Node-Graphen möchten.",
          "**ComfyUI-Nutzer, die eine smartphonetaugliche Oberfläche wollen**, die ihre Modelle, Custom Nodes und Warteschlange weiterverwendet.",
          "**Bastler, die eine Git-basierte Installation akzeptieren** und Modelllizenzen lesen, bevor sie Ergebnisse nutzen."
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
            "App": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Die knotenbasierte Engine, die Mix Studio ansteuert; Mix Studio ergänzt gezielte Regler darüber"
          },
          {
            "App": "[InvokeAI](/de/power-local-llm/invokeai-review)",
            "Plattformen": "Windows, Linux, Mac",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Hauptunterschied": "Bilderzeugungs-Arbeitsbereich mit eigener Leinwand und Engine, ohne ComfyUI"
          },
          {
            "App": "[Stability Matrix](/de/power-local-llm/stability-matrix-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Paketmanager, der mehrere Bild-Oberflächen installiert und startet, darunter ComfyUI"
          }
        ],
        "note": "ComfyUI für volle Knotenkontrolle, InvokeAI für eine Leinwand mit eigener Engine, Stability Matrix zum Verwalten mehrerer Oberflächen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Brauche ich ComfyUI für Mix Studio?",
            "a": "Ja. Mix Studio baut ComfyUI-Graphen und schickt sie an eine ComfyUI-Installation; die Einrichtung erkennt eine vorhandene oder bietet unter Windows den signierten ComfyUI-Desktop-Installer an."
          },
          {
            "q": "Wie viel VRAM braucht Mix Studio?",
            "a": "Die Anleitung nennt als niedrigste geführte Stufe 4 GB über eine ausgelagerte Flux-2-Klein-4B-Bearbeitung, empfiehlt 16 GB für Bilder und 24 GB für größere Videos und sagt, dass keine Sperre erzwungen wird. Das sind die Angaben des Herstellers."
          },
          {
            "q": "Sendet Mix Studio meine Prompts ins Netz?",
            "a": "Laut Dokumentation des Herstellers verlassen Prompts den Rechner, wenn Sie einen entfernten Prompt-Anbieter wie OpenAI oder Gemini wählen oder die intelligente Spracheingabe nutzen, die OpenAI verwendet. Die Galerie bleibt lokal, und anonyme PostHog-Analytik lässt sich in den Einstellungen abschalten."
          },
          {
            "q": "Was ist die aktuelle Version von Mix Studio?",
            "a": "Das neueste Release auf GitHub ist [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1), veröffentlicht am 25. Dezember 2026. Geprüft am 25. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Mix Studio ist laut README eine kostenlose lokale Weboberfläche unter GPL-3.0, die gezielte Bild- und Videoeinstellungen in ComfyUI-Graphen übersetzt, vom Smartphone aus nutzbar ist und sehr häufig aktualisiert wird. Dagegen braucht sie Git, Node.js 22 und ein laufendes ComfyUI, installiert sich als Git-Checkout statt als App, unterstützt den vollen Workflow-Satz nur unter Windows mit NVIDIA, kann Prompts an entfernte Anbieter senden, wenn Sie einen wählen, speichert API-Schlüssel im Klartext und hat Analytik nach einem Hinweis standardmäßig aktiv. Sie eignet sich für Menschen, die ComfyUI auf einer leistungsfähigen NVIDIA-GPU bereits betreiben oder einrichten wollen; wer eine gepackte Ein-Klick-App sucht, sollte zuerst die Alternativen ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Mix Studio auf GitHub](https://github.com/BlackMixture/Mix-Studio) — README, GPL-3.0-Lizenz und Release-Dateien, geprüft am 25. Dezember 2026.",
          "[Release Mix Studio v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — Veröffentlichungsdatum und Installer-Dateien.",
          "[Anleitung zu Installation und Betrieb](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — Einrichtung, Hardwarestufen, Datenschutz und bekannte Probleme.",
          "[KI-Werkzeuge-Seite von Black Mixture](https://blackmixture.com/ai-tools) und [Download-Seite](https://blackmixture.github.io/Mix-Studio/) — der Eintrag des Herstellers, geprüft am 25. Dezember 2026.",
          "[Changelog](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — der Eintrag zu 1.3.1 vom 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[ComfyUI-Rezension](/de/power-local-llm/comfyui-review) — die knotenbasierte Engine, die Mix Studio ansteuert.",
          "[InvokeAI-Rezension](/de/power-local-llm/invokeai-review) — ein Bilderzeugungs-Arbeitsbereich mit eigener Engine.",
          "[Stability-Matrix-Rezension](/de/power-local-llm/stability-matrix-review) — ein Paketmanager für Bilderzeugungs-Oberflächen.",
          "[Stable-Diffusion-Forge-Rezension](/de/power-local-llm/stable-diffusion-forge-review) — eine schnellere Stable-Diffusion-Weboberfläche.",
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
    "title": "Mix Studio Review: ComfyUI en el ordenador o el móvil",
    "seoTitle": "Mix Studio Review: ComfyUI en el ordenador o el móvil",
    "intro": "Mix Studio es una interfaz web local con licencia GPL-3.0 que construye y envía grafos de ComfyUI para generar imágenes, editar, crear vídeo y ampliar. Esta reseña refleja su README, la guía de instalación, el registro de cambios y la versión v1.3.1, según lo comprobado el 25 de diciembre de 2026.",
    "metaDescription": "Usa tu ComfyUI desde el ordenador o el móvil: Mix Studio ofrece controles claros para imagen, edición y vídeo en vez de grafos. Gratis, GPL-3.0.",
    "twitterDescription": "Usa tu ComfyUI desde el ordenador o el móvil: Mix Studio ofrece controles claros para imagen, edición y vídeo en vez de grafos. Gratis, GPL-3.0.",
    "audience": "Personas con GPU que quieren una interfaz más sencilla para ComfyUI y necesitan saber qué exige, qué sale del equipo, qué hardware admite y qué afirmaciones dejan sin confirmar las fuentes.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Mix Studio",
    "targetKeywords": [
      "reseña de Mix Studio",
      "Mix Studio ComfyUI",
      "instalar Mix Studio",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio vs ComfyUI"
    ],
    "leadAnswerBlock": "**Con Mix Studio creas y editas imágenes y vídeo en tu propio ComfyUI desde el ordenador o el móvil, con controles directos en lugar de grafos de nodos.** **Es gratuito bajo GPL-3.0 (versión 1.3.1 del 25 de diciembre de 2026) y necesita un ComfyUI en marcha, Git y Node.js 22 o posterior.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo usar ComfyUI desde el móvil con Mix Studio?",
        "answer": "Sí. Según el README, el mismo espacio táctil funciona en el ordenador que genera, en un móvil de la misma Wi-Fi o en privado por Tailscale; tu propio ComfyUI hace la generación.",
        "bullets": [
          "Según el README, Windows con NVIDIA admite el conjunto completo de flujos de trabajo; Apple silicon recibe un subconjunto compatible con Metal.",
          "Todas las plataformas se instalan como un checkout de Git, no como un ejecutable empaquetado; «Download ZIP» de GitHub impide las actualizaciones desde la app.",
          "El nivel guiado de VRAM más bajo es de 4 GB mediante una edición Flux 2 Klein 4B con descarga a la RAM; se recomiendan 16 GB para imágenes y 24 GB para vídeo.",
          "Los prompts y las imágenes pueden ir a un proveedor remoto de prompts como OpenAI o Gemini si eliges uno."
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
        "label": "Antes de instalar Mix Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Mix Studio?",
        "anchor": "what-is-mix-studio"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Cómo empezar",
        "anchor": "getting-started"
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
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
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
            "text": "Mix Studio es una interfaz web local y gratuita que convierte controles sencillos de imagen y vídeo en grafos de ComfyUI y los ejecuta en tu propia instalación de ComfyUI."
          },
          {
            "type": "plain-terms",
            "text": "Instalas Git y Node.js, ejecutas el instalador que clona el repositorio, lo conectas a ComfyUI, descargas los archivos de modelo que indica y generas desde una pestaña del navegador en tu equipo o en el móvil."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.3.1 se publicó el 25 de diciembre de 2026 y el repositorio data del 4 de julio de 2026, así que es muy activo pero tiene unos seis meses; no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: GPL-3.0 para Mix Studio; ComfyUI, los nodos personalizados y los pesos de modelos conservan sus propios términos, y los pesos de Qwen Image 2.1 son solo para investigación.",
          "Flujo de datos según el README: la galería queda en local; un proveedor remoto de prompts o la entrada de voz inteligente pueden enviar prompts, imágenes o audio a OpenAI o Gemini.",
          "Instaladores: un .bat de Windows, un script .command de macOS y un clon de Git en Linux; ninguno es una aplicación empaquetada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado en la práctica: lo que se dice sobre calidad, velocidad y hardware procede de la documentación y las versiones del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Mix Studio",
        "content": "**Mix Studio necesita un ComfyUI en funcionamiento antes de generar nada y algunas opciones envían prompts a proveedores remotos; léelo antes del primer arranque.**",
        "items": [
          "Lo que una instalación rápida no muestra: según la [guía de instalación](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), Mix Studio necesita Git, Node.js 22 o posterior y un ComfyUI al que conectarse; macOS y Linux requieren un entorno de ComfyUI basado en código fuente, y los instaladores son checkouts de Git, no aplicaciones empaquetadas.",
          "Datos que salen del equipo: el README dice que los proveedores remotos de prompts pueden recibir prompts e imágenes, la entrada de voz inteligente usa OpenAI incluso con un planificador local, las claves guardadas en Preferencias quedan en texto plano en data/settings.json y el análisis anónimo de PostHog está activo por defecto tras un aviso inicial.",
          "Ten cuidado: los pesos de Qwen Image 2.1 tienen licencia solo para investigación, algunos archivos de Hugging Face exigen aceptar una licencia y la guía menciona bloqueos de memoria en Windows con memoria fijada (incidencia 79), con una solución mediante parámetros de arranque de ComfyUI.",
          "Alternativas: [ComfyUI](/es/power-local-llm/comfyui-review), [InvokeAI](/es/power-local-llm/invokeai-review) o [Stability Matrix](/es/power-local-llm/stability-matrix-review).",
          "Lo que añade esta página: la dependencia de ComfyUI, los niveles de VRAM, el flujo de datos y los límites de plataforma en un solo lugar."
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "¿Qué es Mix Studio?",
        "content": [
          "**Mix Studio es una interfaz web local para ComfyUI.** Según el README, construye y envía grafos de la API de ComfyUI para generar imágenes, indicar regiones, editar imágenes, generar vídeo, transferir movimiento y ampliar, con familias seleccionadas como Krea 2, Flux 2 Klein, Qwen Image 2.1, MiniMax H3, LTX y Wan 2.2.",
          "Funciona como un servidor Node.js en el navegador, con un diseño que también sirve en un móvil en la misma red wifi o mediante Tailscale. El código está en [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio); la app figura en la [página de herramientas de IA](https://blackmixture.com/ai-tools) del autor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**Mix Studio se instala con un script que clona el repositorio de Git; no hay un ejecutable empaquetado.**"
        ],
        "columns": [
          "Opción",
          "Descarga o enlace"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Descarga o enlace": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat); instala Git y Node.js con winget si hace falta"
          },
          {
            "Opción": "Mac (Apple silicon)",
            "Descarga o enlace": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command), luego `zsh ~/Downloads/install_MixStudio.command`"
          },
          {
            "Opción": "Linux",
            "Descarga o enlace": "Clona el repositorio con `git clone` y ejecuta `./start-mixstudio.sh`; consulta la [guía de Linux](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          },
          {
            "Opción": "Precio",
            "Descarga o enlace": "Gratis (GPL-3.0)"
          },
          {
            "Opción": "Sitio web",
            "Descarga o enlace": "[blackmixture.com](https://blackmixture.com/ai-tools) y la [página de descarga](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "Opción": "Código fuente",
            "Descarga o enlace": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "Opción": "Política de privacidad",
            "Descarga o enlace": "No se encontró una página aparte; consulta las notas sobre datos en la [guía de instalación](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          }
        ],
        "note": "Versión revisada: 1.3.1, publicada el 25 de diciembre de 2026 según la página de versiones de GitHub, la última actualización upstream en el momento de la comprobación. No uses «Download ZIP» de GitHub si quieres actualizaciones desde la app; el actualizador necesita un checkout real de Git."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Qué necesitas",
        "content": [
          "**Mix Studio en sí es ligero; los modelos y la GPU que hay detrás de ComfyUI determinan el hardware.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Software",
            "Qué dicen las fuentes": "Git, Node.js 22 o posterior y un ComfyUI en marcha; macOS y Linux necesitan un entorno de ComfyUI basado en código fuente"
          },
          {
            "Elemento": "Windows",
            "Qué dicen las fuentes": "NVIDIA admite el conjunto completo de flujos de trabajo"
          },
          {
            "Elemento": "Linux",
            "Qué dicen las fuentes": "NVIDIA con un ComfyUI de código fuente; AMD ROCm es experimental"
          },
          {
            "Elemento": "Mac",
            "Qué dicen las fuentes": "Apple silicon recibe un subconjunto compatible con Metal; MiniMax H3, LTX 2.5, Wan 2.2 y SCAIL 2 no están disponibles"
          },
          {
            "Elemento": "VRAM",
            "Qué dicen las fuentes": "Nivel guiado más bajo 4 GB (edición Flux 2 Klein 4B con descarga); se recomiendan 16 GB para imágenes y 24 GB para vídeo; sin límite impuesto"
          }
        ],
        "note": "Según la guía, las cifras de VRAM describen rutas guiadas, no garantizan que quepa cada resolución o duración, y la RAM del sistema no es un requisito del instalador."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Cómo empezar",
        "content": [
          "**Los pasos siguen el README y la guía de instalación del proyecto.**"
        ],
        "numberedItems": [
          {
            "title": "Obtén el instalador",
            "whyItMatters": "Descarga el .bat de Windows o el .command de macOS, o clona el repositorio en Linux."
          },
          {
            "title": "Ejecútalo",
            "whyItMatters": "Abre el .bat, ejecuta el comando zsh o lanza `./start-mixstudio.sh`; Mix Studio se abre en el navegador, en Windows en http://127.0.0.1:3300/."
          },
          {
            "title": "Conecta ComfyUI",
            "whyItMatters": "La configuración detecta un ComfyUI existente o, en Windows, ofrece el instalador de ComfyUI Desktop; comprueba antes que ComfyUI puede generar."
          },
          {
            "title": "Instala las dependencias",
            "whyItMatters": "En la configuración de generación, instala los paquetes de nodos y los archivos de modelo que faltan para los flujos elegidos y acepta las licencias de los modelos."
          },
          {
            "title": "Elige adónde van los prompts",
            "whyItMatters": "Elige un modelo de prompts local (ComfyUI, Ollama, LM Studio o un servidor compatible con OpenAI) o un proveedor remoto, y revisa el ajuste de análisis."
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "columns": [
          "Flujo de trabajo",
          "VRAM guiada mínima",
          "Recomendada"
        ],
        "rows": [
          {
            "Flujo de trabajo": "Edición Flux 2 Klein 4B",
            "VRAM guiada mínima": "4 GB",
            "Recomendada": "16 GB"
          },
          {
            "Flujo de trabajo": "Imagen y edición Krea 2",
            "VRAM guiada mínima": "8 GB",
            "Recomendada": "16 GB"
          },
          {
            "Flujo de trabajo": "LTX 2.3, LTX Edit, 10Eros",
            "VRAM guiada mínima": "8 GB",
            "Recomendada": "24 GB"
          },
          {
            "Flujo de trabajo": "Wan 2.2 14B, SCAIL 2",
            "VRAM guiada mínima": "8 GB",
            "Recomendada": "24 GB"
          },
          {
            "Flujo de trabajo": "MiniMax H3",
            "VRAM guiada mínima": "12 GB",
            "Recomendada": "24 GB"
          },
          {
            "Flujo de trabajo": "Klein 9B, Qwen Edit",
            "VRAM guiada mínima": "16 GB",
            "Recomendada": "24 GB"
          }
        ],
        "note": "Cifras de la [guía de instalación](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), sin garantía. La ayuda con prompts puede ejecutarse en local con ComfyUI, Ollama, LM Studio o un servidor compatible con OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Las funciones siguientes proceden del README y las guías.**"
        ],
        "items": [
          "**Create y Edit.** Flujos con Krea 2, Qwen Image 2.1, Flux 2 Klein y Qwen Image Edit, con LoRA, imágenes de referencia, máscaras, inpainting y outpainting.",
          "**Region.** Recuadros con prompts, pilas de LoRA e imágenes de referencia propios que se combinan en una sola generación.",
          "**Vídeo.** MiniMax H3, LTX 2.3 y 2.5, Wan 2.2, Wan Animate 2 y transferencia de movimiento con SCAIL 2.",
          "**Ampliación y biblioteca.** SeedVR2 y Ultimate SD Upscale, además de una biblioteca con búsqueda, carpetas, metadatos y papelera recuperable.",
          "**Perfiles y acceso desde el móvil.** Perfiles locales separados con PIN opcional, utilizables desde un móvil en la misma wifi o mediante Tailscale.",
          "**3D (experimental).** Un flujo de foto a 3D que, según el README, puede producir geometría incoherente o artefactos flotantes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Generar desde el sofá.** Abre `http://<IP del ordenador>:3300` en un móvil de la misma Wi-Fi; pon antes un PIN al perfil Owner ([guía](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Varios sujetos en una imagen.** En Region, dibuja cajas y da a cada una su prompt, su pila de LoRA y su referencia.",
          "**Combinar referencias.** En Edit, añade hasta tres entradas y escribe `@` para nombrar una imagen en el prompt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Usar «Download ZIP» de GitHub.** Las actualizaciones desde la app requieren un checkout real de Git ([guía](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Escribir 127.0.0.1 en el móvil.** Ahí es el propio móvil; usa la dirección del ordenador y permite Node en el cortafuegos.",
          "**Quedarse sin memoria RAM en Windows.** La guía aconseja iniciar ComfyUI con `--disable-pinned-memory --disable-async-offload`.",
          "**Ejecutar ComfyUI en un contenedor aparte.** Un [informe de usuario abierto](https://github.com/BlackMixture/Mix-Studio/issues/74) indica que entonces se rechazan los renderizados MiniMax H3."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Según el README, la galería permanece en local, pero los proveedores remotos de prompts pueden recibir prompts e imágenes.** La guía añade que la entrada de voz inteligente usa OpenAI incluso con un planificador local y que las claves guardadas en Preferencias se almacenan en texto plano en data/settings.json y pueden aparecer en las instantáneas de recuperación. Las opciones locales de prompts incluyen ComfyUI, Ollama, LM Studio y servidores compatibles con OpenAI como vLLM o llama.cpp.",
          "El análisis anónimo del producto usa PostHog por defecto tras un aviso inicial; según la guía solo envía App_Launched y Generation_Started con una etiqueta pública de modelo, y puedes desactivarlo en Ajustes, General. Las actualizaciones se obtienen de las versiones de GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del fabricante; no se encontró una página de privacidad aparte."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Personas con una GPU NVIDIA potente en Windows** que ya usan o van a configurar ComfyUI y quieren controles directos en lugar de grafos de nodos.",
          "**Usuarios de ComfyUI que quieren una interfaz apta para el móvil** que reutilice sus modelos, nodos personalizados y cola.",
          "**Aficionados que aceptan una instalación basada en Git** y leen las licencias de los modelos antes de usar los resultados."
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
            "Diferencia clave": "El motor basado en nodos que Mix Studio maneja; Mix Studio añade controles directos encima"
          },
          {
            "App": "[InvokeAI](/es/power-local-llm/invokeai-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia clave": "Espacio de generación de imágenes con lienzo y motor propios, sin ComfyUI"
          },
          {
            "App": "[Stability Matrix](/es/power-local-llm/stability-matrix-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Gestor de paquetes que instala y lanza varias interfaces de imagen, incluida ComfyUI"
          }
        ],
        "note": "ComfyUI para control total de nodos, InvokeAI para un lienzo con motor propio, Stability Matrix para gestionar varias interfaces."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito ComfyUI para usar Mix Studio?",
            "a": "Sí. Mix Studio construye grafos de ComfyUI y los envía a una instalación de ComfyUI; su configuración detecta una existente o, en Windows, ofrece el instalador firmado de ComfyUI Desktop."
          },
          {
            "q": "¿Cuánta VRAM necesita Mix Studio?",
            "a": "La guía da un nivel guiado mínimo de 4 GB con una edición Flux 2 Klein 4B con descarga, recomienda 16 GB para imágenes y 24 GB para vídeos grandes, y dice que no se impone ningún límite. Son cifras del autor."
          },
          {
            "q": "¿Envía Mix Studio mis prompts a internet?",
            "a": "Según la documentación del fabricante, los prompts salen del equipo si eliges un proveedor remoto como OpenAI o Gemini o usas la entrada de voz inteligente, que usa OpenAI. La galería queda en local y el análisis anónimo de PostHog se puede desactivar en Ajustes."
          },
          {
            "q": "¿Cuál es la última versión de Mix Studio?",
            "a": "La última versión en GitHub es [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1), publicada el 25 de diciembre de 2026. Comprobado el 25 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Según su README, Mix Studio es una interfaz web local, gratuita y con licencia GPL-3.0 que convierte controles sencillos de imagen y vídeo en grafos de ComfyUI, funciona desde el móvil y se actualiza muy a menudo. En contra, necesita Git, Node.js 22 y un ComfyUI en marcha, se instala como checkout de Git y no como aplicación, admite el conjunto completo solo en Windows con NVIDIA, puede enviar prompts a proveedores remotos si eliges uno, guarda las claves de API en texto plano y tiene el análisis activo por defecto tras un aviso. Encaja con quien ya usa o está dispuesto a configurar ComfyUI en una GPU NVIDIA potente; quien busque una aplicación empaquetada de un clic debería mirar antes las alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Mix Studio en GitHub](https://github.com/BlackMixture/Mix-Studio) — README, licencia GPL-3.0 y archivos de la versión, comprobado el 25 de diciembre de 2026.",
          "[Versión Mix Studio v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — fecha de publicación y archivos de instalación.",
          "[Guía de instalación y operación](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — configuración, niveles de hardware, privacidad y problemas conocidos.",
          "[Página de herramientas de IA de Black Mixture](https://blackmixture.com/ai-tools) y [página de descarga](https://blackmixture.github.io/Mix-Studio/) — la ficha del autor, comprobada el 25 de diciembre de 2026.",
          "[Registro de cambios](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — la entrada de la 1.3.1 del 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ComfyUI](/es/power-local-llm/comfyui-review) — el motor basado en nodos que Mix Studio maneja.",
          "[Reseña de InvokeAI](/es/power-local-llm/invokeai-review) — un espacio de generación de imágenes con motor propio.",
          "[Reseña de Stability Matrix](/es/power-local-llm/stability-matrix-review) — un gestor de paquetes para interfaces de imagen.",
          "[Reseña de Stable Diffusion Forge](/es/power-local-llm/stable-diffusion-forge-review) — una interfaz web más rápida de Stable Diffusion.",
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
    "title": "Mix Studio Review : ComfyUI sur ordinateur ou téléphone",
    "seoTitle": "Mix Studio Review : ComfyUI sur ordinateur ou téléphone",
    "intro": "Mix Studio est une interface web locale sous licence GPL-3.0 qui construit et envoie des graphes ComfyUI pour la génération d’images, l’édition, la vidéo et l’agrandissement. Cet avis reflète son README, son guide d’installation, son journal des modifications et la version v1.3.1, vérifiés le 25 décembre 2026.",
    "metaDescription": "Utilisez votre ComfyUI sur ordinateur ou téléphone : Mix Studio offre des commandes ciblées pour image, retouche et vidéo, sans graphes. Gratuit.",
    "twitterDescription": "Utilisez votre ComfyUI sur ordinateur ou téléphone : Mix Studio offre des commandes ciblées pour image, retouche et vidéo, sans graphes. Gratuit.",
    "audience": "Les personnes équipées d’un GPU qui veulent une interface plus simple pour ComfyUI et doivent savoir ce qu’elle exige, ce qui quitte l’ordinateur, quel matériel elle prend en charge et quelles affirmations les sources laissent non confirmées.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis sur Mix Studio",
    "targetKeywords": [
      "avis sur Mix Studio",
      "Mix Studio ComfyUI",
      "installer Mix Studio",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio vs ComfyUI"
    ],
    "leadAnswerBlock": "**Avec Mix Studio, vous créez et retouchez images et vidéos sur votre propre ComfyUI, depuis l’ordinateur ou le téléphone, avec des commandes ciblées au lieu de graphes de nœuds.** **Il est gratuit sous GPL-3.0 (version 1.3.1 du 25 décembre 2026) et demande un ComfyUI fonctionnel, Git et Node.js 22 ou plus.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Puis-je utiliser ComfyUI depuis mon téléphone avec Mix Studio ?",
        "answer": "Oui. Selon le README, le même espace tactile fonctionne sur l’ordinateur de génération, sur un téléphone du même Wi-Fi ou en privé via Tailscale ; votre propre ComfyUI effectue la génération.",
        "bullets": [
          "D’après le README, Windows avec NVIDIA prend en charge l’ensemble des workflows sélectionnés ; Apple silicon reçoit un sous-ensemble compatible Metal.",
          "Chaque plateforme s’installe comme un dépôt Git cloné, pas comme un exécutable empaqueté ; le « Download ZIP » de GitHub empêche les mises à jour depuis l’application.",
          "Le palier guidé de VRAM le plus bas est de 4 Go via une édition Flux 2 Klein 4B déchargée en RAM ; 16 Go sont recommandés pour les images et 24 Go pour la vidéo.",
          "Les prompts et les images peuvent aller vers un fournisseur distant de prompts comme OpenAI ou Gemini si vous en choisissez un."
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
        "label": "Avant d’installer Mix Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Mix Studio ?",
        "anchor": "what-is-mix-studio"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Premiers pas",
        "anchor": "getting-started"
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
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Confidentialité et usage du réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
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
            "text": "Mix Studio est une interface web locale gratuite qui transforme des commandes simples d’image et de vidéo en graphes ComfyUI et les exécute sur votre propre installation de ComfyUI."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez Git et Node.js, lancez l’installeur qui clone le dépôt, le connectez à ComfyUI, téléchargez les fichiers de modèle indiqués, puis générez depuis un onglet de navigateur sur votre ordinateur ou votre téléphone."
          }
        ],
        "items": [
          "Maintenance : la version 1.3.1 est sortie le 25 décembre 2026 et le dépôt date du 4 juillet 2026, donc très actif mais vieux d’environ six mois ; aucun avertissement de projet abandonné ne s’applique.",
          "Licence : GPL-3.0 pour Mix Studio ; ComfyUI, les nœuds personnalisés et les poids de modèles gardent leurs propres conditions, et les poids de Qwen Image 2.1 sont réservés à la recherche.",
          "Flux de données selon le README : la galerie reste locale ; un fournisseur distant de prompts ou la saisie vocale intelligente peut envoyer prompts, images ou audio à OpenAI ou Gemini.",
          "Installeurs : un .bat Windows, un script .command macOS et un clone Git sous Linux ; aucun n’est une application empaquetée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en conditions réelles : les indications de qualité, de vitesse et de matériel viennent de la documentation et des versions du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Mix Studio",
        "content": "**Mix Studio exige un ComfyUI fonctionnel avant de pouvoir générer quoi que ce soit, et certaines options envoient des prompts à des fournisseurs distants ; lisez ceci avant le premier lancement.**",
        "items": [
          "Ce qu’une installation rapide ne montre pas : d’après le [guide d’installation](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), Mix Studio exige Git, Node.js 22 ou plus récent et un ComfyUI auquel se connecter ; macOS et Linux exigent un environnement ComfyUI issu des sources, et les installeurs sont des dépôts Git clonés, pas des applications empaquetées.",
          "Données qui quittent la machine : le README dit que les fournisseurs distants de prompts peuvent recevoir prompts et images, que la saisie vocale intelligente utilise OpenAI même avec un planificateur local, que les clés enregistrées dans les Préférences sont en clair dans data/settings.json et que l’analyse anonyme PostHog est active par défaut après un avis de premier lancement.",
          "Soyez prudent : les poids de Qwen Image 2.1 sont sous licence réservée à la recherche, certains fichiers Hugging Face exigent l’acceptation d’une licence, et le guide signale des plantages mémoire sous Windows avec la mémoire épinglée (ticket 79), avec une parade via des paramètres de lancement de ComfyUI.",
          "Alternatives : [ComfyUI](/fr/power-local-llm/comfyui-review), [InvokeAI](/fr/power-local-llm/invokeai-review) ou [Stability Matrix](/fr/power-local-llm/stability-matrix-review).",
          "Ce que cette page ajoute : la dépendance à ComfyUI, les paliers de VRAM, le flux de données et les limites de plateforme au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "Qu’est-ce que Mix Studio ?",
        "content": [
          "**Mix Studio est une interface web locale pour ComfyUI.** D’après le README, elle construit et envoie des graphes d’API ComfyUI pour la génération d’images, les prompts par région, l’édition d’images, la génération vidéo, le transfert de mouvement et l’agrandissement, avec des familles sélectionnées comme Krea 2, Flux 2 Klein, Qwen Image 2.1, MiniMax H3, LTX et Wan 2.2.",
          "Elle tourne comme un serveur Node.js dans le navigateur, avec une interface qui fonctionne aussi sur un téléphone connecté au même Wi-Fi ou via Tailscale. Le code se trouve sur [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio) ; l’application figure sur la [page d’outils d’IA](https://blackmixture.com/ai-tools) de l’éditeur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Mix Studio s’installe avec un script qui clone le dépôt Git ; il n’existe pas d’exécutable empaqueté.**"
        ],
        "columns": [
          "Option",
          "Téléchargement ou lien"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Téléchargement ou lien": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat) ; installe Git et Node.js via winget si nécessaire"
          },
          {
            "Option": "Mac (Apple silicon)",
            "Téléchargement ou lien": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command), puis `zsh ~/Downloads/install_MixStudio.command`"
          },
          {
            "Option": "Linux",
            "Téléchargement ou lien": "Clonez le dépôt avec `git clone`, puis lancez `./start-mixstudio.sh` ; voir le [guide Linux](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          },
          {
            "Option": "Prix",
            "Téléchargement ou lien": "Gratuit (GPL-3.0)"
          },
          {
            "Option": "Site web",
            "Téléchargement ou lien": "[blackmixture.com](https://blackmixture.com/ai-tools) et la [page de téléchargement](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "Option": "Code source",
            "Téléchargement ou lien": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "Option": "Politique de confidentialité",
            "Téléchargement ou lien": "Aucune page distincte trouvée ; voir les notes sur les données dans le [guide d’installation](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          }
        ],
        "note": "Version examinée : 1.3.1, publiée le 25 décembre 2026 d’après la page de version GitHub, dernière mise à jour amont au moment de la vérification. N’utilisez pas le « Download ZIP » de GitHub si vous voulez des mises à jour depuis l’application ; l’outil de mise à jour exige un vrai dépôt Git cloné."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Ce qu’il vous faut",
        "content": [
          "**Mix Studio lui-même est léger ; les modèles et le GPU derrière ComfyUI déterminent le matériel.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Logiciels",
            "Ce que disent les sources": "Git, Node.js 22 ou plus récent et un ComfyUI fonctionnel ; macOS et Linux exigent un environnement ComfyUI issu des sources"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "NVIDIA prend en charge l’ensemble des workflows sélectionnés"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "NVIDIA via un ComfyUI issu des sources ; AMD ROCm est expérimental"
          },
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Apple silicon reçoit un sous-ensemble compatible Metal ; MiniMax H3, LTX 2.5, Wan 2.2 et SCAIL 2 sont indisponibles"
          },
          {
            "Élément": "VRAM",
            "Ce que disent les sources": "Palier guidé le plus bas : 4 Go (édition Flux 2 Klein 4B déchargée) ; 16 Go recommandés pour les images, 24 Go pour la vidéo ; aucun seuil imposé"
          }
        ],
        "note": "D’après le guide, les chiffres de VRAM décrivent des parcours guidés et non la garantie que chaque résolution ou durée tiendra ; la RAM système n’est pas une exigence de l’installeur."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Premiers pas",
        "content": [
          "**Les étapes suivent le README et le guide d’installation du projet.**"
        ],
        "numberedItems": [
          {
            "title": "Récupérer l’installeur",
            "whyItMatters": "Téléchargez le .bat Windows ou le .command macOS, ou clonez le dépôt sous Linux."
          },
          {
            "title": "Le lancer",
            "whyItMatters": "Ouvrez le .bat, exécutez la commande zsh ou lancez `./start-mixstudio.sh` ; Mix Studio s’ouvre dans le navigateur, sous Windows sur http://127.0.0.1:3300/."
          },
          {
            "title": "Connecter ComfyUI",
            "whyItMatters": "La configuration détecte un ComfyUI existant ou, sous Windows, propose l’installeur de ComfyUI Desktop ; vérifiez d’abord que ComfyUI sait générer."
          },
          {
            "title": "Installer les dépendances",
            "whyItMatters": "Dans la configuration de génération, installez les paquets de nœuds et fichiers de modèle manquants pour les workflows choisis et acceptez les licences des modèles."
          },
          {
            "title": "Choisir où vont les prompts",
            "whyItMatters": "Choisissez un modèle de prompts local (ComfyUI, Ollama, LM Studio ou un serveur compatible OpenAI) ou un fournisseur distant, et vérifiez le réglage d’analyse."
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Workflow",
          "VRAM guidée minimale",
          "Recommandée"
        ],
        "rows": [
          {
            "Workflow": "Retouche Flux 2 Klein 4B",
            "VRAM guidée minimale": "4 Go",
            "Recommandée": "16 Go"
          },
          {
            "Workflow": "Image et retouche Krea 2",
            "VRAM guidée minimale": "8 Go",
            "Recommandée": "16 Go"
          },
          {
            "Workflow": "LTX 2.3, LTX Edit, 10Eros",
            "VRAM guidée minimale": "8 Go",
            "Recommandée": "24 Go"
          },
          {
            "Workflow": "Wan 2.2 14B, SCAIL 2",
            "VRAM guidée minimale": "8 Go",
            "Recommandée": "24 Go"
          },
          {
            "Workflow": "MiniMax H3",
            "VRAM guidée minimale": "12 Go",
            "Recommandée": "24 Go"
          },
          {
            "Workflow": "Klein 9B, Qwen Edit",
            "VRAM guidée minimale": "16 Go",
            "Recommandée": "24 Go"
          }
        ],
        "note": "Chiffres du [guide d’installation](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), sans garantie. L’aide aux prompts peut tourner en local avec ComfyUI, Ollama, LM Studio ou un serveur compatible OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les fonctions ci-dessous viennent du README et des guides.**"
        ],
        "items": [
          "**Create et Edit.** Workflows Krea 2, Qwen Image 2.1, Flux 2 Klein et Qwen Image Edit avec LoRA, images de référence, masques, inpainting et outpainting.",
          "**Region.** Des zones avec leurs propres prompts, piles de LoRA et images de référence, combinées en une seule génération.",
          "**Vidéo.** MiniMax H3, LTX 2.3 et 2.5, Wan 2.2, Wan Animate 2 et transfert de mouvement SCAIL 2.",
          "**Agrandissement et bibliothèque.** SeedVR2 et Ultimate SD Upscale, ainsi qu’une bibliothèque avec recherche, dossiers, métadonnées et corbeille récupérable.",
          "**Profils et accès depuis le téléphone.** Profils locaux séparés avec code PIN facultatif, utilisables depuis un téléphone sur le même Wi-Fi ou via Tailscale.",
          "**3D (expérimental).** Un workflow photo vers 3D qui, d’après le README, peut produire une géométrie incohérente ou des artefacts flottants."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Générer depuis le canapé.** Ouvrez `http://<IP de l’ordinateur>:3300` sur un téléphone du même Wi-Fi ; ajoutez d’abord un PIN au profil Owner ([guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Plusieurs sujets dans une image.** Dans Region, dessinez des cadres avec leur prompt, leur pile LoRA et leur image de référence.",
          "**Combiner des références.** Dans Edit, ajoutez jusqu’à trois entrées et tapez `@` pour désigner une image dans le prompt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser le « Download ZIP » de GitHub.** Les mises à jour intégrées exigent un vrai checkout Git ([guide](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Saisir 127.0.0.1 sur le téléphone.** Cela désigne le téléphone ; utilisez l’adresse de l’ordinateur et autorisez Node dans le pare-feu.",
          "**Manquer de mémoire vive sous Windows.** Le guide conseille de lancer ComfyUI avec `--disable-pinned-memory --disable-async-offload`.",
          "**Faire tourner ComfyUI dans un conteneur séparé.** Un [signalement d’utilisateur ouvert](https://github.com/BlackMixture/Mix-Studio/issues/74) indique que les rendus MiniMax H3 sont alors refusés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et usage du réseau",
        "content": [
          "**D’après le README, la galerie reste locale, mais les fournisseurs distants de prompts peuvent recevoir prompts et images.** Le guide ajoute que la saisie vocale intelligente utilise OpenAI même avec un planificateur local, et que les clés enregistrées dans les Préférences sont stockées en clair dans data/settings.json et peuvent figurer dans les instantanés de récupération. Les options locales de prompts comprennent ComfyUI, Ollama, LM Studio et des serveurs compatibles OpenAI comme vLLM ou llama.cpp.",
          "L’analyse anonyme du produit utilise PostHog par défaut après un avis de premier lancement ; d’après le guide, elle n’envoie que App_Launched et Generation_Started avec une étiquette publique de modèle, et vous pouvez la désactiver dans Réglages, Général. Les mises à jour proviennent des versions GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur ; aucune page de politique de confidentialité distincte n’a été trouvée."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les personnes dotées d’un GPU NVIDIA puissant sous Windows** qui utilisent déjà ComfyUI ou vont l’installer et préfèrent des commandes ciblées aux graphes de nœuds.",
          "**Les utilisateurs de ComfyUI qui veulent une interface adaptée au téléphone** réutilisant leurs modèles, nœuds personnalisés et file d’attente.",
          "**Les amateurs qui acceptent une installation basée sur Git** et lisent les licences des modèles avant d’utiliser les résultats."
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
            "Différence clé": "Le moteur à nœuds que Mix Studio pilote ; Mix Studio ajoute des commandes ciblées par-dessus"
          },
          {
            "Application": "[InvokeAI](/fr/power-local-llm/invokeai-review)",
            "Plateformes": "Windows, Linux, Mac",
            "Prix / licence": "Freemium / Apache-2.0",
            "Différence clé": "Espace de génération d’images avec son propre canevas et moteur, sans ComfyUI"
          },
          {
            "Application": "[Stability Matrix](/fr/power-local-llm/stability-matrix-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Gestionnaire de paquets qui installe et lance plusieurs interfaces d’image, dont ComfyUI"
          }
        ],
        "note": "ComfyUI pour la maîtrise totale des nœuds, InvokeAI pour un canevas avec son propre moteur, Stability Matrix pour gérer plusieurs interfaces."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il ComfyUI pour utiliser Mix Studio ?",
            "a": "Oui. Mix Studio construit des graphes ComfyUI et les envoie à une installation de ComfyUI ; sa configuration en détecte une existante ou, sous Windows, propose l’installeur signé de ComfyUI Desktop."
          },
          {
            "q": "De combien de VRAM Mix Studio a-t-il besoin ?",
            "a": "Le guide donne un palier guidé minimal de 4 Go via une édition Flux 2 Klein 4B déchargée, recommande 16 Go pour les images et 24 Go pour les grosses vidéos, et indique qu’aucun seuil n’est imposé. Ce sont les chiffres de l’éditeur."
          },
          {
            "q": "Mix Studio envoie-t-il mes prompts en ligne ?",
            "a": "Selon la documentation de l’éditeur, les prompts quittent l’ordinateur si vous choisissez un fournisseur distant comme OpenAI ou Gemini ou utilisez la saisie vocale intelligente, qui passe par OpenAI. La galerie reste locale et l’analyse anonyme PostHog se désactive dans les réglages."
          },
          {
            "q": "Quelle est la dernière version de Mix Studio ?",
            "a": "La dernière version sur GitHub est [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1), publiée le 25 décembre 2026. Vérifié le 25 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "D’après son README, Mix Studio est une interface web locale gratuite, sous GPL-3.0, qui transforme des commandes simples d’image et de vidéo en graphes ComfyUI, fonctionne depuis un téléphone et reçoit des mises à jour très fréquentes. En contrepartie, elle exige Git, Node.js 22 et un ComfyUI fonctionnel, s’installe comme un dépôt Git cloné plutôt que comme une application, ne prend en charge l’ensemble des workflows que sous Windows avec NVIDIA, peut envoyer des prompts à des fournisseurs distants si vous en choisissez un, enregistre les clés d’API en clair et active l’analyse par défaut après un avis. Elle convient à ceux qui utilisent déjà ComfyUI ou sont prêts à l’installer sur un GPU NVIDIA puissant ; qui cherche une application empaquetée en un clic devrait d’abord regarder les alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Mix Studio sur GitHub](https://github.com/BlackMixture/Mix-Studio) — README, licence GPL-3.0 et fichiers de la version, vérifiés le 25 décembre 2026.",
          "[Version Mix Studio v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — date de publication et fichiers d’installation.",
          "[Guide d’installation et d’exploitation](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — configuration, paliers matériels, confidentialité et problèmes connus.",
          "[Page d’outils d’IA de Black Mixture](https://blackmixture.com/ai-tools) et [page de téléchargement](https://blackmixture.github.io/Mix-Studio/) — la fiche de l’éditeur, vérifiée le 25 décembre 2026.",
          "[Journal des modifications](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — l’entrée 1.3.1 du 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur ComfyUI](/fr/power-local-llm/comfyui-review) — le moteur à nœuds que Mix Studio pilote.",
          "[Avis sur InvokeAI](/fr/power-local-llm/invokeai-review) — un espace de génération d’images avec son propre moteur.",
          "[Avis sur Stability Matrix](/fr/power-local-llm/stability-matrix-review) — un gestionnaire de paquets pour interfaces d’image.",
          "[Avis sur Stable Diffusion Forge](/fr/power-local-llm/stable-diffusion-forge-review) — une interface web Stable Diffusion plus rapide.",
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
    "title": "Mix Studioレビュー：ComfyUIをスマホでも",
    "seoTitle": "Mix Studioレビュー：ComfyUIをスマホでも",
    "intro": "Mix Studioは、画像生成、編集、動画、アップスケール向けのComfyUIグラフを組み立てて送信する、GPL-3.0のローカルWebインターフェースです。本レビューは、2026年12月25日に確認したREADME、インストールガイド、変更履歴、v1.3.1リリースの内容を反映しています。",
    "metaDescription": "自分のComfyUIをPCでもスマホでも。Mix Studioはノードグラフの代わりに、画像・編集・動画のわかりやすい操作画面を提供します。GPL-3.0で無料。",
    "twitterDescription": "自分のComfyUIをPCでもスマホでも。Mix Studioはノードグラフの代わりに、画像・編集・動画のわかりやすい操作画面を提供します。GPL-3.0で無料。",
    "audience": "GPUを持ち、ComfyUIをより簡単に使いたい方で、必要条件、外部へ出るデータ、対応ハードウェア、出典が未確認とする主張を知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mix Studio レビュー",
    "targetKeywords": [
      "Mix Studio レビュー",
      "Mix Studio ComfyUI",
      "Mix Studio インストール",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio ComfyUI 比較"
    ],
    "leadAnswerBlock": "**Mix Studioを使うと、自分のComfyUIでの画像・動画の生成と編集を、ノードグラフではなく絞り込まれた操作画面で、PCからもスマホからも行えます。** **GPL-3.0で無料（バージョン1.3.1、2026年12月25日公開）で、動作するComfyUI、Git、Node.js 22以降が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Mix StudioでComfyUIをスマホから使えますか？",
        "answer": "はい。READMEによれば、同じタッチ向け画面が生成用PC、同じWi-Fi上のスマホ、またはTailscale経由で使え、生成は自分のComfyUIが行います。",
        "bullets": [
          "READMEによると、NVIDIA搭載のWindowsが選定済みワークフロー一式に対応し、Apple siliconにはMetal互換の一部が提供されます。",
          "どのプラットフォームもGitチェックアウトとしてインストールされ、パッケージ化された実行ファイルではありません。GitHubの「Download ZIP」ではアプリ内更新が使えません。",
          "ガイド付きの最小VRAMは、オフロードしたFlux 2 Klein 4B編集経路による4GBです。画像には16GB、動画には24GBが推奨されています。",
          "リモートのプロンプトプロバイダー（OpenAIやGeminiなど）を選ぶと、プロンプトや画像が送られることがあります。"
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
        "label": "Mix Studioをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Mix Studioとは",
        "anchor": "what-is-mix-studio"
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
        "label": "始め方",
        "anchor": "getting-started"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できた機能",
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
        "label": "プライバシーとネットワーク利用",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "Mix Studioは、シンプルな画像・動画の操作をComfyUIグラフに変換し、お使いのComfyUI上で実行する無料のローカルWebインターフェースです。"
          },
          {
            "type": "plain-terms",
            "text": "GitとNode.jsを入れ、リポジトリをチェックアウトするインストーラーを実行し、ComfyUIに接続して、案内されるモデルファイルをダウンロードしたあと、パソコンやスマートフォンのブラウザから生成します。"
          }
        ],
        "items": [
          "メンテナンス：バージョン1.3.1は2026年12月25日に公開され、リポジトリは2026年7月4日の作成です。非常に活発ですが約6か月のプロジェクトで、放置プロジェクトの警告は該当しません。",
          "ライセンス：Mix Studio自体はGPL-3.0です。ComfyUI、カスタムノード、モデルの重みはそれぞれ別の条件で、Qwen Image 2.1の重みは研究用途のみです。",
          "データの流れ（READMEによる）：ギャラリーはローカルに残ります。リモートのプロンプトプロバイダーやスマート音声入力は、プロンプト、画像、音声をOpenAIやGeminiへ送ることがあります。",
          "インストーラー：Windowsは.bat、macOSは.commandスクリプト、LinuxはGitクローンで、パッケージ化されたアプリはありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。品質・速度・ハードウェアの記述はプロジェクトのドキュメントとリリースに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mix Studioをインストールする前に",
        "content": "**Mix Studioは、動作するComfyUIがなければ何も生成できず、一部のオプションはプロンプトをリモートのプロバイダーへ送ります。初回起動の前に両方をお読みください。**",
        "items": [
          "手軽なインストールでは分からないこと：[インストールガイド](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)によると、Mix StudioにはGit、Node.js 22以降、接続先のComfyUIが必要です。macOSとLinuxではソースベースのComfyUI環境が必要で、インストーラーはGitチェックアウトでありパッケージ化されたアプリではありません。",
          "端末の外へ出るデータ：READMEによると、リモートのプロンプトプロバイダーはプロンプトと画像を受け取ることがあり、スマート音声入力はローカルのプランナーを使ってもOpenAIを使い、設定に保存したキーはdata/settings.jsonに平文で保存され、匿名のPostHog分析は初回起動時の通知のあと既定で有効です。",
          "注意：Qwen Image 2.1の重みは研究用途限定のライセンスで、一部のHugging Faceファイルはライセンスへの同意が必要です。ガイドにはピン留めメモリを使うWindowsでのメモリクラッシュ（issue 79）と、ComfyUI起動オプションによる回避策も記載されています。",
          "代替案：[ComfyUI](/ja/power-local-llm/comfyui-review)、[InvokeAI](/ja/power-local-llm/invokeai-review)、[Stability Matrix](/ja/power-local-llm/stability-matrix-review)。",
          "このページが加えること：ComfyUIへの依存、VRAMの目安、データの流れ、プラットフォームの制限を一か所にまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "Mix Studioとは",
        "content": [
          "**Mix Studioは、ComfyUI向けのローカルWebインターフェースです。** READMEによると、画像生成、領域指定プロンプト、画像編集、動画生成、モーション転送、アップスケール用のComfyUI APIグラフを組み立てて送信し、Krea 2、Flux 2 Klein、Qwen Image 2.1、MiniMax H3、LTX、Wan 2.2などの選定済みモデルファミリーを備えています。",
          "ブラウザで動くNode.jsサーバーとして動作し、同じWi-Fi上のスマートフォンやTailscale経由でも使えるレイアウトです。コードは[BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)にあり、アプリは作者の[AIツールページ](https://blackmixture.com/ai-tools)に掲載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Mix StudioはGitリポジトリをチェックアウトするスクリプトでインストールします。パッケージ化された実行ファイルはありません。**"
        ],
        "columns": [
          "入手先",
          "ダウンロードまたはリンク"
        ],
        "rows": [
          {
            "入手先": "Windows",
            "ダウンロードまたはリンク": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat)。必要ならwingetでGitとNode.jsをインストールします"
          },
          {
            "入手先": "Mac（Apple silicon）",
            "ダウンロードまたはリンク": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command)を保存し、`zsh ~/Downloads/install_MixStudio.command`を実行"
          },
          {
            "入手先": "Linux",
            "ダウンロードまたはリンク": "`git clone`でリポジトリを取得し、`./start-mixstudio.sh`を実行。[Linuxセットアップガイド](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)を参照"
          },
          {
            "入手先": "価格",
            "ダウンロードまたはリンク": "無料（GPL-3.0）"
          },
          {
            "入手先": "ウェブサイト",
            "ダウンロードまたはリンク": "[blackmixture.com](https://blackmixture.com/ai-tools)と[ダウンロードページ](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "入手先": "ソースコード",
            "ダウンロードまたはリンク": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "入手先": "プライバシーポリシー",
            "ダウンロードまたはリンク": "独立したページは見つかりませんでした。[インストールガイド](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)のデータに関する記述を参照"
          }
        ],
        "note": "確認したバージョン：1.3.1。GitHubのリリースページによると2026年12月25日に公開され、確認時点で最新のアップストリーム更新です。アプリ内更新を使いたい場合はGitHubの「Download ZIP」を使わないでください。更新機能には本物のGitチェックアウトが必要です。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**Mix Studio自体は軽量で、ハードウェアはモデルとComfyUIの裏にあるGPUで決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "ソフトウェア",
            "情報源の記載": "Git、Node.js 22以降、動作するComfyUI。macOSとLinuxではソースベースのComfyUI環境が必要"
          },
          {
            "項目": "Windows",
            "情報源の記載": "NVIDIAで選定済みワークフロー一式に対応"
          },
          {
            "項目": "Linux",
            "情報源の記載": "ソースのComfyUI経由でNVIDIA。AMD ROCmは実験的"
          },
          {
            "項目": "Mac",
            "情報源の記載": "Apple siliconにはMetal互換の一部。MiniMax H3、LTX 2.5、Wan 2.2、SCAIL 2は利用不可"
          },
          {
            "項目": "VRAM",
            "情報源の記載": "ガイド付きの最小は4GB（オフロードしたFlux 2 Klein 4B編集）。推奨は画像16GB、動画24GB。上限による制限はなし"
          }
        ],
        "note": "ガイドによると、VRAMの目安はガイド付き経路の評価であり、あらゆる解像度や長さが収まる保証ではありません。システムRAMはインストーラーの要件ではありません。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "始め方",
        "content": [
          "**手順はプロジェクトのREADMEとインストールガイドに沿っています。**"
        ],
        "numberedItems": [
          {
            "title": "インストーラーを入手",
            "whyItMatters": "Windows用の.batまたはmacOS用の.commandをダウンロードするか、Linuxではリポジトリをクローンします。"
          },
          {
            "title": "実行",
            "whyItMatters": ".batを開くか、zshコマンドまたは`./start-mixstudio.sh`を実行します。Mix Studioがブラウザで開き、Windowsではhttp://127.0.0.1:3300/になります。"
          },
          {
            "title": "ComfyUIに接続",
            "whyItMatters": "セットアップが既存のComfyUIを検出するか、WindowsではComfyUI Desktopインストーラーを案内します。接続前にComfyUIで生成できることを確認してください。"
          },
          {
            "title": "依存関係をインストール",
            "whyItMatters": "生成セットアップで、選んだワークフローに必要な不足ノードパックとモデルファイルをインストールし、モデルのライセンスに同意します。"
          },
          {
            "title": "プロンプトの送信先を決める",
            "whyItMatters": "ローカルのプロンプトモデル（ComfyUI、Ollama、LM Studio、OpenAI互換サーバー）かリモートプロバイダーを選び、分析の設定を確認します。"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "columns": [
          "ワークフロー",
          "最低の目安VRAM",
          "推奨"
        ],
        "rows": [
          {
            "ワークフロー": "Flux 2 Klein 4B編集",
            "最低の目安VRAM": "4 GB",
            "推奨": "16 GB"
          },
          {
            "ワークフロー": "Krea 2の画像と編集",
            "最低の目安VRAM": "8 GB",
            "推奨": "16 GB"
          },
          {
            "ワークフロー": "LTX 2.3、LTX Edit、10Eros",
            "最低の目安VRAM": "8 GB",
            "推奨": "24 GB"
          },
          {
            "ワークフロー": "Wan 2.2 14B、SCAIL 2",
            "最低の目安VRAM": "8 GB",
            "推奨": "24 GB"
          },
          {
            "ワークフロー": "MiniMax H3",
            "最低の目安VRAM": "12 GB",
            "推奨": "24 GB"
          },
          {
            "ワークフロー": "Klein 9B、Qwen Edit",
            "最低の目安VRAM": "16 GB",
            "推奨": "24 GB"
          }
        ],
        "note": "[インストールガイド](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)の目安で、保証ではありません。プロンプト補助はComfyUI、Ollama、LM Studio、OpenAI互換サーバーでローカル実行できます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の機能はREADMEと各ガイドに基づきます。**"
        ],
        "items": [
          "**CreateとEdit。** Krea 2、Qwen Image 2.1、Flux 2 Klein、Qwen Image Editのワークフローで、LoRA、参照画像、マスク、インペイント、アウトペイントに対応します。",
          "**Region。** 領域ごとに独自のプロンプト、LoRAスタック、参照画像を設定し、1つの生成にまとめます。",
          "**動画。** MiniMax H3、LTX 2.3と2.5、Wan 2.2、Wan Animate 2、SCAIL 2によるモーション転送。",
          "**アップスケールとライブラリ。** SeedVR2とUltimate SD Upscale、フォルダー、メタデータ、復元可能なごみ箱を備えた検索可能なライブラリ。",
          "**プロファイルとスマートフォンからの利用。** 任意のPIN付きの分離されたローカルプロファイルで、同じWi-FiまたはTailscale経由のスマートフォンから使えます。",
          "**3D（実験的）。** READMEによると、写真から3Dを作るワークフローは、形状が不整合になったり浮遊物が出たりすることがあります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**ソファから生成。** 同じWi-Fiのスマホで `http://<PCのIP>:3300` を開きます。先にOwnerプロフィールにPINを設定してください（[ガイド](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)）。",
          "**1枚に複数の主題。** Regionで枠を描き、それぞれにプロンプト、LoRA、参照画像を指定します。",
          "**参照画像の組み合わせ。** Editで最大3枚を追加し、`@`でプロンプト内の画像を指定します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**GitHubの「Download ZIP」を使う。** アプリ内更新には本物のGitチェックアウトが必要です（[ガイド](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)）。",
          "**スマホに127.0.0.1を入力する。** スマホ自身を指します。PCのアドレスを使い、ファイアウォールでNodeを許可します。",
          "**WindowsでRAMが不足する。** ガイドはComfyUIを `--disable-pinned-memory --disable-async-offload` で起動する方法を勧めています。",
          "**ComfyUIを別コンテナで動かす。** [未解決のユーザー報告](https://github.com/BlackMixture/Mix-Studio/issues/74)では、MiniMax H3の生成が拒否されます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとネットワーク利用",
        "content": [
          "**READMEによると、ギャラリーはローカルに残りますが、リモートのプロンプトプロバイダーはプロンプトと画像を受け取ることがあります。** ガイドによると、スマート音声入力はローカルのプランナーを使ってもOpenAIを使い、設定に保存したキーはdata/settings.jsonに平文で保存されて復旧用スナップショットに含まれることがあります。ローカルのプロンプト用オプションには、ComfyUI、Ollama、LM Studio、vLLMやllama.cppなどのOpenAI互換サーバーがあります。",
          "匿名の製品分析は、初回起動時の通知のあと既定でPostHogを使います。ガイドによるとApp_LaunchedとGeneration_Startedを公開モデル名とともに送るだけで、設定の一般から無効にできます。更新はGitHubのリリースから取得されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。独立したプライバシーポリシーのページは見つかりませんでした。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**WindowsでNVIDIAの高性能GPUを持つ方**で、すでにComfyUIを使っているか導入する予定があり、ノードグラフより絞られた操作を望む方。",
          "**スマートフォンでも使えるフロントエンドを求めるComfyUIユーザー**で、モデル、カスタムノード、キューをそのまま使いたい方。",
          "**Gitベースのインストールを許容できる愛好家**で、生成物を使う前にモデルのライセンスを読む方。"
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
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料 / GPL-3.0",
            "主な違い": "Mix Studioが操作するノードベースのエンジン。Mix Studioはその上に絞った操作を加えます"
          },
          {
            "アプリ": "[InvokeAI](/ja/power-local-llm/invokeai-review)",
            "対応プラットフォーム": "Windows、Linux、Mac",
            "価格／ライセンス": "フリーミアム / Apache-2.0",
            "主な違い": "独自のキャンバスとエンジンを持つ画像生成ワークスペースで、ComfyUIは不要"
          },
          {
            "アプリ": "[Stability Matrix](/ja/power-local-llm/stability-matrix-review)",
            "対応プラットフォーム": "Windows、Mac、Linux",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "ComfyUIを含む複数の画像UIをインストール・起動するパッケージマネージャー"
          }
        ],
        "note": "ノードを自由に組むならComfyUI、独自エンジンのキャンバスならInvokeAI、複数UIの管理ならStability Matrixです。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Mix Studioを使うにはComfyUIが必要ですか？",
            "a": "はい。Mix StudioはComfyUIグラフを組み立ててComfyUIに送ります。セットアップは既存のComfyUIを検出するか、Windowsでは署名済みのComfyUI Desktopインストーラーを案内します。"
          },
          {
            "q": "Mix StudioにはどれくらいのVRAMが必要ですか？",
            "a": "ガイドでは、オフロードしたFlux 2 Klein 4B編集経路で最小4GB、画像には16GB、大きな動画には24GBが推奨で、強制的な上限はないとされています。これらは作者の数値です。"
          },
          {
            "q": "Mix Studioはプロンプトをオンラインに送りますか？",
            "a": "開発元のドキュメントによると、OpenAIやGeminiなどのリモートプロンプトプロバイダーを選ぶか、OpenAIを使うスマート音声入力を使うと、プロンプトがパソコンの外へ出ます。ギャラリーはローカルに残り、匿名のPostHog分析は設定で無効にできます。"
          },
          {
            "q": "Mix Studioの最新バージョンは何ですか？",
            "a": "GitHubの最新リリースは[v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1)で、2026年12月25日に公開されました。2026年12月25日に確認しました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "READMEによると、Mix Studioはシンプルな画像・動画の操作をComfyUIグラフに変換する無料のGPL-3.0ローカルWebインターフェースで、スマートフォンから使え、更新も非常に頻繁です。一方で、Git、Node.js 22、動作するComfyUIが必要で、アプリではなくGitチェックアウトとしてインストールされ、全ワークフローに対応するのはNVIDIA搭載のWindowsのみ、リモートプロバイダーを選べばプロンプトが送られることがあり、APIキーは平文で保存され、通知のあと分析が既定で有効です。ComfyUIをすでに使っている、または高性能なNVIDIA GPUで導入する意思のある方に向いています。パッケージ化されたワンクリックのアプリを望む方は、先に代替案をご覧ください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHubのMix Studio](https://github.com/BlackMixture/Mix-Studio) — README、GPL-3.0ライセンス、リリースファイル。2026年12月25日に確認しました。",
          "[Mix Studio v1.3.1リリース](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — 公開日とインストーラーファイル。",
          "[インストールと運用のガイド](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — セットアップ、ハードウェアの目安、プライバシー、既知の問題。",
          "[Black MixtureのAIツールページ](https://blackmixture.com/ai-tools)と[ダウンロードページ](https://blackmixture.github.io/Mix-Studio/) — 作者の掲載。2026年12月25日に確認しました。",
          "[変更履歴](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — 2026年12月25日付けの1.3.1の項目。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ComfyUIレビュー](/ja/power-local-llm/comfyui-review) — Mix Studioが操作するノードベースのエンジン。",
          "[InvokeAIレビュー](/ja/power-local-llm/invokeai-review) — 独自のエンジンを持つ画像生成ワークスペース。",
          "[Stability Matrixレビュー](/ja/power-local-llm/stability-matrix-review) — 画像生成UI向けのパッケージマネージャー。",
          "[Stable Diffusion Forgeレビュー](/ja/power-local-llm/stable-diffusion-forge-review) — より高速なStable Diffusion Web UI。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの完全なカタログ。"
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
    "title": "Mix Studio Review: ComfyUI no computador ou no celular",
    "seoTitle": "Mix Studio Review: ComfyUI no computador ou no celular",
    "intro": "O Mix Studio é uma interface web local sob licença GPL-3.0 que monta e envia grafos do ComfyUI para geração de imagens, edição, vídeo e ampliação. Esta análise reflete o README, o guia de instalação, o changelog e a versão v1.3.1, conforme verificado em 25 de dezembro de 2026.",
    "metaDescription": "Use seu ComfyUI no computador ou no celular: o Mix Studio traz controles diretos para imagem, edição e vídeo em vez de grafos. Grátis, GPL-3.0.",
    "twitterDescription": "Use seu ComfyUI no computador ou no celular: o Mix Studio traz controles diretos para imagem, edição e vídeo em vez de grafos. Grátis, GPL-3.0.",
    "audience": "Pessoas com GPU que querem uma interface mais simples para o ComfyUI e precisam saber o que ela exige, o que sai do computador, que hardware aceita e quais afirmações as fontes deixam sem confirmação.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Mix Studio",
    "targetKeywords": [
      "análise do Mix Studio",
      "Mix Studio ComfyUI",
      "instalar Mix Studio",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio vs ComfyUI"
    ],
    "leadAnswerBlock": "**Com o Mix Studio você cria e edita imagens e vídeos no seu próprio ComfyUI, pelo computador ou celular, com controles diretos em vez de grafos de nós.** **É gratuito sob GPL-3.0 (versão 1.3.1, de 25 de dezembro de 2026) e exige um ComfyUI funcionando, Git e Node.js 22 ou mais novo.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso usar o ComfyUI pelo celular com o Mix Studio?",
        "answer": "Sim. Segundo o README, o mesmo espaço otimizado para toque funciona no computador que gera, em um celular na mesma Wi-Fi ou em privado pelo Tailscale; o seu ComfyUI faz a geração.",
        "bullets": [
          "Segundo o README, o Windows com NVIDIA aceita o conjunto completo de fluxos selecionados; o Apple silicon recebe um subconjunto compatível com Metal.",
          "Toda plataforma é instalada como um checkout do Git, não como um executável empacotado; o «Download ZIP» do GitHub impede as atualizações dentro do app.",
          "A menor faixa guiada de VRAM é de 4 GB, com uma edição Flux 2 Klein 4B descarregada para a RAM; recomendam-se 16 GB para imagens e 24 GB para vídeo.",
          "Prompts e imagens podem ir para um provedor remoto de prompts, como OpenAI ou Gemini, se você escolher um."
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
        "label": "Antes de instalar o Mix Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Mix Studio?",
        "anchor": "what-is-mix-studio"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Como começar",
        "anchor": "getting-started"
      },
      {
        "label": "Modelos locais suportados",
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
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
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
            "text": "O Mix Studio é uma interface web local e gratuita que transforma controles simples de imagem e vídeo em grafos do ComfyUI e os executa na sua própria instalação do ComfyUI."
          },
          {
            "type": "plain-terms",
            "text": "Você instala Git e Node.js, executa o instalador que clona o repositório, conecta ao ComfyUI, baixa os arquivos de modelo indicados e gera a partir de uma aba do navegador no computador ou no celular."
          }
        ],
        "items": [
          "Manutenção: a versão 1.3.1 saiu em 25 de dezembro de 2026 e o repositório é de 4 de julho de 2026, ou seja, muito ativo, mas com cerca de seis meses; nenhum aviso de projeto abandonado se aplica.",
          "Licença: GPL-3.0 para o Mix Studio; o ComfyUI, os nós personalizados e os pesos de modelos mantêm seus próprios termos, e os pesos do Qwen Image 2.1 são apenas para pesquisa.",
          "Fluxo de dados segundo o README: a galeria fica local; um provedor remoto de prompts ou a entrada de voz inteligente pode enviar prompts, imagens ou áudio à OpenAI ou ao Gemini.",
          "Instaladores: um .bat do Windows, um script .command do macOS e um clone do Git no Linux; nenhum é um aplicativo empacotado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: o que se diz sobre qualidade, velocidade e hardware vem da documentação e das versões do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Mix Studio",
        "content": "**O Mix Studio precisa de um ComfyUI funcionando antes de gerar qualquer coisa, e algumas opções enviam prompts a provedores remotos; leia os dois pontos antes da primeira execução.**",
        "items": [
          "O que uma instalação rápida não mostra: segundo o [guia de instalação](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), o Mix Studio precisa de Git, Node.js 22 ou mais recente e um ComfyUI para conectar; macOS e Linux exigem um ambiente ComfyUI baseado em código-fonte, e os instaladores são checkouts do Git, não aplicativos empacotados.",
          "Dados que saem da máquina: o README diz que provedores remotos de prompts podem receber prompts e imagens, a entrada de voz inteligente usa a OpenAI mesmo com um planejador local, as chaves salvas em Preferências ficam em texto simples em data/settings.json e a análise anônima do PostHog vem ativada por padrão após um aviso na primeira execução.",
          "Cuidado: os pesos do Qwen Image 2.1 têm licença só para pesquisa, alguns arquivos do Hugging Face exigem aceitar uma licença e o guia cita travamentos de memória no Windows com memória fixada (issue 79), com uma solução por parâmetros de inicialização do ComfyUI.",
          "Alternativas: [ComfyUI](/pt/power-local-llm/comfyui-review), [InvokeAI](/pt/power-local-llm/invokeai-review) ou [Stability Matrix](/pt/power-local-llm/stability-matrix-review).",
          "O que esta página acrescenta: a dependência do ComfyUI, as faixas de VRAM, o fluxo de dados e os limites de plataforma em um só lugar."
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "O que é o Mix Studio?",
        "content": [
          "**O Mix Studio é uma interface web local para o ComfyUI.** Segundo o README, ele monta e envia grafos da API do ComfyUI para geração de imagens, prompts por região, edição de imagens, geração de vídeo, transferência de movimento e ampliação, com famílias selecionadas como Krea 2, Flux 2 Klein, Qwen Image 2.1, MiniMax H3, LTX e Wan 2.2.",
          "Ele roda como um servidor Node.js no navegador, com um layout que também funciona num celular na mesma rede Wi-Fi ou via Tailscale. O código está em [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio); o app consta na [página de ferramentas de IA](https://blackmixture.com/ai-tools) do autor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Mix Studio é instalado por um script que clona o repositório Git; não há executável empacotado.**"
        ],
        "columns": [
          "Opção",
          "Download ou link"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Download ou link": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat); instala Git e Node.js pelo winget, se preciso"
          },
          {
            "Opção": "Mac (Apple silicon)",
            "Download ou link": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command), depois `zsh ~/Downloads/install_MixStudio.command`"
          },
          {
            "Opção": "Linux",
            "Download ou link": "Clone o repositório com `git clone` e execute `./start-mixstudio.sh`; veja o [guia de Linux](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          },
          {
            "Opção": "Preço",
            "Download ou link": "Grátis (GPL-3.0)"
          },
          {
            "Opção": "Site",
            "Download ou link": "[blackmixture.com](https://blackmixture.com/ai-tools) e a [página de download](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "Opção": "Código-fonte",
            "Download ou link": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "Opção": "Política de privacidade",
            "Download ou link": "Nenhuma página separada encontrada; veja as notas sobre dados no [guia de instalação](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          }
        ],
        "note": "Versão analisada: 1.3.1, publicada em 25 de dezembro de 2026 segundo a página de versões do GitHub, a última atualização upstream no momento da verificação. Não use o «Download ZIP» do GitHub se quiser atualizações dentro do app; o atualizador precisa de um checkout real do Git."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "O que você precisa",
        "content": [
          "**O Mix Studio em si é leve; os modelos e a GPU por trás do ComfyUI definem o hardware.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Software",
            "O que dizem as fontes": "Git, Node.js 22 ou mais recente e um ComfyUI funcionando; macOS e Linux exigem um ambiente ComfyUI baseado em código-fonte"
          },
          {
            "Item": "Windows",
            "O que dizem as fontes": "NVIDIA aceita o conjunto completo de fluxos selecionados"
          },
          {
            "Item": "Linux",
            "O que dizem as fontes": "NVIDIA com um ComfyUI de código-fonte; o AMD ROCm é experimental"
          },
          {
            "Item": "Mac",
            "O que dizem as fontes": "O Apple silicon recebe um subconjunto compatível com Metal; MiniMax H3, LTX 2.5, Wan 2.2 e SCAIL 2 ficam indisponíveis"
          },
          {
            "Item": "VRAM",
            "O que dizem as fontes": "Menor faixa guiada 4 GB (edição Flux 2 Klein 4B descarregada); recomendam-se 16 GB para imagens e 24 GB para vídeo; sem limite imposto"
          }
        ],
        "note": "Segundo o guia, os valores de VRAM descrevem rotas guiadas, não garantem que toda resolução ou duração caiba, e a RAM do sistema não é requisito do instalador."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem o README e o guia de instalação do projeto.**"
        ],
        "numberedItems": [
          {
            "title": "Obtenha o instalador",
            "whyItMatters": "Baixe o .bat do Windows ou o .command do macOS, ou clone o repositório no Linux."
          },
          {
            "title": "Execute",
            "whyItMatters": "Abra o .bat, rode o comando zsh ou execute `./start-mixstudio.sh`; o Mix Studio abre no navegador, no Windows em http://127.0.0.1:3300/."
          },
          {
            "title": "Conecte o ComfyUI",
            "whyItMatters": "A configuração detecta um ComfyUI existente ou, no Windows, oferece o instalador do ComfyUI Desktop; confirme antes que o ComfyUI consegue gerar."
          },
          {
            "title": "Instale as dependências",
            "whyItMatters": "Na configuração de geração, instale os pacotes de nós e os arquivos de modelo que faltam para os fluxos escolhidos e aceite as licenças dos modelos."
          },
          {
            "title": "Escolha para onde vão os prompts",
            "whyItMatters": "Escolha um modelo de prompts local (ComfyUI, Ollama, LM Studio ou um servidor compatível com OpenAI) ou um provedor remoto, e confira a configuração de análise."
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais suportados",
        "columns": [
          "Fluxo de trabalho",
          "VRAM guiada mínima",
          "Recomendada"
        ],
        "rows": [
          {
            "Fluxo de trabalho": "Edição Flux 2 Klein 4B",
            "VRAM guiada mínima": "4 GB",
            "Recomendada": "16 GB"
          },
          {
            "Fluxo de trabalho": "Imagem e edição Krea 2",
            "VRAM guiada mínima": "8 GB",
            "Recomendada": "16 GB"
          },
          {
            "Fluxo de trabalho": "LTX 2.3, LTX Edit, 10Eros",
            "VRAM guiada mínima": "8 GB",
            "Recomendada": "24 GB"
          },
          {
            "Fluxo de trabalho": "Wan 2.2 14B, SCAIL 2",
            "VRAM guiada mínima": "8 GB",
            "Recomendada": "24 GB"
          },
          {
            "Fluxo de trabalho": "MiniMax H3",
            "VRAM guiada mínima": "12 GB",
            "Recomendada": "24 GB"
          },
          {
            "Fluxo de trabalho": "Klein 9B, Qwen Edit",
            "VRAM guiada mínima": "16 GB",
            "Recomendada": "24 GB"
          }
        ],
        "note": "Valores do [guia de instalação](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md), sem garantia. A ajuda com prompts pode rodar localmente com ComfyUI, Ollama, LM Studio ou um servidor compatível com OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os recursos abaixo vêm do README e dos guias.**"
        ],
        "items": [
          "**Create e Edit.** Fluxos com Krea 2, Qwen Image 2.1, Flux 2 Klein e Qwen Image Edit, com LoRAs, imagens de referência, máscaras, inpainting e outpainting.",
          "**Region.** Caixas com prompts, pilhas de LoRA e imagens de referência próprios, combinadas em uma só geração.",
          "**Vídeo.** MiniMax H3, LTX 2.3 e 2.5, Wan 2.2, Wan Animate 2 e transferência de movimento com SCAIL 2.",
          "**Ampliação e biblioteca.** SeedVR2 e Ultimate SD Upscale, além de uma biblioteca pesquisável com pastas, metadados e lixeira recuperável.",
          "**Perfis e acesso pelo celular.** Perfis locais separados com PIN opcional, usáveis num celular na mesma rede Wi-Fi ou via Tailscale.",
          "**3D (experimental).** Um fluxo de foto para 3D que, segundo o README, pode produzir geometria inconsistente ou artefatos flutuantes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Gerar do sofá.** Abra `http://<IP do computador>:3300` em um celular na mesma Wi-Fi; antes, ponha um PIN no perfil Owner ([guia](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Vários assuntos em uma imagem.** Em Region, desenhe caixas e dê a cada uma prompt, pilha de LoRA e referência próprios.",
          "**Combinar referências.** Em Edit, adicione até três entradas e digite `@` para citar uma imagem no prompt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar o “Download ZIP” do GitHub.** Atualizar pelo app exige um checkout Git de verdade ([guia](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**Digitar 127.0.0.1 no celular.** Ali é o próprio celular; use o endereço do computador e libere o Node no firewall.",
          "**Faltar memória RAM no Windows.** O guia sugere iniciar o ComfyUI com `--disable-pinned-memory --disable-async-offload`.",
          "**Rodar o ComfyUI em um contêiner separado.** Um [relato de usuário em aberto](https://github.com/BlackMixture/Mix-Studio/issues/74) diz que os renders MiniMax H3 são então recusados."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Segundo o README, a galeria fica local, mas provedores remotos de prompts podem receber prompts e imagens.** O guia acrescenta que a entrada de voz inteligente usa a OpenAI mesmo com um planejador local e que as chaves salvas em Preferências ficam em texto simples em data/settings.json e podem aparecer em snapshots de recuperação. As opções locais de prompts incluem ComfyUI, Ollama, LM Studio e servidores compatíveis com OpenAI, como vLLM ou llama.cpp.",
          "A análise anônima do produto usa o PostHog por padrão após um aviso na primeira execução; segundo o guia, ela envia apenas App_Launched e Generation_Started com um rótulo público de modelo, e você pode desativá-la em Configurações, Geral. As atualizações vêm das versões do GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor; nenhuma página de privacidade separada foi encontrada."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Pessoas com uma GPU NVIDIA potente no Windows** que já usam ou vão configurar o ComfyUI e querem controles diretos em vez de grafos de nós.",
          "**Usuários do ComfyUI que querem uma interface amigável ao celular** que reaproveite seus modelos, nós personalizados e fila.",
          "**Entusiastas que aceitam uma instalação baseada em Git** e leem as licenças dos modelos antes de usar os resultados."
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
            "Diferença principal": "O motor baseado em nós que o Mix Studio comanda; o Mix Studio acrescenta controles diretos por cima"
          },
          {
            "App": "[InvokeAI](/pt/power-local-llm/invokeai-review)",
            "Plataformas": "Windows, Linux, Mac",
            "Preço / licença": "Freemium / Apache-2.0",
            "Diferença principal": "Espaço de geração de imagens com tela e motor próprios, sem ComfyUI"
          },
          {
            "App": "[Stability Matrix](/pt/power-local-llm/stability-matrix-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Gerenciador de pacotes que instala e inicia várias interfaces de imagem, incluindo o ComfyUI"
          }
        ],
        "note": "ComfyUI para controle total dos nós, InvokeAI para uma tela com motor próprio, Stability Matrix para gerenciar várias interfaces."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso do ComfyUI para usar o Mix Studio?",
            "a": "Sim. O Mix Studio monta grafos do ComfyUI e os envia a uma instalação do ComfyUI; a configuração detecta uma existente ou, no Windows, oferece o instalador assinado do ComfyUI Desktop."
          },
          {
            "q": "De quanta VRAM o Mix Studio precisa?",
            "a": "O guia dá uma faixa guiada mínima de 4 GB com uma edição Flux 2 Klein 4B descarregada, recomenda 16 GB para imagens e 24 GB para vídeos maiores e diz que nenhum limite é imposto. São valores do autor."
          },
          {
            "q": "O Mix Studio envia meus prompts para a internet?",
            "a": "Segundo a documentação do desenvolvedor, os prompts saem do computador se você escolher um provedor remoto como OpenAI ou Gemini ou usar a entrada de voz inteligente, que usa a OpenAI. A galeria fica local e a análise anônima do PostHog pode ser desativada nas configurações."
          },
          {
            "q": "Qual é a versão mais recente do Mix Studio?",
            "a": "A versão mais recente no GitHub é a [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1), publicada em 25 de dezembro de 2026. Verificado em 25 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Segundo o README, o Mix Studio é uma interface web local, gratuita e sob GPL-3.0, que transforma controles simples de imagem e vídeo em grafos do ComfyUI, funciona pelo celular e recebe atualizações muito frequentes. Em contrapartida, exige Git, Node.js 22 e um ComfyUI funcionando, instala-se como checkout do Git e não como aplicativo, aceita o conjunto completo de fluxos só no Windows com NVIDIA, pode enviar prompts a provedores remotos se você escolher um, guarda chaves de API em texto simples e vem com a análise ativada por padrão após um aviso. Serve para quem já usa ou está disposto a configurar o ComfyUI numa GPU NVIDIA potente; quem procura um aplicativo empacotado de um clique deve olhar primeiro as alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Mix Studio no GitHub](https://github.com/BlackMixture/Mix-Studio) — README, licença GPL-3.0 e arquivos da versão, verificados em 25 de dezembro de 2026.",
          "[Versão Mix Studio v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — data de publicação e arquivos de instalação.",
          "[Guia de instalação e operação](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — configuração, faixas de hardware, privacidade e problemas conhecidos.",
          "[Página de ferramentas de IA da Black Mixture](https://blackmixture.com/ai-tools) e [página de download](https://blackmixture.github.io/Mix-Studio/) — a ficha do autor, verificada em 25 de dezembro de 2026.",
          "[Changelog](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — a entrada da 1.3.1 de 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do ComfyUI](/pt/power-local-llm/comfyui-review) — o motor baseado em nós que o Mix Studio comanda.",
          "[Análise do InvokeAI](/pt/power-local-llm/invokeai-review) — um espaço de geração de imagens com motor próprio.",
          "[Análise do Stability Matrix](/pt/power-local-llm/stability-matrix-review) — um gerenciador de pacotes para interfaces de imagem.",
          "[Análise do Stable Diffusion Forge](/pt/power-local-llm/stable-diffusion-forge-review) — uma interface web do Stable Diffusion mais rápida.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة Mix Studio: ‏ComfyUI من الحاسوب أو الهاتف",
    "seoTitle": "مراجعة Mix Studio: ‏ComfyUI من الحاسوب أو الهاتف",
    "intro": "Mix Studio واجهة ويب محلية مرخّصة بموجب GPL-3.0 تبني رسومًا بيانية لـ ComfyUI وترسلها لتوليد الصور وتحريرها وإنشاء الفيديو والتكبير. تعكس هذه المراجعة ملف README ودليل التثبيت وسجل التغييرات والإصدار v1.3.1 كما جرى التحقق منها في 25 ديسمبر 2026.",
    "metaDescription": "استخدم ComfyUI الخاص بك من الحاسوب أو الهاتف: يقدم Mix Studio عناصر تحكم واضحة للصور والتحرير والفيديو بدل مخططات العقد. مجاني.",
    "twitterDescription": "استخدم ComfyUI الخاص بك من الحاسوب أو الهاتف: يقدم Mix Studio عناصر تحكم واضحة للصور والتحرير والفيديو بدل مخططات العقد. مجاني.",
    "audience": "أصحاب بطاقات الرسوميات الذين يريدون واجهة أبسط لـ ComfyUI ويحتاجون إلى معرفة متطلباتها وما يغادر الحاسوب والعتاد المدعوم والادعاءات التي تتركها المصادر دون تأكيد.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Mix Studio",
    "targetKeywords": [
      "مراجعة Mix Studio",
      "Mix Studio ComfyUI",
      "تثبيت Mix Studio",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio مقابل ComfyUI"
    ],
    "leadAnswerBlock": "**‏يتيح لك Mix Studio إنشاء الصور والفيديو وتحريرها على ComfyUI الخاص بك من الحاسوب أو الهاتف، بعناصر تحكم مركّزة بدل مخططات العقد.** **وهو مجاني بترخيص GPL-3.0 (الإصدار 1.3.1 بتاريخ 25 ديسمبر 2026) ويحتاج إلى ComfyUI يعمل وGit وNode.js 22 أو أحدث.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكنني استخدام ComfyUI من هاتفي عبر Mix Studio؟",
        "answer": "نعم. بحسب ملف README تعمل الواجهة نفسها الملائمة للمس على حاسوب التوليد أو هاتف على شبكة Wi-Fi نفسها أو بشكل خاص عبر Tailscale، ويتولى ComfyUI الخاص بك التوليد.",
        "bullets": [
          "بحسب README، يدعم Windows مع NVIDIA مجموعة سير العمل المنتقاة كاملة، ويحصل Apple silicon على مجموعة فرعية متوافقة مع Metal.",
          "تُثبَّت كل منصة بصورة Git checkout لا كملف تنفيذي مجمّع؛ و«Download ZIP» من GitHub يعطّل التحديثات من داخل التطبيق.",
          "أدنى مستوى موجّه من VRAM هو 4 غيغابايت عبر مسار تحرير Flux 2 Klein 4B مع تفريغ إلى الذاكرة؛ ويُوصى بـ 16 غيغابايت للصور و24 غيغابايت للفيديو.",
          "قد تذهب المطالبات والصور إلى مزوّد مطالبات بعيد مثل OpenAI أو Gemini إذا اخترت واحدًا."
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
        "label": "قبل تثبيت Mix Studio",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Mix Studio؟",
        "anchor": "what-is-mix-studio"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "كيف تبدأ",
        "anchor": "getting-started"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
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
        "label": "الخصوصية واستخدام الشبكة",
        "anchor": "privacy"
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
            "text": "Mix Studio واجهة ويب محلية مجانية تحوّل عناصر تحكم بسيطة للصور والفيديو إلى رسوم ComfyUI وتشغّلها على تثبيت ComfyUI الخاص بك."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت Git وNode.js وتشغّل المثبّت الذي ينسخ المستودع، وتربطه بـ ComfyUI، وتنزّل ملفات النماذج التي يذكرها، ثم تولّد من تبويب متصفح على حاسوبك أو هاتفك."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.3.1 في 25 ديسمبر 2026 ويعود المستودع إلى 4 يوليو 2026، فهو نشط جدًا لكن عمره نحو ستة أشهر؛ ولا ينطبق تحذير المشروع المهجور.",
          "الرخصة: GPL-3.0 لـ Mix Studio نفسه؛ أما ComfyUI والعقد المخصصة وأوزان النماذج فلها شروطها، وأوزان Qwen Image 2.1 للأبحاث فقط.",
          "مسار البيانات بحسب README: يبقى المعرض محليًا؛ وقد يرسل مزوّد المطالبات البعيد أو الإدخال الصوتي الذكي مطالبات أو صورًا أو صوتًا إلى OpenAI أو Gemini.",
          "المثبّتات: ملف .bat لـ Windows، وسكربت .command لـ macOS، ونسخ Git على Linux؛ ولا يوجد تطبيق مجمّع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: ما يرد عن الجودة والسرعة والعتاد مأخوذ من توثيق المشروع وإصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Mix Studio",
        "content": "**يحتاج Mix Studio إلى ComfyUI يعمل قبل أن يولّد أي شيء، وبعض الخيارات ترسل المطالبات إلى مزوّدين بعيدين؛ فاقرأ الأمرين قبل التشغيل الأول.**",
        "items": [
          "ما لا يظهره التثبيت السريع: بحسب [دليل التثبيت](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)، يحتاج Mix Studio إلى Git وNode.js 22 أو أحدث وComfyUI للاتصال به؛ ويتطلب macOS وLinux بيئة ComfyUI من المصدر، والمثبّتات هي Git checkout لا تطبيقات مجمّعة.",
          "البيانات التي تغادر الجهاز: يقول README إن مزوّدي المطالبات البعيدين قد يتلقون المطالبات والصور، وإن الإدخال الصوتي الذكي يستخدم OpenAI حتى مع مخطِّط محلي، وإن المفاتيح المحفوظة في التفضيلات تُخزَّن كنص عادي في data/settings.json، وإن تحليلات PostHog المجهولة مفعّلة افتراضيًا بعد إشعار التشغيل الأول.",
          "احذر: أوزان Qwen Image 2.1 برخصة للأبحاث فقط، وبعض ملفات Hugging Face تتطلب قبول رخصة، ويذكر الدليل أعطال ذاكرة على Windows مع الذاكرة المثبّتة (المشكلة 79) مع حل عبر معاملات تشغيل ComfyUI.",
          "البدائل: [ComfyUI](/ar/power-local-llm/comfyui-review) أو [InvokeAI](/ar/power-local-llm/invokeai-review) أو [Stability Matrix](/ar/power-local-llm/stability-matrix-review).",
          "ما تضيفه هذه الصفحة: الاعتماد على ComfyUI ومستويات VRAM ومسار البيانات وحدود المنصات في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "ما هو Mix Studio؟",
        "content": [
          "**Mix Studio واجهة ويب محلية لـ ComfyUI.** بحسب README تبني وترسل رسومًا بيانية لواجهة ComfyUI API لتوليد الصور والمطالبات الإقليمية وتحرير الصور وتوليد الفيديو ونقل الحركة والتكبير، مع عائلات نماذج منتقاة مثل Krea 2 وFlux 2 Klein وQwen Image 2.1 وMiniMax H3 وLTX وWan 2.2.",
          "تعمل كخادم Node.js في المتصفح بتخطيط يصلح أيضًا للهاتف على الشبكة اللاسلكية نفسها أو عبر Tailscale. الشيفرة في [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio) والتطبيق مدرج في [صفحة أدوات الذكاء الاصطناعي](https://blackmixture.com/ai-tools) لدى المطوّر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت Mix Studio بسكربت ينسخ مستودع Git؛ ولا يوجد ملف تنفيذي مجمّع.**"
        ],
        "columns": [
          "الخيار",
          "التنزيل أو الرابط"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "التنزيل أو الرابط": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat)؛ يثبّت Git وNode.js عبر winget عند الحاجة"
          },
          {
            "الخيار": "Mac (Apple silicon)",
            "التنزيل أو الرابط": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command)، ثم `zsh ~/Downloads/install_MixStudio.command`"
          },
          {
            "الخيار": "Linux",
            "التنزيل أو الرابط": "انسخ المستودع بـ `git clone` ثم شغّل `./start-mixstudio.sh`؛ راجع [دليل Linux](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          },
          {
            "الخيار": "السعر",
            "التنزيل أو الرابط": "مجاني (GPL-3.0)"
          },
          {
            "الخيار": "الموقع",
            "التنزيل أو الرابط": "[blackmixture.com](https://blackmixture.com/ai-tools) و[صفحة التنزيل](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التنزيل أو الرابط": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التنزيل أو الرابط": "لم نعثر على صفحة منفصلة؛ راجع ملاحظات البيانات في [دليل التثبيت](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          }
        ],
        "note": "الإصدار الذي روجع: 1.3.1، صدر في 25 ديسمبر 2026 بحسب صفحة الإصدار على GitHub، وهو آخر تحديث من المصدر وقت التحقق. لا تستخدم «Download ZIP» من GitHub إن أردت التحديثات من داخل التطبيق؛ فالمحدِّث يحتاج إلى Git checkout حقيقي."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "ما تحتاجه",
        "content": [
          "**Mix Studio نفسه خفيف؛ والنماذج وبطاقة الرسوميات خلف ComfyUI هي التي تحدد العتاد.**"
        ],
        "columns": [
          "البند",
          "ما تذكره المصادر"
        ],
        "rows": [
          {
            "البند": "البرمجيات",
            "ما تذكره المصادر": "Git وNode.js 22 أو أحدث وComfyUI يعمل؛ ويتطلب macOS وLinux بيئة ComfyUI من المصدر"
          },
          {
            "البند": "Windows",
            "ما تذكره المصادر": "NVIDIA تدعم مجموعة سير العمل المنتقاة كاملة"
          },
          {
            "البند": "Linux",
            "ما تذكره المصادر": "NVIDIA عبر ComfyUI من المصدر؛ ودعم AMD ROCm تجريبي"
          },
          {
            "البند": "Mac",
            "ما تذكره المصادر": "يحصل Apple silicon على مجموعة فرعية متوافقة مع Metal؛ ولا تتوفر MiniMax H3 وLTX 2.5 وWan 2.2 وSCAIL 2"
          },
          {
            "البند": "VRAM",
            "ما تذكره المصادر": "أدنى مستوى موجّه 4 غيغابايت (تحرير Flux 2 Klein 4B مع تفريغ)؛ يُوصى بـ 16 غيغابايت للصور و24 للفيديو؛ دون حد مفروض"
          }
        ],
        "note": "بحسب الدليل، تصف أرقام VRAM مسارات موجّهة لا ضمانًا بأن كل دقة أو مدة ستتسع، وذاكرة النظام ليست شرطًا للمثبّت."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات ملف README ودليل التثبيت في المشروع.**"
        ],
        "numberedItems": [
          {
            "title": "احصل على المثبّت",
            "whyItMatters": "نزّل ملف .bat لـ Windows أو ملف .command لـ macOS، أو انسخ المستودع على Linux."
          },
          {
            "title": "شغّله",
            "whyItMatters": "افتح ملف .bat أو نفّذ أمر zsh أو شغّل `./start-mixstudio.sh`؛ يفتح Mix Studio في المتصفح، وعلى Windows على http://127.0.0.1:3300/."
          },
          {
            "title": "اربط ComfyUI",
            "whyItMatters": "يكتشف الإعداد ComfyUI موجودًا أو يقترح على Windows مثبّت ComfyUI Desktop؛ وتأكد قبل ذلك أن ComfyUI يستطيع التوليد."
          },
          {
            "title": "ثبّت التبعيات",
            "whyItMatters": "في إعداد التوليد ثبّت حزم العقد وملفات النماذج الناقصة لسير العمل الذي اخترته، ووافق على رخص النماذج."
          },
          {
            "title": "اختر وجهة المطالبات",
            "whyItMatters": "اختر نموذج مطالبات محليًا (ComfyUI أو Ollama أو LM Studio أو خادمًا متوافقًا مع OpenAI) أو مزوّدًا بعيدًا، وراجع إعداد التحليلات."
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "سير العمل",
          "أدنى VRAM موجّه",
          "الموصى به"
        ],
        "rows": [
          {
            "سير العمل": "تحرير Flux 2 Klein 4B",
            "أدنى VRAM موجّه": "4 غيغابايت",
            "الموصى به": "16 غيغابايت"
          },
          {
            "سير العمل": "صور وتحرير Krea 2",
            "أدنى VRAM موجّه": "8 غيغابايت",
            "الموصى به": "16 غيغابايت"
          },
          {
            "سير العمل": "LTX 2.3 وLTX Edit و10Eros",
            "أدنى VRAM موجّه": "8 غيغابايت",
            "الموصى به": "24 غيغابايت"
          },
          {
            "سير العمل": "Wan 2.2 14B وSCAIL 2",
            "أدنى VRAM موجّه": "8 غيغابايت",
            "الموصى به": "24 غيغابايت"
          },
          {
            "سير العمل": "MiniMax H3",
            "أدنى VRAM موجّه": "12 غيغابايت",
            "الموصى به": "24 غيغابايت"
          },
          {
            "سير العمل": "Klein 9B وQwen Edit",
            "أدنى VRAM موجّه": "16 غيغابايت",
            "الموصى به": "24 غيغابايت"
          }
        ],
        "note": "أرقام من [دليل التثبيت](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) وليست ضمانًا. يمكن تشغيل مساعدة المطالبات محليًا عبر ComfyUI أو Ollama أو LM Studio أو خادم متوافق مع OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**المزايا التالية مأخوذة من README والأدلة.**"
        ],
        "items": [
          "**Create وEdit.** سير عمل Krea 2 وQwen Image 2.1 وFlux 2 Klein وQwen Image Edit مع LoRA وصور مرجعية وأقنعة وinpainting وoutpainting.",
          "**Region.** مربعات لكل منها مطالبتها وLoRA وصورتها المرجعية تُدمج في توليد واحد.",
          "**الفيديو.** MiniMax H3 وLTX 2.3 و2.5 وWan 2.2 وWan Animate 2 ونقل الحركة بـ SCAIL 2.",
          "**التكبير والمكتبة.** SeedVR2 وUltimate SD Upscale، مع مكتبة قابلة للبحث ومجلدات وبيانات وصفية وسلة محذوفات قابلة للاستعادة.",
          "**الملفات الشخصية والوصول من الهاتف.** ملفات محلية منفصلة برقم PIN اختياري، يمكن استخدامها من هاتف على الشبكة اللاسلكية نفسها أو عبر Tailscale.",
          "**ثلاثي الأبعاد (تجريبي).** سير عمل من صورة إلى 3D يقول README إنه قد ينتج هندسة غير متسقة أو عناصر عائمة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**التوليد من الأريكة.** افتح `http://<عنوان الحاسوب>:3300` على هاتف في الشبكة نفسها، وأضف رمز PIN لملف Owner أولًا ([الدليل](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**عدة عناصر في صورة واحدة.** في Region ارسم مربعات ولكل منها مطالبته ونماذج LoRA وصورته المرجعية.",
          "**دمج المراجع.** في Edit أضف حتى ثلاثة مدخلات واكتب `@` لتسمية صورة بعينها في المطالبة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام Download ZIP من GitHub.** التحديث من داخل التطبيق يتطلب نسخة Git حقيقية ([الدليل](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**كتابة 127.0.0.1 على الهاتف.** هناك يعني الهاتف نفسه؛ استخدم عنوان الحاسوب واسمح لـ Node في جدار الحماية.",
          "**نفاد ذاكرة النظام على ويندوز.** يقترح الدليل تشغيل ComfyUI بالخيارين `--disable-pinned-memory --disable-async-offload`.",
          "**تشغيل ComfyUI في حاوية منفصلة.** يفيد [بلاغ مستخدم مفتوح](https://github.com/BlackMixture/Mix-Studio/issues/74) أن توليد MiniMax H3 يُرفض حينها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**بحسب README يبقى المعرض محليًا، لكن مزوّدي المطالبات البعيدين قد يتلقون المطالبات والصور.** ويضيف الدليل أن الإدخال الصوتي الذكي يستخدم OpenAI حتى مع مخطِّط محلي، وأن المفاتيح المحفوظة في التفضيلات تُخزَّن كنص عادي في data/settings.json وقد تظهر في لقطات الاسترداد. وتشمل خيارات المطالبات المحلية ComfyUI وOllama وLM Studio وخوادم متوافقة مع OpenAI مثل vLLM أو llama.cpp.",
          "تستخدم تحليلات المنتج المجهولة PostHog افتراضيًا بعد إشعار التشغيل الأول؛ وبحسب الدليل ترسل فقط App_Launched وGeneration_Started مع تسمية عامة للنموذج، ويمكنك إيقافها من الإعدادات ثم عام. وتُجلب التحديثات من إصدارات GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر؛ ولم نجد صفحة مستقلة لسياسة الخصوصية."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب بطاقة NVIDIA قوية على Windows** ممن يستخدمون ComfyUI أو سيضبطونه ويريدون عناصر تحكم مركّزة بدل رسوم العقد.",
          "**مستخدمو ComfyUI الذين يريدون واجهة ملائمة للهاتف** تعيد استخدام نماذجهم وعقدهم المخصصة وقائمة الانتظار.",
          "**الهواة الذين يقبلون تثبيتًا قائمًا على Git** ويقرؤون رخص النماذج قبل استخدام النتائج."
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
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / GPL-3.0",
            "الفرق الأبرز": "المحرك القائم على العقد الذي يشغّله Mix Studio؛ ويضيف Mix Studio عناصر تحكم مركّزة فوقه"
          },
          {
            "التطبيق": "[InvokeAI](/ar/power-local-llm/invokeai-review)",
            "المنصات": "Windows وLinux وMac",
            "السعر / الرخصة": "فريميوم / Apache-2.0",
            "الفرق الأبرز": "مساحة توليد صور بلوحة رسم ومحرك خاصين، دون حاجة إلى ComfyUI"
          },
          {
            "التطبيق": "[Stability Matrix](/ar/power-local-llm/stability-matrix-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الرخصة": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "مدير حزم يثبّت ويشغّل عدة واجهات صور، منها ComfyUI"
          }
        ],
        "note": "اختر ComfyUI للتحكم الكامل بالعقد، وInvokeAI للوحة بمحرك خاص، وStability Matrix لإدارة عدة واجهات."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى ComfyUI لاستخدام Mix Studio؟",
            "a": "نعم. يبني Mix Studio رسوم ComfyUI ويرسلها إلى تثبيت ComfyUI؛ ويكتشف الإعداد تثبيتًا موجودًا أو يقترح على Windows مثبّت ComfyUI Desktop الموقّع."
          },
          {
            "q": "كم VRAM يحتاج Mix Studio؟",
            "a": "يذكر الدليل أدنى مستوى موجّه 4 غيغابايت عبر تحرير Flux 2 Klein 4B مع تفريغ، ويوصي بـ 16 غيغابايت للصور و24 للفيديو الأكبر، ويقول إنه لا يفرض حدًا. هذه أرقام المطوّر."
          },
          {
            "q": "هل يرسل Mix Studio مطالباتي عبر الإنترنت؟",
            "a": "بحسب توثيق المطوّر، تغادر المطالبات الحاسوب إذا اخترت مزوّد مطالبات بعيدًا مثل OpenAI أو Gemini أو استخدمت الإدخال الصوتي الذكي الذي يعتمد على OpenAI. يبقى المعرض محليًا ويمكن إيقاف تحليلات PostHog المجهولة من الإعدادات."
          },
          {
            "q": "ما أحدث إصدار من Mix Studio؟",
            "a": "أحدث إصدار على GitHub هو [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1)، صدر في 25 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Mix Studio، بحسب README، واجهة ويب محلية مجانية مرخّصة بموجب GPL-3.0 تحوّل عناصر تحكم بسيطة للصور والفيديو إلى رسوم ComfyUI، وتعمل من الهاتف، وتتلقى تحديثات كثيرة جدًا. في المقابل يحتاج إلى Git وNode.js 22 وComfyUI يعمل، ويُثبَّت بصورة Git checkout لا كتطبيق، ولا يدعم المجموعة الكاملة إلا على Windows مع NVIDIA، وقد يرسل المطالبات إلى مزوّدين بعيدين إن اخترت ذلك، ويخزّن مفاتيح API كنص عادي، وتحليلاته مفعّلة افتراضيًا بعد إشعار. يناسب من يستخدم ComfyUI أصلًا أو مستعد لإعداده على بطاقة NVIDIA قوية؛ ومن يريد تطبيقًا مجمّعًا بنقرة واحدة فليطّلع على البدائل أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Mix Studio على GitHub](https://github.com/BlackMixture/Mix-Studio) — README ورخصة GPL-3.0 وملفات الإصدار، جرى التحقق في 25 ديسمبر 2026.",
          "[إصدار Mix Studio v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — تاريخ الإصدار وملفات التثبيت.",
          "[دليل التثبيت والتشغيل](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — الإعداد ومستويات العتاد والخصوصية والمشكلات المعروفة.",
          "[صفحة أدوات الذكاء الاصطناعي لدى Black Mixture](https://blackmixture.com/ai-tools) و[صفحة التنزيل](https://blackmixture.github.io/Mix-Studio/) — إدراج المطوّر، جرى التحقق في 25 ديسمبر 2026.",
          "[سجل التغييرات](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — بند 1.3.1 المؤرخ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review) — المحرك القائم على العقد الذي يشغّله Mix Studio.",
          "[مراجعة InvokeAI](/ar/power-local-llm/invokeai-review) — مساحة توليد صور بمحرك خاص.",
          "[مراجعة Stability Matrix](/ar/power-local-llm/stability-matrix-review) — مدير حزم لواجهات توليد الصور.",
          "[مراجعة Stable Diffusion Forge](/ar/power-local-llm/stable-diffusion-forge-review) — واجهة ويب أسرع لـ Stable Diffusion.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Mix Studio 评测：手机上也能用 ComfyUI",
    "seoTitle": "Mix Studio 评测：手机上也能用 ComfyUI",
    "intro": "Mix Studio 是采用 GPL-3.0 许可证的本地网页界面，可构建并提交 ComfyUI 图用于图像生成、编辑、视频和放大。本文依据其 README、安装指南、更新日志和 v1.3.1 版本，核查日期为 2026年12月25日。",
    "metaDescription": "在电脑或手机上使用你自己的 ComfyUI：Mix Studio 用清晰的图像、编辑和视频控件代替节点图，按 GPL-3.0 免费提供。",
    "twitterDescription": "在电脑或手机上使用你自己的 ComfyUI：Mix Studio 用清晰的图像、编辑和视频控件代替节点图，按 GPL-3.0 免费提供。",
    "audience": "拥有 GPU、想用更简单的界面操作 ComfyUI，并需要了解其要求、哪些数据会离开电脑、支持哪些硬件以及哪些说法来源未能证实的用户。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mix Studio 点评",
    "targetKeywords": [
      "Mix Studio 点评",
      "Mix Studio ComfyUI",
      "Mix Studio 安装",
      "Mix Studio 显存",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio 对比 ComfyUI"
    ],
    "leadAnswerBlock": "**借助 Mix Studio，你可以在电脑或手机上用清晰的控件代替节点图，在自己的 ComfyUI 上生成和编辑图像与视频。** **它按 GPL-3.0 免费提供（1.3.1 版，2026 年 12 月 25 日发布），需要可用的 ComfyUI、Git 和 Node.js 22 或更高版本。**",
    "quickAnswerTop": {
      "zh": {
        "question": "能用 Mix Studio 在手机上操作 ComfyUI 吗？",
        "answer": "可以。据 README，同一套适合触控的界面可在生成电脑、同一 Wi-Fi 的手机或通过 Tailscale 私密访问，生成由你自己的 ComfyUI 完成。",
        "bullets": [
          "据 README，Windows 搭配 NVIDIA 支持完整的精选工作流，Apple silicon 获得兼容 Metal 的子集。",
          "各平台都以 Git 检出方式安装，而非打包的可执行文件；使用 GitHub 的 Download ZIP 会导致无法应用内更新。",
          "引导的最低显存档位是 4 GB，走卸载到内存的 Flux 2 Klein 4B 编辑路线；图像推荐 16 GB，视频推荐 24 GB。",
          "如果你选择远程提示词服务商（如 OpenAI 或 Gemini），提示词和图像可能会发往对方。"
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
        "label": "安装 Mix Studio 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Mix Studio 是什么？",
        "anchor": "what-is-mix-studio"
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
        "label": "上手步骤",
        "anchor": "getting-started"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源已证实的功能",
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
        "label": "隐私与网络使用",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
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
            "text": "Mix Studio 是一款免费的本地网页界面，把简单的图像和视频控件转换成 ComfyUI 图，并在你自己的 ComfyUI 上运行。"
          },
          {
            "type": "plain-terms",
            "text": "你安装 Git 和 Node.js，运行会检出仓库的安装程序，连接到 ComfyUI，下载它列出的模型文件，然后在电脑或手机的浏览器标签页里生成。"
          }
        ],
        "items": [
          "维护情况：版本 1.3.1 于 2026年12月25日发布，仓库创建于 2026年7月4日，因此更新非常活跃，但仅有约六个月历史；不适用“项目已停更”警告。",
          "许可证：Mix Studio 本身为 GPL-3.0；ComfyUI、自定义节点和模型权重各有各的条款，Qwen Image 2.1 的权重仅限研究用途。",
          "数据流向（据 README）：图库保留在本地；远程提示词服务商或智能语音输入可能把提示词、图像或音频发送给 OpenAI 或 Gemini。",
          "安装包：Windows 为 .bat，macOS 为 .command 脚本，Linux 为 Git 克隆；都不是打包好的应用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实测：以下关于质量、速度和硬件的说法来自项目文档和发布说明。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Mix Studio 之前",
        "content": "**Mix Studio 在没有可用的 ComfyUI 时无法生成任何内容，部分选项还会把提示词发给远程服务商；首次启动前请先了解这两点。**",
        "items": [
          "快速安装时看不到的内容：据[安装指南](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)，Mix Studio 需要 Git、Node.js 22 或更高版本以及可连接的 ComfyUI；macOS 和 Linux 需要基于源码的 ComfyUI 环境，安装程序是 Git 检出而不是打包的应用。",
          "离开设备的数据：据 README，远程提示词服务商可能收到提示词和图像，智能语音输入即使使用本地规划器也会用到 OpenAI，保存在偏好设置里的密钥以明文存放在 data/settings.json 中，匿名的 PostHog 分析在首次运行提示后默认开启。",
          "注意：Qwen Image 2.1 的权重采用仅限研究的许可证，部分 Hugging Face 文件需要先同意许可证，指南还列出了 Windows 上使用固定内存时的内存崩溃（issue 79）及通过 ComfyUI 启动参数的解决办法。",
          "替代方案：[ComfyUI](/zh/power-local-llm/comfyui-review)、[InvokeAI](/zh/power-local-llm/invokeai-review) 或 [Stability Matrix](/zh/power-local-llm/stability-matrix-review)。",
          "本页的补充：把对 ComfyUI 的依赖、显存档位、数据流向和平台限制汇总在一处。"
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "Mix Studio 是什么？",
        "content": [
          "**Mix Studio 是面向 ComfyUI 的本地网页界面。** 据 README，它构建并提交 ComfyUI API 图，用于图像生成、区域提示词、图像编辑、视频生成、动作迁移和放大，并带有 Krea 2、Flux 2 Klein、Qwen Image 2.1、MiniMax H3、LTX 和 Wan 2.2 等精选模型系列。",
          "它以 Node.js 服务器的形式在浏览器中运行，界面也适用于同一 Wi-Fi 下的手机或通过 Tailscale 访问。代码位于 [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)；该应用列在作者的 [AI 工具页面](https://blackmixture.com/ai-tools)上。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Mix Studio 通过检出 Git 仓库的脚本安装；没有打包好的可执行文件。**"
        ],
        "columns": [
          "选项",
          "下载或链接"
        ],
        "rows": [
          {
            "选项": "Windows",
            "下载或链接": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat)；需要时通过 winget 安装 Git 和 Node.js"
          },
          {
            "选项": "Mac（Apple silicon）",
            "下载或链接": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command)，然后运行 `zsh ~/Downloads/install_MixStudio.command`"
          },
          {
            "选项": "Linux",
            "下载或链接": "用 `git clone` 获取仓库，然后运行 `./start-mixstudio.sh`；参见 [Linux 设置指南](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)"
          },
          {
            "选项": "价格",
            "下载或链接": "免费（GPL-3.0）"
          },
          {
            "选项": "官方网站",
            "下载或链接": "[blackmixture.com](https://blackmixture.com/ai-tools)和[下载页面](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "选项": "源代码",
            "下载或链接": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "选项": "隐私政策",
            "下载或链接": "未找到独立页面；参见[安装指南](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)中的数据说明"
          }
        ],
        "note": "核查的版本：1.3.1，据 GitHub 发布页面于 2026年12月25日发布，是核查时最新的上游更新。如需应用内更新，请不要使用 GitHub 的 Download ZIP；更新程序需要真正的 Git 检出。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**Mix Studio 本身很轻；硬件取决于模型和 ComfyUI 背后的 GPU。**"
        ],
        "columns": [
          "项目",
          "来源的说明"
        ],
        "rows": [
          {
            "项目": "软件",
            "来源的说明": "Git、Node.js 22 或更高版本和可用的 ComfyUI；macOS 和 Linux 需要基于源码的 ComfyUI 环境"
          },
          {
            "项目": "Windows",
            "来源的说明": "NVIDIA 支持完整的精选工作流"
          },
          {
            "项目": "Linux",
            "来源的说明": "通过源码版 ComfyUI 使用 NVIDIA；AMD ROCm 为实验性"
          },
          {
            "项目": "Mac",
            "来源的说明": "Apple silicon 获得兼容 Metal 的子集；MiniMax H3、LTX 2.5、Wan 2.2 和 SCAIL 2 不可用"
          },
          {
            "项目": "显存",
            "来源的说明": "引导的最低档 4 GB（卸载式 Flux 2 Klein 4B 编辑）；图像推荐 16 GB，视频推荐 24 GB；不设强制下限"
          }
        ],
        "note": "据指南，显存数值描述的是引导路线，并不保证每种分辨率或时长都能放下；系统内存不是安装程序的要求。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "上手步骤",
        "content": [
          "**以下步骤依照项目的 README 和安装指南。**"
        ],
        "numberedItems": [
          {
            "title": "获取安装程序",
            "whyItMatters": "下载 Windows 的 .bat 或 macOS 的 .command 文件，或在 Linux 上克隆仓库。"
          },
          {
            "title": "运行",
            "whyItMatters": "打开 .bat、运行 zsh 命令或执行 `./start-mixstudio.sh`；Mix Studio 会在浏览器中打开，Windows 上地址为 http://127.0.0.1:3300/。"
          },
          {
            "title": "连接 ComfyUI",
            "whyItMatters": "设置会检测现有 ComfyUI，在 Windows 上也会提供 ComfyUI Desktop 安装程序；连接前请先确认 ComfyUI 能正常生成。"
          },
          {
            "title": "安装依赖",
            "whyItMatters": "在生成设置中，为所选工作流安装缺失的节点包和模型文件，并接受模型许可证。"
          },
          {
            "title": "选择提示词去向",
            "whyItMatters": "选择本地提示词模型（ComfyUI、Ollama、LM Studio 或兼容 OpenAI 的服务器）或远程服务商，并检查分析设置。"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "工作流",
          "引导最低显存",
          "推荐"
        ],
        "rows": [
          {
            "工作流": "Flux 2 Klein 4B 编辑",
            "引导最低显存": "4 GB",
            "推荐": "16 GB"
          },
          {
            "工作流": "Krea 2 图像与编辑",
            "引导最低显存": "8 GB",
            "推荐": "16 GB"
          },
          {
            "工作流": "LTX 2.3、LTX Edit、10Eros",
            "引导最低显存": "8 GB",
            "推荐": "24 GB"
          },
          {
            "工作流": "Wan 2.2 14B、SCAIL 2",
            "引导最低显存": "8 GB",
            "推荐": "24 GB"
          },
          {
            "工作流": "MiniMax H3",
            "引导最低显存": "12 GB",
            "推荐": "24 GB"
          },
          {
            "工作流": "Klein 9B、Qwen Edit",
            "引导最低显存": "16 GB",
            "推荐": "24 GB"
          }
        ],
        "note": "数值来自[安装指南](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)，并非保证。提示词辅助可用 ComfyUI、Ollama、LM Studio 或 OpenAI 兼容服务器在本地运行。"
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下功能来自 README 和各指南。**"
        ],
        "items": [
          "**Create 与 Edit。** 基于 Krea 2、Qwen Image 2.1、Flux 2 Klein 和 Qwen Image Edit 的工作流，支持 LoRA、参考图、蒙版、局部重绘和扩图。",
          "**Region。** 每个框可带独立的提示词、LoRA 组合和参考图，合并成一次生成。",
          "**视频。** MiniMax H3、LTX 2.3 和 2.5、Wan 2.2、Wan Animate 2 以及 SCAIL 2 动作迁移。",
          "**放大与图库。** SeedVR2 和 Ultimate SD Upscale，以及带文件夹、元数据和可恢复回收站的可搜索图库。",
          "**配置文件与手机访问。** 带可选 PIN 的独立本地配置文件，可在同一 Wi-Fi 下的手机或通过 Tailscale 使用。",
          "**3D（实验性）。** 照片转 3D 工作流，README 称可能出现几何不一致或漂浮物。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**躺在沙发上生成。** 在同一 Wi-Fi 的手机上打开 `http://<电脑IP>:3300`；先给 Owner 账户设置 PIN（[指南](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)）。",
          "**一张图多个主体。** 在 Region 中画框，为每个框指定提示词、LoRA 和参考图。",
          "**组合参考图。** 在 Edit 中添加最多三张输入，用 `@` 在提示词里指定某张图。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**使用 GitHub 的“Download ZIP”。** 应用内更新需要真正的 Git 检出（[指南](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)）。",
          "**在手机上输入 127.0.0.1。** 那指的是手机本身；请用电脑地址，并在防火墙中放行 Node。",
          "**Windows 内存不足。** 指南建议用 `--disable-pinned-memory --disable-async-offload` 启动 ComfyUI。",
          "**把 ComfyUI 放在单独容器里。** 一条[未关闭的用户报告](https://github.com/BlackMixture/Mix-Studio/issues/74)称此时 MiniMax H3 渲染会被拒绝。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与网络使用",
        "content": [
          "**据 README，图库保留在本地，但远程提示词服务商可能收到提示词和图像。** 指南补充说，智能语音输入即使使用本地规划器也会用到 OpenAI，保存在偏好设置里的密钥以明文存放在 data/settings.json 中，并可能出现在恢复快照里。本地提示词选项包括 ComfyUI、Ollama、LM Studio，以及 vLLM 或 llama.cpp 等兼容 OpenAI 的服务器。",
          "匿名产品分析在首次运行提示后默认使用 PostHog；据指南，它只发送 App_Launched 和 Generation_Started 以及公开的模型标签，你可以在“设置”的“常规”中关闭。更新从 GitHub 发布版本获取。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方说明；未找到单独的隐私政策页面。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**在 Windows 上拥有高性能 NVIDIA GPU 的用户**，已在用或将设置 ComfyUI，并希望用聚焦的控件取代节点图。",
          "**想要适合手机使用的前端的 ComfyUI 用户**，希望沿用自己的模型、自定义节点和队列。",
          "**能接受基于 Git 的安装方式的爱好者**，并会在使用成果前阅读模型许可证。"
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
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "Mix Studio 所驱动的节点式引擎；Mix Studio 在其上提供聚焦的控件"
          },
          {
            "应用": "[InvokeAI](/zh/power-local-llm/invokeai-review)",
            "平台": "Windows、Linux、Mac",
            "价格 / 许可证": "免费增值 / Apache-2.0",
            "主要区别": "带自有画布和引擎的图像生成工作区，无需 ComfyUI"
          },
          {
            "应用": "[Stability Matrix](/zh/power-local-llm/stability-matrix-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "安装并启动多个图像界面（含 ComfyUI）的包管理器"
          }
        ],
        "note": "要完全掌控节点选 ComfyUI，要自带引擎的画布选 InvokeAI，要管理多个界面选 Stability Matrix。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "使用 Mix Studio 需要 ComfyUI 吗？",
            "a": "需要。Mix Studio 构建 ComfyUI 图并提交给 ComfyUI 安装；其设置会检测现有安装，在 Windows 上也会提供已签名的 ComfyUI Desktop 安装程序。"
          },
          {
            "q": "Mix Studio 需要多少显存？",
            "a": "指南给出的最低引导档位是 4 GB（卸载式 Flux 2 Klein 4B 编辑），图像推荐 16 GB，较大的视频推荐 24 GB，并称不设强制下限。这些是作者给出的数值。"
          },
          {
            "q": "Mix Studio 会把我的提示词发到网上吗？",
            "a": "据开发方文档，选择 OpenAI 或 Gemini 等远程提示词服务商，或使用会调用 OpenAI 的智能语音输入时，提示词会离开电脑。图库保留在本地，匿名的 PostHog 分析可在设置中关闭。"
          },
          {
            "q": "Mix Studio 的最新版本是什么？",
            "a": "GitHub 上的最新发布是 [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1)，发布于 2026年12月25日。核查日期：2026年12月25日。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "据其 README，Mix Studio 是一款免费的 GPL-3.0 本地网页界面，能把简单的图像和视频控件转换成 ComfyUI 图，可用手机访问，更新也非常频繁。不足之处在于：需要 Git、Node.js 22 和可用的 ComfyUI，以 Git 检出而非应用的方式安装，只有 Windows 搭配 NVIDIA 才支持完整工作流，选择远程服务商时可能发送提示词，API 密钥以明文保存，且分析在提示后默认开启。它适合已在使用或愿意在高性能 NVIDIA GPU 上设置 ComfyUI 的用户；想要打包好的一键应用的读者应先看看替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub 上的 Mix Studio](https://github.com/BlackMixture/Mix-Studio) — README、GPL-3.0 许可证和发布文件，核查于 2026年12月25日。",
          "[Mix Studio v1.3.1 发布页](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — 发布日期和安装程序文件。",
          "[安装与运维指南](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — 设置、硬件档位、隐私和已知问题。",
          "[Black Mixture 的 AI 工具页面](https://blackmixture.com/ai-tools)和[下载页面](https://blackmixture.github.io/Mix-Studio/) — 作者的列示，核查于 2026年12月25日。",
          "[更新日志](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — 日期为 2026年12月25日的 1.3.1 条目。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ComfyUI 点评](/zh/power-local-llm/comfyui-review) — Mix Studio 所驱动的节点式引擎。",
          "[InvokeAI 点评](/zh/power-local-llm/invokeai-review) — 带自有引擎的图像生成工作区。",
          "[Stability Matrix 点评](/zh/power-local-llm/stability-matrix-review) — 图像生成界面的包管理器。",
          "[Stable Diffusion Forge 点评](/zh/power-local-llm/stable-diffusion-forge-review) — 更快的 Stable Diffusion 网页界面。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "Mix Studio 리뷰: 휴대폰에서도 ComfyUI",
    "seoTitle": "Mix Studio 리뷰: 휴대폰에서도 ComfyUI",
    "intro": "Mix Studio는 이미지 생성, 편집, 비디오, 업스케일을 위한 ComfyUI 그래프를 만들어 제출하는 GPL-3.0 로컬 웹 인터페이스입니다. 이 글은 2026년 12월 25일에 확인한 README, 설치 가이드, 변경 내역, v1.3.1 릴리스를 반영합니다.",
    "metaDescription": "PC나 휴대폰에서 내 ComfyUI를 사용하세요. Mix Studio는 노드 그래프 대신 이미지·편집·영상용 간결한 조작 화면을 제공합니다. GPL-3.0 무료.",
    "twitterDescription": "PC나 휴대폰에서 내 ComfyUI를 사용하세요. Mix Studio는 노드 그래프 대신 이미지·편집·영상용 간결한 조작 화면을 제공합니다. GPL-3.0 무료.",
    "audience": "GPU가 있고 ComfyUI를 더 쉽게 쓰고 싶으며, 요구 사항, 외부로 나가는 데이터, 지원 하드웨어, 출처가 확인하지 못한 주장을 알고 싶은 사용자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Mix Studio 리뷰",
    "targetKeywords": [
      "Mix Studio 리뷰",
      "Mix Studio ComfyUI",
      "Mix Studio 설치",
      "Mix Studio VRAM",
      "Mix Studio Krea 2",
      "Mix Studio Wan 2.2",
      "Mix Studio ComfyUI 비교"
    ],
    "leadAnswerBlock": "**Mix Studio를 쓰면 노드 그래프 대신 간결한 조작 화면으로, PC나 휴대폰에서 내 ComfyUI의 이미지·영상 생성과 편집을 할 수 있습니다.** **GPL-3.0 무료이며(버전 1.3.1, 2026년 12월 25일 출시) 작동하는 ComfyUI, Git, Node.js 22 이상이 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Mix Studio로 휴대폰에서 ComfyUI를 쓸 수 있나요?",
        "answer": "네. README에 따르면 같은 터치용 화면을 생성용 PC, 같은 Wi-Fi의 휴대폰, 또는 Tailscale을 통해 비공개로 쓸 수 있고 생성은 내 ComfyUI가 처리합니다.",
        "bullets": [
          "README에 따르면 NVIDIA를 쓰는 Windows가 엄선된 워크플로 전체를 지원하고, Apple silicon은 Metal 호환 일부만 지원합니다.",
          "모든 플랫폼이 패키지된 실행 파일이 아니라 Git 체크아웃으로 설치됩니다. GitHub의 Download ZIP을 쓰면 앱 내 업데이트가 되지 않습니다.",
          "안내되는 최소 VRAM 구간은 오프로딩한 Flux 2 Klein 4B 편집 경로의 4GB이며, 이미지에는 16GB, 비디오에는 24GB가 권장됩니다.",
          "원격 프롬프트 제공업체(OpenAI, Gemini 등)를 선택하면 프롬프트와 이미지가 전송될 수 있습니다."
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
        "label": "Mix Studio를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Mix Studio란?",
        "anchor": "what-is-mix-studio"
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
        "label": "시작하는 방법",
        "anchor": "getting-started"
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
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "개인정보 보호와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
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
            "text": "Mix Studio는 간단한 이미지·비디오 조작을 ComfyUI 그래프로 바꿔 내 ComfyUI에서 실행하는 무료 로컬 웹 인터페이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "Git과 Node.js를 설치하고, 저장소를 체크아웃하는 설치 프로그램을 실행해 ComfyUI에 연결하고, 안내되는 모델 파일을 내려받은 뒤 컴퓨터나 휴대폰의 브라우저 탭에서 생성합니다."
          }
        ],
        "items": [
          "유지보수: 버전 1.3.1은 2026년 12월 25일에 공개됐고 저장소는 2026년 7월 4일에 만들어졌습니다. 매우 활발하지만 약 6개월 된 프로젝트이며 방치 프로젝트 경고는 해당되지 않습니다.",
          "라이선스: Mix Studio 자체는 GPL-3.0입니다. ComfyUI, 커스텀 노드, 모델 가중치는 각자의 조건을 따르며 Qwen Image 2.1 가중치는 연구용으로만 쓸 수 있습니다.",
          "README에 따른 데이터 흐름: 갤러리는 로컬에 남습니다. 원격 프롬프트 제공업체나 스마트 음성 입력은 프롬프트, 이미지, 오디오를 OpenAI나 Gemini로 보낼 수 있습니다.",
          "설치 파일: Windows는 .bat, macOS는 .command 스크립트, Linux는 Git 클론이며 패키지된 앱은 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 품질·속도·하드웨어에 관한 내용은 프로젝트 문서와 릴리스 기준입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Mix Studio를 설치하기 전에",
        "content": "**Mix Studio는 작동하는 ComfyUI가 있어야 무엇이든 생성할 수 있고, 일부 옵션은 프롬프트를 원격 제공업체로 보냅니다. 처음 실행하기 전에 두 가지를 확인하십시오.**",
        "items": [
          "빠른 설치로는 알 수 없는 점: [설치 가이드](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)에 따르면 Mix Studio에는 Git, Node.js 22 이상, 연결할 ComfyUI가 필요합니다. macOS와 Linux는 소스 기반 ComfyUI 환경이 필요하고, 설치 프로그램은 패키지 앱이 아니라 Git 체크아웃입니다.",
          "기기 밖으로 나가는 데이터: README에 따르면 원격 프롬프트 제공업체는 프롬프트와 이미지를 받을 수 있고, 스마트 음성 입력은 로컬 플래너를 써도 OpenAI를 사용하며, 환경설정에 저장한 키는 data/settings.json에 평문으로 저장되고, 익명 PostHog 분석은 첫 실행 안내 후 기본으로 켜집니다.",
          "주의: Qwen Image 2.1 가중치는 연구용 한정 라이선스이고, 일부 Hugging Face 파일은 라이선스 동의가 필요합니다. 가이드에는 고정 메모리를 쓰는 Windows의 메모리 충돌(issue 79)과 ComfyUI 실행 옵션을 이용한 우회 방법도 나와 있습니다.",
          "대안: [ComfyUI](/ko/power-local-llm/comfyui-review), [InvokeAI](/ko/power-local-llm/invokeai-review), [Stability Matrix](/ko/power-local-llm/stability-matrix-review).",
          "이 페이지가 더하는 것: ComfyUI 의존성, VRAM 구간, 데이터 흐름, 플랫폼 제한을 한곳에 모았습니다."
        ]
      },
      "overview": {
        "id": "what-is-mix-studio",
        "title": "Mix Studio란?",
        "content": [
          "**Mix Studio는 ComfyUI용 로컬 웹 인터페이스입니다.** README에 따르면 이미지 생성, 영역별 프롬프트, 이미지 편집, 비디오 생성, 모션 전이, 업스케일을 위한 ComfyUI API 그래프를 만들어 제출하며, Krea 2, Flux 2 Klein, Qwen Image 2.1, MiniMax H3, LTX, Wan 2.2 같은 엄선된 모델 계열을 갖추고 있습니다.",
          "브라우저에서 Node.js 서버로 동작하며, 같은 Wi-Fi의 휴대폰이나 Tailscale을 통해서도 쓸 수 있는 레이아웃입니다. 코드는 [BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)에 있고, 앱은 제작자의 [AI 도구 페이지](https://blackmixture.com/ai-tools)에 소개되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Mix Studio는 Git 저장소를 체크아웃하는 스크립트로 설치하며, 패키지된 실행 파일은 없습니다.**"
        ],
        "columns": [
          "옵션",
          "다운로드 또는 링크"
        ],
        "rows": [
          {
            "옵션": "Windows",
            "다운로드 또는 링크": "[install_MixStudio.bat](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.bat). 필요하면 winget으로 Git과 Node.js를 설치합니다"
          },
          {
            "옵션": "Mac(Apple silicon)",
            "다운로드 또는 링크": "[install_MixStudio.command](https://github.com/BlackMixture/Mix-Studio/releases/download/v1.3.1/install_MixStudio.command)를 받은 뒤 `zsh ~/Downloads/install_MixStudio.command` 실행"
          },
          {
            "옵션": "Linux",
            "다운로드 또는 링크": "`git clone`으로 저장소를 받고 `./start-mixstudio.sh`를 실행합니다. [Linux 설정 가이드](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) 참조"
          },
          {
            "옵션": "가격",
            "다운로드 또는 링크": "무료(GPL-3.0)"
          },
          {
            "옵션": "웹사이트",
            "다운로드 또는 링크": "[blackmixture.com](https://blackmixture.com/ai-tools)과 [다운로드 페이지](https://blackmixture.github.io/Mix-Studio/)"
          },
          {
            "옵션": "소스 코드",
            "다운로드 또는 링크": "[github.com/BlackMixture/Mix-Studio](https://github.com/BlackMixture/Mix-Studio)"
          },
          {
            "옵션": "개인정보 처리방침",
            "다운로드 또는 링크": "별도 페이지를 찾지 못했습니다. [설치 가이드](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)의 데이터 관련 설명을 참조하십시오"
          }
        ],
        "note": "확인한 버전: 1.3.1. GitHub 릴리스 페이지에 따르면 2026년 12월 25일에 공개됐으며, 확인 시점의 최신 업스트림 업데이트입니다. 앱 내 업데이트를 쓰려면 GitHub의 Download ZIP을 사용하지 마십시오. 업데이트에는 실제 Git 체크아웃이 필요합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**Mix Studio 자체는 가볍고, 하드웨어는 모델과 ComfyUI 뒤의 GPU가 결정합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "소프트웨어",
            "출처의 설명": "Git, Node.js 22 이상, 작동하는 ComfyUI. macOS와 Linux는 소스 기반 ComfyUI 환경 필요"
          },
          {
            "항목": "Windows",
            "출처의 설명": "NVIDIA에서 엄선된 워크플로 전체 지원"
          },
          {
            "항목": "Linux",
            "출처의 설명": "소스 ComfyUI를 통한 NVIDIA. AMD ROCm은 실험적"
          },
          {
            "항목": "Mac",
            "출처의 설명": "Apple silicon은 Metal 호환 일부만 지원하며 MiniMax H3, LTX 2.5, Wan 2.2, SCAIL 2는 사용할 수 없음"
          },
          {
            "항목": "VRAM",
            "출처의 설명": "안내되는 최소 구간 4GB(오프로딩한 Flux 2 Klein 4B 편집). 이미지 16GB, 비디오 24GB 권장. 강제 하한 없음"
          }
        ],
        "note": "가이드에 따르면 VRAM 수치는 안내 경로의 평가이며 모든 해상도나 길이가 들어간다는 보장이 아닙니다. 시스템 RAM은 설치 프로그램의 요구 사항이 아닙니다."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**단계는 프로젝트의 README와 설치 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          {
            "title": "설치 프로그램 받기",
            "whyItMatters": "Windows용 .bat 또는 macOS용 .command 파일을 내려받거나, Linux에서는 저장소를 클론합니다."
          },
          {
            "title": "실행",
            "whyItMatters": ".bat을 열거나 zsh 명령 또는 `./start-mixstudio.sh`를 실행합니다. Mix Studio가 브라우저에서 열리며 Windows에서는 http://127.0.0.1:3300/입니다."
          },
          {
            "title": "ComfyUI 연결",
            "whyItMatters": "설정이 기존 ComfyUI를 감지하거나 Windows에서는 ComfyUI Desktop 설치 프로그램을 안내합니다. 연결 전에 ComfyUI가 생성할 수 있는지 확인하십시오."
          },
          {
            "title": "의존성 설치",
            "whyItMatters": "생성 설정에서 선택한 워크플로에 필요한 누락 노드 팩과 모델 파일을 설치하고 모델 라이선스에 동의합니다."
          },
          {
            "title": "프롬프트 전송처 선택",
            "whyItMatters": "로컬 프롬프트 모델(ComfyUI, Ollama, LM Studio, OpenAI 호환 서버) 또는 원격 제공업체를 고르고 분석 설정을 확인합니다."
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "워크플로",
          "안내 최소 VRAM",
          "권장"
        ],
        "rows": [
          {
            "워크플로": "Flux 2 Klein 4B 편집",
            "안내 최소 VRAM": "4 GB",
            "권장": "16 GB"
          },
          {
            "워크플로": "Krea 2 이미지·편집",
            "안내 최소 VRAM": "8 GB",
            "권장": "16 GB"
          },
          {
            "워크플로": "LTX 2.3, LTX Edit, 10Eros",
            "안내 최소 VRAM": "8 GB",
            "권장": "24 GB"
          },
          {
            "워크플로": "Wan 2.2 14B, SCAIL 2",
            "안내 최소 VRAM": "8 GB",
            "권장": "24 GB"
          },
          {
            "워크플로": "MiniMax H3",
            "안내 최소 VRAM": "12 GB",
            "권장": "24 GB"
          },
          {
            "워크플로": "Klein 9B, Qwen Edit",
            "안내 최소 VRAM": "16 GB",
            "권장": "24 GB"
          }
        ],
        "note": "[설치 가이드](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)의 수치이며 보장은 아닙니다. 프롬프트 보조는 ComfyUI, Ollama, LM Studio, OpenAI 호환 서버로 로컬 실행할 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 기능은 README와 가이드에서 가져왔습니다.**"
        ],
        "items": [
          "**Create와 Edit.** Krea 2, Qwen Image 2.1, Flux 2 Klein, Qwen Image Edit 워크플로로 LoRA, 참조 이미지, 마스크, 인페인팅, 아웃페인팅을 지원합니다.",
          "**Region.** 영역마다 별도의 프롬프트, LoRA 스택, 참조 이미지를 두고 하나의 생성으로 합칩니다.",
          "**비디오.** MiniMax H3, LTX 2.3과 2.5, Wan 2.2, Wan Animate 2, SCAIL 2 모션 전이.",
          "**업스케일과 라이브러리.** SeedVR2와 Ultimate SD Upscale, 그리고 폴더, 메타데이터, 복구 가능한 휴지통을 갖춘 검색 가능한 라이브러리.",
          "**프로필과 휴대폰 접속.** 선택형 PIN이 있는 분리된 로컬 프로필로, 같은 Wi-Fi의 휴대폰이나 Tailscale을 통해 쓸 수 있습니다.",
          "**3D(실험적).** README에 따르면 사진에서 3D를 만드는 워크플로는 형상이 일관되지 않거나 떠다니는 조각이 생길 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**소파에서 생성.** 같은 Wi-Fi의 휴대폰에서 `http://<PC IP>:3300`을 엽니다. 먼저 Owner 프로필에 PIN을 설정하십시오([가이드](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**한 장에 여러 대상.** Region에서 상자를 그리고 각각 프롬프트, LoRA, 참조 이미지를 지정합니다.",
          "**참조 이미지 결합.** Edit에서 최대 세 장을 추가하고 `@`로 프롬프트에서 이미지를 지정합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**GitHub의 Download ZIP 사용.** 앱 내 업데이트에는 실제 Git 체크아웃이 필요합니다([가이드](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md)).",
          "**휴대폰에 127.0.0.1 입력.** 휴대폰 자신을 뜻합니다. PC 주소를 쓰고 방화벽에서 Node를 허용하십시오.",
          "**Windows에서 시스템 RAM 부족.** 가이드는 ComfyUI를 `--disable-pinned-memory --disable-async-offload`로 시작하라고 안내합니다.",
          "**ComfyUI를 별도 컨테이너에서 실행.** [미해결 사용자 보고](https://github.com/BlackMixture/Mix-Studio/issues/74)에 따르면 MiniMax H3 렌더링이 거부됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 네트워크 사용",
        "content": [
          "**README에 따르면 갤러리는 로컬에 남지만 원격 프롬프트 제공업체는 프롬프트와 이미지를 받을 수 있습니다.** 가이드는 스마트 음성 입력이 로컬 플래너를 써도 OpenAI를 사용하고, 환경설정에 저장한 키가 data/settings.json에 평문으로 저장되며 복구 스냅샷에 포함될 수 있다고 덧붙입니다. 로컬 프롬프트 옵션에는 ComfyUI, Ollama, LM Studio, vLLM이나 llama.cpp 같은 OpenAI 호환 서버가 있습니다.",
          "익명 제품 분석은 첫 실행 안내 후 기본으로 PostHog를 사용합니다. 가이드에 따르면 App_Launched와 Generation_Started를 공개 모델 이름과 함께 보낼 뿐이며 설정의 일반에서 끌 수 있습니다. 업데이트는 GitHub 릴리스에서 가져옵니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명이며, 별도의 개인정보처리방침 페이지는 찾지 못했습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**Windows에서 고성능 NVIDIA GPU를 쓰는 사용자**로, 이미 ComfyUI를 쓰고 있거나 설정할 예정이며 노드 그래프보다 간결한 조작을 원하는 경우.",
          "**휴대폰 친화적인 프런트엔드를 원하는 ComfyUI 사용자**로, 기존 모델, 커스텀 노드, 큐를 그대로 쓰고 싶은 경우.",
          "**Git 기반 설치를 받아들일 수 있는 애호가**로, 결과물을 쓰기 전에 모델 라이선스를 읽는 경우."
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
            "핵심 차이": "Mix Studio가 구동하는 노드 기반 엔진. Mix Studio는 그 위에 간결한 조작을 더합니다"
          },
          {
            "앱": "[InvokeAI](/ko/power-local-llm/invokeai-review)",
            "플랫폼": "Windows, Linux, Mac",
            "가격 / 라이선스": "프리미엄 / Apache-2.0",
            "핵심 차이": "자체 캔버스와 엔진을 갖춘 이미지 생성 작업 공간으로 ComfyUI가 필요 없음"
          },
          {
            "앱": "[Stability Matrix](/ko/power-local-llm/stability-matrix-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "ComfyUI를 포함한 여러 이미지 UI를 설치하고 실행하는 패키지 관리자"
          }
        ],
        "note": "노드를 완전히 제어하려면 ComfyUI, 자체 엔진 캔버스는 InvokeAI, 여러 UI 관리는 Stability Matrix가 맞습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Mix Studio를 쓰려면 ComfyUI가 필요합니까?",
            "a": "예. Mix Studio는 ComfyUI 그래프를 만들어 ComfyUI 설치에 제출합니다. 설정은 기존 ComfyUI를 감지하거나 Windows에서는 서명된 ComfyUI Desktop 설치 프로그램을 안내합니다."
          },
          {
            "q": "Mix Studio에는 VRAM이 얼마나 필요합니까?",
            "a": "가이드는 오프로딩한 Flux 2 Klein 4B 편집 경로의 최소 4GB 구간을 제시하고, 이미지에는 16GB, 큰 비디오에는 24GB를 권장하며 강제 하한은 없다고 합니다. 이는 제작자의 수치입니다."
          },
          {
            "q": "Mix Studio는 내 프롬프트를 온라인으로 보냅니까?",
            "a": "개발 측 문서에 따르면 OpenAI나 Gemini 같은 원격 프롬프트 제공업체를 고르거나 OpenAI를 쓰는 스마트 음성 입력을 사용하면 프롬프트가 컴퓨터 밖으로 나갑니다. 갤러리는 로컬에 남고 익명 PostHog 분석은 설정에서 끌 수 있습니다."
          },
          {
            "q": "Mix Studio의 최신 버전은 무엇입니까?",
            "a": "GitHub의 최신 릴리스는 [v1.3.1](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1)이며 2026년 12월 25일에 공개됐습니다. 2026년 12월 25일에 확인했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "README에 따르면 Mix Studio는 간단한 이미지·비디오 조작을 ComfyUI 그래프로 바꿔 주는 무료 GPL-3.0 로컬 웹 인터페이스로, 휴대폰에서도 쓸 수 있고 업데이트가 매우 잦습니다. 반면 Git, Node.js 22, 작동하는 ComfyUI가 필요하고, 앱이 아니라 Git 체크아웃으로 설치되며, 전체 워크플로는 NVIDIA를 쓰는 Windows에서만 지원되고, 원격 제공업체를 고르면 프롬프트가 전송될 수 있으며, API 키는 평문으로 저장되고, 안내 후 분석이 기본으로 켜집니다. 이미 ComfyUI를 쓰거나 고성능 NVIDIA GPU에 설정할 준비가 된 사용자에게 알맞습니다. 패키지된 원클릭 앱을 원한다면 대안을 먼저 살펴보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub의 Mix Studio](https://github.com/BlackMixture/Mix-Studio) — README, GPL-3.0 라이선스, 릴리스 파일. 2026년 12월 25일에 확인했습니다.",
          "[Mix Studio v1.3.1 릴리스](https://github.com/BlackMixture/Mix-Studio/releases/tag/v1.3.1) — 공개일과 설치 파일.",
          "[설치 및 운영 가이드](https://github.com/BlackMixture/Mix-Studio/blob/main/docs/installation-and-operations.md) — 설정, 하드웨어 구간, 개인정보, 알려진 문제.",
          "[Black Mixture의 AI 도구 페이지](https://blackmixture.com/ai-tools)와 [다운로드 페이지](https://blackmixture.github.io/Mix-Studio/) — 제작자의 소개. 2026년 12월 25일에 확인했습니다.",
          "[변경 내역](https://github.com/BlackMixture/Mix-Studio/blob/main/CHANGELOG.md) — 2026년 12월 25일자 1.3.1 항목."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review) — Mix Studio가 구동하는 노드 기반 엔진.",
          "[InvokeAI 리뷰](/ko/power-local-llm/invokeai-review) — 자체 엔진을 갖춘 이미지 생성 작업 공간.",
          "[Stability Matrix 리뷰](/ko/power-local-llm/stability-matrix-review) — 이미지 생성 UI용 패키지 관리자.",
          "[Stable Diffusion Forge 리뷰](/ko/power-local-llm/stable-diffusion-forge-review) — 더 빠른 Stable Diffusion 웹 UI.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
