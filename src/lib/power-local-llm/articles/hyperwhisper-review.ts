// HyperWhisper Review: Apache-2.0 dictation app with offline models; cloud credit fee and expiry, privacy paths and the license wording mismatch (FeatureAppPost)
// Slug: hyperwhisper-review
// Companion to: superwhisper-review, whispering-review, spokenly-review, macwhisper-review
// Sources (all read 2026-12-26, no hands-on testing): hyperwhisper.com (home /en, /en/open-source, /en/download, /en/credits, /en/legal/privacy-policy (last updated 2026-11-24),
// /en/legal/terms-of-service (last updated 2026-10-06), /en/legal/refund-policy, docs system-requirements, models, data-privacy, going-open-source; robots.txt allows all),
// GitHub ray-amjad/hyperwhisper-app (Apache-2.0; releases macos/v2.53.0 2026-12-14, windows/v1.16.0 2026-12-06, linux/v1.15.0 2026-10-22; commits to 2026-12-24).
// HQ: privacy policy, terms and refund policy name Ray Amjad LTD (Company Number 14506459), United Kingdom; no imprint page exists -> hqCountry GB.
// Prices: only vendor-billed US-dollar cloud credits -> de/fr/es/ja/pt/ko keep the canonical fallback note in the Get It note (geo-translation: APPLIED, 8 locales).
// ja/ko local example: none found. Site has all 9 locales: home, download, legal pages and open-source link to the page-locale version; docs are English only.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://www.hyperwhisper.com/en",
    nugget: {
      angle: "free offline dictation",
      fact: "The home page says offline transcription can be used at no cost, forever, on macOS, Windows or Linux with local models; the code is Apache-2.0.",
      sourceUrl: "https://www.hyperwhisper.com/en",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "HyperWhisper Review: Free Offline Dictation for Mac, Windows, Linux",
    seoTitle: "HyperWhisper Review: Free Offline Dictation, Open Source",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/en) is a voice dictation app for macOS, Windows and Linux that, per its website, transcribes offline with local Whisper and Parakeet models and is free and open source under Apache-2.0. Its optional cloud route is paid with prepaid credits that carry a 6% processing fee.",
    metaDescription: "HyperWhisper dictates offline for free with local Whisper and Parakeet models on Mac, Windows and Linux. Apache-2.0 code, setup, hardware and costs.",
    twitterDescription: "HyperWhisper review: free offline dictation with local models, open-source code, setup steps, hardware needs and what the optional cloud credits cost.",
    audience: "People who want to know what HyperWhisper does offline, what its optional cloud credits cost, how the three platforms differ in version, and what the sources leave unconfirmed.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HyperWhisper review",
    targetKeywords: [
      "hyperwhisper review",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper cloud credits",
      "hyperwhisper open source",
      "hyperwhisper offline dictation"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**HyperWhisper’s local mode is free and works offline on Mac, Windows and Linux: the maker says you can use offline transcription at no cost, forever.** The code is open source under Apache-2.0; only the optional HyperWhisper Cloud is paid.",
    quickAnswerTop: {
      en: {
        question: "Does HyperWhisper work offline?",
        answer: "Yes in local mode, per the maker: audio stays on your device with local Whisper, Parakeet and other models, with no internet or API key needed, and offline transcription is free. Cloud routes, whether your own API key or HyperWhisper Cloud, send audio to a speech provider.",
        bullets: [
          "Local models named in the docs include Whisper, Parakeet and, for optional cleanup, Gemma 4.",
          "Local transcription is free, per the home page.",
          "HyperWhisper Cloud is prepaid credits, not a subscription.",
          "Per its privacy policy, the desktop apps send crash diagnostics to Sentry unless you switch that off."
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
        label: "Before You Install HyperWhisper",
        anchor: "before-you-install"
      },
      {
        label: "What Is HyperWhisper?",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up HyperWhisper",
        anchor: "setup"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits to Know",
        anchor: "who-should-not-use"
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
            text: "HyperWhisper is a free, open-source dictation app for Mac, Windows and Linux that transcribes offline with local models and offers paid cloud credits as an option."
          },
          {
            type: "plain-terms",
            text: "You press a shortcut, speak, and cleaned-up text is pasted at the cursor; the speech model runs on your own device in local mode, per the maker."
          }
        ],
        items: [
          "Latest releases: macOS 2.54.0 and Windows 1.17.0 on 1 January 2027, Linux 1.15.0 on 22 October 2026 (GitHub releases).",
          "Licence: the app is Apache-2.0, including the Cloud backend, per the open-source page; the Terms of Service page still describes a limited personal license.",
          "Cloud: credits cost US$1 per 1,000, top-ups start at $5, a 6% processing fee is added and credits expire after 12 months.",
          "Maker: the privacy policy names Ray Amjad LTD, incorporated in the United Kingdom, as provider and data controller."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed, run or benchmarked HyperWhisper. Speed, accuracy and privacy statements below are the maker’s own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install HyperWhisper",
        content: "**Local use is free, but HyperWhisper Cloud credits carry a non-refundable 6% fee and expire, desktop crash reports are on by default, and the license wording on the site is not consistent.**",
        items: [
          "What the home page does not lead with: per the [Terms of Service](https://www.hyperwhisper.com/en/legal/terms-of-service), credits cost US$1 per 1,000 with a non-refundable 6% processing fee added, and the homepage says unused credits expire 12 months after purchase.",
          "Known limit: the [system requirements](https://www.hyperwhisper.com/docs/system-requirements) say local Gemma cleanup needs an Apple silicon Mac, and the Linux app supports only Ubuntu 22.04 or later and Debian 12 or later on amd64, with automatic paste needing membership in the `hyperwhisper-input` group.",
          "Be careful: per the [privacy policy](https://www.hyperwhisper.com/en/legal/privacy-policy), crash and performance diagnostics go to Sentry by default, and with your own API key or HyperWhisper Cloud the audio goes to a speech provider.",
          "Unclear: the [open-source page](https://www.hyperwhisper.com/en/open-source) says Apache-2.0, yet the Terms of Service, last updated 6 October 2026, still grant a personal, limited, revocable license and forbid reverse engineering; the sources do not explain how the two fit.",
          "Alternatives: [Superwhisper](/power-local-llm/superwhisper-review) as a closed-source option, or [Whispering](/power-local-llm/whispering-review) under AGPL-3.0."
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "What Is HyperWhisper?",
        content: [
          "**HyperWhisper is a voice dictation app that, per its website, types cleaned-up text wherever your cursor is, using local models offline or cloud models you choose.** Its tagline is “Polished text in any app.” and it runs on macOS, Windows and Linux, with writing modes such as Email, Note, Code and Meeting.",
          "The code is public on GitHub as ray-amjad/hyperwhisper-app under Apache-2.0, and the website says the project is made by indie maker Ray Amjad. The privacy policy names Ray Amjad LTD, incorporated in the United Kingdom, as the provider and data controller, and the Terms of Service apply the laws of England and Wales."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**HyperWhisper is downloaded from its website for macOS, Windows and Linux; macOS can also use Homebrew.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac (macOS 14.6 or later, Apple silicon or Intel)",
            "How to get it": "[hyperwhisper.com download page](https://www.hyperwhisper.com/en/download) or `brew install --cask hyperwhisper`"
          },
          {
            Option: "Windows 10 or 11 (x64 or ARM64)",
            "How to get it": "[hyperwhisper.com download page](https://www.hyperwhisper.com/en/download)"
          },
          {
            Option: "Linux (Ubuntu 22.04+ or Debian 12+, amd64)",
            "How to get it": "[Linux page](https://www.hyperwhisper.com/en/linux) and the [install guide](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            Option: "Website",
            "How to get it": "[hyperwhisper.com](https://www.hyperwhisper.com/en)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[hyperwhisper.com/en/legal/privacy-policy](https://www.hyperwhisper.com/en/legal/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "Versions per GitHub releases: macOS 2.54.0 (1 January 2027), Windows 1.17.0 (1 January 2027), Linux 1.15.0 (22 October 2026). Cloud credits are priced in US dollars: top-ups start at $5."
      },
      setup: {
        id: "setup",
        title: "How to Set Up HyperWhisper",
        content: [
          "**Set up local mode in this order; the screens follow the macOS first-run guide.**"
        ],
        numberedItems: [
          "Install it from the download page (or `brew install --cask hyperwhisper` on Mac). On Linux run `sudo apt install ./hyperwhisper_VERSION_amd64.deb`.",
          "Open the app and click “Get started”.",
          "Allow the microphone (required). Accessibility is optional on Mac: with it, text goes to your cursor, without it to the clipboard.",
          "Choose “On this Mac” as the source and pick a model: Parakeet V2, Parakeet V3, Whisper Base or Whisper Large v3 Turbo.",
          "Pick your microphone and check that the level bars move.",
          "Make one test recording with your shortcut, then finish."
        ]
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**The docs list macOS 14.6 or later, Windows 10 or later and Ubuntu 22.04 or later; the system page names no RAM minimum, while the home page recommends 8 GB.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Mac",
            "What the sources say": "macOS 14.6 (Sonoma) or later, Apple silicon or Intel; local Whisper and Parakeet use the GPU and Neural Engine on Apple silicon, Intel uses the CPU; about 200 MB for the app plus 78 MB to 3.1 GB per local model"
          },
          {
            Item: "Windows",
            "What the sources say": "Windows 10 or later (11 recommended), x64 or ARM64 with separate installers; .NET 10 Desktop Runtime included; about 300 MB plus models; a DirectX 11 GPU speeds up local models"
          },
          {
            Item: "Linux",
            "What the sources say": "Ubuntu 22.04 or later or Debian 12 or later, amd64 only, glibc 2.35 or later, GNOME or KDE Plasma; Vulkan GPU recommended for Whisper"
          },
          {
            Item: "Local cleanup",
            "What the sources say": "Gemma 4 models from about 3.1 GB (default E2B, about 4 GB of memory recommended); on Mac they need Apple silicon"
          },
          {
            Item: "RAM",
            "What the sources say": "Home page: 8 GB recommended; no minimum on the system requirements page"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Speech models run on your device, and Gemma 4 can clean up the text locally.**"
        ],
        items: [
          "**Whisper** from 78 MB (Tiny) to 3.1 GB (Large), 101 languages; the docs call Small (488 MB) the best balance.",
          "**Parakeet** V2 for English and V3 for European languages, about 474 to 671 MB depending on platform.",
          "**Apple Speech** and **Nemotron 3.5** on macOS; the multilingual Nemotron covers Chinese, Japanese, Korean and Arabic offline.",
          "**Gemma 4** for optional cleanup: E2B is 3.1 GB and needs about 4 GB of memory. Not supported on Intel Macs.",
          "**Your own server:** custom OpenAI-compatible endpoints such as Ollama or LM Studio."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**The main features, as the maker’s website and docs describe them.**"
        ],
        items: [
          "**Local transcription.** Whisper models (101 languages per the docs), Parakeet V2 (English) and V3 (25 European languages on macOS, 26 on Windows and Linux), and Apple Speech on macOS.",
          "**Optional local cleanup.** Gemma 4 models remove filler words, fix punctuation and format text offline through a bundled llama.cpp server.",
          "**Writing modes and vocabulary.** Modes such as Email, Note, Code and Meeting, plus a custom vocabulary.",
          "**Cloud routes.** Your own API keys for providers such as Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox and Google Gemini, custom OpenAI-compatible endpoints such as Ollama or LM Studio, or HyperWhisper Cloud credits.",
          "**Files.** File transcription with silence detection.",
          "**Automation.** A local API and an MCP server for other tools."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Modes save an engine, a language and formatting rules for each task.**"
        ],
        items: [
          "**Dictate anywhere:** the default Hyper mode adapts to the active app.",
          "**Email or notes:** switch to Mail or Note; the shortcut is `⌃⇧K` on Mac and `Ctrl+Shift+.` on Windows.",
          "**Code:** in Code mode, saying “open paren” types `(`.",
          "**Audio files:** on Windows 1.17.0, right-click a WAV, MP3 or M4A file and choose Open with."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These come from the docs’ troubleshooting notes.**"
        ],
        items: [
          "**Nothing pastes on Mac.** Enable HyperWhisper under Privacy & Security, Accessibility, then restart the app.",
          "**No shortcuts or auto-paste on Linux with Wayland.** Add your user to the `hyperwhisper-input` group, then log out and in.",
          "**Local cleanup fails to start.** Another program may hold port 37219; HyperWhisper does not switch ports.",
          "**Microphone refused once on Mac.** macOS does not ask again; use the “Open Settings” button."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per its privacy policy and docs, HyperWhisper has three paths: local models keep audio on your device, your own API key sends audio from your device straight to the provider, and HyperWhisper Cloud routes audio through the maker’s edge servers to a speech provider.** The maker states it does not store audio or transcripts, with one exception for a Google Chirp route, where audio sits briefly in a storage bucket.",
          "The desktop apps send crash and performance diagnostics to Sentry by default, including an installation identifier, and the policy says you can switch this off in Settings. Local models are downloaded from Hugging Face, which receives your IP address and file names but no audio, per the docs."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**People who want free offline dictation** on Mac, Windows or Linux and are willing to download local models.",
          "**Privacy-minded users** who want to keep audio on the device and use cloud routes only deliberately.",
          "**Developers** who want a local API, an MCP server and public Apache-2.0 code to read."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Live streaming removed.** macOS 2.54.0 and Windows 1.17.0 removed live text while you speak, and the Mac release also removed Quick Capture into Apple Notes.",
          "**Speed and accuracy figures.** “5x” faster than typing, “99%” accuracy and “sub-700ms” latency are the maker’s claims.",
          "**Licence wording.** The Terms of Service grant a limited personal license, while the repository states Apache-2.0; the site does not reconcile the two.",
          "**Linux maturity.** Linux is labeled version 1 and its latest release is older than the macOS and Windows ones."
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
            App: "[Superwhisper](/power-local-llm/superwhisper-review)",
            Platforms: "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Free plan / paid Pro, closed source",
            "Key difference": "Dictation with on-device and cloud models, with mobile apps"
          },
          {
            App: "[Whispering](/power-local-llm/whispering-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Open-source dictation with local models or a cloud service you choose"
          },
          {
            App: "[Spokenly](/power-local-llm/spokenly-review)",
            Platforms: "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Dictation with free on-device Whisper and Parakeet models"
          },
          {
            App: "[MacWhisper](/power-local-llm/macwhisper-review)",
            Platforms: "Mac, iPhone, iPad",
            "Price / license": "Freemium / proprietary",
            "Key difference": "Local Whisper and Parakeet transcription for files and dictation on Apple devices"
          }
        ],
        note: "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is HyperWhisper free?",
            a: "Yes for local transcription: the home page says you can download the app and use offline transcription at no cost, forever. HyperWhisper Cloud is optional and paid with prepaid credits."
          },
          {
            q: "How much do HyperWhisper Cloud credits cost?",
            a: "The Terms of Service price credits at US$1 per 1,000 and add a non-refundable 6% processing fee; top-ups start at $5, and the homepage says credits expire after 12 months. Using your own API key does not use credits."
          },
          {
            q: "Is HyperWhisper open source?",
            a: "The open-source page says the desktop apps and the Cloud backend are under Apache-2.0, and the GitHub repository carries that license. The Terms of Service wording differs; this is not legal advice."
          },
          {
            q: "Who makes HyperWhisper?",
            a: "The privacy policy names Ray Amjad LTD, incorporated in the United Kingdom, as provider and data controller; the website says it is made by indie maker Ray Amjad."
          },
          {
            q: "What is the latest version of HyperWhisper?",
            a: "GitHub releases list macOS 2.54.0 and Windows 1.17.0 (both 1 January 2027) and Linux 1.15.0 (22 October 2026)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "HyperWhisper is worth a try if you want dictation that stays on your computer: local transcription is free on Mac, Windows and Linux and the code is public under Apache-2.0. Before using the cloud route, note that credits carry a 6% fee and expire and that audio then leaves your device. Review the Sentry crash-report setting, and read the Terms of Service if the licence matters to you."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[HyperWhisper website](https://www.hyperwhisper.com/en) — product summary, platforms and cloud options, checked 26 December 2026.",
          "[Open-source page](https://www.hyperwhisper.com/en/open-source) — Apache-2.0 statement.",
          "[Docs: system requirements](https://www.hyperwhisper.com/docs/system-requirements) and [models](https://www.hyperwhisper.com/docs/models) — platform limits and local models.",
          "[Privacy policy](https://www.hyperwhisper.com/en/legal/privacy-policy) and [data privacy docs](https://www.hyperwhisper.com/docs/data-privacy) — data flow, policy last updated 24 November 2026.",
          "[Terms of Service](https://www.hyperwhisper.com/en/legal/terms-of-service) — credits, fee and license wording, last updated 6 October 2026.",
          "[GitHub releases](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0, Windows 1.17.0 and Linux 1.15.0.",
          "[macOS first-run guide](https://www.hyperwhisper.com/docs/macos-first-run), [auto-paste](https://www.hyperwhisper.com/docs/auto-paste), [modes](https://www.hyperwhisper.com/docs/transcription-modes) and [Linux install](https://www.hyperwhisper.com/docs/linux-installation) — setup and troubleshooting.",
          "[macOS 2.54.0 release notes](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) and [Windows 1.17.0 release notes](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Superwhisper Review](/power-local-llm/superwhisper-review) — dictation for five platforms with local and cloud models.",
          "[Whispering Review](/power-local-llm/whispering-review) — free AGPL-licensed dictation for desktop.",
          "[Spokenly Review](/power-local-llm/spokenly-review) — dictation with free on-device models.",
          "[MacWhisper Review](/power-local-llm/macwhisper-review) — local Whisper transcription for Apple devices.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "HyperWhisper Review: Free Offline Dictation for Mac, Windows, Linux",
      description: "HyperWhisper dictates offline for free with local Whisper and Parakeet models on Mac, Windows and Linux. Apache-2.0 code, setup, hardware and costs.",
      url: "https://www.promptquorum.com/power-local-llm/hyperwhisper-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "People evaluating a dictation app that runs speech models locally"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "HyperWhisper",
          url: "https://www.hyperwhisper.com/en",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "2.54.0",
          license: "https://www.apache.org/licenses/LICENSE-2.0",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/hyperwhisper-review"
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
          name: "HyperWhisper Review",
          item: "https://www.promptquorum.com/power-local-llm/hyperwhisper-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "HyperWhisper-Rezension: kostenlos offline diktieren",
    seoTitle: "HyperWhisper-Rezension: Offline-Diktat gratis und offen",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/de) ist eine Diktier-App für macOS, Windows und Linux, die laut Website offline mit lokalen Whisper- und Parakeet-Modellen transkribiert und unter Apache-2.0 kostenlos und quelloffen ist. Die optionale Cloud-Route wird mit vorausbezahltem Guthaben bezahlt, auf das 6 % Bearbeitungsgebühr anfallen.",
    metaDescription: "HyperWhisper diktiert kostenlos offline mit lokalen Whisper- und Parakeet-Modellen auf Mac, Windows und Linux. Einrichtung, Hardware und Kosten.",
    twitterDescription: "HyperWhisper-Rezension: kostenloses Offline-Diktat mit lokalen Modellen, offener Code, Einrichtung, Hardwarebedarf und Kosten des optionalen Cloud-Guthabens.",
    audience: "Menschen, die wissen möchten, was HyperWhisper offline leistet, was das optionale Cloud-Guthaben kostet, wie sich die drei Plattformen in der Version unterscheiden und was die Quellen offenlassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HyperWhisper Rezension",
    targetKeywords: [
      "hyperwhisper rezension",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper cloud guthaben",
      "hyperwhisper open source",
      "hyperwhisper offline diktieren"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Der lokale Modus von HyperWhisper ist kostenlos und läuft offline auf Mac, Windows und Linux: Laut Hersteller lässt sich die Offline-Transkription dauerhaft ohne Kosten nutzen.** Der Code ist unter Apache-2.0 quelloffen; bezahlt wird nur die optionale HyperWhisper Cloud.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert HyperWhisper offline?",
        answer: "Im lokalen Modus laut Hersteller ja: Das Audio bleibt mit lokalen Modellen wie Whisper und Parakeet auf Ihrem Gerät, ohne Internet oder API-Schlüssel, und die Offline-Transkription ist kostenlos. Cloud-Wege, ob eigener API-Schlüssel oder HyperWhisper Cloud, senden Audio an einen Sprachdienst.",
        bullets: [
          "Laut Doku nutzt der lokale Modus unter anderem Whisper, Parakeet und für die optionale Textbereinigung Gemma 4.",
          "Die lokale Transkription ist laut Startseite kostenlos.",
          "HyperWhisper Cloud arbeitet mit Guthaben, nicht mit einem Abo.",
          "Laut Datenschutzerklärung senden die Desktop-Apps Absturzdiagnosen an Sentry, sofern Sie das nicht abschalten."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie HyperWhisper installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist HyperWhisper?",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "HyperWhisper einrichten",
        anchor: "setup"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die Sie kennen sollten",
        anchor: "who-should-not-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Artikel",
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
            text: "HyperWhisper ist eine kostenlose, quelloffene Diktier-App für Mac, Windows und Linux, die offline mit lokalen Modellen transkribiert und kostenpflichtiges Cloud-Guthaben als Option anbietet."
          },
          {
            type: "plain-terms",
            text: "Sie drücken eine Tastenkombination, sprechen, und bereinigter Text wird am Cursor eingefügt; das Sprachmodell läuft im lokalen Modus laut Hersteller auf Ihrem Gerät."
          }
        ],
        items: [
          "Neueste Releases: macOS 2.54.0 und Windows 1.17.0 am 1. Januar 2027, Linux 1.15.0 am 22. Oktober 2026 (GitHub-Releases).",
          "Lizenz: Die App steht laut Open-Source-Seite unter Apache-2.0, einschließlich des Cloud-Backends; die Nutzungsbedingungen beschreiben dagegen weiterhin eine eingeschränkte persönliche Lizenz.",
          "Cloud: Guthaben kostet 1 US-Dollar je 1.000, Aufladungen beginnen bei 5 Dollar, 6 % Bearbeitungsgebühr kommen hinzu, und Guthaben verfällt nach 12 Monaten.",
          "Hersteller: Die Datenschutzerklärung nennt Ray Amjad LTD, im Vereinigten Königreich eingetragen, als Anbieter und Verantwortlichen."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat HyperWhisper weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Genauigkeit und Datenschutz unten sind die des Herstellers."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie HyperWhisper installieren",
        content: "**Die lokale Nutzung ist kostenlos, aber HyperWhisper-Cloud-Guthaben trägt eine nicht erstattbare Gebühr von 6 % und verfällt, Absturzberichte der Desktop-App sind standardmäßig aktiv, und die Lizenzangaben der Seite sind nicht einheitlich.**",
        items: [
          "Was die Startseite nicht in den Vordergrund stellt: Laut [Nutzungsbedingungen](https://www.hyperwhisper.com/de/legal/terms-of-service) kostet Guthaben 1 US-Dollar je 1.000, zuzüglich einer nicht erstattbaren Bearbeitungsgebühr von 6 %, und die Startseite nennt einen Verfall nicht genutzten Guthabens nach 12 Monaten.",
          "Bekannte Einschränkung: Laut [Systemanforderungen](https://www.hyperwhisper.com/docs/system-requirements) braucht die lokale Gemma-Bereinigung einen Mac mit Apple Silicon, und die Linux-App unterstützt nur Ubuntu 22.04 oder neuer und Debian 12 oder neuer auf amd64; automatisches Einfügen setzt die Mitgliedschaft in der Gruppe `hyperwhisper-input` voraus.",
          "Vorsicht: Laut [Datenschutzerklärung](https://www.hyperwhisper.com/de/legal/privacy-policy) gehen Absturz- und Leistungsdiagnosen standardmäßig an Sentry, und mit eigenem API-Schlüssel oder HyperWhisper Cloud geht das Audio an einen Sprachanbieter.",
          "Unklar: Die [Open-Source-Seite](https://www.hyperwhisper.com/de/open-source) nennt Apache-2.0, doch die Nutzungsbedingungen, zuletzt aktualisiert am 6. Oktober 2026, gewähren weiterhin eine persönliche, eingeschränkte, widerrufliche Lizenz und untersagen Reverse Engineering; die Quellen erklären nicht, wie beides zusammenpasst.",
          "Alternativen: [Superwhisper](/de/power-local-llm/superwhisper-review) als Closed-Source-Option oder [Whispering](/de/power-local-llm/whispering-review) unter AGPL-3.0."
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "Was ist HyperWhisper?",
        content: [
          "**HyperWhisper ist eine Diktier-App, die laut Website bereinigten Text dort einfügt, wo Ihr Cursor steht, entweder mit lokalen Modellen offline oder mit Cloud-Modellen Ihrer Wahl.** Der Slogan lautet „Polished text in any app.“, die App läuft unter macOS, Windows und Linux und bietet Schreibmodi wie E-Mail, Notiz, Code und Meeting.",
          "Der Code liegt öffentlich bei GitHub als ray-amjad/hyperwhisper-app unter Apache-2.0, und die Website nennt Indie-Entwickler Ray Amjad als Macher. Die Datenschutzerklärung nennt Ray Amjad LTD, im Vereinigten Königreich eingetragen, als Anbieter und Verantwortlichen, und die Nutzungsbedingungen unterliegen dem Recht von England und Wales."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**HyperWhisper wird von der Website für macOS, Windows und Linux geladen; unter macOS geht auch Homebrew.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie sie"
        ],
        rows: [
          {
            Option: "Mac (macOS 14.6 oder neuer, Apple Silicon oder Intel)",
            "So erhalten Sie sie": "[Download-Seite von hyperwhisper.com](https://www.hyperwhisper.com/de/download) oder `brew install --cask hyperwhisper`"
          },
          {
            Option: "Windows 10 oder 11 (x64 oder ARM64)",
            "So erhalten Sie sie": "[Download-Seite von hyperwhisper.com](https://www.hyperwhisper.com/de/download)"
          },
          {
            Option: "Linux (Ubuntu 22.04+ oder Debian 12+, amd64)",
            "So erhalten Sie sie": "[Linux-Seite](https://www.hyperwhisper.com/de/linux) und [Installationsanleitung](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            Option: "Website",
            "So erhalten Sie sie": "[hyperwhisper.com](https://www.hyperwhisper.com/de)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie sie": "[hyperwhisper.com/de/legal/privacy-policy](https://www.hyperwhisper.com/de/legal/privacy-policy)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie sie": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "Versionen laut GitHub-Releases: macOS 2.54.0 (1. Januar 2027), Windows 1.17.0 (1. Januar 2027), Linux 1.15.0 (22. Oktober 2026). Cloud-Guthaben wird in US-Dollar berechnet: Aufladungen beginnen bei 5 $. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      setup: {
        id: "setup",
        title: "HyperWhisper einrichten",
        content: [
          "**Richten Sie den lokalen Modus in dieser Reihenfolge ein; die Schritte folgen der Erststart-Anleitung für macOS.**"
        ],
        numberedItems: [
          "Installieren Sie die App von der Download-Seite (oder auf dem Mac mit `brew install --cask hyperwhisper`). Unter Linux: `sudo apt install ./hyperwhisper_VERSION_amd64.deb`.",
          "Öffnen Sie die App und klicken Sie auf „Get started“.",
          "Erlaube das Mikrofon (Pflicht). Bedienungshilfen sind am Mac optional: Damit landet Text am Cursor, ohne sie in der Zwischenablage.",
          "Wählen Sie „On this Mac“ als Quelle und ein Modell: Parakeet V2, Parakeet V3, Whisper Base oder Whisper Large v3 Turbo.",
          "Wählen Sie Ihr Mikrofon und prüfen Sie, ob sich der Pegel bewegt.",
          "Machen Sie mit Ihrem Tastenkürzel eine Testaufnahme und schließen Sie ab."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Die Doku nennt macOS 14.6 oder neuer, Windows 10 oder neuer und Ubuntu 22.04 oder neuer; die Systemseite nennt kein RAM-Minimum, die Startseite empfiehlt 8 GB.**"
        ],
        columns: [
          "Punkt",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Punkt: "Mac",
            "Was die Quellen sagen": "macOS 14.6 (Sonoma) oder neuer, Apple Silicon oder Intel; lokales Whisper und Parakeet nutzen auf Apple Silicon GPU und Neural Engine, Intel nutzt die CPU; etwa 200 MB für die App plus 78 MB bis 3,1 GB je lokalem Modell"
          },
          {
            Punkt: "Windows",
            "Was die Quellen sagen": "Windows 10 oder neuer (11 empfohlen), x64 oder ARM64 mit getrennten Installern; .NET 10 Desktop Runtime enthalten; etwa 300 MB plus Modelle; eine DirectX-11-GPU beschleunigt lokale Modelle"
          },
          {
            Punkt: "Linux",
            "Was die Quellen sagen": "Ubuntu 22.04 oder neuer oder Debian 12 oder neuer, nur amd64, glibc 2.35 oder neuer, GNOME oder KDE Plasma; für Whisper wird eine Vulkan-GPU empfohlen"
          },
          {
            Punkt: "Lokale Bereinigung",
            "Was die Quellen sagen": "Gemma-4-Modelle ab etwa 3,1 GB (Standard E2B, etwa 4 GB Speicher empfohlen); auf dem Mac ist Apple Silicon nötig"
          },
          {
            Punkt: "RAM",
            "Was die Quellen sagen": "Startseite: 8 GB empfohlen; kein Minimum auf der Systemanforderungsseite"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Die Sprachmodelle laufen auf Ihrem Gerät, und Gemma 4 kann den Text lokal bereinigen.**"
        ],
        items: [
          "**Whisper** von 78 MB (Tiny) bis 3,1 GB (Large), 101 Sprachen; die Doku nennt Small (488 MB) die beste Balance.",
          "**Parakeet** V2 für Englisch und V3 für europäische Sprachen, je nach Plattform etwa 474 bis 671 MB.",
          "**Apple Speech** und **Nemotron 3.5** unter macOS; das mehrsprachige Nemotron deckt Chinesisch, Japanisch, Koreanisch und Arabisch offline ab.",
          "**Gemma 4** zur optionalen Bereinigung: E2B ist 3,1 GB groß und braucht rund 4 GB Speicher. Auf Intel-Macs nicht unterstützt.",
          "**Eigener Server:** eigene OpenAI-kompatible Endpunkte wie Ollama oder LM Studio."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Die wichtigsten Funktionen, wie Website und Doku des Herstellers sie beschreiben.**"
        ],
        items: [
          "**Lokale Transkription.** Whisper-Modelle (laut Doku 101 Sprachen), Parakeet V2 (Englisch) und V3 (25 europäische Sprachen unter macOS, 26 unter Windows und Linux) sowie Apple Speech unter macOS.",
          "**Optionale lokale Bereinigung.** Gemma-4-Modelle entfernen Füllwörter, korrigieren Zeichensetzung und formatieren Text offline über einen mitgelieferten llama.cpp-Server.",
          "**Schreibmodi und Vokabular.** Modi wie E-Mail, Notiz, Code und Meeting sowie ein eigenes Vokabular.",
          "**Cloud-Routen.** Eigene API-Schlüssel für Anbieter wie Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox und Google Gemini, eigene OpenAI-kompatible Endpunkte wie Ollama oder LM Studio oder HyperWhisper-Cloud-Guthaben.",
          "**Dateien.** Dateitranskription mit Stilleerkennung.",
          "**Automatisierung.** Eine lokale API und ein MCP-Server für andere Werkzeuge."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Modi speichern Engine, Sprache und Formatregeln je Aufgabe.**"
        ],
        items: [
          "**Überall diktieren:** Der Standardmodus Hyper passt sich der aktiven App an.",
          "**E-Mail oder Notizen:** zu Mail oder Note wechseln; das Kürzel ist `⌃⇧K` am Mac und `Ctrl+Shift+.` unter Windows.",
          "**Code:** Im Code-Modus tippt „open paren“ eine `(`.",
          "**Audiodateien:** Unter Windows 1.17.0 eine WAV-, MP3- oder M4A-Datei rechtsklicken und „Öffnen mit“ wählen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Diese Punkte stammen aus den Fehlerhinweisen der Doku.**"
        ],
        items: [
          "**Am Mac wird nichts eingefügt.** HyperWhisper unter Datenschutz & Sicherheit, Bedienungshilfen aktivieren und neu starten.",
          "**Unter Linux mit Wayland gehen Kürzel oder Einfügen nicht.** Den Benutzer in die Gruppe `hyperwhisper-input` aufnehmen und neu anmelden.",
          "**Die lokale Bereinigung startet nicht.** Ein anderes Programm kann Port 37219 belegen; HyperWhisper wechselt den Port nicht.",
          "**Mikrofon am Mac einmal abgelehnt.** macOS fragt nicht erneut; nutze die Schaltfläche „Open Settings“."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung und Doku gibt es drei Wege: Lokale Modelle lassen das Audio auf dem Gerät, ein eigener API-Schlüssel sendet Audio direkt vom Gerät zum Anbieter, und HyperWhisper Cloud leitet Audio über die Edge-Server des Herstellers an einen Sprachanbieter.** Der Hersteller gibt an, Audio und Transkripte nicht zu speichern, mit einer Ausnahme für eine Google-Chirp-Route, bei der Audio kurz in einem Speicher-Bucket liegt.",
          "Die Desktop-Apps senden standardmäßig Absturz- und Leistungsdiagnosen an Sentry, einschließlich einer Installationskennung, und laut Erklärung lässt sich das in den Einstellungen abschalten. Lokale Modelle werden von Hugging Face geladen, das laut Doku Ihre IP-Adresse und Dateinamen erhält, aber kein Audio."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Menschen, die kostenloses Offline-Diktat** auf Mac, Windows oder Linux möchten und bereit sind, lokale Modelle zu laden.",
          "**Datenschutzbewusste Nutzer**, die das Audio auf dem Gerät halten und Cloud-Routen nur bewusst nutzen wollen.",
          "**Entwickler**, die eine lokale API, einen MCP-Server und öffentlichen Apache-2.0-Code zum Nachlesen wollen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "**Live-Streaming entfernt.** macOS 2.54.0 und Windows 1.17.0 haben die Textausgabe während des Sprechens entfernt; die Mac-Version strich außerdem Quick Capture für Apple Notizen.",
          "**Angaben zu Tempo und Genauigkeit.** „5x“ schneller als Tippen, „99 %“ Genauigkeit und „unter 700 ms“ Latenz sind Angaben des Herstellers.",
          "**Lizenzwortlaut.** Die Nutzungsbedingungen gewähren nur eine beschränkte persönliche Lizenz, das Repository nennt Apache-2.0; die Website löst das nicht auf.",
          "**Reife unter Linux.** Linux ist als Version 1 gekennzeichnet, und sein neuestes Release ist älter als die für macOS und Windows."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            Plattformen: "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Gratis-Tarif / kostenpflichtiges Pro, Closed Source",
            "Wichtigster Unterschied": "Diktat mit Modellen auf dem Gerät und in der Cloud, mit Mobil-Apps"
          },
          {
            App: "[Whispering](/de/power-local-llm/whispering-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Open-Source-Diktat mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl"
          },
          {
            App: "[Spokenly](/de/power-local-llm/spokenly-review)",
            Plattformen: "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wichtigster Unterschied": "Diktat mit kostenlosen Whisper- und Parakeet-Modellen auf dem Gerät"
          },
          {
            App: "[MacWhisper](/de/power-local-llm/macwhisper-review)",
            Plattformen: "Mac, iPhone, iPad",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Lokale Whisper- und Parakeet-Transkription für Dateien und Diktat auf Apple-Geräten"
          }
        ],
        note: "Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf ihrer eigenen Seite."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist HyperWhisper kostenlos?",
            a: "Für die lokale Transkription ja: Laut Startseite können Sie die App herunterladen und die Offline-Transkription dauerhaft kostenlos nutzen. HyperWhisper Cloud ist optional und wird mit Prepaid-Guthaben bezahlt."
          },
          {
            q: "Was kostet das Cloud-Guthaben von HyperWhisper?",
            a: "Die Nutzungsbedingungen setzen Guthaben bei 1 US-Dollar je 1.000 an und addieren eine nicht erstattbare Bearbeitungsgebühr von 6 %; Aufladungen beginnen bei 5 Dollar, und laut Startseite verfällt Guthaben nach 12 Monaten. Mit eigenem API-Schlüssel wird kein Guthaben verbraucht."
          },
          {
            q: "Ist HyperWhisper Open Source?",
            a: "Die Open-Source-Seite nennt Apache-2.0 für die Desktop-Apps und das Cloud-Backend, und das GitHub-Repository trägt diese Lizenz. Die Nutzungsbedingungen weichen im Wortlaut ab; das ist keine Rechtsberatung."
          },
          {
            q: "Wer entwickelt HyperWhisper?",
            a: "Die Datenschutzerklärung nennt Ray Amjad LTD, im Vereinigten Königreich eingetragen, als Anbieter und Verantwortlichen; die Website nennt Indie-Entwickler Ray Amjad als Macher."
          },
          {
            q: "Was ist die aktuelle Version von HyperWhisper?",
            a: "GitHub-Releases nennen macOS 2.54.0 und Windows 1.17.0 (beide 1. Januar 2027) sowie Linux 1.15.0 (22. Oktober 2026)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "HyperWhisper lohnt einen Versuch, wenn Ihr Diktat auf dem eigenen Rechner bleiben soll: Die lokale Transkription ist auf Mac, Windows und Linux kostenlos, der Code liegt offen unter Apache-2.0. Vor dem Cloud-Weg gilt: Auf das Guthaben kommen 6 % Gebühr, es verfällt, und das Audio verlässt dann Ihr Gerät. Prüfen Sie die Sentry-Einstellung für Absturzberichte und lesen Sie die Nutzungsbedingungen, falls Ihnen die Lizenz wichtig ist."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[HyperWhisper-Website](https://www.hyperwhisper.com/de) — Produktüberblick, Plattformen und Cloud-Optionen, geprüft am 26. Dezember 2026.",
          "[Open-Source-Seite](https://www.hyperwhisper.com/de/open-source) — Aussage zu Apache-2.0.",
          "[Doku: Systemanforderungen](https://www.hyperwhisper.com/docs/system-requirements) und [Modelle](https://www.hyperwhisper.com/docs/models) — Plattformgrenzen und lokale Modelle.",
          "[Datenschutzerklärung](https://www.hyperwhisper.com/de/legal/privacy-policy) und [Datenschutz-Doku](https://www.hyperwhisper.com/docs/data-privacy) — Datenfluss, Erklärung zuletzt aktualisiert am 24. November 2026.",
          "[Nutzungsbedingungen](https://www.hyperwhisper.com/de/legal/terms-of-service) — Guthaben, Gebühr und Lizenzwortlaut, zuletzt aktualisiert am 6. Oktober 2026.",
          "[GitHub-Releases](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0, Windows 1.17.0 und Linux 1.15.0.",
          "[Erststart-Anleitung macOS](https://www.hyperwhisper.com/docs/macos-first-run), [Auto-Paste](https://www.hyperwhisper.com/docs/auto-paste), [Modi](https://www.hyperwhisper.com/docs/transcription-modes) und [Linux-Installation](https://www.hyperwhisper.com/docs/linux-installation) — Einrichtung und Fehlerhilfe.",
          "[Release Notes macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) und [Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Superwhisper Rezension](/de/power-local-llm/superwhisper-review) — Diktat für fünf Plattformen mit lokalen und Cloud-Modellen.",
          "[Whispering Rezension](/de/power-local-llm/whispering-review) — kostenloses Diktat unter AGPL für den Desktop.",
          "[Spokenly Rezension](/de/power-local-llm/spokenly-review) — Diktat mit kostenlosen Modellen auf dem Gerät.",
          "[MacWhisper Rezension](/de/power-local-llm/macwhisper-review) — lokale Whisper-Transkription für Apple-Geräte.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Reseña HyperWhisper: dictado sin conexión gratis",
    seoTitle: "Reseña HyperWhisper: dictado sin conexión gratis y abierto",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/es) es una app de dictado para macOS, Windows y Linux que, según su web, transcribe sin conexión con modelos locales Whisper y Parakeet y es gratuita y de código abierto bajo Apache-2.0. Su ruta opcional en la nube se paga con créditos prepagados que llevan una comisión de procesamiento del 6 %.",
    metaDescription: "HyperWhisper dicta sin conexión y gratis con modelos locales Whisper y Parakeet en Mac, Windows y Linux. Instalación, hardware y costes reales.",
    twitterDescription: "Reseña de HyperWhisper: dictado sin conexión gratis con modelos locales, código abierto, instalación, hardware y coste de los créditos opcionales.",
    audience: "Personas que quieren saber qué hace HyperWhisper sin conexión, cuánto cuestan sus créditos opcionales en la nube, cómo difieren las tres plataformas en versión y qué dejan sin confirmar las fuentes.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de HyperWhisper",
    targetKeywords: [
      "reseña hyperwhisper",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper créditos nube",
      "hyperwhisper código abierto",
      "hyperwhisper dictado sin conexión"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**El modo local de HyperWhisper es gratis y funciona sin conexión en Mac, Windows y Linux: según el desarrollador, la transcripción sin conexión se usa sin coste, para siempre.** El código es abierto bajo Apache-2.0; solo HyperWhisper Cloud, opcional, es de pago.",
    quickAnswerTop: {
      es: {
        question: "¿HyperWhisper funciona sin conexión?",
        answer: "Sí en modo local, según el desarrollador: el audio se queda en tu equipo con modelos locales como Whisper y Parakeet, sin internet ni clave API, y la transcripción sin conexión es gratis. Las rutas en la nube, con tu clave o HyperWhisper Cloud, envían el audio a un proveedor.",
        bullets: [
          "Los modelos locales que cita la documentación incluyen Whisper, Parakeet y, para la limpieza opcional, Gemma 4.",
          "La transcripción local es gratuita, según la página de inicio.",
          "HyperWhisper Cloud funciona con créditos prepagados, no con suscripción.",
          "Según su política de privacidad, las apps de escritorio envían diagnósticos de fallos a Sentry salvo que lo desactives."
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
        label: "Antes de instalar HyperWhisper",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es HyperWhisper?",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar HyperWhisper",
        anchor: "setup"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites que conviene saber",
        anchor: "who-should-not-use"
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
            text: "HyperWhisper es una app de dictado gratuita y de código abierto para Mac, Windows y Linux que transcribe sin conexión con modelos locales y ofrece créditos de pago en la nube como opción."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo, hablas y el texto limpio se pega en el cursor; en modo local el modelo de voz se ejecuta en tu dispositivo, según el desarrollador."
          }
        ],
        items: [
          "Últimas versiones: macOS 2.54.0 y Windows 1.17.0 el 1 de enero de 2027, Linux 1.15.0 el 22 de octubre de 2026 (versiones de GitHub).",
          "Licencia: la app es Apache-2.0, incluido el backend de la nube, según la página de código abierto; los Términos del servicio aún describen una licencia personal limitada.",
          "Nube: los créditos cuestan 1 US$ por 1.000, las recargas empiezan en 5 $, se añade una comisión del 6 % y los créditos caducan a los 12 meses.",
          "Desarrollador: la política de privacidad nombra a Ray Amjad LTD, constituida en el Reino Unido, como proveedor y responsable del tratamiento."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado, ejecutado ni medido HyperWhisper. Las afirmaciones sobre velocidad, precisión y privacidad de abajo son las del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar HyperWhisper",
        content: "**El uso local es gratuito, pero los créditos de HyperWhisper Cloud llevan una comisión del 6 % no reembolsable y caducan, los informes de fallos de la app de escritorio están activados por defecto y el texto de licencia del sitio no es coherente.**",
        items: [
          "Lo que la portada no destaca: según los [Términos del servicio](https://www.hyperwhisper.com/es/legal/terms-of-service), los créditos cuestan 1 US$ por 1.000 con una comisión de procesamiento del 6 % no reembolsable añadida, y la portada indica que los créditos no usados caducan 12 meses después de la compra.",
          "Límite conocido: los [requisitos del sistema](https://www.hyperwhisper.com/docs/system-requirements) indican que la limpieza local con Gemma requiere un Mac con Apple silicon, y la app de Linux solo admite Ubuntu 22.04 o posterior y Debian 12 o posterior en amd64; el pegado automático exige pertenecer al grupo `hyperwhisper-input`.",
          "Cuidado: según la [política de privacidad](https://www.hyperwhisper.com/es/legal/privacy-policy), los diagnósticos de fallos y rendimiento van a Sentry por defecto, y con tu propia clave de API o con HyperWhisper Cloud el audio va a un proveedor de voz.",
          "Poco claro: la [página de código abierto](https://www.hyperwhisper.com/es/open-source) dice Apache-2.0, pero los Términos del servicio, actualizados el 6 de octubre de 2026, siguen concediendo una licencia personal, limitada y revocable y prohíben la ingeniería inversa; las fuentes no explican cómo encajan.",
          "Alternativas: [Superwhisper](/es/power-local-llm/superwhisper-review) como opción de código cerrado, o [Whispering](/es/power-local-llm/whispering-review) bajo AGPL-3.0."
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "¿Qué es HyperWhisper?",
        content: [
          "**HyperWhisper es una app de dictado que, según su web, escribe texto limpio donde está tu cursor, con modelos locales sin conexión o con modelos en la nube que elijas.** Su lema es “Polished text in any app.”, funciona en macOS, Windows y Linux y ofrece modos de escritura como correo, nota, código y reunión.",
          "El código es público en GitHub como ray-amjad/hyperwhisper-app bajo Apache-2.0, y la web dice que lo hace el desarrollador independiente Ray Amjad. La política de privacidad nombra a Ray Amjad LTD, constituida en el Reino Unido, como proveedor y responsable del tratamiento, y los Términos del servicio se rigen por las leyes de Inglaterra y Gales."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**HyperWhisper se descarga desde su web para macOS, Windows y Linux; en macOS también sirve Homebrew.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirla"
        ],
        rows: [
          {
            "Opción": "Mac (macOS 14.6 o posterior, Apple silicon o Intel)",
            "Cómo conseguirla": "[página de descarga de hyperwhisper.com](https://www.hyperwhisper.com/es/download) o `brew install --cask hyperwhisper`"
          },
          {
            "Opción": "Windows 10 u 11 (x64 o ARM64)",
            "Cómo conseguirla": "[página de descarga de hyperwhisper.com](https://www.hyperwhisper.com/es/download)"
          },
          {
            "Opción": "Linux (Ubuntu 22.04+ o Debian 12+, amd64)",
            "Cómo conseguirla": "[página de Linux](https://www.hyperwhisper.com/es/linux) y [guía de instalación](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[hyperwhisper.com](https://www.hyperwhisper.com/es)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[hyperwhisper.com/es/legal/privacy-policy](https://www.hyperwhisper.com/es/legal/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirla": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "Versiones según las versiones de GitHub: macOS 2.54.0 (1 de enero de 2027), Windows 1.17.0 (1 de enero de 2027), Linux 1.15.0 (22 de octubre de 2026). Los créditos de la nube se cobran en dólares: las recargas empiezan en 5 $. Los precios en tu país pueden variar según impuestos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar HyperWhisper",
        content: [
          "**Configura el modo local en este orden; las pantallas siguen la guía de primer inicio de macOS.**"
        ],
        numberedItems: [
          "Instala la app desde la página de descarga (o `brew install --cask hyperwhisper` en Mac). En Linux: `sudo apt install ./hyperwhisper_VERSION_amd64.deb`.",
          "Abre la app y pulsa «Get started».",
          "Permite el micrófono (obligatorio). La accesibilidad es opcional en Mac: con ella el texto va al cursor; sin ella, al portapapeles.",
          "Elige «On this Mac» como origen y un modelo: Parakeet V2, Parakeet V3, Whisper Base o Whisper Large v3 Turbo.",
          "Elige tu micrófono y comprueba que el nivel se mueve.",
          "Haz una grabación de prueba con tu atajo y termina."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**La documentación indica macOS 14.6 o posterior, Windows 10 o posterior y Ubuntu 22.04 o posterior; la página del sistema no da un mínimo de RAM y la portada recomienda 8 GB.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Mac",
            "Qué dicen las fuentes": "macOS 14.6 (Sonoma) o posterior, Apple silicon o Intel; Whisper y Parakeet locales usan la GPU y el Neural Engine en Apple silicon, Intel usa la CPU; unos 200 MB para la app más 78 MB a 3,1 GB por modelo local"
          },
          {
            Elemento: "Windows",
            "Qué dicen las fuentes": "Windows 10 o posterior (se recomienda 11), x64 o ARM64 con instaladores distintos; incluye .NET 10 Desktop Runtime; unos 300 MB más modelos; una GPU DirectX 11 acelera los modelos locales"
          },
          {
            Elemento: "Linux",
            "Qué dicen las fuentes": "Ubuntu 22.04 o posterior o Debian 12 o posterior, solo amd64, glibc 2.35 o posterior, GNOME o KDE Plasma; se recomienda una GPU con Vulkan para Whisper"
          },
          {
            Elemento: "Limpieza local",
            "Qué dicen las fuentes": "Modelos Gemma 4 desde unos 3,1 GB (por defecto E2B, se recomiendan unos 4 GB de memoria); en Mac requieren Apple silicon"
          },
          {
            Elemento: "RAM",
            "Qué dicen las fuentes": "Portada: 8 GB recomendados; sin mínimo en la página de requisitos"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Los modelos de voz se ejecutan en tu equipo y Gemma 4 puede limpiar el texto en local.**"
        ],
        items: [
          "**Whisper** desde 78 MB (Tiny) hasta 3,1 GB (Large), 101 idiomas; la documentación considera Small (488 MB) el mejor equilibrio.",
          "**Parakeet** V2 para inglés y V3 para idiomas europeos, unos 474 a 671 MB según la plataforma.",
          "**Apple Speech** y **Nemotron 3.5** en macOS; el Nemotron multilingüe cubre sin conexión chino, japonés, coreano y árabe.",
          "**Gemma 4** para la limpieza opcional: E2B ocupa 3,1 GB y pide unos 4 GB de memoria. No disponible en Mac con Intel.",
          "**Tu propio servidor:** puntos de acceso compatibles con OpenAI como Ollama o LM Studio."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Las funciones principales, tal como las describen la web y la documentación del desarrollador.**"
        ],
        items: [
          "**Transcripción local.** Modelos Whisper (101 idiomas según la documentación), Parakeet V2 (inglés) y V3 (25 idiomas europeos en macOS, 26 en Windows y Linux) y Apple Speech en macOS.",
          "**Limpieza local opcional.** Los modelos Gemma 4 quitan muletillas, corrigen la puntuación y dan formato al texto sin conexión mediante un servidor llama.cpp incluido.",
          "**Modos de escritura y vocabulario.** Modos como correo, nota, código y reunión, más un vocabulario personalizado.",
          "**Rutas en la nube.** Tus propias claves de API para proveedores como Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox y Google Gemini, endpoints compatibles con OpenAI como Ollama o LM Studio, o créditos de HyperWhisper Cloud.",
          "**Archivos.** Transcripción de archivos con detección de silencios.",
          "**Automatización.** Una API local y un servidor MCP para otras herramientas."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Los modos guardan motor, idioma y formato para cada tarea.**"
        ],
        items: [
          "**Dictar en cualquier sitio:** el modo Hyper predeterminado se adapta a la app activa.",
          "**Correo o notas:** cambia a Mail o Note; el atajo es `⌃⇧K` en Mac y `Ctrl+Shift+.` en Windows.",
          "**Código:** en modo Code, decir «open paren» escribe `(`.",
          "**Archivos de audio:** en Windows 1.17.0, clic derecho en un WAV, MP3 o M4A y «Abrir con»."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**Proceden de las notas de solución de problemas de la documentación.**"
        ],
        items: [
          "**No se pega nada en Mac.** Activa HyperWhisper en Privacidad y seguridad, Accesibilidad, y reinicia la app.",
          "**En Linux con Wayland fallan atajos o pegado.** Añade tu usuario al grupo `hyperwhisper-input` y vuelve a iniciar sesión.",
          "**La limpieza local no arranca.** Otro programa puede ocupar el puerto 37219; HyperWhisper no cambia de puerto.",
          "**Micrófono rechazado una vez en Mac.** macOS no vuelve a preguntar; usa el botón «Open Settings»."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según su política de privacidad y su documentación, HyperWhisper tiene tres vías: los modelos locales dejan el audio en tu dispositivo, tu propia clave de API envía el audio directamente al proveedor y HyperWhisper Cloud lo enruta por los servidores perimetrales del desarrollador hasta un proveedor de voz.** El desarrollador afirma no almacenar audio ni transcripciones, con una excepción para una ruta de Google Chirp, en la que el audio permanece brevemente en un bucket de almacenamiento.",
          "Las apps de escritorio envían por defecto diagnósticos de fallos y rendimiento a Sentry, con un identificador de instalación, y la política dice que puedes desactivarlo en Ajustes. Los modelos locales se descargan de Hugging Face, que según la documentación recibe tu dirección IP y los nombres de archivo, pero no audio."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Personas que quieren dictado gratuito sin conexión** en Mac, Windows o Linux y no les importa descargar modelos locales.",
          "**Usuarios atentos a la privacidad** que quieren mantener el audio en el dispositivo y usar las rutas en la nube solo a propósito.",
          "**Desarrolladores** que quieren una API local, un servidor MCP y código Apache-2.0 público que leer."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene saber",
        items: [
          "**Transmisión en directo eliminada.** macOS 2.54.0 y Windows 1.17.0 quitaron el texto en directo mientras hablas; la versión de Mac también quitó Quick Capture hacia Notas de Apple.",
          "**Cifras de velocidad y precisión.** «5x» más rápido que teclear, «99 %» de precisión y latencia «inferior a 700 ms» son afirmaciones del desarrollador.",
          "**Texto de la licencia.** Los términos de servicio conceden una licencia personal limitada, mientras el repositorio indica Apache-2.0; la web no concilia ambos.",
          "**Madurez en Linux.** Linux figura como versión 1 y su última publicación es anterior a las de macOS y Windows."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Plan gratuito / Pro de pago, código cerrado",
            "Diferencia clave": "Dictado con modelos en el dispositivo y en la nube, con apps móviles"
          },
          {
            App: "[Whispering](/es/power-local-llm/whispering-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Dictado de código abierto con modelos locales o un servicio en la nube a tu elección"
          },
          {
            App: "[Spokenly](/es/power-local-llm/spokenly-review)",
            Plataformas: "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "Dictado con modelos Whisper y Parakeet gratuitos en el dispositivo"
          },
          {
            App: "[MacWhisper](/es/power-local-llm/macwhisper-review)",
            Plataformas: "Mac, iPhone, iPad",
            "Precio / licencia": "Freemium / propietario",
            "Diferencia clave": "Transcripción local con Whisper y Parakeet para archivos y dictado en dispositivos Apple"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿HyperWhisper es gratis?",
            a: "Sí para la transcripción local: según la página de inicio, puedes descargar la app y usar la transcripción sin conexión sin coste, para siempre. HyperWhisper Cloud es opcional y se paga con créditos prepagados."
          },
          {
            q: "¿Cuánto cuestan los créditos de HyperWhisper Cloud?",
            a: "Los Términos del servicio fijan los créditos en 1 US$ por 1.000 y añaden una comisión de procesamiento del 6 % no reembolsable; las recargas empiezan en 5 $ y, según la portada, los créditos caducan a los 12 meses. Con tu propia clave de API no se gastan créditos."
          },
          {
            q: "¿HyperWhisper es de código abierto?",
            a: "La página de código abierto dice que las apps de escritorio y el backend de la nube están bajo Apache-2.0, y el repositorio de GitHub lleva esa licencia. El texto de los Términos del servicio difiere; esto no es asesoramiento legal."
          },
          {
            q: "¿Quién desarrolla HyperWhisper?",
            a: "La política de privacidad nombra a Ray Amjad LTD, constituida en el Reino Unido, como proveedor y responsable del tratamiento; la web dice que lo hace el desarrollador independiente Ray Amjad."
          },
          {
            q: "¿Cuál es la última versión de HyperWhisper?",
            a: "Las versiones de GitHub indican macOS 2.54.0 y Windows 1.17.0 (ambas del 1 de enero de 2027) y Linux 1.15.0 (22 de octubre de 2026)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vale la pena probar HyperWhisper si quieres un dictado que se quede en tu equipo: la transcripción local es gratis en Mac, Windows y Linux y el código es público bajo Apache-2.0. Antes de usar la nube, ten en cuenta que los créditos llevan un 6 % de comisión y caducan, y que el audio sale entonces de tu equipo. Revisa el ajuste de informes de fallos de Sentry y lee los términos si la licencia te importa."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de HyperWhisper](https://www.hyperwhisper.com/es) — resumen del producto, plataformas y opciones en la nube, consultado el 26 de diciembre de 2026.",
          "[Página de código abierto](https://www.hyperwhisper.com/es/open-source) — afirmación Apache-2.0.",
          "[Documentación: requisitos del sistema](https://www.hyperwhisper.com/docs/system-requirements) y [modelos](https://www.hyperwhisper.com/docs/models) — límites por plataforma y modelos locales.",
          "[Política de privacidad](https://www.hyperwhisper.com/es/legal/privacy-policy) y [documentación de privacidad](https://www.hyperwhisper.com/docs/data-privacy) — flujo de datos, política actualizada el 24 de noviembre de 2026.",
          "[Términos del servicio](https://www.hyperwhisper.com/es/legal/terms-of-service) — créditos, comisión y texto de licencia, actualizados el 6 de octubre de 2026.",
          "[Versiones de GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0, Windows 1.17.0 y Linux 1.15.0.",
          "[Primer inicio en macOS](https://www.hyperwhisper.com/docs/macos-first-run), [pegado automático](https://www.hyperwhisper.com/docs/auto-paste), [modos](https://www.hyperwhisper.com/docs/transcription-modes) e [instalación en Linux](https://www.hyperwhisper.com/docs/linux-installation) — configuración y problemas.",
          "[Notas de macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) y [Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Superwhisper](/es/power-local-llm/superwhisper-review) — dictado para cinco plataformas con modelos locales y en la nube.",
          "[Reseña de Whispering](/es/power-local-llm/whispering-review) — dictado gratuito con licencia AGPL para escritorio.",
          "[Reseña de Spokenly](/es/power-local-llm/spokenly-review) — dictado con modelos gratuitos en el dispositivo.",
          "[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción local con Whisper para dispositivos Apple.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Avis HyperWhisper : dictée hors ligne gratuite",
    seoTitle: "Avis HyperWhisper : dictée hors ligne gratuite et libre",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/fr) est une appli de dictée pour macOS, Windows et Linux qui, selon son site, transcrit hors ligne avec des modèles locaux Whisper et Parakeet et est gratuite et open source sous Apache-2.0. Sa voie cloud facultative se paie avec des crédits prépayés assortis de 6 % de frais de traitement.",
    metaDescription: "HyperWhisper dicte hors ligne gratuitement avec des modèles Whisper et Parakeet locaux sur Mac, Windows et Linux. Installation, matériel et coûts.",
    twitterDescription: "Avis HyperWhisper : dictée hors ligne gratuite avec modèles locaux, code ouvert, installation, matériel requis et coût des crédits cloud facultatifs.",
    audience: "Les personnes qui veulent savoir ce que HyperWhisper fait hors ligne, ce que coûtent ses crédits cloud facultatifs, comment les trois plateformes diffèrent en version et ce que les sources laissent sans confirmation.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis HyperWhisper",
    targetKeywords: [
      "avis hyperwhisper",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper crédits cloud",
      "hyperwhisper open source",
      "hyperwhisper dictée hors ligne"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**Le mode local de HyperWhisper est gratuit et fonctionne hors ligne sur Mac, Windows et Linux : selon l’éditeur, la transcription hors ligne s’utilise sans frais, pour toujours.** Le code est open source sous Apache-2.0 ; seul HyperWhisper Cloud, facultatif, est payant.",
    quickAnswerTop: {
      fr: {
        question: "HyperWhisper fonctionne-t-il hors ligne ?",
        answer: "Oui en mode local, selon l’éditeur : l’audio reste sur votre appareil avec des modèles locaux comme Whisper et Parakeet, sans internet ni clé API, et la transcription hors ligne est gratuite. Les voies cloud, avec votre clé ou HyperWhisper Cloud, envoient l’audio à un fournisseur.",
        bullets: [
          "Les modèles locaux cités par la documentation incluent Whisper, Parakeet et, pour le nettoyage facultatif, Gemma 4.",
          "La transcription locale est gratuite, selon la page d’accueil.",
          "HyperWhisper Cloud fonctionne avec des crédits prépayés, pas avec un abonnement.",
          "Selon sa politique de confidentialité, les applis de bureau envoient des diagnostics de plantage à Sentry sauf si vous le désactivez."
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
        label: "Avant d’installer HyperWhisper",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que HyperWhisper ?",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer HyperWhisper",
        anchor: "setup"
      },
      {
        label: "Ce qu’il vous faut",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Limites à connaître",
        anchor: "who-should-not-use"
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
        label: "Lectures associées",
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
            text: "HyperWhisper est une appli de dictée gratuite et open source pour Mac, Windows et Linux qui transcrit hors ligne avec des modèles locaux et propose des crédits cloud payants en option."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci, vous parlez, et le texte nettoyé se colle au curseur ; en mode local, le modèle vocal tourne sur votre appareil, selon l’éditeur."
          }
        ],
        items: [
          "Dernières versions : macOS 2.54.0 et Windows 1.17.0 le 1er janvier 2027, Linux 1.15.0 le 22 octobre 2026 (versions GitHub).",
          "Licence : l’appli est sous Apache-2.0, backend cloud compris, selon la page open source ; les conditions d’utilisation décrivent encore une licence personnelle limitée.",
          "Cloud : les crédits coûtent 1 US$ pour 1 000, les recharges commencent à 5 $, 6 % de frais de traitement s’ajoutent et les crédits expirent au bout de 12 mois.",
          "Éditeur : la politique de confidentialité nomme Ray Amjad LTD, constituée au Royaume-Uni, comme fournisseur et responsable du traitement."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a ni installé, ni exécuté, ni mesuré HyperWhisper. Les affirmations sur la vitesse, la précision et la confidentialité ci-dessous sont celles de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer HyperWhisper",
        content: "**L’usage local est gratuit, mais les crédits HyperWhisper Cloud portent 6 % de frais non remboursables et expirent, les rapports de plantage de l’appli de bureau sont activés par défaut et le texte de licence du site n’est pas cohérent.**",
        items: [
          "Ce que la page d’accueil ne met pas en avant : selon les [conditions d’utilisation](https://www.hyperwhisper.com/fr/legal/terms-of-service), les crédits coûtent 1 US$ pour 1 000 avec 6 % de frais de traitement non remboursables en plus, et la page d’accueil indique que les crédits non utilisés expirent 12 mois après l’achat.",
          "Limite connue : la [configuration requise](https://www.hyperwhisper.com/docs/system-requirements) indique que le nettoyage local avec Gemma exige un Mac Apple silicon, et l’appli Linux ne prend en charge qu’Ubuntu 22.04 ou plus récent et Debian 12 ou plus récent en amd64 ; le collage automatique exige l’appartenance au groupe `hyperwhisper-input`.",
          "Attention : selon la [politique de confidentialité](https://www.hyperwhisper.com/fr/legal/privacy-policy), les diagnostics de plantage et de performance vont à Sentry par défaut, et avec votre propre clé d’API ou HyperWhisper Cloud l’audio va à un fournisseur vocal.",
          "Flou : la [page open source](https://www.hyperwhisper.com/fr/open-source) dit Apache-2.0, mais les conditions d’utilisation, mises à jour le 6 octobre 2026, accordent encore une licence personnelle, limitée et révocable et interdisent la rétro-ingénierie ; les sources n’expliquent pas comment les deux s’accordent.",
          "Alternatives : [Superwhisper](/fr/power-local-llm/superwhisper-review), option à code fermé, ou [Whispering](/fr/power-local-llm/whispering-review) sous AGPL-3.0."
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "Qu’est-ce que HyperWhisper ?",
        content: [
          "**HyperWhisper est une appli de dictée qui, selon son site, saisit un texte nettoyé là où se trouve votre curseur, avec des modèles locaux hors ligne ou des modèles cloud de votre choix.** Sa devise est « Polished text in any app. », elle fonctionne sous macOS, Windows et Linux et propose des modes d’écriture comme e-mail, note, code et réunion.",
          "Le code est public sur GitHub sous le nom ray-amjad/hyperwhisper-app, sous Apache-2.0, et le site dit qu’il est conçu par le développeur indépendant Ray Amjad. La politique de confidentialité nomme Ray Amjad LTD, constituée au Royaume-Uni, comme fournisseur et responsable du traitement, et les conditions d’utilisation relèvent du droit d’Angleterre et du pays de Galles."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**HyperWhisper se télécharge depuis son site pour macOS, Windows et Linux ; sous macOS, Homebrew convient aussi.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Mac (macOS 14.6 ou plus récent, Apple silicon ou Intel)",
            "Comment l’obtenir": "[page de téléchargement de hyperwhisper.com](https://www.hyperwhisper.com/fr/download) ou `brew install --cask hyperwhisper`"
          },
          {
            Option: "Windows 10 ou 11 (x64 ou ARM64)",
            "Comment l’obtenir": "[page de téléchargement de hyperwhisper.com](https://www.hyperwhisper.com/fr/download)"
          },
          {
            Option: "Linux (Ubuntu 22.04+ ou Debian 12+, amd64)",
            "Comment l’obtenir": "[page Linux](https://www.hyperwhisper.com/fr/linux) et [guide d’installation](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[hyperwhisper.com](https://www.hyperwhisper.com/fr)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[hyperwhisper.com/fr/legal/privacy-policy](https://www.hyperwhisper.com/fr/legal/privacy-policy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "Versions d’après les versions GitHub : macOS 2.54.0 (1er janvier 2027), Windows 1.17.0 (1er janvier 2027), Linux 1.15.0 (22 octobre 2026). Les crédits cloud sont facturés en dollars : les recharges commencent à 5 $. Prix en dollars US ; les prix en France peuvent varier."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer HyperWhisper",
        content: [
          "**Configurez le mode local dans cet ordre ; les écrans suivent le guide de premier lancement macOS.**"
        ],
        numberedItems: [
          "Installez l’application depuis la page de téléchargement (ou `brew install --cask hyperwhisper` sur Mac). Sous Linux : `sudo apt install ./hyperwhisper_VERSION_amd64.deb`.",
          "Ouvrez l’application et cliquez sur « Get started ».",
          "Autorisez le micro (obligatoire). L’accessibilité est facultative sur Mac : avec elle le texte arrive au curseur, sans elle dans le presse-papiers.",
          "Choisissez « On this Mac » comme source puis un modèle : Parakeet V2, Parakeet V3, Whisper Base ou Whisper Large v3 Turbo.",
          "Choisissez votre micro et vérifiez que le niveau bouge.",
          "Faites un enregistrement d’essai avec votre raccourci, puis terminez."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Ce qu’il vous faut",
        content: [
          "**La documentation indique macOS 14.6 ou plus récent, Windows 10 ou plus récent et Ubuntu 22.04 ou plus récent ; la page système ne donne aucun minimum de RAM et la page d’accueil recommande 8 Go.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "macOS 14.6 (Sonoma) ou plus récent, Apple silicon ou Intel ; Whisper et Parakeet locaux utilisent le GPU et le Neural Engine sur Apple silicon, Intel utilise le CPU ; environ 200 Mo pour l’appli plus 78 Mo à 3,1 Go par modèle local"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Windows 10 ou plus récent (11 recommandé), x64 ou ARM64 avec installeurs distincts ; .NET 10 Desktop Runtime inclus ; environ 300 Mo plus les modèles ; un GPU DirectX 11 accélère les modèles locaux"
          },
          {
            "Élément": "Linux",
            "Ce que disent les sources": "Ubuntu 22.04 ou plus récent ou Debian 12 ou plus récent, amd64 uniquement, glibc 2.35 ou plus récent, GNOME ou KDE Plasma ; un GPU Vulkan est recommandé pour Whisper"
          },
          {
            "Élément": "Nettoyage local",
            "Ce que disent les sources": "Modèles Gemma 4 à partir d’environ 3,1 Go (E2B par défaut, environ 4 Go de mémoire recommandés) ; sur Mac, Apple silicon requis"
          },
          {
            "Élément": "RAM",
            "Ce que disent les sources": "Page d’accueil : 8 Go recommandés ; aucun minimum sur la page de configuration requise"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Les modèles vocaux tournent sur votre appareil et Gemma 4 peut nettoyer le texte localement.**"
        ],
        items: [
          "**Whisper** de 78 Mo (Tiny) à 3,1 Go (Large), 101 langues ; la documentation juge Small (488 Mo) le meilleur équilibre.",
          "**Parakeet** V2 pour l’anglais et V3 pour les langues européennes, environ 474 à 671 Mo selon la plateforme.",
          "**Apple Speech** et **Nemotron 3.5** sous macOS ; le Nemotron multilingue couvre hors ligne le chinois, le japonais, le coréen et l’arabe.",
          "**Gemma 4** pour le nettoyage facultatif : E2B pèse 3,1 Go et demande environ 4 Go de mémoire. Non pris en charge sur les Mac Intel.",
          "**Votre serveur :** points de terminaison compatibles OpenAI comme Ollama ou LM Studio."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Les fonctions principales, telles que le site et la documentation de l’éditeur les décrivent.**"
        ],
        items: [
          "**Transcription locale.** Modèles Whisper (101 langues selon la documentation), Parakeet V2 (anglais) et V3 (25 langues européennes sous macOS, 26 sous Windows et Linux) et Apple Speech sous macOS.",
          "**Nettoyage local facultatif.** Les modèles Gemma 4 suppriment les mots parasites, corrigent la ponctuation et mettent en forme le texte hors ligne via un serveur llama.cpp intégré.",
          "**Modes d’écriture et vocabulaire.** Des modes comme e-mail, note, code et réunion, plus un vocabulaire personnalisé.",
          "**Voies cloud.** Vos propres clés d’API pour des fournisseurs comme Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox et Google Gemini, des points d’accès compatibles OpenAI comme Ollama ou LM Studio, ou des crédits HyperWhisper Cloud.",
          "**Fichiers.** Transcription de fichiers avec détection des silences.",
          "**Automatisation.** Une API locale et un serveur MCP pour d’autres outils."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Les modes mémorisent un moteur, une langue et une mise en forme par tâche.**"
        ],
        items: [
          "**Dicter partout :** le mode Hyper par défaut s’adapte à l’application active.",
          "**E-mail ou notes :** passez en Mail ou Note ; le raccourci est `⌃⇧K` sur Mac et `Ctrl+Shift+.` sous Windows.",
          "**Code :** en mode Code, dire « open paren » tape `(`.",
          "**Fichiers audio :** sous Windows 1.17.0, clic droit sur un WAV, MP3 ou M4A puis « Ouvrir avec »."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        content: [
          "**Ces points viennent des notes de dépannage de la documentation.**"
        ],
        items: [
          "**Rien ne se colle sur Mac.** Activez HyperWhisper dans Confidentialité et sécurité, Accessibilité, puis relancez.",
          "**Sous Linux avec Wayland, ni raccourcis ni collage.** Ajoutez votre compte au groupe `hyperwhisper-input`, puis reconnectez-vous.",
          "**Le nettoyage local ne démarre pas.** Un autre programme peut occuper le port 37219 ; HyperWhisper ne change pas de port.",
          "**Micro refusé une fois sur Mac.** macOS ne redemande pas ; utilisez le bouton « Open Settings »."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon sa politique de confidentialité et sa documentation, HyperWhisper offre trois voies : les modèles locaux laissent l’audio sur votre appareil, votre propre clé d’API envoie l’audio directement au fournisseur et HyperWhisper Cloud le fait passer par les serveurs périphériques de l’éditeur jusqu’à un fournisseur vocal.** L’éditeur affirme ne stocker ni audio ni transcriptions, avec une exception pour une voie Google Chirp où l’audio séjourne brièvement dans un bucket de stockage.",
          "Les applis de bureau envoient par défaut des diagnostics de plantage et de performance à Sentry, avec un identifiant d’installation, et la politique dit que vous pouvez le désactiver dans les réglages. Les modèles locaux sont téléchargés depuis Hugging Face, qui reçoit selon la documentation votre adresse IP et des noms de fichiers, mais aucun audio."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les personnes qui veulent une dictée gratuite hors ligne** sur Mac, Windows ou Linux et acceptent de télécharger des modèles locaux.",
          "**Les utilisateurs attentifs à la confidentialité** qui veulent garder l’audio sur l’appareil et n’utiliser les voies cloud que volontairement.",
          "**Les développeurs** qui veulent une API locale, un serveur MCP et un code Apache-2.0 public à lire."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Flux en direct supprimé.** macOS 2.54.0 et Windows 1.17.0 ont retiré l’affichage du texte pendant que vous parlez ; la version Mac a aussi retiré Quick Capture vers Apple Notes.",
          "**Chiffres de vitesse et de précision.** « 5x » plus vite qu’au clavier, « 99 % » de précision et une latence « sous 700 ms » sont des affirmations de l’éditeur.",
          "**Texte de licence.** Les conditions d’utilisation accordent une licence personnelle limitée, alors que le dépôt indique Apache-2.0 ; le site ne concilie pas les deux.",
          "**Maturité sous Linux.** Linux est présenté comme version 1 et sa dernière publication est plus ancienne que celles de macOS et Windows."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Appli: "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            Plateformes: "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Offre gratuite / Pro payant, code fermé",
            "Différence principale": "Dictée avec modèles sur l’appareil et cloud, avec applis mobiles"
          },
          {
            Appli: "[Whispering](/fr/power-local-llm/whispering-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Dictée open source avec modèles locaux ou service cloud de votre choix"
          },
          {
            Appli: "[Spokenly](/fr/power-local-llm/spokenly-review)",
            Plateformes: "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Dictée avec modèles Whisper et Parakeet gratuits sur l’appareil"
          },
          {
            Appli: "[MacWhisper](/fr/power-local-llm/macwhisper-review)",
            Plateformes: "Mac, iPhone, iPad",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Transcription locale Whisper et Parakeet pour fichiers et dictée sur appareils Apple"
          }
        ],
        note: "Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre fiche."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "HyperWhisper est-il gratuit ?",
            a: "Oui pour la transcription locale : selon la page d’accueil, vous pouvez télécharger l’application et utiliser la transcription hors ligne sans frais, pour toujours. HyperWhisper Cloud est facultatif et payé par crédits prépayés."
          },
          {
            q: "Combien coûtent les crédits HyperWhisper Cloud ?",
            a: "Les conditions d’utilisation fixent les crédits à 1 US$ pour 1 000 et ajoutent 6 % de frais de traitement non remboursables ; les recharges commencent à 5 $ et, selon la page d’accueil, les crédits expirent au bout de 12 mois. Avec votre propre clé d’API, aucun crédit n’est consommé."
          },
          {
            q: "HyperWhisper est-il open source ?",
            a: "La page open source indique Apache-2.0 pour les applis de bureau et le backend cloud, et le dépôt GitHub porte cette licence. Le texte des conditions d’utilisation diffère ; ceci ne constitue pas un conseil juridique."
          },
          {
            q: "Qui édite HyperWhisper ?",
            a: "La politique de confidentialité nomme Ray Amjad LTD, constituée au Royaume-Uni, comme fournisseur et responsable du traitement ; le site dit qu’il est conçu par le développeur indépendant Ray Amjad."
          },
          {
            q: "Quelle est la dernière version de HyperWhisper ?",
            a: "Les versions GitHub indiquent macOS 2.54.0 et Windows 1.17.0 (le 1er janvier 2027) et Linux 1.15.0 (22 octobre 2026)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "HyperWhisper mérite un essai si vous voulez une dictée qui reste sur votre ordinateur : la transcription locale est gratuite sur Mac, Windows et Linux et le code est public sous Apache-2.0. Avant la voie cloud, sachez que les crédits portent 6 % de frais et expirent, et que l’audio quitte alors votre appareil. Vérifiez le réglage des rapports de plantage Sentry et lisez les conditions d’utilisation si la licence compte pour vous."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de HyperWhisper](https://www.hyperwhisper.com/fr) — présentation du produit, plateformes et options cloud, consulté le 26 décembre 2026.",
          "[Page open source](https://www.hyperwhisper.com/fr/open-source) — mention Apache-2.0.",
          "[Documentation : configuration requise](https://www.hyperwhisper.com/docs/system-requirements) et [modèles](https://www.hyperwhisper.com/docs/models) — limites par plateforme et modèles locaux.",
          "[Politique de confidentialité](https://www.hyperwhisper.com/fr/legal/privacy-policy) et [documentation de confidentialité](https://www.hyperwhisper.com/docs/data-privacy) — flux de données, politique mise à jour le 24 novembre 2026.",
          "[Conditions d’utilisation](https://www.hyperwhisper.com/fr/legal/terms-of-service) — crédits, frais et texte de licence, mis à jour le 6 octobre 2026.",
          "[Versions GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0, Windows 1.17.0 et Linux 1.15.0.",
          "[Premier lancement macOS](https://www.hyperwhisper.com/docs/macos-first-run), [collage automatique](https://www.hyperwhisper.com/docs/auto-paste), [modes](https://www.hyperwhisper.com/docs/transcription-modes) et [installation Linux](https://www.hyperwhisper.com/docs/linux-installation) — configuration et dépannage.",
          "[Notes de version macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) et [Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Superwhisper](/fr/power-local-llm/superwhisper-review) — dictée pour cinq plateformes avec modèles locaux et cloud.",
          "[Avis Whispering](/fr/power-local-llm/whispering-review) — dictée gratuite sous AGPL pour ordinateur.",
          "[Avis Spokenly](/fr/power-local-llm/spokenly-review) — dictée avec modèles gratuits sur l’appareil.",
          "[Avis MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription locale Whisper pour appareils Apple.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "HyperWhisperレビュー：無料で使えるオフライン音声入力",
    seoTitle: "HyperWhisperレビュー：無料のオフライン音声入力",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/ja)はmacOS、Windows、Linux向けの音声入力アプリで、公式サイトによるとローカルのWhisperとParakeetモデルでオフライン文字起こしができ、Apache-2.0で無料のオープンソースです。任意のクラウド経路は、6%の手数料がかかるプリペイドのクレジットで支払います。",
    metaDescription: "HyperWhisperはローカルのWhisperやParakeetで無料のオフライン音声入力ができるMac・Windows・Linux向けアプリ。設定、必要環境、費用を解説。",
    twitterDescription: "HyperWhisperレビュー：ローカルモデルで無料のオフライン音声入力。公開コード、設定手順、必要な環境、任意のクラウドクレジットの費用。",
    audience: "HyperWhisperがオフラインで何をするか、任意のクラウドクレジットにいくらかかるか、3つのプラットフォームでバージョンがどう違うか、情報源で確認できなかった点は何かを知りたい人。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HyperWhisper レビュー",
    targetKeywords: [
      "hyperwhisper レビュー",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper クラウドクレジット",
      "hyperwhisper オープンソース",
      "hyperwhisper オフライン 音声入力"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**HyperWhisperのローカルモードはMac・Windows・Linuxで無料かつオフラインで使え、開発元はオフライン文字起こしをずっと無料で利用できるとしています。** コードはApache-2.0で公開され、有料なのは任意のHyperWhisper Cloudだけです。",
    quickAnswerTop: {
      ja: {
        question: "HyperWhisperはオフラインで動きますか？",
        answer: "開発元によると、ローカルモードでは使えます。WhisperやParakeetなどのローカルモデルなら音声は端末内にとどまり、インターネットもAPIキーも不要で、オフライン文字起こしは無料です。自分のAPIキーやHyperWhisper Cloudを使う場合は、音声が音声認識事業者に送られます。",
        bullets: [
          "ドキュメントが挙げるローカルモデルには、Whisper、Parakeet、任意のテキスト整形用のGemma 4があります。",
          "公式トップページによると、ローカルの文字起こしは無料です。",
          "HyperWhisper Cloudはサブスクリプションではなくプリペイドのクレジット制です。",
          "プライバシーポリシーによると、デスクトップアプリはオフにしない限りクラッシュ診断をSentryに送ります。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "HyperWhisperをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "HyperWhisperとは？",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "HyperWhisperのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "知っておきたい制限",
        anchor: "who-should-not-use"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "情報源",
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
            text: "HyperWhisperはMac、Windows、Linux向けの無料のオープンソース音声入力アプリで、ローカルモデルでオフライン文字起こしし、有料のクラウドクレジットは任意です。"
          },
          {
            type: "plain-terms",
            text: "ショートカットを押して話すと、整えられたテキストがカーソル位置に貼り付けられます。開発元によると、ローカルモードでは音声モデルが自分の端末で動きます。"
          }
        ],
        items: [
          "最新リリース：macOS 2.54.0とWindows 1.17.0が2027年1月1日、Linux 1.15.0が2026年10月22日（GitHubのリリース）。",
          "ライセンス：オープンソースのページによると、アプリはクラウドのバックエンドを含めてApache-2.0です。一方、利用規約のページは今も限定的な個人ライセンスを説明しています。",
          "クラウド：クレジットは1,000クレジットあたり1米ドル、チャージは5ドルから、6%の手数料が加わり、クレジットは12か月で失効します。",
          "開発元：プライバシーポリシーは英国で設立されたRay Amjad LTDを提供者かつデータ管理者としています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはHyperWhisperをインストール、実行、計測していません。以下の速度、精度、プライバシーに関する記述は開発元の主張です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "HyperWhisperをインストールする前に",
        content: "**ローカル利用は無料ですが、HyperWhisper Cloudのクレジットには返金不可の6%手数料があり失効します。デスクトップ版のクラッシュレポートは初期状態でオンで、サイトのライセンス表記も一貫していません。**",
        items: [
          "トップページが前面に出していないこと：[利用規約](https://www.hyperwhisper.com/ja/legal/terms-of-service)によると、クレジットは1,000クレジットあたり1米ドルに返金不可の6%の手数料が加わり、トップページは未使用のクレジットが購入から12か月で失効すると述べています。",
          "既知の制限：[システム要件](https://www.hyperwhisper.com/docs/system-requirements)によると、ローカルのGemmaによる整形にはApple siliconのMacが必要で、Linux版はamd64のUbuntu 22.04以降とDebian 12以降のみ対応です。自動貼り付けには`hyperwhisper-input`グループへの所属が必要です。",
          "注意：[プライバシーポリシー](https://www.hyperwhisper.com/ja/legal/privacy-policy)によると、クラッシュとパフォーマンスの診断は初期状態でSentryに送られ、自分のAPIキーまたはHyperWhisper Cloudを使うと音声は音声認識事業者に送られます。",
          "不明点：[オープンソースのページ](https://www.hyperwhisper.com/ja/open-source)はApache-2.0としていますが、2026年10月6日更新の利用規約は今も限定的で取り消し可能な個人ライセンスを付与し、リバースエンジニアリングを禁じています。両者がどう両立するかを情報源は説明していません。",
          "代替：クローズドソースの[Superwhisper](/ja/power-local-llm/superwhisper-review)、またはAGPL-3.0の[Whispering](/ja/power-local-llm/whispering-review)。"
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "HyperWhisperとは？",
        content: [
          "**HyperWhisperは、公式サイトによるとカーソル位置に整えたテキストを入力する音声入力アプリで、ローカルモデルによるオフライン動作も、選んだクラウドモデルの利用もできます。** キャッチコピーは「Polished text in any app.」で、macOS、Windows、Linuxで動作し、メール、メモ、コード、会議などの文章モードがあります。",
          "コードはGitHubのray-amjad/hyperwhisper-appとしてApache-2.0で公開されており、公式サイトは個人開発者のRay Amjadが作っていると述べています。プライバシーポリシーは英国で設立されたRay Amjad LTDを提供者かつデータ管理者とし、利用規約にはイングランド・ウェールズ法が適用されます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**HyperWhisperは公式サイトからmacOS、Windows、Linux向けにダウンロードします。macOSではHomebrewも使えます。**"
        ],
        columns: [
          "方法",
          "入手方法"
        ],
        rows: [
          {
            "方法": "Mac（macOS 14.6以降、Apple siliconまたはIntel）",
            "入手方法": "[hyperwhisper.comのダウンロードページ](https://www.hyperwhisper.com/ja/download)または`brew install --cask hyperwhisper`"
          },
          {
            "方法": "Windows 10/11（x64またはARM64）",
            "入手方法": "[hyperwhisper.comのダウンロードページ](https://www.hyperwhisper.com/ja/download)"
          },
          {
            "方法": "Linux（Ubuntu 22.04以降／Debian 12以降、amd64）",
            "入手方法": "[Linuxのページ](https://www.hyperwhisper.com/ja/linux)と[インストールガイド](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            "方法": "公式サイト",
            "入手方法": "[hyperwhisper.com](https://www.hyperwhisper.com/ja)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手方法": "[hyperwhisper.com/ja/legal/privacy-policy](https://www.hyperwhisper.com/ja/legal/privacy-policy)"
          },
          {
            "方法": "ソースコード",
            "入手方法": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "GitHubのリリースによるバージョン：macOS 2.54.0（2027年1月1日）、Windows 1.17.0（2027年1月1日）、Linux 1.15.0（2026年10月22日）。クラウドのクレジットは米ドル建てで、チャージは5ドルからです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      setup: {
        id: "setup",
        title: "HyperWhisperのセットアップ手順",
        content: [
          "**ローカルモードはこの順で設定します。画面はmacOSの初回起動ガイドに沿っています。**"
        ],
        numberedItems: [
          "ダウンロードページから入手します（Macは `brew install --cask hyperwhisper` も可）。Linuxは `sudo apt install ./hyperwhisper_VERSION_amd64.deb`。",
          "アプリを開き「Get started」をクリックします。",
          "マイクを許可します（必須）。Macのアクセシビリティは任意で、許可するとカーソル位置に、しなければクリップボードに出力されます。",
          "ソースに「On this Mac」を選び、モデルを選びます：Parakeet V2、Parakeet V3、Whisper Base、Whisper Large v3 Turbo。",
          "使うマイクを選び、レベルバーが動くか確認します。",
          "ショートカットでテスト録音をして完了します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**ドキュメントはmacOS 14.6以降、Windows 10以降、Ubuntu 22.04以降を挙げています。システムのページにRAMの最低値はなく、トップページは8GBを推奨しています。**"
        ],
        columns: [
          "項目",
          "情報源の記述"
        ],
        rows: [
          {
            "項目": "Mac",
            "情報源の記述": "macOS 14.6（Sonoma）以降、Apple siliconまたはIntel。Apple siliconではローカルのWhisperとParakeetがGPUとNeural Engineを使い、IntelはCPUを使います。アプリ本体は約200MBで、ローカルモデルは1つあたり78MB〜3.1GB"
          },
          {
            "項目": "Windows",
            "情報源の記述": "Windows 10以降（11を推奨）、x64またはARM64（インストーラーは別）。.NET 10 Desktop Runtime同梱。約300MBとモデル。DirectX 11対応GPUでローカルモデルが高速化"
          },
          {
            "項目": "Linux",
            "情報源の記述": "Ubuntu 22.04以降またはDebian 12以降、amd64のみ、glibc 2.35以降、GNOMEまたはKDE Plasma。WhisperにはVulkan対応GPUを推奨"
          },
          {
            "項目": "ローカル整形",
            "情報源の記述": "Gemma 4モデルは約3.1GBから（既定はE2B、メモリ約4GB推奨）。MacではApple siliconが必要"
          },
          {
            "項目": "RAM",
            "情報源の記述": "トップページは8GBを推奨。システム要件のページには最低値の記載なし"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**音声モデルは端末上で動き、Gemma 4で文章の整形もローカルで行えます。**"
        ],
        items: [
          "**Whisper** は78 MB（Tiny）から3.1 GB（Large）まで、101言語。ドキュメントはSmall（488 MB）を最もバランスが良いとしています。",
          "**Parakeet** は英語向けのV2と欧州言語向けのV3。プラットフォームにより約474〜671 MBです。",
          "macOSでは **Apple Speech** と **Nemotron 3.5** も使えます。多言語版Nemotronは中国語・日本語・韓国語・アラビア語にオフライン対応します。",
          "整形用の **Gemma 4**：E2Bは3.1 GBで約4 GBのメモリが必要です。Intel Macは非対応です。",
          "**自前のサーバー：** OllamaやLM StudioなどのOpenAI互換エンドポイントを指定できます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**開発元のサイトとドキュメントが説明する主な機能です。**"
        ],
        items: [
          "**ローカルの文字起こし。** Whisperモデル（ドキュメントでは101言語）、Parakeet V2（英語）とV3（macOSは欧州25言語、WindowsとLinuxは26言語）、macOSではApple Speechも利用可能。",
          "**任意のローカル整形。** Gemma 4モデルが、同梱のllama.cppサーバー経由でオフラインのままフィラーの除去、句読点の修正、整形を行います。",
          "**文章モードと語彙。** メール、メモ、コード、会議などのモードと、カスタム語彙。",
          "**クラウド経路。** Groq、OpenAI、Deepgram、AssemblyAI、ElevenLabs、Mistral、Soniox、Google Geminiなどに自分のAPIキーで接続、OllamaやLM StudioなどOpenAI互換の独自エンドポイント、またはHyperWhisper Cloudのクレジット。",
          "**ファイル。** 無音検出付きのファイル文字起こし。",
          "**自動化。** 他のツール向けのローカルAPIとMCPサーバー。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: [
          "**モードにはエンジン、言語、整形ルールを用途ごとに保存できます。**"
        ],
        items: [
          "**どこでも入力：** 標準のHyperモードは使用中のアプリに合わせます。",
          "**メールやメモ：** MailやNoteに切り替えます。ショートカットはMacが `⌃⇧K`、Windowsが `Ctrl+Shift+.` です。",
          "**コード：** Codeモードでは「open paren」と言うと `(` が入力されます。",
          "**音声ファイル：** Windows 1.17.0ではWAV・MP3・M4Aを右クリックして「プログラムから開く」を選びます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**ドキュメントのトラブルシューティングに基づく項目です。**"
        ],
        items: [
          "**Macで貼り付けられない。** 「プライバシーとセキュリティ」のアクセシビリティでHyperWhisperを有効にし、再起動します。",
          "**LinuxのWaylandでショートカットや自動貼り付けが動かない。** ユーザーを `hyperwhisper-input` グループに追加し、ログインし直します。",
          "**ローカル整形が起動しない。** 他のアプリがポート37219を使っている可能性があります。ポートは自動で切り替わりません。",
          "**Macで一度マイクを拒否した。** macOSは再度尋ねないため、「Open Settings」ボタンを使います。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プライバシーポリシーとドキュメントによると、HyperWhisperには3つの経路があります。ローカルモデルは音声を端末内にとどめ、自分のAPIキーは音声を端末から直接事業者へ送り、HyperWhisper Cloudは開発元のエッジサーバー経由で音声認識事業者へ送ります。** 開発元は音声や文字起こしを保存しないと述べていますが、Google Chirp経路では例外として音声が一時的にストレージのバケットに置かれます。",
          "デスクトップアプリは初期状態でクラッシュとパフォーマンスの診断を、インストール識別子つきでSentryに送り、ポリシーによると設定でオフにできます。ローカルモデルはHugging Faceからダウンロードされ、ドキュメントによると同社にはIPアドレスとファイル名が渡りますが、音声は渡りません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**無料のオフライン音声入力を使いたい人**で、Mac、Windows、Linuxでローカルモデルをダウンロードしてもよい人。",
          "**プライバシーを重視する人**で、音声を端末内にとどめ、クラウド経路は意図したときだけ使いたい人。",
          "**開発者**で、ローカルAPI、MCPサーバー、読めるApache-2.0の公開コードがほしい人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**ライブストリーミングは廃止。** macOS 2.54.0とWindows 1.17.0で、話しながら文字が出る機能が削除されました。Mac版ではAppleメモへのQuick Captureも削除されています。",
          "**速度と精度の数値。** タイピングの「5倍」、精度「99%」、遅延「700ms未満」は開発元の主張です。",
          "**ライセンスの文言。** 利用規約は限定的な個人利用ライセンスを定める一方、リポジトリはApache-2.0としており、サイトはこの違いを説明していません。",
          "**Linux版の成熟度。** Linux版はバージョン1とされ、最新リリースはmacOS・Windows版より古いものです。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android",
            "価格／ライセンス": "無料プランあり／有料Pro、クローズドソース",
            "主な違い": "端末上モデルとクラウドモデルを使う音声入力、モバイルアプリあり"
          },
          {
            "アプリ": "[Whispering](/ja/power-local-llm/whispering-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "ローカルモデルまたは好きなクラウドサービスを使うオープンソースの音声入力"
          },
          {
            "アプリ": "[Spokenly](/ja/power-local-llm/spokenly-review)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android",
            "価格／ライセンス": "フリーミアム／クローズドソース",
            "主な違い": "端末上の無料WhisperモデルとParakeetモデルを使う音声入力"
          },
          {
            "アプリ": "[MacWhisper](/ja/power-local-llm/macwhisper-review)",
            "対応環境": "Mac、iPhone、iPad",
            "価格／ライセンス": "フリーミアム／プロプライエタリ",
            "主な違い": "Apple端末でファイルと音声入力をローカルのWhisperとParakeetで文字起こし"
          }
        ],
        note: "競合の情報は変わりやすいため、価格、ライセンス、対応環境は各アプリの公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "HyperWhisperは無料ですか？",
            a: "ローカルの文字起こしは無料です。公式トップページによると、アプリをダウンロードしてオフライン文字起こしをずっと無料で使えます。HyperWhisper Cloudは任意で、前払いクレジット制です。"
          },
          {
            q: "HyperWhisper Cloudのクレジットはいくらですか？",
            a: "利用規約はクレジットを1,000クレジットあたり1米ドルとし、返金不可の6%手数料を加えます。チャージは5ドルからで、トップページによるとクレジットは12か月で失効します。自分のAPIキーを使う場合はクレジットを消費しません。"
          },
          {
            q: "HyperWhisperはオープンソースですか？",
            a: "オープンソースのページはデスクトップアプリとクラウドのバックエンドがApache-2.0だと述べており、GitHubのリポジトリにも同じライセンスがあります。利用規約の文言は異なります。これは法的助言ではありません。"
          },
          {
            q: "HyperWhisperは誰が作っていますか？",
            a: "プライバシーポリシーは英国で設立されたRay Amjad LTDを提供者かつデータ管理者としており、公式サイトは個人開発者のRay Amjadが作っていると述べています。"
          },
          {
            q: "HyperWhisperの最新バージョンは？",
            a: "GitHubのリリースでは、macOS 2.54.0とWindows 1.17.0（いずれも2027年1月1日）、Linux 1.15.0（2026年10月22日）です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "音声入力を自分のパソコン内で完結させたいなら、HyperWhisperは試す価値があります。ローカル文字起こしはMac・Windows・Linuxで無料で、コードはApache-2.0で公開されています。クラウドを使う前に、クレジットには6%の手数料がかかり有効期限があること、音声が端末外に送られることを確認してください。Sentryのクラッシュ報告設定を見直し、ライセンスが重要なら利用規約も読んでください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[HyperWhisper公式サイト](https://www.hyperwhisper.com/ja) — 製品概要、対応環境、クラウドの選択肢（2026年12月26日確認）。",
          "[オープンソースのページ](https://www.hyperwhisper.com/ja/open-source) — Apache-2.0の記述。",
          "[ドキュメント：システム要件](https://www.hyperwhisper.com/docs/system-requirements)と[モデル](https://www.hyperwhisper.com/docs/models) — プラットフォームごとの制限とローカルモデル。",
          "[プライバシーポリシー](https://www.hyperwhisper.com/ja/legal/privacy-policy)と[データプライバシーのドキュメント](https://www.hyperwhisper.com/docs/data-privacy) — データの流れ（ポリシーの最終更新は2026年11月24日）。",
          "[利用規約](https://www.hyperwhisper.com/ja/legal/terms-of-service) — クレジット、手数料、ライセンスの文言（最終更新は2026年10月6日）。",
          "[GitHubのリリース](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0、Windows 1.17.0、Linux 1.15.0。",
          "[macOS初回起動](https://www.hyperwhisper.com/docs/macos-first-run)、[自動貼り付け](https://www.hyperwhisper.com/docs/auto-paste)、[モード](https://www.hyperwhisper.com/docs/transcription-modes)、[Linuxインストール](https://www.hyperwhisper.com/docs/linux-installation) — 設定とトラブル対応。",
          "[macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0)と[Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0)のリリースノート。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review) — 端末上モデルとクラウドモデルを使う5プラットフォーム対応の音声入力。",
          "[Whisperingレビュー](/ja/power-local-llm/whispering-review) — AGPLライセンスの無料デスクトップ音声入力。",
          "[Spokenlyレビュー](/ja/power-local-llm/spokenly-review) — 端末上の無料モデルを使う音声入力。",
          "[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Apple端末向けのローカルWhisper文字起こし。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Análise do HyperWhisper: ditado offline grátis",
    seoTitle: "Análise do HyperWhisper: ditado offline grátis e aberto",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/pt) é um app de ditado para macOS, Windows e Linux que, segundo o site, transcreve offline com modelos locais Whisper e Parakeet e é gratuito e de código aberto sob a Apache-2.0. A rota opcional na nuvem é paga com créditos pré-pagos que levam uma taxa de processamento de 6%.",
    metaDescription: "O HyperWhisper dita offline e de graça com modelos locais Whisper e Parakeet no Mac, Windows e Linux. Instalação, hardware necessário e custos.",
    twitterDescription: "Análise do HyperWhisper: ditado offline grátis com modelos locais, código aberto, instalação, hardware e custo dos créditos opcionais.",
    audience: "Pessoas que querem saber o que o HyperWhisper faz offline, quanto custam seus créditos opcionais na nuvem, como as três plataformas diferem em versão e o que as fontes deixam sem confirmação.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise HyperWhisper",
    targetKeywords: [
      "análise hyperwhisper",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper créditos nuvem",
      "hyperwhisper código aberto",
      "hyperwhisper ditado offline"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**O modo local do HyperWhisper é grátis e funciona offline no Mac, Windows e Linux: segundo o desenvolvedor, a transcrição offline pode ser usada sem custo, para sempre.** O código é aberto sob Apache-2.0; só o HyperWhisper Cloud, opcional, é pago.",
    quickAnswerTop: {
      pt: {
        question: "O HyperWhisper funciona offline?",
        answer: "Sim no modo local, segundo o desenvolvedor: o áudio fica no seu aparelho com modelos locais como Whisper e Parakeet, sem internet nem chave de API, e a transcrição offline é grátis. As rotas na nuvem, com sua chave ou o HyperWhisper Cloud, enviam o áudio a um provedor.",
        bullets: [
          "Os modelos locais citados na documentação incluem Whisper, Parakeet e, para a limpeza opcional, Gemma 4.",
          "A transcrição local é gratuita, segundo a página inicial.",
          "A HyperWhisper Cloud funciona com créditos pré-pagos, não com assinatura.",
          "Segundo a política de privacidade, os apps de desktop enviam diagnósticos de falhas ao Sentry, a menos que você desative."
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
        label: "Antes de instalar o HyperWhisper",
        anchor: "before-you-install"
      },
      {
        label: "O que é o HyperWhisper?",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o HyperWhisper",
        anchor: "setup"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Limites para conhecer",
        anchor: "who-should-not-use"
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
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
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
            text: "O HyperWhisper é um app de ditado gratuito e de código aberto para Mac, Windows e Linux que transcreve offline com modelos locais e oferece créditos pagos na nuvem como opção."
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho, fala e o texto limpo é colado no cursor; no modo local o modelo de voz roda no seu dispositivo, segundo o desenvolvedor."
          }
        ],
        items: [
          "Versões mais recentes: macOS 2.54.0 e Windows 1.17.0 em 1º de janeiro de 2027, Linux 1.15.0 em 22 de outubro de 2026 (versões do GitHub).",
          "Licença: o app é Apache-2.0, incluindo o backend da nuvem, segundo a página de código aberto; os Termos de Serviço ainda descrevem uma licença pessoal limitada.",
          "Nuvem: os créditos custam US$ 1 por 1.000, as recargas começam em US$ 5, soma-se uma taxa de 6% e os créditos expiram após 12 meses.",
          "Desenvolvedor: a política de privacidade nomeia a Ray Amjad LTD, constituída no Reino Unido, como provedora e controladora dos dados."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não instalou, executou nem mediu o HyperWhisper. As afirmações sobre velocidade, precisão e privacidade abaixo são as do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o HyperWhisper",
        content: "**O uso local é gratuito, mas os créditos da HyperWhisper Cloud levam uma taxa de 6% não reembolsável e expiram, os relatórios de falha do app de desktop vêm ativados por padrão e o texto de licença do site não é coerente.**",
        items: [
          "O que a página inicial não destaca: segundo os [Termos de Serviço](https://www.hyperwhisper.com/pt/legal/terms-of-service), os créditos custam US$ 1 por 1.000 com uma taxa de processamento de 6% não reembolsável somada, e a página inicial diz que créditos não usados expiram 12 meses após a compra.",
          "Limite conhecido: os [requisitos do sistema](https://www.hyperwhisper.com/docs/system-requirements) dizem que a limpeza local com Gemma exige um Mac com Apple silicon, e o app de Linux só aceita Ubuntu 22.04 ou posterior e Debian 12 ou posterior em amd64; a colagem automática exige participação no grupo `hyperwhisper-input`.",
          "Cuidado: segundo a [política de privacidade](https://www.hyperwhisper.com/pt/legal/privacy-policy), diagnósticos de falhas e desempenho vão ao Sentry por padrão, e com sua própria chave de API ou a HyperWhisper Cloud o áudio vai a um provedor de voz.",
          "Pouco claro: a [página de código aberto](https://www.hyperwhisper.com/pt/open-source) diz Apache-2.0, mas os Termos de Serviço, atualizados em 6 de outubro de 2026, ainda concedem uma licença pessoal, limitada e revogável e proíbem engenharia reversa; as fontes não explicam como as duas coisas se encaixam.",
          "Alternativas: o [Superwhisper](/pt/power-local-llm/superwhisper-review), opção de código fechado, ou o [Whispering](/pt/power-local-llm/whispering-review) sob AGPL-3.0."
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "O que é o HyperWhisper?",
        content: [
          "**O HyperWhisper é um app de ditado que, segundo o site, digita texto limpo onde está o seu cursor, com modelos locais offline ou modelos na nuvem à sua escolha.** O lema é “Polished text in any app.”, ele roda em macOS, Windows e Linux e oferece modos de escrita como e-mail, nota, código e reunião.",
          "O código é público no GitHub como ray-amjad/hyperwhisper-app sob a Apache-2.0, e o site diz que o app é feito pelo desenvolvedor independente Ray Amjad. A política de privacidade nomeia a Ray Amjad LTD, constituída no Reino Unido, como provedora e controladora dos dados, e os Termos de Serviço seguem as leis da Inglaterra e do País de Gales."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O HyperWhisper é baixado no site para macOS, Windows e Linux; no macOS também dá para usar o Homebrew.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Mac (macOS 14.6 ou posterior, Apple silicon ou Intel)",
            "Como obter": "[página de download do hyperwhisper.com](https://www.hyperwhisper.com/pt/download) ou `brew install --cask hyperwhisper`"
          },
          {
            "Opção": "Windows 10 ou 11 (x64 ou ARM64)",
            "Como obter": "[página de download do hyperwhisper.com](https://www.hyperwhisper.com/pt/download)"
          },
          {
            "Opção": "Linux (Ubuntu 22.04+ ou Debian 12+, amd64)",
            "Como obter": "[página do Linux](https://www.hyperwhisper.com/pt/linux) e [guia de instalação](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            "Opção": "Site",
            "Como obter": "[hyperwhisper.com](https://www.hyperwhisper.com/pt)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[hyperwhisper.com/pt/legal/privacy-policy](https://www.hyperwhisper.com/pt/legal/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "Versões segundo as versões do GitHub: macOS 2.54.0 (1º de janeiro de 2027), Windows 1.17.0 (1º de janeiro de 2027), Linux 1.15.0 (22 de outubro de 2026). Os créditos da nuvem são cobrados em dólares: as recargas começam em US$ 5. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      setup: {
        id: "setup",
        title: "Como configurar o HyperWhisper",
        content: [
          "**Configure o modo local nesta ordem; as telas seguem o guia de primeiro uso do macOS.**"
        ],
        numberedItems: [
          "Instale pela página de download (ou `brew install --cask hyperwhisper` no Mac). No Linux: `sudo apt install ./hyperwhisper_VERSION_amd64.deb`.",
          "Abra o app e clique em “Get started”.",
          "Permita o microfone (obrigatório). A acessibilidade é opcional no Mac: com ela o texto vai para o cursor; sem ela, para a área de transferência.",
          "Escolha “On this Mac” como origem e um modelo: Parakeet V2, Parakeet V3, Whisper Base ou Whisper Large v3 Turbo.",
          "Escolha o microfone e veja se o nível se move.",
          "Faça uma gravação de teste com seu atalho e conclua."
        ]
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**A documentação cita macOS 14.6 ou posterior, Windows 10 ou posterior e Ubuntu 22.04 ou posterior; a página do sistema não dá mínimo de RAM e a página inicial recomenda 8 GB.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Mac",
            "O que dizem as fontes": "macOS 14.6 (Sonoma) ou posterior, Apple silicon ou Intel; Whisper e Parakeet locais usam a GPU e o Neural Engine no Apple silicon, o Intel usa a CPU; cerca de 200 MB para o app mais 78 MB a 3,1 GB por modelo local"
          },
          {
            Item: "Windows",
            "O que dizem as fontes": "Windows 10 ou posterior (11 recomendado), x64 ou ARM64 com instaladores separados; .NET 10 Desktop Runtime incluído; cerca de 300 MB mais modelos; uma GPU DirectX 11 acelera os modelos locais"
          },
          {
            Item: "Linux",
            "O que dizem as fontes": "Ubuntu 22.04 ou posterior ou Debian 12 ou posterior, só amd64, glibc 2.35 ou posterior, GNOME ou KDE Plasma; GPU com Vulkan recomendada para o Whisper"
          },
          {
            Item: "Limpeza local",
            "O que dizem as fontes": "Modelos Gemma 4 a partir de cerca de 3,1 GB (padrão E2B, cerca de 4 GB de memória recomendados); no Mac exigem Apple silicon"
          },
          {
            Item: "RAM",
            "O que dizem as fontes": "Página inicial: 8 GB recomendados; sem mínimo na página de requisitos"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**Os modelos de voz rodam no seu aparelho e o Gemma 4 pode limpar o texto localmente.**"
        ],
        items: [
          "**Whisper** de 78 MB (Tiny) a 3,1 GB (Large), 101 idiomas; a documentação considera o Small (488 MB) o melhor equilíbrio.",
          "**Parakeet** V2 para inglês e V3 para línguas europeias, cerca de 474 a 671 MB conforme a plataforma.",
          "**Apple Speech** e **Nemotron 3.5** no macOS; o Nemotron multilíngue cobre offline chinês, japonês, coreano e árabe.",
          "**Gemma 4** para a limpeza opcional: o E2B ocupa 3,1 GB e pede cerca de 4 GB de memória. Sem suporte em Macs com Intel.",
          "**Seu próprio servidor:** endpoints compatíveis com OpenAI como Ollama ou LM Studio."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Os principais recursos, como o site e a documentação do desenvolvedor os descrevem.**"
        ],
        items: [
          "**Transcrição local.** Modelos Whisper (101 idiomas segundo a documentação), Parakeet V2 (inglês) e V3 (25 idiomas europeus no macOS, 26 no Windows e Linux) e Apple Speech no macOS.",
          "**Limpeza local opcional.** Os modelos Gemma 4 removem hesitações, corrigem a pontuação e formatam o texto offline por meio de um servidor llama.cpp incluído.",
          "**Modos de escrita e vocabulário.** Modos como e-mail, nota, código e reunião, além de um vocabulário personalizado.",
          "**Rotas na nuvem.** Suas próprias chaves de API para provedores como Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox e Google Gemini, endpoints compatíveis com OpenAI como Ollama ou LM Studio, ou créditos da HyperWhisper Cloud.",
          "**Arquivos.** Transcrição de arquivos com detecção de silêncio.",
          "**Automação.** Uma API local e um servidor MCP para outras ferramentas."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Os modos guardam motor, idioma e formatação para cada tarefa.**"
        ],
        items: [
          "**Ditar em qualquer lugar:** o modo Hyper padrão se adapta ao app ativo.",
          "**E-mail ou notas:** troque para Mail ou Note; o atalho é `⌃⇧K` no Mac e `Ctrl+Shift+.` no Windows.",
          "**Código:** no modo Code, dizer “open paren” digita `(`.",
          "**Arquivos de áudio:** no Windows 1.17.0, clique com o botão direito em um WAV, MP3 ou M4A e escolha “Abrir com”."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Vêm das notas de solução de problemas da documentação.**"
        ],
        items: [
          "**Nada é colado no Mac.** Ative o HyperWhisper em Privacidade e Segurança, Acessibilidade, e reinicie o app.",
          "**No Linux com Wayland, atalhos ou colagem falham.** Adicione seu usuário ao grupo `hyperwhisper-input` e entre de novo.",
          "**A limpeza local não inicia.** Outro programa pode estar usando a porta 37219; o HyperWhisper não troca de porta.",
          "**Microfone negado uma vez no Mac.** O macOS não pergunta de novo; use o botão “Open Settings”."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política de privacidade e a documentação, o HyperWhisper tem três caminhos: modelos locais deixam o áudio no seu dispositivo, sua própria chave de API envia o áudio direto ao provedor e a HyperWhisper Cloud o encaminha pelos servidores de borda do desenvolvedor até um provedor de voz.** O desenvolvedor afirma não armazenar áudio nem transcrições, com uma exceção para uma rota do Google Chirp, em que o áudio fica brevemente em um bucket de armazenamento.",
          "Os apps de desktop enviam por padrão diagnósticos de falhas e desempenho ao Sentry, com um identificador de instalação, e a política diz que você pode desativar isso em Configurações. Os modelos locais são baixados do Hugging Face, que segundo a documentação recebe seu endereço IP e nomes de arquivos, mas nenhum áudio."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Pessoas que querem ditado offline gratuito** em Mac, Windows ou Linux e topam baixar modelos locais.",
          "**Usuários atentos à privacidade** que querem manter o áudio no dispositivo e usar rotas na nuvem só de propósito.",
          "**Desenvolvedores** que querem uma API local, um servidor MCP e código Apache-2.0 público para ler."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites para conhecer",
        items: [
          "**Transmissão ao vivo removida.** O macOS 2.54.0 e o Windows 1.17.0 removeram o texto ao vivo enquanto você fala; a versão para Mac também removeu o Quick Capture para o Notas da Apple.",
          "**Números de velocidade e precisão.** “5x” mais rápido que digitar, “99%” de precisão e latência “abaixo de 700 ms” são afirmações do desenvolvedor.",
          "**Texto da licença.** Os termos de serviço concedem uma licença pessoal limitada, enquanto o repositório indica Apache-2.0; o site não concilia os dois.",
          "**Maturidade no Linux.** O Linux é rotulado como versão 1 e sua última publicação é mais antiga que as do macOS e Windows."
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
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Plano grátis / Pro pago, código fechado",
            "Diferença principal": "Ditado com modelos no dispositivo e na nuvem, com apps móveis"
          },
          {
            App: "[Whispering](/pt/power-local-llm/whispering-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Ditado de código aberto com modelos locais ou um serviço na nuvem à sua escolha"
          },
          {
            App: "[Spokenly](/pt/power-local-llm/spokenly-review)",
            Plataformas: "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Freemium / código fechado",
            "Diferença principal": "Ditado com modelos Whisper e Parakeet gratuitos no dispositivo"
          },
          {
            App: "[MacWhisper](/pt/power-local-llm/macwhisper-review)",
            Plataformas: "Mac, iPhone, iPad",
            "Preço / licença": "Freemium / proprietário",
            "Diferença principal": "Transcrição local com Whisper e Parakeet para arquivos e ditado em dispositivos Apple"
          }
        ],
        note: "Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O HyperWhisper é gratuito?",
            a: "Sim para a transcrição local: segundo a página inicial, você pode baixar o app e usar a transcrição offline sem custo, para sempre. O HyperWhisper Cloud é opcional e pago com créditos pré-pagos."
          },
          {
            q: "Quanto custam os créditos da HyperWhisper Cloud?",
            a: "Os Termos de Serviço fixam os créditos em US$ 1 por 1.000 e somam uma taxa de processamento de 6% não reembolsável; as recargas começam em US$ 5 e, segundo a página inicial, os créditos expiram após 12 meses. Com sua própria chave de API nenhum crédito é gasto."
          },
          {
            q: "O HyperWhisper é de código aberto?",
            a: "A página de código aberto diz que os apps de desktop e o backend da nuvem estão sob a Apache-2.0, e o repositório do GitHub traz essa licença. O texto dos Termos de Serviço difere; isto não é aconselhamento jurídico."
          },
          {
            q: "Quem desenvolve o HyperWhisper?",
            a: "A política de privacidade nomeia a Ray Amjad LTD, constituída no Reino Unido, como provedora e controladora dos dados; o site diz que o app é feito pelo desenvolvedor independente Ray Amjad."
          },
          {
            q: "Qual é a versão mais recente do HyperWhisper?",
            a: "As versões do GitHub indicam macOS 2.54.0 e Windows 1.17.0 (ambas de 1º de janeiro de 2027) e Linux 1.15.0 (22 de outubro de 2026)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vale testar o HyperWhisper se você quer um ditado que fique no seu computador: a transcrição local é grátis no Mac, Windows e Linux e o código é público sob Apache-2.0. Antes de usar a nuvem, saiba que os créditos têm taxa de 6% e expiram, e que o áudio então sai do seu aparelho. Revise a opção de relatórios de falha do Sentry e leia os termos se a licença for importante para você."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do HyperWhisper](https://www.hyperwhisper.com/pt) — resumo do produto, plataformas e opções na nuvem, consultado em 26 de dezembro de 2026.",
          "[Página de código aberto](https://www.hyperwhisper.com/pt/open-source) — afirmação Apache-2.0.",
          "[Documentação: requisitos do sistema](https://www.hyperwhisper.com/docs/system-requirements) e [modelos](https://www.hyperwhisper.com/docs/models) — limites por plataforma e modelos locais.",
          "[Política de privacidade](https://www.hyperwhisper.com/pt/legal/privacy-policy) e [documentação de privacidade](https://www.hyperwhisper.com/docs/data-privacy) — fluxo de dados, política atualizada em 24 de novembro de 2026.",
          "[Termos de Serviço](https://www.hyperwhisper.com/pt/legal/terms-of-service) — créditos, taxa e texto de licença, atualizados em 6 de outubro de 2026.",
          "[Versões do GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0, Windows 1.17.0 e Linux 1.15.0.",
          "[Primeiro uso no macOS](https://www.hyperwhisper.com/docs/macos-first-run), [colagem automática](https://www.hyperwhisper.com/docs/auto-paste), [modos](https://www.hyperwhisper.com/docs/transcription-modes) e [instalação no Linux](https://www.hyperwhisper.com/docs/linux-installation) — configuração e problemas.",
          "[Notas do macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) e [Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review) — ditado para cinco plataformas com modelos locais e na nuvem.",
          "[Análise do Whispering](/pt/power-local-llm/whispering-review) — ditado gratuito sob AGPL para desktop.",
          "[Análise do Spokenly](/pt/power-local-llm/spokenly-review) — ditado com modelos gratuitos no dispositivo.",
          "[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição local com Whisper para dispositivos Apple.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة HyperWhisper: إملاء مجاني دون إنترنت",
    seoTitle: "مراجعة HyperWhisper: إملاء مجاني دون إنترنت",
    intro: "تطبيق [HyperWhisper](https://www.hyperwhisper.com/ar) للإملاء الصوتي على macOS وWindows وLinux، ووفق موقعه ينسخ دون اتصال بنماذج Whisper وParakeet المحلية وهو مجاني ومفتوح المصدر بترخيص Apache-2.0. يُدفع مقابل المسار السحابي الاختياري برصيد مسبق الدفع تُضاف إليه رسوم معالجة بنسبة 6%.",
    metaDescription: "يملي HyperWhisper دون إنترنت ومجانًا بنماذج Whisper وParakeet المحلية على Mac وWindows وLinux. الإعداد والعتاد والتكاليف.",
    twitterDescription: "مراجعة HyperWhisper: إملاء مجاني دون إنترنت بنماذج محلية، وشيفرة مفتوحة، وخطوات الإعداد، والعتاد المطلوب، وتكلفة الأرصدة الاختيارية.",
    audience: "من يريد معرفة ما يفعله HyperWhisper دون اتصال، وكم تكلّف أرصدة السحابة الاختيارية، وكيف تختلف المنصات الثلاث في الإصدار، وما الذي تتركه المصادر دون تأكيد.",
    readTime: "قراءة في 7 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة HyperWhisper",
    targetKeywords: [
      "مراجعة hyperwhisper",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "أرصدة hyperwhisper السحابية",
      "hyperwhisper مفتوح المصدر",
      "hyperwhisper إملاء بدون إنترنت"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**الوضع المحلي في HyperWhisper مجاني ويعمل دون إنترنت على Mac وWindows وLinux: ووفق المطوّر يمكنك استخدام النسخ دون اتصال بلا تكلفة دائمًا.** الشيفرة مفتوحة بترخيص Apache-2.0، والمدفوع فقط هو HyperWhisper Cloud الاختياري.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل HyperWhisper دون اتصال بالإنترنت؟",
        answer: "نعم في الوضع المحلي وفق المطوّر: يبقى الصوت على جهازك مع النماذج المحلية مثل Whisper وParakeet دون إنترنت أو مفتاح API، والنسخ دون اتصال مجاني. أما المسارات السحابية، بمفتاحك أو HyperWhisper Cloud، فترسل الصوت إلى مزوّد للتعرف على الكلام.",
        bullets: [
          "من النماذج المحلية التي تذكرها الوثائق Whisper وParakeet وGemma 4 للتنظيف الاختياري.",
          "النسخ المحلي مجاني وفق الصفحة الرئيسية.",
          "تعمل HyperWhisper Cloud برصيد مسبق الدفع لا باشتراك.",
          "وفق سياسة الخصوصية ترسل تطبيقات سطح المكتب تشخيصات الأعطال إلى Sentry ما لم تعطّل ذلك."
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
        label: "قبل تثبيت HyperWhisper",
        anchor: "before-you-install"
      },
      {
        label: "ما هو HyperWhisper؟",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد HyperWhisper",
        anchor: "setup"
      },
      {
        label: "ما تحتاجه",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أهم الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "حدود ينبغي معرفتها",
        anchor: "who-should-not-use"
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
            text: "HyperWhisper تطبيق إملاء مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux ينسخ دون اتصال بنماذج محلية ويعرض أرصدة سحابية مدفوعة كخيار."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا وتتكلم فيُلصق النص المنقّح عند المؤشر؛ ووفق المطوّر يعمل نموذج الصوت في الوضع المحلي على جهازك."
          }
        ],
        items: [
          "أحدث الإصدارات: macOS 2.54.0 وWindows 1.17.0 في 1 يناير 2027، وLinux 1.15.0 في 22 أكتوبر 2026 (إصدارات GitHub).",
          "الترخيص: التطبيق بترخيص Apache-2.0 ويشمل الخلفية السحابية وفق صفحة المصدر المفتوح؛ بينما لا تزال شروط الخدمة تصف ترخيصًا شخصيًا محدودًا.",
          "السحابة: يكلّف الرصيد دولارًا أمريكيًا واحدًا لكل 1,000 وحدة، وتبدأ عمليات الشحن من 5 دولارات، وتُضاف رسوم 6%، وتنتهي صلاحية الرصيد بعد 12 شهرًا.",
          "الجهة المطوّرة: تذكر سياسة الخصوصية شركة Ray Amjad LTD المسجلة في المملكة المتحدة مزوّدًا ومتحكمًا بالبيانات."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تثبّت PromptQuorum تطبيق HyperWhisper ولم تشغّله ولم تقِسه. ما يرد أدناه عن السرعة والدقة والخصوصية هو ما تقوله الجهة المطوّرة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت HyperWhisper",
        content: "**الاستخدام المحلي مجاني، لكن أرصدة HyperWhisper Cloud تحمل رسومًا بنسبة 6% غير قابلة للاسترداد وتنتهي صلاحيتها، وتقارير الأعطال في تطبيق سطح المكتب مفعّلة افتراضيًا، وصياغة الترخيص في الموقع غير متسقة.**",
        items: [
          "ما لا تبرزه الصفحة الرئيسية: وفق [شروط الخدمة](https://www.hyperwhisper.com/ar/legal/terms-of-service) يكلّف الرصيد دولارًا واحدًا لكل 1,000 وحدة مع رسوم معالجة غير قابلة للاسترداد بنسبة 6%، وتقول الصفحة الرئيسية إن الرصيد غير المستخدم تنتهي صلاحيته بعد 12 شهرًا من الشراء.",
          "قيد معروف: تقول [متطلبات النظام](https://www.hyperwhisper.com/docs/system-requirements) إن التنظيف المحلي بـ Gemma يحتاج إلى Mac بمعالج Apple silicon، وإن تطبيق Linux يدعم Ubuntu 22.04 أو أحدث وDebian 12 أو أحدث على amd64 فقط، ويتطلب اللصق التلقائي العضوية في المجموعة `hyperwhisper-input`.",
          "احذر: وفق [سياسة الخصوصية](https://www.hyperwhisper.com/ar/legal/privacy-policy) تذهب تشخيصات الأعطال والأداء إلى Sentry افتراضيًا، ومع مفتاح API خاص بك أو HyperWhisper Cloud يذهب الصوت إلى مزوّد كلام.",
          "غير واضح: تقول [صفحة المصدر المفتوح](https://www.hyperwhisper.com/ar/open-source) Apache-2.0، لكن شروط الخدمة المحدّثة في 6 أكتوبر 2026 لا تزال تمنح ترخيصًا شخصيًا محدودًا وقابلًا للإلغاء وتمنع الهندسة العكسية؛ ولا تشرح المصادر كيف يجتمع الأمران.",
          "البدائل: [Superwhisper](/ar/power-local-llm/superwhisper-review) خيار مغلق المصدر، أو [Whispering](/ar/power-local-llm/whispering-review) بترخيص AGPL-3.0."
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "ما هو HyperWhisper؟",
        content: [
          "**HyperWhisper تطبيق إملاء يكتب، وفق موقعه، نصًا منقّحًا حيث يوجد مؤشرك، بنماذج محلية دون اتصال أو بنماذج سحابية تختارها.** شعاره «Polished text in any app.» ويعمل على macOS وWindows وLinux ويوفّر أوضاع كتابة مثل البريد والملاحظة والشيفرة والاجتماع.",
          "الشيفرة منشورة على GitHub باسم ray-amjad/hyperwhisper-app بترخيص Apache-2.0، ويقول الموقع إن المطوّر المستقل Ray Amjad هو صانعه. تذكر سياسة الخصوصية شركة Ray Amjad LTD المسجلة في المملكة المتحدة مزوّدًا ومتحكمًا بالبيانات، وتخضع شروط الخدمة لقوانين إنجلترا وويلز."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُنزَّل HyperWhisper من موقعه لأنظمة macOS وWindows وLinux، ويمكن استخدام Homebrew على macOS.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "Mac (macOS 14.6 أو أحدث، Apple silicon أو Intel)",
            "كيف تحصل عليه": "[صفحة التنزيل في hyperwhisper.com](https://www.hyperwhisper.com/ar/download) أو `brew install --cask hyperwhisper`"
          },
          {
            "الخيار": "Windows 10 أو 11 (x64 أو ARM64)",
            "كيف تحصل عليه": "[صفحة التنزيل في hyperwhisper.com](https://www.hyperwhisper.com/ar/download)"
          },
          {
            "الخيار": "Linux (Ubuntu 22.04+ أو Debian 12+، amd64)",
            "كيف تحصل عليه": "[صفحة Linux](https://www.hyperwhisper.com/ar/linux) و[دليل التثبيت](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[hyperwhisper.com](https://www.hyperwhisper.com/ar)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[hyperwhisper.com/ar/legal/privacy-policy](https://www.hyperwhisper.com/ar/legal/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "الإصدارات وفق إصدارات GitHub: macOS 2.54.0 (1 يناير 2027) وWindows 1.17.0 (1 يناير 2027) وLinux 1.15.0 (22 أكتوبر 2026). أرصدة السحابة مسعّرة بالدولار الأمريكي: تبدأ عمليات الشحن من 5 دولارات."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد HyperWhisper",
        content: [
          "**اضبط الوضع المحلي بهذا الترتيب، والشاشات تتبع دليل التشغيل الأول على macOS.**"
        ],
        numberedItems: [
          "ثبّت التطبيق من صفحة التنزيل (أو `brew install --cask hyperwhisper` على Mac). وعلى Linux نفّذ `sudo apt install ./hyperwhisper_VERSION_amd64.deb`.",
          "افتح التطبيق وانقر «Get started».",
          "اسمح بالميكروفون (إلزامي). إذن تسهيلات الاستخدام اختياري على Mac: معه يظهر النص عند المؤشر، ودونه في الحافظة.",
          "اختر «On this Mac» مصدرًا ثم نموذجًا: Parakeet V2 أو Parakeet V3 أو Whisper Base أو Whisper Large v3 Turbo.",
          "اختر الميكروفون وتأكد من تحرك أشرطة المستوى.",
          "سجّل تسجيلًا تجريبيًا باختصارك ثم أنهِ الإعداد."
        ]
      },
      requirements: {
        id: "requirements",
        title: "ما تحتاجه",
        content: [
          "**تذكر الوثائق macOS 14.6 أو أحدث وWindows 10 أو أحدث وUbuntu 22.04 أو أحدث؛ ولا تحدد صفحة النظام حدًا أدنى للذاكرة بينما توصي الصفحة الرئيسية بـ 8 غيغابايت.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "macOS 14.6 (Sonoma) أو أحدث، Apple silicon أو Intel؛ يستخدم Whisper وParakeet المحليان المعالج الرسومي ومحرك Neural Engine على Apple silicon ويستخدم Intel المعالج المركزي؛ نحو 200 ميغابايت للتطبيق مع 78 ميغابايت إلى 3.1 غيغابايت لكل نموذج محلي"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 أو أحدث (يُنصح بـ 11)، x64 أو ARM64 بمثبّتين منفصلين؛ بيئة .NET 10 Desktop Runtime مضمّنة؛ نحو 300 ميغابايت مع النماذج؛ معالج رسومي يدعم DirectX 11 يسرّع النماذج المحلية"
          },
          {
            "البند": "Linux",
            "ما تقوله المصادر": "Ubuntu 22.04 أو أحدث أو Debian 12 أو أحدث، amd64 فقط، glibc 2.35 أو أحدث، GNOME أو KDE Plasma؛ يُنصح بمعالج رسومي يدعم Vulkan لـ Whisper"
          },
          {
            "البند": "التنظيف المحلي",
            "ما تقوله المصادر": "نماذج Gemma 4 من نحو 3.1 غيغابايت (الافتراضي E2B ويُنصح بنحو 4 غيغابايت ذاكرة)؛ وعلى Mac تتطلب Apple silicon"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "الصفحة الرئيسية: يُنصح بـ 8 غيغابايت؛ ولا حد أدنى في صفحة متطلبات النظام"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**تعمل نماذج الكلام على جهازك، ويمكن لـ Gemma 4 تنقيح النص محليًا.**"
        ],
        items: [
          "**Whisper** من 78 ميغابايت (Tiny) إلى 3.1 غيغابايت (Large) بـ101 لغة؛ ويعدّ التوثيق Small (488 ميغابايت) الأفضل توازنًا.",
          "**Parakeet** V2 للإنجليزية وV3 للغات الأوروبية، نحو 474 إلى 671 ميغابايت حسب المنصة.",
          "**Apple Speech** و**Nemotron 3.5** على macOS؛ ويغطي Nemotron متعدد اللغات الصينية واليابانية والكورية والعربية دون اتصال.",
          "**Gemma 4** للتنقيح الاختياري: حجم E2B ‏3.1 غيغابايت ويحتاج نحو 4 غيغابايت من الذاكرة. غير مدعوم على أجهزة Mac بمعالج Intel.",
          "**خادمك الخاص:** نقاط نهاية متوافقة مع OpenAI مثل Ollama أو LM Studio."
        ]
      },
      features: {
        id: "key-features",
        title: "أهم الميزات",
        content: [
          "**أهم الميزات كما يصفها موقع المطوّر وتوثيقه.**"
        ],
        items: [
          "**النسخ المحلي.** نماذج Whisper (101 لغة وفق الوثائق) وParakeet V2 (الإنجليزية) وV3 (25 لغة أوروبية على macOS و26 على Windows وLinux) وApple Speech على macOS.",
          "**تنظيف محلي اختياري.** تحذف نماذج Gemma 4 كلمات الحشو وتصحح علامات الترقيم وتنسّق النص دون اتصال عبر خادم llama.cpp مضمّن.",
          "**أوضاع الكتابة والمفردات.** أوضاع مثل البريد والملاحظة والشيفرة والاجتماع، إضافة إلى مفردات مخصصة.",
          "**المسارات السحابية.** مفاتيح API الخاصة بك لمزوّدين مثل Groq وOpenAI وDeepgram وAssemblyAI وElevenLabs وMistral وSoniox وGoogle Gemini، أو نقاط نهاية متوافقة مع OpenAI مثل Ollama أو LM Studio، أو أرصدة HyperWhisper Cloud.",
          "**الملفات.** نسخ الملفات مع كشف الصمت.",
          "**الأتمتة.** واجهة برمجية محلية وخادم MCP لأدوات أخرى."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**تحفظ الأوضاع المحرك واللغة والتنسيق لكل مهمة.**"
        ],
        items: [
          "**الإملاء في أي مكان:** وضع Hyper الافتراضي يتكيف مع التطبيق النشط.",
          "**البريد أو الملاحظات:** انتقل إلى Mail أو Note؛ الاختصار `⌃⇧K` على Mac و`Ctrl+Shift+.` على Windows.",
          "**البرمجة:** في وضع Code يكتب قول «open paren» الرمز `(`.",
          "**ملفات الصوت:** في Windows 1.17.0 انقر بالزر الأيمن على ملف WAV أو MP3 أو M4A واختر «فتح باستخدام»."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**هذه النقاط من ملاحظات استكشاف الأخطاء في التوثيق.**"
        ],
        items: [
          "**لا يُلصق شيء على Mac.** فعّل HyperWhisper في الخصوصية والأمن، تسهيلات الاستخدام، ثم أعد تشغيله.",
          "**تتعطل الاختصارات أو اللصق على Linux مع Wayland.** أضف المستخدم إلى المجموعة `hyperwhisper-input` ثم سجّل الدخول من جديد.",
          "**لا يبدأ التنقيح المحلي.** قد يشغل برنامج آخر المنفذ 37219، ولا يبدّل HyperWhisper المنافذ.",
          "**رُفض الميكروفون مرة على Mac.** لا يسأل macOS مجددًا؛ استخدم زر «Open Settings»."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق سياسة الخصوصية والوثائق لدى HyperWhisper ثلاثة مسارات: النماذج المحلية تُبقي الصوت على جهازك، ومفتاح API الخاص بك يرسل الصوت مباشرة من جهازك إلى المزوّد، وHyperWhisper Cloud يمرّره عبر خوادم الحافة لدى المطوّر إلى مزوّد كلام.** تقول الجهة المطوّرة إنها لا تخزّن الصوت ولا النصوص، باستثناء مسار Google Chirp حيث يبقى الصوت لوقت قصير في حاوية تخزين.",
          "ترسل تطبيقات سطح المكتب افتراضيًا تشخيصات الأعطال والأداء إلى Sentry مع معرّف للتثبيت، وتقول السياسة إنه يمكن تعطيل ذلك من الإعدادات. وتُنزَّل النماذج المحلية من Hugging Face التي تتلقى، وفق الوثائق، عنوان IP وأسماء الملفات دون أي صوت."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يريدون إملاءً مجانيًا دون اتصال** على Mac أو Windows أو Linux ولا يمانعون تنزيل نماذج محلية.",
          "**المهتمون بالخصوصية** الذين يريدون إبقاء الصوت على الجهاز واستخدام المسارات السحابية عن قصد فقط.",
          "**المطورون** الذين يريدون واجهة برمجية محلية وخادم MCP وشيفرة Apache-2.0 عامة للاطلاع."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "حدود ينبغي معرفتها",
        items: [
          "**أُزيل البث المباشر.** أزال macOS 2.54.0 وWindows 1.17.0 ظهور النص أثناء الكلام، وأزال إصدار Mac أيضًا ميزة Quick Capture إلى ملاحظات Apple.",
          "**أرقام السرعة والدقة.** «5x» أسرع من الكتابة ودقة «99%» وزمن استجابة «أقل من 700 مللي ثانية» هي ادعاءات المطوّر.",
          "**صياغة الترخيص.** تمنح شروط الخدمة ترخيصًا شخصيًا محدودًا بينما يذكر المستودع Apache-2.0، ولا يوفّق الموقع بينهما.",
          "**نضج نسخة Linux.** نسخة Linux موسومة بالإصدار 1 وأحدث نشر لها أقدم من نسختي macOS وWindows."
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
          "الفرق الأهم"
        ],
        rows: [
          {
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "خطة مجانية / Pro مدفوع، مغلق المصدر",
            "الفرق الأهم": "إملاء بنماذج على الجهاز وسحابية مع تطبيقات للهاتف"
          },
          {
            "التطبيق": "[Whispering](/ar/power-local-llm/whispering-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأهم": "إملاء مفتوح المصدر بنماذج محلية أو بخدمة سحابية تختارها"
          },
          {
            "التطبيق": "[Spokenly](/ar/power-local-llm/spokenly-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "مجاني بخطة مدفوعة / مغلق المصدر",
            "الفرق الأهم": "إملاء بنماذج Whisper وParakeet المجانية على الجهاز"
          },
          {
            "التطبيق": "[MacWhisper](/ar/power-local-llm/macwhisper-review)",
            "المنصات": "Mac وiPhone وiPad",
            "السعر / الترخيص": "مجاني بخطة مدفوعة / ملكية خاصة",
            "الفرق الأهم": "تفريغ محلي بنماذج Whisper وParakeet للملفات والإملاء على أجهزة Apple"
          }
        ],
        note: "تفاصيل المنافسين تتغير كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل HyperWhisper مجاني؟",
            a: "نعم للنسخ المحلي: تقول الصفحة الرئيسية إنه يمكنك تنزيل التطبيق واستخدام النسخ دون اتصال بلا تكلفة دائمًا. أما HyperWhisper Cloud فاختياري ويُدفع بأرصدة مسبقة."
          },
          {
            q: "كم تكلّف أرصدة HyperWhisper Cloud؟",
            a: "تسعّر شروط الخدمة الرصيد بدولار أمريكي واحد لكل 1,000 وحدة وتضيف رسوم معالجة غير قابلة للاسترداد بنسبة 6%؛ وتبدأ عمليات الشحن من 5 دولارات، وتقول الصفحة الرئيسية إن الرصيد تنتهي صلاحيته بعد 12 شهرًا. ولا يُستهلك الرصيد عند استخدام مفتاح API الخاص بك."
          },
          {
            q: "هل HyperWhisper مفتوح المصدر؟",
            a: "تقول صفحة المصدر المفتوح إن تطبيقات سطح المكتب والخلفية السحابية بترخيص Apache-2.0، ويحمل مستودع GitHub هذا الترخيص. وتختلف صياغة شروط الخدمة؛ وهذا لا يُعد استشارة قانونية."
          },
          {
            q: "من يطوّر HyperWhisper؟",
            a: "تذكر سياسة الخصوصية شركة Ray Amjad LTD المسجلة في المملكة المتحدة مزوّدًا ومتحكمًا بالبيانات، ويقول الموقع إن المطوّر المستقل Ray Amjad هو صانعه."
          },
          {
            q: "ما أحدث إصدار من HyperWhisper؟",
            a: "تذكر إصدارات GitHub: macOS 2.54.0 وWindows 1.17.0 (كلاهما 1 يناير 2027) وLinux 1.15.0 (22 أكتوبر 2026)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق HyperWhisper التجربة إن أردت إملاءً يبقى على حاسوبك: النسخ المحلي مجاني على Mac وWindows وLinux والشيفرة عامة بترخيص Apache-2.0. وقبل استخدام السحابة، اعلم أن الأرصدة عليها رسم 6% وتنتهي صلاحيتها وأن الصوت يغادر جهازك حينها. راجع إعداد تقارير الأعطال في Sentry، واقرأ شروط الخدمة إن كان الترخيص يهمك."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع HyperWhisper](https://www.hyperwhisper.com/ar) — ملخص المنتج والمنصات وخيارات السحابة، جرى التحقق في 26 ديسمبر 2026.",
          "[صفحة المصدر المفتوح](https://www.hyperwhisper.com/ar/open-source) — بيان Apache-2.0.",
          "[الوثائق: متطلبات النظام](https://www.hyperwhisper.com/docs/system-requirements) و[النماذج](https://www.hyperwhisper.com/docs/models) — حدود المنصات والنماذج المحلية.",
          "[سياسة الخصوصية](https://www.hyperwhisper.com/ar/legal/privacy-policy) و[وثائق خصوصية البيانات](https://www.hyperwhisper.com/docs/data-privacy) — تدفق البيانات، السياسة محدّثة في 24 نوفمبر 2026.",
          "[شروط الخدمة](https://www.hyperwhisper.com/ar/legal/terms-of-service) — الأرصدة والرسوم وصياغة الترخيص، محدّثة في 6 أكتوبر 2026.",
          "[إصدارات GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0 وWindows 1.17.0 وLinux 1.15.0.",
          "[التشغيل الأول على macOS](https://www.hyperwhisper.com/docs/macos-first-run) و[اللصق التلقائي](https://www.hyperwhisper.com/docs/auto-paste) و[الأوضاع](https://www.hyperwhisper.com/docs/transcription-modes) و[تثبيت Linux](https://www.hyperwhisper.com/docs/linux-installation) — الإعداد وحل المشكلات.",
          "ملاحظات إصدار [macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) و[Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review) — إملاء لخمس منصات بنماذج محلية وسحابية.",
          "[مراجعة Whispering](/ar/power-local-llm/whispering-review) — إملاء مجاني بترخيص AGPL لسطح المكتب.",
          "[مراجعة Spokenly](/ar/power-local-llm/spokenly-review) — إملاء بنماذج مجانية على الجهاز.",
          "[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ محلي بنماذج Whisper لأجهزة Apple.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "HyperWhisper 评测：免费的离线听写",
    seoTitle: "HyperWhisper 评测：免费离线听写，开源",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/zh) 是一款面向 macOS、Windows 和 Linux 的语音听写应用，据其官网介绍，可用本地 Whisper 和 Parakeet 模型离线转写，并以 Apache-2.0 免费开源。可选的云端路线用预付积分支付，并收取 6% 的处理费。",
    metaDescription: "HyperWhisper 用本地 Whisper 和 Parakeet 模型在 Mac、Windows 和 Linux 上免费离线听写。设置步骤、硬件要求与费用。",
    twitterDescription: "HyperWhisper 评测：用本地模型免费离线听写，开源代码、设置步骤、硬件要求以及可选云端积分的费用。",
    audience: "想了解 HyperWhisper 离线时做什么、可选云端积分花费多少、三个平台版本有何差异，以及资料中哪些内容无法确认的读者。",
    readTime: "阅读约 7 分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HyperWhisper 评测",
    targetKeywords: [
      "hyperwhisper 评测",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper 云端积分",
      "hyperwhisper 开源",
      "hyperwhisper 离线听写"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**HyperWhisper 的本地模式在 Mac、Windows 和 Linux 上免费且可离线使用：开发者表示离线转写可以永久免费使用。** 代码以 Apache-2.0 开源，只有可选的 HyperWhisper Cloud 收费。",
    quickAnswerTop: {
      zh: {
        question: "HyperWhisper 能离线使用吗？",
        answer: "开发者称本地模式可以：使用 Whisper、Parakeet 等本地模型时音频留在设备上，无需网络或 API 密钥，离线转写免费。使用自己的 API 密钥或 HyperWhisper Cloud 时，音频会发送给语音服务商。",
        bullets: [
          "文档列出的本地模型包括 Whisper、Parakeet，以及用于可选文本整理的 Gemma 4。",
          "官网首页称本地转写免费。",
          "HyperWhisper Cloud 采用预付积分，不是订阅。",
          "据隐私政策，桌面应用默认把崩溃诊断发送给 Sentry，除非你关闭。"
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
        label: "安装 HyperWhisper 之前",
        anchor: "before-you-install"
      },
      {
        label: "HyperWhisper 是什么？",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 HyperWhisper",
        anchor: "setup"
      },
      {
        label: "配置要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "需要了解的限制",
        anchor: "who-should-not-use"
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
        label: "来源",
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
            text: "HyperWhisper 是面向 Mac、Windows 和 Linux 的免费开源听写应用，用本地模型离线转写，付费云端积分是可选项。"
          },
          {
            type: "plain-terms",
            text: "按下快捷键说话，整理好的文字就会粘贴到光标处；据开发者介绍，本地模式下语音模型在你自己的设备上运行。"
          }
        ],
        items: [
          "最新版本：macOS 2.54.0 和 Windows 1.17.0 发布于 2027 年 1 月 1 日，Linux 1.15.0 发布于 2026 年 10 月 22 日（GitHub 发布）。",
          "许可：据开源页面，应用（含云端后端）为 Apache-2.0；服务条款页面却仍描述一项有限的个人许可。",
          "云端：积分每 1,000 点 1 美元，充值 5 美元起，另加 6% 处理费，积分 12 个月后过期。",
          "开发者：隐私政策将在英国注册成立的 Ray Amjad LTD 列为提供方和数据控制者。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 没有安装、运行或测试 HyperWhisper。下文关于速度、准确度和隐私的说法均为开发者自己的陈述。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 HyperWhisper 之前",
        content: "**本地使用免费，但 HyperWhisper Cloud 积分带有不可退款的 6% 手续费并会过期，桌面应用的崩溃报告默认开启，网站上的许可表述也不一致。**",
        items: [
          "首页没有突出的内容：据[服务条款](https://www.hyperwhisper.com/zh/legal/terms-of-service)，积分每 1,000 点 1 美元，另加不可退款的 6% 处理费；首页称未使用的积分在购买 12 个月后过期。",
          "已知限制：据[系统要求](https://www.hyperwhisper.com/docs/system-requirements)，本地 Gemma 整理需要 Apple 芯片的 Mac，Linux 应用仅支持 amd64 上的 Ubuntu 22.04 及以上和 Debian 12 及以上，自动粘贴需要加入 `hyperwhisper-input` 用户组。",
          "注意：据[隐私政策](https://www.hyperwhisper.com/zh/legal/privacy-policy)，崩溃和性能诊断默认发送给 Sentry；使用自己的 API 密钥或 HyperWhisper Cloud 时，音频会发送给语音服务商。",
          "不明确：[开源页面](https://www.hyperwhisper.com/zh/open-source)写的是 Apache-2.0，但 2026 年 10 月 6 日更新的服务条款仍授予有限、可撤销的个人许可并禁止逆向工程；资料没有解释两者如何并存。",
          "替代方案：闭源的 [Superwhisper](/zh/power-local-llm/superwhisper-review)，或采用 AGPL-3.0 的 [Whispering](/zh/power-local-llm/whispering-review)。"
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "HyperWhisper 是什么？",
        content: [
          "**HyperWhisper 是一款听写应用，据官网介绍，会在光标所在处输入整理好的文字，可使用本地模型离线运行，也可使用你选择的云端模型。** 它的口号是“Polished text in any app.”，可在 macOS、Windows 和 Linux 上运行，提供邮件、笔记、代码、会议等写作模式。",
          "代码以 ray-amjad/hyperwhisper-app 之名公开在 GitHub 上，采用 Apache-2.0，官网称它由独立开发者 Ray Amjad 制作。隐私政策将在英国注册成立的 Ray Amjad LTD 列为提供方和数据控制者，服务条款适用英格兰和威尔士法律。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**HyperWhisper 从官网下载，提供 macOS、Windows 和 Linux 版本；macOS 也可用 Homebrew。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "Mac（macOS 14.6 或更高，Apple 芯片或 Intel）",
            "获取方法": "[hyperwhisper.com 下载页](https://www.hyperwhisper.com/zh/download) 或 `brew install --cask hyperwhisper`"
          },
          {
            "方式": "Windows 10 或 11（x64 或 ARM64）",
            "获取方法": "[hyperwhisper.com 下载页](https://www.hyperwhisper.com/zh/download)"
          },
          {
            "方式": "Linux（Ubuntu 22.04+ 或 Debian 12+，amd64）",
            "获取方法": "[Linux 页面](https://www.hyperwhisper.com/zh/linux)和[安装指南](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            "方式": "官网",
            "获取方法": "[hyperwhisper.com](https://www.hyperwhisper.com/zh)"
          },
          {
            "方式": "隐私政策",
            "获取方法": "[hyperwhisper.com/zh/legal/privacy-policy](https://www.hyperwhisper.com/zh/legal/privacy-policy)"
          },
          {
            "方式": "源代码",
            "获取方法": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "版本依据 GitHub 发布：macOS 2.54.0（2027 年 1 月 1 日）、Windows 1.17.0（2027 年 1 月 1 日）、Linux 1.15.0（2026 年 10 月 22 日）。云端积分以美元计价，充值 5 美元起。"
      },
      setup: {
        id: "setup",
        title: "如何设置 HyperWhisper",
        content: [
          "**按以下顺序设置本地模式，界面步骤依据 macOS 首次启动指南。**"
        ],
        numberedItems: [
          "从下载页安装（Mac 也可用 `brew install --cask hyperwhisper`）。Linux 执行 `sudo apt install ./hyperwhisper_VERSION_amd64.deb`。",
          "打开应用并点击“Get started”。",
          "允许麦克风（必需）。Mac 的辅助功能权限可选：开启后文字输入到光标处，否则进入剪贴板。",
          "来源选择“On this Mac”，再选模型：Parakeet V2、Parakeet V3、Whisper Base 或 Whisper Large v3 Turbo。",
          "选择麦克风，确认电平条在动。",
          "用快捷键做一次测试录音，然后完成。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "配置要求",
        content: [
          "**文档要求 macOS 14.6 及以上、Windows 10 及以上、Ubuntu 22.04 及以上；系统页面没有内存下限，首页推荐 8 GB。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "Mac",
            "资料说明": "macOS 14.6（Sonoma）或更高，Apple 芯片或 Intel；在 Apple 芯片上本地 Whisper 和 Parakeet 使用 GPU 与神经网络引擎，Intel 使用 CPU；应用约 200 MB，另加每个本地模型 78 MB 至 3.1 GB"
          },
          {
            "项目": "Windows",
            "资料说明": "Windows 10 或更高（推荐 11），x64 或 ARM64（安装包不同）；内含 .NET 10 Desktop Runtime；约 300 MB 加模型；支持 DirectX 11 的 GPU 可加速本地模型"
          },
          {
            "项目": "Linux",
            "资料说明": "Ubuntu 22.04 或更高，或 Debian 12 或更高，仅 amd64，glibc 2.35 或更高，GNOME 或 KDE Plasma；Whisper 推荐支持 Vulkan 的 GPU"
          },
          {
            "项目": "本地整理",
            "资料说明": "Gemma 4 模型约 3.1 GB 起（默认 E2B，推荐约 4 GB 内存）；Mac 上需要 Apple 芯片"
          },
          {
            "项目": "内存",
            "资料说明": "首页推荐 8 GB；系统要求页面未给出下限"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**语音模型在设备上运行，Gemma 4 还可在本地整理文字。**"
        ],
        items: [
          "**Whisper** 从 78 MB（Tiny）到 3.1 GB（Large），支持 101 种语言；文档认为 Small（488 MB）最均衡。",
          "**Parakeet** V2 用于英语，V3 用于欧洲语言，按平台约 474 至 671 MB。",
          "macOS 上还有 **Apple Speech** 和 **Nemotron 3.5**；多语言版 Nemotron 可离线处理中文、日语、韩语和阿拉伯语。",
          "可选整理模型 **Gemma 4**：E2B 大小 3.1 GB，约需 4 GB 内存。Intel Mac 不支持。",
          "**自建服务器：** 可指向 Ollama、LM Studio 等 OpenAI 兼容端点。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下是开发者官网和文档描述的主要功能。**"
        ],
        items: [
          "**本地转写。** Whisper 模型（文档称 101 种语言）、Parakeet V2（英语）和 V3（macOS 上 25 种欧洲语言，Windows 和 Linux 上 26 种），macOS 上另有 Apple Speech。",
          "**可选的本地整理。** Gemma 4 模型通过内置的 llama.cpp 服务器离线去除口头禅、修正标点并整理格式。",
          "**写作模式与词汇。** 邮件、笔记、代码、会议等模式，以及自定义词汇。",
          "**云端路线。** 用自己的 API 密钥连接 Groq、OpenAI、Deepgram、AssemblyAI、ElevenLabs、Mistral、Soniox 和 Google Gemini 等服务商，使用 Ollama 或 LM Studio 等兼容 OpenAI 的自定义端点，或使用 HyperWhisper Cloud 积分。",
          "**文件。** 带静音检测的文件转写。",
          "**自动化。** 面向其他工具的本地 API 和 MCP 服务器。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**模式按任务保存引擎、语言和排版规则。**"
        ],
        items: [
          "**随处听写：** 默认的 Hyper 模式会适应当前应用。",
          "**邮件或笔记：** 切换到 Mail 或 Note；Mac 快捷键 `⌃⇧K`，Windows 为 `Ctrl+Shift+.`。",
          "**代码：** 在 Code 模式下说“open paren”会输入 `(`。",
          "**音频文件：** Windows 1.17.0 中右键 WAV、MP3 或 M4A 文件选择“打开方式”。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下来自文档的故障排查说明。**"
        ],
        items: [
          "**Mac 上无法粘贴。** 在“隐私与安全性”的辅助功能中启用 HyperWhisper 并重启应用。",
          "**Linux Wayland 下快捷键或自动粘贴失效。** 将用户加入 `hyperwhisper-input` 组后重新登录。",
          "**本地整理无法启动。** 其他程序可能占用了 37219 端口，HyperWhisper 不会自动换端口。",
          "**Mac 上曾拒绝麦克风。** macOS 不会再次询问，请用“Open Settings”按钮。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据隐私政策和文档，HyperWhisper 有三条路径：本地模型让音频留在设备上，自己的 API 密钥让音频从设备直接发给服务商，HyperWhisper Cloud 则经开发者的边缘服务器转发给语音服务商。** 开发者称不存储音频和转写内容，但 Google Chirp 路线是例外，音频会在存储桶中短暂停留。",
          "桌面应用默认把崩溃和性能诊断连同安装标识符发送给 Sentry，政策称可在设置中关闭。本地模型从 Hugging Face 下载，据文档，对方会收到你的 IP 地址和文件名，但不会收到音频。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**想要免费离线听写的人**，在 Mac、Windows 或 Linux 上愿意下载本地模型。",
          "**注重隐私的用户**，希望把音频留在设备上，仅在有意时才使用云端路线。",
          "**开发者**，需要本地 API、MCP 服务器和可阅读的 Apache-2.0 公开代码。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**实时流式功能已移除。** macOS 2.54.0 和 Windows 1.17.0 移除了边说边出字的功能，Mac 版还移除了发送到苹果备忘录的 Quick Capture。",
          "**速度与准确率数字。** 比打字快“5 倍”、准确率“99%”、延迟“低于 700 毫秒”均为开发者的说法。",
          "**许可措辞。** 服务条款授予有限的个人许可，而仓库标明 Apache-2.0，官网没有解释两者的差异。",
          "**Linux 版成熟度。** Linux 版标为第 1 版，最新发布早于 macOS 和 Windows 版。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可": "有免费方案 / 付费 Pro，闭源",
            "主要区别": "使用设备端和云端模型的听写，带移动应用"
          },
          {
            "应用": "[Whispering](/zh/power-local-llm/whispering-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "开源听写，使用本地模型或你选择的云服务"
          },
          {
            "应用": "[Spokenly](/zh/power-local-llm/spokenly-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "使用免费的设备端 Whisper 和 Parakeet 模型的听写"
          },
          {
            "应用": "[MacWhisper](/zh/power-local-llm/macwhisper-review)",
            "平台": "Mac、iPhone、iPad",
            "价格 / 许可": "免费增值 / 专有",
            "主要区别": "在苹果设备上用本地 Whisper 和 Parakeet 转写文件并听写"
          }
        ],
        note: "竞品信息经常变化，请在各应用自己的页面上确认当前价格、许可和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "HyperWhisper 免费吗？",
            a: "本地转写免费：官网首页称下载应用后可永久免费使用离线转写。HyperWhisper Cloud 为可选项，用预付积分付费。"
          },
          {
            q: "HyperWhisper Cloud 积分要花多少钱？",
            a: "服务条款把积分定为每 1,000 点 1 美元，另加不可退款的 6% 处理费；充值 5 美元起，首页称积分 12 个月后过期。使用自己的 API 密钥不消耗积分。"
          },
          {
            q: "HyperWhisper 是开源的吗？",
            a: "开源页面称桌面应用和云端后端采用 Apache-2.0，GitHub 仓库也带有该许可。服务条款的措辞不同；这不构成法律建议。"
          },
          {
            q: "谁开发 HyperWhisper？",
            a: "隐私政策将在英国注册成立的 Ray Amjad LTD 列为提供方和数据控制者；官网称它由独立开发者 Ray Amjad 制作。"
          },
          {
            q: "HyperWhisper 的最新版本是什么？",
            a: "GitHub 发布显示 macOS 2.54.0 和 Windows 1.17.0（均为 2027 年 1 月 1 日），Linux 1.15.0（2026 年 10 月 22 日）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你希望听写内容留在自己的电脑上，HyperWhisper 值得一试：本地转写在 Mac、Windows 和 Linux 上免费，代码以 Apache-2.0 公开。使用云端前请注意，积分加收 6% 手续费且会过期，音频也会离开设备。请检查 Sentry 崩溃报告设置；如果在意许可，请阅读服务条款。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[HyperWhisper 官网](https://www.hyperwhisper.com/zh) — 产品概述、平台与云端选项，核对于 2026 年 12 月 26 日。",
          "[开源页面](https://www.hyperwhisper.com/zh/open-source) — Apache-2.0 说明。",
          "[文档：系统要求](https://www.hyperwhisper.com/docs/system-requirements)和[模型](https://www.hyperwhisper.com/docs/models) — 各平台限制与本地模型。",
          "[隐私政策](https://www.hyperwhisper.com/zh/legal/privacy-policy)和[数据隐私文档](https://www.hyperwhisper.com/docs/data-privacy) — 数据流向，政策更新于 2026 年 11 月 24 日。",
          "[服务条款](https://www.hyperwhisper.com/zh/legal/terms-of-service) — 积分、手续费与许可措辞，更新于 2026 年 10 月 6 日。",
          "[GitHub 发布](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0、Windows 1.17.0 和 Linux 1.15.0。",
          "[macOS 首次启动](https://www.hyperwhisper.com/docs/macos-first-run)、[自动粘贴](https://www.hyperwhisper.com/docs/auto-paste)、[模式](https://www.hyperwhisper.com/docs/transcription-modes)和 [Linux 安装](https://www.hyperwhisper.com/docs/linux-installation)——设置与排查。",
          "[macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) 和 [Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0) 发布说明。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Superwhisper 评测](/zh/power-local-llm/superwhisper-review) — 覆盖五个平台、使用本地和云端模型的听写。",
          "[Whispering 评测](/zh/power-local-llm/whispering-review) — 采用 AGPL 的免费桌面听写。",
          "[Spokenly 评测](/zh/power-local-llm/spokenly-review) — 使用免费设备端模型的听写。",
          "[MacWhisper 评测](/zh/power-local-llm/macwhisper-review) — 面向苹果设备的本地 Whisper 转写。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "HyperWhisper 리뷰: 무료 오프라인 받아쓰기",
    seoTitle: "HyperWhisper 리뷰: 무료 오프라인 받아쓰기, 오픈소스",
    intro: "[HyperWhisper](https://www.hyperwhisper.com/ko)는 macOS, Windows, Linux용 음성 받아쓰기 앱으로, 공식 사이트에 따르면 로컬 Whisper와 Parakeet 모델로 오프라인 전사가 가능하며 Apache-2.0 무료 오픈소스입니다. 선택 사항인 클라우드 경로는 6% 처리 수수료가 붙는 선불 크레딧으로 결제합니다.",
    metaDescription: "HyperWhisper는 Mac, Windows, Linux에서 로컬 Whisper와 Parakeet 모델로 무료 오프라인 받아쓰기를 합니다. 설정, 사양, 비용 정리.",
    twitterDescription: "HyperWhisper 리뷰: 로컬 모델로 무료 오프라인 받아쓰기, 공개 코드, 설정 단계, 필요 사양, 선택형 클라우드 크레딧 비용.",
    audience: "HyperWhisper가 오프라인에서 무엇을 하는지, 선택형 클라우드 크레딧에 얼마가 드는지, 세 플랫폼의 버전이 어떻게 다른지, 출처로 확인하지 못한 내용이 무엇인지 알고 싶은 사람.",
    readTime: "7분 소요",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "HyperWhisper 리뷰",
    targetKeywords: [
      "hyperwhisper 리뷰",
      "hyperwhisper mac",
      "hyperwhisper windows",
      "hyperwhisper linux",
      "hyperwhisper 클라우드 크레딧",
      "hyperwhisper 오픈소스",
      "hyperwhisper 오프라인 받아쓰기"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    leadAnswerBlock: "**HyperWhisper의 로컬 모드는 Mac, Windows, Linux에서 무료이며 오프라인으로 작동합니다. 개발사는 오프라인 전사를 영구히 무료로 쓸 수 있다고 밝힙니다.** 코드는 Apache-2.0 오픈소스이며, 선택 사항인 HyperWhisper Cloud만 유료입니다.",
    quickAnswerTop: {
      ko: {
        question: "HyperWhisper는 오프라인에서 작동하나요?",
        answer: "개발사에 따르면 로컬 모드에서는 가능합니다. Whisper, Parakeet 같은 로컬 모델을 쓰면 오디오가 기기에 남고 인터넷이나 API 키가 필요 없으며 오프라인 전사는 무료입니다. 자신의 API 키나 HyperWhisper Cloud를 쓰면 오디오가 음성 인식 업체로 전송됩니다.",
        bullets: [
          "문서가 든 로컬 모델에는 Whisper, Parakeet, 선택형 텍스트 정리용 Gemma 4가 있습니다.",
          "공식 홈페이지에 따르면 로컬 전사는 무료입니다.",
          "HyperWhisper Cloud는 구독이 아니라 선불 크레딧 방식입니다.",
          "개인정보 처리방침에 따르면 데스크톱 앱은 끄지 않는 한 충돌 진단을 Sentry로 보냅니다."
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
        label: "HyperWhisper를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "HyperWhisper란?",
        anchor: "what-is-hyperwhisper"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "HyperWhisper 설정 방법",
        anchor: "setup"
      },
      {
        label: "필요한 사양",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
        anchor: "privacy"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 제한",
        anchor: "who-should-not-use"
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
        label: "결론",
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
            text: "HyperWhisper는 Mac, Windows, Linux용 무료 오픈소스 받아쓰기 앱으로, 로컬 모델로 오프라인 전사하며 유료 클라우드 크레딧은 선택 사항입니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 말하면 다듬어진 텍스트가 커서 위치에 붙습니다. 개발사에 따르면 로컬 모드에서는 음성 모델이 사용자의 기기에서 실행됩니다."
          }
        ],
        items: [
          "최신 릴리스: macOS 2.54.0과 Windows 1.17.0은 2027년 1월 1일, Linux 1.15.0은 2026년 10월 22일(GitHub 릴리스).",
          "라이선스: 오픈소스 페이지에 따르면 앱은 클라우드 백엔드를 포함해 Apache-2.0이지만, 이용 약관 페이지는 여전히 제한적인 개인 라이선스를 설명합니다.",
          "클라우드: 크레딧은 1,000개당 1달러, 충전은 5달러부터이고 6% 처리 수수료가 붙으며 크레딧은 12개월 뒤 만료됩니다.",
          "개발사: 개인정보 처리방침은 영국에 설립된 Ray Amjad LTD를 제공자이자 데이터 관리자로 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 HyperWhisper를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 정확도, 개인정보 관련 설명은 개발사의 주장입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "HyperWhisper를 설치하기 전에",
        content: "**로컬 사용은 무료이지만 HyperWhisper Cloud 크레딧에는 환불되지 않는 6% 수수료가 붙고 만료되며, 데스크톱 앱의 충돌 보고는 기본으로 켜져 있고, 사이트의 라이선스 표기도 일관되지 않습니다.**",
        items: [
          "첫 화면이 앞세우지 않는 점: [이용 약관](https://www.hyperwhisper.com/ko/legal/terms-of-service)에 따르면 크레딧은 1,000개당 1달러에 환불되지 않는 6% 처리 수수료가 더해지며, 첫 화면은 쓰지 않은 크레딧이 구매 후 12개월에 만료된다고 밝힙니다.",
          "알려진 제한: [시스템 요구 사항](https://www.hyperwhisper.com/docs/system-requirements)에 따르면 로컬 Gemma 정리에는 Apple silicon Mac이 필요하고, Linux 앱은 amd64의 Ubuntu 22.04 이상과 Debian 12 이상만 지원하며, 자동 붙여넣기에는 `hyperwhisper-input` 그룹 소속이 필요합니다.",
          "주의: [개인정보 처리방침](https://www.hyperwhisper.com/ko/legal/privacy-policy)에 따르면 충돌 및 성능 진단은 기본적으로 Sentry로 전송되며, 자신의 API 키나 HyperWhisper Cloud를 쓰면 음성이 음성 인식 사업자에게 전송됩니다.",
          "불분명한 점: [오픈소스 페이지](https://www.hyperwhisper.com/ko/open-source)는 Apache-2.0이라고 하지만 2026년 10월 6일에 갱신된 이용 약관은 여전히 제한적이고 철회 가능한 개인 라이선스를 부여하며 리버스 엔지니어링을 금지합니다. 두 내용이 어떻게 양립하는지 출처는 설명하지 않습니다.",
          "대안: 비공개 소스의 [Superwhisper](/ko/power-local-llm/superwhisper-review), 또는 AGPL-3.0의 [Whispering](/ko/power-local-llm/whispering-review)."
        ]
      },
      overview: {
        id: "what-is-hyperwhisper",
        title: "HyperWhisper란?",
        content: [
          "**HyperWhisper는 공식 사이트에 따르면 커서 위치에 다듬은 텍스트를 입력하는 받아쓰기 앱으로, 로컬 모델로 오프라인 사용하거나 선택한 클라우드 모델을 쓸 수 있습니다.** 슬로건은 “Polished text in any app.”이며 macOS, Windows, Linux에서 실행되고 이메일, 메모, 코드, 회의 같은 작성 모드를 제공합니다.",
          "코드는 GitHub의 ray-amjad/hyperwhisper-app로 Apache-2.0 아래 공개되어 있고, 사이트는 독립 개발자 Ray Amjad가 만들었다고 밝힙니다. 개인정보 처리방침은 영국에 설립된 Ray Amjad LTD를 제공자이자 데이터 관리자로 밝히며, 이용 약관에는 잉글랜드·웨일스 법이 적용됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**HyperWhisper는 공식 사이트에서 macOS, Windows, Linux용으로 내려받으며, macOS에서는 Homebrew도 쓸 수 있습니다.**"
        ],
        columns: [
          "방법",
          "입수 방법"
        ],
        rows: [
          {
            "방법": "Mac(macOS 14.6 이상, Apple silicon 또는 Intel)",
            "입수 방법": "[hyperwhisper.com 다운로드 페이지](https://www.hyperwhisper.com/ko/download) 또는 `brew install --cask hyperwhisper`"
          },
          {
            "방법": "Windows 10 또는 11(x64 또는 ARM64)",
            "입수 방법": "[hyperwhisper.com 다운로드 페이지](https://www.hyperwhisper.com/ko/download)"
          },
          {
            "방법": "Linux(Ubuntu 22.04+ 또는 Debian 12+, amd64)",
            "입수 방법": "[Linux 페이지](https://www.hyperwhisper.com/ko/linux)와 [설치 가이드](https://www.hyperwhisper.com/docs/linux-installation)"
          },
          {
            "방법": "공식 사이트",
            "입수 방법": "[hyperwhisper.com](https://www.hyperwhisper.com/ko)"
          },
          {
            "방법": "개인정보 처리방침",
            "입수 방법": "[hyperwhisper.com/ko/legal/privacy-policy](https://www.hyperwhisper.com/ko/legal/privacy-policy)"
          },
          {
            "방법": "소스 코드",
            "입수 방법": "[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)"
          }
        ],
        note: "GitHub 릴리스에 따른 버전: macOS 2.54.0(2027년 1월 1일), Windows 1.17.0(2027년 1월 1일), Linux 1.15.0(2026년 10월 22일). 클라우드 크레딧은 미국 달러로 책정되며 충전은 5달러부터입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "HyperWhisper 설정 방법",
        content: [
          "**로컬 모드는 이 순서로 설정합니다. 화면은 macOS 첫 실행 안내를 따릅니다.**"
        ],
        numberedItems: [
          "다운로드 페이지에서 설치합니다(Mac은 `brew install --cask hyperwhisper`도 가능). Linux는 `sudo apt install ./hyperwhisper_VERSION_amd64.deb`.",
          "앱을 열고 “Get started”를 누릅니다.",
          "마이크를 허용합니다(필수). Mac의 손쉬운 사용 권한은 선택이며, 허용하면 커서 위치에, 아니면 클립보드에 입력됩니다.",
          "소스로 “On this Mac”을 고르고 모델을 선택합니다: Parakeet V2, Parakeet V3, Whisper Base, Whisper Large v3 Turbo.",
          "마이크를 선택하고 레벨 막대가 움직이는지 확인합니다.",
          "단축키로 시험 녹음을 한 번 하고 마칩니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요한 사양",
        content: [
          "**문서는 macOS 14.6 이상, Windows 10 이상, Ubuntu 22.04 이상을 요구합니다. 시스템 페이지에는 RAM 최소치가 없고 첫 화면은 8GB를 권장합니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "Mac",
            "출처의 설명": "macOS 14.6(Sonoma) 이상, Apple silicon 또는 Intel. Apple silicon에서는 로컬 Whisper와 Parakeet이 GPU와 Neural Engine을 쓰고 Intel은 CPU를 씁니다. 앱 약 200MB에 로컬 모델당 78MB~3.1GB"
          },
          {
            "항목": "Windows",
            "출처의 설명": "Windows 10 이상(11 권장), x64 또는 ARM64(설치 파일 별도). .NET 10 Desktop Runtime 포함. 약 300MB와 모델. DirectX 11 GPU가 로컬 모델을 가속"
          },
          {
            "항목": "Linux",
            "출처의 설명": "Ubuntu 22.04 이상 또는 Debian 12 이상, amd64만, glibc 2.35 이상, GNOME 또는 KDE Plasma. Whisper에는 Vulkan 지원 GPU 권장"
          },
          {
            "항목": "로컬 정리",
            "출처의 설명": "Gemma 4 모델은 약 3.1GB부터(기본 E2B, 메모리 약 4GB 권장). Mac에서는 Apple silicon 필요"
          },
          {
            "항목": "RAM",
            "출처의 설명": "첫 화면은 8GB 권장. 시스템 요구 사항 페이지에는 최소치 없음"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**음성 모델은 기기에서 실행되며 Gemma 4로 글 다듬기도 로컬에서 할 수 있습니다.**"
        ],
        items: [
          "**Whisper** 78 MB(Tiny)부터 3.1 GB(Large)까지, 101개 언어. 문서는 Small(488 MB)을 가장 균형이 좋다고 합니다.",
          "**Parakeet** V2는 영어, V3는 유럽 언어용이며 플랫폼에 따라 약 474~671 MB입니다.",
          "macOS에는 **Apple Speech**와 **Nemotron 3.5**가 있습니다. 다국어 Nemotron은 중국어, 일본어, 한국어, 아랍어를 오프라인으로 지원합니다.",
          "선택형 다듬기용 **Gemma 4**: E2B는 3.1 GB이며 메모리 약 4 GB가 필요합니다. Intel Mac은 지원하지 않습니다.",
          "**자체 서버:** Ollama, LM Studio 같은 OpenAI 호환 엔드포인트를 지정할 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**개발사의 웹사이트와 문서가 설명하는 주요 기능입니다.**"
        ],
        items: [
          "**로컬 전사.** Whisper 모델(문서상 101개 언어), Parakeet V2(영어)와 V3(macOS 유럽 25개 언어, Windows·Linux 26개 언어), macOS에서는 Apple Speech도 사용.",
          "**선택형 로컬 정리.** Gemma 4 모델이 내장 llama.cpp 서버로 오프라인에서 군말 제거, 문장부호 교정, 서식 정리를 합니다.",
          "**작성 모드와 어휘.** 이메일, 메모, 코드, 회의 같은 모드와 사용자 지정 어휘.",
          "**클라우드 경로.** Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox, Google Gemini 등에 자신의 API 키로 연결, Ollama나 LM Studio 같은 OpenAI 호환 엔드포인트, 또는 HyperWhisper Cloud 크레딧.",
          "**파일.** 무음 감지를 갖춘 파일 전사.",
          "**자동화.** 다른 도구용 로컬 API와 MCP 서버."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**모드는 작업별로 엔진, 언어, 서식 규칙을 저장합니다.**"
        ],
        items: [
          "**어디서나 받아쓰기:** 기본 Hyper 모드는 사용 중인 앱에 맞춥니다.",
          "**이메일과 메모:** Mail이나 Note로 전환합니다. 단축키는 Mac `⌃⇧K`, Windows `Ctrl+Shift+.`입니다.",
          "**코드:** Code 모드에서 “open paren”이라고 말하면 `(`가 입력됩니다.",
          "**오디오 파일:** Windows 1.17.0에서 WAV, MP3, M4A 파일을 오른쪽 클릭해 “연결 프로그램”을 선택합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: [
          "**문서의 문제 해결 안내에 나온 항목입니다.**"
        ],
        items: [
          "**Mac에서 붙여넣기가 안 됨.** 개인정보 보호 및 보안의 손쉬운 사용에서 HyperWhisper를 켜고 다시 실행합니다.",
          "**Linux Wayland에서 단축키나 자동 붙여넣기가 안 됨.** 사용자를 `hyperwhisper-input` 그룹에 추가하고 다시 로그인합니다.",
          "**로컬 다듬기가 시작되지 않음.** 다른 프로그램이 37219 포트를 쓰고 있을 수 있으며 포트는 자동으로 바뀌지 않습니다.",
          "**Mac에서 마이크를 한 번 거부함.** macOS는 다시 묻지 않으므로 “Open Settings” 버튼을 사용합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**개인정보 처리방침과 문서에 따르면 HyperWhisper에는 세 경로가 있습니다. 로컬 모델은 음성을 기기에 두고, 자신의 API 키는 음성을 기기에서 사업자로 직접 보내며, HyperWhisper Cloud는 개발사의 엣지 서버를 거쳐 음성 인식 사업자로 보냅니다.** 개발사는 음성과 전사를 저장하지 않는다고 밝히지만, Google Chirp 경로는 예외로 음성이 잠시 저장소 버킷에 놓입니다.",
          "데스크톱 앱은 기본적으로 충돌과 성능 진단을 설치 식별자와 함께 Sentry로 보내며, 정책에 따르면 설정에서 끌 수 있습니다. 로컬 모델은 Hugging Face에서 내려받으며, 문서에 따르면 그쪽은 IP 주소와 파일 이름을 받지만 음성은 받지 않습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**무료 오프라인 받아쓰기를 원하는 사람**으로, Mac, Windows, Linux에서 로컬 모델을 내려받아도 괜찮은 사람.",
          "**개인정보를 중시하는 사용자**로, 음성을 기기에 두고 클라우드 경로는 의도적으로만 쓰고 싶은 사람.",
          "**개발자**로, 로컬 API, MCP 서버, 읽을 수 있는 Apache-2.0 공개 코드가 필요한 사람."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 제한",
        items: [
          "**실시간 스트리밍 삭제.** macOS 2.54.0과 Windows 1.17.0에서 말하는 동안 글자가 나타나는 기능이 삭제되었고, Mac 버전은 Apple 메모로 보내는 Quick Capture도 삭제했습니다.",
          "**속도와 정확도 수치.** 타이핑보다 “5배” 빠름, 정확도 “99%”, 지연 “700ms 미만”은 개발사의 주장입니다.",
          "**라이선스 문구.** 서비스 약관은 제한적인 개인 라이선스를 부여하지만 저장소는 Apache-2.0이라고 하며, 사이트는 이 차이를 설명하지 않습니다.",
          "**Linux 버전의 성숙도.** Linux는 버전 1로 표시되며 최신 릴리스가 macOS, Windows보다 오래되었습니다."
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
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "무료 플랜 / 유료 Pro, 비공개 소스",
            "핵심 차이": "기기 내 모델과 클라우드 모델을 쓰는 받아쓰기, 모바일 앱 제공"
          },
          {
            "앱": "[Whispering](/ko/power-local-llm/whispering-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "로컬 모델 또는 원하는 클라우드 서비스를 쓰는 오픈소스 받아쓰기"
          },
          {
            "앱": "[Spokenly](/ko/power-local-llm/spokenly-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "프리미엄 모델 / 비공개 소스",
            "핵심 차이": "기기 내 무료 Whisper와 Parakeet 모델을 쓰는 받아쓰기"
          },
          {
            "앱": "[MacWhisper](/ko/power-local-llm/macwhisper-review)",
            "플랫폼": "Mac, iPhone, iPad",
            "가격 / 라이선스": "프리미엄 모델 / 독점",
            "핵심 차이": "Apple 기기에서 파일과 받아쓰기를 로컬 Whisper와 Parakeet으로 전사"
          }
        ],
        note: "경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "HyperWhisper는 무료인가요?",
            a: "로컬 전사는 무료입니다. 공식 홈페이지는 앱을 내려받아 오프라인 전사를 영구히 무료로 쓸 수 있다고 밝힙니다. HyperWhisper Cloud는 선택 사항이며 선불 크레딧으로 결제합니다."
          },
          {
            q: "HyperWhisper Cloud 크레딧은 얼마인가요?",
            a: "이용 약관은 크레딧을 1,000개당 1달러로 정하고 환불되지 않는 6% 처리 수수료를 더합니다. 충전은 5달러부터이며 첫 화면에 따르면 크레딧은 12개월 뒤 만료됩니다. 자신의 API 키를 쓰면 크레딧이 소모되지 않습니다."
          },
          {
            q: "HyperWhisper는 오픈소스인가요?",
            a: "오픈소스 페이지는 데스크톱 앱과 클라우드 백엔드가 Apache-2.0이라고 밝히며 GitHub 저장소에도 같은 라이선스가 있습니다. 이용 약관의 표현은 다르며, 법률 자문이 아닙니다."
          },
          {
            q: "HyperWhisper는 누가 만드나요?",
            a: "개인정보 처리방침은 영국에 설립된 Ray Amjad LTD를 제공자이자 데이터 관리자로 밝히며, 사이트는 독립 개발자 Ray Amjad가 만들었다고 말합니다."
          },
          {
            q: "HyperWhisper의 최신 버전은 무엇인가요?",
            a: "GitHub 릴리스 기준 macOS 2.54.0과 Windows 1.17.0(둘 다 2027년 1월 1일), Linux 1.15.0(2026년 10월 22일)입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "받아쓰기 내용이 내 컴퓨터에 남기를 원한다면 HyperWhisper를 써 볼 만합니다. 로컬 전사는 Mac, Windows, Linux에서 무료이고 코드는 Apache-2.0으로 공개되어 있습니다. 클라우드를 쓰기 전에 크레딧에 6% 수수료가 붙고 만료되며 오디오가 기기 밖으로 나간다는 점을 확인하십시오. Sentry 충돌 보고 설정을 검토하고, 라이선스가 중요하면 서비스 약관도 읽어 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[HyperWhisper 공식 사이트](https://www.hyperwhisper.com/ko) — 제품 개요, 플랫폼, 클라우드 옵션(2026년 12월 26일 확인).",
          "[오픈소스 페이지](https://www.hyperwhisper.com/ko/open-source) — Apache-2.0 설명.",
          "[문서: 시스템 요구 사항](https://www.hyperwhisper.com/docs/system-requirements)과 [모델](https://www.hyperwhisper.com/docs/models) — 플랫폼별 제한과 로컬 모델.",
          "[개인정보 처리방침](https://www.hyperwhisper.com/ko/legal/privacy-policy)과 [데이터 개인정보 문서](https://www.hyperwhisper.com/docs/data-privacy) — 데이터 흐름(방침 갱신 2026년 11월 24일).",
          "[이용 약관](https://www.hyperwhisper.com/ko/legal/terms-of-service) — 크레딧, 수수료, 라이선스 표현(갱신 2026년 10월 6일).",
          "[GitHub 릴리스](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.54.0, Windows 1.17.0, Linux 1.15.0.",
          "[macOS 첫 실행](https://www.hyperwhisper.com/docs/macos-first-run), [자동 붙여넣기](https://www.hyperwhisper.com/docs/auto-paste), [모드](https://www.hyperwhisper.com/docs/transcription-modes), [Linux 설치](https://www.hyperwhisper.com/docs/linux-installation) — 설정과 문제 해결.",
          "[macOS 2.54.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/macos%2Fv2.54.0) 및 [Windows 1.17.0](https://github.com/ray-amjad/hyperwhisper-app/releases/tag/windows%2Fv1.17.0) 릴리스 노트."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review) — 로컬 모델과 클라우드 모델을 쓰는 다섯 플랫폼용 받아쓰기.",
          "[Whispering 리뷰](/ko/power-local-llm/whispering-review) — AGPL 라이선스의 무료 데스크톱 받아쓰기.",
          "[Spokenly 리뷰](/ko/power-local-llm/spokenly-review) — 기기 내 무료 모델을 쓰는 받아쓰기.",
          "[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Apple 기기용 로컬 Whisper 전사.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  }
}
