// Topaz Gigapixel Review: paid desktop AI image upscaler for Mac and Windows with local rendering and optional cloud rendering (hybrid, per the maker)
// Slug: topaz-gigapixel-review
// Companion to: upscayl-review, real-esrgan-ai-image-upscaler-review, alh-pro-review (image upscalers in the directory)
// Facts verified 2026-12-24 against the maker's own pages: topazlabs.com/topaz-gigapixel, /pricing, /privacy; docs.topazlabs.com (Gigapixel quick-start, system-requirements, cloud-rendering, enhancements/ai-models incl. core-models and generative-models);
// docs.topazlabs.com Terms and Conditions (last modified 2024-09-16, entity Topaz Labs Inc., Dallas, Texas); community.topazlabs.com release post "Topaz Gigapixel v1.5.2" (Released December 17, 2026).
// Statements about local rendering, cloud rendering, privacy, price and models are the maker's (attributed). Not hands-on tested, no installer downloaded, no account, no network capture, maker not contacted.
// Prices are USD vendor-billed subscription prices read from the pricing page on 2026-12-24 (local-currency allowlist entry). Stale-project warning is OFF (last update 2026-12-17).
// Siblings Topaz Photo and Topaz Video are separate tiles by other sessions; no link to their reviews. Platform roundups (step 4b): N/A, desktop-only image tool, not an iOS/Android LLM chat app.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-en.webp",
    "title": "Topaz Gigapixel Review: Big AI Models on Your Computer",
    "seoTitle": "Topaz Gigapixel Review: Big AI Models on Your Computer",
    "intro": "Topaz Gigapixel is a paid desktop app for Mac and Windows from Topaz Labs that enlarges and enhances images with AI models, standalone or as a Photoshop and Lightroom Classic plugin. This review covers setup, local and cloud models, hardware, subscription prices and what leaves your computer.",
    "metaDescription": "Topaz Gigapixel runs large AI upscaling models on your own Mac or PC, per the maker. Setup, GPU needs, plan prices and cloud rendering explained.",
    "twitterDescription": "Topaz Gigapixel review: large AI upscaling models on your own computer, per the maker. Hardware, prices and cloud option.",
    "audience": "Photographers, designers and anyone on Mac or Windows who is weighing a subscription image upscaler and wants to know what the maker documents about hardware, price, cloud rendering and what happens to uploaded images.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "topaz gigapixel review",
      "topaz gigapixel price",
      "topaz gigapixel system requirements",
      "topaz gigapixel cloud rendering",
      "topaz gigapixel vs upscayl",
      "ai image upscaler mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**According to its maker, Topaz Gigapixel can run large generative upscaling models such as Wonder 2 and Wonder 3 on your own Mac or Windows PC, using its NeuroStream technology.** It is sold by subscription, and most generative models need 8 GB of video memory according to the documentation. Cloud rendering is an option for generative models and sends the image to Topaz servers; the newest release post is version 1.5.2 of 17 December 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Topaz Gigapixel run large AI upscaling models on your own computer?",
        "answer": "Yes, according to the maker: its NeuroStream technology runs large generative models on your machine, and the product page says “Your files never leave your computer” with local rendering. Check the hardware first, because most generative models need 8 GB of video memory. Cloud rendering is a separate option that sends the image to Topaz servers.",
        "bullets": [
          "Check the hardware first: the maker’s documentation lists 16 GB RAM and a dedicated graphics card with 6 GB video memory as the Windows minimum, and says generative models other than Standard Max need 8 GB of video memory on an NVIDIA or AMD GPU.",
          "Pick the mode on purpose: the documentation says the core models have no cloud rendering, while generative models offer it; cloud rendering is not available when Gigapixel runs as a plugin.",
          "Budget for a subscription: the maker’s pricing page lists Personal from $19 a month with an annual commitment and Pro from $42 a month billed annually; PromptQuorum found no free plan or perpetual licence on it."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Topaz Gigapixel",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "Setup",
        "anchor": "setup"
      },
      {
        "label": "Models",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Hardware and Platforms",
        "anchor": "hardware"
      },
      {
        "label": "Price and Licences",
        "anchor": "pricing"
      },
      {
        "label": "Privacy and Open Questions",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "Topaz Gigapixel is a paid image upscaler for Mac and Windows that, according to its maker, can render on your own computer or, for generative models, in the cloud."
          },
          {
            "type": "plain-terms",
            "text": "You open the app or the Photoshop or Lightroom Classic plugin, choose an image and an AI model, and export a larger version; the maker’s documentation says cloud rendering sends the image to Topaz servers, while local rendering uses your computer’s graphics card."
          }
        ],
        "items": [
          "What stands out, per the maker: NeuroStream runs large generative models such as Wonder 2 and Wonder 3 on your own computer.",
          "Price: subscription only on the maker’s pricing page (read 24 December 2026): Personal at $19 a month with an annual commitment, $29 a month or $149 a year, and Pro at $54 a month (billed monthly for 12 months) or $499 billed annually; PromptQuorum found no free plan and no perpetual licence there.",
          "Local or cloud, per the maker: the product page says “Local or cloud rendering” and, for local rendering, “Your files never leave your computer”; the documentation says the core models have no cloud rendering and that cloud rendering for generative models sends images to Topaz servers.",
          "Hardware, per the documentation: Windows 10 or later with 16 GB RAM and a dedicated GPU with 6 GB video memory, or macOS 13 or later with 16 GB RAM; generative models other than Standard Max need 8 GB of video memory, and they are not supported on integrated graphics.",
          "Version and updates: the newest release post is version 1.5.2, released 17 December 2026, with fixes for CMYK JPEGs sent to the cloud, a hang on Apple M6 and a Wonder model failure on AMD machines.",
          "Plugins and cloud limits: the maker lists Photoshop and Lightroom Classic plugins; cloud rendering is not available in plugin mode, and results stay available for 7 days according to the documentation.",
          "Maker: Topaz Labs, with a Dallas, Texas address on its privacy page."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the maker's product, pricing, documentation and policy pages. PromptQuorum has not installed or tested Topaz Gigapixel."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Topaz Gigapixel",
        "content": [
          "**According to the maker, Topaz Gigapixel is a paid download for Mac and Windows.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Product page",
            "Link": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "Item": "Plans and pricing",
            "Link": "[Topaz Labs pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "Item": "Documentation",
            "Link": "[Topaz Gigapixel docs](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "Item": "System requirements",
            "Link": "[Gigapixel system requirements](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "Item": "Release notes",
            "Link": "[Gigapixel releases](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "Per the maker’s release post, the installers are an .msi for Windows (x64 and Snapdragon) and a .pkg for Apple silicon and Intel Macs; the documentation says you need a fast internet connection to install, activate and update the app."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Topaz Gigapixel": "1.5.2 (newest release post)"
          },
          {
            "Attribute": "Released",
            "Topaz Gigapixel": "17 December 2026 (maker’s release post)"
          },
          {
            "Attribute": "Licence",
            "Topaz Gigapixel": "Proprietary, subscription"
          },
          {
            "Attribute": "Operating system",
            "Topaz Gigapixel": "Windows 10+, macOS 13+"
          },
          {
            "Attribute": "Where it renders (maker)",
            "Topaz Gigapixel": "Your computer; cloud for generative models"
          },
          {
            "Attribute": "Cloud rendering (maker)",
            "Topaz Gigapixel": "Optional; not in plugin mode"
          },
          {
            "Attribute": "Minimum RAM (docs)",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "Attribute": "Minimum GPU (docs, Windows)",
            "Topaz Gigapixel": "Dedicated, 6 GB video memory"
          },
          {
            "Attribute": "Personal plan (maker)",
            "Topaz Gigapixel": "$19/mo annual commitment; $29/mo; $149/yr"
          },
          {
            "Attribute": "Pro plan (maker)",
            "Topaz Gigapixel": "$54/mo (12 months); $499/yr"
          },
          {
            "Attribute": "Plugins (maker)",
            "Topaz Gigapixel": "Photoshop, Lightroom Classic"
          },
          {
            "Attribute": "Batch processing (docs)",
            "Topaz Gigapixel": "Yes, via the file list"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "What Topaz Gigapixel Is",
        "content": [
          "**Topaz Gigapixel enlarges and enhances images with AI models.** The maker’s documentation calls it a desktop app that uses AI to upscale images, graphics and artwork up to 6x while preserving detail, and the product page says it can be used as a standalone app or as a plugin for image editing software.",
          "The documentation groups the models into core models, generative models and legacy models. The core models named there are Standard 2, High Fidelity 2 and 3, Low Resolution 2, Text & Shapes and Art & CG, and the documentation says cloud rendering is not available for them. The generative models named there are Wonder, Standard Max, Recover and Redefine, and the documentation lists Redefine as available locally and in the cloud.",
          "**NeuroStream is the maker's technology for running large generative models on your own computer.** According to the documentation, it reduces video memory needs by up to 95% without sacrificing output quality, with a minor loss of processing speed. The maker’s release post for version 1.5.1 is titled “Wonder 4 Local & Cloud”, while the pricing page lists Wonder 4 under cloud access; check what your plan includes.",
          "Topaz Labs also sells other Topaz products, and the pricing page lists Gigapixel inside the Topaz Studio plans; this review covers Gigapixel only."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Topaz Gigapixel",
        "content": [
          "**Download the installer from your Topaz account, sign in and drop in an image.**"
        ],
        "numberedItems": [
          "Buy a plan on the [pricing page](https://www.topazlabs.com/pricing) and download the installer from your account.",
          "Install the app on your startup disk; the installer also downloads the AI models, so use a fast internet connection.",
          "Sign in with the email address you used at checkout.",
          "Drag an image into the window or choose Browse images.",
          "Click the lightning bolt for Auto mode, or pick a model yourself.",
          "Click Export image to render locally, or Cloud render for a generative model."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local and Cloud Models",
        "content": [
          "**Core models run only on your computer; generative models run locally on compatible systems or in the cloud.**"
        ],
        "columns": [
          "Model",
          "Where it runs",
          "Documented limit"
        ],
        "rows": [
          {
            "Model": "Standard 2, High Fidelity",
            "Where it runs": "Your computer only",
            "Documented limit": "No cloud rendering"
          },
          {
            "Model": "Standard Max",
            "Where it runs": "Local or cloud",
            "Documented limit": "6 GB video memory; cloud input 24 MP"
          },
          {
            "Model": "Wonder",
            "Where it runs": "Local or cloud",
            "Documented limit": "8 GB video memory; cloud 128 MP"
          },
          {
            "Model": "Recover 3",
            "Where it runs": "Local or cloud",
            "Documented limit": "8 GB video memory; cloud input 24 MP"
          },
          {
            "Model": "Redefine",
            "Where it runs": "Local or cloud",
            "Documented limit": "8 GB video memory; cloud 256 MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Upscale a small image.** The documentation describes upscaling of images, graphics and artwork up to 6x.",
          "**Process a folder of pictures.** Add several images to the file list and export them as a batch.",
          "**Work from Photoshop or Lightroom Classic.** Open the plugin; the result goes back to the host program in the input format.",
          "**Compare before saving.** Use the single, split or side-by-side preview."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware and Platforms",
        "content": [
          "**The maker’s documentation lists Windows 10 or later and macOS 13 or later, each with at least 16 GB RAM.** It recommends Windows 11, 24 GB RAM or more and an NVIDIA RTX 20 series or AMD Radeon 5000 series or newer card with 8 GB video memory or more, and on Mac macOS 15 and an M-series Pro, Max or Ultra chip."
        ],
        "items": [
          "Windows minimum, per the documentation: an Intel or AMD CPU with AVX released after 2016, a dedicated NVIDIA, AMD or Intel GPU with 6 GB video memory and 55 GB of free disk space; a Snapdragon (ARM) variant with Windows 11 is listed as well.",
          "Mac minimum, per the documentation: macOS 13 and 16 GB RAM with an M-series chip or an Intel Mac from 2016 or newer, plus 43 GB of disk space.",
          "Generative models: the documentation says they need macOS 14 or newer, at least 16 GB RAM, are not supported on integrated graphics and, other than Standard Max, need 8 GB of video memory with an NVIDIA or AMD GPU; Standard Max needs 6 GB.",
          "Cloud rendering: the documentation recommends it for systems that do not meet these requirements and for large images; its stated limits include a 128 MP input and output for Wonder and a 24 MP input for Standard Max, and results can be downloaded for 7 days.",
          "Internet: the documentation says a stable, fast connection is needed to install, activate and update the app and for cloud rendering; it does not say whether local rendering works without a connection."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Price and Licences",
        "content": [
          "**According to the maker’s pricing page, Topaz Gigapixel is sold by subscription, with Personal and Pro plans.** The page shows “$” without a currency code and its footnotes mention US dollars; PromptQuorum read it on 24 December 2026.",
          "Personal costs $19 a month with an annual commitment (billed every month for 12 months), $29 a month, or $149 a year. Pro costs $54 a month (billed every month for 12 months) or $42 a month as $499 billed annually. Gigapixel is also included in the Topaz Studio plans, whose amounts are not repeated here.",
          "Per the pricing page, Personal allows commercial use for organizations under $1M USD annual revenue, and Pro adds full commercial use, seat management and local access to the Wonder 1 model. The same page says all plans include unlimited local rendering and unlimited cloud image rendering; PromptQuorum found no perpetual licence and no free plan on it.",
          "The software is proprietary; PromptQuorum found no public source repository. The maker’s end user licence agreement and terms govern use, so read them before buying; this is not legal advice."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Open Questions",
        "content": [
          "**The maker says local rendering keeps your files on your computer, and its documentation says cloud rendering sends images to Topaz servers.** What to weigh:"
        ],
        "items": [
          "Cloud upload: per the documentation, a cloud render puts the image in a cloud queue and downloads the result to a folder you choose; results expire after 7 days. The pages PromptQuorum read do not say how long uploaded images are kept or when they are deleted.",
          "Privacy policy: the maker’s privacy page says it collects “only the information needed to provide, support, secure, and improve” its software and services, lists device and usage data, and says it does not sell or share personal information for targeted advertising. It does not say whether images are uploaded and gives no effective date.",
          "Terms: the Terms and Conditions (last modified 16 September 2024) name Topaz Labs Inc. and contain a Submissions section on images you send to Topaz Labs; PromptQuorum could not tell whether it covers cloud rendering uploads, and found no governing-law clause on that page.",
          "Account and connection: the documentation says the app needs an internet connection to install, activate and update.",
          "Image quality: generative models create detail that was not in the original, so check enlarged images before using them where accuracy matters."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Installing on an external drive.** The documentation says the app must be on the startup disk.",
          "**Blocked model downloads.** The maker says firewall, antivirus, VPN or proxy software can cause model download errors.",
          "**Running Gigapixel AI by mistake.** Gigapixel AI is the discontinued predecessor; the subscription app is Topaz Gigapixel.",
          "**Feeding large images to generative models.** After a large image warning, crop or resample it, or use a core model.",
          "**Expecting cloud render in the plugin.** It is not available in plugin mode.",
          "**Leaving cloud results too long.** Downloads expire after 7 days."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel vs. Alternatives",
        "content": [
          "Upscayl, Real-ESRGAN and ALH Pro are other image upscalers in the directory; their makers describe them as free, which makes the price model the main difference."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price model and licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Topaz Gigapixel",
            "Platforms": "Mac, Windows",
            "Price model and licence": "Subscription, proprietary",
            "Key difference": "Optional cloud rendering; plugins"
          },
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free per maker, AGPL-3.0",
            "Key difference": "Desktop app; Vulkan GPU needed"
          },
          {
            "App": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free, BSD-3-Clause",
            "Key difference": "Command-line and Python upscaler"
          },
          {
            "App": "[ALH Pro](/power-local-llm/alh-pro-review)",
            "Platforms": "Windows, Android",
            "Price model and licence": "Free per maker, GPL-3.0",
            "Key difference": "Also video and audio tools"
          }
        ],
        "note": "Third-party features and prices change; check each project before deciding."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Who makes Topaz Gigapixel?",
            "a": "Topaz Labs makes it. The maker’s privacy page lists an address in Dallas, Texas, and its Terms and Conditions name Topaz Labs Inc."
          },
          {
            "q": "Does Topaz Gigapixel run on my own computer?",
            "a": "According to the maker, yes for local rendering: its product page says “Your files never leave your computer” with local rendering, and the documentation says the core models have no cloud rendering. Cloud rendering for generative models is a separate option that sends images to Topaz servers."
          },
          {
            "q": "Is Topaz Gigapixel free?",
            "a": "PromptQuorum found no free plan or perpetual licence on the maker’s pricing page, which lists subscriptions: Personal from $19 a month with an annual commitment and Pro from $42 a month billed annually, read on 24 December 2026."
          },
          {
            "q": "Do I need a graphics card?",
            "a": "According to the documentation, the Windows minimum includes a dedicated GPU with 6 GB video memory, and generative models other than Standard Max need 8 GB on an NVIDIA or AMD card. The documentation recommends cloud rendering for systems that do not meet the requirements."
          },
          {
            "q": "Is Topaz Gigapixel still being updated?",
            "a": "The newest release post is version 1.5.2, released 17 December 2026, according to the maker’s community release notes. PromptQuorum found no statement about a next release."
          },
          {
            "q": "Does it send my images anywhere?",
            "a": "The maker says local rendering keeps files on your computer. Its documentation says cloud rendering, available for generative models, sends the image to Topaz servers and keeps results available for 7 days; the pages PromptQuorum read do not state how long uploads are stored."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Topaz Gigapixel looks like a reasonable option to evaluate if you work on Mac or Windows with a recent graphics card, accept a subscription and want an upscaler that, according to the maker, renders on your own computer and can also render in the cloud, as a standalone app or as a Photoshop or Lightroom Classic plugin.",
          "The reservations: the subscription price, cloud rendering that sends images to the maker’s servers, generative models that need more video memory, a privacy page that does not say how uploaded images are handled, internet access needed for activation and updates, and AI-added detail that is generated rather than recovered."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Topaz Gigapixel product page](https://www.topazlabs.com/topaz-gigapixel) — features, platforms, local and cloud rendering statements.",
          "[Topaz Labs pricing](https://www.topazlabs.com/pricing) — plans, prices, commercial-use limits, read 24 December 2026.",
          "[Gigapixel quick start](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — standalone and plugin use, local and cloud export.",
          "[Gigapixel system requirements](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — minimum and recommended hardware.",
          "[Gigapixel cloud rendering](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — cloud queue, size limits, 7-day expiry.",
          "[Gigapixel AI models](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — model groups and the NeuroStream statement.",
          "[Core models](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — models without cloud rendering.",
          "[Generative models](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — hardware needs and cloud recommendation.",
          "[Gigapixel v1.5.2 release post](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — release of 17 December 2026 and changelog.",
          "[Topaz Labs privacy page](https://www.topazlabs.com/privacy) — data statements and company address.",
          "[Topaz Labs Terms and Conditions](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — entity name and submissions clause, last modified 16 September 2024.",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — installation and common problems."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Upscayl Review](/power-local-llm/upscayl-review) — a desktop image upscaler its maker describes as free.",
          "[Real-ESRGAN Review](/power-local-llm/real-esrgan-ai-image-upscaler-review) — the upscaler model family many tools build on.",
          "[ALH Pro Review](/power-local-llm/alh-pro-review) — image, video and audio tools for Windows.",
          "[Local LLM Images and Video Compared](/power-local-llm/local-llm-images-video-compared) — image and video tools side by side.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "large generative upscaling models on your own computer",
      "fact": "According to the maker, NeuroStream runs large generative models such as Wonder 2 and Wonder 3 locally and reduces video memory needs by up to 95%.",
      "sourceUrl": "https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-de.webp",
    "title": "Topaz Gigapixel Review: Große KI-Modelle auf Ihrem PC",
    "seoTitle": "Topaz Gigapixel Review: Große KI-Modelle auf Ihrem PC",
    "intro": "Topaz Gigapixel ist eine kostenpflichtige Desktop-App von Topaz Labs für Mac und Windows, die Bilder mit KI-Modellen vergrößert und verbessert, eigenständig oder als Plugin für Photoshop und Lightroom Classic. Diese Übersicht behandelt Einrichtung, lokale und Cloud-Modelle, Hardware, Abopreise und was Ihren Rechner verlässt.",
    "metaDescription": "Topaz Gigapixel führt laut Hersteller große KI-Upscaling-Modelle auf Ihrem Mac oder PC aus. Einrichtung, GPU-Bedarf, Abopreise und Cloud-Rendering.",
    "twitterDescription": "Topaz Gigapixel Review: große KI-Upscaling-Modelle auf dem eigenen Rechner, laut Hersteller. Hardware, Preise und Cloud-Option.",
    "audience": "Fotografinnen, Designer und alle mit Mac oder Windows, die ein Abo-Programm zum Bild-Upscaling abwägen und wissen wollen, was der Hersteller zu Hardware, Preis, Cloud-Rendering und dem Umgang mit hochgeladenen Bildern dokumentiert.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "topaz gigapixel rezension",
      "topaz gigapixel preis",
      "topaz gigapixel systemanforderungen",
      "topaz gigapixel cloud rendering",
      "topaz gigapixel vs upscayl",
      "ki bild upscaler mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**Laut Hersteller kann Topaz Gigapixel mit seiner NeuroStream-Technik große generative Upscaling-Modelle wie Wonder 2 und Wonder 3 auf Ihrem eigenen Mac oder Windows-PC ausführen.** Die App wird im Abo verkauft, und die meisten generativen Modelle brauchen laut Dokumentation 8 GB Videospeicher. Cloud-Rendering ist für generative Modelle eine Option und sendet das Bild an Topaz-Server; der neueste Release-Beitrag ist Version 1.5.2 vom 17. Dezember 2026.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Topaz Gigapixel große KI-Upscaling-Modelle auf Ihrem Rechner ausführen?",
        "answer": "Ja, laut Hersteller: Die NeuroStream-Technik führt große generative Modelle auf Ihrem Gerät aus, und die Produktseite sagt für lokales Rendering „Your files never leave your computer“. Prüfen Sie zuerst die Hardware, denn die meisten generativen Modelle brauchen 8 GB Videospeicher. Cloud-Rendering ist eine separate Option und sendet das Bild an Topaz-Server.",
        "bullets": [
          "Prüfen Sie zuerst die Hardware: Die Dokumentation des Herstellers nennt als Windows-Minimum 16 GB RAM und eine dedizierte Grafikkarte mit 6 GB Videospeicher und sagt, generative Modelle außer Standard Max benötigten 8 GB Videospeicher auf einer NVIDIA- oder AMD-GPU.",
          "Wählen Sie den Modus bewusst: Laut Dokumentation haben die Kernmodelle kein Cloud-Rendering, generative Modelle bieten es an; als Plugin ist Cloud-Rendering nicht verfügbar.",
          "Planen Sie ein Abo ein: Die Preisseite des Herstellers nennt Personal ab 19 US-Dollar im Monat mit Jahresbindung und Pro ab 42 US-Dollar im Monat bei jährlicher Abrechnung; PromptQuorum fand dort weder einen Gratis-Tarif noch eine Dauerlizenz."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Topaz Gigapixel erhalten",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es ist",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Hardware und Plattformen",
        "anchor": "hardware"
      },
      {
        "label": "Preis und Lizenzen",
        "anchor": "pricing"
      },
      {
        "label": "Datenschutz und offene Fragen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "Topaz Gigapixel ist ein kostenpflichtiger Bild-Upscaler für Mac und Windows, der laut Hersteller auf Ihrem eigenen Rechner oder, bei generativen Modellen, in der Cloud rendern kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen die App oder das Plugin für Photoshop oder Lightroom Classic, wählen ein Bild und ein KI-Modell und exportieren eine größere Version; laut Dokumentation des Herstellers sendet Cloud-Rendering das Bild an Topaz-Server, während lokales Rendering die Grafikkarte Ihres Rechners nutzt."
          }
        ],
        "items": [
          "Das Besondere, laut Hersteller: NeuroStream führt große generative Modelle wie Wonder 2 und Wonder 3 auf Ihrem eigenen Rechner aus.",
          "Preis: Laut Preisseite des Herstellers (gelesen am 24. Dezember 2026) nur im Abo: Personal für 19 US-Dollar im Monat mit Jahresbindung, 29 US-Dollar im Monat oder 149 US-Dollar im Jahr, Pro für 54 US-Dollar im Monat (12 Monate monatlich abgerechnet) oder 499 US-Dollar bei jährlicher Abrechnung; PromptQuorum fand dort weder einen Gratis-Tarif noch eine Dauerlizenz.",
          "Lokal oder Cloud laut Hersteller: Die Produktseite nennt „Local or cloud rendering“ und sagt zum lokalen Rendering „Your files never leave your computer“; die Dokumentation sagt, die Kernmodelle hätten kein Cloud-Rendering, und Cloud-Rendering für generative Modelle sende Bilder an Topaz-Server.",
          "Hardware laut Dokumentation: Windows 10 oder neuer mit 16 GB RAM und dedizierter GPU mit 6 GB Videospeicher oder macOS 13 oder neuer mit 16 GB RAM; generative Modelle außer Standard Max brauchen 8 GB Videospeicher und werden auf integrierter Grafik nicht unterstützt.",
          "Version und Updates: Der neueste Release-Beitrag ist Version 1.5.2 vom 17. Dezember 2026 mit Korrekturen für CMYK-JPEGs in der Cloud, einen Hänger unter Apple M6 und einen Wonder-Modellfehler auf AMD-Rechnern.",
          "Plugins und Cloud-Grenzen: Der Hersteller nennt Plugins für Photoshop und Lightroom Classic; im Plugin-Modus ist Cloud-Rendering nicht verfügbar, und Ergebnisse bleiben laut Dokumentation 7 Tage abrufbar.",
          "Hersteller: Topaz Labs, auf der Datenschutzseite mit Adresse in Dallas, Texas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Produkt-, Preis-, Dokumentations- und Richtlinienseiten des Herstellers. PromptQuorum hat Topaz Gigapixel weder installiert noch getestet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Topaz Gigapixel erhalten",
        "content": [
          "**Laut Hersteller ist Topaz Gigapixel ein kostenpflichtiger Download für Mac und Windows.**"
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Produktseite",
            "Link": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "Eintrag": "Tarife und Preise",
            "Link": "[Topaz-Labs-Preise](https://www.topazlabs.com/pricing)"
          },
          {
            "Eintrag": "Dokumentation",
            "Link": "[Topaz-Gigapixel-Dokumentation](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "Eintrag": "Systemanforderungen",
            "Link": "[Gigapixel-Systemanforderungen](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "Eintrag": "Versionshinweise",
            "Link": "[Gigapixel-Releases](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "Laut Release-Beitrag des Herstellers sind die Installationsprogramme eine .msi für Windows (x64 und Snapdragon) und eine .pkg für Macs mit Apple Silicon und Intel; laut Dokumentation brauchen Sie eine schnelle Internetverbindung, um die App zu installieren, zu aktivieren und zu aktualisieren."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Topaz Gigapixel": "1.5.2 (neuester Release-Beitrag)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Topaz Gigapixel": "17. Dezember 2026 (Release-Beitrag)"
          },
          {
            "Merkmal": "Lizenz",
            "Topaz Gigapixel": "Proprietär, Abo"
          },
          {
            "Merkmal": "Betriebssystem",
            "Topaz Gigapixel": "Windows 10+, macOS 13+"
          },
          {
            "Merkmal": "Wo gerendert wird (Hersteller)",
            "Topaz Gigapixel": "Ihr Rechner; Cloud bei generativen Modellen"
          },
          {
            "Merkmal": "Cloud-Rendering (Hersteller)",
            "Topaz Gigapixel": "Optional; nicht im Plugin-Modus"
          },
          {
            "Merkmal": "Mindest-RAM (Doku)",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "Merkmal": "Mindest-GPU (Doku, Windows)",
            "Topaz Gigapixel": "Dediziert, 6 GB Videospeicher"
          },
          {
            "Merkmal": "Tarif Personal (Hersteller)",
            "Topaz Gigapixel": "19 $/Monat Jahresbindung; 29 $/Monat; 149 $/Jahr"
          },
          {
            "Merkmal": "Tarif Pro (Hersteller)",
            "Topaz Gigapixel": "54 $/Monat (12 Monate); 499 $/Jahr"
          },
          {
            "Merkmal": "Plugins (Hersteller)",
            "Topaz Gigapixel": "Photoshop, Lightroom Classic"
          },
          {
            "Merkmal": "Stapelverarbeitung (Doku)",
            "Topaz Gigapixel": "Ja, über die Dateiliste"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "Was Topaz Gigapixel ist",
        "content": [
          "**Topaz Gigapixel vergrößert und verbessert Bilder mit KI-Modellen.** Die Dokumentation des Herstellers nennt es eine Desktop-App, die mit KI Bilder, Grafiken und Kunstwerke bis zum 6-Fachen hochskaliert und dabei Details bewahrt, und die Produktseite sagt, man könne sie als eigenständige App oder als Plugin für Bildbearbeitungsprogramme nutzen.",
          "Die Dokumentation gruppiert die Modelle in Kernmodelle, generative Modelle und Legacy-Modelle. Als Kernmodelle nennt sie Standard 2, High Fidelity 2 und 3, Low Resolution 2, Text & Shapes sowie Art & CG und sagt, für sie sei Cloud-Rendering nicht verfügbar. Als generative Modelle nennt sie Wonder, Standard Max, Recover und Redefine und führt Redefine als lokal und in der Cloud verfügbar auf.",
          "**NeuroStream ist die Technik des Herstellers, um große generative Modelle auf dem eigenen Rechner auszuführen.** Laut Dokumentation senkt sie den Bedarf an Videospeicher um bis zu 95 % ohne Abstriche bei der Ausgabequalität, bei etwas geringerer Geschwindigkeit. Der Release-Beitrag zu Version 1.5.1 heißt „Wonder 4 Local & Cloud“, während die Preisseite Wonder 4 unter Cloud-Zugriff aufführt; prüfen Sie, was Ihr Tarif enthält.",
          "Topaz Labs verkauft auch weitere Topaz-Produkte, und die Preisseite führt Gigapixel in den Topaz-Studio-Tarifen auf; diese Rezension behandelt nur Gigapixel."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Topaz Gigapixel einrichten",
        "content": [
          "**Installer aus dem Topaz-Konto laden, anmelden und ein Bild hineinziehen.**"
        ],
        "numberedItems": [
          "Buchen Sie einen Tarif auf der [Preisseite](https://www.topazlabs.com/pricing) und laden Sie den Installer aus Ihrem Konto.",
          "Installieren Sie die App auf dem Startlaufwerk; der Installer lädt auch die KI-Modelle, nutzen Sie daher eine schnelle Verbindung.",
          "Melden Sie sich mit der E-Mail-Adresse an, die Sie beim Kauf verwendet haben.",
          "Ziehen Sie ein Bild in das Fenster oder wählen Sie Browse images.",
          "Klicken Sie auf das Blitzsymbol für den Auto-Modus oder wählen Sie selbst ein Modell.",
          "Klicken Sie auf Export image für lokales Rendering oder auf Cloud render bei einem generativen Modell."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale und Cloud-Modelle",
        "content": [
          "**Kernmodelle laufen nur auf Ihrem Rechner; generative Modelle laufen auf passenden Systemen lokal oder in der Cloud.**"
        ],
        "columns": [
          "Modell",
          "Wo es läuft",
          "Dokumentierte Grenze"
        ],
        "rows": [
          {
            "Modell": "Standard 2, High Fidelity",
            "Wo es läuft": "Nur auf Ihrem Rechner",
            "Dokumentierte Grenze": "Kein Cloud-Rendering"
          },
          {
            "Modell": "Standard Max",
            "Wo es läuft": "Lokal oder Cloud",
            "Dokumentierte Grenze": "6 GB Videospeicher; Cloud-Eingabe 24 MP"
          },
          {
            "Modell": "Wonder",
            "Wo es läuft": "Lokal oder Cloud",
            "Dokumentierte Grenze": "8 GB Videospeicher; Cloud 128 MP"
          },
          {
            "Modell": "Recover 3",
            "Wo es läuft": "Lokal oder Cloud",
            "Dokumentierte Grenze": "8 GB Videospeicher; Cloud-Eingabe 24 MP"
          },
          {
            "Modell": "Redefine",
            "Wo es läuft": "Lokal oder Cloud",
            "Dokumentierte Grenze": "8 GB Videospeicher; Cloud 256 MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Kleines Bild vergrößern.** Die Dokumentation beschreibt das Hochskalieren von Fotos, Grafiken und Illustrationen bis 6x.",
          "**Viele Bilder verarbeiten.** Mehrere Dateien in die Dateiliste laden und als Stapel exportieren.",
          "**Aus Photoshop oder Lightroom Classic arbeiten.** Plugin öffnen; das Ergebnis geht im Eingabeformat zurück an das Programm.",
          "**Vor dem Speichern vergleichen.** Nutzen Sie die Einzel-, Split- oder Nebeneinander-Vorschau."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware und Plattformen",
        "content": [
          "**Die Dokumentation des Herstellers nennt Windows 10 oder neuer und macOS 13 oder neuer, jeweils mit mindestens 16 GB RAM.** Empfohlen werden Windows 11, 24 GB RAM oder mehr und eine NVIDIA-RTX-20-Karte oder AMD Radeon 5000 oder neuer mit 8 GB Videospeicher oder mehr, auf dem Mac macOS 15 und ein M-Chip der Pro-, Max- oder Ultra-Klasse."
        ],
        "items": [
          "Windows-Minimum laut Dokumentation: eine Intel- oder AMD-CPU mit AVX nach 2016, eine dedizierte NVIDIA-, AMD- oder Intel-GPU mit 6 GB Videospeicher und 55 GB freier Speicherplatz; eine Snapdragon-Variante (ARM) mit Windows 11 ist ebenfalls aufgeführt.",
          "Mac-Minimum laut Dokumentation: macOS 13 und 16 GB RAM mit einem M-Chip oder einem Intel-Mac ab 2016 sowie 43 GB Speicherplatz.",
          "Generative Modelle: Laut Dokumentation brauchen sie macOS 14 oder neuer und mindestens 16 GB RAM, werden auf integrierter Grafik nicht unterstützt und benötigen außer Standard Max 8 GB Videospeicher mit einer NVIDIA- oder AMD-GPU; Standard Max braucht 6 GB.",
          "Cloud-Rendering: Die Dokumentation empfiehlt es für Systeme, die diese Anforderungen nicht erfüllen, und für große Bilder; genannte Grenzen sind unter anderem 128 MP Ein- und Ausgabe bei Wonder und 24 MP Eingabe bei Standard Max, und Ergebnisse lassen sich 7 Tage herunterladen.",
          "Internet: Laut Dokumentation ist eine stabile, schnelle Verbindung nötig, um die App zu installieren, zu aktivieren und zu aktualisieren und für Cloud-Rendering; ob lokales Rendering ohne Verbindung funktioniert, sagt sie nicht."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis und Lizenzen",
        "content": [
          "**Laut Preisseite des Herstellers wird Topaz Gigapixel im Abo verkauft, mit den Tarifen Personal und Pro.** Die Seite zeigt „$“ ohne Währungskürzel, und ihre Fußnoten nennen US-Dollar; PromptQuorum hat sie am 24. Dezember 2026 gelesen.",
          "Personal kostet 19 US-Dollar im Monat mit Jahresbindung (zwölf Monate monatlich abgerechnet), 29 US-Dollar im Monat oder 149 US-Dollar im Jahr. Pro kostet 54 US-Dollar im Monat (zwölf Monate monatlich abgerechnet) oder 42 US-Dollar im Monat als 499 US-Dollar bei jährlicher Abrechnung. Gigapixel ist außerdem in den Topaz-Studio-Tarifen enthalten, deren Beträge hier nicht wiederholt werden.",
          "Laut Preisseite erlaubt Personal die kommerzielle Nutzung für Organisationen mit unter 1 Mio. US-Dollar Jahresumsatz, und Pro ergänzt volle kommerzielle Nutzung, Seat-Verwaltung und lokalen Zugriff auf das Modell Wonder 1. Dieselbe Seite sagt, alle Tarife enthielten unbegrenztes lokales Rendering und unbegrenztes Cloud-Bild-Rendering; PromptQuorum fand dort keine Dauerlizenz und keinen Gratis-Tarif.",
          "Die Software ist proprietär; PromptQuorum fand kein öffentliches Quellcode-Repository. Lizenzvertrag und Nutzungsbedingungen des Herstellers regeln die Nutzung, lesen Sie sie vor dem Kauf; dies ist keine Rechtsberatung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und offene Fragen",
        "content": [
          "**Der Hersteller sagt, lokales Rendering lasse Ihre Dateien auf Ihrem Rechner, und seine Dokumentation sagt, Cloud-Rendering sende Bilder an Topaz-Server.** Was zu bedenken ist:"
        ],
        "items": [
          "Cloud-Upload: Laut Dokumentation landet das Bild bei einem Cloud-Render in einer Cloud-Warteschlange, und das Ergebnis wird in einen von Ihnen gewählten Ordner geladen; Ergebnisse verfallen nach 7 Tagen. Die von PromptQuorum gelesenen Seiten sagen nicht, wie lange hochgeladene Bilder gespeichert werden oder wann sie gelöscht werden.",
          "Datenschutzerklärung: Die Datenschutzseite des Herstellers sagt, er erhebe „only the information needed to provide, support, secure, and improve“ seine Software und Dienste, nennt Geräte- und Nutzungsdaten und sagt, er verkaufe oder teile keine personenbezogenen Daten für gezielte Werbung. Sie sagt nicht, ob Bilder hochgeladen werden, und nennt kein Datum des Inkrafttretens.",
          "Bedingungen: Die Terms and Conditions (zuletzt geändert am 16. September 2024) nennen Topaz Labs Inc. und enthalten einen Abschnitt „Submissions“ zu Bildern, die Sie an Topaz Labs senden; PromptQuorum konnte nicht erkennen, ob er Cloud-Rendering-Uploads abdeckt, und fand auf dieser Seite keine Klausel zum anwendbaren Recht.",
          "Konto und Verbindung: Laut Dokumentation braucht die App eine Internetverbindung, um sie zu installieren, zu aktivieren und zu aktualisieren.",
          "Bildqualität: Generative Modelle erzeugen Details, die im Original nicht vorhanden waren; prüfen Sie vergrößerte Bilder, bevor Sie sie dort einsetzen, wo es auf Genauigkeit ankommt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Auf ein externes Laufwerk installieren.** Laut Dokumentation muss die App auf dem Startlaufwerk liegen.",
          "**Blockierte Modell-Downloads.** Laut Hersteller können Firewall, Virenschutz, VPN oder Proxy Fehler beim Laden auslösen.",
          "**Versehentlich Gigapixel AI nutzen.** Gigapixel AI ist der eingestellte Vorgänger; die Abo-App heißt Topaz Gigapixel.",
          "**Große Bilder in generative Modelle geben.** Bei der Warnung zu großen Bildern zuschneiden, verkleinern oder ein Kernmodell nehmen.",
          "**Cloud-Rendering im Plugin erwarten.** Im Plugin-Modus gibt es das nicht.",
          "**Cloud-Ergebnisse liegen lassen.** Downloads verfallen nach 7 Tagen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel im Vergleich mit Alternativen",
        "content": [
          "Upscayl, Real-ESRGAN und ALH Pro sind weitere Bild-Upscaler im Verzeichnis; ihre Hersteller beschreiben sie als kostenlos, sodass das Preismodell der Hauptunterschied ist."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preismodell und Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "Topaz Gigapixel",
            "Plattformen": "Mac, Windows",
            "Preismodell und Lizenz": "Abo, proprietär",
            "Wichtigster Unterschied": "Optionales Cloud-Rendering; Plugins"
          },
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis lt. Hersteller, AGPL-3.0",
            "Wichtigster Unterschied": "Desktop-App; Vulkan-GPU nötig"
          },
          {
            "App": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis, BSD-3-Clause",
            "Wichtigster Unterschied": "Kommandozeilen- und Python-Upscaler"
          },
          {
            "App": "[ALH Pro](/de/power-local-llm/alh-pro-review)",
            "Plattformen": "Windows, Android",
            "Preismodell und Lizenz": "Gratis lt. Hersteller, GPL-3.0",
            "Wichtigster Unterschied": "Auch Video- und Audio-Werkzeuge"
          }
        ],
        "note": "Funktionen und Preise anderer Anbieter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Wer stellt Topaz Gigapixel her?",
            "a": "Topaz Labs stellt es her. Die Datenschutzseite des Herstellers nennt eine Adresse in Dallas, Texas, und seine Terms and Conditions nennen Topaz Labs Inc."
          },
          {
            "q": "Läuft Topaz Gigapixel auf meinem eigenen Rechner?",
            "a": "Laut Hersteller ja, beim lokalen Rendering: Seine Produktseite sagt bei lokalem Rendering „Your files never leave your computer“, und die Dokumentation sagt, die Kernmodelle hätten kein Cloud-Rendering. Cloud-Rendering für generative Modelle ist eine separate Option, die Bilder an Topaz-Server sendet."
          },
          {
            "q": "Ist Topaz Gigapixel kostenlos?",
            "a": "PromptQuorum fand auf der Preisseite des Herstellers keinen Gratis-Tarif und keine Dauerlizenz; sie führt Abos auf: Personal ab 19 US-Dollar im Monat mit Jahresbindung und Pro ab 42 US-Dollar im Monat bei jährlicher Abrechnung, gelesen am 24. Dezember 2026."
          },
          {
            "q": "Brauche ich eine Grafikkarte?",
            "a": "Laut Dokumentation gehört zum Windows-Minimum eine dedizierte GPU mit 6 GB Videospeicher, und generative Modelle außer Standard Max brauchen 8 GB auf einer NVIDIA- oder AMD-Karte. Die Dokumentation empfiehlt Cloud-Rendering für Systeme, die die Anforderungen nicht erfüllen."
          },
          {
            "q": "Wird Topaz Gigapixel noch aktualisiert?",
            "a": "Der neueste Release-Beitrag ist laut den Community-Versionshinweisen des Herstellers Version 1.5.2 vom 17. Dezember 2026. PromptQuorum fand keine Aussage zu einer nächsten Version."
          },
          {
            "q": "Sendet es meine Bilder irgendwohin?",
            "a": "Der Hersteller sagt, lokales Rendering lasse Dateien auf Ihrem Rechner. Seine Dokumentation sagt, Cloud-Rendering, das für generative Modelle verfügbar ist, sende das Bild an Topaz-Server und halte Ergebnisse 7 Tage bereit; wie lange Uploads gespeichert werden, nennen die von PromptQuorum gelesenen Seiten nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Topaz Gigapixel wirkt wie eine vernünftige Option zum Ausprobieren, wenn Sie mit Mac oder Windows und einer aktuellen Grafikkarte arbeiten, ein Abo akzeptieren und einen Upscaler wollen, der laut Hersteller auf Ihrem eigenen Rechner rendert und auch in der Cloud rendern kann, als eigenständige App oder als Plugin für Photoshop oder Lightroom Classic.",
          "Die Vorbehalte: der Abopreis, Cloud-Rendering, das Bilder an die Server des Herstellers sendet, generative Modelle mit höherem Videospeicherbedarf, eine Datenschutzseite, die den Umgang mit hochgeladenen Bildern nicht beschreibt, der Internetzugang für Aktivierung und Updates sowie von der KI erzeugte statt wiederhergestellte Details."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel) — Funktionen, Plattformen, Aussagen zu lokalem und Cloud-Rendering.",
          "[Topaz-Labs-Preise](https://www.topazlabs.com/pricing) — Tarife, Preise, Grenzen der kommerziellen Nutzung, gelesen am 24. Dezember 2026.",
          "[Gigapixel-Schnellstart](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — eigenständige und Plugin-Nutzung, lokaler und Cloud-Export.",
          "[Gigapixel-Systemanforderungen](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — minimale und empfohlene Hardware.",
          "[Gigapixel-Cloud-Rendering](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — Cloud-Warteschlange, Größenlimits, 7-Tage-Frist.",
          "[Gigapixel-KI-Modelle](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — Modellgruppen und die Aussage zu NeuroStream.",
          "[Kernmodelle](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — Modelle ohne Cloud-Rendering.",
          "[Generative Modelle](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — Hardwarebedarf und Cloud-Empfehlung.",
          "[Release-Beitrag Gigapixel v1.5.2](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — Release vom 17. Dezember 2026 und Änderungsliste.",
          "[Datenschutzseite von Topaz Labs](https://www.topazlabs.com/privacy) — Datenaussagen und Firmenadresse.",
          "[Terms and Conditions von Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — Firmenname und Submissions-Klausel, zuletzt geändert am 16. September 2024.",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — Installation und häufige Probleme."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Upscayl Rezension](/de/power-local-llm/upscayl-review) — ein Desktop-Bild-Upscaler, den sein Hersteller als kostenlos beschreibt.",
          "[Real-ESRGAN Rezension](/de/power-local-llm/real-esrgan-ai-image-upscaler-review) — die Upscaler-Modellfamilie, auf der viele Werkzeuge aufbauen.",
          "[ALH Pro Rezension](/de/power-local-llm/alh-pro-review) — Bild-, Video- und Audio-Werkzeuge für Windows.",
          "[Lokale LLMs für Bilder und Video im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — Bild- und Video-Werkzeuge nebeneinander.",
          "[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-es.webp",
    "title": "Topaz Gigapixel reseña: grandes modelos IA en tu PC",
    "seoTitle": "Topaz Gigapixel reseña: grandes modelos IA en tu PC",
    "intro": "Topaz Gigapixel es una app de escritorio de pago de Topaz Labs para Mac y Windows que amplía y mejora imágenes con modelos de IA, sola o como plugin de Photoshop y Lightroom Classic. Aquí se explican la instalación, los modelos locales y en la nube, el hardware, las suscripciones y qué sale de tu equipo.",
    "metaDescription": "Según el fabricante, Topaz Gigapixel ejecuta grandes modelos de escalado con IA en tu Mac o PC. Instalación, GPU, precios y renderizado en la nube.",
    "twitterDescription": "Topaz Gigapixel reseña: grandes modelos de escalado con IA en tu equipo, según el fabricante. Hardware, precios y nube.",
    "audience": "Fotógrafos, diseñadores y cualquiera con Mac o Windows que esté valorando un escalador de imágenes por suscripción y quiera saber qué documenta el desarrollador sobre hardware, precio, renderizado en la nube y qué ocurre con las imágenes subidas.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "reseña topaz gigapixel",
      "topaz gigapixel precio",
      "topaz gigapixel requisitos del sistema",
      "topaz gigapixel renderizado en la nube",
      "topaz gigapixel vs upscayl",
      "escalador de imágenes ia mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**Según su fabricante, Topaz Gigapixel puede ejecutar grandes modelos generativos de escalado, como Wonder 2 y Wonder 3, en tu propio Mac o PC con Windows gracias a su tecnología NeuroStream.** Se vende por suscripción y la mayoría de los modelos generativos necesitan 8 GB de memoria de vídeo según la documentación. El renderizado en la nube es opcional para los modelos generativos y envía la imagen a los servidores de Topaz; la publicación más reciente es la 1.5.2 del 17 de diciembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Topaz Gigapixel ejecutar grandes modelos de escalado en tu equipo?",
        "answer": "Sí, según el fabricante: su tecnología NeuroStream ejecuta grandes modelos generativos en tu máquina, y la página del producto dice sobre el renderizado local “Your files never leave your computer”. Revisa antes el hardware, porque la mayoría de los modelos generativos necesitan 8 GB de memoria de vídeo. El renderizado en la nube es una opción aparte que envía la imagen a los servidores de Topaz.",
        "bullets": [
          "Revisa primero el hardware: la documentación del desarrollador indica como mínimo en Windows 16 GB de RAM y una tarjeta gráfica dedicada con 6 GB de memoria de vídeo, y dice que los modelos generativos distintos de Standard Max necesitan 8 GB de memoria de vídeo en una GPU NVIDIA o AMD.",
          "Elige el modo a propósito: según la documentación, los modelos básicos no tienen renderizado en la nube y los generativos sí; como plugin, el renderizado en la nube no está disponible.",
          "Cuenta con una suscripción: la página de precios del desarrollador indica Personal desde 19 dólares al mes con compromiso anual y Pro desde 42 dólares al mes con facturación anual; PromptQuorum no encontró en ella un plan gratuito ni una licencia perpetua."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Cómo obtener Topaz Gigapixel",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "Instalación",
        "anchor": "setup"
      },
      {
        "label": "Modelos",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Hardware y plataformas",
        "anchor": "hardware"
      },
      {
        "label": "Precio y licencias",
        "anchor": "pricing"
      },
      {
        "label": "Privacidad y preguntas abiertas",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "Topaz Gigapixel es un escalador de imágenes de pago para Mac y Windows que, según su desarrollador, puede renderizar en tu propio equipo o, con modelos generativos, en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Abres la app o el plugin de Photoshop o Lightroom Classic, eliges una imagen y un modelo de IA y exportas una versión más grande; según la documentación del desarrollador, el renderizado en la nube envía la imagen a los servidores de Topaz, mientras que el renderizado local usa la tarjeta gráfica de tu equipo."
          }
        ],
        "items": [
          "Lo que destaca, según el fabricante: NeuroStream ejecuta grandes modelos generativos como Wonder 2 y Wonder 3 en tu propio equipo.",
          "Precio: solo por suscripción en la página de precios del desarrollador (leída el 24 de diciembre de 2026): Personal a 19 dólares al mes con compromiso anual, 29 dólares al mes o 149 dólares al año, y Pro a 54 dólares al mes (facturados mensualmente durante 12 meses) o 499 dólares con facturación anual; PromptQuorum no encontró allí un plan gratuito ni una licencia perpetua.",
          "Local o nube, según el desarrollador: la página de producto dice “Local or cloud rendering” y, para el renderizado local, “Your files never leave your computer”; la documentación dice que los modelos básicos no tienen renderizado en la nube y que el renderizado en la nube de los modelos generativos envía imágenes a los servidores de Topaz.",
          "Hardware, según la documentación: Windows 10 o posterior con 16 GB de RAM y una GPU dedicada con 6 GB de memoria de vídeo, o macOS 13 o posterior con 16 GB de RAM; los modelos generativos distintos de Standard Max necesitan 8 GB de memoria de vídeo y no se admiten en gráficos integrados.",
          "Versión y actualizaciones: la publicación de versión más reciente es la 1.5.2, del 17 de diciembre de 2026, con correcciones para JPEG CMYK enviados a la nube, un bloqueo en Apple M6 y un fallo del modelo Wonder en equipos AMD.",
          "Plugins y límites de la nube: el desarrollador indica plugins para Photoshop y Lightroom Classic; en modo plugin no hay renderizado en la nube, y los resultados siguen disponibles 7 días según la documentación.",
          "Desarrollador: Topaz Labs, con una dirección en Dallas, Texas, en su página de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en las páginas de producto, precios, documentación y políticas del fabricante. PromptQuorum no ha instalado ni probado Topaz Gigapixel."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Topaz Gigapixel",
        "content": [
          "**Según el desarrollador, Topaz Gigapixel es una descarga de pago para Mac y Windows.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Página de producto",
            "Enlace": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[Precios de Topaz Labs](https://www.topazlabs.com/pricing)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Topaz Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "Elemento": "Requisitos del sistema",
            "Enlace": "[Requisitos de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Versiones de Gigapixel](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "Según la publicación de versión del desarrollador, los instaladores son un .msi para Windows (x64 y Snapdragon) y un .pkg para Mac con Apple silicon e Intel; la documentación dice que necesitas una conexión rápida a internet para instalar, activar y actualizar la app."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Topaz Gigapixel": "1.5.2 (última publicación de versión)"
          },
          {
            "Atributo": "Publicada",
            "Topaz Gigapixel": "17 de diciembre de 2026 (publicación del desarrollador)"
          },
          {
            "Atributo": "Licencia",
            "Topaz Gigapixel": "Propietaria, suscripción"
          },
          {
            "Atributo": "Sistema operativo",
            "Topaz Gigapixel": "Windows 10+, macOS 13+"
          },
          {
            "Atributo": "Dónde renderiza (desarrollador)",
            "Topaz Gigapixel": "Tu equipo; nube con modelos generativos"
          },
          {
            "Atributo": "Renderizado en la nube (desarrollador)",
            "Topaz Gigapixel": "Opcional; no en modo plugin"
          },
          {
            "Atributo": "RAM mínima (docs)",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "Atributo": "GPU mínima (docs, Windows)",
            "Topaz Gigapixel": "Dedicada, 6 GB de memoria de vídeo"
          },
          {
            "Atributo": "Plan Personal (desarrollador)",
            "Topaz Gigapixel": "19 $/mes compromiso anual; 29 $/mes; 149 $/año"
          },
          {
            "Atributo": "Plan Pro (desarrollador)",
            "Topaz Gigapixel": "54 $/mes (12 meses); 499 $/año"
          },
          {
            "Atributo": "Plugins (desarrollador)",
            "Topaz Gigapixel": "Photoshop, Lightroom Classic"
          },
          {
            "Atributo": "Procesamiento por lotes (docs)",
            "Topaz Gigapixel": "Sí, mediante la lista de archivos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "Qué es Topaz Gigapixel",
        "content": [
          "**Topaz Gigapixel amplía y mejora imágenes con modelos de IA.** La documentación del desarrollador lo describe como una app de escritorio que usa IA para escalar imágenes, gráficos y obras de arte hasta 6x conservando el detalle, y la página de producto dice que puede usarse como app independiente o como plugin de software de edición de imágenes.",
          "La documentación agrupa los modelos en básicos, generativos y heredados. Como modelos básicos nombra Standard 2, High Fidelity 2 y 3, Low Resolution 2, Text & Shapes y Art & CG, y dice que para ellos no hay renderizado en la nube. Como modelos generativos nombra Wonder, Standard Max, Recover y Redefine, y lista Redefine como disponible en local y en la nube.",
          "**NeuroStream es la tecnología del fabricante para ejecutar grandes modelos generativos en tu propio equipo.** Según la documentación, reduce la necesidad de memoria de vídeo hasta en un 95 % sin sacrificar la calidad del resultado, con algo menos de velocidad. La publicación de la versión 1.5.1 se titula “Wonder 4 Local & Cloud”, mientras que la página de precios lista Wonder 4 bajo acceso en la nube; comprueba qué incluye tu plan.",
          "Topaz Labs vende también otros productos Topaz, y la página de precios lista Gigapixel dentro de los planes Topaz Studio; esta reseña cubre solo Gigapixel."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Topaz Gigapixel",
        "content": [
          "**Descarga el instalador desde tu cuenta de Topaz, inicia sesión y arrastra una imagen.**"
        ],
        "numberedItems": [
          "Contrata un plan en la [página de precios](https://www.topazlabs.com/pricing) y descarga el instalador desde tu cuenta.",
          "Instala la app en el disco de arranque; el instalador descarga también los modelos, así que usa una conexión rápida.",
          "Inicia sesión con el correo que usaste al comprar.",
          "Arrastra una imagen a la ventana o elige Browse images.",
          "Pulsa el rayo para el modo Auto o elige un modelo.",
          "Pulsa Export image para renderizar en local, o Cloud render con un modelo generativo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales y en la nube",
        "content": [
          "**Los modelos básicos solo se ejecutan en tu equipo; los generativos funcionan en local en sistemas compatibles o en la nube.**"
        ],
        "columns": [
          "Modelo",
          "Dónde se ejecuta",
          "Límite documentado"
        ],
        "rows": [
          {
            "Modelo": "Standard 2, High Fidelity",
            "Dónde se ejecuta": "Solo en tu equipo",
            "Límite documentado": "Sin renderizado en la nube"
          },
          {
            "Modelo": "Standard Max",
            "Dónde se ejecuta": "Local o nube",
            "Límite documentado": "6 GB de VRAM; entrada en nube 24 MP"
          },
          {
            "Modelo": "Wonder",
            "Dónde se ejecuta": "Local o nube",
            "Límite documentado": "8 GB de VRAM; nube 128 MP"
          },
          {
            "Modelo": "Recover 3",
            "Dónde se ejecuta": "Local o nube",
            "Límite documentado": "8 GB de VRAM; entrada en nube 24 MP"
          },
          {
            "Modelo": "Redefine",
            "Dónde se ejecuta": "Local o nube",
            "Límite documentado": "8 GB de VRAM; nube 256 MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Ampliar una imagen pequeña.** La documentación describe el escalado de fotos, gráficos e ilustraciones hasta 6x.",
          "**Procesar muchas imágenes.** Añade varias a la lista de archivos y expórtalas en lote.",
          "**Trabajar desde Photoshop o Lightroom Classic.** Abre el plugin; el resultado vuelve al programa en el formato de entrada.",
          "**Comparar antes de guardar.** Usa la vista única, dividida o lado a lado."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware y plataformas",
        "content": [
          "**La documentación del desarrollador indica Windows 10 o posterior y macOS 13 o posterior, cada uno con al menos 16 GB de RAM.** Recomienda Windows 11, 24 GB de RAM o más y una tarjeta NVIDIA RTX serie 20 o AMD Radeon serie 5000 o posterior con 8 GB de memoria de vídeo o más y, en Mac, macOS 15 y un chip M de la gama Pro, Max o Ultra."
        ],
        "items": [
          "Mínimo en Windows, según la documentación: una CPU Intel o AMD con AVX posterior a 2016, una GPU dedicada NVIDIA, AMD o Intel con 6 GB de memoria de vídeo y 55 GB de espacio libre en disco; también figura una variante Snapdragon (ARM) con Windows 11.",
          "Mínimo en Mac, según la documentación: macOS 13 y 16 GB de RAM con un chip serie M o un Mac Intel de 2016 o posterior, más 43 GB de espacio en disco.",
          "Modelos generativos: según la documentación, necesitan macOS 14 o posterior y al menos 16 GB de RAM, no se admiten en gráficos integrados y, salvo Standard Max, necesitan 8 GB de memoria de vídeo con una GPU NVIDIA o AMD; Standard Max necesita 6 GB.",
          "Renderizado en la nube: la documentación lo recomienda para sistemas que no cumplen estos requisitos y para imágenes grandes; entre los límites que indica figuran 128 MP de entrada y salida para Wonder y 24 MP de entrada para Standard Max, y los resultados pueden descargarse durante 7 días.",
          "Internet: según la documentación, hace falta una conexión estable y rápida para instalar, activar y actualizar la app y para el renderizado en la nube; no dice si el renderizado local funciona sin conexión."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio y licencias",
        "content": [
          "**Según la página de precios del desarrollador, Topaz Gigapixel se vende por suscripción, con planes Personal y Pro.** La página muestra “$” sin código de moneda y sus notas mencionan dólares estadounidenses; PromptQuorum la leyó el 24 de diciembre de 2026.",
          "Personal cuesta 19 dólares al mes con compromiso anual (facturados cada mes durante 12 meses), 29 dólares al mes o 149 dólares al año. Pro cuesta 54 dólares al mes (facturados cada mes durante 12 meses) o 42 dólares al mes como 499 dólares con facturación anual. Gigapixel también se incluye en los planes Topaz Studio, cuyos importes no se repiten aquí.",
          "Según la página de precios, Personal permite el uso comercial a organizaciones con menos de 1 millón de dólares de ingresos anuales, y Pro añade uso comercial completo, gestión de puestos y acceso local al modelo Wonder 1. La misma página dice que todos los planes incluyen renderizado local ilimitado y renderizado de imágenes en la nube ilimitado; PromptQuorum no encontró en ella una licencia perpetua ni un plan gratuito.",
          "El software es propietario; PromptQuorum no encontró un repositorio público de código fuente. El contrato de licencia de usuario final y los términos del desarrollador rigen el uso, así que léelos antes de comprar; esto no es asesoramiento jurídico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y preguntas abiertas",
        "content": [
          "**El desarrollador dice que el renderizado local mantiene tus archivos en tu equipo, y su documentación dice que el renderizado en la nube envía imágenes a los servidores de Topaz.** Qué conviene sopesar:"
        ],
        "items": [
          "Subida a la nube: según la documentación, un renderizado en la nube pone la imagen en una cola en la nube y descarga el resultado en una carpeta que eliges; los resultados caducan a los 7 días. Las páginas que leyó PromptQuorum no dicen cuánto tiempo se conservan las imágenes subidas ni cuándo se eliminan.",
          "Política de privacidad: la página de privacidad del desarrollador dice que recopila “only the information needed to provide, support, secure, and improve” su software y servicios, menciona datos de dispositivo y de uso, y dice que no vende ni comparte información personal para publicidad dirigida. No dice si se suben imágenes y no indica fecha de entrada en vigor.",
          "Términos: los Terms and Conditions (última modificación el 16 de septiembre de 2024) nombran a Topaz Labs Inc. y contienen una sección “Submissions” sobre las imágenes que envías a Topaz Labs; PromptQuorum no pudo saber si abarca las subidas del renderizado en la nube y no encontró en esa página ninguna cláusula de ley aplicable.",
          "Cuenta y conexión: según la documentación, la app necesita conexión a internet para instalarse, activarse y actualizarse.",
          "Calidad de imagen: los modelos generativos crean detalle que no estaba en el original, así que revisa las imágenes ampliadas antes de usarlas donde importe la exactitud."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Instalar en un disco externo.** La documentación exige el disco de arranque.",
          "**Descargas de modelos bloqueadas.** Según el fabricante, cortafuegos, antivirus, VPN o proxy pueden causar errores.",
          "**Usar Gigapixel AI por error.** Gigapixel AI es el producto anterior descontinuado; la app de suscripción es Topaz Gigapixel.",
          "**Dar imágenes grandes a modelos generativos.** Ante el aviso, recorta, reduce o usa un modelo básico.",
          "**Esperar renderizado en la nube en el plugin.** No está disponible en modo plugin.",
          "**Dejar los resultados en la nube.** Las descargas caducan a los 7 días."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel frente a las alternativas",
        "content": [
          "Upscayl, Real-ESRGAN y ALH Pro son otros escaladores de imágenes del directorio; sus desarrolladores los describen como gratuitos, así que el modelo de precio es la diferencia principal."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de precio y licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "Topaz Gigapixel",
            "Plataformas": "Mac, Windows",
            "Modelo de precio y licencia": "Suscripción, propietaria",
            "Diferencia principal": "Render en la nube opcional; plugins"
          },
          {
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis según dev., AGPL-3.0",
            "Diferencia principal": "App de escritorio; requiere GPU Vulkan"
          },
          {
            "App": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis, BSD-3-Clause",
            "Diferencia principal": "Escalador de línea de comandos y Python"
          },
          {
            "App": "[ALH Pro](/es/power-local-llm/alh-pro-review)",
            "Plataformas": "Windows, Android",
            "Modelo de precio y licencia": "Gratis según dev., GPL-3.0",
            "Diferencia principal": "También herramientas de vídeo y audio"
          }
        ],
        "note": "Las funciones y los precios de terceros cambian; revisa cada proyecto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Quién hace Topaz Gigapixel?",
            "a": "Lo hace Topaz Labs. La página de privacidad del desarrollador indica una dirección en Dallas, Texas, y sus Terms and Conditions nombran a Topaz Labs Inc."
          },
          {
            "q": "¿Topaz Gigapixel funciona en mi propio equipo?",
            "a": "Según el desarrollador, sí en el renderizado local: su página de producto dice “Your files never leave your computer” con el renderizado local, y la documentación dice que los modelos básicos no tienen renderizado en la nube. El renderizado en la nube de los modelos generativos es una opción aparte que envía imágenes a los servidores de Topaz."
          },
          {
            "q": "¿Topaz Gigapixel es gratis?",
            "a": "PromptQuorum no encontró un plan gratuito ni una licencia perpetua en la página de precios del desarrollador, que lista suscripciones: Personal desde 19 dólares al mes con compromiso anual y Pro desde 42 dólares al mes con facturación anual, leídos el 24 de diciembre de 2026."
          },
          {
            "q": "¿Necesito una tarjeta gráfica?",
            "a": "Según la documentación, el mínimo en Windows incluye una GPU dedicada con 6 GB de memoria de vídeo, y los modelos generativos distintos de Standard Max necesitan 8 GB en una tarjeta NVIDIA o AMD. La documentación recomienda el renderizado en la nube para sistemas que no cumplan los requisitos."
          },
          {
            "q": "¿Topaz Gigapixel sigue recibiendo actualizaciones?",
            "a": "La publicación de versión más reciente es la 1.5.2, del 17 de diciembre de 2026, según las notas de versión de la comunidad del desarrollador. PromptQuorum no encontró ninguna declaración sobre una próxima versión."
          },
          {
            "q": "¿Envía mis imágenes a algún sitio?",
            "a": "El desarrollador dice que el renderizado local mantiene los archivos en tu equipo. Su documentación dice que el renderizado en la nube, disponible para modelos generativos, envía la imagen a los servidores de Topaz y mantiene los resultados disponibles 7 días; las páginas que leyó PromptQuorum no indican cuánto tiempo se guardan las subidas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Topaz Gigapixel parece una opción razonable para evaluar si trabajas en Mac o Windows con una tarjeta gráfica reciente, aceptas una suscripción y quieres un escalador que, según el desarrollador, renderiza en tu propio equipo y también puede renderizar en la nube, como app independiente o como plugin de Photoshop o Lightroom Classic.",
          "Las reservas: el precio de la suscripción, un renderizado en la nube que envía imágenes a los servidores del desarrollador, modelos generativos que necesitan más memoria de vídeo, una página de privacidad que no explica cómo se tratan las imágenes subidas, el acceso a internet necesario para activar y actualizar, y un detalle añadido por la IA que se genera en lugar de recuperarse."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de producto de Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel) — funciones, plataformas, afirmaciones sobre renderizado local y en la nube.",
          "[Precios de Topaz Labs](https://www.topazlabs.com/pricing) — planes, precios, límites de uso comercial, leídos el 24 de diciembre de 2026.",
          "[Inicio rápido de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — uso independiente y como plugin, exportación local y en la nube.",
          "[Requisitos del sistema de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — hardware mínimo y recomendado.",
          "[Renderizado en la nube de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — cola en la nube, límites de tamaño, caducidad de 7 días.",
          "[Modelos de IA de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — grupos de modelos y la afirmación sobre NeuroStream.",
          "[Modelos básicos](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — modelos sin renderizado en la nube.",
          "[Modelos generativos](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — necesidades de hardware y recomendación de la nube.",
          "[Publicación de Gigapixel v1.5.2](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — versión del 17 de diciembre de 2026 y lista de cambios.",
          "[Página de privacidad de Topaz Labs](https://www.topazlabs.com/privacy) — declaraciones sobre datos y dirección de la empresa.",
          "[Terms and Conditions de Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — nombre de la entidad y cláusula de envíos, última modificación el 16 de septiembre de 2024.",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — instalación y problemas habituales."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Upscayl](/es/power-local-llm/upscayl-review) — un escalador de imágenes de escritorio que su desarrollador describe como gratuito.",
          "[Reseña de Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review) — la familia de modelos de escalado en la que se basan muchas herramientas.",
          "[Reseña de ALH Pro](/es/power-local-llm/alh-pro-review) — herramientas de imagen, vídeo y audio para Windows.",
          "[Imagen y vídeo con LLM locales: comparativa](/es/power-local-llm/local-llm-images-video-compared) — herramientas de imagen y vídeo lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-fr.webp",
    "title": "Avis Topaz Gigapixel : de gros modèles IA sur votre PC",
    "seoTitle": "Avis Topaz Gigapixel : de gros modèles IA sur votre PC",
    "intro": "Topaz Gigapixel est une application de bureau payante de Topaz Labs pour Mac et Windows qui agrandit et améliore des images avec des modèles d’IA, seule ou en plugin Photoshop et Lightroom Classic. Cette page couvre l’installation, les modèles locaux et cloud, le matériel, les abonnements et ce qui quitte votre ordinateur.",
    "metaDescription": "Selon l’éditeur, Topaz Gigapixel exécute de gros modèles d’upscaling IA sur votre Mac ou PC. Installation, GPU requis, tarifs et rendu cloud.",
    "twitterDescription": "Avis Topaz Gigapixel : de gros modèles d’upscaling IA sur votre ordinateur, selon l’éditeur. Matériel, prix et option cloud.",
    "audience": "Photographes, designers et toute personne sur Mac ou Windows qui hésite à prendre un upscaler d’images par abonnement et veut savoir ce que l’éditeur documente sur le matériel, le prix, le rendu cloud et le sort des images envoyées.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "test topaz gigapixel",
      "topaz gigapixel prix",
      "topaz gigapixel configuration requise",
      "topaz gigapixel rendu cloud",
      "topaz gigapixel vs upscayl",
      "upscaler image ia mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**Selon son éditeur, Topaz Gigapixel peut exécuter de gros modèles génératifs d’upscaling, comme Wonder 2 et Wonder 3, sur votre propre Mac ou PC Windows grâce à sa technologie NeuroStream.** Il est vendu par abonnement, et la plupart des modèles génératifs exigent 8 Go de mémoire vidéo selon la documentation. Le rendu cloud est une option pour les modèles génératifs et envoie l’image aux serveurs de Topaz ; la publication la plus récente est la 1.5.2 du 17 décembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "Topaz Gigapixel peut-il exécuter de gros modèles d’upscaling sur votre ordinateur ?",
        "answer": "Oui, selon l’éditeur : sa technologie NeuroStream exécute de gros modèles génératifs sur votre machine, et la page produit indique pour le rendu local « Your files never leave your computer ». Vérifiez d’abord le matériel, car la plupart des modèles génératifs exigent 8 Go de mémoire vidéo. Le rendu cloud est une option distincte qui envoie l’image aux serveurs de Topaz.",
        "bullets": [
          "Vérifiez d’abord le matériel : la documentation de l’éditeur indique comme minimum sous Windows 16 Go de RAM et une carte graphique dédiée avec 6 Go de mémoire vidéo, et précise que les modèles génératifs autres que Standard Max demandent 8 Go de mémoire vidéo sur un GPU NVIDIA ou AMD.",
          "Choisissez le mode en connaissance de cause : selon la documentation, les modèles de base n’ont pas de rendu cloud, les modèles génératifs en proposent un ; en mode plugin, le rendu cloud n’est pas disponible.",
          "Prévoyez un abonnement : la page tarifs de l’éditeur indique Personal dès 19 dollars par mois avec engagement annuel et Pro dès 42 dollars par mois facturés annuellement ; PromptQuorum n’y a trouvé ni formule gratuite ni licence perpétuelle."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Topaz Gigapixel",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "De quoi il s’agit",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "Installation",
        "anchor": "setup"
      },
      {
        "label": "Modèles",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Matériel et plateformes",
        "anchor": "hardware"
      },
      {
        "label": "Prix et licences",
        "anchor": "pricing"
      },
      {
        "label": "Confidentialité et questions ouvertes",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Topaz Gigapixel est un upscaler d’images payant pour Mac et Windows qui, selon son éditeur, peut effectuer le rendu sur votre propre ordinateur ou, pour les modèles génératifs, dans le cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez l’application ou le plugin Photoshop ou Lightroom Classic, choisissez une image et un modèle d’IA, puis exportez une version agrandie ; selon la documentation de l’éditeur, le rendu cloud envoie l’image aux serveurs de Topaz, tandis que le rendu local utilise la carte graphique de votre ordinateur."
          }
        ],
        "items": [
          "Ce qui le distingue, selon l’éditeur : NeuroStream exécute de gros modèles génératifs comme Wonder 2 et Wonder 3 sur votre ordinateur.",
          "Prix : abonnement uniquement sur la page tarifs de l’éditeur (consultée le 24 décembre 2026) : Personal à 19 dollars par mois avec engagement annuel, 29 dollars par mois ou 149 dollars par an, et Pro à 54 dollars par mois (facturés mensuellement pendant 12 mois) ou 499 dollars facturés annuellement ; PromptQuorum n’y a trouvé ni formule gratuite ni licence perpétuelle.",
          "Local ou cloud, selon l’éditeur : la page produit indique « Local or cloud rendering » et, pour le rendu local, « Your files never leave your computer » ; la documentation dit que les modèles de base n’ont pas de rendu cloud et que le rendu cloud des modèles génératifs envoie les images aux serveurs de Topaz.",
          "Matériel, selon la documentation : Windows 10 ou ultérieur avec 16 Go de RAM et un GPU dédié de 6 Go de mémoire vidéo, ou macOS 13 ou ultérieur avec 16 Go de RAM ; les modèles génératifs autres que Standard Max demandent 8 Go de mémoire vidéo et ne sont pas pris en charge sur les graphiques intégrés.",
          "Version et mises à jour : la publication de version la plus récente est la 1.5.2, parue le 17 décembre 2026, avec des correctifs pour les JPEG CMYK envoyés au cloud, un blocage sur Apple M6 et une panne du modèle Wonder sur les machines AMD.",
          "Plugins et limites du cloud : l’éditeur cite des plugins pour Photoshop et Lightroom Classic ; le rendu cloud n’est pas disponible en mode plugin, et les résultats restent disponibles 7 jours selon la documentation.",
          "Éditeur : Topaz Labs, avec une adresse à Dallas (Texas) sur sa page de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur les pages produit, tarifs, documentation et politiques de l’éditeur. PromptQuorum n’a ni installé ni testé Topaz Gigapixel."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Topaz Gigapixel",
        "content": [
          "**Selon l’éditeur, Topaz Gigapixel est un téléchargement payant pour Mac et Windows.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Page produit",
            "Lien": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "Élément": "Formules et tarifs",
            "Lien": "[Tarifs de Topaz Labs](https://www.topazlabs.com/pricing)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de Topaz Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "Élément": "Configuration requise",
            "Lien": "[Configuration requise de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Versions de Gigapixel](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "Selon la publication de version de l’éditeur, les installeurs sont un .msi pour Windows (x64 et Snapdragon) et un .pkg pour les Mac Apple silicon et Intel ; la documentation indique qu’il faut une connexion internet rapide pour installer, activer et mettre à jour l’application."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Topaz Gigapixel": "1.5.2 (dernière publication)"
          },
          {
            "Attribut": "Publiée",
            "Topaz Gigapixel": "17 décembre 2026 (publication de l’éditeur)"
          },
          {
            "Attribut": "Licence",
            "Topaz Gigapixel": "Propriétaire, abonnement"
          },
          {
            "Attribut": "Système d’exploitation",
            "Topaz Gigapixel": "Windows 10+, macOS 13+"
          },
          {
            "Attribut": "Lieu du rendu (éditeur)",
            "Topaz Gigapixel": "Votre ordinateur ; cloud pour les génératifs"
          },
          {
            "Attribut": "Rendu cloud (éditeur)",
            "Topaz Gigapixel": "Optionnel ; pas en mode plugin"
          },
          {
            "Attribut": "RAM minimale (doc)",
            "Topaz Gigapixel": "16 Go"
          },
          {
            "Attribut": "GPU minimal (doc, Windows)",
            "Topaz Gigapixel": "Dédié, 6 Go de mémoire vidéo"
          },
          {
            "Attribut": "Formule Personal (éditeur)",
            "Topaz Gigapixel": "19 $/mois engagement annuel ; 29 $/mois ; 149 $/an"
          },
          {
            "Attribut": "Formule Pro (éditeur)",
            "Topaz Gigapixel": "54 $/mois (12 mois) ; 499 $/an"
          },
          {
            "Attribut": "Plugins (éditeur)",
            "Topaz Gigapixel": "Photoshop, Lightroom Classic"
          },
          {
            "Attribut": "Traitement par lots (doc)",
            "Topaz Gigapixel": "Oui, via la liste de fichiers"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "Ce qu’est Topaz Gigapixel",
        "content": [
          "**Topaz Gigapixel agrandit et améliore des images avec des modèles d’IA.** La documentation de l’éditeur le décrit comme une application de bureau qui utilise l’IA pour agrandir images, graphismes et œuvres jusqu’à 6x en préservant le détail, et la page produit indique qu’on peut l’utiliser en application autonome ou en plugin de logiciels de retouche d’image.",
          "La documentation classe les modèles en modèles de base, génératifs et hérités. Comme modèles de base, elle cite Standard 2, High Fidelity 2 et 3, Low Resolution 2, Text & Shapes et Art & CG, et dit que le rendu cloud n’est pas disponible pour eux. Comme modèles génératifs, elle cite Wonder, Standard Max, Recover et Redefine, et indique Redefine comme disponible en local et dans le cloud.",
          "**NeuroStream est la technologie de l’éditeur pour exécuter de gros modèles génératifs sur votre propre ordinateur.** Selon la documentation, elle réduit les besoins en mémoire vidéo jusqu’à 95 % sans sacrifier la qualité de sortie, avec une vitesse un peu moindre. La publication de la version 1.5.1 s’intitule « Wonder 4 Local & Cloud », alors que la page tarifs classe Wonder 4 sous l’accès cloud ; vérifiez ce que contient votre formule.",
          "Topaz Labs vend aussi d’autres produits Topaz, et la page tarifs place Gigapixel dans les formules Topaz Studio ; cet article ne couvre que Gigapixel."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Topaz Gigapixel",
        "content": [
          "**Téléchargez l’installeur depuis votre compte Topaz, connectez-vous et déposez une image.**"
        ],
        "numberedItems": [
          "Prenez une formule sur la [page des tarifs](https://www.topazlabs.com/pricing) et téléchargez l’installeur depuis votre compte.",
          "Installez l’application sur le disque de démarrage ; l’installeur télécharge aussi les modèles, prévoyez une connexion rapide.",
          "Connectez-vous avec l’adresse e-mail utilisée à l’achat.",
          "Glissez une image dans la fenêtre ou choisissez Browse images.",
          "Cliquez sur l’éclair pour le mode Auto, ou choisissez un modèle.",
          "Cliquez sur Export image pour un rendu local, ou sur Cloud render avec un modèle génératif."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux et cloud",
        "content": [
          "**Les modèles de base tournent uniquement sur votre ordinateur ; les modèles génératifs tournent en local sur un système compatible ou dans le cloud.**"
        ],
        "columns": [
          "Modèle",
          "Où il tourne",
          "Limite documentée"
        ],
        "rows": [
          {
            "Modèle": "Standard 2, High Fidelity",
            "Où il tourne": "Votre ordinateur",
            "Limite documentée": "Pas de rendu cloud"
          },
          {
            "Modèle": "Standard Max",
            "Où il tourne": "Local ou cloud",
            "Limite documentée": "6 Go de VRAM ; entrée cloud 24 MP"
          },
          {
            "Modèle": "Wonder",
            "Où il tourne": "Local ou cloud",
            "Limite documentée": "8 Go de VRAM ; cloud 128 MP"
          },
          {
            "Modèle": "Recover 3",
            "Où il tourne": "Local ou cloud",
            "Limite documentée": "8 Go de VRAM ; entrée cloud 24 MP"
          },
          {
            "Modèle": "Redefine",
            "Où il tourne": "Local ou cloud",
            "Limite documentée": "8 Go de VRAM ; cloud 256 MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Agrandir une petite image.** La documentation décrit l’agrandissement de photos, graphismes et illustrations jusqu’à 6x.",
          "**Traiter une série.** Ajoutez plusieurs images à la liste de fichiers et exportez-les en lot.",
          "**Travailler depuis Photoshop ou Lightroom Classic.** Ouvrez le plugin ; le résultat revient au logiciel hôte au format d’entrée.",
          "**Comparer avant d’enregistrer.** Utilisez l’aperçu simple, divisé ou côte à côte."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Matériel et plateformes",
        "content": [
          "**La documentation de l’éditeur indique Windows 10 ou ultérieur et macOS 13 ou ultérieur, chacun avec au moins 16 Go de RAM.** Elle recommande Windows 11, 24 Go de RAM ou plus et une carte NVIDIA RTX série 20 ou AMD Radeon série 5000 ou plus récente avec 8 Go de mémoire vidéo ou plus et, sur Mac, macOS 15 et une puce M de gamme Pro, Max ou Ultra."
        ],
        "items": [
          "Minimum Windows, selon la documentation : un processeur Intel ou AMD avec AVX sorti après 2016, un GPU dédié NVIDIA, AMD ou Intel avec 6 Go de mémoire vidéo et 55 Go d’espace disque libre ; une variante Snapdragon (ARM) sous Windows 11 est également listée.",
          "Minimum Mac, selon la documentation : macOS 13 et 16 Go de RAM avec une puce série M ou un Mac Intel de 2016 ou plus récent, plus 43 Go d’espace disque.",
          "Modèles génératifs : selon la documentation, ils demandent macOS 14 ou ultérieur et au moins 16 Go de RAM, ne sont pas pris en charge sur les graphiques intégrés et, hors Standard Max, demandent 8 Go de mémoire vidéo avec un GPU NVIDIA ou AMD ; Standard Max en demande 6.",
          "Rendu cloud : la documentation le recommande pour les systèmes qui ne remplissent pas ces exigences et pour les grandes images ; parmi les limites indiquées figurent 128 Mpx en entrée et en sortie pour Wonder et 24 Mpx en entrée pour Standard Max, et les résultats se téléchargent pendant 7 jours.",
          "Internet : selon la documentation, une connexion stable et rapide est nécessaire pour installer, activer et mettre à jour l’application et pour le rendu cloud ; elle ne dit pas si le rendu local fonctionne sans connexion."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licences",
        "content": [
          "**Selon la page tarifs de l’éditeur, Topaz Gigapixel est vendu par abonnement, avec les formules Personal et Pro.** La page affiche « $ » sans code de devise et ses notes mentionnent des dollars américains ; PromptQuorum l’a consultée le 24 décembre 2026.",
          "Personal coûte 19 dollars par mois avec engagement annuel (facturés chaque mois pendant 12 mois), 29 dollars par mois ou 149 dollars par an. Pro coûte 54 dollars par mois (facturés chaque mois pendant 12 mois) ou 42 dollars par mois sous la forme de 499 dollars facturés annuellement. Gigapixel est aussi inclus dans les formules Topaz Studio, dont les montants ne sont pas repris ici.",
          "Selon la page tarifs, Personal autorise l’usage commercial pour les organisations de moins d’un million de dollars de chiffre d’affaires annuel, et Pro ajoute l’usage commercial complet, la gestion des postes et l’accès local au modèle Wonder 1. La même page dit que toutes les formules incluent le rendu local illimité et le rendu cloud d’images illimité ; PromptQuorum n’y a trouvé ni licence perpétuelle ni formule gratuite.",
          "Le logiciel est propriétaire ; PromptQuorum n’a pas trouvé de dépôt de code source public. Le contrat de licence utilisateur final et les conditions de l’éditeur régissent l’usage ; lisez-les avant d’acheter. Ceci ne constitue pas un conseil juridique."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et questions ouvertes",
        "content": [
          "**L’éditeur dit que le rendu local garde vos fichiers sur votre ordinateur, et sa documentation dit que le rendu cloud envoie les images aux serveurs de Topaz.** Ce qu’il faut peser :"
        ],
        "items": [
          "Envoi vers le cloud : selon la documentation, un rendu cloud place l’image dans une file d’attente cloud et télécharge le résultat dans un dossier que vous choisissez ; les résultats expirent après 7 jours. Les pages lues par PromptQuorum ne disent pas combien de temps les images envoyées sont conservées ni quand elles sont supprimées.",
          "Politique de confidentialité : la page de confidentialité de l’éditeur dit qu’il ne collecte que « only the information needed to provide, support, secure, and improve » ses logiciels et services, mentionne des données d’appareil et d’usage, et dit qu’il ne vend ni ne partage d’informations personnelles pour de la publicité ciblée. Elle ne dit pas si des images sont envoyées et n’indique pas de date d’entrée en vigueur.",
          "Conditions : les Terms and Conditions (dernière modification le 16 septembre 2024) nomment Topaz Labs Inc. et contiennent une section « Submissions » sur les images que vous envoyez à Topaz Labs ; PromptQuorum n’a pas pu savoir si elle couvre les envois du rendu cloud et n’a trouvé aucune clause de droit applicable sur cette page.",
          "Compte et connexion : selon la documentation, l’application a besoin d’une connexion internet pour s’installer, s’activer et se mettre à jour.",
          "Qualité d’image : les modèles génératifs créent des détails absents de l’original ; vérifiez les images agrandies avant de les utiliser là où la précision compte."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Installer sur un disque externe.** La documentation demande le disque de démarrage.",
          "**Téléchargements de modèles bloqués.** Selon l’éditeur, pare-feu, antivirus, VPN ou proxy peuvent provoquer des erreurs.",
          "**Utiliser Gigapixel AI par erreur.** Gigapixel AI est l’ancien produit arrêté ; l’application par abonnement est Topaz Gigapixel.",
          "**Donner une grande image à un modèle génératif.** Après l’avertissement, recadrez, réduisez ou prenez un modèle de base.",
          "**Attendre le rendu cloud dans le plugin.** Il n’existe pas en mode plugin.",
          "**Laisser traîner les résultats cloud.** Ils expirent après 7 jours."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel face aux alternatives",
        "content": [
          "Upscayl, Real-ESRGAN et ALH Pro sont d’autres upscalers d’images de l’annuaire ; leurs éditeurs les décrivent comme gratuits, si bien que le modèle de prix est la principale différence."
        ],
        "columns": [
          "App",
          "Plateformes",
          "Modèle de prix et licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "Topaz Gigapixel",
            "Plateformes": "Mac, Windows",
            "Modèle de prix et licence": "Abonnement, propriétaire",
            "Différence principale": "Rendu cloud en option ; plugins"
          },
          {
            "App": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit selon l’éditeur, AGPL-3.0",
            "Différence principale": "Appli de bureau ; GPU Vulkan requis"
          },
          {
            "App": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit, BSD-3-Clause",
            "Différence principale": "Upscaler en ligne de commande et Python"
          },
          {
            "App": "[ALH Pro](/fr/power-local-llm/alh-pro-review)",
            "Plateformes": "Windows, Android",
            "Modèle de prix et licence": "Gratuit selon l’éditeur, GPL-3.0",
            "Différence principale": "Aussi outils vidéo et audio"
          }
        ],
        "note": "Les fonctions et les prix des tiers évoluent ; vérifiez chaque projet avant de décider."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qui fabrique Topaz Gigapixel ?",
            "a": "C’est Topaz Labs. La page de confidentialité de l’éditeur indique une adresse à Dallas (Texas), et ses Terms and Conditions nomment Topaz Labs Inc."
          },
          {
            "q": "Topaz Gigapixel fonctionne-t-il sur mon propre ordinateur ?",
            "a": "Selon l’éditeur, oui pour le rendu local : sa page produit indique « Your files never leave your computer » avec le rendu local, et la documentation dit que les modèles de base n’ont pas de rendu cloud. Le rendu cloud des modèles génératifs est une option distincte qui envoie les images aux serveurs de Topaz."
          },
          {
            "q": "Topaz Gigapixel est-il gratuit ?",
            "a": "PromptQuorum n’a trouvé ni formule gratuite ni licence perpétuelle sur la page tarifs de l’éditeur, qui liste des abonnements : Personal dès 19 dollars par mois avec engagement annuel et Pro dès 42 dollars par mois facturés annuellement, consultés le 24 décembre 2026."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Selon la documentation, le minimum Windows inclut un GPU dédié avec 6 Go de mémoire vidéo, et les modèles génératifs autres que Standard Max demandent 8 Go sur une carte NVIDIA ou AMD. La documentation recommande le rendu cloud pour les systèmes qui ne remplissent pas les exigences."
          },
          {
            "q": "Topaz Gigapixel est-il encore mis à jour ?",
            "a": "La publication de version la plus récente est la 1.5.2, parue le 17 décembre 2026, selon les notes de version communautaires de l’éditeur. PromptQuorum n’a trouvé aucune déclaration sur une prochaine version."
          },
          {
            "q": "Envoie-t-il mes images quelque part ?",
            "a": "L’éditeur dit que le rendu local garde les fichiers sur votre ordinateur. Sa documentation dit que le rendu cloud, disponible pour les modèles génératifs, envoie l’image aux serveurs de Topaz et garde les résultats disponibles 7 jours ; les pages lues par PromptQuorum n’indiquent pas la durée de conservation des envois."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Topaz Gigapixel semble une option raisonnable à évaluer si vous travaillez sur Mac ou Windows avec une carte graphique récente, acceptez un abonnement et voulez un upscaler qui, selon l’éditeur, effectue le rendu sur votre propre ordinateur et peut aussi le faire dans le cloud, en application autonome ou en plugin Photoshop ou Lightroom Classic.",
          "Les réserves : le prix de l’abonnement, un rendu cloud qui envoie des images aux serveurs de l’éditeur, des modèles génératifs plus gourmands en mémoire vidéo, une page de confidentialité qui ne décrit pas le traitement des images envoyées, l’accès internet nécessaire à l’activation et aux mises à jour, et des détails ajoutés par l’IA qui sont générés plutôt que récupérés."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit de Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel) — fonctions, plateformes, déclarations sur le rendu local et cloud.",
          "[Tarifs de Topaz Labs](https://www.topazlabs.com/pricing) — formules, prix, limites d’usage commercial, consultés le 24 décembre 2026.",
          "[Démarrage rapide de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — usage autonome et en plugin, export local et cloud.",
          "[Configuration requise de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — matériel minimal et recommandé.",
          "[Rendu cloud de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — file d’attente cloud, limites de taille, expiration à 7 jours.",
          "[Modèles d’IA de Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — groupes de modèles et déclaration sur NeuroStream.",
          "[Modèles de base](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — modèles sans rendu cloud.",
          "[Modèles génératifs](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — besoins matériels et recommandation du cloud.",
          "[Publication de Gigapixel v1.5.2](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — version du 17 décembre 2026 et liste des changements.",
          "[Page de confidentialité de Topaz Labs](https://www.topazlabs.com/privacy) — déclarations sur les données et adresse de l’entreprise.",
          "[Terms and Conditions de Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — nom de l’entité et clause sur les envois, dernière modification le 16 septembre 2024.",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — installation et problèmes courants."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test d’Upscayl](/fr/power-local-llm/upscayl-review) — un upscaler d’images de bureau que son éditeur décrit comme gratuit.",
          "[Test de Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review) — la famille de modèles d’agrandissement sur laquelle reposent de nombreux outils.",
          "[Test d’ALH Pro](/fr/power-local-llm/alh-pro-review) — outils d’image, de vidéo et d’audio pour Windows.",
          "[Images et vidéo avec des LLM locaux : comparatif](/fr/power-local-llm/local-llm-images-video-compared) — outils d’image et de vidéo côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-ja.webp",
    "title": "Topaz Gigapixelレビュー：大型AIモデルをPCで",
    "seoTitle": "Topaz Gigapixelレビュー：大型AIモデルをPCで",
    "intro": "Topaz Gigapixelは、Topaz LabsのMac・Windows向け有料デスクトップアプリで、AIモデルで画像を拡大・補正します。単体でも、PhotoshopやLightroom Classicのプラグインとしても使えます。導入手順、ローカルとクラウドのモデル、必要な機器、料金、外部に送られるデータをまとめます。",
    "metaDescription": "開発元によると、Topaz Gigapixelは大型のAI拡大モデルをMacやPC上で実行できます。導入手順、必要なGPU、料金、クラウドレンダリングを解説します。",
    "twitterDescription": "Topaz Gigapixelレビュー：大型AI拡大モデルを自分のPCで（開発元の説明）。ハードウェア、料金、クラウド。",
    "audience": "MacまたはWindowsでサブスクリプション型の画像アップスケーラーを検討していて、ハードウェア、価格、クラウドレンダリング、アップロードした画像の扱いについて開発元が何を公開しているかを知りたい写真家やデザイナーの方。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "topaz gigapixel レビュー",
      "topaz gigapixel 価格",
      "topaz gigapixel 動作環境",
      "topaz gigapixel クラウドレンダリング",
      "topaz gigapixel vs upscayl",
      "ai 画像 アップスケーラー mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**開発元によると、Topaz GigapixelはNeuroStream技術により、Wonder 2やWonder 3のような大型の生成拡大モデルを自分のMacやWindows PC上で実行できます。** 販売はサブスクリプションで、ドキュメントによると多くの生成モデルには8GBのビデオメモリが必要です。生成モデルではクラウドレンダリングも選べ、画像はTopazのサーバーに送られます。最新のリリース投稿は2026年12月17日のバージョン1.5.2です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Topaz Gigapixelは大型のAI拡大モデルを自分のPCで実行できますか？",
        "answer": "開発元によると可能です。NeuroStream技術で大型の生成モデルを手元の機器で動かし、製品ページはローカルレンダリングについて「Your files never leave your computer」と記しています。多くの生成モデルは8GBのビデオメモリが必要なので、先にハードウェアを確認してください。クラウドレンダリングは別の選択肢で、画像がTopazのサーバーに送られます。",
        "bullets": [
          "まずハードウェアを確認してください。開発元のドキュメントでは、Windowsの最小要件は16 GBのRAMと6 GBのビデオメモリを持つ専用グラフィックスカードで、Standard Max以外の生成モデルにはNVIDIAまたはAMDのGPUで8 GBのビデオメモリが必要とされています。",
          "モードは意識して選んでください。ドキュメントによると、コアモデルにはクラウドレンダリングがなく、生成モデルにはあります。プラグインとして使う場合、クラウドレンダリングは利用できません。",
          "サブスクリプション費用を見込んでください。開発元の料金ページでは、Personalは年間契約で月19ドルから、Proは年払いで月42ドルからです。PromptQuorumは、そのページに無料プランや買い切りライセンスを見つけられませんでした。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Topaz Gigapixelの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "Topaz Gigapixelとは",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "モデル",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "ハードウェアと対応プラットフォーム",
        "anchor": "hardware"
      },
      {
        "label": "価格とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "プライバシーと未解決の点",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Topaz Gigapixelは、MacとWindows向けの有料画像アップスケーラーで、開発元によると自分のコンピューター上、または生成モデルの場合はクラウドでレンダリングできます。"
          },
          {
            "type": "plain-terms",
            "text": "アプリ、またはPhotoshopやLightroom Classicのプラグインを開き、画像とAIモデルを選んで拡大版を書き出します。開発元のドキュメントによると、クラウドレンダリングは画像をTopazのサーバーに送り、ローカルレンダリングはお使いのコンピューターのグラフィックスカードを使います。"
          }
        ],
        "items": [
          "注目点（開発元の説明）：NeuroStreamにより、Wonder 2やWonder 3などの大型生成モデルを自分のコンピューターで実行できます。",
          "価格：開発元の料金ページ（2026年12月24日に確認）ではサブスクリプションのみです。Personalは年間契約で月19ドル、月払いで月29ドル、年払いで年149ドル。Proは月54ドル（12か月間の月払い）または年払い499ドルです。PromptQuorumは、そのページに無料プランも買い切りライセンスも見つけられませんでした。",
          "開発元によるローカルとクラウド：製品ページには「Local or cloud rendering」とあり、ローカルレンダリングについては「Your files never leave your computer」と書かれています。ドキュメントによると、コアモデルにはクラウドレンダリングがなく、生成モデルのクラウドレンダリングは画像をTopazのサーバーに送ります。",
          "ドキュメントによるハードウェア：Windows 10以降でRAM 16 GBと6 GBのビデオメモリを持つ専用GPU、またはmacOS 13以降でRAM 16 GB。Standard Max以外の生成モデルには8 GBのビデオメモリが必要で、内蔵グラフィックスには対応しません。",
          "バージョンと更新：最新のリリース投稿はバージョン1.5.2（2026年12月17日公開）で、クラウドに送るCMYK JPEGの不具合、Apple M6でのフリーズ、AMD搭載機でのWonderモデルの失敗が修正されています。",
          "プラグインとクラウドの制限：開発元はPhotoshopとLightroom Classicのプラグインを挙げています。プラグインモードではクラウドレンダリングは使えず、ドキュメントによると結果は7日間ダウンロードできます。",
          "開発元：Topaz Labs。プライバシーページにテキサス州ダラスの住所があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元の製品、料金、ドキュメント、ポリシーの各ページに基づきます。PromptQuorumはTopaz Gigapixelをインストールもテストもしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Topaz Gigapixelの入手方法",
        "content": [
          "**開発元によると、Topaz GigapixelはMacとWindows向けの有料ダウンロードです。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "製品ページ",
            "リンク": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "項目": "プランと価格",
            "リンク": "[Topaz Labsの料金](https://www.topazlabs.com/pricing)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Topaz Gigapixelドキュメント](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "項目": "動作環境",
            "リンク": "[Gigapixelの動作環境](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[Gigapixelのリリース](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "開発元のリリース投稿によれば、インストーラーはWindows用の.msi（x64とSnapdragon）と、Apple siliconおよびIntel Mac用の.pkgです。ドキュメントには、アプリのインストール、認証、更新に高速なインターネット接続が必要とあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Topaz Gigapixel": "1.5.2（最新のリリース投稿）"
          },
          {
            "項目": "公開日",
            "Topaz Gigapixel": "2026年12月17日（開発元のリリース投稿）"
          },
          {
            "項目": "ライセンス",
            "Topaz Gigapixel": "プロプライエタリ、サブスクリプション"
          },
          {
            "項目": "OS",
            "Topaz Gigapixel": "Windows 10以降、macOS 13以降"
          },
          {
            "項目": "処理の場所（開発元）",
            "Topaz Gigapixel": "自分のPC。生成モデルはクラウドも可"
          },
          {
            "項目": "クラウドレンダリング（開発元）",
            "Topaz Gigapixel": "オプション。プラグインでは不可"
          },
          {
            "項目": "最小RAM（ドキュメント）",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "項目": "最小GPU（Windows、ドキュメント）",
            "Topaz Gigapixel": "専用、ビデオメモリ6 GB"
          },
          {
            "項目": "Personalプラン（開発元）",
            "Topaz Gigapixel": "月19ドル（年間契約）／月29ドル／年149ドル"
          },
          {
            "項目": "Proプラン（開発元）",
            "Topaz Gigapixel": "月54ドル（12か月）／年499ドル"
          },
          {
            "項目": "プラグイン（開発元）",
            "Topaz Gigapixel": "Photoshop、Lightroom Classic"
          },
          {
            "項目": "バッチ処理（ドキュメント）",
            "Topaz Gigapixel": "対応、ファイルリスト経由"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "Topaz Gigapixelとは",
        "content": [
          "**Topaz Gigapixelは、AIモデルで画像を拡大し、補正するアプリです。** 開発元のドキュメントは、ディテールを保ったまま画像、グラフィック、アートワークを最大6倍までAIでアップスケールするデスクトップアプリと説明しており、製品ページでは単体アプリとして、または画像編集ソフトのプラグインとして使えるとしています。",
          "ドキュメントはモデルをコアモデル、生成モデル、レガシーモデルに分類しています。コアモデルとしてStandard 2、High Fidelity 2と3、Low Resolution 2、Text & Shapes、Art & CGが挙げられ、これらにはクラウドレンダリングがないとされています。生成モデルとしてはWonder、Standard Max、Recover、Redefineが挙げられ、Redefineはローカルとクラウドの両方で使えると記載されています。",
          "**NeuroStreamは、大型の生成モデルを自分のコンピューターで実行するための開発元の技術です。** ドキュメントによると、出力品質を落とさずにビデオメモリの必要量を最大95％減らし、処理速度はやや下がります。バージョン1.5.1のリリース投稿のタイトルは「Wonder 4 Local & Cloud」ですが、料金ページはWonder 4をクラウドアクセスとして記載しているため、契約プランの内容を確認してください。",
          "Topaz Labsは他のTopaz製品も販売しており、料金ページではGigapixelがTopaz Studioプランに含まれると記載されています。このレビューの対象はGigapixelのみです。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Topaz Gigapixelの導入手順",
        "content": [
          "**Topazのアカウントからインストーラーを取得し、サインインして画像を読み込みます。**"
        ],
        "numberedItems": [
          "[料金ページ](https://www.topazlabs.com/pricing)でプランを契約し、アカウントからインストーラーをダウンロードします。",
          "起動ディスクにインストールします。モデルも取得されるため、高速な回線を使います。",
          "購入時に使ったメールアドレスでサインインします。",
          "画像をウィンドウにドラッグするか、Browse imagesを選びます。",
          "稲妻アイコンでAutoモードを使うか、モデルを自分で選びます。",
          "ローカルで処理するにはExport image、生成モデルではCloud renderも選べます。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルとクラウドのモデル",
        "content": [
          "**コアモデルは自分のコンピューターのみで動きます。生成モデルは対応環境ならローカル、またはクラウドで動きます。**"
        ],
        "columns": [
          "モデル",
          "実行場所",
          "記載の制限"
        ],
        "rows": [
          {
            "モデル": "Standard 2、High Fidelity",
            "実行場所": "自分のPCのみ",
            "記載の制限": "クラウド非対応"
          },
          {
            "モデル": "Standard Max",
            "実行場所": "ローカル／クラウド",
            "記載の制限": "VRAM 6GB、クラウド入力24MP"
          },
          {
            "モデル": "Wonder",
            "実行場所": "ローカル／クラウド",
            "記載の制限": "VRAM 8GB、クラウド128MP"
          },
          {
            "モデル": "Recover 3",
            "実行場所": "ローカル／クラウド",
            "記載の制限": "VRAM 8GB、クラウド入力24MP"
          },
          {
            "モデル": "Redefine",
            "実行場所": "ローカル／クラウド",
            "記載の制限": "VRAM 8GB、クラウド256MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**小さな画像を拡大する。** ドキュメントは写真、グラフィック、アート作品を最大6倍に拡大できるとしています。",
          "**まとめて処理する。** 複数の画像をファイル一覧に追加して一括書き出しします。",
          "**PhotoshopやLightroom Classicから使う。** プラグインを開くと、結果は入力と同じ形式で元のアプリに戻ります。",
          "**保存前に比較する。** 単一、分割、左右並びのプレビューを使います。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "ハードウェアと対応プラットフォーム",
        "content": [
          "**開発元のドキュメントには、Windows 10以降とmacOS 13以降が、いずれもRAM 16 GB以上で記載されています。** 推奨はWindows 11、RAM 24 GB以上、ビデオメモリ8 GB以上のNVIDIA RTX 20シリーズまたはAMD Radeon 5000シリーズ以降のカード、MacではmacOS 15とM系のPro、Max、Ultraチップです。"
        ],
        "items": [
          "Windowsの最小要件（ドキュメント）：2016年以降に発売されたAVX対応のIntelまたはAMD製CPU、6 GBのビデオメモリを持つ専用のNVIDIA、AMD、またはIntel GPU、空きディスク容量55 GB。Windows 11のSnapdragon（ARM）版も記載されています。",
          "Macの最小要件（ドキュメント）：macOS 13、RAM 16 GB、M系チップまたは2016年以降のIntel Mac、ディスク容量43 GB。",
          "生成モデル：ドキュメントによると、macOS 14以降とRAM 16 GB以上が必要で、内蔵グラフィックスには対応しません。Standard Max以外はNVIDIAまたはAMDのGPUで8 GBのビデオメモリが必要で、Standard Maxは6 GBです。",
          "クラウドレンダリング：ドキュメントは、要件を満たさないシステムや大きな画像での利用を勧めています。記載された上限には、Wonderの入出力128 MP、Standard Maxの入力24 MPなどがあり、結果は7日間ダウンロードできます。",
          "インターネット：ドキュメントによると、アプリのインストール、認証、更新、およびクラウドレンダリングには安定した高速接続が必要です。ローカルレンダリングが接続なしで動くかどうかは書かれていません。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "価格とライセンス",
        "content": [
          "**開発元の料金ページによると、Topaz GigapixelはPersonalとProのプランでサブスクリプション販売されています。** ページには通貨コードなしで「$」と表示され、脚注には米ドルへの言及があります。PromptQuorumは2026年12月24日に確認しました。",
          "Personalは、年間契約で月19ドル（12か月間毎月請求）、月払いで月29ドル、または年払いで年149ドルです。Proは月54ドル（12か月間毎月請求）、または年払い499ドルで月42ドル相当です。GigapixelはTopaz Studioプランにも含まれますが、その金額はここでは繰り返しません。",
          "料金ページによると、Personalは年間売上が100万米ドル未満の組織で商用利用でき、Proでは商用利用の全面許可、シート管理、Wonder 1モデルのローカル利用が加わります。同じページには、すべてのプランに無制限のローカルレンダリングと無制限のクラウド画像レンダリングが含まれるとあります。PromptQuorumは、そのページに買い切りライセンスも無料プランも見つけられませんでした。",
          "ソフトウェアはプロプライエタリで、PromptQuorumは公開ソースコードリポジトリを見つけられませんでした。利用は開発元のエンドユーザーライセンス契約と利用規約に従いますので、購入前にお読みください。これは法的助言ではありません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと未解決の点",
        "content": [
          "**開発元は、ローカルレンダリングではファイルがコンピューターから出ないとしており、ドキュメントではクラウドレンダリングは画像をTopazのサーバーに送るとしています。** 製品ページにはローカルレンダリングについて「Your files never leave your computer」とあります。検討すべき点は次のとおりです。"
        ],
        "items": [
          "クラウドへのアップロード：ドキュメントによると、クラウドレンダリングでは画像がクラウドのキューに入れられ、結果は指定したフォルダーにダウンロードされます。結果は7日で期限切れになります。PromptQuorumが読んだページには、アップロードされた画像の保存期間や削除時期は書かれていません。",
          "プライバシーポリシー：開発元のプライバシーページには、ソフトウェアとサービスの提供、サポート、保護、改善に必要な情報のみを収集するとあり（原文は「only the information needed to provide, support, secure, and improve」）、デバイスと利用状況のデータが挙げられ、ターゲティング広告のために個人情報を販売・共有しないとあります。画像がアップロードされるかどうかは書かれておらず、施行日もありません。",
          "利用規約：Terms and Conditions（最終更新は2024年9月16日）にはTopaz Labs Inc.の名前があり、Topaz Labsに送る画像に関する「Submissions」の節があります。PromptQuorumは、それがクラウドレンダリングのアップロードにも及ぶのか判断できず、そのページに準拠法の条項も見つけられませんでした。",
          "アカウントと接続：ドキュメントによると、アプリのインストール、認証、更新にはインターネット接続が必要です。",
          "画質：生成モデルは元の画像になかったディテールを作り出します。正確さが重要な用途で使う前に、拡大した画像を確認してください。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**外付けドライブへのインストール。** ドキュメントは起動ディスクへの導入を求めています。",
          "**モデル取得がブロックされる。** 開発元は、ファイアウォール、ウイルス対策、VPN、プロキシが原因になりうるとしています。",
          "**Gigapixel AIを使ってしまう。** Gigapixel AIは終了した旧製品で、サブスクリプション版はTopaz Gigapixelです。",
          "**生成モデルに大きな画像を入れる。** 警告が出たら切り抜くか縮小するか、コアモデルを使います。",
          "**プラグインでクラウドレンダリングを期待する。** プラグインでは使えません。",
          "**クラウドの結果を放置する。** ダウンロード期限は7日間です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixelと代替ツールの比較",
        "content": [
          "Upscayl、Real-ESRGAN、ALH Proはディレクトリ内の他の画像アップスケーラーです。それぞれの開発元は無料と説明しているため、主な違いは価格モデルです。"
        ],
        "columns": [
          "アプリ",
          "対応環境",
          "価格モデルとライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Topaz Gigapixel",
            "対応環境": "Mac、Windows",
            "価格モデルとライセンス": "サブスクリプション、プロプライエタリ",
            "主な違い": "クラウド処理も選択可、プラグイン"
          },
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格モデルとライセンス": "開発元によると無料、AGPL-3.0",
            "主な違い": "デスクトップアプリ、Vulkan GPU必須"
          },
          {
            "アプリ": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格モデルとライセンス": "無料、BSD-3-Clause",
            "主な違い": "コマンドライン／Python用"
          },
          {
            "アプリ": "[ALH Pro](/ja/power-local-llm/alh-pro-review)",
            "対応環境": "Windows、Android",
            "価格モデルとライセンス": "開発元によると無料、GPL-3.0",
            "主な違い": "動画・音声ツールも搭載"
          }
        ],
        "note": "サードパーティの機能や価格は変わります。判断する前に各プロジェクトをご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Topaz Gigapixelは誰が作っていますか？",
            "a": "Topaz Labsが作っています。開発元のプライバシーページにはテキサス州ダラスの住所があり、Terms and ConditionsにはTopaz Labs Inc.の名前があります。"
          },
          {
            "q": "Topaz Gigapixelは自分のコンピューターで動きますか？",
            "a": "開発元によると、ローカルレンダリングについてはそのとおりです。製品ページにはローカルレンダリングなら「Your files never leave your computer」とあり、ドキュメントにはコアモデルにクラウドレンダリングがないとあります。生成モデルのクラウドレンダリングは別のオプションで、画像をTopazのサーバーに送ります。"
          },
          {
            "q": "Topaz Gigapixelは無料ですか？",
            "a": "PromptQuorumは、開発元の料金ページに無料プランも買い切りライセンスも見つけられませんでした。掲載されているのはサブスクリプションで、2026年12月24日時点でPersonalは年間契約で月19ドルから、Proは年払いで月42ドルからです。"
          },
          {
            "q": "グラフィックスカードは必要ですか？",
            "a": "ドキュメントによると、Windowsの最小要件には6 GBのビデオメモリを持つ専用GPUが含まれ、Standard Max以外の生成モデルにはNVIDIAまたはAMDのカードで8 GBが必要です。要件を満たさないシステムにはクラウドレンダリングが勧められています。"
          },
          {
            "q": "Topaz Gigapixelはまだ更新されていますか？",
            "a": "開発元のコミュニティのリリースノートによると、最新のリリース投稿は2026年12月17日公開のバージョン1.5.2です。PromptQuorumは、次のリリースに関する記述を見つけられませんでした。"
          },
          {
            "q": "画像はどこかに送信されますか？",
            "a": "開発元は、ローカルレンダリングではファイルがコンピューターから出ないとしています。ドキュメントによると、生成モデル向けのクラウドレンダリングは画像をTopazのサーバーに送り、結果を7日間利用可能にします。アップロードの保存期間は、PromptQuorumが読んだページには書かれていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "MacまたはWindowsで新しめのグラフィックスカードを使い、サブスクリプションを受け入れられ、開発元によると自分のコンピューターでレンダリングでき、クラウドでもレンダリングできるアップスケーラーを、単体アプリまたはPhotoshop・Lightroom Classicのプラグインとして使いたい方には、試してみる価値のある選択肢に見えます。",
          "留意点は次のとおりです。サブスクリプション価格、画像を開発元のサーバーに送るクラウドレンダリング、より多くのビデオメモリを必要とする生成モデル、アップロードされた画像の扱いを説明していないプライバシーページ、認証と更新にインターネット接続が必要なこと、そして復元ではなく生成されるAI追加のディテールです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Topaz Gigapixel製品ページ](https://www.topazlabs.com/topaz-gigapixel) — 機能、プラットフォーム、ローカル／クラウドレンダリングの説明。",
          "[Topaz Labsの料金](https://www.topazlabs.com/pricing) — プラン、価格、商用利用の制限（2026年12月24日に確認）。",
          "[Gigapixelクイックスタート](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — 単体・プラグインでの利用、ローカル／クラウドの書き出し。",
          "[Gigapixelの動作環境](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — 最小および推奨のハードウェア。",
          "[Gigapixelのクラウドレンダリング](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — クラウドキュー、サイズ制限、7日間の保持。",
          "[GigapixelのAIモデル](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — モデルグループとNeuroStreamの説明。",
          "[コアモデル](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — クラウドレンダリングのないモデル。",
          "[生成モデル](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — ハードウェア要件とクラウドの推奨。",
          "[Gigapixel v1.5.2リリース投稿](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — 2026年12月17日のリリースと変更点。",
          "[Topaz Labsのプライバシーページ](https://www.topazlabs.com/privacy) — データに関する説明と会社の住所。",
          "[Topaz LabsのTerms and Conditions](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — 法人名とSubmissions条項（最終更新2024年9月16日）。",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — インストールとよくある問題。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — 開発元が無料と説明するデスクトップ画像アップスケーラー。",
          "[Real-ESRGANレビュー](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review) — 多くのツールが土台にしているアップスケーラーのモデルファミリー。",
          "[ALH Proレビュー](/ja/power-local-llm/alh-pro-review) — Windows向けの画像・動画・音声ツール。",
          "[ローカルLLMの画像・動画ツール比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-zh.webp",
    "title": "Topaz Gigapixel评测：本机运行大型AI",
    "seoTitle": "Topaz Gigapixel评测：本机运行大型AI",
    "intro": "Topaz Gigapixel 是 Topaz Labs 面向 Mac 和 Windows 的付费桌面应用，用 AI 模型放大和增强图像，可独立使用，也可作为 Photoshop、Lightroom Classic 插件。本页介绍安装、本地与云端模型、硬件要求、订阅价格以及哪些数据会离开你的电脑。",
    "metaDescription": "据开发者称，Topaz Gigapixel 可在你的 Mac 或 PC 上运行大型 AI 放大模型。本文介绍安装步骤、显卡要求、订阅价格和云端渲染。",
    "twitterDescription": "Topaz Gigapixel 评测：在本机运行大型 AI 放大模型（开发者说明）。硬件、价格与云端选项。",
    "audience": "使用 Mac 或 Windows、正在考虑订阅制图像放大工具的摄影师、设计师等用户，想了解开发者公开的硬件要求、价格、云端渲染以及上传图像的处理方式。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "topaz gigapixel 评测",
      "topaz gigapixel 价格",
      "topaz gigapixel 系统要求",
      "topaz gigapixel 云端渲染",
      "topaz gigapixel vs upscayl",
      "ai 图像放大 mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**据开发者称，Topaz Gigapixel 借助 NeuroStream 技术，可在你自己的 Mac 或 Windows 电脑上运行 Wonder 2、Wonder 3 等大型生成式放大模型。** 它按订阅销售，文档称大多数生成式模型需要 8GB 显存。生成式模型可选择云端渲染，图像会发送到 Topaz 服务器；最新的版本发布帖是 2026 年 12 月 17 日的 1.5.2 版。",
    "quickAnswerTop": {
      "zh": {
        "question": "Topaz Gigapixel 能在你自己的电脑上运行大型 AI 放大模型吗？",
        "answer": "据开发者称可以：NeuroStream 技术在本机运行大型生成式模型，产品页就本地渲染写道“Your files never leave your computer”。大多数生成式模型需要 8GB 显存，请先确认硬件。云端渲染是另一个选项，会把图像发送到 Topaz 服务器。",
        "bullets": [
          "先确认硬件：开发者文档给出的 Windows 最低要求是 16 GB 内存和配有 6 GB 显存的独立显卡，并称除 Standard Max 外的生成式模型需要 NVIDIA 或 AMD GPU 上的 8 GB 显存。",
          "有意识地选择模式：文档称核心模型没有云端渲染，生成式模型提供云端渲染；作为插件使用时无法使用云端渲染。",
          "预留订阅预算：开发者的价格页列出 Personal 按年承诺每月 19 美元起，Pro 按年付费每月 42 美元起；PromptQuorum 在该页面上未找到免费方案或永久许可证。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Topaz Gigapixel",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Topaz Gigapixel 是什么",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "模型",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "硬件与平台",
        "anchor": "hardware"
      },
      {
        "label": "价格与许可证",
        "anchor": "pricing"
      },
      {
        "label": "隐私与未解决的问题",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Topaz Gigapixel 是适用于 Mac 和 Windows 的付费图像放大工具，据其开发者称，可在你自己的电脑上渲染，生成式模型也可在云端渲染。"
          },
          {
            "type": "plain-terms",
            "text": "打开应用或 Photoshop、Lightroom Classic 插件，选择图像和 AI 模型，再导出放大后的版本；据开发者文档，云端渲染会把图像发送到 Topaz 服务器，而本地渲染使用你电脑的显卡。"
          }
        ],
        "items": [
          "亮点（据开发者称）：NeuroStream 可在你自己的电脑上运行 Wonder 2、Wonder 3 等大型生成式模型。",
          "价格：开发者价格页（2026 年 12 月 24 日查看）仅提供订阅：Personal 按年承诺每月 $19、按月付费每月 $29 或每年 $149；Pro 每月 $54（按月付费，共 12 个月）或按年付费 $499；PromptQuorum 在该页面上未找到免费方案和永久许可证。",
          "本地还是云端，据开发者称：产品页写有“Local or cloud rendering”，并就本地渲染写明“Your files never leave your computer”；文档称核心模型没有云端渲染，生成式模型的云端渲染会把图像发送到 Topaz 服务器。",
          "硬件，据文档：Windows 10 或更高版本，16 GB 内存和 6 GB 显存的独立 GPU，或 macOS 13 或更高版本，16 GB 内存；除 Standard Max 外的生成式模型需要 8 GB 显存，且不支持集成显卡。",
          "版本与更新：最新的版本发布帖是 2026 年 12 月 17 日发布的 1.5.2 版，修复了发送到云端的 CMYK JPEG 被拦截、Apple M6 上卡死以及 AMD 机器上 Wonder 模型失败的问题。",
          "插件与云端限制：开发者列出了 Photoshop 和 Lightroom Classic 插件；插件模式下无法使用云端渲染，据文档，结果可下载 7 天。",
          "开发者：Topaz Labs，其隐私页面列有得克萨斯州达拉斯的地址。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据开发者的产品、价格、文档和政策页面撰写。PromptQuorum 未安装或测试过 Topaz Gigapixel。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Topaz Gigapixel",
        "content": [
          "**据开发者称，Topaz Gigapixel 是适用于 Mac 和 Windows 的付费下载软件。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "产品页",
            "链接": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "项目": "方案与价格",
            "链接": "[Topaz Labs 价格](https://www.topazlabs.com/pricing)"
          },
          {
            "项目": "文档",
            "链接": "[Topaz Gigapixel 文档](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "项目": "系统要求",
            "链接": "[Gigapixel 系统要求](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "项目": "发布说明",
            "链接": "[Gigapixel 版本发布](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "据开发者的版本发布帖，安装包为 Windows 的 .msi（x64 和 Snapdragon）以及 Apple silicon 和 Intel Mac 的 .pkg；文档称安装、激活和更新该应用需要快速的互联网连接。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "属性": "版本",
            "Topaz Gigapixel": "1.5.2（最新发布帖）"
          },
          {
            "属性": "发布日期",
            "Topaz Gigapixel": "2026 年 12 月 17 日（开发者发布帖）"
          },
          {
            "属性": "许可证",
            "Topaz Gigapixel": "专有软件，订阅制"
          },
          {
            "属性": "操作系统",
            "Topaz Gigapixel": "Windows 10+，macOS 13+"
          },
          {
            "属性": "渲染位置（开发者）",
            "Topaz Gigapixel": "你的电脑；生成式模型可用云端"
          },
          {
            "属性": "云端渲染（开发者）",
            "Topaz Gigapixel": "可选；插件模式不可用"
          },
          {
            "属性": "最低内存（文档）",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "属性": "最低 GPU（文档，Windows）",
            "Topaz Gigapixel": "独立显卡，6 GB 显存"
          },
          {
            "属性": "Personal 方案（开发者）",
            "Topaz Gigapixel": "$19/月（按年承诺）；$29/月；$149/年"
          },
          {
            "属性": "Pro 方案（开发者）",
            "Topaz Gigapixel": "$54/月（12 个月）；$499/年"
          },
          {
            "属性": "插件（开发者）",
            "Topaz Gigapixel": "Photoshop、Lightroom Classic"
          },
          {
            "属性": "批量处理（文档）",
            "Topaz Gigapixel": "支持，通过文件列表"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "Topaz Gigapixel 是什么",
        "content": [
          "**Topaz Gigapixel 使用 AI 模型放大并增强图像。** 开发者文档称它是一款桌面应用，使用 AI 在保留细节的同时把图像、图形和艺术作品放大最多 6 倍；产品页称它既可作为独立应用，也可作为图像编辑软件的插件使用。",
          "文档把模型分为核心模型、生成式模型和旧版模型。其中列出的核心模型有 Standard 2、High Fidelity 2 和 3、Low Resolution 2、Text & Shapes 以及 Art & CG，并称这些模型没有云端渲染。列出的生成式模型有 Wonder、Standard Max、Recover 和 Redefine，其中 Redefine 被列为本地和云端均可用。",
          "**NeuroStream 是开发者用于在本机运行大型生成式模型的技术。** 文档称它在不牺牲输出质量的情况下最多可将显存需求降低 95%，代价是处理速度略有下降。1.5.1 版发布帖标题为“Wonder 4 Local & Cloud”，而价格页把 Wonder 4 列在云端访问下，请确认你的方案包含哪些内容。",
          "Topaz Labs 还销售其他 Topaz 产品，价格页把 Gigapixel 列入 Topaz Studio 方案；本评测只涵盖 Gigapixel。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Topaz Gigapixel",
        "content": [
          "**从 Topaz 账户下载安装程序，登录后拖入图片。**"
        ],
        "numberedItems": [
          "在[价格页面](https://www.topazlabs.com/pricing)订阅方案，并从账户下载安装程序。",
          "安装到启动盘；安装时会下载 AI 模型，请使用高速网络。",
          "用购买时使用的邮箱登录。",
          "把图片拖进窗口，或选择 Browse images。",
          "点击闪电图标使用自动模式，或自行选择模型。",
          "点击 Export image 在本地渲染；使用生成式模型时也可点 Cloud render。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地与云端模型",
        "content": [
          "**核心模型只在你的电脑上运行；生成式模型可在兼容设备上本地运行，或在云端运行。**"
        ],
        "columns": [
          "模型",
          "运行位置",
          "文档所述限制"
        ],
        "rows": [
          {
            "模型": "Standard 2、High Fidelity",
            "运行位置": "仅本机",
            "文档所述限制": "不支持云端渲染"
          },
          {
            "模型": "Standard Max",
            "运行位置": "本地或云端",
            "文档所述限制": "显存 6GB；云端输入 24MP"
          },
          {
            "模型": "Wonder",
            "运行位置": "本地或云端",
            "文档所述限制": "显存 8GB；云端 128MP"
          },
          {
            "模型": "Recover 3",
            "运行位置": "本地或云端",
            "文档所述限制": "显存 8GB；云端输入 24MP"
          },
          {
            "模型": "Redefine",
            "运行位置": "本地或云端",
            "文档所述限制": "显存 8GB；云端 256MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**放大小图。** 文档称可将照片、图形和插画最高放大 6 倍。",
          "**批量处理。** 把多张图片加入文件列表后一起导出。",
          "**在 Photoshop 或 Lightroom Classic 中使用。** 打开插件，结果以原输入格式返回宿主软件。",
          "**保存前对比。** 使用单图、分屏或并排预览。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件与平台",
        "content": [
          "**开发者文档列出 Windows 10 或更高版本以及 macOS 13 或更高版本，均至少需要 16 GB 内存。** 推荐 Windows 11、24 GB 或更多内存，以及显存 8 GB 或更多的 NVIDIA RTX 20 系列或 AMD Radeon 5000 系列及更新的显卡；Mac 上推荐 macOS 15 和 M 系列 Pro、Max 或 Ultra 芯片。"
        ],
        "items": [
          "Windows 最低要求，据文档：2016 年之后发布、支持 AVX 的 Intel 或 AMD CPU，配有 6 GB 显存的独立 NVIDIA、AMD 或 Intel GPU，以及 55 GB 可用磁盘空间；文档还列出了运行 Windows 11 的 Snapdragon（ARM）版本。",
          "Mac 最低要求，据文档：macOS 13 和 16 GB 内存，M 系列芯片或 2016 年及之后的 Intel Mac，另需 43 GB 磁盘空间。",
          "生成式模型：据文档，需要 macOS 14 或更高版本和至少 16 GB 内存，不支持集成显卡，除 Standard Max 外需要 NVIDIA 或 AMD GPU 的 8 GB 显存；Standard Max 需要 6 GB。",
          "云端渲染：文档建议在不满足这些要求的系统上以及处理大图时使用；文中列出的限制包括 Wonder 输入输出 128 MP、Standard Max 输入 24 MP，结果可下载 7 天。",
          "互联网：据文档，安装、激活、更新应用以及云端渲染都需要稳定的高速连接；文档没有说明本地渲染在无网络时能否工作。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可证",
        "content": [
          "**据开发者价格页，Topaz Gigapixel 以订阅方式销售，分 Personal 和 Pro 两种方案。** 页面只显示“$”而没有货币代码，其脚注提到美元；PromptQuorum 于 2026 年 12 月 24 日查看了该页面。",
          "Personal 按年承诺每月 $19（连续 12 个月按月扣费）、按月付费每月 $29，或每年 $149。Pro 每月 $54（连续 12 个月按月扣费），或按年付费 $499（折合每月 $42）。Gigapixel 也包含在 Topaz Studio 方案中，其金额此处不再重复。",
          "据价格页，Personal 允许年收入低于 100 万美元的组织商用，Pro 增加完整商用权、席位管理以及 Wonder 1 模型的本地使用。同一页面称所有方案都包含无限本地渲染和无限云端图像渲染；PromptQuorum 在该页面上未找到永久许可证或免费方案。",
          "该软件为专有软件；PromptQuorum 未找到公开的源代码仓库。使用受开发者的最终用户许可协议和条款约束，购买前请阅读；这不构成法律建议。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与未解决的问题",
        "content": [
          "**开发者称本地渲染会把文件保留在你的电脑上，其文档称云端渲染会把图像发送到 Topaz 服务器。**需要权衡的点："
        ],
        "items": [
          "云端上传：据文档，云端渲染会把图像放入云端队列，并把结果下载到你选定的文件夹；结果 7 天后过期。PromptQuorum 阅读的页面没有说明上传的图像保存多久或何时删除。",
          "隐私政策：开发者的隐私页面称只收集提供、支持、保护和改进其软件与服务所需的信息（原文为“only the information needed to provide, support, secure, and improve”），列出设备和使用数据，并称不会为定向广告出售或共享个人信息。页面没有说明是否上传图像，也没有给出生效日期。",
          "条款：Terms and Conditions（最后修改于 2024 年 9 月 16 日）写明 Topaz Labs Inc.，并包含一节关于你发送给 Topaz Labs 的图像的“Submissions”；PromptQuorum 无法判断它是否涵盖云端渲染的上传，也未在该页面找到适用法律条款。",
          "账户与连接：据文档，应用安装、激活和更新需要互联网连接。",
          "图像质量：生成式模型会创造原图中没有的细节，因此在需要准确性的场合使用前请检查放大后的图像。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**装到外接硬盘。** 文档要求安装在启动盘。",
          "**模型下载被拦截。** 开发者称防火墙、杀毒软件、VPN 或代理可能导致下载错误。",
          "**误用 Gigapixel AI。** Gigapixel AI 是已停产的旧产品，订阅版应用名为 Topaz Gigapixel。",
          "**把大图交给生成式模型。** 出现大图警告时请裁剪、缩小，或改用核心模型。",
          "**在插件里找云端渲染。** 插件模式不提供。",
          "**云端结果放着不下载。** 下载有效期 7 天。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel 与替代方案对比",
        "content": [
          "Upscayl、Real-ESRGAN 和 ALH Pro 是目录中的其他图像放大工具；它们的开发者称其为免费，因此价格模式是主要区别。"
        ],
        "columns": [
          "应用",
          "平台",
          "定价模式与许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Topaz Gigapixel",
            "平台": "Mac、Windows",
            "定价模式与许可证": "订阅制，专有",
            "主要区别": "可选云端渲染；插件"
          },
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Windows、Mac、Linux",
            "定价模式与许可证": "开发者称免费，AGPL-3.0",
            "主要区别": "桌面应用；需 Vulkan GPU"
          },
          {
            "应用": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "平台": "Windows、Mac、Linux",
            "定价模式与许可证": "免费，BSD-3-Clause",
            "主要区别": "命令行和 Python 放大工具"
          },
          {
            "应用": "[ALH Pro](/zh/power-local-llm/alh-pro-review)",
            "平台": "Windows、Android",
            "定价模式与许可证": "开发者称免费，GPL-3.0",
            "主要区别": "另含视频和音频工具"
          }
        ],
        "note": "第三方功能和价格会变化；决定前请查看各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Topaz Gigapixel 由谁开发？",
            "a": "由 Topaz Labs 开发。开发者的隐私页面列有得克萨斯州达拉斯的地址，其 Terms and Conditions 写明 Topaz Labs Inc.。"
          },
          {
            "q": "Topaz Gigapixel 能在我自己的电脑上运行吗？",
            "a": "据开发者称，本地渲染可以：其产品页就本地渲染写明“Your files never leave your computer”，文档称核心模型没有云端渲染。生成式模型的云端渲染是另一个选项，会把图像发送到 Topaz 服务器。"
          },
          {
            "q": "Topaz Gigapixel 免费吗？",
            "a": "PromptQuorum 在开发者价格页上未找到免费方案或永久许可证，该页面列出的是订阅：Personal 按年承诺每月 19 美元起，Pro 按年付费每月 42 美元起（2026 年 12 月 24 日查看）。"
          },
          {
            "q": "我需要显卡吗？",
            "a": "据文档，Windows 最低要求包括配有 6 GB 显存的独立 GPU，除 Standard Max 外的生成式模型需要 NVIDIA 或 AMD 显卡上的 8 GB。文档建议不满足要求的系统使用云端渲染。"
          },
          {
            "q": "Topaz Gigapixel 还在更新吗？",
            "a": "据开发者社区的版本说明，最新的版本发布帖是 2026 年 12 月 17 日发布的 1.5.2 版。PromptQuorum 没有找到关于下一个版本的说明。"
          },
          {
            "q": "它会把我的图像发送到别处吗？",
            "a": "开发者称本地渲染会把文件保留在你的电脑上。其文档称，面向生成式模型的云端渲染会把图像发送到 Topaz 服务器，并保留结果 7 天；PromptQuorum 阅读的页面没有说明上传内容保存多久。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你在 Mac 或 Windows 上使用较新的显卡，能接受订阅，并且想要一款据开发者称可在自己电脑上渲染、也可在云端渲染的放大工具，可作为独立应用或 Photoshop、Lightroom Classic 插件使用，那么 Topaz Gigapixel 看起来是值得评估的合理选择。",
          "需要保留的看法：订阅价格、会把图像发送到开发者服务器的云端渲染、需要更多显存的生成式模型、没有说明上传图像如何处理的隐私页面、激活和更新所需的互联网连接，以及由 AI 生成而非还原的细节。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Topaz Gigapixel 产品页](https://www.topazlabs.com/topaz-gigapixel) — 功能、平台、本地与云端渲染的说法。",
          "[Topaz Labs 价格](https://www.topazlabs.com/pricing) — 方案、价格、商用限制，2026 年 12 月 24 日查看。",
          "[Gigapixel 快速入门](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — 独立与插件使用、本地与云端导出。",
          "[Gigapixel 系统要求](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — 最低与推荐硬件。",
          "[Gigapixel 云端渲染](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — 云端队列、大小限制、7 天有效期。",
          "[Gigapixel AI 模型](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — 模型分组和 NeuroStream 的说法。",
          "[核心模型](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — 没有云端渲染的模型。",
          "[生成式模型](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — 硬件需求和云端建议。",
          "[Gigapixel v1.5.2 发布帖](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — 2026 年 12 月 17 日的发布及更新日志。",
          "[Topaz Labs 隐私页面](https://www.topazlabs.com/privacy) — 数据说明和公司地址。",
          "[Topaz Labs Terms and Conditions](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — 主体名称和 Submissions 条款，最后修改于 2024 年 9 月 16 日。",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — 安装与常见问题。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 开发者称为免费的桌面图像放大工具。",
          "[Real-ESRGAN 评测](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review) — 许多工具所基于的放大模型系列。",
          "[ALH Pro 评测](/zh/power-local-llm/alh-pro-review) — 适用于 Windows 的图像、视频和音频工具。",
          "[本地 LLM 图像与视频工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像和视频工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-pt.webp",
    "title": "Topaz Gigapixel análise: grandes modelos de IA no PC",
    "seoTitle": "Topaz Gigapixel análise: grandes modelos de IA no PC",
    "intro": "O Topaz Gigapixel é um app de desktop pago da Topaz Labs para Mac e Windows que amplia e melhora imagens com modelos de IA, sozinho ou como plugin do Photoshop e do Lightroom Classic. Aqui estão a instalação, os modelos locais e na nuvem, o hardware, as assinaturas e o que sai do seu computador.",
    "metaDescription": "Segundo o fabricante, o Topaz Gigapixel roda grandes modelos de ampliação com IA no seu Mac ou PC. Instalação, GPU, preços e renderização na nuvem.",
    "twitterDescription": "Topaz Gigapixel análise: grandes modelos de ampliação com IA no seu computador, segundo o fabricante. Hardware, preços e nuvem.",
    "audience": "Fotógrafos, designers e qualquer pessoa com Mac ou Windows que esteja avaliando um upscaler de imagens por assinatura e queira saber o que o desenvolvedor documenta sobre hardware, preço, renderização na nuvem e o tratamento das imagens enviadas.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "análise topaz gigapixel",
      "topaz gigapixel preço",
      "topaz gigapixel requisitos do sistema",
      "topaz gigapixel renderização na nuvem",
      "topaz gigapixel vs upscayl",
      "upscaler de imagens ia mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**Segundo o fabricante, o Topaz Gigapixel consegue rodar grandes modelos generativos de ampliação, como Wonder 2 e Wonder 3, no seu próprio Mac ou PC com Windows graças à tecnologia NeuroStream.** Ele é vendido por assinatura, e a maioria dos modelos generativos precisa de 8 GB de memória de vídeo segundo a documentação. A renderização na nuvem é uma opção para modelos generativos e envia a imagem aos servidores da Topaz; a publicação mais recente é a 1.5.2, de 17 de dezembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Topaz Gigapixel consegue rodar grandes modelos de ampliação no seu computador?",
        "answer": "Sim, segundo o fabricante: a tecnologia NeuroStream roda grandes modelos generativos na sua máquina, e a página do produto diz sobre a renderização local “Your files never leave your computer”. Confira antes o hardware, pois a maioria dos modelos generativos precisa de 8 GB de memória de vídeo. A renderização na nuvem é uma opção à parte que envia a imagem aos servidores da Topaz.",
        "bullets": [
          "Verifique o hardware primeiro: a documentação do desenvolvedor lista como mínimo no Windows 16 GB de RAM e uma placa de vídeo dedicada com 6 GB de memória de vídeo, e diz que os modelos generativos que não sejam o Standard Max precisam de 8 GB de memória de vídeo em uma GPU NVIDIA ou AMD.",
          "Escolha o modo de propósito: segundo a documentação, os modelos básicos não têm renderização na nuvem e os generativos têm; como plugin, a renderização na nuvem não está disponível.",
          "Conte com uma assinatura: a página de preços do desenvolvedor lista o Personal a partir de US$ 19 por mês com compromisso anual e o Pro a partir de US$ 42 por mês com cobrança anual; a PromptQuorum não encontrou nela plano gratuito nem licença perpétua."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o Topaz Gigapixel",
        "anchor": "get-it"
      },
      {
        "label": "Resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "Instalação",
        "anchor": "setup"
      },
      {
        "label": "Modelos",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Hardware e plataformas",
        "anchor": "hardware"
      },
      {
        "label": "Preço e licenças",
        "anchor": "pricing"
      },
      {
        "label": "Privacidade e questões em aberto",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O Topaz Gigapixel é um upscaler de imagens pago para Mac e Windows que, segundo seu desenvolvedor, pode renderizar no seu próprio computador ou, nos modelos generativos, na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você abre o app ou o plugin do Photoshop ou do Lightroom Classic, escolhe uma imagem e um modelo de IA e exporta uma versão maior; segundo a documentação do desenvolvedor, a renderização na nuvem envia a imagem aos servidores da Topaz, enquanto a renderização local usa a placa de vídeo do seu computador."
          }
        ],
        "items": [
          "O que se destaca, segundo o fabricante: o NeuroStream roda grandes modelos generativos como Wonder 2 e Wonder 3 no seu próprio computador.",
          "Preço: apenas por assinatura na página de preços do desenvolvedor (lida em 24 de dezembro de 2026): Personal a US$ 19 por mês com compromisso anual, US$ 29 por mês ou US$ 149 por ano, e Pro a US$ 54 por mês (cobrados mensalmente por 12 meses) ou US$ 499 com cobrança anual; a PromptQuorum não encontrou ali plano gratuito nem licença perpétua.",
          "Local ou nuvem, segundo o desenvolvedor: a página do produto diz “Local or cloud rendering” e, sobre a renderização local, “Your files never leave your computer”; a documentação diz que os modelos básicos não têm renderização na nuvem e que a renderização na nuvem dos modelos generativos envia imagens aos servidores da Topaz.",
          "Hardware, segundo a documentação: Windows 10 ou posterior com 16 GB de RAM e GPU dedicada com 6 GB de memória de vídeo, ou macOS 13 ou posterior com 16 GB de RAM; os modelos generativos que não sejam o Standard Max precisam de 8 GB de memória de vídeo e não têm suporte em gráficos integrados.",
          "Versão e atualizações: a publicação de versão mais recente é a 1.5.2, lançada em 17 de dezembro de 2026, com correções para JPEGs CMYK enviados à nuvem, um travamento no Apple M6 e uma falha do modelo Wonder em máquinas AMD.",
          "Plugins e limites da nuvem: o desenvolvedor lista plugins para Photoshop e Lightroom Classic; no modo plugin a renderização na nuvem não está disponível, e os resultados ficam disponíveis por 7 dias segundo a documentação.",
          "Desenvolvedor: Topaz Labs, com endereço em Dallas, Texas, na página de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado nas páginas de produto, preços, documentação e políticas do fabricante. O PromptQuorum não instalou nem testou o Topaz Gigapixel."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Topaz Gigapixel",
        "content": [
          "**Segundo o desenvolvedor, o Topaz Gigapixel é um download pago para Mac e Windows.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Página do produto",
            "Link": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[Preços da Topaz Labs](https://www.topazlabs.com/pricing)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Topaz Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "Item": "Requisitos do sistema",
            "Link": "[Requisitos do Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Versões do Gigapixel](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "Segundo a publicação de versão do desenvolvedor, os instaladores são um .msi para Windows (x64 e Snapdragon) e um .pkg para Macs com Apple silicon e Intel; a documentação diz que é preciso uma conexão rápida à internet para instalar, ativar e atualizar o app."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo",
        "columns": [
          "Atributo",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Topaz Gigapixel": "1.5.2 (publicação mais recente)"
          },
          {
            "Atributo": "Lançada em",
            "Topaz Gigapixel": "17 de dezembro de 2026 (publicação do desenvolvedor)"
          },
          {
            "Atributo": "Licença",
            "Topaz Gigapixel": "Proprietária, assinatura"
          },
          {
            "Atributo": "Sistema operacional",
            "Topaz Gigapixel": "Windows 10+, macOS 13+"
          },
          {
            "Atributo": "Onde renderiza (desenvolvedor)",
            "Topaz Gigapixel": "Seu computador; nuvem nos generativos"
          },
          {
            "Atributo": "Renderização na nuvem (desenv.)",
            "Topaz Gigapixel": "Opcional; não no modo plugin"
          },
          {
            "Atributo": "RAM mínima (docs)",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "Atributo": "GPU mínima (docs, Windows)",
            "Topaz Gigapixel": "Dedicada, 6 GB de memória de vídeo"
          },
          {
            "Atributo": "Plano Personal (desenvolvedor)",
            "Topaz Gigapixel": "US$ 19/mês compromisso anual; US$ 29/mês; US$ 149/ano"
          },
          {
            "Atributo": "Plano Pro (desenvolvedor)",
            "Topaz Gigapixel": "US$ 54/mês (12 meses); US$ 499/ano"
          },
          {
            "Atributo": "Plugins (desenvolvedor)",
            "Topaz Gigapixel": "Photoshop, Lightroom Classic"
          },
          {
            "Atributo": "Processamento em lote (docs)",
            "Topaz Gigapixel": "Sim, pela lista de arquivos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "O que é o Topaz Gigapixel",
        "content": [
          "**O Topaz Gigapixel amplia e melhora imagens com modelos de IA.** A documentação do desenvolvedor o descreve como um app de desktop que usa IA para ampliar imagens, gráficos e obras de arte em até 6x preservando os detalhes, e a página do produto diz que ele pode ser usado como app independente ou como plugin de softwares de edição de imagens.",
          "A documentação agrupa os modelos em básicos, generativos e legados. Como modelos básicos cita Standard 2, High Fidelity 2 e 3, Low Resolution 2, Text & Shapes e Art & CG, e diz que a renderização na nuvem não está disponível para eles. Como modelos generativos cita Wonder, Standard Max, Recover e Redefine, e lista o Redefine como disponível localmente e na nuvem.",
          "**NeuroStream é a tecnologia do fabricante para rodar grandes modelos generativos no seu próprio computador.** Segundo a documentação, ela reduz a necessidade de memória de vídeo em até 95% sem sacrificar a qualidade do resultado, com um pouco menos de velocidade. A publicação da versão 1.5.1 se intitula “Wonder 4 Local & Cloud”, enquanto a página de preços lista o Wonder 4 em acesso na nuvem; confira o que o seu plano inclui.",
          "A Topaz Labs também vende outros produtos Topaz, e a página de preços lista o Gigapixel dentro dos planos Topaz Studio; esta análise cobre apenas o Gigapixel."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Topaz Gigapixel",
        "content": [
          "**Baixe o instalador na sua conta Topaz, entre e arraste uma imagem.**"
        ],
        "numberedItems": [
          "Assine um plano na [página de preços](https://www.topazlabs.com/pricing) e baixe o instalador na sua conta.",
          "Instale o app no disco de inicialização; o instalador também baixa os modelos, então use uma conexão rápida.",
          "Entre com o e-mail usado na compra.",
          "Arraste uma imagem para a janela ou escolha Browse images.",
          "Clique no raio para o modo Auto ou escolha um modelo.",
          "Clique em Export image para renderizar localmente, ou em Cloud render com um modelo generativo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais e na nuvem",
        "content": [
          "**Os modelos básicos rodam só no seu computador; os generativos rodam localmente em sistemas compatíveis ou na nuvem.**"
        ],
        "columns": [
          "Modelo",
          "Onde roda",
          "Limite documentado"
        ],
        "rows": [
          {
            "Modelo": "Standard 2, High Fidelity",
            "Onde roda": "Só no seu computador",
            "Limite documentado": "Sem renderização na nuvem"
          },
          {
            "Modelo": "Standard Max",
            "Onde roda": "Local ou nuvem",
            "Limite documentado": "6 GB de VRAM; entrada na nuvem 24 MP"
          },
          {
            "Modelo": "Wonder",
            "Onde roda": "Local ou nuvem",
            "Limite documentado": "8 GB de VRAM; nuvem 128 MP"
          },
          {
            "Modelo": "Recover 3",
            "Onde roda": "Local ou nuvem",
            "Limite documentado": "8 GB de VRAM; entrada na nuvem 24 MP"
          },
          {
            "Modelo": "Redefine",
            "Onde roda": "Local ou nuvem",
            "Limite documentado": "8 GB de VRAM; nuvem 256 MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ampliar uma imagem pequena.** A documentação descreve a ampliação de fotos, gráficos e ilustrações até 6x.",
          "**Processar várias imagens.** Adicione várias à lista de arquivos e exporte em lote.",
          "**Trabalhar no Photoshop ou no Lightroom Classic.** Abra o plugin; o resultado volta ao programa no formato de entrada.",
          "**Comparar antes de salvar.** Use a visualização única, dividida ou lado a lado."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware e plataformas",
        "content": [
          "**A documentação do desenvolvedor lista Windows 10 ou posterior e macOS 13 ou posterior, cada um com pelo menos 16 GB de RAM.** Ela recomenda Windows 11, 24 GB de RAM ou mais e uma placa NVIDIA RTX série 20 ou AMD Radeon série 5000 ou mais nova com 8 GB de memória de vídeo ou mais e, no Mac, macOS 15 e um chip M das linhas Pro, Max ou Ultra."
        ],
        "items": [
          "Mínimo no Windows, segundo a documentação: uma CPU Intel ou AMD com AVX lançada depois de 2016, uma GPU dedicada NVIDIA, AMD ou Intel com 6 GB de memória de vídeo e 55 GB de espaço livre em disco; uma variante Snapdragon (ARM) com Windows 11 também é listada.",
          "Mínimo no Mac, segundo a documentação: macOS 13 e 16 GB de RAM com um chip série M ou um Mac Intel de 2016 ou mais novo, mais 43 GB de espaço em disco.",
          "Modelos generativos: segundo a documentação, exigem macOS 14 ou posterior e pelo menos 16 GB de RAM, não têm suporte em gráficos integrados e, exceto o Standard Max, precisam de 8 GB de memória de vídeo com uma GPU NVIDIA ou AMD; o Standard Max precisa de 6 GB.",
          "Renderização na nuvem: a documentação a recomenda para sistemas que não atendem a esses requisitos e para imagens grandes; entre os limites informados estão 128 MP de entrada e saída no Wonder e 24 MP de entrada no Standard Max, e os resultados podem ser baixados por 7 dias.",
          "Internet: segundo a documentação, é preciso uma conexão estável e rápida para instalar, ativar e atualizar o app e para a renderização na nuvem; ela não diz se a renderização local funciona sem conexão."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço e licenças",
        "content": [
          "**Segundo a página de preços do desenvolvedor, o Topaz Gigapixel é vendido por assinatura, com os planos Personal e Pro.** A página mostra “$” sem código de moeda e suas notas mencionam dólares americanos; a PromptQuorum a leu em 24 de dezembro de 2026.",
          "O Personal custa US$ 19 por mês com compromisso anual (cobrados todo mês por 12 meses), US$ 29 por mês ou US$ 149 por ano. O Pro custa US$ 54 por mês (cobrados todo mês por 12 meses) ou US$ 42 por mês como US$ 499 com cobrança anual. O Gigapixel também está incluído nos planos Topaz Studio, cujos valores não são repetidos aqui.",
          "Segundo a página de preços, o Personal permite uso comercial para organizações com receita anual abaixo de US$ 1 milhão, e o Pro acrescenta uso comercial completo, gerenciamento de licenças e acesso local ao modelo Wonder 1. A mesma página diz que todos os planos incluem renderização local ilimitada e renderização de imagens na nuvem ilimitada; a PromptQuorum não encontrou nela licença perpétua nem plano gratuito.",
          "O software é proprietário; a PromptQuorum não encontrou repositório público de código-fonte. O contrato de licença de usuário final e os termos do desenvolvedor regem o uso, então leia-os antes de comprar; isto não é aconselhamento jurídico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e questões em aberto",
        "content": [
          "**O desenvolvedor diz que a renderização local mantém seus arquivos no seu computador, e sua documentação diz que a renderização na nuvem envia imagens aos servidores da Topaz.** O que ponderar:"
        ],
        "items": [
          "Envio para a nuvem: segundo a documentação, uma renderização na nuvem coloca a imagem em uma fila na nuvem e baixa o resultado em uma pasta que você escolhe; os resultados expiram em 7 dias. As páginas lidas pela PromptQuorum não dizem por quanto tempo as imagens enviadas são mantidas nem quando são excluídas.",
          "Política de privacidade: a página de privacidade do desenvolvedor diz que ele coleta “only the information needed to provide, support, secure, and improve” seus softwares e serviços, lista dados de dispositivo e de uso e diz que não vende nem compartilha informações pessoais para publicidade direcionada. Ela não diz se imagens são enviadas e não informa data de vigência.",
          "Termos: os Terms and Conditions (última modificação em 16 de setembro de 2024) citam a Topaz Labs Inc. e contêm uma seção “Submissions” sobre imagens que você envia à Topaz Labs; a PromptQuorum não conseguiu saber se ela abrange os envios da renderização na nuvem e não encontrou nessa página nenhuma cláusula de lei aplicável.",
          "Conta e conexão: segundo a documentação, o app precisa de conexão à internet para instalar, ativar e atualizar.",
          "Qualidade da imagem: modelos generativos criam detalhes que não estavam no original, então confira as imagens ampliadas antes de usá-las onde a precisão importa."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Instalar em um disco externo.** A documentação exige o disco de inicialização.",
          "**Downloads de modelos bloqueados.** Segundo o fabricante, firewall, antivírus, VPN ou proxy podem causar erros.",
          "**Usar o Gigapixel AI por engano.** O Gigapixel AI é o antecessor descontinuado; o app por assinatura é o Topaz Gigapixel.",
          "**Enviar imagens grandes a modelos generativos.** Diante do aviso, recorte, reduza ou use um modelo básico.",
          "**Esperar renderização na nuvem no plugin.** Ela não existe no modo plugin.",
          "**Esquecer os resultados na nuvem.** Os downloads expiram em 7 dias."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel e as alternativas",
        "content": [
          "Upscayl, Real-ESRGAN e ALH Pro são outros upscalers de imagens do diretório; seus desenvolvedores os descrevem como gratuitos, então o modelo de preço é a principal diferença."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de preço e licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "Topaz Gigapixel",
            "Plataformas": "Mac, Windows",
            "Modelo de preço e licença": "Assinatura, proprietária",
            "Principal diferença": "Renderização na nuvem opcional; plugins"
          },
          {
            "App": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis segundo o dev., AGPL-3.0",
            "Principal diferença": "App de desktop; exige GPU Vulkan"
          },
          {
            "App": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, BSD-3-Clause",
            "Principal diferença": "Upscaler de linha de comando e Python"
          },
          {
            "App": "[ALH Pro](/pt/power-local-llm/alh-pro-review)",
            "Plataformas": "Windows, Android",
            "Modelo de preço e licença": "Grátis segundo o dev., GPL-3.0",
            "Principal diferença": "Também ferramentas de vídeo e áudio"
          }
        ],
        "note": "Recursos e preços de terceiros mudam; verifique cada projeto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quem faz o Topaz Gigapixel?",
            "a": "A Topaz Labs. A página de privacidade do desenvolvedor lista um endereço em Dallas, Texas, e seus Terms and Conditions citam a Topaz Labs Inc."
          },
          {
            "q": "O Topaz Gigapixel roda no meu próprio computador?",
            "a": "Segundo o desenvolvedor, sim, na renderização local: a página do produto diz “Your files never leave your computer” na renderização local, e a documentação diz que os modelos básicos não têm renderização na nuvem. A renderização na nuvem dos modelos generativos é uma opção separada que envia imagens aos servidores da Topaz."
          },
          {
            "q": "O Topaz Gigapixel é grátis?",
            "a": "A PromptQuorum não encontrou plano gratuito nem licença perpétua na página de preços do desenvolvedor, que lista assinaturas: Personal a partir de US$ 19 por mês com compromisso anual e Pro a partir de US$ 42 por mês com cobrança anual, lidos em 24 de dezembro de 2026."
          },
          {
            "q": "Preciso de uma placa de vídeo?",
            "a": "Segundo a documentação, o mínimo no Windows inclui uma GPU dedicada com 6 GB de memória de vídeo, e os modelos generativos que não sejam o Standard Max precisam de 8 GB em uma placa NVIDIA ou AMD. A documentação recomenda a renderização na nuvem para sistemas que não atendam aos requisitos."
          },
          {
            "q": "O Topaz Gigapixel ainda recebe atualizações?",
            "a": "A publicação de versão mais recente é a 1.5.2, de 17 de dezembro de 2026, segundo as notas de versão da comunidade do desenvolvedor. A PromptQuorum não encontrou nenhuma declaração sobre uma próxima versão."
          },
          {
            "q": "Ele envia minhas imagens para algum lugar?",
            "a": "O desenvolvedor diz que a renderização local mantém os arquivos no seu computador. A documentação diz que a renderização na nuvem, disponível para modelos generativos, envia a imagem aos servidores da Topaz e mantém os resultados disponíveis por 7 dias; as páginas lidas pela PromptQuorum não informam por quanto tempo os envios ficam armazenados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Topaz Gigapixel parece uma opção razoável para avaliar se você trabalha no Mac ou no Windows com uma placa de vídeo recente, aceita uma assinatura e quer um upscaler que, segundo o desenvolvedor, renderiza no seu próprio computador e também pode renderizar na nuvem, como app independente ou como plugin do Photoshop ou do Lightroom Classic.",
          "As ressalvas: o preço da assinatura, a renderização na nuvem que envia imagens aos servidores do desenvolvedor, modelos generativos que exigem mais memória de vídeo, uma página de privacidade que não descreve o tratamento das imagens enviadas, o acesso à internet necessário para ativar e atualizar, e detalhes acrescentados pela IA que são gerados em vez de recuperados."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel) — recursos, plataformas, afirmações sobre renderização local e na nuvem.",
          "[Preços da Topaz Labs](https://www.topazlabs.com/pricing) — planos, preços, limites de uso comercial, lidos em 24 de dezembro de 2026.",
          "[Início rápido do Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — uso independente e como plugin, exportação local e na nuvem.",
          "[Requisitos do sistema do Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — hardware mínimo e recomendado.",
          "[Renderização na nuvem do Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — fila na nuvem, limites de tamanho, expiração em 7 dias.",
          "[Modelos de IA do Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — grupos de modelos e a afirmação sobre o NeuroStream.",
          "[Modelos básicos](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — modelos sem renderização na nuvem.",
          "[Modelos generativos](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — necessidades de hardware e recomendação da nuvem.",
          "[Publicação do Gigapixel v1.5.2](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — versão de 17 de dezembro de 2026 e lista de mudanças.",
          "[Página de privacidade da Topaz Labs](https://www.topazlabs.com/privacy) — declarações sobre dados e endereço da empresa.",
          "[Terms and Conditions da Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — nome da entidade e cláusula de envios, última modificação em 16 de setembro de 2024.",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — instalação e problemas comuns."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — um upscaler de imagens de desktop que seu desenvolvedor descreve como gratuito.",
          "[Análise do Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review) — a família de modelos de ampliação em que muitas ferramentas se baseiam.",
          "[Análise do ALH Pro](/pt/power-local-llm/alh-pro-review) — ferramentas de imagem, vídeo e áudio para Windows.",
          "[Imagem e vídeo com LLMs locais: comparativo](/pt/power-local-llm/local-llm-images-video-compared) — ferramentas de imagem e vídeo lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-ar.webp",
    "title": "مراجعة Topaz Gigapixel: نماذج ذكاء كبيرة على جهازك",
    "seoTitle": "مراجعة Topaz Gigapixel: نماذج ذكاء كبيرة على جهازك",
    "intro": "Topaz Gigapixel تطبيق مكتبي مدفوع من Topaz Labs لنظامي Mac وWindows يكبّر الصور ويحسّنها بنماذج ذكاء اصطناعي، منفرداً أو إضافةً في Photoshop وLightroom Classic. تتناول هذه الصفحة التثبيت والنماذج المحلية والسحابية والعتاد وأسعار الاشتراك وما يغادر جهازك.",
    "metaDescription": "بحسب المطوّر يشغّل Topaz Gigapixel نماذج تكبير كبيرة بالذكاء الاصطناعي على جهازك. التثبيت ومتطلبات المعالج الرسومي والأسعار والمعالجة السحابية.",
    "twitterDescription": "مراجعة Topaz Gigapixel: نماذج تكبير كبيرة على جهازك بحسب المطوّر. العتاد والأسعار وخيار السحابة.",
    "audience": "المصوّرون والمصمّمون وكل من يستخدم Mac أو Windows ويفكّر في أداة تكبير صور بالاشتراك، ويريد معرفة ما يوثّقه المطوّر عن العتاد والسعر والمعالجة السحابية وما يحدث للصور المرفوعة.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "مراجعة topaz gigapixel",
      "سعر topaz gigapixel",
      "متطلبات topaz gigapixel",
      "topaz gigapixel المعالجة السحابية",
      "topaz gigapixel vs upscayl",
      "تكبير الصور بالذكاء الاصطناعي mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**بحسب مطوّره يستطيع Topaz Gigapixel، بتقنية NeuroStream، تشغيل نماذج توليدية كبيرة للتكبير مثل Wonder 2 وWonder 3 على جهازك بنظام Mac أو Windows.** يُباع باشتراك، وتقول الوثائق إن معظم النماذج التوليدية تحتاج 8 غيغابايت من ذاكرة الفيديو. المعالجة السحابية خيار للنماذج التوليدية وترسل الصورة إلى خوادم Topaz، وأحدث منشور إصدار هو 1.5.2 بتاريخ 17 ديسمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Topaz Gigapixel نماذج تكبير كبيرة على جهازك؟",
        "answer": "نعم بحسب المطوّر: تشغّل تقنية NeuroStream النماذج التوليدية الكبيرة على جهازك، وتقول صفحة المنتج عن المعالجة المحلية “Your files never leave your computer”. تحقق من العتاد أولاً لأن معظم النماذج التوليدية تحتاج 8 غيغابايت من ذاكرة الفيديو. والمعالجة السحابية خيار منفصل يرسل الصورة إلى خوادم Topaz.",
        "bullets": [
          "افحص العتاد أولًا: تذكر وثائق المطوّر أن الحد الأدنى على Windows هو 16 GB من الذاكرة وبطاقة رسوميات مخصصة بذاكرة فيديو 6 GB، وتقول إن النماذج التوليدية غير Standard Max تحتاج إلى 8 GB من ذاكرة الفيديو على معالج رسوميات NVIDIA أو AMD.",
          "اختر الوضع عن قصد: بحسب الوثائق لا تتوفر المعالجة السحابية للنماذج الأساسية وتتوفر للنماذج التوليدية؛ وعند الاستخدام كإضافة لا تتوفر المعالجة السحابية.",
          "احسب ميزانية الاشتراك: تذكر صفحة الأسعار لدى المطوّر خطة Personal بدءًا من 19 دولارًا شهريًا مع التزام سنوي وخطة Pro بدءًا من 42 دولارًا شهريًا بفوترة سنوية؛ ولم تجد PromptQuorum فيها خطة مجانية أو ترخيصًا دائمًا."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Topaz Gigapixel",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "التثبيت",
        "anchor": "setup"
      },
      {
        "label": "النماذج",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "العتاد والمنصات",
        "anchor": "hardware"
      },
      {
        "label": "السعر والتراخيص",
        "anchor": "pricing"
      },
      {
        "label": "الخصوصية والأسئلة المفتوحة",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Topaz Gigapixel أداة مدفوعة لتكبير الصور على Mac وWindows، وبحسب مطوّرها يمكنها المعالجة على جهازك أو، في النماذج التوليدية، في السحابة."
          },
          {
            "type": "plain-terms",
            "text": "تفتح التطبيق أو إضافة Photoshop أو Lightroom Classic، وتختار صورة ونموذج ذكاء اصطناعي، ثم تصدّر نسخة أكبر؛ وبحسب وثائق المطوّر ترسل المعالجة السحابية الصورة إلى خوادم Topaz، بينما تستخدم المعالجة المحلية بطاقة الرسوميات في جهازك."
          }
        ],
        "items": [
          "ما يميّزه بحسب المطوّر: تشغّل NeuroStream نماذج توليدية كبيرة مثل Wonder 2 وWonder 3 على جهازك.",
          "السعر: اشتراك فقط في صفحة أسعار المطوّر (قُرئت في 24 ديسمبر 2026): خطة Personal بسعر 19 دولارًا شهريًا مع التزام سنوي أو 29 دولارًا شهريًا أو 149 دولارًا سنويًا، وخطة Pro بسعر 54 دولارًا شهريًا (تُفوتر شهريًا لمدة 12 شهرًا) أو 499 دولارًا بفوترة سنوية؛ ولم تجد PromptQuorum هناك خطة مجانية ولا ترخيصًا دائمًا.",
          "محلي أم سحابي بحسب المطوّر: تقول صفحة المنتج “Local or cloud rendering” وعن المعالجة المحلية “Your files never leave your computer”؛ وتقول الوثائق إن النماذج الأساسية بلا معالجة سحابية وإن المعالجة السحابية للنماذج التوليدية ترسل الصور إلى خوادم Topaz.",
          "العتاد بحسب الوثائق: Windows 10 أو أحدث مع 16 GB من الذاكرة ومعالج رسوميات مخصص بذاكرة فيديو 6 GB، أو macOS 13 أو أحدث مع 16 GB من الذاكرة؛ والنماذج التوليدية غير Standard Max تحتاج إلى 8 GB من ذاكرة الفيديو ولا تُدعم على الرسوميات المدمجة.",
          "الإصدار والتحديثات: أحدث منشور إصدار هو 1.5.2 الصادر في 17 ديسمبر 2026، مع إصلاحات لصور JPEG بنظام CMYK المرسلة إلى السحابة، وتجمّد على Apple M6، وفشل نموذج Wonder على أجهزة AMD.",
          "الإضافات وحدود السحابة: يذكر المطوّر إضافات لـ Photoshop وLightroom Classic؛ لا تتوفر المعالجة السحابية في وضع الإضافة، وتبقى النتائج متاحة 7 أيام بحسب الوثائق.",
          "المطوّر: Topaz Labs، وفي صفحة الخصوصية لديه عنوان في دالاس، تكساس."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "المراجعة مبنية على صفحات المنتج والأسعار والوثائق والسياسات لدى المطوّر. لم يثبّت PromptQuorum تطبيق Topaz Gigapixel ولم يختبره."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Topaz Gigapixel",
        "content": [
          "**بحسب المطوّر، Topaz Gigapixel تنزيل مدفوع لأنظمة Mac وWindows.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "صفحة المنتج",
            "الرابط": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[أسعار Topaz Labs](https://www.topazlabs.com/pricing)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[وثائق Topaz Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "البند": "متطلبات النظام",
            "الرابط": "[متطلبات Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[إصدارات Gigapixel](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "بحسب منشور الإصدار لدى المطوّر، المثبّتات هي ملف .msi لنظام Windows (x64 وSnapdragon) وملف .pkg لأجهزة Mac بمعالج Apple silicon وIntel؛ وتقول الوثائق إنك تحتاج إلى اتصال سريع بالإنترنت لتثبيت التطبيق وتفعيله وتحديثه."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Topaz Gigapixel": "1.5.2 (أحدث منشور إصدار)"
          },
          {
            "السمة": "تاريخ الصدور",
            "Topaz Gigapixel": "17 ديسمبر 2026 (منشور المطوّر)"
          },
          {
            "السمة": "الترخيص",
            "Topaz Gigapixel": "مملوك، بالاشتراك"
          },
          {
            "السمة": "نظام التشغيل",
            "Topaz Gigapixel": "Windows 10+، macOS 13+"
          },
          {
            "السمة": "مكان المعالجة (المطوّر)",
            "Topaz Gigapixel": "جهازك؛ السحابة للنماذج التوليدية"
          },
          {
            "السمة": "المعالجة السحابية (المطوّر)",
            "Topaz Gigapixel": "اختيارية؛ ليست في وضع الإضافة"
          },
          {
            "السمة": "الحد الأدنى للذاكرة (الوثائق)",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "السمة": "الحد الأدنى لـ GPU (Windows)",
            "Topaz Gigapixel": "مخصص، ذاكرة فيديو 6 GB"
          },
          {
            "السمة": "خطة Personal (المطوّر)",
            "Topaz Gigapixel": "19 دولارًا/شهر (التزام سنوي)؛ 29 دولارًا/شهر؛ 149 دولارًا/سنة"
          },
          {
            "السمة": "خطة Pro (المطوّر)",
            "Topaz Gigapixel": "54 دولارًا/شهر (12 شهرًا)؛ 499 دولارًا/سنة"
          },
          {
            "السمة": "الإضافات (المطوّر)",
            "Topaz Gigapixel": "Photoshop، Lightroom Classic"
          },
          {
            "السمة": "المعالجة الدفعية (الوثائق)",
            "Topaz Gigapixel": "نعم، عبر قائمة الملفات"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "ما هو Topaz Gigapixel",
        "content": [
          "**يكبّر Topaz Gigapixel الصور ويحسّنها بنماذج ذكاء اصطناعي.** تصفه وثائق المطوّر بأنه تطبيق لسطح المكتب يستخدم الذكاء الاصطناعي لتكبير الصور والرسومات والأعمال الفنية حتى 6 أضعاف مع الحفاظ على التفاصيل، وتقول صفحة المنتج إنه يمكن استخدامه كتطبيق مستقل أو كإضافة لبرامج تحرير الصور.",
          "تقسّم الوثائق النماذج إلى نماذج أساسية ونماذج توليدية ونماذج قديمة. وتذكر من النماذج الأساسية Standard 2 وHigh Fidelity 2 و3 وLow Resolution 2 وText & Shapes وArt & CG، وتقول إن المعالجة السحابية غير متاحة لها. وتذكر من النماذج التوليدية Wonder وStandard Max وRecover وRedefine، وتدرج Redefine كنموذج متاح محليًا وسحابيًا.",
          "**NeuroStream تقنية المطوّر لتشغيل النماذج التوليدية الكبيرة على جهازك.** تقول الوثائق إنها تخفض الحاجة إلى ذاكرة الفيديو بنسبة تصل إلى 95% دون التضحية بجودة النتيجة، مع سرعة أقل قليلاً. عنوان منشور الإصدار 1.5.1 هو “Wonder 4 Local & Cloud” بينما تدرج صفحة الأسعار Wonder 4 ضمن الوصول السحابي، فتحقق مما تتضمنه خطتك.",
          "تبيع Topaz Labs منتجات أخرى من Topaz أيضًا، وتدرج صفحة الأسعار Gigapixel ضمن خطط Topaz Studio؛ وتتناول هذه المراجعة Gigapixel وحده."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Topaz Gigapixel",
        "content": [
          "**نزّل المثبّت من حسابك في Topaz وسجّل الدخول ثم اسحب صورة.**"
        ],
        "numberedItems": [
          "اشترك بخطة من [صفحة الأسعار](https://www.topazlabs.com/pricing) ونزّل المثبّت من حسابك.",
          "ثبّت التطبيق على قرص الإقلاع، والمثبّت ينزّل النماذج أيضاً فاستخدم اتصالاً سريعاً.",
          "سجّل الدخول بالبريد المستخدم عند الشراء.",
          "اسحب صورة إلى النافذة أو اختر Browse images.",
          "اضغط رمز البرق للوضع التلقائي أو اختر نموذجاً.",
          "اضغط Export image للمعالجة المحلية، أو Cloud render مع النموذج التوليدي."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية والسحابية",
        "content": [
          "**النماذج الأساسية تعمل على جهازك فقط، والتوليدية تعمل محلياً على الأجهزة المتوافقة أو في السحابة.**"
        ],
        "columns": [
          "النموذج",
          "مكان التشغيل",
          "الحد الموثّق"
        ],
        "rows": [
          {
            "النموذج": "Standard 2 وHigh Fidelity",
            "مكان التشغيل": "جهازك فقط",
            "الحد الموثّق": "بلا معالجة سحابية"
          },
          {
            "النموذج": "Standard Max",
            "مكان التشغيل": "محلي أو سحابي",
            "الحد الموثّق": "6GB ذاكرة فيديو، إدخال سحابي 24MP"
          },
          {
            "النموذج": "Wonder",
            "مكان التشغيل": "محلي أو سحابي",
            "الحد الموثّق": "8GB ذاكرة فيديو، سحابياً 128MP"
          },
          {
            "النموذج": "Recover 3",
            "مكان التشغيل": "محلي أو سحابي",
            "الحد الموثّق": "8GB ذاكرة فيديو، إدخال سحابي 24MP"
          },
          {
            "النموذج": "Redefine",
            "مكان التشغيل": "محلي أو سحابي",
            "الحد الموثّق": "8GB ذاكرة فيديو، سحابياً 256MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تكبير صورة صغيرة.** تصف الوثائق تكبير الصور والرسومات والأعمال الفنية حتى 6 أضعاف.",
          "**معالجة دفعة.** أضف عدة صور إلى قائمة الملفات وصدّرها معاً.",
          "**العمل من Photoshop أو Lightroom Classic.** افتح الإضافة فتعود النتيجة إلى البرنامج بصيغة الإدخال.",
          "**المقارنة قبل الحفظ.** استخدم المعاينة المفردة أو المقسومة أو المتجاورة."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "العتاد والمنصات",
        "content": [
          "**تذكر وثائق المطوّر Windows 10 أو أحدث وmacOS 13 أو أحدث، لكل منهما 16 GB من الذاكرة على الأقل.** وتوصي بنظام Windows 11 وذاكرة 24 GB أو أكثر وبطاقة NVIDIA RTX من الفئة 20 أو AMD Radeon من الفئة 5000 أو أحدث بذاكرة فيديو 8 GB أو أكثر، وعلى Mac بنظام macOS 15 ومعالج من سلسلة M بفئة Pro أو Max أو Ultra."
        ],
        "items": [
          "الحد الأدنى على Windows بحسب الوثائق: معالج Intel أو AMD يدعم AVX صدر بعد 2016، ومعالج رسوميات مخصص من NVIDIA أو AMD أو Intel بذاكرة فيديو 6 GB، و55 GB من المساحة الحرة؛ وتُدرج أيضًا نسخة Snapdragon (ARM) مع Windows 11.",
          "الحد الأدنى على Mac بحسب الوثائق: macOS 13 وذاكرة 16 GB مع معالج من سلسلة M أو جهاز Mac بمعالج Intel من 2016 أو أحدث، إضافة إلى 43 GB من مساحة القرص.",
          "النماذج التوليدية: بحسب الوثائق تحتاج إلى macOS 14 أو أحدث وذاكرة 16 GB على الأقل، ولا تُدعم على الرسوميات المدمجة، وتحتاج، عدا Standard Max، إلى 8 GB من ذاكرة الفيديو مع معالج رسوميات NVIDIA أو AMD؛ أما Standard Max فيحتاج إلى 6 GB.",
          "المعالجة السحابية: توصي بها الوثائق للأنظمة التي لا تستوفي هذه المتطلبات وللصور الكبيرة؛ ومن الحدود المذكورة 128 MP للإدخال والإخراج في Wonder و24 MP للإدخال في Standard Max، ويمكن تنزيل النتائج خلال 7 أيام.",
          "الإنترنت: بحسب الوثائق يلزم اتصال مستقر وسريع لتثبيت التطبيق وتفعيله وتحديثه وللمعالجة السحابية؛ ولا تذكر هل تعمل المعالجة المحلية دون اتصال."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر والتراخيص",
        "content": [
          "**بحسب صفحة أسعار المطوّر، يُباع Topaz Gigapixel بالاشتراك، بخطتين هما Personal وPro.** تعرض الصفحة الرمز “$” دون رمز عملة وتذكر هوامشها الدولار الأمريكي؛ وقد قرأتها PromptQuorum في 24 ديسمبر 2026.",
          "تكلّف Personal مبلغ 19 دولارًا شهريًا مع التزام سنوي (تُفوتر كل شهر لمدة 12 شهرًا)، أو 29 دولارًا شهريًا، أو 149 دولارًا سنويًا. وتكلّف Pro مبلغ 54 دولارًا شهريًا (تُفوتر كل شهر لمدة 12 شهرًا) أو 42 دولارًا شهريًا على شكل 499 دولارًا بفوترة سنوية. ويُدرج Gigapixel أيضًا ضمن خطط Topaz Studio التي لا تتكرر مبالغها هنا.",
          "بحسب صفحة الأسعار، تسمح Personal بالاستخدام التجاري للمؤسسات التي تقل إيراداتها السنوية عن مليون دولار أمريكي، وتضيف Pro الاستخدام التجاري الكامل وإدارة المقاعد والوصول المحلي إلى نموذج Wonder 1. وتقول الصفحة نفسها إن كل الخطط تشمل معالجة محلية غير محدودة ومعالجة سحابية غير محدودة للصور؛ ولم تجد PromptQuorum فيها ترخيصًا دائمًا ولا خطة مجانية.",
          "البرنامج مملوك ولم تجد PromptQuorum مستودع شيفرة مصدرية عامًّا. تحكم الاستخدامَ اتفاقيةُ ترخيص المستخدم النهائي وشروط المطوّر، فاقرأهما قبل الشراء؛ وهذا ليس استشارة قانونية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والأسئلة المفتوحة",
        "content": [
          "**يقول المطوّر إن المعالجة المحلية تُبقي ملفاتك على جهازك، وتقول وثائقه إن المعالجة السحابية ترسل الصور إلى خوادم Topaz.** ما يجب وزنه:"
        ],
        "items": [
          "الرفع إلى السحابة: بحسب الوثائق تضع المعالجة السحابية الصورة في طابور سحابي وتنزّل النتيجة إلى مجلد تختاره؛ وتنتهي صلاحية النتائج بعد 7 أيام. ولا تذكر الصفحات التي قرأتها PromptQuorum مدة الاحتفاظ بالصور المرفوعة أو موعد حذفها.",
          "سياسة الخصوصية: تقول صفحة الخصوصية لدى المطوّر إنه يجمع فقط المعلومات اللازمة لتقديم برامجه وخدماته ودعمها وتأمينها وتحسينها (النص الأصلي “only the information needed to provide, support, secure, and improve”)، وتذكر بيانات الجهاز والاستخدام، وتقول إنه لا يبيع المعلومات الشخصية ولا يشاركها للإعلانات الموجّهة. ولا تذكر هل تُرفع الصور ولا تحدد تاريخ سريان.",
          "الشروط: تذكر Terms and Conditions (آخر تعديل في 16 سبتمبر 2024) اسم Topaz Labs Inc. وتتضمن قسم “Submissions” عن الصور التي ترسلها إلى Topaz Labs؛ ولم تستطع PromptQuorum معرفة هل يشمل عمليات الرفع الخاصة بالمعالجة السحابية، ولم تجد في تلك الصفحة بند القانون الواجب التطبيق.",
          "الحساب والاتصال: بحسب الوثائق يحتاج التطبيق إلى اتصال بالإنترنت للتثبيت والتفعيل والتحديث.",
          "جودة الصورة: تنشئ النماذج التوليدية تفاصيل لم تكن في الأصل، فافحص الصور المكبّرة قبل استخدامها حيث تهمّ الدقة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التثبيت على قرص خارجي.** تشترط الوثائق قرص الإقلاع.",
          "**حجب تنزيل النماذج.** يقول المطوّر إن الجدار الناري أو مضاد الفيروسات أو VPN أو الوكيل قد تسبب أخطاء.",
          "**استخدام Gigapixel AI خطأً.** هو المنتج السابق المتوقف، أما تطبيق الاشتراك فهو Topaz Gigapixel.",
          "**إدخال صور كبيرة إلى النماذج التوليدية.** عند التحذير قصّها أو صغّرها أو استخدم نموذجاً أساسياً.",
          "**انتظار المعالجة السحابية في الإضافة.** غير متاحة في وضع الإضافة.",
          "**ترك النتائج السحابية.** تنتهي صلاحية التنزيل بعد 7 أيام."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel مقابل البدائل",
        "content": [
          "Upscayl وReal-ESRGAN وALH Pro أدوات أخرى لتكبير الصور في الدليل؛ ويصفها مطوّروها بأنها مجانية، لذلك يكون نموذج السعر هو الفرق الرئيسي."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "نموذج السعر والترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Topaz Gigapixel",
            "المنصات": "Mac، Windows",
            "نموذج السعر والترخيص": "اشتراك، مملوك",
            "الفرق الرئيسي": "معالجة سحابية اختيارية؛ إضافات"
          },
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Windows، Mac، Linux",
            "نموذج السعر والترخيص": "مجاني بحسب المطوّر، AGPL-3.0",
            "الفرق الرئيسي": "تطبيق سطح مكتب؛ يتطلب GPU بـ Vulkan"
          },
          {
            "التطبيق": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "المنصات": "Windows، Mac، Linux",
            "نموذج السعر والترخيص": "مجاني، BSD-3-Clause",
            "الفرق الرئيسي": "أداة بسطر الأوامر وPython"
          },
          {
            "التطبيق": "[ALH Pro](/ar/power-local-llm/alh-pro-review)",
            "المنصات": "Windows، Android",
            "نموذج السعر والترخيص": "مجاني بحسب المطوّر، GPL-3.0",
            "الفرق الرئيسي": "يشمل أدوات فيديو وصوت"
          }
        ],
        "note": "ميزات الجهات الخارجية وأسعارها تتغير؛ راجع كل مشروع قبل أن تقرّر."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "من يصنع Topaz Gigapixel؟",
            "a": "تصنعه Topaz Labs. تذكر صفحة الخصوصية لدى المطوّر عنوانًا في دالاس، تكساس، وتذكر Terms and Conditions اسم Topaz Labs Inc."
          },
          {
            "q": "هل يعمل Topaz Gigapixel على جهازي؟",
            "a": "بحسب المطوّر نعم في المعالجة المحلية: تقول صفحة المنتج عنها “Your files never leave your computer”، وتقول الوثائق إن النماذج الأساسية بلا معالجة سحابية. أما المعالجة السحابية للنماذج التوليدية فخيار منفصل يرسل الصور إلى خوادم Topaz."
          },
          {
            "q": "هل Topaz Gigapixel مجاني؟",
            "a": "لم تجد PromptQuorum في صفحة أسعار المطوّر خطة مجانية ولا ترخيصًا دائمًا؛ فهي تدرج اشتراكات: Personal بدءًا من 19 دولارًا شهريًا مع التزام سنوي وPro بدءًا من 42 دولارًا شهريًا بفوترة سنوية، قُرئت في 24 ديسمبر 2026."
          },
          {
            "q": "هل أحتاج إلى بطاقة رسوميات؟",
            "a": "بحسب الوثائق، يتضمن الحد الأدنى على Windows معالج رسوميات مخصصًا بذاكرة فيديو 6 GB، وتحتاج النماذج التوليدية غير Standard Max إلى 8 GB على بطاقة NVIDIA أو AMD. وتوصي الوثائق بالمعالجة السحابية للأنظمة التي لا تستوفي المتطلبات."
          },
          {
            "q": "هل ما زال Topaz Gigapixel يتلقى تحديثات؟",
            "a": "أحدث منشور إصدار هو 1.5.2 الصادر في 17 ديسمبر 2026 بحسب ملاحظات الإصدار في مجتمع المطوّر. ولم تجد PromptQuorum أي بيان عن إصدار قادم."
          },
          {
            "q": "هل يرسل صوري إلى مكان ما؟",
            "a": "يقول المطوّر إن المعالجة المحلية تُبقي الملفات على جهازك. وتقول وثائقه إن المعالجة السحابية، المتاحة للنماذج التوليدية، ترسل الصورة إلى خوادم Topaz وتُبقي النتائج متاحة 7 أيام؛ ولا تذكر الصفحات التي قرأتها PromptQuorum مدة تخزين المرفوعات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يبدو Topaz Gigapixel خيارًا معقولًا للتقييم إذا كنت تعمل على Mac أو Windows ببطاقة رسوميات حديثة، وتقبل الاشتراك، وتريد أداة تكبير تعالج بحسب المطوّر على جهازك ويمكنها المعالجة في السحابة أيضًا، كتطبيق مستقل أو كإضافة لـ Photoshop أو Lightroom Classic.",
          "التحفظات: سعر الاشتراك، والمعالجة السحابية التي ترسل الصور إلى خوادم المطوّر، والنماذج التوليدية التي تحتاج ذاكرة فيديو أكبر، وصفحة خصوصية لا تصف كيفية التعامل مع الصور المرفوعة، والحاجة إلى الإنترنت للتفعيل والتحديث، والتفاصيل التي يضيفها الذكاء الاصطناعي وهي مولَّدة لا مستعادة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel) — الميزات والمنصات وأقوال المعالجة المحلية والسحابية.",
          "[أسعار Topaz Labs](https://www.topazlabs.com/pricing) — الخطط والأسعار وحدود الاستخدام التجاري، قُرئت في 24 ديسمبر 2026.",
          "[البدء السريع مع Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — الاستخدام المستقل وكإضافة، والتصدير المحلي والسحابي.",
          "[متطلبات نظام Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — العتاد الأدنى والموصى به.",
          "[المعالجة السحابية في Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — الطابور السحابي وحدود الحجم وانتهاء الصلاحية بعد 7 أيام.",
          "[نماذج الذكاء الاصطناعي في Gigapixel](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — مجموعات النماذج وما قيل عن NeuroStream.",
          "[النماذج الأساسية](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — النماذج التي لا تتوفر لها معالجة سحابية.",
          "[النماذج التوليدية](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — متطلبات العتاد وتوصية السحابة.",
          "[منشور إصدار Gigapixel v1.5.2](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — إصدار 17 ديسمبر 2026 وسجل التغييرات.",
          "[صفحة الخصوصية لدى Topaz Labs](https://www.topazlabs.com/privacy) — أقوال البيانات وعنوان الشركة.",
          "[Terms and Conditions لدى Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — اسم الكيان وبند الإرسال، آخر تعديل في 16 سبتمبر 2024.",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — التثبيت والمشكلات الشائعة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — أداة تكبير صور لسطح المكتب يصفها مطوّرها بأنها مجانية.",
          "[مراجعة Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review) — عائلة نماذج التكبير التي تبني عليها أدوات كثيرة.",
          "[مراجعة ALH Pro](/ar/power-local-llm/alh-pro-review) — أدوات صور وفيديو وصوت لنظام Windows.",
          "[مقارنة أدوات الصور والفيديو بنماذج محلية](/ar/power-local-llm/local-llm-images-video-compared) — أدوات الصور والفيديو جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/topaz-gigapixel-review-hero-ko.webp",
    "title": "Topaz Gigapixel 리뷰: 대형 AI 모델을 PC에서",
    "seoTitle": "Topaz Gigapixel 리뷰: 대형 AI 모델을 PC에서",
    "intro": "Topaz Gigapixel은 Topaz Labs의 Mac·Windows용 유료 데스크톱 앱으로 AI 모델로 이미지를 확대·보정하며, 단독으로도 Photoshop·Lightroom Classic 플러그인으로도 쓸 수 있습니다. 설치, 로컬·클라우드 모델, 하드웨어, 구독 가격, 컴퓨터 밖으로 나가는 데이터를 정리합니다.",
    "metaDescription": "개발사에 따르면 Topaz Gigapixel은 대형 AI 업스케일 모델을 Mac이나 PC에서 실행합니다. 설치, 필요한 GPU, 구독 가격, 클라우드 렌더링을 정리했습니다.",
    "twitterDescription": "Topaz Gigapixel 리뷰: 대형 AI 업스케일 모델을 내 컴퓨터에서(개발사 설명). 하드웨어, 가격, 클라우드.",
    "audience": "Mac 또는 Windows에서 구독형 이미지 업스케일러를 고민하면서 하드웨어, 가격, 클라우드 렌더링, 업로드한 이미지의 처리에 대해 개발사가 무엇을 공개했는지 알고 싶은 사진가와 디자이너.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Gigapixel review",
    "targetKeywords": [
      "topaz gigapixel 리뷰",
      "topaz gigapixel 가격",
      "topaz gigapixel 시스템 요구사항",
      "topaz gigapixel 클라우드 렌더링",
      "topaz gigapixel vs upscayl",
      "ai 이미지 업스케일러 mac windows"
    ],
    "current_models_mentioned": [
      "Wonder",
      "Standard Max",
      "Recover",
      "Redefine",
      "High Fidelity",
      "Standard 2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple silicon",
      "Qualcomm Snapdragon"
    ],
    "leadAnswerBlock": "**개발사에 따르면 Topaz Gigapixel은 NeuroStream 기술로 Wonder 2, Wonder 3 같은 대형 생성형 업스케일 모델을 내 Mac이나 Windows PC에서 실행할 수 있습니다.** 구독으로 판매되며, 문서에 따르면 대부분의 생성형 모델은 8GB 비디오 메모리가 필요합니다. 생성형 모델은 클라우드 렌더링도 선택할 수 있고 이때 이미지는 Topaz 서버로 전송됩니다. 가장 최근 릴리스 게시글은 2026년 12월 17일의 버전 1.5.2입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Topaz Gigapixel은 대형 AI 업스케일 모델을 내 컴퓨터에서 실행할 수 있습니까?",
        "answer": "개발사에 따르면 가능합니다. NeuroStream 기술이 대형 생성형 모델을 내 기기에서 실행하며, 제품 페이지는 로컬 렌더링에 대해 “Your files never leave your computer”라고 밝힙니다. 대부분의 생성형 모델은 8GB 비디오 메모리가 필요하므로 하드웨어를 먼저 확인하십시오. 클라우드 렌더링은 별도 선택지이며 이미지를 Topaz 서버로 보냅니다.",
        "bullets": [
          "먼저 하드웨어를 확인하십시오. 개발사 문서의 Windows 최소 사양은 RAM 16 GB와 비디오 메모리 6 GB의 전용 그래픽카드이며, Standard Max를 제외한 생성형 모델은 NVIDIA 또는 AMD GPU에서 비디오 메모리 8 GB가 필요하다고 합니다.",
          "모드를 의도적으로 선택하십시오. 문서에 따르면 코어 모델에는 클라우드 렌더링이 없고 생성형 모델에는 있으며, 플러그인으로 사용할 때는 클라우드 렌더링을 쓸 수 없습니다.",
          "구독 비용을 예상하십시오. 개발사의 가격 페이지에는 Personal이 연간 약정 시 월 19달러부터, Pro가 연 단위 결제 시 월 42달러부터로 나와 있으며, PromptQuorum은 그 페이지에서 무료 요금제나 영구 라이선스를 찾지 못했습니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Topaz Gigapixel 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "무엇인가",
        "anchor": "what-is-topaz-gigapixel"
      },
      {
        "label": "설치 방법",
        "anchor": "setup"
      },
      {
        "label": "모델",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "하드웨어와 플랫폼",
        "anchor": "hardware"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "pricing"
      },
      {
        "label": "개인정보와 남은 의문",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Topaz Gigapixel은 Mac과 Windows용 유료 이미지 업스케일러로, 개발사에 따르면 내 컴퓨터에서, 생성형 모델의 경우 클라우드에서도 렌더링할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "앱 또는 Photoshop·Lightroom Classic 플러그인을 열어 이미지와 AI 모델을 고르고 확대한 버전을 내보냅니다. 개발사 문서에 따르면 클라우드 렌더링은 이미지를 Topaz 서버로 보내고, 로컬 렌더링은 컴퓨터의 그래픽카드를 사용합니다."
          }
        ],
        "items": [
          "눈에 띄는 점(개발사 설명): NeuroStream이 Wonder 2, Wonder 3 같은 대형 생성형 모델을 내 컴퓨터에서 실행합니다.",
          "가격: 개발사 가격 페이지(2026년 12월 24일 확인)에는 구독만 있습니다. Personal은 연간 약정 시 월 19달러, 월 단위 결제 시 월 29달러, 연 149달러이고, Pro는 월 54달러(12개월 동안 매월 청구) 또는 연 499달러 일시 결제입니다. PromptQuorum은 그 페이지에서 무료 요금제와 영구 라이선스를 찾지 못했습니다.",
          "개발사에 따른 로컬과 클라우드: 제품 페이지는 “Local or cloud rendering”이라 밝히고 로컬 렌더링에 대해 “Your files never leave your computer”라고 합니다. 문서는 코어 모델에 클라우드 렌더링이 없고, 생성형 모델의 클라우드 렌더링은 이미지를 Topaz 서버로 보낸다고 합니다.",
          "문서에 따른 하드웨어: Windows 10 이상에 RAM 16 GB와 비디오 메모리 6 GB의 전용 GPU, 또는 macOS 13 이상에 RAM 16 GB. Standard Max를 제외한 생성형 모델은 비디오 메모리 8 GB가 필요하며 내장 그래픽은 지원하지 않습니다.",
          "버전과 업데이트: 가장 최근 릴리스 게시글은 2026년 12월 17일 공개된 버전 1.5.2로, 클라우드로 보내는 CMYK JPEG 문제, Apple M6에서의 멈춤 현상, AMD 장치에서 Wonder 모델이 실패하는 문제를 수정했습니다.",
          "플러그인과 클라우드 제한: 개발사는 Photoshop과 Lightroom Classic 플러그인을 제시합니다. 플러그인 모드에서는 클라우드 렌더링을 쓸 수 없으며, 문서에 따르면 결과는 7일간 내려받을 수 있습니다.",
          "개발사: Topaz Labs이며, 개인정보 페이지에 텍사스주 댈러스 주소가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 제품, 가격, 문서, 정책 페이지를 바탕으로 합니다. PromptQuorum은 Topaz Gigapixel을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Topaz Gigapixel 받기",
        "content": [
          "**개발사에 따르면 Topaz Gigapixel은 Mac과 Windows용 유료 다운로드입니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "제품 페이지",
            "링크": "[Topaz Gigapixel](https://www.topazlabs.com/topaz-gigapixel)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[Topaz Labs 가격](https://www.topazlabs.com/pricing)"
          },
          {
            "항목": "문서",
            "링크": "[Topaz Gigapixel 문서](https://docs.topazlabs.com/topaz-gigapixel/quick-start)"
          },
          {
            "항목": "시스템 요구사항",
            "링크": "[Gigapixel 시스템 요구사항](https://docs.topazlabs.com/topaz-gigapixel/system-requirements)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[Gigapixel 릴리스](https://community.topazlabs.com/c/topaz-gigapixel/topaz-gigapixel-releases/128)"
          }
        ],
        "note": "개발사의 릴리스 게시글에 따르면 설치 파일은 Windows용 .msi(x64 및 Snapdragon)와 Apple silicon·Intel Mac용 .pkg입니다. 문서에는 앱을 설치하고 활성화하고 업데이트하려면 빠른 인터넷 연결이 필요하다고 되어 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Topaz Gigapixel"
        ],
        "rows": [
          {
            "항목": "버전",
            "Topaz Gigapixel": "1.5.2(최신 릴리스 게시글)"
          },
          {
            "항목": "공개일",
            "Topaz Gigapixel": "2026년 12월 17일(개발사 게시글)"
          },
          {
            "항목": "라이선스",
            "Topaz Gigapixel": "독점 소프트웨어, 구독"
          },
          {
            "항목": "운영체제",
            "Topaz Gigapixel": "Windows 10+, macOS 13+"
          },
          {
            "항목": "렌더링 위치(개발사)",
            "Topaz Gigapixel": "내 컴퓨터, 생성형 모델은 클라우드 가능"
          },
          {
            "항목": "클라우드 렌더링(개발사)",
            "Topaz Gigapixel": "선택 사항, 플러그인 모드 불가"
          },
          {
            "항목": "최소 RAM(문서)",
            "Topaz Gigapixel": "16 GB"
          },
          {
            "항목": "최소 GPU(문서, Windows)",
            "Topaz Gigapixel": "전용, 비디오 메모리 6 GB"
          },
          {
            "항목": "Personal 요금제(개발사)",
            "Topaz Gigapixel": "월 19달러(연간 약정), 월 29달러, 연 149달러"
          },
          {
            "항목": "Pro 요금제(개발사)",
            "Topaz Gigapixel": "월 54달러(12개월), 연 499달러"
          },
          {
            "항목": "플러그인(개발사)",
            "Topaz Gigapixel": "Photoshop, Lightroom Classic"
          },
          {
            "항목": "일괄 처리(문서)",
            "Topaz Gigapixel": "지원, 파일 목록 이용"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-gigapixel",
        "title": "Topaz Gigapixel이란",
        "content": [
          "**Topaz Gigapixel은 AI 모델로 이미지를 확대하고 보정합니다.** 개발사 문서는 이를 디테일을 유지하면서 이미지, 그래픽, 아트워크를 최대 6배까지 AI로 업스케일하는 데스크톱 앱이라고 설명하고, 제품 페이지는 단독 앱 또는 이미지 편집 소프트웨어의 플러그인으로 쓸 수 있다고 합니다.",
          "문서는 모델을 코어 모델, 생성형 모델, 레거시 모델로 나눕니다. 코어 모델로는 Standard 2, High Fidelity 2와 3, Low Resolution 2, Text & Shapes, Art & CG가 나와 있고 이들에는 클라우드 렌더링이 없다고 합니다. 생성형 모델로는 Wonder, Standard Max, Recover, Redefine이 나와 있으며 Redefine은 로컬과 클라우드 모두에서 쓸 수 있다고 적혀 있습니다.",
          "**NeuroStream은 대형 생성형 모델을 내 컴퓨터에서 실행하기 위한 개발사의 기술입니다.** 문서에 따르면 결과 품질을 희생하지 않고 비디오 메모리 요구량을 최대 95% 줄이며, 처리 속도는 약간 느려집니다. 버전 1.5.1 릴리스 게시글 제목은 “Wonder 4 Local & Cloud”인 반면 가격 페이지는 Wonder 4를 클라우드 액세스로 분류하므로 요금제 구성을 확인하십시오.",
          "Topaz Labs는 다른 Topaz 제품도 판매하며 가격 페이지는 Gigapixel을 Topaz Studio 요금제에 포함된 것으로 소개합니다. 이 리뷰는 Gigapixel만 다룹니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Topaz Gigapixel 설치 방법",
        "content": [
          "**Topaz 계정에서 설치 파일을 받아 로그인하고 이미지를 끌어다 놓습니다.**"
        ],
        "numberedItems": [
          "[가격 페이지](https://www.topazlabs.com/pricing)에서 요금제를 구독하고 계정에서 설치 파일을 내려받습니다.",
          "시동 디스크에 설치합니다. AI 모델도 함께 내려받으므로 빠른 인터넷을 사용합니다.",
          "구매할 때 쓴 이메일로 로그인합니다.",
          "이미지를 창으로 끌거나 Browse images를 선택합니다.",
          "번개 아이콘으로 자동 모드를 쓰거나 모델을 직접 고릅니다.",
          "로컬 렌더링은 Export image, 생성형 모델은 Cloud render도 선택할 수 있습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델과 클라우드 모델",
        "content": [
          "**코어 모델은 내 컴퓨터에서만 실행되고, 생성형 모델은 호환 기기에서 로컬 또는 클라우드로 실행됩니다.**"
        ],
        "columns": [
          "모델",
          "실행 위치",
          "문서상 제한"
        ],
        "rows": [
          {
            "모델": "Standard 2, High Fidelity",
            "실행 위치": "내 컴퓨터 전용",
            "문서상 제한": "클라우드 렌더링 없음"
          },
          {
            "모델": "Standard Max",
            "실행 위치": "로컬 또는 클라우드",
            "문서상 제한": "VRAM 6GB, 클라우드 입력 24MP"
          },
          {
            "모델": "Wonder",
            "실행 위치": "로컬 또는 클라우드",
            "문서상 제한": "VRAM 8GB, 클라우드 128MP"
          },
          {
            "모델": "Recover 3",
            "실행 위치": "로컬 또는 클라우드",
            "문서상 제한": "VRAM 8GB, 클라우드 입력 24MP"
          },
          {
            "모델": "Redefine",
            "실행 위치": "로컬 또는 클라우드",
            "문서상 제한": "VRAM 8GB, 클라우드 256MP"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**작은 이미지 확대.** 문서는 사진, 그래픽, 아트워크를 최대 6배까지 업스케일한다고 설명합니다.",
          "**일괄 처리.** 여러 이미지를 파일 목록에 추가해 한 번에 내보냅니다.",
          "**Photoshop·Lightroom Classic에서 작업.** 플러그인을 열면 결과가 입력 형식 그대로 원래 프로그램으로 돌아갑니다.",
          "**저장 전 비교.** 단일, 분할, 나란히 보기 미리보기를 사용합니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어와 플랫폼",
        "content": [
          "**개발사 문서는 Windows 10 이상과 macOS 13 이상을 제시하며, 둘 다 RAM이 최소 16 GB여야 합니다.** 권장 사양은 Windows 11, RAM 24 GB 이상, 비디오 메모리 8 GB 이상의 NVIDIA RTX 20 시리즈 또는 AMD Radeon 5000 시리즈 이상 그래픽카드이며, Mac에서는 macOS 15와 M 시리즈 Pro, Max, Ultra 칩입니다."
        ],
        "items": [
          "Windows 최소 사양(문서): 2016년 이후 출시된 AVX 지원 Intel 또는 AMD CPU, 비디오 메모리 6 GB의 전용 NVIDIA·AMD·Intel GPU, 여유 디스크 공간 55 GB. Windows 11의 Snapdragon(ARM) 버전도 나와 있습니다.",
          "Mac 최소 사양(문서): macOS 13, RAM 16 GB, M 시리즈 칩 또는 2016년 이후의 Intel Mac, 디스크 공간 43 GB.",
          "생성형 모델: 문서에 따르면 macOS 14 이상과 RAM 16 GB 이상이 필요하고 내장 그래픽은 지원하지 않으며, Standard Max를 제외하면 NVIDIA 또는 AMD GPU에서 비디오 메모리 8 GB가 필요합니다. Standard Max는 6 GB가 필요합니다.",
          "클라우드 렌더링: 문서는 이 요건을 충족하지 못하는 시스템과 큰 이미지에 이를 권장합니다. 명시된 제한에는 Wonder의 입력·출력 128 MP, Standard Max의 입력 24 MP 등이 있으며 결과는 7일간 내려받을 수 있습니다.",
          "인터넷: 문서에 따르면 앱 설치, 활성화, 업데이트와 클라우드 렌더링에는 안정적이고 빠른 연결이 필요합니다. 로컬 렌더링이 연결 없이 작동하는지는 문서에 나와 있지 않습니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": [
          "**개발사의 가격 페이지에 따르면 Topaz Gigapixel은 Personal과 Pro 요금제의 구독으로 판매됩니다.** 페이지에는 통화 코드 없이 “$”만 표시되고 각주에 미국 달러가 언급되며, PromptQuorum은 2026년 12월 24일에 이를 확인했습니다.",
          "Personal은 연간 약정 시 월 19달러(12개월 동안 매월 청구), 월 단위 결제 시 월 29달러, 연 149달러입니다. Pro는 월 54달러(12개월 동안 매월 청구) 또는 연 499달러 일시 결제(월 42달러 상당)입니다. Gigapixel은 Topaz Studio 요금제에도 포함되며 그 금액은 여기서 반복하지 않습니다.",
          "가격 페이지에 따르면 Personal은 연 매출 100만 미국 달러 미만 조직의 상업적 이용을 허용하고, Pro는 전면적인 상업적 이용, 좌석 관리, Wonder 1 모델의 로컬 이용을 추가합니다. 같은 페이지는 모든 요금제에 무제한 로컬 렌더링과 무제한 클라우드 이미지 렌더링이 포함된다고 하며, PromptQuorum은 그 페이지에서 영구 라이선스나 무료 요금제를 찾지 못했습니다.",
          "이 소프트웨어는 독점 소프트웨어이며 PromptQuorum은 공개 소스 저장소를 찾지 못했습니다. 이용은 개발사의 최종 사용자 사용권 계약과 약관을 따르므로 구매 전에 읽어 보십시오. 이는 법률 자문이 아닙니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 남은 의문",
        "content": [
          "**개발사는 로컬 렌더링이 파일을 내 컴퓨터에 남긴다고 하며, 문서는 클라우드 렌더링이 이미지를 Topaz 서버로 보낸다고 합니다.** 제품 페이지는 로컬 렌더링에 대해 “Your files never leave your computer”라고 합니다. 따져 볼 점은 다음과 같습니다."
        ],
        "items": [
          "클라우드 업로드: 문서에 따르면 클라우드 렌더링은 이미지를 클라우드 대기열에 넣고 결과를 지정한 폴더로 내려받으며, 결과는 7일 후 만료됩니다. PromptQuorum이 읽은 페이지에는 업로드된 이미지의 보관 기간이나 삭제 시점이 나와 있지 않습니다.",
          "개인정보 처리방침: 개발사의 개인정보 페이지는 소프트웨어와 서비스를 제공, 지원, 보호, 개선하는 데 필요한 정보만 수집한다고 하고(원문 “only the information needed to provide, support, secure, and improve”), 기기 및 사용 데이터를 나열하며, 타깃 광고를 위해 개인정보를 판매하거나 공유하지 않는다고 합니다. 이미지가 업로드되는지는 밝히지 않으며 시행일도 없습니다.",
          "약관: Terms and Conditions(최종 수정 2024년 9월 16일)에는 Topaz Labs Inc.가 명시되어 있고 Topaz Labs에 보내는 이미지에 관한 “Submissions” 항목이 있습니다. PromptQuorum은 이것이 클라우드 렌더링 업로드에도 적용되는지 알 수 없었고 해당 페이지에서 준거법 조항도 찾지 못했습니다.",
          "계정과 연결: 문서에 따르면 앱의 설치, 활성화, 업데이트에는 인터넷 연결이 필요합니다.",
          "이미지 품질: 생성형 모델은 원본에 없던 디테일을 만들어 내므로 정확성이 중요한 용도로 쓰기 전에 확대한 이미지를 확인하십시오."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**외장 드라이브에 설치.** 문서는 시동 디스크 설치를 요구합니다.",
          "**모델 다운로드 차단.** 개발사는 방화벽, 백신, VPN, 프록시가 오류를 일으킬 수 있다고 합니다.",
          "**Gigapixel AI를 잘못 사용.** Gigapixel AI는 단종된 이전 제품이며 구독 앱 이름은 Topaz Gigapixel입니다.",
          "**큰 이미지를 생성형 모델에 넣기.** 경고가 나오면 자르거나 줄이거나 코어 모델을 쓰십시오.",
          "**플러그인에서 클라우드 렌더링 기대.** 플러그인 모드에서는 제공되지 않습니다.",
          "**클라우드 결과 방치.** 다운로드는 7일 후 만료됩니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Gigapixel과 대안 비교",
        "content": [
          "Upscayl, Real-ESRGAN, ALH Pro는 디렉터리의 다른 이미지 업스케일러이며 각 개발사는 무료라고 설명하므로, 가격 모델이 가장 큰 차이입니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 모델과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Topaz Gigapixel",
            "플랫폼": "Mac, Windows",
            "가격 모델과 라이선스": "구독, 독점",
            "주요 차이": "선택형 클라우드 렌더링, 플러그인"
          },
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "개발사 기준 무료, AGPL-3.0",
            "주요 차이": "데스크톱 앱, Vulkan GPU 필요"
          },
          {
            "앱": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "무료, BSD-3-Clause",
            "주요 차이": "명령줄·Python 업스케일러"
          },
          {
            "앱": "[ALH Pro](/ko/power-local-llm/alh-pro-review)",
            "플랫폼": "Windows, Android",
            "가격 모델과 라이선스": "개발사 기준 무료, GPL-3.0",
            "주요 차이": "영상·오디오 도구도 포함"
          }
        ],
        "note": "제3자의 기능과 가격은 바뀔 수 있으므로 결정하기 전에 각 프로젝트를 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Topaz Gigapixel은 누가 만듭니까?",
            "a": "Topaz Labs가 만듭니다. 개발사의 개인정보 페이지에는 텍사스주 댈러스 주소가 있고, Terms and Conditions에는 Topaz Labs Inc.가 명시되어 있습니다."
          },
          {
            "q": "Topaz Gigapixel은 내 컴퓨터에서 실행됩니까?",
            "a": "개발사에 따르면 로컬 렌더링은 그렇습니다. 제품 페이지는 로컬 렌더링에 대해 “Your files never leave your computer”라고 하고, 문서는 코어 모델에 클라우드 렌더링이 없다고 합니다. 생성형 모델의 클라우드 렌더링은 이미지를 Topaz 서버로 보내는 별도 옵션입니다."
          },
          {
            "q": "Topaz Gigapixel은 무료입니까?",
            "a": "PromptQuorum은 개발사의 가격 페이지에서 무료 요금제나 영구 라이선스를 찾지 못했습니다. 이 페이지에는 구독이 나와 있으며, 2026년 12월 24일 기준 Personal은 연간 약정 시 월 19달러부터, Pro는 연 단위 결제 시 월 42달러부터입니다."
          },
          {
            "q": "그래픽카드가 필요합니까?",
            "a": "문서에 따르면 Windows 최소 사양에는 비디오 메모리 6 GB의 전용 GPU가 포함되며, Standard Max를 제외한 생성형 모델은 NVIDIA 또는 AMD 카드에서 8 GB가 필요합니다. 문서는 요건을 충족하지 못하는 시스템에 클라우드 렌더링을 권장합니다."
          },
          {
            "q": "Topaz Gigapixel은 아직 업데이트되고 있습니까?",
            "a": "개발사 커뮤니티의 릴리스 노트에 따르면 가장 최근 릴리스 게시글은 2026년 12월 17일 공개된 버전 1.5.2입니다. PromptQuorum은 다음 릴리스에 관한 언급을 찾지 못했습니다."
          },
          {
            "q": "내 이미지를 어딘가로 보냅니까?",
            "a": "개발사는 로컬 렌더링이 파일을 내 컴퓨터에 남긴다고 합니다. 문서에 따르면 생성형 모델에 제공되는 클라우드 렌더링은 이미지를 Topaz 서버로 보내고 결과를 7일간 이용할 수 있게 하며, PromptQuorum이 읽은 페이지에는 업로드 보관 기간이 나와 있지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Mac 또는 Windows에서 최신 그래픽카드를 쓰고, 구독을 받아들일 수 있으며, 개발사에 따르면 내 컴퓨터에서 렌더링하고 클라우드에서도 렌더링할 수 있는 업스케일러를 단독 앱이나 Photoshop·Lightroom Classic 플러그인으로 쓰고 싶다면 Topaz Gigapixel은 평가해 볼 만한 합리적인 선택지로 보입니다.",
          "유의할 점은 구독 가격, 이미지를 개발사 서버로 보내는 클라우드 렌더링, 더 많은 비디오 메모리가 필요한 생성형 모델, 업로드된 이미지 처리를 설명하지 않는 개인정보 페이지, 활성화와 업데이트에 필요한 인터넷 연결, 그리고 복원이 아니라 생성된 AI 추가 디테일입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Topaz Gigapixel 제품 페이지](https://www.topazlabs.com/topaz-gigapixel) — 기능, 플랫폼, 로컬·클라우드 렌더링 설명.",
          "[Topaz Labs 가격](https://www.topazlabs.com/pricing) — 요금제, 가격, 상업적 이용 제한(2026년 12월 24일 확인).",
          "[Gigapixel 빠른 시작](https://docs.topazlabs.com/topaz-gigapixel/quick-start) — 단독 및 플러그인 사용, 로컬·클라우드 내보내기.",
          "[Gigapixel 시스템 요구사항](https://docs.topazlabs.com/topaz-gigapixel/system-requirements) — 최소 및 권장 하드웨어.",
          "[Gigapixel 클라우드 렌더링](https://docs.topazlabs.com/topaz-gigapixel/cloud-rendering) — 클라우드 대기열, 크기 제한, 7일 만료.",
          "[Gigapixel AI 모델](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models) — 모델 그룹과 NeuroStream 설명.",
          "[코어 모델](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/core-models) — 클라우드 렌더링이 없는 모델.",
          "[생성형 모델](https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models) — 하드웨어 요구사항과 클라우드 권장.",
          "[Gigapixel v1.5.2 릴리스 게시글](https://community.topazlabs.com/t/topaz-gigapixel-v1-5-2/106218) — 2026년 12월 17일 릴리스와 변경 내역.",
          "[Topaz Labs 개인정보 페이지](https://www.topazlabs.com/privacy) — 데이터 관련 설명과 회사 주소.",
          "[Topaz Labs Terms and Conditions](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — 법인명과 Submissions 조항(최종 수정 2024년 9월 16일).",
          "[Topaz Gigapixel troubleshooting](https://docs.topazlabs.com/topaz-gigapixel/troubleshooting) — 설치와 자주 생기는 문제."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 개발사가 무료라고 설명하는 데스크톱 이미지 업스케일러.",
          "[Real-ESRGAN 리뷰](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review) — 많은 도구가 기반으로 삼는 업스케일러 모델 계열.",
          "[ALH Pro 리뷰](/ko/power-local-llm/alh-pro-review) — Windows용 이미지·영상·오디오 도구.",
          "[로컬 LLM 이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지·영상 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
