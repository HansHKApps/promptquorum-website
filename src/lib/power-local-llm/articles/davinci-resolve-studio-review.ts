// DaVinci Resolve Studio Review: the AI tools (DaVinci Neural Engine) of Blackmagic Design's paid video editor (hybrid)
// Slug: davinci-resolve-studio-review
// Companion to: openchatcut-review, orcah-studio-review, upscayl-review
// Sources: the maker's own pages at blackmagicdesign.com (Studio page, product overview, AI page, What's New, readme 21.2 updated 2026-11-04, release-notes summary listing 21.2.2,
// New Features Guide 21 PDF dated April 2026, privacy policy, national Studio pages for DE/FR/ES/JP/KR/BR/CN) and the App Store listing of DaVinci Resolve for iPad, all read 2026-12-24.
// NOT hands-on tested: PromptQuorum did not install or run the software. The 14 December 2026 date for 21.2.2 comes from press reports (the maker's summary page lists the version without a date).
// Prices: read on the maker's national pages (DE 305 EUR incl. VAT, FR/ES 255 EUR, JP 51,980 JPY incl. tax, KR 492,800 KRW, BR and US pages in USD); every maker statement is attributed in all 9 locales.
// Stale-project warning is OFF (21.2.2 dated 2026-12-14).

import { authorPerson } from '@/lib/author'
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-en.webp",
    "title": "DaVinci Resolve Studio Review: AI Footage Search and Neural Engine Tools",
    "seoTitle": "DaVinci Resolve Studio Review: AI Search for Your Footage",
    "intro": "DaVinci Resolve Studio is the paid version of Blackmagic Design's video editing, colour and audio suite. This review covers its AI tools, which the maker calls the DaVinci Neural Engine, how to set them up, what they need and where they run according to the maker.",
    "metaDescription": "DaVinci Resolve Studio review: IntelliSearch finds people and objects in your clips, per the maker. AI tools, setup, requirements, price and pitfalls.",
    "twitterDescription": "DaVinci Resolve Studio review: AI footage search, Neural Engine tools, setup, requirements and price, from the maker's pages.",
    "audience": "Video editors, colourists and photographers who want to know which AI tools the paid Studio version adds, what the maker says about where those tools run and what the software needs.",
    "readTime": "9 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DaVinci Resolve Studio review",
    "targetKeywords": [
      "davinci resolve studio review",
      "davinci resolve neural engine",
      "davinci resolve ai tools",
      "davinci resolve studio vs free",
      "davinci resolve intellisearch",
      "davinci resolve studio price"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**DaVinci Resolve Studio puts AI footage search inside a full video editor: according to Blackmagic Design, IntelliSearch finds people and objects in your clips with an AI model you download to your computer.** Version 21.2.2 (14 December 2026) is the paid, closed-source edition, and the maker offers a free version to start with.",
    "quickAnswerTop": {
      "en": {
        "question": "Do the DaVinci Resolve Studio AI tools run on my own computer?",
        "answer": "The maker's New Features Guide says tools such as IntelliSearch and the Speech Generator need an AI model downloaded through the Extras Download Manager and then work on your computer, but the maker's product pages do not say in general where every AI tool runs.",
        "bullets": [
          "The maker says IntelliSearch needs a model download first; you then analyse the clips in your Media Pool and wait for your computer to finish.",
          "The maker describes its Neural Engine as using \"the latest GPU innovations for AI and deep learning\".",
          "Since version 21.1 the maker also supports connecting AI assistants such as Claude, Claude Code and ChatGPT Codex; its pages do not say where those assistants process data."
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
        "label": "Get DaVinci Resolve Studio",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Studio Is",
        "anchor": "what-is"
      },
      {
        "label": "The AI Tools",
        "anchor": "ai-tools"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Set Up Studio and Its AI Models",
        "anchor": "setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Where the AI Runs",
        "anchor": "where-ai-runs"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Price",
        "anchor": "pricing"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DaVinci Resolve Studio is the paid version of Blackmagic Design's video suite; according to the maker, it includes the DaVinci Neural Engine AI tools."
          },
          {
            "type": "plain-terms",
            "text": "The maker says several of these tools use AI models that you download to your computer; it also supports connecting external AI assistants, and its pages do not say where those process data."
          }
        ],
        "items": [
          "Hybrid: according to the maker's guide, several AI tools use models downloaded to your computer; connected AI assistants are separate, and the maker's pages do not say where they process data.",
          "Maintenance: version 21.2.2; the maker's readme is dated 14 December 2026.",
          "Licence: closed source; the maker sells Studio as a paid licence and offers a separate free version.",
          "Cost: $295 on the maker's US page; its national pages list prices in local currencies.",
          "Platforms: Apple silicon Macs, Windows and Linux; advanced AI tools need at least 16 GB memory on Mac and 16 GB VRAM on Windows and Linux, per the maker."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, tested or audited DaVinci Resolve Studio. Statements about AI tools, where they run, system requirements and prices are the maker's own. Footage and audio can contain other people's faces and voices; AI tools such as face recognition and speech generation raise consent and data-protection questions that are yours to check (not legal advice)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get DaVinci Resolve Studio",
        "content": [
          "**DaVinci Resolve Studio is a download from the maker's website for Mac, Windows and Linux; the maker sells it as a paid licence and also offers a separate free version.** The maker's release notes say Studio needs a license dongle, a Blackmagic Cloud license or a software activation code."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Studio page",
            "Link": "[blackmagicdesign.com/products/davinciresolve/studio](https://www.blackmagicdesign.com/products/davinciresolve/studio)"
          },
          {
            "Item": "Product overview",
            "Link": "[blackmagicdesign.com/products/davinciresolve](https://www.blackmagicdesign.com/products/davinciresolve)"
          },
          {
            "Item": "AI Neural Engine page",
            "Link": "[blackmagicdesign.com/products/davinciresolve/ai](https://www.blackmagicdesign.com/products/davinciresolve/ai)"
          },
          {
            "Item": "Release notes (readme)",
            "Link": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "Item": "New Features Guide 21 (PDF)",
            "Link": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[blackmagicdesign.com/privacy](https://www.blackmagicdesign.com/privacy)"
          },
          {
            "Item": "iPad app (App Store)",
            "Link": "[apps.apple.com](https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "Version reviewed: 21.2.2, per the maker's readme updated 14 December 2026. The desktop software is closed source."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "Attribute": "Last updated",
            "DaVinci Resolve Studio": "14 December 2026"
          },
          {
            "Attribute": "Licence",
            "DaVinci Resolve Studio": "Closed source, paid Studio licence"
          },
          {
            "Attribute": "Platform",
            "DaVinci Resolve Studio": "Mac, Windows, Linux"
          },
          {
            "Attribute": "Processing",
            "DaVinci Resolve Studio": "Hybrid, per the maker's guide"
          },
          {
            "Attribute": "AI tools",
            "DaVinci Resolve Studio": "DaVinci Neural Engine, per the maker"
          },
          {
            "Attribute": "Free version",
            "DaVinci Resolve Studio": "Separate download, per the maker"
          },
          {
            "Attribute": "Price",
            "DaVinci Resolve Studio": "$295 (maker's US page)"
          },
          {
            "Attribute": "Maker",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd (Australia)"
          },
          {
            "Attribute": "iPad",
            "DaVinci Resolve Studio": "Separate app, Studio in-app purchase"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Studio Is",
        "content": [
          "**According to its maker, DaVinci Resolve is one application for editing, colour correction, visual effects, motion graphics and audio post-production, and Studio is the paid version with over 100 advanced features.** The maker lists higher limits (up to 120 fps and 32K, against 60 fps and Ultra HD in the free version), multi-GPU support, extra Resolve FX, immersive audio and the DaVinci AI Neural Engine.",
          "The maker says the Neural Engine \"uses state of the art deep neural networks and machine learning to power many of the features found exclusively in DaVinci Resolve Studio\". It names facial recognition, Super Scale, speed warp retiming, de-interlacing, magic mask, smart reframe, object removal and scene cut detection.",
          "Version 21 added a Photo page and AI tools such as IntelliSearch, CineFocus and facial refinement, according to the maker. This review covers the AI tools only, not editing, colour or audio features in general, and the maker's pages do not mark every new AI tool as Studio or free."
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "The AI Tools",
        "content": [
          "**The maker documents these AI tools on its own pages; check its current feature list to see which individual tools need the Studio licence.**"
        ],
        "columns": [
          "AI tool",
          "What the maker says",
          "Source"
        ],
        "rows": [
          {
            "AI tool": "IntelliSearch",
            "What the maker says": "Finds people and objects in clips; model download first",
            "Source": "Guide 21"
          },
          {
            "AI tool": "Speech Generator",
            "What the maker says": "Text to voice-over; model download first",
            "Source": "Guide 21"
          },
          {
            "AI tool": "Slate Finder, Slate ID",
            "What the maker says": "Detects and reads clapper boards; model download",
            "Source": "Guide 21"
          },
          {
            "AI tool": "Motion DeBlur",
            "What the maker says": "Renders new clips to your workstation",
            "Source": "Guide 21"
          },
          {
            "AI tool": "Super Scale",
            "What the maker says": "Upscales HD sources to 4K and 8K",
            "Source": "Studio page"
          },
          {
            "AI tool": "Magic Mask, Smart Reframe",
            "What the maker says": "Isolates and tracks objects; reframes shots",
            "Source": "Studio page"
          },
          {
            "AI tool": "Voice Isolation, Music Remixer",
            "What the maker says": "AI audio tools in the Fairlight page",
            "Source": "AI page"
          },
          {
            "AI tool": "AI assistant integration",
            "What the maker says": "Connects Claude, Claude Code, ChatGPT Codex",
            "Source": "Release 21.1"
          }
        ],
        "note": "The maker's New Features Guide for version 21 is dated April 2026 and still refers to a beta, so behaviour may differ in the final release."
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**According to the maker's 21.2.2 readme, Studio runs on Apple silicon Macs with macOS 15 or later, on Windows 10, Windows 11 for Arm and Rocky Linux 8.6; advanced AI tools need at least 16 GB memory on Mac and 16 GB VRAM on Windows and Linux.**"
        ],
        "columns": [
          "Item",
          "Per the maker"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Per the maker": "15 or later, Apple silicon, 8 GB RAM"
          },
          {
            "Item": "Windows",
            "Per the maker": "Creators Update or later, 16 GB RAM"
          },
          {
            "Item": "Windows GPU",
            "Per the maker": "Integrated, or discrete with 4 GB VRAM"
          },
          {
            "Item": "Windows for Arm",
            "Per the maker": "Snapdragon X Elite or NVIDIA RTX Spark"
          },
          {
            "Item": "Linux",
            "Per the maker": "Rocky Linux 8.6, 32 GB RAM, 4 GB VRAM"
          },
          {
            "Item": "Advanced AI tools",
            "Per the maker": "Mac: 16 GB memory; Win/Linux: 16 GB VRAM"
          },
          {
            "Item": "Licence",
            "Per the maker": "Dongle, Cloud licence or activation code"
          }
        ],
        "note": "The readme also lists at least 32 GB RAM and 12 GB VRAM for background rendering on Windows and Linux, and 16 GB memory for Fusion work on Mac. It does not name which AI tools count as advanced."
      },
      "setup": {
        "id": "setup",
        "title": "Set Up Studio and Its AI Models",
        "content": [
          "**Install Studio from the maker's download, activate your licence, then download the AI models you want to use.**"
        ],
        "numberedItems": [
          "Check the requirements below and, on Windows or Linux, update the GPU driver (NVIDIA Studio driver 581.57 or newer on Windows, 580.119.02 or newer on Linux).",
          "If you are upgrading, back up your project library and your individual projects.",
          "Download Studio from the maker's [Studio page](https://www.blackmagicdesign.com/products/davinciresolve/studio) and run the installer (double-click on Mac, Windows and Linux).",
          "Activate Studio with a license dongle, a Blackmagic Cloud license or a software activation code.",
          "Open the Extras Download Manager and download the models for IntelliSearch, the Speech Generator or Slate Finder ([New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf))."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Find a shot:** download the IntelliSearch model, analyse the clips in your Media Pool, then search for a person or an object.",
          "**Add a voice-over:** use the Speech Generator to turn written text into speech.",
          "**Reuse HD material:** Super Scale upscales HD sources to 4K or 8K, according to the maker."
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "Where the AI Runs",
        "content": [
          "**According to the maker's New Features Guide, several Studio AI tools use models downloaded to your computer; connected AI assistants are separate.** That is why this review labels Studio hybrid."
        ],
        "items": [
          "The maker says IntelliSearch, the Speech Generator and Slate Finder each need an AI model downloaded from the Extras Download Manager before use.",
          "It says IntelliSearch analyses the clips in your Media Pool while your computer works, and that Motion DeBlur renders new clips to your workstation.",
          "The maker's AI page says the Neural Engine uses \"the latest GPU innovations for AI and deep learning\"; its Studio page names Metal on Mac and OpenCL and CUDA on Windows and Linux.",
          "The maker's pages do not say whether every AI tool works without an internet connection.",
          "Since 21.1 the maker supports integration with AI assistants such as Claude, Claude Code and ChatGPT Codex; its release notes say nothing about where those assistants process requests or what data they receive.",
          "The maker's privacy policy covers its websites, services and software including DaVinci Resolve; PromptQuorum found no statement there about AI processing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Your responsibility: footage, photos and audio you process can show or record other people. Check consent and the terms of any AI assistant you connect before sending project data to it. This is not legal advice."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Upgrading without a backup:** the maker's readme says projects created or opened in 21.2.2 can no longer be opened in 20.3.2.",
          "**Reading the 4 GB VRAM minimum as enough for AI:** advanced AI tools need at least 16 GB VRAM on Windows and Linux.",
          "**Keeping an old GPU driver:** the readme sets minimum NVIDIA Studio driver versions for Windows and Linux.",
          "**Looking for IntelliSearch results before setup:** the model download and the clip analysis come first."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Price",
        "content": [
          "**According to the maker's US page, DaVinci Resolve Studio costs $295, and its national pages show prices in local currencies.** Prices were read on 24 December 2026."
        ],
        "columns": [
          "Edition",
          "Price",
          "Source"
        ],
        "rows": [
          {
            "Edition": "Studio (US page)",
            "Price": "$295",
            "Source": "Maker's US page"
          },
          {
            "Edition": "Free version",
            "Price": "Separate download",
            "Source": "Maker's page"
          },
          {
            "Edition": "Studio on iPad",
            "Price": "In-app purchase",
            "Source": "App Store listing"
          }
        ],
        "note": "The maker lists the free version at up to 60 fps and Ultra HD and Studio at up to 120 fps and 32K. The page notes that the price includes duties but excludes sales tax and shipping. Confirm the price for your country on the maker's page before buying."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Video editors and colourists** who want to know which AI tools Studio adds over the maker's free version and what the computer needs.",
          "**Photographers and editors who already use DaVinci Resolve** and are weighing the paid upgrade for the Neural Engine tools.",
          "**People who want an AI assistant to drive the editor**: the maker supports Claude, Claude Code and ChatGPT Codex since 21.1, but its pages do not say where those assistants process data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio vs. Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "DaVinci Resolve Studio",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Paid licence / closed",
            "Key difference": "Full editor with Neural Engine AI tools"
          },
          {
            "App": "[OpenChatCut](/power-local-llm/openchatcut-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / licence": "AGPL edition / paid Pro",
            "Key difference": "AI video editor driven by chat or MCP"
          },
          {
            "App": "[Orcah Studio](/power-local-llm/orcah-studio-review)",
            "Platforms": "Mac, self-hosted",
            "Price / licence": "AGPL edition / paid Mac app",
            "Key difference": "Searches footage by speech, faces, objects"
          },
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / licence": "AGPL-3.0",
            "Key difference": "AI image upscaler, not an editor"
          }
        ],
        "note": "These are neighbours, not drop-in replacements: DaVinci Resolve Studio is a full professional suite. Confirm each app's current price, licence and platforms on its own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is DaVinci Resolve Studio local AI?",
            "a": "According to the maker's New Features Guide, several of its AI tools use models downloaded to your computer; the maker's pages do not say this for every tool, and connected AI assistants are separate. That is why PromptQuorum labels it hybrid."
          },
          {
            "q": "What does Studio add over the free version?",
            "a": "The maker says Studio adds the DaVinci Neural Engine tools, up to 120 fps and 32K, multi-GPU support, Dolby Vision and HDR10+, extra Resolve FX, immersive audio and scripting; it lists the free version at up to 60 fps and Ultra HD."
          },
          {
            "q": "Do I need an internet connection?",
            "a": "The maker's pages do not say whether the AI tools work without one. Its New Features Guide says AI models are downloaded from the Extras Download Manager."
          },
          {
            "q": "Which AI tools does it have?",
            "a": "The maker names facial recognition, Super Scale, speed warp, magic mask, smart reframe, object removal, scene cut detection, IntelliSearch, CineFocus, Voice Isolation, Music Remixer and a Speech Generator, among others."
          },
          {
            "q": "How much does it cost?",
            "a": "The maker's US page listed $295 on 24 December 2026. Its national pages show local prices, and the free version is a separate download. Check the current price before buying."
          },
          {
            "q": "Does it work on iPad?",
            "a": "The maker offers a separate DaVinci Resolve for iPad app; its App Store listing says the Studio tools, powered by the DaVinci AI Neural Engine, come with a Studio in-app purchase. This review covers the desktop software."
          },
          {
            "q": "Can I connect Claude or ChatGPT?",
            "a": "The maker says since 21.1 Resolve supports integration with AI assistants such as Claude, Claude Code and ChatGPT Codex, and its release summary says 21.2.1 expanded it. The maker's pages do not say where those assistants process your data."
          },
          {
            "q": "Is it open source?",
            "a": "PromptQuorum found no source repository for the desktop software on the maker's pages; the maker sells Studio as a licensed product, so treat it as closed source."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DaVinci Resolve Studio suits editors, colourists and photographers who want AI footage search, upscaling and masking inside one professional suite; according to the maker, several of these tools use AI models downloaded to your computer, and the free version lets you learn the editor first.",
          "Before you buy: advanced AI tools need at least 16 GB, Studio is a paid, closed-source licence, and connected AI assistants may send project data to their own provider."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Studio page](https://www.blackmagicdesign.com/products/davinciresolve/studio) — price, editions and the Neural Engine description.",
          "[Product overview](https://www.blackmagicdesign.com/products/davinciresolve) — version 21 and the AI tools.",
          "[AI Neural Engine page](https://www.blackmagicdesign.com/products/davinciresolve/ai) — what the Neural Engine powers and the GPU statement.",
          "[Release notes (readme 21.2.2)](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964): version date, system requirements, installation and project backup advice.",
          "[Release notes summary](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2 and the AI assistant notes.",
          "[New Features Guide 21 (PDF)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — model downloads, IntelliSearch and the other AI tools.",
          "[Privacy policy](https://www.blackmagicdesign.com/privacy) — operator and address.",
          "[App Store listing](https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826) — iPad app and Studio in-app purchase."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenChatCut Review](/power-local-llm/openchatcut-review) — an AI video editor with a chat agent.",
          "[Orcah Studio Review](/power-local-llm/orcah-studio-review) — video search for Mac and Docker.",
          "[Upscayl Review](/power-local-llm/upscayl-review) — a desktop image upscaler.",
          "[Local Image, Video and Vision Tools Compared](/power-local-llm/local-llm-images-video-compared) — the category comparison.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "DaVinci Resolve Studio Review: AI Footage Search and Neural Engine Tools",
      "description": "DaVinci Resolve Studio review: IntelliSearch finds people and objects in your clips, per the maker. AI tools, setup, requirements, price and pitfalls.",
      "url": "https://www.promptquorum.com/power-local-llm/davinci-resolve-studio-review",
      "inLanguage": "en",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-24",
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
        "audienceType": "Video editors, colourists and photographers evaluating the AI tools of DaVinci Resolve Studio"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "DaVinci Resolve Studio"
        },
        {
          "@type": "Thing",
          "name": "DaVinci Neural Engine"
        },
        {
          "@type": "Thing",
          "name": "Blackmagic Design"
        },
        {
          "@type": "Thing",
          "name": "Video editing software"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/davinci-resolve-studio-review"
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
          "name": "DaVinci Resolve Studio Review",
          "item": "https://www.promptquorum.com/power-local-llm/davinci-resolve-studio-review"
        }
      ]
    },
    "originalSource": "https://www.blackmagicdesign.com/products/davinciresolve/studio",
    "nugget": {
      "angle": "AI footage search",
      "fact": "Blackmagic Design says IntelliSearch finds people and objects in clips using an AI model downloaded to your computer, then analysing the Media Pool on it.",
      "sourceUrl": "https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf",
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-de.webp",
    "title": "DaVinci Resolve Studio Rezension: KI-Suche im Videomaterial und Neural Engine",
    "seoTitle": "DaVinci Resolve Studio Rezension: KI-Suche im Material",
    "intro": "DaVinci Resolve Studio ist die kostenpflichtige Version der Videoschnitt-, Farb- und Audio-Software von Blackmagic Design. Diese Rezension behandelt die KI-Werkzeuge der DaVinci Neural Engine, ihre Einrichtung, ihre Anforderungen und den Ausführungsort laut Hersteller.",
    "metaDescription": "DaVinci Resolve Studio Rezension: IntelliSearch findet laut Hersteller Personen und Objekte in Clips. KI-Werkzeuge, Einrichtung, Anforderungen, Preis.",
    "twitterDescription": "DaVinci Resolve Studio Rezension: KI-Suche im Material, Neural Engine, Einrichtung, Anforderungen und Preis laut Hersteller.",
    "audience": "Videoeditoren, Coloristen und Fotografen, die wissen möchten, welche KI-Werkzeuge die kostenpflichtige Studio-Version bietet, was der Hersteller zum Ausführungsort sagt und was die Software voraussetzt.",
    "readTime": "9 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DaVinci Resolve Studio Rezension",
    "targetKeywords": [
      "davinci resolve studio rezension",
      "davinci resolve neural engine",
      "davinci resolve ki werkzeuge",
      "davinci resolve studio vs kostenlos",
      "davinci resolve intellisearch",
      "davinci resolve studio preis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**DaVinci Resolve Studio bringt die KI-Suche im Videomaterial direkt in den Videoeditor: Laut Blackmagic Design findet IntelliSearch Personen und Objekte in Ihren Clips mit einem KI-Modell, das Sie auf Ihren Computer laden.** Version 21.2.2 (14. Dezember 2026) ist die kostenpflichtige Ausgabe mit geschlossenem Quellcode; zum Einstieg bietet der Hersteller eine kostenlose Version.",
    "quickAnswerTop": {
      "de": {
        "question": "Laufen die KI-Werkzeuge von DaVinci Resolve Studio auf meinem eigenen Computer?",
        "answer": "Laut New Features Guide des Herstellers brauchen Werkzeuge wie IntelliSearch und der Speech Generator ein KI-Modell aus dem Extras Download Manager und arbeiten danach auf Ihrem Computer; die Produktseiten des Herstellers sagen aber nicht allgemein, wo jedes KI-Werkzeug läuft.",
        "bullets": [
          "Der Hersteller sagt, IntelliSearch brauche zuerst einen Modell-Download; danach analysieren Sie die Clips im Media Pool und warten, bis Ihr Computer fertig ist.",
          "Der Hersteller beschreibt seine Neural Engine als Technik, die „die neuesten GPU-Innovationen für KI und Deep Learning“ nutzt.",
          "Seit Version 21.1 unterstützt der Hersteller auch die Anbindung von KI-Assistenten wie Claude, Claude Code und ChatGPT Codex; seine Seiten sagen nicht, wo diese Assistenten Daten verarbeiten."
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
        "label": "DaVinci Resolve Studio beziehen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Studio ist",
        "anchor": "what-is"
      },
      {
        "label": "Die KI-Werkzeuge",
        "anchor": "ai-tools"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Studio und KI-Modelle einrichten",
        "anchor": "setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Wo die KI läuft",
        "anchor": "where-ai-runs"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Preis",
        "anchor": "pricing"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DaVinci Resolve Studio ist die kostenpflichtige Version der Videosoftware von Blackmagic Design; laut Hersteller enthält sie die KI-Werkzeuge der DaVinci Neural Engine."
          },
          {
            "type": "plain-terms",
            "text": "Der Hersteller sagt, mehrere dieser Werkzeuge nutzen KI-Modelle, die Sie auf Ihren Computer laden; außerdem unterstützt er die Anbindung externer KI-Assistenten, und seine Seiten sagen nicht, wo diese Daten verarbeiten."
          }
        ],
        "items": [
          "Hybrid: Laut Guide des Herstellers nutzen mehrere KI-Werkzeuge auf Ihren Computer geladene Modelle; angebundene KI-Assistenten sind getrennt zu betrachten, und der Hersteller sagt nicht, wo sie Daten verarbeiten.",
          "Pflege: Version 21.2.2; die Readme des Herstellers ist auf den 14. Dezember 2026 datiert.",
          "Lizenz: geschlossener Quellcode; der Hersteller verkauft Studio als kostenpflichtige Lizenz und bietet eine separate kostenlose Version an.",
          "Kosten: 305 € inkl. MwSt. auf der deutschen Seite des Herstellers (unverbindliche Preisempfehlung).",
          "Plattformen: Macs mit Apple Silicon, Windows und Linux; fortgeschrittene KI-Werkzeuge brauchen laut Hersteller mindestens 16 GB Arbeitsspeicher (Mac) bzw. 16 GB VRAM (Windows, Linux)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat DaVinci Resolve Studio weder installiert noch getestet oder geprüft. Angaben zu KI-Werkzeugen, Ausführungsort, Systemanforderungen und Preisen stammen vom Hersteller. Material und Ton können Gesichter und Stimmen anderer Personen enthalten; KI-Werkzeuge wie Gesichtserkennung und Sprachgenerierung werfen Einwilligungs- und Datenschutzfragen auf, die Sie selbst prüfen müssen (keine Rechtsberatung)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DaVinci Resolve Studio beziehen",
        "content": [
          "**DaVinci Resolve Studio ist ein Download von der Website des Herstellers für Mac, Windows und Linux; der Hersteller verkauft es als kostenpflichtige Lizenz und bietet zusätzlich eine separate kostenlose Version an.** Laut Release Notes braucht Studio einen Lizenz-Dongle, eine Blackmagic-Cloud-Lizenz oder einen Software-Aktivierungscode."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Studio-Seite",
            "Link": "[blackmagicdesign.com/de/products/davinciresolve/studio](https://www.blackmagicdesign.com/de/products/davinciresolve/studio)"
          },
          {
            "Eintrag": "Produktübersicht",
            "Link": "[blackmagicdesign.com/de/products/davinciresolve](https://www.blackmagicdesign.com/de/products/davinciresolve)"
          },
          {
            "Eintrag": "Seite zur KI Neural Engine",
            "Link": "[blackmagicdesign.com/de/products/davinciresolve/ai](https://www.blackmagicdesign.com/de/products/davinciresolve/ai)"
          },
          {
            "Eintrag": "Release Notes (Readme)",
            "Link": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "Eintrag": "New Features Guide 21 (PDF)",
            "Link": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[blackmagicdesign.com/de/privacy](https://www.blackmagicdesign.com/de/privacy)"
          },
          {
            "Eintrag": "iPad-App (App Store)",
            "Link": "[apps.apple.com](https://apps.apple.com/de/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "Betrachtete Version: 21.2.2 laut Readme des Herstellers, aktualisiert am 14. Dezember 2026. Die Desktop-Software ist nicht quelloffen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "DaVinci Resolve Studio": "14. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "DaVinci Resolve Studio": "Geschlossen, kostenpflichtige Studio-Lizenz"
          },
          {
            "Merkmal": "Plattform",
            "DaVinci Resolve Studio": "Mac, Windows, Linux"
          },
          {
            "Merkmal": "Verarbeitung",
            "DaVinci Resolve Studio": "Hybrid, laut Guide des Herstellers"
          },
          {
            "Merkmal": "KI-Werkzeuge",
            "DaVinci Resolve Studio": "DaVinci Neural Engine, laut Hersteller"
          },
          {
            "Merkmal": "Kostenlose Version",
            "DaVinci Resolve Studio": "Separater Download, laut Hersteller"
          },
          {
            "Merkmal": "Preis",
            "DaVinci Resolve Studio": "305 € inkl. MwSt. (Seite des Herstellers)"
          },
          {
            "Merkmal": "Hersteller",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd (Australien)"
          },
          {
            "Merkmal": "iPad",
            "DaVinci Resolve Studio": "Eigene App, Studio per In-App-Kauf"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Studio ist",
        "content": [
          "**Laut Hersteller ist DaVinci Resolve eine einzige Anwendung für Schnitt, Farbkorrektur, visuelle Effekte, Motion Graphics und Audio-Postproduktion, und Studio ist die kostenpflichtige Version mit über 100 erweiterten Funktionen.** Der Hersteller nennt höhere Grenzen (bis 120 fps und 32K gegenüber 60 fps und Ultra HD in der kostenlosen Version), Multi-GPU-Unterstützung, zusätzliche Resolve FX, Immersive Audio und die DaVinci AI Neural Engine.",
          "Der Hersteller sagt, die Neural Engine „nutzt modernste tiefe neuronale Netze und maschinelles Lernen, um viele der Funktionen anzutreiben, die es ausschließlich in DaVinci Resolve Studio gibt“. Genannt werden Gesichtserkennung, Super Scale, Speed-Warp-Retiming, Deinterlacing, Magic Mask, Smart Reframe, Objektentfernung und Szenenschnitt-Erkennung.",
          "Version 21 brachte laut Hersteller eine Photo-Page und KI-Werkzeuge wie IntelliSearch, CineFocus und Gesichtsretusche. Diese Rezension behandelt nur die KI-Werkzeuge, nicht Schnitt, Farbe oder Audio allgemein; die Seiten des Herstellers kennzeichnen nicht jedes neue KI-Werkzeug als Studio oder kostenlos."
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "Die KI-Werkzeuge",
        "content": [
          "**Der Hersteller dokumentiert diese KI-Werkzeuge auf seinen eigenen Seiten; welche einzelnen Werkzeuge die Studio-Lizenz brauchen, zeigt seine aktuelle Funktionsliste.**"
        ],
        "columns": [
          "KI-Werkzeug",
          "Laut Hersteller",
          "Quelle"
        ],
        "rows": [
          {
            "KI-Werkzeug": "IntelliSearch",
            "Laut Hersteller": "Findet Personen, Objekte in Clips; erst Modell laden",
            "Quelle": "Guide 21"
          },
          {
            "KI-Werkzeug": "Speech Generator",
            "Laut Hersteller": "Text zu Sprecherton; erst Modell laden",
            "Quelle": "Guide 21"
          },
          {
            "KI-Werkzeug": "Slate Finder, Slate ID",
            "Laut Hersteller": "Erkennt und liest Klappen; Modell-Download",
            "Quelle": "Guide 21"
          },
          {
            "KI-Werkzeug": "Motion DeBlur",
            "Laut Hersteller": "Rendert neue Clips auf Ihre Workstation",
            "Quelle": "Guide 21"
          },
          {
            "KI-Werkzeug": "Super Scale",
            "Laut Hersteller": "Skaliert HD-Material auf 4K und 8K",
            "Quelle": "Studio-Seite"
          },
          {
            "KI-Werkzeug": "Magic Mask, Smart Reframe",
            "Laut Hersteller": "Isoliert, verfolgt Objekte; reframt Einstellungen",
            "Quelle": "Studio-Seite"
          },
          {
            "KI-Werkzeug": "Voice Isolation, Music Remixer",
            "Laut Hersteller": "KI-Audiowerkzeuge in der Fairlight-Page",
            "Quelle": "KI-Seite"
          },
          {
            "KI-Werkzeug": "KI-Assistenten-Anbindung",
            "Laut Hersteller": "Verbindet Claude, Claude Code, ChatGPT Codex",
            "Quelle": "Release 21.1"
          }
        ],
        "note": "Der New Features Guide des Herstellers zu Version 21 ist auf April 2026 datiert und spricht noch von einer Beta; das Verhalten kann in der Endversion abweichen."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "content": [
          "**Laut Readme 21.2.2 läuft Studio auf Macs mit Apple Silicon ab macOS 15, unter Windows 10, Windows 11 für Arm und Rocky Linux 8.6; fortgeschrittene KI-Werkzeuge brauchen mindestens 16 GB Arbeitsspeicher (Mac) bzw. 16 GB VRAM (Windows, Linux).**"
        ],
        "columns": [
          "Eintrag",
          "Laut Hersteller"
        ],
        "rows": [
          {
            "Eintrag": "macOS",
            "Laut Hersteller": "15 oder neuer, Apple Silicon, 8 GB RAM"
          },
          {
            "Eintrag": "Windows",
            "Laut Hersteller": "Creators Update oder neuer, 16 GB RAM"
          },
          {
            "Eintrag": "Windows-GPU",
            "Laut Hersteller": "Integriert oder dediziert mit 4 GB VRAM"
          },
          {
            "Eintrag": "Windows für Arm",
            "Laut Hersteller": "Snapdragon X Elite oder NVIDIA RTX Spark"
          },
          {
            "Eintrag": "Linux",
            "Laut Hersteller": "Rocky Linux 8.6, 32 GB RAM, 4 GB VRAM"
          },
          {
            "Eintrag": "Fortgeschrittene KI",
            "Laut Hersteller": "Mac: 16 GB RAM; Win/Linux: 16 GB VRAM"
          },
          {
            "Eintrag": "Lizenz",
            "Laut Hersteller": "Dongle, Cloud-Lizenz oder Aktivierungscode"
          }
        ],
        "note": "Die Readme nennt außerdem mindestens 32 GB RAM und 12 GB VRAM für Hintergrund-Rendering unter Windows und Linux sowie 16 GB für Fusion auf dem Mac. Welche KI-Werkzeuge als fortgeschritten gelten, steht dort nicht."
      },
      "setup": {
        "id": "setup",
        "title": "Studio und KI-Modelle einrichten",
        "content": [
          "**Installieren Sie Studio aus dem Download des Herstellers, aktivieren Sie die Lizenz und laden Sie dann die gewünschten KI-Modelle.**"
        ],
        "numberedItems": [
          "Anforderungen prüfen und unter Windows oder Linux den Grafiktreiber aktualisieren (NVIDIA Studio ab 581.57 unter Windows, ab 580.119.02 unter Linux).",
          "Vor einem Upgrade die Projektbibliothek und die einzelnen Projekte sichern.",
          "Studio von der [Studio-Seite](https://www.blackmagicdesign.com/products/davinciresolve/studio) des Herstellers laden und das Installationsprogramm per Doppelklick starten.",
          "Studio mit Lizenz-Dongle, Blackmagic-Cloud-Lizenz oder Aktivierungscode freischalten.",
          "Im Extras Download Manager die Modelle für IntelliSearch, Speech Generator oder Slate Finder laden ([New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf))."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eine Einstellung finden:** IntelliSearch-Modell laden, Clips im Media Pool analysieren, dann nach Person oder Objekt suchen.",
          "**Voiceover ergänzen:** Der Speech Generator wandelt Text in Sprache um.",
          "**HD-Material weiterverwenden:** Super Scale skaliert HD-Quellen laut Hersteller auf 4K oder 8K hoch."
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "Wo die KI läuft",
        "content": [
          "**Laut New Features Guide des Herstellers nutzen mehrere KI-Werkzeuge in Studio Modelle, die auf Ihren Computer geladen werden; angebundene KI-Assistenten sind davon getrennt.** Deshalb stuft diese Rezension Studio als hybrid ein."
        ],
        "items": [
          "Der Hersteller sagt, IntelliSearch, der Speech Generator und Slate Finder brauchen jeweils ein KI-Modell aus dem Extras Download Manager, bevor man sie nutzt.",
          "Laut Hersteller analysiert IntelliSearch die Clips im Media Pool, während Ihr Computer arbeitet, und Motion DeBlur rendert neue Clips auf Ihre Workstation.",
          "Die KI-Seite des Herstellers sagt, die Neural Engine nutze „die neuesten GPU-Innovationen für KI und Deep Learning“; die Studio-Seite nennt Metal am Mac sowie OpenCL und CUDA unter Windows und Linux.",
          "Ob jedes KI-Werkzeug ohne Internetverbindung funktioniert, sagen die Herstellerseiten nicht.",
          "Seit 21.1 unterstützt der Hersteller die Anbindung von KI-Assistenten wie Claude, Claude Code und ChatGPT Codex; seine Release Notes sagen nichts dazu, wo diese Assistenten Anfragen verarbeiten oder welche Daten sie erhalten.",
          "Die Datenschutzerklärung des Herstellers deckt seine Websites, Dienste und Software einschließlich DaVinci Resolve ab; PromptQuorum fand dort keine Aussage zur KI-Verarbeitung."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ihre Verantwortung: Material, Fotos und Ton, die Sie verarbeiten, können andere Personen zeigen oder aufnehmen. Prüfen Sie Einwilligungen und die Bedingungen eines angebundenen KI-Assistenten, bevor Sie Projektdaten dorthin senden. Das ist keine Rechtsberatung."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Upgrade ohne Backup:** Laut Readme lassen sich Projekte, die in 21.2.2 erstellt oder geöffnet wurden, nicht mehr in 20.3.2 öffnen.",
          "**4 GB VRAM für KI halten:** Fortgeschrittene KI-Werkzeuge brauchen unter Windows und Linux mindestens 16 GB VRAM.",
          "**Alten Grafiktreiber behalten:** Die Readme schreibt Mindestversionen für den NVIDIA-Studio-Treiber vor.",
          "**IntelliSearch ohne Vorbereitung erwarten:** Erst Modell laden und Clips analysieren."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis",
        "content": [
          "**Laut deutscher Seite des Herstellers kostet DaVinci Resolve Studio 305 € inkl. MwSt. (unverbindliche Preisempfehlung, zuzüglich Versand).** Die Preise wurden am 24. Dezember 2026 gelesen."
        ],
        "columns": [
          "Ausgabe",
          "Preis",
          "Quelle"
        ],
        "rows": [
          {
            "Ausgabe": "Studio (Seite DE)",
            "Preis": "305 € inkl. MwSt.",
            "Quelle": "Seite des Herstellers"
          },
          {
            "Ausgabe": "Kostenlose Version",
            "Preis": "Separater Download",
            "Quelle": "Seite des Herstellers"
          },
          {
            "Ausgabe": "Studio auf iPad",
            "Preis": "In-App-Kauf",
            "Quelle": "App-Store-Eintrag"
          }
        ],
        "note": "Der Hersteller nennt die kostenlose Version mit bis zu 60 fps und Ultra HD, Studio mit bis zu 120 fps und 32K. Prüfen Sie den Preis für Ihr Land vor dem Kauf auf der Seite des Herstellers."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Videoeditoren und Coloristen**, die wissen möchten, welche KI-Werkzeuge Studio gegenüber der kostenlosen Version des Herstellers bietet und was der Computer braucht.",
          "**Fotografen und Editoren, die DaVinci Resolve schon nutzen** und das kostenpflichtige Upgrade wegen der Neural-Engine-Werkzeuge abwägen.",
          "**Alle, die einen KI-Assistenten den Editor steuern lassen möchten**: Der Hersteller unterstützt seit 21.1 Claude, Claude Code und ChatGPT Codex, sagt aber nicht, wo diese Assistenten Daten verarbeiten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio im Vergleich zu Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "DaVinci Resolve Studio",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenpflichtig / geschlossen",
            "Hauptunterschied": "Vollständiger Editor mit Neural-Engine-KI"
          },
          {
            "App": "[OpenChatCut](/de/power-local-llm/openchatcut-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "AGPL-Edition / Pro kostenpflichtig",
            "Hauptunterschied": "KI-Videoeditor per Chat oder MCP"
          },
          {
            "App": "[Orcah Studio](/de/power-local-llm/orcah-studio-review)",
            "Plattformen": "Mac, selbst gehostet",
            "Preis / Lizenz": "AGPL-Edition / Mac-App kostenpflichtig",
            "Hauptunterschied": "Sucht Material nach Sprache, Gesichtern"
          },
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "AGPL-3.0",
            "Hauptunterschied": "KI-Bild-Upscaler, kein Editor"
          }
        ],
        "note": "Das sind Nachbarn, keine Ersatzlösungen: DaVinci Resolve Studio ist eine vollständige professionelle Suite. Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist DaVinci Resolve Studio lokale KI?",
            "a": "Laut New Features Guide des Herstellers nutzen mehrere KI-Werkzeuge auf Ihren Computer geladene Modelle; die Seiten des Herstellers sagen das nicht für jedes Werkzeug, und angebundene KI-Assistenten sind getrennt. Deshalb stuft PromptQuorum es als hybrid ein."
          },
          {
            "q": "Was bietet Studio gegenüber der kostenlosen Version?",
            "a": "Laut Hersteller bietet Studio die Neural-Engine-Werkzeuge, bis zu 120 fps und 32K, Multi-GPU-Unterstützung, Dolby Vision und HDR10+, zusätzliche Resolve FX, Immersive Audio und Scripting; die kostenlose Version nennt er mit bis zu 60 fps und Ultra HD."
          },
          {
            "q": "Brauche ich eine Internetverbindung?",
            "a": "Die Seiten des Herstellers sagen nicht, ob die KI-Werkzeuge ohne sie funktionieren. Sein New Features Guide sagt, KI-Modelle werden aus dem Extras Download Manager geladen."
          },
          {
            "q": "Welche KI-Werkzeuge gibt es?",
            "a": "Der Hersteller nennt unter anderem Gesichtserkennung, Super Scale, Speed Warp, Magic Mask, Smart Reframe, Objektentfernung, Szenenschnitt-Erkennung, IntelliSearch, CineFocus, Voice Isolation, Music Remixer und einen Speech Generator."
          },
          {
            "q": "Was kostet es?",
            "a": "Die deutsche Seite des Herstellers nannte am 24. Dezember 2026 305 € inkl. MwSt. als unverbindliche Preisempfehlung; die kostenlose Version ist ein separater Download. Prüfen Sie den aktuellen Preis vor dem Kauf."
          },
          {
            "q": "Läuft es auf dem iPad?",
            "a": "Der Hersteller bietet eine eigene App DaVinci Resolve for iPad an; laut App-Store-Eintrag gehören die Studio-Werkzeuge der DaVinci AI Neural Engine zu einem Studio-In-App-Kauf. Diese Rezension behandelt die Desktop-Software."
          },
          {
            "q": "Kann ich Claude oder ChatGPT anbinden?",
            "a": "Laut Hersteller unterstützt Resolve seit 21.1 die Anbindung von KI-Assistenten wie Claude, Claude Code und ChatGPT Codex; seine Release-Übersicht sagt, 21.2.1 habe das erweitert. Die Seiten des Herstellers sagen nicht, wo diese Assistenten Ihre Daten verarbeiten."
          },
          {
            "q": "Ist es Open Source?",
            "a": "PromptQuorum fand auf den Seiten des Herstellers kein Quellcode-Repository für die Desktop-Software; der Hersteller verkauft Studio als lizenziertes Produkt, behandeln Sie es also als geschlossen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "DaVinci Resolve Studio passt zu Cuttern, Coloristen und Fotografen, die KI-Suche, Hochskalierung und Maskierung in einer professionellen Suite wollen; laut Hersteller nutzen mehrere dieser Werkzeuge lokal geladene KI-Modelle, und mit der kostenlosen Version lernen Sie den Editor vorab kennen.",
          "Vor dem Kauf: Fortgeschrittene KI-Werkzeuge brauchen mindestens 16 GB, Studio ist eine kostenpflichtige, nicht quelloffene Lizenz, und angebundene KI-Assistenten können Projektdaten an ihren Anbieter senden."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Studio-Seite](https://www.blackmagicdesign.com/de/products/davinciresolve/studio) — Preis, Ausgaben und Beschreibung der Neural Engine.",
          "[Produktübersicht](https://www.blackmagicdesign.com/de/products/davinciresolve) — Version 21 und die KI-Werkzeuge.",
          "[Seite zur KI Neural Engine](https://www.blackmagicdesign.com/de/products/davinciresolve/ai) — was die Neural Engine antreibt und die Aussage zur GPU.",
          "[Release Notes (Readme 21.2.2)](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964): Versionsdatum, Systemanforderungen, Installation und Hinweis zur Projektsicherung.",
          "[Release-Notes-Übersicht](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2 und die Hinweise zu KI-Assistenten.",
          "[New Features Guide 21 (PDF)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — Modell-Downloads, IntelliSearch und die übrigen KI-Werkzeuge.",
          "[Datenschutzerklärung](https://www.blackmagicdesign.com/de/privacy) — Betreiber und Adresse.",
          "[App-Store-Eintrag](https://apps.apple.com/de/app/davinci-resolve-for-ipad/id1581363826) — iPad-App und Studio-In-App-Kauf."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[OpenChatCut-Rezension](/de/power-local-llm/openchatcut-review) — ein KI-Videoeditor mit Chat-Agent.",
          "[Orcah-Studio-Rezension](/de/power-local-llm/orcah-studio-review) — Videosuche für Mac und Docker.",
          "[Upscayl-Rezension](/de/power-local-llm/upscayl-review) — ein Desktop-Bild-Upscaler.",
          "[Lokale Bild-, Video- und Vision-Tools im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — der Kategorievergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-es.webp",
    "title": "DaVinci Resolve Studio: reseña, búsqueda con IA en tu material y Neural Engine",
    "seoTitle": "DaVinci Resolve Studio: reseña y búsqueda IA de clips",
    "intro": "DaVinci Resolve Studio es la versión de pago de la suite de edición de vídeo, color y audio de Blackmagic Design. Esta reseña explica las herramientas de IA del DaVinci Neural Engine, cómo prepararlas, qué necesitan y dónde se ejecutan según el fabricante.",
    "metaDescription": "Reseña de DaVinci Resolve Studio: según el fabricante, IntelliSearch encuentra personas y objetos en tus clips. IA, instalación, requisitos y precio.",
    "twitterDescription": "Reseña de DaVinci Resolve Studio: búsqueda con IA en tu material, Neural Engine, instalación, requisitos y precio según el fabricante.",
    "audience": "Editores de vídeo, coloristas y fotógrafos que quieren saber qué herramientas de IA añade la versión de pago Studio, qué dice el fabricante sobre dónde se ejecutan y qué necesita el software.",
    "readTime": "9 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña DaVinci Resolve Studio",
    "targetKeywords": [
      "reseña davinci resolve studio",
      "davinci resolve neural engine",
      "davinci resolve herramientas ia",
      "davinci resolve studio vs gratis",
      "davinci resolve intellisearch",
      "davinci resolve studio precio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**DaVinci Resolve Studio integra la búsqueda con IA en tu material dentro de un editor de vídeo completo: según Blackmagic Design, IntelliSearch encuentra personas y objetos en tus clips con un modelo de IA que descargas en tu equipo.** La versión 21.2.2 (14 de diciembre de 2026) es la edición de pago y de código cerrado, y el fabricante ofrece una versión gratuita para empezar.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Las herramientas de IA de DaVinci Resolve Studio se ejecutan en mi propio equipo?",
        "answer": "Según la New Features Guide del fabricante, herramientas como IntelliSearch y el Speech Generator necesitan un modelo de IA descargado con el Extras Download Manager y después trabajan en tu equipo, pero las páginas de producto del fabricante no dicen en general dónde se ejecuta cada herramienta de IA.",
        "bullets": [
          "El fabricante dice que IntelliSearch necesita primero una descarga de modelo; después analizas los clips del Media Pool y esperas a que tu equipo termine.",
          "El fabricante describe su Neural Engine como una tecnología que usa «las últimas innovaciones de GPU para IA y aprendizaje profundo».",
          "Desde la versión 21.1 el fabricante también admite conectar asistentes de IA como Claude, Claude Code y ChatGPT Codex; sus páginas no dicen dónde procesan los datos esos asistentes."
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
        "label": "Obtener DaVinci Resolve Studio",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es Studio",
        "anchor": "what-is"
      },
      {
        "label": "Las herramientas de IA",
        "anchor": "ai-tools"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Instalar Studio y sus modelos de IA",
        "anchor": "setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Dónde se ejecuta la IA",
        "anchor": "where-ai-runs"
      },
      {
        "label": "Errores habituales",
        "anchor": "common-mistakes"
      },
      {
        "label": "Precio",
        "anchor": "pricing"
      },
      {
        "label": "Para quién",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DaVinci Resolve Studio es la versión de pago de la suite de vídeo de Blackmagic Design; según el fabricante, incluye las herramientas de IA del DaVinci Neural Engine."
          },
          {
            "type": "plain-terms",
            "text": "El fabricante dice que varias de estas herramientas usan modelos de IA que descargas en tu equipo; también admite conectar asistentes de IA externos, y sus páginas no dicen dónde procesan los datos."
          }
        ],
        "items": [
          "Híbrido: según la guía del fabricante, varias herramientas de IA usan modelos descargados en tu equipo; los asistentes de IA conectados son aparte, y el fabricante no dice dónde procesan los datos.",
          "Mantenimiento: versión 21.2.2; el readme del fabricante está fechado el 14 de diciembre de 2026.",
          "Licencia: código cerrado; el fabricante vende Studio como licencia de pago y ofrece una versión gratuita aparte.",
          "Coste: 255 € en la página en español del fabricante (la página no aclara el tratamiento del IVA).",
          "Plataformas: Mac con Apple silicon, Windows y Linux; según el fabricante, las herramientas de IA avanzadas necesitan al menos 16 GB de memoria en Mac y 16 GB de VRAM en Windows y Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, probado ni auditado DaVinci Resolve Studio. Las afirmaciones sobre herramientas de IA, dónde se ejecutan, requisitos de sistema y precios son del fabricante. Las imágenes y el audio pueden contener rostros y voces de otras personas; el reconocimiento facial o la generación de voz plantean cuestiones de consentimiento y protección de datos que debes comprobar tú (no es asesoramiento jurídico)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener DaVinci Resolve Studio",
        "content": [
          "**DaVinci Resolve Studio se descarga del sitio del fabricante para Mac, Windows y Linux; el fabricante lo vende como licencia de pago y ofrece además una versión gratuita aparte.** Según sus notas de versión, Studio necesita una llave de licencia (dongle), una licencia de Blackmagic Cloud o un código de activación de software."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Página de Studio",
            "Enlace": "[blackmagicdesign.com/es/products/davinciresolve/studio](https://www.blackmagicdesign.com/es/products/davinciresolve/studio)"
          },
          {
            "Elemento": "Resumen del producto",
            "Enlace": "[blackmagicdesign.com/es/products/davinciresolve](https://www.blackmagicdesign.com/es/products/davinciresolve)"
          },
          {
            "Elemento": "Página de la IA Neural Engine",
            "Enlace": "[blackmagicdesign.com/es/products/davinciresolve/ai](https://www.blackmagicdesign.com/es/products/davinciresolve/ai)"
          },
          {
            "Elemento": "Notas de versión (readme)",
            "Enlace": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "Elemento": "New Features Guide 21 (PDF)",
            "Enlace": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[blackmagicdesign.com/es/privacy](https://www.blackmagicdesign.com/es/privacy)"
          },
          {
            "Elemento": "App para iPad (App Store)",
            "Enlace": "[apps.apple.com](https://apps.apple.com/es/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "Versión analizada: 21.2.2, según el readme del fabricante actualizado el 14 de diciembre de 2026. El software de escritorio es de código cerrado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "Atributo": "Última actualización",
            "DaVinci Resolve Studio": "14 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "DaVinci Resolve Studio": "Código cerrado, licencia Studio de pago"
          },
          {
            "Atributo": "Plataforma",
            "DaVinci Resolve Studio": "Mac, Windows, Linux"
          },
          {
            "Atributo": "Procesamiento",
            "DaVinci Resolve Studio": "Híbrido, según la guía del fabricante"
          },
          {
            "Atributo": "Herramientas de IA",
            "DaVinci Resolve Studio": "DaVinci Neural Engine, según el fabricante"
          },
          {
            "Atributo": "Versión gratuita",
            "DaVinci Resolve Studio": "Descarga aparte, según el fabricante"
          },
          {
            "Atributo": "Precio",
            "DaVinci Resolve Studio": "255 € (página ES del fabricante)"
          },
          {
            "Atributo": "Fabricante",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd (Australia)"
          },
          {
            "Atributo": "iPad",
            "DaVinci Resolve Studio": "App aparte, Studio como compra integrada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué es Studio",
        "content": [
          "**Según su fabricante, DaVinci Resolve es una sola aplicación para edición, corrección de color, efectos visuales, motion graphics y postproducción de audio, y Studio es la versión de pago con más de 100 funciones avanzadas.** El fabricante cita límites más altos (hasta 120 fps y 32K, frente a 60 fps y Ultra HD en la versión gratuita), compatibilidad con varias GPU, Resolve FX adicionales, audio inmersivo y el DaVinci AI Neural Engine.",
          "El fabricante dice que el Neural Engine «usa redes neuronales profundas y aprendizaje automático de última generación para impulsar muchas de las funciones exclusivas de DaVinci Resolve Studio». Nombra reconocimiento facial, Super Scale, retiming con Speed Warp, desentrelazado, Magic Mask, Smart Reframe, eliminación de objetos y detección de cortes de escena.",
          "La versión 21 añadió una página Photo y herramientas de IA como IntelliSearch, CineFocus y retoque facial, según el fabricante. Esta reseña cubre solo las herramientas de IA, no la edición, el color o el audio en general, y las páginas del fabricante no marcan cada herramienta de IA nueva como Studio o gratuita."
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "Las herramientas de IA",
        "content": [
          "**El fabricante documenta estas herramientas de IA en sus propias páginas; su lista de funciones actual indica cuáles necesitan la licencia Studio.**"
        ],
        "columns": [
          "Herramienta de IA",
          "Según el fabricante",
          "Fuente"
        ],
        "rows": [
          {
            "Herramienta de IA": "IntelliSearch",
            "Según el fabricante": "Halla personas, objetos; antes, descargar modelo",
            "Fuente": "Guía 21"
          },
          {
            "Herramienta de IA": "Speech Generator",
            "Según el fabricante": "Texto a locución; antes, descargar modelo",
            "Fuente": "Guía 21"
          },
          {
            "Herramienta de IA": "Slate Finder, Slate ID",
            "Según el fabricante": "Detecta y lee claquetas; descarga de modelo",
            "Fuente": "Guía 21"
          },
          {
            "Herramienta de IA": "Motion DeBlur",
            "Según el fabricante": "Renderiza clips nuevos en tu estación",
            "Fuente": "Guía 21"
          },
          {
            "Herramienta de IA": "Super Scale",
            "Según el fabricante": "Escala material HD a 4K y 8K",
            "Fuente": "Página Studio"
          },
          {
            "Herramienta de IA": "Magic Mask, Smart Reframe",
            "Según el fabricante": "Aísla y sigue objetos; reencuadra planos",
            "Fuente": "Página Studio"
          },
          {
            "Herramienta de IA": "Voice Isolation, Music Remixer",
            "Según el fabricante": "Herramientas de audio con IA en Fairlight",
            "Fuente": "Página de IA"
          },
          {
            "Herramienta de IA": "Integración de asistentes de IA",
            "Según el fabricante": "Conecta Claude, Claude Code, ChatGPT Codex",
            "Fuente": "Versión 21.1"
          }
        ],
        "note": "La New Features Guide del fabricante para la versión 21 lleva fecha de abril de 2026 y aún habla de una beta; el comportamiento puede diferir en la versión final."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**Según el readme 21.2.2, Studio funciona en Mac con Apple silicon y macOS 15 o posterior, en Windows 10, Windows 11 para Arm y Rocky Linux 8.6; las herramientas de IA avanzadas necesitan al menos 16 GB de memoria en Mac y 16 GB de VRAM en Windows y Linux.**"
        ],
        "columns": [
          "Elemento",
          "Según el fabricante"
        ],
        "rows": [
          {
            "Elemento": "macOS",
            "Según el fabricante": "15 o posterior, Apple silicon, 8 GB de RAM"
          },
          {
            "Elemento": "Windows",
            "Según el fabricante": "Creators Update o posterior, 16 GB de RAM"
          },
          {
            "Elemento": "GPU en Windows",
            "Según el fabricante": "Integrada, o dedicada con 4 GB de VRAM"
          },
          {
            "Elemento": "Windows para Arm",
            "Según el fabricante": "Snapdragon X Elite o NVIDIA RTX Spark"
          },
          {
            "Elemento": "Linux",
            "Según el fabricante": "Rocky Linux 8.6, 32 GB RAM, 4 GB VRAM"
          },
          {
            "Elemento": "IA avanzada",
            "Según el fabricante": "Mac: 16 GB; Win/Linux: 16 GB de VRAM"
          },
          {
            "Elemento": "Licencia",
            "Según el fabricante": "Dongle, licencia Cloud o código de activación"
          }
        ],
        "note": "El readme indica además al menos 32 GB de RAM y 12 GB de VRAM para renderizar en segundo plano en Windows y Linux, y 16 GB para Fusion en Mac. No dice qué herramientas de IA considera avanzadas."
      },
      "setup": {
        "id": "setup",
        "title": "Instalar Studio y sus modelos de IA",
        "content": [
          "**Instala Studio desde la descarga del fabricante, activa la licencia y descarga después los modelos de IA que quieras usar.**"
        ],
        "numberedItems": [
          "Comprueba los requisitos y, en Windows o Linux, actualiza el controlador gráfico (NVIDIA Studio 581.57 o posterior en Windows, 580.119.02 o posterior en Linux).",
          "Si vas a actualizar, haz copia de la biblioteca y de cada proyecto.",
          "Descarga Studio desde la [página de Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) y ejecuta el instalador con doble clic.",
          "Activa Studio con una llave dongle, una licencia de Blackmagic Cloud o un código de activación.",
          "En el Extras Download Manager descarga los modelos de IntelliSearch, Speech Generator o Slate Finder ([New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf))."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Encontrar un plano:** descarga el modelo de IntelliSearch, analiza los clips del Media Pool y busca una persona o un objeto.",
          "**Añadir una locución:** Speech Generator convierte texto en voz.",
          "**Aprovechar material HD:** según el fabricante, Super Scale lo amplía a 4K u 8K."
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "Dónde se ejecuta la IA",
        "content": [
          "**Según el New Features Guide del fabricante, varias herramientas de IA de Studio usan modelos descargados en tu equipo; los asistentes de IA conectados van aparte.** Por eso esta reseña clasifica Studio como híbrido."
        ],
        "items": [
          "El fabricante dice que IntelliSearch, el Speech Generator y Slate Finder necesitan cada uno un modelo de IA descargado del Extras Download Manager antes de usarlos.",
          "Según el fabricante, IntelliSearch analiza los clips del Media Pool mientras trabaja tu equipo, y Motion DeBlur renderiza clips nuevos en tu estación de trabajo.",
          "La página de IA del fabricante dice que el Neural Engine usa «las últimas innovaciones de GPU para IA y aprendizaje profundo»; su página de Studio nombra Metal en Mac y OpenCL y CUDA en Windows y Linux.",
          "Las páginas del fabricante no dicen si todas las herramientas de IA funcionan sin conexión a internet.",
          "Desde la 21.1 el fabricante admite la integración de asistentes de IA como Claude, Claude Code y ChatGPT Codex; sus notas de versión no dicen dónde procesan esos asistentes las solicitudes ni qué datos reciben.",
          "La política de privacidad del fabricante cubre sus sitios web, servicios y software, incluido DaVinci Resolve; PromptQuorum no encontró allí ninguna declaración sobre el procesamiento de IA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tu responsabilidad: las imágenes, fotos y audio que procesas pueden mostrar o grabar a otras personas. Comprueba el consentimiento y las condiciones de cualquier asistente de IA que conectes antes de enviarle datos del proyecto. No es asesoramiento jurídico."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Actualizar sin copia de seguridad:** según el readme, los proyectos creados o abiertos en 21.2.2 ya no se abren en 20.3.2.",
          "**Pensar que 4 GB de VRAM bastan para la IA:** las herramientas avanzadas necesitan al menos 16 GB en Windows y Linux.",
          "**Mantener un controlador antiguo:** el readme fija versiones mínimas del controlador NVIDIA Studio.",
          "**Esperar resultados de IntelliSearch sin preparar nada:** primero hay que descargar el modelo y analizar los clips."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio",
        "content": [
          "**Según la página en español del fabricante, DaVinci Resolve Studio cuesta 255 €; la página no aclara el tratamiento del IVA.** Los precios se consultaron el 24 de diciembre de 2026."
        ],
        "columns": [
          "Edición",
          "Precio",
          "Fuente"
        ],
        "rows": [
          {
            "Edición": "Studio (página ES)",
            "Precio": "255 €",
            "Fuente": "Página del fabricante"
          },
          {
            "Edición": "Versión gratuita",
            "Precio": "Descarga aparte",
            "Fuente": "Página del fabricante"
          },
          {
            "Edición": "Studio en iPad",
            "Precio": "Compra integrada",
            "Fuente": "Ficha de App Store"
          }
        ],
        "note": "El fabricante indica la versión gratuita hasta 60 fps y Ultra HD y Studio hasta 120 fps y 32K. Los precios en tu país pueden variar según impuestos locales; confírmalo en la página del fabricante antes de comprar."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién",
        "items": [
          "**Editores de vídeo y coloristas** que quieren saber qué herramientas de IA añade Studio a la versión gratuita del fabricante y qué necesita el equipo.",
          "**Fotógrafos y editores que ya usan DaVinci Resolve** y valoran la actualización de pago por las herramientas del Neural Engine.",
          "**Quienes quieren que un asistente de IA maneje el editor**: el fabricante admite Claude, Claude Code y ChatGPT Codex desde la 21.1, pero sus páginas no dicen dónde procesan los datos esos asistentes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio frente a alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "DaVinci Resolve Studio",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "De pago / cerrado",
            "Diferencia clave": "Editor completo con IA Neural Engine"
          },
          {
            "App": "[OpenChatCut](/es/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Edición AGPL / Pro de pago",
            "Diferencia clave": "Editor de vídeo con IA por chat o MCP"
          },
          {
            "App": "[Orcah Studio](/es/power-local-llm/orcah-studio-review)",
            "Plataformas": "Mac, autoalojado",
            "Precio / licencia": "Edición AGPL / app Mac de pago",
            "Diferencia clave": "Busca material por voz, rostros"
          },
          {
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "AGPL-3.0",
            "Diferencia clave": "Escalador de imágenes con IA, no editor"
          }
        ],
        "note": "Son vecinos, no sustitutos directos: DaVinci Resolve Studio es una suite profesional completa. Confirma el precio, la licencia y las plataformas de cada app en su propia página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿DaVinci Resolve Studio es IA local?",
            "a": "Según la New Features Guide del fabricante, varias de sus herramientas de IA usan modelos descargados en tu equipo; las páginas del fabricante no lo dicen de cada herramienta, y los asistentes de IA conectados son aparte. Por eso PromptQuorum lo etiqueta como híbrido."
          },
          {
            "q": "¿Qué añade Studio frente a la versión gratuita?",
            "a": "Según el fabricante, Studio añade las herramientas del DaVinci Neural Engine, hasta 120 fps y 32K, compatibilidad con varias GPU, Dolby Vision y HDR10+, Resolve FX adicionales, audio inmersivo y scripting; indica la versión gratuita hasta 60 fps y Ultra HD."
          },
          {
            "q": "¿Necesito conexión a internet?",
            "a": "Las páginas del fabricante no dicen si las herramientas de IA funcionan sin ella. Su New Features Guide dice que los modelos de IA se descargan del Extras Download Manager."
          },
          {
            "q": "¿Qué herramientas de IA tiene?",
            "a": "El fabricante nombra, entre otras, reconocimiento facial, Super Scale, Speed Warp, Magic Mask, Smart Reframe, eliminación de objetos, detección de cortes de escena, IntelliSearch, CineFocus, Voice Isolation, Music Remixer y un Speech Generator."
          },
          {
            "q": "¿Cuánto cuesta?",
            "a": "La página en español del fabricante indicaba 255 € el 24 de diciembre de 2026, sin aclarar el IVA; la versión gratuita es una descarga aparte. Comprueba el precio actual antes de comprar."
          },
          {
            "q": "¿Funciona en iPad?",
            "a": "El fabricante ofrece una app aparte, DaVinci Resolve for iPad; su ficha de App Store dice que las herramientas Studio, impulsadas por el DaVinci AI Neural Engine, vienen con una compra integrada de Studio. Esta reseña cubre el software de escritorio."
          },
          {
            "q": "¿Puedo conectar Claude o ChatGPT?",
            "a": "Según el fabricante, desde la 21.1 Resolve admite la integración de asistentes de IA como Claude, Claude Code y ChatGPT Codex, y su resumen de versiones dice que la 21.2.1 la amplió. Sus páginas no dicen dónde procesan tus datos esos asistentes."
          },
          {
            "q": "¿Es de código abierto?",
            "a": "PromptQuorum no encontró en las páginas del fabricante ningún repositorio de código fuente del software de escritorio; el fabricante vende Studio como producto con licencia, así que considéralo cerrado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "DaVinci Resolve Studio encaja con editores, coloristas y fotógrafos que quieren búsqueda con IA, reescalado y máscaras dentro de una suite profesional; según el fabricante, varias de estas herramientas usan modelos descargados en tu equipo, y la versión gratuita permite aprender antes el editor.",
          "Antes de comprar: las herramientas de IA avanzadas necesitan al menos 16 GB, Studio es una licencia de pago y código cerrado, y los asistentes de IA conectados pueden enviar datos del proyecto a su proveedor."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de Studio](https://www.blackmagicdesign.com/es/products/davinciresolve/studio) — precio, ediciones y descripción del Neural Engine.",
          "[Resumen del producto](https://www.blackmagicdesign.com/es/products/davinciresolve) — versión 21 y herramientas de IA.",
          "[Página de la IA Neural Engine](https://www.blackmagicdesign.com/es/products/davinciresolve/ai) — qué impulsa el Neural Engine y la mención de la GPU.",
          "[Notas de versión (readme 21.2.2)](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964): fecha de versión, requisitos, instalación y copia de seguridad.",
          "[Resumen de notas de versión](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2 y notas sobre asistentes de IA.",
          "[New Features Guide 21 (PDF)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — descargas de modelos, IntelliSearch y otras herramientas de IA.",
          "[Política de privacidad](https://www.blackmagicdesign.com/es/privacy) — operador y dirección.",
          "[Ficha de App Store](https://apps.apple.com/es/app/davinci-resolve-for-ipad/id1581363826) — app para iPad y compra integrada de Studio."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OpenChatCut](/es/power-local-llm/openchatcut-review) — un editor de vídeo con IA y agente de chat.",
          "[Reseña de Orcah Studio](/es/power-local-llm/orcah-studio-review) — búsqueda de vídeo para Mac y Docker.",
          "[Reseña de Upscayl](/es/power-local-llm/upscayl-review) — un escalador de imágenes de escritorio.",
          "[Herramientas locales de imagen, vídeo y visión comparadas](/es/power-local-llm/local-llm-images-video-compared) — la comparativa de la categoría.",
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-fr.webp",
    "title": "DaVinci Resolve Studio : avis, recherche IA dans vos rushes et Neural Engine",
    "seoTitle": "DaVinci Resolve Studio : avis et recherche IA des rushes",
    "intro": "DaVinci Resolve Studio est la version payante de la suite de montage, d’étalonnage et d’audio de Blackmagic Design. Cet avis présente les outils d’IA du DaVinci Neural Engine, leur installation, la configuration requise et leur lieu d’exécution selon le fabricant.",
    "metaDescription": "Avis sur DaVinci Resolve Studio : selon le fabricant, IntelliSearch retrouve personnes et objets dans vos clips. Outils IA, installation, prix.",
    "twitterDescription": "Avis DaVinci Resolve Studio : recherche IA dans les rushes, Neural Engine, installation, configuration et prix selon le fabricant.",
    "audience": "Monteurs, étalonneurs et photographes qui veulent savoir quels outils d’IA la version payante Studio ajoute, ce que dit le fabricant sur leur exécution et ce que le logiciel exige.",
    "readTime": "9 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "test DaVinci Resolve Studio",
    "targetKeywords": [
      "test davinci resolve studio",
      "davinci resolve neural engine",
      "davinci resolve outils ia",
      "davinci resolve studio gratuit différence",
      "davinci resolve intellisearch",
      "davinci resolve studio prix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**DaVinci Resolve Studio place la recherche IA dans vos rushes au cœur d’un éditeur vidéo complet : selon Blackmagic Design, IntelliSearch retrouve des personnes et des objets dans vos clips grâce à un modèle d’IA téléchargé sur votre ordinateur.** La version 21.2.2 (14 décembre 2026) est l’édition payante au code fermé, et le fabricant propose une version gratuite pour commencer.",
    "quickAnswerTop": {
      "fr": {
        "question": "Les outils d’IA de DaVinci Resolve Studio s’exécutent-ils sur mon propre ordinateur ?",
        "answer": "Selon le New Features Guide du fabricant, des outils comme IntelliSearch et le Speech Generator exigent un modèle d’IA téléchargé via l’Extras Download Manager, puis travaillent sur votre ordinateur ; mais les pages produit du fabricant ne disent pas, de façon générale, où chaque outil d’IA s’exécute.",
        "bullets": [
          "Le fabricant dit qu’IntelliSearch exige d’abord un téléchargement de modèle ; vous analysez ensuite les clips du Media Pool et attendez que votre ordinateur ait terminé.",
          "Le fabricant décrit son Neural Engine comme utilisant « les dernières innovations GPU pour l’IA et l’apprentissage profond ».",
          "Depuis la version 21.1, le fabricant prend aussi en charge la connexion d’assistants d’IA comme Claude, Claude Code et ChatGPT Codex ; ses pages ne disent pas où ces assistants traitent les données."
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
        "label": "Obtenir DaVinci Resolve Studio",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’est Studio",
        "anchor": "what-is"
      },
      {
        "label": "Les outils d’IA",
        "anchor": "ai-tools"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Installer Studio et ses modèles d’IA",
        "anchor": "setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Où l’IA s’exécute",
        "anchor": "where-ai-runs"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Prix",
        "anchor": "pricing"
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DaVinci Resolve Studio est la version payante de la suite vidéo de Blackmagic Design ; selon le fabricant, elle inclut les outils d’IA du DaVinci Neural Engine."
          },
          {
            "type": "plain-terms",
            "text": "Le fabricant dit que plusieurs de ces outils utilisent des modèles d’IA que vous téléchargez sur votre ordinateur ; il prend aussi en charge des assistants d’IA externes, et ses pages ne disent pas où ceux-ci traitent les données."
          }
        ],
        "items": [
          "Hybride : selon le guide du fabricant, plusieurs outils d’IA utilisent des modèles téléchargés sur votre ordinateur ; les assistants d’IA connectés sont distincts, et le fabricant ne dit pas où ils traitent les données.",
          "Maintenance : version 21.2.2 ; le readme du fabricant est daté du 14 décembre 2026.",
          "Licence : code fermé ; le fabricant vend Studio sous licence payante et propose une version gratuite distincte.",
          "Coût : 255 € sur la page française du fabricant (la page ne précise pas la TVA).",
          "Plateformes : Mac Apple silicon, Windows et Linux ; selon le fabricant, les outils d’IA avancés exigent au moins 16 Go de mémoire sur Mac et 16 Go de VRAM sous Windows et Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni testé, ni audité DaVinci Resolve Studio. Les affirmations sur les outils d’IA, leur exécution, la configuration requise et les prix sont celles du fabricant. Les images et sons peuvent contenir des visages et des voix de tiers ; la reconnaissance faciale ou la génération de voix soulèvent des questions de consentement et de protection des données que vous devez vérifier (pas un avis juridique)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir DaVinci Resolve Studio",
        "content": [
          "**DaVinci Resolve Studio se télécharge sur le site du fabricant pour Mac, Windows et Linux ; le fabricant le vend sous licence payante et propose aussi une version gratuite distincte.** Selon ses notes de version, Studio exige une clé de licence (dongle), une licence Blackmagic Cloud ou un code d’activation logiciel."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Page Studio",
            "Lien": "[blackmagicdesign.com/fr/products/davinciresolve/studio](https://www.blackmagicdesign.com/fr/products/davinciresolve/studio)"
          },
          {
            "Élément": "Présentation du produit",
            "Lien": "[blackmagicdesign.com/fr/products/davinciresolve](https://www.blackmagicdesign.com/fr/products/davinciresolve)"
          },
          {
            "Élément": "Page de l’IA Neural Engine",
            "Lien": "[blackmagicdesign.com/fr/products/davinciresolve/ai](https://www.blackmagicdesign.com/fr/products/davinciresolve/ai)"
          },
          {
            "Élément": "Notes de version (readme)",
            "Lien": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "Élément": "New Features Guide 21 (PDF)",
            "Lien": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[blackmagicdesign.com/fr/privacy](https://www.blackmagicdesign.com/fr/privacy)"
          },
          {
            "Élément": "App iPad (App Store)",
            "Lien": "[apps.apple.com](https://apps.apple.com/fr/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "Version examinée : 21.2.2, d’après le readme du fabricant mis à jour le 14 décembre 2026. Le logiciel de bureau est à code fermé."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "Attribut": "Dernière mise à jour",
            "DaVinci Resolve Studio": "14 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "DaVinci Resolve Studio": "Code fermé, licence Studio payante"
          },
          {
            "Attribut": "Plateforme",
            "DaVinci Resolve Studio": "Mac, Windows, Linux"
          },
          {
            "Attribut": "Traitement",
            "DaVinci Resolve Studio": "Hybride, d’après le guide du fabricant"
          },
          {
            "Attribut": "Outils d’IA",
            "DaVinci Resolve Studio": "DaVinci Neural Engine, selon le fabricant"
          },
          {
            "Attribut": "Version gratuite",
            "DaVinci Resolve Studio": "Téléchargement distinct, selon le fabricant"
          },
          {
            "Attribut": "Prix",
            "DaVinci Resolve Studio": "255 € (page FR du fabricant)"
          },
          {
            "Attribut": "Fabricant",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd (Australie)"
          },
          {
            "Attribut": "iPad",
            "DaVinci Resolve Studio": "App distincte, Studio en achat intégré"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce qu’est Studio",
        "content": [
          "**Selon son fabricant, DaVinci Resolve est une seule application pour le montage, l’étalonnage, les effets visuels, le motion design et la postproduction audio, et Studio en est la version payante avec plus de 100 fonctions avancées.** Le fabricant cite des limites plus élevées (jusqu’à 120 i/s et 32K, contre 60 i/s et Ultra HD dans la version gratuite), la prise en charge multi-GPU, des Resolve FX supplémentaires, l’audio immersif et le DaVinci AI Neural Engine.",
          "Le fabricant dit que le Neural Engine « utilise des réseaux neuronaux profonds et de l’apprentissage automatique de pointe pour alimenter de nombreuses fonctions exclusives à DaVinci Resolve Studio ». Il cite la reconnaissance faciale, Super Scale, le retiming Speed Warp, le désentrelacement, Magic Mask, Smart Reframe, la suppression d’objets et la détection de coupes.",
          "La version 21 a ajouté une page Photo et des outils d’IA comme IntelliSearch, CineFocus et la retouche du visage, selon le fabricant. Cet article ne couvre que les outils d’IA, pas le montage, l’étalonnage ou l’audio en général, et les pages du fabricant ne marquent pas chaque nouvel outil d’IA comme Studio ou gratuit."
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "Les outils d’IA",
        "content": [
          "**Le fabricant documente ces outils d’IA sur ses propres pages ; sa liste de fonctions actuelle indique lesquels exigent la licence Studio.**"
        ],
        "columns": [
          "Outil d’IA",
          "Selon le fabricant",
          "Source"
        ],
        "rows": [
          {
            "Outil d’IA": "IntelliSearch",
            "Selon le fabricant": "Trouve personnes, objets ; modèle à télécharger",
            "Source": "Guide 21"
          },
          {
            "Outil d’IA": "Speech Generator",
            "Selon le fabricant": "Texte vers voix off ; modèle à télécharger",
            "Source": "Guide 21"
          },
          {
            "Outil d’IA": "Slate Finder, Slate ID",
            "Selon le fabricant": "Détecte, lit les clap ; modèle à télécharger",
            "Source": "Guide 21"
          },
          {
            "Outil d’IA": "Motion DeBlur",
            "Selon le fabricant": "Calcule de nouveaux clips sur votre poste",
            "Source": "Guide 21"
          },
          {
            "Outil d’IA": "Super Scale",
            "Selon le fabricant": "Agrandit le HD en 4K et 8K",
            "Source": "Page Studio"
          },
          {
            "Outil d’IA": "Magic Mask, Smart Reframe",
            "Selon le fabricant": "Isole, suit des objets ; recadre les plans",
            "Source": "Page Studio"
          },
          {
            "Outil d’IA": "Voice Isolation, Music Remixer",
            "Selon le fabricant": "Outils audio d’IA de la page Fairlight",
            "Source": "Page IA"
          },
          {
            "Outil d’IA": "Intégration d’assistants d’IA",
            "Selon le fabricant": "Relie Claude, Claude Code, ChatGPT Codex",
            "Source": "Version 21.1"
          }
        ],
        "note": "Le New Features Guide du fabricant pour la version 21 est daté d’avril 2026 et parle encore d’une bêta ; le comportement peut différer dans la version finale."
      },
      "requirements": {
        "id": "requirements",
        "title": "Prérequis",
        "content": [
          "**Selon le readme 21.2.2, Studio fonctionne sur Mac Apple silicon sous macOS 15 ou plus, Windows 10, Windows 11 pour Arm et Rocky Linux 8.6 ; les outils d’IA avancés exigent au moins 16 Go de mémoire sur Mac et 16 Go de VRAM sous Windows et Linux.**"
        ],
        "columns": [
          "Élément",
          "Selon le fabricant"
        ],
        "rows": [
          {
            "Élément": "macOS",
            "Selon le fabricant": "15 ou plus, Apple silicon, 8 Go de RAM"
          },
          {
            "Élément": "Windows",
            "Selon le fabricant": "Creators Update ou plus, 16 Go de RAM"
          },
          {
            "Élément": "GPU Windows",
            "Selon le fabricant": "Intégré, ou dédié avec 4 Go de VRAM"
          },
          {
            "Élément": "Windows pour Arm",
            "Selon le fabricant": "Snapdragon X Elite ou NVIDIA RTX Spark"
          },
          {
            "Élément": "Linux",
            "Selon le fabricant": "Rocky Linux 8.6, 32 Go RAM, 4 Go VRAM"
          },
          {
            "Élément": "IA avancée",
            "Selon le fabricant": "Mac : 16 Go ; Win/Linux : 16 Go de VRAM"
          },
          {
            "Élément": "Licence",
            "Selon le fabricant": "Dongle, licence Cloud ou code d’activation"
          }
        ],
        "note": "Le readme indique aussi au moins 32 Go de RAM et 12 Go de VRAM pour le rendu en arrière-plan sous Windows et Linux, et 16 Go pour Fusion sur Mac. Il ne précise pas quels outils d’IA sont dits avancés."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Studio et ses modèles d’IA",
        "content": [
          "**Installez Studio depuis le téléchargement du fabricant, activez la licence, puis téléchargez les modèles d’IA voulus.**"
        ],
        "numberedItems": [
          "Vérifiez la configuration et, sous Windows ou Linux, mettez à jour le pilote graphique (NVIDIA Studio 581.57 ou plus sous Windows, 580.119.02 ou plus sous Linux).",
          "Avant une mise à niveau, sauvegardez la bibliothèque de projets et les projets.",
          "Téléchargez Studio depuis la [page Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) et lancez l’installateur par double-clic.",
          "Activez Studio avec une clé dongle, une licence Blackmagic Cloud ou un code d’activation.",
          "Dans l’Extras Download Manager, téléchargez les modèles d’IntelliSearch, du Speech Generator ou de Slate Finder ([New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf))."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Retrouver un plan :** téléchargez le modèle IntelliSearch, analysez les clips du Media Pool, puis cherchez une personne ou un objet.",
          "**Ajouter une voix off :** le Speech Generator transforme un texte en voix.",
          "**Réutiliser des sources HD :** selon le fabricant, Super Scale les agrandit en 4K ou 8K."
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "Où l’IA s’exécute",
        "content": [
          "**Selon le New Features Guide du fabricant, plusieurs outils d’IA de Studio utilisent des modèles téléchargés sur votre ordinateur ; les assistants IA connectés sont à part.** C’est pourquoi cet avis classe Studio comme hybride."
        ],
        "items": [
          "Le fabricant dit qu’IntelliSearch, le Speech Generator et Slate Finder exigent chacun un modèle d’IA téléchargé depuis l’Extras Download Manager avant utilisation.",
          "Selon lui, IntelliSearch analyse les clips du Media Pool pendant que votre ordinateur travaille, et Motion DeBlur calcule de nouveaux clips sur votre poste de travail.",
          "La page IA du fabricant dit que le Neural Engine utilise « les dernières innovations GPU pour l’IA et l’apprentissage profond » ; sa page Studio cite Metal sur Mac, OpenCL et CUDA sous Windows et Linux.",
          "Les pages du fabricant ne disent pas si chaque outil d’IA fonctionne sans connexion internet.",
          "Depuis la 21.1, le fabricant prend en charge l’intégration d’assistants d’IA comme Claude, Claude Code et ChatGPT Codex ; ses notes de version ne disent rien de l’endroit où ces assistants traitent les requêtes ni des données qu’ils reçoivent.",
          "La politique de confidentialité du fabricant couvre ses sites, services et logiciels, dont DaVinci Resolve ; PromptQuorum n’y a trouvé aucune déclaration sur le traitement par l’IA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Votre responsabilité : les images, photos et sons que vous traitez peuvent montrer ou enregistrer d’autres personnes. Vérifiez le consentement et les conditions de tout assistant d’IA connecté avant de lui envoyer des données de projet. Ce n’est pas un avis juridique."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mettre à niveau sans sauvegarde :** selon le readme, les projets créés ou ouverts en 21.2.2 ne s’ouvrent plus en 20.3.2.",
          "**Croire que 4 Go de VRAM suffisent pour l’IA :** les outils avancés en exigent au moins 16 Go sous Windows et Linux.",
          "**Garder un ancien pilote :** le readme fixe des versions minimales du pilote NVIDIA Studio.",
          "**Attendre des résultats d’IntelliSearch sans préparation :** il faut d’abord télécharger le modèle et analyser les clips."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix",
        "content": [
          "**Selon la page française du fabricant, DaVinci Resolve Studio coûte 255 € ; la page ne précise pas le traitement de la TVA.** Les prix ont été relevés le 24 décembre 2026."
        ],
        "columns": [
          "Édition",
          "Prix",
          "Source"
        ],
        "rows": [
          {
            "Édition": "Studio (page FR)",
            "Prix": "255 €",
            "Source": "Page du fabricant"
          },
          {
            "Édition": "Version gratuite",
            "Prix": "Téléchargement distinct",
            "Source": "Page du fabricant"
          },
          {
            "Édition": "Studio sur iPad",
            "Prix": "Achat intégré",
            "Source": "Fiche App Store"
          }
        ],
        "note": "Le fabricant donne la version gratuite jusqu’à 60 i/s et Ultra HD, et Studio jusqu’à 120 i/s et 32K. Vérifiez le prix pour votre pays sur la page du fabricant avant d’acheter."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Monteurs et étalonneurs** qui veulent savoir quels outils d’IA Studio ajoute à la version gratuite du fabricant et ce qu’exige l’ordinateur.",
          "**Photographes et monteurs qui utilisent déjà DaVinci Resolve** et envisagent la mise à niveau payante pour les outils du Neural Engine.",
          "**Ceux qui veulent qu’un assistant d’IA pilote l’éditeur** : le fabricant prend en charge Claude, Claude Code et ChatGPT Codex depuis la 21.1, mais ses pages ne disent pas où ces assistants traitent les données."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio face aux alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "DaVinci Resolve Studio",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Payant / fermé",
            "Différence clé": "Éditeur complet avec IA Neural Engine"
          },
          {
            "App": "[OpenChatCut](/fr/power-local-llm/openchatcut-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Édition AGPL / Pro payant",
            "Différence clé": "Éditeur vidéo IA piloté par chat ou MCP"
          },
          {
            "App": "[Orcah Studio](/fr/power-local-llm/orcah-studio-review)",
            "Plateformes": "Mac, auto-hébergé",
            "Prix / licence": "Édition AGPL / app Mac payante",
            "Différence clé": "Cherche les rushes par voix, visages"
          },
          {
            "App": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "AGPL-3.0",
            "Différence clé": "Agrandisseur d’images IA, pas un éditeur"
          }
        ],
        "note": "Ce sont des voisins, pas des remplaçants directs : DaVinci Resolve Studio est une suite professionnelle complète. Vérifiez le prix, la licence et les plateformes de chaque app sur sa propre page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "DaVinci Resolve Studio est-il une IA locale ?",
            "a": "Selon le New Features Guide du fabricant, plusieurs de ses outils d’IA utilisent des modèles téléchargés sur votre ordinateur ; les pages du fabricant ne le disent pas pour chaque outil, et les assistants d’IA connectés sont distincts. C’est pourquoi PromptQuorum le classe comme hybride."
          },
          {
            "q": "Qu’ajoute Studio par rapport à la version gratuite ?",
            "a": "Selon le fabricant, Studio ajoute les outils du DaVinci Neural Engine, jusqu’à 120 i/s et 32K, le multi-GPU, Dolby Vision et HDR10+, des Resolve FX supplémentaires, l’audio immersif et le scripting ; il donne la version gratuite jusqu’à 60 i/s et Ultra HD."
          },
          {
            "q": "Faut-il une connexion internet ?",
            "a": "Les pages du fabricant ne disent pas si les outils d’IA fonctionnent sans. Son New Features Guide dit que les modèles d’IA se téléchargent depuis l’Extras Download Manager."
          },
          {
            "q": "Quels outils d’IA propose-t-il ?",
            "a": "Le fabricant cite notamment la reconnaissance faciale, Super Scale, Speed Warp, Magic Mask, Smart Reframe, la suppression d’objets, la détection de coupes, IntelliSearch, CineFocus, Voice Isolation, Music Remixer et un Speech Generator."
          },
          {
            "q": "Combien ça coûte ?",
            "a": "La page française du fabricant indiquait 255 € le 24 décembre 2026, sans préciser la TVA ; la version gratuite est un téléchargement distinct. Vérifiez le prix actuel avant d’acheter."
          },
          {
            "q": "Fonctionne-t-il sur iPad ?",
            "a": "Le fabricant propose une app distincte, DaVinci Resolve for iPad ; sa fiche App Store dit que les outils Studio, propulsés par le DaVinci AI Neural Engine, s’obtiennent par un achat intégré Studio. Cet article couvre le logiciel de bureau."
          },
          {
            "q": "Puis-je connecter Claude ou ChatGPT ?",
            "a": "Selon le fabricant, Resolve prend en charge depuis la 21.1 l’intégration d’assistants d’IA comme Claude, Claude Code et ChatGPT Codex, et son résumé de versions dit que la 21.2.1 l’a étendue. Ses pages ne disent pas où ces assistants traitent vos données."
          },
          {
            "q": "Est-il open source ?",
            "a": "PromptQuorum n’a trouvé sur les pages du fabricant aucun dépôt de code source pour le logiciel de bureau ; le fabricant vend Studio comme produit sous licence, considérez-le donc comme fermé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DaVinci Resolve Studio convient aux monteurs, étalonneurs et photographes qui veulent la recherche IA, l’upscaling et le masquage dans une suite professionnelle ; selon le fabricant, plusieurs de ces outils utilisent des modèles téléchargés sur votre ordinateur, et la version gratuite permet d’apprendre d’abord l’éditeur.",
          "Avant d’acheter : les outils d’IA avancés exigent au moins 16 Go, Studio est une licence payante à code fermé, et les assistants IA connectés peuvent envoyer des données de projet à leur fournisseur."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page Studio](https://www.blackmagicdesign.com/fr/products/davinciresolve/studio) — prix, éditions et description du Neural Engine.",
          "[Présentation du produit](https://www.blackmagicdesign.com/fr/products/davinciresolve) — version 21 et outils d’IA.",
          "[Page de l’IA Neural Engine](https://www.blackmagicdesign.com/fr/products/davinciresolve/ai) — ce que propulse le Neural Engine et la mention du GPU.",
          "[Notes de version (readme 21.2.2)](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964) : date de version, configuration, installation et sauvegarde des projets.",
          "[Résumé des notes de version](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2 et notes sur les assistants d’IA.",
          "[New Features Guide 21 (PDF)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — téléchargements de modèles, IntelliSearch et autres outils d’IA.",
          "[Politique de confidentialité](https://www.blackmagicdesign.com/fr/privacy) — exploitant et adresse.",
          "[Fiche App Store](https://apps.apple.com/fr/app/davinci-resolve-for-ipad/id1581363826) — app iPad et achat intégré Studio."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OpenChatCut Review](/fr/power-local-llm/openchatcut-review) — un éditeur vidéo IA avec agent de chat.",
          "[Orcah Studio Review](/fr/power-local-llm/orcah-studio-review) — recherche vidéo pour Mac et Docker.",
          "[Upscayl Review](/fr/power-local-llm/upscayl-review) — un agrandisseur d’images de bureau.",
          "[Outils locaux d’image, vidéo et vision comparés](/fr/power-local-llm/local-llm-images-video-compared) — la comparaison de la catégorie.",
          "[Répertoire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-ja.webp",
    "title": "DaVinci Resolve Studioレビュー：AIで素材検索とNeural Engine",
    "seoTitle": "DaVinci Resolve Studio：AI検索レビュー",
    "intro": "DaVinci Resolve Studioは、Blackmagic Designの動画編集・カラー・オーディオ統合ソフトの有料版です。このレビューではDaVinci Neural EngineのAIツール、導入手順、必要な環境、メーカーが説明する実行場所を紹介します。",
    "metaDescription": "DaVinci Resolve Studioレビュー：メーカーによるとIntelliSearchがクリップ内の人物や物を検索。AIツール、導入手順、動作環境、価格を解説。",
    "twitterDescription": "DaVinci Resolve Studio：AI検索レビュー、Neural Engine、導入手順、動作環境、価格をメーカー情報から解説。",
    "audience": "有料のStudio版で追加されるAIツール、それらがどこで動作するかについてのメーカーの説明、必要な動作環境を知りたい動画編集者、カラリスト、写真家向けです。",
    "readTime": "9分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DaVinci Resolve Studio レビュー",
    "targetKeywords": [
      "davinci resolve studio レビュー",
      "davinci resolve neural engine",
      "davinci resolve ai ツール",
      "davinci resolve studio 無料版 違い",
      "davinci resolve intellisearch",
      "davinci resolve studio 価格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**DaVinci Resolve Studioは、AIによる素材検索を本格的な動画編集ソフトに組み込んでいます。Blackmagic Designによると、IntelliSearchはパソコンにダウンロードしたAIモデルでクリップ内の人物や物を見つけます。** バージョン21.2.2（2026年12月14日）はクローズドソースの有料版で、まずは無料版から始められます。",
    "quickAnswerTop": {
      "ja": {
        "question": "DaVinci Resolve StudioのAIツールは自分のコンピューターで動きますか？",
        "answer": "メーカーのNew Features Guideによると、IntelliSearchやSpeech GeneratorなどはExtras Download ManagerでAIモデルをダウンロードしてから、お使いのコンピューター上で動作します。ただし、すべてのAIツールがどこで動くかは、メーカーの製品ページでは一般的に説明されていません。",
        "bullets": [
          "メーカーによると、IntelliSearchは先にモデルのダウンロードが必要で、その後Media Poolのクリップを解析し、コンピューターの処理完了を待ちます。",
          "メーカーはNeural Engineについて「AIとディープラーニングのための最新のGPU技術を使用」と説明しています。",
          "メーカーはバージョン21.1から、Claude、Claude Code、ChatGPT CodexなどのAIアシスタントとの連携にも対応しています。これらがどこでデータを処理するかは、メーカーのページに記載がありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "DaVinci Resolve Studioの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Studioとは",
        "anchor": "what-is"
      },
      {
        "label": "AIツール",
        "anchor": "ai-tools"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "StudioとAIモデルの導入手順",
        "anchor": "setup"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "AIが動作する場所",
        "anchor": "where-ai-runs"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "価格",
        "anchor": "pricing"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "代替",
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
            "text": "DaVinci Resolve Studioは、Blackmagic Designの動画ソフトの有料版で、メーカーによるとDaVinci Neural EngineのAIツールを含みます。"
          },
          {
            "type": "plain-terms",
            "text": "メーカーによると、これらのツールの一部はコンピューターにダウンロードするAIモデルを使います。外部のAIアシスタントとの連携にも対応していますが、それらがどこでデータを処理するかはメーカーのページに記載がありません。"
          }
        ],
        "items": [
          "ハイブリッド：メーカーのガイドによると、複数のAIツールはコンピューターにダウンロードしたモデルを使います。連携するAIアシスタントは別で、メーカーはそれらの処理場所を述べていません。",
          "メンテナンス：バージョン21.2.2。メーカーのreadmeの日付は2026年12月14日です。",
          "ライセンス：クローズドソース。メーカーはStudioを有料ライセンスとして販売し、無料版は別に提供しています。",
          "費用：メーカーの日本語ページで¥51,980（税込）。",
          "対応環境：Appleシリコン搭載Mac、Windows、Linux。メーカーによると高度なAIツールにはMacでメモリ16GB以上、WindowsとLinuxでVRAM 16GB以上が必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはDaVinci Resolve Studioをインストール、テスト、監査していません。AIツール、動作場所、動作環境、価格に関する記述はメーカーの説明です。映像や音声には他人の顔や声が含まれることがあり、顔認識や音声生成には同意や個人データ保護の問題が伴うため、ご自身で確認してください（法的助言ではありません）。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DaVinci Resolve Studioの入手",
        "content": [
          "**DaVinci Resolve Studioは、メーカーのサイトからMac、Windows、Linux向けにダウンロードします。メーカーは有料ライセンスとして販売し、別に無料版も提供しています。** メーカーのリリースノートによると、Studioにはライセンスドングル、Blackmagic Cloudライセンス、またはソフトウェア認証コードが必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "Studioのページ",
            "リンク": "[blackmagicdesign.com/jp/products/davinciresolve/studio](https://www.blackmagicdesign.com/jp/products/davinciresolve/studio)"
          },
          {
            "項目": "製品概要",
            "リンク": "[blackmagicdesign.com/jp/products/davinciresolve](https://www.blackmagicdesign.com/jp/products/davinciresolve)"
          },
          {
            "項目": "AI Neural Engineのページ",
            "リンク": "[blackmagicdesign.com/jp/products/davinciresolve/ai](https://www.blackmagicdesign.com/jp/products/davinciresolve/ai)"
          },
          {
            "項目": "リリースノート（readme）",
            "リンク": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "項目": "New Features Guide 21（PDF）",
            "リンク": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[blackmagicdesign.com/jp/privacy](https://www.blackmagicdesign.com/jp/privacy)"
          },
          {
            "項目": "iPadアプリ（App Store）",
            "リンク": "[apps.apple.com](https://apps.apple.com/jp/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "対象バージョン：21.2.2（2026年12月14日更新のメーカーreadmeに基づく）。デスクトップ版はクローズドソースです。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "項目": "最終更新",
            "DaVinci Resolve Studio": "2026年12月14日"
          },
          {
            "項目": "ライセンス",
            "DaVinci Resolve Studio": "クローズドソース、有料Studio版"
          },
          {
            "項目": "プラットフォーム",
            "DaVinci Resolve Studio": "Mac、Windows、Linux"
          },
          {
            "項目": "処理場所",
            "DaVinci Resolve Studio": "ハイブリッド（メーカーのガイドによる）"
          },
          {
            "項目": "AIツール",
            "DaVinci Resolve Studio": "DaVinci Neural Engine（メーカーによる）"
          },
          {
            "項目": "無料版",
            "DaVinci Resolve Studio": "別途ダウンロード（メーカーによる）"
          },
          {
            "項目": "価格",
            "DaVinci Resolve Studio": "¥51,980（税込、メーカーの日本語ページ）"
          },
          {
            "項目": "メーカー",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd（オーストラリア）"
          },
          {
            "項目": "iPad",
            "DaVinci Resolve Studio": "別アプリ、Studioはアプリ内課金"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Studioとは",
        "content": [
          "**メーカーによると、DaVinci Resolveは編集、カラー補正、VFX、モーショングラフィックス、オーディオポストプロダクションを1つにまとめたアプリで、Studioは100以上の高度な機能を備えた有料版です。** メーカーは、無料版の60 fpsとUltra HDに対しStudioは最大120 fpsと32K、マルチGPU対応、追加のResolve FX、イマーシブオーディオ、DaVinci AI Neural Engineを挙げています。",
          "メーカーは、Neural Engineが「最先端のディープニューラルネットワークと機械学習を使い、DaVinci Resolve Studio限定の多くの機能を支える」と述べています。顔認識、Super Scale、Speed Warpリタイミング、デインターレース、Magic Mask、Smart Reframe、オブジェクト除去、シーンカット検出が挙げられています。",
          "メーカーによると、バージョン21ではPhotoページと、IntelliSearch、CineFocus、顔のリファインメントなどのAIツールが加わりました。このレビューはAIツールのみを扱い、編集・カラー・オーディオ全般は対象外です。また、メーカーのページは新しいAIツールのすべてをStudio専用か無料かで区別していません。"
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "AIツール",
        "content": [
          "**メーカーは以下のAIツールを自社ページで説明しています。個々のツールにStudioライセンスが必要かどうかは、メーカーの最新の機能一覧で確認してください。**"
        ],
        "columns": [
          "AIツール",
          "メーカーの説明",
          "出典"
        ],
        "rows": [
          {
            "AIツール": "IntelliSearch",
            "メーカーの説明": "人物と物体を検索、先にモデル取得",
            "出典": "Guide 21"
          },
          {
            "AIツール": "Speech Generator",
            "メーカーの説明": "テキストから音声、先にモデル取得",
            "出典": "Guide 21"
          },
          {
            "AIツール": "Slate Finder、Slate ID",
            "メーカーの説明": "カチンコを検出・読取、モデル取得",
            "出典": "Guide 21"
          },
          {
            "AIツール": "Motion DeBlur",
            "メーカーの説明": "新しいクリップをワークステーションで生成",
            "出典": "Guide 21"
          },
          {
            "AIツール": "Super Scale",
            "メーカーの説明": "HD素材を4Kと8Kに拡大",
            "出典": "Studioページ"
          },
          {
            "AIツール": "Magic Mask、Smart Reframe",
            "メーカーの説明": "被写体の分離と追跡、リフレーム",
            "出典": "Studioページ"
          },
          {
            "AIツール": "Voice Isolation、Music Remixer",
            "メーカーの説明": "FairlightページのAIオーディオ",
            "出典": "AIページ"
          },
          {
            "AIツール": "AIアシスタント連携",
            "メーカーの説明": "Claude、Claude Code、ChatGPT Codex",
            "出典": "リリース21.1"
          }
        ],
        "note": "メーカーのバージョン21向けNew Features Guideは2026年4月付で、まだベータに言及しているため、正式版では動作が異なる可能性があります。"
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**readme 21.2.2によると、StudioはmacOS 15以降のAppleシリコンMac、Windows 10、Windows 11 for Arm、Rocky Linux 8.6で動作します。高度なAIツールにはMacでメモリ16GB以上、WindowsとLinuxでVRAM 16GB以上が必要です。**"
        ],
        "columns": [
          "項目",
          "メーカーの記載"
        ],
        "rows": [
          {
            "項目": "macOS",
            "メーカーの記載": "15以降、Apple silicon、RAM 8 GB"
          },
          {
            "項目": "Windows",
            "メーカーの記載": "Creators Update以降、RAM 16 GB"
          },
          {
            "項目": "WindowsのGPU",
            "メーカーの記載": "内蔵、またはVRAM 4GBの専用GPU"
          },
          {
            "項目": "Arm版Windows",
            "メーカーの記載": "Snapdragon X EliteまたはNVIDIA RTX Spark"
          },
          {
            "項目": "Linux",
            "メーカーの記載": "Rocky Linux 8.6、RAM 32 GB、VRAM 4 GB"
          },
          {
            "項目": "高度なAIツール",
            "メーカーの記載": "Mac：16GB、Win/Linux：VRAM 16GB"
          },
          {
            "項目": "ライセンス",
            "メーカーの記載": "ドングル、Cloudライセンス、認証コード"
          }
        ],
        "note": "readmeには、WindowsとLinuxのバックグラウンドレンダリングにRAM 32GBとVRAM 12GB以上、MacのFusion作業に16GBという記載もあります。どのAIツールが「高度」かは書かれていません。"
      },
      "setup": {
        "id": "setup",
        "title": "StudioとAIモデルの導入手順",
        "content": [
          "**メーカーのダウンロードからStudioをインストールし、ライセンスを認証してから、使いたいAIモデルをダウンロードします。**"
        ],
        "numberedItems": [
          "動作環境を確認し、WindowsとLinuxではGPUドライバーを更新します（NVIDIA Studioドライバーは Windowsで581.57以降、Linuxで580.119.02以降）。",
          "アップグレードする場合は、プロジェクトライブラリと各プロジェクトをバックアップします。",
          "メーカーの[Studioページ](https://www.blackmagicdesign.com/products/davinciresolve/studio)からダウンロードし、インストーラーをダブルクリックします。",
          "ドングル、Blackmagic Cloudライセンス、またはアクティベーションコードで認証します。",
          "Extras Download ManagerでIntelliSearch、Speech Generator、Slate Finderのモデルをダウンロードします（[New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)）。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**カットを探す：** IntelliSearchのモデルを入れ、Media Poolのクリップを解析してから人物や物で検索します。",
          "**ナレーションを追加：** Speech Generatorでテキストを音声にします。",
          "**HD素材を再利用：** メーカーによると、Super Scaleで4Kや8Kに拡大できます。"
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "AIが動作する場所",
        "content": [
          "**メーカーのNew Features Guideによると、StudioのAIツールの一部はパソコンにダウンロードしたモデルを使います。接続するAIアシスタントは別です。** そのため、このレビューではStudioをハイブリッドに分類します。"
        ],
        "items": [
          "メーカーによると、IntelliSearch、Speech Generator、Slate Finderは、使用前にExtras Download ManagerからAIモデルをダウンロードする必要があります。",
          "メーカーによると、IntelliSearchはコンピューターが処理する間にMedia Poolのクリップを解析し、Motion DeBlurは新しいクリップをワークステーションでレンダリングします。",
          "メーカーのAIページは、Neural Engineが「AIとディープラーニングのための最新のGPU技術」を使うと述べ、Studioページは、MacのMetal、WindowsとLinuxのOpenCLとCUDAを挙げています。",
          "すべてのAIツールがインターネット接続なしで動くかどうかは、メーカーのページに記載がありません。",
          "メーカーは21.1から、Claude、Claude Code、ChatGPT CodexなどのAIアシスタントとの連携に対応しています。これらがどこでリクエストを処理し、どのデータを受け取るかは、リリースノートに記載がありません。",
          "メーカーのプライバシーポリシーは、DaVinci Resolveを含むウェブサイト、サービス、ソフトウェアを対象としています。PromptQuorumは、そこにAI処理に関する記述を見つけられませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ご自身の責任：処理する映像、写真、音声には他人が映ったり録音されたりしていることがあります。連携するAIアシスタントに案件データを送る前に、同意とそのサービスの利用条件を確認してください。法的助言ではありません。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**バックアップなしの更新：** readmeによると、21.2.2で作成または開いたプロジェクトは20.3.2で開けなくなります。",
          "**VRAM 4GBでAIも十分と考える：** WindowsとLinuxの高度なAIツールには16GB以上が必要です。",
          "**古いGPUドライバーのまま使う：** readmeはNVIDIA Studioドライバーの最低バージョンを指定しています。",
          "**準備前にIntelliSearchを使おうとする：** 先にモデルのダウンロードとクリップの解析が必要です。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "価格",
        "content": [
          "**メーカーの日本語ページによると、DaVinci Resolve Studioは¥51,980（税込）です。** 価格は2026年12月24日に確認しました。"
        ],
        "columns": [
          "エディション",
          "価格",
          "出典"
        ],
        "rows": [
          {
            "エディション": "Studio（日本語ページ）",
            "価格": "¥51,980（税込）",
            "出典": "メーカーのページ"
          },
          {
            "エディション": "無料版",
            "価格": "別途ダウンロード",
            "出典": "メーカーのページ"
          },
          {
            "エディション": "iPad版Studio",
            "価格": "アプリ内課金",
            "出典": "App Storeの掲載"
          }
        ],
        "note": "メーカーは無料版を最大60 fpsとUltra HD、Studioを最大120 fpsと32Kとしています。購入前に、お住まいの国での価格をメーカーのページで確認してください。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**動画編集者とカラリスト**で、メーカーの無料版にStudioが加えるAIツールと必要な環境を知りたい方。",
          "**すでにDaVinci Resolveを使っている写真家・編集者**で、Neural Engineのツールのために有料アップグレードを検討している方。",
          "**AIアシスタントでエディターを操作したい方**：メーカーは21.1からClaude、Claude Code、ChatGPT Codexに対応していますが、それらがどこでデータを処理するかはページに記載がありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studioと代替ツールの比較",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "DaVinci Resolve Studio",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "有料／クローズド",
            "主な違い": "Neural Engine搭載の総合エディター"
          },
          {
            "アプリ": "[OpenChatCut](/ja/power-local-llm/openchatcut-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格／ライセンス": "AGPL版／Pro有料",
            "主な違い": "チャットやMCPで操作するAI動画編集"
          },
          {
            "アプリ": "[Orcah Studio](/ja/power-local-llm/orcah-studio-review)",
            "対応OS": "Mac、セルフホスト",
            "価格／ライセンス": "AGPL版／Macアプリ有料",
            "主な違い": "音声・顔・物体で映像を検索"
          },
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応OS": "Windows、Mac、Linux",
            "価格／ライセンス": "AGPL-3.0",
            "主な違い": "AI画像拡大、編集ソフトではない"
          }
        ],
        "note": "これらは近い分野のツールであり、置き換えではありません。DaVinci Resolve Studioは本格的なプロ向け統合ソフトです。各アプリの最新の価格、ライセンス、対応OSは公式ページでご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "DaVinci Resolve StudioはローカルAIですか？",
            "a": "メーカーのNew Features Guideによると、複数のAIツールはコンピューターにダウンロードしたモデルを使います。ただしメーカーのページはすべてのツールについてそう述べているわけではなく、連携するAIアシスタントは別です。そのためPromptQuorumはハイブリッドと分類しています。"
          },
          {
            "q": "無料版と比べてStudioは何が加わりますか？",
            "a": "メーカーによると、StudioにはNeural Engineのツール、最大120 fpsと32K、マルチGPU、Dolby VisionとHDR10+、追加のResolve FX、イマーシブオーディオ、スクリプトが加わります。無料版は最大60 fpsとUltra HDとされています。"
          },
          {
            "q": "インターネット接続は必要ですか？",
            "a": "AIツールが接続なしで動くかは、メーカーのページに記載がありません。New Features Guideには、AIモデルはExtras Download Managerからダウンロードするとあります。"
          },
          {
            "q": "どんなAIツールがありますか？",
            "a": "メーカーは、顔認識、Super Scale、Speed Warp、Magic Mask、Smart Reframe、オブジェクト除去、シーンカット検出、IntelliSearch、CineFocus、Voice Isolation、Music Remixer、Speech Generatorなどを挙げています。"
          },
          {
            "q": "いくらですか？",
            "a": "メーカーの日本語ページには2026年12月24日時点で¥51,980（税込）とありました。無料版は別途ダウンロードです。購入前に最新の価格を確認してください。"
          },
          {
            "q": "iPadでも使えますか？",
            "a": "メーカーは別アプリのDaVinci Resolve for iPadを提供しており、App Storeの掲載によると、DaVinci AI Neural Engineを使うStudioのツールはStudioのアプリ内課金に含まれます。このレビューの対象はデスクトップ版です。"
          },
          {
            "q": "ClaudeやChatGPTを連携できますか？",
            "a": "メーカーによると、Resolveは21.1からClaude、Claude Code、ChatGPT CodexなどのAIアシスタントとの連携に対応し、リリース概要では21.2.1で拡張されたとされています。これらがどこでデータを処理するかはページに記載がありません。"
          },
          {
            "q": "オープンソースですか？",
            "a": "PromptQuorumはメーカーのページでデスクトップ版のソースコードのリポジトリを見つけられませんでした。メーカーはStudioをライセンス製品として販売しているため、クローズドソースとして扱ってください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "DaVinci Resolve Studioは、AI素材検索、アップスケール、マスク処理を一つのプロ向けソフトで使いたい編集者、カラリスト、写真家に向きます。メーカーによると複数のツールはダウンロードしたモデルを使い、無料版で先に操作を覚えられます。",
          "購入前の注意：高度なAIツールには16GB以上が必要で、Studioは有料のクローズドソースライセンスです。接続したAIアシスタントは、プロジェクトのデータをその提供元に送る場合があります。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Studioのページ](https://www.blackmagicdesign.com/jp/products/davinciresolve/studio) — 価格、エディション、Neural Engineの説明。",
          "[製品概要](https://www.blackmagicdesign.com/jp/products/davinciresolve) — バージョン21とAIツール。",
          "[AI Neural Engineのページ](https://www.blackmagicdesign.com/jp/products/davinciresolve/ai) — Neural Engineが支える機能とGPUに関する記述。",
          "[リリースノート（readme 21.2.2）](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964)：バージョンの日付、動作環境、インストール、プロジェクトのバックアップ。",
          "[リリースノート概要](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2とAIアシスタントに関する記載。",
          "[New Features Guide 21（PDF）](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — モデルのダウンロード、IntelliSearch、その他のAIツール。",
          "[プライバシーポリシー](https://www.blackmagicdesign.com/jp/privacy) — 運営会社と所在地。",
          "[App Storeの掲載](https://apps.apple.com/jp/app/davinci-resolve-for-ipad/id1581363826) — iPadアプリとStudioのアプリ内課金。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenChatCutレビュー](/ja/power-local-llm/openchatcut-review) — チャットエージェント付きのAI動画エディター。",
          "[Orcah Studioレビュー](/ja/power-local-llm/orcah-studio-review) — MacとDocker向けの動画検索。",
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — デスクトップ向け画像拡大ツール。",
          "[ローカルAIの画像・動画・ビジョンツール比較](/ja/power-local-llm/local-llm-images-video-compared) — カテゴリ比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-pt.webp",
    "title": "DaVinci Resolve Studio: análise, busca com IA no material e Neural Engine",
    "seoTitle": "DaVinci Resolve Studio: análise e busca de clipes com IA",
    "intro": "O DaVinci Resolve Studio é a versão paga da suíte de edição de vídeo, cor e áudio da Blackmagic Design. Esta análise explica as ferramentas de IA do DaVinci Neural Engine, como prepará-las, o que elas exigem e onde rodam segundo o fabricante.",
    "metaDescription": "Análise do DaVinci Resolve Studio: segundo o fabricante, o IntelliSearch acha pessoas e objetos nos clipes. IA, instalação, requisitos e preço.",
    "twitterDescription": "Análise do DaVinci Resolve Studio: busca com IA no material, Neural Engine, instalação, requisitos e preço segundo o fabricante.",
    "audience": "Editores de vídeo, coloristas e fotógrafos que querem saber quais ferramentas de IA a versão paga Studio traz, o que o fabricante diz sobre onde elas rodam e o que o software exige.",
    "readTime": "9 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise DaVinci Resolve Studio",
    "targetKeywords": [
      "análise davinci resolve studio",
      "davinci resolve neural engine",
      "davinci resolve ferramentas de ia",
      "davinci resolve studio vs grátis",
      "davinci resolve intellisearch",
      "davinci resolve studio preço"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O DaVinci Resolve Studio coloca a busca com IA no seu material dentro de um editor de vídeo completo: segundo a Blackmagic Design, o IntelliSearch encontra pessoas e objetos nos seus clipes com um modelo de IA que você baixa no computador.** A versão 21.2.2 (14 de dezembro de 2026) é a edição paga, de código fechado, e o fabricante oferece uma versão gratuita para começar.",
    "quickAnswerTop": {
      "pt": {
        "question": "As ferramentas de IA do DaVinci Resolve Studio rodam no meu próprio computador?",
        "answer": "Segundo o New Features Guide do fabricante, ferramentas como o IntelliSearch e o Speech Generator precisam de um modelo de IA baixado pelo Extras Download Manager e depois trabalham no seu computador, mas as páginas de produto do fabricante não dizem em geral onde cada ferramenta de IA roda.",
        "bullets": [
          "O fabricante diz que o IntelliSearch precisa primeiro de um download de modelo; depois você analisa os clipes do Media Pool e espera o computador terminar.",
          "O fabricante descreve seu Neural Engine como uma tecnologia que usa «as mais recentes inovações de GPU para IA e deep learning».",
          "Desde a versão 21.1 o fabricante também aceita conectar assistentes de IA como Claude, Claude Code e ChatGPT Codex; suas páginas não dizem onde esses assistentes processam os dados."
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
        "label": "Obter o DaVinci Resolve Studio",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é o Studio",
        "anchor": "what-is"
      },
      {
        "label": "As ferramentas de IA",
        "anchor": "ai-tools"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Instalar o Studio e os modelos de IA",
        "anchor": "setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Onde a IA roda",
        "anchor": "where-ai-runs"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Preço",
        "anchor": "pricing"
      },
      {
        "label": "Para quem",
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
        "label": "Leitura relacionada",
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
            "text": "O DaVinci Resolve Studio é a versão paga da suíte de vídeo da Blackmagic Design; segundo o fabricante, inclui as ferramentas de IA do DaVinci Neural Engine."
          },
          {
            "type": "plain-terms",
            "text": "O fabricante diz que várias dessas ferramentas usam modelos de IA que você baixa no seu computador; ele também aceita conectar assistentes de IA externos, e suas páginas não dizem onde estes processam os dados."
          }
        ],
        "items": [
          "Híbrido: segundo o guia do fabricante, várias ferramentas de IA usam modelos baixados no seu computador; os assistentes de IA conectados são separados, e o fabricante não diz onde eles processam os dados.",
          "Manutenção: versão 21.2.2; o readme do fabricante é datado de 14 de dezembro de 2026.",
          "Licença: código fechado; o fabricante vende o Studio como licença paga e oferece uma versão gratuita separada.",
          "Custo: US$ 295 na página brasileira do fabricante, que exibe o preço em dólares. Os preços no Brasil podem variar bastante devido a impostos de importação.",
          "Plataformas: Macs com Apple silicon, Windows e Linux; segundo o fabricante, as ferramentas avançadas de IA exigem pelo menos 16 GB de memória no Mac e 16 GB de VRAM no Windows e no Linux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, testou nem auditou o DaVinci Resolve Studio. As afirmações sobre ferramentas de IA, onde rodam, requisitos de sistema e preços são do fabricante. Imagens e áudio podem conter rostos e vozes de outras pessoas; reconhecimento facial e geração de voz levantam questões de consentimento e proteção de dados que você deve verificar (não é aconselhamento jurídico)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o DaVinci Resolve Studio",
        "content": [
          "**O DaVinci Resolve Studio é um download do site do fabricante para Mac, Windows e Linux; o fabricante o vende como licença paga e também oferece uma versão gratuita separada.** Segundo suas notas de versão, o Studio exige uma chave de licença (dongle), uma licença do Blackmagic Cloud ou um código de ativação de software."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Página do Studio",
            "Link": "[blackmagicdesign.com/br/products/davinciresolve/studio](https://www.blackmagicdesign.com/br/products/davinciresolve/studio)"
          },
          {
            "Item": "Visão geral do produto",
            "Link": "[blackmagicdesign.com/br/products/davinciresolve](https://www.blackmagicdesign.com/br/products/davinciresolve)"
          },
          {
            "Item": "Página da IA Neural Engine",
            "Link": "[blackmagicdesign.com/br/products/davinciresolve/ai](https://www.blackmagicdesign.com/br/products/davinciresolve/ai)"
          },
          {
            "Item": "Notas de versão (readme)",
            "Link": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "Item": "New Features Guide 21 (PDF)",
            "Link": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[blackmagicdesign.com/br/privacy](https://www.blackmagicdesign.com/br/privacy)"
          },
          {
            "Item": "App para iPad (App Store)",
            "Link": "[apps.apple.com](https://apps.apple.com/br/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "Versão analisada: 21.2.2, segundo o readme do fabricante atualizado em 14 de dezembro de 2026. O software para desktop é de código fechado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "Atributo": "Última atualização",
            "DaVinci Resolve Studio": "14 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "DaVinci Resolve Studio": "Código fechado, licença Studio paga"
          },
          {
            "Atributo": "Plataforma",
            "DaVinci Resolve Studio": "Mac, Windows, Linux"
          },
          {
            "Atributo": "Processamento",
            "DaVinci Resolve Studio": "Híbrido, segundo o guia do fabricante"
          },
          {
            "Atributo": "Ferramentas de IA",
            "DaVinci Resolve Studio": "DaVinci Neural Engine, segundo o fabricante"
          },
          {
            "Atributo": "Versão gratuita",
            "DaVinci Resolve Studio": "Download separado, segundo o fabricante"
          },
          {
            "Atributo": "Preço",
            "DaVinci Resolve Studio": "US$ 295 (página BR do fabricante)"
          },
          {
            "Atributo": "Fabricante",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd (Austrália)"
          },
          {
            "Atributo": "iPad",
            "DaVinci Resolve Studio": "App separado, Studio por compra no app"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que é o Studio",
        "content": [
          "**Segundo o fabricante, o DaVinci Resolve é um único aplicativo para edição, correção de cor, efeitos visuais, motion graphics e pós-produção de áudio, e o Studio é a versão paga com mais de 100 recursos avançados.** O fabricante cita limites maiores (até 120 fps e 32K, contra 60 fps e Ultra HD na versão gratuita), suporte a várias GPUs, Resolve FX extras, áudio imersivo e o DaVinci AI Neural Engine.",
          "O fabricante diz que o Neural Engine «usa redes neurais profundas e aprendizado de máquina de ponta para impulsionar muitos dos recursos exclusivos do DaVinci Resolve Studio». Ele cita reconhecimento facial, Super Scale, retiming com Speed Warp, desentrelaçamento, Magic Mask, Smart Reframe, remoção de objetos e detecção de cortes de cena.",
          "A versão 21 trouxe uma página Photo e ferramentas de IA como IntelliSearch, CineFocus e refinamento facial, segundo o fabricante. Esta análise cobre só as ferramentas de IA, não edição, cor ou áudio em geral, e as páginas do fabricante não marcam cada nova ferramenta de IA como Studio ou gratuita."
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "As ferramentas de IA",
        "content": [
          "**O fabricante documenta essas ferramentas de IA em suas próprias páginas; sua lista de recursos atual mostra quais exigem a licença Studio.**"
        ],
        "columns": [
          "Ferramenta de IA",
          "Segundo o fabricante",
          "Fonte"
        ],
        "rows": [
          {
            "Ferramenta de IA": "IntelliSearch",
            "Segundo o fabricante": "Acha pessoas, objetos; baixar modelo antes",
            "Fonte": "Guia 21"
          },
          {
            "Ferramenta de IA": "Speech Generator",
            "Segundo o fabricante": "Texto em locução; baixar modelo antes",
            "Fonte": "Guia 21"
          },
          {
            "Ferramenta de IA": "Slate Finder, Slate ID",
            "Segundo o fabricante": "Detecta e lê claquetes; baixar modelo",
            "Fonte": "Guia 21"
          },
          {
            "Ferramenta de IA": "Motion DeBlur",
            "Segundo o fabricante": "Renderiza novos clipes na sua estação",
            "Fonte": "Guia 21"
          },
          {
            "Ferramenta de IA": "Super Scale",
            "Segundo o fabricante": "Amplia material HD para 4K e 8K",
            "Fonte": "Página Studio"
          },
          {
            "Ferramenta de IA": "Magic Mask, Smart Reframe",
            "Segundo o fabricante": "Isola, rastreia objetos; reenquadra planos",
            "Fonte": "Página Studio"
          },
          {
            "Ferramenta de IA": "Voice Isolation, Music Remixer",
            "Segundo o fabricante": "Ferramentas de áudio com IA no Fairlight",
            "Fonte": "Página de IA"
          },
          {
            "Ferramenta de IA": "Integração de assistentes de IA",
            "Segundo o fabricante": "Conecta Claude, Claude Code, ChatGPT Codex",
            "Fonte": "Versão 21.1"
          }
        ],
        "note": "O New Features Guide do fabricante para a versão 21 é datado de abril de 2026 e ainda fala em beta; o comportamento pode diferir na versão final."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**Segundo o readme 21.2.2, o Studio roda em Macs com Apple silicon e macOS 15 ou mais recente, no Windows 10, no Windows 11 para Arm e no Rocky Linux 8.6; as ferramentas avançadas de IA exigem pelo menos 16 GB de memória no Mac e 16 GB de VRAM no Windows e no Linux.**"
        ],
        "columns": [
          "Item",
          "Segundo o fabricante"
        ],
        "rows": [
          {
            "Item": "macOS",
            "Segundo o fabricante": "15 ou mais novo, Apple silicon, 8 GB de RAM"
          },
          {
            "Item": "Windows",
            "Segundo o fabricante": "Creators Update ou mais novo, 16 GB de RAM"
          },
          {
            "Item": "GPU no Windows",
            "Segundo o fabricante": "Integrada, ou dedicada com 4 GB de VRAM"
          },
          {
            "Item": "Windows para Arm",
            "Segundo o fabricante": "Snapdragon X Elite ou NVIDIA RTX Spark"
          },
          {
            "Item": "Linux",
            "Segundo o fabricante": "Rocky Linux 8.6, 32 GB RAM, 4 GB VRAM"
          },
          {
            "Item": "IA avançada",
            "Segundo o fabricante": "Mac: 16 GB; Win/Linux: 16 GB de VRAM"
          },
          {
            "Item": "Licença",
            "Segundo o fabricante": "Dongle, licença Cloud ou código de ativação"
          }
        ],
        "note": "O readme também indica pelo menos 32 GB de RAM e 12 GB de VRAM para renderização em segundo plano no Windows e no Linux, e 16 GB para o Fusion no Mac. Ele não diz quais ferramentas de IA são consideradas avançadas."
      },
      "setup": {
        "id": "setup",
        "title": "Instalar o Studio e os modelos de IA",
        "content": [
          "**Instale o Studio pelo download do fabricante, ative a licença e depois baixe os modelos de IA que quiser usar.**"
        ],
        "numberedItems": [
          "Confira os requisitos e, no Windows ou Linux, atualize o driver gráfico (NVIDIA Studio 581.57 ou mais recente no Windows, 580.119.02 ou mais recente no Linux).",
          "Antes de atualizar, faça backup da biblioteca e de cada projeto.",
          "Baixe o Studio na [página do Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) e execute o instalador com duplo clique.",
          "Ative o Studio com um dongle, uma licença Blackmagic Cloud ou um código de ativação.",
          "No Extras Download Manager, baixe os modelos do IntelliSearch, do Speech Generator ou do Slate Finder ([New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf))."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Achar um plano:** baixe o modelo do IntelliSearch, analise os clipes do Media Pool e busque uma pessoa ou um objeto.",
          "**Adicionar narração:** o Speech Generator transforma texto em voz.",
          "**Reaproveitar material HD:** segundo o fabricante, o Super Scale amplia para 4K ou 8K."
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "Onde a IA roda",
        "content": [
          "**Segundo o New Features Guide do fabricante, várias ferramentas de IA do Studio usam modelos baixados no seu computador; assistentes de IA conectados são à parte.** Por isso esta análise classifica o Studio como híbrido."
        ],
        "items": [
          "O fabricante diz que o IntelliSearch, o Speech Generator e o Slate Finder precisam cada um de um modelo de IA baixado pelo Extras Download Manager antes do uso.",
          "Segundo ele, o IntelliSearch analisa os clipes do Media Pool enquanto o seu computador trabalha, e o Motion DeBlur renderiza novos clipes na sua estação de trabalho.",
          "A página de IA do fabricante diz que o Neural Engine usa «as mais recentes inovações de GPU para IA e deep learning»; sua página do Studio cita Metal no Mac e OpenCL e CUDA no Windows e no Linux.",
          "As páginas do fabricante não dizem se todas as ferramentas de IA funcionam sem internet.",
          "Desde a 21.1 o fabricante aceita a integração de assistentes de IA como Claude, Claude Code e ChatGPT Codex; suas notas de versão não dizem onde esses assistentes processam as solicitações nem que dados recebem.",
          "A política de privacidade do fabricante cobre seus sites, serviços e software, incluindo o DaVinci Resolve; a PromptQuorum não achou ali nenhuma declaração sobre processamento de IA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sua responsabilidade: imagens, fotos e áudio que você processa podem mostrar ou gravar outras pessoas. Verifique o consentimento e os termos de qualquer assistente de IA conectado antes de enviar dados do projeto. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Atualizar sem backup:** segundo o readme, projetos criados ou abertos na 21.2.2 não abrem mais na 20.3.2.",
          "**Achar que 4 GB de VRAM bastam para IA:** as ferramentas avançadas exigem pelo menos 16 GB no Windows e no Linux.",
          "**Manter um driver antigo:** o readme define versões mínimas do driver NVIDIA Studio.",
          "**Esperar resultados do IntelliSearch sem preparo:** primeiro baixe o modelo e analise os clipes."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço",
        "content": [
          "**Segundo a página brasileira do fabricante, o DaVinci Resolve Studio custa US$ 295, valor exibido em dólares.** Os preços foram consultados em 24 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação."
        ],
        "columns": [
          "Edição",
          "Preço",
          "Fonte"
        ],
        "rows": [
          {
            "Edição": "Studio (página BR)",
            "Preço": "US$ 295",
            "Fonte": "Página do fabricante"
          },
          {
            "Edição": "Versão gratuita",
            "Preço": "Download separado",
            "Fonte": "Página do fabricante"
          },
          {
            "Edição": "Studio no iPad",
            "Preço": "Compra no app",
            "Fonte": "Página na App Store"
          }
        ],
        "note": "O fabricante indica a versão gratuita com até 60 fps e Ultra HD e o Studio com até 120 fps e 32K. Confirme o preço para o seu país na página do fabricante antes de comprar."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem",
        "items": [
          "**Editores de vídeo e coloristas** que querem saber quais ferramentas de IA o Studio acrescenta à versão gratuita do fabricante e o que o computador precisa ter.",
          "**Fotógrafos e editores que já usam o DaVinci Resolve** e avaliam a atualização paga pelas ferramentas do Neural Engine.",
          "**Quem quer que um assistente de IA conduza o editor**: o fabricante aceita Claude, Claude Code e ChatGPT Codex desde a 21.1, mas suas páginas não dizem onde esses assistentes processam os dados."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio versus alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "DaVinci Resolve Studio",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Pago / fechado",
            "Diferença principal": "Editor completo com IA Neural Engine"
          },
          {
            "App": "[OpenChatCut](/pt/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Edição AGPL / Pro pago",
            "Diferença principal": "Editor de vídeo com IA por chat ou MCP"
          },
          {
            "App": "[Orcah Studio](/pt/power-local-llm/orcah-studio-review)",
            "Plataformas": "Mac, auto-hospedado",
            "Preço / licença": "Edição AGPL / app Mac pago",
            "Diferença principal": "Busca material por fala, rostos"
          },
          {
            "App": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "AGPL-3.0",
            "Diferença principal": "Ampliador de imagens com IA, não editor"
          }
        ],
        "note": "São vizinhos, não substitutos diretos: o DaVinci Resolve Studio é uma suíte profissional completa. Confirme o preço, a licença e as plataformas de cada app na página dele."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O DaVinci Resolve Studio é IA local?",
            "a": "Segundo o New Features Guide do fabricante, várias de suas ferramentas de IA usam modelos baixados no seu computador; as páginas do fabricante não dizem isso de cada ferramenta, e os assistentes de IA conectados são separados. Por isso a PromptQuorum o classifica como híbrido."
          },
          {
            "q": "O que o Studio acrescenta à versão gratuita?",
            "a": "Segundo o fabricante, o Studio acrescenta as ferramentas do DaVinci Neural Engine, até 120 fps e 32K, suporte a várias GPUs, Dolby Vision e HDR10+, Resolve FX extras, áudio imersivo e scripting; ele indica a versão gratuita com até 60 fps e Ultra HD."
          },
          {
            "q": "Preciso de conexão com a internet?",
            "a": "As páginas do fabricante não dizem se as ferramentas de IA funcionam sem ela. Seu New Features Guide diz que os modelos de IA são baixados pelo Extras Download Manager."
          },
          {
            "q": "Quais ferramentas de IA ele tem?",
            "a": "O fabricante cita, entre outras, reconhecimento facial, Super Scale, Speed Warp, Magic Mask, Smart Reframe, remoção de objetos, detecção de cortes de cena, IntelliSearch, CineFocus, Voice Isolation, Music Remixer e um Speech Generator."
          },
          {
            "q": "Quanto custa?",
            "a": "A página brasileira do fabricante mostrava US$ 295 em 24 de dezembro de 2026; a versão gratuita é um download separado. Os preços no Brasil podem variar bastante devido a impostos de importação. Confira o preço atual antes de comprar."
          },
          {
            "q": "Funciona no iPad?",
            "a": "O fabricante oferece um app separado, o DaVinci Resolve for iPad; sua página na App Store diz que as ferramentas do Studio, impulsionadas pelo DaVinci AI Neural Engine, vêm com uma compra no app do Studio. Esta análise cobre o software de desktop."
          },
          {
            "q": "Posso conectar o Claude ou o ChatGPT?",
            "a": "Segundo o fabricante, desde a 21.1 o Resolve aceita a integração de assistentes de IA como Claude, Claude Code e ChatGPT Codex, e seu resumo de versões diz que a 21.2.1 a ampliou. Suas páginas não dizem onde esses assistentes processam seus dados."
          },
          {
            "q": "É código aberto?",
            "a": "A PromptQuorum não achou nas páginas do fabricante nenhum repositório de código-fonte do software de desktop; o fabricante vende o Studio como produto licenciado, então trate-o como fechado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O DaVinci Resolve Studio combina com editores, coloristas e fotógrafos que querem busca com IA, upscaling e máscaras em uma suíte profissional; segundo o fabricante, várias dessas ferramentas usam modelos baixados no computador, e a versão gratuita permite aprender o editor antes.",
          "Antes de comprar: as ferramentas avançadas de IA exigem pelo menos 16 GB, o Studio é uma licença paga e de código fechado, e assistentes de IA conectados podem enviar dados do projeto ao provedor deles."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do Studio](https://www.blackmagicdesign.com/br/products/davinciresolve/studio) — preço, edições e descrição do Neural Engine.",
          "[Visão geral do produto](https://www.blackmagicdesign.com/br/products/davinciresolve) — versão 21 e ferramentas de IA.",
          "[Página da IA Neural Engine](https://www.blackmagicdesign.com/br/products/davinciresolve/ai) — o que o Neural Engine impulsiona e a menção à GPU.",
          "[Notas de versão (readme 21.2.2)](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964): data da versão, requisitos, instalação e backup de projetos.",
          "[Resumo das notas de versão](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2 e notas sobre assistentes de IA.",
          "[New Features Guide 21 (PDF)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — downloads de modelos, IntelliSearch e outras ferramentas de IA.",
          "[Política de privacidade](https://www.blackmagicdesign.com/br/privacy) — operadora e endereço.",
          "[Página na App Store](https://apps.apple.com/br/app/davinci-resolve-for-ipad/id1581363826) — app para iPad e compra no app do Studio."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do OpenChatCut](/pt/power-local-llm/openchatcut-review) — um editor de vídeo com IA e agente de chat.",
          "[Análise do Orcah Studio](/pt/power-local-llm/orcah-studio-review) — busca de vídeo para Mac e Docker.",
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — um ampliador de imagens para desktop.",
          "[Ferramentas locais de imagem, vídeo e visão comparadas](/pt/power-local-llm/local-llm-images-video-compared) — a comparação da categoria.",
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-ar.webp",
    "title": "مراجعة DaVinci Resolve Studio: بحث ذكي في لقطاتك وأدوات Neural Engine",
    "seoTitle": "مراجعة DaVinci Resolve Studio: بحث ذكي في اللقطات",
    "intro": "DaVinci Resolve Studio هو الإصدار المدفوع من حزمة Blackmagic Design لمونتاج الفيديو والألوان والصوت. تغطي هذه المراجعة أدوات DaVinci Neural Engine وكيفية إعدادها ومتطلباتها ومكان تشغيلها وفق الشركة.",
    "metaDescription": "مراجعة DaVinci Resolve Studio: تقول الشركة إن IntelliSearch يجد الأشخاص والأشياء في مقاطعك. أدوات الذكاء الاصطناعي والتثبيت والمتطلبات والسعر.",
    "twitterDescription": "مراجعة DaVinci Resolve Studio: البحث الذكي في اللقطات وأدوات Neural Engine والتثبيت والمتطلبات والسعر وفق الشركة.",
    "audience": "محررو الفيديو ومصححو الألوان والمصورون الذين يريدون معرفة أدوات الذكاء الاصطناعي التي تضيفها نسخة Studio المدفوعة، وما تقوله الشركة عن مكان تشغيلها، وما يحتاجه البرنامج.",
    "readTime": "9 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة DaVinci Resolve Studio",
    "targetKeywords": [
      "مراجعة davinci resolve studio",
      "davinci resolve neural engine",
      "أدوات الذكاء الاصطناعي في davinci resolve",
      "davinci resolve studio مقابل المجاني",
      "davinci resolve intellisearch",
      "سعر davinci resolve studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**يضع DaVinci Resolve Studio البحث الذكي في لقطاتك داخل محرر فيديو متكامل: وفق Blackmagic Design، يعثر IntelliSearch على الأشخاص والأشياء في مقاطعك بنموذج ذكاء اصطناعي تنزّله على حاسوبك.** الإصدار 21.2.2 (14 ديسمبر 2026) هو النسخة المدفوعة مغلقة المصدر، وتقدم الشركة نسخة مجانية للبدء.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تعمل أدوات الذكاء الاصطناعي في DaVinci Resolve Studio على حاسوبي؟",
        "answer": "يذكر دليل New Features Guide الصادر عن الشركة أن أدوات مثل IntelliSearch وSpeech Generator تحتاج إلى نموذج ذكاء اصطناعي يُنزَّل عبر Extras Download Manager ثم تعمل على حاسوبك، لكن صفحات المنتج لدى الشركة لا تذكر بوجه عام أين تعمل كل أداة.",
        "bullets": [
          "تقول الشركة إن IntelliSearch يحتاج أولاً إلى تنزيل نموذج؛ ثم تحلل المقاطع في Media Pool وتنتظر حتى ينتهي حاسوبك.",
          "تصف الشركة Neural Engine بأنه يستخدم «أحدث ابتكارات وحدات GPU للذكاء الاصطناعي والتعلم العميق».",
          "منذ الإصدار 21.1 تدعم الشركة أيضاً ربط مساعدي الذكاء الاصطناعي مثل Claude وClaude Code وChatGPT Codex؛ ولا تذكر صفحاتها أين يعالج هؤلاء المساعدون البيانات."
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
        "label": "الحصول على DaVinci Resolve Studio",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو Studio",
        "anchor": "what-is"
      },
      {
        "label": "أدوات الذكاء الاصطناعي",
        "anchor": "ai-tools"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "إعداد Studio ونماذج الذكاء الاصطناعي",
        "anchor": "setup"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
      },
      {
        "label": "أين يعمل الذكاء الاصطناعي",
        "anchor": "where-ai-runs"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "السعر",
        "anchor": "pricing"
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "DaVinci Resolve Studio هو النسخة المدفوعة من حزمة الفيديو لدى Blackmagic Design، وبحسب الشركة يتضمن أدوات DaVinci Neural Engine."
          },
          {
            "type": "plain-terms",
            "text": "تقول الشركة إن عدداً من هذه الأدوات يستخدم نماذج ذكاء اصطناعي تنزّلها إلى حاسوبك؛ وتدعم أيضاً ربط مساعدين خارجيين، ولا تذكر صفحاتها أين يعالج هؤلاء البيانات."
          }
        ],
        "items": [
          "هجين: بحسب دليل الشركة تستخدم عدة أدوات نماذج منزّلة على حاسوبك؛ أما مساعدو الذكاء الاصطناعي المرتبطون فهم شيء منفصل، ولا تذكر الشركة أين يعالجون البيانات.",
          "الصيانة: الإصدار 21.2.2، وملف readme الخاص بالشركة مؤرخ في 14 ديسمبر 2026.",
          "الترخيص: مغلق المصدر؛ تبيع الشركة Studio بترخيص مدفوع وتقدم نسخة مجانية منفصلة.",
          "التكلفة: 295 دولاراً في صفحة الشركة الأمريكية. قد تختلف الأسعار في بلدك بحسب الضرائب والرسوم المحلية.",
          "المنصات: أجهزة Mac بمعالجات Apple silicon وWindows وLinux؛ وتقول الشركة إن أدوات الذكاء الاصطناعي المتقدمة تحتاج إلى ذاكرة 16 GB على الأقل في Mac وذاكرة رسومية VRAM بسعة 16 GB على الأقل في Windows وLinux."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum برنامج DaVinci Resolve Studio ولم تختبره ولم تدققه. العبارات عن أدوات الذكاء الاصطناعي ومكان تشغيلها ومتطلبات النظام والأسعار هي أقوال الشركة. قد تتضمن اللقطات والصوت وجوه أشخاص آخرين وأصواتهم؛ والتعرف على الوجوه وتوليد الصوت يثيران مسائل موافقة وحماية بيانات عليك التحقق منها (ليست استشارة قانونية)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على DaVinci Resolve Studio",
        "content": [
          "**يُنزَّل DaVinci Resolve Studio من موقع الشركة لأنظمة Mac وWindows وLinux؛ وتبيعه الشركة بترخيص مدفوع وتقدم أيضاً نسخة مجانية منفصلة.** وبحسب ملاحظات الإصدار لدى الشركة يحتاج Studio إلى دونغل ترخيص أو ترخيص Blackmagic Cloud أو رمز تفعيل للبرنامج."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "صفحة Studio",
            "الرابط": "[blackmagicdesign.com/products/davinciresolve/studio](https://www.blackmagicdesign.com/products/davinciresolve/studio)"
          },
          {
            "العنصر": "نظرة عامة على المنتج",
            "الرابط": "[blackmagicdesign.com/products/davinciresolve](https://www.blackmagicdesign.com/products/davinciresolve)"
          },
          {
            "العنصر": "صفحة AI Neural Engine",
            "الرابط": "[blackmagicdesign.com/products/davinciresolve/ai](https://www.blackmagicdesign.com/products/davinciresolve/ai)"
          },
          {
            "العنصر": "ملاحظات الإصدار (readme)",
            "الرابط": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "العنصر": "New Features Guide 21 (PDF)",
            "الرابط": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[blackmagicdesign.com/privacy](https://www.blackmagicdesign.com/privacy)"
          },
          {
            "العنصر": "تطبيق iPad (App Store)",
            "الرابط": "[apps.apple.com](https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "الإصدار المراجع: 21.2.2 وفق ملف readme المحدّث في 14 ديسمبر 2026. برنامج سطح المكتب مغلق المصدر."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "السمة": "آخر تحديث",
            "DaVinci Resolve Studio": "14 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "DaVinci Resolve Studio": "مغلق المصدر، ترخيص Studio مدفوع"
          },
          {
            "السمة": "المنصة",
            "DaVinci Resolve Studio": "Mac وWindows وLinux"
          },
          {
            "السمة": "المعالجة",
            "DaVinci Resolve Studio": "هجين، بحسب دليل الشركة"
          },
          {
            "السمة": "أدوات الذكاء الاصطناعي",
            "DaVinci Resolve Studio": "DaVinci Neural Engine بحسب الشركة"
          },
          {
            "السمة": "النسخة المجانية",
            "DaVinci Resolve Studio": "تنزيل منفصل، بحسب الشركة"
          },
          {
            "السمة": "السعر",
            "DaVinci Resolve Studio": "$295 (صفحة الشركة الأمريكية)"
          },
          {
            "السمة": "الشركة",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd (أستراليا)"
          },
          {
            "السمة": "iPad",
            "DaVinci Resolve Studio": "تطبيق منفصل، Studio بشراء داخل التطبيق"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما هو Studio",
        "content": [
          "**بحسب الشركة، DaVinci Resolve تطبيق واحد للمونتاج وتصحيح الألوان والمؤثرات البصرية والرسوم المتحركة وما بعد الإنتاج الصوتي، وStudio هو النسخة المدفوعة بأكثر من 100 ميزة متقدمة.** تذكر الشركة حدوداً أعلى (حتى 120 fps و32K مقابل 60 fps وUltra HD في النسخة المجانية) ودعم عدة وحدات GPU ومؤثرات Resolve FX إضافية وصوتاً مجسماً وDaVinci AI Neural Engine.",
          "تقول الشركة إن Neural Engine «يستخدم أحدث الشبكات العصبية العميقة وتعلم الآلة لتشغيل كثير من الميزات الحصرية في DaVinci Resolve Studio». وتذكر التعرف على الوجوه وSuper Scale وإعادة التوقيت بـ Speed Warp وإزالة التشابك وMagic Mask وSmart Reframe وإزالة الكائنات واكتشاف قطع المشاهد.",
          "بحسب الشركة أضاف الإصدار 21 صفحة Photo وأدوات ذكاء اصطناعي مثل IntelliSearch وCineFocus وتحسين الوجه. تغطي هذه المراجعة أدوات الذكاء الاصطناعي فقط، لا المونتاج أو الألوان أو الصوت عموماً، ولا تحدد صفحات الشركة كل أداة جديدة على أنها لـ Studio فقط أو مجانية."
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "أدوات الذكاء الاصطناعي",
        "content": [
          "**توثّق الشركة هذه الأدوات في صفحاتها؛ وللتحقق من الأدوات التي تحتاج ترخيص Studio راجع قائمة ميزاتها الحالية.**"
        ],
        "columns": [
          "الأداة",
          "ما تقوله الشركة",
          "المصدر"
        ],
        "rows": [
          {
            "الأداة": "IntelliSearch",
            "ما تقوله الشركة": "يجد الأشخاص والكائنات؛ تنزيل نموذج أولاً",
            "المصدر": "Guide 21"
          },
          {
            "الأداة": "Speech Generator",
            "ما تقوله الشركة": "نص إلى تعليق صوتي؛ تنزيل نموذج أولاً",
            "المصدر": "Guide 21"
          },
          {
            "الأداة": "Slate Finder, Slate ID",
            "ما تقوله الشركة": "يكتشف ويقرأ لوحات المشهد؛ تنزيل نموذج",
            "المصدر": "Guide 21"
          },
          {
            "الأداة": "Motion DeBlur",
            "ما تقوله الشركة": "يعرض مقاطع جديدة على محطة عملك",
            "المصدر": "Guide 21"
          },
          {
            "الأداة": "Super Scale",
            "ما تقوله الشركة": "يكبّر مواد HD إلى 4K و8K",
            "المصدر": "صفحة Studio"
          },
          {
            "الأداة": "Magic Mask, Smart Reframe",
            "ما تقوله الشركة": "يعزل الكائنات ويتتبعها ويعيد التأطير",
            "المصدر": "صفحة Studio"
          },
          {
            "الأداة": "Voice Isolation, Music Remixer",
            "ما تقوله الشركة": "أدوات صوت بالذكاء الاصطناعي في Fairlight",
            "المصدر": "صفحة الذكاء الاصطناعي"
          },
          {
            "الأداة": "ربط مساعدي الذكاء الاصطناعي",
            "ما تقوله الشركة": "Claude وClaude Code وChatGPT Codex",
            "المصدر": "الإصدار 21.1"
          }
        ],
        "note": "دليل New Features Guide للإصدار 21 مؤرخ في أبريل 2026 ولا يزال يشير إلى نسخة تجريبية، لذا قد يختلف السلوك في الإصدار النهائي."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**وفق ملف readme للإصدار 21.2.2، يعمل Studio على أجهزة Mac بمعالجات Apple silicon ونظام macOS 15 أو أحدث، وWindows 10 وWindows 11 for Arm وRocky Linux 8.6؛ وتحتاج أدوات الذكاء الاصطناعي المتقدمة إلى 16 GB على الأقل: ذاكرة في Mac وVRAM في Windows وLinux.**"
        ],
        "columns": [
          "العنصر",
          "بحسب الشركة"
        ],
        "rows": [
          {
            "العنصر": "macOS",
            "بحسب الشركة": "15 أو أحدث، Apple silicon، ذاكرة 8 GB"
          },
          {
            "العنصر": "Windows",
            "بحسب الشركة": "Creators Update أو أحدث، ذاكرة 16 GB"
          },
          {
            "العنصر": "GPU في Windows",
            "بحسب الشركة": "مدمج، أو منفصل مع VRAM بسعة 4 GB"
          },
          {
            "العنصر": "Windows لمعمارية Arm",
            "بحسب الشركة": "Snapdragon X Elite أو NVIDIA RTX Spark"
          },
          {
            "العنصر": "Linux",
            "بحسب الشركة": "Rocky Linux 8.6، ذاكرة 32 GB، VRAM 4 GB"
          },
          {
            "العنصر": "الذكاء الاصطناعي المتقدم",
            "بحسب الشركة": "Mac: 16 GB؛ Windows/Linux: ‏16 GB VRAM"
          },
          {
            "العنصر": "الترخيص",
            "بحسب الشركة": "دونغل أو ترخيص Cloud أو رمز تفعيل"
          }
        ],
        "note": "يذكر ملف readme أيضًا 32 GB من RAM و12 GB من VRAM على الأقل للتصيير في الخلفية على Windows وLinux، و16 GB لعمل Fusion على Mac. ولا يحدد أي الأدوات تُعد متقدمة."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Studio ونماذج الذكاء الاصطناعي",
        "content": [
          "**ثبّت Studio من تنزيل الشركة، وفعّل الترخيص، ثم نزّل نماذج الذكاء الاصطناعي التي تريدها.**"
        ],
        "numberedItems": [
          "تحقق من المتطلبات، وحدّث برنامج تشغيل الرسوميات في Windows أو Linux (NVIDIA Studio 581.57 أو أحدث في Windows و580.119.02 أو أحدث في Linux).",
          "قبل الترقية، احفظ نسخة احتياطية من مكتبة المشاريع ومن كل مشروع.",
          "نزّل Studio من [صفحة Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) وشغّل المثبّت بالنقر المزدوج.",
          "فعّل Studio بمفتاح dongle أو ترخيص Blackmagic Cloud أو رمز تفعيل.",
          "من Extras Download Manager نزّل نماذج IntelliSearch أو Speech Generator أو Slate Finder ([New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf))."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**العثور على لقطة:** نزّل نموذج IntelliSearch وحلّل المقاطع في Media Pool ثم ابحث عن شخص أو شيء.",
          "**إضافة تعليق صوتي:** يحوّل Speech Generator النص إلى كلام.",
          "**إعادة استخدام مواد HD:** وفق الشركة، يرفع Super Scale دقتها إلى 4K أو 8K."
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "أين يعمل الذكاء الاصطناعي",
        "content": [
          "**وفق دليل New Features Guide من الشركة، تستخدم عدة أدوات ذكاء اصطناعي في Studio نماذج تُنزَّل على حاسوبك؛ أما المساعدات الذكية المتصلة فأمر منفصل.** لذلك تصنف هذه المراجعة Studio على أنه هجين."
        ],
        "items": [
          "تقول الشركة إن IntelliSearch وSpeech Generator وSlate Finder يحتاج كل منها إلى نموذج ذكاء اصطناعي يُنزَّل من Extras Download Manager قبل الاستخدام.",
          "تقول إن IntelliSearch يحلل مقاطع Media Pool أثناء عمل حاسوبك، وإن Motion DeBlur يعرض مقاطع جديدة على محطة عملك.",
          "تقول صفحة الذكاء الاصطناعي لدى الشركة إن Neural Engine يستخدم «أحدث ابتكارات وحدات GPU للذكاء الاصطناعي والتعلم العميق»؛ وتذكر صفحة Studio واجهة Metal على Mac وOpenCL وCUDA على Windows وLinux.",
          "لا تذكر صفحات الشركة ما إذا كانت كل أدوات الذكاء الاصطناعي تعمل دون اتصال بالإنترنت.",
          "منذ 21.1 تدعم الشركة ربط مساعدي الذكاء الاصطناعي مثل Claude وClaude Code وChatGPT Codex؛ ولا تذكر ملاحظات الإصدار أين يعالج هؤلاء المساعدون الطلبات ولا ما البيانات التي يتلقونها.",
          "تغطي سياسة خصوصية الشركة مواقعها وخدماتها وبرامجها بما فيها DaVinci Resolve؛ ولم تجد PromptQuorum فيها بياناً عن معالجة الذكاء الاصطناعي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مسؤوليتك: قد تُظهر اللقطات والصور والصوت التي تعالجها أشخاصاً آخرين أو تسجلهم. تحقق من الموافقة ومن شروط أي مساعد ذكاء اصطناعي ترتبط به قبل إرسال بيانات المشروع إليه. هذه ليست استشارة قانونية."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الترقية دون نسخة احتياطية:** وفق ملف readme، لا يمكن فتح المشاريع المنشأة أو المفتوحة في 21.2.2 داخل 20.3.2.",
          "**الظن أن 4 GB من VRAM تكفي للذكاء الاصطناعي:** تحتاج الأدوات المتقدمة في Windows وLinux إلى 16 GB على الأقل.",
          "**الإبقاء على برنامج تشغيل قديم:** يحدد ملف readme أدنى إصدارات برنامج NVIDIA Studio.",
          "**انتظار نتائج IntelliSearch دون إعداد:** نزّل النموذج وحلّل المقاطع أولًا."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر",
        "content": [
          "**بحسب صفحة الشركة الأمريكية يبلغ سعر DaVinci Resolve Studio 295 دولاراً.** قُرئت الأسعار في 24 ديسمبر 2026. قد تختلف الأسعار في بلدك بحسب الضرائب والرسوم المحلية."
        ],
        "columns": [
          "النسخة",
          "السعر",
          "المصدر"
        ],
        "rows": [
          {
            "النسخة": "Studio (الصفحة الأمريكية)",
            "السعر": "$295",
            "المصدر": "صفحة الشركة"
          },
          {
            "النسخة": "النسخة المجانية",
            "السعر": "تنزيل منفصل",
            "المصدر": "صفحة الشركة"
          },
          {
            "النسخة": "Studio على iPad",
            "السعر": "شراء داخل التطبيق",
            "المصدر": "صفحة App Store"
          }
        ],
        "note": "تذكر الشركة أن النسخة المجانية تصل إلى 60 fps وUltra HD وأن Studio يصل إلى 120 fps و32K. وتنص الصفحة على أن السعر يشمل الرسوم الجمركية ولا يشمل ضريبة المبيعات والشحن. تحقق من السعر في بلدك على صفحة الشركة قبل الشراء."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**محررو الفيديو ومصححو الألوان** الذين يريدون معرفة أدوات الذكاء الاصطناعي التي يضيفها Studio على نسخة الشركة المجانية وما يحتاجه الحاسوب.",
          "**المصورون والمحررون الذين يستخدمون DaVinci Resolve بالفعل** ويفكرون في الترقية المدفوعة من أجل أدوات Neural Engine.",
          "**من يريدون أن يقود مساعد ذكاء اصطناعي المحرر**: تدعم الشركة Claude وClaude Code وChatGPT Codex منذ 21.1، لكن صفحاتها لا تذكر أين يعالج هؤلاء المساعدون البيانات."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio مقابل البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "DaVinci Resolve Studio",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مدفوع / مغلق",
            "الفرق الرئيسي": "محرر كامل مع Neural Engine"
          },
          {
            "التطبيق": "[OpenChatCut](/ar/power-local-llm/openchatcut-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "إصدار AGPL / Pro مدفوع",
            "الفرق الرئيسي": "محرر فيديو بالدردشة أو MCP"
          },
          {
            "التطبيق": "[Orcah Studio](/ar/power-local-llm/orcah-studio-review)",
            "المنصات": "Mac، استضافة ذاتية",
            "السعر / الترخيص": "إصدار AGPL / تطبيق Mac مدفوع",
            "الفرق الرئيسي": "يبحث في اللقطات بالكلام والوجوه"
          },
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "AGPL-3.0",
            "الفرق الرئيسي": "تكبير صور بالذكاء الاصطناعي، ليس محرراً"
          }
        ],
        "note": "هذه أدوات مجاورة وليست بدائل مباشرة: DaVinci Resolve Studio حزمة احترافية كاملة. تحقق من السعر والترخيص والمنصات الحالية لكل تطبيق في صفحته."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل DaVinci Resolve Studio ذكاء اصطناعي محلي؟",
            "a": "بحسب دليل New Features Guide لدى الشركة تستخدم عدة أدوات نماذج منزّلة على حاسوبك؛ لكن صفحات الشركة لا تقول ذلك عن كل أداة، ومساعدو الذكاء الاصطناعي المرتبطون شيء منفصل. لذلك تصنفه PromptQuorum هجيناً."
          },
          {
            "q": "ماذا يضيف Studio على النسخة المجانية؟",
            "a": "تقول الشركة إن Studio يضيف أدوات Neural Engine وحتى 120 fps و32K ودعم عدة وحدات GPU وDolby Vision وHDR10+ ومؤثرات Resolve FX إضافية وصوتاً مجسماً وبرمجة نصية؛ وتذكر النسخة المجانية حتى 60 fps وUltra HD."
          },
          {
            "q": "هل أحتاج إلى اتصال بالإنترنت؟",
            "a": "لا تذكر صفحات الشركة هل تعمل أدوات الذكاء الاصطناعي دونه. يقول دليل New Features Guide إن النماذج تُنزَّل من Extras Download Manager."
          },
          {
            "q": "ما أدوات الذكاء الاصطناعي المتوفرة؟",
            "a": "تذكر الشركة التعرف على الوجوه وSuper Scale وSpeed Warp وMagic Mask وSmart Reframe وإزالة الكائنات واكتشاف قطع المشاهد وIntelliSearch وCineFocus وVoice Isolation وMusic Remixer وSpeech Generator وغيرها."
          },
          {
            "q": "كم يكلّف؟",
            "a": "ذكرت صفحة الشركة الأمريكية 295 دولاراً في 24 ديسمبر 2026؛ والنسخة المجانية تنزيل منفصل. قد تختلف الأسعار في بلدك. تحقق من السعر الحالي قبل الشراء."
          },
          {
            "q": "هل يعمل على iPad؟",
            "a": "تقدم الشركة تطبيقاً منفصلاً هو DaVinci Resolve for iPad؛ وتقول صفحته في App Store إن أدوات Studio المدعومة بـ DaVinci AI Neural Engine تأتي مع شراء Studio داخل التطبيق. تغطي هذه المراجعة البرنامج المكتبي."
          },
          {
            "q": "هل يمكنني ربط Claude أو ChatGPT؟",
            "a": "تقول الشركة إن Resolve يدعم منذ 21.1 ربط مساعدي الذكاء الاصطناعي مثل Claude وClaude Code وChatGPT Codex، ويقول ملخص إصداراتها إن 21.2.1 وسّع ذلك. لا تذكر صفحاتها أين يعالج هؤلاء المساعدون بياناتك."
          },
          {
            "q": "هل هو مفتوح المصدر؟",
            "a": "لم تجد PromptQuorum في صفحات الشركة مستودع شيفرة مصدرية للبرنامج المكتبي؛ وتبيع الشركة Studio منتجاً مرخصاً، لذا اعتبره مغلق المصدر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب DaVinci Resolve Studio المونتيرين وفنيي الألوان والمصورين الذين يريدون البحث الذكي ورفع الدقة والأقنعة داخل حزمة احترافية واحدة؛ وتقول الشركة إن عدة أدوات تستخدم نماذج منزّلة على جهازك، وتتيح لك النسخة المجانية تعلّم المحرر أولًا.",
          "قبل الشراء: تحتاج الأدوات المتقدمة إلى 16 GB على الأقل، وStudio ترخيص مدفوع مغلق المصدر، وقد ترسل المساعدات الذكية المتصلة بيانات المشروع إلى مزودها."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) — السعر والنسخ ووصف Neural Engine.",
          "[نظرة عامة على المنتج](https://www.blackmagicdesign.com/products/davinciresolve) — الإصدار 21 وأدوات الذكاء الاصطناعي.",
          "[صفحة AI Neural Engine](https://www.blackmagicdesign.com/products/davinciresolve/ai) — ما يشغّله Neural Engine وعبارة GPU.",
          "[ملاحظات الإصدار (readme 21.2.2)](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964): تاريخ الإصدار والمتطلبات والتثبيت والنسخ الاحتياطي للمشاريع.",
          "[ملخص ملاحظات الإصدار](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — الإصدار 21.2.2 وملاحظات مساعدي الذكاء الاصطناعي.",
          "[New Features Guide 21 (PDF)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — تنزيل النماذج وIntelliSearch وبقية الأدوات.",
          "[سياسة الخصوصية](https://www.blackmagicdesign.com/privacy) — الجهة المشغلة والعنوان.",
          "[صفحة App Store](https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826) — تطبيق iPad وشراء Studio داخل التطبيق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenChatCut](/ar/power-local-llm/openchatcut-review) — محرر فيديو بالذكاء الاصطناعي مع وكيل دردشة.",
          "[مراجعة Orcah Studio](/ar/power-local-llm/orcah-studio-review) — بحث في الفيديو لأجهزة Mac وDocker.",
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — أداة تكبير صور للحاسوب المكتبي.",
          "[مقارنة أدوات الصور والفيديو والرؤية المحلية](/ar/power-local-llm/local-llm-images-video-compared) — مقارنة الفئة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-zh.webp",
    "title": "DaVinci Resolve Studio评测：AI素材搜索与Neural Engine工具",
    "seoTitle": "DaVinci Resolve Studio评测：AI搜索素材",
    "intro": "DaVinci Resolve Studio是Blackmagic Design视频剪辑、调色和音频套件的付费版。本评测介绍DaVinci Neural Engine的AI工具、安装方法、硬件要求，以及厂商所说的运行位置。",
    "metaDescription": "DaVinci Resolve Studio评测：厂商称IntelliSearch可在片段中查找人物和物体。介绍AI工具、安装步骤、系统要求、价格和常见错误。",
    "twitterDescription": "DaVinci Resolve Studio评测：AI素材搜索、Neural Engine、安装、系统要求与价格，依据厂商资料。",
    "audience": "想了解付费 Studio 版新增哪些 AI 工具、厂商如何说明这些工具的运行位置以及软件需要什么配置的剪辑师、调色师和摄影师。",
    "readTime": "阅读约9分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DaVinci Resolve Studio 评测",
    "targetKeywords": [
      "davinci resolve studio 评测",
      "davinci resolve neural engine",
      "davinci resolve ai 工具",
      "davinci resolve studio 免费版区别",
      "davinci resolve intellisearch",
      "davinci resolve studio 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**DaVinci Resolve Studio把AI素材搜索直接放进完整的视频剪辑软件：据Blackmagic Design介绍，IntelliSearch使用下载到电脑上的AI模型，在片段中查找人物和物体。** 21.2.2版（2026年12月14日）是闭源的付费版本，厂商另有免费版可先上手。",
    "quickAnswerTop": {
      "zh": {
        "question": "DaVinci Resolve Studio 的 AI 工具在我自己的电脑上运行吗？",
        "answer": "据厂商的 New Features Guide，IntelliSearch 和 Speech Generator 等工具需要先通过 Extras Download Manager 下载 AI 模型，之后在你的电脑上工作；但厂商的产品页面并没有笼统说明每个 AI 工具在哪里运行。",
        "bullets": [
          "厂商称 IntelliSearch 需要先下载模型，然后分析媒体池中的素材，并等待你的电脑处理完成。",
          "厂商称其 Neural Engine 使用“最新的 GPU 技术来支持 AI 和深度学习”。",
          "自 21.1 版起，厂商还支持连接 Claude、Claude Code 和 ChatGPT Codex 等 AI 助手；其页面没有说明这些助手在哪里处理数据。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "简要回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 DaVinci Resolve Studio",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Studio 是什么",
        "anchor": "what-is"
      },
      {
        "label": "AI 工具",
        "anchor": "ai-tools"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "安装Studio和AI模型",
        "anchor": "setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "AI 在哪里运行",
        "anchor": "where-ai-runs"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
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
            "text": "DaVinci Resolve Studio 是 Blackmagic Design 视频套件的付费版本；据厂商称，它包含 DaVinci Neural Engine 的 AI 工具。"
          },
          {
            "type": "plain-terms",
            "text": "厂商称其中几项工具使用你下载到电脑上的 AI 模型；它也支持连接外部 AI 助手，而其页面没有说明这些助手在哪里处理数据。"
          }
        ],
        "items": [
          "混合型：据厂商指南，多项 AI 工具使用下载到你电脑上的模型；连接的 AI 助手是另一回事，厂商没有说明它们在哪里处理数据。",
          "维护：版本21.2.2，厂商readme日期为2026年12月14日。",
          "许可：闭源；厂商把 Studio 作为付费许可出售，并另提供免费版。",
          "费用：厂商美国页面标价 $295。",
          "平台：Apple芯片Mac、Windows和Linux；厂商称高级AI工具在Mac上至少需要16GB内存，在Windows和Linux上至少需要16GB显存。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、测试或审核 DaVinci Resolve Studio。关于 AI 工具、运行位置、系统要求和价格的说法均来自厂商。素材和音频可能包含他人的面孔和声音；人脸识别和语音生成涉及同意和数据保护问题，需要你自行核实（不构成法律建议）。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 DaVinci Resolve Studio",
        "content": [
          "**DaVinci Resolve Studio 可从厂商网站下载，支持 Mac、Windows 和 Linux；厂商把它作为付费许可出售，同时另提供免费版。** 据厂商的发行说明，Studio 需要许可证加密狗、Blackmagic Cloud 许可或软件激活码。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "Studio 页面",
            "链接": "[blackmagicdesign.com/cn/products/davinciresolve/studio](https://www.blackmagicdesign.com/cn/products/davinciresolve/studio)"
          },
          {
            "项目": "产品概览",
            "链接": "[blackmagicdesign.com/cn/products/davinciresolve](https://www.blackmagicdesign.com/cn/products/davinciresolve)"
          },
          {
            "项目": "AI Neural Engine 页面",
            "链接": "[blackmagicdesign.com/cn/products/davinciresolve/ai](https://www.blackmagicdesign.com/cn/products/davinciresolve/ai)"
          },
          {
            "项目": "发行说明（readme）",
            "链接": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "项目": "New Features Guide 21（PDF）",
            "链接": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "项目": "隐私政策",
            "链接": "[blackmagicdesign.com/cn/privacy](https://www.blackmagicdesign.com/cn/privacy)"
          },
          {
            "项目": "iPad 应用（App Store）",
            "链接": "[apps.apple.com](https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "评测版本：21.2.2，依据厂商2026年12月14日更新的readme。桌面软件为闭源。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "属性": "版本",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "属性": "最近更新",
            "DaVinci Resolve Studio": "2026年12月14日"
          },
          {
            "属性": "许可",
            "DaVinci Resolve Studio": "闭源，付费 Studio 许可"
          },
          {
            "属性": "平台",
            "DaVinci Resolve Studio": "Mac、Windows、Linux"
          },
          {
            "属性": "处理方式",
            "DaVinci Resolve Studio": "混合型（据厂商指南）"
          },
          {
            "属性": "AI 工具",
            "DaVinci Resolve Studio": "DaVinci Neural Engine（据厂商）"
          },
          {
            "属性": "免费版",
            "DaVinci Resolve Studio": "另行下载（据厂商）"
          },
          {
            "属性": "价格",
            "DaVinci Resolve Studio": "$295（厂商美国页面）"
          },
          {
            "属性": "厂商",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd（澳大利亚）"
          },
          {
            "属性": "iPad",
            "DaVinci Resolve Studio": "独立应用，Studio 为应用内购买"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Studio 是什么",
        "content": [
          "**据厂商称，DaVinci Resolve 是集剪辑、调色、视觉特效、动态图形和音频后期于一体的应用，Studio 是拥有 100 多项高级功能的付费版本。** 厂商列出了更高的上限（最高 120 fps 和 32K，免费版为 60 fps 和 Ultra HD）、多 GPU 支持、额外的 Resolve FX、沉浸式音频以及 DaVinci AI Neural Engine。",
          "厂商称 Neural Engine“使用最先进的深度神经网络和机器学习，支持许多 DaVinci Resolve Studio 独有的功能”。它列出了人脸识别、Super Scale、Speed Warp 变速、去隔行、Magic Mask、Smart Reframe、物体移除和场景切分检测。",
          "据厂商称，21 版新增了 Photo 页面，以及 IntelliSearch、CineFocus 和面部优化等 AI 工具。本评测只涉及 AI 工具，不涉及一般的剪辑、调色或音频功能；厂商页面也没有把每个新 AI 工具标明为 Studio 专属或免费。"
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "AI 工具",
        "content": [
          "**厂商在自己的页面上说明了这些 AI 工具；哪些具体工具需要 Studio 许可，请查看厂商当前的功能列表。**"
        ],
        "columns": [
          "AI 工具",
          "厂商的说法",
          "来源"
        ],
        "rows": [
          {
            "AI 工具": "IntelliSearch",
            "厂商的说法": "查找人物和物体；需先下载模型",
            "来源": "Guide 21"
          },
          {
            "AI 工具": "Speech Generator",
            "厂商的说法": "文字转配音；需先下载模型",
            "来源": "Guide 21"
          },
          {
            "AI 工具": "Slate Finder、Slate ID",
            "厂商的说法": "检测并识别场记板；需下载模型",
            "来源": "Guide 21"
          },
          {
            "AI 工具": "Motion DeBlur",
            "厂商的说法": "在你的工作站生成新素材",
            "来源": "Guide 21"
          },
          {
            "AI 工具": "Super Scale",
            "厂商的说法": "把 HD 素材放大到 4K 和 8K",
            "来源": "Studio 页面"
          },
          {
            "AI 工具": "Magic Mask、Smart Reframe",
            "厂商的说法": "隔离并跟踪物体；重新构图",
            "来源": "Studio 页面"
          },
          {
            "AI 工具": "Voice Isolation、Music Remixer",
            "厂商的说法": "Fairlight 页面的 AI 音频工具",
            "来源": "AI 页面"
          },
          {
            "AI 工具": "AI 助手集成",
            "厂商的说法": "连接 Claude、Claude Code、ChatGPT Codex",
            "来源": "21.1 版"
          }
        ],
        "note": "厂商针对 21 版的 New Features Guide 日期为2026年4月，仍提到测试版，因此正式版的行为可能不同。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**据21.2.2版readme，Studio可在macOS 15及以上的Apple芯片Mac、Windows 10、Arm版Windows 11和Rocky Linux 8.6上运行；高级AI工具在Mac上至少需要16GB内存，在Windows和Linux上至少需要16GB显存。**"
        ],
        "columns": [
          "项目",
          "厂商的说法"
        ],
        "rows": [
          {
            "项目": "macOS",
            "厂商的说法": "15 或更高，Apple silicon，8 GB 内存"
          },
          {
            "项目": "Windows",
            "厂商的说法": "Creators Update 或更高，16 GB 内存"
          },
          {
            "项目": "Windows GPU",
            "厂商的说法": "集成显卡，或4GB显存的独立显卡"
          },
          {
            "项目": "Arm 版 Windows",
            "厂商的说法": "Snapdragon X Elite 或 NVIDIA RTX Spark"
          },
          {
            "项目": "Linux",
            "厂商的说法": "Rocky Linux 8.6，32 GB 内存，4 GB 显存"
          },
          {
            "项目": "高级 AI 工具",
            "厂商的说法": "Mac：16GB内存；Win/Linux：16GB显存"
          },
          {
            "项目": "许可",
            "厂商的说法": "加密狗、Cloud 许可或激活码"
          }
        ],
        "note": "readme还列出：Windows和Linux后台渲染至少需要32GB内存和12GB显存，Mac上使用Fusion需要16GB。其中没有说明哪些AI工具属于高级工具。"
      },
      "setup": {
        "id": "setup",
        "title": "安装Studio和AI模型",
        "content": [
          "**从厂商下载安装Studio并激活授权，然后下载需要的AI模型。**"
        ],
        "numberedItems": [
          "核对系统要求；在Windows或Linux上更新显卡驱动（NVIDIA Studio驱动：Windows需581.57或更新，Linux需580.119.02或更新）。",
          "如果是升级，先备份项目库和各个项目。",
          "从厂商的[Studio页面](https://www.blackmagicdesign.com/products/davinciresolve/studio)下载并双击运行安装程序。",
          "使用加密狗、Blackmagic Cloud授权或激活码激活Studio。",
          "在Extras Download Manager中下载IntelliSearch、Speech Generator或Slate Finder的模型（[New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)）。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**查找镜头：** 下载IntelliSearch模型，分析Media Pool中的片段，再按人物或物体搜索。",
          "**添加旁白：** 用Speech Generator把文字转成语音。",
          "**复用高清素材：** 厂商称Super Scale可将其放大到4K或8K。"
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "AI 在哪里运行",
        "content": [
          "**据厂商的New Features Guide，Studio的多项AI工具使用下载到电脑上的模型；接入的AI助手另当别论。** 因此本评测将Studio归为混合型。"
        ],
        "items": [
          "厂商称，IntelliSearch、Speech Generator 和 Slate Finder 在使用前都需要从 Extras Download Manager 下载 AI 模型。",
          "厂商称，IntelliSearch 在你的电脑工作期间分析媒体池中的素材，Motion DeBlur 则在你的工作站上渲染新素材。",
          "厂商的 AI 页面称 Neural Engine 使用“最新的 GPU 技术来支持 AI 和深度学习”；其 Studio 页面提到 Mac 上的 Metal，以及 Windows 和 Linux 上的 OpenCL 和 CUDA。",
          "厂商页面没有说明是否所有AI工具都能离线使用。",
          "自 21.1 起，厂商支持与 Claude、Claude Code 和 ChatGPT Codex 等 AI 助手集成；其发行说明没有说明这些助手在哪里处理请求，也没有说明它们会收到哪些数据。",
          "厂商的隐私政策涵盖其网站、服务和包括 DaVinci Resolve 在内的软件；PromptQuorum 没有在其中找到关于 AI 处理的说明。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "你的责任：你处理的素材、照片和音频可能拍到或录到其他人。把项目数据发送给任何已连接的 AI 助手之前，请先确认同意事项和该服务的条款。这不构成法律建议。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**不备份就升级：** readme称，在21.2.2中创建或打开过的项目无法再在20.3.2中打开。",
          "**以为4GB显存足够运行AI：** 在Windows和Linux上，高级AI工具至少需要16GB显存。",
          "**沿用旧驱动：** readme规定了NVIDIA Studio驱动的最低版本。",
          "**未做准备就使用IntelliSearch：** 需要先下载模型并分析片段。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**据厂商美国页面，DaVinci Resolve Studio 售价 $295。** 价格于2026年12月24日查看。"
        ],
        "columns": [
          "版本",
          "价格",
          "来源"
        ],
        "rows": [
          {
            "版本": "Studio（美国页面）",
            "价格": "$295",
            "来源": "厂商页面"
          },
          {
            "版本": "免费版",
            "价格": "另行下载",
            "来源": "厂商页面"
          },
          {
            "版本": "iPad 版 Studio",
            "价格": "应用内购买",
            "来源": "App Store 页面"
          }
        ],
        "note": "厂商称免费版最高 60 fps 和 Ultra HD，Studio 最高 120 fps 和 32K。该页说明价格含关税，不含销售税和运费。购买前请在厂商页面确认你所在国家的价格。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**剪辑师和调色师**：想知道 Studio 比厂商免费版多出哪些 AI 工具，以及电脑需要什么配置。",
          "**已在使用 DaVinci Resolve 的摄影师和剪辑师**：正在为 Neural Engine 工具权衡是否购买付费升级。",
          "**想让 AI 助手操作剪辑软件的人**：厂商自 21.1 起支持 Claude、Claude Code 和 ChatGPT Codex，但其页面没有说明这些助手在哪里处理数据。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio 与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "DaVinci Resolve Studio",
            "平台": "Mac、Windows、Linux",
            "价格／许可": "付费／闭源",
            "主要区别": "带 Neural Engine AI 的完整剪辑软件"
          },
          {
            "应用": "[OpenChatCut](/zh/power-local-llm/openchatcut-review)",
            "平台": "Windows、Mac、Linux",
            "价格／许可": "AGPL 版／Pro 付费",
            "主要区别": "用聊天或 MCP 操作的 AI 剪辑"
          },
          {
            "应用": "[Orcah Studio](/zh/power-local-llm/orcah-studio-review)",
            "平台": "Mac、自托管",
            "价格／许可": "AGPL 版／Mac 应用付费",
            "主要区别": "按语音、人脸、物体搜索素材"
          },
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Windows、Mac、Linux",
            "价格／许可": "AGPL-3.0",
            "主要区别": "AI 图像放大，不是剪辑软件"
          }
        ],
        "note": "它们只是相邻的工具，不是直接替代品：DaVinci Resolve Studio 是完整的专业套件。请在各应用自己的页面确认当前价格、许可和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "DaVinci Resolve Studio 是本地 AI 吗？",
            "a": "据厂商的 New Features Guide，其多项 AI 工具使用下载到你电脑上的模型；厂商页面并没有对每个工具都这样说明，连接的 AI 助手也是另一回事。因此 PromptQuorum 把它标为混合型。"
          },
          {
            "q": "Studio 比免费版多什么？",
            "a": "据厂商称，Studio 增加了 Neural Engine 工具、最高 120 fps 和 32K、多 GPU 支持、Dolby Vision 和 HDR10+、额外的 Resolve FX、沉浸式音频和脚本功能；免费版最高 60 fps 和 Ultra HD。"
          },
          {
            "q": "需要联网吗？",
            "a": "厂商页面没有说明 AI 工具是否可在无网络时使用。其 New Features Guide 称 AI 模型从 Extras Download Manager 下载。"
          },
          {
            "q": "有哪些 AI 工具？",
            "a": "厂商点名的有人脸识别、Super Scale、Speed Warp、Magic Mask、Smart Reframe、物体移除、场景切分检测、IntelliSearch、CineFocus、Voice Isolation、Music Remixer 和 Speech Generator 等。"
          },
          {
            "q": "多少钱？",
            "a": "厂商美国页面在2026年12月24日标价 $295；免费版是另行下载的版本。购买前请核对当前价格。"
          },
          {
            "q": "能在 iPad 上用吗？",
            "a": "厂商提供独立的 DaVinci Resolve for iPad 应用；据其 App Store 页面，由 DaVinci AI Neural Engine 驱动的 Studio 工具需要 Studio 应用内购买。本评测只涉及桌面软件。"
          },
          {
            "q": "能连接 Claude 或 ChatGPT 吗？",
            "a": "据厂商称，Resolve 自 21.1 起支持与 Claude、Claude Code 和 ChatGPT Codex 等 AI 助手集成，其发行摘要称 21.2.1 扩展了这一支持。其页面没有说明这些助手在哪里处理你的数据。"
          },
          {
            "q": "是开源的吗？",
            "a": "PromptQuorum 在厂商页面上没有找到桌面软件的源代码仓库；厂商把 Studio 作为许可产品出售，请按闭源对待。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "DaVinci Resolve Studio适合希望在一套专业软件中使用AI素材搜索、超分辨率和遮罩的剪辑师、调色师和摄影师；厂商称其中多项工具使用下载到本机的模型，免费版可让你先熟悉软件。",
          "购买前注意：高级AI工具至少需要16GB，Studio是付费闭源授权，接入的AI助手可能把项目数据发送给其服务商。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Studio 页面](https://www.blackmagicdesign.com/cn/products/davinciresolve/studio) — 价格、版本和 Neural Engine 的说明。",
          "[产品概览](https://www.blackmagicdesign.com/cn/products/davinciresolve) — 21 版与 AI 工具。",
          "[AI Neural Engine 页面](https://www.blackmagicdesign.com/cn/products/davinciresolve/ai) — Neural Engine 支持的功能以及关于 GPU 的说法。",
          "[发行说明（readme 21.2.2）](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964)：版本日期、系统要求、安装和项目备份建议。",
          "[发行说明摘要](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2 和 AI 助手的说明。",
          "[New Features Guide 21（PDF）](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — 模型下载、IntelliSearch 和其他 AI 工具。",
          "[隐私政策](https://www.blackmagicdesign.com/cn/privacy) — 运营方和地址。",
          "[App Store 页面](https://apps.apple.com/us/app/davinci-resolve-for-ipad/id1581363826) — iPad 应用和 Studio 应用内购买。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenChatCut 评测](/zh/power-local-llm/openchatcut-review) — 带聊天代理的 AI 视频编辑器。",
          "[Orcah Studio 评测](/zh/power-local-llm/orcah-studio-review) — 适用于 Mac 和 Docker 的视频搜索。",
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 桌面图像放大工具。",
          "[本地图像、视频与视觉工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 该类别的对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "heroImage": "/images/davinci-resolve-studio-review-hero-ko.webp",
    "title": "DaVinci Resolve Studio 리뷰: 영상 소스 AI 검색과 Neural Engine 도구",
    "seoTitle": "DaVinci Resolve Studio 리뷰: AI 영상 소스 검색",
    "intro": "DaVinci Resolve Studio는 Blackmagic Design의 영상 편집, 색보정, 오디오 제품군의 유료 버전입니다. 이 리뷰는 DaVinci Neural Engine AI 도구, 설치 방법, 필요한 사양, 제조사가 설명하는 실행 위치를 다룹니다.",
    "metaDescription": "DaVinci Resolve Studio 리뷰: 제조사에 따르면 IntelliSearch가 클립 속 인물과 사물을 찾습니다. AI 도구, 설치, 시스템 요구 사항, 가격을 정리합니다.",
    "twitterDescription": "DaVinci Resolve Studio 리뷰: AI 영상 검색, Neural Engine 도구, 설치, 요구 사항과 가격을 제조사 자료로 정리합니다.",
    "audience": "유료 Studio 버전이 추가하는 AI 도구, 그 도구가 어디에서 실행되는지에 대한 제조사 설명, 필요한 사양을 알고 싶은 영상 편집자, 컬러리스트, 사진가를 위한 글입니다.",
    "readTime": "9분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "DaVinci Resolve Studio 리뷰",
    "targetKeywords": [
      "davinci resolve studio 리뷰",
      "davinci resolve neural engine",
      "davinci resolve ai 도구",
      "davinci resolve studio 무료 버전 차이",
      "davinci resolve intellisearch",
      "davinci resolve studio 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**DaVinci Resolve Studio는 영상 소스 AI 검색 기능을 본격적인 영상 편집기 안에 담았습니다. Blackmagic Design에 따르면 IntelliSearch는 컴퓨터에 내려받은 AI 모델로 클립 속 인물과 사물을 찾습니다.** 버전 21.2.2(2026년 12월 14일)는 비공개 소스 유료판이며, 먼저 무료판으로 시작할 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "DaVinci Resolve Studio의 AI 도구는 내 컴퓨터에서 실행됩니까?",
        "answer": "제조사의 New Features Guide에 따르면 IntelliSearch와 Speech Generator 같은 도구는 Extras Download Manager로 AI 모델을 내려받은 뒤 사용자의 컴퓨터에서 작동합니다. 다만 모든 AI 도구가 어디에서 실행되는지는 제조사의 제품 페이지에 일반적으로 설명되어 있지 않습니다.",
        "bullets": [
          "제조사에 따르면 IntelliSearch는 먼저 모델을 내려받아야 하며, 이후 미디어 풀의 클립을 분석하고 컴퓨터가 끝나기를 기다립니다.",
          "제조사는 Neural Engine이 \"AI와 딥러닝을 위한 최신 GPU 기술\"을 사용한다고 설명합니다.",
          "제조사는 21.1 버전부터 Claude, Claude Code, ChatGPT Codex 같은 AI 어시스턴트 연동도 지원합니다. 이 어시스턴트가 데이터를 어디에서 처리하는지는 제조사 페이지에 나와 있지 않습니다."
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
        "label": "DaVinci Resolve Studio 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Studio란",
        "anchor": "what-is"
      },
      {
        "label": "AI 도구",
        "anchor": "ai-tools"
      },
      {
        "label": "요구 사양",
        "anchor": "requirements"
      },
      {
        "label": "Studio와 AI 모델 설치하기",
        "anchor": "setup"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "AI가 실행되는 위치",
        "anchor": "where-ai-runs"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "이런 분께 적합",
        "anchor": "who-should-use"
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
            "text": "DaVinci Resolve Studio는 Blackmagic Design 영상 제품군의 유료 버전이며, 제조사에 따르면 DaVinci Neural Engine AI 도구를 포함합니다."
          },
          {
            "type": "plain-terms",
            "text": "제조사에 따르면 이 도구 중 일부는 컴퓨터에 내려받는 AI 모델을 사용합니다. 외부 AI 어시스턴트 연동도 지원하지만, 그 어시스턴트가 데이터를 어디에서 처리하는지는 제조사 페이지에 나와 있지 않습니다."
          }
        ],
        "items": [
          "하이브리드: 제조사 가이드에 따르면 여러 AI 도구가 컴퓨터에 내려받은 모델을 사용합니다. 연동하는 AI 어시스턴트는 별개이며, 제조사는 이들의 처리 위치를 밝히지 않았습니다.",
          "유지 관리: 버전 21.2.2이며 제조사 readme 날짜는 2026년 12월 14일입니다.",
          "라이선스: 비공개 소스이며, 제조사는 Studio를 유료 라이선스로 판매하고 무료 버전은 별도로 제공합니다.",
          "비용: 제조사 한국어 페이지에서 ₩492,800.",
          "플랫폼: Apple silicon Mac, Windows, Linux. 제조사에 따르면 고급 AI 도구에는 Mac에서 메모리 16GB 이상, Windows와 Linux에서 VRAM 16GB 이상이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 DaVinci Resolve Studio를 설치, 테스트, 감사하지 않았습니다. AI 도구, 실행 위치, 시스템 요구 사항, 가격에 관한 진술은 제조사의 설명입니다. 영상과 음성에는 다른 사람의 얼굴과 목소리가 담길 수 있으며, 얼굴 인식이나 음성 생성은 동의와 개인정보 보호 문제를 수반하므로 직접 확인하셔야 합니다(법률 자문이 아닙니다)."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DaVinci Resolve Studio 받기",
        "content": [
          "**DaVinci Resolve Studio는 제조사 웹사이트에서 Mac, Windows, Linux용으로 내려받습니다. 제조사는 이를 유료 라이선스로 판매하며 무료 버전도 별도로 제공합니다.** 제조사의 릴리스 노트에 따르면 Studio에는 라이선스 동글, Blackmagic Cloud 라이선스 또는 소프트웨어 활성화 코드가 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "Studio 페이지",
            "링크": "[blackmagicdesign.com/kr/products/davinciresolve/studio](https://www.blackmagicdesign.com/kr/products/davinciresolve/studio)"
          },
          {
            "항목": "제품 개요",
            "링크": "[blackmagicdesign.com/kr/products/davinciresolve](https://www.blackmagicdesign.com/kr/products/davinciresolve)"
          },
          {
            "항목": "AI Neural Engine 페이지",
            "링크": "[blackmagicdesign.com/kr/products/davinciresolve/ai](https://www.blackmagicdesign.com/kr/products/davinciresolve/ai)"
          },
          {
            "항목": "릴리스 노트(readme)",
            "링크": "[blackmagicdesign.com/support/content/readme](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)"
          },
          {
            "항목": "New Features Guide 21(PDF)",
            "링크": "[documents.blackmagicdesign.com](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[blackmagicdesign.com/kr/privacy](https://www.blackmagicdesign.com/kr/privacy)"
          },
          {
            "항목": "iPad 앱(App Store)",
            "링크": "[apps.apple.com](https://apps.apple.com/kr/app/davinci-resolve-for-ipad/id1581363826)"
          }
        ],
        "note": "검토 버전: 2026년 12월 14일에 업데이트된 제조사 readme 기준 21.2.2입니다. 데스크톱 소프트웨어는 비공개 소스입니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "DaVinci Resolve Studio"
        ],
        "rows": [
          {
            "항목": "버전",
            "DaVinci Resolve Studio": "21.2.2"
          },
          {
            "항목": "최종 업데이트",
            "DaVinci Resolve Studio": "2026년 12월 14일"
          },
          {
            "항목": "라이선스",
            "DaVinci Resolve Studio": "비공개 소스, 유료 Studio 라이선스"
          },
          {
            "항목": "플랫폼",
            "DaVinci Resolve Studio": "Mac, Windows, Linux"
          },
          {
            "항목": "처리 위치",
            "DaVinci Resolve Studio": "하이브리드(제조사 가이드 기준)"
          },
          {
            "항목": "AI 도구",
            "DaVinci Resolve Studio": "DaVinci Neural Engine(제조사 설명)"
          },
          {
            "항목": "무료 버전",
            "DaVinci Resolve Studio": "별도 다운로드(제조사 설명)"
          },
          {
            "항목": "가격",
            "DaVinci Resolve Studio": "₩492,800(제조사 한국어 페이지)"
          },
          {
            "항목": "제조사",
            "DaVinci Resolve Studio": "Blackmagic Design Pty Ltd(호주)"
          },
          {
            "항목": "iPad",
            "DaVinci Resolve Studio": "별도 앱, Studio는 앱 내 구매"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Studio란",
        "content": [
          "**제조사에 따르면 DaVinci Resolve는 편집, 색보정, 시각 효과, 모션 그래픽, 오디오 후반 작업을 하나로 묶은 애플리케이션이며, Studio는 100개 이상의 고급 기능을 갖춘 유료 버전입니다.** 제조사는 무료 버전의 60 fps와 Ultra HD보다 높은 최대 120 fps와 32K, 멀티 GPU 지원, 추가 Resolve FX, 이머시브 오디오, DaVinci AI Neural Engine을 언급합니다.",
          "제조사는 Neural Engine이 \"최첨단 심층 신경망과 머신러닝을 사용해 DaVinci Resolve Studio 전용인 많은 기능을 구동한다\"고 설명합니다. 얼굴 인식, Super Scale, Speed Warp 리타이밍, 디인터레이싱, Magic Mask, Smart Reframe, 객체 제거, 장면 컷 감지를 꼽습니다.",
          "제조사에 따르면 21 버전에서 Photo 페이지와 IntelliSearch, CineFocus, 얼굴 보정 같은 AI 도구가 추가되었습니다. 이 리뷰는 AI 도구만 다루며 편집, 색보정, 오디오 전반은 다루지 않습니다. 또한 제조사 페이지는 새 AI 도구 하나하나를 Studio 전용인지 무료인지 구분해 표시하지 않습니다."
        ]
      },
      "aiTools": {
        "id": "ai-tools",
        "title": "AI 도구",
        "content": [
          "**제조사는 이 AI 도구들을 자체 페이지에서 설명합니다. 어떤 도구가 Studio 라이선스를 필요로 하는지는 제조사의 최신 기능 목록에서 확인하십시오.**"
        ],
        "columns": [
          "AI 도구",
          "제조사 설명",
          "출처"
        ],
        "rows": [
          {
            "AI 도구": "IntelliSearch",
            "제조사 설명": "사람·객체 검색, 모델 먼저 내려받기",
            "출처": "Guide 21"
          },
          {
            "AI 도구": "Speech Generator",
            "제조사 설명": "텍스트를 음성으로, 모델 먼저 내려받기",
            "출처": "Guide 21"
          },
          {
            "AI 도구": "Slate Finder, Slate ID",
            "제조사 설명": "슬레이트 감지·판독, 모델 내려받기",
            "출처": "Guide 21"
          },
          {
            "AI 도구": "Motion DeBlur",
            "제조사 설명": "새 클립을 워크스테이션에서 렌더링",
            "출처": "Guide 21"
          },
          {
            "AI 도구": "Super Scale",
            "제조사 설명": "HD 소스를 4K·8K로 확대",
            "출처": "Studio 페이지"
          },
          {
            "AI 도구": "Magic Mask, Smart Reframe",
            "제조사 설명": "객체 분리·추적, 화면 재구성",
            "출처": "Studio 페이지"
          },
          {
            "AI 도구": "Voice Isolation, Music Remixer",
            "제조사 설명": "Fairlight 페이지의 AI 오디오 도구",
            "출처": "AI 페이지"
          },
          {
            "AI 도구": "AI 어시스턴트 연동",
            "제조사 설명": "Claude, Claude Code, ChatGPT Codex",
            "출처": "릴리스 21.1"
          }
        ],
        "note": "제조사의 21 버전 New Features Guide는 2026년 4월자이며 아직 베타를 언급하므로, 정식 버전에서는 동작이 다를 수 있습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사양",
        "content": [
          "**21.2.2 readme에 따르면 Studio는 macOS 15 이상의 Apple silicon Mac, Windows 10, Arm용 Windows 11, Rocky Linux 8.6에서 실행됩니다. 고급 AI 도구에는 Mac에서 메모리 16GB 이상, Windows와 Linux에서 VRAM 16GB 이상이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "제조사 설명"
        ],
        "rows": [
          {
            "항목": "macOS",
            "제조사 설명": "15 이상, Apple silicon, RAM 8 GB"
          },
          {
            "항목": "Windows",
            "제조사 설명": "Creators Update 이상, RAM 16 GB"
          },
          {
            "항목": "Windows GPU",
            "제조사 설명": "내장 GPU 또는 VRAM 4GB 외장 GPU"
          },
          {
            "항목": "Arm용 Windows",
            "제조사 설명": "Snapdragon X Elite 또는 NVIDIA RTX Spark"
          },
          {
            "항목": "Linux",
            "제조사 설명": "Rocky Linux 8.6, RAM 32 GB, VRAM 4 GB"
          },
          {
            "항목": "고급 AI 도구",
            "제조사 설명": "Mac: 16GB, Win/Linux: VRAM 16GB"
          },
          {
            "항목": "라이선스",
            "제조사 설명": "동글, Cloud 라이선스 또는 활성화 코드"
          }
        ],
        "note": "readme에는 Windows와 Linux의 백그라운드 렌더링에 RAM 32GB와 VRAM 12GB 이상, Mac의 Fusion 작업에 16GB가 필요하다는 내용도 있습니다. 어떤 AI 도구가 고급 도구인지는 밝히지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Studio와 AI 모델 설치하기",
        "content": [
          "**제조사에서 내려받아 Studio를 설치하고 라이선스를 활성화한 뒤, 사용할 AI 모델을 내려받습니다.**"
        ],
        "numberedItems": [
          "요구 사항을 확인하고 Windows나 Linux에서는 그래픽 드라이버를 업데이트합니다(NVIDIA Studio 드라이버: Windows 581.57 이상, Linux 580.119.02 이상).",
          "업그레이드라면 프로젝트 라이브러리와 각 프로젝트를 백업합니다.",
          "제조사의 [Studio 페이지](https://www.blackmagicdesign.com/products/davinciresolve/studio)에서 내려받아 설치 프로그램을 더블 클릭합니다.",
          "동글, Blackmagic Cloud 라이선스 또는 활성화 코드로 Studio를 활성화합니다.",
          "Extras Download Manager에서 IntelliSearch, Speech Generator, Slate Finder 모델을 내려받습니다([New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf))."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "items": [
          "**장면 찾기:** IntelliSearch 모델을 내려받고 Media Pool의 클립을 분석한 뒤 인물이나 사물로 검색합니다.",
          "**내레이션 추가:** Speech Generator로 텍스트를 음성으로 바꿉니다.",
          "**HD 소스 재활용:** 제조사에 따르면 Super Scale이 4K나 8K로 확대합니다."
        ]
      },
      "whereRuns": {
        "id": "where-ai-runs",
        "title": "AI가 실행되는 위치",
        "content": [
          "**제조사의 New Features Guide에 따르면 Studio의 여러 AI 도구는 컴퓨터에 내려받은 모델을 사용하며, 연결하는 AI 어시스턴트는 별개입니다.** 그래서 이 리뷰는 Studio를 하이브리드로 분류합니다."
        ],
        "items": [
          "제조사에 따르면 IntelliSearch, Speech Generator, Slate Finder는 사용하기 전에 각각 Extras Download Manager에서 AI 모델을 내려받아야 합니다.",
          "제조사에 따르면 IntelliSearch는 컴퓨터가 작업하는 동안 미디어 풀의 클립을 분석하고, Motion DeBlur는 새 클립을 워크스테이션에서 렌더링합니다.",
          "제조사의 AI 페이지는 Neural Engine이 \"AI와 딥러닝을 위한 최신 GPU 기술\"을 사용한다고 하며, Studio 페이지는 Mac의 Metal, Windows와 Linux의 OpenCL 및 CUDA를 언급합니다.",
          "모든 AI 도구가 인터넷 연결 없이 작동하는지는 제조사 페이지에 나와 있지 않습니다.",
          "제조사는 21.1부터 Claude, Claude Code, ChatGPT Codex 같은 AI 어시스턴트 연동을 지원합니다. 이 어시스턴트가 요청을 어디에서 처리하는지, 어떤 데이터를 받는지는 릴리스 노트에 나와 있지 않습니다.",
          "제조사의 개인정보 처리방침은 DaVinci Resolve를 포함한 웹사이트, 서비스, 소프트웨어를 다룹니다. PromptQuorum은 거기서 AI 처리에 관한 진술을 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사용자의 책임: 처리하는 영상, 사진, 음성에는 다른 사람이 나오거나 녹음되어 있을 수 있습니다. 연동한 AI 어시스턴트에 프로젝트 데이터를 보내기 전에 동의 여부와 해당 서비스의 약관을 확인하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**백업 없이 업그레이드:** readme에 따르면 21.2.2에서 만들거나 연 프로젝트는 20.3.2에서 열 수 없습니다.",
          "**VRAM 4GB면 AI에도 충분하다고 생각하기:** Windows와 Linux의 고급 AI 도구에는 16GB 이상이 필요합니다.",
          "**오래된 드라이버 사용:** readme는 NVIDIA Studio 드라이버의 최소 버전을 정해 두었습니다.",
          "**준비 없이 IntelliSearch 결과 기대하기:** 모델 다운로드와 클립 분석이 먼저입니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**제조사 한국어 페이지에 따르면 DaVinci Resolve Studio는 ₩492,800입니다.** 가격은 2026년 12월 24일에 확인했습니다."
        ],
        "columns": [
          "버전",
          "가격",
          "출처"
        ],
        "rows": [
          {
            "버전": "Studio(한국어 페이지)",
            "가격": "₩492,800",
            "출처": "제조사 페이지"
          },
          {
            "버전": "무료 버전",
            "가격": "별도 다운로드",
            "출처": "제조사 페이지"
          },
          {
            "버전": "iPad용 Studio",
            "가격": "앱 내 구매",
            "출처": "App Store 정보"
          }
        ],
        "note": "제조사는 무료 버전을 최대 60 fps와 Ultra HD, Studio를 최대 120 fps와 32K로 안내합니다. 구매 전에 거주 국가의 가격을 제조사 페이지에서 확인하십시오."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합",
        "items": [
          "**영상 편집자와 컬러리스트**: Studio가 제조사 무료 버전에 더하는 AI 도구와 컴퓨터에 필요한 사양을 알고 싶은 분.",
          "**이미 DaVinci Resolve를 쓰는 사진가와 편집자**: Neural Engine 도구 때문에 유료 업그레이드를 고민하는 분.",
          "**AI 어시스턴트로 편집기를 조작하려는 분**: 제조사는 21.1부터 Claude, Claude Code, ChatGPT Codex를 지원하지만, 이 어시스턴트가 데이터를 어디에서 처리하는지는 페이지에 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DaVinci Resolve Studio와 대안 비교",
        "columns": [
          "앱",
          "플랫폼",
          "가격/라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "DaVinci Resolve Studio",
            "플랫폼": "Mac, Windows, Linux",
            "가격/라이선스": "유료/비공개",
            "주요 차이": "Neural Engine AI가 있는 종합 편집기"
          },
          {
            "앱": "[OpenChatCut](/ko/power-local-llm/openchatcut-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격/라이선스": "AGPL판/Pro 유료",
            "주요 차이": "채팅·MCP로 조작하는 AI 영상 편집"
          },
          {
            "앱": "[Orcah Studio](/ko/power-local-llm/orcah-studio-review)",
            "플랫폼": "Mac, 셀프 호스팅",
            "가격/라이선스": "AGPL판/Mac 앱 유료",
            "주요 차이": "음성·얼굴·객체로 영상 검색"
          },
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격/라이선스": "AGPL-3.0",
            "주요 차이": "AI 이미지 확대, 편집기 아님"
          }
        ],
        "note": "이들은 이웃한 도구일 뿐 그대로 대체할 수 있는 것은 아닙니다. DaVinci Resolve Studio는 완전한 전문가용 제품군입니다. 각 앱의 최신 가격, 라이선스, 플랫폼은 해당 앱의 공식 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "DaVinci Resolve Studio는 로컬 AI입니까?",
            "a": "제조사의 New Features Guide에 따르면 여러 AI 도구가 컴퓨터에 내려받은 모델을 사용합니다. 제조사 페이지는 모든 도구에 대해 그렇게 말하지 않으며, 연동하는 AI 어시스턴트는 별개입니다. 그래서 PromptQuorum은 하이브리드로 분류합니다."
          },
          {
            "q": "무료 버전과 비교해 Studio는 무엇이 추가됩니까?",
            "a": "제조사에 따르면 Studio에는 Neural Engine 도구, 최대 120 fps와 32K, 멀티 GPU 지원, Dolby Vision과 HDR10+, 추가 Resolve FX, 이머시브 오디오, 스크립팅이 더해집니다. 무료 버전은 최대 60 fps와 Ultra HD로 안내합니다."
          },
          {
            "q": "인터넷 연결이 필요합니까?",
            "a": "AI 도구가 연결 없이 작동하는지는 제조사 페이지에 나와 있지 않습니다. New Features Guide는 AI 모델을 Extras Download Manager에서 내려받는다고 합니다."
          },
          {
            "q": "어떤 AI 도구가 있습니까?",
            "a": "제조사는 얼굴 인식, Super Scale, Speed Warp, Magic Mask, Smart Reframe, 객체 제거, 장면 컷 감지, IntelliSearch, CineFocus, Voice Isolation, Music Remixer, Speech Generator 등을 꼽습니다."
          },
          {
            "q": "가격은 얼마입니까?",
            "a": "제조사 한국어 페이지는 2026년 12월 24일에 ₩492,800으로 표시했습니다. 무료 버전은 별도 다운로드입니다. 구매 전에 최신 가격을 확인하십시오."
          },
          {
            "q": "iPad에서도 쓸 수 있습니까?",
            "a": "제조사는 별도 앱인 DaVinci Resolve for iPad를 제공하며, App Store 정보에 따르면 DaVinci AI Neural Engine 기반 Studio 도구는 Studio 앱 내 구매에 포함됩니다. 이 리뷰는 데스크톱 소프트웨어를 다룹니다."
          },
          {
            "q": "Claude나 ChatGPT를 연동할 수 있습니까?",
            "a": "제조사에 따르면 Resolve는 21.1부터 Claude, Claude Code, ChatGPT Codex 같은 AI 어시스턴트 연동을 지원하며, 릴리스 요약은 21.2.1에서 확장되었다고 합니다. 이 어시스턴트가 데이터를 어디에서 처리하는지는 페이지에 없습니다."
          },
          {
            "q": "오픈 소스입니까?",
            "a": "PromptQuorum은 제조사 페이지에서 데스크톱 소프트웨어의 소스 코드 저장소를 찾지 못했습니다. 제조사가 Studio를 라이선스 제품으로 판매하므로 비공개 소스로 보십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "DaVinci Resolve Studio는 AI 소스 검색, 업스케일, 마스킹을 하나의 전문 제품군에서 쓰려는 편집자, 컬러리스트, 사진가에게 맞습니다. 제조사에 따르면 여러 도구가 컴퓨터에 내려받은 모델을 사용하며, 무료판으로 편집기를 먼저 익힐 수 있습니다.",
          "구매 전 확인: 고급 AI 도구에는 16GB 이상이 필요하고, Studio는 비공개 소스 유료 라이선스이며, 연결한 AI 어시스턴트는 프로젝트 데이터를 해당 제공업체로 보낼 수 있습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Studio 페이지](https://www.blackmagicdesign.com/kr/products/davinciresolve/studio) — 가격, 버전, Neural Engine 설명.",
          "[제품 개요](https://www.blackmagicdesign.com/kr/products/davinciresolve) — 21 버전과 AI 도구.",
          "[AI Neural Engine 페이지](https://www.blackmagicdesign.com/kr/products/davinciresolve/ai) — Neural Engine이 구동하는 기능과 GPU 관련 진술.",
          "[릴리스 노트(readme 21.2.2)](https://www.blackmagicdesign.com/support/content/readme/80ec658fb65a44f0b89513d6be9fd964): 버전 날짜, 시스템 요구 사항, 설치, 프로젝트 백업 안내.",
          "[릴리스 노트 요약](https://www.blackmagicdesign.com/support/partial/llm-release-notes-summary) — 21.2.2와 AI 어시스턴트 관련 기재.",
          "[New Features Guide 21(PDF)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) — 모델 내려받기, IntelliSearch, 기타 AI 도구.",
          "[개인정보 처리방침](https://www.blackmagicdesign.com/kr/privacy) — 운영 회사와 주소.",
          "[App Store 정보](https://apps.apple.com/kr/app/davinci-resolve-for-ipad/id1581363826) — iPad 앱과 Studio 앱 내 구매."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenChatCut 리뷰](/ko/power-local-llm/openchatcut-review) — 채팅 에이전트가 있는 AI 영상 편집기.",
          "[Orcah Studio 리뷰](/ko/power-local-llm/orcah-studio-review) — Mac과 Docker용 영상 검색.",
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 데스크톱 이미지 확대 도구.",
          "[로컬 이미지·영상·비전 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 카테고리 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
