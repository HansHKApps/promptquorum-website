// Topaz Photo Review: AI photo enhancer for Mac and Windows with local and cloud rendering (hybrid)
// Slug: topaz-photo-review
// Companion to: acdsee-photo-studio-ultimate-review, upscayl-review, chainner-review
// Sources (all read 2026-12-24, no hands-on testing, no installer run, no account or trial): topazlabs.com/topaz-photo (features, plans, FAQ), docs.topazlabs.com (Photo AI vs Topaz Photo, Cloud Rendering,
// System Requirements, Currency, Terms), topazlabs.com/privacy (summary), the Topaz Photo release forum (v1.8.3 of 2026-12-17, v1.8.2 of 2026-11-19). The request came from the site owner (Group A list), not from
// Topaz Labs: no maker comment exists and there is no founder-review badge.
// Last upstream update 2026-12-17 (v1.8.3 release post) = 7 days before 2026-12-24 => stale warning OFF; it would switch on after 2027-03-17 without a newer release.
// Prices: USD only, billed in USD by the maker (docs currency page), so every locale keeps the USD figures; scripts/local-currency-allowlist.json carries the reason.
// Not verified and NOT claimed: free trial, retention or training use of cloud-rendered images, whether Wonder 4 is cloud-only, the macOS floor (docs: macOS 13; product-page FAQ: macOS 12 to 15), speed and quality.
// Sibling products Topaz Video and Topaz Gigapixel have their own tiles; this page does not link to their reviews. No affiliate links.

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
    "title": "Topaz Photo Review: Local Wonder 4, Price and Specs",
    "seoTitle": "Topaz Photo Review: Local Wonder 4, Price and Specs",
    "intro": "Topaz Photo is a closed-source, subscription-only AI photo enhancer from Topaz Labs for Mac and Windows. According to Topaz Labs, it can render images on your own computer and, optionally, in Topaz's cloud, and it runs standalone or as a plugin for editors such as Photoshop and Lightroom Classic. This review reflects the maker's product page, documentation, privacy page and release notes as checked on 24 December 2026; the newest release, v1.8.3, was published on 17 December 2026.",
    "metaDescription": "Topaz Photo review: Wonder 4 can now render on your own GPU or Apple Silicon Mac, per Topaz. Subscription prices, system requirements and setup steps.",
    "twitterDescription": "Topaz Photo review: since v1.8.2, Wonder 4 can restore low-resolution photos on your own computer, according to Topaz Labs.",
    "audience": "Photographers on Mac or Windows who want to know which Topaz Photo tools render on their own computer according to Topaz Labs, which can use its cloud, and what the subscription involves.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Photo review",
    "targetKeywords": [
      "topaz photo review",
      "topaz photo vs photo ai",
      "topaz photo local rendering",
      "topaz photo cloud rendering",
      "topaz photo system requirements",
      "topaz photo subscription price"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Photo can run Wonder 4, its one-click restoration model for low-resolution and damaged photos, on your own computer: Topaz Labs added the local version in v1.8.2.** It is a closed-source, subscription-only app for Mac and Windows, with local rendering (\"Your files never leave your computer\", per Topaz) and an optional cloud mode.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Topaz Photo worth it?",
        "answer": "It is worth a look if you want denoising, sharpening, face recovery and upscaling in one app that renders on your own computer: Topaz says local rendering keeps your files on your machine, and since v1.8.2 Wonder 4 runs locally too. It needs a subscription.",
        "bullets": [
          "Closed source, subscription only: Personal from $25 a month on an annual commitment, per the maker's pricing; no free trial is mentioned on the pages read.",
          "Mac (Apple Silicon and Intel) and Windows, including Snapdragon builds; standalone app or plugin.",
          "Topaz Photo replaces the discontinued Photo AI; Topaz Studio is the bundle that includes it.",
          "The licence is checked monthly; Topaz states up to one month of offline use.",
          "Latest release v1.8.3, dated 17 December 2026."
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
        "label": "What Is Topaz Photo?",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo, Photo AI and Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Getting Started: Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Key Features",
        "anchor": "key-features"
      },
      {
        "label": "Where the AI Runs",
        "anchor": "ai-features"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
        "label": "Points to Check Before Buying",
        "anchor": "who-should-not-use"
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
            "text": "Topaz Photo is a paid, closed-source, subscription-only Mac and Windows app for sharpening, denoising, upscaling and recovering faces in photos that, according to Topaz Labs, can render on your own computer or optionally in its cloud."
          },
          {
            "type": "plain-terms",
            "text": "You install it on a Mac or Windows PC, open your photos in it or in a plugin host such as Lightroom Classic, and choose an AI tool; Topaz says most models render on your machine, while a few generative ones such as Wonder can also be sent to Topaz's servers."
          }
        ],
        "items": [
          "Maintenance: the newest release, v1.8.3, is dated 17 December 2026, seven days before this review, so no stale warning applies.",
          "Maker: Topaz Labs Inc. of Dallas, Texas, according to its terms page.",
          "Scope: image enhancement, not a chat or language-model assistant; Topaz Video and Topaz Gigapixel are separate products.",
          "Licence: subscription only; Topaz says access stops when the subscription lapses and the app checks the licence monthly.",
          "Cloud: optional; in local rendering your files stay on your computer, according to Topaz Labs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on Topaz Labs' website, documentation, privacy page and release notes, checked on 24 December 2026. PromptQuorum has not installed the app, so image quality, speed and the real network behaviour are not assessed."
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "What Is Topaz Photo?",
        "content": [
          "**Topaz Photo is the desktop photo-enhancement app of Topaz Labs: a set of AI tools to denoise, sharpen, restore focus, recover faces, adjust lighting and colour, remove dust and objects, and upscale.** According to the product page it runs on Mac and Windows, standalone or as a plugin for Photoshop, Lightroom Classic, Capture One and Apple Photos, with Affinity Photos as a manual install. Topaz describes it as the last step before an image is finished and says the models were trained on millions of images.",
          "The publisher is Topaz Labs Inc., 5100 Belt Line Rd, Dallas, Texas, according to its terms page. Topaz Labs also sells Topaz Video and Topaz Gigapixel as separate desktop apps and web and mobile apps; this review covers Topaz Photo only."
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo, Photo AI and Topaz Studio",
        "content": [
          "**Three names appear on Topaz Labs' pages: Topaz Photo is the current app, Photo AI is its discontinued predecessor, and Topaz Studio is a bundle.**"
        ],
        "items": [
          "**Topaz Photo.** The current app, sold by subscription. Topaz says it includes all Photo AI models plus newer ones such as Denoise Max and the Wonder models.",
          "**Photo AI.** Topaz's documentation calls it discontinued: the final version is v4.0.4, it was a perpetual licence tied to the version bought, and it receives no model updates. It remains usable if it meets your needs, per the same page.",
          "**Topaz Studio.** The bundle of Topaz Video, Topaz Photo, Topaz Gigapixel, Topaz for Mobile and Topaz for Web, which also includes monthly cloud video credits according to the pricing page."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Topaz Photo is a desktop installer download for Mac and Windows; you need an active subscription to use it.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "Option": "Download",
            "How to get it": "[Topaz downloads page](https://www.topazlabs.com/downloads): Apple Silicon, Intel Mac, Windows, Snapdragon"
          },
          {
            "Option": "Personal plan",
            "How to get it": "$25/mo with annual commitment, $199/yr, or $39/mo cancel anytime"
          },
          {
            "Option": "Pro plan",
            "How to get it": "$50/mo ($599 billed annually) or $63/mo billed over 12 months"
          },
          {
            "Option": "Topaz Studio",
            "How to get it": "Bundle: $69/mo, $49/mo with annual commitment, or $499/yr"
          },
          {
            "Option": "Free trial",
            "How to get it": "Not mentioned on the pages read; the FAQ states a 2-day refund window"
          },
          {
            "Option": "Release notes",
            "How to get it": "[Topaz Photo v1.8.3, 17 December 2026](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "Option": "Privacy page",
            "How to get it": "[Topaz Labs privacy page](https://www.topazlabs.com/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "None: proprietary software"
          }
        ],
        "note": "Version reviewed: Topaz Photo v1.8.3, released 17 December 2026. Prices are the USD figures on Topaz Labs' product page, read on 24 December 2026; according to Topaz's currency page all purchases are processed in US dollars and taxes may be added at checkout. The pricing page describes Personal as \"limited commercial use\" (organizations under $1 million USD annual revenue) and Pro as full commercial use, and the FAQ says one computer at a time unless you buy Pro. Confirm everything at checkout."
      },
      "setup": {
        "id": "setup",
        "title": "Getting Started: Setup Steps",
        "content": [
          "**The order follows the [Topaz quick start](https://docs.topazlabs.com/topaz-photo/quick-start).**"
        ],
        "numberedItems": [
          "Subscribe, sign in to your Topaz account and download the installer from My Apps.",
          "Run the installer and follow the install wizard.",
          "Open the app and log in; your browser opens for the sign-in.",
          "On first launch, choose whether Autopilot should apply enhancements automatically.",
          "Import one photo, check the suggested enhancement or add one, and adjust it in the Controls tab.",
          "Click Export Image, choose format and folder, then Save."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Topaz's documentation lists Windows 10 (build 19045 or later), Windows 11 or macOS 13 or later, at least 16 GB of RAM and, on Windows, a graphics card with 6 GB of video memory.**"
        ],
        "columns": [
          "Item",
          "What Topaz Labs says"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What Topaz Labs says": "Windows 10 (build 19045+) or 11; Intel or AMD CPU with AVX; NVIDIA, AMD or Intel Arc GPU with 6 GB VRAM"
          },
          {
            "Item": "Windows memory and disk",
            "What Topaz Labs says": "16 GB RAM minimum (24 GB for large upscales); 60 GB on C: plus 5 GB temp space"
          },
          {
            "Item": "Mac, Apple Silicon",
            "What Topaz Labs says": "macOS 13+, generative models need macOS 14+; 16 GB RAM minimum; 88 GB disk"
          },
          {
            "Item": "Mac, Intel",
            "What Topaz Labs says": "macOS 13, Intel CPU from 2016, 16 GB RAM, 4 GB VRAM (8 GB recommended), 88 GB disk"
          },
          {
            "Item": "Recommended",
            "What Topaz Labs says": "Windows 11, 24 GB RAM, 8 GB VRAM or more; Apple M-series Pro, Max or Ultra with 24 GB or more"
          },
          {
            "Item": "Local Wonder 4",
            "What Topaz Labs says": "Release post: NVIDIA or AMD GPU with 8 GB VRAM, or Apple Silicon with 16 GB RAM minimum"
          },
          {
            "Item": "Licence check",
            "What Topaz Labs says": "Monthly authentication; up to 1 month offline; internet for install, updates and cloud"
          }
        ],
        "note": "These figures come from Topaz Labs' documentation and a release post. The product-page FAQ names macOS 12 to 15, which differs from the documentation."
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "content": [
          "**Every item below comes from Topaz Labs' product page, documentation and release notes.**"
        ],
        "items": [
          "**Enhancement tools.** Denoise (including RAW Denoise and Denoise Max), Sharpen, Super Focus, Dust & Scratch, Remove Object, Spot Healing, Adjust Lighting, Balance Color, Recover Faces, Preserve Text and Grain.",
          "**Upscaling.** Standard, Standard Max, High Fidelity, Low Resolution, Graphics and Recover 3 upscale models, and the one-click Wonder models for low-resolution or damaged images.",
          "**Workflow.** Standalone app or plugin for Photoshop, Lightroom Classic, Capture One and Apple Photos; the docs list batch processing, but not for the generative enhancements.",
          "**Latest releases.** v1.8.3 (17 December 2026) fixes slow first use of Wonder on Apple M6 Macs and Wonder failing on AMD machines; v1.8.2 (19 November 2026) added a local version of Wonder 4."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Where the AI Runs",
        "content": [
          "**Topaz Labs offers two rendering modes: local rendering, described as \"Your files never leave your computer\", and optional cloud rendering on Topaz's servers.** The docs say most models render locally on a system that meets the recommended specifications; no chat assistant or language model is described."
        ],
        "columns": [
          "Item",
          "Where it runs, per Topaz Labs"
        ],
        "rows": [
          {
            "Item": "Local rendering",
            "Where it runs, per Topaz Labs": "Offered on the plans; \"unlimited local rendering\""
          },
          {
            "Item": "Cloud rendering",
            "Where it runs, per Topaz Labs": "Optional; \"unlimited\" for images, no credits needed"
          },
          {
            "Item": "Dust & Scratch, Super Focus",
            "Where it runs, per Topaz Labs": "Listed as able to use cloud processing"
          },
          {
            "Item": "Standard Max, Wonder",
            "Where it runs, per Topaz Labs": "Listed as able to use cloud; meant for small to medium images"
          },
          {
            "Item": "Recover Faces v3, Recover v3",
            "Where it runs, per Topaz Labs": "Named as cloud models in the Photo AI comparison"
          },
          {
            "Item": "Wonder 1",
            "Where it runs, per Topaz Labs": "Pricing page: cloud access on Personal, local access on Pro"
          },
          {
            "Item": "Wonder 4",
            "Where it runs, per Topaz Labs": "Pricing page: cloud access; release post: local version added"
          }
        ],
        "note": "These are Topaz Labs' own statements, and two of its pages differ on Wonder 4. Topaz does not publish the model weights. Studio plans include cloud video credits, which belong to Topaz Video and not to image rendering."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Topaz ships its own image models and renders most of them on your computer, per its docs; you cannot load your own language or image models according to the pages read.**",
          "The [v1.8.2 release post](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) added Wonder 4 Local. It asks for an NVIDIA or AMD card with 8 GB VRAM or an Apple Silicon Mac with 16 GB RAM, and advises against extremely large images for local renders."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": [
          "**Workflows described in the Topaz documentation:**"
        ],
        "items": [
          "RAW photos from Lightroom Classic: use File > Plug-in Extras > Process with Topaz Photo, then edit light and colour on the returned DNG ([guide](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)).",
          "JPEG or TIFF from Lightroom Classic: use Photo > Edit In > Topaz Photo and keep \"Edit a Copy\".",
          "Batches: select several files, then right-click for batch options and export them in one queue.",
          "Small or damaged scans: try a Wonder model, locally or with the optional cloud mode."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**From Topaz's [troubleshooting](https://docs.topazlabs.com/topaz-photo/troubleshooting) and [Lightroom plugin](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic) pages:**"
        ],
        "items": [
          "Sending RAW files through the external editor instead of the RAW plugin: RAW Denoise is then unavailable.",
          "Choosing \"Overwrite\" instead of \"Edit a Copy\" in Lightroom: Topaz warns it causes conflicts.",
          "Expecting the plugin to appear in a host that was open during installation: close it and rerun the installer.",
          "On a Mac, forgetting Full Disk Access for the host app when a plugin fails.",
          "Judging speed on the first install, which is slow because the models are installed locally."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**For local rendering, Topaz Labs' product page says \"Your files never leave your computer\"; cloud rendering instead moves the processing to Topaz's remote servers.** The Cloud Rendering documentation does not describe what is uploaded, how long it is kept or whether it is deleted, and points to the general privacy policy.",
          "Other data flows in the sources: the privacy page says Topaz collects account and contact information, device and usage data and information you give when buying or contacting support, and that it does not sell or share personal information for targeted advertising. The app authenticates monthly and needs an internet connection for installation, updates and cloud rendering, according to the documentation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the vendor's declarations, not audit results. Photos of identifiable people are personal data in many countries; check the rules that apply to you before sending them to any cloud service. This is not legal advice."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Photographers on Mac or Windows** who want denoising, sharpening, face recovery and upscaling in one app or inside Lightroom Classic or Photoshop, and accept a subscription.",
          "**Privacy-minded users** who want to keep rendering on their own machine, per Topaz Labs' local mode, and will avoid the optional cloud mode.",
          "**Users with weak hardware** who may prefer Topaz's optional cloud rendering and accept that those images go to Topaz's servers."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Points to Check Before Buying",
        "items": [
          "**Free trial.** The pages read mention none; the FAQ states a 2-day refund window.",
          "**Cloud image handling.** The pages read do not say how long cloud-rendered images are stored or whether they are used for training.",
          "**Wonder 4.** The pricing page lists it as cloud access, while the 19 November 2026 release post says a local version is available.",
          "**macOS support.** The documentation says macOS 13 or later; the product-page FAQ says macOS 12 to 15."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "content": [
          "These three reviewed tools are the nearest image-enhancement alternatives in the directory."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "AGPL-3.0; free per its maker",
            "Key difference": "Open-source desktop upscaler; upscaling only"
          },
          {
            "App": "[chaiNNer](/power-local-llm/chainner-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "GPL-3.0; free per its maker",
            "Key difference": "Node-based editor that chains upscaling and restoration steps; more technical"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Platforms": "Windows",
            "Price / license": "Perpetual licence / closed source",
            "Key difference": "Photo manager and RAW editor with local and cloud AI per ACDSee; Windows only"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Topaz Photo a local LLM?",
            "a": "No. The sources describe image-enhancement models for denoising, sharpening, upscaling and face recovery, and they name no chat feature or language model."
          },
          {
            "q": "Does Topaz Photo work offline?",
            "a": "Partly, according to Topaz Labs: local rendering is offered, but the app authenticates monthly and allows up to one month offline, and installation, updates and cloud rendering need an internet connection."
          },
          {
            "q": "Which Topaz Photo features use the cloud?",
            "a": "Topaz lists Dust & Scratch, Super Focus, Standard Max and Wonder as enhancements that can use cloud rendering, which is optional; its Photo AI comparison page also names Recover Faces v3 and Recover v3."
          },
          {
            "q": "What does Topaz Photo cost?",
            "a": "On Topaz's product page, Personal is $25 a month with an annual commitment, $199 a year or $39 a month without commitment, and Pro is $50 a month ($599 billed annually) or $63 a month. Topaz says cloud image rendering is unlimited on these plans and needs no credits."
          },
          {
            "q": "Is Topaz Photo the same as Photo AI?",
            "a": "No. According to Topaz, Photo AI is the discontinued predecessor (final version v4.0.4, perpetual licence) and Topaz Photo is the subscription app that includes its models plus newer ones."
          },
          {
            "q": "Does it work with Lightroom or Photoshop?",
            "a": "Yes, per Topaz: it runs as a plugin for Photoshop, Lightroom Classic, Capture One and Apple Photos, with Affinity Photos as a manual install, or as a standalone app."
          },
          {
            "q": "Can I try it first?",
            "a": "The pages read mention no free trial. The product-page FAQ says Topaz will give a full refund if you ask within 2 days of purchase."
          },
          {
            "q": "Is it still maintained?",
            "a": "Yes, by the evidence read: Topaz published v1.8.3 on 17 December 2026 and v1.8.2 on 19 November 2026, so no stale warning applies."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Topaz Photo is a strong fit for photographers who want one enhancement app that renders on their own computer, now including Wonder 4, and works as a plugin in common editors. It is closed source and subscription only with monthly licence checks, and the pages read do not say how cloud-rendered images are handled."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Topaz Photo product page](https://www.topazlabs.com/topaz-photo) — features, rendering modes, plans and prices, FAQ, checked 24 December 2026.",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — licensing, authentication, local and cloud models, checked 24 December 2026.",
          "[Topaz Photo cloud rendering](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — optional cloud mode and eligible enhancements, checked 24 December 2026.",
          "[Topaz Photo system requirements](https://docs.topazlabs.com/topaz-photo/system-requirements) — Windows and Mac minimums and recommendations, checked 24 December 2026.",
          "[Topaz Labs currency page](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — prices processed in US dollars, checked 24 December 2026.",
          "[Topaz Labs terms](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — company name and Dallas, Texas address, checked 24 December 2026.",
          "[Topaz Labs privacy page](https://www.topazlabs.com/privacy) — summary of data collected, checked 24 December 2026.",
          "[Topaz Photo v1.8.3 release post](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — released 17 December 2026.",
          "[Topaz Photo v1.8.2 release post](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — local Wonder 4, released 19 November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Upscayl Review](/power-local-llm/upscayl-review) — an open-source desktop AI image upscaler.",
          "[chaiNNer Review](/power-local-llm/chainner-review) — a node-based image editor for chaining AI upscaling and restoration.",
          "[ACDSee Photo Studio Ultimate Review](/power-local-llm/acdsee-photo-studio-ultimate-review) — a Windows photo manager with local and cloud AI features.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "originalSource": "https://www.topazlabs.com/topaz-photo",
    "nugget": {
      "angle": "Wonder 4 renders on your own computer",
      "fact": "Topaz Labs added a local version of Wonder 4 in v1.8.2 (19 November 2026); it needs an NVIDIA or AMD card with 8 GB VRAM or an Apple Silicon Mac with 16 GB RAM.",
      "sourceUrl": "https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899",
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
    "title": "Topaz Photo Rezension: Wonder 4 lokal, Preis und Specs",
    "seoTitle": "Topaz Photo Rezension: Wonder 4 lokal, Preis und Specs",
    "intro": "Topaz Photo ist ein nicht quelloffener KI-Fotoverbesserer von Topaz Labs für Mac und Windows, der nur im Abo erhältlich ist. Laut Topaz Labs kann er Bilder auf Ihrem eigenen Computer und wahlweise in der Cloud von Topaz rendern; er läuft eigenständig oder als Plug-in für Editoren wie Photoshop und Lightroom Classic. Diese Rezension gibt Produktseite, Dokumentation, Datenschutzseite und Release Notes des Herstellers so wieder, wie sie am 24. Dezember 2026 geprüft wurden; die neueste Version v1.8.3 erschien am 17. Dezember 2026.",
    "metaDescription": "Topaz Photo Rezension: Wonder 4 rendert laut Topaz jetzt auf eigener GPU oder Apple-Silicon-Mac. Abopreise, Systemanforderungen und Einrichtung.",
    "twitterDescription": "Topaz Photo Rezension: Seit v1.8.2 kann Wonder 4 laut Topaz Labs niedrig aufgelöste Fotos auf dem eigenen Computer restaurieren.",
    "audience": "Fotografinnen und Fotografen unter Mac oder Windows, die wissen möchten, welche Topaz-Photo-Werkzeuge laut Topaz Labs auf dem eigenen Computer rendern, welche die Cloud nutzen können und was das Abo umfasst.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Photo Rezension",
    "targetKeywords": [
      "topaz photo rezension",
      "topaz photo vs photo ai",
      "topaz photo lokales rendering",
      "topaz photo cloud rendering",
      "topaz photo systemanforderungen",
      "topaz photo abo preis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Photo kann Wonder 4, das Ein-Klick-Restaurierungsmodell für niedrig aufgelöste und beschädigte Fotos, auf Ihrem eigenen Computer ausführen: Topaz Labs hat die lokale Version in v1.8.2 ergänzt.** Die nicht quelloffene Abo-App für Mac und Windows rendert lokal („Your files never leave your computer“, laut Topaz) und optional in der Cloud.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Topaz Photo?",
        "answer": "Einen Blick ist es wert, wenn Sie Entrauschen, Schärfen, Gesichtswiederherstellung und Hochskalieren in einer App wollen, die auf dem eigenen Computer rendert: Laut Topaz bleiben Ihre Dateien beim lokalen Rendering auf Ihrem Gerät, und seit v1.8.2 läuft auch Wonder 4 lokal. Nötig ist ein Abo.",
        "bullets": [
          "Nicht quelloffen, nur im Abo: Personal ab 25 $ im Monat bei jährlicher Bindung, laut Preisseite des Herstellers; eine kostenlose Testversion wird auf den gelesenen Seiten nicht erwähnt.",
          "Mac (Apple Silicon und Intel) und Windows, auch Snapdragon-Builds; eigenständige App oder Plug-in.",
          "Topaz Photo löst das eingestellte Photo AI ab; Topaz Studio ist das Paket, das es enthält.",
          "Die Lizenz wird monatlich geprüft; Topaz nennt bis zu einen Monat Offline-Nutzung.",
          "Neueste Version v1.8.3 vom 17. Dezember 2026."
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
        "label": "Was ist Topaz Photo?",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo, Photo AI und Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Erste Schritte: Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Wichtige Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Wo die KI läuft",
        "anchor": "ai-features"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
        "label": "Vor dem Kauf prüfen",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen und Konkurrenz",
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
            "text": "Topaz Photo ist eine kostenpflichtige, nicht quelloffene Mac- und Windows-App zum Schärfen, Entrauschen, Hochskalieren und Wiederherstellen von Gesichtern in Fotos, die laut Topaz Labs auf Ihrem eigenen Computer oder wahlweise in der Cloud von Topaz rendern kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie auf einem Mac oder Windows-PC, öffnen Ihre Fotos darin oder in einem Host wie Lightroom Classic und wählen ein KI-Werkzeug; laut Topaz rendern die meisten Modelle auf Ihrem Rechner, einige generative wie Wonder lassen sich auch an die Server von Topaz schicken."
          }
        ],
        "items": [
          "Pflege: Die neueste Version v1.8.3 ist auf den 17. Dezember 2026 datiert, sieben Tage vor dieser Rezension; eine Veraltet-Warnung gilt daher nicht.",
          "Hersteller: Topaz Labs Inc. in Dallas, Texas, laut den Nutzungsbedingungen.",
          "Umfang: Bildverbesserung, kein Chat- oder Sprachmodell-Assistent; Topaz Video und Topaz Gigapixel sind eigene Produkte.",
          "Lizenz: nur Abo; laut Topaz endet der Zugang, wenn das Abo ausläuft, und die App prüft die Lizenz monatlich.",
          "Cloud: optional; beim lokalen Rendern bleiben die Dateien laut Topaz Labs auf Ihrem Computer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf Website, Dokumentation, Datenschutzseite und Release Notes von Topaz Labs, geprüft am 24. Dezember 2026. PromptQuorum hat die App nicht installiert; Bildqualität, Geschwindigkeit und tatsächliches Netzwerkverhalten wurden daher nicht bewertet."
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "Was ist Topaz Photo?",
        "content": [
          "**Topaz Photo ist die Desktop-App von Topaz Labs zur Fotoverbesserung: eine Sammlung von KI-Werkzeugen zum Entrauschen, Schärfen, Wiederherstellen der Schärfe, Wiederherstellen von Gesichtern, Anpassen von Licht und Farbe, Entfernen von Staub und Objekten und Hochskalieren.** Laut Produktseite läuft sie auf Mac und Windows, eigenständig oder als Plug-in für Photoshop, Lightroom Classic, Capture One und Apple Fotos, bei Affinity Photos per manueller Installation. Topaz beschreibt sie als letzten Schritt vor dem fertigen Bild und sagt, die Modelle seien mit Millionen von Bildern trainiert.",
          "Herausgeber ist laut Nutzungsbedingungen die Topaz Labs Inc., 5100 Belt Line Rd, Dallas, Texas. Topaz Labs verkauft außerdem Topaz Video und Topaz Gigapixel als eigene Desktop-Apps sowie Web- und Mobil-Apps; diese Rezension behandelt nur Topaz Photo."
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo, Photo AI und Topaz Studio",
        "content": [
          "**Auf den Seiten von Topaz Labs tauchen drei Namen auf: Topaz Photo ist die aktuelle App, Photo AI ihr eingestellter Vorgänger und Topaz Studio ein Paket.**"
        ],
        "items": [
          "**Topaz Photo.** Die aktuelle App, im Abo verkauft. Laut Topaz enthält sie alle Photo-AI-Modelle plus neuere wie Denoise Max und die Wonder-Modelle.",
          "**Photo AI.** Die Dokumentation von Topaz nennt es eingestellt: Die letzte Version ist v4.0.4, es war eine an die gekaufte Version gebundene Dauerlizenz und erhält keine Modell-Updates. Laut derselben Seite bleibt es nutzbar, wenn es Ihren Bedarf deckt.",
          "**Topaz Studio.** Das Paket aus Topaz Video, Topaz Photo, Topaz Gigapixel, Topaz for Mobile und Topaz for Web, das laut Preisseite auch monatliche Cloud-Video-Credits enthält."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Topaz Photo ist ein Installer-Download für Mac und Windows; zur Nutzung brauchen Sie ein aktives Abo.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "Option": "Download",
            "So erhalten Sie es": "[Download-Seite von Topaz](https://www.topazlabs.com/downloads): Apple Silicon, Intel-Mac, Windows, Snapdragon"
          },
          {
            "Option": "Tarif Personal",
            "So erhalten Sie es": "25 $/Monat bei Jahresbindung, 199 $/Jahr oder 39 $/Monat, monatlich kündbar"
          },
          {
            "Option": "Tarif Pro",
            "So erhalten Sie es": "50 $/Monat (599 $ jährlich abgerechnet) oder 63 $/Monat über 12 Monate"
          },
          {
            "Option": "Topaz Studio",
            "So erhalten Sie es": "Paket: 69 $/Monat, 49 $/Monat bei Jahresbindung oder 499 $/Jahr"
          },
          {
            "Option": "Kostenlose Testversion",
            "So erhalten Sie es": "Auf den gelesenen Seiten nicht erwähnt; die FAQ nennt 2 Tage Rückgaberecht"
          },
          {
            "Option": "Release Notes",
            "So erhalten Sie es": "[Topaz Photo v1.8.3, 17. Dezember 2026](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "Option": "Datenschutzseite",
            "So erhalten Sie es": "[Datenschutzseite von Topaz Labs](https://www.topazlabs.com/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "Keiner: proprietäre Software"
          }
        ],
        "note": "Geprüfte Version: Topaz Photo v1.8.3, veröffentlicht am 17. Dezember 2026. Die Preise sind die US-Dollar-Angaben auf der Produktseite von Topaz Labs, gelesen am 24. Dezember 2026; laut der Währungsseite von Topaz werden alle Käufe in US-Dollar abgewickelt, und an der Kasse können Steuern hinzukommen. Die Preisseite beschreibt Personal als „limited commercial use“ (Organisationen unter 1 Million US-Dollar Jahresumsatz) und Pro als vollständige gewerbliche Nutzung, und die FAQ nennt einen Computer gleichzeitig, außer Sie kaufen Pro. Prüfen Sie alles an der Kasse."
      },
      "setup": {
        "id": "setup",
        "title": "Erste Schritte: Einrichtung",
        "content": [
          "**Die Reihenfolge folgt dem [Quick Start von Topaz](https://docs.topazlabs.com/topaz-photo/quick-start).**"
        ],
        "numberedItems": [
          "Abonnieren, im Topaz-Konto anmelden und den Installer unter My Apps herunterladen.",
          "Installer starten und dem Assistenten folgen.",
          "App öffnen und anmelden; dafür öffnet sich der Browser.",
          "Beim ersten Start wählen, ob Autopilot Verbesserungen automatisch anwenden soll.",
          "Ein Foto importieren, den Vorschlag prüfen oder eine Verbesserung hinzufügen und im Tab Controls anpassen.",
          "Auf Export Image klicken, Format und Ordner wählen, dann Save."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Dokumentation von Topaz nennt Windows 10 (Build 19045 oder höher) oder Windows 11 beziehungsweise macOS 13 oder neuer, mindestens 16 GB RAM und unter Windows eine Grafikkarte mit 6 GB Videospeicher.**"
        ],
        "columns": [
          "Punkt",
          "Was Topaz Labs sagt"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Was Topaz Labs sagt": "Windows 10 (Build 19045+) oder 11; Intel- oder AMD-CPU mit AVX; NVIDIA-, AMD- oder Intel-Arc-GPU mit 6 GB VRAM"
          },
          {
            "Punkt": "Windows: Speicher und Platte",
            "Was Topaz Labs sagt": "Mindestens 16 GB RAM (24 GB für große Hochskalierungen); 60 GB auf C: plus 5 GB temporär"
          },
          {
            "Punkt": "Mac, Apple Silicon",
            "Was Topaz Labs sagt": "macOS 13+, generative Modelle brauchen macOS 14+; mindestens 16 GB RAM; 88 GB Platte"
          },
          {
            "Punkt": "Mac, Intel",
            "Was Topaz Labs sagt": "macOS 13, Intel-CPU ab 2016, 16 GB RAM, 4 GB VRAM (empfohlen 8 GB), 88 GB Platte"
          },
          {
            "Punkt": "Empfohlen",
            "Was Topaz Labs sagt": "Windows 11, 24 GB RAM, 8 GB VRAM oder mehr; Apple M-Serie Pro, Max oder Ultra mit 24 GB oder mehr"
          },
          {
            "Punkt": "Wonder 4 lokal",
            "Was Topaz Labs sagt": "Release-Beitrag: NVIDIA- oder AMD-GPU mit 8 GB VRAM oder Apple Silicon mit mindestens 16 GB RAM"
          },
          {
            "Punkt": "Lizenzprüfung",
            "Was Topaz Labs sagt": "Monatliche Authentifizierung; bis zu 1 Monat offline; Internet für Installation, Updates und Cloud"
          }
        ],
        "note": "Diese Angaben stammen aus der Dokumentation von Topaz Labs und einem Release-Beitrag. Die FAQ der Produktseite nennt macOS 12 bis 15, was von der Dokumentation abweicht."
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "content": [
          "**Alle folgenden Punkte stammen von Produktseite, Dokumentation und Release Notes von Topaz Labs.**"
        ],
        "items": [
          "**Verbesserungswerkzeuge.** Denoise (auch RAW Denoise und Denoise Max), Sharpen, Super Focus, Dust & Scratch, Remove Object, Spot Healing, Adjust Lighting, Balance Color, Recover Faces, Preserve Text und Grain.",
          "**Hochskalierung.** Die Upscale-Modelle Standard, Standard Max, High Fidelity, Low Resolution, Graphics und Recover 3 sowie die Wonder-Modelle mit einem Klick für niedrig aufgelöste oder beschädigte Bilder.",
          "**Arbeitsablauf.** Eigenständige App oder Plug-in für Photoshop, Lightroom Classic, Capture One und Apple Fotos; die Dokumentation führt Stapelverarbeitung auf, aber nicht für die generativen Verbesserungen.",
          "**Neueste Versionen.** v1.8.3 (17. Dezember 2026) behebt eine lange erste Nutzung von Wonder auf Macs mit Apple M6 und das Scheitern von Wonder auf AMD-Rechnern; v1.8.2 (19. November 2026) brachte eine lokale Version von Wonder 4."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Wo die KI läuft",
        "content": [
          "**Topaz Labs bietet zwei Rendering-Modi: lokales Rendering, beschrieben als „Your files never leave your computer“, und optionales Cloud-Rendering auf den Servern von Topaz.** Laut Dokumentation rendern die meisten Modelle lokal, wenn das System die empfohlenen Spezifikationen erfüllt; ein Chat-Assistent oder Sprachmodell wird nicht beschrieben."
        ],
        "columns": [
          "Punkt",
          "Wo es läuft, laut Topaz Labs"
        ],
        "rows": [
          {
            "Punkt": "Lokales Rendering",
            "Wo es läuft, laut Topaz Labs": "In den Tarifen angeboten; „unlimited local rendering“"
          },
          {
            "Punkt": "Cloud-Rendering",
            "Wo es läuft, laut Topaz Labs": "Optional; für Bilder „unlimited“, keine Credits nötig"
          },
          {
            "Punkt": "Dust & Scratch, Super Focus",
            "Wo es läuft, laut Topaz Labs": "Als cloudfähig aufgeführt"
          },
          {
            "Punkt": "Standard Max, Wonder",
            "Wo es läuft, laut Topaz Labs": "Als cloudfähig aufgeführt; für kleine bis mittlere Bilder gedacht"
          },
          {
            "Punkt": "Recover Faces v3, Recover v3",
            "Wo es läuft, laut Topaz Labs": "Im Photo-AI-Vergleich als Cloud-Modelle genannt"
          },
          {
            "Punkt": "Wonder 1",
            "Wo es läuft, laut Topaz Labs": "Preisseite: Cloud-Zugang bei Personal, lokaler Zugang bei Pro"
          },
          {
            "Punkt": "Wonder 4",
            "Wo es läuft, laut Topaz Labs": "Preisseite: Cloud-Zugang; Release-Beitrag: lokale Version ergänzt"
          }
        ],
        "note": "Das sind die eigenen Aussagen von Topaz Labs, und zwei seiner Seiten weichen bei Wonder 4 voneinander ab. Topaz veröffentlicht die Modellgewichte nicht. Studio-Tarife enthalten Cloud-Video-Credits, die zu Topaz Video gehören und nicht zum Bild-Rendering."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Topaz liefert eigene Bildmodelle und rendert laut Dokumentation die meisten davon auf Ihrem Computer; eigene Sprach- oder Bildmodelle zu laden, sehen die gelesenen Seiten nicht vor.**",
          "Der [Beitrag zu v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) ergänzte Wonder 4 Local. Verlangt werden eine NVIDIA- oder AMD-Karte mit 8 GB VRAM oder ein Apple-Silicon-Mac mit 16 GB RAM; von extrem großen Bildern wird beim lokalen Rendern abgeraten."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Abläufe aus der Topaz-Dokumentation:**"
        ],
        "items": [
          "RAW-Fotos aus Lightroom Classic: Datei > Zusatzmodul-Optionen (Plug-in Extras) > Process with Topaz Photo nutzen und Licht und Farbe am zurückgegebenen DNG bearbeiten ([Anleitung](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)).",
          "JPEG oder TIFF aus Lightroom Classic: Photo > Edit In > Topaz Photo wählen und „Edit a Copy“ beibehalten.",
          "Stapel: mehrere Dateien markieren, per Rechtsklick die Stapeloptionen öffnen und in einer Warteschlange exportieren.",
          "Kleine oder beschädigte Scans: ein Wonder-Modell probieren, lokal oder im optionalen Cloud-Modus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Aus den Seiten zur [Fehlerbehebung](https://docs.topazlabs.com/topaz-photo/troubleshooting) und zum [Lightroom-Plug-in](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic):**"
        ],
        "items": [
          "RAW-Dateien über den externen Editor statt über das RAW-Plug-in senden: RAW Denoise fehlt dann.",
          "In Lightroom „Overwrite“ statt „Edit a Copy“ wählen: Topaz warnt vor Konflikten.",
          "Das Plug-in in einem Programm erwarten, das bei der Installation offen war: schließen und Installer erneut starten.",
          "Auf dem Mac bei Plug-in-Problemen den Festplattenvollzugriff der Host-App vergessen.",
          "Das Tempo an der Erstinstallation messen, die langsam ist, weil die Modelle lokal installiert werden."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Für lokales Rendering sagt die Produktseite von Topaz Labs „Your files never leave your computer“; Cloud-Rendering verlagert die Verarbeitung dagegen auf die Remote-Server von Topaz.** Die Dokumentation zum Cloud-Rendering beschreibt nicht, was hochgeladen wird, wie lange es gespeichert wird oder ob es gelöscht wird, und verweist auf die allgemeine Datenschutzerklärung.",
          "Weitere Datenflüsse in den Quellen: Die Datenschutzseite sagt, dass Topaz Konto- und Kontaktdaten, Geräte- und Nutzungsdaten sowie Angaben beim Kauf oder beim Kontakt mit dem Support erhebt und personenbezogene Daten nicht für gezielte Werbung verkauft oder weitergibt. Die App authentifiziert sich laut Dokumentation monatlich und braucht für Installation, Updates und Cloud-Rendering eine Internetverbindung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Herstellerangaben, keine Prüfergebnisse. Fotos erkennbarer Personen sind in vielen Ländern personenbezogene Daten; prüfen Sie die für Sie geltenden Regeln, bevor Sie sie an einen Cloud-Dienst senden. Das ist keine Rechtsberatung."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Fotografen unter Mac oder Windows**, die Entrauschen, Schärfen, Gesichtswiederherstellung und Hochskalierung in einer App oder in Lightroom Classic und Photoshop wollen und ein Abo akzeptieren.",
          "**Datenschutzbewusste Nutzer**, die das Rendering auf dem eigenen Rechner halten wollen, laut dem lokalen Modus von Topaz Labs, und den optionalen Cloud-Modus meiden.",
          "**Nutzer mit schwächerer Hardware**, die das optionale Cloud-Rendering von Topaz bevorzugen und akzeptieren, dass diese Bilder an die Server von Topaz gehen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Vor dem Kauf prüfen",
        "items": [
          "**Kostenlose Testversion.** Die gelesenen Seiten erwähnen keine; die FAQ nennt 2 Tage Rückgaberecht.",
          "**Umgang mit Cloud-Bildern.** Die gelesenen Seiten sagen nicht, wie lange in der Cloud gerenderte Bilder gespeichert werden oder ob sie für Training verwendet werden.",
          "**Wonder 4.** Die Preisseite führt es als Cloud-Zugang auf, während der Release-Beitrag vom 19. November 2026 eine lokale Version nennt.",
          "**macOS-Unterstützung.** Die Dokumentation nennt macOS 13 oder neuer; die FAQ der Produktseite nennt macOS 12 bis 15."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen und Konkurrenz",
        "content": [
          "Diese drei besprochenen Werkzeuge sind die nächsten Alternativen zur Bildverbesserung im Verzeichnis."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "AGPL-3.0; laut Hersteller kostenlos",
            "Hauptunterschied": "Quelloffener Desktop-Upscaler; nur Hochskalierung"
          },
          {
            "App": "[chaiNNer](/de/power-local-llm/chainner-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "GPL-3.0; laut Hersteller kostenlos",
            "Hauptunterschied": "Knotenbasierter Editor, der Hochskalierungs- und Restaurierungsschritte verkettet; technischer"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/de/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Dauerlizenz / nicht quelloffen",
            "Hauptunterschied": "Foto-Manager und RAW-Editor mit lokaler und Cloud-KI laut ACDSee; nur Windows"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Topaz Photo ein lokales LLM?",
            "a": "Nein. Die Quellen beschreiben Bildverbesserungsmodelle für Entrauschen, Schärfen, Hochskalierung und Gesichtswiederherstellung und nennen weder eine Chat-Funktion noch ein Sprachmodell."
          },
          {
            "q": "Funktioniert Topaz Photo offline?",
            "a": "Teilweise, laut Topaz Labs: Lokales Rendering wird angeboten, die App authentifiziert sich aber monatlich und erlaubt bis zu einen Monat offline, und Installation, Updates und Cloud-Rendering brauchen eine Internetverbindung."
          },
          {
            "q": "Welche Funktionen von Topaz Photo nutzen die Cloud?",
            "a": "Topaz nennt Dust & Scratch, Super Focus, Standard Max und Wonder als Verbesserungen, die das optionale Cloud-Rendering nutzen können; die Vergleichsseite zu Photo AI nennt außerdem Recover Faces v3 und Recover v3."
          },
          {
            "q": "Was kostet Topaz Photo?",
            "a": "Auf der Produktseite von Topaz kostet Personal 25 $ im Monat bei Jahresbindung, 199 $ im Jahr oder 39 $ im Monat ohne Bindung, und Pro kostet 50 $ im Monat (599 $ jährlich abgerechnet) oder 63 $ im Monat. Laut Topaz ist Cloud-Rendering von Bildern in diesen Tarifen unbegrenzt und braucht keine Credits."
          },
          {
            "q": "Ist Topaz Photo dasselbe wie Photo AI?",
            "a": "Nein. Laut Topaz ist Photo AI der eingestellte Vorgänger (letzte Version v4.0.4, Dauerlizenz), und Topaz Photo ist die Abo-App, die dessen Modelle plus neuere enthält."
          },
          {
            "q": "Funktioniert es mit Lightroom oder Photoshop?",
            "a": "Ja, laut Topaz: Es läuft als Plug-in für Photoshop, Lightroom Classic, Capture One und Apple Fotos, bei Affinity Photos per manueller Installation, oder als eigenständige App."
          },
          {
            "q": "Kann ich es vorher testen?",
            "a": "Die gelesenen Seiten erwähnen keine kostenlose Testversion. Die FAQ der Produktseite sagt, Topaz erstatte den vollen Preis, wenn Sie innerhalb von 2 Tagen nach dem Kauf darum bitten."
          },
          {
            "q": "Wird es noch gepflegt?",
            "a": "Ja, nach den gelesenen Belegen: Topaz hat v1.8.3 am 17. Dezember 2026 und v1.8.2 am 19. November 2026 veröffentlicht; eine Veraltet-Warnung gilt daher nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Topaz Photo passt gut zu Fotografen, die eine Verbesserungs-App wollen, die auf dem eigenen Computer rendert, jetzt auch mit Wonder 4, und als Plug-in in gängigen Editoren läuft. Sie ist nicht quelloffen, nur im Abo mit monatlicher Lizenzprüfung erhältlich, und die gelesenen Seiten sagen nicht, wie in der Cloud gerenderte Bilder behandelt werden."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite von Topaz Photo](https://www.topazlabs.com/topaz-photo) — Funktionen, Rendering-Modi, Tarife und Preise, FAQ, geprüft am 24. Dezember 2026.",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — Lizenzierung, Authentifizierung, lokale und Cloud-Modelle, geprüft am 24. Dezember 2026.",
          "[Cloud-Rendering in Topaz Photo](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — optionaler Cloud-Modus und infrage kommende Verbesserungen, geprüft am 24. Dezember 2026.",
          "[Systemanforderungen von Topaz Photo](https://docs.topazlabs.com/topaz-photo/system-requirements) — Mindest- und empfohlene Anforderungen für Windows und Mac, geprüft am 24. Dezember 2026.",
          "[Währungsseite von Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — Preise werden in US-Dollar abgewickelt, geprüft am 24. Dezember 2026.",
          "[Nutzungsbedingungen von Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — Firmenname und Adresse in Dallas, Texas, geprüft am 24. Dezember 2026.",
          "[Datenschutzseite von Topaz Labs](https://www.topazlabs.com/privacy) — Zusammenfassung der erhobenen Daten, geprüft am 24. Dezember 2026.",
          "[Release-Beitrag Topaz Photo v1.8.3](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — veröffentlicht am 17. Dezember 2026.",
          "[Release-Beitrag Topaz Photo v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — lokales Wonder 4, veröffentlicht am 19. November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Upscayl-Rezension](/de/power-local-llm/upscayl-review) — ein quelloffener KI-Bild-Upscaler für den Desktop.",
          "[chaiNNer-Rezension](/de/power-local-llm/chainner-review) — ein knotenbasierter Bildeditor, der KI-Hochskalierung und Restaurierung verkettet.",
          "[ACDSee-Photo-Studio-Ultimate-Rezension](/de/power-local-llm/acdsee-photo-studio-ultimate-review) — ein Windows-Foto-Manager mit lokalen und Cloud-KI-Funktionen.",
          "[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Reseña de Topaz Photo: Wonder 4 local, precio y requisitos",
    "seoTitle": "Reseña de Topaz Photo: Wonder 4 local, precio y requisitos",
    "intro": "Topaz Photo es un mejorador de fotos con IA de Topaz Labs para Mac y Windows, de código cerrado y disponible solo por suscripción. Según Topaz Labs, puede renderizar las imágenes en tu propio ordenador y, de forma opcional, en la nube de Topaz, y funciona de forma independiente o como plugin para editores como Photoshop y Lightroom Classic. Esta reseña refleja la página de producto, la documentación, la página de privacidad y las notas de versión del fabricante tal como se comprobaron el 24 de diciembre de 2026; la versión más reciente, v1.8.3, se publicó el 17 de diciembre de 2026.",
    "metaDescription": "Reseña de Topaz Photo: según Topaz, Wonder 4 ya procesa en tu propia GPU o en un Mac con Apple Silicon. Suscripción, requisitos e instalación paso a paso.",
    "twitterDescription": "Reseña de Topaz Photo: desde la v1.8.2, Wonder 4 puede restaurar fotos de baja resolución en tu ordenador, según Topaz Labs.",
    "audience": "Fotógrafos con Mac o Windows que quieren saber qué herramientas de Topaz Photo renderizan en su propio ordenador según Topaz Labs, cuáles pueden usar su nube y qué implica la suscripción.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Topaz Photo",
    "targetKeywords": [
      "reseña topaz photo",
      "topaz photo vs photo ai",
      "topaz photo renderizado local",
      "topaz photo renderizado en la nube",
      "requisitos del sistema topaz photo",
      "precio suscripción topaz photo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Photo puede ejecutar Wonder 4, su modelo de restauración en un clic para fotos de baja resolución o dañadas, en tu propio ordenador: Topaz Labs añadió la versión local en la v1.8.2.** Es una app de código cerrado y por suscripción para Mac y Windows, con renderizado local («Your files never leave your computer», según Topaz) y un modo opcional en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena Topaz Photo?",
        "answer": "Merece una prueba si quieres reducción de ruido, nitidez, recuperación de rostros y ampliación en una sola app que procesa en tu ordenador: según Topaz, el renderizado local deja tus archivos en tu equipo, y desde la v1.8.2 Wonder 4 también es local. Requiere suscripción.",
        "bullets": [
          "Código cerrado y solo por suscripción: Personal desde 25 $ al mes con compromiso anual, según los precios del fabricante; las páginas leídas no mencionan una prueba gratuita.",
          "Mac (Apple Silicon e Intel) y Windows, incluidas compilaciones para Snapdragon; app independiente o plugin.",
          "Topaz Photo sustituye a Photo AI, ya descontinuado; Topaz Studio es el paquete que lo incluye.",
          "La licencia se comprueba cada mes; Topaz indica hasta un mes de uso sin conexión.",
          "Última versión v1.8.3, del 17 de diciembre de 2026."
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
        "label": "¿Qué es Topaz Photo?",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo, Photo AI y Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Primeros pasos: instalación",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones principales",
        "anchor": "key-features"
      },
      {
        "label": "Dónde se ejecuta la IA",
        "anchor": "ai-features"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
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
        "label": "Qué revisar antes de comprar",
        "anchor": "who-should-not-use"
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
            "text": "Topaz Photo es una app de pago y de código cerrado para Mac y Windows, solo por suscripción, que sirve para dar nitidez, reducir ruido, ampliar y recuperar rostros en fotos y que, según Topaz Labs, puede renderizar en tu propio ordenador o, de forma opcional, en su nube."
          },
          {
            "type": "plain-terms",
            "text": "La instalas en un Mac o en un PC con Windows, abres tus fotos en ella o en un editor anfitrión como Lightroom Classic y eliges una herramienta de IA; según Topaz, la mayoría de los modelos se renderizan en tu equipo, mientras que algunos generativos, como Wonder, también pueden enviarse a los servidores de Topaz."
          }
        ],
        "items": [
          "Mantenimiento: la versión más reciente, v1.8.3, es del 17 de diciembre de 2026, siete días antes de esta reseña, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Fabricante: Topaz Labs Inc., de Dallas (Texas), según su página de términos.",
          "Alcance: mejora de imágenes, no un asistente de chat ni de modelos de lenguaje; Topaz Video y Topaz Gigapixel son productos aparte.",
          "Licencia: solo por suscripción; según Topaz, el acceso se detiene si la suscripción caduca y la app comprueba la licencia cada mes.",
          "Nube: opcional; en el renderizado local tus archivos se quedan en tu equipo, según Topaz Labs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el sitio web, la documentación, la página de privacidad y las notas de versión de Topaz Labs, comprobados el 24 de diciembre de 2026. PromptQuorum no ha instalado la app, así que no se evalúan la calidad de imagen, la velocidad ni el comportamiento real de la red."
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "¿Qué es Topaz Photo?",
        "content": [
          "**Topaz Photo es la app de escritorio de Topaz Labs para mejorar fotos: un conjunto de herramientas de IA para reducir ruido, dar nitidez, recuperar el enfoque, recuperar rostros, ajustar luz y color, quitar polvo y objetos, y ampliar.** Según la página de producto, funciona en Mac y Windows, de forma independiente o como plugin para Photoshop, Lightroom Classic, Capture One y Apple Fotos, con Affinity Photos mediante instalación manual. Topaz la describe como el último paso antes de dar una imagen por terminada y dice que los modelos se entrenaron con millones de imágenes.",
          "El editor es Topaz Labs Inc., 5100 Belt Line Rd, Dallas (Texas), según su página de términos. Topaz Labs también vende Topaz Video y Topaz Gigapixel como apps de escritorio aparte, además de apps web y móviles; esta reseña cubre solo Topaz Photo."
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo, Photo AI y Topaz Studio",
        "content": [
          "**En las páginas de Topaz Labs aparecen tres nombres: Topaz Photo es la app actual, Photo AI es su predecesor descontinuado y Topaz Studio es un paquete.**"
        ],
        "items": [
          "**Topaz Photo.** La app actual, vendida por suscripción. Según Topaz, incluye todos los modelos de Photo AI más otros más nuevos, como Denoise Max y los modelos Wonder.",
          "**Photo AI.** La documentación de Topaz lo llama descontinuado: la última versión es la v4.0.4, era una licencia perpetua ligada a la versión comprada y no recibe actualizaciones de modelos. Según la misma página, sigue siendo utilizable si cubre tus necesidades.",
          "**Topaz Studio.** El paquete de Topaz Video, Topaz Photo, Topaz Gigapixel, Topaz for Mobile y Topaz for Web, que según la página de precios incluye además créditos mensuales de vídeo en la nube."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Topaz Photo es una descarga con instalador para Mac y Windows; necesitas una suscripción activa para usarla.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "Opción": "Descarga",
            "Cómo conseguirlo": "[Página de descargas de Topaz](https://www.topazlabs.com/downloads): Apple Silicon, Mac Intel, Windows, Snapdragon"
          },
          {
            "Opción": "Plan Personal",
            "Cómo conseguirlo": "25 $/mes con compromiso anual, 199 $/año o 39 $/mes cancelable"
          },
          {
            "Opción": "Plan Pro",
            "Cómo conseguirlo": "50 $/mes (599 $ facturados al año) o 63 $/mes durante 12 meses"
          },
          {
            "Opción": "Topaz Studio",
            "Cómo conseguirlo": "Paquete: 69 $/mes, 49 $/mes con compromiso anual o 499 $/año"
          },
          {
            "Opción": "Prueba gratuita",
            "Cómo conseguirlo": "No se menciona en las páginas leídas; la FAQ indica 2 días para reembolso"
          },
          {
            "Opción": "Notas de versión",
            "Cómo conseguirlo": "[Topaz Photo v1.8.3, 17 de diciembre de 2026](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "Opción": "Página de privacidad",
            "Cómo conseguirlo": "[Página de privacidad de Topaz Labs](https://www.topazlabs.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "Ninguno: software propietario"
          }
        ],
        "note": "Versión revisada: Topaz Photo v1.8.3, publicada el 17 de diciembre de 2026. Los precios son las cifras en dólares de la página de producto de Topaz Labs, leídas el 24 de diciembre de 2026; según la página de moneda de Topaz, todas las compras se procesan en dólares estadounidenses y en el pago pueden añadirse impuestos. La página de precios describe Personal como «limited commercial use» (organizaciones con menos de 1 millón de dólares de ingresos anuales) y Pro como uso comercial completo, y la FAQ indica un ordenador a la vez salvo que compres Pro. Confirma todo al pagar."
      },
      "setup": {
        "id": "setup",
        "title": "Primeros pasos: instalación",
        "content": [
          "**El orden sigue la [guía rápida de Topaz](https://docs.topazlabs.com/topaz-photo/quick-start).**"
        ],
        "numberedItems": [
          "Suscríbete, entra en tu cuenta de Topaz y descarga el instalador desde My Apps.",
          "Ejecuta el instalador y sigue el asistente.",
          "Abre la app e inicia sesión; se abre el navegador para identificarte.",
          "En el primer arranque, elige si Autopilot aplica las mejoras automáticamente.",
          "Importa una foto, revisa la sugerencia o añade una mejora y ajústala en la pestaña Controls.",
          "Pulsa Export Image, elige formato y carpeta y después Save."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**La documentación de Topaz indica Windows 10 (compilación 19045 o posterior), Windows 11 o macOS 13 o posterior, al menos 16 GB de RAM y, en Windows, una tarjeta gráfica con 6 GB de memoria de vídeo.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dice Topaz Labs"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Lo que dice Topaz Labs": "Windows 10 (compilación 19045+) u 11; CPU Intel o AMD con AVX; GPU NVIDIA, AMD o Intel Arc con 6 GB de VRAM"
          },
          {
            "Elemento": "Windows: memoria y disco",
            "Lo que dice Topaz Labs": "Mínimo 16 GB de RAM (24 GB para ampliaciones grandes); 60 GB en C: más 5 GB temporales"
          },
          {
            "Elemento": "Mac, Apple Silicon",
            "Lo que dice Topaz Labs": "macOS 13+, los modelos generativos requieren macOS 14+; mínimo 16 GB de RAM; 88 GB de disco"
          },
          {
            "Elemento": "Mac, Intel",
            "Lo que dice Topaz Labs": "macOS 13, CPU Intel de 2016 o posterior, 16 GB de RAM, 4 GB de VRAM (8 GB recomendados), 88 GB de disco"
          },
          {
            "Elemento": "Recomendado",
            "Lo que dice Topaz Labs": "Windows 11, 24 GB de RAM, 8 GB de VRAM o más; Apple serie M Pro, Max o Ultra con 24 GB o más"
          },
          {
            "Elemento": "Wonder 4 local",
            "Lo que dice Topaz Labs": "Publicación de versión: GPU NVIDIA o AMD con 8 GB de VRAM, o Apple Silicon con mínimo 16 GB de RAM"
          },
          {
            "Elemento": "Comprobación de licencia",
            "Lo que dice Topaz Labs": "Autenticación mensual; hasta 1 mes sin conexión; internet para instalar, actualizar y usar la nube"
          }
        ],
        "note": "Estas cifras proceden de la documentación de Topaz Labs y de una publicación de versión. La FAQ de la página de producto indica macOS 12 a 15, lo que difiere de la documentación."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "content": [
          "**Todo lo que sigue procede de la página de producto, la documentación y las notas de versión de Topaz Labs.**"
        ],
        "items": [
          "**Herramientas de mejora.** Denoise (incluidos RAW Denoise y Denoise Max), Sharpen, Super Focus, Dust & Scratch, Remove Object, Spot Healing, Adjust Lighting, Balance Color, Recover Faces, Preserve Text y Grain.",
          "**Ampliación.** Los modelos de Upscale Standard, Standard Max, High Fidelity, Low Resolution, Graphics y Recover 3, y los modelos Wonder de un clic para imágenes de baja resolución o dañadas.",
          "**Flujo de trabajo.** App independiente o plugin para Photoshop, Lightroom Classic, Capture One y Apple Fotos; la documentación enumera el procesamiento por lotes, pero no para las mejoras generativas.",
          "**Últimas versiones.** La v1.8.3 (17 de diciembre de 2026) corrige el retraso en el primer uso de Wonder en Macs con Apple M6 y el fallo de Wonder en equipos AMD; la v1.8.2 (19 de noviembre de 2026) añadió una versión local de Wonder 4."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Dónde se ejecuta la IA",
        "content": [
          "**Topaz Labs ofrece dos modos de renderizado: el renderizado local, descrito como «Your files never leave your computer», y el renderizado opcional en la nube, en los servidores de Topaz.** Según la documentación, la mayoría de los modelos se renderizan localmente en un sistema que cumpla las especificaciones recomendadas; no se describe ningún asistente de chat ni modelo de lenguaje."
        ],
        "columns": [
          "Elemento",
          "Dónde se ejecuta, según Topaz Labs"
        ],
        "rows": [
          {
            "Elemento": "Renderizado local",
            "Dónde se ejecuta, según Topaz Labs": "Ofrecido en los planes; «unlimited local rendering»"
          },
          {
            "Elemento": "Renderizado en la nube",
            "Dónde se ejecuta, según Topaz Labs": "Opcional; «unlimited» para imágenes, sin créditos"
          },
          {
            "Elemento": "Dust & Scratch, Super Focus",
            "Dónde se ejecuta, según Topaz Labs": "Listados como compatibles con la nube"
          },
          {
            "Elemento": "Standard Max, Wonder",
            "Dónde se ejecuta, según Topaz Labs": "Listados como compatibles con la nube; para imágenes pequeñas o medianas"
          },
          {
            "Elemento": "Recover Faces v3, Recover v3",
            "Dónde se ejecuta, según Topaz Labs": "Citados como modelos en la nube en la comparación con Photo AI"
          },
          {
            "Elemento": "Wonder 1",
            "Dónde se ejecuta, según Topaz Labs": "Página de precios: acceso en la nube con Personal, acceso local con Pro"
          },
          {
            "Elemento": "Wonder 4",
            "Dónde se ejecuta, según Topaz Labs": "Página de precios: acceso en la nube; publicación de versión: se añadió versión local"
          }
        ],
        "note": "Son afirmaciones del propio Topaz Labs, y dos de sus páginas difieren sobre Wonder 4. Topaz no publica los pesos de los modelos. Los planes Studio incluyen créditos de vídeo en la nube, que pertenecen a Topaz Video y no al renderizado de imágenes."
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Topaz trae sus propios modelos de imagen y, según su documentación, procesa la mayoría en tu ordenador; las páginas leídas no prevén cargar modelos propios.**",
          "La [publicación de la v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) añadió Wonder 4 Local. Pide una tarjeta NVIDIA o AMD con 8 GB de VRAM o un Mac con Apple Silicon y 16 GB de RAM, y desaconseja imágenes muy grandes en local."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": [
          "**Flujos de trabajo descritos en la documentación de Topaz:**"
        ],
        "items": [
          "Fotos RAW desde Lightroom Classic: File > Plug-in Extras > Process with Topaz Photo y luego ajusta luz y color en el DNG devuelto ([guía](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)).",
          "JPEG o TIFF desde Lightroom Classic: Photo > Edit In > Topaz Photo, manteniendo «Edit a Copy».",
          "Lotes: selecciona varios archivos, abre las opciones con el botón derecho y expórtalos en una cola.",
          "Escaneos pequeños o dañados: prueba un modelo Wonder, en local o con el modo opcional en la nube."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**De las páginas de [solución de problemas](https://docs.topazlabs.com/topaz-photo/troubleshooting) y del [plugin de Lightroom](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic):**"
        ],
        "items": [
          "Enviar RAW por el editor externo en vez del plugin RAW: se pierde RAW Denoise.",
          "Elegir «Overwrite» en vez de «Edit a Copy» en Lightroom: Topaz avisa de conflictos.",
          "Buscar el plugin en un programa que estaba abierto al instalar: ciérralo y repite el instalador.",
          "En Mac, olvidar el acceso total al disco para la app anfitriona cuando falla un plugin.",
          "Juzgar la velocidad por la primera instalación, lenta porque los modelos se instalan en local."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Para el renderizado local, la página de producto de Topaz Labs dice «Your files never leave your computer»; el renderizado en la nube, en cambio, traslada el procesamiento a los servidores remotos de Topaz.** La documentación del renderizado en la nube no describe qué se sube, cuánto tiempo se conserva ni si se elimina, y remite a la política de privacidad general.",
          "Otros flujos de datos en las fuentes: la página de privacidad dice que Topaz recopila datos de cuenta y contacto, datos del dispositivo y de uso, e información que das al comprar o contactar con soporte, y que no vende ni comparte información personal para publicidad dirigida. Según la documentación, la app se autentica cada mes y necesita conexión a internet para la instalación, las actualizaciones y el renderizado en la nube."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante, no resultados de una auditoría. Las fotos de personas identificables son datos personales en muchos países; consulta las normas que te afecten antes de enviarlas a un servicio en la nube. Esto no es asesoramiento jurídico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Fotógrafos con Mac o Windows** que quieren reducción de ruido, nitidez, recuperación de rostros y ampliación en una sola app o dentro de Lightroom Classic y Photoshop, y aceptan una suscripción.",
          "**Usuarios preocupados por la privacidad** que quieren mantener el renderizado en su propio equipo, según el modo local de Topaz Labs, y evitar el modo opcional en la nube.",
          "**Usuarios con hardware modesto** que pueden preferir el renderizado opcional en la nube de Topaz y aceptan que esas imágenes vayan a sus servidores."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Qué revisar antes de comprar",
        "items": [
          "**Prueba gratuita.** Las páginas leídas no mencionan ninguna; la FAQ indica 2 días para reembolso.",
          "**Tratamiento de imágenes en la nube.** Las páginas leídas no dicen cuánto tiempo se conservan las imágenes renderizadas en la nube ni si se usan para entrenamiento.",
          "**Wonder 4.** La página de precios lo lista como acceso en la nube, mientras que la publicación de versión del 19 de noviembre de 2026 dice que hay una versión local.",
          "**Compatibilidad con macOS.** La documentación indica macOS 13 o posterior; la FAQ de la página de producto indica macOS 12 a 15."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "content": [
          "Estas tres herramientas reseñadas son las alternativas de mejora de imágenes más cercanas del directorio."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "AGPL-3.0; gratis según su desarrollador",
            "Diferencia clave": "Ampliador de escritorio de código abierto; solo amplía"
          },
          {
            "App": "[chaiNNer](/es/power-local-llm/chainner-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "GPL-3.0; gratis según su desarrollador",
            "Diferencia clave": "Editor por nodos que encadena pasos de ampliación y restauración; más técnico"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/es/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plataformas": "Windows",
            "Precio / licencia": "Licencia perpetua / código cerrado",
            "Diferencia clave": "Gestor de fotos y editor RAW con IA local y en la nube según ACDSee; solo Windows"
          }
        ],
        "note": "Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es Topaz Photo un LLM local?",
            "a": "No. Las fuentes describen modelos de mejora de imágenes para reducir ruido, dar nitidez, ampliar y recuperar rostros, y no citan ninguna función de chat ni modelo de lenguaje."
          },
          {
            "q": "¿Funciona Topaz Photo sin conexión?",
            "a": "En parte, según Topaz Labs: ofrece renderizado local, pero la app se autentica cada mes y admite hasta un mes sin conexión, y la instalación, las actualizaciones y el renderizado en la nube necesitan internet."
          },
          {
            "q": "¿Qué funciones de Topaz Photo usan la nube?",
            "a": "Topaz cita Dust & Scratch, Super Focus, Standard Max y Wonder como mejoras que pueden usar el renderizado opcional en la nube; su página de comparación con Photo AI también nombra Recover Faces v3 y Recover v3."
          },
          {
            "q": "¿Cuánto cuesta Topaz Photo?",
            "a": "En la página de producto de Topaz, Personal cuesta 25 $ al mes con compromiso anual, 199 $ al año o 39 $ al mes sin compromiso, y Pro cuesta 50 $ al mes (599 $ facturados al año) o 63 $ al mes. Según Topaz, el renderizado de imágenes en la nube es ilimitado en estos planes y no requiere créditos."
          },
          {
            "q": "¿Es Topaz Photo lo mismo que Photo AI?",
            "a": "No. Según Topaz, Photo AI es el predecesor descontinuado (última versión v4.0.4, licencia perpetua) y Topaz Photo es la app por suscripción que incluye sus modelos y otros más nuevos."
          },
          {
            "q": "¿Funciona con Lightroom o Photoshop?",
            "a": "Sí, según Topaz: funciona como plugin para Photoshop, Lightroom Classic, Capture One y Apple Fotos, con Affinity Photos mediante instalación manual, o como app independiente."
          },
          {
            "q": "¿Puedo probarlo antes?",
            "a": "Las páginas leídas no mencionan una prueba gratuita. La FAQ de la página de producto dice que Topaz reembolsa el importe completo si lo pides en los 2 días siguientes a la compra."
          },
          {
            "q": "¿Sigue recibiendo mantenimiento?",
            "a": "Sí, según las pruebas leídas: Topaz publicó la v1.8.3 el 17 de diciembre de 2026 y la v1.8.2 el 19 de noviembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Topaz Photo encaja bien con fotógrafos que quieren una sola app de mejora que procese en su ordenador, ahora también con Wonder 4, y funcione como plugin en editores habituales. Es de código cerrado, solo por suscripción con comprobación mensual de la licencia, y las páginas leídas no dicen cómo se tratan las imágenes procesadas en la nube."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de producto de Topaz Photo](https://www.topazlabs.com/topaz-photo) — funciones, modos de renderizado, planes y precios, FAQ, comprobada el 24 de diciembre de 2026.",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — licencias, autenticación, modelos locales y en la nube, comprobada el 24 de diciembre de 2026.",
          "[Renderizado en la nube de Topaz Photo](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — modo opcional en la nube y mejoras compatibles, comprobada el 24 de diciembre de 2026.",
          "[Requisitos del sistema de Topaz Photo](https://docs.topazlabs.com/topaz-photo/system-requirements) — mínimos y recomendaciones para Windows y Mac, comprobada el 24 de diciembre de 2026.",
          "[Página de moneda de Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — precios procesados en dólares estadounidenses, comprobada el 24 de diciembre de 2026.",
          "[Términos de Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — nombre de la empresa y dirección en Dallas (Texas), comprobados el 24 de diciembre de 2026.",
          "[Página de privacidad de Topaz Labs](https://www.topazlabs.com/privacy) — resumen de los datos recopilados, comprobada el 24 de diciembre de 2026.",
          "[Publicación de la versión v1.8.3 de Topaz Photo](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — publicada el 17 de diciembre de 2026.",
          "[Publicación de la versión v1.8.2 de Topaz Photo](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — Wonder 4 local, publicada el 19 de noviembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Upscayl](/es/power-local-llm/upscayl-review) — un ampliador de imágenes con IA de escritorio y código abierto.",
          "[Reseña de chaiNNer](/es/power-local-llm/chainner-review) — un editor de imágenes por nodos que encadena ampliación con IA y restauración.",
          "[Reseña de ACDSee Photo Studio Ultimate](/es/power-local-llm/acdsee-photo-studio-ultimate-review) — un gestor de fotos para Windows con funciones de IA locales y en la nube.",
          "[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Topaz Photo Review : Wonder 4 en local, prix, config",
    "seoTitle": "Topaz Photo Review : Wonder 4 en local, prix, config",
    "intro": "Topaz Photo est un logiciel d’amélioration de photos par IA de Topaz Labs pour Mac et Windows, à code fermé et vendu uniquement par abonnement. Selon Topaz Labs, il peut effectuer le rendu des images sur votre propre ordinateur et, en option, dans le cloud de Topaz, et il fonctionne seul ou comme plug-in d’éditeurs tels que Photoshop et Lightroom Classic. Cet article reflète la page produit, la documentation, la page de confidentialité et les notes de version de l’éditeur telles qu’elles ont été consultées le 24 décembre 2026 ; la version la plus récente, v1.8.3, a été publiée le 17 décembre 2026.",
    "metaDescription": "Test de Topaz Photo : Wonder 4 calcule désormais sur votre GPU ou un Mac Apple Silicon, selon Topaz. Abonnements, configuration requise et installation.",
    "twitterDescription": "Test de Topaz Photo : depuis la v1.8.2, Wonder 4 peut restaurer des photos en basse résolution sur votre ordinateur, selon Topaz Labs.",
    "audience": "Photographes sous Mac ou Windows qui veulent savoir quels outils de Topaz Photo effectuent leur rendu sur leur propre ordinateur selon Topaz Labs, lesquels peuvent utiliser son cloud et ce qu’implique l’abonnement.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test de Topaz Photo",
    "targetKeywords": [
      "test topaz photo",
      "topaz photo vs photo ai",
      "topaz photo rendu local",
      "topaz photo rendu cloud",
      "topaz photo configuration requise",
      "topaz photo prix abonnement"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Photo peut exécuter Wonder 4, son modèle de restauration en un clic pour les photos floues ou abîmées, sur votre propre ordinateur : Topaz Labs a ajouté la version locale dans la v1.8.2.** C’est un logiciel à code fermé, sur abonnement, pour Mac et Windows, avec rendu local (« Your files never leave your computer », selon Topaz) et un mode cloud facultatif.",
    "quickAnswerTop": {
      "fr": {
        "question": "Topaz Photo vaut-il le coup ?",
        "answer": "Il mérite un essai si vous voulez débruitage, netteté, visages et agrandissement dans une seule application qui calcule sur votre ordinateur : selon Topaz, le rendu local garde vos fichiers chez vous, et depuis la v1.8.2 Wonder 4 fonctionne aussi en local. Un abonnement est nécessaire.",
        "bullets": [
          "Code fermé, abonnement uniquement : Personal à partir de 25 $ par mois avec engagement annuel, d’après les tarifs de l’éditeur ; aucun essai gratuit n’est mentionné dans les pages consultées.",
          "Mac (Apple Silicon et Intel) et Windows, y compris les versions Snapdragon ; application autonome ou plug-in.",
          "Topaz Photo remplace Photo AI, abandonné ; Topaz Studio est le pack qui l’inclut.",
          "La licence est vérifiée chaque mois ; Topaz indique jusqu’à un mois d’utilisation hors ligne.",
          "Dernière version v1.8.3, datée du 17 décembre 2026."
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
        "label": "Qu’est-ce que Topaz Photo ?",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo, Photo AI et Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Premiers pas : installation",
        "anchor": "setup"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions principales",
        "anchor": "key-features"
      },
      {
        "label": "Où s’exécute l’IA",
        "anchor": "ai-features"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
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
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
      },
      {
        "label": "Points à vérifier avant d’acheter",
        "anchor": "who-should-not-use"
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
            "text": "Topaz Photo est une application payante à code fermé pour Mac et Windows, uniquement sur abonnement, qui sert à accentuer, débruiter, agrandir et restaurer les visages dans les photos et qui, selon Topaz Labs, peut effectuer le rendu sur votre propre ordinateur ou, en option, dans son cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez sur un Mac ou un PC Windows, ouvrez vos photos dedans ou dans un hôte de plug-in comme Lightroom Classic et choisissez un outil d’IA ; selon Topaz, la plupart des modèles s’exécutent sur votre machine, tandis que quelques modèles génératifs comme Wonder peuvent aussi être envoyés aux serveurs de Topaz."
          }
        ],
        "items": [
          "Maintenance : la version la plus récente, v1.8.3, date du 17 décembre 2026, sept jours avant cet article ; aucun avertissement de projet abandonné ne s’applique.",
          "Éditeur : Topaz Labs Inc., à Dallas (Texas), d’après ses conditions d’utilisation.",
          "Périmètre : amélioration d’images, pas un assistant de chat ni de modèle de langage ; Topaz Video et Topaz Gigapixel sont des produits distincts.",
          "Licence : abonnement uniquement ; selon Topaz, l’accès s’arrête quand l’abonnement expire et l’application vérifie la licence chaque mois.",
          "Cloud : facultatif ; en rendu local, vos fichiers restent sur votre ordinateur, selon Topaz Labs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet article s’appuie sur le site, la documentation, la page de confidentialité et les notes de version de Topaz Labs, consultés le 24 décembre 2026. PromptQuorum n’a pas installé l’application : la qualité d’image, la vitesse et le comportement réel du réseau ne sont donc pas évalués."
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "Qu’est-ce que Topaz Photo ?",
        "content": [
          "**Topaz Photo est l’application de bureau de Topaz Labs pour améliorer les photos : un ensemble d’outils d’IA pour débruiter, accentuer, rétablir la netteté, restaurer les visages, ajuster la lumière et les couleurs, retirer poussières et objets, et agrandir.** D’après la page produit, elle fonctionne sur Mac et Windows, seule ou comme plug-in pour Photoshop, Lightroom Classic, Capture One et Apple Photos, avec Affinity Photos en installation manuelle. Topaz la présente comme la dernière étape avant de considérer une image comme terminée et affirme que les modèles ont été entraînés sur des millions d’images.",
          "L’éditeur est Topaz Labs Inc., 5100 Belt Line Rd, Dallas (Texas), d’après ses conditions d’utilisation. Topaz Labs vend aussi Topaz Video et Topaz Gigapixel comme applications de bureau distinctes, ainsi que des applications web et mobiles ; cet article ne couvre que Topaz Photo."
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo, Photo AI et Topaz Studio",
        "content": [
          "**Trois noms figurent sur les pages de Topaz Labs : Topaz Photo est l’application actuelle, Photo AI son prédécesseur abandonné et Topaz Studio un pack.**"
        ],
        "items": [
          "**Topaz Photo.** L’application actuelle, vendue sur abonnement. Selon Topaz, elle inclut tous les modèles de Photo AI ainsi que des modèles plus récents comme Denoise Max et les modèles Wonder.",
          "**Photo AI.** La documentation de Topaz le déclare abandonné : la dernière version est la v4.0.4, c’était une licence perpétuelle liée à la version achetée et il ne reçoit plus de mises à jour de modèles. Selon la même page, il reste utilisable s’il répond à vos besoins.",
          "**Topaz Studio.** Le pack regroupant Topaz Video, Topaz Photo, Topaz Gigapixel, Topaz for Mobile et Topaz for Web, qui inclut aussi, d’après la page des tarifs, des crédits vidéo cloud mensuels."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Topaz Photo se télécharge sous forme d’installateur pour Mac et Windows ; un abonnement actif est nécessaire pour l’utiliser.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "Option": "Téléchargement",
            "Comment l’obtenir": "[Page de téléchargement de Topaz](https://www.topazlabs.com/downloads) : Apple Silicon, Mac Intel, Windows, Snapdragon"
          },
          {
            "Option": "Offre Personal",
            "Comment l’obtenir": "25 $/mois avec engagement annuel, 199 $/an ou 39 $/mois résiliable"
          },
          {
            "Option": "Offre Pro",
            "Comment l’obtenir": "50 $/mois (599 $ facturés annuellement) ou 63 $/mois sur 12 mois"
          },
          {
            "Option": "Topaz Studio",
            "Comment l’obtenir": "Pack : 69 $/mois, 49 $/mois avec engagement annuel ou 499 $/an"
          },
          {
            "Option": "Essai gratuit",
            "Comment l’obtenir": "Non mentionné dans les pages consultées ; la FAQ cite 2 jours pour un remboursement"
          },
          {
            "Option": "Notes de version",
            "Comment l’obtenir": "[Topaz Photo v1.8.3, 17 décembre 2026](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "Option": "Page de confidentialité",
            "Comment l’obtenir": "[Page de confidentialité de Topaz Labs](https://www.topazlabs.com/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "Aucun : logiciel propriétaire"
          }
        ],
        "note": "Version testée : Topaz Photo v1.8.3, publiée le 17 décembre 2026. Les prix sont les montants en dollars de la page produit de Topaz Labs, consultée le 24 décembre 2026 ; selon la page sur la devise de Topaz, tous les achats sont traités en dollars américains et des taxes peuvent s’ajouter au paiement. La page des tarifs décrit Personal comme « limited commercial use » (organisations de moins d’un million de dollars de chiffre d’affaires annuel) et Pro comme un usage commercial complet, et la FAQ indique un ordinateur à la fois sauf achat de Pro. Vérifiez tout au moment du paiement."
      },
      "setup": {
        "id": "setup",
        "title": "Premiers pas : installation",
        "content": [
          "**L’ordre suit le [guide de démarrage de Topaz](https://docs.topazlabs.com/topaz-photo/quick-start).**"
        ],
        "numberedItems": [
          "Abonnez-vous, connectez-vous à votre compte Topaz et téléchargez l’installeur dans My Apps.",
          "Lancez l’installeur et suivez l’assistant.",
          "Ouvrez l’application et connectez-vous ; le navigateur s’ouvre pour l’identification.",
          "Au premier lancement, choisissez si Autopilot applique les améliorations automatiquement.",
          "Importez une photo, vérifiez la suggestion ou ajoutez une amélioration, puis réglez-la dans l’onglet Controls.",
          "Cliquez sur Export Image, choisissez le format et le dossier, puis Save."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**La documentation de Topaz indique Windows 10 (build 19045 ou ultérieur), Windows 11 ou macOS 13 ou ultérieur, au moins 16 Go de RAM et, sous Windows, une carte graphique avec 6 Go de mémoire vidéo.**"
        ],
        "columns": [
          "Élément",
          "Ce que dit Topaz Labs"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Ce que dit Topaz Labs": "Windows 10 (build 19045+) ou 11 ; CPU Intel ou AMD avec AVX ; GPU NVIDIA, AMD ou Intel Arc avec 6 Go de VRAM"
          },
          {
            "Élément": "Windows : mémoire et disque",
            "Ce que dit Topaz Labs": "Minimum 16 Go de RAM (24 Go pour les grands agrandissements) ; 60 Go sur C: plus 5 Go temporaires"
          },
          {
            "Élément": "Mac, Apple Silicon",
            "Ce que dit Topaz Labs": "macOS 13+, les modèles génératifs exigent macOS 14+ ; minimum 16 Go de RAM ; 88 Go de disque"
          },
          {
            "Élément": "Mac, Intel",
            "Ce que dit Topaz Labs": "macOS 13, CPU Intel de 2016 ou plus récent, 16 Go de RAM, 4 Go de VRAM (8 Go recommandés), 88 Go de disque"
          },
          {
            "Élément": "Recommandé",
            "Ce que dit Topaz Labs": "Windows 11, 24 Go de RAM, 8 Go de VRAM ou plus ; Apple série M Pro, Max ou Ultra avec 24 Go ou plus"
          },
          {
            "Élément": "Wonder 4 local",
            "Ce que dit Topaz Labs": "Message de version : GPU NVIDIA ou AMD avec 8 Go de VRAM, ou Apple Silicon avec 16 Go de RAM minimum"
          },
          {
            "Élément": "Vérification de licence",
            "Ce que dit Topaz Labs": "Authentification mensuelle ; jusqu’à 1 mois hors ligne ; internet pour l’installation, les mises à jour et le cloud"
          }
        ],
        "note": "Ces chiffres proviennent de la documentation de Topaz Labs et d’un message de version. La FAQ de la page produit mentionne macOS 12 à 15, ce qui diffère de la documentation."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "content": [
          "**Tout ce qui suit provient de la page produit, de la documentation et des notes de version de Topaz Labs.**"
        ],
        "items": [
          "**Outils d’amélioration.** Denoise (dont RAW Denoise et Denoise Max), Sharpen, Super Focus, Dust & Scratch, Remove Object, Spot Healing, Adjust Lighting, Balance Color, Recover Faces, Preserve Text et Grain.",
          "**Agrandissement.** Les modèles Upscale Standard, Standard Max, High Fidelity, Low Resolution, Graphics et Recover 3, ainsi que les modèles Wonder en un clic pour les images de faible résolution ou abîmées.",
          "**Flux de travail.** Application autonome ou plug-in pour Photoshop, Lightroom Classic, Capture One et Apple Photos ; la documentation mentionne le traitement par lots, mais pas pour les améliorations génératives.",
          "**Dernières versions.** La v1.8.3 (17 décembre 2026) corrige la lenteur du premier usage de Wonder sur les Mac Apple M6 et l’échec de Wonder sur les machines AMD ; la v1.8.2 (19 novembre 2026) a ajouté une version locale de Wonder 4."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Où s’exécute l’IA",
        "content": [
          "**Topaz Labs propose deux modes de rendu : le rendu local, décrit par « Your files never leave your computer », et le rendu cloud facultatif sur les serveurs de Topaz.** Selon la documentation, la plupart des modèles s’exécutent en local sur un système conforme aux spécifications recommandées ; aucun assistant de chat ni modèle de langage n’est décrit."
        ],
        "columns": [
          "Élément",
          "Où il s’exécute, selon Topaz Labs"
        ],
        "rows": [
          {
            "Élément": "Rendu local",
            "Où il s’exécute, selon Topaz Labs": "Proposé dans les offres ; « unlimited local rendering »"
          },
          {
            "Élément": "Rendu cloud",
            "Où il s’exécute, selon Topaz Labs": "Facultatif ; « unlimited » pour les images, sans crédits"
          },
          {
            "Élément": "Dust & Scratch, Super Focus",
            "Où il s’exécute, selon Topaz Labs": "Listés comme compatibles avec le cloud"
          },
          {
            "Élément": "Standard Max, Wonder",
            "Où il s’exécute, selon Topaz Labs": "Listés comme compatibles cloud ; prévus pour images petites à moyennes"
          },
          {
            "Élément": "Recover Faces v3, Recover v3",
            "Où il s’exécute, selon Topaz Labs": "Cités comme modèles cloud dans la comparaison avec Photo AI"
          },
          {
            "Élément": "Wonder 1",
            "Où il s’exécute, selon Topaz Labs": "Page des tarifs : accès cloud avec Personal, accès local avec Pro"
          },
          {
            "Élément": "Wonder 4",
            "Où il s’exécute, selon Topaz Labs": "Page des tarifs : accès cloud ; message de version : version locale ajoutée"
          }
        ],
        "note": "Ce sont les déclarations de Topaz Labs lui-même, et deux de ses pages divergent sur Wonder 4. Topaz ne publie pas les poids des modèles. Les offres Studio incluent des crédits vidéo cloud, qui concernent Topaz Video et non le rendu d’images."
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "content": [
          "**Topaz fournit ses propres modèles d’image et, selon sa documentation, en calcule la plupart sur votre ordinateur ; les pages consultées ne prévoient pas de charger vos propres modèles.**",
          "L’[annonce de la v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) a ajouté Wonder 4 Local. Il faut une carte NVIDIA ou AMD avec 8 GB de VRAM ou un Mac Apple Silicon avec 16 GB de RAM, et les images très grandes sont déconseillées en local."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": [
          "**Flux de travail décrits par la documentation Topaz :**"
        ],
        "items": [
          "Photos RAW depuis Lightroom Classic : File > Plug-in Extras > Process with Topaz Photo, puis lumière et couleurs sur le DNG renvoyé ([guide](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)).",
          "JPEG ou TIFF depuis Lightroom Classic : Photo > Edit In > Topaz Photo en gardant « Edit a Copy ».",
          "Lots : sélectionnez plusieurs fichiers, ouvrez les options par clic droit et exportez-les dans une file.",
          "Petits scans ou scans abîmés : essayez un modèle Wonder, en local ou avec le mode cloud facultatif."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**D’après les pages [dépannage](https://docs.topazlabs.com/topaz-photo/troubleshooting) et [plug-in Lightroom](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic) :**"
        ],
        "items": [
          "Envoyer des RAW par l’éditeur externe au lieu du plug-in RAW : RAW Denoise n’est alors plus disponible.",
          "Choisir « Overwrite » au lieu de « Edit a Copy » dans Lightroom : Topaz prévient que cela crée des conflits.",
          "Chercher le plug-in dans un logiciel ouvert pendant l’installation : fermez-le et relancez l’installeur.",
          "Sur Mac, oublier l’accès complet au disque pour l’application hôte quand un plug-in échoue.",
          "Juger la vitesse à la première installation, lente parce que les modèles s’installent en local."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Pour le rendu local, la page produit de Topaz Labs dit « Your files never leave your computer » ; le rendu cloud déplace en revanche le traitement vers les serveurs distants de Topaz.** La documentation du rendu cloud ne décrit pas ce qui est envoyé, combien de temps cela est conservé ni si c’est supprimé, et renvoie à la politique de confidentialité générale.",
          "Autres flux de données dans les sources : la page de confidentialité indique que Topaz collecte des informations de compte et de contact, des données d’appareil et d’utilisation, ainsi que les informations fournies lors d’un achat ou d’un contact avec le support, et qu’elle ne vend ni ne partage les informations personnelles à des fins de publicité ciblée. Selon la documentation, l’application s’authentifie chaque mois et nécessite une connexion internet pour l’installation, les mises à jour et le rendu cloud."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit. Les photos de personnes identifiables sont des données personnelles dans de nombreux pays ; vérifiez les règles qui vous concernent avant de les envoyer à un service cloud. Ceci ne constitue pas un conseil juridique."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Photographes sous Mac ou Windows** qui veulent débruitage, accentuation, restauration des visages et agrandissement dans une seule application ou dans Lightroom Classic et Photoshop, et qui acceptent un abonnement.",
          "**Utilisateurs soucieux de leur vie privée** qui veulent garder le rendu sur leur propre machine, d’après le mode local de Topaz Labs, et éviter le mode cloud facultatif.",
          "**Utilisateurs dont le matériel est limité** qui peuvent préférer le rendu cloud facultatif de Topaz et acceptent que ces images partent vers ses serveurs."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Points à vérifier avant d’acheter",
        "items": [
          "**Essai gratuit.** Les pages consultées n’en mentionnent aucun ; la FAQ cite 2 jours pour un remboursement.",
          "**Traitement des images dans le cloud.** Les pages consultées ne disent pas combien de temps les images rendues dans le cloud sont conservées ni si elles servent à l’entraînement.",
          "**Wonder 4.** La page des tarifs le liste en accès cloud, alors que le message de version du 19 novembre 2026 annonce une version locale.",
          "**Prise en charge de macOS.** La documentation indique macOS 13 ou ultérieur ; la FAQ de la page produit indique macOS 12 à 15."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "content": [
          "Ces trois outils présentés sont les alternatives d’amélioration d’images les plus proches de l’annuaire."
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "AGPL-3.0 ; gratuit selon son éditeur",
            "Différence clé": "Agrandisseur de bureau open source ; agrandissement uniquement"
          },
          {
            "Application": "[chaiNNer](/fr/power-local-llm/chainner-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "GPL-3.0 ; gratuit selon son éditeur",
            "Différence clé": "Éditeur à nœuds qui enchaîne agrandissement et restauration ; plus technique"
          },
          {
            "Application": "[ACDSee Photo Studio Ultimate](/fr/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Licence perpétuelle / code fermé",
            "Différence clé": "Gestionnaire de photos et éditeur RAW avec IA locale et cloud selon ACDSee ; Windows uniquement"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Topaz Photo est-il un LLM local ?",
            "a": "Non. Les sources décrivent des modèles d’amélioration d’images pour le débruitage, l’accentuation, l’agrandissement et la restauration des visages, et ne citent aucune fonction de chat ni modèle de langage."
          },
          {
            "q": "Topaz Photo fonctionne-t-il hors ligne ?",
            "a": "En partie, selon Topaz Labs : le rendu local est proposé, mais l’application s’authentifie chaque mois et autorise jusqu’à un mois hors ligne, et l’installation, les mises à jour et le rendu cloud exigent une connexion internet."
          },
          {
            "q": "Quelles fonctions de Topaz Photo utilisent le cloud ?",
            "a": "Topaz cite Dust & Scratch, Super Focus, Standard Max et Wonder comme améliorations pouvant utiliser le rendu cloud facultatif ; sa page de comparaison avec Photo AI nomme aussi Recover Faces v3 et Recover v3."
          },
          {
            "q": "Combien coûte Topaz Photo ?",
            "a": "Sur la page produit de Topaz, Personal coûte 25 $ par mois avec engagement annuel, 199 $ par an ou 39 $ par mois sans engagement, et Pro coûte 50 $ par mois (599 $ facturés annuellement) ou 63 $ par mois. Selon Topaz, le rendu cloud des images est illimité dans ces offres et ne demande aucun crédit."
          },
          {
            "q": "Topaz Photo est-il identique à Photo AI ?",
            "a": "Non. Selon Topaz, Photo AI est le prédécesseur abandonné (dernière version v4.0.4, licence perpétuelle) et Topaz Photo est l’application par abonnement qui inclut ses modèles et d’autres plus récents."
          },
          {
            "q": "Fonctionne-t-il avec Lightroom ou Photoshop ?",
            "a": "Oui, selon Topaz : il fonctionne comme plug-in pour Photoshop, Lightroom Classic, Capture One et Apple Photos, avec Affinity Photos en installation manuelle, ou comme application autonome."
          },
          {
            "q": "Puis-je l’essayer d’abord ?",
            "a": "Les pages consultées ne mentionnent aucun essai gratuit. La FAQ de la page produit indique que Topaz rembourse intégralement si vous le demandez dans les 2 jours suivant l’achat."
          },
          {
            "q": "Est-il toujours maintenu ?",
            "a": "Oui, d’après les éléments consultés : Topaz a publié la v1.8.3 le 17 décembre 2026 et la v1.8.2 le 19 novembre 2026 ; aucun avertissement de projet abandonné ne s’applique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Topaz Photo convient bien aux photographes qui veulent une seule application d’amélioration calculant sur leur ordinateur, Wonder 4 compris, et utilisable en plug-in dans les éditeurs courants. Il est à code fermé, sur abonnement avec vérification mensuelle de la licence, et les pages consultées ne disent pas comment les images rendues dans le cloud sont traitées."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit de Topaz Photo](https://www.topazlabs.com/topaz-photo) — fonctions, modes de rendu, offres et prix, FAQ, consultée le 24 décembre 2026.",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — licences, authentification, modèles locaux et cloud, consultée le 24 décembre 2026.",
          "[Rendu cloud de Topaz Photo](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — mode cloud facultatif et améliorations concernées, consultée le 24 décembre 2026.",
          "[Configuration requise de Topaz Photo](https://docs.topazlabs.com/topaz-photo/system-requirements) — minimums et recommandations pour Windows et Mac, consultée le 24 décembre 2026.",
          "[Page sur la devise de Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — prix traités en dollars américains, consultée le 24 décembre 2026.",
          "[Conditions d’utilisation de Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — nom de la société et adresse à Dallas (Texas), consultées le 24 décembre 2026.",
          "[Page de confidentialité de Topaz Labs](https://www.topazlabs.com/privacy) — résumé des données collectées, consultée le 24 décembre 2026.",
          "[Message de version Topaz Photo v1.8.3](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — publiée le 17 décembre 2026.",
          "[Message de version Topaz Photo v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — Wonder 4 local, publiée le 19 novembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Upscayl](/fr/power-local-llm/upscayl-review) — un agrandisseur d’images par IA open source pour le bureau.",
          "[Test de chaiNNer](/fr/power-local-llm/chainner-review) — un éditeur d’images à nœuds qui enchaîne agrandissement par IA et restauration.",
          "[Test d’ACDSee Photo Studio Ultimate](/fr/power-local-llm/acdsee-photo-studio-ultimate-review) — un gestionnaire de photos pour Windows avec des fonctions d’IA locales et cloud.",
          "[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Topaz Photoレビュー：Wonder 4がローカル対応に",
    "seoTitle": "Topaz Photoレビュー：Wonder 4がローカル対応に",
    "intro": "Topaz Photoは、Topaz Labsが提供するMacとWindows向けのクローズドソースのAI写真補正ソフトで、サブスクリプションのみで販売されています。Topaz Labsによれば、画像はお使いのコンピューター上で、またはオプションでTopazのクラウド上でレンダリングでき、単体でも、PhotoshopやLightroom Classicなどのエディターのプラグインとしても動作します。このレビューは、2026年12月24日に確認したメーカーの製品ページ、ドキュメント、プライバシーページ、リリースノートに基づいています。最新版のv1.8.3は2026年12月17日に公開されました。",
    "metaDescription": "Topaz Photoレビュー。Topazによれば、Wonder 4は自分のGPUやApple Silicon Macでレンダリングできるようになりました。サブスク料金、動作要件、導入手順を解説します。",
    "twitterDescription": "Topaz Photoレビュー：Topaz Labsによれば、v1.8.2からWonder 4が低解像度写真を手元のPCで復元できます。",
    "audience": "MacまたはWindowsで、Topaz Labsによればどの機能が自分のコンピューター上でレンダリングされ、どれがクラウドを使えるのか、サブスクリプションに何が含まれるのかを知りたい写真家の方。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Photoレビュー",
    "targetKeywords": [
      "topaz photo レビュー",
      "topaz photo photo ai 違い",
      "topaz photo ローカル処理",
      "topaz photo クラウドレンダリング",
      "topaz photo 動作環境",
      "topaz photo サブスクリプション 価格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Photoは、低解像度や傷んだ写真をワンクリックで復元するWonder 4を自分のコンピューターで実行できます。Topaz Labsはv1.8.2でローカル版を追加しました。** Mac・Windows向けのクローズドソースでサブスクリプション専用のアプリで、ローカルレンダリング（Topazによれば「Your files never leave your computer」）と任意のクラウドモードがあります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Topaz Photoは使う価値がありますか？",
        "answer": "ノイズ除去、シャープ化、顔の復元、拡大を、手元で処理する1つのアプリにまとめたいなら試す価値があります。Topazによれば、ローカルレンダリングではファイルは端末に残り、v1.8.2からWonder 4もローカルで動きます。利用にはサブスクリプションが必要です。",
        "bullets": [
          "クローズドソースでサブスクリプションのみ：メーカーの価格ページによれば、Personalは年間契約で月額25ドルから。確認したページに無料トライアルの記載はありません。",
          "Mac（Apple SiliconとIntel）とWindows（Snapdragon向けビルドを含む）に対応。単体アプリまたはプラグインとして利用できます。",
          "Topaz Photoは提供終了となったPhoto AIの後継で、Topaz Studioはこれを含むバンドルです。",
          "ライセンスは毎月確認され、Topazはオフライン利用を最長1か月と述べています。",
          "最新版はv1.8.3（2026年12月17日付）。"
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
        "label": "Topaz Photoとは",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo、Photo AI、Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "はじめ方：導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "AIが動作する場所",
        "anchor": "ai-features"
      },
      {
        "label": "ローカルモデルの対応状況",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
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
        "label": "購入前に確認したいこと",
        "anchor": "who-should-not-use"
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
            "text": "Topaz Photoは、写真のシャープ化、ノイズ除去、拡大、顔の復元を行う有料のクローズドソースのMac・Windowsアプリで、サブスクリプション専用です。Topaz Labsによれば、お使いのコンピューター上、またはオプションでTopazのクラウド上でレンダリングできます。"
          },
          {
            "type": "plain-terms",
            "text": "MacまたはWindows PCにインストールし、アプリ内またはLightroom Classicなどのホストから写真を開いてAIツールを選びます。Topazによればほとんどのモデルはお使いのマシン上でレンダリングされ、Wonderなど一部の生成系モデルはTopazのサーバーに送ることもできます。"
          }
        ],
        "items": [
          "メンテナンス：最新版v1.8.3は、このレビューの7日前にあたる2026年12月17日付のため、更新停止の警告は適用されません。",
          "メーカー：利用規約によれば、米国テキサス州ダラスのTopaz Labs Inc.です。",
          "範囲：画像補正ソフトであり、チャットや言語モデルのアシスタントではありません。Topaz VideoとTopaz Gigapixelは別製品です。",
          "ライセンス：サブスクリプションのみ。Topazによれば、サブスクリプションが失効するとアクセスが止まり、アプリは毎月ライセンスを確認します。",
          "クラウドは任意です。Topaz Labsによると、ローカル処理ではファイルはパソコン内に残ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、2026年12月24日に確認したTopaz Labsのウェブサイト、ドキュメント、プライバシーページ、リリースノートに基づいています。PromptQuorumはアプリをインストールしていないため、画質、速度、実際のネットワーク動作は評価していません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "Topaz Photoとは",
        "content": [
          "**Topaz Photoは、Topaz Labsの写真補正用デスクトップアプリで、ノイズ除去、シャープ化、ピントの復元、顔の復元、明るさと色の調整、ほこりや不要物の除去、拡大を行うAIツールを備えています。** 製品ページによれば、MacとWindowsで動作し、単体で、またはPhotoshop、Lightroom Classic、Capture One、Apple写真のプラグインとして使え、Affinity Photosは手動インストールです。Topazは、画像を仕上げる前の最後の工程と位置づけ、モデルは数百万枚の画像で学習したと述べています。",
          "発行元は、利用規約によれば米国テキサス州ダラス（5100 Belt Line Rd）のTopaz Labs Inc.です。Topaz Labsは、Topaz VideoとTopaz Gigapixelを別のデスクトップアプリとして、またWebアプリとモバイルアプリも販売しています。このレビューが扱うのはTopaz Photoのみです。"
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo、Photo AI、Topaz Studio",
        "content": [
          "**Topaz Labsのページには3つの名前が登場します。Topaz Photoは現行アプリ、Photo AIは提供終了となった前身、Topaz Studioはバンドルです。**"
        ],
        "items": [
          "**Topaz Photo。** サブスクリプションで販売される現行アプリです。Topazによれば、Photo AIのすべてのモデルに加え、Denoise MaxやWonderモデルなどの新しいモデルも含まれます。",
          "**Photo AI。** Topazのドキュメントは提供終了としています。最終版はv4.0.4で、購入したバージョンに紐づく永続ライセンスであり、モデルの更新はありません。同じページによれば、必要を満たすなら引き続き使えます。",
          "**Topaz Studio。** Topaz Video、Topaz Photo、Topaz Gigapixel、Topaz for Mobile、Topaz for Webをまとめたバンドルで、価格ページによれば毎月のクラウド動画クレジットも含まれます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Topaz PhotoはMacとWindows向けのインストーラーをダウンロードして使います。利用にはアクティブなサブスクリプションが必要です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "入手方法": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "項目": "ダウンロード",
            "入手方法": "[Topazのダウンロードページ](https://www.topazlabs.com/downloads)：Apple Silicon、Intel Mac、Windows、Snapdragon"
          },
          {
            "項目": "Personalプラン",
            "入手方法": "年間契約で月額25ドル、年額199ドル、またはいつでも解約可能な月額39ドル"
          },
          {
            "項目": "Proプラン",
            "入手方法": "月額50ドル（599ドルを年払い）または12か月分割の月額63ドル"
          },
          {
            "項目": "Topaz Studio",
            "入手方法": "バンドル：月額69ドル、年間契約で月額49ドル、または年額499ドル"
          },
          {
            "項目": "無料トライアル",
            "入手方法": "確認したページに記載なし。FAQには購入後2日間の返金の記載あり"
          },
          {
            "項目": "リリースノート",
            "入手方法": "[Topaz Photo v1.8.3、2026年12月17日](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "項目": "プライバシーページ",
            "入手方法": "[Topaz Labsのプライバシーページ](https://www.topazlabs.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "なし：プロプライエタリソフトウェア"
          }
        ],
        "note": "確認したバージョン：Topaz Photo v1.8.3（2026年12月17日公開）。価格は2026年12月24日に確認したTopaz Labsの製品ページの米ドル表示です。Topazの通貨ページによれば、すべての購入は米ドルで処理され、決済時に税金が加算される場合があります。価格ページはPersonalを「limited commercial use」（年間売上100万米ドル未満の組織）、Proを完全な商用利用としており、FAQでは、Proを購入しない限り同時に使えるコンピューターは1台です。購入手続きですべてご確認ください。"
      },
      "setup": {
        "id": "setup",
        "title": "はじめ方：導入手順",
        "content": [
          "**順序は[Topazのクイックスタート](https://docs.topazlabs.com/topaz-photo/quick-start)に沿っています。**"
        ],
        "numberedItems": [
          "契約してTopazアカウントにログインし、My Appsからインストーラーを取得します。",
          "インストーラーを実行し、案内に従います。",
          "アプリを開いてログインします。認証用にブラウザが開きます。",
          "初回起動時に、Autopilotで補正を自動適用するかを選びます。",
          "写真を1枚読み込み、提案を確認するか補正を追加し、Controlsタブで調整します。",
          "Export Imageを押し、形式と保存先を選んでSaveします。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**Topazのドキュメントは、Windows 10（ビルド19045以降）、Windows 11、またはmacOS 13以降、16 GB以上のRAM、Windowsでは6 GBのビデオメモリを搭載したグラフィックスカードを挙げています。**"
        ],
        "columns": [
          "項目",
          "Topaz Labsの記載"
        ],
        "rows": [
          {
            "項目": "Windows",
            "Topaz Labsの記載": "Windows 10（ビルド19045以降）または11、AVX対応のIntel/AMD CPU、VRAM 6 GBのNVIDIA、AMD、Intel Arc GPU"
          },
          {
            "項目": "Windowsのメモリとディスク",
            "Topaz Labsの記載": "RAM最小16 GB（大きな拡大は24 GB）、Cドライブに60 GBと一時領域5 GB"
          },
          {
            "項目": "Mac（Apple Silicon）",
            "Topaz Labsの記載": "macOS 13以降（生成系モデルはmacOS 14以降）、RAM最小16 GB、ディスク88 GB"
          },
          {
            "項目": "Mac（Intel）",
            "Topaz Labsの記載": "macOS 13、2016年以降のIntel CPU、RAM 16 GB、VRAM 4 GB（推奨8 GB）、ディスク88 GB"
          },
          {
            "項目": "推奨",
            "Topaz Labsの記載": "Windows 11、RAM 24 GB、VRAM 8 GB以上、またはApple M-seriesのPro/Max/Ultra（24 GB以上）"
          },
          {
            "項目": "ローカルのWonder 4",
            "Topaz Labsの記載": "リリース投稿：VRAM 8 GB以上のNVIDIAまたはAMD GPU、またはRAM最小16 GBのApple Silicon"
          },
          {
            "項目": "ライセンス確認",
            "Topaz Labsの記載": "毎月認証、オフラインは最長1か月、インストール・更新・クラウドにはインターネットが必要"
          }
        ],
        "note": "製品ページのFAQはmacOS 12〜15としており、ドキュメントと異なります。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はすべてTopaz Labsの製品ページ、ドキュメント、リリースノートに基づく内容です。**"
        ],
        "items": [
          "**補正ツール。** Denoise（RAW DenoiseとDenoise Maxを含む）、Sharpen、Super Focus、Dust & Scratch、Remove Object、Spot Healing、Adjust Lighting、Balance Color、Recover Faces、Preserve Text、Grain。",
          "**拡大。** Upscaleのモデル（Standard、Standard Max、High Fidelity、Low Resolution、Graphics、Recover 3）と、低解像度や損傷した画像向けのワンクリックのWonderモデル。",
          "**ワークフロー。** 単体アプリ、またはPhotoshop、Lightroom Classic、Capture One、Apple写真のプラグイン。ドキュメントにはバッチ処理が記載されていますが、生成系の補正は対象外です。",
          "**最新リリース。** v1.8.3（2026年12月17日）はApple M6のMacでWonderの初回利用が長く固まる問題とAMDマシンでWonderが失敗する問題を修正し、v1.8.2（2026年11月19日）はWonder 4のローカル版を追加しました。"
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "AIが動作する場所",
        "content": [
          "**Topaz Labsは2つのレンダリングモードを提供しています。「Your files never leave your computer」と説明されるローカルレンダリングと、Topazのサーバー上で行うオプションのクラウドレンダリングです。** ドキュメントによれば、推奨スペックを満たすシステムではほとんどのモデルがローカルでレンダリングされます。チャットアシスタントや言語モデルの記載はありません。"
        ],
        "columns": [
          "項目",
          "Topaz Labsによる動作場所"
        ],
        "rows": [
          {
            "項目": "ローカルレンダリング",
            "Topaz Labsによる動作場所": "各プランで提供、「unlimited local rendering」"
          },
          {
            "項目": "クラウドレンダリング",
            "Topaz Labsによる動作場所": "オプション、画像は「unlimited」でクレジット不要"
          },
          {
            "項目": "Dust & Scratch、Super Focus",
            "Topaz Labsによる動作場所": "クラウド処理に対応と記載"
          },
          {
            "項目": "Standard Max、Wonder",
            "Topaz Labsによる動作場所": "クラウド対応と記載、小〜中サイズの画像向け"
          },
          {
            "項目": "Recover Faces v3、Recover v3",
            "Topaz Labsによる動作場所": "Photo AIとの比較ページでクラウドモデルとして記載"
          },
          {
            "項目": "Wonder 1",
            "Topaz Labsによる動作場所": "価格ページ：Personalはクラウド利用、Proはローカル利用"
          },
          {
            "項目": "Wonder 4",
            "Topaz Labsによる動作場所": "価格ページ：クラウド利用、リリース投稿：ローカル版を追加"
          }
        ],
        "note": "これらはTopaz Labs自身の説明であり、Wonder 4についてはTopazの2つのページで記載が異なります。Topazはモデルの重みを公開していません。Studioプランに含まれるクラウド動画クレジットはTopaz Video向けで、画像のレンダリングには関係しません。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルの対応状況",
        "content": [
          "**Topazは自社の画像モデルを備え、ドキュメントによればその多くを手元で処理します。確認したページには、独自モデルを読み込む機能の記載はありません。**",
          "[v1.8.2の投稿](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899)でWonder 4 Localが追加されました。VRAM 8 GBのNVIDIAかAMDのカード、またはRAM 16 GBのApple Silicon Macが必要で、ローカルでは極端に大きな画像を避けるよう勧めています。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "content": [
          "**Topazのドキュメントにある使い方：**"
        ],
        "items": [
          "Lightroom ClassicのRAW写真：File > Plug-in Extras > Process with Topaz Photoを使い、戻ってきたDNGで明るさと色を調整します（[手順](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)）。",
          "Lightroom ClassicのJPEGやTIFF：Photo > Edit In > Topaz Photoを選び、「Edit a Copy」のままにします。",
          "一括処理：複数のファイルを選び、右クリックで一括オプションを開いてまとめて書き出します。",
          "小さい、または傷んだスキャン：Wonderモデルをローカルか任意のクラウドモードで試します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "content": [
          "**[トラブルシューティング](https://docs.topazlabs.com/topaz-photo/troubleshooting)と[Lightroomプラグイン](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)のページより：**"
        ],
        "items": [
          "RAWをRAWプラグインではなく外部エディターで送る。RAW Denoiseが使えなくなります。",
          "Lightroomで「Edit a Copy」ではなく「Overwrite」を選ぶ。競合が起きるとTopazは注意しています。",
          "インストール時に開いていたソフトにプラグインが出ると期待する。閉じてインストーラーを再実行します。",
          "Macでプラグインが動かないとき、ホストアプリのフルディスクアクセスを忘れる。",
          "初回インストールで速度を判断する。モデルをローカルに入れるため時間がかかります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルレンダリングについて、Topaz Labsの製品ページは「Your files never leave your computer」と述べています。一方、クラウドレンダリングは処理をTopazのリモートサーバーに移します。** クラウドレンダリングのドキュメントは、何がアップロードされるか、どのくらい保存されるか、削除されるかを説明しておらず、一般的なプライバシーポリシーを案内しています。",
          "情報源にあるその他のデータの流れ：プライバシーページによれば、Topazはアカウント情報と連絡先、デバイスと利用状況のデータ、購入やサポートへの連絡の際に提供された情報を収集し、ターゲティング広告のために個人情報を販売・共有しないとしています。ドキュメントによれば、アプリは毎月認証を行い、インストール、更新、クラウドレンダリングにはインターネット接続が必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらはメーカーの説明であり、監査結果ではありません。個人が特定できる人物の写真は多くの国で個人データにあたります。クラウドサービスに送る前に、お住まいの地域のルールを確認してください。これは法的助言ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**MacまたはWindowsの写真家**で、ノイズ除去、シャープ化、顔の復元、拡大を1つのアプリ、またはLightroom ClassicやPhotoshop内で行いたく、サブスクリプションを受け入れられる方。",
          "**プライバシーを重視する方**で、Topaz Labsのローカルモードによりレンダリングを自分のマシン上にとどめたく、オプションのクラウドモードは避ける方。",
          "**ハードウェアの性能が高くない方**で、Topazのオプションのクラウドレンダリングを好み、画像がTopazのサーバーに送られることを受け入れられる方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "購入前に確認したいこと",
        "items": [
          "**無料トライアル。** 確認したページには記載がありません。FAQには購入後2日間の返金の記載があります。",
          "**クラウド画像の扱い。** クラウドでレンダリングした画像がどのくらい保存されるか、学習に使われるかは、確認したページに記載がありません。",
          "**Wonder 4。** 価格ページはクラウド利用としていますが、2026年11月19日のリリース投稿はローカル版があると述べています。",
          "**macOSの対応。** ドキュメントはmacOS 13以降、製品ページのFAQはmacOS 12〜15としています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "content": [
          "ディレクトリ内で画像補正に最も近いのは、レビュー済みのこの3つです。"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格／ライセンス": "AGPL-3.0、開発元によれば無料",
            "主な違い": "オープンソースのデスクトップ拡大ツールで、拡大のみ"
          },
          {
            "アプリ": "[chaiNNer](/ja/power-local-llm/chainner-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格／ライセンス": "GPL-3.0、開発元によれば無料",
            "主な違い": "拡大や復元の工程をつなぐノード型エディター。やや技術的"
          },
          {
            "アプリ": "[ACDSee Photo Studio Ultimate](/ja/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "対応OS": "Windows",
            "価格／ライセンス": "永続ライセンス／クローズドソース",
            "主な違い": "ACDSeeによればローカルとクラウドのAIを備えた写真管理・RAW編集ソフト。Windowsのみ"
          }
        ],
        "note": "各アプリの最新の価格、ライセンス、対応OSは、それぞれの公式ページでご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Topaz PhotoはローカルのLLMですか？",
            "a": "いいえ。情報源が説明しているのは、ノイズ除去、シャープ化、拡大、顔の復元のための画像補正モデルで、チャット機能や言語モデルは挙げられていません。"
          },
          {
            "q": "Topaz Photoはオフラインで使えますか？",
            "a": "Topaz Labsによれば、一部は使えます。ローカルレンダリングは提供されていますが、アプリは毎月認証を行いオフラインは最長1か月までで、インストール、更新、クラウドレンダリングにはインターネット接続が必要です。"
          },
          {
            "q": "Topaz Photoのどの機能がクラウドを使いますか？",
            "a": "Topazは、オプションのクラウドレンダリングを使える補正としてDust & Scratch、Super Focus、Standard Max、Wonderを挙げています。Photo AIとの比較ページではRecover Faces v3とRecover v3も挙げられています。"
          },
          {
            "q": "Topaz Photoの料金はいくらですか？",
            "a": "Topazの製品ページでは、Personalは年間契約で月額25ドル、年額199ドル、または契約縛りなしで月額39ドル、Proは月額50ドル（599ドルを年払い）または月額63ドルです。Topazによれば、これらのプランでは画像のクラウドレンダリングは無制限で、クレジットは不要です。"
          },
          {
            "q": "Topaz PhotoはPhoto AIと同じですか？",
            "a": "いいえ。Topazによれば、Photo AIは提供終了となった前身（最終版v4.0.4、永続ライセンス）で、Topaz Photoはそのモデルとより新しいモデルを含むサブスクリプション型アプリです。"
          },
          {
            "q": "LightroomやPhotoshopで使えますか？",
            "a": "はい、Topazによれば、Photoshop、Lightroom Classic、Capture One、Apple写真のプラグインとして、またAffinity Photosでは手動インストールで、あるいは単体アプリとして動作します。"
          },
          {
            "q": "先に試せますか？",
            "a": "確認したページに無料トライアルの記載はありません。製品ページのFAQには、購入から2日以内に申し出れば全額返金するとあります。"
          },
          {
            "q": "まだメンテナンスされていますか？",
            "a": "はい、確認した範囲ではそうです。Topazは2026年12月17日にv1.8.3、2026年11月19日にv1.8.2を公開しており、更新停止の警告は適用されません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Topaz Photoは、手元のコンピューターでレンダリングできる補正アプリを1つにまとめたい写真家によく合います。Wonder 4もローカルで使え、主要エディターのプラグインになります。一方でクローズドソースのサブスクリプション専用でライセンスは毎月確認され、クラウドでレンダリングした画像の扱いは確認したページに記載がありません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Topaz Photo製品ページ](https://www.topazlabs.com/topaz-photo) — 機能、レンダリングモード、プランと価格、FAQ。2026年12月24日確認。",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — ライセンス、認証、ローカルとクラウドのモデル。2026年12月24日確認。",
          "[Topaz Photoのクラウドレンダリング](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — オプションのクラウドモードと対象の補正。2026年12月24日確認。",
          "[Topaz Photoのシステム要件](https://docs.topazlabs.com/topaz-photo/system-requirements) — WindowsとMacの最小・推奨要件。2026年12月24日確認。",
          "[Topaz Labsの通貨ページ](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — 価格は米ドルで処理。2026年12月24日確認。",
          "[Topaz Labsの利用規約](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — 会社名とテキサス州ダラスの住所。2026年12月24日確認。",
          "[Topaz Labsのプライバシーページ](https://www.topazlabs.com/privacy) — 収集するデータの概要。2026年12月24日確認。",
          "[Topaz Photo v1.8.3リリース投稿](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — 2026年12月17日公開。",
          "[Topaz Photo v1.8.2リリース投稿](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — ローカル版Wonder 4、2026年11月19日公開。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — オープンソースのデスクトップ向けAI画像拡大ツール。",
          "[chaiNNerレビュー](/ja/power-local-llm/chainner-review) — AI拡大と復元をつなぐノード型の画像エディター。",
          "[ACDSee Photo Studio Ultimateレビュー](/ja/power-local-llm/acdsee-photo-studio-ultimate-review) — ローカルとクラウドのAI機能を備えたWindows向け写真管理ソフト。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Análise do Topaz Photo: Wonder 4 local, preço e requisitos",
    "seoTitle": "Análise do Topaz Photo: Wonder 4 local, preço e requisitos",
    "intro": "O Topaz Photo é um aprimorador de fotos com IA da Topaz Labs para Mac e Windows, de código fechado e vendido apenas por assinatura. Segundo a Topaz Labs, ele pode renderizar imagens no seu próprio computador e, opcionalmente, na nuvem da Topaz, e funciona de forma independente ou como plugin para editores como Photoshop e Lightroom Classic. Esta análise reflete a página do produto, a documentação, a página de privacidade e as notas de versão do fabricante conforme verificadas em 24 de dezembro de 2026; a versão mais recente, v1.8.3, foi publicada em 17 de dezembro de 2026.",
    "metaDescription": "Análise do Topaz Photo: segundo a Topaz, o Wonder 4 já roda na sua GPU ou em um Mac com Apple Silicon. Assinatura, requisitos e instalação passo a passo.",
    "twitterDescription": "Análise do Topaz Photo: desde a v1.8.2, o Wonder 4 pode restaurar fotos de baixa resolução no seu computador, segundo a Topaz Labs.",
    "audience": "Fotógrafos com Mac ou Windows que querem saber quais ferramentas do Topaz Photo renderizam no próprio computador segundo a Topaz Labs, quais podem usar a nuvem e o que a assinatura envolve.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Topaz Photo",
    "targetKeywords": [
      "análise topaz photo",
      "topaz photo vs photo ai",
      "topaz photo renderização local",
      "topaz photo renderização na nuvem",
      "requisitos do sistema topaz photo",
      "preço assinatura topaz photo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Topaz Photo pode rodar o Wonder 4, seu modelo de restauração em um clique para fotos de baixa resolução ou danificadas, no seu próprio computador: a Topaz Labs adicionou a versão local na v1.8.2.** É um app de código fechado e por assinatura para Mac e Windows, com renderização local («Your files never leave your computer», segundo a Topaz) e um modo opcional na nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Topaz Photo vale a pena?",
        "answer": "Vale o teste se você quer redução de ruído, nitidez, recuperação de rostos e ampliação em um só app que processa no seu computador: segundo a Topaz, a renderização local mantém seus arquivos na máquina, e desde a v1.8.2 o Wonder 4 também roda localmente. É preciso assinar.",
        "bullets": [
          "Código fechado e apenas por assinatura: Personal a partir de US$ 25 por mês com compromisso anual, segundo os preços do fabricante; nenhum teste gratuito é mencionado nas páginas lidas.",
          "Mac (Apple Silicon e Intel) e Windows, inclusive versões para Snapdragon; app independente ou plugin.",
          "O Topaz Photo substitui o Photo AI, descontinuado; o Topaz Studio é o pacote que o inclui.",
          "A licença é verificada todo mês; a Topaz indica até um mês de uso offline.",
          "Versão mais recente v1.8.3, de 17 de dezembro de 2026."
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
        "label": "O que é o Topaz Photo?",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo, Photo AI e Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Primeiros passos: instalação",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Principais recursos",
        "anchor": "key-features"
      },
      {
        "label": "Onde a IA roda",
        "anchor": "ai-features"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que conferir antes de comprar",
        "anchor": "who-should-not-use"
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
            "text": "O Topaz Photo é um app pago e de código fechado para Mac e Windows, apenas por assinatura, usado para dar nitidez, reduzir ruído, ampliar e recuperar rostos em fotos e que, segundo a Topaz Labs, pode renderizar no seu próprio computador ou, opcionalmente, na nuvem da empresa."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala em um Mac ou PC com Windows, abre suas fotos nele ou em um editor hospedeiro como o Lightroom Classic e escolhe uma ferramenta de IA; segundo a Topaz, a maioria dos modelos renderiza na sua máquina, enquanto alguns generativos, como o Wonder, também podem ser enviados aos servidores da Topaz."
          }
        ],
        "items": [
          "Manutenção: a versão mais recente, v1.8.3, é de 17 de dezembro de 2026, sete dias antes desta análise, portanto nenhum aviso de projeto abandonado se aplica.",
          "Fabricante: Topaz Labs Inc., de Dallas, Texas, segundo seus termos de uso.",
          "Escopo: aprimoramento de imagens, não um assistente de chat nem de modelo de linguagem; Topaz Video e Topaz Gigapixel são produtos separados.",
          "Licença: apenas por assinatura; segundo a Topaz, o acesso para quando a assinatura expira e o app verifica a licença todo mês.",
          "Nuvem: opcional; na renderização local os arquivos ficam no seu computador, segundo a Topaz Labs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, na documentação, na página de privacidade e nas notas de versão da Topaz Labs, verificados em 24 de dezembro de 2026. A PromptQuorum não instalou o app, portanto qualidade de imagem, velocidade e comportamento real da rede não foram avaliados."
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "O que é o Topaz Photo?",
        "content": [
          "**O Topaz Photo é o app de desktop da Topaz Labs para aprimorar fotos: um conjunto de ferramentas de IA para reduzir ruído, dar nitidez, recuperar o foco, recuperar rostos, ajustar luz e cor, remover poeira e objetos e ampliar.** Segundo a página do produto, ele roda em Mac e Windows, de forma independente ou como plugin para Photoshop, Lightroom Classic, Capture One e Apple Fotos, com o Affinity Photos por instalação manual. A Topaz o descreve como a última etapa antes de uma imagem ficar pronta e diz que os modelos foram treinados com milhões de imagens.",
          "A empresa responsável é a Topaz Labs Inc., 5100 Belt Line Rd, Dallas, Texas, segundo seus termos de uso. A Topaz Labs também vende Topaz Video e Topaz Gigapixel como apps de desktop separados, além de apps web e móveis; esta análise cobre apenas o Topaz Photo."
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo, Photo AI e Topaz Studio",
        "content": [
          "**Três nomes aparecem nas páginas da Topaz Labs: o Topaz Photo é o app atual, o Photo AI é seu antecessor descontinuado e o Topaz Studio é um pacote.**"
        ],
        "items": [
          "**Topaz Photo.** O app atual, vendido por assinatura. Segundo a Topaz, inclui todos os modelos do Photo AI mais outros mais novos, como o Denoise Max e os modelos Wonder.",
          "**Photo AI.** A documentação da Topaz o chama de descontinuado: a última versão é a v4.0.4, era uma licença perpétua ligada à versão comprada e não recebe atualizações de modelos. Segundo a mesma página, continua utilizável se atender às suas necessidades.",
          "**Topaz Studio.** O pacote com Topaz Video, Topaz Photo, Topaz Gigapixel, Topaz for Mobile e Topaz for Web, que segundo a página de preços também inclui créditos mensais de vídeo na nuvem."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Topaz Photo é um download com instalador para Mac e Windows; você precisa de uma assinatura ativa para usá-lo.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "Opção": "Download",
            "Como obter": "[Página de downloads da Topaz](https://www.topazlabs.com/downloads): Apple Silicon, Mac Intel, Windows, Snapdragon"
          },
          {
            "Opção": "Plano Personal",
            "Como obter": "US$ 25/mês com compromisso anual, US$ 199/ano ou US$ 39/mês cancelável"
          },
          {
            "Opção": "Plano Pro",
            "Como obter": "US$ 50/mês (US$ 599 cobrados anualmente) ou US$ 63/mês por 12 meses"
          },
          {
            "Opção": "Topaz Studio",
            "Como obter": "Pacote: US$ 69/mês, US$ 49/mês com compromisso anual ou US$ 499/ano"
          },
          {
            "Opção": "Teste gratuito",
            "Como obter": "Não mencionado nas páginas lidas; a FAQ cita 2 dias para reembolso"
          },
          {
            "Opção": "Notas de versão",
            "Como obter": "[Topaz Photo v1.8.3, 17 de dezembro de 2026](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "Opção": "Página de privacidade",
            "Como obter": "[Página de privacidade da Topaz Labs](https://www.topazlabs.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "Nenhum: software proprietário"
          }
        ],
        "note": "Versão analisada: Topaz Photo v1.8.3, lançada em 17 de dezembro de 2026. Os preços são os valores em dólares da página do produto da Topaz Labs, lidos em 24 de dezembro de 2026; segundo a página de moeda da Topaz, todas as compras são processadas em dólares americanos e podem ser acrescidos impostos no pagamento. A página de preços descreve o Personal como «limited commercial use» (organizações com menos de 1 milhão de dólares de receita anual) e o Pro como uso comercial completo, e a FAQ indica um computador por vez, a menos que você compre o Pro. Confirme tudo no pagamento."
      },
      "setup": {
        "id": "setup",
        "title": "Primeiros passos: instalação",
        "content": [
          "**A ordem segue o [guia rápido da Topaz](https://docs.topazlabs.com/topaz-photo/quick-start).**"
        ],
        "numberedItems": [
          "Assine, entre na sua conta Topaz e baixe o instalador em My Apps.",
          "Execute o instalador e siga o assistente.",
          "Abra o app e faça login; o navegador abre para a identificação.",
          "Na primeira abertura, escolha se o Autopilot aplica os aprimoramentos automaticamente.",
          "Importe uma foto, confira a sugestão ou adicione um aprimoramento e ajuste na aba Controls.",
          "Clique em Export Image, escolha formato e pasta e depois Save."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**A documentação da Topaz indica Windows 10 (build 19045 ou posterior), Windows 11 ou macOS 13 ou posterior, pelo menos 16 GB de RAM e, no Windows, uma placa de vídeo com 6 GB de memória de vídeo.**"
        ],
        "columns": [
          "Item",
          "O que diz a Topaz Labs"
        ],
        "rows": [
          {
            "Item": "Windows",
            "O que diz a Topaz Labs": "Windows 10 (build 19045+) ou 11; CPU Intel ou AMD com AVX; GPU NVIDIA, AMD ou Intel Arc com 6 GB de VRAM"
          },
          {
            "Item": "Windows: memória e disco",
            "O que diz a Topaz Labs": "Mínimo de 16 GB de RAM (24 GB para ampliações grandes); 60 GB em C: mais 5 GB temporários"
          },
          {
            "Item": "Mac, Apple Silicon",
            "O que diz a Topaz Labs": "macOS 13+, modelos generativos exigem macOS 14+; mínimo de 16 GB de RAM; 88 GB de disco"
          },
          {
            "Item": "Mac, Intel",
            "O que diz a Topaz Labs": "macOS 13, CPU Intel de 2016 ou mais nova, 16 GB de RAM, 4 GB de VRAM (8 GB recomendados), 88 GB de disco"
          },
          {
            "Item": "Recomendado",
            "O que diz a Topaz Labs": "Windows 11, 24 GB de RAM, 8 GB de VRAM ou mais; Apple série M Pro, Max ou Ultra com 24 GB ou mais"
          },
          {
            "Item": "Wonder 4 local",
            "O que diz a Topaz Labs": "Publicação de versão: GPU NVIDIA ou AMD com 8 GB de VRAM, ou Apple Silicon com no mínimo 16 GB de RAM"
          },
          {
            "Item": "Verificação da licença",
            "O que diz a Topaz Labs": "Autenticação mensal; até 1 mês offline; internet para instalar, atualizar e usar a nuvem"
          }
        ],
        "note": "Esses números vêm da documentação da Topaz Labs e de uma publicação de versão. A FAQ da página do produto cita macOS 12 a 15, o que difere da documentação."
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "content": [
          "**Tudo o que segue vem da página do produto, da documentação e das notas de versão da Topaz Labs.**"
        ],
        "items": [
          "**Ferramentas de aprimoramento.** Denoise (incluindo RAW Denoise e Denoise Max), Sharpen, Super Focus, Dust & Scratch, Remove Object, Spot Healing, Adjust Lighting, Balance Color, Recover Faces, Preserve Text e Grain.",
          "**Ampliação.** Os modelos de Upscale Standard, Standard Max, High Fidelity, Low Resolution, Graphics e Recover 3, e os modelos Wonder de um clique para imagens de baixa resolução ou danificadas.",
          "**Fluxo de trabalho.** App independente ou plugin para Photoshop, Lightroom Classic, Capture One e Apple Fotos; a documentação lista o processamento em lote, mas não para os aprimoramentos generativos.",
          "**Versões recentes.** A v1.8.3 (17 de dezembro de 2026) corrige a demora no primeiro uso do Wonder em Macs com Apple M6 e a falha do Wonder em máquinas AMD; a v1.8.2 (19 de novembro de 2026) adicionou uma versão local do Wonder 4."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "Onde a IA roda",
        "content": [
          "**A Topaz Labs oferece dois modos de renderização: a renderização local, descrita como «Your files never leave your computer», e a renderização opcional na nuvem, nos servidores da Topaz.** Segundo a documentação, a maioria dos modelos renderiza localmente em um sistema que atenda às especificações recomendadas; nenhum assistente de chat nem modelo de linguagem é descrito."
        ],
        "columns": [
          "Item",
          "Onde roda, segundo a Topaz Labs"
        ],
        "rows": [
          {
            "Item": "Renderização local",
            "Onde roda, segundo a Topaz Labs": "Oferecida nos planos; «unlimited local rendering»"
          },
          {
            "Item": "Renderização na nuvem",
            "Onde roda, segundo a Topaz Labs": "Opcional; «unlimited» para imagens, sem créditos"
          },
          {
            "Item": "Dust & Scratch, Super Focus",
            "Onde roda, segundo a Topaz Labs": "Listados como compatíveis com a nuvem"
          },
          {
            "Item": "Standard Max, Wonder",
            "Onde roda, segundo a Topaz Labs": "Listados como compatíveis com a nuvem; para imagens pequenas a médias"
          },
          {
            "Item": "Recover Faces v3, Recover v3",
            "Onde roda, segundo a Topaz Labs": "Citados como modelos na nuvem na comparação com o Photo AI"
          },
          {
            "Item": "Wonder 1",
            "Onde roda, segundo a Topaz Labs": "Página de preços: acesso na nuvem no Personal, acesso local no Pro"
          },
          {
            "Item": "Wonder 4",
            "Onde roda, segundo a Topaz Labs": "Página de preços: acesso na nuvem; publicação de versão: versão local adicionada"
          }
        ],
        "note": "São afirmações da própria Topaz Labs, e duas de suas páginas divergem sobre o Wonder 4. A Topaz não publica os pesos dos modelos. Os planos Studio incluem créditos de vídeo na nuvem, que pertencem ao Topaz Video e não à renderização de imagens."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**A Topaz traz seus próprios modelos de imagem e, segundo a documentação, processa a maioria no seu computador; as páginas lidas não preveem carregar modelos próprios.**",
          "O [anúncio da v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) adicionou o Wonder 4 Local. Ele pede uma placa NVIDIA ou AMD com 8 GB de VRAM ou um Mac com Apple Silicon e 16 GB de RAM, e desaconselha imagens muito grandes no modo local."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": [
          "**Fluxos de trabalho descritos na documentação da Topaz:**"
        ],
        "items": [
          "Fotos RAW do Lightroom Classic: File > Plug-in Extras > Process with Topaz Photo e depois ajuste luz e cor no DNG devolvido ([guia](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)).",
          "JPEG ou TIFF do Lightroom Classic: Photo > Edit In > Topaz Photo, mantendo «Edit a Copy».",
          "Lotes: selecione vários arquivos, abra as opções com o botão direito e exporte em uma fila.",
          "Digitalizações pequenas ou danificadas: teste um modelo Wonder, localmente ou no modo opcional na nuvem."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Das páginas de [solução de problemas](https://docs.topazlabs.com/topaz-photo/troubleshooting) e do [plugin do Lightroom](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic):**"
        ],
        "items": [
          "Enviar RAW pelo editor externo em vez do plugin RAW: o RAW Denoise deixa de estar disponível.",
          "Escolher «Overwrite» em vez de «Edit a Copy» no Lightroom: a Topaz avisa que isso causa conflitos.",
          "Procurar o plugin em um programa que estava aberto na instalação: feche-o e rode o instalador de novo.",
          "No Mac, esquecer o Acesso Total ao Disco para o app anfitrião quando um plugin falha.",
          "Julgar a velocidade pela primeira instalação, lenta porque os modelos são instalados localmente."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Para a renderização local, a página do produto da Topaz Labs diz «Your files never leave your computer»; a renderização na nuvem, por outro lado, move o processamento para os servidores remotos da Topaz.** A documentação da renderização na nuvem não descreve o que é enviado, por quanto tempo é mantido nem se é excluído, e remete à política de privacidade geral.",
          "Outros fluxos de dados nas fontes: a página de privacidade diz que a Topaz coleta dados de conta e contato, dados de dispositivo e de uso e informações que você fornece ao comprar ou falar com o suporte, e que não vende nem compartilha informações pessoais para publicidade direcionada. Segundo a documentação, o app se autentica todo mês e precisa de conexão com a internet para instalação, atualizações e renderização na nuvem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante, não resultados de auditoria. Fotos de pessoas identificáveis são dados pessoais em muitos países; confira as regras que se aplicam a você antes de enviá-las a um serviço em nuvem. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Fotógrafos com Mac ou Windows** que querem redução de ruído, nitidez, recuperação de rostos e ampliação em um só app ou dentro do Lightroom Classic e do Photoshop, e aceitam uma assinatura.",
          "**Usuários atentos à privacidade** que querem manter a renderização na própria máquina, segundo o modo local da Topaz Labs, e evitar o modo opcional na nuvem.",
          "**Usuários com hardware modesto** que podem preferir a renderização opcional na nuvem da Topaz e aceitam que essas imagens vão para os servidores dela."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que conferir antes de comprar",
        "items": [
          "**Teste gratuito.** As páginas lidas não mencionam nenhum; a FAQ cita 2 dias para reembolso.",
          "**Tratamento de imagens na nuvem.** As páginas lidas não dizem por quanto tempo as imagens renderizadas na nuvem são mantidas nem se são usadas para treinamento.",
          "**Wonder 4.** A página de preços o lista como acesso na nuvem, enquanto a publicação de versão de 19 de novembro de 2026 diz que há uma versão local.",
          "**Suporte ao macOS.** A documentação indica macOS 13 ou posterior; a FAQ da página do produto indica macOS 12 a 15."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "content": [
          "Estas três ferramentas analisadas são as alternativas de aprimoramento de imagens mais próximas do diretório."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "AGPL-3.0; gratuito segundo o desenvolvedor",
            "Diferença principal": "Ampliador de desktop de código aberto; só amplia"
          },
          {
            "App": "[chaiNNer](/pt/power-local-llm/chainner-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "GPL-3.0; gratuito segundo o desenvolvedor",
            "Diferença principal": "Editor por nós que encadeia etapas de ampliação e restauração; mais técnico"
          },
          {
            "App": "[ACDSee Photo Studio Ultimate](/pt/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "Plataformas": "Windows",
            "Preço / licença": "Licença perpétua / código fechado",
            "Diferença principal": "Gerenciador de fotos e editor RAW com IA local e na nuvem segundo a ACDSee; só Windows"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas atuais de cada app na página dele."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Topaz Photo é um LLM local?",
            "a": "Não. As fontes descrevem modelos de aprimoramento de imagens para reduzir ruído, dar nitidez, ampliar e recuperar rostos, e não citam nenhum recurso de chat nem modelo de linguagem."
          },
          {
            "q": "O Topaz Photo funciona offline?",
            "a": "Em parte, segundo a Topaz Labs: a renderização local é oferecida, mas o app se autentica todo mês e permite até um mês offline, e a instalação, as atualizações e a renderização na nuvem exigem conexão com a internet."
          },
          {
            "q": "Quais recursos do Topaz Photo usam a nuvem?",
            "a": "A Topaz cita Dust & Scratch, Super Focus, Standard Max e Wonder como aprimoramentos que podem usar a renderização opcional na nuvem; a página de comparação com o Photo AI também nomeia Recover Faces v3 e Recover v3."
          },
          {
            "q": "Quanto custa o Topaz Photo?",
            "a": "Na página do produto da Topaz, o Personal custa US$ 25 por mês com compromisso anual, US$ 199 por ano ou US$ 39 por mês sem compromisso, e o Pro custa US$ 50 por mês (US$ 599 cobrados anualmente) ou US$ 63 por mês. Segundo a Topaz, a renderização de imagens na nuvem é ilimitada nesses planos e não exige créditos."
          },
          {
            "q": "O Topaz Photo é o mesmo que o Photo AI?",
            "a": "Não. Segundo a Topaz, o Photo AI é o antecessor descontinuado (última versão v4.0.4, licença perpétua) e o Topaz Photo é o app por assinatura que inclui seus modelos e outros mais novos."
          },
          {
            "q": "Funciona com Lightroom ou Photoshop?",
            "a": "Sim, segundo a Topaz: funciona como plugin para Photoshop, Lightroom Classic, Capture One e Apple Fotos, com o Affinity Photos por instalação manual, ou como app independente."
          },
          {
            "q": "Posso testar antes?",
            "a": "As páginas lidas não mencionam teste gratuito. A FAQ da página do produto diz que a Topaz devolve o valor integral se você pedir em até 2 dias após a compra."
          },
          {
            "q": "Ainda recebe manutenção?",
            "a": "Sim, pelas evidências lidas: a Topaz publicou a v1.8.3 em 17 de dezembro de 2026 e a v1.8.2 em 19 de novembro de 2026, portanto nenhum aviso de projeto abandonado se aplica."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "O Topaz Photo combina bem com fotógrafos que querem um único app de aprimoramento que processa no próprio computador, agora também com o Wonder 4, e funciona como plugin em editores comuns. É de código fechado, apenas por assinatura com verificação mensal da licença, e as páginas lidas não dizem como as imagens processadas na nuvem são tratadas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto Topaz Photo](https://www.topazlabs.com/topaz-photo) — recursos, modos de renderização, planos e preços, FAQ, verificada em 24 de dezembro de 2026.",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — licenciamento, autenticação, modelos locais e na nuvem, verificada em 24 de dezembro de 2026.",
          "[Renderização na nuvem do Topaz Photo](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — modo opcional na nuvem e aprimoramentos compatíveis, verificada em 24 de dezembro de 2026.",
          "[Requisitos de sistema do Topaz Photo](https://docs.topazlabs.com/topaz-photo/system-requirements) — mínimos e recomendações para Windows e Mac, verificados em 24 de dezembro de 2026.",
          "[Página de moeda da Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — preços processados em dólares americanos, verificada em 24 de dezembro de 2026.",
          "[Termos da Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — nome da empresa e endereço em Dallas, Texas, verificados em 24 de dezembro de 2026.",
          "[Página de privacidade da Topaz Labs](https://www.topazlabs.com/privacy) — resumo dos dados coletados, verificada em 24 de dezembro de 2026.",
          "[Publicação da versão v1.8.3 do Topaz Photo](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — lançada em 17 de dezembro de 2026.",
          "[Publicação da versão v1.8.2 do Topaz Photo](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — Wonder 4 local, lançada em 19 de novembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — um ampliador de imagens com IA de desktop e código aberto.",
          "[Análise do chaiNNer](/pt/power-local-llm/chainner-review) — um editor de imagens por nós que encadeia ampliação com IA e restauração.",
          "[Análise do ACDSee Photo Studio Ultimate](/pt/power-local-llm/acdsee-photo-studio-ultimate-review) — um gerenciador de fotos para Windows com recursos de IA locais e na nuvem.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "Topaz Photo 评测：Wonder 4 可本地运行",
    "seoTitle": "Topaz Photo 评测：Wonder 4 可本地运行",
    "intro": "Topaz Photo 是 Topaz Labs 推出的适用于 Mac 和 Windows 的闭源 AI 照片增强软件，仅提供订阅。据 Topaz Labs 称，它可以在你自己的电脑上渲染图像，也可以选择在 Topaz 的云端渲染，既能独立运行，也能作为 Photoshop、Lightroom Classic 等编辑器的插件。本评测依据 2026 年 12 月 24 日查阅的厂商产品页、文档、隐私页面和发布说明；最新版本 v1.8.3 于 2026 年 12 月 17 日发布。",
    "metaDescription": "Topaz Photo 评测：据 Topaz，Wonder 4 现已可在自己的显卡或 Apple Silicon Mac 上本地渲染。本文介绍订阅价格、系统要求、安装与导出步骤、常见错误以及可替代的工具。",
    "twitterDescription": "Topaz Photo 评测：据 Topaz Labs，自 v1.8.2 起 Wonder 4 可在你自己的电脑上修复低分辨率照片。",
    "audience": "使用 Mac 或 Windows 的摄影师，想了解据 Topaz Labs 称 Topaz Photo 的哪些工具在自己的电脑上渲染、哪些可使用其云端，以及订阅包含什么。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Photo 评测",
    "targetKeywords": [
      "topaz photo 评测",
      "topaz photo 与 photo ai 区别",
      "topaz photo 本地渲染",
      "topaz photo 云端渲染",
      "topaz photo 系统要求",
      "topaz photo 订阅价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Photo 可以在你自己的电脑上运行 Wonder 4，即面向低分辨率和受损照片的一键修复模型：Topaz Labs 在 v1.8.2 中加入了本地版本。** 它是适用于 Mac 和 Windows 的闭源订阅软件，提供本地渲染（据 Topaz，“Your files never leave your computer”）和可选的云端模式。",
    "quickAnswerTop": {
      "zh": {
        "question": "Topaz Photo 值得用吗？",
        "answer": "如果你想在一个应用里完成降噪、锐化、人脸恢复和放大，并在自己电脑上渲染，它值得一试：据 Topaz，本地渲染时文件留在你的设备上，自 v1.8.2 起 Wonder 4 也能本地运行。使用需要订阅。",
        "bullets": [
          "闭源、仅限订阅：据厂商价格页，Personal 年度承诺方案每月 25 美元起；已查阅的页面未提及免费试用。",
          "支持 Mac（Apple Silicon 和 Intel）与 Windows，包括 Snapdragon 版本；可独立运行或作为插件使用。",
          "Topaz Photo 取代已停止销售的 Photo AI；Topaz Studio 是包含它的套装。",
          "许可证每月验证一次；Topaz 表示最多可离线使用一个月。",
          "最新版本 v1.8.3，日期为 2026 年 12 月 17 日。"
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
        "label": "Topaz Photo 是什么？",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo、Photo AI 与 Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "上手：安装步骤",
        "anchor": "setup"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "AI 在哪里运行",
        "anchor": "ai-features"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "购买前需确认的事项",
        "anchor": "who-should-not-use"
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
            "text": "Topaz Photo 是一款付费、闭源、仅限订阅的 Mac 和 Windows 应用，用于锐化、降噪、放大和恢复照片中的人脸；据 Topaz Labs 称，它可以在你自己的电脑上渲染，也可选择在其云端渲染。"
          },
          {
            "type": "plain-terms",
            "text": "你把它安装到 Mac 或 Windows 电脑上，在其中或在 Lightroom Classic 等宿主软件里打开照片并选择 AI 工具；据 Topaz 称，大多数模型在你的机器上渲染，而 Wonder 等少数生成式模型也可以发送到 Topaz 的服务器。"
          }
        ],
        "items": [
          "维护情况：最新版本 v1.8.3 的日期为 2026 年 12 月 17 日，早于本评测七天，因此不适用停止维护警告。",
          "厂商：据其条款页面，为位于美国得克萨斯州达拉斯的 Topaz Labs Inc.。",
          "范围：图像增强，不是聊天或语言模型助手；Topaz Video 和 Topaz Gigapixel 是独立产品。",
          "许可：仅限订阅；据 Topaz 称，订阅失效后即停止访问，应用每月验证一次许可证。",
          "云端为可选项；据 Topaz Labs 介绍，本地渲染时文件保留在你的电脑上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 2026 年 12 月 24 日查阅的 Topaz Labs 网站、文档、隐私页面和发布说明。PromptQuorum 未安装该应用，因此未评估画质、速度和实际网络行为。"
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "Topaz Photo 是什么？",
        "content": [
          "**Topaz Photo 是 Topaz Labs 的桌面照片增强应用，是一组 AI 工具，可用于降噪、锐化、恢复对焦、恢复人脸、调整光线与色彩、去除灰尘和物体以及放大。** 据产品页介绍，它可在 Mac 和 Windows 上独立运行，或作为 Photoshop、Lightroom Classic、Capture One 和 Apple 照片的插件使用，Affinity Photos 需手动安装。Topaz 称它是图像完成前的最后一步，并称模型经过数百万张图像训练。",
          "据其条款页面，发布方为位于得克萨斯州达拉斯 Belt Line Rd 5100 号的 Topaz Labs Inc.。Topaz Labs 还单独销售 Topaz Video 和 Topaz Gigapixel 桌面应用以及网页和移动应用；本评测只涵盖 Topaz Photo。"
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo、Photo AI 与 Topaz Studio",
        "content": [
          "**Topaz Labs 的页面上出现三个名称：Topaz Photo 是当前应用，Photo AI 是已停止销售的前代产品，Topaz Studio 是套装。**"
        ],
        "items": [
          "**Topaz Photo。** 当前应用，按订阅销售。据 Topaz 称，它包含 Photo AI 的全部模型以及更新的模型，如 Denoise Max 和 Wonder 系列模型。",
          "**Photo AI。** Topaz 的文档称其已停止销售：最终版本为 v4.0.4，是与所购版本绑定的永久许可，不再获得模型更新。同一页面称，如果它满足你的需要，仍可继续使用。",
          "**Topaz Studio。** 包含 Topaz Video、Topaz Photo、Topaz Gigapixel、Topaz for Mobile 和 Topaz for Web 的套装，据价格页还包含每月云端视频额度。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Topaz Photo 通过安装程序下载，适用于 Mac 和 Windows；使用它需要有效的订阅。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "官网",
            "获取方式": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "选项": "下载",
            "获取方式": "[Topaz 下载页面](https://www.topazlabs.com/downloads)：Apple Silicon、Intel Mac、Windows、Snapdragon"
          },
          {
            "选项": "Personal 套餐",
            "获取方式": "年度承诺每月 $25、每年 $199，或可随时取消每月 $39"
          },
          {
            "选项": "Pro 套餐",
            "获取方式": "每月 $50（按年收取 $599）或分 12 个月每月 $63"
          },
          {
            "选项": "Topaz Studio",
            "获取方式": "套装：每月 $69、年度承诺每月 $49，或每年 $499"
          },
          {
            "选项": "免费试用",
            "获取方式": "已查阅页面未提及；FAQ 称购买后 2 天内可退款"
          },
          {
            "选项": "发布说明",
            "获取方式": "[Topaz Photo v1.8.3，2026 年 12 月 17 日](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "选项": "隐私页面",
            "获取方式": "[Topaz Labs 隐私页面](https://www.topazlabs.com/privacy)"
          },
          {
            "选项": "源代码",
            "获取方式": "无：专有软件"
          }
        ],
        "note": "评测版本：Topaz Photo v1.8.3，2026 年 12 月 17 日发布。价格为 2026 年 12 月 24 日查阅的 Topaz Labs 产品页上的美元价格；据 Topaz 的货币页面，所有购买均以美元处理，结账时可能加收税费。价格页将 Personal 描述为“limited commercial use”（年收入低于 100 万美元的机构），Pro 为完整商业使用，FAQ 称同一时间只能在一台电脑上使用，除非购买 Pro。请在结账时确认一切信息。"
      },
      "setup": {
        "id": "setup",
        "title": "上手：安装步骤",
        "content": [
          "**顺序依照 [Topaz 快速入门](https://docs.topazlabs.com/topaz-photo/quick-start)。**"
        ],
        "numberedItems": [
          "订阅后登录 Topaz 账户，在 My Apps 下载安装程序。",
          "运行安装程序并按向导操作。",
          "打开应用并登录；浏览器会弹出用于验证。",
          "首次启动时选择是否让 Autopilot 自动应用增强。",
          "导入一张照片，查看建议或添加增强，并在 Controls 标签页调整。",
          "点击 Export Image，选择格式和文件夹后 Save。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**Topaz 的文档列出 Windows 10（版本 19045 或更高）、Windows 11 或 macOS 13 及以上，至少 16 GB 内存，Windows 上还需 6 GB 显存的显卡。**"
        ],
        "columns": [
          "项目",
          "Topaz Labs 的说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "Topaz Labs 的说明": "Windows 10（版本 19045+）或 11；支持 AVX 的 Intel 或 AMD CPU；6 GB 显存的 NVIDIA、AMD 或 Intel Arc GPU"
          },
          {
            "项目": "Windows 内存与磁盘",
            "Topaz Labs 的说明": "最低 16 GB 内存（大幅放大需 24 GB）；C 盘 60 GB 外加 5 GB 临时空间"
          },
          {
            "项目": "Mac（Apple Silicon）",
            "Topaz Labs 的说明": "macOS 13+，生成式模型需 macOS 14+；最低 16 GB 内存；88 GB 磁盘"
          },
          {
            "项目": "Mac（Intel）",
            "Topaz Labs 的说明": "macOS 13，2016 年及以后的 Intel CPU，16 GB 内存，4 GB 显存（建议 8 GB），88 GB 磁盘"
          },
          {
            "项目": "推荐配置",
            "Topaz Labs 的说明": "Windows 11、24 GB 内存、8 GB 或更多显存；或 24 GB 及以上的 Apple M 系列 Pro、Max、Ultra"
          },
          {
            "项目": "本地版 Wonder 4",
            "Topaz Labs 的说明": "发布帖：8 GB 显存的 NVIDIA 或 AMD GPU，或至少 16 GB 内存的 Apple Silicon"
          },
          {
            "项目": "许可证验证",
            "Topaz Labs 的说明": "每月验证；最多离线 1 个月；安装、更新和云端需联网"
          }
        ],
        "note": "这些数据来自 Topaz Labs 的文档和一篇发布帖。产品页 FAQ 写的是 macOS 12 至 15，与文档不一致。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下各项均来自 Topaz Labs 的产品页、文档和发布说明。**"
        ],
        "items": [
          "**增强工具。** Denoise（含 RAW Denoise 和 Denoise Max）、Sharpen、Super Focus、Dust & Scratch、Remove Object、Spot Healing、Adjust Lighting、Balance Color、Recover Faces、Preserve Text 和 Grain。",
          "**放大。** Upscale 的 Standard、Standard Max、High Fidelity、Low Resolution、Graphics 和 Recover 3 模型，以及适用于低分辨率或受损图像的一键式 Wonder 模型。",
          "**工作流。** 独立应用，或作为 Photoshop、Lightroom Classic、Capture One 和 Apple 照片的插件；文档列出批处理，但不适用于生成式增强。",
          "**最新版本。** v1.8.3（2026 年 12 月 17 日）修复了 Apple M6 Mac 上首次使用 Wonder 时卡顿以及 AMD 机器上 Wonder 失败的问题；v1.8.2（2026 年 11 月 19 日）新增了 Wonder 4 的本地版本。"
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "AI 在哪里运行",
        "content": [
          "**Topaz Labs 提供两种渲染模式：描述为“Your files never leave your computer”的本地渲染，以及在 Topaz 服务器上进行的可选云端渲染。** 据文档，在满足推荐配置的系统上，大多数模型在本地渲染；文中没有描述聊天助手或语言模型。"
        ],
        "columns": [
          "项目",
          "据 Topaz Labs，在哪里运行"
        ],
        "rows": [
          {
            "项目": "本地渲染",
            "据 Topaz Labs，在哪里运行": "各套餐均提供；“unlimited local rendering”"
          },
          {
            "项目": "云端渲染",
            "据 Topaz Labs，在哪里运行": "可选；图像“unlimited”，无需额度"
          },
          {
            "项目": "Dust & Scratch、Super Focus",
            "据 Topaz Labs，在哪里运行": "列为可使用云端处理"
          },
          {
            "项目": "Standard Max、Wonder",
            "据 Topaz Labs，在哪里运行": "列为可使用云端；适合中小尺寸图像"
          },
          {
            "项目": "Recover Faces v3、Recover v3",
            "据 Topaz Labs，在哪里运行": "在与 Photo AI 的对比页中列为云端模型"
          },
          {
            "项目": "Wonder 1",
            "据 Topaz Labs，在哪里运行": "价格页：Personal 为云端访问，Pro 为本地访问"
          },
          {
            "项目": "Wonder 4",
            "据 Topaz Labs，在哪里运行": "价格页：云端访问；发布帖：新增本地版本"
          }
        ],
        "note": "这些是 Topaz Labs 自己的说法，其两个页面对 Wonder 4 的说明并不一致。Topaz 不公开模型权重。Studio 套餐包含的云端视频额度属于 Topaz Video，与图像渲染无关。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**Topaz 自带图像模型，据文档大部分在你的电脑上渲染；已查阅的页面没有提供加载自有模型的功能。**",
          "[v1.8.2 发布帖](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899)加入了 Wonder 4 Local。需要 8 GB 显存的 NVIDIA 或 AMD 显卡，或 16 GB 内存的 Apple Silicon Mac；本地渲染时建议避免超大图像。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": [
          "**Topaz 文档描述的流程：**"
        ],
        "items": [
          "来自 Lightroom Classic 的 RAW 照片：使用 File > Plug-in Extras > Process with Topaz Photo，再在返回的 DNG 上调整光线与色彩（[指南](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)）。",
          "来自 Lightroom Classic 的 JPEG 或 TIFF：使用 Photo > Edit In > Topaz Photo，保持“Edit a Copy”。",
          "批量处理：选中多个文件，右键打开批量选项，在一个队列中导出。",
          "小尺寸或受损的扫描件：尝试 Wonder 模型，本地或使用可选的云端模式。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**来自[故障排查](https://docs.topazlabs.com/topaz-photo/troubleshooting)和 [Lightroom 插件](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)页面：**"
        ],
        "items": [
          "用外部编辑器而不是 RAW 插件发送 RAW 文件：RAW Denoise 将不可用。",
          "在 Lightroom 里选“Overwrite”而不是“Edit a Copy”：Topaz 提醒会造成冲突。",
          "安装时宿主软件仍开着就找插件：关闭后重新运行安装程序。",
          "Mac 上插件失败时忘记给宿主应用开启完全磁盘访问权限。",
          "用首次安装判断速度：首次较慢是因为模型要装到本地。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**对于本地渲染，Topaz Labs 的产品页写明“Your files never leave your computer”；而云端渲染会把处理转移到 Topaz 的远程服务器。** 云端渲染的文档没有说明上传了什么、保存多久或是否删除，只指向通用的隐私政策。",
          "来源中的其他数据流向：隐私页面称，Topaz 收集账户和联系信息、设备和使用数据，以及你在购买或联系支持时提供的信息，并称不会为定向广告出售或共享个人信息。据文档，应用每月验证一次，并在安装、更新和云端渲染时需要联网。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是厂商的声明，不是审计结果。可识别的人物照片在许多国家属于个人数据；发送到任何云服务之前，请查看适用于你的规则。这不是法律意见。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**使用 Mac 或 Windows 的摄影师**，希望在一个应用中，或在 Lightroom Classic 和 Photoshop 内完成降噪、锐化、人脸恢复和放大，并接受订阅制。",
          "**注重隐私的用户**，希望按 Topaz Labs 的本地模式把渲染留在自己的机器上，并避开可选的云端模式。",
          "**硬件较弱的用户**，可能更愿意使用 Topaz 的可选云端渲染，并接受这些图像会发送到 Topaz 的服务器。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "购买前需确认的事项",
        "items": [
          "**免费试用。** 已查阅的页面未提及；FAQ 称购买后 2 天内可退款。",
          "**云端图像处理。** 已查阅的页面没有说明云端渲染的图像保存多久，也没有说明是否用于训练。",
          "**Wonder 4。** 价格页把它列为云端访问，而 2026 年 11 月 19 日的发布帖称已有本地版本。",
          "**macOS 支持。** 文档写的是 macOS 13 及以上；产品页 FAQ 写的是 macOS 12 至 15。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "content": [
          "目录中与图像增强最接近的是这三款已评测的工具。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可": "AGPL-3.0；据开发者称免费",
            "主要区别": "开源桌面放大工具；仅放大"
          },
          {
            "应用": "[chaiNNer](/zh/power-local-llm/chainner-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可": "GPL-3.0；据开发者称免费",
            "主要区别": "节点式编辑器，可串联放大与修复步骤；更偏技术"
          },
          {
            "应用": "[ACDSee Photo Studio Ultimate](/zh/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "平台": "Windows",
            "价格 / 许可": "永久许可 / 闭源",
            "主要区别": "据 ACDSee 称带有本地与云端 AI 的照片管理与 RAW 编辑软件；仅限 Windows"
          }
        ],
        "note": "请在各应用自己的页面确认其当前价格、许可和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Topaz Photo 是本地大语言模型吗？",
            "a": "不是。来源描述的是用于降噪、锐化、放大和人脸恢复的图像增强模型，没有提到聊天功能或语言模型。"
          },
          {
            "q": "Topaz Photo 可以离线使用吗？",
            "a": "据 Topaz Labs 称，部分可以：提供本地渲染，但应用每月验证一次，最多可离线一个月，安装、更新和云端渲染需要联网。"
          },
          {
            "q": "Topaz Photo 的哪些功能会使用云端？",
            "a": "Topaz 列出 Dust & Scratch、Super Focus、Standard Max 和 Wonder 可以使用可选的云端渲染；其与 Photo AI 的对比页还提到 Recover Faces v3 和 Recover v3。"
          },
          {
            "q": "Topaz Photo 多少钱？",
            "a": "在 Topaz 的产品页上，Personal 为年度承诺每月 $25、每年 $199 或无承诺每月 $39，Pro 为每月 $50（按年收取 $599）或每月 $63。据 Topaz 称，这些套餐中图像的云端渲染不限量，且无需额度。"
          },
          {
            "q": "Topaz Photo 和 Photo AI 是一回事吗？",
            "a": "不是。据 Topaz 称，Photo AI 是已停止销售的前代产品（最终版本 v4.0.4，永久许可），Topaz Photo 是包含其模型和更新模型的订阅应用。"
          },
          {
            "q": "它能配合 Lightroom 或 Photoshop 使用吗？",
            "a": "可以，据 Topaz 称：它可作为 Photoshop、Lightroom Classic、Capture One 和 Apple 照片的插件运行，Affinity Photos 需手动安装，也可独立运行。"
          },
          {
            "q": "可以先试用吗？",
            "a": "已查阅的页面未提及免费试用。产品页 FAQ 称，购买后 2 天内提出，Topaz 会全额退款。"
          },
          {
            "q": "它还在维护吗？",
            "a": "是的，依据已查阅的证据：Topaz 于 2026 年 12 月 17 日发布 v1.8.3，于 2026 年 11 月 19 日发布 v1.8.2，因此不适用停止维护警告。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Topaz Photo 很适合想用一个应用在自己电脑上完成增强的摄影师，如今 Wonder 4 也可本地运行，并能作为常见编辑器的插件使用。它是闭源、仅限订阅且每月验证许可证的软件，已查阅的页面没有说明云端渲染图像如何处理。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Topaz Photo 产品页](https://www.topazlabs.com/topaz-photo) — 功能、渲染模式、套餐与价格、FAQ，2026 年 12 月 24 日查阅。",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — 许可、验证、本地与云端模型，2026 年 12 月 24 日查阅。",
          "[Topaz Photo 云端渲染](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — 可选云端模式及适用的增强功能，2026 年 12 月 24 日查阅。",
          "[Topaz Photo 系统要求](https://docs.topazlabs.com/topaz-photo/system-requirements) — Windows 和 Mac 的最低与推荐配置，2026 年 12 月 24 日查阅。",
          "[Topaz Labs 货币页面](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — 价格以美元处理，2026 年 12 月 24 日查阅。",
          "[Topaz Labs 条款](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — 公司名称和得克萨斯州达拉斯的地址，2026 年 12 月 24 日查阅。",
          "[Topaz Labs 隐私页面](https://www.topazlabs.com/privacy) — 所收集数据的摘要，2026 年 12 月 24 日查阅。",
          "[Topaz Photo v1.8.3 发布帖](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — 2026 年 12 月 17 日发布。",
          "[Topaz Photo v1.8.2 发布帖](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — 本地版 Wonder 4，2026 年 11 月 19 日发布。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 一款开源的桌面 AI 图像放大工具。",
          "[chaiNNer 评测](/zh/power-local-llm/chainner-review) — 一款串联 AI 放大与修复的节点式图像编辑器。",
          "[ACDSee Photo Studio Ultimate 评测](/zh/power-local-llm/acdsee-photo-studio-ultimate-review) — 一款带有本地与云端 AI 功能的 Windows 照片管理软件。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "مراجعة Topaz Photo: نموذج Wonder 4 محليًا والأسعار",
    "seoTitle": "مراجعة Topaz Photo: نموذج Wonder 4 محليًا والأسعار",
    "intro": "Topaz Photo برنامج مغلق المصدر لتحسين الصور بالذكاء الاصطناعي من Topaz Labs لأنظمة Mac وWindows، ويُباع بالاشتراك فقط. وفق Topaz Labs يمكنه معالجة الصور على حاسوبك الخاص، وبشكل اختياري في سحابة Topaz، ويعمل بمفرده أو كإضافة لمحررات مثل Photoshop وLightroom Classic. تعكس هذه المراجعة صفحة المنتج والتوثيق وصفحة الخصوصية وملاحظات الإصدار لدى الشركة كما جرى فحصها في 24 ديسمبر 2026؛ وصدر أحدث إصدار، v1.8.3، في 17 ديسمبر 2026.",
    "metaDescription": "مراجعة Topaz Photo: بحسب Topaz أصبح Wonder 4 يعالج على بطاقتك الرسومية أو على Mac بمعالج Apple Silicon. أسعار الاشتراك ومتطلبات النظام وخطوات الإعداد.",
    "twitterDescription": "مراجعة Topaz Photo: بحسب Topaz Labs يستطيع Wonder 4 منذ v1.8.2 ترميم الصور منخفضة الدقة على حاسوبك.",
    "audience": "المصورون على Mac أو Windows الذين يريدون معرفة أي أدوات Topaz Photo تعمل على حاسوبهم وفق Topaz Labs، وأيها قد يستخدم سحابتها، وماذا يتضمن الاشتراك.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Topaz Photo",
    "targetKeywords": [
      "مراجعة topaz photo",
      "topaz photo مقابل photo ai",
      "topaz photo معالجة محلية",
      "topaz photo معالجة سحابية",
      "متطلبات نظام topaz photo",
      "سعر اشتراك topaz photo"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يستطيع Topaz Photo تشغيل Wonder 4، نموذج الترميم بنقرة واحدة للصور منخفضة الدقة أو التالفة، على حاسوبك: أضافت Topaz Labs النسخة المحلية في v1.8.2.** وهو تطبيق مغلق المصدر بالاشتراك لنظامي Mac وWindows، مع معالجة محلية («Your files never leave your computer» بحسب Topaz) ووضع سحابي اختياري.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Topaz Photo التجربة؟",
        "answer": "يستحق التجربة إن أردت إزالة الضوضاء وزيادة الحدّة واستعادة الوجوه والتكبير في تطبيق واحد يعالج على حاسوبك: بحسب Topaz تبقى ملفاتك على جهازك في المعالجة المحلية، ومنذ v1.8.2 يعمل Wonder 4 محليًا أيضًا. ويلزم اشتراك.",
        "bullets": [
          "مغلق المصدر وبالاشتراك فقط: خطة Personal تبدأ من 25 دولارًا شهريًا مع التزام سنوي، وفق أسعار الشركة؛ ولا تذكر الصفحات التي قرأناها تجربة مجانية.",
          "يعمل على Mac (Apple Silicon وIntel) وWindows، بما فيها إصدارات Snapdragon؛ تطبيق مستقل أو إضافة.",
          "يحلّ Topaz Photo محل Photo AI المتوقف؛ وTopaz Studio هي الحزمة التي تتضمنه.",
          "يُتحقق من الترخيص شهريًا؛ وتذكر Topaz إمكانية الاستخدام دون اتصال حتى شهر واحد.",
          "أحدث إصدار v1.8.3 بتاريخ 17 ديسمبر 2026."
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
        "label": "ما هو Topaz Photo؟",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo وPhoto AI وTopaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "البدء: خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات الرئيسية",
        "anchor": "key-features"
      },
      {
        "label": "أين يعمل الذكاء الاصطناعي",
        "anchor": "ai-features"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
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
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "نقاط للتحقق منها قبل الشراء",
        "anchor": "who-should-not-use"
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
            "text": "Topaz Photo تطبيق مدفوع ومغلق المصدر لأنظمة Mac وWindows، بالاشتراك فقط، لزيادة حدّة الصور وإزالة الضوضاء وتكبيرها واستعادة الوجوه فيها، ويمكنه وفق Topaz Labs المعالجة على حاسوبك أو بشكل اختياري في سحابتها."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته على جهاز Mac أو حاسوب Windows وتفتح صورك فيه أو في برنامج مضيف مثل Lightroom Classic ثم تختار أداة ذكاء اصطناعي؛ وتقول Topaz إن معظم النماذج تُعالَج على جهازك، بينما يمكن إرسال بعض النماذج التوليدية مثل Wonder إلى خوادم Topaz."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار v1.8.3 مؤرخ في 17 ديسمبر 2026، أي قبل هذه المراجعة بسبعة أيام، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الشركة: Topaz Labs Inc. في دالاس بولاية تكساس، وفق صفحة شروطها.",
          "النطاق: تحسين الصور، وليس مساعد دردشة أو نموذج لغة؛ وTopaz Video وTopaz Gigapixel منتجان منفصلان.",
          "الترخيص: بالاشتراك فقط؛ وتذكر Topaz أن الوصول يتوقف عند انتهاء الاشتراك وأن التطبيق يتحقق من الترخيص شهريًا.",
          "السحابة اختيارية؛ وفي المعالجة المحلية تبقى ملفاتك على حاسوبك وفق Topaz Labs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى موقع Topaz Labs وتوثيقها وصفحة الخصوصية وملاحظات الإصدار، وقد فُحصت في 24 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق، لذا لم تُقيَّم جودة الصورة ولا السرعة ولا سلوك الشبكة الفعلي."
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "ما هو Topaz Photo؟",
        "content": [
          "**Topaz Photo هو تطبيق سطح المكتب من Topaz Labs لتحسين الصور: مجموعة أدوات ذكاء اصطناعي لإزالة الضوضاء وزيادة الحدّة واستعادة التركيز واستعادة الوجوه وضبط الإضاءة واللون وإزالة الغبار والأجسام والتكبير.** وفق صفحة المنتج يعمل على Mac وWindows، بشكل مستقل أو كإضافة لـ Photoshop وLightroom Classic وCapture One وتطبيق الصور من Apple، مع Affinity Photos بتثبيت يدوي. تصفه Topaz بأنه الخطوة الأخيرة قبل اكتمال الصورة وتقول إن النماذج دُرّبت على ملايين الصور.",
          "الناشر هو Topaz Labs Inc.، 5100 Belt Line Rd، دالاس، تكساس، وفق صفحة شروطها. وتبيع Topaz Labs أيضًا Topaz Video وTopaz Gigapixel كتطبيقين منفصلين لسطح المكتب إضافة إلى تطبيقات الويب والجوال؛ وتغطي هذه المراجعة Topaz Photo فقط."
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo وPhoto AI وTopaz Studio",
        "content": [
          "**تظهر ثلاثة أسماء في صفحات Topaz Labs: Topaz Photo هو التطبيق الحالي، وPhoto AI سلفه المتوقف، وTopaz Studio حزمة.**"
        ],
        "items": [
          "**Topaz Photo.** التطبيق الحالي، ويُباع بالاشتراك. وتقول Topaz إنه يتضمن جميع نماذج Photo AI إضافة إلى نماذج أحدث مثل Denoise Max ونماذج Wonder.",
          "**Photo AI.** يصفه توثيق Topaz بأنه متوقف: آخر إصدار v4.0.4، وكان ترخيصًا دائمًا مرتبطًا بالإصدار المشترى ولا يتلقى تحديثات للنماذج. وتقول الصفحة نفسها إنه يبقى صالحًا للاستخدام إذا كان يلبي احتياجك.",
          "**Topaz Studio.** حزمة تضم Topaz Video وTopaz Photo وTopaz Gigapixel وTopaz for Mobile وTopaz for Web، وتتضمن أيضًا وفق صفحة الأسعار أرصدة شهرية لفيديو السحابة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**Topaz Photo تنزيل ببرنامج تثبيت لأنظمة Mac وWindows؛ وتحتاج إلى اشتراك نشط لاستخدامه.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "الخيار": "التنزيل",
            "طريقة الحصول عليه": "[صفحة تنزيلات Topaz](https://www.topazlabs.com/downloads): Apple Silicon وIntel Mac وWindows وSnapdragon"
          },
          {
            "الخيار": "خطة Personal",
            "طريقة الحصول عليه": "25 دولارًا شهريًا بالتزام سنوي، أو 199 دولارًا سنويًا، أو 39 دولارًا شهريًا قابلة للإلغاء"
          },
          {
            "الخيار": "خطة Pro",
            "طريقة الحصول عليه": "50 دولارًا شهريًا (599 دولارًا تُحاسب سنويًا) أو 63 دولارًا شهريًا على 12 شهرًا"
          },
          {
            "الخيار": "Topaz Studio",
            "طريقة الحصول عليه": "حزمة: 69 دولارًا شهريًا، أو 49 دولارًا شهريًا بالتزام سنوي، أو 499 دولارًا سنويًا"
          },
          {
            "الخيار": "تجربة مجانية",
            "طريقة الحصول عليه": "غير مذكورة في الصفحات التي قرأناها؛ وتذكر الأسئلة الشائعة مهلة استرداد يومين"
          },
          {
            "الخيار": "ملاحظات الإصدار",
            "طريقة الحصول عليه": "[Topaz Photo v1.8.3، 17 ديسمبر 2026](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "الخيار": "صفحة الخصوصية",
            "طريقة الحصول عليه": "[صفحة خصوصية Topaz Labs](https://www.topazlabs.com/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "لا توجد: برنامج مملوك"
          }
        ],
        "note": "الإصدار المراجَع: Topaz Photo v1.8.3، صدر في 17 ديسمبر 2026. الأسعار هي أرقام الدولار في صفحة منتج Topaz Labs كما قُرئت في 24 ديسمبر 2026؛ وتقول صفحة العملة لدى Topaz إن جميع المشتريات تُعالَج بالدولار الأمريكي وقد تُضاف ضرائب عند الدفع. تصف صفحة الأسعار خطة Personal بأنها «limited commercial use» (للمؤسسات التي تقل إيراداتها السنوية عن مليون دولار) وPro بأنها استخدام تجاري كامل، وتذكر الأسئلة الشائعة جهازًا واحدًا في الوقت نفسه ما لم تشترِ Pro. تحقق من كل شيء عند الدفع."
      },
      "setup": {
        "id": "setup",
        "title": "البدء: خطوات الإعداد",
        "content": [
          "**الترتيب وفق [دليل البدء السريع من Topaz](https://docs.topazlabs.com/topaz-photo/quick-start).**"
        ],
        "numberedItems": [
          "اشترك وسجّل الدخول إلى حساب Topaz ونزّل المثبّت من My Apps.",
          "شغّل المثبّت واتبع المعالج.",
          "افتح التطبيق وسجّل الدخول؛ يُفتح المتصفح للتحقق.",
          "عند أول تشغيل اختر ما إذا كان Autopilot يطبّق التحسينات تلقائيًا.",
          "استورد صورة، وراجع الاقتراح أو أضف تحسينًا، واضبطه في تبويب Controls.",
          "اضغط Export Image واختر الصيغة والمجلد ثم Save."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يذكر توثيق Topaz نظام Windows 10 (الإصدار 19045 أو أحدث) أو Windows 11 أو macOS 13 أو أحدث، و16 GB من الذاكرة على الأقل، وفي Windows بطاقة رسومات بذاكرة فيديو 6 GB.**"
        ],
        "columns": [
          "البند",
          "ما تقوله Topaz Labs"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تقوله Topaz Labs": "Windows 10 (الإصدار 19045+) أو 11؛ معالج Intel أو AMD يدعم AVX؛ بطاقة NVIDIA أو AMD أو Intel Arc بذاكرة VRAM 6 GB"
          },
          {
            "البند": "ذاكرة Windows والقرص",
            "ما تقوله Topaz Labs": "حد أدنى 16 GB من الذاكرة (24 GB للتكبير الكبير)؛ 60 GB على C: وإضافة 5 GB مؤقتة"
          },
          {
            "البند": "Mac بمعالج Apple Silicon",
            "ما تقوله Topaz Labs": "macOS 13+، والنماذج التوليدية تتطلب macOS 14+؛ حد أدنى 16 GB من الذاكرة؛ 88 GB قرص"
          },
          {
            "البند": "Mac بمعالج Intel",
            "ما تقوله Topaz Labs": "macOS 13، معالج Intel من 2016 أو أحدث، ذاكرة 16 GB، VRAM 4 GB (يوصى بـ 8 GB)، قرص 88 GB"
          },
          {
            "البند": "الموصى به",
            "ما تقوله Topaz Labs": "Windows 11، ذاكرة 24 GB، VRAM بحجم 8 GB أو أكثر؛ أو Apple من فئة M Pro أو Max أو Ultra بذاكرة 24 GB أو أكثر"
          },
          {
            "البند": "Wonder 4 محليًا",
            "ما تقوله Topaz Labs": "منشور الإصدار: بطاقة NVIDIA أو AMD بذاكرة VRAM 8 GB، أو Apple Silicon بذاكرة 16 GB على الأقل"
          },
          {
            "البند": "التحقق من الترخيص",
            "ما تقوله Topaz Labs": "مصادقة شهرية؛ حتى شهر واحد دون اتصال؛ الإنترنت للتثبيت والتحديث والسحابة"
          }
        ],
        "note": "هذه الأرقام من توثيق Topaz Labs ومنشور إصدار. وتذكر الأسئلة الشائعة في صفحة المنتج macOS 12 إلى 15، وهذا يختلف عن التوثيق."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات الرئيسية",
        "content": [
          "**كل ما يلي مأخوذ من صفحة منتج Topaz Labs وتوثيقها وملاحظات إصداراتها.**"
        ],
        "items": [
          "**أدوات التحسين.** Denoise (بما فيه RAW Denoise وDenoise Max) وSharpen وSuper Focus وDust & Scratch وRemove Object وSpot Healing وAdjust Lighting وBalance Color وRecover Faces وPreserve Text وGrain.",
          "**التكبير.** نماذج Upscale: Standard وStandard Max وHigh Fidelity وLow Resolution وGraphics وRecover 3، ونماذج Wonder بنقرة واحدة للصور منخفضة الدقة أو التالفة.",
          "**سير العمل.** تطبيق مستقل أو إضافة لـ Photoshop وLightroom Classic وCapture One وتطبيق الصور من Apple؛ ويذكر التوثيق المعالجة الدفعية لكن ليس للتحسينات التوليدية.",
          "**أحدث الإصدارات.** يصلح v1.8.3 (17 ديسمبر 2026) بطء أول استخدام لـ Wonder على أجهزة Mac بمعالج Apple M6 وفشل Wonder على أجهزة AMD؛ وأضاف v1.8.2 (19 نوفمبر 2026) نسخة محلية من Wonder 4."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "أين يعمل الذكاء الاصطناعي",
        "content": [
          "**تقدّم Topaz Labs وضعين للمعالجة: المعالجة المحلية، الموصوفة بعبارة «Your files never leave your computer»، والمعالجة السحابية الاختيارية على خوادم Topaz.** وفق التوثيق تُعالَج معظم النماذج محليًا على نظام يستوفي المواصفات الموصى بها؛ ولا يوصف مساعد دردشة ولا نموذج لغة."
        ],
        "columns": [
          "البند",
          "أين يعمل وفق Topaz Labs"
        ],
        "rows": [
          {
            "البند": "المعالجة المحلية",
            "أين يعمل وفق Topaz Labs": "متاحة في الخطط؛ «unlimited local rendering»"
          },
          {
            "البند": "المعالجة السحابية",
            "أين يعمل وفق Topaz Labs": "اختيارية؛ «unlimited» للصور دون أرصدة"
          },
          {
            "البند": "Dust & Scratch وSuper Focus",
            "أين يعمل وفق Topaz Labs": "مذكوران كقابلين لاستخدام السحابة"
          },
          {
            "البند": "Standard Max وWonder",
            "أين يعمل وفق Topaz Labs": "مذكوران كقابلين لاستخدام السحابة؛ للصور الصغيرة إلى المتوسطة"
          },
          {
            "البند": "Recover Faces v3 وRecover v3",
            "أين يعمل وفق Topaz Labs": "مذكوران كنماذج سحابية في مقارنة Photo AI"
          },
          {
            "البند": "Wonder 1",
            "أين يعمل وفق Topaz Labs": "صفحة الأسعار: وصول سحابي في Personal ووصول محلي في Pro"
          },
          {
            "البند": "Wonder 4",
            "أين يعمل وفق Topaz Labs": "صفحة الأسعار: وصول سحابي؛ منشور الإصدار: أُضيفت نسخة محلية"
          }
        ],
        "note": "هذه أقوال Topaz Labs نفسها، وتختلف صفحتان من صفحاتها بشأن Wonder 4. لا تنشر Topaz أوزان النماذج. تتضمن خطط Studio أرصدة فيديو سحابية تخص Topaz Video وليس معالجة الصور."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**تأتي Topaz بنماذج صور خاصة بها، وبحسب وثائقها يعالَج معظمها على حاسوبك؛ ولا تذكر الصفحات التي قرأناها إمكانية تحميل نماذجك الخاصة.**",
          "أضاف [منشور الإصدار v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) نسخة Wonder 4 المحلية. وتتطلب بطاقة NVIDIA أو AMD بذاكرة 8 GB أو Mac بمعالج Apple Silicon وذاكرة 16 GB، وتنصح بتجنب الصور الضخمة جدًا في المعالجة المحلية."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "content": [
          "**مسارات عمل تصفها وثائق Topaz:**"
        ],
        "items": [
          "صور RAW من Lightroom Classic: استخدم File > Plug-in Extras > Process with Topaz Photo ثم اضبط الإضاءة واللون على ملف DNG المُعاد ([الدليل](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)).",
          "ملفات JPEG أو TIFF من Lightroom Classic: استخدم Photo > Edit In > Topaz Photo وأبقِ «Edit a Copy».",
          "الدفعات: حدد عدة ملفات وافتح خيارات الدفعة بالزر الأيمن وصدّرها في قائمة واحدة.",
          "المسحات الصغيرة أو التالفة: جرّب نموذج Wonder محليًا أو بالوضع السحابي الاختياري."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**من صفحتي [استكشاف الأخطاء](https://docs.topazlabs.com/topaz-photo/troubleshooting) و[إضافة Lightroom](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic):**"
        ],
        "items": [
          "إرسال ملفات RAW عبر المحرر الخارجي بدل إضافة RAW: عندها لا يتاح RAW Denoise.",
          "اختيار «Overwrite» بدل «Edit a Copy» في Lightroom: تحذّر Topaz من تعارضات.",
          "انتظار ظهور الإضافة في برنامج كان مفتوحًا أثناء التثبيت: أغلقه وأعد تشغيل المثبّت.",
          "في Mac نسيان منح التطبيق المضيف صلاحية الوصول الكامل إلى القرص عند تعطل الإضافة.",
          "الحكم على السرعة من التثبيت الأول، وهو بطيء لأن النماذج تُثبّت محليًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بالنسبة إلى المعالجة المحلية تقول صفحة منتج Topaz Labs «Your files never leave your computer»؛ أما المعالجة السحابية فتنقل المعالجة إلى خوادم Topaz البعيدة.** لا يصف توثيق المعالجة السحابية ما يُرفع ولا مدة الاحتفاظ به ولا ما إذا كان يُحذف، ويحيل إلى سياسة الخصوصية العامة.",
          "تدفقات بيانات أخرى في المصادر: تقول صفحة الخصوصية إن Topaz تجمع معلومات الحساب والاتصال وبيانات الجهاز والاستخدام والمعلومات التي تقدمها عند الشراء أو الاتصال بالدعم، وإنها لا تبيع المعلومات الشخصية ولا تشاركها للإعلانات الموجّهة. ووفق التوثيق يتحقق التطبيق شهريًا ويحتاج إلى اتصال بالإنترنت للتثبيت والتحديثات والمعالجة السحابية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من الشركة وليست نتائج تدقيق. صور الأشخاص الذين يمكن التعرف عليهم بيانات شخصية في كثير من البلدان؛ تحقق من القواعد التي تنطبق عليك قبل إرسالها إلى أي خدمة سحابية. هذه ليست استشارة قانونية."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المصورون على Mac أو Windows** الذين يريدون إزالة الضوضاء وزيادة الحدّة واستعادة الوجوه والتكبير في تطبيق واحد أو داخل Lightroom Classic وPhotoshop، ويقبلون الاشتراك.",
          "**المهتمون بالخصوصية** الذين يريدون إبقاء المعالجة على أجهزتهم وفق الوضع المحلي لدى Topaz Labs، وتجنب الوضع السحابي الاختياري.",
          "**أصحاب العتاد المتواضع** الذين قد يفضلون المعالجة السحابية الاختيارية لدى Topaz ويقبلون أن تذهب هذه الصور إلى خوادمها."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "نقاط للتحقق منها قبل الشراء",
        "items": [
          "**التجربة المجانية.** لا تذكر الصفحات التي قرأناها أي تجربة؛ وتذكر الأسئلة الشائعة مهلة استرداد يومين.",
          "**التعامل مع الصور السحابية.** لا تذكر الصفحات التي قرأناها مدة تخزين الصور المعالجة في السحابة ولا ما إذا كانت تُستخدم في التدريب.",
          "**Wonder 4.** تدرجه صفحة الأسعار كوصول سحابي، بينما يقول منشور الإصدار بتاريخ 19 نوفمبر 2026 إن هناك نسخة محلية.",
          "**دعم macOS.** يذكر التوثيق macOS 13 أو أحدث؛ وتذكر الأسئلة الشائعة في صفحة المنتج macOS 12 إلى 15."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "content": [
          "هذه الأدوات الثلاث التي راجعناها هي أقرب بدائل تحسين الصور في الدليل."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "AGPL-3.0؛ مجاني وفق مطوره",
            "الفرق الرئيسي": "مكبّر صور مفتوح المصدر لسطح المكتب؛ للتكبير فقط"
          },
          {
            "التطبيق": "[chaiNNer](/ar/power-local-llm/chainner-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "GPL-3.0؛ مجاني وفق مطوره",
            "الفرق الرئيسي": "محرر عقد يربط خطوات التكبير والترميم؛ أكثر تقنية"
          },
          {
            "التطبيق": "[ACDSee Photo Studio Ultimate](/ar/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "ترخيص دائم / مغلق المصدر",
            "الفرق الرئيسي": "مدير صور ومحرر RAW بذكاء اصطناعي محلي وسحابي وفق ACDSee؛ لـ Windows فقط"
          }
        ],
        "note": "تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته الخاصة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Topaz Photo نموذج لغوي كبير محلي؟",
            "a": "لا. تصف المصادر نماذج لتحسين الصور لإزالة الضوضاء وزيادة الحدّة والتكبير واستعادة الوجوه، ولا تذكر ميزة دردشة ولا نموذج لغة."
          },
          {
            "q": "هل يعمل Topaz Photo دون اتصال بالإنترنت؟",
            "a": "جزئيًا وفق Topaz Labs: المعالجة المحلية متاحة، لكن التطبيق يتحقق شهريًا ويسمح بما يصل إلى شهر دون اتصال، ويحتاج التثبيت والتحديثات والمعالجة السحابية إلى الإنترنت."
          },
          {
            "q": "ما ميزات Topaz Photo التي تستخدم السحابة؟",
            "a": "تذكر Topaz أن Dust & Scratch وSuper Focus وStandard Max وWonder تحسينات يمكنها استخدام المعالجة السحابية الاختيارية؛ وتذكر صفحة مقارنتها مع Photo AI أيضًا Recover Faces v3 وRecover v3."
          },
          {
            "q": "كم يكلّف Topaz Photo؟",
            "a": "في صفحة منتج Topaz تبلغ خطة Personal 25 دولارًا شهريًا بالتزام سنوي أو 199 دولارًا سنويًا أو 39 دولارًا شهريًا دون التزام، وتبلغ Pro 50 دولارًا شهريًا (599 دولارًا تُحاسب سنويًا) أو 63 دولارًا شهريًا. وتقول Topaz إن المعالجة السحابية للصور غير محدودة في هذه الخطط ولا تحتاج إلى أرصدة."
          },
          {
            "q": "هل Topaz Photo هو نفسه Photo AI؟",
            "a": "لا. وفق Topaz فإن Photo AI هو السلف المتوقف (آخر إصدار v4.0.4، ترخيص دائم)، وTopaz Photo هو تطبيق الاشتراك الذي يتضمن نماذجه ونماذج أحدث."
          },
          {
            "q": "هل يعمل مع Lightroom أو Photoshop؟",
            "a": "نعم وفق Topaz: يعمل كإضافة لـ Photoshop وLightroom Classic وCapture One وتطبيق الصور من Apple، مع Affinity Photos بتثبيت يدوي، أو كتطبيق مستقل."
          },
          {
            "q": "هل أستطيع تجربته أولًا؟",
            "a": "لا تذكر الصفحات التي قرأناها تجربة مجانية. وتقول الأسئلة الشائعة في صفحة المنتج إن Topaz تعيد المبلغ كاملًا إذا طلبت ذلك خلال يومين من الشراء."
          },
          {
            "q": "هل ما زال يُصان؟",
            "a": "نعم وفق الأدلة التي قرأناها: نشرت Topaz الإصدار v1.8.3 في 17 ديسمبر 2026 والإصدار v1.8.2 في 19 نوفمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Topaz Photo المصورين الذين يريدون تطبيق تحسين واحدًا يعالج على حاسوبهم، بما في ذلك Wonder 4 الآن، ويعمل إضافةً في المحررات الشائعة. وهو مغلق المصدر وبالاشتراك فقط مع تحقق شهري من الترخيص، ولا تبيّن الصفحات التي قرأناها كيف تُعامَل الصور المعالجة في السحابة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج Topaz Photo](https://www.topazlabs.com/topaz-photo) — الميزات وأوضاع المعالجة والخطط والأسعار والأسئلة الشائعة، فُحصت في 24 ديسمبر 2026.",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — الترخيص والمصادقة والنماذج المحلية والسحابية، فُحصت في 24 ديسمبر 2026.",
          "[المعالجة السحابية في Topaz Photo](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — الوضع السحابي الاختياري والتحسينات المؤهلة، فُحصت في 24 ديسمبر 2026.",
          "[متطلبات نظام Topaz Photo](https://docs.topazlabs.com/topaz-photo/system-requirements) — الحد الأدنى والموصى به لـ Windows وMac، فُحصت في 24 ديسمبر 2026.",
          "[صفحة العملة لدى Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — الأسعار تُعالَج بالدولار الأمريكي، فُحصت في 24 ديسمبر 2026.",
          "[شروط Topaz Labs](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — اسم الشركة وعنوانها في دالاس بولاية تكساس، فُحصت في 24 ديسمبر 2026.",
          "[صفحة خصوصية Topaz Labs](https://www.topazlabs.com/privacy) — ملخص للبيانات التي تُجمع، فُحصت في 24 ديسمبر 2026.",
          "[منشور إصدار Topaz Photo v1.8.3](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — صدر في 17 ديسمبر 2026.",
          "[منشور إصدار Topaz Photo v1.8.2](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — Wonder 4 محليًا، صدر في 19 نوفمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — مكبّر صور بالذكاء الاصطناعي مفتوح المصدر لسطح المكتب.",
          "[مراجعة chaiNNer](/ar/power-local-llm/chainner-review) — محرر صور قائم على العقد يربط التكبير بالذكاء الاصطناعي والترميم.",
          "[مراجعة ACDSee Photo Studio Ultimate](/ar/power-local-llm/acdsee-photo-studio-ultimate-review) — مدير صور لـ Windows بميزات ذكاء اصطناعي محلية وسحابية.",
          "[دليل برامج LLM المحلية](/ar/directory) — الكتالوج الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    "title": "Topaz Photo 리뷰: Wonder 4 로컬 실행, 가격과 사양",
    "seoTitle": "Topaz Photo 리뷰: Wonder 4 로컬 실행, 가격과 사양",
    "intro": "Topaz Photo는 Topaz Labs가 만든 Mac·Windows용 비공개 소스 AI 사진 보정 소프트웨어로, 구독으로만 판매됩니다. Topaz Labs에 따르면 이미지를 내 컴퓨터에서 렌더링할 수 있고 선택적으로 Topaz 클라우드에서도 렌더링할 수 있으며, 독립 실행형으로 또는 Photoshop, Lightroom Classic 같은 편집기의 플러그인으로 사용할 수 있습니다. 이 리뷰는 2026년 12월 24일에 확인한 제작사의 제품 페이지, 문서, 개인정보 페이지, 릴리스 노트를 바탕으로 합니다. 최신 버전 v1.8.3은 2026년 12월 17일에 공개되었습니다.",
    "metaDescription": "Topaz Photo 리뷰: Topaz에 따르면 이제 Wonder 4를 내 GPU나 Apple Silicon Mac에서 로컬로 렌더링할 수 있습니다. 구독 가격, 시스템 요구 사항, 설치 단계.",
    "twitterDescription": "Topaz Photo 리뷰: Topaz Labs에 따르면 v1.8.2부터 Wonder 4가 저해상도 사진을 내 컴퓨터에서 복원합니다.",
    "audience": "Mac 또는 Windows에서 Topaz Labs에 따라 Topaz Photo의 어떤 도구가 내 컴퓨터에서 렌더링되고 어떤 도구가 클라우드를 쓸 수 있는지, 구독에 무엇이 포함되는지 알고 싶은 사진가.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Topaz Photo 리뷰",
    "targetKeywords": [
      "topaz photo 리뷰",
      "topaz photo photo ai 차이",
      "topaz photo 로컬 렌더링",
      "topaz photo 클라우드 렌더링",
      "topaz photo 시스템 요구 사양",
      "topaz photo 구독 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Photo는 저해상도·손상 사진을 한 번의 클릭으로 복원하는 Wonder 4를 내 컴퓨터에서 실행할 수 있습니다. Topaz Labs가 v1.8.2에서 로컬 버전을 추가했습니다.** Mac·Windows용 비공개 소스 구독 앱으로, 로컬 렌더링(Topaz 설명: “Your files never leave your computer”)과 선택형 클라우드 모드를 제공합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Topaz Photo는 쓸 만합니까?",
        "answer": "노이즈 제거, 선명화, 얼굴 복원, 확대를 내 컴퓨터에서 렌더링하는 앱 하나로 원한다면 써 볼 만합니다. Topaz에 따르면 로컬 렌더링에서는 파일이 내 기기에 남고, v1.8.2부터 Wonder 4도 로컬로 실행됩니다. 구독이 필요합니다.",
        "bullets": [
          "비공개 소스, 구독 전용: 제작사 가격 페이지에 따르면 Personal은 연간 약정 시 월 $25부터이며, 확인한 페이지에는 무료 체험이 언급되어 있지 않습니다.",
          "Mac(Apple Silicon 및 Intel)과 Windows(Snapdragon 빌드 포함)를 지원하며, 독립 실행형 앱 또는 플러그인으로 사용합니다.",
          "Topaz Photo는 단종된 Photo AI를 대체하며, Topaz Studio는 이를 포함한 번들입니다.",
          "라이선스는 매월 확인되며, Topaz는 최대 한 달의 오프라인 사용을 명시합니다.",
          "최신 릴리스는 2026년 12월 17일자 v1.8.3입니다."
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
        "label": "Topaz Photo란?",
        "anchor": "what-is-topaz-photo"
      },
      {
        "label": "Topaz Photo, Photo AI, Topaz Studio",
        "anchor": "photo-ai-and-studio"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "시작하기: 설치 단계",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "AI가 실행되는 위치",
        "anchor": "ai-features"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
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
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "구매 전 확인할 점",
        "anchor": "who-should-not-use"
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
            "text": "Topaz Photo는 사진의 선명화, 노이즈 제거, 확대, 얼굴 복원을 하는 유료 비공개 소스 Mac·Windows 앱으로 구독 전용이며, Topaz Labs에 따르면 내 컴퓨터에서 또는 선택적으로 Topaz 클라우드에서 렌더링할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "Mac이나 Windows PC에 설치한 뒤 앱 안에서 또는 Lightroom Classic 같은 호스트에서 사진을 열고 AI 도구를 고릅니다. Topaz에 따르면 대부분의 모델은 내 컴퓨터에서 렌더링되며, Wonder 같은 일부 생성형 모델은 Topaz 서버로 보낼 수도 있습니다."
          }
        ],
        "items": [
          "유지보수: 최신 릴리스 v1.8.3은 이 리뷰보다 7일 앞선 2026년 12월 17일자이므로 업데이트 중단 경고는 적용되지 않습니다.",
          "제작사: 이용 약관에 따르면 미국 텍사스주 댈러스의 Topaz Labs Inc.입니다.",
          "범위: 이미지 보정 소프트웨어이며 채팅이나 언어 모델 어시스턴트가 아닙니다. Topaz Video와 Topaz Gigapixel은 별도 제품입니다.",
          "라이선스: 구독 전용입니다. Topaz에 따르면 구독이 만료되면 접근이 중단되며 앱은 라이선스를 매월 확인합니다.",
          "클라우드는 선택 사항입니다. Topaz Labs에 따르면 로컬 렌더링에서는 파일이 내 컴퓨터에 남습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 24일에 확인한 Topaz Labs의 웹사이트, 문서, 개인정보 페이지, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 앱을 설치하지 않았으므로 화질, 속도, 실제 네트워크 동작은 평가하지 않았습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-topaz-photo",
        "title": "Topaz Photo란?",
        "content": [
          "**Topaz Photo는 Topaz Labs의 사진 보정용 데스크톱 앱으로, 노이즈 제거, 선명화, 초점 복원, 얼굴 복원, 조명과 색상 조정, 먼지와 불필요한 물체 제거, 확대를 위한 AI 도구 모음입니다.** 제품 페이지에 따르면 Mac과 Windows에서 독립 실행형으로, 또는 Photoshop, Lightroom Classic, Capture One, Apple 사진의 플러그인으로 동작하며 Affinity Photos는 수동 설치입니다. Topaz는 이미지를 마무리하기 전의 마지막 단계라고 설명하고 모델이 수백만 장의 이미지로 학습되었다고 밝힙니다.",
          "발행처는 이용 약관에 따르면 미국 텍사스주 댈러스(5100 Belt Line Rd)의 Topaz Labs Inc.입니다. Topaz Labs는 Topaz Video와 Topaz Gigapixel을 별도의 데스크톱 앱으로, 그리고 웹·모바일 앱도 판매합니다. 이 리뷰는 Topaz Photo만 다룹니다."
        ]
      },
      "editions": {
        "id": "photo-ai-and-studio",
        "title": "Topaz Photo, Photo AI, Topaz Studio",
        "content": [
          "**Topaz Labs의 페이지에는 세 가지 이름이 나옵니다. Topaz Photo는 현재 앱, Photo AI는 단종된 이전 제품, Topaz Studio는 번들입니다.**"
        ],
        "items": [
          "**Topaz Photo.** 구독으로 판매되는 현재 앱입니다. Topaz에 따르면 Photo AI의 모든 모델과 Denoise Max, Wonder 모델 같은 더 새로운 모델을 포함합니다.",
          "**Photo AI.** Topaz 문서는 단종되었다고 밝힙니다. 마지막 버전은 v4.0.4이며, 구매한 버전에 묶인 영구 라이선스였고 모델 업데이트는 없습니다. 같은 페이지에 따르면 필요를 충족한다면 계속 사용할 수 있습니다.",
          "**Topaz Studio.** Topaz Video, Topaz Photo, Topaz Gigapixel, Topaz for Mobile, Topaz for Web을 묶은 번들이며, 가격 페이지에 따르면 매월 클라우드 영상 크레딧도 포함합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Topaz Photo는 Mac·Windows용 설치 프로그램을 내려받아 사용하며, 사용하려면 유효한 구독이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "입수 방법": "[topazlabs.com](https://www.topazlabs.com/topaz-photo)"
          },
          {
            "항목": "다운로드",
            "입수 방법": "[Topaz 다운로드 페이지](https://www.topazlabs.com/downloads): Apple Silicon, Intel Mac, Windows, Snapdragon"
          },
          {
            "항목": "Personal 요금제",
            "입수 방법": "연간 약정 월 $25, 연 $199, 또는 언제든 해지 가능한 월 $39"
          },
          {
            "항목": "Pro 요금제",
            "입수 방법": "월 $50(연 $599 일시 결제) 또는 12개월 분할 월 $63"
          },
          {
            "항목": "Topaz Studio",
            "입수 방법": "번들: 월 $69, 연간 약정 월 $49, 또는 연 $499"
          },
          {
            "항목": "무료 체험",
            "입수 방법": "확인한 페이지에 언급 없음. FAQ는 구매 후 2일 환불을 명시"
          },
          {
            "항목": "릴리스 노트",
            "입수 방법": "[Topaz Photo v1.8.3, 2026년 12월 17일](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217)"
          },
          {
            "항목": "개인정보 페이지",
            "입수 방법": "[Topaz Labs 개인정보 페이지](https://www.topazlabs.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "없음: 독점 소프트웨어"
          }
        ],
        "note": "확인한 버전: Topaz Photo v1.8.3, 2026년 12월 17일 공개. 가격은 2026년 12월 24일에 확인한 Topaz Labs 제품 페이지의 미국 달러 표기입니다. Topaz의 통화 페이지에 따르면 모든 구매는 미국 달러로 처리되며 결제 시 세금이 추가될 수 있습니다. 가격 페이지는 Personal을 “limited commercial use”(연 매출 100만 달러 미만 조직)로, Pro를 전면적 상업 사용으로 설명하고, FAQ는 Pro를 구매하지 않는 한 한 번에 한 대의 컴퓨터만 쓸 수 있다고 밝힙니다. 결제 시 모든 내용을 확인하십시오."
      },
      "setup": {
        "id": "setup",
        "title": "시작하기: 설치 단계",
        "content": [
          "**순서는 [Topaz 빠른 시작](https://docs.topazlabs.com/topaz-photo/quick-start)을 따릅니다.**"
        ],
        "numberedItems": [
          "구독한 뒤 Topaz 계정에 로그인하고 My Apps에서 설치 파일을 받습니다.",
          "설치 파일을 실행하고 마법사를 따릅니다.",
          "앱을 열고 로그인합니다. 인증을 위해 브라우저가 열립니다.",
          "처음 실행할 때 Autopilot이 보정을 자동 적용할지 선택합니다.",
          "사진 한 장을 가져와 제안을 확인하거나 보정을 추가하고 Controls 탭에서 조정합니다.",
          "Export Image를 누르고 형식과 폴더를 고른 뒤 Save합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**Topaz 문서는 Windows 10(빌드 19045 이상), Windows 11 또는 macOS 13 이상, 최소 16 GB RAM, Windows에서는 비디오 메모리 6 GB의 그래픽 카드를 제시합니다.**"
        ],
        "columns": [
          "항목",
          "Topaz Labs의 설명"
        ],
        "rows": [
          {
            "항목": "Windows",
            "Topaz Labs의 설명": "Windows 10(빌드 19045+) 또는 11, AVX 지원 Intel/AMD CPU, VRAM 6 GB의 NVIDIA·AMD·Intel Arc GPU"
          },
          {
            "항목": "Windows 메모리와 디스크",
            "Topaz Labs의 설명": "최소 RAM 16 GB(대형 확대는 24 GB), C: 드라이브 60 GB와 임시 공간 5 GB"
          },
          {
            "항목": "Mac, Apple Silicon",
            "Topaz Labs의 설명": "macOS 13+, 생성형 모델은 macOS 14+, 최소 RAM 16 GB, 디스크 88 GB"
          },
          {
            "항목": "Mac, Intel",
            "Topaz Labs의 설명": "macOS 13, 2016년 이후 Intel CPU, RAM 16 GB, VRAM 4 GB(권장 8 GB), 디스크 88 GB"
          },
          {
            "항목": "권장",
            "Topaz Labs의 설명": "Windows 11, RAM 24 GB, VRAM 8 GB 이상, 또는 24 GB 이상의 Apple M 시리즈 Pro·Max·Ultra"
          },
          {
            "항목": "로컬 Wonder 4",
            "Topaz Labs의 설명": "릴리스 게시글: VRAM 8 GB의 NVIDIA 또는 AMD GPU, 또는 RAM 최소 16 GB의 Apple Silicon"
          },
          {
            "항목": "라이선스 확인",
            "Topaz Labs의 설명": "매월 인증, 오프라인 최대 1개월, 설치·업데이트·클라우드에는 인터넷 필요"
          }
        ],
        "note": "제품 페이지 FAQ는 macOS 12~15를 제시하여 문서와 다릅니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래 내용은 모두 Topaz Labs의 제품 페이지, 문서, 릴리스 노트에 근거합니다.**"
        ],
        "items": [
          "**보정 도구.** Denoise(RAW Denoise와 Denoise Max 포함), Sharpen, Super Focus, Dust & Scratch, Remove Object, Spot Healing, Adjust Lighting, Balance Color, Recover Faces, Preserve Text, Grain.",
          "**확대.** Upscale 모델(Standard, Standard Max, High Fidelity, Low Resolution, Graphics, Recover 3)과 저해상도 또는 손상된 이미지를 위한 원클릭 Wonder 모델.",
          "**작업 흐름.** 독립 실행형 앱 또는 Photoshop, Lightroom Classic, Capture One, Apple 사진의 플러그인. 문서에는 일괄 처리가 나오지만 생성형 보정에는 적용되지 않습니다.",
          "**최근 릴리스.** v1.8.3(2026년 12월 17일)은 Apple M6 Mac에서 Wonder 첫 사용 시 멈추는 문제와 AMD 컴퓨터에서 Wonder가 실패하는 문제를 수정했고, v1.8.2(2026년 11월 19일)는 Wonder 4의 로컬 버전을 추가했습니다."
        ]
      },
      "aiFeatures": {
        "id": "ai-features",
        "itemHeadings": true,
        "title": "AI가 실행되는 위치",
        "content": [
          "**Topaz Labs는 두 가지 렌더링 모드를 제공합니다. “Your files never leave your computer”라고 설명되는 로컬 렌더링과, Topaz 서버에서 처리하는 선택형 클라우드 렌더링입니다.** 문서에 따르면 권장 사양을 충족하는 시스템에서는 대부분의 모델이 로컬에서 렌더링되며, 채팅 어시스턴트나 언어 모델은 설명되어 있지 않습니다."
        ],
        "columns": [
          "항목",
          "Topaz Labs에 따른 실행 위치"
        ],
        "rows": [
          {
            "항목": "로컬 렌더링",
            "Topaz Labs에 따른 실행 위치": "요금제에서 제공, “unlimited local rendering”"
          },
          {
            "항목": "클라우드 렌더링",
            "Topaz Labs에 따른 실행 위치": "선택 사항, 이미지는 “unlimited”이며 크레딧 불필요"
          },
          {
            "항목": "Dust & Scratch, Super Focus",
            "Topaz Labs에 따른 실행 위치": "클라우드 처리 가능으로 기재"
          },
          {
            "항목": "Standard Max, Wonder",
            "Topaz Labs에 따른 실행 위치": "클라우드 가능으로 기재, 소·중형 이미지용"
          },
          {
            "항목": "Recover Faces v3, Recover v3",
            "Topaz Labs에 따른 실행 위치": "Photo AI 비교 페이지에서 클라우드 모델로 언급"
          },
          {
            "항목": "Wonder 1",
            "Topaz Labs에 따른 실행 위치": "가격 페이지: Personal은 클라우드, Pro는 로컬 이용"
          },
          {
            "항목": "Wonder 4",
            "Topaz Labs에 따른 실행 위치": "가격 페이지: 클라우드 이용, 릴리스 게시글: 로컬 버전 추가"
          }
        ],
        "note": "이는 Topaz Labs 자신의 설명이며, Wonder 4에 대해서는 두 페이지의 내용이 다릅니다. Topaz는 모델 가중치를 공개하지 않습니다. Studio 요금제의 클라우드 영상 크레딧은 Topaz Video용이며 이미지 렌더링과는 관계가 없습니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**Topaz는 자체 이미지 모델을 제공하며 문서에 따르면 대부분 내 컴퓨터에서 렌더링합니다. 확인한 페이지에는 사용자 모델을 불러오는 기능이 나오지 않습니다.**",
          "[v1.8.2 게시글](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899)에서 Wonder 4 Local이 추가됐습니다. VRAM 8 GB의 NVIDIA·AMD 카드나 RAM 16 GB의 Apple Silicon Mac이 필요하며, 로컬 렌더링에서는 지나치게 큰 이미지를 피하라고 권합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "content": [
          "**Topaz 문서에 나온 작업 흐름:**"
        ],
        "items": [
          "Lightroom Classic의 RAW 사진: File > Plug-in Extras > Process with Topaz Photo를 쓴 뒤 돌아온 DNG에서 밝기와 색을 조정합니다([안내](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic)).",
          "Lightroom Classic의 JPEG·TIFF: Photo > Edit In > Topaz Photo를 쓰고 “Edit a Copy”를 유지합니다.",
          "일괄 처리: 여러 파일을 선택하고 오른쪽 클릭으로 일괄 옵션을 열어 한 대기열로 내보냅니다.",
          "작거나 손상된 스캔: Wonder 모델을 로컬이나 선택형 클라우드 모드로 시도합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "content": [
          "**[문제 해결](https://docs.topazlabs.com/topaz-photo/troubleshooting)과 [Lightroom 플러그인](https://docs.topazlabs.com/topaz-photo/plugins/lightroom-classic) 페이지 기준:**"
        ],
        "items": [
          "RAW 파일을 RAW 플러그인 대신 외부 편집기로 보내기: RAW Denoise를 쓸 수 없게 됩니다.",
          "Lightroom에서 “Edit a Copy” 대신 “Overwrite” 선택하기: Topaz는 충돌이 난다고 경고합니다.",
          "설치 중 열려 있던 프로그램에서 플러그인을 찾기: 닫고 설치 파일을 다시 실행합니다.",
          "Mac에서 플러그인이 실패할 때 호스트 앱의 전체 디스크 접근 권한을 빠뜨리기.",
          "첫 설치로 속도를 판단하기: 모델을 로컬에 설치하므로 첫 설치는 느립니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 렌더링에 대해 Topaz Labs의 제품 페이지는 “Your files never leave your computer”라고 밝히지만, 클라우드 렌더링은 처리를 Topaz의 원격 서버로 옮깁니다.** 클라우드 렌더링 문서는 무엇이 업로드되는지, 얼마나 보관되는지, 삭제되는지를 설명하지 않고 일반 개인정보 처리방침으로 안내합니다.",
          "출처에 나온 다른 데이터 흐름: 개인정보 페이지에 따르면 Topaz는 계정·연락처 정보, 기기 및 사용 데이터, 구매나 지원 문의 시 제공한 정보를 수집하며, 타깃 광고를 위해 개인정보를 판매하거나 공유하지 않는다고 합니다. 문서에 따르면 앱은 매월 인증하며 설치, 업데이트, 클라우드 렌더링에는 인터넷 연결이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사의 설명이며 감사 결과가 아닙니다. 식별 가능한 사람의 사진은 많은 국가에서 개인정보에 해당하므로, 클라우드 서비스로 보내기 전에 본인에게 적용되는 규정을 확인하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**Mac 또는 Windows 사진가**로, 노이즈 제거, 선명화, 얼굴 복원, 확대를 하나의 앱 또는 Lightroom Classic과 Photoshop 안에서 하고 싶고 구독을 받아들일 수 있는 분.",
          "**개인정보를 중시하는 사용자**로, Topaz Labs의 로컬 모드에 따라 렌더링을 자신의 컴퓨터에서 하고 선택형 클라우드 모드는 피하려는 분.",
          "**하드웨어 사양이 높지 않은 사용자**로, Topaz의 선택형 클라우드 렌더링을 선호하고 해당 이미지가 Topaz 서버로 전송되는 것을 받아들일 수 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "구매 전 확인할 점",
        "items": [
          "**무료 체험.** 확인한 페이지에는 언급이 없으며, FAQ는 구매 후 2일 환불을 명시합니다.",
          "**클라우드 이미지 처리.** 확인한 페이지는 클라우드에서 렌더링한 이미지를 얼마나 보관하는지, 학습에 쓰는지 밝히지 않습니다.",
          "**Wonder 4.** 가격 페이지는 클라우드 이용으로 기재했지만, 2026년 11월 19일 릴리스 게시글은 로컬 버전이 있다고 밝힙니다.",
          "**macOS 지원.** 문서는 macOS 13 이상, 제품 페이지 FAQ는 macOS 12~15를 제시합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "content": [
          "디렉터리에서 이미지 보정에 가장 가까운 것은 리뷰를 마친 이 세 가지입니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "AGPL-3.0, 개발자에 따르면 무료",
            "주요 차이": "오픈 소스 데스크톱 확대 도구, 확대 전용"
          },
          {
            "앱": "[chaiNNer](/ko/power-local-llm/chainner-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "GPL-3.0, 개발자에 따르면 무료",
            "주요 차이": "확대·복원 단계를 연결하는 노드형 편집기, 더 기술적"
          },
          {
            "앱": "[ACDSee Photo Studio Ultimate](/ko/power-local-llm/acdsee-photo-studio-ultimate-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "영구 라이선스 / 비공개 소스",
            "주요 차이": "ACDSee에 따르면 로컬·클라우드 AI를 갖춘 사진 관리·RAW 편집기, Windows 전용"
          }
        ],
        "note": "각 앱의 최신 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Topaz Photo는 로컬 LLM입니까?",
            "a": "아닙니다. 출처가 설명하는 것은 노이즈 제거, 선명화, 확대, 얼굴 복원을 위한 이미지 보정 모델이며, 채팅 기능이나 언어 모델은 언급되지 않습니다."
          },
          {
            "q": "Topaz Photo는 오프라인에서 작동합니까?",
            "a": "Topaz Labs에 따르면 일부만 가능합니다. 로컬 렌더링은 제공되지만 앱은 매월 인증하며 오프라인은 최대 한 달까지 허용하고, 설치·업데이트·클라우드 렌더링에는 인터넷 연결이 필요합니다."
          },
          {
            "q": "Topaz Photo의 어떤 기능이 클라우드를 사용합니까?",
            "a": "Topaz는 Dust & Scratch, Super Focus, Standard Max, Wonder를 선택형 클라우드 렌더링을 쓸 수 있는 보정 기능으로 꼽으며, Photo AI 비교 페이지에는 Recover Faces v3와 Recover v3도 나옵니다."
          },
          {
            "q": "Topaz Photo의 가격은 얼마입니까?",
            "a": "Topaz 제품 페이지에서 Personal은 연간 약정 월 $25, 연 $199, 약정 없이 월 $39이고, Pro는 월 $50(연 $599 일시 결제) 또는 월 $63입니다. Topaz에 따르면 이들 요금제에서 이미지 클라우드 렌더링은 무제한이며 크레딧이 필요하지 않습니다."
          },
          {
            "q": "Topaz Photo는 Photo AI와 같습니까?",
            "a": "아닙니다. Topaz에 따르면 Photo AI는 단종된 이전 제품(마지막 버전 v4.0.4, 영구 라이선스)이고, Topaz Photo는 그 모델과 더 새로운 모델을 포함한 구독형 앱입니다."
          },
          {
            "q": "Lightroom이나 Photoshop과 함께 쓸 수 있습니까?",
            "a": "네, Topaz에 따르면 Photoshop, Lightroom Classic, Capture One, Apple 사진의 플러그인으로, Affinity Photos에서는 수동 설치로, 또는 독립 실행형 앱으로 작동합니다."
          },
          {
            "q": "먼저 써볼 수 있습니까?",
            "a": "확인한 페이지에는 무료 체험이 언급되어 있지 않습니다. 제품 페이지 FAQ에 따르면 구매 후 2일 이내에 요청하면 Topaz가 전액 환불합니다."
          },
          {
            "q": "아직 유지보수되고 있습니까?",
            "a": "네, 확인한 근거로는 그렇습니다. Topaz는 2026년 12월 17일에 v1.8.3을, 2026년 11월 19일에 v1.8.2를 공개했으므로 업데이트 중단 경고는 적용되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Topaz Photo는 내 컴퓨터에서 렌더링하는 보정 앱 하나를 원하는 사진가에게 잘 맞습니다. 이제 Wonder 4도 로컬로 쓸 수 있고 주요 편집기의 플러그인으로 동작합니다. 다만 비공개 소스에 구독 전용이며 라이선스를 매월 확인하고, 확인한 페이지에는 클라우드에서 렌더링한 이미지의 처리 방식이 나와 있지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Topaz Photo 제품 페이지](https://www.topazlabs.com/topaz-photo) — 기능, 렌더링 모드, 요금제와 가격, FAQ. 2026년 12월 24일 확인.",
          "[Photo AI vs Topaz Photo](https://docs.topazlabs.com/topaz-photo/tpai-vs-tp) — 라이선스, 인증, 로컬 및 클라우드 모델. 2026년 12월 24일 확인.",
          "[Topaz Photo 클라우드 렌더링](https://docs.topazlabs.com/topaz-photo/cloud-rendering) — 선택형 클라우드 모드와 해당 보정 기능. 2026년 12월 24일 확인.",
          "[Topaz Photo 시스템 요구 사양](https://docs.topazlabs.com/topaz-photo/system-requirements) — Windows와 Mac의 최소·권장 사양. 2026년 12월 24일 확인.",
          "[Topaz Labs 통화 페이지](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/currency) — 가격은 미국 달러로 처리. 2026년 12월 24일 확인.",
          "[Topaz Labs 이용 약관](https://docs.topazlabs.com/sales-account-licensing/before-you-buy/terms) — 회사명과 텍사스주 댈러스 주소. 2026년 12월 24일 확인.",
          "[Topaz Labs 개인정보 페이지](https://www.topazlabs.com/privacy) — 수집 데이터 요약. 2026년 12월 24일 확인.",
          "[Topaz Photo v1.8.3 릴리스 게시글](https://community.topazlabs.com/t/topaz-photo-v1-8-3/106217) — 2026년 12월 17일 공개.",
          "[Topaz Photo v1.8.2 릴리스 게시글](https://community.topazlabs.com/t/topaz-photo-v1-8-2-wonder-4/105899) — 로컬 Wonder 4, 2026년 11월 19일 공개."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 오픈 소스 데스크톱 AI 이미지 확대 도구.",
          "[chaiNNer 리뷰](/ko/power-local-llm/chainner-review) — AI 확대와 복원을 연결하는 노드형 이미지 편집기.",
          "[ACDSee Photo Studio Ultimate 리뷰](/ko/power-local-llm/acdsee-photo-studio-ultimate-review) — 로컬 및 클라우드 AI 기능을 갖춘 Windows용 사진 관리 소프트웨어.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
