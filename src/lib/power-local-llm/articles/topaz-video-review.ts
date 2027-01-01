// Topaz Video Review: video enhancement desktop app for Windows and Mac, GPU rendering plus optional cloud rendering (hybrid)
// Slug: topaz-video-review
// Facts read 2026-12-24 from topazlabs.com/topaz-video (product page and FAQ), topazlabs.com/pricing, docs.topazlabs.com (system requirements, cloud rendering), the Topaz Video 1.8.0 release post (community.topazlabs.com, 2026-12-11), the licence agreement (topazlabs.com/eula) and the privacy policy PDF (dated 2025-09-15). Not hands-on tested, no network capture.
// Stale-project warning is OFF (Topaz Video 1.8.0 posted 2026-12-11).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-en.webp",
    "title": "Topaz Video Review: AI Upscaling on Your Own GPU",
    "seoTitle": "Topaz Video Review: AI Upscaling on Your Own GPU",
    "intro": "Topaz Video is a desktop app for Windows and Mac that upscales and cleans up video with AI models. According to the maker, it renders on your own GPU and also offers credit-based cloud rendering. This review covers platforms, prices, and what stays on your computer or goes online.",
    "metaDescription": "Topaz Video upscales and denoises on your own GPU, per the maker. Setup steps, hardware needs, local and cloud models, plans from $299 a year.",
    "twitterDescription": "Topaz Video review: AI upscaling on your own GPU with unlimited local renders per the maker, optional cloud rendering and subscription plans.",
    "audience": "People who upscale, denoise or restore video on Windows or Mac and want to know which Topaz Video models render on their own GPU, which use cloud credits and what the plans cost.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "topaz video review",
      "topaz video ai",
      "topaz video pricing",
      "ai video upscaler",
      "topaz video cloud rendering"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Video runs AI upscaling, denoising and frame interpolation on your own GPU, with unlimited local rendering on desktop plans, according to the maker.** It is a subscription app for Windows and Mac that works standalone or as a plugin. Credit-based cloud rendering is optional, and some models are cloud-only.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Topaz Video render on my own computer?",
        "answer": "According to the maker, yes: its FAQ says it runs locally on your GPU and desktop plans include unlimited local rendering. Cloud rendering is a separate option that uses credits, and some models are cloud-only.",
        "bullets": [
          "Cloud rendering uploads the video to the maker's servers; the docs say finished renders stay on the server for up to 7 days.",
          "Personal costs $299 a year or $39 a month with an annual commitment; Pro costs $699 a year, per the maker's pricing page.",
          "The system requirements page says the app needs internet access after installation for activation, model downloads, updates and cloud rendering."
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
        "label": "Get Topaz Video",
        "anchor": "get-it"
      },
      {
        "label": "How to Get Started With Topaz Video",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Which Models Run on Your Computer",
        "anchor": "local-models"
      },
      {
        "label": "Plans and Prices",
        "anchor": "plans"
      },
      {
        "label": "GPU, Cloud and Limits",
        "anchor": "privacy"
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
            "text": "Topaz Video is a video enhancement app that, according to its maker, renders on your own GPU and also offers credit-based cloud rendering."
          },
          {
            "type": "plain-terms",
            "text": "You load a video, pick an enhancement model and render it on your own GPU, or send it to the maker's cloud servers and pay with credits."
          }
        ],
        "items": [
          "Hybrid, according to the maker: rendering on your own GPU, plus credit-based cloud rendering; some models are cloud-only.",
          "Platforms: Windows 10 and 11, and Macs with an M-series chip, per the system requirements page.",
          "Latest version read: 1.8.0, posted on 11 December 2026; earlier releases carried the name Topaz Video AI.",
          "Prices: subscriptions only; Personal $299 a year, Pro $699 a year, per the pricing page.",
          "Source code: closed source, licensed under the maker's licence agreement."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Topaz Video. This review is based on the maker's website, documentation, release post and legal pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Topaz Video",
        "content": [
          "**Topaz Video is a subscription desktop app; the maker's product page links the download and the plans.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "Item": "System requirements",
            "Link": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "Item": "Cloud rendering docs",
            "Link": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "Item": "Release notes (1.8.0)",
            "Link": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "Item": "Licence agreement",
            "Link": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "Item": "Privacy policy (PDF)",
            "Link": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "According to the release post, Windows uses an MSI installer and Mac a PKG installer. Requirements per the maker's docs: macOS 13 or later on an M-series Mac, or Windows 10 or later; see the requirements section for memory and GPU figures."
      },
      "setup": {
        "id": "setup",
        "title": "How to Get Started With Topaz Video",
        "content": [
          "**The steps follow the maker's quick start guide.**"
        ],
        "numberedItems": [
          "Compare your computer with the [system requirements](https://docs.topazlabs.com/topaz-video/system-requirements).",
          "Download the installer from your Topaz Labs account and install it on the startup disk, not an external drive.",
          "Activate with the email account you used to buy it; installing, activating and updating need internet.",
          "In the Neuroserver Model Manager, choose which models to download; greyed-out models exceed your hardware or plan.",
          "Import a video by drag and drop or with Ctrl+I (Windows) or Cmd+I (Mac).",
          "Start from a preset or from scratch, set output resolution and video type, then pick a model; the guide suggests Proteus first.",
          "Render a preview (up to 30 seconds), then export with your chosen encoder and container."
        ],
        "note": "Source: [quick start guide](https://docs.topazlabs.com/topaz-video/quick-start), read 1 January 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Topaz Video"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Topaz Video": "1.8.0"
          },
          {
            "Attribute": "Last updated",
            "Topaz Video": "11 December 2026 (release post)"
          },
          {
            "Attribute": "Licence",
            "Topaz Video": "Commercial, closed source"
          },
          {
            "Attribute": "Platform",
            "Topaz Video": "Windows, Mac (M-series)"
          },
          {
            "Attribute": "Processing",
            "Topaz Video": "GPU and cloud rendering (hybrid, per the maker)"
          },
          {
            "Attribute": "Price",
            "Topaz Video": "Personal $299/yr; Pro $699/yr"
          },
          {
            "Attribute": "Maker",
            "Topaz Video": "Topaz Labs LLC (United States)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "What Topaz Video Does",
        "content": [
          "**Topaz Video enhances existing footage: the product page lists denoising low-light footage, upscaling archival video to 4K, restoring focus and adding frames for smoother motion.** The maker calls it \"professional, AI-powered video enhancement software\" and says it runs standalone or as a plugin; the page shows After Effects and DaVinci Resolve integrations and lists an Adobe Premiere panel.",
          "The release post names the Starlight, Astra and Hyperion models. Version 1.8.0 added Starlight Fast 3 for rendering on Nvidia and Mac, made Starlight Sharp and HQ available for local rendering to all subscribers, and introduced Starlight Precise 2.7 as cloud-only for now.",
          "According to the release post, local Starlight renders cannot be combined with extra enhancements or filters, and filters that work with Starlight and Astra are cloud-only. Topaz Photo and Topaz Gigapixel are separate products from the same maker."
        ]
      },
      "details": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**The maker's system requirements page lists macOS 13 or Windows 10 as the minimum and says very few processes run at usable speed on an integrated GPU.** The Starlight models need more memory, and some are not available for local rendering on every system."
        ],
        "columns": [
          "Platform",
          "Minimum",
          "Recommended"
        ],
        "rows": [
          {
            "Platform": "macOS",
            "Minimum": "macOS 13, M-series, 16 GB RAM, 45 GB disk",
            "Recommended": "macOS 26, M-series Pro/Max/Ultra, 32 GB+, 60 GB"
          },
          {
            "Platform": "Windows",
            "Minimum": "Windows 10, 16 GB RAM, 6 GB VRAM GPU, 45 GB disk",
            "Recommended": "Windows 11, 32 GB+ RAM, 8 GB+ VRAM, 60 GB disk"
          },
          {
            "Platform": "Starlight Mini (Windows)",
            "Minimum": "NVIDIA 10 GB or AMD 20 GB VRAM, 32 GB RAM",
            "Recommended": "16 GB VRAM or more (NVIDIA)"
          },
          {
            "Platform": "Starlight Fast 3 (Mac)",
            "Minimum": "macOS 15, 16 GB",
            "Recommended": "24 GB"
          },
          {
            "Platform": "Starlight Fast 3 (Nvidia)",
            "Minimum": "12 GB VRAM, 32 GB RAM",
            "Recommended": "16 GB VRAM, 32 GB RAM"
          }
        ],
        "note": "The release post says Starlight Fast 3 renders locally on Nvidia and Mac only (AMD marked coming soon) and flags a known issue that blocks 12 GB Nvidia cards. The requirements page lists Starlight Sharp and HQ as cloud rendering only on Mac. Snapdragon processors, virtual machines and external GPUs are not supported."
      },
      "localModels": {
        "id": "local-models",
        "title": "Which Models Run on Your Computer",
        "items": [
          "**Local rendering:** the maker says desktop plans include unlimited local rendering on your GPU.",
          "**Cloud only:** Astra 2 and Starlight Precise 2.7, per the product page.",
          "**Starlight Sharp and HQ:** local for all subscribers since 1.8.0, but not yet on Macs (Sharp also not on AMD GPUs), per the system requirements page.",
          "**Starlight Fast 3:** local on Nvidia and Mac; AMD is marked as coming soon in the release post.",
          "**Extra filters:** local Starlight renders cannot be combined with other enhancements or filters."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Plans and Prices",
        "content": [
          "**According to the maker's pricing page, Topaz Video is sold as a subscription: Personal costs $299 a year and Pro $699 a year, with monthly options.** Prices were read on 24 December 2026 and are billed in US dollars; the page lists no perpetual licence."
        ],
        "columns": [
          "Plan",
          "Price",
          "Includes"
        ],
        "rows": [
          {
            "Plan": "Personal, monthly",
            "Price": "$59 a month",
            "Includes": "Limited commercial use; 25 monthly cloud credits"
          },
          {
            "Plan": "Personal, annual commitment",
            "Price": "$39 a month",
            "Includes": "Same plan, annual commitment"
          },
          {
            "Plan": "Personal, yearly",
            "Price": "$299 a year",
            "Includes": "Same plan, billed once a year"
          },
          {
            "Plan": "Pro, annual commitment",
            "Price": "$74 a month",
            "Includes": "Full commercial use; 100 monthly cloud credits"
          },
          {
            "Plan": "Pro, yearly",
            "Price": "$699 a year",
            "Includes": "Same plan, billed once a year"
          }
        ],
        "note": "According to the maker, \"limited commercial use\" covers personal and commercial use for organisations under $1M USD annual revenue; the licence agreement says employees of larger organisations need the Pro licence. The product page says monthly credits expire at the end of each month, extra credits can be bought separately, and the Topaz Studio bundle with other apps is priced separately."
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU, Cloud and Limits",
        "content": [
          "**Rendering on your GPU keeps files on your computer; cloud rendering uploads them, according to the maker.**"
        ],
        "items": [
          "The FAQ says Topaz Video \"runs locally on your GPU\", and the product page says of local rendering: \"Your files never leave your computer.\"",
          "Cloud rendering processes the video on the maker's rendering servers; the docs show a queue status for uploading the video to the cloud and say finished renders stay on the server for up to 7 days.",
          "Cloud jobs use credits; the cost depends on resolution, frame rate, video length and model, according to the docs.",
          "Cloud-only models carry a cloud symbol in the app; the product page names Astra 2 and Starlight Precise 2.7, and the system requirements page lists Starlight Sharp and HQ as cloud rendering only on Mac.",
          "The system requirements page says the app needs internet access after installation for activation, model downloads, updates and cloud rendering; it does not say whether local rendering works without a connection.",
          "The maker's privacy policy PDF (dated 15 September 2025) says Topaz Labs will not use your media content, including images and videos, to train its AI models without your prior consent, and allows de-identified, aggregated or synthetic data derived from it to improve its algorithms.",
          "Before you send footage of other people or client material to cloud rendering, check the maker's privacy policy and your own obligations; this is not legal advice."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Old footage to 4K.** The product page names upscaling archival video as a use.",
          "**Smoother or slow motion.** Frame interpolation adds frames between existing ones.",
          "**Inside an editor.** Run it as a plugin; the product page shows After Effects and DaVinci Resolve.",
          "**Long videos on a weak laptop.** The docs suggest cloud rendering for videos of 30 minutes or longer; it costs credits and uploads the file."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Installing to an external drive.** The guide says the app needs to be on the startup disk.",
          "**Moving the models or project folders.** The troubleshooting page says this can cause missing models and export errors.",
          "**Stacking filters.** The guide recommends no more than two per file for faster performance.",
          "**Running out of memory.** Close other apps, process fewer files or filters, or lower memory usage in Preferences.",
          "**Blocked model downloads.** Check whether a VPN, proxy, firewall or antivirus blocks the app.",
          "**Forgetting cloud downloads.** Finished cloud renders are removed after 7 days."
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video vs. Alternatives",
        "content": [
          "These upscalers are also in the directory; only LocalSR also handles video."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Topaz Video",
            "Pick it when": "You enhance video on Windows or Mac and accept a subscription",
            "Price": "Subscription"
          },
          {
            "Tool": "[LocalSR](/power-local-llm/localsr-review)",
            "Pick it when": "You want an open-source image and video upscaler",
            "Price": "See review"
          },
          {
            "Tool": "[Upscayl](/power-local-llm/upscayl-review)",
            "Pick it when": "You want an open-source image upscaler for the desktop",
            "Price": "See review"
          },
          {
            "Tool": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Pick it when": "You want a command-line image upscaler",
            "Price": "See review"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Topaz Video run on my own computer?",
            "a": "According to the maker, yes: its FAQ says it runs locally on your GPU and desktop plans include unlimited local rendering. Some models are cloud-only, and cloud rendering uses credits."
          },
          {
            "q": "Does Topaz Video work offline?",
            "a": "The maker's system requirements page says the app needs internet access after installation for activation, model downloads, updates and cloud rendering. It does not say whether local rendering works without a connection."
          },
          {
            "q": "How much does Topaz Video cost?",
            "a": "According to the maker's pricing page, Personal costs $299 a year, $39 a month with an annual commitment or $59 a month; Pro costs $699 a year or $74 a month with an annual commitment. All listed options are subscriptions."
          },
          {
            "q": "Is Topaz Video open source?",
            "a": "No. The maker's licence agreement says its services are provided under licence, not sold, and the app is closed source."
          },
          {
            "q": "Was Topaz Video called Topaz Video AI?",
            "a": "The maker's release posts show the earlier name Topaz Video AI (versions 7.x) before Topaz Video 1.x. Older documentation sits under a separate Video AI legacy section."
          },
          {
            "q": "What computer does it need?",
            "a": "According to the maker's docs, the minimum is 16 GB RAM with macOS 13 on an M-series Mac, or Windows 10 with a dedicated GPU with 6 GB VRAM. The Starlight models need more memory."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Topaz Video suits people who enhance or upscale video on Windows or Mac and want, according to the maker, rendering on their own GPU with optional cloud rendering.",
          "The reservations: subscription-only pricing, cloud-only models that use credits and upload the video, a higher hardware floor for the Starlight models, and closed source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Topaz Video product page](https://www.topazlabs.com/topaz-video) — description, FAQ, local and cloud rendering, credits.",
          "[Pricing](https://www.topazlabs.com/pricing) — plans and prices.",
          "[System requirements](https://docs.topazlabs.com/topaz-video/system-requirements) — operating systems, memory, GPU, Starlight requirements.",
          "[Cloud rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering) — credits, uploads, retention of renders.",
          "[Topaz Video 1.8.0 release post](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — version, date, models, installers.",
          "[Licence agreement](https://topazlabs.com/eula) — licence terms, company address and governing law.",
          "[Privacy policy (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — media content and AI training."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Images and Video Compared](/power-local-llm/local-llm-images-video-compared) — image and video tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://www.topazlabs.com/topaz-video",
    "nugget": {
      "angle": "AI upscaling on your own GPU with unlimited local rendering",
      "fact": "The product page says Topaz Video runs locally on your GPU and desktop plans include unlimited local rendering.",
      "sourceUrl": "https://www.topazlabs.com/topaz-video",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-de.webp",
    "title": "Topaz Video Review: KI-Upscaling auf der eigenen GPU",
    "seoTitle": "Topaz Video Review: KI-Upscaling auf der eigenen GPU",
    "intro": "Topaz Video ist eine Desktop-App für Windows und Mac, die Videos mit KI-Modellen hochskaliert und aufbereitet. Laut Hersteller rendert sie auf Ihrer eigenen GPU und bietet zusätzlich Cloud-Rendering gegen Credits. Diese Rezension behandelt Plattformen, Preise und was auf Ihrem Rechner bleibt oder online geht.",
    "metaDescription": "Topaz Video skaliert und entrauscht laut Hersteller auf der eigenen GPU. Einrichtung, Hardware, lokale und Cloud-Modelle, Tarife ab 299 US-Dollar.",
    "twitterDescription": "Topaz Video Review: KI-Upscaling auf der eigenen GPU mit laut Hersteller unbegrenztem lokalem Rendering, optionaler Cloud und Abo.",
    "audience": "Menschen, die unter Windows oder Mac Videos hochskalieren, entrauschen oder restaurieren und wissen wollen, welche Topaz-Video-Modelle auf der eigenen GPU rendern, welche Cloud-Credits brauchen und was die Tarife kosten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "topaz video test",
      "topaz video ai",
      "topaz video preis",
      "ki video upscaler",
      "topaz video cloud rendering"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Video führt KI-Upscaling, Entrauschen und Zwischenbildberechnung auf Ihrer eigenen GPU aus; laut Hersteller ist lokales Rendering in Desktop-Tarifen unbegrenzt.** Die Abo-App für Windows und Mac läuft eigenständig oder als Plugin. Cloud-Rendering gegen Credits ist optional, einige Modelle gibt es nur in der Cloud.",
    "quickAnswerTop": {
      "de": {
        "question": "Rendert Topaz Video auf meinem eigenen Rechner?",
        "answer": "Laut Hersteller ja: Die FAQ besagt, dass die App lokal auf Ihrer GPU läuft, und Desktop-Tarife enthalten unbegrenztes lokales Rendering. Cloud-Rendering ist eine separate Option, die Credits verbraucht, und einige Modelle gibt es nur in der Cloud.",
        "bullets": [
          "Beim Cloud-Rendering wird das Video auf die Server des Herstellers hochgeladen; laut Dokumentation bleiben fertige Renderings bis zu 7 Tage auf dem Server.",
          "Personal kostet 299 $ pro Jahr oder 39 $ pro Monat mit Jahresbindung; Pro kostet 699 $ pro Jahr, laut Preisseite des Herstellers.",
          "Laut Seite zu den Systemanforderungen braucht die App nach der Installation Internet für Aktivierung, Modell-Downloads, Updates und Cloud-Rendering."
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
        "label": "Topaz Video bekommen",
        "anchor": "get-it"
      },
      {
        "label": "So starten Sie mit Topaz Video",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Welche Modelle auf Ihrem Rechner laufen",
        "anchor": "local-models"
      },
      {
        "label": "Tarife und Preise",
        "anchor": "plans"
      },
      {
        "label": "GPU, Cloud und Grenzen",
        "anchor": "privacy"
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
            "text": "Topaz Video ist eine Videoverbesserungs-App, die laut Hersteller auf Ihrer eigenen GPU rendert und zusätzlich Cloud-Rendering gegen Credits bietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden ein Video, wählen ein Verbesserungsmodell und rendern es auf Ihrer eigenen GPU oder schicken es gegen Credits an die Cloud-Server des Herstellers."
          }
        ],
        "items": [
          "Hybrid laut Hersteller: Rendering auf Ihrer eigenen GPU plus Cloud-Rendering gegen Credits; einige Modelle gibt es nur in der Cloud.",
          "Plattformen: Windows 10 und 11 sowie Macs mit M-Chip, laut Seite zu den Systemanforderungen.",
          "Gelesene aktuelle Version: 1.8.0, veröffentlicht am 11. Dezember 2026; frühere Versionen hießen Topaz Video AI.",
          "Preise: nur Abos; Personal 299 $ pro Jahr, Pro 699 $ pro Jahr, laut Preisseite.",
          "Quellcode: Closed Source, lizenziert nach dem Lizenzvertrag des Herstellers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Topaz Video nicht selbst getestet. Diese Rezension beruht auf Website, Dokumentation, Release-Beitrag und Rechtstexten des Herstellers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Topaz Video bekommen",
        "content": [
          "**Topaz Video ist eine Desktop-App im Abo; die Produktseite des Herstellers verlinkt Download und Tarife.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "Angebot": "Tarife und Preise",
            "Link": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "Angebot": "Systemanforderungen",
            "Link": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "Angebot": "Doku zum Cloud-Rendering",
            "Link": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "Angebot": "Versionshinweise (1.8.0)",
            "Link": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "Angebot": "Lizenzvertrag",
            "Link": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "Angebot": "Datenschutzerklärung (PDF)",
            "Link": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "Laut Release-Beitrag nutzt Windows einen MSI-Installer und der Mac einen PKG-Installer. Voraussetzungen laut Doku des Herstellers: macOS 13 oder neuer auf einem Mac mit M-Chip oder Windows 10 oder neuer; Arbeitsspeicher und GPU stehen im Abschnitt Anforderungen."
      },
      "setup": {
        "id": "setup",
        "title": "So starten Sie mit Topaz Video",
        "content": [
          "**Die Schritte folgen der Kurzanleitung des Herstellers.**"
        ],
        "numberedItems": [
          "Vergleichen Sie Ihren Rechner mit den [Systemanforderungen](https://docs.topazlabs.com/topaz-video/system-requirements).",
          "Installer aus dem Topaz-Labs-Konto laden und auf dem Systemlaufwerk installieren, nicht auf einer externen Festplatte.",
          "Mit dem E-Mail-Konto des Kaufs aktivieren; Installation, Aktivierung und Updates brauchen Internet.",
          "Im Neuroserver Model Manager die Modelle zum Download wählen; ausgegraute übersteigen Hardware oder Tarif.",
          "Video per Drag-and-drop oder mit Strg+I (Windows) bzw. Cmd+I (Mac) importieren.",
          "Mit Preset oder von Grund auf starten, Ausgabeauflösung und Videotyp setzen, Modell wählen; die Anleitung empfiehlt zuerst Proteus.",
          "Vorschau rendern (bis 30 Sekunden), dann mit gewähltem Encoder und Container exportieren."
        ],
        "note": "Quelle: [Kurzanleitung](https://docs.topazlabs.com/topaz-video/quick-start), gelesen am 1. Januar 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Topaz Video"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Topaz Video": "1.8.0"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Topaz Video": "11. Dezember 2026 (Release-Beitrag)"
          },
          {
            "Merkmal": "Lizenz",
            "Topaz Video": "Kommerziell, Closed Source"
          },
          {
            "Merkmal": "Plattform",
            "Topaz Video": "Windows, Mac (M-Chip)"
          },
          {
            "Merkmal": "Verarbeitung",
            "Topaz Video": "GPU- und Cloud-Rendering (hybrid, laut Hersteller)"
          },
          {
            "Merkmal": "Preis",
            "Topaz Video": "Personal 299 $/Jahr; Pro 699 $/Jahr"
          },
          {
            "Merkmal": "Hersteller",
            "Topaz Video": "Topaz Labs LLC (USA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "Was Topaz Video kann",
        "content": [
          "**Topaz Video verbessert vorhandenes Videomaterial: Die Produktseite nennt Entrauschen von Low-Light-Aufnahmen, Hochskalieren von Archivvideos auf 4K, Schärfe wiederherstellen und Zwischenbilder für flüssigere Bewegung.** Der Hersteller nennt es „professional, AI-powered video enhancement software“ und sagt, es laufe eigenständig oder als Plugin; die Seite zeigt Integrationen für After Effects und DaVinci Resolve und nennt ein Adobe-Premiere-Panel.",
          "Der Release-Beitrag nennt die Modelle Starlight, Astra und Hyperion. Version 1.8.0 brachte Starlight Fast 3 für Rendering auf Nvidia und Mac, machte Starlight Sharp und HQ für lokales Rendering für alle Abonnenten verfügbar und führte Starlight Precise 2.7 vorerst nur in der Cloud ein.",
          "Laut Release-Beitrag lassen sich lokale Starlight-Renderings nicht mit weiteren Verbesserungen oder Filtern kombinieren, und Filter, die mit Starlight und Astra funktionieren, gibt es nur in der Cloud. Topaz Photo und Topaz Gigapixel sind eigene Produkte desselben Herstellers."
        ]
      },
      "details": {
        "id": "requirements",
        "title": "Anforderungen",
        "content": [
          "**Die Seite des Herstellers zu den Systemanforderungen nennt macOS 13 oder Windows 10 als Minimum und sagt, dass auf einer integrierten GPU nur sehr wenige Prozesse in brauchbarer Geschwindigkeit laufen.** Die Starlight-Modelle brauchen mehr Speicher, und einige stehen nicht auf jedem System für lokales Rendering bereit."
        ],
        "columns": [
          "Plattform",
          "Minimum",
          "Empfohlen"
        ],
        "rows": [
          {
            "Plattform": "macOS",
            "Minimum": "macOS 13, M-Chip, 16 GB RAM, 45 GB Speicher",
            "Empfohlen": "macOS 26, M-Pro/Max/Ultra, 32 GB+, 60 GB"
          },
          {
            "Plattform": "Windows",
            "Minimum": "Windows 10, 16 GB RAM, GPU mit 6 GB VRAM, 45 GB",
            "Empfohlen": "Windows 11, 32 GB+ RAM, 8 GB+ VRAM, 60 GB"
          },
          {
            "Plattform": "Starlight Mini (Windows)",
            "Minimum": "NVIDIA 10 GB oder AMD 20 GB VRAM, 32 GB RAM",
            "Empfohlen": "16 GB VRAM oder mehr (NVIDIA)"
          },
          {
            "Plattform": "Starlight Fast 3 (Mac)",
            "Minimum": "macOS 15, 16 GB",
            "Empfohlen": "24 GB"
          },
          {
            "Plattform": "Starlight Fast 3 (Nvidia)",
            "Minimum": "12 GB VRAM, 32 GB RAM",
            "Empfohlen": "16 GB VRAM, 32 GB RAM"
          }
        ],
        "note": "Laut Release-Beitrag rendert Starlight Fast 3 lokal nur auf Nvidia und Mac (AMD: „coming soon“) und hat ein bekanntes Problem, das 12-GB-Nvidia-Karten blockiert. Die Anforderungsseite führt Starlight Sharp und HQ auf dem Mac nur als Cloud-Rendering. Snapdragon-Prozessoren, virtuelle Maschinen und externe GPUs werden nicht unterstützt."
      },
      "localModels": {
        "id": "local-models",
        "title": "Welche Modelle auf Ihrem Rechner laufen",
        "items": [
          "**Lokales Rendering:** Laut Hersteller enthalten Desktop-Tarife unbegrenztes lokales Rendering auf Ihrer GPU.",
          "**Nur Cloud:** Astra 2 und Starlight Precise 2.7, laut Produktseite.",
          "**Starlight Sharp und HQ:** seit 1.8.0 für alle Abonnenten lokal, laut Systemanforderungen aber noch nicht auf Macs (Sharp auch nicht auf AMD-GPUs).",
          "**Starlight Fast 3:** lokal auf Nvidia und Mac; AMD ist im Release-Beitrag als „bald“ markiert.",
          "**Zusätzliche Filter:** Lokale Starlight-Renderings lassen sich nicht mit anderen Verbesserungen oder Filtern kombinieren."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Tarife und Preise",
        "content": [
          "**Laut Preisseite des Herstellers wird Topaz Video im Abo verkauft: Personal kostet 299 $ pro Jahr, Pro 699 $ pro Jahr, dazu gibt es Monatsoptionen.** Die Preise wurden am 24. Dezember 2026 gelesen und werden in US-Dollar abgerechnet; die Seite nennt keine unbefristete Lizenz."
        ],
        "columns": [
          "Tarif",
          "Preis",
          "Enthält"
        ],
        "rows": [
          {
            "Tarif": "Personal, monatlich",
            "Preis": "59 $ pro Monat",
            "Enthält": "Eingeschränkte kommerzielle Nutzung; 25 Cloud-Credits/Monat"
          },
          {
            "Tarif": "Personal, Jahresbindung",
            "Preis": "39 $ pro Monat",
            "Enthält": "Gleicher Tarif, mit Jahresbindung"
          },
          {
            "Tarif": "Personal, jährlich",
            "Preis": "299 $ pro Jahr",
            "Enthält": "Gleicher Tarif, einmal jährlich abgerechnet"
          },
          {
            "Tarif": "Pro, Jahresbindung",
            "Preis": "74 $ pro Monat",
            "Enthält": "Volle kommerzielle Nutzung; 100 Cloud-Credits/Monat"
          },
          {
            "Tarif": "Pro, jährlich",
            "Preis": "699 $ pro Jahr",
            "Enthält": "Gleicher Tarif, einmal jährlich abgerechnet"
          }
        ],
        "note": "Laut Hersteller umfasst „Limited commercial use“ private und kommerzielle Nutzung für Organisationen mit unter 1 Mio. US-Dollar Jahresumsatz; laut Lizenzvertrag brauchen Beschäftigte größerer Organisationen die Pro-Lizenz. Die Produktseite sagt, monatliche Credits verfallen am Monatsende, zusätzliche Credits lassen sich separat kaufen, und das Topaz-Studio-Paket mit weiteren Apps wird getrennt bepreist."
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU, Cloud und Grenzen",
        "content": [
          "**Rendering auf Ihrer GPU hält Dateien laut Hersteller auf Ihrem Rechner; Cloud-Rendering lädt sie hoch.**"
        ],
        "items": [
          "Die FAQ sagt, Topaz Video „runs locally on your GPU“, und die Produktseite sagt zum lokalen Rendering: „Your files never leave your computer.“",
          "Cloud-Rendering verarbeitet das Video auf den Render-Servern des Herstellers; die Doku zeigt einen Warteschlangenstatus fürs Hochladen des Videos in die Cloud und nennt bis zu 7 Tage Aufbewahrung fertiger Renderings auf dem Server.",
          "Cloud-Jobs verbrauchen Credits; die Kosten hängen laut Doku von Auflösung, Bildrate, Videolänge und Modell ab.",
          "Cloud-only-Modelle tragen in der App ein Wolkensymbol; die Produktseite nennt Astra 2 und Starlight Precise 2.7, und die Anforderungsseite führt Starlight Sharp und HQ auf dem Mac nur als Cloud-Rendering.",
          "Laut Anforderungsseite braucht die App nach der Installation Internet für Aktivierung, Modell-Downloads, Updates und Cloud-Rendering; ob lokales Rendering ohne Verbindung funktioniert, sagt sie nicht.",
          "Laut PDF der Datenschutzerklärung des Herstellers (Stand 15. September 2025) nutzt Topaz Labs Ihre Medieninhalte, auch Bilder und Videos, nicht ohne Ihre vorherige Zustimmung zum Training seiner KI-Modelle, erlaubt aber abgeleitete, de-identifizierte, aggregierte oder synthetische Daten zur Verbesserung seiner Algorithmen.",
          "Bevor Sie Aufnahmen anderer Personen oder Kundenmaterial ins Cloud-Rendering schicken, prüfen Sie die Datenschutzerklärung des Herstellers und Ihre eigenen Pflichten; das ist keine Rechtsberatung."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Altes Material auf 4K.** Die Produktseite nennt das Hochskalieren von Archivvideos.",
          "**Flüssigere Bewegung oder Zeitlupe.** Die Zwischenbildberechnung fügt Bilder ein.",
          "**Im Schnittprogramm.** Als Plugin nutzbar; die Produktseite zeigt After Effects und DaVinci Resolve.",
          "**Lange Videos auf schwachem Laptop.** Die Dokumentation empfiehlt Cloud-Rendering ab etwa 30 Minuten; es kostet Credits und lädt die Datei hoch."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Installation auf externer Festplatte.** Laut Anleitung muss die App auf dem Systemlaufwerk liegen.",
          "**Modell- oder Projektordner verschieben.** Laut Fehlerbehebung kann das fehlende Modelle und Exportfehler verursachen.",
          "**Zu viele Filter.** Die Anleitung empfiehlt höchstens zwei pro Datei für mehr Tempo.",
          "**Zu wenig Speicher.** Andere Apps schließen, weniger Dateien oder Filter verarbeiten oder die Speichernutzung in den Einstellungen senken.",
          "**Blockierte Modell-Downloads.** Prüfen, ob VPN, Proxy, Firewall oder Virenschutz die App blockieren.",
          "**Cloud-Ergebnisse nicht laden.** Fertige Cloud-Renderings werden nach 7 Tagen entfernt."
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video im Vergleich",
        "content": [
          "Diese Upscaler stehen ebenfalls im Verzeichnis; nur LocalSR verarbeitet auch Video."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Topaz Video",
            "Wählen, wenn": "Sie unter Windows oder Mac Videos verbessern und ein Abo akzeptieren",
            "Preis": "Abo"
          },
          {
            "Tool": "[LocalSR](/de/power-local-llm/localsr-review)",
            "Wählen, wenn": "Sie einen quelloffenen Bild- und Video-Upscaler wollen",
            "Preis": "Siehe Rezension"
          },
          {
            "Tool": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Wählen, wenn": "Sie einen quelloffenen Bild-Upscaler für den Desktop wollen",
            "Preis": "Siehe Rezension"
          },
          {
            "Tool": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Wählen, wenn": "Sie einen Bild-Upscaler für die Kommandozeile wollen",
            "Preis": "Siehe Rezension"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Läuft Topaz Video auf meinem eigenen Rechner?",
            "a": "Laut Hersteller ja: Die FAQ besagt, dass die App lokal auf Ihrer GPU läuft, und Desktop-Tarife enthalten unbegrenztes lokales Rendering. Einige Modelle gibt es nur in der Cloud, und Cloud-Rendering verbraucht Credits."
          },
          {
            "q": "Funktioniert Topaz Video offline?",
            "a": "Laut Seite des Herstellers zu den Systemanforderungen braucht die App nach der Installation Internet für Aktivierung, Modell-Downloads, Updates und Cloud-Rendering. Ob lokales Rendering ohne Verbindung funktioniert, sagt sie nicht."
          },
          {
            "q": "Was kostet Topaz Video?",
            "a": "Laut Preisseite des Herstellers kostet Personal 299 $ pro Jahr, 39 $ pro Monat mit Jahresbindung oder 59 $ pro Monat; Pro kostet 699 $ pro Jahr oder 74 $ pro Monat mit Jahresbindung. Alle aufgeführten Optionen sind Abos."
          },
          {
            "q": "Ist Topaz Video quelloffen?",
            "a": "Nein. Laut Lizenzvertrag des Herstellers werden die Dienste unter Lizenz bereitgestellt und nicht verkauft; die App ist Closed Source."
          },
          {
            "q": "Hieß Topaz Video früher Topaz Video AI?",
            "a": "Die Release-Beiträge des Herstellers zeigen den früheren Namen Topaz Video AI (Versionen 7.x) vor Topaz Video 1.x. Ältere Dokumentation liegt in einem separaten Legacy-Bereich zu Video AI."
          },
          {
            "q": "Welchen Rechner braucht die App?",
            "a": "Laut Doku des Herstellers sind mindestens 16 GB RAM mit macOS 13 auf einem Mac mit M-Chip oder Windows 10 mit dedizierter GPU mit 6 GB VRAM nötig. Die Starlight-Modelle brauchen mehr Speicher."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Topaz Video eignet sich für Menschen, die unter Windows oder Mac Videos verbessern oder hochskalieren und laut Hersteller auf der eigenen GPU rendern möchten, mit optionalem Cloud-Rendering.",
          "Die Vorbehalte: reine Abo-Preise, Cloud-only-Modelle, die Credits verbrauchen und das Video hochladen, höhere Hardware-Anforderungen für die Starlight-Modelle und Closed Source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Topaz-Video-Produktseite](https://www.topazlabs.com/topaz-video) — Beschreibung, FAQ, lokales und Cloud-Rendering, Credits.",
          "[Preise](https://www.topazlabs.com/pricing) — Tarife und Preise.",
          "[Systemanforderungen](https://docs.topazlabs.com/topaz-video/system-requirements) — Betriebssysteme, Speicher, GPU, Starlight-Anforderungen.",
          "[Cloud-Rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering) — Credits, Uploads, Aufbewahrung der Renderings.",
          "[Release-Beitrag zu Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — Version, Datum, Modelle, Installer.",
          "[Lizenzvertrag](https://topazlabs.com/eula) — Lizenzbedingungen, Firmenadresse und anwendbares Recht.",
          "[Datenschutzerklärung (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — Medieninhalte und KI-Training."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale LLMs für Bild und Video im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — Bild- und Video-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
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
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-es.webp",
    "title": "Topaz Video Review: escalado con IA en tu propia GPU",
    "seoTitle": "Topaz Video Review: escalado con IA en tu propia GPU",
    "intro": "Topaz Video es una app de escritorio para Windows y Mac que escala y limpia vídeo con modelos de IA. Según el fabricante, renderiza en tu propia GPU y también ofrece renderizado en la nube por créditos. Esta reseña cubre plataformas, precios y qué se queda en tu equipo o va a internet.",
    "metaDescription": "Topaz Video escala y limpia vídeo en tu propia GPU, según el fabricante. Instalación, requisitos, modelos locales y en la nube, desde 299 dólares.",
    "twitterDescription": "Topaz Video Review: escalado con IA en tu GPU con renderizado local ilimitado según el fabricante, nube opcional y suscripción.",
    "audience": "Personas que escalan, limpian de ruido o restauran vídeo en Windows o Mac y quieren saber qué modelos de Topaz Video renderizan en su propia GPU, cuáles usan créditos en la nube y cuánto cuestan los planes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "reseña topaz video",
      "topaz video ai",
      "precio topaz video",
      "escalador de vídeo con ia",
      "topaz video renderizado en la nube"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Video ejecuta escalado, reducción de ruido e interpolación de fotogramas con IA en tu propia GPU; según el fabricante, el renderizado local es ilimitado en los planes de escritorio.** Es una app por suscripción para Windows y Mac que funciona sola o como plugin. La nube con créditos es opcional y algunos modelos son solo de nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Topaz Video renderiza en mi propio equipo?",
        "answer": "Según el fabricante, sí: su FAQ dice que se ejecuta localmente en tu GPU y los planes de escritorio incluyen renderizado local ilimitado. El renderizado en la nube es una opción aparte que usa créditos, y algunos modelos son solo de nube.",
        "bullets": [
          "El renderizado en la nube sube el vídeo a los servidores del fabricante; la documentación dice que los renders terminados permanecen en el servidor hasta 7 días.",
          "Personal cuesta 299 $ al año o 39 $ al mes con compromiso anual; Pro cuesta 699 $ al año, según la página de precios del fabricante.",
          "La página de requisitos del sistema dice que la app necesita internet tras la instalación para activación, descarga de modelos, actualizaciones y renderizado en la nube."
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
        "label": "Conseguir Topaz Video",
        "anchor": "get-it"
      },
      {
        "label": "Cómo empezar con Topaz Video",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Qué modelos se ejecutan en tu equipo",
        "anchor": "local-models"
      },
      {
        "label": "Planes y precios",
        "anchor": "plans"
      },
      {
        "label": "GPU, nube y límites",
        "anchor": "privacy"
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
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "Topaz Video es una app de mejora de vídeo que, según su fabricante, renderiza en tu propia GPU y también ofrece renderizado en la nube por créditos."
          },
          {
            "type": "plain-terms",
            "text": "Cargas un vídeo, eliges un modelo de mejora y lo renderizas en tu propia GPU, o lo envías a los servidores del fabricante y pagas con créditos."
          }
        ],
        "items": [
          "Híbrida, según el fabricante: renderizado en tu propia GPU más renderizado en la nube por créditos; algunos modelos son solo de nube.",
          "Plataformas: Windows 10 y 11, y Mac con chip serie M, según la página de requisitos del sistema.",
          "Última versión consultada: 1.8.0, publicada el 11 de diciembre de 2026; las versiones anteriores se llamaban Topaz Video AI.",
          "Precios: solo suscripciones; Personal 299 $ al año, Pro 699 $ al año, según la página de precios.",
          "Código fuente: cerrado, bajo el contrato de licencia del fabricante."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Topaz Video. Esta reseña se basa en la web, la documentación, la publicación de la versión y los textos legales del fabricante."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Topaz Video",
        "content": [
          "**Topaz Video es una app de escritorio por suscripción; la página de producto del fabricante enlaza la descarga y los planes.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "Elemento": "Requisitos del sistema",
            "Enlace": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "Elemento": "Documentación del renderizado en la nube",
            "Enlace": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "Elemento": "Notas de versión (1.8.0)",
            "Enlace": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "Elemento": "Contrato de licencia",
            "Enlace": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "Elemento": "Política de privacidad (PDF)",
            "Enlace": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "Según la publicación de la versión, Windows usa un instalador MSI y Mac un instalador PKG. Requisitos según la documentación del fabricante: macOS 13 o posterior en un Mac con chip serie M, o Windows 10 o posterior; la memoria y la GPU figuran en la sección de requisitos."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo empezar con Topaz Video",
        "content": [
          "**Los pasos siguen la guía rápida del fabricante.**"
        ],
        "numberedItems": [
          "Compara tu equipo con los [requisitos del sistema](https://docs.topazlabs.com/topaz-video/system-requirements).",
          "Descarga el instalador desde tu cuenta de Topaz Labs e instálalo en el disco de arranque, no en uno externo.",
          "Actívalo con el correo de la compra; instalar, activar y actualizar requiere internet.",
          "En el Neuroserver Model Manager elige qué modelos descargar; los atenuados superan tu hardware o plan.",
          "Importa un vídeo arrastrándolo o con Ctrl+I (Windows) o Cmd+I (Mac).",
          "Parte de un ajuste predefinido o de cero, fija resolución y tipo de vídeo y elige modelo; la guía sugiere empezar con Proteus.",
          "Genera una vista previa (hasta 30 segundos) y exporta con el codificador y contenedor elegidos."
        ],
        "note": "Fuente: [guía rápida](https://docs.topazlabs.com/topaz-video/quick-start), leída el 1 de enero de 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Topaz Video"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Topaz Video": "1.8.0"
          },
          {
            "Atributo": "Última actualización",
            "Topaz Video": "11 de diciembre de 2026 (publicación de la versión)"
          },
          {
            "Atributo": "Licencia",
            "Topaz Video": "Comercial, código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Topaz Video": "Windows, Mac (serie M)"
          },
          {
            "Atributo": "Procesamiento",
            "Topaz Video": "Renderizado en GPU y nube (híbrido, según el fabricante)"
          },
          {
            "Atributo": "Precio",
            "Topaz Video": "Personal 299 $/año; Pro 699 $/año"
          },
          {
            "Atributo": "Autor",
            "Topaz Video": "Topaz Labs LLC (Estados Unidos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "Qué hace Topaz Video",
        "content": [
          "**Topaz Video mejora vídeo ya grabado: la página de producto menciona reducir el ruido de imágenes con poca luz, escalar vídeo de archivo a 4K, recuperar el enfoque y añadir fotogramas para un movimiento más fluido.** El fabricante lo describe como «professional, AI-powered video enhancement software» y dice que funciona de forma independiente o como plugin; la página muestra integraciones con After Effects y DaVinci Resolve y menciona un panel de Adobe Premiere.",
          "La publicación de la versión nombra los modelos Starlight, Astra y Hyperion. La versión 1.8.0 añadió Starlight Fast 3 para renderizar en Nvidia y Mac, puso Starlight Sharp y HQ a disposición de todos los suscriptores para renderizado local e introdujo Starlight Precise 2.7 solo en la nube por ahora.",
          "Según la publicación de la versión, los renders locales de Starlight no se pueden combinar con mejoras o filtros adicionales, y los filtros que funcionan con Starlight y Astra son solo de nube. Topaz Photo y Topaz Gigapixel son productos aparte del mismo fabricante."
        ]
      },
      "details": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**La página de requisitos del sistema del fabricante indica macOS 13 o Windows 10 como mínimo y dice que muy pocos procesos corren a una velocidad útil en una GPU integrada.** Los modelos Starlight necesitan más memoria, y algunos no están disponibles para renderizado local en todos los sistemas."
        ],
        "columns": [
          "Plataforma",
          "Mínimo",
          "Recomendado"
        ],
        "rows": [
          {
            "Plataforma": "macOS",
            "Mínimo": "macOS 13, serie M, 16 GB de RAM, 45 GB de disco",
            "Recomendado": "macOS 26, M Pro/Max/Ultra, 32 GB+, 60 GB"
          },
          {
            "Plataforma": "Windows",
            "Mínimo": "Windows 10, 16 GB de RAM, GPU de 6 GB de VRAM, 45 GB",
            "Recomendado": "Windows 11, 32 GB+ de RAM, 8 GB+ de VRAM, 60 GB"
          },
          {
            "Plataforma": "Starlight Mini (Windows)",
            "Mínimo": "NVIDIA 10 GB o AMD 20 GB de VRAM, 32 GB de RAM",
            "Recomendado": "16 GB de VRAM o más (NVIDIA)"
          },
          {
            "Plataforma": "Starlight Fast 3 (Mac)",
            "Mínimo": "macOS 15, 16 GB",
            "Recomendado": "24 GB"
          },
          {
            "Plataforma": "Starlight Fast 3 (Nvidia)",
            "Mínimo": "12 GB de VRAM, 32 GB de RAM",
            "Recomendado": "16 GB de VRAM, 32 GB de RAM"
          }
        ],
        "note": "Según la publicación de la versión, Starlight Fast 3 renderiza localmente solo en Nvidia y Mac (AMD figura como próximamente) e indica un problema conocido que bloquea las tarjetas Nvidia de 12 GB. La página de requisitos lista Starlight Sharp y HQ solo con renderizado en la nube en Mac. No se admiten procesadores Snapdragon, máquinas virtuales ni GPU externas."
      },
      "localModels": {
        "id": "local-models",
        "title": "Qué modelos se ejecutan en tu equipo",
        "items": [
          "**Renderizado local:** según el fabricante, los planes de escritorio incluyen renderizado local ilimitado en tu GPU.",
          "**Solo nube:** Astra 2 y Starlight Precise 2.7, según la página del producto.",
          "**Starlight Sharp y HQ:** locales para todos los suscriptores desde 1.8.0, pero aún no en Mac (Sharp tampoco en GPU AMD), según los requisitos del sistema.",
          "**Starlight Fast 3:** local en Nvidia y Mac; AMD figura como próximamente en la publicación de la versión.",
          "**Filtros extra:** los renderizados Starlight locales no se pueden combinar con otras mejoras o filtros."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Planes y precios",
        "content": [
          "**Según la página de precios del fabricante, Topaz Video se vende por suscripción: Personal cuesta 299 $ al año y Pro 699 $ al año, con opciones mensuales.** Los precios se leyeron el 24 de diciembre de 2026 y se cobran en dólares estadounidenses; la página no lista licencia perpetua."
        ],
        "columns": [
          "Plan",
          "Precio",
          "Incluye"
        ],
        "rows": [
          {
            "Plan": "Personal, mensual",
            "Precio": "59 $ al mes",
            "Incluye": "Uso comercial limitado; 25 créditos de nube al mes"
          },
          {
            "Plan": "Personal, compromiso anual",
            "Precio": "39 $ al mes",
            "Incluye": "Mismo plan, con compromiso anual"
          },
          {
            "Plan": "Personal, anual",
            "Precio": "299 $ al año",
            "Incluye": "Mismo plan, cobrado una vez al año"
          },
          {
            "Plan": "Pro, compromiso anual",
            "Precio": "74 $ al mes",
            "Incluye": "Uso comercial completo; 100 créditos de nube al mes"
          },
          {
            "Plan": "Pro, anual",
            "Precio": "699 $ al año",
            "Incluye": "Mismo plan, cobrado una vez al año"
          }
        ],
        "note": "Según el fabricante, «limited commercial use» cubre el uso personal y comercial para organizaciones con ingresos anuales inferiores a 1 millón de dólares; según el contrato de licencia, los empleados de organizaciones mayores necesitan la licencia Pro. La página de producto dice que los créditos mensuales caducan a fin de mes, que se pueden comprar créditos adicionales por separado y que el paquete Topaz Studio con otras apps tiene su propio precio."
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU, nube y límites",
        "content": [
          "**Según el fabricante, renderizar en tu GPU mantiene los archivos en tu equipo; el renderizado en la nube los sube.**"
        ],
        "items": [
          "La FAQ dice que Topaz Video «runs locally on your GPU», y la página de producto dice del renderizado local: «Your files never leave your computer.»",
          "El renderizado en la nube procesa el vídeo en los servidores de renderizado del fabricante; la documentación muestra un estado de cola para subir el vídeo a la nube y dice que los renders terminados permanecen en el servidor hasta 7 días.",
          "Los trabajos en la nube usan créditos; según la documentación, el coste depende de la resolución, la tasa de fotogramas, la duración del vídeo y el modelo.",
          "Los modelos solo de nube llevan un símbolo de nube en la app; la página de producto nombra Astra 2 y Starlight Precise 2.7, y la página de requisitos lista Starlight Sharp y HQ solo con renderizado en la nube en Mac.",
          "La página de requisitos dice que la app necesita internet tras la instalación para activación, descarga de modelos, actualizaciones y renderizado en la nube; no dice si el renderizado local funciona sin conexión.",
          "El PDF de la política de privacidad del fabricante (fechado el 15 de septiembre de 2025) dice que Topaz Labs no usará tu contenido multimedia, incluidas imágenes y vídeos, para entrenar sus modelos de IA sin tu consentimiento previo, y permite usar datos derivados desidentificados, agregados o sintéticos para mejorar sus algoritmos.",
          "Antes de enviar grabaciones de otras personas o material de clientes al renderizado en la nube, revisa la política de privacidad del fabricante y tus propias obligaciones; esto no es asesoramiento jurídico."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Material antiguo a 4K.** La página del producto cita el escalado de vídeo de archivo.",
          "**Movimiento más fluido o cámara lenta.** La interpolación añade fotogramas.",
          "**Dentro del editor.** Funciona como plugin; la página muestra After Effects y DaVinci Resolve.",
          "**Vídeos largos en un portátil modesto.** La documentación sugiere la nube para vídeos de 30 minutos o más; cuesta créditos y sube el archivo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Instalar en un disco externo.** La guía dice que la app debe estar en el disco de arranque.",
          "**Mover las carpetas de modelos o proyectos.** La página de solución de problemas indica que causa modelos perdidos y errores de exportación.",
          "**Acumular filtros.** La guía recomienda un máximo de dos por archivo para ir más rápido.",
          "**Quedarse sin memoria.** Cierra otras apps, procesa menos archivos o filtros o reduce el uso de memoria en Preferencias.",
          "**Descargas de modelos bloqueadas.** Comprueba si una VPN, proxy, cortafuegos o antivirus bloquea la app.",
          "**No descargar los renders de la nube.** Se eliminan a los 7 días."
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video frente a alternativas",
        "content": [
          "Estos escaladores también están en el directorio; solo LocalSR procesa además vídeo."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Topaz Video",
            "Elígela cuando": "Mejoras vídeo en Windows o Mac y aceptas una suscripción",
            "Precio": "Suscripción"
          },
          {
            "Herramienta": "[LocalSR](/es/power-local-llm/localsr-review)",
            "Elígela cuando": "Quieres un escalador de imágenes y vídeo de código abierto",
            "Precio": "Ver reseña"
          },
          {
            "Herramienta": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Elígela cuando": "Quieres un escalador de imágenes de código abierto para escritorio",
            "Precio": "Ver reseña"
          },
          {
            "Herramienta": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Elígela cuando": "Quieres un escalador de imágenes por línea de comandos",
            "Precio": "Ver reseña"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Topaz Video se ejecuta en mi propio equipo?",
            "a": "Según el fabricante, sí: su FAQ dice que se ejecuta localmente en tu GPU y los planes de escritorio incluyen renderizado local ilimitado. Algunos modelos son solo de nube, y el renderizado en la nube usa créditos."
          },
          {
            "q": "¿Topaz Video funciona sin conexión?",
            "a": "La página de requisitos del sistema del fabricante dice que la app necesita internet tras la instalación para activación, descarga de modelos, actualizaciones y renderizado en la nube. No dice si el renderizado local funciona sin conexión."
          },
          {
            "q": "¿Cuánto cuesta Topaz Video?",
            "a": "Según la página de precios del fabricante, Personal cuesta 299 $ al año, 39 $ al mes con compromiso anual o 59 $ al mes; Pro cuesta 699 $ al año o 74 $ al mes con compromiso anual. Todas las opciones listadas son suscripciones."
          },
          {
            "q": "¿Topaz Video es de código abierto?",
            "a": "No. Según el contrato de licencia del fabricante, sus servicios se ofrecen bajo licencia y no se venden; la app es de código cerrado."
          },
          {
            "q": "¿Topaz Video se llamaba antes Topaz Video AI?",
            "a": "Las publicaciones de versiones del fabricante muestran el nombre anterior Topaz Video AI (versiones 7.x) antes de Topaz Video 1.x. La documentación antigua está en una sección heredada aparte de Video AI."
          },
          {
            "q": "¿Qué equipo necesita?",
            "a": "Según la documentación del fabricante, el mínimo es 16 GB de RAM con macOS 13 en un Mac con chip serie M, o Windows 10 con una GPU dedicada de 6 GB de VRAM. Los modelos Starlight necesitan más memoria."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Topaz Video encaja con quien mejora o escala vídeo en Windows o Mac y quiere, según el fabricante, renderizar en su propia GPU con renderizado en la nube opcional.",
          "Las reservas: precios solo por suscripción, modelos solo de nube que usan créditos y suben el vídeo, un mínimo de hardware más alto para los modelos Starlight y código cerrado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de producto de Topaz Video](https://www.topazlabs.com/topaz-video) — descripción, FAQ, renderizado local y en la nube, créditos.",
          "[Precios](https://www.topazlabs.com/pricing) — planes y precios.",
          "[Requisitos del sistema](https://docs.topazlabs.com/topaz-video/system-requirements) — sistemas operativos, memoria, GPU, requisitos de Starlight.",
          "[Renderizado en la nube](https://docs.topazlabs.com/topaz-video/cloud-rendering) — créditos, subidas, conservación de renders.",
          "[Publicación de Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — versión, fecha, modelos, instaladores.",
          "[Contrato de licencia](https://topazlabs.com/eula) — términos de licencia, dirección de la empresa y ley aplicable.",
          "[Política de privacidad (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — contenido multimedia y entrenamiento de IA."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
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
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-fr.webp",
    "title": "Topaz Video Review: upscaling IA sur votre propre GPU",
    "seoTitle": "Topaz Video Review: upscaling IA sur votre propre GPU",
    "intro": "Topaz Video est une application de bureau pour Windows et Mac qui agrandit et nettoie la vidéo avec des modèles d’IA. Selon l’éditeur, elle effectue le rendu sur votre propre GPU et propose aussi un rendu cloud payé en crédits. Cette review couvre les plateformes, les prix et ce qui reste sur votre ordinateur ou part en ligne.",
    "metaDescription": "Topaz Video agrandit et débruite sur votre propre GPU, selon l’éditeur. Installation, configuration, modèles locaux et cloud, dès 299 dollars.",
    "twitterDescription": "Topaz Video Review : upscaling IA sur votre GPU avec rendu local illimité selon l’éditeur, cloud en option et abonnement.",
    "audience": "Les personnes qui agrandissent, débruitent ou restaurent de la vidéo sous Windows ou Mac et veulent savoir quels modèles de Topaz Video effectuent le rendu sur leur propre GPU, lesquels utilisent des crédits cloud et ce que coûtent les offres.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "test topaz video",
      "topaz video ai",
      "prix topaz video",
      "upscaler vidéo ia",
      "topaz video rendu cloud"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Video exécute l’upscaling, la réduction du bruit et l’interpolation d’images par IA sur votre propre GPU ; selon l’éditeur, le rendu local est illimité avec les offres de bureau.** Cette application par abonnement pour Windows et Mac fonctionne seule ou en plugin. Le rendu cloud à crédits est optionnel et certains modèles n’existent que dans le cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "Topaz Video effectue-t-il le rendu sur mon propre ordinateur ?",
        "answer": "Selon l’éditeur, oui : sa FAQ indique qu’elle s’exécute localement sur votre GPU et les offres de bureau incluent un rendu local illimité. Le rendu cloud est une option distincte qui consomme des crédits, et certains modèles sont réservés au cloud.",
        "bullets": [
          "Le rendu cloud envoie la vidéo sur les serveurs de l’éditeur ; la documentation indique que les rendus terminés restent sur le serveur jusqu’à 7 jours.",
          "Personal coûte 299 $ par an ou 39 $ par mois avec engagement annuel ; Pro coûte 699 $ par an, selon la page de tarifs de l’éditeur.",
          "La page des configurations requises indique que l’application a besoin d’internet après l’installation pour l’activation, le téléchargement des modèles, les mises à jour et le rendu cloud."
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
        "label": "Obtenir Topaz Video",
        "anchor": "get-it"
      },
      {
        "label": "Bien démarrer avec Topaz Video",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Quels modèles tournent sur votre machine",
        "anchor": "local-models"
      },
      {
        "label": "Offres et prix",
        "anchor": "plans"
      },
      {
        "label": "GPU, cloud et limites",
        "anchor": "privacy"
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
            "text": "Topaz Video est une application d’amélioration vidéo qui, selon son éditeur, effectue le rendu sur votre propre GPU et propose aussi un rendu cloud payé en crédits."
          },
          {
            "type": "plain-terms",
            "text": "Vous chargez une vidéo, choisissez un modèle d’amélioration et la rendez sur votre propre GPU, ou vous l’envoyez aux serveurs cloud de l’éditeur et payez en crédits."
          }
        ],
        "items": [
          "Hybride selon l’éditeur : rendu sur votre propre GPU plus rendu cloud payé en crédits ; certains modèles sont réservés au cloud.",
          "Plateformes : Windows 10 et 11, et Mac avec puce série M, selon la page des configurations requises.",
          "Dernière version consultée : 1.8.0, publiée le 11 décembre 2026 ; les versions précédentes s’appelaient Topaz Video AI.",
          "Prix : abonnements uniquement ; Personal 299 $ par an, Pro 699 $ par an, selon la page de tarifs.",
          "Code source : fermé, sous le contrat de licence de l’éditeur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Topaz Video en pratique. Cette review s’appuie sur le site, la documentation, l’annonce de version et les textes juridiques de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Topaz Video",
        "content": [
          "**Topaz Video est une application de bureau par abonnement ; la page produit de l’éditeur renvoie vers le téléchargement et les offres.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "Élément": "Configuration requise",
            "Lien": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "Élément": "Doc du rendu cloud",
            "Lien": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "Élément": "Notes de version (1.8.0)",
            "Lien": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "Élément": "Contrat de licence",
            "Lien": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "Élément": "Politique de confidentialité (PDF)",
            "Lien": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "Selon l’annonce de version, Windows utilise un installateur MSI et le Mac un installateur PKG. Prérequis selon la documentation de l’éditeur : macOS 13 ou plus récent sur un Mac à puce série M, ou Windows 10 ou plus récent ; la mémoire et le GPU figurent dans la section sur la configuration requise."
      },
      "setup": {
        "id": "setup",
        "title": "Bien démarrer avec Topaz Video",
        "content": [
          "**Les étapes suivent le guide de démarrage de l’éditeur.**"
        ],
        "numberedItems": [
          "Comparez votre machine à la [configuration requise](https://docs.topazlabs.com/topaz-video/system-requirements).",
          "Téléchargez l’installateur depuis votre compte Topaz Labs et installez-le sur le disque de démarrage, pas sur un disque externe.",
          "Activez avec l’e-mail utilisé à l’achat ; l’installation, l’activation et les mises à jour demandent internet.",
          "Dans le Neuroserver Model Manager, choisissez les modèles à télécharger ; les modèles grisés dépassent votre matériel ou votre offre.",
          "Importez une vidéo par glisser-déposer ou avec Ctrl+I (Windows) ou Cmd+I (Mac).",
          "Partez d’un préréglage ou de zéro, réglez résolution et type de vidéo, puis choisissez un modèle ; le guide conseille Proteus pour débuter.",
          "Lancez un aperçu (jusqu’à 30 secondes), puis exportez avec l’encodeur et le conteneur voulus."
        ],
        "note": "Source : [guide de démarrage](https://docs.topazlabs.com/topaz-video/quick-start), lu le 1er janvier 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Topaz Video"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Topaz Video": "1.8.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Topaz Video": "11 décembre 2026 (annonce de version)"
          },
          {
            "Critère": "Licence",
            "Topaz Video": "Commerciale, code fermé"
          },
          {
            "Critère": "Plateforme",
            "Topaz Video": "Windows, Mac (série M)"
          },
          {
            "Critère": "Traitement",
            "Topaz Video": "Rendu GPU et cloud (hybride, selon l’éditeur)"
          },
          {
            "Critère": "Prix",
            "Topaz Video": "Personal 299 $/an ; Pro 699 $/an"
          },
          {
            "Critère": "Auteur",
            "Topaz Video": "Topaz Labs LLC (États-Unis)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "Ce que fait Topaz Video",
        "content": [
          "**Topaz Video améliore des vidéos existantes : la page produit cite le débruitage d’images en basse lumière, l’upscaling de vidéos d’archives en 4K, la restauration de la netteté et l’ajout d’images pour un mouvement plus fluide.** L’éditeur le décrit comme « professional, AI-powered video enhancement software » et dit qu’il fonctionne en autonome ou comme plug-in ; la page montre des intégrations avec After Effects et DaVinci Resolve et mentionne un panneau Adobe Premiere.",
          "L’annonce de version nomme les modèles Starlight, Astra et Hyperion. La version 1.8.0 a ajouté Starlight Fast 3 pour le rendu sur Nvidia et Mac, rendu Starlight Sharp et HQ disponibles en rendu local pour tous les abonnés, et introduit Starlight Precise 2.7 uniquement dans le cloud pour l’instant.",
          "Selon l’annonce de version, les rendus Starlight locaux ne peuvent pas être combinés avec d’autres améliorations ou filtres, et les filtres compatibles avec Starlight et Astra sont réservés au cloud. Topaz Photo et Topaz Gigapixel sont des produits distincts du même éditeur."
        ]
      },
      "details": {
        "id": "requirements",
        "title": "Configuration requise",
        "content": [
          "**La page de l’éditeur sur la configuration requise indique macOS 13 ou Windows 10 au minimum et précise que très peu de traitements tournent à une vitesse utilisable sur un GPU intégré.** Les modèles Starlight demandent plus de mémoire, et certains ne sont pas disponibles en rendu local sur tous les systèmes."
        ],
        "columns": [
          "Plateforme",
          "Minimum",
          "Recommandé"
        ],
        "rows": [
          {
            "Plateforme": "macOS",
            "Minimum": "macOS 13, série M, 16 Go de RAM, 45 Go de disque",
            "Recommandé": "macOS 26, M Pro/Max/Ultra, 32 Go+, 60 Go"
          },
          {
            "Plateforme": "Windows",
            "Minimum": "Windows 10, 16 Go de RAM, GPU 6 Go de VRAM, 45 Go",
            "Recommandé": "Windows 11, 32 Go+ de RAM, 8 Go+ de VRAM, 60 Go"
          },
          {
            "Plateforme": "Starlight Mini (Windows)",
            "Minimum": "NVIDIA 10 Go ou AMD 20 Go de VRAM, 32 Go de RAM",
            "Recommandé": "16 Go de VRAM ou plus (NVIDIA)"
          },
          {
            "Plateforme": "Starlight Fast 3 (Mac)",
            "Minimum": "macOS 15, 16 Go",
            "Recommandé": "24 Go"
          },
          {
            "Plateforme": "Starlight Fast 3 (Nvidia)",
            "Minimum": "12 Go de VRAM, 32 Go de RAM",
            "Recommandé": "16 Go de VRAM, 32 Go de RAM"
          }
        ],
        "note": "Selon l’annonce de version, Starlight Fast 3 effectue un rendu local uniquement sur Nvidia et Mac (AMD annoncé comme bientôt disponible) et signale un problème connu qui bloque les cartes Nvidia de 12 Go. La page de configuration liste Starlight Sharp et HQ en rendu cloud uniquement sur Mac. Les processeurs Snapdragon, les machines virtuelles et les GPU externes ne sont pas pris en charge."
      },
      "localModels": {
        "id": "local-models",
        "title": "Quels modèles tournent sur votre machine",
        "items": [
          "**Rendu local :** selon l’éditeur, les offres de bureau incluent un rendu local illimité sur votre GPU.",
          "**Cloud uniquement :** Astra 2 et Starlight Precise 2.7, d’après la page produit.",
          "**Starlight Sharp et HQ :** en local pour tous les abonnés depuis la 1.8.0, mais pas encore sur Mac (ni Sharp sur les GPU AMD) selon la configuration requise.",
          "**Starlight Fast 3 :** en local sur Nvidia et Mac ; AMD est annoncé comme à venir dans l’annonce de version.",
          "**Filtres supplémentaires :** un rendu Starlight local ne se combine pas avec d’autres améliorations ou filtres."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Offres et prix",
        "content": [
          "**Selon la page de tarifs de l’éditeur, Topaz Video se vend par abonnement : Personal coûte 299 $ par an et Pro 699 $ par an, avec des options mensuelles.** Les prix ont été lus le 24 décembre 2026 et sont facturés en dollars américains ; la page ne liste aucune licence perpétuelle."
        ],
        "columns": [
          "Offre",
          "Prix",
          "Inclus"
        ],
        "rows": [
          {
            "Offre": "Personal, mensuel",
            "Prix": "59 $ par mois",
            "Inclus": "Usage commercial limité ; 25 crédits cloud/mois"
          },
          {
            "Offre": "Personal, engagement annuel",
            "Prix": "39 $ par mois",
            "Inclus": "Même offre, avec engagement annuel"
          },
          {
            "Offre": "Personal, annuel",
            "Prix": "299 $ par an",
            "Inclus": "Même offre, facturée une fois par an"
          },
          {
            "Offre": "Pro, engagement annuel",
            "Prix": "74 $ par mois",
            "Inclus": "Usage commercial complet ; 100 crédits cloud/mois"
          },
          {
            "Offre": "Pro, annuel",
            "Prix": "699 $ par an",
            "Inclus": "Même offre, facturée une fois par an"
          }
        ],
        "note": "Selon l’éditeur, « limited commercial use » couvre l’usage personnel et commercial pour les organisations dont le chiffre d’affaires annuel est inférieur à 1 million de dollars ; selon le contrat de licence, les employés d’organisations plus grandes ont besoin de la licence Pro. La page produit indique que les crédits mensuels expirent en fin de mois, que des crédits supplémentaires s’achètent séparément et que le bundle Topaz Studio avec d’autres applis est tarifé à part."
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU, cloud et limites",
        "content": [
          "**Selon l’éditeur, le rendu sur votre GPU garde les fichiers sur votre ordinateur ; le rendu cloud les envoie en ligne.**"
        ],
        "items": [
          "La FAQ dit que Topaz Video « runs locally on your GPU », et la page produit dit du rendu local : « Your files never leave your computer. »",
          "Le rendu cloud traite la vidéo sur les serveurs de rendu de l’éditeur ; la documentation montre un statut de file d’attente pour l’envoi de la vidéo vers le cloud et indique que les rendus terminés restent sur le serveur jusqu’à 7 jours.",
          "Les tâches cloud consomment des crédits ; selon la documentation, le coût dépend de la résolution, de la cadence d’images, de la durée de la vidéo et du modèle.",
          "Les modèles réservés au cloud portent un symbole de nuage dans l’appli ; la page produit cite Astra 2 et Starlight Precise 2.7, et la page de configuration liste Starlight Sharp et HQ en rendu cloud uniquement sur Mac.",
          "La page de configuration indique que l’application a besoin d’internet après l’installation pour l’activation, le téléchargement des modèles, les mises à jour et le rendu cloud ; elle ne dit pas si le rendu local fonctionne sans connexion.",
          "Le PDF de la politique de confidentialité de l’éditeur (daté du 15 septembre 2025) indique que Topaz Labs n’utilisera pas vos contenus multimédias, images et vidéos compris, pour entraîner ses modèles d’IA sans votre consentement préalable, et autorise l’usage de données dérivées désidentifiées, agrégées ou synthétiques pour améliorer ses algorithmes.",
          "Avant d’envoyer au rendu cloud des images d’autres personnes ou des contenus de clients, consultez la politique de confidentialité de l’éditeur et vos propres obligations ; ceci n’est pas un conseil juridique."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Anciennes vidéos en 4K.** La page produit cite l’agrandissement de vidéos d’archives.",
          "**Mouvement plus fluide ou ralenti.** L’interpolation ajoute des images.",
          "**Dans le logiciel de montage.** Utilisable en plugin ; la page montre After Effects et DaVinci Resolve.",
          "**Longues vidéos sur un portable modeste.** La documentation propose le cloud à partir de 30 minutes ; cela coûte des crédits et envoie le fichier."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Installer sur un disque externe.** Le guide indique que l’application doit être sur le disque de démarrage.",
          "**Déplacer les dossiers de modèles ou de projets.** La page de dépannage signale des modèles introuvables et des erreurs d’export.",
          "**Empiler les filtres.** Le guide recommande deux au maximum par fichier pour aller plus vite.",
          "**Manquer de mémoire.** Fermez d’autres applications, traitez moins de fichiers ou de filtres, ou réduisez la mémoire utilisée dans les préférences.",
          "**Téléchargements de modèles bloqués.** Vérifiez qu’un VPN, un proxy, un pare-feu ou un antivirus ne bloque pas l’application.",
          "**Oublier les rendus cloud.** Ils sont supprimés après 7 jours."
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video face aux alternatives",
        "content": [
          "Ces outils d’upscaling figurent aussi dans l’annuaire ; seul LocalSR traite aussi la vidéo."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Topaz Video",
            "À choisir si": "Vous améliorez la vidéo sous Windows ou Mac et acceptez un abonnement",
            "Prix": "Abonnement"
          },
          {
            "Outil": "[LocalSR](/fr/power-local-llm/localsr-review)",
            "À choisir si": "Vous voulez un upscaler d’images et de vidéo open source",
            "Prix": "Voir la review"
          },
          {
            "Outil": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "À choisir si": "Vous voulez un upscaler d’images open source pour le bureau",
            "Prix": "Voir la review"
          },
          {
            "Outil": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "À choisir si": "Vous voulez un upscaler d’images en ligne de commande",
            "Prix": "Voir la review"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Topaz Video s’exécute-t-il sur mon propre ordinateur ?",
            "a": "Selon l’éditeur, oui : sa FAQ indique qu’elle s’exécute localement sur votre GPU et les offres de bureau incluent un rendu local illimité. Certains modèles sont réservés au cloud, et le rendu cloud utilise des crédits."
          },
          {
            "q": "Topaz Video fonctionne-t-il hors ligne ?",
            "a": "La page de l’éditeur sur la configuration requise indique que l’application a besoin d’internet après l’installation pour l’activation, le téléchargement des modèles, les mises à jour et le rendu cloud. Elle ne dit pas si le rendu local fonctionne sans connexion."
          },
          {
            "q": "Combien coûte Topaz Video ?",
            "a": "Selon la page de tarifs de l’éditeur, Personal coûte 299 $ par an, 39 $ par mois avec engagement annuel ou 59 $ par mois ; Pro coûte 699 $ par an ou 74 $ par mois avec engagement annuel. Toutes les options listées sont des abonnements."
          },
          {
            "q": "Topaz Video est-il open source ?",
            "a": "Non. Selon le contrat de licence de l’éditeur, ses services sont fournis sous licence et non vendus ; l’application est à code fermé."
          },
          {
            "q": "Topaz Video s’appelait-il Topaz Video AI ?",
            "a": "Les annonces de version de l’éditeur montrent l’ancien nom Topaz Video AI (versions 7.x) avant Topaz Video 1.x. L’ancienne documentation se trouve dans une section héritée distincte consacrée à Video AI."
          },
          {
            "q": "De quel ordinateur a-t-il besoin ?",
            "a": "Selon la documentation de l’éditeur, le minimum est 16 Go de RAM avec macOS 13 sur un Mac à puce série M, ou Windows 10 avec un GPU dédié de 6 Go de VRAM. Les modèles Starlight demandent plus de mémoire."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Topaz Video convient à celles et ceux qui améliorent ou agrandissent de la vidéo sous Windows ou Mac et veulent, selon l’éditeur, effectuer le rendu sur leur propre GPU, avec un rendu cloud en option.",
          "Les réserves : tarification uniquement par abonnement, modèles réservés au cloud qui consomment des crédits et envoient la vidéo, exigences matérielles plus élevées pour les modèles Starlight et code fermé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit Topaz Video](https://www.topazlabs.com/topaz-video) — description, FAQ, rendu local et cloud, crédits.",
          "[Tarifs](https://www.topazlabs.com/pricing) — offres et prix.",
          "[Configuration requise](https://docs.topazlabs.com/topaz-video/system-requirements) — systèmes d’exploitation, mémoire, GPU, exigences Starlight.",
          "[Rendu cloud](https://docs.topazlabs.com/topaz-video/cloud-rendering) — crédits, envois, conservation des rendus.",
          "[Annonce de Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — version, date, modèles, installateurs.",
          "[Contrat de licence](https://topazlabs.com/eula) — conditions de licence, adresse de la société et droit applicable.",
          "[Politique de confidentialité (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — contenus multimédias et entraînement de l’IA."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Images et vidéo avec des LLM locaux : comparatif](/fr/power-local-llm/local-llm-images-video-compared) — outils d’image et de vidéo côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-ja.webp",
    "title": "Topaz Videoレビュー：自分のGPUでAI高画質化",
    "seoTitle": "Topaz Videoレビュー：自分のGPUでAI高画質化",
    "intro": "Topaz Videoは、AIモデルで動画をアップスケールし画質を整えるWindows・Mac向けのデスクトップアプリです。メーカーによると、自分のGPUでレンダリングでき、クレジット制のクラウドレンダリングも利用できます。このレビューでは、対応環境、価格、手元に残るものとオンラインに送られるものを整理します。",
    "metaDescription": "Topaz Videoはメーカーによると自分のGPUでアップスケールとノイズ除去を行います。導入手順、必要環境、ローカルとクラウドのモデル、年299ドルからの料金を解説。",
    "twitterDescription": "Topaz Videoレビュー：メーカーによると自分のGPUでAIアップスケールでき、ローカルレンダリングは無制限。クラウドは任意のサブスク。",
    "audience": "WindowsまたはMacで動画のアップスケール、ノイズ除去、復元を行い、どのTopaz Videoモデルが自分のGPUで動き、どれがクラウドクレジットを使い、プランがいくらかを知りたい方。",
    "readTime": "読了6分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "topaz video レビュー",
      "topaz video ai",
      "topaz video 価格",
      "ai 動画 アップスケール",
      "topaz video クラウドレンダリング"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Videoは、AIによるアップスケール、ノイズ除去、フレーム補間を自分のGPUで実行でき、メーカーによるとデスクトッププランのローカルレンダリングは無制限です。**Windows・Mac向けのサブスクリプションアプリで、単体でもプラグインでも使えます。クレジット制のクラウドレンダリングは任意で、一部のモデルはクラウド専用です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Topaz Videoは自分のパソコンでレンダリングしますか？",
        "answer": "メーカーによると、はい。FAQには自分のGPUでローカルに動作するとあり、デスクトッププランにはローカルレンダリングが無制限で含まれます。クラウドレンダリングは別のオプションでクレジットを消費し、一部のモデルはクラウド専用です。",
        "bullets": [
          "クラウドレンダリングでは動画がメーカーのサーバーにアップロードされ、ドキュメントによると完成したレンダリングは最長7日間サーバーに残ります。",
          "Personalは年299ドル、または年間契約で月39ドル、Proは年699ドルです（メーカーの価格ページによる）。",
          "システム要件ページによると、インストール後もアクティベーション、モデルのダウンロード、更新、クラウドレンダリングのためにインターネット接続が必要です。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Topaz Videoの入手",
        "anchor": "get-it"
      },
      {
        "label": "Topaz Videoの始め方",
        "anchor": "setup"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "手元で動くモデル",
        "anchor": "local-models"
      },
      {
        "label": "プランと価格",
        "anchor": "plans"
      },
      {
        "label": "GPU・クラウドと限界",
        "anchor": "privacy"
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
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Topaz Videoは動画高画質化アプリで、メーカーによると自分のGPUでレンダリングでき、クレジット制のクラウドレンダリングも利用できます。"
          },
          {
            "type": "plain-terms",
            "text": "動画を読み込み、高画質化モデルを選び、自分のGPUでレンダリングするか、メーカーのクラウドサーバーに送ってクレジットで支払います。"
          }
        ],
        "items": [
          "メーカーによるとハイブリッド：自分のGPUでのレンダリングに加え、クレジット制のクラウドレンダリング。一部のモデルはクラウド専用です。",
          "対応環境：システム要件ページによると、Windows 10・11と、Mシリーズチップ搭載のMac。",
          "確認した最新バージョン：1.8.0（2026年12月11日投稿）。以前のリリースの名称はTopaz Video AIでした。",
          "価格：サブスクリプションのみ。価格ページによるとPersonalは年299ドル、Proは年699ドル。",
          "ソースコード：非公開。メーカーのライセンス契約の下で提供されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはTopaz Videoを実機で試していません。このレビューはメーカーのサイト、ドキュメント、リリース投稿、法的文書に基づいています。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Topaz Videoを入手する",
        "content": [
          "**Topaz Videoはサブスクリプション制のデスクトップアプリで、メーカーの製品ページからダウンロードとプランに進めます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "項目": "プランと価格",
            "リンク": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "項目": "システム要件",
            "リンク": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "項目": "クラウドレンダリングの資料",
            "リンク": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "項目": "リリースノート（1.8.0）",
            "リンク": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "項目": "ライセンス契約",
            "リンク": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "項目": "プライバシーポリシー（PDF）",
            "リンク": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "リリース投稿によると、WindowsはMSIインストーラー、MacはPKGインストーラーです。メーカーのドキュメントによる要件は、MシリーズのMacでmacOS 13以降、またはWindows 10以降。メモリとGPUの数値は動作要件の節をご覧ください。"
      },
      "setup": {
        "id": "setup",
        "title": "Topaz Videoの始め方",
        "content": [
          "**手順はメーカーのクイックスタートガイドに沿っています。**"
        ],
        "numberedItems": [
          "[システム要件](https://docs.topazlabs.com/topaz-video/system-requirements)と自分のパソコンを照らし合わせます。",
          "Topaz Labsのアカウントからインストーラーを取得し、外付けではなく起動ディスクにインストールします。",
          "購入に使ったメールアカウントで認証します。インストール、認証、更新にはネット接続が必要です。",
          "Neuroserver Model Managerでダウンロードするモデルを選びます。グレー表示はハードウェアかプランの条件外です。",
          "ドラッグ＆ドロップ、またはCtrl+I（Windows）／Cmd+I（Mac）で動画を読み込みます。",
          "プリセットまたは白紙から始め、出力解像度と動画タイプを設定してモデルを選びます。ガイドは最初にProteusを勧めています。",
          "プレビュー（最長30秒）を確認し、エンコーダーとコンテナを選んで書き出します。"
        ],
        "note": "出典：[クイックスタート](https://docs.topazlabs.com/topaz-video/quick-start)、2027年1月1日に確認。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Topaz Video"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Topaz Video": "1.8.0"
          },
          {
            "項目": "最終更新",
            "Topaz Video": "2026年12月11日（リリース投稿）"
          },
          {
            "項目": "ライセンス",
            "Topaz Video": "商用、非公開ソース"
          },
          {
            "項目": "対応環境",
            "Topaz Video": "Windows、Mac（Mシリーズ）"
          },
          {
            "項目": "処理",
            "Topaz Video": "GPUとクラウドのレンダリング（メーカーによるとハイブリッド）"
          },
          {
            "項目": "価格",
            "Topaz Video": "Personal 年299ドル、Pro 年699ドル"
          },
          {
            "項目": "開発者",
            "Topaz Video": "Topaz Labs LLC（米国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "Topaz Videoでできること",
        "content": [
          "**Topaz Videoは既存の映像を高画質化します。製品ページには、低照度映像のノイズ除去、アーカイブ映像の4Kへのアップスケール、ピントの復元、なめらかな動きのためのフレーム追加が挙げられています。**メーカーは「professional, AI-powered video enhancement software」と説明し、単体でもプラグインとしても動作するとしています。ページにはAfter EffectsとDaVinci Resolveとの連携が示され、Adobe Premiereパネルも記載されています。",
          "リリース投稿にはStarlight、Astra、Hyperionのモデルが挙げられています。バージョン1.8.0ではNvidiaとMac向けにStarlight Fast 3が追加され、Starlight SharpとHQが全サブスクライバーにローカルレンダリングで提供され、Starlight Precise 2.7は当面クラウド専用で導入されました。",
          "リリース投稿によると、Starlightのローカルレンダリングはほかのエンハンスメントやフィルターと組み合わせられず、StarlightやAstraで使えるフィルターはクラウド専用です。Topaz PhotoとTopaz Gigapixelは同じメーカーの別製品です。"
        ]
      },
      "details": {
        "id": "requirements",
        "title": "動作要件",
        "content": [
          "**メーカーのシステム要件ページは、最低でもmacOS 13またはWindows 10とし、内蔵GPUで実用的な速度で動く処理はごくわずかだと述べています。**Starlightモデルはより多くのメモリを必要とし、一部はすべての環境でローカルレンダリングできるわけではありません。"
        ],
        "columns": [
          "環境",
          "最小",
          "推奨"
        ],
        "rows": [
          {
            "環境": "macOS",
            "最小": "macOS 13、Mシリーズ、RAM 16GB、ディスク45GB",
            "推奨": "macOS 26、M Pro/Max/Ultra、32GB以上、60GB"
          },
          {
            "環境": "Windows",
            "最小": "Windows 10、RAM 16GB、VRAM 6GBのGPU、45GB",
            "推奨": "Windows 11、RAM 32GB以上、VRAM 8GB以上、60GB"
          },
          {
            "環境": "Starlight Mini (Windows)",
            "最小": "NVIDIA 10GBまたはAMD 20GBのVRAM、RAM 32GB",
            "推奨": "VRAM 16GB以上（NVIDIA）"
          },
          {
            "環境": "Starlight Fast 3（Mac）",
            "最小": "macOS 15、16GB",
            "推奨": "24GB"
          },
          {
            "環境": "Starlight Fast 3（Nvidia）",
            "最小": "VRAM 12GB、RAM 32GB",
            "推奨": "VRAM 16GB、RAM 32GB"
          }
        ],
        "note": "リリース投稿によると、Starlight Fast 3のローカルレンダリングはNvidiaとMacのみ（AMDは近日対応予定）で、12GBのNvidiaカードで動かない既知の問題があります。要件ページはMacでStarlight SharpとHQをクラウドレンダリングのみとしています。Snapdragonプロセッサ、仮想マシン、外付けGPUは非対応です。"
      },
      "localModels": {
        "id": "local-models",
        "title": "手元で動くモデル",
        "items": [
          "**ローカルレンダリング：**メーカーによると、デスクトッププランには自分のGPUでの無制限レンダリングが含まれます。",
          "**クラウド専用：**製品ページによると、Astra 2とStarlight Precise 2.7。",
          "**Starlight SharpとHQ：**1.8.0から全加入者がローカルで利用可能。ただしシステム要件ではMacは未対応です（SharpはAMD GPUも未対応）。",
          "**Starlight Fast 3：**NvidiaとMacでローカル実行。AMDはリリース投稿で近日対応とされています。",
          "**追加フィルター：**ローカルのStarlightレンダリングは他の補正やフィルターと併用できません。"
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "プランと価格",
        "content": [
          "**メーカーの価格ページによると、Topaz Videoはサブスクリプション制で、Personalは年299ドル、Proは年699ドル、月額オプションもあります。**価格は2026年12月24日に確認したもので、米ドルで請求されます。ページに買い切りライセンスの記載はありません。"
        ],
        "columns": [
          "プラン",
          "価格",
          "含まれるもの"
        ],
        "rows": [
          {
            "プラン": "Personal・月払い",
            "価格": "月59ドル",
            "含まれるもの": "商用利用は限定的、クラウドクレジット月25"
          },
          {
            "プラン": "Personal・年間契約の月額",
            "価格": "月39ドル",
            "含まれるもの": "同じプランで年間契約"
          },
          {
            "プラン": "Personal・年払い",
            "価格": "年299ドル",
            "含まれるもの": "同じプランで年1回の請求"
          },
          {
            "プラン": "Pro・年間契約の月額",
            "価格": "月74ドル",
            "含まれるもの": "商用利用は全面的、クラウドクレジット月100"
          },
          {
            "プラン": "Pro・年払い",
            "価格": "年699ドル",
            "含まれるもの": "同じプランで年1回の請求"
          }
        ],
        "note": "メーカーによると「limited commercial use」は年間売上100万米ドル未満の組織での個人・商用利用を指し、ライセンス契約では、それより大きな組織の従業員はProライセンスが必要とされています。製品ページには、月ごとのクレジットは月末に失効し、追加クレジットは別途購入でき、他のアプリを含むTopaz Studioバンドルは別料金とあります。"
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU・クラウドと限界",
        "content": [
          "**メーカーによると、自分のGPUでレンダリングすればファイルは手元のパソコンに残り、クラウドレンダリングではアップロードされます。**"
        ],
        "items": [
          "FAQにはTopaz Videoが「runs locally on your GPU」とあり、製品ページはローカルレンダリングについて「Your files never leave your computer.」と述べています。",
          "クラウドレンダリングはメーカーのレンダリングサーバーで動画を処理します。ドキュメントには動画をクラウドにアップロードするキューの状態が示され、完成したレンダリングは最長7日間サーバーに残るとあります。",
          "クラウドの処理はクレジットを消費し、ドキュメントによると費用は解像度、フレームレート、動画の長さ、モデルによって変わります。",
          "クラウド専用モデルにはアプリ内で雲のマークが付きます。製品ページはAstra 2とStarlight Precise 2.7を挙げ、要件ページはMacでStarlight SharpとHQをクラウドレンダリングのみとしています。",
          "システム要件ページによると、インストール後もアクティベーション、モデルのダウンロード、更新、クラウドレンダリングのためにインターネット接続が必要です。ローカルレンダリングが接続なしで動くかどうかは記載されていません。",
          "メーカーのプライバシーポリシーPDF（2025年9月15日付）によると、Topaz Labsはメディアコンテンツ（画像・動画を含む）を事前の同意なしにAIモデルの学習に使わないとしつつ、そこから得た匿名化・集計・合成データはアルゴリズムの改善に使えるとしています。",
          "他人が映った映像や顧客の素材をクラウドレンダリングに送る前に、メーカーのプライバシーポリシーとご自身の義務を確認してください。これは法的助言ではありません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**古い映像を4Kに。**製品ページはアーカイブ映像のアップスケールを挙げています。",
          "**滑らかな動きやスロー。**フレーム補間で中間フレームを追加します。",
          "**編集ソフト内で。**プラグインとして利用でき、製品ページにはAfter EffectsとDaVinci Resolveが示されています。",
          "**非力なノートで長尺動画。**ドキュメントは30分以上の動画にクラウドレンダリングを勧めています。クレジットがかかり、ファイルはアップロードされます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**外付けドライブにインストールする。**ガイドによると起動ディスクに置く必要があります。",
          "**モデルやプロジェクトのフォルダーを移動する。**トラブルシューティングページでは、モデルが見つからない、書き出しエラーの原因になるとされています。",
          "**フィルターを重ねすぎる。**速度のため1ファイルにつき2つまでが推奨です。",
          "**メモリ不足。**他のアプリを閉じる、処理するファイルやフィルターを減らす、環境設定でメモリ使用量を下げます。",
          "**モデルのダウンロードが遮断される。**VPN、プロキシ、ファイアウォール、ウイルス対策を確認します。",
          "**クラウドの結果を取り忘れる。**7日後に削除されます。"
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Videoと代替ツールの比較",
        "content": [
          "ディレクトリには次のアップスケールツールもあります。動画にも対応するのはLocalSRのみです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Topaz Video",
            "向いている場合": "WindowsやMacで動画を高画質化し、サブスクリプションが許容できる",
            "価格": "サブスクリプション"
          },
          {
            "ツール": "[LocalSR](/ja/power-local-llm/localsr-review)",
            "向いている場合": "オープンソースの画像・動画アップスケーラーが欲しい",
            "価格": "レビュー参照"
          },
          {
            "ツール": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "向いている場合": "デスクトップ用のオープンソース画像アップスケーラーが欲しい",
            "価格": "レビュー参照"
          },
          {
            "ツール": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "向いている場合": "コマンドラインの画像アップスケーラーが欲しい",
            "価格": "レビュー参照"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Topaz Videoは自分のパソコンで動きますか？",
            "a": "メーカーによると、はい。FAQには自分のGPUでローカルに動作するとあり、デスクトッププランにはローカルレンダリングが無制限で含まれます。一部のモデルはクラウド専用で、クラウドレンダリングはクレジットを使います。"
          },
          {
            "q": "Topaz Videoはオフラインで使えますか？",
            "a": "メーカーのシステム要件ページによると、インストール後もアクティベーション、モデルのダウンロード、更新、クラウドレンダリングのためにインターネット接続が必要です。ローカルレンダリングが接続なしで動くかどうかは記載されていません。"
          },
          {
            "q": "Topaz Videoの価格は？",
            "a": "メーカーの価格ページによると、Personalは年299ドル、年間契約で月39ドル、または月59ドル。Proは年699ドル、または年間契約で月74ドルです。掲載されているのはすべてサブスクリプションです。"
          },
          {
            "q": "Topaz Videoはオープンソースですか？",
            "a": "いいえ。メーカーのライセンス契約には、サービスはライセンスの下で提供され販売されるものではないとあり、アプリは非公開ソースです。"
          },
          {
            "q": "Topaz Videoは以前Topaz Video AIという名前でしたか？",
            "a": "メーカーのリリース投稿には、Topaz Video 1.x以前の名称としてTopaz Video AI（バージョン7.x）が見られます。古いドキュメントはVideo AIの別のレガシー節にあります。"
          },
          {
            "q": "どんなパソコンが必要ですか？",
            "a": "メーカーのドキュメントによると、最小要件はMシリーズMacでmacOS 13とRAM 16GB、またはVRAM 6GBの専用GPUを備えたWindows 10です。Starlightモデルはより多くのメモリを必要とします。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Topaz Videoは、WindowsやMacで動画を高画質化・アップスケールし、メーカーによると自分のGPUでのレンダリングと、任意のクラウドレンダリングを使いたい方に向いています。",
          "留意点：サブスクリプションのみの価格、クレジットを使い動画をアップロードするクラウド専用モデル、Starlightモデルで高くなるハードウェア要件、非公開ソースです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Topaz Videoの製品ページ](https://www.topazlabs.com/topaz-video) — 説明、FAQ、ローカル・クラウドのレンダリング、クレジット。",
          "[価格](https://www.topazlabs.com/pricing) — プランと価格。",
          "[システム要件](https://docs.topazlabs.com/topaz-video/system-requirements) — OS、メモリ、GPU、Starlightの要件。",
          "[クラウドレンダリング](https://docs.topazlabs.com/topaz-video/cloud-rendering) — クレジット、アップロード、レンダリングの保持。",
          "[Topaz Video 1.8.0のリリース投稿](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — バージョン、日付、モデル、インストーラー。",
          "[ライセンス契約](https://topazlabs.com/eula) — ライセンス条件、会社の所在地、準拠法。",
          "[プライバシーポリシー（PDF）](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — メディアコンテンツとAI学習。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの画像・動画ツール比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールを並べて比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-zh.webp",
    "title": "Topaz Video 评测：用自己的显卡做 AI 视频放大",
    "seoTitle": "Topaz Video 评测：用自己的显卡做 AI 视频放大",
    "intro": "Topaz Video 是一款适用于 Windows 和 Mac 的桌面应用，用 AI 模型放大并优化视频画质。据厂商介绍，它可在你自己的 GPU 上渲染，也提供按积分计费的云端渲染。本评测介绍平台、价格，以及哪些内容留在你的电脑上、哪些会上传到网上。",
    "metaDescription": "据厂商介绍，Topaz Video 在你自己的显卡上放大和降噪视频。本文整理安装步骤、硬件要求、本地与云端模型，以及每年 299 美元起的订阅价格。",
    "twitterDescription": "Topaz Video 评测：据厂商介绍可在自己的显卡上做 AI 放大，本地渲染不限量，云端可选，订阅制。",
    "audience": "在 Windows 或 Mac 上放大、降噪或修复视频，并想知道 Topaz Video 的哪些模型在自己的 GPU 上渲染、哪些使用云端积分、各方案多少钱的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "topaz video 评测",
      "topaz video ai",
      "topaz video 价格",
      "ai 视频放大",
      "topaz video 云端渲染"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Video 用你自己的显卡做 AI 放大、降噪和补帧，据厂商介绍，桌面方案的本地渲染不限量。**它是 Windows 和 Mac 上的订阅应用，可独立运行或作为插件使用。按积分计费的云端渲染是可选项，部分模型仅限云端。",
    "quickAnswerTop": {
      "zh": {
        "question": "Topaz Video 会在我自己的电脑上渲染吗？",
        "answer": "据厂商介绍，会：其 FAQ 称它在你的 GPU 上本地运行，桌面方案包含不限量的本地渲染。云端渲染是另一个选项，需消耗积分，部分模型仅限云端。",
        "bullets": [
          "云端渲染会把视频上传到厂商的服务器；文档称完成的渲染结果最多在服务器上保留 7 天。",
          "据厂商价格页，Personal 每年 $299，或年度承诺下每月 $39；Pro 每年 $699。",
          "系统要求页称，安装后应用仍需联网，用于激活、下载模型、更新和云端渲染。"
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
        "label": "获取 Topaz Video",
        "anchor": "get-it"
      },
      {
        "label": "如何开始使用 Topaz Video",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "哪些模型在本机运行",
        "anchor": "local-models"
      },
      {
        "label": "方案与价格",
        "anchor": "plans"
      },
      {
        "label": "GPU、云端与限制",
        "anchor": "privacy"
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
        "label": "同类工具",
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
            "text": "Topaz Video 是一款视频增强应用，据其厂商介绍，可在你自己的 GPU 上渲染，也提供按积分计费的云端渲染。"
          },
          {
            "type": "plain-terms",
            "text": "导入视频，选择增强模型，在自己的 GPU 上渲染，或者发送到厂商的云端服务器并用积分付费。"
          }
        ],
        "items": [
          "据厂商介绍为混合模式：在自己的 GPU 上渲染，外加按积分计费的云端渲染；部分模型仅限云端。",
          "平台：据系统要求页，Windows 10 和 11，以及搭载 M 系列芯片的 Mac。",
          "已查阅的最新版本：1.8.0，发布于 2026年12月11日；早期版本名为 Topaz Video AI。",
          "价格：仅订阅制；据价格页，Personal 每年 $299，Pro 每年 $699。",
          "源代码：闭源，按厂商许可协议授权使用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实际上手测试过 Topaz Video。本评测基于厂商的官网、文档、版本发布帖和法律文件。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Topaz Video",
        "content": [
          "**Topaz Video 是订阅制桌面应用；厂商的产品页链接了下载和方案。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "项目": "方案与价格",
            "链接": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "项目": "系统要求",
            "链接": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "项目": "云端渲染文档",
            "链接": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "项目": "发布说明（1.8.0）",
            "链接": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "项目": "许可协议",
            "链接": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "项目": "隐私政策（PDF）",
            "链接": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "据发布帖，Windows 使用 MSI 安装程序，Mac 使用 PKG 安装程序。据厂商文档，要求为搭载 M 系列芯片 Mac 上的 macOS 13 或更高版本，或 Windows 10 或更高版本；内存和 GPU 数据见系统要求一节。"
      },
      "setup": {
        "id": "setup",
        "title": "如何开始使用 Topaz Video",
        "content": [
          "**步骤依据厂商的快速入门指南。**"
        ],
        "numberedItems": [
          "先对照[系统要求](https://docs.topazlabs.com/topaz-video/system-requirements)检查电脑。",
          "从 Topaz Labs 账户下载安装程序，安装到系统启动盘，而不是外置硬盘。",
          "用购买时的邮箱账户激活；安装、激活和更新需要联网。",
          "在 Neuroserver Model Manager 中选择要下载的模型；灰色项超出硬件或方案范围。",
          "拖放导入视频，或按 Ctrl+I（Windows）/ Cmd+I（Mac）。",
          "选择预设或从零开始，设定输出分辨率和视频类型后选模型；指南建议先试 Proteus。",
          "渲染预览（最长 30 秒），然后选择编码器和封装格式导出。"
        ],
        "note": "来源：[快速入门](https://docs.topazlabs.com/topaz-video/quick-start)，2027 年 1 月 1 日阅读。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Topaz Video"
        ],
        "rows": [
          {
            "项目": "版本",
            "Topaz Video": "1.8.0"
          },
          {
            "项目": "最近更新",
            "Topaz Video": "2026年12月11日（发布帖）"
          },
          {
            "项目": "许可",
            "Topaz Video": "商业软件，闭源"
          },
          {
            "项目": "平台",
            "Topaz Video": "Windows、Mac（M 系列）"
          },
          {
            "项目": "处理方式",
            "Topaz Video": "GPU 与云端渲染（据厂商介绍为混合）"
          },
          {
            "项目": "价格",
            "Topaz Video": "Personal $299/年；Pro $699/年"
          },
          {
            "项目": "开发者",
            "Topaz Video": "Topaz Labs LLC（美国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "Topaz Video 能做什么",
        "content": [
          "**Topaz Video 用于增强已有视频：产品页列出了低光视频降噪、将存档视频放大到 4K、恢复对焦以及补帧以获得更流畅的动作。**厂商称其为“professional, AI-powered video enhancement software”，并说它可独立运行或作为插件使用；页面展示了 After Effects 和 DaVinci Resolve 集成，并列出 Adobe Premiere 面板。",
          "发布帖提到了 Starlight、Astra 和 Hyperion 模型。1.8.0 版新增了适用于 Nvidia 和 Mac 的 Starlight Fast 3，让所有订阅用户都能在本地渲染 Starlight Sharp 和 HQ，并暂时仅在云端推出 Starlight Precise 2.7。",
          "据发布帖，本地的 Starlight 渲染不能与其他增强或滤镜组合，能与 Starlight 和 Astra 配合的滤镜仅限云端。Topaz Photo 和 Topaz Gigapixel 是同一厂商的独立产品。"
        ]
      },
      "details": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**厂商的系统要求页将 macOS 13 或 Windows 10 列为最低要求，并称在集成显卡上只有极少数处理能以可用速度运行。**Starlight 模型需要更多内存，部分模型并非在所有系统上都支持本地渲染。"
        ],
        "columns": [
          "平台",
          "最低",
          "推荐"
        ],
        "rows": [
          {
            "平台": "macOS",
            "最低": "macOS 13，M 系列，16 GB 内存，45 GB 磁盘",
            "推荐": "macOS 26，M Pro/Max/Ultra，32 GB+，60 GB"
          },
          {
            "平台": "Windows",
            "最低": "Windows 10，16 GB 内存，6 GB 显存 GPU，45 GB",
            "推荐": "Windows 11，32 GB+ 内存，8 GB+ 显存，60 GB"
          },
          {
            "平台": "Starlight Mini (Windows)",
            "最低": "NVIDIA 10 GB 或 AMD 20 GB 显存，32 GB 内存",
            "推荐": "16 GB 或更多显存（NVIDIA）"
          },
          {
            "平台": "Starlight Fast 3（Mac）",
            "最低": "macOS 15，16 GB",
            "推荐": "24 GB"
          },
          {
            "平台": "Starlight Fast 3（Nvidia）",
            "最低": "12 GB 显存，32 GB 内存",
            "推荐": "16 GB 显存，32 GB 内存"
          }
        ],
        "note": "据发布帖，Starlight Fast 3 仅支持在 Nvidia 和 Mac 上本地渲染（AMD 标注为即将支持），并提示存在一个已知问题，会导致 12 GB 的 Nvidia 显卡无法运行。要求页将 Mac 上的 Starlight Sharp 和 HQ 列为仅限云端渲染。不支持 Snapdragon 处理器、虚拟机和外接 GPU。"
      },
      "localModels": {
        "id": "local-models",
        "title": "哪些模型在本机运行",
        "items": [
          "**本地渲染：**据厂商介绍，桌面方案包含在你显卡上的不限量本地渲染。",
          "**仅限云端：**产品页列出 Astra 2 和 Starlight Precise 2.7。",
          "**Starlight Sharp 和 HQ：**自 1.8.0 起对所有订阅者开放本地渲染，但系统要求页注明 Mac 暂不支持（Sharp 也暂不支持 AMD 显卡）。",
          "**Starlight Fast 3：**在 Nvidia 和 Mac 上本地运行；发布帖称 AMD 即将支持。",
          "**附加滤镜：**本地 Starlight 渲染无法与其他增强或滤镜组合。"
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "方案与价格",
        "content": [
          "**据厂商价格页，Topaz Video 采用订阅制：Personal 每年 $299，Pro 每年 $699，另有按月选项。**价格于 2026年12月24日查阅，以美元计费；页面未列出永久授权。"
        ],
        "columns": [
          "方案",
          "价格",
          "包含"
        ],
        "rows": [
          {
            "方案": "Personal，按月",
            "价格": "每月 $59",
            "包含": "有限商用；每月 25 云端积分"
          },
          {
            "方案": "Personal，年度承诺",
            "价格": "每月 $39",
            "包含": "同一方案，需年度承诺"
          },
          {
            "方案": "Personal，按年",
            "价格": "每年 $299",
            "包含": "同一方案，每年结算一次"
          },
          {
            "方案": "Pro，年度承诺",
            "价格": "每月 $74",
            "包含": "完整商用；每月 100 云端积分"
          },
          {
            "方案": "Pro，按年",
            "价格": "每年 $699",
            "包含": "同一方案，每年结算一次"
          }
        ],
        "note": "据厂商介绍，“limited commercial use”适用于年收入低于 100 万美元的组织的个人和商业使用；许可协议称，更大组织的员工需要 Pro 许可。产品页称每月积分在月底过期，额外积分可单独购买，含其他应用的 Topaz Studio 套装另行定价。"
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU、云端与限制",
        "content": [
          "**据厂商介绍，在你的 GPU 上渲染时文件留在你的电脑上；云端渲染则会上传文件。**"
        ],
        "items": [
          "FAQ 称 Topaz Video “runs locally on your GPU”，产品页对本地渲染的说法是：“Your files never leave your computer.”",
          "云端渲染在厂商的渲染服务器上处理视频；文档显示有上传视频到云端的队列状态，并称完成的渲染结果最多在服务器上保留 7 天。",
          "云端任务消耗积分；据文档，费用取决于分辨率、帧率、视频长度和模型。",
          "仅限云端的模型在应用中带有云图标；产品页点名了 Astra 2 和 Starlight Precise 2.7，系统要求页将 Mac 上的 Starlight Sharp 和 HQ 列为仅限云端渲染。",
          "系统要求页称，安装后应用仍需联网，用于激活、下载模型、更新和云端渲染；该页没有说明本地渲染在断网时能否工作。",
          "据厂商隐私政策 PDF（日期为 2025年9月15日），未经你事先同意，Topaz Labs 不会使用你的媒体内容（包括图像和视频）来训练其 AI 模型，但允许使用由其衍生的去标识化、汇总或合成数据来改进算法。",
          "把他人的影像或客户素材发送到云端渲染之前，请查看厂商的隐私政策和你自己的义务；这不构成法律建议。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**老素材升到 4K。**产品页提到放大档案视频。",
          "**更流畅或慢动作。**补帧功能在原有帧之间插入新帧。",
          "**在剪辑软件内使用。**可作为插件，产品页展示了 After Effects 和 DaVinci Resolve。",
          "**弱笔记本处理长视频。**文档建议 30 分钟及以上的视频用云端渲染；需消耗积分并上传文件。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**装到外置硬盘。**指南要求安装在系统启动盘。",
          "**移动模型或项目文件夹。**故障排查页称这会导致模型丢失和导出错误。",
          "**滤镜叠得太多。**指南建议每个文件最多两个以保证速度。",
          "**内存不足。**关闭其他应用，减少文件或滤镜数量，或在偏好设置中降低内存占用。",
          "**模型下载被拦截。**检查 VPN、代理、防火墙或杀毒软件是否拦截了应用。",
          "**忘记下载云端结果。**云端渲染结果 7 天后删除。"
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video 与替代方案",
        "content": [
          "目录中还有这些放大工具；只有 LocalSR 同样支持视频。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Topaz Video",
            "适合的情况": "在 Windows 或 Mac 上增强视频，且接受订阅",
            "价格": "订阅"
          },
          {
            "工具": "[LocalSR](/zh/power-local-llm/localsr-review)",
            "适合的情况": "想要开源的图像和视频放大工具",
            "价格": "见评测"
          },
          {
            "工具": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "适合的情况": "想要桌面端开源图像放大工具",
            "价格": "见评测"
          },
          {
            "工具": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "适合的情况": "想要命令行图像放大工具",
            "价格": "见评测"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Topaz Video 会在我自己的电脑上运行吗？",
            "a": "据厂商介绍，会：其 FAQ 称它在你的 GPU 上本地运行，桌面方案包含不限量的本地渲染。部分模型仅限云端，云端渲染需消耗积分。"
          },
          {
            "q": "Topaz Video 能离线使用吗？",
            "a": "据厂商的系统要求页，安装后应用仍需联网，用于激活、下载模型、更新和云端渲染。该页没有说明本地渲染在断网时能否工作。"
          },
          {
            "q": "Topaz Video 多少钱？",
            "a": "据厂商价格页，Personal 每年 $299，年度承诺下每月 $39，或每月 $59；Pro 每年 $699，或年度承诺下每月 $74。列出的所有选项均为订阅。"
          },
          {
            "q": "Topaz Video 是开源的吗？",
            "a": "不是。厂商许可协议写明其服务以许可方式提供而非出售，应用为闭源软件。"
          },
          {
            "q": "Topaz Video 以前叫 Topaz Video AI 吗？",
            "a": "厂商的发布帖显示，在 Topaz Video 1.x 之前的名称是 Topaz Video AI（7.x 版本）。旧文档位于单独的 Video AI 旧版文档区。"
          },
          {
            "q": "它需要什么样的电脑？",
            "a": "据厂商文档，最低要求是搭载 M 系列芯片 Mac 上的 macOS 13 和 16 GB 内存，或配有 6 GB 显存独立 GPU 的 Windows 10。Starlight 模型需要更多内存。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Topaz Video 适合在 Windows 或 Mac 上增强或放大视频、并希望据厂商介绍在自己的 GPU 上渲染（可选云端渲染）的用户。",
          "需要注意：仅订阅制定价，仅限云端的模型会消耗积分并上传视频，Starlight 模型的硬件门槛更高，并且闭源。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Topaz Video 产品页](https://www.topazlabs.com/topaz-video) — 介绍、FAQ、本地与云端渲染、积分。",
          "[价格](https://www.topazlabs.com/pricing) — 方案与价格。",
          "[系统要求](https://docs.topazlabs.com/topaz-video/system-requirements) — 操作系统、内存、GPU、Starlight 要求。",
          "[云端渲染](https://docs.topazlabs.com/topaz-video/cloud-rendering) — 积分、上传、渲染结果保留。",
          "[Topaz Video 1.8.0 发布帖](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — 版本、日期、模型、安装程序。",
          "[许可协议](https://topazlabs.com/eula) — 许可条款、公司地址和适用法律。",
          "[隐私政策（PDF）](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — 媒体内容与 AI 训练。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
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
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-pt.webp",
    "title": "Topaz Video Review: upscaling com IA na sua própria GPU",
    "seoTitle": "Topaz Video Review: upscaling com IA na sua própria GPU",
    "intro": "O Topaz Video é um app de desktop para Windows e Mac que amplia e limpa vídeos com modelos de IA. Segundo o fabricante, ele renderiza na sua própria GPU e também oferece renderização na nuvem por créditos. Esta análise cobre plataformas, preços e o que fica no seu computador ou vai para a internet.",
    "metaDescription": "O Topaz Video amplia e limpa vídeos na sua GPU, segundo o fabricante. Instalação, requisitos, modelos locais e na nuvem, planos a partir de US$ 299.",
    "twitterDescription": "Topaz Video Review: upscaling com IA na sua GPU, com renderização local ilimitada segundo o fabricante, nuvem opcional e assinatura.",
    "audience": "Pessoas que ampliam, removem ruído ou restauram vídeo no Windows ou Mac e querem saber quais modelos do Topaz Video renderizam na própria GPU, quais usam créditos de nuvem e quanto custam os planos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "análise topaz video",
      "topaz video ai",
      "preço topaz video",
      "ampliador de vídeo com ia",
      "topaz video renderização na nuvem"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Topaz Video faz ampliação, redução de ruído e interpolação de quadros com IA na sua própria GPU; segundo o fabricante, a renderização local é ilimitada nos planos de desktop.** É um app por assinatura para Windows e Mac que funciona sozinho ou como plugin. A nuvem por créditos é opcional e alguns modelos são só de nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Topaz Video renderiza no meu próprio computador?",
        "answer": "Segundo o fabricante, sim: o FAQ diz que ele roda localmente na sua GPU e os planos de desktop incluem renderização local ilimitada. A renderização na nuvem é uma opção separada que usa créditos, e alguns modelos são só de nuvem.",
        "bullets": [
          "A renderização na nuvem envia o vídeo para os servidores do fabricante; a documentação diz que os renders concluídos ficam no servidor por até 7 dias.",
          "O Personal custa US$ 299 por ano ou US$ 39 por mês com compromisso anual; o Pro custa US$ 699 por ano, segundo a página de preços do fabricante.",
          "A página de requisitos do sistema diz que o app precisa de internet após a instalação para ativação, download de modelos, atualizações e renderização na nuvem."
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
        "label": "Obter o Topaz Video",
        "anchor": "get-it"
      },
      {
        "label": "Como começar no Topaz Video",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Quais modelos rodam no seu computador",
        "anchor": "local-models"
      },
      {
        "label": "Planos e preços",
        "anchor": "plans"
      },
      {
        "label": "GPU, nuvem e limites",
        "anchor": "privacy"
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
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "O Topaz Video é um app de melhoria de vídeo que, segundo o fabricante, renderiza na sua própria GPU e também oferece renderização na nuvem por créditos."
          },
          {
            "type": "plain-terms",
            "text": "Você carrega um vídeo, escolhe um modelo de melhoria e renderiza na sua própria GPU, ou envia aos servidores de nuvem do fabricante e paga com créditos."
          }
        ],
        "items": [
          "Híbrido, segundo o fabricante: renderização na sua própria GPU mais renderização na nuvem por créditos; alguns modelos são só de nuvem.",
          "Plataformas: Windows 10 e 11, e Macs com chip da série M, segundo a página de requisitos do sistema.",
          "Última versão consultada: 1.8.0, publicada em 11 de dezembro de 2026; versões anteriores se chamavam Topaz Video AI.",
          "Preços: só assinaturas; Personal US$ 299 por ano, Pro US$ 699 por ano, segundo a página de preços.",
          "Código-fonte: fechado, sob o contrato de licença do fabricante."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Topaz Video. Esta análise se baseia no site, na documentação, na publicação da versão e nos textos legais do fabricante."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Topaz Video",
        "content": [
          "**O Topaz Video é um app de desktop por assinatura; a página do produto do fabricante leva ao download e aos planos.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "Item": "Requisitos do sistema",
            "Link": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "Item": "Docs da renderização na nuvem",
            "Link": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "Item": "Notas de versão (1.8.0)",
            "Link": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "Item": "Contrato de licença",
            "Link": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "Item": "Política de privacidade (PDF)",
            "Link": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "Segundo a publicação da versão, o Windows usa um instalador MSI e o Mac um instalador PKG. Requisitos segundo a documentação do fabricante: macOS 13 ou mais recente em um Mac com chip da série M, ou Windows 10 ou mais recente; memória e GPU estão na seção de requisitos."
      },
      "setup": {
        "id": "setup",
        "title": "Como começar no Topaz Video",
        "content": [
          "**Os passos seguem o guia rápido do fabricante.**"
        ],
        "numberedItems": [
          "Compare seu computador com os [requisitos do sistema](https://docs.topazlabs.com/topaz-video/system-requirements).",
          "Baixe o instalador na sua conta Topaz Labs e instale no disco de inicialização, não em um externo.",
          "Ative com o e-mail usado na compra; instalar, ativar e atualizar exigem internet.",
          "No Neuroserver Model Manager, escolha os modelos a baixar; os esmaecidos excedem seu hardware ou plano.",
          "Importe um vídeo arrastando ou com Ctrl+I (Windows) ou Cmd+I (Mac).",
          "Comece por um preset ou do zero, defina resolução e tipo de vídeo e escolha o modelo; o guia sugere o Proteus primeiro.",
          "Gere uma prévia (até 30 segundos) e exporte com o codificador e contêiner desejados."
        ],
        "note": "Fonte: [guia rápido](https://docs.topazlabs.com/topaz-video/quick-start), lido em 1º de janeiro de 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Topaz Video"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Topaz Video": "1.8.0"
          },
          {
            "Atributo": "Última atualização",
            "Topaz Video": "11 de dezembro de 2026 (publicação da versão)"
          },
          {
            "Atributo": "Licença",
            "Topaz Video": "Comercial, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Topaz Video": "Windows, Mac (série M)"
          },
          {
            "Atributo": "Processamento",
            "Topaz Video": "Renderização em GPU e nuvem (híbrido, segundo o fabricante)"
          },
          {
            "Atributo": "Preço",
            "Topaz Video": "Personal US$ 299/ano; Pro US$ 699/ano"
          },
          {
            "Atributo": "Autor",
            "Topaz Video": "Topaz Labs LLC (Estados Unidos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "O que o Topaz Video faz",
        "content": [
          "**O Topaz Video melhora vídeos já gravados: a página do produto cita reduzir o ruído de imagens com pouca luz, ampliar vídeos de arquivo para 4K, recuperar o foco e adicionar quadros para um movimento mais fluido.** O fabricante o descreve como “professional, AI-powered video enhancement software” e diz que funciona de forma independente ou como plugin; a página mostra integrações com After Effects e DaVinci Resolve e cita um painel do Adobe Premiere.",
          "A publicação da versão cita os modelos Starlight, Astra e Hyperion. A versão 1.8.0 adicionou o Starlight Fast 3 para renderizar em Nvidia e Mac, liberou o Starlight Sharp e o HQ para renderização local a todos os assinantes e introduziu o Starlight Precise 2.7 só na nuvem por enquanto.",
          "Segundo a publicação da versão, renders locais do Starlight não podem ser combinados com melhorias ou filtros adicionais, e os filtros que funcionam com Starlight e Astra são só de nuvem. Topaz Photo e Topaz Gigapixel são produtos separados do mesmo fabricante."
        ]
      },
      "details": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**A página de requisitos do sistema do fabricante indica macOS 13 ou Windows 10 como mínimo e diz que pouquíssimos processos rodam em velocidade utilizável numa GPU integrada.** Os modelos Starlight precisam de mais memória, e alguns não estão disponíveis para renderização local em todos os sistemas."
        ],
        "columns": [
          "Plataforma",
          "Mínimo",
          "Recomendado"
        ],
        "rows": [
          {
            "Plataforma": "macOS",
            "Mínimo": "macOS 13, série M, 16 GB de RAM, 45 GB de disco",
            "Recomendado": "macOS 26, M Pro/Max/Ultra, 32 GB+, 60 GB"
          },
          {
            "Plataforma": "Windows",
            "Mínimo": "Windows 10, 16 GB de RAM, GPU de 6 GB de VRAM, 45 GB",
            "Recomendado": "Windows 11, 32 GB+ de RAM, 8 GB+ de VRAM, 60 GB"
          },
          {
            "Plataforma": "Starlight Mini (Windows)",
            "Mínimo": "NVIDIA 10 GB ou AMD 20 GB de VRAM, 32 GB de RAM",
            "Recomendado": "16 GB de VRAM ou mais (NVIDIA)"
          },
          {
            "Plataforma": "Starlight Fast 3 (Mac)",
            "Mínimo": "macOS 15, 16 GB",
            "Recomendado": "24 GB"
          },
          {
            "Plataforma": "Starlight Fast 3 (Nvidia)",
            "Mínimo": "12 GB de VRAM, 32 GB de RAM",
            "Recomendado": "16 GB de VRAM, 32 GB de RAM"
          }
        ],
        "note": "Segundo a publicação da versão, o Starlight Fast 3 renderiza localmente só em Nvidia e Mac (AMD marcado como em breve) e indica um problema conhecido que bloqueia placas Nvidia de 12 GB. A página de requisitos lista Starlight Sharp e HQ só com renderização na nuvem no Mac. Processadores Snapdragon, máquinas virtuais e GPUs externas não são compatíveis."
      },
      "localModels": {
        "id": "local-models",
        "title": "Quais modelos rodam no seu computador",
        "items": [
          "**Renderização local:** segundo o fabricante, os planos de desktop incluem renderização local ilimitada na sua GPU.",
          "**Só na nuvem:** Astra 2 e Starlight Precise 2.7, segundo a página do produto.",
          "**Starlight Sharp e HQ:** locais para todos os assinantes desde a 1.8.0, mas ainda não em Macs (o Sharp também não em GPUs AMD), segundo os requisitos.",
          "**Starlight Fast 3:** local em Nvidia e Mac; AMD aparece como em breve na publicação da versão.",
          "**Filtros extras:** renderizações Starlight locais não se combinam com outras melhorias ou filtros."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "Planos e preços",
        "content": [
          "**Segundo a página de preços do fabricante, o Topaz Video é vendido por assinatura: o Personal custa US$ 299 por ano e o Pro US$ 699 por ano, com opções mensais.** Os preços foram lidos em 24 de dezembro de 2026 e são cobrados em dólares americanos; a página não lista licença perpétua."
        ],
        "columns": [
          "Plano",
          "Preço",
          "Inclui"
        ],
        "rows": [
          {
            "Plano": "Personal, mensal",
            "Preço": "US$ 59 por mês",
            "Inclui": "Uso comercial limitado; 25 créditos de nuvem/mês"
          },
          {
            "Plano": "Personal, compromisso anual",
            "Preço": "US$ 39 por mês",
            "Inclui": "Mesmo plano, com compromisso anual"
          },
          {
            "Plano": "Personal, anual",
            "Preço": "US$ 299 por ano",
            "Inclui": "Mesmo plano, cobrado uma vez por ano"
          },
          {
            "Plano": "Pro, compromisso anual",
            "Preço": "US$ 74 por mês",
            "Inclui": "Uso comercial completo; 100 créditos de nuvem/mês"
          },
          {
            "Plano": "Pro, anual",
            "Preço": "US$ 699 por ano",
            "Inclui": "Mesmo plano, cobrado uma vez por ano"
          }
        ],
        "note": "Segundo o fabricante, “limited commercial use” cobre uso pessoal e comercial por organizações com receita anual abaixo de US$ 1 milhão; segundo o contrato de licença, funcionários de organizações maiores precisam da licença Pro. A página do produto diz que os créditos mensais expiram no fim do mês, que créditos extras podem ser comprados separadamente e que o pacote Topaz Studio com outros apps tem preço próprio."
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU, nuvem e limites",
        "content": [
          "**Segundo o fabricante, renderizar na sua GPU mantém os arquivos no seu computador; a renderização na nuvem os envia.**"
        ],
        "items": [
          "O FAQ diz que o Topaz Video “runs locally on your GPU”, e a página do produto diz sobre a renderização local: “Your files never leave your computer.”",
          "A renderização na nuvem processa o vídeo nos servidores de renderização do fabricante; a documentação mostra um status de fila para enviar o vídeo à nuvem e diz que os renders concluídos ficam no servidor por até 7 dias.",
          "Tarefas na nuvem usam créditos; segundo a documentação, o custo depende de resolução, taxa de quadros, duração do vídeo e modelo.",
          "Modelos só de nuvem têm um símbolo de nuvem no app; a página do produto cita Astra 2 e Starlight Precise 2.7, e a página de requisitos lista Starlight Sharp e HQ só com renderização na nuvem no Mac.",
          "A página de requisitos diz que o app precisa de internet após a instalação para ativação, download de modelos, atualizações e renderização na nuvem; não diz se a renderização local funciona sem conexão.",
          "O PDF da política de privacidade do fabricante (datado de 15 de setembro de 2025) diz que a Topaz Labs não usará seu conteúdo de mídia, incluindo imagens e vídeos, para treinar seus modelos de IA sem seu consentimento prévio, e permite usar dados derivados desidentificados, agregados ou sintéticos para melhorar seus algoritmos.",
          "Antes de enviar gravações de outras pessoas ou material de clientes para a renderização na nuvem, confira a política de privacidade do fabricante e suas próprias obrigações; isto não é aconselhamento jurídico."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Vídeos antigos em 4K.** A página do produto cita a ampliação de vídeos de arquivo.",
          "**Movimento mais fluido ou câmera lenta.** A interpolação adiciona quadros.",
          "**Dentro do editor.** Funciona como plugin; a página mostra After Effects e DaVinci Resolve.",
          "**Vídeos longos em notebook fraco.** A documentação sugere a nuvem para vídeos de 30 minutos ou mais; custa créditos e envia o arquivo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Instalar em disco externo.** O guia diz que o app precisa estar no disco de inicialização.",
          "**Mover as pastas de modelos ou projetos.** A página de solução de problemas diz que isso causa modelos ausentes e erros de exportação.",
          "**Empilhar filtros.** O guia recomenda no máximo dois por arquivo para render mais rápido.",
          "**Ficar sem memória.** Feche outros apps, processe menos arquivos ou filtros ou reduza o uso de memória nas preferências.",
          "**Download de modelos bloqueado.** Veja se VPN, proxy, firewall ou antivírus bloqueiam o app.",
          "**Esquecer de baixar da nuvem.** Renderizações na nuvem são removidas após 7 dias."
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video vs. alternativas",
        "content": [
          "Estes ampliadores também estão no diretório; só o LocalSR também processa vídeo."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Topaz Video",
            "Escolha quando": "Você melhora vídeo no Windows ou Mac e aceita uma assinatura",
            "Preço": "Assinatura"
          },
          {
            "Ferramenta": "[LocalSR](/pt/power-local-llm/localsr-review)",
            "Escolha quando": "Você quer um ampliador de imagem e vídeo de código aberto",
            "Preço": "Ver análise"
          },
          {
            "Ferramenta": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Escolha quando": "Você quer um ampliador de imagem de código aberto para desktop",
            "Preço": "Ver análise"
          },
          {
            "Ferramenta": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Escolha quando": "Você quer um ampliador de imagem por linha de comando",
            "Preço": "Ver análise"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Topaz Video roda no meu próprio computador?",
            "a": "Segundo o fabricante, sim: o FAQ diz que ele roda localmente na sua GPU e os planos de desktop incluem renderização local ilimitada. Alguns modelos são só de nuvem, e a renderização na nuvem usa créditos."
          },
          {
            "q": "O Topaz Video funciona offline?",
            "a": "A página de requisitos do sistema do fabricante diz que o app precisa de internet após a instalação para ativação, download de modelos, atualizações e renderização na nuvem. Ela não diz se a renderização local funciona sem conexão."
          },
          {
            "q": "Quanto custa o Topaz Video?",
            "a": "Segundo a página de preços do fabricante, o Personal custa US$ 299 por ano, US$ 39 por mês com compromisso anual ou US$ 59 por mês; o Pro custa US$ 699 por ano ou US$ 74 por mês com compromisso anual. Todas as opções listadas são assinaturas."
          },
          {
            "q": "O Topaz Video é de código aberto?",
            "a": "Não. Segundo o contrato de licença do fabricante, os serviços são fornecidos sob licença, não vendidos; o app tem código fechado."
          },
          {
            "q": "O Topaz Video se chamava Topaz Video AI?",
            "a": "As publicações de versões do fabricante mostram o nome anterior Topaz Video AI (versões 7.x) antes do Topaz Video 1.x. A documentação antiga fica numa seção legada separada sobre o Video AI."
          },
          {
            "q": "De que computador ele precisa?",
            "a": "Segundo a documentação do fabricante, o mínimo é 16 GB de RAM com macOS 13 em um Mac com chip da série M, ou Windows 10 com GPU dedicada de 6 GB de VRAM. Os modelos Starlight precisam de mais memória."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Topaz Video serve para quem melhora ou amplia vídeo no Windows ou Mac e quer, segundo o fabricante, renderizar na própria GPU, com renderização na nuvem opcional.",
          "As ressalvas: preço só por assinatura, modelos só de nuvem que usam créditos e enviam o vídeo, requisitos de hardware mais altos para os modelos Starlight e código fechado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto Topaz Video](https://www.topazlabs.com/topaz-video) — descrição, FAQ, renderização local e na nuvem, créditos.",
          "[Preços](https://www.topazlabs.com/pricing) — planos e preços.",
          "[Requisitos do sistema](https://docs.topazlabs.com/topaz-video/system-requirements) — sistemas operacionais, memória, GPU, requisitos do Starlight.",
          "[Renderização na nuvem](https://docs.topazlabs.com/topaz-video/cloud-rendering) — créditos, envios, retenção dos renders.",
          "[Publicação do Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — versão, data, modelos, instaladores.",
          "[Contrato de licença](https://topazlabs.com/eula) — termos de licença, endereço da empresa e lei aplicável.",
          "[Política de privacidade (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — conteúdo de mídia e treinamento de IA."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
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
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-ar.webp",
    "title": "مراجعة Topaz Video: ترقية الفيديو بالذكاء على GPU",
    "seoTitle": "مراجعة Topaz Video: ترقية الفيديو بالذكاء على GPU",
    "intro": "Topaz Video تطبيق مكتبي لنظامي Windows وMac يرفع دقة الفيديو وينظّفه بنماذج الذكاء الاصطناعي. بحسب الشركة المصنّعة، يُجري العرض (Rendering) على وحدة GPU الخاصة بك ويوفّر أيضًا عرضًا سحابيًا بنظام الأرصدة. تغطي هذه المراجعة المنصات والأسعار وما يبقى على حاسوبك وما يذهب إلى الإنترنت.",
    "metaDescription": "وفق الشركة يرفع Topaz Video دقة الفيديو ويزيل الضجيج على GPU الخاصة بك. خطوات البدء والمتطلبات والنماذج المحلية والسحابية وخطط من 299 دولارًا.",
    "twitterDescription": "مراجعة Topaz Video: ترقية بالذكاء الاصطناعي على GPU الخاصة بك بعرض محلي غير محدود وفق الشركة، وسحابة اختيارية.",
    "audience": "من يرفعون دقة الفيديو أو يزيلون ضجيجه أو يرمّمونه على Windows أو Mac ويريدون معرفة أي نماذج Topaz Video تعمل على GPU الخاصة بهم وأيها يستخدم أرصدة السحابة وكم تكلّف الخطط.",
    "readTime": "قراءة 6 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "مراجعة topaz video",
      "topaz video ai",
      "سعر topaz video",
      "رفع دقة الفيديو بالذكاء الاصطناعي",
      "topaz video العرض السحابي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يرفع Topaz Video دقة الفيديو ويزيل الضجيج ويضيف إطارات على GPU الخاصة بك، ووفق الشركة يكون العرض المحلي غير محدود في خطط سطح المكتب.** وهو تطبيق بالاشتراك لنظامي Windows وMac يعمل مستقلًا أو كإضافة. العرض السحابي بالأرصدة اختياري، وبعض النماذج سحابية فقط.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُجري Topaz Video العرض على حاسوبي الخاص؟",
        "answer": "بحسب الشركة المصنّعة، نعم: تقول الأسئلة الشائعة إنه يعمل محليًا على GPU الخاصة بك، وتتضمن خطط سطح المكتب عرضًا محليًا غير محدود. العرض السحابي خيار منفصل يستهلك أرصدة، وبعض النماذج سحابية فقط.",
        "bullets": [
          "يرفع العرض السحابي الفيديو إلى خوادم الشركة؛ وتقول الوثائق إن النتائج المكتملة تبقى على الخادم حتى 7 أيام.",
          "تكلّف خطة Personal ‏299 دولارًا سنويًا أو 39 دولارًا شهريًا مع التزام سنوي، وتكلّف Pro ‏699 دولارًا سنويًا، بحسب صفحة الأسعار لدى الشركة.",
          "تقول صفحة متطلبات النظام إن التطبيق يحتاج إلى الإنترنت بعد التثبيت للتفعيل وتنزيل النماذج والتحديثات والعرض السحابي."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Topaz Video",
        "anchor": "get-it"
      },
      {
        "label": "خطوات البدء مع Topaz Video",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "أي النماذج تعمل على جهازك",
        "anchor": "local-models"
      },
      {
        "label": "الخطط والأسعار",
        "anchor": "plans"
      },
      {
        "label": "GPU والسحابة والحدود",
        "anchor": "privacy"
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
            "text": "Topaz Video تطبيق لتحسين الفيديو يُجري العرض بحسب الشركة المصنّعة على GPU الخاصة بك ويوفّر أيضًا عرضًا سحابيًا بنظام الأرصدة."
          },
          {
            "type": "plain-terms",
            "text": "تحمّل فيديو وتختار نموذج تحسين ثم تعرضه على GPU الخاصة بك، أو ترسله إلى خوادم الشركة السحابية وتدفع بالأرصدة."
          }
        ],
        "items": [
          "هجين بحسب الشركة: عرض على GPU الخاصة بك مع عرض سحابي بنظام الأرصدة؛ وبعض النماذج سحابية فقط.",
          "المنصات: Windows 10 و11 وأجهزة Mac بمعالج من سلسلة M، بحسب صفحة متطلبات النظام.",
          "آخر إصدار اطّلعنا عليه: 1.8.0 نُشر في 11 ديسمبر 2026؛ وكانت الإصدارات السابقة تحمل اسم Topaz Video AI.",
          "الأسعار: اشتراكات فقط؛ Personal ‏299 دولارًا سنويًا وPro ‏699 دولارًا سنويًا، بحسب صفحة الأسعار.",
          "الشيفرة المصدرية: مغلقة، وتُرخَّص وفق اتفاقية الترخيص لدى الشركة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Topaz Video عمليًا. تستند هذه المراجعة إلى موقع الشركة ووثائقها ومنشور الإصدار ونصوصها القانونية."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Topaz Video",
        "content": [
          "**Topaz Video تطبيق مكتبي بالاشتراك؛ وتربط صفحة المنتج لدى الشركة بالتنزيل والخطط.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "البند": "الخطط والأسعار",
            "الرابط": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "البند": "متطلبات النظام",
            "الرابط": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "البند": "وثائق العرض السحابي",
            "الرابط": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "البند": "ملاحظات الإصدار (1.8.0)",
            "الرابط": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "البند": "اتفاقية الترخيص",
            "الرابط": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "البند": "سياسة الخصوصية (PDF)",
            "الرابط": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "بحسب منشور الإصدار، يستخدم Windows مثبّت MSI ويستخدم Mac مثبّت PKG. المتطلبات بحسب وثائق الشركة: macOS 13 أو أحدث على Mac بمعالج من سلسلة M، أو Windows 10 أو أحدث؛ وأرقام الذاكرة وGPU في قسم المتطلبات."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات البدء مع Topaz Video",
        "content": [
          "**تتبع الخطوات دليل البدء السريع للشركة.**"
        ],
        "numberedItems": [
          "قارن حاسوبك مع [متطلبات النظام](https://docs.topazlabs.com/topaz-video/system-requirements).",
          "نزّل المثبّت من حساب Topaz Labs وثبّته على قرص الإقلاع لا على قرص خارجي.",
          "فعّل التطبيق ببريد الشراء؛ فالتثبيت والتفعيل والتحديث تحتاج إلى إنترنت.",
          "في Neuroserver Model Manager اختر النماذج المراد تنزيلها؛ المعطّلة تتجاوز عتادك أو خطتك.",
          "استورد فيديو بالسحب والإفلات أو بـ Ctrl+I في Windows أو Cmd+I في Mac.",
          "ابدأ بإعداد جاهز أو من الصفر، وحدد دقة الإخراج ونوع الفيديو ثم النموذج؛ يقترح الدليل البدء بـ Proteus.",
          "اعرض معاينة (حتى 30 ثانية) ثم صدّر بالمرمّز والحاوية المختارين."
        ],
        "note": "المصدر: [دليل البدء السريع](https://docs.topazlabs.com/topaz-video/quick-start)، قُرئ في 1 يناير 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Topaz Video"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Topaz Video": "1.8.0"
          },
          {
            "البند": "آخر تحديث",
            "Topaz Video": "11 ديسمبر 2026 (منشور الإصدار)"
          },
          {
            "البند": "الترخيص",
            "Topaz Video": "تجاري، مغلق المصدر"
          },
          {
            "البند": "المنصة",
            "Topaz Video": "Windows وMac (سلسلة M)"
          },
          {
            "البند": "المعالجة",
            "Topaz Video": "عرض عبر GPU والسحابة (هجين بحسب الشركة)"
          },
          {
            "البند": "السعر",
            "Topaz Video": "Personal ‏299 دولارًا/سنة؛ Pro ‏699 دولارًا/سنة"
          },
          {
            "البند": "المطوّر",
            "Topaz Video": "Topaz Labs LLC (الولايات المتحدة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "ما يفعله Topaz Video",
        "content": [
          "**يحسّن Topaz Video الفيديو الموجود: تذكر صفحة المنتج إزالة ضجيج اللقطات منخفضة الإضاءة ورفع دقة فيديو الأرشيف إلى 4K واستعادة الوضوح وإضافة إطارات لحركة أكثر سلاسة.** تصفه الشركة بأنه «professional, AI-powered video enhancement software» وتقول إنه يعمل مستقلًا أو كإضافة؛ وتعرض الصفحة تكاملًا مع After Effects وDaVinci Resolve وتذكر لوحة لـ Adobe Premiere.",
          "يذكر منشور الإصدار نماذج Starlight وAstra وHyperion. أضاف الإصدار 1.8.0 نموذج Starlight Fast 3 للعرض على Nvidia وMac، وأتاح Starlight Sharp وHQ للعرض المحلي لجميع المشتركين، وقدّم Starlight Precise 2.7 للسحابة فقط في الوقت الحالي.",
          "بحسب منشور الإصدار، لا يمكن دمج عروض Starlight المحلية مع تحسينات أو مرشّحات إضافية، والمرشّحات التي تعمل مع Starlight وAstra سحابية فقط. Topaz Photo وTopaz Gigapixel منتجان منفصلان من الشركة نفسها."
        ]
      },
      "details": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**تحدد صفحة متطلبات النظام لدى الشركة macOS 13 أو Windows 10 كحد أدنى، وتقول إن عددًا قليلًا جدًا من العمليات يعمل بسرعة مقبولة على GPU مدمجة.** تحتاج نماذج Starlight إلى ذاكرة أكبر، وبعضها غير متاح للعرض المحلي على كل الأنظمة."
        ],
        "columns": [
          "المنصة",
          "الحد الأدنى",
          "الموصى به"
        ],
        "rows": [
          {
            "المنصة": "macOS",
            "الحد الأدنى": "macOS 13، سلسلة M، ذاكرة 16 GB، قرص 45 GB",
            "الموصى به": "macOS 26، M Pro/Max/Ultra، 32 GB+، 60 GB"
          },
          {
            "المنصة": "Windows",
            "الحد الأدنى": "Windows 10، ذاكرة 16 GB، GPU بذاكرة 6 GB، 45 GB",
            "الموصى به": "Windows 11، ذاكرة 32 GB+، VRAM ‏8 GB+، 60 GB"
          },
          {
            "المنصة": "Starlight Mini (Windows)",
            "الحد الأدنى": "NVIDIA 10 GB أو AMD 20 GB من VRAM، وذاكرة 32 GB",
            "الموصى به": "16 GB من VRAM أو أكثر (NVIDIA)"
          },
          {
            "المنصة": "Starlight Fast 3 (Mac)",
            "الحد الأدنى": "macOS 15، 16 GB",
            "الموصى به": "24 GB"
          },
          {
            "المنصة": "Starlight Fast 3 (Nvidia)",
            "الحد الأدنى": "VRAM ‏12 GB، ذاكرة 32 GB",
            "الموصى به": "VRAM ‏16 GB، ذاكرة 32 GB"
          }
        ],
        "note": "بحسب منشور الإصدار، يعمل Starlight Fast 3 محليًا على Nvidia وMac فقط (AMD «قريبًا») مع مشكلة معروفة تمنع تشغيله على بطاقات Nvidia بسعة 12 GB. وتذكر صفحة المتطلبات أن Starlight Sharp وHQ على Mac بالعرض السحابي فقط. معالجات Snapdragon والآلات الافتراضية ووحدات GPU الخارجية غير مدعومة."
      },
      "localModels": {
        "id": "local-models",
        "title": "أي النماذج تعمل على جهازك",
        "items": [
          "**العرض المحلي:** وفق الشركة تتضمن خطط سطح المكتب عرضًا محليًا غير محدود على GPU الخاصة بك.",
          "**سحابية فقط:** Astra 2 وStarlight Precise 2.7 بحسب صفحة المنتج.",
          "**Starlight Sharp وHQ:** محليًا لكل المشتركين منذ 1.8.0، لكن ليس بعد على Mac (ولا يدعم Sharp بطاقات AMD بعد) بحسب متطلبات النظام.",
          "**Starlight Fast 3:** محليًا على Nvidia وMac؛ ويذكر منشور الإصدار أن دعم AMD قادم قريبًا.",
          "**المرشحات الإضافية:** لا يمكن دمج العرض المحلي لنماذج Starlight مع تحسينات أو مرشحات أخرى."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "الخطط والأسعار",
        "content": [
          "**بحسب صفحة الأسعار لدى الشركة، يُباع Topaz Video بالاشتراك: تكلّف Personal ‏299 دولارًا سنويًا وPro ‏699 دولارًا سنويًا، مع خيارات شهرية.** قُرئت الأسعار في 24 ديسمبر 2026 وتُحاسَب بالدولار الأمريكي؛ ولا تذكر الصفحة ترخيصًا دائمًا."
        ],
        "columns": [
          "الخطة",
          "السعر",
          "تشمل"
        ],
        "rows": [
          {
            "الخطة": "Personal، شهري",
            "السعر": "59 دولارًا شهريًا",
            "تشمل": "استخدام تجاري محدود؛ 25 رصيدًا سحابيًا شهريًا"
          },
          {
            "الخطة": "Personal، التزام سنوي",
            "السعر": "39 دولارًا شهريًا",
            "تشمل": "الخطة نفسها مع التزام سنوي"
          },
          {
            "الخطة": "Personal، سنوي",
            "السعر": "299 دولارًا سنويًا",
            "تشمل": "الخطة نفسها، تُحاسَب مرة سنويًا"
          },
          {
            "الخطة": "Pro، التزام سنوي",
            "السعر": "74 دولارًا شهريًا",
            "تشمل": "استخدام تجاري كامل؛ 100 رصيد سحابي شهريًا"
          },
          {
            "الخطة": "Pro، سنوي",
            "السعر": "699 دولارًا سنويًا",
            "تشمل": "الخطة نفسها، تُحاسَب مرة سنويًا"
          }
        ],
        "note": "بحسب الشركة، يغطي «limited commercial use» الاستخدام الشخصي والتجاري للمؤسسات التي تقل إيراداتها السنوية عن مليون دولار أمريكي؛ وتقول اتفاقية الترخيص إن موظفي المؤسسات الأكبر يحتاجون إلى ترخيص Pro. تقول صفحة المنتج إن الأرصدة الشهرية تنتهي صلاحيتها في نهاية كل شهر، ويمكن شراء أرصدة إضافية منفصلة، وإن حزمة Topaz Studio مع تطبيقات أخرى تُسعَّر على حدة."
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU والسحابة والحدود",
        "content": [
          "**بحسب الشركة، العرض على GPU الخاصة بك يُبقي الملفات على حاسوبك، بينما يرفعها العرض السحابي.**"
        ],
        "items": [
          "تقول الأسئلة الشائعة إن Topaz Video «runs locally on your GPU»، وتقول صفحة المنتج عن العرض المحلي: «Your files never leave your computer.»",
          "يعالج العرض السحابي الفيديو على خوادم العرض لدى الشركة؛ وتعرض الوثائق حالة في قائمة الانتظار لرفع الفيديو إلى السحابة وتقول إن النتائج المكتملة تبقى على الخادم حتى 7 أيام.",
          "تستهلك مهام السحابة أرصدة؛ وبحسب الوثائق تعتمد التكلفة على الدقة ومعدل الإطارات وطول الفيديو والنموذج.",
          "تحمل النماذج السحابية فقط رمز سحابة داخل التطبيق؛ وتذكر صفحة المنتج Astra 2 وStarlight Precise 2.7، وتذكر صفحة المتطلبات أن Starlight Sharp وHQ على Mac بالعرض السحابي فقط.",
          "تقول صفحة متطلبات النظام إن التطبيق يحتاج إلى الإنترنت بعد التثبيت للتفعيل وتنزيل النماذج والتحديثات والعرض السحابي؛ ولا تذكر هل يعمل العرض المحلي دون اتصال.",
          "بحسب ملف PDF لسياسة الخصوصية لدى الشركة (بتاريخ 15 سبتمبر 2025)، لن تستخدم Topaz Labs محتواك الإعلامي، بما فيه الصور والفيديو، لتدريب نماذجها دون موافقتك المسبقة، وتتيح استخدام بيانات مشتقة منزوعة الهوية أو مجمّعة أو اصطناعية لتحسين خوارزمياتها.",
          "قبل إرسال لقطات لأشخاص آخرين أو مواد عملاء إلى العرض السحابي، راجع سياسة الخصوصية لدى الشركة والتزاماتك الخاصة؛ وهذا ليس استشارة قانونية."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**مقاطع قديمة بدقة 4K.** تذكر صفحة المنتج رفع دقة فيديو الأرشيف.",
          "**حركة أنعم أو بطيئة.** يضيف استيفاء الإطارات إطارات جديدة.",
          "**داخل برنامج المونتاج.** يعمل كإضافة؛ وتعرض الصفحة After Effects وDaVinci Resolve.",
          "**مقاطع طويلة على حاسوب محمول ضعيف.** تقترح الوثائق العرض السحابي للمقاطع من 30 دقيقة فأكثر؛ وهو يستهلك أرصدة ويرفع الملف."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التثبيت على قرص خارجي.** يقول الدليل إن التطبيق يجب أن يكون على قرص الإقلاع.",
          "**نقل مجلدات النماذج أو المشاريع.** تذكر صفحة استكشاف الأخطاء أن ذلك يسبب نماذج مفقودة وأخطاء تصدير.",
          "**تكديس المرشحات.** يوصي الدليل بمرشحين كحد أقصى لكل ملف لأداء أسرع.",
          "**نفاد الذاكرة.** أغلق التطبيقات الأخرى أو قلّل الملفات أو المرشحات أو خفّض استخدام الذاكرة في التفضيلات.",
          "**حجب تنزيل النماذج.** تحقق من أن VPN أو الوكيل أو الجدار الناري أو مضاد الفيروسات لا يحجب التطبيق.",
          "**نسيان تنزيل نتائج السحابة.** تُحذف بعد 7 أيام."
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video مقابل البدائل",
        "content": [
          "أدوات رفع الدقة هذه موجودة أيضًا في الدليل؛ وLocalSR وحده يعالج الفيديو كذلك."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Topaz Video",
            "اخترها عندما": "تحسّن الفيديو على Windows أو Mac وتقبل الاشتراك",
            "السعر": "اشتراك"
          },
          {
            "الأداة": "[LocalSR](/ar/power-local-llm/localsr-review)",
            "اخترها عندما": "تريد أداة مفتوحة المصدر لرفع دقة الصور والفيديو",
            "السعر": "انظر المراجعة"
          },
          {
            "الأداة": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "اخترها عندما": "تريد أداة مفتوحة المصدر لرفع دقة الصور على سطح المكتب",
            "السعر": "انظر المراجعة"
          },
          {
            "الأداة": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "اخترها عندما": "تريد أداة لرفع دقة الصور بسطر الأوامر",
            "السعر": "انظر المراجعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل Topaz Video على حاسوبي الخاص؟",
            "a": "بحسب الشركة المصنّعة، نعم: تقول الأسئلة الشائعة إنه يعمل محليًا على GPU الخاصة بك، وتتضمن خطط سطح المكتب عرضًا محليًا غير محدود. بعض النماذج سحابية فقط، ويستهلك العرض السحابي أرصدة."
          },
          {
            "q": "هل يعمل Topaz Video دون اتصال بالإنترنت؟",
            "a": "تقول صفحة متطلبات النظام لدى الشركة إن التطبيق يحتاج إلى الإنترنت بعد التثبيت للتفعيل وتنزيل النماذج والتحديثات والعرض السحابي. ولا تذكر هل يعمل العرض المحلي دون اتصال."
          },
          {
            "q": "كم يكلّف Topaz Video؟",
            "a": "بحسب صفحة الأسعار لدى الشركة، تكلّف Personal ‏299 دولارًا سنويًا أو 39 دولارًا شهريًا مع التزام سنوي أو 59 دولارًا شهريًا؛ وتكلّف Pro ‏699 دولارًا سنويًا أو 74 دولارًا شهريًا مع التزام سنوي. جميع الخيارات المدرجة اشتراكات."
          },
          {
            "q": "هل Topaz Video مفتوح المصدر؟",
            "a": "لا. تنص اتفاقية الترخيص لدى الشركة على أن خدماتها تُقدَّم بموجب ترخيص ولا تُباع، والتطبيق مغلق المصدر."
          },
          {
            "q": "هل كان Topaz Video يسمى Topaz Video AI؟",
            "a": "تُظهر منشورات الإصدارات لدى الشركة الاسم السابق Topaz Video AI (الإصدارات 7.x) قبل Topaz Video 1.x. وتوجد الوثائق القديمة في قسم قديم منفصل عن Video AI."
          },
          {
            "q": "ما الحاسوب الذي يحتاجه؟",
            "a": "بحسب وثائق الشركة، الحد الأدنى ذاكرة 16 GB مع macOS 13 على Mac بمعالج من سلسلة M، أو Windows 10 مع GPU مخصصة بذاكرة 6 GB. وتحتاج نماذج Starlight إلى ذاكرة أكبر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Topaz Video من يحسّنون الفيديو أو يرفعون دقته على Windows أو Mac ويريدون، بحسب الشركة، العرض على GPU الخاصة بهم مع عرض سحابي اختياري.",
          "التحفظات: أسعار بالاشتراك فقط، ونماذج سحابية فقط تستهلك أرصدة وترفع الفيديو، وحد أدنى أعلى للعتاد مع نماذج Starlight، وشيفرة مغلقة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج Topaz Video](https://www.topazlabs.com/topaz-video) — الوصف والأسئلة الشائعة والعرض المحلي والسحابي والأرصدة.",
          "[الأسعار](https://www.topazlabs.com/pricing) — الخطط والأسعار.",
          "[متطلبات النظام](https://docs.topazlabs.com/topaz-video/system-requirements) — أنظمة التشغيل والذاكرة وGPU ومتطلبات Starlight.",
          "[العرض السحابي](https://docs.topazlabs.com/topaz-video/cloud-rendering) — الأرصدة والرفع والاحتفاظ بالنتائج.",
          "[منشور إصدار Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — الإصدار والتاريخ والنماذج والمثبّتات.",
          "[اتفاقية الترخيص](https://topazlabs.com/eula) — شروط الترخيص وعنوان الشركة والقانون الواجب التطبيق.",
          "[سياسة الخصوصية (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — المحتوى الإعلامي وتدريب الذكاء الاصطناعي."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصور والفيديو بنماذج محلية](/ar/power-local-llm/local-llm-images-video-compared) — أدوات الصور والفيديو جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "heroImage": "/images/topaz-video-review-hero-ko.webp",
    "title": "Topaz Video 리뷰: 내 GPU에서 하는 AI 업스케일",
    "seoTitle": "Topaz Video 리뷰: 내 GPU에서 하는 AI 업스케일",
    "intro": "Topaz Video는 AI 모델로 영상을 업스케일하고 화질을 다듬는 Windows·Mac용 데스크톱 앱입니다. 제조사에 따르면 사용자의 GPU에서 렌더링할 수 있고, 크레딧 방식의 클라우드 렌더링도 제공합니다. 이 리뷰는 지원 환경, 가격, 내 컴퓨터에 남는 것과 온라인으로 전송되는 것을 다룹니다.",
    "metaDescription": "Topaz Video는 제조사에 따르면 내 GPU에서 영상을 업스케일하고 노이즈를 제거합니다. 시작 방법, 필요 사양, 로컬·클라우드 모델, 연 299달러부터인 요금을 정리했습니다.",
    "twitterDescription": "Topaz Video 리뷰: 제조사에 따르면 내 GPU에서 AI 업스케일, 로컬 렌더링 무제한. 클라우드는 선택, 구독제.",
    "audience": "Windows나 Mac에서 영상을 업스케일하거나 노이즈를 제거하거나 복원하면서, 어떤 Topaz Video 모델이 내 GPU에서 렌더링되고 어떤 모델이 클라우드 크레딧을 쓰는지, 요금제가 얼마인지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "topaz video review",
    "targetKeywords": [
      "topaz video 리뷰",
      "topaz video ai",
      "topaz video 가격",
      "ai 영상 업스케일러",
      "topaz video 클라우드 렌더링"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Topaz Video는 AI 업스케일, 노이즈 제거, 프레임 보간을 내 GPU에서 실행하며, 제조사에 따르면 데스크톱 요금제의 로컬 렌더링은 무제한입니다.** Windows·Mac용 구독 앱으로 단독 실행이나 플러그인으로 씁니다. 크레딧 방식 클라우드 렌더링은 선택 사항이며 일부 모델은 클라우드 전용입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Topaz Video는 내 컴퓨터에서 렌더링하나요?",
        "answer": "제조사에 따르면 그렇습니다. FAQ는 GPU에서 로컬로 실행된다고 하며, 데스크톱 요금제에는 무제한 로컬 렌더링이 포함됩니다. 클라우드 렌더링은 크레딧을 쓰는 별도 옵션이고, 일부 모델은 클라우드 전용입니다.",
        "bullets": [
          "클라우드 렌더링은 영상을 제조사 서버에 업로드하며, 문서에 따르면 완료된 렌더 결과는 서버에 최대 7일간 남습니다.",
          "제조사 가격 페이지에 따르면 Personal은 연 $299 또는 연간 약정 시 월 $39, Pro는 연 $699입니다.",
          "시스템 요구 사항 페이지에 따르면 설치 후에도 활성화, 모델 다운로드, 업데이트, 클라우드 렌더링을 위해 인터넷 연결이 필요합니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Topaz Video 받기",
        "anchor": "get-it"
      },
      {
        "label": "Topaz Video 시작하기",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-topaz-video"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "내 컴퓨터에서 실행되는 모델",
        "anchor": "local-models"
      },
      {
        "label": "요금제와 가격",
        "anchor": "plans"
      },
      {
        "label": "GPU·클라우드와 한계",
        "anchor": "privacy"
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
            "text": "Topaz Video는 영상 화질 개선 앱으로, 제조사에 따르면 사용자의 GPU에서 렌더링할 수 있고 크레딧 방식의 클라우드 렌더링도 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "영상을 불러와 개선 모델을 고른 뒤 내 GPU에서 렌더링하거나, 제조사의 클라우드 서버로 보내고 크레딧으로 결제합니다."
          }
        ],
        "items": [
          "제조사에 따르면 하이브리드: 내 GPU에서 렌더링하고, 크레딧 방식의 클라우드 렌더링도 제공합니다. 일부 모델은 클라우드 전용입니다.",
          "플랫폼: 시스템 요구 사항 페이지에 따르면 Windows 10·11, M 시리즈 칩이 탑재된 Mac.",
          "확인한 최신 버전: 1.8.0, 2026년 12월 11일 게시. 이전 릴리스의 이름은 Topaz Video AI였습니다.",
          "가격: 구독만 제공. 가격 페이지에 따르면 Personal 연 $299, Pro 연 $699.",
          "소스 코드: 비공개이며 제조사의 라이선스 계약에 따라 제공됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Topaz Video를 직접 테스트하지 않았습니다. 이 리뷰는 제조사의 웹사이트, 문서, 릴리스 게시글, 법적 문서에 근거합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Topaz Video 받기",
        "content": [
          "**Topaz Video는 구독형 데스크톱 앱이며, 제조사의 제품 페이지에서 다운로드와 요금제로 이동할 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[topazlabs.com/topaz-video](https://www.topazlabs.com/topaz-video)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[topazlabs.com/pricing](https://www.topazlabs.com/pricing)"
          },
          {
            "항목": "시스템 요구 사항",
            "링크": "[docs.topazlabs.com/topaz-video/system-requirements](https://docs.topazlabs.com/topaz-video/system-requirements)"
          },
          {
            "항목": "클라우드 렌더링 문서",
            "링크": "[docs.topazlabs.com/topaz-video/cloud-rendering](https://docs.topazlabs.com/topaz-video/cloud-rendering)"
          },
          {
            "항목": "릴리스 노트(1.8.0)",
            "링크": "[Topaz Video 1.8.0](https://community.topazlabs.com/t/topaz-video-1-8-0/106153)"
          },
          {
            "항목": "라이선스 계약",
            "링크": "[topazlabs.com/eula](https://topazlabs.com/eula)"
          },
          {
            "항목": "개인정보 처리방침(PDF)",
            "링크": "[downloads.topazlabs.com (PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf)"
          }
        ],
        "note": "릴리스 게시글에 따르면 Windows는 MSI 설치 파일, Mac은 PKG 설치 파일을 사용합니다. 제조사 문서의 요구 사항은 M 시리즈 Mac의 macOS 13 이상 또는 Windows 10 이상이며, 메모리와 GPU 수치는 요구 사항 절에 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Topaz Video 시작하기",
        "content": [
          "**제조사의 빠른 시작 가이드를 따른 순서입니다.**"
        ],
        "numberedItems": [
          "[시스템 요구 사항](https://docs.topazlabs.com/topaz-video/system-requirements)과 내 컴퓨터를 비교합니다.",
          "Topaz Labs 계정에서 설치 파일을 받아 외장 드라이브가 아닌 시동 디스크에 설치합니다.",
          "구매에 쓴 이메일 계정으로 활성화합니다. 설치, 활성화, 업데이트에는 인터넷이 필요합니다.",
          "Neuroserver Model Manager에서 내려받을 모델을 고릅니다. 회색 항목은 하드웨어나 요금제 조건을 넘습니다.",
          "드래그 앤 드롭 또는 Ctrl+I(Windows), Cmd+I(Mac)로 영상을 불러옵니다.",
          "프리셋이나 빈 상태에서 시작해 출력 해상도와 영상 유형을 정하고 모델을 고릅니다. 가이드는 Proteus부터 권합니다.",
          "미리보기(최대 30초)를 확인한 뒤 원하는 인코더와 컨테이너로 내보냅니다."
        ],
        "note": "출처: [빠른 시작](https://docs.topazlabs.com/topaz-video/quick-start), 2027년 1월 1일 확인."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Topaz Video"
        ],
        "rows": [
          {
            "항목": "버전",
            "Topaz Video": "1.8.0"
          },
          {
            "항목": "최근 업데이트",
            "Topaz Video": "2026년 12월 11일(릴리스 게시글)"
          },
          {
            "항목": "라이선스",
            "Topaz Video": "상용, 비공개 소스"
          },
          {
            "항목": "플랫폼",
            "Topaz Video": "Windows, Mac(M 시리즈)"
          },
          {
            "항목": "처리 방식",
            "Topaz Video": "GPU·클라우드 렌더링(제조사 기준 하이브리드)"
          },
          {
            "항목": "가격",
            "Topaz Video": "Personal 연 $299, Pro 연 $699"
          },
          {
            "항목": "개발자",
            "Topaz Video": "Topaz Labs LLC(미국)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-topaz-video",
        "title": "Topaz Video가 하는 일",
        "content": [
          "**Topaz Video는 기존 영상을 개선합니다. 제품 페이지는 저조도 영상의 노이즈 제거, 보관 영상의 4K 업스케일, 초점 복원, 더 부드러운 움직임을 위한 프레임 추가를 나열합니다.** 제조사는 이를 “professional, AI-powered video enhancement software”라고 부르며 단독 실행 또는 플러그인으로 쓸 수 있다고 합니다. 페이지에는 After Effects와 DaVinci Resolve 연동이 표시되고 Adobe Premiere 패널도 나열됩니다.",
          "릴리스 게시글은 Starlight, Astra, Hyperion 모델을 언급합니다. 버전 1.8.0은 Nvidia와 Mac용 Starlight Fast 3을 추가하고, Starlight Sharp와 HQ를 모든 구독자에게 로컬 렌더링으로 제공했으며, Starlight Precise 2.7을 당분간 클라우드 전용으로 도입했습니다.",
          "릴리스 게시글에 따르면 로컬 Starlight 렌더링은 다른 개선 기능이나 필터와 함께 쓸 수 없고, Starlight와 Astra에서 작동하는 필터는 클라우드 전용입니다. Topaz Photo와 Topaz Gigapixel은 같은 제조사의 별도 제품입니다."
        ]
      },
      "details": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**제조사의 시스템 요구 사항 페이지는 최소 사양으로 macOS 13 또는 Windows 10을 제시하며, 내장 GPU에서 실용적인 속도로 돌아가는 처리는 극히 일부라고 설명합니다.** Starlight 모델은 더 많은 메모리가 필요하고, 일부는 모든 시스템에서 로컬 렌더링을 지원하지 않습니다."
        ],
        "columns": [
          "플랫폼",
          "최소",
          "권장"
        ],
        "rows": [
          {
            "플랫폼": "macOS",
            "최소": "macOS 13, M 시리즈, RAM 16GB, 디스크 45GB",
            "권장": "macOS 26, M Pro/Max/Ultra, 32GB 이상, 60GB"
          },
          {
            "플랫폼": "Windows",
            "최소": "Windows 10, RAM 16GB, VRAM 6GB GPU, 45GB",
            "권장": "Windows 11, RAM 32GB 이상, VRAM 8GB 이상, 60GB"
          },
          {
            "플랫폼": "Starlight Mini (Windows)",
            "최소": "NVIDIA 10GB 또는 AMD 20GB VRAM, RAM 32GB",
            "권장": "VRAM 16GB 이상(NVIDIA)"
          },
          {
            "플랫폼": "Starlight Fast 3(Mac)",
            "최소": "macOS 15, 16GB",
            "권장": "24GB"
          },
          {
            "플랫폼": "Starlight Fast 3(Nvidia)",
            "최소": "VRAM 12GB, RAM 32GB",
            "권장": "VRAM 16GB, RAM 32GB"
          }
        ],
        "note": "릴리스 게시글에 따르면 Starlight Fast 3의 로컬 렌더링은 Nvidia와 Mac에서만 되고(AMD는 곧 지원 예정), 12GB Nvidia 카드에서 실행되지 않는 알려진 문제가 있습니다. 요구 사항 페이지는 Mac의 Starlight Sharp와 HQ를 클라우드 렌더링 전용으로 나열합니다. Snapdragon 프로세서, 가상 머신, 외장 GPU는 지원되지 않습니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "내 컴퓨터에서 실행되는 모델",
        "items": [
          "**로컬 렌더링:** 제조사에 따르면 데스크톱 요금제에는 내 GPU에서의 무제한 로컬 렌더링이 포함됩니다.",
          "**클라우드 전용:** 제품 페이지에 따르면 Astra 2와 Starlight Precise 2.7입니다.",
          "**Starlight Sharp와 HQ:** 1.8.0부터 모든 구독자가 로컬로 쓸 수 있으나, 시스템 요구 사항상 Mac은 아직 지원되지 않습니다(Sharp는 AMD GPU도 미지원).",
          "**Starlight Fast 3:** Nvidia와 Mac에서 로컬 실행되며, 릴리스 게시글은 AMD를 곧 지원한다고 표시합니다.",
          "**추가 필터:** 로컬 Starlight 렌더링은 다른 향상 기능이나 필터와 함께 쓸 수 없습니다."
        ]
      },
      "pricing": {
        "id": "plans",
        "title": "요금제와 가격",
        "content": [
          "**제조사의 가격 페이지에 따르면 Topaz Video는 구독으로 판매되며, Personal은 연 $299, Pro는 연 $699이고 월 결제 옵션도 있습니다.** 가격은 2026년 12월 24일에 확인했고 미국 달러로 청구되며, 페이지에 영구 라이선스는 나와 있지 않습니다."
        ],
        "columns": [
          "요금제",
          "가격",
          "포함 내용"
        ],
        "rows": [
          {
            "요금제": "Personal, 월 결제",
            "가격": "월 $59",
            "포함 내용": "제한적 상업 이용, 클라우드 크레딧 월 25"
          },
          {
            "요금제": "Personal, 연간 약정",
            "가격": "월 $39",
            "포함 내용": "같은 요금제, 연간 약정"
          },
          {
            "요금제": "Personal, 연 결제",
            "가격": "연 $299",
            "포함 내용": "같은 요금제, 연 1회 청구"
          },
          {
            "요금제": "Pro, 연간 약정",
            "가격": "월 $74",
            "포함 내용": "전면적 상업 이용, 클라우드 크레딧 월 100"
          },
          {
            "요금제": "Pro, 연 결제",
            "가격": "연 $699",
            "포함 내용": "같은 요금제, 연 1회 청구"
          }
        ],
        "note": "제조사에 따르면 “limited commercial use”는 연 매출 100만 달러 미만 조직의 개인·상업적 사용을 뜻하고, 라이선스 계약에 따르면 그보다 큰 조직의 직원은 Pro 라이선스가 필요합니다. 제품 페이지는 월별 크레딧이 월말에 소멸하고, 추가 크레딧은 별도로 구매할 수 있으며, 다른 앱이 포함된 Topaz Studio 번들은 따로 가격이 매겨진다고 안내합니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "GPU·클라우드와 한계",
        "content": [
          "**제조사에 따르면 내 GPU에서 렌더링하면 파일이 내 컴퓨터에 남고, 클라우드 렌더링은 파일을 업로드합니다.**"
        ],
        "items": [
          "FAQ는 Topaz Video가 “runs locally on your GPU”라고 하며, 제품 페이지는 로컬 렌더링에 대해 “Your files never leave your computer.”라고 말합니다.",
          "클라우드 렌더링은 제조사의 렌더링 서버에서 영상을 처리합니다. 문서에는 영상을 클라우드에 업로드하는 대기열 상태가 나오며, 완료된 렌더 결과는 서버에 최대 7일간 남는다고 합니다.",
          "클라우드 작업은 크레딧을 사용하며, 문서에 따르면 비용은 해상도, 프레임 속도, 영상 길이, 모델에 따라 달라집니다.",
          "클라우드 전용 모델에는 앱에 구름 기호가 붙습니다. 제품 페이지는 Astra 2와 Starlight Precise 2.7을 언급하고, 요구 사항 페이지는 Mac의 Starlight Sharp와 HQ를 클라우드 렌더링 전용으로 나열합니다.",
          "시스템 요구 사항 페이지에 따르면 설치 후에도 활성화, 모델 다운로드, 업데이트, 클라우드 렌더링을 위해 인터넷 연결이 필요하며, 로컬 렌더링이 연결 없이 작동하는지는 밝히지 않습니다.",
          "제조사의 개인정보 처리방침 PDF(2025년 9월 15일자)에 따르면 Topaz Labs는 이미지와 영상을 포함한 사용자의 미디어 콘텐츠를 사전 동의 없이 AI 모델 학습에 쓰지 않으며, 그로부터 파생된 비식별·집계·합성 데이터는 알고리즘 개선에 쓸 수 있습니다.",
          "다른 사람이 나온 영상이나 고객 자료를 클라우드 렌더링으로 보내기 전에 제조사의 개인정보 처리방침과 본인의 의무를 확인하세요. 법률 자문이 아닙니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**오래된 영상을 4K로.** 제품 페이지는 아카이브 영상 업스케일을 예로 듭니다.",
          "**더 부드러운 움직임이나 슬로모션.** 프레임 보간으로 중간 프레임을 추가합니다.",
          "**편집 프로그램 안에서.** 플러그인으로 쓸 수 있으며 제품 페이지는 After Effects와 DaVinci Resolve를 보여 줍니다.",
          "**약한 노트북의 긴 영상.** 문서는 30분 이상 영상에 클라우드 렌더링을 권합니다. 크레딧이 들고 파일이 업로드됩니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**외장 드라이브에 설치하기.** 가이드는 시동 디스크에 설치해야 한다고 안내합니다.",
          "**모델·프로젝트 폴더 옮기기.** 문제 해결 페이지에 따르면 모델 누락과 내보내기 오류가 생길 수 있습니다.",
          "**필터를 너무 많이 겹치기.** 속도를 위해 파일당 두 개까지가 권장됩니다.",
          "**메모리 부족.** 다른 앱을 닫고 파일이나 필터를 줄이거나 환경설정에서 메모리 사용량을 낮춥니다.",
          "**모델 다운로드 차단.** VPN, 프록시, 방화벽, 백신이 앱을 막는지 확인합니다.",
          "**클라우드 결과를 받지 않기.** 완료된 클라우드 렌더는 7일 뒤 삭제됩니다."
        ],
        "note": "[Docs](https://docs.topazlabs.com/topaz-video/troubleshooting)"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Topaz Video와 대안 비교",
        "content": [
          "디렉터리에는 다음 업스케일 도구도 있습니다. 영상까지 처리하는 것은 LocalSR뿐입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Topaz Video",
            "이럴 때 선택": "Windows나 Mac에서 영상을 개선하고 구독을 받아들일 수 있을 때",
            "가격": "구독"
          },
          {
            "도구": "[LocalSR](/ko/power-local-llm/localsr-review)",
            "이럴 때 선택": "오픈소스 이미지·영상 업스케일러가 필요할 때",
            "가격": "리뷰 참고"
          },
          {
            "도구": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "이럴 때 선택": "데스크톱용 오픈소스 이미지 업스케일러가 필요할 때",
            "가격": "리뷰 참고"
          },
          {
            "도구": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "이럴 때 선택": "명령줄 이미지 업스케일러가 필요할 때",
            "가격": "리뷰 참고"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Topaz Video는 내 컴퓨터에서 실행되나요?",
            "a": "제조사에 따르면 그렇습니다. FAQ는 GPU에서 로컬로 실행된다고 하며, 데스크톱 요금제에는 무제한 로컬 렌더링이 포함됩니다. 일부 모델은 클라우드 전용이고 클라우드 렌더링은 크레딧을 씁니다."
          },
          {
            "q": "Topaz Video는 오프라인에서 작동하나요?",
            "a": "제조사의 시스템 요구 사항 페이지에 따르면 설치 후에도 활성화, 모델 다운로드, 업데이트, 클라우드 렌더링을 위해 인터넷 연결이 필요합니다. 로컬 렌더링이 연결 없이 작동하는지는 밝히지 않습니다."
          },
          {
            "q": "Topaz Video는 얼마인가요?",
            "a": "제조사의 가격 페이지에 따르면 Personal은 연 $299, 연간 약정 시 월 $39, 또는 월 $59이고, Pro는 연 $699 또는 연간 약정 시 월 $74입니다. 나열된 옵션은 모두 구독입니다."
          },
          {
            "q": "Topaz Video는 오픈소스인가요?",
            "a": "아닙니다. 제조사의 라이선스 계약에 따르면 서비스는 라이선스로 제공되고 판매되지 않으며, 앱은 비공개 소스입니다."
          },
          {
            "q": "Topaz Video의 예전 이름이 Topaz Video AI였나요?",
            "a": "제조사의 릴리스 게시글에는 Topaz Video 1.x 이전의 이름으로 Topaz Video AI(7.x 버전)가 나옵니다. 이전 문서는 Video AI용 별도 레거시 영역에 있습니다."
          },
          {
            "q": "어떤 컴퓨터가 필요한가요?",
            "a": "제조사 문서에 따르면 최소 요구 사항은 M 시리즈 Mac의 macOS 13과 RAM 16GB, 또는 VRAM 6GB 전용 GPU가 있는 Windows 10입니다. Starlight 모델은 더 많은 메모리가 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Topaz Video는 Windows나 Mac에서 영상을 개선하거나 업스케일하면서, 제조사에 따르면 자신의 GPU에서 렌더링하고 필요하면 클라우드 렌더링도 쓰고 싶은 분에게 맞습니다.",
          "유의할 점: 구독으로만 판매되는 가격, 크레딧을 쓰고 영상을 업로드하는 클라우드 전용 모델, Starlight 모델의 더 높은 하드웨어 요구 사항, 비공개 소스입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Topaz Video 제품 페이지](https://www.topazlabs.com/topaz-video) — 설명, FAQ, 로컬·클라우드 렌더링, 크레딧.",
          "[가격](https://www.topazlabs.com/pricing) — 요금제와 가격.",
          "[시스템 요구 사항](https://docs.topazlabs.com/topaz-video/system-requirements) — 운영체제, 메모리, GPU, Starlight 요구 사항.",
          "[클라우드 렌더링](https://docs.topazlabs.com/topaz-video/cloud-rendering) — 크레딧, 업로드, 렌더 결과 보관.",
          "[Topaz Video 1.8.0 릴리스 게시글](https://community.topazlabs.com/t/topaz-video-1-8-0/106153) — 버전, 날짜, 모델, 설치 파일.",
          "[라이선스 계약](https://topazlabs.com/eula) — 라이선스 조건, 회사 주소, 준거법.",
          "[개인정보 처리방침(PDF)](https://downloads.topazlabs.com/web-assets/Topaz%20-%20Privacy%20Policy%20Updated%20August%202025.pdf) — 미디어 콘텐츠와 AI 학습."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지·영상 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
