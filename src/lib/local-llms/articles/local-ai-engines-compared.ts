import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-19",
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-en.webp",
    title: "Local AI Engines 2026: llama.cpp, MLX, vLLM and More",
    seoTitle: "Local AI Engines 2026: llama.cpp, MLX, vLLM and More",
    metaDescription: "Local AI inference engines compared: llama.cpp vs MLX, vLLM vs SGLang, Strata, Basalt, Splash and oMLX by hardware, model size and workload.",
    intro: "A local AI engine is the program that actually loads a model and computes the answer. This page compares eight local AI inference engines for local LLM inference, explains how they differ and when each one is worth switching to. It was prompted by a video from Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "13 min read",
    leadAnswerBlock: "**Start with llama.cpp on almost any computer, or MLX on an Apple Silicon Mac. Switch only when you hit a specific limit: the model does not fit, answers are too slow, or several agents are waiting in a queue.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Key Takeaways",
        anchor: "#tldr"
      },
      {
        label: "Watch the Video",
        anchor: "#video"
      },
      {
        label: "Why There Is More Than One Engine",
        anchor: "#why"
      },
      {
        label: "Five Kinds of Engine Work",
        anchor: "#types"
      },
      {
        label: "The Eight Engines at a Glance",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: The Safe Default",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: When the Model Does Not Fit",
        anchor: "#strata"
      },
      {
        label: "Basalt: Built for Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: The Native Base on a Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: Faster Writing by Guessing Ahead",
        anchor: "#splash"
      },
      {
        label: "oMLX: For Agents That Run All Day",
        anchor: "#omlx"
      },
      {
        label: "vLLM and SGLang: High-Throughput Serving Engines",
        anchor: "#servers"
      },
      {
        label: "How the Engines Fit Into a Local Setup",
        anchor: "#integration"
      },
      {
        label: "Practical Example: Choosing an Engine for a 24 GB GPU",
        anchor: "#gpu24"
      },
      {
        label: "Speed Numbers From the Video and the Projects",
        anchor: "#numbers"
      },
      {
        label: "How to Compare Engines Fairly",
        anchor: "#method"
      },
      {
        label: "Which Engine Should You Use?",
        anchor: "#which"
      },
      {
        label: "Related Local AI Guides and Reviews",
        anchor: "#related"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "#faq"
      },
      {
        label: "Sources",
        anchor: "#sources"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Key Takeaways",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Each local AI engine solves a different limit: hardware coverage, memory size, a particular chip, writing speed or many requests at once."
          },
          {
            type: "plain-terms",
            text: "The chat app is the dashboard. The engine under it does the work, and you can often swap it without buying new hardware."
          }
        ],
        items: [
          "**Default:** llama.cpp runs GGUF files on Windows, Linux and Mac, with or without a graphics card.",
          "**Model too big for the graphics card:** Strata splits supported mixture-of-experts models between graphics card and system RAM.",
          "**Nvidia Blackwell:** Basalt is built only for these chips.",
          "**Apple Silicon:** MLX is the native base; Splash targets writing speed; oMLX targets agents.",
          "**Many requests:** vLLM and SGLang are high-throughput serving engines. Nvidia GPUs are the main example, but other hardware is supported too."
        ]
      },
      video: {
        id: "video",
        title: "Watch the Video",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) by Bart Explains Local AI (14 minutes, English) walks through six engines on real machines, plus vLLM and SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Why There Is More Than One Engine",
        content: "Computers move model data in different ways. Nvidia cards use CUDA, AMD cards use their own stack, Apple Silicon shares one pool of memory between CPU and GPU, and a laptop without a graphics card uses the CPU and RAM. An engine tuned for one of these gives something up on the others.\n\nApps such as LM Studio and Ollama are mostly the front end. Some engines plug into such apps; others ship as their own app or local server."
      },
      types: {
        id: "types",
        title: "Five Kinds of Engine Work",
        content: "The eight projects do not all solve the same problem. It helps to separate five jobs. An **inference runtime** is the core that runs the model. llama.cpp is built to run on almost any machine; vLLM is built to serve many users at high throughput. They overlap, but they are not drop-in replacements for each other: model formats, setup effort and target hardware differ.",
        columns: [
          "Job",
          "What it means",
          "Examples"
        ],
        rows: [
          {
            Job: "General-purpose runtime",
            "What it means": "Runs many models on many machines",
            Examples: "llama.cpp, MLX LM"
          },
          {
            Job: "Hardware-specific engine",
            "What it means": "Tuned for one chip family",
            Examples: "Basalt, Splash, MLX"
          },
          {
            Job: "Memory management",
            "What it means": "Handles models larger than graphics memory",
            Examples: "Strata, llama.cpp offloading, Basalt"
          },
          {
            Job: "Speculative decoding",
            "What it means": "A small draft model guesses, the large one checks",
            Examples: "Splash, Basalt, llama.cpp, vLLM"
          },
          {
            Job: "Serving and scheduling",
            "What it means": "Queues and batches many requests",
            Examples: "vLLM, SGLang, oMLX"
          }
        ],
        note: "One engine can do several of these jobs. The table shows where each is a clear example, not every feature."
      },
      overview: {
        id: "overview",
        title: "The Eight Engines at a Glance",
        columns: [
          "Engine",
          "Runs on",
          "Solves"
        ],
        rows: [
          {
            Engine: "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Runs on": "Windows, Linux, Mac",
            Solves: "Runs almost anywhere"
          },
          {
            Engine: "[Strata](/power-local-llm/strata-review)",
            "Runs on": "Windows, Linux, Mac",
            Solves: "Large MoE model, small GPU"
          },
          {
            Engine: "[Basalt](/power-local-llm/basalt-review)",
            "Runs on": "Nvidia Blackwell only",
            Solves: "Speed on Blackwell"
          },
          {
            Engine: "[MLX / MLX LM](/power-local-llm/mlx-lm-explained)",
            "Runs on": "Apple Silicon",
            Solves: "Native Mac performance"
          },
          {
            Engine: "[Splash](/power-local-llm/splash-review)",
            "Runs on": "Mac M3 or newer",
            Solves: "Faster writing"
          },
          {
            Engine: "[oMLX](/power-local-llm/omlx-review)",
            "Runs on": "Apple Silicon, macOS 15+",
            Solves: "Agents and repeated context"
          },
          {
            Engine: "[vLLM](/power-local-llm/vllm-explained)",
            "Runs on": "Linux (Nvidia, AMD, Intel, CPU); Mac via plugin",
            Solves: "Many requests at once"
          },
          {
            Engine: "[SGLang](/power-local-llm/sglang-explained)",
            "Runs on": "Nvidia, AMD, Intel, Apple and more",
            Solves: "Many requests at once"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: The Safe Default",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) is free, open source and runs GGUF model files. It uses CUDA on Nvidia, its AMD backends on AMD, Metal on a Mac and the CPU when there is no graphics card.\n\nIf a model does not fit into graphics memory, llama.cpp keeps part of it on the card and the rest in system RAM. Answers get slower, but the model still loads. More in [llama.cpp explained](/power-local-llm/llama-cpp-explained). Its built-in server offers OpenAI- and Anthropic-compatible APIs and can handle several requests in parallel."
      },
      strata: {
        id: "strata",
        title: "Strata: When the Model Does Not Fit",
        content: "A mixture-of-experts (MoE) model is split into many small specialist blocks, and each word needs only a few of them. [Strata](https://github.com/Niko1221/Strata) uses this: the graphics card keeps the most-used experts, system RAM holds them all and the processor computes the rest. The SSD stores a lookup table. If RAM is too small, a low-RAM mode reads experts from the SSD, which the project says is much slower. The SSD does not become RAM.\n\nThe video reports a 125-billion-parameter model answering on a 16 GB Mac mini, from an earlier test by the same channel. Strata works with the MoE models listed by the project and offers installers for Windows, Linux and Mac. See our [Strata review](/power-local-llm/strata-review).",
        note: "The video warns that some speed settings can skip experts and lower answer quality. Before trusting a speed screenshot, check that the setting is lossless."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: Built for Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) is an open-source engine for Nvidia Blackwell GPUs on Linux and Windows, including DGX Spark and RTX Spark machines. It needs CUDA 13. It runs its own model packs, for example in the NVFP4 format, and can park expert weights in system RAM, which is much faster to reach than an SSD.\n\nDo not use it for older RTX or AMD cards. A separate Mac project has the same name. It supports a listed set of models and serves OpenAI- and Anthropic-compatible APIs. More in our [Basalt review](/power-local-llm/basalt-review)."
      },
      mlx: {
        id: "mlx",
        title: "MLX: The Native Base on a Mac",
        content: "On Apple Silicon, CPU and GPU share one memory pool, so nothing is copied between them. Apple built [MLX](https://github.com/ml-explore/mlx) for this design, and [MLX LM](https://github.com/ml-explore/mlx-lm) runs language models with it.\n\nAn MLX version of a model is a converted file, not a renamed GGUF. If your GGUF already runs well in llama.cpp, you do not need to download it again. See [MLX vs Ollama vs llama.cpp](/local-llms/mlx-vs-ollama-vs-llama-cpp-mac). MLX itself is a general array library that also installs on Linux; MLX LM is made for Apple Silicon."
      },
      splash: {
        id: "splash",
        title: "Splash: Faster Writing by Guessing Ahead",
        content: "Normal engines produce one token at a time. With **speculative decoding**, a small draft model guesses the next several tokens and the large model checks them in one pass. Wrong guesses are thrown away, so the check protects quality.\n\n[Splash](https://github.com/incoai/splash) pairs a target model with a DFlash 2 drafter. It needs an Apple M3 or newer and macOS 26.4 or later. A related method, multi-token prediction (MTP), is trained into the model itself and is also available outside the Mac, for example in llama.cpp. It supports a listed set of model families, offers OpenAI- and Anthropic-compatible APIs and also batches concurrent requests. More in our [Splash review](/power-local-llm/splash-review).",
        note: "Guessing does not help every prompt. In the video, drafting made a long-document answer faster but a creative short story slightly slower."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: For Agents That Run All Day",
        content: "When three coding agents call one computer, an engine that handles one request at a time makes them wait in line. **Continuous batching** lets a new request start as soon as there is room. It does not make a single chat faster.\n\n[oMLX](https://github.com/jundot/omlx) brings this to MLX models on the Mac and keeps already processed context (the **KV cache**) in RAM and on the SSD, so agents do not reread the same project prompt. Its SSD cache holds processed context, not model weights. llama.cpp and Splash can batch requests too. More in our [oMLX review](/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM and SGLang: High-Throughput Serving Engines",
        content: "[vLLM](https://github.com/vllm-project/vllm) and [SGLang](https://github.com/sgl-project/sglang) are open-source serving engines built to answer many requests at once and keep the hardware busy. Typical uses are a shared team machine, an internal API or heavy agent workloads. For one person chatting, the extra setup rarely pays off.\n\nNvidia GPUs are the usual example, but neither project is Nvidia-only. vLLM lists Nvidia, AMD and Intel GPUs and several CPU types, plus Apple Silicon through the community-maintained vLLM-Metal plugin. SGLang lists Nvidia, AMD, Google TPU, Intel, Apple Silicon and other accelerators. Model and feature support differs by platform, so check the project documentation first.\n\nThe usual environment is Linux, often in Docker. vLLM does not run natively on Windows; use WSL2 there. They are local AI only when you run them on your own hardware. See [vLLM explained](/power-local-llm/vllm-explained) and [SGLang explained](/power-local-llm/sglang-explained)."
      },
      integration: {
        id: "integration",
        title: "How the Engines Fit Into a Local Setup",
        content: "An API is the doorway other programs use to talk to an engine. An \"OpenAI-compatible\" or \"Anthropic-compatible\" API means apps written for those services can be pointed at your own computer.",
        columns: [
          "Engine",
          "Typical use",
          "API",
          "Connects to",
          "Hardware note"
        ],
        rows: [
          {
            Engine: "llama.cpp",
            "Typical use": "PC or small server",
            API: "OpenAI and Anthropic compatible",
            "Connects to": "Built-in chat app, API clients",
            "Hardware note": "CPU, Nvidia, AMD, Mac and more"
          },
          {
            Engine: "Strata",
            "Typical use": "Desktop app or terminal",
            API: "OpenAI and Anthropic compatible",
            "Connects to": "Project guides for Claude Code, Codex CLI, OpenCode, OpenClaw",
            "Hardware note": "Supported GPU or Apple chip; RAM matters"
          },
          {
            Engine: "Basalt",
            "Typical use": "Local server",
            API: "OpenAI and Anthropic compatible",
            "Connects to": "Built-in web page, API clients",
            "Hardware note": "Nvidia Blackwell only"
          },
          {
            Engine: "MLX",
            "Typical use": "Library; MLX LM for chat and server",
            API: "MLX LM server, similar to OpenAI",
            "Connects to": "Python code, API clients",
            "Hardware note": "Unified memory on Apple Silicon"
          },
          {
            Engine: "Splash",
            "Typical use": "Mac app or command line",
            API: "OpenAI and Anthropic compatible",
            "Connects to": "Launch commands for coding agents; LM Studio guide",
            "Hardware note": "M3 or newer, macOS 26.4+"
          },
          {
            Engine: "oMLX",
            "Typical use": "Mac menu bar app or server",
            API: "OpenAI and Anthropic compatible",
            "Connects to": "Setup for OpenClaw, OpenCode, Codex, Copilot and others",
            "Hardware note": "macOS 15+, Apple Silicon"
          },
          {
            Engine: "vLLM",
            "Typical use": "Server or Docker",
            API: "OpenAI compatible, Anthropic Messages, gRPC",
            "Connects to": "API clients",
            "Hardware note": "Platform support varies"
          },
          {
            Engine: "SGLang",
            "Typical use": "Server or Docker",
            API: "OpenAI compatible",
            "Connects to": "API clients",
            "Hardware note": "Platform support varies"
          }
        ],
        note: "Taken from each project's documentation; we did not test these connections. \"API clients\" means any app that lets you set your own server address, which depends on that app. MLX LM's documentation says its server is not recommended for production."
      },
      gpu24: {
        id: "gpu24",
        title: "Practical Example: Choosing an Engine for a 24 GB GPU",
        content: "Suppose you have a 24 GB graphics card and want a model that does not fit on it. **VRAM** is the memory on the graphics card; **RAM** is the computer's main memory, which the card reaches much more slowly.",
        items: [
          "**Try a smaller quantization first.** Quantization stores the model with fewer bits per value. It needs less memory and can reduce quality.",
          "**Count more than the model file.** Context also uses memory, so leave headroom. A shorter context can make a model fit.",
          "**Start with llama.cpp.** By default it tries to fit settings to your card and keeps the remaining layers in RAM. For MoE models, it can keep expert weights on the CPU side.",
          "**Consider Strata** if your model is one of its supported MoE models and you have enough RAM. Its project publishes packs sized for 24 GiB cards.",
          "**Consider Basalt** only if your 24 GB card is a Blackwell chip and Basalt supports your model.",
          "**Consider vLLM or SGLang** mainly when many requests arrive at once and the model fits the GPU memory you have."
        ],
        note: "Speed and fit depend on the model, quantization, context length, hardware and settings. Test with your own setup. See [llama.cpp explained](/power-local-llm/llama-cpp-explained) for offloading."
      },
      numbers: {
        id: "numbers",
        title: "Speed Numbers From the Video and the Projects",
        content: "We did not run these tests. Models, formats and hardware differ between rows, so compare only inside one row.",
        columns: [
          "Test and source",
          "Result"
        ],
        rows: [
          {
            "Test and source": "Video: Mac Studio, first word",
            Result: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Test and source": "Video: Mac Studio, story writing",
            Result: "26 / 47 tokens per s (llama.cpp / Strata)"
          },
          {
            "Test and source": "Video: RTX Spark, 6.5k-token prompt",
            Result: "3.5 s / 2.5 s / under 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Test and source": "Splash maker, quoted in video",
            Result: "16 / 27 / 74 tokens per s (llama.cpp / MTP / Splash)"
          },
          {
            "Test and source": "oMLX release 0.8.2, 245K cached",
            Result: "First word 16.4 s to 2.9 s"
          }
        ],
        note: "The RTX Spark runs used different model formats. The oMLX figure comes from the [project release notes](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      method: {
        id: "method",
        title: "How to Compare Engines Fairly",
        content: "Two speeds matter. **Prefill** is how fast the engine reads your prompt, which decides how long you wait for the first word. **Generation** is how fast it writes the answer. An engine can be strong at one and average at the other. A fair comparison keeps these the same:",
        items: [
          "The same model and model revision",
          "The same quantization and file precision",
          "The same hardware, power settings and software versions",
          "The same context length and prompt",
          "The same batch size and number of parallel requests",
          "The same generation settings, such as temperature and output length",
          "The same measurement method, including whether caches were cold or warm"
        ],
        note: "The figures above come from the video's creator, the Splash maker and the oMLX release notes. None is an independent benchmark, and PromptQuorum has not tested these engines itself."
      },
      which: {
        id: "which",
        title: "Which Engine Should You Use?",
        columns: [
          "Your situation",
          "Start with"
        ],
        rows: [
          {
            "Your situation": "Broad hardware support, first model",
            "Start with": "llama.cpp"
          },
          {
            "Your situation": "Apple Silicon Mac, model fits in memory",
            "Start with": "MLX, or llama.cpp with GGUF"
          },
          {
            "Your situation": "Mac as inference server for agents",
            "Start with": "oMLX"
          },
          {
            "Your situation": "Nvidia Blackwell, such as RTX 50 or DGX Spark",
            "Start with": "Basalt"
          },
          {
            "Your situation": "Many users or high throughput",
            "Start with": "vLLM or SGLang"
          },
          {
            "Your situation": "Large MoE model, GPU memory too small",
            "Start with": "Strata (llama.cpp is the simpler first try)"
          },
          {
            "Your situation": "Mac M3+, writing too slow",
            "Start with": "Splash (speculative decoding)"
          }
        ],
        note: "You can install more than one engine on the same computer. Keep the simple default until you hit a real limit."
      },
      related: {
        id: "related",
        title: "Related Local AI Guides and Reviews",
        items: [
          "[Basalt Review: Local AI Engine for Nvidia Blackwell](/power-local-llm/basalt-review)",
          "[Splash Review: Fast Local AI Engine for Apple Silicon](/power-local-llm/splash-review)",
          "[llama.cpp vs Ollama vs vLLM](/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[How much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm)",
          "[LLM quantization in plain terms](/local-llms/llm-quantization-explained)",
          "[Running 70B models on 24 GB of VRAM](/local-llms/run-70b-models-24gb-vram)",
          "[Apple Silicon guide for local LLMs](/local-llms/apple-silicon-local-llm-guide-2026)",
          "[MLX LM on the Mac](/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Ollama or LM Studio an engine?",
            a: "They are mainly apps around engines. According to Ollama, it also uses [Apple MLX on Apple Silicon](https://ollama.com/blog/mlx) as well as llama.cpp."
          },
          {
            q: "Can a faster engine replace a hardware upgrade?",
            a: "Sometimes. It can cut waiting time with the same model, but it does not add memory."
          },
          {
            q: "Do I have to download my models again when I switch?",
            a: "It depends on the format. llama.cpp uses GGUF, while MLX and Basalt need their own converted versions."
          },
          {
            q: "What is the best local AI inference engine?",
            a: "There is no single winner. Test with your own model and your own typical prompts."
          },
          {
            q: "llama.cpp vs MLX: which should I use on a Mac?",
            a: "Use llama.cpp if you already have GGUF files or also work on Windows or Linux. Try MLX LM if you only use Apple Silicon and your model has an MLX version."
          },
          {
            q: "vLLM vs SGLang: what is the difference?",
            a: "Both serve many requests at once. Which is faster depends on the model, hardware and workload, so check which one documents your model and platform, then test both."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Video: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-de.webp",
    title: "Lokale KI-Engines 2026: llama.cpp, MLX, vLLM und mehr",
    seoTitle: "Lokale KI-Engines 2026: llama.cpp, MLX, vLLM und mehr",
    metaDescription: "Inferenz-Engines für lokale KI im Vergleich: llama.cpp vs. MLX, vLLM vs. SGLang, Strata, Basalt, Splash und oMLX nach Hardware, Modell und Einsatz.",
    intro: "Eine Engine für lokale KI ist das Programm, das das Modell lädt und die Antwort berechnet. Diese Seite vergleicht acht Inferenz-Engines für lokale KI und lokale LLMs, erklärt ihre Unterschiede und wann sich ein Wechsel lohnt. Anlass war ein Video von Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "14 Min. Lesezeit",
    leadAnswerBlock: "**Beginnen Sie auf fast jedem Rechner mit llama.cpp oder auf einem Mac mit Apple Silicon mit MLX. Wechseln Sie erst, wenn Sie an eine konkrete Grenze stoßen: Das Modell passt nicht, die Antworten sind zu langsam oder mehrere Agenten warten in der Schlange.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Zusammenfassung",
        anchor: "#tldr"
      },
      {
        label: "Das Video ansehen",
        anchor: "#video"
      },
      {
        label: "Warum es mehr als eine Engine gibt",
        anchor: "#why"
      },
      {
        label: "Fünf Arten von Engine-Aufgaben",
        anchor: "#types"
      },
      {
        label: "Die acht Engines im Überblick",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: der sichere Standard",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: wenn das Modell nicht passt",
        anchor: "#strata"
      },
      {
        label: "Basalt: gebaut für Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: die native Basis auf dem Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: schneller schreiben durch Vorausraten",
        anchor: "#splash"
      },
      {
        label: "oMLX: für Agenten im Dauerbetrieb",
        anchor: "#omlx"
      },
      {
        label: "vLLM und SGLang: Serving-Engines für hohen Durchsatz",
        anchor: "#servers"
      },
      {
        label: "So passen die Engines in ein lokales Setup",
        anchor: "#integration"
      },
      {
        label: "Praxisbeispiel: Engine-Wahl bei einer 24-GB-GPU",
        anchor: "#gpu24"
      },
      {
        label: "Messwerte aus dem Video und von den Projekten",
        anchor: "#numbers"
      },
      {
        label: "So vergleicht man Engines fair",
        anchor: "#method"
      },
      {
        label: "Welche Engine sollten Sie nutzen?",
        anchor: "#which"
      },
      {
        label: "Passende Ratgeber und Tests zu lokaler KI",
        anchor: "#related"
      },
      {
        label: "Häufige Fragen",
        anchor: "#faq"
      },
      {
        label: "Quellen",
        anchor: "#sources"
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
            text: "Jede Engine für lokale KI löst eine andere Grenze: Hardware-Abdeckung, Speichergröße, ein bestimmter Chip, Schreibtempo oder viele Anfragen gleichzeitig."
          },
          {
            type: "plain-terms",
            text: "Die Chat-App ist das Armaturenbrett. Die Engine darunter erledigt die Arbeit und lässt sich oft ohne neue Hardware austauschen."
          }
        ],
        items: [
          "**Standard:** llama.cpp führt GGUF-Dateien unter Windows, Linux und macOS aus, mit oder ohne Grafikkarte.",
          "**Modell zu groß für die Grafikkarte:** Strata verteilt unterstützte Mixture-of-Experts-Modelle auf Grafikkarte und Arbeitsspeicher.",
          "**Nvidia Blackwell:** Basalt ist nur für diese Chips gebaut.",
          "**Apple Silicon:** MLX ist die native Basis; Splash zielt auf Schreibtempo, oMLX auf Agenten.",
          "**Viele Anfragen:** vLLM und SGLang sind Serving-Engines für hohen Durchsatz. Nvidia-GPUs sind das Hauptbeispiel, andere Hardware wird aber auch unterstützt."
        ]
      },
      video: {
        id: "video",
        title: "Das Video ansehen",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) von Bart Explains Local AI (14 Minuten, Englisch) zeigt sechs Engines auf echten Geräten, dazu vLLM und SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Warum es mehr als eine Engine gibt",
        content: "Rechner bewegen Modelldaten auf unterschiedliche Weise. Nvidia-Karten nutzen CUDA, AMD-Karten einen eigenen Software-Stack, Apple Silicon teilt sich einen Speicher zwischen CPU und GPU, und ein Laptop ohne Grafikkarte rechnet mit CPU und RAM. Wer für eines davon optimiert, gibt bei den anderen etwas auf.\n\nApps wie LM Studio und Ollama sind vor allem die Oberfläche. Manche Engines lassen sich dort einbinden, andere kommen als eigene App oder lokaler Server."
      },
      types: {
        id: "types",
        title: "Fünf Arten von Engine-Aufgaben",
        content: "Die acht Projekte lösen nicht alle dasselbe Problem. Es hilft, fünf Aufgaben zu trennen. Eine **Inferenz-Laufzeit** ist der Kern, der das Modell ausführt. llama.cpp soll auf fast jedem Rechner laufen; vLLM soll viele Nutzer mit hohem Durchsatz bedienen. Sie überschneiden sich, ersetzen einander aber nicht ohne Weiteres: Modellformate, Einrichtungsaufwand und Zielhardware unterscheiden sich.",
        columns: [
          "Aufgabe",
          "Bedeutung",
          "Beispiele"
        ],
        rows: [
          {
            Aufgabe: "Allgemeine Laufzeit",
            Bedeutung: "Führt viele Modelle auf vielen Rechnern aus",
            Beispiele: "llama.cpp, MLX LM"
          },
          {
            Aufgabe: "Hardwarespezifische Engine",
            Bedeutung: "Auf eine Chipfamilie abgestimmt",
            Beispiele: "Basalt, Splash, MLX"
          },
          {
            Aufgabe: "Speicherverwaltung",
            Bedeutung: "Modelle größer als der Grafikspeicher",
            Beispiele: "Strata, llama.cpp-Offloading, Basalt"
          },
          {
            Aufgabe: "Speculative Decoding",
            Bedeutung: "Ein kleines Modell rät, das große prüft",
            Beispiele: "Splash, Basalt, llama.cpp, vLLM"
          },
          {
            Aufgabe: "Serving und Scheduling",
            Bedeutung: "Reiht viele Anfragen ein und bündelt sie",
            Beispiele: "vLLM, SGLang, oMLX"
          }
        ],
        note: "Eine Engine kann mehrere dieser Aufgaben übernehmen. Die Tabelle nennt klare Beispiele, nicht jede Funktion."
      },
      overview: {
        id: "overview",
        title: "Die acht Engines im Überblick",
        columns: [
          "Engine",
          "Läuft auf",
          "Löst"
        ],
        rows: [
          {
            Engine: "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Läuft auf": "Windows, Linux, macOS",
            "Löst": "Läuft fast überall"
          },
          {
            Engine: "[Strata](/de/power-local-llm/strata-review)",
            "Läuft auf": "Windows, Linux, macOS",
            "Löst": "Großes MoE-Modell, kleine GPU"
          },
          {
            Engine: "[Basalt](/de/power-local-llm/basalt-review)",
            "Läuft auf": "Nur Nvidia Blackwell",
            "Löst": "Tempo auf Blackwell"
          },
          {
            Engine: "[MLX / MLX LM](/de/power-local-llm/mlx-lm-explained)",
            "Läuft auf": "Apple Silicon",
            "Löst": "Native Mac-Leistung"
          },
          {
            Engine: "[Splash](/de/power-local-llm/splash-review)",
            "Läuft auf": "Mac ab M3",
            "Löst": "Schnelleres Schreiben"
          },
          {
            Engine: "[oMLX](/de/power-local-llm/omlx-review)",
            "Läuft auf": "Apple Silicon, macOS 15+",
            "Löst": "Agenten und Wiederholungen"
          },
          {
            Engine: "[vLLM](/de/power-local-llm/vllm-explained)",
            "Läuft auf": "Linux (Nvidia, AMD, Intel, CPU); Mac per Plugin",
            "Löst": "Viele Anfragen zugleich"
          },
          {
            Engine: "[SGLang](/de/power-local-llm/sglang-explained)",
            "Läuft auf": "Nvidia, AMD, Intel, Apple u. a.",
            "Löst": "Viele Anfragen zugleich"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: der sichere Standard",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) ist kostenlos, quelloffen und führt GGUF-Modelldateien aus. Auf Nvidia nutzt es CUDA, auf AMD die AMD-Backends, auf dem Mac Metal und ohne Grafikkarte die CPU.\n\nPasst ein Modell nicht in den Grafikspeicher, bleibt ein Teil auf der Karte und der Rest im Arbeitsspeicher. Die Antworten werden langsamer, aber das Modell lädt. Mehr unter [llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained). Der eingebaute Server bietet OpenAI- und Anthropic-kompatible APIs und kann mehrere Anfragen parallel bearbeiten."
      },
      strata: {
        id: "strata",
        title: "Strata: wenn das Modell nicht passt",
        content: "Ein Mixture-of-Experts-Modell (MoE) ist in viele kleine Spezialblöcke aufgeteilt, und jedes Wort braucht nur wenige davon. [Strata](https://github.com/Niko1221/Strata) nutzt das: Die Grafikkarte behält die meistgenutzten Experten, der Arbeitsspeicher hält alle, und der Prozessor berechnet den Rest. Auf der SSD liegt eine Nachschlagetabelle. Reicht der Arbeitsspeicher nicht, liest ein Sparmodus Experten von der SSD, was laut Projekt deutlich langsamer ist. Die SSD wird dabei nicht zu RAM.\n\nLaut Video antwortete ein Modell mit 125 Milliarden Parametern auf einem Mac mini mit 16 GB, in einem früheren Test desselben Kanals. Strata läuft mit den vom Projekt genannten MoE-Modellen und bietet Installer für Windows, Linux und macOS. Siehe unseren [Strata-Test](/de/power-local-llm/strata-review).",
        note: "Das Video warnt: Manche Tempo-Einstellungen können Experten überspringen und die Antworten verschlechtern. Prüfen Sie vor einem Geschwindigkeits-Screenshot, ob die Einstellung verlustfrei ist."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: gebaut für Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) ist eine quelloffene Engine für Nvidia-Blackwell-GPUs unter Linux und Windows, auch für DGX Spark und RTX Spark. Sie benötigt CUDA 13. Sie führt eigene Modellpakete aus, etwa im Format NVFP4, und kann Experten-Gewichte im Arbeitsspeicher ablegen, der viel schneller erreichbar ist als eine SSD.\n\nFür ältere RTX- oder AMD-Karten ist sie nicht gedacht. Ein anderes Mac-Projekt trägt denselben Namen. Sie unterstützt eine festgelegte Liste von Modellen und stellt OpenAI- und Anthropic-kompatible APIs bereit. Mehr in unserem [Basalt-Test](/de/power-local-llm/basalt-review)."
      },
      mlx: {
        id: "mlx",
        title: "MLX: die native Basis auf dem Mac",
        content: "Bei Apple Silicon teilen sich CPU und GPU einen Speicher, es wird also nichts hin- und herkopiert. Apple hat [MLX](https://github.com/ml-explore/mlx) für diese Bauweise entwickelt, [MLX LM](https://github.com/ml-explore/mlx-lm) führt damit Sprachmodelle aus.\n\nEine MLX-Version eines Modells ist eine konvertierte Datei, keine umbenannte GGUF. Läuft Ihre GGUF gut in llama.cpp, müssen Sie nichts neu laden. Siehe [MLX vs. Ollama vs. llama.cpp](/de/local-llms/mlx-vs-ollama-vs-llama-cpp-mac). MLX selbst ist eine allgemeine Array-Bibliothek, die sich auch unter Linux installieren lässt; MLX LM ist für Apple Silicon gemacht."
      },
      splash: {
        id: "splash",
        title: "Splash: schneller schreiben durch Vorausraten",
        content: "Normale Engines erzeugen ein Token nach dem anderen. Beim **Speculative Decoding** rät ein kleines Entwurfsmodell die nächsten Tokens, und das große Modell prüft sie in einem Durchgang. Falsche Vorschläge werden verworfen, die Prüfung schützt also die Qualität.\n\n[Splash](https://github.com/incoai/splash) kombiniert ein Zielmodell mit einem DFlash-2-Entwurfsmodell. Nötig sind ein Apple M3 oder neuer und macOS 26.4 oder neuer. Verwandt ist Multi-Token Prediction (MTP): Sie ist ins Modell selbst hineintrainiert und auch außerhalb des Macs verfügbar, etwa in llama.cpp. Sie unterstützt eine festgelegte Liste von Modellfamilien, bietet OpenAI- und Anthropic-kompatible APIs und bündelt auch gleichzeitige Anfragen. Mehr in unserem [Splash-Test](/de/power-local-llm/splash-review).",
        note: "Raten hilft nicht bei jeder Eingabe. Im Video wurde die Antwort zu einem langen Dokument schneller, eine kreative Kurzgeschichte aber etwas langsamer."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: für Agenten im Dauerbetrieb",
        content: "Rufen drei Coding-Agenten denselben Rechner auf, lässt eine Engine, die nur eine Anfrage gleichzeitig bearbeitet, sie warten. **Continuous Batching** startet eine neue Anfrage, sobald Platz ist. Ein einzelner Chat wird dadurch nicht schneller.\n\n[oMLX](https://github.com/jundot/omlx) bringt das für MLX-Modelle auf den Mac und hält bereits verarbeiteten Kontext (den **KV-Cache**) im RAM und auf der SSD, damit Agenten denselben Projekt-Prompt nicht neu lesen. Der SSD-Cache enthält verarbeiteten Kontext, keine Modellgewichte. Auch llama.cpp und Splash können Anfragen bündeln. Mehr in unserem [oMLX-Test](/de/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM und SGLang: Serving-Engines für hohen Durchsatz",
        content: "[vLLM](https://github.com/vllm-project/vllm) und [SGLang](https://github.com/sgl-project/sglang) sind quelloffene Serving-Engines, die viele Anfragen gleichzeitig beantworten und die Hardware auslasten sollen. Typisch sind ein gemeinsamer Team-Rechner, eine interne API oder intensive Agentennutzung. Für eine einzelne Person lohnt sich der Mehraufwand selten.\n\nNvidia-GPUs sind das übliche Beispiel, doch keines der Projekte läuft nur auf Nvidia. vLLM nennt GPUs von Nvidia, AMD und Intel sowie mehrere CPU-Typen, dazu Apple Silicon über das von der Community gepflegte Plugin vLLM-Metal. SGLang nennt Nvidia, AMD, Google TPU, Intel, Apple Silicon und weitere Beschleuniger. Welche Modelle und Funktionen laufen, hängt von der Plattform ab, prüfen Sie daher zuerst die Dokumentation.\n\nÜblich ist Linux, oft mit Docker. vLLM läuft nicht nativ unter Windows; dort braucht es WSL2. Lokale KI sind sie nur, wenn Sie sie auf eigener Hardware betreiben. Siehe [vLLM erklärt](/de/power-local-llm/vllm-explained) und [SGLang erklärt](/de/power-local-llm/sglang-explained)."
      },
      integration: {
        id: "integration",
        title: "So passen die Engines in ein lokales Setup",
        content: "Eine API ist die Tür, über die andere Programme mit einer Engine sprechen. \"OpenAI-kompatibel\" oder \"Anthropic-kompatibel\" heißt: Apps für diese Dienste lassen sich auf Ihren eigenen Rechner richten.",
        columns: [
          "Engine",
          "Typischer Einsatz",
          "API",
          "Verbindet sich mit",
          "Hardware-Hinweis"
        ],
        rows: [
          {
            Engine: "llama.cpp",
            "Typischer Einsatz": "PC oder kleiner Server",
            API: "OpenAI- und Anthropic-kompatibel",
            "Verbindet sich mit": "Eingebaute Chat-App, API-Clients",
            "Hardware-Hinweis": "CPU, Nvidia, AMD, Mac u. a."
          },
          {
            Engine: "Strata",
            "Typischer Einsatz": "Desktop-App oder Terminal",
            API: "OpenAI- und Anthropic-kompatibel",
            "Verbindet sich mit": "Projektanleitungen für Claude Code, Codex CLI, OpenCode, OpenClaw",
            "Hardware-Hinweis": "Unterstützte GPU oder Apple-Chip; RAM zählt"
          },
          {
            Engine: "Basalt",
            "Typischer Einsatz": "Lokaler Server",
            API: "OpenAI- und Anthropic-kompatibel",
            "Verbindet sich mit": "Eingebaute Webseite, API-Clients",
            "Hardware-Hinweis": "Nur Nvidia Blackwell"
          },
          {
            Engine: "MLX",
            "Typischer Einsatz": "Bibliothek; MLX LM für Chat und Server",
            API: "MLX-LM-Server, ähnlich OpenAI",
            "Verbindet sich mit": "Python-Code, API-Clients",
            "Hardware-Hinweis": "Gemeinsamer Speicher bei Apple Silicon"
          },
          {
            Engine: "Splash",
            "Typischer Einsatz": "Mac-App oder Kommandozeile",
            API: "OpenAI- und Anthropic-kompatibel",
            "Verbindet sich mit": "Startbefehle für Coding-Agenten; LM-Studio-Anleitung",
            "Hardware-Hinweis": "Ab M3, macOS 26.4+"
          },
          {
            Engine: "oMLX",
            "Typischer Einsatz": "Menüleisten-App oder Server",
            API: "OpenAI- und Anthropic-kompatibel",
            "Verbindet sich mit": "Einrichtung für OpenClaw, OpenCode, Codex, Copilot u. a.",
            "Hardware-Hinweis": "macOS 15+, Apple Silicon"
          },
          {
            Engine: "vLLM",
            "Typischer Einsatz": "Server oder Docker",
            API: "OpenAI-kompatibel, Anthropic Messages, gRPC",
            "Verbindet sich mit": "API-Clients",
            "Hardware-Hinweis": "Je nach Plattform"
          },
          {
            Engine: "SGLang",
            "Typischer Einsatz": "Server oder Docker",
            API: "OpenAI-kompatibel",
            "Verbindet sich mit": "API-Clients",
            "Hardware-Hinweis": "Je nach Plattform"
          }
        ],
        note: "Aus der Dokumentation der Projekte übernommen; wir haben diese Verbindungen nicht getestet. \"API-Clients\" meint Apps, in denen sich eine eigene Serveradresse eintragen lässt, was von der jeweiligen App abhängt. Laut Dokumentation ist der MLX-LM-Server nicht für den Produktivbetrieb empfohlen."
      },
      gpu24: {
        id: "gpu24",
        title: "Praxisbeispiel: Engine-Wahl bei einer 24-GB-GPU",
        content: "Angenommen, Sie haben eine Grafikkarte mit 24 GB und möchten ein Modell, das nicht darauf passt. **VRAM** ist der Speicher der Grafikkarte; **RAM** ist der Arbeitsspeicher des Rechners, den die Karte viel langsamer erreicht.",
        items: [
          "**Zuerst eine kleinere Quantisierung probieren.** Quantisierung speichert das Modell mit weniger Bits pro Wert. Sie spart Speicher und kann die Qualität senken.",
          "**Mehr als die Modelldatei einrechnen.** Auch der Kontext belegt Speicher, lassen Sie also Reserve. Mit kürzerem Kontext kann ein Modell passen.",
          "**Mit llama.cpp beginnen.** Standardmäßig versucht es, die Einstellungen an Ihre Karte anzupassen, und hält die übrigen Schichten im RAM. Bei MoE-Modellen kann es Experten-Gewichte auf der CPU-Seite halten.",
          "**Strata erwägen**, wenn Ihr Modell zu den unterstützten MoE-Modellen gehört und genug RAM da ist. Das Projekt veröffentlicht Pakete für 24-GiB-Karten.",
          "**Basalt erwägen** nur, wenn Ihre 24-GB-Karte ein Blackwell-Chip ist und Basalt Ihr Modell unterstützt.",
          "**vLLM oder SGLang erwägen** vor allem, wenn viele Anfragen gleichzeitig eintreffen und das Modell in den vorhandenen Grafikspeicher passt."
        ],
        note: "Tempo und Passgenauigkeit hängen von Modell, Quantisierung, Kontextlänge, Hardware und Einstellungen ab. Testen Sie mit Ihrem Setup. Zum Offloading siehe [llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Messwerte aus dem Video und von den Projekten",
        content: "Wir haben diese Tests nicht selbst durchgeführt. Modelle, Formate und Hardware unterscheiden sich je Zeile, vergleichen Sie also nur innerhalb einer Zeile.",
        columns: [
          "Test und Quelle",
          "Ergebnis"
        ],
        rows: [
          {
            "Test und Quelle": "Video: Mac Studio, erstes Wort",
            Ergebnis: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Test und Quelle": "Video: Mac Studio, Geschichte",
            Ergebnis: "26 / 47 Tokens pro s (llama.cpp / Strata)"
          },
          {
            "Test und Quelle": "Video: RTX Spark, 6,5k-Token-Prompt",
            Ergebnis: "3,5 s / 2,5 s / unter 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Test und Quelle": "Splash-Anbieter, im Video zitiert",
            Ergebnis: "16 / 27 / 74 Tokens pro s (llama.cpp / MTP / Splash)"
          },
          {
            "Test und Quelle": "oMLX-Release 0.8.2, 245K im Cache",
            Ergebnis: "Erstes Wort: 16,4 s auf 2,9 s"
          }
        ],
        note: "Die RTX-Spark-Läufe nutzten unterschiedliche Modellformate. Der oMLX-Wert stammt aus den [Release-Notizen des Projekts](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      method: {
        id: "method",
        title: "So vergleicht man Engines fair",
        content: "Zwei Geschwindigkeiten zählen. **Prefill** ist das Lesetempo für Ihren Prompt und bestimmt, wie lange Sie auf das erste Wort warten. **Generierung** ist das Tempo, mit dem die Antwort entsteht. Eine Engine kann bei einem stark und beim anderen durchschnittlich sein. Ein fairer Vergleich hält Folgendes gleich:",
        items: [
          "Dasselbe Modell in derselben Revision",
          "Dieselbe Quantisierung und Dateigenauigkeit",
          "Dieselbe Hardware, Energieeinstellungen und Softwareversionen",
          "Dieselbe Kontextlänge und derselbe Prompt",
          "Dieselbe Batchgröße und Zahl paralleler Anfragen",
          "Dieselben Generierungseinstellungen wie Temperatur und Ausgabelänge",
          "Dieselbe Messmethode, auch ob Caches kalt oder warm waren"
        ],
        note: "Die Werte oben stammen vom Videoautor, vom Splash-Anbieter und aus den oMLX-Release-Notizen. Keiner ist ein unabhängiger Benchmark, und PromptQuorum hat diese Engines nicht selbst getestet."
      },
      which: {
        id: "which",
        title: "Welche Engine sollten Sie nutzen?",
        columns: [
          "Ihre Situation",
          "Beginnen Sie mit"
        ],
        rows: [
          {
            "Ihre Situation": "Breite Hardware-Unterstützung, erstes Modell",
            "Beginnen Sie mit": "llama.cpp"
          },
          {
            "Ihre Situation": "Mac mit Apple Silicon, Modell passt",
            "Beginnen Sie mit": "MLX oder llama.cpp mit GGUF"
          },
          {
            "Ihre Situation": "Mac als Inferenz-Server für Agenten",
            "Beginnen Sie mit": "oMLX"
          },
          {
            "Ihre Situation": "Nvidia Blackwell, etwa RTX 50 oder DGX Spark",
            "Beginnen Sie mit": "Basalt"
          },
          {
            "Ihre Situation": "Viele Nutzer oder hoher Durchsatz",
            "Beginnen Sie mit": "vLLM oder SGLang"
          },
          {
            "Ihre Situation": "Großes MoE-Modell, Grafikspeicher zu klein",
            "Beginnen Sie mit": "Strata (llama.cpp ist der einfachere erste Versuch)"
          },
          {
            "Ihre Situation": "Mac ab M3, Schreiben zu langsam",
            "Beginnen Sie mit": "Splash (Speculative Decoding)"
          }
        ],
        note: "Sie können mehrere Engines auf demselben Rechner installieren. Bleiben Sie beim einfachen Standard, bis Sie an eine echte Grenze stoßen."
      },
      related: {
        id: "related",
        title: "Passende Ratgeber und Tests zu lokaler KI",
        items: [
          "[Basalt im Test: Lokale KI-Engine für Nvidia Blackwell](/de/power-local-llm/basalt-review)",
          "[Splash im Test: Schnelle lokale KI auf Apple Silicon](/de/power-local-llm/splash-review)",
          "[llama.cpp vs. Ollama vs. vLLM](/de/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm)",
          "[LLM-Quantisierung verständlich erklärt](/de/local-llms/llm-quantization-explained)",
          "[70B-Modelle mit 24 GB VRAM betreiben](/de/local-llms/run-70b-models-24gb-vram)",
          "[Apple-Silicon-Ratgeber für lokale LLMs](/de/local-llms/apple-silicon-local-llm-guide-2026)",
          "[MLX LM auf dem Mac](/de/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Sind Ollama oder LM Studio Engines?",
            a: "Sie sind vor allem Apps rund um Engines. Laut Ollama nutzt es auf [Apple Silicon auch Apple MLX](https://ollama.com/blog/mlx) neben llama.cpp."
          },
          {
            q: "Ersetzt eine schnellere Engine ein Hardware-Upgrade?",
            a: "Manchmal. Sie kann die Wartezeit mit demselben Modell senken, schafft aber keinen zusätzlichen Speicher."
          },
          {
            q: "Muss ich Modelle beim Wechsel neu herunterladen?",
            a: "Das hängt vom Format ab. llama.cpp nutzt GGUF, MLX und Basalt brauchen eigene konvertierte Versionen."
          },
          {
            q: "Was ist die beste Inferenz-Engine für lokale KI?",
            a: "Es gibt keinen Gesamtsieger. Testen Sie mit Ihrem Modell und Ihren typischen Eingaben."
          },
          {
            q: "llama.cpp oder MLX: Was nehme ich auf dem Mac?",
            a: "Nehmen Sie llama.cpp, wenn Sie schon GGUF-Dateien haben oder auch unter Windows oder Linux arbeiten. Probieren Sie MLX LM, wenn Sie nur Apple Silicon nutzen und es Ihr Modell in einer MLX-Version gibt."
          },
          {
            q: "vLLM oder SGLang: Was ist der Unterschied?",
            a: "Beide bedienen viele Anfragen gleichzeitig. Welches schneller ist, hängt von Modell, Hardware und Last ab. Prüfen Sie, welches Ihr Modell und Ihre Plattform dokumentiert, und testen Sie dann beide."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Video: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-es.webp",
    title: "Motores de IA local 2026: llama.cpp, MLX, vLLM y más",
    seoTitle: "Motores de IA local 2026: llama.cpp, MLX, vLLM y más",
    metaDescription: "Motores de inferencia de IA local comparados: llama.cpp vs MLX, vLLM vs SGLang, Strata, Basalt, Splash y oMLX según hardware, modelo y tipo de uso.",
    intro: "Un motor de IA local es el programa que carga el modelo y calcula la respuesta. Esta página compara ocho motores de inferencia de IA local para ejecutar LLM en local, explica sus diferencias y cuándo conviene cambiar. Surgió a raíz de un vídeo de Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "14 min de lectura",
    leadAnswerBlock: "**Empieza con llama.cpp en casi cualquier equipo, o con MLX en un Mac con Apple Silicon. Cambia solo cuando choques con un límite concreto: el modelo no cabe, las respuestas son lentas o varios agentes hacen cola.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Puntos clave",
        anchor: "#tldr"
      },
      {
        label: "Mira el video",
        anchor: "#video"
      },
      {
        label: "Por qué existe más de un motor",
        anchor: "#why"
      },
      {
        label: "Cinco tipos de trabajo de un motor",
        anchor: "#types"
      },
      {
        label: "Los ocho motores de un vistazo",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: la opción segura",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: cuando el modelo no cabe",
        anchor: "#strata"
      },
      {
        label: "Basalt: hecho para Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: la base nativa en Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: escribir más rápido anticipando",
        anchor: "#splash"
      },
      {
        label: "oMLX: para agentes todo el día",
        anchor: "#omlx"
      },
      {
        label: "vLLM y SGLang: motores de servicio de alto rendimiento",
        anchor: "#servers"
      },
      {
        label: "Cómo encajan los motores en una instalación local",
        anchor: "#integration"
      },
      {
        label: "Ejemplo práctico: elegir motor para una GPU de 24 GB",
        anchor: "#gpu24"
      },
      {
        label: "Cifras de velocidad del video y de los proyectos",
        anchor: "#numbers"
      },
      {
        label: "Cómo comparar motores de forma justa",
        anchor: "#method"
      },
      {
        label: "¿Qué motor deberías usar?",
        anchor: "#which"
      },
      {
        label: "Guías y reseñas de IA local relacionadas",
        anchor: "#related"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "#faq"
      },
      {
        label: "Fuentes",
        anchor: "#sources"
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
            text: "Cada motor de IA local resuelve un límite distinto: compatibilidad de hardware, tamaño de memoria, un chip concreto, velocidad de escritura o muchas peticiones a la vez."
          },
          {
            type: "plain-terms",
            text: "La app de chat es el panel de control. El motor que hay debajo hace el trabajo y a menudo puedes cambiarlo sin comprar hardware."
          }
        ],
        items: [
          "**Por defecto:** llama.cpp ejecuta archivos GGUF en Windows, Linux y Mac, con o sin tarjeta gráfica.",
          "**Modelo demasiado grande para la tarjeta gráfica:** Strata reparte modelos mixture-of-experts compatibles entre la tarjeta gráfica y la RAM.",
          "**Nvidia Blackwell:** Basalt está creado solo para estos chips.",
          "**Apple Silicon:** MLX es la base nativa; Splash busca velocidad de escritura y oMLX agentes.",
          "**Muchas peticiones:** vLLM y SGLang son motores de servicio de alto rendimiento. Las GPU Nvidia son el ejemplo principal, pero también admiten otro hardware."
        ]
      },
      video: {
        id: "video",
        title: "Mira el video",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) de Bart Explains Local AI (14 minutos, en inglés) recorre seis motores en equipos reales, además de vLLM y SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Por qué existe más de un motor",
        content: "Los equipos mueven los datos del modelo de formas distintas. Las tarjetas Nvidia usan CUDA, las AMD su propia pila, Apple Silicon comparte una sola memoria entre CPU y GPU, y un portátil sin gráfica usa CPU y RAM. Optimizar para uno implica ceder en los demás.\n\nApps como LM Studio y Ollama son sobre todo la interfaz. Algunos motores se integran en ellas; otros vienen como app propia o servidor local."
      },
      types: {
        id: "types",
        title: "Cinco tipos de trabajo de un motor",
        content: "Los ocho proyectos no resuelven el mismo problema. Ayuda separar cinco tareas. Un **entorno de inferencia** es el núcleo que ejecuta el modelo. llama.cpp busca funcionar en casi cualquier equipo; vLLM busca atender a muchos usuarios con alto rendimiento. Se solapan, pero no son intercambiables sin más: difieren los formatos de modelo, la configuración y el hardware previsto.",
        columns: [
          "Tarea",
          "Qué significa",
          "Ejemplos"
        ],
        rows: [
          {
            Tarea: "Entorno de uso general",
            "Qué significa": "Ejecuta muchos modelos en muchos equipos",
            Ejemplos: "llama.cpp, MLX LM"
          },
          {
            Tarea: "Motor para un hardware concreto",
            "Qué significa": "Ajustado a una familia de chips",
            Ejemplos: "Basalt, Splash, MLX"
          },
          {
            Tarea: "Gestión de memoria",
            "Qué significa": "Modelos más grandes que la memoria gráfica",
            Ejemplos: "Strata, descarga en llama.cpp, Basalt"
          },
          {
            Tarea: "Decodificación especulativa",
            "Qué significa": "Un modelo pequeño propone y el grande comprueba",
            Ejemplos: "Splash, Basalt, llama.cpp, vLLM"
          },
          {
            Tarea: "Servicio y planificación",
            "Qué significa": "Pone en cola y agrupa muchas peticiones",
            Ejemplos: "vLLM, SGLang, oMLX"
          }
        ],
        note: "Un motor puede hacer varias de estas tareas. La tabla muestra ejemplos claros, no todas las funciones."
      },
      overview: {
        id: "overview",
        title: "Los ocho motores de un vistazo",
        columns: [
          "Motor",
          "Funciona en",
          "Resuelve"
        ],
        rows: [
          {
            Motor: "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Funciona en": "Windows, Linux, Mac",
            Resuelve: "Funciona casi en todas partes"
          },
          {
            Motor: "[Strata](/es/power-local-llm/strata-review)",
            "Funciona en": "Windows, Linux, Mac",
            Resuelve: "Modelo MoE grande, GPU pequeña"
          },
          {
            Motor: "[Basalt](/es/power-local-llm/basalt-review)",
            "Funciona en": "Solo Nvidia Blackwell",
            Resuelve: "Velocidad en Blackwell"
          },
          {
            Motor: "[MLX / MLX LM](/es/power-local-llm/mlx-lm-explained)",
            "Funciona en": "Apple Silicon",
            Resuelve: "Rendimiento nativo en Mac"
          },
          {
            Motor: "[Splash](/es/power-local-llm/splash-review)",
            "Funciona en": "Mac M3 o posterior",
            Resuelve: "Escritura más rápida"
          },
          {
            Motor: "[oMLX](/es/power-local-llm/omlx-review)",
            "Funciona en": "Apple Silicon, macOS 15+",
            Resuelve: "Agentes y contexto repetido"
          },
          {
            Motor: "[vLLM](/es/power-local-llm/vllm-explained)",
            "Funciona en": "Linux (Nvidia, AMD, Intel, CPU); Mac con plugin",
            Resuelve: "Muchas peticiones a la vez"
          },
          {
            Motor: "[SGLang](/es/power-local-llm/sglang-explained)",
            "Funciona en": "Nvidia, AMD, Intel, Apple y más",
            Resuelve: "Muchas peticiones a la vez"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: la opción segura",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) es gratis, de código abierto y ejecuta modelos GGUF. Usa CUDA en Nvidia, sus backends de AMD en AMD, Metal en Mac y la CPU si no hay tarjeta gráfica.\n\nSi un modelo no cabe en la memoria gráfica, deja una parte en la tarjeta y el resto en la RAM. Las respuestas son más lentas, pero el modelo carga. Más en [llama.cpp explicado](/es/power-local-llm/llama-cpp-explained). Su servidor integrado ofrece API compatibles con OpenAI y Anthropic y puede atender varias peticiones en paralelo."
      },
      strata: {
        id: "strata",
        title: "Strata: cuando el modelo no cabe",
        content: "Un modelo mixture-of-experts (MoE) se divide en muchos pequeños bloques especializados, y cada palabra solo necesita unos pocos. [Strata](https://github.com/Niko1221/Strata) lo aprovecha: la tarjeta gráfica guarda los expertos más usados, la RAM los guarda todos y el procesador calcula el resto. El SSD almacena una tabla de consulta. Si no hay RAM suficiente, un modo de poca RAM lee expertos desde el SSD, lo que según el proyecto es mucho más lento. El SSD no se convierte en RAM.\n\nEl vídeo cuenta que un modelo de 125.000 millones de parámetros respondió en un Mac mini de 16 GB, en una prueba anterior del mismo canal. Strata funciona con los modelos MoE que indica el proyecto y ofrece instaladores para Windows, Linux y Mac. Consulta nuestra [reseña de Strata](/es/power-local-llm/strata-review).",
        note: "El video advierte que algunos ajustes de velocidad pueden omitir expertos y empeorar las respuestas. Antes de fiarte de una captura de velocidad, comprueba que el ajuste no tenga pérdidas."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: hecho para Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) es un motor de código abierto para GPU Nvidia Blackwell en Linux y Windows, incluidos DGX Spark y RTX Spark. Requiere CUDA 13. Ejecuta sus propios paquetes de modelos, por ejemplo en formato NVFP4, y puede guardar pesos de expertos en la RAM, mucho más rápida de alcanzar que un SSD.\n\nNo sirve para tarjetas RTX antiguas ni AMD. Hay otro proyecto para Mac con el mismo nombre. Admite una lista concreta de modelos y ofrece API compatibles con OpenAI y Anthropic. Más en nuestra [reseña de Basalt](/es/power-local-llm/basalt-review)."
      },
      mlx: {
        id: "mlx",
        title: "MLX: la base nativa en Mac",
        content: "En Apple Silicon, CPU y GPU comparten una misma memoria, así que no se copia nada entre ellas. Apple creó [MLX](https://github.com/ml-explore/mlx) para este diseño y [MLX LM](https://github.com/ml-explore/mlx-lm) ejecuta modelos de lenguaje con él.\n\nLa versión MLX de un modelo es un archivo convertido, no un GGUF renombrado. Si tu GGUF ya va bien en llama.cpp, no necesitas descargarlo otra vez. Ver [MLX frente a Ollama y llama.cpp](/es/local-llms/mlx-vs-ollama-vs-llama-cpp-mac). MLX en sí es una biblioteca general de matrices que también se instala en Linux; MLX LM está hecho para Apple Silicon."
      },
      splash: {
        id: "splash",
        title: "Splash: escribir más rápido anticipando",
        content: "Los motores normales generan un token cada vez. Con la **decodificación especulativa**, un modelo borrador pequeño adivina los siguientes tokens y el grande los comprueba en una sola pasada. Los errores se descartan, así que la comprobación protege la calidad.\n\n[Splash](https://github.com/incoai/splash) combina un modelo principal con un borrador DFlash 2. Necesita un Apple M3 o posterior y macOS 26.4 o posterior. Un método afín, la predicción multitoken (MTP), viene entrenado en el propio modelo y también existe fuera del Mac, por ejemplo en llama.cpp. Admite una lista concreta de familias de modelos, ofrece API compatibles con OpenAI y Anthropic y también agrupa peticiones simultáneas. Más en nuestra [reseña de Splash](/es/power-local-llm/splash-review).",
        note: "Adivinar no ayuda con todos los prompts. En el video, el borrador aceleró una respuesta sobre un documento largo, pero ralentizó un poco un relato creativo."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: para agentes todo el día",
        content: "Cuando tres agentes de programación llaman a un mismo ordenador, un motor que atiende una sola petición cada vez los hace esperar. El **batching continuo** permite que una petición nueva empiece en cuanto hay sitio. No acelera un chat individual.\n\n[oMLX](https://github.com/jundot/omlx) lleva esto a los modelos MLX en el Mac y guarda el contexto ya procesado (la **caché KV**) en la RAM y en el SSD, para que los agentes no vuelvan a leer el mismo prompt del proyecto. Su caché en SSD contiene contexto procesado, no pesos del modelo. llama.cpp y Splash también pueden agrupar peticiones. Más en nuestra [reseña de oMLX](/es/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM y SGLang: motores de servicio de alto rendimiento",
        content: "[vLLM](https://github.com/vllm-project/vllm) y [SGLang](https://github.com/sgl-project/sglang) son motores de servicio de código abierto pensados para responder muchas peticiones a la vez y mantener ocupado el hardware. Se usan en un equipo compartido, una API interna o cargas intensas de agentes. Para una sola persona, la configuración extra rara vez compensa.\n\nLas GPU Nvidia son el ejemplo habitual, pero ninguno de los dos es exclusivo de Nvidia. vLLM indica GPU de Nvidia, AMD e Intel y varios tipos de CPU, además de Apple Silicon mediante el plugin vLLM-Metal, mantenido por la comunidad. SGLang indica Nvidia, AMD, Google TPU, Intel, Apple Silicon y otros aceleradores. Los modelos y funciones admitidos cambian según la plataforma, así que consulta antes la documentación.\n\nLo habitual es Linux, a menudo con Docker. vLLM no funciona de forma nativa en Windows; allí se usa WSL2. Solo son IA local si los ejecutas en tu propio hardware. Consulta [vLLM explicado](/es/power-local-llm/vllm-explained) y [SGLang explicado](/es/power-local-llm/sglang-explained)."
      },
      integration: {
        id: "integration",
        title: "Cómo encajan los motores en una instalación local",
        content: "Una API es la puerta por la que otros programas hablan con un motor. \"Compatible con OpenAI\" o \"compatible con Anthropic\" significa que las apps creadas para esos servicios pueden apuntar a tu propio equipo.",
        columns: [
          "Motor",
          "Uso típico",
          "API",
          "Se conecta con",
          "Nota de hardware"
        ],
        rows: [
          {
            Motor: "llama.cpp",
            "Uso típico": "PC o servidor pequeño",
            API: "Compatible con OpenAI y Anthropic",
            "Se conecta con": "App de chat integrada, clientes de API",
            "Nota de hardware": "CPU, Nvidia, AMD, Mac y más"
          },
          {
            Motor: "Strata",
            "Uso típico": "App de escritorio o terminal",
            API: "Compatible con OpenAI y Anthropic",
            "Se conecta con": "Guías del proyecto para Claude Code, Codex CLI, OpenCode, OpenClaw",
            "Nota de hardware": "GPU admitida o chip Apple; la RAM importa"
          },
          {
            Motor: "Basalt",
            "Uso típico": "Servidor local",
            API: "Compatible con OpenAI y Anthropic",
            "Se conecta con": "Página web integrada, clientes de API",
            "Nota de hardware": "Solo Nvidia Blackwell"
          },
          {
            Motor: "MLX",
            "Uso típico": "Biblioteca; MLX LM para chat y servidor",
            API: "Servidor de MLX LM, similar a OpenAI",
            "Se conecta con": "Código Python, clientes de API",
            "Nota de hardware": "Memoria unificada en Apple Silicon"
          },
          {
            Motor: "Splash",
            "Uso típico": "App de Mac o línea de comandos",
            API: "Compatible con OpenAI y Anthropic",
            "Se conecta con": "Comandos para agentes de programación; guía de LM Studio",
            "Nota de hardware": "M3 o posterior, macOS 26.4+"
          },
          {
            Motor: "oMLX",
            "Uso típico": "App de la barra de menús o servidor",
            API: "Compatible con OpenAI y Anthropic",
            "Se conecta con": "Configuración para OpenClaw, OpenCode, Codex, Copilot y otros",
            "Nota de hardware": "macOS 15+, Apple Silicon"
          },
          {
            Motor: "vLLM",
            "Uso típico": "Servidor o Docker",
            API: "Compatible con OpenAI, Anthropic Messages, gRPC",
            "Se conecta con": "Clientes de API",
            "Nota de hardware": "Según la plataforma"
          },
          {
            Motor: "SGLang",
            "Uso típico": "Servidor o Docker",
            API: "Compatible con OpenAI",
            "Se conecta con": "Clientes de API",
            "Nota de hardware": "Según la plataforma"
          }
        ],
        note: "Datos tomados de la documentación de cada proyecto; no hemos probado estas conexiones. \"Clientes de API\" son apps que permiten indicar tu propia dirección de servidor, algo que depende de cada app. La documentación de MLX LM no recomienda su servidor para producción."
      },
      gpu24: {
        id: "gpu24",
        title: "Ejemplo práctico: elegir motor para una GPU de 24 GB",
        content: "Supón que tienes una tarjeta gráfica de 24 GB y quieres un modelo que no cabe en ella. La **VRAM** es la memoria de la tarjeta; la **RAM** es la memoria principal del equipo, a la que la tarjeta accede mucho más despacio.",
        items: [
          "**Prueba primero una cuantización menor.** La cuantización guarda el modelo con menos bits por valor. Ahorra memoria y puede reducir la calidad.",
          "**Cuenta más que el archivo del modelo.** El contexto también ocupa memoria, así que deja margen. Un contexto más corto puede hacer que quepa.",
          "**Empieza con llama.cpp.** Por defecto intenta ajustar la configuración a tu tarjeta y deja las capas restantes en la RAM. En modelos MoE puede mantener los pesos de los expertos en la CPU.",
          "**Valora Strata** si tu modelo es uno de los MoE que admite y tienes RAM suficiente. El proyecto publica paquetes pensados para tarjetas de 24 GiB.",
          "**Valora Basalt** solo si tu tarjeta de 24 GB es un chip Blackwell y Basalt admite tu modelo.",
          "**Valora vLLM o SGLang** sobre todo si llegan muchas peticiones a la vez y el modelo cabe en la memoria gráfica disponible."
        ],
        note: "La velocidad y el encaje dependen del modelo, la cuantización, el contexto, el hardware y los ajustes. Prueba con tu equipo. Sobre la descarga de capas, consulta [llama.cpp explicado](/es/power-local-llm/llama-cpp-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Cifras de velocidad del video y de los proyectos",
        content: "No hemos realizado estas pruebas. Modelos, formatos y hardware cambian entre filas, así que compara solo dentro de cada fila.",
        columns: [
          "Prueba y fuente",
          "Resultado"
        ],
        rows: [
          {
            "Prueba y fuente": "Video: Mac Studio, primera palabra",
            Resultado: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Prueba y fuente": "Video: Mac Studio, relato",
            Resultado: "26 / 47 tokens por s (llama.cpp / Strata)"
          },
          {
            "Prueba y fuente": "Video: RTX Spark, prompt de 6,5k tokens",
            Resultado: "3.5 s / 2.5 s / menos de 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Prueba y fuente": "Creador de Splash, citado en el video",
            Resultado: "16 / 27 / 74 tokens por s (llama.cpp / MTP / Splash)"
          },
          {
            "Prueba y fuente": "Versión oMLX 0.8.2, 245K en caché",
            Resultado: "Primera palabra: de 16.4 s a 2.9 s"
          }
        ],
        note: "Las pruebas en RTX Spark usaron formatos de modelo distintos. El dato de oMLX viene de las [notas de la versión](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      method: {
        id: "method",
        title: "Cómo comparar motores de forma justa",
        content: "Importan dos velocidades. El **prefill** es lo rápido que el motor lee tu prompt y decide cuánto esperas la primera palabra. La **generación** es lo rápido que escribe la respuesta. Un motor puede destacar en una y ser corriente en la otra. Una comparación justa mantiene igual:",
        items: [
          "El mismo modelo y la misma revisión",
          "La misma cuantización y precisión de archivo",
          "El mismo hardware, ajustes de energía y versiones de software",
          "La misma longitud de contexto y el mismo prompt",
          "El mismo tamaño de lote y número de peticiones paralelas",
          "Los mismos ajustes de generación, como temperatura y longitud de salida",
          "El mismo método de medición, incluido si las cachés estaban frías o calientes"
        ],
        note: "Las cifras anteriores proceden del autor del vídeo, del creador de Splash y de las notas de versión de oMLX. Ninguna es un benchmark independiente, y PromptQuorum no ha probado estos motores."
      },
      which: {
        id: "which",
        title: "¿Qué motor deberías usar?",
        columns: [
          "Tu situación",
          "Empieza con"
        ],
        rows: [
          {
            "Tu situación": "Amplio soporte de hardware, primer modelo",
            "Empieza con": "llama.cpp"
          },
          {
            "Tu situación": "Mac con Apple Silicon, el modelo cabe",
            "Empieza con": "MLX, o llama.cpp con GGUF"
          },
          {
            "Tu situación": "Mac como servidor de inferencia para agentes",
            "Empieza con": "oMLX"
          },
          {
            "Tu situación": "Nvidia Blackwell, como RTX 50 o DGX Spark",
            "Empieza con": "Basalt"
          },
          {
            "Tu situación": "Muchos usuarios o alto rendimiento",
            "Empieza con": "vLLM o SGLang"
          },
          {
            "Tu situación": "Modelo MoE grande, poca memoria gráfica",
            "Empieza con": "Strata (llama.cpp es el primer intento más sencillo)"
          },
          {
            "Tu situación": "Mac M3+, escritura demasiado lenta",
            "Empieza con": "Splash (decodificación especulativa)"
          }
        ],
        note: "Puedes instalar más de un motor en el mismo equipo. Mantén la opción sencilla hasta chocar con un límite real."
      },
      related: {
        id: "related",
        title: "Guías y reseñas de IA local relacionadas",
        items: [
          "[Basalt, reseña: motor de IA local para Nvidia Blackwell](/es/power-local-llm/basalt-review)",
          "[Splash, reseña: IA local rápida en Apple Silicon](/es/power-local-llm/splash-review)",
          "[llama.cpp vs Ollama vs vLLM](/es/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm)",
          "[La cuantización de LLM en palabras sencillas](/es/local-llms/llm-quantization-explained)",
          "[Ejecutar modelos 70B con 24 GB de VRAM](/es/local-llms/run-70b-models-24gb-vram)",
          "[Guía de Apple Silicon para LLM locales](/es/local-llms/apple-silicon-local-llm-guide-2026)",
          "[MLX LM en el Mac](/es/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Ollama o LM Studio son motores?",
            a: "Son sobre todo apps alrededor de motores. Según Ollama, en Apple Silicon también usa [Apple MLX](https://ollama.com/blog/mlx) además de llama.cpp."
          },
          {
            q: "¿Un motor más rápido sustituye una mejora de hardware?",
            a: "A veces. Puede reducir la espera con el mismo modelo, pero no añade memoria."
          },
          {
            q: "¿Tengo que descargar mis modelos otra vez al cambiar?",
            a: "Depende del formato. llama.cpp usa GGUF, mientras que MLX y Basalt necesitan sus propias versiones convertidas."
          },
          {
            q: "¿Cuál es el mejor motor de inferencia de IA local?",
            a: "No hay un ganador único. Prueba con tu modelo y tus prompts habituales."
          },
          {
            q: "llama.cpp vs MLX: ¿cuál uso en un Mac?",
            a: "Usa llama.cpp si ya tienes archivos GGUF o también trabajas en Windows o Linux. Prueba MLX LM si solo usas Apple Silicon y tu modelo tiene versión MLX."
          },
          {
            q: "vLLM vs SGLang: ¿en qué se diferencian?",
            a: "Ambos atienden muchas peticiones a la vez. Cuál es más rápido depende del modelo, el hardware y la carga; mira cuál documenta tu modelo y plataforma y prueba los dos."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Video: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-fr.webp",
    title: "Moteurs d’IA locale 2026 : llama.cpp, MLX, vLLM et plus",
    seoTitle: "Moteurs d’IA locale 2026 : llama.cpp, MLX, vLLM et plus",
    metaDescription: "Moteurs d'inférence d'IA locale comparés : llama.cpp vs MLX, vLLM vs SGLang, Strata, Basalt, Splash et oMLX selon le matériel, le modèle et l'usage.",
    intro: "Un moteur d'IA locale est le programme qui charge le modèle et calcule la réponse. Cette page compare huit moteurs d'inférence d'IA locale pour faire tourner des LLM en local, explique leurs différences et quand il vaut la peine d'en changer. Elle est née d'une vidéo de Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "14 min de lecture",
    leadAnswerBlock: "**Commencez par llama.cpp sur presque tout ordinateur, ou par MLX sur un Mac Apple Silicon. Ne changez qu’en butant sur une limite précise : le modèle ne tient pas, les réponses sont lentes ou plusieurs agents font la queue.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Points clés",
        anchor: "#tldr"
      },
      {
        label: "Regarder la vidéo",
        anchor: "#video"
      },
      {
        label: "Pourquoi il existe plusieurs moteurs",
        anchor: "#why"
      },
      {
        label: "Cinq types de travail pour un moteur",
        anchor: "#types"
      },
      {
        label: "Les huit moteurs en un coup d’œil",
        anchor: "#overview"
      },
      {
        label: "llama.cpp : le choix sûr",
        anchor: "#llamacpp"
      },
      {
        label: "Strata : quand le modèle ne tient pas",
        anchor: "#strata"
      },
      {
        label: "Basalt : conçu pour Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX : la base native sur Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash : écrire plus vite en devinant",
        anchor: "#splash"
      },
      {
        label: "oMLX : pour les agents en continu",
        anchor: "#omlx"
      },
      {
        label: "vLLM et SGLang : moteurs de service à haut débit",
        anchor: "#servers"
      },
      {
        label: "Comment les moteurs s'intègrent à une installation locale",
        anchor: "#integration"
      },
      {
        label: "Exemple pratique : choisir un moteur pour un GPU de 24 Go",
        anchor: "#gpu24"
      },
      {
        label: "Chiffres de vitesse de la vidéo et des projets",
        anchor: "#numbers"
      },
      {
        label: "Comment comparer les moteurs équitablement",
        anchor: "#method"
      },
      {
        label: "Quel moteur choisir ?",
        anchor: "#which"
      },
      {
        label: "Guides et tests d'IA locale associés",
        anchor: "#related"
      },
      {
        label: "Questions fréquentes",
        anchor: "#faq"
      },
      {
        label: "Sources",
        anchor: "#sources"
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
            text: "Chaque moteur d’IA locale lève une limite différente : matériel pris en charge, taille mémoire, puce précise, vitesse d’écriture ou nombreuses requêtes."
          },
          {
            type: "plain-terms",
            text: "L’application de chat est le tableau de bord. Le moteur en dessous fait le travail, et vous pouvez souvent en changer sans acheter de matériel."
          }
        ],
        items: [
          "**Par défaut :** llama.cpp lance des fichiers GGUF sous Windows, Linux et Mac, avec ou sans carte graphique.",
          "**Modèle trop gros pour la carte graphique :** Strata répartit les modèles mixture-of-experts pris en charge entre la carte graphique et la RAM.",
          "**Nvidia Blackwell :** Basalt est conçu uniquement pour ces puces.",
          "**Apple Silicon :** MLX est la base native ; Splash vise la vitesse d’écriture, oMLX les agents.",
          "**Beaucoup de requêtes :** vLLM et SGLang sont des moteurs de service à haut débit. Les GPU Nvidia sont l'exemple principal, mais d'autres matériels sont pris en charge."
        ]
      },
      video: {
        id: "video",
        title: "Regarder la vidéo",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM), par Bart Explains Local AI (14 minutes, en anglais), passe en revue six moteurs sur de vraies machines, plus vLLM et SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Pourquoi il existe plusieurs moteurs",
        content: "Les ordinateurs déplacent les données d’un modèle différemment. Les cartes Nvidia utilisent CUDA, les cartes AMD leur propre pile, Apple Silicon partage une mémoire entre CPU et GPU, et un portable sans carte graphique utilise CPU et RAM. Optimiser pour l’un coûte sur les autres.\n\nLM Studio et Ollama sont surtout l’interface. Certains moteurs s’y intègrent ; d’autres existent en application ou serveur local."
      },
      types: {
        id: "types",
        title: "Cinq types de travail pour un moteur",
        content: "Les huit projets ne résolvent pas le même problème. Il est utile de distinguer cinq tâches. Un **environnement d'inférence** est le cœur qui exécute le modèle. llama.cpp vise à tourner sur presque toute machine ; vLLM vise à servir beaucoup d'utilisateurs à haut débit. Ils se recoupent mais ne se remplacent pas directement : formats de modèles, installation et matériel visé diffèrent.",
        columns: [
          "Tâche",
          "Signification",
          "Exemples"
        ],
        rows: [
          {
            "Tâche": "Moteur généraliste",
            Signification: "Exécute de nombreux modèles sur de nombreuses machines",
            Exemples: "llama.cpp, MLX LM"
          },
          {
            "Tâche": "Moteur dédié à un matériel",
            Signification: "Optimisé pour une famille de puces",
            Exemples: "Basalt, Splash, MLX"
          },
          {
            "Tâche": "Gestion de la mémoire",
            Signification: "Modèles plus grands que la mémoire graphique",
            Exemples: "Strata, déchargement llama.cpp, Basalt"
          },
          {
            "Tâche": "Décodage spéculatif",
            Signification: "Un petit modèle propose, le grand vérifie",
            Exemples: "Splash, Basalt, llama.cpp, vLLM"
          },
          {
            "Tâche": "Service et ordonnancement",
            Signification: "Met en file et regroupe les requêtes",
            Exemples: "vLLM, SGLang, oMLX"
          }
        ],
        note: "Un moteur peut remplir plusieurs de ces tâches. Le tableau donne des exemples nets, pas toutes les fonctions."
      },
      overview: {
        id: "overview",
        title: "Les huit moteurs en un coup d’œil",
        columns: [
          "Moteur",
          "Fonctionne sur",
          "Résout"
        ],
        rows: [
          {
            Moteur: "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Fonctionne sur": "Windows, Linux, Mac",
            "Résout": "Fonctionne presque partout"
          },
          {
            Moteur: "[Strata](/fr/power-local-llm/strata-review)",
            "Fonctionne sur": "Windows, Linux, Mac",
            "Résout": "Gros modèle MoE, petit GPU"
          },
          {
            Moteur: "[Basalt](/fr/power-local-llm/basalt-review)",
            "Fonctionne sur": "Nvidia Blackwell seulement",
            "Résout": "Vitesse sur Blackwell"
          },
          {
            Moteur: "[MLX / MLX LM](/fr/power-local-llm/mlx-lm-explained)",
            "Fonctionne sur": "Apple Silicon",
            "Résout": "Performance native sur Mac"
          },
          {
            Moteur: "[Splash](/fr/power-local-llm/splash-review)",
            "Fonctionne sur": "Mac M3 ou plus récent",
            "Résout": "Écriture plus rapide"
          },
          {
            Moteur: "[oMLX](/fr/power-local-llm/omlx-review)",
            "Fonctionne sur": "Apple Silicon, macOS 15+",
            "Résout": "Agents et contexte répété"
          },
          {
            Moteur: "[vLLM](/fr/power-local-llm/vllm-explained)",
            "Fonctionne sur": "Linux (Nvidia, AMD, Intel, CPU) ; Mac via extension",
            "Résout": "Nombreuses requêtes"
          },
          {
            Moteur: "[SGLang](/fr/power-local-llm/sglang-explained)",
            "Fonctionne sur": "Nvidia, AMD, Intel, Apple et autres",
            "Résout": "Nombreuses requêtes"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp : le choix sûr",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) est gratuit, open source et exécute des modèles GGUF. Il utilise CUDA sur Nvidia, ses backends AMD sur AMD, Metal sur Mac et le CPU sans carte graphique.\n\nSi un modèle ne tient pas dans la mémoire graphique, une partie reste sur la carte et le reste en RAM. Les réponses ralentissent, mais le modèle se charge. Voir [llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained). Son serveur intégré propose des API compatibles avec OpenAI et Anthropic et peut traiter plusieurs requêtes en parallèle."
      },
      strata: {
        id: "strata",
        title: "Strata : quand le modèle ne tient pas",
        content: "Un modèle mixture-of-experts (MoE) est découpé en de nombreux petits blocs spécialisés, et chaque mot n'en sollicite que quelques-uns. [Strata](https://github.com/Niko1221/Strata) en tire parti : la carte graphique garde les experts les plus utilisés, la RAM les contient tous et le processeur calcule le reste. Le SSD stocke une table de correspondance. Si la RAM manque, un mode basse mémoire lit les experts sur le SSD, ce qui est nettement plus lent selon le projet. Le SSD ne devient pas de la RAM.\n\nD'après la vidéo, un modèle de 125 milliards de paramètres a répondu sur un Mac mini de 16 Go, lors d'un test antérieur de la même chaîne. Strata fonctionne avec les modèles MoE indiqués par le projet et propose des installateurs pour Windows, Linux et Mac. Voir notre [test de Strata](/fr/power-local-llm/strata-review).",
        note: "La vidéo avertit que certains réglages de vitesse peuvent sauter des experts et dégrader les réponses. Avant de croire une capture de vitesse, vérifiez que le réglage est sans perte."
      },
      basalt: {
        id: "basalt",
        title: "Basalt : conçu pour Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) est un moteur open source pour les GPU Nvidia Blackwell sous Linux et Windows, y compris DGX Spark et RTX Spark. Il exige CUDA 13. Il exécute ses propres paquets de modèles, par exemple au format NVFP4, et peut placer des poids d’experts en RAM, bien plus rapide à atteindre qu’un SSD.\n\nIl ne convient pas aux anciennes cartes RTX ni aux cartes AMD. Un projet Mac distinct porte le même nom. Il prend en charge une liste définie de modèles et propose des API compatibles avec OpenAI et Anthropic. Plus dans notre [test de Basalt](/fr/power-local-llm/basalt-review)."
      },
      mlx: {
        id: "mlx",
        title: "MLX : la base native sur Mac",
        content: "Sur Apple Silicon, CPU et GPU partagent la même mémoire : rien n’est recopié entre eux. Apple a créé [MLX](https://github.com/ml-explore/mlx) pour cette architecture, et [MLX LM](https://github.com/ml-explore/mlx-lm) exécute des modèles de langage avec.\n\nLa version MLX d’un modèle est un fichier converti, pas un GGUF renommé. Si votre GGUF fonctionne bien dans llama.cpp, inutile de le retélécharger. Voir [MLX, Ollama et llama.cpp comparés](/fr/local-llms/mlx-vs-ollama-vs-llama-cpp-mac). MLX est à lui seul une bibliothèque de calcul générale qui s'installe aussi sous Linux ; MLX LM est conçu pour Apple Silicon."
      },
      splash: {
        id: "splash",
        title: "Splash : écrire plus vite en devinant",
        content: "Un moteur classique produit un token à la fois. Avec le **décodage spéculatif**, un petit modèle brouillon devine les tokens suivants et le grand modèle les vérifie en une passe. Les erreurs sont rejetées : la vérification protège la qualité.\n\n[Splash](https://github.com/incoai/splash) associe un modèle cible à un brouillon DFlash 2. Il faut un Apple M3 ou plus récent et macOS 26.4 ou plus récent. Une méthode voisine, la prédiction multi-token (MTP), est intégrée au modèle lui-même et existe aussi hors Mac, par exemple dans llama.cpp. Il prend en charge une liste définie de familles de modèles, propose des API compatibles avec OpenAI et Anthropic et regroupe aussi les requêtes simultanées. Plus dans notre [test de Splash](/fr/power-local-llm/splash-review).",
        note: "Deviner n’aide pas tous les prompts. Dans la vidéo, le brouillon a accéléré une réponse sur un long document, mais légèrement ralenti une nouvelle créative."
      },
      omlx: {
        id: "omlx",
        title: "oMLX : pour les agents en continu",
        content: "Quand trois agents de code appellent le même ordinateur, un moteur qui ne traite qu'une requête à la fois les fait attendre. Le **batching continu** lance une nouvelle requête dès qu'il y a de la place. Il n'accélère pas une conversation seule.\n\n[oMLX](https://github.com/jundot/omlx) apporte cela aux modèles MLX sur Mac et conserve le contexte déjà traité (le **cache KV**) en RAM et sur le SSD, pour que les agents ne relisent pas le même prompt de projet. Son cache SSD contient du contexte traité, pas les poids du modèle. llama.cpp et Splash savent aussi regrouper les requêtes. Plus dans notre [test d'oMLX](/fr/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM et SGLang : moteurs de service à haut débit",
        content: "[vLLM](https://github.com/vllm-project/vllm) et [SGLang](https://github.com/sgl-project/sglang) sont des moteurs de service open source conçus pour répondre à de nombreuses requêtes à la fois et occuper pleinement le matériel. On les utilise sur une machine d'équipe partagée, pour une API interne ou pour des agents très sollicités. Pour une seule personne, l'installation supplémentaire est rarement rentable.\n\nLes GPU Nvidia sont l'exemple habituel, mais aucun des deux n'est réservé à Nvidia. vLLM cite les GPU Nvidia, AMD et Intel et plusieurs types de processeurs, ainsi qu'Apple Silicon via l'extension vLLM-Metal, maintenue par la communauté. SGLang cite Nvidia, AMD, Google TPU, Intel, Apple Silicon et d'autres accélérateurs. Les modèles et fonctions pris en charge varient selon la plateforme, vérifiez donc d'abord la documentation.\n\nL'environnement habituel est Linux, souvent avec Docker. vLLM ne fonctionne pas nativement sous Windows ; il faut y passer par WSL2. Ils ne relèvent de l'IA locale que sur votre propre matériel. Voir [vLLM expliqué](/fr/power-local-llm/vllm-explained) et [SGLang expliqué](/fr/power-local-llm/sglang-explained)."
      },
      integration: {
        id: "integration",
        title: "Comment les moteurs s'intègrent à une installation locale",
        content: "Une API est la porte par laquelle d'autres programmes parlent à un moteur. « Compatible OpenAI » ou « compatible Anthropic » signifie que les applications conçues pour ces services peuvent pointer vers votre propre ordinateur.",
        columns: [
          "Moteur",
          "Usage typique",
          "API",
          "Se connecte à",
          "Note matérielle"
        ],
        rows: [
          {
            Moteur: "llama.cpp",
            "Usage typique": "PC ou petit serveur",
            API: "Compatible OpenAI et Anthropic",
            "Se connecte à": "Application de chat intégrée, clients API",
            "Note matérielle": "CPU, Nvidia, AMD, Mac et autres"
          },
          {
            Moteur: "Strata",
            "Usage typique": "Application de bureau ou terminal",
            API: "Compatible OpenAI et Anthropic",
            "Se connecte à": "Guides du projet pour Claude Code, Codex CLI, OpenCode, OpenClaw",
            "Note matérielle": "GPU pris en charge ou puce Apple ; la RAM compte"
          },
          {
            Moteur: "Basalt",
            "Usage typique": "Serveur local",
            API: "Compatible OpenAI et Anthropic",
            "Se connecte à": "Page web intégrée, clients API",
            "Note matérielle": "Nvidia Blackwell uniquement"
          },
          {
            Moteur: "MLX",
            "Usage typique": "Bibliothèque ; MLX LM pour chat et serveur",
            API: "Serveur MLX LM, proche d'OpenAI",
            "Se connecte à": "Code Python, clients API",
            "Note matérielle": "Mémoire unifiée sur Apple Silicon"
          },
          {
            Moteur: "Splash",
            "Usage typique": "Application Mac ou ligne de commande",
            API: "Compatible OpenAI et Anthropic",
            "Se connecte à": "Commandes pour agents de code ; guide LM Studio",
            "Note matérielle": "M3 ou plus récent, macOS 26.4+"
          },
          {
            Moteur: "oMLX",
            "Usage typique": "Application de barre de menus ou serveur",
            API: "Compatible OpenAI et Anthropic",
            "Se connecte à": "Configuration pour OpenClaw, OpenCode, Codex, Copilot et autres",
            "Note matérielle": "macOS 15+, Apple Silicon"
          },
          {
            Moteur: "vLLM",
            "Usage typique": "Serveur ou Docker",
            API: "Compatible OpenAI, Anthropic Messages, gRPC",
            "Se connecte à": "Clients API",
            "Note matérielle": "Selon la plateforme"
          },
          {
            Moteur: "SGLang",
            "Usage typique": "Serveur ou Docker",
            API: "Compatible OpenAI",
            "Se connecte à": "Clients API",
            "Note matérielle": "Selon la plateforme"
          }
        ],
        note: "Informations tirées de la documentation des projets ; nous n'avons pas testé ces connexions. « Clients API » désigne les applications permettant de saisir votre propre adresse de serveur, ce qui dépend de chacune. La documentation de MLX LM déconseille son serveur en production."
      },
      gpu24: {
        id: "gpu24",
        title: "Exemple pratique : choisir un moteur pour un GPU de 24 Go",
        content: "Supposons une carte graphique de 24 Go et un modèle qui n'y tient pas. La **VRAM** est la mémoire de la carte ; la **RAM** est la mémoire principale de l'ordinateur, à laquelle la carte accède bien plus lentement.",
        items: [
          "**Essayez d'abord une quantification plus petite.** La quantification stocke le modèle avec moins de bits par valeur. Elle économise de la mémoire et peut réduire la qualité.",
          "**Comptez plus que le fichier du modèle.** Le contexte occupe aussi de la mémoire, gardez de la marge. Un contexte plus court peut permettre au modèle de tenir.",
          "**Commencez par llama.cpp.** Par défaut, il essaie d'adapter les réglages à votre carte et garde les couches restantes en RAM. Pour les modèles MoE, il peut laisser les poids des experts côté CPU.",
          "**Envisagez Strata** si votre modèle fait partie de ses modèles MoE pris en charge et que la RAM suffit. Le projet publie des paquets prévus pour les cartes de 24 Gio.",
          "**Envisagez Basalt** seulement si votre carte de 24 Go est une puce Blackwell et que Basalt prend en charge votre modèle.",
          "**Envisagez vLLM ou SGLang** surtout si de nombreuses requêtes arrivent à la fois et que le modèle tient dans la mémoire graphique disponible."
        ],
        note: "La vitesse et l'adéquation dépendent du modèle, de la quantification, du contexte, du matériel et des réglages. Testez avec votre configuration. Sur le déchargement, voir [llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Chiffres de vitesse de la vidéo et des projets",
        content: "Nous n’avons pas réalisé ces tests. Modèles, formats et matériel diffèrent d’une ligne à l’autre : comparez seulement à l’intérieur d’une ligne.",
        columns: [
          "Test et source",
          "Résultat"
        ],
        rows: [
          {
            "Test et source": "Vidéo : Mac Studio, premier mot",
            "Résultat": "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Test et source": "Vidéo : Mac Studio, nouvelle",
            "Résultat": "26 / 47 tokens par s (llama.cpp / Strata)"
          },
          {
            "Test et source": "Vidéo : RTX Spark, prompt de 6,5k tokens",
            "Résultat": "3.5 s / 2.5 s / moins de 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Test et source": "Éditeur de Splash, cité dans la vidéo",
            "Résultat": "16 / 27 / 74 tokens par s (llama.cpp / MTP / Splash)"
          },
          {
            "Test et source": "oMLX 0.8.2, 245K en cache",
            "Résultat": "Premier mot : de 16.4 s à 2.9 s"
          }
        ],
        note: "Les essais sur RTX Spark utilisaient des formats de modèle différents. Le chiffre oMLX vient des [notes de version](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      method: {
        id: "method",
        title: "Comment comparer les moteurs équitablement",
        content: "Deux vitesses comptent. Le **prefill** est la vitesse de lecture de votre prompt et détermine l'attente du premier mot. La **génération** est la vitesse d'écriture de la réponse. Un moteur peut exceller sur l'une et être moyen sur l'autre. Une comparaison équitable garde identiques :",
        items: [
          "Le même modèle et la même révision",
          "La même quantification et la même précision de fichier",
          "Le même matériel, réglages d'énergie et versions logicielles",
          "La même longueur de contexte et le même prompt",
          "La même taille de lot et le même nombre de requêtes parallèles",
          "Les mêmes réglages de génération, comme la température et la longueur de sortie",
          "La même méthode de mesure, y compris l'état des caches, froids ou chauds"
        ],
        note: "Les chiffres ci-dessus viennent de l'auteur de la vidéo, du créateur de Splash et des notes de version d'oMLX. Aucun n'est un benchmark indépendant, et PromptQuorum n'a pas testé ces moteurs."
      },
      which: {
        id: "which",
        title: "Quel moteur choisir ?",
        columns: [
          "Votre situation",
          "Commencez par"
        ],
        rows: [
          {
            "Votre situation": "Large compatibilité matérielle, premier modèle",
            "Commencez par": "llama.cpp"
          },
          {
            "Votre situation": "Mac Apple Silicon, le modèle tient",
            "Commencez par": "MLX, ou llama.cpp avec GGUF"
          },
          {
            "Votre situation": "Mac comme serveur d'inférence pour agents",
            "Commencez par": "oMLX"
          },
          {
            "Votre situation": "Nvidia Blackwell, comme RTX 50 ou DGX Spark",
            "Commencez par": "Basalt"
          },
          {
            "Votre situation": "Nombreux utilisateurs ou haut débit",
            "Commencez par": "vLLM ou SGLang"
          },
          {
            "Votre situation": "Gros modèle MoE, mémoire graphique insuffisante",
            "Commencez par": "Strata (llama.cpp reste le premier essai le plus simple)"
          },
          {
            "Votre situation": "Mac M3+, écriture trop lente",
            "Commencez par": "Splash (décodage spéculatif)"
          }
        ],
        note: "Vous pouvez installer plusieurs moteurs sur la même machine. Gardez le choix simple jusqu’à buter sur une vraie limite."
      },
      related: {
        id: "related",
        title: "Guides et tests d'IA locale associés",
        items: [
          "[Test de Basalt : IA locale pour Nvidia Blackwell](/fr/power-local-llm/basalt-review)",
          "[Test de Splash : une IA locale rapide sur Apple Silicon](/fr/power-local-llm/splash-review)",
          "[llama.cpp vs Ollama vs vLLM](/fr/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[Combien de VRAM pour un LLM local](/fr/local-llms/how-much-vram-local-llm)",
          "[La quantification des LLM expliquée simplement](/fr/local-llms/llm-quantization-explained)",
          "[Faire tourner des modèles 70B avec 24 Go de VRAM](/fr/local-llms/run-70b-models-24gb-vram)",
          "[Guide Apple Silicon pour les LLM locaux](/fr/local-llms/apple-silicon-local-llm-guide-2026)",
          "[MLX LM sur Mac](/fr/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Ollama ou LM Studio sont-ils des moteurs ?",
            a: "Ce sont surtout des applications autour de moteurs. Selon Ollama, il utilise aussi [Apple MLX sur Apple Silicon](https://ollama.com/blog/mlx) en plus de llama.cpp."
          },
          {
            q: "Un moteur plus rapide remplace-t-il un nouveau matériel ?",
            a: "Parfois. Il peut réduire l’attente avec le même modèle, mais n’ajoute pas de mémoire."
          },
          {
            q: "Faut-il retélécharger les modèles en changeant ?",
            a: "Cela dépend du format. llama.cpp utilise GGUF ; MLX et Basalt exigent leurs propres versions converties."
          },
          {
            q: "Quel est le meilleur moteur d'inférence d'IA locale ?",
            a: "Aucun ne gagne partout. Testez avec votre modèle et vos prompts habituels."
          },
          {
            q: "llama.cpp vs MLX : lequel choisir sur Mac ?",
            a: "Prenez llama.cpp si vous avez déjà des fichiers GGUF ou travaillez aussi sous Windows ou Linux. Essayez MLX LM si vous n'utilisez qu'Apple Silicon et que votre modèle existe en version MLX."
          },
          {
            q: "vLLM vs SGLang : quelle différence ?",
            a: "Les deux servent de nombreuses requêtes à la fois. Le plus rapide dépend du modèle, du matériel et de la charge : voyez lequel documente votre modèle et votre plateforme, puis testez les deux."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Vidéo: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-ja.webp",
    title: "ローカルAIエンジン2026：llama.cpp・MLXほか",
    seoTitle: "ローカルAIエンジン2026：llama.cpp・MLXほか",
    metaDescription: "ローカルAI推論エンジンを比較。llama.cppとMLX、vLLMとSGLang、Strata、Basalt、Splash、oMLXをハードウェア、モデル、用途で解説します。",
    intro: "ローカルAIエンジンは、モデルを読み込んで回答を計算するプログラムです。このページではローカルLLM推論に使う8つのローカルAI推論エンジンを比較し、違いと切り替えるべき場面を説明します。Bart Explains Local AIの動画をきっかけにまとめました。",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "13分で読める",
    leadAnswerBlock: "**ほとんどのPCではllama.cpp、Apple Silicon MacではMLXから始めます。モデルが入らない、回答が遅い、複数のエージェントが順番待ちになる、といった具体的な壁に当たったら切り替えます。**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "重要ポイント",
        anchor: "#tldr"
      },
      {
        label: "動画を見る",
        anchor: "#video"
      },
      {
        label: "エンジンが複数ある理由",
        anchor: "#why"
      },
      {
        label: "エンジンの仕事は5種類",
        anchor: "#types"
      },
      {
        label: "8つのエンジン一覧",
        anchor: "#overview"
      },
      {
        label: "llama.cpp：安全な標準",
        anchor: "#llamacpp"
      },
      {
        label: "Strata：モデルが入らないとき",
        anchor: "#strata"
      },
      {
        label: "Basalt：Nvidia Blackwell専用",
        anchor: "#basalt"
      },
      {
        label: "MLX：Macの標準的な土台",
        anchor: "#mlx"
      },
      {
        label: "Splash：先読みで生成を高速化",
        anchor: "#splash"
      },
      {
        label: "oMLX：常時動くエージェント向け",
        anchor: "#omlx"
      },
      {
        label: "vLLMとSGLang：高スループットのサービングエンジン",
        anchor: "#servers"
      },
      {
        label: "ローカル環境へのつなぎ方",
        anchor: "#integration"
      },
      {
        label: "実例：24 GB GPUでのエンジン選び",
        anchor: "#gpu24"
      },
      {
        label: "動画と各プロジェクトの速度データ",
        anchor: "#numbers"
      },
      {
        label: "エンジンを公平に比べる方法",
        anchor: "#method"
      },
      {
        label: "どのエンジンを使うべきか",
        anchor: "#which"
      },
      {
        label: "関連するローカルAIガイドとレビュー",
        anchor: "#related"
      },
      {
        label: "よくある質問",
        anchor: "#faq"
      },
      {
        label: "参考資料",
        anchor: "#sources"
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
            text: "ローカルAIエンジンは、対応ハードウェア、メモリ容量、特定のチップ、生成速度、同時リクエストという別々の壁を解決します。"
          },
          {
            type: "plain-terms",
            text: "チャットアプリは操作画面です。実際に働くのは下のエンジンで、多くの場合、ハードウェアを買い足さずに交換できます。"
          }
        ],
        items: [
          "**標準：** llama.cppはWindows、Linux、MacでGGUFを実行し、GPUがなくても動きます。",
          "**グラフィックカードにモデルが入らない：** Strataは対応するMoEモデルをGPUとメインメモリに分けて動かします。",
          "**Nvidia Blackwell：** Basaltはこの世代専用です。",
          "**Apple Silicon：** MLXが土台、Splashは生成速度、oMLXはエージェント向けです。",
          "**多数のリクエスト：** vLLMとSGLangは高スループットのサービングエンジンです。主な例はNvidia GPUですが、他のハードウェアにも対応します。"
        ]
      },
      video: {
        id: "video",
        title: "動画を見る",
        content: "Bart Explains Local AIの[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)（14分、英語）は、6つのエンジンを実機で紹介し、vLLMとSGLangにも触れています。",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "エンジンが複数ある理由",
        content: "コンピューターによってモデルのデータの動かし方が違います。NvidiaはCUDA、AMDは独自のスタック、Apple SiliconはCPUとGPUでメモリを共有し、GPUのないノートPCはCPUとRAMを使います。一つに最適化すると、他では不利になります。\n\nLM StudioやOllamaは主に操作画面です。そこに組み込めるエンジンもあれば、独自アプリやローカルサーバーとして提供されるものもあります。"
      },
      types: {
        id: "types",
        title: "エンジンの仕事は5種類",
        content: "8つのプロジェクトは同じ問題を解いているわけではありません。仕事を5つに分けると理解しやすくなります。**推論ランタイム**はモデルを実行する中核です。llama.cppはほぼどんなマシンでも動くこと、vLLMは多くの利用者を高スループットで処理することを目指します。重なる部分はありますが、モデル形式、設定の手間、対象ハードウェアが違うため、そのまま置き換えられるものではありません。",
        columns: [
          "仕事",
          "内容",
          "例"
        ],
        rows: [
          {
            "仕事": "汎用ランタイム",
            "内容": "多くのモデルを多くのマシンで実行",
            "例": "llama.cpp、MLX LM"
          },
          {
            "仕事": "ハードウェア特化型",
            "内容": "特定のチップ向けに最適化",
            "例": "Basalt、Splash、MLX"
          },
          {
            "仕事": "メモリ管理",
            "内容": "GPUメモリより大きいモデルを扱う",
            "例": "Strata、llama.cppのオフロード、Basalt"
          },
          {
            "仕事": "投機的デコード",
            "内容": "小さいモデルが予測し大きいモデルが検証",
            "例": "Splash、Basalt、llama.cpp、vLLM"
          },
          {
            "仕事": "サービングとスケジューリング",
            "内容": "多数のリクエストを順番待ちさせまとめる",
            "例": "vLLM、SGLang、oMLX"
          }
        ],
        note: "1つのエンジンが複数の仕事をこなすこともあります。表は代表例で、全機能ではありません。"
      },
      overview: {
        id: "overview",
        title: "8つのエンジン一覧",
        columns: [
          "エンジン",
          "動作環境",
          "解決すること"
        ],
        rows: [
          {
            "エンジン": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "動作環境": "Windows・Linux・Mac",
            "解決すること": "ほぼどこでも動く"
          },
          {
            "エンジン": "[Strata](/ja/power-local-llm/strata-review)",
            "動作環境": "Windows・Linux・Mac",
            "解決すること": "大きいMoEモデルを小さいGPUで"
          },
          {
            "エンジン": "[Basalt](/ja/power-local-llm/basalt-review)",
            "動作環境": "Nvidia Blackwellのみ",
            "解決すること": "Blackwellでの速度"
          },
          {
            "エンジン": "[MLX / MLX LM](/ja/power-local-llm/mlx-lm-explained)",
            "動作環境": "Apple Silicon",
            "解決すること": "Macのネイティブ性能"
          },
          {
            "エンジン": "[Splash](/ja/power-local-llm/splash-review)",
            "動作環境": "M3以降のMac",
            "解決すること": "生成の高速化"
          },
          {
            "エンジン": "[oMLX](/ja/power-local-llm/omlx-review)",
            "動作環境": "Apple Silicon、macOS 15以降",
            "解決すること": "エージェントと繰り返し文脈"
          },
          {
            "エンジン": "[vLLM](/ja/power-local-llm/vllm-explained)",
            "動作環境": "Linux（Nvidia、AMD、Intel、CPU）、Macはプラグイン",
            "解決すること": "多数の同時リクエスト"
          },
          {
            "エンジン": "[SGLang](/ja/power-local-llm/sglang-explained)",
            "動作環境": "Nvidia、AMD、Intel、Appleほか",
            "解決すること": "多数の同時リクエスト"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp：安全な標準",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp)は無料のオープンソースで、GGUFモデルを実行します。NvidiaではCUDA、AMDではAMD向けバックエンド、MacではMetal、GPUがなければCPUを使います。\n\nモデルがVRAMに入らない場合は、一部をGPUに、残りをRAMに置きます。遅くはなりますが読み込めます。詳しくは[llama.cppの解説](/ja/power-local-llm/llama-cpp-explained)をご覧ください。 内蔵サーバーはOpenAI互換とAnthropic互換のAPIを提供し、複数のリクエストを並列に処理できます。"
      },
      strata: {
        id: "strata",
        title: "Strata：モデルが入らないとき",
        content: "Mixture-of-Experts（MoE）モデルは多数の小さな専門ブロックに分かれ、1語に使うのはそのごく一部です。[Strata](https://github.com/Niko1221/Strata)はこれを利用します。よく使うエキスパートはGPUに、全エキスパートはRAMに置き、残りはCPUが計算します。SSDには参照テーブルを置きます。RAMが足りない場合は低RAMモードでSSDからエキスパートを読みますが、プロジェクトによれば大幅に遅くなります。SSDがRAMになるわけではありません。\n\n動画では、同じチャンネルの以前のテストで、1,250億パラメータのモデルが16 GBのMac miniで応答したと紹介されています。Strataはプロジェクトが挙げるMoEモデルに対応し、Windows、Linux、Mac向けのインストーラーがあります。[Strataレビュー](/ja/power-local-llm/strata-review)もご覧ください。",
        note: "動画は、一部の高速化設定がエキスパートを省略して回答の質を下げることがあると注意しています。速度の画像を信じる前に、ロスのない設定か確認してください。"
      },
      basalt: {
        id: "basalt",
        title: "Basalt：Nvidia Blackwell専用",
        content: "[Basalt](https://github.com/jesdga95/basalt)は、LinuxとWindowsのNvidia Blackwell GPU向けオープンソースエンジンで、DGX SparkとRTX Sparkにも対応します。CUDA 13が必要です。NVFP4などの専用モデルパックを実行し、エキスパートの重みをSSDよりずっと速いRAMに置けます。\n\n古いRTXやAMDのカードは対象外です。Mac向けの同名の別プロジェクトがあります。 対応モデルは決まっており、OpenAI互換とAnthropic互換のAPIを提供します。詳しくは[Basaltレビュー](/ja/power-local-llm/basalt-review)へ。"
      },
      mlx: {
        id: "mlx",
        title: "MLX：Macの標準的な土台",
        content: "Apple SiliconではCPUとGPUがメモリを共有するため、データをコピーする必要がありません。Appleはこの設計向けに[MLX](https://github.com/ml-explore/mlx)を作り、[MLX LM](https://github.com/ml-explore/mlx-lm)で言語モデルを実行できます。\n\nMLX版のモデルは変換されたファイルで、GGUFの名前を変えたものではありません。GGUFがllama.cppで問題なく動いていれば、ダウンロードし直す必要はありません。[MLX・Ollama・llama.cppの比較](/ja/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)もご覧ください。 MLX自体は汎用の配列ライブラリでLinuxにも導入できます。MLX LMはApple Silicon向けです。"
      },
      splash: {
        id: "splash",
        title: "Splash：先読みで生成を高速化",
        content: "通常のエンジンは1トークンずつ生成します。**speculative decoding**では、小さなドラフトモデルが先の数トークンを予測し、大きなモデルが一度にまとめて検証します。外れた予測は捨てるため、品質は検証で守られます。\n\n[Splash](https://github.com/incoai/splash)は本体モデルとDFlash 2ドラフターを組み合わせます。Apple M3以降とmacOS 26.4以降が必要です。近い手法のmulti-token prediction（MTP）はモデル自体に学習させるもので、llama.cppなどMac以外でも使えます。 対応するモデルファミリーは決まっていて、OpenAI互換とAnthropic互換のAPIを提供し、同時リクエストもまとめて処理します。詳しくは[Splashレビュー](/ja/power-local-llm/splash-review)へ。",
        note: "予測がどのプロンプトでも効くわけではありません。動画では、長い文書への回答は速くなりましたが、創作の短編は少し遅くなりました。"
      },
      omlx: {
        id: "omlx",
        title: "oMLX：常時動くエージェント向け",
        content: "3つのコーディングエージェントが同じコンピュータを呼ぶと、1件ずつしか処理しないエンジンでは順番待ちになります。**Continuous Batching**は空きができ次第、新しいリクエストを始めます。単独のチャットは速くなりません。\n\n[oMLX](https://github.com/jundot/omlx)はこれをMacのMLXモデルで実現し、処理済みのコンテキスト（**KVキャッシュ**）をRAMとSSDに保持するため、エージェントは同じプロジェクトのプロンプトを読み直さずに済みます。SSDキャッシュに入るのは処理済みコンテキストで、モデルの重みではありません。llama.cppとSplashもリクエストをまとめられます。詳しくは[oMLXレビュー](/ja/power-local-llm/omlx-review)へ。"
      },
      servers: {
        id: "servers",
        title: "vLLMとSGLang：高スループットのサービングエンジン",
        content: "[vLLM](https://github.com/vllm-project/vllm)と[SGLang](https://github.com/sgl-project/sglang)は、多数のリクエストに同時に応え、ハードウェアを使い切るためのオープンソースのサービングエンジンです。チームの共有マシン、社内API、負荷の高いエージェント処理が主な用途です。1人でチャットするだけなら、追加の設定の手間に見合うことはまれです。\n\nよく例に挙がるのはNvidia GPUですが、どちらもNvidia専用ではありません。vLLMはNvidia、AMD、IntelのGPUと複数のCPUを挙げ、Apple Siliconはコミュニティが保守するvLLM-Metalプラグインで対応します。SGLangはNvidia、AMD、Google TPU、Intel、Apple Siliconなどを挙げています。対応モデルや機能はプラットフォームで異なるため、まずドキュメントを確認してください。\n\n一般的な環境はLinuxで、Dockerもよく使われます。vLLMはWindowsでネイティブには動かず、WSL2を使います。自分のハードウェアで動かして初めてローカルAIです。[vLLM解説](/ja/power-local-llm/vllm-explained)と[SGLang解説](/ja/power-local-llm/sglang-explained)もご覧ください。"
      },
      integration: {
        id: "integration",
        title: "ローカル環境へのつなぎ方",
        content: "APIは、他のプログラムがエンジンとやり取りする窓口です。「OpenAI互換」「Anthropic互換」とは、それらのサービス向けのアプリを自分のコンピュータに向けられるという意味です。",
        columns: [
          "エンジン",
          "主な使い方",
          "API",
          "接続先",
          "ハードウェアの注意"
        ],
        rows: [
          {
            "エンジン": "llama.cpp",
            "主な使い方": "PCや小型サーバー",
            API: "OpenAI・Anthropic互換",
            "接続先": "内蔵チャットアプリ、APIクライアント",
            "ハードウェアの注意": "CPU、Nvidia、AMD、Macほか"
          },
          {
            "エンジン": "Strata",
            "主な使い方": "デスクトップアプリまたはターミナル",
            API: "OpenAI・Anthropic互換",
            "接続先": "Claude Code、Codex CLI、OpenCode、OpenClawの公式手順",
            "ハードウェアの注意": "対応GPUかAppleチップ、RAMが重要"
          },
          {
            "エンジン": "Basalt",
            "主な使い方": "ローカルサーバー",
            API: "OpenAI・Anthropic互換",
            "接続先": "内蔵Webページ、APIクライアント",
            "ハードウェアの注意": "Nvidia Blackwellのみ"
          },
          {
            "エンジン": "MLX",
            "主な使い方": "ライブラリ、MLX LMでチャットとサーバー",
            API: "MLX LMサーバー（OpenAIに類似）",
            "接続先": "Pythonコード、APIクライアント",
            "ハードウェアの注意": "Apple Siliconのユニファイドメモリ"
          },
          {
            "エンジン": "Splash",
            "主な使い方": "Macアプリまたはコマンドライン",
            API: "OpenAI・Anthropic互換",
            "接続先": "コーディングエージェント起動コマンド、LM Studio手順",
            "ハードウェアの注意": "M3以降、macOS 26.4以降"
          },
          {
            "エンジン": "oMLX",
            "主な使い方": "メニューバーアプリまたはサーバー",
            API: "OpenAI・Anthropic互換",
            "接続先": "OpenClaw、OpenCode、Codex、Copilotなどの設定",
            "ハードウェアの注意": "macOS 15以降、Apple Silicon"
          },
          {
            "エンジン": "vLLM",
            "主な使い方": "サーバーまたはDocker",
            API: "OpenAI互換、Anthropic Messages、gRPC",
            "接続先": "APIクライアント",
            "ハードウェアの注意": "プラットフォームで異なる"
          },
          {
            "エンジン": "SGLang",
            "主な使い方": "サーバーまたはDocker",
            API: "OpenAI互換",
            "接続先": "APIクライアント",
            "ハードウェアの注意": "プラットフォームで異なる"
          }
        ],
        note: "各プロジェクトのドキュメントに基づく情報で、接続は当サイトでは検証していません。「APIクライアント」はサーバーのアドレスを指定できるアプリを指し、対応はアプリ次第です。MLX LMのドキュメントは、そのサーバーを本番運用に推奨していません。"
      },
      gpu24: {
        id: "gpu24",
        title: "実例：24 GB GPUでのエンジン選び",
        content: "24 GBのグラフィックカードがあり、そこに入りきらないモデルを使いたいとします。**VRAM**はグラフィックカードのメモリ、**RAM**はコンピュータのメインメモリで、カードからのアクセスはずっと遅くなります。",
        items: [
          "**まず小さい量子化を試す。** 量子化は値あたりのビット数を減らしてモデルを保存します。必要メモリは減りますが、品質が下がることがあります。",
          "**モデルファイル以外も数える。** コンテキストもメモリを使うので余裕を残します。コンテキストを短くすると入る場合があります。",
          "**llama.cppから始める。** 標準でカードに合わせて設定を調整し、残りの層はRAMに置きます。MoEモデルではエキスパートの重みをCPU側に置けます。",
          "**Strataを検討する。** 対応するMoEモデルでRAMが十分な場合です。24 GiBカード向けのパックも公開されています。",
          "**Basaltを検討する。** 24 GBカードがBlackwell世代で、モデルが対応している場合のみです。",
          "**vLLMやSGLangを検討する。** 主に多数のリクエストが同時に来て、モデルがGPUメモリに収まる場合です。"
        ],
        note: "速度と収まり具合は、モデル、量子化、コンテキスト長、ハードウェア、設定で変わります。自分の環境で試してください。オフロードは[llama.cpp解説](/ja/power-local-llm/llama-cpp-explained)をご覧ください。"
      },
      numbers: {
        id: "numbers",
        title: "動画と各プロジェクトの速度データ",
        content: "これらのテストは当サイトが実施したものではありません。行ごとにモデル、形式、ハードウェアが違うため、比較は同じ行の中だけにしてください。",
        columns: [
          "テストと出典",
          "結果"
        ],
        rows: [
          {
            "テストと出典": "動画：Mac Studio、最初の1語",
            "結果": "llama.cpp 39秒 / Strata 16秒"
          },
          {
            "テストと出典": "動画：Mac Studio、短編の生成",
            "結果": "26 / 47トークン毎秒（llama.cpp / Strata）"
          },
          {
            "テストと出典": "動画：RTX Spark、6.5kトークン入力",
            "結果": "3.5秒 / 2.5秒 / 1秒未満（llama.cpp / Strata / Basalt）"
          },
          {
            "テストと出典": "Splash開発元（動画内で引用）",
            "結果": "16 / 27 / 74トークン毎秒（llama.cpp / MTP / Splash）"
          },
          {
            "テストと出典": "oMLX 0.8.2、245Kをキャッシュ",
            "結果": "最初の1語：16.4秒から2.9秒"
          }
        ],
        note: "RTX Sparkのテストはモデル形式が異なります。oMLXの数値は[リリースノート](https://github.com/jundot/omlx/releases/tag/v0.8.2)によるもので。"
      },
      method: {
        id: "method",
        title: "エンジンを公平に比べる方法",
        content: "重要な速度は2つです。**プリフィル**はプロンプトを読む速さで、最初の1語までの待ち時間を左右します。**生成**は回答を書く速さです。片方が速く、もう片方は平均的というエンジンもあります。公平な比較では次をそろえます。",
        items: [
          "同じモデルと同じリビジョン",
          "同じ量子化とファイル精度",
          "同じハードウェア、電源設定、ソフトウェアのバージョン",
          "同じコンテキスト長とプロンプト",
          "同じバッチサイズと並列リクエスト数",
          "温度や出力長などの同じ生成設定",
          "キャッシュが冷えていたか温まっていたかを含め、同じ測定方法"
        ],
        note: "上の数値は動画の制作者、Splashの開発元、oMLXのリリースノートによるものです。独立したベンチマークではなく、PromptQuorumはこれらのエンジンを検証していません。"
      },
      which: {
        id: "which",
        title: "どのエンジンを使うべきか",
        columns: [
          "状況",
          "まず使うもの"
        ],
        rows: [
          {
            "状況": "幅広いハードウェア対応、最初のモデル",
            "まず使うもの": "llama.cpp"
          },
          {
            "状況": "Apple SiliconのMacでモデルが収まる",
            "まず使うもの": "MLX、またはllama.cppとGGUF"
          },
          {
            "状況": "エージェント用の推論サーバーにするMac",
            "まず使うもの": "oMLX"
          },
          {
            "状況": "RTX 50やDGX SparkなどのBlackwell",
            "まず使うもの": "Basalt"
          },
          {
            "状況": "多数の利用者や高スループット",
            "まず使うもの": "vLLMまたはSGLang"
          },
          {
            "状況": "大きいMoEモデルでGPUメモリが不足",
            "まず使うもの": "Strata（まずはllama.cppが手軽）"
          },
          {
            "状況": "M3以降のMacで生成が遅い",
            "まず使うもの": "Splash（投機的デコード）"
          }
        ],
        note: "同じマシンに複数のエンジンを入れられます。実際の限界に当たるまでは、簡単な標準のままで十分です。"
      },
      related: {
        id: "related",
        title: "関連するローカルAIガイドとレビュー",
        items: [
          "[Basaltレビュー：Blackwell向けエンジン](/ja/power-local-llm/basalt-review)",
          "[Splashレビュー：Apple Siliconの高速エンジン](/ja/power-local-llm/splash-review)",
          "[llama.cpp・Ollama・vLLMの比較](/ja/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)",
          "[LLM量子化の基本](/ja/local-llms/llm-quantization-explained)",
          "[24 GB VRAMで70Bモデルを動かす](/ja/local-llms/run-70b-models-24gb-vram)",
          "[ローカルLLMのためのApple Siliconガイド](/ja/local-llms/apple-silicon-local-llm-guide-2026)",
          "[MacのMLX LM](/ja/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OllamaやLM Studioはエンジンですか？",
            a: "主にエンジンを使うアプリです。Ollamaによると、llama.cppに加えて[Apple SiliconではApple MLX](https://ollama.com/blog/mlx)も使います。"
          },
          {
            q: "速いエンジンはハードウェアの買い替えの代わりになりますか？",
            a: "場合によります。同じモデルで待ち時間を減らせますが、メモリは増えません。"
          },
          {
            q: "切り替えるとモデルを再ダウンロードする必要がありますか？",
            a: "形式によります。llama.cppはGGUFを使い、MLXとBasaltには専用の変換版が必要です。"
          },
          {
            q: "最適なローカルAI推論エンジンはどれですか？",
            a: "万能の勝者はありません。自分のモデルと普段のプロンプトで試してください。"
          },
          {
            q: "llama.cppとMLX、Macではどちらを使うべきですか？",
            a: "すでにGGUFファイルがある場合やWindows、Linuxも使う場合はllama.cppです。Apple Siliconだけを使い、モデルにMLX版があればMLX LMを試してください。"
          },
          {
            q: "vLLMとSGLangの違いは何ですか？",
            a: "どちらも多数のリクエストを同時に処理します。速さはモデル、ハードウェア、負荷で変わるため、自分のモデルと環境への対応を確認したうえで両方を試してください。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "参考資料",
        items: [
          "[動画: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-zh.webp",
    title: "本地AI引擎2026：llama.cpp、MLX、vLLM怎么选",
    seoTitle: "本地AI引擎2026：llama.cpp、MLX、vLLM怎么选",
    metaDescription: "本地 AI 推理引擎对比：llama.cpp 与 MLX、vLLM 与 SGLang，以及 Strata、Basalt、Splash、oMLX，按硬件、模型大小和用途说明如何选择。",
    intro: "本地 AI 引擎是真正加载模型并计算答案的程序。本页比较 8 个用于本地大模型推理的本地 AI 推理引擎，说明它们的区别以及何时值得更换。起因是 Bart Explains Local AI 的一个视频。",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "13 分钟阅读",
    leadAnswerBlock: "**几乎任何电脑都可以从 llama.cpp 开始，Apple Silicon Mac 则从 MLX 开始。只有遇到具体瓶颈时才切换：模型装不下、回答太慢，或多个代理在排队。**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "核心要点",
        anchor: "#tldr"
      },
      {
        label: "观看视频",
        anchor: "#video"
      },
      {
        label: "为什么不止一种引擎",
        anchor: "#why"
      },
      {
        label: "引擎的五类工作",
        anchor: "#types"
      },
      {
        label: "八种引擎一览",
        anchor: "#overview"
      },
      {
        label: "llama.cpp：稳妥的默认选择",
        anchor: "#llamacpp"
      },
      {
        label: "Strata：模型装不下时",
        anchor: "#strata"
      },
      {
        label: "Basalt：专为 Nvidia Blackwell 打造",
        anchor: "#basalt"
      },
      {
        label: "MLX：Mac 上的原生基础",
        anchor: "#mlx"
      },
      {
        label: "Splash：提前猜测让生成更快",
        anchor: "#splash"
      },
      {
        label: "oMLX：适合全天运行的代理",
        anchor: "#omlx"
      },
      {
        label: "vLLM 和 SGLang：高吞吐量服务引擎",
        anchor: "#servers"
      },
      {
        label: "引擎如何接入本地环境",
        anchor: "#integration"
      },
      {
        label: "实例：为 24 GB 显卡选择引擎",
        anchor: "#gpu24"
      },
      {
        label: "视频和各项目给出的速度数据",
        anchor: "#numbers"
      },
      {
        label: "如何公平比较引擎",
        anchor: "#method"
      },
      {
        label: "应该用哪个引擎？",
        anchor: "#which"
      },
      {
        label: "相关本地 AI 指南与评测",
        anchor: "#related"
      },
      {
        label: "常见问题",
        anchor: "#faq"
      },
      {
        label: "参考资料",
        anchor: "#sources"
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
            text: "每种本地AI引擎解决不同的瓶颈：硬件兼容、内存容量、特定芯片、生成速度或大量并发请求。"
          },
          {
            type: "plain-terms",
            text: "聊天应用只是仪表盘，下面的引擎才是干活的部分，而且往往不用买新硬件就能更换。"
          }
        ],
        items: [
          "**默认选择：** llama.cpp 在 Windows、Linux 和 Mac 上运行 GGUF 文件，有没有显卡都行。",
          "**模型超出显卡容量：** Strata 可把受支持的 MoE 模型分配到显卡和内存上运行。",
          "**Nvidia Blackwell：** Basalt 只为这类芯片打造。",
          "**Apple Silicon：** MLX 是原生基础，Splash 追求生成速度，oMLX 面向代理。",
          "**请求很多：** vLLM 和 SGLang 是高吞吐量的服务引擎。Nvidia GPU 是主要示例，但也支持其他硬件。"
        ]
      },
      video: {
        id: "video",
        title: "观看视频",
        content: "Bart Explains Local AI 的[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)（14分钟，英语）在真实设备上演示六种引擎，并介绍 vLLM 和 SGLang。",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "为什么不止一种引擎",
        content: "不同电脑搬运模型数据的方式不同。Nvidia 显卡用 CUDA，AMD 显卡用自己的软件栈，Apple Silicon 让 CPU 和 GPU 共享内存，没有独显的笔记本只能用 CPU 和内存。为其中一种优化，就会在别处让步。\n\nLM Studio 和 Ollama 主要是前端界面。有些引擎可以接入它们，另一些以独立应用或本地服务器形式提供。"
      },
      types: {
        id: "types",
        title: "引擎的五类工作",
        content: "这 8 个项目解决的并不是同一个问题。分清五类工作有助于理解。**推理运行时**是运行模型的核心。llama.cpp 力求在几乎任何机器上运行；vLLM 力求以高吞吐量服务大量用户。两者有重叠，但不能直接互换：模型格式、配置工作量和目标硬件都不同。",
        columns: [
          "工作",
          "含义",
          "示例"
        ],
        rows: [
          {
            "工作": "通用运行时",
            "含义": "在多种机器上运行多种模型",
            "示例": "llama.cpp、MLX LM"
          },
          {
            "工作": "特定硬件引擎",
            "含义": "针对某一芯片系列优化",
            "示例": "Basalt、Splash、MLX"
          },
          {
            "工作": "内存管理",
            "含义": "处理超出显存的模型",
            "示例": "Strata、llama.cpp 分层卸载、Basalt"
          },
          {
            "工作": "推测解码",
            "含义": "小模型先猜，大模型校验",
            "示例": "Splash、Basalt、llama.cpp、vLLM"
          },
          {
            "工作": "服务与调度",
            "含义": "对大量请求排队和批处理",
            "示例": "vLLM、SGLang、oMLX"
          }
        ],
        note: "一个引擎可以承担多项工作。表格列出的是典型例子，并非全部功能。"
      },
      overview: {
        id: "overview",
        title: "八种引擎一览",
        columns: [
          "引擎",
          "运行环境",
          "解决的问题"
        ],
        rows: [
          {
            "引擎": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "运行环境": "Windows、Linux、Mac",
            "解决的问题": "几乎哪里都能跑"
          },
          {
            "引擎": "[Strata](/zh/power-local-llm/strata-review)",
            "运行环境": "Windows、Linux、Mac",
            "解决的问题": "大型 MoE 模型配小显卡"
          },
          {
            "引擎": "[Basalt](/zh/power-local-llm/basalt-review)",
            "运行环境": "仅 Nvidia Blackwell",
            "解决的问题": "Blackwell 上的速度"
          },
          {
            "引擎": "[MLX / MLX LM](/zh/power-local-llm/mlx-lm-explained)",
            "运行环境": "Apple Silicon",
            "解决的问题": "Mac 原生性能"
          },
          {
            "引擎": "[Splash](/zh/power-local-llm/splash-review)",
            "运行环境": "M3 及以上 Mac",
            "解决的问题": "生成更快"
          },
          {
            "引擎": "[oMLX](/zh/power-local-llm/omlx-review)",
            "运行环境": "Apple Silicon，macOS 15+",
            "解决的问题": "代理与重复上下文"
          },
          {
            "引擎": "[vLLM](/zh/power-local-llm/vllm-explained)",
            "运行环境": "Linux（Nvidia、AMD、Intel、CPU）；Mac 需插件",
            "解决的问题": "大量并发请求"
          },
          {
            "引擎": "[SGLang](/zh/power-local-llm/sglang-explained)",
            "运行环境": "Nvidia、AMD、Intel、Apple 等",
            "解决的问题": "大量并发请求"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp：稳妥的默认选择",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) 免费开源，运行 GGUF 模型文件。在 Nvidia 上用 CUDA，在 AMD 上用 AMD 后端，在 Mac 上用 Metal，没有显卡时用 CPU。\n\n如果模型装不进显存，它会把一部分放在显卡上，其余放在内存中。回答会变慢，但模型能加载。详见 [llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained)。 内置服务器提供兼容 OpenAI 和 Anthropic 的 API，并可并行处理多个请求。"
      },
      strata: {
        id: "strata",
        title: "Strata：模型装不下时",
        content: "混合专家（MoE）模型被分成许多小型专家模块，每个词只用到其中少数几个。[Strata](https://github.com/Niko1221/Strata) 利用了这一点：显卡保留最常用的专家，内存保存全部专家，其余由处理器计算。SSD 存放一个查找表。如果内存不够，低内存模式会从 SSD 读取专家，项目方称速度会慢很多。SSD 并不会变成内存。\n\n视频称，在该频道早先的测试中，一个 1250 亿参数的模型在 16 GB 的 Mac mini 上给出了回答。Strata 支持项目列出的 MoE 模型，并提供 Windows、Linux 和 Mac 安装程序。参见我们的 [Strata 评测](/zh/power-local-llm/strata-review)。",
        note: "视频提醒，有些提速设置会跳过专家模块，使回答质量下降。相信速度截图之前，先确认该设置是否无损。"
      },
      basalt: {
        id: "basalt",
        title: "Basalt：专为 Nvidia Blackwell 打造",
        content: "[Basalt](https://github.com/jesdga95/basalt) 是面向 Linux 和 Windows 上 Nvidia Blackwell GPU 的开源引擎，也支持 DGX Spark 和 RTX Spark。需要 CUDA 13。它运行自己的模型包（例如 NVFP4 格式），并可把专家权重放在内存里，访问速度远快于 SSD。\n\n它不适用于旧款 RTX 或 AMD 显卡。另有一个同名的 Mac 项目，请注意区分。 它支持一份固定的模型清单，并提供兼容 OpenAI 和 Anthropic 的 API。详见我们的 [Basalt 评测](/zh/power-local-llm/basalt-review)。"
      },
      mlx: {
        id: "mlx",
        title: "MLX：Mac 上的原生基础",
        content: "在 Apple Silicon 上，CPU 和 GPU 共享同一块内存，无需在两者之间复制数据。苹果为这种架构开发了 [MLX](https://github.com/ml-explore/mlx)，[MLX LM](https://github.com/ml-explore/mlx-lm) 用它运行语言模型。\n\nMLX 版模型是经过转换的文件，不是改了名的 GGUF。如果你的 GGUF 在 llama.cpp 上运行良好，就不必重新下载。参见 [MLX、Ollama 与 llama.cpp 对比](/zh/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)。 MLX 本身是通用数组库，也可安装在 Linux 上；MLX LM 面向 Apple Silicon。"
      },
      splash: {
        id: "splash",
        title: "Splash：提前猜测让生成更快",
        content: "普通引擎一次生成一个 token。**推测解码**让一个小的草稿模型先猜后面几个 token，再由大模型一次性核对。猜错的部分丢弃，所以核对步骤保证了质量。\n\n[Splash](https://github.com/incoai/splash) 把目标模型与 DFlash 2 草稿模型配对，需要 Apple M3 或更新芯片以及 macOS 26.4 或更高版本。相近的方法 MTP（多 token 预测）是直接训练进模型里的，在 Mac 之外也能用，例如 llama.cpp。 它支持固定的几类模型系列，提供兼容 OpenAI 和 Anthropic 的 API，也能对并发请求做批处理。详见我们的 [Splash 评测](/zh/power-local-llm/splash-review)。",
        note: "猜测并非对所有提示都有帮助。视频中，长文档问答因此变快，创意短篇反而略慢。"
      },
      omlx: {
        id: "omlx",
        title: "oMLX：适合全天运行的代理",
        content: "当三个编程智能体同时调用一台电脑时，一次只处理一个请求的引擎会让它们排队。**连续批处理**让新请求在有空位时立即开始，但不会让单个聊天变快。\n\n[oMLX](https://github.com/jundot/omlx) 把这一能力带到 Mac 上的 MLX 模型，并将已处理过的上下文（**KV 缓存**）保存在内存和 SSD 中，智能体无需重读同一个项目提示词。它的 SSD 缓存存放的是处理过的上下文，而不是模型权重。llama.cpp 和 Splash 也能对请求做批处理。详见我们的 [oMLX 评测](/zh/power-local-llm/omlx-review)。"
      },
      servers: {
        id: "servers",
        title: "vLLM 和 SGLang：高吞吐量服务引擎",
        content: "[vLLM](https://github.com/vllm-project/vllm) 和 [SGLang](https://github.com/sgl-project/sglang) 是开源服务引擎，旨在同时响应大量请求并让硬件保持忙碌。典型用途是团队共享机器、内部 API 或高负载的智能体任务。如果只是一个人聊天，额外的配置很少划算。\n\nNvidia GPU 是常见示例，但两者都并非 Nvidia 专用。vLLM 列出了 Nvidia、AMD、Intel GPU 和多种 CPU，并通过社区维护的 vLLM-Metal 插件支持 Apple Silicon。SGLang 列出了 Nvidia、AMD、Google TPU、Intel、Apple Silicon 及其他加速器。不同平台支持的模型和功能有差异，请先查阅项目文档。\n\n常见环境是 Linux，通常使用 Docker。vLLM 不能在 Windows 上原生运行，需使用 WSL2。只有运行在你自己的硬件上，它们才算本地 AI。参见 [vLLM 详解](/zh/power-local-llm/vllm-explained) 和 [SGLang 详解](/zh/power-local-llm/sglang-explained)。"
      },
      integration: {
        id: "integration",
        title: "引擎如何接入本地环境",
        content: "API 是其他程序与引擎通信的入口。“兼容 OpenAI”或“兼容 Anthropic”意味着为这些服务开发的应用可以指向你自己的电脑。",
        columns: [
          "引擎",
          "典型用法",
          "API",
          "可连接",
          "硬件说明"
        ],
        rows: [
          {
            "引擎": "llama.cpp",
            "典型用法": "个人电脑或小型服务器",
            API: "兼容 OpenAI 和 Anthropic",
            "可连接": "内置聊天应用、API 客户端",
            "硬件说明": "CPU、Nvidia、AMD、Mac 等"
          },
          {
            "引擎": "Strata",
            "典型用法": "桌面应用或终端",
            API: "兼容 OpenAI 和 Anthropic",
            "可连接": "项目提供 Claude Code、Codex CLI、OpenCode、OpenClaw 指南",
            "硬件说明": "受支持的显卡或 Apple 芯片；内存很重要"
          },
          {
            "引擎": "Basalt",
            "典型用法": "本地服务器",
            API: "兼容 OpenAI 和 Anthropic",
            "可连接": "内置网页、API 客户端",
            "硬件说明": "仅 Nvidia Blackwell"
          },
          {
            "引擎": "MLX",
            "典型用法": "库；MLX LM 用于聊天和服务",
            API: "MLX LM 服务器，类似 OpenAI",
            "可连接": "Python 代码、API 客户端",
            "硬件说明": "Apple Silicon 统一内存"
          },
          {
            "引擎": "Splash",
            "典型用法": "Mac 应用或命令行",
            API: "兼容 OpenAI 和 Anthropic",
            "可连接": "编程智能体启动命令；LM Studio 指南",
            "硬件说明": "M3 或更新，macOS 26.4+"
          },
          {
            "引擎": "oMLX",
            "典型用法": "菜单栏应用或服务器",
            API: "兼容 OpenAI 和 Anthropic",
            "可连接": "可配置 OpenClaw、OpenCode、Codex、Copilot 等",
            "硬件说明": "macOS 15+，Apple Silicon"
          },
          {
            "引擎": "vLLM",
            "典型用法": "服务器或 Docker",
            API: "兼容 OpenAI、Anthropic Messages、gRPC",
            "可连接": "API 客户端",
            "硬件说明": "因平台而异"
          },
          {
            "引擎": "SGLang",
            "典型用法": "服务器或 Docker",
            API: "兼容 OpenAI",
            "可连接": "API 客户端",
            "硬件说明": "因平台而异"
          }
        ],
        note: "信息来自各项目文档，我们没有测试这些连接。“API 客户端”指允许填写自有服务器地址的应用，具体取决于该应用。MLX LM 文档不建议将其服务器用于生产环境。"
      },
      gpu24: {
        id: "gpu24",
        title: "实例：为 24 GB 显卡选择引擎",
        content: "假设你有一张 24 GB 显卡，想运行一个装不下的模型。**VRAM** 是显卡上的显存；**RAM** 是电脑的主内存，显卡访问它要慢得多。",
        items: [
          "**先尝试更小的量化版本。** 量化用更少的位数存储模型参数，可节省内存，但可能降低质量。",
          "**不只计算模型文件。** 上下文也占用内存，要留余量。缩短上下文可能让模型装得下。",
          "**从 llama.cpp 开始。** 默认会尝试按显卡调整设置，其余层放在内存中。对 MoE 模型，可把专家权重放在 CPU 侧。",
          "**考虑 Strata**：如果模型属于其支持的 MoE 模型且内存充足。项目发布了面向 24 GiB 显卡的模型包。",
          "**考虑 Basalt**：仅当你的 24 GB 显卡是 Blackwell 芯片且 Basalt 支持该模型。",
          "**考虑 vLLM 或 SGLang**：主要适用于同时有大量请求且模型装得进现有显存的情况。"
        ],
        note: "速度和能否装下取决于模型、量化、上下文长度、硬件和设置，请在自己的环境中测试。关于分层卸载，见 [llama.cpp 详解](/zh/power-local-llm/llama-cpp-explained)。"
      },
      numbers: {
        id: "numbers",
        title: "视频和各项目给出的速度数据",
        content: "这些测试并非我们所做。各行的模型、格式和硬件不同，请只在同一行内比较。",
        columns: [
          "测试与来源",
          "结果"
        ],
        rows: [
          {
            "测试与来源": "视频：Mac Studio，首个词",
            "结果": "llama.cpp 39秒 / Strata 16秒"
          },
          {
            "测试与来源": "视频：Mac Studio，写短篇",
            "结果": "每秒26 / 47个 token（llama.cpp / Strata）"
          },
          {
            "测试与来源": "视频：RTX Spark，6.5k token 提示",
            "结果": "3.5秒 / 2.5秒 / 不到1秒（llama.cpp / Strata / Basalt）"
          },
          {
            "测试与来源": "Splash 开发方数据（视频引用）",
            "结果": "每秒16 / 27 / 74个 token（llama.cpp / MTP / Splash）"
          },
          {
            "测试与来源": "oMLX 0.8.2，245K 缓存",
            "结果": "首个词：16.4秒降至2.9秒"
          }
        ],
        note: "RTX Spark 的几次测试使用了不同的模型格式。oMLX 数据来自[项目发布说明](https://github.com/jundot/omlx/releases/tag/v0.8.2)。"
      },
      method: {
        id: "method",
        title: "如何公平比较引擎",
        content: "有两个速度很重要。**预填充**是引擎读取提示词的速度，决定第一个词要等多久。**生成**是写出答案的速度。一个引擎可能一项很强、另一项平平。公平比较应保持以下条件一致：",
        items: [
          "相同的模型及版本",
          "相同的量化和文件精度",
          "相同的硬件、电源设置和软件版本",
          "相同的上下文长度和提示词",
          "相同的批大小和并发请求数",
          "相同的生成参数，如温度和输出长度",
          "相同的测量方法，包括缓存是冷还是热"
        ],
        note: "上述数据来自视频作者、Splash 开发方和 oMLX 发布说明，均非独立基准测试，PromptQuorum 也没有亲自测试这些引擎。"
      },
      which: {
        id: "which",
        title: "应该用哪个引擎？",
        columns: [
          "你的情况",
          "建议从这里开始"
        ],
        rows: [
          {
            "你的情况": "广泛的硬件支持，第一个模型",
            "建议从这里开始": "llama.cpp"
          },
          {
            "你的情况": "Apple Silicon Mac，模型装得下",
            "建议从这里开始": "MLX，或 llama.cpp 加 GGUF"
          },
          {
            "你的情况": "用 Mac 做智能体推理服务器",
            "建议从这里开始": "oMLX"
          },
          {
            "你的情况": "Nvidia Blackwell，如 RTX 50 或 DGX Spark",
            "建议从这里开始": "Basalt"
          },
          {
            "你的情况": "用户多或要求高吞吐量",
            "建议从这里开始": "vLLM 或 SGLang"
          },
          {
            "你的情况": "大型 MoE 模型，显存不足",
            "建议从这里开始": "Strata（llama.cpp 是更简单的首选尝试）"
          },
          {
            "你的情况": "M3 及以上 Mac，生成太慢",
            "建议从这里开始": "Splash（推测解码）"
          }
        ],
        note: "同一台电脑可以装多个引擎。遇到真正的瓶颈之前，保持简单的默认选择即可。"
      },
      related: {
        id: "related",
        title: "相关本地 AI 指南与评测",
        items: [
          "[Basalt 评测：面向 Blackwell 显卡的引擎](/zh/power-local-llm/basalt-review)",
          "[Splash 评测：Apple Silicon 上的快速引擎](/zh/power-local-llm/splash-review)",
          "[llama.cpp、Ollama 与 vLLM 对比](/zh/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[本地大模型需要多少显存](/zh/local-llms/how-much-vram-local-llm)",
          "[通俗理解大模型量化](/zh/local-llms/llm-quantization-explained)",
          "[用 24 GB 显存运行 70B 模型](/zh/local-llms/run-70b-models-24gb-vram)",
          "[本地大模型的 Apple Silicon 指南](/zh/local-llms/apple-silicon-local-llm-guide-2026)",
          "[Mac 上的 MLX LM](/zh/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Ollama 或 LM Studio 是引擎吗？",
            a: "它们主要是围绕引擎的应用。Ollama 表示，除 llama.cpp 外，它在 [Apple Silicon 上也使用 Apple MLX](https://ollama.com/blog/mlx)。"
          },
          {
            q: "更快的引擎能代替升级硬件吗？",
            a: "有时可以。它能缩短同一模型的等待时间，但不会增加内存。"
          },
          {
            q: "换引擎需要重新下载模型吗？",
            a: "取决于格式。llama.cpp 用 GGUF，MLX 和 Basalt 需要各自的转换版本。"
          },
          {
            q: "最好的本地 AI 推理引擎是哪个？",
            a: "没有绝对赢家。请用你自己的模型和常用提示测试。"
          },
          {
            q: "llama.cpp 和 MLX，在 Mac 上该用哪个？",
            a: "如果你已有 GGUF 文件，或同时使用 Windows 或 Linux，选 llama.cpp。如果只用 Apple Silicon 且模型有 MLX 版本，可试试 MLX LM。"
          },
          {
            q: "vLLM 和 SGLang 有什么区别？",
            a: "两者都能同时处理大量请求。哪个更快取决于模型、硬件和负载，请先确认谁支持你的模型和平台，再两个都测试。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "参考资料",
        items: [
          "[视频: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-pt.webp",
    title: "Motores de IA local 2026: llama.cpp, MLX, vLLM e mais",
    seoTitle: "Motores de IA local 2026: llama.cpp, MLX, vLLM e mais",
    metaDescription: "Motores de inferência de IA local comparados: llama.cpp vs MLX, vLLM vs SGLang, Strata, Basalt, Splash e oMLX por hardware, modelo e tipo de uso.",
    intro: "Um motor de IA local é o programa que carrega o modelo e calcula a resposta. Esta página compara oito motores de inferência de IA local para rodar LLMs localmente, explica as diferenças e quando vale a pena trocar. Ela surgiu a partir de um vídeo de Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "14 min de leitura",
    leadAnswerBlock: "**Comece com llama.cpp em quase qualquer computador, ou com MLX em um Mac com Apple Silicon. Só troque quando bater em um limite específico: o modelo não cabe, as respostas demoram ou vários agentes ficam na fila.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "Pontos principais",
        anchor: "#tldr"
      },
      {
        label: "Assista ao vídeo",
        anchor: "#video"
      },
      {
        label: "Por que existe mais de um motor",
        anchor: "#why"
      },
      {
        label: "Cinco tipos de trabalho de um motor",
        anchor: "#types"
      },
      {
        label: "Os oito motores em resumo",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: a escolha segura",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: quando o modelo não cabe",
        anchor: "#strata"
      },
      {
        label: "Basalt: feito para Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: a base nativa no Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: escrever mais rápido antecipando",
        anchor: "#splash"
      },
      {
        label: "oMLX: para agentes o dia todo",
        anchor: "#omlx"
      },
      {
        label: "vLLM e SGLang: motores de serving de alto rendimento",
        anchor: "#servers"
      },
      {
        label: "Como os motores se encaixam em um setup local",
        anchor: "#integration"
      },
      {
        label: "Exemplo prático: escolher um motor para uma GPU de 24 GB",
        anchor: "#gpu24"
      },
      {
        label: "Números de velocidade do vídeo e dos projetos",
        anchor: "#numbers"
      },
      {
        label: "Como comparar motores de forma justa",
        anchor: "#method"
      },
      {
        label: "Qual motor você deve usar?",
        anchor: "#which"
      },
      {
        label: "Guias e análises de IA local relacionados",
        anchor: "#related"
      },
      {
        label: "Perguntas frequentes",
        anchor: "#faq"
      },
      {
        label: "Fontes",
        anchor: "#sources"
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
            text: "Cada motor de IA local resolve um limite diferente: compatibilidade de hardware, tamanho de memória, um chip específico, velocidade de escrita ou muitas requisições ao mesmo tempo."
          },
          {
            type: "plain-terms",
            text: "O app de chat é o painel. O motor por baixo faz o trabalho e muitas vezes pode ser trocado sem comprar hardware."
          }
        ],
        items: [
          "**Padrão:** llama.cpp roda arquivos GGUF em Windows, Linux e Mac, com ou sem placa de vídeo.",
          "**Modelo grande demais para a placa de vídeo:** o Strata divide modelos mixture-of-experts compatíveis entre a placa de vídeo e a RAM.",
          "**Nvidia Blackwell:** Basalt é feito apenas para esses chips.",
          "**Apple Silicon:** MLX é a base nativa; Splash mira velocidade de escrita e oMLX, agentes.",
          "**Muitas requisições:** vLLM e SGLang são motores de serving de alto rendimento. GPUs Nvidia são o principal exemplo, mas outros hardwares também são aceitos."
        ]
      },
      video: {
        id: "video",
        title: "Assista ao vídeo",
        content: "[Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM), do canal Bart Explains Local AI (14 minutos, em inglês), mostra seis motores em máquinas reais, além de vLLM e SGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "Por que existe mais de um motor",
        content: "Os computadores movem os dados do modelo de formas diferentes. Placas Nvidia usam CUDA, placas AMD têm a própria pilha, o Apple Silicon divide uma memória entre CPU e GPU, e um notebook sem placa de vídeo usa CPU e RAM. Otimizar para um custa nos outros.\n\nApps como LM Studio e Ollama são principalmente a interface. Alguns motores se conectam a eles; outros vêm como app próprio ou servidor local."
      },
      types: {
        id: "types",
        title: "Cinco tipos de trabalho de um motor",
        content: "Os oito projetos não resolvem o mesmo problema. Ajuda separar cinco tarefas. Um **runtime de inferência** é o núcleo que executa o modelo. O llama.cpp busca rodar em quase qualquer máquina; o vLLM busca atender muitos usuários com alto rendimento. Eles se sobrepõem, mas não são substitutos diretos: formatos de modelo, configuração e hardware-alvo diferem.",
        columns: [
          "Tarefa",
          "O que significa",
          "Exemplos"
        ],
        rows: [
          {
            Tarefa: "Runtime de uso geral",
            "O que significa": "Executa muitos modelos em muitas máquinas",
            Exemplos: "llama.cpp, MLX LM"
          },
          {
            Tarefa: "Motor para hardware específico",
            "O que significa": "Ajustado a uma família de chips",
            Exemplos: "Basalt, Splash, MLX"
          },
          {
            Tarefa: "Gestão de memória",
            "O que significa": "Modelos maiores que a memória de vídeo",
            Exemplos: "Strata, offloading no llama.cpp, Basalt"
          },
          {
            Tarefa: "Decodificação especulativa",
            "O que significa": "Um modelo pequeno sugere e o grande confere",
            Exemplos: "Splash, Basalt, llama.cpp, vLLM"
          },
          {
            Tarefa: "Serving e agendamento",
            "O que significa": "Enfileira e agrupa muitas requisições",
            Exemplos: "vLLM, SGLang, oMLX"
          }
        ],
        note: "Um motor pode fazer várias dessas tarefas. A tabela mostra exemplos claros, não todos os recursos."
      },
      overview: {
        id: "overview",
        title: "Os oito motores em resumo",
        columns: [
          "Motor",
          "Roda em",
          "Resolve"
        ],
        rows: [
          {
            Motor: "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Roda em": "Windows, Linux, Mac",
            Resolve: "Roda quase em qualquer lugar"
          },
          {
            Motor: "[Strata](/pt/power-local-llm/strata-review)",
            "Roda em": "Windows, Linux, Mac",
            Resolve: "Modelo MoE grande, GPU pequena"
          },
          {
            Motor: "[Basalt](/pt/power-local-llm/basalt-review)",
            "Roda em": "Só Nvidia Blackwell",
            Resolve: "Velocidade em Blackwell"
          },
          {
            Motor: "[MLX / MLX LM](/pt/power-local-llm/mlx-lm-explained)",
            "Roda em": "Apple Silicon",
            Resolve: "Desempenho nativo no Mac"
          },
          {
            Motor: "[Splash](/pt/power-local-llm/splash-review)",
            "Roda em": "Mac M3 ou mais novo",
            Resolve: "Escrita mais rápida"
          },
          {
            Motor: "[oMLX](/pt/power-local-llm/omlx-review)",
            "Roda em": "Apple Silicon, macOS 15+",
            Resolve: "Agentes e contexto repetido"
          },
          {
            Motor: "[vLLM](/pt/power-local-llm/vllm-explained)",
            "Roda em": "Linux (Nvidia, AMD, Intel, CPU); Mac via plugin",
            Resolve: "Muitas requisições"
          },
          {
            Motor: "[SGLang](/pt/power-local-llm/sglang-explained)",
            "Roda em": "Nvidia, AMD, Intel, Apple e outros",
            Resolve: "Muitas requisições"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: a escolha segura",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) é gratuito, de código aberto e roda modelos GGUF. Usa CUDA na Nvidia, os backends AMD na AMD, Metal no Mac e a CPU quando não há placa de vídeo.\n\nSe o modelo não cabe na memória de vídeo, parte fica na placa e o resto na RAM. As respostas ficam mais lentas, mas o modelo carrega. Veja [llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained). O servidor embutido oferece APIs compatíveis com OpenAI e Anthropic e pode atender várias requisições em paralelo."
      },
      strata: {
        id: "strata",
        title: "Strata: quando o modelo não cabe",
        content: "Um modelo mixture-of-experts (MoE) é dividido em muitos blocos especializados pequenos, e cada palavra usa só alguns deles. O [Strata](https://github.com/Niko1221/Strata) aproveita isso: a placa de vídeo guarda os especialistas mais usados, a RAM guarda todos e o processador calcula o resto. O SSD armazena uma tabela de consulta. Se faltar RAM, um modo de pouca RAM lê especialistas do SSD, o que, segundo o projeto, é bem mais lento. O SSD não vira RAM.\n\nO vídeo relata um modelo de 125 bilhões de parâmetros respondendo em um Mac mini de 16 GB, em um teste anterior do mesmo canal. O Strata funciona com os modelos MoE listados pelo projeto e oferece instaladores para Windows, Linux e Mac. Veja nossa [análise do Strata](/pt/power-local-llm/strata-review).",
        note: "O vídeo alerta que alguns ajustes de velocidade podem pular especialistas e piorar as respostas. Antes de confiar em um print de velocidade, confira se o ajuste é sem perdas."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: feito para Nvidia Blackwell",
        content: "O [Basalt](https://github.com/jesdga95/basalt) é um motor de código aberto para GPUs Nvidia Blackwell em Linux e Windows, incluindo DGX Spark e RTX Spark. Exige CUDA 13. Roda pacotes próprios de modelos, por exemplo no formato NVFP4, e pode guardar pesos de especialistas na RAM, muito mais rápida de acessar que um SSD.\n\nNão serve para placas RTX antigas nem AMD. Existe outro projeto para Mac com o mesmo nome. Ele aceita uma lista definida de modelos e oferece APIs compatíveis com OpenAI e Anthropic. Mais na nossa [análise do Basalt](/pt/power-local-llm/basalt-review)."
      },
      mlx: {
        id: "mlx",
        title: "MLX: a base nativa no Mac",
        content: "No Apple Silicon, CPU e GPU compartilham a mesma memória, então nada é copiado entre elas. A Apple criou o [MLX](https://github.com/ml-explore/mlx) para esse desenho, e o [MLX LM](https://github.com/ml-explore/mlx-lm) roda modelos de linguagem com ele.\n\nA versão MLX de um modelo é um arquivo convertido, não um GGUF renomeado. Se o seu GGUF já roda bem no llama.cpp, não precisa baixar de novo. Veja [MLX vs Ollama vs llama.cpp](/pt/local-llms/mlx-vs-ollama-vs-llama-cpp-mac). O MLX em si é uma biblioteca geral de matrizes que também se instala no Linux; o MLX LM é feito para Apple Silicon."
      },
      splash: {
        id: "splash",
        title: "Splash: escrever mais rápido antecipando",
        content: "Motores comuns geram um token por vez. Na **decodificação especulativa**, um pequeno modelo rascunho adivinha os próximos tokens e o modelo grande confere tudo em uma passada. Os erros são descartados, então a conferência protege a qualidade.\n\nO [Splash](https://github.com/incoai/splash) combina um modelo principal com um rascunho DFlash 2. Exige Apple M3 ou mais novo e macOS 26.4 ou mais novo. Um método parecido, a predição multitoken (MTP), é treinado no próprio modelo e também existe fora do Mac, por exemplo no llama.cpp. Ele aceita uma lista definida de famílias de modelos, oferece APIs compatíveis com OpenAI e Anthropic e também agrupa requisições simultâneas. Mais na nossa [análise do Splash](/pt/power-local-llm/splash-review).",
        note: "Adivinhar não ajuda em todo prompt. No vídeo, o rascunho acelerou uma resposta sobre um documento longo, mas deixou um conto criativo um pouco mais lento."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: para agentes o dia todo",
        content: "Quando três agentes de código chamam o mesmo computador, um motor que atende uma requisição por vez os faz esperar. O **batching contínuo** permite que uma nova requisição comece assim que houver espaço. Ele não acelera um chat individual.\n\nO [oMLX](https://github.com/jundot/omlx) leva isso aos modelos MLX no Mac e mantém o contexto já processado (o **cache KV**) na RAM e no SSD, para que os agentes não releiam o mesmo prompt do projeto. O cache em SSD guarda contexto processado, não pesos do modelo. llama.cpp e Splash também agrupam requisições. Mais na nossa [análise do oMLX](/pt/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM e SGLang: motores de serving de alto rendimento",
        content: "[vLLM](https://github.com/vllm-project/vllm) e [SGLang](https://github.com/sgl-project/sglang) são motores de serving de código aberto feitos para responder muitas requisições ao mesmo tempo e manter o hardware ocupado. Servem para uma máquina compartilhada pela equipe, uma API interna ou cargas pesadas de agentes. Para uma pessoa só, a configuração extra raramente compensa.\n\nGPUs Nvidia são o exemplo usual, mas nenhum dos dois é exclusivo da Nvidia. O vLLM lista GPUs Nvidia, AMD e Intel e vários tipos de CPU, além de Apple Silicon por meio do plugin vLLM-Metal, mantido pela comunidade. O SGLang lista Nvidia, AMD, Google TPU, Intel, Apple Silicon e outros aceleradores. Os modelos e recursos aceitos variam por plataforma, então consulte antes a documentação.\n\nO ambiente comum é Linux, muitas vezes com Docker. O vLLM não roda nativamente no Windows; use WSL2. Só são IA local quando você os roda no seu próprio hardware. Veja [vLLM explicado](/pt/power-local-llm/vllm-explained) e [SGLang explicado](/pt/power-local-llm/sglang-explained)."
      },
      integration: {
        id: "integration",
        title: "Como os motores se encaixam em um setup local",
        content: "Uma API é a porta pela qual outros programas conversam com um motor. \"Compatível com OpenAI\" ou \"compatível com Anthropic\" significa que apps feitos para esses serviços podem apontar para o seu computador.",
        columns: [
          "Motor",
          "Uso típico",
          "API",
          "Conecta-se com",
          "Nota de hardware"
        ],
        rows: [
          {
            Motor: "llama.cpp",
            "Uso típico": "PC ou servidor pequeno",
            API: "Compatível com OpenAI e Anthropic",
            "Conecta-se com": "App de chat embutido, clientes de API",
            "Nota de hardware": "CPU, Nvidia, AMD, Mac e outros"
          },
          {
            Motor: "Strata",
            "Uso típico": "App de desktop ou terminal",
            API: "Compatível com OpenAI e Anthropic",
            "Conecta-se com": "Guias do projeto para Claude Code, Codex CLI, OpenCode, OpenClaw",
            "Nota de hardware": "GPU aceita ou chip Apple; a RAM importa"
          },
          {
            Motor: "Basalt",
            "Uso típico": "Servidor local",
            API: "Compatível com OpenAI e Anthropic",
            "Conecta-se com": "Página web embutida, clientes de API",
            "Nota de hardware": "Somente Nvidia Blackwell"
          },
          {
            Motor: "MLX",
            "Uso típico": "Biblioteca; MLX LM para chat e servidor",
            API: "Servidor MLX LM, semelhante à OpenAI",
            "Conecta-se com": "Código Python, clientes de API",
            "Nota de hardware": "Memória unificada no Apple Silicon"
          },
          {
            Motor: "Splash",
            "Uso típico": "App de Mac ou linha de comando",
            API: "Compatível com OpenAI e Anthropic",
            "Conecta-se com": "Comandos para agentes de código; guia do LM Studio",
            "Nota de hardware": "M3 ou mais novo, macOS 26.4+"
          },
          {
            Motor: "oMLX",
            "Uso típico": "App da barra de menus ou servidor",
            API: "Compatível com OpenAI e Anthropic",
            "Conecta-se com": "Configuração para OpenClaw, OpenCode, Codex, Copilot e outros",
            "Nota de hardware": "macOS 15+, Apple Silicon"
          },
          {
            Motor: "vLLM",
            "Uso típico": "Servidor ou Docker",
            API: "Compatível com OpenAI, Anthropic Messages, gRPC",
            "Conecta-se com": "Clientes de API",
            "Nota de hardware": "Varia por plataforma"
          },
          {
            Motor: "SGLang",
            "Uso típico": "Servidor ou Docker",
            API: "Compatível com OpenAI",
            "Conecta-se com": "Clientes de API",
            "Nota de hardware": "Varia por plataforma"
          }
        ],
        note: "Dados da documentação de cada projeto; não testamos essas conexões. \"Clientes de API\" são apps que permitem informar o endereço do seu servidor, o que depende de cada app. A documentação do MLX LM não recomenda o servidor para produção."
      },
      gpu24: {
        id: "gpu24",
        title: "Exemplo prático: escolher um motor para uma GPU de 24 GB",
        content: "Suponha que você tenha uma placa de 24 GB e queira um modelo que não cabe nela. **VRAM** é a memória da placa de vídeo; **RAM** é a memória principal do computador, que a placa acessa muito mais devagar.",
        items: [
          "**Tente antes uma quantização menor.** A quantização armazena o modelo com menos bits por valor. Economiza memória e pode reduzir a qualidade.",
          "**Conte mais que o arquivo do modelo.** O contexto também usa memória, então deixe folga. Um contexto menor pode fazer o modelo caber.",
          "**Comece com o llama.cpp.** Por padrão ele tenta ajustar as configurações à sua placa e deixa as camadas restantes na RAM. Em modelos MoE, pode manter os pesos dos especialistas na CPU.",
          "**Considere o Strata** se seu modelo for um dos MoE aceitos e houver RAM suficiente. O projeto publica pacotes pensados para placas de 24 GiB.",
          "**Considere o Basalt** só se sua placa de 24 GB for um chip Blackwell e o Basalt aceitar o seu modelo.",
          "**Considere vLLM ou SGLang** principalmente quando chegam muitas requisições ao mesmo tempo e o modelo cabe na memória de vídeo disponível."
        ],
        note: "Velocidade e encaixe dependem do modelo, quantização, contexto, hardware e ajustes. Teste no seu setup. Sobre offloading, veja [llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained)."
      },
      numbers: {
        id: "numbers",
        title: "Números de velocidade do vídeo e dos projetos",
        content: "Não fizemos esses testes. Modelos, formatos e hardware mudam entre as linhas, então compare apenas dentro de cada linha.",
        columns: [
          "Teste e fonte",
          "Resultado"
        ],
        rows: [
          {
            "Teste e fonte": "Vídeo: Mac Studio, primeira palavra",
            Resultado: "llama.cpp 39 s / Strata 16 s"
          },
          {
            "Teste e fonte": "Vídeo: Mac Studio, conto",
            Resultado: "26 / 47 tokens por s (llama.cpp / Strata)"
          },
          {
            "Teste e fonte": "Vídeo: RTX Spark, prompt de 6,5k tokens",
            Resultado: "3.5 s / 2.5 s / menos de 1 s (llama.cpp / Strata / Basalt)"
          },
          {
            "Teste e fonte": "Criador do Splash, citado no vídeo",
            Resultado: "16 / 27 / 74 tokens por s (llama.cpp / MTP / Splash)"
          },
          {
            "Teste e fonte": "oMLX 0.8.2, 245K em cache",
            Resultado: "Primeira palavra: de 16.4 s para 2.9 s"
          }
        ],
        note: "Os testes no RTX Spark usaram formatos de modelo diferentes. O número do oMLX vem das [notas da versão](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      method: {
        id: "method",
        title: "Como comparar motores de forma justa",
        content: "Duas velocidades importam. **Prefill** é a rapidez com que o motor lê seu prompt e define quanto você espera pela primeira palavra. **Geração** é a rapidez com que escreve a resposta. Um motor pode ser forte em uma e mediano na outra. Uma comparação justa mantém iguais:",
        items: [
          "O mesmo modelo e a mesma revisão",
          "A mesma quantização e precisão de arquivo",
          "O mesmo hardware, ajustes de energia e versões de software",
          "O mesmo tamanho de contexto e o mesmo prompt",
          "O mesmo tamanho de lote e número de requisições paralelas",
          "Os mesmos ajustes de geração, como temperatura e tamanho da saída",
          "O mesmo método de medição, inclusive se os caches estavam frios ou quentes"
        ],
        note: "Os números acima vêm do autor do vídeo, do criador do Splash e das notas de versão do oMLX. Nenhum é um benchmark independente, e a PromptQuorum não testou esses motores."
      },
      which: {
        id: "which",
        title: "Qual motor você deve usar?",
        columns: [
          "Sua situação",
          "Comece com"
        ],
        rows: [
          {
            "Sua situação": "Amplo suporte de hardware, primeiro modelo",
            "Comece com": "llama.cpp"
          },
          {
            "Sua situação": "Mac com Apple Silicon, o modelo cabe",
            "Comece com": "MLX, ou llama.cpp com GGUF"
          },
          {
            "Sua situação": "Mac como servidor de inferência para agentes",
            "Comece com": "oMLX"
          },
          {
            "Sua situação": "Nvidia Blackwell, como RTX 50 ou DGX Spark",
            "Comece com": "Basalt"
          },
          {
            "Sua situação": "Muitos usuários ou alto rendimento",
            "Comece com": "vLLM ou SGLang"
          },
          {
            "Sua situação": "Modelo MoE grande, pouca memória de vídeo",
            "Comece com": "Strata (llama.cpp é a primeira tentativa mais simples)"
          },
          {
            "Sua situação": "Mac M3+, escrita lenta demais",
            "Comece com": "Splash (decodificação especulativa)"
          }
        ],
        note: "Você pode instalar mais de um motor na mesma máquina. Fique com o padrão simples até bater em um limite real."
      },
      related: {
        id: "related",
        title: "Guias e análises de IA local relacionados",
        items: [
          "[Análise do Basalt: IA local para Nvidia Blackwell](/pt/power-local-llm/basalt-review)",
          "[Análise do Splash: IA local rápida no Apple Silicon](/pt/power-local-llm/splash-review)",
          "[llama.cpp vs Ollama vs vLLM](/pt/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[Quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm)",
          "[Quantização de LLM em termos simples](/pt/local-llms/llm-quantization-explained)",
          "[Rodar modelos 70B com 24 GB de VRAM](/pt/local-llms/run-70b-models-24gb-vram)",
          "[Guia de Apple Silicon para LLMs locais](/pt/local-llms/apple-silicon-local-llm-guide-2026)",
          "[MLX LM no Mac](/pt/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Ollama ou LM Studio são motores?",
            a: "São principalmente apps em volta de motores. Segundo o Ollama, ele também usa [Apple MLX no Apple Silicon](https://ollama.com/blog/mlx), além do llama.cpp."
          },
          {
            q: "Um motor mais rápido substitui um upgrade de hardware?",
            a: "Às vezes. Pode reduzir a espera com o mesmo modelo, mas não adiciona memória."
          },
          {
            q: "Preciso baixar os modelos de novo ao trocar?",
            a: "Depende do formato. llama.cpp usa GGUF; MLX e Basalt precisam de versões convertidas próprias."
          },
          {
            q: "Qual é o melhor motor de inferência de IA local?",
            a: "Não há um vencedor único. Teste com seu modelo e seus prompts do dia a dia."
          },
          {
            q: "llama.cpp vs MLX: qual usar no Mac?",
            a: "Use o llama.cpp se você já tem arquivos GGUF ou também trabalha no Windows ou Linux. Experimente o MLX LM se usa apenas Apple Silicon e o seu modelo tem versão MLX."
          },
          {
            q: "vLLM vs SGLang: qual é a diferença?",
            a: "Os dois atendem muitas requisições ao mesmo tempo. Qual é mais rápido depende do modelo, hardware e carga; veja qual documenta seu modelo e plataforma e teste os dois."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Vídeo: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-ar.webp",
    title: "محركات الذكاء الاصطناعي المحلي 2026: llama.cpp وMLX",
    seoTitle: "محركات الذكاء الاصطناعي المحلي 2026: llama.cpp وMLX",
    metaDescription: "مقارنة محركات استدلال الذكاء الاصطناعي المحلي: llama.cpp وMLX، وvLLM وSGLang، وStrata وBasalt وSplash وoMLX حسب العتاد وحجم النموذج.",
    intro: "محرك الذكاء الاصطناعي المحلي هو البرنامج الذي يحمّل النموذج ويحسب الإجابة. تقارن هذه الصفحة ثمانية محركات استدلال للذكاء الاصطناعي المحلي لتشغيل النماذج اللغوية على جهازك، وتشرح الفروق بينها ومتى يستحق التبديل. وقد جاءت فكرتها من فيديو لقناة Bart Explains Local AI.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "14 دقيقة قراءة",
    leadAnswerBlock: "**ابدأ بـ llama.cpp على أي حاسوب تقريباً، أو بـ MLX على أجهزة Mac بمعالج Apple Silicon. لا تبدّل إلا عند بلوغ حد محدد: النموذج لا يتسع، أو الإجابات بطيئة، أو عدة وكلاء ينتظرون دورهم.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "النقاط الرئيسية",
        anchor: "#tldr"
      },
      {
        label: "شاهد الفيديو",
        anchor: "#video"
      },
      {
        label: "لماذا يوجد أكثر من محرك",
        anchor: "#why"
      },
      {
        label: "خمسة أنواع من عمل المحركات",
        anchor: "#types"
      },
      {
        label: "المحركات الثمانية في لمحة",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: الخيار الآمن",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: عندما لا يتسع النموذج",
        anchor: "#strata"
      },
      {
        label: "Basalt: مصمم لشرائح Nvidia Blackwell",
        anchor: "#basalt"
      },
      {
        label: "MLX: الأساس الأصلي على Mac",
        anchor: "#mlx"
      },
      {
        label: "Splash: كتابة أسرع بالتخمين المسبق",
        anchor: "#splash"
      },
      {
        label: "oMLX: للوكلاء العاملين طوال اليوم",
        anchor: "#omlx"
      },
      {
        label: "vLLM وSGLang: محركا خدمة عاليا الإنتاجية",
        anchor: "#servers"
      },
      {
        label: "كيف تندمج المحركات في إعداد محلي",
        anchor: "#integration"
      },
      {
        label: "مثال عملي: اختيار محرك لبطاقة 24 GB",
        anchor: "#gpu24"
      },
      {
        label: "أرقام السرعة من الفيديو ومن المشاريع",
        anchor: "#numbers"
      },
      {
        label: "كيف تقارن المحركات بإنصاف",
        anchor: "#method"
      },
      {
        label: "أي محرك تستخدم؟",
        anchor: "#which"
      },
      {
        label: "أدلة ومراجعات ذات صلة بالذكاء الاصطناعي المحلي",
        anchor: "#related"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "#faq"
      },
      {
        label: "المصادر",
        anchor: "#sources"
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
            text: "يحل كل محرك للذكاء الاصطناعي المحلي حداً مختلفاً: توافق العتاد أو سعة الذاكرة أو شريحة معينة أو سرعة الكتابة أو كثرة الطلبات المتزامنة."
          },
          {
            type: "plain-terms",
            text: "تطبيق المحادثة هو لوحة القيادة، أما المحرك تحته فيقوم بالعمل، ويمكنك غالباً استبداله دون شراء عتاد جديد."
          }
        ],
        items: [
          "**الافتراضي:** يشغّل llama.cpp ملفات GGUF على Windows وLinux وMac، مع بطاقة رسوميات أو دونها.",
          "**النموذج أكبر من بطاقة الرسوميات:** يوزّع Strata نماذج mixture-of-experts المدعومة بين البطاقة وذاكرة RAM.",
          "**Nvidia Blackwell:** صُمم Basalt لهذه الشرائح فقط.",
          "**Apple Silicon:** MLX هو الأساس، وSplash يستهدف سرعة الكتابة، وoMLX يستهدف الوكلاء.",
          "**طلبات كثيرة:** vLLM وSGLang محركا خدمة عاليا الإنتاجية. بطاقات Nvidia هي المثال الأبرز، لكنهما يدعمان عتادًا آخر أيضًا."
        ]
      },
      video: {
        id: "video",
        title: "شاهد الفيديو",
        content: "يستعرض فيديو [Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM) من قناة Bart Explains Local AI (14 دقيقة، بالإنجليزية) ستة محركات على أجهزة حقيقية، إضافة إلى vLLM وSGLang.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "لماذا يوجد أكثر من محرك",
        content: "تنقل الحواسيب بيانات النموذج بطرق مختلفة. تستخدم بطاقات Nvidia تقنية CUDA، ولبطاقات AMD حزمتها الخاصة، ويتشارك المعالج والرسوميات ذاكرة واحدة في Apple Silicon، أما الحاسوب المحمول دون بطاقة رسوميات فيعتمد على CPU وRAM. والتحسين لأحدها يعني التنازل في غيره.\n\nتطبيقات مثل LM Studio وOllama هي غالباً الواجهة. بعض المحركات تتصل بها، وبعضها يأتي تطبيقاً مستقلاً أو خادماً محلياً."
      },
      types: {
        id: "types",
        title: "خمسة أنواع من عمل المحركات",
        content: "لا تحل المشاريع الثمانية المشكلة نفسها، ويفيد التمييز بين خمس مهام. **بيئة الاستدلال** هي النواة التي تشغّل النموذج. يهدف llama.cpp إلى العمل على أي جهاز تقريبًا، ويهدف vLLM إلى خدمة مستخدمين كثيرين بإنتاجية عالية. بينهما تداخل، لكن أحدهما لا يحل محل الآخر مباشرة: تختلف صيغ النماذج وجهد الإعداد والعتاد المستهدف.",
        columns: [
          "المهمة",
          "معناها",
          "أمثلة"
        ],
        rows: [
          {
            "المهمة": "بيئة تشغيل عامة",
            "معناها": "تشغّل نماذج كثيرة على أجهزة كثيرة",
            "أمثلة": "llama.cpp وMLX LM"
          },
          {
            "المهمة": "محرك خاص بعتاد",
            "معناها": "مضبوط على عائلة رقاقات واحدة",
            "أمثلة": "Basalt وSplash وMLX"
          },
          {
            "المهمة": "إدارة الذاكرة",
            "معناها": "نماذج أكبر من ذاكرة الرسوميات",
            "أمثلة": "Strata والتفريغ في llama.cpp وBasalt"
          },
          {
            "المهمة": "فك الترميز التخميني",
            "معناها": "نموذج صغير يخمّن والكبير يتحقق",
            "أمثلة": "Splash وBasalt وllama.cpp وvLLM"
          },
          {
            "المهمة": "الخدمة والجدولة",
            "معناها": "ترتيب طلبات كثيرة وتجميعها",
            "أمثلة": "vLLM وSGLang وoMLX"
          }
        ],
        note: "يمكن لمحرك واحد أداء عدة مهام. يعرض الجدول أمثلة واضحة لا كل الميزات."
      },
      overview: {
        id: "overview",
        title: "المحركات الثمانية في لمحة",
        columns: [
          "المحرك",
          "يعمل على",
          "ما يحله"
        ],
        rows: [
          {
            "المحرك": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "يعمل على": "Windows وLinux وMac",
            "ما يحله": "يعمل في كل مكان تقريباً"
          },
          {
            "المحرك": "[Strata](/ar/power-local-llm/strata-review)",
            "يعمل على": "Windows وLinux وMac",
            "ما يحله": "نموذج MoE كبير وبطاقة صغيرة"
          },
          {
            "المحرك": "[Basalt](/ar/power-local-llm/basalt-review)",
            "يعمل على": "Nvidia Blackwell فقط",
            "ما يحله": "السرعة على Blackwell"
          },
          {
            "المحرك": "[MLX / MLX LM](/ar/power-local-llm/mlx-lm-explained)",
            "يعمل على": "Apple Silicon",
            "ما يحله": "أداء أصلي على Mac"
          },
          {
            "المحرك": "[Splash](/ar/power-local-llm/splash-review)",
            "يعمل على": "Mac بشريحة M3 أو أحدث",
            "ما يحله": "كتابة أسرع"
          },
          {
            "المحرك": "[oMLX](/ar/power-local-llm/omlx-review)",
            "يعمل على": "Apple Silicon مع macOS 15+",
            "ما يحله": "الوكلاء والسياق المكرر"
          },
          {
            "المحرك": "[vLLM](/ar/power-local-llm/vllm-explained)",
            "يعمل على": "Linux (‏Nvidia وAMD وIntel وCPU)؛ وMac عبر إضافة",
            "ما يحله": "طلبات كثيرة معاً"
          },
          {
            "المحرك": "[SGLang](/ar/power-local-llm/sglang-explained)",
            "يعمل على": "Nvidia وAMD وIntel وApple وغيرها",
            "ما يحله": "طلبات كثيرة معاً"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: الخيار الآمن",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp) مجاني ومفتوح المصدر ويشغّل نماذج GGUF. يستخدم CUDA على Nvidia، وواجهاته الخاصة على AMD، وMetal على Mac، والمعالج عند غياب بطاقة الرسوميات.\n\nإذا لم يتسع النموذج في ذاكرة الرسوميات يبقى جزء منه على البطاقة والباقي في RAM. تصبح الإجابات أبطأ لكن النموذج يعمل. انظر [شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained). يوفّر خادمه المدمج واجهات برمجية متوافقة مع OpenAI وAnthropic ويمكنه معالجة عدة طلبات بالتوازي."
      },
      strata: {
        id: "strata",
        title: "Strata: عندما لا يتسع النموذج",
        content: "ينقسم نموذج mixture-of-experts (‏MoE) إلى وحدات خبيرة صغيرة كثيرة، ولا تحتاج كل كلمة إلا إلى عدد قليل منها. يستفيد [Strata](https://github.com/Niko1221/Strata) من ذلك: تحتفظ بطاقة الرسوميات بأكثر الخبراء استخدامًا، وتحتفظ ذاكرة RAM بهم جميعًا، ويحسب المعالج الباقي. ويخزّن قرص SSD جدول بحث. وإذا لم تكفِ الذاكرة، يقرأ وضع الذاكرة المنخفضة الخبراء من القرص، وهو أبطأ بكثير بحسب المشروع. ولا يتحول القرص إلى ذاكرة RAM.\n\nيذكر الفيديو أن نموذجًا بـ125 مليار معامل أجاب على جهاز Mac mini بسعة 16 GB، في اختبار سابق للقناة نفسها. يعمل Strata مع نماذج MoE التي يذكرها المشروع ويوفّر مثبّتات لأنظمة Windows وLinux وMac. راجع [مراجعة Strata](/ar/power-local-llm/strata-review).",
        note: "يحذّر الفيديو من أن بعض إعدادات السرعة قد تتخطى خبراء فتضعف جودة الإجابة. تأكد من أن الإعداد بلا فقدان قبل الوثوق بلقطة شاشة للسرعة."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: مصمم لشرائح Nvidia Blackwell",
        content: "[Basalt](https://github.com/jesdga95/basalt) محرك مفتوح المصدر لمعالجات Nvidia Blackwell على Linux وWindows، ويشمل DGX Spark وRTX Spark. يتطلب CUDA 13. يشغّل حزم نماذج خاصة به، بصيغة NVFP4 مثلاً، ويمكنه وضع أوزان الخبراء في RAM الأسرع وصولاً بكثير من SSD.\n\nلا يناسب بطاقات RTX الأقدم ولا بطاقات AMD. وهناك مشروع آخر لنظام Mac يحمل الاسم نفسه. يدعم قائمة محددة من النماذج ويوفّر واجهات متوافقة مع OpenAI وAnthropic. المزيد في [مراجعة Basalt](/ar/power-local-llm/basalt-review)."
      },
      mlx: {
        id: "mlx",
        title: "MLX: الأساس الأصلي على Mac",
        content: "في Apple Silicon يتشارك CPU وGPU ذاكرة واحدة، فلا حاجة لنسخ البيانات بينهما. طورت Apple إطار [MLX](https://github.com/ml-explore/mlx) لهذا التصميم، ويشغّل [MLX LM](https://github.com/ml-explore/mlx-lm) النماذج اللغوية عليه.\n\nنسخة MLX من النموذج ملف محوَّل وليست ملف GGUF باسم آخر. إذا كان ملف GGUF يعمل جيداً في llama.cpp فلا داعي لتنزيله من جديد. انظر [مقارنة MLX وOllama وllama.cpp](/ar/local-llms/mlx-vs-ollama-vs-llama-cpp-mac). أما MLX نفسه فمكتبة مصفوفات عامة يمكن تثبيتها على Linux أيضًا، بينما صُمم MLX LM لرقاقات Apple Silicon."
      },
      splash: {
        id: "splash",
        title: "Splash: كتابة أسرع بالتخمين المسبق",
        content: "تنتج المحركات العادية رمزاً (token) واحداً في كل مرة. في **فك الترميز التخميني** يخمّن نموذج مسودة صغير الرموز التالية ويتحقق منها النموذج الكبير دفعة واحدة. تُستبعد التخمينات الخاطئة، فيحمي التحقق الجودة.\n\nيقرن [Splash](https://github.com/incoai/splash) النموذج المستهدف بمسودة DFlash 2. يتطلب Apple M3 أو أحدث وmacOS 26.4 أو أحدث. وهناك أسلوب قريب هو التنبؤ متعدد الرموز (MTP)، يُدرَّب داخل النموذج نفسه ويتوفر خارج Mac أيضاً، مثلاً في llama.cpp. يدعم عائلات نماذج محددة، ويوفّر واجهات متوافقة مع OpenAI وAnthropic، ويجمّع الطلبات المتزامنة أيضًا. المزيد في [مراجعة Splash](/ar/power-local-llm/splash-review).",
        note: "لا يفيد التخمين كل الطلبات. في الفيديو تسارعت الإجابة عن مستند طويل، بينما تباطأت قصة قصيرة إبداعية قليلاً."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: للوكلاء العاملين طوال اليوم",
        content: "عندما تستدعي ثلاثة وكلاء برمجة جهازًا واحدًا، فإن المحرك الذي يعالج طلبًا واحدًا في كل مرة يجعلهم ينتظرون. **التجميع المستمر** يبدأ طلبًا جديدًا فور توفر مساحة، لكنه لا يسرّع محادثة منفردة.\n\nيقدّم [oMLX](https://github.com/jundot/omlx) ذلك لنماذج MLX على Mac ويحفظ السياق المعالَج (**ذاكرة KV المؤقتة**) في RAM وعلى SSD، فلا يعيد الوكلاء قراءة موجّه المشروع نفسه. تحتوي ذاكرته على القرص سياقًا معالَجًا لا أوزان النموذج. ويستطيع llama.cpp وSplash تجميع الطلبات أيضًا. المزيد في [مراجعة oMLX](/ar/power-local-llm/omlx-review)."
      },
      servers: {
        id: "servers",
        title: "vLLM وSGLang: محركا خدمة عاليا الإنتاجية",
        content: "[vLLM](https://github.com/vllm-project/vllm) و[SGLang](https://github.com/sgl-project/sglang) محركا خدمة مفتوحا المصدر صُمّما للرد على طلبات كثيرة في وقت واحد وإبقاء العتاد مشغولًا. يُستخدمان عادة في جهاز مشترك للفريق أو واجهة برمجية داخلية أو أحمال وكلاء كثيفة. أما لشخص واحد يحادث النموذج فنادرًا ما يستحق الإعداد الإضافي.\n\nبطاقات Nvidia هي المثال المعتاد، لكن أيًا منهما ليس حكرًا على Nvidia. يذكر vLLM بطاقات Nvidia وAMD وIntel وعدة أنواع من المعالجات، ويدعم Apple Silicon عبر إضافة vLLM-Metal التي يشرف عليها المجتمع. ويذكر SGLang‏ Nvidia وAMD وGoogle TPU وIntel وApple Silicon ومسرّعات أخرى. تختلف النماذج والميزات المدعومة حسب المنصة، فراجع التوثيق أولًا.\n\nالبيئة المعتادة هي Linux، غالبًا مع Docker. لا يعمل vLLM على Windows بشكل أصلي؛ استخدم WSL2. ولا يُعدّان ذكاءً اصطناعيًا محليًا إلا عند تشغيلهما على عتادك. راجع [شرح vLLM](/ar/power-local-llm/vllm-explained) و[شرح SGLang](/ar/power-local-llm/sglang-explained)."
      },
      integration: {
        id: "integration",
        title: "كيف تندمج المحركات في إعداد محلي",
        content: "الواجهة البرمجية (API) هي الباب الذي تتحدث منه البرامج الأخرى إلى المحرك. و«متوافق مع OpenAI» أو «متوافق مع Anthropic» يعني أن التطبيقات المصممة لتلك الخدمات يمكن توجيهها إلى جهازك.",
        columns: [
          "المحرك",
          "الاستخدام المعتاد",
          "الواجهة البرمجية",
          "يتصل بـ",
          "ملاحظة العتاد"
        ],
        rows: [
          {
            "المحرك": "llama.cpp",
            "الاستخدام المعتاد": "حاسوب أو خادم صغير",
            "الواجهة البرمجية": "متوافقة مع OpenAI وAnthropic",
            "يتصل بـ": "تطبيق محادثة مدمج وعملاء API",
            "ملاحظة العتاد": "CPU وNvidia وAMD وMac وغيرها"
          },
          {
            "المحرك": "Strata",
            "الاستخدام المعتاد": "تطبيق مكتبي أو طرفية",
            "الواجهة البرمجية": "متوافقة مع OpenAI وAnthropic",
            "يتصل بـ": "أدلة المشروع لـ Claude Code وCodex CLI وOpenCode وOpenClaw",
            "ملاحظة العتاد": "بطاقة مدعومة أو رقاقة Apple؛ الذاكرة مهمة"
          },
          {
            "المحرك": "Basalt",
            "الاستخدام المعتاد": "خادم محلي",
            "الواجهة البرمجية": "متوافقة مع OpenAI وAnthropic",
            "يتصل بـ": "صفحة ويب مدمجة وعملاء API",
            "ملاحظة العتاد": "Nvidia Blackwell فقط"
          },
          {
            "المحرك": "MLX",
            "الاستخدام المعتاد": "مكتبة؛ وMLX LM للمحادثة والخادم",
            "الواجهة البرمجية": "خادم MLX LM، شبيه بـ OpenAI",
            "يتصل بـ": "شيفرة Python وعملاء API",
            "ملاحظة العتاد": "ذاكرة موحدة في Apple Silicon"
          },
          {
            "المحرك": "Splash",
            "الاستخدام المعتاد": "تطبيق Mac أو سطر الأوامر",
            "الواجهة البرمجية": "متوافقة مع OpenAI وAnthropic",
            "يتصل بـ": "أوامر تشغيل وكلاء البرمجة؛ دليل LM Studio",
            "ملاحظة العتاد": "M3 أو أحدث، macOS 26.4+"
          },
          {
            "المحرك": "oMLX",
            "الاستخدام المعتاد": "تطبيق في شريط القوائم أو خادم",
            "الواجهة البرمجية": "متوافقة مع OpenAI وAnthropic",
            "يتصل بـ": "إعداد OpenClaw وOpenCode وCodex وCopilot وغيرها",
            "ملاحظة العتاد": "macOS 15+ وApple Silicon"
          },
          {
            "المحرك": "vLLM",
            "الاستخدام المعتاد": "خادم أو Docker",
            "الواجهة البرمجية": "متوافقة مع OpenAI وAnthropic Messages وgRPC",
            "يتصل بـ": "عملاء API",
            "ملاحظة العتاد": "يختلف حسب المنصة"
          },
          {
            "المحرك": "SGLang",
            "الاستخدام المعتاد": "خادم أو Docker",
            "الواجهة البرمجية": "متوافقة مع OpenAI",
            "يتصل بـ": "عملاء API",
            "ملاحظة العتاد": "يختلف حسب المنصة"
          }
        ],
        note: "المعلومات من توثيق كل مشروع، ولم نختبر هذه الاتصالات. «عملاء API» تطبيقات تسمح بإدخال عنوان خادمك، وهذا يعتمد على التطبيق نفسه. ولا يوصي توثيق MLX LM باستخدام خادمه في بيئة الإنتاج."
      },
      gpu24: {
        id: "gpu24",
        title: "مثال عملي: اختيار محرك لبطاقة 24 GB",
        content: "لنفترض أن لديك بطاقة رسوميات بسعة 24 GB وتريد نموذجًا لا يتسع فيها. **VRAM** هي ذاكرة البطاقة، و**RAM** هي ذاكرة الحاسوب الرئيسية التي تصل إليها البطاقة بسرعة أبطأ بكثير.",
        items: [
          "**جرّب تكميمًا أصغر أولًا.** التكميم يخزّن النموذج ببتات أقل لكل قيمة. يوفّر ذاكرة وقد يقلل الجودة.",
          "**احسب أكثر من ملف النموذج.** السياق يستهلك ذاكرة أيضًا، فاترك هامشًا. وقد يتسع النموذج بسياق أقصر.",
          "**ابدأ بـ llama.cpp.** يحاول افتراضيًا ضبط الإعدادات على بطاقتك ويبقي الطبقات الباقية في RAM. وفي نماذج MoE يمكنه إبقاء أوزان الخبراء على المعالج.",
          "**فكّر في Strata** إذا كان نموذجك من نماذج MoE المدعومة ولديك ذاكرة كافية. ينشر المشروع حزمًا لبطاقات 24 GiB.",
          "**فكّر في Basalt** فقط إذا كانت بطاقتك من جيل Blackwell ويدعم Basalt نموذجك.",
          "**فكّر في vLLM أو SGLang** خصوصًا عند وصول طلبات كثيرة معًا مع نموذج يتسع في ذاكرة الرسوميات المتاحة."
        ],
        note: "تعتمد السرعة والملاءمة على النموذج والتكميم وطول السياق والعتاد والإعدادات، فاختبر على جهازك. عن التفريغ، راجع [شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained)."
      },
      numbers: {
        id: "numbers",
        title: "أرقام السرعة من الفيديو ومن المشاريع",
        content: "لم نجرِ هذه الاختبارات بأنفسنا. تختلف النماذج والصيغ والعتاد بين الصفوف، فقارن داخل الصف الواحد فقط.",
        columns: [
          "الاختبار ومصدره",
          "النتيجة"
        ],
        rows: [
          {
            "الاختبار ومصدره": "الفيديو: Mac Studio، أول كلمة",
            "النتيجة": "llama.cpp 39 ثانية / Strata 16 ثانية"
          },
          {
            "الاختبار ومصدره": "الفيديو: Mac Studio، كتابة قصة",
            "النتيجة": "26 / 47 رمزاً في الثانية (llama.cpp / Strata)"
          },
          {
            "الاختبار ومصدره": "الفيديو: RTX Spark، طلب 6.5k رمز",
            "النتيجة": "3.5 / 2.5 / أقل من 1 ثانية (llama.cpp / Strata / Basalt)"
          },
          {
            "الاختبار ومصدره": "مطوّر Splash كما ورد في الفيديو",
            "النتيجة": "16 / 27 / 74 رمزاً في الثانية (llama.cpp / MTP / Splash)"
          },
          {
            "الاختبار ومصدره": "oMLX 0.8.2 مع 245K مخزنة",
            "النتيجة": "أول كلمة: من 16.4 إلى 2.9 ثانية"
          }
        ],
        note: "استخدمت اختبارات RTX Spark صيغ نماذج مختلفة. رقم oMLX مأخوذ من [ملاحظات الإصدار](https://github.com/jundot/omlx/releases/tag/v0.8.2)."
      },
      method: {
        id: "method",
        title: "كيف تقارن المحركات بإنصاف",
        content: "هناك سرعتان مهمتان. **التعبئة المسبقة (prefill)** هي سرعة قراءة الموجّه وتحدد مدة انتظار أول كلمة. و**التوليد** هو سرعة كتابة الإجابة. قد يتفوق محرك في إحداهما ويكون عاديًا في الأخرى. تُبقي المقارنة العادلة ما يلي متطابقًا:",
        items: [
          "النموذج نفسه وبالمراجعة نفسها",
          "التكميم ودقة الملف نفسها",
          "العتاد وإعدادات الطاقة وإصدارات البرامج نفسها",
          "طول السياق والموجّه نفسه",
          "حجم الدفعة وعدد الطلبات المتوازية نفسه",
          "إعدادات التوليد نفسها مثل الحرارة وطول المخرجات",
          "طريقة القياس نفسها، بما فيها حالة الذاكرة المؤقتة باردة أم دافئة"
        ],
        note: "الأرقام أعلاه من صاحب الفيديو ومطوّر Splash وملاحظات إصدار oMLX. ليست أي منها اختبارًا معياريًا مستقلًا، ولم تختبر PromptQuorum هذه المحركات بنفسها."
      },
      which: {
        id: "which",
        title: "أي محرك تستخدم؟",
        columns: [
          "وضعك",
          "ابدأ بـ"
        ],
        rows: [
          {
            "وضعك": "دعم عتاد واسع وأول نموذج",
            "ابدأ بـ": "llama.cpp"
          },
          {
            "وضعك": "جهاز Mac بـ Apple Silicon والنموذج يتسع",
            "ابدأ بـ": "MLX أو llama.cpp مع GGUF"
          },
          {
            "وضعك": "Mac كخادم استدلال للوكلاء",
            "ابدأ بـ": "oMLX"
          },
          {
            "وضعك": "Nvidia Blackwell مثل RTX 50 أو DGX Spark",
            "ابدأ بـ": "Basalt"
          },
          {
            "وضعك": "مستخدمون كثيرون أو إنتاجية عالية",
            "ابدأ بـ": "vLLM أو SGLang"
          },
          {
            "وضعك": "نموذج MoE كبير وذاكرة رسوميات غير كافية",
            "ابدأ بـ": "Strata (وllama.cpp أبسط محاولة أولى)"
          },
          {
            "وضعك": "Mac بمعالج M3+ والكتابة بطيئة",
            "ابدأ بـ": "Splash (فك الترميز التخميني)"
          }
        ],
        note: "يمكنك تثبيت أكثر من محرك على الحاسوب نفسه. ابقَ على الخيار البسيط حتى تصطدم بحد حقيقي."
      },
      related: {
        id: "related",
        title: "أدلة ومراجعات ذات صلة بالذكاء الاصطناعي المحلي",
        items: [
          "[مراجعة Basalt: محرك لبطاقات Nvidia Blackwell](/ar/power-local-llm/basalt-review)",
          "[مراجعة Splash: محرك سريع على Apple Silicon](/ar/power-local-llm/splash-review)",
          "[llama.cpp مقابل Ollama مقابل vLLM](/ar/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[كم من VRAM يحتاج النموذج المحلي](/ar/local-llms/how-much-vram-local-llm)",
          "[تكميم النماذج اللغوية ببساطة](/ar/local-llms/llm-quantization-explained)",
          "[تشغيل نماذج 70B بذاكرة 24 GB](/ar/local-llms/run-70b-models-24gb-vram)",
          "[دليل Apple Silicon للنماذج المحلية](/ar/local-llms/apple-silicon-local-llm-guide-2026)",
          "[MLX LM على Mac](/ar/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Ollama وLM Studio محركات؟",
            a: "هما في الأساس تطبيقات مبنية حول محركات. ووفقاً لـ Ollama فهو يستخدم أيضاً [Apple MLX على Apple Silicon](https://ollama.com/blog/mlx) إضافة إلى llama.cpp."
          },
          {
            q: "هل يغني المحرك الأسرع عن ترقية العتاد؟",
            a: "أحياناً. قد يقلل الانتظار مع النموذج نفسه، لكنه لا يضيف ذاكرة."
          },
          {
            q: "هل أحتاج إلى تنزيل النماذج مجدداً عند التبديل؟",
            a: "يعتمد على الصيغة. يستخدم llama.cpp صيغة GGUF، بينما يحتاج MLX وBasalt إلى نسخ محوَّلة خاصة."
          },
          {
            q: "ما أفضل محرك استدلال للذكاء الاصطناعي المحلي؟",
            a: "لا يوجد فائز واحد. اختبر بنموذجك وطلباتك المعتادة."
          },
          {
            q: "llama.cpp أم MLX: أيهما أستخدم على Mac؟",
            a: "استخدم llama.cpp إن كانت لديك ملفات GGUF أو تعمل أيضًا على Windows أو Linux. وجرّب MLX LM إن كنت تستخدم Apple Silicon فقط ولنموذجك إصدار MLX."
          },
          {
            q: "vLLM أم SGLang: ما الفرق؟",
            a: "كلاهما يخدم طلبات كثيرة معًا. أيهما أسرع يعتمد على النموذج والعتاد والحمل، فتحقق من دعم نموذجك ومنصتك ثم اختبر الاثنين."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الفيديو: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    theme: "Tools & Interfaces",
    heroImage: "/images/local-ai-engines-compared-hero-ko.webp",
    title: "로컬 AI 엔진 2026: llama.cpp, MLX, vLLM",
    seoTitle: "로컬 AI 엔진 2026: llama.cpp, MLX, vLLM",
    metaDescription: "로컬 AI 추론 엔진 비교: llama.cpp와 MLX, vLLM과 SGLang, Strata, Basalt, Splash, oMLX를 하드웨어, 모델 크기, 용도별로 설명합니다.",
    intro: "로컬 AI 엔진은 모델을 불러와 답을 계산하는 프로그램입니다. 이 페이지는 로컬 LLM 추론에 쓰는 로컬 AI 추론 엔진 8가지를 비교하고, 차이점과 바꿀 만한 시점을 설명합니다. Bart Explains Local AI의 영상을 계기로 정리했습니다.",
    publishDate: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "14분 읽기",
    leadAnswerBlock: "**거의 모든 컴퓨터에서는 llama.cpp로, Apple Silicon Mac에서는 MLX로 시작하십시오. 모델이 들어가지 않거나, 답변이 느리거나, 여러 에이전트가 대기하는 구체적인 한계에 부딪힐 때만 바꾸면 됩니다.**",
    primaryTerm: "Inference Engine",
    educationalLevel: "Intermediate",
    toc: [
      {
        label: "핵심 내용",
        anchor: "#tldr"
      },
      {
        label: "영상 보기",
        anchor: "#video"
      },
      {
        label: "엔진이 여러 개인 이유",
        anchor: "#why"
      },
      {
        label: "엔진이 하는 다섯 가지 일",
        anchor: "#types"
      },
      {
        label: "여덟 가지 엔진 한눈에 보기",
        anchor: "#overview"
      },
      {
        label: "llama.cpp: 안전한 기본값",
        anchor: "#llamacpp"
      },
      {
        label: "Strata: 모델이 들어가지 않을 때",
        anchor: "#strata"
      },
      {
        label: "Basalt: Nvidia Blackwell 전용",
        anchor: "#basalt"
      },
      {
        label: "MLX: Mac의 기본 토대",
        anchor: "#mlx"
      },
      {
        label: "Splash: 미리 추측해 더 빠르게 쓰기",
        anchor: "#splash"
      },
      {
        label: "oMLX: 상시 실행 에이전트용",
        anchor: "#omlx"
      },
      {
        label: "vLLM과 SGLang: 고처리량 서빙 엔진",
        anchor: "#servers"
      },
      {
        label: "로컬 환경에 연결하는 방법",
        anchor: "#integration"
      },
      {
        label: "실전 예: 24 GB GPU용 엔진 고르기",
        anchor: "#gpu24"
      },
      {
        label: "영상과 프로젝트의 속도 수치",
        anchor: "#numbers"
      },
      {
        label: "엔진을 공정하게 비교하는 방법",
        anchor: "#method"
      },
      {
        label: "어떤 엔진을 써야 합니까?",
        anchor: "#which"
      },
      {
        label: "관련 로컬 AI 가이드와 리뷰",
        anchor: "#related"
      },
      {
        label: "자주 묻는 질문",
        anchor: "#faq"
      },
      {
        label: "출처",
        anchor: "#sources"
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
            text: "로컬 AI 엔진은 하드웨어 지원, 메모리 크기, 특정 칩, 생성 속도, 동시 요청이라는 서로 다른 한계를 해결합니다."
          },
          {
            type: "plain-terms",
            text: "채팅 앱은 계기판입니다. 실제 일은 그 아래의 엔진이 하며, 대개 새 하드웨어 없이 교체할 수 있습니다."
          }
        ],
        items: [
          "**기본값:** llama.cpp는 Windows, Linux, Mac에서 GGUF 파일을 실행하며 그래픽 카드가 없어도 됩니다.",
          "**그래픽 카드보다 큰 모델:** Strata는 지원하는 MoE 모델을 그래픽 카드와 시스템 RAM에 나눠 실행합니다.",
          "**Nvidia Blackwell:** Basalt는 이 칩 전용입니다.",
          "**Apple Silicon:** MLX가 기본 토대이고, Splash는 생성 속도, oMLX는 에이전트를 겨냥합니다.",
          "**많은 요청:** vLLM과 SGLang은 처리량이 높은 서빙 엔진입니다. Nvidia GPU가 대표적이지만 다른 하드웨어도 지원합니다."
        ]
      },
      video: {
        id: "video",
        title: "영상 보기",
        content: "Bart Explains Local AI의 [Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)(14분, 영어)는 실제 기기에서 여섯 가지 엔진을 보여 주고 vLLM과 SGLang도 다룹니다.",
        youtubeUrl: "https://www.youtube.com/watch?v=l_64sR23yPM"
      },
      why: {
        id: "why",
        title: "엔진이 여러 개인 이유",
        content: "컴퓨터마다 모델 데이터를 옮기는 방식이 다릅니다. Nvidia 카드는 CUDA, AMD 카드는 자체 스택을 쓰고, Apple Silicon은 CPU와 GPU가 메모리를 공유하며, 그래픽 카드가 없는 노트북은 CPU와 RAM을 사용합니다. 한쪽에 최적화하면 다른 쪽에서 손해를 봅니다.\n\nLM Studio와 Ollama는 주로 화면 역할을 합니다. 일부 엔진은 여기에 연결되고, 다른 엔진은 자체 앱이나 로컬 서버로 제공됩니다."
      },
      types: {
        id: "types",
        title: "엔진이 하는 다섯 가지 일",
        content: "여덟 프로젝트가 같은 문제를 푸는 것은 아닙니다. 다섯 가지 일로 나누면 이해하기 쉽습니다. **추론 런타임**은 모델을 실행하는 핵심입니다. llama.cpp는 거의 모든 장비에서 돌아가는 것을, vLLM은 많은 사용자를 높은 처리량으로 상대하는 것을 목표로 합니다. 겹치는 부분은 있지만 모델 형식, 설정 난이도, 대상 하드웨어가 달라 그대로 바꿔 쓸 수는 없습니다.",
        columns: [
          "일",
          "의미",
          "예"
        ],
        rows: [
          {
            "일": "범용 런타임",
            "의미": "다양한 장비에서 다양한 모델 실행",
            "예": "llama.cpp, MLX LM"
          },
          {
            "일": "하드웨어 특화 엔진",
            "의미": "특정 칩 계열에 최적화",
            "예": "Basalt, Splash, MLX"
          },
          {
            "일": "메모리 관리",
            "의미": "그래픽 메모리보다 큰 모델 처리",
            "예": "Strata, llama.cpp 오프로딩, Basalt"
          },
          {
            "일": "추측 디코딩",
            "의미": "작은 모델이 추측하고 큰 모델이 검증",
            "예": "Splash, Basalt, llama.cpp, vLLM"
          },
          {
            "일": "서빙과 스케줄링",
            "의미": "많은 요청을 줄 세우고 묶어 처리",
            "예": "vLLM, SGLang, oMLX"
          }
        ],
        note: "한 엔진이 여러 일을 맡을 수 있습니다. 표는 대표적인 예이며 모든 기능을 담은 것은 아닙니다."
      },
      overview: {
        id: "overview",
        title: "여덟 가지 엔진 한눈에 보기",
        columns: [
          "엔진",
          "실행 환경",
          "해결하는 문제"
        ],
        rows: [
          {
            "엔진": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "실행 환경": "Windows, Linux, Mac",
            "해결하는 문제": "거의 어디서나 실행"
          },
          {
            "엔진": "[Strata](/ko/power-local-llm/strata-review)",
            "실행 환경": "Windows, Linux, Mac",
            "해결하는 문제": "큰 MoE 모델을 작은 GPU로"
          },
          {
            "엔진": "[Basalt](/ko/power-local-llm/basalt-review)",
            "실행 환경": "Nvidia Blackwell 전용",
            "해결하는 문제": "Blackwell에서의 속도"
          },
          {
            "엔진": "[MLX / MLX LM](/ko/power-local-llm/mlx-lm-explained)",
            "실행 환경": "Apple Silicon",
            "해결하는 문제": "Mac 네이티브 성능"
          },
          {
            "엔진": "[Splash](/ko/power-local-llm/splash-review)",
            "실행 환경": "M3 이상 Mac",
            "해결하는 문제": "더 빠른 생성"
          },
          {
            "엔진": "[oMLX](/ko/power-local-llm/omlx-review)",
            "실행 환경": "Apple Silicon, macOS 15+",
            "해결하는 문제": "에이전트와 반복 문맥"
          },
          {
            "엔진": "[vLLM](/ko/power-local-llm/vllm-explained)",
            "실행 환경": "Linux(Nvidia, AMD, Intel, CPU), Mac은 플러그인",
            "해결하는 문제": "많은 동시 요청"
          },
          {
            "엔진": "[SGLang](/ko/power-local-llm/sglang-explained)",
            "실행 환경": "Nvidia, AMD, Intel, Apple 등",
            "해결하는 문제": "많은 동시 요청"
          }
        ]
      },
      llamacpp: {
        id: "llamacpp",
        title: "llama.cpp: 안전한 기본값",
        content: "[llama.cpp](https://github.com/ggml-org/llama.cpp)는 무료 오픈 소스이며 GGUF 모델 파일을 실행합니다. Nvidia에서는 CUDA, AMD에서는 AMD 백엔드, Mac에서는 Metal, 그래픽 카드가 없으면 CPU를 씁니다.\n\n모델이 VRAM에 다 들어가지 않으면 일부는 카드에, 나머지는 RAM에 둡니다. 느려지지만 모델은 실행됩니다. [llama.cpp 설명](/ko/power-local-llm/llama-cpp-explained)을 참고하십시오. 내장 서버는 OpenAI 및 Anthropic 호환 API를 제공하며 여러 요청을 병렬로 처리할 수 있습니다."
      },
      strata: {
        id: "strata",
        title: "Strata: 모델이 들어가지 않을 때",
        content: "Mixture-of-Experts(MoE) 모델은 많은 작은 전문가 블록으로 나뉘며, 단어 하나에는 그중 일부만 필요합니다. [Strata](https://github.com/Niko1221/Strata)는 이를 활용합니다. 자주 쓰는 전문가는 그래픽 카드에, 전체 전문가는 RAM에 두고 나머지는 프로세서가 계산합니다. SSD에는 조회 테이블을 저장합니다. RAM이 부족하면 저용량 RAM 모드가 SSD에서 전문가를 읽는데, 프로젝트에 따르면 훨씬 느립니다. SSD가 RAM이 되는 것은 아닙니다.\n\n영상은 같은 채널의 이전 테스트에서 1,250억 파라미터 모델이 16 GB Mac mini에서 답했다고 전합니다. Strata는 프로젝트가 안내하는 MoE 모델에서 작동하며 Windows, Linux, Mac 설치 프로그램을 제공합니다. [Strata 리뷰](/ko/power-local-llm/strata-review)를 참고하세요.",
        note: "영상은 일부 속도 설정이 전문가 블록을 건너뛰어 답변 품질을 낮출 수 있다고 경고합니다. 속도 스크린샷을 믿기 전에 무손실 설정인지 확인하십시오."
      },
      basalt: {
        id: "basalt",
        title: "Basalt: Nvidia Blackwell 전용",
        content: "[Basalt](https://github.com/jesdga95/basalt)는 Linux와 Windows의 Nvidia Blackwell GPU용 오픈 소스 엔진으로 DGX Spark와 RTX Spark도 지원합니다. CUDA 13이 필요합니다. NVFP4 형식 같은 전용 모델 팩을 실행하며, 전문가 가중치를 SSD보다 훨씬 빠르게 접근할 수 있는 RAM에 둘 수 있습니다.\n\n구형 RTX나 AMD 카드용이 아닙니다. 같은 이름의 별도 Mac 프로젝트가 있습니다. 지원 모델 목록이 정해져 있으며 OpenAI 및 Anthropic 호환 API를 제공합니다. 자세한 내용은 [Basalt 리뷰](/ko/power-local-llm/basalt-review)를 참고하세요."
      },
      mlx: {
        id: "mlx",
        title: "MLX: Mac의 기본 토대",
        content: "Apple Silicon에서는 CPU와 GPU가 메모리를 공유하므로 둘 사이에 복사할 것이 없습니다. Apple은 이 구조를 위해 [MLX](https://github.com/ml-explore/mlx)를 만들었고, [MLX LM](https://github.com/ml-explore/mlx-lm)으로 언어 모델을 실행합니다.\n\nMLX 버전 모델은 변환된 파일이며 이름만 바꾼 GGUF가 아닙니다. GGUF가 llama.cpp에서 잘 동작한다면 다시 내려받을 필요가 없습니다. [MLX, Ollama, llama.cpp 비교](/ko/local-llms/mlx-vs-ollama-vs-llama-cpp-mac)를 참고하십시오. MLX 자체는 Linux에도 설치되는 범용 배열 라이브러리이며, MLX LM은 Apple Silicon용입니다."
      },
      splash: {
        id: "splash",
        title: "Splash: 미리 추측해 더 빠르게 쓰기",
        content: "일반 엔진은 토큰을 하나씩 생성합니다. **speculative decoding**에서는 작은 초안 모델이 다음 토큰 몇 개를 추측하고 큰 모델이 한 번에 검증합니다. 틀린 추측은 버리므로 검증이 품질을 지켜 줍니다.\n\n[Splash](https://github.com/incoai/splash)는 대상 모델과 DFlash 2 초안 모델을 짝짓습니다. Apple M3 이상과 macOS 26.4 이상이 필요합니다. 비슷한 방식인 multi-token prediction(MTP)은 모델 자체에 학습된 기능이며 llama.cpp처럼 Mac 밖에서도 쓸 수 있습니다. 지원하는 모델 계열이 정해져 있고 OpenAI 및 Anthropic 호환 API를 제공하며 동시 요청도 묶어 처리합니다. 자세한 내용은 [Splash 리뷰](/ko/power-local-llm/splash-review)를 참고하세요.",
        note: "추측이 모든 프롬프트에 도움이 되지는 않습니다. 영상에서는 긴 문서에 대한 답변은 빨라졌지만 창작 단편은 약간 느려졌습니다."
      },
      omlx: {
        id: "omlx",
        title: "oMLX: 상시 실행 에이전트용",
        content: "코딩 에이전트 세 개가 한 컴퓨터를 호출하면, 한 번에 요청 하나만 처리하는 엔진에서는 차례를 기다려야 합니다. **연속 배칭**은 여유가 생기는 즉시 새 요청을 시작합니다. 단일 채팅이 빨라지지는 않습니다.\n\n[oMLX](https://github.com/jundot/omlx)는 이를 Mac의 MLX 모델에 적용하고, 이미 처리한 컨텍스트(**KV 캐시**)를 RAM과 SSD에 보관해 에이전트가 같은 프로젝트 프롬프트를 다시 읽지 않게 합니다. SSD 캐시에는 모델 가중치가 아니라 처리한 컨텍스트가 담깁니다. llama.cpp와 Splash도 요청을 묶어 처리할 수 있습니다. 자세한 내용은 [oMLX 리뷰](/ko/power-local-llm/omlx-review)를 참고하세요."
      },
      servers: {
        id: "servers",
        title: "vLLM과 SGLang: 고처리량 서빙 엔진",
        content: "[vLLM](https://github.com/vllm-project/vllm)과 [SGLang](https://github.com/sgl-project/sglang)은 많은 요청에 동시에 답하고 하드웨어를 계속 활용하도록 만든 오픈 소스 서빙 엔진입니다. 팀 공용 장비, 사내 API, 부하가 큰 에이전트 작업에 주로 씁니다. 혼자 채팅하는 용도라면 추가 설정만큼의 이득은 드뭅니다.\n\nNvidia GPU가 흔한 예이지만 두 프로젝트 모두 Nvidia 전용이 아닙니다. vLLM은 Nvidia, AMD, Intel GPU와 여러 CPU를 지원하며, Apple Silicon은 커뮤니티가 관리하는 vLLM-Metal 플러그인으로 지원합니다. SGLang은 Nvidia, AMD, Google TPU, Intel, Apple Silicon 등 여러 가속기를 안내합니다. 플랫폼마다 지원 모델과 기능이 다르므로 먼저 문서를 확인하세요.\n\n일반적인 환경은 Linux이며 Docker를 자주 씁니다. vLLM은 Windows에서 네이티브로 실행되지 않으므로 WSL2를 사용합니다. 자신의 하드웨어에서 실행할 때에만 로컬 AI입니다. [vLLM 설명](/ko/power-local-llm/vllm-explained)과 [SGLang 설명](/ko/power-local-llm/sglang-explained)을 참고하세요."
      },
      integration: {
        id: "integration",
        title: "로컬 환경에 연결하는 방법",
        content: "API는 다른 프로그램이 엔진과 대화하는 창구입니다. \"OpenAI 호환\" 또는 \"Anthropic 호환\"이란 해당 서비스용 앱을 내 컴퓨터로 향하게 할 수 있다는 뜻입니다.",
        columns: [
          "엔진",
          "주요 용도",
          "API",
          "연결 대상",
          "하드웨어 참고"
        ],
        rows: [
          {
            "엔진": "llama.cpp",
            "주요 용도": "PC 또는 소형 서버",
            API: "OpenAI 및 Anthropic 호환",
            "연결 대상": "내장 채팅 앱, API 클라이언트",
            "하드웨어 참고": "CPU, Nvidia, AMD, Mac 등"
          },
          {
            "엔진": "Strata",
            "주요 용도": "데스크톱 앱 또는 터미널",
            API: "OpenAI 및 Anthropic 호환",
            "연결 대상": "Claude Code, Codex CLI, OpenCode, OpenClaw 공식 안내",
            "하드웨어 참고": "지원 GPU 또는 Apple 칩, RAM이 중요"
          },
          {
            "엔진": "Basalt",
            "주요 용도": "로컬 서버",
            API: "OpenAI 및 Anthropic 호환",
            "연결 대상": "내장 웹 페이지, API 클라이언트",
            "하드웨어 참고": "Nvidia Blackwell 전용"
          },
          {
            "엔진": "MLX",
            "주요 용도": "라이브러리, MLX LM으로 채팅과 서버",
            API: "MLX LM 서버(OpenAI와 유사)",
            "연결 대상": "Python 코드, API 클라이언트",
            "하드웨어 참고": "Apple Silicon 통합 메모리"
          },
          {
            "엔진": "Splash",
            "주요 용도": "Mac 앱 또는 명령줄",
            API: "OpenAI 및 Anthropic 호환",
            "연결 대상": "코딩 에이전트 실행 명령, LM Studio 안내",
            "하드웨어 참고": "M3 이상, macOS 26.4 이상"
          },
          {
            "엔진": "oMLX",
            "주요 용도": "메뉴 막대 앱 또는 서버",
            API: "OpenAI 및 Anthropic 호환",
            "연결 대상": "OpenClaw, OpenCode, Codex, Copilot 등 설정",
            "하드웨어 참고": "macOS 15 이상, Apple Silicon"
          },
          {
            "엔진": "vLLM",
            "주요 용도": "서버 또는 Docker",
            API: "OpenAI 호환, Anthropic Messages, gRPC",
            "연결 대상": "API 클라이언트",
            "하드웨어 참고": "플랫폼마다 다름"
          },
          {
            "엔진": "SGLang",
            "주요 용도": "서버 또는 Docker",
            API: "OpenAI 호환",
            "연결 대상": "API 클라이언트",
            "하드웨어 참고": "플랫폼마다 다름"
          }
        ],
        note: "각 프로젝트 문서를 바탕으로 했으며 연결은 직접 시험하지 않았습니다. \"API 클라이언트\"는 서버 주소를 지정할 수 있는 앱을 말하며 앱마다 다릅니다. MLX LM 문서는 해당 서버를 운영 환경용으로 권장하지 않습니다."
      },
      gpu24: {
        id: "gpu24",
        title: "실전 예: 24 GB GPU용 엔진 고르기",
        content: "24 GB 그래픽 카드가 있는데 거기에 들어가지 않는 모델을 쓰고 싶다고 합시다. **VRAM**은 그래픽 카드의 메모리이고, **RAM**은 컴퓨터의 주 메모리로 카드가 접근하는 속도가 훨씬 느립니다.",
        items: [
          "**먼저 더 작은 양자화를 시도하세요.** 양자화는 값당 비트 수를 줄여 모델을 저장합니다. 메모리는 줄지만 품질이 낮아질 수 있습니다.",
          "**모델 파일 외의 사용량도 계산하세요.** 컨텍스트도 메모리를 쓰므로 여유를 두세요. 컨텍스트를 줄이면 들어갈 수 있습니다.",
          "**llama.cpp로 시작하세요.** 기본적으로 카드에 맞게 설정을 조정하고 남은 레이어는 RAM에 둡니다. MoE 모델은 전문가 가중치를 CPU 쪽에 둘 수 있습니다.",
          "**Strata를 고려하세요.** 지원하는 MoE 모델이고 RAM이 충분한 경우입니다. 24 GiB 카드용 패키지도 배포합니다.",
          "**Basalt를 고려하세요.** 24 GB 카드가 Blackwell 칩이고 모델이 지원될 때만 해당합니다.",
          "**vLLM 또는 SGLang을 고려하세요.** 주로 많은 요청이 동시에 오고 모델이 보유한 그래픽 메모리에 들어갈 때입니다."
        ],
        note: "속도와 적합 여부는 모델, 양자화, 컨텍스트 길이, 하드웨어, 설정에 따라 다릅니다. 직접 환경에서 시험하세요. 오프로딩은 [llama.cpp 설명](/ko/power-local-llm/llama-cpp-explained)을 참고하세요."
      },
      numbers: {
        id: "numbers",
        title: "영상과 프로젝트의 속도 수치",
        content: "이 테스트는 저희가 수행하지 않았습니다. 행마다 모델, 형식, 하드웨어가 다르므로 같은 행 안에서만 비교하십시오.",
        columns: [
          "테스트와 출처",
          "결과"
        ],
        rows: [
          {
            "테스트와 출처": "영상: Mac Studio, 첫 단어",
            "결과": "llama.cpp 39초 / Strata 16초"
          },
          {
            "테스트와 출처": "영상: Mac Studio, 단편 작성",
            "결과": "초당 26 / 47 토큰(llama.cpp / Strata)"
          },
          {
            "테스트와 출처": "영상: RTX Spark, 6.5k 토큰 입력",
            "결과": "3.5초 / 2.5초 / 1초 미만(llama.cpp / Strata / Basalt)"
          },
          {
            "테스트와 출처": "Splash 개발사 수치(영상 인용)",
            "결과": "초당 16 / 27 / 74 토큰(llama.cpp / MTP / Splash)"
          },
          {
            "테스트와 출처": "oMLX 0.8.2, 245K 캐시",
            "결과": "첫 단어: 16.4초에서 2.9초"
          }
        ],
        note: "RTX Spark 테스트는 서로 다른 모델 형식을 사용했습니다. oMLX 수치는 [릴리스 노트](https://github.com/jundot/omlx/releases/tag/v0.8.2)에서 가져왔으며."
      },
      method: {
        id: "method",
        title: "엔진을 공정하게 비교하는 방법",
        content: "중요한 속도는 두 가지입니다. **프리필**은 프롬프트를 읽는 속도로, 첫 단어까지의 대기 시간을 좌우합니다. **생성**은 답을 쓰는 속도입니다. 한쪽은 강하고 다른 쪽은 평범한 엔진도 있습니다. 공정한 비교는 다음을 동일하게 맞춥니다.",
        items: [
          "같은 모델과 같은 리비전",
          "같은 양자화와 파일 정밀도",
          "같은 하드웨어, 전원 설정, 소프트웨어 버전",
          "같은 컨텍스트 길이와 프롬프트",
          "같은 배치 크기와 병렬 요청 수",
          "온도, 출력 길이 등 같은 생성 설정",
          "캐시가 비어 있었는지 채워져 있었는지를 포함한 같은 측정 방법"
        ],
        note: "위 수치는 영상 제작자, Splash 개발사, oMLX 릴리스 노트에서 나온 것입니다. 독립 벤치마크가 아니며 PromptQuorum은 이 엔진들을 직접 시험하지 않았습니다."
      },
      which: {
        id: "which",
        title: "어떤 엔진을 써야 합니까?",
        columns: [
          "상황",
          "먼저 쓸 것"
        ],
        rows: [
          {
            "상황": "폭넓은 하드웨어 지원, 첫 모델",
            "먼저 쓸 것": "llama.cpp"
          },
          {
            "상황": "Apple Silicon Mac, 모델이 들어감",
            "먼저 쓸 것": "MLX 또는 GGUF를 쓰는 llama.cpp"
          },
          {
            "상황": "에이전트용 추론 서버로 쓰는 Mac",
            "먼저 쓸 것": "oMLX"
          },
          {
            "상황": "RTX 50, DGX Spark 같은 Nvidia Blackwell",
            "먼저 쓸 것": "Basalt"
          },
          {
            "상황": "많은 사용자나 높은 처리량",
            "먼저 쓸 것": "vLLM 또는 SGLang"
          },
          {
            "상황": "큰 MoE 모델, 그래픽 메모리 부족",
            "먼저 쓸 것": "Strata(더 간단한 첫 시도는 llama.cpp)"
          },
          {
            "상황": "M3 이상 Mac, 생성이 너무 느림",
            "먼저 쓸 것": "Splash(추측 디코딩)"
          }
        ],
        note: "한 컴퓨터에 여러 엔진을 설치할 수 있습니다. 실제 한계에 부딪히기 전까지는 간단한 기본값을 유지하십시오."
      },
      related: {
        id: "related",
        title: "관련 로컬 AI 가이드와 리뷰",
        items: [
          "[Basalt 리뷰: Nvidia Blackwell용 로컬 AI 엔진](/ko/power-local-llm/basalt-review)",
          "[Splash 리뷰: Apple Silicon용 빠른 로컬 AI 엔진](/ko/power-local-llm/splash-review)",
          "[llama.cpp, Ollama, vLLM 비교](/ko/local-llms/llamacpp-vs-ollama-vs-vllm)",
          "[로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)",
          "[쉽게 설명하는 LLM 양자화](/ko/local-llms/llm-quantization-explained)",
          "[24 GB VRAM으로 70B 모델 실행하기](/ko/local-llms/run-70b-models-24gb-vram)",
          "[로컬 LLM을 위한 Apple Silicon 가이드](/ko/local-llms/apple-silicon-local-llm-guide-2026)",
          "[Mac의 MLX LM](/ko/power-local-llm/mlx-lm-explained)"
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ollama나 LM Studio도 엔진입니까?",
            a: "주로 엔진을 감싼 앱입니다. Ollama에 따르면 llama.cpp 외에 [Apple Silicon에서는 Apple MLX](https://ollama.com/blog/mlx)도 사용합니다."
          },
          {
            q: "빠른 엔진이 하드웨어 업그레이드를 대신합니까?",
            a: "경우에 따라 그렇습니다. 같은 모델의 대기 시간은 줄일 수 있지만 메모리가 늘지는 않습니다."
          },
          {
            q: "엔진을 바꾸면 모델을 다시 받아야 합니까?",
            a: "형식에 따라 다릅니다. llama.cpp는 GGUF를 쓰고 MLX와 Basalt는 각자의 변환 버전이 필요합니다."
          },
          {
            q: "가장 좋은 로컬 AI 추론 엔진은 무엇인가요?",
            a: "절대적인 승자는 없습니다. 자신의 모델과 평소 프롬프트로 시험하십시오."
          },
          {
            q: "llama.cpp와 MLX, Mac에서는 무엇을 써야 하나요?",
            a: "이미 GGUF 파일이 있거나 Windows, Linux도 함께 쓴다면 llama.cpp를 쓰세요. Apple Silicon만 쓰고 모델의 MLX 버전이 있다면 MLX LM을 시도해 보세요."
          },
          {
            q: "vLLM과 SGLang의 차이는 무엇인가요?",
            a: "둘 다 많은 요청을 동시에 처리합니다. 어느 쪽이 빠른지는 모델, 하드웨어, 부하에 따라 다르므로 내 모델과 플랫폼 지원을 확인한 뒤 둘 다 시험하세요."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[영상: Every Local AI Engine Explained](https://www.youtube.com/watch?v=l_64sR23yPM)",
          "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
          "[Strata](https://github.com/Niko1221/Strata)",
          "[Basalt](https://github.com/jesdga95/basalt)",
          "[MLX LM](https://github.com/ml-explore/mlx-lm)",
          "[Splash](https://github.com/incoai/splash)",
          "[oMLX](https://github.com/jundot/omlx)",
          "[vLLM](https://github.com/vllm-project/vllm)",
          "[SGLang](https://github.com/sgl-project/sglang)",
          "[llama.cpp server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)",
          "[Strata: How it works](https://github.com/Niko1221/Strata/blob/main/docs/HOW_IT_WORKS.md)",
          "[MLX](https://github.com/ml-explore/mlx)",
          "[MLX LM server](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md)",
          "[vLLM GPU installation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)",
          "[vLLM-Metal](https://github.com/vllm-project/vllm-metal)",
          "[SGLang: Apple Silicon](https://docs.sglang.io/docs/hardware-platforms/apple_metal)"
        ]
      }
    }
  }
};
