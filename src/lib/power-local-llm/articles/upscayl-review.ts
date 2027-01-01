// Upscayl Review: free open-source desktop AI image upscaler for Windows, macOS and Linux (Real-ESRGAN, NCNN/Vulkan)
// Slug: upscayl-review
// Companion to: real-esrgan-ai-image-upscaler-review, chainner-review, localsr-review (image upscalers in the directory)
// Facts verified 2026-12-24 against upscayl.org (home, /download, /pricing, /cloud, /privacy updated 2025-08-31, /terms updated 2026-10-28), docs.upscayl.org (index), github.com/upscayl/upscayl (README, GitHub API: not archived,
// AGPL-3.0, release v2.15.0 of 2024-12-25, last commit on main 2026-03-27, last push 2026-12-23 to branch upgrade-codebase, wiki Compatibility-List), github.com/upscayl/upscayl-ncnn (README) and the Apple storefront
// listing id6468265473 (price per storefront, version 2.15.0). Maker: the site footer reads "AI Corp", the README footer credits individual authors, no address anywhere; Terms: laws of India govern, seat New Delhi.
// Statements about local processing, privacy and price are the maker's (attributed). The privacy policy and most of the terms describe Upscayl Cloud (a separate hosted service), the review says so.
// Not hands-on tested, no network capture. No hands-on test page exists, so none is linked. Stale-project warning is OFF (last push 2026-12-23); the review states the 2024-12-25 release date and the 2026-03-27 main-branch date beside it.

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
    "title": "Upscayl Review: Free, Open-Source and Offline Upscaling",
    "seoTitle": "Upscayl Review: Free, Open-Source and Offline Upscaling",
    "intro": "Upscayl is a free, open-source desktop app for Windows, macOS and Linux that, according to its maker, enlarges and enhances images with Real-ESRGAN-type AI models on your own graphics card, without an internet connection. This review covers what the maker and the GitHub repository document, the Vulkan GPU requirement, the free desktop app next to the paid Mac App Store listing and the separate Upscayl Cloud service.",
    "metaDescription": "Upscayl review: a free, open-source desktop upscaler that processes images on your own computer, per its maker. Setup, GPU needs, custom models.",
    "twitterDescription": "Upscayl review: free, open-source image upscaling on your own computer with no internet connection, according to the maker.",
    "audience": "People with a Vulkan-capable graphics card who want to enlarge photos, scans or artwork with a free desktop app, and who want to know what the maker documents about hardware, price, privacy and the separate cloud service.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl download",
      "upscayl free",
      "upscayl vs real-esrgan",
      "upscayl offline",
      "ai image upscaler windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**Upscayl upscales images on your own computer with no internet connection, and the desktop app is free and open source, according to its maker.** It runs on Windows, macOS and Linux with a Vulkan-compatible graphics card, and you can add your own models. The repository is licensed AGPL-3.0, the newest published release is 2.15.0 of 25 December 2024, and the repository received its latest push on 28 December 2026 on a development branch.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Upscayl worth it?",
        "answer": "It is worth it if you have a Vulkan-capable graphics card and want to enlarge images without uploading them: the maker says the free desktop app does all processing on your local machine and needs no internet connection. The AI is based on Real-ESRGAN and Vulkan, and the repository is AGPL-3.0. Upscayl Cloud is a separate paid service that works differently.",
        "bullets": [
          "Check the hardware first: the README requires a Vulkan-compatible GPU and says Upscayl will not work with most integrated graphics or CPUs; the maker’s compatibility list gives Vulkan 1.3 support as a general guide.",
          "Pick the download that fits: the maker’s download page links the Mac App Store listing for macOS, which showed a paid price of $12.99 in the US storefront on 24 December 2026, while the README also lists a DMG on GitHub Releases and a Homebrew cask.",
          "Keep desktop and cloud apart: the privacy policy and most of the terms on the maker’s site describe Upscayl Cloud (uploads, storage, credits), not the desktop app."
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
        "label": "Get Upscayl",
        "anchor": "get-it"
      },
      {
        "label": "Getting Started: Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "Hardware and Platforms",
        "anchor": "hardware"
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
        "label": "Price and Licences",
        "anchor": "pricing"
      },
      {
        "label": "Privacy and Open Questions",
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
            "text": "Upscayl is a free desktop image upscaler for Windows, macOS and Linux that, according to its maker, processes images with Real-ESRGAN-type AI models on your own computer."
          },
          {
            "type": "plain-terms",
            "text": "You open the app, choose an image or a folder, pick a model and an enlargement factor and run it; as the README puts it, the AI enhances the image “by guessing what the details could be”."
          }
        ],
        "items": [
          "Price: the desktop app is free, according to the maker, whose download page calls it “completely free and open source”; the Mac App Store listing of the same app is paid ($12.99 in the US storefront on 24 December 2026), and the separate Upscayl Cloud has a free trial and paid plans.",
          "Licence: AGPL-3.0 for the GitHub repository, and the README says the backend is open source under the AGPLv3 license; the maker’s website says “Free and Open Source” but names no licence.",
          "Engine, per the README: Real-ESRGAN and Vulkan through the upscayl-ncnn backend; more models come from the upscayl/custom-models repository, or you convert your own from PyTorch to NCNN.",
          "Hardware, per the README: a Vulkan-compatible GPU is required and many integrated GPUs do not work; Windows 10 or later and macOS 12 or later are listed, plus Linux.",
          "Version and updates: the newest published release is 2.15.0 of 25 December 2024, the main branch last changed on 27 March 2026, and the most recent push was on 28 December 2026 to the development branch upgrade-codebase.",
          "Maker: the website footer reads “AI Corp” and the README credits individual authors; neither gives an address, and the Terms say the laws of India govern."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Upscayl. This review rests on the maker’s website, repository, wiki and policies."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Upscayl",
        "content": [
          "**According to the maker, Upscayl Desktop is a free download for Windows, macOS and Linux.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[upscayl.org](https://upscayl.org)"
          },
          {
            "Item": "Download page",
            "Link": "[Upscayl download](https://upscayl.org/download)"
          },
          {
            "Item": "Download (GitHub releases)",
            "Link": "[Upscayl releases](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "Item": "Mac App Store (paid listing)",
            "Link": "[Upscayl on the Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "Item": "Source code",
            "Link": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "Item": "Documentation",
            "Link": "[Upscayl documentation](https://docs.upscayl.org)"
          }
        ],
        "note": "Per the README: on Windows run the .exe installer (a SmartScreen warning may appear), on macOS open the .dmg and drag Upscayl to Applications or use the Homebrew cask, and on Linux use Flathub, Snap, the AUR, an AppImage, a .deb, an .rpm or a zip. The maker’s download page itself links an AppImage, a Windows .exe and the Mac App Store."
      },
      "setup": {
        "id": "setup",
        "title": "Getting Started: Setup Steps",
        "content": [
          "**The steps follow the [README installation section](https://github.com/upscayl/upscayl#readme); check that you have a Vulkan-compatible graphics card first.**"
        ],
        "numberedItems": [
          "Get the file for your system from the [download page](https://upscayl.org/download) or [GitHub releases](https://github.com/upscayl/upscayl/releases/latest).",
          "Windows 10 or later: run the .exe; if SmartScreen warns, check the file came from the official page, then choose \"More Info\" and \"Run Anyway\".",
          "macOS 12 or later: open the .dmg, drag Upscayl to Applications, then right-click it and choose \"Open\"; Homebrew users can run brew install --cask upscayl.",
          "Linux: install from Flathub, Snap or the AUR, or mark the AppImage as executable; .deb, .rpm and zip files are also published.",
          "Open the app, select an image or folder, choose a model and scale, and start upscaling."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Upscayl"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Upscayl": "2.15.0 (newest published release)"
          },
          {
            "Attribute": "Released",
            "Upscayl": "25 December 2024 (GitHub release)"
          },
          {
            "Attribute": "Last commit on main",
            "Upscayl": "27 March 2026"
          },
          {
            "Attribute": "Latest upstream activity",
            "Upscayl": "28 December 2026 (push to a development branch)"
          },
          {
            "Attribute": "Licence",
            "Upscayl": "AGPL-3.0 (GitHub repository)"
          },
          {
            "Attribute": "Operating system",
            "Upscayl": "Windows 10+, macOS 12+, Linux"
          },
          {
            "Attribute": "Where it runs (maker)",
            "Upscayl": "Your own computer, per the maker"
          },
          {
            "Attribute": "Works offline (maker)",
            "Upscayl": "Yes, per the maker’s download page"
          },
          {
            "Attribute": "GPU requirement (README)",
            "Upscayl": "Vulkan-compatible GPU"
          },
          {
            "Attribute": "Desktop price (maker)",
            "Upscayl": "Free, per the maker"
          },
          {
            "Attribute": "Mac App Store price",
            "Upscayl": "$12.99 (US storefront, 24 Dec 2026)"
          },
          {
            "Attribute": "Cloud service (maker)",
            "Upscayl": "Separate; free trial and paid plans"
          },
          {
            "Attribute": "Batch mode (maker)",
            "Upscayl": "Yes, per the maker’s website"
          },
          {
            "Attribute": "Custom models (README)",
            "Upscayl": "Yes, community or converted models"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "What Upscayl Is",
        "content": [
          "**Upscayl enlarges and enhances low-resolution images with AI models.** The README calls it a free and open-source AI image upscaler and says it uses AI models to enhance images “by guessing what the details could be”, using Real-ESRGAN and Vulkan; its backend, upscayl-ncnn, is a fork of Real-ESRGAN-ncnn-vulkan and is AGPL-3.0.",
          "The maker’s website lists enlargement of up to 16x, batch processing of several images in one go, a Double Upscayl option that runs an image through twice, a choice of models and settings for theme, model and output resolution. The README FAQ adds that Upscayl can enhance low-resolution and pixelated images but cannot de-blur or adjust the focus of an image, so out-of-focus pictures are not a good fit.",
          "The README credits third-party models, including HFA2k (included as “High Fidelity”), Remacri and UltraSharp, links an upscayl/custom-models repository for more models and a guide for converting PyTorch models to NCNN. The README does not state the licences of these models, so check each one before you rely on it.",
          "The same maker offers Upscayl Cloud, a separate hosted service with credits that, according to its page, adds AI image generation and editing. The website footer reads “AI Corp”, the README credits individual authors, and neither names an address."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware and Platforms",
        "content": [
          "**The README requires a Vulkan-compatible graphics card and lists Windows 10 or later, macOS 12 or later and Linux.** It warns that many integrated GPUs do not work, and its FAQ says Upscayl will not work with most integrated GPUs or CPUs; the maker’s compatibility wiki says GPUs that support Vulkan 1.3 should generally be fine."
        ],
        "items": [
          "Dedicated NVIDIA and AMD GPUs: the compatibility wiki assumes they work except those reported as not working, and it names the GTX 7xx series; it marks the GT 920M with a question mark.",
          "Integrated graphics: the wiki lists most AMD Vega GPUs (Vega 8 Mobile and Vega 10), Intel HD Graphics 620 and 630 and Intel Iris Graphics as working, while the README still says many integrated GPUs do not work.",
          "Apple silicon: the wiki does not mention Apple GPUs and the README only lists macOS 12 or later.",
          "CPU only: the README says Upscayl will not work with most CPUs; the documentation links a workaround for Windows and Linux without a graphics card that a community member contributed (GitHub issue 390).",
          "The README adds that you can choose the GPU by its GPU ID and that Windows may override the choice unless Upscayl runs in performance mode."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Upscayl runs its image models on your computer through the upscayl-ncnn backend, and you can add your own; it is an image upscaler, not a language-model runner.**",
          "Per the [maker's guide](https://github.com/upscayl/upscayl/wiki/Guide), custom models are NCNN files (.bin and .param) that you put in a folder called \"models\" and select under Settings > Add Custom Models. More models are in the [custom-models repository](https://github.com/upscayl/custom-models); the guide says the default models only output 4x natively, and other scales are made by downscaling."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": [
          "**Uses the maker documents:**"
        ],
        "items": [
          "One low-resolution or pixelated photo: pick a model and a scale and run it.",
          "A folder of images: use batch mode.",
          "Very small sources: try Double Upscayl, which runs the image through twice.",
          "Illustrations or special material: load a matching model from the custom-models repository."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**From the [README FAQ](https://github.com/upscayl/upscayl#readme) and the [troubleshooting page](https://github.com/upscayl/upscayl/wiki/Troubleshooting):**"
        ],
        "items": [
          "Expecting blurred photos to become sharp: Upscayl cannot de-blur or fix focus.",
          "Stopping a batch when files do not yet look compressed or scaled: post-processing runs after all images are upscaled, so wait.",
          "Leaving the GPU ID on the integrated graphics: set it to your dedicated GPU in Settings; the log lists the IDs.",
          "Washed-out results from images with a non-sRGB colour profile: convert them to sRGB first.",
          "On Linux, missing Vulkan drivers stop the app from working."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Price and Licences",
        "content": [
          "**The desktop app is free, according to the maker, whose download page says “Upscayl Desktop is completely free and open source.”** The GitHub repository is licensed AGPL-3.0 and the README says the backend is open source under the AGPLv3 license; the maker’s website says “Free and Open Source” but names no licence, and the Terms of Service state no licence for the desktop app.",
          "The Mac App Store listing is a different offer. The download page links it for macOS, and the US storefront showed $12.99 on 24 December 2026 (version 2.15.0, dated 27 December 2024). The same page lists the question “You say Upscayl Desktop is free but the Mac App Store version is not. Why?”, but the answer panel was empty in the page source PromptQuorum read, and the README separately lists a DMG on GitHub Releases and a Homebrew cask.",
          "Upscayl Cloud is a separate hosted service. According to its pricing page it has a free trial and paid plans, as a monthly subscription or a one-time credit purchase, that charge in credits; amounts are not repeated here, so check the maker’s pricing page.",
          "The download page also lists the question “Can I use Upscayl Desktop for commercial use?”, and its answer panel was empty as well. AGPL-3.0 is a copyleft licence with its own conditions, and third-party models carry their own licences, so check both yourself; this is not legal advice."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Open Questions",
        "content": [
          "**The maker says the desktop app does all the processing on your local machine without an internet connection; its privacy policy and most of its terms describe Upscayl Cloud instead.** The download page says “Upscayl Desktop does all the processing on your local machine. No need for internet connection.” What to weigh:"
        ],
        "items": [
          "Scope of the policy: the Privacy Policy (dated 31 August 2025) opens with “Welcome to Upscayl Cloud” and describes an online upscaling service; PromptQuorum found no statement in it about telemetry or data collection by the desktop app.",
          "Cloud data, per the policy: uploaded inputs are kept for up to one day and generated outputs for 180 days or until you delete them, files are stored with AWS S3 and accounts and functions run on Firebase (Google Cloud), product analytics run through PostHog, and the policy says “Your images are not used to train AI models.”",
          "Scope of the terms: the Terms of Service (dated 28 October 2026) define the Service as the website, services and software together but are written around an online platform with accounts and subscriptions.",
          "Responsibility for images, per the Terms: you retain full ownership of your content and must not upload content that infringes intellectual property rights or is harmful or offensive; adult, sexually explicit and NSFW content is not allowed on Upscayl Cloud, where images and prompts may be screened by automated systems and reviewed by the maker’s team. The Terms also say the maker cannot guarantee that uploads and processing will always be error-free and limit its liability to the amount you paid in the previous twelve months.",
          "Governing law: the Terms say they are governed by the laws of India, with disputes referred to arbitration under the rules of the International Commercial Arbitration Court at the European Arbitration Chamber and a seat in New Delhi; no postal address is given.",
          "Image quality: according to the README the models guess what the details could be, so added detail is plausible rather than original information; check enlarged images before you use them for anything that needs accuracy."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl vs. Alternatives",
        "content": [
          "Real-ESRGAN is the model family that, according to the README, Upscayl builds on; chaiNNer and LocalSR are other image upscaling tools in the directory."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price model and licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Upscayl",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free, AGPL-3.0",
            "Key difference": "Desktop app; Vulkan GPU needed"
          },
          {
            "App": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free, BSD-3-Clause",
            "Key difference": "Command-line and Python upscaler"
          },
          {
            "App": "[chaiNNer](/power-local-llm/chainner-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price model and licence": "Free, GPL-3.0",
            "Key difference": "Node editor chaining image steps"
          },
          {
            "App": "[LocalSR](/power-local-llm/localsr-review)",
            "Platforms": "Desktop and phone",
            "Price model and licence": "Free, AGPL-3.0",
            "Key difference": "Many upscaling networks; beta"
          }
        ],
        "note": "Third-party features and prices change; check each project before deciding."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Who makes Upscayl?",
            "a": "The code is published on GitHub under the upscayl organisation, the website footer reads “AI Corp”, and the README credits individual authors. The Terms say the laws of India govern and give no postal address."
          },
          {
            "q": "Does Upscayl run locally?",
            "a": "According to the maker, yes for the desktop app: its download page says it does all the processing on your local machine with no internet connection needed, and the README says it uses Real-ESRGAN and Vulkan. Upscayl Cloud is a separate hosted service."
          },
          {
            "q": "Is Upscayl free?",
            "a": "The desktop app is free, according to the maker, and the GitHub repository is AGPL-3.0. The Mac App Store listing is paid ($12.99 in the US storefront on 24 December 2026), and Upscayl Cloud has a free trial and paid plans."
          },
          {
            "q": "Do I need a graphics card?",
            "a": "According to the README, yes: it requires a Vulkan-compatible GPU and says Upscayl will not work with most integrated GPUs or CPUs. The documentation links a community workaround for Windows and Linux without a graphics card."
          },
          {
            "q": "Is Upscayl still being updated?",
            "a": "The newest published release is 2.15.0 of 25 December 2024. The main branch last changed on 27 March 2026, and the most recent push, on 28 December 2026, went to a development branch named upgrade-codebase."
          },
          {
            "q": "Does it send my images anywhere?",
            "a": "The maker says the desktop app processes images on your machine with no internet connection needed. Its privacy policy covers Upscayl Cloud, where, according to the policy, images are uploaded, uploaded inputs are kept for up to one day, outputs for 180 days, and images are not used to train AI models."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Upscayl looks like a reasonable free option to trial if you have a Vulkan-capable graphics card on Windows, macOS or Linux and want to enlarge single images or batches with Real-ESRGAN-type models in a desktop app, as the maker describes.",
          "Keep in mind: a Vulkan-capable GPU is required, the latest published release dates from 25 December 2024 while development continues on a separate branch, the Mac App Store listing is paid, the privacy and terms pages describe Upscayl Cloud, third-party models carry their own licences, and added detail is guessed rather than recovered."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Upscayl website](https://upscayl.org) — features, Cloud banner and footer.",
          "[Upscayl download page](https://upscayl.org/download) — platforms, local-processing and free statements, FAQ questions.",
          "[Upscayl pricing page](https://upscayl.org/pricing) — Upscayl Cloud plans.",
          "[Privacy Policy](https://upscayl.org/privacy) — Upscayl Cloud data handling, dated 31 August 2025.",
          "[Terms of Service](https://upscayl.org/terms) — content, moderation, liability and governing law, dated 28 October 2026.",
          "[Upscayl on GitHub](https://github.com/upscayl/upscayl) — README, AGPL-3.0 licence, releases and branches.",
          "[Upscayl releases](https://github.com/upscayl/upscayl/releases) — version 2.15.0 of 25 December 2024.",
          "[Compatibility list](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — GPU notes from the maker’s wiki.",
          "[upscayl-ncnn backend](https://github.com/upscayl/upscayl-ncnn) — NCNN backend based on Real-ESRGAN, AGPL-3.0.",
          "[Upscayl documentation](https://docs.upscayl.org) — guides, troubleshooting and the model conversion guide.",
          "[Upscayl on the Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473) — paid listing and version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Real-ESRGAN Review](/power-local-llm/real-esrgan-ai-image-upscaler-review) — the upscaler family that Upscayl builds on.",
          "[chaiNNer Review](/power-local-llm/chainner-review) — a node editor for chaining local AI upscaling steps.",
          "[LocalSR Review](/power-local-llm/localsr-review) — another free upscaler for desktop and phone.",
          "[Local LLM Images and Video Compared](/power-local-llm/local-llm-images-video-compared) — image and video tools side by side.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://upscayl.org",
    "nugget": {
      "angle": "Free, open-source upscaling on your own computer, offline",
      "fact": "The maker says Upscayl Desktop is completely free and open source, does all processing on your local machine and needs no internet connection; custom models can be added.",
      "sourceUrl": "https://upscayl.org/download",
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
    "title": "Upscayl Rezension: Gratis, Open Source und offline",
    "seoTitle": "Upscayl Rezension: Gratis, Open Source und offline",
    "intro": "Upscayl ist eine kostenlose Open-Source-Desktop-App für Windows, macOS und Linux, die laut Hersteller Bilder mit KI-Modellen vom Typ Real-ESRGAN auf Ihrer eigenen Grafikkarte vergrößert und verbessert, ohne Internetverbindung. Diese Rezension behandelt, was Hersteller und GitHub-Repository dokumentieren, die Vulkan-GPU-Voraussetzung, die kostenlose Desktop-App neben dem kostenpflichtigen Mac-App-Store-Eintrag und dem separaten Dienst Upscayl Cloud.",
    "metaDescription": "Upscayl Rezension: Kostenloser Open-Source-Upscaler, der laut Hersteller Bilder auf dem eigenen Rechner verarbeitet. Einrichtung, GPU-Anforderung, Modelle.",
    "twitterDescription": "Upscayl Rezension: kostenloses Open-Source-Hochskalieren auf dem eigenen Rechner ohne Internet, laut Hersteller.",
    "audience": "Menschen mit einer Vulkan-fähigen Grafikkarte, die Fotos, Scans oder Grafiken mit einer kostenlosen Desktop-App vergrößern möchten und wissen wollen, was der Hersteller zu Hardware, Preis, Datenschutz und zum separaten Cloud-Dienst dokumentiert.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl download",
      "upscayl kostenlos",
      "upscayl vs real-esrgan",
      "upscayl offline",
      "ki bild upscaler windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**Upscayl skaliert Bilder auf Ihrem eigenen Rechner ohne Internetverbindung hoch, und die Desktop-App ist laut Hersteller kostenlos und quelloffen.** Sie läuft unter Windows, macOS und Linux mit einer Vulkan-fähigen Grafikkarte, und Sie können eigene Modelle hinzufügen. Das Repository steht unter AGPL-3.0, die neueste veröffentlichte Version ist 2.15.0 vom 25. Dezember 2024, und der letzte Push vom 28. Dezember 2026 ging auf einen Entwicklungszweig.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Upscayl?",
        "answer": "Es lohnt sich, wenn Sie eine Vulkan-fähige Grafikkarte haben und Bilder vergrößern möchten, ohne sie hochzuladen: Laut Hersteller verarbeitet die kostenlose Desktop-App alles auf Ihrem Rechner und braucht kein Internet. Die KI basiert auf Real-ESRGAN und Vulkan, das Repository steht unter AGPL-3.0. Upscayl Cloud ist ein separater, kostenpflichtiger Dienst, der anders arbeitet.",
        "bullets": [
          "Prüfen Sie zuerst die Hardware: Das README verlangt eine Vulkan-fähige GPU und sagt, Upscayl funktioniere mit den meisten integrierten Grafikeinheiten und CPUs nicht; die Kompatibilitätsliste des Herstellers nennt Vulkan 1.3 als allgemeinen Anhaltspunkt.",
          "Wählen Sie den passenden Download: Die Download-Seite des Herstellers verlinkt für macOS den Mac-App-Store-Eintrag, der am 24. Dezember 2026 im US-Store einen Preis von 12,99 US-Dollar zeigte, während das README zusätzlich ein DMG auf GitHub Releases und ein Homebrew-Cask nennt.",
          "Trennen Sie Desktop und Cloud: Datenschutzerklärung und der Großteil der Bedingungen auf der Hersteller-Website beschreiben Upscayl Cloud (Uploads, Speicher, Credits), nicht die Desktop-App."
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
        "label": "Upscayl herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Erste Schritte: Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es ist",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "Hardware und Plattformen",
        "anchor": "hardware"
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
        "label": "Preis und Lizenzen",
        "anchor": "pricing"
      },
      {
        "label": "Datenschutz und offene Fragen",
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
            "text": "Upscayl ist ein kostenloser Desktop-Bild-Upscaler für Windows, macOS und Linux, der laut Hersteller Bilder mit KI-Modellen vom Typ Real-ESRGAN auf Ihrem eigenen Rechner verarbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen die App, wählen ein Bild oder einen Ordner, ein Modell und einen Vergrößerungsfaktor und starten; laut README verbessert die KI das Bild, indem sie „errät, wie die Details aussehen könnten“."
          }
        ],
        "items": [
          "Preis: Die Desktop-App ist laut Hersteller kostenlos, dessen Download-Seite sie „completely free and open source“ nennt; der Mac-App-Store-Eintrag derselben App ist kostenpflichtig (12,99 US-Dollar im US-Store am 24. Dezember 2026), und der separate Dienst Upscayl Cloud hat eine kostenlose Testphase und kostenpflichtige Tarife.",
          "Lizenz: AGPL-3.0 für das GitHub-Repository, und das README nennt das Backend Open Source unter der AGPLv3-Lizenz; die Website des Herstellers sagt „Free and Open Source“, nennt aber keine Lizenz.",
          "Engine laut README: Real-ESRGAN und Vulkan über das Backend upscayl-ncnn; weitere Modelle stammen aus dem Repository upscayl/custom-models, oder Sie wandeln eigene Modelle von PyTorch nach NCNN um.",
          "Hardware laut README: Eine Vulkan-fähige GPU ist erforderlich, und viele integrierte GPUs funktionieren nicht; genannt werden Windows 10 oder neuer, macOS 12 oder neuer sowie Linux.",
          "Version und Updates: Die neueste veröffentlichte Version ist 2.15.0 vom 25. Dezember 2024, der Hauptzweig änderte sich zuletzt am 27. März 2026, und der jüngste Push erfolgte am 28. Dezember 2026 auf den Entwicklungszweig upgrade-codebase.",
          "Hersteller: Die Website nennt im Fußbereich „AI Corp“, das README nennt einzelne Autorinnen und Autoren; beide geben keine Adresse an, und die Nutzungsbedingungen verweisen auf indisches Recht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Upscayl nicht selbst getestet. Diese Rezension stützt sich auf Website, Repository, Wiki und Richtlinien des Herstellers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Upscayl herunterladen",
        "content": [
          "**Laut Hersteller ist Upscayl Desktop ein kostenloser Download für Windows, macOS und Linux.**"
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[upscayl.org](https://upscayl.org)"
          },
          {
            "Eintrag": "Download-Seite",
            "Link": "[Upscayl-Download](https://upscayl.org/download)"
          },
          {
            "Eintrag": "Download (GitHub Releases)",
            "Link": "[Upscayl-Releases](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "Eintrag": "Mac App Store (kostenpflichtig)",
            "Link": "[Upscayl im Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "Eintrag": "Dokumentation",
            "Link": "[Upscayl-Dokumentation](https://docs.upscayl.org)"
          }
        ],
        "note": "Laut README: Unter Windows führen Sie das .exe-Installationsprogramm aus (eine SmartScreen-Warnung kann erscheinen), unter macOS öffnen Sie das .dmg und ziehen Upscayl in den Programme-Ordner oder nutzen das Homebrew-Cask, und unter Linux stehen Flathub, Snap, AUR, AppImage, .deb, .rpm oder ein Zip zur Verfügung. Die Download-Seite des Herstellers selbst verlinkt ein AppImage, eine Windows-.exe und den Mac App Store."
      },
      "setup": {
        "id": "setup",
        "title": "Erste Schritte: Einrichtung",
        "content": [
          "**Die Schritte folgen dem [Installationsabschnitt des README](https://github.com/upscayl/upscayl#readme); prüfen Sie zuerst, ob Ihre Grafikkarte Vulkan unterstützt.**"
        ],
        "numberedItems": [
          "Laden Sie die Datei für Ihr System von der [Downloadseite](https://upscayl.org/download) oder aus den [GitHub-Releases](https://github.com/upscayl/upscayl/releases/latest).",
          "Windows 10 oder neuer: .exe ausführen; warnt SmartScreen, prüfen Sie, dass die Datei von der offiziellen Seite stammt, und wählen Sie „Weitere Informationen“ und „Trotzdem ausführen“.",
          "macOS 12 oder neuer: .dmg öffnen, Upscayl in den Programme-Ordner ziehen, per Rechtsklick „Öffnen“ wählen; mit Homebrew: brew install --cask upscayl.",
          "Linux: über Flathub, Snap oder AUR installieren oder die AppImage-Datei ausführbar machen; .deb, .rpm und Zip gibt es auch.",
          "App öffnen, Bild oder Ordner wählen, Modell und Vergrößerung festlegen und starten."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Upscayl"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Upscayl": "2.15.0 (neueste veröffentlichte Version)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Upscayl": "25. Dezember 2024 (GitHub-Release)"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Upscayl": "27. März 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Upscayl": "28. Dezember 2026 (Push auf Entwicklungszweig)"
          },
          {
            "Merkmal": "Lizenz",
            "Upscayl": "AGPL-3.0 (GitHub-Repository)"
          },
          {
            "Merkmal": "Betriebssystem",
            "Upscayl": "Windows 10+, macOS 12+, Linux"
          },
          {
            "Merkmal": "Wo es läuft (Hersteller)",
            "Upscayl": "Auf Ihrem Rechner, laut Hersteller"
          },
          {
            "Merkmal": "Offline nutzbar (Hersteller)",
            "Upscayl": "Ja, laut Download-Seite des Herstellers"
          },
          {
            "Merkmal": "GPU-Anforderung (README)",
            "Upscayl": "Vulkan-fähige GPU"
          },
          {
            "Merkmal": "Preis Desktop (Hersteller)",
            "Upscayl": "Gratis, laut Hersteller"
          },
          {
            "Merkmal": "Preis Mac App Store",
            "Upscayl": "14,99 € (DE-Store, 24. Dez. 2026)"
          },
          {
            "Merkmal": "Cloud-Dienst (Hersteller)",
            "Upscayl": "Separat; Testphase und bezahlte Tarife"
          },
          {
            "Merkmal": "Stapelverarbeitung (Hersteller)",
            "Upscayl": "Ja, laut Website des Herstellers"
          },
          {
            "Merkmal": "Eigene Modelle (README)",
            "Upscayl": "Ja, Community- oder umgewandelte Modelle"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "Was Upscayl ist",
        "content": [
          "**Upscayl vergrößert und verbessert Bilder mit niedriger Auflösung mithilfe von KI-Modellen.** Das README nennt es einen kostenlosen Open-Source-KI-Bild-Upscaler und sagt, es verbessere Bilder, indem es errate, wie die Details aussehen könnten, und nutze dafür Real-ESRGAN und Vulkan; das Backend upscayl-ncnn ist ein Fork von Real-ESRGAN-ncnn-vulkan und steht unter AGPL-3.0.",
          "Die Website des Herstellers nennt eine Vergrößerung von bis zu 16x, die Stapelverarbeitung mehrerer Bilder in einem Durchgang, eine Option „Double Upscayl“, die ein Bild zweimal durchlaufen lässt, eine Modellauswahl sowie Einstellungen für Design, Modell und Ausgabeauflösung. Das README ergänzt in den FAQ, Upscayl könne niedrig aufgelöste und verpixelte Bilder verbessern, aber Bilder weder entschärfen noch scharfstellen; unscharfe Aufnahmen eignen sich daher schlecht.",
          "Das README nennt Modelle Dritter, darunter HFA2k (enthalten als „High Fidelity“), Remacri und UltraSharp, verlinkt ein Repository upscayl/custom-models für weitere Modelle und eine Anleitung zum Umwandeln von PyTorch-Modellen nach NCNN. Die Lizenzen dieser Modelle nennt das README nicht; prüfen Sie jedes Modell, bevor Sie sich darauf verlassen.",
          "Derselbe Hersteller bietet Upscayl Cloud an, einen separaten gehosteten Dienst mit Credits, der laut seiner Seite KI-Bilderzeugung und -bearbeitung ergänzt. Die Website nennt im Fußbereich „AI Corp“, das README nennt einzelne Autorinnen und Autoren, und keine der beiden Quellen nennt eine Adresse."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware und Plattformen",
        "content": [
          "**Das README verlangt eine Vulkan-fähige Grafikkarte und nennt Windows 10 oder neuer, macOS 12 oder neuer und Linux.** Es warnt, dass viele integrierte GPUs nicht funktionieren, und die FAQ sagt, Upscayl laufe mit den meisten integrierten GPUs oder CPUs nicht; das Kompatibilitäts-Wiki des Herstellers sagt, GPUs mit Vulkan-1.3-Unterstützung sollten im Allgemeinen funktionieren."
        ],
        "items": [
          "Dedizierte NVIDIA- und AMD-GPUs: Das Kompatibilitäts-Wiki geht davon aus, dass sie funktionieren, außer den als nicht funktionierend gemeldeten, und nennt die GTX-7xx-Serie; die GT 920M ist mit einem Fragezeichen markiert.",
          "Integrierte Grafik: Das Wiki führt die meisten AMD-Vega-GPUs (Vega 8 Mobile und Vega 10), Intel HD Graphics 620 und 630 sowie Intel Iris Graphics als funktionierend auf, während das README weiterhin sagt, viele integrierte GPUs funktionierten nicht.",
          "Apple Silicon: Das Wiki erwähnt keine Apple-GPUs, und das README nennt nur macOS 12 oder neuer.",
          "Nur CPU: Das README sagt, Upscayl funktioniere mit den meisten CPUs nicht; die Dokumentation verlinkt einen von einem Community-Mitglied beigesteuerten Workaround für Windows und Linux ohne Grafikkarte (GitHub-Issue 390).",
          "Das README ergänzt, dass Sie die GPU über ihre GPU-ID wählen können und Windows die Wahl überschreiben kann, sofern Upscayl nicht im Leistungsmodus läuft."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Upscayl führt seine Bildmodelle über das Backend upscayl-ncnn auf Ihrem Rechner aus, und Sie können eigene ergänzen; es ist ein Bild-Upscaler, kein Sprachmodell-Werkzeug.**",
          "Laut [Anleitung des Herstellers](https://github.com/upscayl/upscayl/wiki/Guide) sind eigene Modelle NCNN-Dateien (.bin und .param) in einem Ordner namens „models“, den Sie unter Settings > Add Custom Models auswählen. Weitere Modelle liegen im [Repository custom-models](https://github.com/upscayl/custom-models); die Standardmodelle geben laut Anleitung nur 4x nativ aus, andere Faktoren entstehen durch Herunterskalieren."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Vom Hersteller dokumentierte Anwendungen:**"
        ],
        "items": [
          "Ein niedrig aufgelöstes oder verpixeltes Foto: Modell und Faktor wählen und starten.",
          "Ein Ordner mit Bildern: den Stapelmodus nutzen.",
          "Sehr kleine Vorlagen: Double Upscayl probieren, das das Bild zweimal durchlaufen lässt.",
          "Illustrationen oder spezielles Material: ein passendes Modell aus dem Repository custom-models laden."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Aus der [README-FAQ](https://github.com/upscayl/upscayl#readme) und der [Fehlerbehebung](https://github.com/upscayl/upscayl/wiki/Troubleshooting):**"
        ],
        "items": [
          "Erwarten, dass unscharfe Fotos scharf werden: Upscayl kann nicht entschärfen oder den Fokus korrigieren.",
          "Einen Stapel abbrechen, weil Dateien noch nicht komprimiert oder skaliert wirken: Die Nachbearbeitung läuft erst nach allen Bildern, also warten.",
          "Die GPU-ID auf der integrierten Grafik lassen: in den Einstellungen die dedizierte GPU wählen; das Protokoll listet die IDs.",
          "Blasse Ergebnisse bei Bildern ohne sRGB-Farbprofil: vorher in sRGB umwandeln.",
          "Unter Linux fehlende Vulkan-Treiber: dann funktioniert die App nicht."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis und Lizenzen",
        "content": [
          "**Die Desktop-App ist laut Hersteller kostenlos; seine Download-Seite sagt „Upscayl Desktop is completely free and open source.“** Das GitHub-Repository steht unter AGPL-3.0, und das README nennt das Backend Open Source unter der AGPLv3-Lizenz; die Website des Herstellers sagt „Free and Open Source“, nennt aber keine Lizenz, und die Nutzungsbedingungen nennen keine Lizenz für die Desktop-App.",
          "Der Mac-App-Store-Eintrag ist ein anderes Angebot. Die Download-Seite verlinkt ihn für macOS, und der DE-Store zeigte am 24. Dezember 2026 14,99 € (US-Store: 12,99 US-Dollar; Version 2.15.0, aktualisiert am 27. Dezember 2024). Dieselbe Seite führt die Frage „You say Upscayl Desktop is free but the Mac App Store version is not. Why?“ auf, doch das Antwortfeld war im von PromptQuorum gelesenen Seitenquelltext leer, und das README nennt zusätzlich ein DMG auf GitHub Releases und ein Homebrew-Cask.",
          "Upscayl Cloud ist ein separater gehosteter Dienst. Laut seiner Preisseite gibt es eine kostenlose Testphase und kostenpflichtige Tarife, als Monatsabo oder als einmaligen Credit-Kauf, die in Credits abrechnen; Beträge werden hier nicht wiederholt, prüfen Sie die Preisseite des Herstellers.",
          "Die Download-Seite führt außerdem die Frage „Can I use Upscayl Desktop for commercial use?“ auf, und auch deren Antwortfeld war leer. AGPL-3.0 ist eine Copyleft-Lizenz mit eigenen Bedingungen, und Modelle Dritter haben eigene Lizenzen; prüfen Sie beides selbst, dies ist keine Rechtsberatung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und offene Fragen",
        "content": [
          "**Der Hersteller sagt, die Desktop-App verarbeite alles auf Ihrem lokalen Rechner ohne Internetverbindung; seine Datenschutzerklärung und der Großteil seiner Nutzungsbedingungen beschreiben stattdessen Upscayl Cloud.** Die Download-Seite sagt „Upscayl Desktop does all the processing on your local machine. No need for internet connection.“ Was Sie abwägen sollten:"
        ],
        "items": [
          "Geltungsbereich der Erklärung: Die Datenschutzerklärung (zuletzt aktualisiert am 31. August 2025) beginnt mit „Welcome to Upscayl Cloud“ und beschreibt einen Online-Dienst; PromptQuorum fand darin keine Aussage zu Telemetrie oder Datenerhebung durch die Desktop-App.",
          "Cloud-Daten laut Erklärung: Hochgeladene Eingaben werden bis zu einem Tag und erzeugte Ausgaben 180 Tage oder bis zu Ihrer Löschung aufbewahrt, Dateien liegen bei AWS S3, Konten und Funktionen laufen auf Firebase (Google Cloud), Produktanalysen laufen über PostHog, und die Erklärung sagt „Your images are not used to train AI models.“",
          "Geltungsbereich der Bedingungen: Die Nutzungsbedingungen (zuletzt aktualisiert am 28. Oktober 2026) definieren den Dienst als Website, Dienste und Software zusammen, sind aber um eine Online-Plattform mit Konten und Abonnements herum geschrieben.",
          "Verantwortung für Bilder laut Bedingungen: Sie behalten das volle Eigentum an Ihren Inhalten und dürfen keine Inhalte hochladen, die Rechte des geistigen Eigentums verletzen oder schädlich oder anstößig sind; Inhalte für Erwachsene, sexuell explizite und NSFW-Inhalte sind auf Upscayl Cloud nicht erlaubt, wo Bilder und Prompts automatisch geprüft und vom Team des Herstellers durchgesehen werden können. Die Bedingungen sagen außerdem, der Hersteller könne nicht garantieren, dass Uploads und Verarbeitung stets fehlerfrei sind, und begrenzen seine Haftung auf den Betrag, den Sie in den vorangegangenen zwölf Monaten gezahlt haben.",
          "Anwendbares Recht: Die Bedingungen unterliegen laut Text dem Recht Indiens, Streitigkeiten gehen an ein Schiedsverfahren nach den Regeln des International Commercial Arbitration Court bei der European Arbitration Chamber mit Sitz in Neu-Delhi; eine Postadresse wird nicht genannt.",
          "Bildqualität: Laut README erraten die Modelle, wie die Details aussehen könnten; hinzugefügte Details sind daher plausibel, aber keine Originalinformation. Prüfen Sie vergrößerte Bilder, bevor Sie sie für Zwecke verwenden, die Genauigkeit erfordern."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl im Vergleich mit Alternativen",
        "content": [
          "Real-ESRGAN ist laut README die Modellfamilie, auf der Upscayl aufbaut; chaiNNer und LocalSR sind weitere Bild-Upscaler im Verzeichnis."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preismodell und Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "Upscayl",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis, AGPL-3.0",
            "Wichtigster Unterschied": "Desktop-App; Vulkan-GPU nötig"
          },
          {
            "App": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis, BSD-3-Clause",
            "Wichtigster Unterschied": "Kommandozeilen- und Python-Upscaler"
          },
          {
            "App": "[chaiNNer](/de/power-local-llm/chainner-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preismodell und Lizenz": "Gratis, GPL-3.0",
            "Wichtigster Unterschied": "Knoten-Editor für Bildschritte"
          },
          {
            "App": "[LocalSR](/de/power-local-llm/localsr-review)",
            "Plattformen": "Desktop und Smartphone",
            "Preismodell und Lizenz": "Gratis, AGPL-3.0",
            "Wichtigster Unterschied": "Viele Upscaling-Netze; Beta"
          }
        ],
        "note": "Funktionen und Preise anderer Anbieter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Wer steckt hinter Upscayl?",
            "a": "Der Code liegt auf GitHub unter der Organisation upscayl, die Website nennt im Fußbereich „AI Corp“, und das README nennt einzelne Autorinnen und Autoren. Die Nutzungsbedingungen verweisen auf indisches Recht und nennen keine Postadresse."
          },
          {
            "q": "Läuft Upscayl lokal?",
            "a": "Laut Hersteller ja, für die Desktop-App: Seine Download-Seite sagt, sie verarbeite alles auf Ihrem lokalen Rechner und brauche keine Internetverbindung, und das README sagt, sie nutze Real-ESRGAN und Vulkan. Upscayl Cloud ist ein separater gehosteter Dienst."
          },
          {
            "q": "Ist Upscayl kostenlos?",
            "a": "Die Desktop-App ist laut Hersteller kostenlos, und das GitHub-Repository steht unter AGPL-3.0. Der Mac-App-Store-Eintrag ist kostenpflichtig (14,99 € im DE-Store am 24. Dezember 2026), und Upscayl Cloud hat eine kostenlose Testphase und bezahlte Tarife."
          },
          {
            "q": "Brauche ich eine Grafikkarte?",
            "a": "Laut README ja: Es verlangt eine Vulkan-fähige GPU und sagt, Upscayl funktioniere mit den meisten integrierten GPUs oder CPUs nicht. Die Dokumentation verlinkt einen Community-Workaround für Windows und Linux ohne Grafikkarte."
          },
          {
            "q": "Wird Upscayl noch aktualisiert?",
            "a": "Die neueste veröffentlichte Version ist 2.15.0 vom 25. Dezember 2024. Der Hauptzweig änderte sich zuletzt am 27. März 2026, und der jüngste Push am 28. Dezember 2026 ging auf einen Entwicklungszweig namens upgrade-codebase."
          },
          {
            "q": "Sendet es meine Bilder irgendwohin?",
            "a": "Der Hersteller sagt, die Desktop-App verarbeite Bilder auf Ihrem Rechner und brauche keine Internetverbindung. Seine Datenschutzerklärung betrifft Upscayl Cloud; dort werden laut Erklärung Bilder hochgeladen, Eingaben bis zu einem Tag und Ausgaben 180 Tage aufbewahrt, und Bilder nicht zum Training von KI-Modellen verwendet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Upscayl wirkt wie eine vernünftige kostenlose Option zum Ausprobieren, wenn Sie eine Vulkan-fähige Grafikkarte unter Windows, macOS oder Linux haben und einzelne Bilder oder Stapel mit Modellen vom Typ Real-ESRGAN in einer Desktop-App vergrößern möchten, wie vom Hersteller beschrieben.",
          "Zu beachten: Eine Vulkan-fähige GPU ist nötig, die letzte veröffentlichte Version stammt vom 25. Dezember 2024, während die Entwicklung auf einem separaten Zweig weiterläuft, der Mac-App-Store-Eintrag ist kostenpflichtig, Datenschutz- und Nutzungsseiten beschreiben Upscayl Cloud, Modelle Dritter haben eigene Lizenzen, und hinzugefügte Details sind erraten statt wiederhergestellt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Upscayl-Website](https://upscayl.org) — Funktionen, Cloud-Hinweis und Fußbereich.",
          "[Upscayl-Download-Seite](https://upscayl.org/download) — Plattformen, Aussagen zu lokaler Verarbeitung und Kostenlosigkeit, FAQ-Fragen.",
          "[Upscayl-Preisseite](https://upscayl.org/pricing) — Tarife von Upscayl Cloud.",
          "[Datenschutzerklärung](https://upscayl.org/privacy) — Datenverarbeitung bei Upscayl Cloud, Stand 31. August 2025.",
          "[Nutzungsbedingungen](https://upscayl.org/terms) — Inhalte, Moderation, Haftung und anwendbares Recht, Stand 28. Oktober 2026.",
          "[Upscayl auf GitHub](https://github.com/upscayl/upscayl) — README, AGPL-3.0-Lizenz, Releases und Zweige.",
          "[Upscayl-Releases](https://github.com/upscayl/upscayl/releases) — Version 2.15.0 vom 25. Dezember 2024.",
          "[Kompatibilitätsliste](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — GPU-Hinweise aus dem Wiki des Herstellers.",
          "[Backend upscayl-ncnn](https://github.com/upscayl/upscayl-ncnn) — NCNN-Backend auf Basis von Real-ESRGAN, AGPL-3.0.",
          "[Upscayl-Dokumentation](https://docs.upscayl.org) — Anleitungen, Fehlerbehebung und Leitfaden zur Modellumwandlung.",
          "[Upscayl im Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473) — kostenpflichtiger Eintrag und Version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Real-ESRGAN Rezension](/de/power-local-llm/real-esrgan-ai-image-upscaler-review) — die Upscaler-Familie, auf der Upscayl aufbaut.",
          "[chaiNNer Rezension](/de/power-local-llm/chainner-review) — ein Knoten-Editor zum Verketten lokaler KI-Upscaling-Schritte.",
          "[LocalSR Rezension](/de/power-local-llm/localsr-review) — ein weiterer kostenloser Upscaler für Desktop und Smartphone.",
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
    "title": "Reseña de Upscayl: gratis, código abierto y sin internet",
    "seoTitle": "Reseña de Upscayl: gratis, código abierto y sin internet",
    "intro": "Upscayl es una app de escritorio gratuita y de código abierto para Windows, macOS y Linux que, según su desarrollador, amplía y mejora imágenes con modelos de IA del tipo Real-ESRGAN en tu propia tarjeta gráfica, sin conexión a internet. Esta reseña repasa lo que documentan el desarrollador y el repositorio de GitHub, el requisito de GPU con Vulkan, la app de escritorio gratuita frente a la ficha de pago de la Mac App Store y el servicio aparte Upscayl Cloud.",
    "metaDescription": "Reseña de Upscayl: escalador gratuito y de código abierto que procesa imágenes en tu equipo, según su desarrollador. Instalación, GPU y modelos.",
    "twitterDescription": "Reseña de Upscayl: escalado de imágenes gratis y de código abierto en tu equipo, sin conexión a internet, según el desarrollador.",
    "audience": "Personas con una tarjeta gráfica compatible con Vulkan que quieren ampliar fotos, escaneos o ilustraciones con una app de escritorio gratuita y saber qué documenta el desarrollador sobre hardware, precio, privacidad y el servicio de nube aparte.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl descargar",
      "upscayl gratis",
      "upscayl vs real-esrgan",
      "upscayl sin conexión",
      "escalador de imágenes ia windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**Upscayl amplía imágenes en tu propio equipo sin conexión a internet, y la app de escritorio es gratuita y de código abierto, según su desarrollador.** Funciona en Windows, macOS y Linux con una tarjeta gráfica compatible con Vulkan, y puedes añadir tus propios modelos. El repositorio tiene licencia AGPL-3.0, la última versión publicada es la 2.15.0 del 25 de diciembre de 2024 y el último push, del 28 de diciembre de 2026, fue a una rama de desarrollo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena Upscayl?",
        "answer": "Merece la pena si tienes una tarjeta gráfica compatible con Vulkan y quieres ampliar imágenes sin subirlas: según el desarrollador, la app de escritorio gratuita procesa todo en tu equipo y no necesita internet. La IA se basa en Real-ESRGAN y Vulkan y el repositorio es AGPL-3.0. Upscayl Cloud es un servicio aparte y de pago que funciona de otra manera.",
        "bullets": [
          "Comprueba primero el hardware: el README exige una GPU compatible con Vulkan y dice que Upscayl no funcionará con la mayoría de las gráficas integradas ni con CPU; la lista de compatibilidad del desarrollador da el soporte de Vulkan 1.3 como pauta general.",
          "Elige la descarga adecuada: la página de descargas del desarrollador enlaza para macOS la ficha de la Mac App Store, que mostraba un precio de pago de 14,99 € en la tienda de España el 24 de diciembre de 2026, mientras que el README también menciona un DMG en GitHub Releases y un cask de Homebrew.",
          "Separa escritorio y nube: la política de privacidad y la mayor parte de los términos del sitio del desarrollador describen Upscayl Cloud (subidas, almacenamiento, créditos), no la app de escritorio."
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
        "label": "Cómo obtener Upscayl",
        "anchor": "get-it"
      },
      {
        "label": "Primeros pasos: instalación",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "Hardware y plataformas",
        "anchor": "hardware"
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
        "label": "Errores habituales",
        "anchor": "common-mistakes"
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
            "text": "Upscayl es un escalador de imágenes de escritorio gratuito para Windows, macOS y Linux que, según su desarrollador, procesa imágenes con modelos de IA del tipo Real-ESRGAN en tu propio equipo."
          },
          {
            "type": "plain-terms",
            "text": "Abres la app, eliges una imagen o una carpeta, un modelo y un factor de ampliación, y lo ejecutas; según el README, la IA mejora la imagen «adivinando cómo podrían ser los detalles»."
          }
        ],
        "items": [
          "Precio: la app de escritorio es gratuita según el desarrollador, cuya página de descargas la llama «completely free and open source»; la ficha de la Mac App Store de la misma app es de pago (14,99 € en la tienda de España el 24 de diciembre de 2026), y el servicio aparte Upscayl Cloud tiene una prueba gratuita y planes de pago.",
          "Licencia: AGPL-3.0 para el repositorio de GitHub, y el README dice que el backend es de código abierto bajo la licencia AGPLv3; el sitio del desarrollador dice «Free and Open Source» pero no indica ninguna licencia.",
          "Motor, según el README: Real-ESRGAN y Vulkan mediante el backend upscayl-ncnn; más modelos salen del repositorio upscayl/custom-models, o conviertes los tuyos de PyTorch a NCNN.",
          "Hardware, según el README: hace falta una GPU compatible con Vulkan y muchas GPU integradas no funcionan; se indican Windows 10 o posterior, macOS 12 o posterior y Linux.",
          "Versión y actualizaciones: la última versión publicada es la 2.15.0 del 25 de diciembre de 2024, la rama principal cambió por última vez el 27 de marzo de 2026 y el push más reciente fue el 28 de diciembre de 2026 a la rama de desarrollo upgrade-codebase.",
          "Desarrollador: el pie del sitio dice «AI Corp» y el README acredita a autores individuales; ninguno da una dirección, y los términos indican que rige la ley de la India."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Upscayl en la práctica. Esta reseña se basa en la web, el repositorio, la wiki y las políticas del desarrollador."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Upscayl",
        "content": [
          "**Según el desarrollador, Upscayl Desktop es una descarga gratuita para Windows, macOS y Linux.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[upscayl.org](https://upscayl.org)"
          },
          {
            "Elemento": "Página de descargas",
            "Enlace": "[Descarga de Upscayl](https://upscayl.org/download)"
          },
          {
            "Elemento": "Descarga (GitHub Releases)",
            "Enlace": "[Versiones de Upscayl](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "Elemento": "Mac App Store (ficha de pago)",
            "Enlace": "[Upscayl en la Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Upscayl](https://docs.upscayl.org)"
          }
        ],
        "note": "Según el README: en Windows ejecuta el instalador .exe (puede aparecer un aviso de SmartScreen), en macOS abre el .dmg y arrastra Upscayl a Aplicaciones o usa el cask de Homebrew, y en Linux hay Flathub, Snap, AUR, AppImage, .deb, .rpm o un zip. La propia página de descargas del desarrollador enlaza un AppImage, un .exe de Windows y la Mac App Store."
      },
      "setup": {
        "id": "setup",
        "title": "Primeros pasos: instalación",
        "content": [
          "**Los pasos siguen la [sección de instalación del README](https://github.com/upscayl/upscayl#readme); comprueba antes que tu tarjeta gráfica sea compatible con Vulkan.**"
        ],
        "numberedItems": [
          "Descarga el archivo de tu sistema desde la [página de descarga](https://upscayl.org/download) o las [releases de GitHub](https://github.com/upscayl/upscayl/releases/latest).",
          "Windows 10 o posterior: ejecuta el .exe; si SmartScreen avisa, comprueba que el archivo viene de la página oficial y elige «Más información» y «Ejecutar de todas formas».",
          "macOS 12 o posterior: abre el .dmg, arrastra Upscayl a Aplicaciones y haz clic derecho > «Abrir»; con Homebrew: brew install --cask upscayl.",
          "Linux: instálalo desde Flathub, Snap o AUR, o marca el AppImage como ejecutable; también hay .deb, .rpm y zip.",
          "Abre la app, elige una imagen o carpeta, un modelo y un factor, y empieza."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Upscayl"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Upscayl": "2.15.0 (última versión publicada)"
          },
          {
            "Atributo": "Publicada",
            "Upscayl": "25 de diciembre de 2024 (release de GitHub)"
          },
          {
            "Atributo": "Último commit en main",
            "Upscayl": "27 de marzo de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Upscayl": "28 de diciembre de 2026 (push a rama de desarrollo)"
          },
          {
            "Atributo": "Licencia",
            "Upscayl": "AGPL-3.0 (repositorio de GitHub)"
          },
          {
            "Atributo": "Sistema operativo",
            "Upscayl": "Windows 10+, macOS 12+, Linux"
          },
          {
            "Atributo": "Dónde se ejecuta (desarrollador)",
            "Upscayl": "En tu equipo, según el desarrollador"
          },
          {
            "Atributo": "Funciona sin conexión (desarrollador)",
            "Upscayl": "Sí, según su página de descargas"
          },
          {
            "Atributo": "Requisito de GPU (README)",
            "Upscayl": "GPU compatible con Vulkan"
          },
          {
            "Atributo": "Precio escritorio (desarrollador)",
            "Upscayl": "Gratis, según el desarrollador"
          },
          {
            "Atributo": "Precio en Mac App Store",
            "Upscayl": "14,99 € (tienda ES, 24 dic. 2026)"
          },
          {
            "Atributo": "Servicio en la nube (desarrollador)",
            "Upscayl": "Aparte; prueba gratuita y planes de pago"
          },
          {
            "Atributo": "Modo por lotes (desarrollador)",
            "Upscayl": "Sí, según su sitio web"
          },
          {
            "Atributo": "Modelos propios (README)",
            "Upscayl": "Sí, de la comunidad o convertidos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "Qué es Upscayl",
        "content": [
          "**Upscayl amplía y mejora imágenes de baja resolución con modelos de IA.** El README lo describe como un escalador de imágenes con IA gratuito y de código abierto, y dice que mejora las imágenes «adivinando cómo podrían ser los detalles», con Real-ESRGAN y Vulkan; su backend, upscayl-ncnn, es un fork de Real-ESRGAN-ncnn-vulkan y tiene licencia AGPL-3.0.",
          "El sitio del desarrollador indica una ampliación de hasta 16x, procesamiento por lotes de varias imágenes de una vez, una opción Double Upscayl que pasa la imagen dos veces, una selección de modelos y ajustes de tema, modelo y resolución de salida. El FAQ del README añade que Upscayl puede mejorar imágenes de baja resolución y pixeladas, pero no puede quitar el desenfoque ni ajustar el enfoque, así que las fotos movidas encajan mal.",
          "El README acredita modelos de terceros, entre ellos HFA2k (incluido como «High Fidelity»), Remacri y UltraSharp, enlaza un repositorio upscayl/custom-models con más modelos y una guía para convertir modelos de PyTorch a NCNN. El README no indica las licencias de estos modelos, así que revisa cada uno antes de depender de él.",
          "El mismo desarrollador ofrece Upscayl Cloud, un servicio alojado aparte con créditos que, según su página, añade generación y edición de imágenes con IA. El pie del sitio dice «AI Corp», el README acredita a autores individuales y ninguno da una dirección."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware y plataformas",
        "content": [
          "**El README exige una tarjeta gráfica compatible con Vulkan e indica Windows 10 o posterior, macOS 12 o posterior y Linux.** Avisa de que muchas GPU integradas no funcionan, y su FAQ dice que Upscayl no funcionará con la mayoría de las GPU integradas ni con CPU; la wiki de compatibilidad del desarrollador dice que las GPU con soporte de Vulkan 1.3 deberían funcionar en general."
        ],
        "items": [
          "GPU dedicadas NVIDIA y AMD: la wiki de compatibilidad da por hecho que funcionan, salvo las que se han notificado como no funcionales, y nombra la serie GTX 7xx; marca la GT 920M con un signo de interrogación.",
          "Gráficos integrados: la wiki indica que la mayoría de las AMD Vega (Vega 8 Mobile y Vega 10), Intel HD Graphics 620 y 630 e Intel Iris Graphics funcionan, mientras que el README sigue diciendo que muchas GPU integradas no funcionan.",
          "Apple silicon: la wiki no menciona las GPU de Apple y el README solo indica macOS 12 o posterior.",
          "Solo CPU: el README dice que Upscayl no funcionará con la mayoría de las CPU; la documentación enlaza una solución alternativa para Windows y Linux sin tarjeta gráfica aportada por un miembro de la comunidad (issue 390 de GitHub).",
          "El README añade que puedes elegir la GPU por su GPU ID y que Windows puede anular la elección si Upscayl no está en modo de rendimiento."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Upscayl ejecuta sus modelos de imagen en tu equipo mediante el motor upscayl-ncnn y puedes añadir los tuyos; es un escalador de imágenes, no una herramienta para modelos de lenguaje.**",
          "Según la [guía del desarrollador](https://github.com/upscayl/upscayl/wiki/Guide), los modelos propios son archivos NCNN (.bin y .param) en una carpeta llamada «models», que se selecciona en Settings > Add Custom Models. Hay más modelos en el [repositorio custom-models](https://github.com/upscayl/custom-models); según la guía, los modelos por defecto solo dan 4x de forma nativa y los demás factores se obtienen reduciendo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": [
          "**Usos que documenta el desarrollador:**"
        ],
        "items": [
          "Una foto de baja resolución o pixelada: elige modelo y factor y ejecuta.",
          "Una carpeta de imágenes: usa el modo por lotes.",
          "Originales muy pequeños: prueba Double Upscayl, que pasa la imagen dos veces.",
          "Ilustraciones o material especial: carga un modelo adecuado del repositorio custom-models."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "content": [
          "**De la [FAQ del README](https://github.com/upscayl/upscayl#readme) y la [página de solución de problemas](https://github.com/upscayl/upscayl/wiki/Troubleshooting):**"
        ],
        "items": [
          "Esperar que una foto borrosa quede nítida: Upscayl no puede desenfocar ni corregir el enfoque.",
          "Detener un lote porque los archivos aún no parecen comprimidos o escalados: el posprocesado se hace tras ampliar todas las imágenes, así que espera.",
          "Dejar el GPU ID en la gráfica integrada: elige la GPU dedicada en los ajustes; el registro lista los ID.",
          "Resultados apagados con un perfil de color distinto de sRGB: convierte antes a sRGB.",
          "En Linux, sin controladores Vulkan la app no funciona."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio y licencias",
        "content": [
          "**La app de escritorio es gratuita según el desarrollador, cuya página de descargas dice «Upscayl Desktop is completely free and open source.»** El repositorio de GitHub tiene licencia AGPL-3.0 y el README dice que el backend es de código abierto bajo la licencia AGPLv3; el sitio del desarrollador dice «Free and Open Source» pero no indica licencia, y los términos de servicio no indican ninguna licencia para la app de escritorio.",
          "La ficha de la Mac App Store es otra oferta. La página de descargas la enlaza para macOS, y la tienda de España mostraba 14,99 € el 24 de diciembre de 2026 (tienda de EE. UU.: 12,99 dólares; versión 2.15.0, actualizada el 27 de diciembre de 2024). La misma página incluye la pregunta «You say Upscayl Desktop is free but the Mac App Store version is not. Why?», pero el panel de respuesta estaba vacío en el código fuente de la página que PromptQuorum leyó, y el README menciona por separado un DMG en GitHub Releases y un cask de Homebrew.",
          "Upscayl Cloud es un servicio alojado aparte. Según su página de precios tiene una prueba gratuita y planes de pago, como suscripción mensual o compra única de créditos, que se cobran en créditos; no se repiten aquí los importes, así que consulta la página de precios del desarrollador.",
          "La página de descargas también incluye la pregunta «Can I use Upscayl Desktop for commercial use?», y su panel de respuesta también estaba vacío. AGPL-3.0 es una licencia copyleft con sus propias condiciones, y los modelos de terceros tienen licencias propias, así que revisa ambas cosas tú mismo; esto no es asesoría legal."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y preguntas abiertas",
        "content": [
          "**El desarrollador dice que la app de escritorio hace todo el procesamiento en tu equipo local sin conexión a internet; su política de privacidad y la mayor parte de sus términos describen en cambio Upscayl Cloud.** La página de descargas dice «Upscayl Desktop does all the processing on your local machine. No need for internet connection.» Qué conviene sopesar:"
        ],
        "items": [
          "Alcance de la política: la Política de privacidad (actualizada el 31 de agosto de 2025) empieza con «Welcome to Upscayl Cloud» y describe un servicio en línea; PromptQuorum no encontró en ella ninguna afirmación sobre telemetría ni recopilación de datos por parte de la app de escritorio.",
          "Datos en la nube, según la política: los archivos subidos se conservan hasta un día y los resultados generados 180 días o hasta que los elimines, los archivos se guardan en AWS S3, las cuentas y funciones se ejecutan en Firebase (Google Cloud), el análisis de producto usa PostHog, y la política dice «Your images are not used to train AI models.»",
          "Alcance de los términos: los Términos de servicio (actualizados el 28 de octubre de 2026) definen el Servicio como el sitio web, los servicios y el software en conjunto, pero están escritos en torno a una plataforma en línea con cuentas y suscripciones.",
          "Responsabilidad sobre las imágenes, según los términos: conservas la plena propiedad de tu contenido y no debes subir contenido que infrinja derechos de propiedad intelectual o sea dañino u ofensivo; el contenido para adultos, sexualmente explícito y NSFW no está permitido en Upscayl Cloud, donde las imágenes y los prompts pueden ser revisados por sistemas automáticos y por el equipo del desarrollador. Los términos dicen además que el desarrollador no puede garantizar que las subidas y el procesamiento estén siempre libres de errores y limitan su responsabilidad al importe que pagaste en los doce meses anteriores.",
          "Ley aplicable: los términos dicen que se rigen por las leyes de la India, con disputas remitidas a arbitraje según las reglas del International Commercial Arbitration Court de la European Arbitration Chamber y sede en Nueva Delhi; no se indica dirección postal.",
          "Calidad de imagen: según el README, los modelos adivinan cómo podrían ser los detalles, así que el detalle añadido es verosímil, no información original; revisa las imágenes ampliadas antes de usarlas en algo que exija exactitud."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl frente a las alternativas",
        "content": [
          "Real-ESRGAN es, según el README, la familia de modelos sobre la que se construye Upscayl; chaiNNer y LocalSR son otras herramientas de ampliación de imágenes del directorio."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de precio y licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "Upscayl",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "App de escritorio; requiere GPU Vulkan"
          },
          {
            "App": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis, BSD-3-Clause",
            "Diferencia principal": "Escalador por línea de comandos y Python"
          },
          {
            "App": "[chaiNNer](/es/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de precio y licencia": "Gratis, GPL-3.0",
            "Diferencia principal": "Editor de nodos para encadenar pasos"
          },
          {
            "App": "[LocalSR](/es/power-local-llm/localsr-review)",
            "Plataformas": "Escritorio y móvil",
            "Modelo de precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Muchas redes de ampliación; beta"
          }
        ],
        "note": "Las funciones y los precios de terceros cambian; revisa cada proyecto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Quién hace Upscayl?",
            "a": "El código se publica en GitHub bajo la organización upscayl, el pie del sitio dice «AI Corp» y el README acredita a autores individuales. Los términos indican que rige la ley de la India y no dan dirección postal."
          },
          {
            "q": "¿Upscayl funciona en local?",
            "a": "Según el desarrollador, sí, en la app de escritorio: su página de descargas dice que hace todo el procesamiento en tu equipo local sin necesitar conexión a internet, y el README dice que usa Real-ESRGAN y Vulkan. Upscayl Cloud es un servicio alojado aparte."
          },
          {
            "q": "¿Upscayl es gratis?",
            "a": "La app de escritorio es gratuita según el desarrollador, y el repositorio de GitHub es AGPL-3.0. La ficha de la Mac App Store es de pago (14,99 € en la tienda de España el 24 de diciembre de 2026), y Upscayl Cloud tiene una prueba gratuita y planes de pago."
          },
          {
            "q": "¿Necesito una tarjeta gráfica?",
            "a": "Según el README, sí: exige una GPU compatible con Vulkan y dice que Upscayl no funcionará con la mayoría de las GPU integradas ni con CPU. La documentación enlaza una solución alternativa de la comunidad para Windows y Linux sin tarjeta gráfica."
          },
          {
            "q": "¿Se sigue actualizando Upscayl?",
            "a": "La última versión publicada es la 2.15.0 del 25 de diciembre de 2024. La rama principal cambió por última vez el 27 de marzo de 2026, y el push más reciente, del 28 de diciembre de 2026, fue a una rama de desarrollo llamada upgrade-codebase."
          },
          {
            "q": "¿Envía mis imágenes a algún sitio?",
            "a": "El desarrollador dice que la app de escritorio procesa las imágenes en tu equipo sin necesitar conexión a internet. Su política de privacidad se refiere a Upscayl Cloud, donde, según la política, las imágenes se suben, los archivos de entrada se conservan hasta un día, los resultados 180 días, y las imágenes no se usan para entrenar modelos de IA."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Upscayl parece una opción gratuita razonable para probar si tienes una tarjeta gráfica compatible con Vulkan en Windows, macOS o Linux y quieres ampliar imágenes sueltas o por lotes con modelos del tipo Real-ESRGAN en una app de escritorio, tal como lo describe el desarrollador.",
          "A tener en cuenta: se necesita una GPU con Vulkan, la última versión publicada es del 25 de diciembre de 2024 mientras el desarrollo sigue en una rama aparte, la ficha de Mac App Store es de pago, las páginas de privacidad y términos describen Upscayl Cloud, los modelos de terceros tienen licencias propias y el detalle añadido se adivina en lugar de recuperarse."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Upscayl](https://upscayl.org) — funciones, aviso de Cloud y pie de página.",
          "[Página de descargas de Upscayl](https://upscayl.org/download) — plataformas, afirmaciones de procesamiento local y gratuidad, preguntas del FAQ.",
          "[Página de precios de Upscayl](https://upscayl.org/pricing) — planes de Upscayl Cloud.",
          "[Política de privacidad](https://upscayl.org/privacy) — tratamiento de datos en Upscayl Cloud, actualizada el 31 de agosto de 2025.",
          "[Términos de servicio](https://upscayl.org/terms) — contenido, moderación, responsabilidad y ley aplicable, actualizados el 28 de octubre de 2026.",
          "[Upscayl en GitHub](https://github.com/upscayl/upscayl) — README, licencia AGPL-3.0, versiones y ramas.",
          "[Versiones de Upscayl](https://github.com/upscayl/upscayl/releases) — versión 2.15.0 del 25 de diciembre de 2024.",
          "[Lista de compatibilidad](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — notas sobre GPU de la wiki del desarrollador.",
          "[Backend upscayl-ncnn](https://github.com/upscayl/upscayl-ncnn) — backend NCNN basado en Real-ESRGAN, AGPL-3.0.",
          "[Documentación de Upscayl](https://docs.upscayl.org) — guías, solución de problemas y guía de conversión de modelos.",
          "[Upscayl en la Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473) — ficha de pago y versión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review) — la familia de escaladores sobre la que se construye Upscayl.",
          "[Reseña de chaiNNer](/es/power-local-llm/chainner-review) — un editor de nodos para encadenar pasos de ampliación con IA local.",
          "[Reseña de LocalSR](/es/power-local-llm/localsr-review) — otro escalador gratuito para escritorio y móvil.",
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
    "title": "Upscayl Review : gratuit, open source et hors ligne",
    "seoTitle": "Upscayl Review : gratuit, open source et hors ligne",
    "intro": "Upscayl est une application de bureau gratuite et open source pour Windows, macOS et Linux qui, selon son éditeur, agrandit et améliore les images avec des modèles d’IA de type Real-ESRGAN sur votre propre carte graphique, sans connexion internet. Cet article présente ce que documentent l’éditeur et le dépôt GitHub, l’exigence d’un GPU Vulkan, l’application de bureau gratuite face à la fiche payante du Mac App Store et au service distinct Upscayl Cloud.",
    "metaDescription": "Upscayl Review : upscaler gratuit et open source qui traite les images sur votre ordinateur, selon son éditeur. Installation, GPU requis, modèles.",
    "twitterDescription": "Upscayl Review : agrandissement d’images gratuit et open source sur votre ordinateur, sans connexion internet, selon l’éditeur.",
    "audience": "Les personnes dotées d’une carte graphique compatible Vulkan qui veulent agrandir des photos, des scans ou des illustrations avec une application de bureau gratuite, et savoir ce que l’éditeur documente sur le matériel, le prix, la confidentialité et le service cloud distinct.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl télécharger",
      "upscayl gratuit",
      "upscayl vs real-esrgan",
      "upscayl hors ligne",
      "upscaler image ia windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**Upscayl agrandit des images sur votre propre ordinateur sans connexion internet, et l’application de bureau est gratuite et open source, selon son éditeur.** Elle fonctionne sous Windows, macOS et Linux avec une carte graphique compatible Vulkan, et vous pouvez ajouter vos propres modèles. Le dépôt est sous licence AGPL-3.0, la dernière version publiée est la 2.15.0 du 25 décembre 2024, et le dernier push, du 28 décembre 2026, porte sur une branche de développement.",
    "quickAnswerTop": {
      "fr": {
        "question": "Upscayl vaut-il le coup ?",
        "answer": "Oui si vous avez une carte graphique compatible Vulkan et voulez agrandir des images sans les téléverser : selon l’éditeur, l’application de bureau gratuite traite tout sur votre machine, sans internet. L’IA repose sur Real-ESRGAN et Vulkan et le dépôt est sous AGPL-3.0. Upscayl Cloud est un service distinct et payant qui fonctionne autrement.",
        "bullets": [
          "Vérifiez d’abord le matériel : le README exige un GPU compatible Vulkan et indique qu’Upscayl ne fonctionnera pas avec la plupart des cartes graphiques intégrées ni des processeurs seuls ; la liste de compatibilité de l’éditeur donne la prise en charge de Vulkan 1.3 comme repère général.",
          "Choisissez le bon téléchargement : la page de téléchargement de l’éditeur renvoie vers la fiche du Mac App Store pour macOS, qui affichait un prix payant dans la boutique américaine le 24 décembre 2026 (12,99 dollars), tandis que le README mentionne aussi un DMG sur GitHub Releases et un cask Homebrew.",
          "Séparez bureau et cloud : la politique de confidentialité et l’essentiel des conditions du site de l’éditeur décrivent Upscayl Cloud (téléversements, stockage, crédits), pas l’application de bureau."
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
        "label": "Obtenir Upscayl",
        "anchor": "get-it"
      },
      {
        "label": "Premiers pas : installation",
        "anchor": "setup"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "De quoi il s’agit",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "Matériel et plateformes",
        "anchor": "hardware"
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
        "label": "Erreurs courantes",
        "anchor": "common-mistakes"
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
            "text": "Upscayl est un upscaler d’images de bureau gratuit pour Windows, macOS et Linux qui, selon son éditeur, traite les images avec des modèles d’IA de type Real-ESRGAN sur votre propre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez l’application, choisissez une image ou un dossier, un modèle et un facteur d’agrandissement, puis lancez le traitement ; selon le README, l’IA améliore l’image en « devinant à quoi pourraient ressembler les détails »."
          }
        ],
        "items": [
          "Prix : l’application de bureau est gratuite selon l’éditeur, dont la page de téléchargement la qualifie de « completely free and open source » ; la fiche du Mac App Store de la même application est payante (12,99 dollars dans la boutique américaine le 24 décembre 2026), et le service distinct Upscayl Cloud propose un essai gratuit et des forfaits payants.",
          "Licence : AGPL-3.0 pour le dépôt GitHub, et le README indique que le backend est open source sous licence AGPLv3 ; le site de l’éditeur dit « Free and Open Source » sans nommer de licence.",
          "Moteur, selon le README : Real-ESRGAN et Vulkan via le backend upscayl-ncnn ; d’autres modèles viennent du dépôt upscayl/custom-models, ou vous convertissez les vôtres de PyTorch vers NCNN.",
          "Matériel, selon le README : un GPU compatible Vulkan est requis et de nombreux GPU intégrés ne fonctionnent pas ; Windows 10 ou plus récent, macOS 12 ou plus récent et Linux sont indiqués.",
          "Version et mises à jour : la dernière version publiée est la 2.15.0 du 25 décembre 2024, la branche principale a changé pour la dernière fois le 27 mars 2026, et le push le plus récent date du 28 décembre 2026 sur la branche de développement upgrade-codebase.",
          "Éditeur : le pied de page du site indique « AI Corp » et le README cite des auteurs individuels ; ni l’un ni l’autre ne donne d’adresse, et les conditions indiquent que le droit indien s’applique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Upscayl en pratique. Cet article repose sur le site, le dépôt, le wiki et les règles de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Upscayl",
        "content": [
          "**Selon l’éditeur, Upscayl Desktop est un téléchargement gratuit pour Windows, macOS et Linux.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[upscayl.org](https://upscayl.org)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[Téléchargement d’Upscayl](https://upscayl.org/download)"
          },
          {
            "Élément": "Téléchargement (GitHub Releases)",
            "Lien": "[Versions d’Upscayl](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "Élément": "Mac App Store (fiche payante)",
            "Lien": "[Upscayl sur le Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "Élément": "Code source",
            "Lien": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation d’Upscayl](https://docs.upscayl.org)"
          }
        ],
        "note": "Selon le README : sous Windows, lancez l’installeur .exe (un avertissement SmartScreen peut apparaître) ; sous macOS, ouvrez le .dmg et glissez Upscayl dans Applications, ou utilisez le cask Homebrew ; sous Linux, Flathub, Snap, AUR, AppImage, .deb, .rpm ou un zip sont proposés. La page de téléchargement de l’éditeur renvoie elle-même vers un AppImage, un .exe Windows et le Mac App Store."
      },
      "setup": {
        "id": "setup",
        "title": "Premiers pas : installation",
        "content": [
          "**Les étapes suivent la [section installation du README](https://github.com/upscayl/upscayl#readme) ; vérifiez d’abord que votre carte graphique est compatible Vulkan.**"
        ],
        "numberedItems": [
          "Récupérez le fichier de votre système sur la [page de téléchargement](https://upscayl.org/download) ou dans les [releases GitHub](https://github.com/upscayl/upscayl/releases/latest).",
          "Windows 10 ou plus récent : lancez le .exe ; si SmartScreen avertit, vérifiez que le fichier vient de la page officielle, puis choisissez « Informations complémentaires » et « Exécuter quand même ».",
          "macOS 12 ou plus récent : ouvrez le .dmg, glissez Upscayl dans Applications, puis clic droit > « Ouvrir » ; avec Homebrew : brew install --cask upscayl.",
          "Linux : installez depuis Flathub, Snap ou l’AUR, ou rendez l’AppImage exécutable ; des fichiers .deb, .rpm et zip existent aussi.",
          "Ouvrez l’application, choisissez une image ou un dossier, un modèle et un facteur, puis lancez."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Upscayl"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Upscayl": "2.15.0 (dernière version publiée)"
          },
          {
            "Attribut": "Publiée",
            "Upscayl": "25 décembre 2024 (release GitHub)"
          },
          {
            "Attribut": "Dernier commit sur main",
            "Upscayl": "27 mars 2026"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Upscayl": "28 décembre 2026 (push sur branche de dév.)"
          },
          {
            "Attribut": "Licence",
            "Upscayl": "AGPL-3.0 (dépôt GitHub)"
          },
          {
            "Attribut": "Système d’exploitation",
            "Upscayl": "Windows 10+, macOS 12+, Linux"
          },
          {
            "Attribut": "Où il s’exécute (éditeur)",
            "Upscayl": "Sur votre ordinateur, selon l’éditeur"
          },
          {
            "Attribut": "Hors ligne (éditeur)",
            "Upscayl": "Oui, selon sa page de téléchargement"
          },
          {
            "Attribut": "Exigence GPU (README)",
            "Upscayl": "GPU compatible Vulkan"
          },
          {
            "Attribut": "Prix bureau (éditeur)",
            "Upscayl": "Gratuit, selon l’éditeur"
          },
          {
            "Attribut": "Prix Mac App Store",
            "Upscayl": "Payant (12,99 $, boutique US, 24 déc. 2026)"
          },
          {
            "Attribut": "Service cloud (éditeur)",
            "Upscayl": "Distinct ; essai gratuit et forfaits payants"
          },
          {
            "Attribut": "Traitement par lots (éditeur)",
            "Upscayl": "Oui, selon le site de l’éditeur"
          },
          {
            "Attribut": "Modèles perso (README)",
            "Upscayl": "Oui, modèles communautaires ou convertis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "Ce qu’est Upscayl",
        "content": [
          "**Upscayl agrandit et améliore les images de faible résolution avec des modèles d’IA.** Le README le décrit comme un upscaler d’images IA gratuit et open source et dit qu’il améliore les images en « devinant à quoi pourraient ressembler les détails », avec Real-ESRGAN et Vulkan ; son backend, upscayl-ncnn, est un fork de Real-ESRGAN-ncnn-vulkan et est sous AGPL-3.0.",
          "Le site de l’éditeur annonce un agrandissement jusqu’à 16x, le traitement par lots de plusieurs images d’un coup, une option Double Upscayl qui fait passer l’image deux fois, un choix de modèles et des réglages de thème, de modèle et de résolution de sortie. La FAQ du README précise qu’Upscayl peut améliorer des images de faible résolution et pixellisées, mais ne peut ni corriger un flou ni régler la mise au point ; les images floues conviennent donc mal.",
          "Le README cite des modèles tiers, dont HFA2k (inclus sous le nom « High Fidelity »), Remacri et UltraSharp, renvoie vers un dépôt upscayl/custom-models pour d’autres modèles et vers un guide de conversion des modèles PyTorch vers NCNN. Le README n’indique pas les licences de ces modèles ; vérifiez chacun avant de vous y fier.",
          "Le même éditeur propose Upscayl Cloud, un service hébergé distinct avec des crédits qui, selon sa page, ajoute la génération et l’édition d’images par IA. Le pied de page du site indique « AI Corp », le README cite des auteurs individuels, et aucun ne donne d’adresse."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Matériel et plateformes",
        "content": [
          "**Le README exige une carte graphique compatible Vulkan et indique Windows 10 ou plus récent, macOS 12 ou plus récent et Linux.** Il avertit que de nombreux GPU intégrés ne fonctionnent pas, et sa FAQ dit qu’Upscayl ne fonctionnera pas avec la plupart des GPU intégrés ni des processeurs seuls ; le wiki de compatibilité de l’éditeur dit que les GPU compatibles Vulkan 1.3 devraient en général convenir."
        ],
        "items": [
          "GPU dédiés NVIDIA et AMD : le wiki de compatibilité part du principe qu’ils fonctionnent, sauf ceux signalés comme défaillants, et cite la série GTX 7xx ; il marque la GT 920M d’un point d’interrogation.",
          "Graphismes intégrés : le wiki indique que la plupart des AMD Vega (Vega 8 Mobile et Vega 10), les Intel HD Graphics 620 et 630 et les Intel Iris Graphics fonctionnent, alors que le README dit toujours que de nombreux GPU intégrés ne fonctionnent pas.",
          "Apple silicon : le wiki ne mentionne pas les GPU Apple et le README indique seulement macOS 12 ou plus récent.",
          "Processeur seul : le README dit qu’Upscayl ne fonctionnera pas avec la plupart des processeurs ; la documentation renvoie vers une solution de contournement pour Windows et Linux sans carte graphique, proposée par un membre de la communauté (issue GitHub 390).",
          "Le README ajoute que vous pouvez choisir le GPU par son GPU ID et que Windows peut écraser ce choix si Upscayl n’est pas en mode performance."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "content": [
          "**Upscayl exécute ses modèles d’image sur votre ordinateur via le moteur upscayl-ncnn, et vous pouvez en ajouter ; c’est un upscaler d’images, pas un outil pour modèles de langage.**",
          "Selon le [guide de l’éditeur](https://github.com/upscayl/upscayl/wiki/Guide), les modèles personnalisés sont des fichiers NCNN (.bin et .param) placés dans un dossier « models », à sélectionner dans Settings > Add Custom Models. D’autres modèles se trouvent dans le [dépôt custom-models](https://github.com/upscayl/custom-models) ; d’après le guide, les modèles par défaut ne sortent nativement qu’en 4x, les autres facteurs étant obtenus par réduction."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": [
          "**Usages documentés par l’éditeur :**"
        ],
        "items": [
          "Une photo basse résolution ou pixelisée : choisissez un modèle et un facteur, puis lancez.",
          "Un dossier d’images : utilisez le mode par lots.",
          "Des sources très petites : essayez Double Upscayl, qui traite l’image deux fois.",
          "Illustrations ou contenus particuliers : chargez un modèle adapté du dépôt custom-models."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "content": [
          "**D’après la [FAQ du README](https://github.com/upscayl/upscayl#readme) et la [page de dépannage](https://github.com/upscayl/upscayl/wiki/Troubleshooting) :**"
        ],
        "items": [
          "Attendre qu’une photo floue devienne nette : Upscayl ne peut ni défloutter ni corriger la mise au point.",
          "Interrompre un lot parce que les fichiers ne semblent pas encore compressés ou redimensionnés : le post-traitement vient après toutes les images, patientez.",
          "Laisser le GPU ID sur la puce intégrée : choisissez le GPU dédié dans les réglages ; le journal liste les ID.",
          "Résultats délavés avec un profil colorimétrique autre que sRGB : convertissez d’abord en sRGB.",
          "Sous Linux, des pilotes Vulkan manquants empêchent l’application de fonctionner."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licences",
        "content": [
          "**L’application de bureau est gratuite selon l’éditeur, dont la page de téléchargement dit « Upscayl Desktop is completely free and open source. »** Le dépôt GitHub est sous licence AGPL-3.0 et le README indique que le backend est open source sous licence AGPLv3 ; le site de l’éditeur dit « Free and Open Source » sans nommer de licence, et les conditions d’utilisation n’indiquent aucune licence pour l’application de bureau.",
          "La fiche du Mac App Store est une offre différente. La page de téléchargement la propose pour macOS, et la boutique américaine affichait 12,99 dollars le 24 décembre 2026 (version 2.15.0, mise à jour le 27 décembre 2024) ; PromptQuorum n’a pas relevé de prix pour la boutique française. Prix en dollars US ; les prix en France peuvent varier. La même page contient la question « You say Upscayl Desktop is free but the Mac App Store version is not. Why? », mais le panneau de réponse était vide dans le code source de la page lu par PromptQuorum, et le README mentionne séparément un DMG sur GitHub Releases et un cask Homebrew.",
          "Upscayl Cloud est un service hébergé distinct. Selon sa page de tarifs, il propose un essai gratuit et des forfaits payants, en abonnement mensuel ou en achat unique de crédits, facturés en crédits ; les montants ne sont pas repris ici, consultez la page de tarifs de l’éditeur.",
          "La page de téléchargement contient aussi la question « Can I use Upscayl Desktop for commercial use? », dont le panneau de réponse était également vide. L’AGPL-3.0 est une licence copyleft avec ses propres conditions, et les modèles tiers ont leurs propres licences ; vérifiez les deux vous-même, ceci n’est pas un conseil juridique."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et questions ouvertes",
        "content": [
          "**L’éditeur dit que l’application de bureau effectue tout le traitement sur votre machine, sans connexion internet ; sa politique de confidentialité et l’essentiel de ses conditions décrivent en revanche Upscayl Cloud.** La page de téléchargement dit « Upscayl Desktop does all the processing on your local machine. No need for internet connection. » Ce qu’il faut peser :"
        ],
        "items": [
          "Portée de la politique : la politique de confidentialité (mise à jour le 31 août 2025) s’ouvre sur « Welcome to Upscayl Cloud » et décrit un service en ligne ; PromptQuorum n’y a trouvé aucune affirmation sur la télémétrie ou la collecte de données par l’application de bureau.",
          "Données cloud, selon la politique : les fichiers téléversés sont conservés jusqu’à un jour et les résultats générés 180 jours ou jusqu’à leur suppression, les fichiers sont stockés chez AWS S3, les comptes et fonctions tournent sur Firebase (Google Cloud), les analyses produit passent par PostHog, et la politique dit « Your images are not used to train AI models. »",
          "Portée des conditions : les conditions d’utilisation (mises à jour le 28 octobre 2026) définissent le Service comme le site, les services et le logiciel ensemble, mais sont rédigées autour d’une plateforme en ligne avec comptes et abonnements.",
          "Responsabilité sur les images, selon les conditions : vous conservez l’entière propriété de votre contenu et ne devez pas téléverser de contenu portant atteinte à la propriété intellectuelle ou nuisible ou offensant ; les contenus pour adultes, sexuellement explicites et NSFW ne sont pas autorisés sur Upscayl Cloud, où les images et les prompts peuvent être examinés par des systèmes automatiques et par l’équipe de l’éditeur. Les conditions disent aussi que l’éditeur ne peut garantir que les téléversements et le traitement seront toujours exempts d’erreurs, et limitent sa responsabilité au montant que vous avez payé au cours des douze mois précédents.",
          "Droit applicable : les conditions indiquent qu’elles sont régies par le droit indien, les litiges étant renvoyés à un arbitrage selon les règles de l’International Commercial Arbitration Court de l’European Arbitration Chamber, avec siège à New Delhi ; aucune adresse postale n’est donnée.",
          "Qualité d’image : selon le README, les modèles devinent à quoi pourraient ressembler les détails ; les détails ajoutés sont donc plausibles, pas une information d’origine. Vérifiez les images agrandies avant de les utiliser là où l’exactitude compte."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl face aux alternatives",
        "content": [
          "Real-ESRGAN est, selon le README, la famille de modèles sur laquelle repose Upscayl ; chaiNNer et LocalSR sont d’autres outils d’agrandissement d’images de l’annuaire."
        ],
        "columns": [
          "App",
          "Plateformes",
          "Modèle de prix et licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "Upscayl",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit, AGPL-3.0",
            "Différence principale": "App de bureau ; GPU Vulkan requis"
          },
          {
            "App": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit, BSD-3-Clause",
            "Différence principale": "Upscaler en ligne de commande et Python"
          },
          {
            "App": "[chaiNNer](/fr/power-local-llm/chainner-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Modèle de prix et licence": "Gratuit, GPL-3.0",
            "Différence principale": "Éditeur de nœuds pour enchaîner"
          },
          {
            "App": "[LocalSR](/fr/power-local-llm/localsr-review)",
            "Plateformes": "Bureau et mobile",
            "Modèle de prix et licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Nombreux réseaux d’agrandissement ; bêta"
          }
        ],
        "note": "Les fonctions et les prix des tiers évoluent ; vérifiez chaque projet avant de décider."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qui produit Upscayl ?",
            "a": "Le code est publié sur GitHub sous l’organisation upscayl, le pied de page du site indique « AI Corp » et le README cite des auteurs individuels. Les conditions indiquent que le droit indien s’applique et ne donnent aucune adresse postale."
          },
          {
            "q": "Upscayl fonctionne-t-il en local ?",
            "a": "Selon l’éditeur, oui pour l’application de bureau : sa page de téléchargement dit qu’elle effectue tout le traitement sur votre machine sans connexion internet, et le README dit qu’elle utilise Real-ESRGAN et Vulkan. Upscayl Cloud est un service hébergé distinct."
          },
          {
            "q": "Upscayl est-il gratuit ?",
            "a": "L’application de bureau est gratuite selon l’éditeur, et le dépôt GitHub est sous AGPL-3.0. La fiche du Mac App Store est payante (12,99 dollars dans la boutique américaine le 24 décembre 2026), et Upscayl Cloud propose un essai gratuit et des forfaits payants."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Selon le README, oui : il exige un GPU compatible Vulkan et dit qu’Upscayl ne fonctionnera pas avec la plupart des GPU intégrés ni des processeurs seuls. La documentation renvoie vers une solution de contournement communautaire pour Windows et Linux sans carte graphique."
          },
          {
            "q": "Upscayl est-il encore mis à jour ?",
            "a": "La dernière version publiée est la 2.15.0 du 25 décembre 2024. La branche principale a changé pour la dernière fois le 27 mars 2026, et le push le plus récent, du 28 décembre 2026, est allé sur une branche de développement nommée upgrade-codebase."
          },
          {
            "q": "Envoie-t-il mes images quelque part ?",
            "a": "L’éditeur dit que l’application de bureau traite les images sur votre machine sans connexion internet. Sa politique de confidentialité concerne Upscayl Cloud où, selon la politique, les images sont téléversées, les fichiers d’entrée conservés jusqu’à un jour, les résultats 180 jours, et les images ne servent pas à entraîner des modèles d’IA."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Upscayl semble une option gratuite raisonnable à essayer si vous avez une carte graphique compatible Vulkan sous Windows, macOS ou Linux et voulez agrandir des images isolées ou par lots avec des modèles de type Real-ESRGAN dans une application de bureau, comme le décrit l’éditeur.",
          "À garder en tête : un GPU Vulkan est requis, la dernière version publiée date du 25 décembre 2024 alors que le développement continue sur une branche distincte, la fiche Mac App Store est payante, les pages de confidentialité et de conditions décrivent Upscayl Cloud, les modèles tiers ont leurs propres licences, et les détails ajoutés sont devinés et non récupérés."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Upscayl](https://upscayl.org) — fonctions, bandeau Cloud et pied de page.",
          "[Page de téléchargement d’Upscayl](https://upscayl.org/download) — plateformes, affirmations sur le traitement local et la gratuité, questions de la FAQ.",
          "[Page de tarifs d’Upscayl](https://upscayl.org/pricing) — forfaits d’Upscayl Cloud.",
          "[Politique de confidentialité](https://upscayl.org/privacy) — traitement des données d’Upscayl Cloud, mise à jour le 31 août 2025.",
          "[Conditions d’utilisation](https://upscayl.org/terms) — contenu, modération, responsabilité et droit applicable, mises à jour le 28 octobre 2026.",
          "[Upscayl sur GitHub](https://github.com/upscayl/upscayl) — README, licence AGPL-3.0, versions et branches.",
          "[Versions d’Upscayl](https://github.com/upscayl/upscayl/releases) — version 2.15.0 du 25 décembre 2024.",
          "[Liste de compatibilité](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — notes sur les GPU du wiki de l’éditeur.",
          "[Backend upscayl-ncnn](https://github.com/upscayl/upscayl-ncnn) — backend NCNN basé sur Real-ESRGAN, AGPL-3.0.",
          "[Documentation d’Upscayl](https://docs.upscayl.org) — guides, dépannage et guide de conversion de modèles.",
          "[Upscayl sur le Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473) — fiche payante et version."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review) — la famille d’upscalers sur laquelle repose Upscayl.",
          "[Test de chaiNNer](/fr/power-local-llm/chainner-review) — un éditeur de nœuds pour enchaîner des étapes d’agrandissement par IA locale.",
          "[Test de LocalSR](/fr/power-local-llm/localsr-review) — un autre upscaler gratuit pour bureau et mobile.",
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
    "title": "Upscaylレビュー：無料・オープンソース・オフライン",
    "seoTitle": "Upscaylレビュー：無料・オープンソース・オフライン",
    "intro": "Upscaylは、Windows・macOS・Linux向けの無料のオープンソース・デスクトップアプリです。開発元によると、Real-ESRGAN系のAIモデルを使い、インターネット接続なしで、お使いのグラフィックスカード上で画像を拡大・補正します。このレビューでは、開発元とGitHubリポジトリが公開している情報、VulkanGPUの要件、無料のデスクトップ版と有料のMac App Store版、別サービスのUpscayl Cloudを整理します。",
    "metaDescription": "Upscaylレビュー。開発元によると画像を自分のPC上で処理する無料のオープンソース・アップスケーラー。導入手順、必要なGPU、モデル追加を解説。",
    "twitterDescription": "Upscaylレビュー：開発元によると、インターネット接続なしで自分のパソコン上で画像を拡大できる無料のオープンソースアプリです。",
    "audience": "Vulkan対応のグラフィックスカードを持ち、写真・スキャン・イラストを無料のデスクトップアプリで拡大したい方、そしてハードウェア、価格、プライバシー、別サービスのクラウドについて開発元が公開している内容を知りたい方。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl ダウンロード",
      "upscayl 無料",
      "upscayl vs real-esrgan",
      "upscayl オフライン",
      "AI 画像 高画質化 windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**Upscaylは、インターネット接続なしで自分のパソコン上で画像を拡大でき、デスクトップ版は開発元によると無料のオープンソースです。** Vulkan対応のグラフィックスカードがあればWindows・macOS・Linuxで動作し、独自のモデルも追加できます。リポジトリはAGPL-3.0で、公開されている最新リリースは2024年12月25日の2.15.0、最新のプッシュは2026年12月28日の開発ブランチ向けです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Upscaylは使う価値がありますか？",
        "answer": "Vulkan対応のグラフィックスカードがあり、画像をアップロードせずに拡大したいなら価値があります。開発元は、無料のデスクトップ版はすべて手元のマシンで処理し、インターネット接続は不要だとしています。AIはReal-ESRGANとVulkanに基づき、リポジトリはAGPL-3.0です。Upscayl Cloudは仕組みの異なる別の有料サービスです。",
        "bullets": [
          "まずハードウェアを確認：READMEはVulkan対応GPUを必須とし、ほとんどの統合GPUやCPUでは動作しないとしています。開発元の互換性リストはVulkan 1.3対応を一般的な目安としています。",
          "入手方法を選ぶ：開発元のダウンロードページはmacOS向けにMac App Storeの掲載ページへリンクしており、日本のストアでは2026年12月24日時点で¥2,000の有料表示でした。READMEはGitHub ReleasesのDMGとHomebrewのcaskも挙げています。",
          "デスクトップ版とクラウド版を分けて考える：開発元サイトのプライバシーポリシーと利用規約の大半はUpscayl Cloud（アップロード、保存、クレジット）について書かれており、デスクトップ版のものではありません。"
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
        "label": "Upscaylの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "はじめ方：導入手順",
        "anchor": "setup"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "Upscaylとは",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "ハードウェアと対応プラットフォーム",
        "anchor": "hardware"
      },
      {
        "label": "ローカルモデルへの対応",
        "anchor": "local-models"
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
        "label": "価格とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "プライバシーと未解決の点",
        "anchor": "privacy"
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
            "text": "Upscaylは、開発元によると、Real-ESRGAN系のAIモデルでお使いのパソコン上の画像を処理する、Windows・macOS・Linux向けの無料デスクトップ画像アップスケーラーです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを開いて画像またはフォルダ、モデル、拡大倍率を選んで実行します。READMEによれば、AIは「細部がどうなっているかを推測して」画像を補正します。"
          }
        ],
        "items": [
          "価格：開発元によればデスクトップ版は無料で、ダウンロードページは「completely free and open source」としています。同じアプリのMac App Store版は有料（日本のストアで2026年12月24日時点¥2,000）で、別サービスのUpscayl Cloudには無料トライアルと有料プランがあります。",
          "ライセンス：GitHubリポジトリはAGPL-3.0で、READMEはバックエンドをAGPLv3ライセンスのオープンソースとしています。開発元のサイトは「Free and Open Source」としていますが、ライセンス名は記載していません。",
          "エンジン（README）：upscayl-ncnnバックエンド経由のReal-ESRGANとVulkan。追加モデルはupscayl/custom-modelsリポジトリから入手するか、PyTorchからNCNNへ自分で変換します。",
          "ハードウェア（README）：Vulkan対応GPUが必須で、多くの統合GPUは動作しません。Windows 10以降、macOS 12以降、Linuxが記載されています。",
          "バージョンと更新：公開されている最新リリースは2024年12月25日の2.15.0、メインブランチの最終変更は2026年3月27日、最新のプッシュは2026年12月28日の開発ブランチupgrade-codebaseです。",
          "開発元：サイトのフッターには「AI Corp」、READMEには個人の作者名の記載があり、どちらも住所は載せていません。利用規約はインドの法律が準拠法だとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはUpscaylの実機テストを行っていません。このレビューは開発元のウェブサイト、リポジトリ、Wiki、ポリシーに基づいています。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Upscaylの入手方法",
        "content": [
          "**開発元によれば、Upscayl DesktopはWindows・macOS・Linux向けの無料ダウンロードです。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[upscayl.org](https://upscayl.org)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[Upscaylのダウンロード](https://upscayl.org/download)"
          },
          {
            "項目": "ダウンロード（GitHub Releases）",
            "リンク": "[Upscaylのリリース](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "項目": "Mac App Store（有料）",
            "リンク": "[Mac App StoreのUpscayl](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Upscaylドキュメント](https://docs.upscayl.org)"
          }
        ],
        "note": "READMEによれば、Windowsでは.exeインストーラーを実行します（SmartScreenの警告が出ることがあります）。macOSでは.dmgを開いてUpscaylをアプリケーションにドラッグするか、Homebrewのcaskを使います。LinuxではFlathub、Snap、AUR、AppImage、.deb、.rpm、zipが使えます。開発元のダウンロードページ自体は、AppImage、Windowsの.exe、Mac App Storeへリンクしています。"
      },
      "setup": {
        "id": "setup",
        "title": "はじめ方：導入手順",
        "content": [
          "**手順は[READMEのインストール案内](https://github.com/upscayl/upscayl#readme)に沿っています。まずグラフィックスカードがVulkanに対応しているか確認してください。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://upscayl.org/download)か[GitHubのリリース](https://github.com/upscayl/upscayl/releases/latest)から、お使いのOS向けのファイルを入手します。",
          "Windows 10以降：.exeを実行します。SmartScreenの警告が出たら、公式ページから入手したファイルであることを確認してから「詳細情報」→「実行」を選びます。",
          "macOS 12以降：.dmgを開いてUpscaylをアプリケーションにドラッグし、右クリックして「開く」を選びます。Homebrewなら brew install --cask upscayl です。",
          "Linux：Flathub、Snap、AURから入れるか、AppImageに実行権限を付けます。.deb、.rpm、zipもあります。",
          "アプリを開き、画像かフォルダー、モデル、倍率を選んで拡大を開始します。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Upscayl"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Upscayl": "2.15.0（公開済みの最新リリース）"
          },
          {
            "項目": "リリース日",
            "Upscayl": "2024年12月25日（GitHubリリース）"
          },
          {
            "項目": "mainの最終コミット",
            "Upscayl": "2026年3月27日"
          },
          {
            "項目": "最終更新",
            "Upscayl": "2026年12月28日（開発ブランチへのプッシュ）"
          },
          {
            "項目": "ライセンス",
            "Upscayl": "AGPL-3.0（GitHubリポジトリ）"
          },
          {
            "項目": "対応OS",
            "Upscayl": "Windows 10以降、macOS 12以降、Linux"
          },
          {
            "項目": "動作場所（開発元）",
            "Upscayl": "開発元によればお使いのパソコン上"
          },
          {
            "項目": "オフライン動作（開発元）",
            "Upscayl": "開発元のダウンロードページによれば可"
          },
          {
            "項目": "GPU要件（README）",
            "Upscayl": "Vulkan対応GPU"
          },
          {
            "項目": "デスクトップ版の価格（開発元）",
            "Upscayl": "開発元によれば無料"
          },
          {
            "項目": "Mac App Storeの価格",
            "Upscayl": "¥2,000（日本のストア、2026年12月24日）"
          },
          {
            "項目": "クラウド版（開発元）",
            "Upscayl": "別サービス。無料トライアルと有料プラン"
          },
          {
            "項目": "バッチ処理（開発元）",
            "Upscayl": "開発元のサイトによれば可"
          },
          {
            "項目": "カスタムモデル（README）",
            "Upscayl": "可（コミュニティ製または変換モデル）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "Upscaylとは",
        "content": [
          "**Upscaylは、低解像度の画像をAIモデルで拡大・補正するアプリです。** READMEは無料のオープンソースAI画像アップスケーラーと説明し、Real-ESRGANとVulkanを使って「細部がどうなっているかを推測して」画像を補正するとしています。バックエンドのupscayl-ncnnはReal-ESRGAN-ncnn-vulkanのフォークで、AGPL-3.0です。",
          "開発元のサイトには、最大16倍の拡大、複数画像の一括処理、画像を2回処理する「Double Upscayl」オプション、モデルの選択、テーマ・モデル・出力解像度の設定が挙げられています。READMEのFAQは、Upscaylは低解像度やピクセル化した画像を補正できるが、ぼけの除去やピント調整はできないため、ピンボケ画像には向かないと補足しています。",
          "READMEはHFA2k（「High Fidelity」として同梱）、Remacri、UltraSharpなどサードパーティ製モデルに謝辞を記し、追加モデル用のupscayl/custom-modelsリポジトリと、PyTorchモデルをNCNNに変換するガイドへリンクしています。READMEはこれらのモデルのライセンスを記載していないため、利用前に各モデルを確認してください。",
          "同じ開発元は、クレジット制の別サービスUpscayl Cloudも提供しており、そのページによればAI画像生成と編集が加わります。サイトのフッターには「AI Corp」、READMEには個人の作者名の記載があり、どちらも住所はありません。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "ハードウェアと対応プラットフォーム",
        "content": [
          "**READMEはVulkan対応のグラフィックスカードを必須とし、Windows 10以降、macOS 12以降、Linuxを挙げています。** 多くの統合GPUは動作しないと警告し、FAQでもUpscaylはほとんどの統合GPUやCPUでは動作しないとしています。開発元の互換性ウィキは、Vulkan 1.3に対応するGPUなら一般に問題ないとしています。"
        ],
        "items": [
          "専用のNVIDIA／AMD GPU：互換性ウィキは、動作しないと報告されたものを除き動作すると想定し、GTX 7xxシリーズを挙げています。GT 920Mには疑問符が付いています。",
          "統合グラフィックス：ウィキは、ほとんどのAMD Vega（Vega 8 MobileとVega 10）、Intel HD Graphics 620と630、Intel Iris Graphicsを動作するものとして挙げていますが、READMEは依然として多くの統合GPUが動作しないとしています。",
          "Apple silicon：ウィキはAppleのGPUに触れておらず、READMEもmacOS 12以降としか書いていません。",
          "CPUのみ：READMEは、UpscaylはほとんどのCPUでは動作しないとしています。ドキュメントは、コミュニティメンバーが寄せたWindows・Linux向けのグラフィックスカードなしの回避策（GitHub issue 390）へリンクしています。",
          "READMEは、GPU IDでGPUを選べること、Upscaylがパフォーマンスモードでない場合にWindowsがその選択を上書きすることがあることを補足しています。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルへの対応",
        "content": [
          "**Upscaylはupscayl-ncnnバックエンドで画像モデルを手元のPCで実行し、独自モデルも追加できます。言語モデルを動かすツールではなく画像アップスケーラーです。**",
          "[開発元のガイド](https://github.com/upscayl/upscayl/wiki/Guide)によると、独自モデルはNCNN形式（.binと.param）で「models」フォルダーに置き、Settings > Add Custom Modelsで選びます。その他のモデルは[custom-modelsリポジトリ](https://github.com/upscayl/custom-models)にあります。ガイドによると標準モデルがそのまま出力できるのは4倍のみで、他の倍率は縮小して作ります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "content": [
          "**開発元が説明している使い方：**"
        ],
        "items": [
          "低解像度やドット状の写真1枚：モデルと倍率を選んで実行します。",
          "画像フォルダー：一括処理モードを使います。",
          "とても小さい元画像：2回処理するDouble Upscaylを試します。",
          "イラストや特殊な素材：custom-modelsリポジトリから合うモデルを読み込みます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**[READMEのFAQ](https://github.com/upscayl/upscayl#readme)と[トラブルシューティング](https://github.com/upscayl/upscayl/wiki/Troubleshooting)より：**"
        ],
        "items": [
          "ぼけた写真が鮮明になると期待する：Upscaylはぼけの除去やピント調整はできません。",
          "圧縮や倍率がまだ反映されていないからと一括処理を止める：後処理は全画像の拡大後に行われるので、待ちます。",
          "GPU IDを内蔵グラフィックスのままにする：設定で専用GPUを指定します。IDはログに表示されます。",
          "sRGB以外のカラープロファイルで色が薄くなる：事前にsRGBへ変換します。",
          "LinuxでVulkanドライバーがないと、アプリは動作しません。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "価格とライセンス",
        "content": [
          "**開発元によればデスクトップ版は無料で、ダウンロードページには「Upscayl Desktop is completely free and open source.」とあります。** GitHubリポジトリのライセンスはAGPL-3.0で、READMEはバックエンドをAGPLv3ライセンスのオープンソースとしています。開発元のサイトは「Free and Open Source」としていますが、ライセンス名は書かれておらず、利用規約にもデスクトップ版のライセンスの記載はありません。",
          "Mac App Storeの掲載は別の提供形態です。ダウンロードページはmacOS向けにこれへリンクしており、日本のストアでは2026年12月24日時点で¥2,000でした（米国ストアは12.99ドル、バージョン2.15.0、2024年12月27日更新）。同じページには「You say Upscayl Desktop is free but the Mac App Store version is not. Why?」という質問が載っていますが、PromptQuorumが読んだページのソースでは回答欄が空でした。READMEはGitHub ReleasesのDMGとHomebrewのcaskも別に挙げています。",
          "Upscayl Cloudは別のホスト型サービスです。料金ページによれば無料トライアルと有料プラン（月額サブスクリプションまたは一回限りのクレジット購入）があり、クレジットで課金されます。金額はここでは繰り返さないので、開発元の料金ページをご確認ください。",
          "ダウンロードページには「Can I use Upscayl Desktop for commercial use?」という質問もありますが、こちらも回答欄は空でした。AGPL-3.0は独自の条件を持つコピーレフト・ライセンスで、サードパーティ製モデルにはそれぞれ別のライセンスがあります。どちらもご自身で確認してください。これは法的助言ではありません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと未解決の点",
        "content": [
          "**開発元は、デスクトップ版はすべての処理をローカルのマシンで行い、インターネット接続は不要だとしています。一方、プライバシーポリシーと利用規約の大半はUpscayl Cloudについて書かれています。** ダウンロードページには「Upscayl Desktop does all the processing on your local machine.No need for internet connection.」とあります。検討すべき点は次のとおりです。"
        ],
        "items": [
          "ポリシーの範囲：プライバシーポリシー（2025年8月31日更新）は「Welcome to Upscayl Cloud」で始まり、オンラインサービスを説明しています。PromptQuorumは、デスクトップ版によるテレメトリやデータ収集に関する記述をこの中に見つけられませんでした。",
          "クラウドのデータ（ポリシーによる）：アップロードされた入力は最大1日、生成された出力は180日または削除するまで保持され、ファイルはAWS S3に保存され、アカウントと関数はFirebase（Google Cloud）上で動作し、製品分析はPostHogを使い、ポリシーは「Your images are not used to train AI models.」としています。",
          "規約の範囲：利用規約（2026年10月28日更新）はサービスをウェブサイト、サービス、ソフトウェアの総称と定義していますが、アカウントとサブスクリプションを持つオンラインプラットフォームを前提に書かれています。",
          "画像に関する責任（利用規約による）：コンテンツの完全な所有権はユーザーにあり、知的財産権を侵害するもの、有害なもの、不快なものをアップロードしてはいけません。成人向け、性的に露骨な、NSFWのコンテンツはUpscayl Cloudでは許可されず、画像とプロンプトは自動システムによる審査や開発元チームによる確認の対象になり得ます。また規約は、アップロードや処理が常にエラーなしであることを開発元は保証できないとし、責任を過去12か月にお支払いいただいた額までに制限しています。",
          "準拠法：規約はインドの法律に準拠するとし、紛争はEuropean Arbitration ChamberのInternational Commercial Arbitration Courtの規則による仲裁に付され、仲裁地はニューデリーとされています。郵送先住所は記載されていません。",
          "画質：READMEによれば、モデルは細部がどうなっているかを推測します。追加された細部はもっともらしいものであって、元の情報ではありません。正確さが必要な用途に使う前に、拡大した画像を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscaylと代替ツールの比較",
        "content": [
          "READMEによれば、Real-ESRGANはUpscaylが土台にしているモデル群です。chaiNNerとLocalSRは、ディレクトリにある他の画像拡大ツールです。"
        ],
        "columns": [
          "アプリ",
          "対応環境",
          "価格モデルとライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Upscayl",
            "対応環境": "Windows・Mac・Linux",
            "価格モデルとライセンス": "無料、AGPL-3.0",
            "主な違い": "デスクトップ版。Vulkan GPUが必要"
          },
          {
            "アプリ": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "対応環境": "Windows・Mac・Linux",
            "価格モデルとライセンス": "無料、BSD-3-Clause",
            "主な違い": "コマンドラインとPython"
          },
          {
            "アプリ": "[chaiNNer](/ja/power-local-llm/chainner-review)",
            "対応環境": "Mac・Windows・Linux",
            "価格モデルとライセンス": "無料、GPL-3.0",
            "主な違い": "ノードで処理をつなぐエディタ"
          },
          {
            "アプリ": "[LocalSR](/ja/power-local-llm/localsr-review)",
            "対応環境": "デスクトップとスマホ",
            "価格モデルとライセンス": "無料、AGPL-3.0",
            "主な違い": "多数の拡大ネットワーク。ベータ"
          }
        ],
        "note": "サードパーティの機能や価格は変わります。判断する前に各プロジェクトをご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Upscaylを作っているのは誰ですか？",
            "a": "コードはGitHubのupscayl組織で公開され、サイトのフッターには「AI Corp」、READMEには個人の作者名の記載があります。利用規約はインドの法律が準拠法だとしており、郵送先住所は載せていません。"
          },
          {
            "q": "Upscaylはローカルで動きますか？",
            "a": "開発元によれば、デスクトップ版はローカルで動きます。ダウンロードページは、すべての処理をローカルのマシンで行いインターネット接続は不要だとしており、READMEはReal-ESRGANとVulkanを使うとしています。Upscayl Cloudは別のホスト型サービスです。"
          },
          {
            "q": "Upscaylは無料ですか？",
            "a": "開発元によればデスクトップ版は無料で、GitHubリポジトリはAGPL-3.0です。Mac App Store版は有料（日本のストアで2026年12月24日時点¥2,000）で、Upscayl Cloudには無料トライアルと有料プランがあります。"
          },
          {
            "q": "グラフィックスカードは必要ですか？",
            "a": "READMEによれば必要です。Vulkan対応GPUを必須とし、ほとんどの統合GPUやCPUでは動作しないとしています。ドキュメントはWindows・Linux向けのグラフィックスカードなしのコミュニティ製回避策へリンクしています。"
          },
          {
            "q": "Upscaylは今も更新されていますか？",
            "a": "公開されている最新リリースは2024年12月25日の2.15.0です。メインブランチの最終変更は2026年3月27日で、最新のプッシュ（2026年12月28日）は開発ブランチupgrade-codebaseに対するものでした。"
          },
          {
            "q": "画像はどこかに送信されますか？",
            "a": "開発元は、デスクトップ版は通信不要で自分のマシン上で画像を処理するとしています。プライバシーポリシーはUpscayl Cloudを対象とし、ポリシーによればそこでは画像がアップロードされ、入力は最大1日、出力は180日保持され、画像はAIモデルの学習に使われません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Vulkan対応のグラフィックスカードがあるWindows・macOS・Linux環境で、開発元の説明どおりReal-ESRGAN系のモデルを使って、1枚ずつまたはまとめて画像を拡大したいなら、Upscaylは試してみる価値のある無料の選択肢に見えます。",
          "注意点：Vulkan対応GPUが必要なこと、最新の公開リリースは2024年12月25日で開発は別ブランチで続いていること、Mac App Store版は有料であること、プライバシーと規約のページはUpscayl Cloudを説明していること、サードパーティ製モデルは独自のライセンスを持つこと、追加される細部は復元ではなく推測であることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Upscaylのウェブサイト](https://upscayl.org) — 機能、Cloudのバナー、フッター。",
          "[Upscaylのダウンロードページ](https://upscayl.org/download) — 対応環境、ローカル処理と無料に関する記述、FAQの質問。",
          "[Upscaylの料金ページ](https://upscayl.org/pricing) — Upscayl Cloudのプラン。",
          "[プライバシーポリシー](https://upscayl.org/privacy) — Upscayl Cloudのデータ取り扱い（2025年8月31日更新）。",
          "[利用規約](https://upscayl.org/terms) — コンテンツ、モデレーション、責任、準拠法（2026年10月28日更新）。",
          "[GitHubのUpscayl](https://github.com/upscayl/upscayl) — README、AGPL-3.0ライセンス、リリース、ブランチ。",
          "[Upscaylのリリース](https://github.com/upscayl/upscayl/releases) — 2024年12月25日のバージョン2.15.0。",
          "[互換性リスト](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — 開発元ウィキのGPUに関する記述。",
          "[upscayl-ncnnバックエンド](https://github.com/upscayl/upscayl-ncnn) — Real-ESRGANベースのNCNNバックエンド、AGPL-3.0。",
          "[Upscaylドキュメント](https://docs.upscayl.org) — ガイド、トラブルシューティング、モデル変換ガイド。",
          "[Mac App StoreのUpscayl](https://apps.apple.com/us/app/upscayl/id6468265473) — 有料の掲載とバージョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Real-ESRGANレビュー](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review) — Upscaylが土台にしているアップスケーラー群。",
          "[chaiNNerレビュー](/ja/power-local-llm/chainner-review) — ローカルAIの拡大処理をつなぐノードエディタ。",
          "[LocalSRレビュー](/ja/power-local-llm/localsr-review) — デスクトップとスマホ向けの、もう一つの無料アップスケーラー。",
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
    "title": "Upscayl 评测：免费、开源、可离线放大图像",
    "seoTitle": "Upscayl 评测：免费、开源、可离线放大图像",
    "intro": "Upscayl 是一款适用于 Windows、macOS 和 Linux 的免费开源桌面应用。据开发者称，它使用 Real-ESRGAN 类 AI 模型，在你自己的显卡上放大并增强图像，无需联网。本评测梳理开发者和 GitHub 仓库公开的信息、对 Vulkan GPU 的要求、免费桌面版与付费 Mac App Store 版本的区别、独立的 Upscayl Cloud 服务。",
    "metaDescription": "Upscayl 评测：据开发者称，这款免费开源工具在你自己的电脑上处理图像。安装步骤、GPU 要求与自定义模型。",
    "twitterDescription": "Upscayl 评测：据开发者称，无需联网即可在自己的电脑上免费放大图像，且代码开源。",
    "audience": "拥有支持 Vulkan 的显卡、想用免费桌面应用放大照片、扫描件或插画，并想了解开发者对硬件、价格、隐私和独立云服务有何说明的用户。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl 下载",
      "upscayl 免费",
      "upscayl vs real-esrgan",
      "upscayl 离线",
      "ai 图像放大 windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**据开发者称，Upscayl 无需联网即可在你自己的电脑上放大图像，桌面应用免费且开源。** 配备支持 Vulkan 的显卡即可在 Windows、macOS 和 Linux 上运行，还可以添加自己的模型。仓库采用 AGPL-3.0 许可证，最新发布版本是 2024 年 12 月 25 日的 2.15.0，最近一次推送为 2026 年 12 月 28 日，推送到开发分支。",
    "quickAnswerTop": {
      "zh": {
        "question": "Upscayl 值得用吗？",
        "answer": "如果你有支持 Vulkan 的显卡，又想不上传就放大图像，值得一用：开发者称免费桌面版在本机完成全部处理，无需联网。AI 基于 Real-ESRGAN 和 Vulkan，仓库采用 AGPL-3.0。Upscayl Cloud 是工作方式不同的独立付费服务。",
        "bullets": [
          "先检查硬件：README 要求支持 Vulkan 的 GPU，并称 Upscayl 在大多数集成显卡或 CPU 上无法运行；开发者的兼容性列表把支持 Vulkan 1.3 作为一般参考。",
          "选择合适的下载方式：开发者的下载页面在 macOS 上链接到 Mac App Store 页面，该页面在美国商店于 2026 年 12 月 24 日显示付费价格 $12.99；README 另外列出了 GitHub Releases 上的 DMG 和 Homebrew cask。",
          "区分桌面版与云端：开发者网站上的隐私政策和大部分条款描述的是 Upscayl Cloud（上传、存储、积分），而不是桌面应用。"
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
        "label": "获取 Upscayl",
        "anchor": "get-it"
      },
      {
        "label": "快速上手：安装步骤",
        "anchor": "setup"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Upscayl 是什么",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "硬件与平台",
        "anchor": "hardware"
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
        "label": "价格与许可证",
        "anchor": "pricing"
      },
      {
        "label": "隐私与未解决的问题",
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
            "text": "Upscayl 是一款适用于 Windows、macOS 和 Linux 的免费桌面图像放大工具，据开发者称，它在你自己的电脑上用 Real-ESRGAN 类 AI 模型处理图像。"
          },
          {
            "type": "plain-terms",
            "text": "打开应用，选择一张图片或一个文件夹、一个模型和放大倍数，然后运行；据 README，AI 通过“猜测细节可能是什么样子”来增强图像。"
          }
        ],
        "items": [
          "价格：据开发者称桌面版免费，其下载页面称其“completely free and open source”；同一应用的 Mac App Store 版本是付费的（美国商店 2026 年 12 月 24 日为 $12.99），独立的 Upscayl Cloud 提供免费试用和付费方案。",
          "许可证：GitHub 仓库为 AGPL-3.0，README 称后端以 AGPLv3 许可证开源；开发者网站写的是“Free and Open Source”，但未指明具体许可证。",
          "引擎（据 README）：通过 upscayl-ncnn 后端使用 Real-ESRGAN 和 Vulkan；更多模型来自 upscayl/custom-models 仓库，或自行把 PyTorch 模型转换为 NCNN。",
          "硬件（据 README）：需要支持 Vulkan 的 GPU，许多集成显卡无法使用；列出的系统为 Windows 10 及以上、macOS 12 及以上和 Linux。",
          "版本与更新：最新发布的版本是 2024 年 12 月 25 日的 2.15.0，主分支最近一次变更是 2026 年 3 月 27 日，最近一次推送是 2026 年 12 月 28 日，推送到开发分支 upgrade-codebase。",
          "开发者：网站页脚写的是“AI Corp”，README 列出了个人作者；两者都未给出地址，服务条款称适用印度法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Upscayl 进行实机测试。本评测依据开发者的网站、代码仓库、Wiki 和政策页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Upscayl",
        "content": [
          "**据开发者称，Upscayl Desktop 可免费下载，支持 Windows、macOS 和 Linux。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[upscayl.org](https://upscayl.org)"
          },
          {
            "项目": "下载页面",
            "链接": "[Upscayl 下载](https://upscayl.org/download)"
          },
          {
            "项目": "下载（GitHub Releases）",
            "链接": "[Upscayl 发布页](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "项目": "Mac App Store（付费）",
            "链接": "[Mac App Store 上的 Upscayl](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "项目": "源代码",
            "链接": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "项目": "文档",
            "链接": "[Upscayl 文档](https://docs.upscayl.org)"
          }
        ],
        "note": "据 README：Windows 上运行 .exe 安装程序（可能出现 SmartScreen 警告）；macOS 上打开 .dmg 并把 Upscayl 拖到“应用程序”，或使用 Homebrew cask；Linux 上可用 Flathub、Snap、AUR、AppImage、.deb、.rpm 或 zip。开发者的下载页面本身链接了 AppImage、Windows .exe 和 Mac App Store。"
      },
      "setup": {
        "id": "setup",
        "title": "快速上手：安装步骤",
        "content": [
          "**步骤依据 [README 的安装说明](https://github.com/upscayl/upscayl#readme)；请先确认显卡支持 Vulkan。**"
        ],
        "numberedItems": [
          "从[下载页面](https://upscayl.org/download)或 [GitHub 发布页](https://github.com/upscayl/upscayl/releases/latest)获取适合你系统的文件。",
          "Windows 10 及以上：运行 .exe；若 SmartScreen 警告，先确认文件来自官方页面，再选择“更多信息”和“仍要运行”。",
          "macOS 12 及以上：打开 .dmg，把 Upscayl 拖入“应用程序”，右键选择“打开”；用 Homebrew 可运行 brew install --cask upscayl。",
          "Linux：从 Flathub、Snap 或 AUR 安装，或给 AppImage 添加执行权限；也提供 .deb、.rpm 和 zip。",
          "打开应用，选择图片或文件夹、模型和倍数，开始放大。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Upscayl"
        ],
        "rows": [
          {
            "属性": "版本",
            "Upscayl": "2.15.0（最新发布版本）"
          },
          {
            "属性": "发布日期",
            "Upscayl": "2024 年 12 月 25 日（GitHub 发布）"
          },
          {
            "属性": "main 最后一次提交",
            "Upscayl": "2026 年 3 月 27 日"
          },
          {
            "属性": "最近更新",
            "Upscayl": "2026 年 12 月 28 日（推送到开发分支）"
          },
          {
            "属性": "许可证",
            "Upscayl": "AGPL-3.0（GitHub 仓库）"
          },
          {
            "属性": "操作系统",
            "Upscayl": "Windows 10+、macOS 12+、Linux"
          },
          {
            "属性": "运行位置（开发者）",
            "Upscayl": "据开发者称在你自己的电脑上"
          },
          {
            "属性": "可离线使用（开发者）",
            "Upscayl": "是，据开发者的下载页面"
          },
          {
            "属性": "GPU 要求（README）",
            "Upscayl": "支持 Vulkan 的 GPU"
          },
          {
            "属性": "桌面版价格（开发者）",
            "Upscayl": "据开发者称免费"
          },
          {
            "属性": "Mac App Store 价格",
            "Upscayl": "$12.99（美国商店，2026 年 12 月 24 日）"
          },
          {
            "属性": "云服务（开发者）",
            "Upscayl": "独立服务；免费试用与付费方案"
          },
          {
            "属性": "批量处理（开发者）",
            "Upscayl": "是，据开发者网站"
          },
          {
            "属性": "自定义模型（README）",
            "Upscayl": "是，社区模型或自行转换"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "Upscayl 是什么",
        "content": [
          "**Upscayl 用 AI 模型放大并增强低分辨率图像。** README 称它是免费开源的 AI 图像放大工具，并说它使用 Real-ESRGAN 和 Vulkan，通过“猜测细节可能是什么样子”来增强图像；其后端 upscayl-ncnn 是 Real-ESRGAN-ncnn-vulkan 的分叉，采用 AGPL-3.0。",
          "开发者网站列出了最高 16 倍放大、一次处理多张图片的批量模式、把图像处理两遍的 Double Upscayl 选项、可选模型，以及主题、模型和输出分辨率设置。README 的 FAQ 补充说，Upscayl 可以增强低分辨率和有像素化的图像，但不能去除模糊或调整对焦，所以失焦的照片并不适合。",
          "README 致谢了第三方模型，包括 HFA2k（作为“High Fidelity”内置）、Remacri 和 UltraSharp，并链接了提供更多模型的 upscayl/custom-models 仓库，以及把 PyTorch 模型转换为 NCNN 的指南。README 没有说明这些模型的许可证，使用前请逐一核对。",
          "同一开发者还提供 Upscayl Cloud，这是一项按积分计费的独立托管服务，据其页面介绍，还增加了 AI 图像生成和编辑。网站页脚写的是“AI Corp”，README 列出个人作者，两者都没有给出地址。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件与平台",
        "content": [
          "**README 要求支持 Vulkan 的显卡，并列出 Windows 10 及以上、macOS 12 及以上和 Linux。** 它警告许多集成 GPU 无法使用，FAQ 也称 Upscayl 在大多数集成 GPU 或 CPU 上无法运行；开发者的兼容性 wiki 称，支持 Vulkan 1.3 的 GPU 一般应该没问题。"
        ],
        "items": [
          "独立 NVIDIA 和 AMD GPU：兼容性 wiki 假定它们可用，已报告不可用的除外，并点名了 GTX 7xx 系列；GT 920M 旁标有问号。",
          "集成显卡：wiki 把大多数 AMD Vega（Vega 8 Mobile 和 Vega 10）、Intel HD Graphics 620 和 630 以及 Intel Iris Graphics 列为可用，而 README 仍然说许多集成 GPU 无法使用。",
          "Apple silicon：wiki 没有提到 Apple GPU，README 只写了 macOS 12 及以上。",
          "仅 CPU：README 称 Upscayl 在大多数 CPU 上无法运行；文档链接了社区成员提供的、适用于 Windows 和 Linux 的无显卡变通方法（GitHub issue 390）。",
          "README 补充说，可以通过 GPU ID 选择 GPU，如果 Upscayl 未设为性能模式，Windows 可能覆盖这一选择。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**Upscayl 通过 upscayl-ncnn 后端在本机运行图像模型，并可添加自己的模型；它是图像放大工具，不是语言模型运行器。**",
          "据[开发者指南](https://github.com/upscayl/upscayl/wiki/Guide)，自定义模型为 NCNN 文件（.bin 和 .param），放入名为“models”的文件夹，在 Settings > Add Custom Models 中选择。更多模型见 [custom-models 仓库](https://github.com/upscayl/custom-models)；指南称默认模型原生只输出 4 倍，其他倍数通过缩小得到。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": [
          "**开发者说明的用法：**"
        ],
        "items": [
          "单张低分辨率或像素化照片：选模型和倍数后运行。",
          "整个图片文件夹：使用批量模式。",
          "原图很小：试试 Double Upscayl，让图像处理两遍。",
          "插画或特殊素材：从 custom-models 仓库加载合适的模型。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**来自 [README 常见问题](https://github.com/upscayl/upscayl#readme)和[故障排除页面](https://github.com/upscayl/upscayl/wiki/Troubleshooting)：**"
        ],
        "items": [
          "指望模糊照片变清晰：Upscayl 不能去模糊或修正对焦。",
          "因为文件还没压缩或缩放就中断批量任务：后处理在全部图像放大后进行，请等待。",
          "GPU ID 仍指向集成显卡：在设置中指定独立显卡；日志会列出 ID。",
          "非 sRGB 色彩配置的图片结果发灰：先转换为 sRGB。",
          "Linux 上缺少 Vulkan 驱动时应用无法运行。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可证",
        "content": [
          "**据开发者称桌面版免费，其下载页面写着“Upscayl Desktop is completely free and open source.”** GitHub 仓库采用 AGPL-3.0，README 称后端以 AGPLv3 许可证开源；开发者网站写的是“Free and Open Source”，但未指明许可证，服务条款也没有说明桌面应用的许可证。",
          "Mac App Store 页面是另一种提供方式。下载页面在 macOS 上链接到它，美国商店在 2026 年 12 月 24 日显示 $12.99（版本 2.15.0，2024 年 12 月 27 日更新）。同一页面列出了问题“You say Upscayl Desktop is free but the Mac App Store version is not. Why?”，但在 PromptQuorum 读到的页面源码中，回答栏为空；README 另外列出了 GitHub Releases 上的 DMG 和 Homebrew cask。",
          "Upscayl Cloud 是独立的托管服务。据其价格页面，它有免费试用和付费方案（按月订阅或一次性购买积分），以积分计费；此处不重复具体金额，请查看开发者的价格页面。",
          "下载页面还列出了问题“Can I use Upscayl Desktop for commercial use?”，其回答栏同样为空。AGPL-3.0 是带有自身条件的 copyleft 许可证，第三方模型也有各自的许可证，请自行核对两者；这不构成法律建议。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与未解决的问题",
        "content": [
          "**开发者称桌面应用在你的本地机器上完成全部处理，无需联网；其隐私政策和大部分条款描述的则是 Upscayl Cloud。** 下载页面写着“Upscayl Desktop does all the processing on your local machine. No need for internet connection.”需要权衡的是："
        ],
        "items": [
          "政策范围：隐私政策（2025 年 8 月 31 日更新）以“Welcome to Upscayl Cloud”开头，描述的是在线服务；PromptQuorum 在其中没有找到关于桌面应用遥测或数据收集的说明。",
          "云端数据（据政策）：上传的输入最多保留一天，生成的输出保留 180 天或直到你删除，文件存储在 AWS S3，账户和函数运行在 Firebase（Google Cloud）上，产品分析使用 PostHog，政策称“Your images are not used to train AI models.”",
          "条款范围：服务条款（2026 年 10 月 28 日更新）把“服务”定义为网站、服务和软件的总称，但内容围绕带账户和订阅的在线平台编写。",
          "关于图像的责任（据条款）：你保留内容的全部所有权，不得上传侵犯知识产权或有害、冒犯性的内容；Upscayl Cloud 上不允许成人、性露骨和 NSFW 内容，图像和提示词可能由自动系统筛查并由开发者团队审核。条款还称开发者无法保证上传和处理始终没有错误，并把其责任限制为你在此前十二个月内支付的金额。",
          "适用法律：条款称受印度法律管辖，争议提交 European Arbitration Chamber 的 International Commercial Arbitration Court 按其规则仲裁，仲裁地为新德里；未给出邮寄地址。",
          "图像质量：据 README，模型是在猜测细节可能是什么样子，所以新增的细节是合理的推测，而不是原始信息；把放大后的图像用于需要准确性的用途前，请先检查。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl 与替代方案对比",
        "content": [
          "据 README，Real-ESRGAN 是 Upscayl 所基于的模型系列；chaiNNer 和 LocalSR 是目录中的其他图像放大工具。"
        ],
        "columns": [
          "应用",
          "平台",
          "定价模式与许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Upscayl",
            "平台": "Windows、Mac、Linux",
            "定价模式与许可证": "免费，AGPL-3.0",
            "主要区别": "桌面应用；需要 Vulkan GPU"
          },
          {
            "应用": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "平台": "Windows、Mac、Linux",
            "定价模式与许可证": "免费，BSD-3-Clause",
            "主要区别": "命令行和 Python 工具"
          },
          {
            "应用": "[chaiNNer](/zh/power-local-llm/chainner-review)",
            "平台": "Mac、Windows、Linux",
            "定价模式与许可证": "免费，GPL-3.0",
            "主要区别": "串联图像步骤的节点编辑器"
          },
          {
            "应用": "[LocalSR](/zh/power-local-llm/localsr-review)",
            "平台": "桌面和手机",
            "定价模式与许可证": "免费，AGPL-3.0",
            "主要区别": "多种放大网络；测试版"
          }
        ],
        "note": "第三方功能和价格会变化；决定前请查看各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "谁开发了 Upscayl？",
            "a": "代码发布在 GitHub 的 upscayl 组织下，网站页脚写的是“AI Corp”，README 列出了个人作者。服务条款称适用印度法律，没有给出邮寄地址。"
          },
          {
            "q": "Upscayl 在本地运行吗？",
            "a": "据开发者称，桌面版是的：其下载页面称它在你的本地机器上完成全部处理，无需联网，README 称它使用 Real-ESRGAN 和 Vulkan。Upscayl Cloud 是独立的托管服务。"
          },
          {
            "q": "Upscayl 免费吗？",
            "a": "据开发者称桌面版免费，GitHub 仓库为 AGPL-3.0。Mac App Store 版本是付费的（美国商店 2026 年 12 月 24 日为 $12.99），Upscayl Cloud 提供免费试用和付费方案。"
          },
          {
            "q": "需要显卡吗？",
            "a": "据 README，需要：它要求支持 Vulkan 的 GPU，并称 Upscayl 在大多数集成 GPU 或 CPU 上无法运行。文档链接了适用于 Windows 和 Linux 的、社区提供的无显卡变通方法。"
          },
          {
            "q": "Upscayl 还在更新吗？",
            "a": "最新发布的版本是 2024 年 12 月 25 日的 2.15.0。主分支最近一次变更是 2026 年 3 月 27 日，最近一次推送（2026 年 12 月 28 日）推送到了名为 upgrade-codebase 的开发分支。"
          },
          {
            "q": "它会把我的图像发到别处吗？",
            "a": "开发者称桌面应用在你的机器上处理图像，无需联网。其隐私政策针对的是 Upscayl Cloud，据该政策，图像会被上传，输入文件最多保留一天，输出保留 180 天，且图像不会用于训练 AI 模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你在 Windows、macOS 或 Linux 上有支持 Vulkan 的显卡，想用桌面应用以 Real-ESRGAN 类模型放大单张或批量图像，正如开发者所描述的那样，Upscayl 看起来是一个值得试用的合理免费选择。",
          "需要注意：必须有支持 Vulkan 的 GPU；最新发布版本停留在 2024 年 12 月 25 日，而开发在单独分支上继续；Mac App Store 版本收费；隐私与条款页面描述的是 Upscayl Cloud；第三方模型有各自的许可证；新增细节是推测出来的，而不是还原出来的。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Upscayl 网站](https://upscayl.org) — 功能、Cloud 横幅和页脚。",
          "[Upscayl 下载页面](https://upscayl.org/download) — 平台、关于本地处理和免费的说法、FAQ 问题。",
          "[Upscayl 价格页面](https://upscayl.org/pricing) — Upscayl Cloud 方案。",
          "[隐私政策](https://upscayl.org/privacy) — Upscayl Cloud 的数据处理，2025 年 8 月 31 日更新。",
          "[服务条款](https://upscayl.org/terms) — 内容、审核、责任和适用法律，2026 年 10 月 28 日更新。",
          "[GitHub 上的 Upscayl](https://github.com/upscayl/upscayl) — README、AGPL-3.0 许可证、发布和分支。",
          "[Upscayl 发布页](https://github.com/upscayl/upscayl/releases) — 2024 年 12 月 25 日的 2.15.0 版本。",
          "[兼容性列表](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — 开发者 wiki 中的 GPU 说明。",
          "[upscayl-ncnn 后端](https://github.com/upscayl/upscayl-ncnn) — 基于 Real-ESRGAN 的 NCNN 后端，AGPL-3.0。",
          "[Upscayl 文档](https://docs.upscayl.org) — 指南、故障排除和模型转换指南。",
          "[Mac App Store 上的 Upscayl](https://apps.apple.com/us/app/upscayl/id6468265473) — 付费页面和版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Real-ESRGAN 评测](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review) — Upscayl 所基于的放大工具系列。",
          "[chaiNNer 评测](/zh/power-local-llm/chainner-review) — 用于串联本地 AI 放大步骤的节点编辑器。",
          "[LocalSR 评测](/zh/power-local-llm/localsr-review) — 另一款适用于桌面和手机的免费放大工具。",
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
    "title": "Análise do Upscayl: grátis, código aberto e offline",
    "seoTitle": "Análise do Upscayl: grátis, código aberto e offline",
    "intro": "O Upscayl é um app de desktop gratuito e de código aberto para Windows, macOS e Linux que, segundo o desenvolvedor, amplia e melhora imagens com modelos de IA do tipo Real-ESRGAN na sua própria placa de vídeo, sem conexão com a internet. Esta análise cobre o que o desenvolvedor e o repositório do GitHub documentam, o requisito de GPU com Vulkan, o app de desktop gratuito ao lado da listagem paga na Mac App Store e o serviço separado Upscayl Cloud.",
    "metaDescription": "Análise do Upscayl: upscaler grátis e de código aberto que processa imagens no seu computador, segundo o desenvolvedor. Instalação, GPU e modelos.",
    "twitterDescription": "Análise do Upscayl: ampliação de imagens grátis e de código aberto no seu computador, sem internet, segundo o desenvolvedor.",
    "audience": "Pessoas com uma placa de vídeo compatível com Vulkan que querem ampliar fotos, digitalizações ou ilustrações com um app de desktop gratuito e saber o que o desenvolvedor documenta sobre hardware, preço, privacidade e o serviço de nuvem separado.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl baixar",
      "upscayl grátis",
      "upscayl vs real-esrgan",
      "upscayl offline",
      "upscaler de imagens ia windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**O Upscayl amplia imagens no seu próprio computador sem conexão com a internet, e o app de desktop é gratuito e de código aberto, segundo o desenvolvedor.** Ele roda no Windows, macOS e Linux com uma placa de vídeo compatível com Vulkan, e você pode adicionar seus próprios modelos. O repositório tem licença AGPL-3.0, a versão publicada mais recente é a 2.15.0, de 25 de dezembro de 2024, e o último push, de 28 de dezembro de 2026, foi em um branch de desenvolvimento.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o Upscayl?",
        "answer": "Vale a pena se você tem uma placa de vídeo compatível com Vulkan e quer ampliar imagens sem enviá-las: segundo o desenvolvedor, o app de desktop gratuito processa tudo na sua máquina e não precisa de internet. A IA se baseia em Real-ESRGAN e Vulkan e o repositório é AGPL-3.0. O Upscayl Cloud é um serviço separado e pago que funciona de outra forma.",
        "bullets": [
          "Verifique primeiro o hardware: o README exige uma GPU compatível com Vulkan e diz que o Upscayl não funcionará com a maioria das placas integradas nem com CPUs; a lista de compatibilidade do desenvolvedor dá o suporte a Vulkan 1.3 como referência geral.",
          "Escolha o download certo: a página de download do desenvolvedor aponta, para o macOS, a listagem da Mac App Store, que mostrava um preço pago de R$ 79,90 na loja do Brasil em 24 de dezembro de 2026, enquanto o README também cita um DMG no GitHub Releases e um cask do Homebrew.",
          "Separe desktop e nuvem: a política de privacidade e a maior parte dos termos no site do desenvolvedor descrevem o Upscayl Cloud (envios, armazenamento, créditos), não o app de desktop."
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
        "label": "Como obter o Upscayl",
        "anchor": "get-it"
      },
      {
        "label": "Primeiros passos: instalação",
        "anchor": "setup"
      },
      {
        "label": "Resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "Hardware e plataformas",
        "anchor": "hardware"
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
        "label": "Preço e licenças",
        "anchor": "pricing"
      },
      {
        "label": "Privacidade e questões em aberto",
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
            "text": "O Upscayl é um upscaler de imagens de desktop gratuito para Windows, macOS e Linux que, segundo o desenvolvedor, processa imagens com modelos de IA do tipo Real-ESRGAN no seu próprio computador."
          },
          {
            "type": "plain-terms",
            "text": "Você abre o app, escolhe uma imagem ou uma pasta, um modelo e um fator de ampliação e executa; segundo o README, a IA melhora a imagem “adivinhando como os detalhes poderiam ser”."
          }
        ],
        "items": [
          "Preço: o app de desktop é gratuito segundo o desenvolvedor, cuja página de download o chama de “completely free and open source”; a listagem do mesmo app na Mac App Store é paga (R$ 79,90 na loja do Brasil em 24 de dezembro de 2026), e o serviço separado Upscayl Cloud tem um teste gratuito e planos pagos.",
          "Licença: AGPL-3.0 para o repositório do GitHub, e o README diz que o backend é de código aberto sob a licença AGPLv3; o site do desenvolvedor diz “Free and Open Source”, mas não informa a licença.",
          "Motor, segundo o README: Real-ESRGAN e Vulkan por meio do backend upscayl-ncnn; mais modelos vêm do repositório upscayl/custom-models, ou você converte os seus de PyTorch para NCNN.",
          "Hardware, segundo o README: é preciso uma GPU compatível com Vulkan e muitas GPUs integradas não funcionam; são indicados Windows 10 ou posterior, macOS 12 ou posterior e Linux.",
          "Versão e atualizações: a versão publicada mais recente é a 2.15.0, de 25 de dezembro de 2024, o branch principal mudou pela última vez em 27 de março de 2026 e o push mais recente foi em 28 de dezembro de 2026, no branch de desenvolvimento upgrade-codebase.",
          "Desenvolvedor: o rodapé do site diz “AI Corp” e o README cita autores individuais; nenhum dos dois informa endereço, e os termos dizem que vale a lei da Índia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Upscayl na prática. Esta análise se baseia no site, repositório, wiki e políticas do desenvolvedor."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Upscayl",
        "content": [
          "**Segundo o desenvolvedor, o Upscayl Desktop é um download gratuito para Windows, macOS e Linux.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[upscayl.org](https://upscayl.org)"
          },
          {
            "Item": "Página de download",
            "Link": "[Download do Upscayl](https://upscayl.org/download)"
          },
          {
            "Item": "Download (GitHub Releases)",
            "Link": "[Versões do Upscayl](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "Item": "Mac App Store (listagem paga)",
            "Link": "[Upscayl na Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Upscayl](https://docs.upscayl.org)"
          }
        ],
        "note": "Segundo o README: no Windows, execute o instalador .exe (pode aparecer um aviso do SmartScreen); no macOS, abra o .dmg e arraste o Upscayl para Aplicativos ou use o cask do Homebrew; no Linux há Flathub, Snap, AUR, AppImage, .deb, .rpm ou um zip. A própria página de download do desenvolvedor aponta um AppImage, um .exe do Windows e a Mac App Store."
      },
      "setup": {
        "id": "setup",
        "title": "Primeiros passos: instalação",
        "content": [
          "**Os passos seguem a [seção de instalação do README](https://github.com/upscayl/upscayl#readme); confira antes se sua placa de vídeo é compatível com Vulkan.**"
        ],
        "numberedItems": [
          "Baixe o arquivo do seu sistema na [página de download](https://upscayl.org/download) ou nas [releases do GitHub](https://github.com/upscayl/upscayl/releases/latest).",
          "Windows 10 ou posterior: execute o .exe; se o SmartScreen avisar, confirme que o arquivo veio da página oficial e escolha \"Mais informações\" e \"Executar assim mesmo\".",
          "macOS 12 ou posterior: abra o .dmg, arraste o Upscayl para Aplicativos e clique com o botão direito > \"Abrir\"; com Homebrew: brew install --cask upscayl.",
          "Linux: instale pelo Flathub, Snap ou AUR, ou marque o AppImage como executável; há também .deb, .rpm e zip.",
          "Abra o app, escolha uma imagem ou pasta, um modelo e um fator, e inicie."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo",
        "columns": [
          "Atributo",
          "Upscayl"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Upscayl": "2.15.0 (versão publicada mais recente)"
          },
          {
            "Atributo": "Publicada",
            "Upscayl": "25 de dezembro de 2024 (release do GitHub)"
          },
          {
            "Atributo": "Último commit no main",
            "Upscayl": "27 de março de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Upscayl": "28 de dezembro de 2026 (push em branch de dev)"
          },
          {
            "Atributo": "Licença",
            "Upscayl": "AGPL-3.0 (repositório do GitHub)"
          },
          {
            "Atributo": "Sistema operacional",
            "Upscayl": "Windows 10+, macOS 12+, Linux"
          },
          {
            "Atributo": "Onde roda (desenvolvedor)",
            "Upscayl": "No seu computador, segundo o desenvolvedor"
          },
          {
            "Atributo": "Funciona offline (desenvolvedor)",
            "Upscayl": "Sim, segundo a página de download"
          },
          {
            "Atributo": "Requisito de GPU (README)",
            "Upscayl": "GPU compatível com Vulkan"
          },
          {
            "Atributo": "Preço do desktop (desenvolvedor)",
            "Upscayl": "Grátis, segundo o desenvolvedor"
          },
          {
            "Atributo": "Preço na Mac App Store",
            "Upscayl": "R$ 79,90 (loja BR, 24 dez. 2026)"
          },
          {
            "Atributo": "Serviço de nuvem (desenvolvedor)",
            "Upscayl": "Separado; teste grátis e planos pagos"
          },
          {
            "Atributo": "Modo em lote (desenvolvedor)",
            "Upscayl": "Sim, segundo o site do desenvolvedor"
          },
          {
            "Atributo": "Modelos próprios (README)",
            "Upscayl": "Sim, da comunidade ou convertidos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "O que é o Upscayl",
        "content": [
          "**O Upscayl amplia e melhora imagens de baixa resolução com modelos de IA.** O README o descreve como um upscaler de imagens com IA gratuito e de código aberto e diz que ele melhora as imagens “adivinhando como os detalhes poderiam ser”, usando Real-ESRGAN e Vulkan; seu backend, o upscayl-ncnn, é um fork do Real-ESRGAN-ncnn-vulkan e tem licença AGPL-3.0.",
          "O site do desenvolvedor lista ampliação de até 16x, processamento em lote de várias imagens de uma vez, uma opção Double Upscayl que passa a imagem duas vezes, uma escolha de modelos e ajustes de tema, modelo e resolução de saída. O FAQ do README acrescenta que o Upscayl pode melhorar imagens de baixa resolução e pixeladas, mas não consegue tirar o desfoque nem ajustar o foco, então fotos fora de foco não são um bom caso de uso.",
          "O README dá crédito a modelos de terceiros, entre eles HFA2k (incluído como “High Fidelity”), Remacri e UltraSharp, e aponta um repositório upscayl/custom-models com mais modelos e um guia para converter modelos de PyTorch em NCNN. O README não informa as licenças desses modelos, então verifique cada um antes de depender dele.",
          "O mesmo desenvolvedor oferece o Upscayl Cloud, um serviço hospedado separado, com créditos, que segundo sua página acrescenta geração e edição de imagens com IA. O rodapé do site diz “AI Corp”, o README cita autores individuais e nenhum dos dois informa endereço."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware e plataformas",
        "content": [
          "**O README exige uma placa de vídeo compatível com Vulkan e lista Windows 10 ou posterior, macOS 12 ou posterior e Linux.** Ele avisa que muitas GPUs integradas não funcionam, e o FAQ diz que o Upscayl não funcionará com a maioria das GPUs integradas nem com CPUs; a wiki de compatibilidade do desenvolvedor diz que GPUs com suporte a Vulkan 1.3 em geral devem funcionar."
        ],
        "items": [
          "GPUs dedicadas NVIDIA e AMD: a wiki de compatibilidade presume que funcionam, exceto as relatadas como não funcionais, e cita a série GTX 7xx; a GT 920M está marcada com um ponto de interrogação.",
          "Gráficos integrados: a wiki lista a maioria das AMD Vega (Vega 8 Mobile e Vega 10), Intel HD Graphics 620 e 630 e Intel Iris Graphics como funcionais, enquanto o README ainda diz que muitas GPUs integradas não funcionam.",
          "Apple silicon: a wiki não menciona GPUs da Apple e o README só indica macOS 12 ou posterior.",
          "Só CPU: o README diz que o Upscayl não funcionará com a maioria das CPUs; a documentação aponta uma solução alternativa para Windows e Linux sem placa de vídeo, contribuída por um membro da comunidade (issue 390 do GitHub).",
          "O README acrescenta que você pode escolher a GPU pelo GPU ID e que o Windows pode sobrescrever a escolha se o Upscayl não estiver em modo de desempenho."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**O Upscayl executa seus modelos de imagem no seu computador pelo motor upscayl-ncnn, e você pode adicionar os seus; é um ampliador de imagens, não uma ferramenta de modelos de linguagem.**",
          "Segundo o [guia do desenvolvedor](https://github.com/upscayl/upscayl/wiki/Guide), modelos próprios são arquivos NCNN (.bin e .param) em uma pasta chamada \"models\", selecionada em Settings > Add Custom Models. Há mais modelos no [repositório custom-models](https://github.com/upscayl/custom-models); segundo o guia, os modelos padrão só geram 4x nativamente, e os outros fatores são obtidos por redução."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": [
          "**Usos documentados pelo desenvolvedor:**"
        ],
        "items": [
          "Uma foto em baixa resolução ou pixelada: escolha modelo e fator e execute.",
          "Uma pasta de imagens: use o modo em lote.",
          "Originais muito pequenos: teste o Double Upscayl, que passa a imagem duas vezes.",
          "Ilustrações ou material específico: carregue um modelo adequado do repositório custom-models."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Da [FAQ do README](https://github.com/upscayl/upscayl#readme) e da [página de solução de problemas](https://github.com/upscayl/upscayl/wiki/Troubleshooting):**"
        ],
        "items": [
          "Esperar que uma foto borrada fique nítida: o Upscayl não remove desfoque nem corrige o foco.",
          "Interromper um lote porque os arquivos ainda não parecem comprimidos ou redimensionados: o pós-processamento acontece depois de todas as imagens, então aguarde.",
          "Deixar o GPU ID na placa integrada: escolha a GPU dedicada nas configurações; o log lista os IDs.",
          "Resultados lavados com perfil de cor diferente de sRGB: converta para sRGB antes.",
          "No Linux, sem drivers Vulkan o app não funciona."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço e licenças",
        "content": [
          "**O app de desktop é gratuito segundo o desenvolvedor, cuja página de download diz “Upscayl Desktop is completely free and open source.”** O repositório do GitHub tem licença AGPL-3.0 e o README diz que o backend é de código aberto sob a licença AGPLv3; o site do desenvolvedor diz “Free and Open Source”, mas não informa a licença, e os Termos de Serviço não indicam licença para o app de desktop.",
          "A listagem da Mac App Store é outra oferta. A página de download a aponta para o macOS, e a loja do Brasil mostrava R$ 79,90 em 24 de dezembro de 2026 (loja dos EUA: 12,99 dólares; versão 2.15.0, atualizada em 27 de dezembro de 2024). A mesma página traz a pergunta “You say Upscayl Desktop is free but the Mac App Store version is not. Why?”, mas o painel de resposta estava vazio no código-fonte da página que a PromptQuorum leu, e o README cita separadamente um DMG no GitHub Releases e um cask do Homebrew.",
          "O Upscayl Cloud é um serviço hospedado separado. Segundo sua página de preços, há um teste gratuito e planos pagos, como assinatura mensal ou compra única de créditos, cobrados em créditos; os valores não são repetidos aqui, então consulte a página de preços do desenvolvedor.",
          "A página de download também traz a pergunta “Can I use Upscayl Desktop for commercial use?”, e o painel de resposta dela também estava vazio. A AGPL-3.0 é uma licença copyleft com condições próprias, e modelos de terceiros têm licenças próprias; verifique as duas coisas por conta própria, isto não é aconselhamento jurídico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e questões em aberto",
        "content": [
          "**O desenvolvedor diz que o app de desktop faz todo o processamento na sua máquina local, sem conexão com a internet; sua política de privacidade e a maior parte dos seus termos descrevem, em vez disso, o Upscayl Cloud.** A página de download diz “Upscayl Desktop does all the processing on your local machine. No need for internet connection.” O que ponderar:"
        ],
        "items": [
          "Alcance da política: a Política de Privacidade (atualizada em 31 de agosto de 2025) começa com “Welcome to Upscayl Cloud” e descreve um serviço online; a PromptQuorum não encontrou nela nenhuma afirmação sobre telemetria ou coleta de dados pelo app de desktop.",
          "Dados na nuvem, segundo a política: os arquivos enviados são mantidos por até um dia e os resultados gerados por 180 dias ou até você excluí-los, os arquivos ficam no AWS S3, contas e funções rodam no Firebase (Google Cloud), a análise de produto usa o PostHog, e a política diz “Your images are not used to train AI models.”",
          "Alcance dos termos: os Termos de Serviço (atualizados em 28 de outubro de 2026) definem o Serviço como o site, os serviços e o software em conjunto, mas foram escritos em torno de uma plataforma online com contas e assinaturas.",
          "Responsabilidade sobre as imagens, segundo os termos: você mantém a propriedade total do seu conteúdo e não deve enviar conteúdo que infrinja propriedade intelectual ou seja prejudicial ou ofensivo; conteúdo adulto, sexualmente explícito e NSFW não é permitido no Upscayl Cloud, onde imagens e prompts podem ser verificados por sistemas automáticos e revisados pela equipe do desenvolvedor. Os termos também dizem que o desenvolvedor não pode garantir que envios e processamento estejam sempre livres de erros e limitam sua responsabilidade ao valor que você pagou nos doze meses anteriores.",
          "Lei aplicável: os termos dizem que são regidos pelas leis da Índia, com disputas encaminhadas à arbitragem pelas regras do International Commercial Arbitration Court da European Arbitration Chamber e sede em Nova Délhi; nenhum endereço postal é informado.",
          "Qualidade da imagem: segundo o README, os modelos adivinham como os detalhes poderiam ser, então o detalhe acrescentado é plausível, não informação original; verifique as imagens ampliadas antes de usá-las em algo que exija exatidão."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl e as alternativas",
        "content": [
          "O Real-ESRGAN é, segundo o README, a família de modelos em que o Upscayl se baseia; chaiNNer e LocalSR são outras ferramentas de ampliação de imagens do diretório."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de preço e licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "Upscayl",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, AGPL-3.0",
            "Principal diferença": "App de desktop; exige GPU Vulkan"
          },
          {
            "App": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, BSD-3-Clause",
            "Principal diferença": "Upscaler por linha de comando e Python"
          },
          {
            "App": "[chaiNNer](/pt/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de preço e licença": "Grátis, GPL-3.0",
            "Principal diferença": "Editor de nós para encadear etapas"
          },
          {
            "App": "[LocalSR](/pt/power-local-llm/localsr-review)",
            "Plataformas": "Desktop e celular",
            "Modelo de preço e licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Várias redes de ampliação; beta"
          }
        ],
        "note": "Recursos e preços de terceiros mudam; verifique cada projeto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quem faz o Upscayl?",
            "a": "O código é publicado no GitHub sob a organização upscayl, o rodapé do site diz “AI Corp” e o README cita autores individuais. Os termos dizem que vale a lei da Índia e não informam endereço postal."
          },
          {
            "q": "O Upscayl roda localmente?",
            "a": "Segundo o desenvolvedor, sim, no app de desktop: sua página de download diz que ele faz todo o processamento na sua máquina local, sem precisar de conexão com a internet, e o README diz que usa Real-ESRGAN e Vulkan. O Upscayl Cloud é um serviço hospedado separado."
          },
          {
            "q": "O Upscayl é grátis?",
            "a": "O app de desktop é gratuito segundo o desenvolvedor, e o repositório do GitHub é AGPL-3.0. A listagem da Mac App Store é paga (R$ 79,90 na loja do Brasil em 24 de dezembro de 2026), e o Upscayl Cloud tem um teste gratuito e planos pagos."
          },
          {
            "q": "Preciso de uma placa de vídeo?",
            "a": "Segundo o README, sim: ele exige uma GPU compatível com Vulkan e diz que o Upscayl não funcionará com a maioria das GPUs integradas nem com CPUs. A documentação aponta uma solução alternativa da comunidade para Windows e Linux sem placa de vídeo."
          },
          {
            "q": "O Upscayl ainda recebe atualizações?",
            "a": "A versão publicada mais recente é a 2.15.0, de 25 de dezembro de 2024. O branch principal mudou pela última vez em 27 de março de 2026, e o push mais recente, em 28 de dezembro de 2026, foi para um branch de desenvolvimento chamado upgrade-codebase."
          },
          {
            "q": "Ele envia minhas imagens para algum lugar?",
            "a": "O desenvolvedor diz que o app de desktop processa as imagens na sua máquina, sem precisar de conexão com a internet. Sua política de privacidade trata do Upscayl Cloud, onde, segundo a política, as imagens são enviadas, os arquivos de entrada são mantidos por até um dia, os resultados por 180 dias, e as imagens não são usadas para treinar modelos de IA."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Upscayl parece uma opção gratuita razoável para testar se você tem uma placa de vídeo compatível com Vulkan no Windows, macOS ou Linux e quer ampliar imagens avulsas ou em lote com modelos do tipo Real-ESRGAN em um app de desktop, como o desenvolvedor descreve.",
          "Vale lembrar: é necessária uma GPU com Vulkan, a última versão publicada é de 25 de dezembro de 2024 enquanto o desenvolvimento segue em um branch separado, a listagem na Mac App Store é paga, as páginas de privacidade e termos descrevem o Upscayl Cloud, modelos de terceiros têm licenças próprias e os detalhes acrescentados são adivinhados e não recuperados."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Upscayl](https://upscayl.org) — recursos, aviso do Cloud e rodapé.",
          "[Página de download do Upscayl](https://upscayl.org/download) — plataformas, afirmações sobre processamento local e gratuidade, perguntas do FAQ.",
          "[Página de preços do Upscayl](https://upscayl.org/pricing) — planos do Upscayl Cloud.",
          "[Política de Privacidade](https://upscayl.org/privacy) — tratamento de dados do Upscayl Cloud, atualizada em 31 de agosto de 2025.",
          "[Termos de Serviço](https://upscayl.org/terms) — conteúdo, moderação, responsabilidade e lei aplicável, atualizados em 28 de outubro de 2026.",
          "[Upscayl no GitHub](https://github.com/upscayl/upscayl) — README, licença AGPL-3.0, versões e branches.",
          "[Versões do Upscayl](https://github.com/upscayl/upscayl/releases) — versão 2.15.0 de 25 de dezembro de 2024.",
          "[Lista de compatibilidade](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — notas sobre GPUs da wiki do desenvolvedor.",
          "[Backend upscayl-ncnn](https://github.com/upscayl/upscayl-ncnn) — backend NCNN baseado em Real-ESRGAN, AGPL-3.0.",
          "[Documentação do Upscayl](https://docs.upscayl.org) — guias, solução de problemas e guia de conversão de modelos.",
          "[Upscayl na Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473) — listagem paga e versão."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review) — a família de upscalers em que o Upscayl se baseia.",
          "[Análise do chaiNNer](/pt/power-local-llm/chainner-review) — um editor de nós para encadear etapas de ampliação com IA local.",
          "[Análise do LocalSR](/pt/power-local-llm/localsr-review) — outro upscaler gratuito para desktop e celular.",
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
    "title": "مراجعة Upscayl: مجاني ومفتوح المصدر ويعمل دون إنترنت",
    "seoTitle": "مراجعة Upscayl: مجاني ومفتوح المصدر ويعمل دون إنترنت",
    "intro": "Upscayl تطبيق مجاني ومفتوح المصدر لسطح المكتب على Windows وmacOS وLinux، يقوم بحسب مطوّره بتكبير الصور وتحسينها بنماذج ذكاء اصطناعي من نوع Real-ESRGAN على بطاقتك الرسومية، دون اتصال بالإنترنت. تتناول هذه المراجعة ما يوثّقه المطوّر ومستودع GitHub، ومتطلب بطاقة Vulkan، والتطبيق المجاني على سطح المكتب مقابل صفحة Mac App Store المدفوعة وخدمة Upscayl Cloud المنفصلة.",
    "metaDescription": "مراجعة Upscayl: أداة مجانية مفتوحة المصدر تعالج الصور على حاسوبك بحسب مطوّرها. خطوات التثبيت ومتطلبات GPU والنماذج.",
    "twitterDescription": "مراجعة Upscayl: تكبير صور مجاني ومفتوح المصدر على حاسوبك دون اتصال بالإنترنت، بحسب المطوّر.",
    "audience": "أصحاب بطاقة رسومية تدعم Vulkan ممن يريدون تكبير الصور أو المسح الضوئي أو الرسومات بتطبيق مجاني لسطح المكتب، ويريدون معرفة ما يوثّقه المطوّر عن العتاد والسعر والخصوصية وخدمة السحابة المنفصلة.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "تحميل upscayl",
      "upscayl مجاني",
      "upscayl vs real-esrgan",
      "upscayl دون اتصال",
      "تكبير الصور بالذكاء الاصطناعي windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**يكبّر Upscayl الصور على حاسوبك دون اتصال بالإنترنت، وتطبيق سطح المكتب مجاني ومفتوح المصدر بحسب مطوّره.** يعمل على Windows وmacOS وLinux مع بطاقة رسومية تدعم Vulkan، ويمكنك إضافة نماذجك الخاصة. المستودع مرخّص بـ AGPL-3.0، وأحدث إصدار منشور هو 2.15.0 بتاريخ 25 ديسمبر 2024، وآخر دفعة بتاريخ 28 ديسمبر 2026 كانت على فرع تطوير.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Upscayl الاستخدام؟",
        "answer": "يستحق إذا كانت لديك بطاقة رسومية تدعم Vulkan وتريد تكبير الصور دون رفعها: يقول المطوّر إن تطبيق سطح المكتب المجاني يعالج كل شيء على جهازك ولا يحتاج إلى الإنترنت. يعتمد الذكاء الاصطناعي على Real-ESRGAN وVulkan والمستودع بترخيص AGPL-3.0. أما Upscayl Cloud فخدمة منفصلة مدفوعة تعمل بطريقة مختلفة.",
        "bullets": [
          "تحقّق من العتاد أولًا: يشترط README بطاقة رسومية تدعم Vulkan ويقول إن Upscayl لن يعمل مع معظم وحدات الرسوميات المدمجة ولا مع المعالجات المركزية؛ وتعدّ قائمة التوافق لدى المطوّر دعم Vulkan 1.3 مؤشرًا عامًا.",
          "اختر التنزيل المناسب: تربط صفحة التنزيل لدى المطوّر نظام macOS بصفحة Mac App Store، وكانت تعرض سعرًا مدفوعًا قدره $12.99 في المتجر الأمريكي بتاريخ 24 ديسمبر 2026، بينما يذكر README أيضًا ملف DMG على GitHub Releases وحزمة cask عبر Homebrew.",
          "افصل بين سطح المكتب والسحابة: سياسة الخصوصية ومعظم الشروط على موقع المطوّر تصف Upscayl Cloud (الرفع والتخزين والرصيد) لا تطبيق سطح المكتب."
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
        "label": "الحصول على Upscayl",
        "anchor": "get-it"
      },
      {
        "label": "البدء: خطوات التثبيت",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "العتاد والمنصات",
        "anchor": "hardware"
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
        "label": "السعر والتراخيص",
        "anchor": "pricing"
      },
      {
        "label": "الخصوصية والأسئلة المفتوحة",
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
            "text": "Upscayl أداة مجانية لتكبير الصور على سطح المكتب لأنظمة Windows وmacOS وLinux، تعالج الصور بحسب مطوّرها بنماذج ذكاء اصطناعي من نوع Real-ESRGAN على حاسوبك الخاص."
          },
          {
            "type": "plain-terms",
            "text": "تفتح التطبيق، وتختار صورة أو مجلدًا ونموذجًا ومعامل تكبير، ثم تشغّل المعالجة؛ وبحسب README يحسّن الذكاء الاصطناعي الصورة «بتخمين شكل التفاصيل»."
          }
        ],
        "items": [
          "السعر: تطبيق سطح المكتب مجاني بحسب المطوّر، وتصفه صفحة التنزيل لديه بأنه «completely free and open source»؛ أما صفحة التطبيق نفسه في Mac App Store فمدفوعة ($12.99 في المتجر الأمريكي بتاريخ 24 ديسمبر 2026)، وتقدّم خدمة Upscayl Cloud المنفصلة تجربة مجانية وخطط مدفوعة.",
          "الترخيص: AGPL-3.0 لمستودع GitHub، ويقول README إن الواجهة الخلفية مفتوحة المصدر بترخيص AGPLv3؛ ويكتب موقع المطوّر «Free and Open Source» دون ذكر اسم الترخيص.",
          "المحرّك بحسب README: Real-ESRGAN وVulkan عبر الواجهة الخلفية upscayl-ncnn؛ وتأتي نماذج إضافية من مستودع upscayl/custom-models، أو تحوّل نماذجك من PyTorch إلى NCNN.",
          "العتاد بحسب README: يلزم معالج رسومات يدعم Vulkan ولا تعمل كثير من وحدات الرسوميات المدمجة؛ وتُذكر أنظمة Windows 10 أو أحدث وmacOS 12 أو أحدث وLinux.",
          "الإصدار والتحديثات: أحدث إصدار منشور هو 2.15.0 بتاريخ 25 ديسمبر 2024، وآخر تغيير على الفرع الرئيسي في 27 مارس 2026، وأحدث دفعة (push) في 28 ديسمبر 2026 على فرع التطوير upgrade-codebase.",
          "المطوّر: يذكر تذييل الموقع «AI Corp» ويُسمّي README مؤلفين أفرادًا؛ ولا يذكر أيٌّ منهما عنوانًا، وتنص الشروط على سريان القانون الهندي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Upscayl عمليًا. تستند هذه المراجعة إلى موقع المطوّر والمستودع والويكي والسياسات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Upscayl",
        "content": [
          "**بحسب المطوّر، Upscayl Desktop تنزيل مجاني لأنظمة Windows وmacOS وLinux.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[upscayl.org](https://upscayl.org)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[تنزيل Upscayl](https://upscayl.org/download)"
          },
          {
            "البند": "التنزيل (GitHub Releases)",
            "الرابط": "[إصدارات Upscayl](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "البند": "Mac App Store (صفحة مدفوعة)",
            "الرابط": "[Upscayl على Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق Upscayl](https://docs.upscayl.org)"
          }
        ],
        "note": "بحسب README: على Windows شغّل مثبّت .exe (قد يظهر تحذير SmartScreen)، وعلى macOS افتح ملف .dmg واسحب Upscayl إلى مجلد التطبيقات أو استخدم حزمة cask عبر Homebrew، وعلى Linux تتوفر Flathub وSnap وAUR وAppImage و.deb و.rpm أو ملف zip. وتربط صفحة التنزيل لدى المطوّر نفسها بملف AppImage وملف .exe لنظام Windows وMac App Store."
      },
      "setup": {
        "id": "setup",
        "title": "البدء: خطوات التثبيت",
        "content": [
          "**تتبع الخطوات [قسم التثبيت في README](https://github.com/upscayl/upscayl#readme)؛ تأكد أولًا من أن بطاقتك الرسومية تدعم Vulkan.**"
        ],
        "numberedItems": [
          "احصل على ملف نظامك من [صفحة التنزيل](https://upscayl.org/download) أو [إصدارات GitHub](https://github.com/upscayl/upscayl/releases/latest).",
          "Windows 10 أو أحدث: شغّل ملف .exe؛ إذا حذّرك SmartScreen فتأكد أن الملف من الصفحة الرسمية ثم اختر «مزيد من المعلومات» و«التشغيل على أي حال».",
          "macOS 12 أو أحدث: افتح ملف .dmg واسحب Upscayl إلى مجلد التطبيقات ثم انقر بالزر الأيمن واختر «فتح»؛ ومع Homebrew: brew install --cask upscayl.",
          "Linux: ثبّته من Flathub أو Snap أو AUR، أو اجعل ملف AppImage قابلًا للتنفيذ؛ تتوفر أيضًا ملفات .deb و.rpm وzip.",
          "افتح التطبيق واختر صورة أو مجلدًا ونموذجًا ومعامل تكبير، ثم ابدأ."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Upscayl"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Upscayl": "2.15.0 (أحدث إصدار منشور)"
          },
          {
            "السمة": "تاريخ النشر",
            "Upscayl": "25 ديسمبر 2024 (إصدار GitHub)"
          },
          {
            "السمة": "آخر commit على main",
            "Upscayl": "27 مارس 2026"
          },
          {
            "السمة": "آخر تحديث",
            "Upscayl": "28 ديسمبر 2026 (push على فرع تطوير)"
          },
          {
            "السمة": "الترخيص",
            "Upscayl": "AGPL-3.0 (مستودع GitHub)"
          },
          {
            "السمة": "نظام التشغيل",
            "Upscayl": "Windows 10+ وmacOS 12+ وLinux"
          },
          {
            "السمة": "مكان التشغيل (المطوّر)",
            "Upscayl": "على حاسوبك، بحسب المطوّر"
          },
          {
            "السمة": "العمل دون اتصال (المطوّر)",
            "Upscayl": "نعم، بحسب صفحة التنزيل لديه"
          },
          {
            "السمة": "متطلب GPU (README)",
            "Upscayl": "معالج رسومات يدعم Vulkan"
          },
          {
            "السمة": "سعر نسخة سطح المكتب (المطوّر)",
            "Upscayl": "مجانية، بحسب المطوّر"
          },
          {
            "السمة": "سعر Mac App Store",
            "Upscayl": "$12.99 (المتجر الأمريكي، 24 ديسمبر 2026)"
          },
          {
            "السمة": "خدمة السحابة (المطوّر)",
            "Upscayl": "منفصلة؛ تجربة مجانية وخطط مدفوعة"
          },
          {
            "السمة": "المعالجة الدفعية (المطوّر)",
            "Upscayl": "نعم، بحسب موقع المطوّر"
          },
          {
            "السمة": "نماذج مخصصة (README)",
            "Upscayl": "نعم، نماذج المجتمع أو محوَّلة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "ما هو Upscayl",
        "content": [
          "**يكبّر Upscayl الصور منخفضة الدقة ويحسّنها بنماذج ذكاء اصطناعي.** يصفه README بأنه أداة مجانية ومفتوحة المصدر لتكبير الصور بالذكاء الاصطناعي، ويقول إنه يحسّن الصور «بتخمين شكل التفاصيل» باستخدام Real-ESRGAN وVulkan؛ أما واجهته الخلفية upscayl-ncnn فهي نسخة متفرعة (fork) من Real-ESRGAN-ncnn-vulkan بترخيص AGPL-3.0.",
          "يذكر موقع المطوّر تكبيرًا حتى 16 ضعفًا، ومعالجة عدة صور دفعة واحدة، وخيار Double Upscayl الذي يمرّر الصورة مرتين، وتشكيلة من النماذج، وإعدادات للمظهر والنموذج ودقة الإخراج. ويضيف FAQ في README أن Upscayl يستطيع تحسين الصور منخفضة الدقة والمتكسّرة، لكنه لا يزيل التمويه ولا يضبط التركيز، فالصور غير الواضحة ليست مناسبة له.",
          "يذكر README نماذج من جهات خارجية، منها HFA2k (مضمّن باسم «High Fidelity») وRemacri وUltraSharp، ويربط بمستودع upscayl/custom-models لمزيد من النماذج وبدليل لتحويل نماذج PyTorch إلى NCNN. ولا يذكر README تراخيص هذه النماذج، فتحقّق من كل نموذج قبل الاعتماد عليه.",
          "يقدّم المطوّر نفسه خدمة Upscayl Cloud، وهي خدمة مستضافة منفصلة بنظام الرصيد، تضيف بحسب صفحتها توليد الصور وتحريرها بالذكاء الاصطناعي. ويذكر تذييل الموقع «AI Corp» ويُسمّي README مؤلفين أفرادًا، ولا يذكر أيٌّ منهما عنوانًا."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "العتاد والمنصات",
        "content": [
          "**يشترط README بطاقة رسومية تدعم Vulkan ويذكر Windows 10 أو أحدث وmacOS 12 أو أحدث وLinux.** ويحذّر من أن كثيرًا من وحدات الرسوميات المدمجة لا يعمل، ويقول FAQ إن Upscayl لن يعمل مع معظم وحدات الرسوميات المدمجة ولا مع المعالجات المركزية؛ وتقول ويكي التوافق لدى المطوّر إن معالجات الرسوميات التي تدعم Vulkan 1.3 ينبغي أن تعمل عمومًا."
        ],
        "items": [
          "معالجات NVIDIA وAMD المنفصلة: تفترض ويكي التوافق أنها تعمل باستثناء ما أُبلغ عن عدم عمله، وتذكر سلسلة GTX 7xx؛ وتضع علامة استفهام بجانب GT 920M.",
          "الرسوميات المدمجة: تذكر الويكي أن معظم معالجات AMD Vega (Vega 8 Mobile وVega 10) وIntel HD Graphics 620 و630 وIntel Iris Graphics تعمل، بينما لا يزال README يقول إن كثيرًا من الرسوميات المدمجة لا يعمل.",
          "Apple silicon: لا تذكر الويكي معالجات Apple الرسومية ولا يذكر README سوى macOS 12 أو أحدث.",
          "المعالج المركزي فقط: يقول README إن Upscayl لن يعمل مع معظم المعالجات المركزية؛ ويربط التوثيق بحل بديل لنظامي Windows وLinux دون بطاقة رسومية قدّمه أحد أفراد المجتمع (issue 390 على GitHub).",
          "ويضيف README أنه يمكنك اختيار معالج الرسوميات عبر GPU ID وأن Windows قد يتجاوز هذا الاختيار إذا لم يكن Upscayl في وضع الأداء."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**يشغّل Upscayl نماذج الصور على حاسوبك عبر المحرك upscayl-ncnn، ويمكنك إضافة نماذجك؛ فهو أداة لتكبير الصور لا لتشغيل النماذج اللغوية.**",
          "بحسب [دليل المطوّر](https://github.com/upscayl/upscayl/wiki/Guide)، النماذج المخصصة ملفات NCNN (‏.bin و.param) توضع في مجلد باسم «models» يُختار من Settings > Add Custom Models. وتوجد نماذج أخرى في [مستودع custom-models](https://github.com/upscayl/custom-models)؛ ويقول الدليل إن النماذج الافتراضية تُخرج 4 أضعاف فقط بشكل أصلي، أما المعاملات الأخرى فتنتج بالتصغير."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "content": [
          "**استخدامات يوثّقها المطوّر:**"
        ],
        "items": [
          "صورة واحدة منخفضة الدقة أو مبكسلة: اختر النموذج والمعامل وشغّل.",
          "مجلد صور: استخدم وضع الدفعات.",
          "مصادر صغيرة جدًا: جرّب Double Upscayl الذي يمرّر الصورة مرتين.",
          "رسوم توضيحية أو مواد خاصة: حمّل نموذجًا مناسبًا من مستودع custom-models."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**من [الأسئلة الشائعة في README](https://github.com/upscayl/upscayl#readme) و[صفحة استكشاف الأخطاء](https://github.com/upscayl/upscayl/wiki/Troubleshooting):**"
        ],
        "items": [
          "توقّع أن تصبح الصور الضبابية حادة: لا يستطيع Upscayl إزالة الضبابية أو ضبط التركيز.",
          "إيقاف دفعة لأن الملفات لم تُضغط أو تُحجَّم بعد: تجري المعالجة اللاحقة بعد تكبير كل الصور، فانتظر.",
          "ترك GPU ID على الرسوميات المدمجة: حدّد البطاقة المنفصلة من الإعدادات؛ ويعرض السجل المعرّفات.",
          "نتائج باهتة مع ملف ألوان غير sRGB: حوّل الصورة إلى sRGB أولًا.",
          "على Linux لا يعمل التطبيق دون تعريفات Vulkan."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر والتراخيص",
        "content": [
          "**تطبيق سطح المكتب مجاني بحسب المطوّر، وتقول صفحة التنزيل لديه «Upscayl Desktop is completely free and open source.»** مستودع GitHub مرخّص بـ AGPL-3.0 ويقول README إن الواجهة الخلفية مفتوحة المصدر بترخيص AGPLv3؛ ويكتب موقع المطوّر «Free and Open Source» دون ذكر اسم الترخيص، ولا تذكر شروط الخدمة ترخيصًا لتطبيق سطح المكتب.",
          "صفحة Mac App Store عرض مختلف. تربط بها صفحة التنزيل نظام macOS، وكانت تعرض في المتجر الأمريكي $12.99 بتاريخ 24 ديسمبر 2026 (الإصدار 2.15.0، حُدّثت في 27 ديسمبر 2024). وتتضمن الصفحة نفسها السؤال «You say Upscayl Desktop is free but the Mac App Store version is not. Why?» لكن لوحة الإجابة كانت فارغة في مصدر الصفحة الذي قرأته PromptQuorum، ويذكر README على حدة ملف DMG على GitHub Releases وحزمة cask عبر Homebrew.",
          "Upscayl Cloud خدمة مستضافة منفصلة. بحسب صفحة الأسعار لديها تجربة مجانية وخطط مدفوعة، اشتراكًا شهريًا أو شراءً لمرة واحدة للرصيد، تُحاسَب بالرصيد؛ ولا تُكرَّر المبالغ هنا، فراجع صفحة أسعار المطوّر.",
          "تتضمن صفحة التنزيل أيضًا السؤال «Can I use Upscayl Desktop for commercial use?» وكانت لوحة إجابته فارغة كذلك. AGPL-3.0 ترخيص copyleft له شروطه الخاصة، وللنماذج الخارجية تراخيصها الخاصة، فتحقّق من الأمرين بنفسك؛ وهذا ليس استشارة قانونية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والأسئلة المفتوحة",
        "content": [
          "**يقول المطوّر إن تطبيق سطح المكتب ينفّذ كل المعالجة على جهازك المحلي دون اتصال بالإنترنت؛ أما سياسة الخصوصية ومعظم الشروط لديه فتصف Upscayl Cloud بدلًا من ذلك.** تقول صفحة التنزيل «Upscayl Desktop does all the processing on your local machine. No need for internet connection.» ما ينبغي وزنه:"
        ],
        "items": [
          "نطاق السياسة: تبدأ سياسة الخصوصية (آخر تحديث 31 أغسطس 2025) بعبارة «Welcome to Upscayl Cloud» وتصف خدمة عبر الإنترنت؛ ولم تجد PromptQuorum فيها أي تصريح عن القياس عن بُعد أو جمع بيانات من تطبيق سطح المكتب.",
          "بيانات السحابة بحسب السياسة: تُحفظ المدخلات المرفوعة لمدة تصل إلى يوم واحد والمخرجات المولّدة لمدة 180 يومًا أو حتى تحذفها، وتُخزَّن الملفات في AWS S3، وتعمل الحسابات والدوال على Firebase (Google Cloud)، وتُجرى تحليلات المنتج عبر PostHog، وتقول السياسة «Your images are not used to train AI models.»",
          "نطاق الشروط: تعرّف شروط الخدمة (آخر تحديث 28 أكتوبر 2026) «الخدمة» بأنها الموقع والخدمات والبرنامج معًا، لكنها مكتوبة حول منصة عبر الإنترنت بحسابات واشتراكات.",
          "المسؤولية عن الصور بحسب الشروط: تحتفظ بالملكية الكاملة لمحتواك ولا يجوز لك رفع محتوى ينتهك حقوق الملكية الفكرية أو يكون ضارًا أو مسيئًا؛ والمحتوى الخاص بالبالغين والصريح جنسيًا وNSFW غير مسموح به على Upscayl Cloud، حيث قد تُفحص الصور والأوامر النصية بأنظمة آلية وقد يراجعها فريق المطوّر. وتقول الشروط أيضًا إن المطوّر لا يستطيع ضمان أن تكون عمليات الرفع والمعالجة دائمًا خالية من الأخطاء، وتحدّ من مسؤوليته بالمبلغ الذي دفعته خلال الاثني عشر شهرًا السابقة.",
          "القانون الواجب التطبيق: تقول الشروط إنها تخضع لقوانين الهند، وتُحال النزاعات إلى التحكيم وفق قواعد International Commercial Arbitration Court التابعة لـ European Arbitration Chamber ومقره في نيودلهي؛ ولا يُذكر عنوان بريدي.",
          "جودة الصورة: بحسب README تخمّن النماذج شكل التفاصيل، فالتفاصيل المضافة معقولة لا معلومات أصلية؛ فافحص الصور المكبّرة قبل استخدامها فيما يتطلب الدقة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl مقابل البدائل",
        "content": [
          "بحسب README، Real-ESRGAN هي عائلة النماذج التي يبني عليها Upscayl؛ وchaiNNer وLocalSR أداتان أخريان لتكبير الصور في الدليل."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "نموذج السعر والترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Upscayl",
            "المنصات": "Windows وMac وLinux",
            "نموذج السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الرئيسي": "تطبيق سطح مكتب؛ يلزم GPU بـ Vulkan"
          },
          {
            "التطبيق": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "المنصات": "Windows وMac وLinux",
            "نموذج السعر والترخيص": "مجاني، BSD-3-Clause",
            "الفرق الرئيسي": "أداة سطر أوامر وPython"
          },
          {
            "التطبيق": "[chaiNNer](/ar/power-local-llm/chainner-review)",
            "المنصات": "Mac وWindows وLinux",
            "نموذج السعر والترخيص": "مجاني، GPL-3.0",
            "الفرق الرئيسي": "محرر عُقد لربط الخطوات"
          },
          {
            "التطبيق": "[LocalSR](/ar/power-local-llm/localsr-review)",
            "المنصات": "سطح المكتب والهاتف",
            "نموذج السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الرئيسي": "شبكات تكبير كثيرة؛ إصدار تجريبي"
          }
        ],
        "note": "ميزات الجهات الخارجية وأسعارها تتغير؛ راجع كل مشروع قبل أن تقرّر."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "من يصنع Upscayl؟",
            "a": "تُنشر الشيفرة على GitHub تحت منظمة upscayl، ويذكر تذييل الموقع «AI Corp»، ويُسمّي README مؤلفين أفرادًا. وتنص الشروط على سريان القانون الهندي ولا تذكر عنوانًا بريديًا."
          },
          {
            "q": "هل يعمل Upscayl محليًا؟",
            "a": "بحسب المطوّر نعم، لتطبيق سطح المكتب: تقول صفحة التنزيل لديه إنه ينفّذ كل المعالجة على جهازك المحلي دون حاجة إلى اتصال بالإنترنت، ويقول README إنه يستخدم Real-ESRGAN وVulkan. أما Upscayl Cloud فخدمة مستضافة منفصلة."
          },
          {
            "q": "هل Upscayl مجاني؟",
            "a": "تطبيق سطح المكتب مجاني بحسب المطوّر، ومستودع GitHub بترخيص AGPL-3.0. وصفحة Mac App Store مدفوعة ($12.99 في المتجر الأمريكي بتاريخ 24 ديسمبر 2026)، وتقدّم Upscayl Cloud تجربة مجانية وخطط مدفوعة."
          },
          {
            "q": "هل أحتاج إلى بطاقة رسومية؟",
            "a": "بحسب README نعم: يشترط معالج رسومات يدعم Vulkan ويقول إن Upscayl لن يعمل مع معظم وحدات الرسوميات المدمجة ولا مع المعالجات المركزية. ويربط التوثيق بحل بديل من المجتمع لنظامي Windows وLinux دون بطاقة رسومية."
          },
          {
            "q": "هل لا يزال Upscayl يُحدَّث؟",
            "a": "أحدث إصدار منشور هو 2.15.0 بتاريخ 25 ديسمبر 2024. وآخر تغيير على الفرع الرئيسي كان في 27 مارس 2026، وأحدث دفعة (push) في 28 ديسمبر 2026 ذهبت إلى فرع تطوير اسمه upgrade-codebase."
          },
          {
            "q": "هل يرسل صوري إلى أي مكان؟",
            "a": "يقول المطوّر إن تطبيق سطح المكتب يعالج الصور على جهازك دون حاجة إلى اتصال بالإنترنت. وتخص سياسة الخصوصية لديه Upscayl Cloud، حيث تُرفع الصور بحسب السياسة، وتُحفظ المدخلات لمدة تصل إلى يوم واحد والمخرجات 180 يومًا، ولا تُستخدم الصور لتدريب نماذج الذكاء الاصطناعي."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يبدو Upscayl خيارًا مجانيًا معقولًا للتجربة إذا كانت لديك بطاقة رسومية تدعم Vulkan على Windows أو macOS أو Linux وتريد تكبير صور مفردة أو دفعات منها بنماذج من نوع Real-ESRGAN في تطبيق لسطح المكتب، كما يصفه المطوّر.",
          "ضع في اعتبارك: يلزم GPU يدعم Vulkan، وآخر إصدار منشور يعود إلى 25 ديسمبر 2024 بينما يستمر التطوير على فرع منفصل، وصفحة Mac App Store مدفوعة، وصفحات الخصوصية والشروط تصف Upscayl Cloud، وللنماذج الخارجية تراخيصها، والتفاصيل المضافة تُخمَّن ولا تُستعاد."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Upscayl](https://upscayl.org) — الميزات وشريط Cloud والتذييل.",
          "[صفحة تنزيل Upscayl](https://upscayl.org/download) — المنصات وتصريحات المعالجة المحلية والمجانية وأسئلة FAQ.",
          "[صفحة أسعار Upscayl](https://upscayl.org/pricing) — خطط Upscayl Cloud.",
          "[سياسة الخصوصية](https://upscayl.org/privacy) — معالجة بيانات Upscayl Cloud، آخر تحديث 31 أغسطس 2025.",
          "[شروط الخدمة](https://upscayl.org/terms) — المحتوى والإشراف والمسؤولية والقانون الواجب التطبيق، آخر تحديث 28 أكتوبر 2026.",
          "[Upscayl على GitHub](https://github.com/upscayl/upscayl) — README وترخيص AGPL-3.0 والإصدارات والفروع.",
          "[إصدارات Upscayl](https://github.com/upscayl/upscayl/releases) — الإصدار 2.15.0 بتاريخ 25 ديسمبر 2024.",
          "[قائمة التوافق](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — ملاحظات GPU من ويكي المطوّر.",
          "[الواجهة الخلفية upscayl-ncnn](https://github.com/upscayl/upscayl-ncnn) — واجهة NCNN مبنية على Real-ESRGAN، AGPL-3.0.",
          "[توثيق Upscayl](https://docs.upscayl.org) — أدلة واستكشاف الأخطاء ودليل تحويل النماذج.",
          "[Upscayl على Mac App Store](https://apps.apple.com/us/app/upscayl/id6468265473) — الصفحة المدفوعة والإصدار."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review) — عائلة أدوات التكبير التي يبني عليها Upscayl.",
          "[مراجعة chaiNNer](/ar/power-local-llm/chainner-review) — محرر عُقد لربط خطوات التكبير بالذكاء الاصطناعي المحلي.",
          "[مراجعة LocalSR](/ar/power-local-llm/localsr-review) — أداة تكبير مجانية أخرى لسطح المكتب والهاتف.",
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
    "title": "Upscayl 리뷰: 무료 오픈소스 오프라인 업스케일",
    "seoTitle": "Upscayl 리뷰: 무료 오픈소스 오프라인 업스케일",
    "intro": "Upscayl은 Windows, macOS, Linux용 무료 오픈소스 데스크톱 앱으로, 개발사에 따르면 Real-ESRGAN 계열 AI 모델로 인터넷 연결 없이 내 그래픽 카드에서 이미지를 확대하고 보정합니다. 이 리뷰는 개발사와 GitHub 저장소가 공개한 내용, Vulkan GPU 요구 사항, 무료 데스크톱 앱과 유료 Mac App Store 등록, 별도 서비스인 Upscayl Cloud을 다룹니다.",
    "metaDescription": "Upscayl 리뷰: 개발사에 따르면 내 컴퓨터에서 이미지를 처리하는 무료 오픈소스 업스케일러. 설치 단계, GPU 요구 사항, 모델 추가.",
    "twitterDescription": "Upscayl 리뷰: 개발사에 따르면 인터넷 없이 내 컴퓨터에서 이미지를 확대하는 무료 오픈소스 앱입니다.",
    "audience": "Vulkan을 지원하는 그래픽 카드가 있고, 사진·스캔·그림을 무료 데스크톱 앱으로 확대하려는 분, 그리고 하드웨어·가격·개인정보·별도 클라우드 서비스에 대해 개발사가 공개한 내용을 알고 싶은 분.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Upscayl review",
    "targetKeywords": [
      "upscayl review",
      "upscayl 다운로드",
      "upscayl 무료",
      "upscayl vs real-esrgan",
      "upscayl 오프라인",
      "ai 이미지 업스케일러 windows mac linux"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "HFA2k",
      "Remacri",
      "UltraSharp"
    ],
    "current_hardware_mentioned": [
      "Vulkan GPU",
      "NVIDIA GeForce",
      "AMD Radeon",
      "Intel Iris"
    ],
    "leadAnswerBlock": "**Upscayl은 인터넷 연결 없이 내 컴퓨터에서 이미지를 확대하며, 데스크톱 앱은 개발사에 따르면 무료 오픈소스입니다.** Vulkan을 지원하는 그래픽 카드가 있으면 Windows, macOS, Linux에서 실행되고 직접 고른 모델도 추가할 수 있습니다. 저장소는 AGPL-3.0이며, 공개된 최신 릴리스는 2024년 12월 25일의 2.15.0이고 2026년 12월 28일의 마지막 푸시는 개발 브랜치에 올라갔습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Upscayl은 써 볼 가치가 있나요?",
        "answer": "Vulkan 지원 그래픽 카드가 있고 이미지를 업로드하지 않고 확대하고 싶다면 가치가 있습니다. 개발사는 무료 데스크톱 앱이 모든 처리를 내 컴퓨터에서 하며 인터넷이 필요 없다고 밝힙니다. AI는 Real-ESRGAN과 Vulkan 기반이고 저장소는 AGPL-3.0입니다. Upscayl Cloud는 작동 방식이 다른 별도의 유료 서비스입니다.",
        "bullets": [
          "먼저 하드웨어를 확인하세요. README는 Vulkan을 지원하는 GPU를 요구하고 대부분의 내장 그래픽이나 CPU에서는 작동하지 않는다고 말합니다. 개발사의 호환성 목록은 Vulkan 1.3 지원을 일반적인 기준으로 제시합니다.",
          "맞는 다운로드를 고르세요. 개발사의 다운로드 페이지는 macOS용으로 Mac App Store 등록 페이지를 연결하며, 한국 스토어에서는 2026년 12월 24일 기준 ₩22,000의 유료로 표시되었습니다. README는 GitHub Releases의 DMG와 Homebrew cask도 안내합니다.",
          "데스크톱과 클라우드를 구분하세요. 개발사 사이트의 개인정보 처리방침과 약관 대부분은 데스크톱 앱이 아니라 Upscayl Cloud(업로드, 저장, 크레딧)를 설명합니다."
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
        "label": "Upscayl 받기",
        "anchor": "get-it"
      },
      {
        "label": "시작하기: 설치 단계",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "무엇인가",
        "anchor": "what-is-upscayl"
      },
      {
        "label": "하드웨어와 플랫폼",
        "anchor": "hardware"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "Upscayl은 개발사에 따르면 Real-ESRGAN 계열 AI 모델로 내 컴퓨터에서 이미지를 처리하는 Windows·macOS·Linux용 무료 데스크톱 이미지 업스케일러입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 열고 이미지나 폴더, 모델, 확대 배율을 고른 뒤 실행합니다. README에 따르면 AI는 “세부 모습이 어떠할지 추측해서” 이미지를 보정합니다."
          }
        ],
        "items": [
          "가격: 개발사에 따르면 데스크톱 앱은 무료이며 다운로드 페이지는 “completely free and open source”라고 설명합니다. 같은 앱의 Mac App Store 등록은 유료(한국 스토어 2026년 12월 24일 기준 ₩22,000)이고, 별도 서비스 Upscayl Cloud에는 무료 체험과 유료 요금제가 있습니다.",
          "라이선스: GitHub 저장소는 AGPL-3.0이며 README는 백엔드를 AGPLv3 라이선스의 오픈소스로 설명합니다. 개발사 웹사이트는 “Free and Open Source”라고만 하고 라이선스 이름은 밝히지 않습니다.",
          "엔진(README): upscayl-ncnn 백엔드를 통한 Real-ESRGAN과 Vulkan. 추가 모델은 upscayl/custom-models 저장소에서 받거나 PyTorch 모델을 NCNN으로 직접 변환합니다.",
          "하드웨어(README): Vulkan을 지원하는 GPU가 필요하며 많은 내장 GPU는 작동하지 않습니다. Windows 10 이상, macOS 12 이상, Linux가 안내되어 있습니다.",
          "버전과 업데이트: 공개된 최신 릴리스는 2024년 12월 25일의 2.15.0, 메인 브랜치의 마지막 변경은 2026년 3월 27일, 가장 최근 푸시는 2026년 12월 28일 개발 브랜치 upgrade-codebase입니다.",
          "개발사: 사이트 하단에는 “AI Corp”, README에는 개인 저자가 표시되어 있고 둘 다 주소는 없습니다. 약관은 인도 법률이 적용된다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Upscayl을 직접 테스트하지 않았습니다. 이 리뷰는 개발사의 웹사이트, 저장소, 위키, 정책에 근거합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Upscayl 받기",
        "content": [
          "**개발사에 따르면 Upscayl Desktop은 Windows, macOS, Linux용 무료 다운로드입니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[upscayl.org](https://upscayl.org)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[Upscayl 다운로드](https://upscayl.org/download)"
          },
          {
            "항목": "다운로드(GitHub Releases)",
            "링크": "[Upscayl 릴리스](https://github.com/upscayl/upscayl/releases/latest)"
          },
          {
            "항목": "Mac App Store(유료 등록)",
            "링크": "[Mac App Store의 Upscayl](https://apps.apple.com/us/app/upscayl/id6468265473)"
          },
          {
            "항목": "소스 코드",
            "링크": "[upscayl/upscayl](https://github.com/upscayl/upscayl)"
          },
          {
            "항목": "문서",
            "링크": "[Upscayl 문서](https://docs.upscayl.org)"
          }
        ],
        "note": "README에 따르면 Windows에서는 .exe 설치 프로그램을 실행하고(SmartScreen 경고가 나올 수 있음), macOS에서는 .dmg를 열어 Upscayl을 응용 프로그램 폴더로 끌어다 놓거나 Homebrew cask를 사용하며, Linux에서는 Flathub, Snap, AUR, AppImage, .deb, .rpm, zip을 쓸 수 있습니다. 개발사의 다운로드 페이지 자체는 AppImage, Windows .exe, Mac App Store를 연결합니다."
      },
      "setup": {
        "id": "setup",
        "title": "시작하기: 설치 단계",
        "content": [
          "**단계는 [README의 설치 안내](https://github.com/upscayl/upscayl#readme)를 따릅니다. 먼저 그래픽 카드가 Vulkan을 지원하는지 확인하세요.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://upscayl.org/download) 또는 [GitHub 릴리스](https://github.com/upscayl/upscayl/releases/latest)에서 운영체제에 맞는 파일을 받습니다.",
          "Windows 10 이상: .exe를 실행합니다. SmartScreen 경고가 뜨면 공식 페이지에서 받은 파일인지 확인한 뒤 \"추가 정보\"와 \"실행\"을 선택합니다.",
          "macOS 12 이상: .dmg를 열고 Upscayl을 응용 프로그램으로 끌어 놓은 다음 마우스 오른쪽 버튼으로 \"열기\"를 선택합니다. Homebrew는 brew install --cask upscayl 입니다.",
          "Linux: Flathub, Snap, AUR에서 설치하거나 AppImage에 실행 권한을 줍니다. .deb, .rpm, zip도 있습니다.",
          "앱을 열고 이미지나 폴더, 모델, 배율을 고른 뒤 확대를 시작합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Upscayl"
        ],
        "rows": [
          {
            "항목": "버전",
            "Upscayl": "2.15.0(공개된 최신 릴리스)"
          },
          {
            "항목": "릴리스 날짜",
            "Upscayl": "2024년 12월 25일(GitHub 릴리스)"
          },
          {
            "항목": "main 마지막 커밋",
            "Upscayl": "2026년 3월 27일"
          },
          {
            "항목": "마지막 업데이트",
            "Upscayl": "2026년 12월 28일(개발 브랜치 푸시)"
          },
          {
            "항목": "라이선스",
            "Upscayl": "AGPL-3.0(GitHub 저장소)"
          },
          {
            "항목": "운영체제",
            "Upscayl": "Windows 10+, macOS 12+, Linux"
          },
          {
            "항목": "실행 위치(개발사)",
            "Upscayl": "개발사에 따르면 내 컴퓨터"
          },
          {
            "항목": "오프라인 사용(개발사)",
            "Upscayl": "예, 개발사 다운로드 페이지 기준"
          },
          {
            "항목": "GPU 요구 사항(README)",
            "Upscayl": "Vulkan 지원 GPU"
          },
          {
            "항목": "데스크톱 가격(개발사)",
            "Upscayl": "개발사에 따르면 무료"
          },
          {
            "항목": "Mac App Store 가격",
            "Upscayl": "₩22,000(한국 스토어, 2026년 12월 24일)"
          },
          {
            "항목": "클라우드 서비스(개발사)",
            "Upscayl": "별도 서비스. 무료 체험과 유료 요금제"
          },
          {
            "항목": "일괄 처리(개발사)",
            "Upscayl": "예, 개발사 웹사이트 기준"
          },
          {
            "항목": "사용자 모델(README)",
            "Upscayl": "예, 커뮤니티 또는 변환 모델"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-upscayl",
        "title": "Upscayl이란",
        "content": [
          "**Upscayl은 해상도가 낮은 이미지를 AI 모델로 확대하고 보정하는 앱입니다.** README는 무료 오픈소스 AI 이미지 업스케일러라고 소개하며 Real-ESRGAN과 Vulkan으로 “세부 모습이 어떠할지 추측해서” 이미지를 보정한다고 설명합니다. 백엔드인 upscayl-ncnn은 Real-ESRGAN-ncnn-vulkan의 포크이며 AGPL-3.0입니다.",
          "개발사 웹사이트는 최대 16배 확대, 여러 이미지를 한 번에 처리하는 일괄 처리, 이미지를 두 번 처리하는 Double Upscayl 옵션, 모델 선택, 테마·모델·출력 해상도 설정을 내세웁니다. README의 FAQ는 Upscayl이 저해상도나 픽셀이 깨진 이미지를 보정할 수는 있지만 흐림을 제거하거나 초점을 맞추지는 못하므로 초점이 나간 사진에는 맞지 않는다고 덧붙입니다.",
          "README는 HFA2k(“High Fidelity”로 포함), Remacri, UltraSharp 등 제3자 모델에 감사를 표하고, 추가 모델용 upscayl/custom-models 저장소와 PyTorch 모델을 NCNN으로 변환하는 가이드를 연결합니다. README는 이 모델들의 라이선스를 밝히지 않으므로 사용 전에 각 모델을 확인하세요.",
          "같은 개발사는 크레딧 방식의 별도 호스팅 서비스 Upscayl Cloud도 제공하며, 해당 페이지에 따르면 AI 이미지 생성과 편집이 추가됩니다. 사이트 하단에는 “AI Corp”, README에는 개인 저자가 표시되어 있으며 둘 다 주소는 없습니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어와 플랫폼",
        "content": [
          "**README는 Vulkan을 지원하는 그래픽 카드를 요구하며 Windows 10 이상, macOS 12 이상, Linux를 안내합니다.** 많은 내장 GPU가 작동하지 않는다고 경고하고, FAQ에서도 Upscayl은 대부분의 내장 GPU나 CPU에서 작동하지 않는다고 말합니다. 개발사의 호환성 위키는 Vulkan 1.3을 지원하는 GPU라면 대체로 문제없다고 설명합니다."
        ],
        "items": [
          "외장 NVIDIA·AMD GPU: 호환성 위키는 작동하지 않는다고 보고된 것을 제외하면 작동한다고 가정하며 GTX 7xx 시리즈를 언급합니다. GT 920M에는 물음표가 붙어 있습니다.",
          "내장 그래픽: 위키는 대부분의 AMD Vega(Vega 8 Mobile, Vega 10), Intel HD Graphics 620과 630, Intel Iris Graphics를 작동하는 것으로 나열하지만 README는 여전히 많은 내장 GPU가 작동하지 않는다고 말합니다.",
          "Apple silicon: 위키는 Apple GPU를 언급하지 않고 README도 macOS 12 이상만 안내합니다.",
          "CPU만 사용: README는 Upscayl이 대부분의 CPU에서는 작동하지 않는다고 말합니다. 문서는 커뮤니티 구성원이 올린 그래픽 카드 없는 Windows·Linux용 우회 방법(GitHub issue 390)을 연결합니다.",
          "README는 GPU ID로 GPU를 고를 수 있으며, Upscayl이 성능 모드가 아니면 Windows가 선택을 덮어쓸 수 있다고 덧붙입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**Upscayl은 upscayl-ncnn 백엔드로 이미지 모델을 내 컴퓨터에서 실행하며 직접 모델을 추가할 수 있습니다. 언어 모델 실행 도구가 아니라 이미지 업스케일러입니다.**",
          "[개발사 가이드](https://github.com/upscayl/upscayl/wiki/Guide)에 따르면 사용자 모델은 NCNN 파일(.bin, .param)로 \"models\" 폴더에 넣고 Settings > Add Custom Models에서 선택합니다. 더 많은 모델은 [custom-models 저장소](https://github.com/upscayl/custom-models)에 있습니다. 가이드에 따르면 기본 모델은 4배만 기본 출력하고 다른 배율은 축소해 만듭니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "content": [
          "**개발사가 설명하는 사용법:**"
        ],
        "items": [
          "저해상도나 깨진 사진 한 장: 모델과 배율을 고르고 실행합니다.",
          "이미지 폴더: 일괄 처리 모드를 사용합니다.",
          "아주 작은 원본: 이미지를 두 번 처리하는 Double Upscayl을 써 봅니다.",
          "일러스트나 특수한 자료: custom-models 저장소에서 알맞은 모델을 불러옵니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": [
          "**[README FAQ](https://github.com/upscayl/upscayl#readme)와 [문제 해결 페이지](https://github.com/upscayl/upscayl/wiki/Troubleshooting)에서:**"
        ],
        "items": [
          "흐린 사진이 선명해질 것으로 기대: Upscayl은 흐림 제거나 초점 보정을 할 수 없습니다.",
          "압축이나 배율이 아직 적용되지 않았다고 일괄 처리를 중단: 후처리는 모든 이미지를 확대한 뒤 실행되니 기다리세요.",
          "GPU ID를 내장 그래픽으로 둠: 설정에서 외장 GPU를 지정하세요. 로그에 ID가 표시됩니다.",
          "sRGB가 아닌 색상 프로필이라 결과가 바랜 색: 먼저 sRGB로 변환합니다.",
          "Linux에서 Vulkan 드라이버가 없으면 앱이 작동하지 않습니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": [
          "**개발사에 따르면 데스크톱 앱은 무료이며, 다운로드 페이지에는 “Upscayl Desktop is completely free and open source.”라고 적혀 있습니다.** GitHub 저장소는 AGPL-3.0이고 README는 백엔드를 AGPLv3 라이선스의 오픈소스로 설명합니다. 개발사 웹사이트는 “Free and Open Source”라고만 하고 라이선스 이름은 밝히지 않으며, 이용약관에도 데스크톱 앱의 라이선스는 나와 있지 않습니다.",
          "Mac App Store 등록은 다른 제공 형태입니다. 다운로드 페이지가 macOS용으로 이를 연결하며, 한국 스토어에서는 2026년 12월 24일 기준 ₩22,000이었습니다(미국 스토어는 12.99달러, 버전 2.15.0, 2024년 12월 27일 업데이트). 같은 페이지에는 “You say Upscayl Desktop is free but the Mac App Store version is not. Why?”라는 질문이 있지만, PromptQuorum이 읽은 페이지 소스에서는 답변 칸이 비어 있었습니다. README는 GitHub Releases의 DMG와 Homebrew cask도 따로 안내합니다.",
          "Upscayl Cloud는 별도의 호스팅 서비스입니다. 요금 페이지에 따르면 무료 체험과 유료 요금제(월 구독 또는 일회성 크레딧 구매)가 있고 크레딧으로 과금됩니다. 금액은 여기서 반복하지 않으므로 개발사의 요금 페이지를 확인하세요.",
          "다운로드 페이지에는 “Can I use Upscayl Desktop for commercial use?”라는 질문도 있지만 이 답변 칸도 비어 있었습니다. AGPL-3.0은 고유한 조건이 있는 카피레프트 라이선스이고 제3자 모델에는 각각의 라이선스가 있으므로 두 가지를 직접 확인하세요. 이는 법률 자문이 아닙니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 남은 의문",
        "content": [
          "**개발사는 데스크톱 앱이 모든 처리를 로컬 컴퓨터에서 인터넷 연결 없이 수행한다고 밝히며, 개인정보 처리방침과 약관 대부분은 대신 Upscayl Cloud를 설명합니다.** 다운로드 페이지에는 “Upscayl Desktop does all the processing on your local machine. No need for internet connection.”이라고 적혀 있습니다. 따져 볼 점은 다음과 같습니다."
        ],
        "items": [
          "방침의 범위: 개인정보 처리방침(2025년 8월 31일 업데이트)은 “Welcome to Upscayl Cloud”로 시작하며 온라인 서비스를 설명합니다. PromptQuorum은 데스크톱 앱의 원격 측정이나 데이터 수집에 관한 설명을 그 안에서 찾지 못했습니다.",
          "클라우드 데이터(방침 기준): 업로드한 입력 파일은 최대 1일, 생성된 출력은 180일 또는 삭제할 때까지 보관되고, 파일은 AWS S3에 저장되며, 계정과 함수는 Firebase(Google Cloud)에서 실행되고, 제품 분석은 PostHog를 사용하며, 방침은 “Your images are not used to train AI models.”라고 밝힙니다.",
          "약관의 범위: 이용약관(2026년 10월 28일 업데이트)은 서비스를 웹사이트, 서비스, 소프트웨어를 합친 것으로 정의하지만 계정과 구독이 있는 온라인 플랫폼을 중심으로 쓰여 있습니다.",
          "이미지에 대한 책임(약관 기준): 콘텐츠의 모든 소유권은 이용자에게 있으며, 지식재산권을 침해하거나 유해하거나 불쾌감을 주는 콘텐츠를 업로드해서는 안 됩니다. 성인용, 성적으로 노골적인 콘텐츠와 NSFW는 Upscayl Cloud에서 허용되지 않으며, 이미지와 프롬프트는 자동 시스템이 선별하고 개발사 팀이 검토할 수 있습니다. 약관은 또한 업로드와 처리가 항상 오류 없이 이루어지도록 개발사가 보장할 수 없다고 하며, 책임을 이전 12개월 동안 지불한 금액으로 제한합니다.",
          "준거법: 약관은 인도 법률의 적용을 받으며 분쟁은 European Arbitration Chamber 산하 International Commercial Arbitration Court의 규칙에 따라 뉴델리를 중재지로 하는 중재에 회부된다고 밝힙니다. 우편 주소는 제시되지 않습니다.",
          "이미지 품질: README에 따르면 모델은 세부 모습이 어떠할지 추측하므로 추가된 세부는 그럴듯할 뿐 원본 정보가 아닙니다. 정확성이 필요한 용도에 쓰기 전에 확대한 이미지를 확인하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Upscayl과 대안 비교",
        "content": [
          "README에 따르면 Real-ESRGAN은 Upscayl이 기반으로 삼는 모델 계열이며, chaiNNer와 LocalSR는 디렉터리에 있는 다른 이미지 확대 도구입니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 모델과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Upscayl",
            "플랫폼": "Windows·Mac·Linux",
            "가격 모델과 라이선스": "무료, AGPL-3.0",
            "주요 차이": "데스크톱 앱. Vulkan GPU 필요"
          },
          {
            "앱": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "플랫폼": "Windows·Mac·Linux",
            "가격 모델과 라이선스": "무료, BSD-3-Clause",
            "주요 차이": "명령줄·Python 업스케일러"
          },
          {
            "앱": "[chaiNNer](/ko/power-local-llm/chainner-review)",
            "플랫폼": "Mac·Windows·Linux",
            "가격 모델과 라이선스": "무료, GPL-3.0",
            "주요 차이": "이미지 단계를 잇는 노드 편집기"
          },
          {
            "앱": "[LocalSR](/ko/power-local-llm/localsr-review)",
            "플랫폼": "데스크톱·휴대폰",
            "가격 모델과 라이선스": "무료, AGPL-3.0",
            "주요 차이": "다양한 확대 네트워크. 베타"
          }
        ],
        "note": "제3자의 기능과 가격은 바뀔 수 있으므로 결정하기 전에 각 프로젝트를 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Upscayl은 누가 만드나요?",
            "a": "코드는 GitHub의 upscayl 조직에 공개되어 있고, 사이트 하단에는 “AI Corp”, README에는 개인 저자가 표시되어 있습니다. 약관은 인도 법률이 적용된다고 밝히며 우편 주소는 제시하지 않습니다."
          },
          {
            "q": "Upscayl은 로컬에서 실행되나요?",
            "a": "개발사에 따르면 데스크톱 앱은 그렇습니다. 다운로드 페이지는 모든 처리를 로컬 컴퓨터에서 수행하며 인터넷 연결이 필요 없다고 하고, README는 Real-ESRGAN과 Vulkan을 사용한다고 합니다. Upscayl Cloud는 별도의 호스팅 서비스입니다."
          },
          {
            "q": "Upscayl은 무료인가요?",
            "a": "개발사에 따르면 데스크톱 앱은 무료이고 GitHub 저장소는 AGPL-3.0입니다. Mac App Store 등록은 유료(한국 스토어 2026년 12월 24일 기준 ₩22,000)이며, Upscayl Cloud에는 무료 체험과 유료 요금제가 있습니다."
          },
          {
            "q": "그래픽 카드가 필요한가요?",
            "a": "README에 따르면 필요합니다. Vulkan을 지원하는 GPU를 요구하며 대부분의 내장 GPU나 CPU에서는 작동하지 않는다고 말합니다. 문서는 그래픽 카드 없는 Windows·Linux용 커뮤니티 우회 방법을 연결합니다."
          },
          {
            "q": "Upscayl은 아직 업데이트되나요?",
            "a": "공개된 최신 릴리스는 2024년 12월 25일의 2.15.0입니다. 메인 브랜치의 마지막 변경은 2026년 3월 27일이고, 가장 최근 푸시(2026년 12월 28일)는 upgrade-codebase라는 개발 브랜치로 갔습니다."
          },
          {
            "q": "내 이미지가 어딘가로 전송되나요?",
            "a": "개발사는 데스크톱 앱이 인터넷 연결 없이 내 컴퓨터에서 이미지를 처리한다고 밝힙니다. 개인정보 처리방침은 Upscayl Cloud를 다루며, 방침에 따르면 거기서는 이미지가 업로드되고 입력은 최대 1일, 출력은 180일 보관되며 이미지는 AI 모델 학습에 쓰이지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Vulkan을 지원하는 그래픽 카드가 있는 Windows·macOS·Linux 환경에서 개발사의 설명대로 Real-ESRGAN 계열 모델로 이미지를 한 장씩 또는 일괄 확대하고 싶다면 Upscayl은 써 볼 만한 합리적인 무료 선택지로 보입니다.",
          "유의할 점: Vulkan 지원 GPU가 필요하고, 최신 공개 릴리스는 2024년 12월 25일이며 개발은 별도 브랜치에서 이어집니다. Mac App Store 버전은 유료이고, 개인정보·약관 페이지는 Upscayl Cloud를 설명하며, 제3자 모델은 각자의 라이선스를 가지고, 추가되는 세부는 복원이 아니라 추측입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Upscayl 웹사이트](https://upscayl.org) — 기능, Cloud 배너, 하단 정보.",
          "[Upscayl 다운로드 페이지](https://upscayl.org/download) — 플랫폼, 로컬 처리와 무료에 관한 설명, FAQ 질문.",
          "[Upscayl 요금 페이지](https://upscayl.org/pricing) — Upscayl Cloud 요금제.",
          "[개인정보 처리방침](https://upscayl.org/privacy) — Upscayl Cloud의 데이터 처리, 2025년 8월 31일 업데이트.",
          "[이용약관](https://upscayl.org/terms) — 콘텐츠, 운영 정책, 책임, 준거법, 2026년 10월 28일 업데이트.",
          "[GitHub의 Upscayl](https://github.com/upscayl/upscayl) — README, AGPL-3.0 라이선스, 릴리스, 브랜치.",
          "[Upscayl 릴리스](https://github.com/upscayl/upscayl/releases) — 2024년 12월 25일의 2.15.0 버전.",
          "[호환성 목록](https://github.com/upscayl/upscayl/wiki/Compatibility-List) — 개발사 위키의 GPU 관련 설명.",
          "[upscayl-ncnn 백엔드](https://github.com/upscayl/upscayl-ncnn) — Real-ESRGAN 기반 NCNN 백엔드, AGPL-3.0.",
          "[Upscayl 문서](https://docs.upscayl.org) — 가이드, 문제 해결, 모델 변환 가이드.",
          "[Mac App Store의 Upscayl](https://apps.apple.com/us/app/upscayl/id6468265473) — 유료 등록과 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Real-ESRGAN 리뷰](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review) — Upscayl이 기반으로 삼는 업스케일러 계열.",
          "[chaiNNer 리뷰](/ko/power-local-llm/chainner-review) — 로컬 AI 확대 단계를 잇는 노드 편집기.",
          "[LocalSR 리뷰](/ko/power-local-llm/localsr-review) — 데스크톱과 휴대폰용 또 다른 무료 업스케일러.",
          "[로컬 LLM 이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지·영상 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
