// Mold Review: local generation needs CUDA or Apple Silicon, the Windows build is remote-only
// Slug: mold-review
// Companion to: comfyui-review, stable-diffusion-forge-review, diffusionbee-review, draw-things-review
// Sources (all read 2026-12-25, no hands-on testing): utensils.io/mold (home, models page, privacy page effective 2026-10-11; robots.txt has no Disallow), the utensils/mold GitHub
// repository (README, MIT LICENSE, release v0.37.0 published 2026-10-31). No company, address or country named: no HQ flag. Free, no prices to localise.
// The README lists identity photos and lip dub among features; they are not the main function and are only mentioned with a consent/legal caution.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://utensils.io/mold/",
    nugget: {
      angle: "free, open-source image and video generation on your own NVIDIA CUDA or Apple Silicon GPU",
      fact: "Mold (version 0.37.0) is a free, open-source image and video generator that runs on your own NVIDIA CUDA or Apple Silicon GPU.",
      sourceUrl: "https://github.com/utensils/mold",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    title: "Mold Review: Free Local Image and Video Generator",
    seoTitle: "Mold Review: Free Local Image and Video Generator",
    intro: "[Mold](https://utensils.io/mold/) is a free, MIT-licensed image and video generator written in Rust that runs on your own NVIDIA or Apple Silicon GPU and comes with a command line, desktop apps, a web studio and an API. Version 0.37.0 was released on 31 October 2026.",
    metaDescription: "Mold is a free, open-source image and video generator that runs on your own NVIDIA CUDA or Apple Silicon GPU. Hardware needs, privacy facts, alternatives.",
    twitterDescription: "Mold is a free, open-source image and video generator that runs on your own NVIDIA CUDA or Apple Silicon GPU. Hardware needs, privacy facts, alternatives.",
    audience: "Creators and developers who want to know what Mold needs, what it costs, how its local generation and data handling work, and which claims the sources leave unconfirmed.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Mold review",
    targetKeywords: [
      "mold review",
      "mold local image generator",
      "mold flux local",
      "mold utensils",
      "mold vs comfyui",
      "local image and video generation rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold (version 0.37.0) is a free, open-source image and video generator that runs on your own NVIDIA CUDA or Apple Silicon GPU.** Models download on first use, and the command line, desktop apps, web studio and API share one engine.",
    quickAnswerTop: {
      en: {
        question: "What do I need to run Mold?",
        answer: "An NVIDIA GPU with CUDA or an Apple Silicon Mac for local generation. Without one, Mold can drive another machine that has a GPU. VRAM needs depend on the model, from about 5 GB for the smallest FLUX.2 variant upwards, per the models page.",
        bullets: [
          "Mac: Mold Studio needs Apple Silicon and macOS 26 or later; Mold Desktop runs on macOS 12 or later.",
          "Windows: the published installer is CPU and remote-hosts only, per the README.",
          "Linux: an install script picks a CUDA build, or a GPU-free build when no NVIDIA GPU is visible.",
          "Cost: free, MIT license; each model keeps its own license."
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
        label: "Before You Install Mold",
        anchor: "before-you-install"
      },
      {
        label: "What Is Mold?",
        anchor: "what-is-mold"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set It Up",
        anchor: "setup"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "Hardware Requirements",
        anchor: "model-by-vram"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "How to Use It",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Network Use",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "Mold is a program that generates images, video and 3D meshes on your own graphics card, with a command line, desktop apps and a web page."
          },
          {
            type: "plain-terms",
            text: "You install it, pick a model that fits your video memory and it downloads the model on first use; the maker says it runs no account service or analytics."
          }
        ],
        items: [
          "Maintenance: version 0.37.0 was released on 31 October 2026; the repository dates from 12 March 2026.",
          "License: MIT for the code; model weights keep their own licenses, for example Qwen Image 2.1 is non-commercial.",
          "Hardware: NVIDIA CUDA or Apple Silicon Metal for local generation; other machines can act as remote hosts.",
          "Interfaces: command line, desktop apps, web studio, REST and SSE API, Discord bot and phone companions."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not tested Mold hands-on; this review is based on published sources. Speed, quality and hardware figures are the maker's own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Mold",
        content: "**Mold generates locally only on NVIDIA CUDA or Apple Silicon, and the published Windows installer does not.**",
        items: [
          "Hardware: per the [README](https://github.com/utensils/mold), local generation needs a CUDA build or Metal on macOS; the published Windows build is CPU and remote-hosts only, and the Linux desktop archive is GPU-free and drives remote machines. The [models page](https://utensils.io/mold/models/) lists about 5 GB of video memory for FLUX.2 Klein Q4, about 10 GB for FLUX.1 Dev Q4 and about 26 GB for FLUX.1 Dev BF16 in the default mode.",
          "Mac and phones: Mold Studio needs Apple Silicon and macOS 26 or later, Mold Desktop needs macOS 12 or later, the iPhone apps come through TestFlight and the Android app is an APK. The Windows installer is self-signed, and the README says to verify and trust its certificate first.",
          "Licenses: the code is MIT, but model weights keep their own licenses. Qwen Image 2.1 is under a non-commercial research license and the InsightFace identity weights are limited to non-commercial research use, per the README. Check each model page before commercial use; this is not legal advice.",
          "Faces and likenesses: the README lists identity photos and lip dub among the features. Making images, video or audio of real people can need their consent and can be regulated where you live; this is not legal advice.",
          "Alternatives: [ComfyUI](/power-local-llm/comfyui-review), [Stable Diffusion WebUI Forge](/power-local-llm/stable-diffusion-forge-review), [DiffusionBee](/power-local-llm/diffusionbee-review) or [Draw Things](/power-local-llm/draw-things-review) for local image generation with a different interface."
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "What Is Mold?",
        content: [
          "**Mold is a local image and video generation engine written in Rust, with a command line, desktop apps, a web studio, phone companions, a Discord bot and an API on the same engine.** Per the README it supports FLUX.1, FLUX.2, Stable Diffusion, Z-Image, Qwen-Image, LTX Video, Wan and Hunyuan3D, and models download automatically on first use.",
          "The code is published at [utensils/mold](https://github.com/utensils/mold) under the MIT license. The site and privacy page credit core contributors in the README but name no company."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Mold is a free download for Mac, Windows and Linux, with a one-line install script for the command line.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac, Apple Silicon (macOS 26+)",
            "How to get it": "[Mold Studio for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg), signed and notarised per the README"
          },
          {
            Option: "Mac (macOS 12+)",
            "How to get it": "[Mold Desktop for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            Option: "Windows (x86_64)",
            "How to get it": "[Mold for Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe), self-signed, CPU and remote hosts only"
          },
          {
            Option: "Linux",
            "How to get it": "[GPU-free desktop archive](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz) for remote GPU machines"
          },
          {
            Option: "Command line",
            "How to get it": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh) picks a compatible build and verifies its checksum"
          },
          {
            Option: "iPhone, iPad, Android",
            "How to get it": "iOS apps through TestFlight; [Android APK](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            Option: "Price",
            "How to get it": "Free (MIT); model licenses vary"
          },
          {
            Option: "Website",
            "How to get it": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "Version reviewed: 0.37.0, released on 31 October 2026 per the [GitHub release](https://github.com/utensils/mold/releases/tag/v0.37.0), which is the latest upstream update at the time of checking."
      },
      setup: {
        id: "setup",
        title: "Set It Up",
        content: [
          "**The command line installs with one script on Linux and macOS.** These are the README's steps."
        ],
        numberedItems: [
          "Run `curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh`; read the script first if you prefer.",
          "Generate with `mold run \"your prompt\"`; the model downloads on first use.",
          "Run `mold serve` to start the server.",
          "To use a GPU on another machine, pair with `mold host invite` and `mold host add`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**Local generation needs an NVIDIA CUDA GPU or an Apple Silicon Mac; video memory needs depend on the model.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "GPU",
            "What the sources say": "NVIDIA CUDA (archives per GPU generation) or Apple Silicon Metal"
          },
          {
            Item: "Video memory",
            "What the sources say": "About 5 GB (FLUX.2 Klein Q4) to about 26 GB (FLUX.1 Dev BF16), default mode"
          },
          {
            Item: "Mac apps",
            "What the sources say": "Mold Studio: Apple Silicon, macOS 26+; Mold Desktop: macOS 12+"
          },
          {
            Item: "Windows",
            "What the sources say": "Published installer: CPU and remote hosts only; CUDA needs a build recipe"
          },
          {
            Item: "Remote hosts",
            "What the sources say": "Other machines over LAN, Tailscale or RunPod; automatic cloud provisioning creates a paid host"
          },
          {
            Item: "Models",
            "What the sources say": "Downloaded on first use from catalogs such as Hugging Face or Civitai; sizes vary"
          },
          {
            Item: "ffmpeg",
            "What the sources say": "Needed on the host for framewise video upscale on raw binary installs"
          }
        ],
        note: "Sources: the README and the models page, read on 25 December 2026."
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "Hardware Requirements",
        items: [
          "About 4 to 6 GB of video memory: FLUX.2 Klein Q4 or Stable Diffusion 1.5.",
          "About 8 to 10 GB: FLUX.1 Dev or Schnell in Q4, or Z-Image Turbo Q4.",
          "About 12 to 16 GB: higher quantizations such as Q6 or Q8, or Qwen-Image Q4.",
          "Full BF16 weights need more: about 26 GB for FLUX.1 Dev in the default mode."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The maker's pages and repository list these features.**"
        ],
        items: [
          "**Images.** Text-to-image, image editing, inpainting, ControlNet, LoRA, reference images, transparent backgrounds, prompt expansion and upscaling.",
          "**Video and audio.** Text-to-video and image-to-video with LTX Video, Wan and MiniMax H3, sequences, clip continuation and MP4 output with generated audio.",
          "**3D.** Single-image and multiview-to-mesh with Hunyuan3D, saved as binary glTF and exportable as OBJ, STL or PLY.",
          "**Multiple machines.** Local, LAN, Tailscale and RunPod hosts with one combined library and a job queue.",
          "**Interfaces.** Command line, desktop apps, web studio, REST and SSE API, Discord bot and iPhone and Android companions."
        ]
      },
      usage: {
        id: "usage",
        title: "How to Use It",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` makes an image with a fixed seed.",
          "Add `--image` with a source file to edit an existing picture.",
          "LTX Video models turn a prompt or picture into video; Hunyuan3D models produce meshes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "Out of memory: add `--offload`, pick a smaller quantization such as `:q4`, lower width and height, and avoid `--eager`.",
          "Pairing fails with error 426: pair again with `mold host invite` and `mold host add`.",
          "A gated Hugging Face model does not download: set `HF_TOKEN`.",
          "Windows blocks the self-signed installer: verify and trust the certificate from the release first.",
          "Video upscaling fails on a raw binary install: ffmpeg and ffprobe are missing."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Network Use",
        content: [
          "**The privacy page, effective 11 October 2026, says the Mold project runs no central account service, hosted generation service, advertising network or analytics service for these apps.** The website loads no third-party analytics scripts; the page says earlier documentation versions loaded Google Analytics, which has been removed.",
          "The apps connect directly to servers you add, and prompts, settings and images go to those servers. A Mold server may contact Hugging Face and Civitai when you browse or download models, and Apple handles TestFlight, per the same page."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements. The source is public under the MIT license. The page names no company, address or country."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Mac owners on Apple Silicon** who want a native app that generates images and video on the machine.",
          "**People with an NVIDIA GPU** who want one command-line tool, API and library across several models.",
          "**Users with a spare GPU machine** who want to drive it from a laptop, phone or Discord."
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
            App: "[ComfyUI](/power-local-llm/comfyui-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Node-based interface for building image workflows"
          },
          {
            App: "[Stable Diffusion WebUI Forge](/power-local-llm/stable-diffusion-forge-review)",
            Platforms: "Linux, macOS, Windows",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Optimized Stable Diffusion WebUI fork for lower resource use"
          },
          {
            App: "[DiffusionBee](/power-local-llm/diffusionbee-review)",
            Platforms: "macOS",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "One-click packaged Mac app for local Stable Diffusion"
          },
          {
            App: "[Draw Things](/power-local-llm/draw-things-review)",
            Platforms: "macOS, iOS",
            "Price / license": "Freemium / closed source",
            "Key difference": "On-device image generation with optional paid cloud compute"
          }
        ],
        note: "Compare current price, license and platforms on each app's own page before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Mold work on Windows?",
            a: "The README says the published Windows installer is a self-signed build for CPU and remote hosts only, and that local CUDA generation needs a build recipe from the desktop guide. It can drive a GPU machine elsewhere."
          },
          {
            q: "Does Mold need a GPU?",
            a: "Local generation needs NVIDIA CUDA or Apple Silicon Metal per the README. A GPU-free command-line and desktop build can instead send jobs to a remote GPU host."
          },
          {
            q: "Does Mold send my prompts anywhere?",
            a: "Per the privacy page, the apps send prompts to the servers you add and the project receives none of that traffic. A server may contact Hugging Face or Civitai to browse or download models."
          },
          {
            q: "Is Mold free for commercial use?",
            a: "The code is MIT, but each model keeps its own license; the README names Qwen Image 2.1 as non-commercial and limits InsightFace identity weights to non-commercial research. Check every model page."
          },
          {
            q: "What is the latest version of Mold?",
            a: "The latest release on GitHub is [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0), published on 31 October 2026. Checked on 25 December 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Mold is a free, MIT-licensed engine that generates images, video and 3D meshes on your own NVIDIA or Apple Silicon GPU, with a command line, desktop apps, a web studio and an API. Its privacy page is specific. Against that, local generation needs CUDA or Metal, the published Windows installer is remote-only, the Mac Studio app needs macOS 26, model licenses differ and some are non-commercial, the maker is not named, and every speed, quality and privacy statement is the maker's own. It suits people with a supported GPU who accept those limits; readers who want another route can compare [ComfyUI](/power-local-llm/comfyui-review) or [Stable Diffusion WebUI Forge](/power-local-llm/stable-diffusion-forge-review)."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Mold website](https://utensils.io/mold/) and [models page](https://utensils.io/mold/models/) — product description, models and video memory guide, checked 25 December 2026.",
          "[Mold privacy page](https://utensils.io/mold/privacy) — data handling, effective 11 October 2026.",
          "[Mold on GitHub](https://github.com/utensils/mold) — README, MIT license and the [v0.37.0 release](https://github.com/utensils/mold/releases/tag/v0.37.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[ComfyUI](/power-local-llm/comfyui-review) — a node-based interface for local image generation.",
          "[Stable Diffusion WebUI Forge](/power-local-llm/stable-diffusion-forge-review) — an optimized Stable Diffusion WebUI fork.",
          "[DiffusionBee](/power-local-llm/diffusionbee-review) — a one-click Mac app for local Stable Diffusion.",
          "[Draw Things](/power-local-llm/draw-things-review) — on-device image generation for Mac and iPhone.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Mold Review: Free Local Image and Video Generator",
      description: "Mold review: a free MIT-licensed image and video generator that runs on your own NVIDIA or Apple Silicon GPU, with a CLI, desktop apps and an API. Hardware limits, privacy and what is unverified.",
      url: "https://www.promptquorum.com/power-local-llm/mold-review",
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
        audienceType: "Creators and developers evaluating local image and video generation on their own GPU"
      },
      about: [
        {
          "@type": "Thing",
          name: "Mold"
        },
        {
          "@type": "Thing",
          name: "Local image generation"
        },
        {
          "@type": "Thing",
          name: "Local video generation"
        },
        {
          "@type": "Thing",
          name: "Apple Silicon and NVIDIA CUDA"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mold-review"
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
          name: "Mold Review",
          item: "https://www.promptquorum.com/power-local-llm/mold-review"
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
    theme: "Image & Video Generation",
    title: "Mold Review: Lokaler Bild- und Videogenerator, gratis",
    seoTitle: "Mold Review: Lokaler Bild- und Videogenerator, gratis",
    intro: "[Mold](https://utensils.io/mold/) ist ein kostenloser, in Rust geschriebener Bild- und Videogenerator unter MIT-Lizenz, der auf Ihrer eigenen NVIDIA- oder Apple-Silicon-GPU läuft und mit Kommandozeile, Desktop-Apps, Web-Studio und API kommt. Version 0.37.0 erschien am 31. Oktober 2026.",
    metaDescription: "Mold ist ein freier Open-Source-Generator für Bilder und Videos, der auf Ihrer eigenen NVIDIA-CUDA- oder Apple-Silicon-GPU läuft.",
    twitterDescription: "Mold ist ein freier Open-Source-Generator für Bilder und Videos, der auf Ihrer eigenen NVIDIA-CUDA- oder Apple-Silicon-GPU läuft.",
    audience: "Kreative und Entwickler, die wissen möchten, was Mold braucht, was es kostet, wie die lokale Erzeugung und der Umgang mit Daten funktionieren und welche Aussagen die Quellen offenlassen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Mold Rezension",
    targetKeywords: [
      "mold rezension",
      "mold lokaler bildgenerator",
      "mold flux lokal",
      "mold utensils",
      "mold vs comfyui",
      "lokale bild- und videogenerierung rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold (Version 0.37.0) ist ein kostenloser, quelloffener Bild- und Videogenerator, der auf Ihrer eigenen NVIDIA-CUDA- oder Apple-Silicon-GPU läuft.** Modelle werden beim ersten Gebrauch geladen, und Kommandozeile, Desktop-Apps, Web-Studio und API teilen sich eine Engine.",
    quickAnswerTop: {
      de: {
        question: "Was brauche ich, um Mold zu nutzen?",
        answer: "Für lokale Erzeugung eine NVIDIA-GPU mit CUDA oder einen Apple-Silicon-Mac. Ohne beides kann Mold einen anderen Rechner mit GPU ansteuern. Der Videospeicherbedarf hängt vom Modell ab und beginnt laut Modellseite bei etwa 5 GB für die kleinste FLUX.2-Variante.",
        bullets: [
          "Mac: Mold Studio braucht Apple Silicon und macOS 26 oder neuer; Mold Desktop läuft ab macOS 12.",
          "Windows: Der veröffentlichte Installer arbeitet laut README nur mit CPU und Remote-Hosts.",
          "Linux: Ein Installationsskript wählt einen CUDA-Build oder, ohne sichtbare NVIDIA-GPU, einen GPU-freien Build.",
          "Kosten: kostenlos, MIT-Lizenz; jedes Modell behält seine eigene Lizenz."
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
        label: "Bevor Sie Mold installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Mold?",
        anchor: "what-is-mold"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Einrichtung",
        anchor: "setup"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "model-by-vram"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "So nutzen Sie es",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Netzwerknutzung",
        anchor: "privacy"
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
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
            text: "Mold ist ein Programm, das Bilder, Videos und 3D-Netze auf Ihrer eigenen Grafikkarte erzeugt, mit Kommandozeile, Desktop-Apps und Webseite."
          },
          {
            type: "plain-terms",
            text: "Sie installieren es, wählen ein Modell, das in Ihren Videospeicher passt, und es lädt das Modell bei der ersten Nutzung; laut Entwickler betreibt es weder einen Kontodienst noch Analysen."
          }
        ],
        items: [
          "Pflege: Version 0.37.0 erschien am 31. Oktober 2026; das Repository stammt vom 12. März 2026.",
          "Lizenz: MIT für den Code; Modellgewichte behalten ihre eigenen Lizenzen, Qwen Image 2.1 ist zum Beispiel nichtkommerziell.",
          "Hardware: NVIDIA CUDA oder Apple-Silicon-Metal für die lokale Erzeugung; andere Rechner können als Remote-Hosts dienen.",
          "Oberflächen: Kommandozeile, Desktop-Apps, Web-Studio, REST- und SSE-API, Discord-Bot und Handy-Begleiter."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Mold nicht selbst getestet; diese Rezension beruht auf veröffentlichten Quellen. Angaben zu Tempo, Qualität und Hardware stammen vom Anbieter."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Mold installieren",
        content: "**Mold erzeugt nur mit NVIDIA CUDA oder Apple Silicon lokal, und der veröffentlichte Windows-Installer tut das nicht.**",
        items: [
          "Hardware: Laut [README](https://github.com/utensils/mold) braucht die lokale Erzeugung einen CUDA-Build oder Metal unter macOS; der veröffentlichte Windows-Build arbeitet nur mit CPU und Remote-Hosts, und das Linux-Desktop-Archiv ist GPU-frei und steuert Remote-Rechner an. Die [Modellseite](https://utensils.io/mold/models/) nennt im Standardmodus etwa 5 GB Videospeicher für FLUX.2 Klein Q4, etwa 10 GB für FLUX.1 Dev Q4 und etwa 26 GB für FLUX.1 Dev BF16.",
          "Mac und Handys: Mold Studio braucht Apple Silicon und macOS 26 oder neuer, Mold Desktop macOS 12 oder neuer, die iPhone-Apps kommen über TestFlight, und die Android-App ist eine APK. Der Windows-Installer ist selbst signiert, und das README verlangt, sein Zertifikat zuvor zu prüfen und ihm zu vertrauen.",
          "Lizenzen: Der Code steht unter MIT, die Modellgewichte behalten aber ihre eigenen Lizenzen. Qwen Image 2.1 steht laut README unter einer nichtkommerziellen Forschungslizenz, und die InsightFace-Identitätsgewichte sind auf nichtkommerzielle Forschung beschränkt. Prüfen Sie vor kommerzieller Nutzung jede Modellseite; dies ist keine Rechtsberatung.",
          "Gesichter und Abbilder: Das README nennt Identitätsfotos und Lip Dub unter den Funktionen. Bilder, Videos oder Audio echter Personen zu erzeugen, kann deren Einwilligung erfordern und an Ihrem Wohnort reguliert sein; dies ist keine Rechtsberatung.",
          "Alternativen: [ComfyUI](/de/power-local-llm/comfyui-review), [Stable Diffusion WebUI Forge](/de/power-local-llm/stable-diffusion-forge-review), [DiffusionBee](/de/power-local-llm/diffusionbee-review) oder [Draw Things](/de/power-local-llm/draw-things-review) für lokale Bilderzeugung mit anderer Oberfläche."
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "Was ist Mold?",
        content: [
          "**Mold ist eine in Rust geschriebene Engine für lokale Bild- und Videoerzeugung, mit Kommandozeile, Desktop-Apps, Web-Studio, Handy-Begleitern, Discord-Bot und API auf derselben Engine.** Laut README unterstützt es FLUX.1, FLUX.2, Stable Diffusion, Z-Image, Qwen-Image, LTX Video, Wan und Hunyuan3D, und Modelle werden bei der ersten Nutzung automatisch geladen.",
          "Der Code liegt unter [utensils/mold](https://github.com/utensils/mold) unter MIT-Lizenz. Das README nennt Kernbeitragende, die Website und die Datenschutzseite nennen aber kein Unternehmen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Mold ist ein kostenloser Download für Mac, Windows und Linux, mit einem Einzeiler-Installationsskript für die Kommandozeile.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Mac, Apple Silicon (macOS 26+)",
            "So erhalten Sie es": "[Mold Studio für Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg), laut README signiert und notarisiert"
          },
          {
            Option: "Mac (macOS 12+)",
            "So erhalten Sie es": "[Mold Desktop für Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            Option: "Windows (x86_64)",
            "So erhalten Sie es": "[Mold für Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe), selbst signiert, nur CPU und Remote-Hosts"
          },
          {
            Option: "Linux",
            "So erhalten Sie es": "[GPU-freies Desktop-Archiv](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz) für Remote-GPU-Rechner"
          },
          {
            Option: "Kommandozeile",
            "So erhalten Sie es": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh) wählt einen passenden Build und prüft dessen Prüfsumme"
          },
          {
            Option: "iPhone, iPad, Android",
            "So erhalten Sie es": "iOS-Apps über TestFlight; [Android-APK](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            Option: "Preis",
            "So erhalten Sie es": "Kostenlos (MIT); Modelllizenzen variieren"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "Geprüfte Version: 0.37.0, veröffentlicht am 31. Oktober 2026 laut [GitHub-Release](https://github.com/utensils/mold/releases/tag/v0.37.0); das ist zum Prüfzeitpunkt das jüngste Update des Projekts."
      },
      setup: {
        id: "setup",
        title: "Einrichtung",
        content: [
          "**Die Kommandozeile installieren Sie unter Linux und macOS mit einem Skript.** Die Schritte stammen aus dem README."
        ],
        numberedItems: [
          "`curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh` ausführen; wer mag, liest das Skript vorher.",
          "Mit `mold run \"Ihr Prompt\"` generieren; das Modell wird beim ersten Mal geladen.",
          "Mit `mold serve` den Server starten.",
          "Für eine GPU auf einem anderen Rechner mit `mold host invite` und `mold host add` koppeln."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Lokale Erzeugung braucht eine NVIDIA-CUDA-GPU oder einen Apple-Silicon-Mac; der Videospeicherbedarf hängt vom Modell ab.**"
        ],
        columns: [
          "Punkt",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Punkt: "GPU",
            "Was die Quellen sagen": "NVIDIA CUDA (Archive je GPU-Generation) oder Apple-Silicon-Metal"
          },
          {
            Punkt: "Videospeicher",
            "Was die Quellen sagen": "Etwa 5 GB (FLUX.2 Klein Q4) bis etwa 26 GB (FLUX.1 Dev BF16), Standardmodus"
          },
          {
            Punkt: "Mac-Apps",
            "Was die Quellen sagen": "Mold Studio: Apple Silicon, macOS 26+; Mold Desktop: macOS 12+"
          },
          {
            Punkt: "Windows",
            "Was die Quellen sagen": "Veröffentlichter Installer: nur CPU und Remote-Hosts; CUDA braucht ein Build-Rezept"
          },
          {
            Punkt: "Remote-Hosts",
            "Was die Quellen sagen": "Andere Rechner über LAN, Tailscale oder RunPod; die automatische Cloud-Bereitstellung erzeugt einen kostenpflichtigen Host"
          },
          {
            Punkt: "Modelle",
            "Was die Quellen sagen": "Bei der ersten Nutzung aus Katalogen wie Hugging Face oder Civitai geladen; Größen variieren"
          },
          {
            Punkt: "ffmpeg",
            "Was die Quellen sagen": "Auf dem Host nötig für das bildweise Video-Upscaling bei Installationen aus Rohdateien"
          }
        ],
        note: "Quellen: README und Modellseite, gelesen am 25. Dezember 2026."
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "Hardwareanforderungen",
        items: [
          "Etwa 4 bis 6 GB Videospeicher: FLUX.2 Klein Q4 oder Stable Diffusion 1.5.",
          "Etwa 8 bis 10 GB: FLUX.1 Dev oder Schnell in Q4 oder Z-Image Turbo Q4.",
          "Etwa 12 bis 16 GB: höhere Quantisierungen wie Q6 oder Q8 oder Qwen-Image Q4.",
          "Volle BF16-Gewichte brauchen mehr: rund 26 GB für FLUX.1 Dev im Standardmodus."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen nennen die Seiten und das Repository des Anbieters.**"
        ],
        items: [
          "**Bilder.** Text-zu-Bild, Bildbearbeitung, Inpainting, ControlNet, LoRA, Referenzbilder, transparente Hintergründe, Prompt-Erweiterung und Hochskalierung.",
          "**Video und Audio.** Text-zu-Video und Bild-zu-Video mit LTX Video, Wan und MiniMax H3, Sequenzen, Clip-Fortsetzung und MP4-Ausgabe mit erzeugtem Ton.",
          "**3D.** Einzelbild- und Mehrfachansicht-zu-Netz mit Hunyuan3D, gespeichert als binäres glTF und exportierbar als OBJ, STL oder PLY.",
          "**Mehrere Rechner.** Lokale, LAN-, Tailscale- und RunPod-Hosts mit einer gemeinsamen Bibliothek und einer Auftragswarteschlange.",
          "**Oberflächen.** Kommandozeile, Desktop-Apps, Web-Studio, REST- und SSE-API, Discord-Bot sowie iPhone- und Android-Begleiter."
        ]
      },
      usage: {
        id: "usage",
        title: "So nutzen Sie es",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` erzeugt ein Bild mit festem Seed.",
          "Mit `--image` und einer Ausgangsdatei bearbeiten Sie ein vorhandenes Bild.",
          "LTX-Video-Modelle machen aus Prompt oder Bild ein Video; Hunyuan3D-Modelle erzeugen Meshes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "Speicher voll: `--offload` nutzen, kleinere Quantisierung wie `:q4` wählen, Breite und Höhe senken und `--eager` vermeiden.",
          "Koppeln scheitert mit Fehler 426: mit `mold host invite` und `mold host add` neu koppeln.",
          "Ein zugangsbeschränktes Hugging-Face-Modell lädt nicht: `HF_TOKEN` setzen.",
          "Windows blockiert den selbstsignierten Installer: zuerst das Zertifikat aus dem Release prüfen und als vertrauenswürdig einstufen.",
          "Video-Upscaling scheitert bei reiner Binärinstallation: ffmpeg und ffprobe fehlen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Netzwerknutzung",
        content: [
          "**Laut Datenschutzseite, gültig ab dem 11. Oktober 2026, betreibt das Mold-Projekt für diese Apps weder einen zentralen Kontodienst noch einen gehosteten Erzeugungsdienst, ein Werbenetzwerk oder einen Analysedienst.** Die Website lädt keine Analyse-Skripte von Drittanbietern; frühere Dokumentationsversionen luden laut Seite Google Analytics, das entfernt wurde.",
          "Die Apps verbinden sich direkt mit Servern, die Sie hinzufügen, und Prompts, Einstellungen und Bilder gehen an diese Server. Ein Mold-Server kann beim Durchsuchen oder Laden von Modellen Hugging Face und Civitai kontaktieren, und Apple wickelt TestFlight ab, laut derselben Seite."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Entwicklers. Der Quellcode ist unter MIT-Lizenz öffentlich. Die Seite nennt kein Unternehmen, keine Adresse und kein Land."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Mac-Besitzer mit Apple Silicon,** die eine native App wollen, die Bilder und Videos auf dem Gerät erzeugt.",
          "**Menschen mit einer NVIDIA-GPU,** die ein Kommandozeilenwerkzeug, eine API und eine Bibliothek für mehrere Modelle wollen.",
          "**Nutzer mit einem freien GPU-Rechner,** den sie von Laptop, Handy oder Discord aus ansteuern wollen."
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
            App: "[ComfyUI](/de/power-local-llm/comfyui-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Knotenbasierte Oberfläche zum Bauen von Bild-Workflows"
          },
          {
            App: "[Stable Diffusion WebUI Forge](/de/power-local-llm/stable-diffusion-forge-review)",
            Plattformen: "Linux, macOS, Windows",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Optimierter Stable-Diffusion-WebUI-Fork mit geringerem Ressourcenbedarf"
          },
          {
            App: "[DiffusionBee](/de/power-local-llm/diffusionbee-review)",
            Plattformen: "macOS",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Mac-App mit Ein-Klick-Installation für lokales Stable Diffusion"
          },
          {
            App: "[Draw Things](/de/power-local-llm/draw-things-review)",
            Plattformen: "macOS, iOS",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wichtigster Unterschied": "Bilderzeugung auf dem Gerät mit optionaler kostenpflichtiger Cloud-Rechenleistung"
          }
        ],
        note: "Prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite der App, bevor Sie sich entscheiden."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert Mold unter Windows?",
            a: "Laut README ist der veröffentlichte Windows-Installer ein selbst signierter Build nur für CPU und Remote-Hosts, und lokale CUDA-Erzeugung braucht ein Build-Rezept aus dem Desktop-Leitfaden. Er kann einen GPU-Rechner an anderer Stelle ansteuern."
          },
          {
            q: "Braucht Mold eine GPU?",
            a: "Lokale Erzeugung braucht laut README NVIDIA CUDA oder Apple-Silicon-Metal. Ein GPU-freier Kommandozeilen- und Desktop-Build kann Aufträge stattdessen an einen Remote-GPU-Host senden."
          },
          {
            q: "Sendet Mold meine Prompts irgendwohin?",
            a: "Laut Datenschutzseite senden die Apps Prompts an die Server, die Sie hinzufügen, und das Projekt erhält diesen Datenverkehr nicht. Ein Server kann Hugging Face oder Civitai kontaktieren, um Modelle zu durchsuchen oder zu laden."
          },
          {
            q: "Ist Mold für kommerzielle Nutzung kostenlos?",
            a: "Der Code steht unter MIT, aber jedes Modell behält seine eigene Lizenz; das README nennt Qwen Image 2.1 nichtkommerziell und beschränkt InsightFace-Identitätsgewichte auf nichtkommerzielle Forschung. Prüfen Sie jede Modellseite."
          },
          {
            q: "Was ist die aktuelle Version von Mold?",
            a: "Das neueste Release auf GitHub ist [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0), veröffentlicht am 31. Oktober 2026. Geprüft am 25. Dezember 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Mold ist eine kostenlose Engine unter MIT-Lizenz, die Bilder, Videos und 3D-Netze auf Ihrer eigenen NVIDIA- oder Apple-Silicon-GPU erzeugt, mit Kommandozeile, Desktop-Apps, Web-Studio und API. Die Datenschutzseite ist konkret. Dagegen braucht die lokale Erzeugung CUDA oder Metal, der veröffentlichte Windows-Installer arbeitet nur mit Remote-Hosts, die Mac-Studio-App braucht macOS 26, die Modelllizenzen unterscheiden sich und manche sind nichtkommerziell, der Entwickler bleibt ungenannt, und jede Aussage zu Tempo, Qualität und Datenschutz stammt von ihm selbst. Es eignet sich für Menschen mit unterstützter GPU, die diese Grenzen akzeptieren; wer einen anderen Weg sucht, kann [ComfyUI](/de/power-local-llm/comfyui-review) oder [Stable Diffusion WebUI Forge](/de/power-local-llm/stable-diffusion-forge-review) vergleichen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Mold-Website](https://utensils.io/mold/) und [Modellseite](https://utensils.io/mold/models/) — Produktbeschreibung, Modelle und Videospeicher-Leitfaden, geprüft am 25. Dezember 2026.",
          "[Mold-Datenschutzseite](https://utensils.io/mold/privacy) — Datenverarbeitung, gültig ab dem 11. Oktober 2026.",
          "[Mold auf GitHub](https://github.com/utensils/mold) — README, MIT-Lizenz und das [Release v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[ComfyUI](/de/power-local-llm/comfyui-review) — eine knotenbasierte Oberfläche für lokale Bilderzeugung.",
          "[Stable Diffusion WebUI Forge](/de/power-local-llm/stable-diffusion-forge-review) — ein optimierter Stable-Diffusion-WebUI-Fork.",
          "[DiffusionBee](/de/power-local-llm/diffusionbee-review) — eine Mac-App mit Ein-Klick-Installation für lokales Stable Diffusion.",
          "[Draw Things](/de/power-local-llm/draw-things-review) — Bilderzeugung auf dem Gerät für Mac und iPhone.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Image & Video Generation",
    title: "Mold : générateur local d’images et de vidéos gratuit",
    seoTitle: "Mold : générateur local d’images et de vidéos gratuit",
    intro: "[Mold](https://utensils.io/mold/) est un générateur d’images et de vidéos gratuit, sous licence MIT et écrit en Rust, qui tourne sur votre propre GPU NVIDIA ou Apple Silicon et propose une ligne de commande, des applis de bureau, un studio web et une API. La version 0.37.0 est sortie le 31 octobre 2026.",
    metaDescription: "Mold est un générateur d’images et de vidéos gratuit et open source qui tourne sur votre GPU NVIDIA CUDA ou Apple Silicon.",
    twitterDescription: "Mold est un générateur d’images et de vidéos gratuit et open source qui tourne sur votre GPU NVIDIA CUDA ou Apple Silicon.",
    audience: "Créateurs et développeurs qui veulent savoir ce que demande Mold, ce qu’il coûte, comment fonctionnent sa génération locale et le traitement des données, et ce que les sources laissent non confirmé.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Mold",
    targetKeywords: [
      "avis mold",
      "mold générateur d’images local",
      "mold flux local",
      "mold utensils",
      "mold vs comfyui",
      "génération locale d’images et de vidéos rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold (version 0.37.0) est un générateur d’images et de vidéos gratuit et open source qui tourne sur votre propre GPU NVIDIA CUDA ou Apple Silicon.** Les modèles se téléchargent à la première utilisation, et la ligne de commande, les applis de bureau, le studio web et l’API partagent un moteur.",
    quickAnswerTop: {
      fr: {
        question: "De quoi ai-je besoin pour utiliser Mold ?",
        answer: "D’un GPU NVIDIA avec CUDA ou d’un Mac Apple Silicon pour la génération locale. À défaut, Mold peut piloter une autre machine équipée d’un GPU. Les besoins en mémoire vidéo dépendent du modèle et partent d’environ 5 Go pour la plus petite variante FLUX.2, selon la page des modèles.",
        bullets: [
          "Mac : Mold Studio exige Apple Silicon et macOS 26 ou plus récent ; Mold Desktop tourne dès macOS 12.",
          "Windows : selon le README, l’installeur publié ne fonctionne qu’avec le processeur et des hôtes distants.",
          "Linux : un script d’installation choisit une version CUDA, ou une version sans GPU si aucun GPU NVIDIA n’est visible.",
          "Coût : gratuit, licence MIT ; chaque modèle garde sa propre licence."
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
        label: "Avant d’installer Mold",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Mold ?",
        anchor: "what-is-mold"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration",
        anchor: "setup"
      },
      {
        label: "Ce qu’il vous faut",
        anchor: "requirements"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "model-by-vram"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Comment l’utiliser",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et usage du réseau",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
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
            text: "Mold est un programme qui génère des images, des vidéos et des maillages 3D sur votre propre carte graphique, avec une ligne de commande, des applis de bureau et une page web."
          },
          {
            type: "plain-terms",
            text: "Vous l’installez, choisissez un modèle adapté à votre mémoire vidéo et il télécharge le modèle à la première utilisation ; selon l’éditeur, il n’exploite ni service de comptes ni analyse."
          }
        ],
        items: [
          "Maintenance : la version 0.37.0 est sortie le 31 octobre 2026 ; le dépôt date du 12 mars 2026.",
          "Licence : MIT pour le code ; les poids des modèles gardent leur propre licence, Qwen Image 2.1 est par exemple non commercial.",
          "Matériel : NVIDIA CUDA ou Apple Silicon Metal pour la génération locale ; d’autres machines peuvent servir d’hôtes distants.",
          "Interfaces : ligne de commande, applis de bureau, studio web, API REST et SSE, bot Discord et compagnons mobiles."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Mold en pratique ; cet article repose sur des sources publiées. Les chiffres de vitesse, de qualité et de matériel viennent de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Mold",
        content: "**Mold ne génère en local que sur NVIDIA CUDA ou Apple Silicon, et l’installeur Windows publié ne le fait pas.**",
        items: [
          "Matériel : d’après le [README](https://github.com/utensils/mold), la génération locale exige une version CUDA ou Metal sous macOS ; la version Windows publiée ne fonctionne qu’avec le processeur et des hôtes distants, et l’archive de bureau Linux est sans GPU et pilote des machines distantes. La [page des modèles](https://utensils.io/mold/models/) indique, en mode par défaut, environ 5 Go de mémoire vidéo pour FLUX.2 Klein Q4, environ 10 Go pour FLUX.1 Dev Q4 et environ 26 Go pour FLUX.1 Dev BF16.",
          "Mac et téléphones : Mold Studio exige Apple Silicon et macOS 26 ou plus récent, Mold Desktop macOS 12 ou plus récent, les applis iPhone passent par TestFlight et l’appli Android est un APK. L’installeur Windows est auto-signé, et le README demande de vérifier puis d’approuver son certificat au préalable.",
          "Licences : le code est sous MIT, mais les poids des modèles gardent leur propre licence. Selon le README, Qwen Image 2.1 relève d’une licence de recherche non commerciale et les poids d’identité InsightFace sont limités à la recherche non commerciale. Consultez chaque page de modèle avant un usage commercial ; ceci ne constitue pas un conseil juridique.",
          "Visages et ressemblances : le README cite les photos d’identité et le lip dub parmi les fonctions. Produire des images, des vidéos ou de l’audio de personnes réelles peut exiger leur consentement et être encadré là où vous vivez ; ceci ne constitue pas un conseil juridique.",
          "Alternatives : [ComfyUI](/fr/power-local-llm/comfyui-review), [Stable Diffusion WebUI Forge](/fr/power-local-llm/stable-diffusion-forge-review), [DiffusionBee](/fr/power-local-llm/diffusionbee-review) ou [Draw Things](/fr/power-local-llm/draw-things-review) pour la génération d’images locale avec une autre interface."
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "Qu’est-ce que Mold ?",
        content: [
          "**Mold est un moteur de génération locale d’images et de vidéos écrit en Rust, avec ligne de commande, applis de bureau, studio web, compagnons mobiles, bot Discord et API sur le même moteur.** Selon le README, il prend en charge FLUX.1, FLUX.2, Stable Diffusion, Z-Image, Qwen-Image, LTX Video, Wan et Hunyuan3D, et les modèles se téléchargent automatiquement à la première utilisation.",
          "Le code est publié sur [utensils/mold](https://github.com/utensils/mold) sous licence MIT. Le README cite des contributeurs principaux, mais le site et la page de confidentialité ne nomment aucune société."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Mold se télécharge gratuitement pour Mac, Windows et Linux, avec un script d’installation en une ligne pour la ligne de commande.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Mac, Apple Silicon (macOS 26+)",
            "Comment l’obtenir": "[Mold Studio pour Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg), signé et notarisé selon le README"
          },
          {
            Option: "Mac (macOS 12+)",
            "Comment l’obtenir": "[Mold Desktop pour Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            Option: "Windows (x86_64)",
            "Comment l’obtenir": "[Mold pour Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe), auto-signé, processeur et hôtes distants seulement"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "[Archive de bureau sans GPU](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz) pour machines GPU distantes"
          },
          {
            Option: "Ligne de commande",
            "Comment l’obtenir": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh) choisit une version compatible et vérifie sa somme de contrôle"
          },
          {
            Option: "iPhone, iPad, Android",
            "Comment l’obtenir": "Applis iOS via TestFlight ; [APK Android](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit (MIT) ; les licences des modèles varient"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "Version examinée : 0.37.0, publiée le 31 octobre 2026 selon la [version GitHub](https://github.com/utensils/mold/releases/tag/v0.37.0), soit la dernière mise à jour du projet au moment de la vérification."
      },
      setup: {
        id: "setup",
        title: "Configuration",
        content: [
          "**La ligne de commande s’installe avec un script sous Linux et macOS.** Voici les étapes du README."
        ],
        numberedItems: [
          "Lancez `curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh` ; vous pouvez lire le script avant.",
          "Générez avec `mold run \"votre prompt\"` ; le modèle se télécharge à la première utilisation.",
          "Lancez `mold serve` pour démarrer le serveur.",
          "Pour utiliser le GPU d’une autre machine, appairez avec `mold host invite` et `mold host add`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Ce qu’il vous faut",
        content: [
          "**La génération locale exige un GPU NVIDIA CUDA ou un Mac Apple Silicon ; les besoins en mémoire vidéo dépendent du modèle.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "GPU",
            "Ce que disent les sources": "NVIDIA CUDA (archives par génération de GPU) ou Apple Silicon Metal"
          },
          {
            "Élément": "Mémoire vidéo",
            "Ce que disent les sources": "D’environ 5 Go (FLUX.2 Klein Q4) à environ 26 Go (FLUX.1 Dev BF16), mode par défaut"
          },
          {
            "Élément": "Applis Mac",
            "Ce que disent les sources": "Mold Studio : Apple Silicon, macOS 26+ ; Mold Desktop : macOS 12+"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Installeur publié : processeur et hôtes distants seulement ; CUDA exige une recette de compilation"
          },
          {
            "Élément": "Hôtes distants",
            "Ce que disent les sources": "Autres machines via LAN, Tailscale ou RunPod ; l’approvisionnement cloud automatique crée un hôte payant"
          },
          {
            "Élément": "Modèles",
            "Ce que disent les sources": "Téléchargés à la première utilisation depuis des catalogues comme Hugging Face ou Civitai ; tailles variables"
          },
          {
            "Élément": "ffmpeg",
            "Ce que disent les sources": "Requis sur l’hôte pour l’upscaling vidéo image par image avec les installations à partir de binaires bruts"
          }
        ],
        note: "Sources : le README et la page des modèles, lus le 25 décembre 2026."
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "Configuration matérielle requise",
        items: [
          "Environ 4 à 6 Go de mémoire vidéo : FLUX.2 Klein Q4 ou Stable Diffusion 1.5.",
          "Environ 8 à 10 Go : FLUX.1 Dev ou Schnell en Q4, ou Z-Image Turbo Q4.",
          "Environ 12 à 16 Go : quantifications plus élevées (Q6, Q8) ou Qwen-Image Q4.",
          "Les poids BF16 complets demandent plus : environ 26 Go pour FLUX.1 Dev en mode par défaut."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Les pages et le dépôt de l’éditeur listent ces fonctions.**"
        ],
        items: [
          "**Images.** Texte vers image, retouche d’image, inpainting, ControlNet, LoRA, images de référence, fonds transparents, extension de prompt et upscaling.",
          "**Vidéo et audio.** Texte vers vidéo et image vers vidéo avec LTX Video, Wan et MiniMax H3, séquences, prolongation de clip et sortie MP4 avec audio généré.",
          "**3D.** Maillage à partir d’une image ou de plusieurs vues avec Hunyuan3D, enregistré en glTF binaire et exportable en OBJ, STL ou PLY.",
          "**Plusieurs machines.** Hôtes locaux, LAN, Tailscale et RunPod avec une bibliothèque commune et une file de tâches.",
          "**Interfaces.** Ligne de commande, applis de bureau, studio web, API REST et SSE, bot Discord et compagnons iPhone et Android."
        ]
      },
      usage: {
        id: "usage",
        title: "Comment l’utiliser",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` crée une image avec une graine fixe.",
          "Ajoutez `--image` avec un fichier source pour retoucher une image existante.",
          "Les modèles LTX Video transforment un prompt ou une image en vidéo ; Hunyuan3D produit des maillages."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Mémoire insuffisante : ajoutez `--offload`, prenez une quantification plus petite (`:q4`), réduisez largeur et hauteur et évitez `--eager`.",
          "L’appairage échoue avec l’erreur 426 : recommencez avec `mold host invite` et `mold host add`.",
          "Un modèle Hugging Face à accès restreint ne se télécharge pas : définissez `HF_TOKEN`.",
          "Windows bloque l’installateur autosigné : vérifiez et approuvez d’abord le certificat de la version.",
          "L’agrandissement vidéo échoue avec un binaire seul : ffmpeg et ffprobe manquent."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et usage du réseau",
        content: [
          "**La page de confidentialité, en vigueur depuis le 11 octobre 2026, affirme que le projet Mold n’exploite pour ces applis ni service de comptes central, ni service de génération hébergé, ni régie publicitaire, ni service d’analyse.** Le site ne charge aucun script d’analyse tiers ; selon la page, d’anciennes versions de la documentation chargeaient Google Analytics, supprimé depuis.",
          "Les applis se connectent directement aux serveurs que vous ajoutez, et prompts, réglages et images vont à ces serveurs. Un serveur Mold peut contacter Hugging Face et Civitai pour parcourir ou télécharger des modèles, et Apple gère TestFlight, selon la même page."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur. Le code source est public sous licence MIT. La page ne nomme ni société, ni adresse, ni pays."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les possesseurs de Mac Apple Silicon** qui veulent une appli native générant images et vidéos sur la machine.",
          "**Les personnes disposant d’un GPU NVIDIA** qui veulent un outil en ligne de commande, une API et une bibliothèque pour plusieurs modèles.",
          "**Les utilisateurs d’une machine GPU disponible** qu’ils veulent piloter depuis un portable, un téléphone ou Discord."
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
            Application: "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Interface à nœuds pour construire des flux de travail d’images"
          },
          {
            Application: "[Stable Diffusion WebUI Forge](/fr/power-local-llm/stable-diffusion-forge-review)",
            Plateformes: "Linux, macOS, Windows",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Fork optimisé de Stable Diffusion WebUI, plus économe en ressources"
          },
          {
            Application: "[DiffusionBee](/fr/power-local-llm/diffusionbee-review)",
            Plateformes: "macOS",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Appli Mac en un clic pour Stable Diffusion local"
          },
          {
            Application: "[Draw Things](/fr/power-local-llm/draw-things-review)",
            Plateformes: "macOS, iOS",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Génération d’images sur l’appareil avec calcul cloud payant en option"
          }
        ],
        note: "Comparez prix, licence et plateformes sur la page de chaque appli avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Mold fonctionne-t-il sous Windows ?",
            a: "Selon le README, l’installeur Windows publié est une version auto-signée pour le processeur et les hôtes distants seulement, et la génération locale CUDA exige une recette de compilation du guide de bureau. Il peut piloter une machine GPU ailleurs."
          },
          {
            q: "Mold exige-t-il un GPU ?",
            a: "Selon le README, la génération locale exige NVIDIA CUDA ou Apple Silicon Metal. Une version sans GPU, en ligne de commande et de bureau, peut envoyer les tâches à un hôte GPU distant."
          },
          {
            q: "Mold envoie-t-il mes prompts quelque part ?",
            a: "Selon la page de confidentialité, les applis envoient les prompts aux serveurs que vous ajoutez et le projet ne reçoit pas ce trafic. Un serveur peut contacter Hugging Face ou Civitai pour parcourir ou télécharger des modèles."
          },
          {
            q: "Mold est-il gratuit pour un usage commercial ?",
            a: "Le code est sous MIT, mais chaque modèle garde sa propre licence ; le README qualifie Qwen Image 2.1 de non commercial et limite les poids d’identité InsightFace à la recherche non commerciale. Consultez chaque page de modèle."
          },
          {
            q: "Quelle est la dernière version de Mold ?",
            a: "La dernière version sur GitHub est la [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0), publiée le 31 octobre 2026. Vérifié le 25 décembre 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Mold est un moteur gratuit sous licence MIT qui génère images, vidéos et maillages 3D sur votre propre GPU NVIDIA ou Apple Silicon, avec ligne de commande, applis de bureau, studio web et API. Sa page de confidentialité est précise. En contrepartie, la génération locale exige CUDA ou Metal, l’installeur Windows publié ne sert que des hôtes distants, l’appli Mac Studio exige macOS 26, les licences des modèles diffèrent et certaines sont non commerciales, l’éditeur n’est pas nommé, et chaque affirmation sur la vitesse, la qualité et la confidentialité vient de lui. Il convient à ceux qui ont un GPU compatible et acceptent ces limites ; ceux qui cherchent une autre voie peuvent comparer [ComfyUI](/fr/power-local-llm/comfyui-review) ou [Stable Diffusion WebUI Forge](/fr/power-local-llm/stable-diffusion-forge-review)."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Mold](https://utensils.io/mold/) et [page des modèles](https://utensils.io/mold/models/) — description du produit, modèles et guide de mémoire vidéo, vérifiés le 25 décembre 2026.",
          "[Page de confidentialité de Mold](https://utensils.io/mold/privacy) — traitement des données, en vigueur depuis le 11 octobre 2026.",
          "[Mold sur GitHub](https://github.com/utensils/mold) — README, licence MIT et [version v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[ComfyUI](/fr/power-local-llm/comfyui-review) — une interface à nœuds pour la génération d’images locale.",
          "[Stable Diffusion WebUI Forge](/fr/power-local-llm/stable-diffusion-forge-review) — un fork optimisé de Stable Diffusion WebUI.",
          "[DiffusionBee](/fr/power-local-llm/diffusionbee-review) — une appli Mac en un clic pour Stable Diffusion local.",
          "[Draw Things](/fr/power-local-llm/draw-things-review) — génération d’images sur l’appareil pour Mac et iPhone.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    theme: "Image & Video Generation",
    title: "Mold: generador local de imágenes y vídeo, gratis",
    seoTitle: "Mold: generador local de imágenes y vídeo, gratis",
    intro: "[Mold](https://utensils.io/mold/) es un generador de imágenes y vídeo gratuito, con licencia MIT y escrito en Rust, que se ejecuta en tu propia GPU NVIDIA o Apple Silicon e incluye línea de comandos, apps de escritorio, un estudio web y una API. La versión 0.37.0 salió el 31 de octubre de 2026.",
    metaDescription: "Mold es un generador de imágenes y vídeo gratuito y de código abierto que funciona en tu GPU NVIDIA CUDA o Apple Silicon.",
    twitterDescription: "Mold es un generador de imágenes y vídeo gratuito y de código abierto que funciona en tu GPU NVIDIA CUDA o Apple Silicon.",
    audience: "Creadores y desarrolladores que quieren saber qué necesita Mold, cuánto cuesta, cómo funcionan su generación local y el tratamiento de datos, y qué afirmaciones dejan sin confirmar las fuentes.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Mold",
    targetKeywords: [
      "reseña mold",
      "mold generador de imágenes local",
      "mold flux local",
      "mold utensils",
      "mold vs comfyui",
      "generación local de imágenes y vídeo rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold (versión 0.37.0) es un generador de imágenes y vídeo gratuito y de código abierto que se ejecuta en tu propia GPU NVIDIA CUDA o Apple Silicon.** Los modelos se descargan al primer uso, y la línea de comandos, las apps de escritorio, el estudio web y la API comparten un motor.",
    quickAnswerTop: {
      es: {
        question: "¿Qué necesito para usar Mold?",
        answer: "Una GPU NVIDIA con CUDA o un Mac con Apple Silicon para generar en local. Sin ellos, Mold puede manejar otra máquina con GPU. La memoria de vídeo necesaria depende del modelo y parte de unos 5 GB para la variante FLUX.2 más pequeña, según la página de modelos.",
        bullets: [
          "Mac: Mold Studio exige Apple Silicon y macOS 26 o posterior; Mold Desktop funciona desde macOS 12.",
          "Windows: según el README, el instalador publicado solo funciona con CPU y hosts remotos.",
          "Linux: un script de instalación elige una versión con CUDA o, si no se ve ninguna GPU NVIDIA, una sin GPU.",
          "Coste: gratis, licencia MIT; cada modelo conserva su propia licencia."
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
        label: "Antes de instalar Mold",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Mold?",
        anchor: "what-is-mold"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Configuración",
        anchor: "setup"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Requisitos de hardware",
        anchor: "model-by-vram"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Cómo se usa",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y uso de la red",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "Mold es un programa que genera imágenes, vídeo y mallas 3D en tu propia tarjeta gráfica, con línea de comandos, apps de escritorio y una página web."
          },
          {
            type: "plain-terms",
            text: "Lo instalas, eliges un modelo que quepa en tu memoria de vídeo y descarga el modelo en el primer uso; según el desarrollador, no opera ningún servicio de cuentas ni analítica."
          }
        ],
        items: [
          "Mantenimiento: la versión 0.37.0 salió el 31 de octubre de 2026; el repositorio es del 12 de marzo de 2026.",
          "Licencia: MIT para el código; los pesos de los modelos conservan su propia licencia, por ejemplo Qwen Image 2.1 es no comercial.",
          "Hardware: NVIDIA CUDA o Apple Silicon Metal para generar en local; otras máquinas pueden actuar como hosts remotos.",
          "Interfaces: línea de comandos, apps de escritorio, estudio web, API REST y SSE, bot de Discord y apps compañeras para móvil."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Mold en la práctica; esta reseña se basa en fuentes publicadas. Las cifras de velocidad, calidad y hardware son del propio desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Mold",
        content: "**Mold solo genera en local con NVIDIA CUDA o Apple Silicon, y el instalador de Windows publicado no lo hace.**",
        items: [
          "Hardware: según el [README](https://github.com/utensils/mold), la generación local exige una compilación con CUDA o Metal en macOS; la versión de Windows publicada solo funciona con CPU y hosts remotos, y el archivo de escritorio para Linux no usa GPU y maneja máquinas remotas. La [página de modelos](https://utensils.io/mold/models/) indica, en el modo por defecto, unos 5 GB de memoria de vídeo para FLUX.2 Klein Q4, unos 10 GB para FLUX.1 Dev Q4 y unos 26 GB para FLUX.1 Dev BF16.",
          "Mac y móviles: Mold Studio exige Apple Silicon y macOS 26 o posterior, Mold Desktop macOS 12 o posterior, las apps de iPhone llegan por TestFlight y la app de Android es un APK. El instalador de Windows está autofirmado, y el README indica verificar y confiar antes en su certificado.",
          "Licencias: el código es MIT, pero los pesos de los modelos conservan su propia licencia. Según el README, Qwen Image 2.1 tiene una licencia de investigación no comercial y los pesos de identidad de InsightFace se limitan a la investigación no comercial. Revisa cada página de modelo antes de un uso comercial; esto no es asesoramiento legal.",
          "Rostros y parecidos: el README menciona fotos de identidad y lip dub entre las funciones. Crear imágenes, vídeo o audio de personas reales puede requerir su consentimiento y estar regulado donde vives; esto no es asesoramiento legal.",
          "Alternativas: [ComfyUI](/es/power-local-llm/comfyui-review), [Stable Diffusion WebUI Forge](/es/power-local-llm/stable-diffusion-forge-review), [DiffusionBee](/es/power-local-llm/diffusionbee-review) o [Draw Things](/es/power-local-llm/draw-things-review) para generar imágenes en local con otra interfaz."
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "¿Qué es Mold?",
        content: [
          "**Mold es un motor de generación local de imágenes y vídeo escrito en Rust, con línea de comandos, apps de escritorio, estudio web, apps compañeras para móvil, bot de Discord y API sobre el mismo motor.** Según el README, admite FLUX.1, FLUX.2, Stable Diffusion, Z-Image, Qwen-Image, LTX Video, Wan y Hunyuan3D, y los modelos se descargan solos en el primer uso.",
          "El código se publica en [utensils/mold](https://github.com/utensils/mold) con licencia MIT. El README cita a los colaboradores principales, pero el sitio y la página de privacidad no nombran ninguna empresa."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**Mold se descarga gratis para Mac, Windows y Linux, con un script de instalación de una línea para la línea de comandos.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Mac, Apple Silicon (macOS 26+)",
            "Cómo conseguirlo": "[Mold Studio para Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg), firmado y notarizado según el README"
          },
          {
            "Opción": "Mac (macOS 12+)",
            "Cómo conseguirlo": "[Mold Desktop para Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            "Opción": "Windows (x86_64)",
            "Cómo conseguirlo": "[Mold para Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe), autofirmado, solo CPU y hosts remotos"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "[Archivo de escritorio sin GPU](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz) para máquinas GPU remotas"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh) elige una versión compatible y verifica su suma de comprobación"
          },
          {
            "Opción": "iPhone, iPad, Android",
            "Cómo conseguirlo": "Apps de iOS por TestFlight; [APK de Android](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis (MIT); las licencias de los modelos varían"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "Versión revisada: 0.37.0, publicada el 31 de octubre de 2026 según la [versión de GitHub](https://github.com/utensils/mold/releases/tag/v0.37.0), que es la última actualización del proyecto en el momento de la comprobación."
      },
      setup: {
        id: "setup",
        title: "Configuración",
        content: [
          "**La línea de comandos se instala con un script en Linux y macOS.** Estos son los pasos del README."
        ],
        numberedItems: [
          "Ejecuta `curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh`; si quieres, lee antes el script.",
          "Genera con `mold run \"tu prompt\"`; el modelo se descarga la primera vez.",
          "Ejecuta `mold serve` para iniciar el servidor.",
          "Para usar la GPU de otro equipo, empareja con `mold host invite` y `mold host add`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**La generación local necesita una GPU NVIDIA CUDA o un Mac con Apple Silicon; la memoria de vídeo necesaria depende del modelo.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "GPU",
            "Qué dicen las fuentes": "NVIDIA CUDA (archivos por generación de GPU) o Apple Silicon Metal"
          },
          {
            Elemento: "Memoria de vídeo",
            "Qué dicen las fuentes": "De unos 5 GB (FLUX.2 Klein Q4) a unos 26 GB (FLUX.1 Dev BF16), modo por defecto"
          },
          {
            Elemento: "Apps de Mac",
            "Qué dicen las fuentes": "Mold Studio: Apple Silicon, macOS 26+; Mold Desktop: macOS 12+"
          },
          {
            Elemento: "Windows",
            "Qué dicen las fuentes": "Instalador publicado: solo CPU y hosts remotos; CUDA exige una receta de compilación"
          },
          {
            Elemento: "Hosts remotos",
            "Qué dicen las fuentes": "Otras máquinas por LAN, Tailscale o RunPod; el aprovisionamiento automático en la nube crea un host de pago"
          },
          {
            Elemento: "Modelos",
            "Qué dicen las fuentes": "Se descargan en el primer uso desde catálogos como Hugging Face o Civitai; los tamaños varían"
          },
          {
            Elemento: "ffmpeg",
            "Qué dicen las fuentes": "Necesario en el host para el reescalado de vídeo fotograma a fotograma en instalaciones con binarios sin empaquetar"
          }
        ],
        note: "Fuentes: el README y la página de modelos, consultados el 25 de diciembre de 2026."
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "Requisitos de hardware",
        items: [
          "Unos 4 a 6 GB de memoria de vídeo: FLUX.2 Klein Q4 o Stable Diffusion 1.5.",
          "Unos 8 a 10 GB: FLUX.1 Dev o Schnell en Q4, o Z-Image Turbo Q4.",
          "Unos 12 a 16 GB: cuantizaciones mayores como Q6 u Q8, o Qwen-Image Q4.",
          "Los pesos BF16 completos piden más: unos 26 GB para FLUX.1 Dev en el modo por defecto."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Las páginas y el repositorio del desarrollador enumeran estas funciones.**"
        ],
        items: [
          "**Imágenes.** Texto a imagen, edición de imágenes, inpainting, ControlNet, LoRA, imágenes de referencia, fondos transparentes, ampliación de prompts y reescalado.",
          "**Vídeo y audio.** Texto a vídeo e imagen a vídeo con LTX Video, Wan y MiniMax H3, secuencias, continuación de clips y salida MP4 con audio generado.",
          "**3D.** Malla a partir de una imagen o de varias vistas con Hunyuan3D, guardada como glTF binario y exportable como OBJ, STL o PLY.",
          "**Varias máquinas.** Hosts locales, de LAN, Tailscale y RunPod con una biblioteca común y una cola de trabajos.",
          "**Interfaces.** Línea de comandos, apps de escritorio, estudio web, API REST y SSE, bot de Discord y apps compañeras para iPhone y Android."
        ]
      },
      usage: {
        id: "usage",
        title: "Cómo se usa",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` genera una imagen con semilla fija.",
          "Añade `--image` con un archivo de origen para editar una imagen.",
          "Los modelos LTX Video convierten un prompt o una imagen en vídeo; Hunyuan3D produce mallas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "Falta de memoria: añade `--offload`, elige una cuantización menor como `:q4`, reduce ancho y alto y evita `--eager`.",
          "El emparejamiento falla con el error 426: vuelve a emparejar con `mold host invite` y `mold host add`.",
          "Un modelo restringido de Hugging Face no se descarga: define `HF_TOKEN`.",
          "Windows bloquea el instalador autofirmado: verifica y confía antes en el certificado de la versión.",
          "El reescalado de vídeo falla con el binario suelto: faltan ffmpeg y ffprobe."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y uso de la red",
        content: [
          "**La página de privacidad, en vigor desde el 11 de octubre de 2026, dice que el proyecto Mold no opera para estas apps ningún servicio central de cuentas, ningún servicio de generación alojado, ninguna red publicitaria ni ningún servicio de analítica.** El sitio no carga scripts de analítica de terceros; según la página, versiones anteriores de la documentación cargaban Google Analytics, que se eliminó.",
          "Las apps se conectan directamente a los servidores que añades, y los prompts, ajustes e imágenes van a esos servidores. Un servidor de Mold puede contactar con Hugging Face y Civitai al explorar o descargar modelos, y Apple gestiona TestFlight, según la misma página."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones del desarrollador. El código fuente es público con licencia MIT. La página no nombra empresa, dirección ni país."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Propietarios de Mac con Apple Silicon** que quieren una app nativa que genere imágenes y vídeo en el equipo.",
          "**Personas con una GPU NVIDIA** que quieren una herramienta de línea de comandos, una API y una biblioteca para varios modelos.",
          "**Usuarios con una máquina GPU libre** que quieren manejarla desde un portátil, un móvil o Discord."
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
            App: "[ComfyUI](/es/power-local-llm/comfyui-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Interfaz de nodos para construir flujos de trabajo de imágenes"
          },
          {
            App: "[Stable Diffusion WebUI Forge](/es/power-local-llm/stable-diffusion-forge-review)",
            Plataformas: "Linux, macOS, Windows",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Fork optimizado de Stable Diffusion WebUI con menor consumo de recursos"
          },
          {
            App: "[DiffusionBee](/es/power-local-llm/diffusionbee-review)",
            Plataformas: "macOS",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "App de Mac de un clic para Stable Diffusion local"
          },
          {
            App: "[Draw Things](/es/power-local-llm/draw-things-review)",
            Plataformas: "macOS, iOS",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "Generación de imágenes en el dispositivo con cómputo en la nube de pago opcional"
          }
        ],
        note: "Compara precio, licencia y plataformas en la página de cada app antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona Mold en Windows?",
            a: "Según el README, el instalador de Windows publicado es una versión autofirmada solo para CPU y hosts remotos, y la generación local con CUDA exige una receta de compilación de la guía de escritorio. Puede manejar una máquina GPU en otro sitio."
          },
          {
            q: "¿Necesita Mold una GPU?",
            a: "Según el README, la generación local necesita NVIDIA CUDA o Apple Silicon Metal. Una versión de línea de comandos y escritorio sin GPU puede enviar los trabajos a un host GPU remoto."
          },
          {
            q: "¿Envía Mold mis prompts a algún sitio?",
            a: "Según la página de privacidad, las apps envían los prompts a los servidores que añades y el proyecto no recibe ese tráfico. Un servidor puede contactar con Hugging Face o Civitai para explorar o descargar modelos."
          },
          {
            q: "¿Es Mold gratis para uso comercial?",
            a: "El código es MIT, pero cada modelo conserva su propia licencia; el README califica Qwen Image 2.1 de no comercial y limita los pesos de identidad de InsightFace a la investigación no comercial. Revisa cada página de modelo."
          },
          {
            q: "¿Cuál es la última versión de Mold?",
            a: "La última versión en GitHub es la [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0), publicada el 31 de octubre de 2026. Comprobado el 25 de diciembre de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Mold es un motor gratuito con licencia MIT que genera imágenes, vídeo y mallas 3D en tu propia GPU NVIDIA o Apple Silicon, con línea de comandos, apps de escritorio, estudio web y API. Su página de privacidad es concreta. En contra, la generación local exige CUDA o Metal, el instalador de Windows publicado solo sirve para hosts remotos, la app Mac Studio exige macOS 26, las licencias de los modelos difieren y algunas son no comerciales, el desarrollador no está nombrado y toda afirmación sobre velocidad, calidad y privacidad es suya. Encaja con quien tiene una GPU compatible y acepta esos límites; quien busque otra vía puede comparar [ComfyUI](/es/power-local-llm/comfyui-review) o [Stable Diffusion WebUI Forge](/es/power-local-llm/stable-diffusion-forge-review)."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Mold](https://utensils.io/mold/) y [página de modelos](https://utensils.io/mold/models/) — descripción del producto, modelos y guía de memoria de vídeo, comprobados el 25 de diciembre de 2026.",
          "[Página de privacidad de Mold](https://utensils.io/mold/privacy) — tratamiento de datos, en vigor desde el 11 de octubre de 2026.",
          "[Mold en GitHub](https://github.com/utensils/mold) — README, licencia MIT y la [versión v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[ComfyUI](/es/power-local-llm/comfyui-review) — una interfaz de nodos para generar imágenes en local.",
          "[Stable Diffusion WebUI Forge](/es/power-local-llm/stable-diffusion-forge-review) — un fork optimizado de Stable Diffusion WebUI.",
          "[DiffusionBee](/es/power-local-llm/diffusionbee-review) — una app de Mac de un clic para Stable Diffusion local.",
          "[Draw Things](/es/power-local-llm/draw-things-review) — generación de imágenes en el dispositivo para Mac e iPhone.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Image & Video Generation",
    title: "Mold: gerador local de imagens e vídeo, grátis",
    seoTitle: "Mold: gerador local de imagens e vídeo, grátis",
    intro: "O [Mold](https://utensils.io/mold/) é um gerador de imagens e vídeo gratuito, sob licença MIT e escrito em Rust, que roda na sua própria GPU NVIDIA ou Apple Silicon e traz linha de comando, apps de desktop, um estúdio web e uma API. A versão 0.37.0 foi lançada em 31 de outubro de 2026.",
    metaDescription: "Mold é um gerador de imagens e vídeo gratuito e open source que roda na sua GPU NVIDIA CUDA ou Apple Silicon.",
    twitterDescription: "Mold é um gerador de imagens e vídeo gratuito e open source que roda na sua GPU NVIDIA CUDA ou Apple Silicon.",
    audience: "Criadores e desenvolvedores que querem saber o que o Mold exige, quanto custa, como funcionam sua geração local e o tratamento de dados, e quais afirmações as fontes deixam sem confirmação.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Mold",
    targetKeywords: [
      "análise mold",
      "mold gerador de imagens local",
      "mold flux local",
      "mold utensils",
      "mold vs comfyui",
      "geração local de imagens e vídeo rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**O Mold (versão 0.37.0) é um gerador de imagens e vídeo gratuito e de código aberto que roda na sua própria GPU NVIDIA CUDA ou Apple Silicon.** Os modelos são baixados no primeiro uso, e a linha de comando, os apps de desktop, o estúdio web e a API usam o mesmo motor.",
    quickAnswerTop: {
      pt: {
        question: "O que preciso para usar o Mold?",
        answer: "Uma GPU NVIDIA com CUDA ou um Mac com Apple Silicon para gerar localmente. Sem isso, o Mold pode controlar outra máquina com GPU. A memória de vídeo necessária depende do modelo e começa em cerca de 5 GB para a menor variante do FLUX.2, segundo a página de modelos.",
        bullets: [
          "Mac: o Mold Studio exige Apple Silicon e macOS 26 ou mais recente; o Mold Desktop roda a partir do macOS 12.",
          "Windows: segundo o README, o instalador publicado só funciona com CPU e hosts remotos.",
          "Linux: um script de instalação escolhe uma versão com CUDA ou, se nenhuma GPU NVIDIA estiver visível, uma sem GPU.",
          "Custo: gratuito, licença MIT; cada modelo mantém sua própria licença."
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
        label: "Antes de instalar o Mold",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Mold?",
        anchor: "what-is-mold"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Configuração",
        anchor: "setup"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Requisitos de hardware",
        anchor: "model-by-vram"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Como usar",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e uso da rede",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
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
            text: "O Mold é um programa que gera imagens, vídeo e malhas 3D na sua própria placa gráfica, com linha de comando, apps de desktop e uma página web."
          },
          {
            type: "plain-terms",
            text: "Você o instala, escolhe um modelo que caiba na sua memória de vídeo e ele baixa o modelo no primeiro uso; segundo o desenvolvedor, ele não opera serviço de contas nem análise."
          }
        ],
        items: [
          "Manutenção: a versão 0.37.0 foi lançada em 31 de outubro de 2026; o repositório é de 12 de março de 2026.",
          "Licença: MIT para o código; os pesos dos modelos mantêm suas próprias licenças, por exemplo o Qwen Image 2.1 é não comercial.",
          "Hardware: NVIDIA CUDA ou Apple Silicon Metal para geração local; outras máquinas podem atuar como hosts remotos.",
          "Interfaces: linha de comando, apps de desktop, estúdio web, API REST e SSE, bot do Discord e apps companheiros para celular."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Mold na prática; esta análise se baseia em fontes publicadas. Os números de velocidade, qualidade e hardware são do próprio desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Mold",
        content: "**O Mold só gera localmente com NVIDIA CUDA ou Apple Silicon, e o instalador do Windows publicado não o faz.**",
        items: [
          "Hardware: segundo o [README](https://github.com/utensils/mold), a geração local exige uma compilação com CUDA ou Metal no macOS; a versão do Windows publicada só funciona com CPU e hosts remotos, e o arquivo de desktop para Linux não usa GPU e controla máquinas remotas. A [página de modelos](https://utensils.io/mold/models/) indica, no modo padrão, cerca de 5 GB de memória de vídeo para o FLUX.2 Klein Q4, cerca de 10 GB para o FLUX.1 Dev Q4 e cerca de 26 GB para o FLUX.1 Dev BF16.",
          "Mac e celulares: o Mold Studio exige Apple Silicon e macOS 26 ou mais recente, o Mold Desktop macOS 12 ou mais recente, os apps de iPhone vêm pelo TestFlight e o app Android é um APK. O instalador do Windows é autoassinado, e o README manda verificar e confiar antes no certificado dele.",
          "Licenças: o código é MIT, mas os pesos dos modelos mantêm suas próprias licenças. Segundo o README, o Qwen Image 2.1 tem uma licença de pesquisa não comercial e os pesos de identidade do InsightFace se limitam à pesquisa não comercial. Confira cada página de modelo antes de uso comercial; isto não é aconselhamento jurídico.",
          "Rostos e semelhanças: o README cita fotos de identidade e lip dub entre os recursos. Criar imagens, vídeo ou áudio de pessoas reais pode exigir o consentimento delas e ser regulado onde você mora; isto não é aconselhamento jurídico.",
          "Alternativas: [ComfyUI](/pt/power-local-llm/comfyui-review), [Stable Diffusion WebUI Forge](/pt/power-local-llm/stable-diffusion-forge-review), [DiffusionBee](/pt/power-local-llm/diffusionbee-review) ou [Draw Things](/pt/power-local-llm/draw-things-review) para geração local de imagens com outra interface."
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "O que é o Mold?",
        content: [
          "**O Mold é um motor de geração local de imagens e vídeo escrito em Rust, com linha de comando, apps de desktop, estúdio web, apps companheiros para celular, bot do Discord e API sobre o mesmo motor.** Segundo o README, ele aceita FLUX.1, FLUX.2, Stable Diffusion, Z-Image, Qwen-Image, LTX Video, Wan e Hunyuan3D, e os modelos são baixados automaticamente no primeiro uso.",
          "O código está publicado em [utensils/mold](https://github.com/utensils/mold) sob licença MIT. O README cita os colaboradores principais, mas o site e a página de privacidade não citam nenhuma empresa."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O Mold é um download gratuito para Mac, Windows e Linux, com um script de instalação de uma linha para a linha de comando.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Mac, Apple Silicon (macOS 26+)",
            "Como obter": "[Mold Studio para Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg), assinado e notarizado segundo o README"
          },
          {
            "Opção": "Mac (macOS 12+)",
            "Como obter": "[Mold Desktop para Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            "Opção": "Windows (x86_64)",
            "Como obter": "[Mold para Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe), autoassinado, só CPU e hosts remotos"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Arquivo de desktop sem GPU](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz) para máquinas GPU remotas"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh) escolhe uma versão compatível e verifica sua soma de verificação"
          },
          {
            "Opção": "iPhone, iPad, Android",
            "Como obter": "Apps de iOS pelo TestFlight; [APK do Android](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito (MIT); as licenças dos modelos variam"
          },
          {
            "Opção": "Site",
            "Como obter": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "Versão analisada: 0.37.0, lançada em 31 de outubro de 2026 segundo a [versão no GitHub](https://github.com/utensils/mold/releases/tag/v0.37.0), que é a atualização mais recente do projeto no momento da verificação."
      },
      setup: {
        id: "setup",
        title: "Configuração",
        content: [
          "**A linha de comando é instalada com um script no Linux e no macOS.** Estes são os passos do README."
        ],
        numberedItems: [
          "Execute `curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh`; se quiser, leia o script antes.",
          "Gere com `mold run \"seu prompt\"`; o modelo é baixado no primeiro uso.",
          "Execute `mold serve` para iniciar o servidor.",
          "Para usar a GPU de outra máquina, pareie com `mold host invite` e `mold host add`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**A geração local exige uma GPU NVIDIA CUDA ou um Mac com Apple Silicon; a memória de vídeo necessária depende do modelo.**"
        ],
        columns: [
          "Item",
          "O que as fontes dizem"
        ],
        rows: [
          {
            Item: "GPU",
            "O que as fontes dizem": "NVIDIA CUDA (arquivos por geração de GPU) ou Apple Silicon Metal"
          },
          {
            Item: "Memória de vídeo",
            "O que as fontes dizem": "De cerca de 5 GB (FLUX.2 Klein Q4) a cerca de 26 GB (FLUX.1 Dev BF16), modo padrão"
          },
          {
            Item: "Apps de Mac",
            "O que as fontes dizem": "Mold Studio: Apple Silicon, macOS 26+; Mold Desktop: macOS 12+"
          },
          {
            Item: "Windows",
            "O que as fontes dizem": "Instalador publicado: só CPU e hosts remotos; CUDA exige uma receita de compilação"
          },
          {
            Item: "Hosts remotos",
            "O que as fontes dizem": "Outras máquinas por LAN, Tailscale ou RunPod; o provisionamento automático na nuvem cria um host pago"
          },
          {
            Item: "Modelos",
            "O que as fontes dizem": "Baixados no primeiro uso de catálogos como Hugging Face ou Civitai; os tamanhos variam"
          },
          {
            Item: "ffmpeg",
            "O que as fontes dizem": "Necessário no host para o aumento de resolução de vídeo quadro a quadro em instalações com binários soltos"
          }
        ],
        note: "Fontes: o README e a página de modelos, consultados em 25 de dezembro de 2026."
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "Requisitos de hardware",
        items: [
          "Cerca de 4 a 6 GB de memória de vídeo: FLUX.2 Klein Q4 ou Stable Diffusion 1.5.",
          "Cerca de 8 a 10 GB: FLUX.1 Dev ou Schnell em Q4, ou Z-Image Turbo Q4.",
          "Cerca de 12 a 16 GB: quantizações maiores como Q6 ou Q8, ou Qwen-Image Q4.",
          "Os pesos BF16 completos pedem mais: cerca de 26 GB para o FLUX.1 Dev no modo padrão."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**As páginas e o repositório do desenvolvedor listam estes recursos.**"
        ],
        items: [
          "**Imagens.** Texto para imagem, edição de imagens, inpainting, ControlNet, LoRA, imagens de referência, fundos transparentes, expansão de prompts e aumento de resolução.",
          "**Vídeo e áudio.** Texto para vídeo e imagem para vídeo com LTX Video, Wan e MiniMax H3, sequências, continuação de clipes e saída MP4 com áudio gerado.",
          "**3D.** Malha a partir de uma imagem ou de várias vistas com o Hunyuan3D, salva como glTF binário e exportável como OBJ, STL ou PLY.",
          "**Várias máquinas.** Hosts locais, de LAN, Tailscale e RunPod com uma biblioteca comum e uma fila de tarefas.",
          "**Interfaces.** Linha de comando, apps de desktop, estúdio web, API REST e SSE, bot do Discord e apps companheiros para iPhone e Android."
        ]
      },
      usage: {
        id: "usage",
        title: "Como usar",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` gera uma imagem com seed fixa.",
          "Acrescente `--image` com um arquivo de origem para editar uma imagem.",
          "Os modelos LTX Video transformam um prompt ou uma imagem em vídeo; o Hunyuan3D produz malhas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "Falta de memória: acrescente `--offload`, escolha uma quantização menor como `:q4`, reduza largura e altura e evite `--eager`.",
          "O pareamento falha com o erro 426: pareie de novo com `mold host invite` e `mold host add`.",
          "Um modelo restrito do Hugging Face não baixa: defina `HF_TOKEN`.",
          "O Windows bloqueia o instalador autoassinado: verifique e confie antes no certificado do release.",
          "O upscale de vídeo falha na instalação só do binário: faltam ffmpeg e ffprobe."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e uso da rede",
        content: [
          "**A página de privacidade, em vigor desde 11 de outubro de 2026, diz que o projeto Mold não opera para esses apps nenhum serviço central de contas, nenhum serviço de geração hospedado, nenhuma rede de anúncios nem serviço de análise.** O site não carrega scripts de análise de terceiros; segundo a página, versões anteriores da documentação carregavam o Google Analytics, que foi removido.",
          "Os apps se conectam diretamente aos servidores que você adiciona, e prompts, configurações e imagens vão para esses servidores. Um servidor do Mold pode contatar o Hugging Face e o Civitai ao navegar ou baixar modelos, e a Apple cuida do TestFlight, segundo a mesma página."
        ],
        callouts: [
          {
            type: "note",
            text: "São afirmações do desenvolvedor. O código-fonte é público sob licença MIT. A página não cita empresa, endereço nem país."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Donos de Mac com Apple Silicon** que querem um app nativo que gere imagens e vídeo na própria máquina.",
          "**Pessoas com uma GPU NVIDIA** que querem uma ferramenta de linha de comando, uma API e uma biblioteca para vários modelos.",
          "**Usuários com uma máquina GPU sobrando** que querem controlá-la de um notebook, de um celular ou do Discord."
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
            App: "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Interface de nós para montar fluxos de trabalho de imagens"
          },
          {
            App: "[Stable Diffusion WebUI Forge](/pt/power-local-llm/stable-diffusion-forge-review)",
            Plataformas: "Linux, macOS, Windows",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Fork otimizado do Stable Diffusion WebUI com menor uso de recursos"
          },
          {
            App: "[DiffusionBee](/pt/power-local-llm/diffusionbee-review)",
            Plataformas: "macOS",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "App de Mac de um clique para Stable Diffusion local"
          },
          {
            App: "[Draw Things](/pt/power-local-llm/draw-things-review)",
            Plataformas: "macOS, iOS",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Geração de imagens no dispositivo com computação em nuvem paga opcional"
          }
        ],
        note: "Compare preço, licença e plataformas na página de cada app antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Mold funciona no Windows?",
            a: "Segundo o README, o instalador do Windows publicado é uma versão autoassinada só para CPU e hosts remotos, e a geração local com CUDA exige uma receita de compilação do guia de desktop. Ele pode controlar uma máquina GPU em outro lugar."
          },
          {
            q: "O Mold precisa de uma GPU?",
            a: "Segundo o README, a geração local precisa de NVIDIA CUDA ou Apple Silicon Metal. Uma versão de linha de comando e desktop sem GPU pode enviar as tarefas a um host GPU remoto."
          },
          {
            q: "O Mold envia meus prompts para algum lugar?",
            a: "Segundo a página de privacidade, os apps enviam os prompts aos servidores que você adiciona e o projeto não recebe esse tráfego. Um servidor pode contatar o Hugging Face ou o Civitai para navegar ou baixar modelos."
          },
          {
            q: "O Mold é gratuito para uso comercial?",
            a: "O código é MIT, mas cada modelo mantém sua própria licença; o README classifica o Qwen Image 2.1 como não comercial e limita os pesos de identidade do InsightFace à pesquisa não comercial. Confira cada página de modelo."
          },
          {
            q: "Qual é a versão mais recente do Mold?",
            a: "A versão mais recente no GitHub é a [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0), publicada em 31 de outubro de 2026. Verificado em 25 de dezembro de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Mold é um motor gratuito sob licença MIT que gera imagens, vídeo e malhas 3D na sua própria GPU NVIDIA ou Apple Silicon, com linha de comando, apps de desktop, estúdio web e API. Sua página de privacidade é específica. Em contrapartida, a geração local exige CUDA ou Metal, o instalador do Windows publicado serve apenas para hosts remotos, o app Mac Studio exige macOS 26, as licenças dos modelos diferem e algumas são não comerciais, o desenvolvedor não é nomeado e toda afirmação sobre velocidade, qualidade e privacidade é dele mesmo. Serve a quem tem uma GPU compatível e aceita esses limites; quem procura outro caminho pode comparar [ComfyUI](/pt/power-local-llm/comfyui-review) ou [Stable Diffusion WebUI Forge](/pt/power-local-llm/stable-diffusion-forge-review)."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Mold](https://utensils.io/mold/) e [página de modelos](https://utensils.io/mold/models/) — descrição do produto, modelos e guia de memória de vídeo, verificados em 25 de dezembro de 2026.",
          "[Página de privacidade do Mold](https://utensils.io/mold/privacy) — tratamento de dados, em vigor desde 11 de outubro de 2026.",
          "[Mold no GitHub](https://github.com/utensils/mold) — README, licença MIT e a [versão v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[ComfyUI](/pt/power-local-llm/comfyui-review) — uma interface de nós para geração local de imagens.",
          "[Stable Diffusion WebUI Forge](/pt/power-local-llm/stable-diffusion-forge-review) — um fork otimizado do Stable Diffusion WebUI.",
          "[DiffusionBee](/pt/power-local-llm/diffusionbee-review) — um app de Mac de um clique para Stable Diffusion local.",
          "[Draw Things](/pt/power-local-llm/draw-things-review) — geração de imagens no dispositivo para Mac e iPhone.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    theme: "Image & Video Generation",
    title: "Mold：無料のローカル画像・動画生成",
    seoTitle: "Mold：無料のローカル画像・動画生成",
    intro: "[Mold](https://utensils.io/mold/)は、Rustで書かれた無料のMITライセンスの画像・動画生成ツールで、自分のNVIDIAまたはApple Silicon GPU上で動き、コマンドライン、デスクトップアプリ、Webスタジオ、APIを備えています。バージョン0.37.0は2026年10月31日に公開されました。",
    metaDescription: "Moldは、自分のNVIDIA CUDAまたはApple Silicon GPUで動く無料のオープンソース画像・動画生成ツールです。必要なハードウェア、プライバシー、代替を解説します。",
    twitterDescription: "Moldは、自分のNVIDIA CUDAまたはApple Silicon GPUで動く無料のオープンソース画像・動画生成ツールです。必要なハードウェア、プライバシー、代替を解説します。",
    audience: "Moldに何が必要か、費用、ローカル生成とデータの扱い、そして情報源が確認していない主張を知りたいクリエイターや開発者向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Mold レビュー",
    targetKeywords: [
      "mold レビュー",
      "mold ローカル画像生成",
      "mold flux ローカル",
      "mold utensils",
      "mold comfyui 比較",
      "ローカル 画像 動画 生成 rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold（バージョン0.37.0）は、自分のNVIDIA CUDAまたはApple Silicon GPU上で動く、無料のオープンソースの画像・動画生成ツールです。**モデルは初回利用時にダウンロードされ、コマンドライン、デスクトップアプリ、Webスタジオ、APIは同じエンジンを共有します。",
    quickAnswerTop: {
      ja: {
        question: "Moldを動かすには何が必要ですか？",
        answer: "ローカル生成には、CUDA対応のNVIDIA GPUかApple SiliconのMacが必要です。なければ、GPUを持つ別のマシンをMoldから操作できます。必要なビデオメモリはモデル次第で、モデルページによると最小のFLUX.2系で約5GBからです。",
        bullets: [
          "Mac：Mold StudioはApple SiliconとmacOS 26以降が必要で、Mold DesktopはmacOS 12以降で動きます。",
          "Windows：READMEによると、公開されているインストーラーはCPUとリモートホスト専用です。",
          "Linux：インストールスクリプトがCUDAビルドを選び、NVIDIA GPUが見えない場合はGPUなしのビルドを選びます。",
          "費用：無料（MITライセンス）。各モデルは独自のライセンスを持ちます。"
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
        label: "Moldをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Moldとは",
        anchor: "what-is-mold"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "必要なハードウェア",
        anchor: "model-by-vram"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーとネットワーク利用",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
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
            text: "Moldは、自分のグラフィックスカード上で画像、動画、3Dメッシュを生成するプログラムで、コマンドライン、デスクトップアプリ、Webページを備えています。"
          },
          {
            type: "plain-terms",
            text: "インストールして、ビデオメモリに収まるモデルを選ぶと、初回利用時にモデルをダウンロードします。開発者によると、アカウントサービスや分析は運用していません。"
          }
        ],
        items: [
          "メンテナンス：バージョン0.37.0は2026年10月31日に公開されました。リポジトリは2026年3月12日の作成です。",
          "ライセンス：コードはMIT。モデルの重みはそれぞれのライセンスを持ち、たとえばQwen Image 2.1は非商用です。",
          "ハードウェア：ローカル生成にはNVIDIA CUDAまたはApple SiliconのMetalが必要で、別のマシンをリモートホストにできます。",
          "インターフェース：コマンドライン、デスクトップアプリ、Webスタジオ、REST・SSE API、Discordボット、スマートフォン用コンパニオン。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはMoldを実機で検証していません。このレビューは公開情報に基づいています。速度、品質、ハードウェアの数値は開発元の公表値です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Moldをインストールする前に",
        content: "**Moldがローカル生成できるのはNVIDIA CUDAかApple Siliconのみで、公開されているWindows版インストーラーは対応していません。**",
        items: [
          "ハードウェア：[README](https://github.com/utensils/mold)によると、ローカル生成にはCUDAビルドかmacOSのMetalが必要です。公開されているWindows版はCPUとリモートホスト専用で、LinuxのデスクトップアーカイブはGPUなしでリモートのマシンを操作します。[モデルページ](https://utensils.io/mold/models/)には、既定モードでFLUX.2 Klein Q4が約5GB、FLUX.1 Dev Q4が約10GB、FLUX.1 Dev BF16が約26GBのビデオメモリと記載されています。",
          "Macとスマートフォン：Mold StudioはApple SiliconとmacOS 26以降、Mold DesktopはmacOS 12以降が必要で、iPhoneアプリはTestFlight経由、AndroidアプリはAPKです。Windows版インストーラーは自己署名で、READMEは先に証明書を確認して信頼するよう求めています。",
          "ライセンス：コードはMITですが、モデルの重みはそれぞれ独自のライセンスです。READMEによると、Qwen Image 2.1は非商用の研究ライセンスで、InsightFaceのアイデンティティ用重みは非商用研究に限られます。商用利用の前に各モデルページを確認してください。これは法的助言ではありません。",
          "顔と肖像：READMEは機能としてアイデンティティ写真とリップダブを挙げています。実在の人物の画像・動画・音声を作る行為には本人の同意が必要になる場合があり、お住まいの地域で規制されていることもあります。これは法的助言ではありません。",
          "代替：インターフェースの異なるローカル画像生成ツールとして、[ComfyUI](/ja/power-local-llm/comfyui-review)、[Stable Diffusion WebUI Forge](/ja/power-local-llm/stable-diffusion-forge-review)、[DiffusionBee](/ja/power-local-llm/diffusionbee-review)、[Draw Things](/ja/power-local-llm/draw-things-review)があります。"
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "Moldとは",
        content: [
          "**Moldは、Rustで書かれたローカルの画像・動画生成エンジンで、同じエンジン上にコマンドライン、デスクトップアプリ、Webスタジオ、スマートフォン用コンパニオン、Discordボット、APIを備えています。** READMEによると、FLUX.1、FLUX.2、Stable Diffusion、Z-Image、Qwen-Image、LTX Video、Wan、Hunyuan3Dに対応し、モデルは初回利用時に自動でダウンロードされます。",
          "コードは[utensils/mold](https://github.com/utensils/mold)でMITライセンスのもと公開されています。READMEは主要な貢献者を挙げていますが、サイトとプライバシーページは会社名を挙げていません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**MoldはMac、Windows、Linux向けに無料でダウンロードでき、コマンドライン用には1行のインストールスクリプトがあります。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Mac、Apple Silicon（macOS 26以降）",
            "入手方法": "[Mold Studio for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg)。READMEによると署名・公証済み"
          },
          {
            "項目": "Mac（macOS 12以降）",
            "入手方法": "[Mold Desktop for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            "項目": "Windows（x86_64）",
            "入手方法": "[Mold for Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe)。自己署名で、CPUとリモートホストのみ"
          },
          {
            "項目": "Linux",
            "入手方法": "リモートのGPUマシン向けの[GPUなしデスクトップアーカイブ](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz)"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh)が互換ビルドを選び、チェックサムを検証"
          },
          {
            "項目": "iPhone、iPad、Android",
            "入手方法": "iOSアプリはTestFlight経由。[Android APK](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            "項目": "価格",
            "入手方法": "無料（MIT）。モデルのライセンスは各モデルによる"
          },
          {
            "項目": "ウェブサイト",
            "入手方法": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "確認したバージョン：0.37.0。[GitHubのリリース](https://github.com/utensils/mold/releases/tag/v0.37.0)によると2026年10月31日に公開され、確認時点でのプロジェクト最新の更新です。"
      },
      setup: {
        id: "setup",
        title: "セットアップ",
        content: [
          "**コマンドライン版は、LinuxとmacOSではスクリプト1つで入ります。** 手順はREADMEのものです。"
        ],
        numberedItems: [
          "`curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh` を実行します。必要なら先にスクリプトを確認します。",
          "`mold run \"プロンプト\"` で生成します。モデルは初回にダウンロードされます。",
          "`mold serve` でサーバーを起動します。",
          "別のマシンのGPUを使うには `mold host invite` と `mold host add` でペアリングします。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**ローカル生成にはNVIDIA CUDA GPUかApple SiliconのMacが必要で、必要なビデオメモリはモデルによります。**"
        ],
        columns: [
          "項目",
          "情報源の記述"
        ],
        rows: [
          {
            "項目": "GPU",
            "情報源の記述": "NVIDIA CUDA（GPU世代ごとのアーカイブ）またはApple SiliconのMetal"
          },
          {
            "項目": "ビデオメモリ",
            "情報源の記述": "約5GB（FLUX.2 Klein Q4）から約26GB（FLUX.1 Dev BF16）、既定モード"
          },
          {
            "項目": "Macアプリ",
            "情報源の記述": "Mold Studio：Apple Silicon、macOS 26以降。Mold Desktop：macOS 12以降"
          },
          {
            "項目": "Windows",
            "情報源の記述": "公開インストーラー：CPUとリモートホストのみ。CUDAにはビルド手順が必要"
          },
          {
            "項目": "リモートホスト",
            "情報源の記述": "LAN、Tailscale、RunPod経由の別マシン。クラウドの自動プロビジョニングは有料ホストを作成"
          },
          {
            "項目": "モデル",
            "情報源の記述": "初回利用時にHugging FaceやCivitaiなどのカタログからダウンロード。サイズは様々"
          },
          {
            "項目": "ffmpeg",
            "情報源の記述": "生のバイナリでインストールした場合、フレーム単位の動画アップスケールのためにホスト側で必要"
          }
        ],
        note: "情報源：READMEとモデルページ（2026年12月25日に確認）。"
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "必要なハードウェア",
        items: [
          "ビデオメモリ約4〜6 GB：FLUX.2 Klein Q4またはStable Diffusion 1.5。",
          "約8〜10 GB：FLUX.1 Dev・SchnellのQ4、またはZ-Image Turbo Q4。",
          "約12〜16 GB：Q6やQ8などの高い量子化、またはQwen-Image Q4。",
          "BF16のフルウェイトはさらに必要で、FLUX.1 Devは既定モードで約26 GBです。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**次の機能は開発元のページとリポジトリに記載されています。**"
        ],
        items: [
          "**画像。** テキストから画像、画像編集、インペインティング、ControlNet、LoRA、参照画像、透過背景、プロンプト拡張、アップスケール。",
          "**動画と音声。** LTX Video、Wan、MiniMax H3によるテキストから動画・画像から動画、シーケンス、クリップの続き生成、生成音声付きMP4出力。",
          "**3D。** Hunyuan3Dによる単一画像・複数視点からのメッシュ生成。バイナリglTFで保存し、OBJ、STL、PLYで書き出し可能。",
          "**複数マシン。** ローカル、LAN、Tailscale、RunPodのホストを、共通のライブラリとジョブキューで扱えます。",
          "**インターフェース。** コマンドライン、デスクトップアプリ、Webスタジオ、REST・SSE API、Discordボット、iPhoneとAndroidのコンパニオン。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` で、シードを固定した画像を作ります。",
          "`--image` に元ファイルを指定すると既存の画像を編集できます。",
          "LTX Videoのモデルはプロンプトや画像から動画を作り、Hunyuan3Dはメッシュを出力します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "メモリ不足：`--offload` を付け、`:q4` など小さい量子化を選び、幅と高さを下げ、`--eager` は避けます。",
          "ペアリングがエラー426で失敗する：`mold host invite` と `mold host add` でやり直します。",
          "利用申請が必要なHugging Faceモデルが落ちてこない：`HF_TOKEN` を設定します。",
          "Windowsが自己署名インストーラーを止める：先にリリースの証明書を確認して信頼します。",
          "バイナリ単体の環境で動画アップスケールが失敗する：ffmpegとffprobeがありません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーとネットワーク利用",
        content: [
          "**2026年10月11日施行のプライバシーページによると、Moldプロジェクトはこれらのアプリ向けに、中央のアカウントサービス、ホスト型の生成サービス、広告ネットワーク、分析サービスを運用していません。** ウェブサイトにはサードパーティの分析スクリプトがなく、ページによれば以前のドキュメントはGoogle Analyticsを読み込んでいましたが、削除されたとのことです。",
          "アプリは、追加したサーバーに直接接続し、プロンプト、設定、画像はそのサーバーに送られます。同ページによると、モデルの閲覧やダウンロードの際にMoldサーバーがHugging FaceやCivitaiに接続することがあり、TestFlightはAppleが扱います。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者自身の記述です。ソースはMITライセンスで公開されています。ページには会社名、住所、国の記載がありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**Apple SiliconのMacユーザー**で、本体上で画像や動画を生成するネイティブアプリを求める人。",
          "**NVIDIA GPUを持つ人**で、複数モデルをひとつのコマンドラインツール、API、ライブラリで扱いたい人。",
          "**空いているGPUマシンがある人**で、ノートPC、スマートフォン、Discordから操作したい人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応": "Windows、macOS、Linux",
            "価格／ライセンス": "無料 / GPL-3.0",
            "主な違い": "画像生成のワークフローをノードで組むインターフェース"
          },
          {
            "アプリ": "[Stable Diffusion WebUI Forge](/ja/power-local-llm/stable-diffusion-forge-review)",
            "対応": "Linux、macOS、Windows",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "リソース消費を抑えたStable Diffusion WebUIの最適化フォーク"
          },
          {
            "アプリ": "[DiffusionBee](/ja/power-local-llm/diffusionbee-review)",
            "対応": "macOS",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "ワンクリックで導入できるローカルStable DiffusionのMacアプリ"
          },
          {
            "アプリ": "[Draw Things](/ja/power-local-llm/draw-things-review)",
            "対応": "macOS、iOS",
            "価格／ライセンス": "フリーミアム / クローズドソース",
            "主な違い": "端末上で画像生成。有料クラウド計算は任意"
          }
        ],
        note: "選ぶ前に、各アプリのページで最新の価格、ライセンス、対応プラットフォームを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "MoldはWindowsで動きますか？",
            a: "READMEによると、公開されているWindows版インストーラーはCPUとリモートホスト専用の自己署名ビルドで、ローカルのCUDA生成にはデスクトップガイドのビルド手順が必要です。別の場所のGPUマシンを操作することはできます。"
          },
          {
            q: "MoldにGPUは必要ですか？",
            a: "READMEによると、ローカル生成にはNVIDIA CUDAかApple SiliconのMetalが必要です。GPUなしのコマンドライン／デスクトップ版は、ジョブをリモートのGPUホストに送れます。"
          },
          {
            q: "Moldはプロンプトをどこかに送りますか？",
            a: "プライバシーページによると、アプリはプロンプトを自分で追加したサーバーに送り、プロジェクト側はその通信を受け取りません。サーバーはモデルの閲覧やダウンロードのためにHugging FaceやCivitaiに接続することがあります。"
          },
          {
            q: "Moldは商用利用でも無料ですか？",
            a: "コードはMITですが、モデルはそれぞれ独自のライセンスを持ちます。READMEはQwen Image 2.1を非商用とし、InsightFaceのアイデンティティ用重みを非商用研究に限っています。各モデルページを確認してください。"
          },
          {
            q: "Moldの最新バージョンは何ですか？",
            a: "GitHubの最新リリースは[v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)で、2026年10月31日に公開されました。2026年12月25日に確認しました。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Moldは、自分のNVIDIAまたはApple Silicon GPU上で画像、動画、3Dメッシュを生成する、無料のMITライセンスのエンジンで、コマンドライン、デスクトップアプリ、Webスタジオ、APIを備えています。プライバシーページの記述は具体的です。一方で、ローカル生成にはCUDAかMetalが必要で、公開されているWindows版インストーラーはリモート専用、Mac版のStudioアプリはmacOS 26が必要で、モデルのライセンスは様々で非商用のものもあり、開発者は名前を明かしておらず、速度、品質、プライバシーに関する記述はすべて開発者自身のものです。対応GPUを持ち、これらの制限を受け入れられる人に向いています。別の選択肢は[ComfyUI](/ja/power-local-llm/comfyui-review)や[Stable Diffusion WebUI Forge](/ja/power-local-llm/stable-diffusion-forge-review)と比較できます。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Moldのウェブサイト](https://utensils.io/mold/)と[モデルページ](https://utensils.io/mold/models/) — 製品説明、モデル、ビデオメモリの目安。2026年12月25日に確認。",
          "[Moldのプライバシーページ](https://utensils.io/mold/privacy) — データの扱い。2026年10月11日施行。",
          "[GitHubのMold](https://github.com/utensils/mold) — README、MITライセンス、[v0.37.0リリース](https://github.com/utensils/mold/releases/tag/v0.37.0)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ComfyUI](/ja/power-local-llm/comfyui-review) — ローカル画像生成のためのノードベースのインターフェース。",
          "[Stable Diffusion WebUI Forge](/ja/power-local-llm/stable-diffusion-forge-review) — Stable Diffusion WebUIの最適化フォーク。",
          "[DiffusionBee](/ja/power-local-llm/diffusionbee-review) — ローカルStable DiffusionをワンクリックでMacに導入するアプリ。",
          "[Draw Things](/ja/power-local-llm/draw-things-review) — MacとiPhone向けの端末上の画像生成。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    theme: "Image & Video Generation",
    title: "Mold：免费的本地图像与视频生成器",
    seoTitle: "Mold：免费的本地图像与视频生成器",
    intro: "[Mold](https://utensils.io/mold/) 是一款用 Rust 编写的免费 MIT 许可图像和视频生成工具，运行在你自己的 NVIDIA 或 Apple Silicon GPU 上，带有命令行、桌面应用、网页工作室和 API。0.37.0 版于 2026 年 10 月 31 日发布。",
    metaDescription: "Mold 是免费开源的图像和视频生成器，可在你自己的 NVIDIA CUDA 或 Apple Silicon GPU 上运行。介绍硬件要求、隐私情况和替代方案。",
    twitterDescription: "Mold 是免费开源的图像和视频生成器，可在你自己的 NVIDIA CUDA 或 Apple Silicon GPU 上运行。介绍硬件要求、隐私情况和替代方案。",
    audience: "想了解 Mold 需要什么、费用多少、本地生成和数据处理如何运作，以及哪些说法来源未能证实的创作者和开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Mold 点评",
    targetKeywords: [
      "mold 点评",
      "mold 本地图像生成",
      "mold flux 本地",
      "mold utensils",
      "mold 对比 comfyui",
      "本地 图像 视频 生成 rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold（0.37.0 版）是一款免费的开源图像和视频生成工具，运行在你自己的 NVIDIA CUDA 或 Apple Silicon GPU 上。**模型在首次使用时下载，命令行、桌面应用、网页工作室和 API 共用同一个引擎。",
    quickAnswerTop: {
      zh: {
        question: "运行 Mold 需要什么？",
        answer: "本地生成需要支持 CUDA 的 NVIDIA GPU 或 Apple Silicon Mac。没有的话，Mold 可以控制另一台带 GPU 的机器。所需显存取决于模型，据模型页面，最小的 FLUX.2 变体约 5 GB 起。",
        bullets: [
          "Mac：Mold Studio 需要 Apple Silicon 和 macOS 26 或更新版本；Mold Desktop 可在 macOS 12 及以上运行。",
          "Windows：据 README，已发布的安装包只支持 CPU 和远程主机。",
          "Linux：安装脚本会选择 CUDA 构建，看不到 NVIDIA GPU 时选择无 GPU 构建。",
          "费用：免费，MIT 许可；每个模型保留自己的许可。"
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
        label: "安装 Mold 之前",
        anchor: "before-you-install"
      },
      {
        label: "Mold 是什么？",
        anchor: "what-is-mold"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置步骤",
        anchor: "setup"
      },
      {
        label: "配置要求",
        anchor: "requirements"
      },
      {
        label: "硬件要求",
        anchor: "model-by-vram"
      },
      {
        label: "功能",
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
        label: "隐私与网络使用",
        anchor: "privacy"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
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
            text: "Mold 是一个在你自己的显卡上生成图像、视频和 3D 网格的程序，带有命令行、桌面应用和网页。"
          },
          {
            type: "plain-terms",
            text: "你安装它，选择一个显存放得下的模型，它会在首次使用时下载模型；据开发者称，它不运行账号服务，也不做分析。"
          }
        ],
        items: [
          "维护：0.37.0 版于 2026 年 10 月 31 日发布；仓库创建于 2026 年 3 月 12 日。",
          "许可：代码为 MIT；模型权重保留各自的许可，例如 Qwen Image 2.1 为非商业。",
          "硬件：本地生成需要 NVIDIA CUDA 或 Apple Silicon Metal；其他机器可充当远程主机。",
          "界面：命令行、桌面应用、网页工作室、REST 和 SSE API、Discord 机器人以及手机配套应用。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 Mold，本评测基于公开资料。速度、质量和硬件数字均为开发方自述。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Mold 之前",
        content: "**Mold 仅在 NVIDIA CUDA 或 Apple Silicon 上本地生成，已发布的 Windows 安装包不支持。**",
        items: [
          "硬件：据 [README](https://github.com/utensils/mold)，本地生成需要 CUDA 构建或 macOS 上的 Metal；已发布的 Windows 构建只支持 CPU 和远程主机，Linux 桌面压缩包不带 GPU，用于操控远程机器。[模型页面](https://utensils.io/mold/models/)在默认模式下列出 FLUX.2 Klein Q4 约需 5 GB 显存，FLUX.1 Dev Q4 约 10 GB，FLUX.1 Dev BF16 约 26 GB。",
          "Mac 与手机：Mold Studio 需要 Apple Silicon 和 macOS 26 或更新版本，Mold Desktop 需要 macOS 12 或更新版本，iPhone 应用通过 TestFlight 提供，Android 应用是 APK。Windows 安装包为自签名，README 要求先验证并信任其证书。",
          "许可：代码为 MIT，但模型权重保留各自的许可。据 README，Qwen Image 2.1 采用非商业研究许可，InsightFace 身份权重限于非商业研究。商业使用前请查看每个模型页面；这不是法律建议。",
          "人脸与肖像：README 将身份照片和口型配音（lip dub）列为功能。生成真实人物的图像、视频或音频可能需要其同意，也可能受你所在地监管；这不是法律建议。",
          "替代方案：[ComfyUI](/zh/power-local-llm/comfyui-review)、[Stable Diffusion WebUI Forge](/zh/power-local-llm/stable-diffusion-forge-review)、[DiffusionBee](/zh/power-local-llm/diffusionbee-review) 或 [Draw Things](/zh/power-local-llm/draw-things-review)，同为本地图像生成，界面不同。"
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "Mold 是什么？",
        content: [
          "**Mold 是一个用 Rust 编写的本地图像和视频生成引擎，同一引擎之上提供命令行、桌面应用、网页工作室、手机配套应用、Discord 机器人和 API。** 据 README，它支持 FLUX.1、FLUX.2、Stable Diffusion、Z-Image、Qwen-Image、LTX Video、Wan 和 Hunyuan3D，模型在首次使用时自动下载。",
          "代码以 MIT 许可发布在 [utensils/mold](https://github.com/utensils/mold)。README 列出了核心贡献者，但网站和隐私页面没有提及任何公司。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Mold 可免费下载，支持 Mac、Windows 和 Linux，命令行另有一行安装脚本。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "Mac，Apple Silicon（macOS 26+）",
            "获取方式": "[Mold Studio for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg)，据 README 已签名并公证"
          },
          {
            "选项": "Mac（macOS 12+）",
            "获取方式": "[Mold Desktop for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            "选项": "Windows（x86_64）",
            "获取方式": "[Mold for Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe)，自签名，仅 CPU 和远程主机"
          },
          {
            "选项": "Linux",
            "获取方式": "面向远程 GPU 机器的[无 GPU 桌面压缩包](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz)"
          },
          {
            "选项": "命令行",
            "获取方式": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh) 选择兼容的构建并校验校验和"
          },
          {
            "选项": "iPhone、iPad、Android",
            "获取方式": "iOS 应用通过 TestFlight；[Android APK](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            "选项": "价格",
            "获取方式": "免费（MIT）；模型许可各不相同"
          },
          {
            "选项": "网站",
            "获取方式": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "查阅的版本：0.37.0，据 [GitHub 发布页](https://github.com/utensils/mold/releases/tag/v0.37.0)于 2026 年 10 月 31 日发布，是核查时项目的最新更新。"
      },
      setup: {
        id: "setup",
        title: "设置步骤",
        content: [
          "**命令行版在 Linux 和 macOS 上用一个脚本即可安装。** 以下步骤来自 README。"
        ],
        numberedItems: [
          "运行 `curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh`；也可以先查看脚本内容。",
          "用 `mold run \"提示词\"` 生成；模型在首次使用时下载。",
          "运行 `mold serve` 启动服务器。",
          "要使用另一台机器的 GPU，用 `mold host invite` 和 `mold host add` 配对。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "配置要求",
        content: [
          "**本地生成需要 NVIDIA CUDA GPU 或 Apple Silicon Mac；所需显存取决于模型。**"
        ],
        columns: [
          "项目",
          "来源的说法"
        ],
        rows: [
          {
            "项目": "GPU",
            "来源的说法": "NVIDIA CUDA（按 GPU 世代提供压缩包）或 Apple Silicon Metal"
          },
          {
            "项目": "显存",
            "来源的说法": "约 5 GB（FLUX.2 Klein Q4）至约 26 GB（FLUX.1 Dev BF16），默认模式"
          },
          {
            "项目": "Mac 应用",
            "来源的说法": "Mold Studio：Apple Silicon，macOS 26+；Mold Desktop：macOS 12+"
          },
          {
            "项目": "Windows",
            "来源的说法": "已发布安装包：仅 CPU 和远程主机；CUDA 需要构建方法"
          },
          {
            "项目": "远程主机",
            "来源的说法": "通过局域网、Tailscale 或 RunPod 连接的其他机器；自动云端创建会产生付费主机"
          },
          {
            "项目": "模型",
            "来源的说法": "首次使用时从 Hugging Face 或 Civitai 等目录下载；大小各异"
          },
          {
            "项目": "ffmpeg",
            "来源的说法": "直接使用二进制文件安装时，逐帧视频放大需要主机上有 ffmpeg"
          }
        ],
        note: "来源：README 和模型页面，查阅于 2026 年 12 月 25 日。"
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "硬件要求",
        items: [
          "显存约 4 至 6 GB：FLUX.2 Klein Q4 或 Stable Diffusion 1.5。",
          "约 8 至 10 GB：FLUX.1 Dev 或 Schnell 的 Q4，或 Z-Image Turbo Q4。",
          "约 12 至 16 GB：Q6、Q8 等更高量化，或 Qwen-Image Q4。",
          "完整 BF16 权重需要更多：默认模式下 FLUX.1 Dev 约 26 GB。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自开发方页面和代码仓库。**"
        ],
        items: [
          "**图像。** 文生图、图像编辑、局部重绘、ControlNet、LoRA、参考图、透明背景、提示词扩写和放大。",
          "**视频与音频。** 使用 LTX Video、Wan 和 MiniMax H3 的文生视频和图生视频、序列、片段续写，以及带生成音频的 MP4 输出。",
          "**3D。** 用 Hunyuan3D 从单张图或多视角生成网格，保存为二进制 glTF，可导出为 OBJ、STL 或 PLY。",
          "**多台机器。** 本地、局域网、Tailscale 和 RunPod 主机，共用一个资料库和任务队列。",
          "**界面。** 命令行、桌面应用、网页工作室、REST 和 SSE API、Discord 机器人，以及 iPhone 和 Android 配套应用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` 以固定种子生成图像。",
          "加上 `--image` 和源文件即可编辑已有图片。",
          "LTX Video 模型把提示词或图片变成视频；Hunyuan3D 模型生成网格。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "显存不足：加 `--offload`，改用 `:q4` 等更小量化，降低宽高，避免使用 `--eager`。",
          "配对报错 426：用 `mold host invite` 和 `mold host add` 重新配对。",
          "需授权的 Hugging Face 模型无法下载：设置 `HF_TOKEN`。",
          "Windows 拦截自签名安装包：先核对并信任发布页提供的证书。",
          "仅装二进制时视频放大失败：缺少 ffmpeg 和 ffprobe。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与网络使用",
        content: [
          "**2026 年 10 月 11 日生效的隐私页面称，Mold 项目不为这些应用运营中央账号服务、托管生成服务、广告网络或分析服务。** 网站不加载第三方分析脚本；页面称早期文档版本曾加载 Google Analytics，现已移除。",
          "应用直接连接你添加的服务器，提示词、设置和图像发往这些服务器。同一页面称，浏览或下载模型时，Mold 服务器可能联系 Hugging Face 和 Civitai，TestFlight 由 Apple 处理。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发者的说法。源代码以 MIT 许可公开。页面未提及公司、地址或国家。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**使用 Apple Silicon 的 Mac 用户**，想要一个在本机生成图像和视频的原生应用。",
          "**拥有 NVIDIA GPU 的人**，想用同一个命令行工具、API 和资料库管理多个模型。",
          "**有闲置 GPU 机器的用户**，想从笔记本、手机或 Discord 操控它。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "用节点搭建图像工作流的界面"
          },
          {
            "应用": "[Stable Diffusion WebUI Forge](/zh/power-local-llm/stable-diffusion-forge-review)",
            "平台": "Linux、macOS、Windows",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "资源占用更低的 Stable Diffusion WebUI 优化分支"
          },
          {
            "应用": "[DiffusionBee](/zh/power-local-llm/diffusionbee-review)",
            "平台": "macOS",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "一键安装的本地 Stable Diffusion Mac 应用"
          },
          {
            "应用": "[Draw Things](/zh/power-local-llm/draw-things-review)",
            "平台": "macOS、iOS",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "设备端图像生成，云计算为可选付费"
          }
        ],
        note: "选择前请在各应用自己的页面核对最新价格、许可和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Mold 能在 Windows 上用吗？",
            a: "据 README，已发布的 Windows 安装包是仅支持 CPU 和远程主机的自签名构建，本地 CUDA 生成需要桌面指南中的构建方法。它可以操控别处的 GPU 机器。"
          },
          {
            q: "Mold 需要 GPU 吗？",
            a: "据 README，本地生成需要 NVIDIA CUDA 或 Apple Silicon Metal。无 GPU 的命令行和桌面构建可以把任务发送到远程 GPU 主机。"
          },
          {
            q: "Mold 会把我的提示词发到别处吗？",
            a: "据隐私页面，应用把提示词发送到你添加的服务器，项目方不会收到这些流量。服务器可能为浏览或下载模型而联系 Hugging Face 或 Civitai。"
          },
          {
            q: "Mold 商业使用免费吗？",
            a: "代码为 MIT，但每个模型保留自己的许可；README 称 Qwen Image 2.1 为非商业，并将 InsightFace 身份权重限于非商业研究。请查看每个模型页面。"
          },
          {
            q: "Mold 的最新版本是什么？",
            a: "GitHub 上的最新发布是 [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)，于 2026 年 10 月 31 日发布。核查于 2026 年 12 月 25 日。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Mold 是一个免费的 MIT 许可引擎，在你自己的 NVIDIA 或 Apple Silicon GPU 上生成图像、视频和 3D 网格，带有命令行、桌面应用、网页工作室和 API，隐私页面的说明也很具体。另一方面，本地生成需要 CUDA 或 Metal，已发布的 Windows 安装包只能连接远程主机，Mac Studio 应用需要 macOS 26，模型许可各不相同且部分为非商业，开发者没有具名，关于速度、质量和隐私的说法全部出自开发者本人。它适合拥有受支持 GPU 且能接受这些限制的人；想换条路的读者可以对比 [ComfyUI](/zh/power-local-llm/comfyui-review) 或 [Stable Diffusion WebUI Forge](/zh/power-local-llm/stable-diffusion-forge-review)。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Mold 网站](https://utensils.io/mold/)和[模型页面](https://utensils.io/mold/models/) — 产品说明、模型和显存指南，核查于 2026 年 12 月 25 日。",
          "[Mold 隐私页面](https://utensils.io/mold/privacy) — 数据处理，2026 年 10 月 11 日生效。",
          "[GitHub 上的 Mold](https://github.com/utensils/mold) — README、MIT 许可以及 [v0.37.0 发布](https://github.com/utensils/mold/releases/tag/v0.37.0)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[ComfyUI](/zh/power-local-llm/comfyui-review) — 用于本地图像生成的节点式界面。",
          "[Stable Diffusion WebUI Forge](/zh/power-local-llm/stable-diffusion-forge-review) — Stable Diffusion WebUI 的优化分支。",
          "[DiffusionBee](/zh/power-local-llm/diffusionbee-review) — 一键安装的本地 Stable Diffusion Mac 应用。",
          "[Draw Things](/zh/power-local-llm/draw-things-review) — 面向 Mac 和 iPhone 的设备端图像生成。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    theme: "Image & Video Generation",
    title: "Mold: مولّد صور وفيديو محلي ومجاني",
    seoTitle: "Mold: مولّد صور وفيديو محلي ومجاني",
    intro: "[Mold](https://utensils.io/mold/) مولّد صور وفيديو مجاني بترخيص MIT مكتوب بلغة Rust، يعمل على وحدة رسوميات NVIDIA أو Apple Silicon لديك، ويأتي مع سطر أوامر وتطبيقات سطح مكتب واستوديو ويب وواجهة API. صدر الإصدار 0.37.0 في 31 أكتوبر 2026.",
    metaDescription: "Mold مولّد صور وفيديو مجاني ومفتوح المصدر يعمل على بطاقة NVIDIA CUDA أو Apple Silicon لديك. متطلبات العتاد والخصوصية والبدائل.",
    twitterDescription: "Mold مولّد صور وفيديو مجاني ومفتوح المصدر يعمل على بطاقة NVIDIA CUDA أو Apple Silicon لديك. متطلبات العتاد والخصوصية والبدائل.",
    audience: "المبدعون والمطورون الذين يريدون معرفة ما يحتاجه Mold وتكلفته وكيف يعمل توليده المحلي وتعامله مع البيانات، وما تتركه المصادر دون تأكيد.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Mold",
    targetKeywords: [
      "مراجعة mold",
      "mold مولد صور محلي",
      "mold flux محلي",
      "mold utensils",
      "mold مقابل comfyui",
      "توليد صور وفيديو محلي rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold (الإصدار 0.37.0) مولّد صور وفيديو مجاني ومفتوح المصدر يعمل على وحدة رسوميات NVIDIA CUDA أو Apple Silicon لديك.** تُنزَّل النماذج عند أول استخدام، ويتشارك سطر الأوامر وتطبيقات سطح المكتب واستوديو الويب وواجهة API محركًا واحدًا.",
    quickAnswerTop: {
      ar: {
        question: "ماذا أحتاج لتشغيل Mold؟",
        answer: "وحدة رسوميات NVIDIA تدعم CUDA أو جهاز Mac بمعالج Apple Silicon للتوليد المحلي. وبدونهما يستطيع Mold تشغيل جهاز آخر لديه وحدة رسوميات. تعتمد ذاكرة الفيديو المطلوبة على النموذج، وتبدأ بحسب صفحة النماذج من نحو 5 غيغابايت لأصغر نسخة من FLUX.2.",
        bullets: [
          "Mac: يتطلب Mold Studio معالج Apple Silicon ونظام macOS 26 أو أحدث؛ ويعمل Mold Desktop على macOS 12 أو أحدث.",
          "Windows: بحسب README يعمل المثبّت المنشور مع المعالج والمضيفين البعيدين فقط.",
          "Linux: يختار سكربت التثبيت إصدار CUDA أو إصدارًا بلا وحدة رسوميات إذا لم تُرَ وحدة NVIDIA.",
          "التكلفة: مجاني بترخيص MIT؛ ويحتفظ كل نموذج بترخيصه الخاص."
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
        label: "قبل تثبيت Mold",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Mold؟",
        anchor: "what-is-mold"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "الإعداد",
        anchor: "setup"
      },
      {
        label: "ما تحتاجه",
        anchor: "requirements"
      },
      {
        label: "متطلبات العتاد",
        anchor: "model-by-vram"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "طريقة الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية واستخدام الشبكة",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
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
            text: "Mold برنامج يولّد الصور والفيديو والشبكات ثلاثية الأبعاد على بطاقة الرسوميات لديك، مع سطر أوامر وتطبيقات سطح مكتب وصفحة ويب."
          },
          {
            type: "plain-terms",
            text: "تثبّته وتختار نموذجًا يناسب ذاكرة الفيديو لديك فينزّل النموذج عند أول استخدام؛ وبحسب المطوّر لا يشغّل خدمة حسابات ولا تحليلات."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 0.37.0 في 31 أكتوبر 2026، وأُنشئ المستودع في 12 مارس 2026.",
          "الترخيص: MIT للشيفرة؛ وتحتفظ أوزان النماذج بتراخيصها، فمثلًا Qwen Image 2.1 غير تجاري.",
          "العتاد: NVIDIA CUDA أو Apple Silicon Metal للتوليد المحلي؛ ويمكن لأجهزة أخرى العمل كمضيفين بعيدين.",
          "الواجهات: سطر أوامر وتطبيقات سطح مكتب واستوديو ويب وواجهة REST وSSE وبوت Discord وتطبيقات مرافقة للهاتف."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق Mold عمليًا؛ وتستند هذه المراجعة إلى مصادر منشورة. أرقام السرعة والجودة والعتاد صادرة عن المطوّر نفسه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Mold",
        content: "**يولّد Mold محليًا فقط على NVIDIA CUDA أو Apple Silicon، ومثبّت Windows المنشور لا يفعل ذلك.**",
        items: [
          "العتاد: بحسب [README](https://github.com/utensils/mold) يتطلب التوليد المحلي إصدار CUDA أو Metal على macOS؛ وإصدار Windows المنشور يعمل مع المعالج والمضيفين البعيدين فقط، وأرشيف سطح مكتب Linux بلا وحدة رسوميات ويدير أجهزة بعيدة. وتذكر [صفحة النماذج](https://utensils.io/mold/models/) في الوضع الافتراضي نحو 5 غيغابايت من ذاكرة الفيديو لـ FLUX.2 Klein Q4 ونحو 10 غيغابايت لـ FLUX.1 Dev Q4 ونحو 26 غيغابايت لـ FLUX.1 Dev BF16.",
          "Mac والهواتف: يتطلب Mold Studio معالج Apple Silicon وmacOS 26 أو أحدث، ويتطلب Mold Desktop نظام macOS 12 أو أحدث، وتأتي تطبيقات iPhone عبر TestFlight وتطبيق Android ملف APK. مثبّت Windows موقّع ذاتيًا، ويطلب README التحقق من شهادته والوثوق بها أولًا.",
          "التراخيص: الشيفرة بترخيص MIT، لكن أوزان النماذج تحتفظ بتراخيصها. بحسب README يخضع Qwen Image 2.1 لترخيص بحثي غير تجاري، وتقتصر أوزان الهوية من InsightFace على الأبحاث غير التجارية. راجع صفحة كل نموذج قبل الاستخدام التجاري؛ هذه ليست استشارة قانونية.",
          "الوجوه والأشباه: يذكر README صور الهوية ومزامنة الشفاه (lip dub) ضمن الميزات. وقد يتطلب إنشاء صور أو فيديو أو صوت لأشخاص حقيقيين موافقتهم وقد يكون خاضعًا لتنظيم في بلدك؛ هذه ليست استشارة قانونية.",
          "البدائل: [ComfyUI](/ar/power-local-llm/comfyui-review) أو [Stable Diffusion WebUI Forge](/ar/power-local-llm/stable-diffusion-forge-review) أو [DiffusionBee](/ar/power-local-llm/diffusionbee-review) أو [Draw Things](/ar/power-local-llm/draw-things-review) لتوليد الصور محليًا بواجهة مختلفة."
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "ما هو Mold؟",
        content: [
          "**Mold محرّك توليد محلي للصور والفيديو مكتوب بلغة Rust، يوفّر على المحرّك نفسه سطر أوامر وتطبيقات سطح مكتب واستوديو ويب وتطبيقات مرافقة للهاتف وبوت Discord وواجهة API.** بحسب README يدعم FLUX.1 وFLUX.2 وStable Diffusion وZ-Image وQwen-Image وLTX Video وWan وHunyuan3D، وتُنزَّل النماذج تلقائيًا عند أول استخدام.",
          "الشيفرة منشورة في [utensils/mold](https://github.com/utensils/mold) بترخيص MIT. يذكر README المساهمين الرئيسيين، لكن الموقع وصفحة الخصوصية لا يذكران شركة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**Mold متاح للتنزيل مجانًا لأنظمة Mac وWindows وLinux، مع سكربت تثبيت بسطر واحد لسطر الأوامر.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "Mac، Apple Silicon (macOS 26+)",
            "طريقة الحصول عليه": "[Mold Studio for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg)، موقّع وموثّق بحسب README"
          },
          {
            "الخيار": "Mac (macOS 12+)",
            "طريقة الحصول عليه": "[Mold Desktop for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            "الخيار": "Windows (x86_64)",
            "طريقة الحصول عليه": "[Mold for Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe)، موقّع ذاتيًا، المعالج والمضيفون البعيدون فقط"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "[أرشيف سطح المكتب بلا وحدة رسوميات](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz) لأجهزة GPU البعيدة"
          },
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول عليه": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh) يختار إصدارًا متوافقًا ويتحقق من مجموعه الاختباري"
          },
          {
            "الخيار": "iPhone وiPad وAndroid",
            "طريقة الحصول عليه": "تطبيقات iOS عبر TestFlight؛ [ملف APK لنظام Android](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني (MIT)؛ وتختلف تراخيص النماذج"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "الإصدار الذي راجعناه: 0.37.0، صدر في 31 أكتوبر 2026 بحسب [إصدار GitHub](https://github.com/utensils/mold/releases/tag/v0.37.0)، وهو آخر تحديث للمشروع وقت التحقق."
      },
      setup: {
        id: "setup",
        title: "الإعداد",
        content: [
          "**تُثبَّت أداة سطر الأوامر على Linux وmacOS بسكربت واحد.** هذه خطوات README."
        ],
        numberedItems: [
          "شغّل `curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh`، ويمكنك قراءة السكربت أولًا.",
          "ولّد بالأمر `mold run \"your prompt\"`؛ ويُنزَّل النموذج عند أول استخدام.",
          "شغّل `mold serve` لبدء الخادم.",
          "لاستخدام معالج رسومي في جهاز آخر اربط الجهازين بـ `mold host invite` و`mold host add`."
        ]
      },
      requirements: {
        id: "requirements",
        title: "ما تحتاجه",
        content: [
          "**يتطلب التوليد المحلي وحدة رسوميات NVIDIA CUDA أو جهاز Mac بمعالج Apple Silicon؛ وتعتمد ذاكرة الفيديو المطلوبة على النموذج.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "وحدة الرسوميات",
            "ما تقوله المصادر": "NVIDIA CUDA (أرشيفات بحسب جيل وحدة الرسوميات) أو Apple Silicon Metal"
          },
          {
            "البند": "ذاكرة الفيديو",
            "ما تقوله المصادر": "من نحو 5 غيغابايت (FLUX.2 Klein Q4) إلى نحو 26 غيغابايت (FLUX.1 Dev BF16)، الوضع الافتراضي"
          },
          {
            "البند": "تطبيقات Mac",
            "ما تقوله المصادر": "Mold Studio: Apple Silicon وmacOS 26+؛ Mold Desktop: macOS 12+"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "المثبّت المنشور: المعالج والمضيفون البعيدون فقط؛ ويتطلب CUDA وصفة بناء"
          },
          {
            "البند": "المضيفون البعيدون",
            "ما تقوله المصادر": "أجهزة أخرى عبر الشبكة المحلية أو Tailscale أو RunPod؛ والتهيئة السحابية التلقائية تنشئ مضيفًا مدفوعًا"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "تُنزَّل عند أول استخدام من فهارس مثل Hugging Face أو Civitai؛ وتختلف أحجامها"
          },
          {
            "البند": "ffmpeg",
            "ما تقوله المصادر": "مطلوب على المضيف لتكبير الفيديو إطارًا بإطار عند التثبيت من ملفات تنفيذية مجردة"
          }
        ],
        note: "المصادر: README وصفحة النماذج، اطّلعنا عليهما في 25 ديسمبر 2026."
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "متطلبات العتاد",
        items: [
          "نحو 4 إلى 6 GB من ذاكرة الفيديو: FLUX.2 Klein Q4 أو Stable Diffusion 1.5.",
          "نحو 8 إلى 10 GB: FLUX.1 Dev أو Schnell بصيغة Q4، أو Z-Image Turbo Q4.",
          "نحو 12 إلى 16 GB: تكميم أعلى مثل Q6 أو Q8، أو Qwen-Image Q4.",
          "أوزان BF16 الكاملة تحتاج أكثر: نحو 26 GB لنموذج FLUX.1 Dev في الوضع الافتراضي."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**تذكر صفحات المطوّر ومستودعه هذه الميزات.**"
        ],
        items: [
          "**الصور.** تحويل النص إلى صورة وتحرير الصور والتعبئة الجزئية وControlNet وLoRA والصور المرجعية والخلفيات الشفافة وتوسيع الوصف والتكبير.",
          "**الفيديو والصوت.** تحويل النص أو الصورة إلى فيديو عبر LTX Video وWan وMiniMax H3، والتسلسلات ومتابعة المقاطع وإخراج MP4 بصوت مُولَّد.",
          "**ثلاثي الأبعاد.** إنشاء شبكة من صورة واحدة أو عدة زوايا عبر Hunyuan3D، وتُحفظ بصيغة glTF الثنائية وتُصدَّر إلى OBJ أو STL أو PLY.",
          "**عدة أجهزة.** مضيفون محليون وعبر الشبكة المحلية وTailscale وRunPod مع مكتبة موحّدة وقائمة مهام.",
          "**الواجهات.** سطر أوامر وتطبيقات سطح مكتب واستوديو ويب وواجهة REST وSSE وبوت Discord وتطبيقات مرافقة لـ iPhone وAndroid."
        ]
      },
      usage: {
        id: "usage",
        title: "طريقة الاستخدام",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42` ينشئ صورة ببذرة ثابتة.",
          "أضف `--image` مع ملف مصدر لتعديل صورة موجودة.",
          "نماذج LTX Video تحوّل الموجّه أو الصورة إلى فيديو، ونماذج Hunyuan3D تنتج مجسمات."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "نفاد الذاكرة: أضف `--offload` واختر تكميمًا أصغر مثل `:q4` وخفّض العرض والارتفاع وتجنّب `--eager`.",
          "فشل الربط بالخطأ 426: أعد الربط بـ `mold host invite` و`mold host add`.",
          "نموذج مقيّد على Hugging Face لا يُنزَّل: اضبط `HF_TOKEN`.",
          "يحظر Windows المثبّت ذاتي التوقيع: تحقق من شهادة الإصدار وثق بها أولًا.",
          "يفشل تكبير الفيديو مع التثبيت الثنائي وحده: ينقص ffmpeg وffprobe."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية واستخدام الشبكة",
        content: [
          "**تقول صفحة الخصوصية، السارية من 11 أكتوبر 2026، إن مشروع Mold لا يشغّل لهذه التطبيقات خدمة حسابات مركزية ولا خدمة توليد مستضافة ولا شبكة إعلانات ولا خدمة تحليلات.** ولا يحمّل الموقع سكربتات تحليلات من جهات خارجية؛ وتذكر الصفحة أن إصدارات سابقة من التوثيق كانت تحمّل Google Analytics ثم أُزيل.",
          "تتصل التطبيقات مباشرة بالخوادم التي تضيفها، وتذهب الطلبات والإعدادات والصور إلى تلك الخوادم. وقد يتصل خادم Mold بـ Hugging Face وCivitai عند تصفّح النماذج أو تنزيلها، وتتولى Apple أمر TestFlight، بحسب الصفحة نفسها."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه عبارات المطوّر. الشيفرة المصدرية عامة بترخيص MIT. لا تذكر الصفحة شركة ولا عنوانًا ولا بلدًا."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو Mac بمعالج Apple Silicon** الذين يريدون تطبيقًا أصليًا يولّد الصور والفيديو على الجهاز.",
          "**أصحاب وحدة رسوميات NVIDIA** الذين يريدون أداة سطر أوامر وواجهة API ومكتبة واحدة لعدة نماذج.",
          "**من لديهم جهاز GPU فارغ** ويريدون تشغيله من حاسوب محمول أو هاتف أو Discord."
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
          "الفرق الأبرز"
        ],
        rows: [
          {
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأبرز": "واجهة عقد لبناء مسارات عمل الصور"
          },
          {
            "التطبيق": "[Stable Diffusion WebUI Forge](/ar/power-local-llm/stable-diffusion-forge-review)",
            "المنصات": "Linux وmacOS وWindows",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "نسخة محسّنة من Stable Diffusion WebUI بموارد أقل"
          },
          {
            "التطبيق": "[DiffusionBee](/ar/power-local-llm/diffusionbee-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "تطبيق Mac بنقرة واحدة لـ Stable Diffusion محليًا"
          },
          {
            "التطبيق": "[Draw Things](/ar/power-local-llm/draw-things-review)",
            "المنصات": "macOS وiOS",
            "السعر / الترخيص": "مجاني مع خيارات مدفوعة / مغلق المصدر",
            "الفرق الأبرز": "توليد صور على الجهاز مع حوسبة سحابية مدفوعة اختيارية"
          }
        ],
        note: "قارن السعر والترخيص والمنصات في صفحة كل تطبيق قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Mold على Windows؟",
            a: "بحسب README مثبّت Windows المنشور إصدار موقّع ذاتيًا للمعالج والمضيفين البعيدين فقط، ويتطلب التوليد المحلي عبر CUDA وصفة بناء من دليل سطح المكتب. ويمكنه تشغيل جهاز GPU في مكان آخر."
          },
          {
            q: "هل يحتاج Mold إلى وحدة رسوميات؟",
            a: "بحسب README يتطلب التوليد المحلي NVIDIA CUDA أو Apple Silicon Metal. ويمكن لإصدار سطر الأوامر وسطح المكتب بلا وحدة رسوميات إرسال المهام إلى مضيف GPU بعيد."
          },
          {
            q: "هل يرسل Mold طلباتي إلى مكان ما؟",
            a: "بحسب صفحة الخصوصية ترسل التطبيقات الطلبات إلى الخوادم التي تضيفها ولا يتلقى المشروع تلك الحركة. وقد يتصل الخادم بـ Hugging Face أو Civitai لتصفّح النماذج أو تنزيلها."
          },
          {
            q: "هل Mold مجاني للاستخدام التجاري؟",
            a: "الشيفرة بترخيص MIT، لكن كل نموذج يحتفظ بترخيصه؛ ويصف README نموذج Qwen Image 2.1 بأنه غير تجاري ويقصر أوزان الهوية من InsightFace على الأبحاث غير التجارية. راجع صفحة كل نموذج."
          },
          {
            q: "ما أحدث إصدار من Mold؟",
            a: "أحدث إصدار على GitHub هو [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)، صدر في 31 أكتوبر 2026. تم التحقق في 25 ديسمبر 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Mold محرّك مجاني بترخيص MIT يولّد الصور والفيديو والشبكات ثلاثية الأبعاد على وحدة رسوميات NVIDIA أو Apple Silicon لديك، مع سطر أوامر وتطبيقات سطح مكتب واستوديو ويب وواجهة API، وصفحة خصوصيته محددة. في المقابل يتطلب التوليد المحلي CUDA أو Metal، ومثبّت Windows المنشور يخدم المضيفين البعيدين فقط، وتطبيق Mac Studio يتطلب macOS 26، وتختلف تراخيص النماذج وبعضها غير تجاري، والمطوّر غير مسمّى، وكل عبارة عن السرعة والجودة والخصوصية هي منه هو. يناسب من لديهم وحدة رسوميات مدعومة ويقبلون هذه الحدود؛ ومن يريد طريقًا آخر يمكنه مقارنة [ComfyUI](/ar/power-local-llm/comfyui-review) أو [Stable Diffusion WebUI Forge](/ar/power-local-llm/stable-diffusion-forge-review)."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Mold](https://utensils.io/mold/) و[صفحة النماذج](https://utensils.io/mold/models/) — وصف المنتج والنماذج ودليل ذاكرة الفيديو، تم التحقق منها في 25 ديسمبر 2026.",
          "[صفحة خصوصية Mold](https://utensils.io/mold/privacy) — معالجة البيانات، سارية من 11 أكتوبر 2026.",
          "[Mold على GitHub](https://github.com/utensils/mold) — README وترخيص MIT و[إصدار v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[ComfyUI](/ar/power-local-llm/comfyui-review) — واجهة قائمة على العقد لتوليد الصور محليًا.",
          "[Stable Diffusion WebUI Forge](/ar/power-local-llm/stable-diffusion-forge-review) — نسخة محسّنة من Stable Diffusion WebUI.",
          "[DiffusionBee](/ar/power-local-llm/diffusionbee-review) — تطبيق Mac بنقرة واحدة لـ Stable Diffusion محليًا.",
          "[Draw Things](/ar/power-local-llm/draw-things-review) — توليد صور على الجهاز لأجهزة Mac وiPhone.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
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
    theme: "Image & Video Generation",
    title: "Mold: 무료 로컬 이미지·영상 생성기",
    seoTitle: "Mold: 무료 로컬 이미지·영상 생성기",
    intro: "[Mold](https://utensils.io/mold/)는 Rust로 작성된 무료 MIT 라이선스 이미지·영상 생성 도구로, 내 NVIDIA 또는 Apple Silicon GPU에서 실행되며 명령줄, 데스크톱 앱, 웹 스튜디오, API를 갖추고 있습니다. 버전 0.37.0은 2026년 10월 31일에 공개되었습니다.",
    metaDescription: "Mold는 내 NVIDIA CUDA 또는 Apple Silicon GPU에서 실행되는 무료 오픈소스 이미지·영상 생성기입니다. 하드웨어 요건, 개인정보, 대안을 다룹니다.",
    twitterDescription: "Mold는 내 NVIDIA CUDA 또는 Apple Silicon GPU에서 실행되는 무료 오픈소스 이미지·영상 생성기입니다. 하드웨어 요건, 개인정보, 대안을 다룹니다.",
    audience: "Mold에 무엇이 필요한지, 비용은 얼마인지, 로컬 생성과 데이터를 어떻게 다루는지, 출처가 확인하지 못한 주장은 무엇인지 알고 싶은 창작자와 개발자를 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Mold 리뷰",
    targetKeywords: [
      "mold 리뷰",
      "mold 로컬 이미지 생성",
      "mold flux 로컬",
      "mold utensils",
      "mold comfyui 비교",
      "로컬 이미지 영상 생성 rust",
      "mold apple silicon"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU with CUDA",
      "Apple Silicon Mac"
    ],
    leadAnswerBlock: "**Mold(버전 0.37.0)는 내 NVIDIA CUDA 또는 Apple Silicon GPU에서 실행되는 무료 오픈소스 이미지·영상 생성 도구입니다.** 모델은 처음 사용할 때 내려받고, 명령줄·데스크톱 앱·웹 스튜디오·API가 하나의 엔진을 공유합니다.",
    quickAnswerTop: {
      ko: {
        question: "Mold를 쓰려면 무엇이 필요한가요?",
        answer: "로컬 생성에는 CUDA를 지원하는 NVIDIA GPU나 Apple Silicon Mac이 필요합니다. 없으면 GPU가 있는 다른 기기를 Mold로 제어할 수 있습니다. 필요한 비디오 메모리는 모델에 따라 다르며, 모델 페이지에 따르면 가장 작은 FLUX.2 변형이 약 5GB부터입니다.",
        bullets: [
          "Mac: Mold Studio는 Apple Silicon과 macOS 26 이상이 필요하고, Mold Desktop은 macOS 12 이상에서 동작합니다.",
          "Windows: README에 따르면 공개된 설치 파일은 CPU와 원격 호스트 전용입니다.",
          "Linux: 설치 스크립트가 CUDA 빌드를 고르고, NVIDIA GPU가 보이지 않으면 GPU 없는 빌드를 고릅니다.",
          "비용: 무료(MIT 라이선스). 각 모델은 자체 라이선스를 유지합니다."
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
        label: "Mold를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Mold란?",
        anchor: "what-is-mold"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "설정 방법",
        anchor: "setup"
      },
      {
        label: "필요한 사양",
        anchor: "requirements"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "model-by-vram"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보 보호와 네트워크 사용",
        anchor: "privacy"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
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
            text: "Mold는 내 그래픽 카드에서 이미지, 영상, 3D 메시를 생성하는 프로그램으로, 명령줄, 데스크톱 앱, 웹 페이지를 갖추고 있습니다."
          },
          {
            type: "plain-terms",
            text: "설치한 뒤 비디오 메모리에 맞는 모델을 고르면 처음 쓸 때 모델을 내려받습니다. 개발자에 따르면 계정 서비스나 분석은 운영하지 않습니다."
          }
        ],
        items: [
          "유지 관리: 버전 0.37.0은 2026년 10월 31일에 공개되었고 저장소는 2026년 3월 12일에 만들어졌습니다.",
          "라이선스: 코드는 MIT. 모델 가중치는 각자 라이선스를 유지하며, 예컨대 Qwen Image 2.1은 비상업용입니다.",
          "하드웨어: 로컬 생성에는 NVIDIA CUDA 또는 Apple Silicon Metal이 필요하며, 다른 기기를 원격 호스트로 쓸 수 있습니다.",
          "인터페이스: 명령줄, 데스크톱 앱, 웹 스튜디오, REST·SSE API, Discord 봇, 휴대폰 컴패니언 앱."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Mold을(를) 직접 테스트하지 않았으며, 이 리뷰는 공개된 자료를 바탕으로 합니다. 속도, 품질, 하드웨어 수치는 개발사가 밝힌 값입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Mold를 설치하기 전에",
        content: "**Mold는 NVIDIA CUDA나 Apple Silicon에서만 로컬 생성하며, 공개된 Windows 설치 파일은 그렇지 않습니다.**",
        items: [
          "하드웨어: [README](https://github.com/utensils/mold)에 따르면 로컬 생성에는 CUDA 빌드 또는 macOS의 Metal이 필요합니다. 공개된 Windows 빌드는 CPU와 원격 호스트 전용이고, Linux 데스크톱 아카이브는 GPU 없이 원격 기기를 제어합니다. [모델 페이지](https://utensils.io/mold/models/)는 기본 모드에서 FLUX.2 Klein Q4가 약 5GB, FLUX.1 Dev Q4가 약 10GB, FLUX.1 Dev BF16이 약 26GB의 비디오 메모리를 쓴다고 적고 있습니다.",
          "Mac과 휴대폰: Mold Studio는 Apple Silicon과 macOS 26 이상, Mold Desktop은 macOS 12 이상이 필요하고, iPhone 앱은 TestFlight로 제공되며 Android 앱은 APK입니다. Windows 설치 파일은 자체 서명이어서, README는 먼저 인증서를 확인하고 신뢰하라고 안내합니다.",
          "라이선스: 코드는 MIT지만 모델 가중치는 각자 라이선스를 유지합니다. README에 따르면 Qwen Image 2.1은 비상업 연구 라이선스이고 InsightFace 신원 가중치는 비상업 연구로 제한됩니다. 상업적으로 쓰기 전에 각 모델 페이지를 확인하세요. 법률 자문이 아닙니다.",
          "얼굴과 초상: README는 신원 사진과 립 더빙(lip dub)을 기능으로 꼽습니다. 실존 인물의 이미지, 영상, 음성을 만들 때는 본인의 동의가 필요할 수 있고 거주 지역에서 규제될 수도 있습니다. 법률 자문이 아닙니다.",
          "대안: 인터페이스가 다른 로컬 이미지 생성 도구로 [ComfyUI](/ko/power-local-llm/comfyui-review), [Stable Diffusion WebUI Forge](/ko/power-local-llm/stable-diffusion-forge-review), [DiffusionBee](/ko/power-local-llm/diffusionbee-review), [Draw Things](/ko/power-local-llm/draw-things-review)이 있습니다."
        ]
      },
      overview: {
        id: "what-is-mold",
        title: "Mold란?",
        content: [
          "**Mold는 Rust로 작성된 로컬 이미지·영상 생성 엔진으로, 같은 엔진 위에 명령줄, 데스크톱 앱, 웹 스튜디오, 휴대폰 컴패니언 앱, Discord 봇, API를 제공합니다.** README에 따르면 FLUX.1, FLUX.2, Stable Diffusion, Z-Image, Qwen-Image, LTX Video, Wan, Hunyuan3D를 지원하며 모델은 처음 쓸 때 자동으로 내려받습니다.",
          "코드는 [utensils/mold](https://github.com/utensils/mold)에 MIT 라이선스로 공개되어 있습니다. README는 핵심 기여자를 언급하지만, 사이트와 개인정보 페이지는 회사 이름을 밝히지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**Mold는 Mac, Windows, Linux용으로 무료로 내려받을 수 있으며, 명령줄용 한 줄 설치 스크립트도 있습니다.**"
        ],
        columns: [
          "옵션",
          "입수 방법"
        ],
        rows: [
          {
            "옵션": "Mac, Apple Silicon(macOS 26+)",
            "입수 방법": "[Mold Studio for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-Studio-macos-arm64.dmg), README에 따르면 서명 및 공증됨"
          },
          {
            "옵션": "Mac(macOS 12+)",
            "입수 방법": "[Mold Desktop for Mac](https://github.com/utensils/mold/releases/latest/download/Mold-macos-arm64.dmg)"
          },
          {
            "옵션": "Windows(x86_64)",
            "입수 방법": "[Mold for Windows](https://github.com/utensils/mold/releases/latest/download/Mold-windows-x64-self-signed.exe), 자체 서명, CPU와 원격 호스트만"
          },
          {
            "옵션": "Linux",
            "입수 방법": "원격 GPU 기기용 [GPU 없는 데스크톱 아카이브](https://github.com/utensils/mold/releases/latest/download/mold-desktop-x86_64-unknown-linux-gnu-cpu.tar.gz)"
          },
          {
            "옵션": "명령줄",
            "입수 방법": "[install.sh](https://raw.githubusercontent.com/utensils/mold/main/install.sh)가 호환되는 빌드를 고르고 체크섬을 검증"
          },
          {
            "옵션": "iPhone, iPad, Android",
            "입수 방법": "iOS 앱은 TestFlight로 제공, [Android APK](https://github.com/utensils/mold/releases/latest/download/Mold-android.apk)"
          },
          {
            "옵션": "가격",
            "입수 방법": "무료(MIT), 모델 라이선스는 모델마다 다름"
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[utensils.io/mold](https://utensils.io/mold/)"
          },
          {
            "옵션": "개인정보 처리방침",
            "입수 방법": "[utensils.io/mold/privacy](https://utensils.io/mold/privacy)"
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "[github.com/utensils/mold](https://github.com/utensils/mold)"
          }
        ],
        note: "확인한 버전: 0.37.0. [GitHub 릴리스](https://github.com/utensils/mold/releases/tag/v0.37.0)에 따르면 2026년 10월 31일에 공개되었으며, 확인 시점의 프로젝트 최신 업데이트입니다."
      },
      setup: {
        id: "setup",
        title: "설정 방법",
        content: [
          "**Linux와 macOS에서는 스크립트 하나로 명령줄 버전이 설치됩니다.** 아래는 README의 단계입니다."
        ],
        numberedItems: [
          "`curl -fsSL https://raw.githubusercontent.com/utensils/mold/main/install.sh | sh`를 실행합니다. 원하면 스크립트를 먼저 읽어 보세요.",
          "`mold run \"프롬프트\"`로 생성합니다. 모델은 처음 사용할 때 내려받습니다.",
          "`mold serve`로 서버를 시작합니다.",
          "다른 컴퓨터의 GPU를 쓰려면 `mold host invite`와 `mold host add`로 페어링합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요한 사양",
        content: [
          "**로컬 생성에는 NVIDIA CUDA GPU나 Apple Silicon Mac이 필요하며, 필요한 비디오 메모리는 모델에 따라 다릅니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "GPU",
            "출처의 설명": "NVIDIA CUDA(GPU 세대별 아카이브) 또는 Apple Silicon Metal"
          },
          {
            "항목": "비디오 메모리",
            "출처의 설명": "약 5GB(FLUX.2 Klein Q4)부터 약 26GB(FLUX.1 Dev BF16)까지, 기본 모드"
          },
          {
            "항목": "Mac 앱",
            "출처의 설명": "Mold Studio: Apple Silicon, macOS 26+, Mold Desktop: macOS 12+"
          },
          {
            "항목": "Windows",
            "출처의 설명": "공개 설치 파일: CPU와 원격 호스트만, CUDA에는 빌드 방법이 필요"
          },
          {
            "항목": "원격 호스트",
            "출처의 설명": "LAN, Tailscale, RunPod를 통한 다른 기기, 클라우드 자동 프로비저닝은 유료 호스트를 만듦"
          },
          {
            "항목": "모델",
            "출처의 설명": "처음 쓸 때 Hugging Face나 Civitai 같은 카탈로그에서 내려받음, 크기는 다양"
          },
          {
            "항목": "ffmpeg",
            "출처의 설명": "원시 바이너리로 설치한 경우 프레임 단위 영상 업스케일을 위해 호스트에 필요"
          }
        ],
        note: "출처: README와 모델 페이지(2026년 12월 25일 확인)."
      },
      modelsByVram: {
        id: "model-by-vram",
        title: "하드웨어 요구 사항",
        items: [
          "비디오 메모리 약 4~6 GB: FLUX.2 Klein Q4 또는 Stable Diffusion 1.5.",
          "약 8~10 GB: FLUX.1 Dev 또는 Schnell의 Q4, 또는 Z-Image Turbo Q4.",
          "약 12~16 GB: Q6, Q8 같은 높은 양자화 또는 Qwen-Image Q4.",
          "BF16 전체 가중치는 더 필요합니다. 기본 모드에서 FLUX.1 Dev는 약 26 GB입니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**아래 기능은 개발사 페이지와 저장소에 나와 있습니다.**"
        ],
        items: [
          "**이미지.** 텍스트-이미지, 이미지 편집, 인페인팅, ControlNet, LoRA, 참조 이미지, 투명 배경, 프롬프트 확장, 업스케일.",
          "**영상과 오디오.** LTX Video, Wan, MiniMax H3를 이용한 텍스트-영상·이미지-영상, 시퀀스, 클립 이어 만들기, 생성 오디오가 들어간 MP4 출력.",
          "**3D.** Hunyuan3D로 단일 이미지나 여러 시점에서 메시를 만들고, 바이너리 glTF로 저장하며 OBJ, STL, PLY로 내보낼 수 있습니다.",
          "**여러 기기.** 로컬, LAN, Tailscale, RunPod 호스트를 하나의 라이브러리와 작업 대기열로 다룹니다.",
          "**인터페이스.** 명령줄, 데스크톱 앱, 웹 스튜디오, REST·SSE API, Discord 봇, iPhone·Android 컴패니언 앱."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "`mold run flux-dev:q4 \"a lighthouse at dusk\" --seed 42`는 시드를 고정해 이미지를 만듭니다.",
          "`--image`에 원본 파일을 지정하면 기존 그림을 편집합니다.",
          "LTX Video 모델은 프롬프트나 그림을 영상으로, Hunyuan3D 모델은 메시로 만듭니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "메모리 부족: `--offload`를 추가하고 `:q4` 같은 작은 양자화를 고른 뒤 가로·세로를 줄이고 `--eager`는 피합니다.",
          "페어링이 426 오류로 실패하면 `mold host invite`와 `mold host add`로 다시 연결합니다.",
          "접근 제한 Hugging Face 모델이 내려받아지지 않으면 `HF_TOKEN`을 설정합니다.",
          "Windows가 자체 서명 설치 파일을 막으면 릴리스의 인증서를 먼저 확인하고 신뢰합니다.",
          "바이너리만 설치한 경우 영상 업스케일이 실패하면 ffmpeg와 ffprobe가 없는 것입니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보 보호와 네트워크 사용",
        content: [
          "**2026년 10월 11일 시행된 개인정보 페이지에 따르면 Mold 프로젝트는 이 앱들을 위해 중앙 계정 서비스, 호스팅 생성 서비스, 광고 네트워크, 분석 서비스를 운영하지 않습니다.** 웹사이트는 제3자 분석 스크립트를 불러오지 않으며, 페이지에 따르면 이전 문서 버전은 Google Analytics를 불러왔으나 제거되었습니다.",
          "앱은 사용자가 추가한 서버에 직접 연결하며, 프롬프트, 설정, 이미지는 그 서버로 갑니다. 같은 페이지에 따르면 모델을 둘러보거나 내려받을 때 Mold 서버가 Hugging Face와 Civitai에 접속할 수 있고, TestFlight는 Apple이 처리합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자 본인의 서술입니다. 소스는 MIT 라이선스로 공개되어 있습니다. 페이지에는 회사, 주소, 국가가 나오지 않습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**Apple Silicon Mac 사용자**로, 기기에서 이미지와 영상을 만드는 네이티브 앱을 원하는 사람.",
          "**NVIDIA GPU가 있는 사람**으로, 여러 모델을 하나의 명령줄 도구, API, 라이브러리로 다루고 싶은 사람.",
          "**놀고 있는 GPU 기기가 있는 사용자**로, 노트북, 휴대폰, Discord에서 제어하고 싶은 사람."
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
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "노드로 이미지 워크플로를 구성하는 인터페이스"
          },
          {
            "앱": "[Stable Diffusion WebUI Forge](/ko/power-local-llm/stable-diffusion-forge-review)",
            "플랫폼": "Linux, macOS, Windows",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "자원 사용을 줄인 Stable Diffusion WebUI 최적화 포크"
          },
          {
            "앱": "[DiffusionBee](/ko/power-local-llm/diffusionbee-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "원클릭으로 설치하는 로컬 Stable Diffusion Mac 앱"
          },
          {
            "앱": "[Draw Things](/ko/power-local-llm/draw-things-review)",
            "플랫폼": "macOS, iOS",
            "가격 / 라이선스": "프리미엄 / 비공개 소스",
            "주요 차이": "기기 안에서 이미지 생성, 유료 클라우드 연산은 선택"
          }
        ],
        note: "고르기 전에 각 앱의 페이지에서 최신 가격, 라이선스, 지원 플랫폼을 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Mold는 Windows에서 동작하나요?",
            a: "README에 따르면 공개된 Windows 설치 파일은 CPU와 원격 호스트 전용의 자체 서명 빌드이며, 로컬 CUDA 생성에는 데스크톱 가이드의 빌드 방법이 필요합니다. 다른 곳의 GPU 기기를 제어할 수는 있습니다."
          },
          {
            q: "Mold에 GPU가 필요한가요?",
            a: "README에 따르면 로컬 생성에는 NVIDIA CUDA나 Apple Silicon Metal이 필요합니다. GPU 없는 명령줄·데스크톱 빌드는 작업을 원격 GPU 호스트로 보낼 수 있습니다."
          },
          {
            q: "Mold는 내 프롬프트를 어딘가로 보내나요?",
            a: "개인정보 페이지에 따르면 앱은 프롬프트를 사용자가 추가한 서버로 보내며 프로젝트 쪽은 그 트래픽을 받지 않습니다. 서버는 모델을 둘러보거나 내려받기 위해 Hugging Face나 Civitai에 접속할 수 있습니다."
          },
          {
            q: "Mold는 상업적으로 써도 무료인가요?",
            a: "코드는 MIT지만 모델은 각자 라이선스를 유지합니다. README는 Qwen Image 2.1을 비상업용으로 밝히고 InsightFace 신원 가중치를 비상업 연구로 제한합니다. 각 모델 페이지를 확인하세요."
          },
          {
            q: "Mold의 최신 버전은 무엇인가요?",
            a: "GitHub의 최신 릴리스는 [v0.37.0](https://github.com/utensils/mold/releases/tag/v0.37.0)으로 2026년 10월 31일에 공개되었습니다. 2026년 12월 25일에 확인했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Mold는 내 NVIDIA 또는 Apple Silicon GPU에서 이미지, 영상, 3D 메시를 생성하는 무료 MIT 라이선스 엔진으로, 명령줄, 데스크톱 앱, 웹 스튜디오, API를 갖추었고 개인정보 페이지의 설명도 구체적입니다. 반면 로컬 생성에는 CUDA나 Metal이 필요하고, 공개된 Windows 설치 파일은 원격 호스트 전용이며, Mac Studio 앱은 macOS 26이 필요하고, 모델 라이선스가 제각각이며 일부는 비상업용이고, 개발자는 이름을 밝히지 않았으며, 속도, 품질, 개인정보에 관한 모든 서술은 개발자 본인의 것입니다. 지원되는 GPU가 있고 이런 제한을 받아들일 수 있는 사람에게 맞고, 다른 길을 찾는 독자는 [ComfyUI](/ko/power-local-llm/comfyui-review)나 [Stable Diffusion WebUI Forge](/ko/power-local-llm/stable-diffusion-forge-review)와 비교해 볼 수 있습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Mold 웹사이트](https://utensils.io/mold/)와 [모델 페이지](https://utensils.io/mold/models/) — 제품 설명, 모델, 비디오 메모리 가이드. 2026년 12월 25일 확인.",
          "[Mold 개인정보 페이지](https://utensils.io/mold/privacy) — 데이터 처리. 2026년 10월 11일 시행.",
          "[GitHub의 Mold](https://github.com/utensils/mold) — README, MIT 라이선스, [v0.37.0 릴리스](https://github.com/utensils/mold/releases/tag/v0.37.0)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[ComfyUI](/ko/power-local-llm/comfyui-review) — 로컬 이미지 생성을 위한 노드 기반 인터페이스.",
          "[Stable Diffusion WebUI Forge](/ko/power-local-llm/stable-diffusion-forge-review) — Stable Diffusion WebUI의 최적화 포크.",
          "[DiffusionBee](/ko/power-local-llm/diffusionbee-review) — 원클릭으로 설치하는 로컬 Stable Diffusion Mac 앱.",
          "[Draw Things](/ko/power-local-llm/draw-things-review) — Mac과 iPhone에서 기기 안에서 하는 이미지 생성.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
