// Amuse Review: free local AI studio for images, video, music, speech and text on Windows (NVIDIA, AMD, Intel GPUs and Ryzen AI NPUs)
// Slug: amuse-review
// Companion to: comfyui-review, invokeai-review, easy-diffusion-review, stableswarmui-review (Windows-capable image tools in the directory)
// Facts verified 2026-12-23 against amuse-ai.com (home, FAQ, hardware, footer), github.com/saddam213/AmuseAI (README, LICENSE Apache-2.0, AMUSELICENSE "Amuse License Version 2.0", GitHub API: not archived,
// last push 2026-12-19), GitHub releases v4.0.0 (2026-11-27) to v4.4.0 (2026-12-19), the docs (installation, first-run, settings, tool-calls, Ryzen AI NPU) and tensorstack.ai (names Amuse its reference app).
// Maker: no company or person on the website; GitHub user account saddam213; AMUSELICENSE names TensorStack Limited (copyright) and New Zealand law. Statements about privacy, speed and compatibility are the maker's (attributed).
// Not hands-on tested, no network capture. No hands-on test page exists, so none is linked. Stale-project warning is OFF (last update 2026-12-19).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-en.webp",
    "title": "Amuse AI Review: Images and Video on AMD Ryzen AI NPUs",
    "seoTitle": "Amuse AI Review: Images and Video on AMD Ryzen AI NPUs",
    "intro": "Amuse is a free Windows desktop app for local AI images, video, music, speech and chat. Its standout, according to the maker: since version 4.4.0 it can generate images, music and video on the NPU of an AMD Ryzen AI PC, which leaves the graphics card free.",
    "metaDescription": "Amuse AI review: free Windows studio that makes images, music and video on AMD Ryzen AI NPUs or your GPU. Setup steps, hardware needs and known fixes.",
    "twitterDescription": "Amuse AI review: free local studio that runs image, music and video models on AMD Ryzen AI NPUs, and on NVIDIA, AMD and Intel graphics cards.",
    "audience": "Windows PC owners with an NVIDIA, AMD or Intel graphics card or a Ryzen AI PC who want one free local studio for images, video, music, speech and chat, without an account or a subscription.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "amuse ai review",
      "amuse ai download",
      "amuse ai amd",
      "local ai image generator windows",
      "free ai video generator windows",
      "ryzen ai npu image generation"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**Amuse can make images, music and video on the NPU of an AMD Ryzen AI PC (XDNA 2), which leaves the graphics card free, [according to its maker](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md).** It is also a free studio for NVIDIA, AMD and Intel graphics cards, with image, video, audio and chat tools and no Python setup. This review covers version 4.4.0, released on 19 December 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Amuse AI worth trying for local image and video generation on Windows?",
        "answer": "Yes, if you have a Ryzen AI PC or a graphics card with 8 GB of video memory or more. According to the maker it is free, installs its own backends without Python, and since 4.4.0 runs image, music and video models on Ryzen AI NPUs.",
        "bullets": [
          "Check the hardware first: Windows 10 (1809+) or 11, a Vulkan-capable GPU, 8 GB of video memory for smaller image models, 16 GB or more for video.",
          "NPU image and video need an XDNA 2 processor and driver 32.0.203.311 or newer; the maker has tested them on the Ryzen AI Max+ 395.",
          "Download from the official GitHub release page and read each model’s licence before using generated images commercially."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Amuse",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-amuse"
      },
      {
        "label": "Set Up Amuse",
        "anchor": "setup"
      },
      {
        "label": "Hardware and AMD Support",
        "anchor": "hardware"
      },
      {
        "label": "Which Local Models Amuse Runs",
        "anchor": "local-models"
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
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes and Known Problems",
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
            "text": "Amuse is a free Windows app that generates images, video, music, speech and text with open models on your own graphics card or Ryzen AI NPU, according to its maker."
          },
          {
            "type": "plain-terms",
            "text": "You install one Windows program, download the AI models you want, and, according to the maker, your own PC creates the pictures and clips instead of a cloud service."
          }
        ],
        "items": [
          "Standout: images, music and video on AMD Ryzen AI NPUs, per the maker (so far tested on the Ryzen AI Max+ 395).",
          "Price: free, according to the maker. The source code is Apache 2.0; compiled releases come under the Amuse 2.0 License, and each downloaded model has its own licence.",
          "Requirements, per the maker: Windows 10 (1809 or later) or Windows 11, 64-bit; 8 GB of video memory for smaller image models and 16 GB or more recommended for video; the installer is about 400 MB and a few models need about 20 GB of free disk space.",
          "Hardware, per the maker: NVIDIA (CUDA or Vulkan), AMD (ROCm on newer Radeon cards, otherwise Vulkan) and Intel (Vulkan); since version 4.4.0 also image, music and video models on Ryzen AI NPUs, which the maker has tested on one chip.",
          "Studios: image (text, image, edit, inpaint, outpaint), video, audio (music, speech, voice cloning, transcription) and text chat with tools, with model families such as FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion and ACE-Step.",
          "Maker: the website names no company; the GitHub project sits under the user account saddam213, and the licence file names TensorStack Limited as copyright holder under New Zealand law.",
          "Windows only: the maker states there is no macOS or Linux version. GitHub lists five releases between 27 November and 19 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not tested Amuse hands-on. This review is based on the maker’s website, documentation and release pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Amuse",
        "content": [
          "**Amuse is a free download for Windows; the maker states there is no macOS or Linux version.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "Item": "Download (GitHub releases)",
            "Link": "[Amuse releases](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "Item": "Documentation",
            "Link": "[Amuse documentation](https://www.amuse-ai.com/docs)"
          },
          {
            "Item": "Licence of compiled releases",
            "Link": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "Requirements: Windows 10 (1809 or later) or Windows 11, 64-bit, and a GPU with Vulkan support; the installer is about 400 MB per the website. On first start the setup window installs the backends for your hardware; on Windows 11 the maker says a failed backend install may need the app to be run as administrator."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Amuse"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Amuse": "4.4.0"
          },
          {
            "Attribute": "Last updated",
            "Amuse": "19 December 2026 (GitHub release)"
          },
          {
            "Attribute": "Licence of the source code",
            "Amuse": "Apache 2.0"
          },
          {
            "Attribute": "Licence of compiled releases",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "Attribute": "Operating system",
            "Amuse": "Windows 10 (1809+) and 11"
          },
          {
            "Attribute": "Where it runs",
            "Amuse": "On your PC: GPU or Ryzen AI NPU, per the maker"
          },
          {
            "Attribute": "Works offline",
            "Amuse": "Yes, after model downloads, per the maker"
          },
          {
            "Attribute": "Inpainting",
            "Amuse": "Yes, inpaint and outpaint"
          },
          {
            "Attribute": "Video generation",
            "Amuse": "Yes"
          },
          {
            "Attribute": "Local API server",
            "Amuse": "Not stated"
          },
          {
            "Attribute": "Video memory (maker)",
            "Amuse": "8 GB and up; 16 GB+ for video"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "What Amuse Is",
        "content": [
          "**It is a Windows desktop studio that bundles image, video, audio and text generation with the editing tools to finish the work.** According to the maker, it runs open models on native backends (stable-diffusion.cpp, llama.cpp, audio.cpp, ONNX Runtime and, for the NPU, FastFlowLM) that it downloads for your hardware on first start, so there is no Python environment to install.",
          "The image studio covers text-to-image, image-to-image, image edit with plain-language instructions, inpaint, outpaint, paint-to-image, upscaling and depth, edge or pose extraction, with LoRA and ControlNet support. The video studio covers text-, image- and video-to-video, frame-to-frame, upscaling, frame interpolation and a timeline editor. The audio studio makes music, speech and sound effects, clones voices and transcribes speech. The text studio chats with language models that can read documents and images and call tools such as web search, a calculator or MCP servers.",
          "The maker names model families including FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion, HunyuanVideo, LTX, ACE-Step, Stable Audio, Qwen and Gemma. They download from Hugging Face at the quality level you choose (Q4, Q8 or full precision), and you can add your own Safetensors, GGUF or ONNX files or reuse models from a ComfyUI folder. The interface comes in nine languages, including Japanese and Korean.",
          "The website names no company or person and credits TensorStack as the foundation. The GitHub project sits under the user account saddam213, the licence file for compiled releases names TensorStack Limited as copyright holder and New Zealand law as governing law, and the TensorStack site lists Amuse as its reference app.",
          "GitHub lists five releases between 27 November and 19 December 2026, from 4.0.0 to 4.4.0. According to the release notes, version 4.4.0 added image, music and video generation on Ryzen AI NPUs and improved Inpaint, Outpaint and Image Edit."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Set Up Amuse",
        "numberedItems": [
          "Open the [latest release](https://github.com/saddam213/AmuseAI/releases/latest) and download the Amuse installer from the Assets list.",
          "Run the installer and start Amuse from the Start menu.",
          "Read and accept the disclaimer, then choose a model folder on a drive with plenty of space (a fast SSD is best).",
          "Keep **Quick Install**, which picks CUDA for NVIDIA and Vulkan for AMD and Intel, or open **Custom** to choose ROCm on a newer Radeon card; then click **Install**.",
          "Open **Models**, search for FLUX.2 Klein 4B and download it (the maker lists about 10 GB at Q8_0, 9 GB at Q4_0).",
          "Go to **Image**, choose Text to Image, pick the device and model, click **Load**, type a prompt and generate."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware and AMD Support",
        "content": [
          "**Amuse runs on NVIDIA, AMD and Intel graphics cards, and the maker says newer Radeon cards and Ryzen AI NPUs are supported, with limits.** The README lists a Vulkan-capable GPU as the minimum, an NVIDIA RTX or recent AMD Radeon card as recommended, 8 GB of video memory for smaller image models, 16 GB or more for video and larger models, and 20 GB of free disk space for a few models (100 GB or more recommended)."
        ],
        "items": [
          "NVIDIA: CUDA 13 (driver 580.65 or later), CUDA 12 or Vulkan; the maker calls CUDA the fastest option on RTX cards.",
          "AMD: ROCm on newer Radeon cards for images, video and language models, Vulkan for everything else; the website says support varies by GPU and driver, and audio models use Vulkan on AMD.",
          "Intel: Vulkan on Arc and other Vulkan-capable graphics, depending on the Vulkan driver.",
          "Ryzen AI NPU: chat and transcription since version 4.3.0, and image, music and video generation since 4.4.0, on PCs with an XDNA 2 NPU and driver 32.0.203.311 or newer. The maker says image, music and video generation has only been tested on the Ryzen AI Max+ 395 and that the older NPUs in the Ryzen 7040 and 8040 series are not supported.",
          "NPU memory: the NPU uses the PC’s normal RAM; the maker says image and video models need the most, from 8 GB to 44 GB.",
          "Actual compatibility and speed depend on the GPU model, driver and backend, according to the maker."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Which Local Models Amuse Runs",
        "columns": [
          "Studio",
          "Model families (maker’s list)"
        ],
        "rows": [
          {
            "Studio": "Images",
            "Model families (maker’s list)": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "Studio": "Video",
            "Model families (maker’s list)": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "Studio": "Music",
            "Model families (maker’s list)": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "Studio": "Speech and transcription",
            "Model families (maker’s list)": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "Studio": "Chat and vision",
            "Model families (maker’s list)": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "Models download from Hugging Face inside the app; you can also add your own GGUF or Safetensors files or use a ComfyUI model folder. Each model has its own licence."
      },
      "pricing": {
        "id": "pricing",
        "title": "Price and Licences",
        "content": [
          "**Amuse is free, with no account, credits or subscription, according to the maker.** Two licences apply to the app itself: the source code is Apache 2.0, and compiled releases are distributed under the Amuse 2.0 License because they bundle third-party software with its own terms (maker’s README and FAQ).",
          "The Amuse 2.0 License, whose copyright line names TensorStack Limited, allows personal, professional and business use, including internal use in an organisation. Without written permission it does not allow redistributing, reselling or bundling Amuse, offering it as part of a paid product or hosted service, or featuring Amuse itself in advertising; the maker points to commercial licences for those cases. Read the licence file rather than relying on this summary.",
          "On generated content, the licence says that what you create with Amuse is yours to use for any lawful purpose, including commercial purposes such as paid advertising, but that the AI models inside Amuse have their own licences, some of which restrict commercial use, and that you are responsible for complying with each model’s licence. It also says the developer gives no guarantee about the originality, quality or legality of generated output and that you alone are responsible for checking that content complies with applicable laws."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Open Questions",
        "content": [
          "**The maker says Amuse runs every model on your own hardware and that prompts, images, recordings and documents stay on your PC, with nothing uploaded, metered or stored on someone else’s server.** According to the website, the internet is needed only to download models, backends and updates and for optional online tools such as web search. The project publishes no separate privacy policy page, so these are the maker’s statements. What to weigh:"
        ],
        "items": [
          "Update check: the documentation says Amuse can check GitHub for a new version at start-up, and a setting turns this off.",
          "Online tools: the documentation says tools such as web search, weather or news send part of your question to an online service and ask before doing so, unless you allow external tools in the settings.",
          "Models come from Hugging Face and each carries its own licence; check it before using images commercially.",
          "NPU image, music and video generation was tested on one chip (Ryzen AI Max+ 395) according to the maker, and the website names no company or person behind the project."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "First image: load FLUX.2 Klein 4B in Text to Image and describe subject, setting, lighting and style.",
          "Use the NPU: on a supported Ryzen AI PC, choose the NPU under **Device**; the model list then shows NPU models only (Qwen 3.5 4B is the maker’s suggested first chat model).",
          "Edit a photo: in Inpaint, click an object to select it, then replace or remove it.",
          "Transcribe speech from a file or live from a microphone in the audio studio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes and Known Problems",
        "items": [
          "Using ROCm for every model on AMD: the 4.4.0 notes say Qwen 4 and Inkling 2 Mini (Llama.cpp) and Krea2 Raw and Iris (Stable Diffusion.cpp) fail on ROCm. Use Vulkan for these.",
          "Loading a model bigger than your video memory: the maker says it then runs very slowly. Choose a lower quality such as Q4_0 or a smaller model.",
          "CUDA backend fails to load: update the NVIDIA driver (CUDA 13 needs 580.65 or later) or install Vulkan instead.",
          "Backend install fails on Windows 11: the maker advises running Amuse as administrator and installing again from **Home → Manage Environments**.",
          "Videos or audio do not play: add Windows Media Player Legacy under Optional features, per the maker’s troubleshooting table.",
          "Looking for an NPU option on a Ryzen 7040 or 8040 PC: the maker says those older NPUs are not supported."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse vs. Alternatives",
        "content": [
          "These image tools from the directory are the natural comparison on a Windows PC. Amuse bundles several studios in one installer and states no node editor; the others differ in workflow style."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price model and licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Amuse",
            "Platforms": "Windows",
            "Price model and licence": "Free, Apache 2.0 source",
            "Key difference": "Image, video, audio and text in one app"
          },
          {
            "App": "[ComfyUI](/power-local-llm/comfyui-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price model and licence": "Free, GPL-3.0",
            "Key difference": "Node editor; more setup"
          },
          {
            "App": "[InvokeAI](/power-local-llm/invokeai-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free self-hosted, Apache 2.0",
            "Key difference": "Unified canvas with layers"
          },
          {
            "App": "[Easy Diffusion](/power-local-llm/easy-diffusion-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free, custom licence",
            "Key difference": "One-click Stable Diffusion installer"
          },
          {
            "App": "[StableSwarmUI](/power-local-llm/stableswarmui-review)",
            "Platforms": "Windows, Linux",
            "Price model and licence": "Free, MIT",
            "Key difference": "ComfyUI-backed web UI, multi-GPU"
          }
        ],
        "note": "Third-party features and prices change; check each project before deciding."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Who makes Amuse?",
            "a": "The Amuse website names no company or person. The GitHub project sits under the user account saddam213, the licence file for compiled releases names TensorStack Limited as copyright holder and New Zealand law, and the TensorStack site calls Amuse its reference app."
          },
          {
            "q": "Can Amuse use the NPU and the graphics card at the same time?",
            "a": "Yes, according to the maker: the NPU uses the PC’s normal memory, so you can chat with a model on the NPU while an image generates on the graphics card, or the other way round."
          },
          {
            "q": "Does Amuse run on AMD graphics cards?",
            "a": "According to the maker, yes: newer Radeon cards use ROCm for images, video and language models, and Vulkan covers other AMD cards, with support varying by GPU and driver. Ryzen AI PCs with an XDNA 2 NPU can also run chat, transcription and, since version 4.4.0, image, music and video models on the NPU."
          },
          {
            "q": "Is Amuse free, and can I use the images commercially?",
            "a": "According to the maker, Amuse is free. The licence says content you create is yours for any lawful purpose, including commercial use, but each model has its own licence and some restrict commercial use, so check the model you used."
          },
          {
            "q": "Does Amuse work on Mac or Linux?",
            "a": "No. The maker states there is currently no macOS or Linux version; it is a native Windows application."
          },
          {
            "q": "Does Amuse send my prompts anywhere?",
            "a": "The maker says generation runs entirely on your PC and prompts, images, recordings and documents stay there. Models, backends and updates are downloaded, and optional online tools such as web search send part of a question to an online service and ask first."
          },
          {
            "q": "How much video memory does Amuse need?",
            "a": "The maker says 8 GB for smaller image models and 16 GB or more recommended for video and larger models; lower quality levels (Q4, Q8) and the memory modes help larger models fit on smaller cards."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Amuse looks like a reasonable free option to trial if you run Windows 10 or 11 on a PC with an NVIDIA, AMD or Intel graphics card of 8 GB or more, or a Ryzen AI PC, and want image, video, music, speech and chat tools in one installer without an account.",
          "The reservations: Windows only, 16 GB or more of video memory recommended for video, NPU image generation tested by the maker on one chip, no company named on the website, and speed and privacy statements that come from the maker. Read the licence of every model before commercial use; if you need a node editor or another operating system, compare the alternatives above."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Amuse website](https://amuse-ai.com) — features, hardware, FAQ, local processing statement.",
          "[Amuse on GitHub](https://github.com/saddam213/AmuseAI) — source, README, system requirements, Apache 2.0 licence.",
          "[Amuse releases](https://github.com/saddam213/AmuseAI/releases) — version 4.4.0 of 19 December 2026 and release notes.",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — licence of compiled releases, generated content, governing law.",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — NPU requirements and tested hardware.",
          "[TensorStack](https://www.tensorstack.ai/) — the SDK Amuse is built on, which lists Amuse as its reference app.",
          "[Amuse documentation: installing](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Amuse documentation: first run](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Amuse documentation: first image](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ComfyUI Review](/power-local-llm/comfyui-review) — the node-based alternative on Windows, Mac and Linux.",
          "[InvokeAI Review](/power-local-llm/invokeai-review) — a canvas-style image studio for Windows, Mac and Linux.",
          "[Easy Diffusion Review](/power-local-llm/easy-diffusion-review) — a one-click Stable Diffusion installer with a browser interface.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/saddam213/AmuseAI",
    "nugget": {
      "angle": "images, music and video on AMD Ryzen AI NPUs",
      "fact": "Since v4.4.0 Amuse generates images, music and video on the NPU of AMD Ryzen AI (XDNA 2) PCs, leaving the graphics card free (maker; tested on Ryzen AI Max+ 395).",
      "sourceUrl": "https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-de.webp",
    "title": "Amuse AI Review: Bilder und Video auf AMD-Ryzen-AI-NPUs",
    "seoTitle": "Amuse AI Review: Bilder und Video auf AMD-Ryzen-AI-NPUs",
    "intro": "Amuse ist eine kostenlose Windows-App für lokale KI-Bilder, -Videos, -Musik, -Sprache und -Chat. Das Besondere laut Entwickler: Seit Version 4.4.0 erzeugt sie Bilder, Musik und Video auch auf der NPU eines AMD-Ryzen-AI-PCs, und die Grafikkarte bleibt frei.",
    "metaDescription": "Amuse AI Review: kostenloses Windows-Studio, das Bilder, Musik und Video auf AMD-Ryzen-AI-NPUs oder der GPU erzeugt. Einrichtung, Hardware, Fehler.",
    "twitterDescription": "Amuse AI Review: kostenloses lokales Studio für Bild-, Musik- und Videomodelle auf AMD-Ryzen-AI-NPUs sowie NVIDIA-, AMD- und Intel-Grafikkarten.",
    "audience": "Besitzer eines Windows-PCs mit NVIDIA-, AMD- oder Intel-Grafikkarte oder eines Ryzen-AI-PCs, die ein kostenloses lokales Studio für Bilder, Video, Musik, Sprache und Chat wünschen, ohne Konto und ohne Abonnement.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "amuse ai rezension",
      "amuse ai download",
      "amuse ai amd",
      "lokaler ki bildgenerator windows",
      "kostenloser ki videogenerator windows",
      "ryzen ai npu bildgenerierung"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**Amuse erzeugt Bilder, Musik und Video auf der NPU eines AMD-Ryzen-AI-PCs (XDNA 2), sodass die Grafikkarte frei bleibt, [so der Entwickler](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md).** Außerdem ist es ein kostenloses Studio für NVIDIA-, AMD- und Intel-Grafikkarten mit Werkzeugen für Bild, Video, Audio und Chat, ganz ohne Python-Einrichtung. Diese Review behandelt Version 4.4.0 vom 19. Dezember 2026.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Amuse AI für lokale Bild- und Videoerzeugung unter Windows?",
        "answer": "Ja, wenn Sie einen Ryzen-AI-PC oder eine Grafikkarte mit mindestens 8 GB Videospeicher haben. Laut Entwickler ist die App kostenlos, installiert ihre Backends ohne Python und führt seit 4.4.0 Bild-, Musik- und Videomodelle auf Ryzen-AI-NPUs aus.",
        "bullets": [
          "Prüfen Sie zuerst die Hardware: Windows 10 (1809+) oder 11, eine Vulkan-fähige GPU, 8 GB Videospeicher für kleinere Bildmodelle, 16 GB oder mehr für Video.",
          "Bild und Video auf der NPU brauchen einen XDNA-2-Prozessor und den Treiber 32.0.203.311 oder neuer; getestet hat der Entwickler sie auf dem Ryzen AI Max+ 395.",
          "Laden Sie von der offiziellen GitHub-Release-Seite und lesen Sie vor kommerzieller Nutzung die Lizenz jedes Modells."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Amuse herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es ist",
        "anchor": "what-is-amuse"
      },
      {
        "label": "Amuse einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware und AMD-Unterstützung",
        "anchor": "hardware"
      },
      {
        "label": "Welche lokalen Modelle Amuse ausführt",
        "anchor": "local-models"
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
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler und bekannte Probleme",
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
            "text": "Amuse ist eine kostenlose Windows-App, die laut Entwickler Bilder, Video, Musik, Sprache und Text mit offenen Modellen auf Ihrer eigenen Grafikkarte oder Ryzen-AI-NPU erzeugt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ein Windows-Programm, laden die gewünschten KI-Modelle herunter, und laut Entwickler erstellt Ihr eigener PC die Bilder und Clips, statt dass ein Cloud-Dienst es tut."
          }
        ],
        "items": [
          "Besonderheit: Bilder, Musik und Video auf AMD-Ryzen-AI-NPUs, so der Entwickler (bisher getestet auf dem Ryzen AI Max+ 395).",
          "Preis: laut Entwickler kostenlos. Der Quellcode steht unter Apache 2.0; kompilierte Versionen unterliegen der Amuse 2.0 License, und jedes heruntergeladene Modell hat eine eigene Lizenz.",
          "Voraussetzungen laut Entwickler: Windows 10 (1809 oder neuer) oder Windows 11, 64 Bit; 8 GB Videospeicher für kleinere Bildmodelle, für Video werden 16 GB oder mehr empfohlen; das Installationsprogramm ist rund 400 MB groß, und einige Modelle brauchen etwa 20 GB freien Speicherplatz.",
          "Hardware laut Entwickler: NVIDIA (CUDA oder Vulkan), AMD (ROCm auf neueren Radeon-Karten, sonst Vulkan) und Intel (Vulkan); seit Version 4.4.0 auch Bild-, Musik- und Videomodelle auf Ryzen-AI-NPUs, die der Entwickler auf einem Chip getestet hat.",
          "Studios: Bild (Text, Bild, Bearbeiten, Inpaint, Outpaint), Video, Audio (Musik, Sprache, Stimmklonen, Transkription) und Text-Chat mit Werkzeugen, mit Modellfamilien wie FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion und ACE-Step.",
          "Entwickler: Die Website nennt kein Unternehmen; das GitHub-Projekt liegt unter dem Benutzerkonto saddam213, und die Lizenzdatei nennt TensorStack Limited als Inhaber der Urheberrechte, unter neuseeländischem Recht.",
          "Nur Windows: Laut Entwickler gibt es keine Version für macOS oder Linux. GitHub listet fünf Veröffentlichungen zwischen dem 27. November und dem 19. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Amuse nicht selbst getestet. Diese Review beruht auf Website, Dokumentation und Release-Seiten des Entwicklers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Amuse herunterladen",
        "content": [
          "**Es ist ein kostenloser Download für Windows; laut Entwickler gibt es keine Version für macOS oder Linux.**"
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "Eintrag": "Download (GitHub Releases)",
            "Link": "[Amuse Releases](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "Eintrag": "Dokumentation",
            "Link": "[Amuse-Dokumentation](https://www.amuse-ai.com/docs)"
          },
          {
            "Eintrag": "Lizenz der kompilierten Versionen",
            "Link": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "Voraussetzungen: Windows 10 (1809 oder neuer) oder Windows 11, 64 Bit, und eine GPU mit Vulkan-Unterstützung; das Installationsprogramm ist laut Website rund 400 MB groß. Beim ersten Start installiert das Einrichtungsfenster die Backends für Ihre Hardware; unter Windows 11 muss die App laut Entwickler bei einer fehlgeschlagenen Backend-Installation eventuell als Administrator ausgeführt werden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Amuse"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Amuse": "4.4.0"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Amuse": "19. Dezember 2026 (GitHub-Release)"
          },
          {
            "Merkmal": "Lizenz des Quellcodes",
            "Amuse": "Apache 2.0"
          },
          {
            "Merkmal": "Lizenz der kompilierten Versionen",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "Merkmal": "Betriebssystem",
            "Amuse": "Windows 10 (1809+) und 11"
          },
          {
            "Merkmal": "Wo es läuft",
            "Amuse": "Auf Ihrem PC: GPU oder Ryzen-AI-NPU, laut Entwickler"
          },
          {
            "Merkmal": "Offline nutzbar",
            "Amuse": "Ja, nach Modell-Downloads, laut Entwickler"
          },
          {
            "Merkmal": "Inpainting",
            "Amuse": "Ja, Inpaint und Outpaint"
          },
          {
            "Merkmal": "Videogenerierung",
            "Amuse": "Ja"
          },
          {
            "Merkmal": "Lokaler API-Server",
            "Amuse": "Nicht angegeben"
          },
          {
            "Merkmal": "Videospeicher (Entwickler)",
            "Amuse": "Ab 8 GB; für Video 16 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "Was Amuse ist",
        "content": [
          "**Es ist ein Windows-Desktop-Studio, das Bild-, Video-, Audio- und Textgenerierung mit den Bearbeitungswerkzeugen zum Fertigstellen bündelt.** Laut Entwickler führt es offene Modelle auf nativen Backends aus (stable-diffusion.cpp, llama.cpp, audio.cpp, ONNX Runtime und für die NPU FastFlowLM), die es beim ersten Start passend zu Ihrer Hardware herunterlädt, sodass keine Python-Umgebung nötig ist.",
          "Das Bildstudio umfasst Text-zu-Bild, Bild-zu-Bild, Bildbearbeitung per Klartext-Anweisung, Inpaint, Outpaint, Zeichnen-zu-Bild, Hochskalieren und die Extraktion von Tiefe, Kanten oder Pose, mit Unterstützung für LoRA und ControlNet. Das Videostudio umfasst Text-, Bild- und Video-zu-Video, Frame-zu-Frame, Hochskalieren, Zwischenbildberechnung und einen Zeitleisten-Editor. Das Audiostudio erzeugt Musik, Sprache und Geräusche, klont Stimmen und transkribiert Sprache. Das Textstudio chattet mit Sprachmodellen, die Dokumente und Bilder lesen und Werkzeuge wie Websuche, Taschenrechner oder MCP-Server aufrufen können.",
          "Der Entwickler nennt Modellfamilien wie FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion, HunyuanVideo, LTX, ACE-Step, Stable Audio, Qwen und Gemma. Sie werden in der gewählten Qualitätsstufe (Q4, Q8 oder volle Genauigkeit) von Hugging Face geladen; außerdem können Sie eigene Safetensors-, GGUF- oder ONNX-Dateien hinzufügen oder Modelle aus einem ComfyUI-Ordner weiterverwenden. Die Oberfläche gibt es in neun Sprachen, darunter Deutsch.",
          "Die Website nennt weder ein Unternehmen noch eine Person und nennt TensorStack als Grundlage. Das GitHub-Projekt liegt unter dem Benutzerkonto saddam213, die Lizenzdatei der kompilierten Versionen nennt TensorStack Limited als Inhaber der Urheberrechte und neuseeländisches Recht als anwendbares Recht, und die TensorStack-Website führt Amuse als ihre Referenz-App.",
          "GitHub listet fünf Veröffentlichungen zwischen dem 27. November und dem 19. Dezember 2026, von 4.0.0 bis 4.4.0. Laut Release-Notes brachte Version 4.4.0 Bild-, Musik- und Videogenerierung auf Ryzen-AI-NPUs und verbesserte Inpaint, Outpaint und Image Edit."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Amuse einrichten",
        "numberedItems": [
          "Öffnen Sie das [neueste Release](https://github.com/saddam213/AmuseAI/releases/latest) und laden Sie das Amuse-Installationsprogramm unter Assets herunter.",
          "Führen Sie das Installationsprogramm aus und starten Sie Amuse über das Startmenü.",
          "Bestätigen Sie den Haftungshinweis und wählen Sie einen Modellordner auf einem Laufwerk mit viel Platz (am besten eine schnelle SSD).",
          "Bleiben Sie bei **Quick Install** (CUDA für NVIDIA, Vulkan für AMD und Intel) oder wählen Sie unter **Custom** ROCm für eine neuere Radeon-Karte und klicken Sie auf **Install**.",
          "Öffnen Sie **Models**, suchen Sie FLUX.2 Klein 4B und laden Sie es herunter (laut Entwickler rund 10 GB in Q8_0, 9 GB in Q4_0).",
          "Wählen Sie unter **Image** Text to Image, Gerät und Modell, klicken Sie auf **Load**, geben Sie einen Prompt ein und erzeugen Sie das Bild."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware und AMD-Unterstützung",
        "content": [
          "**Amuse läuft auf NVIDIA-, AMD- und Intel-Grafikkarten, und laut Entwickler werden neuere Radeon-Karten und Ryzen-AI-NPUs mit Einschränkungen unterstützt.** Das README nennt als Minimum eine Vulkan-fähige GPU, als empfohlen eine NVIDIA-RTX- oder aktuelle AMD-Radeon-Karte, 8 GB Videospeicher für kleinere Bildmodelle, 16 GB oder mehr für Video und größere Modelle sowie 20 GB freien Speicherplatz für einige Modelle (empfohlen sind 100 GB oder mehr)."
        ],
        "items": [
          "NVIDIA: CUDA 13 (Treiber 580.65 oder neuer), CUDA 12 oder Vulkan; der Entwickler nennt CUDA die schnellste Option auf RTX-Karten.",
          "AMD: ROCm auf neueren Radeon-Karten für Bilder, Video und Sprachmodelle, Vulkan für alles andere; laut Website hängt die Unterstützung von GPU und Treiber ab, und Audiomodelle nutzen auf AMD Vulkan.",
          "Intel: Vulkan auf Arc und anderer Vulkan-fähiger Grafik, abhängig vom Vulkan-Treiber.",
          "Ryzen-AI-NPU: Chat und Transkription seit Version 4.3.0 sowie Bild-, Musik- und Videogenerierung seit 4.4.0, auf PCs mit XDNA-2-NPU und Treiber 32.0.203.311 oder neuer. Laut Entwickler wurde die Bild-, Musik- und Videogenerierung bisher nur auf dem Ryzen AI Max+ 395 getestet, und die älteren NPUs der Serien Ryzen 7040 und 8040 werden nicht unterstützt.",
          "NPU-Speicher: Die NPU nutzt den normalen Arbeitsspeicher; Bild- und Videomodelle brauchen laut Entwickler am meisten, 8 bis 44 GB.",
          "Tatsächliche Kompatibilität und Tempo hängen laut Entwickler von GPU-Modell, Treiber und Backend ab."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Welche lokalen Modelle Amuse ausführt",
        "columns": [
          "Studio",
          "Modellfamilien (Herstellerliste)"
        ],
        "rows": [
          {
            "Studio": "Bilder",
            "Modellfamilien (Herstellerliste)": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "Studio": "Video",
            "Modellfamilien (Herstellerliste)": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "Studio": "Musik",
            "Modellfamilien (Herstellerliste)": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "Studio": "Sprache und Transkription",
            "Modellfamilien (Herstellerliste)": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "Studio": "Chat und Bildverstehen",
            "Modellfamilien (Herstellerliste)": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "Modelle werden in der App von Hugging Face geladen; eigene GGUF- oder Safetensors-Dateien und ein ComfyUI-Modellordner lassen sich ebenfalls nutzen. Jedes Modell hat eine eigene Lizenz."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis und Lizenzen",
        "content": [
          "**Amuse ist laut Entwickler kostenlos, ohne Konto, Guthaben oder Abonnement.** Für die App selbst gelten zwei Lizenzen: Der Quellcode steht unter Apache 2.0, und kompilierte Versionen werden unter der Amuse 2.0 License verteilt, weil sie Software Dritter mit eigenen Bedingungen bündeln (README und FAQ des Entwicklers).",
          "Die Amuse 2.0 License, deren Copyright-Zeile TensorStack Limited nennt, erlaubt die private, berufliche und geschäftliche Nutzung, auch die interne Nutzung in einer Organisation. Ohne schriftliche Erlaubnis erlaubt sie nicht, Amuse weiterzugeben, weiterzuverkaufen oder zu bündeln, es als Teil eines kostenpflichtigen Produkts oder gehosteten Dienstes anzubieten oder Amuse selbst in der Werbung darzustellen; für diese Fälle verweist der Entwickler auf kommerzielle Lizenzen. Lesen Sie die Lizenzdatei, statt sich auf diese Zusammenfassung zu verlassen.",
          "Zu erzeugten Inhalten sagt die Lizenz, dass das, was Sie mit Amuse erstellen, Ihnen zur Nutzung für jeden rechtmäßigen Zweck gehört, auch für kommerzielle Zwecke wie bezahlte Werbung, dass die KI-Modelle in Amuse aber eigene Lizenzen haben, von denen einige die kommerzielle Nutzung einschränken, und dass Sie für die Einhaltung der Lizenz jedes Modells verantwortlich sind. Außerdem übernimmt der Entwickler nach eigener Angabe keine Garantie für Originalität, Qualität oder Rechtmäßigkeit erzeugter Ergebnisse, und Sie allein sind dafür verantwortlich zu prüfen, ob Inhalte geltendem Recht entsprechen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und offene Fragen",
        "content": [
          "**Der Entwickler sagt, Amuse führe jedes Modell auf Ihrer eigenen Hardware aus, und Prompts, Bilder, Aufnahmen und Dokumente blieben auf Ihrem PC, ohne dass etwas hochgeladen, gezählt oder auf dem Server eines anderen gespeichert wird.** Laut Website braucht es das Internet nur zum Herunterladen von Modellen, Backends und Updates und für optionale Online-Werkzeuge wie die Websuche. Das Projekt veröffentlicht keine eigene Datenschutzerklärung; es handelt sich also um Aussagen des Entwicklers. Was Sie abwägen sollten:"
        ],
        "items": [
          "Update-Prüfung: Laut Dokumentation kann Amuse beim Start bei GitHub nach einer neuen Version suchen, und eine Einstellung schaltet das ab.",
          "Online-Werkzeuge: Laut Dokumentation senden Werkzeuge wie Websuche, Wetter oder Nachrichten einen Teil Ihrer Frage an einen Online-Dienst und fragen vorher nach, sofern Sie externe Werkzeuge nicht in den Einstellungen erlauben.",
          "Die Modelle kommen von Hugging Face und haben jeweils eine eigene Lizenz; prüfen Sie sie, bevor Sie Bilder kommerziell nutzen.",
          "Die Bild-, Musik- und Videogenerierung auf der NPU wurde laut Entwickler auf einem Chip (Ryzen AI Max+ 395) getestet, und die Website nennt kein Unternehmen und keine Person hinter dem Projekt."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Erstes Bild: FLUX.2 Klein 4B in Text to Image laden und Motiv, Umgebung, Licht und Stil beschreiben.",
          "NPU nutzen: Wählen Sie auf einem unterstützten Ryzen-AI-PC die NPU unter **Device**; dann erscheinen nur NPU-Modelle (als erstes Chatmodell schlägt der Entwickler Qwen 3.5 4B vor).",
          "Foto bearbeiten: In Inpaint ein Objekt anklicken und ersetzen oder entfernen.",
          "Sprache aus Dateien oder live vom Mikrofon im Audio-Studio transkribieren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler und bekannte Probleme",
        "items": [
          "ROCm für jedes Modell auf AMD nutzen: Laut Release-Notes zu 4.4.0 scheitern Qwen 4 und Inkling 2 Mini (Llama.cpp) sowie Krea2 Raw und Iris (Stable Diffusion.cpp) unter ROCm. Nehmen Sie dafür Vulkan.",
          "Ein Modell laden, das größer als der Videospeicher ist: Laut Entwickler läuft es dann sehr langsam. Wählen Sie eine niedrigere Qualität wie Q4_0 oder ein kleineres Modell.",
          "CUDA-Backend lädt nicht: NVIDIA-Treiber aktualisieren (CUDA 13 braucht 580.65 oder neuer) oder Vulkan installieren.",
          "Backend-Installation scheitert unter Windows 11: Amuse als Administrator starten und unter **Home → Manage Environments** erneut installieren.",
          "Video oder Audio wird nicht abgespielt: unter den optionalen Features Windows Media Player Legacy hinzufügen.",
          "NPU-Optionen auf Ryzen 7040 oder 8040 suchen: Diese älteren NPUs werden laut Entwickler nicht unterstützt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse im Vergleich mit Alternativen",
        "content": [
          "Diese Bild-Werkzeuge aus dem Verzeichnis bieten sich auf einem Windows-PC als Vergleich an. Amuse bündelt mehrere Studios in einem Installationsprogramm und nennt keinen Node-Editor; die anderen unterscheiden sich im Arbeitsstil."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preismodell und Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "Amuse",
            "Plattformen": "Windows",
            "Preismodell und Lizenz": "Gratis, Apache-2.0-Quellcode",
            "Wichtigster Unterschied": "Bild, Video, Audio und Text in einer App"
          },
          {
            "App": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preismodell und Lizenz": "Gratis, GPL-3.0",
            "Wichtigster Unterschied": "Knoten-Editor; mehr Einrichtung"
          },
          {
            "App": "[InvokeAI](/de/power-local-llm/invokeai-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis selbst gehostet, Apache 2.0",
            "Wichtigster Unterschied": "Einheitliche Leinwand mit Ebenen"
          },
          {
            "App": "[Easy Diffusion](/de/power-local-llm/easy-diffusion-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis, eigene Lizenz",
            "Wichtigster Unterschied": "Ein-Klick-Installer für Stable Diffusion"
          },
          {
            "App": "[StableSwarmUI](/de/power-local-llm/stableswarmui-review)",
            "Plattformen": "Windows, Linux",
            "Preismodell und Lizenz": "Gratis, MIT",
            "Wichtigster Unterschied": "Web-Oberfläche auf ComfyUI, Multi-GPU"
          }
        ],
        "note": "Funktionen und Preise anderer Anbieter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Wer steckt hinter Amuse?",
            "a": "Die Amuse-Website nennt weder ein Unternehmen noch eine Person. Das GitHub-Projekt liegt unter dem Benutzerkonto saddam213, die Lizenzdatei der kompilierten Versionen nennt TensorStack Limited als Inhaber der Urheberrechte und neuseeländisches Recht, und die TensorStack-Website nennt Amuse ihre Referenz-App."
          },
          {
            "q": "Kann Amuse NPU und Grafikkarte gleichzeitig nutzen?",
            "a": "Ja, laut Entwickler: Die NPU nutzt den normalen Arbeitsspeicher, sodass Sie auf der NPU chatten können, während auf der Grafikkarte ein Bild entsteht, oder umgekehrt."
          },
          {
            "q": "Läuft Amuse auf AMD-Grafikkarten?",
            "a": "Laut Entwickler ja: Neuere Radeon-Karten nutzen ROCm für Bilder, Video und Sprachmodelle, und Vulkan deckt andere AMD-Karten ab, wobei die Unterstützung von GPU und Treiber abhängt. Ryzen-AI-PCs mit XDNA-2-NPU können außerdem Chat, Transkription und seit Version 4.4.0 Bild-, Musik- und Videomodelle auf der NPU ausführen."
          },
          {
            "q": "Ist Amuse kostenlos, und darf ich die Bilder kommerziell nutzen?",
            "a": "Laut Entwickler ist Amuse kostenlos. Die Lizenz sagt, erstellte Inhalte gehörten Ihnen für jeden rechtmäßigen Zweck, auch kommerziell, aber jedes Modell hat eine eigene Lizenz, und einige schränken die kommerzielle Nutzung ein; prüfen Sie also das verwendete Modell."
          },
          {
            "q": "Funktioniert Amuse auf Mac oder Linux?",
            "a": "Nein. Der Entwickler gibt an, dass es derzeit keine Version für macOS oder Linux gibt; es ist eine native Windows-Anwendung."
          },
          {
            "q": "Sendet Amuse meine Prompts irgendwohin?",
            "a": "Der Entwickler sagt, die Erzeugung laufe vollständig auf Ihrem PC, und Prompts, Bilder, Aufnahmen und Dokumente blieben dort. Modelle, Backends und Updates werden heruntergeladen, und optionale Online-Werkzeuge wie die Websuche senden einen Teil einer Frage an einen Online-Dienst und fragen vorher nach."
          },
          {
            "q": "Wie viel Videospeicher braucht Amuse?",
            "a": "Der Entwickler nennt 8 GB für kleinere Bildmodelle und empfiehlt 16 GB oder mehr für Video und größere Modelle; niedrigere Qualitätsstufen (Q4, Q8) und die Speichermodi helfen, größere Modelle auf kleineren Karten unterzubringen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Amuse wirkt wie eine vernünftige kostenlose Option zum Ausprobieren, wenn Sie Windows 10 oder 11 auf einem PC mit NVIDIA-, AMD- oder Intel-Grafikkarte ab 8 GB oder einen Ryzen-AI-PC nutzen und Bild-, Video-, Musik-, Sprach- und Chat-Werkzeuge in einem Installationsprogramm ohne Konto wünschen.",
          "Die Vorbehalte: nur Windows, für Video werden 16 GB oder mehr Videospeicher empfohlen, die Bilderzeugung auf der NPU wurde vom Entwickler auf einem Chip getestet, die Website nennt kein Unternehmen, und die Aussagen zu Tempo und Datenschutz stammen vom Entwickler. Lesen Sie vor kommerzieller Nutzung die Lizenz jedes Modells; wenn Sie einen Node-Editor oder ein anderes Betriebssystem brauchen, vergleichen Sie die Alternativen oben."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Amuse-Website](https://amuse-ai.com) — Funktionen, Hardware, FAQ, Aussage zur lokalen Verarbeitung.",
          "[Amuse auf GitHub](https://github.com/saddam213/AmuseAI) — Quellcode, README, Systemanforderungen, Apache-2.0-Lizenz.",
          "[Amuse Releases](https://github.com/saddam213/AmuseAI/releases) — Version 4.4.0 vom 19. Dezember 2026 und Release-Notes.",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — Lizenz der kompilierten Versionen, erzeugte Inhalte, anwendbares Recht.",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — NPU-Voraussetzungen und getestete Hardware.",
          "[TensorStack](https://www.tensorstack.ai/) — das SDK, auf dem Amuse aufbaut und das Amuse als Referenz-App führt.",
          "[Amuse-Dokumentation: Installation](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Amuse-Dokumentation: erster Start](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Amuse-Dokumentation: erstes Bild](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[ComfyUI Rezension](/de/power-local-llm/comfyui-review) — die knotenbasierte Alternative für Windows, Mac und Linux.",
          "[InvokeAI Rezension](/de/power-local-llm/invokeai-review) — ein Bildstudio mit Leinwand für Windows, Mac und Linux.",
          "[Easy Diffusion Rezension](/de/power-local-llm/easy-diffusion-review) — ein Ein-Klick-Installer für Stable Diffusion mit Browser-Oberfläche.",
          "[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-fr.webp",
    "title": "Amuse AI Review : images et vidéo sur NPU AMD Ryzen AI",
    "seoTitle": "Amuse AI Review : images et vidéo sur NPU AMD Ryzen AI",
    "intro": "Amuse est une application Windows gratuite qui crée images, vidéo, musique, voix et chat avec une IA locale. Son atout, selon le développeur : depuis la version 4.4.0, elle génère images, musique et vidéo sur le NPU d’un PC AMD Ryzen AI et laisse la carte graphique libre.",
    "metaDescription": "Amuse AI Review : studio Windows gratuit qui crée images, musique et vidéo sur le NPU AMD Ryzen AI ou votre GPU. Installation, matériel et pannes.",
    "twitterDescription": "Amuse AI Review : studio local gratuit pour modèles d’image, de musique et de vidéo sur NPU AMD Ryzen AI et cartes NVIDIA, AMD et Intel.",
    "audience": "Les propriétaires d’un PC Windows avec carte graphique NVIDIA, AMD ou Intel, ou d’un PC Ryzen AI, qui veulent un studio local gratuit pour images, vidéo, musique, voix et chat, sans compte ni abonnement.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "test amuse ai",
      "amuse ai téléchargement",
      "amuse ai amd",
      "générateur d’images ia local windows",
      "générateur de vidéo ia gratuit windows",
      "génération d’images npu ryzen ai"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**Amuse crée images, musique et vidéo sur le NPU d’un PC AMD Ryzen AI (XDNA 2) et laisse la carte graphique libre, [selon le développeur](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md).** C’est aussi un studio gratuit pour cartes NVIDIA, AMD et Intel, avec image, vidéo, audio et chat, sans configuration Python. Cette review porte sur la version 4.4.0 du 19 décembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "Amuse AI vaut-il l’essai pour générer images et vidéos en local sous Windows ?",
        "answer": "Oui, si vous avez un PC Ryzen AI ou une carte graphique d’au moins 8 Go de mémoire vidéo. Selon le développeur, l’application est gratuite, installe ses backends sans Python et exécute depuis la 4.4.0 des modèles d’image, de musique et de vidéo sur NPU Ryzen AI.",
        "bullets": [
          "Vérifiez d’abord le matériel : Windows 10 (1809+) ou 11, un GPU compatible Vulkan, 8 Go de mémoire vidéo pour les petits modèles d’image, 16 Go ou plus pour la vidéo.",
          "Image et vidéo sur NPU exigent un processeur XDNA 2 et le pilote 32.0.203.311 ou plus récent ; le développeur les a testées sur le Ryzen AI Max+ 395.",
          "Téléchargez depuis la page officielle des releases GitHub et lisez la licence de chaque modèle avant tout usage commercial."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Amuse",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que c’est",
        "anchor": "what-is-amuse"
      },
      {
        "label": "Installer Amuse",
        "anchor": "setup"
      },
      {
        "label": "Matériel et prise en charge d’AMD",
        "anchor": "hardware"
      },
      {
        "label": "Les modèles locaux exécutés par Amuse",
        "anchor": "local-models"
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
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes et problèmes connus",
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
            "text": "Amuse est une application Windows gratuite qui génère images, vidéo, musique, voix et texte avec des modèles ouverts sur votre propre carte graphique ou NPU Ryzen AI, selon son développeur."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un programme Windows, téléchargez les modèles d’IA voulus, et, selon le développeur, c’est votre propre PC qui crée les images et les clips, au lieu d’un service cloud."
          }
        ],
        "items": [
          "Atout : images, musique et vidéo sur NPU AMD Ryzen AI, selon le développeur (testé à ce jour sur le Ryzen AI Max+ 395).",
          "Prix : gratuit, selon le développeur. Le code source est sous Apache 2.0 ; les versions compilées relèvent de l’Amuse 2.0 License, et chaque modèle téléchargé a sa propre licence.",
          "Prérequis selon le développeur : Windows 10 (1809 ou plus récent) ou Windows 11, 64 bits ; 8 Go de mémoire vidéo pour les petits modèles d’image et 16 Go ou plus recommandés pour la vidéo ; l’installateur fait environ 400 Mo et quelques modèles demandent environ 20 Go d’espace disque libre.",
          "Matériel selon le développeur : NVIDIA (CUDA ou Vulkan), AMD (ROCm sur les cartes Radeon récentes, sinon Vulkan) et Intel (Vulkan) ; depuis la version 4.4.0 aussi des modèles d’image, de musique et de vidéo sur NPU Ryzen AI, testés par le développeur sur une seule puce.",
          "Studios : image (texte, image, retouche, inpaint, outpaint), vidéo, audio (musique, voix, clonage de voix, transcription) et chat texte avec outils, avec des familles de modèles comme FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion et ACE-Step.",
          "Développeur : le site ne nomme aucune entreprise ; le projet GitHub appartient au compte utilisateur saddam213, et le fichier de licence nomme TensorStack Limited comme titulaire des droits d’auteur, sous droit néo-zélandais.",
          "Windows uniquement : selon le développeur, il n’existe pas de version pour macOS ni Linux. GitHub liste cinq versions entre le 27 novembre et le 19 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Amuse. Cette review s’appuie sur le site, la documentation et les releases du développeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Amuse",
        "content": [
          "**C’est un téléchargement gratuit pour Windows ; selon le développeur, il n’existe pas de version pour macOS ni Linux.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "Élément": "Téléchargement (versions GitHub)",
            "Lien": "[Versions d’Amuse](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation d’Amuse](https://www.amuse-ai.com/docs)"
          },
          {
            "Élément": "Licence des versions compilées",
            "Lien": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "Prérequis : Windows 10 (1809 ou plus récent) ou Windows 11, 64 bits, et un GPU compatible Vulkan ; l’installateur fait environ 400 Mo selon le site. Au premier lancement, la fenêtre de configuration installe les backends adaptés à votre matériel ; sous Windows 11, selon le développeur, une installation de backend qui échoue peut demander de lancer l’application en administrateur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Amuse"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Amuse": "4.4.0"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Amuse": "19 décembre 2026 (version GitHub)"
          },
          {
            "Attribut": "Licence du code source",
            "Amuse": "Apache 2.0"
          },
          {
            "Attribut": "Licence des versions compilées",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "Attribut": "Système d’exploitation",
            "Amuse": "Windows 10 (1809+) et 11"
          },
          {
            "Attribut": "Où il s’exécute",
            "Amuse": "Sur votre PC : GPU ou NPU Ryzen AI, selon le développeur"
          },
          {
            "Attribut": "Fonctionne hors ligne",
            "Amuse": "Oui, après les téléchargements, selon le développeur"
          },
          {
            "Attribut": "Inpainting",
            "Amuse": "Oui, inpaint et outpaint"
          },
          {
            "Attribut": "Génération de vidéo",
            "Amuse": "Oui"
          },
          {
            "Attribut": "Serveur d’API local",
            "Amuse": "Non indiqué"
          },
          {
            "Attribut": "Mémoire vidéo (développeur)",
            "Amuse": "Dès 8 Go ; vidéo 16 Go+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "Ce qu’est Amuse",
        "content": [
          "**C’est un studio de bureau Windows qui réunit génération d’images, de vidéo, d’audio et de texte avec les outils d’édition pour finir le travail.** Selon le développeur, il exécute des modèles ouverts sur des backends natifs (stable-diffusion.cpp, llama.cpp, audio.cpp, ONNX Runtime et, pour le NPU, FastFlowLM) qu’il télécharge pour votre matériel au premier lancement, sans environnement Python à installer.",
          "Le studio d’images couvre texte vers image, image vers image, retouche par instructions en langage courant, inpaint, outpaint, dessin vers image, agrandissement et extraction de profondeur, de contours ou de pose, avec prise en charge de LoRA et ControlNet. Le studio vidéo couvre texte, image et vidéo vers vidéo, image vers image, agrandissement, interpolation d’images et un éditeur à timeline. Le studio audio crée de la musique, de la voix et des effets sonores, clone des voix et transcrit la parole. Le studio texte discute avec des modèles de langage qui peuvent lire des documents et des images et appeler des outils comme la recherche web, une calculatrice ou des serveurs MCP.",
          "Le développeur cite des familles de modèles comme FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion, HunyuanVideo, LTX, ACE-Step, Stable Audio, Qwen et Gemma. Ils se téléchargent depuis Hugging Face au niveau de qualité choisi (Q4, Q8 ou pleine précision), et vous pouvez ajouter vos propres fichiers Safetensors, GGUF ou ONNX ou réutiliser les modèles d’un dossier ComfyUI. L’interface existe en neuf langues, dont le français.",
          "Le site ne nomme ni entreprise ni personne et cite TensorStack comme fondation. Le projet GitHub appartient au compte utilisateur saddam213, le fichier de licence des versions compilées nomme TensorStack Limited comme titulaire des droits d’auteur et le droit néo-zélandais comme droit applicable, et le site de TensorStack présente Amuse comme son application de référence.",
          "GitHub liste cinq versions entre le 27 novembre et le 19 décembre 2026, de la 4.0.0 à la 4.4.0. Selon les notes de version, la 4.4.0 a ajouté la génération d’images, de musique et de vidéo sur NPU Ryzen AI et amélioré Inpaint, Outpaint et Image Edit."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Amuse",
        "numberedItems": [
          "Ouvrez la [dernière release](https://github.com/saddam213/AmuseAI/releases/latest) et téléchargez l’installateur Amuse dans Assets.",
          "Lancez l’installateur puis ouvrez Amuse depuis le menu Démarrer.",
          "Acceptez l’avertissement et choisissez un dossier de modèles sur un disque avec beaucoup de place (un SSD rapide de préférence).",
          "Gardez **Quick Install** (CUDA pour NVIDIA, Vulkan pour AMD et Intel) ou ouvrez **Custom** pour choisir ROCm sur une Radeon récente, puis cliquez sur **Install**.",
          "Ouvrez **Models**, cherchez FLUX.2 Klein 4B et téléchargez-le (environ 10 Go en Q8_0 et 9 Go en Q4_0, selon le développeur).",
          "Dans **Image**, choisissez Text to Image, le périphérique et le modèle, cliquez sur **Load**, saisissez un prompt et générez."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Matériel et prise en charge d’AMD",
        "content": [
          "**Amuse fonctionne sur les cartes graphiques NVIDIA, AMD et Intel, et selon le développeur les cartes Radeon récentes et les NPU Ryzen AI sont prises en charge, avec des limites.** Le README indique comme minimum un GPU compatible Vulkan, comme recommandé une carte NVIDIA RTX ou une Radeon AMD récente, 8 Go de mémoire vidéo pour les petits modèles d’image, 16 Go ou plus pour la vidéo et les gros modèles, et 20 Go d’espace disque libre pour quelques modèles (100 Go ou plus recommandés)."
        ],
        "items": [
          "NVIDIA : CUDA 13 (pilote 580.65 ou plus récent), CUDA 12 ou Vulkan ; le développeur présente CUDA comme l’option la plus rapide sur les cartes RTX.",
          "AMD : ROCm sur les cartes Radeon récentes pour les images, la vidéo et les modèles de langage, Vulkan pour le reste ; selon le site, la prise en charge varie selon le GPU et le pilote, et les modèles audio utilisent Vulkan sur AMD.",
          "Intel : Vulkan sur Arc et les autres cartes compatibles Vulkan, selon le pilote Vulkan.",
          "NPU Ryzen AI : chat et transcription depuis la version 4.3.0, et génération d’images, de musique et de vidéo depuis la 4.4.0, sur les PC dotés d’un NPU XDNA 2 et du pilote 32.0.203.311 ou plus récent. Selon le développeur, la génération d’images, de musique et de vidéo n’a été testée que sur le Ryzen AI Max+ 395, et les NPU plus anciens des séries Ryzen 7040 et 8040 ne sont pas pris en charge.",
          "Mémoire sur NPU : le NPU utilise la RAM du PC ; selon le développeur, les modèles d’image et de vidéo sont les plus gourmands, de 8 à 44 Go.",
          "La compatibilité et la vitesse réelles dépendent du modèle de GPU, du pilote et du backend, selon le développeur."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Les modèles locaux exécutés par Amuse",
        "columns": [
          "Studio",
          "Familles (liste éditeur)"
        ],
        "rows": [
          {
            "Studio": "Images",
            "Familles (liste éditeur)": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "Studio": "Vidéo",
            "Familles (liste éditeur)": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "Studio": "Musique",
            "Familles (liste éditeur)": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "Studio": "Voix et transcription",
            "Familles (liste éditeur)": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "Studio": "Chat et vision",
            "Familles (liste éditeur)": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "Les modèles se téléchargent depuis Hugging Face dans l’application ; vous pouvez aussi utiliser vos fichiers GGUF ou Safetensors ou un dossier de modèles ComfyUI. Chaque modèle a sa licence."
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licences",
        "content": [
          "**Amuse est gratuit, sans compte, crédits ni abonnement, selon le développeur.** Deux licences s’appliquent à l’application elle-même : le code source est sous Apache 2.0, et les versions compilées sont distribuées sous l’Amuse 2.0 License parce qu’elles intègrent des logiciels tiers aux conditions propres (README et FAQ du développeur).",
          "L’Amuse 2.0 License, dont la ligne de copyright nomme TensorStack Limited, autorise l’usage personnel, professionnel et commercial, y compris l’usage interne dans une organisation. Sans autorisation écrite, elle n’autorise pas à redistribuer, revendre ou intégrer Amuse, à l’offrir dans un produit payant ou un service hébergé, ni à présenter Amuse lui-même dans de la publicité ; pour ces cas, le développeur renvoie à des licences commerciales. Lisez le fichier de licence plutôt que de vous fier à ce résumé.",
          "Pour les contenus générés, la licence indique que ce que vous créez avec Amuse vous appartient pour tout usage licite, y compris commercial comme la publicité payante, mais que les modèles d’IA intégrés à Amuse ont leurs propres licences, dont certaines limitent l’usage commercial, et que vous devez respecter la licence de chaque modèle. Elle indique aussi que le développeur ne garantit ni l’originalité, ni la qualité, ni la licéité des résultats générés et que vous êtes seul responsable de vérifier que les contenus respectent les lois applicables."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et questions ouvertes",
        "content": [
          "**Le développeur dit qu’Amuse exécute chaque modèle sur votre propre matériel et que les requêtes, images, enregistrements et documents restent sur votre PC, sans rien téléverser, mesurer ni stocker sur le serveur d’un tiers.** Selon le site, Internet n’est nécessaire que pour télécharger modèles, backends et mises à jour et pour des outils en ligne facultatifs comme la recherche web. Le projet ne publie pas de politique de confidentialité distincte ; ce sont donc des déclarations du développeur. Ce qu’il faut peser :"
        ],
        "items": [
          "Vérification des mises à jour : selon la documentation, Amuse peut consulter GitHub au démarrage pour détecter une nouvelle version, et un réglage permet de le désactiver.",
          "Outils en ligne : selon la documentation, des outils comme la recherche web, la météo ou les actualités envoient une partie de votre question à un service en ligne et demandent confirmation avant, sauf si vous autorisez les outils externes dans les réglages.",
          "Les modèles viennent de Hugging Face et chacun a sa propre licence ; vérifiez-la avant d’utiliser des images à des fins commerciales.",
          "La génération d’images, de musique et de vidéo sur NPU a été testée sur une seule puce (Ryzen AI Max+ 395) selon le développeur, et le site ne nomme aucune entreprise ni personne derrière le projet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Première image : chargez FLUX.2 Klein 4B dans Text to Image et décrivez sujet, décor, lumière et style.",
          "Utiliser le NPU : sur un PC Ryzen AI compatible, choisissez le NPU sous **Device** ; seuls les modèles NPU s’affichent (le développeur suggère Qwen 3.5 4B pour débuter en chat).",
          "Retoucher une photo : dans Inpaint, cliquez sur un objet pour le remplacer ou le retirer.",
          "Transcrire la voix depuis un fichier ou en direct au micro dans le studio audio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes et problèmes connus",
        "items": [
          "Utiliser ROCm pour tous les modèles sur AMD : les notes de la 4.4.0 indiquent que Qwen 4 et Inkling 2 Mini (Llama.cpp) ainsi que Krea2 Raw et Iris (Stable Diffusion.cpp) échouent sous ROCm. Passez à Vulkan.",
          "Charger un modèle plus grand que la mémoire vidéo : selon le développeur, il devient très lent. Choisissez une qualité inférieure comme Q4_0 ou un modèle plus petit.",
          "Le backend CUDA ne se charge pas : mettez à jour le pilote NVIDIA (CUDA 13 exige 580.65 ou plus) ou installez Vulkan.",
          "L’installation d’un backend échoue sous Windows 11 : lancez Amuse en administrateur et réinstallez depuis **Home → Manage Environments**.",
          "Vidéo ou audio muets à la lecture : ajoutez Windows Media Player Legacy dans les fonctionnalités facultatives.",
          "Chercher les options NPU sur un Ryzen 7040 ou 8040 : selon le développeur, ces anciens NPU ne sont pas pris en charge."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse face aux alternatives",
        "content": [
          "Ces outils d’image du répertoire sont la comparaison naturelle sur un PC Windows. Amuse réunit plusieurs studios dans un seul installateur et n’indique pas d’éditeur de nœuds ; les autres se distinguent par leur style de travail."
        ],
        "columns": [
          "App",
          "Plateformes",
          "Modèle de prix et licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "Amuse",
            "Plateformes": "Windows",
            "Modèle de prix et licence": "Gratuit, source Apache 2.0",
            "Différence principale": "Image, vidéo, audio et texte dans une app"
          },
          {
            "App": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Modèle de prix et licence": "Gratuit, GPL-3.0",
            "Différence principale": "Éditeur de nœuds ; plus de configuration"
          },
          {
            "App": "[InvokeAI](/fr/power-local-llm/invokeai-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit auto-hébergé, Apache 2.0",
            "Différence principale": "Canevas unifié avec calques"
          },
          {
            "App": "[Easy Diffusion](/fr/power-local-llm/easy-diffusion-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit, licence personnalisée",
            "Différence principale": "Installateur Stable Diffusion en un clic"
          },
          {
            "App": "[StableSwarmUI](/fr/power-local-llm/stableswarmui-review)",
            "Plateformes": "Windows, Linux",
            "Modèle de prix et licence": "Gratuit, MIT",
            "Différence principale": "Interface web sur ComfyUI, multi-GPU"
          }
        ],
        "note": "Les fonctions et les prix des outils tiers changent ; vérifiez chaque projet avant de décider."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qui est derrière Amuse ?",
            "a": "Le site d’Amuse ne nomme ni entreprise ni personne. Le projet GitHub appartient au compte utilisateur saddam213, le fichier de licence des versions compilées nomme TensorStack Limited comme titulaire des droits d’auteur et le droit néo-zélandais, et le site de TensorStack appelle Amuse son application de référence."
          },
          {
            "q": "Amuse peut-il utiliser le NPU et la carte graphique en même temps ?",
            "a": "Oui, selon le développeur : le NPU utilise la mémoire normale du PC, vous pouvez donc discuter sur le NPU pendant qu’une image se génère sur la carte graphique, ou l’inverse."
          },
          {
            "q": "Amuse fonctionne-t-il sur les cartes graphiques AMD ?",
            "a": "Selon le développeur, oui : les cartes Radeon récentes utilisent ROCm pour les images, la vidéo et les modèles de langage, et Vulkan couvre les autres cartes AMD, la prise en charge variant selon le GPU et le pilote. Les PC Ryzen AI dotés d’un NPU XDNA 2 peuvent aussi exécuter chat, transcription et, depuis la version 4.4.0, des modèles d’image, de musique et de vidéo sur le NPU."
          },
          {
            "q": "Amuse est-il gratuit, et puis-je utiliser les images à des fins commerciales ?",
            "a": "Selon le développeur, Amuse est gratuit. La licence indique que les contenus créés vous appartiennent pour tout usage licite, y compris commercial, mais chaque modèle a sa propre licence et certaines limitent l’usage commercial ; vérifiez donc le modèle utilisé."
          },
          {
            "q": "Amuse fonctionne-t-il sur Mac ou Linux ?",
            "a": "Non. Le développeur indique qu’il n’existe pour l’instant pas de version pour macOS ni Linux ; c’est une application Windows native."
          },
          {
            "q": "Amuse envoie-t-il mes requêtes quelque part ?",
            "a": "Le développeur dit que la génération s’exécute entièrement sur votre PC et que requêtes, images, enregistrements et documents y restent. Modèles, backends et mises à jour sont téléchargés, et des outils en ligne facultatifs comme la recherche web envoient une partie d’une question à un service en ligne en demandant d’abord."
          },
          {
            "q": "De combien de mémoire vidéo Amuse a-t-il besoin ?",
            "a": "Le développeur indique 8 Go pour les petits modèles d’image et recommande 16 Go ou plus pour la vidéo et les gros modèles ; des niveaux de qualité plus bas (Q4, Q8) et les modes mémoire aident les gros modèles à tenir sur de plus petites cartes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Amuse semble une option gratuite raisonnable à essayer si vous utilisez Windows 10 ou 11 sur un PC avec carte graphique NVIDIA, AMD ou Intel de 8 Go ou plus, ou sur un PC Ryzen AI, et voulez des outils d’image, de vidéo, de musique, de voix et de chat dans un seul installateur, sans compte.",
          "Les réserves : Windows uniquement, 16 Go ou plus de mémoire vidéo recommandés pour la vidéo, génération d’images sur NPU testée par le développeur sur une seule puce, aucune entreprise nommée sur le site, et des déclarations sur la vitesse et la confidentialité qui viennent du développeur. Lisez la licence de chaque modèle avant tout usage commercial ; si vous avez besoin d’un éditeur de nœuds ou d’un autre système d’exploitation, comparez les alternatives ci-dessus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Amuse](https://amuse-ai.com) — fonctions, matériel, FAQ, déclaration sur le traitement local.",
          "[Amuse sur GitHub](https://github.com/saddam213/AmuseAI) — code source, README, configuration requise, licence Apache 2.0.",
          "[Versions d’Amuse](https://github.com/saddam213/AmuseAI/releases) — version 4.4.0 du 19 décembre 2026 et notes de version.",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — licence des versions compilées, contenus générés, droit applicable.",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — prérequis du NPU et matériel testé.",
          "[TensorStack](https://www.tensorstack.ai/) — le SDK sur lequel repose Amuse, qui présente Amuse comme son application de référence.",
          "[Documentation Amuse : installation](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Documentation Amuse : premier lancement](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Documentation Amuse : première image](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de ComfyUI](/fr/power-local-llm/comfyui-review) — l’alternative à nœuds sous Windows, Mac et Linux.",
          "[Test d’InvokeAI](/fr/power-local-llm/invokeai-review) — un studio d’images à canevas pour Windows, Mac et Linux.",
          "[Test d’Easy Diffusion](/fr/power-local-llm/easy-diffusion-review) — un installateur Stable Diffusion en un clic avec interface dans le navigateur.",
          "[Le répertoire complet des logiciels de LLM locaux](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-ja.webp",
    "title": "Amuse AI レビュー：Ryzen AI NPUで画像・動画",
    "seoTitle": "Amuse AI レビュー：Ryzen AI NPUで画像・動画",
    "intro": "Amuseは画像・動画・音楽・音声・チャットをローカルAIで扱える無料のWindowsアプリです。開発元によると、特長はバージョン4.4.0からAMD Ryzen AI PCのNPUで画像・音楽・動画を生成でき、グラフィックスカードを空けておけることです。",
    "metaDescription": "Amuse AI レビュー：AMD Ryzen AIのNPUやGPUで画像・音楽・動画を作れる無料Windowsアプリ。導入手順、必要な環境、よくあるつまずきと対処を紹介します。",
    "twitterDescription": "Amuse AI レビュー：Ryzen AI NPUやNVIDIA・AMD・Intel GPUで画像・音楽・動画モデルを動かせる無料のローカルスタジオ。",
    "audience": "NVIDIA・AMD・Intel製グラフィックスカードを搭載したWindows PCやRyzen AI PCをお使いで、アカウントやサブスクリプションなしに、画像・動画・音楽・音声・チャットを1つにまとめた無料のローカルスタジオを探している方。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "amuse ai レビュー",
      "amuse ai ダウンロード",
      "amuse ai amd",
      "ローカル ai 画像生成 windows",
      "無料 ai 動画生成 windows",
      "ryzen ai npu 画像生成"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**AmuseはAMD Ryzen AI PC（XDNA 2）のNPUで画像・音楽・動画を生成でき、グラフィックスカードを空けておけます（[開発元の説明](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md)）。** NVIDIA・AMD・Intel製GPUでも使える無料スタジオで、画像・動画・音声・チャットの各機能があり、Pythonの環境構築は不要です。このレビューは2026年12月19日公開のバージョン4.4.0を対象とします。",
    "quickAnswerTop": {
      "ja": {
        "question": "WindowsでローカルAIの画像・動画生成をするなら、Amuse AIは試す価値がありますか？",
        "answer": "はい。Ryzen AI PCか、ビデオメモリ8GB以上のグラフィックスカードがあれば試す価値があります。開発元によると無料で、Pythonなしでバックエンドを導入し、4.4.0からはRyzen AI NPUで画像・音楽・動画モデルも動きます。",
        "bullets": [
          "まず環境を確認：Windows 10（1809以降）または11、Vulkan対応GPU、小型の画像モデルはVRAM 8GB、動画は16GB以上。",
          "NPUでの画像・動画にはXDNA 2プロセッサとドライバー32.0.203.311以降が必要です。開発元はRyzen AI Max+ 395でテストしています。",
          "公式のGitHubリリースページから入手し、商用利用の前に各モデルのライセンスを確認してください。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Amuseの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Amuseとは",
        "anchor": "what-is-amuse"
      },
      {
        "label": "Amuseの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェアとAMD対応",
        "anchor": "hardware"
      },
      {
        "label": "Amuseで動かせるローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "価格とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "プライバシーと未確認の点",
        "anchor": "privacy"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずきと既知の問題",
        "anchor": "common-mistakes"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "Amuseは、開発元によると、手元のグラフィックスカードやRyzen AI NPU上でオープンなモデルを使い、画像・動画・音楽・音声・テキストを生成する無料のWindowsアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "Windows用のプログラムを1つインストールして必要なAIモデルをダウンロードすると、開発元の説明では、クラウドサービスではなく、お使いのPC自身が画像やクリップを作ります。"
          }
        ],
        "items": [
          "特長：開発元によると、AMD Ryzen AIのNPUで画像・音楽・動画を生成できます（現時点のテストはRyzen AI Max+ 395）。",
          "価格：無料（開発元の説明）。ソースコードはApache 2.0で、コンパイル済みリリースにはAmuse 2.0 Licenseが適用され、ダウンロードする各モデルには個別のライセンスがあります。",
          "開発元によると必要な環境：Windows 10（1809以降）またはWindows 11（64ビット）。小さめの画像モデルにはビデオメモリ8GB、動画には16GB以上を推奨。インストーラーは約400MBで、いくつかのモデルには約20GBの空き容量が必要です。",
          "開発元によるハードウェア：NVIDIA（CUDAまたはVulkan）、AMD（新しいRadeonはROCm、それ以外はVulkan）、Intel（Vulkan）。バージョン4.4.0からはRyzen AI NPU上の画像・音楽・動画モデルにも対応しますが、開発元のテストは1つのチップのみです。",
          "スタジオ：画像（テキスト、画像、編集、インペイント、アウトペイント）、動画、音声（音楽、音声、ボイスクローン、文字起こし）、ツール付きのテキストチャット。FLUX、Qwen Image、Z-Image、Wan、Stable Diffusion、ACE-Stepなどのモデルファミリーを扱います。",
          "開発元：公式サイトに企業名は記載されていません。GitHubプロジェクトはユーザーアカウントsaddam213の下にあり、ライセンスファイルは著作権者としてTensorStack Limitedを、準拠法としてニュージーランド法を挙げています。",
          "Windowsのみ：開発元によると、macOS版・Linux版はありません。GitHubには2026年11月27日から12月19日までに5件のリリースが並んでいます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはAmuseを実機でテストしていません。このレビューは開発元の公式サイト・ドキュメント・リリースに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Amuseの入手方法",
        "content": [
          "**Windows向けの無料ダウンロードです。開発元によると、macOS版・Linux版はありません。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "項目": "ダウンロード（GitHubリリース）",
            "リンク": "[Amuseのリリース](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Amuseのドキュメント](https://www.amuse-ai.com/docs)"
          },
          {
            "項目": "コンパイル済みリリースのライセンス",
            "リンク": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "必要な環境：Windows 10（1809以降）またはWindows 11（64ビット）、Vulkan対応のGPU。公式サイトによるとインストーラーは約400MBです。初回起動時にセットアップ画面が、お使いのハードウェアに合ったバックエンドをインストールします。開発元によると、Windows 11でバックエンドのインストールに失敗した場合は、管理者として実行する必要があることがあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Amuse"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Amuse": "4.4.0"
          },
          {
            "項目": "最終更新",
            "Amuse": "2026年12月19日（GitHubリリース）"
          },
          {
            "項目": "ソースコードのライセンス",
            "Amuse": "Apache 2.0"
          },
          {
            "項目": "コンパイル済みリリースのライセンス",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "項目": "対応OS",
            "Amuse": "Windows 10（1809以降）と11"
          },
          {
            "項目": "実行場所",
            "Amuse": "お使いのPC上：GPUまたはRyzen AI NPU（開発元の説明）"
          },
          {
            "項目": "オフライン動作",
            "Amuse": "可（モデル取得後、開発元の説明）"
          },
          {
            "項目": "インペイント",
            "Amuse": "可（インペイントとアウトペイント）"
          },
          {
            "項目": "動画生成",
            "Amuse": "可"
          },
          {
            "項目": "ローカルAPIサーバー",
            "Amuse": "記載なし"
          },
          {
            "項目": "ビデオメモリ（開発元）",
            "Amuse": "8GB以上、動画は16GB以上"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "Amuseとは",
        "content": [
          "**画像・動画・音声・テキストの生成と、仕上げのための編集ツールをまとめたWindows用デスクトップスタジオです。** 開発元によると、オープンなモデルをネイティブのバックエンド（stable-diffusion.cpp、llama.cpp、audio.cpp、ONNX Runtime、NPU用のFastFlowLM）で実行します。バックエンドは初回起動時にお使いのハードウェアに合わせてダウンロードされるため、Python環境のインストールは不要です。",
          "このセクションでは機能の範囲を説明します。画像スタジオには、テキストから画像、画像から画像、日常的な言葉での画像編集、インペイント、アウトペイント、ペイントから画像、アップスケール、深度・エッジ・ポーズの抽出があり、LoRAとControlNetにも対応します。動画スタジオには、テキスト・画像・動画からの動画生成、フレーム間生成、アップスケール、フレーム補間、タイムラインエディターがあります。音声スタジオでは音楽・音声・効果音の生成、ボイスクローン、文字起こしができます。テキストスタジオでは、文書や画像を読み取り、ウェブ検索・電卓・MCPサーバーなどのツールを呼び出せる言語モデルとチャットできます。",
          "開発元が挙げるモデルファミリーには、FLUX、Qwen Image、Z-Image、Wan、Stable Diffusion、HunyuanVideo、LTX、ACE-Step、Stable Audio、Qwen、Gemmaなどがあります。モデルは選んだ品質レベル（Q4、Q8、フル精度）でHugging Faceからダウンロードされ、独自のSafetensors・GGUF・ONNXファイルの追加や、ComfyUIフォルダ内のモデルの再利用もできます。画面表示は日本語を含む9言語に対応しています。",
          "公式サイトには企業名も個人名も記載されておらず、TensorStackを基盤として挙げています。GitHubプロジェクトはユーザーアカウントsaddam213の下にあり、コンパイル済みリリースのライセンスファイルは著作権者としてTensorStack Limitedを、準拠法としてニュージーランド法を挙げ、TensorStackのサイトはAmuseをリファレンスアプリとして紹介しています。",
          "GitHubには、2026年11月27日から12月19日までに、4.0.0から4.4.0まで5件のリリースが並んでいます。リリースノートによると、バージョン4.4.0ではRyzen AI NPU上の画像・音楽・動画生成が加わり、インペイント、アウトペイント、画像編集が改良されました。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Amuseの導入手順",
        "numberedItems": [
          "[最新リリース](https://github.com/saddam213/AmuseAI/releases/latest)を開き、AssetsからAmuseのインストーラーをダウンロードします。",
          "インストーラーを実行し、スタートメニューからAmuseを起動します。",
          "免責事項に同意し、空き容量の多いドライブ（高速SSDが理想）にモデルフォルダーを指定します。",
          "**Quick Install**（NVIDIAはCUDA、AMDとIntelはVulkan）のままにするか、新しいRadeonでROCmを使う場合は**Custom**で選び、**Install**を押します。",
          "**Models**を開き、FLUX.2 Klein 4Bを検索してダウンロードします（開発元によるとQ8_0で約10GB、Q4_0で約9GB）。",
          "**Image**でText to Image、デバイス、モデルを選び、**Load**を押してプロンプトを入力し、生成します。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "ハードウェアとAMD対応",
        "content": [
          "**AmuseはNVIDIA・AMD・Intel製のグラフィックスカードで動作し、開発元によると、新しいRadeonとRyzen AI NPUにも制限付きで対応しています。** READMEは、最低条件としてVulkan対応GPU、推奨としてNVIDIA RTXまたは最近のAMD Radeon、小さめの画像モデルにビデオメモリ8GB、動画と大きなモデルに16GB以上、いくつかのモデル用に空き容量20GB（100GB以上を推奨）を挙げています。"
        ],
        "items": [
          "NVIDIA：CUDA 13（ドライバー580.65以降）、CUDA 12、またはVulkan。開発元はRTXカードではCUDAが最速だとしています。",
          "AMD：新しいRadeonでは画像・動画・言語モデルにROCm、それ以外にはVulkan。公式サイトによると対応状況はGPUとドライバーによって異なり、音声モデルはAMDではVulkanを使います。",
          "Intel：ArcなどVulkan対応のグラフィックスでVulkanを使用。Vulkanドライバー次第です。",
          "Ryzen AI NPU：チャットと文字起こしはバージョン4.3.0から、画像・音楽・動画の生成は4.4.0から、XDNA 2 NPUとドライバー32.0.203.311以降を備えたPCで利用できます。開発元によると、画像・音楽・動画の生成はRyzen AI Max+ 395でしかテストされておらず、Ryzen 7040・8040シリーズの旧世代NPUは非対応です。",
          "NPUのメモリ：NPUはPCの通常のRAMを使います。開発元によると画像・動画モデルが最も多く必要で、8〜44GBです。",
          "開発元によると、実際の互換性と速度はGPUの型番、ドライバー、バックエンドで変わります。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Amuseで動かせるローカルモデル",
        "columns": [
          "スタジオ",
          "モデル系列（開発元の一覧）"
        ],
        "rows": [
          {
            "スタジオ": "画像",
            "モデル系列（開発元の一覧）": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "スタジオ": "動画",
            "モデル系列（開発元の一覧）": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "スタジオ": "音楽",
            "モデル系列（開発元の一覧）": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "スタジオ": "音声合成・文字起こし",
            "モデル系列（開発元の一覧）": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "スタジオ": "チャット・画像理解",
            "モデル系列（開発元の一覧）": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "モデルはアプリ内でHugging Faceから取得します。手持ちのGGUF・SafetensorsファイルやComfyUIのモデルフォルダーも使えます。ライセンスはモデルごとに異なります。"
      },
      "pricing": {
        "id": "pricing",
        "title": "価格とライセンス",
        "content": [
          "**開発元によると、Amuseは無料で、アカウント・クレジット・サブスクリプションは不要です。** アプリ本体には2つのライセンスが適用されます。ソースコードはApache 2.0で、コンパイル済みリリースは、独自の条件を持つサードパーティ製ソフトウェアを同梱しているため、Amuse 2.0 Licenseで配布されます（開発元のREADMEとFAQ）。",
          "著作権表示にTensorStack Limitedを挙げるAmuse 2.0 Licenseは、個人利用、業務利用、組織内での利用を認めています。書面による許可なしには、Amuseの再配布・再販売・同梱、有料製品やホスト型サービスの一部としての提供、Amuse自体を広告に使うことは認められず、これらの場合について開発元は商用ライセンスを案内しています。この要約に頼らず、ライセンスファイルをお読みください。",
          "生成コンテンツについて、ライセンスは、Amuseで作成したものは有料広告などの商用目的を含むあらゆる適法な目的に使えるとしています。ただし、Amuse内のAIモデルには独自のライセンスがあり、商用利用を制限するものもあるため、各モデルのライセンスを守る責任は利用者にあるとしています。また、開発元は生成結果の独創性・品質・適法性を保証せず、内容が適用法令に適合しているかを確認する責任は利用者のみにある、とも述べています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと未確認の点",
        "content": [
          "**開発元は、Amuseがすべてのモデルを手元のハードウェアで実行し、プロンプト・画像・録音・文書はPC上にとどまり、他人のサーバーへのアップロード・従量課金・保存はないと述べています。** 公式サイトによると、インターネットが必要なのは、モデル・バックエンド・更新のダウンロードと、ウェブ検索などの任意のオンラインツールのときだけです。プロジェクトは独立したプライバシーポリシーのページを公開しておらず、以下は開発元の説明です。検討すべき点："
        ],
        "items": [
          "更新の確認：ドキュメントによると、Amuseは起動時にGitHubで新バージョンを確認でき、設定でオフにできます。",
          "オンラインツール：ドキュメントによると、ウェブ検索・天気・ニュースなどのツールは質問の一部をオンラインのサービスに送り、設定で外部ツールを許可していない限り、送信前に確認を求めます。",
          "モデルはHugging Faceから取得され、それぞれ独自のライセンスがあります。画像を商用利用する前に確認してください。",
          "開発元によると、NPUでの画像・音楽・動画の生成は1つのチップ（Ryzen AI Max+ 395）でテストされただけで、公式サイトにはプロジェクトの背後にいる企業名も個人名も記載されていません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "最初の画像：Text to ImageでFLUX.2 Klein 4Bを読み込み、被写体・場所・光・作風を書きます。",
          "NPUを使う：対応するRyzen AI PCで**Device**にNPUを選ぶと、NPU向けモデルだけが表示されます（最初のチャットモデルとして開発元はQwen 3.5 4Bを挙げています）。",
          "写真の編集：Inpaintで対象をクリックして選び、差し替えや削除をします。",
          "音声スタジオで、ファイルやマイク入力をリアルタイムに文字起こしします。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずきと既知の問題",
        "items": [
          "AMDですべてのモデルにROCmを使う：4.4.0のリリースノートによると、Qwen 4とInkling 2 Mini（Llama.cpp）、Krea2 RawとIris（Stable Diffusion.cpp）はROCmで失敗します。Vulkanを使ってください。",
          "VRAMより大きいモデルを読み込む：開発元によると非常に遅くなります。Q4_0などの低い量子化か小さいモデルを選びます。",
          "CUDAバックエンドが読み込めない：NVIDIAドライバーを更新するか（CUDA 13は580.65以降）、Vulkanを導入します。",
          "Windows 11でバックエンドの導入に失敗する：管理者として実行し、**Home → Manage Environments**から再導入します。",
          "動画や音声が再生されない：オプション機能でWindows Media Player Legacyを追加します。",
          "Ryzen 7040・8040でNPUの項目を探す：開発元によると、この世代のNPUは非対応です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuseと代替ツールの比較",
        "content": [
          "Windows PCでの比較対象には、ディレクトリにある次の画像ツールが自然です。Amuseは複数のスタジオを1つのインストーラーにまとめ、ノードエディターについては記載がありません。ほかのツールは作業スタイルが異なります。"
        ],
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格モデルとライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Amuse",
            "プラットフォーム": "Windows",
            "価格モデルとライセンス": "無料、ソースはApache 2.0",
            "主な違い": "画像・動画・音声・テキストを1つのアプリで"
          },
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "プラットフォーム": "Mac、Windows、Linux",
            "価格モデルとライセンス": "無料、GPL-3.0",
            "主な違い": "ノードエディター、設定は多め"
          },
          {
            "アプリ": "[InvokeAI](/ja/power-local-llm/invokeai-review)",
            "プラットフォーム": "Windows、Mac、Linux",
            "価格モデルとライセンス": "自己ホストは無料、Apache 2.0",
            "主な違い": "レイヤー付きの統合キャンバス"
          },
          {
            "アプリ": "[Easy Diffusion](/ja/power-local-llm/easy-diffusion-review)",
            "プラットフォーム": "Windows、Mac、Linux",
            "価格モデルとライセンス": "無料、独自ライセンス",
            "主な違い": "ワンクリックのStable Diffusion導入"
          },
          {
            "アプリ": "[StableSwarmUI](/ja/power-local-llm/stableswarmui-review)",
            "プラットフォーム": "Windows、Linux",
            "価格モデルとライセンス": "無料、MIT",
            "主な違い": "ComfyUIベースのWeb UI、マルチGPU"
          }
        ],
        "note": "他社の機能や価格は変わることがあります。決める前に各プロジェクトを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Amuseは誰が作っていますか？",
            "a": "Amuseの公式サイトには企業名も個人名も記載されていません。GitHubプロジェクトはユーザーアカウントsaddam213の下にあり、コンパイル済みリリースのライセンスファイルは著作権者としてTensorStack Limitedを、準拠法としてニュージーランド法を挙げ、TensorStackのサイトはAmuseをリファレンスアプリと呼んでいます。"
          },
          {
            "q": "AmuseはNPUとグラフィックスカードを同時に使えますか？",
            "a": "開発元によると可能です。NPUはPCの通常のメモリを使うため、グラフィックスカードで画像を生成しながらNPUでチャットする、あるいはその逆もできます。"
          },
          {
            "q": "AmuseはAMDのグラフィックスカードで動きますか？",
            "a": "開発元によると動きます。新しいRadeonは画像・動画・言語モデルにROCmを使い、ほかのAMDカードはVulkanで動作し、対応状況はGPUとドライバーによって異なります。XDNA 2 NPUを備えたRyzen AI PCでは、チャットと文字起こしに加え、バージョン4.4.0から画像・音楽・動画のモデルもNPUで動かせます。"
          },
          {
            "q": "Amuseは無料ですか？生成画像は商用利用できますか？",
            "a": "開発元によると、Amuseは無料です。ライセンスは、作成したコンテンツは商用を含むあらゆる適法な目的に使えるとしていますが、各モデルには独自のライセンスがあり、商用利用を制限するものもあるため、使用したモデルを確認してください。"
          },
          {
            "q": "AmuseはMacやLinuxで動きますか？",
            "a": "いいえ。開発元は、現時点でmacOS版・Linux版はなく、ネイティブのWindowsアプリケーションだと述べています。"
          },
          {
            "q": "Amuseはプロンプトをどこかに送りますか？",
            "a": "開発元は、生成はすべてPC上で実行され、プロンプト・画像・録音・文書はそこにとどまると述べています。モデル・バックエンド・更新はダウンロードされ、ウェブ検索などの任意のオンラインツールは質問の一部をオンラインのサービスに送りますが、先に確認を求めます。"
          },
          {
            "q": "Amuseにはどのくらいのビデオメモリが必要ですか？",
            "a": "開発元によると、小さめの画像モデルには8GB、動画や大きなモデルには16GB以上を推奨しています。低めの品質レベル（Q4、Q8）とメモリモードは、大きなモデルを小さなカードに収める助けになります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "ビデオメモリ8GB以上のNVIDIA・AMD・Intel製グラフィックスカードを積んだWindows 10または11のPC、もしくはRyzen AI PCで、画像・動画・音楽・音声・チャットのツールをアカウントなしで1つのインストーラーにまとめて使いたい方にとって、Amuseは試してみる価値のある無料の選択肢に見えます。",
          "留意点は次のとおりです。Windowsのみであること、動画には16GB以上のビデオメモリが推奨されること、NPUでの画像生成は開発元が1つのチップでテストしただけであること、公式サイトに企業名がないこと、速度とプライバシーに関する説明は開発元によるものであることです。商用利用の前に各モデルのライセンスをお読みください。ノードエディターやほかのOSが必要な場合は、上の代替ツールと比較してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Amuse公式サイト](https://amuse-ai.com) — 機能、ハードウェア、FAQ、ローカル処理に関する説明。",
          "[GitHubのAmuse](https://github.com/saddam213/AmuseAI) — ソースコード、README、システム要件、Apache 2.0ライセンス。",
          "[Amuseのリリース](https://github.com/saddam213/AmuseAI/releases) — 2026年12月19日公開のバージョン4.4.0とリリースノート。",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — コンパイル済みリリースのライセンス、生成コンテンツ、準拠法。",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — NPUの要件とテスト済みハードウェア。",
          "[TensorStack](https://www.tensorstack.ai/) — Amuseの基盤となるSDK。Amuseをリファレンスアプリとして紹介しています。",
          "[Amuseドキュメント：インストール](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Amuseドキュメント：初回起動](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Amuseドキュメント：最初の画像](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ComfyUIレビュー](/ja/power-local-llm/comfyui-review) — Windows・Mac・Linuxで使えるノードベースの代替ツール。",
          "[InvokeAIレビュー](/ja/power-local-llm/invokeai-review) — Windows・Mac・Linux向けのキャンバス型画像スタジオ。",
          "[Easy Diffusionレビュー](/ja/power-local-llm/easy-diffusion-review) — ブラウザ画面で使えるワンクリックのStable Diffusionインストーラー。",
          "[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-zh.webp",
    "title": "Amuse AI 评测：Ryzen AI NPU 也能做图和视频",
    "seoTitle": "Amuse AI 评测：Ryzen AI NPU 也能做图和视频",
    "intro": "Amuse 是一款免费的 Windows 应用，用本地 AI 处理图像、视频、音乐、语音和聊天。据开发者介绍，它的亮点是从 4.4.0 版起可在 AMD Ryzen AI 电脑的 NPU 上生成图像、音乐和视频，让显卡空出来。",
    "metaDescription": "Amuse AI 评测：免费 Windows 应用，可在 AMD Ryzen AI NPU 或显卡上生成图像、音乐和视频。本文介绍安装步骤、硬件要求、支持的本地模型、用法示例以及常见问题和解决办法。",
    "twitterDescription": "Amuse AI 评测：免费本地工作室，可在 AMD Ryzen AI NPU 及 NVIDIA、AMD、Intel 显卡上运行图像、音乐和视频模型。",
    "audience": "使用 NVIDIA、AMD 或 Intel 显卡的 Windows PC 或 Ryzen AI PC 用户，想要一个免费的本地工作室，把图像、视频、音乐、语音和聊天放在一起，无需账号和订阅。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "amuse ai 评测",
      "amuse ai 下载",
      "amuse ai amd",
      "本地 ai 图像生成 windows",
      "免费 ai 视频生成 windows",
      "ryzen ai npu 图像生成"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**Amuse 可在 AMD Ryzen AI 电脑（XDNA 2）的 NPU 上生成图像、音乐和视频，让显卡空出来（[开发者说明](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md)）。** 它也是面向 NVIDIA、AMD、Intel 显卡的免费工作室，提供图像、视频、音频和聊天功能，无需配置 Python。本评测针对 2026 年 12 月 19 日发布的 4.4.0 版。",
    "quickAnswerTop": {
      "zh": {
        "question": "想在 Windows 上本地生成图像和视频，Amuse AI 值得一试吗？",
        "answer": "值得，如果你有 Ryzen AI 电脑或显存 8 GB 以上的显卡。开发者称它免费、无需 Python 即可安装后端，并从 4.4.0 起在 Ryzen AI NPU 上运行图像、音乐和视频模型。",
        "bullets": [
          "先核对硬件：Windows 10（1809 以上）或 11、支持 Vulkan 的显卡，小型图像模型需 8 GB 显存，视频需 16 GB 以上。",
          "NPU 生成图像和视频需要 XDNA 2 处理器和 32.0.203.311 或更新的驱动；开发者在 Ryzen AI Max+ 395 上测试过。",
          "请从 GitHub 官方发布页下载，商用前阅读每个模型的许可。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Amuse",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "它是什么",
        "anchor": "what-is-amuse"
      },
      {
        "label": "安装和设置 Amuse",
        "anchor": "setup"
      },
      {
        "label": "硬件与 AMD 支持",
        "anchor": "hardware"
      },
      {
        "label": "Amuse 能运行哪些本地模型",
        "anchor": "local-models"
      },
      {
        "label": "价格与许可",
        "anchor": "pricing"
      },
      {
        "label": "隐私与未解问题",
        "anchor": "privacy"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误和已知问题",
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
        "label": "延伸阅读",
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
            "text": "据开发者介绍，Amuse 是一款免费的 Windows 应用，用开放模型在你自己的显卡或 Ryzen AI NPU 上生成图像、视频、音乐、语音和文本。"
          },
          {
            "type": "plain-terms",
            "text": "你安装一个 Windows 程序，下载想要的 AI 模型，据开发者介绍，图片和视频片段就由你自己的 PC 来生成，而不是由云服务生成。"
          }
        ],
        "items": [
          "亮点：据开发者介绍，可在 AMD Ryzen AI NPU 上生成图像、音乐和视频（目前在 Ryzen AI Max+ 395 上测试）。",
          "价格：免费（据开发者介绍）。源代码采用 Apache 2.0；编译发行版适用 Amuse 2.0 License，下载的每个模型都有各自的许可。",
          "据开发者介绍的要求：Windows 10（1809 或更新）或 Windows 11，64 位；较小的图像模型需 8 GB 显存，视频建议 16 GB 或以上；安装程序约 400 MB，几个模型约需 20 GB 可用磁盘空间。",
          "据开发者介绍的硬件：NVIDIA（CUDA 或 Vulkan）、AMD（较新的 Radeon 用 ROCm，其余用 Vulkan）和 Intel（Vulkan）；自 4.4.0 版起还支持 Ryzen AI NPU 上的图像、音乐和视频模型，开发者只在一款芯片上测试过。",
          "工作室：图像（文本、图像、编辑、局部重绘、外延）、视频、音频（音乐、语音、声音克隆、转写）以及带工具的文本聊天，涵盖 FLUX、Qwen Image、Z-Image、Wan、Stable Diffusion 和 ACE-Step 等模型系列。",
          "开发者：官网未提及任何公司；GitHub 项目位于用户账号 saddam213 名下，许可文件将 TensorStack Limited 列为版权持有人，适用新西兰法律。",
          "仅限 Windows：据开发者介绍，没有 macOS 或 Linux 版本。GitHub 列出了 2026 年 11 月 27 日至 12 月 19 日之间的五次发布。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Amuse 做过实际测试。本评测依据开发者的官网、文档和发布页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Amuse",
        "content": [
          "**这是面向 Windows 的免费下载；据开发者介绍，没有 macOS 或 Linux 版本。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "项目": "下载（GitHub 发布页）",
            "链接": "[Amuse 发布页](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "项目": "文档",
            "链接": "[Amuse 文档](https://www.amuse-ai.com/docs)"
          },
          {
            "项目": "编译发行版的许可",
            "链接": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "要求：Windows 10（1809 或更新）或 Windows 11，64 位，以及支持 Vulkan 的 GPU；据官网，安装程序约 400 MB。首次启动时，设置窗口会为你的硬件安装后端；据开发者介绍，在 Windows 11 上若后端安装失败，可能需要以管理员身份运行应用。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Amuse"
        ],
        "rows": [
          {
            "属性": "版本",
            "Amuse": "4.4.0"
          },
          {
            "属性": "最后更新",
            "Amuse": "2026 年 12 月 19 日（GitHub 发布）"
          },
          {
            "属性": "源代码许可",
            "Amuse": "Apache 2.0"
          },
          {
            "属性": "编译发行版许可",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "属性": "操作系统",
            "Amuse": "Windows 10（1809+）和 11"
          },
          {
            "属性": "运行位置",
            "Amuse": "在你的 PC 上：GPU 或 Ryzen AI NPU，据开发者介绍"
          },
          {
            "属性": "可离线使用",
            "Amuse": "是，模型下载后，据开发者介绍"
          },
          {
            "属性": "局部重绘",
            "Amuse": "是，含局部重绘和外延"
          },
          {
            "属性": "视频生成",
            "Amuse": "是"
          },
          {
            "属性": "本地 API 服务器",
            "Amuse": "未说明"
          },
          {
            "属性": "显存（开发者）",
            "Amuse": "8 GB 起；视频 16 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "Amuse 是什么",
        "content": [
          "**它是一款 Windows 桌面工作室，把图像、视频、音频和文本生成，以及用于收尾的编辑工具集于一身。** 据开发者介绍，它在原生后端（stable-diffusion.cpp、llama.cpp、audio.cpp、ONNX Runtime，NPU 则用 FastFlowLM）上运行开放模型，后端会在首次启动时按你的硬件下载，因此无需安装 Python 环境。",
          "图像工作室涵盖文生图、图生图、用日常语言指令编辑图像、局部重绘、外延、涂鸦生图、放大，以及深度、边缘或姿态提取，并支持 LoRA 和 ControlNet。视频工作室涵盖文本、图像和视频生成视频、首尾帧生成、放大、插帧和时间线编辑器。音频工作室可生成音乐、语音和音效、克隆声音并转写语音。文本工作室可与能读取文档和图像、并调用网页搜索、计算器或 MCP 服务器等工具的语言模型聊天。",
          "开发者列出的模型系列包括 FLUX、Qwen Image、Z-Image、Wan、Stable Diffusion、HunyuanVideo、LTX、ACE-Step、Stable Audio、Qwen 和 Gemma。它们按你选择的质量级别（Q4、Q8 或完整精度）从 Hugging Face 下载，你也可以添加自己的 Safetensors、GGUF 或 ONNX 文件，或复用 ComfyUI 文件夹中的模型。界面支持九种语言，包括中文。",
          "官网没有提及任何公司或个人，只把 TensorStack 列为基础。GitHub 项目位于用户账号 saddam213 名下，编译发行版的许可文件将 TensorStack Limited 列为版权持有人、新西兰法律为适用法律，TensorStack 的网站则把 Amuse 列为其参考应用。",
          "GitHub 列出了 2026 年 11 月 27 日至 12 月 19 日之间的五次发布，从 4.0.0 到 4.4.0。据发布说明，4.4.0 版新增了 Ryzen AI NPU 上的图像、音乐和视频生成，并改进了局部重绘、外延和图像编辑。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装和设置 Amuse",
        "numberedItems": [
          "打开[最新发布页](https://github.com/saddam213/AmuseAI/releases/latest)，在 Assets 中下载 Amuse 安装程序。",
          "运行安装程序，从开始菜单启动 Amuse。",
          "同意免责声明，在空间充足的磁盘（最好是高速 SSD）上选择模型文件夹。",
          "保留 **Quick Install**（NVIDIA 用 CUDA，AMD 和 Intel 用 Vulkan），或在 **Custom** 中为较新的 Radeon 选择 ROCm，然后点击 **Install**。",
          "打开 **Models**，搜索 FLUX.2 Klein 4B 并下载（开发者称 Q8_0 约 10 GB，Q4_0 约 9 GB）。",
          "在 **Image** 中选择 Text to Image、设备和模型，点击 **Load**，输入提示词后生成。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件与 AMD 支持",
        "content": [
          "**Amuse 可在 NVIDIA、AMD 和 Intel 显卡上运行，据开发者介绍，较新的 Radeon 显卡和 Ryzen AI NPU 也受支持，但有限制。** README 把支持 Vulkan 的 GPU 列为最低要求，把 NVIDIA RTX 或较新的 AMD Radeon 显卡列为推荐，较小的图像模型需 8 GB 显存，视频和较大的模型需 16 GB 或以上，几个模型需 20 GB 可用磁盘空间（建议 100 GB 或以上）。"
        ],
        "items": [
          "NVIDIA：CUDA 13（驱动 580.65 或更新）、CUDA 12 或 Vulkan；开发者称 CUDA 是 RTX 显卡上最快的选项。",
          "AMD：较新的 Radeon 显卡用 ROCm 运行图像、视频和语言模型，其余用 Vulkan；据官网，支持情况因 GPU 和驱动而异，音频模型在 AMD 上使用 Vulkan。",
          "Intel：在 Arc 及其他支持 Vulkan 的显卡上使用 Vulkan，取决于 Vulkan 驱动。",
          "Ryzen AI NPU：聊天和转写自 4.3.0 版起，图像、音乐和视频生成自 4.4.0 版起，需配备 XDNA 2 NPU 和 32.0.203.311 或更新的驱动。据开发者介绍，图像、音乐和视频生成目前只在 Ryzen AI Max+ 395 上测试过，Ryzen 7040 和 8040 系列较旧的 NPU 不受支持。",
          "NPU 内存：NPU 使用电脑的普通内存；开发者称图像和视频模型占用最多，为 8 到 44 GB。",
          "据开发者介绍，实际兼容性和速度取决于 GPU 型号、驱动和后端。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Amuse 能运行哪些本地模型",
        "columns": [
          "工作室",
          "模型系列（开发者列表）"
        ],
        "rows": [
          {
            "工作室": "图像",
            "模型系列（开发者列表）": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "工作室": "视频",
            "模型系列（开发者列表）": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "工作室": "音乐",
            "模型系列（开发者列表）": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "工作室": "语音与转写",
            "模型系列（开发者列表）": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "工作室": "聊天与视觉",
            "模型系列（开发者列表）": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "模型在应用内从 Hugging Face 下载；也可以添加自己的 GGUF 或 Safetensors 文件，或使用 ComfyUI 的模型文件夹。每个模型有各自的许可。"
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可",
        "content": [
          "**据开发者介绍，Amuse 免费，无需账号、点数或订阅。** 应用本身适用两种许可：源代码采用 Apache 2.0，编译发行版则在 Amuse 2.0 License 下分发，因为其中捆绑了条款各异的第三方软件（开发者的 README 和 FAQ）。",
          "Amuse 2.0 License 的版权行列出 TensorStack Limited，允许个人、专业和商业使用，包括在组织内部使用。未经书面许可，它不允许再分发、转售或捆绑 Amuse，不允许将其作为付费产品或托管服务的一部分提供，也不允许在广告中展示 Amuse 本身；这些情形下，开发者指向商业许可。请阅读许可文件，不要只依赖这份摘要。",
          "关于生成内容，许可称你用 Amuse 创作的内容可用于任何合法目的，包括付费广告等商业目的，但 Amuse 内的 AI 模型有各自的许可，其中一些限制商业使用，你需自行遵守每个模型的许可。许可还称，开发者不保证生成结果的原创性、质量或合法性，是否符合适用法律须由你自行负责检查。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与未解问题",
        "content": [
          "**开发者称，Amuse 在你自己的硬件上运行每个模型，提示词、图像、录音和文档都留在你的 PC 上，不会上传、计量或存储在他人的服务器上。** 据官网，只有下载模型、后端和更新，以及使用网页搜索等可选在线工具时才需要联网。项目没有发布单独的隐私政策页面，所以以下是开发者的说法。需要权衡的几点："
        ],
        "items": [
          "更新检查：据文档，Amuse 可在启动时向 GitHub 检查新版本，设置中可关闭。",
          "在线工具：据文档，网页搜索、天气或新闻等工具会把你问题的一部分发送到在线服务，并在发送前询问，除非你在设置中允许外部工具。",
          "模型来自 Hugging Face，各自带有许可；商用图像前请先查看。",
          "据开发者介绍，NPU 上的图像、音乐和视频生成只在一款芯片（Ryzen AI Max+ 395）上测试过，官网也没有提及项目背后的公司或个人。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "第一张图：在 Text to Image 中加载 FLUX.2 Klein 4B，描述主体、场景、光线和风格。",
          "使用 NPU：在受支持的 Ryzen AI 电脑上，在 **Device** 中选择 NPU，列表只显示 NPU 模型（开发者建议先用 Qwen 3.5 4B 聊天）。",
          "修图：在 Inpaint 中点击对象即可替换或移除。",
          "在音频工作室从文件或麦克风实时转写语音。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误和已知问题",
        "items": [
          "在 AMD 上所有模型都用 ROCm：4.4.0 发布说明称 Qwen 4 和 Inkling 2 Mini（Llama.cpp）以及 Krea2 Raw 和 Iris（Stable Diffusion.cpp）在 ROCm 下会失败，请改用 Vulkan。",
          "加载超过显存的模型：开发者称会非常慢。选择 Q4_0 等较低量化或更小的模型。",
          "CUDA 后端加载失败：更新 NVIDIA 驱动（CUDA 13 需要 580.65 或更高）或改装 Vulkan。",
          "Windows 11 上后端安装失败：以管理员身份运行 Amuse，在 **Home → Manage Environments** 中重新安装。",
          "视频或音频无法播放：在可选功能中添加 Windows Media Player Legacy。",
          "在 Ryzen 7040 或 8040 上找 NPU 选项：开发者称这些较旧的 NPU 不受支持。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse 与替代方案对比",
        "content": [
          "在 Windows PC 上，目录中的这些图像工具是自然的对比对象。Amuse 把多个工作室集成在一个安装程序里，也没有提到节点编辑器；其他工具在工作方式上各有不同。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格模式与许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Amuse",
            "平台": "Windows",
            "价格模式与许可": "免费，源代码 Apache 2.0",
            "主要区别": "图像、视频、音频和文本集于一体"
          },
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Mac、Windows、Linux",
            "价格模式与许可": "免费，GPL-3.0",
            "主要区别": "节点编辑器；设置更多"
          },
          {
            "应用": "[InvokeAI](/zh/power-local-llm/invokeai-review)",
            "平台": "Windows、Mac、Linux",
            "价格模式与许可": "自托管免费，Apache 2.0",
            "主要区别": "带图层的统一画布"
          },
          {
            "应用": "[Easy Diffusion](/zh/power-local-llm/easy-diffusion-review)",
            "平台": "Windows、Mac、Linux",
            "价格模式与许可": "免费，自定义许可",
            "主要区别": "一键安装 Stable Diffusion"
          },
          {
            "应用": "[StableSwarmUI](/zh/power-local-llm/stableswarmui-review)",
            "平台": "Windows、Linux",
            "价格模式与许可": "免费，MIT",
            "主要区别": "基于 ComfyUI 的网页界面，多 GPU"
          }
        ],
        "note": "第三方的功能和价格会变化；决定前请逐一核对各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Amuse 是谁做的？",
            "a": "Amuse 官网没有提及任何公司或个人。GitHub 项目位于用户账号 saddam213 名下，编译发行版的许可文件将 TensorStack Limited 列为版权持有人并适用新西兰法律，TensorStack 的网站称 Amuse 是其参考应用。除这些页面外，"
          },
          {
            "q": "Amuse 能同时使用 NPU 和显卡吗？",
            "a": "可以。开发者称 NPU 使用电脑的普通内存，因此可以在显卡生成图像的同时用 NPU 聊天，反过来也行。"
          },
          {
            "q": "Amuse 能在 AMD 显卡上运行吗？",
            "a": "据开发者介绍，可以：较新的 Radeon 显卡用 ROCm 运行图像、视频和语言模型，其他 AMD 显卡走 Vulkan，支持情况因 GPU 和驱动而异。配备 XDNA 2 NPU 的 Ryzen AI PC 还可在 NPU 上运行聊天、转写，以及自 4.4.0 版起的图像、音乐和视频模型。"
          },
          {
            "q": "Amuse 免费吗？生成的图像可以商用吗？",
            "a": "据开发者介绍，Amuse 免费。许可称你创作的内容可用于任何合法目的，包括商业用途，但每个模型都有各自的许可，其中一些限制商业使用，所以请核对你所用的模型。"
          },
          {
            "q": "Amuse 能在 Mac 或 Linux 上用吗？",
            "a": "不能。开发者表示目前没有 macOS 或 Linux 版本，它是一款原生 Windows 应用。"
          },
          {
            "q": "Amuse 会把我的提示词发到别处吗？",
            "a": "开发者称，生成完全在你的 PC 上运行，提示词、图像、录音和文档都留在本机。模型、后端和更新需要下载，网页搜索等可选在线工具会把问题的一部分发送到在线服务，并会先询问。"
          },
          {
            "q": "Amuse 需要多少显存？",
            "a": "开发者称，较小的图像模型需 8 GB，视频和较大的模型建议 16 GB 或以上；较低的质量级别（Q4、Q8）和内存模式有助于让较大的模型装进较小的显卡。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你在 Windows 10 或 11 上使用 8 GB 以上显存的 NVIDIA、AMD 或 Intel 显卡，或一台 Ryzen AI PC，想在一个安装程序里无需账号地使用图像、视频、音乐、语音和聊天工具，Amuse 看起来是一个值得免费试用的合理选择。",
          "保留意见：仅限 Windows，视频建议 16 GB 或以上显存，NPU 上的图像生成开发者只在一款芯片上测试过，官网没有提及任何公司，速度和隐私方面的说法来自开发者。商用前请阅读每个模型的许可；如果你需要节点编辑器或其他操作系统，请对照上面的替代方案。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Amuse 官网](https://amuse-ai.com) — 功能、硬件、FAQ、本地处理说明。",
          "[GitHub 上的 Amuse](https://github.com/saddam213/AmuseAI) — 源代码、README、系统要求、Apache 2.0 许可。",
          "[Amuse 发布页](https://github.com/saddam213/AmuseAI/releases) — 2026 年 12 月 19 日的 4.4.0 版及发布说明。",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — 编译发行版的许可、生成内容、适用法律。",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — NPU 要求和已测试的硬件。",
          "[TensorStack](https://www.tensorstack.ai/) — Amuse 所基于的 SDK，并把 Amuse 列为其参考应用。",
          "[Amuse 文档：安装](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Amuse 文档：首次运行](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Amuse 文档：第一张图](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[ComfyUI 评测](/zh/power-local-llm/comfyui-review) — 适用于 Windows、Mac 和 Linux 的节点式替代方案。",
          "[InvokeAI 评测](/zh/power-local-llm/invokeai-review) — 适用于 Windows、Mac 和 Linux 的画布式图像工作室。",
          "[Easy Diffusion 评测](/zh/power-local-llm/easy-diffusion-review) — 带浏览器界面的一键式 Stable Diffusion 安装程序。",
          "[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-es.webp",
    "title": "Amuse AI Review: imágenes y vídeo en NPU AMD Ryzen AI",
    "seoTitle": "Amuse AI Review: imágenes y vídeo en NPU AMD Ryzen AI",
    "intro": "Amuse es una aplicación gratuita para Windows que crea imágenes, vídeo, música, voz y chat con IA local. Lo que destaca, según el desarrollador: desde la versión 4.4.0 genera imágenes, música y vídeo en la NPU de un PC AMD Ryzen AI y deja libre la gráfica.",
    "metaDescription": "Amuse AI Review: estudio gratuito para Windows que crea imágenes, música y vídeo en la NPU AMD Ryzen AI o en tu GPU. Instalación, hardware y errores.",
    "twitterDescription": "Amuse AI Review: estudio local gratuito para modelos de imagen, música y vídeo en NPU AMD Ryzen AI y en gráficas NVIDIA, AMD e Intel.",
    "audience": "Propietarios de un PC con Windows y tarjeta gráfica NVIDIA, AMD o Intel, o de un PC Ryzen AI, que quieren un estudio local gratuito para imágenes, vídeo, música, voz y chat, sin cuenta ni suscripción.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "reseña amuse ai",
      "descargar amuse ai",
      "amuse ai amd",
      "generador de imágenes ia local windows",
      "generador de vídeo ia gratis windows",
      "generación de imágenes npu ryzen ai"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**Amuse crea imágenes, música y vídeo en la NPU de un PC AMD Ryzen AI (XDNA 2) y deja libre la tarjeta gráfica, [según el desarrollador](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md).** También es un estudio gratuito para gráficas NVIDIA, AMD e Intel, con herramientas de imagen, vídeo, audio y chat y sin configurar Python. Esta review cubre la versión 4.4.0, publicada el 19 de diciembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vale la pena Amuse AI para generar imágenes y vídeo en local en Windows?",
        "answer": "Sí, si tienes un PC Ryzen AI o una gráfica con al menos 8 GB de memoria de vídeo. Según el desarrollador es gratis, instala sus backends sin Python y desde la 4.4.0 ejecuta modelos de imagen, música y vídeo en NPU Ryzen AI.",
        "bullets": [
          "Comprueba primero el hardware: Windows 10 (1809+) u 11, una GPU compatible con Vulkan, 8 GB de memoria de vídeo para modelos de imagen pequeños y 16 GB o más para vídeo.",
          "Imagen y vídeo en la NPU requieren un procesador XDNA 2 y el controlador 32.0.203.311 o posterior; el desarrollador los ha probado en el Ryzen AI Max+ 395.",
          "Descarga desde la página oficial de releases de GitHub y lee la licencia de cada modelo antes de un uso comercial."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Amuse",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-amuse"
      },
      {
        "label": "Cómo instalar Amuse",
        "anchor": "setup"
      },
      {
        "label": "Hardware y soporte de AMD",
        "anchor": "hardware"
      },
      {
        "label": "Qué modelos locales ejecuta Amuse",
        "anchor": "local-models"
      },
      {
        "label": "Precio y licencias",
        "anchor": "pricing"
      },
      {
        "label": "Privacidad y dudas abiertas",
        "anchor": "privacy"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes y problemas conocidos",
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
            "text": "Amuse es una app gratuita para Windows que genera imágenes, vídeo, música, voz y texto con modelos abiertos en tu propia tarjeta gráfica o NPU Ryzen AI, según su desarrollador."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un programa de Windows, descargas los modelos de IA que quieras, y, según el desarrollador, tu propio PC crea las imágenes y los clips en lugar de un servicio en la nube."
          }
        ],
        "items": [
          "Lo que destaca: imágenes, música y vídeo en NPU AMD Ryzen AI, según el desarrollador (probado hasta ahora en el Ryzen AI Max+ 395).",
          "Precio: gratis, según el desarrollador. El código fuente tiene licencia Apache 2.0; las versiones compiladas se rigen por la Amuse 2.0 License, y cada modelo descargado tiene su propia licencia.",
          "Requisitos según el desarrollador: Windows 10 (1809 o posterior) o Windows 11, de 64 bits; 8 GB de memoria de vídeo para modelos de imagen pequeños y 16 GB o más recomendados para vídeo; el instalador ocupa unos 400 MB y algunos modelos necesitan unos 20 GB de espacio libre en disco.",
          "Hardware según el desarrollador: NVIDIA (CUDA o Vulkan), AMD (ROCm en Radeon recientes, si no Vulkan) e Intel (Vulkan); desde la versión 4.4.0 también modelos de imagen, música y vídeo en NPU Ryzen AI, que el desarrollador probó en un solo chip.",
          "Estudios: imagen (texto, imagen, edición, inpaint, outpaint), vídeo, audio (música, voz, clonación de voz, transcripción) y chat de texto con herramientas, con familias de modelos como FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion y ACE-Step.",
          "Desarrollador: el sitio web no nombra ninguna empresa; el proyecto de GitHub está bajo la cuenta de usuario saddam213, y el archivo de licencia nombra a TensorStack Limited como titular de los derechos de autor, bajo la ley de Nueva Zelanda.",
          "Solo Windows: según el desarrollador, no hay versión para macOS ni Linux. GitHub lista cinco versiones entre el 27 de noviembre y el 19 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Amuse. Esta review se basa en la web, la documentación y las releases del desarrollador."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Amuse",
        "content": [
          "**Es una descarga gratuita para Windows; según el desarrollador, no hay versión para macOS ni Linux.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "Elemento": "Descarga (versiones de GitHub)",
            "Enlace": "[Versiones de Amuse](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Amuse](https://www.amuse-ai.com/docs)"
          },
          {
            "Elemento": "Licencia de las versiones compiladas",
            "Enlace": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "Requisitos: Windows 10 (1809 o posterior) o Windows 11, de 64 bits, y una GPU compatible con Vulkan; el instalador ocupa unos 400 MB según el sitio web. En el primer inicio, la ventana de configuración instala los backends para tu hardware; en Windows 11, según el desarrollador, si falla la instalación de un backend puede hacer falta ejecutar la app como administrador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Amuse"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Amuse": "4.4.0"
          },
          {
            "Atributo": "Última actualización",
            "Amuse": "19 de diciembre de 2026 (versión de GitHub)"
          },
          {
            "Atributo": "Licencia del código fuente",
            "Amuse": "Apache 2.0"
          },
          {
            "Atributo": "Licencia de las versiones compiladas",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "Atributo": "Sistema operativo",
            "Amuse": "Windows 10 (1809+) y 11"
          },
          {
            "Atributo": "Dónde se ejecuta",
            "Amuse": "En tu PC: GPU o NPU Ryzen AI, según el desarrollador"
          },
          {
            "Atributo": "Funciona sin conexión",
            "Amuse": "Sí, tras descargar modelos, según el desarrollador"
          },
          {
            "Atributo": "Inpainting",
            "Amuse": "Sí, inpaint y outpaint"
          },
          {
            "Atributo": "Generación de vídeo",
            "Amuse": "Sí"
          },
          {
            "Atributo": "Servidor de API local",
            "Amuse": "No indicado"
          },
          {
            "Atributo": "Memoria de vídeo (desarrollador)",
            "Amuse": "Desde 8 GB; vídeo 16 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "Qué es Amuse",
        "content": [
          "**Es un estudio de escritorio para Windows que reúne generación de imágenes, vídeo, audio y texto con las herramientas de edición para terminar el trabajo.** Según el desarrollador, ejecuta modelos abiertos en backends nativos (stable-diffusion.cpp, llama.cpp, audio.cpp, ONNX Runtime y, para la NPU, FastFlowLM) que descarga para tu hardware en el primer inicio, así que no hay que instalar un entorno de Python.",
          "El estudio de imágenes cubre texto a imagen, imagen a imagen, edición con instrucciones en lenguaje natural, inpaint, outpaint, dibujo a imagen, ampliación y extracción de profundidad, bordes o pose, con soporte para LoRA y ControlNet. El estudio de vídeo cubre texto, imagen y vídeo a vídeo, fotograma a fotograma, ampliación, interpolación de fotogramas y un editor de línea de tiempo. El estudio de audio crea música, voz y efectos de sonido, clona voces y transcribe habla. El estudio de texto conversa con modelos de lenguaje que pueden leer documentos e imágenes y llamar a herramientas como búsqueda web, calculadora o servidores MCP.",
          "El desarrollador nombra familias de modelos como FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion, HunyuanVideo, LTX, ACE-Step, Stable Audio, Qwen y Gemma. Se descargan desde Hugging Face con el nivel de calidad que elijas (Q4, Q8 o precisión completa), y puedes añadir tus propios archivos Safetensors, GGUF u ONNX o reutilizar modelos de una carpeta de ComfyUI. La interfaz está disponible en nueve idiomas, entre ellos el español.",
          "El sitio web no nombra ninguna empresa ni persona y cita a TensorStack como base. El proyecto de GitHub está bajo la cuenta de usuario saddam213, el archivo de licencia de las versiones compiladas nombra a TensorStack Limited como titular de los derechos de autor y la ley de Nueva Zelanda como ley aplicable, y el sitio de TensorStack presenta a Amuse como su app de referencia.",
          "GitHub lista cinco versiones entre el 27 de noviembre y el 19 de diciembre de 2026, de la 4.0.0 a la 4.4.0. Según las notas de la versión, la 4.4.0 añadió generación de imágenes, música y vídeo en NPU Ryzen AI y mejoró Inpaint, Outpaint e Image Edit."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Amuse",
        "numberedItems": [
          "Abre la [última release](https://github.com/saddam213/AmuseAI/releases/latest) y descarga el instalador de Amuse desde Assets.",
          "Ejecuta el instalador y abre Amuse desde el menú Inicio.",
          "Acepta el aviso legal y elige una carpeta de modelos en una unidad con mucho espacio (mejor un SSD rápido).",
          "Deja **Quick Install** (CUDA para NVIDIA, Vulkan para AMD e Intel) o abre **Custom** para elegir ROCm en una Radeon reciente y pulsa **Install**.",
          "Abre **Models**, busca FLUX.2 Klein 4B y descárgalo (según el desarrollador, unos 10 GB en Q8_0 y 9 GB en Q4_0).",
          "En **Image**, elige Text to Image, el dispositivo y el modelo, pulsa **Load**, escribe un prompt y genera."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware y soporte de AMD",
        "content": [
          "**Amuse funciona en tarjetas gráficas NVIDIA, AMD e Intel, y según el desarrollador las Radeon recientes y las NPU Ryzen AI tienen soporte, con límites.** El README indica como mínimo una GPU compatible con Vulkan, como recomendado una NVIDIA RTX o una AMD Radeon reciente, 8 GB de memoria de vídeo para modelos de imagen pequeños, 16 GB o más para vídeo y modelos grandes, y 20 GB de espacio libre en disco para unos pocos modelos (se recomiendan 100 GB o más)."
        ],
        "items": [
          "NVIDIA: CUDA 13 (controlador 580.65 o posterior), CUDA 12 o Vulkan; el desarrollador llama a CUDA la opción más rápida en tarjetas RTX.",
          "AMD: ROCm en Radeon recientes para imágenes, vídeo y modelos de lenguaje, Vulkan para todo lo demás; según el sitio web, el soporte varía según la GPU y el controlador, y los modelos de audio usan Vulkan en AMD.",
          "Intel: Vulkan en Arc y otras gráficas compatibles con Vulkan, según el controlador de Vulkan.",
          "NPU Ryzen AI: chat y transcripción desde la versión 4.3.0, y generación de imágenes, música y vídeo desde la 4.4.0, en PC con NPU XDNA 2 y controlador 32.0.203.311 o posterior. Según el desarrollador, la generación de imágenes, música y vídeo solo se ha probado en el Ryzen AI Max+ 395, y las NPU más antiguas de las series Ryzen 7040 y 8040 no tienen soporte.",
          "Memoria en la NPU: la NPU usa la RAM normal del PC; según el desarrollador, los modelos de imagen y vídeo son los que más piden, de 8 a 44 GB.",
          "La compatibilidad y la velocidad reales dependen del modelo de GPU, el controlador y el backend, según el desarrollador."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Qué modelos locales ejecuta Amuse",
        "columns": [
          "Estudio",
          "Familias (lista del autor)"
        ],
        "rows": [
          {
            "Estudio": "Imágenes",
            "Familias (lista del autor)": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "Estudio": "Vídeo",
            "Familias (lista del autor)": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "Estudio": "Música",
            "Familias (lista del autor)": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "Estudio": "Voz y transcripción",
            "Familias (lista del autor)": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "Estudio": "Chat y visión",
            "Familias (lista del autor)": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "Los modelos se descargan de Hugging Face desde la app; también puedes usar tus archivos GGUF o Safetensors o una carpeta de modelos de ComfyUI. Cada modelo tiene su licencia."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio y licencias",
        "content": [
          "**Amuse es gratis, sin cuenta, créditos ni suscripción, según el desarrollador.** A la app en sí se aplican dos licencias: el código fuente es Apache 2.0, y las versiones compiladas se distribuyen bajo la Amuse 2.0 License porque incluyen software de terceros con sus propios términos (README y FAQ del desarrollador).",
          "La Amuse 2.0 License, cuya línea de copyright nombra a TensorStack Limited, permite el uso personal, profesional y empresarial, incluido el uso interno en una organización. Sin permiso por escrito no permite redistribuir, revender ni incluir Amuse en otro paquete, ofrecerlo como parte de un producto de pago o un servicio alojado, ni mostrar Amuse en sí en publicidad; para esos casos el desarrollador remite a licencias comerciales. Lee el archivo de licencia en lugar de fiarte de este resumen.",
          "Sobre el contenido generado, la licencia dice que lo que crees con Amuse es tuyo para cualquier fin lícito, incluidos fines comerciales como la publicidad de pago, pero que los modelos de IA dentro de Amuse tienen sus propias licencias, algunas de las cuales restringen el uso comercial, y que eres responsable de cumplir la licencia de cada modelo. También dice que el desarrollador no garantiza la originalidad, la calidad ni la licitud de los resultados generados y que eres el único responsable de comprobar que el contenido cumple las leyes aplicables."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y dudas abiertas",
        "content": [
          "**El desarrollador dice que Amuse ejecuta cada modelo en tu propio hardware y que los prompts, las imágenes, las grabaciones y los documentos se quedan en tu PC, sin que nada se suba, se mida ni se almacene en el servidor de otra persona.** Según el sitio web, hace falta internet solo para descargar modelos, backends y actualizaciones y para herramientas en línea opcionales como la búsqueda web. El proyecto no publica una página de política de privacidad propia, así que son afirmaciones del desarrollador. Qué conviene sopesar:"
        ],
        "items": [
          "Comprobación de actualizaciones: según la documentación, Amuse puede consultar GitHub al arrancar para ver si hay una versión nueva, y un ajuste lo desactiva.",
          "Herramientas en línea: según la documentación, herramientas como la búsqueda web, el tiempo o las noticias envían parte de tu pregunta a un servicio en línea y piden confirmación antes, salvo que permitas las herramientas externas en los ajustes.",
          "Los modelos vienen de Hugging Face y cada uno tiene su propia licencia; compruébala antes de usar imágenes con fines comerciales.",
          "La generación de imágenes, música y vídeo en la NPU se probó en un solo chip (Ryzen AI Max+ 395) según el desarrollador, y el sitio web no nombra ninguna empresa ni persona detrás del proyecto."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Primera imagen: carga FLUX.2 Klein 4B en Text to Image y describe sujeto, entorno, luz y estilo.",
          "Usa la NPU: en un PC Ryzen AI compatible, elige la NPU en **Device**; la lista muestra solo modelos NPU (el desarrollador sugiere Qwen 3.5 4B como primer modelo de chat).",
          "Edita una foto: en Inpaint, haz clic en un objeto para sustituirlo o eliminarlo.",
          "Transcribe voz desde un archivo o en directo desde el micrófono en el estudio de audio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes y problemas conocidos",
        "items": [
          "Usar ROCm para todos los modelos en AMD: las notas de la 4.4.0 dicen que Qwen 4 e Inkling 2 Mini (Llama.cpp) y Krea2 Raw e Iris (Stable Diffusion.cpp) fallan con ROCm. Usa Vulkan.",
          "Cargar un modelo mayor que tu memoria de vídeo: según el desarrollador irá muy lento. Elige menor calidad, como Q4_0, o un modelo más pequeño.",
          "El backend CUDA no carga: actualiza el controlador NVIDIA (CUDA 13 necesita 580.65 o posterior) o instala Vulkan.",
          "La instalación del backend falla en Windows 11: ejecuta Amuse como administrador e instala de nuevo desde **Home → Manage Environments**.",
          "No se reproducen vídeo o audio: añade Windows Media Player Legacy en las características opcionales.",
          "Buscar opciones de NPU en un Ryzen 7040 u 8040: el desarrollador indica que esas NPU antiguas no son compatibles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse frente a las alternativas",
        "content": [
          "Estas herramientas de imagen del directorio son la comparación natural en un PC con Windows. Amuse reúne varios estudios en un instalador y no indica un editor de nodos; las demás se distinguen por su estilo de trabajo."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de precio y licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "Amuse",
            "Plataformas": "Windows",
            "Modelo de precio y licencia": "Gratis, código Apache 2.0",
            "Diferencia principal": "Imagen, vídeo, audio y texto en una app"
          },
          {
            "App": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de precio y licencia": "Gratis, GPL-3.0",
            "Diferencia principal": "Editor de nodos; más configuración"
          },
          {
            "App": "[InvokeAI](/es/power-local-llm/invokeai-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis autoalojado, Apache 2.0",
            "Diferencia principal": "Lienzo unificado con capas"
          },
          {
            "App": "[Easy Diffusion](/es/power-local-llm/easy-diffusion-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis, licencia propia",
            "Diferencia principal": "Instalador de Stable Diffusion en un clic"
          },
          {
            "App": "[StableSwarmUI](/es/power-local-llm/stableswarmui-review)",
            "Plataformas": "Windows, Linux",
            "Modelo de precio y licencia": "Gratis, MIT",
            "Diferencia principal": "Interfaz web sobre ComfyUI, multi-GPU"
          }
        ],
        "note": "Las funciones y los precios de terceros cambian; comprueba cada proyecto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Quién está detrás de Amuse?",
            "a": "El sitio web de Amuse no nombra ninguna empresa ni persona. El proyecto de GitHub está bajo la cuenta de usuario saddam213, el archivo de licencia de las versiones compiladas nombra a TensorStack Limited como titular de los derechos de autor y la ley de Nueva Zelanda, y el sitio de TensorStack llama a Amuse su app de referencia."
          },
          {
            "q": "¿Puede Amuse usar la NPU y la gráfica a la vez?",
            "a": "Sí, según el desarrollador: la NPU usa la memoria normal del PC, así que puedes chatear en la NPU mientras la gráfica genera una imagen, o al revés."
          },
          {
            "q": "¿Funciona Amuse en tarjetas gráficas AMD?",
            "a": "Según el desarrollador, sí: las Radeon recientes usan ROCm para imágenes, vídeo y modelos de lenguaje, y Vulkan cubre otras tarjetas AMD, con un soporte que varía según la GPU y el controlador. Los PC Ryzen AI con NPU XDNA 2 también pueden ejecutar chat, transcripción y, desde la versión 4.4.0, modelos de imagen, música y vídeo en la NPU."
          },
          {
            "q": "¿Es gratis Amuse y puedo usar las imágenes con fines comerciales?",
            "a": "Según el desarrollador, Amuse es gratis. La licencia dice que el contenido que creas es tuyo para cualquier fin lícito, incluido el comercial, pero cada modelo tiene su propia licencia y algunas restringen el uso comercial, así que comprueba el modelo que usaste."
          },
          {
            "q": "¿Funciona Amuse en Mac o Linux?",
            "a": "No. El desarrollador indica que por ahora no hay versión para macOS ni Linux; es una aplicación nativa de Windows."
          },
          {
            "q": "¿Envía Amuse mis prompts a algún sitio?",
            "a": "El desarrollador dice que la generación se ejecuta por completo en tu PC y que los prompts, las imágenes, las grabaciones y los documentos se quedan allí. Se descargan modelos, backends y actualizaciones, y las herramientas en línea opcionales como la búsqueda web envían parte de una pregunta a un servicio en línea y piden confirmación antes."
          },
          {
            "q": "¿Cuánta memoria de vídeo necesita Amuse?",
            "a": "El desarrollador indica 8 GB para modelos de imagen pequeños y recomienda 16 GB o más para vídeo y modelos grandes; los niveles de calidad más bajos (Q4, Q8) y los modos de memoria ayudan a que los modelos grandes quepan en tarjetas más pequeñas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Amuse parece una opción gratuita razonable para probar si usas Windows 10 u 11 en un PC con tarjeta gráfica NVIDIA, AMD o Intel de 8 GB o más, o en un PC Ryzen AI, y quieres herramientas de imagen, vídeo, música, voz y chat en un solo instalador y sin cuenta.",
          "Las reservas: solo Windows, se recomiendan 16 GB o más de memoria de vídeo para vídeo, la generación de imágenes en la NPU la probó el desarrollador en un solo chip, el sitio web no nombra ninguna empresa, y las afirmaciones sobre velocidad y privacidad proceden del desarrollador. Lee la licencia de cada modelo antes del uso comercial; si necesitas un editor de nodos u otro sistema operativo, compara las alternativas de arriba."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Amuse](https://amuse-ai.com) — funciones, hardware, FAQ, declaración sobre el procesamiento local.",
          "[Amuse en GitHub](https://github.com/saddam213/AmuseAI) — código fuente, README, requisitos del sistema, licencia Apache 2.0.",
          "[Versiones de Amuse](https://github.com/saddam213/AmuseAI/releases) — versión 4.4.0 del 19 de diciembre de 2026 y notas de la versión.",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — licencia de las versiones compiladas, contenido generado, ley aplicable.",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — requisitos de la NPU y hardware probado.",
          "[TensorStack](https://www.tensorstack.ai/) — el SDK sobre el que se construye Amuse, que lo presenta como su app de referencia.",
          "[Documentación de Amuse: instalación](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Documentación de Amuse: primer arranque](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Documentación de Amuse: primera imagen](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ComfyUI](/es/power-local-llm/comfyui-review) — la alternativa basada en nodos para Windows, Mac y Linux.",
          "[Reseña de InvokeAI](/es/power-local-llm/invokeai-review) — un estudio de imágenes con lienzo para Windows, Mac y Linux.",
          "[Reseña de Easy Diffusion](/es/power-local-llm/easy-diffusion-review) — un instalador de Stable Diffusion en un clic con interfaz en el navegador.",
          "[El directorio completo de software de LLM locales](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-pt.webp",
    "title": "Amuse AI Review: imagens e vídeo na NPU AMD Ryzen AI",
    "seoTitle": "Amuse AI Review: imagens e vídeo na NPU AMD Ryzen AI",
    "intro": "O Amuse é um app gratuito para Windows que cria imagens, vídeo, música, voz e chat com IA local. O destaque, segundo o desenvolvedor: desde a versão 4.4.0 ele gera imagens, música e vídeo na NPU de um PC AMD Ryzen AI e deixa a placa de vídeo livre.",
    "metaDescription": "Amuse AI Review: estúdio gratuito para Windows que cria imagens, música e vídeo na NPU AMD Ryzen AI ou na sua GPU. Instalação, hardware e falhas.",
    "twitterDescription": "Amuse AI Review: estúdio local gratuito para modelos de imagem, música e vídeo em NPUs AMD Ryzen AI e placas NVIDIA, AMD e Intel.",
    "audience": "Donos de um PC com Windows e placa de vídeo NVIDIA, AMD ou Intel, ou de um PC Ryzen AI, que querem um estúdio local gratuito para imagens, vídeo, música, voz e chat, sem conta nem assinatura.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "análise amuse ai",
      "baixar amuse ai",
      "amuse ai amd",
      "gerador de imagens ia local windows",
      "gerador de vídeo ia grátis windows",
      "geração de imagens npu ryzen ai"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**O Amuse cria imagens, música e vídeo na NPU de um PC AMD Ryzen AI (XDNA 2) e deixa a placa de vídeo livre, [segundo o desenvolvedor](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md).** Também é um estúdio gratuito para placas NVIDIA, AMD e Intel, com imagem, vídeo, áudio e chat, sem configurar Python. Esta review cobre a versão 4.4.0, lançada em 19 de dezembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena testar o Amuse AI para gerar imagens e vídeos localmente no Windows?",
        "answer": "Sim, se você tem um PC Ryzen AI ou uma placa com pelo menos 8 GB de memória de vídeo. Segundo o desenvolvedor, é gratuito, instala seus backends sem Python e desde a 4.4.0 roda modelos de imagem, música e vídeo em NPUs Ryzen AI.",
        "bullets": [
          "Confira o hardware primeiro: Windows 10 (1809+) ou 11, uma GPU com Vulkan, 8 GB de memória de vídeo para modelos de imagem menores e 16 GB ou mais para vídeo.",
          "Imagem e vídeo na NPU exigem processador XDNA 2 e driver 32.0.203.311 ou mais novo; o desenvolvedor testou no Ryzen AI Max+ 395.",
          "Baixe pela página oficial de releases no GitHub e leia a licença de cada modelo antes de uso comercial."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Amuse",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-amuse"
      },
      {
        "label": "Como instalar o Amuse",
        "anchor": "setup"
      },
      {
        "label": "Hardware e suporte à AMD",
        "anchor": "hardware"
      },
      {
        "label": "Quais modelos locais o Amuse roda",
        "anchor": "local-models"
      },
      {
        "label": "Preço e licenças",
        "anchor": "pricing"
      },
      {
        "label": "Privacidade e pontos em aberto",
        "anchor": "privacy"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns e problemas conhecidos",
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
            "text": "O Amuse é um app gratuito para Windows que gera imagens, vídeo, música, voz e texto com modelos abertos na sua própria placa de vídeo ou NPU Ryzen AI, segundo o desenvolvedor."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um programa do Windows, baixa os modelos de IA que quiser, e, segundo o desenvolvedor, o seu próprio PC cria as imagens e os clipes, em vez de um serviço na nuvem."
          }
        ],
        "items": [
          "Destaque: imagens, música e vídeo em NPUs AMD Ryzen AI, segundo o desenvolvedor (testado até agora no Ryzen AI Max+ 395).",
          "Preço: grátis, segundo o desenvolvedor. O código-fonte é Apache 2.0; as versões compiladas seguem a Amuse 2.0 License, e cada modelo baixado tem a sua própria licença.",
          "Requisitos segundo o desenvolvedor: Windows 10 (1809 ou posterior) ou Windows 11, 64 bits; 8 GB de memória de vídeo para modelos de imagem menores e 16 GB ou mais recomendados para vídeo; o instalador tem cerca de 400 MB e alguns modelos precisam de cerca de 20 GB de espaço livre em disco.",
          "Hardware segundo o desenvolvedor: NVIDIA (CUDA ou Vulkan), AMD (ROCm em Radeon mais novas, senão Vulkan) e Intel (Vulkan); desde a versão 4.4.0 também modelos de imagem, música e vídeo em NPUs Ryzen AI, que o desenvolvedor testou em um único chip.",
          "Estúdios: imagem (texto, imagem, edição, inpaint, outpaint), vídeo, áudio (música, voz, clonagem de voz, transcrição) e chat de texto com ferramentas, com famílias de modelos como FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion e ACE-Step.",
          "Desenvolvedor: o site não cita nenhuma empresa; o projeto no GitHub fica sob a conta de usuário saddam213, e o arquivo de licença cita a TensorStack Limited como titular dos direitos autorais, sob a lei da Nova Zelândia.",
          "Só Windows: segundo o desenvolvedor, não há versão para macOS nem Linux. O GitHub lista cinco versões entre 27 de novembro e 19 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Amuse na prática. Esta review se baseia no site, na documentação e nas releases do desenvolvedor."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Amuse",
        "content": [
          "**É um download gratuito para Windows; segundo o desenvolvedor, não há versão para macOS nem Linux.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "Item": "Download (versões do GitHub)",
            "Link": "[Versões do Amuse](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Amuse](https://www.amuse-ai.com/docs)"
          },
          {
            "Item": "Licença das versões compiladas",
            "Link": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "Requisitos: Windows 10 (1809 ou posterior) ou Windows 11, 64 bits, e uma GPU com suporte a Vulkan; o instalador tem cerca de 400 MB segundo o site. Na primeira inicialização, a janela de configuração instala os backends para o seu hardware; no Windows 11, segundo o desenvolvedor, se a instalação de um backend falhar, pode ser preciso executar o app como administrador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Amuse"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Amuse": "4.4.0"
          },
          {
            "Atributo": "Última atualização",
            "Amuse": "19 de dezembro de 2026 (versão do GitHub)"
          },
          {
            "Atributo": "Licença do código-fonte",
            "Amuse": "Apache 2.0"
          },
          {
            "Atributo": "Licença das versões compiladas",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "Atributo": "Sistema operacional",
            "Amuse": "Windows 10 (1809+) e 11"
          },
          {
            "Atributo": "Onde roda",
            "Amuse": "No seu PC: GPU ou NPU Ryzen AI, segundo o desenvolvedor"
          },
          {
            "Atributo": "Funciona offline",
            "Amuse": "Sim, após baixar modelos, segundo o desenvolvedor"
          },
          {
            "Atributo": "Inpainting",
            "Amuse": "Sim, inpaint e outpaint"
          },
          {
            "Atributo": "Geração de vídeo",
            "Amuse": "Sim"
          },
          {
            "Atributo": "Servidor de API local",
            "Amuse": "Não informado"
          },
          {
            "Atributo": "Memória de vídeo (desenvolvedor)",
            "Amuse": "A partir de 8 GB; vídeo 16 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "O que é o Amuse",
        "content": [
          "**É um estúdio de desktop para Windows que reúne geração de imagens, vídeo, áudio e texto com as ferramentas de edição para finalizar o trabalho.** Segundo o desenvolvedor, ele roda modelos abertos em backends nativos (stable-diffusion.cpp, llama.cpp, audio.cpp, ONNX Runtime e, para a NPU, FastFlowLM) que baixa para o seu hardware na primeira inicialização, então não é preciso instalar um ambiente Python.",
          "O estúdio de imagens cobre texto para imagem, imagem para imagem, edição com instruções em linguagem comum, inpaint, outpaint, desenho para imagem, ampliação e extração de profundidade, bordas ou pose, com suporte a LoRA e ControlNet. O estúdio de vídeo cobre texto, imagem e vídeo para vídeo, quadro a quadro, ampliação, interpolação de quadros e um editor de linha do tempo. O estúdio de áudio cria música, voz e efeitos sonoros, clona vozes e transcreve fala. O estúdio de texto conversa com modelos de linguagem que podem ler documentos e imagens e chamar ferramentas como busca na web, calculadora ou servidores MCP.",
          "O desenvolvedor cita famílias de modelos como FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion, HunyuanVideo, LTX, ACE-Step, Stable Audio, Qwen e Gemma. Elas são baixadas do Hugging Face no nível de qualidade que você escolher (Q4, Q8 ou precisão total), e você pode adicionar seus próprios arquivos Safetensors, GGUF ou ONNX ou reaproveitar modelos de uma pasta do ComfyUI. A interface está disponível em nove idiomas, incluindo o português.",
          "O site não cita nenhuma empresa nem pessoa e menciona a TensorStack como base. O projeto no GitHub fica sob a conta de usuário saddam213, o arquivo de licença das versões compiladas cita a TensorStack Limited como titular dos direitos autorais e a lei da Nova Zelândia como lei aplicável, e o site da TensorStack apresenta o Amuse como seu app de referência.",
          "O GitHub lista cinco versões entre 27 de novembro e 19 de dezembro de 2026, da 4.0.0 à 4.4.0. Segundo as notas da versão, a 4.4.0 acrescentou geração de imagens, música e vídeo em NPUs Ryzen AI e melhorou Inpaint, Outpaint e Image Edit."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Amuse",
        "numberedItems": [
          "Abra a [release mais recente](https://github.com/saddam213/AmuseAI/releases/latest) e baixe o instalador do Amuse em Assets.",
          "Execute o instalador e abra o Amuse pelo menu Iniciar.",
          "Aceite o aviso e escolha uma pasta de modelos em uma unidade com bastante espaço (de preferência um SSD rápido).",
          "Mantenha **Quick Install** (CUDA para NVIDIA, Vulkan para AMD e Intel) ou abra **Custom** para escolher ROCm em uma Radeon recente e clique em **Install**.",
          "Abra **Models**, procure FLUX.2 Klein 4B e baixe (segundo o desenvolvedor, cerca de 10 GB em Q8_0 e 9 GB em Q4_0).",
          "Em **Image**, escolha Text to Image, o dispositivo e o modelo, clique em **Load**, escreva um prompt e gere."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware e suporte à AMD",
        "content": [
          "**O Amuse roda em placas de vídeo NVIDIA, AMD e Intel, e segundo o desenvolvedor as Radeon mais novas e as NPUs Ryzen AI têm suporte, com limites.** O README indica como mínimo uma GPU com suporte a Vulkan, como recomendado uma NVIDIA RTX ou uma AMD Radeon recente, 8 GB de memória de vídeo para modelos de imagem menores, 16 GB ou mais para vídeo e modelos maiores, e 20 GB de espaço livre em disco para alguns modelos (recomendam-se 100 GB ou mais)."
        ],
        "items": [
          "NVIDIA: CUDA 13 (driver 580.65 ou posterior), CUDA 12 ou Vulkan; o desenvolvedor chama o CUDA de opção mais rápida em placas RTX.",
          "AMD: ROCm em Radeon mais novas para imagens, vídeo e modelos de linguagem, Vulkan para todo o resto; segundo o site, o suporte varia conforme a GPU e o driver, e os modelos de áudio usam Vulkan na AMD.",
          "Intel: Vulkan em Arc e outras placas compatíveis com Vulkan, dependendo do driver Vulkan.",
          "NPU Ryzen AI: chat e transcrição desde a versão 4.3.0, e geração de imagens, música e vídeo desde a 4.4.0, em PCs com NPU XDNA 2 e driver 32.0.203.311 ou posterior. Segundo o desenvolvedor, a geração de imagens, música e vídeo só foi testada no Ryzen AI Max+ 395, e as NPUs mais antigas das séries Ryzen 7040 e 8040 não têm suporte.",
          "Memória na NPU: a NPU usa a RAM normal do PC; segundo o desenvolvedor, modelos de imagem e vídeo são os que mais pedem, de 8 a 44 GB.",
          "A compatibilidade e a velocidade reais dependem do modelo da GPU, do driver e do backend, segundo o desenvolvedor."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Quais modelos locais o Amuse roda",
        "columns": [
          "Estúdio",
          "Famílias (lista do autor)"
        ],
        "rows": [
          {
            "Estúdio": "Imagens",
            "Famílias (lista do autor)": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "Estúdio": "Vídeo",
            "Famílias (lista do autor)": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "Estúdio": "Música",
            "Famílias (lista do autor)": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "Estúdio": "Voz e transcrição",
            "Famílias (lista do autor)": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "Estúdio": "Chat e visão",
            "Famílias (lista do autor)": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "Os modelos são baixados do Hugging Face dentro do app; você também pode usar seus arquivos GGUF ou Safetensors ou uma pasta de modelos do ComfyUI. Cada modelo tem a sua licença."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço e licenças",
        "content": [
          "**O Amuse é grátis, sem conta, créditos ou assinatura, segundo o desenvolvedor.** Duas licenças se aplicam ao app em si: o código-fonte é Apache 2.0, e as versões compiladas são distribuídas sob a Amuse 2.0 License porque incluem software de terceiros com termos próprios (README e FAQ do desenvolvedor).",
          "A Amuse 2.0 License, cuja linha de copyright cita a TensorStack Limited, permite o uso pessoal, profissional e comercial, inclusive o uso interno em uma organização. Sem permissão por escrito, ela não permite redistribuir, revender ou empacotar o Amuse, oferecê-lo como parte de um produto pago ou serviço hospedado, nem exibir o próprio Amuse em publicidade; para esses casos o desenvolvedor aponta licenças comerciais. Leia o arquivo de licença em vez de confiar neste resumo.",
          "Sobre o conteúdo gerado, a licença diz que o que você cria com o Amuse é seu para qualquer finalidade lícita, inclusive comercial, como publicidade paga, mas que os modelos de IA dentro do Amuse têm licenças próprias, algumas das quais restringem o uso comercial, e que você é responsável por cumprir a licença de cada modelo. Também diz que o desenvolvedor não garante a originalidade, a qualidade nem a legalidade dos resultados gerados e que só você é responsável por verificar se o conteúdo cumpre as leis aplicáveis."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e pontos em aberto",
        "content": [
          "**O desenvolvedor diz que o Amuse roda cada modelo no seu próprio hardware e que prompts, imagens, gravações e documentos ficam no seu PC, sem que nada seja enviado, medido ou armazenado no servidor de outra pessoa.** Segundo o site, a internet só é necessária para baixar modelos, backends e atualizações e para ferramentas online opcionais, como a busca na web. O projeto não publica uma página de política de privacidade própria, então são declarações do desenvolvedor. O que vale ponderar:"
        ],
        "items": [
          "Verificação de atualizações: segundo a documentação, o Amuse pode consultar o GitHub ao iniciar para ver se há versão nova, e uma configuração desliga isso.",
          "Ferramentas online: segundo a documentação, ferramentas como busca na web, clima ou notícias enviam parte da sua pergunta a um serviço online e pedem confirmação antes, a menos que você permita ferramentas externas nas configurações.",
          "Os modelos vêm do Hugging Face e cada um tem a sua própria licença; confira-a antes de usar imagens comercialmente.",
          "A geração de imagens, música e vídeo na NPU foi testada em um único chip (Ryzen AI Max+ 395), segundo o desenvolvedor, e o site não cita nenhuma empresa nem pessoa por trás do projeto."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Primeira imagem: carregue o FLUX.2 Klein 4B em Text to Image e descreva assunto, cenário, luz e estilo.",
          "Use a NPU: em um PC Ryzen AI compatível, escolha a NPU em **Device**; a lista mostra só modelos NPU (o desenvolvedor sugere o Qwen 3.5 4B como primeiro modelo de chat).",
          "Edite uma foto: no Inpaint, clique em um objeto para trocá-lo ou removê-lo.",
          "Transcreva voz de um arquivo ou ao vivo pelo microfone no estúdio de áudio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns e problemas conhecidos",
        "items": [
          "Usar ROCm para todos os modelos na AMD: as notas da 4.4.0 dizem que Qwen 4 e Inkling 2 Mini (Llama.cpp) e Krea2 Raw e Iris (Stable Diffusion.cpp) falham com ROCm. Use Vulkan.",
          "Carregar um modelo maior que a memória de vídeo: segundo o desenvolvedor, fica muito lento. Escolha uma qualidade menor, como Q4_0, ou um modelo menor.",
          "O backend CUDA não carrega: atualize o driver NVIDIA (CUDA 13 exige 580.65 ou superior) ou instale Vulkan.",
          "A instalação do backend falha no Windows 11: execute o Amuse como administrador e instale de novo em **Home → Manage Environments**.",
          "Vídeo ou áudio não toca: adicione o Windows Media Player Legacy nos recursos opcionais.",
          "Procurar opções de NPU em um Ryzen 7040 ou 8040: o desenvolvedor informa que essas NPUs antigas não são compatíveis."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse comparado com as alternativas",
        "content": [
          "Estas ferramentas de imagem do diretório são a comparação natural em um PC com Windows. O Amuse reúne vários estúdios em um instalador e não informa um editor de nós; as outras diferem no estilo de trabalho."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de preço e licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "Amuse",
            "Plataformas": "Windows",
            "Modelo de preço e licença": "Grátis, código Apache 2.0",
            "Diferença principal": "Imagem, vídeo, áudio e texto em um app"
          },
          {
            "App": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de preço e licença": "Grátis, GPL-3.0",
            "Diferença principal": "Editor de nós; mais configuração"
          },
          {
            "App": "[InvokeAI](/pt/power-local-llm/invokeai-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis autohospedado, Apache 2.0",
            "Diferença principal": "Tela unificada com camadas"
          },
          {
            "App": "[Easy Diffusion](/pt/power-local-llm/easy-diffusion-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, licença própria",
            "Diferença principal": "Instalador de Stable Diffusion em um clique"
          },
          {
            "App": "[StableSwarmUI](/pt/power-local-llm/stableswarmui-review)",
            "Plataformas": "Windows, Linux",
            "Modelo de preço e licença": "Grátis, MIT",
            "Diferença principal": "Interface web sobre o ComfyUI, multi-GPU"
          }
        ],
        "note": "Recursos e preços de terceiros mudam; confira cada projeto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quem está por trás do Amuse?",
            "a": "O site do Amuse não cita nenhuma empresa nem pessoa. O projeto no GitHub fica sob a conta de usuário saddam213, o arquivo de licença das versões compiladas cita a TensorStack Limited como titular dos direitos autorais e a lei da Nova Zelândia, e o site da TensorStack chama o Amuse de seu app de referência."
          },
          {
            "q": "O Amuse pode usar a NPU e a placa de vídeo ao mesmo tempo?",
            "a": "Sim, segundo o desenvolvedor: a NPU usa a memória normal do PC, então dá para conversar na NPU enquanto a placa gera uma imagem, ou o contrário."
          },
          {
            "q": "O Amuse roda em placas de vídeo AMD?",
            "a": "Segundo o desenvolvedor, sim: as Radeon mais novas usam ROCm para imagens, vídeo e modelos de linguagem, e o Vulkan cobre outras placas AMD, com suporte que varia conforme a GPU e o driver. PCs Ryzen AI com NPU XDNA 2 também podem rodar chat, transcrição e, desde a versão 4.4.0, modelos de imagem, música e vídeo na NPU."
          },
          {
            "q": "O Amuse é grátis e posso usar as imagens comercialmente?",
            "a": "Segundo o desenvolvedor, o Amuse é grátis. A licença diz que o conteúdo que você cria é seu para qualquer finalidade lícita, inclusive comercial, mas cada modelo tem a sua própria licença e algumas restringem o uso comercial, então confira o modelo que você usou."
          },
          {
            "q": "O Amuse funciona no Mac ou no Linux?",
            "a": "Não. O desenvolvedor informa que por enquanto não há versão para macOS nem Linux; é um aplicativo nativo do Windows."
          },
          {
            "q": "O Amuse envia meus prompts para algum lugar?",
            "a": "O desenvolvedor diz que a geração roda inteiramente no seu PC e que prompts, imagens, gravações e documentos ficam lá. Modelos, backends e atualizações são baixados, e ferramentas online opcionais, como a busca na web, enviam parte de uma pergunta a um serviço online e pedem confirmação antes."
          },
          {
            "q": "De quanta memória de vídeo o Amuse precisa?",
            "a": "O desenvolvedor indica 8 GB para modelos de imagem menores e recomenda 16 GB ou mais para vídeo e modelos maiores; níveis de qualidade menores (Q4, Q8) e os modos de memória ajudam modelos maiores a caber em placas menores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Amuse parece uma opção gratuita razoável para testar se você usa Windows 10 ou 11 em um PC com placa de vídeo NVIDIA, AMD ou Intel de 8 GB ou mais, ou em um PC Ryzen AI, e quer ferramentas de imagem, vídeo, música, voz e chat em um único instalador, sem conta.",
          "As ressalvas: só Windows, recomendam-se 16 GB ou mais de memória de vídeo para vídeo, a geração de imagens na NPU foi testada pelo desenvolvedor em um único chip, o site não cita nenhuma empresa, e as declarações sobre velocidade e privacidade vêm do desenvolvedor. Leia a licença de cada modelo antes do uso comercial; se você precisa de um editor de nós ou de outro sistema operacional, compare as alternativas acima."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Amuse](https://amuse-ai.com) — recursos, hardware, FAQ, declaração sobre o processamento local.",
          "[Amuse no GitHub](https://github.com/saddam213/AmuseAI) — código-fonte, README, requisitos do sistema, licença Apache 2.0.",
          "[Versões do Amuse](https://github.com/saddam213/AmuseAI/releases) — versão 4.4.0 de 19 de dezembro de 2026 e notas da versão.",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — licença das versões compiladas, conteúdo gerado, lei aplicável.",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — requisitos da NPU e hardware testado.",
          "[TensorStack](https://www.tensorstack.ai/) — o SDK em que o Amuse se baseia e que o apresenta como seu app de referência.",
          "[Documentação do Amuse: instalação](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Documentação do Amuse: primeira execução](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Documentação do Amuse: primeira imagem](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do ComfyUI](/pt/power-local-llm/comfyui-review) — a alternativa baseada em nós para Windows, Mac e Linux.",
          "[Análise do InvokeAI](/pt/power-local-llm/invokeai-review) — um estúdio de imagens com tela para Windows, Mac e Linux.",
          "[Análise do Easy Diffusion](/pt/power-local-llm/easy-diffusion-review) — um instalador de Stable Diffusion em um clique com interface no navegador.",
          "[O diretório completo de software de LLM locais](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-ar.webp",
    "title": "مراجعة Amuse AI: صور وفيديو على وحدة Ryzen AI NPU",
    "seoTitle": "مراجعة Amuse AI: صور وفيديو على وحدة Ryzen AI NPU",
    "intro": "Amuse تطبيق ويندوز مجاني للصور والفيديو والموسيقى والصوت والمحادثة بذكاء اصطناعي محلي. وميزته بحسب المطوّر: منذ الإصدار 4.4.0 يولّد الصور والموسيقى والفيديو على وحدة NPU في حواسيب AMD Ryzen AI، فتبقى البطاقة الرسومية متفرغة.",
    "metaDescription": "مراجعة Amuse AI: تطبيق ويندوز مجاني ينشئ الصور والموسيقى والفيديو على وحدة AMD Ryzen AI NPU أو على بطاقتك الرسومية، مع خطوات الإعداد والمتطلبات.",
    "twitterDescription": "مراجعة Amuse AI: استوديو محلي مجاني لنماذج الصور والموسيقى والفيديو على وحدات AMD Ryzen AI NPU وبطاقات NVIDIA وAMD وIntel.",
    "audience": "أصحاب حواسيب ويندوز المزوّدة ببطاقة رسوميات NVIDIA أو AMD أو Intel، أو حواسيب Ryzen AI، ممن يريدون استوديو محليًا مجانيًا للصور والفيديو والموسيقى والصوت والدردشة دون حساب أو اشتراك.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "مراجعة amuse ai",
      "تحميل amuse ai",
      "amuse ai amd",
      "مولد صور بالذكاء الاصطناعي المحلي ويندوز",
      "مولد فيديو مجاني بالذكاء الاصطناعي ويندوز",
      "توليد الصور على ryzen ai npu"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**ينشئ Amuse الصور والموسيقى والفيديو على وحدة NPU في حاسوب AMD Ryzen AI (XDNA 2) وتبقى البطاقة الرسومية متفرغة، [بحسب المطوّر](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md).** وهو أيضًا استوديو مجاني لبطاقات NVIDIA وAMD وIntel، فيه أدوات للصور والفيديو والصوت والمحادثة دون إعداد Python. تغطي هذه المراجعة الإصدار 4.4.0 الصادر في 19 ديسمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Amuse AI التجربة لتوليد الصور والفيديو محليًا على ويندوز؟",
        "answer": "نعم، إذا كان لديك حاسوب Ryzen AI أو بطاقة رسومية بذاكرة فيديو لا تقل عن 8 GB. بحسب المطوّر التطبيق مجاني ويثبّت واجهاته الخلفية دون Python، ومنذ 4.4.0 يشغّل نماذج الصور والموسيقى والفيديو على وحدات Ryzen AI NPU.",
        "bullets": [
          "تحقّق من العتاد أولًا: ويندوز 10 (1809 فأحدث) أو 11، وبطاقة تدعم Vulkan، و8 GB من ذاكرة الفيديو لنماذج الصور الصغيرة و16 GB فأكثر للفيديو.",
          "توليد الصور والفيديو على NPU يتطلب معالج XDNA 2 وبرنامج تشغيل 32.0.203.311 أو أحدث؛ وقد اختبره المطوّر على Ryzen AI Max+ 395.",
          "نزّل من صفحة الإصدارات الرسمية على GitHub واقرأ ترخيص كل نموذج قبل الاستخدام التجاري."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Amuse",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو",
        "anchor": "what-is-amuse"
      },
      {
        "label": "إعداد Amuse",
        "anchor": "setup"
      },
      {
        "label": "العتاد ودعم AMD",
        "anchor": "hardware"
      },
      {
        "label": "النماذج المحلية التي يشغّلها Amuse",
        "anchor": "local-models"
      },
      {
        "label": "السعر والتراخيص",
        "anchor": "pricing"
      },
      {
        "label": "الخصوصية وأسئلة مفتوحة",
        "anchor": "privacy"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة ومشكلات معروفة",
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
            "text": "Amuse تطبيق مجاني لويندوز يولّد الصور والفيديو والموسيقى والصوت والنص بنماذج مفتوحة على بطاقة الرسوميات أو وحدة Ryzen AI NPU لديك، بحسب مطوّره."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت برنامجًا واحدًا على ويندوز وتنزّل نماذج الذكاء الاصطناعي التي تريدها، فيصنع حاسوبك نفسه، بحسب المطوّر، الصور والمقاطع بدلًا من خدمة سحابية."
          }
        ],
        "items": [
          "الميزة: صور وموسيقى وفيديو على وحدات AMD Ryzen AI NPU بحسب المطوّر (اختُبر حتى الآن على Ryzen AI Max+ 395).",
          "السعر: مجاني بحسب المطوّر. الشيفرة المصدرية بترخيص Apache 2.0؛ وتخضع الإصدارات المترجمة لـ Amuse 2.0 License، ولكل نموذج منزَّل ترخيصه الخاص.",
          "المتطلبات بحسب المطوّر: ويندوز 10 (الإصدار 1809 أو أحدث) أو ويندوز 11، بنظام 64 بت؛ 8 GB من ذاكرة الفيديو للنماذج الصغيرة للصور ويُوصى بـ 16 GB أو أكثر للفيديو؛ حجم المثبّت نحو 400 MB، وتحتاج بضعة نماذج إلى نحو 20 GB من المساحة الحرة.",
          "العتاد بحسب المطوّر: NVIDIA (CUDA أو Vulkan) وAMD (ROCm على بطاقات Radeon الأحدث وإلا Vulkan) وIntel (Vulkan)؛ ومنذ الإصدار 4.4.0 أيضًا نماذج الصور والموسيقى والفيديو على وحدات Ryzen AI NPU، وقد اختبرها المطوّر على شريحة واحدة.",
          "الاستوديوهات: الصور (نص، صورة، تحرير، inpaint، outpaint) والفيديو والصوت (موسيقى، كلام، استنساخ الصوت، تفريغ) ودردشة نصية مع أدوات، مع عائلات نماذج مثل FLUX وQwen Image وZ-Image وWan وStable Diffusion وACE-Step.",
          "المطوّر: لا يذكر الموقع أي شركة؛ ومشروع GitHub تحت حساب المستخدم saddam213، وملف الترخيص يذكر TensorStack Limited صاحبةً لحقوق النشر، بموجب قانون نيوزيلندا.",
          "ويندوز فقط: بحسب المطوّر لا يوجد إصدار لـ macOS أو لينكس. يعرض GitHub خمسة إصدارات بين 27 نوفمبر و19 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Amuse عمليًا. تستند هذه المراجعة إلى موقع المطوّر ووثائقه وصفحات الإصدارات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Amuse",
        "content": [
          "**التنزيل مجاني لويندوز؛ ويذكر المطوّر أنه لا يوجد إصدار لـ macOS أو لينكس.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "العنصر": "التنزيل (إصدارات GitHub)",
            "الرابط": "[إصدارات Amuse](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[توثيق Amuse](https://www.amuse-ai.com/docs)"
          },
          {
            "العنصر": "ترخيص الإصدارات المترجمة",
            "الرابط": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "المتطلبات: ويندوز 10 (الإصدار 1809 أو أحدث) أو ويندوز 11، بنظام 64 بت، ومعالج رسوميات يدعم Vulkan؛ وحجم المثبّت نحو 400 MB بحسب الموقع. عند أول تشغيل تثبّت نافذة الإعداد الواجهات الخلفية المناسبة لعتادك؛ وعلى ويندوز 11 يذكر المطوّر أن فشل تثبيت واجهة خلفية قد يتطلب تشغيل التطبيق بصلاحية المسؤول."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "Amuse"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Amuse": "4.4.0"
          },
          {
            "السمة": "آخر تحديث",
            "Amuse": "19 ديسمبر 2026 (إصدار GitHub)"
          },
          {
            "السمة": "ترخيص الشيفرة المصدرية",
            "Amuse": "Apache 2.0"
          },
          {
            "السمة": "ترخيص الإصدارات المترجمة",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "السمة": "نظام التشغيل",
            "Amuse": "ويندوز 10 (1809+) و11"
          },
          {
            "السمة": "مكان التشغيل",
            "Amuse": "على حاسوبك: GPU أو Ryzen AI NPU، بحسب المطوّر"
          },
          {
            "السمة": "يعمل دون اتصال",
            "Amuse": "نعم، بعد تنزيل النماذج، بحسب المطوّر"
          },
          {
            "السمة": "Inpainting",
            "Amuse": "نعم، inpaint وoutpaint"
          },
          {
            "السمة": "توليد الفيديو",
            "Amuse": "نعم"
          },
          {
            "السمة": "خادم API محلي",
            "Amuse": "غير مذكور"
          },
          {
            "السمة": "ذاكرة الفيديو (المطوّر)",
            "Amuse": "من 8 GB؛ للفيديو 16 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "ما هو Amuse",
        "content": [
          "**هو استوديو مكتبي لويندوز يجمع توليد الصور والفيديو والصوت والنص مع أدوات التحرير لإنهاء العمل.** بحسب المطوّر يشغّل نماذج مفتوحة على واجهات خلفية أصلية (stable-diffusion.cpp وllama.cpp وaudio.cpp وONNX Runtime، ولوحدة NPU يستخدم FastFlowLM) ينزّلها لعتادك عند أول تشغيل، فلا حاجة إلى تثبيت بيئة Python.",
          "يغطي استوديو الصور التحويل من نص إلى صورة ومن صورة إلى صورة وتحرير الصور بتعليمات بلغة عادية وinpaint وoutpaint والتحويل من رسم إلى صورة والتكبير واستخراج العمق أو الحواف أو الوضعية، مع دعم LoRA وControlNet. ويغطي استوديو الفيديو التحويل من نص أو صورة أو فيديو إلى فيديو، ومن إطار إلى إطار، والتكبير، وإضافة إطارات وسيطة، ومحرّرًا بخط زمني. ويصنع استوديو الصوت الموسيقى والكلام والمؤثرات الصوتية، ويستنسخ الأصوات ويفرّغ الكلام إلى نص. ويدردش استوديو النص مع نماذج لغوية تقرأ المستندات والصور وتستدعي أدوات مثل البحث في الويب أو الآلة الحاسبة أو خوادم MCP.",
          "يذكر المطوّر عائلات نماذج منها FLUX وQwen Image وZ-Image وWan وStable Diffusion وHunyuanVideo وLTX وACE-Step وStable Audio وQwen وGemma. تُنزَّل من Hugging Face بمستوى الجودة الذي تختاره (Q4 أو Q8 أو الدقة الكاملة)، ويمكنك إضافة ملفاتك الخاصة بصيغ Safetensors أو GGUF أو ONNX أو إعادة استخدام نماذج من مجلد ComfyUI. وتتوفر الواجهة بتسع لغات، ليست العربية بينها بحسب قائمة الموقع.",
          "لا يذكر الموقع أي شركة أو شخص، ويشير إلى TensorStack أساسًا يقوم عليه. ومشروع GitHub تحت حساب المستخدم saddam213، وملف ترخيص الإصدارات المترجمة يذكر TensorStack Limited صاحبةً لحقوق النشر وقانون نيوزيلندا قانونًا واجب التطبيق، ويعرض موقع TensorStack التطبيق Amuse بوصفه تطبيقه المرجعي. لم تتواصل",
          "يعرض GitHub خمسة إصدارات بين 27 نوفمبر و19 ديسمبر 2026، من 4.0.0 إلى 4.4.0. وبحسب ملاحظات الإصدار أضاف الإصدار 4.4.0 توليد الصور والموسيقى والفيديو على وحدات Ryzen AI NPU وحسّن Inpaint وOutpaint وImage Edit."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Amuse",
        "numberedItems": [
          "افتح [أحدث إصدار](https://github.com/saddam213/AmuseAI/releases/latest) ونزّل مثبّت Amuse من قسم Assets.",
          "شغّل المثبّت ثم افتح Amuse من قائمة ابدأ.",
          "وافق على إخلاء المسؤولية واختر مجلد النماذج على قرص فيه مساحة كبيرة (يفضّل SSD سريع).",
          "أبقِ **Quick Install** (يختار CUDA لبطاقات NVIDIA وVulkan لبطاقات AMD وIntel) أو افتح **Custom** لاختيار ROCm على بطاقة Radeon حديثة، ثم اضغط **Install**.",
          "افتح **Models** وابحث عن FLUX.2 Klein 4B ونزّله (بحسب المطوّر نحو 10 GB بصيغة Q8_0 و9 GB بصيغة Q4_0).",
          "في **Image** اختر Text to Image والجهاز والنموذج، واضغط **Load**، ثم اكتب الوصف وولّد الصورة."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "العتاد ودعم AMD",
        "content": [
          "**يعمل Amuse على بطاقات NVIDIA وAMD وIntel، ويقول المطوّر إن بطاقات Radeon الأحدث ووحدات Ryzen AI NPU مدعومة مع قيود.** يذكر ملف README معالج رسوميات يدعم Vulkan حدًّا أدنى، وبطاقة NVIDIA RTX أو AMD Radeon حديثة توصيةً، و8 GB من ذاكرة الفيديو للنماذج الصغيرة للصور، و16 GB أو أكثر للفيديو والنماذج الأكبر، و20 GB من المساحة الحرة لبضعة نماذج (ويُوصى بـ 100 GB أو أكثر)."
        ],
        "items": [
          "NVIDIA: ‏CUDA 13 (برنامج التشغيل 580.65 أو أحدث) أو CUDA 12 أو Vulkan؛ ويصف المطوّر CUDA بأنه الخيار الأسرع على بطاقات RTX.",
          "AMD: ‏ROCm على بطاقات Radeon الأحدث للصور والفيديو والنماذج اللغوية، وVulkan لكل ما عداها؛ وبحسب الموقع يختلف الدعم باختلاف معالج الرسوميات وبرنامج التشغيل، وتستخدم نماذج الصوت Vulkan على AMD.",
          "Intel: ‏Vulkan على بطاقات Arc وغيرها من الرسوميات التي تدعم Vulkan، بحسب برنامج تشغيل Vulkan.",
          "Ryzen AI NPU: الدردشة والتفريغ منذ الإصدار 4.3.0، وتوليد الصور والموسيقى والفيديو منذ 4.4.0، على حواسيب مزوّدة بوحدة XDNA 2 NPU وبرنامج تشغيل 32.0.203.311 أو أحدث. ويقول المطوّر إن توليد الصور والموسيقى والفيديو لم يُختبر إلا على Ryzen AI Max+ 395، وإن وحدات NPU الأقدم في سلسلتي Ryzen 7040 و8040 غير مدعومة.",
          "ذاكرة NPU: تستخدم الوحدة ذاكرة الحاسوب العادية؛ ويقول المطوّر إن نماذج الصور والفيديو هي الأكثر طلبًا، من 8 إلى 44 GB.",
          "يعتمد التوافق والسرعة الفعليان، بحسب المطوّر، على طراز معالج الرسوميات وبرنامج التشغيل والواجهة الخلفية."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية التي يشغّلها Amuse",
        "columns": [
          "الاستوديو",
          "عائلات النماذج (من المطوّر)"
        ],
        "rows": [
          {
            "الاستوديو": "الصور",
            "عائلات النماذج (من المطوّر)": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "الاستوديو": "الفيديو",
            "عائلات النماذج (من المطوّر)": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "الاستوديو": "الموسيقى",
            "عائلات النماذج (من المطوّر)": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "الاستوديو": "الكلام والتفريغ",
            "عائلات النماذج (من المطوّر)": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "الاستوديو": "المحادثة والرؤية",
            "عائلات النماذج (من المطوّر)": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "تُنزَّل النماذج من Hugging Face داخل التطبيق، ويمكنك إضافة ملفات GGUF أو Safetensors الخاصة بك أو استخدام مجلد نماذج ComfyUI. ولكل نموذج ترخيصه."
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر والتراخيص",
        "content": [
          "**Amuse مجاني، دون حساب أو رصيد أو اشتراك، بحسب المطوّر.** يسري على التطبيق نفسه ترخيصان: الشيفرة المصدرية بترخيص Apache 2.0، وتُوزَّع الإصدارات المترجمة بموجب Amuse 2.0 License لأنها تضم برمجيات طرف ثالث لها شروطها (ملف README والأسئلة الشائعة لدى المطوّر).",
          "يسمح Amuse 2.0 License، الذي يذكر سطر حقوق النشر فيه TensorStack Limited، بالاستخدام الشخصي والمهني والتجاري، بما فيه الاستخدام الداخلي داخل مؤسسة. ودون إذن كتابي لا يسمح بإعادة توزيع Amuse أو إعادة بيعه أو تضمينه في حزمة، ولا بتقديمه جزءًا من منتج مدفوع أو خدمة مستضافة، ولا بعرض Amuse نفسه في الإعلانات؛ وفي هذه الحالات يشير المطوّر إلى تراخيص تجارية. اقرأ ملف الترخيص ولا تكتفِ بهذا الملخص.",
          "وفي شأن المحتوى المولَّد، يقول الترخيص إن ما تنشئه بـ Amuse ملك لك لأي غرض مشروع، بما فيه الأغراض التجارية مثل الإعلانات المدفوعة، لكن نماذج الذكاء الاصطناعي داخل Amuse لها تراخيصها الخاصة، ويقيّد بعضها الاستخدام التجاري، وأنك مسؤول عن الالتزام بترخيص كل نموذج. ويقول أيضًا إن المطوّر لا يضمن أصالة المخرجات المولَّدة ولا جودتها ولا مشروعيتها، وإنك وحدك المسؤول عن التحقق من توافق المحتوى مع القوانين المعمول بها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية وأسئلة مفتوحة",
        "content": [
          "**يقول المطوّر إن Amuse يشغّل كل نموذج على عتادك الخاص، وإن المطالبات والصور والتسجيلات والمستندات تبقى على حاسوبك، فلا يُرفع شيء ولا يُحتسب ولا يُخزَّن على خادم أحد آخر.** وبحسب الموقع لا يلزم الإنترنت إلا لتنزيل النماذج والواجهات الخلفية والتحديثات ولأدوات اتصال اختيارية مثل البحث في الويب. لا ينشر المشروع صفحة سياسة خصوصية مستقلة، ولذلك فهذه أقوال المطوّر. ما ينبغي وزنه:"
        ],
        "items": [
          "فحص التحديثات: بحسب التوثيق يمكن لـ Amuse أن يفحص GitHub عند التشغيل بحثًا عن إصدار جديد، وإعداد يوقف ذلك.",
          "أدوات الاتصال: بحسب التوثيق ترسل أدوات مثل البحث في الويب أو الطقس أو الأخبار جزءًا من سؤالك إلى خدمة على الإنترنت وتطلب الإذن قبل ذلك، ما لم تسمح بالأدوات الخارجية في الإعدادات.",
          "تأتي النماذج من Hugging Face ولكل منها ترخيصه الخاص؛ راجعه قبل استخدام الصور تجاريًا.",
          "اختُبر توليد الصور والموسيقى والفيديو على وحدة NPU على شريحة واحدة (Ryzen AI Max+ 395) بحسب المطوّر، ولا يذكر الموقع أي شركة أو شخص وراء المشروع."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "أول صورة: حمّل FLUX.2 Klein 4B في Text to Image وصف الموضوع والمكان والإضاءة والأسلوب.",
          "استخدام NPU: على حاسوب Ryzen AI مدعوم اختر الوحدة من **Device** فتظهر نماذجها فقط (يقترح المطوّر Qwen 3.5 4B أول نموذج محادثة).",
          "تعديل صورة: في Inpaint انقر على عنصر لاستبداله أو إزالته.",
          "تفريغ الكلام من ملف أو مباشرة من الميكروفون في استوديو الصوت."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة ومشكلات معروفة",
        "items": [
          "استخدام ROCm لكل النماذج على AMD: تذكر ملاحظات الإصدار 4.4.0 أن Qwen 4 وInkling 2 Mini (Llama.cpp) وKrea2 Raw وIris (Stable Diffusion.cpp) تفشل مع ROCm، فاستخدم Vulkan.",
          "تحميل نموذج أكبر من ذاكرة الفيديو: يقول المطوّر إنه يصبح بطيئًا جدًا. اختر جودة أدنى مثل Q4_0 أو نموذجًا أصغر.",
          "تعذّر تحميل واجهة CUDA: حدّث برنامج تشغيل NVIDIA (يتطلب CUDA 13 الإصدار 580.65 فأحدث) أو ثبّت Vulkan.",
          "فشل تثبيت الواجهة الخلفية على ويندوز 11: شغّل Amuse بصلاحيات المسؤول وأعد التثبيت من **Home → Manage Environments**.",
          "تعذّر تشغيل الفيديو أو الصوت: أضف Windows Media Player Legacy من الميزات الاختيارية.",
          "البحث عن خيارات NPU في معالجات Ryzen 7040 أو 8040: يقول المطوّر إن هذه الوحدات الأقدم غير مدعومة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse مقابل البدائل",
        "content": [
          "هذه أدوات الصور من الدليل هي المقارنة الطبيعية على حاسوب ويندوز. يجمع Amuse عدة استوديوهات في مثبّت واحد ولا يذكر محرّر عقد؛ وتختلف الأدوات الأخرى في أسلوب العمل."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "نموذج السعر والترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Amuse",
            "المنصات": "ويندوز",
            "نموذج السعر والترخيص": "مجاني، الشيفرة Apache 2.0",
            "الفرق الرئيسي": "صور وفيديو وصوت ونص في تطبيق واحد"
          },
          {
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Mac وويندوز ولينكس",
            "نموذج السعر والترخيص": "مجاني، GPL-3.0",
            "الفرق الرئيسي": "محرّر عقد؛ إعداد أكثر"
          },
          {
            "التطبيق": "[InvokeAI](/ar/power-local-llm/invokeai-review)",
            "المنصات": "ويندوز وMac ولينكس",
            "نموذج السعر والترخيص": "مجاني ذاتي الاستضافة، Apache 2.0",
            "الفرق الرئيسي": "لوحة موحّدة بطبقات"
          },
          {
            "التطبيق": "[Easy Diffusion](/ar/power-local-llm/easy-diffusion-review)",
            "المنصات": "ويندوز وMac ولينكس",
            "نموذج السعر والترخيص": "مجاني، ترخيص خاص",
            "الفرق الرئيسي": "مثبّت Stable Diffusion بنقرة واحدة"
          },
          {
            "التطبيق": "[StableSwarmUI](/ar/power-local-llm/stableswarmui-review)",
            "المنصات": "ويندوز ولينكس",
            "نموذج السعر والترخيص": "مجاني، MIT",
            "الفرق الرئيسي": "واجهة ويب فوق ComfyUI، عدة GPU"
          }
        ],
        "note": "تتغير ميزات وأسعار الأطراف الأخرى؛ تحقق من كل مشروع قبل أن تقرر."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "من يقف وراء Amuse؟",
            "a": "لا يذكر موقع Amuse أي شركة أو شخص. مشروع GitHub تحت حساب المستخدم saddam213، وملف ترخيص الإصدارات المترجمة يذكر TensorStack Limited صاحبةً لحقوق النشر وقانون نيوزيلندا، ويصف موقع TensorStack التطبيق Amuse بأنه تطبيقه المرجعي. لم تتحقق"
          },
          {
            "q": "هل يستطيع Amuse استخدام NPU والبطاقة الرسومية معًا؟",
            "a": "نعم بحسب المطوّر: تستخدم وحدة NPU ذاكرة الحاسوب العادية، فيمكنك المحادثة عليها بينما تولّد البطاقة صورة، أو العكس."
          },
          {
            "q": "هل يعمل Amuse على بطاقات AMD؟",
            "a": "بحسب المطوّر، نعم: تستخدم بطاقات Radeon الأحدث ROCm للصور والفيديو والنماذج اللغوية، ويغطي Vulkan بطاقات AMD الأخرى، ويختلف الدعم باختلاف معالج الرسوميات وبرنامج التشغيل. كما يمكن لحواسيب Ryzen AI المزوّدة بوحدة XDNA 2 NPU تشغيل الدردشة والتفريغ، ومنذ الإصدار 4.4.0 نماذج الصور والموسيقى والفيديو، على وحدة NPU."
          },
          {
            "q": "هل Amuse مجاني، وهل يمكنني استخدام الصور تجاريًا؟",
            "a": "بحسب المطوّر، Amuse مجاني. يقول الترخيص إن المحتوى الذي تنشئه ملك لك لأي غرض مشروع، بما فيه التجاري، لكن لكل نموذج ترخيصه الخاص ويقيّد بعضها الاستخدام التجاري، فتحقق من النموذج الذي استخدمته."
          },
          {
            "q": "هل يعمل Amuse على Mac أو لينكس؟",
            "a": "لا. يذكر المطوّر أنه لا يوجد حاليًا إصدار لـ macOS أو لينكس؛ فهو تطبيق أصلي لويندوز."
          },
          {
            "q": "هل يرسل Amuse مطالباتي إلى أي مكان؟",
            "a": "يقول المطوّر إن التوليد يعمل بالكامل على حاسوبك وإن المطالبات والصور والتسجيلات والمستندات تبقى هناك. تُنزَّل النماذج والواجهات الخلفية والتحديثات، وترسل أدوات الاتصال الاختيارية مثل البحث في الويب جزءًا من سؤال إلى خدمة على الإنترنت وتطلب الإذن أولًا."
          },
          {
            "q": "كم ذاكرة فيديو يحتاج Amuse؟",
            "a": "يذكر المطوّر 8 GB للنماذج الصغيرة للصور ويوصي بـ 16 GB أو أكثر للفيديو والنماذج الأكبر؛ وتساعد مستويات الجودة الأدنى (Q4 وQ8) وأوضاع الذاكرة على إدخال النماذج الأكبر في بطاقات أصغر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يبدو Amuse خيارًا مجانيًا معقولًا للتجربة إن كنت تستخدم ويندوز 10 أو 11 على حاسوب ببطاقة رسوميات NVIDIA أو AMD أو Intel بذاكرة 8 GB أو أكثر، أو على حاسوب Ryzen AI، وتريد أدوات الصور والفيديو والموسيقى والصوت والدردشة في مثبّت واحد ودون حساب.",
          "التحفظات: ويندوز فقط، ويُوصى بـ 16 GB أو أكثر من ذاكرة الفيديو للفيديو، واختبر المطوّر توليد الصور على وحدة NPU على شريحة واحدة، ولا يذكر الموقع أي شركة، وأقوال السرعة والخصوصية صادرة عن المطوّر. اقرأ ترخيص كل نموذج قبل الاستخدام التجاري؛ وإن احتجت إلى محرّر عقد أو نظام تشغيل آخر فقارن البدائل أعلاه."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Amuse](https://amuse-ai.com) — الميزات والعتاد والأسئلة الشائعة وبيان المعالجة المحلية.",
          "[Amuse على GitHub](https://github.com/saddam213/AmuseAI) — الشيفرة المصدرية وREADME ومتطلبات النظام وترخيص Apache 2.0.",
          "[إصدارات Amuse](https://github.com/saddam213/AmuseAI/releases) — الإصدار 4.4.0 الصادر في 19 ديسمبر 2026 وملاحظات الإصدار.",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — ترخيص الإصدارات المترجمة والمحتوى المولَّد والقانون واجب التطبيق.",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — متطلبات وحدة NPU والعتاد المختبَر.",
          "[TensorStack](https://www.tensorstack.ai/) — حزمة SDK التي يقوم عليها Amuse والتي تعرضه بوصفه تطبيقها المرجعي.",
          "[وثائق Amuse: التثبيت](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[وثائق Amuse: التشغيل الأول](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[وثائق Amuse: أول صورة](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review) — البديل القائم على العقد لويندوز وMac ولينكس.",
          "[مراجعة InvokeAI](/ar/power-local-llm/invokeai-review) — استوديو صور بلوحة رسم لويندوز وMac ولينكس.",
          "[مراجعة Easy Diffusion](/ar/power-local-llm/easy-diffusion-review) — مثبّت Stable Diffusion بنقرة واحدة بواجهة في المتصفح.",
          "[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Image & Video Generation",
    "heroImage": "/images/amuse-review-hero-ko.webp",
    "title": "Amuse AI 리뷰: Ryzen AI NPU로 이미지·영상 생성",
    "seoTitle": "Amuse AI 리뷰: Ryzen AI NPU로 이미지·영상 생성",
    "intro": "Amuse는 이미지, 영상, 음악, 음성, 채팅을 로컬 AI로 처리하는 무료 Windows 앱입니다. 개발자에 따르면 4.4.0 버전부터 AMD Ryzen AI PC의 NPU에서 이미지·음악·영상을 생성해 그래픽카드를 비워 둘 수 있는 점이 특징입니다.",
    "metaDescription": "Amuse AI 리뷰: AMD Ryzen AI NPU나 그래픽카드로 이미지·음악·영상을 만드는 무료 Windows 앱입니다. 설치 단계, 하드웨어 요건, 자주 겪는 문제를 정리했습니다.",
    "twitterDescription": "Amuse AI 리뷰: AMD Ryzen AI NPU와 NVIDIA·AMD·Intel 그래픽카드에서 이미지·음악·영상 모델을 실행하는 무료 로컬 스튜디오.",
    "audience": "NVIDIA·AMD·Intel 그래픽카드를 갖춘 Windows PC 또는 Ryzen AI PC 사용자로서, 계정이나 구독 없이 이미지, 영상, 음악, 음성, 채팅을 한곳에서 쓸 수 있는 무료 로컬 스튜디오를 찾는 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Amuse review",
    "targetKeywords": [
      "amuse ai 리뷰",
      "amuse ai 다운로드",
      "amuse ai amd",
      "로컬 ai 이미지 생성 windows",
      "무료 ai 영상 생성 windows",
      "ryzen ai npu 이미지 생성"
    ],
    "current_models_mentioned": [
      "FLUX.2 Klein",
      "FLUX.3 Klein",
      "Qwen Image",
      "Z-Image",
      "Wan 2.2",
      "Stable Diffusion 3.5",
      "HunyuanVideo 1.5",
      "LTX-2.5",
      "ACE-Step v1.5",
      "Qwen 3.8",
      "Gemma 4"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Ryzen AI Max+ 395",
      "8 GB VRAM",
      "16 GB VRAM"
    ],
    "leadAnswerBlock": "**Amuse는 AMD Ryzen AI PC(XDNA 2)의 NPU에서 이미지·음악·영상을 만들어 그래픽카드를 비워 둘 수 있습니다([개발자 설명](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md)).** NVIDIA·AMD·Intel 그래픽카드에서도 쓰는 무료 스튜디오로 이미지, 영상, 오디오, 채팅 기능이 있으며 Python 설정이 필요 없습니다. 이 리뷰는 2026년 12월 19일 공개된 4.4.0 버전을 다룹니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Windows에서 로컬로 이미지와 영상을 만들 때 Amuse AI를 써 볼 만한가요?",
        "answer": "네. Ryzen AI PC나 비디오 메모리 8GB 이상의 그래픽카드가 있다면 써 볼 만합니다. 개발자에 따르면 무료이고 Python 없이 백엔드를 설치하며, 4.4.0부터 Ryzen AI NPU에서 이미지·음악·영상 모델을 실행합니다.",
        "bullets": [
          "먼저 하드웨어를 확인하세요: Windows 10(1809 이상) 또는 11, Vulkan 지원 GPU, 작은 이미지 모델은 VRAM 8GB, 영상은 16GB 이상.",
          "NPU의 이미지·영상에는 XDNA 2 프로세서와 32.0.203.311 이상 드라이버가 필요하며, 개발자는 Ryzen AI Max+ 395에서 테스트했습니다.",
          "공식 GitHub 릴리스 페이지에서 내려받고 상업적 사용 전에 모델별 라이선스를 읽으세요."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Amuse 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Amuse란",
        "anchor": "what-is-amuse"
      },
      {
        "label": "Amuse 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어와 AMD 지원",
        "anchor": "hardware"
      },
      {
        "label": "Amuse가 실행하는 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "pricing"
      },
      {
        "label": "개인정보 보호와 열린 질문",
        "anchor": "privacy"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수와 알려진 문제",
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
            "text": "Amuse는 개발자에 따르면 내 그래픽카드 또는 Ryzen AI NPU에서 오픈 모델로 이미지, 영상, 음악, 음성, 텍스트를 생성하는 무료 Windows 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "Windows용 프로그램을 하나 설치하고 원하는 AI 모델을 내려받으면, 개발자 설명에 따르면 클라우드 서비스가 아니라 내 PC가 직접 이미지와 클립을 만듭니다."
          }
        ],
        "items": [
          "특징: 개발자에 따르면 AMD Ryzen AI NPU에서 이미지·음악·영상을 생성합니다(현재까지 Ryzen AI Max+ 395에서 테스트).",
          "가격: 무료(개발자 설명). 소스 코드는 Apache 2.0이며, 컴파일된 릴리스에는 Amuse 2.0 License가 적용되고, 내려받는 각 모델에는 별도의 라이선스가 있습니다.",
          "개발자에 따른 요구 사항: Windows 10(1809 이상) 또는 Windows 11(64비트). 작은 이미지 모델에는 비디오 메모리 8GB, 영상에는 16GB 이상 권장. 설치 프로그램은 약 400MB이며 일부 모델에는 약 20GB의 여유 디스크 공간이 필요합니다.",
          "개발자에 따른 하드웨어: NVIDIA(CUDA 또는 Vulkan), AMD(최신 Radeon은 ROCm, 그 밖에는 Vulkan), Intel(Vulkan). 버전 4.4.0부터 Ryzen AI NPU의 이미지·음악·영상 모델도 지원하며, 개발자는 이를 한 가지 칩에서 테스트했습니다.",
          "스튜디오: 이미지(텍스트, 이미지, 편집, 인페인트, 아웃페인트), 영상, 오디오(음악, 음성, 음성 복제, 받아쓰기), 도구를 쓰는 텍스트 채팅. FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion, ACE-Step 등의 모델 계열을 다룹니다.",
          "개발 주체: 웹사이트에는 회사 이름이 없습니다. GitHub 프로젝트는 사용자 계정 saddam213 아래에 있으며, 라이선스 파일은 저작권자로 TensorStack Limited를, 준거법으로 뉴질랜드 법을 명시합니다.",
          "Windows 전용: 개발자에 따르면 macOS나 Linux 버전은 없습니다. GitHub에는 2026년 11월 27일부터 12월 19일까지 다섯 차례의 릴리스가 올라와 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Amuse를 직접 테스트하지 않았습니다. 이 리뷰는 개발자의 웹사이트, 문서, 릴리스 페이지를 근거로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Amuse 받기",
        "content": [
          "**Windows용 무료 다운로드입니다. 개발자에 따르면 macOS나 Linux 버전은 없습니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[amuse-ai.com](https://amuse-ai.com)"
          },
          {
            "항목": "다운로드(GitHub 릴리스)",
            "링크": "[Amuse 릴리스](https://github.com/saddam213/AmuseAI/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)"
          },
          {
            "항목": "문서",
            "링크": "[Amuse 문서](https://www.amuse-ai.com/docs)"
          },
          {
            "항목": "컴파일된 릴리스의 라이선스",
            "링크": "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE)"
          }
        ],
        "note": "요구 사항: Windows 10(1809 이상) 또는 Windows 11(64비트), 그리고 Vulkan을 지원하는 GPU. 웹사이트에 따르면 설치 프로그램은 약 400MB입니다. 처음 실행하면 설정 창이 내 하드웨어에 맞는 백엔드를 설치합니다. 개발자에 따르면 Windows 11에서 백엔드 설치가 실패하면 앱을 관리자 권한으로 실행해야 할 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Amuse"
        ],
        "rows": [
          {
            "항목": "버전",
            "Amuse": "4.4.0"
          },
          {
            "항목": "최종 업데이트",
            "Amuse": "2026년 12월 19일(GitHub 릴리스)"
          },
          {
            "항목": "소스 코드 라이선스",
            "Amuse": "Apache 2.0"
          },
          {
            "항목": "컴파일된 릴리스 라이선스",
            "Amuse": "Amuse 2.0 License"
          },
          {
            "항목": "운영체제",
            "Amuse": "Windows 10(1809+) 및 11"
          },
          {
            "항목": "실행 위치",
            "Amuse": "내 PC: GPU 또는 Ryzen AI NPU(개발자 설명)"
          },
          {
            "항목": "오프라인 사용",
            "Amuse": "가능, 모델 다운로드 후(개발자 설명)"
          },
          {
            "항목": "인페인팅",
            "Amuse": "가능, 인페인트와 아웃페인트"
          },
          {
            "항목": "영상 생성",
            "Amuse": "가능"
          },
          {
            "항목": "로컬 API 서버",
            "Amuse": "언급 없음"
          },
          {
            "항목": "비디오 메모리(개발자)",
            "Amuse": "8GB부터, 영상은 16GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-amuse",
        "title": "Amuse란",
        "content": [
          "**이미지, 영상, 오디오, 텍스트 생성과 마무리용 편집 도구를 한데 묶은 Windows 데스크톱 스튜디오입니다.** 개발자에 따르면 오픈 모델을 네이티브 백엔드(stable-diffusion.cpp, llama.cpp, audio.cpp, ONNX Runtime, NPU용 FastFlowLM)에서 실행하며, 백엔드는 처음 실행할 때 내 하드웨어에 맞게 내려받으므로 Python 환경을 설치할 필요가 없습니다.",
          "이미지 스튜디오는 텍스트에서 이미지, 이미지에서 이미지, 일상적인 말로 하는 이미지 편집, 인페인트, 아웃페인트, 그림에서 이미지, 업스케일, 깊이·윤곽·포즈 추출을 다루며 LoRA와 ControlNet을 지원합니다. 영상 스튜디오는 텍스트·이미지·영상에서 영상 생성, 프레임에서 프레임, 업스케일, 프레임 보간, 타임라인 편집기를 다룹니다. 오디오 스튜디오는 음악, 음성, 효과음을 만들고 음성을 복제하며 음성을 받아씁니다. 텍스트 스튜디오는 문서와 이미지를 읽고 웹 검색, 계산기, MCP 서버 같은 도구를 호출할 수 있는 언어 모델과 채팅합니다.",
          "개발자가 밝힌 모델 계열에는 FLUX, Qwen Image, Z-Image, Wan, Stable Diffusion, HunyuanVideo, LTX, ACE-Step, Stable Audio, Qwen, Gemma 등이 있습니다. 모델은 선택한 품질 수준(Q4, Q8, 전체 정밀도)으로 Hugging Face에서 내려받으며, 직접 가진 Safetensors, GGUF, ONNX 파일을 추가하거나 ComfyUI 폴더의 모델을 재사용할 수도 있습니다. 인터페이스는 한국어를 포함한 9개 언어로 제공됩니다.",
          "웹사이트에는 회사나 개인의 이름이 없고, TensorStack을 기반으로 언급합니다. GitHub 프로젝트는 사용자 계정 saddam213 아래에 있고, 컴파일된 릴리스의 라이선스 파일은 저작권자로 TensorStack Limited를, 준거법으로 뉴질랜드 법을 명시하며, TensorStack 사이트는 Amuse를 자사의 참조 앱으로 소개합니다.",
          "GitHub에는 2026년 11월 27일부터 12월 19일까지 4.0.0에서 4.4.0까지 다섯 차례의 릴리스가 올라와 있습니다. 릴리스 노트에 따르면 버전 4.4.0은 Ryzen AI NPU에서의 이미지·음악·영상 생성을 추가하고 Inpaint, Outpaint, Image Edit를 개선했습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Amuse 설치 방법",
        "numberedItems": [
          "[최신 릴리스](https://github.com/saddam213/AmuseAI/releases/latest)를 열고 Assets에서 Amuse 설치 파일을 내려받습니다.",
          "설치 파일을 실행하고 시작 메뉴에서 Amuse를 켭니다.",
          "안내 문구에 동의한 뒤 여유 공간이 많은 드라이브(빠른 SSD 권장)에 모델 폴더를 지정합니다.",
          "**Quick Install**(NVIDIA는 CUDA, AMD와 Intel은 Vulkan)을 그대로 두거나 **Custom**에서 최신 Radeon용 ROCm을 고른 뒤 **Install**을 누릅니다.",
          "**Models**에서 FLUX.2 Klein 4B를 검색해 내려받습니다(개발자 기준 Q8_0 약 10GB, Q4_0 약 9GB).",
          "**Image**에서 Text to Image, 장치, 모델을 고르고 **Load**를 누른 뒤 프롬프트를 입력해 생성합니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어와 AMD 지원",
        "content": [
          "**Amuse는 NVIDIA, AMD, Intel 그래픽카드에서 동작하며, 개발자에 따르면 최신 Radeon과 Ryzen AI NPU도 제한적으로 지원됩니다.** README는 최소 사양으로 Vulkan을 지원하는 GPU를, 권장으로 NVIDIA RTX 또는 최근의 AMD Radeon을, 작은 이미지 모델에 비디오 메모리 8GB를, 영상과 큰 모델에 16GB 이상을, 일부 모델용으로 여유 디스크 공간 20GB(100GB 이상 권장)를 제시합니다."
        ],
        "items": [
          "NVIDIA: CUDA 13(드라이버 580.65 이상), CUDA 12 또는 Vulkan. 개발자는 RTX 카드에서는 CUDA가 가장 빠르다고 설명합니다.",
          "AMD: 최신 Radeon에서는 이미지, 영상, 언어 모델에 ROCm을, 그 밖에는 Vulkan을 사용합니다. 웹사이트에 따르면 지원 여부는 GPU와 드라이버에 따라 다르며, 오디오 모델은 AMD에서 Vulkan을 씁니다.",
          "Intel: Arc 등 Vulkan을 지원하는 그래픽에서 Vulkan을 사용하며, Vulkan 드라이버에 따라 달라집니다.",
          "Ryzen AI NPU: 채팅과 받아쓰기는 버전 4.3.0부터, 이미지·음악·영상 생성은 4.4.0부터, XDNA 2 NPU와 드라이버 32.0.203.311 이상을 갖춘 PC에서 가능합니다. 개발자에 따르면 이미지·음악·영상 생성은 Ryzen AI Max+ 395에서만 테스트되었고, Ryzen 7040·8040 시리즈의 이전 세대 NPU는 지원되지 않습니다.",
          "NPU 메모리: NPU는 PC의 일반 RAM을 씁니다. 개발자에 따르면 이미지·영상 모델이 가장 많이 필요하며 8~44GB입니다.",
          "개발자에 따르면 실제 호환성과 속도는 GPU 모델, 드라이버, 백엔드에 따라 달라집니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Amuse가 실행하는 로컬 모델",
        "columns": [
          "스튜디오",
          "모델 계열(개발자 목록)"
        ],
        "rows": [
          {
            "스튜디오": "이미지",
            "모델 계열(개발자 목록)": "FLUX, Qwen Image, Z-Image, Stable Diffusion XL / 3.5"
          },
          {
            "스튜디오": "영상",
            "모델 계열(개발자 목록)": "Wan 2.1 / 2.2, LTX-2.3 / 2.5, HunyuanVideo 1.5, MiniMax H3"
          },
          {
            "스튜디오": "음악",
            "모델 계열(개발자 목록)": "ACE-Step v1.5, Stable Audio 3, MiniMax Music 3"
          },
          {
            "스튜디오": "음성·전사",
            "모델 계열(개발자 목록)": "Whisper Large v3 Turbo, Parakeet, Qwen3 TTS, Chatterbox Turbo"
          },
          {
            "스튜디오": "채팅·비전",
            "모델 계열(개발자 목록)": "Qwen 3.0–4, Gemma 4, GPT-OSS 20B / 120B, Granite 4.2, Mistral Small 4"
          }
        ],
        "note": "모델은 앱 안에서 Hugging Face에서 내려받습니다. 직접 가진 GGUF·Safetensors 파일이나 ComfyUI 모델 폴더도 사용할 수 있습니다. 라이선스는 모델마다 다릅니다."
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": [
          "**개발자에 따르면 Amuse는 무료이며 계정, 크레딧, 구독이 없습니다.** 앱 자체에는 두 가지 라이선스가 적용됩니다. 소스 코드는 Apache 2.0이고, 컴파일된 릴리스는 자체 조건이 있는 서드파티 소프트웨어를 포함하므로 Amuse 2.0 License로 배포됩니다(개발자의 README와 FAQ).",
          "저작권 표시에 TensorStack Limited를 명시한 Amuse 2.0 License는 개인, 업무, 사업 목적의 사용과 조직 내부 사용을 허용합니다. 서면 허가 없이는 Amuse를 재배포, 재판매, 번들로 묶는 것, 유료 제품이나 호스팅 서비스의 일부로 제공하는 것, Amuse 자체를 광고에 내세우는 것을 허용하지 않으며, 이런 경우에는 개발자가 상업용 라이선스를 안내합니다. 이 요약에 의존하지 말고 라이선스 파일을 직접 읽으십시오.",
          "생성 콘텐츠에 관해 라이선스는 Amuse로 만든 결과물을 유료 광고 같은 상업적 목적을 포함해 모든 적법한 목적에 쓸 수 있다고 밝힙니다. 다만 Amuse 안의 AI 모델에는 각자의 라이선스가 있고 일부는 상업적 사용을 제한하므로, 각 모델의 라이선스를 지킬 책임은 사용자에게 있다고 합니다. 또한 개발자는 생성 결과의 독창성, 품질, 적법성을 보증하지 않으며, 콘텐츠가 관련 법규에 맞는지 확인할 책임은 전적으로 사용자에게 있다고 밝힙니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 열린 질문",
        "content": [
          "**개발자는 Amuse가 모든 모델을 내 하드웨어에서 실행하며, 프롬프트, 이미지, 녹음, 문서가 내 PC에 머물고 다른 사람의 서버에 업로드되거나 측정되거나 저장되는 일이 없다고 말합니다.** 웹사이트에 따르면 인터넷은 모델, 백엔드, 업데이트를 내려받을 때와 웹 검색 같은 선택형 온라인 도구를 쓸 때만 필요합니다. 프로젝트는 별도의 개인정보 처리방침 페이지를 공개하지 않으며 따라서 이는 개발자의 설명입니다. 따져 볼 점:"
        ],
        "items": [
          "업데이트 확인: 문서에 따르면 Amuse는 시작할 때 GitHub에서 새 버전이 있는지 확인할 수 있으며, 설정에서 끌 수 있습니다.",
          "온라인 도구: 문서에 따르면 웹 검색, 날씨, 뉴스 같은 도구는 질문의 일부를 온라인 서비스로 보내며, 설정에서 외부 도구를 허용하지 않은 한 보내기 전에 먼저 묻습니다.",
          "모델은 Hugging Face에서 내려받으며 각각 별도의 라이선스가 있으니, 이미지를 상업적으로 쓰기 전에 확인하십시오.",
          "개발자에 따르면 NPU의 이미지·음악·영상 생성은 한 가지 칩(Ryzen AI Max+ 395)에서 테스트되었고, 웹사이트에는 프로젝트 뒤의 회사나 개인 이름이 없습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "첫 이미지: Text to Image에서 FLUX.2 Klein 4B를 불러오고 피사체, 배경, 조명, 스타일을 적습니다.",
          "NPU 사용: 지원되는 Ryzen AI PC에서 **Device**로 NPU를 고르면 NPU용 모델만 표시됩니다(첫 채팅 모델로 개발자는 Qwen 3.5 4B를 권합니다).",
          "사진 편집: Inpaint에서 대상을 클릭해 바꾸거나 지웁니다.",
          "오디오 스튜디오에서 파일이나 마이크 음성을 실시간으로 전사합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수와 알려진 문제",
        "items": [
          "AMD에서 모든 모델에 ROCm 사용: 4.4.0 릴리스 노트에 따르면 Qwen 4와 Inkling 2 Mini(Llama.cpp), Krea2 Raw와 Iris(Stable Diffusion.cpp)는 ROCm에서 실패합니다. Vulkan을 쓰세요.",
          "VRAM보다 큰 모델 불러오기: 개발자에 따르면 매우 느려집니다. Q4_0 같은 낮은 품질이나 작은 모델을 고르세요.",
          "CUDA 백엔드가 로드되지 않음: NVIDIA 드라이버를 업데이트하거나(CUDA 13은 580.65 이상) Vulkan을 설치합니다.",
          "Windows 11에서 백엔드 설치 실패: 관리자 권한으로 실행한 뒤 **Home → Manage Environments**에서 다시 설치합니다.",
          "영상·오디오가 재생되지 않음: 선택적 기능에서 Windows Media Player Legacy를 추가합니다.",
          "Ryzen 7040·8040에서 NPU 옵션 찾기: 개발자에 따르면 이 구형 NPU는 지원되지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Amuse와 대안 비교",
        "content": [
          "Windows PC에서는 디렉터리의 다음 이미지 도구가 자연스러운 비교 대상입니다. Amuse는 여러 스튜디오를 하나의 설치 프로그램에 묶었고 노드 편집기는 언급하지 않으며, 다른 도구들은 작업 방식이 다릅니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 모델과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Amuse",
            "플랫폼": "Windows",
            "가격 모델과 라이선스": "무료, 소스 Apache 2.0",
            "주요 차이": "이미지·영상·오디오·텍스트를 한 앱에"
          },
          {
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 모델과 라이선스": "무료, GPL-3.0",
            "주요 차이": "노드 편집기, 설정이 더 많음"
          },
          {
            "앱": "[InvokeAI](/ko/power-local-llm/invokeai-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "자체 호스팅 무료, Apache 2.0",
            "주요 차이": "레이어가 있는 통합 캔버스"
          },
          {
            "앱": "[Easy Diffusion](/ko/power-local-llm/easy-diffusion-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "무료, 자체 라이선스",
            "주요 차이": "원클릭 Stable Diffusion 설치"
          },
          {
            "앱": "[StableSwarmUI](/ko/power-local-llm/stableswarmui-review)",
            "플랫폼": "Windows, Linux",
            "가격 모델과 라이선스": "무료, MIT",
            "주요 차이": "ComfyUI 기반 웹 UI, 멀티 GPU"
          }
        ],
        "note": "다른 제품의 기능과 가격은 바뀝니다. 결정하기 전에 각 프로젝트를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Amuse는 누가 만드나요?",
            "a": "Amuse 웹사이트에는 회사나 개인의 이름이 없습니다. GitHub 프로젝트는 사용자 계정 saddam213 아래에 있고, 컴파일된 릴리스의 라이선스 파일은 저작권자로 TensorStack Limited를, 준거법으로 뉴질랜드 법을 명시하며, TensorStack 사이트는 Amuse를 참조 앱이라고 부릅니다."
          },
          {
            "q": "Amuse는 NPU와 그래픽카드를 동시에 쓸 수 있나요?",
            "a": "개발자에 따르면 가능합니다. NPU는 PC의 일반 메모리를 사용하므로 그래픽카드가 이미지를 만드는 동안 NPU에서 채팅하거나 반대로도 할 수 있습니다."
          },
          {
            "q": "Amuse는 AMD 그래픽카드에서 동작하나요?",
            "a": "개발자에 따르면 동작합니다. 최신 Radeon은 이미지, 영상, 언어 모델에 ROCm을 쓰고, 다른 AMD 카드는 Vulkan으로 동작하며, 지원 여부는 GPU와 드라이버에 따라 다릅니다. XDNA 2 NPU를 갖춘 Ryzen AI PC에서는 채팅과 받아쓰기에 더해, 버전 4.4.0부터 이미지·음악·영상 모델도 NPU에서 실행할 수 있습니다."
          },
          {
            "q": "Amuse는 무료인가요? 이미지를 상업적으로 써도 되나요?",
            "a": "개발자 설명에 따르면 Amuse는 무료입니다. 라이선스는 만든 콘텐츠를 상업적 용도를 포함해 모든 적법한 목적에 쓸 수 있다고 밝히지만, 각 모델에는 별도의 라이선스가 있고 일부는 상업적 사용을 제한하므로 사용한 모델을 확인하십시오."
          },
          {
            "q": "Amuse는 Mac이나 Linux에서 동작하나요?",
            "a": "아니요. 개발자는 현재 macOS나 Linux 버전이 없으며 네이티브 Windows 애플리케이션이라고 밝힙니다."
          },
          {
            "q": "Amuse는 내 프롬프트를 어딘가로 보내나요?",
            "a": "개발자는 생성이 전적으로 내 PC에서 실행되며 프롬프트, 이미지, 녹음, 문서가 거기에 머문다고 말합니다. 모델, 백엔드, 업데이트는 내려받으며, 웹 검색 같은 선택형 온라인 도구는 질문의 일부를 온라인 서비스로 보내되 먼저 묻습니다."
          },
          {
            "q": "Amuse에는 비디오 메모리가 얼마나 필요한가요?",
            "a": "개발자에 따르면 작은 이미지 모델에는 8GB, 영상과 큰 모델에는 16GB 이상을 권장합니다. 낮은 품질 수준(Q4, Q8)과 메모리 모드는 큰 모델을 작은 카드에 맞추는 데 도움이 됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "비디오 메모리 8GB 이상의 NVIDIA·AMD·Intel 그래픽카드를 갖춘 Windows 10 또는 11 PC, 또는 Ryzen AI PC에서 이미지, 영상, 음악, 음성, 채팅 도구를 계정 없이 하나의 설치 프로그램으로 쓰고 싶다면, Amuse는 무료로 써 볼 만한 합리적인 선택지로 보입니다.",
          "유의할 점은 다음과 같습니다. Windows 전용이고, 영상에는 16GB 이상의 비디오 메모리가 권장되며, NPU의 이미지 생성은 개발자가 한 가지 칩에서만 테스트했고, 웹사이트에 회사 이름이 없으며, 속도와 개인정보 보호에 관한 설명은 개발자가 밝힌 것입니다. 상업적으로 쓰기 전에 각 모델의 라이선스를 읽으십시오. 노드 편집기나 다른 운영체제가 필요하다면 위의 대안과 비교하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Amuse 웹사이트](https://amuse-ai.com) — 기능, 하드웨어, FAQ, 로컬 처리에 관한 설명.",
          "[GitHub의 Amuse](https://github.com/saddam213/AmuseAI) — 소스 코드, README, 시스템 요구 사항, Apache 2.0 라이선스.",
          "[Amuse 릴리스](https://github.com/saddam213/AmuseAI/releases) — 2026년 12월 19일의 버전 4.4.0과 릴리스 노트.",
          "[Amuse 2.0 License](https://github.com/saddam213/AmuseAI/blob/master/AMUSELICENSE) — 컴파일된 릴리스의 라이선스, 생성 콘텐츠, 준거법.",
          "[Running on a Ryzen AI NPU](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/ryzen-ai-npu.md) — NPU 요구 사항과 테스트된 하드웨어.",
          "[TensorStack](https://www.tensorstack.ai/) — Amuse의 기반이 되는 SDK로, Amuse를 참조 앱으로 소개합니다.",
          "[Amuse 문서: 설치](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/installation.md)",
          "[Amuse 문서: 첫 실행](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/first-run.md)",
          "[Amuse 문서: 첫 이미지](https://github.com/saddam213/AmuseAI/blob/master/docs/getting-started/your-first-image.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review) — Windows, Mac, Linux에서 쓰는 노드 기반 대안.",
          "[InvokeAI 리뷰](/ko/power-local-llm/invokeai-review) — Windows, Mac, Linux용 캔버스형 이미지 스튜디오.",
          "[Easy Diffusion 리뷰](/ko/power-local-llm/easy-diffusion-review) — 브라우저 화면으로 쓰는 원클릭 Stable Diffusion 설치 프로그램.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
