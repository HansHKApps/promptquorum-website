// Crisp Video Review (offline AI video upscaler and restorer for Mac and Windows by Kerr & Company LLC)
// Slug: crisp-video-review
// Companion to: topaz-video-review, videoproc-converter-ai-review, vapourkit-review, waifu2x-extension-gui-review
// Sources (all read 2026-12-29, no hands-on testing): crispvideo.app (home page, download, pricing, free-vs-pro, facts, windows, about, support,
// legal/privacy, legal/terms, legal/refunds, learn/realesr-general-x4v3, learn/rife-v4-6, vs/topaz-alternative-mac, best/ai-video-enhancer-mac),
// GitHub API for the release assets of mattkerr09/crisp-site (upload dates 2026-12-27).
// HQ US (Michigan LLC, Michigan governing law, terms). No founder badge. Prices: maker bills in US dollars (vendor-USD allowlist entry).
// Fact file: docs/name-search-facts/crisp-video.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    originalSource: "https://crispvideo.app/",
    nugget: {
      angle: "local upscale and restore plus timeline",
      fact: "The maker says Crisp Video upscales, denoises and restores video up to 4K with AI models on your own Mac or Windows PC, and also edits clips on a timeline.",
      sourceUrl: "https://crispvideo.app/",
      readDate: "2027-01-01"
    },
    title: "Crisp Video Review: Local AI Video Upscaler for Mac and PC",
    seoTitle: "Crisp Video Review: Local AI Video Upscaler for Mac and PC",
    intro: "Crisp Video is a Mac and Windows app from Kerr & Company LLC that restores, denoises and upscales video up to 4K with AI models on your own computer, and also edits clips on a timeline. According to the maker’s [pricing page](https://crispvideo.app/pricing/), Pro costs $9.99 once until 31 January and $29.99 after that (read 1 January 2027); the free copy exports AI-enhanced video up to 15 seconds per export with a small mark, and Pro removes both. On Windows the AI upscaler uses graphics that support Vulkan, per the maker’s [Windows page](https://crispvideo.app/windows/); other PCs get a standard upscale that is not AI. The latest installers are version 1.0.2709, and GitHub shows them uploaded on 31 December 2026.",
    metaDescription: "Crisp Video review: local AI video upscaler for Mac and Windows. Restores old footage up to 4K and edits on a timeline; Pro is a one-time purchase.",
    twitterDescription: "Crisp Video restores and upscales old video up to 4K on your own Mac or PC, and edits clips on a timeline. Pro is paid once.",
    audience: "People with old or low-resolution video who want an offline upscaler and need to check the free limit, hardware and price first.",
    readTime: "7 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Crisp Video review",
    targetKeywords: [
      "crisp video review",
      "crisp video",
      "crisp video upscaler",
      "crispvideo.app",
      "offline ai video upscaler",
      "ai video upscaler mac windows one-time",
      "topaz video alternative one-time purchase"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**Crisp Video upscales, denoises and restores video up to 4K with AI models that run locally on your own Mac or Windows PC, and Pro is a one-time purchase.** **The free copy exports enhanced video up to 15 seconds, and on Windows the AI upscaler uses graphics that support Vulkan.**",
    quickAnswerTop: {
      en: {
        question: "Will Crisp Video run on my computer?",
        answer: "On a Mac only with Apple silicon (M1 or later) and macOS 14 or later, and on Windows 10 or 11, 64-bit, each with about 12 GB of free disk space. Intel Macs are not supported.",
        bullets: [
          "Free copy with no account, says the maker.",
          "Edits on a timeline; upscales photos on a Mac only.",
          "Pro is a one-time purchase with a 30-day refund.",
          "Works offline, says the maker; see Data Flow for the exceptions."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Crisp Video",
        anchor: "before-you-install"
      },
      {
        label: "What Is Crisp Video?",
        anchor: "what-is-crisp-video"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements and Limits",
        anchor: "requirements"
      },
      {
        label: "How to Upscale a Video with Crisp",
        anchor: "setup"
      },
      {
        label: "Features the Maker Describes",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Free Copy, Pro and Licence",
        anchor: "pricing"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "What the AI Can Get Wrong",
        anchor: "output-limits"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Video is a desktop app for Mac and Windows that uses AI models on your own computer to upscale, denoise and restore old video up to 4K, and also edits clips on a timeline."
          },
          {
            type: "plain-terms",
            text: "You drop in an old or low-resolution clip and Crisp makes a bigger, cleaner copy on your own machine instead of sending it to a website."
          }
        ],
        items: [
          "Version: 1.0.2709, uploaded to GitHub on 31 December 2026.",
          "Models: Real-ESRGAN for the standard upscale, RIFE v4.6 for slow and smooth motion, and an optional SeedVR2 pack called Max, which is Mac-only and part of Pro.",
          "Licence: closed source with open-source components bundled; no application source code was found.",
          "Data: the maker says your media never leaves your computer and lists six kinds of network use, from licence checks to an optional Max download."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the maker’s website pages, terms and privacy policy and on GitHub’s release records, read on 29 December 2026. PromptQuorum has not installed, run or watched Crisp’s output."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Crisp Video",
        content: "**Check four things first: the 15-second free limit, your graphics driver on Windows, how much memory Max needs on a Mac, and the terms’ warning about invented detail.**",
        items: [
          "Free copy: upscaled, restored and coloured exports stop at 15 seconds and video and GIF exports carry a small mark; Pro removes both, and the maker states this on its home and pricing pages (details under Free Copy, Pro and Licence).",
          "Windows: AI upscaling, slow motion and smooth motion need graphics that support Vulkan; the maker says most PCs from 2016 on have them and suggests trying the free copy first, per its [Windows page](https://crispvideo.app/windows/).",
          "Mac: upscaling is about 1.5 times slower on macOS 14 than on macOS 15 or later by the maker’s own timing, and Max for video needs 48 GB of memory (see Requirements and Limits).",
          "Terms and output: the terms say output must not be relied on as evidence, and the maker’s own tape test found its fast 2× model drew letter-like shapes on 5 of 13 clips, so check faces and lettering at full size (see What the AI Can Get Wrong).",
          "Alternatives: [Topaz Video](/power-local-llm/topaz-video-review) is subscription-only; [Vapourkit](/power-local-llm/vapourkit-review) is free for Windows and Linux."
        ],
        note: "Read on 29 December 2026."
      },
      overview: {
        id: "what-is-crisp-video",
        title: "What Is Crisp Video?",
        content: [
          "**Crisp Video is a desktop app that restores, denoises and upscales old or low-resolution video up to 4K with AI models that run on your own computer, and then edits it on a timeline.** On a Mac it also upscales photos. The maker’s pages describe tools for trimming, stabilizing, slowing down, compressing and converting clips.",
          "It is made by Matthew Kerr’s company, Kerr & Company LLC, a Michigan limited liability company in Grand Rapids, according to the maker’s [About page](https://crispvideo.app/about/) and [terms](https://crispvideo.app/legal/terms/). The same company publishes [Outlier](/power-local-llm/outlier-review), a local chat app."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: "**Both installers download from the maker’s site, and the Windows app is also on the Microsoft Store.**",
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "macOS 14 or later (Apple silicon)",
            Details: "[Download for Mac](https://crispvideo.app/download/): .dmg, about 107 MB, notarized by Apple according to the maker"
          },
          {
            Item: "Windows 10 or 11, 64-bit",
            Details: "[Download for Windows](https://crispvideo.app/download/): .exe installer, signed by Kerr & Company LLC according to the maker; also on the [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m); downloads Microsoft’s WebView2 during setup if the PC lacks it"
          },
          {
            Item: "Website",
            Details: "[crispvideo.app](https://crispvideo.app/)"
          },
          {
            Item: "Release files",
            Details: "[GitHub releases](https://github.com/mattkerr09/crisp-site/releases) host the installers"
          },
          {
            Item: "Source code",
            Details: "None found; the GitHub repository holds the website and the download files"
          },
          {
            Item: "Privacy policy",
            Details: "[Crisp privacy policy](https://crispvideo.app/legal/privacy/): covers the app and the website"
          }
        ],
        note: "Version 1.0.2709 for Mac and Windows; GitHub shows the installers uploaded on 31 December 2026. Read on 1 January 2027."
      },
      requirements: {
        id: "requirements",
        title: "Requirements and Limits",
        content: "**Crisp needs an Apple silicon Mac on macOS 14 or later, or a 64-bit Windows 10 or 11 PC, and about 12 GB of free disk space.**",
        items: [
          "Mac: Apple silicon (M1 or later) and macOS 14 or later. On macOS 15 or later upscaling uses Core ML; on macOS 14 it uses a different engine that takes about 1.5 times as long, per the maker’s [download page](https://crispvideo.app/download/).",
          "Windows: Windows 10 or 11, 64-bit. The AI upscaler, slow motion and smooth motion need graphics that support Vulkan; otherwise Crisp makes a standard upscale and says so in the app.",
          "Disk: about 12 GB free, more for long videos. The Max pack is a one-time download of about 4.6 GB.",
          "Memory: the maker states no figure for the app itself. Photo Max needs 16 GB or more and Video Max 48 GB or more, and the maker says video runs more comfortably with 64 GB.",
          "Max: Mac only and part of Pro; the Windows app has no Max. On an M1 Ultra the maker measured about 36 seconds per megapixel and says to plan on about 3 hours for five seconds of 1080p.",
          "Speed: on an M1 Ultra the maker took a 40-second 1080p phone clip to 4K in 3 minutes 26 seconds (Crisp 1.0.1777, 2 November 2026) and says a MacBook Air takes longer."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Upscale a Video with Crisp",
        content: [
          "**The order follows the maker’s [support page](https://crispvideo.app/support/).**"
        ],
        numberedItems: [
          "Download the installer for Mac or Windows and open Crisp.",
          "Drop a video anywhere on the window, or press Import.",
          "If the clip is only in Media, press Add to timeline on it.",
          "Select the clip on the timeline, choose Enhance under Tools and press Run.",
          "Choose Export, check the format and press Export video.",
          "Bought Pro? Press Unlock Pro, enter the emailed key and click Activate while online."
        ]
      },
      features: {
        id: "key-features",
        title: "Features the Maker Describes",
        content: [
          "**These functions are described on the maker’s pages.**"
        ],
        items: [
          "**Enhance** upscales video up to 4K and removes noise; Crisp picks a model, or you set Denoise yourself. The standard upscaler is Real-ESRGAN, per the maker.",
          "**Restore** options include dust repair, which compares neighbouring frames to remove a speck that appears in only one frame, and a low-light cleanup that lifts shadows before upscaling.",
          "**Slow motion** (2, 4 or 8 times) and **smooth motion** add frames with RIFE v4.6; on a PC they need Vulkan graphics.",
          "**Timeline and Auto-Montage:** arrange, trim and split clips and export up to 4K; Auto-Montage can pick highlights or cut to your music.",
          "**Other tools** in the free copy include trim, crop, speed, captions, convert, compress, mute, loop and GIF export.",
          "**Photos (Mac only):** upscales one photo at a time in the free copy, without a mark; Photo Max reaches 1080 pixels on the short side with less than 32 GB of memory, 1440 at 32 GB and 2160 at 64 GB or more.",
          "**Max (Mac, Pro):** a slow generative restore based on SeedVR2 that the maker calls “for a few seconds that matter”.",
          "**Batch (Pro):** queues a whole folder; the free copy does one file at a time."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Old camcorder files.** Open DV, VOB, MTS or MOD files and run Enhance to upscale them.",
          "**Slow motion.** Make 2, 4 or 8 times slow motion with RIFE v4.6.",
          "**A quick edit.** Trim and split clips on the timeline, then export up to 4K.",
          "**A highlight reel.** Auto-Montage can pick highlights or cut to your music."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Free Copy, Pro and Licence",
        content: "**The free copy has no account and no time limit, but it stops AI-enhanced exports at 15 seconds; Pro is paid once.**",
        items: [
          "**Free:** the full editor and preview; every export at full length except enhanced video (upscaled, restored or coloured), which stops at 15 seconds per export; video and GIF exports carry a small “crispvideo.app” mark; Mac photo upscales are unmarked, one photo at a time.",
          "**Pro:** enhanced exports at full length, no mark, batch processing and, on a Mac, Max. The limit is per export, not per day, and trimming a clip before you enhance it lets you spend the 15 seconds on the part you care about, per the maker.",
          "**Price:** $9.99 once until 31 January, then $29.99, per the maker’s pricing page on 1 January 2027. Prices are in US dollars, and checkout shows your currency and any local tax.",
          "**Licence:** one key covers up to three computers at a time, Mac or Windows, for personal or commercial work. Every 1.x update is included, but the terms say the maker does not promise free upgrades to future major versions.",
          "**Refund:** 30 days, no reason needed, by email. Pro re-checks its licence about once a week when online, and a refunded key turns Pro off at the next check.",
          "**Payments:** Dodo Payments is the merchant of record since 20 August 2026; earlier purchases went through Polar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the maker, Crisp processes photos and videos on your own computer with bundled models, never uploads them, and has no analytics SDK or crash reporter.** The [privacy policy](https://crispvideo.app/legal/privacy/) says everything except licence activation, update checks, the price check and the optional Max download keeps working with networking disabled.",
          "The policy lists these connections: licence activation and a weekly re-check for Pro, which send the licence key, a product identifier and a device label that is your computer’s name cut to 64 characters; update checks and downloads; on a Mac the optional Max pack from Hugging Face, GitHub and PyPI; a price check on a copy that is not Pro; and up to six anonymous counts, each sent at most once per computer. The policy itself notes that computer names often contain a person’s name.",
          "On Windows the installer downloads Microsoft’s WebView2 if the PC lacks it, and WebView2, which draws the window, can contact Microsoft on its own, according to the policy."
        ],
        callouts: [
          {
            type: "note",
            text: "This comes from reading the maker’s policy, not from monitoring network traffic."
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "What the AI Can Get Wrong",
        content: "**Crisp’s models add plausible detail rather than recover what the camera missed, and the maker says so in its terms.**",
        items: [
          "Terms, section 4: the models “reconstruct plausible detail rather than recovering information that is genuinely absent from the source”, and output “must not be relied on as evidence, for forensic identification, for medical or diagnostic use, or in any context where invented detail could mislead”.",
          "Faces: Enhance, the default, has no face model, so a tiny or out-of-focus face stays soft. Max rebuilds detail across the whole image, including faces, so the maker tells you to check faces at full size.",
          "Letters: Max can draw letter-like marks on a sign or number plate, and the maker calls Enhance the safer choice for those. In its own test of 13 tape and film clips the fast 2× model drew letter-like shapes on five and the General detail model on none, which is why 2× tape jobs default to the detail model.",
          "Judging it: the maker suggests playing the result as well as pausing it, because changing texture between frames can be missed in a still image."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements and tests."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Paying before trying your own footage.** The maker suggests testing on the free copy first.",
          "**Using an Intel Mac.** Crisp needs Apple silicon.",
          "**Expecting AI upscaling on a PC without Vulkan.** It makes a standard upscale instead.",
          "**Using the fast 2× model on lettering.** Check signs and number plates at full size.",
          "**Judging from one still frame.** Play the result, as changing texture shows only in motion."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Topaz Video](/power-local-llm/topaz-video-review)",
            Platforms: "macOS, Windows",
            "Price / license": "Subscription from $299 a year / proprietary",
            "Key difference": "Local GPU rendering plus optional credit-based cloud rendering; more models to choose from"
          },
          {
            App: "[VideoProc Converter AI](/power-local-llm/videoproc-converter-ai-review)",
            Platforms: "macOS, Windows",
            "Price / license": "Paid, one-time or yearly / proprietary",
            "Key difference": "Converter-first tool with upscaling and stabilization; its AI agent calls an LLM service you configure"
          },
          {
            App: "[Vapourkit](/power-local-llm/vapourkit-review)",
            Platforms: "Windows, Linux",
            "Price / license": "Free / GPL-3.0 (app)",
            "Key difference": "No Mac build; most bundled models are non-commercial"
          },
          {
            App: "[Waifu2x-Extension-GUI](/power-local-llm/waifu2x-extension-gui-review)",
            Platforms: "Windows",
            "Price / license": "Free for personal use / custom licence",
            "Key difference": "Upscales images, GIFs and video with several engines; commercial use needs Premium"
          }
        ],
        note: "These are related tools, not identical products."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Which file formats does Crisp open and export?",
            a: "Per the maker, it opens video such as MP4, MOV, MKV, AVI, WebM, DV, VOB, MTS and M2TS, and on a Mac photos such as JPG, PNG, HEIC and AVIF. Video exports are MP4, MOV or MKV: H.265, H.264, AV1 or ProRes on a Mac, and H.264 by default on Windows."
          },
          {
            q: "Can it open old camcorder and tape files?",
            a: "Yes, as files: it opens DV, VOB, MOD, TOD, MTS and M2TS. A film that is still on tape has to be transferred to a file first, says the maker."
          },
          {
            q: "Does upscaling change the audio or its sync?",
            a: "No, says the maker: audio is stream-copied and never re-timed, even when you add frames for a higher frame rate."
          },
          {
            q: "How do I move my Pro key to another computer?",
            a: "Click “Pro ✓” at the top of Crisp and press Release this Mac (Release this PC on Windows). If a computer is lost or broken, email the maker and it releases the seat."
          },
          {
            q: "Is there a phone version?",
            a: "No. The maker describes Crisp as an AI video upscaler and enhancer for Mac and Windows, not phones, and says the Crisp photo and video app on phones is a different product from a different company."
          },
          {
            q: "Which language is the app in?",
            a: "English. The maker’s pages in German, Spanish, Brazilian Portuguese and Japanese explain the app in those languages, but the app itself is in English, per the maker; PromptQuorum found no maker pages in French, Chinese, Arabic or Korean."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Crisp Video is a recently updated, pay-once way to upscale and restore video on your own Mac or Windows PC, with no account and, according to the maker, no upload. The free copy lets you try your own footage, but AI exports stop at 15 seconds, so test the clip that matters. Check for Apple silicon or Vulkan graphics before you rely on it, and remember that the maker’s own terms rule out using its output as evidence."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "Crisp Video [home page](https://crispvideo.app/), [pricing](https://crispvideo.app/pricing/), [free vs Pro](https://crispvideo.app/free-vs-pro/), [facts](https://crispvideo.app/facts/), [download](https://crispvideo.app/download/), [Windows](https://crispvideo.app/windows/), [support](https://crispvideo.app/support/) and [about](https://crispvideo.app/about/) pages, read 29 December 2026.",
          "[Privacy policy](https://crispvideo.app/legal/privacy/), [terms](https://crispvideo.app/legal/terms/) and [refund policy](https://crispvideo.app/legal/refunds/), read 29 December 2026.",
          "The maker’s model notes and guides: [Real-ESRGAN x4v3 and WDN](https://crispvideo.app/learn/realesr-general-x4v3/), [RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/), the [Topaz comparison](https://crispvideo.app/vs/topaz-alternative-mac/) and the [Mac video enhancer guide](https://crispvideo.app/best/ai-video-enhancer-mac/), read 29 December 2026.",
          "[GitHub release files](https://github.com/mattkerr09/crisp-site/releases/tag/v1): upload dates of the installers read through the GitHub API on 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Topaz Video Review](/power-local-llm/topaz-video-review) — subscription video upscaler with optional cloud rendering.",
          "[VideoProc Converter AI Review](/power-local-llm/videoproc-converter-ai-review) — converter with AI upscaling for Windows and Mac.",
          "[Vapourkit Review](/power-local-llm/vapourkit-review) — free GPL-3.0 video upscaler for Windows and Linux.",
          "[Outlier Review](/power-local-llm/outlier-review) — local chat app from the same maker.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Crisp Video Review: Local AI Video Upscaler for Mac and PC",
      description: "Crisp Video review: local AI video upscaler for Mac and Windows. Restores old footage up to 4K and edits on a timeline; Pro is a one-time purchase.",
      url: "https://www.promptquorum.com/power-local-llm/crisp-video-review",
      inLanguage: "en",
      datePublished: "2026-12-29",
      dateModified: "2026-12-29",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "People who want an offline video upscaler for Mac or Windows"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Crisp Video"
        },
        {
          "@type": "Thing",
          name: "AI video upscaling"
        },
        {
          "@type": "Thing",
          name: "Video restoration"
        },
        {
          "@type": "Thing",
          name: "Offline video software"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/crisp-video-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Crisp Video Review",
          item: "https://www.promptquorum.com/power-local-llm/crisp-video-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "Crisp Video Review: Lokaler KI-Upscaler für Mac und PC",
    seoTitle: "Crisp Video Review: Lokaler KI-Upscaler für Mac und PC",
    intro: "Crisp Video ist eine Mac- und Windows-App von Kerr & Company LLC, die Videos mit KI-Modellen auf Ihrem eigenen Rechner bis auf 4K hochskaliert, entrauscht und restauriert und Clips außerdem auf einer Zeitleiste bearbeitet. Laut [Preisseite](https://crispvideo.app/pricing/) des Herstellers kostet Pro bis 31. Januar einmalig 9,99 $, danach 29,99 $ (gelesen am 1. Januar 2027); die kostenlose Version exportiert mit KI verbesserte Videos bis zu 15 Sekunden pro Export mit einem kleinen Zeichen, und Pro entfernt beides. Unter Windows nutzt der KI-Hochskalierer eine Grafik mit Vulkan-Unterstützung, so die [Windows-Seite](https://crispvideo.app/windows/) des Herstellers; andere PCs erhalten eine normale Hochskalierung ohne KI. Die aktuellen Installer haben die Version 1.0.2709, laut GitHub hochgeladen am 31. Dezember 2026.",
    metaDescription: "Crisp Video Review: lokaler KI-Video-Upscaler für Mac und Windows. Restauriert alte Aufnahmen bis 4K, schneidet auf Zeitleiste; Pro ist ein Einmalkauf.",
    twitterDescription: "Crisp Video restauriert und skaliert alte Videos bis auf 4K auf Ihrem eigenen Mac oder PC und schneidet Clips auf einer Zeitleiste. Pro wird einmal bezahlt.",
    audience: "Für Menschen mit alten oder niedrig aufgelösten Videos, die einen Offline-Hochskalierer suchen und Gratis-Limit, Hardware und Preis vorab prüfen wollen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Crisp Video Review",
    targetKeywords: [
      "crisp video review",
      "crisp video test",
      "crisp video upscaler",
      "crispvideo.app",
      "ki video hochskalieren offline",
      "video upscaler mac windows einmalzahlung",
      "topaz video alternative einmalkauf"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**Crisp Video skaliert, entrauscht und restauriert Videos bis auf 4K mit KI-Modellen, die lokal auf Ihrem eigenen Mac oder Windows-PC laufen, und Pro ist ein Einmalkauf.** **Die kostenlose Version exportiert verbesserte Videos bis zu 15 Sekunden, und unter Windows nutzt der KI-Hochskalierer eine Grafik mit Vulkan-Unterstützung.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Crisp Video auf meinem Rechner?",
        answer: "Auf dem Mac nur mit Apple Silicon (M1 oder neuer) und macOS 14 oder neuer, unter Windows mit Windows 10 oder 11 (64 Bit), jeweils mit etwa 12 GB freiem Speicherplatz. Intel-Macs werden nicht unterstützt.",
        bullets: [
          "Kostenlose Version ohne Konto, laut Hersteller.",
          "Bearbeitet auf einer Zeitleiste; Fotos nur auf dem Mac.",
          "Pro ist ein Einmalkauf mit 30 Tagen Rückgaberecht.",
          "Läuft laut Hersteller offline; Ausnahmen unter „Datenfluss und Datenschutz“."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Crisp Video",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Crisp Video?",
        anchor: "what-is-crisp-video"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Voraussetzungen und Grenzen",
        anchor: "requirements"
      },
      {
        label: "So skalieren Sie ein Video mit Crisp hoch",
        anchor: "setup"
      },
      {
        label: "Funktionen laut Hersteller",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Kostenlose Version, Pro und Lizenz",
        anchor: "pricing"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Was die KI falsch machen kann",
        anchor: "output-limits"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Konkurrenten und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Video ist eine Desktop-App für Mac und Windows, die mit KI-Modellen auf Ihrem eigenen Rechner alte Videos bis auf 4K hochskaliert, entrauscht und restauriert und Clips außerdem auf einer Zeitleiste bearbeitet."
          },
          {
            type: "plain-terms",
            text: "Sie ziehen einen alten oder niedrig aufgelösten Clip hinein, und Crisp erzeugt auf Ihrem eigenen Rechner eine größere, sauberere Kopie, statt ihn an eine Website zu schicken."
          }
        ],
        items: [
          "Version: 1.0.2709, auf GitHub am 31. Dezember 2026 hochgeladen.",
          "Modelle: Real-ESRGAN für die normale Hochskalierung, RIFE v4.6 für Zeitlupe und flüssigere Bewegung sowie ein optionales SeedVR2-Paket namens Max, das nur für den Mac gilt und zu Pro gehört.",
          "Lizenz: Closed Source mit enthaltenen Open-Source-Komponenten; Quellcode der App wurde nicht gefunden.",
          "Daten: Laut Hersteller verlassen Ihre Medien nie Ihren Rechner; er nennt sechs Arten von Netzwerkzugriffen, von Lizenzprüfungen bis zu einem optionalen Max-Download."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Besprechung stützt sich auf die Webseiten, die Nutzungsbedingungen und die Datenschutzerklärung des Herstellers sowie auf die Release-Daten von GitHub, gelesen am 29. Dezember 2026. PromptQuorum hat Crisp weder installiert noch ausgeführt noch dessen Ergebnisse angesehen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Crisp Video",
        content: "**Prüfen Sie zuerst vier Dinge: das 15-Sekunden-Limit der kostenlosen Version, Ihren Grafiktreiber unter Windows, den Speicherbedarf von Max auf dem Mac und die Warnung der Nutzungsbedingungen vor erfundenen Details.**",
        items: [
          "Kostenlose Version: Hochskalierte, restaurierte und kolorierte Exporte enden nach 15 Sekunden, und Video- und GIF-Exporte tragen ein kleines Zeichen; Pro entfernt beides, und der Hersteller nennt das auf Start- und Preisseite (Einzelheiten unter „Kostenlose Version, Pro und Lizenz“).",
          "Windows: KI-Hochskalierung, Zeitlupe und flüssigere Bewegung brauchen eine Grafik mit Vulkan-Unterstützung; laut der [Windows-Seite](https://crispvideo.app/windows/) des Herstellers haben die meisten PCs ab 2016 sie, und er rät, zuerst die kostenlose Version zu testen.",
          "Mac: Das Hochskalieren dauert unter macOS 14 laut eigener Messung des Herstellers etwa 1,5-mal so lange wie unter macOS 15 oder neuer, und Max für Video braucht 48 GB Arbeitsspeicher (siehe „Voraussetzungen und Grenzen“).",
          "Nutzungsbedingungen und Ausgabe: Laut Bedingungen darf die Ausgabe nicht als Beweismittel dienen, und im eigenen Bandtest des Herstellers zeichnete das schnelle 2×-Modell bei 5 von 13 Clips buchstabenähnliche Formen; prüfen Sie Gesichter und Schrift deshalb in voller Größe (siehe „Was die KI falsch machen kann“).",
          "Alternativen: [Topaz Video](/de/power-local-llm/topaz-video-review) gibt es nur im Abo; [Vapourkit](/de/power-local-llm/vapourkit-review) ist kostenlos für Windows und Linux."
        ],
        note: "Gelesen am 29. Dezember 2026."
      },
      overview: {
        id: "what-is-crisp-video",
        title: "Was ist Crisp Video?",
        content: [
          "**Crisp Video ist eine Desktop-App, die alte oder niedrig aufgelöste Videos mit KI-Modellen, die auf Ihrem eigenen Rechner laufen, bis auf 4K restauriert, entrauscht und hochskaliert und anschließend auf einer Zeitleiste bearbeitet.** Auf dem Mac skaliert sie auch Fotos hoch. Die Seiten des Herstellers beschreiben Werkzeuge zum Schneiden, Stabilisieren, Verlangsamen, Komprimieren und Konvertieren von Clips.",
          "Entwickelt wird sie laut [Über-uns-Seite](https://crispvideo.app/about/) und [Nutzungsbedingungen](https://crispvideo.app/legal/terms/) des Herstellers von Matthew Kerrs Firma Kerr & Company LLC, einer Limited Liability Company in Grand Rapids, Michigan. Dieselbe Firma bringt [Outlier](/de/power-local-llm/outlier-review) heraus, eine lokale Chat-App."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: "**Beide Installer laden Sie von der Seite des Herstellers; die Windows-App gibt es auch im Microsoft Store.**",
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "macOS 14 oder neuer (Apple Silicon)",
            Angaben: "[Download für Mac](https://crispvideo.app/de/download/): .dmg, etwa 107 MB, laut Hersteller von Apple notarisiert"
          },
          {
            Punkt: "Windows 10 oder 11, 64 Bit",
            Angaben: "[Download für Windows](https://crispvideo.app/de/download/): .exe-Installer, laut Hersteller von Kerr & Company LLC signiert; auch im [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m); lädt bei der Einrichtung Microsofts WebView2 nach, falls der PC es nicht hat"
          },
          {
            Punkt: "Website",
            Angaben: "[crispvideo.app](https://crispvideo.app/de/)"
          },
          {
            Punkt: "Release-Dateien",
            Angaben: "[GitHub-Releases](https://github.com/mattkerr09/crisp-site/releases) hosten die Installer"
          },
          {
            Punkt: "Quellcode",
            Angaben: "Keiner gefunden; das GitHub-Repository enthält die Website und die Download-Dateien"
          },
          {
            Punkt: "Datenschutzerklärung",
            Angaben: "[Datenschutzerklärung von Crisp](https://crispvideo.app/de/datenschutz/): gilt für App und Website; die deutsche Fassung ist laut Hersteller eine Übersetzung, maßgeblich ist die englische"
          }
        ],
        note: "Version 1.0.2709 für Mac und Windows; GitHub zeigt die Installer als am 31. Dezember 2026 hochgeladen. Gelesen am 1. Januar 2027."
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen und Grenzen",
        content: "**Crisp braucht einen Apple-Silicon-Mac mit macOS 14 oder neuer oder einen 64-Bit-PC mit Windows 10 oder 11 und etwa 12 GB freien Speicherplatz.**",
        items: [
          "Mac: Apple Silicon (M1 oder neuer) und macOS 14 oder neuer. Ab macOS 15 nutzt das Hochskalieren Core ML; unter macOS 14 läuft eine andere Engine, die laut [Download-Seite](https://crispvideo.app/de/download/) des Herstellers etwa 1,5-mal so lange braucht.",
          "Windows: Windows 10 oder 11, 64 Bit. KI-Hochskalierung, Zeitlupe und flüssigere Bewegung brauchen eine Grafik mit Vulkan-Unterstützung; sonst erzeugt Crisp eine normale Hochskalierung und weist in der App darauf hin.",
          "Speicherplatz: etwa 12 GB frei, bei langen Videos mehr. Das Max-Paket ist ein einmaliger Download von etwa 4,6 GB.",
          "Arbeitsspeicher: Für die App selbst nennt der Hersteller keinen Wert. Photo Max braucht 16 GB oder mehr, Video Max 48 GB oder mehr; Video läuft laut Hersteller mit 64 GB entspannter.",
          "Max: nur Mac und Teil von Pro; die Windows-App hat kein Max. Auf einem M1 Ultra maß der Hersteller etwa 36 Sekunden pro Megapixel und rät, für fünf Sekunden 1080p mit etwa 3 Stunden zu rechnen.",
          "Tempo: Auf einem M1 Ultra brachte der Hersteller einen 40 Sekunden langen 1080p-Handyclip in 3 Minuten 26 Sekunden auf 4K (Crisp 1.0.1777, 2. November 2026) und sagt, ein MacBook Air brauche länger."
        ]
      },
      setup: {
        id: "setup",
        title: "So skalieren Sie ein Video mit Crisp hoch",
        content: [
          "**Die Reihenfolge folgt der [Support-Seite](https://crispvideo.app/support/) des Herstellers.**"
        ],
        numberedItems: [
          "Laden Sie den Installer für Mac oder Windows herunter und öffnen Sie Crisp.",
          "Ziehen Sie ein Video ins Fenster oder klicken Sie auf Import.",
          "Liegt der Clip nur unter Media, klicken Sie dort auf Add to timeline.",
          "Wählen Sie den Clip auf der Zeitleiste, dann unter Tools Enhance und Run.",
          "Wählen Sie Export, prüfen Sie das Format und klicken Sie auf Export video.",
          "Pro gekauft? Unlock Pro drücken, den per E-Mail erhaltenen Schlüssel eingeben und online auf Activate klicken."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen laut Hersteller",
        content: [
          "**Diese Funktionen beschreiben die Seiten des Herstellers.**"
        ],
        items: [
          "**Enhance** skaliert Video bis auf 4K hoch und entrauscht es; Crisp wählt ein Modell, oder Sie stellen Denoise selbst ein. Als normalen Hochskalierer nennt der Hersteller Real-ESRGAN.",
          "**Restore**-Optionen umfassen die Staubreparatur, die benachbarte Bilder vergleicht, um einen Fleck zu entfernen, der nur in einem Bild auftaucht, sowie eine Aufhellung bei wenig Licht, die vor dem Hochskalieren die Schatten anhebt.",
          "**Zeitlupe** (2-, 4- oder 8-fach) und **flüssigere Bewegung** fügen mit RIFE v4.6 Bilder ein; auf dem PC brauchen sie eine Grafik mit Vulkan-Unterstützung.",
          "**Zeitleiste und Auto-Montage:** Clips anordnen, schneiden und teilen und bis 4K exportieren; die Auto-Montage kann Höhepunkte auswählen oder zu Ihrer Musik schneiden.",
          "**Weitere Werkzeuge** der kostenlosen Version: Schneiden, Zuschneiden, Tempo, Beschriftungen, Konvertieren, Komprimieren, Stummschalten, Schleife und GIF-Export.",
          "**Fotos (nur Mac):** Hochskalieren einzelner Fotos in der kostenlosen Version ohne Zeichen; Photo Max erreicht 1080 Pixel an der kurzen Seite bei weniger als 32 GB Speicher, 1440 bei 32 GB und 2160 ab 64 GB.",
          "**Max (Mac, Pro):** eine langsame generative Wiederherstellung auf Basis von SeedVR2, die der Hersteller „für ein paar Sekunden, auf die es ankommt“ nennt.",
          "**Stapelverarbeitung (Pro):** reiht einen ganzen Ordner ein; die kostenlose Version verarbeitet eine Datei nach der anderen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Alte Camcorder-Dateien.** DV-, VOB-, MTS- oder MOD-Dateien öffnen und mit Enhance hochskalieren.",
          "**Zeitlupe.** 2-, 4- oder 8-fache Zeitlupe mit RIFE v4.6.",
          "**Schneller Schnitt.** Clips auf der Zeitleiste trimmen und teilen und bis 4K exportieren.",
          "**Highlight-Video.** Auto-Montage wählt Höhepunkte aus oder schneidet zu Ihrer Musik."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Kostenlose Version, Pro und Lizenz",
        content: "**Die kostenlose Version hat kein Konto und kein Zeitlimit, beendet aber mit KI verbesserte Exporte nach 15 Sekunden; Pro wird einmal bezahlt.**",
        items: [
          "**Kostenlos:** voller Editor und Vorschau; jeder Export in voller Länge, außer verbessertem Video (hochskaliert, restauriert oder koloriert), das pro Export nach 15 Sekunden endet; Video- und GIF-Exporte tragen ein kleines Zeichen „crispvideo.app“; Foto-Hochskalierungen auf dem Mac sind ohne Zeichen, jeweils ein Foto.",
          "**Pro:** verbesserte Exporte in voller Länge, kein Zeichen, Stapelverarbeitung und auf dem Mac Max. Das Limit gilt pro Export, nicht pro Tag; wer den Clip vor dem Verbessern kürzt, kann die 15 Sekunden laut Hersteller auf die Stelle legen, die ihm wichtig ist.",
          "**Preis:** bis 31. Januar einmalig 9,99 $, danach 29,99 $, laut Preisseite des Herstellers am 1. Januar 2027. Die Preise gelten in US-Dollar; an der Kasse sehen Sie Ihre Währung und eventuelle Steuern.",
          "**Lizenz:** Ein Schlüssel gilt für bis zu drei Computer gleichzeitig, Mac oder Windows, für private oder gewerbliche Arbeit. Jedes 1.x-Update ist enthalten, aber laut Nutzungsbedingungen verspricht der Hersteller keine kostenlosen Upgrades auf künftige Hauptversionen.",
          "**Rückerstattung:** 30 Tage, ohne Begründung, per E-Mail. Pro prüft seine Lizenz online etwa einmal pro Woche, und ein erstatteter Schlüssel schaltet Pro bei der nächsten Prüfung ab.",
          "**Zahlung:** Dodo Payments ist seit dem 20. August 2026 der Merchant of Record (der Verkäufer auf der Rechnung); frühere Käufe liefen über Polar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Hersteller verarbeitet Crisp Fotos und Videos auf Ihrem eigenen Rechner mit mitgelieferten Modellen, lädt sie nie hoch und enthält weder ein Analyse-SDK noch einen Absturzberichter.** Die [Datenschutzerklärung](https://crispvideo.app/de/datenschutz/) sagt, dass bei deaktiviertem Netzwerk alles außer Lizenzaktivierung, Update-Suche, Preisabfrage und dem optionalen Max-Download weiter funktioniert.",
          "Die Erklärung nennt diese Verbindungen: Lizenzaktivierung und wöchentliche Prüfung bei Pro, die den Lizenzschlüssel, eine Produktkennung und eine Gerätebezeichnung senden, nämlich den auf 64 Zeichen gekürzten Namen Ihres Computers; Update-Suche und -Downloads; auf dem Mac das optionale Max-Paket von Hugging Face, GitHub und PyPI; eine Preisabfrage bei einer Kopie ohne Pro; und bis zu sechs anonyme Zählungen, jede höchstens einmal pro Computer. Die Erklärung selbst weist darauf hin, dass Computernamen oft einen Personennamen enthalten.",
          "Unter Windows lädt der Installer Microsofts WebView2 nach, falls es fehlt, und WebView2, das das Fenster zeichnet, kann laut Erklärung von sich aus Microsoft kontaktieren."
        ],
        callouts: [
          {
            type: "note",
            text: "Das stammt aus dem Lesen der Erklärung des Herstellers, nicht aus der Überwachung des Netzwerkverkehrs."
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "Was die KI falsch machen kann",
        content: "**Die Modelle von Crisp ergänzen plausible Details, statt zurückzuholen, was die Kamera nicht erfasst hat, und der Hersteller sagt das selbst in seinen Nutzungsbedingungen.**",
        items: [
          "Nutzungsbedingungen, Abschnitt 4 (hier sinngemäß aus dem Englischen übersetzt): Die Modelle „rekonstruieren plausible Details, statt Informationen wiederherzustellen, die in der Quelle tatsächlich fehlen“, und die Ausgabe „darf nicht als Beweismittel, zur forensischen Identifizierung, für medizinische oder diagnostische Zwecke oder in einem Zusammenhang verwendet werden, in dem erfundene Details irreführen könnten“.",
          "Gesichter: Enhance, die Voreinstellung, hat kein Gesichtsmodell; ein winziges oder unscharfes Gesicht bleibt daher weich. Max rekonstruiert Details im ganzen Bild, auch bei Gesichtern, deshalb rät der Hersteller, Gesichter in voller Größe zu prüfen.",
          "Buchstaben: Max kann buchstabenähnliche Zeichen auf ein Schild oder Nummernschild zeichnen, und der Hersteller nennt Enhance dafür die sicherere Wahl. In seinem eigenen Test mit 13 Band- und Filmclips zeichnete das schnelle 2×-Modell bei fünf buchstabenähnliche Formen, das Modell „General detail“ bei keinem; deshalb nutzen 2×-Bandjobs standardmäßig das Detailmodell.",
          "Beurteilen: Der Hersteller empfiehlt, das Ergebnis auch abzuspielen und nicht nur anzuhalten, weil wechselnde Textur zwischen Bildern in einem Standbild übersehen werden kann."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen und Tests des Herstellers."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Bezahlen, bevor man eigenes Material probiert hat.** Der Hersteller rät, zuerst die kostenlose Version zu testen.",
          "**Einen Intel-Mac verwenden.** Crisp braucht Apple Silicon.",
          "**KI-Hochskalierung auf einem PC ohne Vulkan erwarten.** Dann gibt es nur eine normale Hochskalierung.",
          "**Das schnelle 2×-Modell für Schrift nutzen.** Schilder und Kennzeichen in voller Größe prüfen.",
          "**Nur ein Standbild beurteilen.** Spielen Sie das Ergebnis ab, wechselnde Texturen sieht man nur in Bewegung."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Topaz Video](/de/power-local-llm/topaz-video-review)",
            Plattformen: "macOS, Windows",
            "Preis / Lizenz": "Abo ab 299 $ im Jahr / proprietär",
            "Wichtigster Unterschied": "Lokales GPU-Rendering plus optionales Cloud-Rendering gegen Credits; mehr Modelle zur Auswahl"
          },
          {
            App: "[VideoProc Converter AI](/de/power-local-llm/videoproc-converter-ai-review)",
            Plattformen: "macOS, Windows",
            "Preis / Lizenz": "Bezahlt, einmalig oder jährlich / proprietär",
            "Wichtigster Unterschied": "Auf Konvertierung ausgerichtetes Werkzeug mit Hochskalierung und Stabilisierung; sein KI-Agent ruft einen von Ihnen eingerichteten LLM-Dienst auf"
          },
          {
            App: "[Vapourkit](/de/power-local-llm/vapourkit-review)",
            Plattformen: "Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0 (App)",
            "Wichtigster Unterschied": "Kein Mac-Build; die meisten mitgelieferten Modelle sind nicht kommerziell nutzbar"
          },
          {
            App: "[Waifu2x-Extension-GUI](/de/power-local-llm/waifu2x-extension-gui-review)",
            Plattformen: "Windows",
            "Preis / Lizenz": "Kostenlos für den privaten Gebrauch / eigene Lizenz",
            "Wichtigster Unterschied": "Skaliert Bilder, GIFs und Video mit mehreren Engines hoch; gewerbliche Nutzung erfordert Premium"
          }
        ],
        note: "Das sind verwandte Werkzeuge, keine identischen Produkte."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Welche Dateiformate öffnet und exportiert Crisp?",
            a: "Laut Hersteller öffnet es Video wie MP4, MOV, MKV, AVI, WebM, DV, VOB, MTS und M2TS und auf dem Mac Fotos wie JPG, PNG, HEIC und AVIF. Video-Exporte sind MP4, MOV oder MKV: H.265, H.264, AV1 oder ProRes auf dem Mac und standardmäßig H.264 unter Windows."
          },
          {
            q: "Kann es alte Camcorder- und Banddateien öffnen?",
            a: "Ja, als Dateien: Es öffnet DV, VOB, MOD, TOD, MTS und M2TS. Ein Film, der noch auf Band ist, muss laut Hersteller zuerst in eine Datei übertragen werden."
          },
          {
            q: "Verändert das Hochskalieren den Ton oder den Gleichlauf?",
            a: "Nein, sagt der Hersteller: Der Ton wird unverändert kopiert und nie zeitlich verschoben, auch wenn Sie Bilder für eine höhere Bildrate einfügen."
          },
          {
            q: "Wie übertrage ich meinen Pro-Schlüssel auf einen anderen Computer?",
            a: "Klicken Sie oben in Crisp auf „Pro ✓“ und drücken Sie „Release this Mac“ (unter Windows „Release this PC“). Ist ein Computer verloren oder defekt, schreiben Sie dem Hersteller eine E-Mail; er gibt den Platz frei."
          },
          {
            q: "Gibt es eine Handy-Version?",
            a: "Nein. Der Hersteller beschreibt Crisp als KI-Hochskalierer und Verbesserer für Mac und Windows, nicht für Handys, und sagt, die Crisp-Foto- und Video-App für Handys sei ein anderes Produkt eines anderen Unternehmens."
          },
          {
            q: "In welcher Sprache ist die App?",
            a: "Auf Englisch. Die Seiten des Herstellers auf Deutsch, Spanisch, brasilianischem Portugiesisch und Japanisch erklären die App in diesen Sprachen, die App selbst ist laut Hersteller aber englisch; auf Französisch, Chinesisch, Arabisch oder Koreanisch hat PromptQuorum keine Herstellerseiten gefunden."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Crisp Video ist eine kürzlich aktualisierte Einmalkauf-Lösung, um Video auf Ihrem eigenen Mac oder Windows-PC hochzuskalieren und zu restaurieren, ohne Konto und laut Hersteller ohne Upload. Die kostenlose Version lässt Sie Ihr eigenes Material ausprobieren, aber KI-Exporte enden nach 15 Sekunden, testen Sie also den Clip, auf den es ankommt. Prüfen Sie vor dem Einsatz, ob Sie Apple Silicon oder eine Grafik mit Vulkan-Unterstützung haben, und bedenken Sie, dass die eigenen Nutzungsbedingungen des Herstellers die Ausgabe als Beweismittel ausschließen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "Crisp-Video-Seiten [Startseite](https://crispvideo.app/de/), [Preise](https://crispvideo.app/pricing/), [Kostenlos oder Pro](https://crispvideo.app/de/kostenlos-oder-pro/), [Fakten](https://crispvideo.app/facts/), [Download](https://crispvideo.app/de/download/), [Windows](https://crispvideo.app/windows/), [Support](https://crispvideo.app/support/) und [Über uns](https://crispvideo.app/about/), gelesen am 29. Dezember 2026.",
          "[Datenschutzerklärung](https://crispvideo.app/de/datenschutz/), [Nutzungsbedingungen](https://crispvideo.app/legal/terms/) und [Rückerstattungsrichtlinie](https://crispvideo.app/legal/refunds/), gelesen am 29. Dezember 2026.",
          "Modellhinweise und Ratgeber des Herstellers: [Real-ESRGAN x4v3 und WDN](https://crispvideo.app/learn/realesr-general-x4v3/), [RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/), der [Topaz-Vergleich](https://crispvideo.app/vs/topaz-alternative-mac/) und der [Mac-Ratgeber für Video-Verbesserer](https://crispvideo.app/best/ai-video-enhancer-mac/), gelesen am 29. Dezember 2026.",
          "[GitHub-Release-Dateien](https://github.com/mattkerr09/crisp-site/releases/tag/v1): Upload-Daten der Installer, am 1. Januar 2027 über die GitHub-API gelesen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Topaz Video Review](/de/power-local-llm/topaz-video-review) — Abo-Video-Hochskalierer mit optionalem Cloud-Rendering.",
          "[VideoProc Converter AI Review](/de/power-local-llm/videoproc-converter-ai-review) — Konverter mit KI-Hochskalierung für Windows und Mac.",
          "[Vapourkit Review](/de/power-local-llm/vapourkit-review) — kostenloser GPL-3.0-Video-Hochskalierer für Windows und Linux.",
          "[Outlier Review](/de/power-local-llm/outlier-review) — lokale Chat-App vom selben Hersteller.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "Avis Crisp Video : upscaler vidéo IA local pour Mac et PC",
    seoTitle: "Avis Crisp Video : upscaler vidéo IA local pour Mac et PC",
    intro: "Crisp Video est une application pour Mac et Windows, éditée par Kerr & Company LLC, qui agrandit jusqu’en 4K, débruite et restaure des vidéos avec des modèles d’IA tournant sur votre propre ordinateur, et qui permet aussi de monter des clips sur une timeline. Selon la [page des tarifs](https://crispvideo.app/pricing/) de l’éditeur, Pro coûte 9,99 $ une fois jusqu’au 31 janvier, puis 29,99 $ (lu le 1er janvier 2027) ; la version gratuite exporte les vidéos améliorées par IA jusqu’à 15 secondes par export avec une petite marque, et Pro supprime les deux. Sous Windows, l’agrandisseur IA utilise une carte graphique compatible Vulkan, d’après la [page Windows](https://crispvideo.app/windows/) de l’éditeur ; les autres PC reçoivent un agrandissement ordinaire, sans IA. Les installateurs les plus récents sont en version 1.0.2709, mis en ligne sur GitHub le 31 décembre 2026.",
    metaDescription: "Avis sur Crisp Video : agrandisseur vidéo IA local pour Mac et Windows. Restaure jusqu’en 4K, monte sur une timeline ; Pro s’achète une seule fois.",
    twitterDescription: "Crisp Video restaure et agrandit vos anciennes vidéos jusqu’en 4K sur votre Mac ou PC et les monte sur une timeline. Pro se paie une fois.",
    audience: "Pour les personnes qui ont de vieilles vidéos en basse résolution, veulent un agrandisseur hors ligne et doivent d’abord vérifier la limite gratuite, le matériel et le prix.",
    readTime: "7 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Crisp Video",
    targetKeywords: [
      "avis crisp video",
      "crisp video test",
      "crisp video upscaler",
      "crispvideo.app",
      "agrandir vidéo ia hors ligne",
      "upscaler vidéo mac windows paiement unique",
      "alternative topaz video achat unique"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**Crisp Video agrandit jusqu’en 4K, débruite et restaure des vidéos avec des modèles d’IA qui tournent en local sur votre propre Mac ou PC Windows, et Pro est un achat unique.** **La version gratuite exporte les vidéos améliorées jusqu’à 15 secondes, et sous Windows l’agrandisseur IA utilise une carte graphique compatible Vulkan.**",
    quickAnswerTop: {
      fr: {
        question: "Crisp Video fonctionnera-t-il sur mon ordinateur ?",
        answer: "Sur Mac, uniquement avec une puce Apple Silicon (M1 ou plus récent) et macOS 14 ou plus ; sous Windows, avec Windows 10 ou 11 en 64 bits, et dans les deux cas environ 12 GB d’espace disque libre. Les Mac Intel ne sont pas pris en charge.",
        bullets: [
          "Version gratuite sans compte, selon l’éditeur.",
          "Montage sur timeline ; photos uniquement sur Mac.",
          "Pro est un achat unique avec 30 jours de remboursement.",
          "Fonctionne hors ligne selon l’éditeur ; exceptions sous « Circulation des données et confidentialité »."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Crisp Video",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Crisp Video ?",
        anchor: "what-is-crisp-video"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration et limites",
        anchor: "requirements"
      },
      {
        label: "Agrandir une vidéo avec Crisp",
        anchor: "setup"
      },
      {
        label: "Fonctions décrites par l’éditeur",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Version gratuite, Pro et licence",
        anchor: "pricing"
      },
      {
        label: "Circulation des données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Ce que l’IA peut mal faire",
        anchor: "output-limits"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Video est une application de bureau pour Mac et Windows qui agrandit jusqu’en 4K, débruite et restaure de vieilles vidéos avec des modèles d’IA tournant sur votre propre ordinateur, et qui permet aussi de monter des clips sur une timeline."
          },
          {
            type: "plain-terms",
            text: "Vous glissez un clip ancien ou en basse résolution dans l’application, et Crisp en produit sur votre propre ordinateur une copie plus grande et plus nette, au lieu de l’envoyer à un site web."
          }
        ],
        items: [
          "Version : 1.0.2709, mise en ligne sur GitHub le 31 décembre 2026.",
          "Modèles : Real-ESRGAN pour l’agrandissement ordinaire, RIFE v4.6 pour le ralenti et les mouvements plus fluides, et un pack optionnel SeedVR2 appelé Max, réservé au Mac et inclus dans Pro.",
          "Licence : code fermé, avec des composants open source inclus ; aucun code source de l’application n’a été trouvé.",
          "Données : selon l’éditeur, vos médias ne quittent jamais votre ordinateur ; il énumère six types d’accès réseau, des vérifications de licence à un téléchargement Max facultatif."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur les pages web, les conditions d’utilisation et la politique de confidentialité de l’éditeur, ainsi que sur les dates de publication de GitHub, lues le 29 décembre 2026. PromptQuorum n’a ni installé ni lancé Crisp, ni regardé ses résultats."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Crisp Video",
        content: "**Vérifiez d’abord quatre points : la limite de 15 secondes de la version gratuite, votre pilote graphique sous Windows, la mémoire que demande Max sur Mac, et l’avertissement des conditions d’utilisation sur les détails inventés.**",
        items: [
          "Version gratuite : les exports agrandis, restaurés ou colorisés s’arrêtent à 15 secondes et les exports vidéo et GIF portent une petite marque ; Pro supprime les deux, et l’éditeur l’indique sur sa page d’accueil et sa page des tarifs (détails sous « Version gratuite, Pro et licence »).",
          "Windows : l’agrandissement par IA, le ralenti et les mouvements plus fluides exigent une carte graphique compatible Vulkan ; d’après la [page Windows](https://crispvideo.app/windows/) de l’éditeur, la plupart des PC depuis 2016 en ont une, et il conseille d’essayer d’abord la version gratuite.",
          "Mac : sous macOS 14, l’agrandissement prend environ 1,5 fois plus de temps que sous macOS 15 ou plus selon la mesure de l’éditeur, et Max pour la vidéo demande 48 GB de mémoire (voir « Configuration et limites »).",
          "Conditions et résultat : les conditions d’utilisation excluent l’usage du résultat comme preuve, et dans son propre test sur bandes, le modèle rapide 2× de l’éditeur a dessiné des formes de type lettres sur 5 clips sur 13 ; vérifiez donc visages et textes en taille réelle (voir « Ce que l’IA peut mal faire »).",
          "Alternatives : [Topaz Video](/fr/power-local-llm/topaz-video-review) n’existe qu’en abonnement ; [Vapourkit](/fr/power-local-llm/vapourkit-review) est gratuit sur Windows et Linux."
        ],
        note: "Lu le 29 décembre 2026."
      },
      overview: {
        id: "what-is-crisp-video",
        title: "Qu’est-ce que Crisp Video ?",
        content: [
          "**Crisp Video est une application de bureau qui restaure, débruite et agrandit jusqu’en 4K des vidéos anciennes ou en basse résolution avec des modèles d’IA tournant sur votre propre ordinateur, puis les monte sur une timeline.** Sur Mac, elle agrandit aussi les photos. Les pages de l’éditeur décrivent des outils pour couper, stabiliser, ralentir, compresser et convertir des clips.",
          "Selon la [page À propos](https://crispvideo.app/about/) et les [conditions d’utilisation](https://crispvideo.app/legal/terms/) de l’éditeur, elle est développée par Kerr & Company LLC, société à responsabilité limitée de Grand Rapids (Michigan) dirigée par Matthew Kerr. La même société publie [Outlier](/fr/power-local-llm/outlier-review), une application de chat locale."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: "**Vous téléchargez les deux installateurs depuis le site de l’éditeur ; l’application Windows existe aussi sur le Microsoft Store.**",
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "macOS 14 ou plus (Apple Silicon)",
            "Détails": "[Téléchargement Mac](https://crispvideo.app/download/) : .dmg d’environ 107 MB, notarisé par Apple selon l’éditeur"
          },
          {
            "Élément": "Windows 10 ou 11, 64 bits",
            "Détails": "[Téléchargement Windows](https://crispvideo.app/download/) : installateur .exe, signé par Kerr & Company LLC selon l’éditeur ; aussi sur le [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m) ; télécharge WebView2 de Microsoft à l’installation si le PC ne l’a pas"
          },
          {
            "Élément": "Site web",
            "Détails": "[crispvideo.app](https://crispvideo.app/)"
          },
          {
            "Élément": "Fichiers de version",
            "Détails": "Les [versions GitHub](https://github.com/mattkerr09/crisp-site/releases) hébergent les installateurs"
          },
          {
            "Élément": "Code source",
            "Détails": "Aucun trouvé ; le dépôt GitHub contient le site web et les fichiers de téléchargement"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[Politique de confidentialité de Crisp](https://crispvideo.app/legal/privacy/) : couvre l’application et le site"
          }
        ],
        note: "Version 1.0.2709 pour Mac et Windows ; GitHub indique une mise en ligne le 31 décembre 2026. Consulté le 1er janvier 2027."
      },
      requirements: {
        id: "requirements",
        title: "Configuration et limites",
        content: "**Crisp exige un Mac Apple Silicon sous macOS 14 ou plus, ou un PC 64 bits sous Windows 10 ou 11, avec environ 12 GB d’espace disque libre.**",
        items: [
          "Mac : Apple Silicon (M1 ou plus récent) et macOS 14 ou plus. À partir de macOS 15, l’agrandissement utilise Core ML ; sous macOS 14, un autre moteur tourne et prend environ 1,5 fois plus de temps, selon la [page de téléchargement](https://crispvideo.app/download/) de l’éditeur.",
          "Windows : Windows 10 ou 11, 64 bits. L’agrandissement par IA, le ralenti et les mouvements plus fluides exigent une carte graphique compatible Vulkan ; sinon Crisp produit un agrandissement ordinaire et l’indique dans l’application.",
          "Espace disque : environ 12 GB libres, davantage pour les longues vidéos. Le pack Max est un téléchargement unique d’environ 4,6 GB.",
          "Mémoire : l’éditeur ne donne aucun chiffre pour l’application elle-même. Photo Max demande 16 GB ou plus, Video Max 48 GB ou plus ; la vidéo est plus à l’aise avec 64 GB, selon l’éditeur.",
          "Max : réservé au Mac et inclus dans Pro ; l’application Windows n’a pas Max. Sur un M1 Ultra, l’éditeur a mesuré environ 36 secondes par mégapixel et conseille de compter environ 3 heures pour cinq secondes de 1080p.",
          "Vitesse : sur un M1 Ultra, l’éditeur a converti en 4K un clip de téléphone de 40 secondes en 1080p en 3 minutes 26 secondes (Crisp 1.0.1777, 2 novembre 2026) et dit qu’un MacBook Air est plus lent."
        ]
      },
      setup: {
        id: "setup",
        title: "Agrandir une vidéo avec Crisp",
        content: [
          "**L’ordre suit la [page d’assistance](https://crispvideo.app/support/) de l’éditeur.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur Mac ou Windows et ouvrez Crisp.",
          "Déposez une vidéo sur la fenêtre ou cliquez sur Import.",
          "Si le clip n’est que dans Media, cliquez sur Add to timeline.",
          "Sélectionnez le clip sur la timeline, choisissez Enhance dans Tools, puis Run.",
          "Choisissez Export, vérifiez le format et cliquez sur Export video.",
          "Pro acheté ? Cliquez sur Unlock Pro, saisissez la clé reçue par e-mail et activez-la en ligne."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions décrites par l’éditeur",
        content: [
          "**Voici les fonctions décrites sur les pages de l’éditeur.**"
        ],
        items: [
          "**Enhance** agrandit la vidéo jusqu’en 4K et la débruite ; Crisp choisit un modèle, ou vous réglez Denoise vous-même. L’éditeur nomme Real-ESRGAN comme agrandisseur ordinaire.",
          "Les options **Restore** comprennent la réparation des poussières, qui compare les images voisines pour effacer une tache présente sur une seule image, et un éclaircissement en basse lumière qui relève les ombres avant l’agrandissement.",
          "Le **ralenti** (2×, 4× ou 8×) et les **mouvements plus fluides** insèrent des images avec RIFE v4.6 ; sur PC, ils exigent une carte graphique compatible Vulkan.",
          "**Timeline et Auto-Montage :** organiser, couper et diviser des clips et exporter jusqu’en 4K ; l’Auto-Montage peut choisir les moments forts ou monter sur votre musique.",
          "**Autres outils** de la version gratuite : couper, recadrer, vitesse, légendes, convertir, compresser, couper le son, boucle et export GIF.",
          "**Photos (Mac seulement) :** agrandissement de photos une à une dans la version gratuite, sans marque ; Photo Max atteint 1080 pixels sur le petit côté sous 32 GB de mémoire, 1440 à 32 GB et 2160 à partir de 64 GB.",
          "**Max (Mac, Pro) :** une restauration générative lente fondée sur SeedVR2, que l’éditeur décrit comme « pour les quelques secondes qui comptent ».",
          "**Traitement par lots (Pro) :** met en file un dossier entier ; la version gratuite traite un fichier à la fois."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Vieux fichiers de caméscope.** Ouvrez des fichiers DV, VOB, MTS ou MOD et lancez Enhance.",
          "**Ralenti.** Ralenti 2, 4 ou 8 fois avec RIFE v4.6.",
          "**Montage rapide.** Découpez les clips sur la timeline et exportez jusqu’en 4K.",
          "**Résumé.** Auto-Montage choisit les moments forts ou coupe sur votre musique."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Version gratuite, Pro et licence",
        content: "**La version gratuite n’a ni compte ni limite de durée, mais arrête les exports améliorés par IA à 15 secondes ; Pro se paie une fois.**",
        items: [
          "**Gratuit :** éditeur et aperçu complets ; chaque export de durée complète, sauf la vidéo améliorée (agrandie, restaurée ou colorisée), qui s’arrête à 15 secondes par export ; les exports vidéo et GIF portent une petite marque « crispvideo.app » ; les agrandissements de photos sur Mac sont sans marque, une photo à la fois.",
          "**Pro :** exports améliorés de durée complète, sans marque, traitement par lots et, sur Mac, Max. La limite s’applique par export, pas par jour ; en raccourcissant le clip avant l’amélioration, vous pouvez, selon l’éditeur, placer les 15 secondes sur le passage qui compte.",
          "**Prix :** 9,99 $ une fois jusqu’au 31 janvier, puis 29,99 $, d’après la page des tarifs le 1er janvier 2027. Les prix sont en dollars US ; au paiement s’affichent votre devise et les taxes éventuelles.",
          "**Licence :** une clé fonctionne sur trois ordinateurs au plus à la fois, Mac ou Windows, pour un usage personnel ou professionnel. Toute mise à jour 1.x est incluse, mais selon les conditions d’utilisation l’éditeur ne promet pas de mises à niveau gratuites vers les futures versions majeures.",
          "**Remboursement :** 30 jours, sans justification, par e-mail. Pro vérifie sa licence en ligne environ une fois par semaine, et une clé remboursée désactive Pro à la vérification suivante.",
          "**Paiement :** Dodo Payments est le marchand officiel (le vendeur sur la facture) depuis le 20 août 2026 ; les achats antérieurs passaient par Polar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Circulation des données et confidentialité",
        content: [
          "**Selon l’éditeur, Crisp traite les photos et les vidéos sur votre propre ordinateur avec des modèles fournis, ne les envoie jamais en ligne et ne contient ni SDK d’analyse ni outil de rapport de plantage.** La [politique de confidentialité](https://crispvideo.app/legal/privacy/) indique que, réseau désactivé, tout fonctionne sauf l’activation de la licence, la recherche de mises à jour, la consultation du prix et le téléchargement facultatif de Max.",
          "Elle énumère ces connexions : activation de la licence et vérification hebdomadaire de Pro, qui envoient la clé de licence, un identifiant de produit et un nom d’appareil, c’est-à-dire le nom de votre ordinateur tronqué à 64 caractères ; recherche et téléchargement des mises à jour ; sur Mac, le pack Max facultatif depuis Hugging Face, GitHub et PyPI ; une consultation du prix sur une copie sans Pro ; et jusqu’à six comptages anonymes, chacun au plus une fois par ordinateur. La politique elle-même précise que les noms d’ordinateur contiennent souvent un nom de personne.",
          "Sous Windows, l’installateur télécharge WebView2 de Microsoft s’il manque, et WebView2, qui dessine la fenêtre, peut contacter Microsoft de lui-même, selon la politique."
        ],
        callouts: [
          {
            type: "note",
            text: "Ces informations viennent de la lecture de la politique de l’éditeur, pas d’une surveillance du trafic réseau."
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "Ce que l’IA peut mal faire",
        content: "**Les modèles de Crisp ajoutent des détails plausibles au lieu de récupérer ce que la caméra n’a pas capturé, et l’éditeur le dit lui-même dans ses conditions d’utilisation.**",
        items: [
          "Conditions d’utilisation, section 4 (traduit ici du sens depuis l’anglais) : les modèles « reconstruisent des détails plausibles plutôt que de récupérer l’information réellement absente de la source », et le résultat « ne doit pas servir de preuve, d’identification judiciaire, à des fins médicales ou diagnostiques, ni dans un contexte où des détails inventés pourraient induire en erreur ».",
          "Visages : Enhance, le réglage par défaut, n’a pas de modèle de visage ; un visage minuscule ou flou reste donc doux. Max reconstruit les détails dans toute l’image, visages compris, c’est pourquoi l’éditeur conseille de vérifier les visages en taille réelle.",
          "Lettres : Max peut dessiner des caractères de type lettres sur un panneau ou une plaque, et l’éditeur présente Enhance comme le choix plus sûr. Dans son propre test sur 13 clips de bandes et de films, le modèle rapide 2× a dessiné des formes de type lettres sur cinq, le modèle « General detail » sur aucun ; les travaux sur bandes en 2× utilisent donc par défaut le modèle de détail.",
          "Évaluer : l’éditeur recommande de lire le résultat et pas seulement de le mettre en pause, car une texture qui change d’une image à l’autre peut échapper à une image fixe."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des affirmations et des tests de l’éditeur."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Payer avant d’essayer vos propres images.** L’éditeur conseille d’essayer d’abord la version gratuite.",
          "**Utiliser un Mac Intel.** Crisp exige Apple silicon.",
          "**Attendre l’IA sur un PC sans Vulkan.** Crisp fait alors un agrandissement standard.",
          "**Utiliser le modèle 2× rapide sur du texte.** Vérifiez panneaux et plaques en taille réelle.",
          "**Juger sur une image fixe.** Lisez la vidéo : les textures changeantes ne se voient qu’en mouvement."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Topaz Video](/fr/power-local-llm/topaz-video-review)",
            Plateformes: "macOS, Windows",
            "Prix / licence": "Abonnement dès 299 $ par an / propriétaire",
            "Différence principale": "Rendu local sur GPU plus rendu cloud facultatif contre des crédits ; plus de modèles au choix"
          },
          {
            Application: "[VideoProc Converter AI](/fr/power-local-llm/videoproc-converter-ai-review)",
            Plateformes: "macOS, Windows",
            "Prix / licence": "Payant, achat unique ou annuel / propriétaire",
            "Différence principale": "Outil axé sur la conversion, avec agrandissement et stabilisation ; son agent IA appelle un service LLM que vous configurez"
          },
          {
            Application: "[Vapourkit](/fr/power-local-llm/vapourkit-review)",
            Plateformes: "Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0 (application)",
            "Différence principale": "Pas de version Mac ; la plupart des modèles fournis ne sont pas utilisables commercialement"
          },
          {
            Application: "[Waifu2x-Extension-GUI](/fr/power-local-llm/waifu2x-extension-gui-review)",
            Plateformes: "Windows",
            "Prix / licence": "Gratuit en usage personnel / licence propre",
            "Différence principale": "Agrandit images, GIF et vidéo avec plusieurs moteurs ; l’usage commercial exige Premium"
          }
        ],
        note: "Ce sont des outils voisins, pas des produits identiques."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quels formats de fichier Crisp ouvre-t-il et exporte-t-il ?",
            a: "Selon l’éditeur, il ouvre des vidéos comme MP4, MOV, MKV, AVI, WebM, DV, VOB, MTS et M2TS et, sur Mac, des photos comme JPG, PNG, HEIC et AVIF. Les exports vidéo sont en MP4, MOV ou MKV : H.265, H.264, AV1 ou ProRes sur Mac, et H.264 par défaut sous Windows."
          },
          {
            q: "Peut-il ouvrir de vieux fichiers de caméscope et de bandes ?",
            a: "Oui, en tant que fichiers : il ouvre DV, VOB, MOD, TOD, MTS et M2TS. Un film encore sur bande doit d’abord être transféré dans un fichier, selon l’éditeur."
          },
          {
            q: "L’agrandissement modifie-t-il le son ou la synchronisation ?",
            a: "Non, selon l’éditeur : le son est copié tel quel et jamais décalé dans le temps, même si vous ajoutez des images pour une cadence plus élevée."
          },
          {
            q: "Comment transférer ma clé Pro sur un autre ordinateur ?",
            a: "Cliquez sur « Pro ✓ » en haut de Crisp et appuyez sur « Release this Mac » (« Release this PC » sous Windows). Si un ordinateur est perdu ou en panne, écrivez à l’éditeur par e-mail ; il libère la place."
          },
          {
            q: "Existe-t-il une version pour téléphone ?",
            a: "Non. L’éditeur décrit Crisp comme un agrandisseur et amélioreur IA pour Mac et Windows, pas pour téléphones, et précise que l’application de photo et vidéo Crisp pour téléphones est un autre produit d’une autre société."
          },
          {
            q: "Dans quelle langue est l’application ?",
            a: "En anglais. Les pages de l’éditeur en allemand, espagnol, portugais brésilien et japonais expliquent l’application dans ces langues, mais l’application elle-même est en anglais selon l’éditeur ; PromptQuorum n’a trouvé aucune page de l’éditeur en français, chinois, arabe ou coréen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Crisp Video est une solution récemment mise à jour, en achat unique, pour agrandir et restaurer des vidéos sur votre propre Mac ou PC Windows, sans compte et, selon l’éditeur, sans envoi en ligne. La version gratuite vous laisse essayer vos propres images, mais les exports IA s’arrêtent à 15 secondes : testez donc le clip qui compte. Avant de l’utiliser, vérifiez que vous avez Apple Silicon ou une carte graphique compatible Vulkan, et gardez à l’esprit que les conditions d’utilisation de l’éditeur excluent le résultat comme preuve."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "Pages Crisp Video : [accueil](https://crispvideo.app/), [tarifs](https://crispvideo.app/pricing/), [gratuit ou Pro](https://crispvideo.app/free-vs-pro/), [faits](https://crispvideo.app/facts/), [téléchargement](https://crispvideo.app/download/), [Windows](https://crispvideo.app/windows/), [assistance](https://crispvideo.app/support/) et [À propos](https://crispvideo.app/about/), lues le 29 décembre 2026.",
          "[Politique de confidentialité](https://crispvideo.app/legal/privacy/), [conditions d’utilisation](https://crispvideo.app/legal/terms/) et [politique de remboursement](https://crispvideo.app/legal/refunds/), lues le 29 décembre 2026.",
          "Notes sur les modèles et guides de l’éditeur : [Real-ESRGAN x4v3 et WDN](https://crispvideo.app/learn/realesr-general-x4v3/), [RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/), la [comparaison avec Topaz](https://crispvideo.app/vs/topaz-alternative-mac/) et le [guide Mac des améliorateurs vidéo](https://crispvideo.app/best/ai-video-enhancer-mac/), lus le 29 décembre 2026.",
          "[Fichiers de version GitHub](https://github.com/mattkerr09/crisp-site/releases/tag/v1) : dates de mise en ligne des installateurs, lues via l’API GitHub le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Topaz Video](/fr/power-local-llm/topaz-video-review) — agrandisseur vidéo par abonnement avec rendu cloud facultatif.",
          "[Avis VideoProc Converter AI](/fr/power-local-llm/videoproc-converter-ai-review) — convertisseur avec agrandissement IA pour Windows et Mac.",
          "[Avis Vapourkit](/fr/power-local-llm/vapourkit-review) — agrandisseur vidéo gratuit sous GPL-3.0 pour Windows et Linux.",
          "[Avis Outlier](/fr/power-local-llm/outlier-review) — application de chat locale du même éditeur.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "Crisp Video: ampliador de vídeo con IA local para Mac y PC",
    seoTitle: "Crisp Video: ampliador de vídeo con IA local para Mac y PC",
    intro: "Crisp Video es una aplicación para Mac y Windows, del fabricante Kerr & Company LLC, que amplía hasta 4K, elimina el ruido y restaura vídeos con modelos de IA que se ejecutan en tu propio ordenador, y que además permite montar clips en una línea de tiempo. Según la [página de precios](https://crispvideo.app/pricing/) del fabricante, Pro cuesta 9,99 $ una sola vez hasta el 31 de enero y 29,99 $ después (leído el 1 de enero de 2027); la copia gratuita exporta vídeo mejorado con IA hasta 15 segundos por exportación con una pequeña marca, y Pro elimina ambas cosas. En Windows, el ampliador con IA usa una tarjeta gráfica compatible con Vulkan, según la [página de Windows](https://crispvideo.app/windows/) del fabricante; los demás PC reciben una ampliación normal, sin IA. Los instaladores más recientes son la versión 1.0.2709, subidos a GitHub el 31 de diciembre de 2026.",
    metaDescription: "Reseña de Crisp Video: ampliador de vídeo con IA local para Mac y Windows. Restaura hasta 4K y edita en línea de tiempo; Pro se paga una vez.",
    twitterDescription: "Crisp Video restaura y amplía vídeos antiguos hasta 4K en tu Mac o PC y edita clips en una línea de tiempo. Pro se paga una vez.",
    audience: "Para quienes tienen vídeos antiguos o de baja resolución, buscan un ampliador sin conexión y quieren revisar antes el límite gratuito, el hardware y el precio.",
    readTime: "7 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Crisp Video",
    targetKeywords: [
      "crisp video reseña",
      "crisp video opiniones",
      "crisp video upscaler",
      "crispvideo.app",
      "ampliar vídeo con ia sin conexión",
      "upscaler de vídeo mac windows pago único",
      "alternativa a topaz video sin suscripción"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**Crisp Video amplía hasta 4K, elimina el ruido y restaura vídeos con modelos de IA que se ejecutan en local en tu propio Mac o PC con Windows, y Pro es una compra única.** **La versión gratuita exporta vídeo mejorado hasta 15 segundos, y en Windows el ampliador con IA usa una tarjeta gráfica compatible con Vulkan.**",
    quickAnswerTop: {
      es: {
        question: "¿Funcionará Crisp Video en mi ordenador?",
        answer: "En Mac, solo con Apple Silicon (M1 o posterior) y macOS 14 o posterior; en Windows, con Windows 10 u 11 de 64 bits, y en ambos casos con unos 12 GB de espacio libre en disco. Los Mac con Intel no son compatibles.",
        bullets: [
          "Versión gratuita sin cuenta, según el fabricante.",
          "Edita en una línea de tiempo; las fotos solo en Mac.",
          "Pro es una compra única con 30 días para pedir el reembolso.",
          "Funciona sin conexión según el fabricante; excepciones en «Flujo de datos y privacidad»."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Crisp Video",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Crisp Video?",
        anchor: "what-is-crisp-video"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos y límites",
        anchor: "requirements"
      },
      {
        label: "Cómo ampliar un vídeo con Crisp",
        anchor: "setup"
      },
      {
        label: "Funciones que describe el fabricante",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Versión gratuita, Pro y licencia",
        anchor: "pricing"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Lo que la IA puede hacer mal",
        anchor: "output-limits"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Video es una aplicación de escritorio para Mac y Windows que amplía hasta 4K, elimina el ruido y restaura vídeos antiguos con modelos de IA que se ejecutan en tu propio ordenador, y que además permite montar clips en una línea de tiempo."
          },
          {
            type: "plain-terms",
            text: "Arrastras un clip antiguo o de baja resolución a la aplicación y Crisp crea en tu propio ordenador una copia más grande y más limpia, en lugar de enviarlo a una página web."
          }
        ],
        items: [
          "Versión: 1.0.2709, subida a GitHub el 31 de diciembre de 2026.",
          "Modelos: Real-ESRGAN para la ampliación normal, RIFE v4.6 para la cámara lenta y el movimiento más fluido, y un paquete opcional con SeedVR2 llamado Max, solo para Mac e incluido en Pro.",
          "Licencia: código cerrado, con componentes de código abierto incluidos; no se encontró el código fuente de la aplicación.",
          "Datos: según el fabricante, tus archivos nunca salen de tu ordenador; enumera seis tipos de acceso a la red, desde comprobaciones de licencia hasta una descarga opcional de Max."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en las páginas web, las condiciones de uso y la política de privacidad del fabricante y en las fechas de publicación de GitHub, leídas el 29 de diciembre de 2026. PromptQuorum no instaló ni ejecutó Crisp ni vio sus resultados."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Crisp Video",
        content: "**Revisa primero cuatro cosas: el límite de 15 segundos de la versión gratuita, tu controlador gráfico en Windows, la memoria que pide Max en Mac y la advertencia de las condiciones de uso sobre detalles inventados.**",
        items: [
          "Versión gratuita: las exportaciones ampliadas, restauradas o coloreadas acaban a los 15 segundos y las de vídeo y GIF llevan una marca pequeña; Pro elimina ambas cosas, y el fabricante lo indica en su página de inicio y en la de precios (detalles en «Versión gratuita, Pro y licencia»).",
          "Windows: la ampliación con IA, la cámara lenta y el movimiento más fluido necesitan una tarjeta gráfica compatible con Vulkan; según la [página de Windows](https://crispvideo.app/windows/) del fabricante, la mayoría de los PC desde 2016 la tienen, y recomienda probar primero la versión gratuita.",
          "Mac: en macOS 14 la ampliación tarda aproximadamente 1,5 veces más que en macOS 15 o posterior, según la medición del propio fabricante, y Max para vídeo pide 48 GB de memoria (ver «Requisitos y límites»).",
          "Condiciones y resultado: las condiciones de uso excluyen el uso del resultado como prueba, y en su propio test con cintas el modelo rápido 2× del fabricante dibujó formas parecidas a letras en 5 de 13 clips; revisa por tanto caras y textos a tamaño completo (ver «Lo que la IA puede hacer mal»).",
          "Alternativas: [Topaz Video](/es/power-local-llm/topaz-video-review) solo se ofrece por suscripción; [Vapourkit](/es/power-local-llm/vapourkit-review) es gratuito para Windows y Linux."
        ],
        note: "Consultado el 29 de diciembre de 2026."
      },
      overview: {
        id: "what-is-crisp-video",
        title: "¿Qué es Crisp Video?",
        content: [
          "**Crisp Video es una aplicación de escritorio que restaura, elimina el ruido y amplía hasta 4K vídeos antiguos o de baja resolución con modelos de IA que se ejecutan en tu propio ordenador, y luego los edita en una línea de tiempo.** En Mac también amplía fotos. Las páginas del fabricante describen herramientas para cortar, estabilizar, ralentizar, comprimir y convertir clips.",
          "Según la [página Acerca de](https://crispvideo.app/about/) y las [condiciones de uso](https://crispvideo.app/legal/terms/) del fabricante, la desarrolla Kerr & Company LLC, una sociedad de responsabilidad limitada de Grand Rapids (Míchigan) dirigida por Matthew Kerr. La misma empresa publica [Outlier](/es/power-local-llm/outlier-review), una aplicación de chat local."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: "**Descargas los dos instaladores desde el sitio del fabricante; la aplicación de Windows también está en Microsoft Store.**",
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "macOS 14 o posterior (Apple Silicon)",
            Detalles: "[Descarga para Mac](https://crispvideo.app/es/descargar/): .dmg de unos 107 MB, notarizado por Apple según el fabricante"
          },
          {
            Elemento: "Windows 10 u 11, 64 bits",
            Detalles: "[Descarga para Windows](https://crispvideo.app/es/descargar/): instalador .exe, firmado por Kerr & Company LLC según el fabricante; también en [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m); descarga WebView2 de Microsoft durante la instalación si el PC no lo tiene"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[crispvideo.app](https://crispvideo.app/es/)"
          },
          {
            Elemento: "Archivos de versión",
            Detalles: "Las [versiones de GitHub](https://github.com/mattkerr09/crisp-site/releases) alojan los instaladores"
          },
          {
            Elemento: "Código fuente",
            Detalles: "No se encontró; el repositorio de GitHub contiene el sitio web y los archivos de descarga"
          },
          {
            Elemento: "Política de privacidad",
            Detalles: "[Política de privacidad de Crisp](https://crispvideo.app/legal/privacy/): cubre la aplicación y el sitio web"
          }
        ],
        note: "Versión 1.0.2709 para Mac y Windows; GitHub muestra los instaladores subidos el 31 de diciembre de 2026. Consultado el 1 de enero de 2027."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos y límites",
        content: "**Crisp necesita un Mac con Apple Silicon y macOS 14 o posterior, o un PC de 64 bits con Windows 10 u 11, y unos 12 GB de espacio libre en disco.**",
        items: [
          "Mac: Apple Silicon (M1 o posterior) y macOS 14 o posterior. Desde macOS 15 la ampliación usa Core ML; en macOS 14 se ejecuta otro motor que tarda aproximadamente 1,5 veces más, según la [página de descarga](https://crispvideo.app/es/descargar/) del fabricante.",
          "Windows: Windows 10 u 11, 64 bits. La ampliación con IA, la cámara lenta y el movimiento más fluido necesitan una tarjeta gráfica compatible con Vulkan; si no, Crisp hace una ampliación normal y lo avisa en la aplicación.",
          "Espacio en disco: unos 12 GB libres, más para vídeos largos. El paquete Max es una descarga única de unos 4,6 GB.",
          "Memoria: el fabricante no da ninguna cifra para la aplicación en sí. Photo Max pide 16 GB o más, Video Max 48 GB o más; el vídeo va más holgado con 64 GB, según el fabricante.",
          "Max: solo Mac e incluido en Pro; la aplicación de Windows no tiene Max. En un M1 Ultra el fabricante midió unos 36 segundos por megapíxel y aconseja contar con unas 3 horas para cinco segundos de 1080p.",
          "Velocidad: en un M1 Ultra el fabricante pasó a 4K un clip de móvil de 40 segundos en 1080p en 3 minutos y 26 segundos (Crisp 1.0.1777, 2 de noviembre de 2026) y dice que un MacBook Air tarda más."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo ampliar un vídeo con Crisp",
        content: [
          "**El orden sigue la [página de soporte](https://crispvideo.app/support/) del fabricante.**"
        ],
        numberedItems: [
          "Descarga el instalador para Mac o Windows y abre Crisp.",
          "Arrastra un vídeo a la ventana o pulsa Import.",
          "Si el clip solo está en Media, pulsa Add to timeline.",
          "Selecciona el clip en la línea de tiempo, elige Enhance en Tools y pulsa Run.",
          "Elige Export, revisa el formato y pulsa Export video.",
          "¿Compraste Pro? Pulsa Unlock Pro, pega la clave recibida por correo y actívala con conexión."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones que describe el fabricante",
        content: [
          "**Estas son las funciones que describen las páginas del fabricante.**"
        ],
        items: [
          "**Enhance** amplía el vídeo hasta 4K y le quita el ruido; Crisp elige un modelo, o ajustas Denoise tú mismo. El fabricante nombra Real-ESRGAN como ampliador normal.",
          "Las opciones de **Restore** incluyen la reparación de polvo, que compara fotogramas vecinos para borrar una mota que aparece en uno solo, y un aclarado con poca luz que sube las sombras antes de ampliar.",
          "La **cámara lenta** (2×, 4× u 8×) y el **movimiento más fluido** insertan fotogramas con RIFE v4.6; en PC necesitan una tarjeta gráfica compatible con Vulkan.",
          "**Línea de tiempo y Auto-Montage:** ordenar, cortar y dividir clips y exportar hasta 4K; Auto-Montage puede elegir los momentos destacados o montar al ritmo de tu música.",
          "**Otras herramientas** de la versión gratuita: cortar, recortar, velocidad, rótulos, convertir, comprimir, silenciar, bucle y exportación a GIF.",
          "**Fotos (solo Mac):** ampliación de fotos de una en una en la versión gratuita, sin marca; Photo Max llega a 1080 píxeles en el lado corto con menos de 32 GB de memoria, 1440 con 32 GB y 2160 desde 64 GB.",
          "**Max (Mac, Pro):** una restauración generativa lenta basada en SeedVR2, que el fabricante describe como «para los pocos segundos que importan».",
          "**Procesamiento por lotes (Pro):** pone en cola una carpeta entera; la versión gratuita procesa un archivo cada vez."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Archivos de videocámara antiguos.** Abre DV, VOB, MTS o MOD y ejecuta Enhance.",
          "**Cámara lenta.** 2, 4 u 8 veces con RIFE v4.6.",
          "**Edición rápida.** Recorta y divide clips y exporta hasta 4K.",
          "**Resumen de momentos.** Auto-Montage elige los mejores o corta al ritmo de tu música."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Versión gratuita, Pro y licencia",
        content: "**La copia gratuita no tiene cuenta ni límite de tiempo, pero corta a los 15 segundos las exportaciones mejoradas con IA; Pro se paga una vez.**",
        items: [
          "**Gratis:** editor y vista previa completos; cada exportación de duración completa, salvo el vídeo mejorado (ampliado, restaurado o coloreado), que se corta a los 15 segundos por exportación; las exportaciones de vídeo y GIF llevan una marca pequeña «crispvideo.app»; las ampliaciones de fotos en Mac van sin marca, una foto cada vez.",
          "**Pro:** exportaciones mejoradas de duración completa, sin marca, procesamiento por lotes y, en Mac, Max. El límite es por exportación, no por día; si recortas el clip antes de mejorarlo, según el fabricante puedes dedicar los 15 segundos al pasaje que te importa.",
          "**Precio:** 9,99 $ una sola vez hasta el 31 de enero y después 29,99 $, según la página de precios el 1 de enero de 2027. Los precios son en dólares; al pagar se muestran tu moneda y los impuestos locales.",
          "**Licencia:** una clave funciona en hasta tres ordenadores a la vez, Mac o Windows, para uso personal o profesional. Cualquier actualización 1.x está incluida, pero según las condiciones de uso el fabricante no promete actualizaciones gratuitas a futuras versiones principales.",
          "**Reembolso:** 30 días, sin tener que dar motivos, por correo electrónico. Pro comprueba su licencia en línea aproximadamente una vez por semana, y una clave reembolsada desactiva Pro en la siguiente comprobación.",
          "**Pago:** Dodo Payments es el comerciante oficial (el vendedor que figura en la factura) desde el 20 de agosto de 2026; las compras anteriores pasaban por Polar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según el fabricante, Crisp procesa fotos y vídeos en tu propio ordenador con modelos incluidos, nunca los sube y no contiene ningún SDK de analítica ni informes de fallos.** La [política de privacidad](https://crispvideo.app/legal/privacy/) dice que, con la red desactivada, todo sigue funcionando salvo la activación de la licencia, la búsqueda de actualizaciones, la consulta del precio y la descarga opcional de Max.",
          "Enumera estas conexiones: activación de la licencia y comprobación semanal de Pro, que envían la clave de licencia, un identificador de producto y un nombre de dispositivo, es decir, el nombre de tu ordenador recortado a 64 caracteres; búsqueda y descarga de actualizaciones; en Mac, el paquete opcional Max desde Hugging Face, GitHub y PyPI; una consulta del precio en una copia sin Pro; y hasta seis recuentos anónimos, cada uno como máximo una vez por ordenador. La propia política señala que los nombres de ordenador suelen contener el nombre de una persona.",
          "En Windows, el instalador descarga WebView2 de Microsoft si falta, y WebView2, que dibuja la ventana, puede ponerse en contacto con Microsoft por su cuenta, según la política."
        ],
        callouts: [
          {
            type: "note",
            text: "Esto procede de leer la política del fabricante, no de vigilar el tráfico de red."
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "Lo que la IA puede hacer mal",
        content: "**Los modelos de Crisp añaden detalles verosímiles en lugar de recuperar lo que la cámara no captó, y el fabricante lo dice él mismo en sus condiciones de uso.**",
        items: [
          "Condiciones de uso, sección 4 (traducido aquí en lo esencial del inglés): los modelos «reconstruyen detalles verosímiles en lugar de recuperar información que realmente falta en el origen», y el resultado «no debe usarse como prueba, para la identificación forense, con fines médicos o de diagnóstico ni en ningún contexto en que unos detalles inventados puedan inducir a error».",
          "Caras: Enhance, el ajuste por defecto, no tiene modelo de caras; una cara diminuta o borrosa se queda por tanto suave. Max reconstruye detalles en toda la imagen, también en las caras, por eso el fabricante aconseja revisar las caras a tamaño completo.",
          "Letras: Max puede dibujar caracteres parecidos a letras en un cartel o una matrícula, y el fabricante presenta Enhance como la opción más segura. En su propio test con 13 clips de cintas y películas, el modelo rápido 2× dibujó formas parecidas a letras en cinco, el modelo «General detail» en ninguno; por eso los trabajos de cintas en 2× usan por defecto el modelo de detalle.",
          "Valorar: el fabricante recomienda reproducir el resultado y no solo pausarlo, porque una textura que cambia entre fotogramas puede pasar inadvertida en una imagen fija."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones y pruebas del fabricante."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Pagar antes de probar tu propio material.** El fabricante recomienda probar primero la copia gratuita.",
          "**Usar un Mac Intel.** Crisp requiere Apple silicon.",
          "**Esperar IA en un PC sin Vulkan.** Hace entonces un escalado normal.",
          "**Usar el modelo 2× rápido con texto.** Revisa carteles y matrículas a tamaño completo.",
          "**Juzgar por un fotograma.** Reproduce el resultado: la textura cambiante solo se ve en movimiento."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            "Aplicación": "[Topaz Video](/es/power-local-llm/topaz-video-review)",
            Plataformas: "macOS, Windows",
            "Precio / licencia": "Suscripción desde 299 $ al año / propietaria",
            "Diferencia clave": "Renderizado local en la GPU más renderizado en la nube opcional con créditos; más modelos para elegir"
          },
          {
            "Aplicación": "[VideoProc Converter AI](/es/power-local-llm/videoproc-converter-ai-review)",
            Plataformas: "macOS, Windows",
            "Precio / licencia": "De pago, única o anual / propietaria",
            "Diferencia clave": "Herramienta centrada en convertir, con ampliación y estabilización; su agente de IA llama a un servicio LLM que configuras tú"
          },
          {
            "Aplicación": "[Vapourkit](/es/power-local-llm/vapourkit-review)",
            Plataformas: "Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0 (aplicación)",
            "Diferencia clave": "Sin versión para Mac; la mayoría de los modelos incluidos no son de uso comercial"
          },
          {
            "Aplicación": "[Waifu2x-Extension-GUI](/es/power-local-llm/waifu2x-extension-gui-review)",
            Plataformas: "Windows",
            "Precio / licencia": "Gratis para uso personal / licencia propia",
            "Diferencia clave": "Amplía imágenes, GIF y vídeo con varios motores; el uso comercial exige Premium"
          }
        ],
        note: "Son herramientas afines, no productos idénticos."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Qué formatos de archivo abre y exporta Crisp?",
            a: "Según el fabricante, abre vídeo como MP4, MOV, MKV, AVI, WebM, DV, VOB, MTS y M2TS y, en Mac, fotos como JPG, PNG, HEIC y AVIF. Las exportaciones de vídeo son MP4, MOV o MKV: H.265, H.264, AV1 o ProRes en Mac, y H.264 por defecto en Windows."
          },
          {
            q: "¿Puede abrir archivos antiguos de videocámaras y cintas?",
            a: "Sí, como archivos: abre DV, VOB, MOD, TOD, MTS y M2TS. Una película que aún está en cinta debe pasarse antes a un archivo, según el fabricante."
          },
          {
            q: "¿Cambia la ampliación el sonido o la sincronización?",
            a: "No, según el fabricante: el audio se copia tal cual y nunca se desplaza en el tiempo, aunque insertes fotogramas para una frecuencia de imagen mayor."
          },
          {
            q: "¿Cómo paso mi clave Pro a otro ordenador?",
            a: "Haz clic en «Pro ✓» en la parte superior de Crisp y pulsa «Release this Mac» («Release this PC» en Windows). Si un ordenador se pierde o se avería, escribe un correo al fabricante y liberará la plaza."
          },
          {
            q: "¿Hay una versión para móvil?",
            a: "No. El fabricante describe Crisp como un ampliador y mejorador con IA para Mac y Windows, no para móviles, y dice que la aplicación de fotos y vídeo Crisp para móviles es otro producto de otra empresa."
          },
          {
            q: "¿En qué idioma está la aplicación?",
            a: "En inglés. Las páginas del fabricante en alemán, español, portugués de Brasil y japonés explican la aplicación en esos idiomas, pero la aplicación en sí está en inglés, según el fabricante; PromptQuorum no encontró páginas del fabricante en francés, chino, árabe ni coreano."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Crisp Video es una opción de pago único, actualizada hace poco, para ampliar y restaurar vídeo en tu propio Mac o PC con Windows, sin cuenta y, según el fabricante, sin subir nada. La versión gratuita te deja probar tu propio material, pero las exportaciones con IA acaban a los 15 segundos, así que prueba el clip que importa. Antes de usarlo, comprueba que tienes Apple Silicon o una tarjeta gráfica compatible con Vulkan, y ten presente que las propias condiciones de uso del fabricante excluyen el resultado como prueba."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "Páginas de Crisp Video: [inicio](https://crispvideo.app/es/), [precios](https://crispvideo.app/pricing/), [gratis o Pro](https://crispvideo.app/es/gratis-o-pro/), [datos](https://crispvideo.app/facts/), [descarga](https://crispvideo.app/es/descargar/), [Windows](https://crispvideo.app/windows/), [soporte](https://crispvideo.app/support/) y [Acerca de](https://crispvideo.app/about/), consultadas el 29 de diciembre de 2026.",
          "[Política de privacidad](https://crispvideo.app/legal/privacy/), [condiciones de uso](https://crispvideo.app/legal/terms/) y [política de reembolsos](https://crispvideo.app/legal/refunds/), consultadas el 29 de diciembre de 2026.",
          "Notas sobre modelos y guías del fabricante: [Real-ESRGAN x4v3 y WDN](https://crispvideo.app/learn/realesr-general-x4v3/), [RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/), la [comparación con Topaz](https://crispvideo.app/vs/topaz-alternative-mac/) y la [guía de mejoradores de vídeo para Mac](https://crispvideo.app/best/ai-video-enhancer-mac/), consultadas el 29 de diciembre de 2026.",
          "[Archivos de versión de GitHub](https://github.com/mattkerr09/crisp-site/releases/tag/v1): fechas de subida de los instaladores, leídas mediante la API de GitHub el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Topaz Video](/es/power-local-llm/topaz-video-review) — ampliador de vídeo por suscripción con renderizado en la nube opcional.",
          "[Reseña de VideoProc Converter AI](/es/power-local-llm/videoproc-converter-ai-review) — conversor con ampliación por IA para Windows y Mac.",
          "[Reseña de Vapourkit](/es/power-local-llm/vapourkit-review) — ampliador de vídeo gratuito con GPL-3.0 para Windows y Linux.",
          "[Reseña de Outlier](/es/power-local-llm/outlier-review) — aplicación de chat local del mismo fabricante.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "Crisp Video: ampliador de vídeo com IA local para Mac e PC",
    seoTitle: "Crisp Video: ampliador de vídeo com IA local para Mac e PC",
    intro: "O Crisp Video é um app para Mac e Windows, da Kerr & Company LLC, que amplia até 4K, remove ruído e restaura vídeos com modelos de IA que rodam no seu próprio computador, e ainda permite montar clipes em uma linha do tempo. Segundo a [página de preços](https://crispvideo.app/pricing/) do fabricante, o Pro custa US$ 9,99 uma única vez até 31 de janeiro e US$ 29,99 depois (lido em 1º de janeiro de 2027); a cópia grátis exporta vídeo aprimorado por IA em até 15 segundos por exportação com uma pequena marca, e o Pro remove as duas coisas. No Windows, o ampliador com IA usa uma placa de vídeo com suporte a Vulkan, de acordo com a [página do Windows](https://crispvideo.app/windows/) do fabricante; os demais PCs recebem uma ampliação comum, sem IA. Os instaladores mais recentes são a versão 1.0.2709, enviados ao GitHub em 31 de dezembro de 2026.",
    metaDescription: "Análise do Crisp Video: ampliador de vídeo com IA local para Mac e Windows. Restaura até 4K e edita na linha do tempo; o Pro é pago uma vez.",
    twitterDescription: "O Crisp Video restaura e amplia vídeos antigos até 4K no seu Mac ou PC e edita clipes numa linha do tempo. O Pro é pago uma vez.",
    audience: "Para quem tem vídeos antigos ou de baixa resolução, procura um ampliador offline e quer conferir antes o limite grátis, o hardware e o preço.",
    readTime: "7 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Crisp Video",
    targetKeywords: [
      "crisp video análise",
      "crisp video review",
      "crisp video upscaler",
      "crispvideo.app",
      "ampliar vídeo com ia offline",
      "upscaler de vídeo mac windows pagamento único",
      "alternativa ao topaz video sem assinatura"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**O Crisp Video amplia até 4K, remove ruído e restaura vídeos com modelos de IA que rodam localmente no seu próprio Mac ou PC com Windows, e o Pro é uma compra única.** **A versão grátis exporta vídeo melhorado até 15 segundos, e no Windows o ampliador com IA usa uma placa de vídeo com suporte a Vulkan.**",
    quickAnswerTop: {
      pt: {
        question: "O Crisp Video vai rodar no meu computador?",
        answer: "No Mac, só com Apple Silicon (M1 ou mais recente) e macOS 14 ou superior; no Windows, com Windows 10 ou 11 de 64 bits, e nos dois casos com cerca de 12 GB de espaço livre em disco. Macs com Intel não têm suporte.",
        bullets: [
          "Versão grátis sem conta, segundo o fabricante.",
          "Edita em uma linha do tempo; fotos só no Mac.",
          "O Pro é uma compra única com 30 dias para pedir reembolso.",
          "Funciona offline segundo o fabricante; exceções em “Fluxo de dados e privacidade”."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Crisp Video",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Crisp Video?",
        anchor: "what-is-crisp-video"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos e limites",
        anchor: "requirements"
      },
      {
        label: "Como ampliar um vídeo com o Crisp",
        anchor: "setup"
      },
      {
        label: "Recursos descritos pelo fabricante",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Versão grátis, Pro e licença",
        anchor: "pricing"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "O que a IA pode errar",
        anchor: "output-limits"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Crisp Video é um app de desktop para Mac e Windows que amplia até 4K, remove ruído e restaura vídeos antigos com modelos de IA que rodam no seu próprio computador, e ainda permite montar clipes em uma linha do tempo."
          },
          {
            type: "plain-terms",
            text: "Você arrasta um clipe antigo ou de baixa resolução para o app e o Crisp cria, no seu próprio computador, uma cópia maior e mais limpa, em vez de enviá-lo a um site."
          }
        ],
        items: [
          "Versão: 1.0.2709, enviada ao GitHub em 31 de dezembro de 2026.",
          "Modelos: Real-ESRGAN para a ampliação comum, RIFE v4.6 para câmera lenta e movimento mais suave, e um pacote opcional com SeedVR2 chamado Max, só para Mac e incluído no Pro.",
          "Licença: código fechado, com componentes de código aberto incluídos; o código-fonte do app não foi encontrado.",
          "Dados: segundo o fabricante, seus arquivos nunca saem do seu computador; ele lista seis tipos de acesso à rede, de verificações de licença a um download opcional do Max."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia nas páginas, nos termos de uso e na política de privacidade do fabricante e nas datas de publicação do GitHub, lidos em 29 de dezembro de 2026. A PromptQuorum não instalou nem executou o Crisp nem viu seus resultados."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Crisp Video",
        content: "**Confira primeiro quatro pontos: o limite de 15 segundos da versão grátis, o driver de vídeo no Windows, a memória que o Max pede no Mac e o aviso dos termos de uso sobre detalhes inventados.**",
        items: [
          "Versão grátis: as exportações ampliadas, restauradas ou coloridas acabam em 15 segundos e as de vídeo e GIF levam uma marca pequena; o Pro remove as duas coisas, e o fabricante informa isso na página inicial e na de preços (detalhes em “Versão grátis, Pro e licença”).",
          "Windows: a ampliação com IA, a câmera lenta e o movimento mais suave exigem uma placa de vídeo com suporte a Vulkan; segundo a [página do Windows](https://crispvideo.app/windows/) do fabricante, a maioria dos PCs desde 2016 tem uma, e ele recomenda testar primeiro a versão grátis.",
          "Mac: no macOS 14 a ampliação leva cerca de 1,5 vez mais tempo do que no macOS 15 ou superior, segundo a medição do próprio fabricante, e o Max para vídeo pede 48 GB de memória (veja “Requisitos e limites”).",
          "Termos e resultado: os termos de uso excluem o uso do resultado como prova, e no teste próprio com fitas o modelo rápido 2× do fabricante desenhou formas parecidas com letras em 5 de 13 clipes; por isso confira rostos e textos em tamanho real (veja “O que a IA pode errar”).",
          "Alternativas: o [Topaz Video](/pt/power-local-llm/topaz-video-review) só existe por assinatura; o [Vapourkit](/pt/power-local-llm/vapourkit-review) é grátis para Windows e Linux."
        ],
        note: "Lido em 29 de dezembro de 2026."
      },
      overview: {
        id: "what-is-crisp-video",
        title: "O que é o Crisp Video?",
        content: [
          "**O Crisp Video é um app de desktop que restaura, remove ruído e amplia até 4K vídeos antigos ou de baixa resolução com modelos de IA que rodam no seu próprio computador, e depois os edita em uma linha do tempo.** No Mac, ele também amplia fotos. As páginas do fabricante descrevem ferramentas para cortar, estabilizar, desacelerar, comprimir e converter clipes.",
          "Segundo a [página Sobre](https://crispvideo.app/about/) e os [termos de uso](https://crispvideo.app/legal/terms/) do fabricante, ele é desenvolvido pela Kerr & Company LLC, uma sociedade de responsabilidade limitada de Grand Rapids (Michigan) liderada por Matthew Kerr. A mesma empresa publica o [Outlier](/pt/power-local-llm/outlier-review), um app de chat local."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: "**Você baixa os dois instaladores no site do fabricante; o app para Windows também está na Microsoft Store.**",
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "macOS 14 ou superior (Apple Silicon)",
            Detalhes: "[Download para Mac](https://crispvideo.app/pt-br/download/): .dmg de cerca de 107 MB, notarizado pela Apple segundo o fabricante"
          },
          {
            Item: "Windows 10 ou 11, 64 bits",
            Detalhes: "[Download para Windows](https://crispvideo.app/pt-br/download/): instalador .exe, assinado pela Kerr & Company LLC segundo o fabricante; também na [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m); baixa o WebView2 da Microsoft durante a instalação se o PC não tiver"
          },
          {
            Item: "Site",
            Detalhes: "[crispvideo.app](https://crispvideo.app/pt-br/)"
          },
          {
            Item: "Arquivos de versão",
            Detalhes: "As [versões do GitHub](https://github.com/mattkerr09/crisp-site/releases) hospedam os instaladores"
          },
          {
            Item: "Código-fonte",
            Detalhes: "Não encontrado; o repositório do GitHub contém o site e os arquivos de download"
          },
          {
            Item: "Política de privacidade",
            Detalhes: "[Política de privacidade do Crisp](https://crispvideo.app/legal/privacy/): cobre o app e o site"
          }
        ],
        note: "Versão 1.0.2709 para Mac e Windows; o GitHub mostra os instaladores enviados em 31 de dezembro de 2026. Consultado em 1º de janeiro de 2027."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos e limites",
        content: "**O Crisp precisa de um Mac com Apple Silicon e macOS 14 ou superior, ou de um PC de 64 bits com Windows 10 ou 11, e de cerca de 12 GB de espaço livre em disco.**",
        items: [
          "Mac: Apple Silicon (M1 ou mais recente) e macOS 14 ou superior. A partir do macOS 15 a ampliação usa o Core ML; no macOS 14 roda outro mecanismo, que leva cerca de 1,5 vez mais tempo, segundo a [página de download](https://crispvideo.app/pt-br/download/) do fabricante.",
          "Windows: Windows 10 ou 11, 64 bits. A ampliação com IA, a câmera lenta e o movimento mais suave exigem uma placa de vídeo com suporte a Vulkan; caso contrário o Crisp faz uma ampliação comum e avisa no app.",
          "Espaço em disco: cerca de 12 GB livres, mais para vídeos longos. O pacote Max é um download único de cerca de 4,6 GB.",
          "Memória: o fabricante não informa nenhum valor para o app em si. O Photo Max pede 16 GB ou mais, o Video Max 48 GB ou mais; o vídeo fica mais folgado com 64 GB, segundo o fabricante.",
          "Max: só Mac e incluído no Pro; o app para Windows não tem Max. Em um M1 Ultra o fabricante mediu cerca de 36 segundos por megapixel e aconselha contar com cerca de 3 horas para cinco segundos de 1080p.",
          "Velocidade: em um M1 Ultra o fabricante converteu para 4K um clipe de celular de 40 segundos em 1080p em 3 minutos e 26 segundos (Crisp 1.0.1777, 2 de novembro de 2026) e diz que um MacBook Air demora mais."
        ]
      },
      setup: {
        id: "setup",
        title: "Como ampliar um vídeo com o Crisp",
        content: [
          "**A ordem segue a [página de suporte](https://crispvideo.app/support/) do fabricante.**"
        ],
        numberedItems: [
          "Baixe o instalador para Mac ou Windows e abra o Crisp.",
          "Solte um vídeo na janela ou clique em Import.",
          "Se o clipe estiver só em Media, clique em Add to timeline.",
          "Selecione o clipe na linha do tempo, escolha Enhance em Tools e clique em Run.",
          "Escolha Export, confira o formato e clique em Export video.",
          "Comprou o Pro? Clique em Unlock Pro, cole a chave recebida por e-mail e ative online."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos descritos pelo fabricante",
        content: [
          "**Estes são os recursos descritos nas páginas do fabricante.**"
        ],
        items: [
          "O **Enhance** amplia o vídeo até 4K e remove o ruído; o Crisp escolhe um modelo, ou você ajusta o Denoise por conta própria. O fabricante cita o Real-ESRGAN como ampliador comum.",
          "As opções do **Restore** incluem o reparo de poeira, que compara quadros vizinhos para apagar uma mancha que aparece em um só, e um clareamento com pouca luz que levanta as sombras antes da ampliação.",
          "A **câmera lenta** (2×, 4× ou 8×) e o **movimento mais suave** inserem quadros com o RIFE v4.6; no PC exigem uma placa de vídeo com suporte a Vulkan.",
          "**Linha do tempo e Auto-Montage:** organizar, cortar e dividir clipes e exportar até 4K; o Auto-Montage pode escolher os melhores momentos ou montar no ritmo da sua música.",
          "**Outras ferramentas** da versão grátis: cortar, recortar, velocidade, legendas, converter, comprimir, silenciar, repetir em loop e exportar GIF.",
          "**Fotos (só Mac):** ampliação de fotos uma por vez na versão grátis, sem marca; o Photo Max chega a 1080 pixels no lado menor com menos de 32 GB de memória, 1440 com 32 GB e 2160 a partir de 64 GB.",
          "**Max (Mac, Pro):** uma restauração generativa lenta baseada no SeedVR2, que o fabricante descreve como “para os poucos segundos que importam”.",
          "**Processamento em lote (Pro):** coloca uma pasta inteira na fila; a versão grátis processa um arquivo por vez."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Arquivos antigos de filmadora.** Abra DV, VOB, MTS ou MOD e rode o Enhance.",
          "**Câmera lenta.** 2, 4 ou 8 vezes com RIFE v4.6.",
          "**Edição rápida.** Corte e divida clipes e exporte em até 4K.",
          "**Resumo de momentos.** O Auto-Montage escolhe os destaques ou corta no ritmo da música."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Versão grátis, Pro e licença",
        content: "**A cópia grátis não tem conta nem limite de tempo, mas encerra em 15 segundos as exportações aprimoradas por IA; o Pro é pago uma vez.**",
        items: [
          "**Grátis:** editor e pré-visualização completos; toda exportação de duração completa, exceto o vídeo melhorado (ampliado, restaurado ou colorido), que é cortado em 15 segundos por exportação; as exportações de vídeo e GIF levam uma marca pequena “crispvideo.app”; as ampliações de fotos no Mac saem sem marca, uma foto por vez.",
          "**Pro:** exportações melhoradas de duração completa, sem marca, processamento em lote e, no Mac, o Max. O limite vale por exportação, não por dia; se você encurtar o clipe antes de melhorá-lo, segundo o fabricante dá para usar os 15 segundos na parte que importa.",
          "**Preço:** US$ 9,99 uma única vez até 31 de janeiro, depois US$ 29,99, segundo a página de preços em 1º de janeiro de 2027. Os preços são em dólares; no pagamento aparecem sua moeda e os impostos locais.",
          "**Licença:** uma chave funciona em até três computadores ao mesmo tempo, Mac ou Windows, para uso pessoal ou profissional. Toda atualização 1.x está incluída, mas segundo os termos de uso o fabricante não promete atualizações gratuitas para futuras versões principais.",
          "**Reembolso:** 30 dias, sem precisar justificar, por e-mail. O Pro verifica sua licença online cerca de uma vez por semana, e uma chave reembolsada desativa o Pro na verificação seguinte.",
          "**Pagamento:** a Dodo Payments é a merchant of record (a vendedora que consta na fatura) desde 20 de agosto de 2026; as compras anteriores passavam pela Polar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o fabricante, o Crisp processa fotos e vídeos no seu próprio computador com modelos incluídos, nunca os envia e não contém nenhum SDK de análise nem relatório de falhas.** A [política de privacidade](https://crispvideo.app/legal/privacy/) diz que, com a rede desligada, tudo continua funcionando, exceto a ativação da licença, a busca de atualizações, a consulta do preço e o download opcional do Max.",
          "Ela lista estas conexões: ativação da licença e verificação semanal do Pro, que enviam a chave de licença, um identificador de produto e um nome de dispositivo, ou seja, o nome do seu computador cortado em 64 caracteres; busca e download de atualizações; no Mac, o pacote opcional Max vindo do Hugging Face, do GitHub e do PyPI; uma consulta de preço em uma cópia sem Pro; e até seis contagens anônimas, cada uma no máximo uma vez por computador. A própria política observa que nomes de computador costumam conter o nome de uma pessoa.",
          "No Windows, o instalador baixa o WebView2 da Microsoft se ele estiver ausente, e o WebView2, que desenha a janela, pode entrar em contato com a Microsoft por conta própria, segundo a política."
        ],
        callouts: [
          {
            type: "note",
            text: "Isto vem da leitura da política do fabricante, não do monitoramento do tráfego de rede."
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "O que a IA pode errar",
        content: "**Os modelos do Crisp acrescentam detalhes plausíveis em vez de recuperar o que a câmera não captou, e o próprio fabricante diz isso nos termos de uso.**",
        items: [
          "Termos de uso, seção 4 (traduzido aqui, em essência, do inglês): os modelos “reconstroem detalhes plausíveis em vez de recuperar informações realmente ausentes da fonte”, e o resultado “não deve ser usado como prova, para identificação forense, para fins médicos ou de diagnóstico, nem em qualquer contexto em que detalhes inventados possam induzir a erro”.",
          "Rostos: o Enhance, a configuração padrão, não tem modelo de rostos; um rosto minúsculo ou borrado continua, portanto, suave. O Max reconstrói detalhes na imagem inteira, inclusive nos rostos, por isso o fabricante aconselha conferir os rostos em tamanho real.",
          "Letras: o Max pode desenhar caracteres parecidos com letras em uma placa ou cartaz, e o fabricante apresenta o Enhance como a escolha mais segura. No teste próprio com 13 clipes de fitas e filmes, o modelo rápido 2× desenhou formas parecidas com letras em cinco, o modelo “General detail” em nenhum; por isso os trabalhos de fitas em 2× usam o modelo de detalhe por padrão.",
          "Avaliar: o fabricante recomenda reproduzir o resultado e não apenas pausá-lo, porque uma textura que muda entre quadros pode passar despercebida em uma imagem parada."
        ],
        callouts: [
          {
            type: "note",
            text: "São afirmações e testes do fabricante."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Pagar antes de testar o próprio material.** O fabricante sugere testar primeiro a cópia grátis.",
          "**Usar um Mac Intel.** O Crisp exige Apple silicon.",
          "**Esperar IA em um PC sem Vulkan.** Ele faz então uma ampliação comum.",
          "**Usar o modelo 2× rápido em texto.** Confira placas e letreiros em tamanho real.",
          "**Julgar por um quadro parado.** Reproduza o resultado: textura instável só aparece em movimento."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Topaz Video](/pt/power-local-llm/topaz-video-review)",
            Plataformas: "macOS, Windows",
            "Preço / licença": "Assinatura a partir de US$ 299 por ano / proprietária",
            "Principal diferença": "Renderização local na GPU mais renderização na nuvem opcional com créditos; mais modelos para escolher"
          },
          {
            App: "[VideoProc Converter AI](/pt/power-local-llm/videoproc-converter-ai-review)",
            Plataformas: "macOS, Windows",
            "Preço / licença": "Pago, único ou anual / proprietária",
            "Principal diferença": "Ferramenta voltada à conversão, com ampliação e estabilização; seu agente de IA chama um serviço de LLM que você configura"
          },
          {
            App: "[Vapourkit](/pt/power-local-llm/vapourkit-review)",
            Plataformas: "Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0 (app)",
            "Principal diferença": "Sem versão para Mac; a maioria dos modelos incluídos não permite uso comercial"
          },
          {
            App: "[Waifu2x-Extension-GUI](/pt/power-local-llm/waifu2x-extension-gui-review)",
            Plataformas: "Windows",
            "Preço / licença": "Grátis para uso pessoal / licença própria",
            "Principal diferença": "Amplia imagens, GIFs e vídeo com vários mecanismos; o uso comercial exige o Premium"
          }
        ],
        note: "São ferramentas afins, não produtos idênticos."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Quais formatos de arquivo o Crisp abre e exporta?",
            a: "Segundo o fabricante, ele abre vídeos como MP4, MOV, MKV, AVI, WebM, DV, VOB, MTS e M2TS e, no Mac, fotos como JPG, PNG, HEIC e AVIF. As exportações de vídeo são MP4, MOV ou MKV: H.265, H.264, AV1 ou ProRes no Mac, e H.264 por padrão no Windows."
          },
          {
            q: "Ele abre arquivos antigos de filmadoras e fitas?",
            a: "Sim, como arquivos: abre DV, VOB, MOD, TOD, MTS e M2TS. Um filme que ainda está em fita precisa antes ser transferido para um arquivo, segundo o fabricante."
          },
          {
            q: "A ampliação muda o som ou a sincronia?",
            a: "Não, segundo o fabricante: o áudio é copiado como está e nunca é deslocado no tempo, mesmo que você insira quadros para uma taxa de quadros maior."
          },
          {
            q: "Como passo minha chave Pro para outro computador?",
            a: "Clique em “Pro ✓” no alto do Crisp e aperte “Release this Mac” (“Release this PC” no Windows). Se um computador for perdido ou quebrar, escreva um e-mail ao fabricante, que libera a vaga."
          },
          {
            q: "Existe versão para celular?",
            a: "Não. O fabricante descreve o Crisp como um ampliador e melhorador com IA para Mac e Windows, não para celulares, e diz que o app de fotos e vídeo Crisp para celulares é outro produto, de outra empresa."
          },
          {
            q: "Em que idioma está o app?",
            a: "Em inglês. As páginas do fabricante em alemão, espanhol, português do Brasil e japonês explicam o app nesses idiomas, mas o app em si está em inglês, segundo o fabricante; a PromptQuorum não encontrou páginas do fabricante em francês, chinês, árabe ou coreano."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Crisp Video é uma opção de pagamento único, atualizada há pouco, para ampliar e restaurar vídeo no seu próprio Mac ou PC com Windows, sem conta e, segundo o fabricante, sem envio de arquivos. A versão grátis permite testar o seu próprio material, mas as exportações com IA acabam em 15 segundos, então teste o clipe que importa. Antes de usar, confira se você tem Apple Silicon ou uma placa de vídeo com suporte a Vulkan, e lembre que os próprios termos de uso do fabricante excluem o resultado como prova."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "Páginas do Crisp Video: [início](https://crispvideo.app/pt-br/), [preços](https://crispvideo.app/pricing/), [grátis ou Pro](https://crispvideo.app/pt-br/gratis-ou-pro/), [fatos](https://crispvideo.app/facts/), [download](https://crispvideo.app/pt-br/download/), [Windows](https://crispvideo.app/windows/), [suporte](https://crispvideo.app/support/) e [Sobre](https://crispvideo.app/about/), lidas em 29 de dezembro de 2026.",
          "[Política de privacidade](https://crispvideo.app/legal/privacy/), [termos de uso](https://crispvideo.app/legal/terms/) e [política de reembolso](https://crispvideo.app/legal/refunds/), lidos em 29 de dezembro de 2026.",
          "Notas sobre modelos e guias do fabricante: [Real-ESRGAN x4v3 e WDN](https://crispvideo.app/learn/realesr-general-x4v3/), [RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/), a [comparação com o Topaz](https://crispvideo.app/vs/topaz-alternative-mac/) e o [guia de melhoradores de vídeo para Mac](https://crispvideo.app/best/ai-video-enhancer-mac/), lidos em 29 de dezembro de 2026.",
          "[Arquivos de versão do GitHub](https://github.com/mattkerr09/crisp-site/releases/tag/v1): datas de envio dos instaladores, lidas pela API do GitHub em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Topaz Video](/pt/power-local-llm/topaz-video-review) — ampliador de vídeo por assinatura com renderização na nuvem opcional.",
          "[Análise do VideoProc Converter AI](/pt/power-local-llm/videoproc-converter-ai-review) — conversor com ampliação por IA para Windows e Mac.",
          "[Análise do Vapourkit](/pt/power-local-llm/vapourkit-review) — ampliador de vídeo grátis com GPL-3.0 para Windows e Linux.",
          "[Análise do Outlier](/pt/power-local-llm/outlier-review) — app de chat local do mesmo fabricante.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "Crisp Videoレビュー：ローカルAIで動画を4K拡大",
    seoTitle: "Crisp Videoレビュー：ローカルAIで動画を4K拡大",
    intro: "Crisp Videoは、Kerr & Company LLCが提供するMac・Windows向けのアプリです。お使いのパソコン上で動くAIモデルを使い、動画を4Kまで拡大し、ノイズを取り除き、修復します。クリップをタイムラインで編集することもできます。開発元の[料金ページ](https://crispvideo.app/pricing/)によると、Proは1月31日まで買い切り9.99ドル、以降は29.99ドルです（2027年1月1日確認）。無料版はAIで補正した動画の書き出しが1回15秒までで小さなマークが入り、Proはこの2つを解除します。Windowsでは、AI拡大にVulkan対応のグラフィックスを使うと、メーカーの[Windowsページ](https://crispvideo.app/windows/)に書かれています。対応しないPCでは、AIを使わない通常の拡大になります。最新のインストーラーはバージョン1.0.2709で、GitHubには2026年12月31日にアップロードされています。",
    metaDescription: "Crisp Videoレビュー。MacとWindows向けのローカルAI動画高画質化アプリ。古い映像を4Kまで修復し、タイムラインで編集。Proは買い切り。",
    twitterDescription: "Crisp Videoは自分のMacやPCで古い動画を4Kまで修復・高画質化し、タイムラインで編集できます。Proは買い切りです。",
    audience: "古い動画や低解像度の動画があり、オフラインで使える拡大ツールを探していて、無料版の上限・ハードウェア・価格を先に確認したい方向けです。",
    readTime: "7分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Crisp Videoレビュー",
    targetKeywords: [
      "crisp video レビュー",
      "crisp video 評判",
      "crisp video upscaler",
      "crispvideo.app",
      "動画 AI 高画質化 オフライン",
      "動画 アップスケーラー Mac Windows 買い切り",
      "topaz video 代替 買い切り"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**Crisp Videoは、お使いのMacまたはWindows PC上で動くローカルのAIモデルで、動画を4Kまで拡大し、ノイズを取り除き、修復します。Proは買い切りです。** **無料版は補正した動画を15秒まで書き出せ、WindowsのAI拡大にはVulkan対応のグラフィックスを使います。**",
    quickAnswerTop: {
      ja: {
        question: "Crisp Videoは自分のパソコンで動きますか？",
        answer: "Macでは、Apple Silicon（M1以降）とmacOS 14以降が必要です。Windowsでは、64ビットのWindows 10または11が必要です。どちらも約12GBの空きディスク容量が要ります。IntelのMacには対応していません。",
        bullets: [
          "無料版はアカウント不要です（メーカーによる）。",
          "タイムラインで編集できます。写真はMacのみです。",
          "Proは買い切りで、30日間の返金に対応しています。",
          "メーカーによればオフラインで動作します。例外は「データの流れとプライバシー」を参照してください。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "要点の回答",
        anchor: "quick-answer"
      },
      {
        label: "Crisp Videoを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Crisp Videoとは",
        anchor: "what-is-crisp-video"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作条件と制限",
        anchor: "requirements"
      },
      {
        label: "Crispで動画を高画質化する手順",
        anchor: "setup"
      },
      {
        label: "メーカーが説明する機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "無料版・Pro・ライセンス",
        anchor: "pricing"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "AIが間違えうること",
        anchor: "output-limits"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Videoは、お使いのパソコン上で動くAIモデルを使い、古い動画を4Kまで拡大し、ノイズを取り除き、修復するMac・Windows向けのデスクトップアプリで、クリップをタイムラインで編集することもできます。"
          },
          {
            type: "plain-terms",
            text: "古い動画や低解像度の動画をアプリに入れると、Crispはそれをウェブサイトに送るのではなく、お使いのパソコン上でより大きくきれいなコピーを作ります。"
          }
        ],
        items: [
          "バージョン：1.0.2709（2026年12月31日にGitHubへアップロード）。",
          "モデル：通常の拡大にReal-ESRGAN、スローモーションとなめらかな動きにRIFE v4.6、さらにMac専用でProに含まれる、SeedVR2のオプションパック「Max」を使います。",
          "ライセンス：クローズドソースで、オープンソースの部品を含みます。アプリのソースコードは見つかりませんでした。",
          "データ：メーカーによれば、メディアがパソコンの外に出ることはありません。ライセンス確認からオプションのMaxダウンロードまで、6種類のネットワークアクセスを挙げています。"
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは、メーカーのウェブページ・利用規約・プライバシーポリシーと、GitHubの公開日データ（2026年12月29日に確認）に基づいています。PromptQuorumはCrispのインストールも実行もしておらず、出力結果も見ていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Crisp Videoを入れる前に",
        content: "**最初に4点を確認してください。無料版の15秒の上限、Windowsのグラフィックスドライバー、MacでのMaxに必要なメモリ、そして作り出された細部に関する利用規約の警告です。**",
        items: [
          "無料版：拡大・修復・カラー化した書き出しは15秒まで、動画とGIFの書き出しには小さなマークが入ります。Proは両方をなくし、メーカーはトップページと価格ページでこれを説明しています（詳しくは「無料版・Pro・ライセンス」）。",
          "Windows：AI拡大・スローモーション・なめらかな動きにはVulkan対応のグラフィックスが必要です。メーカーの[Windowsページ](https://crispvideo.app/windows/)によれば、2016年以降のほとんどのPCが対応しており、まず無料版で試すよう勧めています。",
          "Mac：メーカー自身の計測では、macOS 14での拡大はmacOS 15以降の約1.5倍の時間がかかり、動画のMaxには48GBのメモリが必要です（「動作条件と制限」を参照）。",
          "利用規約と出力：利用規約は出力を証拠として使うことを除外しており、メーカー自身のテープ映像のテストでは、高速な2×モデルが13本中5本のクリップで文字のような形を描きました。顔や文字は等倍で確認してください（「AIが間違えうること」を参照）。",
          "代替：[Topaz Video](/ja/power-local-llm/topaz-video-review)はサブスクリプション制のみです。[Vapourkit](/ja/power-local-llm/vapourkit-review)はWindowsとLinux向けの無料ツールです。"
        ],
        note: "2026年12月29日に確認。"
      },
      overview: {
        id: "what-is-crisp-video",
        title: "Crisp Videoとは",
        content: [
          "**Crisp Videoは、お使いのパソコン上で動くAIモデルを使って、古い動画や低解像度の動画を修復し、ノイズを取り除き、4Kまで拡大したうえで、タイムラインで編集できるデスクトップアプリです。** Macでは写真の拡大もできます。メーカーのページには、クリップのカット、手ぶれ補正、スロー再生、圧縮、変換のツールが説明されています。",
          "メーカーの[会社概要ページ](https://crispvideo.app/about/)と[利用規約](https://crispvideo.app/legal/terms/)によれば、開発元はミシガン州グランドラピッズの有限責任会社Kerr & Company LLCで、代表はMatthew Kerr氏です。同社はローカルチャットアプリの[Outlier](/ja/power-local-llm/outlier-review)も公開しています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: "**2つのインストーラーはどちらもメーカーのサイトからダウンロードします。Windows版はMicrosoft Storeにもあります。**",
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "macOS 14以降（Apple Silicon）",
            "内容": "[Mac版ダウンロード](https://crispvideo.app/ja/download/)：約107MBの.dmg。メーカーによればAppleの公証済みです"
          },
          {
            "項目": "Windows 10または11、64ビット",
            "内容": "[Windows版ダウンロード](https://crispvideo.app/ja/download/)：.exeインストーラー。メーカーによればKerr & Company LLCの署名付き。[Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m)にもあります。PCにない場合、セットアップ中にMicrosoftのWebView2をダウンロードします"
          },
          {
            "項目": "ウェブサイト",
            "内容": "[crispvideo.app](https://crispvideo.app/ja/)"
          },
          {
            "項目": "リリースファイル",
            "内容": "インストーラーは[GitHubのリリース](https://github.com/mattkerr09/crisp-site/releases)で配布されています"
          },
          {
            "項目": "ソースコード",
            "内容": "見つかりませんでした。GitHubのリポジトリにはウェブサイトとダウンロード用ファイルがあります"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[Crispのプライバシーポリシー](https://crispvideo.app/legal/privacy/)：アプリとウェブサイトの両方が対象です"
          }
        ],
        note: "MacとWindowsともバージョン1.0.2709で、GitHubには2026年12月31日にアップロードされています。2027年1月1日に確認。"
      },
      requirements: {
        id: "requirements",
        title: "動作条件と制限",
        content: "**CrispにはmacOS 14以降のApple Silicon搭載Mac、または64ビットのWindows 10か11のPCと、約12GBの空きディスク容量が必要です。**",
        items: [
          "Mac：Apple Silicon（M1以降）とmacOS 14以降。macOS 15以降では拡大にCore MLを使います。macOS 14では別のエンジンが動き、メーカーの[ダウンロードページ](https://crispvideo.app/ja/download/)によれば約1.5倍の時間がかかります。",
          "Windows：64ビットのWindows 10または11。AI拡大・スローモーション・なめらかな動きにはVulkan対応のグラフィックスが必要です。ない場合、Crispは通常の拡大を行い、アプリ内でその旨を表示します。",
          "ディスク容量：約12GBの空き。長い動画ではさらに必要です。Maxパックは約4.6GBの1回限りのダウンロードです。",
          "メモリ：アプリ本体について、メーカーは数値を示していません。Photo Maxは16GB以上、Video Maxは48GB以上が必要で、動画は64GBあるとゆとりがあるとメーカーは述べています。",
          "Max：MacのみでProに含まれます。Windows版にMaxはありません。M1 Ultraでメーカーは1メガピクセルあたり約36秒を計測し、1080pの5秒分には約3時間を見込むよう勧めています。",
          "速度：M1 Ultraで、メーカーは1080pの40秒のスマホ動画を3分26秒で4Kにしました（Crisp 1.0.1777、2026年11月2日）。MacBook Airはもっと遅いと述べています。"
        ]
      },
      setup: {
        id: "setup",
        title: "Crispで動画を高画質化する手順",
        content: [
          "**順番は開発元の[サポートページ](https://crispvideo.app/support/)に沿っています。**"
        ],
        numberedItems: [
          "MacまたはWindows用のインストーラーを入手してCrispを開きます。",
          "動画を画面にドロップするか、Importを押します。",
          "クリップがMediaにしかない場合は、Add to timelineを押します。",
          "タイムラインのクリップを選び、ToolsのEnhanceを選んでRunを押します。",
          "Exportを選び、形式を確認してExport videoを押します。",
          "Proを購入した場合はUnlock Proを押し、メールで届いたキーを入力してオンラインでActivateします。"
        ]
      },
      features: {
        id: "key-features",
        title: "メーカーが説明する機能",
        content: [
          "**以下は開発元のページが説明する機能です。**"
        ],
        items: [
          "**Enhance**は動画を4Kまで拡大してノイズを取り除きます。Crispがモデルを選ぶか、Denoiseを自分で設定します。メーカーは通常の拡大にReal-ESRGANを挙げています。",
          "**Restore**のオプションには、隣り合うフレームを比べて1コマにだけ現れるごみを消すほこり除去と、拡大の前に暗部を持ち上げる低照度の明るさ補正があります。",
          "**スローモーション**（2倍・4倍・8倍）と**なめらかな動き**は、RIFE v4.6でフレームを補います。PCではVulkan対応のグラフィックスが必要です。",
          "**タイムラインとAuto-Montage：** クリップの並べ替え・カット・分割と、4Kまでの書き出しができます。Auto-Montageはハイライトを選んだり、音楽に合わせて編集したりできます。",
          "無料版の**その他のツール**：カット、トリミング、速度、字幕、変換、圧縮、ミュート、ループ、GIF書き出し。",
          "**写真（Macのみ）：** 無料版で1枚ずつ、マークなしで拡大できます。Photo Maxは、メモリが32GB未満なら短辺1080ピクセル、32GBなら1440、64GB以上なら2160まで拡大します。",
          "**Max（Mac、Pro）：** SeedVR2をベースにした低速の生成的な修復で、メーカーは「大事な数秒のために」と説明しています。",
          "**バッチ処理（Pro）：** フォルダー全体をキューに入れます。無料版は1ファイルずつの処理です。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**古いビデオカメラの映像。**DV、VOB、MTS、MODを開いてEnhanceを実行します。",
          "**スローモーション。**RIFE v4.6で2倍、4倍、8倍。",
          "**手早い編集。**タイムラインでトリミングと分割をし、4Kまで書き出します。",
          "**ハイライト動画。**Auto-Montageは見どころの抽出や音楽に合わせたカットができます。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "無料版・Pro・ライセンス",
        content: "**無料版はアカウントも利用期限もありませんが、AIで補正した書き出しは15秒までです。Proは買い切りです。**",
        items: [
          "**無料：** エディターとプレビューはフル機能です。補正した動画（拡大・修復・カラー化）を除き、書き出しは全長で行えます。補正した動画は1回の書き出しにつき15秒で打ち切られます。動画とGIFの書き出しには小さな「crispvideo.app」のマークが入ります。Macの写真拡大はマークなしで、1枚ずつです。",
          "**Pro：** 補正した書き出しを全長で、マークなしで行え、バッチ処理と、MacではMaxも使えます。上限は1日ごとではなく1回の書き出しごとです。補正の前にクリップを短くすれば、15秒を大事な箇所に充てられるとメーカーは述べています。",
          "**価格：**開発元の料金ページ（2027年1月1日）では、1月31日まで9.99ドル、以降29.99ドルの買い切りです。表示は米ドルで、決済時に通貨と税が表示されます。",
          "**ライセンス：** 1つのキーで、MacでもWindowsでも、個人利用でも業務利用でも、同時に最大3台のコンピューターで使えます。1.xのアップデートはすべて含まれますが、利用規約によれば、将来のメジャーバージョンへの無料アップグレードをメーカーは約束していません。",
          "**返金：** 30日以内、理由は不要で、メールで依頼します。Proは約週に1回ライセンスをオンラインで確認し、返金されたキーは次の確認でProが無効になります。",
          "**決済：** 2026年8月20日からDodo Paymentsがmerchant of record（請求書上の販売者）です。それ以前の購入はPolar経由でした。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**メーカーによれば、Crispは写真と動画をお使いのパソコン上で同梱のモデルを使って処理し、アップロードすることはなく、分析SDKもクラッシュレポーターも含みません。** [プライバシーポリシー](https://crispvideo.app/legal/privacy/)には、ネットワークをオフにしても、ライセンス認証・アップデート確認・価格確認・オプションのMaxダウンロード以外はすべて動作すると書かれています。",
          "ポリシーが挙げる通信は次のとおりです。ライセンス認証とProの週1回の確認（ライセンスキー、製品ID、デバイス名＝64文字に切り詰めたコンピューター名を送信）、アップデートの確認とダウンロード、MacでのオプションのMaxパック（Hugging Face、GitHub、PyPIから）、Proのないコピーでの価格確認、そして最大6件の匿名カウント（いずれも1台につき最大1回）です。コンピューター名には人名が含まれがちだと、ポリシー自身が注意しています。",
          "Windowsでは、WebView2がない場合にインストーラーがMicrosoftのWebView2をダウンロードします。ウィンドウを描画するWebView2は、ポリシーによれば自らMicrosoftに接続することがあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはメーカーのポリシーを読んだ結果であり、ネットワーク通信を監視して確かめたものではありません。"
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "AIが間違えうること",
        content: "**Crispのモデルは、カメラが捉えなかったものを取り戻すのではなく、もっともらしい細部を補います。メーカー自身が利用規約でそう述べています。**",
        items: [
          "利用規約の第4項（英語から要旨を訳したもの）：モデルは「ソースに実際には存在しない情報を回復するのではなく、もっともらしい細部を再構築する」ものであり、出力は「証拠、法医学的な身元確認、医療や診断の目的、または作り出された細部が誤解を招きうるあらゆる場面で使用してはならない」とされています。",
          "顔：既定のEnhanceに顔専用のモデルはないため、小さな顔やぼやけた顔はやわらかいままです。Maxは顔を含む画像全体の細部を再構築するので、メーカーは顔を等倍で確認するよう勧めています。",
          "文字：Maxは看板やナンバープレートに文字のような記号を描くことがあり、メーカーはその場合Enhanceのほうが安全だとしています。メーカー自身の13本のテープ・フィルム映像のテストでは、高速な2×モデルが5本で文字のような形を描き、「General detail」モデルは1本もありませんでした。このため、2×のテープ処理では既定でディテールモデルを使います。",
          "評価：フレームごとに変わるテクスチャーは静止画では見落としやすいため、一時停止だけでなく再生して確認するようメーカーは勧めています。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらはメーカーの主張とテストです。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**自分の映像を試す前に購入する。**開発元は先に無料版で試すよう勧めています。",
          "**Intel Macで使う。**CrispはApple siliconが必要です。",
          "**Vulkan非対応のPCでAI高画質化を期待する。**通常の拡大になります。",
          "**文字のある映像に高速2×モデルを使う。**看板やナンバーは原寸で確認します。",
          "**静止画だけで判断する。**質感のちらつきは再生しないと分かりません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Topaz Video](/ja/power-local-llm/topaz-video-review)",
            "対応OS": "macOS、Windows",
            "価格／ライセンス": "年299ドルからのサブスクリプション／プロプライエタリ",
            "主な違い": "GPUでのローカル処理に加え、クレジット制のクラウド処理も選べる。選べるモデルが多い"
          },
          {
            "アプリ": "[VideoProc Converter AI](/ja/power-local-llm/videoproc-converter-ai-review)",
            "対応OS": "macOS、Windows",
            "価格／ライセンス": "有料、買い切りまたは年額／プロプライエタリ",
            "主な違い": "変換が中心で、拡大と手ぶれ補正を備える。AIエージェントは自分で設定したLLMサービスを呼び出す"
          },
          {
            "アプリ": "[Vapourkit](/ja/power-local-llm/vapourkit-review)",
            "対応OS": "Windows、Linux",
            "価格／ライセンス": "無料／GPL-3.0（アプリ）",
            "主な違い": "Mac版はない。同梱モデルの多くは商用利用不可"
          },
          {
            "アプリ": "[Waifu2x-Extension-GUI](/ja/power-local-llm/waifu2x-extension-gui-review)",
            "対応OS": "Windows",
            "価格／ライセンス": "個人利用は無料／独自ライセンス",
            "主な違い": "複数のエンジンで画像・GIF・動画を拡大する。商用利用にはPremiumが必要"
          }
        ],
        note: "これらは関連ツールであり、同一の製品ではありません。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Crispはどのファイル形式を開き、どの形式で書き出せますか？",
            a: "メーカーによれば、動画はMP4、MOV、MKV、AVI、WebM、DV、VOB、MTS、M2TSなど、Macでは写真もJPG、PNG、HEIC、AVIFなどを開けます。動画の書き出しはMP4、MOV、MKVで、MacではH.265、H.264、AV1、ProRes、WindowsではH.264が既定です。"
          },
          {
            q: "古いビデオカメラやテープのファイルは開けますか？",
            a: "ファイルであれば開けます。DV、VOB、MOD、TOD、MTS、M2TSに対応しています。まだテープにある映像は、先にファイルへ取り込む必要があるとメーカーは述べています。"
          },
          {
            q: "拡大で音や同期は変わりますか？",
            a: "いいえ、とメーカーは述べています。音声はそのままコピーされ、フレームを足して高いフレームレートにしても、時間がずれることはありません。"
          },
          {
            q: "Proのキーを別のコンピューターに移すには？",
            a: "Crispの上部にある「Pro ✓」をクリックし、「Release this Mac」（Windowsでは「Release this PC」）を押します。コンピューターを紛失・故障した場合は、メーカーにメールすると枠を解放してくれます。"
          },
          {
            q: "スマートフォン版はありますか？",
            a: "いいえ。メーカーはCrispをMacとWindows向けのAI拡大・補正ツールと説明しており、スマートフォン向けではありません。スマートフォン向けのCrisp写真・動画アプリは別の会社の別製品だと述べています。"
          },
          {
            q: "アプリは何語ですか？",
            a: "英語です。メーカーのドイツ語・スペイン語・ブラジルポルトガル語・日本語のページはアプリをそれぞれの言語で説明していますが、アプリ本体は英語だとメーカーは述べています。日本語の説明は、上の入手方法の表や出典に挙げたメーカーの日本語ページで読めます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Crisp Videoは、最近更新された買い切り型の選択肢で、お使いのMacまたはWindows PCの上で動画を拡大・修復でき、アカウントは不要で、メーカーによればアップロードもありません。無料版は手持ちの素材で試せますが、AI書き出しは15秒で終わるため、大事なクリップで試してください。使う前にApple SiliconまたはVulkan対応のグラフィックスがあるかを確認し、メーカー自身の利用規約が出力を証拠として使うことを除外している点にも留意してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "Crisp Videoのページ：[ホーム](https://crispvideo.app/ja/)、[価格](https://crispvideo.app/pricing/)、[無料かProか](https://crispvideo.app/ja/free-or-pro/)、[ファクト](https://crispvideo.app/facts/)、[ダウンロード](https://crispvideo.app/ja/download/)、[Windows](https://crispvideo.app/windows/)、[サポート](https://crispvideo.app/support/)、[会社概要](https://crispvideo.app/about/)。いずれも2026年12月29日に確認。",
          "[プライバシーポリシー](https://crispvideo.app/legal/privacy/)、[利用規約](https://crispvideo.app/legal/terms/)、[返金ポリシー](https://crispvideo.app/legal/refunds/)。いずれも2026年12月29日に確認。",
          "メーカーのモデル解説とガイド：[Real-ESRGAN x4v3とWDN](https://crispvideo.app/learn/realesr-general-x4v3/)、[RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/)、[Topazとの比較](https://crispvideo.app/vs/topaz-alternative-mac/)、[Mac向け動画エンハンサーのガイド](https://crispvideo.app/best/ai-video-enhancer-mac/)。いずれも2026年12月29日に確認。",
          "[GitHubのリリースファイル](https://github.com/mattkerr09/crisp-site/releases/tag/v1)：インストーラーのアップロード日。2027年1月1日にGitHub APIで確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Topaz Videoレビュー](/ja/power-local-llm/topaz-video-review) — クラウド処理も選べるサブスクリプション型の動画アップスケーラー。",
          "[VideoProc Converter AIレビュー](/ja/power-local-llm/videoproc-converter-ai-review) — WindowsとMac向けの、AI拡大を備えた変換ツール。",
          "[Vapourkitレビュー](/ja/power-local-llm/vapourkit-review) — WindowsとLinux向けの無料GPL-3.0動画アップスケーラー。",
          "[Outlierレビュー](/ja/power-local-llm/outlier-review) — 同じメーカーのローカルチャットアプリ。",
          "[ローカルAIソフトのディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "Crisp Video评测：Mac和PC的本地AI视频放大工具",
    seoTitle: "Crisp Video评测：Mac和PC的本地AI视频放大工具",
    intro: "Crisp Video 是 Kerr & Company LLC 推出的 Mac 和 Windows 应用，用在你自己电脑上运行的 AI 模型把视频放大到 4K、降噪并修复，还能在时间线上剪辑片段。据开发商[价格页](https://crispvideo.app/pricing/)，Pro 在 1 月 31 日前一次性 $9.99，之后为 $29.99（2027 年 1 月 1 日读取）；免费版导出 AI 增强视频每次最多 15 秒并带小标记，Pro 去除这两项限制。在 Windows 上，AI 放大使用支持 Vulkan 的显卡，厂商的 [Windows 页面](https://crispvideo.app/windows/)是这样说明的；其他电脑会得到不带 AI 的普通放大。最新安装包版本为 1.0.2709，GitHub 显示于 2026 年 12 月 31 日上传。",
    metaDescription: "Crisp Video 评测：适用于 Mac 和 Windows 的本地 AI 视频放大软件，把旧影像修复至 4K，可在时间线上剪辑，Pro 一次性购买。",
    twitterDescription: "Crisp Video 在你的 Mac 或 PC 上把旧视频修复放大到 4K，并在时间线上剪辑。Pro 一次付费。",
    audience: "适合手上有老旧或低分辨率视频、想找离线放大工具，并希望先弄清免费版上限、硬件要求和价格的读者。",
    readTime: "阅读约7分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Crisp Video评测",
    targetKeywords: [
      "crisp video 评测",
      "crisp video 测评",
      "crisp video upscaler",
      "crispvideo.app",
      "AI 视频放大 离线",
      "视频放大软件 Mac Windows 买断",
      "topaz video 替代 买断"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**Crisp Video 用在你自己的 Mac 或 Windows 电脑上本地运行的 AI 模型，把视频放大到 4K、降噪并修复；Pro 为一次性购买。** **免费版可把增强后的视频导出到 15 秒，在 Windows 上 AI 放大使用支持 Vulkan 的显卡。**",
    quickAnswerTop: {
      zh: {
        question: "Crisp Video 能在我的电脑上运行吗？",
        answer: "Mac 上只支持 Apple Silicon（M1 或更新）且系统为 macOS 14 或更高；Windows 上需要 64 位的 Windows 10 或 11；两者都需要约 12 GB 的可用磁盘空间。不支持 Intel 的 Mac。",
        bullets: [
          "据厂商称，免费版无需账户。",
          "可在时间线上剪辑；照片功能仅限 Mac。",
          "Pro 为一次性购买，提供 30 天退款。",
          "据厂商称可离线运行；例外见“数据流向与隐私”。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Crisp Video 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 Crisp Video？",
        anchor: "what-is-crisp-video"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "运行要求与限制",
        anchor: "requirements"
      },
      {
        label: "如何用 Crisp 放大视频",
        anchor: "setup"
      },
      {
        label: "厂商描述的功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "免费版、Pro 与许可证",
        anchor: "pricing"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "AI 可能出错的地方",
        anchor: "output-limits"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Video 是一款适用于 Mac 和 Windows 的桌面应用，用在你自己电脑上运行的 AI 模型把旧视频放大到 4K、降噪并修复，还能在时间线上剪辑片段。"
          },
          {
            type: "plain-terms",
            text: "把一段老旧或低分辨率的视频拖进应用，Crisp 会在你自己的电脑上生成一份更大、更干净的副本，而不是把它发送到某个网站。"
          }
        ],
        items: [
          "版本：1.0.2709，2026 年 12 月 31 日上传至 GitHub。",
          "模型：普通放大用 Real-ESRGAN，慢动作和更流畅的运动用 RIFE v4.6，另有一个可选的 SeedVR2 模型包 Max，仅限 Mac，包含在 Pro 中。",
          "许可：闭源，内含开源组件；没有找到应用本身的源代码。",
          "数据：据厂商称，你的媒体文件不会离开你的电脑；厂商列出了六类网络访问，从许可证检查到可选的 Max 下载。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测基于厂商的网页、使用条款和隐私政策，以及 GitHub 的发布日期数据，查阅于 2026 年 12 月 29 日。PromptQuorum 没有安装或运行 Crisp，也没有查看它的输出效果。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Crisp Video 之前",
        content: "**请先确认四件事：免费版的 15 秒上限、Windows 上的显卡驱动、Mac 上 Max 所需的内存，以及使用条款中关于虚构细节的警告。**",
        items: [
          "免费版：放大、修复或上色后的导出在 15 秒处截止，视频和 GIF 导出带一个小标记；Pro 两者都去掉，厂商在首页和定价页面都有说明（详见“免费版、Pro 与许可证”）。",
          "Windows：AI 放大、慢动作和更流畅的运动需要支持 Vulkan 的显卡；厂商的 [Windows 页面](https://crispvideo.app/windows/)称 2016 年以来的大多数电脑都具备，并建议先试用免费版。",
          "Mac：据厂商自己的测量，在 macOS 14 上放大耗时约为 macOS 15 或更高版本的 1.5 倍，视频版 Max 需要 48 GB 内存（见“运行要求与限制”）。",
          "使用条款与输出：使用条款排除了把输出用作证据；在厂商自己的磁带测试中，快速的 2× 模型在 13 段素材里有 5 段画出了类似字母的形状，因此请用原始尺寸检查人脸和文字（见“AI 可能出错的地方”）。",
          "替代方案：[Topaz Video](/zh/power-local-llm/topaz-video-review) 仅提供订阅；[Vapourkit](/zh/power-local-llm/vapourkit-review) 在 Windows 和 Linux 上免费。"
        ],
        note: "查阅于 2026 年 12 月 29 日。"
      },
      overview: {
        id: "what-is-crisp-video",
        title: "什么是 Crisp Video？",
        content: [
          "**Crisp Video 是一款桌面应用，用在你自己电脑上运行的 AI 模型修复、降噪并把老旧或低分辨率视频放大到 4K，然后在时间线上剪辑。** 在 Mac 上它还能放大照片。厂商页面介绍了剪切、稳定、减速、压缩和转换片段的工具。",
          "据厂商的[关于页面](https://crispvideo.app/about/)和[使用条款](https://crispvideo.app/legal/terms/)，它由位于密歇根州大急流城的有限责任公司 Kerr & Company LLC 开发，负责人是 Matthew Kerr。同一家公司还发布本地聊天应用 [Outlier](/zh/power-local-llm/outlier-review)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: "**两个安装包都从厂商网站下载；Windows 版也可以在 Microsoft Store 获取。**",
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "macOS 14 或更高（Apple Silicon）",
            "说明": "[Mac 版下载](https://crispvideo.app/download/)：约 107 MB 的 .dmg，据厂商称已通过 Apple 公证"
          },
          {
            "项目": "Windows 10 或 11，64 位",
            "说明": "[Windows 版下载](https://crispvideo.app/download/)：.exe 安装包，据厂商称由 Kerr & Company LLC 签名；也可在 [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m) 获取；若电脑没有 WebView2，安装时会下载微软的 WebView2"
          },
          {
            "项目": "网站",
            "说明": "[crispvideo.app](https://crispvideo.app/)"
          },
          {
            "项目": "发布文件",
            "说明": "安装包托管在 [GitHub 发布页](https://github.com/mattkerr09/crisp-site/releases)"
          },
          {
            "项目": "源代码",
            "说明": "未找到；GitHub 仓库只包含网站和下载文件"
          },
          {
            "项目": "隐私政策",
            "说明": "[Crisp 隐私政策](https://crispvideo.app/legal/privacy/)：同时适用于应用和网站"
          }
        ],
        note: "Mac 和 Windows 版本均为 1.0.2709，GitHub 显示安装包于 2026 年 12 月 31 日上传。阅读于 2027 年 1 月 1 日。"
      },
      requirements: {
        id: "requirements",
        title: "运行要求与限制",
        content: "**Crisp 需要运行 macOS 14 或更高版本的 Apple Silicon Mac，或运行 Windows 10 或 11 的 64 位电脑，并有约 12 GB 的可用磁盘空间。**",
        items: [
          "Mac：Apple Silicon（M1 或更新）和 macOS 14 或更高。从 macOS 15 起放大使用 Core ML；在 macOS 14 上运行另一个引擎，据厂商的[下载页面](https://crispvideo.app/download/)耗时约为 1.5 倍。",
          "Windows：Windows 10 或 11，64 位。AI 放大、慢动作和更流畅的运动需要支持 Vulkan 的显卡；否则 Crisp 只做普通放大，并在应用内提示。",
          "磁盘空间：约 12 GB 可用空间，长视频需要更多。Max 模型包是一次性下载，约 4.6 GB。",
          "内存：厂商没有给出应用本身的数值。Photo Max 需要 16 GB 或更多，Video Max 需要 48 GB 或更多；据厂商称，视频在 64 GB 下更从容。",
          "Max：仅限 Mac，包含在 Pro 中；Windows 版没有 Max。在 M1 Ultra 上，厂商测得每百万像素约 36 秒，并建议为 5 秒的 1080p 预留约 3 小时。",
          "速度：在 M1 Ultra 上，厂商把一段 40 秒的 1080p 手机视频在 3 分 26 秒内转成 4K（Crisp 1.0.1777，2026 年 11 月 2 日），并称 MacBook Air 会更慢。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何用 Crisp 放大视频",
        content: [
          "**步骤依据开发商的[支持页面](https://crispvideo.app/support/)。**"
        ],
        numberedItems: [
          "下载 Mac 或 Windows 安装包并打开 Crisp。",
          "把视频拖到窗口中，或点击 Import。",
          "如果片段只在 Media 中，点击 Add to timeline。",
          "在时间线上选中片段，在 Tools 中选择 Enhance 并点击 Run。",
          "选择 Export，确认格式后点击 Export video。",
          "已购买 Pro？点击 Unlock Pro，输入邮件中的密钥并联网点击 Activate。"
        ]
      },
      features: {
        id: "key-features",
        title: "厂商描述的功能",
        content: [
          "**以下是开发商页面描述的功能。**"
        ],
        items: [
          "**Enhance** 把视频放大到 4K 并降噪；由 Crisp 选择模型，或由你自己设置 Denoise。厂商把 Real-ESRGAN 列为普通放大模型。",
          "**Restore** 选项包括除尘修复（比较相邻帧，抹去只出现在某一帧的斑点）和低光提亮（放大前先抬升暗部）。",
          "**慢动作**（2×、4×、8×）和**更流畅的运动**用 RIFE v4.6 插入帧；在电脑上需要支持 Vulkan 的显卡。",
          "**时间线与 Auto-Montage：** 排列、剪切和拆分片段，最高导出 4K；Auto-Montage 可以挑选精彩片段，或按你的音乐剪辑。",
          "免费版的**其他工具**：剪切、裁剪、变速、字幕、转换、压缩、静音、循环和 GIF 导出。",
          "**照片（仅限 Mac）：** 免费版可逐张放大照片，不带标记；Photo Max 在内存低于 32 GB 时短边可达 1080 像素，32 GB 时为 1440，64 GB 起为 2160。",
          "**Max（Mac，Pro）：** 基于 SeedVR2 的慢速生成式修复，厂商称其“用于关键的那几秒”。",
          "**批量处理（Pro）：** 把整个文件夹加入队列；免费版一次处理一个文件。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**旧摄像机文件。**打开 DV、VOB、MTS 或 MOD 文件并运行 Enhance。",
          "**慢动作。**用 RIFE v4.6 做 2、4、8 倍慢动作。",
          "**快速剪辑。**在时间线上裁剪、分割片段，最高导出 4K。",
          "**精彩集锦。**Auto-Montage 可挑选亮点或按音乐剪切。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "免费版、Pro 与许可证",
        content: "**免费版无需账号、无使用期限，但 AI 增强导出限 15 秒；Pro 一次付费。**",
        items: [
          "**免费：** 完整的编辑器和预览；除增强后的视频（放大、修复或上色）外，每次导出都是完整时长，增强后的视频每次导出在 15 秒处截断；视频和 GIF 导出带有一个小的“crispvideo.app”标记；Mac 上的照片放大不带标记，一次一张。",
          "**Pro：** 增强后的导出为完整时长、无标记，支持批量处理，Mac 上还有 Max。上限按每次导出计算，而不是按天；据厂商称，增强前先把片段剪短，就能把这 15 秒用在你在意的那一段。",
          "**价格：**据开发商价格页（2027 年 1 月 1 日），1 月 31 日前一次性 $9.99，之后 $29.99。价格以美元计，结账时显示你的货币和当地税费。",
          "**许可证：** 一个密钥最多可同时用于三台电脑，Mac 或 Windows 均可，个人或商用均可。所有 1.x 更新都包含在内，但据使用条款，厂商不承诺未来的大版本免费升级。",
          "**退款：** 30 天内无需理由，通过电子邮件申请。Pro 大约每周在线检查一次许可证，已退款的密钥会在下次检查时关闭 Pro。",
          "**支付：** 自 2026 年 8 月 20 日起，Dodo Payments 担任 merchant of record（账单上的卖方）；此前的购买经由 Polar。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据厂商称，Crisp 在你自己的电脑上用内置模型处理照片和视频，不会上传，也不含任何分析 SDK 或崩溃报告工具。** [隐私政策](https://crispvideo.app/legal/privacy/)称，关闭网络后，除许可证激活、更新检查、价格查询和可选的 Max 下载外，其余功能都能正常使用。",
          "政策列出了这些连接：许可证激活和 Pro 的每周检查，会发送许可证密钥、产品标识和设备名称（即截断为 64 个字符的电脑名称）；更新检查和下载；在 Mac 上从 Hugging Face、GitHub 和 PyPI 获取可选的 Max 模型包；在没有 Pro 的副本上查询价格；以及最多六项匿名计数，每项每台电脑最多一次。政策本身指出，电脑名称里常常含有人名。",
          "在 Windows 上，如果缺少 WebView2，安装程序会下载微软的 WebView2；据政策，负责绘制窗口的 WebView2 可能会自行联系微软。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上内容来自阅读厂商的政策，而不是监控网络流量。"
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "AI 可能出错的地方",
        content: "**Crisp 的模型补上的是看似合理的细节，而不是找回相机没有拍到的内容；厂商在使用条款中自己也这样说。**",
        items: [
          "使用条款第 4 条（此处据英文意译）：模型“重建看似合理的细节，而不是恢复源文件中实际缺失的信息”，输出“不得用作证据、司法鉴定识别、医疗或诊断用途，或任何虚构细节可能造成误导的场合”。",
          "人脸：默认的 Enhance 没有人脸模型，因此很小或模糊的脸仍会偏软。Max 会在整个画面（包括人脸）中重建细节，所以厂商建议用原始尺寸检查人脸。",
          "文字：Max 可能在标牌或车牌上画出类似字母的字符，厂商称 Enhance 在这方面更稳妥。在厂商自己对 13 段磁带和胶片素材的测试中，快速的 2× 模型在 5 段里画出了类似字母的形状，“General detail”模型一段也没有；因此 2× 磁带任务默认使用细节模型。",
          "评估：厂商建议播放结果而不是只暂停查看，因为帧与帧之间变化的纹理在静态画面里容易被忽略。"
        ],
        callouts: [
          {
            type: "note",
            text: "这些是厂商的说法和测试。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**没试过自己的素材就付费。**开发商建议先用免费版试。",
          "**使用 Intel Mac。**Crisp 需要 Apple silicon。",
          "**指望不支持 Vulkan 的电脑做 AI 放大。**只会做普通放大。",
          "**对含文字画面使用快速 2× 模型。**请在原尺寸下检查招牌和车牌。",
          "**只看一帧静止画面。**纹理抖动要播放才看得出。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Topaz Video](/zh/power-local-llm/topaz-video-review)",
            "平台": "macOS、Windows",
            "价格／许可证": "订阅，每年 $299 起／专有",
            "主要区别": "GPU 本地渲染，另可用积分进行云端渲染；可选模型更多"
          },
          {
            "应用": "[VideoProc Converter AI](/zh/power-local-llm/videoproc-converter-ai-review)",
            "平台": "macOS、Windows",
            "价格／许可证": "付费，买断或按年／专有",
            "主要区别": "以转换为主，带放大和防抖；其 AI 代理会调用你自己配置的 LLM 服务"
          },
          {
            "应用": "[Vapourkit](/zh/power-local-llm/vapourkit-review)",
            "平台": "Windows、Linux",
            "价格／许可证": "免费／GPL-3.0（应用）",
            "主要区别": "没有 Mac 版；多数内置模型不可商用"
          },
          {
            "应用": "[Waifu2x-Extension-GUI](/zh/power-local-llm/waifu2x-extension-gui-review)",
            "平台": "Windows",
            "价格／许可证": "个人使用免费／自有许可证",
            "主要区别": "用多个引擎放大图片、GIF 和视频；商用需要 Premium"
          }
        ],
        note: "这些是相关工具，不是相同的产品。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Crisp 能打开和导出哪些文件格式？",
            a: "据厂商称，它能打开 MP4、MOV、MKV、AVI、WebM、DV、VOB、MTS 和 M2TS 等视频，在 Mac 上还能打开 JPG、PNG、HEIC 和 AVIF 等照片。视频导出为 MP4、MOV 或 MKV：Mac 上可选 H.265、H.264、AV1 或 ProRes，Windows 上默认 H.264。"
          },
          {
            q: "能打开旧摄像机和磁带的文件吗？",
            a: "可以，只要是文件：它能打开 DV、VOB、MOD、TOD、MTS 和 M2TS。据厂商称，仍在磁带上的影片需要先转存为文件。"
          },
          {
            q: "放大会改变声音或音画同步吗？",
            a: "不会，据厂商称：音频原样复制，从不在时间上偏移，即使你为了更高的帧率而插入帧也一样。"
          },
          {
            q: "如何把 Pro 密钥转到另一台电脑？",
            a: "点击 Crisp 顶部的“Pro ✓”，再点“Release this Mac”（Windows 上是“Release this PC”）。如果电脑丢失或损坏，给厂商发电子邮件，对方会释放名额。"
          },
          {
            q: "有手机版吗？",
            a: "没有。厂商把 Crisp 描述为面向 Mac 和 Windows 的 AI 放大和增强工具，而不是手机应用，并称面向手机的 Crisp 照片和视频应用是另一家公司的另一款产品。"
          },
          {
            q: "应用是什么语言？",
            a: "英文。厂商的德语、西班牙语、巴西葡萄牙语和日语页面用这些语言介绍应用，但据厂商称应用本身是英文；PromptQuorum 没有找到厂商的法语、中文、阿拉伯语或韩语页面。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Crisp Video 是一款近期有更新的买断式选择，可以在你自己的 Mac 或 Windows 电脑上放大和修复视频，无需账户，据厂商称也不会上传任何内容。免费版让你用自己的素材试用，但 AI 导出会在 15 秒处截止，所以请用最关键的那段素材来试。使用前请确认你有 Apple Silicon 或支持 Vulkan 的显卡，并注意厂商自己的使用条款排除了把输出用作证据。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "Crisp Video 页面：[首页](https://crispvideo.app/)、[定价](https://crispvideo.app/pricing/)、[免费还是 Pro](https://crispvideo.app/free-vs-pro/)、[事实说明](https://crispvideo.app/facts/)、[下载](https://crispvideo.app/download/)、[Windows](https://crispvideo.app/windows/)、[支持](https://crispvideo.app/support/)和[关于](https://crispvideo.app/about/)，均查阅于 2026 年 12 月 29 日。",
          "[隐私政策](https://crispvideo.app/legal/privacy/)、[使用条款](https://crispvideo.app/legal/terms/)和[退款政策](https://crispvideo.app/legal/refunds/)，均查阅于 2026 年 12 月 29 日。",
          "厂商的模型说明和指南：[Real-ESRGAN x4v3 与 WDN](https://crispvideo.app/learn/realesr-general-x4v3/)、[RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/)、[与 Topaz 的对比](https://crispvideo.app/vs/topaz-alternative-mac/)以及 [Mac 视频增强工具指南](https://crispvideo.app/best/ai-video-enhancer-mac/)，均查阅于 2026 年 12 月 29 日。",
          "[GitHub 发布文件](https://github.com/mattkerr09/crisp-site/releases/tag/v1)：安装包的上传日期，于 2027 年 1 月 1 日通过 GitHub API 读取。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Topaz Video 评测](/zh/power-local-llm/topaz-video-review) — 带可选云端渲染的订阅制视频放大工具。",
          "[VideoProc Converter AI 评测](/zh/power-local-llm/videoproc-converter-ai-review) — 面向 Windows 和 Mac、带 AI 放大的转换工具。",
          "[Vapourkit 评测](/zh/power-local-llm/vapourkit-review) — 面向 Windows 和 Linux 的免费 GPL-3.0 视频放大工具。",
          "[Outlier 评测](/zh/power-local-llm/outlier-review) — 同一厂商的本地聊天应用。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "مراجعة Crisp Video: مكبّر فيديو بذكاء اصطناعي محلي",
    seoTitle: "مراجعة Crisp Video: مكبّر فيديو بذكاء اصطناعي محلي",
    intro: "Crisp Video تطبيق لنظامي Mac وWindows من شركة Kerr & Company LLC، يكبّر مقاطع الفيديو حتى 4K ويزيل الضوضاء ويرمّمها بنماذج ذكاء اصطناعي تعمل على حاسوبك أنت، ويتيح أيضًا تحرير المقاطع على خط زمني. بحسب [صفحة الأسعار](https://crispvideo.app/pricing/) لدى الشركة، يبلغ سعر Pro ‏9.99 دولارًا مرة واحدة حتى 31 يناير ثم 29.99 دولارًا (قُرئت في 1 يناير 2027)؛ وتصدّر النسخة المجانية الفيديو المحسَّن بالذكاء الاصطناعي حتى 15 ثانية في كل مرة مع علامة صغيرة، ويزيل Pro الأمرين. وفي Windows يستخدم مكبّر الذكاء الاصطناعي بطاقة رسومات تدعم Vulkan، كما تذكر [صفحة Windows](https://crispvideo.app/windows/) لدى الجهة المطوّرة؛ وتحصل الأجهزة الأخرى على تكبير عادي بلا ذكاء اصطناعي. أحدث المثبّتات هي الإصدار 1.0.2709، ويظهر على GitHub أنها رُفعت في 31 ديسمبر 2026.",
    metaDescription: "مراجعة Crisp Video: أداة ذكاء اصطناعي محلية لرفع دقة الفيديو على Mac وWindows، ترمم حتى 4K وتعدّل على خط زمني؛ وPro بدفعة واحدة.",
    twitterDescription: "يرمم Crisp Video الفيديوهات القديمة ويرفع دقتها حتى 4K على جهازك ويعدّل المقاطع على خط زمني. وPro بدفعة واحدة.",
    audience: "لمن لديهم مقاطع فيديو قديمة أو منخفضة الدقة، ويبحثون عن مكبّر يعمل دون إنترنت، ويريدون التحقق مسبقًا من حد النسخة المجانية والعتاد والسعر.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Crisp Video",
    targetKeywords: [
      "مراجعة crisp video",
      "crisp video تقييم",
      "crisp video upscaler",
      "crispvideo.app",
      "تكبير الفيديو بالذكاء الاصطناعي دون إنترنت",
      "برنامج تكبير الفيديو Mac Windows دفع لمرة واحدة",
      "بديل topaz video دون اشتراك"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**يكبّر Crisp Video مقاطع الفيديو حتى 4K ويزيل الضوضاء ويرمّمها بنماذج ذكاء اصطناعي تعمل محليًا على جهاز Mac أو حاسوب Windows الخاص بك، وPro شراء لمرة واحدة.** **تصدّر النسخة المجانية الفيديو المحسَّن حتى 15 ثانية، وفي Windows يستخدم مكبّر الذكاء الاصطناعي بطاقة رسومات تدعم Vulkan.**",
    quickAnswerTop: {
      ar: {
        question: "هل سيعمل Crisp Video على جهازي؟",
        answer: "على Mac فقط مع Apple Silicon (M1 أو أحدث) ونظام macOS 14 أو أحدث؛ وعلى Windows مع Windows 10 أو 11 بنظام 64 بت، وفي الحالتين نحو 12 GB من المساحة الحرة على القرص. أجهزة Mac ذات معالج Intel غير مدعومة.",
        bullets: [
          "نسخة مجانية دون حساب، بحسب الجهة المطوّرة.",
          "تحرير على خط زمني؛ والصور على Mac فقط.",
          "Pro شراء لمرة واحدة مع استرداد خلال 30 يومًا.",
          "يعمل دون إنترنت بحسب الجهة المطوّرة؛ والاستثناءات تحت «مسار البيانات والخصوصية»."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Crisp Video",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Crisp Video؟",
        anchor: "what-is-crisp-video"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات والقيود",
        anchor: "requirements"
      },
      {
        label: "طريقة رفع دقة فيديو باستخدام Crisp",
        anchor: "setup"
      },
      {
        label: "الميزات التي تصفها الجهة المطوّرة",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "النسخة المجانية وPro والترخيص",
        anchor: "pricing"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "ما قد يخطئ فيه الذكاء الاصطناعي",
        anchor: "output-limits"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Video تطبيق مكتبي لنظامي Mac وWindows يكبّر مقاطع الفيديو القديمة حتى 4K ويزيل الضوضاء ويرمّمها بنماذج ذكاء اصطناعي تعمل على حاسوبك أنت، ويتيح أيضًا تحرير المقاطع على خط زمني."
          },
          {
            type: "plain-terms",
            text: "تسحب مقطعًا قديمًا أو منخفض الدقة إلى التطبيق، فينتج Crisp على حاسوبك نسخة أكبر وأنقى، بدل إرساله إلى موقع على الإنترنت."
          }
        ],
        items: [
          "الإصدار: 1.0.2709، رُفع على GitHub في 31 ديسمبر 2026.",
          "النماذج: Real-ESRGAN للتكبير العادي، وRIFE v4.6 للحركة البطيئة والحركة الأكثر سلاسة، وحزمة اختيارية من SeedVR2 اسمها Max، لنظام Mac فقط وتأتي ضمن Pro.",
          "الترخيص: مغلق المصدر مع مكوّنات مفتوحة المصدر مضمّنة؛ ولم يُعثر على الشيفرة المصدرية للتطبيق.",
          "البيانات: بحسب الجهة المطوّرة لا تغادر ملفاتك حاسوبك؛ وتسرد ستة أنواع من الوصول إلى الشبكة، من فحوص الترخيص إلى تنزيل Max الاختياري."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى صفحات الجهة المطوّرة وشروط الاستخدام وسياسة الخصوصية وإلى تواريخ الإصدار على GitHub، وقد قُرئت في 29 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Crisp ولم تشغّله ولم ترَ نتائجه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Crisp Video",
        content: "**تحقق أولًا من أربعة أمور: حد 15 ثانية في النسخة المجانية، وتعريف بطاقة الرسومات في Windows، والذاكرة التي يطلبها Max على Mac، وتحذير شروط الاستخدام من التفاصيل المختلقة.**",
        items: [
          "النسخة المجانية: ينتهي التصدير المكبَّر أو المرمَّم أو الملوَّن عند 15 ثانية ويحمل تصدير الفيديو وGIF علامة صغيرة؛ وتزيل Pro الأمرين، وتذكر الجهة المطوّرة ذلك في صفحتيها الرئيسية والأسعار (التفاصيل تحت «النسخة المجانية وPro والترخيص»).",
          "Windows: يحتاج التكبير بالذكاء الاصطناعي والحركة البطيئة والحركة الأكثر سلاسة إلى بطاقة رسومات تدعم Vulkan؛ وبحسب [صفحة Windows](https://crispvideo.app/windows/) لدى الجهة المطوّرة تتوفر في معظم الأجهزة منذ 2016، وتنصح بتجربة النسخة المجانية أولًا.",
          "Mac: يستغرق التكبير على macOS 14 نحو 1.5 مرة ضعف الوقت على macOS 15 أو أحدث بحسب قياس الجهة المطوّرة نفسها، ويطلب Max للفيديو ذاكرة 48 GB (انظر «المتطلبات والقيود»).",
          "الشروط والمخرجات: تستبعد شروط الاستخدام الاعتماد على المخرجات دليلًا، وفي اختبار الجهة المطوّرة نفسها على الأشرطة رسم النموذج السريع 2× أشكالًا تشبه الحروف في 5 مقاطع من أصل 13؛ لذا افحص الوجوه والنصوص بالحجم الكامل (انظر «ما قد يخطئ فيه الذكاء الاصطناعي»).",
          "البدائل: [Topaz Video](/ar/power-local-llm/topaz-video-review) متاح بالاشتراك فقط؛ و[Vapourkit](/ar/power-local-llm/vapourkit-review) مجاني لنظامي Windows وLinux."
        ],
        note: "قُرئ في 29 ديسمبر 2026."
      },
      overview: {
        id: "what-is-crisp-video",
        title: "ما هو Crisp Video؟",
        content: [
          "**Crisp Video تطبيق مكتبي يرمّم مقاطع الفيديو القديمة أو منخفضة الدقة ويزيل ضوضاءها ويكبّرها حتى 4K بنماذج ذكاء اصطناعي تعمل على حاسوبك أنت، ثم يحرّرها على خط زمني.** وعلى Mac يكبّر الصور أيضًا. وتصف صفحات الجهة المطوّرة أدوات لقص المقاطع وتثبيتها وإبطائها وضغطها وتحويلها.",
          "بحسب [صفحة «من نحن»](https://crispvideo.app/about/) و[شروط الاستخدام](https://crispvideo.app/legal/terms/) لدى الجهة المطوّرة، تطوّره شركة Kerr & Company LLC، وهي شركة ذات مسؤولية محدودة في غراند رابيدز بولاية ميشيغان يقودها Matthew Kerr. وتصدر الشركة نفسها [Outlier](/ar/power-local-llm/outlier-review)، وهو تطبيق محادثة محلي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: "**تنزّل المثبّتين من موقع الجهة المطوّرة؛ وتطبيق Windows متوفر أيضًا في Microsoft Store.**",
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "macOS 14 أو أحدث (Apple Silicon)",
            "التفاصيل": "[تنزيل Mac](https://crispvideo.app/download/): ملف .dmg بحجم نحو 107 MB، وموثَّق من Apple بحسب الجهة المطوّرة"
          },
          {
            "البند": "Windows 10 أو 11، 64 بت",
            "التفاصيل": "[تنزيل Windows](https://crispvideo.app/download/): مثبّت .exe موقَّع من Kerr & Company LLC بحسب الجهة المطوّرة؛ ومتوفر أيضًا في [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m)؛ وينزّل WebView2 من Microsoft أثناء التثبيت إن لم يكن موجودًا"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[crispvideo.app](https://crispvideo.app/)"
          },
          {
            "البند": "ملفات الإصدار",
            "التفاصيل": "تستضيف [إصدارات GitHub](https://github.com/mattkerr09/crisp-site/releases) المثبّتات"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "لم يُعثر عليها؛ ويحتوي مستودع GitHub على الموقع وملفات التنزيل"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[سياسة خصوصية Crisp](https://crispvideo.app/legal/privacy/): تشمل التطبيق والموقع"
          }
        ],
        note: "الإصدار 1.0.2709 لنظامي Mac وWindows؛ ويظهر على GitHub أن المثبّتين رُفعا في 31 ديسمبر 2026. قُرئ في 1 يناير 2027."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات والقيود",
        content: "**يحتاج Crisp إلى جهاز Mac بمعالج Apple Silicon ونظام macOS 14 أو أحدث، أو حاسوب 64 بت بنظام Windows 10 أو 11، مع نحو 12 GB من المساحة الحرة على القرص.**",
        items: [
          "Mac: معالج Apple Silicon (M1 أو أحدث) ونظام macOS 14 أو أحدث. ابتداءً من macOS 15 يستخدم التكبير Core ML؛ وعلى macOS 14 يعمل محرك آخر يستغرق نحو 1.5 مرة ضعف الوقت بحسب [صفحة التنزيل](https://crispvideo.app/download/) لدى الجهة المطوّرة.",
          "Windows: نظام Windows 10 أو 11، 64 بت. يحتاج التكبير بالذكاء الاصطناعي والحركة البطيئة والحركة الأكثر سلاسة إلى بطاقة رسومات تدعم Vulkan؛ وإلا يجري Crisp تكبيرًا عاديًا وينبّه إلى ذلك داخل التطبيق.",
          "مساحة القرص: نحو 12 GB حرة، وأكثر للفيديوهات الطويلة. حزمة Max تنزيل لمرة واحدة بحجم نحو 4.6 GB.",
          "الذاكرة: لا تذكر الجهة المطوّرة رقمًا للتطبيق نفسه. يطلب Photo Max ذاكرة 16 GB أو أكثر، وVideo Max ذاكرة 48 GB أو أكثر؛ ويعمل الفيديو براحة أكبر مع 64 GB بحسب الجهة المطوّرة.",
          "Max: لنظام Mac فقط ويأتي ضمن Pro؛ ولا يتوفر في تطبيق Windows. على M1 Ultra قاست الجهة المطوّرة نحو 36 ثانية لكل ميغابكسل، وتنصح بتوقّع نحو 3 ساعات لخمس ثوانٍ من 1080p.",
          "السرعة: على M1 Ultra حوّلت الجهة المطوّرة مقطع هاتف مدته 40 ثانية بدقة 1080p إلى 4K في 3 دقائق و26 ثانية (Crisp 1.0.1777، 2 نوفمبر 2026)، وتقول إن MacBook Air أبطأ."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة رفع دقة فيديو باستخدام Crisp",
        content: [
          "**يتبع الترتيب [صفحة الدعم](https://crispvideo.app/support/) لدى الشركة.**"
        ],
        numberedItems: [
          "نزّل مثبّت Mac أو Windows وافتح Crisp.",
          "اسحب فيديو إلى النافذة أو اضغط Import.",
          "إن كان المقطع في Media فقط، فاضغط Add to timeline.",
          "حدّد المقطع على الخط الزمني، واختر Enhance من Tools ثم اضغط Run.",
          "اختر Export وتأكد من الصيغة ثم اضغط Export video.",
          "هل اشتريت Pro؟ اضغط Unlock Pro وأدخل المفتاح المرسل بالبريد وفعّله وأنت متصل."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات التي تصفها الجهة المطوّرة",
        content: [
          "**هذه هي الوظائف التي تصفها صفحات الشركة.**"
        ],
        items: [
          "**Enhance** يكبّر الفيديو حتى 4K ويزيل ضوضاءه؛ يختار Crisp نموذجًا، أو تضبط Denoise بنفسك. وتذكر الجهة المطوّرة Real-ESRGAN مكبّرًا عاديًا.",
          "تشمل خيارات **Restore** إصلاح الغبار، الذي يقارن الإطارات المجاورة لمحو بقعة تظهر في إطار واحد فقط، وتفتيح الإضاءة المنخفضة الذي يرفع الظلال قبل التكبير.",
          "**الحركة البطيئة** (2× أو 4× أو 8×) و**الحركة الأكثر سلاسة** تُدخلان إطارات بواسطة RIFE v4.6؛ وعلى الحاسوب تحتاجان إلى بطاقة رسومات تدعم Vulkan.",
          "**الخط الزمني وAuto-Montage:** ترتيب المقاطع وقصّها وتقسيمها والتصدير حتى 4K؛ ويمكن لـ Auto-Montage اختيار اللقطات البارزة أو المونتاج على إيقاع موسيقاك.",
          "**أدوات أخرى** في النسخة المجانية: القص والاقتصاص والسرعة والتسميات التوضيحية والتحويل والضغط وكتم الصوت والتكرار وتصدير GIF.",
          "**الصور (Mac فقط):** تكبير الصور واحدة تلو الأخرى في النسخة المجانية دون علامة؛ ويصل Photo Max إلى 1080 بكسل على الضلع القصير عند ذاكرة أقل من 32 GB، و1440 عند 32 GB، و2160 من 64 GB.",
          "**Max (Mac، Pro):** ترميم توليدي بطيء يعتمد على SeedVR2، تصفه الجهة المطوّرة بأنه «للثواني القليلة التي تهم».",
          "**المعالجة الدفعية (Pro):** تضع مجلدًا كاملًا في الطابور؛ بينما تعالج النسخة المجانية ملفًا واحدًا في كل مرة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**ملفات كاميرات الفيديو القديمة.** افتح ملفات DV أو VOB أو MTS أو MOD وشغّل Enhance.",
          "**الحركة البطيئة.** بمقدار 2 أو 4 أو 8 مرات عبر RIFE v4.6.",
          "**تعديل سريع.** قصّ المقاطع وقسّمها على الخط الزمني وصدّر حتى 4K.",
          "**ملخص اللقطات.** يختار Auto-Montage أبرز اللقطات أو يقص على إيقاع الموسيقى."
        ]
      },
      pricing: {
        id: "pricing",
        title: "النسخة المجانية وPro والترخيص",
        content: "**لا تطلب النسخة المجانية حسابًا ولا تنتهي مدتها، لكنها توقف التصدير المحسَّن بالذكاء الاصطناعي عند 15 ثانية؛ وPro بدفعة واحدة.**",
        items: [
          "**مجانًا:** محرر ومعاينة كاملان؛ وكل تصدير بالمدة الكاملة، عدا الفيديو المحسَّن (المكبَّر أو المرمَّم أو الملوَّن)، الذي يُقطع عند 15 ثانية في كل تصدير؛ ويحمل تصدير الفيديو وGIF علامة صغيرة «crispvideo.app»؛ وتكبير الصور على Mac دون علامة، صورة واحدة في كل مرة.",
          "**Pro:** تصدير محسَّن بالمدة الكاملة ودون علامة، ومعالجة دفعية، وMax على Mac. الحد لكل تصدير لا لكل يوم؛ وإذا قصّرت المقطع قبل التحسين يمكنك بحسب الجهة المطوّرة أن تخصص الثواني الخمس عشرة للمقطع الذي يهمك.",
          "**السعر:** 9.99 دولارًا مرة واحدة حتى 31 يناير، ثم 29.99 دولارًا، بحسب صفحة الأسعار في 1 يناير 2027. الأسعار بالدولار الأمريكي، وتظهر عند الدفع عملتك وأي ضريبة محلية.",
          "**الترخيص:** يعمل المفتاح الواحد على ثلاثة حواسيب كحد أقصى في الوقت نفسه، Mac أو Windows، للاستخدام الشخصي أو التجاري. تشمل الترخيصَ كلُّ تحديثات 1.x، لكن بحسب شروط الاستخدام لا تعد الجهة المطوّرة بترقيات مجانية إلى الإصدارات الرئيسية المقبلة.",
          "**الاسترداد:** 30 يومًا دون إبداء سبب، عبر البريد الإلكتروني. تفحص Pro ترخيصها عبر الإنترنت نحو مرة في الأسبوع، ويُوقف المفتاح المستردّ Pro عند الفحص التالي.",
          "**الدفع:** تعمل Dodo Payments تاجرًا مسجّلًا (merchant of record، أي البائع الذي يظهر في الفاتورة) منذ 20 أغسطس 2026؛ وكانت المشتريات السابقة تمر عبر Polar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**بحسب الجهة المطوّرة، يعالج Crisp الصور والفيديو على حاسوبك أنت بنماذج مرفقة، ولا يرفعها أبدًا، ولا يحتوي على أي SDK للتحليلات أو أداة لتقارير الأعطال.** وتقول [سياسة الخصوصية](https://crispvideo.app/legal/privacy/) إنه مع تعطيل الشبكة يبقى كل شيء يعمل عدا تفعيل الترخيص والبحث عن التحديثات والاستعلام عن السعر وتنزيل Max الاختياري.",
          "تسرد السياسة هذه الاتصالات: تفعيل الترخيص وفحص Pro الأسبوعي، ويرسلان مفتاح الترخيص ومعرّف المنتج واسم الجهاز، أي اسم حاسوبك مقتطعًا إلى 64 حرفًا؛ والبحث عن التحديثات وتنزيلها؛ وعلى Mac حزمة Max الاختيارية من Hugging Face وGitHub وPyPI؛ والاستعلام عن السعر في نسخة بلا Pro؛ وما يصل إلى ستة عدّادات مجهولة، كل منها مرة واحدة على الأكثر لكل حاسوب. وتنبّه السياسة نفسها إلى أن أسماء الحواسيب كثيرًا ما تتضمن اسم شخص.",
          "في Windows ينزّل المثبّت WebView2 من Microsoft إن كان غير موجود، وقد يتصل WebView2، الذي يرسم النافذة، بـ Microsoft من تلقاء نفسه بحسب السياسة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا مأخوذ من قراءة سياسة الجهة المطوّرة، لا من مراقبة حركة الشبكة."
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "ما قد يخطئ فيه الذكاء الاصطناعي",
        content: "**تضيف نماذج Crisp تفاصيل معقولة بدل استرجاع ما لم تلتقطه الكاميرا، وتقول الجهة المطوّرة ذلك بنفسها في شروط الاستخدام.**",
        items: [
          "شروط الاستخدام، القسم 4 (ترجمة بالمعنى من الإنجليزية): تعيد النماذج «بناء تفاصيل معقولة بدل استرجاع معلومات غائبة فعلًا من المصدر»، ولا يجوز استخدام المخرجات «دليلًا أو للتعرّف الجنائي أو لأغراض طبية أو تشخيصية أو في أي سياق قد تضلّل فيه التفاصيل المختلقة».",
          "الوجوه: لا يملك Enhance، وهو الإعداد الافتراضي، نموذجًا للوجوه؛ لذا يبقى الوجه الصغير جدًا أو الضبابي ناعمًا. أما Max فيعيد بناء التفاصيل في الصورة كلها بما فيها الوجوه، ولهذا تنصح الجهة المطوّرة بفحص الوجوه بالحجم الكامل.",
          "الحروف: قد يرسم Max رموزًا تشبه الحروف على لافتة أو لوحة سيارة، وتعدّ الجهة المطوّرة Enhance الخيار الأكثر أمانًا. وفي اختبارها على 13 مقطعًا من الأشرطة والأفلام رسم النموذج السريع 2× أشكالًا تشبه الحروف في خمسة، ونموذج «General detail» في لا شيء منها؛ ولذلك تستخدم مهام الأشرطة بدقة 2× نموذج التفاصيل افتراضيًا.",
          "التقييم: توصي الجهة المطوّرة بتشغيل النتيجة لا بإيقافها مؤقتًا فقط، لأن النسيج المتغير بين الإطارات قد يفوت في صورة ثابتة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال الجهة المطوّرة واختباراتها."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الدفع قبل تجربة مادتك.** تقترح الشركة تجربة النسخة المجانية أولًا.",
          "**استخدام Mac بمعالج Intel.** يتطلب Crisp معالج Apple silicon.",
          "**انتظار الذكاء الاصطناعي على حاسوب دون Vulkan.** سينفّذ تكبيرًا عاديًا فقط.",
          "**استخدام نموذج 2× السريع مع النصوص.** افحص اللافتات ولوحات المركبات بالحجم الكامل.",
          "**الحكم من لقطة ثابتة.** شغّل النتيجة، فتغيّر الملمس يظهر مع الحركة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Topaz Video](/ar/power-local-llm/topaz-video-review)",
            "المنصات": "macOS وWindows",
            "السعر / الترخيص": "اشتراك يبدأ من 299 دولارًا سنويًا / مملوك",
            "الفرق الأساسي": "معالجة محلية على GPU مع معالجة سحابية اختيارية بالأرصدة؛ ونماذج أكثر للاختيار"
          },
          {
            "التطبيق": "[VideoProc Converter AI](/ar/power-local-llm/videoproc-converter-ai-review)",
            "المنصات": "macOS وWindows",
            "السعر / الترخيص": "مدفوع، لمرة واحدة أو سنوي / مملوك",
            "الفرق الأساسي": "أداة تركز على التحويل مع التكبير والتثبيت؛ ويستدعي وكيل الذكاء الاصطناعي فيها خدمة LLM تضبطها بنفسك"
          },
          {
            "التطبيق": "[Vapourkit](/ar/power-local-llm/vapourkit-review)",
            "المنصات": "Windows وLinux",
            "السعر / الترخيص": "مجاني / GPL-3.0 (التطبيق)",
            "الفرق الأساسي": "لا نسخة لـ Mac؛ ومعظم النماذج المرفقة غير مسموح باستخدامها تجاريًا"
          },
          {
            "التطبيق": "[Waifu2x-Extension-GUI](/ar/power-local-llm/waifu2x-extension-gui-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "مجاني للاستخدام الشخصي / ترخيص خاص",
            "الفرق الأساسي": "يكبّر الصور وGIF والفيديو بعدة محركات؛ والاستخدام التجاري يتطلب Premium"
          }
        ],
        note: "هذه أدوات متقاربة لا منتجات متطابقة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما صيغ الملفات التي يفتحها Crisp ويصدّر إليها؟",
            a: "بحسب الجهة المطوّرة يفتح فيديو مثل MP4 وMOV وMKV وAVI وWebM وDV وVOB وMTS وM2TS، وعلى Mac صورًا مثل JPG وPNG وHEIC وAVIF. وتصدير الفيديو بصيغة MP4 أو MOV أو MKV: H.265 أو H.264 أو AV1 أو ProRes على Mac، وH.264 افتراضيًا على Windows."
          },
          {
            q: "هل يستطيع فتح ملفات كاميرات الفيديو القديمة والأشرطة؟",
            a: "نعم، بوصفها ملفات: يفتح DV وVOB وMOD وTOD وMTS وM2TS. أما الفيلم الموجود على شريط فعليًا فيجب نقله أولًا إلى ملف، بحسب الجهة المطوّرة."
          },
          {
            q: "هل يغيّر التكبير الصوت أو التزامن؟",
            a: "لا، بحسب الجهة المطوّرة: يُنسخ الصوت كما هو ولا يُزاح زمنيًا أبدًا، حتى لو أدخلت إطارات للحصول على معدل إطارات أعلى."
          },
          {
            q: "كيف أنقل مفتاح Pro إلى حاسوب آخر؟",
            a: "انقر «Pro ✓» في أعلى Crisp ثم اضغط «Release this Mac» («Release this PC» في Windows). وإن فُقد حاسوب أو تعطل فراسل الجهة المطوّرة بالبريد الإلكتروني فتحرّر المقعد."
          },
          {
            q: "هل توجد نسخة للهاتف؟",
            a: "لا. تصف الجهة المطوّرة Crisp بأنه مكبّر ومحسّن بالذكاء الاصطناعي لنظامي Mac وWindows لا للهواتف، وتقول إن تطبيق Crisp للصور والفيديو على الهواتف منتج آخر لشركة أخرى."
          },
          {
            q: "بأي لغة التطبيق؟",
            a: "بالإنجليزية. تشرح صفحات الجهة المطوّرة بالألمانية والإسبانية والبرتغالية البرازيلية واليابانية التطبيق بهذه اللغات، لكن التطبيق نفسه بالإنجليزية بحسب الجهة المطوّرة؛ ولم تجد PromptQuorum صفحات للجهة المطوّرة بالفرنسية أو الصينية أو العربية أو الكورية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Crisp Video خيار بالشراء لمرة واحدة حُدّث مؤخرًا لتكبير الفيديو وترميمه على جهاز Mac أو حاسوب Windows الخاص بك، دون حساب وبحسب الجهة المطوّرة دون رفع أي شيء. تتيح لك النسخة المجانية تجربة مقاطعك، لكن تصدير الذكاء الاصطناعي ينتهي عند 15 ثانية، فجرّب المقطع الذي يهمك. وقبل الاستخدام تأكد من توفر Apple Silicon أو بطاقة رسومات تدعم Vulkan، وتذكّر أن شروط الاستخدام لدى الجهة المطوّرة نفسها تستبعد المخرجات كدليل."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "صفحات Crisp Video: [الرئيسية](https://crispvideo.app/) و[الأسعار](https://crispvideo.app/pricing/) و[مجاني أم Pro](https://crispvideo.app/free-vs-pro/) و[الحقائق](https://crispvideo.app/facts/) و[التنزيل](https://crispvideo.app/download/) و[Windows](https://crispvideo.app/windows/) و[الدعم](https://crispvideo.app/support/) و[من نحن](https://crispvideo.app/about/)، قُرئت في 29 ديسمبر 2026.",
          "[سياسة الخصوصية](https://crispvideo.app/legal/privacy/) و[شروط الاستخدام](https://crispvideo.app/legal/terms/) و[سياسة الاسترداد](https://crispvideo.app/legal/refunds/)، قُرئت في 29 ديسمبر 2026.",
          "ملاحظات النماذج وأدلة الجهة المطوّرة: [Real-ESRGAN x4v3 وWDN](https://crispvideo.app/learn/realesr-general-x4v3/) و[RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/) و[المقارنة مع Topaz](https://crispvideo.app/vs/topaz-alternative-mac/) و[دليل محسّنات الفيديو لنظام Mac](https://crispvideo.app/best/ai-video-enhancer-mac/)، قُرئت في 29 ديسمبر 2026.",
          "[ملفات إصدار GitHub](https://github.com/mattkerr09/crisp-site/releases/tag/v1): تواريخ رفع المثبّتات، قُرئت عبر واجهة GitHub البرمجية في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Topaz Video](/ar/power-local-llm/topaz-video-review) — مكبّر فيديو بالاشتراك مع معالجة سحابية اختيارية.",
          "[مراجعة VideoProc Converter AI](/ar/power-local-llm/videoproc-converter-ai-review) — محوّل مع تكبير بالذكاء الاصطناعي لنظامي Windows وMac.",
          "[مراجعة Vapourkit](/ar/power-local-llm/vapourkit-review) — مكبّر فيديو مجاني بترخيص GPL-3.0 لنظامي Windows وLinux.",
          "[مراجعة Outlier](/ar/power-local-llm/outlier-review) — تطبيق محادثة محلي من الجهة المطوّرة نفسها.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    next_refresh_due: "2027-06-29",
    theme: "Image & Video Generation",
    title: "Crisp Video 리뷰: Mac·PC용 로컬 AI 영상 확대 도구",
    seoTitle: "Crisp Video 리뷰: Mac·PC용 로컬 AI 영상 확대 도구",
    intro: "Crisp Video는 Kerr & Company LLC가 만든 Mac·Windows용 앱으로, 사용자의 컴퓨터에서 돌아가는 AI 모델로 영상을 4K까지 확대하고 노이즈를 줄이고 복원하며, 타임라인에서 클립을 편집할 수도 있습니다. 제작사의 [가격 페이지](https://crispvideo.app/pricing/)에 따르면 Pro는 1월 31일까지 한 번 결제 $9.99, 이후 $29.99입니다(2027년 1월 1일 확인). 무료 버전은 AI 보정 영상을 한 번에 15초까지 작은 표시와 함께 내보내며, Pro는 두 제한을 모두 없앱니다. Windows에서는 AI 확대에 Vulkan을 지원하는 그래픽을 쓴다고 제작사의 [Windows 페이지](https://crispvideo.app/windows/)가 설명하며, 지원하지 않는 PC는 AI 없이 일반 확대만 합니다. 최신 설치 파일은 버전 1.0.2709이며, GitHub에는 2026년 12월 31일에 업로드된 것으로 표시됩니다.",
    metaDescription: "Crisp Video 리뷰: Mac과 Windows용 로컬 AI 영상 업스케일러. 옛 영상을 4K까지 복원하고 타임라인에서 편집하며, Pro는 한 번만 결제합니다.",
    twitterDescription: "Crisp Video는 내 Mac이나 PC에서 옛 영상을 4K까지 복원·확대하고 타임라인에서 편집합니다. Pro는 한 번만 결제합니다.",
    audience: "오래되거나 해상도가 낮은 영상이 있고, 오프라인 확대 도구를 찾으며, 무료 버전의 한도와 하드웨어, 가격을 먼저 확인하고 싶은 분을 위한 글입니다.",
    readTime: "7분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Crisp Video 리뷰",
    targetKeywords: [
      "crisp video 리뷰",
      "crisp video 후기",
      "crisp video upscaler",
      "crispvideo.app",
      "AI 영상 화질 개선 오프라인",
      "영상 업스케일러 Mac Windows 일회성 결제",
      "topaz video 대안 구독 없음"
    ],
    current_models_mentioned: [
      "Real-ESRGAN",
      "RIFE v4.6",
      "SeedVR2"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Vulkan graphics",
      "Windows PC"
    ],
    leadAnswerBlock: "**Crisp Video는 내 Mac이나 Windows PC에서 로컬로 돌아가는 AI 모델로 영상을 4K까지 확대하고 노이즈를 줄이고 복원하며, Pro는 일회성 결제입니다.** **무료 버전은 보정한 영상을 15초까지 내보내고, Windows에서 AI 확대는 Vulkan을 지원하는 그래픽을 씁니다.**",
    quickAnswerTop: {
      ko: {
        question: "Crisp Video는 내 컴퓨터에서 실행될까요?",
        answer: "Mac에서는 Apple Silicon(M1 이상)과 macOS 14 이상이 필요하고, Windows에서는 64비트 Windows 10 또는 11이 필요하며, 둘 다 약 12GB의 여유 디스크 공간이 필요합니다. Intel Mac은 지원되지 않습니다.",
        bullets: [
          "제작사에 따르면 무료 버전은 계정이 필요 없습니다.",
          "타임라인에서 편집할 수 있으며 사진은 Mac에서만 됩니다.",
          "Pro는 일회성 결제이며 30일 환불이 가능합니다.",
          "제작사에 따르면 오프라인으로 동작하며, 예외는 「데이터 흐름과 개인정보 보호」를 참고하세요."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Crisp Video 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Crisp Video란?",
        anchor: "what-is-crisp-video"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항과 제한",
        anchor: "requirements"
      },
      {
        label: "Crisp로 영상 업스케일하는 방법",
        anchor: "setup"
      },
      {
        label: "제작사가 설명하는 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "무료 버전, Pro, 라이선스",
        anchor: "pricing"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
        anchor: "privacy"
      },
      {
        label: "AI가 틀릴 수 있는 부분",
        anchor: "output-limits"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Crisp Video는 사용자의 컴퓨터에서 돌아가는 AI 모델로 오래된 영상을 4K까지 확대하고 노이즈를 줄이고 복원하는 Mac·Windows용 데스크톱 앱이며, 타임라인에서 클립을 편집할 수도 있습니다."
          },
          {
            type: "plain-terms",
            text: "오래되었거나 해상도가 낮은 클립을 앱에 끌어다 놓으면, Crisp가 웹사이트로 보내는 대신 내 컴퓨터에서 더 크고 깨끗한 사본을 만들어 줍니다."
          }
        ],
        items: [
          "버전: 1.0.2709, 2026년 12월 31일 GitHub에 업로드.",
          "모델: 일반 확대에는 Real-ESRGAN, 슬로모션과 더 부드러운 움직임에는 RIFE v4.6, 그리고 Mac 전용이며 Pro에 포함된 선택 팩 SeedVR2 기반 Max를 씁니다.",
          "라이선스: 비공개 소스이며 오픈소스 구성 요소가 포함되어 있습니다. 앱 자체의 소스 코드는 찾지 못했습니다.",
          "데이터: 제작사에 따르면 미디어 파일은 컴퓨터 밖으로 나가지 않습니다. 라이선스 확인부터 선택 사항인 Max 다운로드까지 여섯 가지 네트워크 접속을 밝히고 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 2026년 12월 29일에 확인한 제작사의 웹페이지, 이용 약관, 개인정보 처리방침과 GitHub의 릴리스 날짜 자료를 바탕으로 합니다. PromptQuorum은 Crisp를 설치하거나 실행하지 않았고 결과물도 보지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Crisp Video 설치 전 확인",
        content: "**먼저 네 가지를 확인하세요. 무료 버전의 15초 한도, Windows의 그래픽 드라이버, Mac에서 Max가 요구하는 메모리, 그리고 지어낸 디테일에 관한 이용 약관의 경고입니다.**",
        items: [
          "무료 버전: 확대·복원·컬러화한 내보내기는 15초까지이며 영상과 GIF 내보내기에는 작은 표시가 들어갑니다. Pro는 둘 다 없애며, 제작사는 첫 화면과 가격 페이지에서 이를 밝힙니다(자세한 내용은 「무료 버전, Pro, 라이선스」).",
          "Windows: AI 확대, 슬로모션, 더 부드러운 움직임에는 Vulkan을 지원하는 그래픽이 필요합니다. 제작사의 [Windows 페이지](https://crispvideo.app/windows/)는 2016년 이후 대부분의 PC가 지원한다고 하며, 먼저 무료 버전으로 시험해 보라고 권합니다.",
          "Mac: 제작사의 자체 측정으로 macOS 14에서 확대는 macOS 15 이상보다 약 1.5배 오래 걸리며, 영상용 Max에는 48GB 메모리가 필요합니다(「요구 사항과 제한」 참고).",
          "이용 약관과 출력물: 이용 약관은 출력물을 증거로 쓰는 것을 제외하고 있으며, 제작사가 직접 한 테이프 영상 테스트에서 빠른 2× 모델은 13개 클립 중 5개에 글자처럼 보이는 형태를 그렸습니다. 얼굴과 글자는 원래 크기로 확인하세요(「AI가 틀릴 수 있는 부분」 참고).",
          "대안: [Topaz Video](/ko/power-local-llm/topaz-video-review)는 구독형만 있고, [Vapourkit](/ko/power-local-llm/vapourkit-review)는 Windows와 Linux용 무료 도구입니다."
        ],
        note: "2026년 12월 29일 확인."
      },
      overview: {
        id: "what-is-crisp-video",
        title: "Crisp Video란?",
        content: [
          "**Crisp Video는 사용자의 컴퓨터에서 돌아가는 AI 모델로 오래되었거나 해상도가 낮은 영상을 복원하고 노이즈를 줄이고 4K까지 확대한 다음, 타임라인에서 편집하는 데스크톱 앱입니다.** Mac에서는 사진도 확대합니다. 제작사 페이지에는 클립을 자르고, 흔들림을 잡고, 느리게 하고, 압축하고, 변환하는 도구가 소개되어 있습니다.",
          "제작사의 [회사 소개 페이지](https://crispvideo.app/about/)와 [이용 약관](https://crispvideo.app/legal/terms/)에 따르면, 미시간주 그랜드래피즈의 유한책임회사 Kerr & Company LLC가 개발하며 대표는 Matthew Kerr입니다. 같은 회사가 로컬 채팅 앱 [Outlier](/ko/power-local-llm/outlier-review)도 냅니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: "**두 설치 파일 모두 제작사 사이트에서 내려받으며, Windows 앱은 Microsoft Store에서도 받을 수 있습니다.**",
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "macOS 14 이상(Apple Silicon)",
            "내용": "[Mac용 다운로드](https://crispvideo.app/download/): 약 107MB의 .dmg, 제작사에 따르면 Apple 공증을 받았습니다"
          },
          {
            "항목": "Windows 10 또는 11, 64비트",
            "내용": "[Windows용 다운로드](https://crispvideo.app/download/): .exe 설치 파일, 제작사에 따르면 Kerr & Company LLC가 서명했습니다. [Microsoft Store](https://apps.microsoft.com/detail/xpdngln859ct8m)에서도 받을 수 있으며, PC에 없으면 설치 중 Microsoft WebView2를 내려받습니다"
          },
          {
            "항목": "웹사이트",
            "내용": "[crispvideo.app](https://crispvideo.app/)"
          },
          {
            "항목": "릴리스 파일",
            "내용": "설치 파일은 [GitHub 릴리스](https://github.com/mattkerr09/crisp-site/releases)에서 호스팅됩니다"
          },
          {
            "항목": "소스 코드",
            "내용": "찾지 못했습니다. GitHub 저장소에는 웹사이트와 다운로드 파일이 있습니다"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[Crisp 개인정보 처리방침](https://crispvideo.app/legal/privacy/): 앱과 웹사이트 모두에 적용됩니다"
          }
        ],
        note: "Mac과 Windows 모두 버전 1.0.2709이며 GitHub에 2026년 12월 31일 업로드되었습니다. 2027년 1월 1일 확인."
      },
      requirements: {
        id: "requirements",
        title: "요구 사항과 제한",
        content: "**Crisp에는 macOS 14 이상의 Apple Silicon Mac 또는 Windows 10·11의 64비트 PC와 약 12GB의 여유 디스크 공간이 필요합니다.**",
        items: [
          "Mac: Apple Silicon(M1 이상)과 macOS 14 이상. macOS 15부터 확대에 Core ML을 쓰며, macOS 14에서는 다른 엔진이 돌아가 제작사의 [다운로드 페이지](https://crispvideo.app/download/)에 따르면 약 1.5배 오래 걸립니다.",
          "Windows: 64비트 Windows 10 또는 11. AI 확대, 슬로모션, 더 부드러운 움직임에는 Vulkan을 지원하는 그래픽이 필요하며, 없으면 Crisp는 일반 확대를 하고 앱 안에서 알려 줍니다.",
          "디스크 공간: 약 12GB의 여유 공간이 필요하고, 긴 영상은 더 필요합니다. Max 팩은 약 4.6GB를 한 번 내려받습니다.",
          "메모리: 제작사는 앱 자체에 대한 수치를 밝히지 않았습니다. Photo Max는 16GB 이상, Video Max는 48GB 이상이 필요하며, 영상은 64GB에서 더 여유롭다고 제작사는 말합니다.",
          "Max: Mac 전용이며 Pro에 포함됩니다. Windows 앱에는 Max가 없습니다. M1 Ultra에서 제작사는 메가픽셀당 약 36초를 측정했고, 1080p 5초 분량에 약 3시간을 예상하라고 권합니다.",
          "속도: M1 Ultra에서 제작사는 1080p 40초 분량의 휴대폰 영상을 3분 26초에 4K로 변환했으며(Crisp 1.0.1777, 2026년 11월 2일), MacBook Air는 더 느리다고 말합니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Crisp로 영상 업스케일하는 방법",
        content: [
          "**순서는 제작사의 [지원 페이지](https://crispvideo.app/support/)를 따릅니다.**"
        ],
        numberedItems: [
          "Mac 또는 Windows 설치 파일을 받아 Crisp를 엽니다.",
          "영상을 창에 끌어 놓거나 Import를 누릅니다.",
          "클립이 Media에만 있으면 Add to timeline을 누릅니다.",
          "타임라인에서 클립을 선택하고 Tools의 Enhance를 고른 뒤 Run을 누릅니다.",
          "Export를 선택해 형식을 확인하고 Export video를 누릅니다.",
          "Pro를 샀다면 Unlock Pro를 눌러 이메일로 받은 키를 입력하고 온라인에서 Activate합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "제작사가 설명하는 기능",
        content: [
          "**아래는 제작사 페이지에 설명된 기능입니다.**"
        ],
        items: [
          "**Enhance**는 영상을 4K까지 확대하고 노이즈를 줄입니다. Crisp가 모델을 고르거나 Denoise를 직접 설정합니다. 제작사는 일반 확대 모델로 Real-ESRGAN을 꼽습니다.",
          "**Restore** 옵션에는 이웃한 프레임을 비교해 한 프레임에만 나타나는 먼지를 지우는 먼지 제거와, 확대 전에 어두운 부분을 끌어올리는 저조도 밝기 보정이 있습니다.",
          "**슬로모션**(2×, 4×, 8×)과 **더 부드러운 움직임**은 RIFE v4.6으로 프레임을 끼워 넣으며, PC에서는 Vulkan을 지원하는 그래픽이 필요합니다.",
          "**타임라인과 Auto-Montage:** 클립을 배열하고 자르고 나누어 4K까지 내보낼 수 있으며, Auto-Montage는 하이라이트를 고르거나 음악에 맞춰 편집할 수 있습니다.",
          "무료 버전의 **기타 도구**: 자르기, 크롭, 속도, 자막, 변환, 압축, 음소거, 반복, GIF 내보내기.",
          "**사진(Mac 전용):** 무료 버전에서 사진을 한 장씩 표시 없이 확대할 수 있으며, Photo Max는 메모리 32GB 미만에서 짧은 변 1080픽셀, 32GB에서 1440, 64GB 이상에서 2160까지 확대합니다.",
          "**Max(Mac, Pro):** SeedVR2 기반의 느린 생성형 복원으로, 제작사는 「중요한 몇 초를 위한 것」이라고 설명합니다.",
          "**일괄 처리(Pro):** 폴더 전체를 대기열에 넣으며, 무료 버전은 한 번에 파일 하나를 처리합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**옛 캠코더 파일.** DV, VOB, MTS, MOD 파일을 열고 Enhance를 실행합니다.",
          "**슬로 모션.** RIFE v4.6으로 2·4·8배.",
          "**빠른 편집.** 타임라인에서 자르고 나눈 뒤 4K까지 내보냅니다.",
          "**하이라이트 영상.** Auto-Montage가 명장면을 고르거나 음악에 맞춰 자릅니다."
        ]
      },
      pricing: {
        id: "pricing",
        title: "무료 버전, Pro, 라이선스",
        content: "**무료 버전은 계정도 사용 기한도 없지만 AI 보정 내보내기는 15초에서 멈춥니다. Pro는 한 번만 결제합니다.**",
        items: [
          "**무료:** 편집기와 미리보기는 모두 쓸 수 있고, 보정한 영상(확대·복원·컬러화)을 제외한 모든 내보내기는 전체 길이로 됩니다. 보정한 영상은 내보내기마다 15초에서 끊기며, 영상과 GIF 내보내기에는 작은 「crispvideo.app」 표시가 들어갑니다. Mac의 사진 확대는 표시 없이 한 번에 한 장씩 됩니다.",
          "**Pro:** 보정한 내보내기를 전체 길이로, 표시 없이 할 수 있고 일괄 처리와 Mac의 Max도 쓸 수 있습니다. 한도는 하루가 아니라 내보내기마다 적용되며, 보정 전에 클립을 짧게 줄이면 15초를 중요한 구간에 쓸 수 있다고 제작사는 말합니다.",
          "**가격:** 제작사 가격 페이지(2027년 1월 1일) 기준, 1월 31일까지 한 번 결제 $9.99, 이후 $29.99입니다. 가격은 미국 달러이며 결제 시 통화와 현지 세금이 표시됩니다.",
          "**라이선스:** 키 하나로 Mac이나 Windows 컴퓨터를 최대 세 대까지 동시에 개인용 또는 업무용으로 쓸 수 있습니다. 1.x 업데이트는 모두 포함되지만, 이용 약관에 따르면 제작사는 향후 메이저 버전의 무료 업그레이드를 약속하지 않습니다.",
          "**환불:** 30일 이내에 사유 없이 이메일로 요청할 수 있습니다. Pro는 약 일주일에 한 번 온라인으로 라이선스를 확인하며, 환불된 키는 다음 확인 때 Pro가 꺼집니다.",
          "**결제:** 2026년 8월 20일부터 Dodo Payments가 merchant of record(청구서상의 판매자)이며, 그 이전 구매는 Polar를 거쳤습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**제작사에 따르면 Crisp는 사진과 영상을 내 컴퓨터에서 내장 모델로 처리하고 업로드하지 않으며, 분석 SDK나 충돌 보고 도구도 들어 있지 않습니다.** [개인정보 처리방침](https://crispvideo.app/legal/privacy/)은 네트워크를 끄면 라이선스 활성화, 업데이트 확인, 가격 조회, 선택 사항인 Max 다운로드를 제외한 모든 기능이 계속 동작한다고 밝힙니다.",
          "방침이 밝히는 연결은 다음과 같습니다. 라이선스 활성화와 Pro의 주간 확인(라이선스 키, 제품 식별자, 64자로 잘린 컴퓨터 이름인 기기 이름을 전송), 업데이트 확인과 다운로드, Mac에서 Hugging Face·GitHub·PyPI로부터 받는 선택 사항인 Max 팩, Pro가 없는 사본의 가격 조회, 그리고 컴퓨터당 최대 한 번씩 보내는 최대 여섯 개의 익명 카운트입니다. 컴퓨터 이름에는 사람 이름이 들어 있는 경우가 많다고 방침 스스로 짚고 있습니다.",
          "Windows에서는 WebView2가 없으면 설치 프로그램이 Microsoft WebView2를 내려받으며, 창을 그리는 WebView2는 방침에 따르면 스스로 Microsoft에 접속할 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 내용은 제작사의 방침을 읽은 결과이며, 네트워크 트래픽을 감시해 확인한 것이 아닙니다."
          }
        ]
      },
      outputLimits: {
        id: "output-limits",
        title: "AI가 틀릴 수 있는 부분",
        content: "**Crisp의 모델은 카메라가 담지 못한 것을 되살리는 대신 그럴듯한 디테일을 채워 넣으며, 제작사도 이용 약관에서 직접 그렇게 말합니다.**",
        items: [
          "이용 약관 4항(영어에서 취지를 옮김): 모델은 「원본에 실제로 없는 정보를 복구하는 대신 그럴듯한 디테일을 재구성」하며, 출력물은 「증거, 법의학적 신원 확인, 의료·진단 목적, 또는 지어낸 디테일이 오해를 일으킬 수 있는 어떤 맥락에서도 사용해서는 안 됩니다」.",
          "얼굴: 기본값인 Enhance에는 얼굴 전용 모델이 없어서 아주 작거나 흐릿한 얼굴은 부드러운 채로 남습니다. Max는 얼굴을 포함한 화면 전체의 디테일을 재구성하므로, 제작사는 얼굴을 원래 크기로 확인하라고 권합니다.",
          "글자: Max는 간판이나 번호판에 글자처럼 보이는 문자를 그릴 수 있으며, 제작사는 그럴 때 Enhance가 더 안전한 선택이라고 합니다. 제작사가 직접 한 13개 테이프·필름 클립 테스트에서 빠른 2× 모델은 다섯 개에 글자처럼 보이는 형태를 그렸고 「General detail」 모델은 하나도 그리지 않았습니다. 그래서 2× 테이프 작업은 기본으로 디테일 모델을 씁니다.",
          "평가: 프레임마다 바뀌는 질감은 정지 화면에서는 놓치기 쉬우므로, 제작사는 일시 정지만 하지 말고 재생해서 확인하라고 권합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이것은 제작사의 주장과 테스트입니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**내 영상을 시험하기 전에 결제하기.** 제작사는 먼저 무료 버전으로 시험해 보라고 권합니다.",
          "**Intel Mac 사용.** Crisp는 Apple silicon이 필요합니다.",
          "**Vulkan 없는 PC에서 AI 업스케일 기대하기.** 일반 확대만 됩니다.",
          "**글자가 있는 영상에 빠른 2× 모델 쓰기.** 간판과 번호판은 원본 크기로 확인하십시오.",
          "**정지 화면 하나로 판단하기.** 질감 흔들림은 재생해야 보입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Topaz Video](/ko/power-local-llm/topaz-video-review)",
            "플랫폼": "macOS, Windows",
            "가격 / 라이선스": "연 $299부터 구독 / 독점",
            "주요 차이": "GPU 로컬 렌더링에 크레딧 기반 클라우드 렌더링을 선택할 수 있고, 고를 수 있는 모델이 더 많음"
          },
          {
            "앱": "[VideoProc Converter AI](/ko/power-local-llm/videoproc-converter-ai-review)",
            "플랫폼": "macOS, Windows",
            "가격 / 라이선스": "유료, 일회성 또는 연간 / 독점",
            "주요 차이": "변환 중심 도구로 확대와 흔들림 보정을 갖추며, AI 에이전트는 직접 설정한 LLM 서비스를 호출함"
          },
          {
            "앱": "[Vapourkit](/ko/power-local-llm/vapourkit-review)",
            "플랫폼": "Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0(앱)",
            "주요 차이": "Mac 버전이 없고, 포함된 모델 대부분은 상업적 사용이 불가함"
          },
          {
            "앱": "[Waifu2x-Extension-GUI](/ko/power-local-llm/waifu2x-extension-gui-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "개인 사용 무료 / 자체 라이선스",
            "주요 차이": "여러 엔진으로 이미지·GIF·영상을 확대하며, 상업적 사용에는 Premium이 필요함"
          }
        ],
        note: "이들은 비슷한 도구일 뿐 동일한 제품이 아닙니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Crisp는 어떤 파일 형식을 열고 내보내나요?",
            a: "제작사에 따르면 MP4, MOV, MKV, AVI, WebM, DV, VOB, MTS, M2TS 같은 영상을, Mac에서는 JPG, PNG, HEIC, AVIF 같은 사진도 열 수 있습니다. 영상 내보내기는 MP4, MOV, MKV이며, Mac에서는 H.265, H.264, AV1, ProRes, Windows에서는 H.264가 기본입니다."
          },
          {
            q: "오래된 캠코더나 테이프 파일도 열 수 있나요?",
            a: "파일 형태라면 열 수 있습니다. DV, VOB, MOD, TOD, MTS, M2TS를 지원합니다. 아직 테이프에 있는 영상은 먼저 파일로 옮겨야 한다고 제작사는 말합니다."
          },
          {
            q: "확대하면 소리나 싱크가 달라지나요?",
            a: "아니요, 라고 제작사는 말합니다. 오디오는 그대로 복사되며, 더 높은 프레임 속도를 위해 프레임을 끼워 넣어도 시간상으로 밀리지 않습니다."
          },
          {
            q: "Pro 키를 다른 컴퓨터로 옮기려면?",
            a: "Crisp 상단의 「Pro ✓」를 누르고 「Release this Mac」(Windows에서는 「Release this PC」)을 누르세요. 컴퓨터를 분실하거나 고장 났다면 제작사에 이메일을 보내면 자리를 풀어 줍니다."
          },
          {
            q: "휴대폰 버전이 있나요?",
            a: "아니요. 제작사는 Crisp를 휴대폰용이 아닌 Mac·Windows용 AI 확대·보정 도구로 설명하며, 휴대폰용 Crisp 사진·영상 앱은 다른 회사의 다른 제품이라고 밝힙니다."
          },
          {
            q: "앱은 어떤 언어인가요?",
            a: "영어입니다. 제작사의 독일어·스페인어·브라질 포르투갈어·일본어 페이지는 해당 언어로 앱을 설명하지만 앱 자체는 영어라고 제작사는 말합니다. 한국어로 된 제작사 페이지는 없습니다. PromptQuorum이 제작사 사이트의 한국어 경로를 열었을 때 찾을 수 없다는 응답(404)이 나왔고, 프랑스어·중국어·아랍어 페이지도 찾지 못했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Crisp Video는 최근 업데이트된 일회성 결제 방식으로 내 Mac이나 Windows PC에서 영상을 확대하고 복원하는 선택지이며, 계정이 필요 없고 제작사에 따르면 업로드도 하지 않습니다. 무료 버전으로 내 영상을 시험해 볼 수 있지만 AI 내보내기가 15초에서 끝나므로 가장 중요한 클립으로 시험해 보세요. 사용 전에 Apple Silicon이나 Vulkan을 지원하는 그래픽이 있는지 확인하고, 제작사 자신의 이용 약관이 출력물을 증거로 쓰는 것을 제외하고 있다는 점도 기억하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "Crisp Video 페이지: [홈](https://crispvideo.app/), [가격](https://crispvideo.app/pricing/), [무료 vs Pro](https://crispvideo.app/free-vs-pro/), [팩트](https://crispvideo.app/facts/), [다운로드](https://crispvideo.app/download/), [Windows](https://crispvideo.app/windows/), [지원](https://crispvideo.app/support/), [회사 소개](https://crispvideo.app/about/). 모두 2026년 12월 29일 확인.",
          "[개인정보 처리방침](https://crispvideo.app/legal/privacy/), [이용 약관](https://crispvideo.app/legal/terms/), [환불 정책](https://crispvideo.app/legal/refunds/). 모두 2026년 12월 29일 확인.",
          "제작사의 모델 설명과 가이드: [Real-ESRGAN x4v3와 WDN](https://crispvideo.app/learn/realesr-general-x4v3/), [RIFE v4.6](https://crispvideo.app/learn/rife-v4-6/), [Topaz와의 비교](https://crispvideo.app/vs/topaz-alternative-mac/), [Mac용 영상 향상 도구 가이드](https://crispvideo.app/best/ai-video-enhancer-mac/). 모두 2026년 12월 29일 확인.",
          "[GitHub 릴리스 파일](https://github.com/mattkerr09/crisp-site/releases/tag/v1): 설치 파일의 업로드 날짜. 2027년 1월 1일 GitHub API로 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Topaz Video 리뷰](/ko/power-local-llm/topaz-video-review) — 클라우드 렌더링을 선택할 수 있는 구독형 영상 확대 도구.",
          "[VideoProc Converter AI 리뷰](/ko/power-local-llm/videoproc-converter-ai-review) — Windows와 Mac용 AI 확대 기능이 있는 변환기.",
          "[Vapourkit 리뷰](/ko/power-local-llm/vapourkit-review) — Windows와 Linux용 무료 GPL-3.0 영상 확대 도구.",
          "[Outlier 리뷰](/ko/power-local-llm/outlier-review) — 같은 제작사의 로컬 채팅 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
