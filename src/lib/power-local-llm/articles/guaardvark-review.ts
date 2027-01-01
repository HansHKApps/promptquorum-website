// Guaardvark Review: free, MIT-licensed self-hosted AI studio (chat and RAG over your files, screen and coding agents, MCP server, local video, image, music and voice generation) for Linux, Windows 11 (WSL2/Docker) and Apple Silicon
// Slug: guaardvark-review
// Companion to: anythingllm-review (chat and document workspace), comfyui-review (node editor it hands off to), amuse-review (Windows media studio), openmontage-review (agent-driven video production)
// Facts verified 2026-12-24 against guaardvark.com (home, /pricing/, /privacy/, /download/), github.com/guaardvark/guaardvark (README, LICENSE MIT, SECURITY.md, TRADEMARK.md, INSTALL.md, VERSION 3.11.0,
// GitHub API: not archived, repository created 2026-03-11, last push 2026-12-23, release v3.11.0 of 2026-12-22 with notes). Maker: site footer "Albenze, Inc."; LICENSE and TRADEMARK.md name Dean Albenze; no imprint, address or
// governing-law clause found, so no HQ flag. Statements about local processing, telemetry, safety gates and compatibility are the maker's (attributed). The Android app (Google Play, per README) is a remote control
// ("The phone runs no models"), so the Android roundup does not apply.
// Not hands-on tested, no network capture. No hands-on test page exists, so none is linked. Stale-project warning is OFF (last update 2026-12-23).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    originalSource: "https://guaardvark.com",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-en.webp",
    title: "Guaardvark Review: 15 Local Video Models and File Chat",
    seoTitle: "Guaardvark Review: Local Video AI and File Chat",
    intro: "Guaardvark is a free, MIT-licensed AI studio that you install on your own computer to chat with your files, run agents and generate video, images, music and voice on your own GPU. This review covers setup, hardware, local models, usage, common problems, price, privacy and alternatives, based on the repository, documentation and website read on 1 January 2027.",
    metaDescription: "Guaardvark review: a free MIT self-hosted AI studio with 15 local video models, chat with your files and agents. Setup, hardware, privacy and limits.",
    twitterDescription: "Guaardvark review: a free MIT self-hosted AI studio with 15 local video models, chat with your files and agents. Setup, hardware, privacy and limits.",
    audience: "People with an NVIDIA graphics card who are comfortable with a Linux, WSL2 or Docker setup and want one self-hosted app for chat with their files, agents and local video, image, music and voice generation.",
    readTime: "9 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "guaardvark review",
      "guaardvark ai studio",
      "guaardvark install",
      "self-hosted ai studio",
      "local ai video generation",
      "self-hosted rag and agents"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**Guaardvark puts 15 local video models, image, music and voice generation, chat with your own files and desktop agents into one self-hosted studio, according to its maker.** It is free and MIT-licensed, and an NVIDIA card with 16 GB of video memory runs nearly the whole studio, per the maker. Version 3.12.3 was released on 1 January 2027.",
    quickAnswerTop: {
      en: {
        question: "Is Guaardvark worth trying if you want one self-hosted app for chat, agents and local media generation?",
        answer: "Yes, if you have an NVIDIA card with 8 GB of video memory or more and can work with Linux, WSL2 or Docker: one free, MIT-licensed app then covers video, images, music, file chat and agents, per the maker.",
        bullets: [
          "Check the hardware first: the maker lists a CUDA GPU with 8 GB of video memory or more (16 GB recommended for video) and says a machine without an NVIDIA card runs chat and document search, voice, the coding swarm, the video editor and the MCP server only.",
          "Read the install script before you run it: the README installs with a curl-to-bash command and says you can download and read install.sh first; Linux is the primary target, Windows 11 runs through WSL2 or Docker, and Apple Silicon support is partial, per the maker.",
          "Review the optional outbound features: the maker says every outbound path is off until you switch it on, including an install counter, web access and an optional second opinion from Anthropic’s Claude that needs your own API key."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Guaardvark",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Is",
        anchor: "what-is-guaardvark"
      },
      {
        label: "Install and Set Up Guaardvark",
        anchor: "setup"
      },
      {
        label: "Hardware and Platforms",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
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
        label: "Price and Licence",
        anchor: "pricing"
      },
      {
        label: "Privacy and Safety",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvark is a free, MIT-licensed self-hosted AI studio that, according to its maker, runs chat over your files, agents and local video, image, music and voice generation on your own GPU."
          },
          {
            type: "plain-terms",
            text: "You install one app on your own computer, open it in your browser, and the maker says everything from chat to video generation then runs on your machine without cloud accounts or per-use fees."
          }
        ],
        items: [
          "Price: the studio is free and MIT-licensed according to the maker, whose pricing page also names paid extras: packs and, later, a packaged Guaardvark Studio for Windows.",
          "Platforms, per the README: Linux with an NVIDIA GPU is the primary target, Windows 11 runs through WSL2 or Docker Desktop, Apple Silicon is supported with GPU features arriving through Metal, and AMD Radeon cards on Linux use a ROCm Docker image.",
          "Features, per the maker: chat and document search with citations, screen agents on a desktop of their own, parallel coding agents, 15 local video models, image, music and voice generation, LoRA training and a built-in MCP server.",
          "Hardware, per the maker: a CUDA GPU with 8 GB of video memory or more, 16 GB recommended for video; without an NVIDIA card only chat and document search, voice, the coding swarm, the video editor and the MCP server run.",
          "Version covered: 3.12.3 of 1 January 2027; the repository was updated on 1 January 2027 and was created in March 2026.",
          "Maker: the site footer names Albenze, Inc. and the licence file names Dean Albenze; no address was found."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run Guaardvark. Speed, quality, privacy and safety statements are the maker’s."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Guaardvark",
        content: [
          "**According to the maker, Guaardvark is a free download that installs from its GitHub repository with one command on Linux, with other routes for Windows 11, macOS on Apple Silicon and Docker.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[guaardvark.com](https://guaardvark.com)"
          },
          {
            Item: "Download page",
            Link: "[Guaardvark download](https://guaardvark.com/download/)"
          },
          {
            Item: "Source code and releases",
            Link: "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            Item: "Install guide",
            Link: "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            Item: "Android remote app",
            Link: "[Guaardvark Mobile on Google Play](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "Per the README: on Linux with an NVIDIA GPU, run the maker’s curl-to-bash install command, which clones the repository and runs start.sh, then open the app in your browser on port 5173; you can download and read install.sh before running it. Windows 11 needs WSL2 or Docker Desktop. The Android app only controls a Guaardvark machine; the maker says the phone runs no models."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Guaardvark"
        ],
        rows: [
          {
            Attribute: "Version",
            Guaardvark: "3.12.3"
          },
          {
            Attribute: "Last updated",
            Guaardvark: "1 January 2027 (GitHub repository)"
          },
          {
            Attribute: "Licence of the source code",
            Guaardvark: "MIT"
          },
          {
            Attribute: "Price (maker)",
            Guaardvark: "Studio free; paid packs and a later Windows package"
          },
          {
            Attribute: "Operating system",
            Guaardvark: "Linux, Windows 11 (WSL2/Docker), macOS (partial)"
          },
          {
            Attribute: "Where it runs (maker)",
            Guaardvark: "Your own machine, per the maker"
          },
          {
            Attribute: "Works offline (maker)",
            Guaardvark: "Yes once models are downloaded, per the maker"
          },
          {
            Attribute: "Optional online features (maker)",
            Guaardvark: "Install counter, web access, Claude advice"
          },
          {
            Attribute: "Video generation",
            Guaardvark: "Yes, 15 local models (README)"
          },
          {
            Attribute: "Inpainting",
            Guaardvark: "Yes (README)"
          },
          {
            Attribute: "API and MCP server",
            Guaardvark: "Yes, REST API and MCP server (README)"
          },
          {
            Attribute: "Video memory (maker)",
            Guaardvark: "8 GB+ VRAM; 16 GB for the full studio"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "What Guaardvark Is",
        content: [
          "**It is a self-hosted application that bundles several kinds of local AI work behind one web interface, not a single model.** The README calls it the self-hosted AI studio and describes chat with your own files, agents that use a real desktop and browser, parallel coding agents, and video, image, music and voice generation, all running on your own GPU through Ollama, ComfyUI and Guaardvark’s own GPU services.",
          "For documents, the maker describes local retrieval-augmented generation (RAG) on a Postgres vector store with keyword and vector search, reranking, and answers that cite the source file and, for PDFs, the page. The README says PDF layout parsing needs an extra model install and that scanned documents need OCR, which is not installed by default.",
          "The maker’s screen agents control an isolated Ubuntu desktop, see it through a vision model and show every step in chat, and a coding swarm runs several agents in separate git worktrees on Claude Code or fully locally through Ollama. A built-in MCP server with more than 50 tools lets coding assistants such as Claude Code and Cursor drive the app, and desktop, shell and browser tools stay hidden until you allow them.",
          "For media, the README lists 15 local video models across six families, among them Wan 2.2, LTX, HunyuanVideo and CogVideoX, plus image generation and editing, music with vocals, three speech engines, consent-gated voice cloning and LoRA training. The Android app is a remote control: according to the README the phone sends the job and the computer does the work.",
          "The maker is named differently in different places: the site footer says Albenze, Inc., while the licence file and TRADEMARK.md name Dean Albenze. The GitHub account was created in February 2026 and the repository in March 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Install and Set Up Guaardvark",
        content: "**On Linux with an NVIDIA card the installer takes one command.**",
        numberedItems: [
          "On a fresh Ubuntu, run `sudo apt install -y curl git` first.",
          "Run `curl -fsSL https://guaardvark.com/install.sh | bash`; you can read install.sh first. It installs the newest release into ~/guaardvark and runs start.sh ([install guide](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)).",
          "Open http://localhost:5173 in your browser; the installer fetches a chat model that suits the machine.",
          "For pictures and video, pick a model and press Install; it downloads once. A Hugging Face token in .env avoids download rate limits.",
          "Windows 11: run `wsl --install`, then the same command inside Ubuntu. Docker on Linux: `./start-docker.sh --gpu --pull`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware and Platforms",
        content: [
          "**The maker names Linux with one NVIDIA card as the primary target and lists a CUDA GPU with 8 GB of video memory or more, with 16 GB recommended for video generation.** The README’s requirements table also lists Python 3.12, Node.js, PostgreSQL, Redis and Ollama, and says start.sh installs the dependencies on first run."
        ],
        items: [
          "No GPU or no NVIDIA card, per the maker: chat and document search, voice in and out, the coding swarm, the video editor and the MCP server run; the media generators need a supported card.",
          "8 to 12 GB NVIDIA, per the maker: adds vector RAG, screen agents, SD and SDXL-class images, upscaling, music at 12 GB and Wan 2.2 video, with the 5B model from 6 GB and the 14B image-to-video model from 8 GB.",
          "16 GB NVIDIA, per the maker: the whole studio, every image model and every video model except the two larger MiniMax H3 builds, which need 24 and 48 GB.",
          "AMD Radeon on Linux: the maker publishes a ROCm Docker image and says an RX 7900 XTX ran chat, document search, images and Wan 2.2 14B video; Windows 11 runs through WSL2 or Docker Desktop on an NVIDIA card, per the maker.",
          "macOS on Apple Silicon: per the README, supported with GPU features arriving through Metal; INSTALL.md lists what works today, and some features are marked experimental there.",
          "The maker says two of the lowest video floors were measured on a 16 GB card with the memory limited, not on a real 6 or 8 GB card."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Chat models run through Ollama; media models run in ComfyUI and Guaardvark’s own GPU services.**",
        items: [
          "**Chat:** the system picks default Ollama models for your hardware; on a machine without a suitable GPU it uses smaller Qwen models.",
          "**Your own Ollama:** start with `./start.sh --external-ollama` so the scripts leave your server alone.",
          "**Media:** 15 video models, among them Wan 2.2, LTX-2.5 and HunyuanVideo, plus image, music and voice models installed per model.",
          "**Offline:** the maker says it works with the network unplugged once the models are downloaded."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Your files:** drop in PDFs, Word files, spreadsheets or code and ask; answers name the document.",
          "**Music video:** drop in a song, approve the storyboard and the director cuts clips to the beat.",
          "**Coding agents:** a swarm runs up to 20 agents on one repository, each in its own git worktree.",
          "**Coding assistants:** `guaardvark mcp install` connects Claude Code, Cursor and others over MCP.",
          "**Phone:** the free Android app sends jobs to your computer and returns the results."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Running start.sh with sudo:** run it as your normal user; it asks for the password itself.",
          "**pgvector missing:** “extension \"vector\" is not available” means the PostgreSQL extension is not installed; start.sh installs it.",
          "**Too little memory in WSL2:** Ubuntu gets half the PC’s RAM by default; raise it in .wslconfig.",
          "**macOS port 5000:** AirPlay uses it, so the backend runs on 5055.",
          "**Expecting everything on a Mac:** the screen agent is Linux-only and the project has not verified video generation on Metal.",
          "**Expecting image or video without an NVIDIA card:** chat, voice, swarm, video editor and MCP run, the media generators do not ([hardware guide](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md))."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Price and Licence",
        content: [
          "**The studio is free: the maker’s pricing page says it is MIT-licensed, open source and costs nothing.** The same page names paid extras: packs and, later, a packaged Guaardvark Studio for Windows. The README says the MIT licence covers the code, not the name; TRADEMARK.md describes what you may do with the name.",
          "Your own cost is the hardware you choose. The image, video, music and speech models the app downloads come from third parties and carry their own licences, which you should check before using the output commercially."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Safety",
        content: [
          "**The maker says Guaardvark runs on your computer and that your prompts, documents and renders stay on your own machine.** The README adds that every outbound path is declared in one file, egress.json, and stays off until a setting or a person turns it on. What to weigh:"
        ],
        items: [
          "Telemetry: the privacy page says the software sends no usage or crash reports and collects nothing unless you switch on one setting, an install counter that the README says sends a random ID, the version, the operating system family and the install type once a day. The website itself uses Google Analytics, according to the same page.",
          "Optional outbound features, per the README: models download when you install one, web access is a setting that is off by default, and posting to social accounts and cloning a voice wait for your explicit approval.",
          "Claude advice: the README describes an optional feature called Uncle Claude that calls Anthropic’s API and sends nothing without an ANTHROPIC_API_KEY in your environment; with a key it runs when you start it, and two settings that are off by default can send every chat message or scheduled reviews to Anthropic.",
          "Agents and code: the README says screen agents work on an isolated desktop, code the model writes runs without network access unless you switch on web access and its code option, the MCP server hides desktop, shell and browser tools until you allow them, and fixes the app writes for its own code wait for your review.",
          "Installing: the README installs with a curl-to-bash command and says release tags are signed with hardware keys and checked by the installer; you can download and read install.sh first. Treat any script you pipe into a shell with care.",
          "Voice and documents: the app handles your files, prompts and recordings, so check consent before you clone a voice or process other people’s documents, and check the law that applies to you; this is not legal advice.",
          "Security fix in 3.12.3: with Network Access on, another device on your network could approve a tool itself and read or change files. Update if Network Access is on; with it off, the default, the maker says no other device could reach this."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark vs. Alternatives",
        content: [
          "Guaardvark combines what the apps below do separately; if you need only one slice, a specialist app may be simpler to set up."
        ],
        columns: [
          "App",
          "Platforms",
          "Price model and licence",
          "Key difference"
        ],
        rows: [
          {
            App: "Guaardvark",
            Platforms: "Linux, Windows 11, Mac",
            "Price model and licence": "Free, MIT",
            "Key difference": "Chat, agents and media in one app"
          },
          {
            App: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            Platforms: "Mac, Windows, Linux, web",
            "Price model and licence": "Free, MIT",
            "Key difference": "Chat and document workspace"
          },
          {
            App: "[ComfyUI](/power-local-llm/comfyui-review)",
            Platforms: "Mac, Windows, Linux",
            "Price model and licence": "Free, GPL-3.0",
            "Key difference": "Node editor for image and video"
          },
          {
            App: "[Amuse](/power-local-llm/amuse-review)",
            Platforms: "Windows",
            "Price model and licence": "Free, Apache 2.0 source",
            "Key difference": "Windows studio for media generation"
          },
          {
            App: "[OpenMontage](/power-local-llm/openmontage-review)",
            Platforms: "Mac, Windows, Linux",
            "Price model and licence": "Free, AGPL-3.0",
            "Key difference": "Agent-driven video production"
          }
        ],
        note: "Third-party features and prices change; check each project before deciding."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Who makes Guaardvark?",
            a: "The site footer names Albenze, Inc. and describes Guaardvark as a trademark of that company, while the LICENSE file and TRADEMARK.md name Dean Albenze, and the code is on GitHub under the guaardvark account."
          },
          {
            q: "Does Guaardvark run locally?",
            a: "According to the maker, yes: the README says everything runs on your own GPU with no cloud API keys, and the privacy page says the software runs on your computer and keeps prompts, documents and renders on your machine. Optional outbound features exist and are off until you switch them on, including an install counter, web access and an optional Claude second opinion that needs your own API key."
          },
          {
            q: "Is Guaardvark free?",
            a: "The studio is free: the maker’s pricing page says it is MIT-licensed, open source and costs nothing. The same page names paid extras: packs and, later, a packaged Guaardvark Studio for Windows. The README says the MIT licence covers the code, not the name; TRADEMARK.md describes what you may do with the name."
          },
          {
            q: "Does it work on Windows and Mac?",
            a: "Per the README, Linux with an NVIDIA GPU is the primary target. Windows 11 runs it through WSL2 or Docker Desktop on an NVIDIA card, and macOS on Apple Silicon is supported with GPU features arriving through Metal, so some features may be missing there."
          },
          {
            q: "Is there an Android app?",
            a: "The README names Guaardvark Mobile on Google Play, free for Android 8 and newer, with its source in the repository. According to the README the phone runs no models: it sends jobs to your own Guaardvark machine over your network or a Tailscale connection. It is a remote control, not a way to run models on the phone."
          },
          {
            q: "Does it send my files or prompts to the maker?",
            a: "The maker says it sends no usage or crash reports and that nothing leaves your machine unless you turn an outbound feature on; the optional install counter sends a random ID, the version, the operating system family and the install type once a day."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Guaardvark looks like a reasonable option to trial if you have an NVIDIA card, are comfortable with a Linux, WSL2 or Docker setup, and want chat over your files, agents and local video, image, music and voice generation in one self-hosted app, and it has been updated within days of this review.",
          "Points to weigh: the hardware the media features need, Linux as the primary target with Windows through WSL2 or Docker and Apple Silicon partly supported, a project whose repository dates from March 2026, two maker names and third-party models with their own licences. For a single task, such as chat or node-based image work, a specialist tool may be simpler."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Guaardvark website](https://guaardvark.com) — product description, platforms, downloads and footer.",
          "[Guaardvark on GitHub](https://github.com/guaardvark/guaardvark) — source, README, MIT licence, SECURITY.md and TRADEMARK.md. Statements attributed to the README include its linked full guide, docs/guide.md.",
          "[Guaardvark releases](https://github.com/guaardvark/guaardvark/releases) — version 3.12.3 of 1 January 2027 and release notes.",
          "[Install guide](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux, Windows 11 through WSL2, Docker and macOS on Apple Silicon.",
          "[Guaardvark pricing](https://guaardvark.com/pricing/) — free, MIT-licensed core and the maker’s statement on future commercial services.",
          "[Guaardvark privacy page](https://guaardvark.com/privacy/) — local processing, telemetry and website analytics."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — a chat and document workspace for local models.",
          "[ComfyUI Review](/power-local-llm/comfyui-review) — the node-based image and video editor that Guaardvark can hand work to.",
          "[Amuse Review](/power-local-llm/amuse-review) — a Windows studio for local image, video and music generation.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "15 local video models in one studio",
      fact: "Per its maker, Guaardvark ships 15 video models, among them Wan 2.2, LTX-2.5 and HunyuanVideo, that run on your own graphics card.",
      sourceUrl: "https://github.com/guaardvark/guaardvark",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-de.webp",
    title: "Guaardvark-Rezension: 15 lokale Videomodelle und Datei-Chat",
    seoTitle: "Guaardvark-Rezension: Video-KI lokal und Datei-Chat",
    intro: "Guaardvark ist ein kostenloses KI-Studio unter MIT-Lizenz, das Sie auf Ihrem Rechner installieren, um mit eigenen Dateien zu chatten, Agenten auszuführen und Videos, Bilder, Musik und Sprache auf Ihrer GPU zu erzeugen. Diese Rezension behandelt Einrichtung, Hardware, lokale Modelle, Nutzung, häufige Probleme, Preis, Datenschutz und Alternativen anhand von Repository, Dokumentation und Website, gelesen am 1. Januar 2027.",
    metaDescription: "Guaardvark-Rezension: kostenloses MIT-KI-Studio mit 15 lokalen Videomodellen, Chat über Ihre Dateien und Agenten. Einrichtung, Hardware, Datenschutz.",
    twitterDescription: "Guaardvark-Rezension: kostenloses MIT-KI-Studio mit 15 lokalen Videomodellen, Chat über Ihre Dateien und Agenten. Einrichtung, Hardware, Datenschutz.",
    audience: "Besitzer einer NVIDIA-Grafikkarte, die mit einer Einrichtung unter Linux, WSL2 oder Docker vertraut sind und eine selbst gehostete App für Chat mit ihren Dateien, Agenten und lokale Video-, Bild-, Musik- und Sprachgenerierung wünschen.",
    readTime: "9 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "guaardvark rezension",
      "guaardvark ki-studio",
      "guaardvark installieren",
      "selbst gehostetes ki-studio",
      "lokale ki-videogenerierung",
      "selbst gehostetes rag und agenten"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**Guaardvark vereint laut Entwickler 15 lokale Videomodelle, Bild-, Musik- und Spracherzeugung, Chat über eigene Dateien und Desktop-Agenten in einem selbst gehosteten Studio.** Es ist kostenlos und steht unter MIT-Lizenz; eine NVIDIA-Karte mit 16 GB Videospeicher führt laut Entwickler fast das ganze Studio aus. Version 3.12.3 erschien am 1. Januar 2027.",
    quickAnswerTop: {
      de: {
        question: "Lohnt sich Guaardvark, wenn Sie eine selbst gehostete App für Chat, Agenten und lokale Mediengenerierung suchen?",
        answer: "Ja, wenn Sie eine NVIDIA-Karte mit mindestens 8 GB Videospeicher haben und mit Linux, WSL2 oder Docker arbeiten können: Dann deckt eine kostenlose App unter MIT-Lizenz laut Entwickler Video, Bilder, Musik, Datei-Chat und Agenten ab.",
        bullets: [
          "Prüfen Sie zuerst die Hardware: Der Entwickler nennt eine CUDA-GPU mit mindestens 8 GB Videospeicher (16 GB für Video empfohlen) und sagt, dass auf einem Rechner ohne NVIDIA-Karte nur Chat und Dokumentensuche, Sprache, der Coding-Schwarm, der Videoeditor und der MCP-Server laufen.",
          "Lesen Sie das Installationsskript, bevor Sie es ausführen: Das README installiert per curl-to-bash-Befehl und weist darauf hin, dass Sie install.sh vorher herunterladen und lesen können; Linux ist laut Entwickler das Hauptziel, Windows 11 läuft über WSL2 oder Docker, und die Unterstützung für Apple Silicon ist teilweise vorhanden.",
          "Prüfen Sie die optionalen ausgehenden Funktionen: Laut Entwickler ist jeder ausgehende Pfad ausgeschaltet, bis Sie ihn aktivieren, darunter ein Installationszähler, Webzugriff und eine optionale zweite Meinung von Anthropics Claude, die Ihren eigenen API-Schlüssel braucht."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Guaardvark herunterladen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was es ist",
        anchor: "what-is-guaardvark"
      },
      {
        label: "Guaardvark installieren und einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware und Plattformen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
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
        label: "Preis und Lizenz",
        anchor: "pricing"
      },
      {
        label: "Datenschutz und Sicherheit",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvark ist ein kostenloses, selbst gehostetes KI-Studio unter MIT-Lizenz, das laut seinem Entwickler Chat über Ihre Dateien, Agenten sowie lokale Video-, Bild-, Musik- und Sprachgenerierung auf Ihrer eigenen GPU ausführt."
          },
          {
            type: "plain-terms",
            text: "Sie installieren eine App auf Ihrem eigenen Rechner und öffnen sie im Browser; laut Entwickler läuft dann alles vom Chat bis zur Videogenerierung auf Ihrem Gerät, ohne Cloud-Konten und ohne Gebühren pro Nutzung."
          }
        ],
        items: [
          "Preis: Das Studio ist laut Entwickler kostenlos und steht unter MIT-Lizenz; die Preisseite nennt außerdem kostenpflichtige Extras: Pakete und später ein fertig paketiertes Guaardvark Studio für Windows.",
          "Plattformen laut README: Linux mit NVIDIA-GPU ist das Hauptziel, Windows 11 läuft über WSL2 oder Docker Desktop, Apple Silicon wird unterstützt, wobei GPU-Funktionen über Metal nachkommen, und AMD-Radeon-Karten unter Linux nutzen ein ROCm-Docker-Image.",
          "Funktionen laut Entwickler: Chat und Dokumentensuche mit Quellenangaben, Bildschirm-Agenten auf einem eigenen Desktop, parallele Coding-Agenten, 15 lokale Videomodelle, Bild-, Musik- und Sprachgenerierung, LoRA-Training und ein eingebauter MCP-Server.",
          "Hardware laut Entwickler: eine CUDA-GPU mit mindestens 8 GB Videospeicher, 16 GB für Video empfohlen; ohne NVIDIA-Karte laufen nur Chat und Dokumentensuche, Sprache, der Coding-Schwarm, der Videoeditor und der MCP-Server.",
          "Behandelte Version: 3.12.3 vom 1. Januar 2027; das Repository wurde am 1. Januar 2027 aktualisiert und im März 2026 angelegt.",
          "Entwickler: Die Fußzeile der Website nennt Albenze, Inc., die Lizenzdatei Dean Albenze; eine Anschrift wurde nicht gefunden."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: PromptQuorum hat Guaardvark weder installiert noch ausgeführt. Angaben zu Tempo, Qualität, Datenschutz und Sicherheit stammen vom Entwickler."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Guaardvark herunterladen",
        content: [
          "**Laut Entwickler ist Guaardvark ein kostenloser Download, der sich unter Linux mit einem Befehl aus dem GitHub-Repository installieren lässt, mit weiteren Wegen für Windows 11, macOS auf Apple Silicon und Docker.**"
        ],
        columns: [
          "Eintrag",
          "Link"
        ],
        rows: [
          {
            Eintrag: "Website",
            Link: "[guaardvark.com](https://guaardvark.com)"
          },
          {
            Eintrag: "Download-Seite",
            Link: "[Guaardvark Download](https://guaardvark.com/download/)"
          },
          {
            Eintrag: "Quellcode und Releases",
            Link: "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            Eintrag: "Installationsanleitung",
            Link: "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            Eintrag: "Android-Fernbedienung",
            Link: "[Guaardvark Mobile bei Google Play](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "Laut README: Unter Linux mit NVIDIA-GPU führen Sie den curl-to-bash-Installationsbefehl des Entwicklers aus, der das Repository klont und start.sh startet, und öffnen die App dann im Browser auf Port 5173; install.sh können Sie vor dem Ausführen herunterladen und lesen. Windows 11 braucht WSL2 oder Docker Desktop. Die Android-App steuert nur einen Guaardvark-Rechner; laut Entwickler führt das Telefon keine Modelle aus."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Guaardvark"
        ],
        rows: [
          {
            Merkmal: "Version",
            Guaardvark: "3.12.3"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            Guaardvark: "1. Januar 2027 (GitHub-Repository)"
          },
          {
            Merkmal: "Lizenz des Quellcodes",
            Guaardvark: "MIT"
          },
          {
            Merkmal: "Preis (Entwickler)",
            Guaardvark: "Studio kostenlos; Bezahl-Pakete, später Windows-Version"
          },
          {
            Merkmal: "Betriebssystem",
            Guaardvark: "Linux, Windows 11 (WSL2/Docker), macOS (teilweise)"
          },
          {
            Merkmal: "Wo es läuft (Entwickler)",
            Guaardvark: "Auf Ihrem eigenen Rechner, laut Entwickler"
          },
          {
            Merkmal: "Offline nutzbar (Entwickler)",
            Guaardvark: "Ja nach dem Modell-Download, laut Entwickler"
          },
          {
            Merkmal: "Optionale Online-Funktionen (Entwickler)",
            Guaardvark: "Installationszähler, Webzugriff, Claude-Rat"
          },
          {
            Merkmal: "Videogenerierung",
            Guaardvark: "Ja, 15 lokale Modelle (README)"
          },
          {
            Merkmal: "Inpainting",
            Guaardvark: "Ja (README)"
          },
          {
            Merkmal: "API und MCP-Server",
            Guaardvark: "Ja, REST-API und MCP-Server (README)"
          },
          {
            Merkmal: "Videospeicher (Entwickler)",
            Guaardvark: "Ab 8 GB VRAM; 16 GB für das ganze Studio"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "Was Guaardvark ist",
        content: [
          "**Es ist eine selbst gehostete Anwendung, die mehrere Arten lokaler KI-Arbeit hinter einer Weboberfläche bündelt, kein einzelnes Modell.** Das README nennt es das selbst gehostete KI-Studio und beschreibt Chat mit Ihren eigenen Dateien, Agenten, die einen echten Desktop und Browser nutzen, parallele Coding-Agenten sowie Video-, Bild-, Musik- und Sprachgenerierung, alles auf Ihrer eigenen GPU über Ollama, ComfyUI und Guaardvarks eigene GPU-Dienste.",
          "Für Dokumente beschreibt der Entwickler lokales Retrieval-Augmented Generation (RAG) auf einem Postgres-Vektorspeicher mit Stichwort- und Vektorsuche, Reranking und Antworten, die die Quelldatei und bei PDFs die Seite nennen. Laut README braucht das PDF-Layout-Parsing eine zusätzliche Modellinstallation, und gescannte Dokumente brauchen OCR, die nicht standardmäßig installiert ist.",
          "Die Bildschirm-Agenten des Entwicklers steuern einen abgetrennten Ubuntu-Desktop, sehen ihn über ein Vision-Modell und zeigen jeden Schritt im Chat; ein Coding-Schwarm führt mehrere Agenten in getrennten Git-Worktrees aus, mit Claude Code oder vollständig lokal über Ollama. Ein eingebauter MCP-Server mit mehr als 50 Werkzeugen lässt Coding-Assistenten wie Claude Code und Cursor die App steuern, und Desktop-, Shell- und Browser-Werkzeuge bleiben verborgen, bis Sie sie freigeben.",
          "Bei den Medien nennt das README 15 lokale Videomodelle aus sechs Familien, darunter Wan 2.2, LTX, HunyuanVideo und CogVideoX, dazu Bildgenerierung und -bearbeitung, Musik mit Gesang, drei Sprach-Engines, Stimmklonen nur mit Einwilligung und LoRA-Training. Die Android-App ist eine Fernbedienung: Laut README sendet das Telefon den Auftrag, und der Computer erledigt die Arbeit.",
          "Der Entwickler wird an verschiedenen Stellen unterschiedlich genannt: Die Fußzeile der Website sagt Albenze, Inc., während die Lizenzdatei und TRADEMARK.md Dean Albenze nennen. Das GitHub-Konto wurde im Februar 2026 angelegt, das Repository im März 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Guaardvark installieren und einrichten",
        content: "**Unter Linux mit NVIDIA-Karte genügt ein Befehl.**",
        numberedItems: [
          "Auf einem frischen Ubuntu zuerst `sudo apt install -y curl git` ausführen.",
          "`curl -fsSL https://guaardvark.com/install.sh | bash` ausführen; install.sh können Sie vorher lesen. Installiert wird das neueste Release nach ~/guaardvark, dann startet start.sh ([Installationsanleitung](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)).",
          "http://localhost:5173 im Browser öffnen; der Installer holt ein passendes Chatmodell.",
          "Für Bilder und Videos ein Modell wählen und „Install“ drücken; der Download erfolgt einmal. Ein Hugging-Face-Token in .env vermeidet Download-Limits.",
          "Windows 11: `wsl --install` ausführen, dann denselben Befehl in Ubuntu. Docker unter Linux: `./start-docker.sh --gpu --pull`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware und Plattformen",
        content: [
          "**Der Entwickler nennt Linux mit einer NVIDIA-Karte als Hauptziel und gibt eine CUDA-GPU mit mindestens 8 GB Videospeicher an, für Videogenerierung werden 16 GB empfohlen.** Die Anforderungstabelle im README nennt außerdem Python 3.12, Node.js, PostgreSQL, Redis und Ollama und sagt, dass start.sh die Abhängigkeiten beim ersten Start installiert."
        ],
        items: [
          "Keine GPU oder keine NVIDIA-Karte, laut Entwickler: Chat und Dokumentensuche, Sprachein- und -ausgabe, der Coding-Schwarm, der Videoeditor und der MCP-Server laufen; die Mediengeneratoren brauchen eine unterstützte Karte.",
          "8 bis 12 GB NVIDIA, laut Entwickler: zusätzlich Vektor-RAG, Bildschirm-Agenten, Bilder der Klasse SD und SDXL, Hochskalierung, Musik ab 12 GB und Wan-2.2-Video, mit dem 5B-Modell ab 6 GB und dem 14B-Bild-zu-Video-Modell ab 8 GB.",
          "16 GB NVIDIA, laut Entwickler: das ganze Studio, jedes Bildmodell und jedes Videomodell außer den zwei größeren MiniMax-H3-Varianten, die 24 und 48 GB brauchen.",
          "AMD Radeon unter Linux: Der Entwickler veröffentlicht ein ROCm-Docker-Image und sagt, dass eine RX 7900 XTX Chat, Dokumentensuche, Bilder und Wan-2.2-14B-Video ausführte; Windows 11 läuft laut Entwickler über WSL2 oder Docker Desktop auf einer NVIDIA-Karte.",
          "macOS auf Apple Silicon: Laut README unterstützt, wobei GPU-Funktionen über Metal nachkommen; INSTALL.md listet, was heute funktioniert, und einige Funktionen sind dort als experimentell gekennzeichnet.",
          "Der Entwickler sagt, dass zwei der niedrigsten Videogrenzen auf einer 16-GB-Karte mit begrenztem Speicher gemessen wurden, nicht auf einer echten 6- oder 8-GB-Karte."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Chatmodelle laufen über Ollama, Medienmodelle in ComfyUI und Guaardvarks eigenen GPU-Diensten.**",
        items: [
          "**Chat:** Das System wählt passende Ollama-Modelle; ohne geeignete GPU nutzt es kleinere Qwen-Modelle.",
          "**Eigenes Ollama:** mit `./start.sh --external-ollama` starten, damit die Skripte Ihren Server nicht anfassen.",
          "**Medien:** 15 Videomodelle, darunter Wan 2.2, LTX-2.5 und HunyuanVideo, dazu Bild-, Musik- und Sprachmodelle, einzeln installierbar.",
          "**Offline:** Laut Entwickler läuft es nach dem Modelldownload auch ohne Netz."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Eigene Dateien:** PDFs, Word-Dateien, Tabellen oder Code ablegen und fragen; Antworten nennen das Dokument.",
          "**Musikvideo:** Song ablegen, Storyboard freigeben, der Regisseur schneidet die Clips auf den Takt.",
          "**Coding-Agenten:** Ein Schwarm setzt bis zu 20 Agenten auf ein Repository an, jeder im eigenen git-Worktree.",
          "**Coding-Assistenten:** `guaardvark mcp install` verbindet Claude Code, Cursor und andere per MCP.",
          "**Telefon:** Die kostenlose Android-App sendet Aufträge an Ihren Rechner und liefert die Ergebnisse zurück."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**start.sh mit sudo starten:** als normaler Nutzer ausführen; das Skript fragt selbst nach dem Passwort.",
          "**pgvector fehlt:** „extension \"vector\" is not available“ bedeutet, die PostgreSQL-Erweiterung fehlt; start.sh installiert sie.",
          "**Zu wenig Speicher in WSL2:** Ubuntu bekommt standardmäßig die Hälfte des RAM; in .wslconfig erhöhen.",
          "**macOS-Port 5000:** AirPlay belegt ihn, daher läuft das Backend auf 5055.",
          "**Alles auf dem Mac erwarten:** Der Bildschirm-Agent läuft nur unter Linux, und Videoerzeugung über Metal hat das Projekt nicht geprüft.",
          "**Bild oder Video ohne NVIDIA-Karte erwarten:** Chat, Sprache, Schwarm, Videoeditor und MCP laufen, die Generatoren nicht ([Hardware-Leitfaden](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md))."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preis und Lizenz",
        content: [
          "**Das Studio ist kostenlos: Laut Preisseite des Entwicklers steht es unter MIT-Lizenz, ist quelloffen und kostet nichts.** Dieselbe Seite nennt kostenpflichtige Extras: Pakete und später ein fertig paketiertes Guaardvark Studio für Windows. Laut README deckt die MIT-Lizenz den Code ab, nicht den Namen; TRADEMARK.md beschreibt, was mit dem Namen erlaubt ist.",
          "Ihre eigenen Kosten sind die Hardware. Die heruntergeladenen Bild-, Video-, Musik- und Sprachmodelle stammen von Dritten und haben eigene Lizenzen, die Sie vor gewerblicher Nutzung prüfen sollten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Sicherheit",
        content: [
          "**Der Entwickler sagt, dass Guaardvark auf Ihrem Computer läuft und dass Ihre Prompts, Dokumente und Renderings auf Ihrem eigenen Gerät bleiben.** Das README ergänzt, dass jeder ausgehende Pfad in einer Datei, egress.json, angegeben ist und ausgeschaltet bleibt, bis eine Einstellung oder eine Person ihn einschaltet. Was Sie abwägen sollten:"
        ],
        items: [
          "Telemetrie: Die Datenschutzseite sagt, dass die Software keine Nutzungs- oder Absturzberichte sendet und nichts erhebt, solange Sie nicht eine Einstellung einschalten, einen Installationszähler, der laut README einmal täglich eine zufällige ID, die Version, die Betriebssystemfamilie und die Installationsart sendet. Die Website selbst nutzt laut derselben Seite Google Analytics.",
          "Optionale ausgehende Funktionen laut README: Modelle werden heruntergeladen, wenn Sie eines installieren, Webzugriff ist eine Einstellung, die standardmäßig aus ist, und das Posten auf sozialen Konten sowie das Klonen einer Stimme warten auf Ihre ausdrückliche Freigabe.",
          "Claude-Rat: Das README beschreibt eine optionale Funktion namens Uncle Claude, die die API von Anthropic aufruft und ohne ANTHROPIC_API_KEY in Ihrer Umgebung nichts sendet; mit Schlüssel läuft sie, wenn Sie sie starten, und zwei standardmäßig ausgeschaltete Einstellungen können jede Chatnachricht oder geplante Prüfungen an Anthropic senden.",
          "Agenten und Code: Laut README arbeiten Bildschirm-Agenten auf einem abgetrennten Desktop, vom Modell geschriebener Code läuft ohne Netzwerkzugriff, solange Sie Webzugriff und dessen Code-Option nicht einschalten, der MCP-Server verbirgt Desktop-, Shell- und Browser-Werkzeuge, bis Sie sie freigeben, und Korrekturen, die die App für ihren eigenen Code schreibt, warten auf Ihre Prüfung.",
          "Installation: Das README installiert per curl-to-bash-Befehl und sagt, dass Release-Tags mit Hardware-Schlüsseln signiert und vom Installer geprüft werden; install.sh können Sie vorher herunterladen und lesen. Gehen Sie mit jedem Skript, das Sie in eine Shell leiten, sorgfältig um.",
          "Stimme und Dokumente: Die App verarbeitet Ihre Dateien, Prompts und Aufnahmen; klären Sie daher die Einwilligung, bevor Sie eine Stimme klonen oder Dokumente anderer Personen verarbeiten, und prüfen Sie das für Sie geltende Recht; dies ist keine Rechtsberatung.",
          "Sicherheitsfix in 3.12.3: Bei aktiviertem Netzwerkzugriff konnte ein anderes Gerät im Netz ein Werkzeug selbst freigeben und Dateien lesen oder ändern. Aktualisieren Sie, wenn der Netzwerkzugriff an ist; im Standard (aus) konnte laut Entwickler kein anderes Gerät darauf zugreifen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark im Vergleich mit Alternativen",
        content: [
          "Guaardvark vereint, was die folgenden Apps einzeln tun; wenn Sie nur einen Teilbereich brauchen, ist eine spezialisierte App womöglich einfacher einzurichten."
        ],
        columns: [
          "App",
          "Plattformen",
          "Preismodell und Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "Guaardvark",
            Plattformen: "Linux, Windows 11, Mac",
            "Preismodell und Lizenz": "Gratis, MIT",
            "Wichtigster Unterschied": "Chat, Agenten und Medien in einer App"
          },
          {
            App: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            Plattformen: "Mac, Windows, Linux, Web",
            "Preismodell und Lizenz": "Gratis, MIT",
            "Wichtigster Unterschied": "Chat- und Dokumenten-Arbeitsbereich"
          },
          {
            App: "[ComfyUI](/de/power-local-llm/comfyui-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preismodell und Lizenz": "Gratis, GPL-3.0",
            "Wichtigster Unterschied": "Knoten-Editor für Bild und Video"
          },
          {
            App: "[Amuse](/de/power-local-llm/amuse-review)",
            Plattformen: "Windows",
            "Preismodell und Lizenz": "Gratis, Apache-2.0-Quellcode",
            "Wichtigster Unterschied": "Windows-Studio für Mediengenerierung"
          },
          {
            App: "[OpenMontage](/de/power-local-llm/openmontage-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preismodell und Lizenz": "Gratis, AGPL-3.0",
            "Wichtigster Unterschied": "Agentengesteuerte Videoproduktion"
          }
        ],
        note: "Funktionen und Preise anderer Anbieter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Wer entwickelt Guaardvark?",
            a: "Die Fußzeile der Website nennt Albenze, Inc. und beschreibt Guaardvark als Marke dieser Firma, während die LICENSE-Datei und TRADEMARK.md Dean Albenze nennen; der Code liegt auf GitHub unter dem Konto guaardvark."
          },
          {
            q: "Läuft Guaardvark lokal?",
            a: "Laut Entwickler ja: Das README sagt, dass alles auf Ihrer eigenen GPU läuft, ohne Cloud-API-Schlüssel, und die Datenschutzseite sagt, dass die Software auf Ihrem Computer läuft und Prompts, Dokumente und Renderings auf Ihrem Gerät bleiben. Optionale ausgehende Funktionen existieren und sind aus, bis Sie sie einschalten, darunter ein Installationszähler, Webzugriff und eine optionale zweite Meinung von Claude, die Ihren eigenen API-Schlüssel braucht."
          },
          {
            q: "Ist Guaardvark kostenlos?",
            a: "Das Studio ist kostenlos: Laut Preisseite des Entwicklers steht es unter MIT-Lizenz, ist quelloffen und kostet nichts. Dieselbe Seite nennt kostenpflichtige Extras: Pakete und später ein fertig paketiertes Guaardvark Studio für Windows. Laut README deckt die MIT-Lizenz den Code ab, nicht den Namen; TRADEMARK.md beschreibt, was mit dem Namen erlaubt ist."
          },
          {
            q: "Funktioniert es unter Windows und Mac?",
            a: "Laut README ist Linux mit NVIDIA-GPU das Hauptziel. Windows 11 führt es über WSL2 oder Docker Desktop auf einer NVIDIA-Karte aus, und macOS auf Apple Silicon wird unterstützt, wobei GPU-Funktionen über Metal nachkommen, sodass dort Funktionen fehlen können."
          },
          {
            q: "Gibt es eine Android-App?",
            a: "Das README nennt Guaardvark Mobile bei Google Play, kostenlos für Android 8 und neuer, mit dem Quellcode im Repository. Laut README führt das Telefon keine Modelle aus: Es sendet Aufträge über Ihr Netzwerk oder eine Tailscale-Verbindung an Ihren eigenen Guaardvark-Rechner. Es ist eine Fernbedienung, keine Möglichkeit, Modelle auf dem Telefon auszuführen."
          },
          {
            q: "Sendet es meine Dateien oder Prompts an den Entwickler?",
            a: "Der Entwickler sagt, dass es keine Nutzungs- oder Absturzberichte sendet und nichts Ihr Gerät verlässt, solange Sie keine ausgehende Funktion einschalten; der optionale Installationszähler sendet einmal täglich eine zufällige ID, die Version, die Betriebssystemfamilie und die Installationsart."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Guaardvark wirkt wie eine vernünftige Option zum Ausprobieren, wenn Sie eine NVIDIA-Karte haben, mit einer Einrichtung unter Linux, WSL2 oder Docker vertraut sind und Chat über Ihre Dateien, Agenten sowie lokale Video-, Bild-, Musik- und Sprachgenerierung in einer selbst gehosteten App wünschen; zudem wurde es innerhalb weniger Tage vor dieser Rezension aktualisiert.",
          "Abzuwägen sind: die Hardware, die die Medienfunktionen brauchen, Linux als Hauptziel mit Windows über WSL2 oder Docker und teilweiser Apple-Silicon-Unterstützung, ein Repository von März 2026, zwei Entwicklernamen und Modelle Dritter mit eigenen Lizenzen. Für eine einzelne Aufgabe wie Chat oder knotenbasierte Bildarbeit ist ein Spezialwerkzeug womöglich einfacher."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Guaardvark-Website](https://guaardvark.com) — Produktbeschreibung, Plattformen, Downloads und Fußzeile.",
          "[Guaardvark auf GitHub](https://github.com/guaardvark/guaardvark) — Quellcode, README, MIT-Lizenz, SECURITY.md und TRADEMARK.md. Aussagen, die dem README zugeschrieben werden, schließen die dort verlinkte ausführliche Anleitung docs/guide.md ein.",
          "[Guaardvark-Releases](https://github.com/guaardvark/guaardvark/releases) — Version 3.12.3 vom 1. Januar 2027 und Release-Notes.",
          "[Installationsanleitung](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux, Windows 11 über WSL2, Docker und macOS auf Apple Silicon.",
          "[Guaardvark-Preisseite](https://guaardvark.com/pricing/) — kostenloser Kern unter MIT-Lizenz und die Aussage des Entwicklers zu künftigen kommerziellen Diensten.",
          "[Guaardvark-Datenschutzseite](https://guaardvark.com/privacy/) — lokale Verarbeitung, Telemetrie und Website-Analyse."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[AnythingLLM Rezension](/de/power-local-llm/anythingllm-review) — ein Chat- und Dokumenten-Arbeitsbereich für lokale Modelle.",
          "[ComfyUI Rezension](/de/power-local-llm/comfyui-review) — der knotenbasierte Bild- und Video-Editor, an den Guaardvark Arbeit übergeben kann.",
          "[Amuse Rezension](/de/power-local-llm/amuse-review) — ein Windows-Studio für lokale Bild-, Video- und Musikgenerierung.",
          "[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-fr.webp",
    title: "Avis Guaardvark : 15 modèles vidéo locaux et chat de fichiers",
    seoTitle: "Avis Guaardvark : vidéo locale et chat de fichiers",
    intro: "Guaardvark est un studio d’IA gratuit sous licence MIT que vous installez sur votre ordinateur pour discuter avec vos fichiers, lancer des agents et générer vidéo, images, musique et voix sur votre GPU. Cet avis couvre l’installation, le matériel, les modèles locaux, l’usage, les problèmes courants, le prix, la confidentialité et les alternatives, d’après le dépôt, la documentation et le site lus le 1er janvier 2027.",
    metaDescription: "Avis Guaardvark : studio d’IA gratuit sous MIT avec 15 modèles vidéo locaux, chat avec vos fichiers et agents. Installation, matériel, confidentialité.",
    twitterDescription: "Avis Guaardvark : studio d’IA gratuit sous MIT avec 15 modèles vidéo locaux, chat avec vos fichiers et agents. Installation, matériel, confidentialité.",
    audience: "Les personnes équipées d’une carte graphique NVIDIA, à l’aise avec une installation sous Linux, WSL2 ou Docker, qui veulent une application auto-hébergée pour discuter avec leurs fichiers, utiliser des agents et générer en local vidéo, images, musique et voix.",
    readTime: "9 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "test guaardvark",
      "guaardvark studio ia",
      "installer guaardvark",
      "studio ia auto-hébergé",
      "génération vidéo ia locale",
      "rag et agents auto-hébergés"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**Selon son éditeur, Guaardvark réunit dans un seul studio auto-hébergé 15 modèles vidéo locaux, la génération d’images, de musique et de voix, le chat avec vos fichiers et des agents sur bureau.** Il est gratuit sous licence MIT, et une carte NVIDIA de 16 Go de mémoire vidéo fait tourner presque tout le studio, selon l’éditeur. La version 3.12.3 est sortie le 1er janvier 2027.",
    quickAnswerTop: {
      fr: {
        question: "Guaardvark vaut-il un essai si vous voulez une seule application auto-hébergée pour le chat, les agents et la génération locale de médias ?",
        answer: "Oui, si vous avez une carte NVIDIA de 8 Go de mémoire vidéo ou plus et savez travailler avec Linux, WSL2 ou Docker : selon l’éditeur, une application gratuite sous licence MIT couvre alors vidéo, images, musique, chat de fichiers et agents.",
        bullets: [
          "Vérifiez d’abord le matériel : l’éditeur indique un GPU CUDA avec 8 Go de mémoire vidéo ou plus (16 Go recommandés pour la vidéo) et précise qu’une machine sans carte NVIDIA n’exécute que le chat et la recherche de documents, la voix, l’essaim d’agents de code, l’éditeur vidéo et le serveur MCP.",
          "Lisez le script d’installation avant de l’exécuter : le README installe par une commande curl vers bash et indique que vous pouvez d’abord télécharger et lire install.sh ; Linux est la cible principale, Windows 11 passe par WSL2 ou Docker et la prise en charge d’Apple Silicon est partielle, selon l’éditeur.",
          "Examinez les fonctions sortantes optionnelles : selon l’éditeur, chaque flux sortant reste désactivé tant que vous ne l’activez pas, y compris un compteur d’installations, l’accès web et un second avis facultatif de Claude d’Anthropic qui demande votre propre clé d’API."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Guaardvark",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que c’est",
        anchor: "what-is-guaardvark"
      },
      {
        label: "Installer et configurer Guaardvark",
        anchor: "setup"
      },
      {
        label: "Matériel et plateformes",
        anchor: "hardware"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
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
        label: "Prix et licence",
        anchor: "pricing"
      },
      {
        label: "Confidentialité et sécurité",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvark est un studio d’IA auto-hébergé, gratuit et sous licence MIT qui, selon son éditeur, exécute sur votre propre GPU un chat avec vos fichiers, des agents et la génération locale de vidéo, d’images, de musique et de voix."
          },
          {
            type: "plain-terms",
            text: "Vous installez une application sur votre propre ordinateur et l’ouvrez dans votre navigateur ; selon l’éditeur, tout, du chat à la génération vidéo, s’exécute alors sur votre machine, sans compte cloud ni frais à l’usage."
          }
        ],
        items: [
          "Prix : selon l’éditeur, le studio est gratuit et sous licence MIT ; sa page de tarifs cite aussi des extras payants : des packs et, plus tard, un Guaardvark Studio empaqueté pour Windows.",
          "Plateformes selon le README : Linux avec un GPU NVIDIA est la cible principale, Windows 11 passe par WSL2 ou Docker Desktop, Apple Silicon est pris en charge avec des fonctions GPU qui arrivent via Metal, et les cartes AMD Radeon sous Linux utilisent une image Docker ROCm.",
          "Fonctions selon l’éditeur : chat et recherche de documents avec citations, agents d’écran sur un bureau dédié, agents de code en parallèle, 15 modèles vidéo locaux, génération d’images, de musique et de voix, entraînement de LoRA et serveur MCP intégré.",
          "Matériel selon l’éditeur : un GPU CUDA avec 8 Go de mémoire vidéo ou plus, 16 Go recommandés pour la vidéo ; sans carte NVIDIA, seuls le chat et la recherche de documents, la voix, l’essaim d’agents de code, l’éditeur vidéo et le serveur MCP fonctionnent.",
          "Version couverte : 3.12.3 du 1er janvier 2027 ; le dépôt a été mis à jour le 1er janvier 2027 et créé en mars 2026.",
          "Éditeur : le pied de page du site nomme Albenze, Inc. et le fichier de licence Dean Albenze ; aucune adresse trouvée."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nous : PromptQuorum n’a ni installé ni exécuté Guaardvark. Les affirmations sur la vitesse, la qualité, la confidentialité et la sécurité sont celles de l’éditeur."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Guaardvark",
        content: [
          "**Selon l’éditeur, Guaardvark est un téléchargement gratuit qui s’installe depuis son dépôt GitHub avec une seule commande sous Linux, avec d’autres voies pour Windows 11, macOS sur Apple Silicon et Docker.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[guaardvark.com](https://guaardvark.com)"
          },
          {
            "Élément": "Page de téléchargement",
            Lien: "[Téléchargement de Guaardvark](https://guaardvark.com/download/)"
          },
          {
            "Élément": "Code source et versions",
            Lien: "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            "Élément": "Télécommande Android",
            Lien: "[Guaardvark Mobile sur Google Play](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "Selon le README : sous Linux avec un GPU NVIDIA, exécutez la commande d’installation curl vers bash de l’éditeur, qui clone le dépôt et lance start.sh, puis ouvrez l’application dans votre navigateur sur le port 5173 ; vous pouvez télécharger et lire install.sh avant de l’exécuter. Windows 11 nécessite WSL2 ou Docker Desktop. L’application Android ne fait que piloter une machine Guaardvark ; selon l’éditeur, le téléphone n’exécute aucun modèle."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Caractéristique",
          "Guaardvark"
        ],
        rows: [
          {
            "Caractéristique": "Version",
            Guaardvark: "3.12.3"
          },
          {
            "Caractéristique": "Dernière mise à jour",
            Guaardvark: "1er janvier 2027 (dépôt GitHub)"
          },
          {
            "Caractéristique": "Licence du code source",
            Guaardvark: "MIT"
          },
          {
            "Caractéristique": "Prix (éditeur)",
            Guaardvark: "Studio gratuit ; packs payants et version Windows à venir"
          },
          {
            "Caractéristique": "Système d’exploitation",
            Guaardvark: "Linux, Windows 11 (WSL2/Docker), macOS (partiel)"
          },
          {
            "Caractéristique": "Où il s’exécute (éditeur)",
            Guaardvark: "Sur votre machine, selon l’éditeur"
          },
          {
            "Caractéristique": "Hors ligne (éditeur)",
            Guaardvark: "Oui après le téléchargement des modèles, selon l’éditeur"
          },
          {
            "Caractéristique": "Fonctions en ligne facultatives (éditeur)",
            Guaardvark: "Compteur d’installations, accès web, avis de Claude"
          },
          {
            "Caractéristique": "Génération vidéo",
            Guaardvark: "Oui, 15 modèles locaux (README)"
          },
          {
            "Caractéristique": "Retouche locale (inpainting)",
            Guaardvark: "Oui (README)"
          },
          {
            "Caractéristique": "API et serveur MCP",
            Guaardvark: "Oui, API REST et serveur MCP (README)"
          },
          {
            "Caractéristique": "Mémoire vidéo (éditeur)",
            Guaardvark: "8 Go+ de VRAM ; 16 Go pour tout le studio"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "Ce qu’est Guaardvark",
        content: [
          "**C’est une application auto-hébergée qui réunit plusieurs types de travail d’IA locale derrière une seule interface web, pas un modèle unique.** Le README la présente comme le studio d’IA auto-hébergé et décrit le chat avec vos propres fichiers, des agents qui utilisent un vrai bureau et un vrai navigateur, des agents de code en parallèle et la génération de vidéo, d’images, de musique et de voix, le tout sur votre propre GPU via Ollama, ComfyUI et les services GPU propres à Guaardvark.",
          "Pour les documents, l’éditeur décrit une génération augmentée par récupération (RAG) locale sur un magasin vectoriel Postgres, avec recherche par mots-clés et par vecteurs, reclassement et réponses qui citent le fichier source et, pour les PDF, la page. Selon le README, l’analyse de la mise en page des PDF demande l’installation d’un modèle supplémentaire et les documents numérisés demandent un OCR, non installé par défaut.",
          "Les agents d’écran de l’éditeur pilotent un bureau Ubuntu isolé, le voient grâce à un modèle de vision et affichent chaque étape dans le chat ; un essaim d’agents de code fait travailler plusieurs agents dans des worktrees git séparés, avec Claude Code ou entièrement en local via Ollama. Un serveur MCP intégré de plus de 50 outils permet à des assistants de code comme Claude Code et Cursor de piloter l’application, et les outils de bureau, de shell et de navigateur restent masqués tant que vous ne les autorisez pas.",
          "Pour les médias, le README liste 15 modèles vidéo locaux répartis en six familles, dont Wan 2.2, LTX, HunyuanVideo et CogVideoX, ainsi que la génération et la retouche d’images, la musique avec voix chantée, trois moteurs vocaux, le clonage de voix soumis à consentement et l’entraînement de LoRA. L’application Android est une télécommande : selon le README, le téléphone envoie la tâche et l’ordinateur fait le travail.",
          "L’éditeur est nommé différemment selon les endroits : le pied de page du site indique Albenze, Inc., tandis que le fichier de licence et TRADEMARK.md nomment Dean Albenze. Le compte GitHub a été créé en février 2026 et le dépôt en mars 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Guaardvark",
        content: "**Sous Linux avec une carte NVIDIA, une seule commande suffit.**",
        numberedItems: [
          "Sur un Ubuntu neuf, lancez d’abord `sudo apt install -y curl git`.",
          "Lancez `curl -fsSL https://guaardvark.com/install.sh | bash` ; vous pouvez lire install.sh avant. La dernière version s’installe dans ~/guaardvark puis start.sh démarre ([guide d’installation](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)).",
          "Ouvrez http://localhost:5173 ; l’installateur récupère un modèle de chat adapté.",
          "Pour images et vidéo, choisissez un modèle et cliquez sur Install ; il se télécharge une fois. Un jeton Hugging Face dans .env évite les limites.",
          "Windows 11 : `wsl --install`, puis la même commande dans Ubuntu. Docker sous Linux : `./start-docker.sh --gpu --pull`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Matériel et plateformes",
        content: [
          "**L’éditeur désigne Linux avec une carte NVIDIA comme cible principale et indique un GPU CUDA avec 8 Go de mémoire vidéo ou plus, 16 Go étant recommandés pour la génération vidéo.** Le tableau des prérequis du README cite aussi Python 3.12, Node.js, PostgreSQL, Redis et Ollama et précise que start.sh installe les dépendances au premier lancement."
        ],
        items: [
          "Sans GPU ou sans carte NVIDIA, selon l’éditeur : le chat et la recherche de documents, la voix en entrée et en sortie, l’essaim d’agents de code, l’éditeur vidéo et le serveur MCP fonctionnent ; les générateurs de médias demandent une carte prise en charge.",
          "NVIDIA de 8 à 12 Go, selon l’éditeur : s’ajoutent le RAG vectoriel, les agents d’écran, les images de classe SD et SDXL, l’agrandissement, la musique à partir de 12 Go et la vidéo Wan 2.2, avec le modèle 5B dès 6 Go et le modèle 14B image vers vidéo dès 8 Go.",
          "NVIDIA 16 Go, selon l’éditeur : tout le studio, chaque modèle d’image et chaque modèle vidéo sauf les deux versions plus grandes de MiniMax H3, qui demandent 24 et 48 Go.",
          "AMD Radeon sous Linux : l’éditeur publie une image Docker ROCm et indique qu’une RX 7900 XTX a exécuté le chat, la recherche de documents, des images et la vidéo Wan 2.2 14B ; Windows 11 passe par WSL2 ou Docker Desktop sur une carte NVIDIA, selon l’éditeur.",
          "macOS sur Apple Silicon : selon le README, pris en charge, avec des fonctions GPU qui arrivent via Metal ; INSTALL.md liste ce qui fonctionne aujourd’hui et certaines fonctions y sont signalées comme expérimentales.",
          "L’éditeur indique que deux des seuils vidéo les plus bas ont été mesurés sur une carte de 16 Go à mémoire limitée, pas sur une vraie carte de 6 ou 8 Go."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Les modèles de chat passent par Ollama, les modèles média par ComfyUI et les services GPU de Guaardvark.**",
        items: [
          "**Chat :** le système choisit des modèles Ollama adaptés ; sans GPU suffisant, des modèles Qwen plus petits.",
          "**Votre Ollama :** lancez `./start.sh --external-ollama` pour que les scripts n’y touchent pas.",
          "**Média :** 15 modèles vidéo, dont Wan 2.2, LTX-2.5 et HunyuanVideo, plus image, musique et voix, installés un par un.",
          "**Hors ligne :** selon l’éditeur, tout marche sans réseau une fois les modèles téléchargés."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Vos fichiers :** déposez PDF, Word, tableurs ou code et posez vos questions ; les réponses citent le document.",
          "**Clip musical :** déposez un morceau, validez le storyboard, le réalisateur monte les plans sur le rythme.",
          "**Agents de code :** un essaim lance jusqu’à 20 agents sur un dépôt, chacun dans son worktree git.",
          "**Assistants de code :** `guaardvark mcp install` relie Claude Code, Cursor et d’autres via MCP.",
          "**Téléphone :** l’application Android gratuite envoie les tâches à votre ordinateur et rapporte les résultats."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Lancer start.sh avec sudo :** exécutez-le en utilisateur normal ; il demande le mot de passe.",
          "**pgvector absent :** « extension \"vector\" is not available » signale l’extension PostgreSQL manquante ; start.sh l’installe.",
          "**Trop peu de mémoire sous WSL2 :** Ubuntu reçoit la moitié de la RAM ; augmentez-la dans .wslconfig.",
          "**Port 5000 sous macOS :** AirPlay l’occupe, le serveur utilise 5055.",
          "**Tout attendre sur Mac :** l’agent d’écran est réservé à Linux et la vidéo via Metal n’est pas vérifiée par le projet.",
          "**Image ou vidéo sans carte NVIDIA :** chat, voix, essaim, éditeur vidéo et MCP fonctionnent, pas les générateurs ([guide matériel](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md))."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Prix et licence",
        content: [
          "**Le studio est gratuit : selon la page de tarifs de l’éditeur, il est sous licence MIT, open source et ne coûte rien.** La même page cite des extras payants : des packs et, plus tard, un Guaardvark Studio empaqueté pour Windows. Selon le README, la licence MIT couvre le code, pas le nom ; TRADEMARK.md précise ce que vous pouvez faire avec le nom.",
          "Votre coût est le matériel. Les modèles d’image, de vidéo, de musique et de voix téléchargés viennent de tiers et ont leurs propres licences, à vérifier avant tout usage commercial."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et sécurité",
        content: [
          "**L’éditeur indique que Guaardvark s’exécute sur votre ordinateur et que vos requêtes, documents et rendus restent sur votre propre machine.** Le README ajoute que chaque flux sortant est déclaré dans un seul fichier, egress.json, et reste désactivé tant qu’un réglage ou une personne ne l’active pas. Points à peser :"
        ],
        items: [
          "Télémétrie : la page de confidentialité indique que le logiciel n’envoie aucun rapport d’utilisation ou de plantage et ne collecte rien tant que vous n’activez pas un réglage, un compteur d’installations qui, selon le README, envoie une fois par jour un identifiant aléatoire, la version, la famille de système d’exploitation et le type d’installation. Le site web lui-même utilise Google Analytics, selon la même page.",
          "Fonctions sortantes facultatives selon le README : les modèles se téléchargent quand vous en installez un, l’accès web est un réglage désactivé par défaut, et la publication sur des comptes de réseaux sociaux ainsi que le clonage d’une voix attendent votre accord explicite.",
          "Avis de Claude : le README décrit une fonction facultative appelée Uncle Claude qui appelle l’API d’Anthropic et n’envoie rien sans ANTHROPIC_API_KEY dans votre environnement ; avec une clé, elle s’exécute quand vous la lancez, et deux réglages désactivés par défaut peuvent envoyer chaque message de chat ou des revues planifiées à Anthropic.",
          "Agents et code : selon le README, les agents d’écran travaillent sur un bureau isolé, le code écrit par le modèle s’exécute sans accès réseau tant que vous n’activez pas l’accès web et son option de code, le serveur MCP masque les outils de bureau, de shell et de navigateur jusqu’à votre autorisation, et les correctifs que l’application écrit pour son propre code attendent votre relecture.",
          "Installation : le README installe par une commande curl vers bash et indique que les étiquettes de version sont signées avec des clés matérielles et vérifiées par l’installateur ; vous pouvez d’abord télécharger et lire install.sh. Traitez avec prudence tout script que vous envoyez dans un shell.",
          "Voix et documents : l’application traite vos fichiers, requêtes et enregistrements ; vérifiez donc le consentement avant de cloner une voix ou de traiter les documents d’autres personnes, et vérifiez le droit qui vous est applicable ; ceci n’est pas un conseil juridique.",
          "Correctif de sécurité en 3.12.3 : avec l’accès réseau activé, un autre appareil du réseau pouvait approuver lui-même un outil et lire ou modifier des fichiers. Mettez à jour si l’accès réseau est activé ; désactivé (par défaut), aucun autre appareil ne pouvait l’atteindre, selon l’éditeur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark face aux alternatives",
        content: [
          "Guaardvark réunit ce que les applications ci-dessous font séparément ; si vous n’avez besoin que d’une seule partie, une application spécialisée sera peut-être plus simple à installer."
        ],
        columns: [
          "Application",
          "Plateformes",
          "Modèle de prix et licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "Guaardvark",
            Plateformes: "Linux, Windows 11, Mac",
            "Modèle de prix et licence": "Gratuit, MIT",
            "Différence principale": "Chat, agents et médias en une application"
          },
          {
            Application: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            Plateformes: "Mac, Windows, Linux, web",
            "Modèle de prix et licence": "Gratuit, MIT",
            "Différence principale": "Espace de chat et de documents"
          },
          {
            Application: "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            Plateformes: "Mac, Windows, Linux",
            "Modèle de prix et licence": "Gratuit, GPL-3.0",
            "Différence principale": "Éditeur de nœuds image et vidéo"
          },
          {
            Application: "[Amuse](/fr/power-local-llm/amuse-review)",
            Plateformes: "Windows",
            "Modèle de prix et licence": "Gratuit, source Apache 2.0",
            "Différence principale": "Studio Windows de génération de médias"
          },
          {
            Application: "[OpenMontage](/fr/power-local-llm/openmontage-review)",
            Plateformes: "Mac, Windows, Linux",
            "Modèle de prix et licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Production vidéo pilotée par agents"
          }
        ],
        note: "Les fonctions et les prix des autres solutions changent ; vérifiez chaque projet avant de décider."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Qui développe Guaardvark ?",
            a: "Le pied de page du site nomme Albenze, Inc. et présente Guaardvark comme une marque de cette société, tandis que le fichier LICENSE et TRADEMARK.md nomment Dean Albenze ; le code est sur GitHub sous le compte guaardvark."
          },
          {
            q: "Guaardvark fonctionne-t-il en local ?",
            a: "Selon l’éditeur, oui : le README indique que tout s’exécute sur votre propre GPU sans clé d’API cloud, et la page de confidentialité indique que le logiciel s’exécute sur votre ordinateur et garde requêtes, documents et rendus sur votre machine. Des fonctions sortantes facultatives existent et restent désactivées tant que vous ne les activez pas, dont un compteur d’installations, l’accès web et un second avis facultatif de Claude qui demande votre propre clé d’API."
          },
          {
            q: "Guaardvark est-il gratuit ?",
            a: "Le studio est gratuit : selon la page de tarifs de l’éditeur, il est sous licence MIT, open source et ne coûte rien. La même page cite des extras payants : des packs et, plus tard, un Guaardvark Studio empaqueté pour Windows. Selon le README, la licence MIT couvre le code, pas le nom ; TRADEMARK.md précise ce que vous pouvez faire avec le nom."
          },
          {
            q: "Fonctionne-t-il sous Windows et sur Mac ?",
            a: "Selon le README, Linux avec un GPU NVIDIA est la cible principale. Windows 11 l’exécute via WSL2 ou Docker Desktop sur une carte NVIDIA, et macOS sur Apple Silicon est pris en charge avec des fonctions GPU qui arrivent via Metal, certaines fonctions pouvant donc manquer."
          },
          {
            q: "Existe-t-il une application Android ?",
            a: "Le README cite Guaardvark Mobile sur Google Play, gratuite pour Android 8 et versions ultérieures, dont le code source se trouve dans le dépôt. Selon le README, le téléphone n’exécute aucun modèle : il envoie des tâches à votre propre machine Guaardvark via votre réseau ou une connexion Tailscale. C’est une télécommande, pas un moyen d’exécuter des modèles sur le téléphone."
          },
          {
            q: "Envoie-t-il mes fichiers ou mes requêtes à l’éditeur ?",
            a: "L’éditeur indique qu’il n’envoie aucun rapport d’utilisation ou de plantage et que rien ne quitte votre machine tant que vous n’activez pas une fonction sortante ; le compteur d’installations facultatif envoie une fois par jour un identifiant aléatoire, la version, la famille de système d’exploitation et le type d’installation."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Guaardvark paraît une option raisonnable à essayer si vous avez une carte NVIDIA, êtes à l’aise avec une installation sous Linux, WSL2 ou Docker et voulez le chat avec vos fichiers, des agents et la génération locale de vidéo, d’images, de musique et de voix dans une seule application auto-hébergée ; il a de plus été mis à jour quelques jours avant ce test.",
          "À peser : le matériel exigé par les fonctions média, Linux comme cible principale avec Windows via WSL2 ou Docker et Apple Silicon en partie, un dépôt créé en mars 2026, deux noms d’éditeur et des modèles tiers aux licences propres. Pour une seule tâche, comme le chat ou l’image par nœuds, un outil spécialisé sera peut-être plus simple."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site web de Guaardvark](https://guaardvark.com) — description du produit, plateformes, téléchargements et pied de page.",
          "[Guaardvark sur GitHub](https://github.com/guaardvark/guaardvark) — code source, README, licence MIT, SECURITY.md et TRADEMARK.md. Les affirmations attribuées au README incluent le guide complet qu’il relie, docs/guide.md.",
          "[Versions de Guaardvark](https://github.com/guaardvark/guaardvark/releases) — version 3.12.3 du 1er janvier 2027 et notes de version.",
          "[Guide d’installation](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux, Windows 11 via WSL2, Docker et macOS sur Apple Silicon.",
          "[Tarifs de Guaardvark](https://guaardvark.com/pricing/) — cœur gratuit sous licence MIT et déclaration de l’éditeur sur les services commerciaux futurs.",
          "[Page de confidentialité de Guaardvark](https://guaardvark.com/privacy/) — traitement local, télémétrie et analyse du site web."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test d’AnythingLLM](/fr/power-local-llm/anythingllm-review) — un espace de chat et de documents pour modèles locaux.",
          "[Test de ComfyUI](/fr/power-local-llm/comfyui-review) — l’éditeur d’images et de vidéo à nœuds auquel Guaardvark peut confier du travail.",
          "[Test d’Amuse](/fr/power-local-llm/amuse-review) — un studio Windows de génération locale d’images, de vidéo et de musique.",
          "[Le répertoire complet des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-ja.webp",
    title: "Guaardvarkレビュー：ローカル動画モデル15種とファイル対話",
    seoTitle: "Guaardvarkレビュー：ローカル動画生成とファイル対話",
    intro: "Guaardvarkは、自分のコンピューターに入れて使うMITライセンスの無料AIスタジオです。ファイルとの対話、エージェントの実行、動画・画像・音楽・音声の生成を自分のGPUで行います。本レビューは2027年1月1日に確認したリポジトリ、資料、公式サイトに基づき、導入、必要な環境、ローカルモデル、使い方、よくある問題、価格、プライバシー、代替を扱います。",
    metaDescription: "Guaardvarkレビュー。15種のローカル動画モデル、ファイルとの対話、エージェントを備えたMITライセンスの無料AIスタジオ。導入手順、必要な環境、プライバシーを解説します。",
    twitterDescription: "Guaardvarkレビュー。15種のローカル動画モデル、ファイルとの対話、エージェントを備えたMITライセンスの無料AIスタジオ。導入手順、必要な環境、プライバシーを解説します。",
    audience: "NVIDIAグラフィックスカードを持ち、Linux・WSL2・Dockerでの環境構築に抵抗がなく、ファイルとのチャット、エージェント、動画・画像・音楽・音声のローカル生成を1つのセルフホストアプリで使いたい方。",
    readTime: "9分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "guaardvark レビュー",
      "guaardvark aiスタジオ",
      "guaardvark インストール",
      "セルフホスト aiスタジオ",
      "ローカル ai 動画生成",
      "セルフホスト rag エージェント"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**開発元によれば、Guaardvarkは15種のローカル動画モデル、画像・音楽・音声の生成、ファイルとの対話、デスクトップ操作エージェントを1つのセルフホストスタジオにまとめています。** MITライセンスで無料、ビデオメモリ16GBのNVIDIAカードならほぼ全機能が動くと開発元は説明しています。バージョン3.12.3は2027年1月1日に公開されました。",
    quickAnswerTop: {
      ja: {
        question: "チャット、エージェント、ローカルメディア生成を1つのセルフホストアプリで使いたい場合、Guaardvarkは試す価値がありますか？",
        answer: "はい。ビデオメモリ8GB以上のNVIDIAカードがあり、Linux・WSL2・Dockerを扱えるなら、開発元によれば無料のMITライセンスアプリ1つで動画、画像、音楽、ファイル対話、エージェントをまかなえます。",
        bullets: [
          "最初にハードウェアを確認してください。開発元はビデオメモリ8GB以上のCUDA対応GPU（動画には16GB推奨）を挙げ、NVIDIAカードのないマシンではチャットと文書検索、音声、コーディングエージェントの群れ、動画エディター、MCPサーバーのみが動作すると述べています。",
          "実行する前にインストールスクリプトを読んでください。READMEはcurlからbashへのコマンドでインストールし、先にinstall.shをダウンロードして読むこともできると述べています。開発元によれば、主な対象はLinuxで、Windows 11はWSL2またはDocker経由、Apple Siliconへの対応は部分的です。",
          "任意の外部通信機能を確認してください。開発元によれば、外部への通信経路はすべて、有効にするまでオフです。インストールカウンター、Webアクセス、自分のAPIキーが必要なAnthropicのClaudeによる任意のセカンドオピニオンも含まれます。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Guaardvarkの入手方法",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "Guaardvarkとは",
        anchor: "what-is-guaardvark"
      },
      {
        label: "Guaardvarkのインストールと設定",
        anchor: "setup"
      },
      {
        label: "ハードウェアと対応プラットフォーム",
        anchor: "hardware"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "価格とライセンス",
        anchor: "pricing"
      },
      {
        label: "プライバシーと安全性",
        anchor: "privacy"
      },
      {
        label: "代替ツール",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvarkは、開発元によれば、ファイルとのチャット、エージェント、動画・画像・音楽・音声のローカル生成を自分のGPUで実行する、MITライセンスの無料セルフホストAIスタジオです。"
          },
          {
            type: "plain-terms",
            text: "自分のコンピューターにアプリを1つインストールしてブラウザーで開くと、開発元によれば、チャットから動画生成までがすべて自分のマシンで動き、クラウドアカウントも利用ごとの料金も不要になります。"
          }
        ],
        items: [
          "料金：開発元によれば、スタジオは無料でMITライセンスです。料金ページには有料の追加要素として、パックと将来のWindows向けパッケージ版Guaardvark Studioも挙げられています。",
          "READMEによる対応環境：主な対象はNVIDIA GPU搭載のLinuxで、Windows 11はWSL2またはDocker Desktop経由、Apple SiliconはGPU機能がMetal経由で順次対応、LinuxのAMD RadeonカードはROCmのDockerイメージを使います。",
          "開発元による機能：出典付きのチャットと文書検索、専用デスクトップ上で動く画面操作エージェント、並列のコーディングエージェント、15種類のローカル動画モデル、画像・音楽・音声の生成、LoRA学習、MCPサーバーの内蔵。",
          "開発元によるハードウェア要件：ビデオメモリ8GB以上のCUDA対応GPU、動画には16GB推奨。NVIDIAカードがない場合は、チャットと文書検索、音声、コーディングエージェントの群れ、動画エディター、MCPサーバーのみが動作します。",
          "対象バージョン：2027年1月1日の3.12.3。リポジトリは2027年1月1日に更新され、作成は2026年3月です。",
          "開発元：サイトのフッターはAlbenze, Inc.、ライセンスファイルはDean Albenzeと記載。住所は見つかりませんでした。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストは行っていません。PromptQuorumはGuaardvarkをインストールも実行もしていません。速度、品質、プライバシー、安全性の説明は開発元の主張です。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Guaardvarkの入手方法",
        content: [
          "**開発元によれば、Guaardvarkは無料でダウンロードでき、LinuxではGitHubリポジトリから1つのコマンドでインストールできます。Windows 11、Apple SiliconのmacOS、Dockerには別の手順があります。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "ウェブサイト",
            "リンク": "[guaardvark.com](https://guaardvark.com)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[Guaardvarkのダウンロード](https://guaardvark.com/download/)"
          },
          {
            "項目": "ソースコードとリリース",
            "リンク": "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            "項目": "Androidリモートアプリ",
            "リンク": "[Google PlayのGuaardvark Mobile](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "READMEによれば、NVIDIA GPU搭載のLinuxでは、開発元のcurlからbashへのインストールコマンドを実行します。リポジトリをクローンしてstart.shを実行し、その後ブラウザーでポート5173のアプリを開きます。install.shは実行前にダウンロードして読めます。Windows 11にはWSL2またはDocker Desktopが必要です。Androidアプリは、Guaardvarkを動かしているマシンを操作するだけで、開発元によれば、スマートフォン上ではモデルは動きません。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Guaardvark"
        ],
        rows: [
          {
            "項目": "バージョン",
            Guaardvark: "3.12.3"
          },
          {
            "項目": "最終更新",
            Guaardvark: "2027年1月1日（GitHubリポジトリ）"
          },
          {
            "項目": "ソースコードのライセンス",
            Guaardvark: "MIT"
          },
          {
            "項目": "価格（開発元）",
            Guaardvark: "スタジオは無料。有料パックと将来のWindows版"
          },
          {
            "項目": "OS",
            Guaardvark: "Linux、Windows 11（WSL2/Docker）、macOS（一部）"
          },
          {
            "項目": "動作場所（開発元）",
            Guaardvark: "自分のマシン（開発元による）"
          },
          {
            "項目": "オフライン動作（開発元）",
            Guaardvark: "モデル取得後は可（開発元による）"
          },
          {
            "項目": "任意のオンライン機能（開発元）",
            Guaardvark: "インストールカウンター、Webアクセス、Claudeの助言"
          },
          {
            "項目": "動画生成",
            Guaardvark: "あり、ローカル15モデル（README）"
          },
          {
            "項目": "インペインティング",
            Guaardvark: "あり（README）"
          },
          {
            "項目": "APIとMCPサーバー",
            Guaardvark: "あり、REST APIとMCPサーバー（README）"
          },
          {
            "項目": "ビデオメモリ（開発元）",
            Guaardvark: "8GB以上のVRAM、全機能には16GB"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "Guaardvarkとは",
        content: [
          "**単一のモデルではなく、複数のローカルAI作業を1つのWebインターフェースにまとめた、セルフホスト型のアプリケーションです。** READMEは、これをセルフホスト型のAIスタジオと呼び、自分のファイルとのチャット、実際のデスクトップとブラウザーを使うエージェント、並列のコーディングエージェント、動画・画像・音楽・音声の生成を、Ollama、ComfyUI、Guaardvark独自のGPUサービスを通じて自分のGPUで実行すると説明しています。",
          "文書については、開発元は、Postgresのベクトルストア上で動くローカルのRAG（検索拡張生成）を挙げています。キーワード検索とベクトル検索、再ランキング、元ファイル（PDFではページも）を示す回答が特徴です。READMEによれば、PDFのレイアウト解析には追加のモデルのインストールが必要で、スキャン文書にはOCRが必要ですが、OCRは標準ではインストールされません。",
          "開発元の画面操作エージェントは、隔離されたUbuntuデスクトップを操作し、ビジョンモデルで画面を見て、各ステップをチャットに表示します。コーディングエージェントの群れは、複数のエージェントを別々のgit worktreeで、Claude Codeまたは完全にローカルのOllama経由で実行します。50以上のツールを持つ内蔵MCPサーバーにより、Claude CodeやCursorなどのコーディングアシスタントがアプリを操作でき、デスクトップ・シェル・ブラウザーのツールは許可するまで非表示です。",
          "メディア面では、READMEはWan 2.2、LTX、HunyuanVideo、CogVideoXなど6系統・15種類のローカル動画モデルに加え、画像の生成と編集、ボーカル付きの音楽、3つの音声エンジン、同意が前提の音声クローン、LoRA学習を挙げています。Androidアプリはリモコンです。READMEによれば、スマートフォンがジョブを送り、作業はコンピューターが行います。",
          "開発元の表記は場所によって異なります。サイトのフッターにはAlbenze, Inc.とあり、ライセンスファイルとTRADEMARK.mdにはDean Albenzeとあります。GitHubアカウントは2026年2月、リポジトリは2026年3月に作成されました。"
        ]
      },
      setup: {
        id: "setup",
        title: "Guaardvarkのインストールと設定",
        content: "**NVIDIAカードのLinuxならコマンド1つで入ります。**",
        numberedItems: [
          "新しいUbuntuではまず`sudo apt install -y curl git`を実行します。",
          "`curl -fsSL https://guaardvark.com/install.sh | bash`を実行します（install.shは事前に読めます）。最新版が~/guaardvarkに入り、start.shが起動します（[導入ガイド](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)）。",
          "ブラウザーでhttp://localhost:5173を開きます。インストーラーが適したチャットモデルを取得します。",
          "画像と動画はモデルを選んで「Install」を押します。ダウンロードは一度だけです。.envにHugging Faceトークンを入れると制限を避けられます。",
          "Windows 11は`wsl --install`の後、Ubuntuで同じコマンド。LinuxのDockerは`./start-docker.sh --gpu --pull`。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェアと対応プラットフォーム",
        content: [
          "**開発元は、NVIDIAカード1枚のLinuxを主な対象とし、ビデオメモリ8GB以上のCUDA対応GPU、動画生成には16GBを推奨しています。** READMEの要件表には、Python 3.12、Node.js、PostgreSQL、Redis、Ollamaも挙げられており、start.shが初回実行時に依存関係をインストールすると書かれています。"
        ],
        items: [
          "GPUなし、またはNVIDIA以外のカード（開発元による）：チャットと文書検索、音声の入出力、コーディングエージェントの群れ、動画エディター、MCPサーバーが動作します。メディア生成機能には対応カードが必要です。",
          "NVIDIA 8〜12GB（開発元による）：ベクトルRAG、画面操作エージェント、SD・SDXLクラスの画像、アップスケール、12GBからの音楽、Wan 2.2動画が加わります。5Bモデルは6GBから、14Bの画像から動画へのモデルは8GBから使えます。",
          "NVIDIA 16GB（開発元による）：全機能が動きます。すべての画像モデルと、24GBと48GBが必要な大型の2つのMiniMax H3を除くすべての動画モデルが対象です。",
          "LinuxのAMD Radeon：開発元はROCmのDockerイメージを公開しており、RX 7900 XTXでチャット、文書検索、画像、Wan 2.2 14B動画が動いたと述べています。Windows 11は、開発元によれば、NVIDIAカードでWSL2またはDocker Desktop経由で動作します。",
          "Apple SiliconのmacOS：READMEによれば対応しており、GPU機能はMetal経由で順次対応します。INSTALL.mdには現在動作するものが列挙され、一部の機能は実験的と記されています。",
          "開発元によれば、動画の最低要件のうち2つは、メモリを制限した16GBカードで測定したもので、実際の6GBや8GBのカードではありません。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        content: "**チャットはOllama、メディアはComfyUIと独自のGPUサービスで動きます。**",
        items: [
          "**チャット：** 環境に合うOllamaモデルが選ばれます。十分なGPUがなければ小さいQwenモデルになります。",
          "**自分のOllama：** `./start.sh --external-ollama`で起動すると、スクリプトは手を触れません。",
          "**メディア：** Wan 2.2、LTX-2.5、HunyuanVideoを含む動画モデル15種と、画像・音楽・音声モデルを個別に導入します。",
          "**オフライン：** 開発元によれば、モデル取得後はネットワークなしで動きます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**自分のファイル：** PDF、Word、表計算、コードを入れて質問すると、回答は文書名を示します。",
          "**ミュージックビデオ：** 曲を入れて絵コンテを承認すると、拍に合わせて編集します。",
          "**コーディングエージェント：** 最大20体が1つのリポジトリをそれぞれのgit worktreeで担当します。",
          "**コーディング支援ツール：** `guaardvark mcp install`でClaude CodeやCursorとMCPで接続します。",
          "**スマートフォン：** 無料のAndroidアプリから作業をPCに送り、結果を受け取ります。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**sudoでstart.shを実行：** 通常ユーザーで実行します。パスワードは必要時に聞かれます。",
          "**pgvectorがない：** 「extension \"vector\" is not available」はPostgreSQL拡張がない状態です。start.shが導入します。",
          "**WSL2のメモリ不足：** Ubuntuは初期設定でRAMの半分です。.wslconfigで増やします。",
          "**macOSのポート5000：** AirPlayが使うため、バックエンドは5055です。",
          "**Macで全機能を期待：** 画面操作エージェントはLinux専用で、Metalでの動画生成はプロジェクトが確認していません。",
          "**NVIDIAなしで画像や動画を期待：** 対話、音声、エージェント群、動画編集、MCPは動きますが生成は動きません（[ハードウェアガイド](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md)）。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "価格とライセンス",
        content: [
          "**スタジオは無料です。開発元の料金ページによれば、MITライセンスのオープンソースで、無料です。** 同じページは有料の追加要素としてパックと、将来のWindows向けパッケージ版Guaardvark Studioを挙げています。READMEによればMITライセンスはコードが対象で名称は含まれず、名称の扱いはTRADEMARK.mdに記されています。",
          "費用はハードウェア代です。ダウンロードする画像・動画・音楽・音声モデルは第三者のもので各自のライセンスがあるため、商用利用の前に確認してください。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと安全性",
        content: [
          "**開発元によれば、Guaardvarkは自分のコンピューター上で動作し、プロンプト、文書、レンダリング結果は自分のマシンに残ります。** READMEは、外部へのすべての通信経路が1つのファイルegress.jsonに宣言されており、設定または人が有効にするまでオフのままだと補足しています。検討すべき点は次のとおりです。"
        ],
        items: [
          "テレメトリー：プライバシーのページによれば、ソフトウェアは利用状況やクラッシュのレポートを送らず、設定を1つ有効にしない限り何も収集しません。その設定とはインストールカウンターで、READMEによれば、1日1回、ランダムなID、バージョン、OSの種類、インストール形態を送ります。同じページによれば、ウェブサイト自体はGoogleアナリティクスを使っています。",
          "READMEによる任意の外部通信機能：モデルはインストール時にダウンロードされ、Webアクセスは初期状態でオフの設定です。ソーシャルアカウントへの投稿と音声のクローンは、明示的な承認を待ちます。",
          "Claudeの助言：READMEは、Uncle Claudeという任意の機能を説明しています。AnthropicのAPIを呼び出し、環境にANTHROPIC_API_KEYがなければ何も送りません。キーがあれば、自分で開始したときに動作し、初期状態でオフの2つの設定により、すべてのチャットメッセージや定期レビューがAnthropicに送られる場合があります。",
          "エージェントとコード：READMEによれば、画面操作エージェントは隔離されたデスクトップで動作し、モデルが書いたコードはWebアクセスとそのコードオプションを有効にしない限りネットワークなしで実行され、MCPサーバーはデスクトップ・シェル・ブラウザーのツールを許可するまで隠し、アプリが自身のコードに書く修正はレビューを待ちます。",
          "インストール：READMEはcurlからbashへのコマンドでインストールし、リリースタグはハードウェアキーで署名され、インストーラーが検証すると述べています。install.shは先にダウンロードして読めます。シェルにパイプするスクリプトは慎重に扱ってください。",
          "音声と文書：アプリは自分のファイル、プロンプト、録音を扱います。音声をクローンしたり他人の文書を処理したりする前に、同意を確認し、自分に適用される法律を確認してください。これは法的助言ではありません。",
          "3.12.3の安全性の修正：ネットワークアクセスが有効だと、同じネットワークの別の機器がツールを自分で承認し、ファイルを読み書きできました。有効にしている場合は更新してください。初期設定のオフなら他の機器は到達できなかったと開発元は説明しています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvarkと代替ツールの比較",
        content: [
          "Guaardvarkは、以下のアプリがそれぞれ個別に行うことをまとめています。必要なのが一部の機能だけなら、専門のアプリのほうが導入しやすいかもしれません。"
        ],
        columns: [
          "アプリ",
          "対応OS",
          "価格モデルとライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "Guaardvark",
            "対応OS": "Linux、Windows 11、Mac",
            "価格モデルとライセンス": "無料、MIT",
            "主な違い": "チャット・エージェント・メディアを1つに"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応OS": "Mac、Windows、Linux、Web",
            "価格モデルとライセンス": "無料、MIT",
            "主な違い": "チャットと文書のワークスペース"
          },
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格モデルとライセンス": "無料、GPL-3.0",
            "主な違い": "画像・動画のノードエディター"
          },
          {
            "アプリ": "[Amuse](/ja/power-local-llm/amuse-review)",
            "対応OS": "Windows",
            "価格モデルとライセンス": "無料、ソースはApache 2.0",
            "主な違い": "メディア生成のWindowsスタジオ"
          },
          {
            "アプリ": "[OpenMontage](/ja/power-local-llm/openmontage-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格モデルとライセンス": "無料、AGPL-3.0",
            "主な違い": "エージェント主導の動画制作"
          }
        ],
        note: "他社の機能や価格は変わります。判断する前に各プロジェクトを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Guaardvarkは誰が開発していますか？",
            a: "サイトのフッターはAlbenze, Inc.を挙げ、Guaardvarkをその会社の商標と説明しています。一方、LICENSEファイルとTRADEMARK.mdにはDean Albenzeとあり、コードはGitHubのguaardvarkアカウントにあります。"
          },
          {
            q: "Guaardvarkはローカルで動きますか？",
            a: "開発元によれば、はい。READMEは、クラウドのAPIキーなしですべてが自分のGPUで動くと述べ、プライバシーのページは、ソフトウェアが自分のコンピューター上で動き、プロンプト、文書、レンダリング結果が自分のマシンに残ると述べています。任意の外部通信機能もありますが、有効にするまでオフです。インストールカウンター、Webアクセス、自分のAPIキーが必要なClaudeによる任意のセカンドオピニオンがあります。"
          },
          {
            q: "Guaardvarkは無料ですか？",
            a: "スタジオは無料です。開発元の料金ページによれば、MITライセンスのオープンソースで、無料です。 同じページは有料の追加要素としてパックと、将来のWindows向けパッケージ版Guaardvark Studioを挙げています。READMEによればMITライセンスはコードが対象で名称は含まれず、名称の扱いはTRADEMARK.mdに記されています。"
          },
          {
            q: "WindowsとMacでも動きますか？",
            a: "READMEによれば、主な対象はNVIDIA GPU搭載のLinuxです。Windows 11ではNVIDIAカードでWSL2またはDocker Desktop経由で動作し、Apple SiliconのmacOSはGPU機能がMetal経由で順次対応するため、一部の機能が使えない場合があります。"
          },
          {
            q: "Androidアプリはありますか？",
            a: "READMEは、Google Play上のGuaardvark Mobileを挙げています。Android 8以降で無料で、ソースコードはリポジトリにあります。READMEによれば、スマートフォンではモデルは動きません。自宅のネットワークまたはTailscale接続を通じて、自分のGuaardvarkマシンにジョブを送ります。リモコンであり、スマートフォンでモデルを動かす手段ではありません。"
          },
          {
            q: "ファイルやプロンプトは開発元に送られますか？",
            a: "開発元は、利用状況やクラッシュのレポートは送らず、外部通信機能を有効にしない限り何もマシンから出ていかないと述べています。任意のインストールカウンターは、1日1回、ランダムなID、バージョン、OSの種類、インストール形態を送ります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "NVIDIAカードがあり、Linux・WSL2・Dockerでの導入に抵抗がなく、ファイルとのチャット、エージェント、動画・画像・音楽・音声のローカル生成を1つのセルフホストアプリで使いたいなら、Guaardvarkは試してみる価値のある選択肢に見えます。このレビューの数日前にも更新されています。",
          "検討すべき点は、メディア機能に必要なハードウェア、主な対象がLinuxでWindowsはWSL2またはDocker経由、Apple Siliconは一部対応、リポジトリが2026年3月作成、開発元名が2通り、第三者モデルのライセンスです。チャットやノード型の画像作業だけなら、専門ツールのほうが簡単かもしれません。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Guaardvarkのウェブサイト](https://guaardvark.com) — 製品説明、対応プラットフォーム、ダウンロード、フッター。",
          "[GitHubのGuaardvark](https://github.com/guaardvark/guaardvark) — ソースコード、README、MITライセンス、SECURITY.md、TRADEMARK.md。README の記載とした内容には、README からリンクされた詳細ガイド docs/guide.md も含みます。",
          "[Guaardvarkのリリース](https://github.com/guaardvark/guaardvark/releases) — 2027年1月1日のバージョン3.12.3とリリースノート。",
          "[インストールガイド](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux、WSL2経由のWindows 11、Docker、Apple SiliconのmacOS。",
          "[Guaardvarkの料金ページ](https://guaardvark.com/pricing/) — 無料のMITライセンスのコアと、将来の商用サービスに関する開発元の記述。",
          "[Guaardvarkのプライバシーページ](https://guaardvark.com/privacy/) — ローカル処理、テレメトリー、ウェブサイトの解析。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — ローカルモデル向けのチャットと文書のワークスペース。",
          "[ComfyUIレビュー](/ja/power-local-llm/comfyui-review) — Guaardvarkが作業を引き渡せる、ノードベースの画像・動画エディター。",
          "[Amuseレビュー](/ja/power-local-llm/amuse-review) — 画像・動画・音楽をローカルで生成するWindows向けスタジオ。",
          "[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-zh.webp",
    title: "Guaardvark 评测：15 个本地视频模型与文件对话",
    seoTitle: "Guaardvark 评测：本地视频生成与文件对话",
    intro: "Guaardvark 是一款采用 MIT 许可的免费 AI 工作室，安装在自己的电脑上，可与文件对话、运行智能体，并用自己的 GPU 生成视频、图像、音乐和语音。本评测依据 2027 年 1 月 1 日查阅的代码仓库、文档和官网，介绍安装、硬件、本地模型、用法、常见问题、价格、隐私和替代方案。",
    metaDescription: "Guaardvark 评测：采用 MIT 许可的免费自托管 AI 工作室，内置 15 个本地视频模型、文件对话和智能体。本文介绍安装、硬件要求和隐私。",
    twitterDescription: "Guaardvark 评测：采用 MIT 许可的免费自托管 AI 工作室，内置 15 个本地视频模型、文件对话和智能体。本文介绍安装、硬件要求和隐私。",
    audience: "拥有 NVIDIA 显卡、能够在 Linux、WSL2 或 Docker 下完成部署，并希望用一个自托管应用实现文件聊天、智能体以及本地视频、图像、音乐和语音生成的用户。",
    readTime: "阅读约9分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "guaardvark 评测",
      "guaardvark ai 工作室",
      "guaardvark 安装",
      "自托管 ai 工作室",
      "本地 ai 视频生成",
      "自托管 rag 与智能体"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**据开发者介绍，Guaardvark 把 15 个本地视频模型、图像、音乐和语音生成、文件对话以及桌面智能体整合进一个自托管工作室。** 它以 MIT 许可免费提供，16 GB 显存的 NVIDIA 显卡即可运行几乎全部功能（开发者说法）。3.12.3 版发布于 2027 年 1 月 1 日。",
    quickAnswerTop: {
      zh: {
        question: "如果你想用一个自托管应用完成聊天、智能体和本地媒体生成，Guaardvark 值得一试吗？",
        answer: "值得，前提是你有 8 GB 以上显存的 NVIDIA 显卡并能使用 Linux、WSL2 或 Docker：据开发者介绍，一个采用 MIT 许可的免费应用就能覆盖视频、图像、音乐、文件对话和智能体。",
        bullets: [
          "先确认硬件：开发者列出了 8 GB 以上显存的 CUDA GPU（视频生成建议 16 GB），并说明没有 NVIDIA 显卡的机器只能运行聊天与文档搜索、语音、编程智能体集群、视频编辑器和 MCP 服务器。",
          "运行之前先读安装脚本：README 通过 curl 管道到 bash 的命令安装，并说明可以先下载并阅读 install.sh；据开发者介绍，Linux 是主要目标，Windows 11 通过 WSL2 或 Docker 运行，对 Apple Silicon 的支持不完整。",
          "检查可选的对外功能：据开发者介绍，所有对外通信在你开启之前都是关闭的，包括安装计数器、联网访问，以及需要你自己 API 密钥的、来自 Anthropic Claude 的可选第二意见。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Guaardvark",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "它是什么",
        anchor: "what-is-guaardvark"
      },
      {
        label: "安装与设置 Guaardvark",
        anchor: "setup"
      },
      {
        label: "硬件与平台",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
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
        label: "价格与许可",
        anchor: "pricing"
      },
      {
        label: "隐私与安全",
        anchor: "privacy"
      },
      {
        label: "替代方案",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvark 是一款采用 MIT 许可的免费自托管 AI 工作室，据其开发者介绍，它在你自己的 GPU 上运行文件聊天、智能体，以及本地视频、图像、音乐和语音生成。"
          },
          {
            type: "plain-terms",
            text: "你在自己的电脑上安装一个应用并在浏览器中打开；据开发者介绍，从聊天到视频生成的一切随后都在你的机器上运行，无需云账号，也不按使用量收费。"
          }
        ],
        items: [
          "价格：开发者称工作室免费并采用 MIT 许可；价格页面还列出付费附加内容：扩展包，以及日后面向 Windows 的打包版 Guaardvark Studio。",
          "README 所述平台：以配备 NVIDIA GPU 的 Linux 为主要目标，Windows 11 通过 WSL2 或 Docker Desktop 运行，支持 Apple Silicon 且 GPU 功能通过 Metal 逐步到位，Linux 上的 AMD Radeon 显卡使用 ROCm Docker 镜像。",
          "开发者介绍的功能：带引用的聊天与文档搜索、在独立桌面上工作的屏幕智能体、并行的编程智能体、15 个本地视频模型、图像、音乐和语音生成、LoRA 训练，以及内置的 MCP 服务器。",
          "开发者给出的硬件要求：8 GB 以上显存的 CUDA GPU，视频生成建议 16 GB；没有 NVIDIA 显卡时，只能运行聊天与文档搜索、语音、编程智能体集群、视频编辑器和 MCP 服务器。",
          "涵盖版本：2027 年 1 月 1 日的 3.12.3；仓库于 2027 年 1 月 1 日更新，创建于 2026 年 3 月。",
          "开发者：网站页脚写 Albenze, Inc.，许可证文件写 Dean Albenze；未找到地址。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实测：PromptQuorum 没有安装或运行过 Guaardvark。关于速度、质量、隐私和安全的说法均来自开发者。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Guaardvark",
        content: [
          "**据开发者介绍，Guaardvark 可免费下载，在 Linux 上用一条命令即可从其 GitHub 仓库安装，另有适用于 Windows 11、Apple Silicon 上的 macOS 和 Docker 的方式。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[guaardvark.com](https://guaardvark.com)"
          },
          {
            "项目": "下载页面",
            "链接": "[Guaardvark 下载](https://guaardvark.com/download/)"
          },
          {
            "项目": "源代码与发布版本",
            "链接": "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            "项目": "安装指南",
            "链接": "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            "项目": "Android 遥控应用",
            "链接": "[Google Play 上的 Guaardvark Mobile](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "据 README：在配备 NVIDIA GPU 的 Linux 上，运行开发者提供的 curl 管道到 bash 的安装命令，它会克隆仓库并运行 start.sh，然后在浏览器中打开 5173 端口的应用；运行之前可以先下载并阅读 install.sh。Windows 11 需要 WSL2 或 Docker Desktop。Android 应用只负责控制一台运行 Guaardvark 的机器；据开发者介绍，手机本身不运行模型。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "属性",
          "Guaardvark"
        ],
        rows: [
          {
            "属性": "版本",
            Guaardvark: "3.12.3"
          },
          {
            "属性": "最近更新",
            Guaardvark: "2027 年 1 月 1 日（GitHub 仓库）"
          },
          {
            "属性": "源代码许可",
            Guaardvark: "MIT"
          },
          {
            "属性": "价格（开发者）",
            Guaardvark: "工作室免费；另有付费扩展包和未来的 Windows 版"
          },
          {
            "属性": "操作系统",
            Guaardvark: "Linux、Windows 11（WSL2/Docker）、macOS（部分）"
          },
          {
            "属性": "运行位置（开发者）",
            Guaardvark: "你自己的机器（据开发者）"
          },
          {
            "属性": "可离线使用（开发者）",
            Guaardvark: "模型下载后可以（据开发者）"
          },
          {
            "属性": "可选联网功能（开发者）",
            Guaardvark: "安装计数器、联网访问、Claude 建议"
          },
          {
            "属性": "视频生成",
            Guaardvark: "支持，15 个本地模型（README）"
          },
          {
            "属性": "局部重绘（inpainting）",
            Guaardvark: "支持（README）"
          },
          {
            "属性": "API 与 MCP 服务器",
            Guaardvark: "支持，REST API 和 MCP 服务器（README）"
          },
          {
            "属性": "显存（开发者）",
            Guaardvark: "8 GB+ VRAM；完整功能需 16 GB"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "Guaardvark 是什么",
        content: [
          "**它是一个自托管应用，把多种本地 AI 工作整合在同一个网页界面之后，而不是某个单一模型。** README 称它是自托管 AI 工作室，并描述了与你自己的文件聊天、使用真实桌面和浏览器的智能体、并行的编程智能体，以及视频、图像、音乐和语音生成，全部通过 Ollama、ComfyUI 和 Guaardvark 自有的 GPU 服务在你自己的 GPU 上运行。",
          "对于文档，开发者介绍了基于 Postgres 向量存储的本地检索增强生成（RAG），包括关键词与向量搜索、重排序，以及会标明来源文件（PDF 还会标明页码）的回答。据 README，PDF 版面解析需要额外安装模型，扫描文档需要 OCR，而 OCR 默认没有安装。",
          "开发者的屏幕智能体控制一个隔离的 Ubuntu 桌面，通过视觉模型观察屏幕，并在聊天中显示每一步；编程智能体集群在各自独立的 git 工作树中运行多个智能体，可使用 Claude Code，也可通过 Ollama 完全在本地运行。内置的 MCP 服务器提供 50 多个工具，让 Claude Code 和 Cursor 等编程助手可以操控该应用，而桌面、Shell 和浏览器工具在你允许之前保持隐藏。",
          "在媒体方面，README 列出了六个系列共 15 个本地视频模型，包括 Wan 2.2、LTX、HunyuanVideo 和 CogVideoX，另有图像生成与编辑、带人声的音乐、三种语音引擎、需经同意的声音克隆和 LoRA 训练。Android 应用是一个遥控器：据 README，手机发送任务，由电脑完成工作。",
          "开发者在不同位置的署名并不一致：网站页脚写的是 Albenze, Inc.，而许可证文件和 TRADEMARK.md 写的是 Dean Albenze。GitHub 账号创建于 2026 年 2 月，仓库创建于 2026 年 3 月。"
        ]
      },
      setup: {
        id: "setup",
        title: "安装与设置 Guaardvark",
        content: "**在带 NVIDIA 显卡的 Linux 上只需一条命令。**",
        numberedItems: [
          "全新的 Ubuntu 请先运行 `sudo apt install -y curl git`。",
          "运行 `curl -fsSL https://guaardvark.com/install.sh | bash`（可以先阅读 install.sh）。最新版本会装到 ~/guaardvark 并启动 start.sh（[安装指南](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)）。",
          "在浏览器打开 http://localhost:5173；安装器会下载适合本机的聊天模型。",
          "图像和视频：选择模型并点击 Install，只需下载一次。在 .env 中添加 Hugging Face 令牌可避免限速。",
          "Windows 11：先运行 `wsl --install`，再在 Ubuntu 中执行同一命令。Linux 上的 Docker：`./start-docker.sh --gpu --pull`。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件与平台",
        content: [
          "**开发者把配备一张 NVIDIA 显卡的 Linux 作为主要目标，并列出 8 GB 以上显存的 CUDA GPU，视频生成建议 16 GB。** README 的要求表还列出了 Python 3.12、Node.js、PostgreSQL、Redis 和 Ollama，并说明 start.sh 会在首次运行时安装依赖。"
        ],
        items: [
          "没有 GPU 或没有 NVIDIA 显卡（据开发者）：可运行聊天与文档搜索、语音输入输出、编程智能体集群、视频编辑器和 MCP 服务器；媒体生成功能需要受支持的显卡。",
          "8 至 12 GB 的 NVIDIA（据开发者）：增加向量 RAG、屏幕智能体、SD 和 SDXL 级别的图像、放大、12 GB 起的音乐，以及 Wan 2.2 视频，其中 5B 模型 6 GB 起，14B 图生视频模型 8 GB 起。",
          "16 GB 的 NVIDIA（据开发者）：完整的工作室，所有图像模型和除两个较大 MiniMax H3 版本（需要 24 GB 和 48 GB）以外的所有视频模型。",
          "Linux 上的 AMD Radeon：开发者发布了 ROCm Docker 镜像，并称 RX 7900 XTX 运行过聊天、文档搜索、图像和 Wan 2.2 14B 视频；据开发者介绍，Windows 11 在 NVIDIA 显卡上通过 WSL2 或 Docker Desktop 运行。",
          "Apple Silicon 上的 macOS：据 README 受支持，GPU 功能通过 Metal 逐步到位；INSTALL.md 列出了目前可用的功能，其中部分功能标注为实验性。",
          "开发者称，视频最低要求中有两项是在限制内存的 16 GB 显卡上测得的，并非真实的 6 GB 或 8 GB 显卡。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**聊天模型经 Ollama 运行，媒体模型经 ComfyUI 和自带的 GPU 服务运行。**",
        items: [
          "**聊天：** 系统按硬件选择 Ollama 模型；没有足够 GPU 时使用更小的 Qwen 模型。",
          "**自有 Ollama：** 用 `./start.sh --external-ollama` 启动，脚本不会改动你的服务。",
          "**媒体：** 包括 Wan 2.2、LTX-2.5、HunyuanVideo 在内的 15 个视频模型，以及图像、音乐和语音模型，可逐个安装。",
          "**离线：** 开发者称模型下载后断网也能使用。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**自己的文件：** 放入 PDF、Word、表格或代码提问，回答会注明来源文档。",
          "**音乐视频：** 放入歌曲、确认分镜后，按节拍剪辑。",
          "**编程智能体：** 集群最多 20 个智能体处理同一仓库，各自使用独立的 git worktree。",
          "**编程助手：** `guaardvark mcp install` 通过 MCP 连接 Claude Code、Cursor 等。",
          "**手机：** 免费的 Android 应用把任务发到电脑并取回结果。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用 sudo 运行 start.sh：** 请用普通用户运行，需要时它会询问密码。",
          "**缺少 pgvector：** “extension \"vector\" is not available” 表示缺少 PostgreSQL 扩展，start.sh 会安装。",
          "**WSL2 内存不足：** Ubuntu 默认只获得一半内存，可在 .wslconfig 中调高。",
          "**macOS 的 5000 端口：** 被 AirPlay 占用，后端改用 5055。",
          "**以为 Mac 上功能齐全：** 屏幕智能体仅支持 Linux，项目也未验证 Metal 上的视频生成。",
          "**没有 NVIDIA 显卡却想生成图像或视频：** 聊天、语音、集群、视频编辑和 MCP 可用，生成功能不可用（[硬件指南](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md)）。"
        ]
      },
      pricing: {
        id: "pricing",
        title: "价格与许可",
        content: [
          "**工作室免费：开发者的价格页面称其采用 MIT 许可、开源且免费。** 同一页面列出付费附加内容：扩展包，以及日后面向 Windows 的打包版 Guaardvark Studio。README 称 MIT 许可只涵盖代码、不含名称；名称的使用规则见 TRADEMARK.md。",
          "你的成本是硬件。应用下载的图像、视频、音乐和语音模型来自第三方，各有许可，商用前请核对。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与安全",
        content: [
          "**开发者称，Guaardvark 在你的电脑上运行，你的提示词、文档和渲染结果保留在你自己的机器上。** README 补充说，所有对外通信路径都在一个文件 egress.json 中声明，在设置或用户开启之前保持关闭。需要权衡的要点："
        ],
        items: [
          "遥测：隐私页面称软件不发送使用情况或崩溃报告，除非你开启一项设置，否则不收集任何内容；这项设置是安装计数器，据 README 每天发送一次随机 ID、版本、操作系统系列和安装方式。据同一页面，网站本身使用 Google Analytics。",
          "README 所述的可选对外功能：安装模型时会下载模型，联网访问是默认关闭的设置，向社交账号发帖和克隆声音都需要你明确批准。",
          "Claude 建议：README 描述了一项名为 Uncle Claude 的可选功能，它会调用 Anthropic 的 API，环境中没有 ANTHROPIC_API_KEY 时不发送任何内容；有密钥时，它在你启动时运行，另有两项默认关闭的设置可能把每条聊天消息或定期审查发送给 Anthropic。",
          "智能体与代码：据 README，屏幕智能体在隔离的桌面上工作，模型编写的代码在没有开启联网访问及其代码选项时无法访问网络，MCP 服务器在你允许之前隐藏桌面、Shell 和浏览器工具，应用为自身代码编写的修复会等待你的审查。",
          "安装：README 通过 curl 管道到 bash 的命令安装，并称发布标签使用硬件密钥签名并由安装程序校验；你可以先下载并阅读 install.sh。对任何要通过管道送入 Shell 的脚本都要谨慎。",
          "声音与文档：应用会处理你的文件、提示词和录音，因此在克隆声音或处理他人文档之前，请先确认已获同意，并核对适用于你的法律；这不是法律意见。",
          "3.12.3 的安全修复：开启网络访问时，局域网内的其他设备可自行批准工具并读取或修改文件。若已开启请立即更新；默认关闭时，开发者称其他设备无法访问。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark 与替代方案对比",
        content: [
          "Guaardvark 把下列应用各自分开做的事情整合在一起；如果你只需要其中一部分，专门的应用可能更容易部署。"
        ],
        columns: [
          "应用",
          "平台",
          "价格模式与许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "Guaardvark",
            "平台": "Linux、Windows 11、Mac",
            "价格模式与许可": "免费，MIT",
            "主要区别": "聊天、智能体和媒体合一"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格模式与许可": "免费，MIT",
            "主要区别": "聊天与文档工作区"
          },
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Mac、Windows、Linux",
            "价格模式与许可": "免费，GPL-3.0",
            "主要区别": "图像与视频节点编辑器"
          },
          {
            "应用": "[Amuse](/zh/power-local-llm/amuse-review)",
            "平台": "Windows",
            "价格模式与许可": "免费，源码 Apache 2.0",
            "主要区别": "Windows 媒体生成工作室"
          },
          {
            "应用": "[OpenMontage](/zh/power-local-llm/openmontage-review)",
            "平台": "Mac、Windows、Linux",
            "价格模式与许可": "免费，AGPL-3.0",
            "主要区别": "智能体驱动的视频制作"
          }
        ],
        note: "第三方的功能和价格会变化；决定前请逐一核对各项目。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Guaardvark 由谁开发？",
            a: "网站页脚写的是 Albenze, Inc.，并称 Guaardvark 是该公司的商标，而 LICENSE 文件和 TRADEMARK.md 写的是 Dean Albenze；代码托管在 GitHub 的 guaardvark 账号下。"
          },
          {
            q: "Guaardvark 在本地运行吗？",
            a: "据开发者介绍，是的：README 称一切都在你自己的 GPU 上运行，无需云 API 密钥，隐私页面称软件在你的电脑上运行，提示词、文档和渲染结果都保留在你的机器上。可选的对外功能在你开启之前保持关闭，包括安装计数器、联网访问，以及需要你自己 API 密钥的、来自 Claude 的可选第二意见。"
          },
          {
            q: "Guaardvark 免费吗？",
            a: "工作室免费：开发者的价格页面称其采用 MIT 许可、开源且免费。 同一页面列出付费附加内容：扩展包，以及日后面向 Windows 的打包版 Guaardvark Studio。README 称 MIT 许可只涵盖代码、不含名称；名称的使用规则见 TRADEMARK.md。"
          },
          {
            q: "它能在 Windows 和 Mac 上运行吗？",
            a: "据 README，以配备 NVIDIA GPU 的 Linux 为主要目标。Windows 11 在 NVIDIA 显卡上通过 WSL2 或 Docker Desktop 运行；Apple Silicon 上的 macOS 受支持，GPU 功能通过 Metal 逐步到位，因此部分功能可能缺失。"
          },
          {
            q: "有 Android 应用吗？",
            a: "README 提到 Google Play 上的 Guaardvark Mobile，适用于 Android 8 及更高版本，免费，源代码在仓库中。据 README，手机不运行模型：它通过你的网络或 Tailscale 连接把任务发送到你自己的 Guaardvark 机器。它是一个遥控器，而不是在手机上运行模型的方式。"
          },
          {
            q: "它会把我的文件或提示词发送给开发者吗？",
            a: "开发者称它不发送使用情况或崩溃报告，除非你开启某项对外功能，否则任何内容都不会离开你的机器；可选的安装计数器每天发送一次随机 ID、版本、操作系统系列和安装方式。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "如果你有 NVIDIA 显卡，能在 Linux、WSL2 或 Docker 下完成部署，并希望在一个自托管应用中同时获得文件聊天、智能体以及本地视频、图像、音乐和语音生成，Guaardvark 看起来是值得一试的选择，而且在本评测前几天刚刚更新过。",
          "需要权衡：媒体功能所需的硬件；以 Linux 为主，Windows 经 WSL2 或 Docker，Apple Silicon 仅部分支持；仓库创建于 2026 年 3 月；两种开发者署名；第三方模型的许可。如果只需要聊天或节点式图像处理，专门的工具可能更简单。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Guaardvark 官网](https://guaardvark.com) — 产品介绍、平台、下载和页脚。",
          "[GitHub 上的 Guaardvark](https://github.com/guaardvark/guaardvark) — 源代码、README、MIT 许可、SECURITY.md 和 TRADEMARK.md。标注为 README 的内容，也包括其链接的完整指南 docs/guide.md。",
          "[Guaardvark 发布版本](https://github.com/guaardvark/guaardvark/releases) — 2027 年 1 月 1 日的 3.12.3 版本及发布说明。",
          "[安装指南](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux、通过 WSL2 的 Windows 11、Docker 以及 Apple Silicon 上的 macOS。",
          "[Guaardvark 定价页](https://guaardvark.com/pricing/) — 免费的 MIT 许可核心，以及开发者关于未来商业服务的说明。",
          "[Guaardvark 隐私页面](https://guaardvark.com/privacy/) — 本地处理、遥测和网站分析。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 面向本地模型的聊天与文档工作区。",
          "[ComfyUI 评测](/zh/power-local-llm/comfyui-review) — Guaardvark 可以把工作交给它的节点式图像与视频编辑器。",
          "[Amuse 评测](/zh/power-local-llm/amuse-review) — 用于本地图像、视频和音乐生成的 Windows 工作室。",
          "[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-es.webp",
    title: "Reseña de Guaardvark: 15 modelos de vídeo local y chat",
    seoTitle: "Reseña de Guaardvark: vídeo local y chat de archivos",
    intro: "Guaardvark es un estudio de IA gratuito con licencia MIT que instalas en tu equipo para chatear con tus archivos, ejecutar agentes y generar vídeo, imágenes, música y voz en tu GPU. Esta reseña cubre instalación, hardware, modelos locales, uso, problemas frecuentes, precio, privacidad y alternativas, a partir del repositorio, la documentación y la web leídos el 1 de enero de 2027.",
    metaDescription: "Reseña de Guaardvark: estudio de IA gratis con licencia MIT, 15 modelos de vídeo locales, chat con tus archivos y agentes. Instalación y privacidad.",
    twitterDescription: "Reseña de Guaardvark: estudio de IA gratis con licencia MIT, 15 modelos de vídeo locales, chat con tus archivos y agentes. Instalación y privacidad.",
    audience: "Personas con una tarjeta gráfica NVIDIA que se manejan con una instalación en Linux, WSL2 o Docker y quieren una app autoalojada para chatear con sus archivos, usar agentes y generar vídeo, imágenes, música y voz en local.",
    readTime: "9 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "reseña guaardvark",
      "guaardvark estudio de ia",
      "instalar guaardvark",
      "estudio de ia autoalojado",
      "generación de vídeo con ia local",
      "rag y agentes autoalojados"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**Según su desarrollador, Guaardvark reúne en un estudio autoalojado 15 modelos de vídeo locales, generación de imágenes, música y voz, chat con tus archivos y agentes de escritorio.** Es gratis con licencia MIT y una tarjeta NVIDIA con 16 GB de memoria de vídeo ejecuta casi todo el estudio, según el desarrollador. La versión 3.12.3 salió el 1 de enero de 2027.",
    quickAnswerTop: {
      es: {
        question: "¿Vale la pena probar Guaardvark si quieres una sola app autoalojada para chat, agentes y generación local de medios?",
        answer: "Sí, si tienes una tarjeta NVIDIA con 8 GB de memoria de vídeo o más y te manejas con Linux, WSL2 o Docker: según el desarrollador, una app gratuita con licencia MIT cubre entonces vídeo, imágenes, música, chat de archivos y agentes.",
        bullets: [
          "Comprueba primero el hardware: el desarrollador indica una GPU CUDA con 8 GB de memoria de vídeo o más (16 GB recomendados para vídeo) y dice que un equipo sin tarjeta NVIDIA solo ejecuta el chat y la búsqueda de documentos, la voz, el enjambre de agentes de código, el editor de vídeo y el servidor MCP.",
          "Lee el script de instalación antes de ejecutarlo: el README instala con un comando curl hacia bash y dice que puedes descargar y leer install.sh antes; Linux es el objetivo principal, Windows 11 funciona con WSL2 o Docker y la compatibilidad con Apple Silicon es parcial, según el desarrollador.",
          "Revisa las funciones salientes opcionales: según el desarrollador, cada ruta saliente está desactivada hasta que la actives, incluido un contador de instalaciones, el acceso web y una segunda opinión opcional de Claude de Anthropic que necesita tu propia clave de API."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Conseguir Guaardvark",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué es",
        anchor: "what-is-guaardvark"
      },
      {
        label: "Instalar y configurar Guaardvark",
        anchor: "setup"
      },
      {
        label: "Hardware y plataformas",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Precio y licencia",
        anchor: "pricing"
      },
      {
        label: "Privacidad y seguridad",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvark es un estudio de IA autoalojado, gratuito y con licencia MIT que, según su desarrollador, ejecuta en tu propia GPU chat con tus archivos, agentes y generación local de vídeo, imágenes, música y voz."
          },
          {
            type: "plain-terms",
            text: "Instalas una app en tu propio equipo y la abres en el navegador; según el desarrollador, todo, desde el chat hasta la generación de vídeo, se ejecuta entonces en tu máquina, sin cuentas en la nube ni tarifas por uso."
          }
        ],
        items: [
          "Precio: según el desarrollador, el estudio es gratuito y tiene licencia MIT; su página de precios cita además extras de pago: packs y, más adelante, un Guaardvark Studio empaquetado para Windows.",
          "Plataformas, según el README: Linux con GPU NVIDIA es el objetivo principal, Windows 11 funciona con WSL2 o Docker Desktop, Apple Silicon es compatible con funciones de GPU que llegan a través de Metal, y las tarjetas AMD Radeon en Linux usan una imagen de Docker con ROCm.",
          "Funciones, según el desarrollador: chat y búsqueda de documentos con citas, agentes de pantalla en un escritorio propio, agentes de código en paralelo, 15 modelos de vídeo locales, generación de imágenes, música y voz, entrenamiento de LoRA y un servidor MCP integrado.",
          "Hardware, según el desarrollador: una GPU CUDA con 8 GB de memoria de vídeo o más, 16 GB recomendados para vídeo; sin tarjeta NVIDIA solo funcionan el chat y la búsqueda de documentos, la voz, el enjambre de agentes de código, el editor de vídeo y el servidor MCP.",
          "Versión cubierta: 3.12.3 del 1 de enero de 2027; el repositorio se actualizó el 1 de enero de 2027 y se creó en marzo de 2026.",
          "Desarrollador: el pie de la web nombra a Albenze, Inc. y el archivo de licencia a Dean Albenze; no se encontró dirección."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado Guaardvark. Lo dicho sobre velocidad, calidad, privacidad y seguridad es afirmación del desarrollador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Guaardvark",
        content: [
          "**Según el desarrollador, Guaardvark es una descarga gratuita que se instala desde su repositorio de GitHub con un solo comando en Linux, con otras vías para Windows 11, macOS en Apple Silicon y Docker.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[guaardvark.com](https://guaardvark.com)"
          },
          {
            Elemento: "Página de descarga",
            Enlace: "[Descarga de Guaardvark](https://guaardvark.com/download/)"
          },
          {
            Elemento: "Código fuente y versiones",
            Enlace: "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            Elemento: "Mando a distancia Android",
            Enlace: "[Guaardvark Mobile en Google Play](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "Según el README: en Linux con GPU NVIDIA, ejecuta el comando de instalación curl hacia bash del desarrollador, que clona el repositorio y ejecuta start.sh, y abre después la app en el navegador en el puerto 5173; puedes descargar y leer install.sh antes de ejecutarlo. Windows 11 necesita WSL2 o Docker Desktop. La app de Android solo controla un equipo con Guaardvark; según el desarrollador, el teléfono no ejecuta modelos."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Guaardvark"
        ],
        rows: [
          {
            Atributo: "Versión",
            Guaardvark: "3.12.3"
          },
          {
            Atributo: "Última actualización",
            Guaardvark: "1 de enero de 2027 (repositorio GitHub)"
          },
          {
            Atributo: "Licencia del código fuente",
            Guaardvark: "MIT"
          },
          {
            Atributo: "Precio (desarrollador)",
            Guaardvark: "Estudio gratis; packs de pago y versión Windows futura"
          },
          {
            Atributo: "Sistema operativo",
            Guaardvark: "Linux, Windows 11 (WSL2/Docker), macOS (parcial)"
          },
          {
            Atributo: "Dónde se ejecuta (desarrollador)",
            Guaardvark: "En tu propio equipo, según el desarrollador"
          },
          {
            Atributo: "Funciona sin conexión (desarrollador)",
            Guaardvark: "Sí tras descargar los modelos, según el desarrollador"
          },
          {
            Atributo: "Funciones en línea opcionales (desarrollador)",
            Guaardvark: "Contador de instalaciones, acceso web, consejo de Claude"
          },
          {
            Atributo: "Generación de vídeo",
            Guaardvark: "Sí, 15 modelos locales (README)"
          },
          {
            Atributo: "Inpainting",
            Guaardvark: "Sí (README)"
          },
          {
            Atributo: "API y servidor MCP",
            Guaardvark: "Sí, API REST y servidor MCP (README)"
          },
          {
            Atributo: "Memoria de vídeo (desarrollador)",
            Guaardvark: "Desde 8 GB de VRAM; 16 GB para todo el estudio"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "Qué es Guaardvark",
        content: [
          "**Es una aplicación autoalojada que reúne varios tipos de trabajo de IA local detrás de una sola interfaz web, no un modelo único.** El README la presenta como el estudio de IA autoalojado y describe chat con tus propios archivos, agentes que usan un escritorio y un navegador reales, agentes de código en paralelo y generación de vídeo, imágenes, música y voz, todo en tu propia GPU mediante Ollama, ComfyUI y los servicios de GPU propios de Guaardvark.",
          "Para los documentos, el desarrollador describe generación aumentada por recuperación (RAG) local sobre un almacén vectorial Postgres, con búsqueda por palabras clave y por vectores, reordenación y respuestas que citan el archivo de origen y, en los PDF, la página. Según el README, el análisis del diseño de los PDF necesita instalar un modelo adicional y los documentos escaneados necesitan OCR, que no se instala por defecto.",
          "Los agentes de pantalla del desarrollador controlan un escritorio Ubuntu aislado, lo ven mediante un modelo de visión y muestran cada paso en el chat; un enjambre de agentes de código ejecuta varios agentes en worktrees de git separados, con Claude Code o totalmente en local mediante Ollama. Un servidor MCP integrado con más de 50 herramientas permite que asistentes de código como Claude Code y Cursor controlen la app, y las herramientas de escritorio, shell y navegador siguen ocultas hasta que las permitas.",
          "En medios, el README enumera 15 modelos de vídeo locales de seis familias, entre ellas Wan 2.2, LTX, HunyuanVideo y CogVideoX, además de generación y edición de imágenes, música con voz, tres motores de voz, clonación de voz sujeta a consentimiento y entrenamiento de LoRA. La app de Android es un mando a distancia: según el README, el teléfono envía la tarea y el ordenador hace el trabajo.",
          "El desarrollador aparece con nombres distintos en distintos lugares: el pie de la web dice Albenze, Inc., mientras que el archivo de licencia y TRADEMARK.md nombran a Dean Albenze. La cuenta de GitHub se creó en febrero de 2026 y el repositorio en marzo de 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar Guaardvark",
        content: "**En Linux con tarjeta NVIDIA basta un comando.**",
        numberedItems: [
          "En un Ubuntu nuevo, ejecuta antes `sudo apt install -y curl git`.",
          "Ejecuta `curl -fsSL https://guaardvark.com/install.sh | bash`; puedes leer install.sh antes. Instala la última versión en ~/guaardvark y arranca start.sh ([guía de instalación](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)).",
          "Abre http://localhost:5173; el instalador descarga un modelo de chat adecuado.",
          "Para imágenes y vídeo, elige un modelo y pulsa Install; se descarga una vez. Un token de Hugging Face en .env evita límites.",
          "Windows 11: `wsl --install` y luego el mismo comando en Ubuntu. Docker en Linux: `./start-docker.sh --gpu --pull`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware y plataformas",
        content: [
          "**El desarrollador señala Linux con una tarjeta NVIDIA como objetivo principal e indica una GPU CUDA con 8 GB de memoria de vídeo o más, con 16 GB recomendados para la generación de vídeo.** La tabla de requisitos del README menciona además Python 3.12, Node.js, PostgreSQL, Redis y Ollama, y dice que start.sh instala las dependencias en la primera ejecución."
        ],
        items: [
          "Sin GPU o sin tarjeta NVIDIA, según el desarrollador: funcionan el chat y la búsqueda de documentos, la entrada y salida de voz, el enjambre de agentes de código, el editor de vídeo y el servidor MCP; los generadores de medios necesitan una tarjeta compatible.",
          "NVIDIA de 8 a 12 GB, según el desarrollador: se añaden RAG vectorial, agentes de pantalla, imágenes de clase SD y SDXL, ampliación, música desde 12 GB y vídeo Wan 2.2, con el modelo 5B desde 6 GB y el modelo 14B de imagen a vídeo desde 8 GB.",
          "NVIDIA de 16 GB, según el desarrollador: todo el estudio, todos los modelos de imagen y todos los de vídeo salvo las dos versiones mayores de MiniMax H3, que necesitan 24 y 48 GB.",
          "AMD Radeon en Linux: el desarrollador publica una imagen de Docker con ROCm y dice que una RX 7900 XTX ejecutó chat, búsqueda de documentos, imágenes y vídeo Wan 2.2 14B; Windows 11 funciona con WSL2 o Docker Desktop en una tarjeta NVIDIA, según el desarrollador.",
          "macOS en Apple Silicon: según el README es compatible, con funciones de GPU que llegan a través de Metal; INSTALL.md enumera lo que funciona hoy y algunas funciones figuran allí como experimentales.",
          "El desarrollador dice que dos de los mínimos de vídeo más bajos se midieron en una tarjeta de 16 GB con la memoria limitada, no en una tarjeta real de 6 u 8 GB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**Los modelos de chat van por Ollama; los de medios, por ComfyUI y los servicios GPU propios.**",
        items: [
          "**Chat:** el sistema elige modelos de Ollama según tu hardware; sin GPU suficiente usa Qwen más pequeños.",
          "**Tu Ollama:** arranca con `./start.sh --external-ollama` para que los scripts no lo toquen.",
          "**Medios:** 15 modelos de vídeo, entre ellos Wan 2.2, LTX-2.5 y HunyuanVideo, más imagen, música y voz, instalables uno a uno.",
          "**Sin conexión:** según el desarrollador, funciona sin red una vez descargados los modelos."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Tus archivos:** suelta PDF, Word, hojas de cálculo o código y pregunta; las respuestas citan el documento.",
          "**Videoclip:** suelta una canción, aprueba el storyboard y el director monta los planos al ritmo.",
          "**Agentes de código:** un enjambre lanza hasta 20 agentes en un repositorio, cada uno en su worktree de git.",
          "**Asistentes de código:** `guaardvark mcp install` conecta Claude Code, Cursor y otros por MCP.",
          "**Móvil:** la app Android gratuita envía trabajos a tu equipo y devuelve los resultados."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Ejecutar start.sh con sudo:** úsalo como usuario normal; él pide la contraseña.",
          "**Falta pgvector:** «extension \"vector\" is not available» indica que falta la extensión de PostgreSQL; start.sh la instala.",
          "**Poca memoria en WSL2:** Ubuntu recibe la mitad de la RAM; súbela en .wslconfig.",
          "**Puerto 5000 en macOS:** lo usa AirPlay, así que el backend va en 5055.",
          "**Esperarlo todo en Mac:** el agente de pantalla es solo para Linux y el proyecto no ha verificado vídeo con Metal.",
          "**Imagen o vídeo sin tarjeta NVIDIA:** chat, voz, enjambre, editor de vídeo y MCP funcionan; los generadores no ([guía de hardware](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md))."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Precio y licencia",
        content: [
          "**El estudio es gratuito: según la página de precios del desarrollador, tiene licencia MIT, es de código abierto y no cuesta nada.** La misma página cita extras de pago: packs y, más adelante, un Guaardvark Studio empaquetado para Windows. Según el README, la licencia MIT cubre el código, no el nombre; TRADEMARK.md explica qué puedes hacer con el nombre.",
          "Tu coste es el hardware. Los modelos de imagen, vídeo, música y voz que descarga son de terceros y tienen sus propias licencias, que conviene revisar antes de un uso comercial."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y seguridad",
        content: [
          "**El desarrollador dice que Guaardvark se ejecuta en tu equipo y que tus prompts, documentos y renders se quedan en tu propia máquina.** El README añade que cada ruta saliente está declarada en un solo archivo, egress.json, y permanece desactivada hasta que un ajuste o una persona la activa. Qué conviene sopesar:"
        ],
        items: [
          "Telemetría: la página de privacidad dice que el software no envía informes de uso ni de fallos y que no recopila nada salvo que actives un ajuste, un contador de instalaciones que, según el README, envía una vez al día un ID aleatorio, la versión, la familia del sistema operativo y el tipo de instalación. El propio sitio web usa Google Analytics, según la misma página.",
          "Funciones salientes opcionales según el README: los modelos se descargan cuando instalas uno, el acceso web es un ajuste desactivado por defecto, y publicar en cuentas de redes sociales y clonar una voz esperan tu aprobación explícita.",
          "Consejo de Claude: el README describe una función opcional llamada Uncle Claude que llama a la API de Anthropic y no envía nada sin una ANTHROPIC_API_KEY en tu entorno; con clave, se ejecuta cuando la inicias, y dos ajustes desactivados por defecto pueden enviar cada mensaje del chat o revisiones programadas a Anthropic.",
          "Agentes y código: según el README, los agentes de pantalla trabajan en un escritorio aislado, el código que escribe el modelo se ejecuta sin acceso a la red salvo que actives el acceso web y su opción de código, el servidor MCP oculta las herramientas de escritorio, shell y navegador hasta que las permitas, y las correcciones que la app escribe para su propio código esperan tu revisión.",
          "Instalación: el README instala con un comando curl hacia bash y dice que las etiquetas de versión se firman con claves de hardware y las comprueba el instalador; puedes descargar y leer install.sh antes. Trata con cuidado cualquier script que envíes a una shell.",
          "Voz y documentos: la app maneja tus archivos, prompts y grabaciones, así que comprueba el consentimiento antes de clonar una voz o procesar documentos de otras personas, y revisa la ley que te aplique; esto no es asesoramiento jurídico.",
          "Corrección de seguridad en 3.12.3: con el acceso de red activado, otro equipo de tu red podía aprobar él mismo una herramienta y leer o cambiar archivos. Actualiza si tienes el acceso de red activado; desactivado (por defecto), ningún otro equipo podía llegar, según el desarrollador."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark frente a las alternativas",
        content: [
          "Guaardvark reúne lo que las apps siguientes hacen por separado; si solo necesitas una parte, una app especializada puede ser más sencilla de instalar."
        ],
        columns: [
          "App",
          "Plataformas",
          "Modelo de precio y licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "Guaardvark",
            Plataformas: "Linux, Windows 11, Mac",
            "Modelo de precio y licencia": "Gratis, MIT",
            "Diferencia principal": "Chat, agentes y medios en una app"
          },
          {
            App: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            Plataformas: "Mac, Windows, Linux, web",
            "Modelo de precio y licencia": "Gratis, MIT",
            "Diferencia principal": "Espacio de chat y documentos"
          },
          {
            App: "[ComfyUI](/es/power-local-llm/comfyui-review)",
            Plataformas: "Mac, Windows, Linux",
            "Modelo de precio y licencia": "Gratis, GPL-3.0",
            "Diferencia principal": "Editor de nodos de imagen y vídeo"
          },
          {
            App: "[Amuse](/es/power-local-llm/amuse-review)",
            Plataformas: "Windows",
            "Modelo de precio y licencia": "Gratis, código Apache 2.0",
            "Diferencia principal": "Estudio Windows de generación de medios"
          },
          {
            App: "[OpenMontage](/es/power-local-llm/openmontage-review)",
            Plataformas: "Mac, Windows, Linux",
            "Modelo de precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Producción de vídeo con agentes"
          }
        ],
        note: "Las funciones y los precios de terceros cambian; revisa cada proyecto antes de decidir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Quién desarrolla Guaardvark?",
            a: "El pie de la web nombra a Albenze, Inc. y describe Guaardvark como marca de esa empresa, mientras que el archivo LICENSE y TRADEMARK.md nombran a Dean Albenze; el código está en GitHub bajo la cuenta guaardvark."
          },
          {
            q: "¿Guaardvark se ejecuta en local?",
            a: "Según el desarrollador, sí: el README dice que todo se ejecuta en tu propia GPU sin claves de API en la nube, y la página de privacidad dice que el software se ejecuta en tu equipo y mantiene prompts, documentos y renders en tu máquina. Existen funciones salientes opcionales que están desactivadas hasta que las actives, entre ellas un contador de instalaciones, el acceso web y una segunda opinión opcional de Claude que necesita tu propia clave de API."
          },
          {
            q: "¿Guaardvark es gratis?",
            a: "El estudio es gratuito: según la página de precios del desarrollador, tiene licencia MIT, es de código abierto y no cuesta nada. La misma página cita extras de pago: packs y, más adelante, un Guaardvark Studio empaquetado para Windows. Según el README, la licencia MIT cubre el código, no el nombre; TRADEMARK.md explica qué puedes hacer con el nombre."
          },
          {
            q: "¿Funciona en Windows y Mac?",
            a: "Según el README, Linux con GPU NVIDIA es el objetivo principal. Windows 11 lo ejecuta con WSL2 o Docker Desktop en una tarjeta NVIDIA, y macOS en Apple Silicon es compatible con funciones de GPU que llegan a través de Metal, así que allí pueden faltar funciones."
          },
          {
            q: "¿Hay una app de Android?",
            a: "El README nombra Guaardvark Mobile en Google Play, gratuita para Android 8 y posteriores, con su código fuente en el repositorio. Según el README, el teléfono no ejecuta modelos: envía tareas a tu propio equipo con Guaardvark a través de tu red o de una conexión Tailscale. Es un mando a distancia, no una forma de ejecutar modelos en el teléfono."
          },
          {
            q: "¿Envía mis archivos o prompts al desarrollador?",
            a: "El desarrollador dice que no envía informes de uso ni de fallos y que nada sale de tu máquina salvo que actives una función saliente; el contador de instalaciones opcional envía una vez al día un ID aleatorio, la versión, la familia del sistema operativo y el tipo de instalación."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Guaardvark parece una opción razonable para probar si tienes una tarjeta NVIDIA, te manejas con una instalación en Linux, WSL2 o Docker y quieres chat con tus archivos, agentes y generación local de vídeo, imágenes, música y voz en una sola app autoalojada; además se actualizó pocos días antes de esta reseña.",
          "Conviene sopesar: el hardware que exigen las funciones de medios, Linux como objetivo principal con Windows mediante WSL2 o Docker y Apple Silicon solo en parte, un repositorio de marzo de 2026, dos nombres de desarrollador y modelos de terceros con sus licencias. Para una sola tarea, como chat o imagen por nodos, una herramienta especializada puede ser más sencilla."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de Guaardvark](https://guaardvark.com) — descripción del producto, plataformas, descargas y pie de página.",
          "[Guaardvark en GitHub](https://github.com/guaardvark/guaardvark) — código fuente, README, licencia MIT, SECURITY.md y TRADEMARK.md. Lo atribuido al README incluye la guía completa que enlaza, docs/guide.md.",
          "[Versiones de Guaardvark](https://github.com/guaardvark/guaardvark/releases) — versión 3.12.3 del 1 de enero de 2027 y notas de la versión.",
          "[Guía de instalación](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux, Windows 11 con WSL2, Docker y macOS en Apple Silicon.",
          "[Precios de Guaardvark](https://guaardvark.com/pricing/) — núcleo gratuito con licencia MIT y la declaración del desarrollador sobre futuros servicios comerciales.",
          "[Página de privacidad de Guaardvark](https://guaardvark.com/privacy/) — procesamiento local, telemetría y analítica del sitio web."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de AnythingLLM](/es/power-local-llm/anythingllm-review) — un espacio de chat y documentos para modelos locales.",
          "[Reseña de ComfyUI](/es/power-local-llm/comfyui-review) — el editor de imagen y vídeo por nodos al que Guaardvark puede pasar trabajo.",
          "[Reseña de Amuse](/es/power-local-llm/amuse-review) — un estudio para Windows de generación local de imágenes, vídeo y música.",
          "[El directorio completo de software LLM local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-pt.webp",
    title: "Análise do Guaardvark: 15 modelos de vídeo local e chat",
    seoTitle: "Análise do Guaardvark: vídeo local e chat de arquivos",
    intro: "O Guaardvark é um estúdio de IA gratuito sob licença MIT que você instala no próprio computador para conversar com seus arquivos, rodar agentes e gerar vídeo, imagens, música e voz na sua GPU. Esta análise cobre instalação, hardware, modelos locais, uso, problemas comuns, preço, privacidade e alternativas, com base no repositório, na documentação e no site lidos em 1º de janeiro de 2027.",
    metaDescription: "Análise do Guaardvark: estúdio de IA grátis sob MIT com 15 modelos de vídeo locais, chat com seus arquivos e agentes. Instalação e privacidade.",
    twitterDescription: "Análise do Guaardvark: estúdio de IA grátis sob MIT com 15 modelos de vídeo locais, chat com seus arquivos e agentes. Instalação e privacidade.",
    audience: "Pessoas com uma placa de vídeo NVIDIA que se sentem à vontade com uma instalação em Linux, WSL2 ou Docker e querem um app hospedado por elas, para conversar com seus arquivos, usar agentes e gerar vídeo, imagens, música e voz localmente.",
    readTime: "9 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "análise guaardvark",
      "guaardvark estúdio de ia",
      "instalar guaardvark",
      "estúdio de ia auto-hospedado",
      "geração de vídeo com ia local",
      "rag e agentes auto-hospedados"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**Segundo o desenvolvedor, o Guaardvark reúne em um estúdio hospedado por você 15 modelos de vídeo locais, geração de imagens, música e voz, chat com seus arquivos e agentes de desktop.** É grátis sob licença MIT, e uma placa NVIDIA com 16 GB de memória de vídeo roda quase o estúdio inteiro, segundo o desenvolvedor. A versão 3.12.3 saiu em 1º de janeiro de 2027.",
    quickAnswerTop: {
      pt: {
        question: "Vale a pena testar o Guaardvark se você quer um único app hospedado por você para chat, agentes e geração local de mídia?",
        answer: "Sim, se você tem uma placa NVIDIA com 8 GB de memória de vídeo ou mais e sabe trabalhar com Linux, WSL2 ou Docker: segundo o desenvolvedor, um app gratuito sob licença MIT cobre então vídeo, imagens, música, chat de arquivos e agentes.",
        bullets: [
          "Verifique o hardware primeiro: o desenvolvedor indica uma GPU CUDA com 8 GB de memória de vídeo ou mais (16 GB recomendados para vídeo) e diz que uma máquina sem placa NVIDIA executa apenas o chat e a busca em documentos, a voz, o enxame de agentes de código, o editor de vídeo e o servidor MCP.",
          "Leia o script de instalação antes de executá-lo: o README instala com um comando curl para bash e diz que você pode baixar e ler o install.sh antes; Linux é o alvo principal, o Windows 11 roda por WSL2 ou Docker e o suporte ao Apple Silicon é parcial, segundo o desenvolvedor.",
          "Reveja os recursos de saída opcionais: segundo o desenvolvedor, todo caminho de saída fica desligado até você ativá-lo, incluindo um contador de instalações, o acesso à web e uma segunda opinião opcional do Claude da Anthropic que exige a sua própria chave de API."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Guaardvark",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que é",
        anchor: "what-is-guaardvark"
      },
      {
        label: "Instalar e configurar o Guaardvark",
        anchor: "setup"
      },
      {
        label: "Hardware e plataformas",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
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
        label: "Preço e licença",
        anchor: "pricing"
      },
      {
        label: "Privacidade e segurança",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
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
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Guaardvark é um estúdio de IA gratuito, hospedado por você e com licença MIT que, segundo o desenvolvedor, executa na sua própria GPU chat com seus arquivos, agentes e geração local de vídeo, imagens, música e voz."
          },
          {
            type: "plain-terms",
            text: "Você instala um app no seu próprio computador e o abre no navegador; segundo o desenvolvedor, tudo, do chat à geração de vídeo, passa a rodar na sua máquina, sem contas na nuvem nem cobrança por uso."
          }
        ],
        items: [
          "Preço: segundo o desenvolvedor, o estúdio é gratuito e tem licença MIT; a página de preços também cita extras pagos: pacotes e, mais tarde, um Guaardvark Studio empacotado para Windows.",
          "Plataformas, segundo o README: Linux com GPU NVIDIA é o alvo principal, o Windows 11 roda por WSL2 ou Docker Desktop, o Apple Silicon é compatível com recursos de GPU que chegam por meio do Metal, e placas AMD Radeon no Linux usam uma imagem Docker com ROCm.",
          "Recursos, segundo o desenvolvedor: chat e busca em documentos com citações, agentes de tela em uma área de trabalho própria, agentes de código em paralelo, 15 modelos de vídeo locais, geração de imagens, música e voz, treinamento de LoRA e um servidor MCP integrado.",
          "Hardware, segundo o desenvolvedor: uma GPU CUDA com 8 GB de memória de vídeo ou mais, 16 GB recomendados para vídeo; sem placa NVIDIA rodam apenas o chat e a busca em documentos, a voz, o enxame de agentes de código, o editor de vídeo e o servidor MCP.",
          "Versão coberta: 3.12.3 de 1º de janeiro de 2027; o repositório foi atualizado em 1º de janeiro de 2027 e criado em março de 2026.",
          "Desenvolvedor: o rodapé do site cita a Albenze, Inc. e o arquivo de licença, Dean Albenze; nenhum endereço foi encontrado."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o Guaardvark. As informações sobre velocidade, qualidade, privacidade e segurança são do desenvolvedor."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Guaardvark",
        content: [
          "**Segundo o desenvolvedor, o Guaardvark é um download gratuito que se instala a partir do repositório no GitHub com um único comando no Linux, com outros caminhos para Windows 11, macOS no Apple Silicon e Docker.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[guaardvark.com](https://guaardvark.com)"
          },
          {
            Item: "Página de download",
            Link: "[Download do Guaardvark](https://guaardvark.com/download/)"
          },
          {
            Item: "Código-fonte e versões",
            Link: "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            Item: "Guia de instalação",
            Link: "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            Item: "Controle remoto Android",
            Link: "[Guaardvark Mobile no Google Play](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "Segundo o README: no Linux com GPU NVIDIA, execute o comando de instalação curl para bash do desenvolvedor, que clona o repositório e roda o start.sh, e depois abra o app no navegador na porta 5173; você pode baixar e ler o install.sh antes de executá-lo. O Windows 11 exige WSL2 ou Docker Desktop. O app Android apenas controla uma máquina com Guaardvark; segundo o desenvolvedor, o telefone não executa modelos."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Guaardvark"
        ],
        rows: [
          {
            Atributo: "Versão",
            Guaardvark: "3.12.3"
          },
          {
            Atributo: "Última atualização",
            Guaardvark: "1º de janeiro de 2027 (repositório GitHub)"
          },
          {
            Atributo: "Licença do código-fonte",
            Guaardvark: "MIT"
          },
          {
            Atributo: "Preço (desenvolvedor)",
            Guaardvark: "Estúdio grátis; pacotes pagos e versão Windows futura"
          },
          {
            Atributo: "Sistema operacional",
            Guaardvark: "Linux, Windows 11 (WSL2/Docker), macOS (parcial)"
          },
          {
            Atributo: "Onde roda (desenvolvedor)",
            Guaardvark: "Na sua própria máquina, segundo o desenvolvedor"
          },
          {
            Atributo: "Funciona offline (desenvolvedor)",
            Guaardvark: "Sim após baixar os modelos, segundo o desenvolvedor"
          },
          {
            Atributo: "Recursos online opcionais (desenvolvedor)",
            Guaardvark: "Contador de instalações, acesso à web, conselho do Claude"
          },
          {
            Atributo: "Geração de vídeo",
            Guaardvark: "Sim, 15 modelos locais (README)"
          },
          {
            Atributo: "Inpainting",
            Guaardvark: "Sim (README)"
          },
          {
            Atributo: "API e servidor MCP",
            Guaardvark: "Sim, API REST e servidor MCP (README)"
          },
          {
            Atributo: "Memória de vídeo (desenvolvedor)",
            Guaardvark: "A partir de 8 GB de VRAM; 16 GB para o estúdio todo"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "O que é o Guaardvark",
        content: [
          "**É um aplicativo hospedado por você que reúne vários tipos de trabalho de IA local atrás de uma única interface web, não um modelo isolado.** O README o apresenta como o estúdio de IA auto-hospedado e descreve chat com seus próprios arquivos, agentes que usam uma área de trabalho e um navegador reais, agentes de código em paralelo e geração de vídeo, imagens, música e voz, tudo na sua própria GPU por meio do Ollama, do ComfyUI e dos serviços de GPU próprios do Guaardvark.",
          "Para documentos, o desenvolvedor descreve geração aumentada por recuperação (RAG) local sobre um armazenamento vetorial Postgres, com busca por palavras-chave e por vetores, reclassificação e respostas que citam o arquivo de origem e, nos PDFs, a página. Segundo o README, a análise do layout dos PDFs exige a instalação de um modelo adicional e documentos digitalizados exigem OCR, que não vem instalado por padrão.",
          "Os agentes de tela do desenvolvedor controlam uma área de trabalho Ubuntu isolada, a enxergam por meio de um modelo de visão e mostram cada passo no chat; um enxame de agentes de código executa vários agentes em worktrees do git separados, com o Claude Code ou totalmente local pelo Ollama. Um servidor MCP integrado com mais de 50 ferramentas permite que assistentes de código como o Claude Code e o Cursor controlem o app, e as ferramentas de desktop, shell e navegador ficam ocultas até você permiti-las.",
          "Em mídia, o README lista 15 modelos de vídeo locais de seis famílias, entre elas Wan 2.2, LTX, HunyuanVideo e CogVideoX, além de geração e edição de imagens, música com vocais, três motores de voz, clonagem de voz condicionada a consentimento e treinamento de LoRA. O app Android é um controle remoto: segundo o README, o telefone envia a tarefa e o computador faz o trabalho.",
          "O desenvolvedor aparece com nomes diferentes em lugares diferentes: o rodapé do site diz Albenze, Inc., enquanto o arquivo de licença e o TRADEMARK.md citam Dean Albenze. A conta do GitHub foi criada em fevereiro de 2026 e o repositório em março de 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o Guaardvark",
        content: "**No Linux com placa NVIDIA basta um comando.**",
        numberedItems: [
          "Em um Ubuntu novo, rode antes `sudo apt install -y curl git`.",
          "Rode `curl -fsSL https://guaardvark.com/install.sh | bash`; você pode ler o install.sh antes. Ele instala a versão mais nova em ~/guaardvark e inicia o start.sh ([guia de instalação](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)).",
          "Abra http://localhost:5173; o instalador baixa um modelo de chat adequado.",
          "Para imagens e vídeo, escolha um modelo e clique em Install; o download é feito uma vez. Um token do Hugging Face no .env evita limites.",
          "Windows 11: `wsl --install` e depois o mesmo comando no Ubuntu. Docker no Linux: `./start-docker.sh --gpu --pull`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware e plataformas",
        content: [
          "**O desenvolvedor aponta o Linux com uma placa NVIDIA como alvo principal e indica uma GPU CUDA com 8 GB de memória de vídeo ou mais, com 16 GB recomendados para geração de vídeo.** A tabela de requisitos do README também cita Python 3.12, Node.js, PostgreSQL, Redis e Ollama e diz que o start.sh instala as dependências na primeira execução."
        ],
        items: [
          "Sem GPU ou sem placa NVIDIA, segundo o desenvolvedor: rodam o chat e a busca em documentos, a entrada e saída de voz, o enxame de agentes de código, o editor de vídeo e o servidor MCP; os geradores de mídia exigem uma placa compatível.",
          "NVIDIA de 8 a 12 GB, segundo o desenvolvedor: acrescentam-se RAG vetorial, agentes de tela, imagens da classe SD e SDXL, ampliação, música a partir de 12 GB e vídeo Wan 2.2, com o modelo 5B a partir de 6 GB e o modelo 14B de imagem para vídeo a partir de 8 GB.",
          "NVIDIA de 16 GB, segundo o desenvolvedor: o estúdio todo, todos os modelos de imagem e todos os de vídeo, exceto as duas versões maiores do MiniMax H3, que exigem 24 e 48 GB.",
          "AMD Radeon no Linux: o desenvolvedor publica uma imagem Docker com ROCm e diz que uma RX 7900 XTX executou chat, busca em documentos, imagens e vídeo Wan 2.2 14B; o Windows 11 roda por WSL2 ou Docker Desktop em uma placa NVIDIA, segundo o desenvolvedor.",
          "macOS no Apple Silicon: segundo o README, é compatível, com recursos de GPU que chegam por meio do Metal; o INSTALL.md lista o que funciona hoje e alguns recursos aparecem ali como experimentais.",
          "O desenvolvedor diz que dois dos menores requisitos de vídeo foram medidos em uma placa de 16 GB com a memória limitada, não em uma placa real de 6 ou 8 GB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**Os modelos de chat rodam pelo Ollama; os de mídia, pelo ComfyUI e pelos serviços de GPU próprios.**",
        items: [
          "**Chat:** o sistema escolhe modelos do Ollama para o seu hardware; sem GPU suficiente, usa Qwen menores.",
          "**Seu Ollama:** inicie com `./start.sh --external-ollama` para os scripts não mexerem nele.",
          "**Mídia:** 15 modelos de vídeo, entre eles Wan 2.2, LTX-2.5 e HunyuanVideo, além de imagem, música e voz, instalados um a um.",
          "**Offline:** segundo o desenvolvedor, funciona sem rede depois de baixar os modelos."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Seus arquivos:** solte PDFs, Word, planilhas ou código e pergunte; as respostas citam o documento.",
          "**Videoclipe:** solte uma música, aprove o storyboard e o diretor corta os clipes no ritmo.",
          "**Agentes de código:** um enxame põe até 20 agentes em um repositório, cada um no seu worktree do git.",
          "**Assistentes de código:** `guaardvark mcp install` liga Claude Code, Cursor e outros por MCP.",
          "**Celular:** o app Android gratuito envia tarefas ao computador e traz os resultados."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Rodar start.sh com sudo:** use como usuário normal; ele pede a senha.",
          "**pgvector ausente:** “extension \"vector\" is not available” indica que falta a extensão do PostgreSQL; o start.sh a instala.",
          "**Pouca memória no WSL2:** o Ubuntu recebe metade da RAM; aumente no .wslconfig.",
          "**Porta 5000 no macOS:** o AirPlay a usa, então o backend roda em 5055.",
          "**Esperar tudo no Mac:** o agente de tela é só para Linux e o projeto não verificou vídeo no Metal.",
          "**Imagem ou vídeo sem placa NVIDIA:** chat, voz, enxame, editor de vídeo e MCP funcionam; os geradores não ([guia de hardware](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md))."
        ]
      },
      pricing: {
        id: "pricing",
        title: "Preço e licença",
        content: [
          "**O estúdio é gratuito: segundo a página de preços do desenvolvedor, tem licença MIT, é de código aberto e não custa nada.** A mesma página cita extras pagos: pacotes e, mais tarde, um Guaardvark Studio empacotado para Windows. Segundo o README, a licença MIT cobre o código, não o nome; o TRADEMARK.md explica o que você pode fazer com o nome.",
          "Seu custo é o hardware. Os modelos de imagem, vídeo, música e voz baixados são de terceiros e têm licenças próprias, que vale conferir antes de uso comercial."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e segurança",
        content: [
          "**O desenvolvedor diz que o Guaardvark roda no seu computador e que seus prompts, documentos e renderizações ficam na sua própria máquina.** O README acrescenta que todo caminho de saída está declarado em um único arquivo, o egress.json, e permanece desligado até que uma configuração ou uma pessoa o ligue. O que ponderar:"
        ],
        items: [
          "Telemetria: a página de privacidade diz que o software não envia relatórios de uso nem de falhas e não coleta nada, a menos que você ative uma configuração, um contador de instalações que, segundo o README, envia uma vez por dia um ID aleatório, a versão, a família do sistema operacional e o tipo de instalação. O próprio site usa o Google Analytics, segundo a mesma página.",
          "Recursos de saída opcionais segundo o README: os modelos são baixados quando você instala um, o acesso à web é uma configuração desligada por padrão, e publicar em contas de redes sociais e clonar uma voz aguardam a sua aprovação explícita.",
          "Conselho do Claude: o README descreve um recurso opcional chamado Uncle Claude que chama a API da Anthropic e não envia nada sem uma ANTHROPIC_API_KEY no seu ambiente; com chave, ele roda quando você o inicia, e duas configurações desligadas por padrão podem enviar cada mensagem do chat ou revisões agendadas à Anthropic.",
          "Agentes e código: segundo o README, os agentes de tela trabalham em uma área de trabalho isolada, o código que o modelo escreve roda sem acesso à rede, a menos que você ative o acesso à web e sua opção de código, o servidor MCP oculta as ferramentas de desktop, shell e navegador até você permiti-las, e as correções que o app escreve para o próprio código aguardam a sua revisão.",
          "Instalação: o README instala com um comando curl para bash e diz que as tags de versão são assinadas com chaves de hardware e verificadas pelo instalador; você pode baixar e ler o install.sh antes. Trate com cuidado qualquer script que você envie a um shell.",
          "Voz e documentos: o app lida com seus arquivos, prompts e gravações; por isso confirme o consentimento antes de clonar uma voz ou processar documentos de outras pessoas e verifique a lei que se aplica a você; isto não é aconselhamento jurídico.",
          "Correção de segurança na 3.12.3: com o acesso de rede ligado, outro aparelho da rede podia aprovar sozinho uma ferramenta e ler ou alterar arquivos. Atualize se o acesso de rede estiver ligado; desligado (padrão), nenhum outro aparelho conseguia chegar, segundo o desenvolvedor."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark versus alternativas",
        content: [
          "O Guaardvark reúne o que os apps abaixo fazem separadamente; se você precisa de apenas uma parte, um app especializado pode ser mais simples de configurar."
        ],
        columns: [
          "App",
          "Plataformas",
          "Modelo de preço e licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "Guaardvark",
            Plataformas: "Linux, Windows 11, Mac",
            "Modelo de preço e licença": "Grátis, MIT",
            "Diferença principal": "Chat, agentes e mídia em um app"
          },
          {
            App: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            Plataformas: "Mac, Windows, Linux, web",
            "Modelo de preço e licença": "Grátis, MIT",
            "Diferença principal": "Espaço de chat e documentos"
          },
          {
            App: "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            Plataformas: "Mac, Windows, Linux",
            "Modelo de preço e licença": "Grátis, GPL-3.0",
            "Diferença principal": "Editor de nós de imagem e vídeo"
          },
          {
            App: "[Amuse](/pt/power-local-llm/amuse-review)",
            Plataformas: "Windows",
            "Modelo de preço e licença": "Grátis, código Apache 2.0",
            "Diferença principal": "Estúdio Windows de geração de mídia"
          },
          {
            App: "[OpenMontage](/pt/power-local-llm/openmontage-review)",
            Plataformas: "Mac, Windows, Linux",
            "Modelo de preço e licença": "Grátis, AGPL-3.0",
            "Diferença principal": "Produção de vídeo com agentes"
          }
        ],
        note: "Recursos e preços de terceiros mudam; confira cada projeto antes de decidir."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Quem desenvolve o Guaardvark?",
            a: "O rodapé do site cita a Albenze, Inc. e descreve o Guaardvark como marca dessa empresa, enquanto o arquivo LICENSE e o TRADEMARK.md citam Dean Albenze; o código está no GitHub sob a conta guaardvark."
          },
          {
            q: "O Guaardvark roda localmente?",
            a: "Segundo o desenvolvedor, sim: o README diz que tudo roda na sua própria GPU, sem chaves de API na nuvem, e a página de privacidade diz que o software roda no seu computador e mantém prompts, documentos e renderizações na sua máquina. Existem recursos de saída opcionais, desligados até você ativá-los, incluindo um contador de instalações, o acesso à web e uma segunda opinião opcional do Claude que exige a sua própria chave de API."
          },
          {
            q: "O Guaardvark é gratuito?",
            a: "O estúdio é gratuito: segundo a página de preços do desenvolvedor, tem licença MIT, é de código aberto e não custa nada. A mesma página cita extras pagos: pacotes e, mais tarde, um Guaardvark Studio empacotado para Windows. Segundo o README, a licença MIT cobre o código, não o nome; o TRADEMARK.md explica o que você pode fazer com o nome."
          },
          {
            q: "Funciona no Windows e no Mac?",
            a: "Segundo o README, Linux com GPU NVIDIA é o alvo principal. O Windows 11 o executa por WSL2 ou Docker Desktop em uma placa NVIDIA, e o macOS no Apple Silicon é compatível com recursos de GPU que chegam por meio do Metal, então podem faltar recursos ali."
          },
          {
            q: "Existe um app para Android?",
            a: "O README cita o Guaardvark Mobile no Google Play, gratuito para Android 8 e posteriores, com o código-fonte no repositório. Segundo o README, o telefone não executa modelos: ele envia tarefas à sua própria máquina com Guaardvark pela sua rede ou por uma conexão Tailscale. É um controle remoto, não uma forma de rodar modelos no telefone."
          },
          {
            q: "Ele envia meus arquivos ou prompts ao desenvolvedor?",
            a: "O desenvolvedor diz que não envia relatórios de uso nem de falhas e que nada sai da sua máquina, a menos que você ative um recurso de saída; o contador de instalações opcional envia uma vez por dia um ID aleatório, a versão, a família do sistema operacional e o tipo de instalação."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Guaardvark parece uma opção razoável para testar se você tem uma placa NVIDIA, se sente à vontade com uma instalação em Linux, WSL2 ou Docker e quer chat com seus arquivos, agentes e geração local de vídeo, imagens, música e voz em um único app hospedado por você; ele também foi atualizado poucos dias antes desta análise.",
          "Vale ponderar: o hardware que os recursos de mídia exigem, o Linux como alvo principal, com Windows por WSL2 ou Docker e Apple Silicon só em parte, um repositório de março de 2026, dois nomes de desenvolvedor e modelos de terceiros com licenças próprias. Para uma única tarefa, como chat ou imagem por nós, uma ferramenta especializada pode ser mais simples."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Guaardvark](https://guaardvark.com) — descrição do produto, plataformas, downloads e rodapé.",
          "[Guaardvark no GitHub](https://github.com/guaardvark/guaardvark) — código-fonte, README, licença MIT, SECURITY.md e TRADEMARK.md. O que é atribuído ao README inclui o guia completo que ele indica, docs/guide.md.",
          "[Versões do Guaardvark](https://github.com/guaardvark/guaardvark/releases) — versão 3.12.3 de 1º de janeiro de 2027 e notas de versão.",
          "[Guia de instalação](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux, Windows 11 com WSL2, Docker e macOS no Apple Silicon.",
          "[Preços do Guaardvark](https://guaardvark.com/pricing/) — núcleo gratuito com licença MIT e a declaração do desenvolvedor sobre serviços comerciais futuros.",
          "[Página de privacidade do Guaardvark](https://guaardvark.com/privacy/) — processamento local, telemetria e análise do site."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — um espaço de chat e documentos para modelos locais.",
          "[Análise do ComfyUI](/pt/power-local-llm/comfyui-review) — o editor de imagem e vídeo por nós ao qual o Guaardvark pode repassar trabalho.",
          "[Análise do Amuse](/pt/power-local-llm/amuse-review) — um estúdio para Windows de geração local de imagens, vídeo e música.",
          "[O diretório completo de software LLM local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-ar.webp",
    title: "مراجعة Guaardvark: 15 نموذج فيديو محلي ودردشة الملفات",
    seoTitle: "مراجعة Guaardvark: فيديو محلي ودردشة مع الملفات",
    intro: "Guaardvark استوديو ذكاء اصطناعي مجاني برخصة MIT تثبّته على حاسوبك لتدردش مع ملفاتك وتشغّل الوكلاء وتولّد الفيديو والصور والموسيقى والصوت على وحدة GPU لديك. تغطي هذه المراجعة التثبيت والعتاد والنماذج المحلية والاستخدام والمشكلات الشائعة والسعر والخصوصية والبدائل، استنادًا إلى المستودع والوثائق والموقع المقروءة في 1 يناير 2027.",
    metaDescription: "مراجعة Guaardvark: استوديو ذكاء اصطناعي مجاني برخصة MIT فيه 15 نموذج فيديو محليًا ودردشة مع ملفاتك ووكلاء. خطوات التثبيت والعتاد والخصوصية.",
    twitterDescription: "مراجعة Guaardvark: استوديو ذكاء اصطناعي مجاني برخصة MIT فيه 15 نموذج فيديو محليًا ودردشة مع ملفاتك ووكلاء. خطوات التثبيت والعتاد والخصوصية.",
    audience: "أصحاب بطاقات NVIDIA الرسومية المرتاحون لإعداد يعمل على Linux أو WSL2 أو Docker ويريدون تطبيقًا واحدًا مُستضافًا ذاتيًا للدردشة مع ملفاتهم وتشغيل الوكلاء وتوليد الفيديو والصور والموسيقى والصوت محليًا.",
    readTime: "9 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "مراجعة guaardvark",
      "guaardvark استوديو ذكاء اصطناعي",
      "تثبيت guaardvark",
      "استوديو ذكاء اصطناعي مستضاف ذاتيا",
      "توليد فيديو بالذكاء الاصطناعي محليا",
      "rag ووكلاء مستضافون ذاتيا"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**بحسب مطوّره يجمع Guaardvark في استوديو مُستضاف ذاتيًا 15 نموذج فيديو محليًا وتوليد الصور والموسيقى والصوت والدردشة مع ملفاتك ووكلاء سطح المكتب.** وهو مجاني برخصة MIT، وبطاقة NVIDIA بذاكرة فيديو 16 GB تشغّل الاستوديو كله تقريبًا بحسب المطوّر. صدر الإصدار 3.12.3 في 1 يناير 2027.",
    quickAnswerTop: {
      ar: {
        question: "هل يستحق Guaardvark التجربة إذا أردت تطبيقًا واحدًا مُستضافًا ذاتيًا للدردشة والوكلاء وتوليد الوسائط محليًا؟",
        answer: "نعم، إن كانت لديك بطاقة NVIDIA بذاكرة فيديو 8 GB أو أكثر وتجيد Linux أو WSL2 أو Docker: بحسب المطوّر يغطي تطبيق مجاني واحد برخصة MIT الفيديو والصور والموسيقى ودردشة الملفات والوكلاء.",
        bullets: [
          "تحقق من العتاد أولًا: يذكر المطوّر وحدة GPU تدعم CUDA بذاكرة فيديو 8 GB أو أكثر (يُوصى بـ 16 GB للفيديو) ويقول إن الجهاز الذي لا يملك بطاقة NVIDIA يشغّل الدردشة والبحث في المستندات والصوت وسرب وكلاء البرمجة ومحرر الفيديو وخادم MCP فقط.",
          "اقرأ نص التثبيت قبل تشغيله: يثبّت README بأمر curl مُمرَّر إلى bash ويذكر أنه يمكنك تنزيل install.sh وقراءته أولًا؛ وبحسب المطوّر فإن Linux هو الهدف الرئيسي، ويعمل Windows 11 عبر WSL2 أو Docker، والدعم لـ Apple Silicon جزئي.",
          "راجع الميزات الاختيارية التي تتصل بالخارج: بحسب المطوّر فإن كل مسار صادر يبقى مُعطَّلًا حتى تفعّله، ويشمل ذلك عدّاد التثبيت والوصول إلى الويب ورأيًا ثانيًا اختياريًا من Claude التابع لـ Anthropic يتطلب مفتاح API خاصًا بك."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Guaardvark",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما هو",
        anchor: "what-is-guaardvark"
      },
      {
        label: "تثبيت Guaardvark وإعداده",
        anchor: "setup"
      },
      {
        label: "العتاد والمنصات",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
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
        label: "السعر والترخيص",
        anchor: "pricing"
      },
      {
        label: "الخصوصية والأمان",
        anchor: "privacy"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvark استوديو ذكاء اصطناعي مجاني ومُستضاف ذاتيًا بترخيص MIT، يشغّل بحسب مطوّره الدردشة مع ملفاتك والوكلاء وتوليد الفيديو والصور والموسيقى والصوت محليًا على وحدة GPU الخاصة بك."
          },
          {
            type: "plain-terms",
            text: "تثبّت تطبيقًا واحدًا على حاسوبك وتفتحه في المتصفح، وبحسب المطوّر يعمل كل شيء من الدردشة إلى توليد الفيديو بعدها على جهازك دون حسابات سحابية ودون رسوم على كل استخدام."
          }
        ],
        items: [
          "السعر: يقول المطوّر إن الاستوديو مجاني وبرخصة MIT، وتذكر صفحة الأسعار أيضًا إضافات مدفوعة: حزمًا، ولاحقًا نسخة Guaardvark Studio مجمّعة لنظام Windows.",
          "المنصات بحسب README: Linux مع GPU من NVIDIA هو الهدف الرئيسي، ويعمل Windows 11 عبر WSL2 أو Docker Desktop، ويُدعم Apple Silicon مع وصول ميزات GPU تدريجيًا عبر Metal، وتستخدم بطاقات AMD Radeon على Linux صورة Docker مع ROCm.",
          "الميزات بحسب المطوّر: دردشة وبحث في المستندات مع إحالات إلى المصادر، ووكلاء شاشة يعملون على سطح مكتب خاص بهم، ووكلاء برمجة متوازيون، و15 نموذج فيديو محليًا، وتوليد الصور والموسيقى والصوت، وتدريب LoRA، وخادم MCP مدمج.",
          "العتاد بحسب المطوّر: وحدة GPU تدعم CUDA بذاكرة فيديو 8 GB أو أكثر، ويُوصى بـ 16 GB للفيديو؛ وبدون بطاقة NVIDIA تعمل الدردشة والبحث في المستندات والصوت وسرب وكلاء البرمجة ومحرر الفيديو وخادم MCP فقط.",
          "الإصدار المغطى: 3.12.3 بتاريخ 1 يناير 2027؛ حُدّث المستودع في 1 يناير 2027 وأُنشئ في مارس 2026.",
          "المطوّر: يذكر تذييل الموقع Albenze, Inc. ويذكر ملف الترخيص Dean Albenze؛ ولم يُعثر على عنوان."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: لم تثبّت PromptQuorum تطبيق Guaardvark ولم تشغّله. ما يرد عن السرعة والجودة والخصوصية والأمان هو كلام المطوّر."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Guaardvark",
        content: [
          "**بحسب المطوّر، Guaardvark تنزيل مجاني يُثبَّت من مستودع GitHub بأمر واحد على Linux، مع طرق أخرى لنظام Windows 11 وmacOS على Apple Silicon وDocker.**"
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[guaardvark.com](https://guaardvark.com)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[تنزيل Guaardvark](https://guaardvark.com/download/)"
          },
          {
            "البند": "الشيفرة المصدرية والإصدارات",
            "الرابط": "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            "البند": "دليل التثبيت",
            "الرابط": "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            "البند": "تطبيق Android للتحكم عن بُعد",
            "الرابط": "[Guaardvark Mobile على Google Play](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "بحسب README: على Linux مع GPU من NVIDIA، شغّل أمر التثبيت curl المُمرَّر إلى bash الذي يقدّمه المطوّر، وهو يستنسخ المستودع ويشغّل start.sh، ثم افتح التطبيق في المتصفح على المنفذ 5173؛ ويمكنك تنزيل install.sh وقراءته قبل تشغيله. يتطلب Windows 11 نظام WSL2 أو Docker Desktop. تطبيق Android يتحكم فقط بجهاز يعمل عليه Guaardvark؛ وبحسب المطوّر لا يشغّل الهاتف أي نماذج."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "Guaardvark"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            Guaardvark: "3.12.3"
          },
          {
            "السمة": "آخر تحديث",
            Guaardvark: "1 يناير 2027 (مستودع GitHub)"
          },
          {
            "السمة": "ترخيص الشيفرة المصدرية",
            Guaardvark: "MIT"
          },
          {
            "السمة": "السعر (المطوّر)",
            Guaardvark: "الاستوديو مجاني؛ وحزم مدفوعة ونسخة Windows لاحقًا"
          },
          {
            "السمة": "نظام التشغيل",
            Guaardvark: "Linux وWindows 11 (WSL2/Docker) وmacOS (جزئي)"
          },
          {
            "السمة": "مكان التشغيل (المطوّر)",
            Guaardvark: "على جهازك الخاص بحسب المطوّر"
          },
          {
            "السمة": "العمل دون اتصال (المطوّر)",
            Guaardvark: "نعم بعد تنزيل النماذج بحسب المطوّر"
          },
          {
            "السمة": "ميزات اختيارية عبر الإنترنت (المطوّر)",
            Guaardvark: "عدّاد التثبيت والوصول إلى الويب ونصيحة Claude"
          },
          {
            "السمة": "توليد الفيديو",
            Guaardvark: "نعم، 15 نموذجًا محليًا (README)"
          },
          {
            "السمة": "الإكمال الداخلي (Inpainting)",
            Guaardvark: "نعم (README)"
          },
          {
            "السمة": "واجهة API وخادم MCP",
            Guaardvark: "نعم، REST API وخادم MCP (README)"
          },
          {
            "السمة": "ذاكرة الفيديو (المطوّر)",
            Guaardvark: "8 GB+ VRAM؛ و16 GB للاستوديو كاملًا"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "ما هو Guaardvark",
        content: [
          "**هو تطبيق مُستضاف ذاتيًا يجمع عدة أنواع من أعمال الذكاء الاصطناعي المحلي خلف واجهة ويب واحدة، وليس نموذجًا واحدًا.** يصفه README بأنه استوديو الذكاء الاصطناعي المُستضاف ذاتيًا، ويذكر الدردشة مع ملفاتك الخاصة، ووكلاء يستخدمون سطح مكتب ومتصفحًا حقيقيين، ووكلاء برمجة متوازيين، وتوليد الفيديو والصور والموسيقى والصوت، وكلها تعمل على وحدة GPU الخاصة بك عبر Ollama وComfyUI وخدمات GPU الخاصة بـ Guaardvark.",
          "وبالنسبة إلى المستندات، يصف المطوّر استرجاعًا معزِّزًا للتوليد (RAG) محليًا على مخزن متجهات Postgres، مع بحث بالكلمات المفتاحية وبالمتجهات وإعادة ترتيب وإجابات تذكر الملف المصدر والصفحة في ملفات PDF. وبحسب README، يحتاج تحليل تخطيط PDF إلى تثبيت نموذج إضافي وتحتاج المستندات الممسوحة ضوئيًا إلى OCR غير مثبّت افتراضيًا.",
          "يتحكم وكلاء الشاشة لدى المطوّر بسطح مكتب Ubuntu معزول ويرونه عبر نموذج رؤية ويعرضون كل خطوة في الدردشة؛ ويشغّل سرب وكلاء البرمجة عدة وكلاء في أشجار عمل git منفصلة، باستخدام Claude Code أو محليًا بالكامل عبر Ollama. ويتيح خادم MCP المدمج، بأكثر من 50 أداة، لمساعدي البرمجة مثل Claude Code وCursor التحكم بالتطبيق، وتبقى أدوات سطح المكتب وسطر الأوامر والمتصفح مخفية حتى تسمح بها.",
          "وفي الوسائط، يذكر README ‏15 نموذج فيديو محليًا من ست عائلات، منها Wan 2.2 وLTX وHunyuanVideo وCogVideoX، إضافة إلى توليد الصور وتحريرها، وموسيقى بأصوات غنائية، وثلاثة محركات صوت، واستنساخ الصوت المشروط بالموافقة، وتدريب LoRA. وتطبيق Android جهاز تحكم عن بُعد: بحسب README يرسل الهاتف المهمة ويؤدي الحاسوب العمل.",
          "يُذكر المطوّر بأسماء مختلفة في أماكن مختلفة: يقول تذييل الموقع Albenze, Inc.، بينما يذكر ملف الترخيص وTRADEMARK.md اسم Dean Albenze. أُنشئ حساب GitHub في فبراير 2026 والمستودع في مارس 2026."
        ]
      },
      setup: {
        id: "setup",
        title: "تثبيت Guaardvark وإعداده",
        content: "**على Linux مع بطاقة NVIDIA يكفي أمر واحد.**",
        numberedItems: [
          "على Ubuntu جديد نفّذ أولًا `sudo apt install -y curl git`.",
          "نفّذ `curl -fsSL https://guaardvark.com/install.sh | bash`، ويمكنك قراءة install.sh قبلها. يثبّت أحدث إصدار في ~/guaardvark ثم يشغّل start.sh ([دليل التثبيت](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)).",
          "افتح http://localhost:5173 في المتصفح؛ ينزّل المثبّت نموذج دردشة مناسبًا.",
          "للصور والفيديو اختر نموذجًا واضغط Install، ويُنزَّل مرة واحدة. رمز Hugging Face في ملف .env يجنّبك قيود التنزيل.",
          "Windows 11: نفّذ `wsl --install` ثم الأمر نفسه داخل Ubuntu. Docker على Linux: `./start-docker.sh --gpu --pull`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "العتاد والمنصات",
        content: [
          "**يعدّ المطوّر نظام Linux مع بطاقة NVIDIA واحدة الهدف الرئيسي، ويذكر وحدة GPU تدعم CUDA بذاكرة فيديو 8 GB أو أكثر، مع توصية بـ 16 GB لتوليد الفيديو.** ويذكر جدول المتطلبات في README أيضًا Python 3.12 وNode.js وPostgreSQL وRedis وOllama، ويقول إن start.sh يثبّت الاعتمادات عند أول تشغيل."
        ],
        items: [
          "دون GPU أو دون بطاقة NVIDIA، بحسب المطوّر: تعمل الدردشة والبحث في المستندات وإدخال الصوت وإخراجه وسرب وكلاء البرمجة ومحرر الفيديو وخادم MCP؛ أما مولّدات الوسائط فتحتاج بطاقة مدعومة.",
          "NVIDIA بذاكرة 8 إلى 12 GB، بحسب المطوّر: تُضاف RAG المتجهي ووكلاء الشاشة وصور بمستوى SD وSDXL والتكبير والموسيقى من 12 GB وفيديو Wan 2.2، مع نموذج 5B من 6 GB ونموذج 14B للصورة إلى فيديو من 8 GB.",
          "NVIDIA بذاكرة 16 GB، بحسب المطوّر: الاستوديو كاملًا، وكل نماذج الصور وكل نماذج الفيديو باستثناء إصدارَي MiniMax H3 الأكبر اللذين يحتاجان 24 GB و48 GB.",
          "AMD Radeon على Linux: ينشر المطوّر صورة Docker مع ROCm ويقول إن بطاقة RX 7900 XTX شغّلت الدردشة والبحث في المستندات والصور وفيديو Wan 2.2 14B؛ ويعمل Windows 11 بحسب المطوّر عبر WSL2 أو Docker Desktop على بطاقة NVIDIA.",
          "macOS على Apple Silicon: مدعوم بحسب README مع وصول ميزات GPU تدريجيًا عبر Metal؛ ويسرد INSTALL.md ما يعمل اليوم، وتُوصف بعض الميزات هناك بأنها تجريبية.",
          "يقول المطوّر إن اثنين من أدنى متطلبات الفيديو قيسا على بطاقة 16 GB بعد تقييد ذاكرتها، لا على بطاقة حقيقية بسعة 6 أو 8 GB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**تعمل نماذج الدردشة عبر Ollama، ونماذج الوسائط عبر ComfyUI وخدمات GPU الخاصة به.**",
        items: [
          "**الدردشة:** يختار النظام نماذج Ollama المناسبة لعتادك، ومن دون GPU كافية يستخدم نماذج Qwen أصغر.",
          "**Ollama الخاص بك:** شغّل `./start.sh --external-ollama` حتى لا تمسّه النصوص البرمجية.",
          "**الوسائط:** 15 نموذج فيديو منها Wan 2.2 وLTX-2.5 وHunyuanVideo، إضافة إلى نماذج الصور والموسيقى والصوت تُثبَّت واحدًا واحدًا.",
          "**دون اتصال:** يقول المطوّر إنه يعمل دون شبكة بعد تنزيل النماذج."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**ملفاتك:** أضف ملفات PDF أو Word أو جداول أو شيفرة واسأل، وتذكر الإجابة اسم المستند.",
          "**فيديو موسيقي:** أضف أغنية ووافق على القصة المصوّرة فيقصّ المخرج اللقطات على الإيقاع.",
          "**وكلاء البرمجة:** يوزّع السرب حتى 20 وكيلًا على مستودع واحد، لكل منهم git worktree خاص.",
          "**مساعدات البرمجة:** يربط `guaardvark mcp install` أدوات مثل Claude Code وCursor عبر MCP.",
          "**الهاتف:** يرسل تطبيق Android المجاني المهام إلى حاسوبك ويعيد النتائج."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تشغيل start.sh بـ sudo:** شغّله بمستخدم عادي وهو يطلب كلمة المرور بنفسه.",
          "**غياب pgvector:** رسالة «extension \"vector\" is not available» تعني غياب إضافة PostgreSQL، ويثبّتها start.sh.",
          "**ذاكرة قليلة في WSL2:** يحصل Ubuntu على نصف الذاكرة افتراضيًا؛ زدها في .wslconfig.",
          "**المنفذ 5000 في macOS:** يشغله AirPlay فيعمل الخادم على 5055.",
          "**توقع كل الميزات على Mac:** وكيل الشاشة لنظام Linux فقط، ولم يتحقق المشروع من توليد الفيديو عبر Metal.",
          "**توقع الصور أو الفيديو دون بطاقة NVIDIA:** تعمل الدردشة والصوت والسرب ومحرر الفيديو وMCP، أما المولّدات فلا ([دليل العتاد](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md))."
        ]
      },
      pricing: {
        id: "pricing",
        title: "السعر والترخيص",
        content: [
          "**الاستوديو مجاني: تقول صفحة الأسعار لدى المطوّر إنه برخصة MIT ومفتوح المصدر ولا يكلّف شيئًا.** وتذكر الصفحة نفسها إضافات مدفوعة: حزمًا، ولاحقًا نسخة Guaardvark Studio مجمّعة لنظام Windows. وبحسب README تشمل رخصة MIT الشيفرة لا الاسم، ويوضح TRADEMARK.md ما يمكنك فعله بالاسم.",
          "تكلفتك هي العتاد. ونماذج الصور والفيديو والموسيقى والصوت التي ينزّلها تأتي من أطراف ثالثة ولها تراخيصها، فراجعها قبل الاستخدام التجاري."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والأمان",
        content: [
          "**يقول المطوّر إن Guaardvark يعمل على حاسوبك وإن طلباتك ومستنداتك ونتائج التوليد تبقى على جهازك.** ويضيف README أن كل مسار صادر مُعلن في ملف واحد هو egress.json ويبقى مُعطَّلًا حتى يفعّله إعداد أو شخص. ما ينبغي وزنه:"
        ],
        items: [
          "القياس عن بُعد: تقول صفحة الخصوصية إن البرنامج لا يرسل تقارير استخدام أو أعطال ولا يجمع شيئًا ما لم تفعّل إعدادًا واحدًا، هو عدّاد التثبيت الذي يرسل بحسب README مرة يوميًا معرّفًا عشوائيًا والإصدار وعائلة نظام التشغيل ونوع التثبيت. ويستخدم الموقع نفسه Google Analytics بحسب الصفحة ذاتها.",
          "ميزات اختيارية صادرة بحسب README: تُنزَّل النماذج عند تثبيت أحدها، والوصول إلى الويب إعداد مُعطَّل افتراضيًا، والنشر على حسابات التواصل الاجتماعي واستنساخ الصوت ينتظران موافقتك الصريحة.",
          "نصيحة Claude: يصف README ميزة اختيارية اسمها Uncle Claude تستدعي واجهة API الخاصة بـ Anthropic ولا ترسل شيئًا دون ANTHROPIC_API_KEY في بيئتك؛ ومع المفتاح تعمل حين تبدؤها، وقد يرسل إعدادان مُعطَّلان افتراضيًا كل رسالة دردشة أو مراجعات مجدولة إلى Anthropic.",
          "الوكلاء والشيفرة: بحسب README يعمل وكلاء الشاشة على سطح مكتب معزول، وتعمل الشيفرة التي يكتبها النموذج دون وصول إلى الشبكة ما لم تفعّل الوصول إلى الويب وخيار الشيفرة التابع له، ويخفي خادم MCP أدوات سطح المكتب وسطر الأوامر والمتصفح حتى تسمح بها، وتنتظر مراجعتك الإصلاحات التي يكتبها التطبيق لشيفرته.",
          "التثبيت: يثبّت README بأمر curl مُمرَّر إلى bash ويقول إن وسوم الإصدارات موقَّعة بمفاتيح عتادية ويتحقق منها المثبِّت؛ ويمكنك تنزيل install.sh وقراءته أولًا. تعامل بحذر مع أي نص برمجي تمرّره إلى سطر الأوامر.",
          "الصوت والمستندات: يتعامل التطبيق مع ملفاتك وطلباتك وتسجيلاتك، فتأكد من الموافقة قبل استنساخ صوت أو معالجة مستندات أشخاص آخرين، وراجع القانون المنطبق عليك؛ وهذا ليس استشارة قانونية.",
          "إصلاح أمني في 3.12.3: مع تفعيل الوصول الشبكي كان بإمكان جهاز آخر في الشبكة أن يوافق بنفسه على أداة ويقرأ الملفات أو يغيّرها. حدّث إن كان الوصول الشبكي مفعّلًا؛ وبحسب المطوّر لم يكن أي جهاز آخر يصل إليه مع إيقافه، وهو الوضع الافتراضي."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark مقابل البدائل",
        content: [
          "يجمع Guaardvark ما تفعله التطبيقات أدناه كلٌّ على حدة؛ وإن كنت تحتاج جزءًا واحدًا فقط فقد يكون تطبيق متخصص أسهل في الإعداد."
        ],
        columns: [
          "التطبيق",
          "المنصات",
          "نموذج السعر والترخيص",
          "الفرق الأبرز"
        ],
        rows: [
          {
            "التطبيق": "Guaardvark",
            "المنصات": "Linux وWindows 11 وMac",
            "نموذج السعر والترخيص": "مجاني، MIT",
            "الفرق الأبرز": "دردشة ووكلاء ووسائط في تطبيق واحد"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "المنصات": "Mac وWindows وLinux وويب",
            "نموذج السعر والترخيص": "مجاني، MIT",
            "الفرق الأبرز": "مساحة دردشة ومستندات"
          },
          {
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Mac وWindows وLinux",
            "نموذج السعر والترخيص": "مجاني، GPL-3.0",
            "الفرق الأبرز": "محرر عُقد للصور والفيديو"
          },
          {
            "التطبيق": "[Amuse](/ar/power-local-llm/amuse-review)",
            "المنصات": "Windows",
            "نموذج السعر والترخيص": "مجاني، المصدر Apache 2.0",
            "الفرق الأبرز": "استوديو Windows لتوليد الوسائط"
          },
          {
            "التطبيق": "[OpenMontage](/ar/power-local-llm/openmontage-review)",
            "المنصات": "Mac وWindows وLinux",
            "نموذج السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الأبرز": "إنتاج فيديو يقوده وكلاء"
          }
        ],
        note: "ميزات الأطراف الأخرى وأسعارها تتغير؛ راجع كل مشروع قبل القرار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "من يطوّر Guaardvark؟",
            a: "يذكر تذييل الموقع Albenze, Inc. ويصف Guaardvark بأنه علامة تجارية لتلك الشركة، بينما يذكر ملف LICENSE وTRADEMARK.md اسم Dean Albenze؛ والشيفرة على GitHub تحت حساب guaardvark."
          },
          {
            q: "هل يعمل Guaardvark محليًا؟",
            a: "بحسب المطوّر نعم: يقول README إن كل شيء يعمل على وحدة GPU الخاصة بك دون مفاتيح API سحابية، وتقول صفحة الخصوصية إن البرنامج يعمل على حاسوبك ويُبقي الطلبات والمستندات ونتائج التوليد على جهازك. توجد ميزات صادرة اختيارية تبقى مُعطَّلة حتى تفعّلها، منها عدّاد التثبيت والوصول إلى الويب ورأي ثانٍ اختياري من Claude يتطلب مفتاح API خاصًا بك."
          },
          {
            q: "هل Guaardvark مجاني؟",
            a: "الاستوديو مجاني: تقول صفحة الأسعار لدى المطوّر إنه برخصة MIT ومفتوح المصدر ولا يكلّف شيئًا. وتذكر الصفحة نفسها إضافات مدفوعة: حزمًا، ولاحقًا نسخة Guaardvark Studio مجمّعة لنظام Windows. وبحسب README تشمل رخصة MIT الشيفرة لا الاسم، ويوضح TRADEMARK.md ما يمكنك فعله بالاسم."
          },
          {
            q: "هل يعمل على Windows وMac؟",
            a: "بحسب README، Linux مع GPU من NVIDIA هو الهدف الرئيسي. يشغّله Windows 11 عبر WSL2 أو Docker Desktop على بطاقة NVIDIA، ويُدعم macOS على Apple Silicon مع وصول ميزات GPU تدريجيًا عبر Metal، لذا قد تنقص بعض الميزات هناك."
          },
          {
            q: "هل يوجد تطبيق Android؟",
            a: "يذكر README تطبيق Guaardvark Mobile على Google Play، وهو مجاني لنظام Android 8 وما بعده، ومصدره في المستودع. وبحسب README لا يشغّل الهاتف أي نماذج: بل يرسل المهام إلى جهازك الذي يعمل عليه Guaardvark عبر شبكتك أو اتصال Tailscale. هو جهاز تحكم عن بُعد وليس وسيلة لتشغيل النماذج على الهاتف."
          },
          {
            q: "هل يرسل ملفاتي أو طلباتي إلى المطوّر؟",
            a: "يقول المطوّر إنه لا يرسل تقارير استخدام أو أعطال وإن شيئًا لا يغادر جهازك ما لم تفعّل ميزة صادرة؛ ويرسل عدّاد التثبيت الاختياري مرة يوميًا معرّفًا عشوائيًا والإصدار وعائلة نظام التشغيل ونوع التثبيت."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يبدو Guaardvark خيارًا معقولًا للتجربة إذا كانت لديك بطاقة NVIDIA وكنت مرتاحًا لإعداد يعمل على Linux أو WSL2 أو Docker وتريد الدردشة مع ملفاتك والوكلاء وتوليد الفيديو والصور والموسيقى والصوت محليًا في تطبيق واحد مُستضاف ذاتيًا؛ وقد حُدّث قبل هذه المراجعة بأيام.",
          "مما يجب وزنه: العتاد الذي تتطلبه ميزات الوسائط، وكون Linux الهدف الرئيسي مع Windows عبر WSL2 أو Docker ودعم جزئي لـ Apple Silicon، ومستودع يعود إلى مارس 2026، واسمان للمطوّر، ونماذج أطراف ثالثة بتراخيصها. ولمهمة واحدة كالدردشة أو تحرير الصور بالعُقد قد تكون أداة متخصصة أبسط."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Guaardvark](https://guaardvark.com) — وصف المنتج والمنصات والتنزيلات والتذييل.",
          "[Guaardvark على GitHub](https://github.com/guaardvark/guaardvark) — الشيفرة المصدرية وREADME وترخيص MIT وSECURITY.md وTRADEMARK.md. ما يُنسب إلى README يشمل الدليل الكامل المرتبط به، docs/guide.md.",
          "[إصدارات Guaardvark](https://github.com/guaardvark/guaardvark/releases) — الإصدار 3.12.3 بتاريخ 1 يناير 2027 وملاحظات الإصدار.",
          "[دليل التثبيت](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux وWindows 11 عبر WSL2 وDocker وmacOS على Apple Silicon.",
          "[أسعار Guaardvark](https://guaardvark.com/pricing/) — النواة المجانية بترخيص MIT وبيان المطوّر عن الخدمات التجارية المستقبلية.",
          "[صفحة خصوصية Guaardvark](https://guaardvark.com/privacy/) — المعالجة المحلية والقياس عن بُعد وتحليلات الموقع."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — مساحة دردشة ومستندات للنماذج المحلية.",
          "[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review) — محرر الصور والفيديو القائم على العُقد الذي يمكن لـ Guaardvark تسليمه بعض العمل.",
          "[مراجعة Amuse](/ar/power-local-llm/amuse-review) — استوديو لنظام Windows لتوليد الصور والفيديو والموسيقى محليًا.",
          "[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Image & Video Generation",
    heroImage: "/images/guaardvark-review-hero-ko.webp",
    title: "Guaardvark 리뷰: 로컬 영상 모델 15종과 파일 채팅",
    seoTitle: "Guaardvark 리뷰: 로컬 영상 생성과 파일 채팅",
    intro: "Guaardvark는 내 컴퓨터에 설치하는 MIT 라이선스의 무료 AI 스튜디오로, 파일과 채팅하고 에이전트를 실행하며 내 GPU로 영상, 이미지, 음악, 음성을 만듭니다. 이 리뷰는 2027년 1월 1일에 확인한 저장소, 문서, 웹사이트를 바탕으로 설치, 사양, 로컬 모델, 사용법, 흔한 문제, 가격, 개인정보, 대안을 다룹니다.",
    metaDescription: "Guaardvark 리뷰: 로컬 영상 모델 15종, 내 파일과의 채팅, 에이전트를 담은 MIT 라이선스 무료 AI 스튜디오입니다. 설치, 하드웨어, 개인정보를 정리했습니다.",
    twitterDescription: "Guaardvark 리뷰: 로컬 영상 모델 15종, 내 파일과의 채팅, 에이전트를 담은 MIT 라이선스 무료 AI 스튜디오입니다. 설치, 하드웨어, 개인정보를 정리했습니다.",
    audience: "NVIDIA 그래픽카드를 보유하고 Linux, WSL2, Docker 설치에 어려움이 없으며, 파일과의 채팅·에이전트·영상·이미지·음악·음성 로컬 생성을 하나의 셀프 호스팅 앱으로 쓰고 싶은 분.",
    readTime: "9분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Guaardvark review",
    targetKeywords: [
      "guaardvark 리뷰",
      "guaardvark ai 스튜디오",
      "guaardvark 설치",
      "셀프 호스팅 ai 스튜디오",
      "로컬 ai 영상 생성",
      "셀프 호스팅 rag 에이전트"
    ],
    current_models_mentioned: [
      "Wan 2.2",
      "FLUX",
      "LTX",
      "HunyuanVideo",
      "CogVideoX",
      "MiniMax H3",
      "Gemma"
    ],
    current_hardware_mentioned: [
      "NVIDIA RTX",
      "AMD Radeon",
      "Apple Silicon",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    leadAnswerBlock: "**개발자에 따르면 Guaardvark는 로컬 영상 모델 15종, 이미지·음악·음성 생성, 내 파일과의 채팅, 데스크톱 에이전트를 하나의 셀프 호스팅 스튜디오에 담았습니다.** MIT 라이선스로 무료이며, 비디오 메모리 16GB의 NVIDIA 카드면 개발자에 따르면 거의 모든 기능이 돌아갑니다. 3.12.3 버전은 2027년 1월 1일에 나왔습니다.",
    quickAnswerTop: {
      ko: {
        question: "채팅, 에이전트, 로컬 미디어 생성을 하나의 셀프 호스팅 앱으로 쓰고 싶다면 Guaardvark를 써 볼 만합니까?",
        answer: "네. 비디오 메모리 8GB 이상의 NVIDIA 카드가 있고 Linux, WSL2, Docker를 다룰 수 있다면, 개발자에 따르면 MIT 라이선스의 무료 앱 하나로 영상, 이미지, 음악, 파일 채팅, 에이전트를 해결합니다.",
        bullets: [
          "먼저 하드웨어를 확인하십시오. 개발자는 비디오 메모리 8GB 이상의 CUDA GPU(영상에는 16GB 권장)를 제시하며, NVIDIA 카드가 없는 머신에서는 채팅과 문서 검색, 음성, 코딩 에이전트 군집, 영상 편집기, MCP 서버만 실행된다고 밝힙니다.",
          "실행 전에 설치 스크립트를 읽어 보십시오. README는 curl을 bash로 연결하는 명령으로 설치하며, 먼저 install.sh를 내려받아 읽을 수 있다고 안내합니다. 개발자에 따르면 주된 대상은 Linux이고, Windows 11은 WSL2 또는 Docker를 통해 실행되며, Apple Silicon 지원은 부분적입니다.",
          "선택 사항인 외부 통신 기능을 점검하십시오. 개발자에 따르면 모든 외부 통신 경로는 사용자가 켜기 전까지 꺼져 있으며, 설치 카운터, 웹 접근, 본인의 API 키가 필요한 Anthropic Claude의 선택적 세컨드 오피니언이 여기에 포함됩니다."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Guaardvark 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Guaardvark란",
        anchor: "what-is-guaardvark"
      },
      {
        label: "Guaardvark 설치와 설정",
        anchor: "setup"
      },
      {
        label: "하드웨어와 플랫폼",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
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
        label: "가격과 라이선스",
        anchor: "pricing"
      },
      {
        label: "개인정보와 안전",
        anchor: "privacy"
      },
      {
        label: "대안",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Guaardvark는 개발자에 따르면 파일과의 채팅, 에이전트, 영상·이미지·음악·음성의 로컬 생성을 내 GPU에서 실행하는 MIT 라이선스의 무료 셀프 호스팅 AI 스튜디오입니다."
          },
          {
            type: "plain-terms",
            text: "내 컴퓨터에 앱 하나를 설치해 브라우저로 열면, 개발자에 따르면 채팅부터 영상 생성까지 모든 것이 내 머신에서 실행되며 클라우드 계정이나 사용량 요금이 필요 없습니다."
          }
        ],
        items: [
          "가격: 개발자에 따르면 스튜디오는 무료이며 MIT 라이선스입니다. 가격 페이지에는 유료 추가 항목으로 팩과 추후의 Windows용 패키지판 Guaardvark Studio도 나와 있습니다.",
          "README의 플랫폼 정보: NVIDIA GPU를 갖춘 Linux가 주된 대상이고, Windows 11은 WSL2 또는 Docker Desktop을 통해 실행되며, Apple Silicon은 GPU 기능이 Metal을 통해 순차적으로 지원되고, Linux의 AMD Radeon 카드는 ROCm Docker 이미지를 사용합니다.",
          "개발자가 밝힌 기능: 출처를 표시하는 채팅과 문서 검색, 전용 데스크톱에서 동작하는 화면 에이전트, 병렬 코딩 에이전트, 15개의 로컬 영상 모델, 이미지·음악·음성 생성, LoRA 학습, 내장 MCP 서버.",
          "개발자가 밝힌 하드웨어: 비디오 메모리 8GB 이상의 CUDA GPU, 영상에는 16GB 권장. NVIDIA 카드가 없으면 채팅과 문서 검색, 음성, 코딩 에이전트 군집, 영상 편집기, MCP 서버만 실행됩니다.",
          "다룬 버전: 2027년 1월 1일의 3.12.3. 저장소는 2027년 1월 1일에 갱신되었고 2026년 3월에 만들어졌습니다.",
          "개발자: 사이트 하단은 Albenze, Inc., 라이선스 파일은 Dean Albenze로 표기합니다. 주소는 찾지 못했습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. PromptQuorum은 Guaardvark를 설치하거나 실행하지 않았습니다. 속도, 품질, 개인정보, 안전에 관한 설명은 개발자의 주장입니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Guaardvark 받기",
        content: [
          "**개발자에 따르면 Guaardvark는 무료로 내려받을 수 있으며, Linux에서는 GitHub 저장소에서 명령 하나로 설치하고 Windows 11, Apple Silicon의 macOS, Docker에는 별도의 방법이 있습니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[guaardvark.com](https://guaardvark.com)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[Guaardvark 다운로드](https://guaardvark.com/download/)"
          },
          {
            "항목": "소스 코드와 릴리스",
            "링크": "[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[INSTALL.md](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)"
          },
          {
            "항목": "Android 리모컨 앱",
            "링크": "[Google Play의 Guaardvark Mobile](https://play.google.com/store/apps/details?id=com.guaardvark.mobile)"
          }
        ],
        note: "README에 따르면 NVIDIA GPU를 갖춘 Linux에서는 개발자가 제공하는 curl을 bash로 연결하는 설치 명령을 실행합니다. 이 명령이 저장소를 복제하고 start.sh를 실행하면, 브라우저에서 5173 포트의 앱을 엽니다. install.sh는 실행 전에 내려받아 읽을 수 있습니다. Windows 11에는 WSL2 또는 Docker Desktop이 필요합니다. Android 앱은 Guaardvark가 실행 중인 머신을 조작할 뿐이며, 개발자에 따르면 휴대폰에서는 모델이 실행되지 않습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Guaardvark"
        ],
        rows: [
          {
            "항목": "버전",
            Guaardvark: "3.12.3"
          },
          {
            "항목": "최근 업데이트",
            Guaardvark: "2027년 1월 1일(GitHub 저장소)"
          },
          {
            "항목": "소스 코드 라이선스",
            Guaardvark: "MIT"
          },
          {
            "항목": "가격(개발자)",
            Guaardvark: "스튜디오 무료, 유료 팩과 추후 Windows판"
          },
          {
            "항목": "운영체제",
            Guaardvark: "Linux, Windows 11(WSL2/Docker), macOS(일부)"
          },
          {
            "항목": "실행 위치(개발자)",
            Guaardvark: "내 머신(개발자 설명)"
          },
          {
            "항목": "오프라인 사용(개발자)",
            Guaardvark: "모델 다운로드 후 가능(개발자 설명)"
          },
          {
            "항목": "선택적 온라인 기능(개발자)",
            Guaardvark: "설치 카운터, 웹 접근, Claude 조언"
          },
          {
            "항목": "영상 생성",
            Guaardvark: "예, 로컬 모델 15개(README)"
          },
          {
            "항목": "인페인팅",
            Guaardvark: "예(README)"
          },
          {
            "항목": "API 및 MCP 서버",
            Guaardvark: "예, REST API와 MCP 서버(README)"
          },
          {
            "항목": "비디오 메모리(개발자)",
            Guaardvark: "VRAM 8GB 이상, 전체 스튜디오는 16GB"
          }
        ]
      },
      whatIs: {
        id: "what-is-guaardvark",
        title: "Guaardvark란",
        content: [
          "**단일 모델이 아니라, 여러 종류의 로컬 AI 작업을 하나의 웹 인터페이스 뒤에 묶은 셀프 호스팅 애플리케이션입니다.** README는 이를 셀프 호스팅 AI 스튜디오라고 부르며, 내 파일과의 채팅, 실제 데스크톱과 브라우저를 사용하는 에이전트, 병렬 코딩 에이전트, 영상·이미지·음악·음성 생성을 Ollama, ComfyUI, Guaardvark 자체 GPU 서비스를 통해 내 GPU에서 실행한다고 설명합니다.",
          "문서의 경우 개발자는 Postgres 벡터 저장소 위에서 동작하는 로컬 RAG(검색 증강 생성)를 설명합니다. 키워드 검색과 벡터 검색, 재순위화, 원본 파일(PDF는 페이지까지)을 밝히는 답변이 특징입니다. README에 따르면 PDF 레이아웃 파싱에는 추가 모델 설치가 필요하고, 스캔한 문서에는 OCR이 필요하지만 OCR은 기본으로 설치되지 않습니다.",
          "개발자의 화면 에이전트는 격리된 Ubuntu 데스크톱을 조작하고 비전 모델로 화면을 보며 모든 단계를 채팅에 표시합니다. 코딩 에이전트 군집은 여러 에이전트를 별도의 git worktree에서 Claude Code 또는 Ollama를 통한 완전 로컬 방식으로 실행합니다. 50개 이상의 도구를 갖춘 내장 MCP 서버로 Claude Code, Cursor 같은 코딩 어시스턴트가 앱을 조작할 수 있으며, 데스크톱·셸·브라우저 도구는 허용하기 전까지 숨겨져 있습니다.",
          "미디어 부분에서 README는 Wan 2.2, LTX, HunyuanVideo, CogVideoX 등 6개 계열 15개의 로컬 영상 모델과 이미지 생성 및 편집, 보컬이 있는 음악, 세 가지 음성 엔진, 동의가 필요한 음성 복제, LoRA 학습을 나열합니다. Android 앱은 리모컨입니다. README에 따르면 휴대폰이 작업을 보내고 컴퓨터가 작업을 수행합니다.",
          "개발자 표기는 곳에 따라 다릅니다. 사이트 하단에는 Albenze, Inc.라고 되어 있고, 라이선스 파일과 TRADEMARK.md에는 Dean Albenze라고 되어 있습니다. GitHub 계정은 2026년 2월에, 저장소는 2026년 3월에 만들어졌습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Guaardvark 설치와 설정",
        content: "**NVIDIA 카드가 있는 Linux에서는 명령 한 줄이면 됩니다.**",
        numberedItems: [
          "새 Ubuntu에서는 먼저 `sudo apt install -y curl git`을 실행합니다.",
          "`curl -fsSL https://guaardvark.com/install.sh | bash`을 실행합니다(install.sh는 먼저 읽어 볼 수 있습니다). 최신 버전이 ~/guaardvark에 설치되고 start.sh가 실행됩니다([설치 안내](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md)).",
          "브라우저에서 http://localhost:5173을 엽니다. 설치 프로그램이 알맞은 채팅 모델을 받습니다.",
          "이미지와 영상은 모델을 고르고 Install을 누릅니다. 한 번만 내려받습니다. .env에 Hugging Face 토큰을 넣으면 제한을 피할 수 있습니다.",
          "Windows 11: `wsl --install` 후 Ubuntu에서 같은 명령. Linux의 Docker: `./start-docker.sh --gpu --pull`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어와 플랫폼",
        content: [
          "**개발자는 NVIDIA 카드 한 장을 갖춘 Linux를 주된 대상으로 두고, 비디오 메모리 8GB 이상의 CUDA GPU를 제시하며 영상 생성에는 16GB를 권장합니다.** README의 요구 사항 표에는 Python 3.12, Node.js, PostgreSQL, Redis, Ollama도 나와 있고, start.sh가 처음 실행할 때 의존성을 설치한다고 적혀 있습니다."
        ],
        items: [
          "GPU가 없거나 NVIDIA 카드가 아닌 경우(개발자 설명): 채팅과 문서 검색, 음성 입출력, 코딩 에이전트 군집, 영상 편집기, MCP 서버가 실행됩니다. 미디어 생성 기능에는 지원되는 카드가 필요합니다.",
          "NVIDIA 8~12GB(개발자 설명): 벡터 RAG, 화면 에이전트, SD·SDXL급 이미지, 업스케일, 12GB부터의 음악, Wan 2.2 영상이 추가됩니다. 5B 모델은 6GB부터, 14B 이미지-영상 모델은 8GB부터 쓸 수 있습니다.",
          "NVIDIA 16GB(개발자 설명): 전체 스튜디오가 실행됩니다. 모든 이미지 모델과, 24GB와 48GB가 필요한 더 큰 두 MiniMax H3를 제외한 모든 영상 모델이 해당됩니다.",
          "Linux의 AMD Radeon: 개발자는 ROCm Docker 이미지를 공개하고 있으며, RX 7900 XTX에서 채팅, 문서 검색, 이미지, Wan 2.2 14B 영상이 실행되었다고 밝힙니다. Windows 11은 개발자에 따르면 NVIDIA 카드에서 WSL2 또는 Docker Desktop을 통해 실행됩니다.",
          "Apple Silicon의 macOS: README에 따르면 지원되며 GPU 기능은 Metal을 통해 순차적으로 제공됩니다. INSTALL.md에 현재 동작하는 기능이 정리되어 있고, 일부 기능은 실험적이라고 표시되어 있습니다.",
          "개발자는 영상 최소 요구 사항 중 두 가지가 메모리를 제한한 16GB 카드에서 측정되었으며 실제 6GB나 8GB 카드에서 측정한 것은 아니라고 밝힙니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**채팅 모델은 Ollama로, 미디어 모델은 ComfyUI와 자체 GPU 서비스로 실행됩니다.**",
        items: [
          "**채팅:** 하드웨어에 맞는 Ollama 모델이 선택되며, GPU가 부족하면 더 작은 Qwen 모델을 씁니다.",
          "**내 Ollama:** `./start.sh --external-ollama`로 시작하면 스크립트가 손대지 않습니다.",
          "**미디어:** Wan 2.2, LTX-2.5, HunyuanVideo 등 영상 모델 15종과 이미지·음악·음성 모델을 개별로 설치합니다.",
          "**오프라인:** 개발자에 따르면 모델을 받은 뒤에는 네트워크 없이 작동합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**내 파일:** PDF, Word, 표, 코드를 넣고 질문하면 답변에 문서 이름이 표시됩니다.",
          "**뮤직비디오:** 곡을 넣고 스토리보드를 승인하면 박자에 맞춰 편집합니다.",
          "**코딩 에이전트:** 최대 20개 에이전트가 각자의 git worktree에서 한 저장소를 작업합니다.",
          "**코딩 도구:** `guaardvark mcp install`로 Claude Code, Cursor 등을 MCP로 연결합니다.",
          "**휴대폰:** 무료 Android 앱이 작업을 컴퓨터로 보내고 결과를 받아 옵니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**sudo로 start.sh 실행:** 일반 사용자로 실행하십시오. 암호는 스크립트가 묻습니다.",
          "**pgvector 없음:** “extension \"vector\" is not available”은 PostgreSQL 확장이 없다는 뜻이며 start.sh가 설치합니다.",
          "**WSL2 메모리 부족:** Ubuntu는 기본적으로 RAM의 절반을 받습니다. .wslconfig에서 늘리십시오.",
          "**macOS의 5000 포트:** AirPlay가 쓰므로 백엔드는 5055를 씁니다.",
          "**Mac에서 전체 기능 기대:** 화면 에이전트는 Linux 전용이고, Metal 영상 생성은 프로젝트가 검증하지 않았습니다.",
          "**NVIDIA 없이 이미지·영상 기대:** 채팅, 음성, 에이전트 군집, 영상 편집기, MCP는 되지만 생성 기능은 안 됩니다([하드웨어 안내](https://github.com/guaardvark/guaardvark/blob/main/docs/HARDWARE.md))."
        ]
      },
      pricing: {
        id: "pricing",
        title: "가격과 라이선스",
        content: [
          "**스튜디오는 무료입니다. 개발자의 가격 페이지에 따르면 MIT 라이선스의 오픈소스이며 무료입니다.** 같은 페이지는 유료 추가 항목으로 팩과 추후의 Windows용 패키지판 Guaardvark Studio를 언급합니다. README에 따르면 MIT 라이선스는 코드에 적용되며 이름은 제외되고, 이름 사용 규칙은 TRADEMARK.md에 있습니다.",
          "비용은 하드웨어입니다. 앱이 내려받는 이미지·영상·음악·음성 모델은 제3자의 것이라 각자의 라이선스가 있으므로 상업적 이용 전에 확인하십시오."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 안전",
        content: [
          "**개발자에 따르면 Guaardvark는 내 컴퓨터에서 실행되며 프롬프트, 문서, 렌더링 결과는 내 머신에 남습니다.** README는 모든 외부 통신 경로가 egress.json이라는 파일 하나에 선언되어 있고, 설정이나 사람이 켜기 전까지 꺼져 있다고 덧붙입니다. 따져 볼 점은 다음과 같습니다."
        ],
        items: [
          "텔레메트리: 개인정보 페이지에는 소프트웨어가 사용 현황이나 충돌 보고서를 보내지 않으며 설정 하나를 켜지 않는 한 아무것도 수집하지 않는다고 적혀 있습니다. 그 설정은 설치 카운터로, README에 따르면 하루 한 번 무작위 ID, 버전, 운영체제 계열, 설치 유형을 보냅니다. 같은 페이지에 따르면 웹사이트 자체는 Google Analytics를 사용합니다.",
          "README의 선택적 외부 통신 기능: 모델은 설치할 때 내려받고, 웹 접근은 기본으로 꺼진 설정이며, 소셜 계정에 게시하거나 음성을 복제하는 일은 사용자의 명시적 승인을 기다립니다.",
          "Claude 조언: README는 Uncle Claude라는 선택 기능을 설명합니다. Anthropic의 API를 호출하며 환경에 ANTHROPIC_API_KEY가 없으면 아무것도 보내지 않습니다. 키가 있으면 사용자가 시작할 때 실행되고, 기본으로 꺼진 두 설정은 모든 채팅 메시지나 예약된 검토를 Anthropic에 보낼 수 있습니다.",
          "에이전트와 코드: README에 따르면 화면 에이전트는 격리된 데스크톱에서 작업하고, 모델이 작성한 코드는 웹 접근과 그 코드 옵션을 켜지 않는 한 네트워크 없이 실행되며, MCP 서버는 허용하기 전까지 데스크톱·셸·브라우저 도구를 숨기고, 앱이 자기 코드를 위해 작성한 수정은 사용자의 검토를 기다립니다.",
          "설치: README는 curl을 bash로 연결하는 명령으로 설치하며, 릴리스 태그는 하드웨어 키로 서명되고 설치 프로그램이 확인한다고 밝힙니다. install.sh는 먼저 내려받아 읽을 수 있습니다. 셸로 파이프하는 스크립트는 신중하게 다루십시오.",
          "음성과 문서: 앱은 내 파일, 프롬프트, 녹음을 다룹니다. 음성을 복제하거나 다른 사람의 문서를 처리하기 전에 동의를 확인하고 본인에게 적용되는 법을 확인하십시오. 이는 법률 자문이 아닙니다.",
          "3.12.3의 보안 수정: 네트워크 접근이 켜져 있으면 같은 네트워크의 다른 기기가 도구를 스스로 승인해 파일을 읽거나 바꿀 수 있었습니다. 켜 두었다면 업데이트하십시오. 개발자에 따르면 기본값인 꺼짐 상태에서는 다른 기기가 접근할 수 없었습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Guaardvark와 대안 비교",
        content: [
          "Guaardvark는 아래 앱들이 각각 따로 하는 일을 한데 모았습니다. 일부 기능만 필요하다면 전문 앱이 설치하기 더 쉬울 수 있습니다."
        ],
        columns: [
          "앱",
          "플랫폼",
          "가격 모델과 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "Guaardvark",
            "플랫폼": "Linux, Windows 11, Mac",
            "가격 모델과 라이선스": "무료, MIT",
            "주요 차이": "채팅·에이전트·미디어를 한 앱에"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격 모델과 라이선스": "무료, MIT",
            "주요 차이": "채팅·문서 작업 공간"
          },
          {
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 모델과 라이선스": "무료, GPL-3.0",
            "주요 차이": "이미지·영상 노드 편집기"
          },
          {
            "앱": "[Amuse](/ko/power-local-llm/amuse-review)",
            "플랫폼": "Windows",
            "가격 모델과 라이선스": "무료, 소스 Apache 2.0",
            "주요 차이": "미디어 생성 Windows 스튜디오"
          },
          {
            "앱": "[OpenMontage](/ko/power-local-llm/openmontage-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 모델과 라이선스": "무료, AGPL-3.0",
            "주요 차이": "에이전트 주도 영상 제작"
          }
        ],
        note: "타사 기능과 가격은 바뀝니다. 결정하기 전에 각 프로젝트를 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Guaardvark는 누가 만듭니까?",
            a: "사이트 하단에는 Albenze, Inc.가 적혀 있고 Guaardvark를 그 회사의 상표라고 설명하는 반면, LICENSE 파일과 TRADEMARK.md에는 Dean Albenze가 적혀 있으며, 코드는 GitHub의 guaardvark 계정에 있습니다."
          },
          {
            q: "Guaardvark는 로컬에서 실행됩니까?",
            a: "개발자에 따르면 그렇습니다. README는 클라우드 API 키 없이 모든 것이 내 GPU에서 실행된다고 밝히고, 개인정보 페이지는 소프트웨어가 내 컴퓨터에서 실행되며 프롬프트, 문서, 렌더링 결과가 내 머신에 남는다고 밝힙니다. 선택적 외부 통신 기능이 있으나 켜기 전까지 꺼져 있으며, 설치 카운터, 웹 접근, 본인의 API 키가 필요한 Claude의 선택적 세컨드 오피니언이 포함됩니다."
          },
          {
            q: "Guaardvark는 무료입니까?",
            a: "스튜디오는 무료입니다. 개발자의 가격 페이지에 따르면 MIT 라이선스의 오픈소스이며 무료입니다. 같은 페이지는 유료 추가 항목으로 팩과 추후의 Windows용 패키지판 Guaardvark Studio를 언급합니다. README에 따르면 MIT 라이선스는 코드에 적용되며 이름은 제외되고, 이름 사용 규칙은 TRADEMARK.md에 있습니다."
          },
          {
            q: "Windows와 Mac에서도 작동합니까?",
            a: "README에 따르면 NVIDIA GPU를 갖춘 Linux가 주된 대상입니다. Windows 11에서는 NVIDIA 카드와 WSL2 또는 Docker Desktop을 통해 실행되고, Apple Silicon의 macOS는 GPU 기능이 Metal을 통해 순차적으로 지원되므로 일부 기능이 빠질 수 있습니다."
          },
          {
            q: "Android 앱이 있습니까?",
            a: "README는 Google Play의 Guaardvark Mobile을 언급하며, Android 8 이상에서 무료이고 소스 코드는 저장소에 있습니다. README에 따르면 휴대폰에서는 모델이 실행되지 않으며, 내 네트워크 또는 Tailscale 연결을 통해 내 Guaardvark 머신에 작업을 보냅니다. 리모컨이며 휴대폰에서 모델을 실행하는 방법은 아닙니다."
          },
          {
            q: "내 파일이나 프롬프트가 개발자에게 전송됩니까?",
            a: "개발자는 사용 현황이나 충돌 보고서를 보내지 않으며 외부 통신 기능을 켜지 않는 한 아무것도 내 머신을 떠나지 않는다고 밝힙니다. 선택적 설치 카운터는 하루 한 번 무작위 ID, 버전, 운영체제 계열, 설치 유형을 보냅니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "NVIDIA 카드가 있고 Linux, WSL2, Docker 설치에 어려움이 없으며 파일과의 채팅, 에이전트, 영상·이미지·음악·음성의 로컬 생성을 하나의 셀프 호스팅 앱으로 쓰고 싶다면, Guaardvark는 써 볼 만한 무난한 선택지로 보이며 이 리뷰 며칠 전에도 업데이트되었습니다.",
          "따져 볼 점은 미디어 기능에 필요한 하드웨어, Linux 중심이고 Windows는 WSL2나 Docker를 거치며 Apple Silicon은 일부 지원이라는 점, 2026년 3월에 만든 저장소, 두 가지 개발자 표기, 제3자 모델의 라이선스입니다. 채팅이나 노드 방식 이미지 작업 하나만 필요하면 전용 도구가 더 간단할 수 있습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Guaardvark 웹사이트](https://guaardvark.com) — 제품 설명, 플랫폼, 다운로드, 사이트 하단 정보.",
          "[GitHub의 Guaardvark](https://github.com/guaardvark/guaardvark) — 소스 코드, README, MIT 라이선스, SECURITY.md, TRADEMARK.md. README에 따른다고 한 내용에는 README가 연결하는 전체 안내서 docs/guide.md도 포함됩니다.",
          "[Guaardvark 릴리스](https://github.com/guaardvark/guaardvark/releases) — 2027년 1월 1일의 3.12.3 버전과 릴리스 노트.",
          "[설치 가이드](https://github.com/guaardvark/guaardvark/blob/main/INSTALL.md) — Linux, WSL2를 통한 Windows 11, Docker, Apple Silicon의 macOS.",
          "[Guaardvark 요금 페이지](https://guaardvark.com/pricing/) — 무료 MIT 라이선스 핵심 기능과 향후 상용 서비스에 대한 개발자의 설명.",
          "[Guaardvark 개인정보 페이지](https://guaardvark.com/privacy/) — 로컬 처리, 텔레메트리, 웹사이트 분석."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 로컬 모델용 채팅·문서 작업 공간.",
          "[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review) — Guaardvark가 작업을 넘길 수 있는 노드 기반 이미지·영상 편집기.",
          "[Amuse 리뷰](/ko/power-local-llm/amuse-review) — 이미지·영상·음악을 로컬에서 생성하는 Windows용 스튜디오.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
