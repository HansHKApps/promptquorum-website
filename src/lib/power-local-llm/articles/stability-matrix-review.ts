// Stability Matrix Review: free desktop package manager and launcher for local Stable Diffusion UIs (ComfyUI, Automatic1111, Forge, InvokeAI and more) on Windows, macOS and Linux
// Slug: stability-matrix-review
// Companion to: pinokio-review (other launcher), comfyui-review, invokeai-review, automatic1111-review, stable-diffusion-forge-review, easy-diffusion-review (image tools in the directory)
// Facts verified 2026-12-24 against lykos.ai (single-page app; legal pages lykos.ai/legal/eula, /privacy, /terms, /gen-ai-terms; pricing and FAQ strings), github.com/LykosAI/StabilityMatrix (README, LICENSE AGPL-3.0,
// GitHub API: not archived, last push 2026-12-12, release v2.17.0 of 2026-11-24 with assets and notes) and docs.lykos.ai/stability-matrix (installation, first launch, supported packages, hardware support, settings, inference).
// Maker: Lykos, LLC, "a Delaware limited liability company" (Terms), contact address Dover, Delaware (EULA section 17). Statements about local processing, privacy, analytics and compatibility are the maker's (attributed);
// the maker's Privacy Policy (analytics opt-in at first setup) and its settings documentation (analytics enabled by default, opt-out) differ, and the review says so.
// Not hands-on tested, no network capture. No hands-on test page exists, so none is linked. Stale-project warning is OFF (last update 2026-12-12).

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
    "heroImage": "/images/stability-matrix-review-hero-en.webp",
    "title": "Stability Matrix Review: One Model Folder, Many UIs",
    "seoTitle": "Stability Matrix Review: One Model Folder, Many UIs",
    "intro": "Stability Matrix is a free desktop app for Windows, macOS and Linux that installs and launches local image-generation UIs such as ComfyUI and Automatic1111. Its standout: compatible UIs share one model folder, so a large model file does not need a copy for each app.",
    "metaDescription": "Stability Matrix review: one shared model folder for ComfyUI, Automatic1111 and more, installed without setting up Python. Setup, hardware, fixes.",
    "twitterDescription": "Stability Matrix review: a free launcher that gives your Stable Diffusion UIs one shared model folder and installs them without manual Python or Git setup.",
    "audience": "People with an NVIDIA, AMD, Intel Arc or Apple silicon computer who want one free launcher to install, update and switch between local Stable Diffusion UIs without managing Python and Git by hand.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "stability matrix review",
      "stability matrix download",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "local stable diffusion launcher",
      "stable diffusion package manager"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Stability Matrix lets your local image UIs share one model folder, so you download a large model once and use it in every compatible package ([shared folders](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)).** It also installs ComfyUI, Automatic1111 and other UIs with its own Git and Python, and is free according to its maker Lykos. This review covers version 2.17.1, released on 26 December 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Stability Matrix worth trying for running several local Stable Diffusion UIs?",
        "answer": "Yes, if you switch between UIs: compatible packages share one model folder, and the maker says the app bundles Git and Python and installs each UI for you. It is free for the core app.",
        "bullets": [
          "Check the hardware first: Windows 10 or 11, Linux or macOS on Apple silicon, 12 GB of RAM or more, 4 GB of video memory or more and 20 GB of free disk (50 GB recommended), per the maker.",
          "Pick the data folder on a fast drive with plenty of space; portable mode keeps app and data together.",
          "Download only from the official sources and read the licence of every model you get from CivitAI or Hugging Face."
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
        "label": "Get Stability Matrix",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "Set Up Stability Matrix",
        "anchor": "setup"
      },
      {
        "label": "Hardware and Platforms",
        "anchor": "hardware"
      },
      {
        "label": "Which Local Models You Can Manage",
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
        "label": "Common Mistakes and Fixes",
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
            "text": "Stability Matrix lets your local image UIs share one model folder, so you download a large model once and use it in every compatible package (shared folders)."
          },
          {
            "type": "plain-terms",
            "text": "You install one app, pick the image-generation UI you want from a list, and the app downloads and sets it up for you, so you do not install Python or Git by hand."
          }
        ],
        "items": [
          "Standout: compatible UIs share one model folder, so large files are not stored twice.",
          "Price: free for the core app, according to the maker. The source code is AGPL-3.0, the pre-built binaries are covered by the Lykos End User License Agreement, and optional paid memberships add early-access builds and cloud credits.",
          "Platforms: Windows (x64), macOS (Apple silicon only) and Linux (x64, AppImage); the version covered here is 2.17.1 of 26 December 2026, and the repository was last changed on 26 December 2026.",
          "Packages, per the README: ComfyUI, Automatic1111 and its forks, InvokeAI, SD.Next, SwarmUI, video and training UIs; the documentation marks Forge and Fooocus as legacy packages that are no longer actively maintained.",
          "Extras: a shared model folder, a CivitAI and Hugging Face model browser, and an Inference UI that, according to the documentation, sends its work to a ComfyUI backend.",
          "Hardware, per the maker: 12 GB of RAM or more, an NVIDIA or AMD GPU with 4 GB of video memory or more, or Apple silicon, and 20 GB of free disk (50 GB recommended); AMD support is experimental on some packages.",
          "Maker: Lykos, LLC, which its Terms call a Delaware limited liability company. The maker says the app works offline after the downloads."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not tested Stability Matrix hands-on. This review is based on the maker’s website, documentation, legal pages and release pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Stability Matrix",
        "content": [
          "**According to the maker, Stability Matrix is a free download for Windows, macOS on Apple silicon and Linux.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[lykos.ai](https://lykos.ai)"
          },
          {
            "Item": "Download (GitHub releases)",
            "Link": "[Stability Matrix releases](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "Item": "Documentation",
            "Link": "[Stability Matrix docs](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "Item": "End User License Agreement",
            "Link": "[Lykos EULA](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "Per the documentation: on Windows, extract the zip and run StabilityMatrix.exe; on macOS, open the dmg and drag the app to Applications; on Linux, extract the zip, make the AppImage executable and run it. The releases are portable and self-contained, and SmartScreen or Gatekeeper may warn on the first start."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Stability Matrix"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Stability Matrix": "2.17.1"
          },
          {
            "Attribute": "Last updated",
            "Stability Matrix": "26 December 2026 (GitHub release)"
          },
          {
            "Attribute": "Licence of the source code",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "Attribute": "Licence of pre-built binaries",
            "Stability Matrix": "Lykos End User License Agreement"
          },
          {
            "Attribute": "Operating system",
            "Stability Matrix": "Windows, macOS (Apple silicon), Linux"
          },
          {
            "Attribute": "Where it runs (maker)",
            "Stability Matrix": "Your own PC, per the maker"
          },
          {
            "Attribute": "Works offline (maker)",
            "Stability Matrix": "Yes after downloads, per the maker"
          },
          {
            "Attribute": "Online features (maker)",
            "Stability Matrix": "Account, updates, analytics, cloud tools"
          },
          {
            "Attribute": "Video generation",
            "Stability Matrix": "Yes, in the Inference UI (release notes)"
          },
          {
            "Attribute": "Inpainting",
            "Stability Matrix": "Not stated"
          },
          {
            "Attribute": "Local API server",
            "Stability Matrix": "Not stated"
          },
          {
            "Attribute": "RAM and video memory (maker)",
            "Stability Matrix": "12 GB+ RAM; 4 GB+ VRAM"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "What Stability Matrix Is",
        "content": [
          "**It is a package manager and launcher for AI image-generation software, not an image model.** The README calls it a multi-platform package manager for Stable Diffusion with one-click installs and updates, an embedded Git and Python so neither has to be installed globally, and a fully portable data directory that you can move to another drive or computer.",
          "The README lists installable web UIs including Stable Diffusion WebUI (Automatic1111) and its forks, ComfyUI, SwarmUI, InvokeAI, SD.Next, Omnichar Studio and several Fooocus variants, plus the training tools Kohya’s GUI, OneTrainer and FluxGym and CogVideo through CogStudio. The documentation groups them into inference, training and legacy packages and marks Forge and the Fooocus variants as legacy: no longer actively maintained and not recommended for new setups.",
          "A Checkpoint Manager shares model files across all installed packages, and a Model Browser imports models from CivitAI and Hugging Face into the right folder with metadata and previews. The launcher includes a terminal view, a launch-arguments editor and environment variables, and extension management for Automatic1111, ComfyUI, SD Web UI-UX and SD.Next.",
          "The Inference UI is a built-in generation interface with tabs, a prompt editor and project files. The documentation describes Text to Image in detail, lists further tabs, and says Inference needs a compatible backend, typically ComfyUI installed through Stability Matrix; the 2.17.0 release notes add Text to Video and Image to Video tabs, a prompt queue and model categories.",
          "The maker is Lykos, LLC, which its Terms call a Delaware limited liability company, with a contact address in Dover, Delaware. The README says the community translated the interface into many languages, including German, French, Spanish, Portuguese, Japanese, Chinese and Korean. PromptQuorum did not contact the maker."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Set Up Stability Matrix",
        "numberedItems": [
          "Get the build for your system from the [latest release](https://github.com/LykosAI/StabilityMatrix/releases/latest): Windows zip, macOS dmg (Apple silicon) or Linux zip with an AppImage.",
          "Start the app and accept the licence agreement on the welcome screen; it also shows the GPU it detected.",
          "Choose the data directory on a drive with plenty of space (portable mode is on by default).",
          "Open **Packages → Add Package**, pick a UI under the Inference tab and check the PyTorch Index matches your GPU.",
          "Install it, then launch it from the Packages screen.",
          "Add models with the Model Browser or drag your own files into the Checkpoint Manager."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware and Platforms",
        "content": [
          "**The maker lists Windows 10 and 11, Linux and macOS on Apple silicon, with NVIDIA, AMD, Intel Arc and Apple silicon GPUs.** The website FAQ gives 20 GB of free SSD space (50 GB recommended), 12 GB of RAM or more, and an NVIDIA or AMD GPU with 4 GB of video memory or more or Apple silicon, and notes that AMD support is experimental on some packages. Release 2.17.1 ships a Windows x64 zip, a macOS arm64 dmg and a Linux x64 zip; no Intel Mac build is listed."
        ],
        "items": [
          "NVIDIA (Windows, Linux): CUDA; the documentation says the default PyTorch build needs driver version 580 or newer and recommends Turing (RTX 2000 series) or newer cards.",
          "AMD: according to the documentation, Windows uses native ROCm (experimental, selected architectures), ZLUDA for other cards, or DirectML, which it calls broadly compatible but generally slower; Linux uses ROCm and needs a system-level ROCm installation that Stability Matrix does not install.",
          "Intel: per the documentation, IPEX on Intel Arc graphics (Windows, Linux); older integrated Intel graphics are not recognized as IPEX-capable.",
          "Apple silicon: per the documentation, MPS on M1 or newer; Intel Macs are not covered.",
          "CPU: a fallback when no supported GPU is found, which the documentation calls dramatically slower than any GPU backend.",
          "Package limits, per the documentation: kohya_ss is Windows only, Fizgig is NVIDIA only, and ComfyUI-Zluda is a Windows-only AMD path; actual speed and compatibility depend on the package, model and driver."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Which Local Models You Can Manage",
        "columns": [
          "Model type",
          "Shared folder"
        ],
        "rows": [
          {
            "Model type": "Checkpoints and diffusion models",
            "Shared folder": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "Model type": "LoRAs and embeddings",
            "Shared folder": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "Model type": "VAEs and text encoders",
            "Shared folder": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "Model type": "ControlNet and upscalers",
            "Shared folder": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "Per the documentation, the manager imports .safetensors, .ckpt, .pt, .gguf and similar files; whether a package can load a file depends on the package."
      },
      "pricing": {
        "id": "pricing",
        "title": "Price and Licences",
        "content": [
          "**The core app is free, according to the maker, who calls Stability Matrix free and open-source and says membership is entirely optional.** Two licences apply: the source code is AGPL-3.0 (LICENSE file), and the pre-built binaries from lykos.ai, the in-app updater or GitHub Releases come under the Lykos End User License Agreement (EULA), which says it does not limit your open-source rights.",
          "According to the EULA, you may not remove or alter its notices and branding, redistribute modified binaries under the Stability Matrix or Lykos name without permission, or charge money for distributing the application. The EULA also says you own what you create with the tools it manages, that Lykos does not develop or endorse the third-party packages it installs, and that those packages and their models are subject to their own licences, which you must check yourself.",
          "Optional paid memberships exist (Supporter, Insider, Pioneer and Visionary, next to a free Basic tier). According to the maker’s pricing page they add monthly credits for cloud features such as Prompt Amplifier and Image Analyzer, early-access builds, faster model discovery and release credits, and the settings documentation says the Preview and Dev update channels need an active membership. Amounts are loaded from the maker’s billing system and are not repeated here; check the pricing page."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Open Questions",
        "content": [
          "**The maker says Stability Matrix manages and launches packages on your local hardware and, together with its packages, can be used entirely offline once installation and model downloads are done.** The EULA also lists online features: account sign-in, membership checks, anonymized usage analytics, update checks, and Prompt Amplifier and other cloud features that need an account and an internet connection. These are the maker’s statements. What to weigh:"
        ],
        "items": [
          "Analytics: the Privacy Policy (updated 29 November 2026) says analytics are opt-in during first-time setup and can be changed in Settings, while the settings documentation says analytics are enabled by default (opt-out). The EULA lists app version, platform, operating system, GPU information, installed packages and first-time setup choices, while the documentation says no hardware information, model browsing history, personal data or API keys are included. The maker’s documents differ, so check the setting after the first start.",
          "Crash reports: the Privacy Policy says the app includes automated error and crash reporting that can be disabled via a launch argument, and the website FAQ says no identifiable information or generated content is ever sent to the maker’s servers.",
          "Cloud prompt tools: the maker’s Generative AI Additional Terms say Lykos and its service providers will not use your prompts and outputs to train AI models; the tools need a Lykos account and credits.",
          "Account: signing in uses the browser, and the documentation says a Gravatar profile image is fetched using your account email address.",
          "Third-party packages and models: the EULA says Lykos is not responsible for data collection, content or licences of third-party software, and the maker’s FAQ says it does not filter content and that you are responsible for the content you generate and the models you download. Models from CivitAI and Hugging Face carry their own licences."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Bring in models you already have: drag them onto the matching folder in the Checkpoint Manager. The default import moves the file; choose **Copy** in Settings to keep the original.",
          "Run two UIs on the same files: install ComfyUI and Automatic1111 and leave model sharing at each package’s recommended method.",
          "Generate inside the app: open Inference with ComfyUI running (it connects to 127.0.0.1:8188 unless you changed the port).",
          "Use Intel Arc or AMD on Windows: choose the matching PyTorch Index for the package."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes and Fixes",
        "items": [
          "Deleting a model through a linked folder: with symlink sharing this removes the same file that other packages use.",
          "Picking the wrong backend (CUDA on an AMD card or the reverse): change the PyTorch Index in the package’s **Python Packages** dialog; a full reinstall is usually not needed.",
          "Failed installs: the docs point to low disk space, network timeouts and antivirus quarantine.",
          "Out-of-memory errors during generation: use a smaller image or batch size or a model that needs less video memory.",
          "Missing nodes in Inference: accept the **Install Required Extensions?** dialog.",
          "Older NVIDIA GTX 10-series cards failing with a PyTorch error: switch to an older CUDA index."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix vs. Alternatives",
        "content": [
          "Stability Matrix manages the UIs below rather than replacing them; Pinokio is the other launcher in the directory, and Easy Diffusion bundles its own installer."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price model and licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Stability Matrix",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free, AGPL-3.0 source",
            "Key difference": "Manager for Stable Diffusion UIs"
          },
          {
            "App": "[Pinokio](/power-local-llm/pinokio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price model and licence": "Free, MIT",
            "Key difference": "Launcher for any app via scripts"
          },
          {
            "App": "[ComfyUI](/power-local-llm/comfyui-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price model and licence": "Free, GPL-3.0",
            "Key difference": "Node editor; installable via it"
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
          }
        ],
        "note": "Third-party features and prices change; check each project before deciding."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can ComfyUI and Automatic1111 use the same model files?",
            "a": "Yes, according to the documentation: compatible packages use a shared model library, either through links or through the package’s own configuration file. A shared file still needs a package that supports its architecture."
          },
          {
            "q": "Who makes Stability Matrix?",
            "a": "Lykos, LLC, which its Terms of Service call a Delaware limited liability company; the EULA gives a contact address in Dover, Delaware, and the code is on GitHub under LykosAI. The name is similar to Stability AI, but nothing PromptQuorum read says the two companies are related. PromptQuorum did not verify the legal entity beyond these pages."
          },
          {
            "q": "Does Stability Matrix run locally?",
            "a": "According to the maker, yes: the EULA describes a desktop tool that installs, manages and launches software packages on your local hardware, and the FAQ says it and its packages can be used entirely offline after installation and model downloads. Optional online features exist, such as the Lykos account, update checks, analytics and cloud prompt tools."
          },
          {
            "q": "Is Stability Matrix free?",
            "a": "The core app is free, according to the maker. Optional paid memberships add early-access builds, cloud credits and faster model discovery, and are not needed for the core app. The packages it installs and the models it downloads have their own licences."
          },
          {
            "q": "Does it work on Mac and Linux?",
            "a": "Yes, per the maker: releases exist for Windows x64, macOS on Apple silicon and Linux x64 (AppImage). Intel Macs are not listed, and some packages have their own limits, for example kohya_ss is Windows only."
          },
          {
            "q": "Which UIs can it install?",
            "a": "Per the README and documentation: ComfyUI, Automatic1111 and forks such as reForge, InvokeAI, SD.Next, SwarmUI, video UIs such as FramePack and Wan2GP, and training tools such as OneTrainer and kohya_ss. Forge and Fooocus variants are listed as legacy, no longer actively maintained."
          },
          {
            "q": "Does it send my images or prompts to Lykos?",
            "a": "The maker says it only logs errors and crashes and that no identifiable information or generated content is sent to its servers; Prompt Amplifier is a separate cloud feature that needs an account, and the maker says it does not train on your prompts. The maker’s documents differ on the analytics default, so check the settings."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Stability Matrix looks like a reasonable free option to trial if you want to install, update and switch between several local Stable Diffusion UIs on Windows, macOS on Apple silicon or Linux without managing Python and Git yourself, and the project has been updated recently.",
          "The reservations: the hardware and disk space the packages need, no Intel Mac build, legacy packages that are no longer actively maintained, optional online features whose analytics default differs between the maker’s documents, third-party packages and models with their own licences, and statements on speed and privacy that come from the maker. If you only want one UI, installing it directly or using Pinokio may be simpler."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Stability Matrix website](https://lykos.ai) — downloads, pricing, FAQ and system requirements.",
          "[Stability Matrix on GitHub](https://github.com/LykosAI/StabilityMatrix) — source, README, AGPL-3.0 licence, supported packages.",
          "[Stability Matrix releases](https://github.com/LykosAI/StabilityMatrix/releases) — version 2.17.1 of 26 December 2026 and release notes.",
          "[End User License Agreement](https://lykos.ai/legal/eula) — licence of pre-built binaries, online features, data collection, governing law.",
          "[Privacy Policy](https://lykos.ai/legal/privacy) — analytics, crash reporting, accounts, data handling.",
          "[Stability Matrix documentation](https://docs.lykos.ai/stability-matrix/) — installation, supported packages, hardware support, settings, Inference UI.",
          "[Shared folders documentation](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[Common issues (troubleshooting)](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[First launch guide](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[Installing packages guide](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Pinokio Review](/power-local-llm/pinokio-review) — the other launcher for installing open-source AI apps.",
          "[ComfyUI Review](/power-local-llm/comfyui-review) — the node-based UI that Stability Matrix can install.",
          "[Automatic1111 Review](/power-local-llm/automatic1111-review) — the classic web UI that Stability Matrix can install.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/LykosAI/StabilityMatrix",
    "nugget": {
      "angle": "one shared model folder across UIs",
      "fact": "Compatible packages use one shared model library (symlink or config), so a model is downloaded once for several UIs.",
      "sourceUrl": "https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md",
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
    "heroImage": "/images/stability-matrix-review-hero-de.webp",
    "title": "Stability Matrix Review: Ein Modellordner, viele UIs",
    "seoTitle": "Stability Matrix Review: Ein Modellordner, viele UIs",
    "intro": "Stability Matrix ist eine kostenlose Desktop-App für Windows, macOS und Linux, die lokale Bild-Oberflächen wie ComfyUI und Automatic1111 installiert und startet. Das Besondere: Kompatible Oberflächen teilen sich einen Modellordner, sodass eine große Modelldatei nicht für jede App kopiert werden muss.",
    "metaDescription": "Stability Matrix Review: ein gemeinsamer Modellordner für ComfyUI, Automatic1111 und mehr, ohne eigene Python-Einrichtung. Start, Hardware, Fehler.",
    "twitterDescription": "Stability Matrix Review: kostenloser Launcher, der Ihren Stable-Diffusion-Oberflächen einen gemeinsamen Modellordner gibt und sie ohne Python-Handarbeit installiert.",
    "audience": "Besitzer eines Rechners mit NVIDIA-, AMD-, Intel-Arc-Grafik oder Apple Silicon, die einen kostenlosen Launcher wünschen, um lokale Stable-Diffusion-Oberflächen zu installieren, zu aktualisieren und zu wechseln, ohne Python und Git von Hand zu verwalten.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "stability matrix rezension",
      "stability matrix download",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "lokaler stable diffusion launcher",
      "stable diffusion paketmanager"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Mit Stability Matrix teilen sich Ihre lokalen Bild-Oberflächen einen Modellordner, sodass Sie ein großes Modell einmal laden und in jedem kompatiblen Paket nutzen ([gemeinsame Ordner](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)).** Außerdem installiert es ComfyUI, Automatic1111 und weitere mit eigenem Git und Python und ist laut Entwickler Lykos kostenlos. Diese Review behandelt Version 2.17.1 vom 26. Dezember 2026.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Stability Matrix für mehrere lokale Stable-Diffusion-Oberflächen?",
        "answer": "Ja, wenn Sie zwischen Oberflächen wechseln: Kompatible Pakete teilen sich einen Modellordner, und laut Entwickler bringt die App Git und Python mit und installiert jede Oberfläche für Sie. Die Kern-App ist kostenlos.",
        "bullets": [
          "Zuerst die Hardware prüfen: Windows 10 oder 11, Linux oder macOS mit Apple Silicon, ab 12 GB RAM, ab 4 GB Videospeicher und 20 GB freier Speicher (50 GB empfohlen), laut Entwickler.",
          "Datenordner auf ein schnelles Laufwerk mit viel Platz legen; der Portable-Modus hält App und Daten zusammen.",
          "Nur aus den offiziellen Quellen laden und die Lizenz jedes Modells von CivitAI oder Hugging Face lesen."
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
        "label": "Stability Matrix herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es ist",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "Stability Matrix einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware und Plattformen",
        "anchor": "hardware"
      },
      {
        "label": "Welche lokalen Modelle Sie verwalten",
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
        "label": "Häufige Fehler und Lösungen",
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
            "text": "Mit Stability Matrix teilen sich Ihre lokalen Bild-Oberflächen einen Modellordner, sodass Sie ein großes Modell einmal laden und in jedem kompatiblen Paket nutzen (gemeinsame Ordner)."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine App, wählen aus einer Liste die gewünschte Bildgenerierungs-Oberfläche, und die App lädt sie herunter und richtet sie ein, sodass Sie Python und Git nicht von Hand installieren."
          }
        ],
        "items": [
          "Besonderheit: Kompatible Oberflächen teilen sich einen Modellordner, große Dateien liegen nicht doppelt.",
          "Preis: Die Kern-App ist laut Entwickler kostenlos. Der Quellcode steht unter AGPL-3.0, die vorkompilierten Programme fallen unter die End User License Agreement von Lykos, und optionale kostenpflichtige Mitgliedschaften bringen Vorab-Versionen und Cloud-Guthaben.",
          "Plattformen: Windows (x64), macOS (nur Apple Silicon) und Linux (x64, AppImage); behandelt wird Version 2.17.1 vom 26. Dezember 2026, und das Repository wurde zuletzt am 26. Dezember 2026 geändert.",
          "Pakete laut README: ComfyUI, Automatic1111 samt Forks, InvokeAI, SD.Next, SwarmUI sowie Video- und Trainingsoberflächen; die Dokumentation führt Forge und Fooocus als veraltete Pakete, die nicht mehr aktiv gepflegt werden.",
          "Extras: ein gemeinsamer Modellordner, ein Modell-Browser für CivitAI und Hugging Face und eine Inference-Oberfläche, die laut Dokumentation ihre Arbeit an ein ComfyUI-Backend schickt.",
          "Hardware laut Entwickler: mindestens 12 GB RAM, eine NVIDIA- oder AMD-GPU mit mindestens 4 GB Videospeicher oder Apple Silicon und 20 GB freier Speicherplatz (50 GB empfohlen); die AMD-Unterstützung ist bei einigen Paketen experimentell.",
          "Entwickler: Lykos, LLC, die ihre Nutzungsbedingungen als Delaware Limited Liability Company bezeichnen. Der Entwickler sagt, die App funktioniere nach den Downloads offline."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Stability Matrix nicht selbst getestet. Diese Review beruht auf Website, Dokumentation, Rechtstexten und Release-Seiten des Entwicklers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Stability Matrix herunterladen",
        "content": [
          "**Laut Entwickler ist Stability Matrix ein kostenloser Download für Windows, macOS auf Apple Silicon und Linux.**"
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[lykos.ai](https://lykos.ai)"
          },
          {
            "Eintrag": "Download (GitHub Releases)",
            "Link": "[Stability Matrix Releases](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "Eintrag": "Dokumentation",
            "Link": "[Stability-Matrix-Dokumentation](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "Eintrag": "End User License Agreement",
            "Link": "[Lykos EULA](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "Laut Dokumentation: Unter Windows die Zip-Datei entpacken und StabilityMatrix.exe starten; unter macOS die dmg-Datei öffnen und die App nach Programme ziehen; unter Linux die Zip-Datei entpacken, das AppImage ausführbar machen und starten. Die Releases sind portabel und eigenständig, und SmartScreen oder Gatekeeper können beim ersten Start warnen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Stability Matrix"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Stability Matrix": "2.17.1"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Stability Matrix": "26. Dezember 2026 (GitHub-Release)"
          },
          {
            "Merkmal": "Lizenz des Quellcodes",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "Merkmal": "Lizenz der vorkompilierten Programme",
            "Stability Matrix": "Lykos End User License Agreement"
          },
          {
            "Merkmal": "Betriebssystem",
            "Stability Matrix": "Windows, macOS (Apple Silicon), Linux"
          },
          {
            "Merkmal": "Wo es läuft (Entwickler)",
            "Stability Matrix": "Auf Ihrem PC, laut Entwickler"
          },
          {
            "Merkmal": "Offline nutzbar (Entwickler)",
            "Stability Matrix": "Ja nach Downloads, laut Entwickler"
          },
          {
            "Merkmal": "Online-Funktionen (Entwickler)",
            "Stability Matrix": "Konto, Updates, Analysen, Cloud-Werkzeuge"
          },
          {
            "Merkmal": "Videogenerierung",
            "Stability Matrix": "Ja, in der Inference-Oberfläche (Release-Notes)"
          },
          {
            "Merkmal": "Inpainting",
            "Stability Matrix": "Nicht angegeben"
          },
          {
            "Merkmal": "Lokaler API-Server",
            "Stability Matrix": "Nicht angegeben"
          },
          {
            "Merkmal": "RAM und Videospeicher (Entwickler)",
            "Stability Matrix": "Ab 12 GB RAM; ab 4 GB VRAM"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "Was Stability Matrix ist",
        "content": [
          "**Es ist ein Paketmanager und Launcher für KI-Software zur Bildgenerierung, kein Bildmodell.** Das README nennt es einen plattformübergreifenden Paketmanager für Stable Diffusion mit Installation und Updates per Klick, eingebettetem Git und Python, sodass beides nicht global installiert sein muss, und einem vollständig portablen Datenverzeichnis, das Sie auf ein anderes Laufwerk oder einen anderen Rechner verschieben können.",
          "Das README führt installierbare Web-Oberflächen wie Stable Diffusion WebUI (Automatic1111) samt Forks, ComfyUI, SwarmUI, InvokeAI, SD.Next, Omnichar Studio und mehrere Fooocus-Varianten auf, dazu die Trainingswerkzeuge Kohya’s GUI, OneTrainer und FluxGym sowie CogVideo über CogStudio. Die Dokumentation ordnet sie in Inferenz-, Trainings- und veraltete Pakete und führt Forge und die Fooocus-Varianten als veraltet: nicht mehr aktiv gepflegt und für neue Einrichtungen nicht empfohlen.",
          "Ein Checkpoint-Manager teilt Modelldateien über alle installierten Pakete hinweg, und ein Modell-Browser importiert Modelle von CivitAI und Hugging Face mit Metadaten und Vorschaubildern in den passenden Ordner. Der Launcher bietet eine Terminal-Ansicht, einen Editor für Startargumente und Umgebungsvariablen sowie die Verwaltung von Erweiterungen für Automatic1111, ComfyUI, SD Web UI-UX und SD.Next.",
          "Die Inference-Oberfläche ist eine eingebaute Generierungsoberfläche mit Tabs, Prompt-Editor und Projektdateien. Die Dokumentation beschreibt Text-zu-Bild ausführlich, nennt weitere Tabs und sagt, Inference brauche ein kompatibles Backend, in der Regel ComfyUI, das über Stability Matrix installiert wird; die Release-Notes zu 2.17.0 ergänzen Tabs für Text-zu-Video und Bild-zu-Video, eine Prompt-Warteschlange und Modellkategorien.",
          "Entwickler ist Lykos, LLC, die ihre Nutzungsbedingungen als Delaware Limited Liability Company bezeichnen, mit einer Kontaktadresse in Dover, Delaware. Laut README hat die Community die Oberfläche in viele Sprachen übersetzt, darunter Deutsch, Französisch, Spanisch, Portugiesisch, Japanisch, Chinesisch und Koreanisch. PromptQuorum hat den Entwickler nicht kontaktiert."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Stability Matrix einrichten",
        "numberedItems": [
          "Holen Sie den Build für Ihr System aus dem [neuesten Release](https://github.com/LykosAI/StabilityMatrix/releases/latest): Windows-Zip, macOS-dmg (Apple Silicon) oder Linux-Zip mit AppImage.",
          "Starten Sie die App und akzeptieren Sie im Willkommensfenster die Lizenz; dort sehen Sie auch die erkannte GPU.",
          "Wählen Sie das Datenverzeichnis auf einem Laufwerk mit viel Platz (Portable-Modus ist voreingestellt).",
          "Öffnen Sie **Packages → Add Package**, wählen Sie im Tab Inference eine Oberfläche und prüfen Sie, ob der PyTorch Index zu Ihrer GPU passt.",
          "Installieren Sie das Paket und starten Sie es im Packages-Bildschirm.",
          "Fügen Sie Modelle über den Model Browser hinzu oder ziehen Sie eigene Dateien in den Checkpoint Manager."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware und Plattformen",
        "content": [
          "**Der Entwickler nennt Windows 10 und 11, Linux und macOS auf Apple Silicon, mit NVIDIA-, AMD-, Intel-Arc- und Apple-Silicon-GPUs.** Die FAQ der Website nennt 20 GB freien SSD-Speicher (50 GB empfohlen), mindestens 12 GB RAM und eine NVIDIA- oder AMD-GPU mit mindestens 4 GB Videospeicher oder Apple Silicon und vermerkt, dass die AMD-Unterstützung bei einigen Paketen experimentell ist. Release 2.17.1 enthält eine Windows-x64-Zip-Datei, eine macOS-arm64-dmg und eine Linux-x64-Zip-Datei; ein Build für Intel-Macs ist nicht aufgeführt."
        ],
        "items": [
          "NVIDIA (Windows, Linux): CUDA; laut Dokumentation braucht der Standard-PyTorch-Build Treiberversion 580 oder neuer, und sie empfiehlt Karten ab Turing (RTX-2000-Serie).",
          "AMD: Laut Dokumentation nutzt Windows natives ROCm (experimentell, ausgewählte Architekturen), ZLUDA für andere Karten oder DirectML, das sie als breit kompatibel, aber meist langsamer beschreibt; Linux nutzt ROCm und braucht eine ROCm-Installation auf Systemebene, die Stability Matrix nicht installiert.",
          "Intel: Laut Dokumentation IPEX auf Intel-Arc-Grafik (Windows, Linux); ältere integrierte Intel-Grafik wird nicht als IPEX-fähig erkannt.",
          "Apple Silicon: Laut Dokumentation MPS ab M1; Intel-Macs sind nicht abgedeckt.",
          "CPU: ein Ausweichweg, wenn keine unterstützte GPU gefunden wird, den die Dokumentation als deutlich langsamer als jedes GPU-Backend beschreibt.",
          "Paketgrenzen laut Dokumentation: kohya_ss läuft nur unter Windows, Fizgig nur mit NVIDIA, und ComfyUI-Zluda ist ein AMD-Weg nur für Windows; Tempo und Kompatibilität hängen von Paket, Modell und Treiber ab."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Welche lokalen Modelle Sie verwalten",
        "columns": [
          "Modelltyp",
          "Gemeinsamer Ordner"
        ],
        "rows": [
          {
            "Modelltyp": "Checkpoints und Diffusionsmodelle",
            "Gemeinsamer Ordner": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "Modelltyp": "LoRAs und Embeddings",
            "Gemeinsamer Ordner": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "Modelltyp": "VAEs und Text-Encoder",
            "Gemeinsamer Ordner": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "Modelltyp": "ControlNet und Upscaler",
            "Gemeinsamer Ordner": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "Laut Dokumentation importiert der Manager .safetensors-, .ckpt-, .pt-, .gguf- und ähnliche Dateien; ob ein Paket eine Datei laden kann, hängt vom Paket ab."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis und Lizenzen",
        "content": [
          "**Die Kern-App ist laut Entwickler kostenlos, der Stability Matrix als freie Open-Source-Software bezeichnet und sagt, die Mitgliedschaft sei völlig optional.** Es gelten zwei Lizenzen: Der Quellcode steht unter AGPL-3.0 (LICENSE-Datei), und die vorkompilierten Programme von lykos.ai, dem In-App-Updater oder GitHub Releases fallen unter die End User License Agreement (EULA) von Lykos, die laut eigener Aussage Ihre Open-Source-Rechte nicht einschränkt.",
          "Laut EULA dürfen Sie deren Hinweise und das Branding nicht entfernen oder ändern, veränderte Programme nicht ohne Erlaubnis unter dem Namen Stability Matrix oder Lykos weitergeben und kein Geld für die Weitergabe der Anwendung verlangen. Die EULA sagt außerdem, dass das, was Sie mit den verwalteten Werkzeugen erstellen, Ihnen gehört, dass Lykos die installierten Pakete Dritter weder entwickelt noch empfiehlt und dass diese Pakete und ihre Modelle eigenen Lizenzen unterliegen, die Sie selbst prüfen müssen.",
          "Optionale kostenpflichtige Mitgliedschaften gibt es (Supporter, Insider, Pioneer und Visionary, neben einer kostenlosen Stufe Basic). Laut Preisseite des Entwicklers bringen sie monatliches Guthaben für Cloud-Funktionen wie Prompt Amplifier und Image Analyzer, Vorab-Versionen, schnellere Modellsuche und Nennung in Releases, und laut Einstellungsdokumentation brauchen die Update-Kanäle Preview und Dev eine aktive Mitgliedschaft. Die Beträge werden aus dem Abrechnungssystem des Entwicklers geladen und hier nicht wiederholt; prüfen Sie die Preisseite."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und offene Fragen",
        "content": [
          "**Der Entwickler sagt, Stability Matrix verwalte und starte Pakete auf Ihrer lokalen Hardware und lasse sich zusammen mit seinen Paketen vollständig offline nutzen, sobald Installation und Modell-Downloads erledigt sind.** Die EULA nennt außerdem Online-Funktionen: Konto-Anmeldung, Mitgliedschaftsprüfung, anonymisierte Nutzungsanalysen, Update-Prüfungen sowie Prompt Amplifier und weitere Cloud-Funktionen, die ein Konto und eine Internetverbindung brauchen. Dies sind Aussagen des Entwicklers. Was Sie abwägen sollten:"
        ],
        "items": [
          "Analysen: Laut Datenschutzerklärung (Stand 29. November 2026) sind Analysen bei der Ersteinrichtung ein Opt-in und lassen sich in den Einstellungen ändern, während die Einstellungsdokumentation sagt, Analysen seien standardmäßig aktiviert (Opt-out). Die EULA nennt App-Version, Plattform, Betriebssystem, GPU-Informationen, installierte Pakete und Entscheidungen der Ersteinrichtung, während die Dokumentation sagt, es seien keine Hardwareinformationen, kein Modell-Browsing-Verlauf, keine persönlichen Daten und keine API-Schlüssel enthalten. Die Dokumente des Entwicklers unterscheiden sich; prüfen Sie die Einstellung nach dem ersten Start.",
          "Absturzberichte: Laut Datenschutzerklärung enthält die App eine automatische Fehler- und Absturzmeldung, die sich per Startargument abschalten lässt, und laut FAQ der Website werden niemals identifizierbare Informationen oder erzeugte Inhalte an die Server des Entwicklers gesendet.",
          "Cloud-Prompt-Werkzeuge: Laut den Generative AI Additional Terms des Entwicklers verwenden Lykos und seine Dienstleister Ihre Prompts und Ergebnisse nicht zum Training von KI-Modellen; die Werkzeuge brauchen ein Lykos-Konto und Guthaben.",
          "Konto: Die Anmeldung läuft über den Browser, und laut Dokumentation wird mit Ihrer Konto-E-Mail-Adresse ein Gravatar-Profilbild abgerufen.",
          "Pakete und Modelle Dritter: Laut EULA ist Lykos nicht verantwortlich für Datenerhebung, Inhalte oder Lizenzen von Software Dritter, und laut FAQ des Entwicklers filtert er keine Inhalte, und Sie sind für die erzeugten Inhalte und die heruntergeladenen Modelle verantwortlich. Modelle von CivitAI und Hugging Face haben eigene Lizenzen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Vorhandene Modelle übernehmen: in den passenden Ordner des Checkpoint Managers ziehen. Standardmäßig wird die Datei verschoben; wählen Sie in den Einstellungen **Copy**, um das Original zu behalten.",
          "Zwei Oberflächen mit denselben Dateien nutzen: ComfyUI und Automatic1111 installieren und die empfohlene Freigabemethode beibehalten.",
          "In der App erzeugen: Inference mit laufendem ComfyUI öffnen (verbindet sich mit 127.0.0.1:8188, sofern der Port nicht geändert wurde).",
          "Intel Arc oder AMD unter Windows: den passenden PyTorch Index für das Paket wählen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler und Lösungen",
        "items": [
          "Ein Modell über einen verknüpften Ordner löschen: Bei Symlink-Freigabe verschwindet dieselbe Datei auch für andere Pakete.",
          "Falsches Backend (CUDA auf einer AMD-Karte oder umgekehrt): PyTorch Index im Dialog **Python Packages** ändern; eine Neuinstallation ist meist nicht nötig.",
          "Fehlgeschlagene Installationen: Laut Doku liegen sie an zu wenig Platz, Netzwerk-Timeouts oder Virenscanner-Quarantäne.",
          "Out-of-Memory beim Erzeugen: kleineres Bild, kleinerer Batch oder ein sparsameres Modell.",
          "Fehlende Nodes in Inference: den Dialog **Install Required Extensions?** bestätigen.",
          "PyTorch-Fehler auf GTX-10er-Karten: auf einen älteren CUDA-Index wechseln."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix im Vergleich mit Alternativen",
        "content": [
          "Stability Matrix verwaltet die folgenden Oberflächen, statt sie zu ersetzen; Pinokio ist der andere Launcher im Verzeichnis, und Easy Diffusion bringt einen eigenen Installer mit."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preismodell und Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "Stability Matrix",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis, AGPL-3.0-Quellcode",
            "Wichtigster Unterschied": "Manager für Stable-Diffusion-Oberflächen"
          },
          {
            "App": "[Pinokio](/de/power-local-llm/pinokio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preismodell und Lizenz": "Gratis, MIT",
            "Wichtigster Unterschied": "Launcher für beliebige Apps per Skript"
          },
          {
            "App": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preismodell und Lizenz": "Gratis, GPL-3.0",
            "Wichtigster Unterschied": "Knoten-Editor; darüber installierbar"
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
          }
        ],
        "note": "Funktionen und Preise anderer Anbieter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Können ComfyUI und Automatic1111 dieselben Modelldateien nutzen?",
            "a": "Ja, laut Dokumentation: Kompatible Pakete nutzen eine gemeinsame Modellbibliothek, über Verknüpfungen oder die eigene Konfigurationsdatei. Eine Datei braucht trotzdem ein Paket, das ihre Architektur unterstützt."
          },
          {
            "q": "Wer steckt hinter Stability Matrix?",
            "a": "Lykos, LLC, die ihre Nutzungsbedingungen als Delaware Limited Liability Company bezeichnen; die EULA nennt eine Kontaktadresse in Dover, Delaware, und der Code liegt auf GitHub unter LykosAI. Der Name ähnelt Stability AI, aber nichts, was PromptQuorum gelesen hat, sagt, dass beide Unternehmen verbunden sind. PromptQuorum hat die rechtliche Einheit über diese Seiten hinaus nicht geprüft."
          },
          {
            "q": "Läuft Stability Matrix lokal?",
            "a": "Laut Entwickler ja: Die EULA beschreibt ein Desktop-Werkzeug, das Softwarepakete auf Ihrer lokalen Hardware installiert, verwaltet und startet, und die FAQ sagt, es und seine Pakete ließen sich nach Installation und Modell-Downloads vollständig offline nutzen. Optionale Online-Funktionen gibt es, etwa das Lykos-Konto, Update-Prüfungen, Analysen und Cloud-Prompt-Werkzeuge."
          },
          {
            "q": "Ist Stability Matrix kostenlos?",
            "a": "Die Kern-App ist laut Entwickler kostenlos. Optionale kostenpflichtige Mitgliedschaften bringen Vorab-Versionen, Cloud-Guthaben und schnellere Modellsuche und werden für die Kern-App nicht gebraucht. Die installierten Pakete und die heruntergeladenen Modelle haben eigene Lizenzen."
          },
          {
            "q": "Funktioniert es auf Mac und Linux?",
            "a": "Ja, laut Entwickler: Es gibt Releases für Windows x64, macOS auf Apple Silicon und Linux x64 (AppImage). Intel-Macs sind nicht aufgeführt, und einige Pakete haben eigene Grenzen, zum Beispiel läuft kohya_ss nur unter Windows."
          },
          {
            "q": "Welche Oberflächen lassen sich installieren?",
            "a": "Laut README und Dokumentation: ComfyUI, Automatic1111 und Forks wie reForge, InvokeAI, SD.Next, SwarmUI, Video-Oberflächen wie FramePack und Wan2GP sowie Trainingswerkzeuge wie OneTrainer und kohya_ss. Forge und Fooocus-Varianten sind als veraltet geführt und werden nicht mehr aktiv gepflegt."
          },
          {
            "q": "Sendet es meine Bilder oder Prompts an Lykos?",
            "a": "Der Entwickler sagt, er protokolliere nur Fehler und Abstürze, und es würden keine identifizierbaren Informationen oder erzeugten Inhalte an seine Server gesendet; Prompt Amplifier ist eine getrennte Cloud-Funktion, die ein Konto braucht, und laut Entwickler wird nicht mit Ihren Prompts trainiert. Die Dokumente des Entwicklers unterscheiden sich beim Standardwert der Analysen; prüfen Sie die Einstellungen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Stability Matrix wirkt wie eine vernünftige kostenlose Option zum Ausprobieren, wenn Sie mehrere lokale Stable-Diffusion-Oberflächen unter Windows, macOS auf Apple Silicon oder Linux installieren, aktualisieren und wechseln möchten, ohne Python und Git selbst zu verwalten, und das Projekt kürzlich aktualisiert wurde.",
          "Die Vorbehalte: die Hardware und der Speicherplatz, die die Pakete brauchen, kein Build für Intel-Macs, veraltete Pakete ohne aktive Pflege, optionale Online-Funktionen, deren Analyse-Standard sich zwischen den Dokumenten des Entwicklers unterscheidet, Pakete und Modelle Dritter mit eigenen Lizenzen sowie Aussagen zu Tempo und Datenschutz, die vom Entwickler stammen. Wenn Sie nur eine Oberfläche möchten, ist die direkte Installation oder Pinokio möglicherweise einfacher."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Stability-Matrix-Website](https://lykos.ai) — Downloads, Preise, FAQ und Systemanforderungen.",
          "[Stability Matrix auf GitHub](https://github.com/LykosAI/StabilityMatrix) — Quellcode, README, AGPL-3.0-Lizenz, unterstützte Pakete.",
          "[Stability Matrix Releases](https://github.com/LykosAI/StabilityMatrix/releases) — Version 2.17.1 vom 26. Dezember 2026 und Release-Notes.",
          "[End User License Agreement](https://lykos.ai/legal/eula) — Lizenz der vorkompilierten Programme, Online-Funktionen, Datenerhebung, anwendbares Recht.",
          "[Datenschutzerklärung](https://lykos.ai/legal/privacy) — Analysen, Absturzberichte, Konten, Datenverarbeitung.",
          "[Stability-Matrix-Dokumentation](https://docs.lykos.ai/stability-matrix/) — Installation, unterstützte Pakete, Hardware, Einstellungen, Inference-Oberfläche.",
          "[Dokumentation: gemeinsame Ordner](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[Häufige Probleme (Fehlerbehebung)](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[Anleitung zum ersten Start](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[Anleitung zur Paketinstallation](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Pinokio Rezension](/de/power-local-llm/pinokio-review) — der andere Launcher zum Installieren von Open-Source-KI-Apps.",
          "[ComfyUI Rezension](/de/power-local-llm/comfyui-review) — die knotenbasierte Oberfläche, die Stability Matrix installieren kann.",
          "[Automatic1111 Rezension](/de/power-local-llm/automatic1111-review) — die klassische Web-Oberfläche, die Stability Matrix installieren kann.",
          "[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — weitere lokale KI-Werkzeuge."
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
    "heroImage": "/images/stability-matrix-review-hero-fr.webp",
    "title": "Stability Matrix Review : un dossier pour vos UI",
    "seoTitle": "Stability Matrix Review : un dossier pour vos UI",
    "intro": "Stability Matrix est une application gratuite pour Windows, macOS et Linux qui installe et lance des interfaces d’image locales comme ComfyUI et Automatic1111. Son atout : les interfaces compatibles partagent un dossier de modèles, un gros fichier n’est donc pas recopié pour chaque application.",
    "metaDescription": "Stability Matrix Review : un dossier de modèles partagé pour ComfyUI, Automatic1111 et d’autres, sans configurer Python. Installation et pannes.",
    "twitterDescription": "Stability Matrix Review : un lanceur gratuit qui donne à vos interfaces Stable Diffusion un dossier de modèles commun et les installe sans réglage Python ni Git.",
    "audience": "Les personnes équipées d’un ordinateur avec carte NVIDIA, AMD, Intel Arc ou puce Apple silicon qui veulent un lanceur gratuit pour installer, mettre à jour et alterner entre des interfaces Stable Diffusion locales sans gérer Python et Git à la main.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "test stability matrix",
      "stability matrix télécharger",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "lanceur stable diffusion local",
      "gestionnaire de paquets stable diffusion"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Avec Stability Matrix, vos interfaces d’image partagent un même dossier de modèles : vous téléchargez un gros modèle une fois et l’utilisez dans chaque paquet compatible ([dossiers partagés](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)).** Il installe aussi ComfyUI, Automatic1111 et d’autres avec son propre Git et Python, et est gratuit selon son éditeur Lykos. Cette review porte sur la version 2.17.1 du 26 décembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "Stability Matrix vaut-il l’essai pour utiliser plusieurs interfaces Stable Diffusion locales ?",
        "answer": "Oui, si vous passez d’une interface à l’autre : les paquets compatibles partagent le dossier de modèles et, selon l’éditeur, l’application embarque Git et Python et installe chaque interface pour vous. Le cœur de l’application est gratuit.",
        "bullets": [
          "Vérifiez d’abord le matériel : Windows 10 ou 11, Linux ou macOS Apple silicon, 12 Go de RAM ou plus, 4 Go de mémoire vidéo ou plus et 20 Go libres (50 Go conseillés), selon l’éditeur.",
          "Placez le dossier de données sur un disque rapide et spacieux ; le mode portable garde application et données ensemble.",
          "Téléchargez uniquement depuis les sources officielles et lisez la licence de chaque modèle CivitAI ou Hugging Face."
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
        "label": "Obtenir Stability Matrix",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "De quoi il s’agit",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "Installer Stability Matrix",
        "anchor": "setup"
      },
      {
        "label": "Matériel et plateformes",
        "anchor": "hardware"
      },
      {
        "label": "Les modèles locaux que vous pouvez gérer",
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
        "label": "Erreurs fréquentes et solutions",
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
            "text": "Avec Stability Matrix, vos interfaces d’image partagent un même dossier de modèles : vous téléchargez un gros modèle une fois et l’utilisez dans chaque paquet compatible (dossiers partagés)."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une application, choisissez dans une liste l’interface de génération d’images voulue, et l’application la télécharge et la configure, sans que vous installiez Python ni Git à la main."
          }
        ],
        "items": [
          "Atout : les interfaces compatibles partagent un dossier de modèles, les gros fichiers ne sont pas dupliqués.",
          "Prix : application de base gratuite, selon l’éditeur. Le code source est sous AGPL-3.0, les binaires précompilés relèvent du contrat de licence utilisateur final de Lykos, et des abonnements payants facultatifs ajoutent des versions en accès anticipé et des crédits cloud.",
          "Plateformes : Windows (x64), macOS (Apple silicon uniquement) et Linux (x64, AppImage) ; la version traitée ici est la 2.17.1 du 26 décembre 2026, et le dépôt a été modifié pour la dernière fois le 26 décembre 2026.",
          "Paquets, selon le README : ComfyUI, Automatic1111 et ses forks, InvokeAI, SD.Next, SwarmUI, des interfaces vidéo et d’entraînement ; la documentation classe Forge et Fooocus parmi les paquets hérités, qui ne sont plus activement maintenus.",
          "Extras : un dossier de modèles partagé, un navigateur de modèles CivitAI et Hugging Face, et une interface Inference qui, selon la documentation, envoie son travail à un backend ComfyUI.",
          "Matériel, selon l’éditeur : 12 Go de RAM ou plus, un GPU NVIDIA ou AMD avec 4 Go de mémoire vidéo ou plus, ou Apple silicon, et 20 Go d’espace disque libre (50 Go recommandés) ; la prise en charge d’AMD est expérimentale sur certains paquets.",
          "Éditeur : Lykos, LLC, que ses conditions d’utilisation décrivent comme une société à responsabilité limitée du Delaware. L’éditeur dit que l’application fonctionne hors ligne après les téléchargements."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Stability Matrix. Cette review s’appuie sur le site, la documentation, les textes juridiques et les releases de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Stability Matrix",
        "content": [
          "**Selon l’éditeur, Stability Matrix est un téléchargement gratuit pour Windows, macOS sur Apple silicon et Linux.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[lykos.ai](https://lykos.ai)"
          },
          {
            "Élément": "Téléchargement (GitHub Releases)",
            "Lien": "[Versions de Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de Stability Matrix](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "Élément": "Contrat de licence utilisateur final",
            "Lien": "[EULA de Lykos](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "Selon la documentation : sous Windows, extrayez le zip et lancez StabilityMatrix.exe ; sous macOS, ouvrez le dmg et faites glisser l’application dans Applications ; sous Linux, extrayez le zip, rendez l’AppImage exécutable et lancez-la. Les versions sont portables et autonomes, et SmartScreen ou Gatekeeper peuvent afficher un avertissement au premier démarrage."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Stability Matrix"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Stability Matrix": "2.17.1"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Stability Matrix": "26 décembre 2026 (release GitHub)"
          },
          {
            "Attribut": "Licence du code source",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "Attribut": "Licence des binaires précompilés",
            "Stability Matrix": "Contrat de licence Lykos (EULA)"
          },
          {
            "Attribut": "Système d’exploitation",
            "Stability Matrix": "Windows, macOS (Apple silicon), Linux"
          },
          {
            "Attribut": "Où il s’exécute (éditeur)",
            "Stability Matrix": "Sur votre PC, selon l’éditeur"
          },
          {
            "Attribut": "Hors ligne (éditeur)",
            "Stability Matrix": "Oui après les téléchargements, selon l’éditeur"
          },
          {
            "Attribut": "Fonctions en ligne (éditeur)",
            "Stability Matrix": "Compte, mises à jour, statistiques, outils cloud"
          },
          {
            "Attribut": "Génération vidéo",
            "Stability Matrix": "Oui, dans Inference (notes de version)"
          },
          {
            "Attribut": "Inpainting",
            "Stability Matrix": "Non indiqué"
          },
          {
            "Attribut": "Serveur d’API local",
            "Stability Matrix": "Non indiqué"
          },
          {
            "Attribut": "RAM et mémoire vidéo (éditeur)",
            "Stability Matrix": "12 Go+ de RAM ; 4 Go+ de VRAM"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "Ce qu’est Stability Matrix",
        "content": [
          "**C’est un gestionnaire de paquets et un lanceur pour logiciels de génération d’images par IA, pas un modèle d’images.** Le README le présente comme un gestionnaire de paquets multiplateforme pour Stable Diffusion, avec installation et mises à jour en un clic, Git et Python embarqués pour qu’aucun des deux ne doive être installé globalement, et un répertoire de données entièrement portable que vous pouvez déplacer vers un autre disque ou un autre ordinateur.",
          "Le README liste des interfaces web installables, dont Stable Diffusion WebUI (Automatic1111) et ses forks, ComfyUI, SwarmUI, InvokeAI, SD.Next, Omnichar Studio et plusieurs variantes de Fooocus, ainsi que les outils d’entraînement Kohya’s GUI, OneTrainer et FluxGym et CogVideo via CogStudio. La documentation les répartit en paquets d’inférence, d’entraînement et hérités, et classe Forge et les variantes de Fooocus parmi les paquets hérités : plus activement maintenus et déconseillés pour une nouvelle installation.",
          "Un gestionnaire de checkpoints partage les fichiers de modèles entre tous les paquets installés, et un navigateur de modèles importe des modèles depuis CivitAI et Hugging Face dans le bon dossier, avec métadonnées et aperçus. Le lanceur comprend une vue terminal, un éditeur d’arguments de lancement et de variables d’environnement, ainsi que la gestion des extensions pour Automatic1111, ComfyUI, SD Web UI-UX et SD.Next.",
          "L’interface Inference est une interface de génération intégrée avec onglets, éditeur de prompts et fichiers de projet. La documentation décrit en détail le texte vers image, cite d’autres onglets et précise qu’Inference exige un backend compatible, en général ComfyUI installé via Stability Matrix ; les notes de version 2.17.0 ajoutent des onglets texte vers vidéo et image vers vidéo, une file d’attente de prompts et des catégories de modèles.",
          "L’éditeur est Lykos, LLC, que ses conditions d’utilisation décrivent comme une société à responsabilité limitée du Delaware, avec une adresse de contact à Dover (Delaware). Selon le README, la communauté a traduit l’interface en de nombreuses langues, dont l’allemand, le français, l’espagnol, le portugais, le japonais, le chinois et le coréen. PromptQuorum n’a pas contacté l’éditeur."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Stability Matrix",
        "numberedItems": [
          "Récupérez la version pour votre système dans la [dernière release](https://github.com/LykosAI/StabilityMatrix/releases/latest) : zip Windows, dmg macOS (Apple silicon) ou zip Linux avec AppImage.",
          "Lancez l’application et acceptez la licence sur l’écran d’accueil, qui affiche aussi le GPU détecté.",
          "Choisissez le répertoire de données sur un disque spacieux (le mode portable est activé par défaut).",
          "Ouvrez **Packages → Add Package**, choisissez une interface dans l’onglet Inference et vérifiez que le PyTorch Index correspond à votre GPU.",
          "Installez-la puis lancez-la depuis l’écran Packages.",
          "Ajoutez des modèles avec le Model Browser ou glissez vos fichiers dans le Checkpoint Manager."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Matériel et plateformes",
        "content": [
          "**L’éditeur indique Windows 10 et 11, Linux et macOS sur Apple silicon, avec des GPU NVIDIA, AMD, Intel Arc et Apple silicon.** La FAQ du site donne 20 Go d’espace SSD libre (50 Go recommandés), 12 Go de RAM ou plus et un GPU NVIDIA ou AMD avec 4 Go de mémoire vidéo ou plus, ou Apple silicon, et précise que la prise en charge d’AMD est expérimentale sur certains paquets. La version 2.17.1 propose un zip Windows x64, un dmg macOS arm64 et un zip Linux x64 ; aucun build pour Mac Intel n’est listé."
        ],
        "items": [
          "NVIDIA (Windows, Linux) : CUDA ; selon la documentation, la build PyTorch par défaut exige un pilote en version 580 ou plus récente, et elle recommande les cartes Turing (série RTX 2000) ou plus récentes.",
          "AMD : selon la documentation, Windows utilise ROCm natif (expérimental, architectures choisies), ZLUDA pour les autres cartes ou DirectML, qu’elle décrit comme largement compatible mais généralement plus lent ; Linux utilise ROCm et exige une installation ROCm au niveau du système que Stability Matrix n’installe pas.",
          "Intel : selon la documentation, IPEX sur les graphiques Intel Arc (Windows, Linux) ; les anciens graphiques Intel intégrés ne sont pas reconnus comme compatibles IPEX.",
          "Apple silicon : selon la documentation, MPS à partir du M1 ; les Mac Intel ne sont pas couverts.",
          "CPU : un repli lorsqu’aucun GPU pris en charge n’est trouvé, que la documentation décrit comme nettement plus lent que tout backend GPU.",
          "Limites par paquet, selon la documentation : kohya_ss ne fonctionne que sous Windows, Fizgig uniquement avec NVIDIA, et ComfyUI-Zluda est une voie AMD réservée à Windows ; la vitesse et la compatibilité dépendent du paquet, du modèle et du pilote."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Les modèles locaux que vous pouvez gérer",
        "columns": [
          "Type de modèle",
          "Dossier partagé"
        ],
        "rows": [
          {
            "Type de modèle": "Checkpoints et modèles de diffusion",
            "Dossier partagé": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "Type de modèle": "LoRA et embeddings",
            "Dossier partagé": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "Type de modèle": "VAE et encodeurs de texte",
            "Dossier partagé": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "Type de modèle": "ControlNet et upscalers",
            "Dossier partagé": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "Selon la documentation, le gestionnaire importe les fichiers .safetensors, .ckpt, .pt, .gguf et similaires ; le chargement dépend ensuite du paquet."
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licences",
        "content": [
          "**L’application de base est gratuite, selon l’éditeur, qui présente Stability Matrix comme un logiciel libre et gratuit et affirme que l’abonnement est entièrement facultatif.** Deux licences s’appliquent : le code source est sous AGPL-3.0 (fichier LICENSE), et les binaires précompilés de lykos.ai, du programme de mise à jour intégré ou de GitHub Releases relèvent du contrat de licence utilisateur final (EULA) de Lykos, qui dit ne pas limiter vos droits liés à l’open source.",
          "Selon l’EULA, vous ne pouvez pas retirer ni modifier ses mentions et son image de marque, redistribuer des binaires modifiés sous le nom Stability Matrix ou Lykos sans autorisation, ni demander d’argent pour distribuer l’application. L’EULA ajoute que ce que vous créez avec les outils gérés vous appartient, que Lykos ne développe ni ne recommande les paquets tiers qu’il installe, et que ces paquets et leurs modèles relèvent de leurs propres licences, que vous devez vérifier vous-même.",
          "Des abonnements payants facultatifs existent (Supporter, Insider, Pioneer et Visionary, à côté d’un niveau gratuit Basic). Selon la page de tarifs de l’éditeur, ils ajoutent des crédits mensuels pour des fonctions cloud comme Prompt Amplifier et Image Analyzer, des versions en accès anticipé, une découverte de modèles plus rapide et une mention dans les versions, et la documentation des réglages indique que les canaux de mise à jour Preview et Dev exigent un abonnement actif. Les montants sont chargés depuis le système de facturation de l’éditeur et ne sont pas repris ici ; consultez la page de tarifs."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et questions ouvertes",
        "content": [
          "**L’éditeur dit que Stability Matrix gère et lance les paquets sur votre matériel local et, avec ses paquets, peut s’utiliser entièrement hors ligne une fois l’installation et les téléchargements de modèles terminés.** L’EULA énumère aussi des fonctions en ligne : connexion au compte, vérification de l’abonnement, statistiques d’usage anonymisées, vérifications de mise à jour, ainsi que Prompt Amplifier et d’autres fonctions cloud qui exigent un compte et une connexion Internet. Il s’agit de déclarations de l’éditeur. Ce qu’il faut peser :"
        ],
        "items": [
          "Statistiques : selon la politique de confidentialité (mise à jour le 29 novembre 2026), elles sont soumises à un consentement préalable lors de la première configuration et modifiables dans les réglages, alors que la documentation des réglages indique qu’elles sont activées par défaut (désactivation possible). L’EULA cite la version de l’application, la plateforme, le système d’exploitation, des informations sur le GPU, les paquets installés et les choix de la première configuration, tandis que la documentation indique qu’aucune information matérielle, aucun historique de navigation de modèles, aucune donnée personnelle ni clé d’API n’est inclus. Les documents de l’éditeur diffèrent ; vérifiez le réglage après le premier démarrage.",
          "Rapports de plantage : selon la politique de confidentialité, l’application inclut un rapport automatique d’erreurs et de plantages qui peut être désactivé par un argument de lancement, et selon la FAQ du site, aucune information identifiable ni contenu généré n’est jamais envoyé aux serveurs de l’éditeur.",
          "Outils de prompt dans le cloud : selon les conditions supplémentaires sur l’IA générative de l’éditeur, Lykos et ses prestataires n’utiliseront pas vos prompts et résultats pour entraîner des modèles d’IA ; ces outils exigent un compte Lykos et des crédits.",
          "Compte : la connexion passe par le navigateur, et selon la documentation, une image de profil Gravatar est récupérée avec l’adresse e-mail de votre compte.",
          "Paquets et modèles tiers : selon l’EULA, Lykos n’est pas responsable de la collecte de données, des contenus ni des licences des logiciels tiers, et selon la FAQ de l’éditeur, il ne filtre pas les contenus et vous êtes responsable des contenus que vous générez et des modèles que vous téléchargez. Les modèles de CivitAI et de Hugging Face ont leurs propres licences."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Reprendre vos modèles : glissez-les dans le bon dossier du Checkpoint Manager. Par défaut le fichier est déplacé ; choisissez **Copy** dans les réglages pour garder l’original.",
          "Deux interfaces sur les mêmes fichiers : installez ComfyUI et Automatic1111 avec la méthode de partage recommandée.",
          "Générer dans l’application : ouvrez Inference avec ComfyUI lancé (connexion à 127.0.0.1:8188 sauf changement de port).",
          "Intel Arc ou AMD sous Windows : choisissez le PyTorch Index adapté au paquet."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes et solutions",
        "items": [
          "Supprimer un modèle via un dossier lié : avec les liens symboliques, le même fichier disparaît pour les autres paquets.",
          "Mauvais backend (CUDA sur une carte AMD ou l’inverse) : changez le PyTorch Index dans **Python Packages** ; la réinstallation est rarement nécessaire.",
          "Installations qui échouent : d’après la doc, manque de place, délais réseau ou quarantaine de l’antivirus.",
          "Mémoire insuffisante à la génération : image ou lot plus petits, ou modèle plus léger.",
          "Nœuds manquants dans Inference : acceptez la boîte **Install Required Extensions?**.",
          "Erreur PyTorch sur les GTX série 10 : passez à un index CUDA plus ancien."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix face aux alternatives",
        "content": [
          "Stability Matrix gère les interfaces ci-dessous au lieu de les remplacer ; Pinokio est l’autre lanceur du répertoire, et Easy Diffusion embarque son propre installeur."
        ],
        "columns": [
          "App",
          "Plateformes",
          "Modèle de prix et licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "Stability Matrix",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit, code AGPL-3.0",
            "Différence principale": "Gestionnaire d’interfaces Stable Diffusion"
          },
          {
            "App": "[Pinokio](/fr/power-local-llm/pinokio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Modèle de prix et licence": "Gratuit, MIT",
            "Différence principale": "Lanceur d’apps quelconques par scripts"
          },
          {
            "App": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Modèle de prix et licence": "Gratuit, GPL-3.0",
            "Différence principale": "Éditeur de nœuds ; installable via lui"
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
            "Modèle de prix et licence": "Gratuit, licence propre",
            "Différence principale": "Installeur Stable Diffusion en un clic"
          }
        ],
        "note": "Les fonctions et les prix des outils tiers changent ; vérifiez chaque projet avant de décider."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "ComfyUI et Automatic1111 peuvent-ils utiliser les mêmes fichiers de modèles ?",
            "a": "Oui, selon la documentation : les paquets compatibles utilisent une bibliothèque commune, via des liens ou leur fichier de configuration. Le paquet doit tout de même prendre en charge l’architecture du fichier."
          },
          {
            "q": "Qui édite Stability Matrix ?",
            "a": "Lykos, LLC, que ses conditions d’utilisation décrivent comme une société à responsabilité limitée du Delaware ; l’EULA donne une adresse de contact à Dover (Delaware), et le code est sur GitHub sous LykosAI. Le nom ressemble à Stability AI, mais rien de ce que PromptQuorum a lu n’indique que les deux sociétés soient liées. PromptQuorum n’a pas vérifié l’entité juridique au-delà de ces pages."
          },
          {
            "q": "Stability Matrix fonctionne-t-il en local ?",
            "a": "Selon l’éditeur, oui : l’EULA décrit un outil de bureau qui installe, gère et lance des paquets logiciels sur votre matériel local, et la FAQ dit qu’il et ses paquets peuvent s’utiliser entièrement hors ligne après l’installation et les téléchargements de modèles. Des fonctions en ligne facultatives existent, comme le compte Lykos, les vérifications de mise à jour, les statistiques et les outils de prompt dans le cloud."
          },
          {
            "q": "Stability Matrix est-il gratuit ?",
            "a": "L’application de base est gratuite, selon l’éditeur. Des abonnements payants facultatifs ajoutent des versions en accès anticipé, des crédits cloud et une découverte de modèles plus rapide, et ne sont pas nécessaires pour l’application de base. Les paquets installés et les modèles téléchargés ont leurs propres licences."
          },
          {
            "q": "Fonctionne-t-il sur Mac et Linux ?",
            "a": "Oui, selon l’éditeur : des versions existent pour Windows x64, macOS sur Apple silicon et Linux x64 (AppImage). Les Mac Intel ne sont pas listés, et certains paquets ont leurs propres limites ; par exemple, kohya_ss ne fonctionne que sous Windows."
          },
          {
            "q": "Quelles interfaces peut-il installer ?",
            "a": "Selon le README et la documentation : ComfyUI, Automatic1111 et des forks comme reForge, InvokeAI, SD.Next, SwarmUI, des interfaces vidéo comme FramePack et Wan2GP, et des outils d’entraînement comme OneTrainer et kohya_ss. Forge et les variantes de Fooocus sont classés comme hérités, plus activement maintenus."
          },
          {
            "q": "Envoie-t-il mes images ou mes prompts à Lykos ?",
            "a": "L’éditeur dit qu’il ne journalise que les erreurs et les plantages et qu’aucune information identifiable ni contenu généré n’est envoyé à ses serveurs ; Prompt Amplifier est une fonction cloud distincte qui exige un compte, et l’éditeur dit ne pas entraîner de modèles sur vos prompts. Les documents de l’éditeur diffèrent sur le réglage par défaut des statistiques ; vérifiez les réglages."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Stability Matrix semble une option gratuite raisonnable à essayer si vous voulez installer, mettre à jour et alterner entre plusieurs interfaces Stable Diffusion locales sous Windows, macOS sur Apple silicon ou Linux sans gérer Python et Git vous-même, et si le projet a été mis à jour récemment.",
          "Les réserves : le matériel et l’espace disque que demandent les paquets, aucun build pour Mac Intel, des paquets hérités qui ne sont plus activement maintenus, des fonctions en ligne facultatives dont le réglage par défaut des statistiques diffère d’un document de l’éditeur à l’autre, des paquets et modèles tiers aux licences propres, et des déclarations sur la vitesse et la confidentialité qui viennent de l’éditeur. Si vous ne voulez qu’une seule interface, l’installer directement ou passer par Pinokio peut être plus simple."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Stability Matrix](https://lykos.ai) — téléchargements, tarifs, FAQ et configuration requise.",
          "[Stability Matrix sur GitHub](https://github.com/LykosAI/StabilityMatrix) — code source, README, licence AGPL-3.0, paquets pris en charge.",
          "[Versions de Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases) — version 2.17.1 du 26 décembre 2026 et notes de version.",
          "[Contrat de licence utilisateur final](https://lykos.ai/legal/eula) — licence des binaires précompilés, fonctions en ligne, collecte de données, droit applicable.",
          "[Politique de confidentialité](https://lykos.ai/legal/privacy) — statistiques, rapports de plantage, comptes, traitement des données.",
          "[Documentation de Stability Matrix](https://docs.lykos.ai/stability-matrix/) — installation, paquets pris en charge, matériel, réglages, interface Inference.",
          "[Documentation des dossiers partagés](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[Problèmes courants](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[Guide du premier lancement](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[Guide d’installation des paquets](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Pinokio](/fr/power-local-llm/pinokio-review) — l’autre lanceur pour installer des apps d’IA open source.",
          "[Test de ComfyUI](/fr/power-local-llm/comfyui-review) — l’interface à nœuds que Stability Matrix peut installer.",
          "[Test d’Automatic1111](/fr/power-local-llm/automatic1111-review) — l’interface web classique que Stability Matrix peut installer.",
          "[Le répertoire complet des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/stability-matrix-review-hero-ja.webp",
    "title": "Stability Matrixレビュー：UIでモデル共有",
    "seoTitle": "Stability Matrixレビュー：UIでモデル共有",
    "intro": "Stability Matrixは、ComfyUIやAutomatic1111などのローカル画像生成UIを導入・起動する無料のデスクトップアプリ（Windows、macOS、Linux）です。特長は、対応するUIが1つのモデルフォルダーを共有し、大きなモデルをUIごとに複製しなくて済むことです。",
    "metaDescription": "Stability Matrixレビュー：ComfyUIやAutomatic1111などでモデルフォルダーを共有でき、Pythonの手作業なしで導入。手順、必要環境、よくある失敗。",
    "twitterDescription": "Stability Matrixレビュー：Stable Diffusion系UIでモデルフォルダーを共有し、PythonやGitの手作業なしで導入できる無料ランチャー。",
    "audience": "NVIDIA、AMD、Intel Arc、Apple siliconを搭載したコンピューターで、PythonやGitを手動で管理せずに、ローカルのStable Diffusion UIを導入・更新・切り替えできる無料のランチャーを探している方。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "stability matrix レビュー",
      "stability matrix ダウンロード",
      "stability matrix comfyui",
      "stability matrix pinokio 違い",
      "ローカル stable diffusion ランチャー",
      "stable diffusion パッケージマネージャー"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Stability Matrixなら複数の画像生成UIが1つのモデルフォルダーを共有でき、大きなモデルは一度ダウンロードすれば対応パッケージすべてで使えます（[共有フォルダー](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)）。** ComfyUIやAutomatic1111などは内蔵のGitとPythonで導入でき、開発元Lykosによると無料です。このレビューは2026年12月26日公開のバージョン2.17.1を対象とします。",
    "quickAnswerTop": {
      "ja": {
        "question": "複数のローカルStable Diffusion UIを使うなら、Stability Matrixは試す価値がありますか？",
        "answer": "はい。UIを切り替えて使うなら有用です。対応パッケージはモデルフォルダーを共有し、開発元によるとGitとPythonを同梱して各UIを導入します。本体は無料です。",
        "bullets": [
          "まず環境を確認：Windows 10/11、LinuxまたはApple siliconのmacOS、RAM 12GB以上、VRAM 4GB以上、空き容量20GB（50GB推奨）。開発元の案内です。",
          "データフォルダーは容量に余裕のある高速ドライブに。ポータブルモードはアプリとデータをまとめます。",
          "公式の配布元から入手し、CivitAIやHugging Faceの各モデルのライセンスを確認してください。"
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
        "label": "Stability Matrixの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "Stability Matrixとは",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "Stability Matrixの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェアと対応プラットフォーム",
        "anchor": "hardware"
      },
      {
        "label": "管理できるローカルモデル",
        "anchor": "local-models"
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
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗と対処",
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
            "text": "Stability Matrixなら複数の画像生成UIが1つのモデルフォルダーを共有でき、大きなモデルは一度ダウンロードすれば対応パッケージすべてで使えます（共有フォルダー）。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを一つインストールし、一覧から使いたい画像生成UIを選ぶと、アプリがダウンロードと設定を行うため、PythonやGitを手動でインストールする必要がありません。"
          }
        ],
        "items": [
          "特長：対応UIがモデルフォルダーを共有し、大きなファイルを二重に持たずに済みます。",
          "価格：基本アプリは開発元によると無料。ソースコードはAGPL-3.0、ビルド済みバイナリはLykosのエンドユーザー使用許諾契約の対象で、任意の有料メンバーシップでアーリーアクセス版とクラウドクレジットが追加されます。",
          "プラットフォーム：Windows（x64）、macOS（Apple siliconのみ）、Linux（x64、AppImage）。ここで扱うのは2026年12月26日公開のバージョン2.17.1で、リポジトリの最終更新は2026年12月26日です。",
          "READMEに記載のパッケージ：ComfyUI、Automatic1111とそのフォーク、InvokeAI、SD.Next、SwarmUI、動画生成・学習用のUI。ドキュメントはForgeとFooocusを、すでに積極的には保守されていないレガシーパッケージとしています。",
          "追加機能：共有モデルフォルダー、CivitAIとHugging Faceのモデルブラウザー、そしてドキュメントによると作業をComfyUIバックエンドに送るInference UI。",
          "開発元によるハードウェア要件：12GB以上のRAM、4GB以上のビデオメモリを持つNVIDIAまたはAMDのGPU、またはApple silicon、20GBの空きディスク容量（50GB推奨）。AMDのサポートは一部のパッケージで実験的です。",
          "開発元：Lykos, LLC。利用規約ではデラウェア州の有限責任会社とされています。開発元はダウンロード後はオフラインで動作すると述べています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはStability Matrixを実機でテストしていません。本レビューは開発元のサイト、ドキュメント、規約、リリースに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Stability Matrixの入手方法",
        "content": [
          "**開発元によると、Stability MatrixはWindows、Apple silicon搭載のmacOS、Linux向けの無料ダウンロードです。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[lykos.ai](https://lykos.ai)"
          },
          {
            "項目": "ダウンロード（GitHubリリース）",
            "リンク": "[Stability Matrixのリリース](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Stability Matrixドキュメント](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "項目": "エンドユーザー使用許諾契約",
            "リンク": "[LykosのEULA](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "ドキュメントによると、Windowsではzipを展開してStabilityMatrix.exeを実行し、macOSではdmgを開いてアプリをアプリケーションフォルダーにドラッグし、Linuxではzipを展開してAppImageに実行権限を付けて起動します。リリースはポータブルで自己完結しており、初回起動時にSmartScreenやGatekeeperの警告が出ることがあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "項目",
          "Stability Matrix"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Stability Matrix": "2.17.1"
          },
          {
            "項目": "最終更新",
            "Stability Matrix": "2026年12月26日（GitHubリリース）"
          },
          {
            "項目": "ソースコードのライセンス",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "項目": "ビルド済みバイナリのライセンス",
            "Stability Matrix": "Lykosエンドユーザー使用許諾契約"
          },
          {
            "項目": "対応OS",
            "Stability Matrix": "Windows、macOS（Apple silicon）、Linux"
          },
          {
            "項目": "動作場所（開発元の説明）",
            "Stability Matrix": "開発元によると、お使いのPC上"
          },
          {
            "項目": "オフライン利用（開発元の説明）",
            "Stability Matrix": "開発元によると、ダウンロード後は可"
          },
          {
            "項目": "オンライン機能（開発元の説明）",
            "Stability Matrix": "アカウント、更新、分析、クラウドツール"
          },
          {
            "項目": "動画生成",
            "Stability Matrix": "あり（Inference UI、リリースノート）"
          },
          {
            "項目": "インペインティング",
            "Stability Matrix": "記載なし"
          },
          {
            "項目": "ローカルAPIサーバー",
            "Stability Matrix": "記載なし"
          },
          {
            "項目": "RAMとVRAM（開発元の説明）",
            "Stability Matrix": "RAM 12GB以上、VRAM 4GB以上"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "Stability Matrixとは",
        "content": [
          "**これはAI画像生成ソフトウェア向けのパッケージマネージャー兼ランチャーであり、画像モデルではありません。** READMEは、Stable Diffusion向けのマルチプラットフォーム対応パッケージマネージャーとして、ワンクリックのインストールと更新、グローバルにインストール不要なGitとPythonの内蔵、別のドライブやコンピューターへ移せる完全ポータブルなデータディレクトリを挙げています。",
          "READMEには、Stable Diffusion WebUI（Automatic1111）とそのフォーク、ComfyUI、SwarmUI、InvokeAI、SD.Next、Omnichar Studio、複数のFooocus派生版といったインストール可能なWeb UIのほか、学習ツールのKohya’s GUI、OneTrainer、FluxGym、CogStudio経由のCogVideoが載っています。ドキュメントはこれらを推論用、学習用、レガシーのパッケージに分類し、ForgeとFooocus派生版をレガシー（積極的には保守されておらず、新規セットアップには非推奨）としています。",
          "チェックポイントマネージャーはインストール済みのすべてのパッケージでモデルファイルを共有し、モデルブラウザーはCivitAIとHugging Faceからモデルをメタデータとプレビュー付きで適切なフォルダーに取り込みます。ランチャーにはターミナル表示、起動引数と環境変数のエディター、Automatic1111、ComfyUI、SD Web UI-UX、SD.Next向けの拡張機能管理が含まれます。",
          "Inference UIは、タブ、プロンプトエディター、プロジェクトファイルを備えた内蔵の生成インターフェースです。ドキュメントはテキストから画像を詳しく説明し、他のタブを挙げたうえで、Inferenceには互換性のあるバックエンド（通常はStability Matrix経由でインストールしたComfyUI）が必要だと述べています。2.17.0のリリースノートでは、テキストから動画・画像から動画のタブ、プロンプトキュー、モデルカテゴリーが追加されています。",
          "開発元はLykos, LLCで、利用規約ではデラウェア州の有限責任会社とされ、連絡先住所はデラウェア州ドーバーです。READMEによると、コミュニティによってインターフェースが多くの言語に翻訳されており、ドイツ語、フランス語、スペイン語、ポルトガル語、日本語、中国語、韓国語が含まれます。PromptQuorumは開発元に連絡していません。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Stability Matrixの導入手順",
        "numberedItems": [
          "[最新リリース](https://github.com/LykosAI/StabilityMatrix/releases/latest)から自分のOS向け（Windows用zip、Apple silicon用dmg、LinuxのAppImage入りzip）を入手します。",
          "起動してライセンスに同意します。最初の画面には検出されたGPUも表示されます。",
          "空き容量の多いドライブにデータフォルダーを指定します（ポータブルモードが既定です）。",
          "**Packages → Add Package**を開き、InferenceタブからUIを選び、PyTorch IndexがGPUに合っているか確認します。",
          "インストール後、Packages画面から起動します。",
          "Model Browserで追加するか、手持ちのファイルをCheckpoint Managerにドラッグします。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "ハードウェアと対応プラットフォーム",
        "content": [
          "**開発元はWindows 10と11、Linux、Apple silicon搭載のmacOSを挙げ、NVIDIA、AMD、Intel Arc、Apple siliconのGPUに対応するとしています。** ウェブサイトのFAQでは、空きSSD容量20GB（50GB推奨）、12GB以上のRAM、4GB以上のビデオメモリを持つNVIDIAまたはAMDのGPU、あるいはApple siliconが挙げられ、AMDのサポートは一部のパッケージで実験的だと注記されています。リリース2.17.1にはWindows x64のzip、macOS arm64のdmg、Linux x64のzipがあり、Intel Mac向けのビルドは記載されていません。"
        ],
        "items": [
          "NVIDIA（Windows、Linux）：CUDA。ドキュメントによると、標準のPyTorchビルドにはバージョン580以降のドライバーが必要で、Turing（RTX 2000シリーズ）以降のカードが推奨されています。",
          "AMD：ドキュメントによると、Windowsではネイティブ ROCm（実験的、特定のアーキテクチャのみ）、その他のカード向けのZLUDA、または幅広く互換性があるものの概して遅いとされるDirectMLを使います。LinuxではROCmを使い、Stability MatrixがインストールしないシステムレベルのROCmが必要です。",
          "Intel：ドキュメントによると、Intel Arcグラフィックス（Windows、Linux）でIPEXを使います。古い統合型Intelグラフィックスは、IPEX対応とは認識されません。",
          "Apple silicon：ドキュメントによると、M1以降でMPSを使います。Intel Macは対象外です。",
          "CPU：対応GPUが見つからない場合の代替手段で、ドキュメントはどのGPUバックエンドよりもはるかに遅いとしています。",
          "ドキュメントに記載のパッケージごとの制限：kohya_ssはWindowsのみ、FizgigはNVIDIAのみ、ComfyUI-ZludaはWindows専用のAMD向け経路です。実際の速度と互換性はパッケージ、モデル、ドライバーによって変わり。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "管理できるローカルモデル",
        "columns": [
          "モデルの種類",
          "共有フォルダー"
        ],
        "rows": [
          {
            "モデルの種類": "チェックポイント・拡散モデル",
            "共有フォルダー": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "モデルの種類": "LoRA・Embedding",
            "共有フォルダー": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "モデルの種類": "VAE・テキストエンコーダー",
            "共有フォルダー": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "モデルの種類": "ControlNet・アップスケーラー",
            "共有フォルダー": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "公式ドキュメントによると.safetensors、.ckpt、.pt、.ggufなどを取り込めます。読み込めるかはパッケージ次第です。"
      },
      "pricing": {
        "id": "pricing",
        "title": "価格とライセンス",
        "content": [
          "**基本アプリは、開発元によると無料です。開発元はStability Matrixを無料のオープンソースと呼び、メンバーシップは完全に任意だと述べています。** ライセンスは二つあります。ソースコードはAGPL-3.0（LICENSEファイル）で、lykos.ai、アプリ内アップデーター、GitHubリリースから入手するビルド済みバイナリはLykosのエンドユーザー使用許諾契約（EULA）の対象です。EULAは、オープンソース上の権利を制限しないとしています。",
          "EULAによると、通知やブランド表示の削除・改変、改変したバイナリをStability MatrixまたはLykosの名称で許可なく再配布すること、アプリの配布に対して金銭を請求することはできません。EULAはまた、管理対象のツールで作成したものはお客様のものであり、Lykosはインストールされるサードパーティ製パッケージを開発も推奨もしておらず、それらのパッケージとモデルには独自のライセンスがあって利用者自身が確認する必要がある、としています。",
          "任意の有料メンバーシップがあります（無料のBasicのほか、Supporter、Insider、Pioneer、Visionary）。開発元の料金ページによると、Prompt AmplifierやImage Analyzerなどのクラウド機能用の月次クレジット、アーリーアクセス版、モデル探索の高速化、リリースでのクレジット表記が加わり、設定ドキュメントによるとPreviewとDevの更新チャンネルにはアクティブなメンバーシップが必要です。金額は開発元の課金システムから読み込まれるため、ここでは繰り返しません。料金ページをご確認ください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと未解決の点",
        "content": [
          "**開発元は、Stability Matrixがパッケージをローカルのハードウェア上で管理・起動し、インストールとモデルのダウンロードが終われば、パッケージとあわせて完全にオフラインで使えると述べています。** EULAにはオンライン機能も記載されています。アカウントのサインイン、メンバーシップの確認、匿名化された利用状況の分析、アップデート確認、そしてアカウントとインターネット接続が必要なPrompt Amplifierなどのクラウド機能です。これらは開発元の説明です。検討すべき点は次のとおりです。"
        ],
        "items": [
          "分析：プライバシーポリシー（2026年11月29日更新）によると、分析は初回セットアップ時のオプトインで、設定から変更できます。一方、設定ドキュメントは分析がデフォルトで有効（オプトアウト）だとしています。EULAはアプリのバージョン、プラットフォーム、OS、GPU情報、インストール済みパッケージ、初回セットアップの選択を挙げ、ドキュメントはハードウェア情報、モデルの閲覧履歴、個人データ、APIキーは含まれないとしています。開発元の文書の間で説明が異なるため、初回起動後に設定を確認してください。",
          "クラッシュレポート：プライバシーポリシーによると、アプリには自動のエラー・クラッシュ報告が含まれ、起動引数で無効にできます。ウェブサイトのFAQは、識別可能な情報や生成されたコンテンツが開発元のサーバーに送られることはないとしています。",
          "クラウドのプロンプトツール：開発元の生成AI追加規約によると、Lykosとそのサービス提供者は、プロンプトと出力をAIモデルの学習に使いません。これらのツールにはLykosアカウントとクレジットが必要です。",
          "アカウント：サインインはブラウザーで行われ、ドキュメントによるとアカウントのメールアドレスを使ってGravatarのプロフィール画像が取得されます。",
          "サードパーティ製のパッケージとモデル：EULAによると、Lykosはサードパーティ製ソフトウェアのデータ収集、コンテンツ、ライセンスについて責任を負いません。開発元のFAQによると、コンテンツのフィルタリングは行わず、生成するコンテンツとダウンロードするモデルについては利用者に責任があります。CivitAIやHugging Faceのモデルには、それぞれ独自のライセンスがあります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "手持ちのモデルは該当フォルダーへドラッグします。既定では移動になるため、元を残すなら設定で**Copy**を選びます。",
          "ComfyUIとAutomatic1111を同じファイルで使うには、推奨の共有方式のまま導入します。",
          "アプリ内で生成：ComfyUIを起動した状態でInferenceを開きます（ポートを変えていなければ127.0.0.1:8188に接続）。",
          "WindowsでIntel ArcやAMDを使う場合は、対応するPyTorch Indexを選びます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗と対処",
        "items": [
          "リンクされたフォルダーからモデルを削除する：シンボリックリンク共有では他のパッケージが使う同じファイルが消えます。",
          "バックエンドの選び間違い（AMDにCUDAなど）：**Python Packages**でPyTorch Indexを変えます。再インストールは通常不要です。",
          "インストール失敗：公式ドキュメントは容量不足、通信タイムアウト、ウイルス対策の隔離を挙げています。",
          "生成中のメモリ不足：画像サイズやバッチを小さくするか、軽いモデルにします。",
          "Inferenceでノード不足：**Install Required Extensions?**を承認します。",
          "GTX 10系でPyTorchエラー：古いCUDAインデックスに切り替えます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrixと代替ツールの比較",
        "content": [
          "Stability Matrixは以下のUIを置き換えるのではなく管理します。Pinokioはディレクトリにあるもう一つのランチャーで、Easy Diffusionは独自のインストーラーを同梱しています。"
        ],
        "columns": [
          "アプリ",
          "対応環境",
          "価格モデルとライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Stability Matrix",
            "対応環境": "Windows、Mac、Linux",
            "価格モデルとライセンス": "無料、AGPL-3.0ソース",
            "主な違い": "Stable Diffusion UIの管理ツール"
          },
          {
            "アプリ": "[Pinokio](/ja/power-local-llm/pinokio-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格モデルとライセンス": "無料、MIT",
            "主な違い": "スクリプトで任意のアプリを起動"
          },
          {
            "アプリ": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格モデルとライセンス": "無料、GPL-3.0",
            "主な違い": "ノードエディター。経由で導入可"
          },
          {
            "アプリ": "[InvokeAI](/ja/power-local-llm/invokeai-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格モデルとライセンス": "無料セルフホスト、Apache 2.0",
            "主な違い": "レイヤー付きの統合キャンバス"
          },
          {
            "アプリ": "[Easy Diffusion](/ja/power-local-llm/easy-diffusion-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格モデルとライセンス": "無料、独自ライセンス",
            "主な違い": "ワンクリックのSDインストーラー"
          }
        ],
        "note": "他社の機能や価格は変わります。決める前に各プロジェクトを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ComfyUIとAutomatic1111で同じモデルファイルを使えますか？",
            "a": "公式ドキュメントによると可能です。対応パッケージはリンクや各自の設定ファイルを通じて共有ライブラリを使います。ただし、そのモデルの構造に対応するパッケージである必要があります。"
          },
          {
            "q": "Stability Matrixを作っているのは誰ですか？",
            "a": "Lykos, LLCです。利用規約ではデラウェア州の有限責任会社とされ、EULAにはデラウェア州ドーバーの連絡先住所が記載され、コードはGitHubのLykosAIにあります。名前はStability AIに似ていますが、PromptQuorumが読んだ範囲に両社の関係を示す記述はありません。PromptQuorumは、これらのページ以外で法人を検証していません。"
          },
          {
            "q": "Stability Matrixはローカルで動きますか？",
            "a": "開発元によると、はい。EULAは、ソフトウェアパッケージをローカルのハードウェア上でインストール・管理・起動するデスクトップツールと説明し、FAQはインストールとモデルのダウンロード後は、本体とパッケージを完全にオフラインで使えるとしています。Lykosアカウント、アップデート確認、分析、クラウドのプロンプトツールといった任意のオンライン機能もあります。"
          },
          {
            "q": "Stability Matrixは無料ですか？",
            "a": "開発元によると、基本アプリは無料です。任意の有料メンバーシップでアーリーアクセス版、クラウドクレジット、モデル探索の高速化が加わりますが、基本アプリには不要です。インストールされるパッケージやダウンロードするモデルには独自のライセンスがあります。"
          },
          {
            "q": "MacとLinuxで動きますか？",
            "a": "開発元によると、はい。Windows x64、Apple silicon搭載のmacOS、Linux x64（AppImage）向けのリリースがあります。Intel Macは記載されておらず、パッケージによっては独自の制限があります（たとえばkohya_ssはWindowsのみ）。"
          },
          {
            "q": "どのUIをインストールできますか？",
            "a": "READMEとドキュメントによると、ComfyUI、Automatic1111とreForgeなどのフォーク、InvokeAI、SD.Next、SwarmUI、FramePackやWan2GPなどの動画UI、OneTrainerやkohya_ssなどの学習ツールです。ForgeとFooocus派生版はレガシーとされ、積極的には保守されていません。"
          },
          {
            "q": "画像やプロンプトはLykosに送られますか？",
            "a": "開発元は、記録するのはエラーとクラッシュのみで、識別可能な情報や生成されたコンテンツはサーバーに送られないと述べています。Prompt Amplifierはアカウントが必要な別のクラウド機能で、開発元はプロンプトで学習しないとしています。分析のデフォルト設定は開発元の文書の間で説明が異なるため、設定を確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Windows、Apple silicon搭載のmacOS、Linuxで、PythonやGitを自分で管理せずに複数のローカルStable Diffusion UIを導入・更新・切り替えたく、プロジェクトが最近更新されていることを踏まえると、Stability Matrixは試してみる価値のある無料の選択肢に見えます。",
          "留意点は次のとおりです。パッケージが必要とするハードウェアとディスク容量、Intel Mac向けビルドがないこと、積極的には保守されていないレガシーパッケージ、開発元の文書の間で分析のデフォルト設定の説明が異なる任意のオンライン機能、独自のライセンスを持つサードパーティ製のパッケージとモデル、そして開発元による速度とプライバシーの説明です。使いたいUIが一つだけなら、直接インストールするかPinokioのほうが簡単な場合があります。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Stability Matrixのウェブサイト](https://lykos.ai) — ダウンロード、料金、FAQ、システム要件。",
          "[GitHubのStability Matrix](https://github.com/LykosAI/StabilityMatrix) — ソースコード、README、AGPL-3.0ライセンス、対応パッケージ。",
          "[Stability Matrixのリリース](https://github.com/LykosAI/StabilityMatrix/releases) — 2026年12月26日公開のバージョン2.17.1とリリースノート。",
          "[エンドユーザー使用許諾契約](https://lykos.ai/legal/eula) — ビルド済みバイナリのライセンス、オンライン機能、データ収集、準拠法。",
          "[プライバシーポリシー](https://lykos.ai/legal/privacy) — 分析、クラッシュ報告、アカウント、データの取り扱い。",
          "[Stability Matrixドキュメント](https://docs.lykos.ai/stability-matrix/) — インストール、対応パッケージ、ハードウェア、設定、Inference UI。",
          "[共有フォルダーの公式ドキュメント](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[よくある問題（トラブルシューティング）](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[初回起動ガイド](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[パッケージ導入ガイド](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Pinokioレビュー](/ja/power-local-llm/pinokio-review) — オープンソースAIアプリを導入するもう一つのランチャー。",
          "[ComfyUIレビュー](/ja/power-local-llm/comfyui-review) — Stability MatrixでインストールできるノードベースのUI。",
          "[Automatic1111レビュー](/ja/power-local-llm/automatic1111-review) — Stability Matrixでインストールできる定番のWeb UI。",
          "[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/stability-matrix-review-hero-zh.webp",
    "title": "Stability Matrix 评测：多个界面共享模型",
    "seoTitle": "Stability Matrix 评测：多个界面共享模型",
    "intro": "Stability Matrix 是一款免费桌面应用（Windows、macOS、Linux），用于安装和启动 ComfyUI、Automatic1111 等本地图像生成界面。亮点是兼容的界面共用一个模型文件夹，大模型文件不必为每个应用各存一份。",
    "metaDescription": "Stability Matrix 评测：让 ComfyUI、Automatic1111 等共享一个模型文件夹，无需手动配置 Python。本文介绍安装步骤、硬件要求、用法和常见错误。",
    "twitterDescription": "Stability Matrix 评测：免费启动器，让多个 Stable Diffusion 界面共享模型文件夹，无需手动配置 Python 和 Git。",
    "audience": "拥有 NVIDIA、AMD、Intel Arc 或 Apple 芯片电脑，想用一个免费启动器安装、更新并切换本地 Stable Diffusion 界面，而不必手动管理 Python 和 Git 的用户。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "stability matrix 评测",
      "stability matrix 下载",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "本地 stable diffusion 启动器",
      "stable diffusion 包管理器"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Stability Matrix 让本地图像界面共用一个模型文件夹：大模型下载一次，就能在每个兼容的软件包中使用（[共享文件夹](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)）。** 它还用自带的 Git 和 Python 安装 ComfyUI、Automatic1111 等界面，开发方 Lykos 称其免费。本评测针对 2026 年 12 月 26 日发布的 2.17.1 版。",
    "quickAnswerTop": {
      "zh": {
        "question": "想用多个本地 Stable Diffusion 界面，Stability Matrix 值得一试吗？",
        "answer": "值得，尤其当你经常切换界面时：兼容的软件包共享模型文件夹，开发方称应用自带 Git 和 Python 并帮你安装各个界面。核心应用免费。",
        "bullets": [
          "先核对硬件：Windows 10 或 11、Linux 或 Apple 芯片的 macOS、内存 12 GB 以上、显存 4 GB 以上、可用空间 20 GB（建议 50 GB），以开发方说明为准。",
          "把数据目录放在空间充足的高速磁盘；便携模式让应用和数据放在一起。",
          "只从官方来源下载，并阅读来自 CivitAI 或 Hugging Face 的每个模型的许可。"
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
        "label": "获取 Stability Matrix",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "它是什么",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "安装和设置 Stability Matrix",
        "anchor": "setup"
      },
      {
        "label": "硬件与平台",
        "anchor": "hardware"
      },
      {
        "label": "可以管理哪些本地模型",
        "anchor": "local-models"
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
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误与解决办法",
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
            "text": "Stability Matrix 让本地图像界面共用一个模型文件夹：大模型下载一次，就能在每个兼容的软件包中使用（共享文件夹）。"
          },
          {
            "type": "plain-terms",
            "text": "你安装一个应用，从列表里选想用的图像生成界面，应用会替你下载并配置好，所以不必手动安装 Python 或 Git。"
          }
        ],
        "items": [
          "亮点：兼容界面共享模型文件夹，大文件不用重复存放。",
          "价格：据开发方称核心应用免费。源代码采用 AGPL-3.0，预编译程序适用 Lykos 的最终用户许可协议，可选的付费会员提供抢先体验版本和云端额度。",
          "平台：Windows（x64）、macOS（仅限 Apple 芯片）和 Linux（x64，AppImage）；本文针对 2026 年 12 月 26 日发布的 2.17.1 版，代码仓库最近一次更改是在 2026 年 12 月 26 日。",
          "README 所列的软件包：ComfyUI、Automatic1111 及其分支、InvokeAI、SD.Next、SwarmUI，以及视频和训练界面；文档把 Forge 和 Fooocus 列为不再积极维护的旧版软件包。",
          "附加功能：共享的模型文件夹、CivitAI 和 Hugging Face 模型浏览器，以及一个据文档称会把工作交给 ComfyUI 后端的 Inference 界面。",
          "开发方给出的硬件要求：12 GB 以上内存、显存 4 GB 以上的 NVIDIA 或 AMD GPU，或 Apple 芯片，以及 20 GB 可用磁盘空间（建议 50 GB）；部分软件包对 AMD 的支持仍属实验性质。",
          "开发方：Lykos, LLC，其服务条款称其为特拉华州有限责任公司。开发方称应用在下载完成后可离线使用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Stability Matrix 做过实际测试。本评测依据开发方的网站、文档、法律页面和发布页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Stability Matrix",
        "content": [
          "**据开发方称，Stability Matrix 可免费下载，支持 Windows、Apple 芯片的 macOS 和 Linux。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[lykos.ai](https://lykos.ai)"
          },
          {
            "项目": "下载（GitHub Releases）",
            "链接": "[Stability Matrix 发布页](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "项目": "文档",
            "链接": "[Stability Matrix 文档](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "项目": "最终用户许可协议",
            "链接": "[Lykos EULA](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "据文档所述：在 Windows 上解压 zip 并运行 StabilityMatrix.exe；在 macOS 上打开 dmg，把应用拖进“应用程序”；在 Linux 上解压 zip，给 AppImage 添加可执行权限后运行。发布版是便携式、自包含的，首次启动时 SmartScreen 或 Gatekeeper 可能弹出警告。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Stability Matrix"
        ],
        "rows": [
          {
            "属性": "版本",
            "Stability Matrix": "2.17.1"
          },
          {
            "属性": "最近更新",
            "Stability Matrix": "2026 年 12 月 26 日（GitHub 发布）"
          },
          {
            "属性": "源代码许可证",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "属性": "预编译程序许可证",
            "Stability Matrix": "Lykos 最终用户许可协议"
          },
          {
            "属性": "操作系统",
            "Stability Matrix": "Windows、macOS（Apple 芯片）、Linux"
          },
          {
            "属性": "运行位置（开发方说法）",
            "Stability Matrix": "据开发方称，在你自己的电脑上"
          },
          {
            "属性": "离线使用（开发方说法）",
            "Stability Matrix": "据开发方称，下载完成后可以"
          },
          {
            "属性": "联网功能（开发方说法）",
            "Stability Matrix": "账号、更新、分析、云端工具"
          },
          {
            "属性": "视频生成",
            "Stability Matrix": "有，在 Inference 界面（发布说明）"
          },
          {
            "属性": "局部重绘",
            "Stability Matrix": "未说明"
          },
          {
            "属性": "本地 API 服务器",
            "Stability Matrix": "未说明"
          },
          {
            "属性": "内存与显存（开发方说法）",
            "Stability Matrix": "内存 12 GB 以上；显存 4 GB 以上"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "Stability Matrix 是什么",
        "content": [
          "**它是面向 AI 图像生成软件的软件包管理器和启动器，而不是图像模型。** README 称它是面向 Stable Diffusion 的跨平台软件包管理器，支持一键安装和更新，内置 Git 和 Python，因此无需全局安装，并带有完全便携的数据目录，可以随时迁移到其他硬盘或电脑。",
          "README 列出了可安装的 Web 界面，包括 Stable Diffusion WebUI（Automatic1111）及其分支、ComfyUI、SwarmUI、InvokeAI、SD.Next、Omnichar Studio 和多个 Fooocus 变体，以及训练工具 Kohya’s GUI、OneTrainer、FluxGym，还有通过 CogStudio 使用的 CogVideo。文档把它们分为推理、训练和旧版软件包，并把 Forge 和 Fooocus 变体列为旧版：不再积极维护，不建议用于新的配置。",
          "检查点管理器在所有已安装的软件包之间共享模型文件，模型浏览器可从 CivitAI 和 Hugging Face 把模型连同元数据和预览图导入正确的文件夹。启动器包含终端视图、启动参数和环境变量编辑器，以及针对 Automatic1111、ComfyUI、SD Web UI-UX 和 SD.Next 的扩展管理。",
          "Inference 界面是内置的生成界面，带有标签页、提示词编辑器和项目文件。文档详细介绍了文生图，列出了其他标签页，并说明 Inference 需要兼容的后端，通常是通过 Stability Matrix 安装的 ComfyUI；2.17.0 的发布说明新增了文生视频和图生视频标签页、提示词队列和模型分类。",
          "开发方是 Lykos, LLC，其服务条款称其为特拉华州有限责任公司，联系地址在特拉华州多佛。据 README，社区已把界面翻译成多种语言，包括德语、法语、西班牙语、葡萄牙语、日语、中文和韩语。PromptQuorum 没有联系开发方。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装和设置 Stability Matrix",
        "numberedItems": [
          "从[最新发布页](https://github.com/LykosAI/StabilityMatrix/releases/latest)下载适合系统的版本：Windows zip、macOS dmg（Apple 芯片）或含 AppImage 的 Linux zip。",
          "启动应用，在欢迎窗口接受许可协议，窗口会显示检测到的显卡。",
          "在空间充足的磁盘上选择数据目录（默认开启便携模式）。",
          "打开 **Packages → Add Package**，在 Inference 标签中选择界面，并确认 PyTorch Index 与显卡匹配。",
          "安装后在 Packages 页面启动。",
          "用 Model Browser 下载模型，或把自己的文件拖入 Checkpoint Manager。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件与平台",
        "content": [
          "**开发方列出了 Windows 10 和 11、Linux 以及 Apple 芯片的 macOS，支持 NVIDIA、AMD、Intel Arc 和 Apple 芯片 GPU。** 网站常见问题给出的是 20 GB 可用 SSD 空间（建议 50 GB）、12 GB 以上内存，以及显存 4 GB 以上的 NVIDIA 或 AMD GPU，或 Apple 芯片，并注明部分软件包对 AMD 的支持属实验性质。2.17.1 版提供 Windows x64 zip、macOS arm64 dmg 和 Linux x64 zip，未列出 Intel Mac 版本。"
        ],
        "items": [
          "NVIDIA（Windows、Linux）：CUDA；据文档称，默认的 PyTorch 构建需要 580 或更新版本的驱动，并建议使用 Turing（RTX 2000 系列）或更新的显卡。",
          "AMD：据文档称，Windows 使用原生 ROCm（实验性，仅限部分架构）、面向其他显卡的 ZLUDA，或 DirectML（文档称其兼容性广但通常更慢）；Linux 使用 ROCm，并需要系统级的 ROCm 安装，Stability Matrix 不会代为安装。",
          "Intel：据文档称，在 Intel Arc 显卡（Windows、Linux）上使用 IPEX；较旧的集成 Intel 显卡不会被识别为支持 IPEX。",
          "Apple 芯片：据文档称，使用 M1 及更新芯片的 MPS；不涵盖 Intel Mac。",
          "CPU：找不到受支持的 GPU 时的退路，文档称其比任何 GPU 后端都慢得多。",
          "据文档所述的软件包限制：kohya_ss 仅限 Windows，Fizgig 仅限 NVIDIA，ComfyUI-Zluda 是仅限 Windows 的 AMD 路径；实际速度与兼容性取决于软件包、模型和驱动。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "可以管理哪些本地模型",
        "columns": [
          "模型类型",
          "共享文件夹"
        ],
        "rows": [
          {
            "模型类型": "Checkpoint 和扩散模型",
            "共享文件夹": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "模型类型": "LoRA 和 Embedding",
            "共享文件夹": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "模型类型": "VAE 和文本编码器",
            "共享文件夹": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "模型类型": "ControlNet 和放大模型",
            "共享文件夹": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "据文档，管理器可导入 .safetensors、.ckpt、.pt、.gguf 等文件；能否加载取决于软件包。"
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可证",
        "content": [
          "**据开发方称，核心应用免费，开发方称 Stability Matrix 是免费开源软件，并表示会员完全可选。** 适用两种许可证：源代码采用 AGPL-3.0（LICENSE 文件），从 lykos.ai、应用内更新程序或 GitHub Releases 获得的预编译程序适用 Lykos 的最终用户许可协议（EULA），该协议称不会限制你的开源权利。",
          "据 EULA，你不得移除或更改其中的声明和品牌标识，不得未经许可以 Stability Matrix 或 Lykos 的名义再分发修改过的程序，也不得就分发该应用收取费用。EULA 还称，你用所管理的工具创作的内容归你所有，Lykos 既不开发也不推荐所安装的第三方软件包，这些软件包及其模型适用各自的许可证，需要你自行核对。",
          "另有可选的付费会员（Supporter、Insider、Pioneer 和 Visionary，另有免费的 Basic 等级）。据开发方的定价页面，会员可获得用于 Prompt Amplifier、Image Analyzer 等云端功能的每月额度、抢先体验版本、更快的模型发现以及发布说明中的署名；据设置文档，Preview 和 Dev 更新通道需要有效会员资格。具体金额从开发方的计费系统加载，此处不重复，请查看定价页面。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与未解决的问题",
        "content": [
          "**开发方称，Stability Matrix 在你的本地硬件上管理并启动软件包，安装和模型下载完成后，它连同其软件包可完全离线使用。** EULA 还列出了联网功能：账号登录、会员资格检查、匿名化的使用情况分析、更新检查，以及需要账号和互联网连接的 Prompt Amplifier 等云端功能。以下均为开发方的说法。需要权衡的几点："
        ],
        "items": [
          "分析：据隐私政策（2026 年 11 月 29 日更新），分析在首次设置时为选择加入，可在设置中更改；而设置文档称分析默认启用（可选择退出）。EULA 列出应用版本、平台、操作系统、GPU 信息、已安装的软件包和首次设置时的选择，文档则称不包含硬件信息、模型浏览记录、个人数据或 API 密钥。开发方的文件说法不一，请在首次启动后检查该设置。",
          "崩溃报告：据隐私政策，应用包含可通过启动参数关闭的自动错误和崩溃报告；据网站常见问题，可识别的信息和生成的内容绝不会发送到开发方的服务器。",
          "云端提示词工具：据开发方的生成式 AI 补充条款，Lykos 及其服务提供商不会用你的提示词和输出来训练 AI 模型；这些工具需要 Lykos 账号和额度。",
          "账号：登录通过浏览器完成，据文档称，会使用你的账号邮箱获取 Gravatar 头像。",
          "第三方软件包与模型：据 EULA，Lykos 不对第三方软件的数据收集、内容或许可证负责；据开发方的常见问题，它不过滤内容，你需要对自己生成的内容和下载的模型负责。来自 CivitAI 和 Hugging Face 的模型有各自的许可证。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "导入已有模型：拖到 Checkpoint Manager 的对应文件夹。默认是移动文件，想保留原件请在设置中选 **Copy**。",
          "让两个界面用同一批文件：安装 ComfyUI 和 Automatic1111，保持各自推荐的共享方式。",
          "在应用内生成：ComfyUI 运行时打开 Inference（未改端口时连接 127.0.0.1:8188）。",
          "Windows 上用 Intel Arc 或 AMD：为软件包选择匹配的 PyTorch Index。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误与解决办法",
        "items": [
          "通过链接文件夹删除模型：使用符号链接时，其他软件包用的同一个文件也会消失。",
          "后端选错（在 AMD 卡上装 CUDA 或相反）：在 **Python Packages** 中更改 PyTorch Index，通常无需重装。",
          "安装失败：文档列出磁盘空间不足、网络超时和杀毒软件隔离。",
          "生成时显存不足：缩小图像或批量，或换占用更少的模型。",
          "Inference 缺少节点：接受 **Install Required Extensions?** 对话框。",
          "GTX 10 系列出现 PyTorch 错误：换用较旧的 CUDA 索引。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix 与替代方案对比",
        "content": [
          "Stability Matrix 管理下列界面而不是取代它们；Pinokio 是目录中的另一款启动器，Easy Diffusion 则自带安装程序。"
        ],
        "columns": [
          "应用",
          "平台",
          "定价模式与许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Stability Matrix",
            "平台": "Windows、Mac、Linux",
            "定价模式与许可证": "免费，AGPL-3.0 源码",
            "主要区别": "管理 Stable Diffusion 界面"
          },
          {
            "应用": "[Pinokio](/zh/power-local-llm/pinokio-review)",
            "平台": "Mac、Windows、Linux",
            "定价模式与许可证": "免费，MIT",
            "主要区别": "通过脚本启动任意应用"
          },
          {
            "应用": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "平台": "Mac、Windows、Linux",
            "定价模式与许可证": "免费，GPL-3.0",
            "主要区别": "节点编辑器；可经它安装"
          },
          {
            "应用": "[InvokeAI](/zh/power-local-llm/invokeai-review)",
            "平台": "Windows、Mac、Linux",
            "定价模式与许可证": "免费自托管，Apache 2.0",
            "主要区别": "带图层的统一画布"
          },
          {
            "应用": "[Easy Diffusion](/zh/power-local-llm/easy-diffusion-review)",
            "平台": "Windows、Mac、Linux",
            "定价模式与许可证": "免费，自有许可证",
            "主要区别": "一键安装 Stable Diffusion"
          }
        ],
        "note": "第三方的功能和价格会变化，决定前请核对各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ComfyUI 和 Automatic1111 能用同一批模型文件吗？",
            "a": "可以。据文档，兼容的软件包通过链接或自身配置文件使用共享模型库。但软件包仍需支持该模型的架构。"
          },
          {
            "q": "Stability Matrix 是谁做的？",
            "a": "Lykos, LLC，其服务条款称其为特拉华州有限责任公司；EULA 给出的联系地址在特拉华州多佛，代码托管在 GitHub 的 LykosAI 名下。名称与 Stability AI 相近，但 PromptQuorum 读到的内容中没有说明两家公司有关联。PromptQuorum 没有在这些页面之外核实该法律实体。"
          },
          {
            "q": "Stability Matrix 在本地运行吗？",
            "a": "据开发方称，是的：EULA 把它描述为在你本地硬件上安装、管理和启动软件包的桌面工具，常见问题则称安装和模型下载完成后，它及其软件包可完全离线使用。同时存在可选的联网功能，如 Lykos 账号、更新检查、分析和云端提示词工具。"
          },
          {
            "q": "Stability Matrix 免费吗？",
            "a": "据开发方称，核心应用免费。可选的付费会员提供抢先体验版本、云端额度和更快的模型发现，核心应用并不需要。所安装的软件包和所下载的模型有各自的许可证。"
          },
          {
            "q": "它能在 Mac 和 Linux 上运行吗？",
            "a": "据开发方称可以：提供 Windows x64、Apple 芯片 macOS 和 Linux x64（AppImage）的发布版。未列出 Intel Mac，且部分软件包有自己的限制，例如 kohya_ss 仅限 Windows。"
          },
          {
            "q": "它能安装哪些界面？",
            "a": "据 README 和文档：ComfyUI、Automatic1111 及 reForge 等分支、InvokeAI、SD.Next、SwarmUI，FramePack 和 Wan2GP 等视频界面，以及 OneTrainer 和 kohya_ss 等训练工具。Forge 和 Fooocus 变体被列为旧版，不再积极维护。"
          },
          {
            "q": "它会把我的图片或提示词发送给 Lykos 吗？",
            "a": "开发方称它只记录错误和崩溃，不会把可识别的信息或生成的内容发送到其服务器；Prompt Amplifier 是需要账号的独立云端功能，开发方称不会用你的提示词训练模型。开发方的文件对分析的默认状态说法不一，请检查设置。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想在 Windows、Apple 芯片的 macOS 或 Linux 上安装、更新并切换多个本地 Stable Diffusion 界面，又不想自己管理 Python 和 Git，而且项目最近有更新，Stability Matrix 看起来是个合理的免费选择，值得试用。",
          "需要保留的看法：软件包所需的硬件和磁盘空间、没有 Intel Mac 版本、不再积极维护的旧版软件包、开发方文件之间对分析默认状态说法不一的可选联网功能、各有许可证的第三方软件包和模型，以及来自开发方的速度和隐私说法。如果你只想用一个界面，直接安装它或使用 Pinokio 可能更简单。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Stability Matrix 官网](https://lykos.ai) — 下载、定价、常见问题和系统要求。",
          "[GitHub 上的 Stability Matrix](https://github.com/LykosAI/StabilityMatrix) — 源代码、README、AGPL-3.0 许可证、支持的软件包。",
          "[Stability Matrix 发布页](https://github.com/LykosAI/StabilityMatrix/releases) — 2026 年 12 月 26 日发布的 2.17.1 版及发布说明。",
          "[最终用户许可协议](https://lykos.ai/legal/eula) — 预编译程序的许可证、联网功能、数据收集、适用法律。",
          "[隐私政策](https://lykos.ai/legal/privacy) — 分析、崩溃报告、账号、数据处理。",
          "[Stability Matrix 文档](https://docs.lykos.ai/stability-matrix/) — 安装、支持的软件包、硬件支持、设置、Inference 界面。",
          "[共享文件夹文档](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[常见问题排查](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[首次启动指南](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[软件包安装指南](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Pinokio 评测](/zh/power-local-llm/pinokio-review) — 另一款用于安装开源 AI 应用的启动器。",
          "[ComfyUI 评测](/zh/power-local-llm/comfyui-review) — Stability Matrix 可以安装的节点式界面。",
          "[Automatic1111 评测](/zh/power-local-llm/automatic1111-review) — Stability Matrix 可以安装的经典 Web 界面。",
          "[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。"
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
    "heroImage": "/images/stability-matrix-review-hero-es.webp",
    "title": "Stability Matrix Review: una carpeta para tus UIs",
    "seoTitle": "Stability Matrix Review: una carpeta para tus UIs",
    "intro": "Stability Matrix es una aplicación gratuita para Windows, macOS y Linux que instala y abre interfaces locales de imagen como ComfyUI y Automatic1111. Lo que destaca: las interfaces compatibles comparten una carpeta de modelos, así un archivo grande no se copia en cada app.",
    "metaDescription": "Stability Matrix Review: una carpeta de modelos compartida para ComfyUI, Automatic1111 y más, sin configurar Python a mano. Instalación y fallos.",
    "twitterDescription": "Stability Matrix Review: lanzador gratuito que da a tus interfaces de Stable Diffusion una carpeta de modelos común y las instala sin configurar Python ni Git.",
    "audience": "Personas con un equipo con gráfica NVIDIA, AMD, Intel Arc o con Apple silicon que quieren un lanzador gratuito para instalar, actualizar y cambiar entre interfaces locales de Stable Diffusion sin gestionar Python y Git a mano.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "stability matrix reseña",
      "stability matrix descargar",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "lanzador stable diffusion local",
      "gestor de paquetes stable diffusion"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Stability Matrix hace que tus interfaces de imagen compartan una carpeta de modelos: descargas un modelo grande una vez y lo usas en cada paquete compatible ([carpetas compartidas](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)).** Además instala ComfyUI, Automatic1111 y otras con su propio Git y Python, y según su desarrollador, Lykos, es gratuito. Esta review cubre la versión 2.17.1, del 26 de diciembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vale la pena Stability Matrix para usar varias interfaces locales de Stable Diffusion?",
        "answer": "Sí, si alternas entre interfaces: los paquetes compatibles comparten carpeta de modelos y, según el desarrollador, la app incluye Git y Python e instala cada interfaz por ti. La app principal es gratis.",
        "bullets": [
          "Comprueba antes el hardware: Windows 10 u 11, Linux o macOS con Apple silicon, 12 GB de RAM o más, 4 GB de memoria de vídeo o más y 20 GB libres (50 GB recomendados), según el desarrollador.",
          "Pon la carpeta de datos en una unidad rápida con espacio; el modo portátil mantiene juntos app y datos.",
          "Descarga solo de fuentes oficiales y lee la licencia de cada modelo de CivitAI o Hugging Face."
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
        "label": "Cómo obtener Stability Matrix",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "Cómo instalar Stability Matrix",
        "anchor": "setup"
      },
      {
        "label": "Hardware y plataformas",
        "anchor": "hardware"
      },
      {
        "label": "Qué modelos locales puedes gestionar",
        "anchor": "local-models"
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
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes y soluciones",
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
            "text": "Stability Matrix hace que tus interfaces de imagen compartan una carpeta de modelos: descargas un modelo grande una vez y lo usas en cada paquete compatible (carpetas compartidas)."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una aplicación, eliges de una lista la interfaz de generación de imágenes que quieres, y la aplicación la descarga y la configura, así que no tienes que instalar Python ni Git a mano."
          }
        ],
        "items": [
          "Lo que destaca: las interfaces compatibles comparten carpeta de modelos y los archivos grandes no se duplican.",
          "Precio: aplicación base gratuita, según el desarrollador. El código fuente tiene licencia AGPL-3.0, los binarios precompilados se rigen por el contrato de licencia de usuario final de Lykos, y las membresías de pago opcionales añaden versiones de acceso anticipado y créditos en la nube.",
          "Plataformas: Windows (x64), macOS (solo Apple silicon) y Linux (x64, AppImage); la versión tratada aquí es la 2.17.1 del 26 de diciembre de 2026, y el repositorio se modificó por última vez el 26 de diciembre de 2026.",
          "Paquetes, según el README: ComfyUI, Automatic1111 y sus bifurcaciones, InvokeAI, SD.Next, SwarmUI, e interfaces de vídeo y de entrenamiento; la documentación marca Forge y Fooocus como paquetes heredados que ya no se mantienen activamente.",
          "Extras: una carpeta de modelos compartida, un explorador de modelos de CivitAI y Hugging Face, y una interfaz Inference que, según la documentación, envía su trabajo a un backend de ComfyUI.",
          "Hardware, según el desarrollador: 12 GB de RAM o más, una GPU NVIDIA o AMD con 4 GB de memoria de vídeo o más, o Apple silicon, y 20 GB de disco libre (50 GB recomendados); el soporte de AMD es experimental en algunos paquetes.",
          "Desarrollador: Lykos, LLC, que sus términos de servicio describen como una sociedad de responsabilidad limitada de Delaware. El desarrollador dice que la aplicación funciona sin conexión tras las descargas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Stability Matrix. Esta review se basa en la web, la documentación, los textos legales y las releases del desarrollador."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Stability Matrix",
        "content": [
          "**Según el desarrollador, Stability Matrix es una descarga gratuita para Windows, macOS en Apple silicon y Linux.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[lykos.ai](https://lykos.ai)"
          },
          {
            "Elemento": "Descarga (GitHub Releases)",
            "Enlace": "[Versiones de Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Stability Matrix](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "Elemento": "Contrato de licencia de usuario final",
            "Enlace": "[EULA de Lykos](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "Según la documentación: en Windows, extrae el zip y ejecuta StabilityMatrix.exe; en macOS, abre el dmg y arrastra la aplicación a Aplicaciones; en Linux, extrae el zip, haz ejecutable el AppImage y ejecútalo. Las versiones son portátiles y autónomas, y SmartScreen o Gatekeeper pueden mostrar un aviso en el primer inicio."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Stability Matrix"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Stability Matrix": "2.17.1"
          },
          {
            "Atributo": "Última actualización",
            "Stability Matrix": "26 de diciembre de 2026 (release de GitHub)"
          },
          {
            "Atributo": "Licencia del código fuente",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "Atributo": "Licencia de los binarios precompilados",
            "Stability Matrix": "Contrato de licencia de Lykos (EULA)"
          },
          {
            "Atributo": "Sistema operativo",
            "Stability Matrix": "Windows, macOS (Apple silicon), Linux"
          },
          {
            "Atributo": "Dónde se ejecuta (desarrollador)",
            "Stability Matrix": "En tu PC, según el desarrollador"
          },
          {
            "Atributo": "Sin conexión (desarrollador)",
            "Stability Matrix": "Sí tras las descargas, según el desarrollador"
          },
          {
            "Atributo": "Funciones en línea (desarrollador)",
            "Stability Matrix": "Cuenta, actualizaciones, analíticas, nube"
          },
          {
            "Atributo": "Generación de vídeo",
            "Stability Matrix": "Sí, en Inference (notas de versión)"
          },
          {
            "Atributo": "Inpainting",
            "Stability Matrix": "No indicado"
          },
          {
            "Atributo": "Servidor de API local",
            "Stability Matrix": "No indicado"
          },
          {
            "Atributo": "RAM y VRAM (desarrollador)",
            "Stability Matrix": "RAM de 12 GB+; VRAM de 4 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "Qué es Stability Matrix",
        "content": [
          "**Es un gestor de paquetes y lanzador para software de generación de imágenes con IA, no un modelo de imágenes.** El README lo describe como un gestor de paquetes multiplataforma para Stable Diffusion, con instalación y actualización con un clic, Git y Python integrados para que ninguno de los dos tenga que instalarse de forma global, y un directorio de datos totalmente portátil que puedes mover a otra unidad o a otro equipo.",
          "El README enumera interfaces web instalables como Stable Diffusion WebUI (Automatic1111) y sus bifurcaciones, ComfyUI, SwarmUI, InvokeAI, SD.Next, Omnichar Studio y varias variantes de Fooocus, además de las herramientas de entrenamiento Kohya’s GUI, OneTrainer y FluxGym y CogVideo mediante CogStudio. La documentación las agrupa en paquetes de inferencia, de entrenamiento y heredados, y marca Forge y las variantes de Fooocus como heredados: ya no se mantienen activamente y no se recomiendan para instalaciones nuevas.",
          "Un gestor de checkpoints comparte los archivos de modelos entre todos los paquetes instalados, y un explorador de modelos importa modelos de CivitAI y Hugging Face a la carpeta correcta con metadatos y vistas previas. El lanzador incluye una vista de terminal, un editor de argumentos de inicio y variables de entorno, y la gestión de extensiones para Automatic1111, ComfyUI, SD Web UI-UX y SD.Next.",
          "La interfaz Inference es una interfaz de generación integrada con pestañas, editor de prompts y archivos de proyecto. La documentación describe en detalle el texto a imagen, menciona otras pestañas y dice que Inference necesita un backend compatible, normalmente ComfyUI instalado a través de Stability Matrix; las notas de la versión 2.17.0 añaden pestañas de texto a vídeo e imagen a vídeo, una cola de prompts y categorías de modelos.",
          "El desarrollador es Lykos, LLC, que sus términos de servicio describen como una sociedad de responsabilidad limitada de Delaware, con una dirección de contacto en Dover, Delaware. Según el README, la comunidad tradujo la interfaz a muchos idiomas, entre ellos alemán, francés, español, portugués, japonés, chino y coreano. PromptQuorum no contactó con el desarrollador."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Stability Matrix",
        "numberedItems": [
          "Descarga la versión para tu sistema desde la [última release](https://github.com/LykosAI/StabilityMatrix/releases/latest): zip para Windows, dmg para macOS (Apple silicon) o zip con AppImage para Linux.",
          "Abre la app y acepta la licencia en la ventana de bienvenida, que también muestra la GPU detectada.",
          "Elige el directorio de datos en una unidad con espacio (el modo portátil viene activado).",
          "Abre **Packages → Add Package**, elige una interfaz en la pestaña Inference y comprueba que el PyTorch Index coincida con tu GPU.",
          "Instálala y ábrela desde la pantalla Packages.",
          "Añade modelos con el Model Browser o arrastra tus archivos al Checkpoint Manager."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware y plataformas",
        "content": [
          "**El desarrollador indica Windows 10 y 11, Linux y macOS en Apple silicon, con GPU NVIDIA, AMD, Intel Arc y Apple silicon.** Las preguntas frecuentes del sitio dan 20 GB de SSD libres (50 GB recomendados), 12 GB de RAM o más y una GPU NVIDIA o AMD con 4 GB de memoria de vídeo o más, o Apple silicon, y señalan que el soporte de AMD es experimental en algunos paquetes. La versión 2.17.1 incluye un zip para Windows x64, un dmg para macOS arm64 y un zip para Linux x64; no se indica ninguna compilación para Mac con Intel."
        ],
        "items": [
          "NVIDIA (Windows, Linux): CUDA; según la documentación, la compilación predeterminada de PyTorch necesita un controlador de la versión 580 o posterior, y recomienda tarjetas Turing (serie RTX 2000) o más nuevas.",
          "AMD: según la documentación, Windows usa ROCm nativo (experimental, arquitecturas seleccionadas), ZLUDA para otras tarjetas o DirectML, que describe como ampliamente compatible pero por lo general más lento; Linux usa ROCm y necesita una instalación de ROCm a nivel de sistema que Stability Matrix no instala.",
          "Intel: según la documentación, IPEX en gráficos Intel Arc (Windows, Linux); los gráficos integrados Intel más antiguos no se reconocen como compatibles con IPEX.",
          "Apple silicon: según la documentación, MPS desde el M1; los Mac con Intel no están cubiertos.",
          "CPU: una alternativa cuando no se encuentra una GPU compatible, que la documentación describe como mucho más lenta que cualquier backend de GPU.",
          "Límites por paquete, según la documentación: kohya_ss solo funciona en Windows, Fizgig solo con NVIDIA, y ComfyUI-Zluda es una vía para AMD solo en Windows; la velocidad y la compatibilidad reales dependen del paquete, el modelo y el controlador."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Qué modelos locales puedes gestionar",
        "columns": [
          "Tipo de modelo",
          "Carpeta compartida"
        ],
        "rows": [
          {
            "Tipo de modelo": "Checkpoints y modelos de difusión",
            "Carpeta compartida": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "Tipo de modelo": "LoRA y embeddings",
            "Carpeta compartida": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "Tipo de modelo": "VAE y codificadores de texto",
            "Carpeta compartida": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "Tipo de modelo": "ControlNet y escaladores",
            "Carpeta compartida": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "Según la documentación, el gestor importa .safetensors, .ckpt, .pt, .gguf y similares; que un paquete pueda cargarlos depende del paquete."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio y licencias",
        "content": [
          "**La aplicación base es gratuita, según el desarrollador, que describe Stability Matrix como software libre y de código abierto y dice que la membresía es totalmente opcional.** Se aplican dos licencias: el código fuente tiene licencia AGPL-3.0 (archivo LICENSE), y los binarios precompilados de lykos.ai, del actualizador integrado o de GitHub Releases se rigen por el contrato de licencia de usuario final (EULA) de Lykos, que afirma no limitar tus derechos de código abierto.",
          "Según el EULA, no puedes quitar ni alterar sus avisos y su marca, redistribuir binarios modificados con el nombre Stability Matrix o Lykos sin permiso, ni cobrar dinero por distribuir la aplicación. El EULA añade que lo que crees con las herramientas gestionadas es tuyo, que Lykos no desarrolla ni recomienda los paquetes de terceros que instala, y que esos paquetes y sus modelos están sujetos a sus propias licencias, que debes revisar tú mismo.",
          "Existen membresías de pago opcionales (Supporter, Insider, Pioneer y Visionary, junto a un nivel gratuito Basic). Según la página de precios del desarrollador, añaden créditos mensuales para funciones en la nube como Prompt Amplifier e Image Analyzer, versiones de acceso anticipado, un descubrimiento de modelos más rápido y mención en las versiones, y según la documentación de ajustes, los canales de actualización Preview y Dev exigen una membresía activa. Los importes se cargan desde el sistema de facturación del desarrollador y no se repiten aquí; consulta la página de precios."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y preguntas abiertas",
        "content": [
          "**El desarrollador dice que Stability Matrix gestiona y lanza paquetes en tu hardware local y que, junto con sus paquetes, puede usarse totalmente sin conexión una vez terminadas la instalación y las descargas de modelos.** El EULA también enumera funciones en línea: inicio de sesión de la cuenta, comprobación de la membresía, analíticas de uso anonimizadas, comprobaciones de actualizaciones, y Prompt Amplifier y otras funciones en la nube que requieren una cuenta y conexión a Internet. Son declaraciones del desarrollador. Qué sopesar:"
        ],
        "items": [
          "Analíticas: según la política de privacidad (actualizada el 29 de noviembre de 2026), las analíticas requieren aceptación voluntaria en la primera configuración y pueden cambiarse en los ajustes, mientras que la documentación de ajustes dice que están activadas de forma predeterminada (con opción de desactivarlas). El EULA menciona la versión de la aplicación, la plataforma, el sistema operativo, información de la GPU, los paquetes instalados y las elecciones de la primera configuración, mientras que la documentación dice que no incluyen información de hardware, historial de exploración de modelos, datos personales ni claves de API. Los documentos del desarrollador difieren; revisa el ajuste tras el primer inicio.",
          "Informes de fallos: según la política de privacidad, la aplicación incluye informes automáticos de errores y fallos que pueden desactivarse con un argumento de inicio, y según las preguntas frecuentes del sitio, nunca se envía a los servidores del desarrollador información identificable ni contenido generado.",
          "Herramientas de prompts en la nube: según los términos adicionales de IA generativa del desarrollador, Lykos y sus proveedores no usarán tus prompts ni resultados para entrenar modelos de IA; las herramientas requieren una cuenta de Lykos y créditos.",
          "Cuenta: el inicio de sesión se hace en el navegador, y según la documentación se obtiene una imagen de perfil de Gravatar con el correo de tu cuenta.",
          "Paquetes y modelos de terceros: según el EULA, Lykos no es responsable de la recogida de datos, los contenidos ni las licencias del software de terceros, y según las preguntas frecuentes del desarrollador, no filtra contenidos y tú eres responsable de lo que generas y de los modelos que descargas. Los modelos de CivitAI y Hugging Face tienen sus propias licencias."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Trae tus modelos: arrástralos a la carpeta correspondiente del Checkpoint Manager. Por defecto se mueve el archivo; elige **Copy** en Ajustes para conservar el original.",
          "Usa dos interfaces con los mismos archivos: instala ComfyUI y Automatic1111 con el método de compartición recomendado.",
          "Genera dentro de la app: abre Inference con ComfyUI en marcha (se conecta a 127.0.0.1:8188 si no cambiaste el puerto).",
          "Intel Arc o AMD en Windows: elige el PyTorch Index adecuado para el paquete."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes y soluciones",
        "items": [
          "Borrar un modelo a través de una carpeta enlazada: con enlaces simbólicos desaparece el mismo archivo que usan otros paquetes.",
          "Elegir el backend equivocado (CUDA en una AMD o al revés): cambia el PyTorch Index en **Python Packages**; normalmente no hace falta reinstalar.",
          "Instalaciones fallidas: según la documentación, falta de espacio, tiempos de espera de red o cuarentena del antivirus.",
          "Errores de memoria al generar: imagen o lote más pequeños, o un modelo más ligero.",
          "Nodos ausentes en Inference: acepta el cuadro **Install Required Extensions?**.",
          "Error de PyTorch en tarjetas GTX 10: cambia a un índice CUDA anterior."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix frente a las alternativas",
        "content": [
          "Stability Matrix gestiona las interfaces siguientes en lugar de sustituirlas; Pinokio es el otro lanzador del directorio, y Easy Diffusion incluye su propio instalador."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de precio y licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "Stability Matrix",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis, código AGPL-3.0",
            "Diferencia principal": "Gestor de interfaces Stable Diffusion"
          },
          {
            "App": "[Pinokio](/es/power-local-llm/pinokio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de precio y licencia": "Gratis, MIT",
            "Diferencia principal": "Lanzador de apps con scripts"
          },
          {
            "App": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de precio y licencia": "Gratis, GPL-3.0",
            "Diferencia principal": "Editor de nodos; instalable con él"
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
          }
        ],
        "note": "Las funciones y los precios de terceros cambian; revisa cada proyecto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Pueden ComfyUI y Automatic1111 usar los mismos archivos de modelos?",
            "a": "Sí, según la documentación: los paquetes compatibles usan una biblioteca común, mediante enlaces o su archivo de configuración. Aun así, el paquete debe admitir la arquitectura del archivo."
          },
          {
            "q": "¿Quién hace Stability Matrix?",
            "a": "Lykos, LLC, que sus términos de servicio describen como una sociedad de responsabilidad limitada de Delaware; el EULA da una dirección de contacto en Dover, Delaware, y el código está en GitHub bajo LykosAI. El nombre se parece al de Stability AI, pero nada de lo que PromptQuorum leyó dice que las dos empresas estén vinculadas. PromptQuorum no verificó la entidad jurídica más allá de estas páginas."
          },
          {
            "q": "¿Stability Matrix se ejecuta en local?",
            "a": "Según el desarrollador, sí: el EULA describe una herramienta de escritorio que instala, gestiona y lanza paquetes de software en tu hardware local, y las preguntas frecuentes dicen que ella y sus paquetes pueden usarse totalmente sin conexión tras la instalación y las descargas de modelos. Existen funciones en línea opcionales, como la cuenta de Lykos, las comprobaciones de actualizaciones, las analíticas y las herramientas de prompts en la nube."
          },
          {
            "q": "¿Stability Matrix es gratis?",
            "a": "La aplicación base es gratuita, según el desarrollador. Las membresías de pago opcionales añaden versiones de acceso anticipado, créditos en la nube y un descubrimiento de modelos más rápido, y no hacen falta para la aplicación base. Los paquetes instalados y los modelos descargados tienen sus propias licencias."
          },
          {
            "q": "¿Funciona en Mac y Linux?",
            "a": "Sí, según el desarrollador: hay versiones para Windows x64, macOS en Apple silicon y Linux x64 (AppImage). Los Mac con Intel no figuran, y algunos paquetes tienen sus propios límites; por ejemplo, kohya_ss solo funciona en Windows."
          },
          {
            "q": "¿Qué interfaces puede instalar?",
            "a": "Según el README y la documentación: ComfyUI, Automatic1111 y bifurcaciones como reForge, InvokeAI, SD.Next, SwarmUI, interfaces de vídeo como FramePack y Wan2GP, y herramientas de entrenamiento como OneTrainer y kohya_ss. Forge y las variantes de Fooocus figuran como heredados, ya sin mantenimiento activo."
          },
          {
            "q": "¿Envía mis imágenes o prompts a Lykos?",
            "a": "El desarrollador dice que solo registra errores y fallos y que no se envía a sus servidores información identificable ni contenido generado; Prompt Amplifier es una función en la nube aparte que requiere una cuenta, y el desarrollador dice que no entrena con tus prompts. Los documentos del desarrollador difieren en el valor predeterminado de las analíticas; revisa los ajustes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Stability Matrix parece una opción gratuita razonable para probar si quieres instalar, actualizar y cambiar entre varias interfaces locales de Stable Diffusion en Windows, macOS con Apple silicon o Linux sin gestionar Python y Git tú mismo, y el proyecto se ha actualizado hace poco.",
          "Las reservas: el hardware y el espacio en disco que necesitan los paquetes, ninguna compilación para Mac con Intel, paquetes heredados que ya no se mantienen activamente, funciones en línea opcionales cuyo valor predeterminado de analíticas difiere entre los documentos del desarrollador, paquetes y modelos de terceros con licencias propias, y declaraciones sobre velocidad y privacidad que proceden del desarrollador. Si solo quieres una interfaz, instalarla directamente o usar Pinokio puede ser más sencillo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Stability Matrix](https://lykos.ai) — descargas, precios, preguntas frecuentes y requisitos del sistema.",
          "[Stability Matrix en GitHub](https://github.com/LykosAI/StabilityMatrix) — código fuente, README, licencia AGPL-3.0, paquetes compatibles.",
          "[Versiones de Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases) — versión 2.17.1 del 26 de diciembre de 2026 y notas de versión.",
          "[Contrato de licencia de usuario final](https://lykos.ai/legal/eula) — licencia de los binarios precompilados, funciones en línea, recogida de datos, ley aplicable.",
          "[Política de privacidad](https://lykos.ai/legal/privacy) — analíticas, informes de fallos, cuentas, tratamiento de datos.",
          "[Documentación de Stability Matrix](https://docs.lykos.ai/stability-matrix/) — instalación, paquetes compatibles, hardware, ajustes, interfaz Inference.",
          "[Documentación de carpetas compartidas](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[Problemas habituales](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[Guía del primer arranque](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[Guía de instalación de paquetes](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Pinokio](/es/power-local-llm/pinokio-review) — el otro lanzador para instalar apps de IA de código abierto.",
          "[Reseña de ComfyUI](/es/power-local-llm/comfyui-review) — la interfaz basada en nodos que Stability Matrix puede instalar.",
          "[Reseña de Automatic1111](/es/power-local-llm/automatic1111-review) — la interfaz web clásica que Stability Matrix puede instalar.",
          "[El directorio completo de software de LLM local](/es/directory) — más herramientas de IA local."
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
    "heroImage": "/images/stability-matrix-review-hero-pt.webp",
    "title": "Stability Matrix Review: uma pasta para suas UIs",
    "seoTitle": "Stability Matrix Review: uma pasta para suas UIs",
    "intro": "O Stability Matrix é um app gratuito para Windows, macOS e Linux que instala e abre interfaces locais de imagem como ComfyUI e Automatic1111. O destaque: as interfaces compatíveis dividem uma pasta de modelos, então um arquivo grande não é copiado para cada app.",
    "metaDescription": "Stability Matrix Review: uma pasta de modelos compartilhada entre ComfyUI, Automatic1111 e outros, sem configurar Python. Instalação e falhas.",
    "twitterDescription": "Stability Matrix Review: lançador gratuito que dá às suas interfaces Stable Diffusion uma pasta de modelos em comum e as instala sem configurar Python nem Git.",
    "audience": "Pessoas com um computador com placa de vídeo NVIDIA, AMD, Intel Arc ou com Apple silicon que querem um lançador gratuito para instalar, atualizar e alternar entre interfaces locais de Stable Diffusion sem gerenciar Python e Git manualmente.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "stability matrix análise",
      "stability matrix download",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "lançador stable diffusion local",
      "gerenciador de pacotes stable diffusion"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Com o Stability Matrix, suas interfaces de imagem compartilham uma pasta de modelos: você baixa um modelo grande uma vez e usa em cada pacote compatível ([pastas compartilhadas](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)).** Ele também instala ComfyUI, Automatic1111 e outros com Git e Python próprios, e é gratuito segundo a desenvolvedora Lykos. Esta review cobre a versão 2.17.1, de 26 de dezembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o Stability Matrix com várias interfaces Stable Diffusion locais?",
        "answer": "Sim, se você alterna entre interfaces: pacotes compatíveis dividem a pasta de modelos e, segundo o desenvolvedor, o app traz Git e Python e instala cada interface para você. O app principal é gratuito.",
        "bullets": [
          "Confira o hardware antes: Windows 10 ou 11, Linux ou macOS com Apple silicon, 12 GB de RAM ou mais, 4 GB de memória de vídeo ou mais e 20 GB livres (50 GB recomendados), segundo o desenvolvedor.",
          "Coloque a pasta de dados em um disco rápido e espaçoso; o modo portátil mantém app e dados juntos.",
          "Baixe só das fontes oficiais e leia a licença de cada modelo do CivitAI ou do Hugging Face."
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
        "label": "Como obter o Stability Matrix",
        "anchor": "get-it"
      },
      {
        "label": "Resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "Como instalar o Stability Matrix",
        "anchor": "setup"
      },
      {
        "label": "Hardware e plataformas",
        "anchor": "hardware"
      },
      {
        "label": "Quais modelos locais você gerencia",
        "anchor": "local-models"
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
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns e soluções",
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
            "text": "Com o Stability Matrix, suas interfaces de imagem compartilham uma pasta de modelos: você baixa um modelo grande uma vez e usa em cada pacote compatível (pastas compartilhadas)."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um aplicativo, escolhe numa lista a interface de geração de imagens que quer, e o aplicativo baixa e configura tudo, então você não precisa instalar Python nem Git manualmente."
          }
        ],
        "items": [
          "Destaque: interfaces compatíveis dividem a pasta de modelos e arquivos grandes não ficam duplicados.",
          "Preço: aplicativo básico gratuito, segundo o desenvolvedor. O código-fonte tem licença AGPL-3.0, os binários pré-compilados seguem o contrato de licença de usuário final da Lykos, e assinaturas pagas opcionais acrescentam versões de acesso antecipado e créditos na nuvem.",
          "Plataformas: Windows (x64), macOS (somente Apple silicon) e Linux (x64, AppImage); a versão tratada aqui é a 2.17.1 de 26 de dezembro de 2026, e o repositório foi alterado pela última vez em 26 de dezembro de 2026.",
          "Pacotes, segundo o README: ComfyUI, Automatic1111 e seus forks, InvokeAI, SD.Next, SwarmUI, além de interfaces de vídeo e de treinamento; a documentação marca Forge e Fooocus como pacotes legados que não são mais mantidos ativamente.",
          "Extras: uma pasta de modelos compartilhada, um navegador de modelos do CivitAI e do Hugging Face e uma interface Inference que, segundo a documentação, envia o trabalho para um backend ComfyUI.",
          "Hardware, segundo o desenvolvedor: 12 GB de RAM ou mais, uma GPU NVIDIA ou AMD com 4 GB de memória de vídeo ou mais, ou Apple silicon, e 20 GB de disco livre (50 GB recomendados); o suporte a AMD é experimental em alguns pacotes.",
          "Desenvolvedor: Lykos, LLC, que seus termos de serviço descrevem como uma sociedade de responsabilidade limitada de Delaware. O desenvolvedor diz que o app funciona offline depois dos downloads."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Stability Matrix na prática. Esta review se baseia no site, na documentação, nos textos legais e nas releases do desenvolvedor."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Stability Matrix",
        "content": [
          "**Segundo o desenvolvedor, o Stability Matrix é um download gratuito para Windows, macOS em Apple silicon e Linux.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[lykos.ai](https://lykos.ai)"
          },
          {
            "Item": "Download (GitHub Releases)",
            "Link": "[Versões do Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Stability Matrix](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "Item": "Contrato de licença de usuário final",
            "Link": "[EULA da Lykos](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "Segundo a documentação: no Windows, extraia o zip e execute StabilityMatrix.exe; no macOS, abra o dmg e arraste o app para Aplicativos; no Linux, extraia o zip, torne o AppImage executável e rode-o. As versões são portáteis e autônomas, e o SmartScreen ou o Gatekeeper podem exibir um aviso na primeira inicialização."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo",
        "columns": [
          "Atributo",
          "Stability Matrix"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Stability Matrix": "2.17.1"
          },
          {
            "Atributo": "Última atualização",
            "Stability Matrix": "26 de dezembro de 2026 (release no GitHub)"
          },
          {
            "Atributo": "Licença do código-fonte",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "Atributo": "Licença dos binários pré-compilados",
            "Stability Matrix": "Contrato de licença da Lykos (EULA)"
          },
          {
            "Atributo": "Sistema operacional",
            "Stability Matrix": "Windows, macOS (Apple silicon), Linux"
          },
          {
            "Atributo": "Onde roda (desenvolvedor)",
            "Stability Matrix": "No seu PC, segundo o desenvolvedor"
          },
          {
            "Atributo": "Offline (desenvolvedor)",
            "Stability Matrix": "Sim após os downloads, segundo o desenvolvedor"
          },
          {
            "Atributo": "Recursos online (desenvolvedor)",
            "Stability Matrix": "Conta, atualizações, análises, nuvem"
          },
          {
            "Atributo": "Geração de vídeo",
            "Stability Matrix": "Sim, no Inference (notas da versão)"
          },
          {
            "Atributo": "Inpainting",
            "Stability Matrix": "Não informado"
          },
          {
            "Atributo": "Servidor de API local",
            "Stability Matrix": "Não informado"
          },
          {
            "Atributo": "RAM e VRAM (desenvolvedor)",
            "Stability Matrix": "RAM de 12 GB+; VRAM de 4 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "O que é o Stability Matrix",
        "content": [
          "**É um gerenciador de pacotes e lançador para software de geração de imagens com IA, não um modelo de imagens.** O README o descreve como um gerenciador de pacotes multiplataforma para Stable Diffusion, com instalação e atualização com um clique, Git e Python embutidos para que nenhum dos dois precise ser instalado globalmente, e um diretório de dados totalmente portátil que você pode mover para outra unidade ou outro computador.",
          "O README lista interfaces web instaláveis como Stable Diffusion WebUI (Automatic1111) e seus forks, ComfyUI, SwarmUI, InvokeAI, SD.Next, Omnichar Studio e várias variantes do Fooocus, além das ferramentas de treinamento Kohya’s GUI, OneTrainer e FluxGym e do CogVideo via CogStudio. A documentação as agrupa em pacotes de inferência, de treinamento e legados, e marca Forge e as variantes do Fooocus como legados: não são mais mantidos ativamente e não são recomendados para novas instalações.",
          "Um gerenciador de checkpoints compartilha os arquivos de modelos entre todos os pacotes instalados, e um navegador de modelos importa modelos do CivitAI e do Hugging Face para a pasta certa, com metadados e prévias. O lançador inclui uma visão de terminal, um editor de argumentos de inicialização e variáveis de ambiente, e o gerenciamento de extensões para Automatic1111, ComfyUI, SD Web UI-UX e SD.Next.",
          "A interface Inference é uma interface de geração integrada, com abas, editor de prompts e arquivos de projeto. A documentação descreve em detalhe o texto para imagem, cita outras abas e diz que o Inference precisa de um backend compatível, normalmente o ComfyUI instalado pelo Stability Matrix; as notas da versão 2.17.0 acrescentam abas de texto para vídeo e imagem para vídeo, uma fila de prompts e categorias de modelos.",
          "O desenvolvedor é a Lykos, LLC, que seus termos de serviço descrevem como uma sociedade de responsabilidade limitada de Delaware, com endereço de contato em Dover, Delaware. Segundo o README, a comunidade traduziu a interface para muitos idiomas, incluindo alemão, francês, espanhol, português, japonês, chinês e coreano. A PromptQuorum não contatou o desenvolvedor."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Stability Matrix",
        "numberedItems": [
          "Baixe a versão do seu sistema na [release mais recente](https://github.com/LykosAI/StabilityMatrix/releases/latest): zip para Windows, dmg para macOS (Apple silicon) ou zip com AppImage para Linux.",
          "Abra o app e aceite a licença na janela de boas-vindas, que também mostra a GPU detectada.",
          "Escolha o diretório de dados em um disco com espaço (o modo portátil vem ativado).",
          "Abra **Packages → Add Package**, escolha uma interface na aba Inference e confira se o PyTorch Index combina com a sua GPU.",
          "Instale e abra pela tela Packages.",
          "Adicione modelos pelo Model Browser ou arraste seus arquivos para o Checkpoint Manager."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware e plataformas",
        "content": [
          "**O desenvolvedor lista Windows 10 e 11, Linux e macOS em Apple silicon, com GPUs NVIDIA, AMD, Intel Arc e Apple silicon.** As perguntas frequentes do site indicam 20 GB de SSD livre (50 GB recomendados), 12 GB de RAM ou mais e uma GPU NVIDIA ou AMD com 4 GB de memória de vídeo ou mais, ou Apple silicon, e observam que o suporte a AMD é experimental em alguns pacotes. A versão 2.17.1 traz um zip para Windows x64, um dmg para macOS arm64 e um zip para Linux x64; nenhuma versão para Mac com Intel é listada."
        ],
        "items": [
          "NVIDIA (Windows, Linux): CUDA; segundo a documentação, a build padrão do PyTorch exige driver na versão 580 ou mais recente, e ela recomenda placas Turing (série RTX 2000) ou mais novas.",
          "AMD: segundo a documentação, o Windows usa ROCm nativo (experimental, arquiteturas selecionadas), ZLUDA para outras placas ou DirectML, que ela descreve como amplamente compatível, mas em geral mais lento; o Linux usa ROCm e exige uma instalação de ROCm no nível do sistema, que o Stability Matrix não instala.",
          "Intel: segundo a documentação, IPEX em gráficos Intel Arc (Windows, Linux); gráficos integrados Intel mais antigos não são reconhecidos como compatíveis com IPEX.",
          "Apple silicon: segundo a documentação, MPS a partir do M1; Macs com Intel não são cobertos.",
          "CPU: um recurso de reserva quando nenhuma GPU compatível é encontrada, que a documentação descreve como muito mais lento que qualquer backend de GPU.",
          "Limites por pacote, segundo a documentação: o kohya_ss só funciona no Windows, o Fizgig só com NVIDIA, e o ComfyUI-Zluda é um caminho para AMD exclusivo do Windows; velocidade e compatibilidade reais dependem do pacote, do modelo e do driver."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Quais modelos locais você gerencia",
        "columns": [
          "Tipo de modelo",
          "Pasta compartilhada"
        ],
        "rows": [
          {
            "Tipo de modelo": "Checkpoints e modelos de difusão",
            "Pasta compartilhada": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "Tipo de modelo": "LoRAs e embeddings",
            "Pasta compartilhada": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "Tipo de modelo": "VAEs e codificadores de texto",
            "Pasta compartilhada": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "Tipo de modelo": "ControlNet e upscalers",
            "Pasta compartilhada": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "Segundo a documentação, o gerenciador importa .safetensors, .ckpt, .pt, .gguf e similares; carregar depende do pacote."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço e licenças",
        "content": [
          "**O aplicativo básico é gratuito, segundo o desenvolvedor, que descreve o Stability Matrix como software livre e de código aberto e diz que a assinatura é totalmente opcional.** Duas licenças se aplicam: o código-fonte tem licença AGPL-3.0 (arquivo LICENSE), e os binários pré-compilados de lykos.ai, do atualizador do app ou do GitHub Releases seguem o contrato de licença de usuário final (EULA) da Lykos, que afirma não limitar seus direitos de código aberto.",
          "Segundo o EULA, você não pode remover nem alterar seus avisos e sua marca, redistribuir binários modificados com o nome Stability Matrix ou Lykos sem permissão, nem cobrar dinheiro pela distribuição do aplicativo. O EULA também diz que o que você cria com as ferramentas gerenciadas pertence a você, que a Lykos não desenvolve nem recomenda os pacotes de terceiros que instala, e que esses pacotes e seus modelos estão sujeitos a licenças próprias, que você mesmo deve conferir.",
          "Existem assinaturas pagas opcionais (Supporter, Insider, Pioneer e Visionary, ao lado de um nível gratuito Basic). Segundo a página de preços do desenvolvedor, elas acrescentam créditos mensais para recursos na nuvem como Prompt Amplifier e Image Analyzer, versões de acesso antecipado, descoberta de modelos mais rápida e menção nas versões, e segundo a documentação de configurações, os canais de atualização Preview e Dev exigem uma assinatura ativa. Os valores são carregados do sistema de cobrança do desenvolvedor e não são repetidos aqui; consulte a página de preços."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e questões em aberto",
        "content": [
          "**O desenvolvedor diz que o Stability Matrix gerencia e inicia pacotes no seu hardware local e, junto com seus pacotes, pode ser usado totalmente offline depois que a instalação e os downloads de modelos terminam.** O EULA também lista recursos online: login na conta, verificação da assinatura, análises de uso anonimizadas, verificações de atualização, e o Prompt Amplifier e outros recursos na nuvem, que exigem uma conta e conexão com a internet. São declarações do desenvolvedor. O que ponderar:"
        ],
        "items": [
          "Análises: segundo a política de privacidade (atualizada em 29 de novembro de 2026), as análises dependem de adesão voluntária na primeira configuração e podem ser alteradas nas configurações, enquanto a documentação de configurações diz que elas vêm ativadas por padrão (com opção de desativar). O EULA cita versão do app, plataforma, sistema operacional, informações da GPU, pacotes instalados e escolhas da primeira configuração, enquanto a documentação diz que não incluem informações de hardware, histórico de navegação de modelos, dados pessoais nem chaves de API. Os documentos do desenvolvedor divergem; verifique a configuração depois da primeira inicialização.",
          "Relatórios de falhas: segundo a política de privacidade, o app inclui relatórios automáticos de erros e falhas que podem ser desativados por um argumento de inicialização, e segundo as perguntas frequentes do site, nenhuma informação identificável nem conteúdo gerado é enviado aos servidores do desenvolvedor.",
          "Ferramentas de prompt na nuvem: segundo os termos adicionais de IA generativa do desenvolvedor, a Lykos e seus prestadores de serviço não usarão seus prompts e resultados para treinar modelos de IA; as ferramentas exigem uma conta Lykos e créditos.",
          "Conta: o login é feito no navegador, e segundo a documentação uma imagem de perfil do Gravatar é obtida com o e-mail da sua conta.",
          "Pacotes e modelos de terceiros: segundo o EULA, a Lykos não é responsável pela coleta de dados, pelos conteúdos nem pelas licenças de software de terceiros, e segundo as perguntas frequentes do desenvolvedor, ele não filtra conteúdo e você é responsável pelo que gera e pelos modelos que baixa. Os modelos do CivitAI e do Hugging Face têm licenças próprias."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Traga seus modelos: arraste para a pasta certa no Checkpoint Manager. Por padrão o arquivo é movido; escolha **Copy** nas configurações para manter o original.",
          "Use duas interfaces com os mesmos arquivos: instale ComfyUI e Automatic1111 com o método de compartilhamento recomendado.",
          "Gere dentro do app: abra o Inference com o ComfyUI rodando (conecta em 127.0.0.1:8188 se a porta não mudou).",
          "Intel Arc ou AMD no Windows: escolha o PyTorch Index certo para o pacote."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns e soluções",
        "items": [
          "Apagar um modelo por uma pasta vinculada: com links simbólicos, some o mesmo arquivo usado por outros pacotes.",
          "Backend errado (CUDA em placa AMD ou o contrário): troque o PyTorch Index em **Python Packages**; em geral não precisa reinstalar.",
          "Instalação falhando: a documentação cita falta de espaço, tempo esgotado na rede e quarentena do antivírus.",
          "Falta de memória ao gerar: imagem ou lote menores, ou um modelo mais leve.",
          "Nós ausentes no Inference: aceite a caixa **Install Required Extensions?**.",
          "Erro de PyTorch em placas GTX 10: troque para um índice CUDA mais antigo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix e as alternativas",
        "content": [
          "O Stability Matrix gerencia as interfaces abaixo em vez de substituí-las; o Pinokio é o outro lançador do diretório, e o Easy Diffusion traz seu próprio instalador."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de preço e licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "Stability Matrix",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, código AGPL-3.0",
            "Principal diferença": "Gerenciador de interfaces Stable Diffusion"
          },
          {
            "App": "[Pinokio](/pt/power-local-llm/pinokio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de preço e licença": "Grátis, MIT",
            "Principal diferença": "Lançador de apps via scripts"
          },
          {
            "App": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de preço e licença": "Grátis, GPL-3.0",
            "Principal diferença": "Editor de nós; instalável por ele"
          },
          {
            "App": "[InvokeAI](/pt/power-local-llm/invokeai-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis auto-hospedado, Apache 2.0",
            "Principal diferença": "Tela unificada com camadas"
          },
          {
            "App": "[Easy Diffusion](/pt/power-local-llm/easy-diffusion-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, licença própria",
            "Principal diferença": "Instalador de Stable Diffusion em um clique"
          }
        ],
        "note": "Recursos e preços de terceiros mudam; confira cada projeto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "ComfyUI e Automatic1111 podem usar os mesmos arquivos de modelo?",
            "a": "Sim, segundo a documentação: pacotes compatíveis usam uma biblioteca comum, por links ou pelo próprio arquivo de configuração. O pacote ainda precisa suportar a arquitetura do arquivo."
          },
          {
            "q": "Quem faz o Stability Matrix?",
            "a": "A Lykos, LLC, que seus termos de serviço descrevem como uma sociedade de responsabilidade limitada de Delaware; o EULA traz um endereço de contato em Dover, Delaware, e o código está no GitHub em LykosAI. O nome lembra o da Stability AI, mas nada do que a PromptQuorum leu diz que as duas empresas sejam ligadas. A PromptQuorum não verificou a entidade jurídica além dessas páginas."
          },
          {
            "q": "O Stability Matrix roda localmente?",
            "a": "Segundo o desenvolvedor, sim: o EULA descreve uma ferramenta de desktop que instala, gerencia e inicia pacotes de software no seu hardware local, e as perguntas frequentes dizem que ela e seus pacotes podem ser usados totalmente offline depois da instalação e dos downloads de modelos. Existem recursos online opcionais, como a conta Lykos, as verificações de atualização, as análises e as ferramentas de prompt na nuvem."
          },
          {
            "q": "O Stability Matrix é gratuito?",
            "a": "O aplicativo básico é gratuito, segundo o desenvolvedor. As assinaturas pagas opcionais acrescentam versões de acesso antecipado, créditos na nuvem e descoberta de modelos mais rápida, e não são necessárias para o aplicativo básico. Os pacotes instalados e os modelos baixados têm licenças próprias."
          },
          {
            "q": "Funciona no Mac e no Linux?",
            "a": "Sim, segundo o desenvolvedor: há versões para Windows x64, macOS em Apple silicon e Linux x64 (AppImage). Macs com Intel não constam, e alguns pacotes têm limites próprios; por exemplo, o kohya_ss só funciona no Windows."
          },
          {
            "q": "Quais interfaces ele consegue instalar?",
            "a": "Segundo o README e a documentação: ComfyUI, Automatic1111 e forks como reForge, InvokeAI, SD.Next, SwarmUI, interfaces de vídeo como FramePack e Wan2GP, e ferramentas de treinamento como OneTrainer e kohya_ss. Forge e as variantes do Fooocus constam como legados, sem manutenção ativa."
          },
          {
            "q": "Ele envia minhas imagens ou prompts para a Lykos?",
            "a": "O desenvolvedor diz que só registra erros e falhas e que nenhuma informação identificável nem conteúdo gerado é enviado aos seus servidores; o Prompt Amplifier é um recurso de nuvem separado que exige uma conta, e o desenvolvedor diz que não treina com seus prompts. Os documentos do desenvolvedor divergem sobre o padrão das análises; verifique as configurações."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Stability Matrix parece uma opção gratuita razoável para testar se você quer instalar, atualizar e alternar entre várias interfaces locais de Stable Diffusion no Windows, no macOS com Apple silicon ou no Linux sem gerenciar Python e Git por conta própria, e o projeto foi atualizado recentemente.",
          "As ressalvas: o hardware e o espaço em disco que os pacotes exigem, nenhuma versão para Mac com Intel, pacotes legados sem manutenção ativa, recursos online opcionais cujo padrão das análises diverge entre os documentos do desenvolvedor, pacotes e modelos de terceiros com licenças próprias, e declarações sobre velocidade e privacidade que vêm do desenvolvedor. Se você só quer uma interface, instalá-la diretamente ou usar o Pinokio pode ser mais simples."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Stability Matrix](https://lykos.ai) — downloads, preços, perguntas frequentes e requisitos do sistema.",
          "[Stability Matrix no GitHub](https://github.com/LykosAI/StabilityMatrix) — código-fonte, README, licença AGPL-3.0, pacotes compatíveis.",
          "[Versões do Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases) — versão 2.17.1 de 26 de dezembro de 2026 e notas da versão.",
          "[Contrato de licença de usuário final](https://lykos.ai/legal/eula) — licença dos binários pré-compilados, recursos online, coleta de dados, lei aplicável.",
          "[Política de privacidade](https://lykos.ai/legal/privacy) — análises, relatórios de falhas, contas, tratamento de dados.",
          "[Documentação do Stability Matrix](https://docs.lykos.ai/stability-matrix/) — instalação, pacotes compatíveis, hardware, configurações, interface Inference.",
          "[Documentação de pastas compartilhadas](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[Problemas comuns](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[Guia do primeiro uso](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[Guia de instalação de pacotes](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Pinokio](/pt/power-local-llm/pinokio-review) — o outro lançador para instalar apps de IA de código aberto.",
          "[Análise do ComfyUI](/pt/power-local-llm/comfyui-review) — a interface baseada em nós que o Stability Matrix pode instalar.",
          "[Análise do Automatic1111](/pt/power-local-llm/automatic1111-review) — a interface web clássica que o Stability Matrix pode instalar.",
          "[O diretório completo de software de LLM local](/pt/directory) — mais ferramentas de IA local."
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
    "heroImage": "/images/stability-matrix-review-hero-ar.webp",
    "title": "مراجعة Stability Matrix: نماذج مشتركة للواجهات",
    "seoTitle": "مراجعة Stability Matrix: نماذج مشتركة للواجهات",
    "intro": "Stability Matrix تطبيق مجاني لأنظمة Windows وmacOS وLinux يثبّت ويشغّل واجهات الصور المحلية مثل ComfyUI وAutomatic1111. وميزته أن الواجهات المتوافقة تتشارك مجلد نماذج واحدًا، فلا يُنسخ الملف الكبير لكل تطبيق.",
    "metaDescription": "مراجعة Stability Matrix: مجلد نماذج مشترك بين ComfyUI وAutomatic1111 وغيرهما دون إعداد Python يدويًا، مع خطوات التثبيت ومتطلبات العتاد والأخطاء.",
    "twitterDescription": "مراجعة Stability Matrix: مُشغِّل مجاني يمنح واجهات Stable Diffusion مجلد نماذج مشتركًا ويثبّتها دون إعداد Python أو Git يدويًا.",
    "audience": "أصحاب الحواسيب المزوّدة ببطاقة NVIDIA أو AMD أو Intel Arc أو بمعالج Apple silicon ممن يريدون مُشغِّلًا مجانيًا لتثبيت واجهات Stable Diffusion المحلية وتحديثها والتنقل بينها دون إدارة Python وGit يدويًا.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "مراجعة stability matrix",
      "تحميل stability matrix",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "مشغل stable diffusion محلي",
      "مدير حزم stable diffusion"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**يجعل Stability Matrix واجهات الصور المحلية تتشارك مجلد نماذج واحدًا، فتنزّل النموذج الكبير مرة وتستخدمه في كل حزمة متوافقة ([المجلدات المشتركة](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)).** كما يثبّت ComfyUI وAutomatic1111 وغيرهما باستخدام Git وPython مضمّنين، وهو مجاني بحسب مطوّره Lykos. تغطي هذه المراجعة الإصدار 2.17.1 الصادر في 26 ديسمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Stability Matrix التجربة مع عدة واجهات Stable Diffusion محلية؟",
        "answer": "نعم، إذا كنت تتنقل بين الواجهات: تتشارك الحزم المتوافقة مجلد النماذج، ويقول المطوّر إن التطبيق يضم Git وPython ويثبّت كل واجهة نيابة عنك. التطبيق الأساسي مجاني.",
        "bullets": [
          "تحقّق من العتاد أولًا: Windows 10 أو 11 أو Linux أو macOS بمعالج Apple، و12 GB من RAM فأكثر، و4 GB من ذاكرة الفيديو فأكثر، و20 GB مساحة فارغة (يُنصح بـ 50 GB)، بحسب المطوّر.",
          "ضع مجلد البيانات على قرص سريع واسع؛ الوضع المحمول يبقي التطبيق والبيانات معًا.",
          "نزّل من المصادر الرسمية فقط واقرأ ترخيص كل نموذج من CivitAI أو Hugging Face."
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
        "label": "الحصول على Stability Matrix",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "إعداد Stability Matrix",
        "anchor": "setup"
      },
      {
        "label": "العتاد والمنصات",
        "anchor": "hardware"
      },
      {
        "label": "النماذج المحلية التي يمكنك إدارتها",
        "anchor": "local-models"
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
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة وحلولها",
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
            "text": "يجعل Stability Matrix واجهات الصور المحلية تتشارك مجلد نماذج واحدًا، فتنزّل النموذج الكبير مرة وتستخدمه في كل حزمة متوافقة (المجلدات المشتركة)."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيقًا واحدًا، وتختار من قائمة واجهة توليد الصور التي تريدها، فينزّلها التطبيق ويعدّها لك، فلا تحتاج إلى تثبيت Python أو Git يدويًا."
          }
        ],
        "items": [
          "الميزة: تتشارك الواجهات المتوافقة مجلد النماذج فلا تتكرر الملفات الكبيرة.",
          "السعر: التطبيق الأساسي مجاني بحسب المطوّر. الشيفرة المصدرية بترخيص AGPL-3.0، والملفات التنفيذية الجاهزة تخضع لاتفاقية ترخيص المستخدم النهائي الخاصة بـ Lykos، وتضيف العضويات المدفوعة الاختيارية إصدارات وصول مبكر ورصيدًا سحابيًا.",
          "المنصات: Windows (x64) وmacOS (Apple silicon فقط) وLinux (x64، ‏AppImage)؛ والإصدار المعالَج هنا هو 2.17.1 بتاريخ 26 ديسمبر 2026، وآخر تعديل على المستودع كان في 26 ديسمبر 2026.",
          "الحزم بحسب README: ‏ComfyUI وAutomatic1111 وتفرّعاته وInvokeAI وSD.Next وSwarmUI، وواجهات للفيديو والتدريب؛ وتصنّف الوثائق Forge وFooocus حزمًا قديمة لم تعد تُصان بنشاط.",
          "إضافات: مجلد نماذج مشترك، ومتصفح نماذج لـ CivitAI وHugging Face، وواجهة Inference ترسل عملها بحسب الوثائق إلى واجهة ComfyUI الخلفية.",
          "العتاد بحسب المطوّر: ذاكرة 12 GB أو أكثر، وبطاقة NVIDIA أو AMD بذاكرة فيديو 4 GB أو أكثر أو Apple silicon، و20 GB من المساحة الحرة (يوصى بـ 50 GB)؛ ودعم AMD تجريبي في بعض الحزم.",
          "المطوّر: ‏Lykos, LLC، وتصفها شروط الخدمة لديها بأنها شركة ذات مسؤولية محدودة في ديلاوير. ويقول المطوّر إن التطبيق يعمل دون اتصال بعد التنزيلات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Stability Matrix عمليًا. تستند المراجعة إلى موقع المطوّر ووثائقه ونصوصه القانونية وصفحات الإصدارات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Stability Matrix",
        "content": [
          "**بحسب المطوّر، Stability Matrix تنزيل مجاني لأنظمة Windows وmacOS على Apple silicon وLinux.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[lykos.ai](https://lykos.ai)"
          },
          {
            "البند": "التنزيل (GitHub Releases)",
            "الرابط": "[إصدارات Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[وثائق Stability Matrix](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "البند": "اتفاقية ترخيص المستخدم النهائي",
            "الرابط": "[EULA الخاصة بـ Lykos](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "بحسب الوثائق: على Windows فكّ ضغط ملف zip وشغّل StabilityMatrix.exe؛ وعلى macOS افتح ملف dmg واسحب التطبيق إلى مجلد التطبيقات؛ وعلى Linux فكّ ضغط ملف zip وامنح AppImage صلاحية التنفيذ ثم شغّله. الإصدارات محمولة ومكتفية بذاتها، وقد يعرض SmartScreen أو Gatekeeper تحذيرًا عند أول تشغيل."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Stability Matrix"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Stability Matrix": "2.17.1"
          },
          {
            "السمة": "آخر تحديث",
            "Stability Matrix": "26 ديسمبر 2026 (إصدار GitHub)"
          },
          {
            "السمة": "ترخيص الشيفرة المصدرية",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "السمة": "ترخيص الملفات التنفيذية الجاهزة",
            "Stability Matrix": "اتفاقية ترخيص Lykos (EULA)"
          },
          {
            "السمة": "نظام التشغيل",
            "Stability Matrix": "Windows وmacOS (Apple silicon) وLinux"
          },
          {
            "السمة": "مكان التشغيل (بحسب المطوّر)",
            "Stability Matrix": "على جهازك، بحسب المطوّر"
          },
          {
            "السمة": "العمل دون اتصال (المطوّر)",
            "Stability Matrix": "نعم بعد التنزيلات، بحسب المطوّر"
          },
          {
            "السمة": "ميزات الإنترنت (المطوّر)",
            "Stability Matrix": "حساب وتحديثات وتحليلات وأدوات سحابية"
          },
          {
            "السمة": "توليد الفيديو",
            "Stability Matrix": "نعم، في Inference (ملاحظات الإصدار)"
          },
          {
            "السمة": "التعبئة (Inpainting)",
            "Stability Matrix": "غير مذكور"
          },
          {
            "السمة": "خادم API محلي",
            "Stability Matrix": "غير مذكور"
          },
          {
            "السمة": "الذاكرة وVRAM (المطوّر)",
            "Stability Matrix": "ذاكرة 12 GB+؛ ‏VRAM ‏4 GB+"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "ما هو Stability Matrix",
        "content": [
          "**هو مدير حزم ومُشغِّل لبرامج توليد الصور بالذكاء الاصطناعي، وليس نموذج صور.** يصفه ملف README بأنه مدير حزم متعدد المنصات لـ Stable Diffusion مع تثبيت وتحديث بنقرة واحدة، وGit وPython مضمَّنين فلا حاجة إلى تثبيتهما على مستوى النظام، ودليل بيانات محمول بالكامل يمكنك نقله إلى قرص أو حاسوب آخر.",
          "يسرد README واجهات الويب القابلة للتثبيت، ومنها Stable Diffusion WebUI (‏Automatic1111) وتفرّعاته وComfyUI وSwarmUI وInvokeAI وSD.Next وOmnichar Studio وعدة نسخ من Fooocus، إضافة إلى أدوات التدريب Kohya’s GUI وOneTrainer وFluxGym وCogVideo عبر CogStudio. وتصنّفها الوثائق إلى حزم استدلال وتدريب وحزم قديمة، وتعدّ Forge ونسخ Fooocus قديمة: لم تعد تُصان بنشاط ولا يوصى بها للإعدادات الجديدة.",
          "يشارك مدير نقاط التحقق (Checkpoint Manager) ملفات النماذج بين جميع الحزم المثبّتة، ويستورد متصفح النماذج النماذج من CivitAI وHugging Face إلى المجلد المناسب مع البيانات الوصفية ومعاينات الصور. ويضم المُشغِّل عرض طرفية ومحرّرًا لوسائط التشغيل ومتغيرات البيئة وإدارة للإضافات في Automatic1111 وComfyUI وSD Web UI-UX وSD.Next.",
          "واجهة Inference واجهة توليد مدمجة ذات تبويبات ومحرّر أوامر نصية وملفات مشاريع. تشرح الوثائق التحويل من نص إلى صورة بالتفصيل، وتذكر تبويبات أخرى، وتقول إن Inference يحتاج إلى واجهة خلفية متوافقة، عادةً ComfyUI المثبّت عبر Stability Matrix؛ وتضيف ملاحظات الإصدار 2.17.0 تبويبي النص إلى فيديو والصورة إلى فيديو وطابورًا للأوامر النصية وفئات للنماذج.",
          "المطوّر هو Lykos, LLC، وتصفها شروط الخدمة لديها بأنها شركة ذات مسؤولية محدودة في ديلاوير، وعنوان التواصل في دوفر بولاية ديلاوير. وبحسب README ترجم المجتمع الواجهة إلى لغات كثيرة، منها الألمانية والفرنسية والإسبانية والبرتغالية واليابانية والصينية والكورية، ولا تظهر العربية في القائمة. لم تتواصل PromptQuorum مع المطوّر."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Stability Matrix",
        "numberedItems": [
          "نزّل النسخة المناسبة من [أحدث إصدار](https://github.com/LykosAI/StabilityMatrix/releases/latest): ملف zip لنظام Windows أو dmg لأجهزة Apple أو zip يحوي AppImage لنظام Linux.",
          "شغّل التطبيق ووافق على الترخيص في نافذة الترحيب التي تعرض أيضًا البطاقة المكتشفة.",
          "اختر مجلد البيانات على قرص فيه مساحة كبيرة (الوضع المحمول مفعّل افتراضيًا).",
          "افتح **Packages → Add Package** واختر واجهة من تبويب Inference وتأكد أن PyTorch Index يناسب بطاقتك.",
          "ثبّتها ثم شغّلها من شاشة Packages.",
          "أضف النماذج عبر Model Browser أو اسحب ملفاتك إلى Checkpoint Manager."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "العتاد والمنصات",
        "content": [
          "**يذكر المطوّر Windows 10 و11 وLinux وmacOS على Apple silicon، مع بطاقات NVIDIA وAMD وIntel Arc ومعالجات Apple silicon.** تعطي الأسئلة الشائعة في الموقع 20 GB من مساحة SSD الحرة (يوصى بـ 50 GB) وذاكرة 12 GB أو أكثر وبطاقة NVIDIA أو AMD بذاكرة فيديو 4 GB أو أكثر أو Apple silicon، وتنبّه إلى أن دعم AMD تجريبي في بعض الحزم. يضم الإصدار 2.17.1 ملف zip لـ Windows x64 وملف dmg لـ macOS arm64 وملف zip لـ Linux x64؛ ولا يُذكر إصدار لأجهزة Mac ذات معالج Intel."
        ],
        "items": [
          "NVIDIA (‏Windows وLinux): ‏CUDA؛ وبحسب الوثائق يحتاج بناء PyTorch الافتراضي إلى برنامج تشغيل بالإصدار 580 أو أحدث، وتوصي ببطاقات Turing (سلسلة RTX 2000) أو أحدث.",
          "AMD: بحسب الوثائق يستخدم Windows ‏ROCm الأصلي (تجريبي، لبنى معمارية مختارة) أو ZLUDA لبقية البطاقات أو DirectML الذي تصفه بأنه واسع التوافق لكنه أبطأ عمومًا؛ ويستخدم Linux ‏ROCm ويحتاج إلى تثبيت ROCm على مستوى النظام لا يثبّته Stability Matrix.",
          "Intel: بحسب الوثائق، ‏IPEX على رسوميات Intel Arc (‏Windows وLinux)؛ ولا يُتعرَّف على رسوميات Intel المدمجة الأقدم بوصفها داعمة لـ IPEX.",
          "Apple silicon: بحسب الوثائق، ‏MPS بدءًا من M1؛ ولا تشمل أجهزة Mac ذات معالج Intel.",
          "المعالج المركزي: بديل احتياطي عند عدم العثور على بطاقة رسوميات مدعومة، وتصفه الوثائق بأنه أبطأ بكثير من أي واجهة خلفية للبطاقات.",
          "قيود الحزم بحسب الوثائق: ‏kohya_ss يعمل على Windows فقط، وFizgig مع NVIDIA فقط، وComfyUI-Zluda مسار لـ AMD على Windows فقط؛ وتعتمد السرعة والتوافق الفعليان على الحزمة والنموذج وبرنامج التشغيل."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية التي يمكنك إدارتها",
        "columns": [
          "نوع النموذج",
          "المجلد المشترك"
        ],
        "rows": [
          {
            "نوع النموذج": "نقاط الحفظ ونماذج الانتشار",
            "المجلد المشترك": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "نوع النموذج": "LoRA والتضمينات",
            "المجلد المشترك": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "نوع النموذج": "VAE ومرمّزات النص",
            "المجلد المشترك": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "نوع النموذج": "ControlNet ونماذج التكبير",
            "المجلد المشترك": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "بحسب الوثائق يستورد المدير ملفات .safetensors و.ckpt و.pt و.gguf وما شابهها، وتحميلها يعتمد على الحزمة."
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر والتراخيص",
        "content": [
          "**التطبيق الأساسي مجاني بحسب المطوّر، الذي يصف Stability Matrix بأنه برنامج حر ومفتوح المصدر ويقول إن العضوية اختيارية تمامًا.** ينطبق ترخيصان: الشيفرة المصدرية بترخيص AGPL-3.0 (ملف LICENSE)، أما الملفات التنفيذية الجاهزة من lykos.ai أو من أداة التحديث داخل التطبيق أو من GitHub Releases فتخضع لاتفاقية ترخيص المستخدم النهائي (EULA) الخاصة بـ Lykos، وهي تقول إنها لا تقيّد حقوقك في المصدر المفتوح.",
          "بحسب EULA لا يجوز لك إزالة إشعاراتها وعلامتها التجارية أو تغييرها، ولا إعادة توزيع ملفات تنفيذية معدّلة باسم Stability Matrix أو Lykos دون إذن، ولا أن تتقاضى مالًا مقابل توزيع التطبيق. وتقول EULA أيضًا إن ما تنشئه بالأدوات التي يديرها التطبيق ملك لك، وإن Lykos لا تطوّر الحزم الخارجية التي يثبّتها ولا تزكّيها، وإن هذه الحزم ونماذجها تخضع لتراخيصها الخاصة التي عليك مراجعتها بنفسك.",
          "توجد عضويات مدفوعة اختيارية (Supporter وInsider وPioneer وVisionary، إلى جانب مستوى Basic المجاني). وبحسب صفحة الأسعار لدى المطوّر تضيف رصيدًا شهريًا لميزات سحابية مثل Prompt Amplifier وImage Analyzer، وإصدارات وصول مبكر، واكتشافًا أسرع للنماذج، وذكرًا في الإصدارات، وبحسب وثائق الإعدادات تتطلب قناتا التحديث Preview وDev عضوية نشطة. تُحمَّل المبالغ من نظام الفوترة لدى المطوّر ولا تتكرر هنا؛ راجع صفحة الأسعار."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والأسئلة المفتوحة",
        "content": [
          "**يقول المطوّر إن Stability Matrix يدير الحزم ويشغّلها على عتادك المحلي، ويمكن استخدامه مع حزمه دون اتصال بالكامل بعد انتهاء التثبيت وتنزيل النماذج.** وتذكر EULA أيضًا ميزات عبر الإنترنت: تسجيل الدخول إلى الحساب، والتحقق من العضوية، وتحليلات استخدام مجهولة الهوية، وفحص التحديثات، وPrompt Amplifier وميزات سحابية أخرى تتطلب حسابًا واتصالًا بالإنترنت. وهذه تصريحات المطوّر. ما ينبغي أن تزنه:"
        ],
        "items": [
          "التحليلات: بحسب سياسة الخصوصية (المحدَّثة في 29 نوفمبر 2026) تكون التحليلات باشتراك طوعي عند الإعداد الأول ويمكن تغييرها في الإعدادات، بينما تقول وثائق الإعدادات إنها مفعّلة افتراضيًا (مع إمكان إلغائها). وتذكر EULA إصدار التطبيق والمنصة ونظام التشغيل ومعلومات بطاقة الرسوميات والحزم المثبّتة وخيارات الإعداد الأول، بينما تقول الوثائق إنها لا تشمل معلومات العتاد ولا سجل تصفح النماذج ولا بيانات شخصية ولا مفاتيح API. تختلف وثائق المطوّر في ذلك؛ فتحقق من الإعداد بعد أول تشغيل.",
          "تقارير الأعطال: بحسب سياسة الخصوصية يتضمن التطبيق تقارير آلية للأخطاء والأعطال يمكن تعطيلها بوسيط تشغيل، وبحسب الأسئلة الشائعة في الموقع لا تُرسل أي معلومات يمكن التعرف بها على المستخدم ولا محتوى مولَّد إلى خوادم المطوّر.",
          "أدوات الأوامر النصية السحابية: بحسب الشروط الإضافية للذكاء الاصطناعي التوليدي لدى المطوّر، لن تستخدم Lykos ومزوّدو خدماتها أوامرك النصية ومخرجاتك لتدريب نماذج الذكاء الاصطناعي؛ وتتطلب الأدوات حساب Lykos ورصيدًا.",
          "الحساب: يتم تسجيل الدخول عبر المتصفح، وبحسب الوثائق تُجلب صورة ملف شخصي من Gravatar باستخدام البريد الإلكتروني لحسابك.",
          "الحزم والنماذج الخارجية: بحسب EULA لا تتحمل Lykos مسؤولية جمع البيانات أو المحتوى أو التراخيص في البرمجيات الخارجية، وبحسب الأسئلة الشائعة لدى المطوّر لا يرشّح المحتوى وأنت المسؤول عما تولّده وعن النماذج التي تنزّلها. ولنماذج CivitAI وHugging Face تراخيصها الخاصة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "أضف نماذجك الحالية بسحبها إلى المجلد المناسب في Checkpoint Manager. الافتراضي نقل الملف، فاختر **Copy** في الإعدادات للإبقاء على الأصل.",
          "استخدم واجهتين بالملفات نفسها: ثبّت ComfyUI وAutomatic1111 بطريقة المشاركة الموصى بها.",
          "ولّد من داخل التطبيق: افتح Inference وComfyUI يعمل (يتصل بـ 127.0.0.1:8188 ما لم تغيّر المنفذ).",
          "مع Intel Arc أو AMD على Windows اختر PyTorch Index المناسب للحزمة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة وحلولها",
        "items": [
          "حذف نموذج عبر مجلد مرتبط: مع الروابط الرمزية يختفي الملف نفسه لدى الحزم الأخرى.",
          "اختيار واجهة خلفية خاطئة (CUDA على بطاقة AMD أو العكس): غيّر PyTorch Index من **Python Packages**، ولا يلزم عادةً إعادة التثبيت.",
          "فشل التثبيت: تذكر الوثائق نقص المساحة وانتهاء مهلة الشبكة وحجر مضاد الفيروسات.",
          "نفاد الذاكرة أثناء التوليد: صغّر الصورة أو الدفعة أو اختر نموذجًا أخف.",
          "عقد ناقصة في Inference: وافق على مربع **Install Required Extensions?**.",
          "خطأ PyTorch على بطاقات GTX من الجيل 10: انتقل إلى فهرس CUDA أقدم."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix مقابل البدائل",
        "content": [
          "يدير Stability Matrix الواجهات التالية بدل أن يحلّ محلها؛ وPinokio هو المُشغِّل الآخر في الدليل، أما Easy Diffusion فيضم مثبّتًا خاصًا به."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "نموذج السعر والترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Stability Matrix",
            "المنصات": "Windows وMac وLinux",
            "نموذج السعر والترخيص": "مجاني، الشيفرة AGPL-3.0",
            "الفرق الرئيسي": "مدير لواجهات Stable Diffusion"
          },
          {
            "التطبيق": "[Pinokio](/ar/power-local-llm/pinokio-review)",
            "المنصات": "Mac وWindows وLinux",
            "نموذج السعر والترخيص": "مجاني، MIT",
            "الفرق الرئيسي": "مُشغِّل لأي تطبيق عبر نصوص"
          },
          {
            "التطبيق": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "المنصات": "Mac وWindows وLinux",
            "نموذج السعر والترخيص": "مجاني، GPL-3.0",
            "الفرق الرئيسي": "محرّر عقد؛ يُثبَّت عبره"
          },
          {
            "التطبيق": "[InvokeAI](/ar/power-local-llm/invokeai-review)",
            "المنصات": "Windows وMac وLinux",
            "نموذج السعر والترخيص": "مجاني ذاتي الاستضافة، Apache 2.0",
            "الفرق الرئيسي": "لوحة موحّدة بطبقات"
          },
          {
            "التطبيق": "[Easy Diffusion](/ar/power-local-llm/easy-diffusion-review)",
            "المنصات": "Windows وMac وLinux",
            "نموذج السعر والترخيص": "مجاني، ترخيص خاص",
            "الفرق الرئيسي": "مثبّت Stable Diffusion بنقرة واحدة"
          }
        ],
        "note": "تتغير ميزات وأسعار الأطراف الأخرى؛ تحقق من كل مشروع قبل أن تقرر."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستطيع ComfyUI وAutomatic1111 استخدام ملفات النماذج نفسها؟",
            "a": "نعم بحسب الوثائق: تستخدم الحزم المتوافقة مكتبة مشتركة عبر روابط أو عبر ملف إعداداتها. ويبقى لازمًا أن تدعم الحزمة بنية الملف."
          },
          {
            "q": "من يقف وراء Stability Matrix؟",
            "a": "شركة Lykos, LLC، وتصفها شروط الخدمة لديها بأنها شركة ذات مسؤولية محدودة في ديلاوير؛ وتذكر EULA عنوان تواصل في دوفر بولاية ديلاوير، والشيفرة على GitHub تحت LykosAI. الاسم يشبه Stability AI، لكن لا شيء مما قرأته PromptQuorum يقول إن الشركتين مرتبطتان. ولم تتحقق PromptQuorum من الكيان القانوني خارج هذه الصفحات."
          },
          {
            "q": "هل يعمل Stability Matrix محليًا؟",
            "a": "بحسب المطوّر نعم: تصف EULA أداة مكتبية تثبّت حزم البرمجيات وتديرها وتشغّلها على عتادك المحلي، وتقول الأسئلة الشائعة إنه وحزمه يمكن استخدامهما دون اتصال بالكامل بعد التثبيت وتنزيل النماذج. وتوجد ميزات اختيارية عبر الإنترنت مثل حساب Lykos وفحص التحديثات والتحليلات وأدوات الأوامر النصية السحابية."
          },
          {
            "q": "هل Stability Matrix مجاني؟",
            "a": "التطبيق الأساسي مجاني بحسب المطوّر. تضيف العضويات المدفوعة الاختيارية إصدارات وصول مبكر ورصيدًا سحابيًا واكتشافًا أسرع للنماذج، ولا حاجة إليها للتطبيق الأساسي. وللحزم المثبّتة وللنماذج المنزَّلة تراخيصها الخاصة."
          },
          {
            "q": "هل يعمل على Mac وLinux؟",
            "a": "نعم بحسب المطوّر: توجد إصدارات لـ Windows x64 وmacOS على Apple silicon وLinux x64 (‏AppImage). لا تُذكر أجهزة Mac ذات معالج Intel، ولبعض الحزم قيودها الخاصة، فمثلًا يعمل kohya_ss على Windows فقط."
          },
          {
            "q": "أي الواجهات يمكنه تثبيتها؟",
            "a": "بحسب README والوثائق: ‏ComfyUI وAutomatic1111 وتفرّعات مثل reForge وInvokeAI وSD.Next وSwarmUI، وواجهات فيديو مثل FramePack وWan2GP، وأدوات تدريب مثل OneTrainer وkohya_ss. وتُدرج Forge ونسخ Fooocus حزمًا قديمة لم تعد تُصان بنشاط."
          },
          {
            "q": "هل يرسل صوري أو أوامري النصية إلى Lykos؟",
            "a": "يقول المطوّر إنه يسجّل الأخطاء والأعطال فقط وإنه لا تُرسل إلى خوادمه معلومات يمكن التعرف بها على المستخدم ولا محتوى مولَّد؛ أما Prompt Amplifier فميزة سحابية منفصلة تتطلب حسابًا، ويقول المطوّر إنه لا يدرّب على أوامرك النصية. وتختلف وثائق المطوّر في القيمة الافتراضية للتحليلات؛ فتحقق من الإعدادات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يبدو Stability Matrix خيارًا مجانيًا معقولًا للتجربة إذا أردت تثبيت عدة واجهات محلية لـ Stable Diffusion وتحديثها والتنقل بينها على Windows أو macOS مع Apple silicon أو Linux دون إدارة Python وGit بنفسك، وكان المشروع قد حُدِّث حديثًا.",
          "التحفظات: العتاد ومساحة القرص التي تحتاجها الحزم، وعدم وجود إصدار لأجهزة Mac ذات معالج Intel، وحزم قديمة لم تعد تُصان بنشاط، وميزات اختيارية عبر الإنترنت تختلف قيمة التحليلات الافتراضية فيها بين وثائق المطوّر، وحزم ونماذج خارجية لها تراخيصها، وتصريحات عن السرعة والخصوصية صادرة عن المطوّر. وإذا أردت واجهة واحدة فقط فقد يكون تثبيتها مباشرةً أو استخدام Pinokio أبسط."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Stability Matrix](https://lykos.ai) — التنزيلات والأسعار والأسئلة الشائعة ومتطلبات النظام.",
          "[Stability Matrix على GitHub](https://github.com/LykosAI/StabilityMatrix) — الشيفرة المصدرية وREADME وترخيص AGPL-3.0 والحزم المدعومة.",
          "[إصدارات Stability Matrix](https://github.com/LykosAI/StabilityMatrix/releases) — الإصدار 2.17.1 بتاريخ 26 ديسمبر 2026 وملاحظات الإصدار.",
          "[اتفاقية ترخيص المستخدم النهائي](https://lykos.ai/legal/eula) — ترخيص الملفات التنفيذية الجاهزة والميزات عبر الإنترنت وجمع البيانات والقانون الواجب التطبيق.",
          "[سياسة الخصوصية](https://lykos.ai/legal/privacy) — التحليلات وتقارير الأعطال والحسابات ومعالجة البيانات.",
          "[وثائق Stability Matrix](https://docs.lykos.ai/stability-matrix/) — التثبيت والحزم المدعومة والعتاد والإعدادات وواجهة Inference.",
          "[وثائق المجلدات المشتركة](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[المشكلات الشائعة](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[دليل التشغيل الأول](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[دليل تثبيت الحزم](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Pinokio](/ar/power-local-llm/pinokio-review) — المُشغِّل الآخر لتثبيت تطبيقات الذكاء الاصطناعي مفتوحة المصدر.",
          "[مراجعة ComfyUI](/ar/power-local-llm/comfyui-review) — الواجهة القائمة على العقد التي يستطيع Stability Matrix تثبيتها.",
          "[مراجعة Automatic1111](/ar/power-local-llm/automatic1111-review) — واجهة الويب الكلاسيكية التي يستطيع Stability Matrix تثبيتها.",
          "[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/stability-matrix-review-hero-ko.webp",
    "title": "Stability Matrix 리뷰: 여러 UI가 모델 공유",
    "seoTitle": "Stability Matrix 리뷰: 여러 UI가 모델 공유",
    "intro": "Stability Matrix는 ComfyUI, Automatic1111 같은 로컬 이미지 UI를 설치하고 실행하는 무료 데스크톱 앱(Windows, macOS, Linux)입니다. 특징은 호환되는 UI가 하나의 모델 폴더를 공유해 큰 모델 파일을 앱마다 복사하지 않아도 된다는 점입니다.",
    "metaDescription": "Stability Matrix 리뷰: ComfyUI, Automatic1111 등이 모델 폴더를 공유하고 Python 설정 없이 설치됩니다. 설치 단계, 하드웨어 요건, 흔한 실수를 정리했습니다.",
    "twitterDescription": "Stability Matrix 리뷰: 여러 Stable Diffusion UI가 모델 폴더를 공유하게 하고 Python·Git 수동 설정 없이 설치하는 무료 런처.",
    "audience": "NVIDIA, AMD, Intel Arc 또는 Apple silicon 컴퓨터를 갖고 있으며, Python과 Git을 직접 관리하지 않고 로컬 Stable Diffusion UI를 설치·업데이트·전환할 무료 런처를 찾는 분.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stability Matrix review",
    "targetKeywords": [
      "stability matrix 리뷰",
      "stability matrix 다운로드",
      "stability matrix comfyui",
      "stability matrix vs pinokio",
      "로컬 stable diffusion 런처",
      "stable diffusion 패키지 관리자"
    ],
    "current_models_mentioned": [
      "Stable Diffusion",
      "FLUX",
      "Qwen Image",
      "Wan 2.2",
      "MiniMax H3",
      "Z-Image"
    ],
    "current_hardware_mentioned": [
      "NVIDIA RTX",
      "AMD Radeon",
      "Intel Arc",
      "Apple Silicon M1",
      "12 GB RAM",
      "4 GB VRAM"
    ],
    "leadAnswerBlock": "**Stability Matrix를 쓰면 로컬 이미지 UI들이 하나의 모델 폴더를 공유하므로, 큰 모델을 한 번 내려받아 호환 패키지마다 사용할 수 있습니다([공유 폴더](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)).** 또한 자체 Git과 Python으로 ComfyUI, Automatic1111 등을 설치하며, 개발사 Lykos에 따르면 무료입니다. 이 리뷰는 2026년 12월 26일 공개된 2.17.1 버전을 다룹니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "여러 로컬 Stable Diffusion UI를 쓴다면 Stability Matrix를 써 볼 만한가요?",
        "answer": "네. UI를 번갈아 쓴다면 유용합니다. 호환 패키지는 모델 폴더를 공유하고, 개발사에 따르면 앱에 Git과 Python이 포함되어 각 UI를 설치해 줍니다. 기본 앱은 무료입니다.",
        "bullets": [
          "먼저 하드웨어 확인: Windows 10/11, Linux 또는 Apple silicon macOS, RAM 12GB 이상, 비디오 메모리 4GB 이상, 여유 공간 20GB(50GB 권장). 개발사 기준입니다.",
          "데이터 폴더는 공간이 넉넉한 빠른 드라이브에 두세요. 포터블 모드는 앱과 데이터를 함께 보관합니다.",
          "공식 출처에서만 내려받고 CivitAI·Hugging Face 모델의 라이선스를 확인하세요."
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
        "label": "Stability Matrix 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "무엇인가",
        "anchor": "what-is-stability-matrix"
      },
      {
        "label": "Stability Matrix 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어와 플랫폼",
        "anchor": "hardware"
      },
      {
        "label": "관리할 수 있는 로컬 모델",
        "anchor": "local-models"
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
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수와 해결",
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
            "text": "Stability Matrix를 쓰면 로컬 이미지 UI들이 하나의 모델 폴더를 공유하므로, 큰 모델을 한 번 내려받아 호환 패키지마다 사용할 수 있습니다(공유 폴더)."
          },
          {
            "type": "plain-terms",
            "text": "앱을 하나 설치하고 목록에서 원하는 이미지 생성 UI를 고르면 앱이 내려받아 설정해 주므로, Python이나 Git을 직접 설치하지 않아도 됩니다."
          }
        ],
        "items": [
          "특징: 호환 UI가 모델 폴더를 공유해 큰 파일을 중복 저장하지 않습니다.",
          "가격: 기본 앱은 개발사에 따르면 무료. 소스 코드는 AGPL-3.0이고, 빌드된 바이너리는 Lykos의 최종 사용자 사용권 계약을 따르며, 선택 사항인 유료 멤버십은 얼리 액세스 빌드와 클라우드 크레딧을 더해 줍니다.",
          "플랫폼: Windows(x64), macOS(Apple silicon 전용), Linux(x64, AppImage). 여기서 다루는 버전은 2026년 12월 26일의 2.17.1이며, 저장소는 2026년 12월 26일에 마지막으로 변경되었습니다.",
          "README에 나온 패키지: ComfyUI, Automatic1111과 그 포크, InvokeAI, SD.Next, SwarmUI, 동영상·학습용 UI. 문서는 Forge와 Fooocus를 더 이상 적극적으로 유지보수되지 않는 레거시 패키지로 분류합니다.",
          "부가 기능: 공유 모델 폴더, CivitAI·Hugging Face 모델 브라우저, 그리고 문서에 따르면 작업을 ComfyUI 백엔드로 보내는 Inference UI.",
          "개발사가 밝힌 하드웨어: RAM 12 GB 이상, 비디오 메모리 4 GB 이상의 NVIDIA 또는 AMD GPU 또는 Apple silicon, 여유 디스크 20 GB(50 GB 권장). 일부 패키지에서는 AMD 지원이 실험적입니다.",
          "개발사: Lykos, LLC. 이용 약관은 델라웨어주 유한책임회사로 소개합니다. 개발사는 다운로드 후에는 오프라인으로 동작한다고 밝혔습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Stability Matrix를 직접 테스트하지 않았습니다. 이 리뷰는 개발사의 웹사이트, 문서, 약관, 릴리스 페이지를 근거로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Stability Matrix 받기",
        "content": [
          "**개발사에 따르면 Stability Matrix는 Windows, Apple silicon의 macOS, Linux용 무료 다운로드입니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[lykos.ai](https://lykos.ai)"
          },
          {
            "항목": "다운로드(GitHub 릴리스)",
            "링크": "[Stability Matrix 릴리스](https://github.com/LykosAI/StabilityMatrix/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[LykosAI/StabilityMatrix](https://github.com/LykosAI/StabilityMatrix)"
          },
          {
            "항목": "문서",
            "링크": "[Stability Matrix 문서](https://docs.lykos.ai/stability-matrix/)"
          },
          {
            "항목": "최종 사용자 사용권 계약",
            "링크": "[Lykos EULA](https://lykos.ai/legal/eula)"
          }
        ],
        "note": "문서에 따르면 Windows에서는 zip을 풀고 StabilityMatrix.exe를 실행하고, macOS에서는 dmg를 열어 앱을 응용 프로그램 폴더로 끌어 놓고, Linux에서는 zip을 풀어 AppImage에 실행 권한을 주고 실행합니다. 릴리스는 이식 가능하고 독립적으로 동작하며, 처음 실행할 때 SmartScreen이나 Gatekeeper가 경고를 띄울 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Stability Matrix"
        ],
        "rows": [
          {
            "항목": "버전",
            "Stability Matrix": "2.17.1"
          },
          {
            "항목": "최근 업데이트",
            "Stability Matrix": "2026년 12월 26일(GitHub 릴리스)"
          },
          {
            "항목": "소스 코드 라이선스",
            "Stability Matrix": "AGPL-3.0"
          },
          {
            "항목": "빌드된 바이너리 라이선스",
            "Stability Matrix": "Lykos 최종 사용자 사용권 계약"
          },
          {
            "항목": "운영체제",
            "Stability Matrix": "Windows, macOS(Apple silicon), Linux"
          },
          {
            "항목": "실행 위치(개발사 설명)",
            "Stability Matrix": "개발사에 따르면 내 PC에서"
          },
          {
            "항목": "오프라인 사용(개발사 설명)",
            "Stability Matrix": "개발사에 따르면 다운로드 후 가능"
          },
          {
            "항목": "온라인 기능(개발사 설명)",
            "Stability Matrix": "계정, 업데이트, 분석, 클라우드 도구"
          },
          {
            "항목": "동영상 생성",
            "Stability Matrix": "있음, Inference UI(릴리스 노트)"
          },
          {
            "항목": "인페인팅",
            "Stability Matrix": "명시 없음"
          },
          {
            "항목": "로컬 API 서버",
            "Stability Matrix": "명시 없음"
          },
          {
            "항목": "RAM과 VRAM(개발사 설명)",
            "Stability Matrix": "RAM 12 GB 이상, VRAM 4 GB 이상"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-stability-matrix",
        "title": "Stability Matrix란",
        "content": [
          "**AI 이미지 생성 소프트웨어를 위한 패키지 관리자 겸 런처이며, 이미지 모델이 아닙니다.** README는 이를 Stable Diffusion용 멀티플랫폼 패키지 관리자로 소개하며, 원클릭 설치와 업데이트, 전역 설치가 필요 없는 내장 Git과 Python, 다른 드라이브나 컴퓨터로 옮길 수 있는 완전 이식형 데이터 디렉터리를 내세웁니다.",
          "README에는 설치할 수 있는 웹 UI로 Stable Diffusion WebUI(Automatic1111)와 그 포크, ComfyUI, SwarmUI, InvokeAI, SD.Next, Omnichar Studio, 여러 Fooocus 변형이 나오고, 학습 도구인 Kohya’s GUI, OneTrainer, FluxGym과 CogStudio를 통한 CogVideo도 있습니다. 문서는 이를 추론, 학습, 레거시 패키지로 나누며 Forge와 Fooocus 변형을 레거시로 표시합니다. 더 이상 적극적으로 유지보수되지 않으며 새 설정에는 권장되지 않는다는 뜻입니다.",
          "체크포인트 매니저는 설치된 모든 패키지가 모델 파일을 공유하게 하고, 모델 브라우저는 CivitAI와 Hugging Face의 모델을 메타데이터와 미리보기와 함께 알맞은 폴더로 가져옵니다. 런처에는 터미널 보기, 실행 인수와 환경 변수 편집기, Automatic1111, ComfyUI, SD Web UI-UX, SD.Next용 확장 기능 관리가 들어 있습니다.",
          "Inference UI는 탭, 프롬프트 편집기, 프로젝트 파일을 갖춘 내장 생성 인터페이스입니다. 문서는 텍스트-이미지를 자세히 설명하고 다른 탭도 언급하며, Inference에는 호환되는 백엔드(보통 Stability Matrix로 설치한 ComfyUI)가 필요하다고 밝힙니다. 2.17.0 릴리스 노트에는 텍스트-동영상과 이미지-동영상 탭, 프롬프트 대기열, 모델 카테고리가 추가되었다고 나옵니다.",
          "개발사는 Lykos, LLC이며, 이용 약관은 델라웨어주 유한책임회사로 소개하고 연락처 주소는 델라웨어주 도버입니다. README에 따르면 커뮤니티가 인터페이스를 독일어, 프랑스어, 스페인어, 포르투갈어, 일본어, 중국어, 한국어를 포함한 여러 언어로 번역했습니다. PromptQuorum은 개발사에 연락하지 않았습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Stability Matrix 설치 방법",
        "numberedItems": [
          "[최신 릴리스](https://github.com/LykosAI/StabilityMatrix/releases/latest)에서 운영체제에 맞는 파일(Windows zip, Apple silicon dmg, AppImage가 든 Linux zip)을 받습니다.",
          "앱을 실행해 환영 화면에서 라이선스에 동의합니다. 감지된 GPU도 표시됩니다.",
          "공간이 넉넉한 드라이브에 데이터 폴더를 지정합니다(포터블 모드가 기본).",
          "**Packages → Add Package**를 열고 Inference 탭에서 UI를 고른 뒤 PyTorch Index가 GPU에 맞는지 확인합니다.",
          "설치한 뒤 Packages 화면에서 실행합니다.",
          "Model Browser로 모델을 받거나 가진 파일을 Checkpoint Manager에 끌어 놓습니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어와 플랫폼",
        "content": [
          "**개발사는 Windows 10과 11, Linux, Apple silicon의 macOS를 명시하며 NVIDIA, AMD, Intel Arc, Apple silicon GPU를 지원한다고 밝힙니다.** 웹사이트 FAQ는 여유 SSD 20 GB(50 GB 권장), RAM 12 GB 이상, 비디오 메모리 4 GB 이상의 NVIDIA 또는 AMD GPU 또는 Apple silicon을 제시하고, 일부 패키지에서는 AMD 지원이 실험적이라고 덧붙입니다. 릴리스 2.17.1에는 Windows x64 zip, macOS arm64 dmg, Linux x64 zip이 있으며 Intel Mac용 빌드는 나와 있지 않습니다."
        ],
        "items": [
          "NVIDIA(Windows, Linux): CUDA. 문서에 따르면 기본 PyTorch 빌드에는 버전 580 이상의 드라이버가 필요하며, Turing(RTX 2000 시리즈) 이상의 카드를 권장합니다.",
          "AMD: 문서에 따르면 Windows에서는 네이티브 ROCm(실험적, 일부 아키텍처만), 다른 카드용 ZLUDA, 또는 폭넓게 호환되지만 대체로 더 느리다고 설명하는 DirectML을 씁니다. Linux에서는 ROCm을 쓰며, Stability Matrix가 설치하지 않는 시스템 수준의 ROCm 설치가 필요합니다.",
          "Intel: 문서에 따르면 Intel Arc 그래픽(Windows, Linux)에서 IPEX를 씁니다. 오래된 내장 Intel 그래픽은 IPEX 지원으로 인식되지 않습니다.",
          "Apple silicon: 문서에 따르면 M1 이상에서 MPS를 씁니다. Intel Mac은 해당되지 않습니다.",
          "CPU: 지원되는 GPU가 없을 때의 대체 수단이며, 문서는 어떤 GPU 백엔드보다 훨씬 느리다고 설명합니다.",
          "문서에 나온 패키지별 제한: kohya_ss는 Windows 전용, Fizgig는 NVIDIA 전용, ComfyUI-Zluda는 Windows 전용 AMD 경로입니다. 실제 속도와 호환성은 패키지, 모델, 드라이버에 따라 달라지며"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "관리할 수 있는 로컬 모델",
        "columns": [
          "모델 종류",
          "공유 폴더"
        ],
        "rows": [
          {
            "모델 종류": "체크포인트·확산 모델",
            "공유 폴더": "`Models/StableDiffusion`, `Models/DiffusionModels`"
          },
          {
            "모델 종류": "LoRA·임베딩",
            "공유 폴더": "`Models/Lora`, `Models/Embeddings`"
          },
          {
            "모델 종류": "VAE·텍스트 인코더",
            "공유 폴더": "`Models/VAE`, `Models/TextEncoders`"
          },
          {
            "모델 종류": "ControlNet·업스케일러",
            "공유 폴더": "`Models/ControlNet`, `Models/ESRGAN`"
          }
        ],
        "note": "문서에 따르면 .safetensors, .ckpt, .pt, .gguf 등의 파일을 가져올 수 있으며, 로드 가능 여부는 패키지에 따릅니다."
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": [
          "**기본 앱은 개발사에 따르면 무료이며, 개발사는 Stability Matrix를 무료 오픈소스라고 부르고 멤버십은 전적으로 선택 사항이라고 밝힙니다.** 두 가지 라이선스가 적용됩니다. 소스 코드는 AGPL-3.0(LICENSE 파일)이고, lykos.ai, 앱 내 업데이터, GitHub 릴리스에서 받은 빌드된 바이너리는 Lykos의 최종 사용자 사용권 계약(EULA)을 따르며, EULA는 오픈소스 권리를 제한하지 않는다고 밝힙니다.",
          "EULA에 따르면 고지와 브랜딩을 제거하거나 바꿀 수 없고, 수정한 바이너리를 허락 없이 Stability Matrix 또는 Lykos 이름으로 재배포할 수 없으며, 앱을 배포하면서 돈을 받을 수도 없습니다. EULA는 또한 관리되는 도구로 만든 결과물은 사용자의 것이고, Lykos는 설치되는 서드파티 패키지를 개발하거나 보증하지 않으며, 그 패키지와 모델에는 각자의 라이선스가 있어 사용자가 직접 확인해야 한다고 밝힙니다.",
          "선택 사항인 유료 멤버십이 있습니다(무료 Basic 등급 외에 Supporter, Insider, Pioneer, Visionary). 개발사의 요금 페이지에 따르면 Prompt Amplifier, Image Analyzer 같은 클라우드 기능용 월간 크레딧, 얼리 액세스 빌드, 더 빠른 모델 탐색, 릴리스 크레딧 표기가 추가되며, 설정 문서에 따르면 Preview와 Dev 업데이트 채널에는 활성 멤버십이 필요합니다. 금액은 개발사의 결제 시스템에서 불러오므로 여기서는 반복하지 않습니다. 요금 페이지를 확인하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 남은 의문",
        "content": [
          "**개발사는 Stability Matrix가 패키지를 로컬 하드웨어에서 관리하고 실행하며, 설치와 모델 다운로드가 끝나면 패키지와 함께 완전히 오프라인으로 쓸 수 있다고 밝힙니다.** EULA는 온라인 기능도 나열합니다. 계정 로그인, 멤버십 확인, 익명화된 사용 분석, 업데이트 확인, 그리고 계정과 인터넷 연결이 필요한 Prompt Amplifier 등 클라우드 기능입니다. 이는 개발사의 설명입니다. 따져 볼 점은 다음과 같습니다."
        ],
        "items": [
          "분석: 개인정보 처리방침(2026년 11월 29일 갱신)에 따르면 분석은 최초 설정 때 동의하는 방식(옵트인)이고 설정에서 바꿀 수 있지만, 설정 문서는 분석이 기본으로 켜져 있다(옵트아웃)고 설명합니다. EULA는 앱 버전, 플랫폼, 운영체제, GPU 정보, 설치된 패키지, 최초 설정 선택을 나열하는 반면, 문서는 하드웨어 정보, 모델 탐색 기록, 개인 데이터, API 키는 포함되지 않는다고 합니다. 개발사의 문서끼리 설명이 다르니, 처음 실행한 뒤 설정을 확인하세요.",
          "충돌 보고: 개인정보 처리방침에 따르면 앱에는 실행 인수로 끌 수 있는 자동 오류·충돌 보고가 있으며, 웹사이트 FAQ에 따르면 식별 가능한 정보나 생성된 콘텐츠는 개발사 서버로 전송되지 않습니다.",
          "클라우드 프롬프트 도구: 개발사의 생성형 AI 추가 약관에 따르면 Lykos와 그 서비스 제공업체는 사용자의 프롬프트와 출력을 AI 모델 학습에 쓰지 않으며, 이 도구에는 Lykos 계정과 크레딧이 필요합니다.",
          "계정: 로그인은 브라우저에서 이뤄지며, 문서에 따르면 계정 이메일 주소로 Gravatar 프로필 이미지를 가져옵니다.",
          "서드파티 패키지와 모델: EULA에 따르면 Lykos는 서드파티 소프트웨어의 데이터 수집, 콘텐츠, 라이선스에 책임을 지지 않고, 개발사의 FAQ에 따르면 콘텐츠를 필터링하지 않으며 생성하는 콘텐츠와 내려받는 모델에 대한 책임은 사용자에게 있습니다. CivitAI와 Hugging Face의 모델에는 각자의 라이선스가 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "가진 모델은 Checkpoint Manager의 해당 폴더로 끌어다 놓습니다. 기본은 이동이므로 원본을 남기려면 설정에서 **Copy**를 고릅니다.",
          "같은 파일로 두 UI 사용: 권장 공유 방식을 유지한 채 ComfyUI와 Automatic1111을 설치합니다.",
          "앱 안에서 생성: ComfyUI를 실행한 상태로 Inference를 엽니다(포트를 바꾸지 않았다면 127.0.0.1:8188에 연결).",
          "Windows에서 Intel Arc나 AMD: 패키지에 맞는 PyTorch Index를 선택합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수와 해결",
        "items": [
          "연결된 폴더에서 모델 삭제: 심볼릭 링크 공유에서는 다른 패키지가 쓰는 같은 파일이 사라집니다.",
          "백엔드를 잘못 선택(AMD 카드에 CUDA 등): **Python Packages**에서 PyTorch Index를 바꿉니다. 보통 재설치는 필요 없습니다.",
          "설치 실패: 문서는 디스크 공간 부족, 네트워크 시간 초과, 백신 격리를 원인으로 듭니다.",
          "생성 중 메모리 부족: 이미지나 배치를 줄이거나 가벼운 모델을 씁니다.",
          "Inference의 노드 누락: **Install Required Extensions?** 대화상자를 수락합니다.",
          "GTX 10 계열의 PyTorch 오류: 이전 CUDA 인덱스로 바꿉니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Stability Matrix와 대안 비교",
        "content": [
          "Stability Matrix는 아래 UI를 대체하는 것이 아니라 관리합니다. Pinokio는 디렉터리의 또 다른 런처이고, Easy Diffusion은 자체 설치 프로그램을 포함합니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 모델과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Stability Matrix",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "무료, AGPL-3.0 소스",
            "주요 차이": "Stable Diffusion UI 관리자"
          },
          {
            "앱": "[Pinokio](/ko/power-local-llm/pinokio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 모델과 라이선스": "무료, MIT",
            "주요 차이": "스크립트로 모든 앱 실행"
          },
          {
            "앱": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 모델과 라이선스": "무료, GPL-3.0",
            "주요 차이": "노드 편집기, 이를 통해 설치 가능"
          },
          {
            "앱": "[InvokeAI](/ko/power-local-llm/invokeai-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "무료 셀프 호스팅, Apache 2.0",
            "주요 차이": "레이어가 있는 통합 캔버스"
          },
          {
            "앱": "[Easy Diffusion](/ko/power-local-llm/easy-diffusion-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "무료, 자체 라이선스",
            "주요 차이": "원클릭 Stable Diffusion 설치"
          }
        ],
        "note": "서드파티의 기능과 가격은 바뀝니다. 결정하기 전에 각 프로젝트를 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ComfyUI와 Automatic1111이 같은 모델 파일을 쓸 수 있나요?",
            "a": "문서에 따르면 가능합니다. 호환 패키지는 링크나 자체 설정 파일을 통해 공유 라이브러리를 씁니다. 다만 해당 모델 구조를 지원하는 패키지여야 합니다."
          },
          {
            "q": "Stability Matrix는 누가 만드나요?",
            "a": "Lykos, LLC입니다. 이용 약관은 델라웨어주 유한책임회사로 소개하고, EULA에는 델라웨어주 도버의 연락처 주소가 있으며, 코드는 GitHub의 LykosAI에 있습니다. 이름은 Stability AI와 비슷하지만, PromptQuorum이 읽은 내용에는 두 회사가 관련 있다는 설명이 없습니다. PromptQuorum은 이 페이지들 밖에서 법인을 검증하지 않았습니다."
          },
          {
            "q": "Stability Matrix는 로컬에서 실행되나요?",
            "a": "개발사에 따르면 그렇습니다. EULA는 소프트웨어 패키지를 로컬 하드웨어에 설치·관리·실행하는 데스크톱 도구라고 설명하고, FAQ는 설치와 모델 다운로드 후에는 앱과 패키지를 완전히 오프라인으로 쓸 수 있다고 밝힙니다. Lykos 계정, 업데이트 확인, 분석, 클라우드 프롬프트 도구 같은 선택적 온라인 기능도 있습니다."
          },
          {
            "q": "Stability Matrix는 무료인가요?",
            "a": "개발사에 따르면 기본 앱은 무료입니다. 선택 사항인 유료 멤버십은 얼리 액세스 빌드, 클라우드 크레딧, 더 빠른 모델 탐색을 더해 주지만 기본 앱에는 필요하지 않습니다. 설치되는 패키지와 내려받는 모델에는 각자의 라이선스가 있습니다."
          },
          {
            "q": "Mac과 Linux에서도 되나요?",
            "a": "개발사에 따르면 됩니다. Windows x64, Apple silicon의 macOS, Linux x64(AppImage)용 릴리스가 있습니다. Intel Mac은 나와 있지 않고, 일부 패키지에는 자체 제한이 있습니다. 예를 들어 kohya_ss는 Windows 전용입니다."
          },
          {
            "q": "어떤 UI를 설치할 수 있나요?",
            "a": "README와 문서에 따르면 ComfyUI, Automatic1111과 reForge 같은 포크, InvokeAI, SD.Next, SwarmUI, FramePack·Wan2GP 같은 동영상 UI, OneTrainer·kohya_ss 같은 학습 도구입니다. Forge와 Fooocus 변형은 더 이상 적극적으로 유지보수되지 않는 레거시로 분류됩니다."
          },
          {
            "q": "내 이미지나 프롬프트를 Lykos로 보내나요?",
            "a": "개발사는 오류와 충돌만 기록하며 식별 가능한 정보나 생성된 콘텐츠는 서버로 전송하지 않는다고 밝힙니다. Prompt Amplifier는 계정이 필요한 별도의 클라우드 기능이며, 개발사는 사용자의 프롬프트로 학습하지 않는다고 합니다. 분석의 기본값은 개발사의 문서끼리 설명이 다르니 설정을 확인하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Python과 Git을 직접 관리하지 않고 Windows, Apple silicon의 macOS, Linux에서 여러 로컬 Stable Diffusion UI를 설치·업데이트·전환하고 싶고 프로젝트가 최근 업데이트되었다면, Stability Matrix는 써 볼 만한 합리적인 무료 선택지로 보입니다.",
          "유보할 점은 다음과 같습니다. 패키지가 요구하는 하드웨어와 디스크 공간, Intel Mac용 빌드 없음, 적극적으로 유지보수되지 않는 레거시 패키지, 개발사 문서끼리 분석 기본값 설명이 다른 선택적 온라인 기능, 각자 라이선스를 가진 서드파티 패키지와 모델, 그리고 개발사가 밝힌 속도와 개인정보 관련 설명입니다. UI가 하나만 필요하다면 직접 설치하거나 Pinokio를 쓰는 편이 더 간단할 수 있습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Stability Matrix 웹사이트](https://lykos.ai) — 다운로드, 요금, FAQ, 시스템 요구 사항.",
          "[GitHub의 Stability Matrix](https://github.com/LykosAI/StabilityMatrix) — 소스 코드, README, AGPL-3.0 라이선스, 지원 패키지.",
          "[Stability Matrix 릴리스](https://github.com/LykosAI/StabilityMatrix/releases) — 2026년 12월 26일의 버전 2.17.1과 릴리스 노트.",
          "[최종 사용자 사용권 계약](https://lykos.ai/legal/eula) — 빌드된 바이너리의 라이선스, 온라인 기능, 데이터 수집, 준거법.",
          "[개인정보 처리방침](https://lykos.ai/legal/privacy) — 분석, 충돌 보고, 계정, 데이터 처리.",
          "[Stability Matrix 문서](https://docs.lykos.ai/stability-matrix/) — 설치, 지원 패키지, 하드웨어, 설정, Inference UI.",
          "[공유 폴더 문서](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/advanced/shared-folders.md)",
          "[자주 발생하는 문제](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/troubleshooting/common-issues.md)",
          "[첫 실행 안내](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/getting-started/first-launch.md)",
          "[패키지 설치 안내](https://github.com/LykosAI/StabilityMatrix/blob/main/docs/package-manager/installing-packages.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Pinokio 리뷰](/ko/power-local-llm/pinokio-review) — 오픈소스 AI 앱을 설치하는 또 다른 런처.",
          "[ComfyUI 리뷰](/ko/power-local-llm/comfyui-review) — Stability Matrix로 설치할 수 있는 노드 기반 UI.",
          "[Automatic1111 리뷰](/ko/power-local-llm/automatic1111-review) — Stability Matrix로 설치할 수 있는 클래식 웹 UI.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
